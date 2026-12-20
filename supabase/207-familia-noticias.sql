-- =========================================================
-- Modo Cachimbo · Familia → Noticias (publicaciones tipo Facebook)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   familia_noticias    publicaciones (noticia, comunicado, reto, evento)
--                       que el administrador sube en Panel → Noticias.
--   familia_reacciones  una reacción por alumno y publicación
--                       (me gusta, me encanta, me divierte, me asombra, fuego).
--   familia_comentarios comentarios de los alumnos (cada uno borra los suyos;
--                       el administrador borra cualquiera y puede cerrar los
--                       comentarios de una publicación).
--   Imágenes, GIF y videos cortos (se muestran en 1:1 o 4:5, como Facebook) van
--   en la carpeta pública del Storage «noticias» (hasta 30 MB cada uno);
--   cada publicación guarda hasta 10 en «medios».
--   Todo se lee y escribe con funciones; las tablas no se tocan directo.
-- =========================================================

create table if not exists public.familia_noticias (
  id         bigint generated always as identity primary key,
  tipo       text not null default 'noticia' check (tipo in ('noticia', 'comunicado', 'reto', 'evento')),
  titulo     text not null default '' check (char_length(titulo) <= 140),
  texto      text not null default '' check (char_length(texto) <= 5000),
  imagen     text not null default '' check (imagen = '' or imagen ~ '^https://'),
  enlace     text not null default '' check (enlace = '' or enlace ~ '^(https://|/)'),
  boton      text not null default '' check (char_length(boton) <= 40),
  fecha      timestamptz,            -- reto: hasta cuándo · evento: cuándo es
  fijada     boolean not null default false,
  comentarios boolean not null default true,  -- false = comentarios cerrados
  publicada  boolean not null default true,
  creado     timestamptz not null default now(),
  editado    timestamptz
);
alter table public.familia_noticias enable row level security;
alter table public.familia_noticias add column if not exists comentarios boolean not null default true;
-- Formato de las imágenes en la publicación (como Facebook): cuadrado 1:1 o vertical 4:5
alter table public.familia_noticias add column if not exists formato text not null default '4:5';
alter table public.familia_noticias drop constraint if exists familia_noticias_formato_ok;
alter table public.familia_noticias add constraint familia_noticias_formato_ok check (formato in ('1:1', '4:5'));
-- [{"u": url, "t": "img" | "gif" | "video", "w": ancho, "h": alto}, …] (máximo 10)
alter table public.familia_noticias add column if not exists medios jsonb not null default '[]'::jsonb;
alter table public.familia_noticias drop constraint if exists familia_noticias_medios_ok;
alter table public.familia_noticias add constraint familia_noticias_medios_ok
  check (jsonb_typeof(medios) = 'array' and jsonb_array_length(medios) <= 10);
create index if not exists familia_noticias_orden on public.familia_noticias (fijada desc, creado desc);

create table if not exists public.familia_reacciones (
  noticia  bigint not null references public.familia_noticias (id) on delete cascade,
  usuario  uuid not null references auth.users (id) on delete cascade,
  tipo     text not null check (tipo in ('gusta', 'encanta', 'divierte', 'asombra', 'fuego')),
  creado   timestamptz not null default now(),
  primary key (noticia, usuario)
);
alter table public.familia_reacciones enable row level security;

create table if not exists public.familia_comentarios (
  id       bigint generated always as identity primary key,
  noticia  bigint not null references public.familia_noticias (id) on delete cascade,
  usuario  uuid not null references auth.users (id) on delete cascade,
  texto    text not null check (char_length(texto) between 1 and 500),
  admin    boolean not null default false,  -- lo escribió el administrador: sale como «Modo Cachimbo»
  creado   timestamptz not null default now()
);
alter table public.familia_comentarios enable row level security;
create index if not exists familia_comentarios_noticia on public.familia_comentarios (noticia, id desc);
create index if not exists familia_comentarios_usuario on public.familia_comentarios (usuario, creado desc);

-- Carpeta pública del Storage para imágenes, GIF y videos de las publicaciones
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('noticias', 'noticias', true, 31457280, array['image/webp', 'image/png', 'image/jpeg', 'image/gif', 'video/mp4', 'video/webm'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "noticias: subir" on storage.objects;
create policy "noticias: subir" on storage.objects for insert to authenticated
  with check (bucket_id = 'noticias' and public.es_admin());
drop policy if exists "noticias: cambiar" on storage.objects;
create policy "noticias: cambiar" on storage.objects for update to authenticated
  using (bucket_id = 'noticias' and public.es_admin());
drop policy if exists "noticias: borrar" on storage.objects;
create policy "noticias: borrar" on storage.objects for delete to authenticated
  using (bucket_id = 'noticias' and public.es_admin());

-- Medios válidos: solo https y tipos conocidos; se queda con u, t, w, h
create or replace function public.familia_medios_limpios(p jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('u', m ->> 'u', 't', m ->> 't',
           'w', case when (m ->> 'w') ~ '^[0-9]{1,5}$' then (m ->> 'w')::int end,
           'h', case when (m ->> 'h') ~ '^[0-9]{1,5}$' then (m ->> 'h')::int end) order by i), '[]'::jsonb)
    from jsonb_array_elements(case when jsonb_typeof(p) = 'array' then p else '[]'::jsonb end) with ordinality as x(m, i)
   where i <= 10 and (m ->> 'u') ~ '^https://' and char_length(m ->> 'u') <= 600 and (m ->> 't') in ('img', 'gif', 'video');
$$;

-- Cuántas reacciones de cada tipo tiene una publicación: {"gusta": 3, "fuego": 1}
create or replace function public.familia_reacciones_de(p_noticia bigint)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_object_agg(r.tipo, r.n), '{}'::jsonb)
    from (select tipo, count(*) as n from public.familia_reacciones where noticia = p_noticia group by tipo) r;
$$;
revoke all on function public.familia_reacciones_de(bigint) from public, anon, authenticated;

-- Lo que ve la página Familia → Noticias (con o sin cuenta).
-- Fijadas primero y luego de la más nueva a la más vieja.
create or replace function public.familia_noticias_lista(p_limite integer default 30)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x) order by x.fijada desc, x.creado desc), '[]'::jsonb) from (
    select n.id, n.tipo, n.titulo, n.texto, n.imagen, n.medios, n.formato, n.enlace, n.boton, n.fecha, n.fijada, n.comentarios, n.creado, n.editado,
           public.familia_reacciones_de(n.id) as reacciones,
           (select count(*) from public.familia_comentarios k where k.noticia = n.id) as ncom,
           (select r.tipo from public.familia_reacciones r where r.noticia = n.id and r.usuario = auth.uid()) as mia
      from public.familia_noticias n
     where n.publicada
     order by n.fijada desc, n.creado desc
     limit least(greatest(coalesce(p_limite, 30), 1), 60)
  ) x;
$$;
revoke all on function public.familia_noticias_lista(integer) from public;
grant execute on function public.familia_noticias_lista(integer) to anon, authenticated;

-- El alumno reacciona (p_tipo vacío = quitar su reacción). Devuelve el nuevo conteo.
create or replace function public.familia_reaccionar(p_noticia bigint, p_tipo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_yo uuid := auth.uid();
begin
  if v_yo is null then raise exception 'sin sesión'; end if;
  if not exists (select 1 from public.familia_noticias where id = p_noticia and publicada) then raise exception 'no existe'; end if;
  if coalesce(p_tipo, '') = '' then
    delete from public.familia_reacciones where noticia = p_noticia and usuario = v_yo;
  else
    insert into public.familia_reacciones (noticia, usuario, tipo) values (p_noticia, v_yo, p_tipo)
    on conflict (noticia, usuario) do update set tipo = excluded.tipo, creado = now();
  end if;
  return jsonb_build_object('reacciones', public.familia_reacciones_de(p_noticia), 'mia', nullif(p_tipo, ''));
end $$;
revoke all on function public.familia_reaccionar(bigint, text) from public, anon;
grant execute on function public.familia_reaccionar(bigint, text) to authenticated;

-- Un comentario con lo que hace falta para pintar al alumno como en el resto de la web
-- (assets/tarjeta-perfil.js: foto con marco y nivel, pin; codigo = tocarlo abre su tarjeta
-- con «Agregar amigo»; xp_semana = su rango de la semana)
create or replace function public.familia_comentario_json(k public.familia_comentarios)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', k.id, 'texto', k.texto, 'creado', k.creado, 'admin', k.admin,
    'yo', k.usuario = auth.uid(),
    'puedo_borrar', (k.usuario = auth.uid() or (auth.uid() is not null and public.es_admin())),
    'apodo', case when k.admin then 'Modo Cachimbo' else public.duelo_apodo(k.usuario) end)
  || case when k.admin then '{}'::jsonb else jsonb_build_object(
    'foto', (select p.foto_url from public.perfiles p where p.id = k.usuario and p.foto_url like 'https://%'),
    'codigo', (select j.codigo from public.jugador_id j where j.usuario = k.usuario),
    'xp_total', public.jugador_xp_total(k.usuario),
    'xp_semana', coalesce((select x.xp from public.xp_semana x where x.usuario = k.usuario and x.semana = public.cz_lunes()), 0),
    'avatar', c.puesto ->> 'avatar', 'marco', c.puesto ->> 'marco', 'fondo', c.puesto ->> 'racha', 'pin', c.puesto -> 'pines' ->> 0) end
  from (select 1) z left join public.coleccion_puesto c on c.usuario = k.usuario;
$$;
revoke all on function public.familia_comentario_json(public.familia_comentarios) from public, anon, authenticated;

-- Comentarios de una publicación, de 20 en 20 (p_antes = id del más viejo que ya tienes).
-- Vienen del más nuevo al más viejo; la página los muestra al revés.
create or replace function public.familia_comentarios_ver(p_noticia bigint, p_antes bigint default null)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(public.familia_comentario_json(x) order by x.id desc), '[]'::jsonb) from (
    select k.*
      from public.familia_comentarios k
      join public.familia_noticias n on n.id = k.noticia and n.publicada
     where k.noticia = p_noticia and (p_antes is null or k.id < p_antes)
     order by k.id desc
     limit 20
  ) x;
$$;
revoke all on function public.familia_comentarios_ver(bigint, bigint) from public;
grant execute on function public.familia_comentarios_ver(bigint, bigint) to anon, authenticated;

-- Comentar (máximo 500 letras; uno cada 8 segundos). Devuelve el comentario como lo da _ver.
create or replace function public.familia_comentar(p_noticia bigint, p_texto text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_yo uuid := auth.uid(); v_txt text := trim(coalesce(p_texto, '')); v_adm boolean; k public.familia_comentarios;
begin
  if v_yo is null then raise exception 'sin sesión'; end if;
  if v_txt = '' then raise exception 'Escribe algo'; end if;
  if char_length(v_txt) > 500 then raise exception 'Máximo 500 letras'; end if;
  if not exists (select 1 from public.familia_noticias where id = p_noticia and publicada and comentarios) then raise exception 'Los comentarios están cerrados'; end if;
  v_adm := public.es_admin();
  if not v_adm and exists (select 1 from public.familia_comentarios where usuario = v_yo and creado > now() - interval '8 seconds') then
    raise exception 'Espera unos segundos para volver a comentar';
  end if;
  insert into public.familia_comentarios (noticia, usuario, texto, admin) values (p_noticia, v_yo, v_txt, v_adm) returning * into k;
  return public.familia_comentario_json(k);
end $$;
revoke all on function public.familia_comentar(bigint, text) from public, anon;
grant execute on function public.familia_comentar(bigint, text) to authenticated;

-- Borrar un comentario: el tuyo, o cualquiera si eres administrador
create or replace function public.familia_comentario_borrar(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from public.familia_comentarios where id = p_id and (usuario = auth.uid() or public.es_admin());
  if not found then raise exception 'no autorizado'; end if;
end $$;
revoke all on function public.familia_comentario_borrar(bigint) from public, anon;
grant execute on function public.familia_comentario_borrar(bigint) to authenticated;

-- ---------- Panel (solo administrador) ----------

-- Todas, también las ocultas, con su conteo de reacciones
create or replace function public.familia_noticias_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return (select coalesce(jsonb_agg(to_jsonb(x) order by x.fijada desc, x.creado desc), '[]'::jsonb) from (
    select n.*, public.familia_reacciones_de(n.id) as reacciones,
           (select count(*) from public.familia_comentarios k where k.noticia = n.id) as ncom
      from public.familia_noticias n
  ) x);
end $$;
revoke all on function public.familia_noticias_admin() from public, anon;
grant execute on function public.familia_noticias_admin() to authenticated;

-- Crear (sin id) o editar (con id). Devuelve el id.
create or replace function public.familia_noticia_guardar(p jsonb)
returns bigint language plpgsql volatile security definer set search_path = '' as $$
declare v_id bigint := nullif(p ->> 'id', '')::bigint;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if coalesce(trim(p ->> 'titulo'), '') = '' and coalesce(trim(p ->> 'texto'), '') = '' and coalesce(p ->> 'imagen', '') = ''
     and jsonb_array_length(public.familia_medios_limpios(p -> 'medios')) = 0 then
    raise exception 'La publicación está vacía';
  end if;
  if v_id is null then
    insert into public.familia_noticias (tipo, titulo, texto, imagen, medios, formato, enlace, boton, fecha, fijada, comentarios, publicada)
    values (coalesce(nullif(p ->> 'tipo', ''), 'noticia'), coalesce(trim(p ->> 'titulo'), ''), coalesce(trim(p ->> 'texto'), ''),
            coalesce(p ->> 'imagen', ''), public.familia_medios_limpios(p -> 'medios'),
            case when p ->> 'formato' = '1:1' then '1:1' else '4:5' end, coalesce(trim(p ->> 'enlace'), ''), coalesce(trim(p ->> 'boton'), ''),
            nullif(p ->> 'fecha', '')::timestamptz, coalesce((p ->> 'fijada')::boolean, false), coalesce((p ->> 'comentarios')::boolean, true),
            coalesce((p ->> 'publicada')::boolean, true))
    returning id into v_id;
  else
    update public.familia_noticias set
      tipo = coalesce(nullif(p ->> 'tipo', ''), 'noticia'), titulo = coalesce(trim(p ->> 'titulo'), ''), texto = coalesce(trim(p ->> 'texto'), ''),
      imagen = coalesce(p ->> 'imagen', ''), medios = public.familia_medios_limpios(p -> 'medios'),
      formato = case when p ->> 'formato' = '1:1' then '1:1' else '4:5' end, enlace = coalesce(trim(p ->> 'enlace'), ''), boton = coalesce(trim(p ->> 'boton'), ''),
      fecha = nullif(p ->> 'fecha', '')::timestamptz, fijada = coalesce((p ->> 'fijada')::boolean, false),
      comentarios = coalesce((p ->> 'comentarios')::boolean, true),
      publicada = coalesce((p ->> 'publicada')::boolean, true), editado = now()
    where id = v_id;
    if not found then raise exception 'no existe'; end if;
  end if;
  return v_id;
end $$;
revoke all on function public.familia_noticia_guardar(jsonb) from public, anon;
grant execute on function public.familia_noticia_guardar(jsonb) to authenticated;

-- Borrar (se van también sus reacciones y comentarios). Devuelve las direcciones
-- de sus imágenes y videos para borrarlos del Storage.
drop function if exists public.familia_noticia_borrar(bigint);
create or replace function public.familia_noticia_borrar(p_id bigint)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_img text; v_med jsonb;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  delete from public.familia_noticias where id = p_id returning imagen, medios into v_img, v_med;
  return (select coalesce(jsonb_agg(m ->> 'u'), '[]'::jsonb) from jsonb_array_elements(coalesce(v_med, '[]'::jsonb)) m)
         || case when coalesce(v_img, '') <> '' then jsonb_build_array(v_img) else '[]'::jsonb end;
end $$;
revoke all on function public.familia_noticia_borrar(bigint) from public, anon;
grant execute on function public.familia_noticia_borrar(bigint) to authenticated;
