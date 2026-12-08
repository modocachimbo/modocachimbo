-- =========================================================
-- Modo Cachimbo · Astra Navideña (regalo del evento de Navidad)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--   · Se regala desde Panel → Recursos → filtro «Skins» → Regalar.
--   · No sale en la Tienda (sin precio).
-- =========================================================
insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr, precio) values
  ('buho-astra-navidena', 'buho', '{"tipo":"regalo"}', true, false, 'Astra Navideña', 'evento', 'assets/buho/astra-navidena.webp',
   'Gorro con pompón, capa roja, regalo en mano y botas de duende. Regalo del evento de Navidad.', null)
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr, precio = null;

select id, nom, regla from public.coleccion_item where id in ('buho-nova-navideno', 'buho-astra-navidena');
