-- =========================================================
-- Modo Cachimbo · Nova Navideño (regalo del evento de Navidad desde Panel → Regalos; NO sale en la Tienda)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 170 (Tienda: personajes y skins).
--
--   · Nova Navideño: regalo del evento de Navidad. Se da desde
--     Panel → Recursos → filtro «Skins» → Regalar (a un alumno o a todos). No sale en la Tienda.
--   · Nova Urbano queda a 50 diamantes.
--   · Precio 0 = gratis en la Tienda (para futuros regalos con «Reclamar gratis»).
-- =========================================================

-- El precio ahora puede ser 0 (gratis)
alter table public.coleccion_item drop constraint if exists coleccion_item_precio_chk;
alter table public.coleccion_item add constraint coleccion_item_precio_chk check (precio is null or precio between 0 and 100000);

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr, precio) values
  ('buho-nova-navideno', 'buho', '{"tipo":"regalo"}', true, false, 'Nova Navideño', 'evento', 'assets/buho/nova-navideno.webp',
   'Gorro de Papá Noel, bufanda a rayas y chompa navideña. Regalo del evento de Navidad.', null)
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr, precio = excluded.precio;

update public.coleccion_item set precio = 50 where id = 'buho-nova-urbano';

-- Comprar / reclamar: si es gratis no toca los diamantes
create or replace function public.tienda_comprar_skin(p_item text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare uid uuid := auth.uid(); it public.coleccion_item;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  perform pg_advisory_xact_lock(hashtext('tienda:' || uid::text));
  select * into it from public.coleccion_item i where i.id = p_item and i.visible and i.precio is not null;
  if it.id is null then raise exception 'item_no_existe'; end if;
  if public.col_tiene(uid, it.id) then raise exception 'ya_lo_tienes'; end if;
  if it.precio > 0 and (select coalesce(sum(d.cantidad), 0) from public.diamantes_mov d where d.usuario = uid) < it.precio then raise exception 'pocos_diamantes'; end if;
  insert into public.coleccion_mia (usuario, item, origen) values (uid, it.id, 'tienda') on conflict do nothing;
  if it.precio > 0 then perform public.diamantes_dar(uid, -it.precio, 'Tienda: ' || coalesce(it.nom, it.id)); end if;
  insert into public.tienda_compras (usuario, item, precio, premio)
  values (uid, 'skin:' || it.id, it.precio, jsonb_build_object('tipo', 'skin', 'item', it.id));
  return jsonb_build_object('ok', true, 'item', it.id,
    'diamantes', (select coalesce(sum(d.cantidad), 0)::integer from public.diamantes_mov d where d.usuario = uid),
    'skins', public.tienda_skins());
end $$;
revoke all on function public.tienda_comprar_skin(text) from public, anon;
grant execute on function public.tienda_comprar_skin(text) to authenticated;

-- Panel → Recursos: precio 0 = gratis
create or replace function public.skin_precio(p_item text, p_precio integer)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r jsonb;
begin
  if not (public.puede('recursos') or public.es_admin()) then raise exception 'no autorizado'; end if;
  select i.regla into r from public.coleccion_item i where i.id = p_item;
  if r is null then raise exception 'item_no_existe'; end if;
  if p_precio is not null and r ->> 'tipo' = 'gratis' then raise exception 'es_gratis'; end if;
  if p_precio is not null and (p_precio < 0 or p_precio > 100000) then raise exception 'precio_no_valido'; end if;
  update public.coleccion_item set precio = p_precio where id = p_item;
  return jsonb_build_object('ok', true, 'id', p_item, 'precio', p_precio);
end $$;
revoke all on function public.skin_precio(text, integer) from public, anon;
grant execute on function public.skin_precio(text, integer) to authenticated;

select id, nom, precio from public.coleccion_item where precio is not null order by precio;
