-- =========================================================
-- Correo (Buzón): todo mensaje dura 30 días (decisión de Liseth, 2026-12-13)
-- Correr DESPUÉS de 202-buzon.sql. Se puede correr más de una vez.
-- - Antes: los mensajes personales no vencían nunca; los de «todos» y de clan, a los 30 días.
-- - Ahora: cada mensaje se ve hasta su fecha «vence» (si el panel puso días) o, si no tiene,
--   hasta 30 días después de enviado. Pasado eso desaparece y el premio sin reclamar se pierde.
--   (Los regalos, compras y premios de la web ya estaban en la cuenta: solo se va el mensaje.)
-- - buzon_mios ahora manda 'vence' para que el Correo muestre «Vence en X días».
-- =========================================================

create or replace function public.buzon_de(u uuid)
returns setof public.buzon_mensajes language sql stable security definer set search_path = '' as $$
  select m.* from public.buzon_mensajes m
   where coalesce(m.vence, m.creado + interval '30 days') > now()
     and (
       (m.destino = 'alumno' and m.usuario = u)
       or m.destino = 'todos'
       or (m.destino = 'clan' and m.clan = (select c.clan from public.clan_miembros c where c.usuario = u))
     )
     and not exists (select 1 from public.buzon_estado e where e.usuario = u and e.mensaje = m.id and e.borrado is not null)
   order by m.creado desc
   limit 100;
$$;
revoke all on function public.buzon_de(uuid) from public, anon, authenticated;

create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace,
      'vence', coalesce(m.vence, m.creado + interval '30 days'),
      'clase', split_part(coalesce(m.origen, ''), ':', 1),
      'premio', case when m.premio_tipo is not null then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'adjuntos', m.adjuntos,
      'leido', e.leido is not null, 'recogido', e.recogido is not null)
      order by m.creado desc), '[]'::jsonb)
    from public.buzon_de(auth.uid()) m
    left join public.buzon_estado e on e.usuario = auth.uid() and e.mensaje = m.id;
$$;
revoke all on function public.buzon_mios() from public, anon;
grant execute on function public.buzon_mios() to authenticated;
