-- =========================================================
-- Modo Cachimbo · Astra reemplaza a la Búha Rosa
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · El ítem «buho-rosa» pasa a ser Astra (quien tenía a la Rosa ahora tiene a Astra).
--   · Se borra el aspecto «Búha Rosa · Navidad»: quien lo tenía recibe a Astra
--     y, si lo llevaba puesto, pasa a llevar a Astra.
--   · Astra se sigue regalando desde Panel → Regalos → «Ítem de colección».
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-rosa', 'buho', '{"tipo":"regalo"}', true, false, 'Astra', 'epico', 'assets/buho/astra.webp',
   'La mejor amiga de Nova. Mirada brillante, plumas magenta y siempre lista para celebrar.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;

-- Quien tenía la Rosa de Navidad se queda con Astra
insert into public.coleccion_mia (usuario, item, origen)
select usuario, 'buho-rosa', 'regalo' from public.coleccion_mia where item = 'buho-rosa-navidad'
on conflict do nothing;

update public.coleccion_puesto
   set puesto = jsonb_set(puesto, '{buho}', '"buho-rosa"'), cambiado = now()
 where puesto->>'buho' = 'buho-rosa-navidad';

delete from public.coleccion_item where id = 'buho-rosa-navidad';
