/* =========================================================
   Familia → Noticias (publicaciones tipo Facebook)
   - Lo sube el administrador en Panel → Páginas → Noticias
     (panel/noticias-panel.js). Tipos: noticia, comunicado, reto, evento.
   - Se lee con familia_noticias_lista, se reacciona con
     familia_reaccionar y se comenta con familia_comentar /
     familia_comentarios_ver / familia_comentario_borrar
     (supabase/207-familia-noticias.sql). A los comentarios también se
     reacciona, con familia_comentario_reaccionar (supabase/209).
   - window.MCNoticias.tarjeta(n) arma una publicación (el panel la
     usa para su vista previa); MCNoticias.iniciar(caja) arma la pestaña.
   Estilos: assets/familia-noticias.css
   ========================================================= */
(function () {
  var SVG = function (d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>'; };
  var ICO = {
    todo: SVG('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
    noticia: SVG('<path d="M4 5h12v14H6a2 2 0 0 1-2-2V5z"/><path d="M16 9h3a1 1 0 0 1 1 1v7a2 2 0 0 1-4 0"/><path d="M7.5 9h5M7.5 12.5h5M7.5 16h3"/>'),
    comunicado: SVG('<path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z"/><path d="M15 9a3.5 3.5 0 0 1 0 6M18 6.5a7 7 0 0 1 0 11"/>'),
    reto: SVG('<path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 3.6M17 6h2.5a2.5 2.5 0 0 1-2.6 3.6"/><path d="M12 14v3M8.5 20h7M9.5 17h5"/>'),
    evento: SVG('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2.5v2.5H8z" fill="currentColor"/>'),
    fija: SVG('<path d="M9 4h6l-1 6 3 3H7l3-3-1-6z"/><path d="M12 13v7"/>'),
    mundo: SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>'),
    gusta: SVG('<path d="M7 11v9H4.5A1.5 1.5 0 0 1 3 18.5v-6A1.5 1.5 0 0 1 4.5 11H7zm0 0 3.6-7.2a1.8 1.8 0 0 1 3.3 1.3L13 9h5.4a2 2 0 0 1 2 2.4l-1.3 6.8a2.2 2.2 0 0 1-2.2 1.8H7"/>'),
    comentar: SVG('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5v-9z"/>'),
    enviar: SVG('<path d="M4 12 20 4l-4 16-4-6.5L4 12z"/><path d="M12 13.5 20 4"/>'),
    compartir: SVG('<path d="M14 5l7 6.5-7 6.5v-4c-5 0-8.5 1.5-11 5 .8-5.5 4-10 11-10.5V5z"/>'),
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
    flecha: SVG('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    reloj: SVG('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2.5h6"/>'),
    calendario: SVG('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1z"/><path d="M7.8 12.2l2.8 2.8 5.6-5.6" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var TIPOS = { noticia: 'Noticia', comunicado: 'Comunicado', reto: 'Reto', evento: 'Evento' };
  var PLURAL = { todo: 'Todo', noticia: 'Noticias', comunicado: 'Comunicados', reto: 'Retos', evento: 'Eventos' };
  var COLOR = { todo: '', noticia: 'var(--n-azul)', comunicado: 'var(--n-oro)', reto: 'var(--n-reto)', evento: 'var(--n-mora)' };
  // Reacciones con íconos propios (estilo juego: bola de color, sombra abajo y brillo arriba)
  function bola(c, o, dib) {
    return '<svg class="mcn-rx" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="' + o + '"/><circle cx="24" cy="22" r="21" fill="' + c + '"/>' +
      '<ellipse cx="17" cy="11" rx="8" ry="4.5" fill="#fff" opacity=".35" transform="rotate(-24 17 11)"/>' + dib + '</svg>';
  }
  var CARA = '#4A2E00';
  var RX = {
    gusta: bola('#1CB0F6', '#0B7FBF', '<path d="M15 22h4.6v12.5H15a1.6 1.6 0 0 1-1.6-1.6v-9.3A1.6 1.6 0 0 1 15 22z" fill="#fff"/><path d="M21.4 22l4.4-8.4c.6-1.2 2-1.7 3.1-1.1 1.2.6 1.7 2 1.2 3.2L28.6 20h6.3a2.6 2.6 0 0 1 2.5 3.2l-1.8 8.4a3.6 3.6 0 0 1-3.5 2.9H21.4z" fill="#fff"/>'),
    encanta: bola('#FF4B4B', '#C21F35', '<path d="M24 35.5S11.5 28.3 11.5 19.8A6.6 6.6 0 0 1 24 16.4a6.6 6.6 0 0 1 12.5 3.4c0 8.5-12.5 15.7-12.5 15.7z" fill="#fff"/>'),
    divierte: bola('#FFC800', '#D99200', '<path d="M13 19.5q3.5-4 7 0M28 19.5q3.5-4 7 0" fill="none" stroke="' + CARA + '" stroke-width="2.6" stroke-linecap="round"/><path d="M12.5 25h23a11.5 10 0 0 1-23 0z" fill="' + CARA + '"/><path d="M18 31.6a8 4.4 0 0 1 12 0 11.5 7 0 0 1-12 0z" fill="#FF6E84"/><path d="M9.5 21.5q-2.5 4 0 6.5 2.5-2.5 0-6.5zM38.5 21.5q2.5 4 0 6.5-2.5-2.5 0-6.5z" fill="#5FDAFF"/>'),
    asombra: bola('#FFC800', '#D99200', '<path d="M14.5 14.5q3-2.4 6 0M27.5 14.5q3-2.4 6 0" fill="none" stroke="' + CARA + '" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="17.5" cy="20.5" rx="2.6" ry="3.4" fill="' + CARA + '"/><ellipse cx="30.5" cy="20.5" rx="2.6" ry="3.4" fill="' + CARA + '"/><ellipse cx="24" cy="31" rx="4.6" ry="5.6" fill="' + CARA + '"/>'),
    fuego: bola('#FF7A00', '#C94A00', '<path d="M24 9.5c1 5.5 9 8.4 9 16.6a9 9 0 0 1-18 0c0-4.2 2.3-6.7 4-8.6.4 2.5 1.4 4 3 4.6-.9-4.8.6-8.8 2-12.6z" fill="#FFE14D"/><path d="M24 22.5c.6 3 4.6 4.6 4.6 8.6a4.6 4.6 0 0 1-9.2 0c0-2.4 1.4-3.7 2.3-4.7.4 1.3 1 2 1.8 2.2-.3-2.6.1-4.3.5-6.1z" fill="#fff"/>')
  };
  var REAC = [
    ['gusta', RX.gusta, 'Me gusta', '#1CB0F6'], ['encanta', RX.encanta, 'Me encanta', '#FF4B4B'], ['divierte', RX.divierte, 'Me divierte', '#E09A00'],
    ['asombra', RX.asombra, 'Me asombra', '#E09A00'], ['fuego', RX.fuego, '¡Fuego!', '#FF7A00']
  ];
  var REAC_DE = {}; REAC.forEach(function (r) { REAC_DE[r[0]] = r; });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function raiz() { var s = document.querySelector('script[src*="familia-noticias.js"]'); return s ? s.src.replace(/assets\/familia-noticias\.js(\?.*)?$/, '') : ''; }
  var BASE = raiz();

  // Texto: párrafos, saltos de línea, enlaces y #etiquetas
  function formato(t) {
    return String(t || '').trim().split(/\n\s*\n/).map(function (p) {
      var h = esc(p.trim())
        .replace(/(https:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/(^|\s)#([\wáéíóúñÁÉÍÓÚÑ]{2,40})/g, '$1<span class="hash">#$2</span>')
        .replace(/\n/g, '<br>');
      return h ? '<p>' + h + '</p>' : '';
    }).join('');
  }
  var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var DIA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  function hace(f) {
    var d = new Date(f), s = (Date.now() - d) / 1000;
    if (!isFinite(s)) return '';
    if (s < 60) return 'Ahora';
    if (s < 3600) return 'Hace ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'Hace ' + Math.floor(s / 3600) + ' h';
    if (s < 172800) return 'Ayer';
    if (s < 604800) return 'Hace ' + Math.floor(s / 86400) + ' días';
    return d.getDate() + ' ' + MES[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '');
  }
  function hora(d) { var h = d.getHours(), m = d.getMinutes(); return (h % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + (h < 12 ? ' a. m.' : ' p. m.'); }
  function falta(ms) {
    var d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000), m = Math.max(1, Math.floor(ms % 3600000 / 60000));
    return d ? d + (d === 1 ? ' día' : ' días') + (h ? ' ' + h + ' h' : '') : h ? h + ' h' + (h < 6 ? ' ' + m + ' min' : '') : m + ' min';
  }
  function chipFecha(n) {
    if (!n.fecha || (n.tipo !== 'reto' && n.tipo !== 'evento')) return '';
    var d = new Date(n.fecha), r = d - Date.now();
    if (!isFinite(r)) return '';
    if (n.tipo === 'reto') return r > 0 ? '<div class="mcn-fecha">' + ICO.reloj + 'Termina en ' + falta(r) + '</div>' : '<div class="mcn-fecha fin">' + ICO.reloj + 'Reto terminado</div>';
    var cuando = DIA[d.getDay()] + ' ' + d.getDate() + ' ' + MES[d.getMonth()] + ' · ' + hora(d);
    return '<div class="mcn-fecha' + (r < -10800000 ? ' fin' : '') + '">' + ICO.calendario + esc(cuando) + (r > 0 ? ' · faltan ' + falta(r) : r > -10800000 ? ' · ¡es hoy!' : '') + '</div>';
  }
  function total(n) { var t = 0, r = n.reacciones || {}; for (var k in r) t += +r[k] || 0; return t; }
  function cuenta(n) {
    var r = n.reacciones || {}, t = total(n);
    if (!t) return '';
    var top = Object.keys(r).filter(function (k) { return r[k] > 0 && REAC_DE[k]; }).sort(function (a, b) { return r[b] - r[a]; }).slice(0, 3);
    var txt = n.mia ? (t === 1 ? 'Tú' : 'Tú y ' + (t - 1).toLocaleString('es-PE') + (t === 2 ? ' persona más' : ' más')) : t.toLocaleString('es-PE');
    return '<span class="mcn-emo">' + top.map(function (k) { return '<i>' + REAC_DE[k][1] + '</i>'; }).join('') + '</span><span>' + txt + '</span>';
  }
  function nComs(n) { var c = +n.ncom || 0; return c ? '<button type="button" class="mcn-ncom">' + c.toLocaleString('es-PE') + (c === 1 ? ' comentario' : ' comentarios') + '</button>' : ''; }
  function filaCuenta(n) { var a = cuenta(n), b = nComs(n); return a || b ? '<span class="mcn-cr">' + a + '</span>' + b : ''; }
  // Un comentario
  function inicial(t) { return esc((String(t || '?').trim()[0] || '?').toUpperCase()); }
  // Como en el resto de la web: foto con su marco, nivel y pin de Mi colección (assets/tarjeta-perfil.js)
  // y su rango de la semana (assets/rango.js). Con sesión, tocar su foto o su nombre abre su tarjeta
  // de jugador con «Agregar amigo».
  function conSesion() { return !!(window.MCAuth && MCAuth.usuario && MCAuth.usuario()); }
  function rangoDe(xp) {
    var R = window.MCRango, n = R && +xp > 0 ? R.nivel(+xp) : -1;
    return n < 0 ? null : { nom: R.nombre(n), c: R.color(n).c, img: R.svg(n, { mini: true }) };
  }
  function fotoDe(k) {
    if (k.admin) return '<img class="mcn-cav" src="' + BASE + 'assets/app/icono-180.png" alt="">';
    // sin marco (Liseth: en los comentarios solo su foto en círculo)
    var x = { apodo: k.apodo, foto: k.foto, avatar: k.avatar, marco: null, fondo: k.fondo, pin: k.pin, yo: !!k.yo, codigo: conSesion() ? k.codigo : null };
    if (window.MCTarjeta && MCTarjeta.foto) return MCTarjeta.foto(x, 'mcn-cft');
    return k.foto ? '<img class="mcn-cav" src="' + esc(k.foto) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="mcn-cav">' + inicial(k.apodo) + '</span>';
  }
  // Reacciones de un comentario (como Facebook): sus íconos junto a la burbuja y «Me gusta» abajo
  function totalK(k) { var t = 0, r = k.reacciones || {}; for (var x in r) t += +r[x] || 0; return t; }
  function insigniaCom(k) {
    var r = k.reacciones || {}, t = totalK(k);
    if (!t) return '';
    var top = Object.keys(r).filter(function (x) { return r[x] > 0 && REAC_DE[x]; }).sort(function (a, b) { return r[b] - r[a]; }).slice(0, 3);
    return '<span class="mcn-emo">' + top.map(function (x) { return '<i>' + REAC_DE[x][1] + '</i>'; }).join('') + '</span>' + (t > 1 ? '<b>' + t.toLocaleString('es-PE') + '</b>' : '');
  }
  function botonReacCom(k) {
    var r = k.mia && REAC_DE[k.mia];
    return '<button type="button" class="mcn-kr' + (r ? ' on' : '') + '"' + (r ? ' style="--rc:' + r[3] + '"' : '') + ' aria-label="' + (r ? 'Quitar reacción' : 'Me gusta este comentario') + '">' + (r ? r[2] : 'Me gusta') + '</button>';
  }
  function elegir() { return '<div class="mcn-elegir" role="toolbar" aria-label="Reacciones">' + REAC.map(function (r) { return '<button type="button" data-r="' + r[0] + '" aria-label="' + r[2] + '">' + r[1] + '<span>' + r[2] + '</span></button>'; }).join('') + '</div>'; }
  function comentario(k) {
    var rg = k.admin ? null : rangoDe(k.xp_semana), cod = !k.admin && k.codigo && conSesion() ? k.codigo : '';
    var nom = '<b' + (cod ? ' data-jug="' + esc(cod) + '" role="button" tabindex="0" aria-label="Ver el perfil de ' + esc(k.apodo || 'este alumno') + '"' : '') + '>' + esc(k.apodo || 'Cachimbo') + (k.admin || k.ayudante ? ' ' + ICO.check : '') + '</b>';
    // Modo Cachimbo y los ayudantes llevan la palomita de verificado (sin «Oficial»)
    var sub = k.admin ? '' : rg ? '<small class="mcn-crg" style="--rg:' + rg.c + '">' + rg.img + esc(rg.nom) + '</small>' : '';
    return '<div class="mcn-com' + (k.admin ? ' oficial' : '') + (k.yo ? ' mio' : '') + (totalK(k) ? ' con-r' : '') + '" data-k="' + esc(k.id) + '">' + fotoDe(k) + '<div class="mcn-cdat"><div class="mcn-bw"><div class="mcn-burb"><div class="mcn-cnom">' + nom + sub + '</div>' +
      '<p>' + esc(k.texto).replace(/\n/g, '<br>') + '</p></div><span class="mcn-kc">' + insigniaCom(k) + '</span></div>' +
      '<div class="mcn-cpie"><span>' + esc(hace(k.creado)) + '</span>' + botonReacCom(k) + (k.puedo_borrar ? '<button type="button" class="mcn-cborrar">Borrar</button>' : '') + elegir() + '</div></div></div>';
  }
  function botonReac(n) {
    var r = n.mia && REAC_DE[n.mia];
    return '<button type="button" class="mcn-r' + (r ? ' on' : '') + '"' + (r ? ' style="--rc:' + r[3] + '"' : '') + ' aria-label="' + (r ? 'Quitar reacción' : 'Me gusta') + '">' +
      (r ? '<span class="e">' + r[1] + '</span>' + r[2] : ICO.gusta + 'Me gusta') + '</button>';
  }
  // ---------- Imágenes, GIF y videos ----------
  // n.medios = [{u, t: 'img' | 'gif' | 'video', w, h}] y n.formato '1:1' | '4:5'; las antiguas solo traen n.imagen
  function medios(n) {
    var m = Array.isArray(n.medios) ? n.medios.filter(function (x) { return x && /^(https?:|blob:|data:)/.test(x.u || ''); }) : [];
    return m.length ? m : n.imagen ? [{ u: n.imagen, t: 'img' }] : [];
  }
  var QUIETO = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pieza(m, sola) {
    var u = esc(m.u);
    var el = m.t === 'video' ? '<video src="' + u + '#t=0.1" muted loop playsinline preload="metadata" data-auto></video>' : '<img src="' + u + '" alt="" loading="lazy" decoding="async">';
    return el + (m.t === 'gif' ? '<span class="mcn-sello">GIF</span>' : m.t === 'video' ? '<span class="mcn-sello">' + ICO.play + '</span>' : '');
  }
  function mediosHtml(n) {
    var m = medios(n), k = m.length;
    if (!k) return '';
    // Formato estándar de Facebook: cuadrado 1:1 o vertical 4:5 (se ajusta al centro; en grande se ve entera)
    if (k === 1) return '<div class="mcn-media mcn-m1 f-' + (n.formato === '1:1' ? '11' : '45') + '"><button type="button" class="mcn-mc" data-i="0" aria-label="Ver en grande">' + pieza(m[0], true) + '</button></div>';
    var ver = m.slice(0, k > 4 ? 4 : k);
    return '<div class="mcn-media mcn-m' + Math.min(k, 4) + '">' + ver.map(function (x, i) {
      return '<button type="button" class="mcn-mc" data-i="' + i + '" aria-label="Ver en grande">' + pieza(x) + (i === 3 && k > 4 ? '<span class="mcn-mas-n">+' + (k - 4) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  // Los videos se reproducen solos (sin sonido) solo mientras se ven en pantalla
  var VIG = window.IntersectionObserver && !QUIETO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
  }, { threshold: .5 }) : null;
  function vigilar(raizEl) { if (VIG && raizEl) [].forEach.call(raizEl.querySelectorAll('video[data-auto]:not([data-vig])'), function (v) { v.setAttribute('data-vig', ''); VIG.observe(v); }); }

  // Ver en grande (con flechas, deslizar y Esc)
  var LB = null;
  function verGrande(lista, i) {
    if (!LB) {
      LB = document.createElement('div'); LB.className = 'mcn-lb'; LB.setAttribute('role', 'dialog'); LB.setAttribute('aria-modal', 'true'); LB.setAttribute('aria-label', 'Imagen en grande');
      LB.innerHTML = '<div class="mcn-lb-in"></div><button type="button" class="mcn-lb-x" aria-label="Cerrar">✕</button><button type="button" class="mcn-lb-a" aria-label="Anterior">‹</button><button type="button" class="mcn-lb-s" aria-label="Siguiente">›</button><div class="mcn-lb-n"></div>';
      document.body.appendChild(LB);
      var x0 = null;
      LB.addEventListener('click', function (e) {
        if (e.target.closest('.mcn-lb-a')) return LB.ir(-1);
        if (e.target.closest('.mcn-lb-s')) return LB.ir(1);
        if (e.target.closest('.mcn-lb-x') || e.target === LB || e.target.classList.contains('mcn-lb-in')) LB.cerrar();
      });
      LB.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
      LB.addEventListener('pointerup', function (e) { if (x0 != null && Math.abs(e.clientX - x0) > 50) LB.ir(e.clientX < x0 ? 1 : -1); x0 = null; });
      document.addEventListener('keydown', function (e) {
        if (!LB.classList.contains('ver')) return;
        if (e.key === 'Escape') LB.cerrar(); if (e.key === 'ArrowLeft') LB.ir(-1); if (e.key === 'ArrowRight') LB.ir(1);
      });
      LB.pintar = function () {
        var m = LB.lista[LB.i];
        LB.querySelector('.mcn-lb-in').innerHTML = m.t === 'video' ? '<video src="' + esc(m.u) + '" controls autoplay playsinline loop></video>' : '<img src="' + esc(m.u) + '" alt="">';
        LB.querySelector('.mcn-lb-n').textContent = LB.lista.length > 1 ? (LB.i + 1) + ' / ' + LB.lista.length : '';
        LB.querySelector('.mcn-lb-a').hidden = LB.querySelector('.mcn-lb-s').hidden = LB.lista.length < 2;
      };
      LB.ir = function (d) { LB.i = (LB.i + d + LB.lista.length) % LB.lista.length; LB.pintar(); };
      LB.cerrar = function () { LB.classList.remove('ver'); LB.querySelector('.mcn-lb-in').innerHTML = ''; document.documentElement.style.overflow = ''; };
    }
    LB.lista = lista; LB.i = i || 0; LB.pintar(); LB.classList.add('ver'); document.documentElement.style.overflow = 'hidden';
    LB.querySelector('.mcn-lb-x').focus();
  }

  function enlaceOk(u) { u = String(u || '').trim(); return /^https:\/\//.test(u) ? u : /^\/[^/]/.test(u) ? u : ''; }

  // Una publicación
  function tarjeta(n, op) {
    op = op || {};
    var tipo = TIPOS[n.tipo] ? n.tipo : 'noticia', texto = String(n.texto || '').trim();
    var largo = texto.length > 330 || texto.split('\n').length > 6;
    var enl = enlaceOk(n.enlace);
    return '<article class="mcn-post t-' + tipo + (n.fijada ? ' fija' : '') + '" id="noticia-' + esc(n.id) + '" data-id="' + esc(n.id) + '">' +
      (n.fijada ? '<div class="mcn-fija">' + ICO.fija + 'Publicación fijada</div>' : '') +
      '<header class="mcn-cab"><img class="mcn-av" src="' + BASE + 'assets/app/icono-180.png" alt="" width="46" height="46">' +
        '<div class="mcn-quien"><b>Modo Cachimbo ' + ICO.check + '</b><small>' + esc(op.cuando || hace(n.creado)) + (n.editado ? ' · Editado' : '') + ' · ' + ICO.mundo + '</small></div>' +
        '<span class="mcn-tipo">' + ICO[tipo] + '<span>' + TIPOS[tipo] + '</span></span></header>' +
      '<div class="mcn-cuerpo">' +
        (n.titulo ? '<h3 class="mcn-tit">' + esc(n.titulo) + '</h3>' : '') +
        (texto ? '<div class="mcn-txt' + (largo && !op.abierto ? ' corto' : '') + '">' + formato(texto) + '</div>' + (largo && !op.abierto ? '<button type="button" class="mcn-mas">Ver más</button>' : '') : '') +
        chipFecha(n) +
      '</div>' +
      mediosHtml(n) +
      (enl ? '<a class="mcn-btn" href="' + esc(enl) + '"' + (/^https:/.test(enl) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(n.boton || 'Ver más') + ICO.flecha + '</a>' : '') +
      '<div class="mcn-cuenta">' + filaCuenta(n) + '</div>' +
      '<div class="mcn-acc">' + botonReac(n) + '<button type="button" class="mcn-bcom">' + ICO.comentar + 'Comentar</button><button type="button" class="mcn-comp">' + ICO.compartir + 'Compartir</button>' +
        elegir() +
      '</div>' +
      '<div class="mcn-coms" hidden></div>' +
    '</article>';
  }

  function aviso(t) {
    var a = document.createElement('div'); a.className = 'mcn-aviso'; a.textContent = t;
    document.body.appendChild(a); setTimeout(function () { a.remove(); }, 2500);
  }

  // ---------- Pestaña Noticias ----------
  function iniciar(caja) {
    if (!caja) return;
    var CFG = window.MC_CONFIG || {}, LS = 'mc_noticias', VISTO = 'mc_noticias_visto';
    var lista = null, filtro = 'todo';
    caja.classList.add('mcn');
    caja.innerHTML = '<div class="mcn-feed"><div class="mcn-col"><div class="mcn-chips" role="group" aria-label="Filtrar"></div><div class="mcn-lista"><div class="mcn-esq"></div></div></div>' +
      '<aside class="mcn-lado"><div class="mcn-caja"><h4>Filtrar</h4><div class="mcn-filtro"></div></div><div class="mcn-caja"><h4>Retos activos</h4><div class="mcn-retos"></div></div></aside></div>';
    var $l = caja.querySelector('.mcn-lista'), $chips = caja.querySelector('.mcn-chips'), $filtro = caja.querySelector('.mcn-filtro'), $retos = caja.querySelector('.mcn-retos');
    var tab = document.getElementById('t-noticias');

    // Llamar a una función de Supabase: con tu cuenta si ingresaste; si no, como visitante
    function rpc(nombre, args) {
      if (window.MCAuth && MCAuth.usuario()) return MCAuth.listo.then(function (c) { return c.rpc(nombre, args); }).then(function (r) { if (r.error) throw r.error; return r.data; });
      return fetch(CFG.SUPABASE_URL + '/rest/v1/rpc/' + nombre, { method: 'POST', headers: { apikey: CFG.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args), cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('rpc'); return r.json(); });
    }
    function porId(id) { for (var i = 0; i < (lista || []).length; i++) if (String(lista[i].id) === String(id)) return lista[i]; return null; }
    function pintarFiltros() {
      var c = { todo: lista.length };
      lista.forEach(function (n) { c[n.tipo] = (c[n.tipo] || 0) + 1; });
      var tipos = ['todo', 'noticia', 'comunicado', 'reto', 'evento'];
      $filtro.innerHTML = tipos.map(function (t) { return '<button type="button" data-f="' + t + '" class="' + (t === filtro ? 'on' : '') + '"' + (COLOR[t] ? ' style="--c:' + COLOR[t] + '"' : '') + '><i>' + ICO[t] + '</i>' + PLURAL[t] + '<small>' + (c[t] || 0) + '</small></button>'; }).join('');
      $chips.innerHTML = tipos.filter(function (t) { return t === 'todo' || c[t]; }).map(function (t) { return '<button type="button" data-f="' + t + '" class="' + (t === filtro ? 'on' : '') + '"' + (COLOR[t] ? ' style="--c:' + COLOR[t] + '"' : '') + '>' + ICO[t] + PLURAL[t] + '</button>'; }).join('');
      var activos = lista.filter(function (n) { return n.tipo === 'reto' && (!n.fecha || new Date(n.fecha) > Date.now()); });
      $retos.innerHTML = activos.length ? activos.slice(0, 4).map(function (n) {
        var r = n.fecha ? new Date(n.fecha) - Date.now() : 0;
        return '<a href="#noticia-' + esc(n.id) + '"><b>' + esc(n.titulo || String(n.texto || '').slice(0, 60)) + '</b><small>' + (r > 0 ? 'Termina en ' + falta(r) : 'Sin fecha límite') + '</small></a>';
      }).join('') : '<p>No hay retos activos por ahora. ¡Atento a las noticias!</p>';
    }
    function pintar() {
      if (!lista) return;
      pintarFiltros();
      var ver = lista.filter(function (n) { return filtro === 'todo' || n.tipo === filtro; });
      $l.className = 'mcn-lista mcn-col';
      $l.innerHTML = ver.length ? ver.map(function (n) { return tarjeta(n); }).join('') :
        '<div class="mcn-vacio"><img src="' + BASE + 'assets/familia/buho-nova.webp" alt="" width="120" height="120"><b>' + (lista.length ? 'Nada por aquí' : 'Pronto') + '</b><span>' +
        (lista.length ? 'Aún no hay ' + PLURAL[filtro].toLowerCase() + '. Mira las demás publicaciones.' : 'Aquí saldrán las noticias, comunicados, retos y eventos de Modo Cachimbo.') + '</span></div>';
      vigilar($l);
      marcarNuevo();
    }
    function ultima() { return (lista || []).reduce(function (m, n) { return n.creado > m ? n.creado : m; }, ''); }
    function marcarNuevo() {
      if (!tab) return;
      var u = ultima(), v = ''; try { v = localStorage.getItem(VISTO) || ''; } catch (e) { /* nada */ }
      if (tab.getAttribute('aria-selected') === 'true') { if (u) try { localStorage.setItem(VISTO, u); } catch (e) { /* nada */ } tab.classList.remove('nuevo'); return; }
      tab.classList.toggle('nuevo', !!u && u > v);
    }
    if (tab) tab.addEventListener('click', function () { setTimeout(marcarNuevo, 0); });
    function irAlHash() {
      var m = /^#noticia-(\d+)$/.exec(location.hash), el = m && document.getElementById('noticia-' + m[1]);
      if (!el) return;
      var ir = function () { setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.remove('brilla'); void el.offsetWidth; el.classList.add('brilla'); }, 150); };
      // La página vuelve arriba al terminar de cargar: bajar después de eso
      if (document.readyState === 'complete') ir(); else addEventListener('load', ir);
    }
    addEventListener('hashchange', function () { if (/^#noticia-/.test(location.hash)) { filtro = 'todo'; pintar(); irAlHash(); } });

    function recibir(d, guardar) {
      if (!Array.isArray(d)) return;
      lista = d.filter(function (n) { return n && n.id != null; });
      pintar();
      if (guardar) try { localStorage.setItem(LS, JSON.stringify(lista.map(function (n) { var x = Object.assign({}, n); delete x.mia; return x; }))); } catch (e) { /* lleno */ }
    }
    // 1) Lo guardado (al toque) 2) Lo de Supabase sin cuenta 3) Con cuenta, para saber tu reacción
    try { var g = JSON.parse(localStorage.getItem(LS) || 'null'); if (g) recibir(g); } catch (e) { /* nada */ }
    var primero = true;
    function traer() {
      if (!CFG.SUPABASE_URL || !window.fetch) { if (!lista) recibir([]); return; }
      fetch(CFG.SUPABASE_URL + '/rest/v1/rpc/familia_noticias_lista', { method: 'POST', headers: { apikey: CFG.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: '{"p_limite":40}', cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (d) {
          var conMia = lista && lista.some(function (n) { return n.mia; });
          if (!conMia) recibir(d, true);
          if (primero) { primero = false; irAlHash(); }
        }, function () { if (!lista) recibir([]); });
    }
    traer();
    if (window.MCAuth) MCAuth.listo.then(function (c) {
      if (!MCAuth.usuario() || !c) return;
      c.rpc('familia_noticias_lista', { p_limite: 40 }).then(function (r) { if (!r.error) recibir(r.data, true); });
    }, function () { /* sin red */ });

    // Filtros
    caja.addEventListener('click', function (e) {
      var f = e.target.closest('[data-f]');
      if (f && caja.contains(f)) { filtro = f.getAttribute('data-f'); pintar(); return; }
      var mas = e.target.closest('.mcn-mas');
      if (mas) { var t = mas.previousElementSibling; t.classList.remove('corto'); mas.remove(); return; }
      var post = e.target.closest('.mcn-post'); if (!post) return;
      var n = porId(post.getAttribute('data-id')); if (!n) return;
      var r = e.target.closest('.mcn-elegir [data-r]'), kel = e.target.closest('.mcn-com');
      if (r && kel) { cerrarElegir(); reaccionarCom(kel, r.getAttribute('data-r')); return; }
      if (r) { cerrarElegir(); reaccionar(post, n, r.getAttribute('data-r')); return; }
      if (kel && e.target.closest('.mcn-kr')) {
        if (largo) { largo = false; return; }
        var k0 = COMS[kel.getAttribute('data-k')]; if (k0) reaccionarCom(kel, k0.mia ? '' : 'gusta'); return;
      }
      if (e.target.closest('.mcn-r')) {
        if (largo) { largo = false; return; }
        reaccionar(post, n, n.mia ? '' : 'gusta'); return;
      }
      if (e.target.closest('.mcn-comp')) { compartir(n); return; }
      var mc = e.target.closest('.mcn-mc');
      if (mc) { verGrande(medios(n), +mc.getAttribute('data-i')); return; }
      if (e.target.closest('.mcn-bcom, .mcn-ncom')) { abrirComs(post, n, !!e.target.closest('.mcn-bcom')); return; }
      if (e.target.closest('.mcn-cmas')) { cargarComs(post, n, true); return; }
      if (e.target.closest('.mcn-cenv')) { enviarCom(post, n); return; }
      var bb = e.target.closest('.mcn-cborrar');
      if (bb) { borrarCom(post, n, bb.closest('.mcn-com')); return; }
    });
    caja.addEventListener('keydown', function (e) {
      var t = e.target.closest && e.target.closest('.mcn-cinp');
      if (t && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); var post = t.closest('.mcn-post'), n = porId(post.getAttribute('data-id')); if (n) enviarCom(post, n); }
    });
    caja.addEventListener('input', function (e) {
      var t = e.target.closest && e.target.closest('.mcn-cinp'); if (!t) return;
      t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 160) + 'px';
      t.closest('.mcn-cesc').querySelector('.mcn-cenv').disabled = !t.value.trim();
    });
    caja.addEventListener('focusin', function (e) {
      if (e.target.closest && e.target.closest('.mcn-cinp') && window.MCAuth && !MCAuth.usuario()) {
        e.target.blur(); aviso('Ingresa a tu cuenta para comentar');
        MCAuth.listo.then(function () { if (!MCAuth.usuario()) MCAuth.abrirIngreso(); });
      }
    });

    // Sin cuenta, tocar a un alumno pide ingresar (su tarjeta solo se ve con sesión)
    addEventListener('click', function (e) {
      var j = e.target.closest && e.target.closest('.mcn [data-jug]');
      if (!j || conSesion()) return;
      e.preventDefault(); e.stopPropagation();
      aviso('Ingresa a tu cuenta para ver su perfil');
      if (window.MCAuth) MCAuth.listo.then(function () { if (!conSesion()) MCAuth.abrirIngreso(); });
    }, true);

    // ---------- Comentarios ----------
    var miFoto = null, COMS = {};
    function guardarComs(d) { (d || []).forEach(function (k) { if (k && k.id != null) COMS[k.id] = k; }); }
    function miAvatar() {
      if (window.MCTarjeta && MCTarjeta.foto) { var u0 = MCAuth.usuario && MCAuth.usuario(), m0 = (u0 && u0.user_metadata) || {}; return MCTarjeta.foto({ yo: true, apodo: m0.full_name || m0.name || '' }, 'mcn-cft'); }
      if (miFoto) return miFoto;
      var u = window.MCAuth && MCAuth.usuario(), m = (u && u.user_metadata) || {};
      var f = m.avatar_url || m.picture || '';
      return /^https:/.test(f) ? '<img class="mcn-cav" src="' + esc(f) + '" alt="" referrerpolicy="no-referrer">' : '<span class="mcn-cav">' + inicial(m.full_name || m.name || (u && u.email) || '?') + '</span>';
    }
    if (window.MCAuth) MCAuth.listo.then(function () {
      if (!MCAuth.usuario() || !MCAuth.perfil) return;
      MCAuth.perfil().then(function (p) { if (p && /^https:/.test(p.foto_url || '')) miFoto = '<img class="mcn-cav" src="' + esc(p.foto_url) + '" alt="" referrerpolicy="no-referrer">'; }, function () {});
    }, function () {});
    function abrirComs(post, n, enfocar) {
      var c = post.querySelector('.mcn-coms');
      if (c.hidden) {
        c.hidden = false;
        c.innerHTML = '<div class="mcn-clista"><div class="mcn-cesp">Cargando comentarios…</div></div>' +
          (n.comentarios === false ? '<p class="mcn-cerr">Los comentarios de esta publicación están desactivados.</p>' :
          '<div class="mcn-cesc">' + miAvatar() + '<textarea class="mcn-cinp" rows="1" maxlength="500" placeholder="Escribe un comentario…" aria-label="Escribe un comentario"></textarea>' +
          '<button type="button" class="mcn-cenv" aria-label="Enviar" disabled>' + ICO.enviar + '</button></div>');
        cargarComs(post, n);
      }
      if (enfocar) { var t = c.querySelector('.mcn-cinp'); if (t) t.focus(); }
    }
    function cargarComs(post, n, antes) {
      var l = post.querySelector('.mcn-clista'); if (!l) return;
      var mas = l.querySelector('.mcn-cmas'), primero = l.querySelector('.mcn-com');
      if (mas) { mas.disabled = true; mas.textContent = 'Cargando…'; }
      rpc('familia_comentarios_ver', { p_noticia: n.id, p_antes: antes && primero ? +primero.getAttribute('data-k') : null }).then(function (d) {
        d = (d || []).slice().reverse(); guardarComs(d);
        var html = d.map(comentario).join('');
        if (mas) mas.remove();
        var esp = l.querySelector('.mcn-cesp'); if (esp) esp.remove();
        l.insertAdjacentHTML('afterbegin', (d.length >= 20 ? '<button type="button" class="mcn-cmas">Ver comentarios anteriores</button>' : '') + html);
        if (!l.querySelector('.mcn-com')) l.innerHTML = '<div class="mcn-cesp">' + (n.comentarios === false ? 'Sin comentarios.' : 'Sé el primero en comentar.') + '</div>';
      }, function () {
        if (mas) { mas.disabled = false; mas.textContent = 'Ver comentarios anteriores'; }
        var esp = l.querySelector('.mcn-cesp'); if (esp) esp.textContent = 'No se pudieron cargar los comentarios.';
      });
    }
    function contar(post, n, d) { n.ncom = Math.max(0, (+n.ncom || 0) + d); post.querySelector('.mcn-cuenta').innerHTML = filaCuenta(n); }
    function enviarCom(post, n) {
      var t = post.querySelector('.mcn-cinp'), b = post.querySelector('.mcn-cenv'), txt = t ? t.value.trim() : '';
      if (!txt || t.readOnly) return;
      if (!window.MCAuth || !MCAuth.usuario()) { aviso('Ingresa a tu cuenta para comentar'); if (window.MCAuth) MCAuth.abrirIngreso(); return; }
      t.readOnly = true; b.disabled = true;
      rpc('familia_comentar', { p_noticia: n.id, p_texto: txt }).then(function (k) {
        guardarComs([k]);
        var l = post.querySelector('.mcn-clista'), esp = l.querySelector('.mcn-cesp'); if (esp) esp.remove();
        l.insertAdjacentHTML('beforeend', comentario(k));
        t.value = ''; t.style.height = ''; t.readOnly = false; contar(post, n, 1);
      }, function (e) {
        t.readOnly = false; b.disabled = false;
        aviso(/segundos|cerrados|500/.test((e && e.message) || '') ? e.message : 'No se pudo enviar tu comentario');
      });
    }
    function borrarCom(post, n, el) {
      if (!el || el.classList.contains('borrando')) return;
      el.classList.add('borrando');
      rpc('familia_comentario_borrar', { p_id: +el.getAttribute('data-k') }).then(function () { el.remove(); contar(post, n, -1); }, function () { el.classList.remove('borrando'); aviso('No se pudo borrar'); });
    }

    // Elegir reacción: pasar el mouse (PC) o dejar apretado (celular)
    // (sirve igual para la publicación, .mcn-acc, y para cada comentario, .mcn-cpie)
    var abierto = null, tiempo = 0, largo = false, ACC = '.mcn-acc, .mcn-cpie', BOT = '.mcn-r, .mcn-kr, .mcn-elegir';
    function abrirElegir(acc) { cerrarElegir(); abierto = acc && acc.querySelector('.mcn-elegir'); if (abierto) abierto.classList.add('ver'); }
    function cerrarElegir() { clearTimeout(tiempo); if (abierto) abierto.classList.remove('ver'); abierto = null; }
    caja.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var b = e.target.closest(BOT);
      if (b) { clearTimeout(tiempo); var a = b.closest(ACC); if (!abierto || !a.contains(abierto)) tiempo = setTimeout(function () { abrirElegir(a); }, 450); }
    });
    caja.addEventListener('pointerout', function (e) {
      if (e.pointerType !== 'mouse') return;
      var b = e.target.closest(BOT);
      if (b && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(BOT) && e.relatedTarget.closest(ACC) === b.closest(ACC))) {
        clearTimeout(tiempo); tiempo = setTimeout(cerrarElegir, 350);
      }
    });
    caja.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      var b = e.target.closest('.mcn-r, .mcn-kr'); if (!b) { if (abierto && !e.target.closest('.mcn-elegir')) cerrarElegir(); return; }
      largo = false; var p = b.closest(ACC);
      clearTimeout(tiempo); tiempo = setTimeout(function () { largo = true; abrirElegir(p); if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) { /* nada */ } }, 380);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { caja.addEventListener(ev, function (e) { if (e.pointerType !== 'mouse' && !abierto) clearTimeout(tiempo); }); });
    caja.addEventListener('contextmenu', function (e) { if (e.target.closest(BOT)) e.preventDefault(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarElegir(); });

    function pie(post, n) {
      post.querySelector('.mcn-cuenta').innerHTML = filaCuenta(n);
      var b = post.querySelector('.mcn-r'); b.outerHTML = botonReac(n);
    }
    function reaccionar(post, n, tipo) {
      if (!window.MCAuth) return;
      if (!MCAuth.usuario()) {
        aviso('Ingresa a tu cuenta para reaccionar');
        MCAuth.listo.then(function () { if (!MCAuth.usuario()) MCAuth.abrirIngreso(); });
        return;
      }
      var antes = { r: Object.assign({}, n.reacciones || {}), m: n.mia };
      var r = n.reacciones = Object.assign({}, n.reacciones || {});
      if (n.mia) r[n.mia] = Math.max(0, (r[n.mia] || 1) - 1);
      if (tipo) r[tipo] = (r[tipo] || 0) + 1;
      n.mia = tipo || null;
      pie(post, n);
      if (tipo) { var e = post.querySelector('.mcn-r .e'); if (e && e.animate) e.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' }); }
      MCAuth.listo.then(function (c) { return c.rpc('familia_reaccionar', { p_noticia: n.id, p_tipo: tipo || '' }); }).then(function (res) {
        if (res.error) throw res.error;
        n.reacciones = res.data.reacciones || {}; n.mia = res.data.mia || null; pie(post, n);
      }).catch(function () {
        n.reacciones = antes.r; n.mia = antes.m; pie(post, n); aviso('No se pudo guardar tu reacción');
      });
    }
    function pieCom(el, k) {
      el.classList.toggle('con-r', totalK(k) > 0);
      el.querySelector('.mcn-kc').innerHTML = insigniaCom(k);
      el.querySelector('.mcn-kr').outerHTML = botonReacCom(k);
    }
    function reaccionarCom(el, tipo) {
      var k = COMS[el.getAttribute('data-k')];
      if (!k || !window.MCAuth) return;
      if (!MCAuth.usuario()) {
        aviso('Ingresa a tu cuenta para reaccionar');
        MCAuth.listo.then(function () { if (!MCAuth.usuario()) MCAuth.abrirIngreso(); });
        return;
      }
      var antes = { r: Object.assign({}, k.reacciones || {}), m: k.mia };
      var r = k.reacciones = Object.assign({}, k.reacciones || {});
      if (k.mia) r[k.mia] = Math.max(0, (r[k.mia] || 1) - 1);
      if (tipo) r[tipo] = (r[tipo] || 0) + 1;
      k.mia = tipo || null;
      pieCom(el, k);
      if (tipo) { var i = el.querySelector('.mcn-kc .mcn-emo'); if (i && i.animate) i.animate([{ transform: 'scale(.5)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' }); }
      MCAuth.listo.then(function (c) { return c.rpc('familia_comentario_reaccionar', { p_comentario: k.id, p_tipo: tipo || '' }); }).then(function (res) {
        if (res.error) throw res.error;
        k.reacciones = res.data.reacciones || {}; k.mia = res.data.mia || null; pieCom(el, k);
      }).catch(function () {
        k.reacciones = antes.r; k.mia = antes.m; pieCom(el, k); aviso('No se pudo guardar tu reacción');
      });
    }
    function compartir(n) {
      var url = location.origin + location.pathname + '#noticia-' + n.id, titulo = n.titulo || 'Modo Cachimbo';
      if (navigator.share) { navigator.share({ title: titulo, text: titulo, url: url }).catch(function () { /* cancelado */ }); return; }
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { aviso('Enlace copiado'); }, function () { prompt('Copia el enlace:', url); });
    }
  }

  window.MCNoticias = { tarjeta: tarjeta, iniciar: iniciar, vigilar: vigilar, tipos: TIPOS, reacciones: REAC };
})();
