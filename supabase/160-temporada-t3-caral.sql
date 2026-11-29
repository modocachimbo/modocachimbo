-- =========================================================
-- Modo Cachimbo · Temporada T3 Caral (premios por rango)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 109-temporadas-rango.sql.
--
--   · Semana del 30 de noviembre al 6 de diciembre de 2026.
--   · Esta temporada da foto de perfil y banner (sin marco, para no repetir).
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, nom, rareza, img) values
  ('t3-foto-bronce', 'avatar', '{"tipo":"rango","n":5,"sem":"2026-11-30","xp":20}', 'T3 Caral · Anchoveta', 'comun', '/assets/temporadas/t3/bronce-foto.webp'),
  ('t3-banner-bronce', 'racha', '{"tipo":"rango","n":5,"sem":"2026-11-30","xp":20}', 'T3 Caral · Valle de Supe · Anchoveta', 'comun', '/assets/temporadas/t3/bronce-banner.webp'),
  ('t3-foto-plata', 'avatar', '{"tipo":"rango","n":6,"sem":"2026-11-30","xp":1900}', 'T3 Caral · Shicra', 'comun', '/assets/temporadas/t3/plata-foto.webp'),
  ('t3-banner-plata', 'racha', '{"tipo":"rango","n":6,"sem":"2026-11-30","xp":1900}', 'T3 Caral · Valle de Supe · Shicra', 'comun', '/assets/temporadas/t3/plata-banner.webp'),
  ('t3-foto-esmeralda', 'avatar', '{"tipo":"rango","n":7,"sem":"2026-11-30","xp":4300}', 'T3 Caral · Algodón', 'raro', '/assets/temporadas/t3/esmeralda-foto.webp'),
  ('t3-banner-esmeralda', 'racha', '{"tipo":"rango","n":7,"sem":"2026-11-30","xp":4300}', 'T3 Caral · Valle de Supe · Algodón', 'raro', '/assets/temporadas/t3/esmeralda-banner.webp'),
  ('t3-foto-zafiro', 'avatar', '{"tipo":"rango","n":8,"sem":"2026-11-30","xp":7700}', 'T3 Caral · Flauta de hueso', 'raro', '/assets/temporadas/t3/zafiro-foto.webp'),
  ('t3-banner-zafiro', 'racha', '{"tipo":"rango","n":8,"sem":"2026-11-30","xp":7700}', 'T3 Caral · Valle de Supe · Flauta de hueso', 'raro', '/assets/temporadas/t3/zafiro-banner.webp'),
  ('t3-foto-amatista', 'avatar', '{"tipo":"rango","n":9,"sem":"2026-11-30","xp":14000}', 'T3 Caral · Fuego sagrado', 'epico', '/assets/temporadas/t3/amatista-foto.webp'),
  ('t3-banner-amatista', 'racha', '{"tipo":"rango","n":9,"sem":"2026-11-30","xp":14000}', 'T3 Caral · Valle de Supe · Fuego sagrado', 'epico', '/assets/temporadas/t3/amatista-banner.webp'),
  ('t3-foto-mitico', 'avatar', '{"tipo":"rango","n":10,"sem":"2026-11-30","xp":23000}', 'T3 Caral · Plaza circular', 'legendario', '/assets/temporadas/t3/mitico-foto.webp'),
  ('t3-banner-mitico', 'racha', '{"tipo":"rango","n":10,"sem":"2026-11-30","xp":23000}', 'T3 Caral · Valle de Supe · Plaza circular', 'legendario', '/assets/temporadas/t3/mitico-banner.webp'),
  ('t3-foto-leyenda', 'avatar', '{"tipo":"rango","n":11,"sem":"2026-11-30","xp":60000}', 'T3 Caral · Pirámide Mayor', 'legendario', '/assets/temporadas/t3/leyenda-foto.webp'),
  ('t3-banner-leyenda', 'racha', '{"tipo":"rango","n":11,"sem":"2026-11-30","xp":60000}', 'T3 Caral · Valle de Supe · Pirámide Mayor', 'legendario', '/assets/temporadas/t3/leyenda-banner.webp')
on conflict (id) do update set espacio = excluded.espacio, regla = excluded.regla, nom = excluded.nom, rareza = excluded.rareza, img = excluded.img;

-- Para revisar: select id, nom, regla from public.coleccion_item where id like 't3-%' order by id;
