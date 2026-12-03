/* =========================================================
   Panel · Música para estudiar (interruptor)
   Va arriba de la pestaña Influencers. Decide quién ve el reproductor
   flotante (assets/musica.js), aparte del Arcade:
   - Solo influencers (demo): admin + influencers
   - Todos: todos los alumnos con sesión
   - Apagado: nadie
   Se guarda en ajustes.musica con guardar_ajuste (solo admin).
   Datos: supabase/179-musica-demo.sql.
   ========================================================= */
const MUS = { modo: null, guardando: false };

(function estilosMusica() {
  const st = document.createElement('style');
  st.textContent = `
  .mus-card { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; background: var(--surface); border: 2px solid var(--border); border-bottom-width: 4px; border-radius: 18px; padding: 14px 16px; margin-bottom: 16px; }
  .mus-ico { width: 46px; height: 46px; border-radius: 14px; background: var(--accent); color: #0B0818; display: grid; place-items: center; flex-shrink: 0; }
  .mus-ico svg { width: 26px; height: 26px; }
  .mus-tx { flex: 1 1 200px; min-width: 0; }
  .mus-tx b { display: block; font: 900 16px Nunito, sans-serif; }
  .mus-tx small { display: block; color: var(--text-dim); font-size: 12.5px; margin-top: 2px; }
  .mus-seg { display: flex; gap: 4px; background: #120e22; border: 2px solid var(--border); border-radius: 14px; padding: 4px; flex-wrap: wrap; }
  .mus-seg button { border: 0; background: none; color: var(--text-dim); font: 800 13px Nunito, sans-serif; padding: 9px 12px; border-radius: 10px; cursor: pointer; }
  .mus-seg button.on { background: rgba(198,224,0,.12); color: var(--accent); }
  .mus-seg button.on[data-m="apagado"] { background: rgba(255,75,75,.12); color: #FF4B4B; }
  .mus-seg button:disabled { opacity: .5; cursor: default; }
  `;
  document.head.appendChild(st);
})();

const MUS_TXT = {
  beta: 'Ahora: solo tú y los influencers la ven (demo).',
  todos: 'Ahora: todos los alumnos con sesión la ven.',
  apagado: 'Ahora: apagada, nadie la ve.'
};

async function cargarMusicaAjuste() {
  const caja = document.getElementById('musCaja');
  if (!caja) return;
  let c;
  try { c = await MCAuth.listo; } catch (e) { caja.innerHTML = ''; return; }
  if (!MCAuth.usuario()) { caja.innerHTML = ''; return; }
  const r = await c.from('ajustes').select('valor').eq('clave', 'musica').maybeSingle();
  MUS.falta = !r.error && !r.data;   // aún no se corrió supabase/179-musica-demo.sql
  MUS.modo = (r.data && r.data.valor) || 'beta';
  pintarMusicaAjuste();
}

function pintarMusicaAjuste() {
  const caja = document.getElementById('musCaja');
  const ops = [['beta', 'Solo influencers'], ['todos', 'Todos'], ['apagado', 'Apagado']];
  caja.innerHTML = `<div class="mus-card">
    <div class="mus-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 6.2 6 2.8l3.6 1.9M16.5 6.2 18 2.8l-3.6 1.9"/><path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><rect x="2.8" y="13.2" width="4.4" height="7" rx="2.2"/><rect x="16.8" y="13.2" width="4.4" height="7" rx="2.2"/></svg></div>
    <div class="mus-tx"><b>Música para estudiar</b><small>${MUS.falta ? 'Falta correr supabase/179-musica-demo.sql en Supabase. Mientras, usa el permiso del Arcade.' : MUS_TXT[MUS.modo] || ''}</small></div>
    <div class="mus-seg" role="group" aria-label="Quién ve la música">${ops.map(o => `<button type="button" data-m="${o[0]}" class="${MUS.modo === o[0] ? 'on' : ''}" ${MUS.guardando || MUS.falta ? 'disabled' : ''}>${o[1]}</button>`).join('')}</div>
  </div>`;
  caja.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => guardarMusicaAjuste(b.dataset.m)));
}

async function guardarMusicaAjuste(modo) {
  if (MUS.guardando || modo === MUS.modo) return;
  MUS.guardando = true; pintarMusicaAjuste();
  const c = await MCAuth.listo;
  const r = await c.rpc('guardar_ajuste', { p_clave: 'musica', p_valor: modo });
  MUS.guardando = false;
  if (r.error) {
    if (typeof toast === 'function') toast(/autorizado/.test(r.error.message) ? 'Solo un admin puede cambiar esto.' : 'No se pudo guardar: ' + r.error.message, true);
  } else {
    MUS.modo = modo;
    if (typeof toast === 'function') toast('Música: ' + { beta: 'solo influencers', todos: 'para todos', apagado: 'apagada' }[modo] + '. Los alumnos lo ven en unos minutos.');
  }
  pintarMusicaAjuste();
}
