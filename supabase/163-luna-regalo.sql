-- =========================================================
-- Modo Cachimbo · Luna, la amiga de Nova: se regala
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 31-coleccion.sql y 40-recursos.sql.
--
--   · Es un ítem del espacio «buho» (lo que sale en tu inicio).
--   · Nadie la tiene hasta que se la regalas en Panel → Regalos →
--     «Ítem de colección» (a un ID, a un grupo o a todos).
--   · También corrige el texto de la Búha Rosa («amiga de Nova»).
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-luna', 'buho', '{"tipo":"regalo"}', true, false, 'Luna', 'epico', 'assets/buho/luna.webp',
   'Amiga de Nova. Mirada brillante, plumas magenta y siempre lista para celebrar.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;

update public.coleccion_item
   set descr = 'La mejor amiga de Nova. Lleva una flor y siempre saluda con alegría.'
 where id = 'buho-rosa';
