/* =========================================================
   Modo Cachimbo · Temática «Ciudad Neón»
   Colores de noche al atardecer en toda la web (rosa neón, cian,
   naranja). La ciudad (sol de rayas, edificios lejanos, palmeras,
   letreros de neón y autos) va solo detrás del búho del inicio.
   La carga assets/tema.js solo cuando Ciudad Neón está activa.
   Vista previa: cualquier página con ?tematica=neon
   ========================================================= */
(function () {
  window.MCTemas = window.MCTemas || {};
  MCTemas.neon = function (c, h) {
    var raiz = document.documentElement, quitar = [];
    var ROSA = '#FF2D95', ROSA_D = '#B3126A', CIAN = '#2EE6FF', CIAN_D = '#0E8FB0', NAR = '#FF8A3D', AMA = '#FFD23F', MOR = '#8B5CFF';
    var TIT = '"Bungee",Nunito,sans-serif', MANO = '"Permanent Marker",Nunito,sans-serif';

    raiz.classList.add('tema-neon', 'neo-fondo-int', 'neo-calle');
    quitar.push(function () { raiz.classList.remove('tema-neon', 'neo-fondo-int', 'neo-calle'); });

    // Letras urbanas (Google Fonts, libres): Bungee para títulos y Permanent Marker para lo escrito a mano
    var fu = document.createElement('link'); fu.rel = 'stylesheet'; fu.id = 'mcTemaFuentes';
    fu.href = 'https://fonts.googleapis.com/css2?family=Bungee&family=Permanent+Marker&display=swap';
    // Se piden ya: los letreros de la ciudad (texto dentro del SVG) no siempre la piden solos
    fu.onload = function () { try { document.fonts.load('400 20px Bungee'); document.fonts.load('400 16px "Permanent Marker"'); } catch (e) {} };
    (document.head || raiz).appendChild(fu);
    quitar.push(function () { fu.remove(); });

    /* ---------- dibujos ---------- */
    var ESTRELLA = function (col) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5L7 14l-5.3-5 7.2-.9z" fill="' + col + '"/></svg>'; };
    var EDIFICIO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 29V11l7-4v22zM12 29V4l9 4v21zM21 29V14l6 3v12z" fill="#2a0f4a"/><path d="M5 29V11l7-4v22zM12 29V4l9 4v21zM21 29V14l6 3v12z" fill="none" stroke="' + ROSA + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M14.5 10h2M14.5 14h2M14.5 18h2M14.5 22h2M7.5 15h2M7.5 19h2M23 19h2M23 23h2" stroke="' + CIAN + '" stroke-width="1.8" stroke-linecap="round"/></svg>';
    // Gafas de sol del búho dibujado (assets/buho.js): ojos en (70,104) y (130,104)
    var GAFAS = '<g class="acc-gafas">' +
      '<defs><linearGradient id="neoLente" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ROSA + '"/><stop offset=".55" stop-color="#6A1BB0"/><stop offset="1" stop-color="' + CIAN + '"/></linearGradient></defs>' +
      '<path d="M40 92h56q4 0 3 5l-3 11q-4 14-20 14H58q-16 0-19-14l-2-11q-1-5 3-5zM104 92h56q4 0 3 5l-2 11q-3 14-19 14h-18q-16 0-20-14l-3-11q-1-5 3-5z" fill="url(#neoLente)" stroke="#0B0618" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M96 99q4-4 8 0" fill="none" stroke="#0B0618" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M48 99l14 0M112 99l14 0" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".75"/></g>';

    /* ---------- estilos ---------- */
    var st = document.createElement('style'); st.id = 'mcTemaCss';
    st.textContent = [
      // Paleta: noche violeta, rosa neón, cian y atardecer naranja
      'html.tema-neon{--bg:#0A0620;--surface:#150b2e;--surface-2:#1a0e38;--border:#33205c;--borde-g:#33205c;--borde:#33205c;' +
        '--accent:' + ROSA + ';--accent-soft:rgba(255,45,149,.14);--lima:' + ROSA + ';--lima-osc:' + ROSA_D + ';--mat:' + ROSA + ';--text-dim:#b8a8d8;--text-faint:#76669a;' +
        'background:radial-gradient(1200px 520px at 50% 112%,rgba(255,110,60,.42),transparent 62%),radial-gradient(900px 500px at 92% -10%,rgba(46,230,255,.14),transparent 60%),linear-gradient(180deg,#07051a 0%,#120a30 38%,#251046 66%,#3d1350 84%,#5a1a4f 100%) fixed #0A0620;' +
        'scrollbar-color:#4a2a7a #0A0620;accent-color:' + ROSA + '}',
      'html.tema-neon body{background:transparent!important}',
      // Variables del inicio (index.html): el lima pasa a rosa neón y cada área a su color de la ciudad
      'html.tema-neon{--lima-tx:' + ROSA + ';--sobre-lima:#fff;--globo-em:' + ROSA + ';--a-cyt:' + CIAN + ';--a-mat:' + ROSA + ';--a-com:' + NAR + ';--a-soc:' + AMA + ';--halo:rgba(255,45,149,.3);--globo:#1a0b3a;--globo-borde:#5a2a8a;--fondo:#0A0620;--tarjeta:#150b2e;--tarjeta2:#1d1040;--borde:#33205c}',
      'html.tema-neon ::selection{background:rgba(255,45,149,.38);color:#fff}',
      // Áreas: cian en Ciencias, rosa en Matemática, naranja en Comunicación y amarillo en Sociales
      'html.tema-neon{--ac:' + ROSA + ';--ac-rgb:255,45,149;--ac-d:' + ROSA_D + ';--cel:' + CIAN + ';--cel-d:' + CIAN_D + ';--azul:' + CIAN + ';--mor:' + MOR + ';--verde:' + CIAN + ';--ok:' + CIAN + '}',
      'html.tema-neon[data-area="ciencia-tecnologia"],html.tema-neon [data-area="ciencia-tecnologia"]{--ac:' + CIAN + ';--ac-rgb:46,230,255;--ac-d:' + CIAN_D + '}',
      'html.tema-neon[data-area="matematica"],html.tema-neon [data-area="matematica"]{--ac:' + ROSA + ';--ac-rgb:255,45,149;--ac-d:' + ROSA_D + '}',
      'html.tema-neon[data-area="comunicacion"],html.tema-neon [data-area="comunicacion"]{--ac:' + NAR + ';--ac-rgb:255,138,61;--ac-d:#B4501A}',
      'html.tema-neon[data-area="ciencias-sociales"],html.tema-neon [data-area="ciencias-sociales"]{--ac:' + AMA + ';--ac-rgb:255,210,63;--ac-d:#B08A12}',
      // Tarjetas de vidrio oscuro: se ve la ciudad detrás
      'html.tema-neon .saludo,html.tema-neon .course,html.tema-neon .card,html.tema-neon .year-card,html.tema-neon .sal-agenda,html.tema-neon section.panel,html.tema-neon .mcz-mis,html.tema-neon .tema-card,html.tema-neon .stats > div,html.tema-neon .mcr{background:rgba(20,10,44,.55)!important;border-color:rgba(150,90,220,.35)!important;-webkit-backdrop-filter:blur(8px) saturate(1.25);backdrop-filter:blur(8px) saturate(1.25)}',
      'html.tema-neon .course,html.tema-neon .card,html.tema-neon .year-card{box-shadow:0 14px 40px -24px rgba(255,45,149,.45)}',
      // Logo: el verde pasa a rosa neón
      'html.tema-neon img[src*="logo-modo-cachimbo"],html.tema-neon img[src*="logo-mc-"]{filter:hue-rotate(-104deg) saturate(1.5) brightness(1.05) drop-shadow(0 0 10px rgba(255,45,149,.45))}',
      // Botón principal: atardecer
      'html.tema-neon .btn-prin{background:linear-gradient(100deg,' + ROSA + ',' + NAR + ');color:#fff;box-shadow:0 5px 0 ' + ROSA_D + ',0 0 26px rgba(255,45,149,.4);position:relative;overflow:hidden;text-shadow:0 1px 0 rgba(0,0,0,.25)}',
      'html.tema-neon .btn-prin::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-120%);animation:neoBrillo 5s ease-in-out infinite}',
      'html.tema-neon .btn-prin:active{box-shadow:0 1px 0 ' + ROSA_D + '}',
      '@keyframes neoBrillo{0%,60%{transform:translateX(-120%)}100%{transform:translateX(120%)}}',
      'html.tema-neon .mcu-av{background:linear-gradient(135deg,' + ROSA + ',' + MOR + ')!important;color:#fff!important}',
      // Saludo del inicio con brillo de neón
      'html.tema-neon .hola{text-shadow:0 0 18px rgba(255,45,149,.35)}',
      'html.tema-neon .cab{position:relative}',
      '.neo-eyebrow{position:absolute;left:2px;top:-8px;display:block;white-space:nowrap;pointer-events:none;font:400 15px/1.1 ' + MANO + ';letter-spacing:.02em;color:' + CIAN + ';text-shadow:0 0 10px rgba(46,230,255,.7);rotate:-2deg;transform-origin:0 50%}',
      // Respuesta correcta en cian
      'html.tema-neon .option.correct,html.tema-neon .opt-row.correct{background:rgba(46,230,255,.12)!important;border-color:' + CIAN + '!important;border-bottom-color:' + CIAN_D + '!important;box-shadow:0 0 18px rgba(46,230,255,.28)!important}',
      'html.tema-neon .option.correct .letter,html.tema-neon .opt-row.correct .letter{background:' + CIAN + '!important;border-color:' + CIAN + '!important;color:#04222b!important}',
      'html.tema-neon .option.correct span.text,html.tema-neon .opt-row.correct{color:#D7FAFF!important}',
      'html.tema-neon .icon.ok,html.tema-neon .option.correct .icon,html.tema-neon .opt-row.correct svg{color:' + CIAN + '!important}',
      'html.tema-neon .feedback.ok{color:#9FF3FF!important;border-color:rgba(46,230,255,.35)!important;background:rgba(46,230,255,.08)!important}',
      'html.tema-neon[data-area] header.top{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}',
      // Perfil: portada de atardecer
      'html.tema-neon .banda{background:radial-gradient(70px 70px at 80% 70%,' + AMA + ' 0 40%,rgba(255,140,60,.4) 41%,transparent 66%),linear-gradient(180deg,#1a0b3a,#5a1a6a 55%,#FF6A3D)!important}',
      'html.tema-neon .mc-buho{overflow:visible}',
      'html.tema-neon [fill="#C6E000" i]{fill:var(--accent)}html.tema-neon [stroke="#C6E000" i]{stroke:var(--accent)}',
      'html.tema-neon .mcr-p,html.tema-neon .mcr-bt{background:rgba(48,22,86,.45)!important;border-color:rgba(160,100,230,.3)!important}',
      // Flashcards: reverso de atardecer
      'html.tema-neon .carta .reverso{background:linear-gradient(160deg,' + ROSA + ',' + NAR + ')!important;border-color:' + ROSA_D + '!important;border-bottom-color:' + ROSA_D + '!important;color:#fff!important}',

      // Animaciones de la ciudad detrás del búho
      '@keyframes neoVentana{0%,100%{opacity:.9}40%{opacity:.25}55%{opacity:.9}}',
      '@keyframes neoRoja{0%,100%{opacity:1}50%{opacity:.15}}',
      '@keyframes neoParpadeo{0%,18%,22%,62%,64%,100%{opacity:1}20%,63%{opacity:.25}}',
      '@keyframes neoPalma{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.4deg)}}',

      /* --- inicio: azotea de la ciudad detrás del búho --- */
      'html.tema-neon .escena{background:radial-gradient(60% 34% at 50% 78%,rgba(255,120,60,.55),transparent 70%),linear-gradient(180deg,#0d0728 0%,#2a1050 40%,#7a1f63 66%,#ff6a3d 84%,#ffb347 100%)!important;border-color:rgba(255,45,149,.35)!important;box-shadow:0 0 0 1px rgba(46,230,255,.08),0 20px 60px -30px rgba(255,45,149,.6)}',
      'html.tema-neon .escena .nubes,html.tema-neon .escena .plat{display:none}',
      'html.tema-neon .escena::before{opacity:.25}',
      'html.tema-neon .escena .halo{border:0!important;background:radial-gradient(circle,rgba(255,45,149,.35),transparent 65%)!important}',
      '.neo-azotea{position:absolute;inset:0;z-index:-1;pointer-events:none}',
      '.neo-azotea svg{position:absolute;left:0;bottom:0;width:100%;height:100%}',
      '.neo-azotea .v{animation:neoVentana 4s steps(1) infinite}.neo-azotea .v.b{animation-delay:-1.5s;animation-duration:6s}.neo-azotea .v.c{animation-delay:-3s;animation-duration:7.5s}',
      '.neo-azotea .letrero{animation:neoParpadeo 6s linear infinite}.neo-azotea .letrero.b{animation-duration:8.5s;animation-delay:-3s}',
      '.neo-azotea .luz-roja{animation:neoRoja 1.6s steps(1) infinite}',
      '.neo-azotea .neo-autos .ida{animation:neoAutoI 7s linear infinite}.neo-azotea .neo-autos .vuelta{animation:neoAutoV 9s linear infinite;animation-delay:-3s}',
      '@keyframes neoAutoI{from{transform:translateX(-20px)}to{transform:translateX(420px)}}@keyframes neoAutoV{from{transform:translateX(420px)}to{transform:translateX(-20px)}}',
      '.neo-azotea .palma{transform-box:fill-box;transform-origin:50% 100%;animation:neoPalma 6s ease-in-out infinite}.neo-azotea .palma.b{animation-delay:-2s}',
      '.neo-nombre{position:absolute;left:50%;bottom:4.5%;translate:-50% 0;z-index:2;padding:6px 14px 5px;border-radius:10px;background:rgba(10,4,26,.82);border:2px solid ' + ROSA + ';color:#fff;font:400 13px/1.1 ' + TIT + ';letter-spacing:.06em;white-space:nowrap;box-shadow:0 0 16px rgba(255,45,149,.55),inset 0 0 10px rgba(255,45,149,.35);text-shadow:0 0 8px rgba(255,45,149,.9)}',
      '.neo-nombre b{font-weight:400;color:' + CIAN + ';text-shadow:0 0 8px rgba(46,230,255,.9)}',
      'html.tema-neon .acceso{border-color:rgba(46,230,255,.45)!important;box-shadow:0 0 14px -4px rgba(46,230,255,.6),var(--sombra-tarjeta)}',
      'html.tema-neon .acceso svg.ic{color:' + CIAN + ';filter:drop-shadow(0 0 6px rgba(46,230,255,.6))}',
      'html.tema-neon .juego{box-shadow:inset 0 2px 0 rgba(255,255,255,.12),0 0 22px -10px rgba(255,45,149,.6)}',
      'html.tema-neon .globo .gi{background:#1a0b3a!important;box-shadow:inset 0 0 0 2px ' + ROSA + ',0 3px 0 rgba(0,0,0,.25)!important}',
      '.f-neon{--fc:' + ROSA + '}.f-neon .fi{background:#1a0b3a;box-shadow:inset 0 0 0 2px ' + ROSA + '}',
      // Botón «Radio» (música de fondo) en la azotea
      '.neo-radio{position:absolute;left:12px;bottom:4.5%;z-index:3;display:inline-flex;align-items:center;gap:8px;padding:7px 12px 6px;border-radius:12px;border:2px solid ' + CIAN + ';background:rgba(10,4,26,.82);color:#D7FAFF;font:400 12px/1 ' + TIT + ';letter-spacing:.06em;cursor:pointer;box-shadow:0 0 12px rgba(46,230,255,.35);-webkit-tap-highlight-color:transparent}',
      '.neo-radio .eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}',
      '.neo-radio .eq i{display:block;width:3px;height:30%;border-radius:1px;background:currentColor}',
      '.neo-radio.on{border-color:' + ROSA + ';color:#fff;box-shadow:0 0 16px rgba(255,45,149,.6),inset 0 0 10px rgba(255,45,149,.3)}',
      '.neo-radio.on .eq i{background:' + ROSA + ';animation:neoEq .9s ease-in-out infinite}',
      '.neo-radio.on .eq i:nth-child(2){animation-delay:-.3s}.neo-radio.on .eq i:nth-child(3){animation-delay:-.6s}.neo-radio.on .eq i:nth-child(4){animation-delay:-.15s}',
      '@keyframes neoEq{0%,100%{height:25%}50%{height:100%}}',
      '.neo-radio:active{transform:translateY(1px)}',
      '@media (max-width:900px){.neo-nombre{font-size:11px;padding:5px 10px 4px}.neo-eyebrow{display:none}.neo-radio{left:8px;font-size:10.5px;padding:6px 9px 5px}}',

      /* --- páginas interiores: ciudad lejana muy suave al fondo (no en el inicio) --- */
      '.neo-lejos{position:fixed;left:0;right:0;bottom:0;height:clamp(120px,26vh,240px);z-index:-1;pointer-events:none;opacity:.55;-webkit-mask-image:linear-gradient(transparent,#000 45%);mask-image:linear-gradient(transparent,#000 45%)}',
      '.neo-lejos svg{position:absolute;left:50%;bottom:0;height:100%;width:auto;min-width:100%;transform:translateX(-50%)}',
      '.neo-lejos .v{animation:neoVentana 4s steps(1) infinite}.neo-lejos .v.b{animation-delay:-1.5s;animation-duration:6s}.neo-lejos .v.c{animation-delay:-3s;animation-duration:7.5s}',
      '.neo-lejos .luz-roja{animation:neoRoja 1.6s steps(1) infinite}',
      'html:not(.neo-fondo-int) .neo-lejos{display:none}',

      /* --- botones e íconos estilo calle: botón inclinado con borde neón y letra urbana --- */
      'html.neo-calle .course .btn,html.neo-calle a.btn,html.neo-calle button.btn{position:relative;border-radius:6px!important;transform:skewX(-10deg);background:linear-gradient(100deg,' + ROSA + ',#FF5FA8)!important;color:#fff!important;border:0!important;box-shadow:0 4px 0 ' + ROSA_D + ',0 0 16px rgba(255,45,149,.45)!important;letter-spacing:.06em;text-transform:uppercase;font-weight:900!important;transition:transform .1s,box-shadow .1s}',
      'html.neo-calle .course .btn::after,html.neo-calle a.btn::after{content:"";position:absolute;inset:0;border-radius:6px;border:1.5px solid rgba(255,255,255,.35);pointer-events:none}',
      'html.neo-calle .course .btn:hover,html.neo-calle a.btn:hover{box-shadow:0 4px 0 ' + ROSA_D + ',0 0 26px rgba(255,45,149,.75)!important}',
      'html.neo-calle .course .btn:active,html.neo-calle a.btn:active{transform:skewX(-10deg) translateY(3px);box-shadow:0 1px 0 ' + ROSA_D + '!important}',
      'html.neo-calle .course:not(.active) .btn{background:transparent!important;box-shadow:inset 0 0 0 1.5px rgba(160,120,220,.4)!important;color:#8a7aa8!important}',
      // íconos con brillo de neón en dos tonos (cian y un eco rosa corrido)
      'html.neo-calle .course .icon,html.neo-calle .course .icon svg{color:' + CIAN + '!important}',
      'html.neo-calle .course .icon svg{filter:drop-shadow(2px 2px 0 rgba(255,45,149,.75)) drop-shadow(0 0 8px rgba(46,230,255,.65))}',
      'html.neo-calle .course h3{font-family:' + TIT + '!important;font-weight:400!important;letter-spacing:.02em;color:#fff!important;text-shadow:0 0 10px rgba(46,230,255,.6)}',
      'html.neo-calle .course .rule{background:' + ROSA + '!important;box-shadow:0 0 8px ' + ROSA + '}',
      'html.neo-calle .course.active{border-color:rgba(46,230,255,.35)!important}',
      'html.neo-calle .course.active:hover{border-color:' + CIAN + '!important;box-shadow:0 0 0 1px ' + CIAN + ',0 0 30px -6px rgba(46,230,255,.6)!important}',

      /* --- efectos al responder --- */
      '.neo-pop{position:fixed;z-index:9999;pointer-events:none;width:30px;left:50%;bottom:90px;animation:neoPop 1.3s cubic-bezier(.2,.7,.3,1) forwards}',
      '.neo-pop svg{display:block;width:100%;filter:drop-shadow(0 0 8px currentColor)}',
      '@keyframes neoPop{0%{transform:translate(-50%,0) scale(.3) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(calc(-50% + var(--dx)),var(--dy)) scale(1) rotate(var(--r));opacity:0}}',
      '.neo-respeto{position:fixed;z-index:9999;pointer-events:none;left:50%;top:38%;translate:-50% 0;font:400 26px/1 ' + TIT + ';color:' + AMA + ';-webkit-text-stroke:1.5px #3a1000;paint-order:stroke fill;text-shadow:0 0 14px rgba(255,210,63,.85),0 4px 0 #7a3a00;white-space:nowrap;animation:neoRespeto 1.4s ease-out forwards}',
      '@keyframes neoRespeto{0%{transform:scale(.4);opacity:0}20%{transform:scale(1.15);opacity:1}35%{transform:scale(1)}100%{transform:translateY(-90px);opacity:0}}',
      // Algunas páginas fijan la letra de todo con !important: los letreros conservan la suya
      '.neo-azotea text,.neo-nombre,.neo-respeto,.neo-radio{font-family:' + TIT + '!important}.neo-eyebrow{font-family:' + MANO + '!important}',
      '@media (prefers-reduced-motion:reduce){.neo-azotea *,html.tema-neon .btn-prin::after{animation:none!important}}'
    ].join('\n');
    (document.head || raiz).appendChild(st);
    quitar.push(function () { st.remove(); });

    /* ---------- la ciudad (se arma una vez: edificios, ventanas y palmeras) ---------- */
    var semilla = 7;
    function azar() { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; }
    // Fila de edificios con ventanas prendidas. y0 = suelo, alto = [min,max]
    function edificios(x0, x1, y0, alto, color, ventanas, borde) {
      var s = '', x = x0;
      while (x < x1) {
        var w = 40 + Math.floor(azar() * 70), hh = alto[0] + Math.floor(azar() * (alto[1] - alto[0])), top = y0 - hh;
        s += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + hh + '" fill="' + color + '"' + (borde ? ' stroke="' + borde + '" stroke-width="1.2"' : '') + '/>';
        if (azar() < .3) s += '<rect x="' + (x + w / 2 - 1) + '" y="' + (top - 26) + '" width="2" height="26" fill="' + color + '"/><circle class="luz-roja" cx="' + (x + w / 2) + '" cy="' + (top - 27) + '" r="2.6" fill="#ff3b4f"/>';
        if (ventanas) {
          for (var vy = top + 12; vy < y0 - 14; vy += 16) for (var vx = x + 7; vx < x + w - 10; vx += 13) {
            var r = azar();
            if (r < .34) s += '<rect class="v' + (r < .08 ? ' b' : r < .14 ? ' c' : '') + '" x="' + vx + '" y="' + vy + '" width="6" height="8" fill="' + (r < .22 ? '#FFD98A' : r < .29 ? CIAN : '#FF7AC2') + '" opacity=".85"/>';
          }
        }
        x += w + 2 + Math.floor(azar() * 6);
      }
      return s;
    }
    function palma(x, y, alto, clase, color) {
      var t = y - alto, k = alto / 160;
      return '<g class="palma ' + (clase || '') + '" fill="' + color + '">' +
        '<path d="M' + (x - 5 * k) + ' ' + y + 'C' + (x - 2 * k) + ' ' + (y - alto * .5) + ' ' + (x + 14 * k) + ' ' + (t + 30 * k) + ' ' + (x + 8 * k) + ' ' + t + 'l' + (8 * k) + ' 0C' + (x + 22 * k) + ' ' + (t + 30 * k) + ' ' + (x + 8 * k) + ' ' + (y - alto * .5) + ' ' + (x + 6 * k) + ' ' + y + 'z"/>' +
        [[-70, 14], [-46, -14], [-10, -30], [30, -22], [64, 6], [80, 30], [-84, 40]].map(function (h) {
          var ex = x + 12 * k + h[0] * k, ey = t + h[1] * k, mx = x + 12 * k + h[0] * .55 * k, my = t - 22 * k + h[1] * .2 * k;
          return '<path d="M' + (x + 12 * k) + ' ' + (t + 2 * k) + 'Q' + mx + ' ' + my + ' ' + ex + ' ' + ey + 'Q' + (mx + 2 * k) + ' ' + (my + 12 * k) + ' ' + (x + 12 * k) + ' ' + (t + 8 * k) + 'z"/>';
        }).join('') + '</g>';
    }
    function sol(cx, cy, r, id) {
      var bandas = '';
      for (var i = 0; i < 6; i++) { var y = cy + r * (.12 + i * .15), g = 2 + i * 2.2; bandas += '<rect x="' + (cx - r) + '" y="' + y + '" width="' + (2 * r) + '" height="' + g + '" fill="#000"/>'; }
      return '<defs><linearGradient id="' + id + 'G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + AMA + '"/><stop offset=".55" stop-color="' + NAR + '"/><stop offset="1" stop-color="' + ROSA + '"/></linearGradient>' +
        '<mask id="' + id + 'M"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#fff"/>' + bandas + '</mask>' +
        '<radialGradient id="' + id + 'A"><stop offset="0" stop-color="#FF8A3D" stop-opacity=".55"/><stop offset="1" stop-color="#FF2D95" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.9) + '" fill="url(#' + id + 'A)"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + 'G)" mask="url(#' + id + 'M)"/>';
    }

    // La ciudad queda lejos, detrás del búho: sol grande, edificios bajos entre neblina rosa,
    // una avenida con autos que pasan y la azotea en primer plano
    var AZOTEA = '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice">' +
      '<defs><linearGradient id="neoBruma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6A3D" stop-opacity="0"/><stop offset="1" stop-color="#FF6A9A" stop-opacity=".45"/></linearGradient></defs>' +
      sol(200, 250, 74, 'neoSolE') +
      // edificios muy lejanos (casi siluetas) y luego los lejanos con ventanitas
      '<g opacity=".55">' + edificios(-10, 410, 268, [14, 52], '#6a2a7a', false) + '</g>' +
      '<rect x="0" y="210" width="400" height="60" fill="url(#neoBruma)"/>' +
      '<g opacity=".9">' + edificios(-6, 410, 274, [10, 40], '#3a1660', true) + '</g>' +
      // torre lejana con letrero
      '<rect x="292" y="198" width="22" height="76" fill="#2c1252"/><rect x="302" y="186" width="2" height="12" fill="#2c1252"/><circle class="luz-roja" cx="303" cy="185" r="1.6" fill="#ff3b4f"/>' +
      '<g class="letrero"><rect x="62" y="226" width="58" height="17" rx="4" fill="#0a0418" stroke="' + ROSA + '" stroke-width="1.6" style="filter:drop-shadow(0 0 4px ' + ROSA + ')"/>' +
        '<text x="91" y="238.5" fill="#FFC1E3" font-size="8" text-anchor="middle" style="font-family:Bungee,Nunito,sans-serif!important">ESTUDIA</text></g>' +
      '<g class="letrero b"><rect x="286" y="208" width="34" height="13" rx="3" fill="#0a0418" stroke="' + CIAN + '" stroke-width="1.4" style="filter:drop-shadow(0 0 4px ' + CIAN + ')"/>' +
        '<text x="303" y="217.6" fill="#D7FAFF" font-size="7" text-anchor="middle" style="font-family:Bungee,Nunito,sans-serif!important">24H</text></g>' +
      // avenida lejana con luces de autos
      '<rect x="0" y="274" width="400" height="8" fill="#1a0a30"/><path d="M0 278h400" stroke="' + AMA + '" stroke-width=".8" stroke-dasharray="8 7" opacity=".4"/>' +
      '<g class="neo-autos"><g class="ida"><circle cx="0" cy="276.4" r="1.3" fill="#fff6d8"/><circle cx="-7" cy="276.4" r="1.1" fill="#ff3b4f"/></g>' +
        '<g class="vuelta"><circle cx="0" cy="279.6" r="1.3" fill="#fff6d8"/><circle cx="7" cy="279.6" r="1.1" fill="#ff3b4f"/></g></g>' +
      palma(26, 300, 120, '', '#0b0418') + palma(372, 300, 104, 'b', '#0b0418') +
      // azotea: piso con borde de neón y baranda
      '<path d="M0 400V300h400v100z" fill="#140827"/><path d="M0 300h400" stroke="' + ROSA + '" stroke-width="2.5" style="filter:drop-shadow(0 0 4px ' + ROSA + ')"/>' +
      '<g stroke="#2a1450" stroke-width="2.2"><path d="M0 284h110M290 284h110"/><path d="M8 284v16M36 284v16M64 284v16M92 284v16M308 284v16M336 284v16M364 284v16M392 284v16"/></g>' +
      '<ellipse cx="200" cy="310" rx="90" ry="9" fill="' + ROSA + '" opacity=".14"/>' +
      '</svg>';

    // Páginas interiores: la ciudad lejana, muy suave, abajo del todo
    var LEJOS = '<svg viewBox="0 0 1600 240" preserveAspectRatio="xMidYMax slice">' +
      '<defs><radialGradient id="neoLejosA"><stop offset="0" stop-color="#FF8A3D" stop-opacity=".5"/><stop offset="1" stop-color="#FF2D95" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="800" cy="240" rx="700" ry="170" fill="url(#neoLejosA)"/>' +
      '<g opacity=".6">' + edificios(0, 1600, 240, [40, 120], '#3a1660', false) + '</g>' +
      '<g>' + edificios(10, 1600, 240, [20, 80], '#1d0b38', true) + '</g>' +
      palma(90, 240, 130, '', '#0d0520') + palma(1510, 240, 120, 'b', '#0d0520') + '</svg>';
    var lejos = null;
    if (!/^\/(index(\.html)?)?$/.test(location.pathname)) {
      lejos = document.createElement('div'); lejos.className = 'neo-lejos'; lejos.setAttribute('aria-hidden', 'true'); lejos.innerHTML = LEJOS;
      var ponerLejos = function () { if (document.body && !lejos.parentNode) document.body.insertBefore(lejos, document.body.firstChild); };
      if (document.body) ponerLejos(); else document.addEventListener('DOMContentLoaded', ponerLejos);
      quitar.push(function () { lejos.remove(); });
    }

    /* ---------- búho dibujado con gafas de sol ---------- */
    function gafas() {
      if (!window.MCBuho) return;
      MCBuho.accesorio = GAFAS;
      document.querySelectorAll('.mc-buho .b-cuerpo').forEach(function (g) { if (!g.querySelector('.acc-gafas')) g.insertAdjacentHTML('beforeend', GAFAS); });
    }

    /* ---------- inicio: saludo y azotea ---------- */
    var EN_INICIO = /(^|\/)(index\.html)?$/.test(location.pathname);
    function inicio() {
      var hNom = document.getElementById('salNombre');
      if (hNom && !document.querySelector('.neo-eyebrow')) hNom.insertAdjacentHTML('beforebegin', '<span class="neo-eyebrow" style="font-family:' + MANO.replace(/"/g, "'") + '!important">Bienvenido a Ciudad Neón</span>');
      var esc = document.getElementById('escena');
      if (esc && !esc.querySelector('.neo-azotea')) {
        var a = document.createElement('div'); a.className = 'neo-azotea'; a.setAttribute('aria-hidden', 'true'); a.innerHTML = AZOTEA;
        esc.insertBefore(a, esc.firstChild);
        var n = document.createElement('div'); n.className = 'neo-nombre'; n.setAttribute('aria-hidden', 'true');
        n.innerHTML = 'Ciudad <b>Neón</b>'; n.style.setProperty('font-family', TIT, 'important');
        esc.appendChild(n);
        if (radio) {
          var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'neo-radio';
          bt.title = 'Música de fondo mientras estudias';
          bt.style.setProperty('font-family', TIT, 'important');
          bt.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="tx"></span>';
          var pintarRadio = function () { var on = radio.on(); bt.classList.toggle('on', on); bt.setAttribute('aria-pressed', on); bt.querySelector('.tx').textContent = on ? 'Radio on' : 'Radio'; };
          bt.addEventListener('click', function (ev) { ev.stopPropagation(); radio.cambiar(); pintarRadio(); });
          pintarRadio();
          esc.appendChild(bt);
        }
      }
      var gl = document.getElementById('globo');
      if (gl && gl.querySelector('.gt') && !gl.querySelector('.gi')) {
        var gi = document.createElement('span'); gi.className = 'gi'; gi.innerHTML = EDIFICIO;
        gl.insertBefore(gi, gl.firstChild);
      }
    }
    quitar.push(function () { document.querySelectorAll('.neo-azotea,.neo-nombre,.neo-eyebrow,.neo-radio').forEach(function (e) { e.remove(); }); });

    /* ---------- el verde limo escrito a mano en cada página pasa a rosa neón ---------- */
    function rgb(r, g, b) { return 'rgba?\\(\\s*' + r + '\\s*,\\s*' + g + '\\s*,\\s*' + b + '\\s*(?:,\\s*([\\d.]+)\\s*)?\\)'; }
    var OSC = new RegExp('#8fa300|#7a8f00|' + rgb(143, 163, 0) + '|' + rgb(122, 143, 0), 'gi'),
        CLARO = new RegExp('#c6e000|' + rgb(198, 224, 0), 'gi'),
        TEXTO = new RegExp('#2b3300|#1f2600|' + rgb(43, 51, 0) + '|' + rgb(31, 38, 0), 'gi'),
        CREMA = new RegExp('#f5ffcc|' + rgb(245, 255, 204), 'gi'),
        BRILLO = new RegExp('#d6f23a|' + rgb(214, 242, 58), 'gi'),
        LIMA = new RegExp([OSC.source, CLARO.source, TEXTO.source, CREMA.source, BRILLO.source].join('|'), 'i');
    function alfa(a) { return a == null ? 1 : +a; }
    function cambiaColor(v, mezcla) {
      return v.replace(OSC, function (m, a, b) { var x = alfa(a != null ? a : b); return mezcla ? 'color-mix(in srgb,color-mix(in srgb,var(--accent) 62%,#000) ' + Math.round(x * 100) + '%,transparent)' : 'rgba(179,18,106,' + x + ')'; })
        .replace(CLARO, function (m, a) { var x = alfa(a); return mezcla ? 'color-mix(in srgb,var(--accent) ' + Math.round(x * 100) + '%,transparent)' : 'rgba(255,45,149,' + x + ')'; })
        .replace(TEXTO, '#ffffff')
        .replace(CREMA, '#ffe0f0')
        .replace(BRILLO, '#FF6FB5');
    }
    var MEZCLA = !!(window.CSS && CSS.supports && CSS.supports('color', 'color-mix(in srgb, red 50%, transparent)'));
    var cambiados = [], vistas = typeof WeakSet === 'function' ? new WeakSet() : null;
    function cambiaReglas(reglas) {
      for (var i = 0; i < reglas.length; i++) {
        var r = reglas[i];
        if (r.cssRules && (r.media || r.conditionText)) { cambiaReglas(r.cssRules); continue; }
        if (!r.selectorText || !r.style || !LIMA.test(r.style.cssText)) continue;
        var esRaiz = /(^|,)\s*(:root|html)\b/.test(r.selectorText), props = [];
        for (var k = 0; k < r.style.length; k++) props.push(r.style[k]);
        props.forEach(function (n) {
          var v = r.style.getPropertyValue(n), pr = r.style.getPropertyPriority(n);
          if (!LIMA.test(v)) return;
          var esVar = n.indexOf('--') === 0;
          if (esVar && esRaiz) return;
          cambiados.push([r.style, n, v, pr]);
          r.style.setProperty(n, cambiaColor(v, MEZCLA && !esVar), pr);
        });
      }
    }
    function recolorear() {
      for (var i = 0; i < document.styleSheets.length; i++) {
        var hj = document.styleSheets[i];
        if (hj.ownerNode === st || (vistas && vistas.has(hj))) continue;
        var reglas; try { reglas = hj.cssRules; } catch (e) { continue; }
        if (vistas) vistas.add(hj);
        cambiaReglas(reglas);
      }
    }
    quitar.push(function () { cambiados.forEach(function (x) { try { x[0].setProperty(x[1], x[2], x[3]); } catch (e) {} }); cambiados = []; });

    var vigia = null, tColor = null;
    function revisar() {
      gafas(); if (EN_INICIO) inicio();
      clearTimeout(tColor); tColor = setTimeout(recolorear, 60);
    }
    function empezar() {
      revisar();
      vigia = new MutationObserver(function () { revisar(); });
      vigia.observe(document.documentElement, { childList: true, subtree: true });
      window.addEventListener('load', recolorear);
    }
    quitar.push(function () {
      if (vigia) vigia.disconnect();
      if (window.MCBuho) MCBuho.accesorio = '';
      document.querySelectorAll('.acc-gafas').forEach(function (e) { e.remove(); });
    });

    /* ---------- sonidos de sintetizador (mismo botón de silencio de siempre) ---------- */
    // assets/sonido.js puede cargar después que la temática (en el inicio va al final): se busca cuando hace falta
    var S = null, M = null, orig = {};
    function cargarS() { S = window.MCSonido || null; M = S && S.motor || null; return !!M; }
    var COLORES = [ROSA, CIAN, AMA, NAR, MOR];
    function estrellas(n) {
      for (var k = 0; k < n; k++) {
        var e = document.createElement('div'); e.className = 'neo-pop'; var col = COLORES[k % COLORES.length];
        e.style.color = col; e.innerHTML = ESTRELLA(col);
        e.style.setProperty('--dx', (Math.random() * 220 - 110).toFixed(0) + 'px'); e.style.setProperty('--dy', (-140 - Math.random() * 140).toFixed(0) + 'px'); e.style.setProperty('--r', (Math.random() * 300 - 150).toFixed(0) + 'deg'); e.style.animationDelay = (k * 0.05) + 's';
        document.body.appendChild(e); setTimeout(e.remove.bind(e), 1800);
      }
    }
    function respeto(tx) {
      var e = document.createElement('div'); e.className = 'neo-respeto'; e.textContent = tx; e.style.setProperty('font-family', TIT, 'important');
      document.body.appendChild(e); setTimeout(e.remove.bind(e), 1500);
    }
    function ponerSonidos() {
    if (!cargarS() || c.sonidos === false || Object.keys(orig).length) return;
    {
      var nota = M.nota, soplo = M.soplo;
      // La menor con sintetizador: bajo grave y arpegio brillante
      var LA2 = 110, LA3 = 220, DO4 = 261.63, MI4 = 329.63, LA4 = 440, DO5 = 523.25, MI5 = 659.25, LA5 = 880;
      function synth(f, t, d, vol) { nota(f, t, d, 'sawtooth', (vol || 0.1) * 0.35); nota(f * 1.006, t, d, 'square', (vol || 0.1) * 0.18); nota(f, t, d, 'triangle', vol || 0.1); }
      var NUEVO = {
        toque: function () { synth(LA5, 0, 0.07, 0.06); },
        area: function () { synth(LA4, 0, 0.09, 0.09); synth(MI5, 0.06, 0.1, 0.08); },
        curso: function () { synth(DO5, 0, 0.09, 0.08); synth(MI5, 0.06, 0.12, 0.08); },
        seccion: function () { synth(MI5, 0, 0.08, 0.07); },
        tema: function () { synth(LA4, 0, 0.08, 0.07); synth(LA5, 0.05, 0.1, 0.06); },
        volver: function () { nota(660, 0, 0.12, 'triangle', 0.14, 330); },
        practicar: function () { nota(LA2, 0, 0.4, 'sawtooth', 0.06); [LA4, DO5, MI5, LA5].forEach(function (f, i) { synth(f, 0.05 + i * 0.06, 0.12, 0.08); }); },
        bien: function () {
          nota(LA2, 0, 0.3, 'triangle', 0.18);
          [LA4, DO5, MI5, LA5].forEach(function (f, i) { synth(f, i * 0.06, 0.14, 0.1); });
          estrellas(5); respeto('+1 RESPETO');
        },
        mal: function () { nota(LA3, 0, 0.35, 'sawtooth', 0.06, 90); nota(LA2, 0.02, 0.4, 'triangle', 0.16, 55); },
        empezar: function () { soplo(0.6, 0.06, 300, 2400); [LA3, DO4, MI4].forEach(function (f) { synth(f, 0.05, 0.8, 0.05); }); nota(LA2, 0.05, 0.8, 'triangle', 0.15); },
        racha: function () { [LA4, DO5, MI5, LA5].forEach(function (f, i) { synth(f, i * 0.05, 0.12, 0.08); }); estrellas(3); },
        abrir: function () { [MI5, LA5].forEach(function (f, i) { synth(f, i * 0.08, 0.16, 0.09); }); soplo(0.4, 0.04, 3000, 7000, 0.25); },
        fin: function (pct) {
          if (pct >= 60) {
            nota(LA2, 0, 0.9, 'triangle', 0.18);
            [LA4, DO5, MI5, LA5, MI5, LA5].forEach(function (f, i) { synth(f, i * 0.09, 0.18, 0.1); });
            estrellas(10); respeto('¡MISIÓN CUMPLIDA!');
          } else { [MI4, DO4, LA3].forEach(function (f, i) { synth(f, i * 0.14, 0.24, 0.08); }); }
        },
        perder: function () { nota(LA3, 0, 0.9, 'sawtooth', 0.05, 70); nota(LA2, 0, 1, 'triangle', 0.16, 40); },
        tic: function (s) { nota(s > 1 ? 1200 : 1500, 0, 0.04, 'square', 0.04); }
      };
      Object.keys(NUEVO).forEach(function (k) { orig[k] = S[k]; S[k] = NUEVO[k]; });
      quitar.push(function () { Object.keys(orig).forEach(function (k) { S[k] = orig[k]; }); });
    }
    }
    if (window.MCSonido) ponerSonidos();
    else { document.addEventListener('DOMContentLoaded', ponerSonidos); window.addEventListener('load', ponerSonidos); }

    /* ---------- Radio: música de fondo propia (synthwave suave, compuesta aquí) ----------
       La menor → Fa → Do → Sol a 96 por minuto: bajo, colchón de acordes, arpegio con eco,
       bombo suave y platillo. Se programa por adelantado con el reloj del audio (no se corta). */
    var radio = (function () {
      if (c.sonidos === false) return null;
      var on = false, bus = null, reloj = null, prox = 0, paso = 0, mira = null;
      try { on = localStorage.getItem(h.AMB) === '1'; } catch (e) {}
      var BPM = 96, SEMI = 60 / BPM / 4; // una semicorchea
      // Acordes (Hz): bajo, notas del colchón y arpegio
      var ACORDES = [
        { b: 55, pad: [220, 261.63, 329.63], arp: [440, 523.25, 659.25, 880, 659.25, 523.25] },        // La menor
        { b: 43.65, pad: [174.61, 220, 261.63], arp: [349.23, 440, 523.25, 698.46, 523.25, 440] },     // Fa
        { b: 65.41, pad: [196, 261.63, 329.63], arp: [392, 523.25, 659.25, 783.99, 659.25, 523.25] },  // Do
        { b: 49, pad: [196, 246.94, 293.66], arp: [392, 493.88, 587.33, 783.99, 587.33, 493.88] }      // Sol
      ];
      // Melodía lenta encima (una nota por tiempo, 0 = silencio), 4 compases
      var MELO = [880, 0, 783.99, 659.25, 698.46, 0, 659.25, 523.25, 659.25, 0, 783.99, 880, 783.99, 0, 587.33, 0];
      function voz(a, f, t, dur, tipo, vol, destino, ataque) {
        var o = a.createOscillator(), g = a.createGain();
        o.type = tipo; o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + (ataque || 0.01));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(destino); o.start(t); o.stop(t + dur + 0.05);
      }
      function bombo(a, t) {
        var o = a.createOscillator(), g = a.createGain();
        o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.18);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        o.connect(g); g.connect(bus.seco); o.start(t); o.stop(t + 0.32);
      }
      function platillo(a, t, vol) {
        var src = a.createBufferSource(), g = a.createGain(); src.buffer = bus.ruido;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        src.connect(bus.agudo); bus.agudo.connect(g); g.connect(bus.seco); src.start(t); src.stop(t + 0.08);
      }
      function programar(a, i, t) {
        var compas = Math.floor(i / 16) % 4, s16 = i % 16, ac = ACORDES[compas];
        // bajo: corcheas que laten
        if (s16 % 2 === 0) voz(a, ac.b * (s16 % 8 === 6 ? 2 : 1), t, SEMI * 1.8, 'triangle', 0.22, bus.seco);
        // colchón de acordes al inicio de cada compás
        if (s16 === 0) ac.pad.forEach(function (f) { voz(a, f, t, SEMI * 16, 'sawtooth', 0.018, bus.suave, 0.6); voz(a, f * 1.005, t, SEMI * 16, 'triangle', 0.03, bus.suave, 0.6); });
        // arpegio con eco
        voz(a, ac.arp[s16 % ac.arp.length], t, SEMI * 0.9, 'square', 0.022, bus.eco);
        // melodía (desde la segunda vuelta)
        if (i >= 64 && s16 % 4 === 0) { var m = MELO[(compas * 4) + s16 / 4]; if (m) { voz(a, m, t, SEMI * 3.6, 'triangle', 0.06, bus.eco, 0.03); voz(a, m * 2, t, SEMI * 2, 'sine', 0.012, bus.eco); } }
        // ritmo: bombo en 1 y 3, platillo en contratiempo
        if (s16 % 8 === 0) bombo(a, t);
        if (s16 % 4 === 2) platillo(a, t, 0.05);
      }
      function tic() {
        var a = M && M.audio(); if (!a || !bus) return;
        while (prox < a.currentTime + 0.25) { programar(a, paso, prox); paso++; prox += SEMI; }
      }
      function arrancar() {
        if (bus || !on || !cargarS() || !S.activo) return;
        var a = M.audio(); if (!a || a.state !== 'running') return;
        var out = a.createGain(); out.gain.setValueAtTime(0.0001, a.currentTime); out.gain.exponentialRampToValueAtTime(0.55, a.currentTime + 2);
        out.connect(M.salida());
        var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.connect(out);
        var suave = a.createBiquadFilter(); suave.type = 'lowpass'; suave.frequency.value = 900; suave.connect(out);
        var eco = a.createGain(), dl = a.createDelay(1), fb = a.createGain(), wet = a.createGain();
        dl.delayTime.value = SEMI * 3; fb.gain.value = 0.35; wet.gain.value = 0.45;
        eco.connect(lp); eco.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(lp);
        var agudo = a.createBiquadFilter(); agudo.type = 'highpass'; agudo.frequency.value = 7000;
        var n = Math.floor(a.sampleRate * 0.1), rb = a.createBuffer(1, n, a.sampleRate), d = rb.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        bus = { out: out, seco: lp, suave: suave, eco: eco, agudo: agudo, ruido: rb };
        prox = a.currentTime + 0.1; paso = 0;
        reloj = setInterval(tic, 90); tic();
      }
      function parar() {
        if (!bus) return;
        clearInterval(reloj); reloj = null;
        var b = bus; bus = null;
        try { var a = b.out.context; b.out.gain.cancelScheduledValues(a.currentTime); b.out.gain.setValueAtTime(b.out.gain.value || 0.5, a.currentTime); b.out.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.8); } catch (e) {}
        setTimeout(function () { try { b.out.disconnect(); } catch (e) {} }, 900);
      }
      // El navegador solo deja sonar después de un toque
      function toque() { setTimeout(arrancar, 30); }
      document.addEventListener('pointerdown', toque, true);
      document.addEventListener('keydown', toque, true);
      // El botón de silencio de siempre también apaga la radio; al volver a la pestaña sigue
      mira = setInterval(function () { if (S && !S.activo) parar(); }, 800);
      function oculta() { if (document.hidden) parar(); else toque(); }
      document.addEventListener('visibilitychange', oculta);
      quitar.push(function () { parar(); clearInterval(mira); document.removeEventListener('pointerdown', toque, true); document.removeEventListener('keydown', toque, true); document.removeEventListener('visibilitychange', oculta); });
      return {
        on: function () { return on; },
        cambiar: function () {
          on = !on;
          try { localStorage.setItem(h.AMB, on ? '1' : '0'); } catch (e) {}
          if (on) { if (cargarS() && !S.activo) S.cambiar(); arrancar(); } else parar();
        }
      };
    })();

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar); else empezar();

    return function () { quitar.reverse().forEach(function (f) { try { f(); } catch (e) {} }); };
  };
})();
