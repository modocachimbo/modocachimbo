/* =========================================================
   Panel · Planes y precios (Web) — solo admin
   Edita la página precios.html: precios de cada plan, lo que incluye,
   la preventa, «Trae 2 amigos» y la tabla de comparación. También quién
   usa la tienda de descargas (planes.tienda.modo: vip | todos | apagado; se edita en Panel → Descargas PDF).
   Se guarda en Supabase (tabla ajustes, clave 'planes'). Si nunca se
   guardó, se parte del ejemplo de assets/planes.js.
   ========================================================= */
const PL = { v: null, cambios: false, cargado: false };

(function estilosPlanes() {
  const st = document.createElement('style');
  st.textContent = `
  .pl-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  .pl-card h3 { font-size: 16px; margin: 0 0 10px; display: flex; align-items: center; gap: 8px; }
  .pl-card h3 i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
  .pl-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .pl-dos:has(> :nth-child(3)) { grid-template-columns: 1fr 1fr 1fr; } .pl-dos:has(> :nth-child(4)) { grid-template-columns: 1fr 1fr; }
  .pl-tabs { display: flex; gap: 8px; margin: 0 0 14px; flex-wrap: wrap; }
  .pl-tabs button { padding: 9px 18px; border-radius: 99px; border: 1.5px solid rgba(255,255,255,.12); background: transparent; color: inherit; font: 800 14px Nunito, sans-serif; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; }
  .pl-tabs button.on { background: #C6E000; border-color: #C6E000; color: #151A03; }
  .pl-tabs button i { font-style: normal; font-size: 12px; padding: 2px 6px; border-radius: 99px; background: #FF6FA8; color: #2a0414; }
  #plBody[data-pt="planes"] [data-pt]:not([data-pt="planes"]), #plBody[data-pt="pdf"] [data-pt]:not([data-pt="pdf"]), #plBody[data-pt="dia"] [data-pt]:not([data-pt="dia"]) { display: none !important; }
  .pl-of { padding: 6px 0; } .pl-of + .pl-of { border-top: 1px solid rgba(255,255,255,.08); padding-top: 12px; margin-top: 8px; } .pl-of .pl-dos { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); margin-top: 6px; }

  .pl-extra { padding: 10px 0; border-top: 1px solid var(--border, #2a2346); } .pl-extra:first-of-type { border-top: 0; }
  .pl-cuatro { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .pl-card .fld { margin-top: 10px; }
  .pl-card textarea.inp { width: 100%; resize: vertical; font-family: inherit; line-height: 1.45; font-size: 13px; }
  .pl-sec { margin-top: 16px; }
  .pl-sw { display: flex; align-items: center; gap: 10px; font-weight: 700; cursor: pointer; }
  .pl-sw input { width: 18px; height: 18px; flex: none; accent-color: var(--accent); }
  .pl-solo { margin-top: 10px; } .pl-solo-fila { display: grid; grid-template-columns: repeat(2, minmax(0, 200px)); gap: 10px 22px; margin: 8px 0; } .pl-solo-fila .pl-sw { white-space: nowrap; } .pl-chk { font-weight: 600; }
  .pl-fila { display: grid; grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr) minmax(0, 1fr) 34px; gap: 8px; margin-top: 8px; }
  .pl-fila6 { grid-template-columns: minmax(0, 2.2fr) repeat(3, minmax(0, 1fr)) 58px 34px; }
  .pl-fila6 .pl-beta { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; color: var(--text-faint); }
  .pl-grupo { display: flex; gap: 8px; align-items: center; margin-top: 16px; }
  .pl-grupo .inp { font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
  .pl-fila.cab { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: var(--text-faint); font-weight: 700; }
  .pl-op { font-weight: 600; font-size: 13.5px; margin-top: 6px; }
  .pl-ciclos { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 0 28px; }
  .pl-chip { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--border); border-radius: 99px; padding: 5px 11px; font-weight: 700; font-size: 13px; cursor: pointer; }
  .pl-chip input { accent-color: var(--accent); }
  .pl-chip.off { opacity: .45; cursor: default; }
  .pl-x { width: 34px; height: 34px; border-radius: 10px; border: 1px solid var(--border); background: none; color: var(--text-dim); cursor: pointer; display: grid; place-items: center; }
  .pl-x svg { width: 14px; height: 14px; }
  .pl-x:hover { color: #ff9a9a; border-color: #5a2a2a; }
  .cu-tabla { width: 100%; min-width: 560px; border-collapse: collapse; margin-top: 8px; font-size: 13.5px; }
  .cu-tabla th { text-align: left; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: var(--text-faint); padding: 6px 8px; }
  .cu-tabla td { padding: 8px; border-top: 1px solid var(--border); vertical-align: middle; }
  .cu-tabla td b { font-weight: 900; letter-spacing: .06em; }
  .cu-tabla tr.off td { opacity: .5; }
  .cu-tabla .cu-acc { display: flex; gap: 6px; justify-content: flex-end; }
  .cu-tabla small { color: var(--text-faint); display: block; }
  .cu-form { display: grid; grid-template-columns: 1.2fr .7fr 1fr .8fr; gap: 10px; margin-top: 12px; }
  .cu-planes { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .cu-vacio { color: var(--text-faint); padding: 10px 0; }
  .pz:not([hidden]) { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
  .pz-i { flex: none; width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center; background: rgba(198,224,0,.14); color: #C6E000; }
  .pz.on .pz-i { background: rgba(255,200,0,.16); color: #FFC800; }
  .pz-i svg { width: 22px; height: 22px; }
  .pz-t { flex: 1; min-width: 0; } .pz-t b { display: block; font-size: 16px; } .pz-t span { display: block; margin-top: 2px; font-size: 13.5px; line-height: 1.45; color: var(--text-dim); }
  .pz button { flex: none; white-space: nowrap; }
  .gv .pz-i { background: rgba(37,211,102,.16); color: #25D366; } .gv .pz-t a { color: inherit; font-weight: 800; overflow-wrap: anywhere; }
  .gv-bt { display: flex; gap: 8px; flex: none; }
  .gv-f label { display: block; font-weight: 800; font-size: 13.5px; margin-bottom: 6px; } .gv-f .inp { width: 100%; box-sizing: border-box; }
  .gv-f .gv-ch { display: flex; gap: 10px; align-items: flex-start; margin: 0; cursor: pointer; line-height: 1.4; } .gv-ch input { flex: none; width: 18px; height: 18px; margin: 1px 0 0; accent-color: #16A82B; }
  .sp-n { display: flex; align-items: center; gap: 8px; } .sp-n span { flex: none; font-weight: 800; color: var(--text-dim); } .sp-n .inp { flex: 1; min-width: 0; }
  .gv-f .gv-mal { color: var(--red, #ff8a8a); font-weight: 800; font-size: 13.5px; } .gv-mal:empty { display: none; }
  @media (max-width: 600px) { .pz { flex-wrap: wrap; } .pz-t { flex: 1 1 0; } .pz button { width: 100%; justify-content: center; } }
  @media (max-width: 600px) { .gv-bt { width: 100%; } .pz .gv-bt button { flex: 1; width: auto; } }
  @media (max-width: 700px) { .cu-form { grid-template-columns: 1fr 1fr; } .cu-tabla .hide-m { display: none; } }
  @media (max-width: 1000px) { .pl-grid { grid-template-columns: 1fr; } .pl-cuatro { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 600px) { .pl-fila6 { grid-template-columns: 1fr 1fr 1fr; } .pl-fila { grid-template-columns: 1fr 1fr 34px; } .pl-fila > :first-child { grid-column: 1 / -1; } .pl-fila.cab { display: none; } }`;
  document.head.appendChild(st);
})();

const PL_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const PL_COLOR = { gratis: '#A99FC8', area: '#1CB0F6', total: '#C6E000' };

function plEstado(t) { $('plEstado').textContent = t || ''; }
function plCambio() { PL.cambios = true; $('plGuardar').disabled = false; plEstado('Cambios sin guardar'); }

async function cargarPlanes(forzar) {
  if (PL.cargado && !forzar) return;
  PZ.d = null; PZ.oculto = false; SP.num = null;
  const body = $('plBody');
  body.innerHTML = '<div class="loader">Cargando…</div>';
  $('plGuardar').disabled = true;
  let cliente;
  try { cliente = await MCAuth.listo; }
  catch (e) { body.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  if (!MCAuth.usuario()) {
    body.innerHTML = `<div class="state-msg al-login">Para editar los planes entra con tu cuenta de Google de administrador.
      <button class="btn-main" type="button" id="plEntrar">Entrar con Google</button></div>`;
    $('plEntrar').addEventListener('click', () => MCAuth.entrarGoogle());
    return;
  }
  const r = await cliente.from('ajustes').select('valor').eq('clave', 'planes').maybeSingle();
  if (r.error) { body.innerHTML = '<div class="state-msg error">No se pudieron leer los planes. Intenta de nuevo.</div>'; return; }
  const guardado = r.data && r.data.valor;
  PL.v = MCPlanes.mezclar(guardado);
  PL.cargado = true; PL.cambios = false;
  plEstado(guardado ? '' : 'Mostrando el ejemplo (aún no guardado). Cámbialo y toca Guardar.');
  renderPlanes();
}

// Sí / No / texto  ⇄  true / false / texto
function plCelda(v) { return v === true ? 'Sí' : v === false ? 'No' : String(v == null ? '' : v); }
function plValor(t) { if (typeof t === 'boolean') return t; t = String(t || '').trim(); return /^s[ií]$/i.test(t) ? true : /^no$/i.test(t) ? false : t; }
function plLineas(t) { return String(t || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 12); }

// Ciclos que existen en Libros, Seminarios y Banqueo de todos los cursos (de sus manifest.json)
const PL_CURSOS = ['algebra', 'aritmetica', 'estadistica', 'geometria', 'trigonometria', 'anatomia', 'biologia', 'fisica', 'quimica', 'lenguaje', 'literatura', 'raz-verbal', 'ciudadania', 'economia', 'filosofia', 'geografia', 'historia-peru', 'historia-universal', 'psicologia'];
let plCiclos = null;
function plOrden(id) { const x = String(id).match(/^(\d{4})-(III|II|I)$/); return x ? +x[1] * 10 + { I: 1, II: 2, III: 3 }[x[2]] : 0; }
async function plCargarCiclos() {
  if (plCiclos) return plCiclos;
  const ids = new Set();
  await Promise.all(PL_CURSOS.flatMap(c => ['libros', 'seminarios', 'banqueo'].map(t =>
    fetch(`../${c}/${t}/data/manifest.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(m => (m || []).forEach(x => x && x.id && ids.add(x.id))).catch(() => {}))));
  plCiclos = [...ids].filter(plOrden).sort((a, b) => plOrden(b) - plOrden(a));
  return plCiclos;
}
function plChips(marcados, apagado) {
  const todos = [...new Set([...(plCiclos || []), ...(marcados || [])])].sort((a, b) => plOrden(b) - plOrden(a));
  if (!todos.length) return '<span class="hint">Buscando ciclos…</span>';
  return todos.map(id => `<label class="pl-chip${apagado ? ' off' : ''}"><input type="checkbox" value="${esc(id)}" ${(marcados || []).includes(id) ? 'checked' : ''} ${apagado ? 'disabled' : ''}> ${esc(id)}</label>`).join('');
}

// Ofertas (supabase/185): una fila por oferta · % vigente para la pestaña
function plOfFila(k, t, d) {
  const v = PL.v, o = k === 'descuento' ? (v.descuento || {}) : ((v.ofertas || {})[k] || {}), at = k === 'descuento' ? 'data-g="descuento"' : `data-o="${k}"`;
  return `<div class="pl-of">
    <label class="pl-sw"><input type="checkbox" ${at} data-k="activa" ${o.activa ? 'checked' : ''}> <b>${t}</b> <span class="hint">${d}</span></label>
    <div class="pl-dos">
      ${k === 'doble' ? '' : `<div><label class="fld">Descuento (%)</label><input class="inp" type="number" min="1" max="90" step="0.01" ${at} data-k="pct" value="${o.pct || 10}"></div>`}
      <div><label class="fld">Texto</label><input class="inp" maxlength="50" ${at} data-k="texto" value="${esc(o.texto || '')}"></div>
      <div><label class="fld">Hasta <span class="hint">vacío = sin fecha</span></label><input class="inp" type="date" ${at} data-k="hasta" value="${esc(o.hasta || '')}"></div>
    </div>${k === 'planes' ? plOfSolo(Object.assign({ _semana: !!o.semana }, o.solo || {})) : ''}</div>`;
}
// Oferta en Planes solo para algunos planes / duraciones (nada marcado = todos)
function plOfSolo(s) {
  const ck = (g, val, txt) => `<label class="pl-sw pl-chk"><input type="checkbox" data-os="${g}" value="${val}" ${(s[g] || []).includes(val) ? 'checked' : ''}> ${txt}</label>`;
  return `<div class="pl-solo"><label class="fld">Solo para <span class="hint">nada marcado = todos</span></label>
    <div class="pl-solo-fila">${ck('planes', 'area', 'Amatista')}${ck('planes', 'total', 'Leyenda')}</div>
    <div class="pl-solo-fila">${ck('periodos', 'semanal', '1 semana')}${ck('periodos', 'quince', '2 semanas')}${ck('periodos', 'mes', 'Mensual')}${ck('periodos', 'ciclo', '3 meses')}</div>
    <label class="pl-sw pl-chk" style="margin-top:14px"><input type="checkbox" data-o="planes" data-k="semana" ${s._semana ? 'checked' : ''}> <b>2 semanas → solo 1 semana</b></label>
    <p class="hint" style="margin:4px 0 0 28px">Sale «2 semanas» tachado y dura 7 días.</p></div>`;
}
function plOfPct(tab) {
  const v = PL.v, of = v.ofertas || {}, on = o => o && o.activa && +o.pct > 0 ? +o.pct : 0;
  const k = tab === 'planes' ? 'planes' : tab === 'pdf' ? 'pdf' : 'diamantes';
  return Math.max(on(v.descuento), on(of[k]));
}
function renderPlanes(errores) {
  const v = PL.v, P = v.preventa, A = v.amigos, C = v.comparar, D = v.detalle;
  const body = $('plBody');
  PL.tab = PL.tab || 'planes'; body.setAttribute('data-pt', PL.tab);
  body.innerHTML = `
    ${errores && errores.length ? `<div class="perr pf-errs">${errores.map(esc).join('<br>')}</div>` : ''}
    <div class="pcard pz" id="pzCaja"></div>
    <div class="pcard pz gv" id="gvCaja"></div>
    <div class="pcard pz gv" id="spCaja"></div>
    <div class="pl-tabs" role="tablist">${[['planes', 'Planes'], ['pdf', 'Descargas PDF'], ['dia', 'Diamantes']].map(([k, n]) => `<button type="button" data-ptab="${k}" class="${PL.tab === k ? 'on' : ''}">${n}${plOfPct(k) ? `<i>-${plOfPct(k)}%</i>` : ''}</button>`).join('')}</div>
    <div class="pcard pl-card pl-sec">${plOfFila('descuento', 'Oferta general', 'en las 3 pestañas: planes, PDF y recargas de diamantes')}</div>
    <div class="pl-grid" data-pt="planes">${v.planes.map((p, i) => `
      <div class="pcard pl-card">
        <h3><i style="background:${PL_COLOR[p.id] || '#888'}"></i>${p.id === 'gratis' ? 'Plan gratis' : p.id === 'area' ? 'Plan de un área' : 'Plan completo'}</h3>
        <label class="fld">Nombre</label><input class="inp" maxlength="30" data-p="${i}" data-k="nombre" value="${esc(p.nombre)}">
        <label class="fld">Frase corta</label><input class="inp" maxlength="90" data-p="${i}" data-k="sub" value="${esc(p.sub)}">
        ${p.id === 'gratis' ? '' : `<div class="pl-dos">
          <div><label class="fld">1 semana (S/)</label><input class="inp" type="number" min="0" step="0.10" data-p="${i}" data-k="semanal" value="${p.semanal || ''}"></div>
          <div><label class="fld">2 semanas (S/)</label><input class="inp" type="number" min="0" step="0.10" data-p="${i}" data-k="quince" value="${p.quince || ''}"></div>
          <div><label class="fld">Mensual (S/)</label><input class="inp" type="number" min="0" step="0.10" data-p="${i}" data-k="mes" value="${p.mes}"></div>
          <div><label class="fld">3 meses (S/)</label><input class="inp" type="number" min="0" step="0.10" data-p="${i}" data-k="ciclo" value="${p.ciclo}"></div>
        </div>
        <label class="fld">Vidas ilimitadas de regalo <span class="hint">semanas · 0 = sin regalo</span></label>
        <input class="inp" type="number" min="0" max="52" step="1" data-p="${i}" data-k="vidas" value="${+p.vidas || 0}">`}
        <label class="fld">Incluye <span class="hint">una cosa por línea</span></label>
        <textarea class="inp" rows="5" data-p="${i}" data-k="si">${esc((p.si || []).join('\n'))}</textarea>
        <label class="fld">No incluye <span class="hint">sale tachado</span></label>
        <textarea class="inp" rows="3" data-p="${i}" data-k="no">${esc((p.no || []).join('\n'))}</textarea>
      </div>`).join('')}
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <h3>Ciclos: qué se cobra y qué se descarga</h3>
      <p class="hint" style="margin:0 0 4px">Para Libros, Seminarios y Banqueo. Lo que no se cobra se practica gratis. Repaso, Fijas y Simulacro siempre piden código.</p>
      <div class="pl-dos" style="gap:18px">
        <div>
          <label class="fld">Se cobran (piden código)</label>
          <label class="pl-sw pl-op"><input type="radio" name="plCobMod" value="auto" ${v.ciclos.modo !== 'lista' ? 'checked' : ''}> Automático: solo el ciclo más nuevo de cada curso (con temas)</label>
          <label class="pl-sw pl-op"><input type="radio" name="plCobMod" value="lista" ${v.ciclos.modo === 'lista' ? 'checked' : ''}> Solo los que marco:</label>
          <div class="pl-ciclos" id="plCob">${plChips(v.ciclos.cobrados, v.ciclos.modo !== 'lista')}</div>
        </div>
        <div>
          <label class="fld">Se descargan en PDF</label>
          <label class="pl-sw pl-op"><input type="radio" name="plDesMod" value="auto" ${v.ciclos.descarga.modo !== 'lista' ? 'checked' : ''}> Automático: los mismos que se cobran</label>
          <label class="pl-sw pl-op"><input type="radio" name="plDesMod" value="lista" ${v.ciclos.descarga.modo === 'lista' ? 'checked' : ''}> Solo los que marco:</label>
          <div class="pl-ciclos" id="plDes">${plChips(v.ciclos.descarga.lista, v.ciclos.descarga.modo !== 'lista')}</div>
        </div>
      </div>
      <p class="hint" style="margin:10px 0 0">Los exámenes pasados no cambian con esto.</p>
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <h3>Cómo se venden Amatista y Leyenda</h3>
      <p class="hint" style="margin:0 0 6px">Lo normal: 1 semana, 2 semanas y Mensual. «1 semana» es para quien paga poco a poco: debajo del precio sale cuánto paga al día. Marca «Por 3 meses» solo cuando quieras ofrecerlo (rara vez). Si marcas solo uno, el botón se esconde.</p>
      <label class="pl-sw"><input type="checkbox" data-g="periodos" data-k="semanal" ${v.periodos.semanal !== false ? 'checked' : ''}> 1 semana (7 días)</label>
      <label class="pl-sw" style="margin-left:26px"><input type="checkbox" data-g="periodos" data-k="dia" ${v.periodos.dia !== false ? 'checked' : ''}> Mostrar cuánto pagan al día <span class="hint">«Pagas solo S/ X al día» debajo del precio de 1 semana</span></label>
      <label class="pl-sw"><input type="checkbox" data-g="periodos" data-k="quince" ${v.periodos.quince !== false ? 'checked' : ''}> 2 semanas (14 días)</label>
      <label class="pl-sw"><input type="checkbox" data-g="periodos" data-k="mes" ${v.periodos.mes !== false ? 'checked' : ''}> Mensual (1 mes)</label>
      <label class="pl-sw"><input type="checkbox" data-g="periodos" data-k="ciclo" ${v.periodos.ciclo === true ? 'checked' : ''}> Por 3 meses</label>
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <label class="pl-sw"><input type="checkbox" data-g="preventa" data-k="activa" ${P.activa ? 'checked' : ''}> Preventa: descuento en Amatista y Leyenda (mensual o 3 meses)</label>
      <div class="pl-cuatro">
        <div><label class="fld">Descuento (%)</label><input class="inp" type="number" min="1" max="90" step="0.01" data-g="preventa" data-k="pct" value="${P.pct == null ? 20 : P.pct}"></div>
        <div><label class="fld">Ciclo</label><input class="inp" maxlength="12" data-g="preventa" data-k="ciclo" value="${esc(P.ciclo)}"></div>
        <div><label class="fld">Hasta <span class="hint">ej. 30/11</span></label><input class="inp" maxlength="20" data-g="preventa" data-k="hasta" value="${esc(P.hasta)}"></div>
        <div><label class="fld">Primeros <span class="hint">alumnos · 0 = sin tope</span></label><input class="inp" type="number" min="0" data-g="preventa" data-k="cupos" value="${+P.cupos || 0}"></div>
      </div>
    </div>

    <div class="pcard pl-card pl-sec" data-pt="pdf">
      <h3>Extras que se compran aparte <span class="hint">Tienda → Accesos, solo en la web</span></h3>
      ${(v.extras || []).map((x, i) => `<div class="pl-extra">
        <label class="pl-sw"><input type="checkbox" data-x="${i}" data-k="activa" ${x.activa !== false ? 'checked' : ''}> A la venta</label>
        <div><label class="fld">Nombre</label><input class="inp" maxlength="30" data-x="${i}" data-k="nombre" value="${esc(x.nombre)}"></div>
        <label class="fld">Paquetes de 30 días <span class="hint">PDF al día · precio · etiqueta (opcional)</span></label>
        ${(x.paquetes || []).map((q, j) => `<div class="pl-cuatro">
          <div><input class="inp" type="number" min="1" max="500" step="1" data-pq="${i}:${j}" data-k="n" value="${q.n}" aria-label="PDF al día"></div>
          <div><input class="inp" type="number" min="0" step="0.10" data-pq="${i}:${j}" data-k="precio" value="${q.precio}" aria-label="Precio S/"></div>
          <div style="grid-column:span 2"><input class="inp" maxlength="24" data-pq="${i}:${j}" data-k="tag" value="${esc(q.tag || '')}" placeholder="Ej.: El más elegido"></div>
        </div>`).join('')}
        <label class="fld">Frase corta</label><input class="inp" maxlength="90" data-x="${i}" data-k="sub" value="${esc(x.sub)}">
      </div>`).join('')}
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">${plOfFila('planes', 'Oferta en Planes', 'Amatista y Leyenda · si hay General, vale la mayor')}</div>
    <div class="pcard pl-card pl-sec" data-pt="pdf">${plOfFila('pdf', 'Oferta en Descargas PDF', 'los paquetes de PDF · si hay General, vale la mayor')}</div>
    <div class="pcard pl-card pl-sec" data-pt="dia">
      <h3>Recargas de diamantes <span class="hint">paquetes: 50 · 110 · 300 · 650 · 1 050 · 2 000 por S/ 1 · 2 · 5 · 10 · 15 · 25</span></h3>
      ${plOfFila('diamantes', 'Oferta en Diamantes', 'baja el precio en S/ de las recargas · si hay General, vale la mayor')}
      ${plOfFila('doble', 'Recarga doble', 'la PRIMERA recarga de cada alumno da el doble de diamantes')}
    </div>
    <div class="pcard pl-card pl-sec" data-pt="planes" id="cuCaja"></div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <label class="pl-sw"><input type="checkbox" data-g="amigos" data-k="activa" ${A.activa ? 'checked' : ''}> Mostrar «Trae amigos»</label>
      <label class="fld">Título</label><input class="inp" maxlength="60" data-g="amigos" data-k="titulo" value="${esc(A.titulo)}">
      <label class="fld">Texto</label><input class="inp" maxlength="160" data-g="amigos" data-k="texto" value="${esc(A.texto)}">
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <label class="pl-sw"><input type="checkbox" data-g="detalle" data-k="activa" ${D.activa ? 'checked' : ''}> Mostrar la tabla «Qué incluye cada plan»</label>
      <label class="fld">Título</label><input class="inp" maxlength="70" data-g="detalle" data-k="titulo" value="${esc(D.titulo)}">
      <label class="fld">Frase debajo del título</label><input class="inp" maxlength="160" data-g="detalle" data-k="sub" value="${esc(D.sub)}">
      <label class="fld" style="margin-top:14px">Filas <span class="hint">en cada plan escribe Sí, No o un texto corto (ej. «Su área») · marca Beta si quieres la etiqueta</span></label>
      ${(D.grupos || []).map((g, gi) => `<div class="pl-grupo">
          <input class="inp" maxlength="30" data-dg="${gi}" value="${esc(g.nombre)}" placeholder="Nombre del grupo">
          <button class="pl-x" type="button" data-dgq="${gi}" title="Quitar grupo" aria-label="Quitar grupo">${PL_X}</button></div>
        <div class="pl-fila pl-fila6 cab"><span>Qué incluye</span><span>Bronce</span><span>Amatista</span><span>Leyenda</span><span>Beta</span><span></span></div>
        ${(g.filas || []).map((f, i) => `<div class="pl-fila pl-fila6">
          <input class="inp" maxlength="70" data-dr="${gi}:${i}" data-c="0" value="${esc(f[0])}">
          ${[1, 2, 3].map(c => `<input class="inp" maxlength="24" data-dr="${gi}:${i}" data-c="${c}" value="${esc(plCelda(f[c]))}">`).join('')}
          <label class="pl-beta"><input type="checkbox" data-dr="${gi}:${i}" data-c="4" ${f[4] === 'beta' ? 'checked' : ''}> Beta</label>
          <button class="pl-x" type="button" data-drq="${gi}:${i}" title="Quitar fila" aria-label="Quitar fila">${PL_X}</button></div>`).join('')}
        <button class="btn-ghost" type="button" data-dradd="${gi}" style="margin-top:8px">+ Fila en ${esc(g.nombre || 'este grupo')}</button>`).join('')}
      <div><button class="btn-ghost" type="button" id="plDetGrupo" style="margin-top:14px">+ Agregar grupo</button></div>
    </div>

    <div class="pcard pl-card pl-sec" data-pt="planes">
      <label class="pl-sw"><input type="checkbox" data-g="comparar" data-k="activa" ${C.activa ? 'checked' : ''}> Mostrar la tabla de comparación</label>
      <div class="pl-dos">
        <div><label class="fld">Título</label><input class="inp" maxlength="70" data-g="comparar" data-k="titulo" value="${esc(C.titulo)}"></div>
        <div><label class="fld">Nombre de la otra columna</label><input class="inp" maxlength="30" data-g="comparar" data-k="otro" value="${esc(C.otro)}"></div>
      </div>
      <label class="fld">Frase debajo del título</label><input class="inp" maxlength="140" data-g="comparar" data-k="sub" value="${esc(C.sub)}">
      <label class="fld" style="margin-top:14px">Filas <span class="hint">escribe Sí, No o un texto corto</span></label>
      <div class="pl-fila cab"><span>Qué se compara</span><span>Modo Cachimbo</span><span>${esc(C.otro)}</span><span></span></div>
      ${(C.tabla || []).map((f, i) => `<div class="pl-fila">
        <input class="inp" maxlength="70" data-f="${i}" data-c="0" value="${esc(f[0])}">
        <input class="inp" maxlength="30" data-f="${i}" data-c="1" value="${esc(plCelda(f[1]))}">
        <input class="inp" maxlength="30" data-f="${i}" data-c="2" value="${esc(plCelda(f[2]))}">
        <button class="pl-x" type="button" data-quitar="${i}" title="Quitar fila" aria-label="Quitar fila">${PL_X}</button></div>`).join('')}
      <button class="btn-ghost" type="button" id="plFila" style="margin-top:10px">+ Agregar fila</button>
      <label class="fld" style="margin-top:14px">Nota pequeña al pie</label>
      <textarea class="inp" rows="2" maxlength="260" data-g="comparar" data-k="nota">${esc(C.nota)}</textarea>
    </div>`;

  body.querySelectorAll('[data-p]').forEach(el => el.addEventListener('input', () => {
    const p = v.planes[+el.dataset.p], k = el.dataset.k;
    p[k] = (k === 'si' || k === 'no') ? el.value.split('\n') : (k === 'semanal' || k === 'quince' || k === 'mes' || k === 'ciclo') ? el.value : el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-x]').forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
    v.extras[+el.dataset.x][el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-pq]').forEach(el => el.addEventListener('input', () => {
    const [i, j] = el.dataset.pq.split(':').map(Number);
    v.extras[i].paquetes[j][el.dataset.k] = el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-ptab]').forEach(b => b.addEventListener('click', () => {
    PL.tab = b.dataset.ptab; body.setAttribute('data-pt', PL.tab);
    body.querySelectorAll('[data-ptab]').forEach(x => x.classList.toggle('on', x === b));
  }));
  body.querySelectorAll('[data-o]').forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
    v.ofertas = v.ofertas || {}; v.ofertas[el.dataset.o] = v.ofertas[el.dataset.o] || {};
    v.ofertas[el.dataset.o][el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-os]').forEach(el => el.addEventListener('change', () => {
    v.ofertas = v.ofertas || {}; const o = v.ofertas.planes = v.ofertas.planes || {}, g = el.dataset.os;
    o.solo = o.solo || {}; o.solo[g] = [...body.querySelectorAll(`[data-os="${g}"]:checked`)].map(x => x.value);
    plCambio();
  }));
  body.querySelectorAll('[data-g]').forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
    v[el.dataset.g][el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-f]').forEach(el => el.addEventListener('input', () => {
    C.tabla[+el.dataset.f][+el.dataset.c] = el.value; plCambio();
  }));
  body.querySelectorAll('[data-quitar]').forEach(b => b.addEventListener('click', () => {
    C.tabla.splice(+b.dataset.quitar, 1); plCambio(); renderPlanes();
  }));
  // Tabla «Qué incluye cada plan»
  body.querySelectorAll('[data-dg]').forEach(el => el.addEventListener('input', () => { D.grupos[+el.dataset.dg].nombre = el.value; plCambio(); }));
  body.querySelectorAll('[data-dr]').forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
    const [gi, i] = el.dataset.dr.split(':').map(Number), f = D.grupos[gi].filas[i];
    if (el.type === 'checkbox') { if (el.checked) f[4] = 'beta'; else f.length = 4; } else f[+el.dataset.c] = el.value;
    plCambio();
  }));
  body.querySelectorAll('[data-drq]').forEach(b => b.addEventListener('click', () => { const [gi, i] = b.dataset.drq.split(':').map(Number); D.grupos[gi].filas.splice(i, 1); plCambio(); renderPlanes(); }));
  body.querySelectorAll('[data-dgq]').forEach(b => b.addEventListener('click', () => {
    const g = D.grupos[+b.dataset.dgq];
    if ((g.filas || []).length && !confirm('¿Quitar el grupo «' + (g.nombre || '') + '» con sus filas?')) return;
    D.grupos.splice(+b.dataset.dgq, 1); plCambio(); renderPlanes();
  }));
  body.querySelectorAll('[data-dradd]').forEach(b => b.addEventListener('click', () => {
    const g = D.grupos[+b.dataset.dradd]; g.filas = g.filas || []; g.filas.push(['', 'Sí', 'Sí', 'Sí']); plCambio(); renderPlanes();
    const t = body.querySelector(`[data-dr="${b.dataset.dradd}:${g.filas.length - 1}"][data-c="0"]`); if (t) t.focus();
  }));
  $('plDetGrupo').addEventListener('click', () => { D.grupos = D.grupos || []; D.grupos.push({ nombre: 'Nuevo grupo', filas: [['', 'Sí', 'Sí', 'Sí']] }); plCambio(); renderPlanes(); });
  const C2 = v.ciclos;
  body.querySelectorAll('input[name="plCobMod"]').forEach(r => r.addEventListener('change', () => { C2.modo = r.value; if (r.value === 'lista' && !C2.cobrados.length && plCiclos && plCiclos[0]) C2.cobrados = [plCiclos[0]]; plCambio(); renderPlanes(); }));
  body.querySelectorAll('input[name="plDesMod"]').forEach(r => r.addEventListener('change', () => { C2.descarga.modo = r.value; if (r.value === 'lista' && !C2.descarga.lista.length) C2.descarga.lista = C2.cobrados.slice(); plCambio(); renderPlanes(); }));
  body.querySelectorAll('#plCob input').forEach(x => x.addEventListener('change', () => { C2.cobrados = [...body.querySelectorAll('#plCob input:checked')].map(i => i.value); plCambio(); }));
  body.querySelectorAll('#plDes input').forEach(x => x.addEventListener('change', () => { C2.descarga.lista = [...body.querySelectorAll('#plDes input:checked')].map(i => i.value); plCambio(); }));
  if (!plCiclos) plCargarCiclos().then(() => { { $('plCob').innerHTML = plChips(C2.cobrados, C2.modo !== 'lista'); $('plDes').innerHTML = plChips(C2.descarga.lista, C2.descarga.modo !== 'lista'); renderPlanesCiclosEventos(); } });
  renderCupones(); renderPausa(); renderGrupoVip(); renderSoporte();
  $('plFila').addEventListener('click', () => {
    C.tabla.push(['', 'Sí', 'No']); plCambio(); renderPlanes();
    const t = body.querySelector(`[data-f="${C.tabla.length - 1}"][data-c="0"]`); if (t) t.focus();
  });
}

function renderPlanesCiclosEventos() {
  const body = $('plBody'), C2 = PL.v.ciclos;
  body.querySelectorAll('#plCob input').forEach(x => x.addEventListener('change', () => { C2.cobrados = [...body.querySelectorAll('#plCob input:checked')].map(i => i.value); plCambio(); }));
  body.querySelectorAll('#plDes input').forEach(x => x.addEventListener('change', () => { C2.descarga.lista = [...body.querySelectorAll('#plDes input:checked')].map(i => i.value); plCambio(); }));
}

async function guardarPlanes() {
  if (!PL.v) return;
  const v = PL.v, err = [];
  const num = x => Math.round((parseFloat(String(x).replace(',', '.')) || 0) * 100) / 100;
  v.periodos = { semanal: v.periodos.semanal !== false, quince: v.periodos.quince !== false, mes: v.periodos.mes !== false, ciclo: v.periodos.ciclo === true, dia: v.periodos.dia !== false };
  v.planes.forEach(p => {
    p.nombre = String(p.nombre || '').trim(); p.sub = String(p.sub || '').trim();
    p.semanal = p.id === 'gratis' ? 0 : num(p.semanal); p.quince = p.id === 'gratis' ? 0 : num(p.quince); p.mes = p.id === 'gratis' ? 0 : num(p.mes); p.ciclo = p.id === 'gratis' ? 0 : num(p.ciclo);
    if (p.id === 'gratis') delete p.vidas; else p.vidas = Math.max(0, Math.min(52, parseInt(p.vidas, 10) || 0));
    p.si = plLineas(Array.isArray(p.si) ? p.si.join('\n') : p.si); p.no = plLineas(Array.isArray(p.no) ? p.no.join('\n') : p.no);
    if (!p.nombre) err.push('Falta el nombre de un plan.');
    if (p.id !== 'gratis' && ((v.periodos.semanal && !p.semanal) || (v.periodos.quince && !p.quince) || (v.periodos.mes && !p.mes) || (v.periodos.ciclo && !p.ciclo))) err.push(`${p.nombre || 'Un plan'}: pon el precio de cada forma de venta marcada.`);
  });
  (v.extras || []).forEach(x => {
    x.nombre = String(x.nombre || '').trim(); x.sub = String(x.sub || '').trim(); x.activa = x.activa !== false;
    delete x.semanal; delete x.quince; delete x.mes; delete x.ciclo;
    x.paquetes = (x.paquetes || []).map(q => ({ n: parseInt(q.n, 10) || 0, precio: num(q.precio), tag: String(q.tag || '').trim() }));
    if (x.activa && x.paquetes.some(q => q.n < 1 || q.n > 500 || !q.precio)) err.push(`${x.nombre || 'Descargas PDF'}: cada paquete necesita PDF al día (1 a 500) y precio.`);
  });
  v.descuento.hasta = /^\d{4}-\d{2}-\d{2}$/.test(v.descuento.hasta || '') ? v.descuento.hasta : '';
  Object.keys(v.ofertas || {}).forEach(k => {
    const o = v.ofertas[k]; o.activa = !!o.activa; o.texto = String(o.texto || '').trim();
    o.hasta = /^\d{4}-\d{2}-\d{2}$/.test(o.hasta || '') ? o.hasta : '';
    if (k === 'planes') { o.semana = !!o.semana; const so = o.solo || {}; o.solo = { planes: (so.planes || []).filter(x => ['area', 'total'].includes(x)), periodos: (so.periodos || []).filter(x => ['semanal', 'quince', 'mes', 'ciclo'].includes(x)) }; }
    if (k === 'doble') delete o.pct; else o.pct = Math.max(1, Math.min(90, Math.round((parseFloat(String(o.pct).replace(',', '.')) || 10) * 100) / 100));
  });
  v.descuento.pct = Math.max(1, Math.min(90, Math.round((parseFloat(String(v.descuento.pct).replace(',', '.')) || 10) * 100) / 100)); v.descuento.texto = String(v.descuento.texto || '').trim();
  v.preventa.pct = Math.round((parseFloat(String(v.preventa.pct).replace(',', '.')) || 0) * 100) / 100; delete v.preventa.precio; v.preventa.cupos = Math.max(0, parseInt(v.preventa.cupos, 10) || 0);
  if (v.preventa.activa && (v.preventa.pct < 1 || v.preventa.pct > 90)) err.push('Preventa: pon el descuento (1 a 90 %).');
  if (!v.periodos.semanal && !v.periodos.quince && !v.periodos.mes && !v.periodos.ciclo) err.push('Marca al menos una forma de venta: 1 semana, 2 semanas, Mensual o Por 3 meses.');
  if (v.ciclos.modo === 'lista' && !v.ciclos.cobrados.length) err.push('Ciclos: marca al menos un ciclo que se cobra, o elige Automático.');
  v.detalle.titulo = String(v.detalle.titulo || '').trim(); v.detalle.sub = String(v.detalle.sub || '').trim();
  v.detalle.grupos = (v.detalle.grupos || []).map(g => ({ nombre: String(g.nombre || '').trim(),
    filas: (g.filas || []).filter(f => String(f[0] || '').trim()).map(f => { const r = [String(f[0]).trim(), plValor(f[1]), plValor(f[2]), plValor(f[3])]; if (f[4] === 'beta') r.push('beta'); return r; }).slice(0, 30) }))
    .filter(g => g.nombre || g.filas.length).slice(0, 8);
  v.comparar.tabla = (v.comparar.tabla || []).filter(f => String(f[0] || '').trim()).map(f => [String(f[0]).trim(), plValor(f[1]), plValor(f[2])]).slice(0, 20);
  if (err.length) { renderPlanes(err); window.scrollTo(0, 0); toast('Revisa lo marcado en rojo', true); return; }
  const btn = $('plGuardar'); btn.disabled = true; plEstado('Guardando…');
  // La tienda de Descargas se maneja en Panel → Descargas PDF: se guarda la que está ahora en Supabase
  try { const g = await (await MCAuth.listo).from('ajustes').select('valor').eq('clave', 'planes').maybeSingle(); if (g.data && g.data.valor && g.data.valor.tienda) v.tienda = g.data.valor.tienda; } catch (e) { /* nada */ }
  const r = await (await MCAuth.listo).rpc('guardar_ajuste', { p_clave: 'planes', p_valor: v });
  if (r.error) {
    btn.disabled = false; plEstado('');
    toast(/no autorizado/i.test(r.error.message || '') ? 'Tu correo no es administrador' : (r.error.message || 'No se pudo guardar'), true);
    return;
  }
  try { localStorage.removeItem('mc_planes'); } catch (e) { /* nada */ }
  PL.cambios = false;
  plEstado('Publicado. Ábrelo con «Ver la página».');
  renderPlanes();
  toast('Planes guardados');
}

// ---------- Pausar / iniciar los días de los planes de todos (supabase/217-planes-pausa.sql) ----------
// Se aplica al toque (con confirmación), no con «Guardar» de arriba.
const PZ = { d: null, error: '' };
const PZ_PAUSA = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
const PZ_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.4-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z"/></svg>';
const pzN = (n, uno, mas) => (+n).toLocaleString('es-PE') + ' ' + (+n === 1 ? uno : mas);
const pzError = e => /planes_pausa|schema cache|does not exist/i.test(e.message || '') ? 'Falta correr supabase/217-planes-pausa.sql en Supabase.' : /no autorizado/i.test(e.message || '') ? 'Solo el administrador puede pausar los planes.' : 'No se pudo: ' + (e.message || 'revisa tu internet');
async function pzRpc(fn, args) { const r = await (await MCAuth.listo).rpc(fn, args); if (r.error) throw r.error; return r.data; }
async function cargarPausa() {
  try { PZ.d = await pzRpc('planes_pausa_ver'); PZ.error = ''; } catch (e) { PZ.d = {}; PZ.error = pzError(e); PZ.oculto = /no autorizado/i.test(e.message || ''); }
  renderPausa();
}
function renderPausa() {
  const caja = $('pzCaja'); if (!caja) return;
  const d = PZ.d;
  if (!d) { caja.innerHTML = '<div class="loader">Cargando…</div>'; cargarPausa(); return; }
  caja.classList.toggle('on', !!d.activa); caja.hidden = !!PZ.oculto;   // un ayudante con permiso de Planes no la ve
  if (PZ.oculto) return;
  if (PZ.error) {
    caja.innerHTML = `<div class="pz-t"><b>Días de los planes</b><span>${esc(PZ.error)}</span></div><button class="btn-ghost" type="button" id="pzBtn">Reintentar</button>`;
    $('pzBtn').addEventListener('click', () => { PZ.d = null; renderPausa(); });
    return;
  }
  const f = cuFecha(d.desde);
  caja.innerHTML = d.activa
    ? `<span class="pz-i">${PZ_PAUSA}</span><div class="pz-t"><b>Días en pausa desde el ${f}</b><span>${d.alumnos ? pzN(d.alumnos, 'alumno tiene', 'alumnos tienen') + ' Amatista o Leyenda guardado y cerrado hasta que inicies.' : 'Quien compre Amatista o Leyenda lo guarda hasta que inicies.'}</span></div>
      <button class="btn-main" type="button" id="pzBtn">Iniciar conteo</button>`
    : `<span class="pz-i">${PZ_PLAY}</span><div class="pz-t"><b>Los días de los planes están corriendo</b><span>${d.alumnos ? pzN(d.alumnos, 'alumno', 'alumnos') + ' con Amatista o Leyenda.' : 'Nadie tiene Amatista o Leyenda ahora.'}</span></div>
      <button class="btn-ghost" type="button" id="pzBtn">Pausar días de todos</button>`;
  $('pzBtn').addEventListener('click', () => pzConfirmar(!d.activa));
}
function pzConfirmar(pausar) {
  const o = document.createElement('div'); o.className = 'yp-reg';
  o.innerHTML = `<form class="yp-reg-in" role="dialog" aria-modal="true" aria-label="${pausar ? 'Pausar días de todos' : 'Iniciar conteo'}">
    <h3>${pausar ? '¿Pausar los días de todos?' : '¿Iniciar el conteo?'}</h3>
    <ul class="yp-bt-l queda">${(pausar
      ? ['Amatista y Leyenda se cierran para todos y no gastan días', 'Lo que abras para todos en Accesos sigue abierto', 'Quien compre en la pausa guarda sus días completos', 'Descargas PDF y vidas ilimitadas siguen corriendo']
      : ['Amatista y Leyenda se abren y sus días corren desde hoy, para todos', 'Cada alumno sigue con los días que tenía al pausar o al comprar']).map(t => `<li>${t}</li>`).join('')}</ul>
    <div class="yp-reg-pie"><button class="btn-ghost" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">${pausar ? 'Pausar días' : 'Iniciar conteo'}</button></div>
  </form>`;
  document.body.appendChild(o);
  const si = o.querySelector('[type=submit]'); let yendo = false;
  o.addEventListener('click', e => { if (!yendo && (e.target === o || e.target.closest('[data-cerrar]'))) o.remove(); });
  o.addEventListener('keydown', e => { if (e.key === 'Escape' && !yendo) o.remove(); });
  si.focus();
  o.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); if (yendo) return;
    yendo = true; si.disabled = true; si.textContent = pausar ? 'Pausando…' : 'Iniciando…';
    try {
      PZ.d = await pzRpc('planes_pausa_poner', { p_pausar: pausar }); PZ.error = '';
      o.remove(); renderPausa();
      toast(pausar ? 'Días en pausa para todos' : 'Conteo iniciado para todos');
    } catch (er) { yendo = false; si.disabled = false; si.textContent = pausar ? 'Pausar días' : 'Iniciar conteo'; toast(pzError(er), true); }
  });
}

// ---------- Grupo VIP de WhatsApp del ciclo (supabase/218-grupo-vip-ciclo.sql) ----------
// El link llega al alumno dentro del mensaje de su plan en el Correo. Se guarda al toque, no con «Guardar» de arriba.
const GV = { d: null, error: '' };
const GV_WSP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z"/><path d="M9 8.8c0 3.4 2.8 6.2 6.2 6.2l.8-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z"/></svg>';
const gvError = e => /vip_grupo|schema cache|does not exist/i.test(e.message || '') ? 'Falta correr supabase/218-grupo-vip-ciclo.sql en Supabase.' : /no autorizado/i.test(e.message || '') ? 'Solo el administrador puede cambiar el grupo.' : 'No se pudo: ' + (e.message || 'revisa tu internet');
const gvLink = t => (String(t || '').match(/https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]{10,40}/) || [''])[0];
async function cargarGrupoVip() {
  try { GV.d = await pzRpc('vip_grupo_ver'); GV.error = ''; } catch (e) { GV.d = {}; GV.error = gvError(e); GV.oculto = /no autorizado/i.test(e.message || ''); }
  renderGrupoVip(); renderSoporte();
}
function renderGrupoVip() {
  const caja = $('gvCaja'); if (!caja) return;
  const d = GV.d;
  if (!d) { caja.innerHTML = '<div class="loader">Cargando…</div>'; cargarGrupoVip(); return; }
  caja.hidden = !!GV.oculto; if (GV.oculto) return;
  if (GV.error) {
    caja.innerHTML = `<div class="pz-t"><b>Grupo VIP del ciclo</b><span>${esc(GV.error)}</span></div><button class="btn-ghost" type="button" id="gvRe">Reintentar</button>`;
    $('gvRe').addEventListener('click', () => { GV.d = null; renderGrupoVip(); });
    return;
  }
  caja.innerHTML = `<span class="pz-i">${GV_WSP}</span><div class="pz-t"><b>Grupo VIP${d.nombre ? ': ' + esc(d.nombre) : ' del ciclo'}</b><span>${d.link
      ? `<a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.link.replace('https://', ''))}</a><br>Le llega a cada alumno en su Correo, junto con su plan aprobado.`
      : 'Pega el link de WhatsApp y le llegará a cada alumno junto con su plan.'}</span></div>
    <div class="gv-bt">${d.link ? '<button class="btn-ghost" type="button" id="gvEd">Corregir link</button>' : ''}<button class="btn-main" type="button" id="gvNu">${d.link ? 'Ciclo nuevo' : 'Pegar link'}</button></div>`;
  if ($('gvEd')) $('gvEd').addEventListener('click', () => gvVentana(false));
  $('gvNu').addEventListener('click', () => gvVentana(true));
}
function gvVentana(nuevo) {
  const d = GV.d || {}, o = document.createElement('div'); o.className = 'yp-reg';
  o.innerHTML = `<form class="yp-reg-in gv-f" role="dialog" aria-modal="true" aria-label="Grupo VIP" autocomplete="off">
    <h3>${nuevo ? 'Grupo VIP del ciclo nuevo' : 'Corregir el grupo VIP'}</h3>
    <div><label for="gvNom">Ciclo</label><input class="inp" id="gvNom" maxlength="40" placeholder="Ej.: Ciclo 2027-I" value="${nuevo ? '' : esc(d.nombre || '')}"></div>
    <div><label for="gvLk">Link del grupo de WhatsApp</label><input class="inp" id="gvLk" inputmode="url" placeholder="https://chat.whatsapp.com/…" value="${nuevo ? '' : esc(d.link || '')}"></div>
    ${nuevo && d.link && +d.vigentes ? `<label class="gv-ch"><input type="checkbox" id="gvVig"><span>Darlo también a ${pzN(d.vigentes, 'alumno que ya compró', 'alumnos que ya compraron')} Amatista o Leyenda y lo tienen vigente. Márcalo si compraron para este ciclo.</span></label>` : ''}
    <p>${nuevo ? 'Los planes que se aprueben desde ahora llevan este link. Los alumnos de antes conservan su grupo.' : 'Cambia también en los mensajes que ya se enviaron de este ciclo.'}</p>
    <div class="gv-mal" role="alert"></div>
    <div class="yp-reg-pie"><button class="btn-ghost" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">Guardar</button></div>
  </form>`;
  document.body.appendChild(o);
  const si = o.querySelector('[type=submit]'), mal = o.querySelector('.gv-mal'); let yendo = false;
  o.addEventListener('click', e => { if (!yendo && e.target.closest('[data-cerrar]')) o.remove(); });
  o.addEventListener('keydown', e => { if (e.key === 'Escape' && !yendo) o.remove(); });
  o.addEventListener('input', () => { mal.textContent = ''; });
  $('gvNom').focus();
  o.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); if (yendo) return;
    const nom = $('gvNom').value.trim(), link = gvLink($('gvLk').value), vig = !!($('gvVig') && $('gvVig').checked);
    if (!nom) { mal.textContent = 'Escribe el nombre del ciclo.'; $('gvNom').focus(); return; }
    if (!link) { mal.textContent = 'Ese no es un link de grupo de WhatsApp. Empieza con https://chat.whatsapp.com/'; $('gvLk').focus(); return; }
    if (nuevo && link === d.link) { mal.textContent = 'Ese link es el del ciclo de ahora. Pega el del grupo nuevo.'; $('gvLk').focus(); return; }
    mal.textContent = ''; yendo = true; si.disabled = true; si.textContent = 'Guardando…';
    try {
      GV.d = await pzRpc('vip_grupo_poner', { p_link: link, p_nombre: nom, p_nuevo: nuevo, p_vigentes: vig });
      o.remove(); renderGrupoVip(); toast('Grupo VIP guardado');
    } catch (er) { yendo = false; si.disabled = false; si.textContent = 'Guardar'; mal.textContent = gvError(er); }
  });
}

// ---------- WhatsApp de reportes y soporte (ajustes.soporte; no necesita SQL) ----------
// Sale en el Correo: debajo del grupo VIP y en «Tu compra no se aprobó».
const SP = { num: null, error: false };
const SP_BASE = '51917797543';
async function cargarSoporte() {
  try {
    const r = await (await MCAuth.listo).from('ajustes').select('valor').eq('clave', 'soporte').maybeSingle();
    if (r.error) throw r.error;
    const n = String(r.data && r.data.valor && r.data.valor.numero || '');
    SP.num = /^\d{9,15}$/.test(n) ? n : SP_BASE; SP.error = false;
  } catch (e) { SP.num = ''; SP.error = true; }
  renderSoporte();
}
function renderSoporte() {
  const caja = $('spCaja'); if (!caja) return;
  caja.hidden = !!GV.oculto; if (GV.oculto) return;
  if (SP.num === null) { caja.innerHTML = '<div class="loader">Cargando…</div>'; cargarSoporte(); return; }
  caja.innerHTML = `<span class="pz-i">${GV_WSP}</span><div class="pz-t"><b>Reportes y soporte</b><span>${SP.error ? 'No se pudo leer el número. Revisa tu internet.'
    : `<a href="https://wa.me/${SP.num}" target="_blank" rel="noopener">wa.me/${SP.num}</a><br>Botón de WhatsApp en el Correo: debajo del grupo VIP y cuando se rechaza un pago.`}</span></div>
    <div class="gv-bt"><button class="btn-ghost" type="button" id="spEd">${SP.error ? 'Reintentar' : 'Cambiar número'}</button></div>`;
  $('spEd').addEventListener('click', () => { if (SP.error) { SP.num = null; renderSoporte(); } else spVentana(); });
}
// Acepta 9 dígitos, con 51 delante o el link wa.me entero; devuelve el número con 51
function spNumero(t) {
  const d = String(t || '').split('?')[0].replace(/\D/g, '');
  return /^9\d{8}$/.test(d) ? '51' + d : /^519\d{8}$/.test(d) ? d : '';
}
function spVentana() {
  const o = document.createElement('div'); o.className = 'yp-reg';
  o.innerHTML = `<form class="yp-reg-in gv-f" role="dialog" aria-modal="true" aria-label="Reportes y soporte" autocomplete="off">
    <h3>WhatsApp de reportes y soporte</h3>
    <div><label for="spNum">Número</label><div class="sp-n"><span>wa.me/51</span><input class="inp" id="spNum" inputmode="tel" placeholder="917797543" value="${esc(SP.num.replace(/^51/, ''))}"></div></div>
    <p>Cambia también en los mensajes que ya se enviaron.</p>
    <div class="gv-mal" role="alert"></div>
    <div class="yp-reg-pie"><button class="btn-ghost" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">Guardar</button></div>
  </form>`;
  document.body.appendChild(o);
  const si = o.querySelector('[type=submit]'), mal = o.querySelector('.gv-mal'); let yendo = false;
  o.addEventListener('click', e => { if (!yendo && e.target.closest('[data-cerrar]')) o.remove(); });
  o.addEventListener('keydown', e => { if (e.key === 'Escape' && !yendo) o.remove(); });
  o.addEventListener('input', () => { mal.textContent = ''; });
  $('spNum').focus();
  o.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); if (yendo) return;
    const n = spNumero($('spNum').value);
    if (!n) { mal.textContent = 'Escribe un celular de 9 dígitos que empiece con 9.'; $('spNum').focus(); return; }
    yendo = true; si.disabled = true; si.textContent = 'Guardando…';
    try {
      const r = await (await MCAuth.listo).rpc('guardar_ajuste', { p_clave: 'soporte', p_valor: { numero: n } });
      if (r.error) throw r.error;
      SP.num = n; o.remove(); renderSoporte(); toast('Número guardado');
    } catch (er) { yendo = false; si.disabled = false; si.textContent = 'Guardar'; mal.textContent = /no autorizado/i.test(er.message || '') ? 'Solo el administrador puede cambiarlo.' : 'No se pudo: ' + (er.message || 'revisa tu internet'); }
  });
}

// ---------- Cupones de descuento (supabase/169-cupones.sql) ----------
// Se guardan aparte (tabla cupones), no con «Guardar» de arriba.
const CU = { lista: null, edit: null, error: '' };
const CU_NOM = { area: 'Amatista', total: 'Leyenda', descarga: 'Descargas PDF' };
async function cargarCupones() {
  try {
    const r = await (await MCAuth.listo).rpc('cupones_admin');
    if (r.error) throw r.error;
    CU.lista = r.data || []; CU.error = '';
  } catch (e) {
    CU.lista = []; CU.error = /function|does not exist/i.test(String(e.message || e)) ? 'Falta correr supabase/169-cupones.sql en Supabase.' : 'No se pudieron leer los cupones.';
  }
  renderCupones();
}
function cuFecha(v) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; }
function cuVencido(v) { if (!v) return false; const h = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10); return v < h; }
function renderCupones() {
  const caja = $('cuCaja'); if (!caja) return;
  if (CU.lista === null) { caja.innerHTML = '<h3>Cupones de descuento</h3><div class="loader">Cargando…</div>'; cargarCupones(); return; }
  const e = CU.edit || { codigo: '', pct: 20, vence: '', max_usos: '', uno_por_alumno: true, planes: [], activo: true, nota: '' };
  const filas = CU.lista.map(c => `<tr class="${c.activo && !cuVencido(c.vence) ? '' : 'off'}">
      <td><b>${esc(c.codigo)}</b>${c.nota ? `<small>${esc(c.nota)}</small>` : ''}</td>
      <td>-${+c.pct}%</td>
      <td class="hide-m">${c.vence ? cuFecha(c.vence) + (cuVencido(c.vence) ? ' <small>vencido</small>' : '') : 'Sin fecha'}</td>
      <td>${c.usos}${c.max_usos ? ' / ' + c.max_usos : ''}<small>${c.aprobadas} aprob. · S/ ${(+c.soles).toFixed(2)}</small></td>
      <td class="hide-m">${(c.planes || []).length ? c.planes.map(x => CU_NOM[x] || x).join(', ') : 'Todos'}${c.uno_por_alumno ? '<small>1 por alumno</small>' : ''}</td>
      <td><label class="pl-sw"><input type="checkbox" data-cuon="${esc(c.codigo)}" ${c.activo ? 'checked' : ''}> ${c.activo ? 'Activo' : 'Apagado'}</label></td>
      <td><div class="cu-acc">
        <button class="btn-ghost" type="button" data-culink="${esc(c.codigo)}" title="Copiar link con el cupón">Link</button>
        <button class="btn-ghost" type="button" data-cued="${esc(c.codigo)}">Editar</button>
        <button class="pl-x" type="button" data-cuborrar="${esc(c.codigo)}" title="Borrar" aria-label="Borrar">${PL_X}</button></div></td></tr>`).join('');
  caja.innerHTML = `<h3>Cupones de descuento <span class="hint">se guardan con su propio botón · se suman encima de la oferta</span></h3>
    ${CU.error ? `<div class="perr">${esc(CU.error)}</div>` : ''}
    ${CU.lista.length ? `<div style="overflow-x:auto"><table class="cu-tabla"><thead><tr><th>Código</th><th>Desc.</th><th class="hide-m">Vence</th><th>Usos</th><th class="hide-m">Planes</th><th></th><th></th></tr></thead><tbody>${filas}</tbody></table></div>` : '<div class="cu-vacio">Aún no hay cupones.</div>'}
    <label class="fld" style="margin-top:14px">${CU.edit ? 'Editar cupón ' + esc(CU.edit.codigo) : 'Nuevo cupón'}</label>
    <div class="cu-form">
      <div><label class="fld">Código <span class="hint">letras y números</span></label><input class="inp" id="cuCod" maxlength="20" value="${esc(e.codigo)}" ${CU.edit ? 'readonly' : ''} placeholder="PROMO20" style="text-transform:uppercase"></div>
      <div><label class="fld">Descuento (%)</label><input class="inp" id="cuPct" type="number" min="1" max="90" step="0.01" value="${+e.pct}"></div>
      <div><label class="fld">Vence <span class="hint">vacío = nunca</span></label><input class="inp" id="cuVence" type="date" value="${esc(e.vence || '')}"></div>
      <div><label class="fld">Máx. usos <span class="hint">vacío = sin tope</span></label><input class="inp" id="cuMax" type="number" min="1" step="1" value="${e.max_usos || ''}"></div>
    </div>
    <div class="cu-planes">
      <label class="pl-chip"><input type="checkbox" id="cuUno" ${e.uno_por_alumno ? 'checked' : ''}> 1 uso por alumno</label>
      ${['area', 'total', 'descarga'].map(x => `<label class="pl-chip"><input type="checkbox" data-cupl="${x}" ${(e.planes || []).includes(x) ? 'checked' : ''}> Solo ${CU_NOM[x]}</label>`).join('')}
      <span class="hint" style="align-self:center">Sin marcar planes = vale para todos</span>
    </div>
    <label class="fld">Nota interna <span class="hint">opcional, ej. «Para el grupo de WhatsApp»</span></label><input class="inp" id="cuNota" maxlength="120" value="${esc(e.nota || '')}">
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn-main" type="button" id="cuGuardar">${CU.edit ? 'Guardar cambios' : 'Crear cupón'}</button>
      ${CU.edit ? '<button class="btn-ghost" type="button" id="cuCancelar">Cancelar</button>' : ''}
    </div>`;
  caja.querySelectorAll('[data-cued]').forEach(b => b.addEventListener('click', () => { CU.edit = Object.assign({}, CU.lista.find(c => c.codigo === b.dataset.cued)); renderCupones(); $('cuPct').focus(); }));
  caja.querySelectorAll('[data-culink]').forEach(b => b.addEventListener('click', () => {
    const u = (window.MC_CONFIG && MC_CONFIG.SITE_URL || 'https://modocachimbo.com/') + 'precios.html?cupon=' + encodeURIComponent(b.dataset.culink);
    navigator.clipboard.writeText(u).then(() => toast('Link copiado: ' + u), () => prompt('Copia el link:', u));
  }));
  caja.querySelectorAll('[data-cuon]').forEach(x => x.addEventListener('change', async () => {
    const c = CU.lista.find(k => k.codigo === x.dataset.cuon);
    const r = await (await MCAuth.listo).rpc('cupon_guardar', { p: Object.assign({}, c, { activo: x.checked }) });
    if (r.error) { toast(r.error.message || 'No se pudo cambiar', true); x.checked = !x.checked; return; }
    toast(x.checked ? 'Cupón activado' : 'Cupón apagado'); cargarCupones();
  }));
  caja.querySelectorAll('[data-cuborrar]').forEach(b => b.addEventListener('click', async () => {
    const c = CU.lista.find(k => k.codigo === b.dataset.cuborrar);
    if (!confirm(`¿Borrar el cupón ${c.codigo}?` + (c.usos ? ` Ya se usó ${c.usos} vez/veces (las compras no cambian). Si solo quieres que no se use más, mejor apágalo.` : ''))) return;
    const r = await (await MCAuth.listo).rpc('cupon_borrar', { p_codigo: c.codigo });
    if (r.error) { toast(r.error.message || 'No se pudo borrar', true); return; }
    if (CU.edit && CU.edit.codigo === c.codigo) CU.edit = null;
    toast('Cupón borrado'); cargarCupones();
  }));
  const can = $('cuCancelar'); if (can) can.addEventListener('click', () => { CU.edit = null; renderCupones(); });
  $('cuGuardar').addEventListener('click', async () => {
    const cod = $('cuCod').value.trim().toUpperCase().replace(/\s+/g, ''), pct = parseFloat(String($('cuPct').value).replace(',', '.'));
    if (!/^[A-Z0-9_-]{3,20}$/.test(cod)) return toast('Código: de 3 a 20 letras o números (sin espacios)', true);
    if (!(pct > 0 && pct <= 90)) return toast('Descuento: de 1 a 90 %', true);
    if (!CU.edit && CU.lista.some(c => c.codigo === cod)) return toast('Ya existe un cupón ' + cod + '. Usa «Editar».', true);
    const p = { codigo: cod, pct, vence: $('cuVence').value || null, max_usos: parseInt($('cuMax').value, 10) || null,
      uno_por_alumno: $('cuUno').checked, planes: [...caja.querySelectorAll('[data-cupl]:checked')].map(x => x.dataset.cupl),
      activo: CU.edit ? CU.edit.activo !== false : true, nota: $('cuNota').value.trim() };
    const btn = $('cuGuardar'); btn.disabled = true;
    const r = await (await MCAuth.listo).rpc('cupon_guardar', { p });
    btn.disabled = false;
    if (r.error) { toast(/no autorizado/i.test(r.error.message || '') ? 'Tu correo no es administrador' : /function|does not exist/i.test(r.error.message || '') ? 'Falta correr supabase/169-cupones.sql' : (r.error.message || 'No se pudo guardar'), true); return; }
    toast(CU.edit ? 'Cupón guardado' : 'Cupón ' + cod + ' creado'); CU.edit = null; cargarCupones();
  });
}

$('plGuardar').addEventListener('click', guardarPlanes);
window.addEventListener('beforeunload', e => { if (PL.cambios) { e.preventDefault(); e.returnValue = ''; } });
if (window.MCAuth) MCAuth.alCambiar(() => { if (!$('tab-planes').hidden) cargarPlanes(true); else PL.cargado = false; });
