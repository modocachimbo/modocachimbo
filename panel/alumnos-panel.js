/* =========================================================
   Panel · Alumnos (cuentas de Supabase)
   Racha de cada alumno. Solo ven la lista los correos que
   están en la tabla public.admins (supabase/02-racha.sql).
   ========================================================= */
const ALU = { lista: [], cargado: false, extras: [], estado: 'activos', carrera: '', orden: 'racha' };

(function estilosAlumnos() {
  const st = document.createElement('style');
  st.textContent = `
  .al-tabla-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 18px; background: var(--surface); }
  .al-tabla { width: 100%; border-collapse: collapse; font-size: 13.5px; min-width: 720px; }
  .al-tabla th { text-align: left; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text-faint); font-weight: 700; padding: 12px 10px; border-bottom: 1px solid var(--border); white-space: nowrap; }
  .al-tabla td { padding: 10px 10px; border-bottom: 1px solid #211C3A; vertical-align: middle; }
  .al-tabla tr:last-child td { border-bottom: none; }
  .al-tabla .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .al-quien { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .al-av { width: 34px; height: 34px; border-radius: 50%; background: var(--accent); color: #0e0e0e; display: grid; place-items: center; font: 800 13px 'Sora', sans-serif; overflow: hidden; flex-shrink: 0; }
  .al-av img { width: 100%; height: 100%; object-fit: cover; }
  .al-quien b { display: block; font-weight: 600; }
  .al-quien small { display: block; color: var(--text-faint); font-size: 12px; }
  .al-racha { display: inline-flex; align-items: center; gap: 6px; font: 800 15px 'Sora', sans-serif; color: var(--text-dim); }
  .al-racha.on { color: var(--accent); }
  .al-racha svg { width: 12px; height: 16px; }
  .al-nv { display: inline-flex; align-items: baseline; gap: 3px; padding: 3px 9px 2px 6px; background: linear-gradient(90deg, #FFE14D, #FFC800); color: #2a1d00; font: italic 900 11px/1 'Barlow Condensed', 'Arial Narrow', sans-serif; text-transform: uppercase; clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%); }
  .al-rg { margin-left: 4px; padding: 2px 5px; border-radius: 8px; border: 1px solid #4A4170; background: none; color: #fff; cursor: pointer; font-size: 13px; line-height: 1; }
  .al-rg svg { stroke: #fff; }
  .al-rg:hover { border-color: var(--accent); }
  .al-nv b { font-size: 16px; }
  html[data-modo="claro"] .al-tabla th { background: #F7F8FA !important; color: #555 !important; }
  html[data-modo="claro"] .al-tabla tbody tr:hover td { background: #F3FBF4 !important; }
  html[data-modo="claro"] .al-tabla td { border-bottom-color: #EEF0F2 !important; }
  html[data-modo="claro"] .al-quien b { font-weight: 800; color: #13322C !important; }
  html[data-modo="claro"] .al-rg { border-color: #D5D9DE !important; background: #fff !important; }
  html[data-modo="claro"] .al-rg svg { stroke: #16A82B !important; }
  html[data-modo="claro"] .al-rg:hover { border-color: #16A82B !important; background: #E9F6EB !important; }
  html[data-modo="claro"] .al-racha.on { color: #0F7A1F !important; }
  .al-login { display: grid; justify-items: center; gap: 14px; }
  #fxResLista:empty { margin: 0; }
  .al-fil3 { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin: 0 0 14px; }
  .al-fil3 .inp { width: auto; max-width: 240px; padding: 8px 12px; font-size: 13px; }
  .al-cuenta { margin-left: auto; font-size: 12.5px; color: var(--text-faint); }
  .al-ult { font-size: 12.5px; color: var(--text-dim); white-space: nowrap; }
  .al-ult.hoy { color: var(--accent); font-weight: 800; }
  .al-tabla td.al-car { max-width: 170px; font-size: 12.5px; line-height: 1.3; }
  html[data-modo="claro"] .al-ult.hoy { color: #0F7A1F !important; }
  @media (max-width: 700px) { .al-fil3 .inp { flex: 1 1 0; min-width: 0; max-width: none; } .al-cuenta { width: 100%; margin: 0; } }`;
  document.head.appendChild(st);
})();

function alFecha(f) {
  if (!f) return '—';
  const p = String(f).split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : esc(f);
}

// Días desde lo último que hizo: el último día que cumplió su meta o, si nunca, cuando se registró
function alDias(a) {
  const f = [a.ultima, a.registrado].filter(Boolean).map(x => new Date(String(x).length === 10 ? x + 'T12:00:00' : x).getTime());
  if (!f.length) return 9999;
  return Math.max(0, Math.floor((Date.now() - Math.max(...f)) / 864e5));
}
function alHace(d) {
  if (d >= 9999) return 'nunca';
  if (d === 0) return 'hoy';
  if (d === 1) return 'ayer';
  if (d < 30) return 'hace ' + d + ' días';
  const m = Math.round(d / 30);
  return m < 12 ? 'hace ' + m + (m === 1 ? ' mes' : ' meses') : 'hace +1 año';
}
const AL_ESTADOS = [['activos', 'Activos', d => d <= 7], ['poco', 'Poco activos', d => d > 7 && d <= 90], ['inactivos', 'Inactivos', d => d > 90], ['todos', 'Todos', () => true]];

// El mismo nivel de la tarjeta (assets/tarjeta-perfil.js): sin tope, cada nivel pide más XP
function alNivel(xp) { return 1 + Math.floor(Math.sqrt(Math.max(0, +xp || 0) / 100)); }

async function cargarAlumnos(forzar) {
  if (ALU.cargado && !forzar) return renderAlumnos();
  $('aluList').innerHTML = '<div class="loader">Cargando alumnos…</div>';
  let cliente;
  try { cliente = await MCAuth.listo; }
  catch (e) { $('aluList').innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  const u = MCAuth.usuario();
  if (!u) {
    $('aluList').innerHTML = `<div class="state-msg al-login">
      Para ver a tus alumnos entra con tu cuenta de Google de administrador.
      <button class="btn-main" type="button" id="aluEntrar">Entrar con Google</button></div>`;
    $('aluEntrar').addEventListener('click', () => MCAuth.entrarGoogle());
    return;
  }
  const r = await cliente.rpc('racha_alumnos');
  if (r.error) {
    const noAdmin = /no autorizado/i.test(r.error.message || '');
    $('aluList').innerHTML = noAdmin
      ? `<div class="state-msg error">Tu correo <b>${esc(u.email)}</b> no está como administrador.<br>Agrégalo en Supabase → SQL Editor con:<br><code>insert into public.admins (email) values ('${esc(u.email)}');</code></div>`
      : `<div class="state-msg error">${esc(r.error.message || 'No se pudo cargar la lista.')}<br>¿Ya corriste el archivo supabase/02-racha.sql?</div>`;
    return;
  }
  ALU.lista = r.data || []; ALU.cargado = true;
  // Progreso de cada alumno (supabase/04-progreso.sql); si aún no existe, la tabla sale sin esas columnas
  const g = await cliente.rpc('progreso_alumnos');
  ALU.progreso = !g.error;
  if (!g.error) {
    const por = {}; (Array.isArray(g.data) ? g.data : []).forEach(x => { por[x.email] = x; });
    ALU.lista.forEach(a => { const x = por[a.email] || {}; a.practicas = x.practicas || 0; a.promedio = x.promedio || 0; a.falladas = x.falladas || 0; });
  }
  // Nivel (de todo su XP) e ID de 5 dígitos (supabase/37-nivel-alumnos.sql); si aún no existe, salen sin esas columnas
  const nv = await cliente.rpc('nivel_alumnos');
  ALU.nivel = !nv.error;
  if (!nv.error) {
    const por = {}; (Array.isArray(nv.data) ? nv.data : []).forEach(x => { por[x.email] = x; });
    ALU.lista.forEach(a => { const x = por[a.email] || {}; a.codigo = x.codigo || null; a.xp_total = +x.xp_total || 0; a.nivel = alNivel(a.xp_total); });
  }
  // Respuestas a las preguntas extra del perfil (supabase/05-perfil-config.sql)
  ALU.extras = [];
  if (window.MCCarreras) {
    const [x] = await Promise.all([cliente.rpc('alumnos_extra'), MCCarreras.cargar()]);
    if (!x.error) {
      const por = {}; (Array.isArray(x.data) ? x.data : []).forEach(e => { por[e.email] = e.extra || {}; });
      ALU.extras = MCCarreras.extras.slice();
      ALU.lista.forEach(a => { a.extra = por[a.email] || {}; });
    }
  }
  renderAlumnos();
}

function renderAlumnos() {
  const L = ALU.lista;
  L.forEach(a => { a.dias = alDias(a); });
  const activos = L.filter(a => a.actual > 0).length;
  const hoy = L.filter(a => a.hoy >= 10).length;
  $('aluStats').innerHTML = `<b>${L.length}</b> alumno${L.length === 1 ? '' : 's'} · <b>${activos}</b> con racha · <b>${hoy}</b> cumplieron hoy`;
  // Nivel 2: actividad (cajita)
  $('aluEstado').innerHTML = AL_ESTADOS.map(([k, n, f]) => `<button type="button" class="chip${ALU.estado === k ? ' on' : ''}" data-est="${k}">${n} <span class="c">${L.filter(a => f(a.dias)).length}</span></button>`).join('');
  // Nivel 3: carrera y orden
  const cars = {}; L.forEach(a => { if (a.carrera) cars[a.carrera] = (cars[a.carrera] || 0) + 1; });
  if (ALU.carrera && !cars[ALU.carrera]) ALU.carrera = '';
  $('aluCarrera').innerHTML = '<option value="">Todas las carreras</option>' + Object.keys(cars).sort((x, y) => cars[y] - cars[x]).map(c => `<option value="${esc(c)}"${ALU.carrera === c ? ' selected' : ''}>${esc(c)} (${cars[c]})</option>`).join('');
  $('aluOrden').value = ALU.orden;
  const q = $('aluBuscar').value.trim().toLowerCase();
  const fEst = (AL_ESTADOS.find(x => x[0] === ALU.estado) || AL_ESTADOS[3])[2];
  const rows = L.filter(a => (q || fEst(a.dias)) && (!ALU.carrera || a.carrera === ALU.carrera) && (!q || [a.nombre, a.apodo, a.email, a.carrera, a.codigo].concat(Object.values(a.extra || {})).join(' ').toLowerCase().includes(q)));
  const ord = { racha: (x, y) => y.actual - x.actual || x.dias - y.dias, nivel: (x, y) => (y.xp_total || 0) - (x.xp_total || 0), ultima: (x, y) => x.dias - y.dias || y.actual - x.actual, nuevos: (x, y) => String(y.registrado || '').localeCompare(String(x.registrado || '')) }[ALU.orden];
  if (ord) rows.sort(ord);
  $('aluCuenta').textContent = q ? `${rows.length} coinciden (en todos)` : `${rows.length} en la lista`;
  if (!L.length) { $('aluList').innerHTML = '<div class="state-msg">Todavía no hay alumnos registrados.</div>'; return; }
  if (!rows.length) { $('aluList').innerHTML = `<div class="state-msg">${q ? 'Nadie de la lista coincide. Busca su ficha abajo por ID, celular o código (Enter).' : 'No hay alumnos con ese filtro.'}</div>`; return; }
  const icono = window.MCRacha ? MCRacha.icono : '🔥';
  $('aluList').innerHTML = `<div class="al-tabla-wrap"><table class="al-tabla">
    <thead><tr><th>Alumno</th>${ALU.nivel ? '<th class="num">Nivel</th><th class="num">ID</th>' : ''}<th>Carrera</th><th class="num">Racha</th><th class="num" title="Su mejor racha">Mejor</th><th class="num" title="Preguntas respondidas hoy">Hoy</th><th>Última vez</th>${ALU.progreso ? '<th class="num">Prácticas</th><th class="num">Promedio</th><th class="num">Por repasar</th>' : ''}${ALU.extras.map(x => `<th>${esc(x.etiqueta)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(a => {
      const nom = a.apodo || a.nombre || (a.email || '').split('@')[0];
      const ini = esc((nom || '?').charAt(0).toUpperCase());
      return `<tr>
        <td><div class="al-quien"><span class="al-av">${a.foto_url ? `<img src="${esc(a.foto_url)}" alt="" referrerpolicy="no-referrer">` : ini}</span>
          <div><b>${esc(nom)}</b><small>${esc(a.email || '')}</small></div></div></td>
        ${ALU.nivel ? `<td class="num"><span class="al-nv" title="${a.xp_total.toLocaleString('es-PE')} XP en total">Nvl <b>${a.nivel}</b></span></td><td class="num">${a.codigo || '—'}${a.codigo && puedeTab('regalos') ? ` <button class="al-rg" type="button" data-rg="${a.codigo}" title="Darle un regalo" aria-label="Darle un regalo"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 21V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg></button>` : ''}</td>` : ''}
        <td class="al-car">${esc(a.carrera || '—')}</td>
        <td class="num"><span class="al-racha ${a.hoy >= 10 ? 'on' : ''}">${icono}${a.actual}</span></td>
        <td class="num">${a.mejor}</td>
        <td class="num">${a.hoy}</td>
        <td><span class="al-ult${a.dias === 0 ? ' hoy' : ''}" title="Último día que cumplió: ${alFecha(a.ultima)}">${alHace(a.dias)}</span></td>
        ${ALU.progreso ? `<td class="num">${a.practicas}</td><td class="num">${a.practicas ? a.promedio + '%' : '—'}</td><td class="num">${a.falladas}</td>` : ''}
        ${ALU.extras.map(x => { const v = (a.extra || {})[x.id]; return `<td>${v == null || v === '' ? '—' : esc(v)}</td>`; }).join('')}
      </tr>`;
    }).join('')}</tbody></table></div>`;
}

$('aluBuscar').addEventListener('input', renderAlumnos);
$('aluEstado').addEventListener('click', e => { const b = e.target.closest('[data-est]'); if (b) { ALU.estado = b.dataset.est; renderAlumnos(); } });
$('aluCarrera').addEventListener('change', e => { ALU.carrera = e.target.value; renderAlumnos(); });
$('aluOrden').addEventListener('change', e => { ALU.orden = e.target.value; renderAlumnos(); });
// 🎁 junto al ID: abre Regalos con ese alumno
$('aluList').addEventListener('click', e => {
  const b = e.target.closest('[data-rg]');
  if (!b) return;
  location.hash = 'regalos=' + b.dataset.rg;
  document.querySelector('.tab[data-tab="regalos"]').click();
});
$('aluRecargar').addEventListener('click', () => cargarAlumnos(true));
