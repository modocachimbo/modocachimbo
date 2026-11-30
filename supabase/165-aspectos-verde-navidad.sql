-- =========================================================
-- Modo Cachimbo · Aspectos: Búho Verde (Nova) y Astra Navidad
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · «buho-nova-verde»: el búho verde de antes, gratis para todos, como aspecto de Nova.
--   · «buho-rosa-navidad»: vuelve como Astra Navidad, aspecto de Astra (de regalo, panel → Regalos).
--   · Nova y Astra base siguen siendo los principales.
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-nova-verde', 'buho', '{"tipo":"gratis"}', true, false, 'Búho Verde', 'raro', 'assets/buho/nova-verde.webp',
   'El búho verde de siempre, el que acompañó a Modo Cachimbo desde el inicio.'),
  ('buho-rosa-navidad', 'buho', '{"tipo":"regalo"}', true, false, 'Astra Navidad', 'evento', 'assets/buho/rosa-navidad.webp',
   'Gorro de Papá Noel, bufanda y capa roja.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;
