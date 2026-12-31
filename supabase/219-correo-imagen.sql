-- =========================================================
-- Modo Cachimbo · 219 · Imagen en los mensajes del Correo (Panel → Correo)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr.
-- ANTES hay que correr 218-grupo-vip-ciclo.sql.
--
--   · El admin sube una imagen (o la pega con Ctrl+V) y sale en la carta del
--     alumno, arriba del texto. Si el mensaje trae enlace, tocar la imagen lo abre.
--   · Se guarda en el bucket «anuncios» (84), carpeta correo/.
-- =========================================================

alter table public.buzon_mensajes add column if not exists imagen text;

-- Enviar (igual que 204, ahora con p_imagen)
drop function if exists public.buzon_enviar(text, text, text, text, text, integer, integer, text, text, text[]);
create or replace function public.buzon_enviar(p_titulo text, p_cuerpo text, p_destino text default 'todos', p_codigo text default null,
  p_premio_tipo text default null, p_premio_cant integer default null, p_dias integer default null, p_tipo text default 'aviso', p_enlace text default null,
  p_items text[] default null, p_imagen text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  yo  text := lower(auth.jwt() ->> 'email');
  nom text;
  u   uuid;
  cl  bigint;
  id  bigint;
  pt  text := nullif(p_premio_tipo, '');
  tit text := left(trim(coalesce(p_titulo, '')), 80);
  adj jsonb;
  img text := nullif(trim(coalesce(p_imagen, '')), '');
begin
  if (public.es_admin() or (p_destino = 'alumno' and (public.puede('regalos') or public.puede('yape')))) is not true then raise exception 'no autorizado'; end if;
  if tit = '' then raise exception 'Falta el título'; end if;
  if p_destino not in ('todos', 'alumno', 'clan') then raise exception 'Destino no válido'; end if;
  if pt is not null and pt not in ('xp', 'corazones', 'infinito', 'diamantes', 'rayos', 'ticket', 'item') then raise exception 'Premio no válido'; end if;
  -- Solo imágenes subidas desde el panel (bucket anuncios, que solo escribe el admin)
  if img is not null and (char_length(img) > 300 or img !~ '^https://[a-z0-9.-]+/storage/v1/object/public/anuncios/correo/[A-Za-z0-9_-]+\.(webp|jpg|png)$') then raise exception 'Imagen no válida'; end if;
  if pt = 'item' then
    select jsonb_agg(jsonb_build_object('tipo', 'item', 'id', i.id) order by k.n) into adj
      from unnest(p_items) with ordinality k(id, n) join public.coleccion_item i on i.id = k.id;
    if adj is null then raise exception 'Elige al menos un ítem de Mi colección'; end if;
    if jsonb_array_length(adj) > 12 then raise exception 'Máximo 12 ítems por mensaje'; end if;
  elsif pt is not null and (p_premio_cant is null or p_premio_cant < 1 or p_premio_cant > 10000) then
    raise exception 'La cantidad del premio va de 1 a 10000';
  end if;
  if p_destino = 'alumno' then
    select j.usuario into u from public.jugador_id j where j.codigo = nullif(regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g'), '')::integer;
    if u is null then raise exception 'No hay ningún alumno con el ID %', p_codigo; end if;
  elsif p_destino = 'clan' then
    select c.id into cl from public.clanes c where c.codigo = upper(trim(coalesce(p_codigo, ''))) and not c.cerrado;
    if cl is null then raise exception 'No hay ningún clan con el código %', p_codigo; end if;
  end if;
  select e.nombre into nom from public.equipo e where e.email = yo;
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, clan, premio_tipo, premio_cant, adjuntos, enlace, imagen, vence, origen)
  values (case when p_tipo = 'sistema' then 'sistema' else 'aviso' end, tit, left(coalesce(p_cuerpo, ''), 2000),
          'Modo Cachimbo', yo, p_destino, u, cl, pt, case when pt is not null and pt <> 'item' then p_premio_cant end, adj,
          nullif(left(trim(coalesce(p_enlace, '')), 300), ''), img,
          case when p_dias between 1 and 365 then now() + p_dias * interval '1 day' end, 'panel')
  returning buzon_mensajes.id into id;
  perform public.anotar('Buzón', 'Envió «' || tit || '» a ' || case p_destino when 'todos' then 'TODOS' when 'alumno' then 'el alumno ' || p_codigo else 'el clan ' || upper(p_codigo) end,
    jsonb_build_object('id', id, 'destino', p_destino, 'codigo', p_codigo, 'premio', pt, 'cantidad', p_premio_cant, 'items', p_items, 'imagen', img, 'quien', nom));
  return jsonb_build_object('id', id);
end $$;
revoke all on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text, text[], text) from public, anon;
grant execute on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text, text[], text) to authenticated;

-- Enviados (panel): también la imagen
create or replace function public.buzon_enviados()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if public.es_admin() is not true then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo, 'imagen', m.imagen, 'destino', m.destino, 'creado', m.creado, 'vence', m.vence,
      'para', case m.destino when 'alumno' then (select j.codigo::text from public.jugador_id j where j.usuario = m.usuario)
                             when 'clan' then (select c.nombre || ' · ' || c.codigo from public.clanes c where c.id = m.clan) end,
      'premio', case when m.premio_tipo is not null then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'items', case when m.premio_tipo = 'item' then (select jsonb_agg(a ->> 'id') from jsonb_array_elements(m.adjuntos) a) end,
      'leidos', (select count(*) from public.buzon_estado e where e.mensaje = m.id and e.leido is not null),
      'recogidos', (select count(*) from public.buzon_estado e where e.mensaje = m.id and e.recogido is not null))
      order by m.id desc)
    from (select * from public.buzon_mensajes x where x.origen = 'panel' order by x.id desc limit 60) m), '[]'::jsonb);
end $$;
revoke all on function public.buzon_enviados() from public, anon;
grant execute on function public.buzon_enviados() to authenticated;

-- El Correo del alumno (igual que 218, ahora con 'imagen')
create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace, 'imagen', m.imagen,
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

select 'Imagen en el Correo' as cambio, 'listo' as estado;
