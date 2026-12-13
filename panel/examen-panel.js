/* =========================================================
   Panel · Subir examen (Ordinario, CPU, Examen de control)
   Usa la misma pantalla que "Subir tema" (subir.js). Formato:
     EXAMEN: Ordinario
     CICLO: 2027-I
     CURSO: Lenguaje
     TEMA: Lenguaje audiovisual      (opcional)
     PREGUNTA 1:
     …
     CURSO: Literatura
     PREGUNTA 6:
     …
   Examen de control: un ciclo tiene varios. "EXAMEN: Examen de control II"
   (o eliges I / II en el panel) y se guarda como <ciclo>-1.json, <ciclo>-2.json
   Los demás se guardan en examenes/<tipo>/data/<ciclo>.json
   ========================================================= */
const TIPOS_EXAMEN = { ordinario: 'Ordinario', cpu: 'CPU', 'control-cpu': 'Examen de control' };

function detectarTipoExamen(txt) {
  const t = sinTildes(txt);
  if (/control/.test(t)) return 'control-cpu';
  if (/cpu|pre/.test(t)) return 'cpu';
  if (/ordinario|admision/.test(t)) return 'ordinario';
  return '';
}
// Examen de control I / II: número de examen dentro del ciclo ('' si no aplica)
function detectarParteExamen(txt) {
  const m = sinTildes(txt).match(/control\s*(?:n[°º.]?\s*)?(ii|i|2|1)\b/);
  return m ? (/^(ii|2)$/.test(m[1]) ? '2' : '1') : '';
}
const ROMANO = { 1: 'I', 2: 'II' };
// Examen elegido en el panel: tipo, ciclo, parte (solo control) e id del archivo
function examenElegido() {
  const tipo = $('exTipo').value, ciclo = normalizarCiclo($('exCiclo').value);
  const parte = tipo === 'control-cpu' ? $('exParte').value : '';
  return { tipo, ciclo, parte, id: parte ? ciclo + '-' + parte : ciclo,
    nombre: (TIPOS_EXAMEN[tipo] || '') + (parte ? ' ' + ROMANO[parte] : '') + ' ' + ciclo };
}
function areaDeCurso(id) {
  const c = REG && (REG.cursos || []).find(x => x.id === id);
  const a = c && (REG.areas || []).find(x => x.id === c.area);
  return a ? a.nombre : '';
}

// Parte el examen en bloques por CURSO: / TEMA: y lee cada bloque con parsearTexto (subir.js)
function parsearExamen(raw) {
  const meta = { tipo: '', ciclo: '', parte: '' };
  const bloques = [];
  let cur = { curso: '', tema: '', lines: [] };
  const cerrar = () => { if (cur.lines.some(l => l.trim())) bloques.push(cur); };
  String(raw || '').replace(/\r/g, '').split('\n').forEach(linea => {
    const l = linea.trim();
    let m;
    if ((m = l.match(/^(EXAMEN|TIPO)\s*:\s*(.+)$/i))) { meta.tipo = detectarTipoExamen(m[2]) || meta.tipo; meta.parte = detectarParteExamen(m[2]) || meta.parte; return; }
    if (/^[AÁ]REA\s*:/i.test(l)) return; // el área sale sola del curso
    if ((m = l.match(/^(CICLO|AÑO|ANIO|PERIODO)\s*:\s*(.+)$/i))) { meta.ciclo = m[2].trim(); return; }
    if ((m = l.match(/^(CURSO|ASIGNATURA)\s*:\s*(.+)$/i))) { cerrar(); cur = { curso: m[2].trim(), tema: '', lines: [] }; return; }
    if ((m = l.match(/^TEMA\s*:\s*(.+)$/i))) { cerrar(); cur = { curso: cur.curso, tema: m[1].replace(/^N?[°º]?\s*\d{1,3}\s*[-–—:.)]\s*/, '').trim(), lines: [] }; return; }
    cur.lines.push(linea);
  });
  cerrar();

  const preguntas = [], avisos = [], vistos = {};
  bloques.forEach(b => {
    const r = parsearTexto(b.lines.join('\n'));
    r.avisos.filter(a => !/está en la posición/.test(a)).forEach(a => avisos.push(a));
    const id = detectarCurso(b.curso);
    if (b.curso && !id) avisos.push('No reconocí el curso "' + b.curso + '"; se guardará tal cual.');
    r.preguntas.forEach(q => {
      q.asignatura = id ? NOMBRE[id] : b.curso;
      q.area = id ? areaDeCurso(id) : '';
      q.tema = b.tema;
      if (!b.curso) q.errores.push('Falta la línea CURSO: arriba de esta pregunta');
      if (q.abierta) q.errores.push('En los exámenes cada pregunta necesita sus alternativas');
      if (vistos[q.num]) avisos.push('La PREGUNTA ' + q.num + ' está repetida');
      vistos[q.num] = true;
      preguntas.push(q);
    });
  });
  // Exámenes: una pregunta puede tener dos (o más) claves válidas → se marcan todas con ✅
  preguntas.forEach(q => {
    const i = q.errores.indexOf(VARIAS_CLAVES_TXT);
    if (i < 0 || q.clave) return;
    q.errores.splice(i, 1); q.claves = q.marcas.slice().sort((a, b) => a - b); q.correct = q.claves[0];
  });
  const dobles = preguntas.filter(q => q.claves).length;
  if (dobles) avisos.unshift('Más de una clave (vale cualquiera de las marcadas): pregunta' + (dobles > 1 ? 's ' : ' ') + listaNums(preguntas.filter(q => q.claves).map(q => q.num)) + '.');
  // Interruptor «Claves opcionales»: deja publicar preguntas sin ✅ (la clave se marca después en Editar)
  if (clavesOpcionales()) {
    const sinQ = preguntas.filter(q => {
      const i = q.errores.indexOf(FALTA_CLAVE);
      if (i < 0) return false;
      q.errores.splice(i, 1); q.sinClave = true; q.correct = null; return true;
    }), sin = sinQ.length;
    if (sin) avisos.unshift('Sin clave: pregunta' + (sin > 1 ? 's ' : ' ') + listaNums(sinQ.map(q => q.num)) + '. Los alumnos la' + (sin > 1 ? 's' : '') + ' verán en «Ver examen» con «Clave pendiente»; no salen en la práctica ni en simulacros hasta que marques la clave en Editar.');
  }
  return { meta, preguntas, avisos };
}

const FALTA_CLAVE = FALTA_CLAVE_TXT;
// 3, 7 y 12
function listaNums(ns) { ns = ns.map(String); return ns.length > 1 ? ns.slice(0, -1).join(', ') + ' y ' + ns[ns.length - 1] : ns[0] || ''; }
function clavesOpcionales() { return localStorage.getItem('mc_panel_claves_opc') === '1'; }
// Interruptor en «Subir examen»: al cambiarlo se vuelve a revisar el texto (las imágenes pegadas se conservan)
function initClavesOpcionales() {
  const c = $('exClavesOpc');
  if (!c || c.dataset.listo) return;
  c.dataset.listo = '1';
  c.checked = clavesOpcionales();
  c.addEventListener('change', () => {
    localStorage.setItem('mc_panel_claves_opc', c.checked ? '1' : '0');
    if (SUB.parse && SUB.modo === 'examen') revisarTexto();
  });
}

function validarMetaExamen() {
  const { tipo, ciclo, parte, nombre } = examenElegido();
  $('exParteL').hidden = tipo !== 'control-cpu';
  const errs = [];
  if (!TIPOS_EXAMEN[tipo]) errs.push('elige el examen');
  if (tipo === 'control-cpu' && !parte) errs.push('elige si es el Examen de control I o II');
  if (!/^\d{4}-(I|II|III)$/.test(ciclo)) errs.push('el ciclo debe ser como 2027-I');
  const malas = SUB.parse.preguntas.filter(q => q.errores.length).map(q => q.num);
  if (malas.length) errs.push('corrige la' + (malas.length > 1 ? 's preguntas ' : ' pregunta ') + listaNums(malas));
  const sinImg = Object.keys(SUB.zonas).filter(k => !/\|g$/.test(k) && SUB.zonas[k].estado().cambio !== 'nueva').length;
  if (sinImg) errs.push('pega ' + (sinImg === 1 ? 'la imagen que falta' : 'las ' + sinImg + ' imágenes que faltan'));
  const n = SUB.parse.preguntas.length;
  const cursos = new Set(SUB.parse.preguntas.map(q => q.asignatura).filter(Boolean)).size;
  $('subResumen').innerHTML = errs.length
    ? `<span class="bad">Falta: ${errs.join(', ')}.</span>`
    : `<b>${n} pregunta${n > 1 ? 's' : ''}</b> de ${cursos} curso${cursos > 1 ? 's' : ''} · <b>${esc(nombre)}</b>`;
  $('subPublicar').disabled = !!errs.length;
}

// Si el examen ya existe → 'reemplazar' | 'agregar' | null
function elegirModoExamen(nombre, actuales, nuevas) {
  return new Promise(resolve => {
    const o = document.createElement('div');
    o.className = 'ov';
    o.innerHTML = `<div class="mcard" style="max-width:520px;">
      <div class="eyebrow" style="color:var(--amber)">Este examen ya existe</div>
      <h3>${esc(nombre)}</h3>
      <p class="sub" style="margin-top:6px;">Ya tiene <b>${actuales} pregunta${actuales > 1 ? 's' : ''}</b> publicadas. ¿Qué hago con las ${nuevas} nuevas?</p>
      <div class="modo-op" data-m="reemplazar"><b>Reemplazar el examen completo</b><span>Quedarán solo las ${nuevas} nuevas.</span></div>
      <div class="modo-op" data-m="agregar"><b>Agregar y ordenar por número</b><span>Cada pregunta nueva va en su lugar según su número (PREGUNTA 47 entre la 46 y la 48). Si un número ya existe, la nueva reemplaza a la anterior.</span></div>
      <div class="mfoot"><button type="button" class="btn-ghost" data-m="">Cancelar</button></div>
    </div>`;
    document.body.appendChild(o);
    o.addEventListener('click', e => {
      const b = e.target.closest('[data-m]');
      if (!b && e.target !== o) return;
      o.remove(); resolve(b ? (b.dataset.m || null) : null);
    });
  });
}

// Junta las preguntas publicadas con las nuevas y las ordena por su número.
// Si un número se repite, se queda la nueva. Las que no tienen número van al final.
function juntarPorNumero(actuales, nuevas) {
  const n = q => { const v = parseInt(q && q.num, 10); return isNaN(v) ? Infinity : v; };
  const nuevosNums = new Set(nuevas.map(n).filter(isFinite));
  const todas = actuales.filter(q => !nuevosNums.has(n(q))).concat(nuevas);
  return todas.map((q, i) => [q, i]).sort((a, b) => (n(a[0]) - n(b[0])) || (a[1] - b[1])).map(x => x[0]);
}

async function publicarExamen() {
  const { tipo, ciclo, parte, id, nombre } = examenElegido();
  const btn = $('subPublicar');
  btn.disabled = true; btn.innerHTML = '<span class="spin-s"></span> Revisando…';
  try {
    let modo = 'nuevo';
    const actual = (await api('examen', { tipo, ciclo, parte })).preguntas || [];
    if (actual.length) {
      modo = await elegirModoExamen(nombre, actual.length, SUB.parse.preguntas.length);
      if (!modo) { btn.disabled = false; btn.textContent = 'Publicar examen'; return; }
    }
    const { preguntas, imagenes } = armarConImagenes(
      (q, ext) => imgRuta('examen-' + tipo, id, q.num, ext),
      q => ({ num: String(q.num), area: q.area, asignatura: q.asignatura, tema: q.tema, topic: q.asignatura + ' · ' + id }));
    btn.innerHTML = '<span class="spin-s"></span> ' + (imagenes.length ? `Subiendo ${imagenes.length} imagen${imagenes.length > 1 ? 'es' : ''} y publicando…` : 'Publicando…');
    // «Agregar»: se juntan con las publicadas y se ordenan por número; se publica el examen completo
    const envio = modo === 'agregar' ? juntarPorNumero(actual, preguntas) : preguntas;
    const r = await api('publicarExamen', { tipo, ciclo, parte, modo: modo === 'agregar' ? 'reemplazar' : modo, preguntas: JSON.stringify(envio), imagenes: JSON.stringify(imagenes) });
    ss('del', SUB.borrador);
    const url = SITE_ROOT + 'examenes/' + tipo + '/ver.html?year=' + encodeURIComponent(id);
    $('subPaso2').hidden = true;
    $('subListo').hidden = false;
    $('subListo').innerHTML = `<div class="done">
        <div class="ico">${ICON_OK}</div>
        <div class="eyebrow">Publicado</div>
        <h3>¡Examen publicado!</h3>
        <p><b style="color:#f5ffcc">${esc(nombre)}</b><br>
        ${modo === 'agregar' ? (preguntas.length === 1 ? 'Se agregó 1 pregunta' : 'Se agregaron ' + preguntas.length + ' preguntas') + '; el examen ahora tiene ' + r.preguntas + ', ordenadas por número.' : r.preguntas + ' preguntas' + (imagenes.length ? ' y ' + imagenes.length + ' imagen' + (imagenes.length > 1 ? 'es' : '') : '') + '.'}
        <br>Los alumnos lo verán en 1 a 10 minutos.</p>
        <div class="mfoot" style="justify-content:center;">
          <a class="rbtn link" href="${esc(url)}" target="_blank" rel="noopener">Ver en la web ${ICON_EXT}</a>
          <button type="button" class="btn-main" id="subOtro">Subir otro examen</button>
        </div></div>`;
    $('subOtro').addEventListener('click', () => {
      $('subTexto').value = ''; SUB.parse = null; SUB.zonas = {};
      $('subListo').hidden = true; $('subPaso1').hidden = false;
    });
    window.scrollTo(0, 0);
  } catch (e) {
    toast(e.message === 'EXAMEN_EXISTE' ? 'Ese examen ya existe; vuelve a publicar y elige qué hacer.' : /Acción no válida|desconocida/i.test(e.message) ? 'Falta actualizar el Apps Script (versión 3) para subir exámenes.' : e.message, true);
  }
  btn.disabled = false; btn.textContent = 'Publicar examen';
  validarMeta();
}

// Mover un examen publicado a otro tipo/ciclo (Editar preguntas → Examen → «Mover examen»).
// Publica sus preguntas en el destino y después borra el de origen (las imágenes se quedan donde están).
function moverExamen(origen, preguntas, alTerminar) {
  const ex = partesId(origen.id);
  const o = document.createElement('div');
  o.className = 'ov';
  o.innerHTML = `<div class="mcard" style="max-width:480px;">
    <div class="eyebrow" style="color:var(--amber)">Mover examen</div>
    <h3>${esc(origen.nombre)}</h3>
    <p class="sub" style="margin-top:6px;">Sus ${preguntas.length} preguntas pasan al examen que elijas y este se borra.</p>
    <div class="meta-grid" style="grid-template-columns:1fr 1fr;margin-top:14px;gap:10px;">
      <label>Mover a<select class="inp" id="mvTipo">${Object.keys(TIPOS_EXAMEN).map(t => `<option value="${t}"${t === (origen.tipo === 'ordinario' ? 'cpu' : 'ordinario') ? ' selected' : ''}>${esc(TIPOS_EXAMEN[t])}</option>`).join('')}</select></label>
      <label>Ciclo<input class="inp" id="mvCiclo" value="${esc(ex.ciclo)}" placeholder="2027-I" autocomplete="off"></label>
      <label id="mvParteL" hidden>Examen de control<select class="inp" id="mvParte"><option value="1">I</option><option value="2">II</option></select></label>
    </div>
    <p class="sub" id="mvAviso" style="margin-top:10px;color:#ff8a8a;"></p>
    <div class="mfoot"><button type="button" class="btn-ghost" data-x>Cancelar</button><button type="button" class="btn-main" data-ok>Mover</button></div>
  </div>`;
  document.body.appendChild(o);
  const q = s => o.querySelector(s);
  const destino = () => {
    const tipo = q('#mvTipo').value, ciclo = normalizarCiclo(q('#mvCiclo').value), parte = tipo === 'control-cpu' ? q('#mvParte').value : '';
    return { tipo, ciclo, parte, nombre: TIPOS_EXAMEN[tipo] + (parte ? (parte === '2' ? ' II ' : ' I ') : ' ') + ciclo };
  };
  const check = () => {
    const d = destino();
    q('#mvParteL').hidden = d.tipo !== 'control-cpu';
    const mismo = d.tipo === origen.tipo && d.ciclo === ex.ciclo && d.parte === (ex.parte || '');
    const malo = !/^\d{4}-(I|II|III)$/.test(d.ciclo);
    q('#mvAviso').textContent = malo ? 'El ciclo debe ser como 2027-I, 2027-II o 2027-III.' : mismo ? 'Es el mismo examen; elige otro destino.' : '';
    q('[data-ok]').disabled = malo || mismo;
  };
  ['#mvTipo', '#mvCiclo', '#mvParte'].forEach(s => q(s).addEventListener('input', check)); check();
  q('[data-x]').addEventListener('click', () => o.remove());
  q('[data-ok]').addEventListener('click', async () => {
    const d = destino(), btn = q('[data-ok]');
    btn.disabled = true; btn.innerHTML = '<span class="spin-s"></span> Moviendo…';
    try {
      let modo = 'nuevo';
      const actual = (await api('examen', { tipo: d.tipo, ciclo: d.ciclo, parte: d.parte })).preguntas || [];
      if (actual.length) {
        o.hidden = true;
        modo = await elegirModoExamen(d.nombre, actual.length, preguntas.length);
        o.hidden = false;
        if (!modo) { btn.disabled = false; btn.textContent = 'Mover'; return; }
      }
      const envio = modo === 'agregar' ? juntarPorNumero(actual, preguntas) : preguntas;
      const r = await api('publicarExamen', { tipo: d.tipo, ciclo: d.ciclo, parte: d.parte, modo: modo === 'agregar' ? 'reemplazar' : modo, preguntas: JSON.stringify(envio), imagenes: '[]' });
      if (r && r.ok === false) throw new Error(r.error || 'No se pudo publicar en ' + d.nombre);
      await api('borrarExamen', { tipo: origen.tipo, ciclo: ex.ciclo, parte: ex.parte || '', confirmar: 'BORRAR' });
      o.remove();
      toast('Listo: ' + origen.nombre + ' se movió a ' + d.nombre + '.');
      if (alTerminar) alTerminar(d);
    } catch (e) {
      btn.disabled = false; btn.textContent = 'Mover';
      q('#mvAviso').textContent = e.message;
    }
  });
}
function partesId(id) { const m = String(id).match(/^(\d{4}-(?:I|II|III))(?:-(\d))?$/) || []; return { ciclo: m[1] || id, parte: m[2] || '' }; }
