/* =========================================================
   Panel · Subir música
   Canciones propias (MP3 de Suno) para el reproductor flotante
   «Música para estudiar» (assets/musica.js):
   - Arriba, quién ve el reproductor: Solo influencers / Todos / Apagado
     (ajustes.musica, supabase/179-musica-demo.sql).
   - Listas: cada una se ve para todos, solo influencers u oculta.
   - Canciones: MP3, título, artista, portada (búho o imagen propia), letra
     y si está activa. Se ordenan con ▲▼.
   Archivos en el bucket público «musica». Datos: supabase/180-musica-canciones.sql.
   Solo admin.
   ========================================================= */
const MUS = { d: null, form: null, guardando: false, borrar: null };

// Las mismas portadas 'buho:N' que assets/musica.js
const MUS_BUHOS = [
  ['avatar/clasico.webp', 'linear-gradient(150deg,#C6E000,#5b6b00)'],
  ['astra.webp', 'linear-gradient(150deg,#CE82FF,#3b1d63)'],
  ['tutor/nova-ciencia-tecnologia.webp', 'linear-gradient(150deg,#1CB0F6,#0d3a63)'],
  ['poses/nova-2.webp', 'linear-gradient(150deg,#FF9600,#6b2a00)'],
  ['tutor/astra-comunicacion.webp', 'linear-gradient(150deg,#FF4B4B,#5c1020)'],
  ['tutor/nova-matematica.webp', 'linear-gradient(150deg,#FFC800,#6b4b00)']
];
const MUS_VIS = [['todos', 'Todos'], ['influencers', 'Solo influencers'], ['oculta', 'Oculta']];
const MUS_MODOS = [['beta', 'Solo influencers'], ['todos', 'Todos'], ['apagado', 'Apagado']];
const MUS_IC = {
  nota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  buho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 6.2 6 2.8l3.6 1.9M16.5 6.2 18 2.8l-3.6 1.9"/><path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><rect x="2.8" y="13.2" width="4.4" height="7" rx="2.2"/><rect x="16.8" y="13.2" width="4.4" height="7" rx="2.2"/></svg>',
  lapiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  basura: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  arriba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>',
  abajo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  chispa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>'
};

(function estilosMusica() {
  const st = document.createElement('style');
  st.textContent = `
  .mus-sec { border: 2px solid var(--border); border-bottom-width: 4px; border-radius: 14px; padding: 10px 16px; background: var(--surface); color: var(--text); font: 900 13px Nunito, sans-serif; text-transform: uppercase; letter-spacing: .4px; cursor: pointer; }
  .mus-card { background: var(--surface); border: 2px solid var(--border); border-bottom-width: 4px; border-radius: 18px; padding: 14px 16px; margin-bottom: 16px; }
  .mus-top { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .mus-ico { width: 46px; height: 46px; border-radius: 14px; background: var(--accent); color: #0B0818; display: grid; place-items: center; flex-shrink: 0; }
  .mus-ico svg { width: 26px; height: 26px; }
  .mus-tx { flex: 1 1 200px; min-width: 0; }
  .mus-tx b { display: block; font: 900 16px Nunito, sans-serif; overflow-wrap: anywhere; }
  .mus-tx small { display: block; color: var(--text-dim); font-size: 12.5px; margin-top: 2px; }
  .mus-seg { display: flex; gap: 4px; background: #120e22; border: 2px solid var(--border); border-radius: 14px; padding: 4px; flex-wrap: wrap; }
  .mus-seg button { border: 0; background: none; color: var(--text-dim); font: 800 12.5px Nunito, sans-serif; padding: 8px 11px; border-radius: 10px; cursor: pointer; }
  .mus-seg button.on { background: rgba(198,224,0,.12); color: var(--accent); }
  .mus-seg button.on[data-v="influencers"], .mus-seg button.on[data-m="beta"] { background: rgba(206,130,255,.14); color: #CE82FF; }
  .mus-seg button.on[data-v="oculta"], .mus-seg button.on[data-m="apagado"] { background: rgba(255,75,75,.12); color: #FF4B4B; }
  .mus-seg button:disabled { opacity: .5; cursor: default; }
  .mus-cov { width: 46px; height: 46px; border-radius: 11px; position: relative; overflow: hidden; flex-shrink: 0; background: #1D1834 center/cover; }
  .mus-cov img { position: absolute; left: 8%; top: 10%; width: 84%; }
  .mus-cov.g { width: 56px; height: 56px; border-radius: 14px; }
  .mus-acc { display: flex; gap: 6px; }
  .mus-b { width: 34px; height: 34px; border-radius: 10px; border: 0; background: var(--surface-2); color: var(--text-dim); display: grid; place-items: center; cursor: pointer; flex-shrink: 0; }
  .mus-b svg { width: 16px; height: 16px; }
  .mus-b.rojo { background: rgba(255,75,75,.14); color: #FF4B4B; width: auto; padding: 0 10px; font: 900 12px Nunito, sans-serif; }
  .mus-b:disabled { opacity: .35; cursor: default; }
  .mus-fila { display: flex; align-items: center; gap: 12px; padding: 10px 2px; border-top: 1px solid #221C3C; }
  .mus-fila:first-of-type { margin-top: 12px; }
  .mus-fila .t { flex: 1; min-width: 0; }
  .mus-fila .t b { display: block; font: 800 14px Nunito, sans-serif; overflow-wrap: anywhere; }
  .mus-fila .t small { color: var(--text-dim); font-size: 12px; }
  .mus-fila.off .t, .mus-fila.off .mus-cov { opacity: .45; }
  @media (max-width: 620px) { .mus-fila { flex-wrap: wrap; row-gap: 8px; } .mus-fila .t { flex: 1 1 calc(100% - 110px); } .mus-esc { margin-left: auto; text-align: left; } .mus-esc b { display: inline; margin-right: 4px; } }
  .mus-ord { display: flex; flex-direction: column; gap: 2px; }
  .mus-ord .mus-b { width: 26px; height: 20px; border-radius: 6px; }
  .mus-esc { text-align: right; font: 800 11.5px Nunito, sans-serif; color: var(--text-dim); white-space: nowrap; }
  .mus-esc b { display: block; color: var(--text); font-size: 14px; }
  .mus-tog { width: 44px; height: 26px; border-radius: 999px; background: #3a3260; position: relative; border: 0; cursor: pointer; flex-shrink: 0; }
  .mus-tog:after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: .2s; }
  .mus-tog.on { background: var(--accent); } .mus-tog.on:after { left: 21px; background: #0B0818; }
  .mus-vacia { margin-top: 12px; padding: 14px; border: 2px dashed #2C2549; border-radius: 14px; text-align: center; color: var(--text-dim); font: 700 13px Nunito, sans-serif; }
  .mus-tag { display: inline-block; margin-left: 6px; padding: 2px 7px; border-radius: 7px; font: 1000 10px Nunito, sans-serif; letter-spacing: .4px; vertical-align: 2px; }
  .mus-tag.inf { background: rgba(206,130,255,.16); color: #CE82FF; } .mus-tag.ocu { background: rgba(255,75,75,.14); color: #FF4B4B; }
  /* Ventana de formulario */
  .mus-velo { position: fixed; inset: 0; z-index: 90; background: rgba(5,3,14,.72); display: grid; place-items: center; padding: 16px; overflow: auto; }
  .mus-form { width: min(560px, 100%); background: var(--surface); border: 2px solid var(--border); border-bottom-width: 5px; border-radius: 22px; padding: 18px; max-height: calc(100vh - 32px); overflow: auto; }
  .mus-form h3 { margin: 0 0 12px; font: 900 19px Nunito, sans-serif; display: flex; align-items: center; gap: 8px; }
  .mus-form h3 button { margin-left: auto; }
  .mus-form h3 > svg { width: 22px; height: 22px; color: var(--accent); flex-shrink: 0; }
  .mus-lab { display: block; font: 800 12px Nunito, sans-serif; color: var(--text-dim); margin: 14px 0 6px; }
  .mus-in { width: 100%; box-sizing: border-box; background: var(--surface-2); border: 2px solid var(--border); border-radius: 12px; padding: 11px 12px; color: var(--text); font: 700 14px Nunito, sans-serif; }
  .mus-in:focus { outline: none; border-color: var(--accent); }
  textarea.mus-in { min-height: 150px; resize: vertical; line-height: 1.5; font-weight: 600; }
  .mus-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  @media (max-width: 560px) { .mus-dos { grid-template-columns: 1fr; } }
  .mus-drop { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 16px; border: 2px dashed #3a4a00; background: rgba(198,224,0,.05); cursor: pointer; }
  .mus-drop .mus-ico { width: 42px; height: 42px; }
  .mus-drop b { display: block; font: 800 14px Nunito, sans-serif; overflow-wrap: anywhere; }
  .mus-drop small { color: var(--text-dim); font-size: 12px; }
  .mus-drop audio { width: 100%; margin-top: 8px; height: 34px; }
  .mus-covs { display: flex; gap: 8px; flex-wrap: wrap; }
  .mus-covs .mus-cov { cursor: pointer; border: 2px solid transparent; }
  .mus-covs .mus-cov.on { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(198,224,0,.25); }
  .mus-covs .mus-cov.up { border: 2px dashed #3a3260; display: grid; place-items: center; color: var(--text-dim); font: 700 22px Nunito, sans-serif; }
  .mus-pill { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; border: 2px solid #5b3a86; background: rgba(206,130,255,.08); color: #CE82FF; border-radius: 999px; padding: 7px 12px; font: 800 12px Nunito, sans-serif; cursor: pointer; }
  .mus-pills { display: flex; flex-wrap: wrap; gap: 8px; }
  .mus-pill.lima { border-color: #3a4a00; background: rgba(198,224,0,.08); color: var(--accent); }
  .mus-sinc-velo { z-index: 95; }
  .mus-ayuda { margin: 0 0 12px; color: var(--text-dim); font: 600 13px/1.5 Nunito, sans-serif; }
  .mus-ayuda b { color: var(--text); }
  .mus-sinc audio { width: 100%; }
  .mus-lin { position: relative; margin: 12px 0; max-height: 42vh; overflow: auto; padding: 8px 4px; border: 2px solid var(--border); border-radius: 14px; background: #120e22; }
  .mus-lin i { display: block; font: 900 10px Nunito, sans-serif; letter-spacing: 1.5px; text-transform: uppercase; color: var(--accent); font-style: normal; margin: 12px 8px 4px; }
  .mus-lin div { display: flex; gap: 10px; align-items: baseline; padding: 6px 8px; border-radius: 10px; font: 800 15px Nunito, sans-serif; color: var(--text-dim); cursor: pointer; }
  .mus-lin div span { font: 700 11px ui-monospace, monospace; color: #5d5584; flex-shrink: 0; }
  .mus-lin div.ya { color: var(--text); } .mus-lin div.ya span { color: var(--accent); }
  .mus-lin div.on { background: rgba(198,224,0,.12); color: #fff; font-size: 17px; }
  .mus-ctrl { display: grid; grid-template-columns: 1fr 2fr; gap: 10px; }
  .mus-ctrl .btn-main { font-size: 16px; padding: 14px; }
  .mus-cuenta { margin-right: auto; align-self: center; color: var(--text-dim); font: 800 12px Nunito, sans-serif; }
  .mus-pill svg { width: 15px; height: 15px; }
  .mus-sw { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #221C3C; font: 800 14px Nunito, sans-serif; }
  .mus-sw small { display: block; color: var(--text-dim); font: 600 12px Nunito, sans-serif; }
  .mus-pie { display: flex; gap: 10px; margin-top: 16px; }
  .mus-pie .btn-main { flex: 1; }
  .mus-err { margin-top: 10px; color: #FF4B4B; font: 800 13px Nunito, sans-serif; }
  `;
  document.head.appendChild(st);
})();

function musEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function musToast(m, mal) { if (typeof toast === 'function') toast(m, mal); }
function musCov(p, cls) {
  const m = /^buho:(\d+)$/.exec(p || '');
  if (m || !/^https:\/\//.test(p || '')) { const b = MUS_BUHOS[(m ? +m[1] : 0) % MUS_BUHOS.length]; return `<span class="mus-cov ${cls || ''}" style="background:${b[1]}"><img src="../assets/buho/${b[0]}" alt=""></span>`; }
  return `<span class="mus-cov ${cls || ''}" style="background-image:url('${musEsc(p)}')"></span>`;
}
function musDur(s) { s = Math.round(s || 0); return s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : ''; }
function musRuta(url) { const m = /\/object\/public\/musica\/(.+)$/.exec(url || ''); return m ? decodeURIComponent(m[1]) : ''; }

async function cargarMusica() {
  const caja = $('musCuerpo');
  let c;
  try { c = await MCAuth.listo; } catch (e) { caja.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase.</div>'; return; }
  const r = await c.rpc('musica_admin');
  if (r.error) {
    caja.innerHTML = /musica_admin|PGRST202|Could not find/.test(r.error.message + r.error.code)
      ? '<div class="state-msg">Falta correr en Supabase <b>supabase/179-musica-demo.sql</b> y luego <b>supabase/180-musica-canciones.sql</b> (SQL Editor → pegar → Run).</div>'
      : '<div class="state-msg error">' + musEsc(r.error.message) + '</div>';
    return;
  }
  MUS.d = r.data;
  pintarMusica();
}

function pintarMusica() {
  const d = MUS.d, caja = $('musCuerpo');
  const modoTxt = { beta: 'Solo tú y los influencers ven el reproductor.', todos: 'Todos los alumnos con sesión ven el reproductor.', apagado: 'Apagado: nadie ve el reproductor.' }[d.modo] || '';
  let h = `<div class="mus-card"><div class="mus-top"><div class="mus-ico">${MUS_IC.buho}</div>
    <div class="mus-tx"><b>Reproductor «Música para estudiar»</b><small>${modoTxt} Las listas de abajo solo se ven si el reproductor está prendido.</small></div>
    <div class="mus-seg" role="group" aria-label="Quién ve el reproductor">${MUS_MODOS.map(o => `<button type="button" data-m="${o[0]}" class="${d.modo === o[0] ? 'on' : ''}">${o[1]}</button>`).join('')}</div></div></div>`;
  if (!d.listas.length) h += `<div class="mus-card"><div class="mus-vacia">Aún no hay listas. Crea una (por ejemplo «Modo Cachimbo Vol. 1») y luego sube tus canciones.<br><br><button class="btn-main" type="button" data-a="nueva-lista">＋ Nueva lista</button></div></div>`;
  d.listas.forEach(l => {
    const cs = d.canciones.filter(c => c.lista === l.id);
    const esc = cs.reduce((a, c) => a + (c.escuchas || 0), 0);
    h += `<div class="mus-card"><div class="mus-top">${musCov(l.portada, 'g')}
      <div class="mus-tx"><b>${musEsc(l.nombre)}</b><small>${cs.length} ${cs.length === 1 ? 'canción' : 'canciones'} · ${esc} escuchas${l.descripcion ? ' · ' + musEsc(l.descripcion) : ''}</small></div>
      <div class="mus-seg" role="group" aria-label="Quién ve esta lista">${MUS_VIS.map(o => `<button type="button" data-l="${l.id}" data-v="${o[0]}" class="${l.visible === o[0] ? 'on' : ''}">${o[1]}</button>`).join('')}</div>
      <div class="mus-acc"><button class="mus-b" type="button" data-a="editar-lista" data-id="${l.id}" aria-label="Editar lista">${MUS_IC.lapiz}</button>
      ${MUS.borrar === 'l' + l.id ? `<button class="mus-b rojo" type="button" data-a="borrar-lista" data-id="${l.id}">¿Borrar lista y canciones?</button>` : `<button class="mus-b" type="button" data-a="pre-borrar" data-k="l${l.id}" aria-label="Borrar lista">${MUS_IC.basura}</button>`}</div></div>`;
    if (!cs.length) h += `<div class="mus-vacia">Sin canciones. <a href="#" data-a="nueva" data-lista="${l.id}" style="color:var(--accent)">Subir la primera</a></div>`;
    cs.forEach((c, i) => {
      h += `<div class="mus-fila${c.activa ? '' : ' off'}">
        <div class="mus-ord"><button class="mus-b" type="button" data-a="subir" data-id="${c.id}" ${i ? '' : 'disabled'} aria-label="Subir">${MUS_IC.arriba}</button><button class="mus-b" type="button" data-a="bajar" data-id="${c.id}" ${i < cs.length - 1 ? '' : 'disabled'} aria-label="Bajar">${MUS_IC.abajo}</button></div>
        ${musCov(c.portada)}
        <div class="t"><b>${musEsc(c.titulo)}${c.activa ? '' : '<span class="mus-tag ocu">INACTIVA</span>'}</b><small>${musEsc(c.artista)}${c.duracion ? ' · ' + musDur(c.duracion) : ''}${c.letra ? ' · con letra' : ''}</small></div>
        <div class="mus-esc"><b>${c.escuchas || 0}</b>escuchas</div>
        <button class="mus-tog${c.activa ? ' on' : ''}" type="button" data-a="activa" data-id="${c.id}" aria-label="Activa" aria-pressed="${c.activa}"></button>
        <div class="mus-acc"><button class="mus-b" type="button" data-a="editar" data-id="${c.id}" aria-label="Editar">${MUS_IC.lapiz}</button>
        ${MUS.borrar === 'c' + c.id ? `<button class="mus-b rojo" type="button" data-a="borrar" data-id="${c.id}">¿Borrar?</button>` : `<button class="mus-b" type="button" data-a="pre-borrar" data-k="c${c.id}" aria-label="Borrar">${MUS_IC.basura}</button>`}</div>
      </div>`;
    });
    h += '</div>';
  });
  caja.innerHTML = h;
}

// ---------- Acciones de la lista ----------
document.addEventListener('click', async ev => {
  const b = ev.target.closest('#tab-musica [data-a], #tab-musica [data-m], #tab-musica [data-v], #musNueva, #musNuevaLista');
  if (!b || MUS.guardando) return;
  ev.preventDefault();
  if (b.id === 'musNueva') return abrirCancion(null);
  if (b.id === 'musNuevaLista') return abrirLista(null);
  const c = await MCAuth.listo, d = MUS.d;
  if (b.dataset.m) {
    if (b.dataset.m === d.modo) return;
    const r = await c.rpc('guardar_ajuste', { p_clave: 'musica', p_valor: b.dataset.m });
    if (r.error) return musToast('No se pudo guardar: ' + r.error.message, true);
    d.modo = b.dataset.m; musToast('Listo. Los alumnos lo ven en unos minutos.'); return pintarMusica();
  }
  if (b.dataset.v && b.dataset.l) {
    const r = await c.rpc('musica_lista_guardar', { p: { id: b.dataset.l, visible: b.dataset.v } });
    if (r.error) return musToast(r.error.message, true);
    d.listas.find(l => l.id === b.dataset.l).visible = b.dataset.v; return pintarMusica();
  }
  const a = b.dataset.a, id = b.dataset.id, can = d.canciones.find(x => x.id === id);
  if (a === 'nueva') return abrirCancion(null, b.dataset.lista);
  if (a === 'nueva-lista') return abrirLista(null);
  if (a === 'editar') return abrirCancion(can);
  if (a === 'editar-lista') return abrirLista(d.listas.find(l => l.id === id));
  if (a === 'pre-borrar') { MUS.borrar = b.dataset.k; pintarMusica(); setTimeout(() => { if (MUS.borrar === b.dataset.k) { MUS.borrar = null; pintarMusica(); } }, 4000); return; }
  if (a === 'activa') {
    const r = await c.rpc('musica_cancion_guardar', { p: { id, activa: !can.activa } });
    if (r.error) return musToast(r.error.message, true);
    can.activa = !can.activa; return pintarMusica();
  }
  if (a === 'subir' || a === 'bajar') {
    const cs = d.canciones.filter(x => x.lista === can.lista), i = cs.indexOf(can), j = a === 'subir' ? i - 1 : i + 1;
    if (j < 0 || j >= cs.length) return;
    [cs[i], cs[j]] = [cs[j], cs[i]];
    MUS.guardando = true;
    const rs = await Promise.all(cs.map((x, k) => (x.orden === k + 1 ? null : c.rpc('musica_cancion_guardar', { p: { id: x.id, orden: k + 1 } }).then(r => { if (!r.error) x.orden = k + 1; return r; }))));
    MUS.guardando = false;
    if (rs.some(r => r && r.error)) musToast('No se pudo cambiar el orden.', true);
    d.canciones.sort((x, y) => x.orden - y.orden); return pintarMusica();
  }
  if (a === 'borrar') {
    MUS.borrar = null;
    const r = await c.rpc('musica_cancion_borrar', { p_id: id });
    if (r.error) return musToast(r.error.message, true);
    const quitar = [musRuta(r.data), musRuta(can && can.portada)].filter(Boolean);
    if (quitar.length) c.storage.from('musica').remove(quitar).then(() => {}, () => {});
    d.canciones = d.canciones.filter(x => x.id !== id); musToast('Canción borrada.'); return pintarMusica();
  }
  if (a === 'borrar-lista') {
    MUS.borrar = null;
    const cs = d.canciones.filter(x => x.lista === id);
    const r = await c.rpc('musica_lista_borrar', { p_id: id });
    if (r.error) return musToast(r.error.message, true);
    const quitar = cs.flatMap(x => [musRuta(x.archivo), musRuta(x.portada)]).filter(Boolean);
    if (quitar.length) c.storage.from('musica').remove(quitar).then(() => {}, () => {});
    d.listas = d.listas.filter(l => l.id !== id); d.canciones = d.canciones.filter(x => x.lista !== id);
    musToast('Lista borrada.'); return pintarMusica();
  }
});

// ---------- Ventanas: canción y lista ----------
function musPortadas(sel) {
  return MUS_BUHOS.map((b, i) => `<span class="mus-cov${sel === 'buho:' + i ? ' on' : ''}" data-por="buho:${i}" style="background:${b[1]}"><img src="../assets/buho/${b[0]}" alt=""></span>`).join('') +
    (/^https:/.test(sel || '') ? `<span class="mus-cov on" data-por="${musEsc(sel)}" style="background-image:url('${musEsc(sel)}')"></span>` : '') +
    (MUS.form && MUS.form.imgUrl ? `<span class="mus-cov${sel === 'propia' ? ' on' : ''}" data-por="propia" style="background-image:url('${MUS.form.imgUrl}')"></span>` : '') +
    '<label class="mus-cov up" title="Subir imagen">＋<input type="file" accept="image/*" hidden data-img></label>';
}
function cerrarForm() { const v = document.querySelector('.mus-velo'); if (v) v.remove(); if (MUS.form && MUS.form.audioUrl) URL.revokeObjectURL(MUS.form.audioUrl); MUS.form = null; }

const MUS_PROMPT = t => `Eres compositor de canciones para "Modo Cachimbo", una web peruana que prepara a jóvenes de 16 a 19 años para el examen de admisión de la UNJFSC (Huacho). La mascota es un búho (lema: "el búho no duerme"). Los alumnos se llaman "cachimbos".

Escribe la letra de una canción original para generarla en Suno.
- Título o tema: ${t || '[tema]'}
- Género: [ej.: pop urbano / reggaetón suave / rock pop / cumbia moderna]
- Ánimo: [ej.: motivador y alegre / nostálgico / épico]

Reglas:
- Español peruano natural, como hablan los jóvenes, sin groserías ni marcas de otras empresas.
- Puedes mencionar: la fija, el simulacro, los cursos, el banqueo, Huacho, la U, el búho, "modo cachimbo activado".
- Usa etiquetas de Suno: [Intro] [Verse 1] [Pre-Chorus] [Chorus] [Verse 2] [Chorus] [Bridge] [Final Chorus] [Outro]
- Coro corto, pegajoso y que se repita igual. Versos con rima. Unos 3 minutos.

Entrégame: título, letra completa con etiquetas, un "Style of Music" en inglés (máx. 120 caracteres) y una frase corta para la portada.`;

function abrirCancion(can, listaId) {
  const d = MUS.d;
  if (!d.listas.length) { musToast('Primero crea una lista.', true); return abrirLista(null); }
  cerrarForm();
  MUS.form = { tipo: 'c', id: can ? can.id : null, portada: can ? can.portada : 'buho:0', archivo: null, duracion: can ? can.duracion : 0, img: null };
  const v = document.createElement('div'); v.className = 'mus-velo';
  v.innerHTML = `<form class="mus-form" autocomplete="off">
    <h3>${MUS_IC.nota} ${can ? 'Editar canción' : 'Subir canción'}<button class="mus-b" type="button" data-cerrar aria-label="Cerrar">✕</button></h3>
    <label class="mus-drop"><span class="mus-ico">${MUS_IC.nota}</span><span style="flex:1;min-width:0"><b data-f="nom">${can ? 'Cambiar el MP3 (opcional)' : 'Elige el MP3 de Suno'}</b><small data-f="det">${can ? musDur(can.duracion) + ' · ya subido' : 'MP3 o M4A, hasta 20 MB'}</small>
      <audio controls preload="none" data-f="oir" ${can ? `src="${musEsc(can.archivo)}"` : 'hidden'}></audio></span><input type="file" accept="audio/*" hidden data-audio></label>
    <div class="mus-dos"><div><label class="mus-lab" for="musTit">Título</label><input class="mus-in" id="musTit" maxlength="80" required value="${musEsc(can ? can.titulo : '')}" placeholder="Ej.: Ingresé"></div>
      <div><label class="mus-lab" for="musArt">Artista</label><input class="mus-in" id="musArt" maxlength="60" value="${musEsc(can ? can.artista : 'Modo Cachimbo')}"></div></div>
    <label class="mus-lab" for="musLis">Lista</label><select class="mus-in" id="musLis">${d.listas.map(l => `<option value="${l.id}" ${(can ? can.lista : listaId || d.listas[0].id) === l.id ? 'selected' : ''}>${musEsc(l.nombre)}</option>`).join('')}</select>
    <label class="mus-lab">Portada</label><div class="mus-covs" data-f="covs">${musPortadas(MUS.form.portada)}</div>
    <label class="mus-lab" for="musLet">Letra (opcional; deja las etiquetas [Chorus], [Verse]… si quieres)</label>
    <textarea class="mus-in" id="musLet" maxlength="6000" placeholder="Pega aquí la letra de la canción">${musEsc(can ? can.letra : '')}</textarea>
    <div class="mus-pills"><button class="mus-pill lima" type="button" data-sinc>${MUS_IC.nota}<span data-f="sincTx">Sincronizar letra</span></button>
    <button class="mus-pill" type="button" data-prompt>${MUS_IC.chispa}Copiar prompt para crear la letra con Claude</button></div>
    <div class="mus-sw"><div>Activa<small>Si la apagas, no sale en el reproductor (no se borra)</small></div><button class="mus-tog${!can || can.activa ? ' on' : ''}" type="button" data-act aria-label="Activa"></button></div>
    <div class="mus-err" data-f="err" hidden></div>
    <div class="mus-pie"><button class="mus-sec" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">${can ? 'Guardar cambios' : 'Subir canción'}</button></div>
  </form>`;
  document.body.appendChild(v);
  formEventos(v);
  v.querySelector('[data-audio]').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 20 * 1048576) return musError(v, 'El archivo pesa más de 20 MB.');
    MUS.form.archivo = f; if (MUS.form.audioUrl) URL.revokeObjectURL(MUS.form.audioUrl);
    MUS.form.audioUrl = URL.createObjectURL(f);
    const oir = v.querySelector('[data-f="oir"]'); oir.hidden = false; oir.src = MUS.form.audioUrl;
    oir.onloadedmetadata = () => { MUS.form.duracion = Math.round(oir.duration || 0); v.querySelector('[data-f="det"]').textContent = musDur(MUS.form.duracion) + ' · ' + (f.size / 1048576).toFixed(1) + ' MB · listo para subir'; };
    v.querySelector('[data-f="nom"]').textContent = f.name;
    const tit = v.querySelector('#musTit'); if (!tit.value) tit.value = f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim().slice(0, 80);
  });
  v.querySelector('[data-act]').addEventListener('click', e => e.currentTarget.classList.toggle('on'));
  const txtLet = v.querySelector('#musLet'), sincTx = () => { v.querySelector('[data-f="sincTx"]').textContent = musLetraSinc(txtLet.value) ? 'Letra sincronizada ✓ · rehacer' : 'Sincronizar letra'; };
  sincTx(); txtLet.addEventListener('input', sincTx);
  v.querySelector('[data-sinc]').addEventListener('click', () => {
    const src = MUS.form.audioUrl || (can && can.archivo);
    if (!src) return musError(v, 'Primero elige el MP3.');
    if (!musLineas(txtLet.value).some(x => !x.tag)) return musError(v, 'Primero pega la letra.');
    abrirSinc(src, txtLet.value, txt => { txtLet.value = txt; sincTx(); });
  });
  v.querySelector('[data-prompt]').addEventListener('click', () => {
    const t = MUS_PROMPT(v.querySelector('#musTit').value.trim());
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => musToast('Prompt copiado. Pégalo en Claude.'), () => musToast('No se pudo copiar.', true));
  });
  v.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const f = MUS.form, c = await MCAuth.listo;
    if (!f.id && !f.archivo) return musError(v, 'Elige el MP3 de la canción.');
    const btn = v.querySelector('[type="submit"]'); btn.disabled = true; btn.textContent = 'Subiendo…'; MUS.guardando = true;
    const subidos = [];
    try {
      const p = { id: f.id, lista: v.querySelector('#musLis').value, titulo: v.querySelector('#musTit').value.trim(), artista: v.querySelector('#musArt').value.trim(),
        letra: v.querySelector('#musLet').value, activa: v.querySelector('[data-act]').classList.contains('on'), duracion: f.duracion || 0, portada: f.portada };
      if (f.archivo) p.archivo = await musSubir(c, f.archivo, 'canciones', subidos);
      if (f.portada === 'propia' && f.img) p.portada = await musSubir(c, f.img, 'portadas', subidos);
      const r = await c.rpc('musica_cancion_guardar', { p });
      if (r.error) throw r.error;
      const viejo = f.id && MUS.d.canciones.find(x => x.id === f.id);
      const quitar = viejo ? [p.archivo && musRuta(viejo.archivo), p.portada !== viejo.portada && musRuta(viejo.portada)].filter(Boolean) : [];
      if (quitar.length) c.storage.from('musica').remove(quitar).then(() => {}, () => {});
      MUS.guardando = false; cerrarForm(); musToast(f.id ? 'Canción guardada.' : 'Canción subida. Los alumnos la ven en unos minutos.'); cargarMusica();
    } catch (err) {
      if (subidos.length) c.storage.from('musica').remove(subidos).then(() => {}, () => {});
      MUS.guardando = false; btn.disabled = false; btn.textContent = f.id ? 'Guardar cambios' : 'Subir canción';
      musError(v, 'No se pudo guardar: ' + (err.message || err));
    }
  });
}

function abrirLista(l) {
  cerrarForm();
  MUS.form = { tipo: 'l', id: l ? l.id : null, portada: l ? l.portada : 'buho:0', img: null };
  const v = document.createElement('div'); v.className = 'mus-velo';
  v.innerHTML = `<form class="mus-form" autocomplete="off">
    <h3>${MUS_IC.nota} ${l ? 'Editar lista' : 'Nueva lista'}<button class="mus-b" type="button" data-cerrar aria-label="Cerrar">✕</button></h3>
    <label class="mus-lab" for="musLNom">Nombre</label><input class="mus-in" id="musLNom" maxlength="60" required value="${musEsc(l ? l.nombre : '')}" placeholder="Ej.: Modo Cachimbo Vol. 1">
    <label class="mus-lab" for="musLDes">Descripción (opcional)</label><input class="mus-in" id="musLDes" maxlength="160" value="${musEsc(l ? l.descripcion : '')}" placeholder="Ej.: Canciones para tus descansos">
    <label class="mus-lab">Portada</label><div class="mus-covs" data-f="covs">${musPortadas(MUS.form.portada)}</div>
    <label class="mus-lab">Quién la ve</label><div class="mus-seg" data-f="vis">${MUS_VIS.map(o => `<button type="button" data-vis="${o[0]}" class="${(l ? l.visible : 'influencers') === o[0] ? 'on' : ''}">${o[1]}</button>`).join('')}</div>
    <div class="mus-err" data-f="err" hidden></div>
    <div class="mus-pie"><button class="mus-sec" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">${l ? 'Guardar' : 'Crear lista'}</button></div>
  </form>`;
  document.body.appendChild(v);
  formEventos(v);
  v.querySelectorAll('[data-vis]').forEach(b => b.addEventListener('click', () => v.querySelectorAll('[data-vis]').forEach(x => x.classList.toggle('on', x === b))));
  v.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const f = MUS.form, c = await MCAuth.listo, subidos = [];
    const btn = v.querySelector('[type="submit"]'); btn.disabled = true;
    try {
      const p = { id: f.id, nombre: v.querySelector('#musLNom').value.trim(), descripcion: v.querySelector('#musLDes').value.trim(),
        visible: v.querySelector('[data-vis].on').dataset.vis, portada: f.portada };
      if (f.portada === 'propia' && f.img) p.portada = await musSubir(c, f.img, 'portadas', subidos);
      const r = await c.rpc('musica_lista_guardar', { p });
      if (r.error) throw r.error;
      cerrarForm(); musToast(f.id ? 'Lista guardada.' : 'Lista creada. Ahora sube tus canciones.'); cargarMusica();
    } catch (err) {
      if (subidos.length) c.storage.from('musica').remove(subidos).then(() => {}, () => {});
      btn.disabled = false; musError(v, 'No se pudo guardar: ' + (err.message || err));
    }
  });
}

// ---------- Sincronizar letra: tocas «Siguiente línea» cuando empieza cada una ----------
const MUS_TL = /^\[(\d{1,2}):(\d{1,2}(?:[.,]\d{1,3})?)\]\s*(.*)$/;
function musLetraSinc(txt) { return String(txt || '').split('\n').some(l => MUS_TL.test(l.trim())); }
function musLineas(txt) {
  return String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const m = MUS_TL.exec(l);
    if (m) return { tx: m[3], t: +m[1] * 60 + parseFloat(m[2].replace(',', '.')) };
    if (/^\[.*\]$/.test(l)) return { tag: l };
    return { tx: l, t: null };
  });
}
function musTiempo(t) { const m = Math.floor(t / 60), x = t - m * 60; return String(m).padStart(2, '0') + ':' + x.toFixed(2).padStart(5, '0'); }
function abrirSinc(src, txt, listo) {
  const ls = musLineas(txt), idx = ls.map((x, i) => x.tag ? -1 : i).filter(i => i >= 0);
  let n = idx.findIndex(i => ls[i].t == null); if (n < 0) n = 0;
  const w = document.createElement('div'); w.className = 'mus-velo mus-sinc-velo';
  w.innerHTML = `<div class="mus-form mus-sinc">
    <h3>${MUS_IC.nota} Sincronizar letra<button class="mus-b" type="button" data-x aria-label="Cerrar">✕</button></h3>
    <p class="mus-ayuda">Dale play y toca <b>Siguiente línea</b> (o la barra espaciadora) justo cuando empieza cada línea. Si te equivocas, toca <b>Atrás</b>. También puedes tocar una línea para seguir desde ahí.</p>
    <audio controls preload="auto" src="${musEsc(src)}" data-au></audio>
    <div class="mus-lin" data-lin></div>
    <div class="mus-ctrl"><button class="mus-sec" type="button" data-atras>↶ Atrás</button><button class="btn-main" type="button" data-sig>Siguiente línea</button></div>
    <div class="mus-pie"><span class="mus-cuenta" data-cuenta></span><button class="mus-sec" type="button" data-x>Cancelar</button><button class="btn-main" type="button" data-ok>Guardar tiempos</button></div>
  </div>`;
  document.body.appendChild(w);
  const au = w.querySelector('[data-au]'), lin = w.querySelector('[data-lin]');
  const pintar = () => {
    lin.innerHTML = ls.map((x, i) => x.tag ? `<i>${musEsc(x.tag.slice(1, -1))}</i>` :
      `<div data-i="${i}" class="${i === idx[n] ? 'on' : ls[i].t != null ? 'ya' : ''}"><span>${ls[i].t != null ? musTiempo(ls[i].t) : '--:--.--'}</span>${musEsc(x.tx) || '♪'}</div>`).join('');
    const on = lin.querySelector('.on'); if (on) lin.scrollTop = on.offsetTop - lin.clientHeight * .4;
    const hechas = idx.filter(i => ls[i].t != null).length;
    w.querySelector('[data-cuenta]').textContent = hechas + ' de ' + idx.length + ' líneas';
    w.querySelector('[data-sig]').disabled = n >= idx.length;
  };
  const sig = () => {
    if (n >= idx.length) return;
    if (au.paused) { au.play().catch(() => {}); if (!au.currentTime) return; }
    ls[idx[n]].t = au.currentTime; n++; pintar();
  };
  const atras = () => {
    if (!n) return; n--; ls[idx[n]].t = null;
    const prev = n ? ls[idx[n - 1]].t : 0; au.currentTime = Math.max(0, (prev || 0) - 1); pintar();
  };
  const cerrar = () => { au.pause(); document.removeEventListener('keydown', tecla, true); w.remove(); };
  const tecla = e => {
    if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); e.stopPropagation(); sig(); }
    else if (e.key === 'Backspace') { e.preventDefault(); atras(); }
    else if (e.key === 'Escape') { e.stopPropagation(); cerrar(); }
  };
  document.addEventListener('keydown', tecla, true);
  w.querySelector('[data-sig]').addEventListener('click', sig);
  w.querySelector('[data-atras]').addEventListener('click', atras);
  w.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', cerrar));
  lin.addEventListener('click', e => {
    const d = e.target.closest('[data-i]'); if (!d) return;
    const i = +d.dataset.i, k = idx.indexOf(i); n = k;
    for (let j = k; j < idx.length; j++) ls[idx[j]].t = null;
    const prev = k ? ls[idx[k - 1]].t : 0; au.currentTime = Math.max(0, (prev || 0) - 1); pintar();
  });
  w.querySelector('[data-ok]').addEventListener('click', () => {
    const out = ls.map(x => x.tag ? x.tag : x.t != null ? '[' + musTiempo(x.t) + '] ' + x.tx : x.tx);
    // Separa las partes con una línea en blanco, como venía de Suno
    listo(out.map((l, i) => (i && ls[i].tag ? '\n' : '') + l).join('\n'));
    cerrar(); musToast('Tiempos listos. Toca «Guardar cambios» para guardarlos.');
  });
  pintar();
  return { w, ls, idx, sig, pintar, setN: x => { n = x; } };
}

function formEventos(v) {
  // Solo cierra si el clic empezó y terminó en el fondo (al seleccionar texto y soltar afuera no se pierde lo escrito)
  let abajoFondo = false;
  v.addEventListener('pointerdown', e => { abajoFondo = e.target === v; });
  v.addEventListener('click', e => {
    if (e.target.closest('[data-cerrar]')) return cerrarForm();
    if (e.target === v && abajoFondo) { abajoFondo = false; cerrarForm(); }
  });
  v.querySelector('[data-f="covs"]').addEventListener('click', e => {
    const s = e.target.closest('[data-por]'); if (!s) return;
    MUS.form.portada = s.dataset.por; v.querySelectorAll('[data-por]').forEach(x => x.classList.toggle('on', x === s));
  });
  v.querySelector('[data-f="covs"]').addEventListener('change', e => {
    if (!e.target.matches('[data-img]')) return;
    const f0 = e.target.files[0]; if (!f0) return;
    if (f0.size > 25 * 1048576) return musError(v, 'La imagen pesa más de 25 MB.');
    // Se achica sola en el navegador (cuadrada, 800 px, WebP): pesa ~100 KB y carga rápido en los celulares
    musAchicar(f0).then(f => {
      MUS.form.img = f; MUS.form.imgUrl = URL.createObjectURL(f); MUS.form.portada = 'propia';
      v.querySelector('[data-f="covs"]').innerHTML = musPortadas('propia');
    }).catch(() => musError(v, 'No se pudo leer esa imagen. Prueba con JPG o PNG.'));
  });
}
function musAchicar(f) {
  return new Promise((ok, mal) => {
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const lado = Math.min(img.naturalWidth, img.naturalHeight), T = Math.min(800, lado);
      const cv = document.createElement('canvas'); cv.width = cv.height = T;
      // Recorte cuadrado al centro, como se ve en el reproductor
      cv.getContext('2d').drawImage(img, (img.naturalWidth - lado) / 2, (img.naturalHeight - lado) / 2, lado, lado, 0, 0, T, T);
      const listo = b => b ? ok(new File([b], 'portada.' + (b.type === 'image/webp' ? 'webp' : 'jpg'), { type: b.type })) : mal();
      // Safari antiguo no hace WebP: entonces JPG
      cv.toBlob(b => b && b.type === 'image/webp' ? listo(b) : cv.toBlob(listo, 'image/jpeg', 0.86), 'image/webp', 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(); };
    img.src = url;
  });
}
function musError(v, m) { const e = v.querySelector('[data-f="err"]'); e.hidden = false; e.textContent = m; }
async function musSubir(c, archivo, carpeta, subidos) {
  const ext = (archivo.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'bin';
  const ruta = carpeta + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.' + ext;
  const up = await c.storage.from('musica').upload(ruta, archivo, { contentType: archivo.type || undefined, cacheControl: '31536000', upsert: false });
  if (up.error) throw up.error;
  subidos.push(ruta);
  return c.storage.from('musica').getPublicUrl(ruta).data.publicUrl;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && MUS.form) cerrarForm(); });
