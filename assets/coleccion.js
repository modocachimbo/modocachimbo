/* =========================================================
   Modo Cachimbo · Mi colección (lo que tienes y te pones)
   - CATALOGO: búhos, fotos de perfil, fondos, marcos, títulos y pines.
     Cada objeto dice cómo se consigue (regla):
       gratis · racha (mejor racha de N días) · grupo (influencers: mientras
       estés en el grupo, supabase/64-influencers.sql) · rango (cerrar una semana
       en ese rango) · top (ir en el puesto N del Top desde el martes; se
       queda si cierras la semana ahí, supabase/61-pines-corona-top3.sql) · evento / regalo (te lo
       entregan por SQL en coleccion_mia)
   - Lo que tienes puesto y lo que te regalaron vive en supabase/31-coleccion.sql.
     Si ese SQL aún no corrió, lo puesto se guarda solo en este equipo.
   - window.MCColeccion para coleccion.html y perfil.html:
       cargar() · alCambiar(fn) · items(espacio) · tiene(id) · puesto(espacio)
       poner(espacio, id) · tema(id) · marco(id) · titulo(id) · html(item)
   ========================================================= */
(function () {
  if (window.MCColeccion) return;
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/assets\/coleccion\.js(\?.*)?$/, '') : './';
  var D = BASE + 'assets/buho/disfraces/';

  // Rarezas: color del borde y nombre
  var RAREZA = {
    comun: { nom: 'Común', c: '169,159,200' },
    raro: { nom: 'Raro', c: '28,176,246' },
    epico: { nom: 'Épico', c: '206,130,255' },
    legendario: { nom: 'Legendario', c: '255,200,0' },
    evento: { nom: 'Evento', c: '255,75,75' }
  };
  // Premios por rango: n es un tope de XP en una semana (el mismo de supabase/31-coleccion.sql)
  // 0..4: los premios de antes (se quedan con su XP). 5..11: los rangos de ahora
  // (Bronce I, Plata I, Esmeralda I, Zafiro I, Amatista I, Mítico I, Leyenda I). Igual en supabase/96-rangos-premios.sql
  var RANGO_XP = [20, 1500, 4000, 8000, 12000, 20, 900, 2300, 4700, 9000, 16000, 50000];
  function rangoDe(n) { return window.MCRango ? MCRango.nombre(MCRango.nivel(RANGO_XP[n], '2026-11-09')) : ''; }   // RANGO_XP es la tabla de antes del 16-11
  var HALLOWEEN = 'Noche de Brujas 2026';  // en la cinta de la tarjeta sale «Halloween»

  // Espacios: dónde se pone cada cosa (pines: hasta 3 en tu vitrina)
  var ESPACIOS = [
    { id: 'buho', nom: 'Búho', uno: 'Búho' },
    { id: 'avatar', nom: 'Perfil', uno: 'Foto de perfil' },
    { id: 'escena', nom: 'Escenarios', uno: 'Escenario' },
    { id: 'racha', nom: 'Banners', uno: 'Banner' },
    { id: 'cuadro', nom: 'Racha', uno: 'Cuadro de racha' },
    { id: 'marco', nom: 'Marcos', uno: 'Marco' },
    { id: 'titulo', nom: 'Títulos', uno: 'Título' },
    { id: 'pines', nom: 'Pines', uno: 'Pin' }
  ];
  var DEFECTO = { buho: 'buho-clasico', avatar: 'avatar-foto', escena: 'escena-galaxia', racha: 'racha-galaxia', cuadro: 'cuadro-galaxia', marco: 'marco-ninguno', titulo: 'titulo-cachimbo', pines: [] };

  var CATALOGO = [
    // Búho: los disfraces de cada área ya acompañan en sus páginas, así que vienen con tu cuenta
    { id: 'buho-clasico', espacio: 'buho', nom: 'Nova', rareza: 'comun', regla: { tipo: 'gratis' }, desc: 'Nova, la mascota de Modo Cachimbo.' },
    { id: 'buho-antiguo', espacio: 'buho', nom: 'Antiguo', rareza: 'evento', regla: { tipo: 'evento', evento: 'los primeros días de Modo Cachimbo', cinta: 'Veterano' }, desc: 'El primer búho de Modo Cachimbo, el del logo. Solo lo tienen los veteranos.' },   // supabase/115: ya no viene con las cuentas nuevas
    // Amigos del Búho (pj = personaje animado por capas, assets/buho/astra-datos.js). Solo de regalo (panel → Regalos)
    { id: 'buho-rosa', espacio: 'buho', nom: 'Astra', rareza: 'epico', regla: { tipo: 'gratis' }, pj: 'astra', foto: 'astra', desc: 'La mejor amiga de Nova. Mirada brillante, plumas magenta y siempre lista para celebrar.' },
    // Aspectos de Nova animados por capas (assets/buho/nova-urbano-datos.js). De regalo (panel → Regalos)
    // tienda: se consigue en Tienda → Skins; si no lo tienes, no sale en Mi colección
    { id: 'buho-nova-urbano', espacio: 'buho', nom: 'Nova Urbano', rareza: 'epico', regla: { tipo: 'regalo' }, tienda: true, pj: 'nova-urbano', foto: 'nova-urbano', desc: 'Nova con su sudadera negra y lima, guantes y zapatillas. Listo para la calle y para el examen.' },
    { id: 'buho-astra-urbano', espacio: 'buho', nom: 'Astra Urbana', rareza: 'epico', regla: { tipo: 'regalo' }, tienda: true, pj: 'astra-urbano', foto: 'astra-urbano', desc: 'Astra con gorra, casaca rosa y audífonos. Lista para la calle.' },
    { id: 'buho-nova-verano', espacio: 'buho', nom: 'Nova Verano', rareza: 'epico', regla: { tipo: 'regalo' }, tienda: true, pj: 'nova-verano', foto: 'nova-verano', desc: 'Nova con camisa de flores, bermuda y lentes de sol. Listo para el verano.' },
    { id: 'buho-astra-verano', espacio: 'buho', nom: 'Astra Verano', rareza: 'epico', regla: { tipo: 'regalo' }, tienda: true, pj: 'astra-verano', foto: 'astra-verano', desc: 'Astra con camisa de flores, flor en el pelo y lentes de sol. Lista para el verano.' },
    { id: 'buho-nova-navideno', espacio: 'buho', nom: 'Nova Navideño', rareza: 'evento', regla: { tipo: 'regalo' }, pj: 'nova-navideno', foto: 'nova-navideno', desc: 'Gorro de Papá Noel, bufanda a rayas y chompa navideña. Regalo del evento de Navidad.' },
    { id: 'buho-nova-verde', espacio: 'buho', nom: 'Búho Verde', rareza: 'evento', regla: { tipo: 'evento', evento: 'los primeros días de Modo Cachimbo', cinta: 'Veterano' }, pj: 'nova-verde', foto: 'nova-verde', desc: 'El búho verde de siempre, el que acompañó a Modo Cachimbo desde el inicio.' },
    // Aspectos de Astra (assets/buho/astra-navidad-datos.js). De regalo (panel → Regalos)
    { id: 'buho-rosa-antigua', espacio: 'buho', nom: 'Rosa Antigua', rareza: 'evento', regla: { tipo: 'evento', evento: 'los primeros días de Modo Cachimbo', cinta: 'Veterano' }, pj: 'rosa', foto: 'rosa', desc: 'La Búha Rosa de antes, con su flor. Siempre saluda con alegría.' },
    { id: 'buho-astra-navidena', espacio: 'buho', nom: 'Astra Navideña', rareza: 'evento', regla: { tipo: 'regalo' }, pj: 'astra-navidena', foto: 'astra-navidena', desc: 'Gorro con pompón, capa roja, regalo en mano y botas de duende. Regalo del evento de Navidad.' },
    { id: 'buho-rosa-navidad', espacio: 'buho', nom: 'Rosa Navidad', rareza: 'evento', regla: { tipo: 'regalo' }, pj: 'rosa-navidad', foto: 'rosa-navidad', desc: 'Gorro de Papá Noel, bufanda y capa roja.' },
    { id: 'buho-birrete', espacio: 'buho', nom: 'Birrete de ingresante', rareza: 'legendario', regla: { tipo: 'regalo' }, desc: 'Para quien ya ingresó a la universidad. Te lo entregamos cuando nos cuentes que ingresaste.' },

    // Foto de perfil: la de tu tarjeta, tu perfil y los tops (el búho es la de siempre)
    { id: 'avatar-buho', espacio: 'avatar', nom: 'Búho', rareza: 'comun', regla: { tipo: 'gratis' }, av: 'clasico', desc: 'La cara del búho de Modo Cachimbo.' },
    { id: 'avatar-foto', espacio: 'avatar', nom: 'Mi foto', rareza: 'comun', regla: { tipo: 'gratis' }, desc: 'Tu foto de Google. Si no tienes, sale tu inicial.' },
    { id: 'avatar-al-juarismi', espacio: 'avatar', nom: 'Al-Juarismi', rareza: 'raro', regla: { tipo: 'gratis' }, av: 'matematica', area: 'Matemática' },
    { id: 'avatar-cervantes', espacio: 'avatar', nom: 'Cervantes', rareza: 'raro', regla: { tipo: 'gratis' }, av: 'comunicacion', area: 'Comunicación' },
    { id: 'avatar-einstein', espacio: 'avatar', nom: 'Einstein', rareza: 'raro', regla: { tipo: 'gratis' }, av: 'ciencia-tecnologia', area: 'Ciencia y Tecnología' },
    { id: 'avatar-inca', espacio: 'avatar', nom: 'Inca', rareza: 'epico', regla: { tipo: 'gratis' }, av: 'ciencias-sociales', area: 'Ciencias Sociales' },

    // Escenarios: donde se para el búho en el inicio, con su cielo y su piso (PISOS). Galaxia es el de siempre
    { id: 'escena-galaxia', espacio: 'escena', nom: 'Galaxia', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#5b34b8', '#241452', '#4a2a9a', '#1a0f40'], desc: 'La plataforma dorada de siempre bajo las estrellas.' },
    { id: 'escena-nube', espacio: 'escena', nom: 'Nube', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#1CB0F6', '#1588d0', '#1488c9', '#0f6fa6'], desc: 'El búho flota sobre una nube.' },
    { id: 'escena-cesped', espacio: 'escena', nom: 'Césped', rareza: 'raro', regla: { tipo: 'racha', n: 7 }, tema: ['#14C46A', '#0e9a8a', '#12a96a', '#08705a'], desc: 'Una isla de pasto con flores.' },
    { id: 'escena-luna', espacio: 'escena', nom: 'Luna', rareza: 'epico', regla: { tipo: 'rango', n: 2 }, tema: ['#4a3bc4', '#1b1458', '#3d30a8', '#130e40'], desc: 'Una roca lunar en plena noche.' },
    { id: 'escena-volcan', espacio: 'escena', nom: 'Volcán', rareza: 'epico', regla: { tipo: 'racha', n: 30 }, tema: ['#FF7A1A', '#c2271a', '#e05a12', '#8a1a0e'], desc: 'Roca con grietas de lava.' },
    { id: 'escena-hielo', espacio: 'escena', nom: 'Hielo', rareza: 'legendario', regla: { tipo: 'racha', n: 100 }, tema: ['#7b3cff', '#1d9b8a', '#6a35d8', '#3b1d86'], desc: 'Un bloque de hielo bajo la aurora.' },
    // Con imagen (img): es todo el fondo, cielo y piso; el búho se para en su tarima
    { id: 'escena-playa', espacio: 'escena', nom: 'Playa', rareza: 'epico', regla: { tipo: 'regalo' }, tienda: true, tema: ['#2FA8F0', '#0E7FC4', '#F2C27A', '#0B5E97'], img: BASE + 'assets/escenas/playa.webp', desc: 'Una tarima con luces frente al mar, con palmeras y tabla de surf.' },
    { id: 'escena-calabaza', espacio: 'escena', nom: 'Calabazas', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, tema: ['#FF8A00', '#5b1f8a', '#d9700a', '#3b145c'], desc: 'Tierra de Halloween con calabazas.' },

    // Fondos de perfil: tu tarjeta de arriba, rectangular (Galaxia es el de siempre)
    { id: 'racha-galaxia', espacio: 'racha', nom: 'Galaxia', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#5b34b8', '#241452', '#4a2a9a', '#1a0f40'], desc: 'El morado de siempre del inicio.' },
    { id: 'racha-cielo', espacio: 'racha', nom: 'Cielo', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#1CB0F6', '#1588d0', '#1488c9', '#0f6fa6'], desc: 'Celeste como el cielo.' },
    { id: 'racha-menta', espacio: 'racha', nom: 'Menta', rareza: 'raro', regla: { tipo: 'racha', n: 7 }, tema: ['#14C46A', '#0e9a8a', '#12a96a', '#08705a'] },
    { id: 'racha-noche', espacio: 'racha', nom: 'Noche', rareza: 'epico', regla: { tipo: 'rango', n: 2 }, tema: ['#4a3bc4', '#1b1458', '#3d30a8', '#130e40'] },
    { id: 'racha-volcan', espacio: 'racha', nom: 'Volcán', rareza: 'epico', regla: { tipo: 'racha', n: 30 }, tema: ['#FF7A1A', '#c2271a', '#e05a12', '#8a1a0e'] },
    { id: 'racha-aurora', espacio: 'racha', nom: 'Aurora', rareza: 'legendario', regla: { tipo: 'racha', n: 100 }, tema: ['#7b3cff', '#1d9b8a', '#6a35d8', '#3b1d86'] },
    { id: 'racha-calabaza', espacio: 'racha', nom: 'Calabaza', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, tema: ['#FF8A00', '#5b1f8a', '#d9700a', '#3b145c'] },

    // Cuadro de racha (en tu perfil): su color y el de su fuego
    { id: 'cuadro-galaxia', espacio: 'cuadro', nom: 'Galaxia', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#5b34b8', '#241452', '#4a2a9a', '#1a0f40'], llama: ['#FF9600', '#FFD84D'], desc: 'El morado de siempre con su fuego naranja.' },
    { id: 'cuadro-cielo', espacio: 'cuadro', nom: 'Cielo', rareza: 'comun', regla: { tipo: 'gratis' }, tema: ['#1CB0F6', '#1588d0', '#1488c9', '#0f6fa6'], llama: ['#FF9600', '#FFD84D'], desc: 'Celeste con fuego naranja.' },
    { id: 'cuadro-menta', espacio: 'cuadro', nom: 'Menta', rareza: 'raro', regla: { tipo: 'racha', n: 7 }, tema: ['#14C46A', '#0e9a8a', '#12a96a', '#08705a'], llama: ['#FFC800', '#FFF3B0'], desc: 'Verde con un fuego dorado.' },
    { id: 'cuadro-hielo', espacio: 'cuadro', nom: 'Fuego azul', rareza: 'epico', regla: { tipo: 'racha', n: 30 }, tema: ['#1d3f8f', '#0b1a45', '#2a56b8', '#08123a'], llama: ['#3DB8FF', '#D6F4FF'], desc: 'El fuego más caliente es el azul.' },
    { id: 'cuadro-volcan', espacio: 'cuadro', nom: 'Volcán', rareza: 'epico', regla: { tipo: 'rango', n: 2 }, tema: ['#FF7A1A', '#c2271a', '#e05a12', '#8a1a0e'], llama: ['#FFE14D', '#FFFBE0'], desc: 'Lava con un fuego amarillo.' },
    { id: 'cuadro-aurora', espacio: 'cuadro', nom: 'Aurora', rareza: 'legendario', regla: { tipo: 'racha', n: 100 }, tema: ['#7b3cff', '#1d9b8a', '#6a35d8', '#3b1d86'], llama: ['#E27BFF', '#FFE0FF'], desc: 'Aurora con un fuego mágico.' },
    { id: 'cuadro-calabaza', espacio: 'cuadro', nom: 'Calabaza', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, tema: ['#FF8A00', '#5b1f8a', '#d9700a', '#3b145c'], llama: ['#7CFF4D', '#E6FFB3'], desc: 'Halloween con fuego de bruja.' },

    // Marcos de la foto
    { id: 'marco-ninguno', espacio: 'marco', nom: 'Sin marco', rareza: 'comun', regla: { tipo: 'gratis' }, marco: 'none' },
    { id: 'marco-lima', espacio: 'marco', nom: 'Lima', rareza: 'comun', regla: { tipo: 'gratis' }, marco: 'linear-gradient(135deg,#E4FF3A,#8fa300)' },
    { id: 'marco-hielo', espacio: 'marco', nom: 'Hielo', rareza: 'raro', regla: { tipo: 'racha', n: 7 }, marco: 'conic-gradient(from 200deg,#BDEBFF,#1CB0F6,#7DD3FC,#ffffff,#BDEBFF)' },
    { id: 'marco-fuego', espacio: 'marco', nom: 'Fuego', rareza: 'epico', regla: { tipo: 'racha', n: 30 }, marco: 'conic-gradient(from 210deg,#FFC800,#FF9600,#FF4B4B,#FFC800)' },
    { id: 'marco-oro', espacio: 'marco', nom: 'Rubí', rareza: 'epico', regla: { tipo: 'rango', n: 3 }, marco: 'conic-gradient(from 200deg,#FF8A9C,#FF2D4A,#A3061E,#FF8A9C)' },
    { id: 'marco-leyenda', espacio: 'marco', nom: 'Leyenda', rareza: 'legendario', regla: { tipo: 'rango', n: 4 }, marco: 'conic-gradient(from 200deg,#FFF0A0,#F5B400,#B05A00,#FFE27A,#FFF0A0)' },
    { id: 'marco-calabaza', espacio: 'marco', nom: 'Calabaza', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, marco: 'conic-gradient(from 200deg,#FF9600,#7b2fbf,#FF9600,#2a0f3d,#FF9600)' },

    // Títulos bajo tu nombre. Para uno con diseño agrega svg: 'nombre' y sube
    // assets/titulos/nombre.svg (con o sin fondo, puede ir animado; el texto en trazos)
    { id: 'titulo-cachimbo', espacio: 'titulo', nom: 'Cachimbo en camino', rareza: 'comun', regla: { tipo: 'gratis' } },
    { id: 'titulo-constante', espacio: 'titulo', nom: 'Constante', rareza: 'raro', regla: { tipo: 'racha', n: 7 } },
    { id: 'titulo-gemas', espacio: 'titulo', nom: 'Cazador de gemas', rareza: 'epico', regla: { tipo: 'rango', n: 2 } },
    { id: 'titulo-imparable', espacio: 'titulo', nom: 'Imparable', rareza: 'epico', regla: { tipo: 'racha', n: 30 } },
    { id: 'titulo-centenario', espacio: 'titulo', nom: 'Centenario', rareza: 'legendario', regla: { tipo: 'racha', n: 100 } },
    { id: 'titulo-leyenda', espacio: 'titulo', nom: 'Leyenda cachimba', rareza: 'legendario', regla: { tipo: 'rango', n: 4 } },
    { id: 'titulo-brujas', espacio: 'titulo', nom: 'Sobreviviente de Halloween', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN } },

    // Pines de eventos (hasta 3 en tu vitrina)
    { id: 'pin-superviviente', espacio: 'pines', nom: 'Superviviente', rareza: 'legendario', regla: { tipo: 'evento', evento: HALLOWEEN }, pin: ['👑', '#3a2a04', '#FFC800'] },
    { id: 'pin-calabaza', espacio: 'pines', nom: 'Calabaza', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, pin: ['🎃', '#2c1240', '#FF9600'] },
    { id: 'pin-murcielago', espacio: 'pines', nom: 'Murciélago', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, pin: ['🦇', '#2a1650', '#CE82FF'] },
    { id: 'pin-fantasma', espacio: 'pines', nom: 'Fantasma', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, pin: ['👻', '#14213f', '#A99FC8'] },
    { id: 'pin-telarana', espacio: 'pines', nom: 'Telaraña', rareza: 'evento', regla: { tipo: 'evento', evento: HALLOWEEN }, pin: ['🕸️', '#1d1a2e', '#6F6690'] },

    // Top global: premios del Top de la semana (XP). Se quedan para siempre a quien cierra la semana
    // (domingo) en ese puesto. Cada semana el premio es de una familia (supabase/108-premios-top-semana.sql):
    // hasta el 22-11-2026 el hexágono; luego corona, medalla y escudo, una semana cada una; después al azar
    { id: 'pin-corona-oro', espacio: 'pines', nom: 'Top global · 1.º', rareza: 'legendario', regla: { tipo: 'top', n: 1 }, img: BASE + 'assets/pines/top-hex-oro.webp', suelto: true, pin: ['', '#2a1d05', '#FFC800'], desc: 'Para el 1.º del Top de la semana.' },
    { id: 'pin-corona-plata', espacio: 'pines', nom: 'Top global · 2.º', rareza: 'epico', regla: { tipo: 'top', n: 2 }, img: BASE + 'assets/pines/top-hex-plata.webp', suelto: true, pin: ['', '#1b2130', '#C9D1DC'], desc: 'Para el 2.º del Top de la semana.' },
    { id: 'pin-corona-bronce', espacio: 'pines', nom: 'Top global · 3.º', rareza: 'raro', regla: { tipo: 'top', n: 3 }, img: BASE + 'assets/pines/top-hex-bronce.webp', suelto: true, pin: ['', '#26150a', '#E0995E'], desc: 'Para el 3.º del Top de la semana.' },
    { id: 'pin-corona-cachimbo-oro', espacio: 'pines', nom: 'Corona Cachimbo · 1.º', rareza: 'legendario', regla: { tipo: 'top', n: 1, fam: 'corona' }, img: BASE + 'assets/pines/top-corona-oro.webp', suelto: true, pin: ['', '#2a1d05', '#FFC800'], desc: 'Para el 1.º del Top de la semana.' },
    { id: 'pin-corona-cachimbo-plata', espacio: 'pines', nom: 'Corona Cachimbo · 2.º', rareza: 'epico', regla: { tipo: 'top', n: 2, fam: 'corona' }, img: BASE + 'assets/pines/top-corona-plata.webp', suelto: true, pin: ['', '#1b2130', '#C9D1DC'], desc: 'Para el 2.º del Top de la semana.' },
    { id: 'pin-corona-cachimbo-bronce', espacio: 'pines', nom: 'Corona Cachimbo · 3.º', rareza: 'raro', regla: { tipo: 'top', n: 3, fam: 'corona' }, img: BASE + 'assets/pines/top-corona-bronce.webp', suelto: true, pin: ['', '#26150a', '#E0995E'], desc: 'Para el 3.º del Top de la semana.' },
    { id: 'pin-corona-medalla-oro', espacio: 'pines', nom: 'Medalla del Top · 1.º', rareza: 'legendario', regla: { tipo: 'top', n: 1, fam: 'medalla' }, img: BASE + 'assets/pines/top-medalla-oro.webp', suelto: true, pin: ['', '#2a1d05', '#FFC800'], desc: 'Para el 1.º del Top de la semana.' },
    { id: 'pin-corona-medalla-plata', espacio: 'pines', nom: 'Medalla del Top · 2.º', rareza: 'epico', regla: { tipo: 'top', n: 2, fam: 'medalla' }, img: BASE + 'assets/pines/top-medalla-plata.webp', suelto: true, pin: ['', '#1b2130', '#C9D1DC'], desc: 'Para el 2.º del Top de la semana.' },
    { id: 'pin-corona-medalla-bronce', espacio: 'pines', nom: 'Medalla del Top · 3.º', rareza: 'raro', regla: { tipo: 'top', n: 3, fam: 'medalla' }, img: BASE + 'assets/pines/top-medalla-bronce.webp', suelto: true, pin: ['', '#26150a', '#E0995E'], desc: 'Para el 3.º del Top de la semana.' },
    { id: 'pin-corona-escudo-oro', espacio: 'pines', nom: 'Escudo del Top · 1.º', rareza: 'legendario', regla: { tipo: 'top', n: 1, fam: 'escudo' }, img: BASE + 'assets/pines/top-escudo-oro.webp', suelto: true, pin: ['', '#2a1d05', '#FFC800'], desc: 'Para el 1.º del Top de la semana.' },
    { id: 'pin-corona-escudo-plata', espacio: 'pines', nom: 'Escudo del Top · 2.º', rareza: 'epico', regla: { tipo: 'top', n: 2, fam: 'escudo' }, img: BASE + 'assets/pines/top-escudo-plata.webp', suelto: true, pin: ['', '#1b2130', '#C9D1DC'], desc: 'Para el 2.º del Top de la semana.' },
    { id: 'pin-corona-escudo-bronce', espacio: 'pines', nom: 'Escudo del Top · 3.º', rareza: 'raro', regla: { tipo: 'top', n: 3, fam: 'escudo' }, img: BASE + 'assets/pines/top-escudo-bronce.webp', suelto: true, pin: ['', '#26150a', '#E0995E'], desc: 'Para el 3.º del Top de la semana.' },
    // La V de verificado: solo para influencers (supabase/67-verificado-influencers.sql)
    { id: 'pin-verificado', espacio: 'pines', nom: 'Verificado', rareza: 'legendario', regla: { tipo: 'grupo', g: 'influencer' }, img: BASE + 'assets/pines/verificado-v2.webp', suelto: true, pin: ['', '#1a2206', '#E4FF3A'], desc: 'La V de verificado de Modo Cachimbo.' }
  ];
  // Temporadas de premios por rango: una por semana. Si en esa semana llegas a un rango, ganas su
  // foto de perfil, su banner y su marco de esa temporada (regla rango con sem = lunes de esa semana).
  // Imágenes: assets/temporadas/<t>/<rango>-foto|banner|marco.webp (el marco es un dibujo con alas o corona
  // que va por encima de la foto: mo). El banner pinta el nombre del rango con su color (rg).
  // Lo mismo en supabase/109-temporadas-rango.sql (para cada temporada nueva: sumarla aquí y en el SQL).
  var TEMPORADAS = [
    { t: 't1', nom: 'T1 Nazca', sem: '2026-11-16', fig: [['la', 'Lagartija'], ['la', 'Araña'], ['el', 'Árbol'], ['la', 'Ballena'], ['el', 'Mono'], ['el', 'Cóndor'], ['el', 'Colibrí']] },
    // piezas: qué da la temporada (sin piezas: foto, banner y marco). bn: nombre del banner (sin bn: «Líneas de …»)
    { t: 't2', nom: 'T2 Machu Picchu', sem: '2026-11-23', piezas: ['foto', 'banner'], bn: 'Cielo inca',
      fig: [['la', 'Llama'], ['el', 'Quipu'], ['los', 'Andenes'], ['la', 'Chakana'], ['el', 'Tumi de oro'], ['el', 'Intihuatana'], ['', 'Machu Picchu']] },
    { t: 't3', nom: 'T3 Caral', sem: '2026-11-30', piezas: ['foto', 'banner'], bn: 'Valle de Supe',
      fig: [['la', 'Anchoveta'], ['la', 'Shicra'], ['el', 'Algodón'], ['la', 'Flauta de hueso'], ['el', 'Fuego sagrado'], ['la', 'Plaza circular'], ['la', 'Pirámide Mayor']] },
    { t: 't4', nom: 'T4 Chavín', sem: '2026-12-07', piezas: ['foto', 'banner'], bn: 'Templo de Chavín',
      fig: [['el', 'Pututo'], ['la', 'Serpiente'], ['el', 'San Pedro'], ['el', 'Halcón'], ['la', 'Cabeza clava'], ['el', 'Felino'], ['el', 'Lanzón']] },
    { t: 't5', nom: 'T5 Paracas', sem: '2026-12-14', piezas: ['foto', 'banner'], bn: 'Bahía de Paracas',
      fig: [['el', 'Lobo marino'], ['el', 'Pelícano'], ['la', 'Concha'], ['el', 'Fardo funerario'], ['el', 'Manto bordado'], ['el', 'Ser Oculado'], ['el', 'Candelabro']] }
  ];
  // rango, nombre, n de RANGO_XP, XP de la semana para llegar (tabla desde el 16-11-2026, assets/rango.js), rareza, colores (texto, fondo, borde, brillo)
  var TRANGOS = [
    ['bronce', 'Bronce', 5, 20, 'comun', '#E8A878', '#3a1e0e', '#9A5A30', '#FFD9B8'],
    ['plata', 'Plata', 6, 1900, 'comun', '#D6DEEA', '#262c3a', '#8A96AA', '#FFFFFF'],
    ['esmeralda', 'Esmeralda', 7, 4300, 'raro', '#5FF59A', '#06361a', '#0FA845', '#C9FFDD'],
    ['zafiro', 'Zafiro', 8, 7700, 'raro', '#5FDAFF', '#06304a', '#1A6CC0', '#D6F6FF'],
    ['amatista', 'Amatista', 9, 14000, 'epico', '#D79BFF', '#2a1050', '#8A36E0', '#F1DDFF'],
    ['mitico', 'Mítico', 10, 23000, 'legendario', '#FF7AD9', '#3e0a34', '#C0399E', '#FFD6F3'],
    ['leyenda', 'Leyenda', 11, 60000, 'legendario', '#FFC800', '#3e2400', '#D08A00', '#FFF3B0']
  ];
  var MES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];
  function semanaTxt(sem) {
    var a = new Date(sem + 'T12:00:00'), b = new Date(a); b.setDate(b.getDate() + 6);
    return 'del ' + a.getDate() + (a.getMonth() === b.getMonth() ? '' : ' de ' + MES_L[a.getMonth()]) + ' al ' + b.getDate() + ' de ' + MES_L[b.getMonth()];
  }
  TEMPORADAS.forEach(function (T) {
    var dir = BASE + 'assets/temporadas/' + T.t + '/';
    TRANGOS.forEach(function (r, k) {
      var f = T.fig[k], regla = { tipo: 'rango', n: r[2], sem: T.sem, xp: r[3] }, base = { rareza: r[4], regla: regla, temporada: T.nom };
      var d = 'Temporada ' + T.nom + ': llega a ' + r[1] + ' en la semana ' + semanaTxt(T.sem) + '.';
      var pz = T.piezas || ['foto', 'banner', 'marco'];
      if (pz.indexOf('foto') >= 0) CATALOGO.push(Object.assign({ id: T.t + '-foto-' + r[0], espacio: 'avatar', nom: T.nom + ' · ' + f[1], img: dir + r[0] + '-foto.webp', desc: d }, base));
      if (pz.indexOf('banner') >= 0) CATALOGO.push(Object.assign({ id: T.t + '-banner-' + r[0], espacio: 'racha', nom: T.nom + ' · ' + (T.bn ? T.bn + ' · ' + f[1] : 'Líneas ' + (f[0] === 'el' ? 'del ' : 'de la ') + f[1]), img: dir + r[0] + '-banner.webp', tema: [r[5], r[7], r[7], r[6]], rg: r[5], desc: d }, base));
      if (pz.indexOf('marco') >= 0) CATALOGO.push(Object.assign({ id: T.t + '-marco-' + r[0], espacio: 'marco', nom: T.nom + ' · Marco ' + r[1], marco: 'linear-gradient(135deg,' + r[8] + ',' + r[5] + ' 45%,' + r[7] + ')', mo: dir + r[0] + '-marco.webp', desc: d }, base));
    });
  });
  // El lunes de esta semana (hora de Lima), como en xp_semana.semana
  function lunesHoy() {
    var d = new Date(Date.now() - 5 * 3600000), w = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - w);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }
  var PUESTO_TXT = { 1: '1.er', 2: '2.º', 3: '3.er' };
  // Tu foto (o inicial) para dibujar «Mi foto»; la pone la página con fijarFoto
  var miFoto = { src: '', letra: '', nombre: '' };
  // Piso de cada fondo: la superficie donde se para el búho en el escenario del inicio.
  // Va con el fondo (viewBox 300×70, se estira al ancho del piso).
  var S = '<svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">';
  var PISOS = {
    'escena-galaxia': S + '<path d="M27 2h246l25 33-25 33H27L2 35z" fill="#FFC800"/><path d="M31 7h238l21 28-21 28H31L10 35z" fill="url(#mcp-g)"/>' +
      '<defs><linearGradient id="mcp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3fd0"/><stop offset="1" stop-color="#25145a"/></linearGradient></defs>' +
      '<ellipse cx="150" cy="26" rx="95" ry="16" fill="rgba(255,220,150,.3)"/></svg>',
    'escena-nube': S + '<g fill="#cfe9fb"><ellipse cx="150" cy="44" rx="146" ry="22"/></g>' +
      '<g fill="#fff"><ellipse cx="150" cy="32" rx="140" ry="20"/><circle cx="52" cy="24" r="22"/><circle cx="98" cy="14" r="24"/><circle cx="150" cy="12" r="26"/><circle cx="204" cy="15" r="24"/><circle cx="250" cy="25" r="21"/></g>' +
      '<ellipse cx="150" cy="22" rx="90" ry="7" fill="#eaf6ff"/></svg>',
    'escena-cesped': S + '<path d="M10 28 Q150 60 290 28 L270 58 Q150 74 30 58z" fill="#7a4a24"/><path d="M30 50 Q150 66 270 50" stroke="#5c3518" stroke-width="5" fill="none"/>' +
      '<ellipse cx="150" cy="26" rx="142" ry="20" fill="#3fb24a"/><ellipse cx="150" cy="22" rx="128" ry="14" fill="#5fd35a"/>' +
      '<g fill="#3fb24a"><path d="M40 14l4-10 3 10z"/><path d="M70 9l3-8 3 8z"/><path d="M226 9l3-8 3 8z"/><path d="M256 14l4-10 3 10z"/></g>' +
      '<g fill="#fff"><circle cx="64" cy="26" r="3"/><circle cx="236" cy="27" r="3"/></g><g fill="#FFC800"><circle cx="64" cy="26" r="1.3"/><circle cx="236" cy="27" r="1.3"/></g></svg>',
    'escena-luna': S + '<path d="M8 30 Q150 70 292 30 L278 52 Q150 76 22 52z" fill="#3b3f63"/>' +
      '<ellipse cx="150" cy="28" rx="142" ry="20" fill="#9aa3c7"/><ellipse cx="150" cy="24" rx="126" ry="13" fill="#c3c9e6"/>' +
      '<g fill="#8a92b8"><ellipse cx="80" cy="26" rx="14" ry="5"/><ellipse cx="214" cy="22" rx="10" ry="4"/><ellipse cx="250" cy="31" rx="7" ry="3"/><ellipse cx="46" cy="32" rx="6" ry="2.5"/></g></svg>',
    'escena-volcan': S + '<path d="M8 30 Q150 70 292 30 L276 56 Q150 78 24 56z" fill="#1d0f0c"/>' +
      '<ellipse cx="150" cy="28" rx="143" ry="21" fill="#FF6a10" opacity=".55"/><ellipse cx="150" cy="27" rx="138" ry="18" fill="#3a1c14"/><ellipse cx="150" cy="24" rx="120" ry="12" fill="#4d2618"/>' +
      '<g stroke="#FF9a1f" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M60 26l18 4 14-6 16 5"/><path d="M190 22l16 6 14-3 22 6"/><path d="M130 33l14-4 12 5"/><path d="M60 50l10 6M230 50l-8 7M150 58v8"/></g></svg>',
    'escena-hielo': S + '<path d="M30 6h240l26 26-26 30H30L4 32z" fill="#bff3ff"/><path d="M34 11h232l20 21-20 24H34L14 32z" fill="url(#mcp-h)"/>' +
      '<defs><linearGradient id="mcp-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9fdff"/><stop offset="1" stop-color="#5ec4e0"/></linearGradient></defs>' +
      '<g fill="#fff" opacity=".8"><path d="M60 14h40l-22 10z"/><path d="M180 14h30l-14 8z"/></g><path d="M34 56l232 0" stroke="#3aa0c4" stroke-width="3"/></svg>',
    'escena-calabaza': S + '<path d="M8 30 Q150 70 292 30 L276 56 Q150 76 24 56z" fill="#2a1240"/>' +
      '<ellipse cx="150" cy="27" rx="142" ry="20" fill="#4b2a14"/><ellipse cx="150" cy="24" rx="126" ry="13" fill="#6b3d1c"/>' +
      '<g><ellipse cx="40" cy="22" rx="16" ry="12" fill="#FF8A00"/><ellipse cx="40" cy="22" rx="6" ry="12" fill="#ffa53a"/><path d="M40 10l2-7" stroke="#3f8a1e" stroke-width="3"/>' +
      '<ellipse cx="262" cy="24" rx="13" ry="10" fill="#FF8A00"/><ellipse cx="262" cy="24" rx="5" ry="10" fill="#ffa53a"/><path d="M262 14l2-6" stroke="#3f8a1e" stroke-width="3"/></g></svg>'
  };
  // Por ahora salen solo estos (los pines, todos). Los demás quedan guardados para más adelante:
  // si alguien llevaba uno de ellos, vuelve a lo de siempre.
  var VISIBLES = ['buho-clasico', 'buho-antiguo', 'buho-rosa', 'buho-nova-urbano', 'buho-astra-urbano', 'buho-nova-verano', 'buho-astra-verano', 'buho-nova-navideno', 'buho-astra-navidena', 'buho-nova-verde', 'buho-rosa-antigua', 'buho-rosa-navidad', 'avatar-buho', 'avatar-foto', 'escena-galaxia', 'escena-nube', 'escena-playa',
    'racha-galaxia', 'racha-cielo', 'cuadro-galaxia', 'cuadro-cielo', 'marco-ninguno', 'marco-lima', 'titulo-cachimbo', 'titulo-constante'];
  // Guerra de clanes: emblemas de cada temporada (supabase/134-guerra-clanes.sql). Solo hasta la temporada en curso.
  (function () {
    var t0 = Date.UTC(2026, 10, 23), hoy = Date.now() - 5 * 3600e3, tn = Math.max(1, Math.min(12, Math.floor((hoy - t0) / 864e5 / 28) + 1));
    for (var t = 1; t <= tn; t++) {
      CATALOGO.push({ id: 'pin-guerra-t' + t, espacio: 'pines', nom: 'Guerrero T' + t, rareza: 'evento', regla: { tipo: 'evento', evento: 'la Guerra de clanes T' + t }, pin: ['⚔️', '#2a1650', '#C6E000'], desc: 'Jugaste la Guerra de clanes de la Temporada ' + t + '.' });
      CATALOGO.push({ id: 'pin-guerra-campeon-t' + t, espacio: 'pines', nom: 'Campeón T' + t, rareza: 'legendario', regla: { tipo: 'evento', evento: 'la Guerra de clanes T' + t, cinta: 'Campeón' }, pin: ['🏆', '#3a2a04', '#FFC800'], desc: 'Tu clan ganó la Guerra de clanes de la Temporada ' + t + '.' });
    }
  })();
  CATALOGO = CATALOGO.filter(function (x) { return x.espacio === 'pines' || x.temporada || VISIBLES.indexOf(x.id) >= 0; });
  var POR_ID = {};
  CATALOGO.forEach(function (x) { POR_ID[x.id] = x; });

  // Recursos: lo que se sube desde el panel (supabase/40-recursos.sql y 41-recursos-coleccion.sql):
  // fondos, fotos de perfil, pines, marcos, cuadros de racha y títulos.
  // Se suman al catálogo al llegar; se recuerdan en este equipo para no esperar la próxima vez.
  var CLAVE_REC = 'mc_recursos3';   // 2: también trae lo de la web eliminado (66); 3: pin PRO nuevo (todos lo piden de nuevo)
  try { localStorage.removeItem('mc_recursos2'); localStorage.removeItem('mc_recursos2_t'); } catch (e) {}
  var IMG_REC = /^https:\/\/[a-z0-9.-]+\/storage\/v1\/object\/public\/recursos\/[A-Za-z0-9\/_.-]+$/;
  function colores(l, n) { return Array.isArray(l) && l.length === n && l.every(function (c) { return /^#[0-9a-fA-F]{6}$/.test(c); }); }
  function recurso(r) {
    if (!r || POR_ID[r.id] || !/^rec-/.test(r.id || '')) return null;
    var img = IMG_REC.test(r.img || '') ? r.img : '', e = r.espacio;
    var x = { id: r.id, espacio: e, nom: r.nom || 'Recurso', rareza: RAREZA[r.rareza] ? r.rareza : 'comun', regla: r.regla || { tipo: 'gratis' }, recurso: true };
    if (r.descr) x.desc = r.descr;
    if (e === 'racha') { if (!img || !colores(r.tema, 4)) return null; x.tema = r.tema; x.img = img; }
    else if (e === 'avatar') { if (!img) return null; x.img = img; }
    else if (e === 'pines') { if (!img || !colores(r.tema, 4)) return null; x.img = img; x.pin = ['', r.tema[3], r.tema[0]]; if (/-suelto\.[a-z]+$/.test(img)) x.suelto = true; }
    else if (e === 'marco') {
      if (img) x.marco = 'url(' + img + ') center/cover';
      else if (colores(r.tema, 3)) x.marco = 'conic-gradient(from 200deg,' + r.tema[0] + ',' + r.tema[1] + ',' + r.tema[2] + ',' + r.tema[0] + ')';
      else return null;
    }
    else if (e === 'cuadro') { if (!colores(r.tema, 4) || !colores(r.llama, 2)) return null; x.tema = r.tema; x.llama = r.llama; }
    // Escenario subido desde el panel: la imagen es todo el fondo (cielo y piso); el búho se para abajo al centro
    else if (e === 'escena') { if (!img || !colores(r.tema, 4)) return null; x.tema = r.tema; x.img = img; }
    else if (e !== 'titulo') return null;
    return x;
  }
  // Lo que viene con la web, tal cual (el panel lo muestra aunque se haya eliminado)
  var FIJOS = CATALOGO.slice(), OCULTOS = [];
  // Rearma el catálogo: lo de la web menos lo eliminado desde el panel
  // (supabase/66-eliminar-de-la-web.sql) y luego los recursos visibles
  function sumarRecursos(lista) {
    lista = lista || [];
    OCULTOS = lista.filter(function (r) { return r.recurso === false && r.visible === false; }).map(function (r) { return r.id; });
    CATALOGO.length = 0;
    Object.keys(POR_ID).forEach(function (k) { delete POR_ID[k]; });
    FIJOS.forEach(function (x) { if (OCULTOS.indexOf(x.id) < 0) { CATALOGO.push(x); POR_ID[x.id] = x; } });
    lista.forEach(function (r) {
      if (r.recurso === false || r.visible === false) return;
      var x = recurso(r);
      if (x) { CATALOGO.push(x); POR_ID[x.id] = x; }
    });
  }
  sumarRecursos(leer(CLAVE_REC));
  // Menos tráfico: el catálogo de recursos se vuelve a pedir como mucho cada hora
  // (así un cambio de imagen desde el panel llega a todos en menos de 1 h)
  var pedidoRec = null;
  function cargarRecursos() {
    if (pedidoRec || !window.MCAuth) return pedidoRec;
    if (leer(CLAVE_REC) && Date.now() - (+leer(CLAVE_REC + '_t') || 0) < 3600000) return (pedidoRec = Promise.resolve());
    pedidoRec = MCAuth.listo.then(function (c) {
      return c.from('coleccion_item').select('id,espacio,regla,nom,rareza,img,tema,llama,descr,recurso,visible').or('and(recurso.eq.true,visible.eq.true),visible.eq.false').order('creado').then(function (r) {
        if (r.error) return; // todavía no se corrió supabase/40-recursos.sql
        var antes = JSON.stringify(leer(CLAVE_REC) || []), ahora = JSON.stringify(r.data || []);
        guardar(CLAVE_REC, r.data || []); guardar(CLAVE_REC + '_t', Date.now());
        if (antes !== ahora) { sumarRecursos(r.data); avisar(); }
      });
    }).catch(function () {});
    return pedidoRec;
  }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function leer(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var CLAVE = 'mc_coleccion', CLAVE_T = 'mc_coleccion_t2';   // _t: cuándo se pidió cada cosa { u, col, rgo }

  // Estado: lo que tienes (mias), lo que llevas (puesto) y los datos para las reglas
  var E = { mias: {}, puesto: mezclar(null), mejorRacha: 0, maxXp: 0, xpSem: {}, xpAhora: 0, tops: {}, grupos: [], sql: false, listo: false, rachaOk: false };
  var cache = leer(CLAVE);
  if (cache) { E.mias = cache.mias || {}; E.puesto = mezclar(cache.puesto); E.mejorRacha = cache.mejorRacha || 0; E.maxXp = +cache.maxXp || 0; E.xpSem = cache.xpSem || {}; E.tops = cache.tops || {}; E.grupos = cache.grupos || []; E.sql = !!cache.sql; }
  function copiar(o) { return JSON.parse(JSON.stringify(o)); }
  // Personaje de entrada según el sexo: Astra (mujer) o Nova; luego cada uno elige libremente
  function buhoInicial() { return window.MCAuth && MCAuth.mascota && MCAuth.mascota() === 'astra' ? 'buho-rosa' : 'buho-clasico'; }
  function mezclar(p) { var r = copiar(DEFECTO); Object.keys(p || {}).forEach(function (k) { if (k in r) r[k] = p[k]; }); if (!p || !p.buho) r.buho = buhoInicial(); if (!Array.isArray(r.pines)) r.pines = []; return r; }
  var oyentes = [];
  function avisar() {
    guardar(CLAVE, { mias: E.mias, puesto: E.puesto, mejorRacha: E.mejorRacha, maxXp: E.maxXp, xpSem: E.xpSem, tops: E.tops, grupos: E.grupos, sql: E.sql });
    oyentes.forEach(function (fn) { try { fn(E); } catch (e) {} });
    alCorreo();
  }
  // Lo que se gana solo (racha, rango, evento, influencer) ya no sale como cofre en pantalla: llega al
  // Correo (assets/buzon.js, pestaña Sistema). Los regalos, la tienda, la temporada y la corona tienen su propio mensaje.
  var K_CO = 'mc_col_correo';
  function alCorreo() {
    if (!E.listo || !E.rachaOk || !vistosIniciado() || !(window.MCAuth && MCAuth.usuario && MCAuth.usuario())) return;
    var ya = leer(K_CO) || {};
    var ids = nuevos().filter(function (id) {
      var x = POR_ID[id], r = x && x.regla || {};
      return !ya[id] && !E.mias[id] && (r.tipo === 'racha' || r.tipo === 'grupo' || r.tipo === 'evento' || (r.tipo === 'rango' && !r.sem));
    });
    if (!ids.length) return;
    ids.forEach(function (id) { ya[id] = 1; }); guardar(K_CO, ya);
    var n = ids.length;
    (window.MC_BUZON_COLA = window.MC_BUZON_COLA || []).push({
      titulo: n === 1 ? '¡Nuevo en tu colección: ' + POR_ID[ids[0]].nom + '!' : '¡' + n + ' cosas nuevas en tu colección!',
      de: 'Mi colección', origen: 'col:' + ids.join(',').slice(0, 54),
      cuerpo: ids.map(function (id) { return (n > 1 ? '• ' + POR_ID[id].nom + ': ' : '') + como(POR_ID[id]); }).join('\n') + '\n\nYa es tuyo: póntelo en Mi colección.',
      adjuntos: ids.map(function (id) { return { tipo: 'item', id: id }; })
    });
    if (window.MCBuzon) MCBuzon.cola();
  }

  function tiene(id) {
    var x = POR_ID[id]; if (!x) return false;
    var r = x.regla;
    // Influencers: se tiene mientras estés en el grupo (supabase/64-influencers.sql), aunque te lo hayan regalado
    if (r.tipo === 'grupo') return E.grupos.indexOf(r.g) >= 0;
    if (E.mias[id]) return true;
    if (r.tipo === 'gratis') return true;
    if (r.tipo === 'racha') return E.mejorRacha >= r.n;
    if (r.tipo === 'rango') return (r.sem ? xpDe(r.sem) : E.maxXp) >= (r.xp || RANGO_XP[r.n] || Infinity);
    if (r.tipo === 'top') return topVeces(r) > 0;   // solo al cerrar la semana en ese puesto (supabase/73 y 108)
    return false;
  }
  // Tu XP de una semana (la de esta semana llega en vivo con assets/corazones.js)
  function xpDe(sem) { return Math.max(+E.xpSem[sem] || 0, sem === lunesHoy() ? E.xpAhora : 0); }
  // Semanas cerradas en ese puesto con el premio de esa familia (sin 108 corrido: todo cuenta como hexágono)
  function topVeces(r) {
    var f = r.fam || 'hex';
    if (E.tops.fam) return +((E.tops.fam[f] || {})[r.n]) || 0;
    return f === 'hex' ? (+E.tops[r.n] || 0) : 0;
  }
  // Cuánto falta (0 a 1) para las reglas que se pueden medir
  function avance(id) {
    var r = (POR_ID[id] || {}).regla || {};
    if (r.tipo === 'racha') return Math.min(1, E.mejorRacha / r.n);
    if (r.tipo === 'rango') return r.sem && r.sem !== lunesHoy() && !tiene(id) ? null : Math.min(1, (r.sem ? xpDe(r.sem) : E.maxXp) / (r.xp || RANGO_XP[r.n] || 1));
    return null;
  }
  function como(x) {
    var r = x.regla, ok = tiene(x.id);
    if (r.tipo === 'gratis') return 'Viene con tu cuenta.';
    if (r.tipo === 'racha') return ok ? 'Lo ganaste al llegar a ' + r.n + ' días de racha.' : 'Llega a una racha de ' + r.n + ' días (tu mejor: ' + E.mejorRacha + ').';
    if (r.tipo === 'rango' && r.sem) {
      var ya = r.sem < lunesHoy(), nom = (TRANGOS.filter(function (t) { return t[2] === r.n; })[0] || [])[1] || rangoDe(r.n);
      if (ok) return 'Lo ganaste al llegar a ' + nom + ' en la Temporada ' + x.temporada + '. Es tuyo para siempre.';
      if (r.sem > lunesHoy()) return 'Llega pronto: es el premio de la Temporada ' + x.temporada + ', la semana ' + semanaTxt(r.sem) + '.';
      if (ya) return 'Era el premio de la Temporada ' + x.temporada + ' (semana ' + semanaTxt(r.sem) + ') para quien llegó a ' + nom + '.';
      return 'Premio de esta semana: llega a ' + nom + ' antes del domingo y es tuyo para siempre (' + String(r.xp || RANGO_XP[r.n]).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' XP; llevas ' + String(xpDe(r.sem)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ').';
    }
    if (r.tipo === 'rango') return ok ? 'Lo ganaste al llegar a ' + rangoDe(r.n) + ' en una semana.' : 'Llega a ' + rangoDe(r.n) + ' en una semana (' + (window.MCRango ? String(RANGO_XP[r.n]).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' XP' : '') + ').';
    if (r.tipo === 'top') {
      var v = topVeces(r), P = PUESTO_TXT[r.n], f = r.fam || 'hex', esta = (E.tops.fam_ahora || 'hex') === f;
      if (E.mias[x.id] && !v) return 'Un regalo de Modo Cachimbo. Es tuyo para siempre.';
      if (v) return 'Es tuyo para siempre: cerraste ' + (v > 1 ? v + ' semanas' : 'una semana') + ' en el ' + P + ' puesto del Top con este premio.';
      if (!esta) return 'Es el premio del Top en algunas semanas. Si esa semana cierras en el ' + P + ' puesto, es tuyo para siempre.';
      if (+E.tops.ahora === r.n) return 'Es el premio de esta semana y vas en el ' + P + ' puesto del Top. Si cierras el domingo ahí, es tuyo para siempre y tú decides si te lo pones.';
      return 'Es el premio de esta semana: si la cierras en el ' + P + ' puesto del Top, es tuyo para siempre. Luego tú decides si te lo pones.';
    }
    if (r.tipo === 'grupo') return ok ? 'Es tuyo por ser influencer de Modo Cachimbo.' : 'Solo para los influencers de Modo Cachimbo.';
    if (r.tipo === 'evento') return ok ? 'Lo ganaste en ' + r.evento + '. Es tuyo para siempre.' : 'Se ganaba en ' + r.evento + '.';
    if (E.mias[x.id] === 'tienda') return 'Lo compraste en la Tienda. Es tuyo para siempre.';
    return ok ? 'Un regalo de Modo Cachimbo.' : 'Es un regalo especial: no se puede conseguir solo.';
  }
  // La corona «Top global» que llevas esta semana (desde el martes, si vas en el top 3)
  var CORONA = {
    hex: { 1: 'pin-corona-oro', 2: 'pin-corona-plata', 3: 'pin-corona-bronce' },
    corona: { 1: 'pin-corona-cachimbo-oro', 2: 'pin-corona-cachimbo-plata', 3: 'pin-corona-cachimbo-bronce' },
    medalla: { 1: 'pin-corona-medalla-oro', 2: 'pin-corona-medalla-plata', 3: 'pin-corona-medalla-bronce' },
    escudo: { 1: 'pin-corona-escudo-oro', 2: 'pin-corona-escudo-plata', 3: 'pin-corona-escudo-bronce' }
  };
  // Ya no se pone sola (supabase/73-corona-se-gana-al-cerrar.sql): se gana al cerrar la semana y tú decides si la usas
  function coronaAhora() { return ''; }
  function puesto(esp) {
    var p = E.puesto[esp];
    if (esp === 'pines') {
      // La corona de la semana se pone sola y va primero (supabase/65-corona-se-pone-sola.sql)
      var c = coronaAhora(), l = (p || []).filter(function (id) { return id !== c && tiene(id); });
      return c ? [c].concat(l).slice(0, 3) : l;
    }
    return p && tiene(p) ? p : esp === 'buho' ? buhoInicial() : DEFECTO[esp];
  }

  /* ---------- Carga: SQL de la colección, racha y rangos ---------- */
  var pedido = null;
  function cargar() {
    cargarRecursos();
    if (pedido) return pedido;
    if (!window.MCAuth) return Promise.resolve(E);
    // Menos tráfico: lo que tienes y llevas, cada 10 min; el mejor rango (historial de XP), una vez al día.
    // Lo que te pones lo guarda poner() al momento, así que no hace falta pedirlo de nuevo.
    var T = leer(CLAVE_T) || {};
    pedido = MCAuth.listo.then(function (c) {
      var u = MCAuth.usuario();
      if (!u) return;
      var mismo = T.u === u.id, ahora = Date.now();
      var pedirCol = !(mismo && E.sql && ahora - (+T.col || 0) < 10 * 60000);
      var pedirRgo = !(mismo && ahora - (+T.rgo || 0) < 24 * 3600000);
      if (!mismo) T = { u: u.id };
      return Promise.all([
        !pedirCol ? null : c.rpc('mi_coleccion').then(function (r) {
          if (r.error) throw r.error;
          var d = r.data || {};
          E.sql = true; E.mias = {};
          (d.mias || []).forEach(function (m) { E.mias[m.item] = m.origen || 'regalo'; });
          if (d.puesto) E.puesto = mezclar(d.puesto);
          E.grupos = Array.isArray(d.grupos) ? d.grupos : [];   // ['influencer'] (supabase/64-influencers.sql)
          E.tops = d.tops || {};   // { "1": veces, "2": …, "3": …, ahora: tu puesto esta semana } (supabase/61-pines-corona-top3.sql)
          T.col = Date.now();
        }).catch(function () { E.sql = false; }),
        !pedirRgo ? null : c.from('xp_semana').select('semana,xp').eq('usuario', u.id).limit(200).then(function (r) {
          if (r.error) return;
          var max = 0, sem = {};   // tu mejor semana en XP y el XP de cada semana (para las temporadas)
          (r.data || []).forEach(function (f) { max = Math.max(max, +f.xp || 0); sem[String(f.semana).slice(0, 10)] = +f.xp || 0; });
          E.maxXp = max; E.xpSem = sem; T.rgo = Date.now();
        }).catch(function () {})
      ]);
    }).then(function () { guardar(CLAVE_T, T); E.listo = true; avisar(); avisoCorona(); return E; }, function () { E.listo = true; avisar(); return E; });
    // El XP de esta semana en vivo (assets/corazones.js): así el premio de la temporada llega al momento
    (function esperarXp(i) {
      if (window.MCCorazones) MCCorazones.alCambiar(function (e) {
        var v = +(e && e.xp_semana) || 0;
        if (v !== E.xpAhora) { E.xpAhora = v; avisar(); }
      });
      else if (i < 60) setTimeout(function () { esperarXp(i + 1); }, 250);
    })(0);
    // La mejor racha llega con assets/racha.js
    (function esperar(i) {
      if (window.MCRacha) MCRacha.alCambiar(function (r) {
        if (!r) return;
        var m = Math.max(r.mejor || 0, r.actual || 0), antes = E.rachaOk;
        E.rachaOk = true;
        if (m !== E.mejorRacha || !antes) { E.mejorRacha = m; avisar(); }
      });
      else if (i < 100) setTimeout(function () { esperar(i + 1); }, 150);
      else { E.rachaOk = true; avisar(); }
    })(0);
    return pedido;
  }

  // ¡Ganaste una corona! Al cerrar la semana en el top 3 llega un sobre (una vez por cada corona nueva)
  function avisoCorona() {
    var u = window.MCAuth && MCAuth.usuario();
    if (!u) return;
    var k = 'mc_coronas_' + u.id, antes = leer(k) || {}, nuevo = null, ahora = {}, viejo = !antes.fam;
    var fams = E.tops.fam || { hex: { 1: E.tops[1], 2: E.tops[2], 3: E.tops[3] } };
    // viejo: lo guardado antes de 108 era { 1, 2, 3 } (todo hexágono)
    Object.keys(CORONA).forEach(function (f) {
      [1, 2, 3].forEach(function (n) {
        var v = +((fams[f] || {})[n]) || 0, a = viejo ? (f === 'hex' ? +antes[n] || 0 : 0) : +antes.fam[f + n] || 0;
        ahora[f + n] = v;
        if (!nuevo && v > a && POR_ID[CORONA[f][n]]) nuevo = { f: f, n: n };
      });
    });
    guardar(k, { fam: ahora });
    if (!nuevo) return;
    var c = CORONA[nuevo.f][nuevo.n];
    // Al Buzón (assets/buzon.js, pestaña Sistema), sin abrir nada en pantalla
    (window.MC_BUZON_COLA = window.MC_BUZON_COLA || []).push({ titulo: '¡Premio del Top global!', de: 'Modo Cachimbo', origen: 'corona:' + c + ':' + new Date().toISOString().slice(0, 10),
      cuerpo: '¡Cerraste la semana en el ' + PUESTO_TXT[nuevo.n] + ' puesto del Top global! Tu premio ya es tuyo para siempre. Si quieres lucirlo, póntelo en Mi colección → Pines.',
      adjuntos: [{ tipo: 'item', id: c }] });
    if (window.MCBuzon) MCBuzon.cola();
  }

  // Volver a pedir lo tuyo ya (sin esperar los 10 min): al llegar un regalo
  function refrescar() {
    var T = leer(CLAVE_T) || {}; T.col = 0; guardar(CLAVE_T, T);
    guardar(CLAVE_REC + '_t', 0);
    pedido = null; pedidoRec = null;
    var p = cargar();   // también trae los recursos nuevos (por si el regalo es uno recién subido)
    return Promise.all([p, pedidoRec]).then(function () { return E; });
  }

  // Ponerse algo (o quitarse un pin). Se guarda en la cuenta si existe el SQL.
  function poner(esp, id) {
    if (!tiene(id) || !POR_ID[id] || POR_ID[id].espacio !== esp) return Promise.reject(new Error('no-tienes'));
    var antes = copiar(E.puesto);
    if (esp === 'pines') {
      // La corona de la semana no se quita: se pone sola mientras vayas en el top 3
      var c = coronaAhora();
      if (id === c) return Promise.reject(new Error('fija'));
      var l = puesto('pines').filter(function (p) { return p !== c; }), i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else { l.push(id); if (l.length > (c ? 2 : 3)) l.shift(); }
      E.puesto.pines = l;
    } else E.puesto[esp] = id;
    avisar();
    if (!E.sql || !window.MCAuth) return Promise.resolve(E);
    return MCAuth.listo.then(function (c) { return c.rpc('ponerme', { p_espacio: esp, p_item: id }); }).then(function (r) {
      if (r.error) throw r.error;
      if (r.data && r.data.puesto) { E.puesto = mezclar(r.data.puesto); avisar(); }
      return E;
    }).catch(function (e) { E.puesto = antes; avisar(); throw e; });
  }

  /* ---------- Dibujos ---------- */
  function buhoImg(x, animo) {
    // Amigos del Búho: su foto quieta (animados solo en el inicio y en Colección → El Búho y sus amigos)
    if (x.pj) return '<img src="' + esc(BASE + 'assets/buho/' + x.foto + '.webp') + '" alt="" loading="lazy">';
    if (x.img) return '<img src="' + esc(D + x.img + '-' + (animo || 'feliz') + '.webp') + '" alt="" loading="lazy">';
    // El antiguo: el búho del logo (assets/buho.js)
    if (x.id === 'buho-antiguo' && window.MCBuho) return '<span class="mcc-antiguo">' + MCBuho.svg(animo === 'triste' ? 'triste' : 'feliz', 160) + '</span>';
    // El clásico es el mismo búho animado del inicio (si la página trae assets/buho/buho-vivo.js)
    if (x.id === 'buho-clasico' && window.MCBuhoVivo && window.MCBuhoDatos) return MCBuhoVivo.crear(animo === 'triste' ? 'triste' : 'vivo').outerHTML;
    if (window.MCBuho) return MCBuho.svg(animo === 'triste' ? 'triste' : 'feliz', 160);
    return '<img src="' + esc(BASE + 'assets/app/icono-192.png') + '" alt="">';
  }
  function dibujo(x) {
    if (x.espacio === 'buho') return buhoImg(x);
    // Escenario: un mini escenario con su piso
    if (x.espacio === 'escena' && x.img) return '<span class="mcc-esc" style="background:url(&quot;' + esc(x.img) + '&quot;) center bottom/cover"><img class="mcc-esc-b" src="' + esc(D.replace(/disfraces\/$/, 'avatar/') + 'clasico-cuerpo.webp') + '" alt="" loading="lazy"></span>';
    if (x.espacio === 'escena') return '<span class="mcc-esc" style="--r1:' + x.tema[0] + ';--r2:' + x.tema[3] + '">' + (PISOS[x.id] || '').replace(/mcp-([gh])/g, 'mcp-$1-' + x.id) + '<img class="mcc-esc-b" src="' + esc(D.replace(/disfraces\/$/, 'avatar/') + 'clasico-cuerpo.webp') + '" alt="" loading="lazy"></span>';
    // Fondo de perfil: una mini tarjeta como la de arriba
    if (x.espacio === 'racha') return '<span class="mcc-fp" style="--r1:' + x.tema[0] + ';--r2:' + x.tema[3] + '"><span class="mcc-fp-c"' + (x.img ? ' style="background:linear-gradient(90deg,rgba(10,6,28,.92) 0,rgba(10,6,28,.86) 48%,rgba(10,6,28,.45) 72%,rgba(10,6,28,0) 92%),url(&quot;' + esc(x.img) + '&quot;) center/cover"' : '') + '><i' + (avatarSrc() || miFoto.src ? ' style="background-image:url(&quot;' + esc(avatarSrc() || miFoto.src) + '&quot;)"' : '') + '>' + (avatarSrc() || miFoto.src ? '' : esc(miFoto.letra)) + '</i><b>' + esc(miFoto.nombre || 'Tu nombre') + '</b><small>Tu rango</small></span></span>';
    // Cuadro de racha: uno chiquito con su fuego
    if (x.espacio === 'cuadro') { var l = x.llama; return '<span class="mcc-cr" style="--r1:' + x.tema[0] + ';--r2:' + x.tema[1] + ';--rb:' + x.tema[2] + ';--rd:' + x.tema[3] + '"><span class="mcc-cr-c">' + llama(l) + '<b>7</b><i></i><i></i><i></i></span></span>'; }
    if (x.espacio === 'avatar') return avatarSvg(x, miFoto.src, miFoto.letra);
    if (x.espacio === 'marco') return '<span class="mcc-marco' + (x.mo ? ' mc-mo' : '') + '" style="--m:' + (x.marco === 'none' ? 'transparent' : x.marco) + (x.mo ? ';--mo:url(&quot;' + esc(x.mo) + '&quot;)' : '') + '"><span>' + (window.MCBuho ? MCBuho.svg('normal', 80) : '') + '</span></span>';
    if (x.espacio === 'titulo') return '<span class="mcc-titulo">' + (x.svg ? tituloHtml(x) : '<span>★ ' + esc(x.nom) + '</span>') + '</span>';
    if (x.espacio === 'pines') return pinSvg(x);
    return '';
  }
  // El título como texto, o su dibujo si tiene svg
  function tituloHtml(x) {
    if (!x) return '';
    return x.svg ? '<img class="mc-tsvg" src="' + esc(BASE + 'assets/titulos/' + x.svg + '.svg') + '" alt="' + esc(x.nom) + '" title="' + esc(x.nom) + '">' : esc(x.nom);
  }
  function llama(l) { return '<svg viewBox="0 0 32 36" aria-hidden="true"><path fill="' + l[0] + '" d="M16 1.5c1.2 4.6 7.6 8.2 9.6 13.6 2.6 7-1.6 17.4-9.6 17.4S3.8 24.9 6.1 17.6c1-3.2 3.3-5.3 4.9-6.9.2 2.8 1.4 4.6 3 5.2C13.3 10.6 14 6 16 1.5z"/><path fill="' + l[1] + '" d="M16.3 15.5c.6 2.4 4.5 4.4 4.5 8.6a4.8 4.8 0 0 1-9.6 0c0-2 1-3.4 2.1-4.4.2 1.4.8 2.3 1.6 2.6-.4-2.4 0-4.6 1.4-6.8z"/></svg>'; }
  // Foto de perfil: el dibujo del búho o tu foto (o tu inicial) sobre tu fondo
  function avatarSrc(id) { var x = POR_ID[id || puesto('avatar')]; return !x ? '' : x.img || (x.av ? D.replace(/disfraces\/$/, 'avatar/') + x.av + '.webp' : ''); }
  function avatarSvg(x, foto, letra) {
    var t = (POR_ID[puesto('racha')] || POR_ID['racha-galaxia']).tema;
    var src = x.av || x.img ? avatarSrc(x.id) : foto;
    return '<span class="mcc-av" style="--f1:' + t[0] + ';--f2:' + t[3] + '">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<b>' + esc(letra || '?') + '</b>') + '</span>';
  }
  function pinSvg(x) {
    return '<span class="mcc-pin' + (x.suelto ? ' suelto' + (x.recurso ? ' rec' : '') : '') + '" style="--pf:' + x.pin[1] + ';--pb:' + x.pin[2] + '">' + (x.img ? '<img src="' + esc(x.img) + '" alt="" loading="lazy">' : '<span>' + x.pin[0] + '</span>') + '</span>';
  }
  function tarjeta(x, i) {
    var ok = tiene(x.id), R = RAREZA[x.rareza] || RAREZA.comun, av = ok ? null : avance(x.id);
    var lleva = x.espacio === 'pines' ? puesto('pines').indexOf(x.id) >= 0 : puesto(x.espacio) === x.id;
    var nuevo = ok && !vistos()[x.id] && vistosIniciado();
    return '<button type="button" class="mcc-it' + (ok ? '' : ' lock') + (lleva ? ' mcc-on' : '') + ' e-' + x.espacio + '" data-id="' + x.id + '" style="--c:' + R.c + ';--i:' + (i || 0) + '">' +
      (x.regla.tipo === 'evento' ? '<span class="mcc-cinta">' + esc(x.regla.cinta || (x.regla.evento === HALLOWEEN ? 'Halloween' : 'Evento')) + '</span>' : '') +
      (nuevo && !lleva ? '<span class="mcc-etq nuevo">Nuevo</span>' : '') +
      '<span class="mcc-dib">' + dibujo(x) + '</span>' +
      (ok ? '' : '<span class="mcc-cand"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>') +
      '<b>' + esc(x.nom) + '</b><small>' + R.nom + (x.area ? ' · ' + esc(x.area.replace('Ciencia y Tecnología', 'CyT').replace('Ciencias Sociales', 'Sociales')) : '') + '</small>' +
      // Abajo siempre la misma fila, para que todos los cuadros midan igual
      '<span class="mcc-pie">' + (!ok ? (av != null ? '<span class="mcc-prog"><i style="width:' + Math.round(av * 100) + '%"></i></span>' : '<span class="mcc-usar no">Bloqueado</span>')
        : lleva ? (x.espacio === 'pines' ? (x.id === coronaAhora() ? '<span class="mcc-usar on">Esta semana</span>' : '<span class="mcc-usar gris" data-usar>Quitar</span>') : '<span class="mcc-usar on">En uso</span>')
        : '<span class="mcc-usar" data-usar>Usar</span>') + '</span>' +
      '</button>';
  }

  // Objetos que ya viste (para la etiqueta Nuevo y la animación de "ganaste algo")
  var KV = 'mc_coleccion_vistos';
  function vistos() { return leer(KV) || {}; }
  function vistosIniciado() { return !!leer(KV); }
  function marcarVistos(ids) { var v = vistos(); ids.forEach(function (id) { v[id] = 1; }); guardar(KV, v); }
  // Lo que tienes y aún no viste. La primera vez todo cuenta como visto (no salen 20 cofres juntos).
  function nuevos() {
    if (!E.listo || !E.rachaOk) return [];
    var mios = CATALOGO.filter(function (x) { return tiene(x.id); }).map(function (x) { return x.id; });
    if (!vistosIniciado()) { marcarVistos(mios); return []; }
    var v = vistos();
    return mios.filter(function (id) { return !v[id]; });
  }

  /* ---------- Estilos compartidos (perfil y colección) ---------- */
  function css() {
    if (document.getElementById('mcc-css')) return;
    var st = document.createElement('style'); st.id = 'mcc-css';
    st.textContent =
      '.mcc-it{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:10px 8px 12px;border-radius:18px;cursor:pointer;font:inherit;color:#EEEAF7;' +
      'background:linear-gradient(180deg,rgba(var(--c),.22),rgba(var(--c),.03) 70%),#151127;border:2.5px solid rgba(var(--c),.85);border-bottom-width:5px;overflow:hidden;-webkit-tap-highlight-color:transparent;' +
      'animation:mccEntra .45s cubic-bezier(.2,1.3,.4,1) both;animation-delay:calc(var(--i) * 40ms);transition:transform .1s}' +
      '.mcc-it:active{transform:translateY(2px)}' +
      '.mcc-it:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '.mcc-it b{font-size:14.5px;font-weight:900;line-height:1.15;margin-top:4px}' +
      '.mcc-it small{font-size:10.5px;font-weight:900;letter-spacing:.8px;text-transform:uppercase;color:rgb(var(--c))}' +
      '.mcc-it.mcc-on{border-color:#C6E000;box-shadow:0 0 22px rgba(198,224,0,.3)}' +
      '.mcc-dib{width:100%;aspect-ratio:1;display:grid;place-items:center}' +
      '.mcc-dib img,.mcc-dib>svg{width:100%;height:100%;object-fit:contain;display:block}' +
      '.mcc-antiguo{display:block;width:84%;margin:0 auto}.mcc-antiguo svg{width:100%;height:auto;display:block}' +
      '.mcc-it.lock .mcc-dib{filter:grayscale(1) brightness(.4)}' +
      '.mcc-it.lock b{color:#A99FC8}' +
      '.mcc-cand{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:rgba(11,8,24,.82);display:grid;place-items:center;border:2px solid rgba(255,255,255,.25)}' +
      '.mcc-cand svg{width:18px;height:18px}' +
      '.mcc-etq{position:absolute;left:8px;top:8px;z-index:2;font-size:10.5px;font-weight:1000;text-transform:uppercase;letter-spacing:.5px;padding:3px 8px;border-radius:8px;background:#C6E000;color:#1a1f00}' +
      '.mcc-etq.nuevo{background:#FF4B4B;color:#fff;animation:mccLate 1.4s ease-in-out infinite}' +
      '.mcc-cinta{position:absolute;right:-32px;top:13px;z-index:2;transform:rotate(40deg);background:rgb(var(--c));color:#fff;font-size:9px;font-weight:1000;padding:3px 32px;text-transform:uppercase;letter-spacing:.5px}' +
      '.mcc-it .mcc-dib{flex:none}' +
      '.mcc-pie{margin-top:auto;padding-top:8px;width:100%;height:38px;display:flex;align-items:flex-end;justify-content:center}' +
      '.mcc-usar{display:block;width:88%;padding:6px 0 5px;border-radius:11px;font-size:12.5px;font-weight:1000;text-transform:uppercase;letter-spacing:.6px;background:#C6E000;color:#1a1f00;box-shadow:0 3px 0 #8fa300}' +
      '.mcc-usar:hover{filter:brightness(1.08)}' +
      '.mcc-usar.on{background:none;color:#C6E000;box-shadow:inset 0 0 0 2px #C6E000}' +
      '.mcc-usar.gris{background:#2A2346;color:#EEEAF7;box-shadow:0 3px 0 #1a1530}' +
      '.mcc-usar.no{background:none;color:#6F6690;box-shadow:none}' +
      '.mcc-esc{position:relative;width:92%;aspect-ratio:1.15;border-radius:16px;overflow:hidden;display:block;background:radial-gradient(120% 90% at 50% 25%,var(--r1),var(--r2) 50%,#0b0818 92%);box-shadow:inset 0 -4px 0 rgba(0,0,0,.25)}' +
      '.mcc-esc svg{position:absolute;left:14%;right:14%;bottom:12%;width:72%;height:24%}' +
      '.mcc-it .mcc-esc img.mcc-esc-b,.mcc-esc img.mcc-esc-b{position:absolute;left:50%;bottom:27%;width:34%;height:auto;translate:-50% 0;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}' +
      '.mcc-fp{width:100%;aspect-ratio:1.25;display:grid;place-items:center}' +
      '.mcc-cr{width:100%;aspect-ratio:1.25;display:grid;place-items:center}' +
      '.mcc-cr-c{position:relative;overflow:hidden;display:flex;align-items:center;gap:6px;width:90%;padding:14px 12px;border-radius:14px;color:#fff;background:linear-gradient(135deg,var(--r1),var(--r2));border:2px solid var(--rb);border-bottom:4px solid var(--rd)}' +
      '.mcc-cr-c svg{width:26px;height:30px;flex:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}' +
      '.mcc-cr-c b{font:900 28px/1 "Barlow Condensed","Arial Narrow",sans-serif;margin-right:auto}' +
      '.mcc-cr-c i{width:11px;height:11px;border-radius:50%;background:rgba(0,0,0,.25);border:2px solid rgba(255,255,255,.3)}' +
      '.mcc-fp-c{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:4%;row-gap:0;align-content:center;align-items:center;width:94%;aspect-ratio:4/1;padding:0 3%;container-type:inline-size;text-align:left;' +
        'background:linear-gradient(90deg,rgba(10,6,28,.92) 0,rgba(10,6,28,.86) 48%,rgba(10,6,28,.45) 72%,rgba(10,6,28,0) 92%),radial-gradient(1.5px 1.5px at 30% 30%,#fff 50%,transparent),radial-gradient(1px 1px at 70% 70%,#fff 50%,transparent),radial-gradient(120% 140% at 85% 0%,var(--r1),var(--r2) 60%,#0d0820)}' +
      '.mcc-fp-c i{grid-row:1/3;width:18cqw;height:18cqw;border-radius:9px;display:grid;place-items:center;font:900 8cqw/1 Nunito,sans-serif;font-style:normal;color:#151A03;background:#C6E000 center/cover}' +
      '.mcc-fp-c b{font:800 9cqw/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#fff;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.mcc-fp-c small{margin-top:1.5cqw;font:800 6.5cqw/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#cfc8e6!important}' +
      '.mcc-av{width:72%;aspect-ratio:1;border-radius:22%;display:grid;place-items:center;overflow:hidden;background:radial-gradient(120% 120% at 80% 0%,var(--f1),var(--f2) 70%,#0d0820);box-shadow:inset 0 -5px 0 rgba(0,0,0,.25)}' +
      '.mcc-av img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.mcc-av b{font:900 min(48px,12vw)/1 Nunito,sans-serif;color:#fff}' +
      '.mcc-prog{display:block;width:84%;height:6px;border-radius:9px;background:rgba(255,255,255,.1);margin-top:6px;overflow:hidden}.mcc-prog i{display:block;height:100%;background:rgb(var(--c));border-radius:9px}' +
      '.mcc-tema{position:relative;width:86%;aspect-ratio:1.25;border-radius:18px;background:linear-gradient(135deg,var(--r1),var(--r2));display:flex;flex-wrap:wrap;align-content:flex-end;justify-content:center;gap:5px;padding:10px;box-shadow:inset 0 -5px 0 rgba(0,0,0,.2)}' +
      '.mcc-tema svg{position:absolute;left:12px;top:10px;width:26px;height:30px}' +
      '.mcc-tema i{width:17%;aspect-ratio:1;border-radius:50%;background:#FF9600;box-shadow:inset 0 -2px 0 #c76a00}.mcc-tema i:last-child{background:rgba(0,0,0,.22);box-shadow:none}' +
      '.mcc-marco{width:72%;aspect-ratio:1;border-radius:30%;padding:6%;background:var(--m);display:block}' +
      '.mcc-marco>span{display:grid;place-items:center;width:100%;height:100%;border-radius:26%;background:#1D1834;overflow:hidden;border:2px dashed rgba(255,255,255,.12)}' +
      '.mcc-marco svg{width:80%;height:80%}' +
      '.mcc-titulo{width:100%;height:100%;display:grid;place-items:center}' +
      '.mcc-titulo .mc-tsvg{display:block;max-width:94%;max-height:60%}' +
      '.mcc-titulo span{font-size:12.5px;font-weight:1000;color:rgb(var(--c));background:rgba(var(--c),.12);border:1.5px solid rgba(var(--c),.55);border-radius:999px;padding:5px 10px;max-width:96%}' +
      '.mcc-pin{width:74%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.25),transparent 45%),var(--pf);border:5px solid var(--pb);box-shadow:inset 0 -6px 0 rgba(0,0,0,.25),0 4px 0 rgba(0,0,0,.3)}' +
      '.mcc-pin span{font-size:min(44px,11vw);line-height:1}' +
      // Pin sin círculo (las coronas del Top 3): solo el dibujo, un poco más grande
      '.mcc-pin.suelto{background:none;border:0;box-shadow:none;border-radius:0;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}.mcc-pin.suelto img,.mcc-dib .mcc-pin.suelto img{width:118%;height:118%;max-width:none}' +
      '.mcc-pin img,.mcc-dib .mcc-pin img{width:68%;height:68%;object-fit:contain;display:block}' +
      '.mcc-pin.suelto.rec img,.mcc-dib .mcc-pin.suelto.rec img{width:100%;height:100%}' +
      '@keyframes mccEntra{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}' +
      '@keyframes mccLate{50%{transform:scale(1.1)}}' +
      '@media (prefers-reduced-motion:reduce){.mcc-it,.mcc-etq.nuevo{animation:none}}';
    document.head.appendChild(st);
  }

  /* ---------- Regalos: todo lo nuevo junto, en una sola pantalla ---------- */
  // Antes salía un cofre por cada cosa. Ahora: una ventana con todos los regalos
  // y un botón «Recibir todos». Si quieres, tocas uno y te lo pones ahí mismo.
  var ICO_REGALO = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M32 20c-4-9-15-12-17-6-2 5 6 7 17 6z" fill="#C6E000" stroke="#5E6B00" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M32 20c4-9 15-12 17-6 2 5-6 7-17 6z" fill="#9DB300" stroke="#5E6B00" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="11" y="29" width="42" height="29" rx="4" fill="#7B4FE0" stroke="#2A1460" stroke-width="2.5"/>' +
    '<rect x="11" y="29" width="42" height="8" fill="#5A34B8"/>' +
    '<rect x="8" y="20" width="48" height="11" rx="3.5" fill="#9B72FF" stroke="#2A1460" stroke-width="2.5"/>' +
    '<rect x="27.5" y="20" width="9" height="38" fill="#C6E000" stroke="#5E6B00" stroke-width="2"/>' +
    '<path d="M13 23h10" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/></svg>';
  var ICO_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="#1a1f00" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var ICO_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function cssRegalos() {
    if (document.getElementById('mcr-regalos-css')) return;
    var st = document.createElement('style'); st.id = 'mcr-regalos-css';
    st.textContent =
      '.mcr{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;font-family:Nunito,sans-serif;color:#EEEAF7;background:rgba(8,6,18,.9);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s;-webkit-tap-highlight-color:transparent}' +
      '.mcr.ver{opacity:1}' +
      '.mcr-c{position:relative;display:flex;flex-direction:column;width:min(780px,100%);max-height:calc(100dvh - 32px);background:#151127;border:2px solid #2A2346;border-bottom:5px solid #C6E000;border-radius:14px;overflow:hidden;transform:translateY(18px) scale(.97);transition:transform .35s cubic-bezier(.2,1.3,.4,1);box-shadow:0 24px 60px rgba(0,0,0,.55)}' +
      '.mcr.ver .mcr-c{transform:none}' +
      '.mcr-cab{position:relative;display:flex;align-items:center;gap:14px;padding:18px 54px 16px 18px;border-bottom:2px solid #221C3B;overflow:hidden;background:linear-gradient(100deg,rgba(198,224,0,.10),transparent 55%)}' +
      '.mcr-cab::before{content:"";position:absolute;left:-60px;top:50%;width:240px;height:240px;margin-top:-120px;border-radius:50%;background:repeating-conic-gradient(rgba(198,224,0,.13) 0 9deg,transparent 9deg 22deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 66%);mask:radial-gradient(circle,#000 20%,transparent 66%);animation:mcrGira 18s linear infinite;pointer-events:none}' +
      '.mcr-ico{position:relative;flex:none;width:58px;height:58px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35)) drop-shadow(0 0 14px rgba(198,224,0,.35));animation:mcrBota 2.4s ease-in-out infinite}' +
      '.mcr-ico svg{width:100%;height:100%;display:block}' +
      '.mcr-tx{position:relative;min-width:0}' +
      '.mcr-tx small{display:block;font:1000 11px Nunito,sans-serif;letter-spacing:2.4px;text-transform:uppercase;color:#C6E000}' +
      '.mcr-tx h2{margin:2px 0 0;font:italic 900 clamp(28px,7vw,38px)/1 "Barlow Condensed","Arial Narrow",sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.01em}' +
      '.mcr-tx h2 b{color:#C6E000}' +
      '.mcr-tx p{margin:4px 0 0;font-size:13.5px;font-weight:700;color:#A99FC8}' +
      '.mcr-x{position:absolute;right:12px;top:12px;width:34px;height:34px;display:grid;place-items:center;border-radius:9px;border:0;background:#221C3B;color:#A99FC8;cursor:pointer}' +
      '.mcr-x:hover{color:#fff;background:#2A2346}.mcr-x svg{width:16px;height:16px}' +
      '.mcr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));grid-auto-rows:max-content;min-height:0;gap:10px;padding:16px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#352E58 transparent}' +
      '.mcr-grid.uno{grid-template-columns:minmax(0,230px);justify-content:center}' +
      '.mcr-it{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 8px 10px;text-align:center;font:inherit;color:inherit;cursor:pointer;border-radius:10px;overflow:hidden;' +
        'background:linear-gradient(180deg,rgba(var(--c),.20),rgba(var(--c),0) 62%),#1D1834;border:2px solid rgba(var(--c),.35);border-bottom:4px solid rgb(var(--c));' +
        'animation:mcrEntra .5s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(120ms + var(--i) * 55ms);transition:transform .12s,border-color .2s,box-shadow .2s}' +
      '.mcr-it:hover{border-color:rgba(var(--c),.7)}.mcr-it:active{transform:translateY(2px)}' +
      '.mcr-it:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '.mcr-it::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.16) 50%,transparent 65%);background-size:250% 100%;background-position:150% 0;animation:mcrBrillo 3.2s ease-in-out infinite;animation-delay:calc(1s + var(--i) * 120ms);pointer-events:none}' +
      '.mcr-it>*{flex:none}.mcr-it .mcc-dib{width:100%;aspect-ratio:1;display:grid;place-items:center}.mcr-it .mcc-cr-c{padding:10px 8px}.mcr-it .mcc-cr-c b{font-size:22px}' +
      '.mcr-it .mcc-dib img,.mcr-it .mcc-dib>svg{width:100%;height:100%;object-fit:contain;display:block}' +
      '.mcr-it b{display:block;width:100%;margin-top:6px;font-size:14px;font-weight:900;line-height:1.15;color:#fff;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
      '.mcr-it small{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:8px;font-size:10px;font-weight:1000;letter-spacing:.7px;text-transform:uppercase;color:rgb(var(--c))}' +
      '.mcr-grid.uno .mcr-it b{font-size:18px}.mcr-grid.uno .mcr-it small{font-size:11.5px}' +
      '.mcr-usar{margin-top:auto;padding:5px 0 4px;width:90%;border-radius:8px;font-size:11.5px;font-weight:1000;letter-spacing:.6px;text-transform:uppercase;color:#EEEAF7;background:#2A2346;box-shadow:0 3px 0 #120E24}' +
      '.mcr-it.on{border-color:#C6E000;border-bottom-color:#C6E000;box-shadow:0 0 18px rgba(198,224,0,.25)}' +
      '.mcr-it.on .mcr-usar{background:none;color:#C6E000;box-shadow:inset 0 0 0 2px #C6E000}' +
      '.mcr-ok{position:absolute;left:50%;top:40%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;display:grid;place-items:center;background:#C6E000;box-shadow:0 4px 0 #8fa300,0 0 24px rgba(198,224,0,.6);transform:scale(0);z-index:2}' +
      '.mcr-ok svg{width:30px;height:30px}' +
      '.mcr.recibe .mcr-it{animation:mcrRecibe .55s cubic-bezier(.4,0,.2,1) both;animation-delay:calc(var(--i) * 45ms)}' +
      '.mcr.recibe .mcr-it .mcr-ok{animation:mcrPop .35s cubic-bezier(.2,1.6,.4,1) both;animation-delay:calc(var(--i) * 45ms)}' +
      '.mcr-pie{display:flex;align-items:center;gap:12px;padding:14px 16px 16px;border-top:2px solid #221C3B;background:#120E22}' +
      '.mcr-pie p{flex:1;margin:0;font-size:12.5px;font-weight:800;color:#8C82AE;line-height:1.35}' +
      '.mcr-btn{flex:none;display:inline-flex;align-items:center;gap:10px;font:1000 15px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.6px;padding:13px 26px;border-radius:12px;border:0;cursor:pointer;color:#1a1f00;background:#C6E000;box-shadow:0 5px 0 #8fa300;transition:transform .1s,box-shadow .1s}' +
      '.mcr-btn:focus{outline:none}.mcr-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}.mcr-btn:hover{filter:brightness(1.06)}.mcr-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #8fa300}' +
      '.mcr-btn i{font-style:normal;min-width:24px;height:24px;padding:0 6px;border-radius:7px;display:grid;place-items:center;background:#1a1f00;color:#C6E000;font-size:13px}' +
      '.mcr-conf{position:absolute;inset:0;pointer-events:none;overflow:hidden}.mcr-conf i{position:absolute;top:-14px;width:8px;height:13px;border-radius:2px;animation:mcrCae 2.4s ease-in .3s both}' +
      '@media (max-width:560px){.mcr-grid:not(.uno) .mcr-rz{display:none}.mcr{padding:10px;align-items:end}.mcr-c{max-height:calc(100dvh - 20px)}.mcr-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:12px}.mcr-grid.uno{grid-template-columns:minmax(0,210px)}.mcr-it{padding:8px 5px}.mcr-it b{font-size:12.5px}.mcr-it small{font-size:9px;letter-spacing:.4px}.mcr-usar{font-size:10px}' +
        '.mcr-cab{padding:14px 48px 13px 14px;gap:11px}.mcr-ico{width:48px;height:48px}.mcr-pie{flex-direction:column;align-items:stretch;gap:10px;padding:12px}.mcr-pie p{text-align:center}.mcr-btn{justify-content:center;padding:15px}}' +
      '@keyframes mcrGira{to{transform:rotate(360deg)}}' +
      '@keyframes mcrBota{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}}' +
      '@keyframes mcrEntra{from{opacity:0;transform:translateY(18px) scale(.85)}to{opacity:1;transform:none}}' +
      '@keyframes mcrBrillo{0%,65%{background-position:150% 0}100%{background-position:-60% 0}}' +
      '@keyframes mcrPop{from{transform:scale(0)}to{transform:scale(1)}}' +
      '@keyframes mcrRecibe{0%{transform:none}30%{transform:scale(1.06)}100%{transform:translateY(-14px) scale(.9);opacity:.35}}' +
      '@keyframes mcrCae{0%{transform:translateY(0) rotate(var(--r));opacity:1}100%{transform:translateY(520px) rotate(calc(var(--r) + 540deg));opacity:0}}' +
      '@media (prefers-reduced-motion:reduce){.mcr-cab::before,.mcr-conf,.mcr-it::after{display:none}.mcr-ico,.mcr-it,.mcr.recibe .mcr-it{animation:none}}';
    document.head.appendChild(st);
  }
  function celebrar(ids, alPoner) {
    css(); cssRegalos();
    ids = (ids || []).filter(function (id) { return POR_ID[id]; });
    if (!ids.length || document.querySelector('.mcr')) return;
    var n = ids.length;
    var conf = '', col = ['#C6E000', '#FF9600', '#1CB0F6', '#CE82FF', '#FFC800'];
    for (var i = 0; i < 26; i++) conf += '<i style="left:' + ((i * 37) % 100) + '%;background:' + col[i % 5] + ';animation-delay:' + (300 + (i % 9) * 70) + 'ms;--r:' + (i * 47) + 'deg"></i>';
    var lleva = function (x) { return x.espacio === 'pines' ? puesto('pines').indexOf(x.id) >= 0 : puesto(x.espacio) === x.id; };
    var tiles = ids.map(function (id, k) {
      var x = POR_ID[id], R = RAREZA[x.rareza] || RAREZA.comun;
      var esp = ESPACIOS.filter(function (e) { return e.id === x.espacio; })[0] || { uno: '' };
      return '<button type="button" class="mcr-it' + (lleva(x) ? ' on' : '') + '" data-id="' + x.id + '" style="--c:' + R.c + ';--i:' + Math.min(k, 14) + '">' +
        '<span class="mcr-ok">' + ICO_OK + '</span>' +
        '<span class="mcc-dib">' + dibujo(x) + '</span>' +
        '<b>' + esc(x.nom) + '</b><small><span class="mcr-rz">' + R.nom + ' · </span>' + esc(esp.uno) + '</small>' +
        '<span class="mcr-usar">' + (lleva(x) ? 'Puesto' : x.espacio === 'pines' ? 'A mi vitrina' : 'Ponérmelo') + '</span></button>';
    }).join('');
    var d = document.createElement('div'); d.className = 'mcr'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'mcrTit');
    d.innerHTML = '<div class="mcr-c"><div class="mcr-conf">' + conf + '</div>' +
      '<div class="mcr-cab"><span class="mcr-ico">' + ICO_REGALO + '</span><div class="mcr-tx"><small>Mi colección</small>' +
        '<h2 id="mcrTit">' + (n > 1 ? '¡Tienes <b>' + n + '</b> regalos!' : '¡Tienes un <b>regalo</b>!') + '</h2>' +
        '<p>' + (n > 1 ? 'Todo esto ya es tuyo.' : 'Ya es tuyo.') + '</p></div>' +
        '<button type="button" class="mcr-x" aria-label="Cerrar">' + ICO_X + '</button></div>' +
      '<div class="mcr-grid' + (n === 1 ? ' uno' : '') + '">' + tiles + '</div>' +
      '<div class="mcr-pie"><p>' + (n > 1 ? 'Toca uno para ponértelo ahora.<br>Los demás quedan guardados en tu colección.' : 'Tócalo para ponértelo ahora,<br>o recíbelo y queda en tu colección.') + '</p>' +
        '<button type="button" class="mcr-btn">' + (n > 1 ? 'Recibir todos <i>' + n + '</i>' : 'Recibir') + '</button></div></div>';
    document.body.appendChild(d);
    if (window.MCSonido && MCSonido.racha) setTimeout(function () { try { MCSonido.racha(); } catch (e) {} }, 250);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('ver'); }); });
    var hecho = false;
    function pintarPuestos() {
      [].forEach.call(d.querySelectorAll('.mcr-it'), function (b) {
        var x = POR_ID[b.getAttribute('data-id')], on = lleva(x);
        b.classList.toggle('on', on);
        b.querySelector('.mcr-usar').textContent = on ? 'Puesto' : x.espacio === 'pines' ? 'A mi vitrina' : 'Ponérmelo';
      });
    }
    function cerrar(animar) {
      if (hecho) return; hecho = true;
      marcarVistos(ids);
      document.removeEventListener('keydown', tecla);
      if (animar) d.classList.add('recibe');
      var espera = animar ? Math.min(n, 14) * 45 + 650 : 0;
      setTimeout(function () { d.classList.remove('ver'); setTimeout(function () { d.remove(); }, 260); }, espera);
    }
    function tecla(e) { if (e.key === 'Escape') cerrar(false); }
    document.addEventListener('keydown', tecla);
    d.querySelector('.mcr-btn').addEventListener('click', function () { cerrar(true); });
    d.querySelector('.mcr-x').addEventListener('click', function () { cerrar(false); });
    d.addEventListener('click', function (e) { if (e.target === d) cerrar(false); });
    d.querySelector('.mcr-grid').addEventListener('click', function (e) {
      var b = e.target.closest('.mcr-it'); if (!b || hecho) return;
      var x = POR_ID[b.getAttribute('data-id')];
      if (x.espacio !== 'pines' && lleva(x)) return;
      poner(x.espacio, x.id).then(function () { pintarPuestos(); if (alPoner) alPoner(x); }, function () { pintarPuestos(); });
      pintarPuestos();
    });
  }

  // El dibujo del marco va por encima de la foto y la desborda (alas a los lados, corona arriba).
  // En el dibujo, el borde ocupa el 60 % del centro: por eso sale un 33 % hacia cada lado.
  (function () {
    if (document.getElementById('mc-mo-css')) return;
    var st = document.createElement('style'); st.id = 'mc-mo-css';
    st.textContent = '.mc-mo{clip-path:none!important;overflow:visible!important;background:none!important}' +
      '.mc-mo::after{content:"";position:absolute;inset:-33%;background:var(--mo) center/100% 100% no-repeat;pointer-events:none;z-index:3}' +
      // El nivel, el pin y la burbuja van por encima del marco (el marco queda debajo, para todos)
      '.mc-mo~*{z-index:5!important}' +
      '.mcc-marco.mc-mo,.letra.mc-mo{position:relative}' +
      // El dibujo queda pegado a su foto aunque assets/tarjeta-jugador.css llegue tarde
      // (sin esto, al cargar, el marco salía gigante alrededor de toda la pantalla)
      '.mcj-f{position:relative}.mcj-fr.mc-mo{position:absolute;inset:0}' +
      // En Mi colección el cuadro es más chico para que entren las alas y la corona
      '.mcc-marco.mc-mo{width:52%}' +
      // En tu tarjeta de arriba (que no deja salir nada) la foto se achica para que el marco entre entero
      '[data-mc-tarjeta] .mct-caja:has(.mc-mo){width:44px!important;height:44px!important;margin:0 4px 0 12px}';
    (document.head || document.documentElement).appendChild(st);
  })();

  window.MCColeccion = {
    catalogo: CATALOGO, espacios: ESPACIOS, rareza: RAREZA, defecto: DEFECTO,
    item: function (id) { return POR_ID[id]; },
    // Lo de influencers solo lo ven los influencers (al resto ni le sale bloqueado)
    items: function (esp) { return CATALOGO.filter(function (x) { return (!esp || x.espacio === esp) && (x.regla.tipo !== 'grupo' || tiene(x.id)) && (!x.tienda || tiene(x.id)) && (x.espacio !== 'buho' || tiene(x.id)); }); },
    estado: function () { return E; },
    cargar: cargar, tiene: tiene, avance: avance, como: como, puesto: puesto, poner: poner, corona: coronaAhora, fijos: FIJOS, ocultos: function () { return OCULTOS.slice(); },
    alCambiar: function (fn) { oyentes.push(fn); },
    tarjeta: tarjeta, dibujo: dibujo, buho: buhoImg, pin: pinSvg, css: css,
    avatar: avatarSrc, avatarHtml: avatarSvg,
    piso: function (id) { return PISOS[id || puesto('escena')] || ''; },
    fondoEscena: function (id) { var x = POR_ID[id || puesto('escena')]; return x && x.espacio === 'escena' && x.img || ''; },
    escena: function (id) { var x = POR_ID[id || puesto('escena')]; return x && x.tema || POR_ID['escena-galaxia'].tema; },
    fijarFoto: function (src, letra, nombre) { miFoto = { src: /^https:\/\//.test(src || '') ? src : '', letra: letra || '', nombre: nombre || miFoto.nombre || '' }; },
    tema: function (id) { var x = POR_ID[id || puesto('racha')]; return x && x.tema || POR_ID['racha-galaxia'].tema; },
    // Imagen del fondo de perfil (solo los recursos subidos desde el panel la tienen)
    fondo: function (id) { var x = POR_ID[id || puesto('racha')]; return x && x.img || ''; },
    // Cuadro de racha: { tema: [4 colores], llama: [2 colores] }
    cuadro: function (id) { var x = POR_ID[id || puesto('cuadro')]; if (!x || x.espacio !== 'cuadro') x = POR_ID['cuadro-galaxia']; return { tema: x.tema, llama: x.llama }; },
    llama: llama, titulo: tituloHtml,
    marco: function (id) { var x = POR_ID[id || puesto('marco')]; return x && x.marco !== 'none' ? x.marco : ''; },
    // Marco con dibujo por encima de la foto (alas, corona): la imagen, o ''
    marcoImg: function (id) { var x = POR_ID[id || puesto('marco')]; return x && x.mo || ''; },
    // Pone el marco en un elemento: --m (el borde) y, si tiene dibujo, --mo y la clase mc-mo
    ponerMarco: function (el, id) {
      if (!el) return;
      var x = POR_ID[id || puesto('marco')], m = x && x.marco !== 'none' ? x.marco : '', mo = x && x.mo || '';
      if (m) el.style.setProperty('--m', m); else el.style.removeProperty('--m');
      if (mo) el.style.setProperty('--mo', 'url("' + mo + '")'); else el.style.removeProperty('--mo');
      el.classList.toggle('mc-mo', !!mo);
    },
    // Lo mismo para armar HTML: { cls, st } (clase y estilo)
    marcoAttr: function (id) {
      var x = POR_ID[id || puesto('marco')], m = x && x.marco !== 'none' ? x.marco : '', mo = x && x.mo || '';
      return { cls: mo ? ' mc-mo' : '', st: (m ? '--m:' + m + ';' : '') + (mo ? '--mo:url(&quot;' + esc(mo) + '&quot;);' : '') };
    },
    // La temporada de una semana (lunes 'AAAA-MM-DD'; sin nada, esta semana): { t, nom, sem } o null
    temporada: function (sem) { sem = sem || lunesHoy(); return TEMPORADAS.filter(function (T) { return T.sem === sem; })[0] || null; },
    // El premio de esa temporada para el rango k (0 = Bronce … 6 = Leyenda) y la pieza (foto, banner o marco)
    premioTemporada: function (T, k, pieza) { var r = TRANGOS[k]; return T && r ? POR_ID[T.t + '-' + (pieza || 'foto') + '-' + r[0]] || null : null; },
    // Color del nombre del rango con el banner que llevas (los banners de temporada lo traen), o ''
    rangoColor: function (id) { var x = POR_ID[id || puesto('racha')]; return x && x.rg || ''; },
    nuevos: nuevos, marcarVistos: marcarVistos, celebrar: celebrar, refrescar: refrescar,
    contar: function () { var n = 0; CATALOGO.forEach(function (x) { if (tiene(x.id)) n++; }); return { tengo: n, total: CATALOGO.length }; }
  };
})();
