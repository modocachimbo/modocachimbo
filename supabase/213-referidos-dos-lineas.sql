-- =========================================================
-- Modo Cachimbo · 213 · «Invita a 5» con dos líneas (Leyenda y Amatista)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Va después de 191–194, 205 y 208.
--   · Cada amigo suma días de Leyenda al toque, sin esperar a juntar 5:
--       Leyenda : mensual +6 (5 amigos = 30 días) · 2 semanas +3 · 1 semana +2
--       Amatista: mensual +2 (5 amigos = 10 días) · 2 semanas +1 · 1 semana +1
--     (3 meses da lo mismo que el mensual)
--   · El amigo gana días extra según su plan: mensual +3 · 2 semanas +2 · 1 semana +1.
--   · Un amigo cuenta una vez en cada línea: si paga Amatista y después Leyenda (o al revés),
--     suma en las dos. Renovar el mismo plan no suma. Sus días extra son solo en su primer plan.
--   · Cada línea tiene su propio tope (referidos_ajustes.maximo = 5) por ciclo.
--   · Los días de regalo se suman al final de cualquier Leyenda vigente
--     (antes corrían a la vez que el plan comprado) y ya no traen Descargas PDF.
--   · Los días ya entregados no se tocan. Las columnas premios y dias_amigo quedan sin uso.
-- =========================================================

alter table public.referidos_ajustes add column if not exists por_plan jsonb not null
  default '{"total":{"dias":6,"quince":3,"semana":2},"area":{"dias":2,"quince":1,"semana":1},"amigo":{"dias":3,"quince":2,"semana":1}}';
-- Por si ya se corrió la primera versión de este archivo (no tenía 'amigo')
alter table public.referidos_ajustes alter column por_plan
  set default '{"total":{"dias":6,"quince":3,"semana":2},"area":{"dias":2,"quince":1,"semana":1},"amigo":{"dias":3,"quince":2,"semana":1}}';
update public.referidos_ajustes set por_plan = default where not por_plan ? 'amigo';

-- Una fila por amigo y línea (antes: una por amigo). segundo = la fila del otro plan
alter table public.referidos add column if not exists segundo boolean not null default false;
alter table public.referidos drop constraint if exists referidos_pkey;
create unique index if not exists referidos_invitado_linea on public.referidos (invitado, segundo);

-- Suma días de Leyenda desde que le vence la que tenga (comprada, de regalo o por código)
create or replace function public.referido_dar_leyenda(p_usuario uuid, p_dias integer, p_nota text)
returns bigint language plpgsql volatile security definer set search_path = '' as $$
declare hoy date := (now() at time zone 'America/Lima')::date; base date; acc bigint;
begin
  select greatest(hoy, coalesce(max(a.vence)::date, hoy)) into base from public.accesos_id a
   where a.usuario = p_usuario and 'TODO-VIP' = any (string_to_array(a.producto, ',')) and a.quitado is null
     and a.vence is not null and a.vence >= to_char(hoy, 'YYYY-MM-DD');
  insert into public.accesos_id (usuario, producto, vence, nota)
  values (p_usuario, 'TODO-VIP,offline-VIP', to_char(coalesce(base, hoy) + p_dias, 'YYYY-MM-DD'), left(p_nota, 120))
  returning id into acc;
  return acc;
end $$;
revoke all on function public.referido_dar_leyenda(uuid, integer, text) from public, anon, authenticated;

-- Al aprobar / rechazar un pago de plan
create or replace function public.referido_por_pago()
returns trigger language plpgsql security definer set search_path = '' as $$
declare rf public.referidos; aj public.referidos_ajustes; n integer; d integer; e integer; dur text; acc bigint; quien text;
begin
  if new.plan is null or new.plan not in ('area','total') then return new; end if;
  -- Primera fila del amigo: bloquea para que dos pagos suyos vayan de a uno
  select * into rf from public.referidos where invitado = new.usuario and not segundo for update;
  if rf.invitado is null then return new; end if;
  select * into aj from public.referidos_ajustes where id = 1;

  if new.estado = 'aprobada' and old.estado is distinct from 'aprobada' and coalesce(aj.activo, false) then
    if rf.estado <> 'pendiente' then
      -- Ya contó con un plan: solo suma si ahora paga el OTRO plan por primera vez y nada suyo está anulado
      if rf.recarga = new.id or rf.plan = new.plan or exists (select 1 from public.referidos where invitado = new.usuario and (segundo or estado = 'anulado')) then return new; end if;
      insert into public.referidos (invitado, anfitrion, segundo) values (rf.invitado, rf.anfitrion, true) returning * into rf;
    end if;
    -- Dos pagos a la vez del mismo anfitrión: de a uno, para no pasar el tope
    perform pg_advisory_xact_lock(hashtext('referido:' || rf.anfitrion::text));
    dur := case when new.dias <= 7 then 'semana' when new.dias <= 14 then 'quince' else 'dias' end;   -- dias = mensual o 3 meses
    d := coalesce((aj.por_plan -> new.plan ->> dur)::integer, 0);
    e := case when rf.segundo then 0 else coalesce((aj.por_plan -> 'amigo' ->> dur)::integer, 0) end;
    select count(*) into n from public.referidos where anfitrion = rf.anfitrion and ciclo = aj.ciclo and estado = 'valido' and plan = new.plan;
    -- Días extra del amigo (también si la línea de quien lo invitó ya está llena): si el plan ya está activo van aquí; si espera en el Correo, los suma yape_plan_activar (205)
    if e > 0 and new.acceso is not null then
      update public.accesos_id set vence = to_char(vence::date + e, 'YYYY-MM-DD') where id = new.acceso and quitado is null;
    end if;
    if n >= aj.maximo then
      update public.referidos set estado = 'tope', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now(), dias_anf = 0, dias_inv = e where invitado = rf.invitado and segundo = rf.segundo;
      return new;
    end if;
    n := n + 1;
    select coalesce(nullif(trim(p.apodo), ''), nullif(trim(p.nombre), '')) into quien from public.perfiles p where p.id = new.usuario;
    quien := coalesce(quien, 'un amigo');
    if d > 0 then
      acc := public.referido_dar_leyenda(rf.anfitrion, d, 'Invita a 5 · ' || case new.plan when 'total' then 'Leyenda ' else 'Amatista ' end || n || ' (' || quien || ')');
    end if;
    update public.referidos set estado = 'valido', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now(),
           acc_anf = acc, dias_anf = d, dias_inv = e where invitado = rf.invitado and segundo = rf.segundo;

  -- Rechazado después: se anula y se quitan los días del anfitrión (el plan del amigo ya lo quita 146)
  elsif new.estado = 'rechazada' and old.estado is distinct from 'rechazada' then
    select * into rf from public.referidos where invitado = new.usuario and recarga = new.id and estado in ('valido','tope') for update;
    if rf.invitado is null then return new; end if;
    if rf.acc_anf is not null then update public.accesos_id set quitado = now() where id = rf.acc_anf and quitado is null; end if;
    update public.referidos set estado = 'anulado', nota = 'Pago rechazado' where invitado = rf.invitado and segundo = rf.segundo;
  end if;
  return new;
end $$;

-- Activar el plan desde el Correo: igual que 205, pero el amigo recibe sus días extra aunque la línea de quien lo invitó esté llena
create or replace function public.yape_plan_activar(p_id bigint, u uuid)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; hoy date := (now() at time zone 'America/Lima')::date; base date; acc bigint; v_vence text; sem integer; extra integer;
begin
  select * into r from public.yape_recargas x where x.id = p_id and x.usuario = u for update;
  if r.id is null or r.plan is null or r.estado <> 'aprobada' or r.activado is not null or r.acceso is not null then return null; end if;
  -- Si ya tenía ese plan, se suma desde que le vence
  select greatest(hoy, coalesce(max(a.vence)::date, hoy)) into base from public.accesos_id a
   where a.usuario = r.usuario and a.producto = r.producto and a.quitado is null and a.vence is not null
     and a.id is distinct from r.prueba and a.vence >= to_char(hoy, 'YYYY-MM-DD');
  -- «Invita a 5» (191): los días extra del amigo, que antes se sumaban al aprobar
  select coalesce(max(f.dias_inv), 0) into extra from public.referidos f
   where f.invitado = r.usuario and f.recarga = r.id and f.estado in ('valido', 'tope');
  v_vence := to_char(coalesce(base, hoy) + r.dias + coalesce(extra, 0), 'YYYY-MM-DD');
  if r.prueba is not null then
    update public.accesos_id set vence = v_vence, nota = left('Yape S/ ' || public.yape_sol(r.monto) || ' · ' || r.detalle, 120), visto = false, limite_dia = r.limite
     where id = r.prueba and quitado is null returning id into acc;
  end if;
  if acc is null then
    insert into public.accesos_id (usuario, producto, vence, nota, limite_dia)
    values (r.usuario, r.producto, v_vence, left('Yape S/ ' || public.yape_sol(r.monto) || ' · ' || r.detalle, 120), r.limite)
    returning id into acc;
  end if;
  -- Regalo: vidas ilimitadas por N semanas (Panel → Planes y precios)
  sem := case when r.plan in ('area', 'total') then public.plan_vidas_semanas(r.plan) else 0 end;
  if sem > 0 then
    perform public.cz_estado(r.usuario);
    update public.corazones set infinito_hasta = greatest(coalesce(infinito_hasta, now()), now()) + sem * interval '7 days', actualizado = now()
     where usuario = r.usuario;
  end if;
  update public.yape_recargas set acceso = acc, activado = now(), vidas = case when sem > 0 then sem else vidas end where id = p_id;
  return v_vence;
end $$;
revoke all on function public.yape_plan_activar(bigint, uuid) from public, anon, authenticated;

-- Usar un código: igual que 193, con el texto nuevo
create or replace function public.referido_usar(p_codigo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); anf uuid; aj public.referidos_ajustes; nacio timestamptz;
begin
  if yo is null then raise exception 'Inicia sesión'; end if;
  select * into aj from public.referidos_ajustes where id = 1;
  if not coalesce(aj.activo, false) then return jsonb_build_object('ok', false, 'msg', 'Invitaciones pausadas'); end if;
  anf := public.referido_usuario(p_codigo);
  if anf is null then return jsonb_build_object('ok', false, 'msg', 'Ese código no existe'); end if;
  if anf = yo then return jsonb_build_object('ok', false, 'msg', 'No puedes usar tu propio código'); end if;
  if exists (select 1 from public.referidos where invitado = yo) then return jsonb_build_object('ok', false, 'msg', 'Ya usaste un código'); end if;
  if exists (select 1 from public.referidos where invitado = anf and anfitrion = yo) then return jsonb_build_object('ok', false, 'msg', 'No pueden invitarse entre los dos'); end if;
  if exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada') then
    return jsonb_build_object('ok', false, 'msg', 'Solo vale si nunca pagaste un plan'); end if;
  insert into public.referidos (invitado, anfitrion) values (yo, anf);
  return jsonb_build_object('ok', true, 'msg', 'Código guardado: ganas hasta +' || coalesce(aj.por_plan -> 'amigo' ->> 'dias', '3') || ' días extra en tu primer plan');
end $$;
revoke all on function public.referido_usar(text) from public, anon;
grant execute on function public.referido_usar(text) to authenticated;

-- Lo que ve el alumno: igual que 193 + 'lineas' y los días que dio cada amigo
create or replace function public.referidos_mio()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); aj public.referidos_ajustes; lin jsonb;
begin
  if yo is null then return null; end if;
  select * into aj from public.referidos_ajustes where id = 1;
  select jsonb_object_agg(x.id, jsonb_build_object('max', aj.maximo,
      'dias', coalesce((aj.por_plan -> x.id ->> 'dias')::integer, 0), 'quince', coalesce((aj.por_plan -> x.id ->> 'quince')::integer, 0), 'semana', coalesce((aj.por_plan -> x.id ->> 'semana')::integer, 0),
      'van', (select count(*) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido' and r.plan = x.id),
      'gano', (select coalesce(sum(r.dias_anf), 0) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido' and r.plan = x.id)))
    into lin from (values ('total'), ('area')) x(id);
  return jsonb_build_object(
    'activo', aj.activo, 'ciclo', aj.ciclo, 'maximo', aj.maximo, 'premios', aj.premios, 'dias_amigo', aj.por_plan -> 'amigo' -> 'dias', 'extra', aj.por_plan -> 'amigo', 'lineas', lin,
    'codigo', 'MC-' || public.jugador_codigo(yo),
    'me_invito', (select 'MC-' || public.jugador_codigo(r.anfitrion) from public.referidos r where r.invitado = yo and not r.segundo),
    'pague', exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'puedo_usar', not exists (select 1 from public.referidos r where r.invitado = yo)
       and not exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'validos', (select count(*) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'dias', (select coalesce(sum(r.dias_anf), 0) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'invitados', coalesce((select jsonb_agg(jsonb_build_object(
        'nombre', coalesce(nullif(trim(p.apodo), ''), nullif(split_part(trim(p.nombre), ' ', 1), ''), 'Alumno'),
        'estado', r.estado, 'plan', r.plan, 'dias', r.dias_anf, 'segundo', r.segundo,
        'plazo', (select case when y.dias <= 7 then 'semana' when y.dias <= 14 then 'quince' when y.dias <= 31 then 'mes' else 'ciclo' end from public.yape_recargas y where y.id = r.recarga)) order by r.creado desc)
      from public.referidos r left join public.perfiles p on p.id = r.invitado
      where r.anfitrion = yo and (r.estado = 'pendiente' or r.ciclo = aj.ciclo)), '[]'::jsonb));
end $$;
revoke all on function public.referidos_mio() from public, anon;
grant execute on function public.referidos_mio() to authenticated;

-- Panel: igual que 194, y dice si la fila es del segundo plan del mismo amigo
create or replace function public.referidos_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('referidos')) then raise exception 'Solo admin'; end if;
  return jsonb_build_object(
    'ajustes', (select to_jsonb(a) from public.referidos_ajustes a where a.id = 1),
    'lista', coalesce((select jsonb_agg(jsonb_build_object(
        'invitado', r.invitado,
        'inv_nombre', coalesce(nullif(trim(pi.apodo), ''), nullif(trim(pi.nombre), ''), 'Sin nombre'),
        'inv_codigo', (select j.codigo from public.jugador_id j where j.usuario = r.invitado),
        'anf_nombre', coalesce(nullif(trim(pa.apodo), ''), nullif(trim(pa.nombre), ''), 'Sin nombre'),
        'anf_codigo', (select j.codigo from public.jugador_id j where j.usuario = r.anfitrion),
        'anfitrion', r.anfitrion,
        'estado', r.estado, 'ciclo', r.ciclo, 'plan', r.plan, 'dias_anf', r.dias_anf, 'dias_inv', r.dias_inv,
        'creado', r.creado, 'validado', r.validado, 'nota', r.nota, 'segundo', r.segundo) order by r.creado desc)
      from public.referidos r
      left join public.perfiles pi on pi.id = r.invitado
      left join public.perfiles pa on pa.id = r.anfitrion), '[]'::jsonb));
end $$;
revoke all on function public.referidos_admin() from public, anon;
grant execute on function public.referidos_admin() to authenticated;

-- Panel → Anular: anula a ese amigo en las dos líneas y quita los días que dio
create or replace function public.referido_anular(p_invitado uuid, p_nota text default null)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('referidos')) then raise exception 'Solo admin'; end if;
  perform 1 from public.referidos where invitado = p_invitado for update;
  update public.accesos_id set quitado = now() where quitado is null
     and id in (select r.acc_anf from public.referidos r where r.invitado = p_invitado and r.acc_anf is not null);
  update public.referidos set estado = 'anulado', nota = coalesce(p_nota, 'Anulado en el Panel') where invitado = p_invitado;
end $$;
revoke all on function public.referido_anular(uuid, text) from public, anon;
grant execute on function public.referido_anular(uuid, text) to authenticated;
