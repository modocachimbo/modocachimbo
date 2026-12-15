-- =========================================================
-- Modo Cachimbo · Quitar perfiles y banners de la mascota antigua
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   Borra de Mi colección (Perfil = avatar, Banner = racha) los ítems
--   Búho espectral, Genio de la física, Caballero andante, Sabiduría del
--   inca y Geometría áurea. A quien los tenía se le quitan, y a quien los
--   llevaba puestos vuelve a lo de siempre. No toca Angelical ni T5 Paracas.
-- =========================================================

-- 1) Mira primero qué se va a borrar (debe salir solo la mascota antigua)
select id, espacio, nom, rareza, recurso
  from public.coleccion_item
 where espacio in ('avatar', 'racha')
   and lower(translate(nom, 'áéíóúÁÉÍÓÚ', 'aeiouaeiou')) in
       ('buho espectral', 'genio de la fisica', 'caballero andante', 'sabiduria del inca', 'geometria aurea');

-- 2) Se los quita a quien los llevaba puestos
update public.coleccion_puesto c
   set puesto = c.puesto - i.espacio
  from public.coleccion_item i
 where i.espacio in ('avatar', 'racha')
   and lower(translate(i.nom, 'áéíóúÁÉÍÓÚ', 'aeiouaeiou')) in
       ('buho espectral', 'genio de la fisica', 'caballero andante', 'sabiduria del inca', 'geometria aurea')
   and c.puesto ->> i.espacio = i.id;

-- 3) Los borra (y con ellos, de la colección de todos: coleccion_mia se borra sola)
delete from public.coleccion_item i
 where i.espacio in ('avatar', 'racha')
   and lower(translate(i.nom, 'áéíóúÁÉÍÓÚ', 'aeiouaeiou')) in
       ('buho espectral', 'genio de la fisica', 'caballero andante', 'sabiduria del inca', 'geometria aurea');
