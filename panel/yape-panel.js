/* =========================================================
   Panel · Recargas Yape
   Los alumnos yapean, suben su captura y escriben el código de seguridad
   (tienda.html). Montos bajos: se aprueban solos (WhatsApp con «No me
   llegó»). Montos altos o raros: «En revisión» + WhatsApp con Aprobar /
   Rechazar (yape.html) + notificación. MacroDroid es opcional.
   SQL: 141-yape-recargas.sql y 142-yape-semiauto.sql.
   Aquí: Aprobar / Rechazar, ver la captura, ver los avisos que llegaron,
   prender o apagar lo automático y la clave para MacroDroid.
   Datos: supabase/141-yape-recargas.sql (yape_admin, yape_resolver, yape_config).
   Pestaña «Códigos de diamantes»: supabase/144-diamantes-codigos.sql.
   ========================================================= */
const YP = { d: null, ver: 'revision', ocupado: false, urls: {}, mes: null, meses: {} };
// «Todas» por mes completo (supabase/172-yape-por-mes.sql). Mes en hora de Lima: 'YYYY-MM'
function ypMesHoy() { return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Lima' }).slice(0, 7); }
function ypMesMover(m, d) { const [y, n] = m.split('-').map(Number), t = new Date(Date.UTC(y, n - 1 + d, 1)); return t.toISOString().slice(0, 7); }
function ypMesNom(m) { const t = new Date(m + '-15T12:00:00'); const s = t.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); }
async function ypCargarMes(m) {
  YP.meses[m] = { cargando: true };
  try {
    const c = await MCAuth.listo; const r = await c.rpc('yape_admin_mes', { p_mes: m });
    if (r.error) throw r.error;
    YP.meses[m] = r.data || { recargas: [] };
  } catch (e) {
    YP.meses[m] = { error: /function|does not exist/i.test(e.message || '') ? 'Falta correr supabase/172-yape-por-mes.sql en Supabase. Mientras, se ven las últimas 80.' : (e.message || 'No se pudo cargar el mes.') };
  }
  if (YP.ver === 'todas' && YP.mes === m) pintarYape();
}
const YP_URL_AVISO = 'https://tvcrhogybfxphpzpjnis.supabase.co/rest/v1/rpc/yape_aviso';
const YP_LLAVE = 'sb_publishable_clm6obUTs_391NA7FGG1YA_-eNuj7dU';

(function estilosYape() {
  const st = document.createElement('style');
  st.textContent = `
  .yp-aj { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-bottom: 18px; }
  .yp-aj .rcard { display: grid; gap: 8px; align-content: start; }
  .yp-aj h3 { margin: 0; font: 900 15px Nunito, sans-serif; }
  .yp-aj p { margin: 0; color: var(--text-dim); font-size: 13px; line-height: 1.45; }
  .yp-md { display: flex; align-items: center; gap: 10px; font: 900 14px Nunito, sans-serif; }
  .yp-md i { width: 12px; height: 12px; border-radius: 50%; background: #FF6E6E; box-shadow: 0 0 0 4px rgba(255,110,110,.15); flex: none; }
  .yp-md.ok i { background: #58CC02; box-shadow: 0 0 0 4px rgba(88,204,2,.18); }
  .yp-clave { display: flex; gap: 8px; align-items: center; }
  .yp-clave button { flex: none; }
  .yp-clave code { display: block; flex: 1; min-width: 0; word-break: break-all; padding: 9px 11px; border-radius: 10px; background: #120e22; border: 1px solid #2A2346; font-size: 12.5px; color: var(--text); }
  .yp-num { display: grid; gap: 8px; }
  .yp-num label { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-dim); }
  .yp-num span { margin-left: auto; color: var(--text); font-weight: 900; }
  .yp-num input, .yp-in { width: 80px; padding: 8px 10px; border-radius: 10px; border: 1px solid #2A2346; background: #120e22; color: var(--text); font: 800 14px Nunito, sans-serif; }
  .yp-in { flex: 1; width: 100%; min-width: 0; }
  .yp-aj > * { min-width: 0; }
  .yp-sub { display: grid; gap: 8px; }
  .yp-sub summary { cursor: pointer; font-size: 13px; color: var(--text-dim); font-weight: 800; }
  .yp-mdro summary { cursor: pointer; list-style: none; }
  .yp-mdro summary::-webkit-details-marker { display: none; }
  .yp-mdro summary::after { content: ' +'; color: var(--text-dim); font-weight: 900; }
  .yp-mdro[open] { display: grid; gap: 8px; grid-column: 1 / -1; }
  .yp-sw { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .yp-sw button { width: 52px; height: 30px; border-radius: 99px; border: 0; background: #3a3260; position: relative; cursor: pointer; flex: none; }
  .yp-sw button::after { content: ''; position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff; transition: left .15s; }
  .yp-sw button.on { background: #58CC02; }
  .yp-sw button.on::after { left: 25px; }
  .yp-cform { display: grid; gap: 10px; margin-bottom: 4px; }
  .yp-cform h3 { margin: 0; font: 900 15px Nunito, sans-serif; }
  .yp-cform p { margin: 0; color: var(--text-dim); font-size: 13px; }
  .yp-cfila { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; }
  .yp-cfila label { display: grid; gap: 4px; font-size: 12px; color: var(--text-dim); font-weight: 800; }
  .yp-cfila select { padding: 8px 10px; border-radius: 10px; border: 1px solid #2A2346; background: #120e22; color: var(--text); font: 800 14px Nunito, sans-serif; }
  .rcard.yp-dc { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; width: 100%; box-sizing: border-box; }
  .yp-usado { flex: none; font: 900 11px Nunito, sans-serif; text-transform: uppercase; letter-spacing: .5px; padding: 4px 11px; border-radius: 99px; color: #58CC02; border: 1px solid rgba(88,204,2,.45); }
  .yp-dc code { font: 900 16px ui-monospace, Menlo, monospace; letter-spacing: 1px; padding: 8px 12px; border-radius: 10px; background: #120e22; border: 1px solid #2A2346; color: #D4F000; }
  .yp-dc.usado code { color: var(--text-faint); text-decoration: line-through; }
  .yp-dc.nuevo { border-color: #D4F000; }
  .yp-ctx { flex: 1; min-width: 160px; font-size: 13.5px; }
  .yp-ctx small { color: var(--text-faint); }
  .yp-card { display: grid; grid-template-columns: 84px 1fr; gap: 14px; }
  .yp-cap { width: 84px; height: 140px; border-radius: 12px; background: #120e22 center/cover; border: 1px solid #2A2346; cursor: zoom-in; display: grid; place-items: center; color: var(--text-faint); font-size: 11px; text-align: center; }
  .yp-info { display: grid; gap: 8px; min-width: 0; }
  .yp-l1 { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .yp-monto { font: 900 22px Nunito, sans-serif; }
  .yp-vd { display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 99px; border: 1px solid; font-size: 12px; font-weight: 900; }
  .yp-mes { display: grid; gap: 8px; margin: 4px 0 14px; padding: 12px 14px; border-radius: 16px; background: var(--surface, #16132a); border: 1px solid var(--border, #2A2346); }
  .yp-mes-nav { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .yp-mes-nav b { font: 900 18px Nunito, sans-serif; }
  .yp-mes-nav button { min-width: 44px; font-size: 20px; padding: 4px 12px; }
  .yp-mes-r { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; font-size: 13.5px; font-weight: 800; color: var(--text-dim); }
  .yp-mes-r .rev { color: #FFC800; } .yp-mes-r .tot b { color: var(--lime, #C6E000); font-size: 16px; }
  .yp-mes-r small { flex-basis: 100%; color: var(--text-faint); font-weight: 700; }
  .yp-monto small { font-size: 13px; color: var(--text-dim); font-weight: 800; }
  .yp-tag { font: 900 11px Nunito, sans-serif; text-transform: uppercase; letter-spacing: .5px; border-radius: 100px; padding: 3px 9px; border: 1px solid; }
  .yp-tag.revision, .yp-tag.esperando { color: #FFC800; border-color: rgba(255,200,0,.4); }
  .yp-tag.aprobada { color: #58CC02; border-color: rgba(88,204,2,.45); }
  .yp-tag.rechazada { color: #FF6E6E; border-color: rgba(255,110,110,.45); }
  .yp-tag.plan { color: #1CB0F6; border-color: rgba(28,176,246,.45); }
  .yp-reg { position: fixed; inset: 0; z-index: 210; background: rgba(5,4,12,.82); display: grid; place-items: center; padding: 16px; overflow: auto; }
  .yp-reg-in { width: min(520px, 100%); background: var(--surface, #17142b); border: 1px solid var(--line, rgba(255,255,255,.1)); border-radius: 20px; padding: 20px; display: grid; gap: 12px; }
  .yp-reg-in h3 { margin: 0; font: 900 20px Nunito, sans-serif; }
  .yp-reg-in p { margin: 0; color: var(--text-faint); font-size: 13px; }
  .yp-reg-quien { font-size: 13.5px; min-height: 1.3em; }
  .yp-reg-quien.ok { color: var(--lime, #C6E000); } .yp-reg-quien.no { color: var(--rosa, #ff6b9a); }
  .yp-reg-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .yp-reg-cap { display: flex; align-items: center; gap: 10px; }
  .yp-reg-cap img { width: 52px; height: 88px; object-fit: cover; border-radius: 8px; border: 1px solid var(--line, rgba(255,255,255,.1)); }
  .yp-reg-pie { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; }
  .yp-borrar-todo { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: space-between; padding: 12px 14px; margin-bottom: 10px; border-radius: 14px; border: 1px dashed rgba(255,107,154,.45); background: rgba(255,107,154,.06); font-size: 13px; color: var(--text-faint); }
  .es-ayudante .yp-bt { display: none; }
  .yp-bt { justify-content: flex-start; margin-top: 18px; }
  .yp-bt span { flex: 1 1 260px; }
  .yp-bt-l { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; font-size: 13.5px; color: var(--text); line-height: 1.4; }
  .yp-bt-l li { padding-left: 20px; position: relative; }
  .yp-bt-l li::before { content: ''; position: absolute; left: 4px; top: 7px; width: 7px; height: 7px; border-radius: 50%; background: #FF6E6E; }
  .yp-bt-l.queda li::before { background: #58CC02; }
  .yp-reg-in h4 { margin: 0; font: 900 13.5px Nunito, sans-serif; }
  .yp-bt-si { background: #D42F2F; color: #fff; border: 0; border-radius: 12px; padding: 11px 18px; font: 900 14px Nunito, sans-serif; cursor: pointer; }
  .yp-bt-si:disabled { opacity: .45; cursor: not-allowed; }
  .yp-dia { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 14px; padding: 10px 4px 2px; margin-top: 6px; border-bottom: 1px solid var(--line, rgba(255,255,255,.08)); }
  .yp-dia:first-child { margin-top: 0; }
  .yp-dia-t { display: flex; align-items: baseline; gap: 8px; }
  .yp-dia-t b { font: 900 17px Nunito, sans-serif; text-transform: capitalize; }
  .yp-dia-t small { color: var(--text-faint); font-size: 12.5px; }
  .yp-dia-n { margin-left: auto; display: flex; flex-wrap: wrap; gap: 6px; font-size: 12.5px; }
  .yp-dia-n span { padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.06); color: var(--text-dim, #c9c3e6); }
  .yp-dia-n .rev { background: rgba(255,184,0,.14); color: #ffc93c; }
  .yp-dia-n .tot b { color: var(--lime, #C6E000); }
  .yp-hora { margin-left: auto; font-size: 12px; color: var(--text-faint); }
  .yp-al { font-size: 13.5px; color: var(--text-dim); overflow-wrap: anywhere; }
  .yp-al b { color: var(--text); }
  .yp-cod { display: inline-flex; gap: 3px; vertical-align: middle; }
  .yp-cod span { display: inline-grid; place-items: center; width: 24px; height: 26px; border-radius: 6px; background: #2A2346; font: 900 14px Nunito, sans-serif; color: var(--text); }
  .yp-avtx { font-size: 12.5px; color: var(--text-dim); padding: 8px 10px; border-radius: 10px; background: #120e22; border: 1px solid #2A2346; overflow-wrap: anywhere; }
  .yp-acc { display: flex; gap: 8px; flex-wrap: wrap; }
  .yp-encorreo { color: #C6E000 !important; }
  .yp-plant { display: flex; gap: 6px; flex-wrap: wrap; }
  .yp-plant button { padding: 6px 10px; border-radius: 99px; border: 2px solid #2A2346; background: #0c0a16; color: var(--text-dim); font: 800 12px Nunito, sans-serif; cursor: pointer; }
  .yp-plant button:hover { color: var(--text); border-color: #3a3260; }
  .yp-plant button.ok { border-color: rgba(88,204,2,.45); color: #9BE15D; }
  .yp-plant button.no { border-color: rgba(255,110,110,.4); color: #FF9A9A; }
  .yp-plant button.on { background: rgba(198,224,0,.12); border-color: var(--accent); color: var(--text); }
  .yp-motivos { margin-top: 10px; display: grid; gap: 8px; padding: 12px; border: 2px solid rgba(255,110,110,.35); border-radius: 12px; background: rgba(255,75,94,.06); }
  .yp-ia { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 12.5px; color: var(--text-dim); }
  .yp-ia b { color: var(--text); }
  .yp-ia .ok { color: var(--lime, #C6E000); }
  .yp-ia .no { color: #FF6E6E; }
  .yp-ia i { font-style: normal; padding: 2px 8px; border-radius: 99px; background: #1D1834; border: 1px solid #2A2346; }
  .yp-ia i.no { border-color: rgba(255,110,110,.5); }
  .yp-acc .rech { color: #FF6E6E; }
  .yp-imp { display: grid; gap: 10px; }
  .yp-imp .fila { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .yp-imp .fila .inp { flex: 1 1 220px; min-width: 0; }
  .yp-imp .pausada { color: #FBBF24; font-weight: 800; }
  .yp-av { display: flex; gap: 12px; align-items: center; }
  .yp-av .yp-avtx { flex: 1; }
  .yp-ver { position: fixed; inset: 0; z-index: 200; background: rgba(5,4,12,.9); display: grid; place-items: center; padding: 16px; cursor: zoom-out; }
  .yp-ver img { display: block; max-width: calc(100vw - 32px); max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); width: auto; height: auto; object-fit: contain; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,.6); }
  /* Modelo 1 (igual que Reportes): franja por estado, etiquetas sólidas */
  html[data-modo="claro"] .yp-card.r1y { --ca: #FFCD00; border-left: 6px solid var(--ca) !important; }
  html[data-modo="claro"] .yp-card.r1y.aprobada { --ca: #16A82B; } html[data-modo="claro"] .yp-card.r1y.rechazada { --ca: #D42F2F; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag { display: inline-flex; align-items: center; gap: 4px; border: 0 !important; border-radius: 8px; padding: 4px 10px; font-size: 11.5px; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag svg { width: 12px; height: 12px; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag.revision, html[data-modo="claro"] .yp-card.r1y .yp-tag.esperando { background: #FFCD00 !important; color: #13322C !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag.aprobada { background: #16A82B !important; color: #fff !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag.rechazada { background: #D42F2F !important; color: #fff !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-tag.plan { background: #0A6EB4 !important; color: #fff !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-acc .rech { color: #D42F2F !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-monto { color: #13322C !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-cod span { background: #F3F4F6 !important; color: #1C1C1C !important; border: 1px solid #E2E4E8; }
  html[data-modo="claro"] .yp-card.r1y .yp-avtx { background: #F7F8FA !important; border-color: #F7F8FA !important; color: #3A3A3A !important; }
  html[data-modo="claro"] .yp-card.r1y .yp-cap { background-color: #F3F4F6 !important; border-color: #E2E4E8 !important; }
  @media (max-width: 560px) { .yp-card { grid-template-columns: 64px 1fr; } .yp-cap { width: 64px; height: 108px; } .yp-hora { margin-left: 0; width: 100%; } }`;
  document.head.appendChild(st);
})();

const ypHora = f => {
  if (!f) return '';
  const ms = Date.now() - new Date(f);
  if (ms < 60e3) return 'hace un momento';
  if (ms < 3600e3) return 'hace ' + Math.round(ms / 60e3) + ' min';
  if (ms < 86400e3) return 'hace ' + Math.round(ms / 3600e3) + ' h';
  return new Date(f).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
};
const ypSol = m => 'S/ ' + (+m || 0).toLocaleString('es-PE', { maximumFractionDigits: 2 });
const ypEst = { esperando: 'Verificando', revision: 'En revisión', aprobada: 'Aprobada', rechazada: 'Rechazada' };

function ypBadge() {
  const n = (YP.d && YP.d.cuenta && YP.d.cuenta.revision) || 0, b = $('badgeYape');
  if (b) { b.hidden = !n; b.textContent = n; }
}

async function cargarYape() {
  const caja = $('ypList');
  caja.innerHTML = '<div class="loader">Cargando…</div>';
  let c;
  try { c = await MCAuth.listo; }
  catch (e) { caja.innerHTML = '<div class="state-msg error">No se pudo conectar con Supabase. Revisa tu internet.</div>'; return; }
  const r = await c.rpc('yape_admin');
  if (r.error) {
    caja.innerHTML = /no autorizado/i.test(r.error.message || '')
      ? '<div class="state-msg error">Solo el administrador puede ver las recargas.</div>'
      : `<div class="state-msg error">${esc(r.error.message || 'No se pudo cargar.')}<br>¿Ya corriste el archivo supabase/141-yape-recargas.sql?</div>`;
    $('ypAjustes').innerHTML = '';
    return;
  }
  YP.d = r.data || {};
  YP.meses = {};   // tras aprobar, rechazar o leer: el mes se vuelve a pedir
  if (String(YP.q || '').trim()) ypBuscarServ();
  ypBadge();
  pintarYape();
}

// Lo que leyó la IA en la captura (supabase/155-yape-lectura-ia.sql), con lo que no coincide en rojo
function ypLectura(x) {
  if (x.ia_pend && x.estado === 'esperando') return '<div class="yp-ia">La IA está leyendo la captura…</div>';
  const L = x.lectura; if (!L) return '';
  if (L.error) return `<div class="yp-ia">IA: <span class="no">no pudo leer (${esc(L.error)})</span></div>`;
  const dig = v => String(v == null ? '' : v).replace(/\D/g, '');
  const m = parseFloat(String(L.monto || '').replace(',', '.'));
  const c = dig(L.codigo), dd = dig(L.destino_digitos);
  const pz = (t, ok) => `<i class="${ok ? '' : 'no'}">${t}</i>`;
  const f = /^\d{4}-\d{2}-\d{2}$/.test(L.fecha || '') ? L.fecha.split('-').reverse().join('/') : '';
  return '<div class="yp-ia"><b>Leído por IA:</b>' +
    pz('S/ ' + (isNaN(m) ? '?' : m.toFixed(2)), !isNaN(m) && Math.abs(m - +x.monto) < .001) +
    pz('Código ' + (c || '?'), c && c === String(x.codigo)) +
    (f ? pz(esc(f) + (L.hora ? ' ' + esc(L.hora) : ''), true) : '') +
    (dd ? pz('A ***' + esc(dd.slice(-3)), true) : L.destinatario ? pz('A ' + esc(L.destinatario), true) : '') +
    (L.operacion ? pz('Op. ' + esc(dig(L.operacion)), true) : '') +
    (L.es_yape === false ? pz('No parece Yape', false) : '') +
    (L.editada === true || L.editada === 'true' ? pz('Posible edición' + (L.senales ? ': ' + esc(String(L.senales).slice(0, 80)) : ''), false) : '') + '</div>';
}
async function ypLeer(b) {
  const id = +b.closest('[data-id]').dataset.id;
  b.disabled = true; const t = b.textContent; b.textContent = 'Leyendo…';
  try {
    const c = await MCAuth.listo;
    const r = await c.functions.invoke('leer-yape', { body: { id, admin: true } });
    if (r.error) {
      let m = r.error.message || 'No se pudo leer';
      try { const j = await r.error.context.json(); if (j && j.error) m = j.error; } catch (e) {}
      throw new Error(/not found|Failed to send|404/i.test(m) ? 'Falta subir la función leer-yape en Supabase.' : m);
    }
    const p = (r.data && r.data.problemas) || [];
    toast(r.data && r.data.lectura && r.data.lectura.error ? 'La IA no pudo leer: ' + r.data.lectura.error : p.length ? 'No coincide: ' + p.join(' · ') : 'La captura coincide.', !!p.length);
    cargarYape();
  } catch (e) { toast(e.message || 'No se pudo leer.', true); b.disabled = false; b.textContent = t; }
}

function pintarYape() {
  const D = YP.d, A = D.ajustes || {}, C = D.cuenta || {};
  const vivo = A.ultimo && Date.now() - new Date(A.ultimo) < 3 * 86400e3;
  $('ypAjustes').innerHTML = `
    <div class="rcard">
      <div class="yp-sw"><h3>Aprobar solas las recargas bajas</h3><button type="button" class="${A.auto ? 'on' : ''}" id="ypAuto" aria-label="Aprobar solas las recargas bajas"></button></div>
      <p>${A.auto ? 'Encendido: hasta el monto de abajo se aprueban al instante y te llega un WhatsApp con «No me llegó» por si acaso. Lo más alto o raro va a revisión.' : 'Apagado: todas las recargas te llegan a revisión.'}</p>
      <div class="yp-num"><label>Aprobar solas hasta <span>S/</span><input id="ypTope" type="number" min="0" max="100" step="1" value="${+A.tope || 0}"></label>
        <label>Máximo por alumno al día <span>S/</span><input id="ypTopeDia" type="number" min="0" max="500" step="1" value="${+A.tope_dia || 0}"></label></div>
      <button class="btn-ghost" type="button" id="ypGuardarTope" style="justify-self:start">Guardar montos</button>
    </div>
    <div class="rcard" style="display:none">
      <div class="yp-sw"><h3>Revisar captura con IA</h3><button type="button" class="${A.ia ? 'on' : ''}" id="ypIa" aria-label="Revisar captura con IA"></button></div>
      <p>${A.ia ? 'Encendido: antes de aprobar sola una compra, la IA lee la captura (monto, código de seguridad, fecha, a quién se yapeó y N.º de operación). Si algo no coincide o la captura ya se usó, pasa a revisión.' : 'Apagado: las compras bajas se aprueban solas sin mirar la captura.'}</p>
      ${A.ia !== undefined ? `<div class="yp-md${A.ia_hoy ? ' ok' : ''}"><i></i>${A.ia_hoy ? A.ia_hoy + ' captura' + (A.ia_hoy === 1 ? '' : 's') + ' leída' + (A.ia_hoy === 1 ? '' : 's') + ' en 24 h' : 'Sin lecturas en 24 h'}</div>` : '<p>Falta correr <b>supabase/155-yape-lectura-ia.sql</b>.</p>'}
    </div>
    <div class="rcard">
      <h3>Avisos a tu celular</h3>
      <div class="yp-md${A.tg || A.wsp ? ' ok' : ''}"><i></i>${A.tg ? 'Telegram conectado' : 'Telegram sin conectar'}${A.wsp ? ' · WhatsApp activo' : ''}</div>
      <p>Te llega un mensaje con enlaces para <b>Aprobar</b>, <b>Rechazar</b> o <b>Quitar</b>.</p>
      <div class="yp-clave"><input id="ypTgToken" class="yp-in" placeholder="${A.tg ? 'Bot guardado · pega otro token para cambiar' : 'Token de tu bot (te lo da @BotFather)'}" aria-label="Token del bot de Telegram"><button class="btn-main" type="button" id="ypTgConectar">Conectar</button></div>
      <button class="btn-ghost" type="button" id="ypWspProbar" style="justify-self:start"${A.tg || A.wsp ? '' : ' disabled'}>Mandarme un mensaje de prueba</button>
      <details class="yp-sub"><summary>WhatsApp (CallMeBot, cuando abra cupos)</summary>
        <div class="yp-clave"><input id="ypWspTel" class="yp-in" value="${esc(A.wsp_tel || '')}" placeholder="+51928030708" aria-label="Tu número de WhatsApp"></div>
        <div class="yp-clave"><input id="ypWspKey" class="yp-in" placeholder="${A.wsp ? 'Clave guardada · pega otra para cambiar' : 'Clave (apikey) de CallMeBot'}" aria-label="Clave de CallMeBot"><button class="btn-ghost" type="button" id="ypWspGuardar">Guardar</button></div>
      </details>
    </div>
    <details class="rcard yp-mdro">
      <summary><h3 style="display:inline">MacroDroid (opcional, solo Android)</h3></summary>
      <div class="yp-md${vivo ? ' ok' : ''}"><i></i>${A.ultimo ? 'Último aviso de Yape: ' + ypHora(A.ultimo) : 'Aún no llegó ningún aviso de Yape'}</div>
      <p>Si tu Yape está en un Android, MacroDroid puede mandar cada «Te yapearon» y así se aprueban solos hasta los montos altos. Datos para la acción «Petición HTTP»:</p>
      <div class="yp-clave"><code>${esc(YP_URL_AVISO)}</code><button class="btn-ghost" type="button" data-copiar="${esc(YP_URL_AVISO)}">Copiar</button></div>
      <div class="yp-clave"><code>apikey: ${esc(YP_LLAVE)}</code><button class="btn-ghost" type="button" data-copiar="${esc(YP_LLAVE)}">Copiar</button></div>
      <div class="yp-clave"><code>{"p_secreto":"${esc(A.secreto || '')}","p_texto":"[notification_title] [notification]"}</code><button class="btn-ghost" type="button" data-copiar='${esc(JSON.stringify({ p_secreto: A.secreto || '', p_texto: '[notification_title] [notification]' }))}'>Copiar</button></div>
      <button class="btn-ghost" type="button" id="ypClave" style="justify-self:start">Cambiar clave secreta</button>
    </details>
    <div class="rcard yp-imp">
      <h3>Por si pasa algo</h3>
      <div class="yp-sw"><b>${A.pausa ? '<span class="pausada">Compras con Yape en pausa</span>' : 'Compras con Yape abiertas'}</b><button type="button" class="${A.pausa ? '' : 'on'}" id="ypPausa" aria-label="Abrir o pausar las compras con Yape"></button></div>
      <p>${A.pausa ? 'Los alumnos ven este aviso antes de yapear, y el botón de WhatsApp.' : 'Apágalo si viajas, si Yape falla o si no puedes revisar pagos. El alumno ve el aviso antes de yapear.'}</p>
      <div class="fila"><input class="inp" id="ypPausaTxt" maxlength="200" value="${esc(A.pausa || '')}" placeholder="Ej.: Volvemos el lunes 8 a. m. Si es urgente, escríbenos." aria-label="Aviso de la pausa">${A.pausa ? '<button class="btn-ghost" type="button" id="ypPausaGuardar">Cambiar aviso</button>' : ''}</div>
      <hr style="border:0;border-top:1px solid var(--line,rgba(255,255,255,.08));margin:4px 0">
      <b>Compensar a todos</b>
      <p style="margin:0">Si la web se cayó o hubo un mantenimiento largo: suma días a todos los accesos activos.</p>
      <div class="fila"><label>Días <input class="inp" id="ypCompDias" type="number" min="1" max="60" value="1" style="width:80px;display:inline-block"></label>
        <label class="pl-sw" style="flex:none"><input type="checkbox" id="ypCompYape" checked> Solo los comprados con Yape</label>
        <button class="btn-main" type="button" id="ypCompensar">Sumar días</button></div>
    </div>`;
  const chip = (v, nom, n) => `<button class="chip${YP.ver === v ? ' on' : ''}" data-v="${v}" type="button">${nom} <span class="c">${n}</span></button>`;
  if (!YP.mes) YP.mes = ypMesHoy();
  const MES = YP.ver === 'todas' ? YP.meses[YP.mes] : null;
  if (YP.ver === 'todas' && !MES) ypCargarMes(YP.mes);
  const porMes = !!(MES && MES.recargas);
  const L = porMes ? MES.recargas.filter(x => !x.oculta) : D.recargas || [];
  $('ypChips').innerHTML = chip('revision', 'En revisión', C.revision || 0) + chip('solas', 'Aprobadas solas', C.solas || 0) + chip('todas', 'Todas', porMes ? L.length : (D.recargas || []).length) + chip('rechazadas', 'Rechazadas', C.rechazadas != null ? C.rechazadas : L.filter(x => x.estado === 'rechazada').length) + chip('vencer', 'Por vencer', typeof FX !== 'undefined' && FX.pv ? FX.pv.filter(x => x.dias >= 0).length : '·') + chip('avisos', 'Avisos de Yape', (D.avisos || []).length) + chip('codigos', 'Códigos de diamantes', YP.cods ? YP.cods.filter(x => !x.usado).length : '·');
  $('ypStats').textContent = `${C.revision || 0} en revisión · ${C.esperando || 0} verificándose ahora.`;
  const caja = $('ypList');
  if (YP.ver === 'codigos') { ypCodigos(); return; }
  if (YP.ver === 'avisos') {
    const V = D.avisos || [];
    caja.innerHTML = V.length ? V.map(v => `<div class="rcard yp-av"><div class="yp-avtx">${esc(v.texto)}</div>
      <div style="text-align:right;flex:none"><b>${v.monto != null ? ypSol(v.monto) : '¿monto?'}</b> · ${v.codigo ? 'código ' + esc(v.codigo) : 'sin código'}<br><small style="color:var(--text-faint)">${ypHora(v.recibido)} · ${v.recarga ? 'usado en #' + v.recarga : 'libre'}</small></div></div>`).join('')
      : '<div class="state-msg">Aún no llegó ningún aviso de Yape. Revisa que MacroDroid esté configurado.</div>';
    return;
  }
  if (YP.ver === 'todas' && (!MES || MES.cargando)) { caja.innerHTML = ypBarraMes(null) + '<div class="loader">Cargando ' + esc(ypMesNom(YP.mes).toLowerCase()) + '…</div>'; return; }
  const barra = YP.ver === 'todas' ? ypBarraMes(MES) : '';
  let F = YP.ver === 'revision' ? L.filter(x => x.estado === 'revision') : YP.ver === 'solas' ? L.filter(x => (x.como === 'confianza' || x.como === 'ia') && x.estado === 'aprobada') : YP.ver === 'rechazadas' ? L.filter(x => x.estado === 'rechazada') : L;
  const q = String(YP.q || '').trim().toLowerCase().replace(/^#/, '');
  const B = q && YP.busq && YP.busq.q.toLowerCase().replace(/^#/, '') === q ? YP.busq : null;
  let cabeza = barra;
  if (q && B && B.lista) {
    F = B.lista;
    cabeza = `<div class="yp-mes"><div class="yp-mes-r"><span>Buscando «${esc(q)}» en <b style="color:#fff">todas las compras</b></span><span class="tot">${F.length}${F.length === 200 ? '+' : ''} ${F.length === 1 ? 'resultado' : 'resultados'}</span></div></div>`;
  } else if (q) {
    F = L.filter(x => [x.apodo, x.email, x.jid, x.id, x.codigo, x.detalle].some(v => String(v == null ? '' : v).toLowerCase().includes(q)));
    cabeza = barra + (B && B.error ? `<div class="state-msg" style="color:#FFC800;padding:8px 0">${esc(B.error)}</div>` : '<div class="state-msg" style="padding:8px 0">Buscando en todas las compras…</div>');
  }
  // Al final de «Todas»: borrar todos los pagos (solo el administrador; SQL 216)
  const pieTodo = YP.ver === 'todas' && !q ? '<div class="yp-borrar-todo yp-bt"><span>Borra las compras aprobadas y rechazadas de <b>todos los meses</b> y las capturas que subieron. Lo que está en revisión no se toca.</span><button class="btn-ghost rech" type="button" id="ypVaciar">Borrar todos los pagos</button></div>' : '';
  if (!F.length) { caja.innerHTML = cabeza + `<div class="state-msg">${B && B.lista ? 'Ninguna compra coincide con «' + esc(q) + '» (busqué en todas).' : porMes ? (q ? 'Ninguna compra de ' + esc(ypMesNom(YP.mes).toLowerCase()) + ' coincide con «' + esc(q) + '».' : (MES.recargas.length ? 'Las compras de ' + esc(ypMesNom(YP.mes).toLowerCase()) + ' se borraron. Arriba queda el total.' : 'No hubo compras en ' + esc(ypMesNom(YP.mes).toLowerCase()) + '.')) : q ? 'Ninguna de las últimas 80 compras coincide con «' + esc(q) + '». Búscalo en Alumnos y fichas.' : YP.ver === 'revision' ? 'No hay recargas por revisar.' : YP.ver === 'solas' ? 'No hay recargas aprobadas solas esta semana.' : YP.ver === 'rechazadas' ? 'No hay compras rechazadas.' : 'Aún no hay recargas.'}</div>` + pieTodo; return; }
  const YP_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17 19 7"/></svg>';
  const tarjeta = x => `<div class="rcard yp-card r1y ${esc(x.estado)}" data-id="${x.id}">
      <div class="yp-cap" data-cap="${esc(x.captura || '')}">${x.captura ? 'Cargando…' : 'Sin captura'}</div>
      <div class="yp-info">
        <div class="yp-l1"><span class="yp-monto">${ypSol(x.monto)} <small>→ ${x.plan ? esc(x.detalle || 'Plan') : (+x.diamantes).toLocaleString('es-PE') + ' diamantes'}</small></span>${x.plan ? '<span class="yp-tag plan">Plan</span>' : ''}
          <span class="yp-tag ${x.estado}">${x.estado === 'aprobada' ? YP_OK : ''}${ypEst[x.estado] || x.estado}${x.como === 'auto' ? ' · verificada' : x.como === 'confianza' ? ' · sola' : x.como === 'ia' ? ' · IA' : x.como === 'admin' ? ' · por ti' : ''}</span>
          <span class="yp-hora">#${x.id} · ${ypHora(x.creado)}</span></div>
        <div class="yp-al"><b>${esc(x.apodo || 'Sin apodo')}</b>${x.jid ? ' · ID ' + x.jid : ''} · ${esc(x.email || '')}</div>
        <div class="yp-al">Código de seguridad: <span class="yp-cod">${String(x.codigo || '').split('').map(d => '<span>' + esc(d) + '</span>').join('')}</span></div>
        ${x.aviso ? `<div class="yp-avtx">Aviso de Yape: ${esc(x.aviso)}</div>` : ''}
        ${x.motivo && x.estado === 'revision' ? `<div class="yp-al">Por qué: <b>${esc(x.motivo)}</b></div>` : ''}
        ${ypLectura(x)}
        ${x.plan && !x.vence && !x.quitado && x.estado === 'aprobada' ? '<div class="yp-al yp-encorreo">Le llegó a su <b>Correo</b> · los días empiezan cuando lo active</div>' : ''}
        ${x.plan && x.vence && x.estado === 'aprobada' ? `<div class="yp-al">${x.quitado ? '<b style="color:var(--rosa,#ff6b9a)">Acceso quitado</b>' : ypVence(x.vence)}</div>` : ''}
        ${x.plan && x.prueba && x.estado === 'revision' ? '<div class="yp-al">Tiene <b>acceso de prueba hasta mañana</b>. Si rechazas, se le quita.</div>' : ''}
        ${x.nota ? `<div class="yp-al">Nota: ${esc(x.nota)}</div>` : ''}
        ${x.estado === 'aprobada' ? '<div class="yp-acc">' + '<button class="btn-ghost" type="button" data-escribir>✉ Enviar mensaje al Correo</button>' + (x.usuario ? '<button class="btn-ghost" type="button" data-ficha="' + esc(x.usuario) + '">Ver ficha</button>' : '') + (x.captura ? '<button class="btn-ghost" type="button" data-leer>' + (x.lectura ? 'Leer otra vez' : 'Leer con IA') + '</button>' : '') + '<button class="btn-ghost rech" type="button" data-yp="quitar">' + (x.como === 'confianza' || x.como === 'ia' ? 'No me llegó · ' : '') + (x.plan ? 'Quitar acceso' : 'Quitar diamantes') + '</button></div>' : ''}
        ${x.estado !== 'aprobada' ? `<div class="yp-acc">
          <button class="btn-main" type="button" data-yp="aprobar">Sí me llegó · Aprobar</button>
          ${x.estado !== 'rechazada' ? '<button class="btn-ghost rech" type="button" data-yp="rechazar">No me llegó · Rechazar</button>' : ''}
          ${x.estado === 'rechazada' ? '<button class="btn-ghost rech" type="button" data-borrar>Borrar</button>' : ''}
          <button class="btn-ghost" type="button" data-escribir>✉ Enviar mensaje al Correo</button>
          ${x.captura ? '<button class="btn-ghost" type="button" data-leer>' + (x.lectura ? 'Leer otra vez' : 'Leer con IA') + '</button>' : ''}
        </div>` : ''}
      </div>
    </div>`;
  // Separado por día (hora de Lima), con el total aprobado de ese día para cuadrar con tu Yape
  const dia = f => new Date(f).toLocaleDateString('en-CA', { timeZone: 'America/Lima' });
  const hoy = dia(Date.now()), ayer = dia(Date.now() - 864e5);
  const grupos = [];
  F.slice().sort((a, b) => new Date(b.creado) - new Date(a.creado)).forEach(x => {
    const d = dia(x.creado), g = grupos[grupos.length - 1];
    if (g && g.d === d) g.l.push(x); else grupos.push({ d, l: [x] });
  });
  const masivo = YP.ver === 'rechazadas' && !q ? `<div class="yp-borrar-todo"><span>Borra la captura y la compra deja de salir aquí. El alumno sigue contando como «tiene una rechazada» 30 días.</span><button class="btn-ghost rech" type="button" id="ypBorrarTodo">Borrar las ${F.length} rechazadas</button></div>` : '';
  caja.innerHTML = cabeza + masivo + grupos.map(g => {
    const ok = g.l.filter(x => x.estado === 'aprobada' && !x.quitado), rev = g.l.filter(x => x.estado === 'revision').length;
    const suma = ok.reduce((t, x) => t + (+x.monto || 0), 0);
    const nom = g.d === hoy ? 'Hoy' : g.d === ayer ? 'Ayer' : new Date(g.d + 'T12:00:00').toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'short' });
    const fecha = new Date(g.d + 'T12:00:00').toLocaleDateString('es-PE', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<div class="yp-dia"><div class="yp-dia-t"><b>${esc(nom)}</b>${g.d === hoy || g.d === ayer ? '<small>' + esc(fecha) + '</small>' : ''}</div>
      <div class="yp-dia-n"><span>${g.l.length} ${g.l.length === 1 ? 'compra' : 'compras'}</span>${rev ? '<span class="rev">' + rev + ' en revisión</span>' : ''}<span class="tot">Aprobado <b>${ypSol(suma)}</b></span></div></div>` + g.l.map(tarjeta).join('');
  }).join('') + pieTodo;
  ypCapturas();
}

// «Vence el 15/12 · en 4 días» (o «Venció hace 2 días») con color según lo que falta
function ypVence(v) {
  const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Lima' });
  const d = Math.round((new Date(v + 'T12:00:00') - new Date(hoy + 'T12:00:00')) / 864e5);
  const f = esc(String(v).split('-').reverse().join('/'));
  const col = d < 0 ? '#9A9A9A' : d === 0 ? '#FF4B4B' : d <= 3 ? '#FF9600' : d <= 7 ? '#FBBF24' : 'var(--lime,#C6E000)';
  const txt = d < 0 ? 'venció hace ' + (-d) + (d === -1 ? ' día' : ' días') : d === 0 ? 'vence HOY' : 'en ' + d + (d === 1 ? ' día' : ' días');
  return (d < 0 ? 'Venció el ' : 'Vence el ') + `<b style="color:${col}">${f}</b> <span class="yp-vd" style="color:${col};border-color:${col}">${txt}</span>`;
}
function ypBarraMes(M) {
  const hoy = ypMesHoy(), R = M && M.resumen;
  return `<div class="yp-mes"><div class="yp-mes-nav"><button class="btn-ghost" type="button" data-mes="-1" aria-label="Mes anterior">‹</button>
      <b>${esc(ypMesNom(YP.mes))}</b>
      <button class="btn-ghost" type="button" data-mes="1" aria-label="Mes siguiente"${YP.mes >= hoy ? ' disabled' : ''}>›</button></div>
    ${M && M.error ? `<div class="yp-mes-r" style="color:#ff8fa3">${esc(M.error)}</div>` : R ? `<div class="yp-mes-r"><span>${R.total} ${R.total === 1 ? 'compra' : 'compras'}</span><span>${R.aprobadas} aprobadas</span>${R.revision ? '<span class="rev">' + R.revision + ' en revisión</span>' : ''}${R.rechazadas ? '<span>' + R.rechazadas + ' rechazadas</span>' : ''}<span class="tot">Entró <b>${ypSol(R.soles)}</b></span><small>Planes ${ypSol(R.planes)} · Diamantes ${ypSol(R.diamantes)}</small></div>` : ''}
  </div>`;
}

// Las capturas son privadas: se piden con un enlace temporal (1 hora)
async function ypCapturas() {
  const cajas = [...document.querySelectorAll('#ypList [data-cap]')].filter(x => x.dataset.cap);
  if (!cajas.length) return;
  const c = await MCAuth.listo;
  const faltan = [...new Set(cajas.map(x => x.dataset.cap).filter(p => !YP.urls[p]))];
  if (faltan.length) {
    const r = await c.storage.from('yape').createSignedUrls(faltan, 3600);
    (r.data || []).forEach(x => { if (x.signedUrl) YP.urls[x.path] = x.signedUrl; });
  }
  cajas.forEach(x => {
    const u = YP.urls[x.dataset.cap];
    if (u) { x.style.backgroundImage = `url('${u}')`; x.textContent = ''; } else x.textContent = 'No se encontró';
  });
}

// Motivos listos para rechazar: van en el mensaje automático del Correo («Tu compra no se aprobó · Motivo: …»)
const YP_MOTIVOS = ['No nos llegó el pago.', 'La captura no se ve bien.', 'El monto no coincide con el precio.', 'El código de seguridad no coincide.', 'La captura ya fue usada en otra compra.'];
function ypMotivos(btn) {
  const card = btn.closest('[data-id]'), acc = btn.closest('.yp-acc');
  if (card.querySelector('.yp-motivos')) return;
  const d = document.createElement('div'); d.className = 'yp-motivos';
  d.innerHTML = '<label class="fld" style="margin:0">¿Por qué la rechazas? <span class="hint" style="text-transform:none;letter-spacing:0">le llega a su Correo como «Tu compra no se aprobó»</span></label>' +
    '<div class="yp-plant">' + YP_MOTIVOS.map((m, i) => `<button type="button" data-mot="${i}"${i ? '' : ' class="on"'}>${esc(m)}</button>`).join('') + '</div>' +
    '<input class="inp" maxlength="140" value="' + esc(YP_MOTIVOS[0]) + '" aria-label="Motivo">' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn-ghost rech" type="button" data-mot-ok>Rechazar y avisar</button><button class="btn-ghost" type="button" data-mot-x>Cancelar</button></div>';
  acc.after(d);
  d.addEventListener('click', e => {
    const m = e.target.closest('[data-mot]');
    if (m) { d.querySelectorAll('[data-mot]').forEach(x => x.classList.toggle('on', x === m)); d.querySelector('input').value = YP_MOTIVOS[+m.dataset.mot]; return; }
    if (e.target.closest('[data-mot-x]')) { d.remove(); return; }
    const ok = e.target.closest('[data-mot-ok]');
    if (ok) ypResolver(+card.dataset.id, false, ok, d.querySelector('input').value.trim() || YP_MOTIVOS[0]);
  });
}

async function ypResolver(id, aprobar, btn, nota) {
  if (YP.ocupado) return;
  if (!aprobar && btn.dataset.yp === 'rechazar' && nota === undefined) { ypMotivos(btn); return; }
  if (!aprobar && nota === undefined && btn.dataset.seguro !== '1') { btn.dataset.seguro = '1'; btn.textContent = '¿Seguro? Toca otra vez'; return; }
  YP.ocupado = true; btn.disabled = true;
  try {
    const c = await MCAuth.listo;
    const r = await c.rpc('yape_resolver', { p_id: id, p_aprobar: aprobar, p_nota: nota || null });
    if (r.error) throw r.error;
    const esPlan = !!btn.closest('.yp-card')?.querySelector('.yp-tag.plan');
    if (nota !== undefined) btn.dataset.yp = 'rechazar';
    toast(aprobar ? (esPlan ? 'Aprobada: el plan le llegó a su Correo' : 'Aprobada: los diamantes ya están en su cuenta') : btn.dataset.yp === 'quitar' ? (esPlan ? 'Se quitó el acceso' : 'Se quitaron los diamantes') : 'Recarga rechazada');
    YP.ocupado = false;
    await cargarYape();
  } catch (e) {
    YP.ocupado = false; btn.disabled = false;
    toast(e.message || 'No se pudo.', true);
  }
}

// ---------- Por si pasa algo (supabase/151-panel-imprevistos.sql) ----------
async function ypPausa(pausar) {
  const t = pausar ? ($('ypPausaTxt').value.trim() || 'Las compras con Yape están en pausa por un rato. Vuelve pronto o escríbenos por WhatsApp.') : '';
  try {
    const c = await MCAuth.listo; const r = await c.rpc('yape_pausa_poner', { p_texto: t });
    if (r.error) throw r.error;
    YP.d.ajustes = Object.assign({}, YP.d.ajustes, { pausa: r.data || null });
    toast(pausar ? 'Compras en pausa: los alumnos ven tu aviso' : 'Compras con Yape abiertas otra vez');
    pintarYape();
  } catch (e) { toast(/could not find|does not exist|schema cache/i.test(e.message || '') ? 'Primero corre supabase/151-panel-imprevistos.sql' : e.message || 'No se pudo.', true); }
}
async function ypCompensar(btn) {
  const dias = parseInt($('ypCompDias').value, 10) || 0, solo = $('ypCompYape').checked;
  if (dias < 1 || dias > 60) { toast('Días: de 1 a 60', true); return; }
  if (btn.dataset.seguro !== '1') { btn.dataset.seguro = '1'; btn.textContent = `¿Sumar ${dias} día${dias === 1 ? '' : 's'} a todos? Toca otra vez`; return; }
  btn.disabled = true;
  try {
    const c = await MCAuth.listo; const r = await c.rpc('accesos_compensar', { p_dias: dias, p_solo_yape: solo });
    if (r.error) throw r.error;
    toast(`Listo: se sumaron ${dias} día${dias === 1 ? '' : 's'} a ${r.data} acceso${r.data === 1 ? '' : 's'}`);
    await cargarYape();
  } catch (e) { btn.disabled = false; btn.dataset.seguro = ''; btn.textContent = 'Sumar días'; toast(/could not find|does not exist|schema cache/i.test(e.message || '') ? 'Primero corre supabase/151-panel-imprevistos.sql' : e.message || 'No se pudo.', true); }
}
// Buscar en TODAS las compras (supabase/173-yape-buscar.sql), no solo en las de la pantalla
let ypBuscaT = 0;
async function ypBuscarServ() {
  const q = String(YP.q || '').trim();
  if (!q.replace(/^#/, '')) return;
  try {
    const c = await MCAuth.listo; const r = await c.rpc('yape_admin_buscar', { p_q: q });
    if (r.error) throw r.error;
    YP.busq = { q, lista: r.data || [] };
  } catch (e) { YP.busq = { q, error: /function|does not exist/i.test(e.message || '') ? 'Para buscar en todas las compras falta correr supabase/173-yape-buscar.sql. Mientras, busco solo en las de la pantalla.' : (e.message || 'No se pudo buscar.') }; }
  if (String(YP.q || '').trim() === q) pintarYape();
}
document.addEventListener('input', e => { if (e.target.id === 'ypBuscar') { YP.q = e.target.value; clearTimeout(ypBuscaT); if (YP.q.trim().replace(/^#/, '').length >= 1) ypBuscaT = setTimeout(ypBuscarServ, 350); pintarYape(); const s = $('ypBuscar'); if (s && document.activeElement !== s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } } });

// ---------- Códigos de diamantes (supabase/144-diamantes-codigos.sql) ----------
// Javier crea un código, se lo pasa al alumno por WhatsApp y el alumno lo canjea en la Tienda
// («Canjear código»). Funciona también dentro de la app de Play Store.
async function ypCodigos(nuevos) {
  const caja = $('ypList');
  if (!YP.cods) {
    caja.innerHTML = '<div class="loader">Cargando…</div>';
    try {
      const c = await MCAuth.listo; const r = await c.rpc('diamantes_codigos_admin');
      if (r.error) throw r.error;
      YP.cods = r.data || [];
    } catch (e) { caja.innerHTML = `<div class="state-msg error">${esc(e.message || 'No se pudo cargar.')}<br>¿Ya corriste el archivo supabase/144-diamantes-codigos.sql?</div>`; return; }
    if (YP.ver !== 'codigos') return;
    const ch = document.querySelector('#ypChips [data-v="codigos"] .c'); if (ch) ch.textContent = YP.cods.filter(x => !x.usado).length;
  }
  const N = new Set(nuevos || []);
  caja.innerHTML = `<div class="rcard yp-cform">
      <h3>Crear código</h3>
      <div class="yp-cfila">
        <label>Diamantes<select id="ypcDia">${[50, 110, 300, 650, 1050, 2000].map(n => `<option value="${n}"${n === 300 ? ' selected' : ''}>${n.toLocaleString('es-PE')}</option>`).join('')}<option value="otro">Otro…</option></select></label>
        <label id="ypcOtroL" hidden>Cantidad<input id="ypcOtro" type="number" min="1" max="100000" class="yp-in"></label>
        <label>Cuántos<input id="ypcCuantos" type="number" min="1" max="50" value="1" class="yp-in" style="width:70px"></label>
        <label style="flex:1;min-width:160px">Nota (opcional)<input id="ypcNota" class="yp-in" maxlength="80" placeholder="Ej.: Ana, Yape S/ 5"></label>
        <button class="btn-main" type="button" id="ypcCrear">Crear</button>
      </div>
      <p>El alumno lo escribe en <b>Tienda → Consigue diamantes → Canjear código</b>. Cada código sirve una sola vez.</p>
    </div>` +
    (YP.cods.length ? YP.cods.map(x => `<div class="rcard yp-dc${x.usado ? ' usado' : ''}${N.has(x.codigo) ? ' nuevo' : ''}">
      <code>${esc(x.codigo)}</code>
      <div class="yp-ctx"><b>${(+x.diamantes).toLocaleString('es-PE')} diamantes</b>${x.nota ? ' · ' + esc(x.nota) : ''}<br>
        <small>${x.usado ? 'Canjeado por ' + esc(x.apodo || 'un alumno') + (x.jid ? ' · ID ' + x.jid : '') + ' · ' + ypHora(x.usado) : 'Sin usar · creado ' + ypHora(x.creado)}</small></div>
      ${x.usado ? '<span class="yp-usado">Usado</span>' : `<button class="btn-ghost" type="button" data-ccopiar="${esc(x.codigo)}" data-cdia="${x.diamantes}">Copiar mensaje</button><button class="btn-ghost" type="button" data-cborrar="${esc(x.codigo)}" style="color:#ff8aa0">Borrar</button>`}
    </div>`).join('') : '<div class="state-msg">Aún no creaste códigos.</div>');
}
const ypcMensaje = (cod, n) => `Tu código de ${(+n).toLocaleString('es-PE')} diamantes: ${cod}\nCanjéalo en Modo Cachimbo: Tienda → Consigue diamantes → Canjear código.`;
async function ypcRpc(fn, args) {
  const c = await MCAuth.listo; const r = await c.rpc(fn, args);
  if (r.error) throw r.error; return r.data;
}
document.addEventListener('change', e => { if (e.target.id === 'ypcDia') $('ypcOtroL').hidden = e.target.value !== 'otro'; });
document.addEventListener('click', async e => {
  if (!e.target.closest('#tab-yape')) return;
  const cr = e.target.closest('#ypcCrear');
  if (cr) {
    const n = $('ypcDia').value === 'otro' ? +$('ypcOtro').value : +$('ypcDia').value;
    if (!(n >= 1)) { toast('Escribe cuántos diamantes', true); return; }
    cr.disabled = true;
    try {
      const l = await ypcRpc('diamantes_codigos_crear', { p_diamantes: n, p_cuantos: Math.max(1, Math.min(50, +$('ypcCuantos').value || 1)), p_nota: $('ypcNota').value.trim() || null });
      YP.cods = null; await ypCodigos(l);
      if (l && l.length === 1) navigator.clipboard.writeText(ypcMensaje(l[0], n)).then(() => toast('Código creado y mensaje copiado. Pégalo en WhatsApp.'), () => toast('Código creado'));
      else toast((l || []).length + ' códigos creados');
    } catch (er) { cr.disabled = false; toast(er.message || 'No se pudo crear.', true); }
    return;
  }
  const cp = e.target.closest('[data-ccopiar]');
  if (cp) { navigator.clipboard.writeText(ypcMensaje(cp.dataset.ccopiar, cp.dataset.cdia)).then(() => toast('Mensaje copiado. Pégalo en WhatsApp.'), () => toast('No se pudo copiar', true)); return; }
  const bo = e.target.closest('[data-cborrar]');
  if (bo) {
    if (bo.dataset.seguro !== '1') { bo.dataset.seguro = '1'; bo.textContent = '¿Seguro?'; return; }
    try { await ypcRpc('diamantes_codigos_borrar', { p_codigo: bo.dataset.cborrar }); YP.cods = null; ypCodigos(); toast('Código borrado'); }
    catch (er) { toast(er.message || 'No se pudo borrar.', true); }
  }
});

async function ypConfig(p) {
  try {
    const c = await MCAuth.listo;
    const r = await c.rpc('yape_config', { p });
    if (r.error) throw r.error;
    YP.d = r.data || YP.d; pintarYape();
  } catch (e) { toast(e.message || 'No se pudo guardar.', true); throw e; }
}

document.addEventListener('click', e => {
  if (!e.target.closest('#tab-yape') && !e.target.closest('.yp-ver')) return;
  const v = e.target.closest('.yp-ver'); if (v) { v.remove(); return; }
  const ch = e.target.closest('#ypChips .chip');
  // «Por vencer» abre la sección Por vencer (con WhatsApp y Alargar), que ya incluye los planes de Yape
  if (ch && ch.dataset.v === 'vencer') { const t = document.querySelector('.tab[data-tab="porvencer"]'); if (t) t.click(); return; }
  if (ch) { YP.ver = ch.dataset.v; pintarYape(); return; }
  const mb = e.target.closest('[data-mes]'); if (mb) { const m = ypMesMover(YP.mes || ypMesHoy(), +mb.dataset.mes); if (m <= ypMesHoy()) { YP.mes = m; pintarYape(); } return; }
  const fi = e.target.closest('[data-ficha]');
  if (fi) { if (typeof abrirFicha === 'function') abrirFicha(fi.dataset.ficha); return; }
  if (e.target.closest('#ypPausa')) { ypPausa(!(YP.d.ajustes || {}).pausa); return; }
  if (e.target.closest('#ypPausaGuardar')) { ypPausa(true); return; }
  const cp2 = e.target.closest('#ypCompensar'); if (cp2) { ypCompensar(cp2); return; }
  if (e.target.closest('#ypRegistrar')) { ypRegistrar(); return; }
  const br = e.target.closest('[data-borrar]'); if (br) { ypBorrar([+br.closest('[data-id]').dataset.id], br); return; }
  const bt = e.target.closest('#ypBorrarTodo'); if (bt) { ypBorrar((YP.d.recargas || []).filter(x => x.estado === 'rechazada').map(x => x.id), bt); return; }
  const vt = e.target.closest('#ypVaciar'); if (vt) { ypVaciar(vt); return; }
  const lr = e.target.closest('[data-leer]'); if (lr) { ypLeer(lr); return; }
  if (e.target.closest('#ypIa')) { ypConfig({ ia: !(YP.d.ajustes || {}).ia }).catch(() => {}); return; }
  const b = e.target.closest('[data-yp]');
  if (b) { ypResolver(+b.closest('[data-id]').dataset.id, b.dataset.yp === 'aprobar', b); return; }
  if (e.target.closest('#ypGuardarTope')) { ypConfig({ tope: +$('ypTope').value || 0, tope_dia: +$('ypTopeDia').value || 0 }).then(() => toast('Montos guardados'), () => {}); return; }
  if (e.target.closest('#ypWspGuardar')) {
    const p = { wsp_tel: $('ypWspTel').value.trim() }; const k = $('ypWspKey').value.trim(); if (k) p.wsp_key = k;
    ypConfig(p).then(() => toast('WhatsApp guardado'), () => {}); return;
  }
  if (e.target.closest('#ypTgConectar')) { ypTelegram(e.target.closest('#ypTgConectar')); return; }
  if (e.target.closest('#ypWspProbar')) { ypConfig({ probar: true }).then(() => toast('Mensaje de prueba enviado. Revisa tu celular.'), () => {}); return; }
  const cap = e.target.closest('.yp-cap');
  if (cap && YP.urls[cap.dataset.cap]) { const o = document.createElement('div'); o.className = 'yp-ver'; o.innerHTML = `<img src="${YP.urls[cap.dataset.cap]}" alt="Captura del Yape">`; document.body.appendChild(o); return; }
  const cp = e.target.closest('[data-copiar]');
  if (cp) { navigator.clipboard.writeText(cp.dataset.copiar).then(() => toast('Copiado'), () => toast('No se pudo copiar', true)); return; }
  if (e.target.closest('#ypAuto')) { ypConfig({ auto: !(YP.d.ajustes || {}).auto }).catch(() => {}); return; }
  const cl = e.target.closest('#ypClave');
  if (cl) {
    if (cl.dataset.seguro !== '1') { cl.dataset.seguro = '1'; cl.textContent = 'Tendrás que cambiarla en MacroDroid. ¿Seguro?'; return; }
    ypConfig({ nueva_clave: true }).catch(() => {}); return;
  }
  if (e.target.closest('#ypRecargar')) cargarYape();
});

// Número rojo en el menú apenas entras al panel (y cada 2 minutos)
(function ypContar() {
  async function contar() {
    try {
      if (!window.MCAuth || !MCAuth.usuario()) return;
      const c = await MCAuth.listo;
      const r = await c.rpc('yape_admin');
      if (!r.error) { YP.d = r.data; ypBadge(); }
    } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', () => { setTimeout(contar, 2500); setInterval(contar, 120e3); });
})();

// Telegram: con el token del bot, busca tu chat (después de que le escribiste al bot) y lo guarda
async function ypTelegram(btn) {
  const tok = $('ypTgToken').value.trim();
  if (!/^\d+:[\w-]{20,}$/.test(tok)) { toast('Pega el token completo que te dio @BotFather (números, dos puntos y letras).', true); return; }
  btn.disabled = true; btn.textContent = 'Buscando…';
  try {
    const yo = await (await fetch(`https://api.telegram.org/bot${tok}/getMe`)).json();
    if (!yo.ok) throw new Error('Ese token no es válido. Cópialo otra vez de @BotFather.');
    const up = await (await fetch(`https://api.telegram.org/bot${tok}/getUpdates`)).json();
    const msgs = (up.result || []).map(u => u.message || u.edited_message).filter(m => m && m.chat && m.chat.type === 'private');
    if (!msgs.length) throw new Error(`Abre tu bot @${yo.result.username} en Telegram, toca INICIAR (o escríbele «hola») y vuelve a tocar Conectar.`);
    const chat = msgs[msgs.length - 1].chat;
    await ypConfig({ tg_token: tok, tg_chat: String(chat.id), probar: true });
    toast('Telegram conectado. Te mandé un mensaje de prueba.');
  } catch (e) {
    toast(e.message && !/Failed to fetch|NetworkError/i.test(e.message) ? e.message : 'No se pudo hablar con Telegram. Revisa tu internet.', true);
  } finally { if (document.body.contains(btn)) { btn.disabled = false; btn.textContent = 'Conectar'; } }
}

// ---------- Registrar una compra a mano (el alumno te mandó la captura por WhatsApp) · supabase/158 ----------
const YP_QUE = [
  ['total:semanal', 'Plan Leyenda · 1 semana'], ['area:semanal', 'Plan Amatista · 1 semana'],
  ['total:quince', 'Plan Leyenda · 2 semanas'], ['area:quince', 'Plan Amatista · 2 semanas'],
  ['total:mes', 'Plan Leyenda · 1 mes'], ['total:ciclo', 'Plan Leyenda · 3 meses'],
  ['area:mes', 'Plan Amatista · 1 mes'], ['area:ciclo', 'Plan Amatista · 3 meses'],
  ['descarga:p3', 'Descargas PDF · 3 al día'], ['descarga:p7', 'Descargas PDF · 7 al día'], ['descarga:p12', 'Descargas PDF · 12 al día'],
  ['d:0', '50 diamantes · S/ 1'], ['d:1', '110 diamantes · S/ 2'], ['d:2', '300 diamantes · S/ 5'], ['d:3', '650 diamantes · S/ 10'], ['d:4', '1 050 diamantes · S/ 15'], ['d:5', '2 000 diamantes · S/ 25']
];
const YP_AREAS = [['matematica', 'Matemática'], ['ciencia-tecnologia', 'Ciencia y Tecnología'], ['comunicacion', 'Comunicación'], ['ciencias-sociales', 'Ciencias Sociales']];
function ypRegistrar() {
  const o = document.createElement('div'); o.className = 'yp-reg';
  o.innerHTML = `<form class="yp-reg-in" autocomplete="off">
    <h3>Registrar compra</h3>
    <p>Para cuando el alumno te manda la captura por WhatsApp. Se activa al instante, como si la hubieras aprobado.</p>
    <div><label class="fld">ID del alumno <span class="hint">5 números, sale en su perfil</span></label>
      <input class="inp" name="jid" inputmode="numeric" maxlength="5" placeholder="Ej.: 33517" required>
      <div class="yp-reg-quien"></div></div>
    <div><label class="fld">Qué compró</label>
      <select class="inp" name="que">${YP_QUE.map(q => `<option value="${q[0]}">${esc(q[1])}</option>`).join('')}</select></div>
    <div name="areaBox" hidden><label class="fld">Área</label>
      <select class="inp" name="area">${YP_AREAS.map(a => `<option value="${a[0]}">${esc(a[1])}</option>`).join('')}</select></div>
    <div class="yp-reg-dos">
      <div><label class="fld">Monto que pagó (S/) <span class="hint">vacío = precio normal</span></label><input class="inp" name="monto" inputmode="decimal" placeholder="Precio normal"></div>
      <div><label class="fld">Código de seguridad <span class="hint">opcional</span></label><input class="inp" name="codigo" inputmode="numeric" maxlength="3" placeholder="3 números"></div>
    </div>
    <div><label class="fld">Captura <span class="hint">opcional · la IA la lee y avisa si ya se usó</span></label>
      <div class="yp-reg-cap"><input class="inp" type="file" name="cap" accept="image/*"><img hidden alt=""></div></div>
    <div><label class="fld">Nota <span class="hint">opcional</span></label><input class="inp" name="nota" maxlength="200" placeholder="Ej.: me escribió por WhatsApp"></div>
    <div class="yp-reg-pie"><button class="btn-ghost" type="button" data-cerrar>Cancelar</button><button class="btn-main" type="submit">Registrar y activar</button></div>
  </form>`;
  document.body.appendChild(o);
  const f = o.querySelector('form'), quien = o.querySelector('.yp-reg-quien'), areaBox = o.querySelector('[name=areaBox]');
  let alumno = null, tq = 0;
  const cerrar = () => o.remove();
  o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-cerrar]')) cerrar(); });
  f.que.addEventListener('change', () => { areaBox.hidden = !f.que.value.startsWith('area:'); });
  f.jid.addEventListener('input', () => {
    f.jid.value = f.jid.value.replace(/\D/g, ''); alumno = null; quien.className = 'yp-reg-quien'; quien.textContent = '';
    clearTimeout(tq); if (f.jid.value.length !== 5) return;
    quien.textContent = 'Buscando…';
    tq = setTimeout(async () => {
      try {
        const c = await MCAuth.listo; const { data, error } = await c.rpc('yape_admin_alumno', { p_jid: +f.jid.value });
        if (error) throw error;
        if (!data) { quien.className = 'yp-reg-quien no'; quien.textContent = 'No hay ningún alumno con ese ID.'; return; }
        alumno = data; quien.className = 'yp-reg-quien ok'; quien.textContent = (data.apodo || 'Sin apodo') + ' · ' + (data.email || '');
      } catch (e) { quien.className = 'yp-reg-quien no'; quien.textContent = /yape_admin_alumno|function/i.test(e.message || '') ? 'Falta correr el SQL 158 en Supabase.' : 'No se pudo buscar.'; }
    }, 350);
  });
  f.cap.addEventListener('change', () => { const im = o.querySelector('.yp-reg-cap img'), fl = f.cap.files[0]; if (fl) { im.src = URL.createObjectURL(fl); im.hidden = false; } else im.hidden = true; });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!alumno) { toast('Pon un ID de alumno válido.', true); f.jid.focus(); return; }
    const cod = f.codigo.value.replace(/\D/g, '');
    if (cod && cod.length !== 3) { toast('El código de seguridad tiene 3 números.', true); return; }
    const [a, b] = f.que.value.split(':');
    const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Registrando…';
    try {
      const c = await MCAuth.listo;
      let captura = null;
      if (f.cap.files[0]) {
        const blob = await ypAchicar(f.cap.files[0]);
        const { data: s } = await c.auth.getSession();
        const ruta = s.session.user.id + '/admin-' + Date.now() + '.jpg';
        const up = await c.storage.from('yape').upload(ruta, blob, { contentType: 'image/jpeg', upsert: false });
        if (up.error) throw up.error;
        captura = ruta;
      }
      const p = { jid: f.jid.value, codigo: cod, captura, monto: f.monto.value.trim(), nota: f.nota.value.trim() };
      if (a === 'd') Object.assign(p, { tipo: 'diamantes', paquete: +b }); else Object.assign(p, { tipo: 'plan', plan: a, periodo: b, area: f.area.value });
      const { data, error } = await c.rpc('yape_admin_registrar', { p });
      if (error) throw error;
      cerrar();
      toast('Compra #' + data.id + ' registrada y activada para ' + (alumno.apodo || 'el alumno') + '.');
      if (captura) {
        // La IA la lee para anotar el N.º de operación y avisar si esa captura ya se usó
        const r = await c.functions.invoke('leer-yape', { body: { id: data.id, admin: true } }).catch(() => null);
        const pr = r && r.data && r.data.problemas || [];
        if (pr.length) toast('Ojo con la captura: ' + pr.join(' · '), true);
      }
      cargarYape();
    } catch (er) {
      const m = String(er && er.message || '');
      toast(/yape_id/.test(m) ? 'No hay ningún alumno con ese ID.' : /yape_monto/.test(m) ? 'Revisa el monto.' : /yape_plan|yape_paquete/.test(m) ? 'Ese plan no está a la venta ahora.' : /yape_admin_registrar|function/i.test(m) ? 'Falta correr el SQL 158 en Supabase.' : 'No se pudo registrar: ' + m, true);
      btn.disabled = false; btn.textContent = 'Registrar y activar';
    }
  });
  setTimeout(() => f.jid.focus(), 50);
}
// Achica la captura igual que la página de compra (máx. 1280 px, JPG)
function ypAchicar(file) {
  return new Promise((ok, mal) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1280 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      cv.toBlob(b => b ? ok(b) : mal(new Error('imagen')), 'image/jpeg', .82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('No se pudo abrir la imagen')); };
    img.src = url;
  });
}

// ---------- Borrar compras rechazadas (y su captura) · supabase/159 ----------
async function ypBorrar(ids, b) {
  if (!ids.length) return;
  const n = ids.length;
  if (!confirm(n === 1 ? '¿Borrar esta compra rechazada y su captura? No se puede deshacer.' : '¿Borrar las ' + n + ' compras rechazadas y sus capturas? No se puede deshacer.')) return;
  const t = b.textContent; b.disabled = true; b.textContent = 'Borrando…';
  try {
    const c = await MCAuth.listo;
    const { data, error } = await c.rpc('yape_borrar', { p_ids: ids });
    if (error) throw error;
    const caps = (data && data.capturas) || [];
    if (caps.length) { const r = await c.storage.from('yape').remove(caps); if (r.error) console.warn('Capturas', r.error); caps.forEach(p => delete YP.urls[p]); }
    toast((data.borradas === 1 ? '1 compra borrada' : data.borradas + ' compras borradas') + (caps.length ? ' · ' + caps.length + (caps.length === 1 ? ' captura' : ' capturas') + ' liberada' + (caps.length === 1 ? '' : 's') : ''));
    cargarYape();
  } catch (e) {
    toast(/yape_borrar|function/i.test(e.message || '') ? 'Falta correr el SQL 159 en Supabase.' : 'No se pudo borrar: ' + (e.message || ''), true);
    b.disabled = false; b.textContent = t;
  }
}

// ---------- Borrar TODOS los pagos y sus capturas · supabase/216 ----------
const ypFalta216 = e => /yape_borrar_todo|schema cache|does not exist/i.test(e.message || '') ? 'Falta correr supabase/216-yape-borrar-todo.sql en Supabase.' : /no autorizado/i.test(e.message || '') ? 'Solo el administrador puede borrar todos los pagos.' : 'No se pudo borrar: ' + (e.message || '');
async function ypVaciar(b) {
  let c, V;
  b.disabled = true;
  try {
    c = await MCAuth.listo; const r = await c.rpc('yape_borrar_todo_ver');
    if (r.error) throw r.error;
    V = r.data;
  } catch (e) { toast(ypFalta216(e), true); return; } finally { b.disabled = false; }
  const pl = (n, uno, mas) => (+n).toLocaleString('es-PE') + ' ' + (+n === 1 ? uno : mas);
  if (!(V.aprobadas + V.rechazadas + V.capturas)) { toast('No hay pagos ni capturas por borrar.'); return; }
  const mb = V.peso / 1048576;
  const o = document.createElement('div'); o.className = 'yp-reg';
  o.innerHTML = `<form class="yp-reg-in" role="dialog" aria-modal="true" aria-label="Borrar todos los pagos" autocomplete="off">
    <h3>¿Borrar todos los pagos?</h3>
    <h4>Se borra para siempre</h4>
    <ul class="yp-bt-l"><li>${pl(V.aprobadas, 'compra aprobada', 'compras aprobadas')} y ${pl(V.rechazadas, 'rechazada', 'rechazadas')}</li>
      <li>${pl(V.capturas, 'captura', 'capturas')}${mb >= .1 ? ' (' + mb.toFixed(1) + ' MB)' : ''}</li></ul>
    <h4>No cambia</h4>
    <ul class="yp-bt-l queda"><li>Los planes, diamantes y días por referidos de tus alumnos</li>
      ${V.pendientes ? `<li>${pl(V.pendientes, 'compra por revisar, con su captura', 'compras por revisar, con sus capturas')}</li>` : ''}
      <li>El total que entró cada mes</li></ul>
    <div><label class="fld" for="ypVaciarTxt">Escribe BORRAR para confirmar</label><input class="inp" id="ypVaciarTxt" autocapitalize="characters" spellcheck="false"></div>
    <div class="yp-reg-pie"><button class="btn-ghost" type="button" data-cerrar>Cancelar</button><button class="yp-bt-si" type="submit" disabled>Borrar todo</button></div>
  </form>`;
  document.body.appendChild(o);
  const f = o.querySelector('form'), tx = o.querySelector('input'), si = o.querySelector('.yp-bt-si');
  let yendo = false;
  o.addEventListener('click', e => { if (!yendo && (e.target === o || e.target.closest('[data-cerrar]'))) o.remove(); });
  o.addEventListener('keydown', e => { if (e.key === 'Escape' && !yendo) o.remove(); });
  tx.addEventListener('input', () => { si.disabled = tx.value.trim().toUpperCase() !== 'BORRAR'; });
  tx.focus();
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (yendo || si.disabled) return;
    yendo = true; si.disabled = true; si.textContent = 'Borrando…';
    try {
      const { data, error } = await c.rpc('yape_borrar_todo', { p_hasta: V.hasta });
      if (error) throw error;
      const caps = data.capturas || []; let mal = 0;
      for (let i = 0; i < caps.length; i += 100) {
        const t = caps.slice(i, i + 100);
        let r; try { r = await c.storage.from('yape').remove(t); } catch (er) { r = { error: er }; }
        if (r.error) { mal += t.length; console.warn('Capturas', r.error); }
        t.forEach(p => delete YP.urls[p]);
        si.textContent = `Borrando… ${Math.min(i + 100, caps.length)} de ${caps.length}`;
      }
      o.remove();
      if (mal) toast(`Se borraron los pagos, pero faltan ${pl(mal, 'captura', 'capturas')}. En una hora toca otra vez «Borrar todos los pagos».`, true);
      else toast(`${pl(data.borradas, 'compra borrada', 'compras borradas')} · ${pl(caps.length, 'captura borrada', 'capturas borradas')}`);
      cargarYape();
    } catch (er) { yendo = false; si.disabled = false; si.textContent = 'Borrar todo'; toast(ypFalta216(er), true); }
  });
}

// ---------- Enviar mensaje al Correo del alumno sobre su compra (pestaña Sistema) ----------
// Mensajes listos para aprobar o rechazar y un enlace opcional (botón «Ir ahora»). SQL 202 y 205 (p_enlace).
function ypDatosCard(card) {
  const m = card.querySelector('.yp-monto'), sm = m && m.querySelector('small');
  return { monto: m ? m.firstChild.textContent.trim() : '', que: sm ? sm.textContent.replace(/^→\s*/, '').trim() : 'tu compra', plan: !!card.querySelector('.yp-tag.plan') };
}
const YP_PLANT = [
  ['ok', 'Pago confirmado', d => `¡Hola! Confirmamos tu pago de ${d.monto}. ` + (d.plan ? `Tu ${d.que} ya está en tu Correo: tócalo y dale «Obtener» para activarlo. Tus días empiezan a contar desde ese momento.` : `Tus ${d.que} ya están en tu cuenta.`) + ' ¡Éxitos en tu preparación!'],
  ['ok', 'Gracias', d => '¡Gracias por confiar en Modo Cachimbo! Si tienes cualquier duda con tu compra, escríbenos por WhatsApp.'],
  ['no', 'Captura no se ve', d => 'No pudimos leer bien tu captura. Envíanos otra por WhatsApp donde se vean el monto, la fecha y el número de operación.'],
  ['no', 'Monto distinto', d => `El monto que yapeaste (${d.monto}) no coincide con el precio. Escríbenos por WhatsApp y lo solucionamos.`],
  ['no', 'No llegó el pago', d => 'Aún no vemos tu pago en nuestro Yape. Si ya pagaste, envíanos tu captura por WhatsApp para revisarlo.']
];
function ypWspUrl() { const t = String((YP.d && YP.d.ajustes && YP.d.ajustes.wsp_tel) || '').replace(/\D/g, ''); return t ? 'https://wa.me/' + t : ''; }
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-escribir]');
  if (b) {
    const card = b.closest('[data-id]'), acc = b.closest('.yp-acc');
    if (card.querySelector('.yp-esc')) { card.querySelector('.yp-esc textarea').focus(); return; }
    const d = document.createElement('div'); d.className = 'yp-esc';
    d.style.cssText = 'margin-top:10px;display:grid;gap:8px';
    const wsp = ypWspUrl(), links = [['WhatsApp', wsp], ['Planes', '/precios'], ['Tienda', '/tienda']].filter(l => l[1]);
    d.innerHTML = '<label class="fld" style="margin:0">Mensaje para el alumno <span class="hint" style="text-transform:none;letter-spacing:0">le llega a su Correo (Sistema) como «Sobre tu compra de …»</span></label>' +
      '<div class="yp-plant">' + YP_PLANT.map((t, i) => `<button type="button" class="${t[0]}" data-plant="${i}">${t[0] === 'ok' ? '✓ ' : '✕ '}${esc(t[1])}</button>`).join('') + '</div>' +
      '<textarea class="inp" maxlength="1000" rows="3" placeholder="Elige un mensaje listo o escribe el tuyo."></textarea>' +
      '<label class="fld" style="margin:0">Enlace <span class="hint" style="text-transform:none;letter-spacing:0">opcional · sale un botón «Ir ahora»</span></label>' +
      '<div class="yp-plant">' + links.map(l => `<button type="button" data-link="${esc(l[1])}">${esc(l[0])}</button>`).join('') + '</div>' +
      '<input class="inp" maxlength="300" data-enlace placeholder="Ej.: https://wa.me/51… o /precios">' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn-main" type="button" data-esc-enviar>Enviar al Correo</button><button class="btn-ghost" type="button" data-esc-cerrar>Cancelar</button><span class="hint yp-esc-st" style="margin:0"></span></div>';
    acc.after(d); d.querySelector('textarea').focus();
    return;
  }
  const pl = e.target.closest('[data-plant]');
  if (pl) {
    const box = pl.closest('.yp-esc');
    box.querySelectorAll('[data-plant]').forEach(x => x.classList.toggle('on', x === pl));
    box.querySelector('textarea').value = YP_PLANT[+pl.dataset.plant][2](ypDatosCard(box.closest('[data-id]')));
    const w = ypWspUrl(), en = box.querySelector('[data-enlace]');
    if (YP_PLANT[+pl.dataset.plant][0] === 'no' && w && !en.value) { en.value = w; box.querySelectorAll('[data-link]').forEach(x => x.classList.toggle('on', x.dataset.link === w)); }
    return;
  }
  const lk = e.target.closest('[data-link]');
  if (lk) {
    const box = lk.closest('.yp-esc'), en = box.querySelector('[data-enlace]'), on = !lk.classList.contains('on');
    box.querySelectorAll('[data-link]').forEach(x => x.classList.toggle('on', on && x === lk));
    en.value = on ? lk.dataset.link : '';
    return;
  }
  const c = e.target.closest('[data-esc-cerrar]'); if (c) { c.closest('.yp-esc').remove(); return; }
  const en = e.target.closest('[data-esc-enviar]'); if (!en) return;
  const box = en.closest('.yp-esc'), tx = box.querySelector('textarea').value.trim(), h = box.querySelector(".yp-esc-st"), enlace = box.querySelector('[data-enlace]').value.trim();
  if (!tx) { h.style.color = '#FF6E6E'; h.textContent = 'Escribe el mensaje o elige uno listo.'; return; }
  en.disabled = true; h.style.color = ''; h.textContent = 'Enviando…';
  const cli = await MCAuth.listo;
  const r = await cli.rpc('buzon_sobre_compra', { p_recarga: +box.closest('[data-id]').dataset.id, p_texto: tx, p_enlace: enlace || null });
  if (r.error) { en.disabled = false; h.style.color = '#FF6E6E'; h.textContent = /function|does not exist/i.test(r.error.message || '') ? 'Falta correr supabase/205-yape-plan-por-correo.sql en Supabase.' : (r.error.message || 'No se pudo enviar.'); return; }
  box.innerHTML = '<div class="yp-al" style="color:#9BE15D"><b>Enviado a su Correo.</b></div>';
  if (typeof toast === 'function') toast('Mensaje enviado al Correo del alumno');
});
