-- =========================================================
-- Modo Cachimbo · Skin «Astra Verano»
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema
-- (si ya le pusiste precio, lo conserva).
-- Necesita 170 (Tienda → Skins).
--   · Entra sin precio: no sale en la Tienda hasta que toques
--     Panel → Recursos → «Vender». También se puede regalar.
-- =========================================================
insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-astra-verano', 'buho', '{"tipo":"regalo"}', true, false, 'Astra Verano', 'epico', 'assets/buho/astra-verano.webp',
   'Astra con camisa de flores, flor en el pelo y lentes de sol. Lista para el verano.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;

select id, nom, precio from public.coleccion_item where id = 'buho-astra-verano';
