-- =========================================================
-- Modo Cachimbo · 218 · Grupo VIP de WhatsApp por ciclo, junto con el plan en el Correo
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr. Necesita 205 y 217.
--
--   · Panel → Planes → «Grupo VIP del ciclo»: ahí se pega el link.
--   · Cada compra de Amatista o Leyenda queda con el grupo del ciclo en que se
--     aprobó; el alumno ve el botón dentro del mensaje de su plan en el Correo.
--   · «Corregir link» cambia el link del mismo ciclo (también en los mensajes ya
--     enviados). «Ciclo nuevo» crea otro grupo: los de antes conservan el suyo,
--     salvo que se marque dárselo también a los que tienen plan vigente.
--   · El link nunca es público: solo lo recibe quien tiene su pago aprobado o un
--     plan vigente (dado por ID o por código).
-- =========================================================

create table if not exists public.vip_grupos (
  id     bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) between 1 and 40),
  link   text not null check (link ~ '^https://chat\.whatsapp\.com/[A-Za-z0-9]{10,40}$'),
  creado timestamptz not null default now()
);
alter table public.vip_grupos enable row level security;
-- Nadie lee ni escribe directo: solo con las funciones de abajo

alter table public.buzon_mensajes add column if not exists vip_grupo bigint references public.vip_grupos (id) on delete set null;
alter table public.accesos_id     add column if not exists vip_grupo bigint references public.vip_grupos (id) on delete set null;

-- El grupo que ya se usaba (el que estaba escrito en la web) queda como el primero
do $$ declare g bigint; begin
  if not exists (select 1 from public.vip_grupos) then
    insert into public.vip_grupos (nombre, link) values ('Ciclo actual', 'https://chat.whatsapp.com/I5dUc409eteLQ7lGDMNPi4') returning id into g;
    update public.buzon_mensajes set vip_grupo = g where premio_tipo = 'plan' and adjuntos -> 0 ->> 'plan' in ('area', 'total');
    update public.accesos_id set vip_grupo = g where public.es_plan_pausable(producto);
  end if;
end $$;

-- Al llegar un plan (al Correo, por ID o por código) queda con el grupo de ese momento
create or replace function public.vip_grupo_al_llegar()
returns trigger language plpgsql security definer set search_path = '' as $$
declare toca boolean;
begin
  if new.vip_grupo is not null then return new; end if;
  if tg_table_name = 'buzon_mensajes' then
    toca := new.premio_tipo = 'plan' and new.adjuntos -> 0 ->> 'plan' in ('area', 'total');
  else
    toca := public.es_plan_pausable(new.producto);
  end if;
  if toca then new.vip_grupo := (select max(g.id) from public.vip_grupos g); end if;
  return new;
end $$;
revoke all on function public.vip_grupo_al_llegar() from public, anon, authenticated;
drop trigger if exists vip_grupo_correo on public.buzon_mensajes;
create trigger vip_grupo_correo before insert on public.buzon_mensajes for each row when (new.premio_tipo = 'plan') execute function public.vip_grupo_al_llegar();
drop trigger if exists vip_grupo_acceso on public.accesos_id;
create trigger vip_grupo_acceso before insert on public.accesos_id for each row execute function public.vip_grupo_al_llegar();

-- Quiénes tienen hoy Amatista o Leyenda, activado o esperando en el Correo. Interna.
create or replace function public.vip_vigentes()
returns setof uuid language sql stable security definer set search_path = '' as $$
  select a.usuario from public.accesos_id a
   where a.quitado is null and (a.vence is null or a.vence >= public.acceso_id_hoy()) and public.es_plan_pausable(a.producto)
     and coalesce(a.nota, '') not like 'Prueba Yape%'
  union
  select r.usuario from public.yape_recargas r
   where r.estado = 'aprobada' and r.plan in ('area', 'total') and r.acceso is null and r.activado is null
     and exists (select 1 from public.buzon_mensajes m where m.usuario = r.usuario and m.origen = 'compra:' || r.id and m.premio_tipo = 'plan');
$$;
revoke all on function public.vip_vigentes() from public, anon, authenticated;

-- Panel: el grupo de ahora
create or replace function public.vip_grupo_ver()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare g public.vip_grupos;
begin
  if public.es_admin() is not true then raise exception 'no autorizado'; end if;
  select * into g from public.vip_grupos order by id desc limit 1;
  return jsonb_build_object('id', g.id, 'nombre', g.nombre, 'link', g.link, 'creado', g.creado,
    'vigentes', (select count(*) from public.vip_vigentes()));
end $$;
revoke all on function public.vip_grupo_ver() from public, anon;
grant execute on function public.vip_grupo_ver() to authenticated;

-- Panel: corregir el link (p_nuevo = false) o empezar un ciclo nuevo (true)
create or replace function public.vip_grupo_poner(p_link text, p_nombre text, p_nuevo boolean, p_vigentes boolean default false)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  l text := substring(coalesce(p_link, '') from 'https://chat\.whatsapp\.com/[A-Za-z0-9]{10,40}');
  n text := left(trim(coalesce(p_nombre, '')), 40);
  g bigint;
begin
  if public.es_admin() is not true then raise exception 'no autorizado'; end if;
  if l is null then raise exception 'Pega el link de invitación del grupo de WhatsApp'; end if;
  if n = '' then raise exception 'Escribe el nombre del ciclo'; end if;
  lock table public.vip_grupos in share row exclusive mode;
  select max(id) into g from public.vip_grupos;
  if g is null or coalesce(p_nuevo, false) then
    insert into public.vip_grupos (nombre, link) values (n, l) returning id into g;
    if coalesce(p_vigentes, false) then
      update public.accesos_id a set vip_grupo = g
       where a.quitado is null and (a.vence is null or a.vence >= public.acceso_id_hoy()) and public.es_plan_pausable(a.producto);
      update public.buzon_mensajes m set vip_grupo = g
       where m.premio_tipo = 'plan' and m.adjuntos -> 0 ->> 'plan' in ('area', 'total') and m.usuario in (select public.vip_vigentes());
    end if;
    perform public.anotar('Planes', 'Grupo VIP nuevo: ' || n, jsonb_build_object('grupo', g, 'vigentes', coalesce(p_vigentes, false)));
  else
    update public.vip_grupos set link = l, nombre = n where id = g;
    perform public.anotar('Planes', 'Corrigió el grupo VIP: ' || n, jsonb_build_object('grupo', g));
  end if;
  return public.vip_grupo_ver();
end $$;
revoke all on function public.vip_grupo_poner(text, text, boolean, boolean) from public, anon;
grant execute on function public.vip_grupo_poner(text, text, boolean, boolean) to authenticated;

-- Alumno: su grupo, solo si tiene Amatista o Leyenda vigente o recién aprobado
-- (ventana del inicio y ventana de «¡Pago aprobado!»)
create or replace function public.mi_grupo_vip()
returns jsonb language sql stable security definer set search_path = '' as $$
  with compra as (   -- el grupo que quedó en cada compra aprobada
    select r.acceso, r.activado, m.vip_grupo
      from public.yape_recargas r
      join public.buzon_mensajes m on m.usuario = r.usuario and m.origen = 'compra:' || r.id and m.premio_tipo = 'plan'
     where r.usuario = auth.uid() and r.estado = 'aprobada' and r.plan in ('area', 'total')
  ), mios as (
    -- Plan vigente: si vino de una compra vale el grupo de esa compra; si no, el de cuando se lo dieron
    select coalesce((select max(c.vip_grupo) from compra c where c.acceso = a.id), a.vip_grupo) as g
      from public.accesos_id a
     where a.usuario = auth.uid() and a.quitado is null and (a.vence is null or a.vence >= public.acceso_id_hoy())
       and public.es_plan_pausable(a.producto) and coalesce(a.nota, '') not like 'Prueba Yape%'
    union all
    select c.vip_grupo from compra c where c.acceso is null and c.activado is null
  )
  select jsonb_build_object('id', g.id, 'nombre', g.nombre, 'link', g.link)
    from public.vip_grupos g
   where g.id = (select max(g) from mios) and not public.suspendido(auth.uid());
$$;
revoke all on function public.mi_grupo_vip() from public, anon;
grant execute on function public.mi_grupo_vip() to authenticated;

-- El Correo del alumno (igual que 205, ahora con 'grupo' en el mensaje de su plan)
create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace,
      'vence', coalesce(m.vence, m.creado + interval '30 days'),
      'clase', split_part(coalesce(m.origen, ''), ':', 1),
      'premio', case when m.premio_tipo = 'plan' then jsonb_build_object('tipo', 'plan', 'cantidad', m.premio_cant, 'nombre', m.adjuntos -> 0 ->> 'nombre', 'plan', m.adjuntos -> 0 ->> 'plan')
                     when m.premio_tipo is not null and m.premio_tipo <> 'item' then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'adjuntos', case when m.premio_tipo = 'plan' then null else m.adjuntos end,
      -- Solo mientras la compra siga aprobada
      'grupo', case when m.premio_tipo = 'plan' and m.vip_grupo is not null then (
        select jsonb_build_object('id', g.id, 'nombre', g.nombre, 'link', g.link) from public.vip_grupos g
         where g.id = m.vip_grupo and exists (select 1 from public.yape_recargas r where 'compra:' || r.id = m.origen and r.usuario = m.usuario and r.estado = 'aprobada')) end,
      'leido', e.leido is not null, 'recogido', e.recogido is not null)
      order by m.creado desc), '[]'::jsonb)
    from public.buzon_de(auth.uid()) m
    left join public.buzon_estado e on e.usuario = auth.uid() and e.mensaje = m.id;
$$;
revoke all on function public.buzon_mios() from public, anon;
grant execute on function public.buzon_mios() to authenticated;

select nombre as grupo_vip, 'listo' as estado from public.vip_grupos order by id desc limit 1;
