-- =========================================================
-- Modo Cachimbo · Tienda: «Personajes y skins» (se pagan con diamantes)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 127 (Tienda) y 164 (Nova Urbano).
--
--   · Cualquier objeto de Mi colección que NO sea «para todos» se puede
--     vender: personajes (Nova Urbano, Astra…), banners, marcos, pines…
--   · El precio se pone en Panel → Recursos → botón «Vender» de cada uno.
--     Sin precio = no sale en la Tienda.
--   · Lo comprado llega a Mi colección para siempre (origen «tienda»).
--   · Si ya lo tienes (regalo, premio o compra), no se puede volver a comprar.
-- =========================================================

alter table public.coleccion_item add column if not exists precio integer;
do $$ begin
  alter table public.coleccion_item add constraint coleccion_item_precio_chk check (precio is null or precio between 1 and 100000);
exception when duplicate_object then null; end $$;

-- Lo que está a la venta (y si ya lo tienes)
create or replace function public.tienda_skins()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'sin sesión'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'espacio', i.espacio, 'nom', i.nom, 'rareza', i.rareza, 'img', i.img,
      'descr', i.descr, 'precio', i.precio, 'tengo', public.col_tiene(uid, i.id)) order by i.precio, i.id)
    from public.coleccion_item i where i.precio is not null and i.visible), '[]'::jsonb);
end $$;
revoke all on function public.tienda_skins() from public, anon;
grant execute on function public.tienda_skins() to authenticated;

-- Comprar uno: descuenta diamantes y lo deja en tu colección
create or replace function public.tienda_comprar_skin(p_item text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare uid uuid := auth.uid(); it public.coleccion_item;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  perform pg_advisory_xact_lock(hashtext('tienda:' || uid::text));
  select * into it from public.coleccion_item i where i.id = p_item and i.visible and i.precio is not null;
  if it.id is null then raise exception 'item_no_existe'; end if;
  if public.col_tiene(uid, it.id) then raise exception 'ya_lo_tienes'; end if;
  if (select coalesce(sum(d.cantidad), 0) from public.diamantes_mov d where d.usuario = uid) < it.precio then raise exception 'pocos_diamantes'; end if;
  insert into public.coleccion_mia (usuario, item, origen) values (uid, it.id, 'tienda') on conflict do nothing;
  perform public.diamantes_dar(uid, -it.precio, 'Tienda: ' || coalesce(it.nom, it.id));
  insert into public.tienda_compras (usuario, item, precio, premio)
  values (uid, 'skin:' || it.id, it.precio, jsonb_build_object('tipo', 'skin', 'item', it.id));
  return jsonb_build_object('ok', true, 'item', it.id,
    'diamantes', (select coalesce(sum(d.cantidad), 0)::integer from public.diamantes_mov d where d.usuario = uid),
    'skins', public.tienda_skins());
end $$;
revoke all on function public.tienda_comprar_skin(text) from public, anon;
grant execute on function public.tienda_comprar_skin(text) to authenticated;

-- Panel → Recursos: poner o quitar el precio (null = deja de venderse)
create or replace function public.skin_precio(p_item text, p_precio integer)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r jsonb;
begin
  if not (public.puede('recursos') or public.es_admin()) then raise exception 'no autorizado'; end if;
  select i.regla into r from public.coleccion_item i where i.id = p_item;
  if r is null then raise exception 'item_no_existe'; end if;
  if p_precio is not null and r ->> 'tipo' = 'gratis' then raise exception 'es_gratis'; end if;
  if p_precio is not null and (p_precio < 1 or p_precio > 100000) then raise exception 'precio_no_valido'; end if;
  update public.coleccion_item set precio = p_precio where id = p_item;
  return jsonb_build_object('ok', true, 'id', p_item, 'precio', p_precio);
end $$;
revoke all on function public.skin_precio(text, integer) from public, anon;
grant execute on function public.skin_precio(text, integer) to authenticated;
