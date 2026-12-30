/* =========================================================
   Modo Cachimbo · «Invita a 5» (BETA) · SQL 191
   - Guarda el código de ?ref=MC-12345 y lo usa al tener sesión.
   - MCRef.panel(el): todo (Premium → Invita a 5).
   - MCRef.franja(el, enlace): franja corta (Amigos).
   ========================================================= */
(function () {
  var KEY = 'mc_ref', DATOS = null, esperan = [];
  try {
    var q = new URLSearchParams(location.search).get('ref');
    if (q && /^MC-?\d{5}$/i.test(q.trim())) localStorage.setItem(KEY, q.trim().toUpperCase().replace(/^MC-?/, 'MC-'));
  } catch (e) {}

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rpc(n, a) { return MCAuth.listo.then(function (c) { return c.rpc(n, a || {}); }).then(function (r) { if (r.error) throw r.error; return r.data; }); }

  function cargar() {
    return rpc('referidos_mio').then(function (d) { DATOS = d; esperan.forEach(function (f) { f(d); }); return d; });
  }
  function usar(cod) {
    return rpc('referido_usar', { p_codigo: cod }).then(function (r) {
      try { localStorage.removeItem(KEY); } catch (e) {}
      return cargar().then(function () { return r; });
    });
  }
  function arrancar(u) {
    if (!u) return;
    var cod = null; try { cod = localStorage.getItem(KEY); } catch (e) {}
    (cod ? usar(cod).then(function (r) { if (r && r.ok) aviso(r.msg); }) : cargar()).catch(function () {});
  }
  if (window.MCAuth) MCAuth.listo.then(function () { arrancar(MCAuth.usuario()); if (MCAuth.alCambiar) MCAuth.alCambiar(arrancar); }, function () {});

  function aviso(t) {
    var a = document.createElement('div'); a.className = 'rf-toast'; a.textContent = t;
    document.body.appendChild(a); setTimeout(function () { a.remove(); }, 4500);
  }
  function enlace(d) { return 'https://modocachimbo.com/?ref=' + d.codigo; }
  function wsp(d) {
    var t = '¡Hola! Estoy preparándome para la admisión UNJFSC en Modo Cachimbo (simulacros, libros y duelos). Entra con mi código ' + d.codigo + ' y ganas ' + hasta(d) + ' días extra en tu primer plan: ' + enlace(d);
    window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank');
  }
  function copiar(t, b) {
    var ok = function () { var o = b.textContent; b.textContent = '¡Copiado!'; setTimeout(function () { b.textContent = o; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ok); else ok();
  }
  function hasta(d) { return (d.extra ? 'hasta +' : '+') + d.dias_amigo; }
  function metas(d) { return Object.keys(d.premios || {}).map(Number).sort(function (a, b) { return a - b; }); }
  function txtDias(n) { return n % 7 === 0 ? (n / 7 === 1 ? '+1 semana' : '+' + n / 7 + ' semanas') : '+' + n + ' días'; }
  function falta(d) {
    var m = metas(d).filter(function (x) { return x > d.validos; })[0];
    return m ? 'Te falta' + (m - d.validos > 1 ? 'n ' : ' ') + (m - d.validos) + ' amigo' + (m - d.validos > 1 ? 's' : '') + ' para <b>' + txtDias(d.premios[m]) + '</b> de Leyenda.' : '<b>¡Escuadrón completo!</b> Vuelve a empezar el próximo ciclo.';
  }
  function barra(d) {
    var pct = Math.min(100, d.validos / d.maximo * 100);
    return '<div class="rf-bar"><i style="width:' + pct + '%"></i>' + metas(d).map(function (m) {
      var ok = d.validos >= m, fin = m === d.maximo;
      return '<div class="rf-m' + (ok ? ' ok' : '') + '" style="left:' + (m / d.maximo * 100) + '%">' + (ok ? '✓' : m) +
        '<span' + (fin ? ' class="fin"' : '') + '>' + txtDias(d.premios[m]) + '</span></div>';
    }).join('') + '</div>';
  }
  /* Dos líneas (SQL 213): d.lineas = { total: { max, dias (mensual o 3 meses), quince, semana, van, gano }, area: {…} }. Sin 213 se ve la barra única de antes */
  function dd(n) { return n + (n === 1 ? ' día' : ' días'); }
  function linea(id, l) {
    var h = '';
    for (var k = 1; k <= l.max; k++) {
      var t = k < l.van ? 0 : l.gano + (k - l.van) * l.dias;   // lo ganado de verdad (los planes cortos dan menos) + lo que falta si pagan mensual
      h += '<div class="rf-m' + (l.van >= k ? ' ok' : '') + '" style="left:' + (k / l.max * 100) + '%">' + (l.van >= k ? '✓' : k) + '<span' + (k === l.max ? ' class="fin"' : '') + '>' + (!t ? '' : t === 30 ? '1 mes' : dd(t)) + '</span></div>';
    }
    return '<div class="rf-ln rf-' + id + '"><div class="rf-lt"><b>Si activan ' + NOM[id] + '</b><em>' + l.van + '/' + l.max + '</em>' +
      '<div class="rf-du" aria-label="Días que ganas por cada amigo"><span class="on">Mensual <b>+' + l.dias + '</b></span><span>2 semanas <b>+' + l.quince + '</b></span><span>1 semana <b>+' + l.semana + '</b></span></div></div>' +
      '<div class="rf-bar"><i style="width:' + Math.min(100, l.van / l.max * 100) + '%"></i>' + h + '</div></div>';
  }
  function reglas(d) {
    var a = d.lineas;
    if (!a) return '<div class="rf-c"><div class="rf-t rf-t2">Reglas</div><ul class="rf-ul"><li>Cuenta cuando tu amigo paga su plan (no basta registrarse).</li><li>Vale para amigos que nunca pagaron un plan. Cualquier plan cuenta igual.</li>' +
      '<li>Si un pago se anula, se quitan los días de ese amigo.</li><li>Máximo ' + d.maximo + ' amigos por ciclo. Los días no se cambian por plata.</li></ul></div>';
    var t = a.total, z = a.area, x = d.extra || {};
    function f(n, l) { return '<tr><td>' + n + '</td><td>+' + dd(t[l]) + '</td><td>+' + dd(z[l]) + '</td><td>+' + dd(x[l] || 0) + '</td></tr>'; }
    // En la tarjeta, lo principal; el detalle completo se abre en una ventana
    return '<div class="rf-c rf-corto"><div class="rf-t rf-t2">Reglas</div><ul class="rf-ul">' +
      '<li>Cuenta cuando <b>aprobamos el pago</b> de tu amigo. Debe usar tu código <b>antes</b> de pagar.</li>' +
      '<li><b>' + dd(t.max * t.dias) + '</b>: solo con ' + t.max + ' amigos en <b>Leyenda mensual o de 3 meses</b>. Con planes más cortos ganas menos días.</li>' +
      '<li>Cada amigo suma una vez en cada barra. Renovar el mismo plan no suma.</li>' +
      '<li>Si su pago se anula, se quitan esos días.</li></ul>' +
      '<button type="button" class="rf-todas" data-rf="reglas">Ver todas las reglas →</button></div>' +
      '<dialog class="rf-dlg" aria-label="Reglas de Invita a 5"><div class="rf-c rf-reg"><button type="button" class="rf-x" data-rf="cerrar" aria-label="Cerrar">✕</button><div class="rf-t rf-t2">Reglas</div><table class="rf-tb"><tr><th>Plan que paga tu amigo</th><th>Leyenda: ganas</th><th>Amatista: ganas</th><th>Tu amigo gana</th></tr>' +
      f('Mensual o 3 meses', 'dias') + f('2 semanas', 'quince') + f('1 semana', 'semana') + '</table><div class="rf-rg">' +
      '<div><h4>Cuándo cuenta</h4><ul class="rf-ul">' +
      '<li>Tu amigo debe usar tu código <b>antes de pagar su primer plan</b>. Después ya no se puede.</li>' +
      '<li>Ganas los días cuando <b>aprobamos su pago</b>. Solo registrarse no cuenta.</li>' +
      '<li>Cada amigo cuenta <b>una vez en cada barra</b>: si paga Amatista y después Leyenda (o al revés), ganas por los dos. Si <b>renueva el mismo plan</b>, no suma otra vez.</li></ul></div>' +
      '<div><h4>Cuántos días ganas</h4><ul class="rf-ul">' +
      '<li>Ganas desde el primer amigo, sin esperar a juntar ' + t.max + '.</li>' +
      '<li>Ganas <b>' + dd(t.max * t.dias) + '</b> solo si tus ' + t.max + ' amigos pagan <b>Leyenda mensual o de 3 meses</b>. Con ' + z.max + ' en Amatista mensual o de 3 meses ganas ' + dd(z.max * z.dias) + '.</li>' +
      '<li>Si alguno paga 2 semanas o 1 semana, la barra avanza igual, pero <b>ganas menos días</b>.</li>' +
      '<li>Los días extra de tu amigo son solo en su primer plan.</li>' +
      '<li>Máximo ' + t.max + ' amigos con Leyenda y ' + z.max + ' con Amatista por ciclo. Los que pasen de ahí no te dan días.</li></ul></div>' +
      '<div><h4>Tu premio</h4><ul class="rf-ul">' +
      '<li>Siempre son días de <b>Leyenda</b> y se suman al final de la Leyenda que ya tengas. No incluyen Descargas PDF ni se cambian por plata.</li>' +
      '<li>Al empezar otro ciclo las barras vuelven a 0. Los días que ya ganaste no se pierden.</li></ul></div>' +
      '<div><h4>No cuenta</h4><ul class="rf-ul">' +
      '<li>Usar tu propio código, invitarse entre los dos o crear cuentas falsas.</li>' +
      '<li>Si el pago de tu amigo se anula, se quitan los días que ganaste por él.</li></ul></div></div></div></dialog>';
  }
  var NOM = { area: 'Amatista', total: 'Leyenda' };
  var PLAZO = { ciclo: ' 3 meses', mes: ' mensual', quince: ' 2 semanas', semana: ' 1 semana' };
  function fila(x) {
    var st = x.estado === 'valido' ? '<span class="rf-st ok">✓ ' + (x.dias ? (NOM[x.plan] || 'Plan') + (PLAZO[x.plazo] || '') + ' · +' + dd(x.dias) : 'Pagó ' + (NOM[x.plan] || 'plan')) + '</span>'
      : x.estado === 'pendiente' ? '<span class="rf-st pe">Falta que active su plan</span>'
      : x.estado === 'tope' ? '<span class="rf-st no">Línea llena</span>' : '<span class="rf-st no">Anulado</span>';
    return '<div class="rf-f"><span class="rf-av">' + esc((x.nombre || '?').charAt(0).toUpperCase()) + '</span>' + esc(x.nombre) + st + '</div>';
  }

  function pintarPanel(el, d) {
    if (!d) { el.innerHTML = '<p class="rf-dim">Inicia sesión para ver tu código.</p>'; return; }
    if (!d.activo) { el.innerHTML = '<div class="rf-c"><p class="rf-dim">Las invitaciones están en pausa por ahora.</p></div>'; return; }
    var todos = d.invitados || [], ord = { valido: 0, pendiente: 1, tope: 2, anulado: 3 };
    todos = todos.slice().sort(function (a, b) { return (ord[a.estado] || 0) - (ord[b.estado] || 0); });
    var L = d.lineas, inv = L ? todos : todos.slice(0, d.maximo || 5), resto = todos.length - inv.length;
    el.innerHTML = '<div class="rf-grid">' +
      '<div class="rf-c rf-gift' + (L ? ' rf-comp' : '') + '"><div class="rf-top"><div class="rf-big">' + (L ? '+' + d.dias + '<small>' + (d.dias === 1 ? 'día ganado' : 'días ganados') + '</small>' : d.validos + '/' + d.maximo) + '</div><div><div class="rf-t">' + (L ? 'Invita a 5 y gana 1 mes de Leyenda' : 'Invita a 5 y gana Leyenda') + ' <em class="rf-beta">BETA</em></div>' +
      '<div class="rf-dim">' + (L ? '1 mes = ' + L.total.max + ' amigos con <b>Leyenda mensual o de 3 meses</b> · <span style="white-space:nowrap">Ciclo ' + esc(d.ciclo) + '</span>' : 'Ciclo ' + esc(d.ciclo) + ' · tu escuadrón se reinicia cada ciclo') + '</div></div></div>' + (L ? linea('total', L.total) + linea('area', L.area) :  barra(d) +
      '<div class="rf-dim">' + (d.dias ? 'Ya ganaste <b>' + d.dias + ' días de Leyenda</b>. ' : '') + falta(d) + '</div>') +
      '<div class="rf-code"><b>' + esc(d.codigo) + '</b><button type="button" class="rf-btn rf-lk" data-rf="link">Copiar enlace</button>' + (L ? '' : '</div>') +
      '<button type="button" class="rf-btn rf-wa" data-rf="wa">' + (L ? 'WhatsApp' : 'Invitar por WhatsApp') + '</button>' + (L ? '</div>' : '') +
      '<div class="rf-dim rf-c2 rf-ex">Tu amigo gana <b>' + hasta(d) + ' días extra</b> en su primer plan</div>' +
      '<div class="rf-amigo"><b>¿Te invitó un amigo?</b>' +
      (d.puedo_usar ? '<form class="rf-usar" data-rf="usar"><input maxlength="8" placeholder="Ej: MC-12345" aria-label="Código de tu amigo"><button type="submit" class="rf-btn rf-lk">Usar código</button></form><p class="rf-msg"></p>'
        : d.me_invito ? '<p class="rf-dim">✓ Usaste el código de <b>' + esc(d.me_invito) + '</b>. Ganas ' + hasta(d) + ' días extra en tu primer plan.</p>'
        : '<p class="rf-dim">El código de un amigo solo vale si nunca pagaste un plan.</p>') + '</div>' +
      '</div>' +
      '<div class="rf-col"><div class="rf-c' + (L ? ' rf-inv' : '') + '"><div class="rf-t rf-t2">Tus invitados' + (L && inv.length ? ' <span class="rf-n">' + inv.filter(function (x) { return !x.segundo; }).length + '</span>' : '') + '</div>' + (L ? '<div class="rf-caja"><div class="rf-lista" tabindex="0" aria-label="Tus invitados">' : '') + (inv.length ? inv.map(fila).join('') + (resto > 0 ? '<p class="rf-dim rf-mas">+' + resto + ' más esperando pagar</p>' : '') : '<p class="rf-dim" style="padding:10px 0">Aún no invitas a nadie. ¡Mándale tu enlace a un amigo!</p>') + (L ? '</div></div>' : '') + '</div>' +
      reglas(d) + '</div></div>';
    eventos(el, d);
  }
  function pintarFranja(el, d, ir) {
    if (!d || !d.activo) { el.innerHTML = ''; return; }
    var L = d.lineas;
    el.innerHTML = '<div class="rf-franja"><div class="rf-big">' + (L ? '+' + d.dias : d.validos + '/' + d.maximo) + '</div>' +
      '<div class="rf-fx"><div class="rf-t">' + (L ? 'Invita a 5 y gana 1 mes de Leyenda' : 'Invita a 5 y gana Leyenda') + ' <em class="rf-beta">BETA</em></div>' +
      '<div class="rf-dim">' + (L ? 'Por amigo: <b>+' + dd(L.total.dias) + '</b> con Leyenda mensual (' + L.total.van + '/' + L.total.max + ') y <b>+' + dd(L.area.dias) + '</b> con Amatista mensual (' + L.area.van + '/' + L.area.max + ').' : falta(d)) + ' Tu amigo gana ' + hasta(d) + ' días extra.</div>' +
      (L ? '' : '<div class="rf-bar rf-bar2"><i style="width:' + Math.min(100, d.validos / d.maximo * 100) + '%"></i></div>') + '</div>' +
      '<button type="button" class="rf-btn rf-wa" data-rf="wa">Invitar por WhatsApp</button>' +
      '<a class="rf-btn rf-ver" href="' + esc(ir) + '">Ver mis invitados →</a></div>' +
      (d.puedo_usar ? '<a class="rf-tengo" href="' + esc(ir) + '">¿Te invitó un amigo? Escribe su código aquí →</a>' : '');
    eventos(el, d);
  }
  function eventos(el, d) {
    el.onclick = function (e) {
      if (e.target.classList.contains('rf-dlg')) { e.target.close(); return; }   // tocar fuera cierra las reglas
      var b = e.target.closest('[data-rf]'); if (!b) return;
      if (b.dataset.rf === 'wa') wsp(d); else if (b.dataset.rf === 'link') copiar(enlace(d), b);
      else if (b.dataset.rf === 'reglas') el.querySelector('.rf-dlg').showModal();
      else if (b.dataset.rf === 'cerrar') el.querySelector('.rf-dlg').close();
    };
    // Lista de invitados: se desliza sin barra; el borde de abajo se desvanece mientras quedan más
    var li = el.querySelector('.rf-lista');
    if (li) {
      var ver = function () { li.classList.toggle('mas', li.scrollHeight - li.scrollTop - li.clientHeight > 6); };
      li.onscroll = ver; ver(); if (window.ResizeObserver) new ResizeObserver(ver).observe(li);
    }
    var f = el.querySelector('form[data-rf="usar"]');
    if (f) f.onsubmit = function (e) {
      e.preventDefault(); var v = f.querySelector('input').value.trim(), m = el.querySelector('.rf-msg');
      if (!v) return; m.textContent = 'Revisando…';
      usar(v).then(function (r) { m.textContent = r.msg; m.className = 'rf-msg ' + (r.ok ? 'ok' : 'no'); }, function () { m.textContent = 'No se pudo. Intenta otra vez.'; });
    };
  }
  function cuando(el, pintar) {
    esperan.push(function (d) { pintar(el, d); });
    if (DATOS) pintar(el, DATOS);
  }

  var css = document.createElement('style');
  css.textContent =
    '.rf-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:16px;text-align:left;align-items:stretch}' +
    '.rf-c{background:#151127;border:2px solid #2C2549;border-bottom-width:5px;border-radius:16px;padding:14px 16px}' +
    '.rf-gift{background:linear-gradient(135deg,#2A1650,#151127);border-color:#8A36E0;display:flex;flex-direction:column}.rf-col{display:flex;flex-direction:column;gap:16px}.rf-col>.rf-c:last-child{flex:1}' +
    '.rf-t{font:italic 900 24px/1.05 "Barlow Condensed",sans-serif;text-transform:uppercase;color:#fff}.rf-t2{font-size:19px;margin-bottom:2px}' +
    '.rf-beta{font:900 11px/1 Nunito,sans-serif;font-style:normal;letter-spacing:1px;padding:3px 7px;border-radius:99px;background:#F59E0B;color:#2a1600;vertical-align:4px;margin-left:4px}' +
    '.rf-dim{color:#A99FC8;font-size:13.5px;font-weight:700}.rf-dim b{color:#fff}.rf-c2{text-align:center}' +
    '.rf-top{display:flex;gap:14px;align-items:center}.rf-big{font:italic 900 52px/1 "Barlow Condensed",sans-serif;color:#C084FC}' +
    '.rf-bar{position:relative;height:16px;background:#2C2549;border-radius:9px;margin:18px 14px 30px}' +
    '.rf-bar>i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#8A36E0,#C084FC);border-radius:9px}' +
    '.rf-bar2{height:10px;margin:8px 0 0;max-width:460px}' +
    '.rf-m{position:absolute;top:50%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:#2C2549;border:3px solid #1a1330;display:grid;place-items:center;font:900 13px Nunito,sans-serif;color:#fff}' +
    '.rf-m.ok{background:#22C55E}.rf-m span{position:absolute;top:34px;white-space:nowrap;font:800 13px Nunito,sans-serif;color:#A99FC8}.rf-m span.fin{right:-10px}.rf-m.ok span{color:#86EFAC}' +
    '.rf-ex{margin:8px 0 10px}.rf-ln{margin-top:9px}.rf-lt{display:flex;align-items:baseline;gap:4px 8px;font:800 13.5px Nunito,sans-serif;color:#A99FC8}.rf-lt b{font:900 15.5px Nunito,sans-serif;color:#FFD54A}.rf-lt em{order:3;font:italic 900 22px/1 "Barlow Condensed",sans-serif;color:#fff}' +
    '.rf-big small{display:block;font:800 11px/1.2 Nunito,sans-serif;color:#A99FC8;white-space:nowrap;text-align:center}html[data-modo="claro"] .rf-big small{color:#3D4F4A}' +
    '.rf-n{font:900 13px Nunito,sans-serif;font-style:normal;color:#C084FC}.rf-inv{display:flex;flex-direction:column;flex:1;padding:10px 16px}.rf-caja{position:relative;flex:1;min-height:128px}.rf-lista{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;outline:0}.rf-lista::-webkit-scrollbar{display:none}.rf-lista:focus-visible{box-shadow:0 0 0 2px #C084FC;border-radius:8px}.rf-lista .rf-f:first-child{border:0}.rf-lista.mas{-webkit-mask-image:linear-gradient(#000 calc(100% - 46px),transparent);mask-image:linear-gradient(#000 calc(100% - 46px),transparent)}' +
    '@media (max-width:820px){.rf-caja{min-height:0}.rf-lista{position:static;max-height:204px}}html[data-modo="claro"] .rf-n{color:#7B3FBF}' +
    '.rf-rg{display:grid;grid-template-columns:1fr 1fr;gap:4px 28px}@media (max-width:820px){.rf-rg{grid-template-columns:1fr}}' +
    '.rf-c h4{margin:11px 0 1px;font:900 13.5px Nunito,sans-serif;color:#C084FC}html[data-modo="claro"] .rf-c h4{color:#7B3FBF}' +
    '.rf-tb{width:100%;border-collapse:collapse;margin-top:8px;font:800 12.5px/1.25 Nunito,sans-serif;color:#fff}.rf-tb th,.rf-tb td{padding:6px 4px;text-align:center;border-bottom:1px solid #2C2549}.rf-tb th{color:#A99FC8;font-size:11.5px}.rf-tb th:first-child,.rf-tb td:first-child{text-align:left;padding-left:0}.rf-tb td:nth-child(2){color:#FFD54A}.rf-tb td:nth-child(3){color:#C084FC}.rf-tb td:nth-child(4){color:#86EFAC}' +
    'html[data-modo="claro"] .rf-tb{color:#13322C}html[data-modo="claro"] .rf-tb th,html[data-modo="claro"] .rf-tb td{border-color:#E2E4E8}html[data-modo="claro"] .rf-tb th{color:#3D4F4A}html[data-modo="claro"] .rf-tb td:nth-child(2){color:#8A5A00}html[data-modo="claro"] .rf-tb td:nth-child(3){color:#7B3FBF}html[data-modo="claro"] .rf-tb td:nth-child(4){color:#0F7A1F}' +
    '.rf-du{display:flex;gap:5px;margin-left:auto}.rf-du span{font:800 12px Nunito,sans-serif;color:#A99FC8;background:rgba(255,255,255,.06);border-radius:8px;padding:2px 7px;white-space:nowrap}.rf-du b{color:#fff}.rf-du .on{color:#fff;background:rgba(245,158,11,.22)}.rf-area .rf-du .on{background:rgba(192,132,252,.2)}' +
    'html[data-modo="claro"] .rf-du span{background:#fff;color:#3D4F4A;box-shadow:inset 0 0 0 1px #E2E4E8}html[data-modo="claro"] .rf-du b{color:#13322C}html[data-modo="claro"] .rf-du .on{background:#FFF3C4;color:#13322C}html[data-modo="claro"] .rf-area .rf-du .on{background:#EBDDF8}' +
    '.rf-ln .rf-bar{height:12px;margin:12px 13px 26px 0}.rf-ln .rf-m{width:26px;height:26px;font-size:12px}.rf-ln .rf-m span{top:25px;font-size:12px}' +
    '.rf-comp{padding:10px 16px}.rf-comp .rf-big{font-size:40px}.rf-comp .rf-code{margin-top:4px;gap:8px}.rf-comp .rf-code b{padding:7px 4px;font-size:18px;letter-spacing:1.5px}.rf-comp .rf-btn{min-height:42px;padding:0 13px;font-size:14px}.rf-comp .rf-ex{margin:6px 0}.rf-comp .rf-amigo{padding-top:7px}.rf-comp .rf-amigo>b{margin-bottom:2px}.rf-comp .rf-usar input{min-height:38px}.rf-comp .rf-msg:empty{display:none}' +
    '.rf-corto{padding:10px 16px}.rf-col>.rf-corto:last-of-type{flex:none}.rf-corto .rf-ul{font-size:12.5px;line-height:1.38}.rf-todas{margin-top:5px;padding:4px 0;border:0;background:none;color:#C084FC;font:900 13px Nunito,sans-serif;cursor:pointer}html[data-modo="claro"] .rf-todas{color:#7B3FBF}' +
    '.rf-dlg{border:0;padding:0;background:none;width:min(860px,calc(100vw - 24px));max-height:calc(100dvh - 24px);margin:auto;text-align:left;overflow-y:auto;scrollbar-width:none}.rf-dlg::-webkit-scrollbar{display:none}.rf-dlg::backdrop{background:rgba(5,3,14,.72)}.rf-x{position:sticky;top:0;float:right;width:40px;height:40px;border:0;border-radius:12px;background:#3B2F6B;color:#fff;font:900 16px Nunito,sans-serif;cursor:pointer}html[data-modo="claro"] .rf-x{background:#7B3FBF}' +
    '.rf-total .rf-bar>i{background:linear-gradient(90deg,#F59E0B,#FFD54A)}.rf-area .rf-lt b{color:#C084FC}' +
    'html[data-modo="claro"] .rf-lt{color:#3D4F4A}html[data-modo="claro"] .rf-lt b{color:#8A5A00}html[data-modo="claro"] .rf-area .rf-lt b{color:#7B3FBF}html[data-modo="claro"] .rf-lt em{color:#13322C}html[data-modo="claro"] .rf-total .rf-bar>i{background:#FFCD00}html[data-modo="claro"] .rf-ul b{color:#13322C}.rf-ul b{color:#fff}' +
    '.rf-code{display:flex;gap:10px;margin-top:12px}.rf-code b{flex:1;white-space:nowrap;background:#0D0A1C;border:2px dashed #8A36E0;border-radius:12px;padding:8px;text-align:center;font:900 22px Nunito,sans-serif;letter-spacing:3px;color:#fff}' +
    '.rf-btn{flex:none;border:0;border-bottom:4px solid rgba(0,0,0,.35);border-radius:12px;background:#3B2F6B;color:#fff;font:900 15px Nunito,sans-serif;padding:0 18px;min-height:46px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}' +
    '.rf-wa{background:#22C55E}.rf-lk{background:#3B82F6}.rf-gift>.rf-wa{width:100%;margin-top:8px;height:46px}' +
    '.rf-ver{background:transparent;border:2px solid #8A36E0}' +
    '.rf-f{display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid #2C2549;font:800 14px Nunito,sans-serif;color:#fff}.rf-t2+.rf-f{border:0}' +
    '.rf-av{width:28px;height:28px;font-size:13px;border-radius:50%;background:#3B2F6B;display:grid;place-items:center;font-weight:900}' +
    '.rf-st{margin-left:auto;font-size:12px;padding:4px 8px;border-radius:8px;font-weight:900}.rf-st.ok{background:#14532D;color:#86EFAC}.rf-st.pe{background:#422006;color:#FCD34D}.rf-st.no{background:#3f1d2b;color:#fda4af}' +
    '.rf-ul{padding-left:18px;margin:2px 0 0;color:#A99FC8;font:700 12.5px/1.5 Nunito,sans-serif}.rf-mas{padding-top:6px;border-top:1px solid #2C2549}' +
    '.rf-amigo{margin-top:auto;padding-top:12px;border-top:1px dashed #3B2F6B}.rf-amigo>b{display:block;font:900 14px Nunito,sans-serif;color:#fff;margin-bottom:5px}.rf-usar{display:flex;gap:8px}.rf-usar input{flex:1;min-width:0;min-height:42px;background:#0D0A1C;border:2px solid #2C2549;border-radius:12px;padding:0 12px;color:#fff;font:800 14px Nunito,sans-serif}' +
    '.rf-msg{min-height:16px;margin-top:6px;font:800 12.5px Nunito,sans-serif;color:#A99FC8}.rf-msg.ok{color:#86EFAC}.rf-msg.no{color:#fda4af}' +
    '.rf-franja{margin-bottom:16px;display:flex;align-items:center;gap:18px;padding:16px 20px;border-radius:16px;background:linear-gradient(135deg,#2A1650,#151127);border:2px solid #8A36E0;border-bottom-width:5px;text-align:left}' +
    '.rf-franja .rf-big{font-size:52px}.rf-franja .rf-t{font-size:24px}.rf-fx{flex:1;min-width:0}.rf-fx .rf-dim{margin-top:4px}' +
    '.rf-tengo{display:block;margin:-8px 0 16px;text-align:right;color:#C084FC;font:800 13px Nunito,sans-serif;text-decoration:none}.rf-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99;background:#14532D;color:#fff;font:800 14px Nunito,sans-serif;padding:12px 18px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.4)}' +
    '@media (max-width:600px){.rf-comp,.rf-inv,.rf-corto{padding:10px 13px}.rf-lt{flex-wrap:wrap}.rf-lt em{order:0;margin-left:auto}.rf-du{width:100%;margin:0}.rf-du span{flex:1;text-align:center;padding:3px 2px}.rf-comp .rf-code{flex-wrap:wrap}.rf-comp .rf-code b{flex:1 1 100%}.rf-comp .rf-code .rf-btn{flex:1}}@media (max-width:380px){.rf-st{font-size:11px;padding:4px 6px;white-space:nowrap}.rf-lt b{font-size:14.5px}.rf-ln .rf-m span{font-size:11.5px}}' +
    '@media (max-width:600px){.rf-big{font-size:44px}.rf-t{font-size:21px}.rf-top{gap:10px}.rf-code b{font-size:19px;letter-spacing:2px}.rf-bar{margin:18px 22px 30px 14px}}' +
    '@media (max-width:820px){.rf-grid{grid-template-columns:1fr}.rf-franja{flex-wrap:wrap;gap:10px 14px;padding:14px 16px}.rf-franja .rf-big{font-size:44px}.rf-franja .rf-t{font-size:21px}.rf-fx{flex:1 1 calc(100% - 80px)}.rf-bar2{max-width:none}.rf-franja .rf-btn{flex:1 1 40%;min-height:44px;font-size:13px;padding:0 6px;white-space:nowrap}.rf-tengo{text-align:center;margin-top:-6px}}' +
    /* Modo claro (paleta oficial): campaña en morado #9B4FD9, textos verde noche; el oscuro no cambia */
    'html[data-modo="claro"] .rf-c{background:#FFFFFF;border-color:#E2E4E8;border-bottom-color:#D3D6DC;box-shadow:0 4px 14px rgba(19,50,44,.05)}html[data-modo="claro"] .rf-gift,html[data-modo="claro"] .rf-franja{background:color-mix(in srgb,#9B4FD9 7%,#FFFFFF);border-color:#9B4FD9;border-bottom-color:color-mix(in srgb,#9B4FD9 80%,#000)}html[data-modo="claro"] .rf-t{color:#13322C}html[data-modo="claro"] .rf-beta{background:#FFCD00;color:#13322C}html[data-modo="claro"] .rf-dim{color:#3D4F4A}html[data-modo="claro"] .rf-dim b{color:#13322C}html[data-modo="claro"] .rf-big{color:#9B4FD9}html[data-modo="claro"] .rf-bar{background:#E2E4E8}html[data-modo="claro"] .rf-bar>i{background:linear-gradient(90deg,#9B4FD9,#C084FC)}html[data-modo="claro"] .rf-m{background:#FFFFFF;border-color:#D3D6DC;color:#13322C;box-shadow:0 2px 0 #D3D6DC}html[data-modo="claro"] .rf-m.ok{background:#16A82B;border-color:#0F7A1F;color:#FFFFFF}html[data-modo="claro"] .rf-m span{color:#3D4F4A}html[data-modo="claro"] .rf-m.ok span{color:#0F7A1F}html[data-modo="claro"] .rf-code b{background:#FFFFFF;border-color:#9B4FD9;color:#13322C}html[data-modo="claro"] .rf-btn{border-bottom-color:rgba(0,0,0,.22);color:#FFFFFF}html[data-modo="claro"] .rf-wa{background:#16A82B;border-bottom-color:#0F7A1F}html[data-modo="claro"] .rf-lk{background:#0E8FD6;border-bottom-color:color-mix(in srgb,#0E8FD6 80%,#000)}html[data-modo="claro"] .rf-ver{background:#FFFFFF;border:2px solid #9B4FD9;border-bottom-width:4px;color:#9B4FD9}html[data-modo="claro"] .rf-f{border-top-color:#E2E4E8;color:#13322C}html[data-modo="claro"] .rf-av{background:#9B4FD9;color:#FFFFFF}html[data-modo="claro"] .rf-st.ok{background:color-mix(in srgb,#16A82B 12%,#FFFFFF);color:#0F7A1F}html[data-modo="claro"] .rf-st.pe{background:color-mix(in srgb,#FFCD00 22%,#FFFFFF);color:#8A5A00}html[data-modo="claro"] .rf-st.no{background:color-mix(in srgb,#FF4B5E 12%,#FFFFFF);color:#C0283D}html[data-modo="claro"] .rf-ul{color:#3D4F4A}html[data-modo="claro"] .rf-ul li::marker{color:#9B4FD9}html[data-modo="claro"] .rf-mas{border-top-color:#E2E4E8}html[data-modo="claro"] .rf-amigo{border-top-color:color-mix(in srgb,#9B4FD9 35%,#FFFFFF)}html[data-modo="claro"] .rf-amigo>b{color:#13322C}html[data-modo="claro"] .rf-usar input{background:#FFFFFF;border-color:#E2E4E8;color:#13322C}html[data-modo="claro"] .rf-msg{color:#3D4F4A}html[data-modo="claro"] .rf-msg.ok{color:#0F7A1F}html[data-modo="claro"] .rf-msg.no{color:#C0283D}html[data-modo="claro"] .rf-tengo{color:#9B4FD9}html[data-modo="claro"] .rf-toast{background:#16A82B;box-shadow:0 8px 24px rgba(19,50,44,.25)}';
  document.head.appendChild(css);

  window.MCRef = {
    panel: function (el) { cuando(el, pintarPanel); },
    franja: function (el, ir) { cuando(el, function (e, d) { pintarFranja(e, d, ir || 'precios.html#invita'); }); },
    recargar: cargar
  };
})();
