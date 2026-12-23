/* =========================================================
   Modo Cachimbo · Láminas ilustradas de la Teoría interactiva
   [LÁMINA] nombre · Título   y debajo una parte por línea: Nombre | explicación
   Cada dibujo recibe los nombres de las partes (L) y los señala con su número;
   teoria.html pone al lado la lista con la explicación. Los colores son fijos:
   glucosa azul, fructosa naranja, galactosa rosa.
   ========================================================= */
(function () {
  var AZ = '#1CB0F6', NA = '#FF9600', RO = '#FF5FA2', LI = '#C6E000', MO = '#A560FF', VE = '#58CC02', BL = '#EEEAF7', GR = '#A99FC8';
  var CO = [LI, AZ, RO, NA, '#B98CFF', '#7BE03A'];

  // Degradados que comparten todas las láminas (esferas, órganos, hojas…): [id, luz, medio, sombra]
  function rg(a) { return '<radialGradient id="lx' + a[0] + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + a[1] + '"/><stop offset=".5" stop-color="' + a[2] + '"/><stop offset="1" stop-color="' + a[3] + '"/></radialGradient>'; }
  var COMUN = [['Az', '#D3F2FF', '#1CB0F6', '#07466E'], ['Ao', '#4E9CC4', '#14628C', '#062A40'], ['Ac', '#E3F8FF', '#6FD0FB', '#1B6E9C'], ['Ap', '#fff', '#BDEBFF', '#4F9DC4'], ['Na', '#FFE2B0', '#FF9600', '#8A4200'], ['Nb', '#FFF0CF', '#FFC06B', '#A8641A'], ['Sa', '#FF9CA6', '#D8263C', '#5E0815'], ['Or', '#FFF6C2', '#FFC21A', '#9A5E00'], ['Ro', '#FFD6E8', '#FF5FA2', '#8E1F52'], ['Mo', '#E3CBFF', '#8A55DD', '#33156F'], ['Ve', '#D5F7A8', '#4EB02A', '#1D5A10'], ['Ca', '#B9B9C6', '#5B5B6B', '#1E1E28'], ['Uv', '#C99BFF', '#7A3FD0', '#2B0F55'],
    ['Hg', '#E98A6C', '#A93B28', '#4F120B'], ['Pn', '#FFE7B0', '#EDB04C', '#A06414'], ['Vb', '#C5EE8F', '#6BA82E', '#2C5209'], ['Mu', '#FF8E94', '#C2303F', '#5E0F1C'], ['Pp', '#E9BE7A', '#B47C36', '#6B4316'], ['Pu', '#FFF8DC', '#F8E3A6', '#DDB65E'], ['Al', '#fff', '#FFF0C4', '#D6A94A'], ['Pc', '#A8E05B', '#5FAE24', '#2A650C'], ['Cv', '#F4FFDD', '#D5EFA6', '#9CCB62'], ['Va', '#D8F2FF', '#8CCBEE', '#3E8FC0'], ['Fi', '#F6FFDF', '#C9EA8C', '#6E9E30'], ['Tr', '#C08A58', '#8A5A2E', '#4A2A10'], ['Co', '#A6EC62', '#48A322', '#17500C'], ['Pi', '#fff', '#F3E3C8', '#B99C70'], ['Ho', '#FF8A80', '#DB2E2E', '#6A0A17'], ['Cg', '#FFC29E', '#F26A2E', '#8E2F0A'], ['Ba', '#7ED69A', '#2F7D4A', '#0F3A20'], ['Vn', '#C93048', '#8E1326', '#4A0510'], ['Ce', '#6A7FD6', '#3B3F94', '#1C1A4D'], ['Mi', '#FFE08A', '#F5A71C', '#A86400'], ['Hj', '#A6EC62', '#4DA826', '#2A7A14'], ['Hk', '#5DB332', '#2F8A1A', '#175408']].map(rg).join('');

  function ap(d) { return ' class="ap" style="animation-delay:' + d + 's"'; }
  function esc(s) { return String(s == null ? '' : s).replace(/\*\*|==/g, '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function T(x, y, t, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="Nunito" font-weight="1000" font-size="' + (z || 14) + '" fill="' + (c || BL) + '">' + t + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function E(x, y, a, b, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function R(x, y, w, h, r, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function D(d, f, s, w, x2) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x2 || '') + '/>'; }
  function G(tr, h, x2) { return '<g transform="' + tr + '"' + (x2 || '') + '>' + h + '</g>'; }
  function svg(h, alto, titulo) { return '<svg viewBox="0 0 440 ' + alto + '" role="img" aria-label="' + esc(titulo) + '"><defs>' + COMUN + '</defs>' + h + '</svg>'; }
  function grad(id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  // Anillos en pequeño: hexágono (glucosa, galactosa) y pentágono (fructosa)
  function HX(x, y, r, c, t) {
    var h = r * .74, k = r * .2, d = 'M' + (-r) + ' 0L' + (-r / 2) + ' ' + (-h) + 'H' + r / 2 + 'L' + r + ' 0L' + r / 2 + ' ' + h + 'H' + (-r / 2) + 'Z';
    return G('translate(' + x + ' ' + y + ')', G('translate(0 ' + k + ')', D(d, '#0A1322', '#0A1322', 1.5)) + D(d, c, '#0E1024', Math.max(1, r / 16)) + D('M' + (-r) + ' 0L' + (-r / 2) + ' ' + h + 'H' + r / 2 + 'L' + r + ' 0Z', '#000', 0, 0, ' fill-opacity=".16"') + D('M' + (-r * .78) + ' ' + (-h * .1) + 'L' + (-r * .42) + ' ' + (-h * .74) + 'H' + r * .36, 0, 'rgba(255,255,255,.7)', Math.max(1.2, r / 10)) + (t ? T(0, 5, t, 14, '#0E1024') : ''));
  }
  function PE(x, y, r, c, t) {
    var p = []; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([r * Math.cos(a), r * .92 * Math.sin(a)]); }
    var f = function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }, d = 'M' + p.map(f).join('L') + 'Z';
    return G('translate(' + x + ' ' + y + ')', G('translate(0 ' + r * .2 + ')', D(d, '#0A1322', '#0A1322', 1.5)) + D(d, c, '#0E1024', Math.max(1, r / 16)) + D('M' + f(p[1]) + 'L' + f(p[2]) + 'L' + f(p[3]) + 'L' + f(p[4]) + 'Z', '#000', 0, 0, ' fill-opacity=".14"') + D('M' + (p[4][0] * .74).toFixed(1) + ' ' + (p[4][1] * .74).toFixed(1) + 'L' + (p[0][0] * .74).toFixed(1) + ' ' + (p[0][1] * .74).toFixed(1), 0, 'rgba(255,255,255,.7)', Math.max(1.2, r / 10)) + (t ? T(0, 6, t, 14, '#0E1024') : ''));
  }
  function flecha(d, c, x2) { return '<path class="fluye" d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 8"' + (x2 || '') + '/>'; }
  function punta(x, y, ang, c) { return G('translate(' + x + ' ' + y + ') rotate(' + ang + ')', D('M-9 -7L3 0L-9 7Z', c, c, 2)); }
  function num(k, x, y) { return C(x, y, 12, CO[k % 6], ' stroke="#100C22" stroke-width="2"') + T(x, y + 5, k + 1, 14, '#0E1024'); }
  // Rótulo de la parte k: cápsula centrada en (x,y) con su línea hasta el punto (px,py)
  function L(nombres, k, x, y, px, py) {
    if (nombres[k] == null) return '';
    var t = esc(nombres[k]), w = t.length * 8 + 40, c = CO[k % 6];
    x = Math.max(w / 2 + 3, Math.min(437 - w / 2, x));
    return '<g class="lp-s" data-pt="' + k + '"><g' + ap((.7 + .18 * k).toFixed(2)) + '>' +
      (px == null ? '' : D('M' + x + ' ' + y + 'L' + px + ' ' + py, 0, '#100C22', 5) + D('M' + x + ' ' + y + 'L' + px + ' ' + py, 0, c, 2.5) + C(px, py, 5, c, ' stroke="#100C22" stroke-width="1.5"')) +
      R(x - w / 2, y - 14, w, 28, 14, '#1D1834', ' stroke="' + c + '" stroke-width="2.5"') + num(k, x - w / 2 + 14, y) + T(x + 12, y + 5, t, 14.5) + '</g></g>';
  }
  // Fischer: lado = letras D/I (–OH a la derecha o izquierda) de C2 a C5; marca = carbono resaltado
  function FIS(x, y, dy, lado, col, marca, num2) {
    var s = D('M' + x + ' ' + y + 'V' + (y + dy * 5), 0, '#6A6196', 4), i;
    s += T(x, y - 8, 'CHO', 15, NA);
    for (i = 0; i < 4; i++) {
      var yy = y + dy * (i + 1), der = lado[i] === 'D', m = marca === i + 2;
      s += D('M' + (x - 24) + ' ' + yy + 'H' + (x + 24), 0, '#6A6196', 3);
      if (m) s += R(x + (der ? 21 : -59), yy - 13, 38, 26, 13, LI, ' class="pulso"');
      s += T(x - 40, yy + 5, der ? 'H' : 'HO', 14, !der && m ? '#0E1024' : der ? GR : BL) + T(x + 40, yy + 5, der ? 'OH' : 'H', 14, der && m ? '#0E1024' : der ? BL : GR);
      s += C(x, yy, 8, m ? LI : col, ' stroke="#0E1024" stroke-width="1"') + E(x - 2.5, yy - 3, 2.6, 1.8, '#fff', ' fill-opacity=".8"');
      if (num2) s += T(x + 10, yy - 7, i + 2, 11, GR); else if (m) s += T(x + (der ? -14 : 15), yy - 9, 'C' + (i + 2), 14, LI);
    }
    return s + C(x, y, 8, NA, ' stroke="#0E1024" stroke-width="1"') + E(x - 2.5, y - 3, 2.6, 1.8, '#fff', ' fill-opacity=".8"') + C(x, y + dy * 5, 8, col, ' stroke="#0E1024" stroke-width="1"') + E(x - 2.5, y + dy * 5 - 3, 2.6, 1.8, '#fff', ' fill-opacity=".8"') + T(x, y + dy * 5 + 23, 'CH₂OH', 15);
  }
  function higado(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(4, 36, 50, 7, '#000', ' fill-opacity=".3"') + D('M-58 -8C-56 -36 -20 -40 8 -34C36 -30 58 -32 62 -20C64 -6 40 2 22 8C6 14 -8 34 -30 34C-52 34 -60 14 -58 -8Z', 'url(#lxHg)', '#4F120B', 2) + D('M12 -32C8 -16 8 -4 14 10', 0, '#4F120B', 2) + D('M14 -30C11 -16 11 -6 16 7', 0, '#FFB9A2', 1, ' stroke-opacity=".6"') + D('M-46 -14C-42 -26 -26 -29 -12 -28', 0, '#FFD2C2', 5, ' stroke-opacity=".6"') + D('M22 -24C32 -22 42 -23 52 -21', 0, '#FFD2C2', 3, ' stroke-opacity=".5"') + D('M-52 12C-46 26 -36 29 -28 28', 0, '#3B0C07', 3, ' stroke-opacity=".45"') + E(-4, 22, 8, 13, 'url(#lxVb)', ' stroke="#2C5209" stroke-width="1" transform="rotate(-25 -4 22)"') + D('M2 12C8 14 12 18 14 26', 0, '#8FBF3F', 3));
  }
  function pancreas(x, y, k) {
    var p = [[-40, 8, 11], [-34, 20, 11], [-42, -2, 9], [-30, -4, 11], [-22, 8, 10], [-18, -6, 10], [-8, 0, 10], [0, -8, 9.5], [6, 3, 9], [15, -10, 9.5], [20, 0, 8], [28, -13, 8.5], [34, -4, 7.5], [42, -12, 7]];
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 28, 46, 5, '#000', ' fill-opacity=".3"') + p.map(function (q) { return C(q[0], q[1], q[2], 'url(#lxPn)', ' stroke="#8A5410" stroke-width=".7"'); }).join('') + D('M-40 10C-24 2 -4 -2 44 -10', 0, '#8A5410', 1.8) + [[-26, 2], [2, -4], [24, -7]].map(function (q) { return C(q[0], q[1], 3.2, '#FF8FC0', ' stroke="#8E1F52" stroke-width=".8"') + C(q[0] + 1, q[1] - .8, 1.1, '#fff'); }).join(''));
  }
  function vaso(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-20 -28H20L15 28H-15Z', 'rgba(159,200,255,.16)') + D('M-17.5 -12L-14 26H14L17.5 -12Z', '#EDF2FB') + D('M4 -10L3 26H14L17.5 -12Z', '#C3CFE4', 0, 0, ' fill-opacity=".8"') + E(0, -12, 17.5, 3.6, '#fff', ' stroke="#C3CFE4" stroke-width=".8"') + D('M-20 -28L-15 28H15L20 -28', 0, '#DCEBFF', 2) + E(0, -28, 20, 3.8, 'none', ' stroke="#DCEBFF" stroke-width="1.8"') + D('M-14 -22L-10.5 20', 0, '#fff', 2.6, ' stroke-opacity=".9"'));
  }
  function helice(x, y, ancho, alto, vueltas, c1, c2) {
    var a = '', b = '', bar = '', n = vueltas * 12, i;
    for (i = 0; i <= n; i++) {
      var yy = (alto * i / n).toFixed(1), sx = Math.sin(i / 12 * 2 * Math.PI) * ancho;
      a += (i ? 'L' : 'M') + sx.toFixed(1) + ' ' + yy; b += (i ? 'L' : 'M') + (-sx).toFixed(1) + ' ' + yy;
      if (i % 2 && Math.abs(sx) > 4) bar += D('M' + sx.toFixed(1) + ' ' + yy + 'H' + (-sx).toFixed(1), 0, i % 4 === 1 ? '#FFD34D' : '#8FE3FF', 2.5);
    }
    return G('translate(' + x + ' ' + y + ')', bar + D(a, 0, c1, 4.5) + D(b, 0, c2, 4.5));
  }

  var LAM = {
    // 1 carbonilo · 2 carbonos quirales · 3 último C quiral · 4 grupos –OH · 5 alcohol primario
    osa: function (N) {
      var s = FIS(215, 48, 47, 'DIDD', AZ, 5, true);
      s += D('M150 84H142V258H150', 0, AZ, 3);
      return svg(s + L(N, 0, 350, 40, 234, 36) + L(N, 1, 60, 170, 142, 170) + L(N, 2, 360, 236, 278, 236) + L(N, 3, 360, 142, 270, 98) + L(N, 4, 350, 304, 246, 302), 322, 'Glucosa en cadena abierta con sus partes');
    },
    // 1 manosa · 2 glucosa · 3 galactosa
    epimeros: function (N) {
      var s = R(152, 4, 136, 306, 18, 'rgba(28,176,246,.12)');
      s += FIS(76, 72, 36, 'IIDD', '#B98CFF', 2) + FIS(220, 72, 36, 'DIDD', AZ, 0) + FIS(364, 72, 36, 'DIID', RO, 4);
      return svg(s + L(N, 0, 76, 26) + L(N, 1, 220, 26) + L(N, 2, 364, 26), 316, 'Manosa, glucosa y galactosa: en qué carbono se diferencian');
    },
    // figura: D y L en el espejo
    espejo: function () {
      var s = FIS(104, 66, 33, 'DIDD', AZ, 5) + FIS(336, 66, 33, 'IDII', RO, 5);
      s += R(211, 26, 18, 238, 9, '#9FDDFF', ' fill-opacity=".45" stroke="#DDF4FF" stroke-width="2"') + D('M216 60L224 44M216 90L224 74', 0, '#fff', 2.5) + T(220, 286, 'espejo', 14, '#9FDDFF');
      s += T(104, 32, 'D-glucosa', 17, AZ) + T(336, 32, 'L-glucosa', 17, RO) + T(104, 284, '–OH a la derecha', 14, LI) + T(336, 284, '–OH a la izquierda', 14, LI);
      return svg(s, 296, 'D-glucosa y L-glucosa son imágenes en el espejo');
    },
    // 1 oxígeno del anillo · 2 carbono anomérico · 3 –OH anomérico · 4 CH₂OH (C6) · 5 borde grueso
    anillo: function (N, HAW) {
      var s = G('translate(220 170) scale(1.55) translate(-220 -170)', HAW(214, 172, 'pir', [['H', 'OH'], ['H', 'OH'], ['OH', 'H'], ['H', 'OH'], ['CH₂OH', 'H']], AZ, 0, 0));
      return svg(s + L(N, 0, 262, 40, 283, 112) + L(N, 1, 392, 84, 338, 168) + L(N, 2, 384, 300, 345, 245) + L(N, 3, 50, 40, 101, 84) + L(N, 4, 176, 304, 200, 226), 322, 'Anillo de la glucosa con sus partes');
    },
    // 1 maltosa · 2 lactosa · 3 sacarosa
    disacaridos: function (N) {
      var s = '', f = [[AZ, 'Glu', AZ, 'Glu', 'α(1→4)'], [RO, 'Gal', AZ, 'Glu', 'β(1→4)'], [AZ, 'Glu', NA, 'Fru', 'α1→β2']];
      f.forEach(function (r, k) {
        var y = 6 + k * 112;
        s += R(2, y, 436, 104, 18, '#1D1834', ' stroke="' + CO[k] + '" stroke-opacity=".5" stroke-width="2"');
        s += D('M190 ' + (y + 66) + 'H350', 0, BL, 5) + HX(172, y + 66, 32, r[0], r[1]) + (k === 2 ? PE(372, y + 66, 32, r[2], r[3]) : HX(372, y + 66, 32, r[2], r[3]));
        s += C(272, y + 66, 13, '#E03C3C', ' stroke="#100C22" stroke-width="2"') + T(272, y + 71, 'O', 14, '#fff') + T(272, y + 44, r[4], 16, LI);
      });
      // cebada
      s += D('M62 104C62 84 60 66 64 40', 0, '#C99A2E', 4); for (var i = 0; i < 4; i++) s += E(54, 50 + i * 12, 5, 9, '#F0C75A', ' stroke="#9A6E12" stroke-width="1.5" transform="rotate(-28 54 ' + (50 + i * 12) + ')"') + E(72, 50 + i * 12, 5, 9, '#F0C75A', ' stroke="#9A6E12" stroke-width="1.5" transform="rotate(28 72 ' + (50 + i * 12) + ')"');
      s += vaso(62, 184, 1.02);
      // caña y azúcar
      s += [44, 60].map(function (x, j) { return R(x, 270 + j * 6, 12, 64 - j * 6, 4, 'url(#lxPc)', ' stroke="#4B7A17" stroke-width="2"') + D('M' + x + ' 292h12M' + x + ' 312h12', 0, '#4B7A17', 2.5); }).join('') + D('M50 272C40 262 34 264 28 272M66 276C74 264 84 264 90 272', 0, VE, 4) + R(80, 314, 17, 17, 3, '#fff', ' stroke="#CFC8EA" stroke-width="2"') + R(98, 317, 14, 14, 3, '#fff', ' stroke="#CFC8EA" stroke-width="2"');
      return svg(s + L(N, 0, 190, 24) + L(N, 1, 190, 136) + L(N, 2, 190, 248), 346, 'Maltosa, lactosa y sacarosa con sus osas y su enlace');
    }
  };
  // ---- Dibujos sin partes, para acompañar un texto ([FIGURA] nombre justo debajo del bloque) ----
  LAM.glualimentos = function () {
    var s = E(220, 196, 190, 20, 'rgba(255,255,255,.07)');
    s += D('M44 150C30 118 60 88 104 88S180 118 166 150V188H44Z', '#D9943F', '#8A5414', 4) + D('M74 108L88 130M100 102L114 126M128 106L140 128', 0, '#FBE0B0', 7);
    s += [[214, 150], [236, 150], [258, 150], [225, 168], [247, 168], [236, 186]].map(function (p) { return C(p[0], p[1], 13, '#8E4FE0', ' stroke="#4D228A" stroke-width="2.5"') + C(p[0] - 4, p[1] - 5, 3, '#DCC2FF'); }).join('') + D('M236 138C236 122 242 112 250 104', 0, '#7A5230', 5) + D('M242 124C256 108 274 110 282 122C268 132 252 132 242 124Z', VE);
    s += vaso(340, 148, 1.45) + R(376, 168, 24, 24, 4, '#fff', ' stroke="#CFC8EA" stroke-width="2.5"') + R(394, 146, 22, 22, 4, '#fff', ' stroke="#CFC8EA" stroke-width="2.5"');
    s += HX(110, 48, 20, AZ) + PE(236, 48, 20, NA) + HX(340, 48, 20, RO) + T(110, 82, 'glucosa', 13, '#8FDBFF') + T(236, 82, 'fructosa', 13, '#FFC06B') + T(340, 82, 'lactosa', 13, '#FF9CC8');
    return svg(s, 224, 'Pan, uvas, leche y azúcar: alimentos con glúcidos');
  };
  LAM.glucho = function (N, HAW) {
    var s = '';
    [['C', '#8B84B3', 'carbono'], ['H', AZ, 'hidrógeno'], ['O', RO, 'oxígeno']].forEach(function (a, k) { var x = 90 + k * 130; s += '<g' + ap(.2 * k) + '>' + C(x, 38, 27, a[1], ' stroke="#100C22" stroke-width="3"') + C(x - 9, 29, 6, 'rgba(255,255,255,.4)') + T(x, 47, a[0], 26, '#fff') + T(x, 84, a[2], 14, GR) + '</g>'; });
    s += G('translate(220 192) scale(1.2) translate(-220 -170)', HAW(214, 172, 'pir', [['H', 'OH'], ['H', 'OH'], ['OH', 'H'], ['H', 'OH'], ['CH₂OH', 'H']], AZ, .4, 0));
    return svg(s + T(220, 305, 'α-glucosa · C₆H₁₂O₆', 17, LI), 318, 'Carbono, hidrógeno y oxígeno forman la glucosa');
  };
  LAM.gluosas = function () {
    var s = '';
    [[3, 'Triosa', LI], [5, 'Pentosa', NA], [6, 'Hexosa', AZ]].forEach(function (g, k) {
      var x = 78 + k * 142, p = [], i; for (i = 0; i < g[0]; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / g[0]; p.push([(x + 44 * Math.cos(a)).toFixed(1), (74 + 44 * Math.sin(a)).toFixed(1)]); }
      s += '<g' + ap(.25 * k) + '>' + D('M' + p.map(function (q) { return q.join(' '); }).join('L') + 'Z', g[2], g[2], 4, ' fill-opacity=".15"') + p.map(function (q) { return C(q[0], q[1], 13, g[2], ' stroke="#100C22" stroke-width="2"') + T(q[0], +q[1] + 5, 'C', 14, '#0E1024'); }).join('') + T(x, 148, g[1], 17, g[2]) + T(x, 168, g[0] + ' carbonos', 13.5, GR) + '</g>';
    });
    return svg(s, 180, 'Triosa, pentosa y hexosa según sus carbonos');
  };
  LAM.glunombre = function () {
    var s = '';
    [['ALDO', 'C=O en C1', NA], ['HEX', '6 carbonos', AZ], ['OSA', 'es azúcar', LI]].forEach(function (g, k) { var x = 20 + k * 136; s += '<g' + ap(.3 * k) + '>' + D('M' + x + ' 30H' + (x + 128) + 'V52C' + (x + 142) + ' 48 ' + (x + 142) + ' 76 ' + (x + 128) + ' 72V94H' + x + 'Z', g[2], '#100C22', 3) + T(x + 62, 71, g[0], 25, '#0E1024') + T(x + 62, 120, g[1], 15, g[2]) + '</g>'; });
    return svg(s + T(220, 156, '= glucosa', 20), 170, 'Aldo más hex más osa: aldohexosa, como la glucosa');
  };
  LAM.glusoluble = function () {
    var s = D('M130 40H310L292 224H148Z', 'rgba(159,221,255,.10)', '#CFEFFF', 5) + D('M136 92C170 80 200 104 232 92S288 84 304 92L292 220H149Z', 'rgba(28,176,246,.45)');
    s += R(192, 22, 34, 34, 5, '#fff', ' stroke="#CFC8EA" stroke-width="3" transform="rotate(-14 209 39)"') + R(232, 46, 32, 32, 5, '#fff', ' stroke="#CFC8EA" stroke-width="3" transform="rotate(18 248 62)"');
    s += [[178, 130], [214, 150], [252, 128], [190, 182], [236, 190], [270, 166]].map(function (p, k) { return '<g' + ap(.3 + .15 * k) + '>' + HX(p[0], p[1], 13, '#fff') + '</g>'; }).join('') + D('M330 30L262 196', 0, '#B9B2D6', 7) + E(258, 204, 13, 19, '#B9B2D6', ' transform="rotate(22 258 204)"');
    return svg(s + T(66, 74, 'blancos', 16) + T(66, 124, 'dulces', 16, '#FF9CC8') + T(372, 124, 'solubles', 16, '#8FDBFF') + T(368, 176, 'cristales', 16, LI), 240, 'El azúcar es blanco, dulce, cristalino y se disuelve en agua');
  };
  LAM.gluoligo = function () {
    var s = '', f = [['2 · disacárido', 2, 44], ['3 · trisacárido', 3, 116], ['hasta 10 osas', 6, 188]];
    f.forEach(function (r, k) { var i; s += '<g' + ap(.3 * k) + '>' + T(12, r[2] + 6, r[0], 15, CO[k], 'start') + D('M164 ' + r[2] + 'h' + (r[1] - 1) * 48, 0, BL, 4); for (i = 0; i < r[1]; i++) s += i % 3 === 1 ? HX(164 + i * 48, r[2], 20, RO) : i % 3 === 2 ? PE(164 + i * 48, r[2], 20, NA) : HX(164 + i * 48, r[2], 20, AZ); s += '</g>'; });
    return svg(s, 226, 'Cadenas de dos, tres y hasta diez osas');
  };
  LAM.gluhomo = function () {
    var s = T(220, 24, 'Homopolisacárido: todas iguales', 16, '#8FDBFF') + T(220, 124, 'Heteropolisacárido: se mezclan', 16, '#FF9CC8'), i;
    s += D('M26 62H414M26 162H414', 0, BL, 4); for (i = 0; i < 8; i++) s += '<g' + ap(.08 * i) + '>' + HX(38 + i * 52, 62, 21, AZ) + (i % 2 ? HX(38 + i * 52, 162, 21, RO) : PE(38 + i * 52, 162, 21, '#B98CFF')) + '</g>';
    return svg(s, 196, 'Homopolisacárido y heteropolisacárido');
  };
  LAM.gluinulina = function () {
    var s = D('M110 214C112 180 106 156 110 122', 0, '#3FA01E', 7) + D('M110 190C84 186 68 172 64 154C88 156 106 168 110 190Z', VE), i;
    for (i = 0; i < 12; i++) s += E(110, 46, 11, 26, i % 2 ? '#FF5FA2' : '#E0337E', ' transform="rotate(' + i * 30 + ' 110 78)"'); for (i = 0; i < 8; i++) s += E(110, 60, 8, 15, '#FF9CC8', ' transform="rotate(' + (i * 45 + 12) + ' 110 78)"'); s += C(110, 78, 10, '#FFC800');
    s += T(110, 240, 'dalia', 16) + D('M196 82H420', 0, BL, 4); for (i = 0; i < 5; i++) s += PE(208 + i * 50, 82, 21, NA); s += T(308, 124, 'inulina = solo fructosa', 15.5, '#FFC06B');
    s += D('M262 204C268 188 266 176 264 166H296C294 176 292 188 298 204Z', '#F6E9D8') + D('M232 170C234 146 256 136 280 136S326 146 328 170Z', '#E03C3C', '#8E1022', 3) + C(262, 154, 5, '#fff') + C(292, 150, 6, '#fff') + T(280, 240, 'hongo: quitina', 16);
    return svg(s, 252, 'Dalia con inulina y hongo con quitina');
  };
  LAM.glusalud = function () {
    var s = '';
    s += '<g' + ap(0) + '>' + R(44, 20, 84, 120, 20, '#2F6FD0', ' stroke="#CFE4FF" stroke-width="4"') + R(56, 36, 60, 44, 8, '#D8F5E0') + T(86, 67, '210', 24, '#B3261E') + C(86, 108, 13, '#CFE4FF') + D('M86 150C78 162 74 168 74 175A12 12 0 0 0 98 175C98 168 94 162 86 150Z', '#D8263C') + T(86, 212, 'diabetes', 15.5) + '</g>';
    s += '<g' + ap(.25) + '>' + vaso(220, 92, 1.7) + D('M172 40L268 144', 0, '#E03C3C', 9) + T(220, 212, 'sin lactasa', 15.5) + '</g>';
    s += '<g' + ap(.5) + '>' + D('M318 66C318 36 344 34 356 44C368 34 394 36 394 66C394 98 384 104 380 138C378 152 366 150 364 134C362 118 350 118 348 134C346 150 334 152 332 138C328 104 318 98 318 66Z', '#fff', '#BFD3E6', 4) + D('M344 62C350 54 364 56 368 64C374 74 362 84 352 80C342 78 338 70 344 62Z', '#5A3A22') + T(356, 212, 'caries', 15.5) + '</g>';
    return svg(s, 226, 'Diabetes, intolerancia a la lactosa y caries');
  };
  // ---- Láminas detalladas (2026-12-23): volumen con degradados, luz arriba a la izquierda ----
  function rad(id, a, b, c, cx, cy) { return '<radialGradient id="' + id + '" cx="' + (cx || .35) + '" cy="' + (cy || .3) + '" r=".8"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>'; }
  function bola(x, y, r, id) { return C(x.toFixed ? x.toFixed(1) : x, y.toFixed ? y.toFixed(1) : y, r, 'url(#' + id + ')'); }
  // Tubo con volumen: borde oscuro, cuerpo, luz y pliegues
  function tubo(d, w, osc, med, luz, pl) {
    return D(d, 0, osc, w) + D(d, 0, med, w - 3) + (pl ? '<path d="' + d + '" fill="none" stroke="' + osc + '" stroke-opacity=".45" stroke-width="' + (w - 3) + '" stroke-dasharray="1.6 ' + pl + '"/>' : '') + G('translate(-1.5 -' + (w * .17).toFixed(1) + ')', D(d, 0, luz, w * .24, ' stroke-opacity=".75"'));
  }
  // Hexágono con volumen (glucosa y compañía)
  function HX3(x, y, r, c) {
    var h = r * .8, k = r * .28;
    return G('translate(' + x + ' ' + y + ')', D('M' + (-r) + ' 0L' + (-r / 2) + ' ' + h + 'H' + r / 2 + 'L' + r + ' 0V' + k + 'L' + r / 2 + ' ' + (h + k) + 'H' + (-r / 2) + 'L' + (-r) + ' ' + k + 'Z', '#0B3A57', '#081826', 1) + D('M' + (-r) + ' 0L' + (-r / 2) + ' ' + (-h) + 'H' + r / 2 + 'L' + r + ' 0L' + r / 2 + ' ' + h + 'H' + (-r / 2) + 'Z', c, '#081826', 1) + D('M' + (-r * .72) + ' ' + (-h * .1) + 'L' + (-r * .4) + ' ' + (-h * .72) + 'H' + r * .35, 0, '#fff', r * .14, ' stroke-opacity=".75"'));
  }
  // Molécula de bolitas: [[x,y,r,degradado]…]
  function mol(x, y, l) { return G('translate(' + x + ' ' + y + ')', l.map(function (a) { return bola(a[0], a[1], a[2], a[3]); }).join('')); }
  // Hoja con nervaduras: nace en (x,y), largo l, ancho a, giro
  function hoja(x, y, l, a, giro, g1, g2) {
    var s = D('M0 0C' + l * .25 + ' ' + (-a) + ' ' + l * .7 + ' ' + (-a * .95) + ' ' + l + ' 0Z', 'url(#' + g1 + ')') + D('M0 0C' + l * .25 + ' ' + a + ' ' + l * .7 + ' ' + a * .95 + ' ' + l + ' 0Z', 'url(#' + g2 + ')'), i, q;
    for (i = 1; i < 8; i++) { q = i / 8; var yy = a * .72 * Math.sin(Math.PI * Math.min(.94, q + .1)); s += D('M' + l * q * .92 + ' 0Q' + l * (q * .92 + .06) + ' ' + (-yy * .5) + ' ' + l * (q * .92 + .1) + ' ' + (-yy * .86) + 'M' + l * q * .92 + ' 0Q' + l * (q * .92 + .06) + ' ' + yy * .5 + ' ' + l * (q * .92 + .1) + ' ' + yy * .86, 0, '#D5F7A8', 1, ' stroke-opacity=".55"'); }
    return G('translate(' + x + ' ' + y + ') rotate(' + giro + ')', s + D('M0 0C' + l * .25 + ' ' + (-a) + ' ' + l * .7 + ' ' + (-a * .95) + ' ' + l + ' 0C' + l * .7 + ' ' + a * .95 + ' ' + l * .25 + ' ' + a + ' 0 0Z', 0, '#1D5A10', 1.8) + D('M-6 0H' + l * .97, 0, '#E3FBC2', 2.4) + D('M' + l * .2 + ' ' + (-a * .55) + 'Q' + l * .45 + ' ' + (-a * .86) + ' ' + l * .7 + ' ' + (-a * .62), 0, '#fff', 3, ' stroke-opacity=".28"'));
  }

  LAM.planta = function (N) {
    var s = '<defs>' + grad('dpC', '#1B4B86', '#7DB9DE') + grad('dpS', '#7A4A2A', '#2E1A10') + grad('dpT', '#7FCB45', '#2E7D18') + grad('dpH1', '#8EE04A', '#3E9A20') + grad('dpH2', '#3E9A20', '#1F6B12') +
      rad('dpSol', '#FFF6C2', '#FFD23B', '#FF9E0A', .5, .5) + '<radialGradient id="dpHalo"><stop offset="0" stop-color="#FFE27A" stop-opacity=".85"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient>' +
      rad('dpO', '#FFB3B3', '#E8403F', '#7A1010') + rad('dpCa', '#B9B9C6', '#5B5B6B', '#1E1E28') + rad('dpHi', '#fff', '#DDE7F2', '#8FA3B8') + rad('dpCl', '#A8EC6B', '#4EA82A', '#1D5A10', .4, .25) + rad('dpEs', '#2F8F22', '#1F6B18', '#0F3D0C') + rad('dpAl', '#fff', '#F1E3BD', '#B8995A') + grad('dpTi', '#B7F07A', '#3D8F1C') + '<clipPath id="dpCorte"><rect width="440" height="420" rx="14"/></clipPath></defs>', i, j;
    s += '<g clip-path="url(#dpCorte)">' + R(0, 0, 440, 420, 0, 'url(#dpC)') + C(56, 54, 78, 'url(#dpHalo)');
    for (i = 0; i < 16; i++) s += G('translate(56 54) rotate(' + i * 22.5 + ')', D(i % 2 ? 'M33 -2.5L46 0L33 2.5Z' : 'M33 -4L55 0L33 4Z', '#FFD23B'));
    s += C(56, 54, 29, 'url(#dpSol)');
    // nubes y cerros
    s += [[330, 40, 1], [180, 26, .7]].map(function (n) { return G('translate(' + n[0] + ' ' + n[1] + ') scale(' + n[2] + ')', E(0, 6, 44, 10, '#fff', ' fill-opacity=".5"') + C(-16, 0, 13, '#fff', ' fill-opacity=".55"') + C(6, -6, 17, '#fff', ' fill-opacity=".6"') + C(24, 2, 11, '#fff', ' fill-opacity=".55"')); }).join('');
    s += D('M0 300C60 236 120 262 170 280C230 232 320 236 440 292V330H0Z', '#4F9A6B', 0, 0, ' fill-opacity=".55"') + D('M0 312C110 272 250 284 440 306V330H0Z', '#3C8A3F', 0, 0, ' fill-opacity=".8"');
    // suelo por capas
    s += D('M0 314C90 304 170 320 250 312S390 308 440 316V420H0Z', 'url(#dpS)') + D('M0 352C110 342 230 362 440 346', 0, '#A9744A', 1.5, ' stroke-opacity=".5"') + D('M0 386C140 376 300 396 440 380', 0, '#A9744A', 1.5, ' stroke-opacity=".4"');
    for (i = 0; i < 46; i++) s += E((i * 97) % 440, 326 + (i * 53) % 88, 1.5 + i % 3, 1 + i % 2, i % 2 ? '#A9744A' : '#1E110A', ' fill-opacity=".6"');
    s += [[28, 364, 15, 9], [246, 398, 18, 10], [404, 398, 16, 10], [90, 404, 12, 7]].map(function (p) { return E(p[0], p[1], p[2], p[3], '#8D8791') + E(p[0] - 3, p[1] - 3, p[2] * .6, p[3] * .45, '#C3BEC8', ' fill-opacity=".7"'); }).join('');
    for (i = 0; i < 88; i++) s += D('M' + i * 5 + ' ' + (315 + 3 * Math.sin(i / 7)).toFixed(1) + 'q' + (i % 3 - 1) * 2 + ' -6 ' + (i % 2 ? 3 : -3) + ' -' + (8 + i % 4 * 2), 0, i % 2 ? '#6CC03A' : '#3F9A22', 2);
    // raíces con pelos absorbentes
    var ra = ['M150 314C150 342 146 366 150 404', 'M150 324C132 338 116 346 104 372', 'M150 332C170 344 186 352 196 380', 'M148 350C136 364 130 376 126 398', 'M151 360C162 372 168 384 170 402', 'M122 350C108 352 96 354 84 350', 'M176 350C190 348 202 350 214 344'];
    s += ra.map(function (r, k) { return D(r, 0, '#7D5530', k ? 6 : 10) + D(r, 0, '#E2C193', k ? 3.5 : 6.5); }).join('');
    for (i = 0; i < 26; i++) { var lado = i % 2 ? 1 : -1, ry = 334 + i * 2.6; s += D('M' + (149 + lado * 4) + ' ' + ry + 'l' + lado * 8 + ' 3', 0, '#E2C193', .9); }
    // tallo y hojas
    s += D('M143 318C147 250 139 180 146 74L153 74C151 180 158 250 157 318Z', 'url(#dpT)', '#1D5A10', 2) + D('M147 312C150 250 143 180 149 82', 0, '#D5F7A8', 2, ' stroke-opacity=".7"');
    s += hoja(147, 262, 100, 27, 196, 'dpH2', 'dpH1') + hoja(152, 226, 112, 30, -14, 'dpH1', 'dpH2') + hoja(146, 188, 88, 24, 206, 'dpH2', 'dpH1') + hoja(151, 152, 84, 24, -30, 'dpH1', 'dpH2') + hoja(148, 84, 58, 17, -112, 'dpH2', 'dpH1') + hoja(150, 82, 52, 16, -62, 'dpH1', 'dpH2');
    // agua subiendo
    s += flecha('M150 400V180', '#7FD8FF') + [[118, 366], [186, 366], [150, 392]].map(function (p) { return mol(p[0], p[1], [[-6, 4, 3.6, 'dpHi'], [6, 4, 3.6, 'dpHi'], [0, 0, 5.5, 'dpO']]); }).join('');
    // CO₂ entrando y O₂ saliendo
    s += [[24, 176], [40, 206], [70, 166]].map(function (p, k) { return '<g' + ap(.3 + .2 * k) + '>' + mol(p[0], p[1], [[-9, 0, 6, 'dpO'], [9, 0, 6, 'dpO'], [0, 0, 6.5, 'dpCa']]) + '</g>'; }).join('') + flecha('M52 192L84 224', '#fff');
    s += [[236, 104], [262, 84], [250, 128]].map(function (p, k) { return '<g' + ap(.5 + .2 * k) + '>' + mol(p[0], p[1], [[-5, 0, 6.5, 'dpO'], [5, 0, 6.5, 'dpO']]) + '</g>'; }).join('') + flecha('M224 132C236 116 246 104 262 70', '#fff');
    // lupa: cloroplasto por dentro
    s += D('M236 208L276 172M238 214L292 296', 0, '#fff', 1.5, ' stroke-opacity=".6"') + C(342, 230, 86, '#0C1F14', ' stroke="#fff" stroke-width="5"') + C(342, 230, 86, 'none', ' stroke="#8B84B3" stroke-width="1.500"');
    s += E(342, 230, 74, 48, 'url(#dpCl)', ' stroke="#CFF7A0" stroke-width="2"') + E(342, 231, 67, 41, 'url(#dpEs)', ' stroke="#8FE34F" stroke-width="1.5"');
    s += D('M300 222H384M296 240H372M322 210H364M330 252H378', 0, '#7FCB45', 2.6);
    [[304, 216, 5], [328, 204, 5], [330, 236, 5], [354, 214, 6], [310, 240, 3], [372, 242, 4]].forEach(function (g) { for (j = g[2] - 1; j >= 0; j--) s += E(g[0], g[1] + j * 5.4, 12, 4.4, 'url(#dpTi)', ' stroke="#1D5A10" stroke-width="1"'); });
    s += E(392, 224, 8, 6, 'url(#dpAl)') + E(350, 260, 7, 4.5, 'url(#dpAl)') + E(318, 196, 22, 5, '#fff', ' fill-opacity=".22" transform="rotate(-14 318 196)"') + HX3(386, 246, 11, AZ) + HX3(300, 262, 8, AZ) + '</g>';
    return svg(s + L(N, 0, 62, 108, 56, 78) + L(N, 1, 44, 140, 30, 172) + L(N, 2, 250, 366, 192, 367) + L(N, 3, 362, 338, 350, 272) + L(N, 4, 330, 66, 267, 82) + L(N, 5, 392, 124, 388, 240), 420, 'Planta haciendo fotosíntesis, con el cloroplasto por dentro');
  };

  LAM.celula = function (N) {
    var s = '<defs>' + '<radialGradient id="deF" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#1B2A55"/><stop offset="1" stop-color="#0B0E22"/></radialGradient>' + rad('deC', '#6A7FD6', '#3B3F94', '#1C1A4D', .4, .32) + rad('deN', '#C79BFF', '#7A45CF', '#33156F') + rad('deNu', '#FFB0DA', '#C93A8C', '#5F0F3F') + rad('deM', '#FFC79A', '#E0692C', '#7A2A08') + rad('deMi', '#8E3410', '#6E230A', '#3D1003') +
      rad('deG', '#C9F0FF', '#2AAEF0', '#0A4A78') + rad('deR', '#FFF1B8', '#F0B429', '#8A5A00') + rad('deRo', '#FFD0E4', '#FF5FA2', '#8E1F52') + rad('deLi', '#F4FFB0', '#C6E000', '#667500') + rad('deRi', '#D8FBFF', '#5BC6DE', '#135A70') + rad('deV', '#CFFFE4', '#3CC98A', '#0C5A3A') + '</defs>', i, a, X = 220, Y = 212, rx = 180, ry = 132;
    s += R(0, 0, 440, 424, 14, 'url(#deF)');
    for (i = 0; i < 30; i++) s += C((i * 131) % 440, (i * 79) % 424, 1 + i % 2, '#7FB8FF', ' fill-opacity=".25"');
    // glucocálix: arbolitos de azúcar por fuera
    for (i = 0; i < 38; i++) {
      a = (i / 38) * 2 * Math.PI + .06; var gx = X + (rx + 3) * Math.cos(a), gy = Y + (ry + 3) * Math.sin(a), gr = Math.atan2(Math.sin(a) / ry, Math.cos(a) / rx) * 180 / Math.PI + 90;
      s += G('translate(' + gx.toFixed(1) + ' ' + gy.toFixed(1) + ') rotate(' + gr.toFixed(0) + ')', i % 2 ? D('M0 0V-9M0 -9L-5.5 -16M0 -9L5.5 -16', 0, '#CFC8EA', 1.4) + bola(0, -5, 2.8, 'deG') + bola(0, -10, 2.8, 'deG') + bola(-6, -17, 3, 'deRo') + bola(6, -17, 3, 'deLi') : D('M0 0V-13', 0, '#CFC8EA', 1.4) + bola(0, -6, 2.6, 'deLi') + bola(0, -12, 2.8, 'deG') + bola(0, -18, 2.6, 'deRo'));
    }
    // citoplasma y bicapa de fosfolípidos
    var ani = function (d, c, w, da, cap) { return '<ellipse cx="' + X + '" cy="' + Y + '" rx="' + (rx - d) + '" ry="' + (ry - d) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-dasharray="' + da + '" stroke-linecap="' + (cap || 'butt') + '"/>'; };
    s += E(X, Y, rx, ry, 'url(#deC)') + ani(6.5, '#7A4A12', 12, '') + ani(6.5, '#FFE2A6', 8, '1.1 2.200') + ani(0, '#8A4E10', 7, '0 6.600', 'round') + ani(.4, '#FFB347', 5.4, '0 6.6', 'round') + ani(13, '#8A4E10', 7, '0 6.6', 'round') + ani(12.8, '#F59A2C', 5.4, '0 6.6', 'round');
    // proteínas de membrana
    [[.35, 'deV'], [1.25, 'deRo'], [2.15, 'deV'], [3.7, 'deV'], [5.5, 'deRo']].forEach(function (p) { var px = X + (rx - 6.5) * Math.cos(p[0]), py = Y + (ry - 6.5) * Math.sin(p[0]), g = Math.atan2(Math.sin(p[0]) / ry, Math.cos(p[0]) / rx) * 180 / Math.PI + 90; s += G('translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') rotate(' + g.toFixed(0) + ')', E(-4.5, 0, 5.5, 13, 'url(#' + p[1] + ')') + E(4.5, 0, 5.5, 13, 'url(#' + p[1] + ')')); });
    // citoesqueleto tenue
    s += D('M70 190C130 150 170 280 260 300M90 270C160 250 260 150 372 190M130 120C190 150 300 270 330 290', 0, '#B9C6FF', 1.2, ' stroke-opacity=".28"');
    // retículo endoplasmático rugoso alrededor del núcleo
    [[66, '#4C6BD0'], [77, '#3F59B8'], [88, '#354A9F']].forEach(function (r) { var d = 'M' + (184 + r[0] * Math.cos(-.62)).toFixed(1) + ' ' + (196 + r[0] * .94 * Math.sin(-.62)).toFixed(1) + 'A' + r[0] + ' ' + r[0] * .94 + ' 0 0 1 ' + (184 + r[0] * Math.cos(1.05)).toFixed(1) + ' ' + (196 + r[0] * .94 * Math.sin(1.05)).toFixed(1); s += D(d, 0, '#16205A', 9) + D(d, 0, r[1], 6.5) + D(d, 0, '#A9C1FF', 1.3, ' stroke-opacity=".6"') + '<path d="' + d + '" fill="none" stroke="#FFD36B" stroke-width="3" stroke-dasharray="0 6" stroke-linecap="round" transform="translate(4 0)"/>'; });
    // núcleo
    s += C(184, 196, 57, '#1E0B47') + C(184, 196, 55, 'url(#deN)') + '<circle cx="184" cy="196" r="55" fill="none" stroke="#E3CBFF" stroke-width="3.5" stroke-dasharray="11 3.4"/>' + '<circle cx="184" cy="196" r="50" fill="none" stroke="#2A0F5C" stroke-opacity=".5" stroke-width="1.500"/>';
    s += D('M146 184C158 168 160 200 174 186S190 160 200 172M150 214C162 226 176 210 186 224S208 232 218 214M206 160C222 168 214 184 228 192', 0, '#E9D3FF', 2.4, ' stroke-opacity=".5"') + bola(158, 222, 13, 'deNu') + G('rotate(38 192 192)', helice(192, 158, 11, 68, 2.5, '#FF8FC0', '#FFD34D')) + E(164, 160, 17, 8, '#fff', ' fill-opacity=".28" transform="rotate(-35 164 160)"');
    // Golgi
    for (i = 0; i < 5; i++) { var gd = 'M' + (300 + i * 3) + ' ' + (232 + i * 8.5) + 'C' + (318 + i) + ' ' + (222 + i * 8.5) + ' ' + (344 - i) + ' ' + (222 + i * 8.5) + ' ' + (364 - i * 3) + ' ' + (232 + i * 8.5); s += D(gd, 0, '#6B1F5C', 8) + D(gd, 0, ['#FF9AD1', '#F583C2', '#E86DB2', '#D9589F', '#C6458C'][i], 5.6) + D(gd, 0, '#fff', 1, ' stroke-opacity=".45"'); }
    s += [[292, 226, 4.5], [372, 226, 4.5], [298, 284, 5], [366, 270, 5], [344, 286, 4]].map(function (p) { return bola(p[0], p[1], p[2], 'deRo'); }).join('');
    // mitocondrias
    function mito(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + g + ') scale(' + k + ')', E(2, 4, 45, 23, '#0B0E2E', ' fill-opacity=".45"') + E(0, 0, 45, 23, 'url(#deM)', ' stroke="#5A1C03" stroke-width="2"') + E(0, 1, 38, 16.5, 'url(#deMi)', ' stroke="#FFB07A" stroke-width="2"') + D('M-28 -9V5M-19 13V-4M-10 -14V4M0 16V-3M10 -14V4M19 13V-4M28 -9V5', 0, '#FFB07A', 5) + D('M-28 -9V5M-19 13V-4M-10 -14V4M0 16V-3M10 -14V4M19 13V-4M28 -9V5', 0, '#D9541E', 2) + D('M-32 -12C-18 -20 8 -21 24 -16', 0, '#fff', 2.6, ' stroke-opacity=".5"')); }
    s += mito(294, 306, .95, -8) + mito(98, 164, .56, 62) + mito(314, 116, .5, 24);
    // ARN mensajero con ribosomas
    s += D('M262 148C278 136 288 160 304 148S332 142 346 158S368 168 376 160', 0, '#7A3E00', 5) + D('M262 148C278 136 288 160 304 148S332 142 346 158S368 168 376 160', 0, '#FFB347', 3);
    s += [[276, 147], [304, 148], [334, 149], [360, 164]].map(function (p) { return E(p[0], p[1] - 6, 10, 8, 'url(#deRi)') + E(p[0], p[1] + 5, 8, 4.8, 'url(#deRi)'); }).join('');
    // glucógeno: rosetas con volumen
    [[96, 236, 1], [122, 258, 1.1], [92, 268, .9], [118, 288, .85]].forEach(function (p) { var o = '', j, b; for (j = 0; j < 10; j++) { b = j * Math.PI / 5; o += bola(10 * Math.cos(b), 10 * Math.sin(b), 4.6, 'deG'); } for (j = 0; j < 5; j++) { b = j * Math.PI / 2.5 + .3; o += bola(5 * Math.cos(b), 5 * Math.sin(b), 4.6, 'deG'); } s += G('translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')', o + bola(0, 0, 4, 'deR')); });
    // centriolos, vesículas y ribosomas libres
    s += G('translate(236 112) rotate(24)', R(-13, -6, 26, 12, 3, '#3CC98A') + D('M-9 -6V6M-4 -6V6M1 -6V6M6 -6V6M11 -6V6', 0, '#0C5A3A', 1.6)) + G('translate(258 104) rotate(-66)', R(-11, -5, 22, 10, 3, '#3CC98A') + D('M-7 -5V5M-2 -5V5M3 -5V5M8 -5V5', 0, '#0C5A3A', 1.5));
    for (i = 0; i < 26; i++) { a = i * 2.4; var q = .45 + (i * 7 % 10) / 22; s += C((X + (rx - 26) * q * Math.cos(a) * 1.05).toFixed(1), (Y + (ry - 20) * q * Math.sin(a) * 1.08).toFixed(1), 1.6, '#FFD36B', ' fill-opacity=".75"'); }
    // glucosa: entra por su transportador y va a la mitocondria
    s += HX3(206, 388, 10, AZ) + HX3(184, 376, 9, AZ) + HX3(204, 318, 11, AZ) + HX3(228, 306, 10, AZ) + flecha('M204 372V334', '#9BE3FF') + flecha('M240 306L252 306', '#9BE3FF') + E(150, 112, 50, 11, '#fff', ' fill-opacity=".10" transform="rotate(-24 150 112)"');
    return svg(s + L(N, 0, 78, 26, 118, 92) + L(N, 1, 208, 26, 196, 172) + L(N, 2, 380, 70, 346, 156) + L(N, 3, 62, 396, 108, 270) + L(N, 4, 366, 396, 308, 314) + L(N, 5, 262, 370, 208, 322), 424, 'Célula animal por dentro con los lugares donde hay glúcidos');
  };

  LAM.digestion = function (N) {
    var s = '<defs>' + '<radialGradient id="dgF" cx=".42" cy=".5" r=".7"><stop offset="0" stop-color="#1C3A63"/><stop offset="1" stop-color="#0A0E22"/></radialGradient>' + '<linearGradient id="dgP" x1="0" x2="1"><stop offset="0" stop-color="#6FA8D8" stop-opacity=".55"/><stop offset=".5" stop-color="#2C5C93" stop-opacity=".30"/><stop offset="1" stop-color="#6FA8D8" stop-opacity=".55"/></linearGradient>' +
      rad('dgH', '#E98A6C', '#A93B28', '#4F120B', .3, .25) + rad('dgE', '#FFC3C0', '#E26E75', '#8A2737', .4, .25) + rad('dgEi', '#8E2436', '#B7404F', '#5E1222', .5, .3) + rad('dgG', '#FFD9B5', '#D88552', '#7A3A17') + rad('dgPa', '#FFE7B0', '#EDB04C', '#A06414') + rad('dgV', '#C5EE8F', '#6BA82E', '#2C5209') + grad('dgL', '#FFB9CE', '#C94F78') + rad('dgS', '#FF8E8E', '#D8263C', '#6A0A17') + '<clipPath id="dgZ"><circle cx="366" cy="392" r="64"/></clipPath></defs>', i, X = 158;
    s += R(0, 0, 440, 500, 14, 'url(#dgF)');
    // cuerpo translúcido
    var cuerpo = 'M158 14C126 14 112 38 114 68C115 90 122 106 136 116V136C112 150 62 150 46 184C32 216 36 286 30 338L52 340C58 300 60 262 66 236C74 280 72 330 66 372C60 418 62 456 64 500H252C254 456 256 418 250 372C244 330 242 280 250 236C256 262 258 300 264 340L286 338C280 286 284 216 270 184C254 150 204 150 180 136V116C194 106 201 90 202 68C204 38 190 14 158 14Z';
    s += D(cuerpo, 'url(#dgP)', '#A9D6FF', 2, ' stroke-opacity=".8"');
    // costillas, clavículas y pulmones
    for (i = 0; i < 6; i++) s += D('M' + (X - 6) + ' ' + (172 + i * 15) + 'C' + (X - 40 - i * 3) + ' ' + (160 + i * 15) + ' ' + (X - 74) + ' ' + (178 + i * 15) + ' ' + (X - 70) + ' ' + (200 + i * 14) + 'M' + (X + 6) + ' ' + (172 + i * 15) + 'C' + (X + 40 + i * 3) + ' ' + (160 + i * 15) + ' ' + (X + 74) + ' ' + (178 + i * 15) + ' ' + (X + 70) + ' ' + (200 + i * 14), 0, '#CFE8FF', 3, ' stroke-opacity=".20"');
    s += D('M146 160C112 160 98 196 96 236C112 240 136 234 146 224ZM170 160C204 160 218 196 220 236C204 240 180 234 170 224Z', '#FF9CB4', 0, 0, ' fill-opacity=".20"') + D('M' + (X - 4) + ' 156C130 148 104 152 84 160M' + (X + 4) + ' 156C186 148 212 152 232 160', 0, '#CFE8FF', 4, ' stroke-opacity=".28"');
    // cara: ojos, nariz, boca con dientes y lengua, glándulas salivales
    s += D('M134 56q8 -6 16 0M166 56q8 -6 16 0M158 60L154 76H162', 0, '#CFE8FF', 2.2, ' stroke-opacity=".6"') + E(158, 93, 23, 12, '#5A0D18', ' stroke="#F28A96" stroke-width="4"') + D('M138 88C146 83 170 83 178 88L176 92H140Z', '#fff') + D('M145 85V92M152 84V92M158 84V92M164 84V92M171 85V92', 0, '#B8C6D8', 1) + E(158, 100, 13, 5, '#FF8E9C') + E(126, 96, 6.5, 9, 'url(#dgPa)') + E(190, 96, 6.5, 9, 'url(#dgPa)');
    // esófago
    s += tubo('M158 106C156 150 160 190 164 236', 12, '#7A2333', '#D8707C', '#FFC9CE', 5);
    // hígado y vesícula
    s += D('M66 262C62 232 92 218 126 222C160 226 190 224 204 236C206 250 184 258 164 264C146 270 128 296 100 298C76 298 68 284 66 262Z', 'url(#dgH)', '#4F120B', 2) + D('M150 226C146 240 148 254 156 266', 0, '#4F120B', 2) + D('M78 246C86 234 104 230 124 232', 0, '#FFD2C2', 5, ' stroke-opacity=".55"') + D('M162 233C174 233 184 235 194 239', 0, '#FFD2C2', 3, ' stroke-opacity=".45"') + D('M76 276C86 288 98 290 108 288', 0, '#3B0C07', 3, ' stroke-opacity=".5"') + D('M128 276C120 284 118 302 128 304C138 304 142 290 138 278Z', 'url(#dgV)', '#2C5209', 1.5);
    // estómago abierto con pliegues
    s += D('M160 230C164 242 172 240 184 230C214 214 240 236 236 270C232 304 200 322 172 310C162 306 154 308 150 316L140 308C144 294 154 290 164 288C172 278 160 254 156 236Z', 'url(#dgE)', '#6E1A2A', 2.5);
    s += D('M180 242C204 228 226 244 223 270C220 294 198 306 176 298C182 280 186 262 180 242Z', 'url(#dgEi)', '#FFD0D2', 2.5) + D('M190 246C196 262 194 280 188 296M200 240C208 258 206 278 199 298M211 242C218 258 216 276 210 292', 0, '#FF9CA6', 3.5, ' stroke-opacity=".75"') + D('M178 286C190 278 206 292 221 280C216 296 198 305 176 298Z', '#E9D66B', 0, 0, ' fill-opacity=".8"') + C(192, 284, 2, '#FFF6B8') + C(204, 288, 2.5, '#FFF6B8') + D('M224 236C234 246 237 260 234 276', 0, '#fff', 4, ' stroke-opacity=".55"');
    // páncreas lobulado con su conducto
    [[142, 330, 10], [150, 338, 9], [153, 324, 10], [165, 328, 9], [176, 325, 9], [187, 324, 8.5], [198, 321, 8], [208, 317, 7.5], [217, 313, 6.5], [170, 334, 6], [192, 330, 5.5]].forEach(function (p) { s += C(p[0], p[1], p[2], 'url(#dgPa)', ' stroke="#8A5410" stroke-width=".8"'); });
    s += D('M138 334C156 328 190 326 218 314', 0, '#8A5410', 2);
    // intestino grueso: bolsas (haustras) sobre el recorrido
    var gr = [[92, 440], [91, 424], [90, 408], [90, 392], [91, 376], [95, 361], [108, 354], [123, 354], [138, 357], [153, 359], [168, 359], [183, 356], [198, 352], [212, 352], [224, 360], [229, 375], [230, 391], [230, 407], [229, 423], [223, 438], [210, 448], [195, 452], [181, 456], [170, 464]];
    s += tubo('M158 464C158 478 158 482 158 488', 18, '#5E2A10', '#C5764A', '#FFD9B5', 0) + D('M92 452C88 462 92 470 98 468', 0, '#5E2A10', 7) + D('M92 452C88 462 92 470 98 468', 0, '#D88552', 4.5);
    s += gr.map(function (p) { return C(p[0], p[1], 13, 'url(#dgG)', ' stroke="#5E2A10" stroke-width="1.500"'); }).join('') + D('M88 440V392C88 366 98 352 116 354C140 358 170 362 206 352', 0, '#FFE9D2', 2, ' stroke-opacity=".5" stroke-dasharray="9 5"');
    // intestino delgado: asas superpuestas
    s += ['M140 316C124 322 124 344 142 348', 'M112 378C130 366 150 388 170 376S204 372 210 384', 'M210 384C214 396 196 398 182 394S146 388 128 396S108 404 114 412', 'M114 412C126 422 146 406 164 412S196 418 206 408', 'M206 408C214 420 196 430 180 426S144 424 130 430S112 436 108 440'].map(function (d, k) { return tubo(d, 17, '#7E2448', k % 2 ? '#F07FA4' : '#F894B4', '#FFE1EB', 5); }).join('');
    // lupa: vellosidades que absorben glucosa
    s += D('M206 404L306 386M208 416L312 440', 0, '#fff', 1.5, ' stroke-opacity=".6"') + '<g transform="translate(0 18)"><g clip-path="url(#dgZ)">' + R(300, 326, 132, 132, 0, '#3A1024') + R(300, 434, 132, 30, 0, '#8A2B4C');
    [318, 346, 374, 402].forEach(function (x, k) { s += D('M' + (x - 11) + ' 442V378C' + (x - 11) + ' 356 ' + (x + 13) + ' 356 ' + (x + 13) + ' 378V442Z', 'url(#dgL)', '#7E2448', 2) + D('M' + (x - 5) + ' 440V382C' + (x - 5) + ' 368 ' + (x + 7) + ' 368 ' + (x + 7) + ' 382V440', 0, k % 2 ? '#D8263C' : '#D8263C', 3) + D('M' + (x + 1) + ' 440V386', 0, '#3E7BE0', 2.6) + '<path d="M' + (x - 13) + ' 440V378C' + (x - 13) + ' 354 ' + (x + 15) + ' 354 ' + (x + 15) + ' 378V440" fill="none" stroke="#FFD0E0" stroke-width="4" stroke-dasharray="1.2 2.4"/>'; });
    s += HX3(332, 348, 8, AZ) + PE(360, 344, 8, NA) + HX3(388, 350, 8, RO) + HX3(404, 344, 7, AZ) + D('M332 358V372M388 360V372', 0, '#fff', 2) + '</g>' + C(366, 392, 64, 'none', ' stroke="#fff" stroke-width="5"') + C(366, 392, 64, 'none', ' stroke="#8B84B3" stroke-width="1.500"') + T(366, 474, 'vellosidades', 14, '#FFC9DB') + '</g>';
    return svg(s + L(N, 0, 332, 60, 180, 94) + L(N, 1, 354, 196, 222, 256) + L(N, 2, 354, 248, 210, 317) + L(N, 3, 356, 300, 204, 382) + L(N, 4, 70, 478, 92, 424), 500, 'Aparato digestivo por dentro y dónde se digieren los glúcidos');
  };
  // ---- Segunda tanda detallada: osas, disacáridos, almidón, glucógeno, celulosa, seres, glucemia y lactosa ----
  function esfera(x, y, r, g) { return C(x.toFixed ? x.toFixed(1) : x, y.toFixed ? y.toFixed(1) : y, r, 'url(#lx' + g + ')'); }
  function fondo(alto, a, b) { return '<defs><radialGradient id="lxF' + alto + '" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="' + (a || '#1D2C57') + '"/><stop offset="1" stop-color="' + (b || '#0A0D20') + '"/></radialGradient></defs>' + R(0, 0, 440, alto, 14, 'url(#lxF' + alto + ')'); }
  function lupa(x, y, r, dentro, id, fon) { return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath>' + C(x, y, r, fon || '#14102A') + '<g clip-path="url(#' + id + ')">' + dentro + '</g>' + C(x, y, r, 'none', ' stroke="#fff" stroke-width="5"') + C(x, y, r, 'none', ' stroke="#8B84B3" stroke-width="1.5"'); }
  function globulo(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', E(1, 3, 15, 11, '#4A0510', ' fill-opacity=".5"') + E(0, 0, 15, 11, 'url(#lxSa)', ' stroke="#7A0C1C" stroke-width="1"') + E(0, .5, 7, 4.5, '#8E1022', ' fill-opacity=".75"') + D('M-10 -4C-6 -8 2 -9 7 -7', 0, '#FFC4CC', 1.8, ' stroke-opacity=".8"')); }
  function musculo(x, y, k) {
    var s = D('M-92 4C-80 -2 -72 -4 -62 -8M62 -8C72 -4 80 -2 92 4', 0, '#F3E7D6', 15) + D('M-92 1C-80 -5 -72 -7 -62 -11M62 -11C72 -7 80 -5 92 1', 0, '#fff', 4, ' stroke-opacity=".7"'), i;
    s += D('M-70 0C-54 -40 54 -40 70 0C54 36 -54 36 -70 0Z', 'url(#lxMu)', '#5E0F1C', 2.5);
    for (i = -4; i <= 4; i++) s += D('M-66 ' + i * .6 + 'C-44 ' + i * 8.6 + ' 44 ' + i * 8.6 + ' 66 ' + i * .6, 0, i % 2 ? '#FFB3B8' : '#6E1220', i % 2 ? 1.3 : 1.8, ' stroke-opacity=".6"');
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', s + D('M-46 -20C-26 -31 14 -32 34 -26', 0, '#fff', 4, ' stroke-opacity=".35"'));
  }
  function papaDib(x, y, k) {
    var s = E(6, 44, 74, 12, '#000', ' fill-opacity=".35"') + D('M-76 4C-80 -30 -40 -50 0 -46C40 -44 78 -26 74 6C72 36 34 48 -4 46C-44 46 -72 34 -76 4Z', 'url(#lxPp)', '#5A3812', 2.5), i;
    for (i = 0; i < 34; i++) s += E(-60 + (i * 41) % 122, -30 + (i * 23) % 62, 1.6, 1.1, '#7A4E1E', ' fill-opacity=".6"');
    s += [[-44, -14], [-12, 26], [-52, 18]].map(function (p) { return D('M' + (p[0] - 8) + ' ' + p[1] + 'q8 7 16 0M' + (p[0] - 6) + ' ' + (p[1] - 4) + 'q6 -4 12 0', 0, '#6B4316', 2); }).join('');
    s += D('M-52 -30C-30 -42 0 -42 20 -38', 0, '#FFE9B8', 5, ' stroke-opacity=".5"');
    // corte: se ve la pulpa
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', s + E(36, 0, 33, 38, 'url(#lxPu)', ' stroke="#8A5A22" stroke-width="3" transform="rotate(8 36 0)"') + E(36, 0, 25, 30, 'none', ' stroke="#E3BF6C" stroke-width="1.500" stroke-dasharray="4 3" transform="rotate(8 36 0)"') + [[28, -12], [44, -8], [36, 8], [26, 14], [46, 14]].map(function (p) { return E(p[0], p[1], 3, 2.2, '#fff'); }).join(''));
  }
  function cadenaB(pts, r, g) { return D('M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 0, '#0A1B30', r * .7) + pts.map(function (p) { return esfera(p[0], p[1], r, g); }).join(''); }

  LAM.almidon = function (N) {
    var s = fondo(352, '#33264F', '#0E0A1E'), i, a, at = '', fr = '', g = '';
    s += papaDib(88, 76, .92) + D('M124 66L206 24M128 92L214 142', 0, '#fff', 1.5, ' stroke-opacity=".6"');
    g += '<ellipse cx="258" cy="82" rx="70" ry="66" fill="#2F2350"/>';
    [[276, 88, 40, 31, -12], [222, 54, 20, 15, 20], [226, 118, 22, 16, -20], [300, 42, 17, 12, 30], [304, 130, 14, 10, 0]].forEach(function (p) {
      var o = E(0, 0, p[2], p[3], 'url(#lxAl)', ' stroke="#A47A2C" stroke-width="1.5"'); for (i = 1; i < 6; i++) o += E(-p[2] * .09 * i, p[3] * .05 * i, p[2] * (1 - i * .165), p[3] * (1 - i * .165), 'none', ' stroke="#C79A44" stroke-opacity=".75" stroke-width="1.400"');
      g += G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[4] + ')', o + E(-p[2] * .45, p[3] * .25, p[2] * .09, p[3] * .09, '#8A5A12') + E(p[2] * .2, -p[3] * .55, p[2] * .42, p[3] * .13, '#fff', ' fill-opacity=".6"'));
    });
    s += lupa(262, 84, 66, g, 'lxz1') + D('M286 148C290 172 250 176 214 186M300 144C318 160 336 168 342 184', 0, '#CFC8EA', 2.5, ' stroke-dasharray="4 6"');
    // amilosa: hélice de seis glucosas por vuelta
    for (i = 0; i < 78; i++) { a = i / 15 * 2 * Math.PI; var x = 20 + i * 2.45, y = 252 + 31 * Math.sin(a); if (Math.cos(a) < 0) at += esfera(x, y, 5, 'Ao'); else fr += esfera(x, y, 7.6, 'Az'); }
    s += R(12, 250, 200, 4, 2, '#7FD8FF', ' fill-opacity=".25"') + at + fr;
    // amilopectina: tronco y ramas de verdad
    function rm(x0, y0, an, n, r, gg) { var p = [], q; for (q = 0; q <= n; q++) p.push([x0 + q * r * 1.75 * Math.cos(an), y0 + q * r * 1.75 * Math.sin(an)]); return cadenaB(p, r, gg); }
    s += rm(232, 296, -.12, 16, 6.5, 'Na') + rm(266, 292, -.95, 7, 6, 'Nb') + rm(311, 286, -1.0, 8, 6, 'Nb') + rm(366, 280, -.9, 5, 6, 'Nb') + rm(292, 258, -.35, 4, 5.5, 'Nb') + rm(338, 246, -.3, 4, 5.5, 'Nb') + [[266, 292], [311, 286], [366, 280], [292, 258], [338, 246]].map(function (p) { return esfera(p[0], p[1], 7.5, 'Sa'); }).join('');
    s += T(334, 330, 'rojo: rama α(1→6)', 13.5, '#FF9C9C');
    return svg(s + L(N, 0, 62, 148, 62, 112) + L(N, 1, 372, 26, 290, 78) + L(N, 2, 104, 324, 104, 284) + L(N, 3, 372, 196, 370, 222), 352, 'Papa, grano de almidón y sus dos moléculas');
  };

  LAM.glucogeno = function (N) {
    var s = fondo(352, '#1F2F57', '#0A0D20'), k, i;
    s += higado(92, 72, 1.24) + musculo(96, 238, .92) + D('M156 76L232 116M172 226L232 200', 0, '#fff', 1.8, ' stroke-opacity=".5" stroke-dasharray="4 6"');
    s += '<defs><radialGradient id="lxHa"><stop offset=".5" stop-color="#1CB0F6" stop-opacity=".22"/><stop offset="1" stop-color="#1CB0F6" stop-opacity="0"/></radialGradient></defs>' + C(320, 160, 122, 'url(#lxHa)');
    function ramo(x, y, ang, niv) {
      var p = [], q, n = [4, 4, 3][niv], r = [6.6, 5.8, 5][niv], X = x, Y = y, o; for (q = 0; q < n; q++) { X += r * 1.72 * Math.cos(ang + q * .07); Y += r * 1.72 * Math.sin(ang + q * .07); p.push([X, Y]); }
      o = niv < 2 ? ramo(X, Y, ang - .42 + niv * .06, niv + 1) + ramo(X, Y, ang + .36, niv + 1) : '';
      return o + cadenaB(p, r, ['Az', 'Ac', 'Ap'][niv]) + (niv < 2 ? esfera(X, Y, r + 1, 'Sa') : '');
    }
    s += '<g transform="translate(316 160) scale(.88) translate(-320 -160)">'; for (k = 0; k < 9; k++) s += ramo(320 + 15 * Math.cos(k * .698), 160 + 15 * Math.sin(k * .698), k * .698, 0);
    s += esfera(311, 154, 14, 'Or') + esfera(329, 156, 14, 'Or') + esfera(319, 169, 14, 'Or') + D('M306 152q8 -8 14 2t12 4M312 170q8 -6 14 1', 0, '#8A5A00', 1.6, ' stroke-opacity=".6"') + '</g>';
    return svg(s + L(N, 0, 92, 142, 62, 82) + L(N, 1, 92, 306, 92, 258) + L(N, 2, 262, 318, 318, 172) + L(N, 3, 378, 26, 366, 90), 352, 'Hígado, músculo y molécula ramificada del glucógeno');
  };

  LAM.celulosa = function (N) {
    var s = fondo(376, '#1E3A2A', '#0A1410'), i, j;
    // célula vegetal en bloque
    s += D('M24 52L58 16H142L176 52V124L142 158H58L24 124Z', 'url(#lxPc)', '#1D4F0A', 2.5) + D('M176 52L190 60V132L156 168L142 158L176 124Z', '#2E6B14', '#1D4F0A', 2) + D('M58 158L72 168H156L142 158Z', '#245A10', '#1D4F0A', 2);
    s += D('M36 57L63 28H137L164 57V119L137 146H63L36 119Z', 0, '#CFEFA0', 1.4, ' stroke-opacity=".8"') + D('M40 59L65 32H135L160 59V117L135 142H65L40 117Z', 'url(#lxCv)', '#D99A3A', 2.5);
    s += D('M70 58C84 46 122 46 134 60C144 78 140 106 126 116C104 126 80 122 70 108C62 92 60 72 70 58Z', 'url(#lxVa)', '#3E8FC0', 1.5) + E(92, 66, 18, 6, '#fff', ' fill-opacity=".5"') + esfera(58, 114, 13, 'Mo') + esfera(55, 111, 4, 'Ro');
    s += [[56, 52, 30], [90, 40, 0], [122, 40, 5], [148, 74, 80], [146, 106, 100], [108, 132, 0], [82, 133, 10], [50, 84, 90]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')', E(0, 0, 10, 6, 'url(#lxVe)', ' stroke="#1D4F0A" stroke-width="1"') + D('M-5 -2V2M0 -3V3M5 -2V2', 0, '#1D5A10', 1.6)); }).join('');
    s += D('M178 70L234 38M180 96L236 128', 0, '#fff', 1.5, ' stroke-opacity=".6"');
    // fibra cortada en capas
    for (i = 0; i < 9; i++) s += D('M232 ' + (42 + i * 10.5) + 'C290 ' + (36 + i * 10.5) + ' 330 ' + (48 + i * 10.5) + ' ' + (396 - i % 2 * 6) + ' ' + (42 + i * 10.5), 0, '#2F5E12', 11.5) + D('M232 ' + (41 + i * 10.5) + 'C290 ' + (35 + i * 10.5) + ' 330 ' + (47 + i * 10.5) + ' ' + (396 - i % 2 * 6) + ' ' + (41 + i * 10.5), 0, i % 2 ? '#8CC63F' : '#A8DB5B', 8.5) + D('M236 ' + (39 + i * 10.5) + 'C290 ' + (33 + i * 10.5) + ' 330 ' + (45 + i * 10.5) + ' 388 ' + (39 + i * 10.5), 0, '#EFFFD0', 1.6, ' stroke-opacity=".6"');
    s += [[402, 52], [396, 66], [410, 68], [402, 82], [394, 98], [410, 98], [402, 112], [396, 126]].map(function (p) { return E(p[0], p[1], 8, 8, 'url(#lxFi)', ' stroke="#2F5E12" stroke-width="1.5"') + [[-3, -2], [3, -2], [0, 3]].map(function (q) { return C(p[0] + q[0], p[1] + q[1], 1.6, '#4B7A17'); }).join(''); }).join('');
    s += D('M404 134C404 168 380 186 330 200', 0, '#fff', 1.8, ' stroke-opacity=".5" stroke-dasharray="4 6"');
    for (j = 0; j < 3; j++) {
      var y = 236 + j * 42; s += D('M8 ' + y + 'H432', 0, '#0A1B30', 8) + D('M8 ' + y + 'H432', 0, '#CFE8FF', 4);
      for (i = 0; i < 8; i++) { s += HX(36 + i * 53, y, 20, AZ) + (i < 7 ? esfera(62.5 + i * 53, y, 5.5, 'Sa') : ''); if (j < 2) s += D('M' + (30 + i * 53) + ' ' + (y + 19) + 'v7M' + (44 + i * 53) + ' ' + (y + 19) + 'v7', 0, '#FF8FC0', 3, ' stroke-dasharray=".1 5"'); }
    }
    return svg(s + L(N, 0, 92, 194, 92, 152) + L(N, 1, 312, 20, 312, 50) + L(N, 2, 330, 162, 402, 112) + L(N, 3, 92, 354, 89, 320) + L(N, 4, 336, 354, 302, 302), 376, 'Pared celular vegetal, fibra, microfibrilla y cadenas de celulosa');
  };

  LAM.seres = function (N) {
    var s = '', i, a;
    [[2, 2, '#23466B', '#0E1C33'], [222, 2, '#3A2A4F', '#140E22'], [2, 172, '#14506B', '#081C2C'], [222, 172, '#4A2340', '#170A18']].forEach(function (p, k) { s += '<defs><radialGradient id="lxS' + k + '"><stop offset="0" stop-color="' + p[2] + '"/><stop offset="1" stop-color="' + p[3] + '"/></radialGradient></defs>' + R(p[0], p[1], 216, 164, 18, 'url(#lxS' + k + ')', ' stroke="' + CO[k] + '" stroke-opacity=".6" stroke-width="2"'); });
    // árbol
    s += E(110, 122, 62, 8, '#0A1420', ' fill-opacity=".6"') + D('M92 124C102 110 100 88 94 68L110 82L128 64C120 88 120 110 132 124C120 120 104 120 92 124Z', 'url(#lxTr)', '#3E220C', 1.8) + D('M106 118C108 104 108 94 106 84M116 118C114 104 114 96 116 86', 0, '#3E220C', 1.6, ' stroke-opacity=".7"');
    [[76, 62, 22], [144, 60, 22], [92, 42, 23], [130, 40, 23], [110, 28, 22], [110, 60, 24]].forEach(function (p) { s += C(p[0], p[1], p[2], 'url(#lxCo)'); });
    for (i = 0; i < 44; i++) { a = i * 2.399; var rr = 6 * Math.sqrt(i); s += E((110 + rr * 1.35 * Math.cos(a)).toFixed(1), (47 + rr * .85 * Math.sin(a)).toFixed(1), 4.6, 2.6, i % 3 ? '#8EE04A' : '#2E7D18', ' fill-opacity=".6" transform="rotate(' + (i * 47 % 180) + ' ' + (110 + rr * 1.35 * Math.cos(a)).toFixed(1) + ' ' + (47 + rr * .85 * Math.sin(a)).toFixed(1) + ')"'); }
    // hongo
    s += E(330, 122, 50, 8, '#080612', ' fill-opacity=".6"') + D('M314 122C322 104 320 88 316 72H344C340 88 340 104 348 122C338 128 324 128 314 122Z', 'url(#lxPi)', '#A8895E', 1.5) + D('M312 86C320 94 340 94 348 86L345 80H315Z', '#fff', '#CDB58E', 1.2);
    s += E(330, 72, 47, 11, '#E9CFA6', ' stroke="#A8895E" stroke-width="1.5"'); for (i = -9; i <= 9; i++) s += D('M330 66L' + (330 + i * 4.9) + ' ' + (81 - Math.abs(i) * .7), 0, '#A8895E', 1, ' stroke-opacity=".7"');
    s += D('M282 70C280 34 304 12 330 12S380 34 378 70C362 62 298 62 282 70Z', 'url(#lxHo)', '#6A0A17', 2) + [[306, 42, 7, 6], [332, 27, 8, 5.5], [356, 46, 7, 6.5], [328, 50, 6, 4.5], [296, 58, 4.5, 3], [368, 61, 4, 3], [346, 60, 3.5, 2.5]].map(function (p) { return E(p[0], p[1] + 1, p[2], p[3], '#7A0C1C', ' fill-opacity=".4"') + E(p[0], p[1], p[2], p[3], '#FFF6E8'); }).join('') + D('M298 34C306 22 318 17 330 17', 0, '#fff', 4, ' stroke-opacity=".45"');
    // cangrejo
    s += E(110, 296, 70, 8, '#04101A', ' fill-opacity=".6"');
    [[-1, 1], [1, 1]].forEach(function (m) { var o = ''; [[34, 6, 58, -2, 64, 20], [34, 12, 56, 10, 60, 32], [30, 18, 48, 22, 50, 40]].forEach(function (l) { o += D('M' + l[0] + ' ' + l[1] + 'L' + l[2] + ' ' + l[3] + 'L' + l[4] + ' ' + l[5], 0, '#7A2408', 8) + D('M' + l[0] + ' ' + l[1] + 'L' + l[2] + ' ' + l[3] + 'L' + l[4] + ' ' + l[5], 0, '#E8622B', 5); }); o += D('M28 -10L48 -20L46 -36', 0, '#7A2408', 12) + D('M28 -10L48 -20L46 -36', 0, '#F0723A', 8.5) + D('M46 -34C30 -38 28 -60 42 -68C42 -60 44 -56 48 -52C52 -58 56 -64 62 -66C70 -54 62 -34 46 -34Z', 'url(#lxCg)', '#7A2408', 1.8); s += G('translate(110 256) scale(' + m[0] + ' 1)', o); });
    s += D('M70 252C72 232 92 226 110 226S148 232 150 252C150 274 130 286 110 286S70 274 70 252Z', 'url(#lxCg)', '#7A2408', 2) + D('M80 246C86 236 98 232 112 232', 0, '#FFE0CC', 4, ' stroke-opacity=".7"') + D('M92 262C96 256 104 256 106 262M114 262C116 256 124 256 128 262M100 274Q110 280 120 274', 0, '#8E2F0A', 2) + [[88, 240], [130, 244], [138, 256], [82, 258], [110, 244]].map(function (p) { return C(p[0], p[1], 2, '#FFC29E'); }).join('') + D('M98 228V216M122 228V216', 0, '#B34516', 4.5) + [[98, 212], [122, 212]].map(function (p) { return C(p[0], p[1], 6.5, '#fff') + C(p[0] + 1, p[1], 3.6, '#15151F') + C(p[0] + 2.2, p[1] - 1.6, 1.2, '#fff'); }).join('');
    // bacteria en corte
    for (i = 0; i < 16; i++) { var xx = 268 + i * 8; s += D('M' + xx + ' 208q2 -7 -1 -13M' + (xx + 3) + ' 276q-2 7 1 13', 0, '#B98CFF', 1.6); }
    s += D('M392 236C404 226 408 248 418 238S426 232 432 240M392 246C402 252 408 262 420 256', 0, '#D9C4FF', 2.6) + R(254, 206, 142, 72, 36, 'url(#lxMo)', ' stroke="#E6D3FF" stroke-width="1.500"') + R(261, 213, 128, 58, 29, 'none', ' stroke="#FFC4DE" stroke-width="5"') + R(261, 213, 128, 58, 29, 'none', ' stroke="#A8326E" stroke-width="5" stroke-dasharray="1.5 4"') + R(267, 219, 116, 46, 23, 'url(#lxBa)', ' stroke="#FFD36B" stroke-width="2"');
    s += D('M294 240C288 226 308 226 312 238S330 256 332 240S350 226 354 242S338 258 322 252S300 256 294 240ZM304 244C312 232 324 234 340 246', 0, '#FFE27A', 2.6) + C(366, 250, 6, 'none', ' stroke="#FFE27A" stroke-width="2"'); for (i = 0; i < 26; i++) s += esfera(276 + (i * 37) % 100, 226 + (i * 17) % 32, 2, 'Ap');
    return svg(s + L(N, 0, 110, 146) + L(N, 1, 330, 146) + L(N, 2, 110, 318) + L(N, 3, 330, 318), 338, 'Planta, hongo, cangrejo y bacteria con su polisacárido');
  };

  LAM.osas = function (N) {
    var s = '', i, cj = [[0, 0, '#5A1626'], [148, 0, '#43285F'], [296, 0, '#21426B'], [0, 172, '#5A3A10'], [148, 172, '#3A2A6B'], [296, 172, '#1C4A24']];
    cj.forEach(function (p, k) { s += '<defs><radialGradient id="lxO' + k + '"><stop offset="0" stop-color="' + p[2] + '"/><stop offset="1" stop-color="#0E0C1E"/></radialGradient></defs>' + R(p[0] + 2, p[1] + 2, 140, 164, 18, 'url(#lxO' + k + ')', ' stroke="' + CO[k] + '" stroke-opacity=".6" stroke-width="2"'); });
    // sangre: vaso con glóbulos
    s += D('M10 38C40 24 100 52 134 36V104C100 118 40 92 10 106Z', '#7A1222', '#F2808C', 3) + D('M12 44C40 30 100 58 132 42', 0, '#FFB3BC', 3, ' stroke-opacity=".6"') + globulo(34, 58, 1, 20) + globulo(72, 76, 1.15, -15) + globulo(108, 66, 1, 30) + globulo(48, 88, .8, 0) + HX3(58, 52, 9, AZ) + HX3(92, 92, 9, AZ) + HX3(118, 88, 8, AZ);
    // uvas y miel
    s += D('M196 34C198 24 202 18 210 12', 0, '#7A5230', 4.5) + G('translate(200 26) scale(.42)', hoja(0, 0, 76, 26, -10, 'lxHj', 'lxHk')) + [[178, 44], [196, 42], [214, 46], [186, 58], [205, 59], [195, 73], [212, 73], [203, 88]].map(function (p) { return C(p[0], p[1], 10.5, 'url(#lxUv)', ' stroke="#2B0F55" stroke-width=".8"') + E(p[0] - 3.5, p[1] - 4.5, 2.6, 1.8, '#fff', ' fill-opacity=".75"'); }).join('');
    s += R(232, 60, 46, 50, 12, 'url(#lxMi)', ' stroke="#8A5400" stroke-width="2"') + R(235, 49, 40, 13, 5, '#E9E4F5', ' stroke="#8B84B3" stroke-width="1.5"') + R(237, 76, 36, 19, 4, '#FFF4D0', ' stroke="#C98A1C" stroke-width="1"') + T(255, 90, 'miel', 12.5, '#8A4B00') + D('M238 66V100', 0, '#fff', 3, ' stroke-opacity=".5"') + PE(256, 34, 12, NA);
    // leche
    s += vaso(366, 78, 1.42) + HX3(412, 38, 11, RO) + E(366, 122, 34, 5, '#000', ' fill-opacity=".35"') + HX3(326, 104, 8, RO);
    // ARN
    var ar = [], x0 = 18; for (i = 0; i <= 36; i++) ar.push([x0 + i * 3, 214 + 13 * Math.sin(i / 36 * 4 * Math.PI)]);
    for (i = 2; i < 36; i += 3) s += D('M' + ar[i][0] + ' ' + ar[i][1].toFixed(1) + 'v25', 0, '#12101F', 7.5) + D('M' + ar[i][0] + ' ' + ar[i][1].toFixed(1) + 'v24', 0, ['#FFD34D', '#5BC6DE', '#FF8FC0', '#7BE03A'][(i / 3 | 0) % 4], 5);
    s += cadenaB(ar.filter(function (p, k) { return k % 2 === 0; }), 5, 'Na') + PE(72, 272, 16, NA, '');
    // ADN
    s += G('rotate(90 220 226)', helice(220, 168, 24, 116, 2.5, '#5B2C9E', '#8E2F6A')) + G('translate(0 -1.5) rotate(90 220 226)', helice(220, 168, 24, 116, 2.5, '#C6A6FF', '#FF9CC8')) + PE(220, 274, 16, '#B98CFF');
    // hoja con CO₂
    s += hoja(312, 276, 118, 36, -40, 'lxHj', 'lxHk') + mol(328, 200, [[-9, 0, 6, 'lxSa'], [9, 0, 6, 'lxSa'], [0, 0, 6.5, 'lxCa']]) + mol(404, 262, [[-9, 0, 6, 'lxSa'], [9, 0, 6, 'lxSa'], [0, 0, 6.5, 'lxCa']]) + flecha('M334 210L350 226', '#fff');
    return svg(s + L(N, 0, 72, 142) + L(N, 1, 220, 142) + L(N, 2, 368, 142) + L(N, 3, 72, 316) + L(N, 4, 220, 316) + L(N, 5, 368, 316), 342, 'Dónde se encuentra cada monosacárido');
  };

  LAM.glucemia = function (N) {
    var s = '<defs>' + grad('lxG1', '#4A1C3C', '#1A0C1E') + grad('lxG2', '#16406B', '#0A1428') + '</defs>' + R(2, 2, 214, 396, 18, 'url(#lxG1)') + R(224, 2, 214, 396, 18, 'url(#lxG2)'), i;
    s += T(109, 28, 'Glucosa ALTA', 17, '#FF9CC8') + T(331, 28, 'Glucosa BAJA', 17, '#8FDBFF');
    function vena(x, n) { var o = D('M' + x + ' 46C' + (x + 60) + ' 38 ' + (x + 120) + ' 52 ' + (x + 182) + ' 44V96C' + (x + 120) + ' 104 ' + (x + 60) + ' 90 ' + x + ' 98Z', 'url(#lxVn)', '#F2808C', 3) + D('M' + (x + 4) + ' 53C' + (x + 60) + ' 45 ' + (x + 120) + ' 59 ' + (x + 178) + ' 51', 0, '#FFB3BC', 3, ' stroke-opacity=".55"'), q; for (q = 0; q < 4; q++) o += globulo(x + 24 + q * 45, 66 + (q % 2) * 14, .95, q * 25); for (q = 0; q < n; q++) o += HX3(x + 14 + (q * 47) % 162, 60 + (q * 13) % 28, 7.5, AZ); return o; }
    s += vena(18, 9) + vena(240, 2);
    // páncreas con su islote ampliado
    s += pancreas(220, 158, 1.42);
    s += flecha('M150 104C156 116 164 124 174 132', RO) + flecha('M290 104C284 116 276 122 268 128', AZ);
    s += flecha('M174 184C140 196 116 216 108 246', RO) + punta(106, 252, 103, RO) + flecha('M266 180C300 196 324 216 332 246', AZ) + punta(334, 252, 77, AZ);
    s += [[152, 208], [132, 206], [142, 224], [122, 226]].map(function (p) { return esfera(p[0], p[1], 6.5, 'Ro'); }).join('') + [[288, 208], [308, 206], [298, 224], [318, 228]].map(function (p) { return esfera(p[0], p[1], 6.5, 'Ve'); }).join('');
    // célula con puertas de glucosa
    s += '<ellipse cx="106" cy="312" rx="84" ry="50" fill="url(#lxCe)"/><ellipse cx="106" cy="312" rx="84" ry="50" fill="none" stroke="#8A4E10" stroke-width="9"/><ellipse cx="106" cy="312" rx="84" ry="50" fill="none" stroke="#FFB347" stroke-width="6" stroke-dasharray="0 6.6" stroke-linecap="round"/>';
    s += esfera(136, 318, 21, 'Mo') + esfera(130, 312, 6, 'Ro') + [[92, 262], [122, 262]].map(function (p) { return E(p[0] - 4, p[1], 5, 12, 'url(#lxVe)') + E(p[0] + 4, p[1], 5, 12, 'url(#lxVe)'); }).join('') + HX3(92, 286, 8, AZ) + HX3(64, 300, 9, AZ) + HX3(84, 322, 9, AZ) + HX3(56, 326, 8, AZ) + HX3(102, 340, 8, AZ);
    // hígado que suelta glucosa
    s += higado(330, 308, 1.18) + flecha('M398 276C422 230 424 160 408 112', AZ) + punta(406, 106, -102, AZ) + HX3(418, 226, 9, AZ) + HX3(420, 178, 9, AZ) + HX3(410, 262, 8, AZ);
    [[300, 308], [318, 296]].forEach(function (p) { for (i = 0; i < 7; i++) s += esfera(p[0] + 7 * Math.cos(i * .9), p[1] + 7 * Math.sin(i * .9), 3.8, 'Az'); s += esfera(p[0], p[1], 3.5, 'Or'); });
    return svg(s + L(N, 0, 220, 218, 220, 172) + L(N, 1, 60, 190, 126, 206) + L(N, 2, 106, 382, 106, 350) + L(N, 3, 356, 186, 316, 206) + L(N, 4, 332, 382, 344, 316), 402, 'Insulina y glucagón regulan la glucosa de la sangre');
  };

  // 1 lactosa · 2 lactasa · 3 glucosa y galactosa · 4 bacterias del colon · 5 leche sin lactosa
  LAM.lactosa = function (N) {
    var s = '<defs>' + grad('lxL1', '#174A3A', '#0A1A18') + grad('lxL2', '#5A1D2B', '#1D0A12') + grad('lxL3', '#1D3E70', '#0A1430') + '</defs>' + R(2, 2, 214, 270, 18, 'url(#lxL1)') + R(224, 2, 214, 270, 18, 'url(#lxL2)') + R(2, 280, 436, 128, 18, 'url(#lxL3)'), i, x;
    s += T(109, 28, 'CON lactasa', 17, '#8EF0B0') + T(331, 28, 'SIN lactasa', 17, '#FF9CA6');
    function lac(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-14 0H14', 0, '#fff', 4) + HX3(-17, 0, 13, RO) + HX3(17, 0, 13, AZ)); }
    function pared(x) { var o = R(x, 226, 200, 42, 10, '#8A2B4C'), j; for (j = 0; j < 6; j++) o += D('M' + (x + 6 + j * 32) + ' 248V200C' + (x + 6 + j * 32) + ' 178 ' + (x + 32 + j * 32) + ' 178 ' + (x + 32 + j * 32) + ' 200V248Z', 'url(#dgLx)', '#6E1F40', 1.8) + D('M' + (x + 15 + j * 32) + ' 262V204M' + (x + 23 + j * 32) + ' 262V204', 0, '#D8263C', 2.6); return o; }
    s += '<defs>' + grad('dgLx', '#FFB9CE', '#C94F78') + '</defs>' + pared(9) + pared(231);
    s += lac(54, 100, 1.05);
    // enzima tijera: corta el enlace
    s += [[152, 116]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ')', D('M-24 -4C-26 -26 -6 -30 -3 -12L0 -3L3 -12C6 -30 28 -24 25 0C22 24 -20 24 -24 -4Z', 'url(#lxVe)', '#1D5A10', 2) + D('M-16 -10C-14 -18 -10 -19 -7 -16', 0, '#fff', 3, ' stroke-opacity=".7"')); }).join('') + HX3(98, 152, 12, RO) + HX3(126, 164, 12, AZ) + HX3(178, 160, 11, AZ) + HX3(44, 156, 11, RO) + lac(152, 104, .62) + flecha('M84 104H116', '#fff') + flecha('M44 168V190', '#fff') + flecha('M98 166V190', '#fff') + flecha('M178 164V190', '#fff');
    s += lac(270, 64, .9) + lac(340, 84, .95) + lac(396, 62, .8) + lac(290, 112, .9) + lac(372, 126, .9);
    s += [[256, 160], [300, 152], [342, 164], [386, 158], [416, 168]].map(function (p, k) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + (k * 47 - 40) + ')', R(-13, -6, 26, 12, 6, 'url(#lxMo)', ' stroke="#E6D3FF" stroke-width="1"') + D('M13 0q6 -5 11 0t9 0', 0, '#D9C4FF', 1.6)); }).join('') + [[276, 140, 9], [320, 140, 7], [360, 104, 8], [412, 128, 10], [240, 128, 7], [406, 96, 6]].map(function (p) { return C(p[0], p[1], p[2], 'rgba(255,255,255,.16)', ' stroke="#FFE1E6" stroke-width="1.5"') + C(p[0] - p[2] * .3, p[1] - p[2] * .35, p[2] * .22, '#fff'); }).join('');
    // caja de leche sin lactosa (genérica, sin marca)
    s += E(72, 396, 50, 6, '#000', ' fill-opacity=".4"') + D('M36 318H96V394H36Z', '#F4F8FF', '#8FA9CF', 2) + D('M96 318L114 306V380L96 394Z', '#C9D8EE', '#8FA9CF', 2) + D('M36 318L48 300H100L114 306L96 318Z', '#fff', '#8FA9CF', 2) + R(46, 292, 56, 10, 3, '#1CB0F6') + D('M36 356C52 344 76 366 96 352V394H36Z', '#1CB0F6') + T(66, 336, 'SIN', 13, '#0A4A78') + T(66, 349, 'LACTOSA', 11, '#0A4A78');
    s += T(142, 352, '+', 28, '#fff') + G('translate(178 344) scale(.95)', D('M-24 -4C-26 -26 -6 -30 -3 -12L0 -3L3 -12C6 -30 28 -24 25 0C22 24 -20 24 -24 -4Z', 'url(#lxVe)', '#1D5A10', 2)) + flecha('M216 344H258', '#fff') + punta(266, 344, 0, '#fff') + HX3(300, 334, 15, AZ) + HX3(338, 348, 15, RO) + T(390, 348, 'ya', 15) + T(390, 366, 'partida', 15);
    return svg(s + L(N, 0, 56, 56, 52, 94) + L(N, 1, 162, 66, 164, 114) + L(N, 2, 108, 246, 98, 160) + L(N, 3, 330, 246, 300, 156) + L(N, 4, 270, 300, 104, 330), 410, 'Con lactasa la lactosa se digiere; sin lactasa la fermentan las bacterias');
  };
  window.MCLaminas = LAM;
})();
