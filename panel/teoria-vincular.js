/* =========================================================
   Panel · Teoría → «Vincular a temas»
   Todos los cursos de un ciclo en una pantalla: se vincula o se quita con un
   clic un tema (el 1 de todos los cursos), un curso, un área o todo.
   - Se guarda en Supabase, ajustes clave teorias_<ciclo> (guardar_ajuste): al
     instante, sin commits ni esperar a GitHub.
   - El vínculo va por el nombre del tema, no por su número. Las reglas están en
     MCTeoriaEnlace (assets/teoria-barra.js), que también usa la página del tema.
   - Quitar no olvida la teoría de cada tema: solo la apaga.
   - Si un nombre no coincide pero se parece, queda «por revisar»; no se vincula solo.
     Lo que se acepta una vez se recuerda en los ciclos siguientes.
   ========================================================= */
const TV = { ciclo: null, area: '', abierto: null, datos: null, cfg: null, deshacer: null, estado: '', cola: Promise.resolve(), turno: 0 };

(function estilosVincular() {
  const st = document.createElement('style');
  st.textContent = `
  .te-seg { flex-wrap: wrap; }
  .tv-caja { background: var(--surface); border: 1px solid #2F284E; border-radius: 16px; padding: 16px; margin-bottom: 14px; }
  .tv-cab { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
  .tv-cab h3 { flex: 1; min-width: 200px; margin: 0; font: 900 16px/1.3 Nunito, sans-serif; color: var(--text); }
  .tv-cab .btn-main, .tv-cab .btn-ghost { width: auto; margin: 0; padding: 10px 14px; font: 800 13px Nunito, sans-serif; white-space: nowrap; justify-content: center; text-align: center; }
  .tv-temas { display: grid; grid-template-columns: repeat(auto-fit, minmax(70px, 1fr)); gap: 8px; }
  .tv-tema { border: 2px solid #3B3366; background: #110D20; color: var(--text-dim); border-radius: 12px; padding: 9px 4px; cursor: pointer; font: 900 14px Nunito, sans-serif; }
  .tv-tema small { display: block; font: 700 12px Nunito, sans-serif; margin-top: 2px; }
  .tv-tema.medio { border-color: var(--accent); color: var(--text); }
  .tv-tema.on { background: var(--accent); border-color: var(--accent); color: #0e0e0e; }
  .tv-tema:disabled { opacity: .45; cursor: default; }
  .tv-est { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; min-height: 44px; box-sizing: border-box; padding: 6px 14px; margin-bottom: 14px; border-radius: 12px; border: 1px solid #2F284E; background: #1D1834; color: #C9C2E8; font: 700 13.5px Nunito, sans-serif; }
  .tv-est button { border: 0; background: none; color: var(--accent); font: 900 13.5px Nunito, sans-serif; cursor: pointer; padding: 6px 4px; text-decoration: underline; }
  .tv-ley { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0 0 10px; font: 700 12.5px Nunito, sans-serif; color: var(--text-dim); }
  .tv-ley span { display: inline-flex; align-items: center; gap: 6px; }
  .tv-ley i { width: 16px; height: 16px; box-sizing: border-box; border-radius: 5px; cursor: default; }
  .tv-lista { display: grid; gap: 8px; }
  .tv-cur { background: var(--surface); border: 1px solid #2F284E; border-radius: 14px; padding: 8px 12px; }
  .tv-fila { display: grid; grid-template-columns: minmax(150px, 190px) minmax(0, 1fr) auto; align-items: center; gap: 8px 12px; }
  .tv-nom { border: 0; background: none; color: var(--text); font: 800 14px/1.25 Nunito, sans-serif; text-align: left; cursor: pointer; padding: 8px 0; display: flex; align-items: center; gap: 7px; }
  .tv-nom svg { width: 14px; height: 14px; flex: none; transition: transform .15s; color: var(--text-dim); }
  .tv-nom[aria-expanded="true"] svg { transform: rotate(90deg); }
  .tv-celdas { display: grid; grid-template-columns: repeat(var(--n, 10), minmax(0, 1fr)); gap: 5px; }
  .tv-c { height: 36px; min-width: 0; padding: 0; box-sizing: border-box; border: 2px solid #3B3366; background: #110D20; color: var(--text-dim); border-radius: 9px; font: 900 13px Nunito, sans-serif; cursor: pointer; }
  .tv-c.on { background: var(--accent); border-color: var(--accent); color: #0e0e0e; }
  .tv-c.rev { background: rgba(255,150,0,.14); border-color: #FF9600; color: #FFC266; }
  .tv-c.no { border-style: dashed; border-color: #2F284E; color: var(--text-faint); }
  .tv-fila > .btn-ghost { width: 84px; justify-content: center; text-align: center; margin: 0; padding: 8px 6px; font: 800 12.5px Nunito, sans-serif; }
  .tv-rev { background: rgba(255,150,0,.08); border: 1px solid rgba(255,150,0,.45); border-radius: 16px; padding: 14px 16px; margin-bottom: 14px; }
  .tv-rev h3 { color: #FFC266; }
  .tv-rev p { margin: 0 0 6px; font-size: 13.5px; color: var(--text-dim); }
  .tv-rev ul, .tv-det { list-style: none; margin: 0; padding: 0; }
  .tv-rev li { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 8px 0; border-top: 1px solid rgba(255,150,0,.22); font-size: 14px; color: var(--text); }
  .tv-rev li > div { flex: 1; min-width: 220px; }
  .tv-rev li small { display: block; color: var(--text-dim); font-size: 12.5px; }
  .tv-rev li .btn-ghost { width: auto; margin: 0; padding: 8px 12px; font: 800 12.5px Nunito, sans-serif; }
  .tv-det { margin-top: 8px; }
  .tv-det li { display: grid; grid-template-columns: 30px minmax(0, 1fr) minmax(0, 1.2fr); align-items: center; gap: 10px; padding: 7px 0; border-top: 1px solid rgba(47,40,78,.8); font-size: 14px; color: var(--text); }
  .tv-det b { color: var(--accent); font-weight: 900; }
  .tv-det select.inp { width: 100%; min-width: 0; padding: 8px 10px; font-size: 13.5px; }
  @media (max-width: 900px) {
    .tv-fila { grid-template-columns: minmax(0, 1fr) auto; }
    .tv-celdas { grid-column: 1 / -1; grid-row: 2; }
  }
  @media (max-width: 560px) {
    .tv-caja { padding: 12px; }
    .tv-temas { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
    .tv-tema { font-size: clamp(11px, 3.4vw, 13px); padding: 8px 0; white-space: nowrap; }
    .tv-cab .btn-main, .tv-cab .btn-ghost { flex: 1; padding: 10px 6px; font-size: 12px; }
    .tv-cab h3 { flex-basis: 100%; }
    .tv-celdas { gap: 4px; }
    .tv-det li { grid-template-columns: 26px minmax(0, 1fr); }
    .tv-det select.inp { grid-column: 1 / -1; }
  }`;
  document.head.appendChild(st);
})();

const TV_FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
function tvOrden(c) { const p = c.split('-'); return +p[0] * 10 + ({ I: 1, II: 2, III: 3, IV: 4 }[p[1]] || 0); }
function tvJson(ruta) {
  return fetch(SITE_ROOT + ruta, { cache: 'no-cache' }).then(r => { if (r.ok) return r.json(); if (r.status === 404) return null; throw new Error('No se pudo leer ' + ruta); });
}

/* ---------- Datos: cursos, ciclos, temas, teorías y vínculos guardados ---------- */
async function tvCargar() {
  const cliente = await MCAuth.listo;
  if (!TV.datos) {
    const reg = await tvJson('assets/cursos.json');
    const cursos = await Promise.all(reg.cursos.map(async c => {
      const [man, teo] = await Promise.all([tvJson(c.id + '/libros/data/manifest.json'), tvJson(c.id + '/teoria/index.json')]);
      return { id: c.id, nombre: c.nombre, area: c.area, orden: c.orden || 0, teorias: teo || [], ciclos: (man || []).map(m => m.id).filter(x => /^\d{4}-[IV]+$/.test(x)), temas: {} };
    }));
    const pos = reg.areas.map(a => a.id);
    cursos.sort((a, b) => pos.indexOf(a.area) - pos.indexOf(b.area) || a.orden - b.orden);
    TV.datos = { areas: reg.areas, cursos, ciclos: [...new Set(cursos.flatMap(c => c.ciclos))].sort((a, b) => tvOrden(a) - tvOrden(b)) };
  }
  const D = TV.datos;
  if (!D.ciclos.includes(TV.ciclo)) TV.ciclo = D.ciclos[D.ciclos.length - 1];
  // Temas del ciclo elegido y, para reconocer los nombres, los del ciclo más nuevo aparte de ese
  await Promise.all(D.cursos.flatMap(c => {
    const otro = c.ciclos.filter(x => x !== TV.ciclo).sort((a, b) => tvOrden(b) - tvOrden(a))[0];
    return [TV.ciclo, otro].filter(x => x && c.ciclos.includes(x) && !c.temas[x]).map(async x => {
      c.temas[x] = ((await tvJson(c.id + '/libros/data/' + x + '.json')) || []).map(t => ({ num: t.num, name: t.name, teoria: t.teoria }));
    });
  }));
  const r = await cliente.from('ajustes').select('clave,valor').like('clave', 'teorias_%');
  if (r.error) throw new Error('No se pudieron leer los vínculos guardados.');
  TV.cfg = Object.fromEntries((r.data || []).map(x => [x.clave, x.valor || {}]));
}

// Qué teoría le toca a cada tema de un curso: { cod, on } + sugerencia segura (seg) o por revisar (rev)
function tvEstado(c) {
  const E = MCTeoriaEnlace, temas = c.temas[TV.ciclo] || [], hay = cod => c.teorias.some(t => t.codigo === cod);
  const saber = c.teorias.map(t => [t.titulo, t.codigo]);
  Object.values(c.temas).forEach(l => l.forEach(t => { if (hay(t.teoria)) saber.push([t.name, t.teoria]); }));
  Object.values(TV.cfg).forEach(v => Object.entries(v[c.id] || {}).forEach(([k, x]) => { const y = E.leer(x); if (hay(y.cod)) saber.push([k.replace(/#\d+$/, ''), y.cod]); }));
  const ks = E.claves(temas);
  const filas = E.resolver(temas, (TV.cfg[E.clave(TV.ciclo)] || {})[c.id]).map((v, i) => {
    const f = { num: temas[i].num, name: temas[i].name, k: ks[i], cod: hay(v.cod) ? v.cod : '', on: v.on && hay(v.cod) };
    f.seg = f.cod || (saber.find(s => E.parecido(s[0], f.name) === 1) || [])[1] || '';
    return f;
  });
  // Por revisar: la más parecida primero, y ninguna teoría sugerida para dos temas
  const usadas = filas.map(f => f.seg);
  filas.filter(f => !f.seg).flatMap(f => saber.map(s => ({ f, cod: s[1], p: E.parecido(s[0], f.name) })))
    .filter(x => x.p >= 0.5).sort((a, b) => b.p - a.p)
    .forEach(x => { if (!x.f.rev && !usadas.includes(x.cod)) { x.f.rev = x.cod; usadas.push(x.cod); } });
  return filas;
}
function tvTitulo(c, cod) { const t = c.teorias.find(x => x.codigo === cod); return t ? t.titulo : cod; }

/* ---------- Guardar: cambios = [{ curso, f, cod, on }] ---------- */
function tvAplicar(cambios, texto) {
  if (!cambios.length) return;
  const clave = MCTeoriaEnlace.clave(TV.ciclo), antes = [], parche = {};
  const act = TV.cfg[clave] = TV.cfg[clave] || {};
  cambios.forEach(({ curso, f, cod, on }) => {
    const c = act[curso] = act[curso] || {};
    antes.push({ curso, k: f.k, x: c[f.k] == null ? f.num + '|' + f.cod + '|' + (f.on ? 1 : 0) : c[f.k] });
    c[f.k] = (parche[curso] = parche[curso] || {})[f.k] = (+f.num) + '|' + cod + '|' + (on ? 1 : 0);
  });
  tvGuardar(clave, parche, texto, { clave, ciclo: TV.ciclo, antes });
}
function tvGuardar(clave, parche, texto, deshacer) {
  const turno = ++TV.turno;
  TV.estado = 'Guardando…'; TV.deshacer = null; tvPintar();
  // En fila, y sobre lo último guardado: no pisa lo que otra persona cambió en otros temas
  TV.cola = TV.cola.then(async () => {
    const cl = await MCAuth.listo;
    const r = await cl.from('ajustes').select('valor').eq('clave', clave).maybeSingle();
    if (r.error) throw r.error;
    const v = (r.data && r.data.valor) || {};
    Object.keys(parche).forEach(c => { v[c] = Object.assign(v[c] || {}, parche[c]); });
    const g = await cl.rpc('guardar_ajuste', { p_clave: clave, p_valor: v });
    if (g.error) throw g.error;
    if (turno !== TV.turno) return;
    TV.cfg[clave] = v; TV.estado = texto; TV.deshacer = deshacer; tvPintar();
  }).catch(async e => {
    const m = /no autorizado/i.test(e.message || '') ? 'Tu cuenta no tiene permiso para vincular teorías.' : 'No se guardó. Revisa tu internet e intenta de nuevo.';
    toast(m, true);
    try { await tvCargar(); } catch (x) { /* se queda lo que había */ }
    TV.estado = m; TV.deshacer = null; tvPintar();
  });
}
function tvDeshacer() {
  const d = TV.deshacer; if (!d) return;
  const parche = {}, act = TV.cfg[d.clave] = TV.cfg[d.clave] || {};
  d.antes.forEach(({ curso, k, x }) => { (parche[curso] = parche[curso] || {})[k] = x; (act[curso] = act[curso] || {})[k] = x; });
  tvGuardar(d.clave, parche, 'Listo, quedó como antes.', null);
}
// Vincula (solo lo seguro) o quita un grupo de temas: lista = [{ c, f }]
function tvGrupo(lista, on, nombre) {
  const cambios = lista.filter(({ f }) => on ? !f.on && f.seg : f.on).map(({ c, f }) => ({ curso: c.id, f, cod: on ? f.seg : f.cod, on }));
  if (!cambios.length) return toast(on ? 'No hay más teorías para vincular aquí.' : 'Aquí no hay teorías vinculadas.');
  const n = cambios.length;
  tvAplicar(cambios, `${nombre}: ${n} ${n === 1 ? 'teoría' : 'teorías'} ${on ? (n === 1 ? 'vinculada' : 'vinculadas') : (n === 1 ? 'quitada' : 'quitadas')}.`);
}

/* ---------- Pantalla ---------- */
async function renderVincular() {
  const cont = $('teCont');
  if (!MCAuth.usuario()) {
    cont.innerHTML = '<div class="state-msg">Para vincular teorías entra con tu cuenta de Google de administrador.<br><button class="btn-main" type="button" id="tvEntrar">Entrar con Google</button></div>';
    $('tvEntrar').onclick = () => MCAuth.entrarGoogle(); return;
  }
  try { await TV.cola; await tvCargar(); }
  catch (e) { if ($('teCont') === cont) cont.innerHTML = `<div class="state-msg error">${esc(e.message || 'No se pudo cargar. Revisa tu internet.')}</div>`; return; }
  if ($('teCont') === cont) tvPintar();
}

function tvPintar() {
  const cont = $('teCont'); if (!cont || TE.vista !== 'vincular' || TE.edit || !TV.datos) return;
  const foco = document.activeElement && cont.contains(document.activeElement) ? document.activeElement.dataset.a : null;
  const D = TV.datos;
  const cursos = D.cursos.filter(c => (!TV.area || c.area === TV.area) && c.ciclos.includes(TV.ciclo)).map(c => ({ c, filas: tvEstado(c) }));
  const todas = cursos.flatMap(({ c, filas }) => filas.map(f => ({ c, f })));
  const nums = [...new Set(todas.map(x => +x.f.num))].sort((a, b) => a - b);
  const revisar = todas.filter(x => x.f.rev);
  const donde = TV.area ? D.areas.find(a => a.id === TV.area).nombre : 'Todos los cursos';
  const cuenta = l => l.filter(x => x.f.on).length;
  const deTema = n => todas.filter(x => +x.f.num === n);
  const seg = (a, id, nombre, on) => `<button type="button" data-a="${a}:${esc(id)}" class="${on ? 'on' : ''}" aria-pressed="${on}">${esc(nombre)}</button>`;
  cont.innerHTML = `
    <div class="te-fila"><small>Ciclo</small><div class="te-seg">${D.ciclos.map(c => seg('ciclo', c, c, c === TV.ciclo)).join('')}</div></div>
    <div class="te-fila"><small>Área</small><div class="te-seg">${seg('area', '', 'Todas', !TV.area)}${D.areas.map(a => seg('area', a.id, a.nombre, a.id === TV.area)).join('')}</div></div>
    ${!todas.length ? '<div class="state-msg">Esta área todavía no tiene temas en este ciclo.</div>' : `
    <div class="tv-caja">
      <div class="tv-cab"><h3>${esc(donde)}: ${cuenta(todas)} de ${todas.length} temas con teoría</h3>
        <button class="btn-main" type="button" data-a="todo:1">Vincular todo</button><button class="btn-ghost" type="button" data-a="todo:0">Quitar todo</button></div>
      <div class="tv-temas">${nums.map(n => { const l = deTema(n), k = cuenta(l), p = l.filter(x => x.f.seg).length, lleno = k > 0 && k >= p;
        return `<button type="button" class="tv-tema${lleno ? ' on' : k ? ' medio' : ''}" data-a="tema:${n}" aria-pressed="${lleno}" title="${lleno ? 'Quitar' : 'Vincular'} el tema ${n}"${p ? '' : ' disabled'}>Tema ${n}<small>${k}/${l.length}</small></button>`; }).join('')}</div>
    </div>
    <div class="tv-est" role="status"><span>${esc(TV.estado || 'Toca un tema para vincularlo o quitarlo en todos los cursos que ves. Los alumnos lo ven en unos 2 minutos.')}</span>${TV.deshacer ? '<button type="button" data-a="deshacer:">Deshacer</button>' : ''}</div>
    ${revisar.length ? `<div class="tv-rev"><div class="tv-cab"><h3>${revisar.length} ${revisar.length === 1 ? 'tema por revisar' : 'temas por revisar'}</h3>${revisar.length > 1 ? '<button class="btn-ghost" type="button" data-a="aceptar:">Aceptar todas</button>' : ''}</div>
      <p>El nombre cambió un poco. Confirma si es la misma teoría y se recordará en los siguientes ciclos.</p>
      <ul>${revisar.map(({ c, f }) => `<li><div><small>${esc(c.nombre)} · Tema ${+f.num}: ${esc(f.name)}</small>¿Usa la teoría «${esc(tvTitulo(c, f.rev))}»?</div><button class="btn-ghost" type="button" data-a="si:${esc(c.id)}:${+f.num}">Sí, vincular</button><button class="btn-ghost" type="button" data-a="abrir:${esc(c.id)}:1">Elegir otra</button></li>`).join('')}</ul></div>` : ''}
    <div class="tv-ley"><span><i class="tv-c on"></i>Vinculada</span><span><i class="tv-c"></i>Sin vincular</span><span><i class="tv-c rev"></i>Por revisar</span><span><i class="tv-c no"></i>No hay teoría</span></div>
    <div class="tv-lista">${cursos.map(({ c, filas }) => {
      const ab = TV.abierto === c.id, k = filas.filter(f => f.on).length;
      return `<div class="tv-cur" id="tv-${esc(c.id)}"><div class="tv-fila">
        <button class="tv-nom" type="button" data-a="abrir:${esc(c.id)}" aria-expanded="${ab}">${TV_FLECHA}${esc(c.nombre)}</button>
        <div class="tv-celdas" style="--n:${Math.max(10, filas.length)}">${filas.map(f => { const cl = f.on ? 'on' : f.rev ? 'rev' : f.seg ? '' : 'no', que = f.on ? 'vinculada' : f.rev ? 'por revisar' : f.seg ? 'sin vincular' : 'no hay teoría';
          return `<button type="button" class="tv-c ${cl}" data-a="celda:${esc(c.id)}:${+f.num}" title="${esc(+f.num + '. ' + f.name + ' (' + que + ')')}" aria-label="${esc(c.nombre + ', tema ' + +f.num + ', ' + f.name + ': ' + que)}">${+f.num}</button>`; }).join('')}</div>
        <button class="btn-ghost" type="button" data-a="curso:${esc(c.id)}:${k ? 0 : 1}">${k ? 'Quitar' : 'Vincular'}</button></div>
        ${ab ? `<ul class="tv-det">${filas.map(f => `<li><b>${esc(f.num)}</b><span>${esc(f.name)}</span><select class="inp" data-s="${esc(c.id)}:${+f.num}" aria-label="Teoría del tema ${+f.num}"><option value="">Sin teoría</option>${c.teorias.map(t => `<option value="${esc(t.codigo)}"${f.on && t.codigo === f.cod ? ' selected' : ''}>${esc(t.titulo)}</option>`).join('')}</select></li>`).join('')}</ul>` : ''}</div>`;
    }).join('')}</div>`}`;
  const de = (id, n) => todas.find(x => x.c.id === id && +x.f.num === +n);
  const hacer = {
    ciclo: id => { TV.ciclo = id; TV.estado = ''; TV.deshacer = null; renderVincular(); },
    area: id => { TV.area = id; tvPintar(); },
    todo: v => tvGrupo(todas, v === '1', donde),
    tema: n => { const l = deTema(+n); tvGrupo(l, l.some(x => x.f.seg && !x.f.on), 'Tema ' + n + ' · ' + donde); },
    curso: (id, v) => { const x = cursos.find(y => y.c.id === id); tvGrupo(x.filas.map(f => ({ c: x.c, f })), v === '1', x.c.nombre); },
    celda: (id, n) => { const x = de(id, n); if (x.f.on || x.f.seg) tvGrupo([x], !x.f.on, x.c.nombre + ' · Tema ' + n); else hacer.abrir(id, '1'); },
    abrir: (id, fijo) => { TV.abierto = TV.abierto === id && !fijo ? null : id; tvPintar(); const e = $('tv-' + id); if (fijo && e) e.scrollIntoView({ block: 'center' }); },
    si: (id, n) => { const x = de(id, n); tvAplicar([{ curso: id, f: x.f, cod: x.f.rev, on: true }], x.c.nombre + ' · Tema ' + n + ': vinculada.'); },
    aceptar: () => tvAplicar(revisar.map(({ c, f }) => ({ curso: c.id, f, cod: f.rev, on: true })), revisar.length + ' teorías revisadas y vinculadas.'),
    deshacer: () => tvDeshacer()
  };
  cont.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const [a, ...r] = b.dataset.a.split(':'); hacer[a](...r); };
  cont.onchange = e => {
    const s = e.target.closest('[data-s]'); if (!s) return;
    const [id, n] = s.dataset.s.split(':'), x = de(id, n);
    tvAplicar([{ curso: id, f: x.f, cod: s.value, on: !!s.value }], x.c.nombre + ' · Tema ' + n + (s.value ? ': vinculada.' : ': sin teoría.'));
  };
  if (foco) { const b = [...cont.querySelectorAll('[data-a]')].find(x => x.dataset.a === foco); if (b) b.focus({ preventScroll: true }); }
}
