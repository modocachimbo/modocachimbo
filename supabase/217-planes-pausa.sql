-- =========================================================
-- Modo Cachimbo · 217 · Pausar e iniciar los días de los planes (todos a la vez)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Correrlo NO pausa nada: solo prepara el botón
-- Panel → Planes → «Pausar días de todos» / «Iniciar conteo».
-- Se puede volver a correr. Necesita 171, 177 y 213.
--
--   · Solo Amatista (area-…) y Leyenda (TODO-VIP): comprados con Yape, dados
--     por ID, por código o por «Invita a 5». Las Descargas PDF sueltas, las
--     vidas ilimitadas, los diamantes y la prueba de 1 día mientras se revisa
--     un pago no se corren.
--   · Cómo funciona: mientras está en pausa, cada medianoche (hora de Lima) la
--     fecha de fin de cada plan vigente se corre 1 día. Así a cada alumno
--     siempre le quedan los mismos días, y quien compra durante la pausa los
--     conserva completos. Al iniciar el conteo simplemente deja de correrse.
--   · En pausa Amatista y Leyenda quedan CERRADOS para todos (también los que no
--     tienen fecha de fin y la prueba de 1 día) y se abren solos al iniciar el
--     conteo (decisión de Liseth, 30-dic-2026). Lo que se abra para todos en
--     Panel → Accesos sigue abierto: eso no depende del plan.
--   · Los planes que ya habían vencido antes de la pausa no reviven.
-- =========================================================

create table if not exists public.planes_pausa (
  id     integer primary key default 1 check (id = 1),
  activa boolean not null default false,
  desde  date,          -- primer día de la pausa
  ultimo date           -- hasta qué día ya se corrieron las fechas
);
insert into public.planes_pausa (id) values (1) on conflict (id) do nothing;
alter table public.planes_pausa enable row level security;
-- Nadie lee ni escribe directo: solo con las funciones de abajo

create or replace function public.es_plan_pausable(p_producto text)
returns boolean language sql immutable set search_path = '' as $$
  select coalesce(p_producto, '') ~ '(^|,)(TODO-VIP|area-[a-z-]+)(,|$)'
$$;

-- Pone al día las fechas si está en pausa. Devuelve si está en pausa. Interna.
-- La llaman el reloj de medianoche y mis_accesos_id (por si el reloj falla).
create or replace function public.planes_pausa_avanzar()
returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare p public.planes_pausa; hoy date := (now() at time zone 'America/Lima')::date; d integer; v_ult text;
begin
  select * into p from public.planes_pausa where id = 1;
  if not coalesce(p.activa, false) then return false; end if;
  if p.ultimo >= hoy then return true; end if;
  select * into p from public.planes_pausa where id = 1 for update;   -- de a uno: nadie corre las fechas dos veces
  if not p.activa then return false; end if;
  d := hoy - p.ultimo;
  if d <= 0 then return true; end if;
  v_ult := to_char(p.ultimo, 'YYYY-MM-DD');
  update public.accesos_id a set vence = to_char(a.vence::date + d, 'YYYY-MM-DD')
   where a.quitado is null and a.vence >= v_ult and public.es_plan_pausable(a.producto)
     and coalesce(a.nota, '') not like 'Prueba Yape%';
  -- El código que dio el plan se corre igual: si luego se edita, no le quita días al alumno
  update public.codigos c set vence = to_char(c.vence::date + d, 'YYYY-MM-DD')
   where c.activo and c.vence >= v_ult and public.es_plan_pausable(c.producto);
  update public.planes_pausa set ultimo = hoy where id = 1;
  return true;
end $$;
revoke all on function public.planes_pausa_avanzar() from public, anon, authenticated;

-- Panel: cómo está y a cuántos alumnos toca
create or replace function public.planes_pausa_ver()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p public.planes_pausa; hoy date := (now() at time zone 'America/Lima')::date;
begin
  if public.es_admin() is not true then raise exception 'no autorizado'; end if;
  perform public.planes_pausa_avanzar();
  select * into p from public.planes_pausa where id = 1;
  return jsonb_build_object('activa', p.activa, 'desde', p.desde,
    'dias', case when p.activa then hoy - p.desde else 0 end,
    'alumnos', (select count(distinct a.usuario) from public.accesos_id a
                 where a.quitado is null and a.vence >= to_char(hoy, 'YYYY-MM-DD') and public.es_plan_pausable(a.producto)
                   and coalesce(a.nota, '') not like 'Prueba Yape%'));
end $$;
revoke all on function public.planes_pausa_ver() from public, anon;
grant execute on function public.planes_pausa_ver() to authenticated;

-- Panel: pausar (true) o iniciar el conteo (false)
create or replace function public.planes_pausa_poner(p_pausar boolean)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare p public.planes_pausa; hoy date := (now() at time zone 'America/Lima')::date; r jsonb;
begin
  if public.es_admin() is not true then raise exception 'no autorizado'; end if;
  if p_pausar is null then raise exception 'falta decir si se pausa'; end if;
  perform public.planes_pausa_avanzar();
  select * into p from public.planes_pausa where id = 1 for update;
  if p.activa is distinct from p_pausar then
    -- Aviso público (la web lo lee antes de vender un plan)
    insert into public.ajustes (clave, valor, actualizado) values ('planes_pausa', jsonb_build_object('activa', p_pausar), now())
    on conflict (clave) do update set valor = excluded.valor, actualizado = now();
    if p_pausar then update public.planes_pausa set activa = true, desde = hoy, ultimo = hoy where id = 1;
    else update public.planes_pausa set activa = false where id = 1; end if;
    r := public.planes_pausa_ver();
    perform public.anotar('Planes', case when p_pausar then 'Pausó los días de los planes de todos'
      else 'Inició el conteo de los planes (en pausa ' || (hoy - p.desde) || ' días)' end, r);
    return r;
  end if;
  return public.planes_pausa_ver();
end $$;
revoke all on function public.planes_pausa_poner(boolean) from public, anon;
grant execute on function public.planes_pausa_poner(boolean) to authenticated;

-- Lo que el alumno tiene activo (igual que 171, ahora con 'pausa' y 'guardados')
create or replace function public.mis_accesos_id(p_dispositivo text, p_equipo text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid(); hoy text := public.acceso_id_hoy(); enpausa boolean;
  mx integer; lista jsonb; guardados jsonb := '[]'::jsonb; usados integer := 0; ok boolean := true; lleno boolean := false; otros jsonb := '[]'::jsonb;
begin
  if uid is null then return jsonb_build_object('lista', '[]'::jsonb, 'permitido', false); end if;
  if public.suspendido(uid) then
    return jsonb_build_object('id', (select j.codigo from public.jugador_id j where j.usuario = uid),
      'permitido', false, 'suspendido', true, 'equipos', 0, 'max', 0, 'lista', '[]'::jsonb);
  end if;
  enpausa := public.planes_pausa_avanzar();   -- 217: si los días están en pausa, se ponen al día antes de mirar qué vence
  mx := public.acceso_id_equipos_de(uid);
  -- Equipos que no se usan hace 7 días se liberan solos (navegador borrado, app reinstalada, celular cambiado…)
  delete from public.accesos_equipos e where e.usuario = uid and e.visto < now() - interval '7 days' and e.dispositivo <> coalesce(p_dispositivo, '');
  select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'producto', a.producto, 'vence', a.vence, 'nuevo', not a.visto) order by a.creado), '[]'::jsonb)
    into lista from public.accesos_id a
   where a.usuario = uid and a.quitado is null and (a.vence is null or a.vence >= hoy)
     and not (enpausa and public.es_plan_pausable(a.producto));
  -- En pausa: sus planes no abren nada; van aparte para que vea que los tiene guardados
  if enpausa then
    select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'producto', a.producto, 'vence', a.vence) order by a.creado), '[]'::jsonb)
      into guardados from public.accesos_id a
     where a.usuario = uid and a.quitado is null and (a.vence is null or a.vence >= hoy) and public.es_plan_pausable(a.producto)
       and coalesce(a.nota, '') not like 'Prueba Yape%';
  end if;
  if jsonb_array_length(lista) > 0 and coalesce(p_dispositivo, '') ~ '^d-[a-z0-9]{8,40}$' then
    if exists (select 1 from public.accesos_equipos e where e.usuario = uid and e.dispositivo = p_dispositivo) then
      update public.accesos_equipos set visto = now(), equipo = coalesce(left(p_equipo, 60), equipo)
       where usuario = uid and dispositivo = p_dispositivo;
    else
      select count(*) into usados from public.accesos_equipos e where e.usuario = uid;
      if mx > 0 and usados >= mx then
        lleno := true; ok := false;
      else
        insert into public.accesos_equipos (usuario, dispositivo, equipo) values (uid, p_dispositivo, left(p_equipo, 60));
      end if;
    end if;
    -- Si bajaron el tope desde el panel: quedan los usados más recientemente
    if mx > 0 then
      delete from public.accesos_equipos e where e.usuario = uid and e.dispositivo not in (
        select x.dispositivo from public.accesos_equipos x where x.usuario = uid order by x.visto desc limit mx);
    end if;
    select count(*) into usados from public.accesos_equipos e where e.usuario = uid;
    if not lleno then
      ok := exists (select 1 from public.accesos_equipos e where e.usuario = uid and e.dispositivo = p_dispositivo);
      if not ok then lleno := true; end if;
    end if;
    if lleno then
      select coalesce(jsonb_agg(jsonb_build_object('equipo', coalesce(e.equipo, 'Otro equipo'), 'visto', e.visto) order by e.visto desc), '[]'::jsonb)
        into otros from public.accesos_equipos e where e.usuario = uid;
    end if;
    if ok then update public.accesos_id set visto = true where usuario = uid and not visto and quitado is null and not (enpausa and public.es_plan_pausable(producto)); end if;
  end if;
  return jsonb_build_object('id', (select j.codigo from public.jugador_id j where j.usuario = uid),
    'permitido', ok, 'lleno', lleno, 'otros', otros, 'equipos', usados, 'max', mx, 'lista', lista, 'pausa', enpausa, 'guardados', guardados);
end $$;
revoke all on function public.mis_accesos_id(text, text) from public, anon;
grant execute on function public.mis_accesos_id(text, text) to authenticated;

-- Reloj: cada medianoche de Lima (05:00 UTC)
do $$ begin
  if exists (select 1 from cron.job where jobname = 'mc-planes-pausa') then perform cron.unschedule('mc-planes-pausa'); end if;
end $$;
select cron.schedule('mc-planes-pausa', '0 5 * * *', $cron$ select public.planes_pausa_avanzar(); $cron$);
