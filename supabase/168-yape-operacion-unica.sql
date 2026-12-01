-- =========================================================
-- Modo Cachimbo · Yape: N.º de operación único + pagos desde Plin, Lemon y bancos
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 155 y 157 (lectura con IA) ya corridos, y volver a subir la
-- Edge Function «leer-yape» (supabase/funciones/leer-yape/index.ts).
--
--   · El código de seguridad (3 dígitos) puede repetirse entre pagos
--     distintos; el N.º de operación NO. Por dentro la IA ahora exige:
--       - N.º de operación leído (si no → revisión),
--       - y único: si ya está en otra compra (aprobada, en revisión o
--         rechazada) → revisión «N.º de operación … ya usado en #…».
--   · Con la IA prendida, un código repetido ya no manda a revisión por sí
--     solo. Con la IA apagada se sigue revisando el código como antes.
--   · El alumno elige con qué pagó: Yape · Plin · Lemon · B. Nación (todo llega
--     a tu Yape). En Yape escribe el código de seguridad; en los demás,
--     los últimos 3 números del N.º de operación. La IA lo compara con la
--     operación completa y avisa si la captura no es del medio que eligió.
--   · Plin/bancos no se cruzan con el aviso del celular (no trae código):
--     se aprueban con la IA; con la IA apagada van a revisión.
--   · La base no deja guardar dos compras con el mismo N.º de operación.
-- =========================================================

alter table public.yape_recargas add column if not exists medio text not null default 'yape';
do $$ begin
  alter table public.yape_recargas add constraint yape_recargas_medio_chk check (medio in ('yape', 'plin', 'lemon', 'banco'));
exception when duplicate_object then null; end $$;

-- Las funciones de compra reciben el medio (con valor por defecto, así la web antigua sigue funcionando)
drop function if exists public.yape_pedir_plan(text, text, text, text, text);
drop function if exists public.yape_pedir(integer, text, text);

create or replace function public.yape_cruzar(p_id bigint)
returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; a bigint;
begin
  if not (select auto from public.yape_ajustes where id = 1) then return false; end if;
  select * into r from public.yape_recargas x where x.id = p_id;
  if r.id is null or r.estado not in ('esperando', 'revision') then return false; end if;
  -- Plin / otros bancos: el aviso de Yape no trae código de seguridad (lo que escribió es el final de la operación)
  if coalesce(r.medio, 'yape') <> 'yape' then return false; end if;
  select v.id into a from public.yape_avisos v
   where v.recarga is null and v.monto = r.monto and v.codigo = r.codigo
     and v.recibido between r.creado - interval '6 hours' and r.creado + interval '6 hours'
   order by abs(extract(epoch from v.recibido - r.creado)) limit 1 for update skip locked;
  if a is null then return false; end if;
  return public.yape_acreditar(p_id, 'auto', a);
end $$;
revoke all on function public.yape_cruzar(bigint) from public, anon, authenticated;

create or replace function public.yape_lectura(p_id bigint, p_usuario uuid, p_datos jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  r public.yape_recargas; aj public.yape_ajustes; malo text[] := '{}';
  m numeric; c text; f date; dd text; dn text; op text; otro bigint; dia date; vio text;
  nom_medio text;
begin
  select * into r from public.yape_recargas x where x.id = p_id for update;
  -- p_usuario null = un administrador la vuelve a leer desde el panel (solo anota, no decide si ya estaba decidida)
  if r.id is null or (p_usuario is not null and r.usuario is distinct from p_usuario) then raise exception 'yape_no_es_tuya'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  p_datos := coalesce(p_datos, '{}'::jsonb);
  op := nullif(regexp_replace(coalesce(p_datos ->> 'operacion', ''), '\D', '', 'g'), '');
  if length(op) < 6 then op := null; end if;   -- un N.º de operación de Yape tiene 8 o más cifras: menos es mala lectura
  -- ¿Ese N.º de operación ya está en otra compra (en cualquier estado)? Es único: una captura sirve una sola vez
  if op is not null then select x.id into otro from public.yape_recargas x where x.id <> r.id and x.operacion = op order by x.id limit 1; end if;
  update public.yape_recargas set lectura = p_datos || jsonb_build_object('leido', now()),
    operacion = case when otro is null then coalesce(op, operacion) else operacion end where id = r.id;

  if p_datos ? 'error' then
    malo := malo || ('No se pudo leer la captura (' || left(p_datos ->> 'error', 60) || ')');
  else
    begin m := replace(nullif(p_datos ->> 'monto', ''), ',', '.')::numeric; exception when others then m := null; end;
    c := nullif(regexp_replace(coalesce(p_datos ->> 'codigo', ''), '\D', '', 'g'), '');
    begin f := (p_datos ->> 'fecha')::date; exception when others then f := null; end;
    dd := nullif(regexp_replace(coalesce(p_datos ->> 'destino_digitos', ''), '\D', '', 'g'), '');
    dn := nullif(trim(coalesce(p_datos ->> 'destinatario', '')), '');
    dia := (r.creado at time zone 'America/Lima')::date;
    nom_medio := case r.medio when 'plin' then 'Plin' when 'lemon' then 'Lemon' when 'banco' then 'B. Nación/banco' else 'Yape' end;
    if coalesce((p_datos ->> 'es_pago')::boolean, (p_datos ->> 'es_yape')::boolean, true) = false then malo := malo || 'No parece una constancia de pago'::text; end if;
    -- ¿La captura es del medio que eligió? (Plin y bancos se confunden entre sí: solo importa Yape o no)
    vio := lower(coalesce(p_datos ->> 'medio', ''));
    if vio in ('yape', 'plin', 'lemon', 'banco') and (vio = 'yape') <> (coalesce(r.medio, 'yape') = 'yape') then
      malo := malo || ('Eligió ' || nom_medio || ' pero la captura parece de ' || case vio when 'yape' then 'Yape' when 'plin' then 'Plin' when 'lemon' then 'Lemon' else 'un banco' end);
    end if;
    -- Señales de edición (letras distintas, cifras desalineadas, borrones…). No es infalible: solo la manda a revisión
    if lower(coalesce(p_datos ->> 'editada', 'false')) = 'true' then
      malo := malo || ('Posible captura editada' || coalesce(' (' || left(nullif(trim(p_datos ->> 'senales'), ''), 80) || ')', ''));
    end if;
    if m is null then malo := malo || 'No se leyó el monto'::text;
    elsif abs(m - r.monto) > 0.001 then malo := malo || ('La captura dice S/ ' || public.yape_sol(m) || ', pidió S/ ' || public.yape_sol(r.monto)); end if;
    if coalesce(r.medio, 'yape') = 'yape' then
      if c is null then malo := malo || 'No se leyó el código de seguridad'::text;
      elsif c <> r.codigo then malo := malo || ('Código en la captura: ' || c || ' (escribió ' || r.codigo || ')'); end if;
    elsif op is not null and right(op, 3) <> r.codigo then
      -- Plin / otros bancos: escribió los últimos 3 números de la operación
      malo := malo || ('Operación termina en ' || right(op, 3) || ' (escribió ' || r.codigo || ')');
    end if;
    if dd is not null and right(dd, 3) <> aj.destino then malo := malo || ('Yapeó a otro número (***' || right(dd, 3) || ')');
    elsif dd is null and dn is not null and dn not ilike (aj.destino_nombre || '%') then malo := malo || ('Yapeó a otra persona (' || left(dn, 30) || ')'); end if;
    if f is not null and (f > dia + 1 or f < dia - 2) then malo := malo || ('Captura de otra fecha (' || to_char(f, 'DD/MM/YYYY') || ')'); end if;
    -- N.º de operación: obligatorio y exclusivo (el código de seguridad sí puede repetirse)
    if op is null then malo := malo || 'No se leyó el N.º de operación'::text;
    elsif otro is not null then malo := malo || ('N.º de operación ' || op || ' ya usado en la compra #' || otro); end if;
  end if;

  if r.ia_pend and r.estado = 'esperando' then
    update public.yape_recargas set ia_pend = false where id = r.id;
    if cardinality(malo) = 0 then
      perform public.yape_acreditar(r.id, 'ia', null);
    else
      update public.yape_recargas set estado = 'revision', motivo = 'IA: ' || array_to_string(malo, ' · ') where id = r.id;
    end if;
    perform public.yape_notificar(r.id);
  elsif cardinality(malo) > 0 and r.estado in ('esperando', 'revision') then
    update public.yape_recargas set motivo = left(coalesce(nullif(regexp_replace(coalesce(motivo, ''), '( · )?IA: .*$', ''), '') || ' · ', '') || 'IA: ' || array_to_string(malo, ' · '), 300) where id = r.id;
  end if;
  return jsonb_build_object('ok', true, 'problemas', to_jsonb(malo));
end $$;
revoke all on function public.yape_lectura(bigint, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.yape_lectura(bigint, uuid, jsonb) to service_role;

create or replace function public.yape_pedir_plan(p_plan text, p_periodo text, p_area text, p_codigo text, p_captura text, p_medio text default 'yape')
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  aj public.yape_ajustes; pp record; nuevo bigint; mot text; prueba boolean := false; pid bigint;
  cod text := regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g');
  hoy numeric; med text := case when p_medio in ('plin', 'lemon', 'banco') then p_medio else 'yape' end; manana text := to_char((now() at time zone 'America/Lima')::date + 1, 'YYYY-MM-DD');
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  select * into pp from public.yape_plan_precio(p_plan, p_periodo, p_area);
  if pp.monto is null then raise exception 'yape_plan'; end if;
  if cod !~ '^\d{3}$' then raise exception 'yape_codigo'; end if;
  if med = 'yape' and cod = '339' then raise exception 'yape_ejemplo'; end if;   -- el número de ejemplo de la ventana
  if coalesce(p_captura, '') !~ ('^' || uid::text || '/') then raise exception 'yape_captura'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.estado in ('esperando', 'revision')) >= 3 then raise exception 'yape_muchas'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.creado > now() - interval '1 day') >= 10 then raise exception 'yape_dia'; end if;
  insert into public.yape_recargas (usuario, paquete, monto, diamantes, codigo, captura, plan, periodo, producto, dias, detalle, limite, medio)
  values (uid, -1, pp.monto, 0, cod, left(p_captura, 200), p_plan, p_periodo, pp.producto, pp.dias, pp.detalle,
          case when p_plan = 'descarga' then substring(p_periodo from 2)::integer end, med) returning id into nuevo;

  -- 1) ¿Ya llegó el aviso de Yape (MacroDroid)? → activado y verificado
  if public.yape_cruzar(nuevo) then perform public.yape_notificar(nuevo); return public.yape_ver(nuevo); end if;

  -- 2) ¿Se ve raro?
  hoy := (select coalesce(sum(r.monto), 0) from public.yape_recargas r
          where r.usuario = uid and r.id <> nuevo and r.estado = 'aprobada' and r.creado > now() - interval '1 day');
  -- Con la IA prendida el código de 3 dígitos puede repetirse (Yape lo repite): lo que no se repite es el
  -- N.º de operación, que la IA lee y compara (yape_lectura). Sin IA se sigue mirando el código.
  if med = 'yape' and not aj.ia and exists (select 1 from public.yape_recargas r where r.id <> nuevo and r.codigo = cod and r.monto = pp.monto and r.creado > now() - interval '3 days') then mot := 'Ese código ya se usó con el mismo monto';
  elsif exists (select 1 from public.yape_recargas r where r.usuario = uid and r.estado = 'rechazada' and r.creado > now() - interval '30 days') then mot := 'Tiene una recarga rechazada';
  elsif not aj.auto then mot := 'Aprobación automática apagada'; prueba := true;
  elsif med <> 'yape' and not aj.ia then mot := 'Pagó por ' || case med when 'plin' then 'Plin' when 'lemon' then 'Lemon' else 'B. Nación/banco' end || ' (revisa la captura)'; prueba := true;
  elsif pp.monto > aj.tope then mot := 'Monto alto (más de S/ ' || public.yape_sol(aj.tope) || ')'; prueba := true;
  elsif hoy + pp.monto > aj.tope_dia then mot := 'Pasó su límite del día (S/ ' || public.yape_sol(aj.tope_dia) || ')'; prueba := true;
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
revoke all on function public.yape_pedir_plan(text, text, text, text, text, text) from public, anon;
grant execute on function public.yape_pedir_plan(text, text, text, text, text, text) to authenticated;

create or replace function public.yape_pedir(p_paquete integer, p_codigo text, p_captura text, p_medio text default 'yape')
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  aj public.yape_ajustes;
  m numeric; d integer; nuevo bigint; mot text;
  cod text := regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g');
  hoy numeric; med text := case when p_medio in ('plin', 'lemon', 'banco') then p_medio else 'yape' end;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  select x.monto, x.diamantes into m, d from public.yape_paquete(p_paquete) x;
  if m is null then raise exception 'yape_paquete'; end if;
  if cod !~ '^\d{3}$' then raise exception 'yape_codigo'; end if;
  if med = 'yape' and cod = '339' then raise exception 'yape_ejemplo'; end if;   -- el número de ejemplo de la ventana
  if coalesce(p_captura, '') !~ ('^' || uid::text || '/') then raise exception 'yape_captura'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.estado in ('esperando', 'revision')) >= 3 then raise exception 'yape_muchas'; end if;
  if (select count(*) from public.yape_recargas r where r.usuario = uid and r.creado > now() - interval '1 day') >= 10 then raise exception 'yape_dia'; end if;
  insert into public.yape_recargas (usuario, paquete, monto, diamantes, codigo, captura, medio)
  values (uid, p_paquete, m, d, cod, left(p_captura, 200), med) returning id into nuevo;

  -- 1) ¿Ya llegó el aviso de Yape (MacroDroid)? → aprobado y verificado
  if public.yape_cruzar(nuevo) then return public.yape_ver(nuevo); end if;

  -- 2) ¿Se ve raro?
  hoy := (select coalesce(sum(r.monto), 0) from public.yape_recargas r
          where r.usuario = uid and r.id <> nuevo and r.estado = 'aprobada' and r.creado > now() - interval '1 day');
  if not aj.auto then mot := 'Aprobación automática apagada';
  elsif m > aj.tope then mot := 'Monto alto (más de S/ ' || trim(to_char(aj.tope, 'FM999990.##')) || ')';
  elsif med = 'yape' and not aj.ia and exists (select 1 from public.yape_recargas r where r.id <> nuevo and r.codigo = cod and r.monto = m and r.creado > now() - interval '3 days') then mot := 'Ese código ya se usó con el mismo monto';   -- con IA manda el N.º de operación
  elsif hoy + m > aj.tope_dia then mot := 'Pasó su límite del día (S/ ' || trim(to_char(aj.tope_dia, 'FM999990.##')) || ')';
  elsif med <> 'yape' and not aj.ia then mot := 'Pagó por ' || case med when 'plin' then 'Plin' when 'lemon' then 'Lemon' else 'B. Nación/banco' end || ' (revisa la captura)';
  elsif exists (select 1 from public.yape_recargas r where r.usuario = uid and r.estado = 'rechazada' and r.creado > now() - interval '30 days') then mot := 'Tiene una recarga rechazada';
  end if;

  if mot is null and aj.ia then
    -- 3) Todo normal y lectura con IA prendida: espera a que la IA lea la captura (Edge Function leer-yape)
    update public.yape_recargas set ia_pend = true where id = nuevo;
    return public.yape_ver(nuevo);
  elsif mot is null then
    -- 3) Monto bajo y todo normal → aprobado al instante (te llega WhatsApp con «No me llegó»)
    perform public.yape_acreditar(nuevo, 'confianza', null);
  else
    update public.yape_recargas set estado = 'revision', motivo = mot where id = nuevo;
  end if;
  perform public.yape_notificar(nuevo);
  return public.yape_ver(nuevo);
end $$;
revoke all on function public.yape_pedir(integer, text, text, text) from public, anon;
grant execute on function public.yape_pedir(integer, text, text, text) to authenticated;

create or replace function public.yape_notificar(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; quien text; jid integer; url text; t text; pr text := ''; md text;
begin
  update public.yape_recargas set avisado = true where id = p_id and not avisado returning * into r;
  if r.id is null then return; end if;
  if r.ia_pend and r.estado = 'esperando' then update public.yape_recargas set avisado = false where id = p_id; return; end if;  -- aún la lee la IA
  md := case coalesce(r.medio, 'yape') when 'plin' then 'Pago por PLIN, operacion termina en ' || r.codigo when 'lemon' then 'Pago por LEMON, operacion termina en ' || r.codigo when 'banco' then 'Pago desde B. NACION/BANCO, operacion termina en ' || r.codigo else 'Codigo de seguridad: ' || r.codigo end
    || coalesce(', N. operacion ' || r.operacion, '');
  select coalesce(nullif(trim(p.apodo), ''), nullif(trim(p.nombre), ''), 'Un alumno') into quien from public.perfiles p where p.id = r.usuario;
  select j.codigo into jid from public.jugador_id j where j.usuario = r.usuario;
  url := 'https://modocachimbo.github.io/modocachimbo/yape.html?t=' || r.token;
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

-- Índice único: dos compras no pueden tener el mismo N.º de operación.
-- Si ya hubiera repetidos de antes, no se crea y te avisa (revísalos en el panel).
do $$
begin
  if exists (select 1 from public.yape_recargas where operacion is not null group by operacion having count(*) > 1) then
    raise notice 'Hay N.º de operación repetidos de antes: no se creó el índice único (la revisión igual funciona).';
  else
    create unique index if not exists yape_recargas_op_unica on public.yape_recargas (operacion) where operacion is not null;
  end if;
end $$;
