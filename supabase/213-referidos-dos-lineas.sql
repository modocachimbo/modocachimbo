-- =========================================================
-- Modo Cachimbo · 213 · «Invita a 5» con dos líneas (Leyenda y Amatista)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Va después de 191–194 y 208.
--   · Cada amigo suma días de Leyenda al toque, sin esperar a juntar 5:
--       Leyenda  +6 (1 semana: +3) → 5 amigos = 30 días
--       Amatista +2 (1 semana: +1) → 5 amigos = 10 días
--   · Cada línea tiene su propio tope (referidos_ajustes.maximo = 5) por ciclo.
--   · Los días de regalo se suman al final de cualquier Leyenda vigente
--     (antes corrían a la vez que el plan comprado) y ya no traen Descargas PDF.
--   · Los días ya entregados no se tocan. La columna premios queda sin uso.
-- =========================================================

alter table public.referidos_ajustes add column if not exists por_plan jsonb not null
  default '{"total":{"dias":6,"semana":3},"area":{"dias":2,"semana":1}}';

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
declare rf public.referidos; aj public.referidos_ajustes; n integer; d integer; acc bigint; quien text;
begin
  if new.plan is null or new.plan not in ('area','total') then return new; end if;
  select * into rf from public.referidos where invitado = new.usuario for update;
  if rf.invitado is null then return new; end if;
  select * into aj from public.referidos_ajustes where id = 1;

  -- Aprobado: primer plan del amigo
  if new.estado = 'aprobada' and old.estado is distinct from 'aprobada' and rf.estado = 'pendiente' and coalesce(aj.activo, false) then
    -- Dos pagos a la vez del mismo anfitrión: de a uno, para no pasar el tope
    perform pg_advisory_xact_lock(hashtext('referido:' || rf.anfitrion::text));
    select count(*) into n from public.referidos where anfitrion = rf.anfitrion and ciclo = aj.ciclo and estado = 'valido' and plan = new.plan;
    if n >= aj.maximo then
      update public.referidos set estado = 'tope', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now() where invitado = rf.invitado;
      return new;
    end if;
    n := n + 1;
    select coalesce(nullif(trim(p.apodo), ''), nullif(trim(p.nombre), '')) into quien from public.perfiles p where p.id = new.usuario;
    quien := coalesce(quien, 'un amigo');
    d := coalesce((aj.por_plan -> new.plan ->> case when new.dias <= 7 then 'semana' else 'dias' end)::integer, 0);
    if d > 0 then
      acc := public.referido_dar_leyenda(rf.anfitrion, d, 'Invita a 5 · ' || case new.plan when 'total' then 'Leyenda ' else 'Amatista ' end || n || ' (' || quien || ')');
    end if;
    -- Días extra del amigo: si el plan ya está activo van aquí; si espera en el Correo, los suma yape_plan_activar (205)
    if aj.dias_amigo > 0 and new.acceso is not null then
      update public.accesos_id set vence = to_char(vence::date + aj.dias_amigo, 'YYYY-MM-DD') where id = new.acceso and quitado is null;
    end if;
    update public.referidos set estado = 'valido', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now(),
           acc_anf = acc, dias_anf = d, dias_inv = aj.dias_amigo where invitado = rf.invitado;

  -- Rechazado después: se anula y se quitan los días del anfitrión (el plan del amigo ya lo quita 146)
  elsif new.estado = 'rechazada' and old.estado is distinct from 'rechazada' and rf.recarga = new.id and rf.estado in ('valido','tope') then
    if rf.acc_anf is not null then update public.accesos_id set quitado = now() where id = rf.acc_anf and quitado is null; end if;
    update public.referidos set estado = 'anulado', nota = 'Pago rechazado' where invitado = rf.invitado;
  end if;
  return new;
end $$;

-- Lo que ve el alumno: igual que 193 + 'lineas' y los días que dio cada amigo
create or replace function public.referidos_mio()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); aj public.referidos_ajustes; lin jsonb;
begin
  if yo is null then return null; end if;
  select * into aj from public.referidos_ajustes where id = 1;
  select jsonb_object_agg(x.id, jsonb_build_object('max', aj.maximo,
      'dias', coalesce((aj.por_plan -> x.id ->> 'dias')::integer, 0), 'semana', coalesce((aj.por_plan -> x.id ->> 'semana')::integer, 0),
      'van', (select count(*) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido' and r.plan = x.id),
      'gano', (select coalesce(sum(r.dias_anf), 0) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido' and r.plan = x.id)))
    into lin from (values ('total'), ('area')) x(id);
  return jsonb_build_object(
    'activo', aj.activo, 'ciclo', aj.ciclo, 'maximo', aj.maximo, 'premios', aj.premios, 'dias_amigo', aj.dias_amigo, 'lineas', lin,
    'codigo', 'MC-' || public.jugador_codigo(yo),
    'me_invito', (select 'MC-' || public.jugador_codigo(r.anfitrion) from public.referidos r where r.invitado = yo),
    'pague', exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'puedo_usar', not exists (select 1 from public.referidos r where r.invitado = yo)
       and not exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'validos', (select count(*) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'dias', (select coalesce(sum(r.dias_anf), 0) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'invitados', coalesce((select jsonb_agg(jsonb_build_object(
        'nombre', coalesce(nullif(trim(p.apodo), ''), nullif(split_part(trim(p.nombre), ' ', 1), ''), 'Alumno'),
        'estado', r.estado, 'plan', r.plan, 'dias', r.dias_anf) order by r.creado desc)
      from public.referidos r left join public.perfiles p on p.id = r.invitado
      where r.anfitrion = yo and (r.estado = 'pendiente' or r.ciclo = aj.ciclo)), '[]'::jsonb));
end $$;
revoke all on function public.referidos_mio() from public, anon;
grant execute on function public.referidos_mio() to authenticated;
