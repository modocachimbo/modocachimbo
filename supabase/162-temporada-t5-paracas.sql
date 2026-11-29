-- =========================================================
-- Modo Cachimbo · Temporada T5 Paracas (premios por rango)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 109-temporadas-rango.sql.
--
--   · Semana del 14 al 20 de diciembre de 2026.
--   · Esta temporada da foto de perfil y banner (sin marco, para no repetir).
-- =========================================================

insert into public.coleccion_item (id, espacio, regla, nom, rareza, img) values
  ('t5-foto-bronce', 'avatar', '{"tipo":"rango","n":5,"sem":"2026-12-14","xp":20}', 'T5 Paracas · Lobo marino', 'comun', '/assets/temporadas/t5/bronce-foto.webp'),
  ('t5-banner-bronce', 'racha', '{"tipo":"rango","n":5,"sem":"2026-12-14","xp":20}', 'T5 Paracas · Bahía de Paracas · Lobo marino', 'comun', '/assets/temporadas/t5/bronce-banner.webp'),
  ('t5-foto-plata', 'avatar', '{"tipo":"rango","n":6,"sem":"2026-12-14","xp":1900}', 'T5 Paracas · Pelícano', 'comun', '/assets/temporadas/t5/plata-foto.webp'),
  ('t5-banner-plata', 'racha', '{"tipo":"rango","n":6,"sem":"2026-12-14","xp":1900}', 'T5 Paracas · Bahía de Paracas · Pelícano', 'comun', '/assets/temporadas/t5/plata-banner.webp'),
  ('t5-foto-esmeralda', 'avatar', '{"tipo":"rango","n":7,"sem":"2026-12-14","xp":4300}', 'T5 Paracas · Concha', 'raro', '/assets/temporadas/t5/esmeralda-foto.webp'),
  ('t5-banner-esmeralda', 'racha', '{"tipo":"rango","n":7,"sem":"2026-12-14","xp":4300}', 'T5 Paracas · Bahía de Paracas · Concha', 'raro', '/assets/temporadas/t5/esmeralda-banner.webp'),
  ('t5-foto-zafiro', 'avatar', '{"tipo":"rango","n":8,"sem":"2026-12-14","xp":7700}', 'T5 Paracas · Fardo funerario', 'raro', '/assets/temporadas/t5/zafiro-foto.webp'),
  ('t5-banner-zafiro', 'racha', '{"tipo":"rango","n":8,"sem":"2026-12-14","xp":7700}', 'T5 Paracas · Bahía de Paracas · Fardo funerario', 'raro', '/assets/temporadas/t5/zafiro-banner.webp'),
  ('t5-foto-amatista', 'avatar', '{"tipo":"rango","n":9,"sem":"2026-12-14","xp":14000}', 'T5 Paracas · Manto bordado', 'epico', '/assets/temporadas/t5/amatista-foto.webp'),
  ('t5-banner-amatista', 'racha', '{"tipo":"rango","n":9,"sem":"2026-12-14","xp":14000}', 'T5 Paracas · Bahía de Paracas · Manto bordado', 'epico', '/assets/temporadas/t5/amatista-banner.webp'),
  ('t5-foto-mitico', 'avatar', '{"tipo":"rango","n":10,"sem":"2026-12-14","xp":23000}', 'T5 Paracas · Ser Oculado', 'legendario', '/assets/temporadas/t5/mitico-foto.webp'),
  ('t5-banner-mitico', 'racha', '{"tipo":"rango","n":10,"sem":"2026-12-14","xp":23000}', 'T5 Paracas · Bahía de Paracas · Ser Oculado', 'legendario', '/assets/temporadas/t5/mitico-banner.webp'),
  ('t5-foto-leyenda', 'avatar', '{"tipo":"rango","n":11,"sem":"2026-12-14","xp":60000}', 'T5 Paracas · Candelabro', 'legendario', '/assets/temporadas/t5/leyenda-foto.webp'),
  ('t5-banner-leyenda', 'racha', '{"tipo":"rango","n":11,"sem":"2026-12-14","xp":60000}', 'T5 Paracas · Bahía de Paracas · Candelabro', 'legendario', '/assets/temporadas/t5/leyenda-banner.webp')
on conflict (id) do update set espacio = excluded.espacio, regla = excluded.regla, nom = excluded.nom, rareza = excluded.rareza, img = excluded.img;

-- Para revisar: select id, nom, regla from public.coleccion_item where id like 't5-%' order by id;
