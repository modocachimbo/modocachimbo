/* =========================================================
   Modo Cachimbo · Avisos de temas y cursos nuevos
   - Lo carga assets/auth.js cuando hay un alumno con sesión.
   - Los avisos los crea el panel al subir un tema nuevo
     (supabase/03-novedades.sql).
   - Pone la marca "Nuevo" en las tarjetas que llevan al tema o
     curso, y en el inicio muestra la lista "Nuevo para ti".
   - El aviso desaparece cuando el alumno abre ese tema o curso
     (se guarda en su cuenta, así que vale en todos sus equipos).
   ========================================================= */
(function () {
  if (window.MCNovedades || !window.MCAuth) return;
  if (/\/panel\//.test(location.pathname)) return;

  var BASE = new URL(MCAuth.base || './', location.href).href;
  var uid = (MCAuth.usuario() || {}).id || '';
  var CLAVE = 'mc_nov_' + uid;
  var lista = [];
  try { lista = JSON.parse(sessionStorage.getItem(CLAVE) || '[]') || []; } catch (e) {}

  function guardar() { try { sessionStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad2(t) { t = String(t == null ? '' : t).trim(); return /^\d+$/.test(t) ? ('0' + parseInt(t, 10)).slice(-2) : t; }

  // Dirección relativa a la raíz del sitio: "algebra/libros/tema.html?year=2027-I&tema=05"
  function rel(href) {
    var u;
    try { u = new URL(href, location.href); } catch (e) { return null; }
    var raiz = new URL(BASE);
    if (u.origin !== raiz.origin || u.pathname.indexOf(raiz.pathname) !== 0) return null;
    var p = u.pathname.slice(raiz.pathname.length).replace(/(^|\/)index\.html$/, '$1');
    var q = [];
    if (u.searchParams.get('year')) q.push('year=' + u.searchParams.get('year'));
    if (u.searchParams.get('tema')) q.push('tema=' + pad2(u.searchParams.get('tema')));
    return p + (q.length ? '?' + q.join('&') : '');
  }

  // carpeta "quimica" = Libro; "quimica--seminarios" / "quimica--banqueo" = esas secciones
  function curso(n) { return String(n.carpeta).split('--')[0]; }
  function seccion(n) { return String(n.carpeta).split('--')[1] || 'libros'; }
  function urlTema(n) { return curso(n) + '/' + seccion(n) + '/tema.html?year=' + n.anio + '&tema=' + pad2(n.tema); }
  function destino(n) { return n.tipo === 'curso' ? curso(n) + '/' : urlTema(n); }

  // Páginas cuyo enlace lleva hacia este aviso
  function claves(n) {
    var c = curso(n), s = seccion(n), k = [c + '/', c + '/' + s + '/'];
    if (n.area) k.push('areas/' + n.area + '.html');
    if (n.anio) k.push(c + '/' + s + '/temario.html?year=' + n.anio);
    if (n.tipo === 'tema' && n.anio && n.tema) k.push(urlTema(n));
    return k;
  }

  /* ---------- Estilos ---------- */
  function css() {
    if (document.getElementById('mcn-css')) return;
    var st = document.createElement('style'); st.id = 'mcn-css';
    st.textContent =
      '.mcn-host{position:relative}' +
      '.mcn-tag{display:inline-flex;align-items:center;background:var(--ac,var(--accent,#C6E000));color:#0e0e0e;font:800 10px/1 Sora,Inter,sans-serif;letter-spacing:.8px;text-transform:uppercase;padding:5px 8px;border-radius:100px;white-space:nowrap;pointer-events:none;box-shadow:0 0 18px rgba(var(--ac-rgb,198,224,0),.35)}' +
      '.mcn-tag.abs{position:absolute;top:10px;right:10px;z-index:2}' +
      '.mcn-tag.inl{margin-left:8px;vertical-align:2px}' +
      '.mcn-tag.rombo{display:inline-block;width:7px;height:7px;padding:0;margin-left:8px;vertical-align:middle;border-radius:2px;transform:rotate(45deg);box-shadow:0 0 8px rgba(var(--ac-rgb,198,224,0),.6)}.area-link .mcn-tag.rombo{display:none}' +
      '.mcn{margin:26px 0 6px;border:1px solid rgba(198,224,0,.28);background:linear-gradient(180deg,rgba(198,224,0,.07),rgba(198,224,0,.015));border-radius:22px;padding:18px 18px 12px}' +
      '.mcn[hidden]{display:none}' +
      '.mcn-cab{display:flex;align-items:center;gap:10px;margin-bottom:10px}' +
      '.mcn-cab h2{font:800 16px Sora,Inter,sans-serif;margin:0;color:var(--text,#f2f2f2);display:flex;align-items:center;gap:8px}' +
      '.mcn-cab h2 .mi{width:18px;height:18px;fill:none;stroke:var(--accent,#C6E000);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.mcn-cab .mcn-n{margin-left:auto;font:700 12px Inter,sans-serif;color:var(--accent,#C6E000)}' +
      '.mcn-item{display:flex;align-items:center;gap:14px;padding:12px 4px;border-top:1px solid rgba(255,255,255,.06);text-decoration:none;color:inherit;min-width:0}' +
      '.mcn-item:first-of-type{border-top:none}' +
      '.mcn-item:hover .mcn-tit{color:var(--accent,#C6E000)}' +
      '.mcn-ico{width:40px;height:40px;border-radius:12px;background:rgba(198,224,0,.12);color:var(--accent,#C6E000);display:grid;place-items:center;font:800 13px Sora,Inter,sans-serif;flex-shrink:0}' +
      '.mcn-txt{min-width:0;flex:1;display:grid;gap:2px}' +
      // Los nombres largos bajan de línea (se ven completos) en vez de cortarse o empujar la tarjeta
      '.mcn-cur{display:block;font:800 11px/1.2 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--accent,#C6E000);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.mcn-tit{display:block;font:600 14.5px/1.25 Inter,sans-serif;color:var(--text,#f2f2f2);overflow-wrap:anywhere;transition:color .15s}' +
      '.mcn-sub{display:block;font-size:12.5px;line-height:1.3;color:var(--text-dim,#9a9a9a);overflow-wrap:anywhere}' +
      '.mcn-item svg{width:18px;height:18px;color:var(--text-faint,#666);flex-shrink:0}' +
      '.mcn-mas{display:block;width:100%;margin-top:4px;padding:10px;border:none;background:none;color:var(--accent,#C6E000);font:700 13px Inter,sans-serif;cursor:pointer;border-top:1px solid rgba(255,255,255,.06)}' +
      '@media (max-width:520px){.mcn{padding:14px 14px 8px;border-radius:18px}.mcn-tag.abs{top:8px;right:8px;font-size:9px;padding:4px 7px}}' +
      // Estilo grueso tipo Duolingo
      '.mcn{border:2px solid #3a4a00;border-bottom-width:5px;background:linear-gradient(180deg,rgba(198,224,0,.09),#161229 60%)}' +
      '.mcn-cab h2{font-weight:900;font-size:17px}.mcn-cab .mcn-n{font-weight:900}' +
      '.mcn-item{margin-top:8px;padding:10px 12px;border:2px solid #2C2549;border-bottom-width:4px;border-radius:16px;background:#1D1834;transition:transform .08s ease,border-color .15s ease;-webkit-tap-highlight-color:transparent}' +
      '.mcn-item:first-of-type{border-top:2px solid #2C2549}.mcn-item:hover{border-color:#3a4a00}.mcn-item:active{transform:translateY(2px);border-bottom-width:2px;margin-bottom:2px}' +
      '.mcn-ico{border:2px solid rgba(198,224,0,.3);font-weight:900}.mcn-tit{font-weight:800;font-size:15px}.mcn-sub{font-weight:700}' +
      '.mcn-mas{margin-top:10px;border:2px solid #3a4a00;border-bottom-width:4px;border-radius:14px;background:#1D1834;font-weight:900}.mcn-mas:active{transform:translateY(2px);border-bottom-width:2px}' +
      // Modo claro: cada tarjeta con el color de su área (tinte 7 % sobre blanco, número en sólido
      // con letra blanca, línea de abajo = color 80 % + negro). Sin lima ni fondos oscuros.
      'html[data-modo="claro"] .mcn{--mcn-c:#16A82B}' +
      'html[data-modo="claro"] .mcn [data-area="matematica"]{--mcn-c:#0E8FD6}' +
      'html[data-modo="claro"] .mcn [data-area="comunicacion"]{--mcn-c:#9B4FD9}' +
      'html[data-modo="claro"] .mcn [data-area="ciencias-sociales"]{--mcn-c:#E07B00}' +
      'html[data-modo="claro"] .mcn:not(.mcn-hoja){background:#FFFFFF;border-color:#E2E4E8;border-bottom-color:#D3D6DC;box-shadow:0 2px 8px rgba(19,50,44,.06)}' +
      'html[data-modo="claro"] .mcn-cab h2{color:#13322C}html[data-modo="claro"] .mcn-cab h2 .mi{stroke:#16A82B}html[data-modo="claro"] .mcn-cab .mcn-n{color:#0F7A1F}' +
      'html[data-modo="claro"] .mcn-item,html[data-modo="claro"] .mcn-item:first-of-type{background:color-mix(in srgb,var(--mcn-c) 7%,#FFFFFF);border-color:color-mix(in srgb,var(--mcn-c) 22%,#E2E4E8);border-bottom-color:color-mix(in srgb,var(--mcn-c) 80%,#000)}' +
      'html[data-modo="claro"] .mcn-item:hover{border-color:var(--mcn-c);border-bottom-color:color-mix(in srgb,var(--mcn-c) 80%,#000)}' +
      'html[data-modo="claro"] .mcn-item:hover .mcn-tit{color:#13322C}' +
      'html[data-modo="claro"] .mcn-ico{background:var(--mcn-c);color:#FFFFFF;border:0;box-shadow:0 3px 0 color-mix(in srgb,var(--mcn-c) 80%,#000)}' +
      'html[data-modo="claro"] .mcn-cur{color:color-mix(in srgb,var(--mcn-c) 85%,#000)}' +
      'html[data-modo="claro"] .mcn-tit{color:#13322C}html[data-modo="claro"] .mcn-sub{color:#5B6B67}' +
      'html[data-modo="claro"] .mcn-item svg{color:color-mix(in srgb,var(--mcn-c) 85%,#000)}' +
      'html[data-modo="claro"] .mcn-mas{background:#FFCD00;color:#13322C;border-color:#E0B400}' +
      'html[data-modo="claro"] .mcn-tag:not(.rombo){color:#FFFFFF;box-shadow:none}';
    document.head.appendChild(st);
  }

  /* ---------- Marca "Nuevo" en tarjetas ---------- */
  var HOST = '.card, .course, .year-card, .tema-card';
  function decorar() {
    css();
    var mapa = {};
    lista.forEach(function (n) { claves(n).forEach(function (k) { mapa[k] = true; }); });
    // Quitar marcas que ya no corresponden
    Array.prototype.forEach.call(document.querySelectorAll('.mcn-tag'), function (t) {
      if (!mapa[t.getAttribute('data-k')]) t.remove();
    });
    if (!lista.length) return;
    var enInicio = !!document.getElementById('hojaFondo');
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (a.closest('.mcn, .mcp, .barra, header, .mcu, [data-mc-auth], .back, .backlink, .mc-volver, .c-volver, .home-btn, .logo')) return;
      // En el inicio no se marca nada (ocupa mucho): solo el rombo dentro de "Mis cursos"
      if (enInicio && !a.closest('.hoja')) return;
      var k = rel(a.getAttribute('href'));
      if (k == null || !mapa[k] || k === aqui) return;
      var tag = document.createElement('span');
      tag.setAttribute('data-k', k);
      // En "Mis cursos" del inicio basta un rombo del color del área; el "Nuevo" sale ya adentro
      if (a.closest('.hoja')) {
        if (a.querySelector('.mcn-tag')) return;
        tag.className = 'mcn-tag rombo'; tag.setAttribute('role', 'img'); tag.setAttribute('aria-label', 'Nuevo'); tag.title = 'Nuevo';
        (a.querySelector('.tx b') || a).appendChild(tag);
        return;
      }
      var host = a.closest(HOST) || a;
      if (host.querySelector('.mcn-tag')) return;
      tag.textContent = 'Nuevo';
      var linea = host.querySelector('.tema-info .name, .yr');
      if (linea) { tag.className = 'mcn-tag inl'; linea.appendChild(tag); }
      else { tag.className = 'mcn-tag abs'; host.classList.add('mcn-host'); host.appendChild(tag); }
    });
  }

  /* ---------- Inicio: "Nuevo para ti" ---------- */
  var abierto = false;
  var FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>';
  function pintarInicio() {
    if (aqui !== '') return;
    // Inicio nuevo: un regalo arriba con un punto rojo; al tocarlo se abre la lista
    var boton = document.getElementById('novBtn');
    if (boton) {
      boton.hidden = !lista.length;
      document.getElementById('novPunto').textContent = lista.length > 9 ? '9+' : lista.length;
      if (!boton.dataset.listo) {
        boton.dataset.listo = '1';
        boton.addEventListener('click', function () {
          css();
          if (window.MCHoja) MCHoja.abrir('Nuevo para ti', '<div class="mcn mcn-hoja">' + items(lista) + '</div>');
          if (window.MCSonido && MCSonido.toque) MCSonido.toque();
        });
      }
      return;
    }
    var ancla = document.getElementById('cursos');
    if (!ancla) return;
    var caja = document.getElementById('mcNovedades');
    if (!caja) {
      caja = document.createElement('section');
      caja.id = 'mcNovedades'; caja.className = 'mcn';
      caja.setAttribute('aria-label', 'Nuevo para ti');
      ancla.parentNode.insertBefore(caja, (document.getElementById('mcTopAncla') ? null : document.getElementById('mcRanking')) || document.getElementById('mcPopulares') || ancla);
    }
    if (!lista.length) { caja.hidden = true; return; }
    css();
    var ver = abierto ? lista : lista.slice(0, 3);
    caja.innerHTML = '<div class="mcn-cab"><h2><svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 13.9 8.6 19 10.5l-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M19 2.5v4M17 4.5h4M5 17.5v3M3.5 19h3"/></svg>Nuevo para ti</h2><span class="mcn-n">' + lista.length + (lista.length === 1 ? ' novedad' : ' novedades') + '</span></div>' +
      items(ver) +
      (lista.length > 3 ? '<button type="button" class="mcn-mas">' + (abierto ? 'Ver menos' : 'Ver todos (' + lista.length + ')') + '</button>' : '');
    caja.hidden = false;
    var b = caja.querySelector('.mcn-mas');
    if (b) b.addEventListener('click', function () { abierto = !abierto; pintarInicio(); });
  }
  function items(ver) {
    return ver.map(function (n) {
        var esCurso = n.tipo === 'curso';
        // Arriba el curso (chico, en lima), al medio el tema y abajo de dónde es
        var cur = esCurso ? 'Curso nuevo' : n.curso;
        var tit = esCurso ? n.curso : (n.nombre || 'Tema ' + pad2(n.tema));
        var sub = esCurso ? 'Ya puedes empezar a estudiarlo' : ({ seminarios: 'Seminario', banqueo: 'Banqueo' }[seccion(n)] || 'Libro') + ' ' + n.anio + ' · Tema ' + pad2(n.tema);
        return '<a class="mcn-item"' + (n.area ? ' data-area="' + esc(n.area) + '"' : '') + ' href="' + esc(BASE + destino(n)) + '"><span class="mcn-ico">' + (esCurso ? '★' : esc(pad2(n.tema))) + '</span>' +
          '<span class="mcn-txt"><span class="mcn-cur">' + esc(cur) + '</span><span class="mcn-tit">' + esc(tit) + '</span><span class="mcn-sub">' + esc(sub) + '</span></span>' + FLECHA + '</a>';
      }).join('');
  }

  function pintar() { decorar(); pintarInicio(); }

  /* ---------- Abrió el tema o curso: ya no es nuevo ---------- */
  var aqui = rel(location.href);
  function vistosAqui() {
    if (aqui == null) return [];
    return lista.filter(function (n) {
      return n.tipo === 'curso' ? aqui.indexOf(n.carpeta + '/') === 0 : aqui === urlTema(n);
    }).map(function (n) { return n.id; });
  }

  function rpc(nombre, args) {
    return MCAuth.listo.then(function (c) { return c.rpc(nombre, args || {}); }).then(function (r) {
      if (r.error) throw r.error;
      return r.data;
    });
  }

  function marcar(ids) {
    if (!ids.length) return;
    lista = lista.filter(function (n) { return ids.indexOf(n.id) < 0; });
    guardar();
    rpc('marcar_novedades', { ids: ids }).catch(function () {});
  }

  function cargar() {
    var t = 0; try { t = +sessionStorage.getItem(CLAVE + '_t') || 0; } catch (e) {}
    // Se pidió hace poco en otra página: sirve lo guardado
    if (Date.now() - t < 15 * 60000) { marcar(vistosAqui()); guardar(); pintar(); return Promise.resolve(); }
    return rpc('mis_novedades').then(function (r) {
      try { sessionStorage.setItem(CLAVE + '_t', String(Date.now())); } catch (e) {}
      lista = Array.isArray(r) ? r : [];
      marcar(vistosAqui());
      guardar(); pintar();
    }, function () { pintar(); });
  }

  // Listas que se arman después (temario, años): se marcan al aparecer
  var pendiente = null;
  new MutationObserver(function (cambios) {
    if (!lista.length || pendiente) return;
    var propio = cambios.every(function (m) {
      return Array.prototype.every.call(m.addedNodes, function (x) { return x.nodeType !== 1 || (x.classList && x.classList.contains('mcn-tag')) || x.id === 'mcNovedades' || (x.closest && x.closest('.mcn')); });
    });
    if (propio) return;
    pendiente = setTimeout(function () { pendiente = null; decorar(); }, 120);
  }).observe(document.body, { childList: true, subtree: true });

  window.MCNovedades = { lista: function () { return lista.slice(); }, recargar: cargar, pintar: pintar };

  marcar(vistosAqui());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();
  cargar();
})();
