/* =========================================================
   Modo Cachimbo · App instalable
   - Registra sw.js (guarda lo visto para usarlo sin internet)
   - En el inicio: aviso "Instala Modo Cachimbo" (#appInstalar)
     Android/PC: botón que abre el instalador del navegador
     iPhone (Safari): explica Compartir → Agregar a inicio
   - Versión nueva: al volver a la app revisa si hay un sw.js nuevo (sw.js
     recarga las pestañas), y en cualquier página tras 10 min fuera revisa si se
     publicó algo nuevo de esa página o de sus scripts (sin usar Supabase)
   ========================================================= */
(function () {
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/assets\/app\.js(\?.*)?$/, '') : './';
  var CERRADO = 'mc_app_cerrado', DIAS = 14;

  // Dentro de la app de Play Store (com.modocachimbo.app): Google no deja mostrar pagos
  // fuera de Google Play. Se esconden «Pide tu código por WhatsApp» y el
  // aviso de instalar. Activar un código sí se puede. Al abrir la app, Chrome pone como
  // referrer android-app://com.modocachimbo.app; se recuerda mientras la app siga abierta.
  try {
    if (/^android-app:\/\/com\.modocachimbo\.app/.test(document.referrer)) sessionStorage.setItem('mc_en_app', '1');
    if (sessionStorage.getItem('mc_en_app') === '1') {
      document.documentElement.classList.add('mc-app');
      var stApp = document.createElement('style');
      stApp.textContent = 'html.mc-app .mck-wa,html.mc-app #appInstalar,html.mc-app [data-compra]{display:none!important}';
      document.head.appendChild(stApp);
    }
  } catch (e) {}
  window.MCEnApp = document.documentElement.classList.contains('mc-app');

  // Temáticas por fechas (Halloween, …): se ven en todas las páginas menos el panel
  if (!/\/panel\//.test(location.pathname) && !document.getElementById('mcTemaJs')) {
    var tema = document.createElement('script'); tema.id = 'mcTemaJs'; tema.src = BASE + 'assets/tema.js';
    document.head.appendChild(tema);
  }

  // Música para estudiar (demo: solo admin + influencers, lo decide musica.js); no en el panel ni en los juegos con sonido propio
  if (!/\/panel\/|\/(arcade|arcade-retos|duelo|guerra)(\.html)?$/.test(location.pathname) && !document.getElementById('mcMusicaJs')) {
    var mus = document.createElement('script'); mus.id = 'mcMusicaJs'; mus.src = BASE + 'assets/musica.js?v=9'; mus.defer = true;
    document.head.appendChild(mus);
  }

  // Sin internet: sw.js guarda lo que pasa por él. Antes se registraba al terminar de cargar
  // la página (evento load), que con señal lenta a veces nunca llega, y en la primera visita
  // la página y sus scripts ya se habían bajado sin pasar por sw.js: si el alumno cerraba la
  // app y luego la abría sin internet, Chrome mostraba «No se puede acceder a este sitio».
  // Ahora: se registra al toque y, apenas sw.js toma el control por primera vez, se vuelven a
  // pedir la página y sus archivos (casi sin datos: el servidor responde «no cambió») para
  // que queden guardados. También se pide a Chrome que no borre lo guardado si falta espacio.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    var sinControl = !navigator.serviceWorker.controller;
    var guardarLoVisto = function () {
      var urls = [location.href.split('#')[0]];
      try {
        performance.getEntriesByType('resource').forEach(function (r) {
          if (r.name.indexOf(BASE) === 0 && urls.indexOf(r.name) < 0) urls.push(r.name);
        });
      } catch (e) {}
      urls.forEach(function (u) { fetch(u, { credentials: 'same-origin' }).catch(function () {}); });
    };
    if (sinControl) {
      navigator.serviceWorker.addEventListener('controllerchange', function una() {
        navigator.serviceWorker.removeEventListener('controllerchange', una);
        if (document.readyState === 'complete') guardarLoVisto();
        else window.addEventListener('load', guardarLoVisto);
      });
    }
    navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).then(function (reg) {
      document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
    }).catch(function () {});
    try {
      var instalada = window.MCEnApp || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
      if (instalada && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    } catch (e) {}
  }

  // App abierta por días (celular): una página que se queda abierta sigue con el código viejo.
  // Al volver tras 10 min fuera se pregunta al servidor (no a Supabase) si cambió la página
  // o alguno de sus scripts y estilos: son pedidos HEAD, solo cabeceras, casi sin datos.
  // Si cambió: recarga sola; si hay un ejercicio a medias, avisa con un botón para actualizar.
  if (!/\/panel\//.test(location.pathname) && window.fetch) {
    var versiones = null, oculta = 0, revisando = false;
    var archivos = function () {
      var u = [location.pathname];
      Array.prototype.forEach.call(document.querySelectorAll('script[src],link[rel=stylesheet][href]'), function (el) {
        var x = new URL(el.src || el.href, location.href);
        if (x.origin === location.origin && x.href.indexOf(BASE) === 0 && u.indexOf(x.pathname) < 0) u.push(x.pathname);
      });
      return u;
    };
    var leerVersiones = function () {
      return Promise.all(archivos().map(function (p) {
        return fetch(p, { method: 'HEAD', cache: 'no-cache' }).then(function (r) {
          // En GitHub Pages el etag es «hora de publicación-tamaño» y la hora cambia en TODOS los archivos con cada
          // publicación: se compara solo el tamaño, para no recargar cuando el archivo sigue igual
          var et = r.headers.get('etag') || '', m = /^(?:W\/)?"[0-9a-f]+-([0-9a-f]+)"$/i.exec(et);
          return r.ok ? p + '=' + (m ? m[1] : et || r.headers.get('last-modified') || '') : '';
        }).catch(function () { return null; });
      })).then(function (l) { return l.indexOf(null) >= 0 ? null : l.join('|'); });
    };
    // ¿Hay un ejercicio, flashcards o duelo a medias? (recargar haría perder lo avanzado)
    var aMedias = function () {
      if (/duelo(\.html)?$/.test(location.pathname)) return true;
      return ['quizBody', 'juego'].some(function (id) { var e = document.getElementById(id); return e && !e.hidden && e.offsetParent !== null; });
    };
    var avisar = function () {
      if (document.getElementById('mcVersionNueva')) return;
      var b = document.createElement('button'); b.id = 'mcVersionNueva'; b.type = 'button';
      b.textContent = 'Hay una versión nueva · Actualizar';
      b.style.cssText = 'position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:400;border:0;border-radius:99px;padding:11px 18px;background:#C6E000;color:#141a00;font:900 14px Nunito,sans-serif;box-shadow:0 4px 0 #8fa300,0 8px 22px rgba(0,0,0,.35);cursor:pointer';
      b.addEventListener('click', function () { location.reload(); });
      document.body.appendChild(b);
    };
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        oculta = Date.now();
        // La primera vez que se sale de la página se anota qué versión tiene cada archivo
        // (pasados 3 s: al ir a otra página también «se sale» y esos pedidos le quitaban señal a la que se abre)
        if (!versiones && !revisando) setTimeout(function () {
          if (!document.hidden || versiones || revisando) return;
          revisando = true; leerVersiones().then(function (v) { versiones = v; revisando = false; });
        }, 3000);
        return;
      }
      if (!oculta || Date.now() - oculta < 600000 || !versiones || revisando) return;
      revisando = true;
      leerVersiones().then(function (v) {
        revisando = false;
        if (!v || v === versiones) return;
        if (aMedias()) avisar(); else location.reload();
      });
    });
  }

  function instalada() {
    return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  }
  function cerradoHace() {
    try { var t = +localStorage.getItem(CERRADO) || 0; return (Date.now() - t) / 864e5; } catch (e) { return 1e9; }
  }
  var iphone = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  var safari = iphone && !/crios|fxios|edgios/i.test(navigator.userAgent);
  var aviso = null, evento = null;

  function mostrar(modo) {
    aviso = aviso || document.getElementById('appInstalar');
    if (!aviso || instalada() || cerradoHace() < DIAS) return;
    aviso.dataset.modo = modo;
    aviso.hidden = false;
  }
  function cerrar() {
    if (aviso) aviso.hidden = true;
    try { localStorage.setItem(CERRADO, String(Date.now())); } catch (e) {}
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    evento = e;
    mostrar('boton');
  });
  window.addEventListener('appinstalled', function () { if (aviso) aviso.hidden = true; });

  document.addEventListener('DOMContentLoaded', function () {
    aviso = document.getElementById('appInstalar');
    if (!aviso) return;
    aviso.addEventListener('click', function (e) {
      if (e.target.closest('[data-app-cerrar]')) { cerrar(); return; }
      if (e.target.closest('[data-app-instalar]')) {
        if (evento) {
          evento.prompt();
          evento.userChoice.then(function (r) { if (r && r.outcome === 'accepted') aviso.hidden = true; evento = null; });
        } else aviso.classList.add('ver-pasos');
      }
    });
    if (safari) mostrar('iphone');
  });

  window.MCApp = { instalada: instalada };
})();
