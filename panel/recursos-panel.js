/* =========================================================
   Panel · Recursos
   Lo de Mi colección que se sube sin tocar código: fondos de perfil,
   fotos de perfil, pines, marcos, cuadros de racha y títulos.
   - La imagen se recorta al centro y se achica en el navegador
     (WebP; las que tienen partes transparentes no pierden el fondo),
     y va al Storage de Supabase (carpeta «recursos»).
   - Los colores (fondo detrás de la foto, círculo del pin) se sacan
     de la imagen; los marcos sin imagen y los cuadros de racha se
     arman con colores.
   - Se gana con las reglas de Mi colección: para todos, racha,
     rango en una semana, solo influencers (64-influencers.sql) o regalo (a todos, por ID o por correo; uno solo o en paquete).
   Datos: supabase/40-recursos.sql y 41-recursos-coleccion.sql
   (guardar_recurso, recursos_admin, borrar_recurso) y 62-regalar-paquete.sql (regalar_items: uno o varios, a todos, por ID o por correo).
   ========================================================= */
const REC = { lista: [], editando: null, img: null, tipo: 'racha', marcoCon: 'colores', regla: 'gratis', para: 'todos', borrar: null, regalar: false, sel: [], rgPara: 'ids', filtro: '' };
// Cada tipo: tamaño de la imagen (w×h) y dónde sale
const REC_TIPOS = {
  racha: { nom: 'Banner', plural: 'Banners', w: 1200, h: 300, img: true, donde: '<b>Mi colección → Banners</b>, en la tarjeta del perfil y en la de arriba de la web.', medida: 'horizontal 4:1, ideal 1200×300 o más grande', ej: 'Atardecer en Huacho' },
  avatar: { nom: 'Foto de perfil', plural: 'Fotos', w: 512, h: 512, img: true, donde: '<b>Mi colección → Perfil</b>: es la foto del alumno en su tarjeta, los tops y los duelos.', medida: 'cuadrada, ideal 512×512; si es PNG sin fondo se ve encima del fondo del alumno', ej: 'Búho ingeniero' },
  pines: { nom: 'Pin', plural: 'Pines', w: 256, h: 256, img: true, donde: '<b>Mi colección → Pines</b>: va en la vitrina del perfil (hasta 3) y en la tarjeta.', medida: 'cuadrada, ideal 256×256 y mejor PNG sin fondo; puede ir dentro de un círculo de sus colores o suelto', ej: 'Ingresante 2027' },
  marco: { nom: 'Marco', plural: 'Marcos', w: 400, h: 400, img: 'opcional', donde: '<b>Mi colección → Marcos</b>: el borde de la foto en la tarjeta y el perfil.', medida: 'una textura cuadrada (oro, madera, mármol…); se ve solo el borde', ej: 'Esmeralda' },
  cuadro: { nom: 'Cuadro de racha', plural: 'Rachas', donde: '<b>Mi colección → Racha</b>: el cuadro de la racha en el perfil.', ej: 'Fuego verde' },
  escena: { nom: 'Escenario', plural: 'Escenarios', w: 1200, h: 900, img: true, donde: '<b>Mi colección → Escenarios</b>: es el fondo completo del búho en el inicio (cielo y piso).', medida: 'horizontal 4:3, ideal 1200×900; deja el piso abajo al centro, ahí se para el búho', ej: 'Navidad nevada' },
  titulo: { nom: 'Título', plural: 'Títulos', donde: '<b>Mi colección → Títulos</b>: sale debajo del nombre en la tarjeta y el perfil.', ej: 'Rey del álgebra' }
};
const recTipo = () => REC_TIPOS[REC.tipo];
const REC_RAREZA = {
  comun: { nom: 'Común', c: '#A99FC8' }, raro: { nom: 'Raro', c: '#1CB0F6' }, epico: { nom: 'Épico', c: '#CE82FF' },
  legendario: { nom: 'Legendario', c: '#FFC800' }, evento: { nom: 'Evento', c: '#FF4B4B' }
};
// XP en una semana de cada premio por rango (los mismos de assets/coleccion.js y supabase/96-rangos-premios.sql).
// 0..4 son los de antes (solo salen si un recurso ya los usa); 5..11 son los rangos de ahora, cada uno desde su nivel I.
const REC_RANGO_XP = [20, 1500, 4000, 8000, 12000, 20, 900, 2300, 4700, 9000, 16000, 50000];
const REC_RANGO_NUEVOS = [5, 6, 7, 8, 9, 10, 11];
const recRango = n => window.MCRango ? MCRango.nombre(MCRango.nivel(REC_RANGO_XP[n])) : 'Rango ' + (n + 1);

(function estilosRecursos() {
  const st = document.createElement('style');
  st.textContent = `
  .btn-ghost.en-tienda { border-color: #C64DF0; color: #E7A6FF; }
  .rec-vt { width: min(400px, calc(100vw - 28px)); max-height: calc(100dvh - 28px); margin: auto; padding: 0; border: 2px solid #2C2549; border-bottom-width: 5px; border-radius: 22px; background: #151127; color: #EEEAF7; font-family: 'Nunito', 'Inter', sans-serif; overflow: auto; }
  .rec-vt::backdrop { background: rgba(6,4,14,.72); }
  .rec-vt form { position: relative; display: flex; flex-direction: column; padding: 20px; }
  .rec-vt .x { position: absolute; top: 12px; right: 12px; width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: 12px; background: none; color: #A99FC8; cursor: pointer; }
  .rec-vt .x:hover { background: #1D1834; color: #EEEAF7; }
  .rec-vt .x svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; }
  .rec-vt .cab { display: flex; align-items: center; gap: 14px; padding-right: 24px; margin-bottom: 18px; }
  .rec-vt .dib { flex: none; width: 104px; height: 116px; display: grid; place-items: center; overflow: hidden; border-radius: 16px; background: #1D1834; border: 2px solid color-mix(in srgb, var(--c) 55%, transparent); }
  .rec-vt .dib .mcc-dib { display: grid; place-items: center; width: 100%; height: 100%; }
  .rec-vt .dib .mcc-dib img { max-width: 92px; max-height: 104px; object-fit: contain; }
  .rec-vt .dib .ban { width: 100%; height: 26px; background: center/cover; }
  .rec-vt h3 { margin: 0 0 8px; font-size: 21px; font-weight: 900; line-height: 1.15; overflow-wrap: anywhere; }
  .rec-vt .est { display: inline-flex; white-space: nowrap; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 800; color: #A99FC8; }
  .rec-vt .est.si { color: #E7A6FF; }
  .rec-vt .est .dia { width: 15px; height: 15px; }
  .rec-vt label { font-size: 14px; font-weight: 800; margin-bottom: 7px; }
  .rec-vt .campo { display: flex; align-items: center; gap: 10px; padding: 0 14px; border: 2px solid #2F284E; border-radius: 14px; background: #0E0B1D; }
  .rec-vt .campo:focus-within { border-color: #C6E000; }
  .rec-vt .campo .dia { flex: none; width: 24px; height: 24px; }
  .rec-vt .campo input { flex: 1; min-width: 0; height: 52px; border: 0; outline: 0; background: none; color: inherit; font: 900 22px 'Nunito', 'Inter', sans-serif; }
  .rec-vt .campo input::placeholder { color: #8078A0; font-weight: 700; font-size: 17px; }
  .rec-vt .rap { display: grid; grid-template-columns: 1.4fr repeat(4, 1fr); gap: 7px; margin: 10px 0 18px; }
  .rec-vt .rap button { min-height: 42px; padding: 0 4px; border: 2px solid #2F284E; border-radius: 12px; background: #1D1834; color: #D8D2EA; font: 800 14px 'Nunito', 'Inter', sans-serif; cursor: pointer; }
  .rec-vt .rap button:hover { border-color: #C6E000; }
  .rec-vt .rap button.on { background: #C6E000; border-color: #C6E000; color: #151A03; }
  .rec-vt .err { margin: -6px 0 14px; font-size: 13.5px; font-weight: 700; color: #ff8a8a; }
  .rec-vt .btn-main { width: 100%; min-height: 50px; font-size: 15px; }
  .rec-vt .quitar { min-height: 46px; margin-top: 10px; border: 2px solid rgba(224,60,60,.5); border-radius: 14px; background: none; color: #ff8a8a; font: 800 14.5px 'Nunito', 'Inter', sans-serif; cursor: pointer; }
  .rec-vt .quitar:hover { background: rgba(224,60,60,.12); }
  .rec-vt button:disabled { opacity: .5; cursor: not-allowed; }
  .rec-vt button:focus-visible { outline: 3px solid #C6E000; outline-offset: 2px; }
  .rec-vt .nota { margin: 10px 0 0; font-size: 13px; line-height: 1.45; font-weight: 600; color: #A99FC8; text-align: center; }
  .rec-vt .cab + .nota { margin: 0 0 6px; font-size: 14.5px; text-align: left; }
  html[data-modo="claro"] .btn-ghost.en-tienda { border-color: #A928D4 !important; color: #8A1BB0 !important; }
  html[data-modo="claro"] .rec-vt { background: #FFFFFF; border-color: #E2E4E8; color: #13322C; }
  html[data-modo="claro"] .rec-vt :is(h3, label) { color: #13322C; }
  html[data-modo="claro"] .rec-vt :is(.est, .nota, .x) { color: #3D4F4A; }
  html[data-modo="claro"] .rec-vt .est.si { color: #8A1BB0; }
  html[data-modo="claro"] .rec-vt .x:hover { background: #F3F4F6; }
  html[data-modo="claro"] .rec-vt .dib { background: #F3F4F6; }
  html[data-modo="claro"] .rec-vt .campo { background: #FFFFFF; border-color: #C9CED6; }
  html[data-modo="claro"] .rec-vt .campo:focus-within { border-color: #16A82B; }
  html[data-modo="claro"] .rec-vt .campo input { background: none !important; border: 0 !important; color: #13322C !important; }
  html[data-modo="claro"] .rec-vt .campo input::placeholder { color: #5B6B67; }
  html[data-modo="claro"] .rec-vt .rap button { background: #F3F4F6; border-color: #E2E4E8; color: #13322C; }
  html[data-modo="claro"] .rec-vt .rap button.on { background: #16A82B; border-color: #16A82B; color: #FFFFFF; }
  html[data-modo="claro"] .rec-vt :is(.err, .quitar) { color: #C22525; }
  html[data-modo="claro"] .rec-vt button:focus-visible { outline-color: #16A82B; }
  .rec-zona { position: relative; display: grid; place-items: center; aspect-ratio: 4 / 1; min-height: 90px; border-radius: 14px; border: 2px dashed #3A3260; background: #0f0b1e; color: var(--text-dim); font: 800 13px/1.4 Nunito, sans-serif; text-align: center; cursor: pointer; overflow: hidden; padding: 10px; }
  .rec-zona.sobre { border-color: var(--accent); color: var(--accent); }
  .rec-zona input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
  .rec-vista { position: relative; aspect-ratio: 4 / 1; border-radius: 14px; overflow: hidden; background: #0f0b1e center / cover no-repeat; }
  .rec-vista .tj { position: absolute; left: 4%; top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 10px; }
  .rec-vista .tj i { width: 46px; height: 46px; border-radius: 12px; border: 3px solid #FFC800; background: radial-gradient(120% 120% at 80% 0%, var(--f1), var(--f2) 70%, #0d0820) center / cover; }
  .rec-vista .tj b { display: block; font: 800 20px/1 "Barlow Condensed", "Arial Narrow", sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #fff; text-shadow: 0 2px 6px rgba(0,0,0,.5); }
  .rec-vista .tj small { display: block; font: 800 12px/1 "Barlow Condensed", "Arial Narrow", sans-serif; letter-spacing: .06em; text-transform: uppercase; color: #e6e0ff; margin-top: 4px; }
  .rec-vista .x { position: absolute; right: 8px; top: 8px; padding: 5px 9px; border-radius: 9px; border: 0; background: rgba(0,0,0,.55); color: #fff; font: 800 12px Nunito, sans-serif; cursor: pointer; }
  .rec-info { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; font: 700 12px Nunito, sans-serif; color: var(--text-faint); }
  .rec-info span.c { width: 18px; height: 18px; border-radius: 6px; border: 2px solid rgba(255,255,255,.15); }
  .rec-form textarea.inp { min-height: 74px; resize: vertical; font-family: inherit; line-height: 1.45; }
  .rec-sub { margin-top: 10px; padding: 12px; border-radius: 14px; background: rgba(255,255,255,.03); border: 2px solid #2A2346; }
  .rec-sub label:first-child, .rec-sub .agp-l:first-child { margin-top: 0; }
  .rec-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
  .rec-it { border: 2px solid #2A2346; border-bottom-width: 4px; border-radius: 16px; background: var(--surface); overflow: hidden; }
  .rec-it.oculto { opacity: .55; }
  .rec-it .im { aspect-ratio: 4 / 1; background: #0f0b1e center / cover no-repeat; }
  .rec-it .tx { padding: 10px 12px 4px; }
  .rec-it .tx b { display: block; font: 900 15px Nunito, sans-serif; overflow-wrap: anywhere; }
  .rec-it .tx small { display: block; color: var(--text-dim); font-size: 12.5px; margin-top: 2px; }
  .rec-it .tag { display: inline-block; margin-top: 6px; margin-right: 4px; font: 900 10.5px Nunito, sans-serif; letter-spacing: .06em; text-transform: uppercase; border-radius: 8px; padding: 3px 7px; color: var(--c); background: color-mix(in srgb, var(--c) 16%, transparent); }
  .rec-it .bts { display: flex; gap: 6px; flex-wrap: wrap; padding: 8px 12px 12px; }
  .rec-it .bts .btn-ghost { padding: 6px 10px; font-size: 12.5px; }
  .rec-it .bts .btn-ghost.rojo { color: var(--red); border-color: rgba(224,60,60,.4); }
  .rec-it .rg { padding: 0 12px 12px; }
  .rec-it .im.fijo { background: radial-gradient(circle at 50% 50%, rgba(var(--rc),.28), #0f0b1e 70%); }
  /* De la web: el dibujo de Mi colección (cuadrado y a todo el ancho allá) entra completo en su recuadro, sin tapar el nombre */
  .rec-it .im.mini.fijo { height: 124px; padding: 10px 12px; overflow: hidden; }
  .rec-it .im.fijo .mcc-dib { width: 104px; height: 104px; flex: none; aspect-ratio: auto; }
  .rec-it .im.fijo .mcc-dib > * { max-height: 100%; }
  .rec-it .im.fijo .mcc-dib > img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
  .rec-it .im.fijo.ancho .mcc-dib { width: 100%; max-width: 330px; }
  .rec-it .im.fijo :is(.mcc-fp, .mcc-cr) { aspect-ratio: auto; height: auto; }
  .rec-it .im.fijo .mcc-fp-c { width: 100%; }
  .rec-it .im.fijo.cuadro .mcc-dib { width: 170px; }
  .rec-it .im.fijo.escena { padding: 0; }
  .rec-it .im.fijo.escena .mcc-dib { width: 100%; height: 100%; }
  .rec-it .im.fijo.escena .mcc-esc { width: 144px; height: 100%; aspect-ratio: auto; border-radius: 0; }
  .rec-sep { grid-column: 1 / -1; margin: 10px 0 0; font: 1000 12px Nunito, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: var(--text-dim); }
  .rec-sep small { display: block; letter-spacing: 0; text-transform: none; font-weight: 700; margin-top: 2px; }
  .rec-it .tx .sel { float: right; display: inline-flex; align-items: center; gap: 6px; font: 800 12px Nunito, sans-serif; color: var(--text-dim); cursor: pointer; margin-left: 8px; }
  .rec-it .tx .sel input { width: 20px; height: 20px; accent-color: #C6E000; cursor: pointer; }
  .rec-it.elegido { border-color: rgba(198,224,0,.6); border-bottom-color: #8fa300; }
  .rec-rgbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; padding: 10px 12px; border: 2px solid #2A2346; border-radius: 14px; background: var(--surface); }
  .rec-rgbar .n { font: 800 13px Nunito, sans-serif; color: var(--text-dim); margin-right: auto; }
  .rec-rgbar .btn-ghost, .rec-rgbar .btn-main { padding: 7px 12px; font-size: 12.5px; }
  .rec-rgcaja { margin: -4px 0 14px; padding: 14px; border: 2px solid rgba(198,224,0,.45); border-bottom-width: 4px; border-radius: 16px; background: var(--surface); }
  .rec-rgcaja .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .rec-rgcaja .chips span { font: 800 12px Nunito, sans-serif; border-radius: 10px; padding: 4px 9px; background: rgba(198,224,0,.12); color: #C6E000; }
  .rec-rgcaja textarea.inp { min-height: 64px; font-family: inherit; }
  .rec-rgcaja .inp { margin: 8px 0; }
  .rec-it .rg textarea.inp { min-height: 60px; font-family: inherit; }
  .rec-it .rg .inp { margin-bottom: 8px; }
  .rec-vacio { padding: 18px; border-radius: 16px; border: 2px dashed #2A2346; color: var(--text-dim); font: 700 13.5px/1.5 Nunito, sans-serif; text-align: center; }
  @media (max-width: 560px) { .rec-vista .tj { gap: 7px; } .rec-vista .tj i { width: 30px; height: 30px; border-width: 2px; border-radius: 8px; } .rec-vista .tj b { font-size: 14px; } .rec-vista .tj small { font-size: 9.5px; } .rec-vista .x { top: auto; bottom: 6px; right: 6px; padding: 3px 7px; font-size: 11px; } }
  #tab-recursos h2.rec-h { font: 900 17px Nunito, sans-serif; margin: 6px 0 10px; }
  .rec-zona.cuadrada { aspect-ratio: auto; min-height: 150px; }
  .rec-mini { position: relative; display: flex; align-items: center; justify-content: center; gap: 22px; flex-wrap: wrap; min-height: 150px; padding: 16px; border-radius: 14px; background: radial-gradient(120% 120% at 50% 0%, #2a1f55, #0f0b1e 70%); }
  .rec-mini .x { position: absolute; right: 8px; top: 8px; padding: 5px 9px; border-radius: 9px; border: 0; background: rgba(0,0,0,.55); color: #fff; font: 800 12px Nunito, sans-serif; cursor: pointer; }
  .rec-mini .pie { display: block; margin-top: 6px; font: 800 11px Nunito, sans-serif; color: var(--text-dim); text-align: center; }
  .rec-av { width: 96px; height: 96px; border-radius: 22%; overflow: hidden; display: grid; place-items: center; background: radial-gradient(120% 120% at 80% 0%, var(--f1, #5b34b8), var(--f2, #1a0f40) 70%, #0d0820); box-shadow: inset 0 -5px 0 rgba(0,0,0,.25); }
  .rec-av img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rec-esc { position: relative; display: block; width: 240px; aspect-ratio: 4/3; border-radius: 14px; overflow: hidden; background: #1a0f40 center bottom/cover; box-shadow: inset 0 -5px 0 rgba(0,0,0,.25); }
  .rec-esc.chico { width: 120px; }
  .rec-esc img { position: absolute; left: 50%; bottom: 14%; width: 30%; translate: -50% 0; filter: drop-shadow(0 4px 4px rgba(0,0,0,.4)); }
  .rec-av.chico { width: 46px; height: 46px; border-radius: 12px; }
  .rec-pin { width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.25), transparent 45%), var(--pf); border: 5px solid var(--pb); box-shadow: inset 0 -6px 0 rgba(0,0,0,.25), 0 4px 0 rgba(0,0,0,.3); }
  .rec-pin img { width: 68%; height: 68%; object-fit: contain; display: block; }
  .rec-pin.chico { width: 46px; height: 46px; border-width: 3px; }
  .rec-pin.suelto { background: none; border: 0; box-shadow: none; border-radius: 0; filter: drop-shadow(0 3px 0 rgba(0,0,0,.35)); }
  .rec-pin.suelto img { width: 100%; height: 100%; }
  .rec-fondo { display: flex; justify-content: center; gap: 8px; margin-top: 10px; }
  .rec-fondo button { padding: 7px 12px; border-radius: 10px; border: 2px solid var(--border, #2A2346); background: transparent; color: var(--text, #fff); font: 800 12.5px Nunito, sans-serif; cursor: pointer; }
  .rec-fondo button.on { border-color: #C6E000; color: #C6E000; }
  .rec-marco { width: 104px; height: 104px; border-radius: 30%; padding: 7px; background: var(--m); }
  .rec-marco > span { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 26%; background: radial-gradient(120% 120% at 80% 0%, #5b34b8, #1a0f40 70%, #0d0820); color: #fff; font: 900 34px Nunito, sans-serif; }
  .rec-cr { display: flex; align-items: center; gap: 8px; width: 210px; padding: 14px 14px; border-radius: 14px; color: #fff; background: linear-gradient(135deg, var(--r1), var(--r2)); border: 2px solid var(--rb); border-bottom: 4px solid var(--rd); }
  .rec-cr svg { width: 28px; height: 32px; flex: none; }
  .rec-cr b { font: 900 30px/1 "Barlow Condensed", "Arial Narrow", sans-serif; margin-right: auto; }
  .rec-cr i { width: 12px; height: 12px; border-radius: 50%; background: rgba(0,0,0,.25); border: 2px solid rgba(255,255,255,.3); }
  .rec-tit { display: inline-block; font: 1000 14px Nunito, sans-serif; color: var(--c); background: color-mix(in srgb, var(--c) 12%, transparent); border: 1.5px solid color-mix(in srgb, var(--c) 55%, transparent); border-radius: 999px; padding: 6px 12px; max-width: 100%; overflow-wrap: anywhere; }
  .rec-cols { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 4px; }
  .rec-cols label { margin: 0; display: flex; align-items: center; gap: 8px; font: 800 13px Nunito, sans-serif; color: var(--text-dim); }
  .rec-cols input[type=color] { width: 44px; height: 34px; padding: 0; border: 2px solid #2F284E; border-radius: 9px; background: none; cursor: pointer; }
  .rec-it .im.mini { aspect-ratio: auto; height: 96px; display: flex; align-items: center; justify-content: center; background: radial-gradient(120% 120% at 50% 0%, #2a1f55, #0f0b1e 70%); }
  .rec-it .im.mini .rec-av, .rec-it .im.mini .rec-pin, .rec-it .im.mini .rec-marco { width: 64px; height: 64px; }
  .rec-it .im.mini .rec-marco { padding: 5px; }
  .rec-it .im.mini .rec-marco > span { font-size: 22px; }
  .rec-it .im.mini .rec-cr { width: 170px; padding: 10px 12px; }
  .rec-it .im.mini .rec-cr b { font-size: 24px; }
  .rec-it .im.mini .rec-cr svg { width: 22px; height: 26px; }`;
  document.head.appendChild(st);
})();

/* ---------- Imagen: recorte 4:1, WebP y colores ---------- */
const recHex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const recMezcla = (c, k) => c.map(v => v * (1 - k));
// Colores del fondo: [principal vivo, medio, borde, oscuro] (el mismo orden que los fondos de assets/coleccion.js)
function recColores(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h).data, cols = 8, suma = [], todo = [0, 0, 0];
  for (let i = 0; i < cols; i++) suma.push([0, 0, 0, 0]);
  for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) {
    const k = (y * w + x) * 4, s = suma[Math.min(cols - 1, Math.floor(x / w * cols))];
    if (d[k + 3] < 128) continue; // lo transparente no cuenta
    s[0] += d[k]; s[1] += d[k + 1]; s[2] += d[k + 2]; s[3]++;
  }
  let vivo = null, mejor = -1;
  const llenas = suma.filter(s => s[3]);
  if (!llenas.length) return ['#5b34b8', '#241452', '#4a2a9a', '#1a0f40'];
  llenas.forEach(s => {
    const c = [s[0] / s[3], s[1] / s[3], s[2] / s[3]];
    todo[0] += c[0] / llenas.length; todo[1] += c[1] / llenas.length; todo[2] += c[2] / llenas.length;
    const sat = Math.max(...c) - Math.min(...c), luz = (Math.max(...c) + Math.min(...c)) / 2;
    const puntos = sat - Math.abs(luz - 140) * .35;
    if (puntos > mejor) { mejor = puntos; vivo = c; }
  });
  return [recHex(...vivo), recHex(...recMezcla(todo, .35)), recHex(...recMezcla(vivo, .15)), recHex(...recMezcla(todo, .62))];
}
async function recPreparar(file, W, H) {
  if (!file || !/^image\//.test(file.type)) throw new Error('Ese archivo no es una imagen');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('No se pudo leer la imagen')); i.src = url; });
    const iw = img.naturalWidth, ih = img.naturalHeight, k = W / H;
    // Recorte al centro, como se ve en la web
    let sw = iw, sh = iw / k;
    if (sh > ih) { sh = ih; sw = ih * k; }
    // Si es más chica que el tamaño final no se agranda (solo se recorta)
    const f = Math.min(1, sw / W), cw = Math.round(W * f), ch = Math.round(H * f);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, cw, ch);
    const tema = recColores(ctx, cw, ch);
    // WebP guarda lo transparente; si el navegador no lo hace, PNG (con transparencia) o JPG
    const d = ctx.getImageData(0, 0, cw, ch).data;
    let alfa = false;
    for (let i = 3; i < d.length; i += 16) if (d[i] < 250) { alfa = true; break; }
    let blob = await canvasABlob(c, 'image/webp', 0.82), ext = 'webp';
    if (!blob || blob.type !== 'image/webp') { blob = alfa ? await canvasABlob(c, 'image/png') : await canvasABlob(c, 'image/jpeg', 0.85); ext = alfa ? 'png' : 'jpg'; }
    if (blob.size > 500000) throw new Error('La imagen sigue muy pesada; prueba con otra');
    return { blob, ext, tema, alfa, url: URL.createObjectURL(blob), kb: Math.round(blob.size / 1024), chica: sw < W * .75 };
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- Colores a mano (marcos y cuadros de racha) ---------- */
const recRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const recOscuro = (h, k) => recHex(...recMezcla(recRgb(h), k));
const recClaro = (h, k) => recHex(...recRgb(h).map(v => v + (255 - v) * k));
// Cuadro de racha: [arriba, abajo del degradado, borde, borde de abajo] como los de assets/coleccion.js
const recTemaCuadro = c => [c, recOscuro(c, .25), recOscuro(c, .18), recOscuro(c, .42)];
const recLlama = f => [f, recClaro(f, .7)];
const REC_COL_DEF = { marco: ['#7DF9C2', '#14C46A', '#0B6B4A'], cuadro: ['#14C46A', '#FFC800'] };
function recColoresDe(e) {
  if (e && e.espacio === 'marco' && Array.isArray(e.tema)) return e.tema.slice();
  if (e && e.espacio === 'cuadro' && Array.isArray(e.tema)) return [e.tema[0], (e.llama || [])[0] || '#FFC800'];
  return REC_COL_DEF[REC.tipo] ? REC_COL_DEF[REC.tipo].slice() : [];
}
const recFuegoSvg = l => `<svg viewBox="0 0 32 36" aria-hidden="true"><path fill="${l[0]}" d="M16 1.5c1.2 4.6 7.6 8.2 9.6 13.6 2.6 7-1.6 17.4-9.6 17.4S3.8 24.9 6.1 17.6c1-3.2 3.3-5.3 4.9-6.9.2 2.8 1.4 4.6 3 5.2C13.3 10.6 14 6 16 1.5z"/><path fill="${l[1]}" d="M16.3 15.5c.6 2.4 4.5 4.4 4.5 8.6a4.8 4.8 0 0 1-9.6 0c0-2 1-3.4 2.1-4.4.2 1.4.8 2.3 1.6 2.6-.4-2.4 0-4.6 1.4-6.8z"/></svg>`;

/* ---------- Dibujos (como salen en Mi colección) ---------- */
// x: { espacio, img, tema, llama, nom, rareza }; chico para la lista
// Pin "sin círculo": se muestra solo la imagen (PNG transparente). Se marca en el nombre del archivo (-suelto), así no hace falta SQL
function recPinSuelto(x) { return x.suelto != null ? !!x.suelto : /-suelto\.[a-z]+$/.test(x.img || ''); }
function recDibujo(x, chico) {
  const ch = chico ? ' chico' : '';
  if (x.espacio === 'avatar') return `<span class="rec-av${ch}"><img src="${esc(x.img)}" alt=""></span>`;
  if (x.espacio === 'pines') return `<span class="rec-pin${ch}${recPinSuelto(x) ? ' suelto' : ''}" style="--pf:${x.tema[3]};--pb:${x.tema[0]}"><img src="${esc(x.img)}" alt=""></span>`;
  if (x.espacio === 'marco') {
    const m = x.img ? `url(${x.img}) center/cover` : `conic-gradient(from 200deg,${x.tema[0]},${x.tema[1]},${x.tema[2]},${x.tema[0]})`;
    return `<span class="rec-marco" style="--m:${esc(m)}"><span>J</span></span>`;
  }
  if (x.espacio === 'escena') return `<span class="rec-esc${ch}" style="background-image:url(&quot;${esc(x.img)}&quot;)"><img src="../assets/buho/avatar/clasico-cuerpo.webp" alt=""></span>`;
  if (x.espacio === 'cuadro') return `<span class="rec-cr" style="--r1:${x.tema[0]};--r2:${x.tema[1]};--rb:${x.tema[2]};--rd:${x.tema[3]}">${recFuegoSvg(x.llama)}<b>7</b><i></i><i></i><i></i></span>`;
  if (x.espacio === 'titulo') return `<span class="rec-tit" style="--c:${(REC_RAREZA[x.rareza] || REC_RAREZA.comun).c}">★ ${esc(x.nom || 'Tu título')}</span>`;
  return '';
}

/* ---------- Carga ---------- */
async function cargarRecursos(soloLista) {
  const caja = $('recCuerpo');
  let cliente;
  try { cliente = await MCAuth.listo; }
  catch (e) { caja.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  if (!MCAuth.usuario()) {
    caja.innerHTML = `<div class="state-msg al-login">Entra con tu cuenta de Google de administrador.
      <button class="btn-main" type="button" id="recEntrar">Entrar con Google</button></div>`;
    $('recEntrar').addEventListener('click', () => MCAuth.entrarGoogle());
    return;
  }
  const r = await cliente.rpc('recursos_admin');
  if (r.error) {
    caja.innerHTML = /no autorizado/i.test(r.error.message || '') ? '<div class="state-msg error">Tu cuenta no tiene permiso para subir recursos.</div>'
      : `<div class="state-msg error">No se pudieron leer los recursos. ¿Ya corriste <b>supabase/40-recursos.sql</b>?<br><small>${esc(r.error.message || '')}</small></div>`;
    return;
  }
  REC.lista = (r.data || []).concat(await recFijos());
  // Precios de la Tienda → Personajes y skins (supabase/170-tienda-skins.sql); sin la columna, queda vacío
  REC.precios = {};
  try {
    const pr = await cliente.from('coleccion_item').select('id,precio').not('precio', 'is', null);
    if (!pr.error) (pr.data || []).forEach(x => { REC.precios[x.id] = x.precio; });
  } catch (e) {}
  if (soloLista === true && $('recListaC')) recPintarLista(); else pintarRecursos();
}

// Lo que ya viene en la web (búhos, escenarios, pines como las coronas…): sale en la lista para regalarlo.
// Se dibuja con assets/coleccion.js, que se carga la primera vez.
// Los búhos se ven en dos filtros: Personajes (Nova, Astra…) y Skins (nombre de dos palabras: Nova Urbano, Nova Navideño…)
const REC_EXTRA = { buho: { nom: 'Búho', plural: 'Búhos' }, pj: { nom: 'Personaje', plural: 'Personajes' }, skin: { nom: 'Skin', plural: 'Skins' }, escena: { nom: 'Escenario', plural: 'Escenarios' } };
const recTipoDe = k => REC_TIPOS[k] || REC_EXTRA[k] || { nom: k, plural: k };
// Lo eliminado de la web (supabase/66-eliminar-de-la-web.sql) sale apagado, con «Restaurar».
async function recFijos() {
  const C = window.MCColeccion || await new Promise(ok => {
    const s = document.createElement('script'); s.src = '../assets/coleccion.js?v=229';
    s.onload = () => { try { MCColeccion.css(); ok(MCColeccion); } catch (e) { ok(null); } };
    s.onerror = () => ok(null);
    document.head.appendChild(s);
  });
  if (!C) return [];
  let fuera = [];
  try {
    const c = await MCAuth.listo;
    const r = await c.from('coleccion_item').select('id').eq('recurso', false).eq('visible', false);
    if (!r.error) fuera = (r.data || []).map(x => x.id);
  } catch (e) {}
  const def = Object.values(C.defecto).filter(x => typeof x === 'string').concat('avatar-buho');
  return (C.fijos || C.catalogo || []).filter(x => !x.recurso)
    .map(x => ({ id: x.id, espacio: x.espacio, nom: x.nom, rareza: x.rareza, regla: x.regla, visible: !fuera.includes(x.id), fijo: true, defecto: def.includes(x.id) }));
}

function recReglaTxt(g) {
  g = g || {};
  if (g.tipo === 'top') return 'Top global · ' + g.n + '.º puesto (se pone sola desde el martes)';
  if (g.tipo === 'evento') return 'Evento: ' + g.evento;
  if (g.tipo === 'gratis') return 'Para todos';
  if (g.tipo === 'racha') return 'Racha de ' + g.n + ' días';
  if (g.tipo === 'rango') return 'Llegar a ' + recRango(g.n) + ' en una semana';
  if (g.tipo === 'grupo') return 'Solo influencers';
  return 'Regalo';
}
// Se puede regalar: no lo de «Para todos» (ya lo tienen) ni lo de influencers (va con el grupo)
const recRegalable = x => !!x.regla && x.visible !== false && !['gratis', 'grupo'].includes(x.regla.tipo);

/* ---------- Formulario ---------- */
function recFormHtml() {
  const e = REC.editando, T = recTipo();
  const tit = e ? 'Editar «' + esc(e.nom) + '»' : 'Nuevo: ' + T.nom.toLowerCase();
  return `<div class="agp-form rec-form" id="recForm">
    ${e ? '' : `<span class="agp-l" style="margin-top:0">Qué quieres subir</span>
    <div class="agp-ops" id="recTipos">${Object.keys(REC_TIPOS).map(k => `<button type="button" class="agp-op${k === REC.tipo ? ' on' : ''}" data-t="${k}">${REC_TIPOS[k].nom}</button>`).join('')}</div>`}
    <h3${e ? '' : ' style="margin-top:16px"'}>${tit}</h3>
    <p class="hint">Sale en ${T.donde}</p>
    ${REC.tipo === 'marco' ? `<span class="agp-l">Cómo es el marco</span>
    <div class="agp-ops" id="recMarcoCon">
      <button type="button" class="agp-op${REC.marcoCon === 'colores' ? ' on' : ''}" data-m="colores">Degradado de colores</button>
      <button type="button" class="agp-op${REC.marcoCon === 'imagen' ? ' on' : ''}" data-m="imagen">Con una imagen</button>
    </div>` : ''}
    ${recConImagen() ? `<span class="agp-l">Imagen (${T.medida})</span>` : REC.tipo === 'titulo' ? '' : '<span class="agp-l">Colores</span>'}
    <div id="recImg"></div>
    <div class="agp-2">
      <div><label for="recNom">${REC.tipo === 'titulo' ? 'Título (lo que se lee)' : 'Nombre'}</label><input class="inp" id="recNom" maxlength="40" placeholder="Ej.: ${esc(T.ej)}"></div>
      <div><label for="recRareza">Rareza</label><select class="inp" id="recRareza">${Object.keys(REC_RAREZA).map(k => `<option value="${k}">${REC_RAREZA[k].nom}</option>`).join('')}</select></div>
    </div>
    <label for="recDesc">Descripción (opcional)</label>
    <input class="inp" id="recDesc" maxlength="140" placeholder="Ej.: Para los que llegaron a 30 días de racha.">
    <span class="agp-l">Cómo se gana</span>
    <div class="agp-ops" id="recReglas">
      <button type="button" class="agp-op" data-r="gratis">Para todos</button>
      <button type="button" class="agp-op" data-r="regalo">Regalo</button>
      <button type="button" class="agp-op" data-r="racha">Racha</button>
      <button type="button" class="agp-op" data-r="rango">Rango semanal</button>
      <button type="button" class="agp-op" data-r="grupo">Solo influencers</button>
    </div>
    <div class="rec-sub" id="recSub"></div>
    <label class="tmp-sw" style="display:flex;align-items:center;gap:12px;margin-top:16px;cursor:pointer;font:800 14px Nunito,sans-serif">
      <input type="checkbox" id="recVisible" style="width:20px;height:20px;accent-color:#C6E000"><span>Que se vea en Mi colección<small style="display:block;color:var(--text-dim);font-weight:700;font-size:12px">Apágalo para prepararlo antes y mostrarlo después.</small></span></label>
    <div class="agp-acc">
      <button class="btn-main" type="button" id="recGuardar">${e ? 'Guardar cambios' : 'Publicar ' + T.nom.toLowerCase()}</button>
      ${e ? '<button class="btn-ghost" type="button" id="recCancelar">Cancelar</button>' : ''}
    </div>
  </div>`;
}
// ¿Este recurso va con imagen? (los marcos pueden ir con imagen o con colores)
const recConImagen = () => REC.tipo === 'marco' ? REC.marcoCon === 'imagen' : !!recTipo().img;

function recSubHtml() {
  const e = REC.editando, g = e ? e.regla || {} : {};
  if (REC.regla === 'gratis') return '<p class="hint" style="margin:0">Lo tienen todos los alumnos desde que lo publicas, también los que se registren después.</p>';
  if (REC.regla === 'racha') return `<label for="recN">Días de racha</label><input class="inp" id="recN" type="number" min="1" max="1000" value="${g.tipo === 'racha' ? g.n : 7}">
    <p class="hint" style="margin:8px 0 0">Lo gana solo quien llega (o ya llegó) a esa racha. Al ganarlo le sale la celebración.</p>`;
  if (REC.regla === 'grupo') return '<p class="hint" style="margin:0">Lo tienen los alumnos que pongas en <b>Panel → Influencers</b>, solo mientras estén ahí. Cuando agregas a alguien le llega en un sobre; si lo quitas, se le quita y vuelve a lo que usaba antes.' + (e && e.regla && e.regla.tipo === 'grupo' ? '' : ' Al publicarlo, a los influencers de ahora les llega en un sobre.') + '</p>';
  if (REC.regla === 'rango') return `<label for="recRg">Rango</label><select class="inp" id="recRg">${(g.tipo === 'rango' && +g.n < 5 ? [+g.n] : []).concat(REC_RANGO_NUEVOS).map(i => `<option value="${i}"${g.tipo === 'rango' && +g.n === i ? ' selected' : ''}>${esc(recRango(i))} (${REC_RANGO_XP[i].toLocaleString('es-PE')} XP en una semana)${i < 5 ? ' · antiguo' : ''}</option>`).join('')}</select>
    <p class="hint" style="margin:8px 0 0">Lo gana quien cierra (o ya cerró) una semana en ese rango o más. Necesita el SQL 96-rangos-premios.sql.</p>`;
  return `${e ? '<p class="hint" style="margin:0 0 4px">Para entregarlo a más alumnos usa <b>Regalar</b> en la lista de abajo.</p>' : `
    <span class="agp-l">A quién se lo entregas ahora</span>
    <div class="agp-ops" id="recPara">
      <button type="button" class="agp-op${REC.para === 'todos' ? ' on' : ''}" data-p="todos">Todos los alumnos con cuenta</button>
      <button type="button" class="agp-op${REC.para === 'ids' ? ' on' : ''}" data-p="ids">Solo a estos ID</button>
      <button type="button" class="agp-op${REC.para === 'correos' ? ' on' : ''}" data-p="correos">Solo a estos correos</button>
      <button type="button" class="agp-op${REC.para === 'nadie' ? ' on' : ''}" data-p="nadie">Nadie por ahora</button>
    </div>
    <div id="recCorreosC"${REC.para === 'correos' || REC.para === 'ids' ? '' : ' hidden'}><label for="recCorreos" id="recCorreosL">${REC_PARA_TXT[REC.para === 'correos' ? 'correos' : 'ids'].l}</label><textarea class="inp" id="recCorreos" placeholder="${REC_PARA_TXT[REC.para === 'correos' ? 'correos' : 'ids'].ph}"></textarea></div>
    <div id="recMsjC"${REC.para === 'nadie' ? ' hidden' : ''}><label for="recMsj">Mensaje (opcional)</label><input class="inp" id="recMsj" maxlength="120" placeholder="Ej.: ¡Gracias por estudiar con nosotros!"></div>
    <p class="hint" style="margin:8px 0 0">«Todos» es para los que ya tienen cuenta; los nuevos no lo reciben. Si quieres que lo tengan todos siempre, elige <b>Para todos</b>.</p>`}`;
}

function recPintarImg() {
  const z = $('recImg'), e = REC.editando, T = recTipo();
  const nom = ($('recNom') && $('recNom').value.trim()) || '';
  // Sin imagen: colores a mano (marco con degradado y cuadro de racha), o nada (título)
  if (!recConImagen()) {
    if (REC.tipo === 'titulo') { z.innerHTML = `<div class="rec-mini"><span>${recDibujo({ espacio: 'titulo', nom: nom || 'Tu título', rareza: $('recRareza') ? $('recRareza').value : 'comun' })}<span class="pie">Así se ve en Mi colección</span></span></div>`; return; }
    if (!REC.colores) REC.colores = recColoresDe(e);
    const c = REC.colores, x = REC.tipo === 'marco' ? { espacio: 'marco', tema: c } : { espacio: 'cuadro', tema: recTemaCuadro(c[0]), llama: recLlama(c[1]) };
    const nombres = REC.tipo === 'marco' ? ['Claro', 'Medio', 'Oscuro'] : ['Cuadro', 'Fuego'];
    z.innerHTML = `<div class="rec-mini"><span>${recDibujo(x)}<span class="pie">Así se ve</span></span></div>
      <div class="rec-cols">${c.map((v, i) => `<label>${nombres[i]} <input type="color" data-c="${i}" value="${v}"></label>`).join('')}</div>`;
    z.querySelectorAll('[data-c]').forEach(inp => inp.addEventListener('input', () => {
      REC.colores[+inp.dataset.c] = inp.value;
      const cx = REC.colores, nx = REC.tipo === 'marco' ? { espacio: 'marco', tema: cx } : { espacio: 'cuadro', tema: recTemaCuadro(cx[0]), llama: recLlama(cx[1]) };
      z.querySelector('.rec-mini > span').innerHTML = recDibujo(nx) + '<span class="pie">Así se ve</span>';
    }));
    return;
  }
  const src = REC.img ? REC.img.url : e ? e.img : '';
  const tema = REC.img ? REC.img.tema : e ? e.tema : null;
  if (!src) {
    z.innerHTML = `<label class="rec-zona${REC.tipo === 'racha' ? '' : ' cuadrada'}" id="recZona"><span>Toca para elegir una imagen, arrástrala aquí o pégala (Ctrl+V).<br>PNG, JPG o WebP. Se recorta al centro y se guarda en WebP${REC.tipo === 'racha' ? '' : ' (lo transparente se mantiene)'}.</span><input type="file" accept="image/png,image/jpeg,image/webp" id="recArchivo"></label>`;
    const zona = $('recZona');
    $('recArchivo').addEventListener('change', ev => recRecibir(ev.target.files[0]));
    zona.addEventListener('dragover', ev => { ev.preventDefault(); zona.classList.add('sobre'); });
    zona.addEventListener('dragleave', () => zona.classList.remove('sobre'));
    zona.addEventListener('drop', ev => { ev.preventDefault(); zona.classList.remove('sobre'); recRecibir(ev.dataTransfer.files[0]); });
    return;
  }
  const info = (tema && REC.tipo !== 'avatar' && REC.tipo !== 'marco' ? 'Colores sacados de la imagen: ' + tema.map(c => `<span class="c" style="background:${c}" title="${c}"></span>`).join('') : '')
    + (REC.img ? (tema && REC.tipo !== 'avatar' && REC.tipo !== 'marco' ? ' · ' : '') + REC.img.kb + ' KB' + (REC.img.chica ? ' · <b style="color:#FFC800">la imagen es chica, puede verse borrosa</b>' : '') : '');
  if (REC.tipo === 'racha') {
    z.innerHTML = `<div class="rec-vista" style="background-image:linear-gradient(90deg,rgba(0,0,0,.38),rgba(0,0,0,0) 60%),url(&quot;${esc(src)}&quot;);--f1:${tema[0]};--f2:${tema[3]}">
        <div class="tj"><i></i><span><b id="recVNom">${esc(nom || 'Tu nombre')}</b><small>Así se ve en la tarjeta</small></span></div>
        <button type="button" class="x" id="recCambiar">Cambiar imagen</button></div>`;
  } else {
    const x = { espacio: REC.tipo, img: src, tema, suelto: REC.img && REC.tipo === 'pines' ? !!REC.img.suelto : undefined };
    // La foto de perfil y el pin se ven también en chico, como en la tarjeta
    z.innerHTML = `<div class="rec-mini"><span>${recDibujo(x)}<span class="pie">En Mi colección</span></span>
      ${REC.tipo === 'marco' || REC.tipo === 'escena' ? '' : `<span>${recDibujo(x, true)}<span class="pie">En la tarjeta</span></span>`}
      <button type="button" class="x" id="recCambiar">Cambiar imagen</button></div>`;
  }
  if (REC.tipo === 'pines' && REC.img) {
    z.insertAdjacentHTML('beforeend', `<div class="rec-fondo"><button type="button" data-suelto="0" class="${REC.img.suelto ? '' : 'on'}">Con círculo de color</button><button type="button" data-suelto="1" class="${REC.img.suelto ? 'on' : ''}">Sin círculo (solo la imagen)</button></div>`);
    z.querySelectorAll('.rec-fondo button').forEach(b => b.addEventListener('click', () => { REC.img.suelto = b.dataset.suelto === '1'; recPintarImg(); }));
  }
  z.insertAdjacentHTML('beforeend', info ? `<div class="rec-info">${info}</div>` : '');
  $('recCambiar').addEventListener('click', () => {
    if (REC.img) URL.revokeObjectURL(REC.img.url);
    REC.img = null;
    if (REC.editando) REC.editando = Object.assign({}, REC.editando, { img: '' });
    recPintarImg();
  });
}

async function recRecibir(file) {
  try {
    const prev = await recPreparar(file, recTipo().w, recTipo().h);
    if (REC.img) URL.revokeObjectURL(REC.img.url);
    // PNG con fondo transparente: por defecto el pin va sin círculo (se ve tal cual)
    if (REC.tipo === 'pines') prev.suelto = !!prev.alfa;
    REC.img = prev;
    recPintarImg();
  } catch (e) { toast(e.message || 'No se pudo leer la imagen', true); }
}
// Pegar con Ctrl+V mientras se ve el formulario
document.addEventListener('paste', ev => {
  if ($('tab-recursos').hidden || !$('recForm')) return;
  const it = [...(ev.clipboardData ? ev.clipboardData.items : [])].find(x => x.kind === 'file' && /^image\//.test(x.type));
  if (!it) return;
  ev.preventDefault();
  recRecibir(it.getAsFile());
});

function recMarcarRegla() {
  document.querySelectorAll('#recReglas [data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === REC.regla));
  $('recSub').innerHTML = recSubHtml();
  const pa = $('recPara');
  if (pa) pa.addEventListener('click', ev => {
    const b = ev.target.closest('[data-p]'); if (!b) return;
    REC.para = b.dataset.p;
    pa.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b));
    $('recCorreosC').hidden = REC.para !== 'correos' && REC.para !== 'ids';
    if (!$('recCorreosC').hidden) { $('recCorreosL').textContent = REC_PARA_TXT[REC.para].l; $('recCorreos').placeholder = REC_PARA_TXT[REC.para].ph; }
    $('recMsjC').hidden = REC.para === 'nadie';
  });
}

/* ---------- Lista ---------- */
// Vender en la Tienda (sección Skins) con diamantes: solo lo que no es «para todos». Precio 0 = gratis; sin precio = no sale
function recVentaHtml(x) {
  if (!recRegalable(x) || x.visible === false) return '';
  const p = (REC.precios || {})[x.id], hay = p != null;
  return `<button class="btn-ghost${hay ? ' en-tienda' : ''}" type="button" data-venta="${esc(x.id)}" title="Precio en diamantes en Tienda → Skins">${hay ? (p > 0 ? '💎 ' + p : 'Gratis') + ' · En Tienda' : 'Vender'}</button>`;
}
// Los que tienda.html nunca muestra aunque tengan precio (NO_SK): regalos de antes
const REC_NO_TIENDA = /^buho-(rosa-|nova-verde|antigu|nova-navideno)/;
const REC_DIA = '<svg class="dia" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h11L22 9.5 12 21 2 9.5z" fill="#35B8FF"/><path d="M6.5 4 8.5 9.5 12 4zM17.5 4l-2 5.5L12 4z" fill="#A9E4FF"/><path d="M8.5 9.5h7L12 21z" fill="#6FD0FF"/><path d="M2 9.5h6.5L12 21z" fill="#1893DB"/></svg>';
// Ventana para vender, cambiar el precio, regalar en la Tienda o quitarlo de ella
function recVentana(x) {
  const p = (REC.precios || {})[x.id], hay = p != null, no = REC_NO_TIENDA.test(x.id);
  const dib = x.fijo ? recFijoDib(x)
    : x.espacio === 'racha' ? `<span class="ban" style="background-image:url(&quot;${esc(x.img)}&quot;)"></span>` : recDibujo(x);
  const R = REC_RAREZA[x.rareza] || REC_RAREZA.comun;
  const d = document.createElement('dialog');
  d.className = 'rec-vt'; d.setAttribute('aria-labelledby', 'recVtNom');
  d.innerHTML = `<form method="dialog" novalidate>
    <button class="x" type="button" data-vt="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="cab" style="--c:${R.c}"><div class="dib">${dib}</div>
      <div><h3 id="recVtNom">${esc(x.nom)}</h3><span class="est${hay && !no ? ' si' : ''}">${no ? 'No se vende' : !hay ? 'No está en la Tienda' : p > 0 ? 'En la Tienda: ' + p + REC_DIA : 'Gratis en la Tienda'}</span></div></div>
    ${no ? '<p class="nota">Es un regalo de un evento pasado, por eso la Tienda nunca lo muestra. Puedes entregarlo con «Regalar».</p>'
      : `<label for="recVtPrecio">Precio en diamantes</label>
    <div class="campo">${REC_DIA}<input id="recVtPrecio" type="text" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Ej.: 100" value="${hay ? p : ''}"></div>
    <div class="rap">${[0, 50, 100, 200, 500].map(n => `<button type="button" data-n="${n}">${n || 'Gratis'}</button>`).join('')}</div>`}
    <p class="err" role="alert" hidden></p>
    ${no ? '' : `<button class="btn-main" type="submit"></button>`}
    ${hay ? '<button class="quitar" type="button" data-vt="quitar">Quitar de la Tienda</button><p class="nota">Quien ya lo tiene lo conserva en su colección.</p>' : ''}
  </form>`;
  document.body.appendChild(d);
  const inp = d.querySelector('input'), ok = d.querySelector('[type=submit]'), err = d.querySelector('.err');
  const num = () => /^\d+$/.test(inp.value.trim()) ? +inp.value.trim() : null;
  const ver = () => {
    if (!inp) return;
    const n = num(), vale = n !== null && n <= 100000;
    d.querySelectorAll('[data-n]').forEach(b => b.classList.toggle('on', n !== null && +b.dataset.n === n));
    ok.disabled = !vale || (hay && n === p);
    ok.textContent = n === 0 ? 'Poner gratis' : hay ? 'Guardar precio' : 'Poner a la venta';
    err.hidden = !inp.value.trim() || vale; err.textContent = 'Escribe un número entero de 0 a 100000.';
  };
  const guardar = async n => {
    const bts = d.querySelectorAll('button:not(.x)'); bts.forEach(b => { b.disabled = true; });
    let e = null;
    try { const c = await MCAuth.listo; e = (await c.rpc('skin_precio', { p_item: x.id, p_precio: n })).error; } catch (er) { e = er; }
    if (e) {
      const m = e.message || '';
      bts.forEach(b => { b.disabled = false; }); ver(); err.hidden = false;
      err.textContent = /function|does not exist|column/i.test(m) ? 'Falta correr supabase/170-tienda-skins.sql.' : /es_gratis/.test(m) ? 'Lo que es para todos no se vende.' : 'No se pudo guardar: ' + (m || 'revisa tu conexión') + '.';
      return;
    }
    REC.precios = REC.precios || {};
    if (n === null) delete REC.precios[x.id]; else REC.precios[x.id] = n;
    d.close(); recPintarLista();
    toast(n === null ? `«${x.nom}» ya no está en la Tienda` : n ? `«${x.nom}» a la venta por ${n} diamantes` : `«${x.nom}» sale gratis en la Tienda`);
  };
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (ev.target === d || (b && b.dataset.vt === 'cerrar')) { d.close(); return; }
    if (b && b.dataset.n) { inp.value = b.dataset.n; ver(); }
    if (b && b.dataset.vt === 'quitar') guardar(null);
  });
  d.querySelector('form').addEventListener('submit', ev => { ev.preventDefault(); if (ok && !ok.disabled) guardar(num()); });
  if (inp) inp.addEventListener('input', ver);
  ver(); d.showModal();
  if (inp) { inp.focus(); inp.select(); }
}
function recItemHtml(x) {
  if (x.fijo) return recFijoHtml(x);
  const R = REC_RAREZA[x.rareza] || REC_RAREZA.comun, seguro = REC.borrar === x.id, T = REC_TIPOS[x.espacio] || REC_TIPOS.racha;
  const datos = [x.regla && x.regla.tipo === 'regalo' ? x.regalados + ' lo recibieron' : '', x.puestos + ' lo llevan puesto'].filter(Boolean).join(' · ');
  const im = x.espacio === 'racha' || x.espacio === 'escena' ? `<div class="im" style="background-image:url(&quot;${esc(x.img)}&quot;)"></div>`
    : `<div class="im mini">${recDibujo(x)}</div>`;
  return `<div class="rec-it${x.visible ? '' : ' oculto'}${REC.sel.includes(x.id) ? ' elegido' : ''}">
    ${im}
    <div class="tx">${recRegalable(x) ? `<label class="sel"><input type="checkbox" data-sel="${esc(x.id)}"${REC.sel.includes(x.id) ? ' checked' : ''}> Elegir</label>` : ''}<b>${esc(x.nom)}</b><small>${esc(recReglaTxt(x.regla))} · ${datos}</small>
      <span class="tag" style="--c:#C6E000">${esc(T.nom)}</span><span class="tag" style="--c:${R.c}">${R.nom}</span>${x.visible ? '' : '<span class="tag" style="--c:#8a83a8">Oculto</span>'}</div>
    <div class="bts">
      <button class="btn-ghost" type="button" data-ed="${esc(x.id)}">Editar</button>
      ${!recRegalable(x) ? '' : `<button class="btn-ghost" type="button" data-rg="${esc(x.id)}">Regalar</button>`}${recVentaHtml(x)}
      <button class="btn-ghost" type="button" data-vi="${esc(x.id)}">${x.visible ? 'Ocultar' : 'Mostrar'}</button>
      <button class="btn-ghost rojo" type="button" data-bo="${esc(x.id)}">${seguro ? '¿Borrar? Toca otra vez' : 'Borrar'}</button>
    </div>
  </div>`;
}

function pintarRecursos() {
  const e = REC.editando;
  if (e) { REC.tipo = e.espacio; REC.marcoCon = e.espacio === 'marco' && e.img ? 'imagen' : REC.marcoCon; }
  $('recCuerpo').innerHTML = recFormHtml() + `<h2 class="rec-h">Todo lo de Mi colección</h2>
    <div class="agp-ops" id="recFiltro" style="margin-bottom:12px"></div><div id="recListaC"></div>`;
  $('recListaC').addEventListener('click', recAccionLista);
  $('recListaC').addEventListener('change', ev => {
    const k = ev.target.closest('[data-sel]'); if (!k) return;
    if ($('recRgPara')) REC.rgTxt = $('recRgPara').value;
    if ($('recRgMsj')) REC.rgMsj = $('recRgMsj').value;
    REC.sel = k.checked ? REC.sel.concat(k.dataset.sel) : REC.sel.filter(id => id !== k.dataset.sel);
    if (!REC.sel.length) REC.regalar = false;
    recPintarLista();
  });
  $('recFiltro').addEventListener('click', ev => { const b = ev.target.closest('[data-f]'); if (b) { REC.filtro = b.dataset.f; recPintarLista(); } });
  recPintarLista();
  REC.regla = e ? (e.regla && e.regla.tipo) || 'gratis' : REC.regla;
  $('recNom').value = e ? e.nom || '' : '';
  $('recRareza').value = e ? e.rareza || 'comun' : 'comun';
  $('recDesc').value = e ? e.descr || '' : '';
  $('recVisible').checked = e ? e.visible !== false : true;
  recPintarImg();
  recMarcarRegla();
  $('recNom').addEventListener('input', () => {
    const v = $('recVNom'); if (v) v.textContent = $('recNom').value.trim() || 'Tu nombre';
    if (REC.tipo === 'titulo') recPintarImg();
  });
  $('recRareza').addEventListener('change', () => { if (REC.tipo === 'titulo') recPintarImg(); });
  if ($('recTipos')) $('recTipos').addEventListener('click', ev => {
    const b = ev.target.closest('[data-t]'); if (!b || b.dataset.t === REC.tipo) return;
    if (REC.img) URL.revokeObjectURL(REC.img.url);
    REC.tipo = b.dataset.t; REC.img = null; REC.colores = null;
    pintarRecursos();
  });
  if ($('recMarcoCon')) $('recMarcoCon').addEventListener('click', ev => {
    const b = ev.target.closest('[data-m]'); if (!b || b.dataset.m === REC.marcoCon) return;
    REC.marcoCon = b.dataset.m;
    $('recMarcoCon').querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b));
    const l = $('recImg').previousElementSibling;
    if (l) l.textContent = recConImagen() ? 'Imagen (' + recTipo().medida + ')' : 'Colores';
    recPintarImg();
  });
  $('recReglas').addEventListener('click', ev => { const b = ev.target.closest('[data-r]'); if (b) { REC.regla = b.dataset.r; recMarcarRegla(); } });
  $('recGuardar').addEventListener('click', guardarRecurso);
  if ($('recCancelar')) $('recCancelar').addEventListener('click', () => { REC.editando = null; REC.img = null; REC.colores = null; REC.regla = 'gratis'; pintarRecursos(); });
}
function recEsSkin(x) { return x.espacio === 'buho' && /\s/.test(String(x.nom || '').trim()); }
function recEnFiltro(x, f) { return !f || (f === 'pj' ? x.espacio === 'buho' && !recEsSkin(x) : f === 'skin' ? recEsSkin(x) : x.espacio === f); }
function recPintarLista() {
  const tipos = Object.keys(REC_TIPOS).concat(Object.keys(REC_EXTRA).filter(k => !REC_TIPOS[k] && k !== 'buho')).filter(k => REC.lista.some(x => recEnFiltro(x, k)));
  if (REC.filtro && !tipos.includes(REC.filtro)) REC.filtro = '';
  const f = $('recFiltro');
  if (f) {
    f.hidden = tipos.length < 2;
    f.innerHTML = `<button type="button" class="agp-op${REC.filtro ? '' : ' on'}" data-f="">Todos ${REC.lista.length}</button>` +
      tipos.map(k => `<button type="button" class="agp-op${REC.filtro === k ? ' on' : ''}" data-f="${k}">${recTipoDe(k).plural} ${REC.lista.filter(x => recEnFiltro(x, k)).length}</button>`).join('');
  }
  const lista = REC.lista.filter(x => recEnFiltro(x, REC.filtro));
  REC.sel = REC.sel.filter(id => REC.lista.some(x => x.id === id));
  const subidos = lista.filter(x => !x.fijo), fijos = lista.filter(x => x.fijo);
  $('recListaC').innerHTML = lista.length ? recRegaloHtml(lista) + `<div class="rec-lista">${subidos.map(recItemHtml).join('')}${fijos.length ? `<div class="rec-sep">De la web · ${fijos.length}<small>Vienen con la página. No se editan aquí; los que no son «para todos» se pueden regalar y cualquiera (menos lo que viene por defecto) se puede eliminar.</small></div>` + fijos.map(recItemHtml).join('') : ''}</div>`
    : '<div class="rec-vacio">Todavía no subiste nada. Elige qué subir arriba.</div>';
  const t = $('recRgPara');
  if (t) t.value = REC.rgTxt || '';
}
// El dibujo de algo «de la web». Nova va con su imagen: sin su motor de animación, coleccion.js pinta el búho antiguo
function recFijoDib(x) {
  const C = window.MCColeccion, it = C && (C.item(x.id) || (C.fijos || []).find(f => f.id === x.id));
  if (!it) return '';
  return '<span class="mcc-dib">' + (x.id === 'buho-clasico' ? '<img src="../assets/buho/avatar/clasico-cuerpo.webp" alt="" loading="lazy">' : C.dibujo(it)) + '</span>';
}
function recFijoHtml(x) {
  const R = REC_RAREZA[x.rareza] || REC_RAREZA.comun, T = recTipoDe(x.espacio === 'buho' ? (recEsSkin(x) ? 'skin' : 'pj') : x.espacio);
  const rc = { comun: '169,159,200', raro: '28,176,246', epico: '206,130,255', legendario: '255,200,0', evento: '255,75,75' }[x.rareza] || '169,159,200';
  const dib = recFijoDib(x);
  const seguro = REC.borrar === x.id;
  let bts;
  if (x.visible === false) bts = `<button class="btn-ghost" type="button" data-rew="${esc(x.id)}">Restaurar</button>`;
  else bts = (recRegalable(x) ? `<button class="btn-ghost" type="button" data-rg="${esc(x.id)}">Regalar</button>` + recVentaHtml(x) : '<span class="hint" style="margin:0;font-size:12px">Ya lo tienen todos</span>') +
    (x.defecto ? '<span class="hint" style="margin:0;font-size:12px">· Viene por defecto</span>'
      : `<button class="btn-ghost rojo" type="button" data-elw="${esc(x.id)}">${seguro ? '¿Eliminar? Toca otra vez' : 'Eliminar'}</button>`);
  return `<div class="rec-it${x.visible === false ? ' oculto' : ''}${REC.sel.includes(x.id) ? ' elegido' : ''}">
    <div class="im mini fijo${x.espacio === 'racha' || x.espacio === 'titulo' ? ' ancho' : x.espacio === 'escena' || x.espacio === 'cuadro' ? ' ' + x.espacio : ''}" style="--rc:${rc}">${dib}</div>
    <div class="tx">${recRegalable(x) ? `<label class="sel"><input type="checkbox" data-sel="${esc(x.id)}"${REC.sel.includes(x.id) ? ' checked' : ''}> Elegir</label>` : ''}<b>${esc(x.nom)}</b><small>${esc(recReglaTxt(x.regla))}</small>
      <span class="tag" style="--c:#C6E000">${esc(T.nom)}</span><span class="tag" style="--c:${R.c}">${R.nom}</span><span class="tag" style="--c:#8a83a8">De la web</span>${x.visible === false ? '<span class="tag" style="--c:#FF4B4B">Eliminado</span>' : ''}</div>
    <div class="bts">${bts}</div>
  </div>`;
}
// Regalar varios a la vez: elige los que quieras (o todo el paquete de lo que ves) y a quién
function recRegaloHtml(lista) {
  const regalables = lista.filter(recRegalable);
  if (!regalables.length) return '';
  const n = REC.sel.length, nombres = REC.sel.map(id => (REC.lista.find(x => x.id === id) || {}).nom).filter(Boolean);
  const op = (k, t) => `<button type="button" class="agp-op${REC.rgPara === k ? ' on' : ''}" data-rgp="${k}">${t}</button>`;
  return `<div class="rec-rgbar"><span class="n">${n ? n + ' elegido' + (n === 1 ? '' : 's') : 'Elige uno o varios para regalarlos juntos'}</span>
      <button class="btn-ghost" type="button" data-rgtodo="1">Elegir todo${REC.filtro ? ' (' + esc(recTipoDe(REC.filtro).plural.toLowerCase()) + ')' : ''} · paquete</button>
      ${n ? '<button class="btn-ghost" type="button" data-rgnada="1">Quitar selección</button>' : ''}
      <button class="btn-main" type="button" data-rgabrir="1"${n ? '' : ' disabled'}>Regalar${n ? ' ' + n : ''}</button></div>
    ${REC.regalar && n ? `<div class="rec-rgcaja">
      <div class="chips">${nombres.map(x => '<span>' + esc(x) + '</span>').join('')}</div>
      <span class="agp-l">A quién</span>
      <div class="agp-ops">${op('ids', 'Solo a estos ID')}${op('correos', 'Solo a estos correos')}${op('todos', 'Todos los alumnos con cuenta')}</div>
      ${REC.rgPara === 'todos' ? '' : `<textarea class="inp" id="recRgPara" placeholder="${REC_PARA_TXT[REC.rgPara].l}"></textarea>`}
      <input class="inp" id="recRgMsj" maxlength="120" placeholder="Mensaje (opcional)" value="${esc(REC.rgMsj || '')}">
      <button class="btn-main" type="button" data-rgok="1">Entregar ${n === 1 ? '' : 'paquete de ' + n}</button>
    </div>` : ''}`;
}

const recCorreos = t => String(t || '').split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
// A quién: correos e ID de 5 cifras (el de la tarjeta), separados por coma, espacio o línea
const REC_PARA_TXT = {
  ids: { l: 'ID de los alumnos (los 5 números de su tarjeta), separados por coma o uno por línea', ph: '12345, 67890' },
  correos: { l: 'Correos (uno por línea o separados por coma)', ph: 'alumno@gmail.com' }
};
function recDestinos(t) {
  const d = { correos: [], codigos: [], malos: [] };
  String(t || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean).forEach(x => {
    if (/^\d{5}$/.test(x)) d.codigos.push(+x);
    else if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)) d.correos.push(x.toLowerCase());
    else d.malos.push(x);
  });
  return d;
}
// Entrega uno o varios ítems (supabase/62-regalar-paquete.sql). d null = a todos los alumnos con cuenta.
async function recEntregar(c, items, d, msj) {
  const g = await c.rpc('regalar_items', { p_items: items, p_emails: d && d.correos.length ? d.correos : null, p_codigos: d && d.codigos.length ? d.codigos : null, p_mensaje: msj || null });
  if (g.error) throw new Error(/function public.regalar_items|does not exist|schema cache/i.test(g.error.message || '') ? 'falta correr supabase/62-regalar-paquete.sql' : g.error.message);
  const x = g.data || {};
  return (x.alumnos ? 'Entregado a ' + x.alumnos + ' alumno' + (x.alumnos === 1 ? '' : 's') : 'Ya lo tenían todos') +
    (x.sin_id && x.sin_id.length ? ' · no existen los ID ' + x.sin_id.join(', ') : '');
}
const recRuta = url => (String(url || '').split('/object/public/recursos/')[1] || '').split('?')[0];

async function guardarRecurso() {
  const e = REC.editando, T = recTipo(), nom = $('recNom').value.trim(), conImg = recConImagen();
  if (conImg && !REC.img && !(e && e.img)) { toast('Falta la imagen', true); return; }
  if (!nom) { toast(REC.tipo === 'titulo' ? 'Escribe el título' : 'Ponle un nombre', true); $('recNom').focus(); return; }
  const regla = { tipo: REC.regla };
  if (REC.regla === 'racha') { regla.n = parseInt($('recN').value, 10); if (!(regla.n >= 1 && regla.n <= 1000)) { toast('Los días de racha van de 1 a 1000', true); return; } }
  if (REC.regla === 'rango') regla.n = parseInt($('recRg').value, 10);
  if (REC.regla === 'grupo') regla.g = 'influencer';
  const entregar = !e && REC.regla === 'regalo' && REC.para !== 'nadie';
  const dest = entregar && REC.para !== 'todos' ? recDestinos($('recCorreos').value) : null;
  if (dest && dest.malos.length) { toast('No se entiende: ' + dest.malos.slice(0, 3).join(', '), true); return; }
  if (dest && !dest.correos.length && !dest.codigos.length) { toast(REC.para === 'ids' ? 'Escribe al menos un ID' : 'Escribe al menos un correo', true); return; }
  const bt = $('recGuardar');
  bt.disabled = true; bt.innerHTML = '<span class="spin-s"></span> ' + (REC.img ? 'Subiendo imagen…' : 'Guardando…');
  try {
    const c = await MCAuth.listo;
    const id = e ? e.id : 'rec-' + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 6);
    let img = conImg && e ? e.img || '' : '', tema = null, llama = null, vieja = '';
    if (conImg && REC.img) {
      const ruta = ({ racha: 'fondos', avatar: 'fotos', pines: 'pines', marco: 'marcos', escena: 'escenarios' })[REC.tipo] + '/' + id + '-' + Date.now().toString(36) + (REC.tipo === 'pines' && REC.img.suelto ? '-suelto' : '') + '.' + REC.img.ext;
      const up = await c.storage.from('recursos').upload(ruta, REC.img.blob, { contentType: REC.img.blob.type, cacheControl: '31536000', upsert: false });
      if (up.error) throw up.error;
      img = c.storage.from('recursos').getPublicUrl(ruta).data.publicUrl;
      tema = REC.img.tema;
    } else if (conImg && e) tema = e.tema;
    // La imagen de antes se borra si se cambió o si el marco pasó a colores
    if (e && e.imgAntes && e.imgAntes !== img) vieja = recRuta(e.imgAntes);
    if (!conImg && REC.tipo !== 'titulo') {
      const cs = REC.colores || recColoresDe(e);
      if (REC.tipo === 'marco') tema = cs; else { tema = recTemaCuadro(cs[0]); llama = recLlama(cs[1]); }
    }
    bt.innerHTML = '<span class="spin-s"></span> Guardando…';
    const r = await c.rpc('guardar_recurso', { p: { id, espacio: REC.tipo, nom, rareza: $('recRareza').value, img, tema, llama, descr: $('recDesc').value.trim(), regla, visible: $('recVisible').checked } });
    if (r.error) throw r.error;
    if (vieja) c.storage.from('recursos').remove([vieja]).then(() => {}, () => {});
    let msg = e ? 'Cambios guardados' : T.nom + ' publicado: ya sale en Mi colección';
    if (entregar) {
      msg = T.nom + ' publicado · ' + (await recEntregar(c, [id], dest, $('recMsj').value.trim())).replace(/^E/, 'e');
    }
    toast(msg);
    if (REC.img) URL.revokeObjectURL(REC.img.url);
    REC.img = null; REC.colores = null; REC.editando = null; REC.regla = 'gratis'; REC.para = 'todos';
    cargarRecursos();
  } catch (err) {
    const m = err.message || 'error';
    toast('No se pudo guardar: ' + (/tipo no válido|falta la imagen/.test(m) ? m + '. ¿Ya corriste supabase/41-recursos-coleccion.sql?' : m), true);
    bt.disabled = false; bt.textContent = e ? 'Guardar cambios' : 'Publicar ' + T.nom.toLowerCase();
  }
}

async function recAccionLista(ev) {
  const b = ev.target.closest('button'); if (!b) return;
  const buscar = id => REC.lista.find(x => x.id === id);
  if (b.dataset.ed) {
    const x = buscar(b.dataset.ed);
    REC.editando = Object.assign({}, x, { imgAntes: x.img }); REC.img = null; REC.colores = null; REC.borrar = null; REC.regalar = false;
    pintarRecursos(); window.scrollTo(0, 0); return;
  }
  // Lo escrito en la caja de regalo se guarda para no perderlo al repintar
  if ($('recRgPara')) REC.rgTxt = $('recRgPara').value;
  if ($('recRgMsj')) REC.rgMsj = $('recRgMsj').value;
  if (b.dataset.rg) { REC.sel = [b.dataset.rg]; REC.regalar = true; REC.borrar = null; recPintarLista(); return; }
  if (b.dataset.rgtodo) { REC.sel = REC.lista.filter(x => recEnFiltro(x, REC.filtro) && recRegalable(x)).map(x => x.id); recPintarLista(); return; }
  if (b.dataset.rgnada) { REC.sel = []; REC.regalar = false; recPintarLista(); return; }
  if (b.dataset.rgabrir) { REC.regalar = !REC.regalar; recPintarLista(); return; }
  if (b.dataset.rgp) { REC.rgPara = b.dataset.rgp; recPintarLista(); return; }
  const c = await MCAuth.listo;
  if (b.dataset.venta) { recVentana(buscar(b.dataset.venta)); return; }
  if (b.dataset.rgok) {
    const d = REC.rgPara === 'todos' ? null : recDestinos(REC.rgTxt);
    if (d && d.malos.length) { toast('No se entiende: ' + d.malos.slice(0, 3).join(', '), true); return; }
    if (d && !d.correos.length && !d.codigos.length) { toast(REC.rgPara === 'ids' ? 'Escribe al menos un ID' : 'Escribe al menos un correo', true); return; }
    b.disabled = true;
    try { toast(await recEntregar(c, REC.sel.slice(), d, (REC.rgMsj || '').trim())); }
    catch (err) { toast('No se pudo entregar: ' + err.message, true); b.disabled = false; return; }
    REC.regalar = false; REC.sel = []; REC.rgTxt = ''; REC.rgMsj = ''; cargarRecursos(true); return;
  }
  if (b.dataset.vi) {
    const x = buscar(b.dataset.vi);
    const r = await c.rpc('guardar_recurso', { p: Object.assign({}, x, { visible: !x.visible }) });
    if (r.error) { toast('No se pudo cambiar: ' + r.error.message, true); return; }
    toast(x.visible ? 'Oculto: ya no sale en Mi colección' : 'Ya sale en Mi colección');
    cargarRecursos(true); return;
  }
  // Lo de la web: se apaga (supabase/66-eliminar-de-la-web.sql) y se puede restaurar
  if (b.dataset.elw || b.dataset.rew) {
    const id = b.dataset.elw || b.dataset.rew, quitar = !!b.dataset.elw;
    if (quitar && REC.borrar !== id) { REC.borrar = id; recPintarLista(); return; }
    REC.borrar = null;
    const x = buscar(id);
    b.disabled = true;
    const r = await c.rpc('web_item_eliminar', { p_id: x.id, p_espacio: x.espacio, p_regla: x.regla || null, p_eliminar: quitar });
    if (r.error) {
      toast(/web_item_eliminar|does not exist|schema cache/i.test(r.error.message || '') ? 'Falta correr supabase/66-eliminar-de-la-web.sql' : 'No se pudo: ' + r.error.message, true);
      recPintarLista(); return;
    }
    toast(quitar ? 'Eliminado: ya no sale en Mi colección y a quien lo llevaba se le quitó' : 'Restaurado: vuelve a salir en Mi colección');
    cargarRecursos(true); return;
  }
  if (b.dataset.bo) {
    if (REC.borrar !== b.dataset.bo) { REC.borrar = b.dataset.bo; recPintarLista(); return; }
    const x = buscar(b.dataset.bo);
    REC.borrar = null;
    const r = await c.rpc('borrar_recurso', { p_id: x.id });
    if (r.error) { toast('No se pudo borrar: ' + r.error.message, true); recPintarLista(); return; }
    const ruta = recRuta(x.img);
    if (ruta) c.storage.from('recursos').remove([ruta]).then(() => {}, () => {});
    toast('Borrado; quien lo llevaba vuelve a lo de siempre');
    if (REC.editando && REC.editando.id === x.id) { REC.editando = null; cargarRecursos(); } else cargarRecursos(true);
  }
}
