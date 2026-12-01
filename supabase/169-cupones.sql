-- =========================================================
-- Modo Cachimbo · Cupones de descuento en Planes (Tienda → Accesos)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 168 (Yape · N.º de operación único) ya corrido.
--
--   · Los cupones se crean en Panel → Web → Planes y precios → Cupones.
--   · Cada cupón: código (ej. PROMO20), % de descuento, y si quieres:
--     fecha de vencimiento, cantidad máxima de usos, 1 uso por alumno
--     y solo ciertos planes (Amatista, Leyenda, Descargas PDF).
--   · Se suma encima de la oferta: primero la oferta y luego el cupón.
--   · Un uso = una compra con ese cupón que no fue rechazada.
--   · El precio con cupón lo calcula el servidor (no se puede trucar).
-- =========================================================

create table if not exists public.cupones (
  codigo    text primary key check (codigo ~ '^[A-Z0-9_-]{3,20}$'),
  pct       numeric not null check (pct > 0 and pct <= 90),
  vence     date,                                  -- último día que vale (hora de Lima) · null = sin vencimiento
  max_usos  integer check (max_usos is null or max_usos > 0),   -- null = sin tope
  uno_por_alumno boolean not null default true,
  planes    text[],                                -- null = todos · 'area' | 'total' | 'descarga'
  activo    boolean not null default true,
  nota      text,
  creado    timestamptz not null default now()
);
alter table public.cupones enable row level security;   -- sin políticas: solo se usa desde las funciones de abajo

alter table public.yape_recargas add column if not exists cupon text;
create index if not exists yape_recargas_cupon on public.yape_recargas (cupon) where cupon is not null;

-- Revisa el cupón para ese alumno (y ese plan, si se da). Devuelve el % o avisa:
--   cupon_no (no existe o está apagado) · cupon_vencido · cupon_agotado · cupon_usado · cupon_plan
create or replace function public.cupon_aplicar(p_codigo text, p_plan text, p_usuario uuid)
returns numeric language plpgsql volatile security definer set search_path = '' as $$
declare c public.cupones;
begin
  select * into c from public.cupones x where x.codigo = upper(trim(coalesce(p_codigo, ''))) for update;
  if c.codigo is null or not c.activo then raise exception 'cupon_no'; end if;
  if c.vence is not null and (now() at time zone 'America/Lima')::date > c.vence then raise exception 'cupon_vencido'; end if;
  if p_plan is not null and c.planes is not null and cardinality(c.planes) > 0 and not (p_plan = any (c.planes)) then raise exception 'cupon_plan'; end if;
  if c.uno_por_alumno and p_usuario is not null and exists (
       select 1 from public.yape_recargas r where r.cupon = c.codigo and r.usuario = p_usuario and r.estado <> 'rechazada') then
    raise exception 'cupon_usado';
  end if;
  if c.max_usos is not null and (select count(*) from public.yape_recargas r where r.cupon = c.codigo and r.estado <> 'rechazada') >= c.max_usos then
    raise exception 'cupon_agotado';
  end if;
  return c.pct;
end $$;
revoke all on function public.cupon_aplicar(text, text, uuid) from public, anon, authenticated;

-- Para la página de Planes: ¿vale este cupón? → { ok, codigo, pct, planes } o { ok: false, error }
create or replace function public.cupon_ver(p_codigo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare uid uuid := auth.uid(); k text := upper(trim(coalesce(p_codigo, ''))); pc numeric; c public.cupones;
begin
  if uid is null then return jsonb_build_object('ok', false, 'error', 'sin_sesion'); end if;
  if k !~ '^[A-Z0-9_-]{3,20}$' then return jsonb_build_object('ok', false, 'error', 'cupon_no'); end if;
  begin
    pc := public.cupon_aplicar(k, null, uid);
  exception when others then
    return jsonb_build_object('ok', false, 'error', case when sqlerrm ~ '^cupon_' then sqlerrm else 'cupon_no' end);
  end;
  select * into c from public.cupones x where x.codigo = k;
  return jsonb_build_object('ok', true, 'codigo', c.codigo, 'pct', c.pct, 'planes', to_jsonb(coalesce(c.planes, '{}'::text[])), 'vence', c.vence);
end $$;
revoke all on function public.cupon_ver(text) from public, anon;
grant execute on function public.cupon_ver(text) to authenticated;

-- Precio que verá el alumno en la ventana de pago (con el cupón, si vale para ese plan)
drop function if exists public.yape_plan_ver(text, text, text);
create or replace function public.yape_plan_ver(p_plan text, p_periodo text, p_area text, p_cupon text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare x record; uid uuid := auth.uid(); k text := nullif(upper(trim(coalesce(p_cupon, ''))), ''); pc numeric; m numeric; err text;
begin
  select * into x from public.yape_plan_precio(p_plan, p_periodo, p_area);
  if x.monto is null then return null; end if;
  m := x.monto;
  if k is not null then
    begin
      pc := public.cupon_aplicar(k, p_plan, uid);
      m := greatest(round(m * (100 - pc) / 100, 2), 0.50);
    exception when others then
      err := case when sqlerrm ~ '^cupon_' then sqlerrm else 'cupon_no' end; k := null;
    end;
  end if;
  return jsonb_build_object('monto', m, 'antes', case when m <> x.monto then coalesce(x.antes, x.monto) else x.antes end, 'sin_cupon', x.monto,
    'cupon', k, 'cupon_pct', pc, 'cupon_error', err,
    'detalle', x.detalle, 'dias', x.dias, 'id', (select j.codigo from public.jugador_id j where j.usuario = uid));
end $$;
revoke all on function public.yape_plan_ver(text, text, text, text) from public, anon;
grant execute on function public.yape_plan_ver(text, text, text, text) to authenticated;

-- La compra recibe el cupón (con valor por defecto, así la web antigua sigue funcionando)
drop function if exists public.yape_pedir_plan(text, text, text, text, text, text);
create or replace function public.yape_pedir_plan(p_plan text, p_periodo text, p_area text, p_codigo text, p_captura text, p_medio text default 'yape', p_cupon text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  aj public.yape_ajustes; pp record; nuevo bigint; cup text := nullif(upper(trim(coalesce(p_cupon, ''))), ''); cpct numeric; mto numeric; mot text; prueba boolean := false; pid bigint;
  cod text := regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g');
  hoy numeric; med text := case when p_medio in ('plin', 'lemon', 'banco') then p_medio else 'yape' end; manana text := to_char((now() at time zone 'America/Lima')::date + 1, 'YYYY-MM-DD');
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  select * into pp from public.yape_plan_precio(p_plan, p_periodo, p_area);
  if pp.monto is null then raise exception 'yape_plan'; end if;
  mto := pp.monto;
  -- Cupón de descuento: se aplica encima de la oferta (cupon_aplicar avisa si no vale)
  if cup is not null then
    cpct := public.cupon_aplicar(cup, p_plan, uid);
    mto := greatest(round(mto * (100 - cpct) / 100, 2), 0.50);
  end if;
  if cod !~ '^\d{3}$' then raise exception 'yape_codigo'; end if;
  if med = 'yape' and cod = '339' then raise exception 'yape_ejemplo'; end if;   -- el número de ejemplo de la ventana
  if coalesce(p_captura, '') !~ ('^' || uid::text || '/') then raise exception 'yape_captura'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.estado in ('esperando', 'revision')) >= 3 then raise exception 'yape_muchas'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.creado > now() - interval '1 day') >= 10 then raise exception 'yape_dia'; end if;
  insert into public.yape_recargas (usuario, paquete, monto, diamantes, codigo, captura, plan, periodo, producto, dias, detalle, limite, medio, cupon)
  values (uid, -1, mto, 0, cod, left(p_captura, 200), p_plan, p_periodo, pp.producto, pp.dias, pp.detalle,
          case when p_plan = 'descarga' then substring(p_periodo from 2)::integer end, med, cup) returning id into nuevo;

  -- 1) ¿Ya llegó el aviso de Yape (MacroDroid)? → activado y verificado
  if public.yape_cruzar(nuevo) then perform public.yape_notificar(nuevo); return public.yape_ver(nuevo); end if;

  -- 2) ¿Se ve raro?
  hoy := (select coalesce(sum(r.monto), 0) from public.yape_recargas r
          where r.usuario = uid and r.id <> nuevo and r.estado = 'aprobada' and r.creado > now() - interval '1 day');
  -- Con la IA prendida el código de 3 dígitos puede repetirse (Yape lo repite): lo que no se repite es el
  -- N.º de operación, que la IA lee y compara (yape_lectura). Sin IA se sigue mirando el código.
  if med = 'yape' and not aj.ia and exists (select 1 from public.yape_recargas r where r.id <> nuevo and r.codigo = cod and r.monto = mto and r.creado > now() - interval '3 days') then mot := 'Ese código ya se usó con el mismo monto';
  elsif exists (select 1 from public.yape_recargas r where r.usuario = uid and r.estado = 'rechazada' and r.creado > now() - interval '30 days') then mot := 'Tiene una recarga rechazada';
  elsif not aj.auto then mot := 'Aprobación automática apagada'; prueba := true;
  elsif med <> 'yape' and not aj.ia then mot := 'Pagó por ' || case med when 'plin' then 'Plin' when 'lemon' then 'Lemon' else 'B. Nación/banco' end || ' (revisa la captura)'; prueba := true;
  elsif mto > aj.tope then mot := 'Monto alto (más de S/ ' || public.yape_sol(aj.tope) || ')'; prueba := true;
  elsif hoy + mto > aj.tope_dia then mot := 'Pasó su límite del día (S/ ' || public.yape_sol(aj.tope_dia) || ')'; prueba := true;
  end if;

  if mot is null and aj.ia then
    -- 3) Todo normal y lectura con IA prendida: espera a que la IA lea la captura (Edge Function leer-yape)
    update public.yape_recargas set ia_pend = true where id = nuevo;
    return public.yape_ver(nuevo);
  elsif mot is null then
    perform public.yape_acreditar(nuevo, 'confianza', null);
  else
    -- Prueba hasta mañana, una vez cada 30 días
    if prueba and exists (select 1 from public.yape_recargas r where r.usuario = uid and r.id <> nuevo and r.prueba is not null and r.creado > now() - interval '30 days') then
      prueba := false; mot := mot || ' · ya usó una prueba este mes';
    end if;
    if prueba then
      insert into public.accesos_id (usuario, producto, vence, nota, limite_dia)
      values (uid, pp.producto, manana, left('Prueba Yape (en revisión) · ' || pp.detalle, 120),
              case when p_plan = 'descarga' then substring(p_periodo from 2)::integer end) returning id into pid;
    end if;
    update public.yape_recargas set estado = 'revision', motivo = mot, prueba = pid where id = nuevo;
  end if;
  perform public.yape_notificar(nuevo);
  return public.yape_ver(nuevo);
end $$;
revoke all on function public.yape_pedir_plan(text, text, text, text, text, text, text) from public, anon;
grant execute on function public.yape_pedir_plan(text, text, text, text, text, text, text) to authenticated;

-- El aviso de WhatsApp dice si usó cupón
create or replace function public.yape_notificar(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; quien text; jid integer; url text; t text; pr text := ''; md text;
begin
  update public.yape_recargas set avisado = true where id = p_id and not avisado returning * into r;
  if r.id is null then return; end if;
  if r.ia_pend and r.estado = 'esperando' then update public.yape_recargas set avisado = false where id = p_id; return; end if;  -- aún la lee la IA
  md := case coalesce(r.medio, 'yape') when 'plin' then 'Pago por PLIN, operacion termina en ' || r.codigo when 'lemon' then 'Pago por LEMON, operacion termina en ' || r.codigo when 'banco' then 'Pago desde B. NACION/BANCO, operacion termina en ' || r.codigo else 'Codigo de seguridad: ' || r.codigo end
    || coalesce(', N. operacion ' || r.operacion, '') || coalesce('. Uso el CUPON ' || r.cupon, '');
  select coalesce(nullif(trim(p.apodo), ''), nullif(trim(p.nombre), ''), 'Un alumno') into quien from public.perfiles p where p.id = r.usuario;
  select j.codigo into jid from public.jugador_id j where j.usuario = r.usuario;
  url := 'https://modocachimbo.com/yape.html?t=' || r.token;
  if r.plan is not null and r.prueba is not null then pr := E'Ya tiene ACCESO DE PRUEBA hasta mañana.\n'; end if;
  if r.estado = 'revision' then
    begin
      perform net.http_post(
        url := 'https://tvcrhogybfxphpzpjnis.supabase.co/functions/v1/enviar-push',
        headers := '{"Content-Type": "application/json"}'::jsonb,
        body := jsonb_build_object('accion', 'yape', 'id', p_id, 'secreto', (select secreto from public.push_ajustes where id = 1)));
    exception when others then null;
    end;
    t := case when r.plan is null then 'Yape EN REVISION: S/ ' else 'Compra de PLAN en revision: S/ ' end || public.yape_sol(r.monto) || E'\n' ||
         coalesce(quien, 'Un alumno') || coalesce(' (ID ' || jid || ')', '') || ' pide ' || public.yape_que(r) || '. ' || md || E'\n' ||
         coalesce('Motivo: ' || r.motivo || E'\n', '') || pr ||
         E'\nRevisa tu Yape y toca:\nAPROBAR: ' || url || '&a=si' || E'\nRECHAZAR: ' || url || '&a=no';
  else
    t := case when r.plan is null then 'Yape aprobado solo: S/ ' else 'Plan activado solo: S/ ' end || public.yape_sol(r.monto) || E'\n' ||
         coalesce(quien, 'Un alumno') || coalesce(' (ID ' || jid || ')', '') || ' recibio ' || public.yape_que(r) || '. ' || md || E'\n' ||
         case when r.como = 'ia' then E'La IA leyo la captura y coincide (monto, codigo, operacion, destino y fecha).\n' else '' end ||
         E'\nSi NO te llego ese Yape, toca:\nNO ME LLEGO: ' || url || '&a=quitar';
  end if;
  perform public.yape_wsp(t);
end $$;
revoke all on function public.yape_notificar(bigint) from public, anon, authenticated;

-- ---------- Panel: lista, crear/editar y borrar cupones ----------
create or replace function public.cupones_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'codigo', c.codigo, 'pct', c.pct, 'vence', c.vence, 'max_usos', c.max_usos, 'uno_por_alumno', c.uno_por_alumno,
      'planes', to_jsonb(coalesce(c.planes, '{}'::text[])), 'activo', c.activo, 'nota', c.nota, 'creado', c.creado,
      'usos', (select count(*) from public.yape_recargas r where r.cupon = c.codigo and r.estado <> 'rechazada'),
      'aprobadas', (select count(*) from public.yape_recargas r where r.cupon = c.codigo and r.estado = 'aprobada'),
      'soles', (select coalesce(sum(r.monto), 0) from public.yape_recargas r where r.cupon = c.codigo and r.estado = 'aprobada'))
    order by c.activo desc, c.creado desc) from public.cupones c), '[]'::jsonb);
end $$;
revoke all on function public.cupones_admin() from public, anon;
grant execute on function public.cupones_admin() to authenticated;

-- p: { codigo, pct, vence ('YYYY-MM-DD' o null), max_usos (o null), uno_por_alumno, planes ([] = todos), activo, nota }
create or replace function public.cupon_guardar(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare k text := upper(trim(coalesce(p ->> 'codigo', ''))); pl text[];
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if k !~ '^[A-Z0-9_-]{3,20}$' then raise exception 'cupon_codigo'; end if;
  if coalesce(p ->> 'pct', '') !~ '^\d+(\.\d+)?$' or (p ->> 'pct')::numeric <= 0 or (p ->> 'pct')::numeric > 90 then raise exception 'cupon_pct'; end if;
  select array_agg(x) into pl from jsonb_array_elements_text(case when jsonb_typeof(p -> 'planes') = 'array' then p -> 'planes' else '[]'::jsonb end) x
   where x in ('area', 'total', 'descarga');
  insert into public.cupones (codigo, pct, vence, max_usos, uno_por_alumno, planes, activo, nota)
  values (k, (p ->> 'pct')::numeric, nullif(p ->> 'vence', '')::date,
          case when coalesce(p ->> 'max_usos', '') ~ '^\d+$' and (p ->> 'max_usos')::integer > 0 then (p ->> 'max_usos')::integer end,
          coalesce((p ->> 'uno_por_alumno')::boolean, true), pl, coalesce((p ->> 'activo')::boolean, true), left(nullif(trim(p ->> 'nota'), ''), 120))
  on conflict (codigo) do update set pct = excluded.pct, vence = excluded.vence, max_usos = excluded.max_usos,
    uno_por_alumno = excluded.uno_por_alumno, planes = excluded.planes, activo = excluded.activo, nota = excluded.nota;
  return jsonb_build_object('ok', true, 'codigo', k);
end $$;
revoke all on function public.cupon_guardar(jsonb) from public, anon;
grant execute on function public.cupon_guardar(jsonb) to authenticated;

create or replace function public.cupon_borrar(p_codigo text)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  delete from public.cupones where codigo = upper(trim(coalesce(p_codigo, '')));
end $$;
revoke all on function public.cupon_borrar(text) from public, anon;
grant execute on function public.cupon_borrar(text) to authenticated;
