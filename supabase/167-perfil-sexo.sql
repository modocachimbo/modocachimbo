-- =========================================================
-- Modo Cachimbo · Perfil: sexo (varón / mujer)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · Nueva columna perfiles.sexo: 'varon' o 'mujer' (vacío = aún no lo marcó).
--   · Se pide en Perfil y en la pantalla «Completa tus datos» del inicio
--     (obligatorio): sirve para personalizar textos y diseños.
-- =========================================================

alter table public.perfiles add column if not exists sexo text;
alter table public.perfiles drop constraint if exists perfiles_sexo_check;
alter table public.perfiles add constraint perfiles_sexo_check check (sexo is null or sexo in ('varon', 'mujer'));
