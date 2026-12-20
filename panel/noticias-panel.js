/* =========================================================
   Panel · Noticias (Páginas) — solo admin
   Publicaciones tipo Facebook de Familia → Noticias (familia.html#noticias):
   noticia, comunicado, reto (con fecha límite) o evento (con fecha),
   con título, texto, hasta 10 imágenes / GIF / videos (cualquier tamaño,
   sin recorte) y botón con enlace. Se puede fijar, ocultar,
   cerrar comentarios y borrar; y moderar los comentarios de cada una.
   Funciones de supabase/207-familia-noticias.sql. Imágenes y videos al
   bucket 'noticias' (público, hasta 30 MB cada uno). La vista previa usa
   ../assets/familia-noticias.js (la misma tarjeta que ve el alumno).
   ========================================================= */
const NOT = { lista: [], cargado: false, ed: null, subiendo: '', borrar: null, coms: null };
const NOT_MAX = 10;
const NOT_VACIA = () => ({ id: null, tipo: 'noticia', titulo: '', texto: '', imagen: '', medios: [], formato: '4:5', enlace: '', boton: '', fecha: '', fijada: false, comentarios: true, publicada: true });
const NOT_TIPOS = [['noticia', 'Noticia', '#1CB0F6'], ['comunicado', 'Comunicado', '#FFC800'], ['reto', 'Reto', '#C6E000'], ['evento', 'Evento', '#CE82FF']];

(function estilosNoticias() {
  const st = document.createElement('style');
  st.textContent = `
  .not-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 470px); gap: 18px; align-items: start; }
  .not-pv { position: sticky; top: 12px; }
  .not-pv > .hint { margin: 0 0 8px; }
  .not-tipos { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 6px; }
  .not-tipos button { display: inline-flex; align-items: center; gap: 7px; padding: 8px 15px; border-radius: 99px; border: 1.5px solid rgba(255,255,255,.12); background: transparent; color: inherit; font: 800 14px Nunito, sans-serif; cursor: pointer; }
  .not-tipos button i { width: 10px; height: 10px; border-radius: 50%; background: var(--c); }
  .not-tipos button.on { border-color: var(--c); background: color-mix(in srgb, var(--c) 18%, transparent); }
  #tab-noticias textarea.inp { resize: vertical; font-family: inherit; line-height: 1.45; min-height: 130px; }
  .not-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .not-cuenta { text-align: right; font-size: 12px; color: var(--text-dim); margin-top: 3px; }
  .not-medios { display: flex; gap: 8px; flex-wrap: wrap; align-items: stretch; }
  .not-med { position: relative; width: 104px; height: 104px; border-radius: 12px; overflow: hidden; background: #110D20; border: 2px solid #2F284E; }
  .not-med img, .not-med video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .not-med .tg { position: absolute; left: 5px; top: 5px; padding: 1px 6px; border-radius: 6px; background: rgba(11,8,24,.75); color: #fff; font: 900 10px Nunito, sans-serif; }
  .not-med .bt { position: absolute; bottom: 4px; display: flex; gap: 3px; right: 4px; }
  .not-med .bt button { width: 24px; height: 24px; border-radius: 7px; border: 0; background: rgba(11,8,24,.8); color: #fff; font: 900 13px/1 Nunito, sans-serif; cursor: pointer; display: grid; place-items: center; }
  .not-med .bt button:hover { background: #FF4B4B; }
  .not-med .bt button[data-mv]:hover { background: #3A3260; }
  .not-agregar { width: 104px; height: 104px; border-radius: 12px; border: 2px dashed #3A3260; background: transparent; color: var(--text-dim); font: 800 12px/1.3 Nunito, sans-serif; cursor: pointer; display: grid; place-items: center; text-align: center; padding: 8px; }
  .not-agregar b { display: block; font-size: 26px; line-height: 1; color: var(--accent); }
  .not-agregar:disabled { opacity: .6; cursor: default; }
  .not-pista { font-size: 12px; color: var(--text-dim); margin-top: 6px; line-height: 1.45; }
  .not-sws { display: flex; gap: 10px 22px; flex-wrap: wrap; margin-top: 16px; }
  .agp-form .not-sws label.sw { display: inline-flex; margin: 0; font-size: 13.5px; color: var(--text); }
  .not-acc { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; align-items: center; }
  .not-fila { display: grid; grid-template-columns: 6px minmax(0, 1fr) auto; gap: 14px; align-items: center; padding: 12px 0; border-top: 1px solid #221C3C; }
  .not-fila:first-of-type { border-top: 0; }
  .not-fila > i { align-self: stretch; border-radius: 6px; background: var(--c); }
  .not-fila b { display: block; font-size: 15px; }
  .not-fila .det { color: var(--text-dim); font-size: 12.5px; font-weight: 700; display: flex; gap: 10px; flex-wrap: wrap; margin-top: 3px; }
  .not-fila .det .tag { padding: 1px 8px; border-radius: 99px; background: rgba(255,255,255,.07); }
  .not-fila .det .tag.oculta { background: rgba(255,75,75,.15); color: #FF8A8A; }
  .not-fila .bts { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
  .not-fila .bts .btn-ghost { padding: 7px 11px; font-size: 12.5px; }
  .not-fila .bts .btn-ghost.peligro { color: #FF8A8A; }
  .not-fila.editando { background: color-mix(in srgb, #C6E000 7%, transparent); border-radius: 12px; padding-inline: 8px; }
  .not-coms { grid-column: 2 / -1; display: grid; gap: 8px; padding: 10px 12px; border-radius: 12px; background: #110D20; }
  .not-com { display: flex; gap: 10px; align-items: flex-start; font-size: 13.5px; }
  .not-com div { flex: 1; min-width: 0; }
  .not-com small { color: var(--text-dim); }
  .not-com .btn-ghost { padding: 5px 10px; font-size: 12px; color: #FF8A8A; }
  .not-vacia { color: var(--text-dim); padding: 6px 0; }
  html[data-modo="claro"] .not-tipos button { border-color: rgba(19,50,44,.14); }
  html[data-modo="claro"] .not-fila { border-color: #E2E4E8; }
  html[data-modo="claro"] .not-fila .det .tag { background: #F3F4F6; }
  html[data-modo="claro"] .not-fila .det .tag.oculta { background: #FDE8E8; color: #C62828; }
  html[data-modo="claro"] .not-fila .bts .btn-ghost.peligro, html[data-modo="claro"] .not-com .btn-ghost { color: #C62828; }
  html[data-modo="claro"] .not-coms { background: #F3F4F6; }
  html[data-modo="claro"] .not-med { background: #F3F4F6; border-color: #E2E4E8; }
  html[data-modo="claro"] .not-agregar { border-color: #CBD0D6; }
  @media (max-width: 980px) { .not-grid { grid-template-columns: 1fr; } .not-pv { position: static; } }
  @media (max-width: 640px) { .not-dos { grid-template-columns: 1fr; } .not-fila { grid-template-columns: 6px minmax(0, 1fr); } .not-fila .bts { grid-column: 2; justify-content: flex-start; } }
  `;
  document.head.appendChild(st);
})();

async function notRpc(nombre, args) {
  const c = await MCAuth.listo;
  const r = await c.rpc(nombre, args || {});
  if (r.error) throw r.error;
  return r.data;
}

async function cargarNoticias() {
  if (!NOT.ed) NOT.ed = NOT_VACIA();
  pintarNoticias();
  try {
    NOT.lista = await notRpc('familia_noticias_admin');
    NOT.cargado = true; NOT.error = '';
  } catch (e) {
    NOT.error = /familia_noticias_admin|function|schema cache/i.test(e.message || '') ? 'Falta correr supabase/207-familia-noticias.sql en Supabase (SQL Editor → Run).' : (e.message || 'No se pudo cargar');
  }
  pintarNoticias();
}

// Fecha guardada (ISO) ↔ campo datetime-local (hora de Perú, la del navegador)
function notALocal(iso) { if (!iso) return ''; const d = new Date(iso); if (!isFinite(d)) return ''; const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }
function notDeLocal(v) { if (!v) return ''; const d = new Date(v); return isFinite(d) ? d.toISOString() : ''; }

function notVista() {
  const e = NOT.ed, pv = $('notPv');
  if (!pv || !window.MCNoticias) return;
  const n = Object.assign({}, e, { id: e.id || 0, fecha: notDeLocal(e.fecha), creado: new Date().toISOString(), reacciones: (NOT.lista.find(x => x.id === e.id) || {}).reacciones || {}, ncom: (NOT.lista.find(x => x.id === e.id) || {}).ncom || 0 });
  pv.innerHTML = MCNoticias.tarjeta(n, { cuando: e.id ? 'Así se ve' : 'Ahora', abierto: true });
  pv.querySelectorAll('video').forEach(v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); });
}

function notFormHtml() {
  const e = NOT.ed, conFecha = e.tipo === 'reto' || e.tipo === 'evento';
  return `
    <div class="agp-form">
      <h3>${e.id ? 'Editar publicación' : 'Nueva publicación'}</h3>
      <label>Tipo</label>
      <div class="not-tipos">${NOT_TIPOS.map(([k, n, c]) => `<button type="button" data-tipo="${k}" class="${e.tipo === k ? 'on' : ''}" style="--c:${c}"><i></i>${n}</button>`).join('')}</div>
      <label for="notTit">Título <small style="color:var(--text-dim)">(opcional)</small></label>
      <input class="inp" id="notTit" data-k="titulo" maxlength="140" value="${esc(e.titulo)}" placeholder="Ej.: ¡Nuevo reto de la semana!">
      <label for="notTxt">Texto</label>
      <textarea class="inp" id="notTxt" data-k="texto" maxlength="5000" placeholder="Escribe la noticia, el comunicado o las reglas del reto. Deja una línea en blanco para separar párrafos. Los #hashtags y enlaces https:// se resaltan solos.">${esc(e.texto)}</textarea>
      <div class="not-cuenta" id="notCuenta">${e.texto.length} / 5000</div>
      ${conFecha ? `<label for="notFecha">${e.tipo === 'reto' ? 'Termina el (opcional)' : 'Fecha y hora del evento'}</label><input class="inp" type="datetime-local" id="notFecha" data-k="fecha" value="${esc(e.fecha)}">` : ''}
      <label>Imágenes, GIF y videos <small style="color:var(--text-dim)">(opcional, hasta ${NOT_MAX})</small></label>
      <div class="not-tipos not-formato" style="margin-bottom:10px">
        <button type="button" data-formato="4:5" class="${e.formato !== '1:1' ? 'on' : ''}" style="--c:#C6E000"><i style="width:10px;height:12px;border-radius:2px"></i>Vertical 4:5</button>
        <button type="button" data-formato="1:1" class="${e.formato === '1:1' ? 'on' : ''}" style="--c:#C6E000"><i style="width:11px;height:11px;border-radius:2px"></i>Cuadrado 1:1</button>
      </div>
      <div class="not-medios">
        ${e.medios.map((m, i) => `<div class="not-med">${m.t === 'video' ? `<video src="${esc(m.u)}#t=0.1" muted playsinline preload="metadata"></video>` : `<img src="${esc(m.u)}" alt="">`}
          ${m.t !== 'img' ? `<span class="tg">${m.t === 'gif' ? 'GIF' : 'VIDEO'}</span>` : ''}
          <span class="bt">${i ? `<button type="button" data-mv="${i}" title="Mover a la izquierda">‹</button>` : ''}<button type="button" data-quitar="${i}" title="Quitar">✕</button></span></div>`).join('')}
        ${e.medios.length < NOT_MAX ? `<button class="not-agregar" type="button" id="notImg"${NOT.subiendo ? ' disabled' : ''}>${NOT.subiendo ? esc(NOT.subiendo) : '<span><b>+</b>Agregar</span>'}</button>` : ''}
      </div>
      <p class="not-pista">Formatos de Facebook: vertical 4:5 (1080 × 1350) o cuadrado 1:1 (1080 × 1080). Si subes otro tamaño se ajusta al centro; al tocarla se ve entera. GIF y videos MP4/WebM (hasta 30 MB) se reproducen solos y sin sonido. Con 2 o más se arma un mosaico.</p>
      <div class="not-dos" style="margin-top:12px">
        <div><label for="notBoton">Texto del botón <small style="color:var(--text-dim)">(opcional)</small></label><input class="inp" id="notBoton" data-k="boton" maxlength="40" value="${esc(e.boton)}" placeholder="Ej.: Ir al reto"></div>
        <div><label for="notEnlace">Enlace del botón</label><input class="inp" id="notEnlace" data-k="enlace" value="${esc(e.enlace)}" placeholder="/arcade o https://…"></div>
      </div>
      <div class="not-sws">
        <label class="sw"><input type="checkbox" data-k="fijada"${e.fijada ? ' checked' : ''}><span></span>Fijar arriba</label>
        <label class="sw"><input type="checkbox" data-k="comentarios"${e.comentarios ? ' checked' : ''}><span></span>Permitir comentarios</label>
        <label class="sw"><input type="checkbox" data-k="publicada"${e.publicada ? ' checked' : ''}><span></span>Visible en la web</label>
      </div>
      <div class="not-acc">
        <button class="btn-main" type="button" id="notGuardar">${e.id ? 'Guardar cambios' : 'Publicar'}</button>
        ${e.id || e.titulo || e.texto || e.medios.length ? '<button class="btn-ghost" type="button" id="notNueva">Cancelar</button>' : ''}
        <span class="hint" id="notEstado"></span>
      </div>
    </div>`;
}

function notFilaHtml(n) {
  const t = NOT_TIPOS.find(x => x[0] === n.tipo) || NOT_TIPOS[0];
  const reac = Object.values(n.reacciones || {}).reduce((a, b) => a + (+b || 0), 0);
  const fecha = new Date(n.creado).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const titulo = n.titulo || String(n.texto || '').slice(0, 80) || '(solo imagen)';
  const borrando = NOT.borrar === n.id;
  return `<div class="not-fila${NOT.ed && NOT.ed.id === n.id ? ' editando' : ''}" data-id="${n.id}" style="--c:${t[2]}">
    <i></i>
    <div><b>${esc(titulo)}</b><div class="det"><span class="tag">${t[1]}</span>${n.fijada ? '<span class="tag">📌 Fijada</span>' : ''}${n.publicada ? '' : '<span class="tag oculta">Oculta</span>'}${n.comentarios ? '' : '<span class="tag">Comentarios cerrados</span>'}<span>${esc(fecha)}</span><span>${reac} reacciones</span><span>${+n.ncom || 0} comentarios</span></div></div>
    <div class="bts">
      <button class="btn-ghost" type="button" data-acc="editar">Editar</button>
      <button class="btn-ghost" type="button" data-acc="fijar">${n.fijada ? 'Desfijar' : 'Fijar'}</button>
      <button class="btn-ghost" type="button" data-acc="ver">${n.publicada ? 'Ocultar' : 'Mostrar'}</button>
      <button class="btn-ghost" type="button" data-acc="coms">Comentarios (${+n.ncom || 0})</button>
      <button class="btn-ghost peligro" type="button" data-acc="borrar">${borrando ? '¿Seguro? Toca otra vez' : 'Borrar'}</button>
    </div>
    ${NOT.coms && NOT.coms.id === n.id ? `<div class="not-coms">${NOT.coms.lista ? (NOT.coms.lista.length ? NOT.coms.lista.map(k => `<div class="not-com" data-k="${k.id}"><div><b>${esc(k.apodo)}</b> <small>${esc(new Date(k.creado).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }))}</small><br>${esc(k.texto)}</div><button class="btn-ghost" type="button" data-acc="borrarcom">Borrar</button></div>`).join('') : '<div class="not-vacia">Aún no hay comentarios.</div>') : '<div class="not-vacia">Cargando…</div>'}</div>` : ''}
  </div>`;
}

function pintarNoticias() {
  const caja = $('notBody'); if (!caja) return;
  caja.innerHTML = `
    ${NOT.error ? `<div class="fam-error">${esc(NOT.error)}</div>` : ''}
    <div class="not-grid">
      <div>${notFormHtml()}</div>
      <div class="not-pv"><p class="hint">Vista previa: así la verán los alumnos en Familia → Noticias.</p><div class="mcn" id="notPv"></div></div>
    </div>
    <div class="agp-form">
      <h3>Publicadas (${NOT.lista.length})</h3>
      ${NOT.cargado ? (NOT.lista.length ? NOT.lista.map(notFilaHtml).join('') : '<div class="not-vacia">Todavía no hay publicaciones. Escribe la primera arriba.</div>') : '<div class="not-vacia">Cargando…</div>'}
    </div>`;
  notVista();
}

function notEditar(id) {
  const n = NOT.lista.find(x => x.id === id); if (!n) return;
  const med = Array.isArray(n.medios) && n.medios.length ? n.medios.map(m => Object.assign({}, m)) : n.imagen ? [{ u: n.imagen, t: 'img' }] : [];
  NOT.ed = { id: n.id, tipo: n.tipo, titulo: n.titulo || '', texto: n.texto || '', imagen: n.imagen || '', medios: med, formato: n.formato === '1:1' ? '1:1' : '4:5', enlace: n.enlace || '', boton: n.boton || '', fecha: notALocal(n.fecha), fijada: !!n.fijada, comentarios: n.comentarios !== false, publicada: n.publicada !== false };
  pintarNoticias();
  $('tab-noticias').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function notGuardar() {
  const e = NOT.ed, b = $('notGuardar');
  if (!e.titulo.trim() && !e.texto.trim() && !e.medios.length) { toast('Escribe algo o sube una imagen', true); return; }
  if (e.enlace.trim() && !/^(https:\/\/|\/[^/])/.test(e.enlace.trim())) { toast('El enlace debe empezar con https:// o con / (ej.: /arcade)', true); return; }
  if (e.tipo === 'evento' && !e.fecha) { toast('Pon la fecha y hora del evento', true); return; }
  if (NOT.subiendo) { toast('Espera a que termine de subir la imagen', true); return; }
  b.disabled = true; $('notEstado').textContent = 'Guardando…';
  try {
    const primera = e.medios.find(m => m.t !== 'video');
    const datos = Object.assign({}, e, { fecha: (e.tipo === 'reto' || e.tipo === 'evento') ? notDeLocal(e.fecha) : '', imagen: primera ? primera.u : '' });
    if (!datos.id) delete datos.id;
    await notRpc('familia_noticia_guardar', { p: datos });
    toast(e.id ? 'Cambios guardados' : '¡Publicado en Familia → Noticias!');
    NOT.ed = NOT_VACIA();
    await cargarNoticias();
  } catch (x) {
    b.disabled = false; $('notEstado').textContent = '';
    toast(x.message || 'No se pudo guardar', true);
  }
}

async function notAccion(id, acc) {
  const n = NOT.lista.find(x => x.id === id); if (!n) return;
  if (acc === 'editar') return notEditar(id);
  if (acc === 'coms') {
    if (NOT.coms && NOT.coms.id === id) { NOT.coms = null; return pintarNoticias(); }
    NOT.coms = { id, lista: null }; pintarNoticias();
    try { NOT.coms.lista = await notRpc('familia_comentarios_ver', { p_noticia: id, p_antes: null }); } catch (e) { NOT.coms.lista = []; toast(e.message || 'No se pudieron cargar', true); }
    return pintarNoticias();
  }
  if (acc === 'borrar') {
    if (NOT.borrar !== id) { NOT.borrar = id; pintarNoticias(); setTimeout(() => { if (NOT.borrar === id) { NOT.borrar = null; pintarNoticias(); } }, 4000); return; }
    NOT.borrar = null;
    try {
      const urls = await notRpc('familia_noticia_borrar', { p_id: id });
      const rutas = [...new Set((urls || []).map(u => (String(u).split('/object/public/noticias/')[1] || '').split('?')[0]).filter(Boolean))];
      if (rutas.length) MCAuth.listo.then(c => c.storage.from('noticias').remove(rutas)).then(() => {}, () => {});
      if (NOT.ed && NOT.ed.id === id) NOT.ed = NOT_VACIA();
      toast('Publicación borrada');
      return cargarNoticias();
    } catch (e) { return toast(e.message || 'No se pudo borrar', true); }
  }
  // Fijar / ocultar: guarda la misma publicación con el cambio
  const datos = { id: n.id, tipo: n.tipo, titulo: n.titulo, texto: n.texto, imagen: n.imagen, medios: n.medios || [], formato: n.formato || '4:5', enlace: n.enlace, boton: n.boton, fecha: n.fecha || '', fijada: n.fijada, comentarios: n.comentarios, publicada: n.publicada };
  if (acc === 'fijar') datos.fijada = !n.fijada;
  if (acc === 'ver') datos.publicada = !n.publicada;
  try { await notRpc('familia_noticia_guardar', { p: datos }); toast(acc === 'fijar' ? (datos.fijada ? 'Fijada arriba' : 'Ya no está fijada') : (datos.publicada ? 'Visible en la web' : 'Oculta para los alumnos')); cargarNoticias(); }
  catch (e) { toast(e.message || 'No se pudo cambiar', true); }
}

// Imágenes, GIF y videos. Las fotos se achican a 1600 px por el lado más largo (WebP) sin recortar;
// GIF, WebP animado y videos se suben tal cual (hasta 30 MB) para no perder la animación.
const NOT_MB = 30 * 1024 * 1024;
function notMedidas(url, video) {
  return new Promise((res, rej) => {
    const el = document.createElement(video ? 'video' : 'img');
    if (video) { el.preload = 'metadata'; el.muted = true; el.onloadedmetadata = () => res({ w: el.videoWidth, h: el.videoHeight }); }
    else el.onload = () => res({ w: el.naturalWidth, h: el.naturalHeight, el });
    el.onerror = () => rej(new Error(video ? 'No se pudo leer el video (usa MP4 o WebM)' : 'No se pudo leer la imagen'));
    el.src = url;
  });
}
async function notWebpAnimado(file) {
  if (file.type !== 'image/webp') return false;
  const b = new Uint8Array(await file.slice(0, 32).arrayBuffer());
  return String.fromCharCode(b[12], b[13], b[14], b[15]) === 'VP8X' && (b[20] & 2) === 2;
}
async function notPrepararMedio(file) {
  const tipo = file.type || '';
  const video = /^video\/(mp4|webm)$/.test(tipo), gif = tipo === 'image/gif' || await notWebpAnimado(file);
  if (!video && !/^image\//.test(tipo)) throw new Error(`«${file.name}» no es una imagen ni un video MP4/WebM`);
  const url = URL.createObjectURL(file);
  try {
    const med = await notMedidas(url, video);
    if (video || gif) {
      if (file.size > NOT_MB) throw new Error(`«${file.name}» pesa más de 30 MB`);
      return { blob: file, ext: video ? (tipo === 'video/webm' ? 'webm' : 'mp4') : (tipo === 'image/gif' ? 'gif' : 'webp'), t: video ? 'video' : 'gif', w: med.w, h: med.h };
    }
    const f = Math.min(1, 1600 / Math.max(med.w, med.h)), cw = Math.round(med.w * f), ch = Math.round(med.h * f);
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    cv.getContext('2d').drawImage(med.el, 0, 0, cw, ch);
    let blob = await canvasABlob(cv, 'image/webp', 0.85), ext = 'webp';
    if (!blob || blob.type !== 'image/webp') { blob = await canvasABlob(cv, 'image/jpeg', 0.86); ext = 'jpg'; }
    return { blob, ext, t: 'img', w: cw, h: ch };
  } finally { URL.revokeObjectURL(url); }
}
async function notSubirMedios(files) {
  files = [...files].slice(0, NOT_MAX - NOT.ed.medios.length);
  if (!files.length) return;
  const c = await MCAuth.listo;
  for (let k = 0; k < files.length; k++) {
    NOT.subiendo = files.length > 1 ? `Subiendo ${k + 1} de ${files.length}…` : 'Subiendo…'; pintarNoticias();
    try {
      const p = await notPrepararMedio(files[k]);
      const ruta = 'n/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '.' + p.ext;
      const up = await c.storage.from('noticias').upload(ruta, p.blob, { contentType: p.blob.type || files[k].type, cacheControl: '31536000', upsert: false });
      if (up.error) throw new Error(/bucket|not found/i.test(up.error.message || '') ? 'Falta correr supabase/207-familia-noticias.sql (crea la carpeta «noticias»)' : up.error.message);
      NOT.ed.medios.push({ u: c.storage.from('noticias').getPublicUrl(ruta).data.publicUrl, t: p.t, w: p.w, h: p.h });
    } catch (e) { toast(e.message || 'No se pudo subir', true); }
  }
  NOT.subiendo = ''; pintarNoticias();
}

// Eventos (una sola vez, por delegación)
(function eventosNoticias() {
  document.addEventListener('click', e => {
    const caja = e.target.closest('#notBody'); if (!caja) return;
    const fmt = e.target.closest('[data-formato]');
    if (fmt) { NOT.ed.formato = fmt.dataset.formato; return pintarNoticias(); }
    const tipo = e.target.closest('[data-tipo]');
    if (tipo) { NOT.ed.tipo = tipo.dataset.tipo; return pintarNoticias(); }
    if (e.target.closest('#notGuardar')) return notGuardar();
    if (e.target.closest('#notNueva')) { NOT.ed = NOT_VACIA(); return pintarNoticias(); }
    const q = e.target.closest('[data-quitar]');
    if (q) { NOT.ed.medios.splice(+q.dataset.quitar, 1); return pintarNoticias(); }
    const mv = e.target.closest('[data-mv]');
    if (mv) { const i = +mv.dataset.mv, m = NOT.ed.medios; [m[i - 1], m[i]] = [m[i], m[i - 1]]; return pintarNoticias(); }
    if (e.target.closest('#notImg')) {
      const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.accept = 'image/*,video/mp4,video/webm';
      inp.addEventListener('change', () => { if (inp.files.length) notSubirMedios(inp.files); });
      return inp.click();
    }
    if (e.target.closest('#notPv')) { e.preventDefault(); return; } // la vista previa no navega ni reacciona
    const acc = e.target.closest('[data-acc]');
    if (acc) {
      const fila = acc.closest('.not-fila'), id = +fila.dataset.id;
      if (acc.dataset.acc === 'borrarcom') {
        const k = acc.closest('.not-com'); acc.disabled = true;
        notRpc('familia_comentario_borrar', { p_id: +k.dataset.k }).then(() => {
          NOT.coms.lista = NOT.coms.lista.filter(x => x.id !== +k.dataset.k);
          const n = NOT.lista.find(x => x.id === id); if (n) n.ncom = Math.max(0, (+n.ncom || 0) - 1);
          toast('Comentario borrado'); pintarNoticias();
        }, err => { acc.disabled = false; toast(err.message || 'No se pudo borrar', true); });
        return;
      }
      notAccion(id, acc.dataset.acc);
    }
  });
  document.addEventListener('input', e => {
    const el = e.target.closest('#notBody [data-k]'); if (!el || !NOT.ed) return;
    NOT.ed[el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.dataset.k === 'texto') $('notCuenta').textContent = el.value.length + ' / 5000';
    notVista();
  });
  document.addEventListener('change', e => {
    const el = e.target.closest('#notBody input[type=checkbox][data-k]'); if (!el || !NOT.ed) return;
    NOT.ed[el.dataset.k] = el.checked; notVista();
  });
})();
