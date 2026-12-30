/* =========================================================
   Panel · Referidos («Invita a 5», BETA)
   Quién invitó a quién, cuántos lleva cada uno en el ciclo,
   anular un referido sospechoso y pausar/cambiar el ciclo.
   Solo admins. Datos: supabase/191-referidos.sql + 192-referidos-panel.sql + 213 (dos líneas)
   ========================================================= */
const REF = { datos: null, filtro: 'todos', buscar: '', anular: null, ocupado: false, abierto: null, hist: 15 };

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
  .ref-g { border: 2px solid #2A2346; border-radius: 14px; margin-bottom: 8px; overflow: hidden; }
  .ref-g.on { border-color: #8A36E0; }
  .ref-gc { width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 12px; background: #120e22; border: 0; color: #fff; cursor: pointer; text-align: left; }
  .ref-gn { flex: 1; min-width: 0; } .ref-gn b { display: block; font: 900 15px Nunito, sans-serif; } .ref-gn small { color: var(--text-dim); font: 700 12.5px Nunito, sans-serif; }
  .ref-av { width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; background: #3B2F6B; display: grid; place-items: center; font: 1000 15px Nunito, sans-serif; color: #fff; }
  .ref-anu { color: #fda4af; font-weight: 900; }
  /* Claro pulido: franjas, elegidos verde sólido, estados sólidos */
  html[data-modo="claro"] .ref-num { border-left: 6px solid #16A82B !important; }
  html[data-modo="claro"] .ref-num:nth-child(2) { border-left-color: #FFCD00 !important; } html[data-modo="claro"] .ref-num:nth-child(3) { border-left-color: #E07B00 !important; } html[data-modo="claro"] .ref-num:nth-child(4) { border-left-color: #7B3FBF !important; }
  html[data-modo="claro"] .ref-num b { color: #13322C !important; }
  html[data-modo="claro"] .ref-fil button.on { background: #16A82B !important; border-color: #16A82B !important; color: #fff !important; }
  html[data-modo="claro"] .ref-gc { background: #fff !important; color: #1C1C1C !important; }
  html[data-modo="claro"] .ref-g { border-left: 6px solid #7B3FBF !important; }
  html[data-modo="claro"] .ref-gn b, html[data-modo="claro"] .ref-fila b { color: #13322C !important; }
  html[data-modo="claro"] .ref-av { background: #7B3FBF !important; color: #fff !important; }
  html[data-modo="claro"] .ref-av.chico { background: #16A82B !important; }
  html[data-modo="claro"] .ref-chip.valido { background: #16A82B !important; color: #fff !important; }
  html[data-modo="claro"] .ref-chip.pendiente { background: #FFCD00 !important; color: #13322C !important; }
  html[data-modo="claro"] .ref-chip.anulado, html[data-modo="claro"] .ref-chip.tope { background: #D42F2F !important; color: #fff !important; }
  html[data-modo="claro"] .ref-anu { color: #D42F2F !important; }
  html[data-modo="claro"] .ref-h b { color: #13322C !important; }
  .ref-av.chico { width: 30px; height: 30px; font-size: 12.5px; }
  .ref-cont { font: italic 900 24px/1 'Barlow Condensed', sans-serif; color: #C084FC; }
  .ref-cont.dos { font-size: 19px; white-space: nowrap; }
  .ref-flc { color: var(--text-dim); font-size: 12px; }
  .ref-inv { padding: 4px 14px 6px 24px; border-top: 1px solid #221C3C; }
  .ref-h { display: flex; gap: 12px; padding: 7px 2px; border-bottom: 1px solid #221C3C; font: 700 13.5px Nunito, sans-serif; color: var(--text-dim); }
  .ref-h b { color: #fff; } .ref-hf { flex: 0 0 56px; font-weight: 900; color: #A99FC8; }
  .ref-ojo { color: #FCD34D; font-weight: 900; }
  @media (max-width: 560px) { .ref-gc { flex-wrap: wrap; } .ref-gn { flex-basis: calc(100% - 60px); } }
  @media (max-width: 700px) { .ref-res { grid-template-columns: 1fr 1fr; } .ref-fila { flex-wrap: wrap; } .ref-fil .inp { margin-left: 0; width: 100%; } }`;
  document.head.appendChild(st);
})();

const REF_EST = { valido: 'Válido', pendiente: 'Pendiente de pago', anulado: 'Anulado', tope: 'Pasó el tope' };
const REF_PLAN = { area: 'Amatista', total: 'Leyenda' };
function refDur(p) { return p ? `+${p.dias} · +${p.quince} · +${p.semana}` : '—'; }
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
  // Ojo: el mismo anfitrión con 3+ invitados que se registraron el mismo día
  const ojo = {};
  L.forEach(x => { if (x.segundo) return; const k = x.anf_codigo + '|' + String(x.creado).slice(0, 10); ojo[k] = (ojo[k] || 0) + 1; });
  const raro = x => ojo[x.anf_codigo + '|' + String(x.creado).slice(0, 10)] >= 3;
  // Agrupado por el que invita
  const G = {};
  L.forEach(x => {
    const k = String(x.anf_codigo || '?');
    const g = G[k] = G[k] || { cod: k, nom: x.anf_nombre, inv: [], per: 0, val: 0, ley: 0, ama: 0, pen: 0, anu: 0, dias: 0, raro: false, ult: '' };
    g.inv.push(x); if (!x.segundo) g.per++;
    if (x.estado === 'valido' && x.ciclo === ciclo) { g.val++; if (x.plan === 'total') g.ley++; else g.ama++; g.dias += x.dias_anf || 0; }
    if (x.estado === 'pendiente') g.pen++;
    if (x.estado === 'anulado' || x.estado === 'tope') g.anu++;
    if (raro(x)) g.raro = true;
    const t = x.validado || x.creado; if (t > g.ult) g.ult = t;
  });
  const grupos = Object.values(G).sort((a, b) => b.val - a.val || (b.ult > a.ult ? 1 : -1));
  const q = REF.buscar.trim().toLowerCase();
  const gvis = grupos.filter(g => (REF.filtro === 'todos' || (REF.filtro === 'valido' && g.val) || (REF.filtro === 'pendiente' && g.pen) || (REF.filtro === 'anulado' && g.anu))
    && (!q || [g.nom, g.cod].concat(g.inv.map(x => x.inv_nombre + ' ' + x.inv_codigo)).join(' ').toLowerCase().includes(q)));
  const fila = x => `<div class="ref-fila">
        <span class="ref-av chico">${esc((x.inv_nombre || '?').charAt(0).toUpperCase())}</span>
        <div><b>${esc(x.inv_nombre)}</b> <small style="display:inline">ID ${esc(x.inv_codigo || '—')}</small>
          <small>${x.segundo ? 'Segundo plan' : 'Se registró ' + refFecha(x.creado)}${x.validado ? ' · pagó ' + refFecha(x.validado) : ''}${x.plan ? ' · ' + (REF_PLAN[x.plan] || x.plan) : ''}${x.dias_anf ? ' · +' + x.dias_anf + ' días al que invitó' : ''}${x.nota ? ' · ' + esc(x.nota) : ''}</small></div>
        <span class="ref-chip ${x.estado}">${REF_EST[x.estado] || x.estado}</span>
        ${x.estado === 'valido' || x.estado === 'pendiente' ? `<button class="btn-ghost rojo" type="button" data-an="${x.invitado}">${REF.anular === x.invitado ? '¿Anular? Toca otra vez' : 'Anular'}</button>` : ''}
      </div>`;
  // Historial: registros, pagos y anulaciones, lo más nuevo arriba
  const hist = [];
  L.forEach(x => {
    const a = `<b>${esc(x.anf_nombre)}</b>`, i = `<b>${esc(x.inv_nombre)}</b>`;
    if (!x.segundo) hist.push({ t: x.creado, txt: `${i} se registró con el código de ${a}` });
    if (x.validado && x.estado !== 'tope') hist.push({ t: x.validado, txt: `${i} pagó ${REF_PLAN[x.plan] || 'su plan'} → ${a} ${x.dias_anf ? 'ganó <b>+' + x.dias_anf + ' días</b>' : 'suma 1 amigo'}` });
    if (x.estado === 'tope') hist.push({ t: x.validado || x.creado, txt: `${i} pagó, pero ${a} ya tenía el tope del ciclo` });
    if (x.estado === 'anulado') hist.push({ t: x.validado || x.creado, txt: `<span class="ref-anu">Anulado</span>: ${i} (de ${a})${x.nota ? ' · ' + esc(x.nota) : ''}` });
  });
  hist.sort((a, b) => (b.t > a.t ? 1 : -1));
  const conInv = grupos.length;

  $('refCuerpo').innerHTML = `
    <div class="ref-res">
      <div class="ref-num"><b>${val.length}</b><small>Planes pagados por amigos · ciclo ${esc(ciclo)}</small></div>
      <div class="ref-num"><b>${L.filter(x => x.estado === 'pendiente').length}</b><small>Registrados sin pagar aún</small></div>
      <div class="ref-num"><b>${dias}</b><small>Días de regalo dados este ciclo</small></div>
      <div class="ref-num"><b>${conInv}</b><small>Alumnos que ya invitaron</small></div>
    </div>
    <div class="agp-form">
      <h3>Ajustes <span class="inf-tag">BETA</span></h3>
      <div class="ref-aj">
        <div><label for="refAct">Estado</label><select class="inp" id="refAct"><option value="1"${aj.activo ? ' selected' : ''}>Activo</option><option value="0"${aj.activo ? '' : ' selected'}>En pausa</option></select></div>
        <div><label for="refCiclo">Ciclo</label><input class="inp" id="refCiclo" maxlength="20" value="${esc(ciclo)}"></div>
        <div><label for="refMax">Tope por línea</label><input class="inp" id="refMax" type="number" min="1" max="20" value="${aj.maximo || 5}"></div>
        <button class="btn-main" type="button" id="refGuardar">Guardar</button><span class="inf-res" id="refRes"></span>
      </div>
      <p class="hint" style="margin:10px 0 0">Al cambiar el ciclo, todos empiezan de nuevo en 0/${aj.maximo || 5}. ${aj.por_plan ? `Días por cada amigo (mensual · 2 semanas · 1 semana): Leyenda ${refDur(aj.por_plan.total)}, Amatista ${refDur(aj.por_plan.area)}. El tope es por línea: ${aj.maximo || 5} con Leyenda y ${aj.maximo || 5} con Amatista` : 'Falta correr <b>supabase/213-referidos-dos-lineas.sql</b>: aún se dan los premios de antes (1 amigo +3 días, 3 amigos +1 semana, 5 amigos +2 semanas)'}; el amigo gana ${aj.por_plan ? refDur(aj.por_plan.amigo) : '+' + (aj.dias_amigo || 3)} días.</p>
    </div>
    <div class="agp-form">
      <h3>Alumnos que invitaron <span class="inf-tag">${grupos.length}</span></h3>
      <div class="ref-fil">
        ${['todos', 'valido', 'pendiente', 'anulado'].map(f => `<button type="button" data-f="${f}" class="${REF.filtro === f ? 'on' : ''}">${{ todos: 'Todos', valido: 'Con válidos', pendiente: 'Con pendientes', anulado: 'Con anulados' }[f]}</button>`).join('')}
        <input class="inp" id="refBuscar" placeholder="Buscar alumno o ID" value="${esc(REF.buscar)}">
      </div>
      ${gvis.length ? gvis.map(g => {
        const abierto = REF.abierto === g.cod || !!q;
        return `<div class="ref-g${abierto ? ' on' : ''}">
          <button type="button" class="ref-gc" data-g="${esc(g.cod)}">
            <span class="ref-av">${esc((g.nom || '?').charAt(0).toUpperCase())}</span>
            <span class="ref-gn"><b>${esc(g.nom)}</b><small>MC-${esc(g.cod)} · ${g.per} invitado${g.per === 1 ? '' : 's'}${g.dias ? ' · ganó ' + g.dias + ' días' : ''}${g.raro ? ' · <span class="ref-ojo">Ojo: 3+ el mismo día</span>' : ''}</small></span>
            <span class="ref-cont${aj.por_plan ? ' dos' : ''}">${aj.por_plan ? `L ${g.ley}/${aj.maximo || 5} · A ${g.ama}/${aj.maximo || 5}` : `${g.val}/${aj.maximo || 5}`}</span>
            ${g.pen ? `<span class="ref-chip pendiente">${g.pen} sin pagar</span>` : ''}
            <span class="ref-flc">${abierto ? '▲' : '▼'}</span>
          </button>
          ${abierto ? `<div class="ref-inv">${g.inv.map(fila).join('')}</div>` : ''}
        </div>`;
      }).join('') : '<p class="hint" style="margin:0">Nadie coincide.</p>'}
    </div>
    <div class="agp-form">
      <h3>Historial</h3>
      ${hist.length ? hist.slice(0, REF.hist).map(h => `<div class="ref-h"><span class="ref-hf">${refFecha(h.t)}</span><span>${h.txt}</span></div>`).join('') +
        (hist.length > REF.hist ? '<button class="btn-ghost" type="button" id="refMas" style="margin-top:8px">Ver más</button>' : '') : '<p class="hint" style="margin:0">Todavía no hay movimientos.</p>'}
    </div>`;

  document.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { REF.filtro = b.dataset.f; pintarReferidos(); }));
  const bus = $('refBuscar');
  bus.addEventListener('input', () => { REF.buscar = bus.value; clearTimeout(REF.t); REF.t = setTimeout(() => { pintarReferidos(); const n = $('refBuscar'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
  document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { REF.abierto = REF.abierto === b.dataset.g ? null : b.dataset.g; pintarReferidos(); }));
  if ($('refMas')) $('refMas').addEventListener('click', () => { REF.hist += 30; pintarReferidos(); });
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
