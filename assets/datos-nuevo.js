/* =========================================================
   Modo Cachimbo · «Completa tus datos» (solo en el inicio)
   La primera vez que entra un alumno (o si a uno ya registrado le falta
   algo) sale una pantalla corta antes del inicio: nombre (viene de su
   cuenta de Google), apodo, bloque y carrera, y modalidad. No se puede
   saltar; el celular y lo demás siguen opcionales en Perfil.
   Guarda con MCAuth.guardarPerfil (tabla perfiles), igual que perfil.html.
   ========================================================= */
(function () {
  if (!window.MCAuth || window.MCDatosNuevo) return;
  window.MCDatosNuevo = true;
  var BASE = MCAuth.base || '';
  var abierto = false;

  function falta(p) {
    p = p || {};
    return !String(p.apodo || '').trim() || !String(p.nombre || '').trim() || !String(p.carrera || '').trim() || !String(p.modalidad || '').trim() || ('sexo' in p && p.sexo !== 'varon' && p.sexo !== 'mujer');   // solo si ya existe la columna (SQL 167)
  }
  function cargarCarreras() {
    if (window.MCCarreras) return Promise.resolve(window.MCCarreras);
    return new Promise(function (ok) {
      var s = document.createElement('script'); s.src = BASE + 'assets/carreras.js';
      s.onload = function () { ok(window.MCCarreras); }; s.onerror = function () { ok(null); };
      document.head.appendChild(s);
    }).then(function (C) { return C && C.cargar ? C.cargar().then(function () { return window.MCCarreras; }, function () { return C; }) : C; });
  }

  var CSS = '' +
    '.dn-fondo{position:fixed;inset:0;z-index:100000;background:rgba(8,5,20,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 16px;font-family:Nunito,Inter,sans-serif}' +
    '.dn{width:100%;max-width:460px;margin:auto 0;background:#18132B;border:2px solid #322B52;border-bottom-width:6px;border-radius:24px;padding:22px 22px 20px;color:#EEEAF7;box-shadow:0 24px 60px rgba(0,0,0,.55)}' +
    '.dn-top{display:flex;align-items:center;gap:14px;margin-bottom:16px}' +
    '.dn-top img{width:68px;height:68px;flex:none;object-fit:contain;filter:drop-shadow(0 6px 14px rgba(198,224,0,.25))}' +
    '.dn-pj{width:72px;height:84px;flex:none;display:flex;align-items:flex-end;justify-content:center;filter:drop-shadow(0 6px 14px rgba(198,224,0,.25))}' +
    '.dn-pj>.mcb{position:relative;height:100%;width:auto}.dn-pj>img{width:100%;height:100%;object-fit:contain}' +
    '.dn-pj.dn-cambia{animation:dnSal .45s cubic-bezier(.2,1.4,.4,1)}' +
    '.dn-pj-g{width:120px;height:140px;margin:0 auto;animation:dnSal .6s cubic-bezier(.2,1.4,.4,1)}' +
    '.dn-top h2{margin:0;font:italic 900 30px/1 "Barlow Condensed",Nunito,sans-serif;text-transform:uppercase;letter-spacing:.3px;color:#C6E000}' +
    '.dn-top p{margin:4px 0 0;font-size:14px;font-weight:700;color:#A99FC8;line-height:1.35}' +
    '.dn-c{margin-top:12px}' +
    '.dn-c label{display:block;font-size:12px;font-weight:900;letter-spacing:.8px;text-transform:uppercase;color:#A99FC8;margin:0 0 6px}' +
    '.dn-c label small{text-transform:none;letter-spacing:0;font-weight:700;color:#6F6690}' +
    '.dn-c input,.dn-c select{width:100%;box-sizing:border-box;background:#0F0B1F;border:2px solid #322B52;border-radius:14px;color:#EEEAF7;font:800 15px Nunito,Inter,sans-serif;padding:12px 14px;outline:none;-webkit-appearance:none;appearance:none}' +
    '.dn-c select{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23A99FC8%27 stroke-width=%273%27 stroke-linecap=%27round%27%3E%3Cpolyline points=%276 9 12 15 18 9%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:18px;padding-right:40px}' +
    '.dn-c input:focus,.dn-c select:focus{border-color:#C6E000}' +
    '.dn-c select:disabled{opacity:.5}' +
    '.dn-c.mal input,.dn-c.mal select{border-color:#FF5F6D}' +
    '.dn-mod{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.dn-mod button{border:2px solid #322B52;border-bottom-width:5px;border-radius:14px;background:#211B3A;color:#EEEAF7;font:900 15px Nunito,Inter,sans-serif;padding:12px 8px;cursor:pointer}' +
    '.dn-mod button.on{background:rgba(198,224,0,.12);border-color:#C6E000;color:#C6E000}' +
    '.dn-c.mal .dn-mod button{border-color:#FF5F6D}' +
    '.dn-ir{display:block;width:100%;margin-top:20px;border:0;border-radius:16px;background:#C6E000;color:#1b2000;font:900 17px Nunito,Inter,sans-serif;padding:15px;cursor:pointer;box-shadow:0 5px 0 #8fa300}' +
    '.dn-ir:active{transform:translateY(4px);box-shadow:0 1px 0 #8fa300}' +
    '.dn-ir:disabled{opacity:.6;cursor:default}' +
    '.dn-msg{min-height:18px;margin:10px 0 0;text-align:center;font-size:13px;font-weight:800;color:#FF8A94}' +
    '.dn-pie{margin:6px 0 0;text-align:center;font-size:12px;font-weight:700;color:#6F6690}' +
    '.dn-regalo{text-align:center}.dn-regalo>img{width:110px;height:110px;object-fit:contain;filter:drop-shadow(0 8px 22px rgba(198,224,0,.35));animation:dnSal .6s cubic-bezier(.2,1.4,.4,1)}' +
    '.dn-regalo h2{margin:8px 0 4px;font:italic 900 34px/1 "Barlow Condensed",Nunito,sans-serif;text-transform:uppercase;color:#C6E000}' +
    '.dn-regalo>p{margin:0 0 16px;font-size:15px;font-weight:700;color:#A99FC8}' +
    '.dn-premios{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '.dn-premio{display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px 8px;border-radius:18px;background:#211B3A;border:2px solid #3A3360;border-bottom-width:5px}' +
    '.dn-premio .dn-ico{font-size:34px;line-height:1.1}.dn-premio b{font-size:17px;font-weight:900}.dn-premio small{font-size:12.5px;font-weight:700;color:#A99FC8}' +
    '@keyframes dnSal{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}' +
    /* Modo claro (paleta oficial) */
    'html[data-modo="claro"] .dn{background:#FFFFFF !important;border:2px solid #E2E4E8 !important;color:#13322C !important}' +
    'html[data-modo="claro"] .dn-top img{filter:drop-shadow(0 6px 14px rgba(22,168,43,.25)) !important}' +
    'html[data-modo="claro"] .dn-pj{filter:drop-shadow(0 6px 14px rgba(22,168,43,.25)) !important}' +
    'html[data-modo="claro"] .dn-top h2{color:#16A82B !important}' +
    'html[data-modo="claro"] .dn-top p{color:#3D4F4A !important}' +
    'html[data-modo="claro"] .dn-c label{color:#3D4F4A !important}' +
    'html[data-modo="claro"] .dn-c label small{color:#5B6B67 !important}' +
    'html[data-modo="claro"] .dn-c input,html[data-modo="claro"] .dn-c select{background:#F3F4F6 !important;border:2px solid #E2E4E8 !important;color:#13322C !important}' +
    'html[data-modo="claro"] .dn-c input:focus,html[data-modo="claro"] .dn-c select:focus{border-color:#16A82B !important}' +
    'html[data-modo="claro"] .dn-mod button{border:2px solid #E2E4E8 !important;background:#F3F4F6 !important;color:#13322C !important}' +
    'html[data-modo="claro"] .dn-mod button.on{background:rgba(22,168,43,.12) !important;border-color:#16A82B !important;color:#16A82B !important}' +
    'html[data-modo="claro"] .dn-ir{background:#16A82B !important;color:#FFFFFF !important;box-shadow:0 5px 0 #0F7A1F !important}' +
    'html[data-modo="claro"] .dn-ir:active{box-shadow:0 1px 0 #0F7A1F !important}' +
    'html[data-modo="claro"] .dn-pie{color:#5B6B67 !important}' +
    'html[data-modo="claro"] .dn-regalo>img{filter:drop-shadow(0 8px 22px rgba(22,168,43,.35)) !important}' +
    'html[data-modo="claro"] .dn-regalo h2{color:#16A82B !important}' +
    'html[data-modo="claro"] .dn-regalo>p{color:#3D4F4A !important}' +
    'html[data-modo="claro"] .dn-premio{background:#F3F4F6 !important;border:2px solid #E2E4E8 !important}' +
    'html[data-modo="claro"] .dn-premio small{color:#3D4F4A !important}' +
    'html[data-modo="claro"] .dn-fondo{background:rgba(19,50,44,.55) !important}' +
    'html[data-modo="claro"] .dn{border-bottom-color:#C4C9CE !important;box-shadow:0 24px 60px rgba(19,50,44,.25) !important}' +
    'html[data-modo="claro"] .dn-mod button{background:#FFFFFF !important;border-bottom-width:5px !important}' +
    'html[data-modo="claro"] .dn-premio{border-bottom-width:5px !important}';

  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function abrir(p, C) {
    if (abierto || document.getElementById('dnFondo')) return;
    abierto = true;
    if (!document.getElementById('dnCss')) { var st = document.createElement('style'); st.id = 'dnCss'; st.textContent = CSS; document.head.appendChild(st); }
    var u = MCAuth.usuario() || {}, m = u.user_metadata || {};
    var nuevo = !p.apodo && !p.carrera && !p.modalidad, completo = !falta(p);
    var BOTON = completo ? 'Continuar estudiando' : 'Empezar a estudiar';

    var fondo = el('div', 'dn-fondo'); fondo.id = 'dnFondo';
    fondo.setAttribute('role', 'dialog'); fondo.setAttribute('aria-modal', 'true'); fondo.setAttribute('aria-labelledby', 'dnTit');
    var caja = el('form', 'dn'); caja.noValidate = true;
    var top = el('div', 'dn-top');
    // El búho de arriba es el que le tocará: Astra (rosa) si es mujer, Nova si es varón
    // 3 poses de cada uno (assets/buho/poses): 1 de pie, 2 alas arriba, 3 alas abiertas
    function figura(sx, pose) {
      var i = el('img'); i.src = BASE + 'assets/buho/poses/' + (sx === 'mujer' ? 'astra' : 'nova') + '-' + pose + '.webp'; i.alt = ''; return i;
    }
    var img = el('div', 'dn-pj'); top.appendChild(img);
    var poseAct = '';
    function buhoDe(sx, pose) {
      var k = (sx || 'varon') + '|' + pose;
      if (k === poseAct) return;
      poseAct = k; img.textContent = ''; img.appendChild(figura(sx, pose));
      img.classList.remove('dn-cambia'); void img.offsetWidth; img.classList.add('dn-cambia');
    }
    buhoDe(p.sexo, 1);
    ['nova-2', 'astra-2', 'nova-3', 'astra-3'].forEach(function (n) { new Image().src = BASE + 'assets/buho/poses/' + n + '.webp'; });
    var tx = el('div');
    var h = el('h2', null, completo ? 'Revisa tus datos' : nuevo ? '¡Bienvenido, cachimbo!' : 'Completa tus datos'); h.id = 'dnTit'; tx.appendChild(h);
    tx.appendChild(el('p', null, completo ? 'Confirma que estén bien. Si algo cambió, corrígelo aquí.'
      : nuevo ? 'Antes de empezar, cuéntanos quién eres y a qué postulas. Toma menos de un minuto.' : 'Te faltan unos datos para seguir. Toma menos de un minuto.'));
    top.appendChild(tx); caja.appendChild(top);

    function campo(id, etiqueta, nota) {
      var c = el('div', 'dn-c'); c.id = 'dnc_' + id;
      var l = el('label', null, etiqueta); l.htmlFor = 'dn_' + id;
      if (nota) { l.appendChild(document.createTextNode(' ')); l.appendChild(el('small', null, nota)); }
      c.appendChild(l); caja.appendChild(c); return c;
    }
    var cN = campo('nombre', 'Nombre completo');
    var iN = el('input'); iN.id = 'dn_nombre'; iN.maxLength = 80; iN.autocomplete = 'name'; iN.value = p.nombre || m.full_name || m.name || ''; cN.appendChild(iN);
    var cA = campo('apodo', 'Apodo', '(así sales en el ranking)');
    var iA = el('input'); iA.id = 'dn_apodo'; iA.maxLength = 30; iA.placeholder = 'Ej.: Rojitas'; iA.value = p.apodo || ''; cA.appendChild(iA);

    var BLOQ = (C && C.bloques) || [];
    var cB = campo('bloque', 'Bloque');
    var sB = el('select'); sB.id = 'dn_bloque'; cB.appendChild(sB);
    var o0 = el('option', null, 'Elegir bloque…'); o0.value = ''; sB.appendChild(o0);
    BLOQ.forEach(function (b) { var o = el('option', null, 'Bloque ' + b.id + ' · ' + b.nombre); o.value = b.id; sB.appendChild(o); });
    var cC = campo('carrera', 'Carrera a la que postulas');
    var sC = el('select'); sC.id = 'dn_carrera'; cC.appendChild(sC);
    function llenarCarreras(bid, actual) {
      sC.textContent = '';
      var b = BLOQ.filter(function (x) { return x.id === bid; })[0];
      var z = el('option', null, b ? 'Elegir carrera…' : 'Primero elige tu bloque'); z.value = ''; sC.appendChild(z);
      (b ? b.carreras : []).forEach(function (c) { var o = el('option', null, c); o.value = c; sC.appendChild(o); });
      sC.disabled = !b; sC.value = actual || '';
    }
    var bAct = p.carrera && C && C.bloqueDe ? C.bloqueDe(p.carrera) : null;
    sB.value = bAct ? bAct.id : '';
    llenarCarreras(sB.value, bAct && C.oficial ? C.oficial(p.carrera) : '');
    sB.addEventListener('change', function () { llenarCarreras(sB.value, ''); revisar(); });

    var cM = campo('modalidad', 'Modalidad');
    var mod = el('div', 'dn-mod'), modalidad = p.modalidad || '';
    ['Ordinario', 'CPU'].forEach(function (v) {
      var b = el('button', modalidad === v ? 'on' : '', v); b.type = 'button';
      b.addEventListener('click', function () { modalidad = v; [].forEach.call(mod.children, function (x) { x.className = x === b ? 'on' : ''; }); cM.classList.remove('mal'); revisar(); });
      mod.appendChild(b);
    });
    cM.appendChild(mod);

    var cS = campo('sexo', 'Sexo');
    var sexo = p.sexo === 'varon' || p.sexo === 'mujer' ? p.sexo : '';
    var sx = el('div', 'dn-mod');
    [['varon', 'Varón'], ['mujer', 'Mujer']].forEach(function (v) {
      var b = el('button', sexo === v[0] ? 'on' : '', v[1]); b.type = 'button';
      b.addEventListener('click', function () { sexo = v[0]; [].forEach.call(sx.children, function (x) { x.className = x === b ? 'on' : ''; }); cS.classList.remove('mal'); buhoDe(sexo, 2); revisar(); });
      sx.appendChild(b);
    });
    cS.appendChild(sx);

    var ir = el('button', 'dn-ir', BOTON); ir.type = 'submit'; caja.appendChild(ir);
    var msg = el('p', 'dn-msg'); msg.setAttribute('role', 'status'); caja.appendChild(msg);
    caja.appendChild(el('p', 'dn-pie', 'Podrás cambiarlos cuando quieras en tu Perfil.'));

    function datos() { return { nombre: iN.value.trim(), apodo: iA.value.trim(), carrera: sC.value, modalidad: modalidad, sexo: sexo }; }
    function revisar() {
      [cN, cA, cC].forEach(function (c) { if (c.classList.contains('mal')) { var i = c.querySelector('input,select'); if (i && i.value.trim()) c.classList.remove('mal'); } });
      if (sB.value) cB.classList.remove('mal');
      msg.textContent = '';
    }
    [iN, iA, sC].forEach(function (i) { i.addEventListener('input', revisar); i.addEventListener('change', revisar); });

    caja.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = datos(), primero = null;
      [[cN, d.nombre], [cA, d.apodo], [cB, sB.value], [cC, d.carrera], [cM, d.modalidad], [cS, d.sexo]].forEach(function (x) {
        var malo = !x[1]; x[0].classList.toggle('mal', malo); if (malo && !primero) primero = x[0];
      });
      if (primero) {
        msg.textContent = 'Completa los campos en rojo para empezar.';
        var f = primero.querySelector('input,select'); if (f) f.focus(); else primero.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      // Ya estaba completo y no cambió nada: solo se cierra
      if (completo && d.nombre === String(p.nombre || '').trim() && d.apodo === String(p.apodo || '').trim() && d.carrera === p.carrera && d.modalidad === p.modalidad && d.sexo === p.sexo) { cerrar(); return; }
      ir.disabled = true; ir.textContent = 'Guardando…';
      // Seguro: si aún no se corrió supabase/167 (no existe la columna sexo), se guarda lo demás
      // para que nadie quede trabado en esta pantalla
      MCAuth.guardarPerfil(d).catch(function (err) {
        if (err && /sexo/i.test(String(err.message || '')) ) { var d2 = Object.assign({}, d); delete d2.sexo; return MCAuth.guardarPerfil(d2); }
        throw err;
      }).then(function () {
        if (window.MCSonido && MCSonido.toque) try { MCSonido.toque(); } catch (x) {}
        ponerBuho(d.sexo);
        // Alumno nuevo: regalo de bienvenida (supabase/166: 1 día de Doble XP + 100 diamantes, una vez)
        return MCAuth.listo.then(function (c) { return c.rpc('regalo_bienvenida'); })
          .then(function (rr) { return rr && !rr.error && rr.data && rr.data.ok ? rr.data : null; }, function () { return null; });
      }).then(function (regalo) {
        if (regalo) { mostrarRegalo(regalo); return; }
        cerrar();
      }, function (err) { throw err; }).catch(function (err) {
        var c = err && err.code;
        msg.textContent = c === 'sesion-vencida' ? 'Tu sesión venció. Cierra sesión y vuelve a ingresar.'
          : c === '23514' ? 'Algún dato no es válido. Revísalo e inténtalo otra vez.'
          : 'No se pudo guardar. Revisa tu conexión e inténtalo otra vez.';
        ir.disabled = false; ir.textContent = BOTON;
      });
    });

    // Mujer → se le pone Astra; varón → Nova. Solo si recién marca el sexo o si aún usa uno de
    // esos dos (si ya eligió otro búho en Mi colección, no se le cambia).
    function ponerBuho(sx) {
      var C = window.MCColeccion, id = sx === 'mujer' ? 'buho-rosa' : sx === 'varon' ? 'buho-clasico' : '';
      if (!id || !C || !C.poner || !C.puesto) return;
      var ahora = C.puesto('buho');
      if (p.sexo && p.sexo === sx) return;
      if (p.sexo && ahora && ahora !== 'buho-clasico' && ahora !== 'buho-rosa') return;
      if (ahora === id) return;
      C.poner('buho', id).catch(function () {});
    }
    function cerrar() {
      marcarVisto();
      fondo.remove(); document.documentElement.style.overflow = ''; abierto = false;
      document.dispatchEvent(new CustomEvent('mc:datos-completos'));
    }
    function mostrarRegalo(g) {
      caja.textContent = '';
      caja.className = 'dn dn-regalo';
      var im = el('div', 'dn-pj dn-pj-g'); im.appendChild(figura(sexo, 3)); caja.appendChild(im);
      caja.appendChild(el('h2', null, '¡Regalo de bienvenida!'));
      caja.appendChild(el('p', null, 'Por completar tus datos te regalamos:'));
      var l = el('div', 'dn-premios');
      [['⚡', 'Doble XP', (g.horas || 24) + ' horas'], ['💎', (g.diamantes || 100) + ' diamantes', 'para la tienda']].forEach(function (x) {
        var c = el('div', 'dn-premio'); c.appendChild(el('span', 'dn-ico', x[0])); c.appendChild(el('b', null, x[1])); c.appendChild(el('small', null, x[2])); l.appendChild(c);
      });
      caja.appendChild(l);
      var b = el('button', 'dn-ir', '¡A estudiar!'); b.type = 'button'; b.addEventListener('click', function () { cerrar(); location.reload(); });
      caja.appendChild(b);
      if (window.MCSonido && MCSonido.logro) try { MCSonido.logro(); } catch (x) {}
    }

    fondo.appendChild(caja);
    document.body.appendChild(fondo);
    document.documentElement.style.overflow = 'hidden';
    // Cursor en el primer dato que falta
    setTimeout(function () {
      var f = !iN.value.trim() ? iN : !iA.value.trim() ? iA : !sB.value ? sB : !sC.value ? sC : null;   // a los botones (modalidad, sexo) no: el marco parecía «ya elegido»
      if (f) f.focus({ preventScroll: true });
    }, 60);
  }

  // Solo sale si le falta algún dato; con todo lleno, nunca
  function claveVisto() { var u = MCAuth.usuario(); return u ? 'mc_datos_ok:' + u.id : ''; }
  function visto() { try { return !!localStorage.getItem(claveVisto()); } catch (e) { return true; } }
  function marcarVisto() { try { localStorage.setItem(claveVisto(), String(Date.now())); } catch (e) {} }
  function revisarAlumno(u) {
    if (!u || abierto) return;
    MCAuth.perfil().then(function (p) {
      if (!p || !falta(p)) return;   // con sus datos completos ya no sale
      return cargarCarreras().then(function (C) { abrir(p, C); });
    }).catch(function () {});
  }
  if (MCAuth.alCambiar) MCAuth.alCambiar(revisarAlumno);
  if (MCAuth.usuario && MCAuth.usuario()) revisarAlumno(MCAuth.usuario());
})();
