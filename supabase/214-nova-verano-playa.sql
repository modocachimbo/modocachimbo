-- =========================================================
-- Modo Cachimbo · Skin «Nova Verano» y escenario «Playa»
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema
-- (si ya les pusiste precio, lo conserva).
-- Necesita 170 (Tienda → Skins).
--   · Entran sin precio: no salen en la Tienda hasta que toques
--     Panel → Recursos → «Vender». También se pueden regalar.
-- =========================================================
insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-nova-verano', 'buho', '{"tipo":"regalo"}', true, false, 'Nova Verano', 'epico', 'assets/buho/nova-verano.webp',
   'Nova con camisa de flores, bermuda y lentes de sol. Listo para el verano.'),
  ('escena-playa', 'escena', '{"tipo":"regalo"}', true, false, 'Playa', 'epico', 'assets/escenas/playa.webp',
   'Una tarima con luces frente al mar, con palmeras y tabla de surf.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;

select id, nom, precio from public.coleccion_item where id in ('buho-nova-verano', 'escena-playa');
