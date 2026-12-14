-- =========================================================
-- Correo: el premio de un mensaje del panel puede ser cualquier regalo
-- (lo mismo que Panel → Regalos): XP, corazones, corazones infinitos,
-- diamantes, rayos, tickets de sala o uno o varios ítems de Mi colección
-- (banners, fotos de perfil, marcos, pines, skins…).
-- Correr DESPUÉS de 202-buzon.sql y 203-correo-vence.sql.
-- Se puede correr más de una vez.
--   · premio_tipo acepta además 'infinito' (cantidad = horas), 'ticket' e 'item'.
--   · Los ítems van en adjuntos ([{tipo:'item', id}]) y se entregan al «Obtener»
--     (solo a quien aún no los tiene). Si el mensaje vence sin reclamar, se pierden.
--   · buzon_enviar recibe p_items (lista de ids de coleccion_item).
-- =========================================================

alter table public.buzon_mensajes drop constraint if exists buzon_mensajes_premio_tipo_check;
alter table public.buzon_mensajes add constraint buzon_mensajes_premio_tipo_check
  check (premio_tipo in ('xp', 'corazones', 'infinito', 'diamantes', 'rayos', 'ticket', 'item'));

-- Dar un premio a un alumno (lo usa buzon_recoger)
create or replace function public.buzon_dar(u uuid, p_tipo text, n integer, p_msg bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if n is null or n <= 0 then return; end if;
  if p_tipo in ('xp', 'corazones', 'infinito') then perform public.cz_estado(u); end if;
  if p_tipo = 'xp' then
    insert into public.xp_semana (usuario, semana, xp) values (u, public.cz_lunes(), n)
    on conflict (usuario, semana) do update set xp = public.xp_semana.xp + excluded.xp;
    update public.corazones c set xp_saldo = c.xp_saldo + n, actualizado = now() where c.usuario = u;
  elsif p_tipo = 'corazones' then
    update public.corazones c set extra = least(c.extra + n, 999), actualizado = now() where c.usuario = u;
  elsif p_tipo = 'infinito' then
    update public.corazones c set infinito_hasta = greatest(coalesce(c.infinito_hasta, now()), now()) + n * interval '1 hour', actualizado = now()
     where c.usuario = u;
  elsif p_tipo = 'diamantes' then
    insert into public.diamantes_mov (usuario, cantidad, motivo) values (u, n, 'buzon:' || p_msg);
  elsif p_tipo = 'rayos' then
    insert into public.lab_rayos (usuario, clave, cantidad) values (u, 'buzon:' || p_msg, n) on conflict do nothing;
  elsif p_tipo = 'ticket' then
    perform public.sala_tickets_sumar(u, n);
  end if;
end $$;
revoke all on function public.buzon_dar(uuid, text, integer, bigint) from public, anon, authenticated;

-- Recoger (uno o «Obtener todo»): devuelve lo que se recogió
create or replace function public.buzon_recoger(p_ids bigint[])
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  u   uuid := auth.uid();
  m   public.buzon_mensajes;
  ok  boolean;
  res jsonb := '[]'::jsonb;
begin
  if u is null then raise exception 'sin sesión'; end if;
  for m in select * from public.buzon_de(u) x
            where x.id = any (p_ids) and (x.premio_tipo is not null or x.adjuntos is not null) loop
    insert into public.buzon_estado (usuario, mensaje) values (u, m.id) on conflict do nothing;
    -- Solo una vez: si ya estaba recogido, no se toca
    update public.buzon_estado e set recogido = now(), leido = coalesce(e.leido, now())
     where e.usuario = u and e.mensaje = m.id and e.recogido is null
    returning true into ok;
    if ok then
      if m.premio_tipo = 'item' then
        -- Ítems de Mi colección: se entregan ahora (a quien aún no los tiene)
        insert into public.coleccion_mia (usuario, item, origen, mensaje)
        select u, a ->> 'id', 'regalo', left(m.titulo, 140)
          from jsonb_array_elements(coalesce(m.adjuntos, '[]'::jsonb)) a
         where a ->> 'tipo' = 'item' and exists (select 1 from public.coleccion_item i where i.id = a ->> 'id')
        on conflict (usuario, item) do nothing;
      elsif m.premio_tipo is not null then
        perform public.buzon_dar(u, m.premio_tipo, m.premio_cant, m.id);
      end if;
      res := res || jsonb_build_object('id', m.id,
        'premio', case when m.premio_tipo is not null and m.premio_tipo <> 'item' then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
        'adjuntos', m.adjuntos, 'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'titulo', m.titulo);
    end if;
    ok := null;
  end loop;
  return res;
end $$;
revoke all on function public.buzon_recoger(bigint[]) from public, anon;
grant execute on function public.buzon_recoger(bigint[]) to authenticated;

-- El Correo del alumno: los ítems salen como adjuntos (con su dibujo), no como «premio»
create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace,
      'vence', coalesce(m.vence, m.creado + interval '30 days'),
      'clase', split_part(coalesce(m.origen, ''), ':', 1),
      'premio', case when m.premio_tipo is not null and m.premio_tipo <> 'item' then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'adjuntos', m.adjuntos,
      'leido', e.leido is not null, 'recogido', e.recogido is not null)
      order by m.creado desc), '[]'::jsonb)
    from public.buzon_de(auth.uid()) m
    left join public.buzon_estado e on e.usuario = auth.uid() and e.mensaje = m.id;
$$;
revoke all on function public.buzon_mios() from public, anon;
grant execute on function public.buzon_mios() to authenticated;

-- Enviar (Panel → Correo): ahora con p_items para los ítems de Mi colección
drop function if exists public.buzon_enviar(text, text, text, text, text, integer, integer, text, text);
create or replace function public.buzon_enviar(p_titulo text, p_cuerpo text, p_destino text default 'todos', p_codigo text default null,
  p_premio_tipo text default null, p_premio_cant integer default null, p_dias integer default null, p_tipo text default 'aviso', p_enlace text default null,
  p_items text[] default null)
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
begin
  if not (public.es_admin() or (p_destino = 'alumno' and (public.puede('regalos') or public.puede('yape')))) then raise exception 'no autorizado'; end if;
  if tit = '' then raise exception 'Falta el título'; end if;
  if p_destino not in ('todos', 'alumno', 'clan') then raise exception 'Destino no válido'; end if;
  if pt is not null and pt not in ('xp', 'corazones', 'infinito', 'diamantes', 'rayos', 'ticket', 'item') then raise exception 'Premio no válido'; end if;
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
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, clan, premio_tipo, premio_cant, adjuntos, enlace, vence, origen)
  values (case when p_tipo = 'sistema' then 'sistema' else 'aviso' end, tit, left(coalesce(p_cuerpo, ''), 2000),
          'Modo Cachimbo', yo, p_destino, u, cl, pt, case when pt is not null and pt <> 'item' then p_premio_cant end, adj,
          nullif(left(trim(coalesce(p_enlace, '')), 300), ''),
          case when p_dias between 1 and 365 then now() + p_dias * interval '1 day' end, 'panel')
  returning buzon_mensajes.id into id;
  perform public.anotar('Buzón', 'Envió «' || tit || '» a ' || case p_destino when 'todos' then 'TODOS' when 'alumno' then 'el alumno ' || p_codigo else 'el clan ' || upper(p_codigo) end,
    jsonb_build_object('id', id, 'destino', p_destino, 'codigo', p_codigo, 'premio', pt, 'cantidad', p_premio_cant, 'items', p_items, 'quien', nom));
  return jsonb_build_object('id', id);
end $$;
revoke all on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text, text[]) from public, anon;
grant execute on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text, text[]) to authenticated;

-- Enviados (panel): también los ítems
create or replace function public.buzon_enviados()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo, 'destino', m.destino, 'creado', m.creado, 'vence', m.vence,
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
