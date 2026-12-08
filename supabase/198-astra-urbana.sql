-- 198: skin «Astra Urbana» a la venta en Tienda → Skins por 50 diamantes.
insert into public.coleccion_item (id, espacio, regla, visible, recurso, nom, rareza, img, descr, precio) values
  ('buho-astra-urbano', 'buho', '{"tipo":"regalo"}', true, false, 'Astra Urbana', 'epico', 'assets/buho/astra-urbano.webp',
   'Astra con gorra, casaca rosa y audífonos. Lista para la calle.', 50)
on conflict (id) do update set
  espacio = excluded.espacio, regla = excluded.regla, visible = true, recurso = false,
  nom = excluded.nom, rareza = excluded.rareza, img = excluded.img, descr = excluded.descr, precio = excluded.precio;

select id, nom, precio from public.coleccion_item where id = 'buho-astra-urbano';
