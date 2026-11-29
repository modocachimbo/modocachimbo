-- =========================================================
-- Modo Cachimbo · Temporada T4 Chavín (premios por rango)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 109-temporadas-rango.sql.
--
--   · Semana del 7 al 13 de diciembre de 2026.
--   · Esta temporada da foto de perfil y banner (sin marco, para no repetir).
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, nom, rareza, img) values
  ('t4-foto-bronce', 'avatar', '{"tipo":"rango","n":5,"sem":"2026-12-07","xp":20}', 'T4 Chavín · Pututo', 'comun', '/assets/temporadas/t4/bronce-foto.webp'),
  ('t4-banner-bronce', 'racha', '{"tipo":"rango","n":5,"sem":"2026-12-07","xp":20}', 'T4 Chavín · Templo de Chavín · Pututo', 'comun', '/assets/temporadas/t4/bronce-banner.webp'),
  ('t4-foto-plata', 'avatar', '{"tipo":"rango","n":6,"sem":"2026-12-07","xp":1900}', 'T4 Chavín · Serpiente', 'comun', '/assets/temporadas/t4/plata-foto.webp'),
  ('t4-banner-plata', 'racha', '{"tipo":"rango","n":6,"sem":"2026-12-07","xp":1900}', 'T4 Chavín · Templo de Chavín · Serpiente', 'comun', '/assets/temporadas/t4/plata-banner.webp'),
  ('t4-foto-esmeralda', 'avatar', '{"tipo":"rango","n":7,"sem":"2026-12-07","xp":4300}', 'T4 Chavín · San Pedro', 'raro', '/assets/temporadas/t4/esmeralda-foto.webp'),
  ('t4-banner-esmeralda', 'racha', '{"tipo":"rango","n":7,"sem":"2026-12-07","xp":4300}', 'T4 Chavín · Templo de Chavín · San Pedro', 'raro', '/assets/temporadas/t4/esmeralda-banner.webp'),
  ('t4-foto-zafiro', 'avatar', '{"tipo":"rango","n":8,"sem":"2026-12-07","xp":7700}', 'T4 Chavín · Halcón', 'raro', '/assets/temporadas/t4/zafiro-foto.webp'),
  ('t4-banner-zafiro', 'racha', '{"tipo":"rango","n":8,"sem":"2026-12-07","xp":7700}', 'T4 Chavín · Templo de Chavín · Halcón', 'raro', '/assets/temporadas/t4/zafiro-banner.webp'),
  ('t4-foto-amatista', 'avatar', '{"tipo":"rango","n":9,"sem":"2026-12-07","xp":14000}', 'T4 Chavín · Cabeza clava', 'epico', '/assets/temporadas/t4/amatista-foto.webp'),
  ('t4-banner-amatista', 'racha', '{"tipo":"rango","n":9,"sem":"2026-12-07","xp":14000}', 'T4 Chavín · Templo de Chavín · Cabeza clava', 'epico', '/assets/temporadas/t4/amatista-banner.webp'),
  ('t4-foto-mitico', 'avatar', '{"tipo":"rango","n":10,"sem":"2026-12-07","xp":23000}', 'T4 Chavín · Felino', 'legendario', '/assets/temporadas/t4/mitico-foto.webp'),
  ('t4-banner-mitico', 'racha', '{"tipo":"rango","n":10,"sem":"2026-12-07","xp":23000}', 'T4 Chavín · Templo de Chavín · Felino', 'legendario', '/assets/temporadas/t4/mitico-banner.webp'),
  ('t4-foto-leyenda', 'avatar', '{"tipo":"rango","n":11,"sem":"2026-12-07","xp":60000}', 'T4 Chavín · Lanzón', 'legendario', '/assets/temporadas/t4/leyenda-foto.webp'),
  ('t4-banner-leyenda', 'racha', '{"tipo":"rango","n":11,"sem":"2026-12-07","xp":60000}', 'T4 Chavín · Templo de Chavín · Lanzón', 'legendario', '/assets/temporadas/t4/leyenda-banner.webp')
on conflict (id) do update set espacio = excluded.espacio, regla = excluded.regla, nom = excluded.nom, rareza = excluded.rareza, img = excluded.img;

-- Para revisar: select id, nom, regla from public.coleccion_item where id like 't4-%' order by id;
