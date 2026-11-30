-- =========================================================
-- Modo Cachimbo · Aspectos: Verde Antiguo (Nova), Rosa Antigua y Rosa Navidad (Astra)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · Verde Antiguo y Rosa Antigua (los de antes) son de VETERANOS: se dan a todas las
--     cuentas que ya existen. Las cuentas nuevas ya no los reciben.
--   · Astra pasa a ser gratis para todos (cuentas de ahora y nuevas), como Nova.
--   · Rosa Navidad vuelve como aspecto de regalo (Panel → Regalos).
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr) values
  ('buho-nova-verde', 'buho', '{"tipo":"evento","evento":"los primeros días de Modo Cachimbo","cinta":"Veterano"}', true, false,
   'Verde Antiguo', 'evento', 'assets/buho/nova-verde.webp',
   'El búho verde de siempre, el que acompañó a Modo Cachimbo desde el inicio.'),
  ('buho-rosa-antigua', 'buho', '{"tipo":"evento","evento":"los primeros días de Modo Cachimbo","cinta":"Veterano"}', true, false,
   'Rosa Antigua', 'evento', 'assets/buho/rosa.webp',
   'La Búha Rosa de antes, con su flor. Siempre saluda con alegría.'),
  ('buho-rosa-navidad', 'buho', '{"tipo":"regalo"}', true, false, 'Rosa Navidad', 'evento', 'assets/buho/rosa-navidad.webp',
   'Gorro de Papá Noel, bufanda y capa roja.')
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr;

-- Astra: gratis para todos
update public.coleccion_item set regla = '{"tipo":"gratis"}'::jsonb where id = 'buho-rosa';

-- Veteranos: todas las cuentas que ya existen reciben Verde Antiguo y Rosa Antigua para siempre
insert into public.coleccion_mia (usuario, item, origen, mensaje)
select u.id, i.item, 'evento', 'Veterano de Modo Cachimbo'
from auth.users u cross join (values ('buho-nova-verde'), ('buho-rosa-antigua')) as i(item)
where u.created_at < now()
on conflict (usuario, item) do nothing;

-- Revisión
select item, count(*) from public.coleccion_mia where item in ('buho-nova-verde', 'buho-rosa-antigua') group by item;
