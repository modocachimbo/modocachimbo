/* =========================================================
   Panel · Familia (Web) — solo admin
   Edita la página familia.html: El proyecto, Nuestro CEO (foto,
   datos, redes, mensaje) y Mis cachimbos (con foto, carrera, ciclo,
   puesto en su carrera, puesto en el cómputo general y puntaje).
   Se guarda en Supabase (tabla ajustes, clave 'familia'; función
   guardar_ajuste de supabase/05-perfil-config.sql). Las fotos van al
   bucket 'recursos', carpeta familia/. Si nunca se guardó, se parte
   de lo que hoy muestra la página (FAM_BASE).
   ========================================================= */
const FAM = { v: null, cargado: false, cambios: false, guardado: null, subiendo: 0, nuevas: [], abierto: new Set() };
const FAM_CEO_W = 720, FAM_CEO_H = 720, FAM_CA_W = 600, FAM_CA_H = 800;

const FAM_BASE = {
  proyecto: {
    que: 'Modo Cachimbo es una plataforma para prepararte para el examen de admisión de la UNJFSC estudiando como si jugaras. Tienes libros, seminarios, exámenes pasados y simulacros como el real. Además, retas a tus amigos en duelos, subes de rango, cumples misiones y tu búho te acompaña en cada tema.',
    como: 'Nació en enero de 2026 de la mano del profe Javier Rojas. Después de años en el aula, vio que muchos chicos querían estudiar pero se aburrían con los métodos de siempre. Así creó un lugar donde estudiar engancha tanto como un juego.',
    mision: 'Ayudar a cada estudiante a ingresar a la universidad, haciendo que estudiar sea divertido y constante.',
    vision: 'Ser la plataforma preuniversitaria favorita del Perú, donde cada cachimbo encuentra su camino.',
    estilo: 'Aprender jugando: retos cortos, premios por tu esfuerzo y cero aburrimiento.'
  },
  ceo: {
    foto: '',
    rol: 'CEO y fundador de Modo Cachimbo',
    nombre: 'Javier Rojas Olortegui',
    frase: 'Estudiar también puede ser divertido. ¡Activa tu modo cachimbo!',
    bio: 'Profesor de Educación Secundaria en Biología, Química y Tecnología de los Alimentos, formado en la Universidad Nacional José Faustino Sánchez Carrión, con maestría en Docencia Superior e Investigación Universitaria. Además, es diseñador gráfico formado en Zegel IPAE, y esa mirada creativa se nota en cada rincón de Modo Cachimbo. Lleva 5 años enseñando en colegio y 3 en academias preuniversitarias, preparando a jóvenes para su examen de admisión.\n\nEn enero de 2026 creó Modo Cachimbo al ver que muchos estudiantes querían enfocarse en el estudio, pero se aburrían con los métodos de siempre. Así nació una plataforma donde estudiar se siente como un juego: duelos, rangos, misiones y un búho que te acompaña en cada tema.',
    hitos: [
      { t: 'Estudió', v: 'Educación · UNJFSC', s: 'Maestría · Diseño gráfico (Zegel IPAE)' },
      { t: 'Enseña', v: 'Química, Biología, Física y Anatomía', s: '' },
      { t: 'Experiencia', v: '8 años', s: '5 en colegio · 3 en academia' },
      { t: 'TikTok', v: '+200 mil seguidores', s: '' }
    ],
    redes: { tiktok: 'https://www.tiktok.com/@proferojitas', instagram: 'https://www.instagram.com/proferojitas/', facebook: 'https://www.facebook.com/JavierRojasOlortegui', youtube: '' },
    mensajeTit: 'Para ti, cachimbo',
    mensaje: 'Cada esfuerzo que hagas hoy tendrá su recompensa. No importa si empiezas desde cero: avanza un poco cada día, aprende de tus errores y confía en ti. ¡Nos vemos en la universidad!'
  },
  cachimbos: []
};

(function estilosFamilia() {
  const st = document.createElement('style');
  st.textContent = `
  .fam-tabs { display: flex; gap: 8px; margin: 0 0 14px; flex-wrap: wrap; }
  .fam-tabs button { padding: 9px 18px; border-radius: 99px; border: 1.5px solid rgba(255,255,255,.12); background: transparent; color: inherit; font: 800 14px Nunito, sans-serif; cursor: pointer; }
  .fam-tabs button.on { background: #C6E000; border-color: #C6E000; color: #151A03; }
  #famBody[data-ft="proyecto"] [data-ft]:not([data-ft="proyecto"]), #famBody[data-ft="ceo"] [data-ft]:not([data-ft="ceo"]), #famBody[data-ft="cachimbos"] [data-ft]:not([data-ft="cachimbos"]) { display: none !important; }
  #famBody textarea.inp { resize: vertical; font-family: inherit; line-height: 1.45; min-height: 84px; overflow: hidden; }
  .fam-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .fam-tres { display: grid; grid-template-columns: 1fr 1.4fr 1.4fr; gap: 8px; margin-top: 8px; }
  .fam-ceo { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 18px; align-items: start; }
  .fam-foto { position: relative; border-radius: 16px; overflow: hidden; background: #110D20 center/cover no-repeat; border: 2px solid #2F284E; display: grid; place-items: center; color: var(--text-dim); font: 800 12px Nunito, sans-serif; text-align: center; }
  .fam-foto.ceo { aspect-ratio: 1; }
  .fam-pv { position: relative; }
  .fam-pv.cargando::after, .fam-foto.cargando::after { content: "Subiendo…"; position: absolute; inset: 0; display: grid; place-items: center; background: rgba(11,8,24,.7); color: #fff; font: 900 12px Nunito, sans-serif; }
  .fam-fbtn { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .fam-fbtn .btn-ghost { padding: 7px 12px; font-size: 12.5px; }
  .fam-ca { display: flex; gap: 14px; padding: 14px 0; border-top: 1px solid #221C3C; }
  .fam-ca:first-of-type { border-top: 0; }
  .fam-ca > div:last-child { flex: 1; min-width: 0; }
  .fam-ca-g { display: grid; grid-template-columns: 1.4fr 1.6fr .8fr; gap: 8px; }
  .fam-ca-g2 { display: grid; grid-template-columns: .9fr .9fr .8fr 1.2fr auto; gap: 8px; margin-top: 8px; align-items: end; }
  .fam-ca label { margin: 0 0 4px !important; }
  .fam-chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 4px; }
  .fam-chips button { padding: 6px 14px; border-radius: 99px; border: 1.5px solid #2F284E; background: transparent; color: inherit; font: 800 13px Nunito, sans-serif; cursor: pointer; }
  .fam-chips button.on { background: #2F284E; border-color: #C6E000; }
  .fam-pv { display: flex; gap: 10px; align-items: flex-start; }
  .fam-pv small { display: block; font: 800 10.5px Nunito, sans-serif; color: var(--text-dim); text-transform: uppercase; letter-spacing: .05em; margin-bottom: 4px; }
  .fam-pv-card { --c: #A99FC8; position: relative; width: 104px; aspect-ratio: 3 / 4.1; border-radius: 12px; overflow: hidden; border: 2px solid var(--c); background: linear-gradient(160deg, color-mix(in srgb, var(--c) 30%, #1B1633), #0B0818 75%); }
  .fam-pv-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; -webkit-mask-image: linear-gradient(180deg, #000 45%, transparent 88%); mask-image: linear-gradient(180deg, #000 45%, transparent 88%); }
  .fam-pv-card img.buho-pre { inset: auto; top: 6%; left: -30%; width: 160%; height: auto; object-fit: contain; -webkit-mask-image: linear-gradient(180deg, #000 45%, transparent 70%); mask-image: linear-gradient(180deg, #000 45%, transparent 70%); }
  .fam-pv-podio img.buho-pre { top: 6%; height: 135%; object-fit: contain; object-position: center top; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent 92%); mask-image: linear-gradient(180deg, #000 55%, transparent 92%); }
  .fam-chips { align-items: center; }
  .fam-chips button.fam-agregar { margin-left: auto; padding: 10px 18px; border: 0; border-radius: 12px; color: #0e0e0e; background: var(--accent, #C6E000); font-size: 14px; }
  .fam-mini-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; margin-top: 14px; }
  .fam-mini { --c: #A99FC8; position: relative; padding: 8px; border-radius: 16px; background: #110D20; border: 2px solid color-mix(in srgb, var(--c) 45%, #221C3C); }
  .fam-mini .fam-pv-card { width: 100%; }
  .fam-mini .fam-pv-card b { font-size: 15px; left: 8px; right: 8px; bottom: 8px; }
  .fam-mini .fam-pv-card em { position: absolute; top: 6px; left: 6px; padding: 1px 7px; border-radius: 6px; background: var(--c); color: #120e22; font: italic 900 15px/1.2 'Barlow Condensed', Nunito, sans-serif; }
  .fam-mini-car { margin: 7px 2px 6px; font: 800 11.5px/1.3 Nunito, sans-serif; color: var(--c); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .fam-mini-d { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
  .fam-mini-d span { padding: 4px 1px; border-radius: 8px; background: #1B1633; text-align: center; font: 900 12.5px/1.1 Nunito, sans-serif; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  @media (max-width: 480px) { .fam-mini-grid { gap: 8px; } .fam-mini { padding: 6px; } .fam-mini-d { gap: 3px; } .fam-mini-d span { font-size: 11px; } .fam-mini-d small { font-size: 8px; } }
  .fam-mini-d small { display: block; font: 800 9px Nunito, sans-serif; color: var(--text-dim); text-transform: uppercase; letter-spacing: .04em; }
  .fam-lapiz { position: absolute; top: 2px; right: 2px; width: 36px; height: 36px; border-radius: 50%; border: 2px solid #0B0818; background: #C6E000; color: #151A03; display: grid; place-items: center; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,.4); }
  .fam-lapiz:hover { transform: scale(1.08); }
  .fam-lapiz svg { width: 17px; height: 17px; }
  .fam-nuevo { border-style: dashed !important; color: #C6E000 !important; }
  .fam-ciclo-form { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 10px; padding: 12px; border-radius: 14px; background: #110D20; border: 2px solid #2F284E; }
  .fam-ciclo-form[hidden] { display: none; }
  .fam-ciclo-form b { font: 900 14px Nunito, sans-serif; margin-right: 6px; }
  .fam-ciclo-form select { width: auto; }
  .fam-ciclo-pv { font: italic 900 22px 'Barlow Condensed', Nunito, sans-serif; color: #C6E000; padding: 0 6px; }
  .fam-pv-card img.buho { inset: 12% 0 auto; height: 55%; object-fit: contain; -webkit-mask-image: none; mask-image: none; }
  .fam-pv-card b { position: absolute; left: 6px; right: 6px; bottom: 6px; font: italic 900 12px/1 'Barlow Condensed', Nunito, sans-serif; text-transform: uppercase; color: #fff; overflow-wrap: anywhere; }
  .fam-pv-podio { --m: #FFC800; position: relative; width: 176px; aspect-ratio: 1.55; border-radius: 12px; overflow: hidden; border: 2px solid var(--m); background: linear-gradient(150deg, #2a1a52, #0f0b22 70%); }
  .fam-pv-podio.plata { --m: #C9CFE0; }
  .fam-pv-podio > span { position: absolute; top: 0; right: 0; bottom: 0; width: 60%; }
  .fam-pv-podio img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; -webkit-mask-image: radial-gradient(ellipse 55% 70% at 55% 38%, #000 55%, transparent 100%); mask-image: radial-gradient(ellipse 55% 70% at 55% 38%, #000 55%, transparent 100%); }
  .fam-pv-podio img.buho { inset: 8% 0 auto; height: 84%; object-fit: contain; -webkit-mask-image: none; mask-image: none; }
  .fam-pv-podio b { position: absolute; left: 8px; bottom: 8px; width: 46%; font: italic 900 13px/1 'Barlow Condensed', Nunito, sans-serif; text-transform: uppercase; color: #fff; }
  .fam-pv-podio i { position: absolute; left: 8px; top: 2px; font: italic 900 30px/1 'Barlow Condensed', sans-serif; color: transparent; -webkit-text-stroke: 1px var(--m); }
  .fam-enc { display: flex; align-items: center; gap: 8px; margin-top: 8px; font: 800 12px Nunito, sans-serif; color: var(--text-dim); }
  .fam-enc input { flex: 1; accent-color: #C6E000; }
  .fam-modal { position: fixed; inset: 0; z-index: 9000; background: rgba(5,3,12,.8); display: flex; flex-direction: column; align-items: center; padding: 16px; gap: 10px; }
  .fam-modal .fam-mbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: center; }
  .fam-modal iframe { flex: 1; width: 100%; max-width: 1280px; border: 2px solid #2F284E; border-radius: 14px; background: #0B0818; transition: max-width .2s; }
  .fam-modal.cel iframe { max-width: 390px; }
  .fam-error { margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: #3A1414; border: 2px solid #A33; color: #FFD0D0; font: 800 13px/1.5 Nunito, sans-serif; }
  .fam-car { background-image: linear-gradient(45deg, transparent 50%, #777 50%), linear-gradient(135deg, #777 50%, transparent 50%); background-position: calc(100% - 16px) 50%, calc(100% - 11px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 28px; }
  .fam-pop { position: fixed; z-index: 9500; max-height: min(420px, 60vh); overflow: auto; background: #151127; border: 2px solid #2F284E; border-radius: 14px; box-shadow: 0 16px 40px rgba(0,0,0,.55); padding: 6px; overscroll-behavior: contain; }
  .fam-pop h5 { --c: #A99FC8; position: sticky; top: -6px; display: flex; align-items: center; gap: 8px; margin: 0 -6px; padding: 10px 12px 8px; background: #151127; font: 900 11.5px Nunito, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: var(--c); border-bottom: 1px solid #221C3C; }
  .fam-pop h5 b { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 6px; background: var(--c); color: #120e22; font-size: 11px; letter-spacing: 0; }
  .fam-pop h5 small { margin-left: auto; font-weight: 800; letter-spacing: 0; text-transform: none; color: var(--text-dim); }
  .fam-pop button { --c: #A99FC8; display: flex; align-items: center; gap: 10px; width: 100%; padding: 9px 10px; border: 0; border-radius: 9px; background: none; color: var(--text); font: 700 14px Nunito, sans-serif; text-align: left; cursor: pointer; }
  .fam-pop button::before { content: ""; width: 4px; height: 18px; border-radius: 3px; background: var(--c); flex: none; opacity: .55; }
  .fam-pop button:hover, .fam-pop button.on { background: color-mix(in srgb, var(--c) 16%, transparent); }
  .fam-pop button.on::before, .fam-pop button:hover::before { opacity: 1; }
  .fam-pop button.sel { color: var(--c); font-weight: 900; }
  .fam-pop mark { background: none; color: var(--c); font-weight: 900; }
  .fam-pop .fam-nada { padding: 12px; font: 700 13px Nunito, sans-serif; color: var(--text-dim); }
  .fam-acc { display: flex; gap: 8px; align-items: end; }
  .btn-ghost.rojo { color: #FF6B6B; border-color: rgba(255,107,107,.55); }
  .fam-pista { font: 800 11.5px Nunito, sans-serif; color: var(--text-dim); margin-top: 6px; }
  .fam-pista i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; vertical-align: -1px; margin-right: 4px; }
  @media (max-width: 760px) {
    .fam-dos, .fam-tres, .fam-ceo, .fam-ca-g { grid-template-columns: 1fr; }
    .fam-foto.ceo { max-width: 220px; }
    /* Botones de guardar fijos abajo, siempre a mano */
    #tab-familia { padding-bottom: 130px; }
    #tab-familia .fam-acciones { position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; display: grid !important; grid-template-columns: 1fr 1.5fr; gap: 8px !important;
      padding: 10px 14px calc(10px + env(safe-area-inset-bottom)); background: rgba(11,8,24,.96); border-top: 1px solid #2F284E; backdrop-filter: blur(8px); }
    #tab-familia .fam-acciones button { width: 100%; padding: 11px 10px; font-size: 13px; justify-content: center; text-align: center; }
    #famEstado { grid-column: 1 / -1; text-align: center; font-size: 12px; }
    #famEstado:empty { display: none; }
    .fam-acciones:not(:has(#famCancelar[hidden])) { grid-template-columns: 1fr 1fr; }
    .fam-acciones:not(:has(#famCancelar[hidden])) #famGuardar { grid-column: 1 / -1; }
    /* Pestañas en una sola fila */
    .fam-tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; }
    .fam-tabs button { flex: none; padding: 8px 13px; font-size: 13px; white-space: nowrap; }
    /* Cuadritos del CEO: cada uno en su cajita */
    .fam-tres { gap: 6px; padding: 10px; border: 1px dashed #2F284E; border-radius: 12px; margin-top: 10px; }
    /* Cada cachimbo en su tarjeta */
    .fam-ca { flex-direction: column; gap: 12px; padding: 12px; margin-top: 12px; border: 1px solid #2F284E !important; border-radius: 14px; background: rgba(255,255,255,.02); }
    .fam-ca > div:first-child { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 12px; align-items: start; }
    .fam-ca > div:first-child > .fam-pv { grid-row: span 3; }
    .fam-ca > div:first-child > .fam-fbtn { margin-top: 18px; }
    .fam-ca > div:first-child:has(.fam-pv > :nth-child(2)) { display: block; }
    .fam-ca > div:first-child:has(.fam-pv > :nth-child(2)) > .fam-fbtn { margin-top: 8px; }
    .fam-ca > div:first-child > .fam-enc { flex-wrap: wrap; }
    .fam-ca-g2 { grid-template-columns: 1fr 1fr; }
    .fam-acc { grid-column: 1 / -1; }
    .fam-acc button { flex: 1; }
  }`;
  document.head.appendChild(st);
})();

const FAM_BLOQUE = { A: ['Ingenierías', '#1CB0F6'], B: ['Ciencias de la salud', '#C6E000'], C: ['Humanidades y educación', '#CE82FF'], D: ['Ciencias económicas', '#FF9600'] };
const famRuta = url => (String(url || '').split('/object/public/recursos/')[1] || '').split('?')[0];
const famCopia = o => JSON.parse(JSON.stringify(o));
// Las fotos de Supabase ya vienen completas; las de assets/ son de la web (el panel está en /panel/)
const famSrc = u => /^https:/.test(u || '') ? u : '../' + String(u || '').replace(/^\/+/, '');

// Une lo guardado con lo de por defecto (lo que falta se toma de FAM_BASE)
function famMezclar(g) {
  const b = famCopia(FAM_BASE);
  if (!g || typeof g !== 'object') return b;
  g = famCopia(g);
  Object.assign(b.proyecto, g.proyecto || {});
  const c = g.ceo || {};
  Object.assign(b.ceo, c, { redes: Object.assign(b.ceo.redes, c.redes || {}) });
  if (!Array.isArray(b.ceo.hitos)) b.ceo.hitos = famCopia(FAM_BASE.ceo.hitos);
  while (b.ceo.hitos.length < 4) b.ceo.hitos.push({ t: '', v: '', s: '' });
  b.cachimbos = Array.isArray(g.cachimbos) ? g.cachimbos : [];
  b.ciclos = Array.isArray(g.ciclos) ? g.ciclos : [];
  return b;
}

// Bloque de la carrera según assets/carreras.js (como lo calcula familia.html)
function famBloqueAuto(carrera) {
  const M = window.MCCarreras;
  if (!M || !carrera) return null;
  let b = M.bloqueDe(carrera);
  const n = M.norm(carrera);
  if (!b && n) M.bloques.some(x => x.carreras.some(k => { const m = M.norm(k); if (m.indexOf(n) === 0 || n.indexOf(m) === 0) { b = x; return true; } return false; }));
  return b ? b.id : null;
}

async function cargarFamilia(forzar) {
  if (FAM.cargado && !forzar) return;
  const body = $('famBody');
  body.innerHTML = '<div class="loader">Cargando…</div>';
  $('famGuardar').disabled = true;
  let c;
  try { c = await MCAuth.listo; }
  catch (e) { body.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  if (!MCAuth.usuario()) {
    body.innerHTML = `<div class="state-msg al-login">Para editar Familia entra con tu cuenta de Google de administrador.
      <button class="btn-main" type="button" id="famEntrar">Entrar con Google</button></div>`;
    $('famEntrar').addEventListener('click', () => MCAuth.entrarGoogle());
    return;
  }
  const r = await c.from('ajustes').select('valor').eq('clave', 'familia').maybeSingle();
  if (r.error) { body.innerHTML = '<div class="state-msg error">No se pudo leer Familia. Intenta de nuevo.</div>'; return; }
  FAM.guardado = r.data && r.data.valor || null;
  FAM.v = famMezclar(FAM.guardado);
  FAM.cargado = true; FAM.cambios = false; FAM.abierto.clear(); famBotonCancelar();
  famEstado(FAM.guardado ? '' : 'Mostrando lo que hoy sale en la página. Cámbialo y toca Guardar.');
  pintarFamilia();
}

function famEstado(t) { $('famEstado').textContent = t || ''; }
function famCambio() { FAM.cambios = true; $('famGuardar').disabled = !!FAM.subiendo; famBotonCancelar(); famEstado('Hay cambios sin guardar'); famBorrador(); }
// «Cancelar cambios»: vuelve a lo último guardado y borra las fotos subidas que no se guardaron
function famBotonCancelar() {
  const b = $('famCancelar'); if (!b) return;
  b.hidden = !FAM.cambios; b.disabled = !!FAM.subiendo;
  if (b.hidden) { b.dataset.seguro = ''; b.textContent = 'Cancelar cambios'; b.classList.remove('rojo'); }
}
function famCancelar() {
  const b = $('famCancelar');
  if (!FAM.cambios || FAM.subiendo) return;
  if (b.dataset.seguro !== '1') {
    b.dataset.seguro = '1'; b.textContent = '¿Descartar todo? Toca otra vez'; b.classList.add('rojo');
    clearTimeout(FAM.tCancelar);
    FAM.tCancelar = setTimeout(() => { b.dataset.seguro = ''; b.textContent = 'Cancelar cambios'; b.classList.remove('rojo'); }, 4000);
    return;
  }
  clearTimeout(FAM.tCancelar);
  const guardadas = famUsa(FAM.guardado), sobran = FAM.nuevas.filter(x => guardadas.indexOf(x) < 0);
  if (sobran.length) MCAuth.listo.then(c => c.storage.from('recursos').remove(sobran)).then(() => {}, () => {});
  FAM.nuevas = [];
  FAM.v = famMezclar(FAM.guardado); FAM.cambios = false;
  try { localStorage.removeItem('mc_familia_borrador'); } catch (e) { /* nada */ }
  $('famErr').hidden = true; $('famGuardar').disabled = true;
  famBotonCancelar(); famEstado('Cambios descartados');
  toast('Listo: quedó como estaba guardado');
  pintarFamilia();
}
const famUsa = o => [o && o.ceo && o.ceo.foto].concat(((o && o.cachimbos) || []).map(x => x.foto)).map(famRuta).filter(Boolean);
// Lo que se está editando, para la vista previa (familia.html?borrador=1 lo lee)
function famBorrador() { try { localStorage.setItem('mc_familia_borrador', JSON.stringify(FAM.v)); } catch (e) { /* lleno */ } }
function famVistaPrevia() {
  if (!FAM.v) return;
  famBorrador();
  const ft = $('famBody').dataset.ft || 'proyecto';
  const m = document.createElement('div'); m.className = 'fam-modal';
  m.innerHTML = `<div class="fam-mbar"><button class="btn-ghost" type="button" data-d="pc">PC</button><button class="btn-ghost" type="button" data-d="cel">Celular</button>
    <span class="hint" style="margin:0">Así se verá. Aún no está publicado: falta tocar Guardar.</span><button class="btn-main" type="button" data-cerrar>Cerrar</button></div>
    <iframe src="../familia.html?borrador=1#${ft}" title="Vista previa de Familia"></iframe>`;
  m.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-cerrar')) m.remove(); else m.classList.toggle('cel', b.dataset.d === 'cel');
  });
  document.body.appendChild(m);
}
addEventListener('beforeunload', e => { if (FAM.cambios) { e.preventDefault(); e.returnValue = ''; } });

function famCampo(id, label, valor, tipo, ph) {
  const v = esc(valor == null ? '' : valor);
  return `<label for="${id}">${label}</label>` + (tipo === 'area'
    ? `<textarea class="inp" id="${id}" data-k="${id}" placeholder="${esc(ph || '')}">${v}</textarea>`
    : `<input class="inp" id="${id}" data-k="${id}" value="${v}" placeholder="${esc(ph || '')}"${tipo === 'num' ? ' inputmode="numeric"' : ''}>`);
}

function pintarFamilia() {
  famPopCerrar();
  const v = FAM.v, p = v.proyecto, c = v.ceo, ft = $('famBody').dataset.ft || 'proyecto';
  const fotoCeo = c.foto ? famSrc(c.foto) : '../assets/familia/ceo.webp';
  $('famBody').dataset.ft = ft;
  $('famBody').innerHTML = `
    <div class="fam-tabs">
      <button type="button" data-ir="proyecto" class="${ft === 'proyecto' ? 'on' : ''}">El proyecto</button>
      <button type="button" data-ir="ceo" class="${ft === 'ceo' ? 'on' : ''}">Nuestro CEO</button>
      <button type="button" data-ir="cachimbos" class="${ft === 'cachimbos' ? 'on' : ''}">Mis cachimbos (${v.cachimbos.length})</button>
    </div>

    <div class="agp-form" data-ft="proyecto">
      <h3>Nuestra historia</h3>
      ${famCampo('p.que', '¿Qué es Modo Cachimbo?', p.que, 'area')}
      ${famCampo('p.como', '¿Cómo empezó?', p.como, 'area')}
    </div>
    <div class="agp-form" data-ft="proyecto">
      <h3>Lo que nos mueve</h3>
      ${famCampo('p.mision', 'Misión', p.mision, 'area')}
      ${famCampo('p.vision', 'Visión', p.vision, 'area')}
      ${famCampo('p.estilo', 'Nuestro estilo', p.estilo, 'area')}
    </div>

    <div class="agp-form" data-ft="ceo">
      <h3>Datos del CEO</h3>
      <div class="fam-ceo">
        <div>
          <label>Foto (cuadrada)</label>
          <div class="fam-foto ceo" id="famFotoCeo" style="background-image:url('${esc(fotoCeo)}')"></div>
          <div class="fam-fbtn"><button class="btn-ghost" type="button" data-foto="ceo">Cambiar foto</button></div>
          <p class="fam-pista">Se recorta al centro en cuadrado.</p>
        </div>
        <div>
          <div class="fam-dos">
            <div>${famCampo('c.nombre', 'Nombre', c.nombre)}</div>
            <div>${famCampo('c.rol', 'Cargo', c.rol)}</div>
          </div>
          ${famCampo('c.frase', 'Frase', c.frase)}
          ${famCampo('c.bio', 'Biografía (deja una línea en blanco entre párrafos)', c.bio, 'area')}
        </div>
      </div>
    </div>
    <div class="agp-form" data-ft="ceo">
      <h3>Cuadritos (Estudió, Enseña…)</h3>
      <p class="hint" style="margin:0">Título, texto y un detalle pequeño (opcional). Si dejas uno vacío, no sale.</p>
      ${c.hitos.map((h, i) => `<div class="fam-tres">
        <input class="inp" data-k="h.${i}.t" value="${esc(h.t)}" placeholder="Título" aria-label="Título ${i + 1}">
        <input class="inp" data-k="h.${i}.v" value="${esc(h.v)}" placeholder="Texto" aria-label="Texto ${i + 1}">
        <input class="inp" data-k="h.${i}.s" value="${esc(h.s)}" placeholder="Detalle (opcional)" aria-label="Detalle ${i + 1}">
      </div>`).join('')}
    </div>
    <div class="agp-form" data-ft="ceo">
      <h3>Redes sociales</h3>
      <p class="hint" style="margin:0">Pega el enlace completo (https://…). Las que dejes vacías no salen.</p>
      <div class="fam-dos">
        <div>${famCampo('r.tiktok', 'TikTok', c.redes.tiktok, '', 'https://www.tiktok.com/@…')}</div>
        <div>${famCampo('r.instagram', 'Instagram', c.redes.instagram, '', 'https://www.instagram.com/…')}</div>
        <div>${famCampo('r.facebook', 'Facebook', c.redes.facebook, '', 'https://www.facebook.com/…')}</div>
        <div>${famCampo('r.youtube', 'YouTube', c.redes.youtube, '', 'https://www.youtube.com/@…')}</div>
      </div>
    </div>
    <div class="agp-form" data-ft="ceo">
      <h3>Mensaje</h3>
      ${famCampo('c.mensajeTit', 'Título', c.mensajeTit)}
      ${famCampo('c.mensaje', 'Texto', c.mensaje, 'area')}
    </div>

    <div class="agp-form" data-ft="cachimbos">
      <h3>Mis cachimbos</h3>
      <p class="hint" style="margin:0">Cada cachimbo tiene dos puestos: en su carrera y en el cómputo general (si salió en él). El 1.° y 2.° del cómputo general salen en el podio animado. El color de la tarjeta sale del bloque de la carrera; si no la reconoce, elige el bloque a mano. Sin foto sale un búho. Foto vertical (3:4), de preferencia con fondo blanco o PNG sin fondo.</p>
      ${famChips()}
      <div id="famLista">${famListaHtml()}</div>
    </div>
`;
  famEventos();
  famCrecer();
}
// Textos largos: el cuadro crece con el texto (sin barra de desplazamiento)
function famCrecer() {
  requestAnimationFrame(() => document.querySelectorAll('#famBody textarea.inp').forEach(t => {
    if (!t.offsetParent) return; t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px';
  }));
}
document.addEventListener('input', e => { if (e.target.matches && e.target.matches('#famBody textarea.inp')) famCrecer(); });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#famBody, [data-tab="familia"], [data-ir="familia"]')) setTimeout(famCrecer, 30); });

// Sin foto: Nova o Astra (como en familia.html: si no se elige, van alternando)
function famBuho(x, i) { const b = x.buho === 'astra' || x.buho === 'nova' ? x.buho : (i % 2 ? 'astra' : 'nova'); return '../assets/familia/buho-' + b + '.webp'; }
function famPos(x, base) { const y = parseFloat(x.pos); return isFinite(y) ? Math.max(0, Math.min(100, y)) : base; }
function famColor(x) { const b = x.bloque || famBloqueAuto(x.carrera); return b && FAM_BLOQUE[b] ? FAM_BLOQUE[b][1] : '#A99FC8'; }
// Cómo se verá: tarjeta normal y, si es 1.° o 2.°, el podio (mismos recortes que familia.html)
function famVistas(x, i) {
  const buho = `<img class="buho-pre" src="${famBuho(x, i)}" alt="">`;
  const img = base => x.foto ? `<img src="${esc(famSrc(x.foto))}" alt="" style="object-position:center ${famPos(x, base)}%" data-base="${base}">` : buho;
  const top = String(x.general) === '1' || String(x.general) === '2';
  return `<div><small>Tarjeta</small><div class="fam-pv-card" style="--c:${famColor(x)}">${img(20)}<b>${esc(x.nombre || 'Nombre')}</b></div></div>` +
    (top ? `<div><small>Podio</small><div class="fam-pv-podio${String(x.general) === '2' ? ' plata' : ''}"><i>${esc(x.general)}°</i><span>${img(12)}</span><b>${esc(x.nombre || 'Nombre')}</b></div></div>` : '');
}
// Ciclos de admisión: los creados con «+ Nuevo ciclo» y los que ya usan los cachimbos
function famCiclos() {
  return [...new Set((FAM.v.ciclos || []).concat(FAM.v.cachimbos.map(x => x.ciclo)).map(x => String(x || '').trim().toUpperCase()).filter(Boolean))].sort().reverse();
}

function famFila(x, i) {
  const auto = famBloqueAuto(x.carrera), b = x.bloque || auto;
  return `<div class="fam-ca" data-i="${i}">
    <div>
      <div class="fam-pv" id="famPv${i}">${famVistas(x, i)}</div>
      <div class="fam-fbtn"><button class="btn-ghost" type="button" data-foto="${i}">${x.foto ? 'Cambiar foto' : 'Subir foto'}</button>${x.foto ? `<button class="btn-ghost" type="button" data-sinfoto="${i}">Quitar foto</button>` : ''}</div>
      ${x.foto ? '' : `<label class="fam-enc">Sin foto sale <select class="inp" data-ca="${i}.buho" style="width:auto;padding:6px 28px 6px 10px">
        <option value="">${i % 2 ? 'Astra' : 'Nova'} (auto)</option><option value="nova"${x.buho === 'nova' ? ' selected' : ''}>Nova</option><option value="astra"${x.buho === 'astra' ? ' selected' : ''}>Astra</option></select></label>`}
      ${x.foto ? `<label class="fam-enc">Encuadre <input type="range" min="0" max="100" step="1" value="${famPos(x, 20)}" data-ca="${i}.pos" aria-label="Subir o bajar la foto"></label>` : ''}
    </div>
    <div>
      <div class="fam-ca-g">
        <div><label>Nombre y apellidos</label><input class="inp" data-ca="${i}.nombre" value="${esc(x.nombre)}" placeholder="Nombre Apellido"></div>
        <div><label>Carrera</label><input class="inp fam-car" data-ca="${i}.carrera" value="${esc(x.carrera)}" placeholder="Busca o elige la carrera" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list"></div>
        <div><label>Ciclo</label><select class="inp" data-ca="${i}.ciclo">${(() => {
          const cs = famCiclos(), act = String(x.ciclo || '').trim().toUpperCase();
          return (act ? '' : '<option value="">Elige…</option>') + cs.map(c => `<option value="${esc(c)}"${c === act ? ' selected' : ''}>${esc(c)}</option>`).join('');
        })()}</select></div>
      </div>
      <div class="fam-ca-g2">
        <div><label>Puesto carrera</label><input class="inp" data-ca="${i}.puesto" value="${esc(x.puesto == null ? '' : x.puesto)}" inputmode="numeric" placeholder="—"></div>
        <div><label>Puesto general</label><input class="inp" data-ca="${i}.general" value="${esc(x.general == null ? '' : x.general)}" inputmode="numeric" placeholder="Si salió"></div>
        <div><label>Puntaje</label><input class="inp" data-ca="${i}.puntaje" value="${esc(x.puntaje == null ? '' : x.puntaje)}" inputmode="decimal" placeholder="—"></div>
        <div><label>Bloque (color)</label><select class="inp" data-ca="${i}.bloque">
          <option value="">Automático${auto ? ' (' + auto + ')' : ''}</option>
          ${Object.keys(FAM_BLOQUE).map(k => `<option value="${k}"${x.bloque === k ? ' selected' : ''}>${k} · ${FAM_BLOQUE[k][0]}</option>`).join('')}
        </select></div>
        <div class="fam-acc">${x.nombre ? `<button class="btn-main" type="button" data-calisto="${i}" title="Cerrar y verla como tarjeta">✓ Listo</button>` : ''}<button class="btn-ghost" type="button" data-limpiar="${i}" title="Borra lo escrito en esta fila">Limpiar</button><button class="btn-ghost rojo" type="button" data-quitar="${i}">${FAM.quitar === i ? '¿Quitar? Toca otra vez' : 'Quitar'}</button></div>
      </div>
      <p class="fam-pista"><i style="background:${famColor(x)}"></i>${b && FAM_BLOQUE[b] ? 'Bloque ' + b + ' · ' + FAM_BLOQUE[b][0] : 'Carrera no reconocida: elige el bloque o sale gris'}${String(x.general) === '1' || String(x.general) === '2' ? ' · ' + x.general + '.° del cómputo general: va al podio' : ''}</p>
    </div>
  </div>`;
}

// Cachimbo ya llenado: tarjeta chica como en Familia, con lápiz para editar
function famMini(x, i) {
  const img = x.foto ? `<img src="${esc(famSrc(x.foto))}" alt="" style="object-position:center ${famPos(x, 20)}%">` : `<img class="buho-pre" src="${famBuho(x, i)}" alt="">`;
  const d = (t, v) => `<span><small>${t}</small>${esc(v == null || v === '' ? '—' : v)}</span>`;
  return `<div class="fam-mini" style="--c:${famColor(x)}">
    <div class="fam-pv-card">${img}${x.puesto ? `<em>#${esc(x.puesto)}</em>` : ''}<b>${esc(x.nombre)}</b></div>
    <p class="fam-mini-car" title="${esc(x.carrera)}">${esc(x.carrera || 'Sin carrera')}</p>
    <div class="fam-mini-d">${d('Ciclo', x.ciclo)}${d('General', x.general ? x.general + '°' : '')}${d('Puntaje', x.puntaje)}</div>
    <button class="fam-lapiz" type="button" data-editar="${i}" title="Editar" aria-label="Editar a ${esc(x.nombre)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></button>
  </div>`;
}

function famChips() {
  const cs = famCiclos();
  if (FAM.filtro && cs.indexOf(FAM.filtro) < 0) FAM.filtro = '';
  const n = c => FAM.v.cachimbos.filter(x => String(x.ciclo || '').trim().toUpperCase() === c).length;
  const y = new Date().getFullYear(), anios = [];
  for (let a = y - 2; a <= y + 4; a++) anios.push(a);
  return `<div class="fam-chips">${cs.length ? `<button type="button" data-fc="" class="${FAM.filtro ? '' : 'on'}">Todos (${FAM.v.cachimbos.length})</button>` : ''}` +
    cs.map(c => `<button type="button" data-fc="${esc(c)}" class="${FAM.filtro === c ? 'on' : ''}">${esc(c)} (${n(c)})</button>`).join('') +
    `<button type="button" class="fam-nuevo" id="famNuevoCiclo">+ Nuevo ciclo</button><button class="btn-main fam-agregar" type="button" id="famAgregar">+ Agregar cachimbo</button></div>
    <div class="fam-ciclo-form" id="famCicloForm" hidden>
      <b>Crear ciclo académico</b>
      <select class="inp" id="famCicloAnio" aria-label="Año">${anios.map(a => `<option${a === y + 1 ? ' selected' : ''}>${a}</option>`).join('')}</select>
      <select class="inp" id="famCicloPer" aria-label="Periodo"><option value="I">I</option><option value="II">II</option><option value="III">III</option></select>
      <span class="fam-ciclo-pv" id="famCicloPv">${y + 1}-I</span>
      <button class="btn-main" type="button" id="famCicloCrear">Crear</button>
      <button class="btn-ghost" type="button" id="famCicloNo">Cancelar</button>
    </div>
    ${FAM.filtro && !n(FAM.filtro) ? `<p class="hint" style="margin:10px 0 0">El ciclo ${esc(FAM.filtro)} aún no tiene cachimbos. Agrégalos abajo o <button class="btn-ghost rojo" type="button" id="famCicloBorrar" style="padding:4px 10px;font-size:12px">borra este ciclo</button></p>` : ''}`;
}
function famCicloForm(abrir) {
  const f = $('famCicloForm'); if (!f) return;
  f.hidden = !abrir;
  if (abrir) { famCicloPv(); $('famCicloAnio').focus(); }
}
function famCicloPv() { $('famCicloPv').textContent = $('famCicloAnio').value + '-' + $('famCicloPer').value; }
function famCicloCrear() {
  const c = $('famCicloAnio').value + '-' + $('famCicloPer').value;
  if (famCiclos().indexOf(c) >= 0) { toast('El ciclo ' + c + ' ya existe'); FAM.filtro = c; pintarFamilia(); return; }
  FAM.v.ciclos = (FAM.v.ciclos || []).concat(c);
  FAM.filtro = c; famCambio(); pintarFamilia();
  toast('Ciclo ' + c + ' creado. Ahora agrega a sus cachimbos.');
}
function famListaHtml() {
  const v = FAM.v;
  if (!v.cachimbos.length) return '<p class="hint" style="margin:14px 0 0">Aún no hay cachimbos. Mientras tanto la página muestra «¡Pronto, nuestros primeros ingresantes!».</p>';
  // Ordenados como en la web: ciclo más reciente, luego por puesto
  const orden = v.cachimbos.map((x, i) => i).filter(i => !FAM.filtro || String(v.cachimbos[i].ciclo || '').trim().toUpperCase() === FAM.filtro || !v.cachimbos[i].nombre)
    .sort((a, b) => {
      const A = v.cachimbos[a], B = v.cachimbos[b], ca = String(A.ciclo || '').toUpperCase(), cb = String(B.ciclo || '').toUpperCase();
      if (!A.nombre && A.nuevo) return -1; if (!B.nombre && B.nuevo) return 1;
      return (cb > ca) - (cb < ca) || (+A.general || 1e9) - (+B.general || 1e9) || (+A.puesto || 1e9) - (+B.puesto || 1e9);
    });
  // Los que se están editando (o sin nombre) van arriba como formulario; los demás, en tarjetas chicas
  const abierta = i => !v.cachimbos[i].nombre || FAM.abierto.has(i);
  const filas = orden.filter(abierta), minis = orden.filter(i => !abierta(i));
  return filas.map(i => famFila(v.cachimbos[i], i)).join('') +
    (minis.length ? `<div class="fam-mini-grid">${minis.map(i => famMini(v.cachimbos[i], i)).join('')}</div>` : '');
}

/* ---------- Selector de carrera: agrupado por bloque, con sus colores ---------- */
const FAM_POP = { el: null, inp: null, items: [], on: -1 };
function famQuitarTilde(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function famPopPintar() {
  const inp = FAM_POP.inp, M = window.MCCarreras;
  if (!inp || !M) return;
  const q = famQuitarTilde(inp.value.trim()), actual = famQuitarTilde(inp.value.trim());
  FAM_POP.items = []; FAM_POP.on = -1;
  let html = '';
  M.bloques.forEach(b => {
    const col = FAM_BLOQUE[b.id] ? FAM_BLOQUE[b.id][1] : '#A99FC8';
    // Si lo escrito ya es una carrera exacta, se muestra todo para poder cambiarla
    const exacta = M.bloques.some(x => x.carreras.some(k => famQuitarTilde(k) === actual));
    const lista = b.carreras.filter(k => !q || exacta || famQuitarTilde(k).indexOf(q) >= 0);
    if (!lista.length) return;
    html += `<h5 style="--c:${col}"><b>${esc(b.id)}</b>${esc(b.nombre)}<small>${lista.length}</small></h5>`;
    lista.forEach(k => {
      const n = FAM_POP.items.length, nk = famQuitarTilde(k), p = q && !exacta ? nk.indexOf(q) : -1;
      const txt = p >= 0 ? esc(k.slice(0, p)) + '<mark>' + esc(k.slice(p, p + q.length)) + '</mark>' + esc(k.slice(p + q.length)) : esc(k);
      FAM_POP.items.push(k);
      html += `<button type="button" role="option" data-n="${n}" style="--c:${col}" class="${nk === actual ? 'sel' : ''}"><span>${txt}</span></button>`;
    });
  });
  FAM_POP.el.innerHTML = html || '<div class="fam-nada">No está en la lista de la UNJFSC. Puedes dejarla así y elegir el bloque a mano.</div>';
  famPopUbicar();
  const sel = FAM_POP.el.querySelector('.sel');
  if (sel) sel.scrollIntoView({ block: 'center' });
}
function famPopUbicar() {
  const r = FAM_POP.inp.getBoundingClientRect(), el = FAM_POP.el, abajo = innerHeight - r.bottom;
  el.style.left = Math.max(8, Math.min(r.left, innerWidth - Math.max(r.width, 300) - 8)) + 'px';
  el.style.width = Math.max(r.width, 300) + 'px';
  if (abajo < 260 && r.top > abajo) { el.style.top = ''; el.style.bottom = (innerHeight - r.top + 6) + 'px'; el.style.maxHeight = Math.min(420, r.top - 16) + 'px'; }
  else { el.style.bottom = ''; el.style.top = (r.bottom + 6) + 'px'; el.style.maxHeight = Math.min(420, abajo - 16) + 'px'; }
}
function famPopAbrir(inp) {
  if (!FAM_POP.el) {
    FAM_POP.el = document.createElement('div'); FAM_POP.el.className = 'fam-pop'; FAM_POP.el.setAttribute('role', 'listbox');
    FAM_POP.el.addEventListener('mousedown', e => e.preventDefault()); // que el campo no pierda el foco
    FAM_POP.el.addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (b) famPopElegir(+b.dataset.n); });
    addEventListener('resize', () => { if (FAM_POP.inp) famPopUbicar(); });
    addEventListener('scroll', () => { if (FAM_POP.inp) famPopUbicar(); }, true);
  }
  FAM_POP.inp = inp; inp.setAttribute('aria-expanded', 'true');
  document.body.appendChild(FAM_POP.el);
  famPopPintar();
}
function famPopCerrar() {
  if (FAM_POP.inp) FAM_POP.inp.setAttribute('aria-expanded', 'false');
  FAM_POP.inp = null;
  if (FAM_POP.el) FAM_POP.el.remove();
}
function famPopElegir(n) {
  const inp = FAM_POP.inp, k = FAM_POP.items[n];
  if (!inp || k == null) return;
  inp.value = k;
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  famPopCerrar();
}
function famPopTecla(e) {
  if (!FAM_POP.inp) { if (e.key === 'ArrowDown') { famPopAbrir(e.target); e.preventDefault(); } return; }
  const n = FAM_POP.items.length;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); if (!n) return;
    FAM_POP.on = (FAM_POP.on + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
    FAM_POP.el.querySelectorAll('button[data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n === FAM_POP.on));
    const b = FAM_POP.el.querySelector('button.on'); if (b) b.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') { if (FAM_POP.on >= 0) { e.preventDefault(); famPopElegir(FAM_POP.on); } }
  else if (e.key === 'Escape') famPopCerrar();
}

function famEventos() {
  const body = $('famBody'), v = FAM.v;
  body.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => {
    body.dataset.ft = b.dataset.ir;
    body.querySelectorAll('[data-ir]').forEach(x => x.classList.toggle('on', x === b));
  }));
  body.querySelectorAll('[data-k]').forEach(el => el.addEventListener('input', () => {
    const k = el.dataset.k.split('.'), val = el.value;
    if (k[0] === 'p') v.proyecto[k[1]] = val;
    else if (k[0] === 'c') v.ceo[k[1]] = val;
    else if (k[0] === 'r') v.ceo.redes[k[1]] = val.trim();
    else if (k[0] === 'h') v.ceo.hitos[+k[1]][k[2]] = val;
    famCambio();
  }));
  body.querySelectorAll('[data-ca]').forEach(el => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
    const [i, k] = el.dataset.ca.split('.');
    v.cachimbos[+i][k] = k === 'pos' ? +el.value : el.value;
    delete v.cachimbos[+i].nuevo;
    famCambio();
    if (k === 'pos') { document.querySelectorAll(`#famPv${i} img[data-base]`).forEach(im => { im.style.objectPosition = 'center ' + el.value + '%'; }); return; }
    if (k === 'carrera' || k === 'bloque' || k === 'puesto' || k === 'general' || k === 'nombre' || k === 'buho') famPista(+i);
    if (k === 'ciclo') pintarFamilia();
  }));
  body.querySelectorAll('.fam-car').forEach(inp => {
    inp.addEventListener('focus', () => famPopAbrir(inp));
    inp.addEventListener('click', () => { if (FAM_POP.inp !== inp) famPopAbrir(inp); });
    inp.addEventListener('input', () => { if (FAM_POP.inp === inp) famPopPintar(); });
    inp.addEventListener('keydown', famPopTecla);
    inp.addEventListener('blur', () => setTimeout(() => { if (FAM_POP.inp === inp && document.activeElement !== inp) famPopCerrar(); }, 120));
  });
  if ($('famNuevoCiclo')) {
    $('famNuevoCiclo').addEventListener('click', () => famCicloForm($('famCicloForm').hidden));
    $('famCicloAnio').addEventListener('change', famCicloPv); $('famCicloPer').addEventListener('change', famCicloPv);
    $('famCicloCrear').addEventListener('click', famCicloCrear);
    $('famCicloNo').addEventListener('click', () => famCicloForm(false));
  }
  if ($('famCicloBorrar')) $('famCicloBorrar').addEventListener('click', () => {
    v.ciclos = (v.ciclos || []).filter(c => String(c).toUpperCase() !== FAM.filtro);
    FAM.filtro = ''; famCambio(); pintarFamilia();
  });
  body.querySelectorAll('[data-fc]').forEach(b => b.addEventListener('click', () => { FAM.filtro = b.dataset.fc; pintarFamilia(); }));
  body.querySelectorAll('[data-foto]').forEach(b => b.addEventListener('click', () => famElegirFoto(b.dataset.foto)));
  body.querySelectorAll('[data-sinfoto]').forEach(b => b.addEventListener('click', () => { v.cachimbos[+b.dataset.sinfoto].foto = ''; famCambio(); pintarFamilia(); }));
  // Limpiar: vacía la fila (deja el ciclo) para escribir de nuevo
  body.querySelectorAll('[data-limpiar]').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.limpiar, x = v.cachimbos[i];
    v.cachimbos[i] = { nombre: '', carrera: '', ciclo: x.ciclo || '', puesto: '', general: '', puntaje: '', foto: '' };
    FAM.quitar = null; famCambio(); pintarFamilia();
    const n = document.querySelector('[data-ca="' + i + '.nombre"]'); if (n) n.focus();
  }));
  body.querySelectorAll('[data-editar]').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.editar; FAM.abierto.add(i); pintarFamilia();
    const n = document.querySelector('[data-ca="' + i + '.nombre"]'); if (n) { n.scrollIntoView({ block: 'center' }); n.focus(); }
  }));
  body.querySelectorAll('[data-calisto]').forEach(b => b.addEventListener('click', () => { FAM.abierto.delete(+b.dataset.calisto); pintarFamilia(); }));
  body.querySelectorAll('[data-quitar]').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.quitar;
    if (FAM.quitar !== i) { FAM.quitar = i; pintarFamilia(); return; }
    FAM.quitar = null; FAM.abierto.clear(); v.cachimbos.splice(i, 1); famCambio(); pintarFamilia();
  }));
  $('famAgregar').addEventListener('click', () => {
    const ult = v.cachimbos[v.cachimbos.length - 1];
    const cs = famCiclos();
    if (!cs.length) { toast('Primero crea el ciclo académico (por ejemplo 2027-I)', true); famCicloForm(true); return; }
    v.cachimbos.push({ nombre: '', carrera: '', ciclo: FAM.filtro || cs[0], puesto: '', general: '', puntaje: '', bloque: '', foto: '', nuevo: true });
    FAM.abierto.add(v.cachimbos.length - 1);
    famCambio(); pintarFamilia();
    const ins = document.querySelector(`[data-ca="${v.cachimbos.length - 1}.nombre"]`);
    if (ins) { ins.scrollIntoView({ block: 'center' }); ins.focus(); }
  });
}

// Solo cambia la línea del bloque (sin repintar todo, así no se pierde el cursor)
function famPista(i) {
  const fila = document.querySelector(`.fam-ca[data-i="${i}"]`);
  if (!fila) return;
  const tmp = document.createElement('div'); tmp.innerHTML = famFila(FAM.v.cachimbos[i], i);
  fila.querySelector('.fam-pista').replaceWith(tmp.querySelector('.fam-pista'));
  $('famPv' + i).innerHTML = tmp.querySelector('#famPv' + i).innerHTML;
  const sel = fila.querySelector('select'), nuevo = tmp.querySelector('select');
  sel.options[0].textContent = nuevo.options[0].textContent;
}

function famElegirFoto(cual) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  inp.addEventListener('change', () => { if (inp.files[0]) famSubirFoto(cual, inp.files[0]); });
  inp.click();
}

async function famSubirFoto(cual, file) {
  const ceo = cual === 'ceo', caja = $(ceo ? 'famFotoCeo' : 'famPv' + cual);
  if (caja) caja.classList.add('cargando');
  FAM.subiendo++; $('famGuardar').disabled = true; famBotonCancelar();
  try {
    const prev = await recPreparar(file, ceo ? FAM_CEO_W : FAM_CA_W, ceo ? FAM_CEO_H : FAM_CA_H);
    URL.revokeObjectURL(prev.url);
    const c = await MCAuth.listo;
    const ruta = 'familia/' + (ceo ? 'ceo' : 'cachimbo') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '.' + prev.ext;
    const up = await c.storage.from('recursos').upload(ruta, prev.blob, { contentType: prev.blob.type, cacheControl: '31536000', upsert: false });
    if (up.error) throw up.error;
    FAM.nuevas.push(ruta);
    const url = c.storage.from('recursos').getPublicUrl(ruta).data.publicUrl;
    if (ceo) FAM.v.ceo.foto = url; else FAM.v.cachimbos[+cual].foto = url;
    if (prev.chica) toast('La foto es algo pequeña; puede verse borrosa');
    FAM.subiendo--;
    famCambio(); pintarFamilia();
  } catch (e) {
    FAM.subiendo--;
    if (caja) caja.classList.remove('cargando');
    if (FAM.cambios && !FAM.subiendo) $('famGuardar').disabled = false;
    famBotonCancelar();
    toast(e.message || 'No se pudo subir la foto', true);
  }
}

async function guardarFamilia() {
  if (!FAM.v || FAM.subiendo) return;
  const v = famCopia(FAM.v), t = s => String(s == null ? '' : s).trim();
  Object.keys(v.proyecto).forEach(k => { v.proyecto[k] = t(v.proyecto[k]); });
  ['rol', 'nombre', 'frase', 'bio', 'mensajeTit', 'mensaje', 'foto'].forEach(k => { v.ceo[k] = t(v.ceo[k]); });
  v.ceo.hitos = v.ceo.hitos.map(h => ({ t: t(h.t), v: t(h.v), s: t(h.s) }));
  const err = [];
  Object.keys(v.ceo.redes).forEach(k => {
    const u = t(v.ceo.redes[k]);
    if (u && !/^https:\/\//.test(u)) err.push('El enlace de ' + k + ' debe empezar con https://');
    v.ceo.redes[k] = u;
  });
  v.ciclos = [...new Set((v.ciclos || []).map(c => t(c).toUpperCase()).filter(c => /^\d{4}-(I|II|III)$/.test(c)))].sort();
  v.cachimbos = v.cachimbos.map(x => {
    const o = { nombre: t(x.nombre).replace(/\s+/g, ' '), carrera: t(x.carrera), ciclo: t(x.ciclo).toUpperCase().replace(/\s+/g, '') };
    const oficial = window.MCCarreras && MCCarreras.oficial(o.carrera);
    if (oficial) o.carrera = oficial;
    if (isFinite(parseFloat(x.pos))) o.pos = Math.round(Math.max(0, Math.min(100, parseFloat(x.pos))));
    const pu = parseInt(x.puesto, 10), pt = parseFloat(String(x.puntaje).replace(',', '.'));
    if (pu > 0) o.puesto = pu;
    const ge = parseInt(x.general, 10);
    if (ge > 0) o.general = ge;
    if (pt > 0) o.puntaje = Math.round(pt * 1000) / 1000;
    if (/^[ABCD]$/.test(x.bloque)) o.bloque = x.bloque;
    if (x.buho === 'nova' || x.buho === 'astra') o.buho = x.buho;
    if (t(x.foto)) o.foto = t(x.foto);
    return o;
  }).filter(o => o.nombre || o.carrera || o.foto);
  v.cachimbos.forEach((o, i) => {
    if (!o.nombre) err.push('Al cachimbo ' + (i + 1) + ' le falta el nombre.');
    if (!o.carrera) err.push((o.nombre || 'Un cachimbo') + ': falta la carrera.');
    if (!o.ciclo) err.push((o.nombre || 'Un cachimbo') + ': falta el ciclo.');
    else if (!/^\d{4}-(I|II|III)$/.test(o.ciclo)) err.push((o.nombre || 'Un cachimbo') + ': escribe el ciclo como 2027-I o 2027-II.');
  });
  // En un mismo ciclo no se repiten puestos ni nombres
  const visto = {};
  v.cachimbos.forEach(o => {
    const kn = o.ciclo + '|' + o.nombre.toLowerCase(), kp = o.ciclo + '|' + o.carrera.toLowerCase() + '|#' + o.puesto, kg = o.ciclo + '|general|#' + o.general;
    if (visto[kn]) err.push(o.nombre + ' está dos veces en ' + o.ciclo + '.');
    if (o.puesto && visto[kp]) err.push('En ' + o.carrera + ' (' + o.ciclo + ') hay dos con el puesto ' + o.puesto + ': ' + visto[kp] + ' y ' + o.nombre + '.');
    if (o.general && visto[kg]) err.push('En el cómputo general de ' + o.ciclo + ' hay dos con el puesto ' + o.general + ': ' + visto[kg] + ' y ' + o.nombre + '.');
    visto[kn] = 1; if (o.puesto) visto[kp] = o.nombre; if (o.general) visto[kg] = o.nombre;
  });
  const caja = $('famErr');
  if (err.length) {
    caja.hidden = false; caja.innerHTML = '<b>Revisa antes de guardar:</b><br>' + [...new Set(err)].slice(0, 6).map(esc).join('<br>');
    caja.scrollIntoView({ block: 'center', behavior: 'smooth' });
    toast(err[0], true); return;
  }
  caja.hidden = true;
  const bt = $('famGuardar');
  bt.disabled = true; bt.innerHTML = '<span class="spin-s"></span> Guardando…';
  try {
    const c = await MCAuth.listo;
    const r = await c.rpc('guardar_ajuste', { p_clave: 'familia', p_valor: v });
    if (r.error) throw new Error(/demasiado grande/.test(r.error.message || '') ? 'Es demasiado texto para guardar de una vez' : /no autorizado/.test(r.error.message || '') ? 'Tu cuenta no es de administrador' : r.error.message);
    // Fotos que ya no se usan: se borran del almacenamiento
    // (también las subidas en esta sesión que se reemplazaron antes de guardar)
    const ahora = famUsa(v), viejas = famUsa(FAM.guardado).concat(FAM.nuevas).filter(x => ahora.indexOf(x) < 0);
    if (viejas.length) c.storage.from('recursos').remove(viejas).then(() => {}, () => {});
    FAM.guardado = v; FAM.v = famMezclar(v); FAM.cambios = false; FAM.nuevas = [];
    famBotonCancelar();
    try { localStorage.setItem('mc_familia', JSON.stringify(v)); } catch (e) { /* lleno */ }
    famEstado('Guardado. Ya sale en la web.');
    toast('Familia guardada: ya sale en la web');
    pintarFamilia();
  } catch (e) {
    toast(e.message || 'No se pudo guardar', true);
    bt.disabled = false;
  }
  bt.textContent = 'Guardar y publicar';
}

function famArmar() {
  if (!$('famGuardar') || $('famGuardar').dataset.listo) return;
  $('famGuardar').dataset.listo = '1';
  $('famGuardar').addEventListener('click', guardarFamilia);
  $('famVer').addEventListener('click', famVistaPrevia);
  if ($('famCancelar')) $('famCancelar').addEventListener('click', famCancelar);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', famArmar); else famArmar();
