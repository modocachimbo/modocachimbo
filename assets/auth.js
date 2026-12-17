/* =========================================================
   Modo Cachimbo · Cuentas de alumnos (Supabase)
   - Ingresar con Google o con un enlace al correo
   - Botón "Ingresar" / foto del alumno en cualquier elemento
     con el atributo data-mc-auth
   - window.MCAuth para las demás páginas (perfil, progreso…)
   Requiere assets/mc-config.js (SUPABASE_URL y SUPABASE_KEY)
   ========================================================= */
(function () {
  var CFG = window.MC_CONFIG || {};
  var SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.2/dist/umd/supabase.js';
  var script = document.currentScript;
  // Carpeta raíz del sitio, para que los enlaces funcionen desde cualquier página
  var BASE = script && script.src ? script.src.replace(/assets\/auth\.js(\?.*)?$/, '') : './';

  // Abre ya la conexión con Supabase (DNS + TLS) mientras baja el SDK: la primera consulta sale antes
  try {
    if (CFG.SUPABASE_URL && !document.querySelector('link[data-mc-pre]')) {
      var pre = document.createElement('link'); pre.rel = 'preconnect'; pre.href = CFG.SUPABASE_URL; pre.crossOrigin = ''; pre.setAttribute('data-mc-pre', '');
      document.head.appendChild(pre);
    }
  } catch (e) {}

  var cliente = null, sesion = null, perfilCache = null, perfilPedido = null, iniciado = false, sinRed = false;
  var sinRedConCuenta = false;
  function sesionGuardada() {
    try {
      var ref = new URL(CFG.SUPABASE_URL).hostname.split('.')[0];
      var g = JSON.parse(localStorage.getItem('sb-' + ref + '-auth-token') || 'null');
      if (g && g.currentSession) g = g.currentSession;
      return g && g.user && g.user.id && g.refresh_token ? g : null;
    } catch (e) { return null; }
  }
  // Al volver la señal: que supabase renueve la sesión ya (y avise con onAuthStateChange)
  window.addEventListener('online', function () {
    if (sinRedConCuenta && cliente) cliente.auth.getSession().then(function (r) { if (r && r.data && r.data.session) { sesion = r.data.session; sinRedConCuenta = false; } }, function () {});
  });
  var oyentes = [];

  function cargarSDK() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = SDK;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('sin-sdk')); };
      document.head.appendChild(s);
    });
  }

  // Si una consulta vuelve con "JWT expired" (pestaña abierta mucho rato, PC suspendida
  // o reloj de la PC atrasado), renueva la sesión una vez y repite la misma consulta.
  var renovando = null;
  function renovarSesion() {
    if (!renovando) {
      renovando = cliente.auth.refreshSession().then(function (r) {
        return r && r.data && r.data.session ? r.data.session.access_token : null;
      }, function () { return null; });
      renovando.then(function () { setTimeout(function () { renovando = null; }, 3000); });
    }
    return renovando;
  }
  // Candado de la sesión con tope de 4 s. Supabase pide la sesión con un candado del navegador antes de
  // CADA consulta; en algunos celulares (iPhone al volver de segundo plano, la app y el navegador a la vez)
  // ese candado se queda tomado por una renovación colgada y TODAS las consultas esperan para siempre
  // («Cargando…» sin fin, duelos congelados).
  // Candado propio de esta pestaña (sin navigator.locks): las pestañas ya no se hacen esperar entre sí.
  // Si algo se queda colgado más de 1 s, se sigue sin esperarlo.
  var colaSesion = Promise.resolve();
  function candadoSesion(nombre, espera, fn) {
    var ahora = colaSesion.then(function () { return fn(); });
    colaSesion = Promise.race([ahora.catch(function () {}), new Promise(function (r) { setTimeout(r, 1000); })]);
    return ahora;
  }
  function fetchConRenovar(url, init) {
    var u = String(url && url.url || url);
    return fetch(url, init).then(function (res) {
      if (res.status !== 401 || !cliente || !/\/(rest|storage|functions)\/v1\//.test(u)) return res;
      return res.clone().text().then(function (t) {
        if (!/jwt|PGRST30[123]/i.test(t)) return res;
        return renovarSesion().then(function (token) {
          if (!token) return res;
          var h = new Headers(init && init.headers || {});
          h.set('Authorization', 'Bearer ' + token);
          return fetch(url, Object.assign({}, init, { headers: h }));
        });
      }, function () { return res; });
    });
  }

  var listo = (CFG.SUPABASE_URL && CFG.SUPABASE_KEY ? cargarSDK() : Promise.reject(new Error('sin-config')))
    .then(function () {
      cliente = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, lock: candadoSesion },
        global: { fetch: fetchConRenovar }
      });
      cliente.auth.onAuthStateChange(function (evento, s) {
        // Llegó del enlace «Olvidé mi contraseña»: el inicio pide la nueva (inicio.js)
        if (evento === 'PASSWORD_RECOVERY') { try { sessionStorage.setItem('mc_nueva_clave', '1'); } catch (e) {} window.dispatchEvent(new Event('mc-nueva-clave')); }
        // Sin señal con la sesión guardada: un «sin sesión» por falta de internet no la borra
        if (!s && sinRedConCuenta && evento !== 'SIGNED_OUT') return;
        if (s) sinRedConCuenta = false;
        var antes = sesion && sesion.user.id, ahora = s && s.user.id;
        sesion = s;
        if (antes !== ahora) { perfilCache = null; recordarPerfil(null); if (iniciado) { avisar(); marcarVisto(); } }
      });
      // Sesión vencida: supabase la renueva por internet (y sin señal reintenta varios
      // segundos). Si en 3 s no hay respuesta (o no hay señal), se sigue con la guardada.
      var pedido = cliente.auth.getSession(), g = sesionGuardada();
      if (!g || !g.expires_at || g.expires_at * 1000 > Date.now() + 10000) return pedido;
      // Si la renovación llega después de los 3 s, se avisa otra vez (el panel revisa de nuevo
      // la cuenta con la sesión ya renovada, en vez de quedarse pidiendo la contraseña)
      pedido.then(function (r) {
        if (r && r.data && r.data.session) { var tarde = iniciado; sesion = r.data.session; sinRedConCuenta = false; if (tarde) avisar(); }
      }, function () {});
      return Promise.race([pedido, new Promise(function (ok) {
        setTimeout(function () { ok({ data: { session: null }, error: { name: 'AuthRetryableFetchError', message: 'sin respuesta' } }); }, navigator.onLine === false ? 300 : 3000);
      })]);
    })
    .then(function (r) {
      sesion = r.data.session;
      sinRed = !sesion && (navigator.onLine === false || !!(r.error && /fetch|network|retryable/i.test((r.error.name || '') + ' ' + (r.error.message || ''))));
      // Sin internet y con la sesión vencida (más de 1 h sin abrir la app), supabase no la
      // puede renovar y devuelve «sin sesión», pero el alumno sigue siendo el mismo: se usa la
      // sesión guardada en el teléfono para que sus respuestas se anoten (XP, corazones, racha)
      // y se manden solas cuando vuelva la señal (supabase la renueva sola al reconectar).
      if (sinRed) { var g = sesionGuardada(); if (g) { sesion = g; sinRedConCuenta = true; } }
      // Quita el #access_token=… de la barra después de entrar
      if (/access_token=|error_description=/.test(location.hash) || location.href.slice(-1) === '#') {
        history.replaceState(null, '', location.pathname + location.search);
      }
      iniciado = true;
      avisar();
      marcarVisto();
      return cliente;
    });

  // «Activo hoy» en el panel (Grupo VIP): anota que el alumno abrió la web.
  // Como mucho una vez cada 10 minutos por equipo (supabase/94-alumno-visto.sql).
  function marcarVisto() {
    var u = usuario(); if (!u || !cliente) return;
    var k = 'mc_visto_' + u.id, ahora = Date.now();
    try { if (ahora - (+localStorage.getItem(k) || 0) < 600000) return; localStorage.setItem(k, String(ahora)); } catch (e) {}
    cliente.rpc('marcar_visto').then(function () {}, function () {});
  }
  listo.catch(function () { iniciado = true; avisar(); });

  function usuario() { return sesion ? sesion.user : null; }

  function tarjetaChica() {
    var cajas = document.querySelectorAll('[data-mc-auth]:not([data-mc-tarjeta])');
    if (!cajas.length || window.MCTarjeta) return;
    Array.prototype.forEach.call(cajas, function (c) { c.setAttribute('data-mc-tarjeta', ''); c.classList.add('mct-chica'); });
    var cola = ['assets/rango.js?v=185', 'assets/coleccion.js?v=228', 'assets/tarjeta-perfil.js?v=210'];
    (function sig() {
      var u = cola.shift(); if (!u) return;
      var s = document.createElement('script'); s.src = BASE + u; s.onload = s.onerror = sig;
      document.head.appendChild(s);
    })();
  }

  // La racha (assets/racha.js) se carga sola cuando hay alumno con sesión
  var rachaPedida = false;
  function cargarRacha() {
    if (rachaPedida || window.MCRacha || !usuario()) return;
    rachaPedida = true;
    var s = document.createElement('script');
    s.src = BASE + 'assets/racha.js?v=2';
    document.head.appendChild(s);
    // Progreso del estudiante (assets/progreso.js)
    var g = document.createElement('script');
    g.src = BASE + 'assets/progreso.js';
    document.head.appendChild(g);
    // Botón de errores de hoy, abajo a la izquierda (assets/errores.js)
    var er = document.createElement('script');
    er.src = BASE + 'assets/errores.js';
    document.head.appendChild(er);
    // Avisos de temas y cursos nuevos (assets/novedades.js)
    var n = document.createElement('script');
    n.src = BASE + 'assets/novedades.js';
    document.head.appendChild(n);
    // Corazones, misiones del día y XP (assets/corazones.js) y el búho que usa
    var cz = document.createElement('script');
    cz.src = BASE + 'assets/corazones.js?v=27';
    document.head.appendChild(cz);
    // Pantalla echada (PC, tablet o celular en horizontal): la misma tarjeta del inicio (búho, marco,
    // banner y rango), en chiquito, en todas las páginas que tienen el botón de la cuenta.
    // Celular parado: el botón de la cuenta no sale (ahorra espacio; el perfil está en el inicio).
    var pagina = location.href.replace(/[?#].*$/, '').replace(/(^|\/)([^\/.]+)$/, function (m, a, b) { return a + b + '.html'; });   // /perfil = perfil.html
    if (pagina.indexOf(BASE + 'panel/') !== 0 && window.matchMedia && matchMedia('(min-aspect-ratio: 4/3)').matches) tarjetaChica();
    // Cuenta suspendida desde el panel (assets/suspension.js); el panel no se bloquea
    // y el Buzón: sobre con globito junto a corazones y XP (assets/buzon.js)
    if (pagina.indexOf(BASE + 'panel/') !== 0) {
      var bz = document.createElement('script');
      bz.src = BASE + 'assets/buzon.js?v=13';
      document.head.appendChild(bz);
      var su = document.createElement('script');
      su.src = BASE + 'assets/suspension.js?v=2';
      document.head.appendChild(su);
    }
    // Rangos de la semana: tarjeta en el inicio, vitrina en el perfil (assets/rango.js)
    if (!window.MCRango && (pagina === BASE || pagina === BASE + 'index.html' || pagina === BASE + 'perfil.html')) {
      var rg = document.createElement('script');
      rg.src = BASE + 'assets/rango.js?v=185';
      document.head.appendChild(rg);
    }
    if (!window.MCBuho && pagina !== BASE && pagina !== BASE + 'index.html') {
      var bh = document.createElement('script');
      bh.src = BASE + 'assets/buho.js';
      document.head.appendChild(bh);
    }
    // Cursos populares de la semana, solo en el inicio (assets/populares.js)
    if (pagina === BASE || pagina === BASE + 'index.html') {
      var pp = document.createElement('script');
      pp.src = BASE + 'assets/populares.js';
      document.head.appendChild(pp);
      // Top de la semana del simulacro (assets/ranking.js)
      var rk = document.createElement('script');
      rk.src = BASE + 'assets/ranking.js';
      document.head.appendChild(rk);
      // Tu repaso de hoy, debajo de la meta del día (assets/repaso-dia.js)
      var rd = document.createElement('script');
      rd.src = BASE + 'assets/repaso-dia.js';
      document.head.appendChild(rd);
      // El búho con emociones junto al saludo (assets/buho.js)
      var bu = document.createElement('script');
      bu.src = BASE + 'assets/buho.js';
      document.head.appendChild(bu);
    }
  }

  // Web en mantenimiento (Panel → Mantenimiento): en todas las páginas menos el panel, con o sin sesión
  var mantPedido = false;
  function cargarMantenimiento() {
    if (mantPedido || window.MCMant) return;
    mantPedido = true;
    if (location.href.replace(/[?#].*$/, '').indexOf(BASE + 'panel/') === 0) return;
    var m = document.createElement('script');
    m.src = BASE + 'assets/mantenimiento.js?v=3';
    document.head.appendChild(m);
  }

  function avisar() {
    // Página privada sin sesión (venció o cerró sesión): a la bienvenida
    // Sin internet (paquetes de descarga del Laboratorio) la sesión no se puede renovar: no se saca a nadie
    if (window.MC_PRIVADA && cliente && iniciado && !usuario() && window.MC_BIENVENIDA && !sinRed) { window.MC_BIENVENIDA(); return; }
    cargarMantenimiento();
    cargarRacha();
    oyentes.forEach(function (fn) { try { fn(usuario()); } catch (e) {} });
    pintarWidgets();
  }

  function alCambiar(fn) { oyentes.push(fn); }

  function volverAqui() { return location.href.split('#')[0]; }

  function entrarGoogle() {
    return listo.then(function (c) {
      return c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: volverAqui() } });
    });
  }

  function entrarCorreo(correo) {
    return listo.then(function (c) {
      return c.auth.signInWithOtp({ email: correo, options: { emailRedirectTo: volverAqui() } });
    });
  }

  // Correo y contraseña: solo para cuentas creadas a mano en Supabase
  // (Authentication → Add user), por ejemplo la de los revisores de Google Play
  function entrarClave(correo, clave) {
    return listo.then(function (c) { return c.auth.signInWithPassword({ email: correo, password: clave }); });
  }

  // Crear cuenta con correo: Supabase manda un correo para confirmar (si está activado);
  // el nombre va en full_name para que el perfil lo tome (supabase/01-perfiles.sql)
  function crearCuenta(nombre, correo, clave) {
    return listo.then(function (c) {
      return c.auth.signUp({ email: correo, password: clave, options: { data: { full_name: nombre }, emailRedirectTo: volverAqui() } });
    });
  }

  // «¿Olvidaste tu contraseña?»: correo con enlace; al volver, el inicio pide la nueva
  function recuperarClave(correo) {
    return listo.then(function (c) { return c.auth.resetPasswordForEmail(correo, { redirectTo: volverAqui() }); });
  }
  function cambiarClave(clave) {
    return listo.then(function (c) { return c.auth.updateUser({ password: clave }); });
  }

  // Si el servidor no responde (internet lento o sesión ya vencida),
  // signOut devuelve un error y deja la sesión guardada. En ese caso se
  // borra solo en este navegador para que igual quede cerrada.
  function salir() {
    return listo.then(function (c) {
      return c.auth.signOut().then(function (r) {
        if (r && r.error) return c.auth.signOut({ scope: 'local' });
      }, function () { return c.auth.signOut({ scope: 'local' }); });
    }).then(function () { perfilCache = null; recordarPerfil(null); });
  }

  // Sesión vencida: la renueva una vez y repite el pedido
  function vencida(e) { return e && (e.status === 401 || /^PGRST30[123]$/.test(e.code || '') || /jwt/i.test(e.message || '')); }

  // El perfil se guarda 10 min en la sesión del navegador: no se pide en cada página
  function perfilGuardado() {
    try {
      var g = JSON.parse(sessionStorage.getItem('mc_perfil') || 'null');
      return g && g.d && g.d.id === usuario().id && Date.now() - g.t < 10 * 60000 ? g.d : null;
    } catch (e) { return null; }
  }
  function recordarPerfil(p) {
    try { if (p) sessionStorage.setItem('mc_perfil', JSON.stringify({ t: Date.now(), d: p })); else sessionStorage.removeItem('mc_perfil'); } catch (e) {}
    try { if (p) localStorage.setItem('mc_perfil_visto', JSON.stringify({ id: p.id, apodo: p.apodo, nombre: p.nombre, foto_url: p.foto_url, sexo: p.sexo || '' })); else localStorage.removeItem('mc_perfil_visto'); } catch (e) {}
  }
  // Lo último que se vio de tu perfil (nombre y foto): el chip de arriba sale con tu apodo al toque
  // y no con el nombre de Google por un segundo mientras llega tu perfil
  function perfilVisto() {
    try { var v = JSON.parse(localStorage.getItem('mc_perfil_visto') || 'null'); return v && usuario() && v.id === usuario().id ? v : null; } catch (e) { return null; }
  }
  // La mascota del alumno: Astra si es mujer, Nova si es varón (o no lo dijo).
  // MCMascota(n): su ilustración (assets/buho/poses): 1 de pie · 2 alas abiertas · 3 alas arriba
  // Se lee también de la sesión guardada: el búho se dibuja antes de que Supabase termine de cargar
  function mascota() {
    var v = perfilCache || perfilVisto();
    if (!v) { try { var g = sesionGuardada(), w = JSON.parse(localStorage.getItem('mc_perfil_visto') || 'null'); if (g && w && w.id === g.user.id) v = w; } catch (e) {} }
    return v && v.sexo === 'mujer' ? 'astra' : 'nova';
  }
  window.MCMascota = function (n) { return BASE + 'assets/buho/poses/' + mascota() + '-' + (n || 1) + '.webp'; };
  // Cuando llega tu perfil: si los búhos ya dibujados son de la otra mascota, se cambian (Nova ↔ Astra)
  // Clase en <html> (mc-nova / mc-astra): los globos de texto toman su color (verde Nova, magenta Astra)
  function marcarMascota() { var h = document.documentElement, m = mascota(); h.classList.toggle('mc-astra', m === 'astra'); h.classList.toggle('mc-nova', m !== 'astra'); }
  function arreglarMascota() {
    marcarMascota();
    var m = mascota(), otra = m === 'astra' ? 'nova' : 'astra';
    var re = new RegExp('(/buho/(?:disfraces|tutor|simulacro|poses)/)' + otra + '-');
    Array.prototype.forEach.call(document.querySelectorAll('img[src*="/buho/"]'), function (i) {
      var s = i.getAttribute('src'); if (re.test(s)) i.setAttribute('src', s.replace(re, '$1' + m + '-'));
    });
  }
  function perfil(forzar) {
    if (!usuario()) return Promise.resolve(null);
    if (perfilCache && !forzar) return Promise.resolve(perfilCache);
    var g = !forzar && perfilGuardado();
    if (g) { perfilCache = g; recordarPerfil(g); return Promise.resolve(g); }
    // Si ya se está pidiendo, las demás partes de la página esperan esa misma respuesta
    if (perfilPedido && !forzar) return perfilPedido;
    var p = perfilPedido = listo.then(function (c) {
      return c.from('perfiles').select('*').eq('id', usuario().id).maybeSingle();
    }).then(function (r) {
      if (r.error) throw r.error;
      perfilCache = r.data || { id: usuario().id };
      recordarPerfil(perfilCache);
      return perfilCache;
    });
    p.then(function () { if (perfilPedido === p) perfilPedido = null; }, function () { if (perfilPedido === p) perfilPedido = null; });
    return p;
  }

  function guardarPerfil(datos) {
    if (!usuario()) return Promise.reject(new Error('sin-sesion'));
    var fila = Object.assign({}, datos, { id: usuario().id });
    var cli;
    function enviar() { return cli.from('perfiles').upsert(fila).select().single(); }
    return listo.then(function (c) {
      cli = c;
      return enviar();
    }).then(function (r) {
      if (!vencida(r.error)) return r;
      return cli.auth.refreshSession().then(function (s) {
        if (s.error || !s.data.session) { var e = new Error('sesion-vencida'); e.code = 'sesion-vencida'; throw e; }
        return enviar();
      });
    }).then(function (r) {
      if (r.error) { if (vencida(r.error)) r.error.code = 'sesion-vencida'; throw r.error; }
      perfilCache = r.data;
      recordarPerfil(perfilCache);
      pintarWidgets();
      return r.data;
    });
  }

  // Nombre y foto a mostrar: primero el perfil, luego lo que trae Google
  function nombreCorto(p) {
    var u = usuario() || {}, m = u.user_metadata || {};
    var n = (p && (p.apodo || p.nombre)) || m.full_name || m.name || (u.email || '').split('@')[0] || 'Alumno';
    return n.split(' ')[0];
  }
  function foto(p) {
    var m = (usuario() || {}).user_metadata || {};
    var f = (p && p.foto_url) || m.avatar_url || m.picture || '';
    return /^https:\/\//.test(f) ? f : '';
  }

  /* ---------- Interfaz: botón, menú y ventana de ingreso ---------- */

  var CSS = '' +
    '.mcu-btn{background:var(--accent,#C6E000);color:#0e0e0e;font-family:Sora,sans-serif;font-weight:700;font-size:13.5px;padding:9px 20px;border-radius:100px;border:none;cursor:pointer}' +
    '.mcu-btn:hover{opacity:.88}' +
    '.mcu-user{position:relative;display:flex;align-items:center;gap:8px}' +
    '.mcu-chip{display:flex;align-items:center;gap:10px;min-width:132px;max-width:220px;background:var(--surface,#151127);border:1px solid var(--border,#2A2346);color:var(--text,#f2f2f2);border-radius:100px;padding:5px 20px 5px 5px;cursor:pointer;font:600 14.5px Inter,sans-serif}' +
    '.mcu-chip .mcu-nom{flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.mcu-chip:hover{border-color:var(--accent,#C6E000)}' +
    // Donde va la tarjeta del perfil (assets/tarjeta-perfil.js), el chip simple no se muestra mientras se arma
    '[data-mc-tarjeta] .mcu-chip:not(.mct){visibility:hidden}' +
    '.mcu-av{width:34px;height:34px;border-radius:50%;background:var(--accent,#C6E000);color:#0e0e0e;display:flex;align-items:center;justify-content:center;font:800 13px Sora,sans-serif;overflow:hidden;flex-shrink:0}' +
    '.mcu-av img{width:100%;height:100%;object-fit:cover}' +
    '.mct-chica .mcu-chip.mct{zoom:.6;min-width:340px}' +
    // Celular en horizontal (menos de 900 px): la tarjeta del inicio se pondría en modo celular; aquí va igual que en PC
    '@media (max-width:900px){[data-mc-tarjeta].mct-chica .mcu-chip.mct{--h:64px!important;--bi:64px!important;height:64px!important;width:auto!important;min-width:340px!important;padding-right:14px!important}' +
      '[data-mc-tarjeta].mct-chica .mct-caja{width:64px!important;height:64px!important}' +
      '[data-mc-tarjeta].mct-chica .mct .mcu-nom{font-size:28px!important;max-width:100%!important}' +
      '[data-mc-tarjeta].mct-chica .mct-tx{padding-right:58px!important}[data-mc-tarjeta].mct-chica .mct-rg i{width:54px!important;right:10px!important}}' +
    '@media (max-width:600px) and (orientation:portrait){[data-mc-auth]:not([data-mc-tarjeta]) .mcu-user>.mcu-chip,[data-mc-auth]:not([data-mc-tarjeta]) .mcu-user>.mcu-menu{display:none!important}}' +
    '.mcu-menu{display:none;position:absolute;top:calc(100% + 8px);right:0;min-width:190px;background:var(--surface,#151127);border:1px solid var(--border,#2A2346);border-radius:14px;padding:6px;z-index:60;box-shadow:0 20px 40px rgba(0,0,0,.5)}' +
    '.mcu-menu.show{display:block}' +
    '.mcu-menu a,.mcu-menu button{display:block;width:100%;text-align:left;background:none;border:none;color:var(--text,#f2f2f2);font:500 13.5px Inter,sans-serif;padding:10px 12px;border-radius:9px;text-decoration:none;cursor:pointer}' +
    '.mcu-menu a:hover,.mcu-menu button:hover{background:var(--surface-2,#1D1834);color:var(--accent,#C6E000)}' +
    '.mcu-menu small{display:block;color:var(--text-faint,#5f5f5f);font-size:11.5px;padding:6px 12px 8px;border-bottom:1px solid var(--border,#2A2346);margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.mcu-fondo{position:fixed;inset:0;background:rgba(0,0,0,.72);display:none;align-items:center;justify-content:center;z-index:200;padding:16px}' +
    '.mcu-fondo.show{display:flex}' +
    '.mcu-caja{background:var(--surface,#151127);border:1px solid var(--border,#2A2346);border-radius:22px;padding:28px 24px;width:100%;max-width:380px;position:relative;color:var(--text,#f2f2f2);font-family:Inter,sans-serif}' +
    '.mcu-caja h3{font:800 21px Sora,sans-serif;margin:0 0 6px}' +
    '.mcu-caja p.sub{color:var(--text-dim,#9a9a9a);font-size:13px;line-height:1.55;margin:0 0 20px}' +
    '.mcu-x{position:absolute;top:12px;right:14px;background:none;border:none;color:var(--text-dim,#9a9a9a);font-size:22px;cursor:pointer;line-height:1}' +
    '.mcu-google{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:#1f1f1f;border:none;border-radius:12px;padding:12px;font:600 14px Inter,sans-serif;cursor:pointer}' +
    '.mcu-google:hover{background:#ececec}' +
    '.mcu-google svg{width:18px;height:18px}' +
    '.mcu-o{display:flex;align-items:center;gap:10px;color:var(--text-faint,#5f5f5f);font-size:12px;margin:18px 0}' +
    '.mcu-o:before,.mcu-o:after{content:"";flex:1;height:1px;background:var(--border,#2A2346)}' +
    '.mcu-caja input{width:100%;box-sizing:border-box;background:var(--surface-2,#1D1834);border:1px solid var(--border,#2A2346);border-radius:12px;padding:12px;color:var(--text,#f2f2f2);font:500 14px Inter,sans-serif;margin-bottom:10px}' +
    '.mcu-caja input:focus{outline:none;border-color:var(--accent,#C6E000)}' +
    '.mcu-enviar{width:100%;background:var(--accent,#C6E000);color:#0e0e0e;border:none;border-radius:12px;padding:12px;font:700 14px Sora,sans-serif;cursor:pointer}' +
    '.mcu-enviar:disabled,.mcu-google:disabled{opacity:.6;cursor:default}' +
    '.mcu-msg{display:none;margin-top:12px;font-size:12.5px;line-height:1.5;padding:9px 11px;border-radius:9px}' +
    '.mcu-msg.show{display:block}' +
    '.mcu-msg.ok{background:rgba(198,224,0,.1);color:var(--accent,#C6E000)}' +
    '.mcu-msg.error{background:rgba(224,60,60,.08);color:#ff8a8a}' +
    '.mcu-legal{color:var(--text-faint,#5f5f5f);font-size:11px;line-height:1.5;margin-top:16px;text-align:center}' +
    // Estilo grueso: borde inferior que se hunde al tocarlo
    '.mcu-chip{border:2px solid #322B52;border-bottom-width:4px;border-radius:16px;background:#1D1834;padding:4px 18px 4px 4px;font-family:Nunito,Inter,sans-serif;font-weight:800;font-size:14.5px;transition:transform .08s ease;-webkit-tap-highlight-color:transparent}' +
    '.mcu-chip:active{transform:translateY(2px);border-bottom-width:2px;margin-bottom:2px}' +
    '.mcu-av{width:32px;height:32px;font-family:Nunito,Sora,sans-serif;font-weight:900}' +
    '.mcu-btn{border:2px solid var(--accent,#C6E000);border-radius:14px;box-shadow:0 4px 0 #8fa300;font-family:Nunito,Sora,sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:.5px;transition:transform .08s ease,box-shadow .08s ease;margin-bottom:4px}' +
    '.mcu-btn:active{transform:translateY(4px);box-shadow:0 0 0 transparent}' +
    '.mcu-menu{border:2px solid #322B52;border-bottom-width:5px;border-radius:16px;padding:8px}' +
    '.mcu-menu a,.mcu-menu button{font-family:Nunito,Inter,sans-serif;font-weight:800;font-size:14.5px;border-radius:11px}' +
    '.mcu-menu .mcu-tuto{color:var(--accent,#C6E000);white-space:nowrap}' +
    '.mcu-menu [hidden]{display:none}';

  var G_SVG = '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  var modal = null;

  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function estilos() {
    if (document.getElementById('mcu-css')) return;
    var st = el('style'); st.id = 'mcu-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function crearModal() {
    if (modal) return modal;
    estilos();
    var fondo = el('div', 'mcu-fondo');
    fondo.innerHTML =
      '<div class="mcu-caja" role="dialog" aria-modal="true" aria-labelledby="mcu-titulo">' +
        '<button class="mcu-x" type="button" aria-label="Cerrar">×</button>' +
        '<h3 id="mcu-titulo">Ingresa a Modo Cachimbo</h3>' +
        '<p class="sub">Guarda tu avance, activa tus códigos en tu cuenta y estudia desde cualquier equipo.</p>' +
        '<button class="mcu-google" type="button">' + G_SVG + '<span>Continuar con Google</span></button>' +
        '<div class="mcu-o">o con tu correo</div>' +
        '<input type="email" placeholder="tucorreo@gmail.com" autocomplete="email" inputmode="email">' +
        '<button class="mcu-enviar" type="button">Enviarme enlace</button>' +
        '<div class="mcu-msg" role="status"></div>' +
        '<p class="mcu-legal">Solo usamos tu nombre, correo y foto para tu perfil.</p>' +
      '</div>';
    document.body.appendChild(fondo);

    var q = function (s) { return fondo.querySelector(s); };
    var msg = q('.mcu-msg'), input = q('input'), enviar = q('.mcu-enviar'), google = q('.mcu-google');

    function mostrar(texto, tipo) {
      msg.textContent = texto;
      msg.className = 'mcu-msg show ' + tipo;
    }
    function cerrar() { fondo.classList.remove('show'); }

    q('.mcu-x').addEventListener('click', cerrar);
    fondo.addEventListener('click', function (e) { if (e.target === fondo) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });

    google.addEventListener('click', function () {
      google.disabled = true;
      entrarGoogle().then(function (r) {
        if (r && r.error) throw r.error;
      }).catch(function () {
        google.disabled = false;
        mostrar('No se pudo abrir Google. Revisa tu conexión e inténtalo otra vez.', 'error');
      });
    });

    function porCorreo() {
      var correo = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { mostrar('Escribe un correo válido.', 'error'); return; }
      enviar.disabled = true; enviar.textContent = 'Enviando…';
      entrarCorreo(correo).then(function (r) {
        if (r && r.error) throw r.error;
        mostrar('Listo. Revisa tu correo (y la carpeta de spam) y abre el enlace desde este mismo equipo.', 'ok');
        input.value = '';
      }).catch(function (err) {
        var limite = err && (err.status === 429 || /rate|limit/i.test(err.message || ''));
        mostrar(limite ? 'Se enviaron muchos correos. Espera unos minutos o entra con Google.' :
          'No se pudo enviar el correo. Inténtalo otra vez o entra con Google.', 'error');
      }).then(function () {
        enviar.disabled = false; enviar.textContent = 'Enviarme enlace';
      });
    }
    enviar.addEventListener('click', porCorreo);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') porCorreo(); });

    modal = {
      abrir: function () {
        msg.className = 'mcu-msg'; google.disabled = false;
        fondo.classList.add('show');
      }
    };
    return modal;
  }

  function abrirIngreso() { crearModal().abrir(); }

  function pintarWidgets() {
    var cajas = document.querySelectorAll('[data-mc-auth]');
    // Hasta saber si hay sesión no se dibuja nada (evita el parpadeo de "Ingresar")
    if (!cajas.length || !iniciado) return;
    estilos();
    var u = usuario();
    if (u) perfil().then(function () { dibujar(cajas, u); }, function () { dibujar(cajas, u); });
    dibujar(cajas, u);
  }

  function dibujar(cajas, u) {
    Array.prototype.forEach.call(cajas, function (caja) {
      caja.innerHTML = '';
      if (!u) {
        var b = el('button', 'mcu-btn', 'Ingresar');
        b.type = 'button';
        b.addEventListener('click', abrirIngreso);
        caja.appendChild(b);
        return;
      }
      var cont = el('div', 'mcu-user');
      var chip = el('button', 'mcu-chip'); chip.type = 'button';
      chip.setAttribute('aria-haspopup', 'true');
      var pv = perfilCache || perfilVisto(), av = el('span', 'mcu-av'), f = foto(pv), n = nombreCorto(pv);
      if (f) { var img = el('img'); img.alt = ''; img.referrerPolicy = 'no-referrer'; img.src = f; av.appendChild(img); }
      else av.textContent = n.charAt(0).toUpperCase();
      chip.appendChild(av);
      chip.appendChild(el('span', 'mcu-nom', n));
      // Lugar para la racha (lo llena assets/racha.js)
      var racha = el('a', 'mcu-racha'); racha.href = BASE + 'perfil.html#racha';
      racha.setAttribute('data-mc-racha', ''); racha.hidden = true;
      cont.appendChild(racha);

      var menu = el('div', 'mcu-menu');
      menu.appendChild(el('small', '', u.email || ''));
      var aPerfil = el('a', '', 'Mi perfil'); aPerfil.href = BASE + 'perfil.html';
      var aCol = el('a', '', 'Mi colección'); aCol.href = BASE + 'coleccion.html';
      var aAyuda = el('a', '', 'Ayuda y preguntas'); aAyuda.href = BASE + 'ayuda.html';
      var bSalir = el('button', '', 'Cerrar sesión'); bSalir.type = 'button';
      bSalir.addEventListener('click', function () { salir(); });
      // El tutorial de la página (assets/tutorial.js) se vuelve a ver desde aquí
      var bTuto = el('button', 'mcu-tuto', 'Ver tutorial de esta página'); bTuto.type = 'button'; bTuto.hidden = true;
      bTuto.addEventListener('click', function () { menu.classList.remove('show'); window.MCTutorial.abrir(); });
      menu.appendChild(aPerfil); menu.appendChild(aCol); menu.appendChild(aAyuda); menu.appendChild(bTuto); menu.appendChild(bSalir);

      chip.addEventListener('click', function (e) {
        e.stopPropagation();
        bTuto.hidden = !(window.MCTutorial && MCTutorial.hay && MCTutorial.hay());
        menu.classList.toggle('show');
        // Si la foto está a la izquierda, el menú se abre hacia la derecha para no salirse
        menu.style.left = menu.style.right = '';
        if (menu.classList.contains('show') && menu.getBoundingClientRect().left < 8) { menu.style.left = '0'; menu.style.right = 'auto'; }
      });

      cont.appendChild(chip); cont.appendChild(menu);
      caja.appendChild(cont);
    });
    if (u && window.MCRacha) window.MCRacha.pintar();
  }

  document.addEventListener('click', function (e) {
    Array.prototype.forEach.call(document.querySelectorAll('.mcu-menu.show'), function (m) {
      if (!m.parentNode.contains(e.target)) m.classList.remove('show');
    });
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintarWidgets);
  else pintarWidgets();

  window.MCAuth = {
    listo: listo,
    usuario: usuario,
    perfil: perfil,
    perfilVisto: perfilVisto,
    mascota: mascota,
    guardarPerfil: guardarPerfil,
    entrarGoogle: entrarGoogle,
    entrarCorreo: entrarCorreo,
    entrarClave: entrarClave,
    crearCuenta: crearCuenta,
    recuperarClave: recuperarClave,
    cambiarClave: cambiarClave,
    salir: salir,
    alCambiar: alCambiar,
    abrirIngreso: abrirIngreso,
    token: function () { return sesion ? sesion.access_token : ''; },
    base: BASE
  };
  try { marcarMascota(); } catch (e) {}
  // Nova o Astra según el sexo de tu perfil: se pide el perfil (o se usa el guardado) y se corrigen los búhos ya dibujados
  listo.then(function () { if (usuario()) perfil().then(arreglarMascota, function () {}); }, function () {});

})();
