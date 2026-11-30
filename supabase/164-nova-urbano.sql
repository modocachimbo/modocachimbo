-- =========================================================
-- Modo Cachimbo · Nova Urbano, el primer aspecto de Nova
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · Crea el ítem «buho-nova-urbano» (Nova con sudadera negra y lima).
--   · Se regala desde Panel → Regalos → «Ítem de colección», como Astra.
--   · Quien lo tiene lo elige en Mi colección → Nova y sus amigos → Nova → Ver aspectos.
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-nova-urbano', 'buho', '{"tipo":"regalo"}', true, false, 'Nova Urbano', 'epico', 'assets/buho/nova-urbano.webp',
   'Nova con su sudadera negra y lima, guantes y zapatillas. Listo para la calle y para el examen.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;
