-- =========================================================
-- 180 · Música para estudiar: listas y canciones propias
-- Panel → «Subir música»: subes el MP3 (de Suno), pones título, letra y
-- portada, y lo pones en una lista. Cada lista se ve para:
--   'todos'        → todos los que ven el reproductor
--   'influencers'  → solo admin + influencers
--   'oculta'       → nadie (borrador)
-- El reproductor (assets/musica.js) pide musica_catalogo().
-- Necesita antes supabase/179-musica-demo.sql.
-- =========================================================

create table if not exists public.musica_listas (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null check (char_length(nombre) between 1 and 60),
  descripcion text not null default '' check (char_length(descripcion) <= 160),
  portada     text not null default 'buho:0',
  visible     text not null default 'oculta' check (visible in ('todos', 'influencers', 'oculta')),
  orden       integer not null default 0,
  creado      timestamptz not null default now()
);
alter table public.musica_listas enable row level security;
revoke all on public.musica_listas from anon, authenticated;

create table if not exists public.musica_canciones (
  id        uuid primary key default gen_random_uuid(),
  lista     uuid not null references public.musica_listas (id) on delete cascade,
  titulo    text not null check (char_length(titulo) between 1 and 80),
  artista   text not null default 'Modo Cachimbo' check (char_length(artista) <= 60),
  archivo   text not null,                       -- URL pública del MP3 en el bucket «musica»
  duracion  integer not null default 0,          -- segundos
  portada   text not null default 'buho:0',      -- 'buho:N' (búhos de la web) o URL de imagen del bucket
  letra     text not null default '' check (char_length(letra) <= 6000),
  activa    boolean not null default true,
  orden     integer not null default 0,
  escuchas  integer not null default 0,
  creado    timestamptz not null default now()
);
create index if not exists musica_canciones_lista on public.musica_canciones (lista, orden);
alter table public.musica_canciones enable row level security;
revoke all on public.musica_canciones from anon, authenticated;

-- ---------- Archivos: carpeta pública «musica» (solo el admin sube y borra) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('musica', 'musica', true, 20971520, array['audio/mpeg', 'audio/mp3', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/wav', 'audio/x-wav', 'image/webp', 'image/png', 'image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "musica: subir" on storage.objects;
create policy "musica: subir" on storage.objects for insert to authenticated
  with check (bucket_id = 'musica' and public.es_admin());
drop policy if exists "musica: cambiar" on storage.objects;
create policy "musica: cambiar" on storage.objects for update to authenticated
  using (bucket_id = 'musica' and public.es_admin());
drop policy if exists "musica: borrar" on storage.objects;
create policy "musica: borrar" on storage.objects for delete to authenticated
  using (bucket_id = 'musica' and public.es_admin());

-- ---------- Lo que ve el alumno ----------
create or replace function public.musica_catalogo()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare inf boolean;
begin
  if not public.musica_acceso() then return '[]'::jsonb; end if;
  inf := public.es_admin() or exists (select 1 from public.grupo_miembro g where g.usuario = auth.uid() and g.grupo = 'influencer');
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', l.id, 'nombre', l.nombre, 'descripcion', l.descripcion, 'portada', l.portada, 'visible', l.visible,
      'canciones', coalesce((select jsonb_agg(jsonb_build_object(
          'id', c.id, 'titulo', c.titulo, 'artista', c.artista, 'archivo', c.archivo, 'duracion', c.duracion,
          'portada', c.portada, 'letra', c.letra) order by c.orden, c.creado)
        from public.musica_canciones c where c.lista = l.id and c.activa), '[]'::jsonb)
    ) order by l.orden, l.creado)
    from public.musica_listas l
    where l.visible = 'todos' or (l.visible = 'influencers' and inf)
  ), '[]'::jsonb);
end $$;
revoke all on function public.musica_catalogo() from public, anon;
grant execute on function public.musica_catalogo() to authenticated;

create or replace function public.musica_escucha(p_id uuid)
returns void language sql volatile security definer set search_path = '' as $$
  update public.musica_canciones set escuchas = escuchas + 1 where id = p_id and activa;
$$;
revoke all on function public.musica_escucha(uuid) from public, anon;
grant execute on function public.musica_escucha(uuid) to authenticated;

-- ---------- Panel (solo admin) ----------
create or replace function public.musica_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return jsonb_build_object(
    'modo', coalesce((select a.valor #>> '{}' from public.ajustes a where a.clave = 'musica'), 'beta'),
    'listas', coalesce((select jsonb_agg(to_jsonb(l) order by l.orden, l.creado) from public.musica_listas l), '[]'::jsonb),
    'canciones', coalesce((select jsonb_agg(to_jsonb(c) order by c.orden, c.creado) from public.musica_canciones c), '[]'::jsonb));
end $$;
revoke all on function public.musica_admin() from public, anon;
grant execute on function public.musica_admin() to authenticated;

create or replace function public.musica_lista_guardar(p jsonb)
returns uuid language plpgsql volatile security definer set search_path = '' as $$
declare v_id uuid := nullif(p ->> 'id', '')::uuid;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if v_id is null then
    insert into public.musica_listas (nombre, descripcion, portada, visible, orden)
    values (trim(p ->> 'nombre'), coalesce(p ->> 'descripcion', ''), coalesce(nullif(p ->> 'portada', ''), 'buho:0'),
            coalesce(p ->> 'visible', 'oculta'), coalesce((p ->> 'orden')::int, (select coalesce(max(orden), 0) + 1 from public.musica_listas)))
    returning id into v_id;
  else
    update public.musica_listas set
      nombre = coalesce(trim(p ->> 'nombre'), nombre), descripcion = coalesce(p ->> 'descripcion', descripcion),
      portada = coalesce(nullif(p ->> 'portada', ''), portada), visible = coalesce(p ->> 'visible', visible),
      orden = coalesce((p ->> 'orden')::int, orden)
    where id = v_id;
  end if;
  perform public.anotar('Música', 'Guardó la lista ' || coalesce(p ->> 'nombre', ''));
  return v_id;
end $$;
revoke all on function public.musica_lista_guardar(jsonb) from public, anon;
grant execute on function public.musica_lista_guardar(jsonb) to authenticated;

create or replace function public.musica_lista_borrar(p_id uuid)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  delete from public.musica_listas where id = p_id;
  perform public.anotar('Música', 'Borró una lista');
end $$;
revoke all on function public.musica_lista_borrar(uuid) from public, anon;
grant execute on function public.musica_lista_borrar(uuid) to authenticated;

create or replace function public.musica_cancion_guardar(p jsonb)
returns uuid language plpgsql volatile security definer set search_path = '' as $$
declare v_id uuid := nullif(p ->> 'id', '')::uuid; v_arch text := p ->> 'archivo';
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if v_arch is not null and v_arch !~ '^https://[a-z0-9.-]+/storage/v1/object/public/musica/[A-Za-z0-9/_.-]+$' then raise exception 'archivo no válido'; end if;
  if v_id is null then
    if v_arch is null then raise exception 'falta el archivo'; end if;
    insert into public.musica_canciones (lista, titulo, artista, archivo, duracion, portada, letra, activa, orden)
    values ((p ->> 'lista')::uuid, trim(p ->> 'titulo'), coalesce(nullif(trim(p ->> 'artista'), ''), 'Modo Cachimbo'), v_arch,
            coalesce((p ->> 'duracion')::int, 0), coalesce(nullif(p ->> 'portada', ''), 'buho:0'), coalesce(p ->> 'letra', ''),
            coalesce((p ->> 'activa')::boolean, true),
            coalesce((p ->> 'orden')::int, (select coalesce(max(orden), 0) + 1 from public.musica_canciones where lista = (p ->> 'lista')::uuid)))
    returning id into v_id;
  else
    update public.musica_canciones set
      lista = coalesce((p ->> 'lista')::uuid, lista), titulo = coalesce(trim(p ->> 'titulo'), titulo),
      artista = coalesce(nullif(trim(p ->> 'artista'), ''), artista), archivo = coalesce(v_arch, archivo),
      duracion = coalesce((p ->> 'duracion')::int, duracion), portada = coalesce(nullif(p ->> 'portada', ''), portada),
      letra = coalesce(p ->> 'letra', letra), activa = coalesce((p ->> 'activa')::boolean, activa),
      orden = coalesce((p ->> 'orden')::int, orden)
    where id = v_id;
  end if;
  perform public.anotar('Música', 'Guardó la canción ' || coalesce(p ->> 'titulo', ''));
  return v_id;
end $$;
revoke all on function public.musica_cancion_guardar(jsonb) from public, anon;
grant execute on function public.musica_cancion_guardar(jsonb) to authenticated;

create or replace function public.musica_cancion_borrar(p_id uuid)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare v_arch text;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  delete from public.musica_canciones where id = p_id returning archivo into v_arch;
  perform public.anotar('Música', 'Borró una canción');
  return v_arch;   -- el panel borra el archivo del bucket
end $$;
revoke all on function public.musica_cancion_borrar(uuid) from public, anon;
grant execute on function public.musica_cancion_borrar(uuid) to authenticated;
