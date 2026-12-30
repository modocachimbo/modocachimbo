-- =========================================================
-- Modo Cachimbo · Vincular teorías: permiso para ayudantes (opcional)
-- La administradora ya puede vincular sin correr esto. Sirve para que los ayudantes
-- con permiso «subir» también puedan, y para que el Historial diga «Teorías».
-- Supabase → SQL Editor → pegar todo → Run. Se puede correr más de una vez.
-- =========================================================
create or replace function public.guardar_ajuste(p_clave text, p_valor jsonb)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare per text; nom text;
begin
  per := case p_clave when 'perfil' then 'perfil' when 'frases' then 'frases'
                      when 'practica' then 'cursos' when 'ciclos' then 'ciclos' when 'vocabulario' then 'vocab'
                      when 'planes' then 'planes' when 'mantenimiento' then 'pausa'
                      when 'temas_fijos' then 'temasfijos' when 'musica' then 'musica'
                      else case when p_clave like 'teorias\_%' then 'subir' end end;
  nom := case p_clave when 'perfil' then 'Perfil del alumno' when 'frases' then 'Frases del día'
                      when 'practica' then 'Cursos' when 'ciclos' then 'Ciclos' when 'vocabulario' then 'Vocabulario'
                      when 'planes' then 'Planes y precios' when 'mantenimiento' then 'Mantenimiento'
                      when 'temas_fijos' then 'Temas fijos' when 'musica' then 'Música'
                      else case when p_clave like 'teorias\_%' then 'Teorías' else p_clave end end;
  if not (public.es_admin() or (per is not null and public.puede(per))) then raise exception 'no autorizado'; end if;
  if pg_column_size(p_valor) > 60000 then raise exception 'demasiado grande'; end if;
  insert into public.ajustes (clave, valor, actualizado) values (p_clave, p_valor, now())
  on conflict (clave) do update set valor = excluded.valor, actualizado = now();
  perform public.anotar(nom,
    case p_clave when 'practica' then 'Cambió los ajustes de la práctica'
                 when 'ciclos' then 'Cambió qué ciclos se ven o sus nombres'
                 when 'vocabulario' then 'Cambió en qué cursos sale Vocabulario o su candado'
                 else case when p_clave like 'teorias\_%' then 'Cambió qué temas muestran teoría' else 'Guardó cambios' end end,
    case when p_clave = 'vocabulario' then p_valor else '{}'::jsonb end);
end $$;
