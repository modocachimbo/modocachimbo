-- 197: Búho Verde, Rosa Antigua y Rosa Navidad para todas las cuentas que ya existen.
-- Mi colección ahora solo muestra los personajes y skins que tienes (los nuevos solo ven Nova y Astra).
insert into public.coleccion_mia (usuario, item, origen, mensaje)
select u.id, i.item, 'evento', 'Veterano de Modo Cachimbo'
from auth.users u cross join (values ('buho-nova-verde'), ('buho-rosa-antigua'), ('buho-rosa-navidad')) as i(item)
where u.created_at < now()
on conflict (usuario, item) do nothing;

update public.coleccion_item set visible = true where id in ('buho-nova-verde', 'buho-rosa-antigua', 'buho-rosa-navidad');

-- Revisión
select item, count(*) from public.coleccion_mia where item in ('buho-nova-verde', 'buho-rosa-antigua', 'buho-rosa-navidad') group by item;
