/* =========================================================
   Panel · Referidos («Invita a 5», BETA)
   Quién invitó a quién, cuántos lleva cada uno en el ciclo,
   anular un referido sospechoso y pausar/cambiar el ciclo.
   Solo admins. Datos: supabase/191-referidos.sql + 192-referidos-panel.sql
   ========================================================= */
const REF = { datos: null, filtro: 'todos', buscar: '', anular: null, ocupado: false };

(function estilosReferidos() {
  const st = document.createElement('style');
  st.textContent = `
  .ref-res { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
  .ref-num { padding: 14px; border-radius: 14px; background: #120e22; border: 2px solid #2A2346; }
  .ref-num b { display: block; font: italic 900 30px/1 'Barlow Condensed', sans-serif; }
  .ref-num small { color: var(--text-dim); font: 800 12.5px Nunito, sans-serif; }
  .ref-aj { display: flex; flex-wrap: wrap; align-items: end; gap: 12px; }
  .ref-aj > div { display: flex; flex-direction: column; gap: 4px; }
  .ref-aj .inp { width: 120px; }
  .ref-fil { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 8px; }
  .ref-fil button { padding: 6px 12px; border-radius: 99px; border: 2px solid #2A2346; background: transparent; color: var(--text-dim); font: 900 12.5px Nunito, sans-serif; cursor: pointer; }
  .ref-fil button.on { background: #2A2346; color: #fff; }
  .ref-fil .inp { margin-left: auto; width: 220px; }
  .ref-fila { display: flex; align-items: center; gap: 12px; padding: 11px 4px; border-bottom: 1px solid #221C3C; }
  .ref-fila:last-child { border-bottom: 0; }
  .ref-fila > div { flex: 1; min-width: 0; }
  .ref-fila b { font: 900 14.5px Nunito, sans-serif; }
  .ref-fila small { display: block; color: var(--text-dim); font: 700 12.5px Nunito, sans-serif; }
  .ref-flecha { color: var(--text-dim); margin: 0 6px; }
  .ref-chip { flex-shrink: 0; padding: 3px 9px; border-radius: 8px; font: 1000 11.5px Nunito, sans-serif; }
  .ref-chip.valido { background: rgba(34,197,94,.16); color: #86EFAC; }
  .ref-chip.pendiente { background: rgba(245,158,11,.16); color: #FCD34D; }
  .ref-chip.anulado, .ref-chip.tope { background: rgba(244,63,94,.14); color: #fda4af; }
  .ref-top { display: flex; flex-wrap: wrap; gap: 8px; }
  .ref-top span { padding: 6px 10px; border-radius: 10px; background: #120e22; border: 2px solid #2A2346; font: 800 13px Nunito, sans-serif; }
  .ref-top span b { color: #C084FC; margin-left: 4px; }
  .ref-ojo { color: #FCD34D; font-weight: 900; }
  @media (max-width: 700px) { .ref-res { grid-template-columns: 1fr 1fr; } .ref-fila { flex-wrap: wrap; } .ref-fil .inp { margin-left: 0; width: 100%; } }`;
  document.head.appendChild(st);
})();

const REF_EST = { valido: 'Válido', pendiente: 'Pendiente de pago', anulado: 'Anulado', tope: 'Pasó el tope' };
const REF_PLAN = { area: 'Amatista', total: 'Leyenda' };
function refFecha(s) { return s ? new Date(s).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' }) : ''; }

async function cargarReferidos() {
  const caja = $('refCuerpo');
  let c;
  try { c = await MCAuth.listo; }
  catch (e) { caja.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  if (!MCAuth.usuario()) { caja.innerHTML = '<div class="state-msg al-login">Entra con tu cuenta de administrador.</div>'; return; }
  if (!REF.datos) caja.innerHTML = '<div class="loader">Cargando…</div>';
  const r = await c.rpc('referidos_admin');
  if (r.error) {
    caja.innerHTML = /function|does not exist|relation/i.test(r.error.message || '')
      ? '<div class="state-msg error">Falta correr <b>supabase/191-referidos.sql</b> y <b>192-referidos-panel.sql</b> en Supabase → SQL Editor.</div>'
      : `<div class="state-msg error">${esc(r.error.message || 'No se pudo cargar.')}</div>`;
    return;
  }
  REF.datos = r.data && r.data.lista ? r.data : { ajustes: {}, lista: r.data || [] };
  pintarReferidos();
}

function pintarReferidos() {
  const d = REF.datos, aj = d.ajustes || {}, L = d.lista || [], ciclo = aj.ciclo || '';
  const delCiclo = L.filter(x => x.ciclo === ciclo);
  const val = delCiclo.filter(x => x.estado === 'valido');
  const dias = val.reduce((s, x) => s + (x.dias_anf || 0) + (x.dias_inv || 0), 0);
  // Cuántos válidos lleva cada anfitrión en el ciclo
  const porAnf = {};
  val.forEach(x => { const k = x.anf_codigo || '?'; porAnf[k] = porAnf[k] || { n: 0, nom: x.anf_nombre }; porAnf[k].n++; });
  const top = Object.entries(porAnf).sort((a, b) => b[1].n - a[1].n).slice(0, 12);
  // Ojo: el mismo anfitrión con 3+ invitados que se registraron el mismo día
  const ojo = {};
  L.forEach(x => { const k = x.anf_codigo + '|' + String(x.creado).slice(0, 10); ojo[k] = (ojo[k] || 0) + 1; });
  const raro = x => ojo[x.anf_codigo + '|' + String(x.creado).slice(0, 10)] >= 3;

  const q = REF.buscar.trim().toLowerCase();
  const vis = L.filter(x => (REF.filtro === 'todos' || x.estado === REF.filtro || (REF.filtro === 'anulado' && x.estado === 'tope'))
    && (!q || [x.inv_nombre, x.anf_nombre, x.inv_codigo, x.anf_codigo].join(' ').toLowerCase().includes(q)));
  const cuenta = e => L.filter(x => e === 'todos' || x.estado === e || (e === 'anulado' && x.estado === 'tope')).length;

  $('refCuerpo').innerHTML = `
    <div class="ref-res">
      <div class="ref-num"><b>${val.length}</b><small>Amigos que pagaron · ciclo ${esc(ciclo)}</small></div>
      <div class="ref-num"><b>${L.filter(x => x.estado === 'pendiente').length}</b><small>Registrados sin pagar aún</small></div>
      <div class="ref-num"><b>${dias}</b><small>Días de regalo dados este ciclo</small></div>
      <div class="ref-num"><b>${Object.keys(porAnf).length}</b><small>Alumnos que ya invitaron</small></div>
    </div>
    <div class="agp-form">
      <h3>Ajustes <span class="inf-tag">BETA</span></h3>
      <div class="ref-aj">
        <div><label for="refAct">Estado</label><select class="inp" id="refAct"><option value="1"${aj.activo ? ' selected' : ''}>Activo</option><option value="0"${aj.activo ? '' : ' selected'}>En pausa</option></select></div>
        <div><label for="refCiclo">Ciclo</label><input class="inp" id="refCiclo" maxlength="20" value="${esc(ciclo)}"></div>
        <div><label for="refMax">Tope por ciclo</label><input class="inp" id="refMax" type="number" min="1" max="20" value="${aj.maximo || 5}"></div>
        <button class="btn-main" type="button" id="refGuardar">Guardar</button><span class="inf-res" id="refRes"></span>
      </div>
      <p class="hint" style="margin:10px 0 0">Al cambiar el ciclo, todos empiezan de nuevo en 0/${aj.maximo || 5}. Premios: 1 amigo +3 días, 3 amigos +1 semana, 5 amigos +2 semanas de Leyenda; el amigo gana +${aj.dias_amigo || 3} días.</p>
    </div>
    <div class="agp-form">
      <h3>Los que más invitan · ${esc(ciclo)}</h3>
      ${top.length ? `<div class="ref-top">${top.map(([cod, x]) => `<span>${esc(x.nom)} · ID ${esc(cod)}<b>${x.n}/${aj.maximo || 5}</b></span>`).join('')}</div>` : '<p class="hint" style="margin:0">Todavía nadie completó un referido en este ciclo.</p>'}
    </div>
    <div class="agp-form">
      <h3>Quién invitó a quién <span class="inf-tag">${L.length}</span></h3>
      <div class="ref-fil">
        ${['todos', 'valido', 'pendiente', 'anulado'].map(f => `<button type="button" data-f="${f}" class="${REF.filtro === f ? 'on' : ''}">${{ todos: 'Todos', valido: 'Válidos', pendiente: 'Pendientes', anulado: 'Anulados' }[f]} (${cuenta(f)})</button>`).join('')}
        <input class="inp" id="refBuscar" placeholder="Buscar nombre o ID" value="${esc(REF.buscar)}">
      </div>
      ${vis.length ? vis.map(x => `<div class="ref-fila">
        <div><b>${esc(x.inv_nombre)}</b> <small style="display:inline">ID ${esc(x.inv_codigo || '—')}</small><span class="ref-flecha">← invitado por</span><b>${esc(x.anf_nombre)}</b> <small style="display:inline">MC-${esc(x.anf_codigo || '—')}</small>
          <small>Se registró ${refFecha(x.creado)}${x.validado ? ' · pagó ' + refFecha(x.validado) : ''}${x.plan ? ' · ' + (REF_PLAN[x.plan] || x.plan) : ''}${x.dias_anf ? ' · +' + x.dias_anf + ' días al que invitó' : ''}${x.nota ? ' · ' + esc(x.nota) : ''}${raro(x) ? ' · <span class="ref-ojo">Ojo: 3+ invitados el mismo día</span>' : ''}</small></div>
        <span class="ref-chip ${x.estado}">${REF_EST[x.estado] || x.estado}</span>
        ${x.estado === 'valido' || x.estado === 'pendiente' ? `<button class="btn-ghost rojo" type="button" data-an="${x.invitado}">${REF.anular === x.invitado ? '¿Anular? Toca otra vez' : 'Anular'}</button>` : ''}
      </div>`).join('') : '<p class="hint" style="margin:0">No hay referidos aquí.</p>'}
    </div>`;

  document.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { REF.filtro = b.dataset.f; pintarReferidos(); }));
  const bus = $('refBuscar');
  bus.addEventListener('input', () => { REF.buscar = bus.value; clearTimeout(REF.t); REF.t = setTimeout(() => { pintarReferidos(); const n = $('refBuscar'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
  document.querySelectorAll('[data-an]').forEach(b => b.addEventListener('click', () => refAnular(b.dataset.an)));
  $('refGuardar').addEventListener('click', refGuardar);
}

async function refAnular(id) {
  if (REF.anular !== id) { REF.anular = id; pintarReferidos(); return; }
  if (REF.ocupado) return; REF.ocupado = true;
  const c = await MCAuth.listo;
  const r = await c.rpc('referido_anular', { p_invitado: id, p_nota: 'Anulado en el Panel' });
  REF.ocupado = false; REF.anular = null;
  if (r.error) { alertaPanel(r.error.message); return; }
  cargarReferidos();
}

async function refGuardar() {
  const res = $('refRes'); res.textContent = 'Guardando…';
  const c = await MCAuth.listo;
  const r = await c.rpc('referidos_ajustes_guardar', { p_activo: $('refAct').value === '1', p_ciclo: $('refCiclo').value, p_maximo: +$('refMax').value || 5 });
  if (r.error) { res.textContent = r.error.message || 'No se pudo guardar'; return; }
  res.textContent = 'Guardado ✓';
  cargarReferidos();
}

function alertaPanel(m) { const res = $('refRes'); if (res) res.textContent = m || 'No se pudo.'; }
