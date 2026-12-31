/* =========================================================
   Panel · Correo (antes «Buzón»; Web) — solo admin
   Escribe un mensaje que llega al Correo de los alumnos (assets/buzon.js):
   para todos, para un alumno (ID de 5 dígitos) o para un clan (código de
   4 letras), en la pestaña Avisos o Sistema, con premio opcional
   (XP, corazones, diamantes o rayos) que el alumno reclama con «Obtener».
   Todo mensaje vence: 7, 15 o 30 días (supabase/203-correo-vence.sql); el premio no reclamado se pierde.
   La vista previa copia la carta del Correo (carta clara, ficha del premio, botón Obtener).
   Abajo, lo enviado: cuántos lo leyeron y recogieron, y «Quitar».
   Los alumnos solo leen (no responden).
   Puede traer una imagen (se elige, se arrastra o se pega con Ctrl+V): bucket anuncios, carpeta correo/ (supabase/219).
   Datos: supabase/202-buzon.sql (buzon_enviar, buzon_enviados, buzon_quitar).
   Regalos (Panel → Regalos) y compras (Panel → Yape) llegan solos a Sistema.
   ========================================================= */
const BZ = { para: 'todos', tab: 'aviso', premio: '', cant: 50, dias: 30, items: [], img: null, enviando: false, seguro: false, lista: null };
// Los mismos regalos de Panel → Regalos (regalos-panel.js): [nombre, color, opciones [valor, texto], unidad]
const BZ_PREMIOS = {
  '': ['Sin premio', ''],
  xp: ['XP', '#FFC800', [[50, '+50'], [100, '+100'], [250, '+250'], [500, '+500']], 'XP'],
  corazones: ['Corazones', '#FF4B5E', [[1, '+1'], [3, '+3'], [5, '+5'], [10, '+10']], 'corazones'],
  infinito: ['Infinitos', '#CE82FF', [[1, '1 hora'], [24, '1 día'], [72, '3 días'], [168, '7 días'], [720, '30 días']], 'h de corazones ∞'],
  diamantes: ['Diamantes', '#C64DF0', [[20, '+20'], [50, '+50'], [100, '+100'], [300, '+300']], 'diamantes'],
  rayos: ['Rayos', '#2FA8FF', [[10, '+10'], [20, '+20'], [50, '+50'], [100, '+100']], 'rayos'],
  ticket: ['Tickets de sala', '#C6E000', [[1, '+1'], [3, '+3'], [5, '+5'], [10, '+10']], 'tickets'],
  item: ['Ítems de colección', '#1CB0F6']
};
const BZ_FOTO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 18 5.5-5.5 3.5 3.5 3-3 4.5 4.5"/></svg>';
const BZ_ESP = { racha: 'Banner', avatar: 'Foto de perfil', pines: 'Pin', marco: 'Marco', cuadro: 'Cuadro de racha', titulo: 'Título', buho: 'Búho', escena: 'Escenario' };
const BZ_REGALO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 21V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>';

(function estilosBuzon() {
  const st = document.createElement('style');
  st.textContent = `
  .bz-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 22px; align-items: start; }
  @media (max-width: 980px) { .bz-grid { grid-template-columns: 1fr; } }
  .bz-card { border: 2px solid #2A2346; border-radius: 18px; background: var(--surface); padding: 6px 18px 18px; }
  [data-bztab] { cursor: pointer; }
  .bz-seg { display: flex; flex-wrap: wrap; gap: 8px; }
  .bz-seg button { padding: 9px 14px; border-radius: 12px; border: 2px solid #2A2346; background: #0c0a16; color: var(--text-dim); font: 800 13.5px Nunito, sans-serif; cursor: pointer; }
  .bz-seg button.on { border-color: var(--accent); color: var(--text); background: rgba(198,224,0,.1); }
  .bz-seg button[data-c].on { border-color: var(--c); background: color-mix(in srgb, var(--c) 14%, transparent); }
  .bz-fila { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 10px; }
  .bz-fila .inp { width: 140px; }
  .bz-alumno { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 10px; background: rgba(198,224,0,.12); color: #C6E000; font-weight: 800; }
  .bz-alumno.no { background: rgba(255,110,110,.12); color: #FF6E6E; }
  .bz-alumno.busca { background: rgba(255,255,255,.06); color: #a9a3c4; font-weight: 600; }
  textarea.inp.bz-tx { min-height: 170px; resize: vertical; line-height: 1.5; font-family: Nunito, sans-serif; }
  .bz-cuenta { text-align: right; font-size: 11.5px; color: var(--text-faint); margin-top: 4px; }
  .bz-zona { display: flex; align-items: center; gap: 14px; padding: 12px; border: 2px dashed #3A3360; border-radius: 14px; background: #0c0a16; cursor: pointer; color: var(--text-dim); font: 700 13.5px/1.45 Nunito, sans-serif; }
  .bz-zona:hover, .bz-zona.sobre, .bz-zona:focus-within { border-color: var(--accent); }
  .bz-zona i { flex: none; width: 64px; height: 64px; border-radius: 10px; display: grid; place-items: center; background: #1D1834 center/cover; color: #A99FC8; } .bz-zona i svg { width: 26px; height: 26px; }
  .bz-zona b { color: var(--text); display: block; } .bz-zona input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  .bz-imgq { margin-top: 8px; }
  .bz-carta .im { display: block; max-width: 100%; max-height: 420px; border-radius: 10px; margin: 0 0 12px; }
  .bz-it .mini { flex: none; width: 54px; height: 54px; border-radius: 10px; object-fit: cover; }
  .bz-atajo { margin-top: 8px; }
  .bz-pie { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 18px; }
  .bz-pie .btn-main.seguro { background: #FF4B5E; color: #fff; box-shadow: 0 4px 0 #8a1020; }
  .bz-msg { font: 800 13.5px Nunito, sans-serif; }
  /* Vista previa: la carta del Correo (assets/buzon.js) */
  .bz-prev { position: sticky; top: 14px; border: 2px solid #2A2346; border-radius: 16px; background: #13102a; overflow: hidden; }
  .bz-prev-cab { display: flex; align-items: stretch; background: #100d24; border-bottom: 2px solid #2A2346; font: italic 900 20px/1 "Barlow Condensed", sans-serif; text-transform: uppercase; color: #A99FC8; min-height: 44px; }
  .bz-prev-cab span { display: flex; align-items: center; padding: 0 22px 0 14px; clip-path: polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%); }
  .bz-prev-cab span.on { background: var(--accent); color: #141400; }
  .bz-prev-cab em { margin-left: auto; display: flex; align-items: center; padding: 0 14px; font-style: normal; color: #fff; }
  .bz-prev-hint { padding: 8px 14px 0; font: 800 11.5px Nunito, sans-serif; color: var(--text-faint); }
  .bz-carta { position: relative; margin: 10px 14px 14px; padding: 9px 20px; background: #E4E1EE; color: #2A2540; border-radius: 4px; overflow: hidden; }
  .bz-carta::before, .bz-carta::after { content: ""; position: absolute; left: 0; right: 0; height: 7px; background: repeating-linear-gradient(-60deg,#3b3555 0 11px,transparent 11px 24px); opacity: .75; }
  .bz-carta::before { top: 0; } .bz-carta::after { bottom: 0; }
  .bz-carta .clip { position: absolute; top: -4px; right: 22px; width: 20px; height: 48px; }
  .bz-carta h3 { margin: 18px 34px 0 0; padding-bottom: 8px; border-bottom: 2px solid #B9B4CA; font: 700 26px/1.05 "Barlow Condensed", sans-serif; color: #3A3452; text-transform: none; letter-spacing: 0; overflow-wrap: anywhere; }
  .bz-carta .de { margin: 8px 0 12px; font: 700 12.5px Nunito, sans-serif; color: #6E6889; } .bz-carta .de b { color: #5E7000; } .bz-carta .de i { font-style: normal; color: #8a6a12; }
  .bz-carta .tx { font: 600 14.5px/1.55 Nunito, sans-serif; color: #2A2540; overflow-wrap: anywhere; }
  .bz-carta .tx p { margin: 0 0 10px; } .bz-carta .tx a { color: #1C6ED6 !important; }
  .bz-carta .ir { display: inline-flex; margin: 4px 0 8px; padding: 9px 14px; border-radius: 8px; background: #2A2346; color: #fff; font: 900 13px Nunito, sans-serif; }
  .bz-adj { display: flex; align-items: flex-end; gap: 12px; margin-top: 10px; padding: 12px 0 16px; border-top: 2px solid #B9B4CA; }
  .bz-fc { position: relative; width: 66px; height: 66px; display: grid; place-items: center; border-radius: 4px; background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--pc) 28%, #2A2346), #16122e 75%); border: 2px solid #2E2752; box-shadow: inset 0 -4px 0 var(--pc); }
  .bz-fc svg { width: 36px; height: 36px; margin-bottom: 8px; }
  .bz-fc b { position: absolute; right: 5px; bottom: 6px; font: 900 13px Nunito, sans-serif; color: #fff; text-shadow: 0 1px 0 #000, 0 0 4px #000; }
  .bz-ob { margin-left: auto; padding: 10px 20px; background: var(--accent); color: #141400; font: italic 900 17px/1 "Barlow Condensed", sans-serif; text-transform: uppercase; clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%); border-radius: 3px; }
  .bz-reg { display: flex; align-items: center; gap: 8px; margin: 18px 0 8px; }
  .bz-reg svg { width: 18px; height: 18px; color: #A99FC8; flex: none; }
  .bz-reg .fld { margin: 0; }
  .bz-reg a { margin-left: auto; font: 800 12px Nunito, sans-serif; color: #7FD7FF; text-decoration: none; white-space: nowrap; }
  .bz-items { margin-top: 10px; }
  .bz-items .rg-it i { background-size: cover; }
  .bz-fc.it { background: #16122e center/cover; box-shadow: inset 0 -4px 0 var(--pc), inset 0 -40px 30px -20px rgba(0,0,0,.6); }
  .bz-fc.it b { font-size: 10.5px; left: 4px; right: 4px; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bz-fcs { display: flex; flex-wrap: wrap; gap: 8px; }
  .bz-env { margin-top: 26px; }
  .bz-env h3 { font: 900 17px Nunito, sans-serif; margin: 0 0 10px; }
  .bz-it { display: flex; gap: 14px; align-items: center; padding: 12px 14px; border: 2px solid #2A2346; border-radius: 14px; background: var(--surface); margin-bottom: 8px; }
  .bz-it > div { flex: 1; min-width: 0; }
  .bz-it b { display: block; font: 900 14.5px Nunito, sans-serif; overflow-wrap: anywhere; }
  .bz-it small { display: block; color: var(--text-dim); font-size: 12.5px; margin-top: 3px; }
  .bz-it .n { text-align: right; font: 800 12.5px Nunito, sans-serif; color: var(--text-dim); white-space: nowrap; }
  .bz-it .n b { display: inline; color: var(--text); }
  .bz-tag { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #2A2346; color: var(--text); font: 800 11px Nunito, sans-serif; margin-right: 4px; }
  @media (max-width: 640px) { .bz-it { flex-wrap: wrap; } .bz-it > div:first-child { flex-basis: 100%; } .bz-it .mini + div { flex-basis: calc(100% - 70px); } .bz-it .n { text-align: left; margin-right: auto; } }`;
  document.head.appendChild(st);
})();

function bzEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function bzTexto(t) {
  t = bzEsc(String(t || '').replace(/\{nombre\}/gi, (BZ.para === 'alumno' && BZ_NOMS[($('bzCod') || {}).value]) || 'Rojitas'));
  t = t.replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)»"'])/g, '<a href="$1" target="_blank" rel="noopener" style="color:#7FD7FF">$1</a>');
  return t.split(/\n{2,}/).map(p => p.trim() ? '<p>' + p.replace(/\n/g, '<br>') + '</p>' : '').join('');
}
const BZ_ICO = {
  xp: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 13.5h7L9.5 22 20 9.5h-7z" fill="#FFC800" stroke="#B07800" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  rayos: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 13.5h7L9.5 22 20 9.5h-7z" fill="#2FA8FF" stroke="#0E4BB0" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  corazones: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#FF4B5E" stroke="#A01828" stroke-width="1.2"/></svg>',
  diamantes: '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#C64DF0" stroke="#6A1A8A" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  infinito: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#CE82FF" stroke="#6A2A9A" stroke-width="1.2"/></svg>',
  ticket: '<svg viewBox="0 0 24 24"><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="#C6E000" stroke="#5E7000" stroke-width="1.2"/></svg>'
};
const BZ_CLIP = '<svg class="clip" viewBox="0 0 40 90" aria-hidden="true"><path d="M27 20V68a9 9 0 0 1-18 0V14a6 6 0 0 1 12 0v50a3 3 0 0 1-6 0V22" fill="none" stroke="#9A95AE" stroke-width="3.4" stroke-linecap="round"/></svg>';
function bzNom(t) { return (BZ_PREMIOS[t] || [])[3] || ''; }
function bzCantTxt(t, n) { return t === 'infinito' ? '∞ ' + (n % 24 ? n + ' h' : n / 24 + (n === 24 ? ' día' : ' días')) : 'x' + n; }
function bzItem(id) { return (BZ.catalogo || []).find(i => i.id === id); }
function bzImg(i) { return i && i.img ? (/^https:/.test(i.img) ? i.img : '../' + i.img.replace(/^\//, '')) : ''; }
// Ítems de Mi colección (los mismos que se regalan en Panel → Regalos)
async function bzCatalogo() {
  if (BZ.catalogo) return;
  if (typeof RG !== 'undefined' && RG.items) { BZ.catalogo = RG.items; return; }
  try {
    const c = await MCAuth.listo;
    const r = await c.from('coleccion_item').select('id,espacio,nom,img,regla,visible').not('nom', 'is', null).order('creado', { ascending: false });
    BZ.catalogo = (!r.error && r.data) || [];
  } catch (e) { BZ.catalogo = []; }
}
function bzFecha(f) { return new Date(f).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); }

function cargarBuzon() {
  const caja = $('bzCaja');
  if (!caja.dataset.listo) { caja.dataset.listo = '1'; pintarBuzonForm(); }
  bzCargarEnviados();
}

function pintarBuzonForm() {
  const seg = (k, ops) => `<div class="bz-seg" data-k="${k}">${ops.map(o => `<button type="button" data-v="${o[0]}"${o[2] ? ` data-c style="--c:${o[2]}"` : ''} class="${String(BZ[k]) === String(o[0]) ? 'on' : ''}">${o[1]}</button>`).join('')}</div>`;
  $('bzCaja').innerHTML = `
  <div class="bz-grid">
    <form class="bz-card" id="bzForm" autocomplete="off">
      <label class="fld">Para</label>
      ${seg('para', [['todos', 'Todos los alumnos'], ['alumno', 'Un alumno'], ['clan', 'Un clan']])}
      <div class="bz-fila" id="bzCodFila" hidden><input class="inp" id="bzCod" maxlength="5" autocomplete="off"><span class="bz-alumno" id="bzCodNom" hidden></span><span class="hint" id="bzCodHint" style="margin:0"></span></div>
      <label class="fld">Pestaña del correo</label>
      ${seg('tab', [['aviso', 'Avisos'], ['sistema', 'Sistema']])}
      <label class="fld">Título</label>
      <input class="inp" id="bzTit" maxlength="80" placeholder="Ej.: ¡Bienvenido al ciclo de verano!">
      <label class="fld">Mensaje <span class="hint" style="text-transform:none;letter-spacing:0">escribe {nombre} y saldrá el nombre de cada alumno · deja una línea en blanco para separar párrafos</span></label>
      <textarea class="inp bz-tx" id="bzTx" maxlength="2000" placeholder="Hola, {nombre}:&#10;&#10;Escribe aquí tu aviso, felicitación o recordatorio."></textarea>
      <div class="bz-cuenta" id="bzCuenta">0/2000</div>
      <label class="fld">Imagen <span class="hint" style="text-transform:none;letter-spacing:0">opcional · sale arriba del mensaje</span></label>
      <label class="bz-zona" id="bzZona"><input type="file" id="bzImg" accept="image/*"><i id="bzImgMini">${BZ_FOTO}</i><span id="bzImgTx"></span></label>
      <button class="btn-ghost bz-imgq" type="button" id="bzImgQuitar" hidden>Quitar imagen</button>
      <div class="bz-reg">${BZ_REGALO}<label class="fld">Regalo que trae <span class="hint" style="text-transform:none;letter-spacing:0">los mismos de la pestaña Regalos · el alumno lo reclama con «Obtener» antes de que venza</span></label></div>
      ${seg('premio', Object.keys(BZ_PREMIOS).map(k => [k, BZ_PREMIOS[k][0], BZ_PREMIOS[k][1]]))}
      <div class="bz-fila" id="bzCantFila" hidden><div class="bz-seg" id="bzCants"></div><input class="inp" id="bzCant" type="number" min="1" max="10000" style="width:110px"></div>
      <div class="bz-items" id="bzItems" hidden></div>
      <label class="fld">Enlace <span class="hint" style="text-transform:none;letter-spacing:0">opcional · sale un botón «Ir ahora» y la imagen también lo abre</span></label>
      <input class="inp" id="bzEnlace" maxlength="300" placeholder="Ej.: /simulacro o https://…">
      <button class="btn-ghost bz-atajo" type="button" id="bzPlanes">Llevar a Planes</button>
      <label class="fld">Vence <span class="hint" style="text-transform:none;letter-spacing:0">después desaparece y el premio no reclamado se pierde</span></label>
      ${seg('dias', [[7, 'En 7 días'], [15, 'En 15 días'], [30, 'En 30 días']])}
      <div class="bz-pie"><button class="btn-main" type="submit" id="bzEnviar">Enviar</button><button class="btn-ghost" type="button" id="bzLimpiar">Limpiar</button><span class="bz-msg" id="bzMsg"></span></div>
    </form>
    <div class="bz-prev" id="bzPrev"></div>
  </div>
  <div class="bz-env"><h3>Enviados</h3><div id="bzLista"><div class="loader">Cargando…</div></div></div>`;
  const f = $('bzForm');
  f.addEventListener('click', e => {
    const b = e.target.closest('.bz-seg button'); if (!b) return;
    const k = b.parentNode.dataset.k;
    if (k) {
      BZ[k] = k === 'dias' ? +b.dataset.v : b.dataset.v;
      if (k === 'premio' && BZ.premio && BZ.premio !== 'item') BZ.cant = BZ_PREMIOS[BZ.premio][2][1][0];
      if (k === 'premio' && BZ.premio === 'item') bzCatalogo().then(() => bzRefrescar());
    }
    else if (b.dataset.cant) BZ.cant = +b.dataset.cant;
    BZ.seguro = false; bzRefrescar();
  });
  f.addEventListener('input', e => { if (e.target.id === 'bzCant') BZ.cant = Math.max(0, +e.target.value || 0); BZ.seguro = false; bzRefrescar(e.target.id === 'bzCant'); });
  f.addEventListener('click', e => {
    const it = e.target.closest('[data-bzi]'); if (!it) return;
    const id = it.dataset.bzi, k = BZ.items.indexOf(id);
    if (k >= 0) BZ.items.splice(k, 1); else if (BZ.items.length < 12) BZ.items.push(id);
    BZ.seguro = false; bzRefrescar();
  });
  f.addEventListener('submit', e => { e.preventDefault(); bzEnviar(); });
  $('bzImg').addEventListener('change', e => { bzElegirImg(e.target.files[0]); e.target.value = ''; });
  $('bzImgQuitar').addEventListener('click', () => { bzQuitarImg(); BZ.seguro = false; bzRefrescar(); });
  $('bzPlanes').addEventListener('click', () => { $('bzEnlace').value = '/precios'; BZ.seguro = false; bzRefrescar(); });
  const zona = $('bzZona');
  ['dragover', 'dragleave', 'drop'].forEach(t => zona.addEventListener(t, e => { e.preventDefault(); zona.classList.toggle('sobre', t === 'dragover'); if (t === 'drop') bzElegirImg(e.dataTransfer.files[0]); }));
  f.addEventListener('paste', e => {
    const a = [...((e.clipboardData || {}).files || [])].find(x => /^image\//.test(x.type));
    if (a) { e.preventDefault(); bzElegirImg(a); }
  });
  $('bzLimpiar').addEventListener('click', () => { bzQuitarImg(); ['bzTit', 'bzTx', 'bzEnlace', 'bzCod'].forEach(id => $(id).value = ''); Object.assign(BZ, { para: 'todos', tab: 'aviso', premio: '', dias: 30, items: [], seguro: false }); $('bzMsg').textContent = ''; bzRefrescar(); });
  bzRefrescar();
}

// Imagen: se achica a 1200 px (sin recortar) y se sube recién al enviar
function bzQuitarImg() { if (BZ.img) URL.revokeObjectURL(BZ.img.url); BZ.img = null; }
async function bzElegirImg(file) {
  if (!file || BZ.enviando) return;
  const msg = $('bzMsg'); let url = '';
  try {
    if (!/^image\//.test(file.type)) throw new Error('Ese archivo no es una imagen.');
    url = URL.createObjectURL(file);
    const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('No se pudo leer la imagen.')); i.src = url; });
    const k = Math.min(1, 1200 / im.naturalWidth, 1800 / im.naturalHeight), cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(im.naturalWidth * k)); cv.height = Math.max(1, Math.round(im.naturalHeight * k));
    const cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(im, 0, 0, cv.width, cv.height);
    let tipo = 'image/webp', blob = await canvasABlob(cv, tipo, 0.85);
    if (!blob || blob.type !== tipo) {   // navegador sin WebP: JPG con fondo blanco
      tipo = 'image/jpeg'; cx.globalCompositeOperation = 'destination-over'; cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
      blob = await canvasABlob(cv, tipo, 0.86);
    }
    if (blob && blob.size > 1000000) blob = await canvasABlob(cv, tipo, 0.65);
    if (!blob || blob.size > 1000000) throw new Error('La imagen es muy pesada; prueba con otra.');
    bzQuitarImg();
    BZ.img = { blob, ext: tipo === 'image/webp' ? 'webp' : 'jpg', url: URL.createObjectURL(blob), kb: Math.max(1, Math.round(blob.size / 1024)), chica: im.naturalWidth < 500 };
    msg.textContent = '';
  } catch (e) { msg.style.color = '#FF6E6E'; msg.textContent = e.message; if (typeof toast === 'function') toast(e.message, true); }
  finally { if (url) URL.revokeObjectURL(url); }
  BZ.seguro = false; bzRefrescar(true);
}
function bzRuta(u) { const m = /\/object\/public\/anuncios\/(correo\/[\w-]+\.\w+)$/.exec(u || ''); return m ? m[1] : ''; }
function bzBorrarImg(ruta) { if (ruta) MCAuth.listo.then(c => c.storage.from('anuncios').remove([ruta])).then(() => {}, () => {}); }

// Nombre del alumno al lado del ID (usa regalo_buscar, igual que Regalos)
const BZ_NOMS = {};
let bzNomT = 0;
function bzNombre() {
  const caja = $('bzCodNom'), hint = $('bzCodHint'), v = $('bzCod').value.trim();
  clearTimeout(bzNomT);
  const pinta = (cls, txt) => { caja.className = 'bz-alumno' + (cls ? ' ' + cls : ''); caja.textContent = txt; caja.hidden = !txt; hint.hidden = !!txt; };
  if (BZ.para !== 'alumno' || !/^\d{5}$/.test(v)) return pinta('', '');
  if (v in BZ_NOMS) return BZ_NOMS[v] ? pinta('', '✓ ' + BZ_NOMS[v]) : pinta('no', 'No hay alumno con ese ID');
  pinta('busca', 'Buscando…');
  bzNomT = setTimeout(async () => {
    const c = await MCAuth.listo;
    const r = await c.rpc('regalo_buscar', { p_codigo: +v });
    if (r.error) return pinta('', '');
    BZ_NOMS[v] = r.data ? (r.data.apodo || 'Sin apodo') : '';
    if ($('bzCod').value.trim() === v) bzRefrescar(true);
  }, 250);
}

function bzRefrescar(sinCant) {
  document.querySelectorAll('#bzForm .bz-seg[data-k]').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', String(BZ[s.dataset.k]) === b.dataset.v)));
  $('bzCodFila').hidden = BZ.para === 'todos';
  const cod = $('bzCod');
  cod.placeholder = BZ.para === 'clan' ? 'Ej.: K7PX' : 'Ej.: 12345';
  cod.inputMode = BZ.para === 'clan' ? 'text' : 'numeric';
  bzNombre();
  $('bzCodHint').textContent = BZ.para === 'clan' ? 'Código del clan (4 letras, sale en su sala). Llega a los que están en el clan.' : 'ID del alumno (5 números, sale en su tarjeta de jugador).';
  const esItem = BZ.premio === 'item';
  $('bzCantFila').hidden = !BZ.premio || esItem;
  if (BZ.premio && !esItem) {
    $('bzCants').innerHTML = BZ_PREMIOS[BZ.premio][2].map(([v, l]) => `<button type="button" data-cant="${v}" class="${BZ.cant === v ? 'on' : ''}">${l}</button>`).join('');
    $('bzCant').placeholder = BZ.premio === 'infinito' ? 'Horas' : 'Otro';
    if (!sinCant) $('bzCant').value = BZ.cant;
  }
  const bi = $('bzItems');
  bi.hidden = !esItem;
  if (esItem) {
    const lista = (BZ.catalogo || []).filter(i => i.visible !== false || (i.regla || {}).tipo === 'regalo');
    bi.innerHTML = !BZ.catalogo ? '<div class="loader">Cargando ítems…</div>' : lista.length
      ? `<label class="fld" style="margin-top:4px">Elige uno o varios <small style="text-transform:none;letter-spacing:0">${BZ.items.length ? '· ' + BZ.items.length + (BZ.items.length === 1 ? ' elegido' : ' elegidos') + ' (máx. 12)' : '(máx. 12)'}</small></label>
        <div class="rg-items">${lista.map(i => `<button class="rg-it${BZ.items.includes(i.id) ? ' on' : ''}" type="button" data-bzi="${bzEsc(i.id)}"><i${bzImg(i) ? ` style="background-image:url('${bzEsc(bzImg(i))}')"` : ''}></i><b>${bzEsc(i.nom)}</b><small>${bzEsc(BZ_ESP[i.espacio] || i.espacio)}${(i.regla || {}).tipo === 'regalo' ? ' · solo regalo' : ''}</small></button>`).join('')}</div>`
      : '<p class="hint">Aún no hay ítems subidos en Recursos.</p>';
  }
  const mini = $('bzImgMini');
  mini.style.backgroundImage = BZ.img ? `url("${BZ.img.url}")` : ''; mini.innerHTML = BZ.img ? '' : BZ_FOTO;
  $('bzImgTx').innerHTML = BZ.img ? `<b>Imagen lista · ${BZ.img.kb} KB</b>${BZ.img.chica ? 'Es pequeña, puede verse borrosa. ' : ''}Toca para cambiarla.` : '<b>Elegir imagen</b>También puedes arrastrarla o pegarla con Ctrl + V.';
  $('bzImgQuitar').hidden = !BZ.img;
  $('bzCuenta').textContent = $('bzTx').value.length + '/2000';
  const env = $('bzEnviar');
  env.classList.toggle('seguro', BZ.seguro);
  env.textContent = BZ.seguro ? (BZ.para === 'todos' ? '¿Seguro? Enviar a TODOS' : '¿Seguro? Enviar') : 'Enviar';
  // Vista previa
  const P = BZ_PREMIOS[BZ.premio], tit = $('bzTit').value.trim(), tx = $('bzTx').value, en = $('bzEnlace').value.trim();
  $('bzPrev').innerHTML = `<div class="bz-prev-cab disp"><span class="${BZ.tab === 'aviso' ? 'on' : ''}" data-bztab="aviso" role="button" tabindex="0">Avisos</span><span class="${BZ.tab === 'sistema' ? 'on' : ''}" data-bztab="sistema" role="button" tabindex="0">Sistema</span><em>Correo</em></div>
    <div class="bz-prev-hint">Así lo ve el alumno</div>
    <div class="bz-carta">${BZ_CLIP}<h3 class="disp">${bzEsc(tit || 'Título del mensaje')}</h3>
    <div class="de">De: <b>Modo Cachimbo</b> · Ahora${bzTrae() ? ` · <i>Vence en ${BZ.dias} días</i>` : ''}</div>
    ${BZ.img ? `<img class="im" src="${BZ.img.url}" alt="">` : ''}
    <div class="tx">${bzTexto(tx) || (BZ.img ? ' ' : '') || '<p style="color:#8a85a0">Aquí sale tu mensaje.</p>'}</div>
    ${en ? '<span class="ir">Ir ahora ›</span>' : ''}
    ${bzTrae() ? `<div class="bz-adj"><div class="bz-fcs">${esItem
      ? BZ.items.map(id => { const i = bzItem(id); return `<span class="bz-fc it" style="--pc:${P[1]};background-image:url('${bzEsc(bzImg(i))}')"><b>${bzEsc(i ? i.nom : id)}</b></span>`; }).join('')
      : `<span class="bz-fc" style="--pc:${P[1]}">${BZ_ICO[BZ.premio] || ''}<b>${bzCantTxt(BZ.premio, BZ.cant || 0)}</b></span>`}</div><span class="bz-ob disp">Obtener</span></div>` : ''}</div>`;
}
function bzTrae() { return BZ.premio === 'item' ? BZ.items.length > 0 : !!BZ.premio; }
function bzRegaloTxt(p, items) {
  if (!p) return '';
  if (p.tipo === 'item') { const n = (items || []).length; return n === 1 ? ((bzItem(items[0]) || {}).nom || 'Ítem') : n + ' ítems'; }
  return p.tipo === 'infinito' ? bzCantTxt('infinito', p.cantidad) + ' corazones' : '+' + p.cantidad + ' ' + bzNom(p.tipo);
}

async function bzEnviar() {
  if (BZ.enviando) return;
  const msg = $('bzMsg'), tit = $('bzTit').value.trim(), tx = $('bzTx').value.trim(), cod = $('bzCod').value.trim();
  msg.style.color = '#FF6E6E';
  if (!tit) { msg.textContent = 'Falta el título.'; $('bzTit').focus(); return; }
  if (BZ.para !== 'todos' && !cod) { msg.textContent = BZ.para === 'clan' ? 'Falta el código del clan.' : 'Falta el ID del alumno.'; $('bzCod').focus(); return; }
  if (BZ.premio === 'item' && !BZ.items.length) { msg.textContent = 'Elige al menos un ítem de colección.'; return; }
  if (BZ.premio && BZ.premio !== 'item' && !(BZ.cant >= 1 && BZ.cant <= 10000)) { msg.textContent = 'La cantidad del premio va de 1 a 10000.'; return; }
  // Primer clic: pide confirmar (sobre todo para «Todos»)
  if (!BZ.seguro) { BZ.seguro = true; msg.textContent = ''; bzRefrescar(); return; }
  BZ.enviando = true; msg.style.color = ''; msg.textContent = 'Enviando…';
  let ruta = '';
  try {
    const c = await MCAuth.listo, extra = {};
    if (BZ.img) {
      msg.textContent = 'Subiendo la imagen…';
      const nueva = 'correo/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + BZ.img.ext;
      const up = await c.storage.from('anuncios').upload(nueva, BZ.img.blob, { contentType: BZ.img.blob.type, cacheControl: '31536000', upsert: false });
      if (up.error) throw up.error;
      ruta = nueva; extra.p_imagen = c.storage.from('anuncios').getPublicUrl(nueva).data.publicUrl;
      msg.textContent = 'Enviando…';
    }
    const r = await c.rpc('buzon_enviar', { ...extra, p_titulo: tit, p_cuerpo: tx, p_destino: BZ.para, p_codigo: BZ.para === 'todos' ? null : cod,
      p_premio_tipo: BZ.premio || null, p_premio_cant: BZ.premio && BZ.premio !== 'item' ? BZ.cant : null, p_items: BZ.premio === 'item' ? BZ.items : null, p_dias: BZ.dias || null, p_tipo: BZ.tab, p_enlace: $('bzEnlace').value.trim() || null });
    if (r.error) throw r.error;
    ruta = ''; bzQuitarImg();
    ['bzTit', 'bzTx', 'bzEnlace'].forEach(id => $(id).value = '');
    BZ.seguro = false; BZ.items = []; bzRefrescar();
    msg.style.color = '#9BE15D'; msg.textContent = '¡Enviado! Ya está en el Correo.';
    if (typeof toast === 'function') toast('Mensaje enviado al Correo');
    bzCargarEnviados();
  } catch (e) {
    const conImg = !!ruta; bzBorrarImg(ruta);   // no se envió: la imagen no queda suelta
    BZ.seguro = false; bzRefrescar();
    msg.style.color = '#FF6E6E';
    msg.textContent = conImg && /function|schema cache|does not exist/i.test(e.message || '') ? 'Falta correr supabase/219-correo-imagen.sql en Supabase.' : /function|does not exist|premio_tipo_check/i.test(e.message || '') ? 'Falta correr supabase/204-correo-regalos.sql en Supabase.' : (e.message || 'No se pudo enviar.');
  }
  BZ.enviando = false;
}

async function bzCargarEnviados() {
  const caja = $('bzLista'); if (!caja) return;
  try {
    const c = await MCAuth.listo;
    const r = await c.rpc('buzon_enviados');
    if (r.error) throw r.error;
    BZ.lista = r.data || [];
  } catch (e) {
    caja.innerHTML = `<p class="hint" style="color:#FF6E6E">${/function|does not exist/i.test(e.message || '') ? 'Falta correr supabase/202-buzon.sql en Supabase.' : bzEsc(e.message || 'No se pudo cargar.')}</p>`;
    return;
  }
  if (!BZ.lista.length) { caja.innerHTML = '<p class="hint">Aún no enviaste mensajes.</p>'; return; }
  if (BZ.lista.some(m => m.items) && !BZ.catalogo) { await bzCatalogo(); }
  caja.innerHTML = BZ.lista.map(m => {
    const P = m.premio && BZ_PREMIOS[m.premio.tipo];
    return `<div class="bz-it t-${m.tipo === 'aviso' ? 'aviso' : 'sistema'}">${m.imagen ? `<img class="mini" src="${bzEsc(m.imagen)}" alt="" loading="lazy">` : ''}<div><b>${bzEsc(m.titulo)}</b>
      <small><span class="bz-tag tp">${m.tipo === 'aviso' ? 'Avisos' : 'Sistema'}</span><span class="bz-tag">${m.destino === 'todos' ? 'Todos' : m.destino === 'alumno' ? 'Alumno ' + bzEsc(m.para || '') : 'Clan ' + bzEsc(m.para || '')}</span>${P ? `<span class="bz-tag" style="color:${P[1]}">${bzEsc(bzRegaloTxt(m.premio, m.items))}</span>` : ''}${bzFecha(m.creado)}${' · vence el ' + bzFecha(m.vence || new Date(new Date(m.creado).getTime() + 30 * 864e5))}</small></div>
      <div class="n"><b>${m.leidos}</b> lo leyeron${P ? `<br><b>${m.recogidos}</b> recogieron` : ''}</div>
      <button class="btn-ghost" type="button" data-bz-quitar="${m.id}">Quitar</button></div>`;
  }).join('');
}

// Las pestañas de la vista previa también cambian la pestaña del correo
document.addEventListener('click', e => { const t = e.target.closest('[data-bztab]'); if (!t) return; BZ.tab = t.dataset.bztab; BZ.seguro = false; bzRefrescar(); });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-bz-quitar]'); if (!b) return;
  if (b.dataset.seguro !== '1') { b.dataset.seguro = '1'; b.textContent = '¿Quitar del Correo?'; b.style.color = '#FF6E6E'; return; }
  b.disabled = true;
  const c = await MCAuth.listo;
  const r = await c.rpc('buzon_quitar', { p_id: +b.dataset.bzQuitar });
  if (r.error) { b.disabled = false; if (typeof toast === 'function') toast(r.error.message || 'No se pudo quitar', true); return; }
  bzBorrarImg(bzRuta(((BZ.lista || []).find(m => String(m.id) === b.dataset.bzQuitar) || {}).imagen));
  if (typeof toast === 'function') toast('Se quitó del Correo de los alumnos');
  bzCargarEnviados();
});
