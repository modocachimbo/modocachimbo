-- =========================================================
-- Modo Cachimbo · Familia → Noticias: reaccionar a los comentarios
-- (como Facebook: Me gusta, Me encanta, Me divierte, Me asombra, ¡Fuego!)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Va DESPUÉS de 207-familia-noticias.sql.
-- Se puede volver a correr sin problema.
--
--   familia_com_reacciones  una reacción por alumno y comentario.
--   familia_comentario_json ahora trae también «reacciones» ({"gusta": 3})
--                           y «mia» (tu reacción a ese comentario), y
--                           «ayudante» (es del equipo del panel: sale con la
--                           palomita azul de verificado, como Modo Cachimbo).
--   familia_comentario_reaccionar(p_comentario, p_tipo) reacciona
--                           (p_tipo vacío = quitar tu reacción).
-- Si vuelves a correr el 207, corre este otra vez después.
-- =========================================================

create table if not exists public.familia_com_reacciones (
  comentario bigint not null references public.familia_comentarios (id) on delete cascade,
  usuario    uuid not null references auth.users (id) on delete cascade,
  tipo       text not null check (tipo in ('gusta', 'encanta', 'divierte', 'asombra', 'fuego')),
  creado     timestamptz not null default now(),
  primary key (comentario, usuario)
);
alter table public.familia_com_reacciones enable row level security;
create index if not exists familia_com_reacciones_usuario on public.familia_com_reacciones (usuario);

-- Cuántas reacciones de cada tipo tiene un comentario: {"gusta": 3, "fuego": 1}
create or replace function public.familia_com_reacciones_de(p_comentario bigint)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_object_agg(r.tipo, r.n), '{}'::jsonb)
    from (select tipo, count(*) as n from public.familia_com_reacciones where comentario = p_comentario group by tipo) r;
$$;
revoke all on function public.familia_com_reacciones_de(bigint) from public, anon, authenticated;

-- El comentario como lo pinta la página (igual que en el 207, más reacciones y la tuya)
create or replace function public.familia_comentario_json(k public.familia_comentarios)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', k.id, 'texto', k.texto, 'creado', k.creado, 'admin', k.admin,
    'yo', k.usuario = auth.uid(),
    'puedo_borrar', (k.usuario = auth.uid() or (auth.uid() is not null and public.es_admin())),
    'apodo', case when k.admin then 'Modo Cachimbo' else public.duelo_apodo(k.usuario) end,
    'reacciones', public.familia_com_reacciones_de(k.id),
    'mia', (select r.tipo from public.familia_com_reacciones r where r.comentario = k.id and r.usuario = auth.uid()),
    'ayudante', (not k.admin and exists (select 1 from auth.users u join public.equipo e on e.email = lower(u.email)
                                          where u.id = k.usuario and e.activo and cardinality(e.permisos) > 0)))
  || case when k.admin then '{}'::jsonb else jsonb_build_object(
    'foto', (select p.foto_url from public.perfiles p where p.id = k.usuario and p.foto_url like 'https://%'),
    'codigo', (select j.codigo from public.jugador_id j where j.usuario = k.usuario),
    'xp_total', public.jugador_xp_total(k.usuario),
    'xp_semana', coalesce((select x.xp from public.xp_semana x where x.usuario = k.usuario and x.semana = public.cz_lunes()), 0),
    'avatar', c.puesto ->> 'avatar', 'marco', c.puesto ->> 'marco', 'fondo', c.puesto ->> 'racha', 'pin', c.puesto -> 'pines' ->> 0) end
  from (select 1) z left join public.coleccion_puesto c on c.usuario = k.usuario;
$$;
revoke all on function public.familia_comentario_json(public.familia_comentarios) from public, anon, authenticated;

-- El alumno reacciona a un comentario (p_tipo vacío = quitar). Devuelve el nuevo conteo.
-- Se puede reaccionar aunque los comentarios de la publicación estén cerrados.
create or replace function public.familia_comentario_reaccionar(p_comentario bigint, p_tipo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_yo uuid := auth.uid();
begin
  if v_yo is null then raise exception 'sin sesión'; end if;
  if not exists (select 1 from public.familia_comentarios k join public.familia_noticias n on n.id = k.noticia and n.publicada
                  where k.id = p_comentario) then raise exception 'no existe'; end if;
  if coalesce(p_tipo, '') = '' then
    delete from public.familia_com_reacciones where comentario = p_comentario and usuario = v_yo;
  else
    insert into public.familia_com_reacciones (comentario, usuario, tipo) values (p_comentario, v_yo, p_tipo)
    on conflict (comentario, usuario) do update set tipo = excluded.tipo, creado = now();
  end if;
  return jsonb_build_object('reacciones', public.familia_com_reacciones_de(p_comentario), 'mia', nullif(p_tipo, ''));
end $$;
revoke all on function public.familia_comentario_reaccionar(bigint, text) from public, anon;
grant execute on function public.familia_comentario_reaccionar(bigint, text) to authenticated;
