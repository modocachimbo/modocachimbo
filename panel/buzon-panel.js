/* =========================================================
   Panel · Buzón (Web) — solo admin
   Escribe un mensaje que llega al Buzón de los alumnos (assets/buzon.js):
   para todos, para un alumno (ID de 5 dígitos) o para un clan (código de
   4 letras), en la pestaña Avisos o Sistema, con premio opcional
   (XP, corazones, diamantes o rayos) que el alumno recoge.
   Abajo, lo enviado: cuántos lo leyeron y recogieron, y «Quitar».
   Los alumnos solo leen (no responden).
   Datos: supabase/202-buzon.sql (buzon_enviar, buzon_enviados, buzon_quitar).
   Regalos (Panel → Regalos) y compras (Panel → Yape) llegan solos a Sistema.
   ========================================================= */
const BZ = { para: 'todos', tab: 'aviso', premio: '', cant: 50, dias: 0, enviando: false, seguro: false, lista: null };
const BZ_PREMIOS = { '': ['Sin premio', ''], xp: ['XP', '#FFC800', [50, 100, 250, 500]], corazones: ['Corazones', '#FF4B5E', [1, 3, 5, 10]], diamantes: ['Diamantes', '#C64DF0', [20, 50, 100, 300]], rayos: ['Rayos', '#2FA8FF', [10, 20, 50, 100]] };

(function estilosBuzon() {
  const st = document.createElement('style');
  st.textContent = `
  .bz-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 22px; align-items: start; }
  @media (max-width: 980px) { .bz-grid { grid-template-columns: 1fr; } }
  .bz-card { border: 2px solid #2A2346; border-radius: 18px; background: var(--surface); padding: 6px 18px 18px; }
  .bz-seg { display: flex; flex-wrap: wrap; gap: 8px; }
  .bz-seg button { padding: 9px 14px; border-radius: 12px; border: 2px solid #2A2346; background: #0c0a16; color: var(--text-dim); font: 800 13.5px Nunito, sans-serif; cursor: pointer; }
  .bz-seg button.on { border-color: var(--accent); color: var(--text); background: rgba(198,224,0,.1); }
  .bz-seg button[data-c].on { border-color: var(--c); background: color-mix(in srgb, var(--c) 14%, transparent); }
  .bz-fila { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 10px; }
  .bz-fila .inp { width: 140px; }
  textarea.inp.bz-tx { min-height: 170px; resize: vertical; line-height: 1.5; font-family: Nunito, sans-serif; }
  .bz-cuenta { text-align: right; font-size: 11.5px; color: var(--text-faint); margin-top: 4px; }
  .bz-pie { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 18px; }
  .bz-pie .btn-main.seguro { background: #FF4B5E; color: #fff; box-shadow: 0 4px 0 #8a1020; }
  .bz-msg { font: 800 13.5px Nunito, sans-serif; }
  /* Vista previa: así lo ve el alumno */
  .bz-prev { position: sticky; top: 14px; border: 2px solid #2A2346; border-radius: 16px; background: #13102a; overflow: hidden; }
  .bz-prev-cab { display: flex; align-items: center; gap: 8px; padding: 10px 14px; background: #100d24; border-bottom: 2px solid #2A2346; font: italic 900 20px/1 "Barlow Condensed", sans-serif; text-transform: uppercase; color: #fff; }
  .bz-prev-cab span { padding: 5px 10px; background: var(--accent); color: #141400; clip-path: polygon(0 0,100% 0,calc(100% - 8px) 100%,0 100%); padding-right: 16px; }
  .bz-prev-cab small { margin-left: auto; font: 800 11px Nunito, sans-serif; color: var(--text-faint); text-transform: none; }
  .bz-prev-in { padding: 18px 20px 22px; }
  .bz-prev h3 { margin: 0; padding-bottom: 10px; border-bottom: 2px solid #2A2346; font: italic 900 28px/1.05 "Barlow Condensed", sans-serif; text-transform: uppercase; color: #fff; overflow-wrap: anywhere; }
  .bz-prev .de { margin: 10px 0 14px; font-size: 13px; color: #A99FC8; } .bz-prev .de b { color: var(--accent); }
  .bz-prev .tx { font-size: 14.5px; line-height: 1.55; color: #E6E1F2; overflow-wrap: anywhere; }
  .bz-prev .tx p { margin: 0 0 10px; }
  .bz-prev .pr { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 14px; padding: 12px 14px; border: 2px solid #8a6a12; border-radius: 12px; background: #221b24; font: 700 14px Nunito, sans-serif; }
  .bz-prev .pr b { font: 900 20px Nunito, sans-serif; }
  .bz-prev .pr i { margin-left: auto; font: italic 900 16px "Barlow Condensed", sans-serif; text-transform: uppercase; background: var(--accent); color: #141400; padding: 8px 16px; border-radius: 8px; }
  .bz-env { margin-top: 26px; }
  .bz-env h3 { font: 900 17px Nunito, sans-serif; margin: 0 0 10px; }
  .bz-it { display: flex; gap: 14px; align-items: center; padding: 12px 14px; border: 2px solid #2A2346; border-radius: 14px; background: var(--surface); margin-bottom: 8px; }
  .bz-it > div { flex: 1; min-width: 0; }
  .bz-it b { display: block; font: 900 14.5px Nunito, sans-serif; overflow-wrap: anywhere; }
  .bz-it small { display: block; color: var(--text-dim); font-size: 12.5px; margin-top: 3px; }
  .bz-it .n { text-align: right; font: 800 12.5px Nunito, sans-serif; color: var(--text-dim); white-space: nowrap; }
  .bz-it .n b { display: inline; color: var(--text); }
  .bz-tag { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #2A2346; color: var(--text); font: 800 11px Nunito, sans-serif; margin-right: 4px; }
  @media (max-width: 640px) { .bz-it { flex-wrap: wrap; } .bz-it .n { text-align: left; } }`;
  document.head.appendChild(st);
})();

function bzEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function bzTexto(t) {
  t = bzEsc(String(t || '').replace(/\{nombre\}/gi, 'Rojitas'));
  t = t.replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)»"'])/g, '<a href="$1" target="_blank" rel="noopener" style="color:#7FD7FF">$1</a>');
  return t.split(/\n{2,}/).map(p => p.trim() ? '<p>' + p.replace(/\n/g, '<br>') + '</p>' : '').join('');
}
function bzNom(t) { return t === 'xp' ? 'XP' : BZ_PREMIOS[t][0].toLowerCase(); }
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
      <div class="bz-fila" id="bzCodFila" hidden><input class="inp" id="bzCod" maxlength="5"><span class="hint" id="bzCodHint" style="margin:0"></span></div>
      <label class="fld">Pestaña del buzón</label>
      ${seg('tab', [['aviso', 'Avisos'], ['sistema', 'Sistema']])}
      <label class="fld">Título</label>
      <input class="inp" id="bzTit" maxlength="80" placeholder="Ej.: ¡Bienvenido al ciclo de verano!">
      <label class="fld">Mensaje <span class="hint" style="text-transform:none;letter-spacing:0">escribe {nombre} y saldrá el nombre de cada alumno · deja una línea en blanco para separar párrafos</span></label>
      <textarea class="inp bz-tx" id="bzTx" maxlength="2000" placeholder="Hola, {nombre}:&#10;&#10;Escribe aquí tu aviso, felicitación o recordatorio."></textarea>
      <div class="bz-cuenta" id="bzCuenta">0/2000</div>
      <label class="fld">Premio que trae <span class="hint" style="text-transform:none;letter-spacing:0">el alumno lo recoge con «Recoger»</span></label>
      ${seg('premio', Object.keys(BZ_PREMIOS).map(k => [k, BZ_PREMIOS[k][0], BZ_PREMIOS[k][1]]))}
      <div class="bz-fila" id="bzCantFila" hidden><div class="bz-seg" id="bzCants"></div><input class="inp" id="bzCant" type="number" min="1" max="10000" style="width:110px"></div>
      <label class="fld">Enlace <span class="hint" style="text-transform:none;letter-spacing:0">opcional · sale un botón «Ir ahora»</span></label>
      <input class="inp" id="bzEnlace" maxlength="300" placeholder="Ej.: /simulacro o https://…">
      <label class="fld">Se borra solo</label>
      ${seg('dias', [[0, 'Nunca'], [7, 'En 7 días'], [30, 'En 30 días']])}
      <div class="bz-pie"><button class="btn-main" type="submit" id="bzEnviar">Enviar</button><button class="btn-ghost" type="button" id="bzLimpiar">Limpiar</button><span class="bz-msg" id="bzMsg"></span></div>
    </form>
    <div class="bz-prev" id="bzPrev"></div>
  </div>
  <div class="bz-env"><h3>Enviados</h3><div id="bzLista"><div class="loader">Cargando…</div></div></div>`;
  const f = $('bzForm');
  f.addEventListener('click', e => {
    const b = e.target.closest('.bz-seg button'); if (!b) return;
    const k = b.parentNode.dataset.k;
    if (k) { BZ[k] = k === 'dias' ? +b.dataset.v : b.dataset.v; if (k === 'premio' && BZ.premio) BZ.cant = BZ_PREMIOS[BZ.premio][2][1]; }
    else if (b.dataset.cant) BZ.cant = +b.dataset.cant;
    BZ.seguro = false; bzRefrescar();
  });
  f.addEventListener('input', e => { if (e.target.id === 'bzCant') BZ.cant = Math.max(0, +e.target.value || 0); BZ.seguro = false; bzRefrescar(e.target.id === 'bzCant'); });
  f.addEventListener('submit', e => { e.preventDefault(); bzEnviar(); });
  $('bzLimpiar').addEventListener('click', () => { ['bzTit', 'bzTx', 'bzEnlace', 'bzCod'].forEach(id => $(id).value = ''); Object.assign(BZ, { para: 'todos', tab: 'aviso', premio: '', dias: 0, seguro: false }); $('bzMsg').textContent = ''; bzRefrescar(); });
  bzRefrescar();
}

function bzRefrescar(sinCant) {
  document.querySelectorAll('#bzForm .bz-seg[data-k]').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', String(BZ[s.dataset.k]) === b.dataset.v)));
  $('bzCodFila').hidden = BZ.para === 'todos';
  const cod = $('bzCod');
  cod.placeholder = BZ.para === 'clan' ? 'Ej.: K7PX' : 'Ej.: 12345';
  cod.inputMode = BZ.para === 'clan' ? 'text' : 'numeric';
  $('bzCodHint').textContent = BZ.para === 'clan' ? 'Código del clan (4 letras, sale en su sala). Llega a los que están en el clan.' : 'ID del alumno (5 números, sale en su tarjeta de jugador).';
  $('bzCantFila').hidden = !BZ.premio;
  if (BZ.premio) {
    $('bzCants').innerHTML = BZ_PREMIOS[BZ.premio][2].map(n => `<button type="button" data-cant="${n}" class="${BZ.cant === n ? 'on' : ''}">+${n}</button>`).join('');
    if (!sinCant) $('bzCant').value = BZ.cant;
  }
  $('bzCuenta').textContent = $('bzTx').value.length + '/2000';
  const env = $('bzEnviar');
  env.classList.toggle('seguro', BZ.seguro);
  env.textContent = BZ.seguro ? (BZ.para === 'todos' ? '¿Seguro? Enviar a TODOS' : '¿Seguro? Enviar') : 'Enviar';
  // Vista previa
  const P = BZ_PREMIOS[BZ.premio], tit = $('bzTit').value.trim(), tx = $('bzTx').value, en = $('bzEnlace').value.trim();
  $('bzPrev').innerHTML = `<div class="bz-prev-cab"><span>${BZ.tab === 'aviso' ? 'Avisos' : 'Sistema'}</span>Buzón<small>Así lo ve el alumno</small></div>
    <div class="bz-prev-in"><h3>${bzEsc(tit || 'Título del mensaje')}</h3><div class="de">De: <b>Modo Cachimbo</b> · Ahora</div>
    <div class="tx">${bzTexto(tx) || '<p style="color:#6b6585">Aquí sale tu mensaje.</p>'}</div>
    ${en ? '<p style="margin:8px 0 0"><span class="bz-tag" style="padding:8px 14px;border-radius:8px">Ir ahora ›</span></p>' : ''}
    ${BZ.premio ? `<div class="pr">🎁 Este mensaje trae <b style="color:${P[1]}">+${BZ.cant || 0} ${bzNom(BZ.premio)}</b><i>Recoger</i></div>` : ''}</div>`;
}

async function bzEnviar() {
  if (BZ.enviando) return;
  const msg = $('bzMsg'), tit = $('bzTit').value.trim(), tx = $('bzTx').value.trim(), cod = $('bzCod').value.trim();
  msg.style.color = '#FF6E6E';
  if (!tit) { msg.textContent = 'Falta el título.'; $('bzTit').focus(); return; }
  if (BZ.para !== 'todos' && !cod) { msg.textContent = BZ.para === 'clan' ? 'Falta el código del clan.' : 'Falta el ID del alumno.'; $('bzCod').focus(); return; }
  if (BZ.premio && !(BZ.cant >= 1 && BZ.cant <= 10000)) { msg.textContent = 'La cantidad del premio va de 1 a 10000.'; return; }
  // Primer clic: pide confirmar (sobre todo para «Todos»)
  if (!BZ.seguro) { BZ.seguro = true; msg.textContent = ''; bzRefrescar(); return; }
  BZ.enviando = true; msg.style.color = ''; msg.textContent = 'Enviando…';
  try {
    const c = await MCAuth.listo;
    const r = await c.rpc('buzon_enviar', { p_titulo: tit, p_cuerpo: tx, p_destino: BZ.para, p_codigo: BZ.para === 'todos' ? null : cod,
      p_premio_tipo: BZ.premio || null, p_premio_cant: BZ.premio ? BZ.cant : null, p_dias: BZ.dias || null, p_tipo: BZ.tab, p_enlace: $('bzEnlace').value.trim() || null });
    if (r.error) throw r.error;
    ['bzTit', 'bzTx', 'bzEnlace'].forEach(id => $(id).value = '');
    BZ.seguro = false; bzRefrescar();
    msg.style.color = '#9BE15D'; msg.textContent = '¡Enviado! Ya está en el buzón.';
    if (typeof toast === 'function') toast('Mensaje enviado al buzón');
    bzCargarEnviados();
  } catch (e) {
    BZ.seguro = false; bzRefrescar();
    msg.style.color = '#FF6E6E';
    msg.textContent = /function|does not exist/i.test(e.message || '') ? 'Falta correr supabase/202-buzon.sql en Supabase.' : (e.message || 'No se pudo enviar.');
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
  caja.innerHTML = BZ.lista.map(m => {
    const P = m.premio && BZ_PREMIOS[m.premio.tipo];
    return `<div class="bz-it"><div><b>${bzEsc(m.titulo)}</b>
      <small><span class="bz-tag">${m.tipo === 'aviso' ? 'Avisos' : 'Sistema'}</span><span class="bz-tag">${m.destino === 'todos' ? 'Todos' : m.destino === 'alumno' ? 'Alumno ' + bzEsc(m.para || '') : 'Clan ' + bzEsc(m.para || '')}</span>${P ? `<span class="bz-tag" style="color:${P[1]}">+${m.premio.cantidad} ${bzNom(m.premio.tipo)}</span>` : ''}${bzFecha(m.creado)}${m.vence ? ' · se borra el ' + bzFecha(m.vence) : ''}</small></div>
      <div class="n"><b>${m.leidos}</b> lo leyeron${P ? `<br><b>${m.recogidos}</b> recogieron` : ''}</div>
      <button class="btn-ghost" type="button" data-bz-quitar="${m.id}">Quitar</button></div>`;
  }).join('');
}

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-bz-quitar]'); if (!b) return;
  if (b.dataset.seguro !== '1') { b.dataset.seguro = '1'; b.textContent = '¿Quitar del buzón?'; b.style.color = '#FF6E6E'; return; }
  b.disabled = true;
  const c = await MCAuth.listo;
  const r = await c.rpc('buzon_quitar', { p_id: +b.dataset.bzQuitar });
  if (r.error) { b.disabled = false; if (typeof toast === 'function') toast(r.error.message || 'No se pudo quitar', true); return; }
  if (typeof toast === 'function') toast('Se quitó del buzón de los alumnos');
  bzCargarEnviados();
});
