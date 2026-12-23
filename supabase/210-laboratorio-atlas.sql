-- =========================================================
-- Modo Cachimbo · Laboratorio: Atlas humano (gratis)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 97-laboratorio-rayos.sql.
--
-- El atlas ya abre sin esto. Sirve para que el Modo Reto del
-- atlas dé +2 de energía por acierto (máximo 10 al día).
-- =========================================================

insert into public.lab_sims (sim, precio, gratis) values ('atlas', 40, true)
on conflict (sim) do update set gratis = true;

select sim, precio, gratis from public.lab_sims where sim = 'atlas';
