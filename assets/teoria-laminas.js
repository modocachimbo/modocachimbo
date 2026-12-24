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
    var t = esc(nombres[k]), w = t.length * 8 + (/ARN[mt]/.test(t) ? 52 : 40 + 5 * (t.match(/[MWmw]/g) || []).length), c = CO[k % 6];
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

  LAM.celula = function (N, _h, _k, animal) {   // animal = 1: la misma célula señalada por sus organelas (LAM.celanimal)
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
    if (!animal) s += HX3(206, 388, 10, AZ) + HX3(184, 376, 9, AZ) + HX3(204, 318, 11, AZ) + HX3(228, 306, 10, AZ) + flecha('M204 372V334', '#9BE3FF') + flecha('M240 306L252 306', '#9BE3FF') + E(150, 112, 50, 11, '#fff', ' fill-opacity=".10" transform="rotate(-24 150 112)"');
    if (animal) return svg(R(0, -26, 440, 476, 14, '#0B0E22') + s + L(N, 0, 58, 2, 152, 176) + L(N, 1, 66, 426, 158, 226) + L(N, 2, 378, 58, 262, 212) + L(N, 3, 386, 372, 344, 262) + L(N, 4, 236, 426, 290, 310) + L(N, 5, 190, 2, 236, 108) + L(N, 6, 330, 2, 290, 88), 476, 'Célula animal con sus organelas').replace('viewBox="0 0', 'viewBox="0 -26');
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
  // ==== Láminas de Lípidos (2026-12-23): cabeza polar azul, cola apolar amarilla, oxígeno rojo ====
  function cola(pts, r, g) { return D('M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 0, '#5E3A00', r * .8) + pts.map(function (p) { return esfera(p[0], p[1], r, g || 'Or'); }).join(''); }
  // zigzag de n carbonos: dx por carbono, giro (grados) a partir del carbono q
  function zig(x, y, n, dx, am, q, giro) {
    var o = [], i, px = x, py = y, a = 0;
    for (i = 0; i < n; i++) { if (q != null && i === q) a = giro * Math.PI / 180; var s = i % 2 ? am : -am; o.push([px - s * Math.sin(a), py + s * Math.cos(a)]); px += dx * Math.cos(a); py += dx * Math.sin(a); }
    return o;
  }
  function recorta(h) { return h.replace('<svg ', '<svg style="overflow:hidden;border-radius:14px" '); }
  function carboxilo(x, y) { return D('M' + x + ' ' + y + 'L' + (x - 13) + ' ' + (y - 14) + 'M' + (x - 4) + ' ' + (y + 2) + 'L' + (x - 17) + ' ' + (y - 11) + 'M' + x + ' ' + y + 'L' + (x - 13) + ' ' + (y + 14), 0, '#8E1022', 3) + esfera(x, y, 7, 'Ca') + esfera(x - 15, y - 14, 7.5, 'Sa') + esfera(x - 14, y + 14, 7.5, 'Sa') + esfera(x - 24, y + 17, 4.5, 'Ap'); }
  // fosfolípido: cabeza en (x,y), v=1 colas hacia abajo, l = largo de cola
  function fosfo(x, y, r, l, v, dob) { return D('M' + (x - r * .42) + ' ' + (y + v * r * .7) + 'q' + (-r * .4) + ' ' + v * l * .3 + ' 0 ' + v * l * .55 + 't0 ' + v * l * .45, 0, '#8A5400', r * .5) + D('M' + (x + r * .42) + ' ' + (y + v * r * .7) + (dob ? 'v' + v * l * .45 + 'l' + r * .55 + ' ' + v * l * .5 : 'q' + r * .4 + ' ' + v * l * .3 + ' 0 ' + v * l * .55 + 't0 ' + v * l * .45), 0, '#8A5400', r * .5) + D('M' + (x - r * .42) + ' ' + (y + v * r * .7) + 'q' + (-r * .4) + ' ' + v * l * .3 + ' 0 ' + v * l * .55 + 't0 ' + v * l * .45, 0, '#FFC94A', r * .3) + D('M' + (x + r * .42) + ' ' + (y + v * r * .7) + (dob ? 'v' + v * l * .45 + 'l' + r * .55 + ' ' + v * l * .5 : 'q' + r * .4 + ' ' + v * l * .3 + ' 0 ' + v * l * .55 + 't0 ' + v * l * .45), 0, '#FFC94A', r * .3) + esfera(x, y, r, 'Az'); }
  // núcleo de 4 anillos del colesterol: A, B, C de 6 y D de 5
  function anillos(x, y, k, f, b) {
    var h = function (cx, cy) { var p = [], i; for (i = 0; i < 6; i++) p.push((cx + 17 * Math.cos(Math.PI / 6 + i * Math.PI / 3)).toFixed(1) + ' ' + (cy + 17 * Math.sin(Math.PI / 6 + i * Math.PI / 3)).toFixed(1)); return D('M' + p.join('L') + 'Z', f, b, 3.4); };
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-46 22L-60 30', 0, b, 3.4) + h(-31.5, 14) + h(-2, 14) + h(12.7, -11.5) + D('M27.4 -20L43 -25L52 -11L43 2L27.4 -3Z', f, b, 3.4) + D('M43 -25L50 -38L63 -34L73 -43L85 -37', 0, b, 3.4) + esfera(-65, 33, 7, 'Sa'));
  }
  function tarjeta(x, y, w, h, c, g) { return R(x, y, w, h, 16, 'url(#' + g + ')', ' stroke="' + c + '" stroke-opacity=".65" stroke-width="2"'); }

  // 1 saturado · 2 insaturado cis · 3 trans · 4 carboxilo · 5 doble enlace
  LAM.grasos = function (N) {
    var s = '<defs>' + grad('gsA', '#33320F', '#15131F') + grad('gsB', '#123A4E', '#101426') + grad('gsC', '#4A1838', '#180F20') + '</defs>', p, i;
    s += tarjeta(2, 2, 436, 120, LI, 'gsA') + tarjeta(2, 130, 436, 150, AZ, 'gsB') + tarjeta(2, 288, 436, 120, RO, 'gsC');
    function hs(q, up) { return q.map(function (c, j) { return D('M' + c[0] + ' ' + c[1] + 'v' + (up[j] ? -17 : 17), 0, '#C9D6F2', 2.5) + esfera(c[0], c[1] + (up[j] ? -18 : 18), 5, 'Ap'); }).join(''); }
    function doble(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], m = Math.sqrt(dx * dx + dy * dy), nx = -dy / m * 3.6, ny = dx / m * 3.6; return D('M' + (a[0] + nx) + ' ' + (a[1] + ny) + 'L' + (b[0] + nx) + ' ' + (b[1] + ny) + 'M' + (a[0] - nx) + ' ' + (a[1] - ny) + 'L' + (b[0] - nx) + ' ' + (b[1] - ny), 0, '#FF5A3C', 3.6); }
    // saturado: recto
    p = zig(66, 78, 17, 14.5, 7); s += cola(p, 7) + carboxilo(52, 78);
    // mantequilla
    s += E(374, 100, 46, 7, '#000', ' fill-opacity=".4"') + D('M332 74L352 58H420L402 74Z', '#FFF3B5', '#B88A1C', 1.5) + D('M332 74H402V98H332Z', '#FFD84F', '#B88A1C', 1.5) + D('M402 74L420 58V82L402 98Z', '#E0AC24', '#B88A1C', 1.5) + D('M350 74V98M368 74V98', 0, '#D9A520', 1.5) + D('M338 79H362', 0, '#fff', 3, ' stroke-opacity=".7"') + E(374, 101, 50, 5, 'none', ' stroke="#CFE0F5" stroke-width="2.5"');
    // cis: se dobla
    p = zig(66, 192, 17, 14.5, 7, 9, 28); s += doble(p[8], p[9]) + cola(p.slice(0, 9), 7) + cola(p.slice(9), 7) + doble(p[8], p[9]) + esfera(p[8][0], p[8][1], 7.5, 'Na') + esfera(p[9][0], p[9][1], 7.5, 'Na') + hs([p[8], p[9]], [1, 1]) + carboxilo(52, 192);
    // botella de aceite
    s += E(382, 270, 30, 5, '#000', ' fill-opacity=".4"') + D('M372 158H392V178C392 190 408 192 408 208V264H356V208C356 192 372 190 372 178Z', 'rgba(210,240,255,.22)', '#CFEBFF', 2.5) + D('M358 206C362 196 402 196 406 206V262H358Z', '#E8C21E') + D('M388 200C400 202 406 204 406 210V262H388Z', '#B8930C', 0, 0, ' fill-opacity=".6"') + R(369, 148, 26, 13, 4, '#3E9A1E', ' stroke="#1D5A10" stroke-width="1.5"') + D('M364 212V250', 0, '#fff', 4, ' stroke-opacity=".65"') + E(382, 232, 13, 15, '#F4FFDD') + E(382, 233, 6, 9, 'url(#lxVb)', ' transform="rotate(20 382 233)"');
    // trans: queda recto
    p = zig(66, 364, 17, 14.5, 7); s += cola(p.slice(0, 9), 7) + cola(p.slice(9), 7) + doble(p[8], p[9]) + esfera(p[8][0], p[8][1], 7.5, 'Ro') + esfera(p[9][0], p[9][1], 7.5, 'Ro') + hs([p[8], p[9]], [1, 0]) + carboxilo(52, 364);
    // galletas rellenas
    s += E(378, 396, 42, 6, '#000', ' fill-opacity=".4"') + [[384, 334, 0], [374, 372, 1]].map(function (q) { return E(q[0], q[1] + 13, 34, 13, '#5B3310') + E(q[0], q[1] + 8, 33, 12, '#FFF6E2') + E(q[0], q[1], 34, 14, 'url(#lxPp)', ' stroke="#5A3812" stroke-width="2"') + [[-18, 0], [-6, -6], [8, 3], [18, -3], [-5, 5]].map(function (h) { return E(q[0] + h[0], q[1] + h[1], 2.5, 1.6, '#5A3812'); }).join(''); }).join('');
    return svg(s + L(N, 0, 70, 24) + L(N, 1, 60, 151) + L(N, 2, 60, 310) + L(N, 3, 70, 262, 42, 208) + L(N, 4, 276, 160, 190, 192), 410, 'Ácido graso saturado recto, cis doblado y trans recto, con un alimento de cada uno');
  };

  // 1 tejido adiposo · 2 adipocito · 3 gota de grasa · 4 núcleo · 5 triglicérido · 6 enlace éster
  LAM.adipocito = function (N) {
    var s = fondo(430, '#4A3410', '#140F1C'), i, y;
    var tj = ''; [[40, 40, 34], [100, 34, 32], [158, 44, 30], [30, 100, 32], [84, 92, 34], [142, 100, 33], [56, 152, 30], [112, 152, 32], [166, 150, 28]].forEach(function (c, k) { tj += C(c[0], c[1], c[2], 'url(#lxOr)', ' stroke="#8A5400" stroke-width="2.5"') + E(c[0] - c[2] * .35, c[1] - c[2] * .4, c[2] * .32, c[2] * .16, '#fff', ' fill-opacity=".6" transform="rotate(-35 ' + (c[0] - c[2] * .35) + ' ' + (c[1] - c[2] * .4) + ')"') + E(c[0] + c[2] * .84 * Math.cos(k), c[1] + c[2] * .84 * Math.sin(k), 7, 3.6, 'url(#lxMo)', ' transform="rotate(' + (k * 57.3 + 90) + ' ' + (c[0] + c[2] * .84 * Math.cos(k)).toFixed(1) + ' ' + (c[1] + c[2] * .84 * Math.sin(k)).toFixed(1) + ')"'); });
    tj += D('M-6 70C40 76 60 60 90 64S150 70 200 76M124 -4C122 40 116 60 118 90S134 150 140 200', 0, '#7A0C1C', 7) + D('M-6 70C40 76 60 60 90 64S150 70 200 76M124 -4C122 40 116 60 118 90S134 150 140 200', 0, '#F0505F', 4);
    s += G('translate(8 34)', lupa(92, 92, 84, tj, 'adZ', '#5A3A0A'));
    s += D('M134 94L262 60M138 146L250 232', 0, '#fff', 1.5, ' stroke-opacity=".6"');
    // adipocito grande: la gota empuja el núcleo a un lado
    s += E(326, 246, 80, 8, '#000', ' fill-opacity=".35"') + C(326, 148, 96, '#8A5400') + C(326, 148, 93, '#F2C98A') + C(320, 144, 82, 'url(#lxOr)', ' stroke="#C98A10" stroke-width="2"') + E(286, 98, 30, 14, '#fff', ' fill-opacity=".55" transform="rotate(-38 286 98)"') + E(352, 200, 28, 9, '#8A5400', ' fill-opacity=".25" transform="rotate(-35 352 200)"');
    s += G('translate(404 176) rotate(108)', E(0, 0, 25, 11, '#2B0F55') + E(0, 0, 23.5, 9.5, 'url(#lxMo)') + E(5, 1, 5, 3.6, 'url(#lxRo)')) + G('translate(366 230) rotate(-28)', E(0, 0, 11, 5, 'url(#lxCg)', ' stroke="#5A1C03" stroke-width="1"') + D('M-6 -2V2M-1 -3V3M4 -2V2', 0, '#5A1C03', 1.2)) + G('translate(410 112) rotate(62)', E(0, 0, 9, 4.5, 'url(#lxCg)', ' stroke="#5A1C03" stroke-width="1"'));
    // triglicérido: glicerol y tres colas
    s += D('M318 226C300 260 220 250 180 282', 0, '#FFE2A0', 2.5, ' stroke-dasharray="4 7"');
    s += D('M66 306V390', 0, '#0A1B30', 9) + [306, 348, 390].map(function (yy, k) { return D('M66 ' + yy + 'H92L108 ' + (yy + 2), 0, '#8E1022', 5) + esfera(66, yy, 11, 'Az') + esfera(48, yy - (k - 1) * -4, 5, 'Ap') + esfera(90, yy, 8.5, 'Sa') + D('M109 ' + yy + 'v-13M114 ' + yy + 'v-13', 0, '#8E1022', 2.5) + esfera(111, yy - 15, 7, 'Sa') + cola(zig(111, yy, 20, 15.5, 6), 7.5); }).join('');
    s += T(66, 420, 'glicerol', 14, '#8FDBFF') + T(190, 420, '3 ácidos grasos', 14, '#FFD86B');
    return svg(s + L(N, 0, 82, 20, 88, 62) + L(N, 1, 380, 22, 356, 60) + L(N, 2, 262, 188, 300, 150) + L(N, 3, 398, 262, 402, 184) + L(N, 4, 352, 414, 330, 384) + L(N, 5, 120, 262, 91, 305), 430, 'Tejido adiposo, adipocito con su gota de grasa y la molécula de triglicérido');
  };

  // 1 cera de abeja · 2 lanolina · 3 cerumen · 4 cutina · 5 suberina · 6 espermaceti
  LAM.ceras = function (N) {
    var col = [LI, AZ, RO, NA, '#B98CFF', '#7BE03A'], fo = ['#4A3608', '#12385A', '#4E1A34', '#1C4016', '#38234F', '#0F3E46'], s = '<defs>' + fo.map(function (f, k) { return grad('ceF' + k, f, '#120F20'); }).join('') + '</defs>', i, j, x, y;
    for (i = 0; i < 6; i++) s += tarjeta(2 + (i % 3) * 147, 2 + (i > 2 ? 176 : 0), 142, 170, col[i], 'ceF' + i);
    // panal y abeja
    for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) { x = 24 + i * 26 + (j % 2) * 13; y = 34 + j * 23; if (x < 130) s += D('M' + x + ' ' + (y - 14) + 'l12 7v14l-12 7l-12 -7v-14Z', (i + j) % 3 ? 'url(#lxMi)' : '#7A4300', '#FFE9A8', 2.5); }
    s += D('M70 128C66 112 72 104 70 116', 0, '#FFC21A', 5) + G('translate(94 62) rotate(-18)', E(0, 14, 17, 4, '#000', ' fill-opacity=".3"') + E(-4, -13, 8, 14, '#E8F6FF', ' fill-opacity=".85" stroke="#8FB6D6" stroke-width="1" transform="rotate(-28 -4 -13)"') + E(8, -13, 7, 13, '#E8F6FF', ' fill-opacity=".85" stroke="#8FB6D6" stroke-width="1" transform="rotate(18 8 -13)"') + E(0, 0, 19, 12, 'url(#lxOr)', ' stroke="#4A2A00" stroke-width="1.5"') + D('M-7 -11V11M1 -12V12M9 -10V10', 0, '#2B1800', 4.5) + C(19, -1, 8, '#2B1800') + C(22, -3, 2.2, '#fff') + D('M22 -8L28 -15M18 -9L20 -17M-19 0L-25 1', 0, '#2B1800', 2));
    // oveja
    s += G('translate(220 74)', E(0, 52, 46, 5, '#000', ' fill-opacity=".35"') + D('M-22 24V50M-8 28V52M12 28V52M24 24V50', 0, '#2E2A3C', 7) + [[-30, 0, 16], [-20, -18, 17], [0, -25, 18], [20, -17, 16], [28, 2, 16], [18, 18, 16], [-2, 22, 17], [-22, 17, 16], [0, 0, 24]].map(function (c) { return C(c[0], c[1], c[2], 'url(#lxPi)', ' stroke="#C9B48E" stroke-width="1"'); }).join('') + [[-14, -8], [6, -12], [-4, 8], [14, 6]].map(function (c) { return D('M' + c[0] + ' ' + c[1] + 'q5 -7 10 0q-3 5 -7 2', 0, '#C9B48E', 2); }).join('') + E(40, -10, 14, 17, '#4A4258', ' transform="rotate(-14 40 -10)"') + E(28, -20, 9, 4.5, '#4A4258', ' transform="rotate(26 28 -20)"') + E(36, -26, 11, 7, 'url(#lxPi)') + C(44, -13, 3.2, '#fff') + C(45, -13, 1.7, '#111') + D('M42 1q5 3 8 -1', 0, '#C9BEDC', 1.5));
    // oído
    s += G('translate(362 80) scale(1.28)', D('M-26 -30C-20 -52 24 -54 32 -22C38 4 14 14 12 34C10 54 -14 56 -18 38', 'url(#lxCg)', '#8E4A2A', 2.5) + D('M-14 -24C-8 -40 18 -40 20 -18C22 0 2 4 2 18C2 28 -6 32 -10 26', 0, '#8E3A1E', 5, ' stroke-opacity=".65"') + D('M-22 -28C-16 -46 18 -48 27 -24', 0, '#FFE3D2', 3.5, ' stroke-opacity=".7"') + E(-4, 0, 9, 11, '#3A0E08') + [[-6, 4, 5], [1, 6, 4.5], [-3, -3, 3.5], [-10, 0, 3]].map(function (c) { return esfera(c[0], c[1], c[2], 'Mi'); }).join(''));
    // hoja con gotas de agua
    s += G('translate(16 278)', hoja(0, 0, 112, 42, -14, 'lxHj', 'lxHk')) + [[52, 250, 9], [78, 262, 7], [90, 238, 6], [62, 276, 6]].map(function (c) { return C(c[0], c[1], c[2], 'url(#lxAp)', ' stroke="#2A7AA8" stroke-width=".8" fill-opacity=".92"') + C(c[0] - c[2] * .3, c[1] - c[2] * .35, c[2] * .25, '#fff'); }).join('');
    // corcho
    s += E(220, 304, 44, 6, '#000', ' fill-opacity=".35"') + D('M190 214C186 246 188 276 178 302H238C230 276 232 246 230 214Z', 'url(#lxTr)', '#3A200C', 2) + D('M198 216C194 246 198 274 192 300M210 214C208 250 212 274 210 302M221 215C219 244 222 276 226 300', 0, '#3A200C', 2.5, ' stroke-opacity=".7"') + E(210, 214, 20, 7, '#E3BE86', ' stroke="#3A200C" stroke-width="2"') + E(210, 214, 12, 4, 'none', ' stroke="#9A6C34" stroke-width="1.5"') + G('translate(254 278) rotate(14)', D('M-12 -20H12L15 20H-15Z', 'url(#lxPp)', '#6B4316', 1.5) + E(0, -20, 12, 4, '#EFCB92', ' stroke="#6B4316" stroke-width="1.5"') + [[-6, -6], [4, 0], [-3, 9], [8, 12], [6, -11]].map(function (c) { return E(c[0], c[1], 2, 1.3, '#6B4316'); }).join(''));
    // cachalote
    s += D('M302 300C318 294 330 304 346 298S378 292 394 300S420 302 432 296V312H300Z', '#1C7C96', 0, 0, ' fill-opacity=".55"') + G('translate(364 258)', D('M-56 -4C-58 -30 -34 -38 -6 -34C22 -30 34 -12 50 -10C56 -20 62 -24 68 -22C66 -14 62 -8 60 -4C64 4 68 10 66 14C58 14 52 6 48 0C32 12 4 24 -20 22L-52 20C-58 18 -55 8 -56 -4Z', 'url(#lxVa)', '#1E4A66', 2.2) + D('M-54 12C-40 12 -26 14 -14 22L-50 21Z', '#E6F4FF') + D('M-54 11C-40 11 -28 12 -16 18', 0, '#1E4A66', 1.8) + E(-34, -14, 17, 12, '#FFF6C2', ' stroke="#E0B42E" stroke-width="2" stroke-dasharray="4 3"') + C(-12, 6, 2.8, '#0C1E2C') + D('M0 14C4 24 14 26 18 20C14 16 8 12 0 14Z', '#2D6A8C', '#1E4A66', 1.5) + D('M-46 -30C-34 -36 -12 -33 2 -28', 0, '#fff', 3.5, ' stroke-opacity=".6"') + D('M-46 -38C-52 -48 -60 -46 -62 -40M-46 -38C-46 -50 -38 -50 -34 -44', 0, '#BFE9FF', 3));
    var o = [[73, 152], [220, 152], [367, 152], [73, 328], [220, 328], [367, 328]];
    return svg(s + o.map(function (p, k) { return L(N, k, p[0], p[1]); }).join(''), 350, 'Seis ceras: panal, lana, oído, hoja, corcho y cachalote');
  };

  // 1 cabeza polar · 2 colas apolares · 3 colesterol · 4 proteína · 5 glucocálix · 6 fosfolípido
  LAM.membrana = function (N) {
    var s = '<defs>' + grad('meA', '#17466E', '#0B1630') + '</defs>' + R(0, 0, 440, 440, 14, 'url(#meA)'), i, j, x;
    for (i = 0; i < 26; i++) s += C((i * 97) % 440, i % 2 ? (i * 31) % 70 : 246 + (i * 17) % 40, 1.5 + i % 3, '#9BDCFF', ' fill-opacity=".3"');
    // superficie de cabezas (atrás hacia adelante)
    for (j = 4; j >= 1; j--) for (i = 0; i < 25; i++) { x = 4 + i * 18 + (j % 2) * 9 + j * 3; s += esfera(x, 118 - j * 9, 8.5 - j * .6, j > 2 ? 'Ao' : 'Az'); }
    // capa de atrás oscura entre las colas
    s += R(0, 122, 440, 96, 0, '#3A2608', ' fill-opacity=".75"');
    for (i = 0; i < 24; i++) { x = 10 + i * 18.3; s += fosfo(x, 120, 9, 38, 1, i % 3 === 1) + fosfo(x, 222, 9, 38, -1, i % 4 === 2); }
    // colesterol metido entre las colas
    [[66, 146, 1], [212, 146, 1], [394, 194, -1]].forEach(function (c) { s += G('translate(' + c[0] + ' ' + c[1] + ') scale(1 ' + c[2] + ')', D('M0 -13V22L5 30L0 38', 0, '#1D5A10', 8) + D('M0 -13V22L5 30L0 38', 0, '#8FE04A', 4.5) + [-8, 2, 12].map(function (yy) { return D('M-7 ' + (yy - 3) + 'L0 ' + (yy - 7) + 'L7 ' + (yy - 3) + 'V' + (yy + 4) + 'L0 ' + (yy + 8) + 'L-7 ' + (yy + 4) + 'Z', 'url(#lxVe)', '#1D5A10', 1.2); }).join('') + esfera(0, -17, 4.5, 'Sa')); });
    // proteína canal y proteína periférica
    s += E(133, 172, 21, 68, '#33156F') + E(121, 170, 17, 66, 'url(#lxMo)') + E(146, 170, 17, 66, 'url(#lxMo)') + D('M133 108V232', 0, '#1B0A40', 6) + E(115, 128, 5, 18, '#fff', ' fill-opacity=".35"') + D('M133 82V98M133 244V262', 0, '#fff', 3, ' stroke-dasharray="3 6"') + E(318, 236, 30, 15, 'url(#lxRo)', ' stroke="#8E1F52" stroke-width="1.5"') + E(308, 230, 10, 4, '#fff', ' fill-opacity=".45"') + E(296, 170, 20, 62, 'url(#lxVe)', ' stroke="#1D5A10" stroke-width="1.5"') + E(288, 136, 6, 18, '#fff', ' fill-opacity=".4"');
    // glucocálix
    function azu(x, y, g) { return G('translate(' + x + ' ' + y + ') rotate(' + g + ')', D('M0 0V-22M0 -22L-12 -38M0 -22L12 -38', 0, '#DDD3F7', 2) + HX3(0, -8, 5.5, AZ) + HX3(0, -21, 5.5, AZ) + HX3(-12, -37, 5.5, RO) + HX3(12, -37, 5.5, LI) + HX3(-17, -48, 5, AZ) + HX3(17, -48, 5, RO)); }
    s += azu(286, 112, -14) + azu(306, 112, 12) + azu(372, 92, 0);
    // fosfolípido ampliado
    s += D('M174 226L150 288M192 226L300 288', 0, '#fff', 1.5, ' stroke-opacity=".55"') + R(40, 286, 360, 146, 18, '#0C1024', ' stroke="#fff" stroke-opacity=".5" stroke-width="2"');
    var a = zig(178, 336, 13, 15, 6), b = zig(178, 388, 7, 15, 6).concat(zig(281, 386, 6, 14, 6, 0, 13));
    s += D('M92 362L118 362L146 362M146 362L172 338M146 362L172 388', 0, '#24324F', 7) + cola(a, 7.5) + cola(b, 7.5) + esfera(80, 362, 19, 'Az') + T(80, 367, 'N⁺', 14, '#06243A') + esfera(114, 362, 15, 'Na') + T(114, 367, 'P', 15, '#3A1E00') + esfera(146, 362, 12, 'Ca') + esfera(162, 346, 6.5, 'Sa') + esfera(162, 380, 6.5, 'Sa');
    s += T(92, 420, 'ama el agua', 13.5, '#8FDBFF') + T(232, 420, 'rechazan el agua', 13.5, '#FFD86B') + T(388, 272, 'dentro', 13, '#9BB4DC') + T(30, 66, 'fuera', 13, '#9BB4DC');
    return recorta(svg(s + L(N, 0, 66, 24, 82, 100) + L(N, 1, 60, 262, 28, 184) + L(N, 2, 212, 50, 212, 138) + L(N, 3, 158, 80, 144, 126) + L(N, 4, 378, 24, 312, 74) + L(N, 5, 236, 302, 202, 336), 440, 'Bicapa lipídica con proteínas, colesterol y glucocálix, y un fosfolípido ampliado'));
  };

  // 1 soma · 2 axón · 3 vaina de mielina · 4 nodo de Ranvier · 5 capas de membrana
  LAM.mielina = function (N) {
    var s = fondo(400, '#2A1B55', '#0C0A1E'), i, a;
    var ax = 'M104 118C160 124 190 96 240 108S330 152 372 132';
    // dendritas y soma
    var den = 'M78 96C64 70 50 60 26 52M66 74C62 56 66 44 58 28M96 88C100 62 114 54 118 30M108 60C118 54 128 54 138 46M62 118C44 120 32 112 12 116M36 116C28 126 22 130 12 138M70 140C58 156 56 172 40 184M60 158C64 172 72 178 72 190M100 146C108 164 104 178 116 192';
    s += D(den, 0, '#33156F', 13) + D(den, 0, '#A77BF0', 8.5) + D(den, 0, '#E3CBFF', 2.5, ' stroke-opacity=".55"');
    s += D('M104 118C160 124 190 96 240 108S330 152 372 132L398 112M372 132L402 134M372 132L396 156', 0, '#33156F', 12) + D('M104 118C160 124 190 96 240 108S330 152 372 132L398 112M372 132L402 134M372 132L396 156', 0, '#B48CF5', 7.5);
    s += D('M84 84C112 82 126 100 122 120C118 146 98 154 80 150C58 146 52 128 56 110C60 94 70 86 84 84Z', 'url(#lxMo)', '#33156F', 2) + esfera(86, 118, 17, 'Uv') + C(86, 118, 17, 'none', ' stroke="#E3CBFF" stroke-width="2" stroke-dasharray="6 3"') + esfera(89, 121, 5.5, 'Ro') + E(72, 98, 10, 5, '#fff', ' fill-opacity=".35" transform="rotate(-35 72 98)"');
    s += [[402, 108], [408, 134], [401, 160]].map(function (p) { return esfera(p[0], p[1], 9, 'Mo') + C(p[0] + 3, p[1], 1.5, '#FFE08A') + C(p[0] - 1, p[1] + 4, 1.5, '#FFE08A'); }).join('');
    // vainas
    [[160, 114.5, -8], [212, 104, -2], [264, 114, 20], [314, 134, 16]].forEach(function (p) { s += G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')', R(-22, -16, 44, 32, 15, '#8A5400') + R(-21, -15, 42, 30, 14, 'url(#lxAl)') + D('M-16 -7H16M-17 0H17M-16 7H16', 0, '#C99A3A', 1.4, ' stroke-opacity=".7"') + D('M-13 -10H10', 0, '#fff', 3.5, ' stroke-opacity=".85"') + E(8, 17, 7, 4, 'url(#lxRo)')); });
    // impulso que salta
    s += '<path class="fluye" d="M186 84Q212 62 238 84T290 98T342 112" fill="none" stroke="' + LI + '" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="7 8"/>' + punta(345, 114, 38, LI) + T(286, 74, 'impulso rápido', 13.5, LI);
    // corte ampliado: capas enrolladas
    s += D('M204 118L128 214M224 118L300 214', 0, '#fff', 1.5, ' stroke-opacity=".55"');
    var z = R(100, 180, 240, 220, 0, '#1B1238'), pa = '', q;
    for (i = 0; i <= 216; i++) { a = i * Math.PI / 24; q = 31 + i * .232; pa += (i ? 'L' : 'M') + (214 + q * Math.cos(a)).toFixed(1) + ' ' + (292 + q * Math.sin(a)).toFixed(1); }
    z += D(pa, 0, '#7A4A00', 10.5) + D(pa, 0, '#FFC94A', 8) + '<path d="' + pa + '" fill="none" stroke="#1CB0F6" stroke-width="2.4" stroke-dasharray="0 4" stroke-linecap="round"/>' + C(214, 292, 27, '#33156F') + C(214, 292, 25, 'url(#lxMo)') + [[206, 284], [220, 286], [212, 300], [224, 300], [202, 298]].map(function (p) { return C(p[0], p[1], 2.6, '#FFE08A'); }).join('') + E(274, 236, 20, 11, 'url(#lxRo)', ' transform="rotate(42 274 236)" stroke="#8E1F52" stroke-width="1.5"');
    s += lupa(214, 292, 98, z, 'miZ', '#1B1238') + T(66, 382, 'corte del axón', 13.5, GR);
    return svg(s + L(N, 0, 60, 220, 76, 140) + L(N, 1, 350, 200, 343, 143) + L(N, 2, 222, 24, 212, 92) + L(N, 3, 134, 60, 187, 106) + L(N, 4, 352, 300, 278, 300), 400, 'Neurona con vaina de mielina y corte del axón con sus capas de membrana');
  };

  // 1 colesterol · 2 hormonas sexuales · 3 cortisol · 4 sales biliares · 5 vitamina D · 6 ecdisona
  LAM.esteroides = function (N) {
    var s = '<defs>' + grad('esF', '#2B2560', '#0D0B20') + '</defs>' + R(0, 0, 440, 440, 14, 'url(#esF)'), i;
    [[84, 78], [356, 78], [74, 256], [366, 256], [220, 378]].forEach(function (p, k) { var c = CO[k + 1], dx = p[0] - 220, dy = p[1] - 200, m = Math.sqrt(dx * dx + dy * dy); s += flecha('M' + (220 + dx / m * 74).toFixed(0) + ' ' + (200 + dy / m * 62).toFixed(0) + 'L' + (p[0] - dx / m * 66).toFixed(0) + ' ' + (p[1] - dy / m * 62).toFixed(0), c) + C(p[0], p[1], 60, '#14102A', ' stroke="' + c + '" stroke-width="3"') + E(p[0] - 16, p[1] - 36, 26, 10, '#fff', ' fill-opacity=".05"'); });
    s += E(222, 196, 74, 44, '#C6E000', ' fill-opacity=".08"') + anillos(214, 200, .94, '#5B4A00', '#FFD84F');
    // hormonas sexuales
    s += C(62, 62, 14, 'none', ' stroke="#FF8FC0" stroke-width="6"') + D('M62 77V100M52 90H72', 0, '#FF8FC0', 6) + C(98, 80, 14, 'none', ' stroke="#5CC8FF" stroke-width="6"') + D('M108 69L122 54M110 53H123V66', 0, '#5CC8FF', 6);
    // cortisol: glándula sobre el riñón
    s += D('M352 62C386 48 402 78 390 106C382 124 360 124 356 108C354 96 362 92 358 82C354 74 344 70 352 62Z', 'url(#lxHg)', '#4F120B', 2) + D('M330 62C338 34 372 26 388 50C376 52 366 52 356 62C348 68 336 70 330 62Z', 'url(#lxPn)', '#8A5410', 2) + D('M342 56C350 44 364 42 374 46', 0, '#fff', 3, ' stroke-opacity=".6"') + D('M328 102L320 92H330L324 78', 0, '#FFD84F', 4);
    // sales biliares: vesícula y gotas
    s += higado(74, 242, .72) + [[58, 286, 6], [72, 294, 7], [88, 286, 6], [100, 278, 4.5]].map(function (p) { return esfera(p[0], p[1], p[2], 'Vb'); }).join('');
    // vitamina D: sol y hueso
    for (i = 0; i < 10; i++) s += D('M' + (350 + 22 * Math.cos(i * .628)).toFixed(1) + ' ' + (236 + 22 * Math.sin(i * .628)).toFixed(1) + 'L' + (350 + 30 * Math.cos(i * .628)).toFixed(1) + ' ' + (236 + 30 * Math.sin(i * .628)).toFixed(1), 0, '#FFC21A', 4);
    s += esfera(350, 236, 18, 'Or') + G('translate(380 278) rotate(-32)', D('M-22 -5C-34 -16 -40 2 -30 3C-40 8 -30 20 -22 8H22C30 20 40 8 30 3C40 2 34 -16 22 -5Z', 'url(#lxPi)', '#A98C5E', 1.8) + D('M-18 -1H16', 0, '#fff', 3, ' stroke-opacity=".7"'));
    // ecdisona: mariposa saliendo de la muda
    s += G('translate(220 374)', D('M-4 -4C-20 -34 -48 -34 -44 -10C-42 4 -20 8 -4 4ZM-4 6C-24 10 -34 26 -22 32C-12 36 -4 20 -2 10Z', 'url(#lxCg)', '#5A1C03', 2) + D('M4 -4C20 -34 48 -34 44 -10C42 4 20 8 4 4ZM4 6C24 10 34 26 22 32C12 36 4 20 2 10Z', 'url(#lxCg)', '#5A1C03', 2) + [[-31, -15], [31, -15], [-20, 22], [20, 22]].map(function (p) { return C(p[0], p[1], 5, '#FFE9A8', ' stroke="#5A1C03" stroke-width="1.5"'); }).join('') + E(0, 4, 4, 19, '#2B1208') + D('M-1 -14C-4 -24 -10 -28 -14 -28M1 -14C4 -24 10 -28 14 -28', 0, '#2B1208', 2) + D('M-1 -14C-4 -24 -10 -28 -14 -28M1 -14C4 -24 10 -28 14 -28', 0, '#FFC29E', 1));
    return svg(s + L(N, 0, 220, 130, 226, 190) + L(N, 1, 84, 142) + L(N, 2, 356, 142) + L(N, 3, 74, 320) + L(N, 4, 366, 320) + L(N, 5, 220, 424), 440, 'El colesterol da origen a hormonas, sales biliares, vitamina D y ecdisona');
  };

  // 1 vitamina A · 2 vitamina D · 3 vitamina E · 4 vitamina K
  LAM.vitaminas = function (N) {
    var fo = ['#5A2C08', '#5A4A08', '#1C4A1E', '#5A1424'], s = '<defs>' + fo.map(function (f, k) { return grad('viF' + k, f, '#130F20'); }).join('') + '</defs>', i;
    for (i = 0; i < 4; i++) s += tarjeta(2 + (i % 2) * 220, 2 + (i > 1 ? 172 : 0), 216, 166, CO[i], 'viF' + i);
    // A: zanahoria y ojo
    s += G('translate(66 78) rotate(28)', D('M-4 -34C-16 -52 -10 -60 -4 -44C-6 -66 6 -66 4 -44C10 -60 18 -52 6 -34Z', 'url(#lxHj)', '#175408', 1.5) + D('M-17 -30C-12 -42 14 -42 18 -30C18 -4 6 28 0 48C-6 28 -18 -4 -17 -30Z', 'url(#lxNa)', '#8A4200', 2) + D('M-14 -18H-2M4 -6H14M-10 4H0M0 18H6M-12 -28H-6', 0, '#8A4200', 2) + D('M-9 -30C-10 -10 -5 8 -2 22', 0, '#fff', 3.5, ' stroke-opacity=".45"'));
    s += D('M112 74C130 46 178 46 198 74C178 100 130 100 112 74Z', '#fff', '#3A2110', 3) + C(155, 73, 21, 'url(#lxAz)', ' stroke="#07466E" stroke-width="2"') + C(155, 73, 9.5, '#0B0E22') + C(149, 66, 5, '#fff') + D('M120 52L114 44M136 44L132 34M155 41V30M174 44L178 34M190 52L196 44', 0, '#3A2110', 3) + D('M120 52L114 44M136 44L132 34M155 41V30M174 44L178 34M190 52L196 44', 0, '#E9C9A8', 1.5);
    // D: sol y hueso
    for (i = 0; i < 12; i++) s += D('M' + (276 + 31 * Math.cos(i * .5236)).toFixed(1) + ' ' + (68 + 31 * Math.sin(i * .5236)).toFixed(1) + 'L' + (276 + (i % 2 ? 40 : 45) * Math.cos(i * .5236)).toFixed(1) + ' ' + (68 + (i % 2 ? 40 : 45) * Math.sin(i * .5236)).toFixed(1), 0, '#FFC21A', 5);
    s += esfera(276, 68, 26, 'Or') + G('translate(374 74) rotate(-38) scale(1.5)', D('M-22 -5C-34 -16 -40 2 -30 3C-40 8 -30 20 -22 8H22C30 20 40 8 30 3C40 2 34 -16 22 -5Z', 'url(#lxPi)', '#A98C5E', 1.5) + D('M-18 -2H16', 0, '#fff', 2.5, ' stroke-opacity=".8"')) + T(394, 122, 'Ca', 15, '#fff') + [[412, 112, 5], [420, 124, 4], [408, 126, 3]].map(function (p) { return esfera(p[0], p[1], p[2], 'Ap'); }).join('');
    // E: palta y membrana con escudo
    s += G('translate(62 246)', E(2, 48, 34, 5, '#000', ' fill-opacity=".35"') + D('M0 -52C16 -52 18 -28 28 -10C42 16 26 46 0 46C-26 46 -42 16 -28 -10C-18 -28 -16 -52 0 -52Z', '#1F4A12', '#0F2C08', 2) + D('M0 -44C11 -44 13 -24 22 -8C33 14 20 39 0 39C-20 39 -33 14 -22 -8C-13 -24 -11 -44 0 -44Z', 'url(#lxCv)') + esfera(0, 14, 17, 'Tr') + E(-6, 7, 5, 3, '#fff', ' fill-opacity=".45"'));
    s += D('M158 194L194 206C194 240 184 264 158 280C132 264 122 240 122 206Z', '#2A7A14', '#D5F7A8', 3) + D('M158 201L187 211C186 238 178 258 158 271Z', '#58B02E') + [[142, 226], [158, 226], [174, 226]].map(function (p) { return fosfo(p[0], p[1], 6, 12, 1) + fosfo(p[0], p[1] + 32, 6, 12, -1); }).join('') + D('M112 196L122 206M110 210H118M204 196L194 206M206 210H198', 0, '#FF5A3C', 3);
    // K: espinaca y herida que coagula
    s += G('translate(250 296) rotate(-62)', hoja(0, 0, 84, 34, 0, 'lxHj', 'lxHk')) + G('translate(260 298) rotate(-34)', hoja(0, 0, 66, 25, 0, 'lxHj', 'lxHk'));
    s += D('M334 214C360 206 398 206 428 214V272C398 280 360 280 334 272Z', 'url(#lxVn)', '#F2808C', 2.5) + globulo(352, 236, .85, 10) + globulo(408, 234, .8, -20) + globulo(414, 256, .8, 30) + globulo(350, 258, .75, 0) + D('M364 206L372 218L380 208L388 220L396 206', '#130F20', '#F2808C', 2) + D('M362 214C372 232 392 232 400 214M364 224C374 240 390 238 398 226M372 214L388 236M388 212L372 236', 0, '#FFE9A8', 2.5) + globulo(380, 230, .8, 15) + [[368, 222], [392, 224], [380, 240]].map(function (p) { return D('M' + (p[0] - 5) + ' ' + p[1] + 'l3 -4l3 2l4 -2l0 5l2 3l-5 1l-3 3l-2 -4Z', '#FFD36B', '#A8641A', 1); }).join('');
    return svg(s + L(N, 0, 110, 148) + L(N, 1, 330, 148) + L(N, 2, 110, 318) + L(N, 3, 330, 318), 342, 'Vitaminas A, D, E y K con su fuente y su función');
  };

  // 1 arteria sana · 2 LDL · 3 HDL · 4 placa · 5 coágulo
  LAM.arteria = function (N) {
    var s = fondo(420, '#3A1430', '#100A1C'), i;
    function vaso2(y, id, placa) {
      var o = R(0, y, 440, 142, 0, '#6E1626') + R(0, y + 4, 440, 134, 0, '#B7404F') + R(0, y + 13, 440, 116, 0, '#E58A8F') + R(0, y + 21, 440, 100, 0, 'url(#lxVn)'), k;
      for (k = 0; k < 24; k++) o += D('M' + (k * 19) + ' ' + (y + 6) + 'l10 5M' + (k * 19) + ' ' + (y + 136) + 'l10 -5', 0, '#7A1C2A', 2) + E(9 + k * 19, y + 19, 8, 2.5, '#FFC9CE') + E(9 + k * 19, y + 123, 8, 2.5, '#FFC9CE');
      if (placa) {
        o += D('M96 ' + (y + 22) + 'C140 ' + (y + 26) + ' 160 ' + (y + 66) + ' 214 ' + (y + 66) + 'S300 ' + (y + 28) + ' 344 ' + (y + 22) + 'Z', '#8A5400', '#8A5400', 3) + D('M100 ' + (y + 20) + 'C142 ' + (y + 24) + ' 162 ' + (y + 62) + ' 214 ' + (y + 62) + 'S298 ' + (y + 26) + ' 340 ' + (y + 20) + 'Z', '#FFD36B') + D('M112 ' + (y + 122) + 'C150 ' + (y + 118) + ' 168 ' + (y + 94) + ' 214 ' + (y + 94) + 'S286 ' + (y + 118) + ' 326 ' + (y + 122) + 'Z', '#FFD36B', '#8A5400', 3);
        [[150, 34, 8], [172, 40, 9], [194, 48, 9], [216, 50, 9], [238, 46, 9], [260, 38, 8], [184, 30, 7], [208, 34, 8], [232, 30, 7], [170, 112, 7], [192, 106, 8], [214, 104, 8], [236, 106, 8], [256, 112, 7]].forEach(function (p) { o += esfera(p[0], y + p[1], p[2], 'Or'); });
        o += D('M104 ' + (y + 21) + 'C146 ' + (y + 25) + ' 164 ' + (y + 65) + ' 214 ' + (y + 65) + 'S296 ' + (y + 27) + ' 338 ' + (y + 21), 0, '#FFC9CE', 3);
      }
      return o;
    }
    function lipo(x, y, r, g, c) { var o = '', k; o += esfera(x, y, r, g); for (k = 0; k < 14; k++) o += esfera(x + r * Math.cos(k * .4488), y + r * Math.sin(k * .4488), r * .21, 'Az'); return o + D('M' + (x - r * .9) + ' ' + (y - r * .5) + 'C' + (x - r * .2) + ' ' + (y - r * 1.3) + ' ' + (x + r * .3) + ' ' + (y - r * .1) + ' ' + (x + r) + ' ' + (y - r * .3), 0, c, r * .22); }
    s += T(220, 24, 'Arteria sana: la sangre pasa libre', 15, '#8EF0B0') + G('translate(0 34)', vaso2(0, 'a'));
    [[36, 78, 10], [84, 116, 60], [130, 74, -20], [250, 126, 25], [286, 72, 0], [334, 118, 40], [408, 84, -30], [414, 132, 10], [30, 130, -15]].forEach(function (p) { s += globulo(p[0], p[1], 1.05, p[2]); });
    s += lipo(190, 104, 19, 'Or', '#D8263C') + lipo(376, 104, 12, 'Ve', '#fff') + flecha('M212 80H262', '#fff') + punta(270, 80, 0, '#fff');
    s += T(220, 214, 'Con aterosclerosis: casi no pasa', 15, '#FF9CA6') + G('translate(0 224)', vaso2(0, 'b', true));
    [[24, 268, 10], [58, 306, 50], [90, 278, -20], [40, 332, 0], [106, 316, 30], [78, 336, 0], [350, 306, 20], [402, 288, -10]].forEach(function (p) { s += globulo(p[0], p[1], 1.05, p[2]); });
    // coágulo que tapa el paso
    s += D('M206 288C220 280 244 284 256 292C262 302 250 318 236 316C220 320 204 314 202 304C200 296 202 290 206 288Z', '#5E0815', '#2A0208', 2) + globulo(216, 298, .8, 10) + globulo(236, 294, .8, -30) + globulo(230, 308, .8, 40) + globulo(248, 303, .7, 0) + D('M204 296C220 286 240 308 256 294M206 308C224 296 236 316 252 308M216 286L240 316M244 288L214 314', 0, '#FFE9A8', 1.8) + lipo(128, 292, 13, 'Or', '#D8263C') + lipo(146, 306, 11, 'Or', '#D8263C');
    s += T(330, 396, 'menos oxígeno: infarto', 14, '#FFC9CE') + T(330, 412, 'o derrame', 14, '#FFC9CE');
    return recorta(svg(s + L(N, 0, 70, 58, 60, 90) + L(N, 1, 190, 166, 190, 116) + L(N, 2, 376, 162, 376, 112) + L(N, 3, 330, 240, 238, 268) + L(N, 4, 120, 396, 224, 306), 420, 'Arteria sana frente a una arteria con placa de grasa y coágulo'));
  };

  // 1 grasa · 2 bilis · 3 lipasa · 4 vellosidad · 5 quilomicrón
  LAM.digegrasa = function (N) {
    var s = '<defs>' + grad('dlF', '#4A1A33', '#160B1E') + grad('dlV', '#FFB9CE', '#C94F78') + '</defs>' + R(0, 0, 440, 440, 14, 'url(#dlF)'), i;
    s += higado(84, 62, 1.15) + pancreas(366, 60, 1.05) + D('M98 92C112 118 128 126 150 134', 0, '#2C5209', 9) + D('M98 92C112 118 128 126 150 134', 0, '#9BD04A', 5.5) + D('M330 74C318 100 310 128 304 146', 0, '#8A5410', 8) + D('M330 74C318 100 310 128 304 146', 0, '#FFD98F', 4.5);
    // gota grande que se parte en gotitas
    s += esfera(62, 196, 38, 'Or') + E(46, 178, 13, 7, '#fff', ' fill-opacity=".7" transform="rotate(-35 46 178)"') + flecha('M108 196H132', '#fff') + punta(140, 196, 0, '#fff');
    [[172, 176, 13], [200, 200, 12], [172, 222, 12], [210, 168, 10], [228, 226, 11]].forEach(function (p) { s += esfera(p[0], p[1], p[2], 'Or'); for (i = 0; i < 8; i++) { var a = i * .785; s += G('translate(' + (p[0] + (p[2] + 3) * Math.cos(a)).toFixed(1) + ' ' + (p[1] + (p[2] + 3) * Math.sin(a)).toFixed(1) + ') rotate(' + (a * 57.3).toFixed(0) + ')', E(0, 0, 3.2, 4.4, 'url(#lxVb)', ' stroke="#2C5209" stroke-width=".7"')); } });
    s += T(62, 252, 'gota grande', 13, '#FFD86B') + T(196, 256, 'gotitas', 13, '#FFD86B');
    // lipasa cortando
    s += flecha('M250 196H270', '#fff') + punta(278, 196, 0, '#fff') + G('translate(316 184) scale(1.25)', D('M-24 -4C-26 -26 -6 -30 -3 -12L0 -3L3 -12C6 -30 28 -24 25 0C22 24 -20 24 -24 -4Z', 'url(#lxMo)', '#33156F', 2) + D('M-16 -10C-14 -18 -10 -19 -7 -16', 0, '#fff', 3, ' stroke-opacity=".7"')) + cola(zig(362, 164, 5, 11, 4), 5) + esfera(354, 164, 5, 'Sa') + cola(zig(368, 188, 5, 11, 4), 5) + esfera(360, 188, 5, 'Sa') + D('M364 214H398', 0, '#0A1B30', 5) + [364, 381, 398].map(function (x) { return esfera(x, 214, 6.5, 'Az'); }).join('') + T(384, 236, 'ác. grasos y', 12.5, '#FFD86B') + T(384, 250, 'glicerol', 12.5, '#FFD86B');
    // vellosidades con su quilífero
    s += R(0, 400, 440, 40, 0, '#8A2B4C');
    [36, 108, 180, 252, 324, 396].forEach(function (x, k) { s += D('M' + (x - 28) + ' 440V322C' + (x - 28) + ' 286 ' + (x + 28) + ' 286 ' + (x + 28) + ' 322V440Z', 'url(#dlV)', '#7E2448', 2.5) + '<path d="M' + (x - 30) + ' 436V322C' + (x - 30) + ' 283 ' + (x + 30) + ' 283 ' + (x + 30) + ' 322V436" fill="none" stroke="#FFD0E0" stroke-width="5" stroke-dasharray="1.3 2.6"/>' + D('M' + x + ' 440V326', 0, '#2E7A3A', 17) + D('M' + x + ' 440V326', 0, '#BDF0B4', 12.5) + D('M' + (x - 14) + ' 440V326C' + (x - 14) + ' 300 ' + (x + 14) + ' 300 ' + (x + 14) + ' 326V440', 0, '#D8263C', 2.6); });
    [[108, 346, 7], [108, 372, 8], [180, 356, 8], [252, 342, 7], [252, 370, 9], [324, 360, 8], [36, 360, 8], [396, 350, 8]].forEach(function (p) { s += esfera(p[0], p[1], p[2] - 1.5, 'Or') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] - 1) + '" fill="none" stroke="#1CB0F6" stroke-width="2.6" stroke-dasharray="0 3.6" stroke-linecap="round"/>'; });
    s += flecha('M340 256C330 270 326 276 324 284', '#FFD86B') + flecha('M390 258C394 268 396 276 396 284', '#FFD86B');
    return recorta(svg(s + L(N, 0, 60, 146, 60, 180) + L(N, 1, 176, 98, 128, 126) + L(N, 2, 300, 132, 314, 176) + L(N, 3, 76, 282, 108, 308) + L(N, 4, 196, 420, 252, 372), 440, 'La bilis parte la grasa en gotitas, la lipasa la corta y el intestino la absorbe'));
  };
  // ---- Figuras chicas de Lípidos ----
  LAM.lipagua = function () {
    var s = '<defs>' + grad('laA', '#5CC8FF', '#12659A') + grad('laB', '#FFE680', '#E0A21A') + '</defs>', i;
    s += E(150, 226, 78, 8, '#000', ' fill-opacity=".4"') + D('M86 34H214L200 224H100Z', 'rgba(200,230,255,.10)') + D('M94 128H206L200 222H100Z', 'url(#laA)') + D('M90 78H210L206 128H94Z', 'url(#laB)') + E(150, 128, 56, 7, '#F8C93A') + E(150, 78, 60, 8, '#FFF0A8', ' stroke="#C98A10" stroke-width="1.5"') + D('M86 34L100 224H200L214 34', 0, '#DCEBFF', 4) + E(150, 34, 64, 8, 'none', ' stroke="#DCEBFF" stroke-width="3"') + D('M98 48L109 208', 0, '#fff', 5, ' stroke-opacity=".6"');
    [[122, 156, 7], [172, 170, 9], [142, 190, 6], [184, 146, 5], [156, 148, 5]].forEach(function (p) { s += esfera(p[0], p[1], p[2], 'Or'); });
    s += T(312, 84, 'aceite', 18, '#FFD84F') + T(312, 106, 'apolar · flota', 14, '#FFE9A8') + T(312, 168, 'agua', 18, '#5CC8FF') + T(312, 190, 'polar', 14, '#BDEBFF') + D('M218 98H254M212 176H262', 0, '#6A6196', 3);
    return svg(s, 244, 'El aceite flota sobre el agua y no se mezcla');
  };
  LAM.omega = function () {
    var s = '', i;
    s += E(110, 142, 76, 8, '#000', ' fill-opacity=".35"') + D('M32 96C56 58 120 54 154 92L190 66C184 86 184 108 190 128L154 102C120 136 56 134 32 96Z', 'url(#lxVa)', '#1E4A66', 2.5) + D('M36 102C60 128 112 130 148 104C112 116 66 114 36 102Z', '#E8F4FF', 0, 0, ' fill-opacity=".85"') + C(54, 90, 5, '#fff') + C(55, 90, 2.6, '#0C1E2C') + D('M72 78C80 90 80 104 72 116', 0, '#1E4A66', 2.5);
    for (i = 0; i < 12; i++) s += D('M' + (86 + (i % 6) * 11) + ' ' + (84 + (i > 5 ? 13 : 0)) + 'q5 5 0 10', 0, '#1E4A66', 1.6, ' stroke-opacity=".6"');
    // nuez
    s += E(260, 142, 40, 6, '#000', ' fill-opacity=".35"') + C(260, 100, 38, 'url(#lxPp)', ' stroke="#5A3812" stroke-width="2.5"') + D('M260 62C252 80 268 98 260 138M242 74C228 88 246 98 234 118M278 74C292 88 274 98 286 118M248 112C240 120 246 128 242 132M272 112C280 120 274 128 278 132', 0, '#5A3812', 3) + E(246, 80, 10, 5, '#fff', ' fill-opacity=".35" transform="rotate(-35 246 80)"');
    // semillas (chía, linaza)
    s += E(372, 142, 46, 6, '#000', ' fill-opacity=".35"') + D('M328 100H416C414 128 398 140 372 140S330 128 328 100Z', '#E8E2F6', '#8B84B3', 2.5); for (i = 0; i < 46; i++) { var fx = (i * 29) % 78 - 39, fy = (i * 5) % 17 * (1 - Math.abs(fx) / 44); s += E((372 + fx).toFixed(1), (99 - fy).toFixed(1), 4, 2.6, i % 3 ? '#6B5862' : '#B87C36', ' stroke="#2B2028" stroke-width=".6" transform="rotate(' + (i * 40) % 180 + ' ' + (372 + fx).toFixed(1) + ' ' + (99 - fy).toFixed(1) + ')"'); }
    s += T(110, 174, 'pescado', 15) + T(260, 174, 'nueces', 15) + T(372, 174, 'chía, linaza', 15) + T(220, 24, 'Fuentes de omega-3', 16, LI);
    return svg(s, 188, 'Pescado, nueces, chía y linaza: fuentes de omega-3');
  };
  LAM.jabon = function () {
    var s = '<defs>' + grad('jaA', '#12507C', '#0A1C38') + '</defs>' + R(6, 6, 252, 228, 18, 'url(#jaA)'), i, a;
    for (i = 0; i < 18; i++) { a = i * Math.PI / 9; s += G('translate(' + (132 + 84 * Math.cos(a)).toFixed(1) + ' ' + (120 + 84 * Math.sin(a)).toFixed(1) + ') rotate(' + (i * 20 + 90) + ')', D('M0 8q-5 9 0 18t0 18', 0, '#8A5400', 6) + D('M0 8q-5 9 0 18t0 18', 0, '#FFC94A', 3.5) + esfera(0, 0, 10, 'Az')); }
    s += esfera(132, 120, 37, 'Or') + T(132, 125, 'grasa', 15, '#4A2A00') + [[28, 26], [238, 34], [26, 212], [240, 210]].map(function (p) { return esfera(p[0], p[1], 7, 'Sa') + esfera(p[0] - 7, p[1] + 6, 4.5, 'Ap') + esfera(p[0] + 7, p[1] + 6, 4.5, 'Ap'); }).join('');
    s += T(350, 70, 'cabeza polar', 15, '#8FDBFF') + T(350, 90, 'mira al agua', 13.5, GR) + D('M290 68L228 76', 0, AZ, 2.5) + T(350, 146, 'cola apolar', 15, '#FFD86B') + T(350, 166, 'atrapa la grasa', 13.5, GR) + D('M296 142L186 128', 0, '#FFC94A', 2.5);
    return svg(s, 240, 'Micela de jabón: las colas atrapan la grasa y las cabezas miran al agua');
  };
  LAM.glucolipido = function () {
    var s = D('M170 62H232M170 62L130 62M170 158H200', 0, '#0A1B30', 6), k;
    [[56, 1], [156, 5]].forEach(function (f, j) {
      var y = f[0]; s += cola(zig(20, y - 14, 10, 15, 5), 6.5) + cola(zig(20, y + 16, 10, 15, 5), 6.5) + D('M162 ' + (y - 14) + 'L182 ' + y + 'L162 ' + (y + 16) + 'M182 ' + y + 'H216', 0, '#24324F', 6) + esfera(184, y, 13, 'Na');
      for (k = 0; k < f[1]; k++) s += D('M' + (212 + k * 36) + ' ' + y + 'h14', 0, '#fff', 3) + HX3(226 + k * 36, y, 14, [AZ, RO, LI, '#B98CFF', AZ][k]);
      s += T(90, y + 46, 'ceramida', 13.5, '#FFD86B') + T(j ? 300 : 236, y + 46, j ? 'oligosacárido: gangliósido' : '1 osa: cerebrósido', 14, j ? '#D9C4FF' : '#8FDBFF');
    });
    return svg(s, 220, 'Cerebrósido con una osa y gangliósido con varias');
  };
  LAM.terpenos = function () {
    var s = '', i;
    // menta
    s += D('M62 134C60 104 64 74 62 44', 0, '#2A7A14', 5) + [[122, -8, 46], [122, 188, 46], [92, -22, 42], [92, 202, 42], [62, -42, 30], [62, 222, 30]].map(function (h) { return G('translate(62 ' + h[0] + ') rotate(' + h[1] + ')', hoja(0, 0, h[2], h[2] * .42, 0, 'lxHj', 'lxHk')); }).join('') + G('translate(62 50) rotate(-90)', hoja(0, 0, 22, 9, 0, 'lxHj', 'lxHk'));
    // limón
    s += E(168, 128, 38, 6, '#000', ' fill-opacity=".35"') + D('M124 90C130 58 194 50 208 82L216 88L210 96C200 128 140 132 124 90Z', 'url(#lxOr)', '#A8790A', 2.5) + E(150, 74, 14, 6, '#fff', ' fill-opacity=".6" transform="rotate(-25 150 74)"') + [[160, 96], [180, 84], [172, 110], [192, 98], [146, 104]].map(function (p) { return C(p[0], p[1], 1.6, '#A8790A'); }).join('');
    // zanahoria
    s += G('translate(272 88) rotate(24)', D('M-4 -34C-16 -52 -10 -60 -4 -44C-6 -66 6 -66 4 -44C10 -60 18 -52 6 -34Z', 'url(#lxHj)', '#175408', 1.5) + D('M-17 -30C-12 -42 14 -42 18 -30C18 -4 6 28 0 48C-6 28 -18 -4 -17 -30Z', 'url(#lxNa)', '#8A4200', 2) + D('M-14 -18H-2M4 -6H14M-10 4H0M0 18H6', 0, '#8A4200', 2));
    // llanta
    s += C(380, 90, 44, 'url(#lxCa)', ' stroke="#0B0B12" stroke-width="3"') + C(380, 90, 25, '#C9CFDC', ' stroke="#4A4F60" stroke-width="3"') + C(380, 90, 8, '#5B6070'); for (i = 0; i < 5; i++) s += D('M' + (380 + 8 * Math.cos(i * 1.2566)).toFixed(1) + ' ' + (90 + 8 * Math.sin(i * 1.2566)).toFixed(1) + 'L' + (380 + 23 * Math.cos(i * 1.2566)).toFixed(1) + ' ' + (90 + 23 * Math.sin(i * 1.2566)).toFixed(1), 0, '#5B6070', 5); for (i = 0; i < 20; i++) s += D('M' + (380 + 37 * Math.cos(i * .314)).toFixed(1) + ' ' + (90 + 37 * Math.sin(i * .314)).toFixed(1) + 'L' + (380 + 43 * Math.cos(i * .314)).toFixed(1) + ' ' + (90 + 43 * Math.sin(i * .314)).toFixed(1), 0, '#0B0B12', 3);
    s += [[62, 'mentol'], [168, 'limoneno'], [270, 'β-caroteno'], [380, 'caucho']].map(function (t) { return T(t[0], 162, t[1], 15); }).join('');
    return svg(s, 176, 'Menta, limón, zanahoria y llanta de caucho: todos tienen terpenos');
  };
  LAM.aspirina = function () {
    var s = '', k;
    s += cola(zig(20, 60, 8, 14, 5, 5, 40), 6) + T(70, 128, 'ácido', 14, '#FFD86B') + T(70, 145, 'araquidónico', 14, '#FFD86B') + flecha('M150 76H216', '#fff') + punta(224, 76, 0, '#fff');
    s += G('translate(184 76)', C(0, 0, 25, '#fff', ' stroke="#C3CFE4" stroke-width="3"') + E(0, 4, 21, 18, '#E6ECF8') + C(0, -1, 20, '#fff') + D('M-14 -1H14', 0, '#C3CFE4', 3)) + D('M158 46L210 106M210 46L158 106', 0, '#FF4B5E', 6) + T(184, 145, 'aspirina', 15, '#FF9CA6');
    s += [[258, 62], [276, 82], [254, 94]].map(function (p) { return esfera(p[0], p[1], 9, 'Ro'); }).join('') + T(278, 128, 'prosta-', 14, '#FF9CC8') + T(278, 145, 'glandinas', 14, '#FF9CC8') + flecha('M296 76H326', '#fff') + punta(334, 76, 0, '#fff');
    s += G('translate(388 70) rotate(18)', R(-9, -52, 18, 86, 9, '#EAF2FF', ' stroke="#8FA9CF" stroke-width="2.5"') + R(-3.5, -34, 7, 66, 3.5, '#D8263C') + esfera(0, 40, 15, 'Sa') + D('M4 -40H9M4 -28H9M4 -16H9M4 -4H9', 0, '#8FA9CF', 2)) + T(384, 145, 'fiebre, dolor', 14);
    return svg(s, 160, 'La aspirina impide formar prostaglandinas, que causan fiebre y dolor');
  };
  LAM.sudan = function () {
    function t(x, c, tx, g) { return D('M' + (x - 20) + ' 26V144C' + (x - 20) + ' 172 ' + (x + 20) + ' 172 ' + (x + 20) + ' 144V26', 'rgba(210,235,255,.12)', '#DCEBFF', 3) + D('M' + (x - 17) + ' 96H' + (x + 17) + 'V144C' + (x + 17) + ' 167 ' + (x - 17) + ' 167 ' + (x - 17) + ' 144Z', '#8CCBEE', 0, 0, ' fill-opacity=".75"') + D('M' + (x - 17) + ' 62H' + (x + 17) + 'V96H' + (x - 17) + 'Z', c) + E(x, 62, 17, 4, g) + E(x, 26, 20, 5, 'none', ' stroke="#DCEBFF" stroke-width="3"') + D('M' + (x - 12) + ' 38V140', 0, '#fff', 4, ' stroke-opacity=".5"') + T(x, 194, tx, 14); }
    var s = t(66, '#FFD84F', 'aceite', '#FFF0A8') + flecha('M98 90H134', '#fff') + punta(142, 90, 0, '#fff') + T(118, 74, 'Sudán III', 13, '#FF9C7A') + t(178, '#F0502A', 'rojo naranja', '#FF8A5C');
    s += E(340, 170, 66, 7, '#000', ' fill-opacity=".35"') + D('M278 40L392 28L408 158L292 170Z', '#F6F1E4', '#C9BFA4', 2.5) + E(344, 98, 34, 28, '#E9C46A', ' fill-opacity=".75" transform="rotate(-10 344 98)"') + E(336, 90, 18, 12, '#FFF3C4', ' fill-opacity=".8"') + T(344, 194, 'mancha translúcida', 14);
    return svg(s, 206, 'Sudán III tiñe la grasa de rojo naranja; el papel queda con mancha translúcida');
  };
  LAM.cabezacola = function () {
    var s = E(74, 84, 58, 50, '#1CB0F6', ' fill-opacity=".16"') + R(108, 46, 316, 76, 22, '#FFC21A', ' fill-opacity=".10"') + cola(zig(96, 84, 20, 16.5, 9), 8.5) + G('translate(80 84) scale(1.25)', carboxilo(0, 0));
    s += T(66, 156, 'cabeza polar', 15, '#8FDBFF') + T(66, 175, '–COOH', 13.5, GR) + T(270, 156, 'cola apolar', 15, '#FFD86B') + T(270, 175, 'solo C e H', 13.5, GR) + T(66, 24, 'ama el agua', 13.5, '#8FDBFF') + T(270, 24, 'rechaza el agua', 13.5, '#FFD86B');
    return svg(s, 190, 'Ácido graso: cabeza polar carboxilo y cola apolar');
  };
  LAM.lipoprot = function () {
    var s = '';
    [[78, 48, 'Or', 'Quilomicrón', 'intestino', '#FFD86B'], [200, 34, 'Na', 'VLDL', 'hígado', '#FFC06B'], [300, 25, 'Sa', 'LDL', 'a tejidos', '#FF9CA6'], [388, 18, 'Ve', 'HDL', 'al hígado', '#B5F08A']].forEach(function (p) {
      var i, n = Math.round(p[1] * .62), r = Math.PI * p[1] / n * .92; s += E(p[0], 134, p[1], 5, '#000', ' fill-opacity=".35"') + esfera(p[0], 78, p[1], p[2]);
      for (i = 0; i < n; i++) s += esfera(p[0] + p[1] * Math.cos(i * 2 * Math.PI / n), 78 + p[1] * Math.sin(i * 2 * Math.PI / n), r, 'Az');
      s += D('M' + (p[0] - p[1]) + ' ' + (78 - p[1] * .2) + 'C' + (p[0] - p[1] * .3) + ' ' + (78 - p[1] * .9) + ' ' + (p[0] + p[1] * .2) + ' ' + (78 + p[1] * .3) + ' ' + (p[0] + p[1]) + ' 78', 0, '#33156F', p[1] * .2 + 3) + D('M' + (p[0] - p[1]) + ' ' + (78 - p[1] * .2) + 'C' + (p[0] - p[1] * .3) + ' ' + (78 - p[1] * .9) + ' ' + (p[0] + p[1] * .2) + ' ' + (78 + p[1] * .3) + ' ' + (p[0] + p[1]) + ' 78', 0, '#B98CFF', p[1] * .2) + T(p[0], 164, p[3], 15, p[5]) + T(p[0], 182, p[4], 13, GR);
    });
    return svg(s + T(220, 208, 'morado: la proteína', 13, '#CDB2FF'), 218, 'Quilomicrón, VLDL, LDL y HDL de mayor a menor tamaño');
  };
  // 1 enlace α(1→4) · 2 enlace β(1→4) · 3 carbono 1 · 4 carbono 4 · 5 agua que sale
  // gota de agua que sale al unir dos moléculas (usa el degradado enW)
  function agua(x, y) { return D('M' + x + ' ' + (y - 27) + 'C' + (x - 19) + ' ' + (y - 3) + ' ' + (x - 22) + ' ' + (y + 5) + ' ' + (x - 20) + ' ' + (y + 11) + 'C' + (x - 14) + ' ' + (y + 28) + ' ' + (x + 14) + ' ' + (y + 28) + ' ' + (x + 20) + ' ' + (y + 11) + 'C' + (x + 22) + ' ' + (y + 5) + ' ' + (x + 19) + ' ' + (y - 3) + ' ' + x + ' ' + (y - 27) + 'Z', 'url(#enW)', '#DDF4FF', 2) + D('M' + (x - 12) + ' ' + (y + 8) + 'q1 7 6 9', 0, '#fff', 2.5) + T(x, y + 11, 'H₂O', 14, '#fff'); }
  LAM.enlaces = function (N) {
    var s = '<defs>' + grad('enA', '#133F5E', '#0C1226') + grad('enB', '#4C1A3A', '#160D20') + grad('enG', '#7FD8FF', '#1583BE') + grad('enW', '#2FA9E8', '#0B4E80') + '</defs>';
    // glucosa en Haworth; palos: 1 = arriba, -1 = abajo
    function glu(x, y) {
      var p = [[-28, 28, 20], [28, 28, 20], [28, 28, -18], [-28, 28, -18]], o = '';
      p.forEach(function (q) { o += D('M' + q[0] + ' ' + q[1] + 'v' + q[2], 0, '#8FA3C8', 2.5); });
      o += D('M-28 -28V-44M54 0V-17M-54 0V-17M-54 0V17', 0, '#8FA3C8', 2.5) + D('M-28 -28H28L54 0L28 28H-28L-54 0Z', 'url(#enG)', '#0B4468', 3, ' fill-opacity=".9"') + D('M-54 0L-28 28H28L54 0', 0, '#07304C', 6.5) + D('M-24 -22H16', 0, '#fff', 3, ' stroke-opacity=".6"');
      return G('translate(' + x + ' ' + y + ')', o + T(0, 5, 'Glucosa', 13, '#06243A') + esfera(28, -28, 9.5, 'Sa') + T(28, -24, 'O', 11, '#fff') + esfera(54, 0, 7.5, 'Or') + esfera(-54, 0, 7.5, 'Na')) + T(x + 39, y + 5, '1', 13, '#06243A') + T(x - 39, y + 5, '4', 13, '#06243A');
    }
    [0, 1].forEach(function (b) {
      var y = b * 280, c = b ? RO : LI, y1 = y + 76, y2 = y + 224, h = b ? -1 : 1;
      s += R(2, y + 2, 436, 272, 18, 'url(#' + (b ? 'enB' : 'enA') + ')', ' stroke="' + (b ? AZ : LI) + '" stroke-opacity=".6" stroke-width="2"');
      // antes: los dos –OH que van a reaccionar
      s += D('M148 ' + y1 + 'v' + h * 32 + 'M292 ' + y1 + 'v32', 0, '#fff', 3.5) + glu(94, y1) + glu(346, y1);
      s += '<g class="pulso">' + R(132, y1 + (b ? -57 : 31), 38, 25, 12, '#0A4A78', ' stroke="#7FD8FF" stroke-width="2"') + R(270, y1 + 31, 38, 25, 12, '#0A4A78', ' stroke="#7FD8FF" stroke-width="2"') + '</g>' + T(151, y1 + (b ? -39 : 49), 'OH', 15) + T(289, y1 + 49, 'HO', 15);
      s += (b ? flecha('M172 ' + (y1 - 30) + 'C196 ' + (y1 - 14) + ' 208 ' + (y1 + 2) + ' 214 ' + (y1 + 16), '#7FD8FF') : flecha('M174 ' + (y1 + 38) + 'L192 ' + (y1 + 38), '#7FD8FF')) + flecha('M266 ' + (y1 + 42) + 'L248 ' + (y1 + 42), '#7FD8FF') + agua(220, y1 + 46);
      s += D('M40 ' + (y + 148) + 'V' + (y + 168), 0, '#fff', 4) + punta(40, y + 176, 90, '#fff');
      // después: unidas por el oxígeno
      s += (b ? D('M176 ' + y2 + 'V' + (y2 - 34) + 'L264 ' + (y2 + 34) + 'V' + y2, 0, '#0A0D20', 10) + D('M176 ' + y2 + 'V' + (y2 - 34) + 'L264 ' + (y2 + 34) + 'V' + y2, 0, c, 5.5) + glu(122, y2) + glu(318, y2) + esfera(220, y2, 14, 'Sa') + T(220, y2 + 5, 'O', 15, '#fff')
        : D('M176 ' + y2 + 'V' + (y2 + 34) + 'H264V' + y2, 0, '#0A0D20', 10) + D('M176 ' + y2 + 'V' + (y2 + 34) + 'H264V' + y2, 0, c, 5.5) + glu(122, y2) + glu(318, y2) + esfera(220, y2 + 34, 14, 'Sa') + T(220, y2 + 39, 'O', 15, '#fff'));
      s += T(396, y2 + 40, b ? 'celobiosa' : 'maltosa', 14, b ? '#FF9CC8' : LI);
    });
    return svg(s + L(N, 0, 226, 24) + L(N, 1, 268, 304) + L(N, 2, 100, 162, 148, 78) + L(N, 3, 380, 162, 292, 78) + L(N, 4, 116, 432, 207, 421), 556, 'Enlace alfa 1-4 y enlace beta 1-4 entre dos glucosas; en cada uno sale una molécula de agua');
  };
  // 1 alcohol · 2 ácido graso · 3 carboxilo
  LAM.componentes = function (N) {
    function pan(y, h, c) { return R(2, y, 436, h, 18, '#14182F', ' stroke="' + c + '" stroke-opacity=".55" stroke-width="2"'); }
    function oh(x, y, der) { return D('M' + x + ' ' + y + 'H' + (x + der * 20), 0, '#8E1022', 4) + esfera(x + der * 20, y, 8, 'Sa') + esfera(x + der * 32, y - 3, 5, 'Ap'); }
    var s = '', q;
    // los tres alcoholes, cada uno con sus carbonos
    s += pan(2, 176, LI) + D('M46 62V130', 0, '#3F6E96', 7) + [62, 96, 130].map(function (y) { return oh(46, y, 1) + esfera(46, y, 11, 'Az'); }).join('') + T(56, 164, 'Glicerol · 3 C', 14, '#8FDBFF');
    q = zig(150, 76, 18, 15, 5); s += D('M' + q[0][0] + ' ' + q[0][1] + 'V52M' + q[2][0] + ' ' + q[2][1] + 'V52', 0, '#8E1022', 4) + cola(q, 7, 'Az') + esfera(q[0][0], 50, 8, 'Sa') + esfera(q[2][0], 50, 8, 'Mo') + T(274, 104, 'Esfingosina · 18 C', 14, '#8FDBFF');
    q = zig(150, 134, 30, 9.2, 4); s += oh(q[0][0], q[0][1], -1) + cola(q, 5, 'Az') + T(274, 164, 'Miricilo · 30 C', 14, '#8FDBFF');
    // ácido graso
    s += pan(186, 114, AZ) + carboxilo(66, 254) + cola(zig(66, 254, 22, 16, 7), 8) + T(60, 291, '–COOH', 13, '#FF9CA6') + T(270, 288, 'cadena de C e H', 14, '#FFD86B');
    return svg(s + L(N, 0, 220, 24) + L(N, 1, 290, 207) + L(N, 2, 140, 207, 68, 252), 304, 'Los tres alcoholes de los lípidos y un ácido graso con su carboxilo');
  };
  // 1 esterificación · 2 enlace éster · 3 agua · 4 saponificación · 5 jabón · 6 glicerol
  LAM.reacciones = function (N) {
    var F = [-28, 0, 28], s = '<defs>' + grad('enW', '#2FA9E8', '#0B4E80') + grad('reA', '#133F5E', '#0C1226') + grad('reB', '#4C1A3A', '#160D20') + '</defs>';
    function mas(x, y) { return T(x, y + 8, '+', 26, '#fff'); }
    function gli(x, y, oh) { return D('M' + x + ' ' + (y - 28) + 'v56', 0, '#3F6E96', 7) + F.map(function (d) { return (oh ? D('M' + x + ' ' + (y + d) + 'h20', 0, '#8E1022', 4) + esfera(x + 21, y + d, 8, 'Sa') + esfera(x + 33, y + d - 2, 5, 'Ap') : '') + esfera(x, y + d, 10, 'Az'); }).join(''); }
    // ácido graso (H al final de la cabeza) o jabón (Na en vez de H)
    function gra(x, y, n, na) { return F.map(function (d) { return D('M' + (x - 17) + ' ' + (y + d) + 'h17M' + (x - 2) + ' ' + (y + d) + 'v-12M' + (x + 3) + ' ' + (y + d) + 'v-12', 0, '#8E1022', 3) + cola(zig(x, y + d, n, 13, 4.5), 6.5) + esfera(x, y + d - 12, 5.5, 'Sa') + esfera(x - 17, y + d, 7.5, 'Sa') + (na ? esfera(x - 33, y + d, 10.5, 'Mo') + T(x - 33, y + d + 4, 'Na', 10.5, '#fff') : esfera(x - 29, y + d - 2, 5, 'Ap')); }).join(''); }
    function tri(x, y, n) { return F.map(function (d) { return D('M' + x + ' ' + (y + d) + 'h44M' + (x + 41) + ' ' + (y + d) + 'v-12M' + (x + 46) + ' ' + (y + d) + 'v-12', 0, '#8E1022', 3) + cola(zig(x + 44, y + d, n, 13, 4.5), 6.5) + esfera(x + 44, y + d - 12, 5.5, 'Sa') + esfera(x + 24, y + d, 7.5, 'Sa'); }).join('') + gli(x, y); }
    function baja(y) { return D('M220 ' + y + 'v16', 0, '#fff', 4) + punta(220, y + 24, 90, '#fff'); }
    [0, 1].forEach(function (b) { s += R(2, b * 312 + 2, 436, 304, 18, 'url(#' + (b ? 'reB' : 'reA') + ')', ' stroke="' + (b ? NA : LI) + '" stroke-opacity=".6" stroke-width="2"'); });
    s += gli(40, 88, 1) + mas(104, 88) + gra(168, 88, 19) + T(52, 145, 'glicerol', 13, '#8FDBFF') + T(290, 145, '3 ácidos grasos', 13, '#FFD86B') + baja(150);
    s += tri(36, 226, 17) + mas(318, 226) + G('translate(360 202) scale(.72)', agua(0, 0)) + G('translate(402 202) scale(.72)', agua(0, 0)) + G('translate(381 242) scale(.72)', agua(0, 0)) + T(230, 289, 'triglicérido', 13, '#FFD86B') + '<g class="pulso">' + R(47, 180, 41, 82, 12, RO, ' fill-opacity=".22" stroke="' + RO + '" stroke-width="2.5"') + '</g>';
    s += tri(36, 400, 17) + mas(318, 400) + F.map(function (d) { return esfera(352, 400 + d, 11, 'Mo') + T(352, 404 + d, 'Na', 11, '#fff') + esfera(374, 400 + d, 9, 'Sa') + esfera(387, 398 + d, 5.5, 'Ap'); }).join('') + T(369, 456, '3 NaOH', 13, '#D9BFFF') + T(150, 456, 'triglicérido', 13, '#FFD86B') + baja(462);
    s += gli(40, 538, 1) + mas(104, 538) + gra(176, 538, 18, 1);
    return svg(s + L(N, 0, 220, 24) + L(N, 1, 110, 285, 72, 262) + L(N, 2, 380, 285, 381, 260) + L(N, 3, 220, 336) + L(N, 4, 280, 598, 280, 574) + L(N, 5, 66, 598, 40, 574), 620, 'Esterificación: glicerol y tres ácidos grasos forman triglicérido y tres aguas. Saponificación: triglicérido y tres NaOH dan glicerol y tres jabones');
  };
  // ---- Lenguaje: Teoría de la información ----
  function cmDefs() {
    return '<defs>' + rad('cmPa', '#FFE3C8', '#EDB48A', '#A8653C') + rad('cmPb', '#E9B78E', '#B97A4E', '#6E3F22') + rad('cmHa', '#6B4A3A', '#33211C', '#140B0A') + rad('cmHb', '#4A4458', '#231E30', '#0C0913') +
      grad('cmRa', '#FF7DB5', '#B32A6C') + grad('cmRb', '#5CCBFF', '#0F6CA6') + grad('cmRc', '#C4F07A', '#4E9A22') + grad('cmNo', '#26305E', '#10142C') + grad('cmPl', '#FFFFFF', '#D9E2F2') + '</defs>';
  }
  // Persona de medio cuerpo: q = {f: mujer, m: 1 boca abierta, p: piel, h: pelo, r: ropa}; mira a la derecha (d = 1) o a la izquierda (d = -1)
  function persona(x, y, k, d, q) {
    var s = '', pe = 'url(#cmH' + q.h + ')', pi = 'url(#cmP' + q.p + ')';
    if (q.f) s += D('M-27 -8C-32 -44 -14 -58 4 -56C26 -54 32 -34 27 -8C30 14 32 26 24 34H-24C-32 24 -30 8 -27 -8Z', pe);
    s += D('M-46 74C-46 46 -28 36 -10 32H10C28 36 46 46 46 74Z', 'url(#cmR' + q.r + ')', '#0E1024', 1.5) + D('M-9 14H9V32C9 42 -9 42 -9 32Z', pi) + D('M-9 24C-2 30 6 28 9 22V30C4 34 -5 33 -9 30Z', '#5E2F16', 0, 0, ' fill-opacity=".35"');
    s += D('M-12 33C-8 46 8 46 12 33', 0, '#fff', 3, ' stroke-opacity=".75"') + D('M-34 74V60M34 74V60', 0, '#0E1024', 2, ' stroke-opacity=".35"');
    s += E(-20, -6, 5, 7, pi) + D('M-20 -14C-20 -36 20 -38 22 -12C23 6 14 24 2 24C-12 24 -20 8 -20 -14Z', pi, '#6E3F22', .8);
    s += q.f ? D('M-22 -10C-24 -40 0 -50 20 -36C28 -28 25 -16 23 -10C18 -18 14 -26 8 -30C0 -20 -12 -16 -18 -16Z', pe) : D('M-23 -8C-28 -38 -8 -52 12 -46C26 -42 27 -26 23 -14C20 -22 16 -26 10 -27C0 -24 -10 -26 -15 -24C-18 -20 -18 -12 -19 -6Z', pe);
    s += D('M-10 -36C-2 -43 8 -43 14 -39', 0, '#fff', 2.5, ' stroke-opacity=".28"');
    s += E(3, -7, 4, 4.8, '#fff') + E(15, -7, 3.4, 4.6, '#fff') + C(4.6, -6.6, 2.5, '#1B1426') + C(16, -6.6, 2.3, '#1B1426') + C(5.4, -7.6, .8, '#fff') + C(16.8, -7.6, .8, '#fff') + D('M-2 -15Q3 -18 8 -15M12 -15Q16 -17 19 -14', 0, '#33211C', 2) + D('M11 -3L13 4H9', 0, '#8E5430', 1.5);
    s += (q.m ? E(9, 12, 6, 5, '#6A0A17') + D('M4.500 10H13.500', 0, '#fff', 2.2) + E(9, 15, 3.4, 1.6, '#FF8E9C') : D('M3 11Q9 17 15 11', 0, '#8E2436', 2.4)) + E(-6, 6, 4.5, 2.6, '#FF6B7E', ' fill-opacity=".35"');
    return G('translate(' + x + ' ' + y + ') scale(' + (k * d) + ' ' + k + ')', s);
  }
  // Globo de diálogo con su cola hacia (cx, cy)
  function globo(x, y, w, h, cx, cy, c, tx1) {
    var px = Math.max(x + 18, Math.min(x + w - 18, cx)), yb = cy > y + h / 2 ? y + h - 1 : y + 1;
    return R(x + 2, y + 4, w, h, 14, '#000', ' fill-opacity=".3"') + D('M' + (px - 8) + ' ' + yb + 'L' + cx + ' ' + cy + 'L' + (px + 8) + ' ' + yb + 'Z', c || '#fff') + R(x, y, w, h, 14, c || '#fff') + (tx1 || []).map(function (t, i) { return T(x + w / 2, y + h / 2 + 5 + (i - (tx1.length - 1) / 2) * 17, t, 14, '#1B1730'); }).join('');
  }
  function ondas(x, y, n, r, c, d) {
    var s = '', i; for (i = 0; i < n; i++) s += D('M' + (x + d * i * r) + ' ' + (y - 9 - i * 3) + 'q' + (d * (8 + i)) + ' ' + (9 + i * 3) + ' 0 ' + (18 + i * 6), 0, c, 3.2, ' class="pulso" style="animation-delay:' + (i * .15).toFixed(2) + 's"'); return s;
  }
  function telefono(x, y, k, dentro) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-22, -40, 44, 80, 8, '#0B0E1C', ' stroke="#7F8BB5" stroke-width="2"') + R(-18, -32, 36, 62, 3, '#E9F1FF') + R(-6, -37, 12, 2.500, 1.2, '#7F8BB5') + (dentro || '')); }
  function libro(x, y, k, t) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-38 -20C-24 -28 -10 -26 0 -18C10 -26 24 -28 38 -20V24C24 16 10 18 0 26C-10 18 -24 16 -38 24Z', '#7A2E10', '#3E1606', 2) + D('M-34 -21C-22 -27 -9 -25 0 -17V21C-9 14 -22 13 -34 18ZM34 -21C22 -27 9 -25 0 -17V21C9 14 22 13 34 18Z', 'url(#cmPl)', '#B9C4DA', 1) + D('M-28 4C-20 1 -12 2 -6 6M-28 10C-20 7 -12 8 -6 12M28 4C20 1 12 2 6 6M28 10C20 7 12 8 6 12', 0, '#8B99BC', 1.8) + D('M0 -17V21', 0, '#8B99BC', 1.5) + T(-18, -4, t[0], 15, '#C2266F') + T(18, -4, t[1], 15, '#0F6CA6'));
  }
  // 1 emisor · 2 receptor · 3 mensaje · 4 código · 5 canal · 6 referente · 7 contexto · 8 ruido
  LAM.circuito = function (N) {
    var s = cmDefs() + '<defs>' + grad('ciC', '#2B4C8C', '#E08A5A') + grad('ciP', '#3C4A3A', '#1A221C') + grad('ciE', '#F4E3C4', '#C09A66') + '<clipPath id="ciK"><rect width="440" height="510" rx="16"/></clipPath></defs><g clip-path="url(#ciK)">' + R(0, 0, 440, 336, 0, 'url(#ciC)') + R(0, 330, 440, 180, 0, 'url(#ciP)'), i;
    // sol, cerros y pabellón con reloj
    s += C(230, 262, 40, '#FFD98A', ' fill-opacity=".55"') + D('M0 300C60 240 100 270 150 250C210 226 250 280 310 252C360 230 400 262 440 244V340H0Z', '#4A3A5E', 0, 0, ' fill-opacity=".75"');
    s += R(8, 122, 122, 212, 4, 'url(#ciE)', ' stroke="#7A5A34" stroke-width="1.500"') + D('M0 124L69 88L138 124Z', '#A6462E', '#5E2012', 2) + C(69, 110, 11, '#fff', ' stroke="#33211C" stroke-width="2"') + D('M69 110V103M69 110L74 113', 0, '#33211C', 2);
    [[22, 140], [58, 140], [94, 140], [22, 186], [94, 186]].forEach(function (p) { s += R(p[0], p[1], 24, 30, 3, '#2C5C93', ' stroke="#fff" stroke-width="2"') + D('M' + (p[0] + 5) + ' ' + (p[1] + 22) + 'L' + (p[0] + 18) + ' ' + (p[1] + 6), 0, '#BDEBFF', 2, ' stroke-opacity=".7"'); });
    // árbol
    s += D('M402 336C408 290 400 262 404 232H416C414 266 420 296 428 336Z', 'url(#lxTr)') + [[392, 214, 30], [424, 220, 30], [408, 188, 32], [380, 236, 20], [436, 246, 22]].map(function (p) { return esfera(p[0], p[1], p[2], 'Co'); }).join('');
    s += D('M0 352H440M0 392H440M70 336L10 510M160 336L130 510M280 336L310 510M370 336L430 510', 0, '#fff', 1.2, ' stroke-opacity=".10"');
    // referente: la hoja de examen que imaginan
    s += E(262, 86, 66, 40, '#fff', ' fill-opacity=".92"') + C(204, 90, 20, '#fff', ' fill-opacity=".92"') + C(320, 88, 22, '#fff', ' fill-opacity=".92"') + C(236, 134, 7, '#fff', ' fill-opacity=".9"') + C(226, 148, 4.500, '#fff', ' fill-opacity=".9"');
    s += G('translate(262 86) rotate(-5)', R(-24, -31, 48, 62, 4, '#fff', ' stroke="#8B99BC" stroke-width="1.500"') + R(-24, -31, 48, 15, 4, '#D8263C') + T(0, -20, 'EXAMEN', 10, '#fff') + [-8, 2, 12, 22].map(function (y, j) { return D('M-17 ' + y + 'H-9', 0, '#1B1730', 1.500) + [0, 1, 2].map(function (m) { return C(-2 + m * 9, y, 2.8, m === (j * 2) % 3 ? '#1B1730' : '#fff', ' stroke="#1B1730" stroke-width="1"'); }).join(''); }).join(''));
    s += G('translate(312 98) rotate(38)', R(-4, -22, 8, 34, 1, '#FFC21A', ' stroke="#9A5E00" stroke-width="1"') + D('M-4 12L0 22L4 12Z', '#F3E3C8', '#9A5E00', 1) + R(-4, -27, 8, 6, 2, '#FF8FA0'));
    // mensaje y personas
    s += globo(142, 168, 150, 50, 116, 268, '#fff', ['¡El domingo', 'hay examen!']);
    s += E(74, 392, 66, 9, '#000', ' fill-opacity=".35"') + E(366, 392, 66, 9, '#000', ' fill-opacity=".35"') + persona(74, 296, 1.25, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + persona(366, 296, 1.25, -1, { p: 'b', h: 'b', r: 'b' });
    // canal: ondas de la voz
    s += ondas(136, 306, 8, 21, '#8FE3FF', 1);
    // código compartido
    s += libro(338, 196, .82, ['A', 'ñ']);
    // ruido: moto con bocina
    s += G('translate(220 424)', E(0, 27, 54, 5, '#000', ' fill-opacity=".4"') + [-32, 32].map(function (x) { return C(x, 10, 17, '#14141E', ' stroke="#5B5B6B" stroke-width="3"') + C(x, 10, 7, '#B9B9C6') + D('M' + (x - 13) + ' 10H' + (x + 13) + 'M' + x + ' -3V23', 0, '#8B8B9E', 1.2); }).join('') + D('M-32 10L-14 -12H16L32 10M-14 -12L-4 12H12L16 -12', 0, '#8B8B9E', 4) + D('M-6 -20C6 -28 22 -22 24 -10H-4Z', 'url(#lxSa)', '#5E0815', 1.500) + D('M-36 -18C-24 -22 -12 -20 -6 -13H-34Z', '#1E1E28') + D('M32 10L22 -26L12 -29', 0, '#D5D8E6', 4) + C(28, -16, 6, 'url(#lxOr)'));
    s += D('M172 384L180 370L184 382L194 366M268 384L260 370L256 382L246 366M220 384V362', 0, '#FF5A4E', 4, ' class="pulso"') + T(292, 414, '¡PIII!', 14, '#FF9C8A');
    // retroalimentación
    s += flecha('M388 404C396 470 330 478 220 478S54 478 52 412', '#C6E000') + punta(52, 406, -90, '#C6E000') + R(152, 484, 136, 21, 10, '#10142C', ' fill-opacity=".85"') + T(220, 499, 'retroalimentación', 14, LI) + '</g>';
    return svg(s + L(N, 0, 64, 376) + L(N, 1, 376, 376) + L(N, 2, 262, 240, 278, 210) + L(N, 3, 372, 150, 352, 178) + L(N, 4, 220, 340, 220, 312) + L(N, 5, 372, 30, 292, 62) + L(N, 6, 66, 60, 69, 98) + L(N, 7, 130, 444, 192, 420), 510, 'Una chica le dice a un chico que hay examen: emisor, receptor, mensaje, código, canal, referente, contexto y ruido');
  };
  // Paneles de dos columnas para láminas de varios casos: devuelve el fondo y llama a f(k, x, y) en la esquina de cada uno
  function paneles(n, alto, cols, f) {
    LAM.alto = alto; // para recortar cada panel en [LÁMINA: zigzag]
    var s = '', k, x, y; for (k = 0; k < n; k++) { x = k % 2 ? 222 : 2; y = 2 + Math.floor(k / 2) * (alto + 6); s += '<defs><radialGradient id="cmF' + alto + k + '" cx=".5" cy=".35" r=".85"><stop offset="0" stop-color="' + cols[k][0] + '"/><stop offset="1" stop-color="' + cols[k][1] + '"/></radialGradient></defs>' + R(x, y, 216, alto, 18, 'url(#cmF' + alto + k + ')', ' stroke="' + CO[k % 6] + '" stroke-opacity=".6" stroke-width="2"') + G('translate(' + x + ' ' + y + ')', f(k)); }
    return s;
  }
  // 1 expresiva · 2 apelativa · 3 referencial · 4 fática · 5 poética · 6 metalingüística
  LAM.funciones = function (N) {
    var cen = ['emisor', 'receptor', 'referente', 'canal', 'mensaje', 'código'];
    var s = cmDefs() + paneles(6, 176, [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26'], ['#23551F', '#0A180A']], function (k) {
      var h = '';
      if (k === 0) h = persona(58, 104, .82, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + globo(100, 48, 108, 44, 78, 104, '#fff', ['¡Qué alegría,', 'ingresé!']) + [[24, 62, 1], [112, 122, 1.2], [140, 116, .8]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')', D('M0 9C-14 -2 -9 -13 0 -6C9 -13 14 -2 0 9Z', 'url(#lxSa)'), ' class="pulso"'); }).join('');
      if (k === 1) h = persona(160, 104, .82, -1, { m: 1, p: 'b', h: 'b', r: 'b' }) + D('M138 158L122 146', 0, '#0F6CA6', 15) + D('M120 144L108 134', 0, '#B97A4E', 9) + C(105, 131, 6.5, '#C58A5E') + D('M104 129L91 119', 0, '#C58A5E', 4.5) + D('M101 135L97 131M105 138L101 135', 0, '#8E5430', 1.5) + globo(8, 48, 112, 44, 138, 106, '#fff', ['¡Cierra', 'la puerta!']) + G('translate(48 126)', R(-20, -26, 40, 50, 2, '#8A5A2E', ' stroke="#4A2A10" stroke-width="3"') + D('M-18 -24L8 -16V28L-18 22Z', 'url(#lxPp)', '#4A2A10', 1.500) + C(2, 6, 2.6, '#FFC21A'));
      if (k === 2) h = G('translate(54 100)', D('M-46 48L-10 -34L4 -10L16 -24L50 48Z', '#6A7FB8', '#26305E', 2) + D('M-10 -34L4 -10L16 -24L26 -4L16 -8L8 2L0 -6L-8 4L-14 -6L-22 -7Z', '#fff') + D('M-46 48C-20 34 20 60 50 48Z', '#4EB02A') + E(-24, -38, 11, 5, '#fff', ' fill-opacity=".7"') + E(-16, -42, 9, 6, '#fff', ' fill-opacity=".7"')) + globo(108, 48, 100, 44, 88, 92, '#fff', ['El Huascarán', 'mide 6768 m']) + G('translate(158 124)', R(-36, -20, 72, 40, 5, '#fff', ' stroke="#8B99BC" stroke-width="1.500"') + [[-24, 14], [-10, 22], [4, 10], [18, 28]].map(function (p, j) { return R(p[0], 15 - p[1], 9, p[1], 1, [AZ, LI, NA, RO][j]); }).join(''));
      if (k === 3) h = telefono(44, 110, .9, C(0, -8, 10, AZ) + D('M-9 14C-6 4 6 4 9 14Z', AZ) + C(0, 24, 4, VE)) + telefono(174, 110, .9, C(0, -8, 10, RO) + D('M-9 14C-6 4 6 4 9 14Z', RO) + C(0, 24, 4, VE)) + ondas(72, 124, 5, 16, '#FFC06B', 1) + globo(42, 46, 132, 30, 62, 88, '#fff', ['¿Aló, me oyes?']);
      if (k === 4) h = G('translate(50 104)', R(-34, -46, 68, 92, 4, 'url(#lxPu)', ' stroke="#B4872E" stroke-width="2"') + D('M-24 -30H22M-24 -18H14M-24 -6H20M-24 6H10M-24 18H18', 0, '#8A6A3A', 2.4) + D('M6 34C20 8 34 -20 44 -48C24 -40 8 -10 4 20Z', 'url(#lxMo)', '#33156F', 1.500) + D('M2 38C14 10 28 -16 42 -44', 0, '#fff', 1.6)) + globo(90, 48, 120, 44, 88, 104, '#fff', ['Tus ojos, dos', 'luceros']) + [[122, 122, 7], [150, 114, 5], [176, 128, 8], [198, 112, 4]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] / 7 + ')', D('M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z', '#FFE08A'), ' class="pulso"'); }).join('');
      if (k === 5) h = libro(56, 108, 1.15, ['Aa', 'Zz']) + globo(106, 48, 102, 44, 92, 96, '#fff', ['«Azul» es', 'un adjetivo']) + G('translate(160 120)', C(0, 0, 15, '#BDEBFF', ' fill-opacity=".35" stroke="#fff" stroke-width="4"') + D('M11 11L24 24', 0, '#B47C36', 6) + T(0, 6, 'ñ', 17, '#fff'));
      return h + R(48, 153, 120, 19, 9, '#0B0E1C', ' fill-opacity=".7"') + T(108, 167, '→ ' + cen[k], 13.5, CO[k]);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 182); }).join(''), 546, 'Las seis funciones del lenguaje con un ejemplo y el elemento en que se centra cada una');
  };
  // 1 mapa conceptual · 2 mapa mental · 3 Ishikawa · 4 flujo · 5 Venn · 6 organigrama · 7 línea de tiempo · 8 cuadro sinóptico
  LAM.organizadores = function (N) {
    function caja(x, y, w, t, c, r) { return R(x - w / 2, y - 10, w, 20, r == null ? 5 : r, c, ' stroke="#0E1024" stroke-width="1.500"') + T(x, y + 4.5, t, 12, '#0E1024'); }
    function li(d, c, w) { return D(d, 0, c || '#C9D3EE', w || 2.4); }
    var s = cmDefs() + paneles(8, 158, [['#3E4A14', '#12170A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26'], ['#23551F', '#0A180A'], ['#3E4A14', '#12170A'], ['#14506B', '#081C2C']], function (k) {
      if (k === 0) return li('M108 60V74M108 88L52 104M108 88L164 104M52 124V134M164 124V134') + caja(108, 54, 84, 'Animales', LI) + T(108, 85, 'pueden ser', 12, '#fff') + caja(52, 112, 92, 'vertebrados', '#E4F08A') + caja(162, 112, 98, 'invertebrados', '#E4F08A') + T(52, 146, 'como el puma', 12, '#fff') + T(162, 146, 'como la abeja', 12, '#fff');
      if (k === 1) return [['M108 94C80 70 66 62 44 62', RO, 34, 60], ['M108 94C140 70 152 62 174 62', NA, 182, 60], ['M108 94C80 118 66 128 44 128', VE, 34, 128], ['M108 94C140 118 152 128 174 128', MO, 182, 128]].map(function (p) { return D(p[0], 0, p[1], 6) + C(p[2], p[3], 17, p[1], ' fill-opacity=".28" stroke="' + p[1] + '" stroke-width="2.5"'); }).join('') + G('translate(34 60)', D('M0 8C-12 -2 -8 -11 0 -5C8 -11 12 -2 0 8Z', '#FF8AB8')) + G('translate(182 60)', C(0, 0, 6, '#FFC21A') + D('M0 -11V-9M0 9V11M-11 0H-9M9 0H11M-8 -8L-7 -7M7 7L8 8M-8 8L-7 7M7 -7L8 -8', 0, '#FFC21A', 2)) + G('translate(34 128)', D('M-8 7C-8 -7 2 -9 9 -8C9 4 2 10 -8 7ZM-10 10L2 -2', '#8BE04A', '#1D5A10', 1.200)) + G('translate(182 128)', D('M-2 7V-8L8 -10V4', 0, '#E3CBFF', 2.5) + C(-5, 7, 3.6, '#E3CBFF') + C(5, 5, 3.6, '#E3CBFF')) + E(108, 94, 34, 19, 'url(#lxAz)', ' stroke="#07466E" stroke-width="2"') + T(108, 99, 'IDEA', 14, '#fff');
      if (k === 2) return li('M22 98H150', '#FFB3D3', 5) + li('M52 62L72 98M96 62L116 98M52 134L72 98M96 134L116 98', '#FFB3D3', 3.4) + D('M22 98L8 82V114Z', '#FF5FA2') + D('M148 72C176 72 206 86 210 98C206 110 176 124 148 124Z', 'url(#lxRo)', '#8E1F52', 2) + C(192, 90, 3.6, '#fff') + C(193, 90, 1.8, '#1B1426') + T(168, 103, 'efecto', 12, '#fff') + T(52, 56, 'causa', 12, '#fff') + T(98, 56, 'causa', 12, '#fff') + T(52, 148, 'causa', 12, '#fff') + T(98, 148, 'causa', 12, '#fff');
      if (k === 3) return li('M52 64V76M84 96H132M52 118V130') + punta(131, 96, 0, '#C9D3EE') + punta(52, 78, 90, '#C9D3EE') + punta(52, 131, 90, '#C9D3EE') + caja(52, 54, 60, 'Inicio', '#FFC06B', 10) + D('M52 78L88 96L52 114L16 96Z', '#FFE2B0', '#0E1024', 1.5) + T(52, 100, '¿pagó?', 11.5, '#0E1024') + T(108, 90, 'no', 12.5, '#fff') + T(66, 127, 'sí', 12.5, '#fff') + caja(172, 96, 74, 'ir a caja', '#FFC06B', 2) + caja(52, 143, 80, 'matrícula', '#FFC06B', 2);
      if (k === 4) return C(77, 98, 48, '#B98CFF', ' fill-opacity=".45" stroke="#D9BFFF" stroke-width="2.5"') + C(139, 98, 48, '#1CB0F6', ' fill-opacity=".40" stroke="#8FDBFF" stroke-width="2.5"') + T(52, 95, 'ave', 13, '#fff') + T(52, 111, 'pico', 12, '#E3CBFF') + T(164, 95, 'pez', 13, '#fff') + T(164, 111, 'aletas', 12, '#BDEBFF') + T(108, 102, 'ojos', 12, '#fff');
      if (k === 5) return li('M108 64V80M36 80H180M36 80V92M108 80V92M180 80V92M36 110V128M108 110V128') + caja(108, 55, 80, 'Rectorado', '#7BE03A') + caja(37, 101, 62, 'Letras', '#C5EE8F') + caja(108, 101, 68, 'Ciencias', '#C5EE8F') + caja(180, 101, 60, 'Salud', '#C5EE8F') + caja(37, 137, 54, 'Aula 1', '#E6F8D0') + caja(108, 137, 54, 'Aula 2', '#E6F8D0');
      if (k === 6) return li('M12 98H198', LI, 5) + punta(204, 98, 0, LI) + [[36, '1821', 'Independencia', 1], [88, '1824', 'Ayacucho', 0], [140, '1879', 'Guerra', 1], [184, '1933', 'Constitución', 0]].map(function (p) { var u = p[3]; return li('M' + p[0] + ' 98V' + (u ? 76 : 120), LI, 2) + C(p[0], 98, 7, '#fff', ' stroke="#0E1024" stroke-width="2"') + T(p[0], u ? 71 : 133, p[1], 13, LI) + T(Math.max(44, Math.min(172, p[0])), u ? 56 : 147, p[2], 11.5, '#fff'); }).join('');
      return caja(42, 98, 70, 'Canción', '#8FDBFF') + D('M96 52C84 52 90 92 80 98C90 104 84 144 96 144', 0, '#fff', 3) + [[62, 'letra'], [98, 'melodía'], [134, 'ritmo']].map(function (p) { return caja(130, p[0], 58, p[1], '#D3F2FF'); }).join('') + D('M172 48C164 48 168 58 162 62C168 66 164 76 172 76', 0, '#fff', 2.4) + T(192, 58, 'verso', 12, '#fff') + T(192, 75, 'coro', 12, '#fff');
    });
    return svg(s + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 22 + Math.floor(k / 2) * 164); }).join(''), 656, 'Ocho organizadores visuales: mapa conceptual, mapa mental, Ishikawa, diagrama de flujo, Venn, organigrama, línea de tiempo y cuadro sinóptico');
  };
  // Información (la radio: solo va) y comunicación (va y vuelve)
  LAM.idavuelta = function () {
    var s = cmDefs() + R(2, 2, 436, 128, 16, '#12263F') + R(2, 138, 436, 128, 16, '#331A3C');
    s += G('translate(76 78)', D('M-20 -26L22 -54', 0, '#B9B9C6', 3) + R(-46, -26, 92, 56, 9, 'url(#lxCg)', ' stroke="#8E2F0A" stroke-width="2"') + C(-20, 4, 18, '#33211C') + C(-20, 4, 12, '#5B5B6B') + C(-20, 4, 4, '#14141E') + R(8, -14, 30, 13, 2, '#FFF0C4') + D('M22 -14V-1', 0, '#D8263C', 2) + C(15, 14, 5, '#FFF0C4') + C(31, 14, 5, '#FFF0C4')) + ondas(138, 78, 4, 14, '#8FE3FF', 1) + flecha('M206 78H290', AZ) + punta(300, 78, 0, AZ) + persona(362, 72, .74, -1, { p: 'b', h: 'b', r: 'c' }) + T(248, 58, 'solo va', 15, '#8FDBFF');
    s += persona(76, 208, .74, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + persona(362, 208, .74, -1, { p: 'b', h: 'b', r: 'b', m: 1 }) + flecha('M130 188H296', RO) + punta(306, 188, 0, RO) + flecha('M306 222H142', LI) + punta(132, 222, 180, LI) + T(220, 175, 'va…', 15, '#FF9CC8') + T(220, 246, '…y vuelve', 15, LI);
    return svg(s, 268, 'La radio solo transmite; en la conversación el mensaje va y vuelve');
  };
  LAM.nolinguistica = function () {
    var s = cmDefs() + [0, 1, 2].map(function (k) { return R(2 + k * 147, 2, 142, 176, 16, ['#14304A', '#3E2A10', '#3A1A3A'][k]); }).join('');
    s += G('translate(73 76)', R(-4, 40, 8, 34, 0, '#5B5B6B') + R(-22, -56, 44, 104, 12, '#14141E', ' stroke="#7F8BB5" stroke-width="2"') + esfera(0, -36, 13, 'Ho') + C(0, -36, 19, '#FF5A4E', ' fill-opacity=".25" class="pulso"') + C(0, -4, 13, '#5A4210') + C(0, 28, 13, '#1D4A18'));
    s += G('translate(214 82) rotate(-18)', R(-34, -11, 42, 22, 6, 'url(#cmPl)', ' stroke="#8B99BC" stroke-width="1.500"') + C(12, 6, 22, 'url(#lxPi)', ' stroke="#8B99BC" stroke-width="1.500"') + C(12, 6, 8, '#26305E') + R(-10, -16, 14, 6, 2, '#26305E')) + D('M170 52L160 42M184 46L180 32M164 66L150 62', 0, '#FFD86B', 4, ' class="pulso"') + ondas(252, 72, 3, 9, '#FFD86B', 1);
    s += G('translate(367 84)', D('M-66 -20L-34 -16V20L-66 26Z', 'url(#cmRa)', '#5E1240', 1.500) + D('M66 -20L34 -16V20L66 26Z', 'url(#cmRb)', '#0A3A5E', 1.500) + D('M34 -14C20 -20 6 -20 -6 -14L-24 4C-22 12 -14 12 -8 6L2 0L28 22L36 18Z', 'url(#cmPb)', '#5E2F16', 1.500) + D('M-34 -14C-22 -20 -12 -18 -4 -14L-20 2C-18 10 -12 8 -6 4L4 -2L26 16C28 22 22 26 16 24C8 30 0 28 -4 26C-12 28 -22 22 -34 18Z', 'url(#cmPa)', '#6E3F22', 1.500) + D('M10 10L20 20M2 14L12 24M-6 17L2 26', 0, '#6E3F22', 1.8));
    return svg(s + T(73, 168, 'visual', 16, '#8FDBFF') + T(220, 168, 'auditiva', 16, '#FFD86B') + T(367, 168, 'táctil', 16, '#FF9CC8'), 180, 'Semáforo, silbato y apretón de manos: comunicación visual, auditiva y táctil');
  };
  // Cara de emoji: 1 feliz, 0 molesto
  function emoji(x, y, r, f) { return G('translate(' + x + ' ' + y + ') scale(' + r / 12 + ')', C(0, 0, 12, 'url(#lx' + (f ? 'Or' : 'Cg') + ')') + C(-4, -2, 1.8, '#33211C') + C(4, -2, 1.8, '#33211C') + (f ? D('M-6 3Q0 10 6 3', 0, '#33211C', 2) : D('M-5 7Q0 2 5 7M-8 -7L-2 -4M8 -7L2 -4', 0, '#33211C', 2))); }
  LAM.chat = function () {
    function cel(x, g, c1) {
      return R(x, 4, 196, 206, 22, '#0B0E1C', ' stroke="#7F8BB5" stroke-width="3"') + R(x + 9, 16, 178, 182, 12, '#ECE5DB') + D('M' + (x + 9) + ' 44V28Q' + (x + 9) + ' 16 ' + (x + 21) + ' 16H' + (x + 175) + 'Q' + (x + 187) + ' 16 ' + (x + 187) + ' 28V44Z', c1) + C(x + 26, 30, 9, '#fff', ' fill-opacity=".85"') + T(x + 42, 35, 'Grupo de estudio', 13, '#fff', 'start') + g;
    }
    var s = cel(14, R(28, 58, 150, 58, 12, '#fff') + T(40, 82, 'Manden la', 15, '#1B1730', 'start') + T(40, 102, 'tarea, porfa', 15, '#1B1730', 'start') + emoji(160, 86, 12, 1) + R(76, 130, 116, 40, 12, '#CFF5B8') + T(120, 155, '¡Ya va!', 15, '#1B1730') + emoji(172, 150, 11, 1), '#1F8A5B');
    s += cel(230, R(244, 58, 160, 58, 12, '#fff') + T(254, 82, 'MANDEN LA', 15, '#C4162C', 'start') + T(254, 102, 'TAREA', 15, '#C4162C', 'start') + emoji(364, 88, 12, 0) + emoji(388, 88, 12, 0) + R(270, 130, 140, 40, 12, '#CFF5B8') + T(340, 155, '¿Por qué gritas?', 14, '#1B1730'), '#B23A2E');
    return svg(s + T(112, 236, 'tono amable', 15.5, '#B5F08A') + T(328, 236, 'se lee como grito', 15.5, '#FF9CA6'), 246, 'El mismo pedido en minúsculas con carita feliz y en mayúsculas con caritas molestas');
  };
  LAM.afiches = function () {
    var s = cmDefs() + '<defs>' + grad('afA', '#FFE08A', '#FF9600') + grad('afB', '#5CCBFF', '#1B4FA0') + '</defs>' + R(2, 2, 436, 214, 16, '#3B3550') + [30, 60, 90, 120, 150, 180].map(function (y, k) { return D('M4 ' + y + 'H436M' + (k % 2 ? 60 : 110) + ' ' + y + 'v30M' + (k % 2 ? 220 : 220) + ' ' + y + 'v30M' + (k % 2 ? 380 : 330) + ' ' + y + 'v30', 0, '#fff', 1.2, ' stroke-opacity=".08"'); }).join('');
    s += G('translate(116 110) rotate(-2)', R(-80, -92, 160, 184, 6, 'url(#afA)', ' stroke="#fff" stroke-width="4"') + T(0, -62, '¡OFERTA!', 24, '#B0101F') + D('M-44 24C-52 8 -36 -8 -20 -8L-4 -26L14 -20L18 -2C40 2 52 10 52 26V32H-44Z', '#fff', '#26305E', 2.5) + D('M-44 24H52V34H-44Z', '#D8263C', '#26305E', 2) + D('M-8 -14L4 -8M-14 -6L-2 0M8 6C20 0 34 6 44 14', 0, '#26305E', 2.4) + R(-60, 50, 120, 28, 14, '#B0101F') + T(0, 69, 'Lleva 2, paga 1', 14, '#fff'));
    s += G('translate(324 110) rotate(2)', R(-80, -92, 160, 184, 6, 'url(#afB)', ' stroke="#fff" stroke-width="4"') + C(0, -8, 42, '#fff', ' fill-opacity=".22"') + persona(0, -6, .68, 1, { f: 1, p: 'b', h: 'b', r: 'c' }) + T(0, -66, 'VOTA LISTA 3', 18, '#fff') + R(-66, 50, 132, 28, 14, '#fff') + T(0, 69, '¡Más bibliotecas!', 14, '#1B4FA0'));
    [[116, 20], [324, 20]].forEach(function (p) { s += C(p[0], p[1], 5, 'url(#lxHo)'); });
    return svg(s + T(116, 238, 'publicidad: vender', 15.5, '#FFD86B') + T(324, 238, 'propaganda: idea', 15.5, '#8FDBFF'), 248, 'Afiche de zapatillas en oferta y afiche de una lista de candidatos');
  };
  // ==== Láminas de Proteínas y Ácidos nucleicos (2026-12-23): N azul, O rojo, C gris, H blanco; A verde, T rosa, G naranja, C celeste, U morado ====
  function pnDefs() {
    return '<defs>' + grad('pnA', '#133F5E', '#0C1226') + grad('pnB', '#4C1A3A', '#160D20') + grad('pnC', '#1C4A2E', '#0B1712') + grad('pnD', '#3A2468', '#120D24') + grad('pnE', '#5A3410', '#1A1012') + grad('enW', '#2FA9E8', '#0B4E80') +
      grad('pnRa', '#FFB9D4', '#C4326F') + grad('pnRb', '#7FD8FF', '#1270A8') + grad('pnRc', '#C9F28A', '#4E9A22') + grad('pnRd', '#D9BFFF', '#6A35C0') + grad('pnRe', '#FFD08A', '#C46A08') + '</defs>';
  }
  function pnPan(x, y, w, h, c, g) { return R(x, y, w, h, 18, 'url(#' + g + ')', ' stroke="' + c + '" stroke-opacity=".6" stroke-width="2"'); }
  function pnRuta(n, f) { var o = [], i; for (i = 0; i <= n; i++) o.push(f(i / n)); return o; }
  function pnD(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L'); }
  // cadena de aminoácidos: bolitas de varios colores unidas
  function perlas(p, r, cs) { cs = cs || ['Az', 'Na', 'Ro', 'Ve', 'Mo', 'Or']; return D(pnD(p), 0, '#E9E4FF', r * .55) + p.map(function (q, i) { return esfera(q[0], q[1], r, cs[(i * 5 + (i >> 2)) % cs.length]); }).join(''); }
  // hélice alfa como cinta: horizontal, desde (x,y), largo l, n vueltas
  function resorte(x, y, l, am, n, osc, med, luz, w) {
    var a = '', b = '', k, f = function (t) { return [x + l * t + am * .32 * Math.sin(2 * Math.PI * n * t), y - am * Math.cos(2 * Math.PI * n * t)]; }; w = w || 11;
    for (k = 0; k < n; k++) {
      var p = pnRuta(14, function (t) { return f((k + t * .5) / n); }), q = pnRuta(14, function (t) { return f((k + .5 + t * .5) / n); });
      a += D(pnD(q), 0, '#0A0D20', w + 2) + D(pnD(q), 0, osc, w); b += D(pnD(p), 0, '#0A0D20', w + 3) + D(pnD(p), 0, med, w) + G('translate(-1.5 -1)', D(pnD(p.slice(2, 12)), 0, luz, w * .26, ' stroke-opacity=".8"'));
    }
    return a + b;
  }
  // flecha plegada (lámina beta): d = 1 hacia la derecha, -1 hacia la izquierda
  function plegada(x, y, l, d, c1, c2) {
    var n = 6, s = '', i, dx = (l - 26) / n, X = function (v) { return (d > 0 ? x + v : x + l - v).toFixed(1); };
    for (i = 0; i < n; i++) { var u = i % 2 ? 7 : -7, v = -u; s += D('M' + X(i * dx) + ' ' + (y + u - 8) + 'L' + X((i + 1) * dx) + ' ' + (y + v - 8) + 'V' + (y + v + 8) + 'L' + X(i * dx) + ' ' + (y + u + 8) + 'Z', i % 2 ? c1 : c2, '#0A0D20', 1.2); }
    return s + D('M' + X(n * dx) + ' ' + (y - 24) + 'L' + X(l) + ' ' + (y - 5) + 'L' + X(n * dx) + ' ' + (y + 10) + 'Z', c2, '#0A0D20', 1.2);
  }
  // proteína plegada en ovillo, centrada en (x,y)
  function ovillo(x, y, k, osc, med, luz) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(3, 50, 46, 7, '#000', ' fill-opacity=".35"') + ['M-46 20C-60 -10 -34 -44 -6 -38C24 -32 6 -4 -14 -8C-40 -12 -34 24 -10 20', 'M-10 20C16 16 12 -18 34 -22C58 -24 56 12 36 14C14 16 22 -30 2 -44', 'M36 14C52 30 26 48 6 40C-12 32 -30 50 -42 36C-50 26 -30 6 -20 8'].map(function (d) { return D(d, 0, '#0A0D20', 17) + tubo(d, 14, osc, med, luz); }).join(''));
  }
  function hemo(x, y, r) { return G('translate(' + x + ' ' + y + ') rotate(-20)', E(0, 0, r, r * .62, '#7A0C1C', ' stroke="#FFB3BC" stroke-width="1.5"') + esfera(0, 0, r * .34, 'Na')); }
  function hemoglobina(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(2, 60, 56, 8, '#000', ' fill-opacity=".35"') + [[-27, -25, 'Ho'], [27, -25, 'Ro'], [-27, 27, 'Ro'], [27, 27, 'Ho']].map(function (p) { return esfera(p[0], p[1], 31, p[2]) + D('M' + (p[0] - 20) + ' ' + (p[1] + 6) + 'q8 -20 20 -8t18 -8M' + (p[0] - 14) + ' ' + (p[1] + 18) + 'q12 -10 26 -4', 0, '#fff', 3, ' stroke-opacity=".28"') + hemo(p[0] + 2, p[1] + 2, 11); }).join('')); }
  function letraCol(b) { return { A: 'c', T: 'a', G: 'e', C: 'b', U: 'd' }[b]; }
  var TI = '#120E22';
  // base con su letra (bloque)
  function pnBase(x, y, w, h, b, t) { return R(x - w / 2, y - h / 2, w, h, 5, 'url(#pnR' + letraCol(b) + ')', ' stroke="#0E1024" stroke-width="1.5"') + (t ? T(x, y + t * .36, b, t, TI) : ''); }

  // 1 hemoglobina · 2 anticuerpo · 3 colágeno · 4 queratina
  LAM.proteformas = function (N) {
    var s = paneles(4, 186, [['#5A1626', '#180A12'], ['#14506B', '#081C2C'], ['#6B4212', '#1E1206'], ['#3A2468', '#120D24']], function (k) {
      var h = '', i, j;
      if (k === 0) return hemoglobina(108, 104, 1) + T(174, 176, 'hemo', 13, '#FFC06B') + D('M160 164L142 140', 0, '#FFC06B', 2);
      if (k === 1) {
        [-1, 1].forEach(function (d) {
          h += tubo('M' + (108 + d * 9) + ' 160V104L' + (108 + d * 44) + ' 58', 15, '#33156F', '#8A55DD', '#E3CBFF') + tubo('M' + (108 + d * 27) + ' 106L' + (108 + d * 60) + ' 63', 12, '#0A4A78', '#1CB0F6', '#D3F2FF');
          h += esfera(108 + d * 64, 44, 11, 'Na') + [0, 1, 2, 3, 4, 5].map(function (q) { var a = q * Math.PI / 3; return D('M' + (108 + d * 64 + 10 * Math.cos(a)) + ' ' + (44 + 10 * Math.sin(a)) + 'l' + 5 * Math.cos(a) + ' ' + 5 * Math.sin(a), 0, '#FFC06B', 3); }).join('');
        });
        return h + D('M102 112H114M102 122H114', 0, '#FFE066', 3) + T(108, 178, 'atrapa al antígeno', 13, '#FFC06B');
      }
      if (k === 2) {
        var cs = [['#8A4200', '#FF9600', '#FFE2B0'], ['#8E1F52', '#FF5FA2', '#FFD6E8'], ['#8A5E00', '#FFC21A', '#FFF6C2']], tr = [];
        for (j = 0; j < 3; j++) for (i = 0; i < 20; i++) { (function (j, i) { var f = function (t) { var a = t * 5 * Math.PI + j * 2 * Math.PI / 3; return [16 + 184 * t, 102 - 22 * Math.sin(a), Math.cos(a)]; }; tr.push({ z: f((i + .5) / 20)[2], p: pnRuta(5, function (u) { return f((i + u) / 20); }), c: cs[j] }); })(j, i); }
        tr.sort(function (a, b) { return a.z - b.z; });
        return tr.map(function (q) { return D(pnD(q.p), 0, q.c[0], 15) + D(pnD(q.p), 0, q.z < -.3 ? q.c[0] : q.c[1], 12) + (q.z > .2 ? G('translate(-1 -3)', D(pnD(q.p), 0, q.c[2], 2.6, ' stroke-opacity=".75"')) : ''); }).join('') + T(108, 160, 'triple hélice', 13.5, '#FFD86B');
      }
      [0, 1, 2].forEach(function (q) { var d = 'M' + (18 + q * 15) + ' ' + (146 + q * 3) + 'C' + (34 + q * 16) + ' ' + (122 + q * 3) + ' ' + (28 + q * 16) + ' 88 ' + (52 + q * 17) + ' ' + (52 + q * 2); h += tubo(d, 13, '#33180C', ['#7A4526', '#8F5530', '#6B3A1E'][q], '#D9A77E', 5); });
      return h + G('rotate(-24 150 110)', resorte(116, 98, 78, 13, 5, '#0A4A78', '#1CB0F6', '#D3F2FF', 6) + resorte(116, 128, 78, 13, 5, '#1D5A10', '#4EB02A', '#D5F7A8', 6)) + T(60, 168, 'cabello', 13.5, '#F0C8A6') + T(156, 168, 'hélices alfa', 13.5, '#8FDBFF');
    });
    return svg(s + L(N, 0, 110, 24) + L(N, 1, 330, 24) + L(N, 2, 110, 216) + L(N, 3, 330, 216), 386, 'Hemoglobina y anticuerpo, proteínas globulares; colágeno y queratina, proteínas fibrosas');
  };

  // Aminoácido en bolitas: centro (x,y) en el carbono alfa; q.oh y q.h: si conserva –OH y –H; q.r: color del radical; q.m marca lo que reacciona
  function aaMol(x, y, q) {
    var s = D('M' + (x - 36) + ' ' + y + 'H' + (x + 36) + 'M' + x + ' ' + y + 'V' + (y + 34), 0, '#8FA3C8', 5) + D('M' + (x + 33) + ' ' + y + 'V' + (y - 28) + 'M' + (x + 39) + ' ' + y + 'V' + (y - 28), 0, '#8FA3C8', 3.5);
    if (q.oh) s += D('M' + (x + 36) + ' ' + y + 'H' + (x + 78), 0, '#8FA3C8', 5);
    if (q.h) s += D('M' + (x - 36) + ' ' + y + 'H' + (x - 64), 0, '#8FA3C8', 5);
    s += D('M' + (x - 36) + ' ' + y + 'V' + (y - 24), 0, '#8FA3C8', 4) + esfera(x - 36, y - 25, 7, 'Ap');
    if (q.m === 'oh') s += R(x + 48, y - 17, 46, 34, 14, '#0A4A78', ' class="pulso" stroke="#7FD8FF" stroke-width="2"');
    if (q.m === 'h') s += R(x - 80, y - 14, 28, 28, 13, '#0A4A78', ' class="pulso" stroke="#7FD8FF" stroke-width="2"');
    if (q.oh) s += esfera(x + 62, y, 10, 'Sa') + esfera(x + 80, y, 7, 'Ap');
    if (q.h) s += esfera(x - 66, y, 7, 'Ap');
    return s + esfera(x - 36, y, 13, 'Az') + T(x - 36, y + 5, 'N', 13, '#fff') + esfera(x, y, 12, 'Ca') + T(x, y + 4.5, 'C', 12, '#fff') + esfera(x + 36, y, 12, 'Ca') + T(x + 36, y + 4.5, 'C', 12, '#fff') + esfera(x + 36, y - 31, 10, 'Sa') + T(x + 36, y - 27, 'O', 11, '#fff') + esfera(x, y + 38, 14, q.r) + T(x, y + 43, q.t || 'R', 13, TI);
  }
  // 1 carbono alfa · 2 amino · 3 carboxilo · 4 hidrógeno · 5 cadena lateral
  LAM.aminoacido = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 312, AZ, 'pnA');
    s += E(98, 168, 66, 64, '#1CB0F6', ' fill-opacity=".16"') + E(342, 168, 70, 72, '#FF5A6A', ' fill-opacity=".15"') + E(220, 262, 48, 42, '#B98CFF', ' fill-opacity=".20"');
    s += D('M108 168H330M220 168V80M220 168V262M108 168L70 128M108 168L70 208M330 168L372 206H396', 0, '#8FA3C8', 8) + D('M326 164L362 120M334 171L370 127', 0, '#8FA3C8', 5);
    s += esfera(108, 168, 28, 'Az') + T(108, 176, 'N', 24, '#fff') + esfera(68, 126, 14, 'Ap') + T(68, 131, 'H', 14, TI) + esfera(68, 210, 14, 'Ap') + T(68, 215, 'H', 14, TI);
    s += esfera(220, 168, 30, 'Ca') + T(220, 176, 'Cα', 22, '#fff') + esfera(220, 84, 15, 'Ap') + T(220, 89, 'H', 15, TI) + esfera(324, 168, 26, 'Ca') + T(324, 176, 'C', 22, '#fff');
    s += esfera(368, 121, 21, 'Sa') + T(368, 128, 'O', 18, '#fff') + esfera(372, 208, 21, 'Sa') + T(372, 215, 'O', 18, '#fff') + esfera(402, 212, 12, 'Ap') + T(402, 217, 'H', 13, TI) + esfera(220, 262, 32, 'Mo') + T(220, 272, 'R', 28, '#fff');
    [['Glicina', 'R = H', 'Ap', LI], ['Alanina', 'R = CH₃', 'Ca', NA], ['Cisteína', 'R = CH₂–SH', 'Or', RO]].forEach(function (p, i) { var x = 2 + i * 147; s += pnPan(x, 322, 142, 74, p[3], 'pnD') + esfera(x + 24, 359, 14, p[2]) + T(x + 90, 354, p[0], 15, '#fff') + T(x + 90, 376, p[1], 13.5, p[3]); });
    return svg(s + L(N, 0, 100, 268, 204, 188) + L(N, 1, 82, 74, 100, 142) + L(N, 2, 356, 60, 330, 146) + L(N, 3, 220, 28, 220, 70) + L(N, 4, 350, 284, 250, 268), 398, 'Aminoácido: carbono alfa unido a grupo amino, carboxilo, hidrógeno y cadena lateral (grupo R); abajo, la cadena lateral de glicina, alanina y cisteína');
  };
  // 1 condensación · 2 enlace peptídico · 3 agua · 4 hidrólisis · 5 aminoácidos
  LAM.peptidico = function (N) {
    function mas(x, y) { return T(x, y + 8, '+', 26, '#fff'); }
    function baja(y, t) { return D('M220 ' + y + 'v18', 0, '#fff', 4) + punta(220, y + 26, 90, '#fff') + (t ? T(240, y + 18, t, 13.5, '#FFD86B', 'start') : ''); }
    function dip(x, y, c) { return D('M' + (x + 36) + ' ' + y + 'H' + (x + 72), 0, c, 8) + aaMol(x, y, { h: 1, r: 'Na', t: 'R₁' }) + aaMol(x + 108, y, { oh: 1, r: 'Ve', t: 'R₂' }) + R(x + 19, y - 47, 70, 66, 16, c, ' class="pulso" fill-opacity=".14" stroke="' + c + '" stroke-width="2.5"'); }
    function dos(y, m) { return aaMol(104, y, { h: 1, oh: 1, r: 'Na', t: 'R₁', m: m && 'oh' }) + aaMol(332, y, { h: 1, oh: 1, r: 'Ve', t: 'R₂', m: m && 'h' }); }
    var s = pnDefs() + pnPan(2, 2, 436, 324, LI, 'pnA') + pnPan(2, 334, 436, 324, NA, 'pnB');
    s += dos(92, 1) + mas(222, 92) + T(104, 164, 'aminoácido 1', 13, '#FFC06B') + T(332, 164, 'aminoácido 2', 13, '#B5F08A') + baja(152);
    s += dip(98, 234, RO) + mas(326, 238) + agua(376, 236);
    s += dip(98, 426, RO) + mas(326, 426) + agua(376, 424) + baja(484, 'proteasa') + dos(568);
    return svg(s + L(N, 0, 220, 24) + L(N, 1, 152, 309, 152, 252) + L(N, 2, 376, 296, 376, 260) + L(N, 3, 220, 356) + L(N, 4, 220, 636), 660, 'Condensación: dos aminoácidos forman un dipéptido y sale agua. Hidrólisis: el agua rompe el enlace peptídico');
  };
  // Zigzag: 0 primaria · 1 secundaria · 2 terciaria · 3 cuaternaria, cada una con sus enlaces señalados
  LAM.niveles = function (N, _h, k) {
    k = k || 0; var s = '', LZ = '#4CC4FF', gp = ['pnA', 'pnD', 'pnE', 'pnB'], cs = ['Na', 'Az', 'Ro', 'Ve', 'Or', 'Mo'];
    function pide(x, y, x2, y2, t, c, an) { return D('M' + x + ' ' + y + 'L' + x2 + ' ' + y2, 0, c, 2.2) + C(x2, y2, 4.5, c, ' stroke="#0E1024" stroke-width="1.5" class="pulso"') + T(x, y + (an ? 20 : -7), t, 15.5, c); }
    if (k === 0) {
      var aa = ['Met', 'Gli', 'Val', 'Lis', 'Cis', 'Tre', 'Glu', 'Ser', 'His', 'Ala', 'Leu', 'Pro', 'Fen'], q = aa.map(function (a, n) { return n < 6 ? [52 + n * 62, 104] : [n === 6 ? 398 : 362 - (n - 7) * 62, n === 6 ? 146 : 186]; });
      s = D('M52 104H362L398 146L362 186H52', 0, '#A9A3C8', 9) + aa.map(function (a, n) { return esfera(q[n][0], q[n][1], 23, cs[n * 5 % 6]) + T(q[n][0], q[n][1] + 5.5, a, 15.5, TI); }).join('') + pide(145, 44, 145, 104, 'enlace peptídico', '#FFC06B') + T(52, 68, 'inicio (–NH₂)', 13.5, '#8FDBFF') + T(52, 231, 'fin (–COOH)', 13.5, '#FF9CA6');
    }
    if (k === 1) {
      s = resorte(24, 112, 176, 40, 5, '#0A4A78', '#1CB0F6', '#D3F2FF', 17) + [0, 1, 2, 3].map(function (n) { return D('M' + (52 + n * 35) + ' 92v40', 0, '#FF9CC8', 3.4, ' stroke-dasharray="1 7"'); }).join('');
      s += [66, 112, 158].map(function (y, n) { return (n < 2 ? [0, 1, 2, 3].map(function (z) { return D('M' + (262 + z * 38) + ' ' + (y + 12) + 'v22', 0, '#FF9CC8', 3.4, ' stroke-dasharray="1 7"'); }).join('') : '') + plegada(238, y, 178, n % 2 ? -1 : 1, '#2C7A18', '#9BE05A'); }).join('');
      s += D('M196 212L122 134M244 212L300 138', 0, '#FF9CC8', 2) + T(220, 230, 'puentes de hidrógeno', 15.5, '#FF9CC8') + T(108, 38, 'hélice alfa', 17, '#8FDBFF') + T(328, 38, 'lámina beta', 17, '#B5F08A');
    }
    if (k === 2) {
      s = tubo('M22 58C70 34 120 66 170 52S300 34 372 50C432 66 424 118 370 120C300 124 250 108 190 122S90 108 58 124C16 146 30 196 76 196C130 200 170 184 226 198S350 186 420 204', 17, '#6B3A00', '#FFC06B', '#FFF0CF');
      s += D('M104 62V108', 0, '#FFE066', 6) + esfera(104, 72, 10, 'Or') + esfera(104, 100, 10, 'Or') + T(104, 76, 'S', 12, TI) + T(104, 104, 'S', 12, TI) + T(122, 84, 'disulfuro', 15.5, '#FFC06B', 'start') + T(122, 101, 'Cis con Cis', 13.5, '#fff', 'start');
      s += esfera(270, 66, 12, 'Az') + T(270, 71, '–', 17, '#fff') + esfera(270, 98, 12, 'Sa') + T(270, 104, '+', 17, '#fff') + T(290, 80, 'iónico', 15.5, '#FF9CA6', 'start') + T(290, 97, 'Asp – con Lis +', 13.5, '#fff', 'start');
      s += D('M104 130V184', 0, LZ, 4.5, ' stroke-dasharray="1 9"') + esfera(104, 130, 7, 'Ap') + esfera(104, 184, 7, 'Sa') + T(120, 154, 'puente de H', 15.5, '#8FDBFF', 'start') + T(120, 171, 'Ser con Asn', 13.5, '#fff', 'start');
      s += [[262, 134], [280, 142], [262, 154], [281, 164], [263, 176], [282, 184]].map(function (c) { return esfera(c[0], c[1], 11.5, 'Ca'); }).join('') + T(302, 154, 'hidrofóbicas', 15.5, '#D9BFFF', 'start') + T(302, 171, 'Val, Leu, Fen', 13.5, '#fff', 'start');
      s += T(220, 236, 'enlaces entre grupos R', 14.5, '#FFC06B');
    }
    if (k === 3) s = hemoglobina(220, 122, 1.42) + T(116, 74, 'α₁', 20, '#fff') + T(324, 74, 'β₁', 20, '#fff') + T(116, 184, 'β₂', 20, '#fff') + T(324, 184, 'α₂', 20, '#fff') + pide(386, 122, 292, 98, 'protómero', '#FFC06B', 'middle') + pide(56, 122, 180, 92, 'grupo hemo', '#8FDBFF', 'middle') + T(220, 238, 'Hemoglobina: 4 cadenas unidas', 14.5, '#D9BFFF');
    return svg(pnDefs() + pnPan(2, 2, 436, 246, CO[k], gp[k]) + s, 250, 'Estructura ' + (N[k] || '') + ' de las proteínas con sus enlaces');
  };
  LAM.niveles.zigzag = true;
  function llama(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -34C6 -16 24 -8 22 12C20 28 8 34 0 34C-10 34 -22 26 -22 10C-22 -2 -14 -6 -12 -18C-6 -14 -4 -8 -4 -4C2 -12 2 -22 0 -34Z', 'url(#lxCg)', '#8E2F0A', 1.5) + D('M1 -6C4 4 13 8 11 18C10 26 5 30 0 30C-6 30 -11 25 -10 17C-9 10 -2 6 1 -6Z', 'url(#lxOr)')); }
  function limon(x, y, k) { var i, h = E(2, 26, 24, 5, '#000', ' fill-opacity=".35"') + C(0, 0, 25, 'url(#lxPc)', ' stroke="#2A650C" stroke-width="1.5"') + C(0, 0, 21, '#F4FFDD') + C(0, 0, 18.5, '#CDEB8B'); for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; h += D('M0 0L' + (18.5 * Math.cos(a)).toFixed(1) + ' ' + (18.5 * Math.sin(a)).toFixed(1), 0, '#F4FFDD', 2.4); } return G('translate(' + x + ' ' + y + ') scale(' + k + ')', h + C(0, 0, 3, '#F4FFDD') + D('M-12 -12Q-5 -17 3 -16', 0, '#fff', 2.5, ' stroke-opacity=".8"')); }
  // 1 nativa · 2 calor o ácido · 3 desnaturalizada · 4 enlaces peptídicos · 5 renaturalización
  LAM.desnatura = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 336, NA, 'pnE');
    var ov = pnRuta(40, function (t) { var a = t * 5.4 * Math.PI, r = 4 + 48 * Math.sqrt(t) * (.55 + .45 * t); return [98 + r * Math.cos(a) * 1.05, 122 + r * Math.sin(a) * .86]; });
    s += E(100, 176, 62, 8, '#000', ' fill-opacity=".4"') + perlas(ov, 9) + T(98, 206, 'con forma', 14, '#B5F08A');
    s += llama(200, 104, .95) + limon(250, 110, .95) + flecha('M176 158H268', '#FF9C6A') + punta(280, 158, 0, '#FF9C6A');
    var es = pnRuta(40, function (t) { return [298 + 124 * t, 166 - 46 * Math.sin(t * 6.8)]; });
    s += perlas(es, 9) + T(362, 262, 'sin forma', 14, '#FF9CA6');
    s += flecha('M300 226C260 258 200 258 152 226', '#8FDBFF') + punta(146, 221, 218, '#8FDBFF');
    s += R(16, 286, 176, 42, 14, '#120E22', ' stroke="#8B84B3" stroke-width="2"') + D('M36 307H172', 0, '#E9E4FF', 7) + [0, 1, 2, 3, 4].map(function (k) { return esfera(36 + k * 34, 307, 12, ['Az', 'Na', 'Ro', 'Ve', 'Mo'][k]); }).join('');
    return svg(s + L(N, 0, 98, 28, 98, 76) + L(N, 1, 226, 62) + L(N, 2, 350, 28, 326, 112) + L(N, 3, 330, 307, 156, 307) + L(N, 4, 226, 270, 226, 250), 340, 'Una proteína plegada pierde su forma con calor o ácido; los enlaces peptídicos siguen enteros');
  };
  function hoz(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', D('M-19 6C-14 -12 10 -15 20 -1C8 -5 -6 -2 -19 6Z', '#4A0510', '#4A0510', 3, ' transform="translate(1 3)"') + D('M-19 6C-14 -12 10 -15 20 -1C8 -5 -6 -2 -19 6Z', 'url(#lxSa)', '#7A0C1C', 1.4) + D('M-12 -2C-6 -9 4 -10 11 -6', 0, '#FFC4CC', 2, ' stroke-opacity=".85"')); }
  // 1 glóbulo normal · 2 glutámico · 3 valina · 4 glóbulo en hoz · 5 capilar tapado
  LAM.falciforme = function (N) {
    var s = pnDefs() + pnPan(2, 2, 215, 214, LI, 'pnA') + pnPan(223, 2, 215, 214, RO, 'pnB');
    function sec(x, m, c) { return D('M' + x + ' 138h168', 0, '#E9E4FF', 5) + ['Val', 'His', 'Leu', 'Tre', 'Pro', m, 'Glu'].map(function (a, k) { var on = k === 5; return C(x + k * 28, 138, on ? 15 : 12.5, on ? 'url(#lx' + c + ')' : 'url(#lxAo)', on ? ' class="pulso" stroke="#fff" stroke-width="2"' : '') + T(x + k * 28, 142, a, 11, on ? TI : '#fff') + T(x + k * 28, 118, k + 1, 11, on ? '#fff' : GR); }).join(''); }
    s += globulo(74, 76, 2.1, -8) + globulo(146, 78, 2.1, 12) + sec(26, 'Glu', 'Ve') + hoz(290, 78, 1.75, -14) + hoz(368, 80, 1.75, 20) + sec(247, 'Val', 'Na');
    s += R(2, 224, 436, 178, 18, '#1A0A12', ' stroke="#FF5A6A" stroke-opacity=".6" stroke-width="2"');
    s += D('M4 270C120 262 150 292 230 294C320 296 340 266 436 262V376C340 372 320 344 230 344C150 344 120 374 4 368Z', '#E58A8F', '#6E1626', 7) + D('M4 279C120 272 152 301 230 302C320 304 340 276 436 271V367C340 362 320 336 230 336C152 336 120 364 4 359Z', 'url(#lxVn)');
    s += globulo(30, 300, 1, 10) + globulo(38, 340, 1, -14) + globulo(82, 320, 1, 30) + hoz(124, 302, 1, 20) + hoz(134, 338, 1, -30) + hoz(172, 312, 1.05, 60) + hoz(178, 334, 1, 8) + hoz(206, 316, 1.1, -50) + hoz(230, 326, 1.1, 14) + hoz(240, 308, 1, 60) + globulo(392, 318, .9, 20);
    s += T(338, 324, 'poco O₂', 14, '#FFC4CC');
    return svg(s + L(N, 0, 110, 28, 86, 58) + L(N, 1, 110, 190, 166, 156) + L(N, 2, 330, 190, 387, 156) + L(N, 3, 330, 28, 306, 60) + L(N, 4, 220, 246, 222, 300), 404, 'Glóbulo rojo normal con glutámico en la posición 6 y glóbulo en hoz con valina, que tapa el capilar');
  };
  // enzima con su hueco arriba; centro (x,y); m = 1 deformada
  function enz(x, y, k, m) {
    var d = m ? 'M-62 -6C-66 -30 -44 -42 -26 -38L-14 -16L-2 -30L10 -14L22 -36C46 -44 66 -26 62 0C60 34 34 50 0 50C-34 50 -58 32 -62 -6Z' : 'M-62 -6C-66 -32 -46 -44 -30 -40V-10H-4V6H26V-40C50 -44 66 -28 62 0C60 34 34 50 0 50C-34 50 -58 32 -62 -6Z';
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(2, 54, 50, 7, '#000', ' fill-opacity=".35"') + G('translate(0 4)', D(d, '#0B3A20', '#0B3A20', 2)) + D(d, 'url(#lxVe)', '#1D5A10', 2) + D('M-54 -10C-54 -26 -46 -34 -38 -34M36 -34C46 -34 54 -24 55 -12', 0, '#F0FFDC', 4, ' stroke-opacity=".8"') + D('M-40 14C-28 28 -10 18 2 28S34 32 42 16', 0, '#1D5A10', 3, ' stroke-opacity=".5"'));
  }
  function sus(x, y, k, p) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', (p !== 2 ? D('M-27 -24H-1V2H-1V7H-27Z', 'url(#lxNa)', '#8A4200', 2) : '') + (p !== 1 ? D('M-1 -24H23V22H-1Z', 'url(#lxOr)', '#9A5E00', 2) : '') + (p !== 2 ? D('M-22 -18H-8', 0, '#fff', 3, ' stroke-opacity=".7"') : '')); }
  // 1 sitio activo · 2 sustrato · 3 complejo E–S · 4 productos · 5 enzima libre
  LAM.enzima = function (N) {
    var s = pnDefs() + paneles(4, 206, [['#133F5E', '#0C1226'], ['#1C4A2E', '#0B1712'], ['#3A2468', '#120D24'], ['#5A3410', '#1A1012']], function (k) {
      if (k === 0) return enz(108, 134, .86) + sus(108, 74, .82) + D('M108 97v6', 0, '#fff', 3.5) + punta(108, 110, 90, '#fff');
      if (k === 1) return C(108, 124, 74, '#FFE066', ' class="pulso" fill-opacity=".13"') + sus(108, 119, .92) + enz(108, 138, .92);
      if (k === 2) return enz(66, 146, .62) + sus(140, 92, .85, 1) + sus(168, 134, .85, 2) + flecha('M84 106C92 92 100 88 110 88', '#fff') + flecha('M102 128H142', '#fff');
      return enz(108, 132, .92) + D('M174 176C196 150 196 96 172 72', 0, '#7BE03A', 4, ' stroke-dasharray="7 8"') + punta(168, 67, 228, '#7BE03A') + T(98, 198, 'vuelve a empezar', 13, '#B5F08A');
    });
    s += C(220, 104, 14, '#fff') + punta(222, 104, 0, '#100C22') + C(220, 316, 14, '#fff') + punta(222, 316, 0, '#100C22') + C(220, 211, 14, '#fff') + punta(218, 213, 135, '#100C22');
    return svg(s + L(N, 0, 80, 190, 102, 132) + L(N, 1, 110, 26, 108, 60) + L(N, 2, 330, 26) + L(N, 3, 110, 238) + L(N, 4, 330, 238), 424, 'El sustrato entra al sitio activo, se forma el complejo enzima-sustrato, salen los productos y la enzima queda libre');
  };
  // 1 temperatura óptima · 2 desnaturalización · 3 pepsina · 4 amilasa · 5 tripsina
  LAM.factores = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 206, NA, 'pnE') + pnPan(2, 216, 436, 218, AZ, 'pnA');
    function ejes(y, t, m) { return D('M44 ' + (y - 122) + 'V' + y + 'H424', 0, '#C9D3EE', 3) + m.map(function (q) { return D('M' + q[0] + ' ' + y + 'v5', 0, '#C9D3EE', 3) + T(q[0], y + 20, q[1], 13, '#fff'); }).join('') + G('translate(28 ' + (y - 58) + ') rotate(-90)', T(0, 0, 'velocidad', 13, '#C9D3EE')) + T(408, y - 8, t, 13, '#C9D3EE', 'end'); }
    var d = 'M44 164C110 160 170 128 214 84C232 66 246 58 258 58C280 58 288 110 304 150C308 160 314 165 326 166';
    s += D(d + 'H44Z', '#FF9600', 0, 0, ' fill-opacity=".22"') + ejes(168, '', [[44, '0'], [151, '20'], [258, '37'], [390, '60 °C']]) + D(d, 0, '#0A0D20', 9) + D(d, 0, '#FF9600', 5) + D('M258 58V168', 0, LI, 2.5, ' stroke-dasharray="4 6"') + G('translate(80 122) scale(.8)', D('M0 -20V20M-17 -10L17 10M-17 10L17 -10', 0, '#8FDBFF', 4)) + llama(398, 120, .62);
    function cam(c, w, col) { var x = 44 + c * 27; return 'M' + (x - w) + ' 392C' + (x - w * .5) + ' 390 ' + (x - w * .42) + ' 298 ' + x + ' 298S' + (x + w * .5) + ' 390 ' + (x + w) + ' 392'; }
    [[2, 52, '#FF5FA2'], [7, 62, '#FF9600'], [8, 62, '#B98CFF']].forEach(function (q) { var p = cam(q[0], q[1]); s += D(p + 'Z', q[2], 0, 0, ' fill-opacity=".20"') + D(p, 0, '#0A0D20', 8) + D(p, 0, q[2], 4.5); });
    s += ejes(396, '', [0, 2, 4, 6, 7, 8, 10, 12, 14].map(function (v) { return [44 + v * 27, v]; })) + T(408, 382, 'pH', 14, '#C9D3EE', 'end');
    return svg(s + L(N, 0, 150, 28, 256, 56) + L(N, 1, 350, 28, 290, 112) + L(N, 2, 104, 254, 98, 296) + L(N, 3, 218, 254, 233, 296) + L(N, 4, 350, 254, 262, 296), 436, 'Velocidad de una enzima según la temperatura, con máximo a 37 grados, y según el pH: pepsina 2, amilasa 7 y tripsina 8');
  };
  // 1 sin inhibidor · 2 competitivo · 3 no competitivo
  LAM.inhibidores = function (N) {
    var s = pnDefs(), i;
    function no(x, y) { return C(x, y, 15, '#D8263C', ' stroke="#fff" stroke-width="2.5"') + D('M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10', 0, '#fff', 3.5); }
    for (i = 0; i < 3; i++) s += pnPan(2, 2 + i * 164, 436, 158, CO[i], ['pnC', 'pnA', 'pnB'][i]);
    s += sus(110, 82, .8) + enz(110, 98, .8) + D('M192 96h34', 0, '#fff', 4) + punta(236, 96, 0, '#fff') + sus(296, 96, .85, 1) + sus(344, 96, .85, 2) + T(320, 146, 'hay productos', 14, '#B5F08A');
    s += G('translate(0 164)', G('translate(110 82) scale(.8)', D('M-27 -24H23V22H-1V7H-27Z', 'url(#lxSa)', '#5E0815', 2) + D('M-20 -18H12', 0, '#fff', 3, ' stroke-opacity=".6"')) + enz(110, 98, .8) + sus(226, 66, .8) + no(178, 66) + T(318, 78, 'el sustrato', 14, '#fff') + T(318, 98, 'no puede entrar', 14, '#fff') + T(318, 128, 'más sustrato: lo vence', 13.5, '#8FDBFF'));
    s += G('translate(0 328)', enz(110, 98, .8, 1) + G('translate(54 124)', D('M-15 -9L4 -15L16 0L2 14L-14 9Z', 'url(#lxMo)', '#33156F', 2)) + sus(226, 66, .8) + no(178, 66) + T(318, 78, 'el sitio activo', 14, '#fff') + T(318, 98, 'cambió de forma', 14, '#fff') + T(318, 128, 'más sustrato: no ayuda', 13.5, '#FF9CC8'));
    return svg(s + L(N, 0, 318, 28) + L(N, 1, 318, 192) + L(N, 2, 318, 356), 490, 'Enzima sin inhibidor, con inhibidor competitivo en el sitio activo y con inhibidor no competitivo en otro sitio');
  };

  function pnPent(x, y, r, g, t) { var p = [], i; for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([x + r * Math.cos(a), y + r * .92 * Math.sin(a)]); } return G('translate(0 ' + r * .16 + ')', D(pnD(p) + 'Z', '#0A1322', '#0A1322', 2)) + D(pnD(p) + 'Z', 'url(#pnR' + g + ')', '#0E1024', 2) + D('M' + (x - r * .62) + ' ' + (y - r * .18) + 'L' + x + ' ' + (y - r * .72), 0, '#fff', r * .1, ' stroke-opacity=".7"') + (t ? T(x, y + 6, t, 14, TI) : ''); }
  function pnFos(x, y, r, t) { return esfera(x, y, r, 'Na') + T(x, y + r * .38, t || 'P', r * 1.05, '#fff'); }
  // 1 fosfato · 2 pentosa · 3 base · 4 nucleósido · 5 nucleótido
  LAM.nucleotido = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 336, AZ, 'pnA');
    s += R(14, 40, 412, 248, 22, '#fff', ' fill-opacity=".04" stroke="#B98CFF" stroke-width="2.5" stroke-dasharray="8 7"') + R(136, 54, 278, 220, 20, '#FF9600', ' fill-opacity=".08" stroke="#FF9600" stroke-width="2.5" stroke-dasharray="8 7"');
    // enlaces rectos: P–C5′ horizontal, C5′–C4′ vertical, C1′–N9 vertical (la base queda encima); una bolita por carbono
    function car(x, y, n) { return esfera(x, y, 12, 'Ca') + T(x + 1, y + 4.5, n, 12.5, '#fff'); }
    s += '<g transform="translate(0 40)">' + D('M84 104H168.3V149M255.7 149V99', 0, '#8FA3C8', 7) + D('M70 88L52 62M70 120L52 148M56 104H34', 0, '#8FA3C8', 5) + pnFos(78, 104, 25) + esfera(50, 60, 10, 'Sa') + T(50, 64, 'O⁻', 10, '#fff') + esfera(50, 150, 10, 'Sa') + T(50, 154, 'O⁻', 10, '#fff') + esfera(32, 104, 10, 'Sa') + T(32, 108, 'O', 10, '#fff');
    s += pnPent(212, 162, 46, 'e') + esfera(212, 120, 11, 'Sa') + T(212, 124.5, 'O', 12.5, '#fff') + car(255.7, 149, '1′') + car(239, 196, '2′') + car(185, 196, '3′') + car(168.3, 149, '4′') + car(168.3, 104, '5′') + '</g>';
    s += baseMol(302.9, 118, 26, 'A', 1, 1, 1);
    s += [[128, 144, LI, 24, 'enlace fosfoéster'], [255.7, 163, RO, 214, 'enlace β-N-glucosídico']].map(function (p) { return C(p[0], p[1], 7, p[2], ' stroke="#0E1024" stroke-width="2" class="pulso"') + C(p[3], 312, 7, p[2], ' stroke="#0E1024" stroke-width="2"') + T(p[3] + 14, 317, p[4], 14, '#fff', 'start'); }).join('');
    s += '<g transform="translate(0 36)">' + pnPan(2, 310, 215, 126, RO, 'pnB') + pnPan(223, 310, 215, 126, '#7BE03A', 'pnC') + [[52, 'Ap', 'H', TI, 'Desoxirribosa', 'en el ADN', '#FF9CC8'], [273, 'Sa', 'OH', '#fff', 'Ribosa', 'en el ARN', '#B5F08A']].map(function (z) {   // el –H o el –OH sale del vértice C2′
      var x = z[0], cx = x + 20;
      return pnPent(x, 355, 34, 'e') + D('M' + cx + ' 380V412', 0, '#8FA3C8', 5) + [[32.3, 345], [-32.3, 345], [-20, 380]].map(function (c) { return esfera(x + c[0], c[1], 7, 'Ca'); }).join('') + esfera(cx, 380, 10.5, 'Ca') + esfera(x, 325, 8, 'Sa') + T(x, 329, 'O', 9.5, '#fff') + T(cx + 1, 384, '2′', 11.5, '#fff') + '<g class="pulso">' + C(cx, 419, 12.5, 'url(#lx' + z[1] + ')', ' stroke="#fff" stroke-width="2"') + '</g>' + T(cx, 424, z[2], 13, z[3]) + T(x + 98, 362, z[4], 14.5, z[6]) + T(x + 98, 384, z[5], 13.5, '#fff');
    }).join('') + '</g>';
    return svg(s + L(N, 0, 76, 244, 78, 168) + L(N, 1, 212, 271, 212, 216) + L(N, 2, 340, 216, 303, 118) + L(N, 3, 226, 54) + L(N, 4, 110, 26), 474, 'Nucleótido: fosfato, pentosa y base; sin fosfato es un nucleósido. Abajo, desoxirribosa del ADN y ribosa del ARN');
  };
  // base nitrogenada con sus anillos y átomos; p = 1 si lleva imidazol (púrica)
  function baseMol(x, y, r, b, pur, esp, sin) {   // esp = 1: en espejo, con el imidazol a la izquierda; sin = 1: sin la letra
    esp = esp ? -1 : 1;
    var h = [], i, col = { A: ['#C9F28A', '#3E8A1A'], G: ['#FFD08A', '#B45E04'], C: ['#9FE2FF', '#0F6CA6'], T: ['#FFB9D4', '#B32A6C'], U: ['#D9BFFF', '#6A35C0'] }[b];
    for (i = 0; i < 6; i++) h.push([x + esp * r * Math.cos(Math.PI / 2 + i * Math.PI / 3), y + r * Math.sin(Math.PI / 2 + i * Math.PI / 3)]);   // 0 abajo, 1 abajo-izq., 2 arriba-izq., 3 arriba, 4 arriba-der., 5 abajo-der.
    var n = pur ? [2, 0] : [0, 2], ex = { A: [[3, 'NH₂']], G: [[3, 'O'], [1, 'NH₂']], C: [[3, 'NH₂'], [1, 'O']], T: [[3, 'O'], [1, 'O'], [4, 'CH₃']], U: [[3, 'O'], [1, 'O']] }[b], s = '', pp = '';
    if (pur) { var q = [h[4], [h[4][0] + esp * r * .95, h[4][1] - r * .31], [h[4][0] + esp * r * 1.54, y], [h[5][0] + esp * r * .95, h[5][1] + r * .31], h[5]]; pp = D(pnD(q) + 'Z', col[1], '#0A0D20', r * .3) + D(pnD(q) + 'Z', col[1], col[0], r * .15); }
    ex.forEach(function (e) { var dx = h[e[0]][0] - x, dy = h[e[0]][1] - y; s += D('M' + h[e[0]][0] + ' ' + h[e[0]][1] + 'L' + (x + dx * 1.6) + ' ' + (y + dy * 1.6), 0, col[0], r * .15); });
    s += pp + D(pnD(h) + 'Z', col[1], '#0A0D20', r * .3) + D(pnD(h) + 'Z', col[1], col[0], r * .15);
    ex.forEach(function (e) { var dx = h[e[0]][0] - x, dy = h[e[0]][1] - y, X = x + dx * 1.78, Y = y + dy * 1.78; s += e[1] === 'O' ? esfera(X, Y, r * .36, 'Sa') + T(X, Y + r * .16, 'O', r * .44, '#fff') : (e[1] === 'NH₂' ? R(X - r * .66, Y - r * .34, r * 1.32, r * .68, r * .34, 'url(#lxAz)') : R(X - r * .66, Y - r * .34, r * 1.32, r * .68, r * .34, 'url(#lxCa)')) + T(X, Y + r * .17, e[1], r * .5, '#fff'); });
    n.forEach(function (k) { s += esfera(h[k][0], h[k][1], r * .33, 'Az') + T(h[k][0], h[k][1] + r * .15, 'N', r * .42, '#fff'); });
    if (pur) s += [[1], [3]].map(function (k) { return esfera(q[k[0]][0], q[k[0]][1], r * .33, 'Az') + T(q[k[0]][0], q[k[0]][1] + r * .15, 'N', r * .42, '#fff'); }).join('');
    return s + (sin ? '' : T(x, y + r * .26, b, r * .78, '#fff'));
  }
  // 1 adenina · 2 guanina · 3 citosina · 4 timina · 5 uracilo
  LAM.bases = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 210, LI, 'pnC') + pnPan(2, 220, 436, 210, AZ, 'pnD') + D('M220 40V184M147 262V404M293 262V404', 0, '#fff', 2, ' stroke-opacity=".14"');
    s += baseMol(92, 124, 33, 'A', 1) + baseMol(312, 124, 33, 'G', 1) + baseMol(78, 340, 32, 'C') + baseMol(216, 340, 32, 'T') + baseMol(368, 340, 32, 'U');
    s += T(220, 200, 'Púricas: 2 anillos', 15, '#D9F2A0') + T(220, 418, 'Pirimídicas: 1 anillo', 15, '#8FDBFF');
    return svg(s + L(N, 0, 110, 26) + L(N, 1, 330, 26) + L(N, 2, 74, 244) + L(N, 3, 220, 244) + L(N, 4, 366, 244), 432, 'Bases nitrogenadas: adenina y guanina con dos anillos; citosina, timina y uracilo con un anillo');
  };
  // 1 condensación · 2 enlace fosfodiéster · 3 agua · 4 hidrólisis · 5 nucleótidos
  LAM.fosfodiester = function (N) {
    // nucleótido pequeño: fosfato arriba a la izquierda, pentosa y base
    function nu(x, y, b, q) {
      var o = D('M' + (x - 34) + ' ' + (y - 34) + 'V' + (y - 10) + 'L' + (x - 18) + ' ' + y + 'M' + (x + 20) + ' ' + y + 'H' + (x + 44), 0, '#8FA3C8', 5);
      if (q.oh) o += D('M' + (x - 13) + ' ' + (y + 18) + 'V' + (y + 40), 0, '#8FA3C8', 5) + (q.m ? R(x - 32, y + 27, 38, 25, 12, '#0A4A78', ' class="pulso" stroke="#7FD8FF" stroke-width="2"') : '') + T(x - 13, y + 45, 'OH', 14.5, '#fff');
      if (q.h) o += R(x - 80, y - 50, 28, 28, 13, '#0A4A78', ' class="pulso" stroke="#7FD8FF" stroke-width="2"') + D('M' + (x - 54) + ' ' + (y - 36) + 'h14', 0, '#8FA3C8', 4) + T(x - 66, y - 31, 'H', 14.5, '#fff');
      return o + pnFos(x - 34, y - 36, 15) + pnPent(x, y, 24, 'e') + pnBase(x + 62, y, 38, 30, b, 17);
    }
    function di(x, y, c) { return D('M' + (x - 13) + ' ' + (y + 18) + 'V' + (y + 40) + 'L' + (x - 34) + ' ' + (y + 58), 0, c, 7) + nu(x, y, 'A', {}) + nu(x, y + 94, 'G', { oh: 1 }) + R(x - 56, y + 14, 60, 92, 16, c, ' class="pulso" fill-opacity=".13" stroke="' + c + '" stroke-width="2.5"') + T(x + 12, y + 38, '3′', 13, '#fff') + T(x - 6, y + 74, '5′', 13, '#fff'); }
    function des(x, y, m) { return nu(x, y, 'A', { oh: 1, m: m }) + nu(x, y + 118, 'G', { oh: 1, h: m }); }
    var s = pnDefs() + pnPan(2, 2, 436, 300, LI, 'pnA') + pnPan(2, 310, 436, 300, NA, 'pnB');
    s += des(92, 92, 1) + D('M182 150h18', 0, '#fff', 4) + punta(210, 150, 0, '#fff') + di(274, 92, RO) + T(376, 146, '+', 26, '#fff') + agua(406, 142);
    s += di(84, 400, RO) + G('translate(0 0)', agua(182, 446)) + D('M206 446h26', 0, '#fff', 4) + punta(242, 446, 0, '#fff') + T(212, 494, 'nucleasa', 14, '#FFD86B') + des(318, 400);
    // tijera
    s += G('translate(212 514) scale(.9)', D('M-16 -4L16 8M-16 10L16 -4', 0, '#E9E4FF', 4) + C(-20, -7, 6, 'none', ' stroke="#FF9600" stroke-width="4"') + C(-20, 13, 6, 'none', ' stroke="#FF9600" stroke-width="4"'));
    return svg(s + L(N, 0, 220, 24) + L(N, 1, 258, 276, 224, 196) + L(N, 2, 398, 92, 406, 116) + L(N, 3, 220, 332) + L(N, 4, 212, 572, 280, 496), 612, 'Dos nucleótidos se unen por un enlace fosfodiéster entre el carbono 3 y el 5 y sale agua; la nucleasa lo rompe con agua');
  };
  // Doble hélice con bases de colores: centro x, de y0 a y1, amplitud, alto de vuelta
  function adn(x, y0, y1, am, vu, seq, w, giro) {
    var f1 = function (y) { return Math.sin((y - y0) / vu * 2 * Math.PI) * am; }, f2 = function (y) { return Math.sin((y - y0) / vu * 2 * Math.PI + 2.35) * am; }, s = '', at = '', fr = '', y, i = 0, st = vu / 10, par = { A: 'T', T: 'A', G: 'C', C: 'G' };
    [[f1, '#0B4E80', '#1CB0F6', '#D3F2FF', 0], [f2, '#7A2C05', '#FF9600', '#FFE2B0', 2.35]].forEach(function (h) {
      for (y = y0; y < y1 - .1; y += vu / 20) {
        var a = pnRuta(4, function (t) { var Y = Math.min(y1, y + vu / 20 * t); return [x + h[0](Y), Y]; }), del = Math.cos((y + vu / 40 - y0) / vu * 2 * Math.PI + h[4]) > 0, c = D(pnD(a), 0, '#0A0D20', w + 4) , d = D(pnD(a), 0, del ? h[2] : h[1], w) + (del ? G('translate(-1.5 0)', D(pnD(a), 0, h[3], w * .25, ' stroke-opacity=".75"')) : '');
        if (del) fr += '<!---->' + c + '|' + d + '|'; else at += c + '|' + d + '|';
      }
    });
    function capas(t) { var p = t.replace(/<!---->/g, '').split('|'), u = '', v = ''; p.forEach(function (q, k) { if (k % 2) v += q; else u += q; }); return u + v; }
    for (y = y0 + st / 2; y < y1; y += st) { var b = seq[i++ % seq.length], xa = x + f1(y), xb = x + f2(y), m = (xa + xb) / 2; if (Math.abs(xa - xb) > 9) s += D('M' + xa.toFixed(1) + ' ' + y.toFixed(1) + 'H' + m.toFixed(1), 0, { A: '#7BD13A', T: '#FF6FAC', G: '#FFA22B', C: '#4CC3FA' }[b], st * .42, ' style="stroke-linecap:butt"') + D('M' + m.toFixed(1) + ' ' + y.toFixed(1) + 'H' + xb.toFixed(1), 0, { A: '#7BD13A', T: '#FF6FAC', G: '#FFA22B', C: '#4CC3FA' }[par[b]], st * .42, ' style="stroke-linecap:butt"'); }
    var o = capas(at) + s + capas(fr); return giro ? G('rotate(' + giro + ' ' + x + ' ' + (y0 + y1) / 2 + ')', o) : o;
  }
  // 1 esqueleto · 2 par A=T · 3 par G≡C · 4 una vuelta · 5 ancho
  LAM.dobleh = function (N) {
    var s = pnDefs() + fondo(500, '#1B2F5E', '#0A0D20');
    s += adn(108, 50, 410, 52, 180, 'ATGCCATGAC', 11) + T(108, 38, '5′', 14, '#8FDBFF') + T(150, 38, '3′', 14, '#FFC06B') + T(108, 432, '3′', 14, '#8FDBFF') + T(152, 432, '5′', 14, '#FFC06B');
    s += D('M22 140H34M28 140V320M22 320H34', 0, NA, 3) + D('M60 448V460M158 448V460M60 454H158', 0, '#B98CFF', 3);
    function par(y, a, b, n, g) {
      var o = pnPan(212, y, 222, 132, g, 'pnD'), i; o += [[226, a, 1], [420, b, -1]].map(function (q) { return D('M' + q[0] + ' ' + (y + 40) + 'V' + (y + 120), 0, q[2] > 0 ? '#1CB0F6' : '#FF9600', 9) + pnFos(q[0], y + 50, 9) + pnPent(q[0] + q[2] * 8, y + 84, 14, 'e') + pnFos(q[0], y + 118, 9) + D('M' + (q[0] + q[2] * 20) + ' ' + (y + 84) + 'h' + q[2] * 14, 0, '#8FA3C8', 5); }).join('') + pnBase(276, y + 84, 46, 48, a, 24) + pnBase(370, y + 84, 46, 48, b, 24);
      for (i = 0; i < n; i++) o += D('M303 ' + (y + 84 + (i - (n - 1) / 2) * 15) + 'H344', 0, '#fff', 3.5, ' stroke-dasharray="1 7"'); return o;
    }
    s += par(64, 'A', 'T', 2, AZ) + par(212, 'G', 'C', 3, RO) + pnPan(212, 360, 222, 72, LI, 'pnC') + T(323, 390, 'Antiparalelas', 15, '#fff') + T(323, 414, '5′→3′  y  3′←5′', 14, '#D9F2A0');
    return svg(s + L(N, 0, 276, 30, 156, 66) + L(N, 1, 323, 84) + L(N, 2, 323, 232) + L(N, 3, 66, 484, 28, 320) + L(N, 4, 260, 454, 160, 454), 502, 'Doble hélice del ADN con sus medidas; adenina y timina unidas por dos puentes de hidrógeno, guanina y citosina por tres');
  };
  // hebra con bases en fila: dirección hacia abajo (v = 1) o arriba (v = -1)
  function fila(x, y, sec, dx, v, c, h, t) { return sec.split('').map(function (b, i) { return pnBase(x + i * dx + dx / 2, y + v * (h / 2 + 3), dx - 3, h, b, t); }).join('') + D('M' + x + ' ' + y + 'h' + sec.length * dx, 0, '#0A0D20', 9) + D('M' + x + ' ' + y + 'h' + sec.length * dx, 0, c, 6); }
  // ARNt en trébol: (x,y) = centro del trébol; ant = anticodón; aa = [color, nombre]
  function arnt(x, y, k, ant, aa) {
    var d = 'M-7 -66V-26C-16 -22 -20 -20 -26 -22C-52 -34 -66 -6 -48 6C-38 14 -28 4 -20 0C-12 4 -9 10 -9 20V34C-26 42 -24 66 -12 68H12C24 66 26 42 9 34V20C9 10 12 4 20 0C28 4 38 14 48 6C66 -6 52 -34 26 -22C20 -20 16 -22 7 -26V-78';
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D(d, 0, '#0A0D20', 12) + D(d, 0, '#0E7A6E', 8.5) + D(d, 0, '#4DE0CC', 5) + D('M-7 -56H7M-7 -46H7M-7 -36H7M-9 22H9M-9 30H9M-22 -20L-18 -2M-30 -22L-26 2M22 -20L18 -2M30 -22L26 2', 0, '#D5FFF8', 2.6) + (aa ? D('M7 -78V-88', 0, '#4DE0CC', 5) + esfera(7, -98, 16, aa[0]) + T(7, -94, aa[1], 11.5, TI) : '')) + (ant ? ant.split('').map(function (b, i) { return pnBase(x + (i - 1) * 17 * k, y + 76 * k, 15 * k, 19 * k, b, 13 * k); }).join('') : '');
  }
  function ribo(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(4, 74, 78, 8, '#000', ' fill-opacity=".35"') + D('M-84 14C-96 -40 -60 -78 -22 -70C-6 -92 40 -86 52 -64C88 -62 100 -16 84 14C60 24 -60 24 -84 14Z', 'url(#lxMo)', '#33156F', 2.5) + D('M-68 -8C-72 -40 -48 -60 -26 -56M-2 -70C12 -76 32 -72 40 -60', 0, '#fff', 5, ' stroke-opacity=".45"') + D('M-40 -20q14 -18 30 0t30 -4M10 -40q16 -8 28 8', 0, '#33156F', 4, ' stroke-opacity=".45"') + D('M-76 32C-50 24 50 24 76 32C82 58 40 72 0 70C-40 72 -82 58 -76 32Z', 'url(#lxRo)', '#8E1F52', 2.5) + D('M-62 40C-34 34 0 34 30 36', 0, '#fff', 4, ' stroke-opacity=".5"')); }
  // 1 ARNm · 2 ARNt · 3 anticodón · 4 ARNr
  LAM.arn = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 126, LI, 'pnA') + pnPan(2, 136, 215, 270, AZ, 'pnC') + pnPan(223, 136, 215, 270, NA, 'pnB');
    s += T(24, 76, '5′', 14, '#fff') + fila(40, 64, 'AUGCCUGAAUAA', 30, 1, '#C6E000', 26, 16) + T(416, 76, '3′', 14, '#fff') + [0, 1, 2, 3].map(function (k) { return D('M' + (44 + k * 90) + ' 99v5h82v-5', 0, '#fff', 2.4) + T(85 + k * 90, 121, 'codón', 13, '#D9F2A0'); }).join('');
    s += arnt(110, 288, .95, 'UAC', ['Na', 'Met']) + T(138, 197, 'aminoácido', 13, '#FFC06B', 'start');
    s += ribo(330, 262, .98) + T(330, 269, 'subunidad mayor', 13, '#fff') + T(330, 319, 'subunidad menor', 13, '#fff') + T(330, 366, 'ARN + proteínas', 13.5, '#FF9CC8') + T(330, 386, '= ribosoma', 13.5, '#FF9CC8');
    return svg(s + L(N, 0, 220, 26) + L(N, 1, 110, 158) + L(N, 2, 150, 390, 112, 368) + L(N, 3, 330, 158), 408, 'ARN mensajero con codones, ARN de transferencia con su anticodón y aminoácido, y ribosoma con ARN ribosómico');
  };
  // tramo de ADN recto en pares (escalera): bases cortas hacia el otro lado
  function peine(p, v, h, cs) { return p.map(function (q, i) { return D('M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'v' + v * h, 0, cs[i % cs.length], 6, ' style="stroke-linecap:butt"'); }).join(''); }
  var PB = ['#7BD13A', '#4CC3FA', '#FF6FAC', '#FFA22B', '#4CC3FA', '#7BD13A', '#FFA22B'], PC = ['#FF6FAC', '#FFA22B', '#7BD13A', '#4CC3FA', '#FFA22B', '#FF6FAC', '#4CC3FA'];
  // 1 helicasa · 2 ADN polimerasa · 3 líder · 4 Okazaki · 5 ligasa
  LAM.replicacion = function (N) {
    var s = pnDefs() + fondo(420, '#1B2F5E', '#0A0D20'), up = function (t) { return [28 + 262 * t, 96 + 88 * t * t * t]; }, dn = function (t) { return [28 + 262 * t, 306 - 88 * t * t * t]; }, a = pnRuta(26, up), b = pnRuta(26, dn);
    // ADN original (a la derecha) y cadenas molde
    s += peine(pnRuta(9, function (t) { return [304 + 118 * t, 184]; }), 1, 17, PB) + peine(pnRuta(9, function (t) { return [304 + 118 * t, 218]; }), -1, 17, PC);
    s += peine(a, 1, 16, PB) + peine(b, -1, 16, PC);
    s += D(pnD(a) + 'L430 184', 0, '#0A0D20', 12) + D(pnD(a) + 'L430 184', 0, '#1CB0F6', 8) + D(pnD(b) + 'L430 218', 0, '#0A0D20', 12) + D(pnD(b) + 'L430 218', 0, '#FF9600', 8);
    // cadena líder: de corrido hacia la helicasa
    var li = pnRuta(20, function (t) { var q = up(t * .72); return [q[0], q[1] + 34]; }); s += peine(li, -1, 16, PC) + D(pnD(li), 0, '#0A0D20', 12) + D(pnD(li), 0, LI, 8) + flecha('M70 148H150', LI) + punta(160, 148, 0, LI);
    // cadena rezagada: tres trozos, cada uno con su cebador rojo a la derecha
    [[.02, .24], [.26, .47], [.55, .74]].forEach(function (g) { var q = pnRuta(8, function (t) { var u = dn(g[0] + (g[1] - g[0]) * t); return [u[0], u[1] - 34]; }); s += peine(q, 1, 16, PB) + D(pnD(q), 0, '#0A0D20', 12) + D(pnD(q), 0, '#7BE03A', 8) + D(pnD(q.slice(6)), 0, '#FF4A5E', 8); });
    s += flecha('M186 226H140', '#7BE03A') + punta(130, 226, 180, '#7BE03A');
    // enzimas
    s += G('translate(224 144)', E(2, 5, 33, 27, '#000', ' fill-opacity=".35"') + E(0, 0, 33, 27, 'url(#lxAz)', ' stroke="#07466E" stroke-width="2" fill-opacity=".93"') + D('M-20 -10C-10 -20 6 -20 14 -16', 0, '#fff', 4, ' stroke-opacity=".7"'));
    s += G('translate(296 201)', E(2, 6, 29, 42, '#000', ' fill-opacity=".35"') + D('M-26 0C-26 -40 28 -48 30 -18L18 0L30 18C28 48 -26 40 -26 0Z', 'url(#lxPc)', '#2A650C', 2.5) + D('M-16 -12C-12 -28 4 -34 16 -28', 0, '#fff', 4, ' stroke-opacity=".7"'));
    s += G('translate(94 272)', E(0, 0, 17, 20, 'url(#lxRo)', ' stroke="#8E1F52" stroke-width="2" fill-opacity=".9"') + D('M-9 -8C-5 -14 2 -14 6 -12', 0, '#fff', 3, ' stroke-opacity=".7"'));
    s += T(14, 88, '3′', 14, '#8FDBFF') + T(14, 136, '5′', 14, LI) + T(14, 316, '5′', 14, '#FFC06B') + T(14, 276, '3′', 14, '#7BE03A') + T(428, 172, '5′', 14, '#8FDBFF') + T(428, 242, '3′', 14, '#FFC06B') + T(376, 160, 'ADN original', 13.5, '#fff') + R(16, 388, 22, 9, 4, '#FF4A5E') + T(46, 397, 'cebador de ARN', 13.5, '#FF9CA6', 'start') + R(200, 388, 22, 9, 4, '#1CB0F6') + R(224, 388, 22, 9, 4, '#FF9600') + T(254, 397, 'cadenas viejas (molde)', 13.5, '#fff', 'start');
    return svg(s + L(N, 0, 366, 290, 304, 230) + L(N, 1, 310, 48, 232, 122) + L(N, 2, 96, 48, 100, 126) + L(N, 3, 290, 350, 206, 262) + L(N, 4, 70, 350, 92, 290), 420, 'Horquilla de replicación: la helicasa abre el ADN, la cadena líder se copia de corrido y la rezagada en fragmentos de Okazaki que une la ligasa');
  };
  // 1 ARN polimerasa · 2 ADN molde · 3 intrones · 4 exones · 5 ARNm maduro
  LAM.transcripcion = function (N) {
    var s = pnDefs() + '<defs>' + grad('trN', '#2E2A66', '#151233') + '</defs>' + R(0, 0, 440, 480, 14, '#3A1F2E') + R(0, 0, 440, 368, 0, 'url(#trN)'), i;
    var ar = pnRuta(60, function (t) { var x = 10 + 420 * t, k = Math.exp(-Math.pow((x - 230) / 62, 2) * 1.6); return [x, 92 - 26 * k]; }), ab = ar.map(function (q) { return [q[0], 126 + (92 - q[1]) * 1.0]; });
    s += G('translate(230 112)', E(3, 8, 92, 60, '#000', ' fill-opacity=".3"') + D('M-88 0C-92 -44 -44 -62 0 -58C50 -62 94 -40 88 2C92 44 44 60 0 58C-46 60 -90 40 -88 0Z', 'url(#lxVe)', '#1D5A10', 2.5, ' fill-opacity=".55"') + D('M-66 -26C-52 -44 -22 -48 4 -48', 0, '#fff', 5, ' stroke-opacity=".5"'));
    s += peine(ar.filter(function (q, k) { return k % 2; }), 1, 14, PB) + peine(ab.filter(function (q, k) { return k % 2; }), -1, 14, PC) + D(pnD(ar), 0, '#0A0D20', 11) + D(pnD(ar), 0, '#FF9600', 7) + D(pnD(ab), 0, '#0A0D20', 11) + D(pnD(ab), 0, '#1CB0F6', 7);
    s += D('M262 124C232 122 206 118 190 132C172 150 180 186 156 200', 0, '#0A0D20', 10) + D('M262 124C232 122 206 118 190 132C172 150 180 186 156 200', 0, '#B98CFF', 6.5) + T(174, 208, '5′', 14, '#D9BFFF') + flecha('M292 176H336', '#7BE03A') + punta(346, 176, 0, '#7BE03A');
    s += T(16, 80, '5′', 13.5, '#FFC06B') + T(424, 80, '3′', 13.5, '#FFC06B') + T(16, 148, '3′', 13.5, '#8FDBFF') + T(424, 148, '5′', 13.5, '#8FDBFF');
    // ARN inicial con exones e intrones, y su maduración
    function ex(x, y, w, t) { return R(x, y - 13, w, 26, 7, 'url(#pnRc)', ' stroke="#0E1024" stroke-width="2"') + T(x + w / 2, y + 5, t, 14, TI); }
    s += D('M30 264H410', 0, '#0A0D20', 10) + D('M30 264H410', 0, '#8B84B3', 6) + ex(34, 264, 76, 'exón 1') + ex(182, 264, 76, 'exón 2') + ex(330, 264, 76, 'exón 3') + D('M112 280C120 304 172 304 180 280M260 280C268 304 320 304 328 280', 0, '#FF9CC8', 3, ' stroke-dasharray="4 6"') + D('M220 296v18', 0, '#fff', 4) + punta(220, 322, 90, '#fff') + T(244, 318, 'se cortan los intrones', 13, '#FF9CC8', 'start');
    // envoltura nuclear con su poro
    s += D('M0 372H168M272 372H440', 0, '#6A5FC0', 9) + D('M0 386H168M272 386H440', 0, '#4A4296', 9) + [168, 272].map(function (x) { return E(x, 379, 11, 17, 'url(#lxUv)', ' stroke="#2B0F55" stroke-width="2"'); }).join('') + T(52, 362, 'núcleo', 13.5, '#C9BFFF') + T(60, 412, 'citoplasma', 13.5, '#FFB3C8') + flecha('M220 356V398', LI) + punta(220, 408, 90, LI);
    s += D('M96 438H384', 0, '#0A0D20', 10) + D('M96 438H384', 0, '#C9F28A', 5) + esfera(92, 438, 12, 'Or') + ex(108, 438, 66, '1') + ex(174, 438, 66, '2') + ex(240, 438, 66, '3') + T(92, 468, 'caperuza', 13, '#FFD86B') + T(348, 464, 'cola AAAA', 13, '#fff');
    return svg(s + L(N, 0, 230, 26, 230, 58) + L(N, 1, 80, 176, 96, 126) + L(N, 2, 130, 230, 146, 262) + L(N, 3, 330, 226, 360, 252) + L(N, 4, 366, 406, 280, 430), 480, 'La ARN polimerasa copia el gen; se quitan los intrones, se unen los exones y el ARN mensajero maduro sale por el poro nuclear');
  };
  // 1 ribosoma · 2 ARNm · 3 codón · 4 anticodón · 5 ARNt · 6 polipéptido
  LAM.traduccion = function (N) {
    var s = pnDefs() + fondo(456, '#1C3A4A', '#0A0D20');
    s += E(196, 404, 150, 12, '#000', ' fill-opacity=".35"') + D('M54 326C36 250 40 170 98 146C120 108 240 100 274 138C336 148 352 240 330 326C270 340 110 340 54 326Z', 'url(#lxMo)', '#33156F', 3) + D('M72 250C70 204 86 172 112 164M150 132C180 122 222 124 246 138', 0, '#fff', 7, ' stroke-opacity=".35"') + D('M62 352C110 344 280 344 326 352C332 388 270 404 194 402C116 404 54 388 62 352Z', 'url(#lxRo)', '#8E1F52', 3) + D('M88 384C140 392 220 392 262 386', 0, '#fff', 5, ' stroke-opacity=".35"');
    s += R(118, 164, 202, 158, 34, '#1E1140', ' fill-opacity=".5"');
    // ARNm: AUG CCU GAA UCU
    s += T(16, 350, '5′', 14, '#fff') + fila(28, 358, 'GAUGCCUGAAUCUA', 28, -1, LI, 24, 15) + T(430, 350, '3′', 14, '#fff');
    // ARNt en los sitios P y A y el que llega
    s += arnt(182, 254, .7, 0) + arnt(266, 254, .7, 0, ['Mo', 'Glu']);
    s += ['GGA', 'CUU'].map(function (t, k) { return t.split('').map(function (b, i) { return pnBase(154 + k * 84 + i * 28, 317, 24, 21, b, 14); }).join(''); }).join('');
    s += D('M187 182L150 146', 0, '#E9E4FF', 6) + esfera(187, 183, 15, 'Or') + T(187, 187, 'Pro', 11.5, TI) + esfera(152, 150, 15, 'Na') + T(152, 154, 'Met', 11.5, TI) + D('M206 176Q230 160 256 176', 0, '#FFE066', 3.5, ' class="pulso" stroke-dasharray="3 6"');
    s += arnt(388, 214, .72, 'AGA', ['Ve', 'Ser']) + flecha('M388 290V318', '#4DE0CC') + punta(388, 326, 90, '#4DE0CC');
    return svg(s + L(N, 0, 82, 428, 110, 392) + L(N, 1, 392, 398, 400, 362) + L(N, 2, 214, 430, 196, 350) + L(N, 3, 60, 292, 146, 316) + L(N, 4, 382, 74, 390, 130) + L(N, 5, 96, 60, 148, 138), 456, 'El ribosoma lee el ARN mensajero; los ARN de transferencia traen aminoácidos y se forma el polipéptido');
  };

  // Zigzag: un dibujo por función (k = 0…6) con cada proteína rotulada; la web pone sus ejemplos al lado, alternando
  // 0 estructural · 1 catalítica · 2 reguladora · 3 reserva · 4 defensa · 5 contráctil · 6 transporte
  LAM.protefunciones = function (N, _h, k) {
    k = k || 0; var i, j, gp = ['pnE', 'pnC', 'pnB', 'pnE', 'pnA', 'pnB', 'pnD'], LI2 = '#D9F2A0';
    function cel(n, tot, dib, t) {   // reparte las celdas en 2 filas y las centra
      var f1 = tot === 3 ? 2 : Math.ceil(tot / 2), fila2 = n >= f1, q = fila2 ? tot - f1 : f1, c = fila2 ? n - f1 : n, w = 436 / q;
      return G('translate(' + (2 + w * (c + .5)).toFixed(1) + ' ' + (fila2 ? 186 : 62) + ')', dib + T(0, 53, t, 15.5, '#fff'));
    }
    function o2(x, y) { return esfera(x, y, 6, 'Az') + esfera(x + 8.5, y, 6, 'Az'); }
    function gota(sube) { var c = sube ? NA : LI, x = 42; return D('M-12 -48C-26 -26 -42 -12 -42 6C-42 24 -28 34 -12 34S18 24 18 6C18 -12 2 -26 -12 -48Z', 'url(#lxHo)', '#6A0A17', 2) + D('M-31 4C-31 -6 -26 -14 -21 -20', 0, '#fff', 3.2, ' stroke-opacity=".6"') + HX3(-12, 6, 15, AZ) + T(-12, 11, 'Glu', 11, '#fff') + D('M' + x + ' ' + (sube ? '28V-16' : '-34V10'), 0, c, 6) + punta(x, sube ? -24 : 18, sube ? -90 : 90, c); }
    function espiga(barba) {
      var h = D('M0 -26V36', 0, '#C98300', 3), a; if (barba) for (a = -3; a <= 3; a++) h += D('M' + a * 2 + ' ' + (-16 + Math.abs(a) * 3) + 'L' + a * 9 + ' ' + (-50 + Math.abs(a) * 5), 0, '#E0A020', 1.6);
      for (a = 0; a < 5; a++) h += G('translate(0 ' + (-20 + a * 11) + ')', E(-8, 0, 7.6, 4.6, 'url(#lxOr)', ' stroke="#9A5E00" stroke-width=".8" transform="rotate(38 -8 0)"') + E(8, 0, 7.6, 4.6, 'url(#lxOr)', ' stroke="#9A5E00" stroke-width=".8" transform="rotate(-38 8 0)"'));
      return h + E(0, -31, 4.6, 8, 'url(#lxOr)', ' stroke="#9A5E00" stroke-width=".8"');
    }
    function pasa(a, b) { return G('translate(-2 -2) scale(.86)', a + D('M-46 -4h6', 0, '#fff', 3.5) + punta(-32, -4, 0, '#fff') + G('translate(4 2)', sus(0, -14, .5) + enz(0, 0, .5)) + D('M41 -4h6', 0, '#fff', 3.5) + punta(55, -4, 0, '#fff') + b); }
    function hexs(l, u) { return (u ? D(pnD(l), 0, '#E9C27A', 4) : '') + l.map(function (q) { return HX3(q[0], q[1], 11, NA); }).join(''); }
    function cola(x, y) { return D('M' + x + ' ' + y + 'l7 -4l7 4l7 -4l7 4l7 -4', 0, '#FFD54A', 4.5); }
    function ycita(x, y, a, z) { return G('translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + z + ')', D('M0 20V4L-11 -11M0 4L11 -11', 0, '#33156F', 9) + D('M0 20V4L-11 -11M0 4L11 -11', 0, '#B98CFF', 5.5)); }
    function bolsa(m, c) { return ovillo(0, -6, .62, '#33156F', '#8A55DD', '#E3CBFF') + esfera(0, -6, 15, c) + T(0, -1, m, 14, TI); }
    var F = [
      // estructural
      function () {
        var cu = 'M24 138C16 92 40 54 98 46C66 64 58 98 66 138Z', tel = '', p, h = '', luzP;
        for (i = 0; i < 8; i++) tel += D('M0 -10L' + (50 * Math.cos(i * Math.PI / 4)).toFixed(1) + ' ' + (-10 + 40 * Math.sin(i * Math.PI / 4)).toFixed(1), 0, '#B9B3D8', 1.7);
        for (j = 1; j < 5; j++) { p = []; for (i = 0; i <= 8; i++) p.push([j * 11 * Math.cos(i * Math.PI / 4), -10 + j * 8.8 * Math.sin(i * Math.PI / 4)]); tel += D(pnD(p), 0, '#B9B3D8', 1.8); }
        tel += E(0, -12, 6, 8, 'url(#lxCa)') + C(0, -22, 4.5, 'url(#lxCa)') + D('M-6 -16l-9 -5M-6 -11l-10 1M-5 -7l-8 6M6 -16l9 -5M6 -11l10 1M5 -7l8 6', 0, '#8B8B9C', 1.8);
        function hebra(f, a, b, c) { return tubo(pnD(pnRuta(40, function (t) { return [-58 + 116 * t, 18 + 9 * Math.sin(t * 11 + f)]; })), 8, a, b, c); }
        var hueso = D('M-44 -26C-54 -40 -36 -48 -30 -36H30C36 -48 54 -40 44 -26C54 -14 36 -6 30 -18H-30C-36 -6 -54 -14 -44 -26Z', '#F3E7D6', '#A98F6A', 2) + D('M-28 -31H26', 0, '#fff', 3, ' stroke-opacity=".9"');
        luzP = D('M-10 -30C-30 -34 -46 -8 -44 20C-42 32 -26 28 -10 20Z', 'url(#lxRo)', '#7A1C44', 2) + D('M10 -30C30 -34 46 -8 44 20C42 32 26 28 10 20Z', 'url(#lxRo)', '#7A1C44', 2) + D('M0 -46V-22L-20 -4M0 -22L20 -4M-13 -10L-28 -14M13 -10L28 -14M-18 -5L-24 12M18 -5L24 12', 0, '#FFE1EC', 4.5) + D('M-37 4C-36 -8 -32 -16 -26 -21', 0, '#fff', 3, ' stroke-opacity=".5"');
        [-44, 0, 44].forEach(function (x) { h += [[-8, -14], [8, -14], [-8, 2], [8, 2]].map(function (q, n) { return esfera(x + q[0], q[1], 10, n % 3 ? 'Mo' : 'Ro'); }).join(''); });
        h += tubo('M-68 14C-58 24 -30 16 -28 -2C-27 -20 -60 -22 -60 -8C-58 6 -30 4 -22 14C-10 24 14 16 16 -2C17 -20 -16 -22 -16 -8C-14 6 14 4 22 14C34 24 58 16 60 -2C61 -20 28 -22 28 -8C30 6 58 4 68 14', 5.5, '#0A4A78', '#1CB0F6', '#D3F2FF');
        return [[G('translate(-52 -86) scale(.88)', D(cu, 'url(#lxPi)', '#5E3A1E', 2) + D(cu, '#8A5A2E', 0, 0, ' fill-opacity=".55"') + D('M23 126Q44 134 64 126M22 113Q42 121 63 113M24 100Q42 108 62 101M28 87Q44 95 64 89M35 75Q48 82 67 78M46 64Q56 71 73 67M60 55Q68 60 82 57', 0, '#4A2A10', 2.6)), 'queratina'], [hueso + hebra(0, '#7A1C44', '#FF5FA2', '#FFD3E4') + hebra(2.1, '#8A4200', '#FF9600', '#FFE2B0') + hebra(4.2, '#7A6200', '#FFD54A', '#FFF6CC'), 'colágeno'], [tel, 'fibroína'], [luzP, 'elastina'], [h, 'histonas + ADN']];
      },
      // catalítica
      function () {
        var hz = [], b = ['A', 'T', 'G', 'C'], cb = { A: 'T', T: 'A', G: 'C', C: 'G' };
        function esc2(x, dob) { return D('M' + x + ' -36V28', 0, '#8FA3C8', 4) + (dob ? D('M' + (x + 34) + ' -36V28', 0, '#8FA3C8', 4) : '') + b.map(function (l, n) { return pnBase(x + 9, -28 + n * 16, 15, 13, l, 10.5) + (dob ? pnBase(x + 25, -28 + n * 16, 15, 13, cb[l], 10.5) : ''); }).join(''); }
        var glic = R(-94, -28, 9, 46, 4, '#FF9600', ' stroke="#8A4200" stroke-width="1.5"');
        return [[pasa(hexs([[-94, -26], [-76, -14], [-94, 2], [-76, 16]], 1), hexs([[72, -20], [92, -20], [72, 10], [92, 10]])), 'amilasa'], [pasa(glic + cola(-85, -20) + cola(-85, -3) + cola(-85, 14), R(66, -34, 9, 30, 4, '#FF9600', ' stroke="#8A4200" stroke-width="1.5"') + cola(66, 8) + cola(66, 22) + cola(80, -14)), 'lipasa'],
          [pasa(perlas([[-96, -28], [-80, -20], [-94, -6], [-78, 2], [-94, 16]], 8), [[70, -26, 'Az'], [92, -18, 'Na'], [74, -2, 'Ve'], [96, 6, 'Ro'], [74, 20, 'Mo']].map(function (q) { return esfera(q[0], q[1], 8, q[2]); }).join('')), 'proteasa'], [pasa(esc2(-90), esc2(64, 1)), 'ADN polimerasa']];
      },
      // reguladora
      function () {
        function gente(x, z, c) { return G('translate(' + x + ' 34) scale(' + z + ')', D('M-13 0V-34C-13 -46 13 -46 13 -34V0Z', c, '#0E1024', 1.5) + C(0, -58, 12, '#D9A37A', ' stroke="#6E3F22" stroke-width="1.5"') + D('M-12 -60C-12 -76 12 -76 12 -60C6 -66 -6 -66 -12 -60Z', '#2A1A12')); }
        var bebe = E(0, 8, 50, 27, 'url(#lxAz)', ' stroke="#0B4E80" stroke-width="2"') + D('M-44 18C-18 6 14 2 44 -4', 0, '#fff', 4, ' stroke-opacity=".5"') + C(-22, -12, 24, '#E8B48E', ' stroke="#8E5430" stroke-width="2"') + D('M-32 -10q4 5 8 0M-17 -10q4 5 8 0', 0, '#5E2F16', 2.2) + D('M-25 0q4 4 8 0', 0, '#B3402F', 2.2) + D('M-24 -35q8 -9 9 2', 0, '#5E2F16', 2.6) + C(-33, -3, 4, '#FF7DB5', ' fill-opacity=".55"') + C(-9, -3, 4, '#FF7DB5', ' fill-opacity=".55"');
        var bib = G('rotate(14)', R(-17, -20, 34, 56, 9, '#DCEBFF', ' stroke="#7F95BD" stroke-width="2"') + D('M-15 -2H15V28C15 32 12 34 8 34H-8C-12 34 -15 32 -15 28Z', '#fff', '#C3CFE4', 1) + R(-19, -28, 38, 11, 4, '#FF7DB5', ' stroke="#A02A60" stroke-width="1.5"') + D('M-10 -28C-8 -38 -5 -36 -4 -44C-3 -49 3 -49 4 -44C5 -36 8 -38 10 -28Z', '#F2B98C', '#A0683A', 1.5) + D('M-15 6h9M-15 15h6M-15 24h9', 0, '#1CB0F6', 2.2));
        function cro(x, c) { return D('M' + (x - 7) + ' -14C' + x + ' -4 ' + x + ' -4 ' + (x - 7) + ' 8M' + (x + 7) + ' -14C' + x + ' -4 ' + x + ' -4 ' + (x + 7) + ' 8', 0, c, 5); }
        var cel2 = D('M0 -20C-10 -44 -58 -40 -58 -4S-10 36 0 12C10 36 58 32 58 -4S10 -44 0 -20Z', 'url(#lxBa)', '#0F3A20', 2) + C(-29, -4, 19, '#3A2468', ' stroke="#B98CFF" stroke-width="2"') + C(29, -4, 19, '#3A2468', ' stroke="#B98CFF" stroke-width="2"') + cro(-29, '#FF7DB5') + cro(29, '#FF7DB5');
        return [[gota(0), 'insulina'], [gota(1), 'glucagón'], [bebe, 'oxitocina'], [bib, 'prolactina'], [gente(-38, .55, 'url(#lxVe)') + gente(-4, .8, 'url(#lxAz)') + gente(36, 1.05, 'url(#lxRo)'), 'somatotropina'], [cel2, 'ciclinas']];
      },
      // reserva
      function () {
        var hu = G('rotate(-12)', D('M0 -44C22 -44 34 -8 34 10C34 28 18 38 0 38S-34 28 -34 10C-34 -8 -22 -44 0 -44Z', 'url(#lxPu)', '#B98A3A', 1.5) + E(-12, -14, 6, 11, '#fff', ' fill-opacity=".8"')), fe = '', ma = '', a;
        for (i = 0; i < 14; i++) { a = i / 14 * 2 * Math.PI; fe += esfera(36 * Math.cos(a), -5 + 34 * Math.sin(a), 9, i % 2 ? 'Mo' : 'Ro'); }
        fe += esfera(0, -5, 20, 'Na') + T(0, 1, 'Fe', 17, TI);
        ma = E(0, -10, 19, 38, '#E0A020', ' stroke="#8A5A00" stroke-width="2"'); for (i = -4; i <= 3; i++) for (j = -2; j <= 2; j++) if (Math.abs(i + .3) < 3.6 || Math.abs(j) < 2) ma += E(j * 7, -8 + i * 8.4, 3.7, 4.2, 'url(#lxOr)', ' stroke="#B97800" stroke-width=".7"');
        ma += D('M-2 38C-30 32 -34 2 -24 -14C-18 6 -10 20 -2 38ZM2 38C30 32 34 2 24 -14C18 6 10 20 2 38Z', 'url(#lxVe)', '#1D5A10', 1.8);
        return [[hu, 'ovoalbúmina'], [vaso(0, -4, 1.35), 'caseína'], [fe, 'ferritina'], [espiga(0), 'gliadina (trigo)'], [espiga(1), 'hordeína (cebada)'], [ma, 'zeína (maíz)']];
      },
      // defensa
      function () {
        var bac = G('translate(0 -8) rotate(-12)', R(-40, -18, 80, 36, 18, 'url(#lxBa)', ' stroke="#0F3A20" stroke-width="2"') + D('M-26 -8H16', 0, '#fff', 4, ' stroke-opacity=".5"') + D('M-14 6q6 -8 12 0t12 0', 0, '#0F3A20', 2.4) + D('M40 0q10 -10 18 0t16 0', 0, '#2F7D4A', 3)) + ycita(-42, -34, 135, .8) + ycita(28, -46, 200, .8) + ycita(-56, 16, 65, .8) + ycita(26, 24, -20, .8);
        var vi = '', a; for (i = 0; i < 10; i++) { a = i / 10 * 2 * Math.PI; vi += D('M' + (-48 + 22 * Math.cos(a)).toFixed(1) + ' ' + (-8 + 22 * Math.sin(a)).toFixed(1) + 'L' + (-48 + 31 * Math.cos(a)).toFixed(1) + ' ' + (-8 + 31 * Math.sin(a)).toFixed(1), 0, '#FF6B7A', 3) + esfera(-48 + 32 * Math.cos(a), -8 + 32 * Math.sin(a), 4.2, 'Sa'); }
        vi += esfera(-48, -8, 23, 'Sa') + D('M-58 -14q5 -7 10 0t10 0M-58 -2q5 -7 10 0t10 0', 0, '#FFE1E5', 2.4);
        vi += D('M26 -44L62 -34V-8C62 12 46 26 26 34C6 26 -10 12 -10 -8V-34Z', 'url(#lxAz)', '#0B4E80', 2.5) + D('M10 -6L22 8L44 -20', 0, '#fff', 7);
        var co = '', red = 'M58 -40C82 -20 96 6 128 -4S176 -34 200 -20M54 -6C84 -14 104 -44 134 -34S172 10 202 14M60 26C84 24 100 -12 126 -16S170 24 196 34M92 -44C96 -18 84 8 98 34M146 -46C138 -14 160 10 150 34';
        co = [-196, -168, -140].map(function (x, n) { return [-26, 0, 24].map(function (y, m) { var z = x + (m % 2) * 12; return D('M' + (z - 10) + ' ' + y + 'h20', 0, '#C98300', 3) + [-10, 0, 10].map(function (q) { return esfera(z + q, y, 5, 'Or'); }).join(''); }).join(''); }).join('') + T(-160, 53, 'fibrinógeno', 15.5, '#FFC06B');
        co += D('M-100 -4H34', 0, '#fff', 4) + punta(42, -4, 0, '#fff') + ovillo(-32, -6, .5, '#0B3A20', '#4EB02A', '#D8FFB0');
        co += [[86, -20, 1.5], [122, 8, 1.6], [168, -14, 1.5], [90, 20, 1.3], [178, 22, 1.4], [132, -34, 1.2]].map(function (q, n) { return globulo(q[0], q[1], q[2], n * 25 - 30); }).join('') + D(red, 0, '#5A3A00', 5.5) + D(red, 0, '#FFD54A', 3.2) + T(130, 53, 'fibrina', 15.5, '#FFC06B');
        return [[bac, 'anticuerpos'], [vi, 'interferones'], [G('translate(8 0)', co), 'trombina']];
      },
      // contráctil
      function () {
        var sa = '', y, tr, ac = [], mt = '', dy = '';
        for (i = 0; i < 3; i++) { y = -34 + i * 32; sa += cadenaB(pnRuta(11, function (t) { return [-92 + 78 * t, y]; }), 5, 'Na') + cadenaB(pnRuta(11, function (t) { return [14 + 78 * t, y]; }), 5, 'Na'); if (i < 2) { sa += D('M-52 ' + (y + 16) + 'H52', 0, '#5E0815', 12) + D('M-52 ' + (y + 16) + 'H52', 0, '#E8475A', 8.5); for (j = 0; j < 8; j++) if (j < 3 || j > 4) sa += D('M' + (-48 + j * 13.6) + ' ' + (y + 16) + 'l' + (j < 4 ? -5 : 5) + ' ' + (j % 2 ? 9 : -9), 0, '#FFB3BC', 3.4); } }
        tr = cadenaB(pnRuta(13, function (t) { return [-92 + 184 * t, -2 + 6 * Math.sin(t * 13 * 1.2)]; }), 8.5, 'Na') + tubo(pnD(pnRuta(50, function (t) { return [-96 + 192 * t, -4 + 9 * Math.sin(t * 9 + 1)]; })), 5.5, '#0A4A78', '#1CB0F6', '#D3F2FF');
        tr += [-60, 0, 60].map(function (x) { return esfera(x - 7, -14, 9, 'Mo') + esfera(x + 7, -15, 8, 'Ro') + C(x + 2, -34, 10, 'url(#lxVe)', ' stroke="#1D5A10" stroke-width="1.5" class="pulso"') + T(x + 2, -30, 'Ca', 11, TI); }).join('');
        function micro(y0, f) { var h = ''; for (j = 0; j < f; j++) for (i = 0; i < 17; i++) h += esfera(-88 + i * 11 + (j % 2) * 3, y0 + j * 9, 6.2, (i + j) % 2 ? 'Ve' : 'Az'); return h; }
        mt = micro(-28, 5);
        dy = micro(16, 2) + D('M-52 9L-40 -6L-28 9M-40 -6V-16', 0, '#7A1C44', 7) + D('M-52 9L-40 -6L-28 9M-40 -6V-16', 0, '#FF5FA2', 4) + esfera(-40, -30, 17, 'Or') + D('M-16 -30h8', 0, LI, 4) + punta(0, -30, 0, LI) + D('M42 9L54 -6L66 9M54 -6V-16', 0, '#33156F', 7) + D('M42 9L54 -6L66 9M54 -6V-16', 0, '#B98CFF', 4) + esfera(54, -30, 17, 'Or') + D('M30 -30h-4', 0, '#B98CFF', 4) + punta(18, -30, 180, '#B98CFF');
        return [[sa, 'actina y miosina'], [tr, 'troponina y tropomiosina'], [mt, 'tubulina'], [dy, 'cinesina y dineína']];
      },
      // transporte
      function () {
        var can = [-1, 1].map(function (d) { return D('M' + d * 26 + ' -2l' + d * 20 + ' -4l' + d * 6 + ' 12M' + d * 26 + ' 6l' + d * 18 + ' 4l' + d * 4 + ' 12M' + d * 20 + ' 12l' + d * 14 + ' 8l' + d * 2 + ' 10M' + d * 22 + ' -12l' + d * 14 + ' -10', 0, '#0B4E80', 4.5) + D('M' + d * 34 + ' -20C' + d * 24 + ' -40 ' + d * 42 + ' -50 ' + d * 50 + ' -40L' + d * 40 + ' -34L' + d * 54 + ' -32C' + d * 54 + ' -20 ' + d * 42 + ' -14 ' + d * 34 + ' -20Z', 'url(#lxAz)', '#0B4E80', 2) + D('M' + d * 9 + ' -16V-26', 0, '#0B4E80', 3) + C(d * 9, -28, 4, '#fff', ' stroke="#0E1024" stroke-width="2"'); }).join('') + E(0, 0, 31, 19, 'url(#lxAz)', ' stroke="#0B4E80" stroke-width="2"') + D('M-20 -6C-14 -14 0 -15 8 -14', 0, '#fff', 3.5, ' stroke-opacity=".6"');
        var li = esfera(0, -6, 32, 'Or') + pnRuta(18, function (t) { var a = t * 2 * Math.PI; return [32 * Math.cos(a), -6 + 32 * Math.sin(a)]; }).map(function (q) { return esfera(q[0], q[1], 5.6, 'Az'); }).join('') + tubo('M-30 -22C-16 -40 14 -44 28 -24', 6, '#33156F', '#8A55DD', '#E3CBFF') + T(0, 0, 'lípidos', 13, TI);
        return [[hemoglobina(0, -7, .62) + o2(-56, -30) + o2(46, -34) + o2(-56, 22) + o2(46, 20), 'hemoglobina'], [musculo(0, -4, .66) + o2(-34, -36) + o2(0, -38) + o2(30, -34), 'mioglobina'], [can + o2(-4, 30), 'hemocianina'], [bolsa('Fe', 'Na'), 'transferrina'], [bolsa('Cu', 'Cg'), 'ceruloplasmina'], [li, 'lipoproteínas']];
      }
    ][k]();
    return svg(pnDefs() + pnPan(2, 2, 436, 246, CO[k % 6], gp[k]) + F.map(function (c, n) { return cel(n, F.length, c[0], c[1]); }).join(''), 250, 'Función ' + (N[k] || '') + ': ' + F.map(function (c) { return c[1]; }).join(', '));
  };
  LAM.protefunciones.zigzag = true;
  // Aminoácido neutro y su ion dipolar en agua
  LAM.zwitterion = function () {
    function m(x, a, b, ca, cb) { return D('M' + (x - 58) + ' 78H' + (x + 58) + 'M' + x + ' 40V116', 0, '#8FA3C8', 5) + R(x - 92, 62, 56, 32, 15, ca, ' stroke="#0E1024" stroke-width="2"') + T(x - 64, 83, a, 15, TI) + R(x + 34, 62, 62, 32, 15, cb, ' stroke="#0E1024" stroke-width="2"') + T(x + 65, 83, b, 14.5, TI) + esfera(x, 78, 17, 'Ca') + T(x, 84, 'Cα', 14, '#fff') + esfera(x, 38, 12, 'Ap') + T(x, 43, 'H', 13, TI) + esfera(x, 118, 14, 'Mo') + T(x, 124, 'R', 15, '#fff'); }
    return svg(m(98, 'NH₂', 'COOH', '#9BE05A', '#FF9C8A') + m(342, 'NH₃⁺', 'COO⁻', '#6FD0FB', '#FF7DB5') + D('M206 104H228', 0, '#fff', 4) + punta(238, 104, 0, '#fff') + T(220, 130, 'en agua', 13.5, '#8FDBFF') + T(98, 160, 'neutro', 15, '#FFC06B') + T(342, 160, 'ion dipolar', 15, '#FFC06B'), 172, 'Aminoácido neutro con NH2 y COOH; en agua queda como zwitterión con NH3 positivo y COO negativo');
  };
  LAM.quiral = function () {
    function m(x, d) { return D('M' + x + ' 76V34M' + x + ' 76V120', 0, '#8FA3C8', 4, ' stroke-dasharray="2 7"') + D('M' + x + ' 76L' + (x - d * 56) + ' 66V86Z', '#C9D3EE', '#0E1024', 1) + D('M' + x + ' 76L' + (x + d * 50) + ' 67V85Z', '#C9D3EE', '#0E1024', 1) + C(x, 76, 16, 'url(#lxCa)') + T(x, 82, 'Cα', 13, '#fff') + '<g class="pulso">' + C(x - d * 68, 76, 23, 'url(#lxAz)', ' stroke="#fff" stroke-width="2"') + '</g>' + T(x - d * 68, 81, 'NH₃⁺', 13, '#fff') + esfera(x + d * 60, 76, 13, 'Ap') + T(x + d * 60, 81, 'H', 13, TI) + R(x - 28, 12, 56, 26, 13, '#FF7DB5') + T(x, 30, 'COO⁻', 14, TI) + esfera(x, 126, 14, 'Mo') + T(x, 132, 'R', 15, '#fff'); }
    return svg(m(112, 1) + m(328, -1) + D('M220 12V146', 0, '#fff', 2.5, ' stroke-dasharray="6 7" stroke-opacity=".7"') + T(112, 166, 'L: en tus proteínas', 14.5, '#B5F08A') + T(328, 166, 'D: poco común', 14.5, '#FF9CC8'), 178, 'Configuración L, con el grupo amino a la izquierda, y D, con el grupo amino a la derecha, como imágenes en espejo');
  };

  // ---- Figuras chicas ----
  LAM.protealimentos = function () {
    var s = pnDefs() + E(220, 214, 200, 16, '#000', ' fill-opacity=".28"');
    s += G('translate(74 82)', D('M-58 10C-66 -26 -30 -46 -4 -38C24 -52 62 -30 56 2C62 30 28 46 2 36C-24 46 -54 36 -58 10Z', '#fff', '#C9D3EE', 2) + C(0, -2, 20, 'url(#lxOr)', ' stroke="#C98300" stroke-width="1.5"') + E(-7, -10, 6, 4, '#fff', ' fill-opacity=".8"'));
    s += G('translate(220 76)', D('M-58 0C-34 -34 22 -34 44 -4L68 -24C64 -8 64 12 68 26L44 6C22 34 -34 34 -58 0Z', 'url(#lxVa)', '#1B5C88', 2) + D('M-26 -22C-14 -8 -14 10 -26 22', 0, '#1B5C88', 2.5) + C(-40, -4, 4.5, '#fff') + C(-41, -4, 2.4, '#14141E') + D('M-6 -12q6 6 0 12M10 -10q6 6 0 12M-4 8q6 5 0 9M24 -8q6 6 0 12', 0, '#1B5C88', 2, ' stroke-opacity=".6"') + D('M-10 -25L8 -40L18 -22Z', '#5FA9D6', '#1B5C88', 2));
    s += G('translate(368 82)', vaso(0, 0, 1.5));
    function plato(x, c, t) { var h = '', i, a; for (i = 0; i < 46; i++) { a = i * 2.4; var r = 5.4 * Math.sqrt(i); h += E((x + r * 1.45 * Math.cos(a)).toFixed(1), (176 + r * .52 * Math.sin(a)).toFixed(1), t, t * .78, 'url(#lx' + c + ')', ' stroke="#2A1608" stroke-width=".5"'); } return E(x, 184, 74, 28, '#C9D3EE') + E(x, 180, 74, 27, '#fff') + E(x, 179, 58, 20, '#E2E8F5') + h; }
    s += plato(122, 'Tr', 6.2) + plato(318, 'Pu', 4.6);
    return svg(s + T(74, 142, 'huevo', 14) + T(220, 128, 'pescado', 14) + T(368, 142, 'leche', 14) + T(122, 232, 'menestras', 14) + T(318, 232, 'quinua', 14), 242, 'Huevo, pescado, leche, menestras y quinua');
  };
  LAM.activacion = function () {
    var s = D('M52 16V214H424', 0, '#C9D3EE', 3) + punta(52, 14, -90, '#C9D3EE') + punta(426, 214, 0, '#C9D3EE') + G('translate(34 118) rotate(-90)', T(0, 0, 'energía', 14, '#C9D3EE')) + T(410, 236, 'reacción', 14, '#C9D3EE', 'end');
    var a = 'M64 142H104C150 142 160 36 206 36S262 184 312 184H406', b = 'M64 142H104C150 142 166 98 206 98S262 184 312 184H406';
    s += D(b + 'V212H64Z', '#58CC02', 0, 0, ' fill-opacity=".16"') + D(a, 0, '#0A0D20', 9) + D(a, 0, '#FF5FA2', 5) + D(b, 0, '#0A0D20', 9) + D(b, 0, '#7BE03A', 5) + esfera(80, 130, 10, 'Na') + esfera(376, 172, 9, 'Or') + esfera(394, 172, 9, 'Az');
    return svg(s + T(262, 48, 'sin enzima', 15, '#FF9CC8', 'start') + T(262, 108, 'con enzima', 15, '#B5F08A', 'start') + T(92, 168, 'sustrato', 13.5) + T(372, 204, 'productos', 13.5), 244, 'La enzima baja la energía de activación');
  };
  LAM.empaque = function () {
    var s = pnDefs(), i;
    s += G('rotate(-90 64 70)', adn(64, 14, 126, 17, 56, 'ATGC', 6)) + T(64, 128, 'ADN', 14.5, '#8FDBFF');
    s += D('M132 78C150 78 150 60 168 60', 0, '#1CB0F6', 4) + [0, 1, 2].map(function (k) { var x = 182 + k * 40, y = k % 2 ? 84 : 62; return (k ? D('M' + (x - 26) + ' ' + (k % 2 ? 66 : 82) + 'L' + (x - 13) + ' ' + y, 0, '#1CB0F6', 4) : '') + esfera(x - 6, y - 5, 9, 'Na') + esfera(x + 7, y - 5, 9, 'Ro') + esfera(x - 6, y + 7, 9, 'Ro') + esfera(x + 7, y + 7, 9, 'Na') + D('M' + (x - 16) + ' ' + (y - 3) + 'q16 9 32 0M' + (x - 16) + ' ' + (y + 6) + 'q16 9 32 0', 0, '#0A0D20', 6) + D('M' + (x - 16) + ' ' + (y - 3) + 'q16 9 32 0M' + (x - 16) + ' ' + (y + 6) + 'q16 9 32 0', 0, '#1CB0F6', 3.6); }).join('') + T(222, 128, 'nucleosomas', 14.5, '#FFC06B');
    s += flecha('M282 72H308', '#fff') + punta(318, 72, 0, '#fff');
    s += G('translate(374 70)', ['M-22 -50C-26 -24 -10 -12 0 0C12 14 26 26 22 50', 'M22 -50C26 -24 10 -12 0 0C-12 14 -26 26 -22 50'].map(function (d) { return tubo(d, 21, '#33156F', '#8A55DD', '#E3CBFF', 5); }).join('') + esfera(0, 0, 8, 'Or')) + T(374, 144, 'cromosoma', 14.5, '#D9BFFF');
    return svg(s, 156, 'El ADN se enrolla en histonas y se condensa en un cromosoma');
  };
  LAM.dogma = function () {
    var s = pnDefs() + adn(62, 24, 136, 24, 74, 'ATGC', 7) + T(62, 164, 'ADN', 16, '#8FDBFF');
    s += flecha('M106 82H160', LI) + punta(170, 82, 0, LI) + T(138, 64, 'transcripción', 12.5, '#D9F2A0') + G('translate(186 66)', fila(0, 0, 'AUGC', 19, 1, '#C6E000', 22, 13)) + T(224, 164, 'ARNm', 16, '#D9F2A0');
    s += flecha('M276 82H326', RO) + punta(336, 82, 0, RO) + T(302, 64, 'traducción', 12.5, '#FF9CC8') + perlas(pnRuta(14, function (t) { var a = t * 3.6 * Math.PI, r = 8 + 28 * t; return [388 + r * Math.cos(a), 84 + r * .95 * Math.sin(a)]; }), 8) + T(388, 164, 'proteína', 16, '#FFC06B');
    s += flecha('M36 36C6 36 6 124 34 126', AZ) + T(62, 14, 'replicación', 12.5, '#8FDBFF');
    return svg(s, 176, 'Del ADN al ARN mensajero y del ARN mensajero a la proteína');
  };
  // ---------- Virus y procariotas (Biología, tema 3) ----------
  function vpAnillo(x, y, a, b, n, am, c1, c2, w) {   // ADN circular: dos hebras que se cruzan sobre una elipse
    var h = function (f) { return D(pnD(pnRuta(n * 10, function (t) { var g = t * 2 * Math.PI, r = am * Math.sin(n * g / 2 + f); return [x + (a + r) * Math.cos(g), y + (b + r) * Math.sin(g)]; })) + 'Z', 0, f ? c2 : c1, w); };
    return D(pnD(pnRuta(40, function (t) { var g = t * 2 * Math.PI; return [x + a * Math.cos(g), y + b * Math.sin(g)]; })) + 'Z', 0, '#0A0D20', am * 2 + w + 2) + h(0) + h(Math.PI);
  }
  function vpOnda(x, y, l, n, am, c, w) { return D(pnD(pnRuta(n * 12, function (t) { return [x + l * t, y + am * Math.sin(t * n * 2 * Math.PI)]; })), 0, '#0A0D20', w + 3) + D(pnD(pnRuta(n * 12, function (t) { return [x + l * t, y + am * Math.sin(t * n * 2 * Math.PI)]; })), 0, c, w); }
  // fago con la base en (x,y); lleno = 1 lleva su ADN en la cabeza
  function fago(x, y, k, lleno, g) {
    var s = D('M-7 -13L-22 -27L-31 0M7 -13L22 -27L31 0M-4 -12L-12 -22L-15 0M4 -12L12 -22L15 0', 0, '#0A0D20', 5) + D('M-7 -13L-22 -27L-31 0M7 -13L22 -27L31 0M-4 -12L-12 -22L-15 0M4 -12L12 -22L15 0', 0, '#FFC06B', 2.8);
    s += R(-6, -49, 12, 37, 3, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="1.5"') + D('M-6 -42H6M-6 -35H6M-6 -28H6M-6 -21H6', 0, '#07466E', 1.6) + R(-12, -16, 24, 6, 2, 'url(#lxNa)', ' stroke="#0A0D20" stroke-width="1.5"');
    s += D('M0 -98L23 -85V-60L0 -47L-23 -60V-85Z', lleno ? 'url(#lxMo)' : '#2A2150', '#0A0D20', 2) + D('M0 -98L-9 -78H9ZM-9 -78L-23 -85M9 -78L23 -85M-9 -78L-23 -60M9 -78L23 -60M-9 -78L0 -47L9 -78', 0, '#fff', 1.3, ' stroke-opacity=".5"');
    if (lleno) s += D('M-12 -70q6 -9 12 0t12 0M-10 -61q5 -8 10 0t10 0', 0, '#FF9CC8', 3);
    return G('translate(' + x + ' ' + y + ')' + (g ? ' rotate(' + g + ')' : '') + ' scale(' + k + ')', s);
  }
  // virus envuelto: r = radio de la envoltura
  function vpVir(x, y, r, c, esp, sin) {
    var s = '', i, n = Math.max(9, Math.round(r / 2.6)); n = Math.min(n, 18);
    for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; s += D('M' + (r * .9 * Math.cos(a)).toFixed(1) + ' ' + (r * .9 * Math.sin(a)).toFixed(1) + 'L' + (r * 1.22 * Math.cos(a)).toFixed(1) + ' ' + (r * 1.22 * Math.sin(a)).toFixed(1), 0, '#E9E4FF', r * .07) + esfera(r * 1.27 * Math.cos(a), r * 1.27 * Math.sin(a), r * .12, esp || 'Ro'); }
    s += C(0, 0, r, 'url(#lx' + (c || 'Na') + ')', ' stroke="#0A0D20" stroke-width="1.5"') + C(0, 0, r * .8, '#1A1236');
    if (!sin) s += D('M0 ' + -r * .62 + 'L' + r * .54 + ' ' + -r * .31 + 'V' + r * .31 + 'L0 ' + r * .62 + 'L' + -r * .54 + ' ' + r * .31 + 'V' + -r * .31 + 'Z', 'url(#lxMo)', '#D9BFFF', r * .05) + D('M' + -r * .32 + ' ' + -r * .08 + 'q' + r * .16 + ' ' + -r * .26 + ' ' + r * .32 + ' 0t' + r * .32 + ' 0M' + -r * .32 + ' ' + r * .2 + 'q' + r * .16 + ' ' + -r * .26 + ' ' + r * .32 + ' 0t' + r * .32 + ' 0', 0, '#C6E000', r * .09);
    return G('translate(' + x + ' ' + y + ')', s);
  }
  // bacilo sencillo centrado en (x,y)
  function vpBac(x, y, w, h, c, d, rota) { return G('translate(' + x + ' ' + y + ')', E(2, h / 2 + 5, w * .42, 4, '#000', ' fill-opacity=".3"') + R(-w / 2, -h / 2, w, h, h / 2, 'url(#lx' + (c || 'Ve') + ')', ' stroke="#0A0D20" stroke-width="1.5"' + (rota ? ' stroke-dasharray="16 9"' : '')) + R(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, h / 2 - 5, '#0E2A1A', ' fill-opacity=".72"') + D('M' + (-w / 2 + h * .42) + ' ' + (-h / 2 + 3.5) + 'H' + (w / 2 - h * .55), 0, '#fff', 2.4, ' stroke-opacity=".55"') + (d || '')); }
  function vpCap(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -13L11 -7V6L0 12L-11 6V-7Z', 'url(#lxMo)', '#0A0D20', 1.5) + D('M0 -13L-5 -2H5ZM-5 -2L0 12L5 -2', 0, '#fff', 1, ' stroke-opacity=".6"')); }

  // en vertical: célula eucariota, bacteria y virus (va al lado de una lista larga)
  LAM.escalaviral = function () {
    var s = pnDefs() + pnPan(2, 2, 296, 476, AZ, 'pnA');
    s += C(150, 102, 88, 'url(#lxAo)', ' stroke="#8FDBFF" stroke-width="2.5"') + C(134, 92, 34, 'url(#lxMo)', ' stroke="#D9BFFF" stroke-width="1.5"') + C(127, 85, 10, '#33156F') + [[188, 136, 20], [104, 148, -30], [192, 66, 40]].map(function (m) { return G('translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ')', E(0, 0, 16, 8, 'url(#lxMi)', ' stroke="#A86400"') + D('M-10 0l4 -4l4 8l4 -8l4 7', 0, '#A86400', 1.7)); }).join('');
    s += T(150, 212, 'célula eucariota', 16, '#8FDBFF') + T(150, 230, '10 a 100 µm', 14.5, '#fff') + D('M28 243H272M28 347H272', 0, '#fff', 1.5, ' stroke-opacity=".18" stroke-dasharray="2 6"');
    s += vpBac(140, 278, 96, 42, 'Ve', D('M-28 0q10 -14 20 0t20 0t14 -2', 0, '#8FDBFF', 3.2)) + D('M188 278c14 -13 18 11 32 0', 0, '#B5F08A', 3);
    s += T(150, 321, 'bacteria', 16, '#B5F08A') + T(150, 339, '1 a 10 µm', 14.5, '#fff');
    s += C(66, 393, 2.8, '#FF5FA2') + D('M70 390L139 360M70 396L139 426', 0, '#FF5FA2', 1.5) + C(150, 393, 36, '#14102A', ' stroke="#fff" stroke-width="3"') + vpVir(150, 393, 22, 'Na', 'Ro');
    s += T(150, 449, 'virus', 16, '#FF9CC8') + T(150, 467, '20 a 300 nm', 14.5, '#fff');
    return svg(s, 480, 'Comparación de tamaño: célula eucariota, bacteria y virus').replace('viewBox="0 0 440 480"', 'viewBox="0 0 300 480" class="alta" style="max-width:300px"');
  };
  // espícula del VIH en grande: trímero de gp120 (cabeza) y gp41 (tallo) sobre la envoltura; y = borde de arriba del panel
  function espiVIH(y) {
    var s = pnPan(2, y, 436, 240, NA, 'pnE'), i, x;
    function dato(x, yy, c, n, d) { return T(x, yy, n, 14, c, 'start') + d.map(function (q, k) { return T(x, yy + 16 + 15 * k, q, 12.5, '#fff', 'start'); }).join(''); }
    function guia(a, b, c, d, col) { return D('M' + a + ' ' + b + 'L' + c + ' ' + d, 0, col, 1.8) + C(c, d, 3.2, col, ' stroke="#0A0D20" stroke-width="1"'); }
    s += T(220, y + 26, 'ESPÍCULA DEL VIH: 3 gp120 + 3 gp41', 14.5, '#FFC06B') + T(220, y + 43, 'las dos salen de cortar la gp160', 12.5, '#fff');
    // envoltura: bicapa cortada
    for (i = 0; i < 13; i++) { x = 154 + i * 11; s += D('M' + x + ' ' + (y + 178) + 'V' + (y + 203), 0, '#FFD86B', 2.4) + esfera(x, y + 176, 5.6, 'Az') + esfera(x, y + 205, 5.6, 'Az'); }
    // gp41: tallo, tramo que cruza la envoltura y cola
    s += [-17, 17, 0].map(function (dx) { var c = 220 + dx, r = 'M' + c + ' ' + (y + 118) + 'V' + (y + 212) + 'q' + (dx < 0 ? -9 : 9) + ' 7 0 14'; return D(r, 0, '#0A0D20', 13) + D(r, 0, '#FFA62B', 9.5) + D('M' + (c - 2.5) + ' ' + (y + 124) + 'V' + (y + 208), 0, '#FFE3B0', 2); }).join('');
    // péptido de fusión: la punta de gp41, bajo la cabeza
    s += D('M237 ' + (y + 142) + 'q13 -1 15 -13', 0, '#0A0D20', 8) + D('M237 ' + (y + 142) + 'q13 -1 15 -13', 0, '#B5F08A', 5);
    // gp120: tres cabezas de dos lóbulos, con asa V3 arriba, sitio de CD4 al costado y glúcidos
    s += [[186, 98, -1], [254, 98, 1], [220, 104, 0]].map(function (q) {
      var c = q[0], b = y + q[1], k = q[2], g = k ? [[k * 23, 12], [k * 14, -21]] : [[-15, 15], [15, 13]];
      return D('M' + (c - 7) + ' ' + (b - 16) + 'q-3 -17 7 -17t7 17', 0, '#0A0D20', 7) + D('M' + (c - 7) + ' ' + (b - 16) + 'q-3 -17 7 -17t7 17', 0, '#8FDBFF', 4) +
        C(c + 1, b + 11, 17, 'url(#lxRo)', ' stroke="#0A0D20" stroke-width="1.5"') + C(c, b - 4, 19, 'url(#lxRo)', ' stroke="#0A0D20" stroke-width="1.5"') +
        g.map(function (h) { return D('M' + (c + h[0] * .8) + ' ' + (b + h[1] * .8) + 'l' + h[0] * .5 + ' ' + h[1] * .5, 0, '#C6E000', 2.5) + esfera(c + h[0] * 1.35, b + h[1] * 1.35, 4, 'Ve'); }).join('');
    }).join('') + E(168, y + 97, 4.5, 8, '#33156F', ' stroke="#D9BFFF" stroke-width="1.5"');
    s += dato(14, y + 70, '#8FDBFF', 'Asa V3', ['se une a CCR5', 'o CXCR4']) + guia(66, y + 66, 180, y + 66, '#8FDBFF');
    s += dato(14, y + 122, '#D9BFFF', 'Sitio de CD4', ['se une al', 'linfocito T']) + guia(106, y + 117, 167, y + 98, '#D9BFFF');
    s += dato(14, y + 176, '#C6E000', 'Glúcidos', ['la ocultan de los', 'anticuerpos']) + guia(80, y + 171, 156, y + 116, '#C6E000');
    s += dato(304, y + 68, '#FF9CC8', 'gp120: cabeza', ['parte externa']) + guia(300, y + 64, 262, y + 92, '#FF9CC8');
    s += dato(304, y + 107, '#B5F08A', 'Péptido de fusión', ['se inserta en la', 'membrana celular']) + guia(300, y + 103, 251, y + 132, '#B5F08A');
    s += dato(304, y + 162, '#FFC06B', 'gp41: tallo', ['cruza la envoltura']) + guia(300, y + 158, 239, y + 160, '#FFC06B');
    s += dato(304, y + 204, '#FFC06B', 'Cola', ['dentro del virus']) + guia(300, y + 200, 292, y + 200, '#FFC06B') + D('M292 ' + (y + 200) + 'V' + (y + 220) + 'H242', 0, '#FFC06B', 1.8);
    return s;
  }
  // 1 ácido nucleico · 2 capsómero · 3 cápside · 4 envoltura · 5 gp120 · 6 gp41 · 7 transcriptasa inversa
  LAM.virus = function (N) {
    var s = pnDefs() + pnPan(2, 2, 168, 416, AZ, 'pnA') + pnPan(176, 2, 262, 416, RO, 'pnD'), i, a, cx = 86, cy = 210, r;
    function cinta(p, w, c) { return D(pnD(p), 0, '#0A0D20', w + 3) + D(pnD(p), 0, c || '#8FA600', w) + p.filter(function (q, n) { return n % 3 === 0; }).map(function (q, n) { return C(q[0].toFixed(1), q[1].toFixed(1), w * .45, ['#FF9CC8', '#8FDBFF', '#FFE066', '#B5F08A'][n % 4]); }).join(''); }
    s += T(86, 28, 'DESNUDO', 14.5, '#8FDBFF') + T(307, 28, 'CON ENVOLTURA: VIH', 14.5, '#FF9CC8');
    // desnudo: hexágono de capsómeros y su genoma
    var v = [0, 1, 2, 3, 4, 5].map(function (n) { var g = -Math.PI / 2 + n * Math.PI / 3; return [cx + 66 * Math.cos(g), cy + 66 * Math.sin(g)]; });
    s += E(cx, 298, 50, 6, '#000', ' fill-opacity=".35"') + D(pnD(v) + 'Z', '#120A2A', '#33156F', 12);
    v.forEach(function (p, n) { var q = v[(n + 1) % 6], m; for (m = 0; m < 4; m++) s += esfera(p[0] + (q[0] - p[0]) * m / 4, p[1] + (q[1] - p[1]) * m / 4, 9.4, m ? 'Mo' : 'Az'); });
    s += cinta(pnRuta(80, function (t) { var z = t * 6 * Math.PI, q = 7 + 30 * t; return [cx + q * Math.cos(z), cy + q * Math.sin(z)]; }), 5);
    // VIH: espículas (gp120 + gp41), bicapa, matriz, cápside cónica
    cx = 307; cy = 212; r = 88;
    for (i = 0; i < 14; i++) { a = i * 360 / 14; s += G('translate(' + cx + ' ' + cy + ') rotate(' + a.toFixed(1) + ')', D('M0 ' + (6 - r) + 'V' + (-r - 15), 0, '#0A0D20', 8) + D('M0 ' + (6 - r) + 'V' + (-r - 15), 0, '#FFC06B', 5) + [[-6, 0], [6, 0], [0, -5]].map(function (q) { return esfera(q[0], -r - 18 + q[1], 6, 'Ro'); }).join('')); }
    s += C(cx, cy, r + 4, '#3A2608') + C(cx, cy, r - 15, '#1A1236');
    for (i = 0; i < 48; i++) { a = i * Math.PI / 24; s += D('M' + (cx + (r - 1) * Math.cos(a)).toFixed(1) + ' ' + (cy + (r - 1) * Math.sin(a)).toFixed(1) + 'L' + (cx + (r - 11) * Math.cos(a)).toFixed(1) + ' ' + (cy + (r - 11) * Math.sin(a)).toFixed(1), 0, '#FFD86B', 2.2) + esfera(cx + (r + 1) * Math.cos(a), cy + (r + 1) * Math.sin(a), 5.4, 'Az'); }
    for (i = 0; i < 42; i++) { a = i * Math.PI / 21; s += esfera(cx + (r - 14) * Math.cos(a), cy + (r - 14) * Math.sin(a), 4.8, 'Ac'); }
    var con = 'M-22 -48Q0 -60 22 -48L40 38Q0 60 -40 38Z';
    s += G('translate(' + cx + ' ' + cy + ')', D(con, '#33156F', '#0A0D20', 12) + D(con, '#1B0A40', '#A66BEF', 8) + D(con, 0, '#E3CBFF', 8, ' stroke-dasharray="1 9"'));
    s += [-9, 11].map(function (dx) { return cinta(pnRuta(40, function (t) { return [cx + dx + 5 * Math.sin(t * 5 * Math.PI), cy - 38 + 68 * t]; }), 4); }).join('');
    s += [[-20, 26], [24, 14]].map(function (q) { return E(cx + q[0], cy + q[1], 9, 7, 'url(#lxVe)', ' stroke="#0A0D20" stroke-width="1.5"'); }).join('');
    return svg(s + L(N, 0, 86, 344, 86, 222) + L(N, 1, 72, 60, 50, 168) + L(N, 2, 118, 98, 118, 160) + L(N, 3, 372, 354, 356, 288) + L(N, 4, 226, 66, 258, 112) + L(N, 5, 382, 66, 349, 126) + L(N, 6, 306, 394, 287, 240) + espiVIH(424), 668, 'Virus desnudo y virus con envoltura (VIH), en corte, y su espícula en detalle: gp120 y gp41');
  };
  // los 7 grupos de Baltimore: del genoma (izquierda) al ARNm (derecha), con el paso intermedio
  LAM.baltimore = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 570, AZ, 'pnA'), AD = '#4CC4FF', AR = '#FFB03A', y0 = 80, dy = 74;
    function hebra(x, y, c) { var d = 'M' + (x - 26) + ' ' + y + 'q6.5 -7 13 0t13 0t13 0t13 0'; return D(d, 0, '#0A0D20', 6.5) + D(d, 0, c, 3.8); }
    // a: colores de las cadenas; corta: la segunda cadena está incompleta
    function acido(x, y, a, corta) {
      if (a.length < 2) return hebra(x, y, a[0]);
      var d = 'M' + (x - 26) + ' ' + (y + 6) + (corta ? 'q6.5 -7 13 0' : 'q6.5 -7 13 0t13 0t13 0t13 0');
      return hebra(x, y - 6, a[0]) + D(d, 0, '#0A0D20', 6.5) + D(d, 0, a[1], 3.8);
    }
    function punta(x1, x2, y) { return D('M' + x1 + ' ' + y + 'H' + (x2 - 3), 0, '#5BB8EA', 2.6) + D('M' + (x2 - 8) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 8) + ' ' + (y + 5), 0, '#5BB8EA', 2.6); }
    var f = [[[AD, AD]], [[AD], 'ADN'], [[AR, AR]], [[AR]], [[AR]], [[AR], 'ADN'], [[AD, AD], 'ADN', 1]];
    s += T(88, 28, 'GRUPO', 13, '#8FDBFF') + T(222, 28, 'GENOMA', 13, '#8FDBFF') + T(309, 28, 'PASO PREVIO', 13, '#8FDBFF') + T(398, 28, 'ARNm (+)', 13, '#FFC06B');
    var como = ['ARN polimerasa', 'se completa', 'enzima del virus', '', 'enzima del virus', 'transcriptasa inversa', 'se repara'];   // con qué se logra el paso
    f.forEach(function (g, k) {
      var y = y0 + dy * k;
      if (k) s += D('M16 ' + (y - 37) + 'H424', 0, '#5BB8EA', 1.2, ' stroke-opacity=".3"');
      s += acido(222, y, g[0], g[2]);
      if (g[1]) s += punta(253, 277, y) + acido(309, y, [AD, AD]) + punta(341, 365, y);
      else if (k === 3) s += D('M254 ' + y + 'H362', 0, '#FFC06B', 2, ' stroke-dasharray="3 6"') + T(308, y - 7, 'ya es ARNm', 12.5, '#fff');
      else s += punta(253, 365, y);
      if (como[k]) s += T(309, y + 27, como[k], 12.5, '#fff');
      s += hebra(398, y, AR) + L(N, k, 88, y);
    });
    return svg(s, 574, 'Los siete grupos de Baltimore y su camino hasta el ARNm');
  };
  LAM.capsides = function (N, _h, k) {
    k = k || 0; var s = '', i, j, v;
    if (k === 0) {
      v = [0, 1, 2, 3, 4, 5].map(function (n) { var a = -Math.PI / 2 + n * Math.PI / 3; return [92 * Math.cos(a), 92 * Math.sin(a)]; }); var t = [0, 1, 2].map(function (n) { var a = -Math.PI / 2 + Math.PI + n * 2 * Math.PI / 3; return [52 * Math.cos(a), 52 * Math.sin(a)]; });
      function tri(a, b, c, f) { return D(pnD([a, b, c]) + 'Z', f, '#1B0A40', 2.5); }
      var cs = ['#C99BFF', '#A66BEF', '#8A55DD', '#6E3FC0', '#54299A', '#7A48CF'], u = [t[1], t[2], t[0]];   // t: abajo, arriba-izq., arriba-der.
      s = E(0, 104, 74, 9, '#000', ' fill-opacity=".35"') + tri(v[0], t[1], t[2], cs[0]) + tri(v[0], v[1], t[2], cs[1]) + tri(v[1], v[2], t[2], cs[3]) + tri(v[2], t[2], t[0], cs[3]) + tri(v[2], v[3], t[0], cs[4]) + tri(v[3], v[4], t[0], cs[4]) + tri(v[4], t[0], t[1], cs[2]) + tri(v[4], v[5], t[1], cs[2]) + tri(v[5], v[0], t[1], cs[1]) + tri(t[0], t[1], t[2], cs[5]);
      s += v.concat(t).map(function (p) { return esfera(p[0], p[1], 9, 'Or'); }).join('');
      s = G('translate(220 118)', s) + T(66, 60, '20 caras', 15.5, '#FFE066') + T(66, 80, 'triangulares', 14, '#fff') + T(372, 196, '12 vértices', 15.5, '#FFE066');
    }
    if (k === 1) {
      // cilindro visto de costado: cada vuelta de capsómeros es media elipse que se afina hacia los bordes
      var cy = 132, RA = 64, rx = 21, x0 = 62, paso = 12.6, vu = 18, nb = 11, xf = x0 + paso * vu, q, a, f, lz, col = [[11, 74, 120], [28, 176, 246], [158, 224, 255]];
      s = E(190, 216, 150, 8, '#000', ' fill-opacity=".35"') + D('M' + x0 + ' ' + (cy - RA) + 'H' + xf + 'V' + (cy + RA) + 'H' + x0 + 'A' + rx + ' ' + RA + ' 0 0 1 ' + x0 + ' ' + (cy - RA) + 'Z', '#07304E');
      for (i = 0; i <= vu; i++) for (j = 0; j < nb; j++) {
        a = ((j + .5) / nb - .5) * Math.PI; lz = Math.max(0, Math.cos(a + .55)); q = lz < .6 ? lz / .6 : 1 + (lz - .6) / .4; f = Math.min(1, Math.floor(q)); q -= f;
        s += E(x0 + i * paso + paso * (j / nb - .5) - rx * Math.cos(a), cy + RA * Math.sin(a), 7.2, Math.max(3, RA * Math.PI / nb / 2 * Math.cos(a) + 1.2), 'rgb(' + col[f].map(function (c, m) { return Math.round(c + (col[f + 1][m] - c) * q); }).join(',') + ')', ' stroke="#07304E" stroke-width="1"');
      }
      // cara del corte: capsómeros en rueda y canal del centro, de donde sale el ARN enrollado
      s += E(xf, cy, rx, RA, '#0E5E92', ' stroke="#D3F2FF" stroke-width="2"');
      for (i = 0; i < 16; i++) { a = i * Math.PI / 8; s += D('M' + (xf + rx * .5 * Math.cos(a)).toFixed(1) + ' ' + (cy + RA * .5 * Math.sin(a)).toFixed(1) + 'L' + (xf + rx * Math.cos(a)).toFixed(1) + ' ' + (cy + RA * Math.sin(a)).toFixed(1), 0, '#8FDBFF', 1.6); }
      s += E(xf, cy, rx * .52, RA * .52, '#061526', ' stroke="#8FDBFF" stroke-width="1.5"');
      var vue = 4, pt = function (t) { var g = t * 2 * Math.PI * vue; return [xf + 2 + 104 * t - 8 * Math.cos(g), cy - 25 * Math.sin(g)]; }, tr = function (d) { var h = ''; for (var m = 0; m < vue * 2; m++) if ((m % 2 === 0) === d) { var c = pnD(pnRuta(14, function (u) { return pt((m + .5 + u) / (vue * 2) > 1 ? 1 : (m + .5 + u) / (vue * 2)); })); h += D(c, 0, '#0A0D20', 8.5) + D(c, 0, d ? '#C6E000' : '#7F9200', 5.2); } return h; };
      s += tr(false) + tr(true);
      s += D('M128 48L140 82', 0, '#8FDBFF', 2) + C(140, 84, 4, '#8FDBFF', ' stroke="#0E1024" stroke-width="1.5"') + T(120, 40, 'capsómeros', 15.5, '#8FDBFF') + T(360, 84, 'ARN', 15.5, '#D9F2A0') + T(360, 190, 'enrollado', 13.5, '#fff');
    }
    if (k === 2) {
      s = R(2, 206, 436, 42, 18, '#2F7D4A') + D('M4 208H436', 0, '#7ED69A', 5) + fago(220, 206, 1.9, 1);
      s += [['cabeza', 'con el genoma', 90, 54, 178, 60], ['cola', 'pasa el ADN', 356, 118, 234, 140], ['fibras', 'reconocen', 82, 142, 166, 172]].map(function (q) { return D('M' + (q[2] + (q[2] < 200 ? 50 : -54)) + ' ' + q[3] + 'L' + q[4] + ' ' + q[5], 0, '#FFC06B', 2) + C(q[4], q[5], 4, '#FFC06B', ' stroke="#0E1024" stroke-width="1.5"') + T(q[2], q[3] - 2, q[0], 16, '#FFC06B') + T(q[2], q[3] + 16, q[1], 13.5, '#fff'); }).join('') + T(74, 234, 'bacteria', 14, '#D5F7A8');
    }
    return svg(pnDefs() + pnPan(2, 2, 436, 246, CO[k], ['pnD', 'pnA', 'pnE'][k]) + s, 250, 'Virus de forma ' + (N[k] || ''));
  };
  LAM.capsides.zigzag = true;
  // 1 fijación · 2 penetración · 3 síntesis · 4 ensamblaje · 5 lisis · 6 profago · 7 división · 8 inducción
  LAM.cicloviral = function (N) {
    var CR = '#8FDBFF', VI = '#FF5FA2', s = pnDefs() + pnPan(2, 2, 436, 434, RO, 'pnB') + pnPan(2, 444, 436, 208, '#7BE03A', 'pnC');
    function crom(x, prof) { return vpAnillo(x, 0, 22, 11, 8, 2.2, CR, '#1CB0F6', 2) + (prof ? D('M' + (x - 9) + ' -10Q' + x + ' -14 ' + (x + 9) + ' -10', 0, '#0A0D20', 9) + D('M' + (x - 9) + ' -10Q' + x + ' -14 ' + (x + 9) + ' -10', 0, VI, 6) : ''); }
    function adnv(x, y) { return D('M' + x + ' ' + y + 'q5 -9 10 0t10 0t10 0', 0, VI, 3.8); }
    function nota(x, y, t, c) { return T(x, y, t, 12.5, c || '#fff'); }
    s += T(430, 28, 'CICLO LÍTICO', 14, '#FF9CC8', 'end') + T(410, 474, 'CICLO LISOGÉNICO', 14, '#B5F08A', 'end');
    s += vpBac(74, 172, 118, 56, 'Ve', crom(0)) + fago(74, 144, .76, 1) + D('M74 186V206', 0, CR, 1.8) + nota(74, 219, 'cromosoma', CR);
    s += vpBac(220, 172, 118, 56, 'Ve', crom(26) + adnv(-46, 4)) + fago(196, 144, .76, 0) + D('M196 146V168', 0, VI, 3.8) + D('M184 182V206', 0, VI, 1.8) + nota(180, 219, 'ADN viral', '#FF9CC8') + nota(228, 96, 'cápside', '#D9BFFF').replace('middle', 'start') + nota(228, 111, 'vacía', '#D9BFFF').replace('middle', 'start');
    s += vpBac(366, 172, 118, 56, 'Ve', adnv(-46, -11) + adnv(10, 15) + vpCap(-30, 11, .7) + vpCap(-6, -9, .7) + vpCap(15, -10, .7) + D('M-12 7v15M33 -12v15M40 -9v15', 0, '#4CC4FF', 4)) + nota(362, 134, 'ADN, cápsides y colas');
    s += vpBac(330, 336, 142, 72, 'Ve', [-46, -15, 16, 47].map(function (x) { return fago(x, 24, .45, 1); }).join(''));
    s += vpBac(138, 336, 136, 72, 'Ve', '', 1) + [[92, 348, .5, -14], [132, 368, .5, 6], [174, 352, .5, 12], [226, 306, .5, 34]].map(function (f) { return fago(f[0], f[1], f[2], 1, f[3]); }).join('');
    s += flecha('M138 172H152', '#fff') + punta(158, 172, 0, '#fff') + flecha('M284 172H298', '#fff') + punta(304, 172, 0, '#fff') + D('M356 206V286', 0, '#fff', 3.5) + punta(356, 292, 90, '#fff') + flecha('M254 340H222', '#fff') + punta(216, 340, 180, '#fff');
    s += nota(330, 425, 'cabeza + cola + fibras') + nota(138, 425, 'la lisozima rompe la pared');
    s += vpBac(78, 542, 118, 56, 'Ve', crom(0, 1)) + vpBac(222, 516, 96, 44, 'Ve', crom(0, 1)) + vpBac(222, 568, 96, 44, 'Ve', crom(0, 1)) + vpBac(362, 542, 118, 56, 'Ve', crom(24) + adnv(-46, 4));
    s += flecha('M142 542H158', '#fff') + punta(166, 542, 0, '#fff') + flecha('M276 542H290', '#fff') + punta(297, 542, 0, '#fff');
    s += D('M236 204C236 246 120 232 72 242S20 290 20 340C20 420 30 470 48 504', 0, '#7BE03A', 3.5, ' stroke-dasharray="7 8"') + punta(51, 509, 62, '#7BE03A') + nota(142, 268, 'fagos como el lambda', '#B5F08A') + D('M418 522C432 480 432 290 420 212', 0, '#FF9CC8', 3.5, ' stroke-dasharray="7 8"') + punta(418, 206, 258, '#FF9CC8');
    s += nota(78, 639, 'la bacteria no muere') + nota(222, 639, 'las dos con profago') + nota(362, 639, 'por luz UV o estrés');
    return svg(s + L(N, 0, 74, 48) + L(N, 1, 204, 48) + L(N, 2, 366, 106) + L(N, 3, 330, 395) + L(N, 4, 138, 395) + L(N, 5, 78, 610) + L(N, 6, 222, 610) + L(N, 7, 362, 610), 654, 'Ciclo lítico y ciclo lisogénico de un bacteriófago');
  };
  // 1 fijación · 2 transcriptasa inversa · 3 integrasa · 4 provirus · 5 síntesis · 6 gemación
  LAM.vih = function (N) {
    var s = '<defs>' + grad('vhA', '#3A1530', '#160D20') + grad('vhB', '#17466E', '#0B1630') + '</defs>' + R(0, 0, 440, 505, 14, 'url(#vhA)'), i, LV = '#C6E000', VI = '#FF5FA2';
    s += D('M-10 132H290C306 132 304 84 340 84S374 132 390 132H450V515H-10Z', 'url(#vhB)') + T(220, 482, 'citoplasma del linfocito T CD4', 14, '#8FDBFF');
    var m = 'M-10 132H290C306 132 304 84 340 84S374 132 390 132H450'; s += D(m, 0, '#0A0D20', 17) + D(m, 0, '#1CB0F6', 14) + D(m, 0, '#0B3A5C', 6) + D(m, 0, '#8FDBFF', 14, ' stroke-dasharray="1 13" stroke-opacity=".55"');
    // virus que se fija, receptor CD4 y correceptor
    s += vpVir(82, 70, 32, 'Na', 'Ro') + D('M82 132V118M74 114L82 120L90 114', 0, '#0A0D20', 8) + D('M82 132V118M74 114L82 120L90 114', 0, '#7BE03A', 5) + R(100, 118, 9, 26, 4, 'url(#lxAz)', ' stroke="#0A0D20"') + T(136, 116, 'CD4 y CCR5', 13, '#B5F08A', 'start');
    // virus que sale
    s += [-150, -115, -80, -45, -10].map(function (a) { var r = a * Math.PI / 180; return D('M' + (340 + 32 * Math.cos(r)).toFixed(1) + ' ' + (112 + 32 * Math.sin(r)).toFixed(1) + 'L' + (340 + 41 * Math.cos(r)).toFixed(1) + ' ' + (112 + 41 * Math.sin(r)).toFixed(1), 0, '#E9E4FF', 2.4) + esfera(340 + 43 * Math.cos(r), 112 + 43 * Math.sin(r), 4.2, 'Ro'); }).join('') + vpCap(340, 114, 1.25) + vpVir(404, 44, 17, 'Na', 'Ro') + D('M366 74L378 64', 0, '#fff', 3) + punta(381, 61, -40, '#fff');
    // ARN → ADN
    s += D('M82 146V166', 0, '#fff', 3.5) + punta(82, 172, 90, '#fff') + vpOnda(36, 190, 88, 4, 5, LV, 3.5) + T(32, 194, 'ARN', 13, '#D9F2A0', 'end') + D('M82 202V252', 0, '#fff', 3.5) + punta(82, 258, 90, '#fff') + G('translate(82 226)', E(0, 0, 25, 17, 'url(#lxNa)', ' stroke="#0A0D20" stroke-width="1.5"') + D('M-25 2H25', 0, '#0A0D20', 5) + E(-8, -8, 7, 3, '#fff', ' fill-opacity=".5"'));
    s += vpOnda(38, 276, 86, 3, 7, VI, 3.5) + D(pnD(pnRuta(36, function (t) { return [38 + 86 * t, 276 - 7 * Math.sin(t * 6 * Math.PI)]; })), 0, '#FFB3D3', 3) + T(34, 280, 'ADN', 13, '#FF9CC8', 'end');
    // núcleo con el provirus
    s += C(238, 330, 84, 'url(#lxUv)', ' stroke="#D9BFFF" stroke-width="3" stroke-opacity=".8"') + C(238, 330, 74, '#1B0A40', ' fill-opacity=".6"') + G('rotate(-90 238 330)', adn(238, 264, 396, 15, 60, 'ATGCTA', 6)) + R(214, 312, 50, 36, 9, 'none', ' stroke="#FF5FA2" stroke-width="3.5" class="pulso"') + T(204, 386, 'núcleo', 13.5, '#D9BFFF');
    s += D('M124 290C140 300 148 306 154 312', 0, '#fff', 3.5) + punta(159, 315, 38, '#fff') + G('translate(150 336)', D('M-15 -10A17 17 0 1 0 -15 10L-2 0Z', 'url(#lxAz)', '#0A0D20', 1.5, ' transform="rotate(180)"'));
    // sale ARN, ribosoma y proteínas
    s += D('M318 312C338 300 344 292 350 280', 0, '#fff', 3.5) + punta(352, 275, -65, '#fff') + vpOnda(322, 254, 92, 4, 5, LV, 3.5) + E(368, 246, 17, 11, 'url(#lxCg)', ' stroke="#0A0D20" stroke-width="1.5"') + E(368, 263, 12, 7, 'url(#lxNa)', ' stroke="#0A0D20" stroke-width="1.5"') + perlas([[378, 236], [388, 228], [398, 232], [408, 226]], 5) + D('M352 226V158', 0, '#fff', 3.5) + punta(352, 152, -90, '#fff') + vpCap(376, 196, .7) + vpCap(398, 184, .7);
    return recorta(svg(s + L(N, 0, 178, 30, 100, 104) + L(N, 1, 230, 174, 104, 222) + L(N, 2, 64, 372, 160, 344) + L(N, 3, 238, 430, 238, 346) + L(N, 4, 372, 306, 370, 268) + L(N, 5, 300, 60, 318, 88), 505, 'Ciclo del VIH en un linfocito T CD4: fijación, transcripción inversa, integración, síntesis y gemación'));
  };
  // prueba rápida del VIH: tres resultados (C = control, T = anticuerpos)
  LAM.pruebavih = function () {
    var s = pnDefs() + pnPan(2, 2, 296, 436, MO, 'pnD');
    [['No reactivo', 'solo la raya C', 1, 0, '#7BE03A'], ['Reactivo', 'rayas C y T: falta confirmar', 1, 1, '#FF9CC8'], ['No válido', 'sin raya C: repetir la prueba', 0, 1, '#FFC06B']].forEach(function (r, k) {
      var y = 18 + 140 * k;
      s += T(150, y + 14, r[0], 16.5, r[4]) + R(24, y + 26, 252, 62, 14, '#0A0D20') + R(26, y + 26, 248, 58, 13, '#F4F1FB', ' stroke="#C9C1E6" stroke-width="2"');
      s += E(64, y + 55, 17, 13, '#D9D2EE', ' stroke="#A99FC8" stroke-width="2"') + E(64, y + 55, 9, 7, '#D6263F') + R(112, y + 41, 112, 28, 6, '#FFFFFF', ' stroke="#A99FC8" stroke-width="2"');
      s += T(136, y + 38, 'T', 12, '#4A3F73') + T(200, y + 38, 'C', 12, '#4A3F73') + (r[3] ? R(133, y + 43, 6, 24, 1, '#D81B72') : '') + (r[2] ? R(197, y + 43, 6, 24, 1, '#D81B72') : '');
      s += T(150, y + 108, r[1], 14, '#fff') + (k < 2 ? D('M28 ' + (y + 122) + 'H272', 0, '#A99FC8', 1.2, ' stroke-opacity=".35" stroke-dasharray="2 6"') : '');
    });
    return svg(s, 440, 'Prueba rápida de VIH: no reactivo, reactivo y no válido').replace('viewBox="0 0 440 440"', 'viewBox="0 0 300 440" class="alta" style="max-width:300px"');
  };
  // 1 viroide · 2 proteína normal · 3 prión · 4 contagia su forma · 5 fibras · 6 placas
  LAM.viroprion = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 122, '#7BE03A', 'pnC') + pnPan(2, 132, 436, 446, RO, 'pnB'), i, v = '';
    v += vpAnillo(120, 84, 74, 24, 16, 4, '#C6E000', '#8FA600', 3.2) + T(120, 89, 'ARN circular', 14, '#D9F2A0') + flecha('M212 84H246', '#fff') + punta(254, 84, 0, '#fff');
    v += G('translate(334 82)', E(2, 40, 56, 7, '#000', ' fill-opacity=".35"') + D('M-58 6C-60 -24 -24 -34 0 -28C30 -36 62 -22 58 8C54 36 24 38 0 32C-24 40 -54 34 -58 6Z', 'url(#lxPp)', '#6B4316', 2) + [[-30, -8], [6, -14], [34, 2], [-8, 14], [22, 20], [-38, 16]].map(function (p) { return D('M' + (p[0] - 4) + ' ' + p[1] + 'q4 4 8 0', 0, '#6B4316', 2); }).join('') + D('M-48 -10L-26 2L-34 22M18 -26L24 -6L48 -10', 0, '#4A2A10', 3)) + T(334, 136, 'papa deformada', 13.5, '#E9BE7A');
    s += G('translate(26 -6) scale(.88)', v); v = s; s = '';
    function nota(x, y, t, c) { return T(x, y, t, 12.5, c || '#fff'); }
    function raya(y) { return D('M16 ' + y + 'H424', 0, '#FF9CC8', 1.2, ' stroke-opacity=".3" stroke-dasharray="2 6"'); }
    // PrP normal: tres hélices alfa y dos láminas beta cortas; prión: casi todo lámina beta
    function normal() {
      var lz = 'M40 -4C44 -18 60 -16 66 -2M66 74C70 88 88 88 96 76M96 6C100 -12 116 -10 122 8';
      return D(lz, 0, '#0A0D20', 7) + D(lz, 0, '#8FDBFF', 4) + [[34, 0], [66, 2], [98, 4]].map(function (h) { return G('translate(' + h[0] + ' ' + h[1] + ') rotate(90)', resorte(0, 0, 72, 12, 3, '#0A4A78', '#1CB0F6', '#D3F2FF', 8.5)); }).join('') + [['translate(124 20)'], ['translate(168 42) scale(-1 1)']].map(function (q) { return G(q[0], D('M0 -5H26V-12L44 0L26 12V5H0Z', '#7BE03A', '#0A0D20', 2)); }).join('');
    }
    function malo() { return [0, 17, 34, 51, 68].map(function (y, m) { return plegada(-52, y, 104, m % 2 ? -1 : 1, '#8E1F52', '#FF5FA2'); }).join(''); }
    function mini(x, y) { return G('translate(' + x + ' ' + (y - 13) + ') scale(.36)', malo()); }
    // la PrP normal va anclada a la membrana de la neurona
    s += D('M98 282V300', 0, '#0A0D20', 7) + D('M98 282V300', 0, '#FFC06B', 4);
    for (i = 0; i < 17; i++) s += D('M' + (18 + i * 10.4).toFixed(1) + ' 304V324', 0, '#FFD86B', 2.2) + esfera(18 + i * 10.4, 303, 5, 'Az') + esfera(18 + i * 10.4, 325, 5, 'Az');
    s += G('translate(2 208)', normal()) + nota(100, 346, '3 hélices alfa, en la neurona', '#8FDBFF');
    s += nota(216, 226, 'se pliega', '#FFC06B') + nota(216, 241, 'mal', '#FFC06B') + flecha('M196 256H224', '#fff') + punta(234, 256, 0, '#fff') + G('translate(330 217)', malo()) + nota(330, 314, 'casi todo lámina beta', '#FF9CC8') + nota(330, 330, 'sin ADN ni ARN', '#fff');
    // contagio: 1 → 2 → 4
    s += raya(358) + mini(44, 424) + T(74, 429, '+', 20, '#fff') + G('translate(86 408) scale(.36)', normal()) + flecha('M154 424H172', '#fff') + punta(181, 424, 0, '#fff') + mini(212, 424) + mini(256, 424) + flecha('M284 424H300', '#fff') + punta(309, 424, 0, '#fff') + mini(342, 412) + mini(386, 412) + mini(342, 445) + mini(386, 445);
    s += nota(306, 380, 'cada prión convierte a otra PrP') + raya(464);
    // fibras de amiloide: láminas beta apiladas que giran
    s += [518, 556].map(function (y, f) { for (var o = '', n = 0; n < 19; n++) { var h = 6 + 11 * Math.abs(Math.cos(n * .33 + f)); o += D('M' + (22 + n * 8.6).toFixed(1) + ' ' + (y - h).toFixed(1) + 'V' + (y + h).toFixed(1), 0, '#0A0D20', 8.5) + D('M' + (22 + n * 8.6).toFixed(1) + ' ' + (y - h).toFixed(1) + 'V' + (y + h).toFixed(1), 0, n % 2 ? '#FF5FA2' : '#D93B80', 5.5); } return o; }).join('');
    s += nota(100, 588, 'láminas beta apiladas', '#FF9CC8') + flecha('M200 537H226', '#fff') + punta(236, 537, 0, '#fff');
    s += G('translate(326 530) scale(.92)', D('M-66 14C-76 -12 -56 -40 -30 -42C-14 -58 22 -56 34 -42C60 -42 74 -16 64 4C70 24 48 36 32 30C16 42 -12 40 -20 30C-42 38 -62 30 -66 14Z', 'url(#lxRo)', '#8E1F52', 2.5) + D('M-46 -14q14 -14 26 -2M-20 -34q10 14 28 4M14 -22q14 -10 30 4M-34 14q16 -12 30 2M8 10q18 -14 36 0M30 -34q4 10 16 12', 0, '#8E1F52', 3) + [[-36, 0, 7], [-6, -12, 8], [22, -4, 6], [44, -8, 7], [-14, 18, 6], [24, 20, 7], [-50, 12, 4], [6, -40, 5]].map(function (p) { return C(p[0], p[1], p[2], '#2A0A1C', ' stroke="#6E1640" stroke-width="1.5"'); }).join('')) + nota(326, 588, 'encéfalo con huecos', '#FF9CC8');
    return svg(v + L(N, 0, 132, 24, 132, 48) + G('translate(0 -20)', s + L(N, 1, 92, 176) + L(N, 2, 330, 176) + L(N, 3, 100, 380) + L(N, 4, 78, 482) + L(N, 5, 386, 484, 346, 514)), 580, 'Viroide: ARN circular que enferma a la papa. Prión: proteína mal plegada que contagia su forma, forma fibras y daña el encéfalo');
  };
  // las tres cubiertas de una bacteria en grande; y = borde de arriba del panel
  function cubiertas(y) {
    var s = '', i, j, x;
    function dato(yy, c, n, d) { return T(276, yy, n, 14, c, 'start') + d.map(function (q, k) { return T(276, yy + 16 + 15 * k, q, 12.5, '#fff', 'start'); }).join('') + D('M270 ' + (yy - 5) + 'H254', 0, c, 1.8); }
    // cápsula: cadenas de polisacáridos
    for (j = 0; j < 3; j++) for (i = 0; i < 24; i++) s += esfera(18 + i * 10, y + 50 + j * 17 + 4.5 * Math.sin(i * .9 + j), 4.6, 'Ve');
    // pared: hileras de NAG y NAM unidas por péptidos cortos
    for (j = 0; j < 3; j++) { for (i = 0; i < 16; i++) if (j < 2 && i % 2 === j % 2) s += D('M' + (20 + i * 15) + ' ' + (y + 112 + j * 22) + 'v22', 0, '#8FDBFF', 3); s += D('M18 ' + (y + 112 + j * 22) + 'H247', 0, '#0A0D20', 3); for (i = 0; i < 16; i++) s += HX3(20 + i * 15, y + 112 + j * 22, 8, i % 2 ? '#8A55DD' : '#C99BFF'); }
    // membrana: bicapa con hopanoides y una proteína de la respiración
    for (i = 0; i < 16; i++) { x = 20 + i * 15; s += D('M' + (x - 2.5) + ' ' + (y + 190) + 'v15m5 0v-15M' + (x - 2.5) + ' ' + (y + 226) + 'v-15m5 0v15', 0, '#FFD86B', 2.2) + esfera(x, y + 185, 7, 'Na') + esfera(x, y + 231, 7, 'Na'); }
    s += [57.5, 102.5].map(function (h) { return G('translate(' + h + ' ' + (y + 197) + ')', R(-4, -8, 8, 22, 4, '#FF5FA2', ' stroke="#0A0D20" stroke-width="1.5"')); }).join('');
    s += E(176, y + 208, 20, 34, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="2"') + E(169, y + 194, 6, 11, '#fff', ' fill-opacity=".45"') + D('M196 ' + (y + 240) + 'q10 10 22 8', 0, '#FFE066', 2.6) + punta(222, y + 247, -8, '#FFE066') + T(242, y + 252, 'ATP', 13, '#FFE066');
    s += T(76, y + 258, 'citoplasma', 12.5, '#7ED6C4');
    return pnPan(2, y, 436, 296, VE, 'pnC') + T(220, y + 28, 'SUS CUBIERTAS, DE AFUERA HACIA ADENTRO', 14, '#B5F08A') + G('translate(0 14)', s + dato(y + 62, '#C6E000', 'Cápsula', ['polisacáridos']) + dato(y + 122, '#C99BFF', 'Pared', ['azúcares unidos por', 'péptidos cortos']) + dato(y + 180, '#FFC06B', 'Membrana', ['bicapa de lípidos', 'con hopanoides']) + dato(y + 234, '#8FDBFF', 'Proteína', ['respiración celular']));
  }
  // 1 cápsula · 2 pared · 3 membrana · 4 nucleoide · 5 plásmido · 6 ribosomas · 7 pili · 8 flagelo
  LAM.bacteria = function (N) {
    var s = '<defs><radialGradient id="vpB"><stop offset="0" stop-color="#1F5A4A"/><stop offset="1" stop-color="#081A18"/></radialGradient></defs>' + R(0, 0, 440, 410, 14, 'url(#vpB)'), i, x, y, a;
    for (i = 0; i < 22; i++) s += C((i * 97) % 440, (i * 61) % 410, 1.5 + i % 3, '#7ED6C4', ' fill-opacity=".22"');
    function cap(x, y, w, h, f, x2) { var r = h / 2; return '<path d="M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z" fill="' + f + '"' + (x2 || '') + '/>'; }   // trazo y no rect: el PDF blanquea los rect grandes
    // flagelo y pili
    var fl = pnD(pnRuta(60, function (t) { return [322 + 110 * t, 212 + (6 + 16 * t) * Math.sin(t * 4.6 * Math.PI)]; }));
    s += D(fl, 0, '#0A0D20', 9) + D(fl, 0, '#FFC06B', 5.5);
    for (i = 0; i < 26; i++) { x = 78 + i * 9; s += D('M' + x + ' 118l' + (i % 3 - 1) * 4 + ' -22M' + x + ' 302l' + (i % 3 - 1) * 4 + ' 22', 0, '#B5F08A', 2.4); }
    s += D('M62 150C44 128 36 100 18 78', 0, '#0A0D20', 8) + D('M62 150C44 128 36 100 18 78', 0, '#B5F08A', 5);
    // capas
    s += cap(22, 108, 316, 204, '#7ED69A', ' fill-opacity=".3" stroke="#B9F5C9" stroke-width="2" stroke-opacity=".7"') + cap(38, 122, 284, 176, 'url(#lxMo)', ' stroke="#1B0A40" stroke-width="2"') + cap(52, 135, 256, 150, 'url(#lxNa)', ' stroke="#4A2400" stroke-width="2"') + cap(60, 143, 240, 134, '#0F3A3A') + cap(60, 143, 240, 134, 'url(#lxBa)', ' fill-opacity=".45"');
    s += '<rect x="45" y="128.500" width="270" height="163" rx="81" fill="none" stroke="#E3CBFF" stroke-opacity=".55" stroke-width="7" stroke-dasharray="2 9"/>';
    s += D('M96 128H250', 0, '#fff', 4, ' stroke-opacity=".5"');
    // ribosomas
    for (i = 0; i < 46; i++) { a = i * 2.4; x = 180 + (56 + (i * 37) % 50) * Math.cos(a); y = 210 + (36 + (i * 23) % 22) * Math.sin(a); s += esfera(x, y, 3.8, 'Cg') + esfera(x, y - 4, 2.6, 'Na'); }
    // nucleoide
    var nu = pnD(pnRuta(200, function (t) { var g = t * 2 * Math.PI; return [172 + 46 * Math.sin(5 * g) * (.7 + .3 * Math.cos(3 * g)), 212 + 30 * Math.cos(7 * g) * (.75 + .25 * Math.sin(2 * g))]; })) + 'Z';
    s += E(172, 212, 58, 40, '#0A1A30', ' fill-opacity=".7"') + D(nu, 0, '#0A0D20', 6) + D(nu, 0, '#1CB0F6', 3.6) + D(nu, 0, '#D3F2FF', 1, ' stroke-opacity=".8"');
    s += vpAnillo(256, 186, 13, 13, 8, 2.4, '#FF9CC8', '#FF5FA2', 2.2) + vpAnillo(262, 236, 10, 10, 6, 2.2, '#FF9CC8', '#FF5FA2', 2.2) + [[280, 212, 8], [286, 226, 5.5], [98, 224, 7]].map(function (q) { return esfera(q[0], q[1], q[2], 'Or'); }).join('');
    return recorta(svg(s + L(N, 0, 70, 380, 52, 290) + L(N, 1, 216, 380, 196, 291) + L(N, 2, 372, 380, 278, 268) + L(N, 3, 152, 70, 168, 200) + L(N, 4, 288, 70, 260, 174) + L(N, 5, 222, 26, 220, 156) + L(N, 6, 52, 28, 30, 92) + L(N, 7, 384, 150, 384, 220) + L(N, 8, 373, 284, 282, 214) + cubiertas(418), 716, 'Bacteria en corte con su cápsula, pared, membrana, nucleoide, plásmidos, ribosomas, pili y flagelo'));
  };
  // 1 filamento · 2 gancho · 3 cuerpo basal
  LAM.flagelo = function (N) {
    var s = pnDefs() + pnPan(2, 2, 436, 216, NA, 'pnE'), i;
    // motor en la envoltura de la bacteria: el filamento sale hacia la derecha
    s += R(2, 2, 60, 216, 18, '#0B2626') + R(40, 4, 26, 212, 0, '#0B2626');
    for (i = 0; i < 15; i++) s += esfera(70, 11 + i * 14, 6.4, 'Na') + esfera(94, 11 + i * 14, 6.4, 'Na') + D('M77 ' + (11 + i * 14) + 'H87', 0, '#FFD86B', 2);
    s += R(104, 4, 15, 212, 3, 'url(#lxMo)') + D('M111 8V214', 0, '#E3CBFF', 6, ' stroke-opacity=".5" stroke-dasharray="1 10"');
    s += R(58, 90, 74, 14, 5, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="1.5"') + [[54, 72, 13, 50], [72, 68, 11, 58], [90, 74, 9, 46], [106, 76, 11, 42]].map(function (q) { return R(q[0], q[1], q[2], q[3], 5, 'url(#lxRo)', ' stroke="#0A0D20" stroke-width="1.5"'); }).join('') + D('M48 58A34 40 0 0 0 48 136', 0, '#7BE03A', 3.5) + punta(49, 139, 40, '#7BE03A');
    s += D('M130 97C146 97 152 100 158 112', 0, '#0A0D20', 19) + D('M130 97C146 97 152 100 158 112', 0, '#7BE03A', 14) + D('M132 94C146 94 153 97 159 106', 0, '#E6FFC9', 3.5, ' stroke-opacity=".7"');
    var fl = pnD(pnRuta(80, function (t) { return [158 + 268 * t, 112 + 24 * Math.sin(t * 5 * Math.PI)]; }));
    s += D(fl, 0, '#0A0D20', 13) + D(fl, 0, '#FFC06B', 9) + D(fl, 0, '#8A4200', 9, ' stroke-opacity=".4" stroke-dasharray="1.5 7" style="stroke-linecap:butt"') + G('translate(0 -2)', D(fl, 0, '#FFF0CF', 2.4, ' stroke-opacity=".8"'));
    s += T(31, 204, 'interior', 12.5, '#7ED6C4') + T(31, 40, 'gira', 12.5, '#B5F08A') + D('M94 193H138M112 208H224', 0, '#fff', 1.6, ' stroke-opacity=".6"') + T(142, 197, 'membrana', 12.5, '#FFC06B', 'start') + T(228, 212, 'pared', 12.5, '#D9BFFF', 'start') + T(424, 180, 'empuja a la bacteria', 12.5, '#fff', 'end');
    return svg(s + L(N, 0, 322, 34, 296, 92) + L(N, 1, 184, 34, 146, 90) + L(N, 2, 210, 166, 96, 114), 220, 'Partes del flagelo bacteriano: filamento, gancho y cuerpo basal');
  };
  // Láminas en rejilla: devuelven el dibujo k; el nombre y la característica van debajo, dentro de la misma caja (.rejilla = columnas en PC)
  function celda(d, n) { return svg(pnDefs() + G('translate(70 42)', d), 84, n || '').replace('viewBox="0 0 440 84"', 'viewBox="0 0 140 84"'); }
  LAM.flagelotipos = function (N, _h, k) {
    k = k || 0;
    function o(x, y, g, l) { l = l || 26; return G('translate(' + x + ' ' + y + ') rotate(' + g + ')', D(pnD(pnRuta(20, function (t) { return [l * t, 4 * Math.sin(t * 3 * Math.PI)]; })), 0, '#FFC06B', 2.6)); }
    var q3 = [-32, 0, 32], F = ['', o(27, 0, 0, 34), q3.map(function (g) { return o(26, g * .16, g, 32); }).join(''), o(27, 0, 0, 32) + o(-27, 0, 180, 32), q3.map(function (g) { return o(26, g * .16, g, 30) + o(-26, g * .16, 180 - g, 30); }).join(''), [[-18, -13, -115], [0, -13, -90], [18, -13, -65], [-18, 13, 125], [0, 13, 90], [18, 13, 55], [27, 0, 0], [-27, 0, 180]].map(function (z) { return o(z[0], z[1], z[2], z[1] ? 16 : 24); }).join('')];
    return celda(F[k] + vpBac(0, 0, 56, 28, 'Ve'), N[k]);
  };
  LAM.flagelotipos.rejilla = 6;
  LAM.formasbact = function (N, _h, k) {
    k = k || 0;
    function co(l, c, r) { return l.map(function (p) { return esfera(p[0], p[1], r || 13, c) + E(p[0] - 4, p[1] - 5, 3.4, 2.2, '#fff', ' fill-opacity=".7"'); }).join(''); }
    function esp(n, am, w, l, c1, c2) { var p = pnD(pnRuta(n * 14, function (t) { return [-l / 2 + l * t, am * Math.sin(t * n * 2 * Math.PI)]; })); return G('rotate(-24)', D(p, 0, '#0A0D20', w + 3) + D(p, 0, c1, w) + G('translate(-1 -1.5)', D(p, 0, c2, w * .28, ' stroke-opacity=".8"'))); }
    var F = [co([[-22, -14], [14, -20], [-4, 12], [28, 14]], 'Mo'), co([[-26, -12], [-3, -12], [4, 16], [27, 16]], 'Mo', 12.5), co([[-13, -13], [13, -13], [-13, 13], [13, 13]], 'Mo'), co([[-6, -20], [16, -20], [24, -8], [24, 13]], 'Mo') + co([[-18, -8], [6, -8], [-18, 15], [6, 15]], 'Mo'),
      co([[-36, 10], [-20, -1], [-1, -6], [18, -2], [35, 8]], 'Mo', 10.5), co([[-20, -10], [0, -16], [19, -8], [-10, 6], [10, 8], [0, 24], [-26, 10], [26, 12]], 'Mo', 11.5),
      G('rotate(-20)', vpBac(-6, -14, 64, 22, 'Az') + vpBac(12, 16, 60, 22, 'Az')), G('translate(-6 0) rotate(-12) scale(.9)', D('M-28 14C-18 -20 18 -22 26 2', 0, '#0A0D20', 24) + D('M-28 14C-18 -20 18 -22 26 2', 0, '#1CB0F6', 20) + D('M-26 6C-16 -20 12 -22 20 -8', 0, '#D3F2FF', 4, ' stroke-opacity=".75"') + D('M30 12C36 22 42 14 46 26', 0, '#8FDBFF', 3)), esp(2.5, 11, 13, 80, '#4EB02A', '#D5F7A8') + G('rotate(-24)', D('M43 0q6 -8 10 0', 0, '#B5F08A', 2.5)), esp(7, 7, 5.5, 92, '#7BE03A', '#F4FFDD')];
    return celda(F[k], N[k]);
  };
  LAM.formasbact.rejilla = 5;
  // 1 peptidoglucano · 2 ácidos teicoicos · 3 membrana externa · 4 LPS · 5 porina
  LAM.gram = function (N) {
    var s = pnDefs() + pnPan(2, 2, 215, 400, MO, 'pnD') + pnPan(223, 2, 215, 400, RO, 'pnB'), i, j;
    function bi(x0, y, n) { var h = '', k; h += R(x0 - 8, y + 4, n * 15.6 + 2, 34, 0, '#3A2608', ' fill-opacity=".85"'); for (k = 0; k < n; k++) h += D('M' + (x0 + k * 15.6 - 2.5) + ' ' + (y + 5) + 'v14m5 0v-14M' + (x0 + k * 15.6 - 2.5) + ' ' + (y + 37) + 'v-14m5 0v14', 0, '#FFD86B', 2.2) + esfera(x0 + k * 15.6, y, 7, 'Az') + esfera(x0 + k * 15.6, y + 42, 7, 'Az'); return h; }
    function mur(x0, y, f, n) { var h = '', a, b; for (a = 0; a < f; a++) { for (b = 0; b < n; b++) { if (a < f - 1 && b % 2 === a % 2) h += D('M' + (x0 + b * 15.6) + ' ' + (y + a * 21) + 'v21', 0, '#B5F08A', 3); } h += D('M' + (x0 - 2) + ' ' + (y + a * 21) + 'H' + (x0 + (n - 1) * 15.6 + 2), 0, '#0A0D20', 3); for (b = 0; b < n; b++) h += HX3(x0 + b * 15.6, y + a * 21, 8.2, b % 2 ? '#8A55DD' : '#C99BFF'); } return h; }
    // Gram (+)
    s += G('translate(44 40)', esfera(-12, 0, 13, 'Mo') + esfera(8, 4, 13, 'Mo') + esfera(-2, -14, 13, 'Mo')) + T(132, 38, 'Gram (+)', 18, '#D9BFFF') + T(132, 57, 'morada', 14, '#fff');
    s += mur(20, 156, 7, 13) + [58, 105, 152].map(function (x, n) { return D('M' + x + ' 138V' + (n === 1 ? 316 : 284), 0, '#0A0D20', 8) + D('M' + x + ' 138V' + (n === 1 ? 316 : 284), 0, '#FF9600', 4.5) + esfera(x, 136, 6, 'Or') + esfera(x, 148, 5, 'Or'); }).join('') + bi(18, 312, 13) + T(110, 384, 'membrana plasmática', 13.5, '#8FDBFF');
    // Gram (–)
    s += G('translate(266 38) rotate(-18)', vpBac(0, -8, 48, 18, 'Ro') + vpBac(6, 14, 48, 18, 'Ro')) + T(356, 38, 'Gram (–)', 18, '#FF9CC8') + T(356, 57, 'rosada', 14, '#fff');
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(function (k) { return k < 7 || k > 9; }).map(function (k) { var x = 239 + k * 15.6; return D('M' + x + ' 170q-5 -8 0 -16t0 -16t0 -14', 0, '#FF9CC8', 3) + HX3(x, 164, 5, '#FF5FA2') + HX3(x, 152, 5, '#FF9CC8'); }).join('') + bi(239, 178, 13) + E(364, 199, 21, 32, '#1D5A10') + E(354, 199, 11, 31, 'url(#lxVe)') + E(374, 199, 11, 31, 'url(#lxVe)') + D('M364 172V226', 0, '#0F2A08', 5) + mur(241, 268, 2, 13) + bi(239, 312, 13) + T(330, 384, 'membrana plasmática', 13.5, '#8FDBFF');
    return svg(s + L(N, 0, 80, 298, 74, 240) + L(N, 1, 92, 104, 58, 134) + L(N, 2, 334, 246, 298, 200) + L(N, 3, 290, 104, 286, 148) + L(N, 4, 390, 134, 366, 178), 404, 'Pared de una bacteria Gram positiva y de una Gram negativa');
  };
  LAM.fision = function (N) {
    var s = pnDefs(), P = [[2, 2, 'pnC'], [223, 2, 'pnA'], [2, 136, 'pnD'], [223, 136, 'pnB']], cr = function (x, a, c) { return vpAnillo(x, 0, a || 17, 11, 8, 2.2, c ? '#FFB3D3' : '#8FDBFF', c ? '#FF5FA2' : '#1CB0F6', 2); };
    var F = [vpBac(108, 76, 112, 52, 'Ve', cr(-20) + cr(22, 17, 1)), vpBac(108, 76, 164, 52, 'Ve', cr(-48) + cr(48, 17, 1)),
      G('translate(108 76)', D('M-60 -27H-22Q0 -27 0 -9Q0 -27 22 -27H60A27 27 0 0 1 60 27H22Q0 27 0 9Q0 27 -22 27H-60A27 27 0 0 1 -60 -27Z', 'url(#lxVe)', '#0A0D20', 1.5) + D('M-60 -21H-24Q-6 -20 -4 0Q-6 20 -24 21H-60A21 21 0 0 1 -60 -21ZM60 -21H24Q6 -20 4 0Q6 20 24 21H60A21 21 0 0 0 60 -21Z', '#0E2A1A', 0, 0, ' fill-opacity=".72"') + D('M0 -14V14', 0, '#FFE066', 4, ' class="pulso"') + cr(-48) + cr(48, 17, 1)),
      vpBac(58, 76, 88, 48, 'Ve', cr(0)) + vpBac(157, 76, 88, 48, 'Ve', cr(0, 17, 1))];
    s += F.map(function (d, k) { return '<g class="lp-s" data-pt="' + k + '">' + pnPan(P[k][0], P[k][1], 215, 126, CO[k], P[k][2]) + G('translate(' + P[k][0] + ' ' + P[k][1] + ')', d) + num(k, P[k][0] + 18, P[k][1] + 20) + T(P[k][0] + 36, P[k][1] + 25, esc(N[k] || ''), 15, '#fff', 'start') + '</g>'; }).join('');
    return svg(s, 264, 'Fisión binaria: la bacteria copia su ADN, se alarga, forma un tabique y se divide en dos');
  };
  LAM.endospora = function () {
    var s = pnDefs() + pnPan(2, 2, 436, 176, NA, 'pnE');
    function espo(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(2, 27, 24, 4, '#000', ' fill-opacity=".3"') + E(0, 0, 30, 24, 'url(#lxPi)', ' stroke="#6B4316" stroke-width="2"') + E(0, 0, 23, 17.5, 'url(#lxNa)', ' stroke="#4A2400" stroke-width="1.5"') + E(0, 0, 16, 11.5, '#2A1236') + D('M-9 1q4 -8 9 0t9 0', 0, '#8FDBFF', 3)); }
    s += vpBac(66, 78, 96, 46, 'Ve', espo(18, 0, .62) + D('M-34 0q5 -8 10 0t10 0', 0, '#8FDBFF', 3)) + flecha('M122 78H148', '#fff') + punta(156, 78, 0, '#fff') + espo(220, 78, 1.35) + flecha('M282 78H306', '#fff') + punta(314, 78, 0, '#fff') + vpBac(374, 78, 96, 46, 'Ve', D('M-28 0q7 -11 14 0t14 0t14 0t14 0', 0, '#8FDBFF', 3));
    s += T(66, 130, 'se forma', 14.5, '#D5F7A8') + T(66, 148, 'faltan nutrientes', 13, '#fff') + T(220, 138, 'endospora', 15.5, '#FFC06B') + T(220, 156, 'calor, sequedad, UV', 13, '#fff') + T(374, 130, 'germina', 14.5, '#D5F7A8') + T(374, 148, 'mejora el ambiente', 13, '#fff') + llama(178, 34, .5) + G('translate(262 32)', C(0, 0, 9, 'url(#lxOr)') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (n) { return G('rotate(' + n * 45 + ')', D('M0 -12V-17', 0, '#FFE066', 2.6)); }).join(''));
    return svg(s, 180, 'Una bacteria forma una endospora resistente que germina cuando mejora el ambiente');
  };
  LAM.recombina = function (N, _h, k) {
    k = k || 0; var s = '', gp = ['pnA', 'pnE', 'pnC'];
    function cr(x, y, a, c) { return vpAnillo(x, y, a, a * .62, 10, 2.6, c ? '#FFB3D3' : '#8FDBFF', c ? '#FF5FA2' : '#1CB0F6', 2.4); }
    function tro(x, y, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ')', D('M-17 0q5.500 -10 11 0t11 0t11 0', 0, '#0A0D20', 7) + D('M-17 0q5.500 -10 11 0t11 0t11 0', 0, '#FF5FA2', 4) + D('M-17 0q5.500 10 11 0t11 0t11 0', 0, '#FFB3D3', 2.6)); }
    if (k === 0) s = vpBac(92, 122, 132, 74, 'Ca', '', 1) + tro(70, 106, 20) + tro(110, 136, -24) + tro(178, 92, 12) + tro(192, 146, -14) + tro(226, 116, 0) + D('M246 116H262', 0, '#fff', 4) + punta(270, 116, 0, '#fff') + vpBac(352, 122, 150, 84, 'Ve', cr(12, 0, 34) + tro(-46, -4)) + T(92, 184, 'bacteria muerta', 15, '#C9C9D6') + T(208, 62, 'ADN libre', 15.5, '#FF9CC8') + T(352, 192, 'lo incorpora', 15, '#D5F7A8');
    if (k === 1) s = vpBac(92, 138, 142, 78, 'Ve', cr(14, 0, 30, 1) + tro(-42, 8)) + fago(154, 112, .62, 0, 30) + fago(222, 128, 1.05, 0) + tro(222, 46, 0) + vpBac(350, 156, 150, 78, 'Az', cr(16, 0, 32) + tro(-42, 6)) + fago(306, 118, .8, 0) + D('M306 118V146', 0, '#FF5FA2', 4) + flecha('M250 72H268', '#fff') + punta(276, 72, 0, '#fff') + T(92, 200, 'donadora', 15, '#D5F7A8') + T(216, 160, 'fago con ADN', 14.5, '#FF9CC8') + T(216, 177, 'de bacteria', 14.5, '#FF9CC8') + T(350, 218, 'receptora', 15, '#8FDBFF');
    if (k === 2) s = D('M150 128H290', 0, '#0A0D20', 17) + D('M150 128H290', 0, '#7BE03A', 13) + D('M150 125H290', 0, '#E6FFC9', 3, ' stroke-opacity=".7"') + D('M182 128q6 -9 12 0t12 0t12 0t12 0t12 0t12 0', 0, '#FF5FA2', 3.6) + vpBac(88, 128, 156, 92, 'Ve', cr(-26, 4, 30) + vpAnillo(38, 0, 17, 17, 8, 2.6, '#FFB3D3', '#FF5FA2', 2.4)) + vpBac(352, 128, 156, 92, 'Az', cr(26, 4, 30) + D('M-55 0A17 17 0 1 1 -38 17', 0, '#FF5FA2', 5, ' stroke-dasharray="6 6"')) + T(88, 62, 'F⁺ donadora', 16, '#D5F7A8') + T(352, 62, 'F⁻ receptora', 16, '#8FDBFF') + T(220, 104, 'pilus sexual', 14.5, '#B5F08A') + T(124, 206, 'plásmido', 15, '#FF9CC8') + D('M126 192V148', 0, '#FF9CC8', 2) + T(322, 206, 'copia que entra', 15, '#FF9CC8') + D('M312 192V150', 0, '#FF9CC8', 2);
    return svg(pnDefs() + pnPan(2, 2, 436, 236, CO[k], gp[k]) + s, 240, (N[k] || '') + ' en bacterias');
  };
  LAM.recombina.zigzag = true;
  LAM.arqueas = function (N, _h, k) {
    k = k || 0; var s = '', i;
    function lente(x, y, d) { return lupa(x, y, 44, d, 'vpq' + k, '#14102A'); }
    if (k === 0) {
      s = R(4, 168, 432, 68, 16, '#2C5A1E') + D('M4 172Q110 150 220 170T436 166V200H4Z', '#4EA02E') + E(96, 208, 78, 17, '#12465A') + E(96, 206, 70, 12, '#1F7A94') + [[62, 186, 5], [92, 170, 7], [118, 184, 4], [84, 150, 5], [108, 138, 7]].map(function (b) { return C(b[0], b[1], b[2], '#BFF3FF', ' fill-opacity=".5" stroke="#fff" stroke-width="1.5"'); }).join('') + T(96, 118, 'CH₄', 20, '#FFE066') + T(96, 230, 'pantano', 13.5, '#fff');
      s += G('translate(238 156)', D('M-52 -14C-54 -34 34 -36 50 -26L56 10C40 22 -40 22 -50 10Z', '#F4F1EA', '#2A2430', 2) + D('M-34 -27C-20 -32 -6 -26 -12 -10C-24 -4 -40 -10 -34 -27ZM16 -28C32 -34 44 -24 38 -6C24 4 10 -10 16 -28Z', '#3A2E38') + D('M-40 14V44M-26 16V44M28 16V44M42 14V44', 0, '#2A2430', 11) + D('M-40 14V42M-26 16V42M28 16V42M42 14V42', 0, '#F4F1EA', 7) + D('M-52 -12C-62 0 -58 14 -62 22', 0, '#2A2430', 4) + D('M50 -26C58 -46 84 -46 88 -28L94 -12C92 0 74 2 66 -6Z', '#F4F1EA', '#2A2430', 2) + E(86, -8, 11, 7.5, '#FFB3C4', ' stroke="#2A2430" stroke-width="1.5"') + C(72, -26, 2.6, '#2A2430') + D('M58 -38l-12 -8M80 -42l4 -10', 0, '#2A2430', 5) + E(-8, 19, 12, 6, '#FFB3C4'));
      s += D('M262 146L336 72', 0, '#fff', 1.5, ' stroke-opacity=".6"') + lente(372, 62, vpBac(362, 50, 44, 20, 'Vb') + vpBac(384, 76, 44, 20, 'Vb'));
    }
    if (k === 1) {
      s = D('M4 120L70 74L128 108L210 60L300 112L360 82L436 116V236H4Z', '#6A5A8E') + D('M70 74L86 90L74 96L60 88ZM210 60L230 80L212 88L194 78Z', '#fff', 0, 0, ' fill-opacity=".85"') + D('M4 132H436V218Q436 236 420 236H20Q4 236 4 218Z', '#E8628E') + D('M4 132H436V152Q300 164 200 150T4 158Z', '#F79AB8') + [[70, 176], [170, 190], [260, 172], [120, 214], [330, 206]].map(function (p) { return D('M' + p[0] + ' ' + p[1] + 'q12 -6 24 0t24 0', 0, '#FFD0E0', 3); }).join('') + [[44, 216, 1], [226, 222, .8], [392, 214, 1.1]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')', D('M-34 14L0 -26L34 14Z', '#fff', '#C9D3EE', 2) + D('M0 -26L10 14H34Z', '#D6DEF2')); }).join('');
      s += lente(368, 62, vpBac(356, 50, 46, 17, 'Ro') + vpBac(380, 74, 46, 17, 'Ro')) + D('M342 98L306 160', 0, '#fff', 1.5, ' stroke-opacity=".6"') + T(120, 40, 'laguna salada', 15.5, '#FFD0E0');
    }
    if (k === 2) {
      s = E(170, 200, 150, 34, '#7A3A10') + E(170, 194, 136, 29, '#E08A2E') + E(170, 192, 116, 24, '#FFD21A') + E(170, 190, 94, 19, '#5FBF5A') + E(170, 188, 72, 14, '#1F9AC4') + E(170, 187, 46, 8, '#0B5E8C') + ['M130 172C112 146 148 130 130 100S140 66 128 46', 'M172 170C154 140 190 122 172 88S184 52 170 30', 'M212 172C196 148 230 130 212 104S222 70 212 52'].map(function (d) { return D(d, 0, '#fff', 11, ' stroke-opacity=".28"'); }).join('') + D('M336 214V136', 0, '#E9EDF8', 14) + D('M336 210V160', 0, '#FF3B3B', 7) + C(336, 216, 14, 'url(#lxSa)', ' stroke="#E9EDF8" stroke-width="3"') + T(384, 172, '80 °C', 18, '#FFC06B') + T(384, 194, 'pH 3', 17, '#FFE066') + lente(368, 62, esfera(352, 52, 13, 'Cg') + esfera(382, 50, 12, 'Cg') + esfera(368, 80, 13, 'Cg')) + D('M326 82L226 176', 0, '#fff', 1.5, ' stroke-opacity=".6"') + T(66, 40, 'aguas', 15.5, '#8FDBFF') + T(66, 58, 'termales', 15.5, '#8FDBFF');
    }
    return svg(pnDefs() + pnPan(2, 2, 436, 236, CO[k], ['pnA', 'pnD', 'pnE'][k]) + s, 240, 'Arqueas ' + (N[k] || ''));
  };
  LAM.arqueas.zigzag = true;
  LAM.bacteutil = function () {
    var s = pnDefs() + pnPan(2, 2, 140, 186, AZ, 'pnA') + pnPan(150, 2, 140, 186, '#7BE03A', 'pnC') + pnPan(298, 2, 140, 186, MO, 'pnD');
    s += G('translate(72 86)', E(0, 52, 42, 6, '#000', ' fill-opacity=".35"') + D('M-38 -36H38L29 50H-29Z', '#F3F6FF', '#0E1024', 2) + D('M-36 -14H36L31.500 28H-31.500Z', '#1CB0F6') + E(0, -36, 38, 10, '#fff', ' stroke="#0E1024" stroke-width="2"') + E(0, -35, 31, 6.5, '#FFE3EE') + T(0, 13, 'yogur', 16, '#fff') + D('M8 -36L30 -66', 0, '#C9D3EE', 5)) + G('translate(26 34) rotate(-20) scale(.62)', vpBac(0, 0, 38, 16, 'Na')) + T(72, 176, 'Lactobacillus', 14.5, '#8FDBFF');
    s += D('M152 72H288', 0, '#6B4316', 3) + R(152, 72, 136, 82, 0, '#4A2A10', ' fill-opacity=".8"') + D('M220 72V22', 0, '#2A7A14', 5) + hoja(220, 44, 34, 11, -150, 'lxHj', 'lxHj') + hoja(220, 36, 34, 11, -30, 'lxHj', 'lxHj') + D('M220 72V146M220 88C200 96 190 108 176 128M220 96C242 104 252 114 266 134M220 116L202 140M220 118L240 146', 0, '#E9D3A8', 4) + [[200, 98], [184, 116], [244, 106], [256, 120], [220, 128], [208, 132], [234, 136]].map(function (p) { return esfera(p[0], p[1], 7.5, 'Ro'); }).join('') + T(220, 176, 'Rhizobium', 14.5, '#B5F08A');
    s += G('translate(368 88)', E(0, 54, 30, 5, '#000', ' fill-opacity=".35"') + R(-26, -30, 52, 82, 9, '#DDF3FF', ' stroke="#0E1024" stroke-width="2"') + R(-24, 4, 48, 46, 8, '#8FDBFF') + R(-17, -44, 34, 14, 3, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.5"') + R(-21, -56, 42, 14, 4, '#A560FF', ' stroke="#0E1024" stroke-width="1.5"') + R(-26, -8, 52, 32, 0, '#fff') + T(0, 13, 'insulina', 12, '#33156F')) + G('translate(330 36) rotate(-20) scale(.62)', vpBac(0, 0, 44, 20, 'Ve')) + T(368, 176, 'E. coli', 14.5, '#D9BFFF');
    return svg(s, 190, 'Bacterias útiles: Lactobacillus del yogur, Rhizobium en las raíces y E. coli que produce insulina');
  };
  // Fondo de panel con degradado y borde de color
  // ---- Célula eucariota (Biología, tema 4) ----
  function euDefs() {
    return pnDefs() + '<defs>' + rad('euM', '#FFC79A', '#E0692C', '#7A2A08') + rad('euMi', '#8E3410', '#6E230A', '#3D1003') + rad('euK', '#B8F07A', '#4E9A22', '#1C4A0C') + rad('euKi', '#2F6E1A', '#1D4E10', '#0D2A08') + rad('euA', '#C9F0FF', '#3FA9DE', '#0E4468') + rad('euN', '#C79BFF', '#7A45CF', '#33156F') + rad('euNu', '#FFB0DA', '#C93A8C', '#5F0F3F') + rad('euP', '#F4C9A0', '#C9824F', '#6E3A1C') + rad('euQ', '#F6B5C8', '#C76484', '#6E2440') + '</defs>';
  }
  function euR(x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z'; }   // caja como trazo: el PDF blanquea los rect grandes
  function celdaG(d, alto, n) { return svg(euDefs() + d, alto, n || '').replace('viewBox="0 0 440 ' + alto + '"', 'viewBox="0 0 140 ' + alto + '"'); }
  function euMito(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', E(2, 5, 45, 23, '#000', ' fill-opacity=".35"') + E(0, 0, 45, 23, 'url(#euM)', ' stroke="#5A1C03" stroke-width="2"') + E(0, 1, 38, 16.5, 'url(#euMi)', ' stroke="#FFB07A" stroke-width="2"') + D('M-28 -9V5M-19 13V-4M-10 -14V4M0 16V-3M10 -14V4M19 13V-4M28 -9V5', 0, '#FFB07A', 5) + D('M-28 -9V5M-19 13V-4M-10 -14V4M0 16V-3M10 -14V4M19 13V-4M28 -9V5', 0, '#D9541E', 2)); }
  function euClo(x, y, k, g) {
    var s = E(2, 6, 44, 23, '#000', ' fill-opacity=".35"') + E(0, 0, 44, 24, 'url(#euK)', ' stroke="#16380A" stroke-width="2"') + E(0, 1, 38, 18, 'url(#euKi)', ' stroke="#A8E05B" stroke-width="1.5"') + D('M-26 2H26M-14 -7H16', 0, '#7BE03A', 1.6);
    [[-22, -3], [-8, -9], [5, -5], [19, -7]].forEach(function (p) { for (var i = 0; i < 4; i++) s += E(p[0], p[1] + i * 4.2, 6, 2, '#8FE04A', ' stroke="#16380A" stroke-width=".8"'); });
    return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', s);
  }
  function euGolgi(x, y, k, n) {
    var s = '', i; n = n || 5;
    for (i = 0; i < n; i++) { var w = 52 - Math.abs(i - 1.5) * 5, d = 'M' + -w + ' ' + (i * 13 - 8) + 'Q0 ' + (i * 13 + 12) + ' ' + w + ' ' + (i * 13 - 8); s += D(d, 0, '#4A1040', 12) + D(d, 0, ['#FFB3DD', '#FF9AD1', '#F07ABB', '#DD5BA3', '#C6458C'][i % 5], 8.5) + G('translate(0 -2)', D(d, 0, '#fff', 1.6, ' stroke-opacity=".55"')) + esfera(-w, i * 13 - 8, 7, 'Ro') + esfera(w, i * 13 - 8, 7, 'Ro'); }
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', s);
  }
  function euRib(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', E(0, -3, 6.5, 5, 'url(#lxAz)', ' stroke="#062A40" stroke-width=".8"') + E(0, 3, 5.5, 3.4, 'url(#lxAc)', ' stroke="#062A40" stroke-width=".8"')); }
  // bicapa: horizontal desde (x,y) o vertical (v = 1); n fosfolípidos cada p
  function euBic(x, y, n, p, v, salta) {
    var s = '', i, r = p * .46, l = p * 1.15, g = 2 * l + 2 * r + 3;
    s += R(x - p / 2, y, n * p, g, 0, '#3A2608', ' fill-opacity=".85"');
    for (i = 0; i < n; i++) { if (salta && salta(i)) continue; var q = x + i * p; s += D('M' + (q - r * .4) + ' ' + (y + r) + 'v' + l + 'm' + r * .8 + ' 0v' + -l + 'M' + (q - r * .4) + ' ' + (y + g - r) + 'v' + -l + 'm' + r * .8 + ' 0v' + l, 0, '#FFD86B', p * .13) + esfera(q, y, r, 'Az') + esfera(q, y + g, r, 'Az'); }
    return v ? G('translate(' + (v === 1 ? 0 : v) + ' 0) rotate(90)', s) : s;
  }
  // corte de cilio (n = 2, con par central y dineína) o de centriolo (n = 3)
  function euAxo(x, y, r, n) {
    var s = '', i, j, q = r * (n === 3 ? .115 : .125);
    for (i = 0; i < 9; i++) {
      var a = i * 40, h = '';
      if (n === 2) h += D('M0 ' + -r * .22 + 'V' + -r * .72, 0, '#8FDBFF', r * .025) + D('M' + q * 1.6 + ' ' + (-r * .84) + 'q' + r * .1 + ' ' + -r * .03 + ' ' + r * .15 + ' ' + r * .07 + 'M' + q * 1.4 + ' ' + (-r * .74) + 'q' + r * .1 + ' ' + r * .01 + ' ' + r * .13 + ' ' + r * .09, 0, '#FF5FA2', r * .045);
      for (j = 0; j < n; j++) h += C((j - (n - 1) / 2) * q * 1.75, -r * .8 + (n === 3 ? (j - 1) * q * 1 : 0), q, '#0E2A1A', ' stroke="' + ['#B5F08A', '#7BE03A', '#4EB02A'][j] + '" stroke-width="' + q * .55 + '"');
      s += G('rotate(' + a + ')', h);
    }
    if (n === 2) s += C(0, 0, r * .25, 'none', ' stroke="#8FDBFF" stroke-width="' + r * .025 + '"') + C(-q * 1.05, 0, q, '#0E2A1A', ' stroke="#FFC21A" stroke-width="' + q * .55 + '"') + C(q * 1.05, 0, q, '#0E2A1A', ' stroke="#FFC21A" stroke-width="' + q * .55 + '"');
    return G('translate(' + x + ' ' + y + ')', s);
  }
  function euTub(x, y, l, c1, c2, w) { return R(x, y - w / 2, l, w, w / 2, c1, ' stroke="#0A0D20" stroke-width="1.5"') + D('M' + (x + 4) + ' ' + (y - w * .2) + 'H' + (x + l - 4), 0, c2, w * .2, ' stroke-opacity=".8"'); }
  function euCrom(x, y, k, a, b, c, g) {
    var s = '', p = [['M-5 0C-6 ' + b * .4 + ' -13 ' + b * .5 + ' -12 ' + b, 1], ['M5 0C6 ' + b * .4 + ' 13 ' + b * .5 + ' 12 ' + b, 1]];
    if (a) p = p.concat([['M-5 0C-6 ' + -a * .4 + ' -13 ' + -a * .5 + ' -12 ' + -a], ['M5 0C6 ' + -a * .4 + ' 13 ' + -a * .5 + ' 12 ' + -a]]);
    p.forEach(function (q) { s += D(q[0], 0, '#0A0D20', 18); }); p.forEach(function (q) { s += tubo(q[0], 15, c[0], c[1], c[2], 4); });
    return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', s + E(0, 0, 9, 5.5, 'url(#lxOr)', ' stroke="#0A0D20" stroke-width="1.5"'));
  }
  LAM.celanimal = function (N) { return LAM.celula(N, 0, 0, 1); };
  LAM.celvegetal = function (N) {
    var s = '<defs><radialGradient id="euF" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1F4A2A"/><stop offset="1" stop-color="#0A1510"/></radialGradient>' + rad('euC', '#5E8F4A', '#33663A', '#143220') + '</defs>' + euDefs() + R(0, 0, 440, 450, 14, 'url(#euF)'), i;
    // vecinas y pared con sus capas
    s += [[-60, 52, 78, 346], [422, 52, 78, 346], [38, -40, 364, 74], [38, 416, 364, 74]].map(function (q) { return D(euR(q[0], q[1], q[2], q[3], 20), '#1B3B22', '#6FA04A', 7); }).join('');
    s += D(euR(28, 44, 384, 362, 40), '#2E5A20', '#0A1510', 3) + D(euR(33, 49, 374, 352, 36), '#9CCB5A') + D(euR(38, 54, 364, 342, 32), '#6FA03A') + D(euR(44, 60, 352, 330, 28), '#B9E07A');
    for (i = 0; i < 26; i++) s += D('M' + (52 + i * 13.2) + ' 46l6 12M' + (52 + i * 13.2) + ' 392l6 12', 0, '#F1FFD0', 1.2, ' stroke-opacity=".5"');
    s += D(euR(50, 66, 340, 318, 24), '#FFB347') + D(euR(54, 70, 332, 310, 22), 'url(#euC)');
    // plasmodesmos
    s += [[17, 180], [17, 300], [389, 130], [389, 330]].map(function (p) { return R(p[0], p[1] - 6, 36, 12, 5, '#33663A', ' stroke="#FFB347" stroke-width="2.5"') + D('M' + (p[0] + 2) + ' ' + p[1] + 'h32', 0, '#D5F7A8', 2.5); }).join('');
    // vacuola central
    s += D('M150 108C210 88 296 92 330 130C362 170 352 262 322 300C280 344 176 340 142 304C104 262 102 132 150 108Z', '#0A3550', '#BDEBFF', 5) + D('M152 112C210 94 292 98 326 134C354 172 346 260 318 296C278 338 180 334 146 300C110 260 108 136 152 112Z', 'url(#euA)', 0, 0, ' fill-opacity=".85"') + D('M150 146C160 124 200 114 236 114', 0, '#fff', 7, ' stroke-opacity=".5"');
    for (i = 0; i < 22; i++) s += C(150 + (i * 53) % 170, 150 + (i * 37) % 140, 1.6 + i % 3, '#fff', ' fill-opacity=".45"');
    // núcleo, retículo
    s += [0, 1, 2].map(function (j) { var d = 'M' + (72 + j * 3) + ' ' + (150 + j * 11) + 'C' + (92) + ' ' + (166 + j * 11) + ' ' + (112 - j * 3) + ' ' + (160 + j * 11) + ' ' + (118 - j * 6) + ' ' + (146 + j * 9); return D(d, 0, '#16205A', 8) + D(d, 0, '#5B7BE0', 5.5); }).join('');
    s += C(94, 110, 36, '#1E0B47') + C(94, 110, 34, 'url(#euN)') + '<circle cx="94" cy="110" r="34" fill="none" stroke="#E3CBFF" stroke-width="3" stroke-dasharray="9 3"/>' + D('M74 104q10 -12 18 0t18 -4M80 122q10 -8 16 2', 0, '#E9D3FF', 2, ' stroke-opacity=".6"') + C(104, 120, 9, 'url(#euNu)');
    s += euClo(296, 88, .62, 4) + euClo(364, 196, .72, 82) + euClo(364, 276, .66, 96) + euClo(82, 236, .66, 84) + euClo(196, 88, .5, -8) + euClo(116, 356, .72, 12);
    s += euMito(232, 362, .56, -4) + euMito(80, 298, .42, 70) + euMito(344, 100, .4, 40);
    s += G('translate(314 346) rotate(-6)', euGolgi(0, 0, .6, 4)) + [[276, 330], [354, 330], [352, 368], [282, 372]].map(function (p) { return esfera(p[0], p[1], 4.5, 'Ro'); }).join('');
    // amiloplasto con granos
    s += E(178, 360, 30, 18, '#E9E4FF', ' fill-opacity=".25" stroke="#fff" stroke-width="2"') + [[164, 360, 11], [182, 355, 9], [192, 366, 8]].map(function (p) { return E(p[0], p[1], p[2], p[2] * .75, 'url(#lxPu)', ' stroke="#A9853A" stroke-width="1.2"') + E(p[0] - 2, p[1], p[2] * .5, p[2] * .35, 'none', ' stroke="#C9A24E" stroke-width="1"'); }).join('');
    for (i = 0; i < 26; i++) s += C(i % 2 ? 64 + (i * 11) % 34 : 346 + (i * 7) % 34, 190 + (i * 53) % 185, 1.7, '#FFD36B');
    s += T(232, 224, 'agua, sales,', 14, '#06324A') + T(232, 241, 'pigmentos', 14, '#06324A') + T(127, 82, 'núcleo', 12.5, '#fff', 'start');
    return recorta(svg(s + L(N, 0, 80, 22, 120, 54) + L(N, 1, 76, 428, 30, 304) + L(N, 2, 330, 22, 302, 80) + L(N, 3, 232, 190, 262, 160) + L(N, 4, 226, 428, 186, 366) + L(N, 5, 368, 428, 322, 366), 450, 'Célula vegetal con su pared, plasmodesmos, cloroplastos, vacuola central, amiloplasto y dictiosoma'));
  };
  LAM.paredveg = function (N) {
    var s = euDefs() + R(0, 0, 440, 430, 14, '#0D1A14'), i, j;
    // dos células vecinas en corte: capas de afuera (centro) hacia adentro
    [[0, -1], [1, 1]].forEach(function (q) {
      var d = q[1], X = function (v) { return 220 + d * v; }, caja = function (a, b, c) { var x = Math.min(X(a), X(b)); return D('M' + x + ' 60H' + (x + Math.abs(b - a)) + 'V370H' + x + 'Z', c); };
      s += caja(8, 32, '#9CCB5A') + caja(32, 104, '#7A5230') + caja(120, 218, '#234F2E');
      for (i = 0; i < 24; i++) s += D('M' + X(9) + ' ' + (62 + i * 13) + 'L' + X(31) + ' ' + (70 + (i * 7) % 9 + i * 12.6), 0, '#F1FFD0', 1.8, ' stroke-opacity=".75"');
      for (j = 0; j < 3; j++) { s += caja(33 + j * 24, 55 + j * 24, ['#8A5E36', '#A06F40', '#8A5E36'][j]); for (i = 0; i < 26; i++) s += D('M' + X(35 + j * 24) + ' ' + (68 + i * 11.6) + 'L' + X(53 + j * 24) + ' ' + (68 + i * 11.6 + (j % 2 ? -7 : 7)), 0, '#F0C88E', 2.2, ' stroke-opacity=".7"'); }
      // membrana vertical
      s += caja(105, 119, '#3A2608'); for (i = 0; i < 38; i++) s += esfera(X(107), 64 + i * 8.1, 3.6, 'Na') + esfera(X(118), 64 + i * 8.1, 3.6, 'Na');
      for (i = 0; i < 12; i++) s += C(X(134 + (i * 29) % 74), 80 + (i * 53) % 270, 2, '#FFD36B', ' fill-opacity=".8"');
    });
    s += D('M212 60H228V370H212Z', '#FF9CC8'); for (i = 0; i < 20; i++) s += esfera(216 + (i % 2) * 8, 68 + i * 15.4, 3.4, 'Or');
    s += euClo(54, 120, .62, 70) + euMito(388, 118, .5, 80) + euClo(392, 312, .62, 96) + euMito(48, 318, .5, 76);
    // plasmodesmo
    s += [140, 262].map(function (y) { return D('M100 ' + (y - 15) + 'H340V' + (y + 15) + 'H100Z', '#234F2E') + [-15, 15].map(function (v) { return D('M100 ' + (y + v) + 'H340', 0, '#8A4200', 9) + D('M100 ' + (y + v) + 'H340', 0, '#FFB347', 6, ' stroke-dasharray="0 7.500"'); }).join('') + D('M84 ' + y + 'H356', 0, '#16205A', 9) + D('M84 ' + y + 'H356', 0, '#5B7BE0', 6) + D('M84 ' + (y - 1.5) + 'H356', 0, '#C9D8FF', 1.5); }).join('');
    s += T(56, 218, 'célula 1', 14, '#D5F7A8') + T(386, 218, 'célula 2', 14, '#D5F7A8');
    return recorta(svg(s + L(N, 0, 216, 404, 220, 340) + L(N, 1, 100, 28, 200, 92) + L(N, 2, 334, 28, 288, 92) + L(N, 3, 72, 404, 107, 348) + L(N, 4, 366, 404, 330, 263), 430, 'Pared entre dos células vegetales: lámina media, pared primaria, pared secundaria, membrana y plasmodesmo'));
  };
  LAM.uniones = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 118, 0, '#14102A'), i, y;
    function cel(x, w, g) { return D('M' + x + ' 6H' + (x + w) + 'V112H' + x + 'Z', 'url(#' + g + ')', '#FFB347', 3); }
    if (k !== 3) s += cel(-8, 70, 'euP') + cel(78, 70, 'euQ') + C(18, 28, 11, 'url(#euN)') + C(122, 28, 11, 'url(#euN)');
    if (k === 0) { for (i = 0; i < 5; i++) { y = 22 + i * 17; s += D('M62 ' + (y - 8) + 'Q70 ' + y + ' 62 ' + (y + 8) + 'M78 ' + (y - 8) + 'Q70 ' + y + ' 78 ' + (y + 8), 0, '#FFB347', 3) + esfera(66.5, y, 5, 'Az') + esfera(73.5, y, 5, 'Az'); } s += D('M70 0V10', 0, '#C6E000', 3) + D('M63 8L77 14M77 8L63 14', 0, '#FF5F6D', 3); }
    if (k === 1) for (i = 0; i < 5; i++) { y = 24 + i * 17; s += D('M8 ' + (y + 4) + 'H54M86 ' + (y + 4) + 'H132', 0, '#FF9CC8', 2.6) + D('M54 ' + y + 'H72M86 ' + (y + 5) + 'H68', 0, '#0A0D20', 6) + D('M54 ' + y + 'H72', 0, '#C6E000', 3.6) + D('M86 ' + (y + 5) + 'H68', 0, '#58CC02', 3.6); }
    if (k === 2) { for (i = 0; i < 6; i++) { y = 38 + i * 9; s += D('M53 ' + y + 'C30 ' + (y + (i - 2.5) * 5) + ' 18 ' + (y + 6) + ' 4 ' + (y + (i - 2.5) * 9) + 'M87 ' + y + 'C110 ' + (y + (i - 2.5) * 5) + ' 122 ' + (y + 6) + ' 136 ' + (y + (i - 2.5) * 9), 0, '#FFD86B', 2.8) + D('M58 ' + y + 'H82', 0, '#C6E000', 3.2); } s += E(56, 60, 6, 31, 'url(#lxMo)', ' stroke="#0A0D20" stroke-width="1.5"') + E(84, 60, 6, 31, 'url(#lxMo)', ' stroke="#0A0D20" stroke-width="1.5"'); }
    if (k === 3) { s += D('M-8 -8H148V70H-8Z', 'url(#euP)', '#FFB347', 3) + C(112, 24, 13, 'url(#euN)') + D('M-4 88H144V112H-4Z', '#5B3FA0') + D('M0 94q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0M0 104q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0', 0, '#D9BFFF', 2.4); for (i = 0; i < 7; i++) s += D('M' + (43 + i * 9) + ' 60C' + (43 + i * 9) + ' 40 ' + (34 + i * 12) + ' 30 ' + (20 + i * 12) + ' 8', 0, '#FFD86B', 2.8) + D('M' + (43 + i * 9) + ' 66V92', 0, '#0A0D20', 6) + D('M' + (43 + i * 9) + ' 66V92', 0, '#7BE03A', 3.6); s += E(70, 64, 34, 6, 'url(#lxMo)', ' stroke="#0A0D20" stroke-width="1.5"'); }
    if (k === 4) { for (i = 0; i < 4; i++) { y = 26 + i * 22; s += R(54, y - 8, 15, 6, 3, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="1"') + R(54, y + 3, 15, 6, 3, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="1"') + R(71, y - 8, 15, 6, 3, 'url(#lxAc)', ' stroke="#0A0D20" stroke-width="1"') + R(71, y + 3, 15, 6, 3, 'url(#lxAc)', ' stroke="#0A0D20" stroke-width="1"') + D('M58 ' + (y + .5) + 'H82', 0, '#0A0D20', 5); } s += [[34, 26.5], [70, 48.5], [98, 70.5], [48, 70.5], [70, 92.5]].map(function (p) { return esfera(p[0], p[1], 3.8, 'Or'); }).join('') + D('M30 100H104', 0, '#fff', 2.5) + punta(108, 100, 0, '#fff'); }
    return recorta(celdaG(s, 118, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.transporte = function (N) {
    var F = 84, H0 = 24, alto = H0 + F * 5 + 2, i, k, y, s = euDefs() + R(0, 0, 440, alto, 14, '#0B1630') + D('M0 0H190V' + alto + 'H0Z', '#123A5C') + D('M250 0H440V' + alto + 'H250Z', '#1E1838') + D('M188 0H252V' + alto + 'H188Z', '#3A2608');
    function yy(k) { return H0 + k * F + F / 2; }
    // bicapa vertical: cabezas a los lados y colas hacia el centro (se corta donde hay una proteína)
    for (i = 0; i < 37; i++) { y = 5 + i * 12.2; for (k = 1; k < 5; k++) if (Math.abs(y - yy(k)) < 35) break; if (k < 5) continue; s += [[188, 1], [252, -1]].map(function (q) { var x = q[0], d = q[1]; return D('M' + (x + 5 * d) + ' ' + (y - 2.4) + 'q' + 6 * d + ' -2.500 ' + 12 * d + ' 0t' + 12 * d + ' 0M' + (x + 5 * d) + ' ' + (y + 2.4) + 'q' + 6 * d + ' 2.500 ' + 12 * d + ' 0t' + 12 * d + ' -.5', 0, '#FFD86B', 1.8); }).join('') + esfera(188, y, 5.9, 'Az') + esfera(252, y, 5.9, 'Az'); }
    for (k = 1; k < 5; k++) s += D('M8 ' + (H0 + k * F) + 'H176M264 ' + (H0 + k * F) + 'H432', 0, '#fff', 1, ' stroke-opacity=".2" stroke-dasharray="4 6"');
    function ion(x, y, t, g, c, r) { r = r || 7.6; return esfera(x, y, r, g) + T(x, y + r * .43, t, r * 1.06, c); }
    function na(x, y, r) { return ion(x, y, 'Na⁺', 'Mo', '#fff', r); }
    function ka(x, y, r) { return ion(x, y, 'K⁺', 'Or', '#3A2400', r); }
    function gl(x, y, r) { return HX3(x, y, r || 7.6, AZ); }
    function o2(x, y) { return esfera(x - 4.6, y, 5.6, 'Sa') + esfera(x + 4.6, y, 5.6, 'Sa'); }
    function co2(x, y) { return esfera(x - 8, y, 5.2, 'Sa') + esfera(x + 8, y, 5.2, 'Sa') + esfera(x, y, 5.4, 'Ca'); }
    function fl(x, y, x2, y2, c, w) { var g = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; w = w || 3.2; return D('M' + x + ' ' + y + 'L' + x2 + ' ' + y2, 0, '#0A0D20', w + 3) + D('M' + x + ' ' + y + 'L' + x2 + ' ' + y2, 0, c, w) + punta(x2, y2, g, c); }
    function pts(f, p, y) { return p.map(function (q) { return f(q[0], y + q[1]); }).join(''); }
    function pil(x, y, t, c) { var w = t.length * 6.6 + 14; return R(x - w, y - 10, w, 16, 8, 'none', ' stroke="' + c + '" stroke-width="1.2"') + T(x - w / 2, y + 2, t, 11, c); }
    // dos mitades de una proteína: u(dy) dibuja la de arriba y su espejo la de abajo
    function dos(y, d, g, x) { return [1, -1].map(function (e) { return G('translate(0 ' + y + ') scale(1 ' + e + ')', D(d, 'url(#lx' + g + ')', '#0A0D20', 1.8) + D('M186 -31C206 -35 232 -35 250 -31', 0, '#fff', 2.4, ' stroke-opacity=".45"') + [196, 210, 224, 238].map(function (q) { return D('M' + q + ' -28V-19', 0, '#fff', 5, ' stroke-opacity=".12"'); }).join('') + (x || '')); }).join(''); }
    // 1. difusión simple: O₂ entra y CO₂ sale, entre los fosfolípidos
    y = yy(0); s += pts(o2, [[24, 2], [52, 14], [82, 1], [110, 15], [138, 3], [28, 27], [82, 29]], y) + fl(158, y + 2, 292, y + 2, '#C6E000') + o2(220, y + 2) + pts(o2, [[316, 2]], y) + T(342, y + 7, 'O₂', 13, '#B5F08A') + pts(co2, [[318, 26], [352, 30], [388, 14], [408, 30]], y) + fl(292, y + 24, 152, y + 24, '#C9D3EE') + co2(220, y + 24) + T(130, y + 34, 'CO₂', 13, '#D9BFFF');
    // 2. canal: el poro atraviesa la membrana de lado a lado
    y = yy(1); s += D('M172 ' + (y - 13) + 'Q220 ' + (y - 5) + ' 268 ' + (y - 13) + 'V' + (y + 13) + 'Q220 ' + (y + 5) + ' 172 ' + (y + 13) + 'Z', '#0E3C5E') + D('M176 ' + y + 'H264', 0, '#8FDBFF', 14, ' stroke-opacity=".22"') + dos(y, 'M178 -33C204 -40 236 -40 262 -33C271 -28 272 -18 264 -14C250 -8.500 190 -8.500 176 -14C168 -18 169 -28 178 -33Z', 'Az') + [190, 205, 220, 235, 250].map(function (x) { return T(x, y - 12, '–', 10, '#FFE066') + T(x, y + 18, '–', 10, '#FFE066'); }).join('') + na(184, y, 6.8) + na(204, y, 6.8) + na(224, y, 6.8) + na(244, y, 6.8) + fl(258, y, 304, y, '#8FDBFF') + pts(na, [[22, 6], [48, 22], [76, 8], [104, 24], [132, 8], [156, 24], [24, 31], [78, 32]], y) + fl(150, y, 166, y, '#8FDBFF', 2.6) + pts(na, [[330, 2], [370, 20]], y) + T(292, y + 27, 'poro abierto', 11, '#8FDBFF', 'start').replace('x="292"', 'x="272"');
    // 3. transportador: cerrado por fuera y abierto hacia dentro
    y = yy(2); s += D('M214 ' + y + 'L268 ' + (y - 20) + 'V' + (y + 20) + 'Z', '#123A1C') + dos(y, 'M178 0C169 -10 169 -26 178 -33C204 -40 236 -40 262 -33C271 -28 271 -22 263 -19C243 -16 226 -10 216 0Z', 'Ve') + gl(236, y - 1, 8.5) + fl(252, y, 300, y, '#B5F08A') + pts(gl, [[22, 6], [50, 20], [78, 6], [106, 22], [134, 8], [156, 24], [24, 30], [80, 31]], y) + pts(gl, [[324, 0], [398, 16]], y) + T(272, y + 30, 'suelta la glucosa', 11, '#B5F08A', 'start');
    // 4. bomba de sodio y potasio
    y = yy(3); s += D('M254 ' + (y - 24) + 'C274 ' + (y - 36) + ' 292 ' + (y - 26) + ' 288 ' + (y - 10) + 'C296 ' + (y - 2) + ' 284 ' + (y + 12) + ' 254 ' + (y + 8) + 'Z', 'url(#lxRo)', '#0A0D20', 1.8) + D(euR(174, y - 36, 92, 72, 20), 'url(#lxRo)', '#0A0D20', 1.8) + D('M188 ' + (y - 29) + 'C206 ' + (y - 33) + ' 232 ' + (y - 33) + ' 250 ' + (y - 29), 0, '#fff', 2.6, ' stroke-opacity=".5"') + D('M180 ' + (y - 12) + 'H258', 0, '#5E0F38', 22, ' stroke-opacity=".5"') + D('M180 ' + (y + 17) + 'H258', 0, '#5E0F38', 21, ' stroke-opacity=".5"') + na(200, y - 12) + na(220, y - 12) + na(240, y - 12) + ka(210, y + 17) + ka(230, y + 17) + fl(172, y - 12 + 13, 138, y + 1, '#D9BFFF') + T(108, y + 6, '3 Na⁺', 14.5, '#D9BFFF') + fl(268, y + 17, 302, y + 17, '#FFD86B') + T(330, y + 22, '2 K⁺', 14.5, '#FFD86B') + pts(na, [[20, 10], [46, 26], [74, 27], [104, 27]], y) + ka(136, y + 28) + pts(ka, [[366, 8], [392, 24], [420, 10], [362, 31]], y) + na(420, y + 32);
    s += D('M314 ' + (y - 21) + 'L322 ' + (y - 35) + 'L328 ' + (y - 25) + 'L342 ' + (y - 33) + 'L337 ' + (y - 19) + 'L350 ' + (y - 12) + 'L336 ' + (y - 7) + 'L338 ' + (y + 6) + 'L326 ' + (y - 2) + 'L316 ' + (y + 4) + 'L316 ' + (y - 8) + 'L303 ' + (y - 14) + 'Z', '#FFE066', '#7A4B00', 1.4) + T(326, y - 10.500, 'ATP', 10.5, '#5A3200') + fl(302, y - 16, 292, y - 16, '#FFE066', 2.6) + pil(432, y - 28, 'gasta ATP', '#FFE066') + T(393, y - 8, 'ADP + P', 11, '#FFC06B') + fl(353, y - 12, 362, y - 12, '#FFC06B', 2.2);
    // 5. cotransporte: abierto hacia fuera, toma Na⁺ y glucosa a la vez
    y = yy(4); s += D('M226 ' + y + 'L172 ' + (y - 21) + 'V' + (y + 21) + 'Z', '#4A2402') + dos(y, 'M262 0C271 -10 271 -26 262 -33C236 -40 204 -40 178 -33C169 -28 169 -23 177 -20C197 -17 214 -10 224 0Z', 'Na') + na(190, y - 7) + gl(194, y + 9, 8) + D('M228 ' + (y - 6) + 'H266M228 ' + (y + 7) + 'H266', 0, '#5A2A00', 2.2, ' stroke-dasharray="3 4"') + fl(270, y - 9, 300, y - 9, '#C99BFF') + fl(270, y + 9, 300, y + 9, '#8FDBFF') + na(322, y - 9) + gl(322, y + 9) + pts(na, [[22, 6], [50, 20], [78, 6], [106, 22], [134, 7], [26, 31], [80, 31]], y) + gl(152, y + 26) + pts(gl, [[350, 14], [374, 2], [398, 14], [420, 2], [350, 32], [424, 24]], y) + pil(432, y - 28, 'gradiente del Na⁺', '#FFC06B');
    s += pil(432, yy(0) - 28, 'sin ATP', '#B5F08A') + pil(432, yy(1) - 28, 'sin ATP', '#B5F08A') + pil(432, yy(2) - 28, 'sin ATP', '#B5F08A');
    s += D('M0 0H440V' + (H0 - 4) + 'H0Z', '#0A0D21', 0, 0, ' fill-opacity=".45"') + T(92, 15, 'FUERA DE LA CÉLULA', 11.5, '#9BDCFF') + T(346, 15, 'DENTRO (CITOSOL)', 11.5, '#D5C9F5');
    return recorta(svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, 88, yy(k) - 24, k ? 184 : 188, yy(k) - (k ? 26 : 22)); }).join(''), alto, 'Membrana con difusión simple, canal, transportador, bomba de sodio y potasio y cotransporte'));
  };
  LAM.osmosis = function (N, _h, k) {
    k = k || 0; var s = '', f = R(0, 0, 260, 96, 0, ['#0F3A5A', '#123050', '#1A2444'][k]), i, n = [5, 16, 40][k];
    for (i = 0; i < n; i++) f += C(6 + (i * 47) % 250, 5 + (i * 31) % 88, 2, '#FFD36B');
    var c = '#8FE3FF', fl = function (x, y, g) { return G('translate(' + x + ' ' + y + ') rotate(' + g + ')', D('M-9 0H4', 0, '#0A0D20', 6) + D('M-9 0H4', 0, c, 3.4) + punta(7, 0, 0, c)); };
    // glóbulo rojo
    if (k === 0) s += D('M48 42A25 25 0 1 1 86 59L82 51L77 61L72 53L66 63Q50 58 48 42Z', 'url(#lxSa)', '#5E0815', 2) + [[62, 70], [80, 70], [92, 64], [52, 66]].map(function (p) { return C(p[0], p[1], 2.4, '#FF9CA6'); }).join('') + fl(24, 38, 0) + fl(118, 38, 180) + fl(72, 8, 90);
    if (k === 1) s += E(70, 38, 28, 20, 'url(#lxSa)', ' stroke="#5E0815" stroke-width="2"') + E(70, 39, 13, 8, '#8E1022', ' fill-opacity=".8"') + fl(20, 32, 0) + fl(24, 45, 180) + fl(116, 32, 180) + fl(118, 45, 0);
    if (k === 2) s += (function () { var p = [], j; for (j = 0; j < 24; j++) { var a = j * Math.PI / 12, r = j % 2 ? 24 : 16; p.push((70 + r * Math.cos(a)).toFixed(1) + ' ' + (38 + r * .85 * Math.sin(a)).toFixed(1)); } return D('M' + p.join('L') + 'Z', 'url(#lxSa)', '#5E0815', 2.5) + E(70, 38, 8, 5, '#8E1022'); })() + fl(27, 38, 180) + fl(113, 38, 0) + fl(70, 67, 90);
    f += G('translate(-10 9)', s); s = '';
    // célula vegetal
    s += D(euR(24, 86, 92, 74, 10), '#7FB24A', '#2E5A20', 2) + D(euR(30, 92, 80, 62, 7), k === 2 ? '#1A2444' : '#33663A');
    s += D([euR(31, 93, 78, 60, 7), euR(35, 96, 70, 54, 12), 'M48 104C60 96 88 98 94 108C100 120 96 138 84 142C68 146 48 144 45 130C42 118 42 108 48 104Z'][k], '#3E7A3A', '#FFB347', 2.5) + D([euR(38, 99, 64, 48, 14), euR(46, 104, 48, 38, 14), 'M58 112C66 106 82 108 86 114C90 122 84 134 76 134C64 136 54 130 54 122Z'][k], 'url(#euA)', '#BDEBFF', 1.5) + euClo([44, 44, 54][k], [146, 144, 140][k], .2, 0) + euClo([97, 95, 86][k], [146, 143, 137][k], .2, 0);
    s += k === 0 ? fl(12, 123, 0) + fl(128, 123, 180) : k === 1 ? fl(12, 116, 0) + fl(12, 130, 180) + fl(128, 116, 180) + fl(128, 130, 0) : fl(12, 123, 180) + fl(128, 123, 0);
    return recorta(celdaG(f + G('translate(122 -75)', s), 96, N[k])).replace('0 0 140 96', '0 0 260 96').replace('border-radius:14px', 'border-radius:0');
  };
  LAM.vesiculas = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 124, 0, '#123A5C'), i, B = '#FFB347', c = '#4A3A8A';
    function mem(d, f) { return D(d + 'V132H-6V44Z', f || 'url(#euP)') + D(d, 0, '#5A2A00', 8) + D(d, 0, B, 5) + D(d, 0, '#fff', 1.2, ' stroke-opacity=".5"'); }
    function ves(x, y, r, f) { return C(x, y, r, f || '#123A5C', ' stroke="#5A2A00" stroke-width="7"') + C(x, y, r, 'none', ' stroke="' + B + '" stroke-width="4"'); }
    if (k === 0) s += mem('M-6 44H22C30 44 26 8 44 8C54 8 50 26 44 36C38 58 102 58 96 36C90 26 86 8 96 8C114 8 110 44 118 44H146') + G('translate(70 28) rotate(-14)', vpBac(0, 0, 36, 18, 'Mo')) + ves(70, 92, 20) + G('translate(70 92) rotate(20)', vpBac(0, 0, 26, 13, 'Mo')) + D('M106 62Q114 80 98 90', 0, '#fff', 2.8) + punta(96, 91, 150, '#fff');
    if (k === 1) s += mem('M-6 44H34C44 44 44 66 54 66S64 44 74 44H146') + [[52, 40], [56, 52], [30, 24], [80, 22], [104, 32], [16, 12], [64, 12], [122, 16]].map(function (p) { return C(p[0], p[1], 3, '#8FE3FF'); }).join('') + ves(92, 72, 9) + ves(52, 98, 8) + ves(112, 100, 9) + [[92, 72], [52, 98], [112, 100]].map(function (p) { return C(p[0] - 2, p[1] - 1, 2.4, '#8FE3FF') + C(p[0] + 3, p[1] + 2, 2.2, '#8FE3FF'); }).join('') + D('M64 74L78 78M96 84L104 92', 0, '#fff', 2.4);
    if (k === 2) s += mem('M-6 44H36C46 44 46 70 66 70S86 44 96 44H146') + D('M40 54C44 84 88 84 92 54', 0, '#B98CFF', 4, ' stroke-dasharray="3 5"') + [[44, 40, -20], [54, 58, 20], [68, 63, 0], [80, 56, -25], [90, 40, 20], [18, 38, 0], [118, 38, 0]].map(function (p, j) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')', D('M0 4V-4M0 -4L-5 -10M0 -4L5 -10', 0, '#C6E000', 3) + (j < 6 ? esfera(0, -14, 5, 'Or') : '')); }).join('') + esfera(100, 14, 5, 'Or') + esfera(30, 12, 5, 'Or') + ves(96, 98, 13) + C(96, 98, 18, 'none', ' stroke="#B98CFF" stroke-width="3" stroke-dasharray="3 5"') + esfera(92, 95, 4, 'Or') + esfera(100, 101, 4, 'Or') + D('M56 88Q62 100 74 100', 0, '#fff', 2.6) + punta(76, 100, 0, '#fff');
    if (k === 3) s += mem('M-6 44H44C56 44 46 58 48 68C52 86 88 86 92 68C94 58 84 44 96 44H146') + [[60, 66], [72, 72], [80, 62], [68, 54], [62, 38], [76, 34], [54, 20], [84, 18], [70, 14]].map(function (p) { return esfera(p[0], p[1], 4, 'Ro'); }).join('') + ves(34, 100, 11) + [[31, 98], [38, 102], [34, 105]].map(function (p) { return esfera(p[0], p[1], 3, 'Ro'); }).join('') + D('M46 94Q52 92 54 90', 0, '#fff', 2.6) + D('M106 34V14', 0, '#fff', 3) + punta(106, 11, -90, '#fff');
    return recorta(celdaG(s, 124, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.citoesq = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 122, 0, '#14102A'), i, j, cl = 'M18 42C18 14 50 6 74 10C106 12 126 24 122 48C118 70 88 74 62 74C36 74 18 66 18 42Z';
    s += D(cl, 'url(#euP)', '#FFB347', 3) + C(66, 42, 14, 'url(#euN)');
    if (k === 0) s += D('M24 44C24 20 52 12 74 15C102 17 120 28 117 47C113 64 88 69 62 69C40 69 24 62 24 44Z', 0, '#7A0C1C', 6) + D('M24 44C24 20 52 12 74 15C102 17 120 28 117 47C113 64 88 69 62 69C40 69 24 62 24 44Z', 0, '#FF5F6D', 3.6, ' stroke-dasharray="1 5"') + D('M30 30L50 60M44 20L36 58M96 20L108 58M86 62L112 34', 0, '#FF9CA6', 1.8);
    if (k === 1) s += D('M22 40Q44 26 54 34M26 60Q44 52 54 50M78 34Q96 20 116 32M78 50Q98 52 116 56M66 28Q60 18 62 12M66 56Q72 64 68 72M34 22Q42 40 54 42M100 16Q92 34 80 42M96 70Q88 56 78 50', 0, '#FFD86B', 2.4);
    if (k === 2) s += [[22, 30], [22, 56], [46, 13], [86, 13], [116, 34], [114, 60], [84, 71], [48, 71]].map(function (p) { return D('M84 34L' + p[0] + ' ' + p[1], 0, '#1C4A0C', 4.5) + D('M84 34L' + p[0] + ' ' + p[1], 0, '#7BE03A', 2.4); }).join('') + esfera(84, 34, 5, 'Or');
    // filamento de cerca y su corte
    if (k === 0) { for (i = 0; i < 13; i++) s += esfera(12 + i * 7.4, 98 + 5 * Math.sin(i * .95), 5, 'Sa'); for (i = 0; i < 13; i++) s += esfera(12 + i * 7.4, 98 - 5 * Math.sin(i * .95), 5, Math.sin(i * .95) > 0 ? 'Mu' : 'Hg'); s += esfera(121, 95, 5, 'Sa') + esfera(128, 100, 5, 'Mu'); }
    if (k === 1) { for (i = 0; i < 5; i++) s += D('M8 ' + (89 + i * 4.6) + 'q12 ' + (i % 2 ? 7 : -7) + ' 24 0t24 0t24 0t20 0', 0, '#0A0D20', 5.5) + D('M8 ' + (89 + i * 4.6) + 'q12 ' + (i % 2 ? 7 : -7) + ' 24 0t24 0t24 0t20 0', 0, ['#FFE08A', '#FFC21A', '#E5A100', '#FFC21A', '#FFE08A'][i], 3.6); s += C(125, 98, 10, '#5A3A00') + [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5], [4, 4], [-4, 4], [4, -4], [-4, -4]].map(function (p) { return C(125 + p[0], 98 + p[1], 2.3, '#FFC21A'); }).join(''); }
    if (k === 2) { for (j = 0; j < 4; j++) for (i = 0; i < 12; i++) s += esfera(11 + i * 7.8 + j * 2, 86 + j * 7.8, 4.4, (i + j) % 2 ? 'Vb' : 'Pc'); for (i = 0; i < 13; i++) s += esfera(124 + 11 * Math.cos(i * 2 * Math.PI / 13), 98 + 11 * Math.sin(i * 2 * Math.PI / 13), 2.9, i % 2 ? 'Vb' : 'Pc'); }
    return recorta(celdaG(s, 122, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.centrocilio = function (N) {
    var s = euDefs() + pnPan(2, 2, 436, 192, VE, 'pnC') + pnPan(2, 202, 436, 246, AZ, 'pnA'), i, a;
    // centrosoma
    for (i = 0; i < 22; i++) { a = i * 2 * Math.PI / 22; s += D('M' + (220 + 62 * Math.cos(a)).toFixed(1) + ' ' + (102 + 48 * Math.sin(a)).toFixed(1) + 'L' + (220 + 205 * Math.cos(a)).toFixed(1) + ' ' + Math.max(12, Math.min(184, 102 + 118 * Math.sin(a))).toFixed(1), 0, '#7BE03A', 3, ' stroke-opacity=".65" stroke-dasharray="4 2"'); }
    s += E(220, 102, 92, 62, '#FFC06B', ' fill-opacity=".2"') + E(220, 102, 78, 52, '#FFC06B', ' fill-opacity=".28"'); for (i = 0; i < 60; i++) { a = i * 2.4; s += C((220 + (52 + i % 5 * 9) * Math.cos(a)).toFixed(1), (102 + (34 + i % 5 * 6) * Math.sin(a)).toFixed(1), 2.4, '#FFE2A6'); }
    s += C(184, 104, 32, '#0A0D20') + euAxo(184, 104, 36, 3) + G('translate(258 100) rotate(-14)', [-24, -16, -8, 0, 8, 16, 24].map(function (y, j) { return euTub(-34, y, 68, ['#2C6A14', '#3E8A1E', '#58AE2A', '#6CC636', '#58AE2A', '#3E8A1E', '#2C6A14'][j], '#E6FFC9', 9); }).join('') + D('M-20 -27V27M0 -28V28M20 -27V27', 0, '#0E2A1A', 1.6, ' stroke-opacity=".5"'));
    // cilio a lo largo: membrana, microtúbulos, cuerpo basal
    s += D('M4 408H96V414H100V240Q100 216 122 216T144 240V414H148V408H236V446H20Q4 446 4 430Z', '#4A2A5A') + D('M4 408H86Q100 408 100 394V240Q100 216 122 216T144 240V394Q144 408 158 408H236', 0, '#5A2A00', 8) + D('M4 408H86Q100 408 100 394V240Q100 216 122 216T144 240V394Q144 408 158 408H236', 0, '#FFB347', 5);
    s += [[108, 234], [115, 228], [122, 230], [129, 228], [136, 234]].map(function (q, j) { return D('M' + q[0] + ' ' + q[1] + 'V' + (j === 2 ? 384 : 402), 0, '#0A0D20', 6) + D('M' + q[0] + ' ' + q[1] + 'V' + (j === 2 ? 384 : 402), 0, j === 2 ? '#FFC21A' : '#7BE03A', 4); }).join('');
    for (i = 0; i < 9; i++) s += D('M108 ' + (250 + i * 15) + 'l7 4M136 ' + (250 + i * 15) + 'l-7 4', 0, '#FF5FA2', 3);
    s += [104, 111, 118, 126, 133, 140].map(function (x) { return D('M' + x + ' 402V438', 0, '#0A0D20', 7) + D('M' + x + ' 402V438', 0, '#4EB02A', 5); }).join('') + D('M101 412H143M101 428H143', 0, '#D5F7A8', 2);
    s += D('M144 300L236 244M144 306L236 392', 0, '#fff', 1.5, ' stroke-opacity=".5"') + C(322, 318, 88, '#0C1A2A', ' stroke="#5A2A00" stroke-width="9"') + C(322, 318, 88, 'none', ' stroke="#FFB347" stroke-width="5.5"') + euAxo(322, 318, 90, 2);
    s += T(52, 262, 'cilio', 14, '#8FDBFF') + T(322, 436, 'corte: 9 + 2', 14, '#fff');
    return svg(s + L(N, 0, 80, 26, 158, 84) + L(N, 1, 318, 174, 282, 138) + L(N, 2, 226, 224, 312, 250) + L(N, 3, 384, 224, 386, 274) + L(N, 4, 196, 428, 138, 422), 450, 'Centrosoma con sus dos centriolos, y un cilio con su axonema de nueve pares más dos');
  };
  LAM.endomembranas = function (N) {
    var H = 596, s = '', f = '<defs><radialGradient id="euE" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#37407E"/><stop offset="1" stop-color="#14122E"/></radialGradient></defs>' + euDefs() + R(0, 0, 440, H, 14, 'url(#euE)'), i, j;
    for (i = 0; i < 34; i++) s += C((i * 97) % 440, 20 + (i * 71) % 470, 1.6, '#B9C6FF', ' fill-opacity=".3"');
    // RER alrededor del núcleo
    [[116, 0], [138, 1], [160, 2]].forEach(function (r) { var p = pnRuta(40, function (t) { var a = -.32 + t * 1.72; return [92 + (r[0] + 3 * Math.sin(a * 9 + r[1])) * Math.cos(a), 92 + (r[0] + 3 * Math.sin(a * 9 + r[1])) * Math.sin(a)]; }); s += D(pnD(p), 0, '#16205A', 17) + D(pnD(p), 0, '#4C6BD0', 13) + D(pnD(p), 0, '#8FA9FF', 5, ' stroke-opacity=".5"') + p.filter(function (q, i) { return i % 3 === 1; }).map(function (q) { var a = Math.atan2(q[1] - 92, q[0] - 92); return euRib(q[0] + 9 * Math.cos(a), q[1] + 9 * Math.sin(a), .8); }).join(''); });
    // núcleo
    s += C(92, 92, 96, '#1E0B47') + C(92, 92, 92, '#E3CBFF') + C(92, 92, 87, '#3A1D78') + C(92, 92, 83, 'url(#euN)') + '<circle cx="92" cy="92" r="89.500" fill="none" stroke="#1E0B47" stroke-width="12" stroke-dasharray="7 49.200"/>' + D('M40 80q16 -22 32 0t32 0t28 -8M46 122q18 -14 32 2t34 -2', 0, '#E9D3FF', 3, ' stroke-opacity=".55"') + C(108, 112, 19, 'url(#euNu)') + T(80, 62, 'núcleo', 14, '#fff');
    // REL: túbulos
    var rel = 'M300 60C330 40 350 80 380 62S420 40 432 60M306 96C330 78 352 116 382 98S420 84 434 98M312 130C334 116 356 148 384 132S420 120 434 132M330 62C322 80 340 86 334 100S346 124 340 136M382 62C374 80 392 86 386 100S396 122 390 134M416 50C412 70 424 80 418 94';
    s += D(rel, 0, '#16205A', 14) + D(rel, 0, '#2FA9A0', 10.5) + G('translate(-1 -2)', D(rel, 0, '#B9FFF4', 2.6, ' stroke-opacity=".7"')) + D('M262 92Q284 84 300 60', 0, '#16205A', 12) + D('M262 92Q284 84 300 60', 0, '#3E8AB8', 8.5);
    function ves(x, y, r, c) { return C(x, y, r, '#5A2A00') + C(x, y, r - 1.5, '#FFB347') + C(x, y, r - 5, '#3A2A66') + [[-3, -2], [3, 1], [-1, 4]].map(function (p) { return esfera(x + p[0], y + p[1], 2.6, c || 'Ro'); }).join(''); }
    // RER → Golgi → destino
    s += ves(196, 262, 13) + ves(226, 284, 13) + D('M176 236L186 248', 0, '#fff', 3) + punta(188, 251, 50, '#fff') + D('M232 300L236 312', 0, '#fff', 3) + punta(237, 314, 72, '#fff');
    s += euGolgi(234, 336, 1.5, 5) + T(322, 332, 'cis', 14, '#FFB3DD', 'start') + T(322, 402, 'trans', 14, '#FF9CC8', 'start');
    s += ves(262, 446, 14) + D('M250 422L255 430', 0, '#fff', 3) + D('M272 464L282 482', 0, '#fff', 3) + punta(284, 485, 60, '#fff');
    // lisosoma digiriendo
    s += D('M184 420L132 440', 0, '#fff', 3) + punta(128, 442, 158, '#fff') + C(84, 452, 36, '#4A0510') + C(84, 452, 34, 'url(#lxHg)') + C(84, 452, 26, '#3D1003', ' fill-opacity=".7"') + G('translate(80 448) rotate(-20) scale(.44)', euMito(0, 0, 1, 0)) + [[-18, 12], [14, 16], [20, -10], [-10, -20], [2, 22], [-22, -6]].map(function (p) { return D('M' + (84 + p[0]) + ' ' + (452 + p[1]) + 'l4 -4l4 4', 0, '#FFE066', 3); }).join('');
    // membrana y secreción
    var mm = 'M-6 516H266C284 516 268 496 288 486C312 478 330 498 316 512C314 516 322 516 330 516H446';
    s += D('M-6 516H266C284 516 268 496 288 486C312 478 330 498 316 512C314 516 322 516 330 516H446V580H-6Z', '#123A5C') + D(mm, 0, '#5A2A00', 12) + D(mm, 0, '#FFB347', 8) + D(mm, 0, '#8A4200', 8, ' stroke-dasharray="1 7" stroke-opacity=".5"') + [[292, 500], [304, 506], [298, 522], [284, 536], [310, 538], [326, 532], [298, 550], [274, 552]].map(function (p) { return esfera(p[0], p[1], 4.6, 'Ro'); }).join('') + T(76, 548, 'fuera de la célula', 14, '#8FDBFF');
    return recorta(svg(f + G('translate(0 24)', s + L(N, 0, 62, 210, 62, 176) + L(N, 1, 262, 212, 226, 170) + L(N, 2, 372, 24, 372, 62) + L(N, 3, 120, 284, 184, 264) + L(N, 4, 92, 350, 158, 350) + L(N, 5, 84, 402, 84, 424) + L(N, 6, 374, 456, 316, 496)), H, 'Camino de una proteína: del retículo rugoso al Golgi y de ahí a los lisosomas o fuera de la célula'));
  };
  LAM.vacuolas = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 104, 0, '#123A5C'), i;
    if (k === 0) s += D(euR(12, 8, 116, 88, 10), '#8CBF50', '#2E5A20', 2) + D(euR(18, 14, 104, 76, 7), '#33663A', '#FFB347', 2) + D(euR(34, 24, 74, 56, 18), 'url(#euA)', '#BDEBFF', 2.5) + D('M44 38Q50 30 64 30', 0, '#fff', 3.5, ' stroke-opacity=".6"') + C(28, 26, 9, 'url(#euN)') + euClo(114, 40, .2, 90) + euClo(114, 66, .2, 90) + euClo(58, 85, .2, 0) + euClo(88, 85, .2, 0) + euClo(26, 60, .2, 90) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return C(48 + (i * 23) % 50, 44 + (i * 17) % 30, 2, '#fff', ' fill-opacity=".6"'); }).join('');
    if (k === 1) s += D('M14 58C2 40 24 34 32 24C44 6 62 24 78 16C100 6 104 26 118 24C140 26 134 46 126 54C140 70 124 90 106 82C92 96 74 86 60 92C44 100 34 84 24 82C10 80 20 66 14 58Z', 'url(#euP)', '#FFB347', 3) + C(40, 42, 11, 'url(#euN)') + C(84, 56, 21, '#5A2A00') + C(84, 56, 19, '#FFC06B') + C(84, 56, 15, '#3D1003') + G('translate(82 54) rotate(25)', vpBac(0, 0, 18, 9, 'Ve')) + esfera(74, 63, 3, 'Or') + esfera(92, 62, 3, 'Or') + esfera(90, 47, 3, 'Or') + C(56, 72, 8, 'url(#lxHg)', ' stroke="#4A0510" stroke-width="1.5"') + D('M62 68L66 65', 0, '#fff', 2.4) + C(112, 40, 6, 'url(#lxHg)', ' stroke="#4A0510" stroke-width="1.5"');
    if (k === 2) { for (i = 0; i < 30; i++) { var a = i * Math.PI / 15; s += D('M' + (70 + 54 * Math.cos(a)).toFixed(1) + ' ' + (52 + 28 * Math.sin(a)).toFixed(1) + 'l' + (9 * Math.cos(a)).toFixed(1) + ' ' + (9 * Math.sin(a) + 2).toFixed(1), 0, '#D5F7A8', 1.8); } s += E(70, 52, 55, 29, 'url(#lxVb)', ' stroke="#2C5209" stroke-width="2.500"') + E(66, 54, 14, 8, 'url(#euN)'); [[36, 44, 1], [104, 46, .75]].forEach(function (p) { for (i = 0; i < 8; i++) s += G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + i * 45 + ') scale(' + p[2] + ')', D('M0 -7Q3 -12 0 -17', 0, '#0E4468', 4.5) + D('M0 -7Q3 -12 0 -17', 0, '#8FE3FF', 2.6)); s += C(p[0], p[1], 7.5 * p[2], 'url(#euA)', ' stroke="#fff" stroke-width="1.500"'); }); s += D('M36 34V8', 0, '#0A0D20', 6) + D('M36 34V8', 0, '#8FE3FF', 3.4) + punta(36, 6, -90, '#8FE3FF'); }
    return recorta(celdaG(s, 104, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.mitocondria = function (N) {
    var H = 540, s = euDefs() + R(0, 0, 440, H, 14, '#161028'), i, x, y;
    // mitocondria en corte
    s += E(222, 300, 180, 10, '#000', ' fill-opacity=".35"') + E(220, 164, 206, 122, '#5A1C03') + E(220, 164, 202, 118, 'url(#euM)') + E(220, 164, 190, 106, '#FFD3A8') + E(206, 100, 110, 22, '#fff', ' fill-opacity=".18"');
    // membrana interna con crestas alternadas
    var a = 178, b = 94, yo = function (x) { return b * Math.sqrt(Math.max(0, 1 - Math.pow((x - 220) / a, 2))); }, d = 'M42 164', cr = [];
    for (i = 0; i < 5; i++) { x = 92 + i * 64; y = 164 - yo(x); cr.push([x, y, 1]); d += (i ? 'L' : 'Q46 ' + (164 - yo(72)).toFixed(0) + ' ') + (x - 9) + ' ' + (164 - yo(x - 9)).toFixed(1) + 'L' + (x - 9) + ' ' + (y + yo(x) * 1.25).toFixed(1) + 'A9 9 0 0 0 ' + (x + 9) + ' ' + (y + yo(x) * 1.25).toFixed(1) + 'L' + (x + 9) + ' ' + (164 - yo(x + 9)).toFixed(1); }
    d += 'Q394 ' + (164 - yo(372)).toFixed(0) + ' 398 164';
    for (i = 4; i >= 1; i--) { x = 60 + i * 64; d += (i === 4 ? 'Q392 ' + (164 + yo(350)).toFixed(0) + ' ' : 'L') + (x + 9) + ' ' + (164 + yo(x + 9)).toFixed(1) + 'L' + (x + 9) + ' ' + (164 - yo(x) * .2).toFixed(1) + 'A9 9 0 0 0 ' + (x - 9) + ' ' + (164 - yo(x) * .2).toFixed(1) + 'L' + (x - 9) + ' ' + (164 + yo(x - 9)).toFixed(1); }
    d += 'Q48 ' + (164 + yo(80)).toFixed(0) + ' 42 164Z';
    s += D(d, 'url(#euMi)', '#5A1C03', 9) + D(d, 0, '#FF9A4D', 5.5) + D(d, 0, '#FFE2C4', 1.4, ' stroke-opacity=".8"');
    s += [[76, 190], [140, 150], [204, 208], [268, 130], [334, 196], [80, 150], [142, 218], [270, 200], [366, 150]].map(function (p) { return euRib(p[0], p[1], .7); }).join('');
    s += vpAnillo(379, 176, 8, 13, 5, 1.8, '#8FDBFF', '#1CB0F6', 2);
    // ampliación de la cresta
    s += D('M196 236L20 326M240 236L420 326', 0, '#fff', 1.5, ' stroke-opacity=".45"') + D(euR(4, 326, 432, 210, 18), '#2A1208', '#FF9600', 2) + D('M6 344Q6 328 22 328H418Q434 328 434 344V414H6Z', '#5A3A1C');
    s += euBic(16, 414, 32, 13.2, 0, function (i) { return (i > 2 && i < 6) || (i > 10 && i < 14) || (i > 21 && i < 26); });
    s += [[74, 'Mo'], [178, 'Ve']].map(function (q) { return E(q[0], 432, 25, 34, 'url(#lx' + q[1] + ')', ' stroke="#0A0D20" stroke-width="2"') + E(q[0] - 8, 416, 6, 10, '#fff', ' fill-opacity=".4"'); }).join('') + D('M96 432H154', 0, '#0A0D20', 6) + D('M96 432H154', 0, '#8FDBFF', 3, ' stroke-dasharray="6 5"') + T(126, 470, 'e⁻', 14, '#8FDBFF');
    s += [74, 178].map(function (x) { return D('M' + x + ' 456V394', 0, '#0A0D20', 7) + D('M' + x + ' 456V394', 0, '#FFE066', 3.5) + punta(x, 391, -90, '#FFE066'); }).join('');
    s += R(310, 408, 30, 42, 6, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="2"') + R(320, 446, 10, 26, 3, 'url(#lxAc)', ' stroke="#0A0D20" stroke-width="1.5"') + [[-15, 0], [0, 0], [15, 0], [-8, 12], [8, 12]].map(function (p) { return esfera(325 + p[0], 482 + p[1], 13, 'Ro'); }).join('') + D('M325 384V440', 0, '#0A0D20', 7) + D('M325 384V440', 0, '#FFE066', 3.5) + punta(325, 443, 90, '#FFE066') + D('M344 490H378', 0, '#fff', 3) + punta(381, 490, 0, '#fff') + T(408, 496, 'ATP', 17, '#FFE066');
    s += [[40, 384], [104, 376], [142, 392], [210, 380], [232, 396], [262, 382], [290, 394], [356, 388], [382, 400], [404, 382], [124, 396], [52, 400]].map(function (p) { return esfera(p[0], p[1], 8.5, 'Sa') + T(p[0], p[1] + 3.5, 'H⁺', 9.5, '#fff'); }).join('');
    s += T(110, 492, 'cadena respiratoria', 14, '#fff');
    return recorta(svg(s + L(N, 0, 100, 24, 92, 74) + L(N, 1, 316, 24, 306, 72) + L(N, 2, 108, 300, 118, 246) + L(N, 3, 208, 172, 220, 130) + L(N, 4, 256, 516, 312, 492) + L(N, 5, 332, 220, 300, 186) + L(N, 6, 366, 300, 378, 190) + T(316, 356, 'espacio intermembrana', 13.5, '#FFE2C4') + T(420, 526, 'matriz', 13.5, '#FFC79A', 'end'), H, 'Mitocondria en corte y, ampliada, la cresta con la cadena respiratoria y la ATP sintasa'));
  };
  LAM.cloroplasto = function (N) {
    var H = 566, s = euDefs() + R(0, 0, 440, H, 14, '#0C1A12'), i, j;
    s += E(222, 302, 180, 10, '#000', ' fill-opacity=".35"') + E(220, 166, 208, 124, '#16380A') + E(220, 166, 204, 120, 'url(#euK)') + E(220, 166, 192, 108, '#D5F7A8') + E(220, 166, 187, 103, '#16380A') + E(220, 166, 184, 100, 'url(#euKi)') + E(200, 98, 110, 18, '#fff', ' fill-opacity=".12"');
    function pila(x, y, n, w, k) { var h = '', q; for (q = 0; q < n; q++) h += E(x, y + q * 11 * k + 3, w, 6 * k, '#0D2A08') + E(x, y + q * 11 * k, w, 5.6 * k, 'url(#lxVb)', ' stroke="#16380A" stroke-width="1.2"') + E(x - w * .3, y + q * 11 * k - 1.5, w * .4, 1.6 * k, '#F4FFDD', ' fill-opacity=".7"'); return h; }
    s += D('M70 168H372M110 208H330M108 134H336M232 238H300', 0, '#0D2A08', 9) + D('M70 168H372M110 208H330M108 134H336M232 238H300', 0, '#6BA82E', 6) + pila(92, 134, 6, 24, 1) + pila(152, 112, 9, 25, 1) + pila(216, 128, 9, 26, 1) + pila(280, 116, 10, 25, 1) + pila(344, 138, 6, 23, 1);
    s += E(182, 236, 24, 12, 'url(#lxPu)', ' stroke="#A9853A" stroke-width="1.5"') + E(180, 236, 13, 6, 'none', ' stroke="#C9A24E" stroke-width="1.2"') + vpAnillo(312, 236, 14, 9, 6, 1.8, '#8FDBFF', '#1CB0F6', 2) + [[122, 226], [252, 104], [184, 96], [318, 110], [248, 250], [66, 190], [376, 190], [118, 112]].map(function (p) { return euRib(p[0], p[1], .65); }).join('');
    // ampliación de dos tilacoides
    s += D('M192 210L20 336M244 210L420 336', 0, '#fff', 1.5, ' stroke-opacity=".45"') + D(euR(4, 336, 432, 226, 18), '#123018', '#7BE03A', 2);
    function til(y, h) { return D(euR(60, y, 300, h, h / 2), '#0D2A08', '#16380A', 12) + D(euR(60, y, 300, h, h / 2), '#0F4020', '#7BE03A', 8) + D(euR(60, y, 300, h, h / 2), 0, '#E6FFC9', 1.6, ' stroke-opacity=".8" stroke-dasharray="3 6"'); }
    s += til(384, 62) + til(470, 62);
    s += [[100, 384], [140, 384], [180, 384], [100, 532], [150, 532], [200, 532], [250, 532]].map(function (p) { return E(p[0], p[1], 12, 11, 'url(#lxVe)', ' stroke="#0A0D20" stroke-width="1.5"') + T(p[0], p[1] + 4, 'Cl', 10.5, '#0D2A08'); }).join('');
    s += [[96, 414], [126, 422], [150, 408], [178, 424], [206, 410], [230, 426], [262, 412], [96, 500], [130, 506], [300, 504], [328, 496]].map(function (p) { return esfera(p[0], p[1], 8.5, 'Sa') + T(p[0], p[1] + 3.5, 'H⁺', 9.5, '#fff'); }).join('');
    // luz y ATP sintasa
    s += D('M20 344L84 372M52 342L122 372', 0, '#FFE066', 4) + punta(88, 374, 24, '#FFE066') + punta(126, 374, 24, '#FFE066') + R(302, 374, 24, 22, 5, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="1.5"') + [[-9, 0], [9, 0], [0, -9]].map(function (p) { return esfera(314 + p[0], 364 + p[1], 10, 'Ro'); }).join('') + D('M314 412V384', 0, '#FFE066', 3.5) + D('M332 360H356', 0, '#fff', 3) + punta(359, 360, 0, '#fff') + T(388, 366, 'ATP', 17, '#FFE066');
    return recorta(svg(s + L(N, 0, 100, 24, 100, 72) + L(N, 1, 318, 24, 322, 86) + L(N, 2, 98, 316, 152, 202) + L(N, 3, 232, 74, 216, 122) + L(N, 4, 224, 500, 224, 436) + L(N, 5, 374, 460, 392, 420) + L(N, 6, 360, 316, 318, 246) + L(N, 7, 226, 290, 188, 240), H, 'Cloroplasto en corte y, ampliados, dos tilacoides con clorofila y su lumen'));
  };
  LAM.endosimbiosis = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 116, 0, '#123A5C'), i;
    for (i = 0; i < 9; i++) s += C((i * 43) % 140, (i * 29) % 116, 1.6, '#9BDCFF', ' fill-opacity=".5"');
    function cel(d) { return D(d, 'url(#euP)', '#FFB347', 3.5) + C(48, 48, 17, '#1E0B47') + C(48, 48, 15.5, 'url(#euN)') + '<circle cx="48" cy="48" r="15.500" fill="none" stroke="#E3CBFF" stroke-width="2" stroke-dasharray="6 2.500"/>'; }
    if (k === 0) s += cel('M12 58C12 26 34 10 66 10C92 10 102 22 104 38C100 48 90 48 88 58C88 68 98 70 106 78C102 96 88 106 64 106C32 106 12 88 12 58Z') + G('translate(116 58) rotate(8)', vpBac(0, 0, 34, 17, 'Na')) + D('M132 82Q122 88 112 76', 0, '#fff', 2.6) + punta(110, 73, -125, '#fff');
    if (k === 1) s += cel('M14 58C14 26 36 10 70 10C108 10 126 30 126 58S106 106 70 106C34 106 14 88 14 58Z') + euMito(90, 40, .42, 30) + euMito(92, 76, .42, -20) + euMito(48, 84, .36, 10) + T(80, 61, 'ATP', 12, '#FFE066');
    if (k === 2) s += cel('M14 58C14 26 36 10 70 10C108 10 126 30 126 58S106 106 70 106C34 106 14 88 14 58Z') + euMito(86, 90, .34, -10) + euMito(80, 26, .32, 10) + euClo(102, 56, .46, 78) + euClo(44, 82, .36, 24);
    return recorta(celdaG(s, 116, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.peroxisoma = function () {
    var s = euDefs() + R(0, 0, 440, 250, 14, '#14122E'), i;
    s += C(222, 130, 116, '#000', ' fill-opacity=".3"') + C(220, 126, 116, '#0C5A3A') + C(220, 126, 113, '#CFFFE4') + C(220, 126, 107, '#0F3F34') + D('M170 40Q130 62 122 104', 0, '#fff', 6, ' stroke-opacity=".3"');
    s += G('translate(0 -16)', D(euR(188, 176, 64, 38, 8), 'url(#lxMo)', '#D9BFFF', 2) + D('M200 178V212M213 178V212M226 178V212M239 178V212M190 189H250M190 201H250', 0, '#D9BFFF', 1.3, ' stroke-opacity=".7"') + T(220, 230, 'catalasa', 13, '#D9BFFF'));
    s += T(38, 66, 'grasas', 14, '#FFD86B') + T(38, 82, 'de cadena', 14, '#FFD86B') + T(38, 98, 'muy larga', 14, '#FFD86B') + zigG(24, 116) + D('M78 118H128', 0, '#fff', 3.5) + punta(132, 118, 0, '#fff');
    s += T(172, 122, 'H₂O₂', 22, '#FF9CA6') + T(172, 140, 'tóxica', 13, '#FF9CA6') + D('M206 116H236', 0, '#fff', 3.5) + punta(240, 116, 0, '#fff') + T(286, 108, 'H₂O', 19, '#8FDBFF') + T(286, 132, '+ O₂', 19, '#B5F08A') + D('M220 156V126', 0, '#D9BFFF', 3, ' stroke-dasharray="4 5"');
    s += D('M330 118H362', 0, '#fff', 3.5) + punta(366, 118, 0, '#fff') + T(402, 112, 'sin', 14, '#fff') + T(402, 128, 'peligro', 14, '#fff');
    function zigG(x, y) { return D('M' + x + ' ' + y + 'l7 -6l7 6l7 -6l7 6l7 -6', 0, '#FFC21A', 3.5); }
    return svg(s, 250, 'Peroxisoma: degrada grasas de cadena muy larga y la catalasa convierte el agua oxigenada en agua y oxígeno');
  };
  LAM.nucleo = function (N) {
    var H = 560, s = '<defs><radialGradient id="euO" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#2E3468"/><stop offset="1" stop-color="#100E24"/></radialGradient>' + rad('euH', '#A87BEA', '#5F34B0', '#2A1060') + '</defs>' + euDefs() + R(0, 0, 440, H, 14, 'url(#euO)'), i, a, X = 196, Y = 178, r = 148;
    // retículo unido a la carioteca
    [[168, 0], [190, 1], [212, 2]].forEach(function (q) { var p = pnRuta(30, function (t) { var g = -.62 + t * 1.24; return [X + (q[0] + 3 * Math.sin(g * 11)) * Math.cos(g), Y + (q[0] + 3 * Math.sin(g * 11)) * Math.sin(g)]; }); s += D(pnD(p), 0, '#16205A', 16) + D(pnD(p), 0, '#4C6BD0', 12) + D(pnD(p), 0, '#8FA9FF', 4, ' stroke-opacity=".5"') + p.filter(function (z, i) { return i % 4 === 2; }).map(function (z) { return euRib(z[0] + 8, z[1], .8); }).join(''); });
    s += D('M' + (X + 146) + ' 160Q' + (X + 158) + ' 164 ' + (X + 170) + ' 160', 0, '#7F9BFF', 10);
    // dos membranas
    s += C(X, Y, r + 4, '#16205A') + C(X, Y, r + 2, '#7F9BFF') + C(X, Y, r - 3, '#1A1440') + C(X, Y, r - 9, '#E3CBFF') + C(X, Y, r - 13, '#2A1060') + C(X, Y, r - 14, 'url(#euH)');
    s += '<circle cx="' + X + '" cy="' + Y + '" r="' + (r - 18) + '" fill="none" stroke="#7BE03A" stroke-width="4" stroke-dasharray="3 3"/>';
    for (i = 0; i < 16; i++) { a = i * Math.PI / 8 + .2; s += G('translate(' + (X + (r - 5) * Math.cos(a)).toFixed(1) + ' ' + (Y + (r - 5) * Math.sin(a)).toFixed(1) + ') rotate(' + (a * 180 / Math.PI).toFixed(0) + ')', R(-10, -8, 20, 16, 4, '#2A1060') + R(-10, -10, 20, 5, 2.5, 'url(#lxOr)') + R(-10, 5, 20, 5, 2.5, 'url(#lxOr)')); }
    for (i = 0; i < 26; i++) { a = i * .2417 + .05; if (i % 4 !== 1) s += euRib(X + (r + 10) * Math.cos(a), Y + (r + 10) * Math.sin(a), .62); }
    // heterocromatina en el borde y junto al nucléolo; eucromatina laxa
    [[-2.5, 1.1], [-1.35, .9], [.9, 1], [2.2, 1.15]].forEach(function (q) { var x = X + 104 * Math.cos(q[0]), y = Y + 104 * Math.sin(q[0]), g = q[0] * 180 / Math.PI + 90; s += G('translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + g.toFixed(0) + ') scale(' + q[1] + ')', D('M-32 -8q6 -10 12 0t12 0t12 0t12 0t12 0M-30 2q6 -10 12 0t12 0t12 0t12 0t10 0M-24 12q6 -10 12 0t12 0t12 0t10 0', 0, '#1E0B47', 11) + D('M-32 -8q6 -10 12 0t12 0t12 0t12 0t12 0M-30 2q6 -10 12 0t12 0t12 0t12 0t10 0M-24 12q6 -10 12 0t12 0t12 0t10 0', 0, '#FF9600', 6)); });
    var eu = 'M110 130C130 100 150 150 172 124S206 92 232 116S280 120 292 150M88 176C112 160 130 186 156 178S190 150 214 164M250 176C268 160 290 186 306 176M118 236C140 220 150 262 176 246M236 270C252 250 276 272 280 244M170 92C184 74 214 90 230 78M262 206C280 196 292 216 308 206';
    s += D(eu, 0, '#1E0B47', 6) + D(eu, 0, '#8FDBFF', 3.2);
    s += C(212, 208, 38, '#3F0A2A') + C(212, 208, 36, 'url(#euNu)') + [[200, 200, 9], [222, 214, 8], [216, 194, 6], [202, 220, 6]].map(function (p) { return C(p[0], p[1], p[2], '#5F0F3F', ' fill-opacity=".55"'); }).join('') + E(200, 188, 14, 6, '#fff', ' fill-opacity=".35" transform="rotate(-25 200 188)"');
    // ampliación del poro
    s += D('M50 262L20 372M70 284L420 372', 0, '#fff', 1.5, ' stroke-opacity=".4"') + D(euR(4, 372, 432, 184, 18), '#1C1740', '#FFC21A', 2) + D('M6 470H434V538Q434 554 418 554H22Q6 554 6 538Z', '#3E2478');
    [[8, 172], [268, 164]].forEach(function (q) { var x0 = q[0], n = Math.floor(q[1] / 10), k; for (k = 0; k < n; k++) [[436, 'Az'], [452, 'Az'], [474, 'Mo'], [490, 'Mo']].forEach(function (z) { s += esfera(x0 + 6 + k * 10, z[0], 4.4, z[1]); }); s += D('M' + (x0 + 4) + ' 444H' + (x0 + n * 10) + 'M' + (x0 + 4) + ' 482H' + (x0 + n * 10), 0, '#FFD86B', 6, ' stroke-dasharray="1.500 5" style="stroke-linecap:butt"'); });
    s += D('M8 500H176M268 500H432', 0, '#7BE03A', 5, ' stroke-dasharray="4 4"') + [[186, 463], [254, 463]].map(function (p) { return R(p[0] - 14, p[1] - 34, 28, 68, 12, 'url(#lxOr)', ' stroke="#5A3A00" stroke-width="2"') + E(p[0] - 5, p[1] - 18, 4, 10, '#fff', ' fill-opacity=".5"'); }).join('');
    s += D('M208 524C196 510 216 498 206 484S214 450 206 436S214 412 204 400', 0, '#7A3E00', 7) + D('M208 524C196 510 216 498 206 484S214 450 206 436S214 412 204 400', 0, '#FFB347', 4.5) + punta(203, 397, -100, '#FFB347') + D('M230 402V518', 0, '#0A0D20', 7) + D('M230 402V518', 0, '#8FE04A', 3.5) + punta(230, 522, 90, '#8FE04A') + esfera(230, 420, 7, 'Ve');
    s += T(140, 408, 'sale ARN y', 14, '#FFC06B') + T(140, 424, 'subunidades', 14, '#FFC06B') + T(302, 408, 'entran', 14, '#B5F08A') + T(302, 424, 'proteínas', 14, '#B5F08A') + T(24, 398, 'citosol', 13, '#C9D8FF', 'start') + T(420, 542, 'interior del núcleo', 13, '#E3CBFF', 'end') + T(24, 526, 'lámina nuclear', 13, '#B5F08A', 'start');
    return recorta(svg(s + L(N, 0, 70, 24, 92, 74) + L(N, 1, 82, 344, 62, 236) + L(N, 2, 246, 24, 252, 60) + L(N, 3, 116, 206, 186, 210) + L(N, 4, 190, 154, 186, 112) + L(N, 5, 262, 344, 258, 258) + L(N, 6, 384, 46, 366, 118), H, 'Núcleo en corte con su envoltura, poros, lámina, nucléolo y cromatina, y un poro ampliado'));
  };
  LAM.cromatina = function (N) {
    var F = 86, H = F * 5 + 6, s = euDefs() + R(0, 0, 440, H, 14, '#141030'), i, k, y, p;
    function yy(k) { return 3 + k * F + F / 2; }
    for (k = 0; k < 4; k++) s += D('M' + (300) + ' ' + (yy(k) + 24) + 'L' + (292) + ' ' + (yy(k) + 60) + 'H' + (322) + 'L' + (314) + ' ' + (yy(k) + 24) + 'Z', '#fff', 0, 0, ' fill-opacity=".07"');
    function doble(x, y, l, n, am, w) { var f = function (h) { return D(pnD(pnRuta(n * 14, function (t) { return [x + l * t, y + am * Math.sin(t * n * 2 * Math.PI + h)]; })), 0, h ? '#1CB0F6' : '#FF5FA2', w); }, b = '', q; for (q = 1; q < n * 8; q++) { var t = q / (n * 8), v = am * Math.sin(t * n * 2 * Math.PI); if (Math.abs(v) > 3) b += D('M' + (x + l * t).toFixed(1) + ' ' + (y - v).toFixed(1) + 'V' + (y + v).toFixed(1), 0, q % 2 ? '#FFD34D' : '#8FE3FF', 2.6); } return b + f(0) + f(Math.PI); }
    y = yy(0); s += doble(186, y, 246, 4, 19, 6);
    // nucleosomas
    y = yy(1); function nuc(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', [[-9, -9], [9, -9], [-9, 9], [9, 9]].map(function (q, j) { return esfera(q[0], q[1], 12, ['Or', 'Na', 'Na', 'Or'][j]); }).join('') + D('M-24 14C-20 -2 14 -18 24 -8M-22 22C-10 10 20 -2 25 6', 0, '#0A0D20', 8) + D('M-24 14C-20 -2 14 -18 24 -8M-22 22C-10 10 20 -2 25 6', 0, '#1CB0F6', 5) + D('M-22 12C-16 0 12 -15 22 -9', 0, '#D3F2FF', 1.4)); }
    s += D('M182 ' + (y + 12) + 'C196 ' + (y + 26) + ' 196 ' + (y + 14) + ' 210 ' + (y + 10) + 'S250 ' + (y - 20) + ' 262 ' + (y + 6) + 'S310 ' + (y - 16) + ' 324 ' + (y + 6) + 'S372 ' + (y - 16) + ' 386 ' + (y + 6) + 'S420 ' + (y - 14) + ' 434 ' + (y - 6), 0, '#1CB0F6', 5) + [216, 278, 340, 402].map(function (x) { return nuc(x, y, .92); }).join('');
    // fibra de 30 nm
    y = yy(2); for (i = 0; i < 22; i++) s += D('M' + (190 + i * 11) + ' ' + (y - 22) + 'L' + (200 + i * 11) + ' ' + (y + 22), 0, '#0E4468', 3); for (i = 0; i < 22; i++) for (k = 0; k < 4; k++) s += esfera(190 + i * 11 + k * 3.4, y - 22 + k * 14.5, 8.2, (i + k) % 2 ? 'Or' : 'Na');
    // bucles sobre el armazón
    y = yy(3); s += [0, 1, 2, 3, 4, 5].map(function (j) { var x = 200 + j * 41, d = 'M' + (x - 4) + ' ' + y + 'C' + (x - 26) + ' ' + (y - 48) + ' ' + (x + 30) + ' ' + (y - 48) + ' ' + (x + 8) + ' ' + y + 'C' + (x - 14) + ' ' + (y + 48) + ' ' + (x + 42) + ' ' + (y + 48) + ' ' + (x + 20) + ' ' + y; return D(d, 0, '#0A0D20', 12) + D(d, 0, '#E08A1E', 9) + D(d, 0, '#FFF6C2', 9, ' stroke-dasharray="0 9" stroke-opacity=".5"'); }).join('') + D('M184 ' + y + 'H434', 0, '#0A0D20', 10) + D('M184 ' + y + 'H434', 0, '#7BE03A', 6);
    y = yy(4); s += G('translate(308 ' + y + ') rotate(90)', euCrom(0, 0, 1.7, 36, 62, ['#33156F', '#8A55DD', '#E3CBFF']));
    s += ['2 nm', '10 nm', '30 nm', '300 nm', '1400 nm'].map(function (t, k) { return T(88, yy(k) + 26, t, 15, CO[k % 6]); }).join('');
    return recorta(svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, 88, yy(k) - 6, [190, 196, 190, 188, 206][k], yy(k) - (k === 4 ? 17 : 0)); }).join(''), H, 'Del ADN al cromosoma: doble hélice, nucleosomas, fibra de 30 nm, bucles y cromosoma'));
  };
  LAM.cromosomas = function (N, _h, k) {
    k = k || 0; var c = [['#07466E', '#1CB0F6', '#D3F2FF'], ['#8E1F52', '#FF5FA2', '#FFD6E8'], ['#8A4200', '#FF9600', '#FFE2B0'], ['#33156F', '#8A55DD', '#E3CBFF']][k], a = [32, 20, 8, 0][k], b = [32, 44, 54, 62][k], y0 = 56 + (a - b) / 2 + (k === 2 ? 7 : 0), s = R(0, 0, 140, 112, 0, '#14102A') + euCrom(70, y0, 1.15, a, b, c);
    if (k === 2) s += D('M56 ' + (y0 - 12) + 'V' + (y0 - 24) + 'M84 ' + (y0 - 12) + 'V' + (y0 - 24), 0, c[1], 2.5) + esfera(56, y0 - 27, 6, 'Na') + esfera(84, y0 - 27, 6, 'Na');
    s += D('M112 ' + y0 + 'H90', 0, '#FFE066', 2.6) + punta(89, y0, 180, '#FFE066');
    return recorta(celdaG(s, 112, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  LAM.uniones.rejilla = 5; LAM.osmosis.rejilla = 3; LAM.vesiculas.rejilla = 4; LAM.citoesq.rejilla = 3; LAM.vacuolas.rejilla = 3; LAM.endosimbiosis.rejilla = 3; LAM.cromosomas.rejilla = 4;
  // Historia de la citología: un dibujo detallado por científico, con los instrumentos de su época
  LAM.historiacel = function (N, _h, k) {
    k = k || 0;
    function mt(id, c) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + c.map(function (q, i) { return '<stop offset="' + (i / (c.length - 1)).toFixed(2) + '" stop-color="' + q + '"/>'; }).join('') + '</linearGradient>'; }
    function mh(id, c) { return mt(id, c).replace('x2="0" y2="1"', 'x2="1" y2="0"'); }
    var BR = ['#7A4A10', '#FFEFB0', '#E0A035', '#8A5312', '#C98A2C'], AC = ['#5B6B8A', '#F4F8FF', '#A9B9D6', '#55647F', '#8C9CBC'], CU = ['#5A1C10', '#E07A55', '#A33A22', '#4A140A', '#7A2A18'], MA = ['#3A1C08', '#A8683A', '#7A4520', '#331705', '#5A2E12'];
    var defs = '<defs>' + mt('hcB', BR) + mh('hcBh', BR) + mt('hcA', AC) + mh('hcAh', AC) + mt('hcC', CU) + mh('hcCh', CU) + mt('hcM', MA) + mh('hcMh', MA) + '</defs>', O = '#2A1604', S = ' stroke="#2A1604" stroke-width="1"', SA = ' stroke="#26324A" stroke-width="1"';
    function som(x, y, a) { return E(x, y, a, 2.6, '#000', ' fill-opacity=".45"'); }
    function gr(n, a, b, x, y, c, r) { var i, s = ''; for (i = 0; i < n; i++) { var q = Math.sqrt((i * 7 % n + .5) / n), g = i * 2.4; s += C((x + a * q * Math.cos(g)).toFixed(1), (y + b * q * Math.sin(g)).toFixed(1), (r || .9) * (.7 + (i % 3) * .3), c, ' fill-opacity=".8"'); } return s; }
    function nuc(x, y, r) { return C(x, y, r, 'url(#euN)', ' stroke="#E3CBFF" stroke-width="' + (r * .13).toFixed(1) + '" stroke-dasharray="' + (r * .55).toFixed(1) + ' ' + (r * .2).toFixed(1) + '"') + D('M' + (x - r * .6) + ' ' + (y - r * .1) + 'q' + r * .3 + ' ' + -r * .5 + ' ' + r * .6 + ' 0t' + r * .5 + ' ' + -r * .1, 0, '#E9D3FF', r * .1, ' stroke-opacity=".7"') + C(x + r * .25, y + r * .3, r * .3, 'url(#euNu)') + E(x - r * .35, y - r * .5, r * .25, r * .14, '#fff', ' fill-opacity=".55"'); }
    function ani(x, y, a, b, g, m) { var i, d = '', q, w; for (i = 0; i <= 24; i++) { q = i * Math.PI / 12; w = 1 + .05 * Math.sin(3 * q + x) + .03 * Math.cos(5 * q + y); d += (i ? 'L' : 'M') + (x + a * w * Math.cos(q)).toFixed(1) + ' ' + (y + b * w * Math.sin(q)).toFixed(1); } return D(d + 'Z', 'url(#' + (g || 'euP') + ')', '#8A4A10', 2.4) + D(d + 'Z', 0, '#FFC97A', 1.2) + gr(Math.round(a), a * .8, b * .78, x, y, '#FFF0CF', .7) + (m ? euMito(x + a * .5, y + b * .4, a / 110, 25) + euMito(x - a * .48, y + b * .5, a / 120, -30) : '') + E(x - a * .4, y - b * .62, a * .3, b * .09, '#fff', ' fill-opacity=".3"'); }
    function anc(x, y, a, b, g, m) { return ani(x, y, a, b, g, m) + nuc(x - a * .06, y - b * .05, Math.min(a, b) * .42); }
    function vegc(x, y, w, h) { var k = w / 40; return D(euR(x, y, w, h, 5 * k), '#7DB24A', '#24481A', 1.4) + D(euR(x + 1.6 * k, y + 1.6 * k, w - 3.2 * k, h - 3.2 * k, 4 * k), '#A9D86A', '#5E9134', .8) + D(euR(x + 4 * k, y + 4 * k, w - 8 * k, h - 8 * k, 3.5 * k), '#2F5F36', '#FFB347', 1) + D(euR(x + w * .27, y + h * .28, w * .5, h * .5, 5 * k), 'url(#euA)', '#BDEBFF', 1) + D('M' + (x + w * .34) + ' ' + (y + h * .38) + 'q' + 5 * k + ' ' + -3 * k + ' ' + 12 * k + ' 0', 0, '#fff', 1.2 * k, ' stroke-opacity=".7"') + euClo(x + w * .5, y + h * .86, .15 * k, 0) + euClo(x + w * .86, y + h * .52, .15 * k, 88) + euClo(x + w * .63, y + h * .17, .14 * k, 8) + euClo(x + w * .16, y + h * .72, .13 * k, 75) + nuc(x + w * .24, y + h * .24, 5.4 * k); }
    function fl(x1, y1, x2, y2, c) { var g = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return D('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 0, c || '#fff', 2) + G('translate(' + x2 + ' ' + y2 + ') rotate(' + g.toFixed(0) + ')', D('M-3.5 -4L3.500 0L-3.5 4Z', c || '#fff', c || '#fff', 1)); }
    function rot(x, y, t, c, a) { return T(x, y, t, 7.6, c || '#CFC6EA', a); }
    function anillo(x, w, h) { return R(x, -h / 2, w, h, 1.2, 'url(#hcB)', S); }
    // X condensada (cromosoma) y hebras
    function crX(x, y, g, c, k) { return G('translate(' + x + ' ' + y + ') rotate(' + g + ') scale(' + (k || 1) + ')', D('M-2.6 -6Q.6 0 -2.6 6M2.6 -6Q-.6 0 2.6 6', 0, '#0A0D20', 4.4) + D('M-2.6 -6Q.6 0 -2.6 6M2.6 -6Q-.6 0 2.6 6', 0, c, 2.8) + C(0, 0, 1.1, '#fff')); }
    var F = [
      // Janssen: tres tubos de latón que se deslizan, sin pie; una lente en cada extremo
      function () { return som(2, 40, 44) + G('translate(2 1) rotate(-24)', R(-57, -9, 40, 18, 1.5, 'url(#hcB)', S) + R(17, -9, 40, 18, 1.5, 'url(#hcB)', S) + R(-28, -12.5, 56, 25, 2, 'url(#hcC)', S) + [-20, -12, -4, 4, 12, 20].map(function (x) { return D('M' + x + ' -8.5l4 8.500l-4 8.500l-4 -8.500Z', 0, '#FFD98A', .8, ' stroke-opacity=".75"'); }).join('') + anillo(-31, 6, 28) + anillo(25, 6, 28) + anillo(-46, 2.4, 19) + anillo(-39, 2.4, 19) + anillo(43, 2.4, 19) + anillo(36, 2.4, 19) + anillo(-62, 6, 22) + anillo(56, 6, 22) + E(-62, 0, 3.4, 9, '#1B4A6B', S) + E(-62, 0, 2.2, 6.5, 'url(#euA)') + E(62, 0, 3.6, 9, '#1B4A6B', S) + E(62, 0, 2.4, 6.5, 'url(#euA)') + E(61.5, -2.5, .9, 2, '#fff') + D('M-54 -5.500H-34M20 -5.500H34M46 -5.500H53M-24 -8.500H22', 0, '#fff', 1.6, ' stroke-opacity=".6"')) + rot(-50, 6, 'ocular', '#FFE9B0') + rot(52, 14, 'objetivo', '#FFE9B0') + rot(4, -28, 'tubos que se deslizan', '#CFC6EA'); },
      // Hooke: microscopio de cuero y latón sobre un pie, con lámpara de aceite; corcho en la lupa
      function () { var i, j, h = ''; for (j = 0; j < 7; j++) for (i = 0; i < 6; i++) { var x = 5 + i * 11 + (j % 2) * 5.5, y = -31 + j * 9.4; h += D(euR(x, y, 9.4, 7.8, 2.4), '#2B1606', '#F0C68C', 1.7) + D('M' + (x + 1.6) + ' ' + (y + 2) + 'h5', 0, '#7A4A1C', 1); }
        var m = som(-40, 40, 28) + D('M-62 39C-62 33 -56 32 -50 32H-28C-22 32 -17 33 -17 39Z', 'url(#hcM)', O, 1) + D('M-60 36H-19', 0, '#D59A5E', 1) + R(-24, -30, 4.4, 63, 2, 'url(#hcBh)', S) + esfera(-21.8, -33, 3.6, 'Or') + R(-26, -6, 8.4, 7, 1.5, 'url(#hcBh)', S) + D('M-24 -2.500H-37', 0, O, 4.6) + D('M-24 -2.500H-37', 0, '#E0A035', 2.8) + D('M-39 30V21', 0, '#C9D3EE', 1.4) + E(-39, 21, 5.500, 1.8, 'url(#hcBh)', S) + R(-42, 17.6, 6, 3, .8, '#C98A4E', S);
        m += G('translate(-39 -4) rotate(9)', D('M-3 11L-1.600 20H1.600L3 11Z', 'url(#hcBh)', O, 1) + R(-6.500, 5, 13, 7, 1.2, 'url(#hcBh)', S) + R(-8, -22, 16, 28, 1.5, 'url(#hcCh)', S) + [-17, -8, 1].map(function (y) { return R(-8.6, y, 17.2, 2, .6, 'url(#hcBh)', ' stroke="#2A1604" stroke-width=".6"'); }).join('') + D('M-4 -20V4', 0, '#FFC9A8', 1.3, ' stroke-opacity=".7"') + R(-6.500, -29, 13, 8, 1.2, 'url(#hcBh)', S) + D('M-6 -29C-6 -34 -3.500 -34 -3.500 -37H3.500C3.500 -34 6 -34 6 -29Z', 'url(#hcMh)', O, 1));
        m += D('M-68 32C-68 27 -57 27 -57 32Z', 'url(#hcBh)', O, 1) + R(-63.4, 14, 1.8, 14, .5, 'url(#hcBh)') + D('M-67 14H-58L-60 9H-65Z', 'url(#hcBh)', O, .8) + D('M-62.5 9C-66 5 -63 1 -62.500 -3C-62 1 -59 5 -62.500 9Z', '#FFB52E', '#FF7A1A', .8) + C(-62.5, 5, 9, '#FFD98A', ' fill-opacity=".16"') + C(-53, 13, 4.4, '#8FDBFF', ' fill-opacity=".55" stroke="#DDF4FF" stroke-width=".8"') + D('M-58 8L-42 17L-57 15Z', '#FFE066', 0, 0, ' fill-opacity=".4"');
        return m + lupa(37, 0, 33, h, 'hcL1', '#B97F45') + D('M57 27L65 36', 0, '#0A0D20', 7) + D('M57 27L65 36', 0, '#C98A3A', 4.4); },
      // Leeuwenhoek: placa de latón con una sola lente diminuta y una aguja con tornillo
      function () { var p = som(-38, 41, 17) + D('M-50 -33C-50 -37 -26 -37 -26 -33V12C-26 17 -32 18 -32 22H-44C-44 18 -50 17 -50 12Z', 'url(#hcBh)', O, 1.3) + D('M-47 -31C-47 -34 -29 -34 -29 -31V11C-29 14 -34 15 -35 19H-41C-42 15 -47 14 -47 11Z', 0, '#7A4A10', .8) + [[-45, -29], [-31, -29], [-45, 8], [-31, 8], [-45, -10], [-31, -10]].map(function (q) { return C(q[0], q[1], 1.5, '#7A4A10') + C(q[0] - .4, q[1] - .4, .8, '#FFEFB0'); }).join('') + C(-38, -21, 5.500, '#7A4A10') + C(-38, -21, 4, 'url(#euA)', ' stroke="#fff" stroke-width=".8"') + C(-39.3, -22.4, 1.2, '#fff') + R(-43, 0, 10, 6, 1, 'url(#hcA)', SA) + D('M-38 0V-15', 0, '#26324A', 2.6) + D('M-38 0V-15', 0, '#DCE6F8', 1.4) + C(-38, -15.6, 1.7, '#FF5FA2') + R(-39.4, 6, 2.8, 30, 1, 'url(#hcAh)', SA) + [9, 12, 15, 18, 21, 24, 27, 30].map(function (y) { return D('M-39.600 ' + (y + 1.2) + 'L-36.400 ' + y, 0, '#33425F', .9); }).join('') + E(-38, 37, 7, 2.8, 'url(#hcA)', SA) + D('M-33 3H-24', 0, '#26324A', 3) + D('M-33 3H-24', 0, '#DCE6F8', 1.6) + E(-22.5, 3, 2, 4.5, 'url(#hcAh)', SA);
        p += D('M-60 -21H-45', 0, '#FFE9B0', .9, ' stroke-dasharray="2 2"') + rot(-60, -24, 'lente', '#FFE9B0');
        var i, v = ''; for (i = 0; i < 6; i++) v += D('M' + (8 + i * 9) + ' 21l5 -8l4 8', 0, '#7BE03A', 2); v = D('M2 14H72M2 22H72', 0, '#4E8F2C', 1.4) + v;
        v += G('translate(24 -12) rotate(-18)', vpBac(0, 0, 21, 9, 'Az') + D('M11 0q5 -5 9 0t8 -1', 0, '#8FDBFF', 1.3)) + G('translate(50 -2) rotate(14)', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var q = i * Math.PI / 6; return D('M' + (12 * Math.cos(q)).toFixed(1) + ' ' + (6.4 * Math.sin(q)).toFixed(1) + 'L' + (15.4 * Math.cos(q)).toFixed(1) + ' ' + (9.6 * Math.sin(q)).toFixed(1), 0, '#D6F7A8', 1); }).join('') + E(0, 0, 12.5, 6.8, 'url(#lxVb)', ' stroke="#1D3D10" stroke-width="1"') + gr(8, 9, 4.4, 0, 0, '#E9FFC4', .7) + C(-2, 0, 2.8, 'url(#euN)') + C(6, 0, 1.6, '#8FDBFF')) + [[52, -21, 20], [17, 4, 150], [36, -24, -40]].map(function (q) { return G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', D('M3 0q4 -4 7 0t7 0', 0, '#FFC06B', 1.2) + E(0, 0, 3.6, 2.4, 'url(#lxNa)')); }).join('') + [[30, 8], [60, 12], [18, -20]].map(function (q) { return C(q[0], q[1], 1.6, 'none', ' stroke="#BDEBFF" stroke-width=".7"'); }).join('');
        return p + lupa(36, 0, 33, v, 'hcL2', '#123A5C'); },
      // Dutrochet: tejido vegetal y tejido animal
      function () { return vegc(-70, -35, 34, 34) + vegc(-36, -35, 34, 34) + vegc(-70, -1, 34, 34) + vegc(-36, -1, 34, 34) + anc(22, -20, 18, 14, 'euP', 1) + anc(54, -18, 16, 15, 'euQ', 1) + anc(20, 13, 16, 15, 'euQ', 1) + anc(52, 15, 18, 15, 'euP', 1) + rot(-36, 42, 'tejido vegetal', '#C9F28A') + rot(37, 42, 'tejido animal', '#FFC97A'); },
      // Brown: orquídea y el núcleo de una de sus células
      function () { function pe(g, a, b, c, d) { return G('rotate(' + g + ')', D('M0 0C' + -a + ' ' + -b * .35 + ' ' + -a * .8 + ' ' + -b * .9 + ' 0 ' + -b + 'C' + a * .8 + ' ' + -b * .9 + ' ' + a + ' ' + -b * .35 + ' 0 0Z', c, d, 1) + [-.35, 0, .35].map(function (q) { return D('M0 -3Q' + a * q + ' ' + -b * .5 + ' ' + a * q * .8 + ' ' + -b * .82, 0, d, .7, ' stroke-opacity=".7"'); }).join('')); }
        var o = D('M-44 6C-46 20 -40 30 -47 40', 0, '#1F4A14', 4) + D('M-44 6C-46 20 -40 30 -47 40', 0, '#6DB33F', 2.4) + hoja(-46, 38, 24, 9, -30, 'lxVe', 'lxPc') + G('translate(-44 -8)', pe(0, 8, 24, 'url(#lxRo)', '#8A1B52') + pe(125, 8, 23, 'url(#lxRo)', '#8A1B52') + pe(-125, 8, 23, 'url(#lxRo)', '#8A1B52') + pe(68, 14, 26, 'url(#lxMo)', '#4B1C8A') + pe(-68, 14, 26, 'url(#lxMo)', '#4B1C8A') + D('M-5 0C-11 6 -9 17 0 19C9 17 11 6 5 0Z', '#FFE9F5', '#C2185B', 1.2) + D('M-3 6C-3 12 -1 15 0 16C1 15 3 12 3 6', '#FFD447', '#E08A00', .8) + [[-5, 9], [5, 9], [-4, 13], [4, 13]].map(function (q) { return C(q[0], q[1], .9, '#C2185B'); }).join('') + E(0, 0, 4, 3.4, '#fff', ' stroke="#C2185B" stroke-width=".8"'));
        return o + D('M-17 -10L8 -28M-17 -4L8 30', 0, '#8B84B3', .8, ' stroke-dasharray="2.500 2.500"') + D(euR(4, -34, 64, 68, 8), '#7DB24A', '#24481A', 1.5) + D(euR(7.5, -30.5, 57, 61, 6), '#CFE8A0', '#5E9134', 1) + D(euR(11, -27, 50, 54, 5), '#F3D9A8', '#D98A2E', 1.2) + gr(30, 23, 25, 36, 0, '#C98A4E', 1) + nuc(38, 2, 16) + fl(58, -26, 50.5, -13.5, '#D11B4B') + T(30, -18, 'núcleo', 9, '#5B1FA8'); },
      // Schleiden: hoja y su célula ampliada
      function () { return som(-38, 38, 22) + hoja(-66, 32, 70, 27, -52, 'lxVe', 'lxPc') + C(-34, -10, 6, 'none', ' stroke="#fff" stroke-width="1.6"') + D('M-31 -15.500L4 -35M-31 -5L4 35', 0, '#CFC6EA', .9, ' stroke-dasharray="2.500 2.500"') + vegc(3, -36, 66, 72); },
      // Schwann: renacuajo (allí estudió) y tejido animal
      function () { return D('M-42 0C-34 -9 -26 5 -14 -6C-20 6 -28 12 -42 6Z', '#6B7F3A', '#2A3414', 1) + D('M-44 2C-36 -1 -28 2 -18 -3', 0, '#2A3414', .9) + E(-54, 1, 14, 11, 'url(#lxVb)', ' stroke="#2A3414" stroke-width="1.2"') + gr(12, 11, 8, -54, 1, '#3E5A1C', .9) + C(-60, -3, 2.8, '#fff') + C(-60.4, -3, 1.6, '#0A0D20') + D('M-66 4q3 2 6 0', 0, '#2A3414', 1.1) + C(-32, 1, 4.5, 'none', ' stroke="#fff" stroke-width="1.3"') + D('M-30 -4L20 -34M-30 5L20 34', 0, '#CFC6EA', .9, ' stroke-dasharray="2.500 2.500"') + rot(-50, 24, 'renacuajo', '#D6F7A8') + lupa(34, 0, 35, [[18, -20, 14, 12, 'P'], [44, -22, 15, 12, 'Q'], [5, 2, 12, 12, 'Q'], [31, 2, 13, 12, 'P'], [57, 0, 13, 12, 'Q'], [18, 23, 14, 11, 'P'], [44, 24, 14, 12, 'P']].map(function (q) { return anc(q[0], q[1], q[2], q[3], 'eu' + q[4], 1); }).join(''), 'hcL3', '#5A2433'); },
      // Purkinje: célula cortada, con su contenido vivo
      function () { return som(0, 38, 40) + ani(0, 0, 54, 34, 'euP') + gr(90, 47, 28, 0, 0, '#FFF0CF', .9) + euMito(-30, 14, .2, 24) + euMito(28, 16, .2, -18) + euMito(26, -17, .18, 14) + euMito(-24, -18, .17, -24) + [[-40, 0, 3], [40, 1, 3.4], [8, 25, 3], [-8, -27, 2.4]].map(function (q) { return C(q[0], q[1], q[2], 'url(#euA)', ' stroke="#BDEBFF" stroke-width=".7"'); }).join('') + nuc(0, 0, 13) + D('M17 -10C24 -14 26 -6 33 -6M-17 8C-24 12 -28 4 -35 6M-14 -12C-20 -16 -26 -8 -34 -9', 0, '#7A3E10', 1, ' stroke-opacity=".6"') + R(-32, -38.5, 64, 12, 6, '#1D1834', ' stroke="#FFC97A" stroke-width="1"') + T(0, -29.5, 'protoplasma', 9, '#FFE9B0') + D('M0 -26V-19', 0, '#FFC97A', 1.4); },
      // Virchow: una célula da dos, y esas dos vienen de ella
      function () { return anc(-52, 0, 17, 15, 'euP', 1) + fl(-32, 0, -26, 0) + D('M-12 -13C-24 -13 -24 13 -12 13C-5 13 -4 6 0 6C4 6 5 13 12 13C24 13 24 -13 12 -13C5 -13 4 -6 0 -6C-4 -6 -5 -13 -12 -13Z', 'url(#euP)', '#8A4A10', 2.4) + D('M-12 -13C-24 -13 -24 13 -12 13C-5 13 -4 6 0 6C4 6 5 13 12 13C24 13 24 -13 12 -13C5 -13 4 -6 0 -6C-4 -6 -5 -13 -12 -13Z', 0, '#FFC97A', 1.2) + nuc(-11, 0, 5.500) + nuc(11, 0, 5.500) + D('M-5 0H5', 0, '#7BE03A', .9) + fl(21, -6, 28, -11) + fl(21, 6, 28, 11) + anc(50, -18, 17, 14, 'euP', 1) + anc(50, 18, 17, 14, 'euP', 1) + rot(-52, 30, 'madre', '#FFE9B0') + rot(0, 30, 'se divide', '#FFE9B0') + rot(50, 42, 'hijas', '#FFE9B0'); },
      // Schultze: protoplasma con núcleo, en animales y en plantas
      function () { return anc(-37, -4, 31, 27, 'euP', 1) + euGolgi(-22, -20, .15, 3) + vegc(4, -34, 60, 60) + rot(-37, 38, 'animal', '#FFC97A') + rot(34, 38, 'vegetal', '#C9F28A') + D('M-4 -4h5M-1.500 -6.500v5', 0, '#fff', 0); },
      // Miescher: vendas usadas, tubo con la nucleína y ADN
      function () { return som(-46, 36, 22) + D('M-66 -2V26C-66 33 -32 33 -32 26V-2Z', '#EFE6D2', '#8A7A58', 1.2) + E(-49, -2, 17, 6.500, '#FFF9EA', ' stroke="#8A7A58" stroke-width="1.2"') + E(-49, -2, 11.500, 4.2, 'none', ' stroke="#B8A98A" stroke-width="1"') + E(-49, -2, 6, 2.2, 'none', ' stroke="#B8A98A" stroke-width="1"') + D('M-66 6C-60 12 -38 12 -32 6M-66 14C-60 20 -38 20 -32 14M-66 22C-60 28 -38 28 -32 22', 0, '#CFC2A2', 1) + D('M-32 24C-26 28 -22 34 -14 33V24C-22 25 -26 20 -32 16Z', '#EFE6D2', '#8A7A58', 1.2) + E(-52, 15, 7, 5, '#E3C64A', ' fill-opacity=".75"') + E(-49, 17, 3.4, 2.4, '#B5562E', ' fill-opacity=".55"') + rot(-48, -14, 'venda', '#EFE6D2');
        },
      function () { function cc(x, y, a, b, h, t) { return ani(x, y, a, b, 'euP') + h + rot(x, 34, t, '#FFE9B0'); } var hs = function (x, w) { return [-12, -6, 0, 6, 12].map(function (y) { return D('M' + (x - w) + ' 0Q' + x + ' ' + y * 1.7 + ' ' + (x + w) + ' 0', 0, '#7BE03A', .8); }).join('') + esfera(x - w, 0, 2, 'Or') + esfera(x + w, 0, 2, 'Or'); };
        return cc(-51, 0, 18, 21, C(-51, 0, 12.500, '#5B32B8', ' fill-opacity=".45" stroke="#E3CBFF" stroke-width="1.2" stroke-dasharray="3 3"') + crX(-56, -4, 30, '#1CB0F6', .8) + crX(-46, -4, -40, '#FF5FA2', .8) + crX(-51, 6, 80, '#C6E000', .8), 'profase') + cc(-5, 0, 20, 21, hs(-5, 16) + crX(-5, -9, 0, '#1CB0F6', .75) + crX(-5, 0, 0, '#FF5FA2', .75) + crX(-5, 9, 0, '#C6E000', .75), 'metafase') + cc(46, 0, 24, 21, hs(46, 20) + [[-8, '#1CB0F6'], [0, '#FF5FA2'], [8, '#C6E000']].map(function (q) { return D('M39 ' + (q[0] - 3) + 'L34.500 ' + q[0] + 'L39 ' + (q[0] + 3) + 'M53 ' + (q[0] - 3) + 'L57.500 ' + q[0] + 'L53 ' + (q[0] + 3), 0, '#0A0D20', 4) + D('M39 ' + (q[0] - 3) + 'L34.500 ' + q[0] + 'L39 ' + (q[0] + 3) + 'M53 ' + (q[0] - 3) + 'L57.500 ' + q[0] + 'L53 ' + (q[0] + 3), 0, q[1], 2.4); }).join(''), 'anafase') + fl(-31, -28, -26, -28) + fl(17, -28, 22, -28); },
      // Altmann: una mitocondria entera y otra cortada
      function () { return G('translate(-42 -16) rotate(-22)', E(2, 5, 25, 12, '#000', ' fill-opacity=".35"') + E(0, 0, 25, 13, 'url(#euM)', ' stroke="#5A1C03" stroke-width="1.5"') + E(-8, -5, 10, 3, '#fff', ' fill-opacity=".45"') + D('M-18 5C-8 10 8 10 18 5', 0, '#7A2A08', 1)) + G('translate(16 4) rotate(-10)', E(3, 8, 48, 27, '#000', ' fill-opacity=".35"') + E(0, 0, 49, 28, 'url(#euM)', ' stroke="#5A1C03" stroke-width="2"') + E(0, 1, 44, 23, '#FFD0A0', ' stroke="#8A3A10" stroke-width="1"') + E(0, 1, 41.500, 20.500, 'url(#euMi)') + [-32, -20, -8, 4, 16, 28].map(function (x, i) { var u = i % 2, h = 20 * Math.sqrt(1 - x * x / 1720), y0 = u ? 1 + h : 1 - h, y1 = u ? 1 - h + 9 : 1 + h - 9; return D('M' + x + ' ' + y0.toFixed(1) + 'V' + y1.toFixed(1), 0, '#8A3A10', 7.4) + D('M' + x + ' ' + (y0 + (u ? 2 : -2)).toFixed(1) + 'V' + y1.toFixed(1), 0, '#FFB07A', 5.4) + D('M' + x + ' ' + (y0 + (u ? 2 : -2)).toFixed(1) + 'V' + y1.toFixed(1), 0, '#C4501A', 2.2); }).join('') + [[-26, 8], [-14, -6], [-2, 10], [10, -6], [22, 8]].map(function (q) { return C(q[0], q[1], 1.1, '#8FDBFF'); }).join('') + E(34, 5, 3.4, 2.2, 'none', ' stroke="#8FDBFF" stroke-width="1.1"') + E(-20, -22, 14, 2, '#fff', ' fill-opacity=".45"')); },
      // Golgi: neurona teñida con plata y su aparato
      function () { var n = R(-72, -38, 52, 76, 6, '#E8C878', ' stroke="#8A6A20" stroke-width="1.2"') + D('M-46 6C-47 16 -44 26 -46 38M-46 -6C-50 -16 -60 -18 -64 -30M-55 -17C-58 -20 -56 -28 -54 -33M-46 -6C-44 -16 -34 -18 -29 -30M-37 -18C-36 -23 -40 -28 -42 -33M-52 2C-58 4 -62 0 -68 4M-40 2C-34 4 -30 0 -24 4', 0, '#1A1008', 2) + D('M-64 -30l-4 -3M-54 -33l-3 -3M-42 -33l2 -3M-29 -30l5 -2M-61 -20l-6 1M-32 -22l7 2', 0, '#1A1008', 1.1) + D('M-54 2C-54 -8 -38 -8 -38 2C-38 9 -54 9 -54 2Z', '#1A1008') + D('M-51 1q3 -5 5 0t5 -1M-50 4q4 3 8 -1', 0, '#FFB52E', 1.1) + C(-46, 1, 7, 'none', ' stroke="#D11B4B" stroke-width="1.3"');
        return n + D('M-40 -4L-6 -34M-40 6L-6 36', 0, '#CFC6EA', .9, ' stroke-dasharray="2.500 2.500"') + G('translate(32 0)', [0, 1, 2, 3, 4].map(function (i) { var y = -20 + i * 9, w = [24, 29, 31, 28, 22][i]; return D('M' + -w + ' ' + y + 'Q0 ' + (y + 13) + ' ' + w + ' ' + y, 0, '#6B1040', 8) + D('M' + -w + ' ' + y + 'Q0 ' + (y + 13) + ' ' + w + ' ' + y, 0, ['#FFC2DD', '#FF9CC8', '#FF7AB4', '#E85A9C', '#C93F85'][i], 6) + D('M' + (-w + 4) + ' ' + (y - .2) + 'Q0 ' + (y + 11) + ' ' + (w - 4) + ' ' + (y - .2), 0, '#fff', 1.1, ' stroke-opacity=".6"') + esfera(-w, y, 4.6, 'Ro') + esfera(w, y, 4.6, 'Ro'); }).join('') + [[-16, -31, 3.4], [2, -28, 3], [17, -32, 3.4], [-12, 35, 3.6], [6, 33, 3], [22, 34, 3.6], [36, -26, 2.8]].map(function (q) { return esfera(q[0], q[1], q[2], 'Ro') + C(q[0], q[1], q[2] * .4, '#FFE066'); }).join('')); },
      // Ruska: columna del microscopio electrónico
      function () { var col = som(-28, 41, 30) + R(-54, 33, 52, 7, 2, 'url(#hcA)', SA) + D('M-46 33L-42 20H-14L-10 33Z', 'url(#hcAh)', '#26324A', 1.2) + E(-28, 26, 8, 3.6, '#0D3B22', ' stroke="#26324A" stroke-width="1.2"') + E(-28, 26, 5.500, 2.2, '#7BFF9A') + R(-34, -40, 12, 5, 1, 'url(#hcMh)', S) + [-35, -31.500, -28].map(function (y) { return E(-28, y, 8, 2, '#F2F6FF', SA); }).join('') + [[-26, 8, 9], [-17, 13, 9], [-8, 9, 7], [-1, 13, 9], [8, 9, 5], [13, 12, 7]].map(function (q, i) { return R(-28 - q[1], q[0], q[1] * 2, q[2], 1.6, i === 1 || i === 3 ? 'url(#hcBh)' : 'url(#hcAh)', SA); }).join('') + [-15, -13, -11, 1, 3, 5].map(function (y) { return D('M-41 ' + y + 'H-15', 0, '#7A3A08', .7); }).join('') + C(-28, -4.500, 1.8, '#0A0D20', ' stroke="#DCE6F8" stroke-width=".8"') + D('M-41 -12H-52V22M-15 4H-4V33', 0, '#0A0D20', 2.4) + D('M-41 -12H-52V22', 0, '#E03C3C', 1.4) + D('M-15 4H-4V33', 0, '#1CB0F6', 1.4) + C(-52, 24, 2.6, '#E03C3C');
        function cu(x, y) { return R(x - 15, y, 9, 9, 1.2, '#C46A2A', ' stroke="#4A1E04" stroke-width=".9"') + R(x + 6, y, 9, 9, 1.2, '#C46A2A', ' stroke="#4A1E04" stroke-width=".9"') + D('M' + (x - 13) + ' ' + (y + 3) + 'h5M' + (x - 13) + ' ' + (y + 6) + 'h5M' + (x + 8) + ' ' + (y + 3) + 'h5M' + (x + 8) + ' ' + (y + 6) + 'h5', 0, '#FFC79A', .9); }
        return col + D('M30 -30L24 -14L30 -2L24 14L32 30L38 30L44 14L38 -2L44 -14L34 -30Z', '#FFE066', 0, 0, ' fill-opacity=".28"') + D('M32 -30L24 -14L33 -2L25 14L32 30M32 -30L42 -14L33 -2L43 14L36 30', 0, '#FFE066', 1.2) + D('M27 -36L33 -30L39 -36', 0, '#F2F6FF', 2) + cu(33.5, -19) + cu(33.5, 9) + R(26, -3.2, 15, 1.8, .6, '#FF5FA2') + E(34, 32, 11, 2.6, '#7BFF9A', ' stroke="#DCE6F8" stroke-width="1"') + rot(47, -33, 'e⁻', '#FFE066', 'start') + rot(51, -12, 'bobina', '#FFC79A', 'start').replace('7.6', '6') + rot(51, 1, 'muestra', '#FF9CC8', 'start').replace('7.6', '6') + rot(48, 34, 'pantalla', '#B9FFC8', 'start').replace('7.6', '6'); },
      // Watson y Crick: Fotografía 51 y la doble hélice
      function () { var i, s = R(-71, -27, 54, 54, 4, '#D9D5CC', ' stroke="#fff" stroke-width="1.6"') + C(-44, 0, 23, '#8E8A82') + C(-44, 0, 19, '#A8A49B') + C(-44, 0, 4.500, '#F2EFE8'); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { for (i = 1; i < 5; i++) s += G('translate(' + (-44 + q[0] * i * 3) + ' ' + (q[1] * i * 4) + ') rotate(' + q[0] * q[1] * -28 + ')', E(0, 0, 3.2 - i * .25, 1.3, '#1A1712')); }); s += [-1, 1].map(function (q) { return D('M-55 ' + q * 17 + 'Q-44 ' + q * 24 + ' -33 ' + q * 17, 0, '#1A1712', 3.4); }).join('') + rot(-44, 37, 'Fotografía 51', '#E9E4FF');
        var A = [], B = [], h = ''; for (i = 0; i <= 44; i++) { var y = -37 + i * 74 / 44, q = i * Math.PI / 11; A.push([28 + 17 * Math.sin(q), y, Math.cos(q)]); B.push([28 - 17 * Math.sin(q), y, -Math.cos(q)]); }
        for (i = 1; i < 44; i += 2) if (Math.abs(A[i][0] - B[i][0]) > 8) { var m = 28, c = (i % 4 === 1) ? ['#7BE03A', '#FF9600'] : ['#B98CFF', '#FFE066']; h += D('M' + A[i][0].toFixed(1) + ' ' + A[i][1].toFixed(1) + 'H' + m, 0, c[0], 2.2) + D('M' + m + ' ' + A[i][1].toFixed(1) + 'H' + B[i][0].toFixed(1), 0, c[1], 2.2); }
        function tr(P, c, d) { var o = '', j; for (j = 0; j < 44; j++) if ((P[j][2] > 0) === d) o += D('M' + P[j][0].toFixed(1) + ' ' + P[j][1].toFixed(1) + 'L' + P[j + 1][0].toFixed(1) + ' ' + P[j + 1][1].toFixed(1), 0, '#0A0D20', 6); for (j = 0; j < 44; j++) if ((P[j][2] > 0) === d) o += D('M' + P[j][0].toFixed(1) + ' ' + P[j][1].toFixed(1) + 'L' + P[j + 1][0].toFixed(1) + ' ' + P[j + 1][1].toFixed(1), 0, c, 4); return o; }
        return s + tr(A, '#C23A78', false) + tr(B, '#0F78B0', false) + h + tr(A, '#FF5FA2', true) + tr(B, '#1CB0F6', true) + [['A', 'T', '#7BE03A', '#FF9600'], ['G', 'C', '#B98CFF', '#FFE066']].map(function (q, i) { return T(55, -6 + i * 14, q[0], 9, q[2], 'start') + T(62, -6 + i * 14, '–' + q[1], 9, q[3], 'start'); }).join(''); },
      // Palade: ribosoma leyendo el ARNm y ribosomas sobre el retículo
      function () { return D('M-72 26C-50 20 -30 30 -8 25S44 20 72 27V36C44 30 14 38 -8 34S-50 30 -72 36Z', '#2A5BB8', '#8FB8FF', 1.4) + [[-60, 20], [-46, 20], [-31, 22], [44, 19], [58, 20]].map(function (q) { return euRib(q[0], q[1], .95); }).join('') + som(0, 24, 30) + D('M-70 6H70', 0, '#4A2400', 4) + D('M-70 6H70', 0, '#FFB347', 2.4) + [-66, -60, -54, -48, -42, -36, 38, 44, 50, 56, 62, 68].map(function (x, i) { return D('M' + x + ' 6V1', 0, ['#7BE03A', '#FF5FA2', '#1CB0F6', '#FFE066'][i % 4], 2); }).join('') + D('M-26 8C-28 20 -14 23 0 23C14 23 28 20 26 8C14 5 -14 5 -26 8Z', 'url(#lxRo)', '#6B1040', 1.4) + gr(16, 19, 6, 0, 14, '#FFD6EA', 1) + D('M-31 4C-36 -14 -24 -27 -11 -26C-5 -34 12 -33 17 -25C31 -24 36 -10 31 4C18 8 -18 8 -31 4Z', 'url(#lxMo)', '#33156F', 1.4) + gr(30, 24, 13, 0, -9, '#E3CBFF', 1.1) + D('M-22 -12q5 -8 12 -3t12 -3t12 2M-18 -2q7 -5 13 0t14 -1', 0, '#E9D3FF', 1.1, ' stroke-opacity=".6"') + D('M-3 3V-24', 0, '#1E0B47', 4.4, ' stroke-opacity=".6"') + perlas([[-3, -3], [-3, -10], [-3, -17], [-2, -24], [1, -31], [8, -36], [16, -37], [24, -35], [31, -31], [38, -28], [45, -30], [51, -35]], 3.7) + rot(-52, -3, 'ARNm', '#FFC97A') + rot(57, -16, 'proteína', '#E9E4FF'); },
      // De Duve: tubo de centrífuga y un lisosoma digiriendo
      function () { var t = som(-54, 40, 11) + D('M-63 -30V26C-63 40 -45 40 -45 26V-30Z', '#CFE8FF', '#DDF4FF', 1.4, ' fill-opacity=".18"') + D('M-61.500 -14H-46.500V0H-61.500Z', '#FFE9B0', 0, 0, ' fill-opacity=".55"') + R(-61.5, 0, 15, 9, 0, '#FF9CC8') + R(-61.5, 9, 15, 9, 0, '#D9534A') + D('M-61.500 18H-46.500V26C-46.500 37 -61.500 37 -61.500 26Z', '#8A4AD0') + R(-65, -34, 22, 5, 2, 'url(#hcAh)', SA) + D('M-59.500 -26V26', 0, '#fff', 1.5, ' stroke-opacity=".6"') + gr(14, 6, 3, -54, 13.500, '#FFD6D0', .9) + rot(-54, -38, 'centrífuga', '#CFC6EA');
        return t + D('M-44 13.500L-24 -10M-44 13.500L-24 24', 0, '#FF9C94', .9, ' stroke-dasharray="2.500 2.500"') + som(10, 38, 28) + C(8, 2, 34, '#4A0510') + C(8, 2, 33, 'none', ' stroke="#FF9C94" stroke-width="1.4"') + C(8, 2, 30.500, 'url(#lxHg)', ' stroke="#FF9C94" stroke-width="1" stroke-dasharray="2 1.500"') + C(8, 2, 22, '#3D1003', ' fill-opacity=".55"') + G('translate(4 -3) rotate(-22)', euMito(0, 0, .3, 0)) + G('translate(14 13) rotate(20)', vpBac(0, 0, 15, 7, 'Ve')) + [[-14, 4, 0], [2, -19, 80], [23, -7, 150], [-6, 17, -50], [25, 9, 200], [3, 24, -80]].map(function (q) { return G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', D('M0 0L4.300 -2.600A5 5 0 1 0 4.300 2.600Z', '#FFE066', '#7A4A00', .8)); }).join('') + [[52, -20, 8], [60, 2, 6], [51, 21, 7.500]].map(function (q) { return C(q[0], q[1], q[2], 'url(#lxHg)', ' stroke="#FF9C94" stroke-width="1"') + gr(5, q[2] * .5, q[2] * .5, q[0], q[1], '#FFE066', 1); }).join('') + rot(57, 38, 'enzimas', '#FFE066'); },
      // Margulis: una célula encierra una bacteria y esta queda como mitocondria
      function () { return som(-28, 38, 34) + D('M-68 2C-68 -22 -50 -35 -28 -35C-10 -35 -2 -28 1 -18C-7 -14 -14 -9 -14 0C-14 9 -7 13 1 17C-3 29 -12 36 -30 36C-54 36 -68 24 -68 2Z', 'url(#euP)', '#8A4A10', 2.6) + D('M-68 2C-68 -22 -50 -35 -28 -35C-10 -35 -2 -28 1 -18C-7 -14 -14 -9 -14 0C-14 9 -7 13 1 17C-3 29 -12 36 -30 36C-54 36 -68 24 -68 2Z', 0, '#FFC97A', 1.3) + gr(40, 24, 28, -40, 1, '#FFF0CF', .8) + nuc(-44, -8, 13) + D('M-28 -22q6 -3 10 1M-27 -17q6 -3 9 0', 0, '#5B8DEF', 1.8) + D('M8 1C12 1 -2 1 -6 1', 0, '#fff', 0) + G('translate(6 0) rotate(-6)', R(-13, -7.500, 26, 15, 7.500, 'url(#lxNa)', ' stroke="#4A2400" stroke-width="1.2"') + R(-10.5, -5, 21, 10, 5, '#FFD98A', ' stroke="#C46A00" stroke-width=".8"') + D('M-6 0q2 -4 4 0t4 0t4 0', 0, '#7A2ACB', 1.2) + E(-5, -5.500, 5, 1.1, '#fff', ' fill-opacity=".6"') + D('M13 0q4 -4 7 0t7 0', 0, '#FFC06B', 1.3)) + fl(37, 0, 43, 0, '#fff') + G('translate(58 0) rotate(90)', euMito(0, 0, .28, 0)) + euMito(-30, 24, .22, -8) + rot(8, 20, 'bacteria', '#FFC06B').replace('x="8"', 'x="21"') + rot(56, 26, 'mitocondria', '#FFB07A').replace('7.6', '6.4'); },
      // Singer y Nicolson: mosaico fluido
      function () { var i, j, s = '', P = 8.2; for (j = 3; j > 0; j--) for (i = 0; i < 17; i++) s += esfera(-70 + i * P + j * 3.4, -12 - j * 5, 4.1, j > 2 ? 'Ao' : 'Az'); s += R(-72, -10, 140, 34, 0, '#3A2A0C', ' fill-opacity=".6"'); for (i = 0; i < 17; i++) { var x = -68 + i * P; if ((i > 2 && i < 6) || (i > 9 && i < 13)) continue; s += euPL(x, -10, 4.1, 15, 1) + euPL(x, 25, 4.1, 15, -1); }
        function pr(x, w, g, a) { return D('M' + (x - w) + ' -13C' + (x - w - 2) + ' 0 ' + (x - w + 3) + ' 8 ' + (x - w) + ' 28C' + (x - w * .4) + ' 34 ' + (x + w * .4) + ' 34 ' + (x + w) + ' 28C' + (x + w - 3) + ' 8 ' + (x + w + 2) + ' 0 ' + (x + w) + ' -13C' + (x + w * .5) + ' -20 ' + (x - w * .5) + ' -20 ' + (x - w) + ' -13Z', 'url(#lx' + g + ')', '#0A0D20', 1.2) + D('M' + (x - w * .55) + ' -10V24', 0, '#fff', 1.6, ' stroke-opacity=".4"') + (a || ''); }
        return s + pr(-35, 12, 'Mo') + euAzu(-35, -17, .24, 0) + pr(17.4, 6.500, 'Ve') + pr(30, 6.500, 'Ve') + D('M23.700 -22V32', 0, '#8FDBFF', 1.4, ' stroke-dasharray="1.500 3"') + [[-2, 1], [47, 1], [-55, 1]].map(function (q) { return D('M' + q[0] + ' -6V8l2 6', 0, '#1D5A10', 3.2) + D('M' + q[0] + ' -6V8l2 6', 0, '#8FE04A', 1.8); }).join('') + E(55, 32, 11, 5, 'url(#lxNa)', ' stroke="#4A2400" stroke-width="1"') + euAzu(56, -15, .2, 6) + fl(-14, -36, -23, -36, '#FFE066') + fl(2, -36, 11, -36, '#FFE066') + rot(-6, 41, 'las piezas se mueven', '#FFE066'); }];
    // Miescher: se completa con el tubo y el ADN
    var h = F[k](); if (k === 10) h += G('translate(-2 -2)', D('M-9 -30V18C-9 30 9 30 9 18V-30Z', '#CFE8FF', '#DDF4FF', 1.4, ' fill-opacity=".18"') + D('M-7.600 -8H7.600V18C7.600 28 -7.600 28 -7.600 18Z', '#7FC8E8', 0, 0, ' fill-opacity=".45"') + E(0, -8, 7.6, 1.8, '#BDEBFF', ' fill-opacity=".8"') + D('M-5 14q3 -6 5 0t5 -2M-5 19q4 -5 6 0t4 -1M-4 9q3 -4 5 0t3 -2', 0, '#fff', 1.6) + R(-10.5, -33, 21, 4, 2, '#EAF6FF', ' stroke="#8FB8D0" stroke-width=".8"') + D('M-5.500 -26V16', 0, '#fff', 1.3, ' stroke-opacity=".7"')) + rot(3, 38, 'nucleína', '#BDEBFF') + fl(13, 0, 21, 0) + G('translate(46 -36)', helice(0, 0, 14, 72, 1.5, '#FF5FA2', '#1CB0F6'));
    return svg(pnDefs() + defs + euDefs() + G('translate(76 47)', h), 94, N[k] || '').replace('viewBox="0 0 440 94"', 'viewBox="0 0 152 94"');
  };
  function euPL(x, y, r, l, d, g) { return D('M' + (x - r * .4) + ' ' + (y + d * r * .8) + 'q' + -r * .35 + ' ' + d * l * .3 + ' 0 ' + d * l * .55 + 't0 ' + d * l * .45 + 'M' + (x + r * .4) + ' ' + (y + d * r * .8) + 'q' + r * .35 + ' ' + d * l * .3 + ' 0 ' + d * l * .55 + 't' + r * .3 + ' ' + d * l * .42, 0, '#FFD86B', r * .3) + esfera(x, y, r, g || 'Az'); }
  function euAzu(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', D('M0 4V-44M0 -44L-15 -60M0 -44L15 -60M-15 -60V-78', 0, '#DDD3F7', 2.5) + HX3(0, -12, 8, AZ) + HX3(0, -29, 8, AZ) + HX3(0, -46, 8, NA) + HX3(-15, -61, 8, RO) + HX3(15, -61, 8, LI) + HX3(-15, -78, 8, AZ)); }
  LAM.mosaico = function (N) {
    var H = 728, s = euDefs() + '<defs>' + grad('euW', '#17466E', '#0B1630') + '</defs>' + R(0, 0, 440, H, 14, 'url(#euW)'), i, j, x, P = 15.5, n = 21, Y = 268, G2 = 98;
    function cil(x, y, w, h, g, os) { return D('M' + (x - w) + ' ' + y + 'V' + (y + h) + 'A' + w + ' ' + w * .36 + ' 0 0 0 ' + (x + w) + ' ' + (y + h) + 'V' + y + 'Z', 'url(#lx' + g + ')', '#0A0D20', 1.5) + E(x, y, w, w * .36, os, ' stroke="#0A0D20" stroke-width="1.5"') + D('M' + (x - w * .55) + ' ' + (y + 10) + 'V' + (y + h - 6), 0, '#fff', w * .22, ' stroke-opacity=".35"'); }
    // cara de arriba, de atrás hacia adelante, y costado derecho
    for (j = 6; j >= 1; j--) {
      for (i = 0; i < n; i++) s += esfera(16 + i * P + j * 15, Y - j * 11, 8 - j * .25, j > 4 ? 'Ao' : 'Az');
      x = 16 + (n - 1) * P + j * 15; s += euPL(x, Y + G2 - j * 11, 7.6, 36, -1, 'Az') + euPL(x, Y - j * 11, 7.6, 36, 1, j > 4 ? 'Ao' : 'Az');
      if (j === 5) s += cil(300, Y - 66, 13, 14, 'Mo', '#D9BFFF');
      if (j === 3) s += cil(120, Y - 44, 13, 14, 'Ve', '#C9F28A') + euAzu(284, Y - 40, .95, 6);
    }
    // corte de adelante: dos monocapas
    s += R(8, Y + 2, n * P, G2 - 4, 0, '#2A1C08', ' fill-opacity=".55"');
    for (i = 0; i < n; i++) { if ((i > 4 && i < 8) || (i > 9 && i < 15)) continue; x = 16 + i * P; s += euPL(x, Y, 8, 40, 1) + euPL(x, Y + G2, 8, 40, -1); }
    // colesterol entre las colas
    [[1.5, 1], [8.5, 1], [16.5, 1], [18.5, -1]].forEach(function (c) { s += G('translate(' + (16 + c[0] * P) + ' ' + (c[1] > 0 ? Y + 13 : Y + G2 - 13) + ') scale(1 ' + c[1] + ')', D('M0 0V26L4 34', 0, '#1D5A10', 6.5) + D('M0 0V26L4 34', 0, '#8FE04A', 3.6) + [6, 14, 22].map(function (y) { return D('M-5 ' + (y - 2.5) + 'L0 ' + (y - 5.5) + 'L5 ' + (y - 2.5) + 'V' + (y + 2.5) + 'L0 ' + (y + 5.5) + 'L-5 ' + (y + 2.5) + 'Z', 'url(#lxVe)', '#1D5A10', 1); }).join('') + esfera(0, -2, 3.8, 'Sa')); });
    // proteínas integrales: la primera lleva azúcares; las otras dos forman un canal
    s += cil(109, Y - 8, 19, G2 + 18, 'Ro', '#FFB9D4') + D('M100 ' + (Y + G2 + 14) + 'q-12 14 4 20t6 16', 0, '#FF9CC8', 3.5) + cil(188, Y - 8, 17, G2 + 18, 'Mo', '#D9BFFF') + cil(230, Y - 8, 17, G2 + 18, 'Mo', '#D9BFFF') + D('M188 ' + (Y - 10) + 'C186 ' + (Y - 44) + ' 232 ' + (Y - 44) + ' 230 ' + (Y - 10), 0, '#0A0D20', 7) + D('M188 ' + (Y - 10) + 'C186 ' + (Y - 44) + ' 232 ' + (Y - 44) + ' 230 ' + (Y - 10), 0, '#C99BFF', 4) + D('M209 ' + (Y - 6) + 'V' + (Y + G2 + 18), 0, '#8FDBFF', 3, ' stroke-dasharray="3 6"') + euAzu(116, Y - 10, 1.05, 6);
    // periférica y citoesqueleto por dentro
    s += E(288, Y + G2 + 16, 30, 13, 'url(#lxNa)', ' stroke="#4A2400" stroke-width="1.5"') + E(278, Y + G2 + 12, 10, 4, '#fff', ' fill-opacity=".45"') + D('M22 ' + (Y + G2 + 32) + 'C120 ' + (Y + G2 + 20) + ' 200 ' + (Y + G2 + 44) + ' 288 ' + (Y + G2 + 30) + 'S380 ' + (Y + G2 + 36) + ' 420 ' + (Y + G2 + 20), 0, '#7A0C1C', 6) + D('M22 ' + (Y + G2 + 32) + 'C120 ' + (Y + G2 + 20) + ' 200 ' + (Y + G2 + 44) + ' 288 ' + (Y + G2 + 30) + 'S380 ' + (Y + G2 + 36) + ' 420 ' + (Y + G2 + 20), 0, '#FF8E94', 3.4, ' stroke-dasharray="1 6"');
    s += T(424, 128, 'fuera', 14, '#9BDCFF', 'end') + T(426, Y + G2 + 14, 'dentro', 14, '#9BDCFF', 'end');
    // ampliaciones
    s += pnPan(6, 474, 210, 246, VE, 'pnA') + pnPan(224, 474, 210, 246, NA, 'pnC');
    var a = zig(58, 560, 9, 9.5, 4, 1), k;
    s += [[52, 1], [76, 0]].map(function (q) { var p = [], v = 'M' + q[0] + ' 566', k; for (k = 1; k < 11; k++) { var xx = q[0] + (k % 2 ? 5 : 0) + (q[1] === 0 && k > 5 ? (k - 5) * 3 : 0); v += 'L' + xx + ' ' + (566 + k * 10); p.push([xx, 566 + k * 10]); } return D(v, 0, '#8F6200', 5) + p.map(function (z) { return esfera(z[0], z[1], 5, 'Or'); }).join(''); }).join('') + esfera(66, 556, 11, 'Ca') + esfera(66, 540, 12, 'Na') + T(66, 545, 'P', 13, '#3A1E00') + esfera(66, 522, 14, 'Az');
    s += T(112, 530, 'cabeza', 13.5, '#8FDBFF', 'start') + T(112, 546, 'hidrófila', 13.5, '#8FDBFF', 'start') + T(118, 610, 'colas', 13.5, '#FFD86B', 'start') + T(118, 626, 'hidrófobas', 13.5, '#FFD86B', 'start');
    function hx(x, y, r) { var v = [], q; for (q = 0; q < 6; q++) v.push((x + r * Math.sin(q * Math.PI / 3)).toFixed(1) + ' ' + (y - r * Math.cos(q * Math.PI / 3)).toFixed(1)); return D('M' + v.join('L') + 'Z', 'url(#lxVe)', '#0A2A06', 2); }
    s += D('M262 540L272 552', 0, '#fff', 3) + esfera(258, 534, 12, 'Sa') + T(258, 539, 'OH', 11, '#fff') + hx(280, 565, 15) + hx(306, 565, 15) + hx(319, 587.5, 15) + D('M334 580L349 584L352 600L338 608L326 600Z', 'url(#lxPc)', '#0A2A06', 2) + D('M346 604L342 622L352 634L346 650L356 664', 0, '#0A2A06', 7) + D('M346 604L342 622L352 634L346 650L356 664', 0, '#8FE04A', 4) + T(276, 531, 'hidrófila', 13.5, '#FF9CA6', 'start') + T(278, 628, 'hidrófobo', 13.5, '#B5F08A');
    return recorta(svg(s + L(N, 0, 92, 100, 20, Y - 6) + L(N, 1, 94, 446, 18, Y + G2 + 4) + L(N, 2, 111, 492, 74, 520) + L(N, 3, 366, 492, 336, 590) + L(N, 4, 284, 448, 188, Y + G2 + 6) + L(N, 5, 340, 412, 292, Y + G2 + 18) + L(N, 6, 372, 60, 290, 170) + L(N, 7, 214, 60, 126, 196), H, 'Membrana celular: monocapas externa e interna, fosfolípidos, colesterol, proteínas integrales y periféricas, glucolípido y glucoproteína'));
  };
  LAM.movfosfo = function (N, _h, k) {
    k = k || 0; var s = '', i, a, B = '#FFE066';
    if (k === 0) s = euPL(0, -14, 13, 44, 1) + D('M-20 -4C-30 6 30 6 20 -4', 0, B, 3) + punta(20, -5, -60, B);
    if (k === 1) s = [-44, 44].map(function (x) { return G('', euPL(x, -14, 10, 40, 1), ' opacity=".4"'); }).join('') + euPL(0, -14, 13, 44, 1) + D('M-14 32H-34M14 32H34', 0, B, 3) + punta(-36, 32, 180, B) + punta(36, 32, 0, B);
    if (k === 2) s = [-46, -24, 24, 46].map(function (x) { return euPL(x, -28, 8, 24, 1) + euPL(x, 28, 8, 24, -1); }).join('') + euPL(0, -28, 9.5, 24, 1, 'Ro') + G('', euPL(0, 28, 9.5, 24, -1, 'Ro'), ' opacity=".55"') + D('M10 -24C20 -8 20 8 11 22', 0, B, 3) + punta(10, 24, 120, B);
    if (k === 3) for (i = 0; i < 14; i++) { a = i * 360 / 14; s += G('rotate(' + a.toFixed(1) + ')', euPL(0, -32, 7, 20, 1)); }
    if (k === 4) { s = C(0, 0, 37, 'none') + C(0, 0, 10, '#1CB0F6', ' fill-opacity=".5"') + [[-3, -2], [4, 2], [-1, 5]].map(function (p) { return esfera(p[0], p[1], 2.6, 'Ro'); }).join(''); for (i = 0; i < 20; i++) s += G('rotate(' + i * 18 + ')', euPL(0, -35, 5.4, 10, 1)); for (i = 0; i < 10; i++) s += G('rotate(' + i * 36 + ')', euPL(0, -14, 4.2, 9, -1)); }
    return celda(s, N[k]);
  };
  LAM.porte = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 140, 96, 0, '#1E1838') + R(0, 0, 140, 34, 0, '#123A5C'), i;
    s += euBic(6, 30, 12, 11.6, 0, function (i) { return i > 3 && i < 8; });
    s += D('M50 24C62 30 62 72 50 78H64C70 72 70 30 64 24Z', 'url(#lxMo)', '#0A0D20', 1.8) + D('M90 24C78 30 78 72 90 78H76C70 72 70 30 76 24Z', 'url(#lxMo)', '#0A0D20', 1.8);
    function fl(x, d, c) { return D('M' + x + ' ' + (d > 0 ? 14 : 86) + 'V' + (d > 0 ? 80 : 22), 0, '#0A0D20', 7) + D('M' + x + ' ' + (d > 0 ? 14 : 86) + 'V' + (d > 0 ? 80 : 22), 0, c, 3.6) + punta(x, d > 0 ? 84 : 18, d * 90, c); }
    if (k === 0) s += fl(70, 1, '#8FDBFF') + HX3(56, 12, 7, AZ) + HX3(84, 12, 7, AZ) + HX3(38, 14, 7, AZ) + HX3(102, 11, 7, AZ) + HX3(84, 87, 7, AZ);
    else s += fl(63, 1, '#C99BFF') + fl(77, k === 1 ? 1 : -1, k === 1 ? '#8FDBFF' : '#FFD86B') + esfera(48, 12, 8, 'Mo') + T(48, 15.5, 'Na⁺', 8.5, '#fff') + esfera(28, 14, 8, 'Mo') + T(28, 17.5, 'Na⁺', 8.5, '#fff') + (k === 1 ? HX3(93, 12, 7, AZ) + HX3(95, 87, 7, AZ) + HX3(112, 85, 7, AZ) : esfera(94, 87, 8.5, 'Or') + T(94, 90.5, 'Ca²⁺', 8, '#3A2400') + esfera(94, 11, 8.5, 'Or') + T(94, 14.5, 'Ca²⁺', 8, '#3A2400') + esfera(114, 13, 8.5, 'Or') + T(114, 16.5, 'Ca²⁺', 8, '#3A2400'));
    return recorta(celdaG(s, 96, N[k])).replace('border-radius:14px', 'border-radius:0');
  };
  // Postulados de la teoría celular (la foto de cada autor la pone la página)
  LAM.teoriacel = function (N, _h, k) {
    k = k || 0; var i, F = [
      function () { return G('translate(-34 -6)', [[-28, -24], [0, -24], [-28, 4], [0, 4]].map(function (p) { return D(euR(p[0], p[1], 28, 28, 4), 'url(#euK)', '#B9E07A', 2.4) + C(p[0] + 14, p[1] + 14, 4.5, 'url(#euN)'); }).join('')) + G('translate(34 -4)', [[-15, -15], [14, -13], [-13, 13], [16, 14]].map(function (p, i) { return E(p[0], p[1], 16, 13, 'url(#eu' + (i % 2 ? 'Q' : 'P') + ')', ' stroke="#FFB347" stroke-width="2"') + C(p[0], p[1], 5, 'url(#euN)'); }).join('')); },
      function () { return E(0, -3, 36, 29, 'url(#euP)', ' stroke="#FFB347" stroke-width="2.2"') + C(-10, -8, 11, 'url(#euN)', ' stroke="#E3CBFF" stroke-width="1"') + euMito(14, 6, .3, -20) + D('M-62 -3H-44', 0, '#8FDBFF', 3) + punta(-41, -3, 0, '#8FDBFF') + D('M41 -3H58', 0, '#FFE066', 3) + punta(61, -3, 0, '#FFE066') + T(-54, -11, 'O₂', 12, '#8FDBFF') + T(52, -11, 'CO₂', 11, '#FFE066'); },
      function () { function c(x, y, r) { return E(x, y, r, r * .84, 'url(#euP)', ' stroke="#FFB347" stroke-width="2"') + C(x, y, r * .36, 'url(#euN)'); } function f(a, b, x, y, g) { return D('M' + a + 'L' + b, 0, '#fff', 2.4) + punta(x, y, g, '#fff'); } return c(-48, -4, 16) + f('-29 -4', '-20 -4', -17, -4, 0) + c(0, -20, 13) + c(0, 10, 13) + f('16 -20', '24 -20', 27, -20, 0) + f('16 10', '24 10', 27, 10, 0) + c(42, -27, 9) + c(58, -17, 9) + c(42, 7, 9) + c(58, 17, 9); },
      function () { return C(-32, -4, 27, 'url(#euN)', ' stroke="#E3CBFF" stroke-width="2" stroke-dasharray="7 3"') + [[-42, -10, 'Az'], [-24, 2, 'Ro']].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(18)', D('M-5 -12Q1 0 -5 12M5 -12Q-1 0 5 12', 0, '#0A0D20', 7) + D('M-5 -12Q1 0 -5 12M5 -12Q-1 0 5 12', 0, p[2] === 'Az' ? '#1CB0F6' : '#FF5FA2', 4.4)); }).join('') + D('M0 -4H12', 0, '#fff', 2.6) + punta(15, -4, 0, '#fff') + G('translate(32 -27)', helice(0, 0, 11, 44, 1.5, '#FF5FA2', '#1CB0F6')); }];
    return celda(euDefs() + F[k](), N[k]);
  };
  LAM.teoriacel.autores = true; LAM.historiacel.eje = true; LAM.movfosfo.rejilla = 5; LAM.porte.rejilla = 3;
  // ---- Metabolismo ----
  // Movimiento (SMIL). meFl: algo que viaja por la ruta d; sin animación queda invisible, así el PDF sale igual que siempre
  function meFl(d, h, t, b) { t = t || 3; var a = '" dur="' + t + 's" begin="' + (b || 0) + 's" repeatCount="indefinite"/>'; return '<g class="mv" opacity="0">' + h + '<animateMotion path="' + d + a + '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.86;1' + a + '</g>'; }
  function meLa(x, y, h, t) { return G('translate(' + x + ' ' + y + ')', '<g>' + h + '<animateTransform attributeName="transform" type="scale" values="1;1.14;1" dur="' + (t || 1.6) + 's" repeatCount="indefinite"/></g>'); }
  function meGi(h, x, y, t) { return '<g>' + h + '<animateTransform attributeName="transform" type="rotate" from="0 ' + x + ' ' + y + '" to="360 ' + x + ' ' + y + '" dur="' + t + 's" repeatCount="indefinite"/></g>'; }
  function meE() { return C(0, 0, 8.5, '#8FDBFF', ' fill-opacity=".3"') + esfera(0, 0, 5.5, 'Ac') + T(0, 4, '–', 11, '#062A40'); }
  function meLuz(c) { return D('M-9 0Q-6 -7 -3 0T3 0T9 0', 0, '#0A0D20', 5) + D('M-9 0Q-6 -7 -3 0T3 0T9 0', 0, c || '#FFE066', 2.6); }
  function meBri(c) { return C(0, 0, 7, c || '#fff', ' fill-opacity=".35"') + C(0, 0, 3.6, c || '#fff'); }
  function meEnz(x, y, k, g, t) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-15 -9C-10 -18 8 -18 15 -8C20 2 14 14 5 14C3 6 -4 6 -6 14C-15 13 -21 1 -15 -9Z', 'url(#lx' + g + ')', '#0A0D20', 1.6) + D('M-9 -9Q-1 -14 7 -9', 0, '#fff', 2, ' stroke-opacity=".5"') + (t ? T(0, 3, t, 11.5, '#fff') : '')); }
  function meAn(x, y, r, a, b) { return G('translate(' + x + ' ' + y + ')', D([0, 1, 2, 3, 4].map(function (i) { var g = -Math.PI / 2 + i * Math.PI * .4; return (i ? 'L' : 'M') + (r * Math.cos(g)).toFixed(1) + ' ' + (r * Math.sin(g)).toFixed(1); }).join('') + 'Z', a, b, 1.8)); }
  function meCel(s, w, h, n) { return recorta(svg(euDefs() + s, h, n || '')).replace('viewBox="0 0 440 ' + h + '"', 'viewBox="0 0 ' + w + ' ' + h + '"').replace('border-radius:14px', 'border-radius:0'); }
  function meF(x, y, x2, y2, c, w) { var g = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, d = 'M' + x + ' ' + y + 'L' + x2 + ' ' + y2; w = w || 3.4; return D(d, 0, '#0A0D20', w + 3) + D(d, 0, c || '#fff', w) + punta(x2, y2, g, c || '#fff'); }
  function meQ(d, x, y, g, c, w) { w = w || 3.4; return D(d, 0, '#0A0D20', w + 3) + D(d, 0, c, w) + punta(x, y, g, c); }   // flecha curva: trazo + punta con su giro
  function meP(x, y, t, c, z) { z = z || 12; var w = t.length * z * .62 + 14; return R(x - w / 2, y - z * .8, w, z * 1.6, z * .8, c, ' stroke="#0A0D20" stroke-width="1.5"') + T(x, y + z * .36, t, z, '#120E22'); }
  function meC(x, y, n, a, b, r, at) {   // cadena de n carbonos; a y b = fosfato en cada punta; at = átomos arriba y abajo de cada carbono ('OH,O-,HH')
    r = r || 8; var i, p = r * 1.75, x0 = x - (n - 1) * p / 2, s = D('M' + (x0 - (a ? p * 1.15 : 0)) + ' ' + y + 'H' + (x0 + (n - 1) * p + (b ? p * 1.15 : 0)), 0, '#fff', r * .5, ' stroke-opacity=".5"');
    if (at) at.split(',').forEach(function (q, j) { [q[0], q[1]].forEach(function (e, m) { if (e === 'O' || e === 'H') s += esfera(x0 + j * p, y + (m ? 1 : -1) * r * 1.22, r * (e === 'O' ? .52 : .4), e === 'O' ? 'Sa' : 'Ap'); }); });
    for (i = 0; i < n; i++) s += esfera(x0 + i * p, y, r, 'Az') + T(x0 + i * p, y + r * .42, 'C', r * 1.15, '#fff');
    if (a) s += pnFos(x0 - p * 1.15, y, r * 1.02);
    if (b) s += pnFos(x0 + (n - 1) * p + p * 1.15, y, r * 1.02);
    return s;
  }
  function meATP(x, y, k, t) { return G('translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', D('M0 -20L6 -11L17 -15L14 -4L24 2L13 7L15 18L4 13L-3 22L-8 12L-19 15L-15 4L-24 -2L-13 -6L-15 -17L-5 -12Z', '#FFE066', '#7A4B00', 1.6) + T(0, 4.5, t || 'ATP', 11.5, '#5A3200')); }
  function meCO2(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', esfera(-9, 0, 6.4, 'Sa') + esfera(9, 0, 6.4, 'Sa') + esfera(0, 0, 6.8, 'Ca')); }
  function meO2(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', esfera(-5.5, 0, 7, 'Sa') + esfera(5.5, 0, 7, 'Sa')); }
  function meH2O(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')', esfera(-7, 6, 4.4, 'Ap') + esfera(7, 6, 4.4, 'Ap') + esfera(0, 0, 7.4, 'Sa')); }
  function meH(x, y, r) { r = r || 8.5; return esfera(x, y, r, 'Mo') + T(x, y + r * .4, 'H⁺', r * 1.1, '#fff'); }
  function mePr(d, g, luz) { return D(d, 'url(#lx' + g + ')', '#0A0D20', 2) + (luz ? D(luz, 0, '#fff', 3, ' stroke-opacity=".45"') : ''); }
  function meSint(x, y, k, v) {   // ATP sintasa sobre la membrana: v = 1 cabeza abajo, -1 cabeza arriba
    return G('translate(' + x + ' ' + y + ') scale(' + k + ' ' + k * v + ')', R(-17, -34, 34, 66, 9, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="2"') + '<g>' + D('M-12.500 -31V29M-5.500 -32V30M1.500 -32V30M8.500 -32V30', 0, '#07466E', 1.6, ' stroke-opacity=".6"') + '<animateTransform attributeName="transform" type="translate" values="0 0;7 0" dur=".7s" repeatCount="indefinite"/></g>' + R(-5, 30, 10, 30, 3, 'url(#lxAc)', ' stroke="#0A0D20" stroke-width="1.5"') + [[-17, 66], [0, 64], [17, 66], [-9, 80], [9, 80]].map(function (p) { return esfera(p[0], p[1], 14, p[1] === 66 ? 'Mo' : 'Ro'); }).join(''));
  }
  function meRayo(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', D('M4 -30L-12 4H-1L-6 30L13 -8H2L12 -30Z', '#FFE066', '#9A5E00', 2)); }
  LAM.metabol = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 260, 108, 0, ['#123018', '#2A1208', '#1C1740'][k]), i, H = [[0, 0], [15, -9], [30, 0], [45, -9], [60, 0], [15, 9], [30, 18], [45, 9], [60, 18]], gl = HX3(0, 0, 8.5, AZ);
    if (k === 0) {   // el ribosoma une aminoácidos
      s += [[14, 34], [38, 50], [14, 62], [40, 26], [60, 38]].map(function (p, i) { return esfera(p[0], p[1], 9, ['Ro', 'Ve', 'Or', 'Mo', 'Az'][i]); }).join('') + T(44, 90, 'aminoácidos', 13, '#FFD6E8') + meF(74, 46, 92, 46, '#B5F08A', 3.4) + D('M88 66H166', 0, '#FFB347', 4) + D('M94 66v5M102 66v5M110 66v5M118 66v5M126 66v5M134 66v5M142 66v5M150 66v5M158 66v5', 0, '#FFB347', 2);
      s += D('M98 52C94 24 110 18 126 20C144 16 160 26 156 52C146 60 108 60 98 52Z', 'url(#lxMo)', '#0A0D20', 2) + D('M104 72C102 62 116 60 127 62C140 60 152 62 150 72C146 84 108 84 104 72Z', 'url(#lxAz)', '#0A0D20', 2) + D('M106 34Q114 25 126 26', 0, '#fff', 3, ' stroke-opacity=".45"') + T(127, 45, 'ribosoma', 11.5, '#fff') + T(127, 98, 'une', 13, '#B5F08A') + meLa(82, 18, meATP(0, 0, .72)) + meF(156, 40, 172, 40, '#B5F08A', 3.4);
      s += perlas([[184, 40], [194, 27], [210, 24], [224, 32], [222, 47], [207, 50], [194, 58], [198, 73], [213, 76], [228, 69], [240, 58], [244, 42], [240, 26]], 8.5, ['Ro', 'Ve', 'Or', 'Mo', 'Az']) + T(214, 102, 'proteína', 13, '#FFD6E8') + ['Ro', 'Ve', 'Or', 'Mo'].map(function (c, i) { return meFl('M' + [14, 38, 14, 40][i] + ' ' + [34, 50, 62, 26][i] + 'Q80 40 127 58T184 40', esfera(0, 0, 8, c), 4, i); }).join('');
    } else if (k === 1) {   // el glucógeno se rompe
      s += D('M' + H.map(function (p) { return (18 + p[0]) + ' ' + (44 + p[1]); }).join('L'), 0, '#fff', 3, ' stroke-opacity=".35"') + D('M48 44L48 20L62 12M78 62L64 74', 0, '#fff', 3, ' stroke-opacity=".35"') + H.concat([[30, -24], [46, -31]]).map(function (p) { return HX3(18 + p[0], 44 + p[1], 9, AZ); }).join('') + T(48, 90, 'glucógeno', 13, '#9BDCFF') + meF(92, 48, 154, 48, '#FFB347', 4) + meEnz(120, 46, 1.05, 'Ro') + T(121, 82, 'rompe', 13, '#FFB347') + meQ('M130 32Q138 20 150 20', 153, 20, 0, '#FFE066') + meLa(182, 21, meATP(0, 0, .95)) + [[172, 54], [196, 60], [220, 46], [242, 60]].map(function (p) { return HX3(p[0], p[1], 9, AZ); }).join('') + meCO2(182, 88) + meH2O(222, 86);
      s += [[172, 54], [220, 46], [242, 60]].map(function (p, i) { return meFl('M78 44L120 46L' + p[0] + ' ' + p[1], gl, 3.3, i * 1.1); }).join('') + meFl('M120 46Q150 88 200 88T256 88', meCO2(0, 0, .8), 4, .5);
    } else {   // Krebs: recibe piezas y las da
      s += meF(58, 48, 90, 48, '#FFB347', 4) + meF(168, 48, 196, 48, '#B5F08A', 4) + HX3(18, 32, 10, AZ) + HX3(37, 32, 10, AZ) + cola(zig(12, 58, 6, 8, 5), 5) + T(46, 90, 'degrada', 13.5, '#FFB347') + T(212, 90, 'fabrica', 13.5, '#B5F08A') + D('M212 34L230 46L218 62', 0, '#fff', 4, ' stroke-opacity=".6"') + esfera(212, 34, 9.5, 'Ro') + esfera(231, 47, 9.5, 'Ve') + esfera(217, 63, 9.5, 'Or');
      s += E(129, 46, 28, 28, '#5A3A1C', ' stroke="#0A0D20" stroke-width="10"') + C(129, 46, 28, 'none', ' stroke="#8A4200" stroke-width="7"') + meGi(D('M129 18A28 28 0 0 1 153 32M157 46A28 28 0 0 1 143 70M129 74A28 28 0 0 1 105 60M101 46A28 28 0 0 1 115 22', 0, '#FFB347', 5), 129, 46, 7) + T(129, 50.5, 'Krebs', 13, '#fff') + meLa(129, 92, meATP(0, 0, .62));
      s += meFl('M37 32Q70 48 104 48', gl, 2.8) + meFl('M50 58Q74 52 104 48', esfera(0, 0, 6, 'Or'), 2.8, 1.4) + meFl('M156 48L212 34', esfera(0, 0, 8, 'Ro'), 2.8, .7) + meFl('M156 48L217 63', esfera(0, 0, 8, 'Or'), 2.8, 2.1);
    }
    return meCel(s, 260, 108, N[k]);
  };
  LAM.vias = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 200, 92, 0, '#1C1740');
    function b(x, y, t, g) { return esfera(x, y, 13, g) + T(x, y + 5, t, 14, '#fff'); }
    if (k === 0) s += meF(38, 50, 57, 50, '#fff', 3) + meF(88, 50, 107, 50, '#fff', 3) + meF(138, 50, 157, 50, '#fff', 3) + [[48, 'E₁'], [98, 'E₂'], [148, 'E₃']].map(function (q) { return meEnz(q[0], 22, .9, 'Hj', q[1]); }).join('') + D('M48 36V43M98 36V43M148 36V43', 0, '#B5F08A', 2, ' stroke-dasharray="1 4"') + b(22, 50, 'A', 'Az') + b(73, 50, 'B', 'Mo') + b(123, 50, 'C', 'Ro') + b(174, 50, 'D', 'Na') + T(28, 82, 'inicio', 12, '#9BDCFF') + T(172, 82, 'final', 12, '#FFC06B') + T(98, 82, 'E = enzima', 12, '#B5F08A') + meFl('M22 50H174', meBri('#FFE066'), 4) + meFl('M22 50H174', meBri('#FFE066'), 4, 2);
    if (k === 1) s += meQ('M113 25Q132 27 136 35', 136, 37, 75, '#fff', 3) + meQ('M127 64Q116 76 104 77', 100, 77, 180, '#fff', 3) + meQ('M74 66Q62 56 63 46', 63, 42, -85, '#fff', 3) + meQ('M70 22Q76 18 80 17', 83, 16, -10, '#fff', 3) + b(98, 16, 'A', 'Az') + b(136, 52, 'B', 'Mo') + b(86, 76, 'C', 'Ro') + b(62, 30, 'D', 'Na') + meF(172, 14, 118, 16, '#C6E000', 2.6) + meF(150, 58, 176, 68, '#C6E000', 2.6) + T(174, 32, 'entra', 12, '#C6E000') + T(176, 85, 'sale', 12, '#C6E000') + T(94, 50, 'vuelve a A', 10, '#9BDCFF') + meFl('M98 16Q134 22 136 52Q124 78 86 76Q58 60 62 30Q76 16 98 16', meBri('#FFE066'), 5) + meFl('M176 14L98 16', meBri('#C6E000'), 2.5, 1) + meFl('M136 52L180 69', meBri('#C6E000'), 2.5, 2);
    if (k === 2) s += meF(42, 46, 66, 46, '#fff', 3) + meF(96, 38, 136, 20, '#fff', 3) + meF(98, 46, 136, 46, '#fff', 3) + meF(96, 54, 136, 72, '#fff', 3) + b(26, 46, 'A', 'Az') + b(82, 46, 'B', 'Mo') + b(153, 16, 'C', 'Ro') + b(153, 46, 'D', 'Na') + b(153, 76, 'E', 'Ve') + T(56, 24, 'un inicio', 12, '#9BDCFF') + T(56, 82, 'varios finales', 12, '#FFC06B') + [16, 46, 76].map(function (y, i) { return meFl('M26 46H82L153 ' + y, meBri('#FFE066'), 3.6, i * 1.2); }).join('');
    return meCel(s, 200, 92, N[k]);
  };
  LAM.atp = function (N) {
    var H = 494, s = euDefs() + R(0, 0, 440, H, 14, '#0B1630') + D('M0 0H440V250H0Z', '#1C1740') + D('M0 250H440V' + H + 'H0Z', '#123A5C');
    // molécula
    s += D('M62 128H176M176 128L214 146M286 142L318 118', 0, '#fff', 6, ' stroke-opacity=".7"') + D('M80 128H92M130 128H142', 0, '#FFE066', 9);
    s += [60, 111, 162].map(function (x) { return esfera(x, 128, 21, 'Na') + T(x, 136, 'P', 23, '#fff') + [101, 156].map(function (y) { return esfera(x, y, 9, 'Sa') + T(x, y + 3.5, y < 110 ? 'O⁻' : 'O', 10, '#fff'); }).join(''); }).join('');
    s += pnPent(250, 148, 38, 'b', '') + T(250, 164, 'ribosa', 13, '#120E22') + esfera(250, 114, 9, 'Sa') + T(250, 118, 'O', 11, '#fff') + D('M231 184V194M269 184V194', 0, '#9BDCFF', 2.6) + T(240, 206, 'OH  ', 11.5, '#FFB3BC') + T(269, 206, 'OH  ', 11.5, '#FFB3BC') + baseMol(352, 96, 25, 'A', 1);
    s += D('M206 212V220H386V212', 0, '#9BDCFF', 2.5) + T(296, 238, 'adenosina', 14.5, '#9BDCFF') + D('M44 210V218H178V210', 0, '#FFC06B', 2.5) + T(111, 238, 'trifosfato', 14.5, '#FFC06B');
    // ciclo ATP / ADP
    function mini(x, y, n) { var i, h = C(x - 30, y, 15, 'url(#lxAz)', ' stroke="#07466E" stroke-width="1.5"') + T(x - 30, y + 5, 'A', 14, '#fff'); for (i = 0; i < n; i++) h = D('M' + (x - 14 + i * 22) + ' ' + y + 'h10', 0, i ? '#FFE066' : '#fff', 5) + h + esfera(x + i * 22, y, 11, 'Na') + T(x + i * 22, y + 4.5, 'P', 12, '#fff'); return h; }
    s += mini(206, 296, 3) + T(220, 276, 'ATP', 18, '#FFE066') + mini(196, 446, 2) + esfera(272, 446, 11, 'Na') + T(272, 450.5, 'P', 12, '#fff') + T(248, 451, '+', 16, '#fff') + T(220, 484, 'ADP + P', 18, '#FFC06B');
    s += meQ('M284 300C338 326 342 402 300 438', 296, 441, 140, '#FFB347', 6) + meQ('M150 442C100 412 98 334 152 302', 156, 299, -30, '#7BE03A', 6);
    s += meH2O(362, 300, 1.1) + T(384, 306, 'H₂O ', 13, '#9BDCFF', 'start') + meQ('M350 306Q336 312 330 322', 328, 326, 118, '#9BDCFF', 2.6) + meLa(374, 408, meRayo(0, 0, .62, 12)) + T(374, 446, '7,3 kcal/mol', 13.5, '#FFE066') + T(374, 464, 'para trabajar', 12, '#fff') + meQ('M328 398Q342 400 354 404', 358, 405, 14, '#FFE066', 2.6);
    s += meFl('M284 300C338 326 342 402 300 438', esfera(0, 0, 11, 'Na') + T(0, 4.5, 'P', 12, '#fff'), 3.6) + meFl('M150 442C100 412 98 334 152 302', esfera(0, 0, 11, 'Na') + T(0, 4.5, 'P', 12, '#fff'), 3.6, 1.8) + meFl('M362 300Q336 312 326 330', meH2O(0, 0, .8), 3.6, 0) + meFl('M326 396Q342 400 372 408', meBri('#FFE066'), 1.8, .6) + meFl('M62 324Q70 338 112 354', meBri('#D5F7A8'), 1.8, .3) + T(62, 300, 'energía de los', 12, '#D5F7A8') + T(62, 316, 'alimentos o la luz', 12, '#D5F7A8') + meQ('M62 324Q70 338 98 350', 102, 351, 20, '#D5F7A8', 2.6);
    return recorta(svg(s + L(N, 0, 262, 34, 339, 102) + L(N, 1, 246, 86, 236, 138) + L(N, 2, 74, 68, 66, 118) + L(N, 3, 114, 187, 136, 133) + L(N, 4, 372, 362, 327, 372) + L(N, 5, 82, 390, 113, 378), H, 'Molécula de ATP y su ciclo de hidrólisis y fosforilación'));
  };
  LAM.pigmentos = function (N, _h, k) {
    k = k || 0; var i, x, nm, y, s = R(0, 0, 200, 108, 0, '#1C1740'), P = [[[430, 13, 1], [410, 14, .5], [662, 11, .85], [615, 16, .15]], [[453, 13, 1], [430, 14, .35], [642, 11, .45], [600, 16, .12]], [[425, 13, .6], [449, 11, 1], [478, 10, .85]], [[565, 17, 1], [545, 16, .6], [620, 16, .85]]][k];
    s += '<defs><linearGradient id="meEs"><stop offset="0" stop-color="#6A2FE0"/><stop offset=".17" stop-color="#2F5BFF"/><stop offset=".32" stop-color="#17B6E8"/><stop offset=".45" stop-color="#23C552"/><stop offset=".6" stop-color="#E8E02A"/><stop offset=".72" stop-color="#FF9A1F"/><stop offset=".85" stop-color="#FF3B30"/><stop offset="1" stop-color="#A3121B"/></linearGradient></defs>';
    var pts = []; for (i = 0; i <= 84; i++) { nm = 390 + i * 310 / 84; x = 16 + i * 168 / 84; y = P.reduce(function (a, p) { return a + p[2] * Math.exp(-Math.pow((nm - p[0]) / p[1], 2) / 2); }, 0); pts.push([x, 84 - Math.min(1.12, y) * 62]); }
    s += D('M16 32H184M16 58H184', 0, '#fff', 1, ' stroke-opacity=".15" stroke-dasharray="3 5"') + D(pnD(pts) + 'L184 86H16Z', 'url(#meEs)', 0, 0, ' fill-opacity=".85"') + D(pnD(pts), 0, '#fff', 2.4) + R(16, 86, 168, 6, 3, 'url(#meEs)') + T(18, 104, '400 nm', 10.5, '#D9BFFF', 'start') + T(182, 104, '700 nm', 10.5, '#FFB3BC', 'end') + T(100, 104, 'luz que absorbe', 10.5, '#fff');
    // la molécula: clorofila = anillo con Mg y cola; carotenoide = cadena larga con un anillo en cada punta; ficobilina = cuatro anillos en fila
    function clo(x, y, b) { return D('M' + (x + 12) + ' ' + (y + 12) + 'l7 5l7 -4l7 5l7 -4l6 4', 0, '#D5F7A8', 2.4) + [[-10, -10], [10, -10], [10, 10], [-10, 10]].map(function (p) { return D('M' + x + ' ' + y + 'L' + (x + p[0]) + ' ' + (y + p[1]), 0, '#D5F7A8', 1.6) + meAn(x + p[0], y + p[1], 7.6, b ? '#7DAF1E' : '#2F9A3A', '#D5F7A8'); }).join('') + esfera(x, y, 7, 'Ap') + T(x, y + 3, 'Mg', 8, '#120E22') + (b ? esfera(x + 20, y - 15, 5, 'Sa') : ''); }
    if (k < 2) s += clo(96, 28, k) + meFl('M52 6L88 24', meLuz('#5B8CFF'), 2.6) + meFl('M140 6L104 24', meLuz('#FF5A4A'), 2.6, .9) + meFl('M96 28L70 62', meLuz('#5BE36A'), 2.6, 1.8);
    if (k === 2) s += D('M98 34l7 -6l7 6l7 -6l7 6l7 -6l7 6l7 -6l7 6l7 -6l7 6', 0, '#FFB347', 3) + HX3(92, 34, 9, AZ).replace(/#1CB0F6/g, '#FF9600') + HX3(175, 34, 9, AZ).replace(/#1CB0F6/g, '#FF9600') + meFl('M92 6L120 28', meLuz('#5B8CFF'), 2.6) + meFl('M135 30L166 60', meLuz('#FFB347'), 2.6, 1.3);
    if (k === 3) s += D('M22 34H74', 0, '#9BDCFF', 2.4) + [22, 39, 56, 73].map(function (q, i) { return meAn(q, 34, 8, i % 2 ? '#C93A56' : '#1C8FD6', '#D9F1FF'); }).join('') + meFl('M20 6L44 30', meLuz('#5BE36A'), 2.6) + meFl('M48 34L78 58', meLuz('#5B8CFF'), 2.6, 1.3);
    return meCel(s, 200, 108, N[k]);
  };
  LAM.faseluz = function (N) {
    var H = 530, M = 262, s = euDefs() + R(0, 0, 440, H, 14, '#0B1630') + D('M0 0H440V' + (M + 34) + 'H0Z', '#123018') + D('M0 ' + (M + 34) + 'H440V' + H + 'H0Z', '#123A5C'), hu = [[34, 76], [152, 212], [268, 336], [376, 418]];
    // sol
    s += C(30, 30, 46, '#FFE066', ' fill-opacity=".2"') + C(30, 30, 30, 'url(#lxOr)') + T(70, 24, 'luz ', 15, '#FFE066', 'start');
    s += euBic(8, M, 31, 14.2, 0, function (i) { var x = 8 + i * 14.2; return hu.some(function (h) { return x > h[0] - 8 && x < h[1] + 8; }); });
    // fotosistemas
    function ps(x, t) { return mePr('M' + (x - 32) + ' ' + (M - 22) + 'C' + (x - 38) + ' ' + (M - 38) + ' ' + (x + 38) + ' ' + (M - 38) + ' ' + (x + 32) + ' ' + (M - 22) + 'L' + (x + 27) + ' ' + (M + 64) + 'C' + (x + 20) + ' ' + (M + 76) + ' ' + (x - 20) + ' ' + (M + 76) + ' ' + (x - 27) + ' ' + (M + 64) + 'Z', 'Hj', 'M' + (x - 22) + ' ' + (M - 24) + 'Q' + x + ' ' + (M - 32) + ' ' + (x + 20) + ' ' + (M - 24)) + [[-17, 0], [17, 0], [-19, 18], [19, 18], [-14, 38], [14, 38], [0, -10]].map(function (p) { return esfera(x + p[0], M + p[1], 5.6, 'Pc'); }).join('') + C(x, M + 20, 14, '#FFE066', ' fill-opacity=".35"') + esfera(x, M + 20, 10, 'Or') + T(x, M + 58, t, 13, '#fff'); }
    s += ps(55, 'P680') + ps(302, 'P700') + meRayo(64, 192, .85, 8) + meRayo(300, 196, .7, 8) + D('M56 58L62 150', 0, '#FFE066', 3, ' stroke-dasharray="2 8"') + D('M62 44L250 128', 0, '#FFE066', 3, ' stroke-dasharray="2 8"');
    // citocromo y ATP sintasa
    s += mePr('M156 ' + (M - 14) + 'C160 ' + (M - 30) + ' 204 ' + (M - 30) + ' 208 ' + (M - 14) + 'L212 ' + (M + 62) + 'C204 ' + (M + 80) + ' 160 ' + (M + 80) + ' 152 ' + (M + 62) + 'Z', 'Mo', 'M166 ' + (M - 16) + 'Q182 ' + (M - 22) + ' 198 ' + (M - 16)) + meSint(397, M + 24, .95, -1);
    s += meQ('M182 ' + (M - 40) + 'V' + (M + 92), 182, M + 98, 90, '#D9BFFF', 4) + meH(182, M - 50) + meH(166, M + 116) + meH(198, M + 118);
    // camino de los electrones
    var c = '#8FDBFF'; s += meQ('M66 ' + (M + 6) + 'Q92 ' + (M + 2) + ' 104 ' + (M + 12), 106, M + 13, 25, c, 3) + esfera(118, M + 17, 11, 'Na') + T(118, M + 21, 'PQ', 10.5, '#120E22') + meF(131, M + 18, 156, M + 20, c, 3) + meQ('M206 ' + (M + 62) + 'Q216 ' + (M + 86) + ' 228 ' + (M + 88), 230, M + 88, 0, c, 3) + esfera(244, M + 88, 11, 'Az') + T(244, M + 92, 'PC', 10.5, '#fff') + meQ('M256 ' + (M + 86) + 'Q278 ' + (M + 76) + ' 288 ' + (M + 40), 289, M + 36, -70, c, 3) + T(122, M - 12, 'e⁻', 15, c);
    s += esfera(332, M - 42, 11, 'Ho') + T(332, M - 38, 'Fd', 10.5, '#fff') + meQ('M308 ' + (M + 8) + 'Q322 ' + (M - 18) + ' 327 ' + (M - 32), 325, M - 34, -60, c, 3);
    s += mePr('M312 104C318 88 352 88 358 104C364 122 348 132 335 132C320 132 306 122 312 104Z', 'Ro', 'M322 100Q334 94 346 100') + meF(332, M - 56, 334, 144, c, 3) + T(262, 112, 'NADP⁺', 13.5, '#fff') + meQ('M284 108Q298 100 306 104', 309, 106, 25, '#fff', 2.8) + meQ('M360 104Q372 98 382 98', 385, 98, 0, '#FFB3D2', 2.8) + meP(409, 100, 'NADPH', '#FF8DBB', 12.5);
    // salida de ATP
    s += meLa(404, 142, meATP(0, 0, 1.05)) + T(364, 178, 'ADP + P', 11, '#FFC06B') + meQ('M362 184Q366 194 373 198', 376, 199, 25, '#FFC06B', 2.4) + meQ('M404 180V170', 404, 167, -90, '#FFE066', 2.8);
    s += meQ('M397 ' + (M + 108) + 'V' + (M + 70), 397, M + 66, -90, '#D9BFFF', 4) + meH(397, M + 122);
    // lumen
    s += meH2O(34, M + 134, 1.35) + meH2O(62, M + 146, 1.35) + T(48, M + 178, '2 H₂O', 15, '#9BDCFF') + meF(84, M + 138, 118, M + 138, '#fff', 3.6) + meQ('M28 ' + (M + 118) + 'Q22 ' + (M + 92) + ' 40 ' + (M + 80), 43, M + 79, -30, c, 3) + T(16, M + 96, 'e⁻', 14, c) + meO2(146, M + 160, 1.3) + T(146, M + 186, 'O₂', 16, '#FFB3BC') + meQ('M164 ' + (M + 164) + 'Q190 ' + (M + 172) + ' 196 ' + (M + 190), 197, M + 194, 80, '#FFB3BC', 2.8) + T(214, M + 208, 'sale de la hoja', 12, '#FFB3BC', 'start');
    s += [[50, 74], [58, 72], [52, 81], [60, 80]].map(function (p) { return esfera(p[0], M + p[1], 4, 'Ro'); }).join('') + T(80, M + 90, 'Mn²⁺', 11.5, '#FFB3D2') + [[26, 16], [26, 34], [84, 34], [273, 16], [331, 34], [273, 34]].map(function (p) { return esfera(p[0] + 1, M + p[1], 3, 'Ve'); }).join('');
    // en movimiento: luz, electrones, H⁺, agua y O₂
    var ru = 'Q92 ' + (M + 2) + ' 118 ' + (M + 17) + 'L176 ' + (M + 22) + 'L206 ' + (M + 62) + 'Q216 ' + (M + 86) + ' 244 ' + (M + 88) + 'Q278 ' + (M + 76) + ' 288 ' + (M + 40) + 'L302 ' + (M + 20) + 'Q322 ' + (M - 18) + ' 332 ' + (M - 42) + 'L334 122';
    s += [0, 2, 4, 6].map(function (b) { return meFl('M55 ' + (M + 20) + ru, meE(), 8, b); }).join('') + meFl('M38 ' + (M + 128) + 'Q22 ' + (M + 92) + ' 50 ' + (M + 78), meE(), 2.4) + [0, .8].map(function (b) { return meFl('M50 56L60 ' + (M - 24), meLuz(), 1.6, b) + meFl('M62 44L250 128L300 ' + (M - 20), meLuz(), 2, b); }).join('') + meFl('M182 ' + (M - 50) + 'V' + (M + 118), meH(0, 0), 2.6) + meFl('M182 ' + (M - 50) + 'V' + (M + 118), meH(0, 0), 2.6, 1.3) + [0, .9].map(function (b) { return meFl('M397 ' + (M + 122) + 'V' + (M - 24), meH(0, 0), 2, b); }).join('') + meFl('M146 ' + (M + 160) + 'Q190 ' + (M + 172) + ' 200 ' + (M + 226), meO2(0, 0, 1), 3) + meFl('M62 ' + (M + 140) + 'H132', meH(0, 0, 7), 2.4, 1.2) + meFl('M345 108Q372 98 420 98', meBri('#FF8DBB'), 2.2);
    s += [[138, 134], [222, 128], [252, 118], [238, 152], [274, 146], [290, 122], [320, 116], [312, 146], [344, 134], [350, 160], [380, 150], [418, 146], [410, 172], [294, 170], [328, 178], [262, 176]].map(function (p) { return meH(p[0], M + p[1]); }).join('')  + T(424, 520, 'LUMEN: muchos H⁺', 13, '#9BDCFF', 'end') + T(176, 24, 'ESTROMA', 13, '#B5F08A') + T(176, 40, 'pocos H⁺', 11.5, '#B5F08A');
    return recorta(svg(s + L(N, 0, 92, 128, 40, M - 26) + L(N, 1, 66, 476, 100, M + 144) + L(N, 2, 158, 178, 166, M - 18) + L(N, 3, 252, 146, 280, M - 26) + L(N, 4, 326, 66, 334, 94) + L(N, 5, 372, 482, 386, M + 44), H, 'Membrana del tilacoide con los fotosistemas, el citocromo b6f, la NADP reductasa y la ATP sintasa'));
  };
  LAM.calvin = function (N) {
    var H = 514, x0 = 220, y0 = 238, r = 122, s = euDefs() + R(0, 0, 440, H, 14, '#123018') + '<g transform="translate(0 32)">' + C(x0, y0, r + 26, '#0F4020', ' fill-opacity=".7"');
    function pt(a, q) { a = a * Math.PI / 180; return [x0 + (q || r) * Math.cos(a), y0 + (q || r) * Math.sin(a)]; }
    var mv = ''; function arco(a, b, c, h, t, d0) { var p = pt(a), q = pt(b), d = 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); mv += meFl(d, h, t, d0) + meFl(d, h, t, d0 + t / 2); return meQ(d, +q[0].toFixed(1), +q[1].toFixed(1), b + 94, c, 6); }
    s += arco(-122, -34, '#C6E000', meC(0, 0, 3, 1, 0, 6), 4, 0) + arco(4, 66, '#FF8DBB', meC(0, 0, 3, 1, 0, 6), 4, .6) + arco(108, 206, '#FFB347', meC(0, 0, 5, 1, 0, 5), 4, 1.2);
    // CO₂ que entra y RuBisCO
    s += [[196, 24], [232, 20], [214, 40]].map(function (p) { return meCO2(p[0], p[1], .95); }).join('') + T(256, 32, '3 CO₂', 15, '#fff', 'start') + meF(214, 54, 216, 82, '#fff', 3.6);
    s += mv + [[198, 92], [220, 87], [243, 92], [198, 138], [220, 143], [243, 138]].map(function (p) { return esfera(p[0], p[1], 9, 'Ro'); }).join('') + E(221, 115, 42, 26, '#1D0F38') + [[196, 106], [221, 101], [246, 106], [196, 125], [246, 125], [221, 129]].map(function (p) { return esfera(p[0], p[1], 16, 'Mo'); }).join('') + D('M212 108Q221 126 230 108Z', '#33156F', '#D9BFFF', 1.5) + [0, 1, 2].map(function (i) { return meFl('M' + [196, 232, 214][i] + ' ' + [24, 20, 40][i] + 'L216 70L221 110', meCO2(0, 0, .85), 3, i); }).join('') + meFl('M280 252Q318 264 334 274', pnFos(0, 0, 8), 2.4) + meFl('M388 292Q350 304 334 304', meBri('#FF8DBB'), 2.4, 1) + meFl('M160 268Q128 284 112 290', pnFos(0, 0, 8), 2.4, .6) + meFl('M296 370Q330 388 390 398', meC(0, 0, 3, 1, 0, 6), 3.4);
    // moléculas
    s += meC(96, 142, 5, 1, 1, 8.5) + T(96, 122, '3 RuBP (5C)', 14, '#9BDCFF');
    s += meC(350, 196, 3, 1, 0, 9.5) + T(354, 224, '6 de PGA (3C)', 14, '#9BDCFF');
    s += meC(252, 366, 3, 1, 0, 9.5) + T(212, 384, '6 de G3P (3C)', 13.5, '#9BDCFF', 'end');
    // energía
    s += meATP(280, 252, .92) + T(280, 282, '6 ATP', 13, '#FFE066') + meQ('M302 258Q318 264 326 270', 329, 272, 25, '#FFE066', 2.6) + meP(388, 292, '6 NADPH', '#FF8DBB', 12) + meQ('M354 300Q348 304 342 304', 339, 304, 180, '#FF8DBB', 2.6);
    s += meATP(160, 268, .92) + T(160, 298, '3 ATP', 13, '#FFE066') + meQ('M142 276Q128 284 120 288', 117, 289, 155, '#FFE066', 2.6);
    // salida
    s += meQ('M300 372Q330 388 344 398', 347, 400, 35, '#7BE03A', 5) + meC(384, 398, 3, 1, 0, 8.5) + T(330, 434, 'glucosa, almidón, sacarosa', 13, '#D5F7A8') + T(60, 398, '5 de G3P', 13, '#FFC06B') + T(60, 414, 'siguen', 13, '#FFC06B') + T(220, 208, 'ESTROMA', 13, '#B5F08A') + T(220, 225, '3 vueltas', 12, '#B5F08A');
    return recorta(svg(s + L(N, 0, 336, 128, 296, 142) + L(N, 1, 96, 64, 190, 106) + L(N, 2, 384, 336, 324, 304) + L(N, 3, 176, 428, 312, 378) + L(N, 4, 78, 334, 112, 298) + '</g>', H, 'Ciclo de Calvin: fijación, reducción y regeneración'));
  };
  LAM.plantasc = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 200, 150, 0, '#123018');
    function cel(x, y, w, h, t) { return D(euR(x, y, w, h, 12), '#33663A', '#B9E07A', 4) + D(euR(x + 4, y + 4, w - 8, h - 8, 9), 0, '#16380A', 1.2) + [[14, 15, 20], [w - 14, 15, -20], [13, h - 26, 70], [w - 13, h - 26, -70]].map(function (p) { return G('translate(' + (x + p[0]) + ' ' + (y + p[1]) + ') rotate(' + p[2] + ')', E(0, 0, 7.5, 4.5, 'url(#lxVb)', ' stroke="#16380A" stroke-width="1.2"') + D('M-3 -2V2M1 -2V2', 0, '#D5F7A8', 1.2)); }).join('') + T(x + w / 2, y + h - 7, t, 11.5, '#D5F7A8'); }
    function calv(x, y, r) { return E(x, y, r, r, '#0F4020', ' stroke="#0A0D20" stroke-width="6"') + meGi(E(x, y, r, r, 'none', ' stroke="#C6E000" stroke-width="4" stroke-dasharray="' + (r * 1.57 - 6).toFixed(1) + ' 6"'), x, y, 6) + T(x, y + 4.5, 'Calvin', 12, '#fff'); }
    if (k === 0) s += cel(36, 34, 128, 108, 'célula del mesófilo') + calv(100, 86, 27) + meCO2(100, 13, .9) + T(118, 18, 'CO₂', 12.5, '#fff', 'start') + meF(100, 24, 100, 50, '#fff', 3) + T(146, 92, '3C  ', 15, '#9BDCFF') + meFl('M100 13V84', meCO2(0, 0, .75), 2.6) + meFl('M100 13V84', meCO2(0, 0, .75), 2.6, 1.3) + meFl('M120 86H146', meC(0, 0, 3, 0, 0, 5), 2.6, .8);
    if (k === 1) s += cel(8, 34, 88, 108, 'mesófilo') + cel(104, 34, 88, 108, 'vaina') + calv(150, 98, 24) + meCO2(52, 13, .9) + T(70, 18, 'CO₂', 12.5, '#fff', 'start') + meF(52, 24, 52, 52, '#fff', 3) + meC(52, 66, 4, 0, 0, 8) + T(52, 92, '4C', 15, '#9BDCFF') + meF(80, 72, 126, 58, '#FFB347', 3) + T(150, 53, 'CO₂', 13, '#fff') + meF(150, 57, 150, 70, '#fff', 2.4) + meFl('M52 13V62', meCO2(0, 0, .75), 2.8) + meFl('M56 68L140 52', meC(0, 0, 4, 0, 0, 5), 2.8, 1) + meFl('M150 50V92', meCO2(0, 0, .6), 2.8, 2);
    if (k === 2) s += D('M0 0H100V150H0Z', '#1C1740') + D('M100 0H200V150H100Z', '#123A5C') + cel(8, 34, 84, 108, 'noche') + cel(108, 34, 84, 108, 'día') + D('M22 8A9 9 0 1 0 32 20A8 8 0 0 1 22 8Z', '#FFF6C2') + C(187, 14, 8, 'url(#lxOr)') + meCO2(60, 13, .85) + meF(60, 22, 56, 48, '#fff', 3) + E(50, 88, 30, 26, 'url(#euA)', ' stroke="#BDEBFF" stroke-width="1.5"') + meC(50, 84, 4, 0, 0, 7) + T(50, 105, 'malato', 11.5, '#fff') + meF(82, 76, 126, 58, '#FFB347', 3) + T(150, 53, 'CO₂', 13, '#fff') + meF(150, 57, 150, 70, '#fff', 2.4) + calv(150, 98, 24) + [[47, 34], [74, 34], [142, 34], [157, 34]].map(function (p) { return E(p[0], p[1], 8, 5, '#A8E05B', ' stroke="#16380A" stroke-width="1.6"'); }).join('') + T(140, 21, 'estoma cerrado', 10, '#D5F7A8') + meFl('M60 13L52 72', meCO2(0, 0, .7), 2.8) + meFl('M56 84L140 54', meC(0, 0, 4, 0, 0, 5), 2.8, 1) + meFl('M150 50V92', meCO2(0, 0, .6), 2.8, 2);
    return meCel(s, 200, 150, N[k]);
  };
  LAM.glucolisis = function (N) {
    var P = 83.6, y0 = 30, H = y0 + P * 9 + 34, X = 262, i, mg = '', s = euDefs() + R(0, 0, 440, H, 14, '#1C1740') + D('M0 0H440V' + (y0 + P * 4 + 26) + 'H0Z', '#2A1208') + D('M0 ' + (y0 + P * 4 + 26) + 'H440V' + H + 'H0Z', '#123018');
    function y(k) { return y0 + k * P; }
    function nom(k, t) { return T(X + 74, y(k) + 4.5, t, 13, '#fff', 'start'); }
    function baja(k, c) { var a = y(k) + 19, b = y(k + 1) - (k === 6 || k === 7 ? 34 : 21), m = y(k) + P / 2; return meEnz(X, m, 1.15, k < 4 ? 'Na' : 'Hj') + meF(X, a, X, b, c || '#fff', 4) + meFl('M' + X + ' ' + a + 'V' + b, meBri('#fff'), 2, k * .22); }
    function lado(k, a, b, ca, cb) { var m = y(k) + P / 2; var rt = 'M' + (X + 46) + ' ' + (m - 15) + 'Q' + (X + 4) + ' ' + m + ' ' + (X + 42) + ' ' + (m + 13); mg += a === 'ATP' ? meFl('M' + (X + 62) + ' ' + (m - 14) + 'Q' + (X + 10) + ' ' + (m - 6) + ' ' + (k ? X - 58 : X + 58) + ' ' + y(k + 1), pnFos(0, 0, 8), 2.8) : b === 'ATP' ? meFl('M' + (k === 5 ? X - 34 : X) + ' ' + (y(k) - (k === 8 ? 16 : 0)) + 'Q' + (X + 4) + ' ' + m + ' ' + (X + 62) + ' ' + (m + 16), pnFos(0, 0, 8), 2.8) : meFl(rt, meE(), 2.4); return D('M' + (X + 46) + ' ' + (m - 15) + 'Q' + (X + 4) + ' ' + m + ' ' + (X + 42) + ' ' + (m + 13), 0, '#0A0D20', 6) + D('M' + (X + 46) + ' ' + (m - 15) + 'Q' + (X + 4) + ' ' + m + ' ' + (X + 42) + ' ' + (m + 13), 0, cb, 3) + punta(X + 45, m + 14, 22, cb) + (a === 'ATP' ? meLa(X + 72, m - 14, meATP(0, 0, .82)) : T(X + 52, m - 11, a, 12.5, ca, 'start')) + (b === 'ATP' ? meLa(X + 76, m + 16, meATP(0, 0, .82)) : b === 'NADH' ? meP(X + 80, m + 15, b, '#FF8DBB', 12) : T(X + 56, m + 19, b, 12.5, cb, 'start')); }
    for (i = 0; i < 9; i++) s += baja(i, i < 4 ? '#FFB347' : '#7BE03A');
    s += meC(X, y(0), 6, 0, 0, 9, 'OH,OH,OH,OH,OH,OH') + nom(0, 'glucosa') + meC(X, y(1), 6, 0, 1, 9, 'OH,OH,OH,OH,OH,HH') + nom(1, 'glucosa-6-P') + meC(X, y(2), 6, 0, 1, 9, 'OH,O-,OH,OH,OH,HH') + nom(2, 'fructosa-6-P') + meC(X, y(3), 6, 1, 1, 9, 'HH,O-,OH,OH,OH,HH') + nom(3, 'fru-1,6-biP');
    s += meF(X + 4, y(3) + 46, X + 104, y(4) - 14, '#FFB347', 4) + meC(X, y(4), 3, 0, 1, 9, 'OH,OH,HH') + meC(X + 126, y(4), 3, 1, 0, 9, 'HH,O-,OH') + meF(X + 78, y(4), X + 48, y(4), '#fff', 3) + T(X - 32, y(4) + 4.5, '2 × G3P', 13, '#fff', 'end') + T(X + 146, y(4) + 28, 'DHAP', 12, '#fff');
    s += [[5, '1,3-biPG', 1, 1], [6, '3-PG', 0, 1], [7, '2-PG', 0, 0], [8, 'PEP', 0, 0], [9, 'piruvato', 0, 0]].map(function (q) { var k = q[0]; return meC(X, y(k), 3, q[2], q[3], 9, ['O-,OH,HH', 'OO,OH,HH', 'OO,-H,OH', 'OO,-,HH', 'OO,O-,HH'][k - 5]) + (k === 7 || k === 8 ? D('M' + X + ' ' + (y(k) - 7) + 'V' + (y(k) - 14), 0, '#fff', 4) + pnFos(X, y(k) - 18, 8.5) : '') + T(X + 64, y(k) + 4.5, '2 × ' + q[1], 13, '#fff', 'start'); }).join('');
    s += lado(0, 'ATP', 'ADP', '#FFE066', '#FFC06B') + lado(2, 'ATP', 'ADP', '#FFE066', '#FFC06B') + lado(4, 'NAD⁺ + P', 'NADH', '#fff', '#FF8DBB').replace(/$/, '') + lado(5, 'ADP', 'ATP', '#FFC06B', '#FFE066') + lado(8, 'ADP', 'ATP', '#FFC06B', '#FFE066') + meQ('M' + (X + 4) + ' ' + (y(7) + P / 2 - 6) + 'Q' + (X + 24) + ' ' + (y(7) + P / 2 - 4) + ' ' + (X + 42) + ' ' + (y(7) + P / 2), X + 45, y(7) + P / 2 + 1, 8, '#9BDCFF', 3) + meH2O(X + 66, y(7) + P / 2 - 2, 1) + T(X + 82, y(7) + P / 2 + 5, 'H₂O ', 12.5, '#9BDCFF', 'start');
    s += T(14, 20, 'FASE DE GASTO: usa 2 ATP', 12.5, '#FFC06B', 'start') + T(14, H - 34, 'FASE DE GANANCIA', 12.5, '#B5F08A', 'start') + T(14, H - 17, 'da 4 ATP y 2 NADH', 12.5, '#B5F08A', 'start');
    return recorta(svg(s + mg + [0, 1, 2, 3, null, 4, 5, 6, 7, 8].map(function (p, k) { return p == null ? L(N, 4, 350, y(3) + 32, X + 68, y(4)) : L(N, k, 94, y(p) + P / 2, X - 3, y(p) + P / 2); }).join(''), H, 'Los diez pasos de la glucólisis, de glucosa a dos piruvatos'));
  };
  LAM.fermenta = function (N, _h, k) {
    k = k || 0; var s = R(0, 0, 280, 128, 0, k ? '#2A1208' : '#123A5C');
    s += meC(44, 46, 3, 0, 0, 10, 'OO,O-,HH') + T(44, 74, 'piruvato', 13, '#fff');
    if (k === 0) s += meF(76, 46, 156, 46, '#fff', 4) + meC(190, 46, 3, 0, 0, 10, 'OO,OH,HH') + T(190, 74, 'lactato', 13, '#fff') + meP(82, 16, 'NADH', '#FF8DBB', 12) + T(152, 21, 'NAD⁺', 13, '#fff') + D('M88 28Q114 58 140 28', 0, '#0A0D20', 6) + D('M88 28Q114 58 140 28', 0, '#FF8DBB', 3) + punta(142, 25, -52, '#FF8DBB') + T(158, 100, 'el NAD⁺ vuelve', 12, '#FFB3D2') + T(158, 116, 'a la glucólisis', 12, '#FFB3D2') + musculo(58, 104, .5) + meFl('M88 28Q114 58 142 24', meE(), 2.4) + meFl('M76 46H176', meBri('#FFE066'), 2.4, 1) +
      G('translate(246 66)', D('M-19 -28H19L14 32Q0 38 -14 32Z', 'url(#lxPi)', '#0A0D20', 2) + E(0, -28, 20, 6, '#fff', ' stroke="#0A0D20" stroke-width="2"') + D('M-16 -10H16L14 12H-14Z', '#1CB0F6') + T(0, 5, 'yogur', 11, '#fff'));
    else s += meF(72, 46, 104, 46, '#fff', 4) + meC(130, 46, 2, 0, 0, 10, 'OH,HH') + T(130, 74, 'acetaldehído', 12, '#fff') + meF(152, 46, 192, 46, '#fff', 4) + meC(216, 46, 2, 0, 0, 10, 'OH,HH') + T(216, 74, 'etanol', 13, '#fff') + meQ('M88 44Q88 28 88 26', 88, 24, -90, '#FF9CA6', 3) + meCO2(80, 12, .85) + T(97, 17, 'CO₂', 12.5, '#fff', 'start') + meP(152, 16, 'NADH', '#FF8DBB', 11) + T(214, 20, 'NAD⁺', 12.5, '#fff') + D('M156 26Q174 56 196 26', 0, '#0A0D20', 6) + D('M156 26Q174 56 196 26', 0, '#FF8DBB', 3) + punta(198, 23, -52, '#FF8DBB') +
      G('translate(68 104)', D('M-34 14C-42 -6 -26 -18 0 -18C26 -18 42 -6 34 14Z', 'url(#lxPp)', '#4A2A10', 2) + D('M-16 -12L-10 0M0 -14L6 -2M16 -11L22 0', 0, '#FFF0C4', 3)) + G('translate(200 104)', [[-26, 4, 12, 9], [-5, -3, 14, 11], [15, 7, 13, 10], [28, -4, 7, 6]].map(function (p) { return E(p[0], p[1], p[2], p[3], 'url(#lxPu)', ' stroke="#A9853A" stroke-width="1.8"') + E(p[0] + p[2] * .35, p[1] + 1, p[2] * .34, p[3] * .4, '#fff', ' fill-opacity=".6"') + C(p[0] - p[2] * .35, p[1] - 1, p[2] * .25, '#A06414'); }).join('')) + T(246, 125, 'levadura', 11, '#FFE7B0') + meFl('M156 26Q174 56 198 22', meE(), 2.4) + meFl('M50 46Q88 46 88 14', meCO2(0, 0, .7), 2.6, .6) + [[176, 0], [196, .7], [212, 1.4], [60, .4], [80, 1.1]].map(function (q) { return meFl('M' + q[0] + ' 102q5 -10 0 -18', C(0, 0, 3.4, '#fff', ' fill-opacity=".35" stroke="#fff" stroke-width="1.2"'), 2.2, q[1]); }).join('');
    return meCel(s, 280, 128, N[k]);
  };
  LAM.krebs = function (N) {
    var H = 606, s = euDefs() + R(0, 0, 440, H, 14, '#1C1740') + D('M0 78H440V' + H + 'H0Z', '#2A1208') + E(220, 392, 196, 212, '#5A3A1C', ' fill-opacity=".55"');
    var Q = [[330, 212], [358, 318], [358, 430], [316, 540], [124, 540], [82, 430], [82, 318], [110, 212]], cs = [6, 6, 5, 4, 4, 4, 4, 4];
    // entrada: piruvato → acetil-CoA
    s += T(12, 20, 'CITOSOL', 12, '#D9BFFF', 'start') + T(12, 102, 'MATRIZ', 12, '#FFC79A', 'start') + D('M0 70H440', 0, '#FF9A4D', 5) + D('M0 82H440', 0, '#FF9A4D', 5) + R(204, 62, 32, 28, 7, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="2"');
    s += meC(220, 26, 3, 0, 0, 10, 'OO,O-,HH') + T(256, 31, 'piruvato (3C)', 13.5, '#fff', 'start') + meF(220, 46, 220, 126, '#fff', 4) + meQ('M224 104Q250 104 262 104', 266, 104, 0, '#FF9CA6', 3) + meCO2(290, 104, 1) + T(310, 109, 'CO₂', 13.5, '#fff', 'start') + meQ('M216 104Q190 104 176 104', 172, 104, 180, '#FF8DBB', 3) + meP(140, 104, 'NADH', '#FF8DBB', 12.5);
    s += meC(206, 146, 2, 0, 0, 10, 'HH,O-') + D('M224 146H234', 0, '#fff', 4) + meP(254, 146, 'CoA', '#7BE03A', 13) + T(220, 176, 'acetil-CoA (2C)', 14, '#D5F7A8') + meF(220, 184, 220, 206, '#D5F7A8', 4);
    // flechas del ciclo
    s += meQ('M160 208Q220 224 270 212', 274, 211, -12, '#FFB347', 5) + meF(346, 254, 354, 296, '#FFB347', 5) + meF(360, 360, 360, 408, '#FFB347', 5) + meQ('M354 472Q350 500 334 516', 331, 519, 132, '#FFB347', 5) + meF(258, 546, 186, 546, '#FFB347', 5) + meQ('M106 516Q90 500 86 476', 85, 472, -98, '#FFB347', 5) + meF(80, 408, 80, 362, '#FFB347', 5) + meF(86, 296, 96, 256, '#FFB347', 5);
    s += Q.map(function (p, k) { return meC(p[0], p[1], cs[k], 0, 0, 9); }).join('');
    // lo que sale
    function sal(d, x, y, g, c) { return meQ(d, x, y, g, c, 3); }
    s += sal('M354 384Q320 390 296 378', 293, 376, -155, '#FF8DBB') + meP(264, 370, 'NADH', '#FF8DBB', 12.5) + sal('M354 392Q330 402 316 402', 312, 402, 180, '#FF9CA6') + meCO2(290, 402, 1) + T(262, 407, 'CO₂', 13, '#fff');
    s += sal('M344 500Q318 492 290 490', 287, 490, 182, '#FF8DBB') + meP(258, 489, 'NADH', '#FF8DBB', 12.5) + sal('M338 512Q316 516 304 516', 300, 516, 180, '#FF9CA6') + meCO2(280, 516, 1) + T(252, 521, 'CO₂', 13, '#fff');
    s += sal('M222 543Q222 536 216 532', 213, 530, -140, '#FFE066') + meLa(200, 508, meATP(0, 0, 1, 'GTP')) + sal('M94 494Q118 490 136 486', 139, 485, -12, '#C6E000') + meP(170, 478, 'FADH₂', '#C6E000', 12.5) + meH2O(144, 384, 1.05) + T(160, 390, 'H₂O ', 13, '#9BDCFF', 'start') + sal('M130 386Q104 386 90 386', 86, 386, 180, '#9BDCFF') + sal('M90 276Q116 282 128 292', 131, 294, 38, '#FF8DBB') + meP(158, 306, 'NADH', '#FF8DBB', 12.5);
    var vu = 'M110 212Q220 236 330 212L358 318V430Q352 510 316 540H124Q88 510 82 430V318Z';
    s += euMito(218, 440, .74, 0) + [0, 2.5, 5, 7.5].map(function (b) { return meFl(vu, meBri('#FFE066'), 10, b); }).join('') + meFl('M220 26V140', meC(0, 0, 3, 0, 0, 6), 3) + meFl('M220 150V216', meC(0, 0, 2, 0, 0, 6), 3, 1.5) + [['M224 104H306', 0], ['M354 392Q330 402 270 402', 1], ['M338 512Q316 516 258 516', 2]].map(function (q) { return meFl(q[0], meCO2(0, 0, .8), 3, q[1]); }).join('') + [['M216 104H140', .5], ['M354 384Q320 390 264 370', 1.3], ['M344 500Q318 492 258 489', 2.1], ['M90 276Q116 282 158 306', .9]].map(function (q) { return meFl(q[0], meE(), 3, q[1]); }).join('') + meFl('M94 494Q118 490 170 478', meE(), 3, 1.7) + meFl('M144 384H84', meH2O(0, 0, .8), 3, .4);
    s += T(230, 264, 'Por cada vuelta', 13.5, '#fff') + T(222, 280, '2 CO₂ · 3 NADH', 12.5, '#FFC79A') + T(232, 326, '1 FADH₂ · 1 GTP', 12.5, '#FFC79A').replace('x="232" y="326"', 'x="222" y="297"');
    return recorta(svg(s + Q.map(function (p, k) { return L(N, k, p[0], p[1] + 27 + (k === 3 || k === 4 ? 6 : 0)); }).join(''), H, 'Ciclo de Krebs: de acetil-CoA y oxalacetato a citrato y sus ocho pasos'));
  };
  LAM.cadenaresp = function (N) {
    var H = 605, M = 312, s = euDefs() + R(0, 0, 440, H, 14, '#161028') + D('M0 118H440V' + (M + 34) + 'H0Z', '#5A3A1C') + D('M0 ' + (M + 34) + 'H440V' + H + 'H0Z', '#2A1208'), hu = [[22, 78], [96, 136], [176, 228], [272, 326], [372, 416]];
    // dónde ocurre
    s += D('M250 66L6 118M262 66L434 118', 0, '#fff', 1.5, ' stroke-opacity=".45"') + euMito(220, 48, 1.55, 0) + R(246, 52, 20, 16, 3, 'none', ' stroke="#fff" stroke-width="2.5"') + T(14, 136, 'ESPACIO INTERMEMBRANA', 12.5, '#FFE2C4', 'start') + T(14, H - 14, 'MATRIZ', 12.5, '#FFC79A', 'start');
    s += euBic(8, M, 31, 14.2, 0, function (i) { var x = 8 + i * 14.2; return hu.some(function (h) { return x > h[0] - 7 && x < h[1] + 7; }); });
    s += mePr('M24 ' + (M - 16) + 'C30 ' + (M - 32) + ' 70 ' + (M - 32) + ' 76 ' + (M - 16) + 'L78 ' + (M + 66) + 'L70 ' + (M + 118) + 'C64 ' + (M + 130) + ' 36 ' + (M + 130) + ' 30 ' + (M + 118) + 'L22 ' + (M + 66) + 'Z', 'Mo', 'M34 ' + (M - 18) + 'Q50 ' + (M - 24) + ' 66 ' + (M - 18)) + T(50, M + 44, 'I', 20, '#fff');
    s += mePr('M98 ' + (M + 18) + 'C104 ' + (M + 6) + ' 128 ' + (M + 6) + ' 134 ' + (M + 18) + 'L140 ' + (M + 84) + 'C132 ' + (M + 98) + ' 100 ' + (M + 98) + ' 94 ' + (M + 84) + 'Z', 'Ve', 'M106 ' + (M + 18) + 'Q116 ' + (M + 12) + ' 126 ' + (M + 18)) + T(117, M + 62, 'II', 20, '#fff');
    s += mePr('M178 ' + (M - 16) + 'C184 ' + (M - 34) + ' 220 ' + (M - 34) + ' 226 ' + (M - 16) + 'L228 ' + (M + 82) + 'C222 ' + (M + 100) + ' 182 ' + (M + 100) + ' 176 ' + (M + 82) + 'Z', 'Ro', 'M188 ' + (M - 18) + 'Q202 ' + (M - 25) + ' 216 ' + (M - 18)) + T(202, M + 52, 'III', 20, '#fff');
    s += mePr('M274 ' + (M - 16) + 'C280 ' + (M - 34) + ' 318 ' + (M - 34) + ' 324 ' + (M - 16) + 'L326 ' + (M + 78) + 'C320 ' + (M + 96) + ' 278 ' + (M + 96) + ' 272 ' + (M + 78) + 'Z', 'Na', 'M284 ' + (M - 18) + 'Q298 ' + (M - 25) + ' 314 ' + (M - 18)) + T(299, M + 48, 'IV', 20, '#fff') + meSint(394, M + 24, 1.05, 1);
    // móviles y electrones
    var c = '#8FDBFF'; s += esfera(156, M + 26, 12, 'Or') + T(156, M + 31, 'Q', 14, '#3A2400') + esfera(250, M - 24, 12, 'Ho') + T(250, M - 19.5, 'c', 15, '#fff') + meQ('M66 ' + (M + 26) + 'Q86 ' + (M - 6) + ' 138 ' + (M + 12), 141, M + 13, 25, c, 3) + meF(130, M + 32, 140, M + 29, c, 3) + meF(170, M + 24, 186, M + 20, c, 3) + meQ('M214 ' + (M + 6) + 'Q222 ' + (M - 22) + ' 232 ' + (M - 24), 235, M - 24, 0, c, 3) + meQ('M264 ' + (M - 24) + 'Q280 ' + (M - 18) + ' 286 ' + (M + 6), 287, M + 10, 78, c, 3) + T(166, M - 10, 'e⁻', 15, c);
    // H⁺
    s += [[50, '4 H⁺'], [202, '4 H⁺'], [299, '2 H⁺']].map(function (q, i) { var x = q[0] + [-14, 0, 14][i]; return meF(x, M + 22, x, M - 58, '#FFE066', 4) + T(x + (i === 2 ? 20 : -14), M - 44, q[1], 13, '#FFE066', i === 2 ? 'start' : 'end'); }).join('').replace('x="22" y="' + (M - 44) + '" text-anchor="end"', 'x="30" y="' + (M - 44) + '" text-anchor="end"') + meF(394, M - 62, 394, M - 16, '#FFE066', 4);
    s += [[20, 222], [100, 236], [124, 218], [128, 248], [158, 226], [228, 232], [286, 236], [392, 222], [372, 232], [418, 222], [420, 246], [372, 256], [100, 262], [420, 196], [18, 196]].map(function (p) { return meH(p[0], p[1]); }).join('');
    s += [[40, 100], [46, 84], [56, 68], [60, 12]].map(function (p) { return esfera(p[0], M + p[1], 4.4, 'Or'); }).join('') + [[190, 70], [212, 74]].map(function (p) { return esfera(p[0], M + p[1], 5, 'Ho'); }).join('') + [[286, 66], [312, 66]].map(function (p) { return esfera(p[0], M + p[1], 5, 'Az'); }).join('') + [[110, 78], [126, 74]].map(function (p) { return esfera(p[0], M + p[1], 4.2, 'Or'); }).join('');
    // en movimiento: electrones, H⁺, O₂, agua y ATP
    var rc = 'L202 ' + (M + 20) + 'Q222 ' + (M - 22) + ' 250 ' + (M - 24) + 'Q280 ' + (M - 18) + ' 290 ' + (M + 10) + 'L299 ' + (M + 84);
    s += [0, 2.3, 4.6].map(function (b) { return meFl('M38 ' + (M + 140) + 'L46 ' + (M + 84) + 'L66 ' + (M + 26) + 'Q86 ' + (M - 6) + ' 156 ' + (M + 26) + rc, meE(), 7, b); }).join('') + meFl('M128 ' + (M + 112) + 'L120 ' + (M + 74) + 'L156 ' + (M + 26) + rc, meE(), 6, 1.2) + [[36, 0], [36, 1.3], [202, .5], [202, 1.8], [313, .9]].map(function (q) { return meFl('M' + q[0] + ' ' + (M + 60) + 'V' + (M - 72), meH(0, 0), 2.6, q[1]); }).join('') + [0, .8].map(function (b) { return meFl('M394 ' + (M - 74) + 'V' + (M + 72), meH(0, 0), 2, b); }).join('') + meFl('M252 ' + (M + 132) + 'Q272 ' + (M + 104) + ' 292 ' + (M + 90), meO2(0, 0, .9), 3) + meFl('M306 ' + (M + 90) + 'Q326 ' + (M + 112) + ' 326 ' + (M + 146), meH2O(0, 0, 1.1), 3, 1.5);
    // lo que entra y sale
    s += meP(34, M + 158, 'NADH', '#FF8DBB', 12.5) + T(50, M + 196, 'NAD⁺', 13.5, '#fff') + meF(34, M + 148, 40, M + 134, '#FF8DBB', 3) + meQ('M62 ' + (M + 130) + 'Q82 ' + (M + 160) + ' 74 ' + (M + 184), 73, M + 187, 105, '#fff', 2.6) + meP(144, M + 132, 'FADH₂', '#C6E000', 12.5) + meF(132, M + 120, 126, M + 104, '#C6E000', 3) + T(180, M + 180, 'FAD', 13.5, '#fff') + meQ('M136 ' + (M + 94) + 'Q190 ' + (M + 112) + ' 182 ' + (M + 158), 181, M + 162, 100, '#fff', 2.6);
    s += meO2(252, M + 132, 1.25) + T(252, M + 158, '½ O₂ + 2 H⁺', 12.5, '#FFB3BC') + meQ('M262 ' + (M + 118) + 'Q272 ' + (M + 104) + ' 284 ' + (M + 98), 287, M + 96, -28, '#FFB3BC', 3) + meQ('M310 ' + (M + 96) + 'Q326 ' + (M + 112) + ' 326 ' + (M + 128), 326, M + 131, 90, '#9BDCFF', 3) + meH2O(326, M + 146, 1.3) + T(326, M + 176, 'H₂O ', 15, '#9BDCFF');
    s += meF(394, M + 128, 394, M + 146, '#FFE066', 3.4) + meLa(394, M + 178, meATP(0, 0, 1.35)) + T(392, M + 256, 'ADP + P → ATP', 12, '#FFC06B');
    return recorta(svg(s + L(N, 0, 64, 164, 62, M - 22) + L(N, 1, 110, M + 222, 102, M + 84) + L(N, 2, 132, 196, 156, M + 16) + L(N, 3, 206, 164, 202, M - 26) + L(N, 4, 274, 196, 252, M - 34) + L(N, 5, 374, 164, 310, M - 24) + L(N, 6, 330, M + 224, 380, M + 92), H, 'Cadena respiratoria en la membrana interna de la mitocondria, con la ATP sintasa'));
  };
  LAM.integra = function (N) {
    var H = 474, s = euDefs() + R(0, 0, 440, H, 14, '#1C1740') + D('M0 0H440V176H0Z', '#123A5C') + D('M0 176H440V' + H + 'H0Z', '#2A1208') + D('M0 176H440', 0, '#FF9A4D', 4);
    // alimentos
    s += papaDib(54, 38, .34) + G('translate(106 42)', D('M-20 10C-24 -6 -14 -14 0 -14C14 -14 24 -6 20 10Z', 'url(#lxPp)', '#4A2A10', 2) + D('M-9 -9L-5 0M2 -10L6 -1', 0, '#FFF0C4', 2.6));
    s += G('translate(220 38)', D('M0 -28C14 -28 24 -2 24 10A24 22 0 0 1 -24 10C-24 -2 -14 -28 0 -28Z', 'url(#lxHk)', '#0A0D20', 2) + D('M0 -20C10 -20 17 0 17 10A17 16 0 0 1 -17 10C-17 0 -10 -20 0 -20Z', 'url(#lxCv)') + esfera(0, 11, 9, 'Tr'));
    s += G('translate(360 38)', D('M-34 0C-20 -20 12 -20 26 0C12 20 -20 20 -34 0Z', 'url(#lxVa)', '#0A0D20', 2) + D('M22 0L42 -14V14Z', 'url(#lxAz)', '#0A0D20', 2) + C(-20, -4, 3, '#0A0D20') + D('M-8 -10Q0 0 -8 10M4 -10Q12 0 4 10', 0, '#fff', 2, ' stroke-opacity=".7"'));
    // unidades
    s += HX3(66, 116, 12, AZ) + HX3(90, 116, 12, AZ) + T(78, 146, 'glucosa', 13, '#9BDCFF') + cola(zig(185, 114, 8, 10, 5), 6) + T(220, 146, 'ácidos grasos', 13, '#FFD86B') + esfera(340, 116, 10, 'Ro') + esfera(362, 116, 10, 'Ve') + esfera(384, 116, 10, 'Or') + T(362, 146, 'aminoácidos', 13, '#FFD6E8');
    // hacia acetil-CoA
    s += meF(78, 154, 78, 196, '#8FDBFF', 4) + meC(78, 212, 3, 0, 0, 9) + T(78, 238, 'piruvato', 13, '#fff') + meF(108, 218, 158, 240, '#8FDBFF', 4) + meF(220, 154, 220, 222, '#FFD86B', 4) + T(228, 200, 'β-oxidación', 12.5, '#FFD86B', 'start') + meQ('M362 154Q362 214 288 240', 284, 242, 160, '#FF8DBB', 4) + meQ('M378 154Q392 180 396 200', 397, 203, 75, '#C6E000', 3) + T(398, 224, 'urea', 14, '#C6E000');
    s += E(220, 252, 62, 26, '#5A3A1C', ' stroke="#7BE03A" stroke-width="3"') + meC(196, 252, 2, 0, 0, 10) + D('M214 252H226', 0, '#fff', 4) + meP(246, 252, 'CoA', '#7BE03A', 13);
    // Krebs
    s += meF(220, 282, 220, 306, '#D5F7A8', 4) + E(220, 372, 52, 52, '#5A3A1C', ' stroke="#0A0D20" stroke-width="14"') + C(220, 372, 52, 'none', ' stroke="#8A4200" stroke-width="9"') + meGi(D('M220 320A52 52 0 0 1 265 346M272 372A52 52 0 0 1 246 417M220 424A52 52 0 0 1 175 398M168 372A52 52 0 0 1 194 327', 0, '#FFB347', 8) + punta(268.5, 352, 60, '#FFB347') + punta(240, 420.5, 150, '#FFB347') + punta(171.5, 392, 240, '#FFB347') + punta(200, 323.500, 330, '#FFB347'), 220, 372, 8) + T(220, 369, 'Krebs', 17, '#fff') + T(220, 387, 'matriz', 12, '#FFC79A') + meQ('M168 392Q140 402 118 402', 114, 402, 180, '#FF9CA6', 3) + meCO2(90, 402, 1.1) + T(90, 428, '2 CO₂', 13.5, '#fff');
    s += [0, 1.6].map(function (b) { return meFl('M78 116V212L190 248', HX3(0, 0, 8, AZ), 3.6, b) + meFl('M220 116V248', esfera(0, 0, 7, 'Tr'), 3.2, b + .3) + meFl('M362 116Q362 214 262 248', esfera(0, 0, 8, b ? 'Ve' : 'Ro'), 3.6, b + .6); }).join('') + meFl('M384 116Q396 180 398 216', meBri('#C6E000'), 2.6) + meFl('M220 256V318', meC(0, 0, 2, 0, 0, 6), 2.4) + meFl('M168 392Q140 402 84 402', meCO2(0, 0, .9), 3) + meFl('M276 360L350 346H398', meE(), 3) + meFl('M276 360L350 346H398', meE(), 3, 1.5);
    // cadena
    s += meF(276, 360, 318, 348, '#FF8DBB', 4) + meP(298, 326, 'NADH', '#FF8DBB', 12) + meP(306, 388, 'FADH₂', '#C6E000', 12) + D('M334 316H434M334 372H434', 0, '#FF9A4D', 4) + [[350, 'Mo'], [374, 'Ro'], [398, 'Na']].map(function (q) { return R(q[0] - 9, 318, 18, 52, 7, 'url(#lx' + q[1] + ')', ' stroke="#0A0D20" stroke-width="1.8"'); }).join('') + meSint(422, 344, .55, 1) + meF(420, 398, 412, 418, '#FFE066', 3.4) + meLa(396, 438, meATP(0, 0, 1.3)) + meH2O(342, 408, 1.05) + T(342, 434, 'H₂O ', 13, '#9BDCFF') + meF(352, 376, 346, 394, '#9BDCFF', 3);
    return recorta(svg(s + L(N, 0, 78, 82) + L(N, 1, 220, 82) + L(N, 2, 362, 82) + L(N, 3, 76, 278, 160, 256) + L(N, 4, 92, 456, 184, 412) + L(N, 5, 284, 456, 338, 374), H, 'Glúcidos, lípidos y proteínas llegan al acetil-CoA, al ciclo de Krebs y a la cadena respiratoria'));
  };
  LAM.hojafoto = function (N) {
    var H = 706, s = euDefs() + R(0, 0, 440, H, 14, '#0B1630') + D('M0 0H440V252H0Z', '#123A5C') + D('M0 252H440V' + H + 'H0Z', '#1C1740'), i, x;
    // corte de la hoja
    s += D('M60 30Q250 16 440 26V34Q250 24 60 38Z', '#FFF6C2') + D('M60 38Q250 24 440 34V54Q250 46 60 58Z', '#6BA82E', '#16380A', 2) + D('M60 58Q250 46 440 54V206Q250 214 60 206Z', '#33663A');
    for (i = 0; i < 8; i++) { x = 66 + i * 47; s += D('M' + (x + 23) + ' ' + (36 + Math.abs(i - 4) * 1.2) + 'v16', 0, '#16380A', 2) + D(euR(x, 60, 42, 72, 13), '#7FC24A', '#16380A', 2) + E(x + 21, 96, 11, 24, '#C9F0FF', ' fill-opacity=".55"') + [[8, 72], [21, 68], [34, 74], [8, 92], [35, 94], [8, 112], [34, 114], [21, 124]].map(function (p) { return E(x + p[0], p[1], 4.6, 3.2, 'url(#lxVb)', ' stroke="#16380A" stroke-width=".8"'); }).join(''); }
    s += [[88, 160, 19, 14], [128, 178, 18, 15], [170, 156, 20, 13], [330, 160, 20, 14], [414, 156, 20, 15], [392, 184, 15, 12], [90, 192, 14, 9], [196, 184, 15, 11]].map(function (p) { return E(p[0], p[1], p[2], p[3], '#8FD05A', ' stroke="#16380A" stroke-width="2"') + [[-9, -4], [8, -5], [0, 7]].map(function (q) { return E(p[0] + q[0], p[1] + q[1], 4, 2.8, 'url(#lxVb)', ' stroke="#16380A" stroke-width=".8"'); }).join(''); }).join('');
    s += C(250, 166, 29, '#D5EFA6', ' stroke="#4A7A1C" stroke-width="3"') + [[240, 154], [254, 150], [264, 160], [250, 163]].map(function (p) { return C(p[0], p[1], 6, '#0E4468', ' stroke="#8FDBFF" stroke-width="2.4"'); }).join('') + [[238, 176], [250, 182], [262, 176], [250, 173]].map(function (p) { return C(p[0], p[1], 4.6, '#8E1F52', ' stroke="#FFB3D2" stroke-width="2"'); }).join('');
    s += D('M60 206Q200 212 300 210V226Q200 230 60 224Z', '#6BA82E', '#16380A', 2) + D('M372 210Q410 210 440 206V222Q410 226 372 226Z', '#6BA82E', '#16380A', 2) + D('M300 206C324 202 330 216 326 230C316 234 300 232 298 226Z', '#A8E05B', '#16380A', 2) + D('M372 206C348 202 342 216 346 230C356 234 372 232 374 226Z', '#A8E05B', '#16380A', 2);
    s += meCO2(300, 244, .8) + meF(318, 242, 334, 196, '#fff', 3) + meO2(388, 244, .8) + meF(340, 196, 372, 240, '#FFB3BC', 3) + [0, 1.4].map(function (b) { return meFl('M306 246L336 188Q300 170 214 140', meCO2(0, 0, .7), 4, b) + meFl('M214 140Q300 160 340 196L380 246', meO2(0, 0, .7), 4, b + 2); }).join('') + meFl('M247 158Q226 132 160 104', meH2O(0, 0, .7), 3.4) + [0, .7].map(function (b) { return meFl('M120 0L150 84', meLuz(), 1.8, b) + meFl('M300 0L330 84', meLuz(), 1.8, b + .3); }).join('') + T(276, 249, 'CO₂', 12.5, '#fff', 'end') + T(402, 249, 'O₂', 12.5, '#FFB3BC', 'start');
    // hoja entera
    s += G('translate(28 128)', D('M0 -58C28 -34 26 20 0 48C-26 20 -28 -34 0 -58Z', 'url(#lxHk)', '#16380A', 2) + D('M0 -52V66M0 -30L14 -40M0 -30L-14 -40M0 -10L17 -22M0 -10L-17 -22M0 10L15 0M0 10L-15 0M0 28L10 20M0 28L-10 20', 0, '#D5F7A8', 2)) + R(20, 112, 16, 12, 2, 'none', ' stroke="#fff" stroke-width="2"') + D('M36 112L60 34M36 124L60 206', 0, '#fff', 1.4, ' stroke-opacity=".5"');
    // célula vegetal
    s += '<g transform="translate(0 24)">' + D('M66 110L14 284M108 110L196 284', 0, '#fff', 1.4, ' stroke-opacity=".5"') + D(euR(12, 284, 186, 176, 18), '#7FB24A', '#2E5A20', 3) + D(euR(21, 293, 168, 158, 13), '#33663A', '#B9E07A', 2) + D('M58 322C80 304 130 306 142 326C156 352 152 404 136 422C112 438 70 434 58 414C46 390 46 346 58 322Z', 'url(#euA)', '#BDEBFF', 2) + T(99, 376, 'vacuola', 14, '#0A2740') + C(162, 322, 16, 'url(#euN)', ' stroke="#E3CBFF" stroke-width="1.5"') + [[38, 330, 70], [38, 380, 90], [48, 432, 30], [98, 442, 0], [150, 436, -25], [172, 392, 85], [84, 304, 0], [172, 356, 80]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')', E(0, 0, 13, 7, 'url(#lxVb)', ' stroke="#16380A" stroke-width="1.4"') + D('M-6 -3V3M0 -4V4M6 -3V3', 0, '#D5F7A8', 1.6)); }).join('');
    // cloroplasto
    s += D('M172 380L226 330M172 404L226 500', 0, '#fff', 1.4, ' stroke-opacity=".5"') + E(328, 414, 108, 92, '#16380A') + E(328, 414, 104, 88, 'url(#euK)') + E(328, 414, 96, 80, '#D5F7A8') + E(328, 414, 92, 76, '#16380A') + E(328, 414, 89, 73, 'url(#euKi)');
    function pila(x, y, n, w) { var h = '', q; for (q = 0; q < n; q++) h += E(x, y + q * 11 + 3, w, 6, '#0D2A08') + E(x, y + q * 11, w, 5.6, 'url(#lxVb)', ' stroke="#16380A" stroke-width="1.2"') + E(x - w * .3, y + q * 11 - 1.5, w * .4, 1.5, '#F4FFDD', ' fill-opacity=".7"'); return h; }
    s += D('M286 402H370M300 430H360', 0, '#0D2A08', 8) + D('M286 402H370M300 430H360', 0, '#6BA82E', 5) + pila(284, 386, 6, 22) + pila(336, 372, 8, 23) + pila(384, 392, 5, 18) + vpAnillo(322, 470, 14, 6, 6, 1.8, '#8FDBFF', '#1CB0F6', 2) + [[302, 358], [372, 364], [274, 464], [366, 470], [400, 456]].map(function (p) { return euRib(p[0], p[1], .7); }).join('');
    // tilacoide con cuantosomas
    s += '</g><g transform="translate(0 60)">' + D('M362 412L240 548M362 404L432 548', 0, '#fff', 1.4, ' stroke-opacity=".5"') + D(euR(232, 550, 202, 58, 28), 'url(#lxVb)', '#16380A', 3) + D(euR(246, 564, 174, 30, 15), '#D5F7A8', '#16380A', 1.5) + [258, 280, 302, 324, 346, 368, 390, 410].map(function (x) { return esfera(x, 556, 6.5, 'Hj') + esfera(x, 602, 6.5, 'Hj'); }).join('') + T(333, 584, 'lumen', 13, '#16380A') + T(333, 628, 'cuantosomas: puntos verdes', 12, '#D5F7A8') + '</g>';
    return recorta(svg(s + L(N, 0, 200, 22, 236, 44) + L(N, 1, 92, 150, 116, 104) + L(N, 2, 210, 124, 244, 146) + L(N, 3, 404, 182, 358, 214) + L(N, 4, 92, 512, 92, 480) + L(N, 5, 344, 326, 330, 354) + L(N, 6, 90, 640, 240, 634) + L(N, 7, 90, 576, 298, 498), H, 'De la hoja al tilacoide: corte de la hoja, célula vegetal y cloroplasto'));
  };
  // Resumen vertical de la respiración, en movimiento (SMIL): lo que se mueve parte de su sitio, así en el PDF queda quieto y completo
  LAM.respira = function (N) {
    var H = 776, M = 574, s = euDefs() + R(0, 0, 440, H, 14, '#161028') + D('M0 0H440V166H0Z', '#123A5C') + D('M0 166H440V' + (M + 33) + 'H0Z', '#2A1208') + D('M0 ' + (M + 33) + 'H440V' + H + 'H0Z', '#5A3A1C');
    function va(h, x, y, d, t, b) { return G('translate(' + x + ' ' + y + ')', '<g>' + h + '<animateMotion dur="' + t + 's" begin="' + (b || 0) + 's" repeatCount="indefinite" path="M0 0' + d + '"/><animate attributeName="opacity" values="1;1;0;1" keyTimes="0;.88;.97;1" dur="' + t + 's" begin="' + (b || 0) + 's" repeatCount="indefinite"/></g>'); }
    function late(x, y, h) { return G('translate(' + x + ' ' + y + ')', '<g>' + h + '<animateTransform attributeName="transform" type="scale" values="1;1.14;1" dur="1.6s" repeatCount="indefinite"/></g>'); }
    function e(b) { return esfera(0, 0, 5.5, 'Ac') + (b ? '' : T(0, 4, '–', 11, '#062A40')); }
    // 1. citosol: glucólisis
    s += T(12, 20, 'CITOSOL', 12.5, '#9BDCFF', 'start') + HX3(220, 32, 22, AZ) + T(220, 38, '6C', 15, '#fff') + T(250, 28, 'glucosa', 14, '#fff', 'start') + meF(220, 58, 220, 108, '#fff', 5) + D('M220 70Q184 72 170 78M220 70Q256 72 270 78', 0, 'none');
    s += meC(180, 126, 3, 0, 0, 10) + meC(260, 126, 3, 0, 0, 10) + T(220, 151, '2 piruvatos (3C)', 13.5, '#fff') + meQ('M216 76Q180 76 154 84', 150, 85, 165, '#FF8DBB', 3) + meP(112, 88, '2 NADH', '#FF8DBB', 13) + meQ('M224 92Q262 92 288 92', 292, 92, 0, '#FFE066', 3) + late(320, 92, meATP(0, 0, .95)) + T(350, 97, '2 ATP', 15, '#FFE066', 'start');
    // doble membrana, lanzadera y entrada del piruvato
    s += D('M0 164H440M0 190H440', 0, '#5A2A00', 11) + D('M0 164H440M0 190H440', 0, '#FF9A4D', 7) + D('M0 164H440M0 190H440', 0, '#FFE2C4', 1.4, ' stroke-opacity=".7"') + R(26, 154, 34, 46, 9, 'url(#lxRo)', ' stroke="#0A0D20" stroke-width="2"') + R(203, 154, 34, 46, 9, 'url(#lxAz)', ' stroke="#0A0D20" stroke-width="2"') + T(12, 214, 'MATRIZ', 12.5, '#FFC79A', 'start')
      .replace('x="12" y="214"', 'x="376" y="306"');
    // tronco de NADH hacia la cadena
    s += D('M84 90Q43 92 43 120V500Q43 520 52 530', 0, '#0A0D20', 9) + D('M84 90Q43 92 43 120V500Q43 520 52 530', 0, '#FF8DBB', 5) + punta(55, 536, 62, '#FF8DBB');
    // 3. acetilación
    s += meF(220, 200, 220, 252, '#fff', 5) + meQ('M216 226Q170 226 128 230', 124, 231, 175, '#FF8DBB', 3) + meP(88, 234, '2 NADH', '#FF8DBB', 13) + meQ('M224 232Q262 240 284 244', 288, 245, 12, '#FF9CA6', 3) + meCO2(310, 248, 1.1) + T(330, 253, '2 CO₂', 15, '#fff', 'start');
    s += meC(170, 270, 2, 0, 0, 10) + D('M188 270H196', 0, '#fff', 4) + meP(208, 270, 'CoA', '#7BE03A', 10) + meC(240, 270, 2, 0, 0, 10) + D('M258 270H266', 0, '#fff', 4) + meP(278, 270, 'CoA', '#7BE03A', 10) + T(222, 296, '2 acetil-CoA (2C)', 13.5, '#D5F7A8') + meF(220, 302, 220, 322, '#D5F7A8', 4);
    // 4. ciclo de Krebs (gira)
    s += E(220, 388, 56, 56, '#5A3A1C', ' stroke="#0A0D20" stroke-width="15"') + C(220, 388, 56, 'none', ' stroke="#8A4200" stroke-width="10"') + '<g>' + D('M220 332A56 56 0 0 1 268.500 360M276 388A56 56 0 0 1 248 436.500M220 444A56 56 0 0 1 171.500 416M164 388A56 56 0 0 1 192 339.500', 0, '#FFB347', 9) + punta(272, 366, 60, '#FFB347') + punta(242, 440, 150, '#FFB347') + punta(168, 410, 240, '#FFB347') + punta(198, 336, 330, '#FFB347') + '<animateTransform attributeName="transform" type="rotate" from="0 220 388" to="360 220 388" dur="9s" repeatCount="indefinite"/></g>' + T(220, 392, '2', 30, '#FFE066') + T(220, 411, 'vueltas', 14, '#fff');
    s += meQ('M156 376Q136 372 128 370', 124, 369, 188, '#FF8DBB', 3) + meP(90, 366, '6 NADH', '#FF8DBB', 13) + meQ('M166 420Q150 430 142 434', 139, 436, 150, '#C6E000', 3) + meP(104, 444, '2 FADH₂', '#C6E000', 13) + meQ('M284 396Q300 400 310 402', 314, 403, 12, '#FF9CA6', 3) + meCO2(336, 406, 1.1) + T(356, 411, '4 CO₂', 15, '#fff', 'start') + meQ('M268 430Q286 440 298 442', 302, 443, 12, '#FFE066', 3) + late(328, 444, meATP(0, 0, .95, 'GTP')) + T(356, 449, '2 GTP', 15, '#FFE066', 'start');
    s += D('M52 234H46M54 366H46', 0, '#FF8DBB', 5) + meQ('M108 458Q118 490 118 528', 118, 534, 90, '#C6E000', 3.4);
    // 5. cadena respiratoria: la matriz queda arriba
    var hu = [[34, 80], [98, 140], [186, 230], [262, 310], [364, 404]];
    s += euBic(8, M, 31, 14.2, 0, function (i) { var x = 8 + i * 14.2; return hu.some(function (h) { return x > h[0] - 7 && x < h[1] + 7; }); });
    function cx(a, b, y0, y1, g, t) { var m = (a + b) / 2; return mePr('M' + a + ' ' + (y0 + 10) + 'Q' + a + ' ' + y0 + ' ' + (a + 12) + ' ' + y0 + 'H' + (b - 12) + 'Q' + b + ' ' + y0 + ' ' + b + ' ' + (y0 + 10) + 'V' + (y1 - 10) + 'Q' + b + ' ' + y1 + ' ' + (b - 12) + ' ' + y1 + 'H' + (a + 12) + 'Q' + a + ' ' + y1 + ' ' + a + ' ' + (y1 - 10) + 'Z', g, 'M' + (a + 9) + ' ' + (y0 + 7) + 'H' + (b - 10)) + T(m, y0 + 30, t, 18, '#fff'); }
    s += cx(34, 80, M - 32, M + 84, 'Mo', 'I') + cx(98, 140, M - 34, M + 50, 'Ve', 'II') + cx(186, 230, M - 24, M + 84, 'Ro', 'III') + cx(262, 310, M - 24, M + 84, 'Na', 'IV') + meSint(384, M + 30, .95, -1);
    s += esfera(163, M + 34, 12, 'Or') + T(163, M + 39, 'Q', 14, '#3A2400') + esfera(246, M + 86, 11, 'Ho') + T(246, M + 90.5, 'c', 14, '#fff');
    s += D('M64 ' + (M + 14) + 'Q110 ' + (M + 76) + ' 156 ' + (M + 42) + 'M126 ' + (M + 14) + 'Q146 ' + (M + 16) + ' 154 ' + (M + 26) + 'M174 ' + (M + 34) + 'Q208 ' + (M + 30) + ' 214 ' + (M + 56) + 'Q222 ' + (M + 84) + ' 236 ' + (M + 86) + 'M254 ' + (M + 80) + 'Q284 ' + (M + 62) + ' 286 ' + (M + 14), 0, '#8FDBFF', 3, ' stroke-dasharray="2 7"') + va(e(), 64, M + 14, 'Q46 62 92 28L110 20Q144 16 150 42Q158 70 172 72Q220 60 222 0', 4) + va(e(), 126, M + 14, 'Q20 2 30 14L48 20Q82 16 88 42Q96 70 110 72Q158 60 160 0', 4, 2);
    // 6. oxígeno y agua
    s += meO2(242, 512, 1.1) + T(226, 517, '½ O₂', 13.5, '#FFB3BC', 'end') + meQ('M254 516Q264 526 270 536', 272, 540, 60, '#FFB3BC', 3) + meQ('M296 546Q300 530 308 520', 311, 517, -50, '#9BDCFF', 3) + va(meH2O(0, 0, 1.15), 322, 506, 'q14 -14 14 -34', 3.2);
    // H⁺ bombeado hacia abajo y de vuelta por la ATP sintasa
    s += [[57, 0], [208, .7], [286, 1.4]].map(function (q) { return D('M' + q[0] + ' ' + (M + 46) + 'V' + (M + 104), 0, '#FFE066', 3.6) + punta(q[0], M + 108, 90, '#FFE066') + va(meH(0, 0, 8), q[0], M + 44, 'V80', 2.6, q[1]); }).join('') + D('M384 ' + (M + 106) + 'V' + (M + 70), 0, '#FFE066', 3.6) + punta(384, M + 66, -90, '#FFE066') + va(meH(0, 0, 8), 384, M + 104, 'V-76', 2, 0) + va(meH(0, 0, 8), 384, M + 104, 'V-76', 2, 1);
    s += [[22, 102], [84, 104], [110, 98], [164, 100], [184, 106], [234, 108], [262, 106], [316, 100], [340, 104], [410, 98], [428, 106], [250, 128], [226, 136]].map(function (p) { return meH(p[0], M + p[1], 7.5); }).join('') + T(220, M + 163, 'ESPACIO INTERMEMBRANA', 12.5, '#FFE2C4');
    s += late(396, 488, meATP(0, 0, 1.15));
    return recorta(svg(s + L(N, 0, 368, 58, 224, 66) + L(N, 1, 138, 178, 58, 178) + L(N, 2, 326, 214, 225, 212) + L(N, 3, 360, 346, 274, 366) + L(N, 4, 106, M + 134, 186, M + 66) + L(N, 5, 266, 482, 317, 503) + L(N, 6, 364, M + 134, 376, M + 56) + L(N, 7, 220, M + 184), H, 'Resumen vertical de la respiración celular: glucólisis, acetilación, ciclo de Krebs, cadena respiratoria y ATP sintasa'));
  };
  LAM.metabol.rejilla = 3; LAM.vias.rejilla = 3; LAM.pigmentos.rejilla = 4; LAM.plantasc.rejilla = 3; LAM.fermenta.rejilla = 2;
  function panel(x, y, w, h, a, b, c, id) { return '<defs><radialGradient id="cmQ' + id + '" cx=".5" cy=".35" r=".85"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient></defs>' + R(x, y, w, h, 18, 'url(#cmQ' + id + ')', ' stroke="' + c + '" stroke-opacity=".6" stroke-width="2"'); }
  // Doce redes en orden de creación, cada una con un ícono propio (no son los logotipos) y su año
  function iconosRedes() {
    var col = ['#0A66C2', '#1877F2', '#E32020', '#14141E', '#1FA855', '#D8388A', '#C8102E', '#FFD21A', '#7C3AED', '#2AA3E0', '#5865F2', '#1B1426'];
    var blanco = '#fff', ico = [
      R(-15, -7, 30, 21, 4, blanco) + D('M-6 -7V-12H6V-7', 0, blanco, 3.5) + D('M-15 3H15', 0, col[0], 2.5) + R(-3, 0, 6, 6, 1.5, col[0]),
      C(-7, -6, 6.5, blanco) + C(9, -4, 5, blanco, ' fill-opacity=".75"') + D('M-19 14C-19 -1 5 -1 5 14Z', blanco) + D('M7 14C8 8 6 5 3 3C10 0 19 4 19 14Z', blanco, 0, 0, ' fill-opacity=".75"'),
      R(-19, -13, 38, 26, 7, blanco) + D('M-5 -7L8 0L-5 7Z', col[2]),
      D('M-14 -14L14 14M14 -14L-14 14', 0, blanco, 5.5),
      D('M-16 15L-13 5C-20 -10 -8 -18 2 -17C14 -16 19 -6 16 3C13 13 1 16 -7 12Z', blanco) + D('M-7 -8C-8 2 0 9 8 7L9 3L4 1L2 3C-1 2 -3 0 -4 -3L-2 -5L-4 -9Z', col[4]),
      R(-16, -16, 32, 32, 9, 'none', ' stroke="#fff" stroke-width="4"') + C(0, 0, 7.5, 'none', ' stroke="#fff" stroke-width="4"') + C(9.5, -9.5, 2.2, blanco),
      G('rotate(28)', D('M-7 -17H7L5 -4L10 2H-10L-5 -4Z', blanco) + D('M0 2V17', 0, blanco, 3)),
      D('M-13 15V-4C-13 -20 13 -20 13 -4V15L8 11L4 15L0 11L-4 15L-8 11Z', blanco, '#1B1426', 1.5) + C(-5, -4, 2.2, '#1B1426') + C(5, -4, 2.2, '#1B1426'),
      D('M-15 -15H16V4L7 12H0L-6 17V12H-15Z', blanco) + D('M-2 -8V2M7 -8V2', 0, col[8], 3.5),
      D('M-18 0L18 -15L11 15L0 7L-6 14L-6 4Z', blanco) + D('M-6 4L11 -9L0 7', 0, col[9], 1.8),
      D('M-17 4C-17 -20 17 -20 17 4', 0, blanco, 4.5) + R(-21, 0, 9, 14, 4, blanco) + R(12, 0, 9, 14, 4, blanco) + D('M16 13C14 18 8 18 4 18', 0, blanco, 3),
      C(-4, 9, 7, blanco) + D('M2 9V-15C5 -9 9 -7 14 -7', 0, blanco, 4.5) + D('M5 -14C8 -9 11 -7.5 15 -7.5', 0, '#5CE1E6', 2)
    ];
    return { col: col, ico: ico };
  }
  var REDES = ['linkedin', 'facebook', 'youtube', 'x', 'whatsapp', 'instagram', 'pinterest', 'snapchat', 'twitch', 'telegram', 'discord', 'tiktok'];
  function iconoRed(n, x, y, e) { var k = REDES.indexOf(n), r = iconosRedes(); return k < 0 ? '' : G('translate(' + x + ' ' + y + ') scale(' + e + ')', R(-27, -27, 54, 54, 14, r.col[k], ' stroke="#fff" stroke-opacity=".5" stroke-width="1.5"') + D('M-22 -20C-10 -26 10 -26 22 -20', 0, '#fff', 2.5, ' stroke-opacity=".35"') + r.ico[k]); }
  LAM.redes = function (N) {
    var anio = [2003, 2004, 2005, 2006, 2009, 2010, 2010, 2011, 2011, 2013, 2015, 2016];
    var red = iconosRedes(), col = red.col, ico = red.ico;
    var s = cmDefs(), k, x, y; for (k = 0; k < 12; k++) {
      x = 2 + (k % 3) * 147; y = 2 + Math.floor(k / 3) * 136;
      s += panel(x, y, 142, 130, '#33406E', '#0F1430', CO[k % 6], 'r' + k) + G('translate(' + (x + 71) + ' ' + (y + 70) + ')', R(-25, -23, 52, 50, 14, '#000', ' fill-opacity=".35"') + R(-27, -27, 54, 52, 14, col[k], ' stroke="#fff" stroke-opacity=".5" stroke-width="1.5"') + D('M-22 -20C-10 -26 10 -26 22 -20', 0, '#fff', 2.5, ' stroke-opacity=".35"') + G('translate(0 -1) scale(1)', ico[k])) + T(x + 71, y + 120, anio[k], 17, '#fff');
    }
    for (k = 0; k < 12; k++) s += L(N, k, 73 + (k % 3) * 147, 22 + Math.floor(k / 3) * 136);
    return svg(s, 546, 'Doce redes sociales en orden de creación, de LinkedIn en 2003 a TikTok en 2016');
  };
  // Figuras del diagrama de flujo con su significado
  LAM.simbolos = function () {
    var s = R(2, 2, 436, 294, 16, '#1E1A3C');
    s += R(26, 22, 128, 40, 20, LI) + T(90, 48, 'Inicio', 17, '#0E1024') + D('M40 88H168L148 128H20Z', AZ) + T(94, 114, 'Nota: 14', 16, '#0E1024') + D('M94 146L168 180L94 214L20 180Z', NA) + T(94, 186, '¿aprobó?', 15.5, '#0E1024');
    s += flecha('M92 64V82', '#fff') + punta(92, 84, 90, '#fff') + flecha('M94 130V141', '#fff') + punta(94, 144, 90, '#fff') + flecha('M170 180H212', '#fff') + punta(214, 180, 0, '#fff') + T(192, 171, 'sí', 15, '#fff') + R(220, 160, 100, 40, 3, RO) + T(270, 186, 'Celebrar', 16, '#0E1024');
    s += flecha('M94 216V238', '#fff') + punta(94, 241, 90, '#fff') + T(114, 234, 'no', 15, '#fff') + R(36, 244, 116, 40, 3, RO) + T(94, 270, 'Estudiar', 16, '#0E1024') + T(166, 270, 'proceso', 15.5, '#FF9CC8', 'start') + D('M36 264H10V108H22', 0, '#8B84B3', 3) + punta(26, 108, 0, '#8B84B3');
    s += T(176, 48, 'óvalo: inicio o fin', 15.5, LI, 'start') + T(186, 114, 'paralelogramo: dato', 15.5, '#8FDBFF', 'start') + T(332, 186, 'proceso', 15.5, '#FF9CC8', 'start') + T(166, 150, 'rombo: decisión', 15.5, '#FFC06B', 'start');
    return svg(s, 298, 'Óvalo de inicio, paralelogramo de datos, rombo de decisión y rectángulo de proceso');
  };
  // 1 pragmática · 2 semántica · 3 sintaxis · 4 morfología · 5 fonología: de la unidad mayor a la menor
  LAM.nivelengua = function (N) {
    function ficha(x, y, w, t, c, z) { return R(x - w / 2 + 2, y - 15, w, 34, 8, '#000', ' fill-opacity=".35"') + R(x - w / 2, y - 18, w, 34, 8, c, ' stroke="#fff" stroke-opacity=".5" stroke-width="1.5"') + T(x, y + 5, t, z || 17, '#0E1024'); }
    var bg = [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26']], s = cmDefs();
    bg.forEach(function (c, k) { s += panel(2, 2 + k * 112, 436, 106, c[0], c[1], CO[k], 'n' + k); });
    s += persona(54, 66, .56, 1, { f: 1, p: 'a', h: 'a', r: 'a' }) + persona(386, 66, .56, -1, { m: 1, p: 'b', h: 'b', r: 'b' }) + globo(88, 46, 128, 40, 74, 70, '#fff', ['¿Tienes frío?']) + globo(228, 46, 128, 40, 366, 70, '#CFF5B8', ['Cierro, ya.']);
    s += ficha(66, 170, 84, '«niño»', '#8FDBFF') + T(130, 176, '=', 24, '#fff') + G('translate(172 170)', C(0, 0, 27, '#BDEBFF', ' fill-opacity=".25" stroke="#8FDBFF" stroke-width="2"') + G('scale(.42)', persona(0, -10, 1, 1, { p: 'a', h: 'a', r: 'b' }))) + T(216, 166, 'persona que está', 15.5, '#fff', 'start') + T(216, 186, 'en la niñez', 15.5, '#fff', 'start');
    s += ficha(46, 270, 58, 'Los', '#FFB3D3') + ficha(122, 270, 84, 'niñitos', '#FFB3D3') + ficha(218, 270, 80, 'juegan', '#FF7DB5') + D('M18 294V302H163V294M179 294V302H257V294', 0, '#fff', 2.4) + T(90, 319, 'sujeto', 14, '#fff') + T(218, 319, 'predicado', 14, '#fff');
    s += [['niñ', 74, 64], ['it', 152, 50], ['o', 220, 44], ['s', 284, 44]].map(function (p, i) { return ficha(p[1], 396, p[2], p[0], ['#FFC06B', '#FFD79C', '#FFE4BC', '#FFF0DA'][i], 19); }).join('') + ['raíz', 'pequeño', 'masculino', 'plural'].map(function (t, i) { return T([74, 146, 222, 292][i], 430, t, 13.5, '#fff'); }).join('');
    s += ['/n/', '/i/', '/ñ/', '/o/'].map(function (t, i) { return C(60 + i * 62, 508, 24, 'url(#cmPl)', ' stroke="#B98CFF" stroke-width="3"') + T(60 + i * 62, 514, t, 18, '#3A1C66'); }).join('') + ondas(290, 508, 5, 14, '#D9BFFF', 1) + T(150, 550, 'sonidos que distinguen palabras', 13.5, '#fff');
    s += flecha('M418 520V70', LI) + punta(418, 60, -90, LI);
    return svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, 336, 22 + k * 112); }).join(''), 562, 'Los niveles de la lengua, del fonema al uso en contexto, con la frase Los niñitos juegan');
  };
  // Seis disciplinas que unen la lingüística con otra ciencia
  LAM.ciencias = function (N) {
    var cere = 'M-30 6C-38 -8 -26 -24 -12 -22C-6 -32 14 -30 18 -20C32 -20 36 -4 28 4C32 16 18 24 8 18C-2 26 -14 22 -16 16C-24 18 -30 14 -30 6Z';
    var s = cmDefs() + paneles(6, 148, [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26'], ['#23551F', '#0A180A']], function (k) {
      if (k === 0) return persona(54, 92, .56, 1, { f: 1, p: 'a', h: 'a', r: 'a' }) + persona(108, 92, .56, 1, { p: 'b', h: 'b', r: 'b' }) + persona(162, 92, .56, -1, { f: 1, p: 'b', h: 'a', r: 'c' });
      if (k === 1) return persona(66, 92, .62, 1, { p: 'a', h: 'a', r: 'c' }) + G('translate(150 82)', C(0, 0, 32, '#fff', ' fill-opacity=".92"') + C(-38, 14, 6, '#fff') + C(-49, 22, 3.5, '#fff') + D('M0 14C-18 2 -13 -14 0 -6C13 -14 18 2 0 14Z', 'url(#lxSa)') + T(0, 26, 'mamá', 13, '#1B1730'));
      if (k === 2) return G('translate(108 88) scale(1.5)', D(cere, '#FF9CB8', '#8E1F52', 1.8) + D('M-20 -8C-12 -14 -8 -4 -14 2M-4 -22C-8 -10 6 -10 2 0M16 -16C10 -8 24 -6 18 4M-22 8C-12 4 -6 12 -8 18M6 6C12 2 18 10 12 16', 0, '#8E1F52', 1.8) + E(-17, 0, 8, 7, LI, ' fill-opacity=".75" class="pulso"') + E(12, 3, 9, 7, AZ, ' fill-opacity=".75" class="pulso"')) + T(36, 130, 'Broca', 13.5, LI) + T(178, 130, 'Wernicke', 13.5, '#8FDBFF');
      if (k === 3) return persona(58, 92, .6, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + D('M40 62L58 46L80 64L58 56Z', '#D8263C', '#5E1240', 1.5) + G('translate(152 88)', R(-38, -34, 76, 68, 5, '#B0243A') + [-26, -9, 8, 25].map(function (y, i) { return D('M-38 ' + y + 'L-28 ' + (y - 7) + 'L-18 ' + y + 'L-8 ' + (y - 7) + 'L2 ' + y + 'L12 ' + (y - 7) + 'L22 ' + y + 'L32 ' + (y - 7) + 'L38 ' + (y - 2), 0, [LI, '#FFC06B', '#5CCBFF', '#fff'][i], 3.4); }).join('') + D('M-34 34V42M-22 34V42M-10 34V42M2 34V42M14 34V42M26 34V42', 0, '#FFC06B', 2.4));
      if (k === 4) return telefono(58, 90, .95, C(0, -6, 11, MO) + D('M-4 -11V-1M0 -14V2M4 -11V-1', 0, '#fff', 2) + R(-13, 13, 26, 8, 4, '#C9D3EE')) + globo(92, 48, 110, 32, 76, 82, '#fff', ['¿Qué hora es?']) + globo(92, 94, 110, 32, 76, 98, '#E3CBFF', ['Son las tres']);
      return R(24, 48, 116, 72, 6, '#1D4A30', ' stroke="#B47C36" stroke-width="5"') + T(82, 78, 'Hello = Hola', 15, '#fff') + T(82, 102, 'Allin = Bien', 15, '#D8F7A8') + persona(176, 92, .56, -1, { f: 1, m: 1, p: 'a', h: 'b', r: 'b' });
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 154); }).join(''), 464, 'Seis ciencias que estudian el lenguaje junto con la lingüística');
  };
  // 1 universal · 2 innato · 3 racional · 4 aprendible · 5 doble articulación · 6 creativo
  LAM.caracteres = function (N) {
    var s = cmDefs() + paneles(6, 158, [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26'], ['#23551F', '#0A180A']], function (k) {
      if (k === 0) return G('translate(108 98)', C(0, 0, 42, 'url(#cmRb)', ' stroke="#BDEBFF" stroke-width="2"') + D('M-30 -22C-18 -34 -4 -30 -6 -18C-8 -6 -22 -8 -20 4C-18 16 -8 22 -12 32C-24 24 -40 0 -30 -22ZM8 -30C22 -30 36 -14 38 0C28 -4 18 0 20 12C20 22 10 26 8 14C6 2 -2 -8 8 -30Z', '#58B02A')) + globo(8, 54, 58, 28, 74, 78, '#fff', ['Hola']) + globo(144, 50, 66, 28, 142, 80, '#fff', ['Allin']) + globo(150, 116, 60, 28, 140, 112, '#fff', ['Hello']);
      if (k === 1) return G('translate(74 100)', C(0, -2, 36, 'url(#cmPa)') + E(-35, 0, 6, 9, 'url(#cmPa)') + E(35, 0, 6, 9, 'url(#cmPa)') + D('M-6 -36C-4 -48 12 -46 6 -38', 0, '#33211C', 4) + C(-13, -4, 5, '#1B1426') + C(13, -4, 5, '#1B1426') + C(-11.5, -6, 1.6, '#fff') + C(14.5, -6, 1.6, '#fff') + E(0, 13, 9, 7, '#6A0A17') + E(0, 16, 5, 2.5, '#FF8E9C') + E(-22, 8, 6, 4, '#FF6B7E', ' fill-opacity=".45"') + E(22, 8, 6, 4, '#FF6B7E', ' fill-opacity=".45"') + D('M-30 24C-14 40 14 40 30 24L36 44H-36Z', '#8FDBFF')) + globo(128, 62, 78, 34, 108, 104, '#fff', ['¡ma-má!']);
      if (k === 2) return persona(70, 104, .74, 1, { p: 'b', h: 'b', r: 'b' }) + G('translate(158 84)', C(0, 0, 25, '#FFD86B', ' class="pulso" fill-opacity=".35"') + D('M-8 13C-20 2 -14 -18 0 -18C14 -18 20 2 8 13V18H-8Z', '#FFD21A', '#9A5E00', 1.8) + D('M-7 22H7M-5 27H5', 0, '#C9D3EE', 3) + D('M-6 0L0 6L6 0M0 6V14', 0, '#9A5E00', 2) + C(-40, 30, 4, '#FFD86B') + C(-29, 20, 5.5, '#FFD86B'));
      if (k === 3) return libro(64, 98, 1.1, ['A', 'ñ']) + flecha('M110 98H138', '#FFC06B') + punta(142, 98, 0, '#FFC06B') + [['Hola', 68], ['Hello', 98], ['Oi', 128]].map(function (p, i) { return R(152, p[1] - 13, 54, 26, 13, ['#C5EE8F', '#BDEBFF', '#FFC9DF'][i]) + T(179, p[1] + 5, p[0], 14, '#0E1024'); }).join('');
      if (k === 4) return [['g', 40], ['a', 74], ['t', 108], ['o', 142], ['s', 176]].map(function (p, i) { return C(p[1], 132, 15, ['#D9BFFF', '#D9BFFF', '#D9BFFF', '#FFC06B', '#8FDBFF'][i], ' stroke="#fff" stroke-width="1.5"') + T(p[1], 137, p[0], 15, '#0E1024') + D('M' + p[1] + ' 116L' + [74, 74, 74, 142, 176][i] + ' 92', 0, '#fff', 1.8, ' stroke-opacity=".7"'); }).join('') + R(44, 62, 60, 30, 8, '#B98CFF') + T(74, 83, 'gat', 17, '#0E1024') + R(124, 62, 36, 30, 8, NA) + T(142, 83, 'o', 17, '#0E1024') + R(166, 62, 34, 30, 8, AZ) + T(183, 83, 's', 17, '#0E1024');
      return persona(56, 104, .7, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'c' }) + globo(92, 54, 116, 84, 78, 108, '#fff', ['La luna se', 'comió un', 'ceviche azul']);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 164); }).join(''), 494, 'Seis características del lenguaje humano, cada una con un dibujo');
  };
  // La palabra «gatos» dividida dos veces
  LAM.articulacion = function () {
    var s = R(2, 2, 436, 244, 16, '#1A1740') + R(140, 14, 160, 42, 12, LI) + T(220, 43, 'gatos', 25, '#0E1024');
    s += [[120, 'gat', '#B98CFF', 84], [238, 'o', NA, 54], [328, 's', AZ, 54]].map(function (p) { return D('M220 58L' + p[0] + ' 92', 0, '#fff', 2.2, ' stroke-opacity=".7"') + R(p[0] - p[3] / 2, 92, p[3], 38, 10, p[2]) + T(p[0], 118, p[1], 22, '#0E1024'); }).join('') + T(120, 148, 'animal', 13.5, '#E3CBFF') + T(238, 148, 'masculino', 13.5, '#FFC06B') + T(328, 148, 'plural', 13.5, '#8FDBFF');
    s += [[72, '/g/', 0], [120, '/a/', 0], [168, '/t/', 0], [238, '/o/', 1], [328, '/s/', 2]].map(function (p) { return D('M' + [120, 238, 328][p[2]] + ' 154L' + p[0] + ' 170', 0, '#fff', 2, ' stroke-opacity=".6"') + C(p[0], 190, 20, '#F1EEFB', ' stroke="' + ['#B98CFF', NA, AZ][p[2]] + '" stroke-width="3"') + T(p[0], 196, p[1], 17, '#1B1730'); }).join('');
    s += T(220, 234, '1.ª: morfemas · 2.ª: fonemas', 17, LI);
    return svg(s, 248, 'Gatos se divide en los morfemas gat, o, s y luego en los fonemas g, a, t, o, s');
  };
  // Sincronía: una foto. Diacronía: una película
  LAM.ejes = function () {
    var s = R(2, 2, 160, 216, 16, '#14304A') + R(170, 2, 268, 216, 16, '#3A1A3A');
    s += G('translate(82 96) rotate(-4)', R(-52, -62, 104, 118, 4, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + R(-44, -54, 88, 76, 2, 'url(#lxPu)') + T(0, -8, 'hijo', 27, '#1B1730') + T(0, 44, 'hoy', 16, '#1B1730')) + T(82, 200, 'sincronía', 18, '#8FDBFF');
    s += R(180, 46, 248, 100, 4, '#0B0E1C') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return R(186 + i * 19, 50, 10, 8, 2, '#fff') + R(186 + i * 19, 134, 10, 8, 2, '#fff'); }).join('') + [['filium', '#D9B98A', 'latín'], ['fijo', '#E9D3AA', 's. XIII'], ['hijo', '#FFF0C4', 'hoy']].map(function (p, i) { return R(185 + i * 81, 64, 76, 64, 3, p[1]) + T(223 + i * 81, 96, p[0], 20, '#33211C') + T(223 + i * 81, 118, p[2], 14, '#5E2F16'); }).join('');
    s += flecha('M196 164H404', RO) + punta(412, 164, 0, RO) + T(304, 200, 'diacronía', 18, '#FF9CC8');
    return svg(s, 220, 'Una foto con la palabra hijo y una película con filium, fijo e hijo');
  };
  // Lenguaje, lengua, norma y habla: de lo más amplio a lo más concreto
  LAM.triada = function (N) {
    var s = cmDefs() + fondo(470, '#22306B', '#0A0D20') + [[40, 50], [392, 60], [60, 400], [404, 420], [24, 220], [420, 250]].map(function (p, i) { return C(p[0], p[1], 1.6 + i % 3, '#fff', ' fill-opacity=".6"'); }).join('');
    s += C(220, 246, 212, '#3A4C1A', ' stroke="' + LI + '" stroke-width="3"') + C(220, 280, 166, '#14506B', ' stroke="' + AZ + '" stroke-width="3"') + C(220, 318, 122, '#6B2348', ' stroke="' + RO + '" stroke-width="3"') + C(220, 362, 76, '#6B4212', ' stroke="' + NA + '" stroke-width="3"');
    s += T(220, 94, 'toda la humanidad', 16, '#E4F08A') + T(220, 176, 'castellano · quechua · inglés', 15.5, '#BDEBFF') + T(220, 257, '«palta» en el Perú', 15.5, '#FFC9DF');
    s += persona(186, 366, .58, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + globo(208, 326, 82, 44, 200, 366, '#fff', ['¡Rica esta', 'palta!']) + ondas(218, 392, 4, 14, '#FFC06B', 1);
    return svg(s + L(N, 0, 220, 64) + L(N, 1, 220, 146) + L(N, 2, 220, 226) + L(N, 3, 220, 306), 470, 'Círculos uno dentro de otro: el lenguaje contiene la lengua, la norma y el habla');
  };
  // 1 diatópica · 2 diastrática · 3 diafásica · 4 diacrónica
  LAM.variedades = function (N) {
    var s = cmDefs() + paneles(4, 216, [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206']], function (k) {
      if (k === 0) return G('translate(52 134)', D('M-34 22L-6 -26L6 -8L14 -18L36 22Z', '#6A7FB8', '#26305E', 1.5) + D('M-6 -26L6 -8L14 -18L20 -8L10 -4L0 -10L-10 -8L-15 -10Z', '#fff') + D('M-38 24H40', 0, '#4EB02A', 5)) + D('M108 106V176', 0, '#fff', 2, ' stroke-dasharray="5 6" stroke-opacity=".6"') + G('translate(164 134)', D('M-38 24C-26 14 -14 30 0 20C14 12 26 28 40 20V30H-38Z', AZ) + C(18, -18, 11, '#FFD21A') + D('M-24 18C-22 0 -20 -8 -14 -16', 0, '#8A5A2A', 5) + D('M-14 -16C-28 -26 -34 -16 -36 -10M-14 -16C-20 -32 -4 -34 2 -26M-14 -16C-2 -16 2 -8 2 -2', 0, '#4EB02A', 5)) + globo(10, 48, 94, 40, 48, 108, '#fff', ['choclo', '(Perú)']) + globo(112, 48, 94, 40, 166, 108, '#fff', ['elote', '(México)']) + T(108, 198, 'cambia el lugar', 15.5, LI);
      if (k === 1) return persona(54, 128, .66, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'b' }) + persona(162, 128, .66, -1, { m: 1, p: 'b', h: 'b', r: 'c' }) + globo(8, 48, 98, 40, 60, 98, '#fff', ['aunque', 'haya frío']) + globo(110, 48, 98, 40, 156, 98, '#fff', ['aunque', 'haiga frío']) + T(108, 198, 'cambia el grupo', 15.5, '#8FDBFF');
      if (k === 2) return persona(52, 128, .66, 1, { p: 'a', h: 'a', r: 'b' }) + D('M52 152L47 160L52 174L57 160Z', '#D8263C', '#5E1240', 1) + persona(162, 128, .66, -1, { m: 1, p: 'a', h: 'a', r: 'c' }) + globo(8, 48, 98, 40, 58, 98, '#fff', ['Buenos días,', 'doctora']) + globo(112, 48, 94, 40, 156, 98, '#fff', ['¡Habla,', 'causa!']) + T(108, 198, 'cambia la situación', 15.5, '#FF9CC8');
      return [['vuestra merced', 62, '#D9B98A'], ['vusted', 110, '#E9D3AA'], ['usted', 158, '#FFF0C4']].map(function (p, i) { return R(34, p[1] - 15, 134, 30, 8, p[2], ' stroke="#8A5A2A" stroke-width="1.5"') + T(101, p[1] + 6, p[0], 16, '#33211C') + (i < 2 ? flecha('M101 ' + (p[1] + 17) + 'V' + (p[1] + 28), '#FFC06B') + punta(101, p[1] + 31, 90, '#FFC06B') : ''); }).join('') + G('translate(190 110)', D('M-13 -30H13M-13 30H13', 0, '#FFC06B', 4) + D('M-11 -28C-11 -8 11 8 11 28H-11C-11 8 11 -8 11 -28Z', '#fff', '#8A5A2A', 1.5, ' fill-opacity=".85"') + D('M-9 27C-6 14 6 14 9 27Z', '#FFC21A')) + T(108, 198, 'cambia el tiempo', 15.5, '#FFC06B');
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 222); }).join(''), 446, 'Las cuatro variaciones de la lengua: por lugar, grupo social, situación y tiempo');
  };
  // Mapa del Perú (contorno aproximado, el mismo de los sitios arqueológicos) con siete lenguas originarias
  LAM.lenguasperu = function (N) {
    function X(l) { return +((l + 81.6) * 25 + 48).toFixed(1); } function Y(l) { return +(-l * 25 + 14).toFixed(1); }
    var b = [[-80.3, -3.4], [-79.0, -4.9], [-78.4, -3.4], [-75.6, -0.1], [-73.0, -2.4], [-70.1, -2.6], [-69.9, -4.2], [-72.9, -5.2], [-73.9, -7.3], [-73.0, -9.4], [-70.5, -9.4], [-70.5, -11.0], [-69.6, -10.9], [-68.7, -12.5], [-69.0, -14.2], [-69.4, -15.2], [-69.0, -16.3], [-69.5, -17.5], [-70.4, -18.35], [-71.4, -17.7], [-72.1, -17.0], [-74.0, -15.8], [-75.2, -15.3], [-76.2, -13.9], [-76.8, -12.4], [-77.2, -11.9], [-77.7, -11.0], [-78.5, -9.4], [-79.0, -8.2], [-79.6, -7.0], [-80.0, -6.4], [-81.1, -5.8], [-81.3, -4.7], [-80.6, -3.6]];
    function via(a) { return 'M' + a.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L'); }
    var s = fondo(484, '#14406B', '#081528') + '<defs><clipPath id="lpC"><path d="' + via(b) + 'Z"/></clipPath>' + grad('lpS', '#2E7D3A', '#14512A') + '</defs>' + D(via(b) + 'Z', '#000', 0, 0, ' fill-opacity=".4" transform="translate(4 6)"') + '<g clip-path="url(#lpC)">' + R(0, 0, 440, 484, 0, 'url(#lpS)');
    var co = [[-81.6, -3], [-80.2, -5.2], [-79.2, -7.2], [-78.2, -9.4], [-77.1, -11.2], [-76.2, -13], [-74.6, -14.8], [-72, -16.4], [-70.2, -17.8]], an = [[-79.3, -5], [-78.3, -7.4], [-77.2, -9.4], [-75.8, -11.6], [-74.2, -13.2], [-71.8, -14.6], [-69.6, -16.4]];
    s += D(via(co), 0, '#E3C07A', 34) + D(via(an), 0, '#B4763A', 36) + D(via(an), 0, '#D9A066', 16, ' stroke-opacity=".55"');
    s += [[-78.6, -6.6], [-77.6, -8.8], [-76.2, -10.9], [-74.6, -12.8], [-72.2, -14.2], [-70.4, -15]].map(function (p) { return D('M' + (X(p[0]) - 11) + ' ' + (Y(p[1]) + 8) + 'L' + X(p[0]) + ' ' + (Y(p[1]) - 10) + 'L' + (X(p[0]) + 11) + ' ' + (Y(p[1]) + 8) + 'Z', '#7A4A22') + D('M' + (X(p[0]) - 5) + ' ' + (Y(p[1]) - 2) + 'L' + X(p[0]) + ' ' + (Y(p[1]) - 10) + 'L' + (X(p[0]) + 5) + ' ' + (Y(p[1]) - 2) + 'L' + X(p[0]) + ' ' + (Y(p[1]) - 5) + 'Z', '#fff'); }).join('');
    s += D(via([[-77.4, -4.6], [-75.2, -4.7], [-73.4, -3.9], [-71.6, -3.6], [-69.8, -4.2]]), 0, '#5CCBFF', 4.5) + D(via([[-74, -11], [-74.4, -8.6], [-75, -6.4], [-73.6, -4.6]]), 0, '#5CCBFF', 3.5) + '</g>' + D(via(b) + 'Z', 0, '#F1EEFB', 2.4);
    s += E(X(-69.7), Y(-15.8), 13, 6, '#5CCBFF', ' stroke="#fff" stroke-width="1.5" transform="rotate(38 ' + X(-69.7) + ' ' + Y(-15.8) + ')"');
    [[-78.1, -4.9], [-74.4, -4.9], [-74.4, -8.5], [-74.3, -11.2], [-73.4, -13.9], [-75.8, -12.7], [-70.3, -16.6]].forEach(function (p, k) { s += C(X(p[0]), Y(p[1]), 9, CO[k % 6], ' stroke="#0E1024" stroke-width="2"') + C(X(p[0]), Y(p[1]), 15, 'none', ' stroke="' + CO[k % 6] + '" stroke-width="2" stroke-opacity=".7" class="pulso"'); });
    s += T(66, 352, 'OCÉANO', 14, '#6FA8D8') + T(66, 370, 'PACÍFICO', 14, '#6FA8D8');
    function P(k, x, y, l, a) { return L(N, k, x, y, X(l), Y(a)); }
    return svg(s + P(0, 62, 40, -78.1, -4.9) + P(1, 372, 34, -74.4, -4.9) + P(2, 366, 184, -74.4, -8.5) + P(3, 376, 224, -74.3, -11.2) + P(4, 108, 440, -73.4, -13.9) + P(5, 60, 280, -75.8, -12.7) + P(6, 250, 466, -70.3, -16.6), 484, 'Mapa del Perú con siete lenguas originarias y la zona donde se hablan');
  };
  // Balanza de la diglosia
  LAM.diglosia = function () {
    var s = cmDefs() + R(2, 2, 436, 236, 16, '#1E2A50') + D('M220 200V48M176 206H264', 0, '#C9D3EE', 7) + D('M104 42L336 92', 0, '#C9D3EE', 7) + C(220, 67, 9, '#FFC21A', ' stroke="#9A5E00" stroke-width="2"');
    s += D('M104 44L62 100M104 44L146 100M336 94L290 150M336 94L382 150', 0, '#8B99BC', 2.4) + D('M54 100H154C150 122 58 122 54 100Z', '#5CCBFF', '#0F6CA6', 2) + D('M282 150H390C386 174 286 174 282 150Z', '#FF7DB5', '#8E1F52', 2);
    s += R(58, 72, 92, 28, 7, '#D3F2FF', ' stroke="#0F6CA6" stroke-width="1.5"') + T(104, 92, 'quechua', 18, '#0A3A5E') + R(280, 112, 112, 38, 7, '#FFD9E8', ' stroke="#8E1F52" stroke-width="1.5"') + T(336, 138, 'castellano', 19, '#5E1240');
    s += T(104, 146, 'en casa,', 15.5, '#fff') + T(104, 166, 'con la familia', 15.5, '#fff') + T(336, 200, 'oficinas, bancos,', 15.5, '#fff') + T(336, 220, 'escuela, noticias', 15.5, '#fff');
    return svg(s, 240, 'Una balanza inclinada: el castellano pesa más porque se usa en oficinas y escuelas; el quechua queda en casa');
  };
  // Árbol de las lenguas romances con la palabra «noche»
  LAM.romances = function (N) {
    var s = cmDefs() + '<defs>' + grad('roC', '#2C5C93', '#E8B27A') + grad('roT', '#8A5A2A', '#4E2C10') + '<clipPath id="roK"><rect width="440" height="500" rx="16"/></clipPath></defs><g clip-path="url(#roK)">' + R(0, 0, 440, 500, 0, 'url(#roC)') + C(220, 300, 60, '#FFE6A8', ' fill-opacity=".45"') + D('M0 430C90 400 160 424 220 414C300 402 370 424 440 408V500H0Z', '#3E7A2A') + D('M0 456C100 436 200 460 440 440V500H0Z', '#2A5A1E');
    // columnas romanas
    s += [40, 84, 372, 412].map(function (x, i) { var h = [70, 46, 40, 76][i]; return R(x - 9, 432 - h, 18, h, 1, 'url(#cmPl)', ' stroke="#8B99BC" stroke-width="1"') + D('M' + (x - 4) + ' ' + (434 - h) + 'V430M' + (x + 3) + ' ' + (434 - h) + 'V430', 0, '#A9B5CF', 1.4) + R(x - 13, 428, 26, 7, 1, '#E6ECF7') + (i % 3 ? '' : R(x - 13, 426 - h, 26, 7, 1, '#E6ECF7')); }).join('');
    // tronco y ramas
    s += D('M196 450C206 400 202 340 200 300H240C238 340 234 400 246 450C262 456 180 458 196 450Z', 'url(#roT)') + D('M216 320C190 250 130 270 76 262M222 320C200 220 140 180 92 162M220 320C214 200 180 110 158 76M222 320C228 200 268 110 286 76M220 320C246 220 300 180 350 162M226 320C250 250 310 270 366 262', 0, '#6A4018', 11);
    var h = [[76, 262, 'noapte'], [92, 162, 'notte'], [152, 66, 'nuit'], [290, 66, 'nit'], [350, 162, 'noche'], [366, 262, 'noite']];
    h.forEach(function (p, k) { s += [[-34, 6, 26], [34, 6, 26], [0, -14, 34], [0, 18, 28]].map(function (q) { return C(p[0] + q[0], p[1] + q[1] + 4, q[2], '#1D5A22'); }).join('') + [[-34, 4, 25], [34, 4, 25], [0, -16, 33], [0, 16, 27]].map(function (q) { return C(p[0] + q[0], p[1] + q[1], q[2], '#3E9A34'); }).join('') + C(p[0] - 10, p[1] - 26, 12, '#7BD05A', ' fill-opacity=".5"') + R(p[0] - 40, p[1] + 5, 80, 27, 13, '#FFF7DC') + T(p[0], p[1] + 25, p[2], 18, '#5E2F16'); });
    s += R(168, 356, 104, 42, 10, '#FFF7DC', ' stroke="#8A5A2A" stroke-width="2"') + T(220, 374, 'nox, noctis', 15.5, '#5E2F16') + T(220, 391, '(noche)', 13, '#8A5A2A') + '</g>';
    return svg(s + L(N, 0, 220, 432) + h.map(function (p, k) { return L(N, k + 1, p[0], p[1] - 16); }).join(''), 500, 'Árbol con el latín vulgar en el tronco y seis lenguas romances en las ramas, cada una con la palabra noche');
  };
  // Un ejemplo corto por organizador visual (figuras org…): cada card de la teoría lleva la suya
  function orgCaja(x, y, w, t, c, z, r) { return R(x - w / 2, y - 16, w, 32, r == null ? 8 : r, c || '#fff', ' stroke="#0E1024" stroke-width="1.5"') + T(x, y + 5.5, t, z || 16, '#0E1024'); }
  function orgLinea(d, c, w) { return D(d, 0, c || '#C9D3EE', w || 3); }
  function orgFondo(alto, a, b, id) { return '<defs><radialGradient id="og' + id + '" cx=".5" cy=".35" r=".9"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient></defs>' + R(2, 2, 436, alto - 4, 16, 'url(#og' + id + ')'); }
  LAM.orgconcep = function () {
    var s = orgFondo(290, '#3E4A14', '#12170A', 'co') + orgLinea('M220 50V66M220 88L112 116M220 88L328 116M112 148V166M328 148V166M112 188V212M328 188V212');
    s += orgCaja(220, 34, 124, 'El agua', LI, 19) + T(220, 83, 'se presenta en estado', 15, '#fff') + orgCaja(112, 132, 110, 'sólido', '#E4F08A', 17) + orgCaja(328, 132, 110, 'líquido', '#E4F08A', 17) + T(112, 182, 'como el', 15, '#fff') + T(328, 182, 'como la del', 15, '#fff') + orgCaja(112, 228, 110, 'hielo', '#F5FAD0', 17) + orgCaja(328, 228, 110, 'río', '#F5FAD0', 17);
    return svg(s + T(220, 274, 'en blanco: palabras de enlace', 14.5, LI), 290, 'Mapa conceptual del agua: se presenta en estado sólido, como el hielo, y líquido, como la del río');
  };
  LAM.orgmental = function () {
    var s = orgFondo(260, '#14506B', '#081C2C', 'me');
    s += [['M220 130C170 80 130 60 92 60', RO, 80, 60, 'deporte'], ['M220 130C270 80 310 60 348 60', NA, 360, 60, 'comida'], ['M220 130C170 180 130 200 92 200', VE, 80, 200, 'sueño'], ['M220 130C270 180 310 200 348 200', MO, 360, 200, 'agua']].map(function (p) { return orgLinea(p[0], p[1], 9) + C(p[2], p[3] - 8, 31, '#0E2436', ' stroke="' + p[1] + '" stroke-width="4"') + T(p[2], p[3] + 42, p[4], 17, '#fff'); }).join('');
    s += C(80, 52, 15, '#fff') + D('M80 44L87 49L84 58H76L73 49Z', '#1B1730') + D('M80 44V37M87 49L94 47M84 58L88 64M76 58L72 64M73 49L66 47', 0, '#1B1730', 1.6);
    s += D('M360 42C348 34 340 46 345 58C349 68 355 68 360 65C365 68 371 68 375 58C380 46 372 34 360 42Z', '#E3263C') + D('M360 42C360 36 363 32 368 31', 0, '#58B02A', 3.5);
    s += D('M86 176C70 178 66 200 84 207C72 210 60 198 64 186C67 178 76 173 86 176Z', '#FFD86B') + T(94, 192, 'z', 17, '#fff') + D('M360 172C350 186 346 192 346 198C346 214 374 214 374 198C374 192 370 186 360 172Z', AZ);
    return svg(s + E(220, 130, 72, 36, '#1CB0F6', ' stroke="#fff" stroke-width="3"') + T(220, 126, 'Vida', 20, '#fff') + T(220, 147, 'sana', 20, '#fff'), 260, 'Mapa mental de la vida sana: al centro la idea y cuatro ramas de colores con deporte, comida, sueño y agua');
  };
  LAM.orgsemantico = function () {
    var s = orgFondo(270, '#4A2C78', '#150C26', 'se') + orgLinea('M220 135L96 62M220 135L344 62M220 135L96 208M220 135L344 208', '#D9BFFF', 3.5);
    s += [[100, 60, 'Regiones', 'costa · sierra', LI], [340, 60, 'Comidas', 'ceviche · pachamanca', NA], [100, 208, 'Danzas', 'marinera · huaino', RO], [340, 208, 'Animales', 'llama · cóndor', '#7BE03A']].map(function (p) { return R(p[0] - 88, p[1] - 32, 176, 64, 12, '#1B1430', ' stroke="' + p[4] + '" stroke-width="3"') + T(p[0], p[1] - 6, p[2], 17, p[4]) + T(p[0], p[1] + 18, p[3], 14.5, '#fff'); }).join('');
    return svg(s + E(220, 134, 56, 27, '#B98CFF', ' stroke="#fff" stroke-width="3"') + T(220, 141, 'Perú', 21, '#1B1430'), 270, 'Mapa semántico del Perú con las categorías regiones, comidas, danzas y animales');
  };
  LAM.orgmente = function () {
    var s = orgFondo(290, '#14506B', '#081C2C', 'mf') + orgLinea('M220 62V116M220 164V204M112 204H328M112 204V218M328 204V218M156 140H166M274 140H284');
    s += orgCaja(220, 44, 130, 'vertebrado', LI, 17) + R(166, 116, 108, 48, 6, '#fff', ' stroke="' + AZ + '" stroke-width="4"') + T(220, 146, 'mamífero', 18, '#0E1024');
    s += orgCaja(82, 124, 148, 'da leche', '#BDEBFF', 16) + orgCaja(82, 158, 148, 'tiene pelo', '#BDEBFF', 16) + orgCaja(358, 124, 148, 'no es reptil', '#FFC9DF', 16) + orgCaja(358, 158, 148, 'no es ave', '#FFC9DF', 16);
    s += orgCaja(112, 234, 132, 'terrestre', '#FFD79C', 16) + orgCaja(328, 234, 132, 'acuático', '#FFD79C', 16);
    s += T(364, 49, '1 clase mayor', 14.5, LI) + T(82, 96, '2 características', 14.5, '#8FDBFF') + T(358, 96, '3 exclusiones', 14.5, '#FF9CC8') + T(220, 275, '4 tipos', 14.5, '#FFC06B');
    return svg(s, 290, 'Mentefacto de mamífero: arriba vertebrado, a la izquierda sus características, a la derecha lo que excluye y abajo sus tipos');
  };
  LAM.orgsinop = function () {
    function llave(x, y1, y2, c) { var m = (y1 + y2) / 2; return D('M' + (x + 14) + ' ' + y1 + 'C' + (x + 2) + ' ' + y1 + ' ' + (x + 10) + ' ' + (m - 6) + ' ' + x + ' ' + m + 'C' + (x + 10) + ' ' + (m + 6) + ' ' + (x + 2) + ' ' + y2 + ' ' + (x + 14) + ' ' + y2, 0, c, 4); }
    var s = orgFondo(250, '#23551F', '#0A180A', 'si') + orgCaja(72, 125, 116, 'Literatura', '#7BE03A', 17) + llave(136, 36, 214, '#fff');
    s += [['narrativa', 52, 'cuento', 'novela'], ['lírica', 125, 'oda', 'elegía'], ['dramática', 198, 'tragedia', 'comedia']].map(function (p) { return orgCaja(212, p[1], 108, p[0], '#C5EE8F', 16) + llave(276, p[1] - 22, p[1] + 22, '#FFC06B') + T(300, p[1] - 8, p[2], 16.5, '#fff', 'start') + T(300, p[1] + 20, p[3], 16.5, '#fff', 'start'); }).join('');
    return svg(s, 250, 'Cuadro sinóptico: con llaves, la literatura se divide en narrativa, lírica y dramática, y cada género en ejemplos');
  };
  LAM.orgdoble = function () {
    var s = orgFondo(230, '#6B2348', '#1D0A16', 'do'), f = [['', 'Costa', 'Sierra', 'Selva'], ['Clima', 'templado', 'frío', 'cálido'], ['Plato', 'ceviche', 'pachamanca', 'juane'], ['Animal', 'pelícano', 'vicuña', 'sachavaca']], x = [18, 100, 206, 324], w = [82, 106, 118, 98];
    f.forEach(function (r, i) { r.forEach(function (t, j) { var h = !i || !j; s += R(x[j], 20 + i * 48, w[j], 48, 0, h ? (i || j ? RO : '#4A1833') : i % 2 ? '#FFF3F8' : '#FFDCEA', ' stroke="#1D0A16" stroke-width="2"') + T(x[j] + w[j] / 2, 50 + i * 48, t, h ? 16.5 : 15.5, '#1D0A16'); }); });
    return svg(s, 230, 'Cuadro de doble entrada que compara clima, plato y animal de la costa, la sierra y la selva');
  };
  LAM.orgpez = function () {
    var s = orgFondo(260, '#6B2348', '#1D0A16', 'pe') + orgLinea('M40 130H300', '#FFB3D3', 7) + orgLinea('M84 58L122 130M196 58L234 130M84 202L122 130M196 202L234 130', '#FFB3D3', 5) + D('M42 130L14 100V160Z', '#FF5FA2');
    s += D('M296 78C352 76 412 100 426 130C412 160 352 184 296 182Z', 'url(#lxRo)', '#8E1F52', 3) + C(392, 112, 6, '#fff') + C(394, 112, 3, '#1B1426') + T(346, 126, 'llegar', 18, '#fff') + T(346, 147, 'tarde', 18, '#fff');
    s += orgCaja(84, 42, 128, 'me dormí', '#FFD9E8', 16) + orgCaja(222, 42, 128, 'hubo tráfico', '#FFD9E8', 16) + orgCaja(84, 218, 128, 'no hay carro', '#FFD9E8', 16) + orgCaja(222, 218, 128, 'llovió', '#FFD9E8', 16);
    return svg(s + T(360, 48, 'cabeza: efecto', 15.5, '#FF9CC8') + T(362, 222, 'espinas: causas', 15.5, '#FFD9E8'), 260, 'Espina de pescado: la cabeza dice llegar tarde y las espinas son cuatro causas');
  };
  LAM.orgcargos = function () {
    var s = orgFondo(240, '#23551F', '#0A180A', 'ca') + orgLinea('M220 52V84M220 84H310M84 146V128H356V146M220 52V178');
    return svg(s + orgCaja(220, 36, 130, 'Dirección', '#7BE03A', 18) + orgCaja(356, 84, 116, 'Secretaría', '#fff', 16) + [[84, 'Primaria'], [220, 'Secundaria'], [356, 'Tesorería']].map(function (p) { return orgCaja(p[0], 162, 118, p[1], '#C5EE8F', 16); }).join('') + orgLinea('M84 178V196M220 178V196') + orgCaja(84, 212, 118, 'profesores', '#E6F8D0', 16) + orgCaja(220, 212, 118, 'profesores', '#E6F8D0', 16), 240, 'Organigrama de un colegio: dirección, secretaría, primaria, secundaria y tesorería');
  };
  LAM.orgvenn = function () {
    var s = orgFondo(250, '#4A2C78', '#150C26', 've') + C(168, 138, 100, '#B98CFF', ' fill-opacity=".45" stroke="#D9BFFF" stroke-width="3"') + C(272, 138, 100, '#1CB0F6', ' fill-opacity=".4" stroke="#8FDBFF" stroke-width="3"');
    s += T(110, 32, 'Cuento', 19, '#E3CBFF') + T(330, 32, 'Novela', 19, '#BDEBFF') + T(118, 130, 'breve', 17, '#fff') + T(118, 156, 'un hecho', 16, '#fff') + T(321, 130, 'extensa', 17, '#fff') + T(320, 156, 'varios hechos', 14, '#fff') + T(220, 118, 'narran', 15.5, '#FFE27A') + T(220, 142, 'tienen', 15.5, '#FFE27A') + T(220, 162, 'personajes', 13, '#FFE27A');
    return svg(s, 250, 'Diagrama de Venn: el cuento es breve, la novela es extensa y ambos narran y tienen personajes');
  };
  LAM.orglinea = function () {
    var s = orgFondo(230, '#3E4A14', '#12170A', 'li') + orgLinea('M24 116H404', LI, 8) + punta(414, 116, 0, LI);
    s += [[66, '1821', 'Independencia', 1], [160, '1824', 'Ayacucho', 0], [254, '1879', 'Guerra del Pacífico', 1], [354, '1993', 'Constitución', 0]].map(function (p) { var u = p[3]; return orgLinea('M' + p[0] + ' 116V' + (u ? 76 : 156), LI, 3) + C(p[0], 116, 11, '#fff', ' stroke="#0E1024" stroke-width="3"') + R(p[0] - 32, u ? 46 : 154, 64, 30, 8, LI) + T(p[0], u ? 67 : 175, p[1], 18, '#0E1024') + T(p[0], u ? 34 : 205, p[2], 15.5, '#fff'); }).join('');
    return svg(s, 230, 'Línea de tiempo del Perú: 1821 Independencia, 1824 Ayacucho, 1879 Guerra del Pacífico y 1993 Constitución');
  };
  LAM.orguve = function () {
    var s = orgFondo(290, '#6B4212', '#1E1206', 'uv') + D('M96 28L220 236L344 28', 0, NA, 9);
    s += T(220, 46, 'PREGUNTA', 15.5, '#FFC06B') + T(220, 70, '¿La planta', 17, '#fff') + T(220, 91, 'necesita luz?', 17, '#fff');
    s += T(66, 100, 'TEORÍA', 15.5, '#FFC06B') + T(66, 124, 'La luz permite', 14.5, '#fff') + T(72, 143, 'la fotosíntesis', 14.5, '#fff') + T(376, 100, 'MÉTODO', 15.5, '#FFC06B') + T(374, 124, 'Una planta al', 14.5, '#fff') + T(372, 143, 'sol y otra sin luz', 14.5, '#fff');
    s += T(82, 184, 'Conclusión:', 14.5, '#FFE2B0') + T(84, 203, 'sí la necesita', 14.5, '#FFE2B0') + T(362, 184, 'Registro:', 14.5, '#FFE2B0') + T(360, 203, 'altura por día', 14.5, '#FFE2B0');
    return svg(s + orgCaja(220, 258, 238, 'Hecho: crecen dos plantas', '#FFD79C', 15.5), 290, 'Uve heurística: al centro la pregunta, a la izquierda la teoría, a la derecha el método y en la punta el hecho observado');
  };
  LAM.orgcruz = function () {
    var s = orgFondo(290, '#1F3E70', '#0A1430', 'cr') + orgLinea('M220 60V230M110 145H330', '#8FDBFF', 5);
    s += [[220, 46, 'ARGUMENTOS', 'sin agua no hay vida', LI], [84, 145, 'CONTEXTO', 'Huacho, verano', RO], [356, 145, 'FINALIDAD', 'no malgastarla', '#7BE03A'], [220, 244, 'CONSECUENCIAS', 'habrá agua para todos', NA]].map(function (p) { var w = p[0] === 220 ? 196 : 144; return R(p[0] - w / 2, p[1] - 30, w, 60, 10, '#10182E', ' stroke="' + p[4] + '" stroke-width="3"') + T(p[0], p[1] - 6, p[2], 15, p[4]) + T(p[0], p[1] + 17, p[3], 15, '#fff'); }).join('');
    return svg(s + R(162, 113, 116, 64, 10, '#fff', ' stroke="' + AZ + '" stroke-width="4"') + T(220, 137, 'TESIS', 14, '#0F6CA6') + T(220, 160, 'Cuida el agua', 14.5, '#0E1024'), 290, 'Cruz categorial: tesis al centro, argumentos arriba, consecuencias abajo, contexto a la izquierda y finalidad a la derecha');
  };
  // Clases de redes: tres cajas con sus ejemplos
  LAM.redclases = function () {
    var s = orgFondo(312, '#33406E', '#0F1430', 'rc');
    [['Generales', LI, ['facebook']], ['Especializadas', AZ, ['linkedin', 'youtube', 'tiktok', 'instagram']], ['De mensajería', '#FF8FC0', ['whatsapp', 'telegram']]].forEach(function (g, k) {
      var y = 14 + k * 98; s += R(16, y, 408, 88, 14, '#0E1024', ' fill-opacity=".55" stroke="' + g[1] + '" stroke-width="2.5"') + T(32, y + 50, g[0], 18, g[1], 'start');
      g[2].forEach(function (n, i) { s += iconoRed(n, 210 + i * 57, y + 44, .88); });
    });
    return svg(s, 312, 'Redes generales, especializadas y de mensajería con sus íconos');
  };
  // ---------- Ortografía I ----------
  var OP = [['#4A5A18', '#141A0A'], ['#14506B', '#081C2C'], ['#6B2348', '#1D0A16'], ['#6B4212', '#1E1206'], ['#4A2C78', '#150C26'], ['#23551F', '#0A180A']], OP8 = OP.concat(OP.slice(0, 2));
  // Fichas de sílabas centradas en x; ton = la que suena más fuerte; la última lleva el 1
  function silabas(x, y, l, ton, c, nums) {
    var z = 18, an = l.map(function (t) { return t.length * 10.5 + 16; }), tot = an.reduce(function (a, b) { return a + b; }, 0) + (l.length - 1) * 5, s = '', p = x - tot / 2;
    l.forEach(function (t, i) {
      var f = i === ton, h = f ? 40 : 32;
      s += R(p, y - h / 2, an[i], h, 8, f ? c : '#E9EDF8', ' stroke="#0E1024" stroke-width="1.5"') + T(p + an[i] / 2, y + 6.5, t, f ? z + 2 : z, '#0E1024');
      if (nums) s += T(p + an[i] / 2, y + 38, l.length - i, 14, f ? c : '#AEB6D6');
      p += an[i] + 5;
    });
    return s;
  }
  // 1 aguda · 2 grave · 3 esdrújula · 4 sobresdrújula: el número cuenta desde el final
  LAM.acentos = function (N) {
    var s = cmDefs() + paneles(4, 178, OP, function (k) {
      if (k === 0) return G('translate(108 74)', R(-52, -24, 62, 40, 5, '#E9EDF8', ' stroke="#0E1024" stroke-width="1.5"') + D('M12 -12H34L48 4V16H12Z', RO, '#0E1024', 1.5) + D('M18 -7H31L39 3H18Z', '#BDEBFF') + C(-32, 18, 9, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + C(30, 18, 9, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"')) + silabas(108, 126, ['ca', 'mión'], 1, LI, 1);
      if (k === 1) return G('translate(108 72)', R(-6, 2, 12, 28, 3, '#8A5A2B') + C(-18, -4, 18, '#3F9A2A') + C(18, -4, 18, '#3F9A2A') + C(0, -18, 21, '#58B02A') + C(-8, -20, 4, '#FF5C5C') + C(14, -6, 4, '#FF5C5C') + C(-20, 2, 4, '#FF5C5C')) + silabas(108, 126, ['ár', 'bol'], 0, AZ, 1);
      if (k === 2) return G('translate(108 72)', D('M-34 6C-30 -20 0 -26 14 -12L30 -8L16 -2C14 18 -18 24 -34 6Z', '#FFC93C', '#9A5E00', 1.5) + D('M-26 2C-14 -10 0 -6 4 4C-6 12 -20 12 -26 2Z', '#FF9600') + D('M-32 4L-50 -4L-46 10Z', '#FF9600') + C(8, -10, 2.8, '#1B1426') + D('M-8 18V28M2 17V28', 0, '#FF9600', 3)) + silabas(108, 126, ['pá', 'ja', 'ro'], 0, RO, 1);
      return G('translate(108 72)', D('M-26 -8H26L20 28H-20Z', '#FF9600', '#5E2E00', 1.5) + D('M-14 -8C-14 -28 14 -28 14 -8', 0, '#FFD79C', 3.5) + C(-16, -14, 9, '#E33') + R(2, -26, 10, 20, 3, '#7BE03A')) + silabas(108, 126, ['cóm', 'pra', 'me', 'lo'], 0, NA, 1);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 184); }).join(''), 370, 'Palabra aguda, grave, esdrújula y sobresdrújula con su sílaba tónica');
  };
  // 1 creciente · 2 decreciente · 3 homogéneo · 4 triptongo · 5 hiato simple · 6 hiato acentual
  LAM.vocalicas = function (N) {
    function pal(l, c) { var tot = l.reduce(function (a, t) { return a + t[0].length * 11 + 14; }, 0) + (l.length - 1) * 5, p = 108 - tot / 2; return l.map(function (t) { var w = t[0].length * 11 + 14, h = R(p, 116, w, 34, 8, t[1] ? c : '#E9EDF8', ' stroke="#0E1024" stroke-width="1.5"') + T(p + w / 2, 139, t[0], 19, '#0E1024'); p += w + 5; return h; }).join(''); }
    var s = cmDefs() + paneles(6, 164, OP, function (k) {
      if (k === 0) return G('translate(108 74)', R(-22, -34, 44, 68, 4, '#A9652B', ' stroke="#3E1606" stroke-width="2"') + R(-15, -27, 30, 24, 3, '#C98645') + R(-15, 4, 30, 23, 3, '#C98645') + C(14, 1, 3.5, '#FFD21A')) + pal([['puer', 1], ['ta', 0]], LI);
      if (k === 1) return G('translate(108 74)', R(-44, -18, 88, 14, 5, '#1CB0F6', ' stroke="#0E1024" stroke-width="1.5"') + [-38, -28, -18, -8, 2, 12, 22, 32].map(function (x) { return R(x, -5, 6, 26, 2, '#5CCBFF'); }).join('')) + pal([['pei', 1], ['ne', 0]], AZ);
      if (k === 2) return G('translate(108 74)', [[-46, 44, 22], [-22, 62, 24], [4, 36, 20], [26, 54, 22]].map(function (b, i) { return R(b[0], 32 - b[1], b[2], b[1], 2, ['#FF9CC8', '#E3CBFF', '#8FDBFF', '#FFC06B'][i], ' stroke="#0E1024" stroke-width="1.2"') + [0, 1, 2].map(function (q) { return 32 - b[1] + 8 + q * 13 < 26 ? R(b[0] + 5, 32 - b[1] + 7 + q * 13, 5, 6, 1, '#1B1426') + R(b[0] + 13, 32 - b[1] + 7 + q * 13, 5, 6, 1, '#1B1426') : ''; }).join(''); }).join('')) + pal([['ciu', 1], ['dad', 0]], RO);
      if (k === 3) return G('translate(108 74)', D('M-22 -20C-46 -20 -44 -36 -40 -38C-36 -26 -28 -28 -18 -26ZM22 -20C46 -20 44 -36 40 -38C36 -26 28 -28 18 -26Z', '#F4E3C4', '#6E3F22', 1.5) + D('M-24 -22C-14 -32 14 -32 24 -22C24 4 16 14 14 24C8 34 -8 34 -14 24C-16 14 -24 4 -24 -22Z', '#A8653C', '#3E1606', 1.5) + E(0, 22, 14, 10, '#EDB48A') + C(-5, 21, 2.2, '#3E1606') + C(5, 21, 2.2, '#3E1606') + C(-10, -6, 3.5, '#1B1426') + C(10, -6, 3.5, '#1B1426')) + pal([['buey', 1]], NA);
      if (k === 4) return G('translate(108 72)', C(-22, 0, 24, '#FFD21A', ' stroke="#0E1024" stroke-width="1.5"') + D('M-32 -5Q-29 -10 -26 -5M-18 -5Q-15 -10 -12 -5M-34 5C-30 18 -14 18 -10 5Z', 0, '#1B1426', 2.5) + C(26, 6, 24, '#8FDBFF', ' stroke="#0E1024" stroke-width="1.5"') + D('M15 1Q18 -4 21 1M31 1Q34 -4 37 1M16 19C20 9 32 9 36 19', 0, '#1B1426', 2.5)) + pal([['te', 1], ['a', 1], ['tro', 0]], '#B98CFF');
      return G('translate(108 74)', D('M-26 -28L-14 -22H14L26 -28C30 4 26 32 0 34C-26 32 -30 4 -26 -28Z', '#8A5A2B', '#3E1606', 1.5) + E(0, 14, 15, 17, '#E9C49A') + C(-11, -6, 11, '#fff') + C(11, -6, 11, '#fff') + C(-9, -5, 5, '#1B1426') + C(9, -5, 5, '#1B1426') + D('M-4 4H4L0 11Z', '#FF9600')) + pal([['bú', 1], ['ho', 1]], '#7BE03A');
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 170); }).join(''), 512, 'Diptongos, triptongo e hiatos con su palabra separada en sílabas');
  };
  // Tilde diacrítica: cada panel, una frase con las dos palabras
  LAM.diacritica = function (N) {
    var F = [['Tú lees', 'tu libro.'], ['Él trajo', 'el pan.'], ['A mí me gusta', 'mi barrio.'], ['Si vienes,', 'dile que sí.'], ['Te sirvo', 'una taza de té.'], ['Dile que me dé', 'pan de yema.'], ['Sé que Ana', 'se fue.'], ['Quiero más,', 'mas no hay.']];
    var s = cmDefs() + paneles(8, 142, OP8, function (k) {
      var i = k % 2, w = k === 2 || k === 4 || k === 5 ? 124 : 108, x = i ? 14 : 202 - w;
      return persona(i ? 174 : 44, 92, .58, i ? -1 : 1, { f: (k + (k >> 1)) % 2, m: 1, p: k % 3 ? 'a' : 'b', h: k % 3 ? 'a' : 'b', r: ['a', 'b', 'c'][k % 3] }) + globo(x, 38, w, 48, i ? 154 : 64, 100, ['#fff', '#E9F7FF'][i], F[k]);
    });
    return svg(s + F.map(function (f, k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 148); }).join(''), 594, 'Ocho parejas de palabras que se distinguen por la tilde diacrítica');
  };
  // 1 adverbio en -mente · 2 compuesta sin guion · 3 con guion · 4 verbo con pronombre
  LAM.casostilde = function (N) {
    function cj(x, y, t, c) { var w = t.length * 9.6 + 16; return R(x - w / 2, y - 17, w, 34, 8, c, ' stroke="#0E1024" stroke-width="1.5"') + T(x, y + 6, t, 17, '#0E1024'); }
    var s = cmDefs() + paneles(4, 150, OP, function (k) {
      var ba = flecha('M108 82V94', '#fff') + punta(108, 97, 90, '#fff');
      if (k === 0) return cj(60, 58, 'fácil', LI) + T(104, 64, '+', 22, '#fff') + cj(156, 58, 'mente', '#E9EDF8') + ba + cj(108, 122, 'fácilmente', LI);
      if (k === 1) return cj(58, 58, 'tío', AZ) + T(104, 64, '+', 22, '#fff') + cj(154, 58, 'vivo', '#E9EDF8') + ba + cj(108, 122, 'tiovivo', AZ);
      if (k === 2) return cj(58, 58, 'teórico', '#FF9CC8') + T(108, 64, '+', 22, '#fff') + cj(162, 58, 'práctico', '#FFC9DF') + ba + cj(108, 122, 'teórico-práctico', '#FF9CC8');
      return cj(46, 58, 'di', NA) + T(78, 64, '+', 22, '#fff') + cj(112, 58, 'me', '#E9EDF8') + T(146, 64, '+', 22, '#fff') + cj(178, 58, 'lo', '#E9EDF8') + ba + cj(108, 122, 'dímelo', NA);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 156); }).join(''), 314, 'Cómo se tildan los adverbios en mente, las palabras compuestas y los verbos con pronombre');
  };
  // 1 inicio y punto · 2 nombres propios · 3 lugares · 4 instituciones · 5 fiestas y épocas · 6 siglas
  LAM.mayus = function (N) {
    var s = cmDefs() + paneles(6, 152, OP, function (k) {
      if (k === 0) return R(28, 42, 160, 92, 8, '#FFF8E4', ' stroke="#C09A66" stroke-width="2"') + D('M40 74H176M40 98H176M40 122H176', 0, '#C9D3EE', 1.5) + T(42, 70, 'Hoy llueve.', 17, '#1B1730', 'start') + T(42, 94, 'Mañana habrá', 17, '#1B1730', 'start') + T(42, 118, 'sol.', 17, '#1B1730', 'start');
      if (k === 1) return persona(58, 94, .62, 1, { f: 1, p: 'a', h: 'a', r: 'b' }) + G('translate(150 84)', D('M-24 -16C-38 -14 -36 10 -26 10ZM24 -16C38 -14 36 10 26 10Z', '#6E3F22') + D('M-22 -10C-20 -26 20 -26 22 -10C26 14 14 24 0 24C-14 24 -26 14 -22 -10Z', '#D9A066', '#6E3F22', 1.5) + C(-8, -4, 3, '#1B1426') + C(8, -4, 3, '#1B1426') + E(0, 7, 6, 4.5, '#1B1426') + D('M-6 14Q0 19 6 14', 0, '#1B1426', 2)) + R(22, 122, 72, 22, 11, '#8FDBFF') + T(58, 138, 'Lucía', 15, '#0E1024') + R(116, 122, 68, 22, 11, '#8FDBFF') + T(150, 138, 'Fido', 15, '#0E1024');
      if (k === 2) return D('M8 118L58 52L92 96L122 62L208 118Z', '#6E7FC0') + D('M58 52L44 71L56 66L64 72L72 70ZM122 62L111 74L122 72L134 72Z', '#fff') + D('M4 112H212V146H4Z', '#1CA3E0') + D('M14 124q8 -6 16 0t16 0M160 134q8 -6 16 0t16 0', 0, '#BDEBFF', 2.5) + T(108, 137, 'río Huaura', 18, '#fff');
      if (k === 3) return D('M36 74L108 42L180 74Z', '#E9EDF8', '#0E1024', 1.5) + R(42, 76, 132, 48, 2, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.5"') + [54, 80, 126, 152].map(function (x) { return R(x, 78, 10, 44, 2, '#fff'); }).join('') + R(98, 90, 20, 34, 2, '#7A2E10') + R(34, 122, 148, 24, 6, NA) + T(108, 139, 'Poder Judicial', 16, '#0E1024');
      if (k === 4) return R(48, 44, 120, 96, 10, '#fff', ' stroke="#0E1024" stroke-width="1.5"') + D('M48 54Q48 44 58 44H158Q168 44 168 54V66H48Z', '#E32020') + T(108, 61, 'julio', 15, '#fff') + T(108, 100, '28', 34, '#1B1730') + T(108, 126, 'Fiestas Patrias', 14.5, '#6A2BC2');
      return R(30, 48, 156, 88, 10, '#E9F7FF', ' stroke="#0E1024" stroke-width="1.5"') + R(30, 48, 156, 24, 10, '#1CB0F6') + T(108, 66, 'DNI', 18, '#0E1024') + G('translate(64 104) scale(.42)', persona(0, 0, 1, 1, { p: 'b', h: 'b', r: 'b' })) + T(138, 96, 'Perú', 16, '#1B1730') + D('M106 108H172M106 120H158', 0, '#9BB0C9', 4);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 158); }).join(''), 476, 'Seis usos de la mayúscula con su ejemplo');
  };
  // Público, publico, publicó: la fuerza de voz cambia el significado
  LAM.publico = function () {
    var s = cmDefs() + orgFondo(300, '#14506B', '#081C2C', 'pu');
    [[['pú', 'bli', 'co'], 0, 'la gente que mira', LI], [['pu', 'bli', 'co'], 1, 'yo, ahora', '#FF9CC8'], [['pu', 'bli', 'có'], 2, 'ella, ayer', NA]].forEach(function (f, k) {
      var y = 52 + k * 96; s += silabas(128, y, f[0], f[1], f[3]) + T(128, y + 42, f[2], 16, '#fff');
      s += k === 0 ? [296, 338, 380].map(function (x, i) { return persona(x, y + 4, .5, 1, { f: i % 2, m: 1, p: i ? 'a' : 'b', h: i ? 'a' : 'b', r: ['a', 'b', 'c'][i] }); }).join('') : k === 1 ? persona(306, y + 4, .54, 1, { p: 'a', h: 'b', r: 'b' }) + telefono(364, y + 2, .72, D('M-8 -8L0 -18L8 -8M0 -18V8', 0, '#1CB0F6', 4)) : persona(306, y + 4, .54, 1, { f: 1, p: 'b', h: 'a', r: 'a' }) + telefono(364, y + 2, .72, D('M-9 -2L-2 6L10 -10', 0, '#2EA62E', 4.5));
    });
    return svg(s, 300, 'Público, publico y publicó: cambia la sílaba tónica y cambia el significado');
  };
  // Vocales abiertas en el aeropuerto; cerradas en el iglú
  LAM.vocales = function () {
    var s = cmDefs() + orgFondo(250, '#33406E', '#0F1430', 'vo') + R(14, 14, 200, 222, 14, '#0E1024', ' fill-opacity=".45" stroke="#C6E000" stroke-width="2.5"') + R(226, 14, 200, 222, 14, '#0E1024', ' fill-opacity=".45" stroke="#1CB0F6" stroke-width="2.5"');
    s += T(114, 42, 'abiertas', 19, LI) + T(326, 42, 'cerradas', 19, '#8FDBFF');
    s += G('translate(112 100)', D('M-66 6C-60 -10 20 -12 60 -4C70 0 70 8 58 10L-52 14C-62 14 -68 12 -66 6Z', '#E9EDF8', '#0E1024', 1.5) + D('M-60 4L-72 -24H-60L-42 -2Z', '#FF5FA2') + D('M-6 6L-34 38H-18L22 8Z', '#1CB0F6', '#0E1024', 1.2) + [-30, -14, 2, 18, 34].map(function (x) { return C(x, -1, 3, '#33406E'); }).join(''));
    s += G('translate(326 104)', D('M-56 30C-56 -44 56 -44 56 30Z', '#EAF7FF', '#5CA9D6', 2) + D('M-54 10H54M-42 -10H42M-26 -10V10M8 -10V10M-40 10V30M34 10V30M-10 -26V-10M20 -24V-10', 0, '#8CC6E8', 2) + D('M-16 30V16C-16 2 16 2 16 16V30Z', '#1B3A5C', '#5CA9D6', 2));
    s += ['a', 'e', 'o'].map(function (v, i) { return C(54 + i * 60, 176, 23, LI, ' stroke="#0E1024" stroke-width="2"') + T(54 + i * 60, 184, v, 26, '#0E1024'); }).join('') + ['i', 'u'].map(function (v, i) { return C(296 + i * 60, 176, 23, AZ, ' stroke="#0E1024" stroke-width="2"') + T(296 + i * 60, 184, v, 26, '#0E1024'); }).join('');
    s += T(114, 224, 'aeropuerto', 17, '#fff') + T(326, 224, 'iglú', 17, '#fff');
    return svg(s, 250, 'Vocales abiertas a, e, o en el aeropuerto; vocales cerradas i, u en el iglú');
  };
  // Interrogativos: con tilde al preguntar, aunque no haya signos
  LAM.preguntas = function () {
    var s = cmDefs() + orgFondo(306, '#6B2348', '#1D0A16', 'pq');
    s += persona(56, 84, .66, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + globo(112, 34, 210, 46, 88, 86, '#fff', ['¿Dónde vives?']) + T(376, 64, 'directa', 16, LI);
    s += persona(56, 176, .66, 1, { m: 1, p: 'b', h: 'b', r: 'b' }) + globo(112, 126, 210, 46, 88, 178, '#E9F7FF', ['Dime dónde vives.']) + T(376, 156, 'indirecta', 16, '#8FDBFF');
    s += persona(56, 264, .5, 1, { f: 1, m: 1, p: 'b', h: 'a', r: 'c' }) + globo(112, 216, 210, 46, 86, 262, '#D9DEEC', ['La casa donde vivo.']) + T(376, 246, 'relativo', 16, '#FFC06B');
    return svg(s, 306, 'Pregunta directa e indirecta con tilde; relativo sin tilde');
  };
  // ---------- Ortografía II ----------
  // Palabra con las letras entre [ ] en color, sobre una ficha clara
  function marcada(x, y, t, z, c) {
    var limpio = t.replace(/[\[\]]/g, ''), w = limpio.length * z * .64 + 18;
    return R(x - w / 2, y - z * .95, w, z * 1.75, 8, '#fff', ' stroke="#0E1024" stroke-width="1.5"') + '<text x="' + x + '" y="' + (y + z * .28) + '" text-anchor="middle" font-family="Nunito" font-size="' + z + '" font-weight="1000" fill="#1B1730">' + t.replace(/\[([^\]]+)\]/g, '<tspan fill="' + c + '">$1</tspan>') + '</text>';
  }
  var DIB = {
    vaca: function () { return D('M-34 -10C-34 -20 18 -22 22 -14V10H-34Z', '#fff', '#0E1024', 1.5) + D('M-22 -16C-10 -20 -8 -4 -18 -4ZM4 -16C14 -16 14 2 4 0Z', '#2A2140') + D('M-28 10V28M-18 10V28M8 10V28M18 10V28', 0, '#fff', 5) + D('M20 -20C32 -26 42 -18 40 -6C38 4 26 4 22 -4Z', '#fff', '#0E1024', 1.5) + E(38, -3, 7, 6, '#FFB3C7') + C(30, -13, 2, '#1B1426') + D('M24 -20L20 -28M34 -22L38 -29', 0, '#E9C49A', 3) + D('M-34 -10L-42 6', 0, '#fff', 2.5); },
    baca: function () { return D('M-42 6L-30 6L-20 -8H16L30 6H42V20H-42Z', RO, '#0E1024', 1.5) + D('M-24 5L-16 -4H-4V5ZM2 5V-4H14L22 5Z', '#BDEBFF') + C(-24, 21, 8, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + C(24, 21, 8, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + D('M-22 -13H18M-16 -13V-8M12 -13V-8', 0, '#FFD21A', 3.5) + R(-16, -30, 16, 15, 2, '#A9652B', ' stroke="#3E1606" stroke-width="1.2"') + R(2, -26, 12, 11, 2, '#5CCBFF', ' stroke="#0E1024" stroke-width="1.2"'); },
    tubo: function () { return D('M-34 -14H10C26 -14 30 -4 30 8V28H12V10C12 5 10 4 4 4H-34Z', '#9BB0C9', '#0E1024', 1.5) + R(-40, -18, 10, 26, 3, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.5"') + R(8, 22, 26, 9, 3, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.5"'); },
    tuvo: function () { return persona(-14, 14, .46, 1, { f: 1, p: 'a', h: 'a', r: 'b' }) + D('M12 -18H40V-10C40 4 32 8 26 8C20 8 12 4 12 -10Z', '#FFD21A', '#9A5E00', 1.5) + R(23, 8, 6, 10, 0, '#FFD21A') + R(15, 18, 22, 8, 2, '#8A5A2B') + D('M12 -14C4 -14 4 -2 14 0M40 -14C48 -14 48 -2 38 0', 0, '#FFD21A', 3); },
    hola: function () { return persona(-12, 14, .5, 1, { m: 1, p: 'b', h: 'b', r: 'b' }) + G('translate(30 -4)', R(-8, -4, 16, 16, 6, '#C98B5E') + D('M-6 -2V-14M-1 -4V-18M4 -4V-16M8 2L14 -6', 0, '#C98B5E', 4.5) + D('M-14 -18Q-18 -10 -14 -2M20 -22Q24 -14 20 -6', 0, '#fff', 2)); },
    ola: function () { return D('M-42 28V10C-24 10 -22 -24 8 -24C28 -24 34 -8 24 0C24 -10 12 -14 6 -6C-2 6 16 14 42 12V28Z', '#1CA3E0', '#0E1024', 1.5) + D('M-28 16C-14 12 -10 -12 8 -16', 0, '#BDEBFF', 3) + C(30, -10, 3, '#fff') + C(24, -26, 2.5, '#fff') + D('M-34 24q8 -6 16 0t16 0t16 0t16 0', 0, '#BDEBFF', 2.5); },
    casa: function () { return R(-24, -4, 48, 32, 2, '#FFE2A8', ' stroke="#0E1024" stroke-width="1.5"') + D('M-34 -2L0 -30L34 -2Z', '#E33B3B', '#0E1024', 1.5) + R(-6, 8, 13, 20, 1, '#8A5A2B') + R(-20, 5, 9, 9, 1, '#5CCBFF') + R(12, 5, 9, 9, 1, '#5CCBFF'); },
    caza: function () { return D('M-28 -22C6 -26 24 0 22 28', 0, '#A9652B', 4.5) + D('M-28 -22L22 28', 0, '#fff', 1.5) + D('M-32 28L18 -20', 0, '#E9C49A', 3) + D('M26 -28L10 -22L20 -12Z', '#C9D3EE', '#0E1024', 1.2) + D('M-36 32L-34 20L-24 30Z', '#FF5C5C'); },
    cocer: function () { return D('M-28 -6H28V14C28 22 22 26 14 26H-14C-22 26 -28 22 -28 14Z', '#9BB0C9', '#0E1024', 1.5) + D('M-28 0H-38M28 0H38', 0, '#1B1426', 5) + R(-31, -12, 62, 7, 3, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.2"') + D('M-12 -17q-6 -6 0 -12M2 -17q-6 -6 0 -12M16 -17q-6 -6 0 -12', 0, '#fff', 2.5) + D('M-14 34L-9 27L-4 34L1 27L6 34L11 27L15 34Z', '#FF9600'); },
    coser: function () { return R(-34, -20, 26, 42, 3, RO, ' stroke="#0E1024" stroke-width="1.5"') + R(-38, -25, 34, 7, 2, '#E9C49A') + R(-38, 20, 34, 7, 2, '#E9C49A') + D('M-34 -10H-8M-34 0H-8M-34 10H-8', 0, '#B8246F', 1.8) + D('M-8 12C12 28 -2 -22 26 -18', 0, RO, 2.2) + D('M30 -24L12 26', 0, '#E9EDF8', 3.5) + E(29, -21, 1.4, 3, '#1B1426'); },
    ciervo: function () { return D('M-10 -14C-18 -20 -20 -28 -18 -34M-16 -24L-26 -28M10 -14C18 -20 20 -28 18 -34M16 -24L26 -28', 0, '#E9C49A', 3.5) + D('M-12 -8L-30 -12L-16 2ZM12 -8L30 -12L16 2Z', '#A9652B', '#3E1606', 1.2) + D('M-14 -14C-6 -20 6 -20 14 -14C16 4 8 14 6 24C3 30 -3 30 -6 24C-8 14 -16 4 -14 -14Z', '#C07A3E', '#3E1606', 1.5) + C(-7, -2, 2.6, '#1B1426') + C(7, -2, 2.6, '#1B1426') + E(0, 24, 4.5, 3.5, '#1B1426'); },
    siervo: function () { return persona(-10, 14, .5, 1, { p: 'b', h: 'a', r: 'c' }) + D('M12 6H44', 0, '#C9D3EE', 4) + D('M16 4C16 -14 40 -14 40 4Z', '#E9EDF8', '#0E1024', 1.3) + C(28, -12, 2.6, '#FFD21A'); }
  };
  // Homófonas: 1 vaca/baca · 2 tubo/tuvo · 3 hola/ola · 4 casa/caza · 5 cocer/coser · 6 ciervo/siervo
  LAM.homofonas = function (N) {
    var P = [['vaca', '[v]aca', 'baca', '[b]aca'], ['tubo', 'tu[b]o', 'tuvo', 'tu[v]o'], ['hola', '[h]ola', 'ola', 'ola'], ['casa', 'ca[s]a', 'caza', 'ca[z]a'], ['cocer', 'co[c]er', 'coser', 'co[s]er'], ['ciervo', '[c]iervo', 'siervo', '[s]iervo']];
    var s = cmDefs() + paneles(6, 152, OP, function (k) {
      var p = P[k];
      return D('M108 48V140', 0, '#fff', 1.5, ' stroke-opacity=".35" stroke-dasharray="4 5"') + G('translate(56 78)', DIB[p[0]]()) + G('translate(160 78)', DIB[p[2]]()) + marcada(56, 128, p[1], 17, '#C2185B') + marcada(160, 128, p[3], 17, '#0A6FB0');
    });
    return svg(s + P.map(function (p, k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 158); }).join(''), 476, 'Seis parejas de palabras homófonas con su dibujo');
  };
  // Frase en grande con el signo resaltado entre [ ]; dibujo encima
  function frase(y, l, z) {
    return l.map(function (t, i) { return '<text x="108" y="' + (y + i * (z + 6)) + '" text-anchor="middle" font-family="Nunito" font-size="' + z + '" font-weight="900" fill="#fff">' + t.replace(/\[([^\]]+)\]/g, '<tspan fill="#FFD21A" font-size="' + (z + 9) + '">$1</tspan>') + '</text>'; }).join('');
  }
  // 1 enumerativa · 2 vocativa · 3 explicativa · 4 elíptica · 5 hiperbática · 6 conjuntiva
  LAM.comas = function (N) {
    var s = cmDefs() + paneles(6, 168, OP, function (k) {
      if (k === 0) return C(54, 72, 18, '#E33B3B', ' stroke="#0E1024" stroke-width="1.5"') + D('M54 56Q58 48 64 48', 0, '#3F9A2A', 3) + D('M90 56C92 82 114 92 130 78C116 80 102 70 98 54Z', '#FFD21A', '#9A5E00', 1.5) + [[158, 66], [170, 66], [152, 77], [164, 77], [176, 77], [158, 88], [170, 88]].map(function (p) { return C(p[0], p[1], 6.5, '#9B4FD9'); }).join('') + frase(120, ['Compré manzana[,]', 'plátano y uva.'], 18);
      if (k === 1) return persona(60, 76, .5, 1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + persona(156, 76, .5, -1, { p: 'b', h: 'b', r: 'b' }) + ondas(88, 60, AZ, 0, .7) + frase(140, ['Luis[,] ven aquí.'], 20);
      if (k === 2) return persona(96, 70, .44, 1, { p: 'b', h: 'a', r: 'c' }) + D('M150 48H182V84H150Z', '#fff', '#0E1024', 1.3) + D('M156 58H176M156 66H176M156 74H170', 0, '#9BB0C9', 2.5) + frase(124, ['Vallejo[,] el poeta[,]', 'nació en 1892.'], 18);
      if (k === 3) return G('translate(62 74)', D('M-20 -12H16V6C16 16 8 20 -2 20C-12 20 -20 16 -20 6Z', '#fff', '#0E1024', 1.5) + D('M16 -6C28 -6 28 10 14 10', 0, '#fff', 4) + E(-2, -12, 18, 4, '#6E3F22')) + G('translate(152 74)', D('M-14 -18H14L10 22H-10Z', '#BDEBFF', '#0E1024', 1.5) + D('M-12 -4H12L10 20H-10Z', '#FF9600')) + frase(120, ['Yo tomo café;', 'Ana[,] jugo.'], 18);
      if (k === 4) return C(108, 76, 26, '#FFD21A', ' fill-opacity=".9"') + D('M40 92H176', 0, '#FF9600', 3) + D('M108 40V46M74 54L79 59M142 54L137 59M62 80H69M147 80H154', 0, '#FFD21A', 3) + frase(120, ['Al amanecer[,]', 'Rosa salió a correr.'], 18);
      return G('translate(68 72)', D('M-22 -20C-22 -24 22 -24 22 -20V18C22 22 0 18 0 22C0 18 -22 22 -22 18Z', '#fff', '#0E1024', 1.5) + D('M0 -20V20M-16 -10H-6M-16 -2H-6M6 -10H16M6 -2H16', 0, '#9BB0C9', 2.5)) + G('translate(152 72)', C(0, 0, 22, '#8FDBFF', ' stroke="#0E1024" stroke-width="1.5"') + D('M-10 -4Q-7 -8 -4 -4M4 -4Q7 -8 10 -4M-9 12C-6 4 6 4 9 12', 0, '#1B1426', 2.5)) + frase(120, ['Estudió mucho[,]', 'pero no durmió.'], 18);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 174); }).join(''), 524, 'Seis clases de coma con su ejemplo');
  };
  function signos(N, l, titulo) {
    var s = cmDefs() + paneles(l.length, 150, OP, function (k) { return C(108, 64, 25, CO[k % CO.length], ' stroke="#0E1024" stroke-width="2"') + T(108, 64 + (l[k][2] || 11), l[k][0], l[k][3] || 34, '#0E1024') + frase(l[k][1].length > 1 ? 110 : 120, l[k][1], 17); });
    return svg(s + l.map(function (p, k) { return L(N, k, k % 2 ? 330 : 110, 24 + Math.floor(k / 2) * 156); }).join(''), Math.ceil(l.length / 2) * 156 + 2, titulo);
  }
  // 1 punto · 2 punto y coma · 3 dos puntos · 4 puntos suspensivos
  LAM.puntos = function (N) { return signos(N, [['.', ['Llegó tarde[.]', 'Nadie lo vio.'], 6, 48], [';', ['Unos leen[;]', 'otros, escriben.'], 10, 42], [':', ['Trajo dos cosas[:]', 'pan y queso.'], 11, 42], ['…', ['No sé[…]', 'tal vez vaya.'], 3, 40]], 'Punto, punto y coma, dos puntos y puntos suspensivos en una frase'); };
  // 1 interrogación y exclamación · 2 paréntesis · 3 comillas · 4 raya · 5 guion · 6 diéresis
  LAM.dobles = function (N) { return signos(N, [['¿?', ['Si llueve,', '[¿]vendrás[?]'], 9, 28], ['( )', ['Nació en Huacho', '[(]Lima[)].'], 9, 27], ['« »', ['Dijo:', '[«]Ya regreso[»].'], 9, 27], ['—', ['[—]Hola [—]dijo Ana.'], 12, 36], ['-', ['curso', 'teórico[-]práctico'], 12, 44], ['ü', ['ping[ü]ino'], 10, 34]], 'Signos dobles, raya, guion y diéresis en una frase'); };
  // Figuras de letras: dibujo arriba y palabra con su grafía en color
  function letras(id, l, titulo, a, b) {
    var n = l.length, w = 412 / n;
    return svg(cmDefs() + orgFondo(200, a, b, id) + l.map(function (p, i) { var x = 14 + w * (i + .5); return G('translate(' + x + ' 78) scale(' + (n > 2 ? 1.25 : 1.5) + ')', p[0]) + marcada(x, 154, p[1], n > 2 ? 18 : 22, '#C2185B'); }).join(''), 200, titulo);
  }
  LAM.letrasbv = function () { return letras('lb', [[R(-38, -16, 50, 36, 4, '#fff', ' stroke="#0E1024" stroke-width="1.5"') + D('M12 -8H28L38 6V20H12Z', '#fff', '#0E1024', 1.5) + D('M16 -3H26L32 6H16Z', '#8FDBFF') + D('M-20 -8V10M-29 1H-11', 0, '#E33B3B', 6) + C(-24, 21, 8, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + C(22, 21, 8, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + R(2, -22, 8, 6, 2, '#E33B3B'), 'a[mb]ulancia'], [R(-32, -20, 64, 42, 4, '#FFF8E4', ' stroke="#0E1024" stroke-width="1.5"') + D('M-32 -18L0 6L32 -18', 0, '#C09A66', 2.5) + C(0, 5, 7, '#E33B3B'), 'e[nv]iar']], 'Ambulancia con mb y enviar con nv', '#14506B', '#081C2C'); };
  LAM.letrasgj = function () { return letras('lg', [[G('rotate(35)', R(-4, -40, 8, 38, 2, '#6E3F22') + E(0, 0, 14, 12, '#E08A2E') + E(0, 16, 18, 15, '#E08A2E') + C(0, 6, 5.5, '#3E1606') + D('M0 -38V22', 0, '#fff', 1) + R(-7, 20, 14, 4, 1, '#3E1606')), '[gui]tarra'], [E(0, 2, 20, 28, '#1B2238') + E(0, 8, 13, 20, '#fff') + C(-7, -13, 5, '#fff') + C(7, -13, 5, '#fff') + C(-6, -12, 2.4, '#1B1426') + C(6, -12, 2.4, '#1B1426') + D('M-5 -7H5L0 0Z', '#FF9600') + E(-8, 29, 7, 3.5, '#FF9600') + E(8, 29, 7, 3.5, '#FF9600'), 'pin[güi]no'], [[0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return G('rotate(' + a + ' 0 -8)', E(0, -26, 6, 10, '#FFD21A', ' stroke="#C98500" stroke-width="1"')); }).join('') + D('M0 6V32M0 24C10 14 16 18 16 18C14 28 4 28 0 26', '#3F9A2A', '#3F9A2A', 3.5) + C(0, -8, 11, '#6E3F22'), '[gi]rasol']], 'Guitarra, pingüino y girasol: tres usos de la letra g', '#4A2C78', '#150C26'); };
  LAM.letrash = function () { return letras('lh', [[D('M0 -28C18 -28 26 2 26 10C26 24 14 30 0 30C-14 30 -26 24 -26 10C-26 2 -18 -28 0 -28Z', '#FFF3DC', '#C09A66', 1.5) + E(-9, -4, 5, 9, '#fff'), '[hue]vo'], [G('rotate(-30)', R(-24, -6, 48, 12, 3, '#fff') + C(-26, -7, 8, '#fff') + C(-26, 7, 8, '#fff') + C(26, -7, 8, '#fff') + C(26, 7, 8, '#fff')), '[hue]so'], [G('rotate(-8)', D('M-24 -12L0 -24L24 -12V14L0 27L-24 14Z', '#8FDBFF', '#fff', 1.5) + D('M-24 -12L0 0L24 -12M0 0V27', 0, '#fff', 2) + D('M-16 -2V8M10 4L16 1', 0, '#fff', 2.5)), '[hie]lo']], 'Huevo, hueso y hielo llevan h', '#6B4212', '#1E1206'); };
  LAM.letrasz = function () { function lz(x, a, c) { return G('translate(' + x + ' 0) rotate(' + a + ')', R(-5, -20, 10, 38, 0, c, ' stroke="#0E1024" stroke-width="1.2"') + D('M-5 18H5L0 30Z', '#F0D2A8', '#0E1024', 1.2) + D('M-2 25H2L0 30Z', '#1B1426') + R(-5, -27, 10, 7, 2, '#FF9CC8', ' stroke="#0E1024" stroke-width="1.2"')); } return letras('lz', [[lz(0, 20, '#FFD21A'), 'lápi[z]'], [lz(-20, 14, '#FFD21A') + lz(0, 14, '#5CCBFF') + lz(20, 14, '#7BE03A'), 'lápi[c]es']], 'Lápiz con z; lápices con c', '#23551F', '#0A180A'); };
  LAM.letrasll = function () { return letras('ll', [[G('rotate(-35)', C(-20, 0, 13, 'none', ' stroke="#FFD21A" stroke-width="7"') + D('M-7 0H32M22 0V11M31 0V11', 0, '#FFD21A', 6.5)), '[ll]ave'], [D('M-34 12H34L24 28H-24Z', '#E9EDF8', '#0E1024', 1.5) + D('M0 8V-30L24 6Z', '#FF5FA2', '#0E1024', 1.2) + D('M-4 8V-22L-24 6Z', '#fff', '#0E1024', 1.2) + D('M-40 32q8 -6 16 0t16 0t16 0t16 0t16 0', 0, '#5CCBFF', 3), '[y]ate']], 'Llave con ll; yate con y', '#6B2348', '#1D0A16'); };
  // ---- Morfología: palabras cortadas en piezas de color ----
  // Verde lima = raíz, celeste = derivativo, rosa = flexivo, naranja = interfijo o vocal, blanco = palabra libre
  var PZ = { r: LI, d: '#5CCBFF', f: '#FF8DBB', i: '#FFB54A', l: '#FFFFFF', o: '#8C93A8' };
  // Piezas de una palabra centradas en x: l = [[texto, tipo], …]; z = tamaño de letra
  function piezas(x, y, l, z) {
    var an = l.map(function (p) { return p[0].length * z * .6 + z * .9; }), tot = an.reduce(function (a, b) { return a + b + 3; }, -3), px = x - tot / 2, h = z * 1.9;
    return l.map(function (p, i) { var s = R(px, y - h / 2, an[i], h, 7, PZ[p[1]], ' stroke="#0E1024" stroke-width="1.5"') + T(px + an[i] / 2, y + z * .35, p[0], z, '#0E1024'); px += an[i] + 3; return s; }).join('');
  }
  function gato(x, y, k, c, sombra) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 40, 30, 5, '#000', ' fill-opacity=".35"') + D('M18 32C42 34 40 6 32 2', 0, sombra, 7) + D('M-20 38C-24 6 -12 -4 0 -4C12 -4 24 6 20 38Z', c, sombra, 1.5) + E(-9, 37, 8, 4.5, '#fff') + E(9, 37, 8, 4.5, '#fff') + E(0, 18, 9, 13, '#fff', ' fill-opacity=".55"') +
      D('M-20 -20L-18 -42L-5 -32ZM20 -20L18 -42L5 -32Z', c, sombra, 1.5) + D('M-16 -26L-15 -36L-9 -31ZM16 -26L15 -36L9 -31Z', '#FF9CC8') + E(0, -17, 22, 18, c, ' stroke="' + sombra + '" stroke-width="1.5"') + E(-8, -19, 4.6, 5.6, '#fff') + E(8, -19, 4.6, 5.6, '#fff') + E(-7.5, -18.5, 2.4, 4, '#1B1426') + E(8.5, -18.5, 2.4, 4, '#1B1426') + C(-6.7, -20, 1, '#fff') + C(9.3, -20, 1, '#fff') + D('M-3 -11H3L0 -8Z', '#FF5FA2') + D('M0 -8C-1 -4 -6 -4 -7 -6M0 -8C1 -4 6 -4 7 -6', 0, '#33211C', 1.5) + D('M-13 -10L-27 -12M-13 -7L-26 -4M13 -10L27 -12M13 -7L26 -4', 0, '#fff', 1));
  }
  function florM(x, y, r) {
    return G('translate(' + x + ' ' + y + ')', [0, 60, 120, 180, 240, 300].map(function (a) { return G('rotate(' + a + ')', E(0, -r * .85, r * .48, r * .7, '#FF7DB5', ' stroke="#B32A6C" stroke-width="1.2"') + E(0, -r * 1.05, r * .2, r * .3, '#fff', ' fill-opacity=".35"')); }).join('') + C(0, 0, r * .48, '#FFD21A', ' stroke="#C98500" stroke-width="1.5"'));
  }
  // 1 lexema · 2 derivativo · 3 flexivo · 4 libre
  LAM.morfemas = function (N) {
    var s = cmDefs() + paneles(4, 176, OP, function (k) {
      if (k === 0) return G('translate(21.6 20) scale(.8)', D('M108 96V62', 0, '#4E9A22', 5) + D('M108 88C92 86 84 76 84 70C98 70 106 78 108 88ZM108 82C122 80 130 72 130 66C118 66 110 72 108 82Z', '#7BE03A', '#2C6A10', 1.2) + florM(108, 48, 21)) + D('M22 98C60 90 150 90 194 98V166C194 168 192 170 190 170H26C24 170 22 168 22 166Z', '#6E4527', '#3E2412', 1.5) + D('M108 96V116M108 100C98 108 84 108 74 120M108 100C118 108 132 108 142 120M96 107C92 116 86 118 84 126M120 107C124 116 130 118 132 126', 0, '#F0D2A8', 3.5) + piezas(108, 144, [['flor', 'r'], ['ista', 'd']], 21);
      if (k === 1) return libro(52, 78, 1.05, ['', '']) + flecha('M94 80H116', '#fff') + punta(121, 80, 0, '#fff') + G('translate(166 74)', R(-36, -40, 72, 78, 4, '#8A5A2E', ' stroke="#3E2412" stroke-width="2"') + [-36, 1].map(function (y) { return ['#FF5FA2', '#5CCBFF', '#FFD21A', '#7BE03A', '#B98CFF', '#FF9600'].map(function (c, i) { return R(-31 + i * 10.5, y + (i % 3) * 3, 9, 32 - (i % 3) * 3, 1.5, c, ' stroke="#0E1024" stroke-width=".8"'); }).join('') + R(-36, y + 32, 72, 4, 0, '#5E3A18'); }).join('')) + piezas(108, 144, [['libr', 'r'], ['er', 'd'], ['o', 'f']], 21);
      if (k === 2) return gato(38, 78, .82, '#F2A24A', '#8A4A12') + flecha('M68 82H86', '#fff') + punta(91, 82, 0, '#fff') + gato(116, 80, .7, '#F2A24A', '#8A4A12') + gato(180, 80, .7, '#C9D3EE', '#4E5A7A') + gato(148, 84, .8, '#8D6E63', '#3E2723') + piezas(108, 144, [['gat', 'r'], ['o', 'f'], ['s', 'f']], 21);
      return D('M40 60H92V84C92 104 80 110 66 110C52 110 40 104 40 84Z', '#fff', '#8B99BC', 1.5) + D('M92 68C110 66 110 92 90 90', 0, '#fff', 6) + E(66, 60, 26, 7, '#5E2F16', ' stroke="#8B99BC" stroke-width="1.5"') + E(66, 112, 36, 5, '#E9EDF8') + D('M54 48C48 40 60 38 54 28M70 48C64 40 76 38 70 28', 0, '#fff', 3, ' stroke-opacity=".6" class="pulso"') + D('M136 52L146 36H172L182 52V108C182 110 180 112 178 112H140C138 112 136 110 136 108Z', '#fff', '#5C8FC0', 1.5) + D('M136 52H182', 0, '#5C8FC0', 1.5) + R(136, 68, 46, 24, 0, '#1CB0F6') + T(159, 85, 'leche', 14, '#0E1024') + T(114, 92, '+', 26, '#fff') + piezas(108, 144, [['café', 'r'], ['con', 'l'], ['leche', 'r']], 17);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Lexema flor, derivativo er de librero, flexivos de gatos y la palabra libre con');
  };
  // 1 prefijo · 2 sufijo · 3 interfijo
  LAM.afijos = function (N) {
    var s = cmDefs() + paneles(3, 176, [OP[1], OP[3], OP[4]], function (k) {
      if (k === 0) return D('M6 48q9 -7 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0', 0, '#8FDBFF', 3) + G('translate(19 24) scale(.8)', E(104, 84, 60, 25, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + D('M44 84C44 100 70 109 104 109S164 100 164 84Z', '#C98500', 0, 0, ' fill-opacity=".5"') + D('M88 60V46H120V60Z', '#FFD21A', '#9A5E00', 2) + D('M112 46V30H124', 0, '#FFD21A', 5) + [74, 104, 134].map(function (x) { return C(x, 82, 9, '#BDEBFF', ' stroke="#9A5E00" stroke-width="3"') + D('M' + (x - 4) + ' 80L' + x + ' 76', 0, '#fff', 2); }).join('') + D('M46 84L30 70V98Z', '#E33B3B', '#7A1420', 1.5) + [[182, 92, 4], [192, 74, 3], [186, 58, 2.5]].map(function (p) { return C(p[0], p[1], p[2], 'none', ' stroke="#BDEBFF" stroke-width="1.5"'); }).join('')) + piezas(108, 144, [['sub', 'd'], ['marin', 'r'], ['o', 'f']], 20);
      if (k === 1) return D('M40 48C54 54 66 50 74 44C84 66 112 74 142 78C166 81 176 90 174 104H40C36 86 36 64 40 48Z', '#A6462E', '#4A1408', 2) + D('M36 104H176V112H36Z', '#33211C') + D('M36 112H66V118H36Z', '#1B1426') + D('M84 62L98 54M94 68L108 60M106 72L118 64', 0, '#fff', 3.5) + D('M44 58C56 62 66 58 72 52', 0, '#FF9C8A', 2.5) + D('M146 82C156 84 164 88 166 94', 0, '#FF9C8A', 3) + G('translate(158 54) rotate(38)', R(-3.5, -4, 7, 34, 2, '#C98A4A', ' stroke="#5E3A18" stroke-width="1"') + R(-15, -16, 30, 13, 3, '#C9D3EE', ' stroke="#4E5A7A" stroke-width="1.5"')) + piezas(108, 144, [['zapat', 'r'], ['er', 'd'], ['o', 'f']], 20);
      return D('M20 54H196M20 66H196M20 78H196M20 90H196M20 102H196', 0, '#fff', 1.3, ' stroke-opacity=".45"') + [[56, 90, LI], [146, 78, '#5CCBFF']].map(function (p) { return D('M' + (p[0] + 8) + ' ' + p[1] + 'V' + (p[1] - 42) + 'C' + (p[0] + 10) + ' ' + (p[1] - 30) + ' ' + (p[0] + 26) + ' ' + (p[1] - 30) + ' ' + (p[0] + 22) + ' ' + (p[1] - 14), 0, p[2], 4) + E(p[0], p[1], 10, 7.5, p[2]); }).join('') + E(94, 96, 10, 7.5, '#FFB54A') + E(122, 92, 10, 7.5, '#FFB54A') + D('M102 96V54L130 48V92', 0, '#FFB54A', 4) + D('M102 56L130 50', 0, '#FFB54A', 8) + piezas(108, 144, [['cancion', 'r'], ['c', 'i'], ['ita', 'd']], 17);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Prefijo sub de submarino, sufijo er de zapatero e interfijo c de cancioncita');
  };
  // 1 yuxtaposición · 2 composición propiamente dicha · 3 parasíntesis con prefijo · 4 parasíntesis con dos raíces
  LAM.formacion = function (N) {
    var s = cmDefs() + '<defs>' + rad('cmHr', '#FFA25C', '#E2501B', '#8A2408') + rad('cmPr', '#FFC0A8', '#FF6E5E', '#B32A2A') + '</defs>' + paneles(4, 176, OP, function (k) {
      if (k === 0) return G('translate(14 20) scale(.82)', D('M62 58V104C62 114 118 114 118 104V58Z', '#C9D3EE', '#4E5A7A', 1.5) + D('M62 68V98C62 108 118 108 118 98V68C118 78 62 78 62 68Z', '#E33B3B') + T(90, 97, 'atún', 15, '#fff') + E(90, 58, 28, 9, '#8B99BC', ' stroke="#4E5A7A" stroke-width="1.5"') + G('rotate(-24 90 50)', E(90, 46, 28, 8, '#E9EDF8', ' stroke="#4E5A7A" stroke-width="1.5"')) + G('translate(138 50) rotate(18)', D('M-14 -4H44M-14 6H44', 0, '#E33B3B', 7) + C(-14, 2, 10, '#C9D3EE', ' stroke="#4E5A7A" stroke-width="2.5"') + C(-14, 2, 3, '#4E5A7A') + D('M4 -8V-20M-4 -22H12', 0, '#C9D3EE', 5))) + piezas(108, 144, [['abre', 'r'], ['latas', 'r']], 20);
      if (k === 1) return D('M22 170', 0) + persona(108, 78, .72, 1, { p: 'a', h: 'r', r: 'b' }) + piezas(108, 146, [['peli', 'r'], ['rrojo', 'r']], 20) + piezas(38, 58, [['pelo', 'l']], 15) + piezas(38, 92, [['rojo', 'l']], 15) + piezas(180, 76, [['o → i', 'i']], 15);
      if (k === 2) return persona(62, 78, .72, 1, { p: 'a', h: 'a', r: 'b' }) + flecha('M98 78H112', '#fff') + punta(117, 78, 0, '#fff') + persona(156, 78, .72, 1, { m: 1, p: 'r', h: 'a', r: 'b' }) + D('M190 44C196 52 196 56 192 58C187 58 186 52 190 44Z', '#8FDBFF', '#1B6E9C', 1) + piezas(108, 146, [['en', 'd'], ['roj', 'r'], ['ecer', 'd']], 20);
      return G('translate(21 23) scale(.8)', R(58, 82, 100, 32, 6, '#FF9CC8', ' stroke="#8E2A58" stroke-width="1.5"') + R(74, 60, 68, 24, 6, '#FFF3DC', ' stroke="#C09A66" stroke-width="1.5"') + D('M58 90q6 12 12 0t13 0t13 0t13 0t13 0t12 0t12 0t12 0V84H58Z', '#fff') + E(108, 116, 64, 5, '#E9EDF8') + [92, 124].map(function (x) { return D('M' + x + ' 36C' + (x + 6) + ' 28 ' + (x + 1) + ' 24 ' + x + ' 20C' + (x - 5) + ' 26 ' + (x - 6) + ' 32 ' + x + ' 36Z', '#FFD21A', '#FF9600', 1.5, ' class="pulso"'); }).join('') + T(92, 60, '1', 28, '#5CCBFF') + T(124, 60, '5', 28, '#5CCBFF') + [[34, 50, '#FFD21A'], [182, 44, '#7BE03A'], [40, 84, '#5CCBFF'], [184, 82, '#FF5FA2']].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(30)', R(-5, -3, 10, 6, 1, p[2])); }).join('')) + piezas(108, 146, [['quince', 'r'], ['añ', 'r'], ['er', 'd'], ['o', 'f']], 17);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Abrelatas, pelirrojo, enrojecer y quinceañero: cómo se arman');
  };
  // 1 onomatopeya · 2 acortamiento · 3 sigla · 4 acrónimo
  LAM.otrosproc = function (N) {
    var s = cmDefs() + paneles(4, 176, OP, function (k) {
      if (k === 0) return gato(64, 104, 1.35, '#F2A24A', '#8A4A12') + globo(116, 42, 88, 44, 96, 88, '#fff', []) + T(160, 71, '¡Miau!', 21, '#C2185B') + ondas(108, 116, 4, 18, LI, 1);
      if (k === 1) return [58, 156].map(function (x) { return C(x, 88, 25, 'none', ' stroke="#E9EDF8" stroke-width="5"') + D('M' + (x - 23) + ' 88H' + (x + 23) + 'M' + x + ' 65V111M' + (x - 16) + ' 72L' + (x + 16) + ' 104M' + (x + 16) + ' 72L' + (x - 16) + ' 104', 0, '#8FDBFF', 1) + C(x, 88, 4, '#E9EDF8'); }).join('') + D('M58 88L80 56H136L104 88ZM104 88L76 48M156 88L132 44', 0, '#FF5FA2', 5) + D('M66 46H88M122 42H142C148 42 148 50 142 50', 0, '#FFD21A', 5) + C(104, 88, 7, '#FFD21A') + piezas(108, 146, [['bici', 'r'], ['cleta', 'o']], 20) + D('M103 126V168', 0, '#fff', 2.5, ' stroke-dasharray="5 5"');
      if (k === 2) return R(38, 38, 140, 76, 8, '#E3F2FF', ' stroke="#1B6E9C" stroke-width="2"') + D('M38 54V46C38 42 42 38 46 38H170C174 38 178 42 178 46V54Z', '#1B6E9C') + T(108, 51, 'PERÚ', 12, '#fff') + '<clipPath id="moDn"><rect x="46" y="60" width="40" height="48" rx="4"/></clipPath>' + R(46, 60, 40, 48, 4, '#fff') + '<g clip-path="url(#moDn)">' + persona(66, 84, .48, 1, { f: 1, p: 'b', h: 'a', r: 'a' }) + '</g>' + D('M96 68H166M96 80H152M96 92H160M96 104H136', 0, '#7FA8C8', 4) + piezas(108, 146, [['D', 'r'], ['N', 'd'], ['I', 'f']], 22);
      return [[24, 40], [190, 52], [36, 90], [180, 104], [150, 36]].map(function (p) { return C(p[0], p[1], 1.8, '#fff', ' class="pulso"'); }).join('') + D('M84 82L62 122H154L132 82Z', '#FFF3A0', 0, 0, ' fill-opacity=".4" class="pulso"') + D('M82 64C82 34 134 34 134 64Z', '#8FDBFF', '#1B6E9C', 1.5) + E(108, 56, 9, 10, '#7BE03A') + C(104.5, 55, 2.6, '#1B1426') + C(111.5, 55, 2.6, '#1B1426') + E(108, 72, 54, 16, '#C9D3EE', ' stroke="#4E5A7A" stroke-width="2"') + E(108, 67, 40, 7, '#8B99BC') + [68, 88, 108, 128, 148].map(function (x, i) { return C(x, 78, 3.8, [LI, '#FF5FA2', '#FFD21A'][i % 3]); }).join('') + piezas(108, 146, [['o', 'r'], ['v', 'd'], ['n', 'i'], ['i', 'f']], 22);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Miau, bici, DNI y ovni: imitar, recortar y juntar letras');
  };
  LAM.familiaflor = function () {
    var ps = [[84, 44, ['flor', 'er', 'o']], [356, 44, ['flor', 'ist', 'a']], [84, 178, ['flor', 'al']], [356, 178, ['flor', 'ec', 'er']]];
    return svg(orgFondo(222, '#23551F', '#0A180A', 'ff') + ps.map(function (p) { return D('M220 106L' + p[0] + ' ' + p[1], 0, '#fff', 2.5, ' stroke-opacity=".6"'); }).join('') + florM(220, 88, 32) + piezas(220, 154, [['flor', 'r']], 22) + ps.map(function (p) { return piezas(p[0], p[1], p[2].map(function (t, i) { return [t, !i ? 'r' : i === 2 ? 'f' : 'd']; }), 19); }).join(''), 222, 'Florero, florista, floral y florecer comparten la raíz flor');
  };
  LAM.verbopartes = function () {
    var ps = [[72, 'cant', 'r', ['raíz:', 'la acción'], 92], [172, 'á', 'i', ['vocal', 'temática'], 58], [262, 'ba', 'd', ['pasado que', 'duraba'], 74], [364, 'mos', 'f', ['nosotros'], 88]];
    return svg(orgFondo(190, '#4A2C78', '#150C26', 'vp') + T(220, 40, 'cantábamos', 26, '#fff') + ps.map(function (p) { return R(p[0] - p[4] / 2, 60, p[4], 48, 9, PZ[p[2]], ' stroke="#0E1024" stroke-width="2"') + T(p[0], 93, p[1], 26, '#0E1024') + D('M' + p[0] + ' 112V126', 0, '#fff', 2.5) + p[3].map(function (t, i) { return T(p[0], 146 + i * 20, t, 17, '#fff'); }).join(''); }).join(''), 190, 'Cantábamos: raíz cant, vocal temática a, ba de pasado y mos de nosotros');
  };
  LAM.cambiano = function () {
    function ni(x, y, k, q) { return persona(x, y, k, 1, q); }
    var a = { p: 'a', h: 'a', r: 'b' }, b = { p: 'b', h: 'b', r: 'c' };
    return svg(cmDefs() + orgFondo(216, '#14506B', '#081C2C', 'cn') + ni(66, 48, .72, a) + ni(42, 150, .72, b) + ni(88, 152, .72, a) + D('M16 108H424', 0, '#fff', 1.5, ' stroke-opacity=".35"') + marcada(278, 62, 'El niño vive [aquí].', 20, '#C2185B') + marcada(284, 166, 'Los niños viven [aquí].', 20, '#C2185B'), 216, 'El niño vive aquí; los niños viven aquí: aquí no cambia');
  };
  // ---- Semiótica: signos ----
  function perro(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 40, 30, 5, '#000', ' fill-opacity=".35"') + D('M20 24C34 20 38 8 34 0', 0, '#8A5A2E', 7) + D('M-20 38C-25 8 -12 -2 0 -2C12 -2 25 8 20 38Z', '#C98A4A', '#5E3A18', 1.5) + E(0, 20, 10, 14, '#FFF3DC') + E(-10, 37, 9, 5, '#FFF3DC') + E(10, 37, 9, 5, '#FFF3DC') + E(0, -18, 21, 20, '#C98A4A', ' stroke="#5E3A18" stroke-width="1.5"') + D('M-16 -32C-32 -34 -34 -8 -25 -2C-19 -4 -17 -14 -16 -32ZM16 -32C32 -34 34 -8 25 -2C19 -4 17 -14 16 -32Z', '#8A5A2E', '#5E3A18', 1.5) + E(0, -9, 11, 9, '#FFF3DC') + E(-8, -21, 4, 5, '#fff') + E(8, -21, 4, 5, '#fff') + C(-7.5, -20.5, 2.6, '#1B1426') + C(8.5, -20.5, 2.6, '#1B1426') + E(0, -13, 4.5, 3.2, '#1B1426') + D('M0 -10V-7M-6 -7Q0 -1 6 -7', 0, '#1B1426', 1.6) + D('M-3 -4C-3 4 4 4 4 -4Z', '#FF6B7E') + R(-15, 0, 30, 5, 2.5, '#E33B3B') + C(0, 7, 3.5, '#FFD21A'));
  }
  function zorro(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 40, 32, 5, '#000', ' fill-opacity=".35"') + D('M16 36C46 40 50 10 38 -4C36 12 26 16 16 22Z', '#E8702A', '#7A2E10', 1.5) + D('M38 -4C36 4 32 9 28 12L44 18C47 10 44 2 38 -4Z', '#fff') + D('M-18 38C-22 10 -12 0 0 0C12 0 22 10 18 38Z', '#E8702A', '#7A2E10', 1.5) + E(0, 20, 9, 14, '#fff') + E(-9, 37, 8, 4.5, '#33211C') + E(9, 37, 8, 4.5, '#33211C') + D('M-24 -46L-26 -20C-20 -4 -8 0 0 4C8 0 20 -4 26 -20L24 -46L9 -32H-9Z', '#E8702A', '#7A2E10', 1.5) + D('M-21 -39L-21 -28L-14 -32ZM21 -39L21 -28L14 -32Z', '#33211C') + D('M-25 -18C-16 -16 -8 -14 0 4C8 -14 16 -16 25 -18C20 -4 8 0 0 4C-8 0 -20 -4 -25 -18Z', '#fff') + D('M-14 -20Q-9 -25 -5 -19M14 -20Q9 -25 5 -19', 0, '#1B1426', 2.5) + C(0, 2, 4, '#1B1426'));
  }
  // 1 indicio · 2 ícono · 3 símbolo · 4 señal
  LAM.tiposigno = function (N) {
    var s = cmDefs() + paneles(4, 176, [['#5A7FA8', '#1B2A44'], OP[1], OP[4], OP[3]], function (k) {
      var i, h = '';
      if (k === 0) {
        for (i = 0; i < 13; i++) h += D('M' + (14 + i * 16) + ' 168C' + (12 + i * 16) + ' 150 ' + (16 + i * 16) + ' 140 ' + (14 + i * 16) + ' ' + (126 - (i % 3) * 5), 0, i % 2 ? '#4E9A22' : '#6BA82E', 5) + D('M' + (14 + i * 16) + ' 136q-10 -12 -14 -4M' + (14 + i * 16) + ' 130q10 -14 15 -4', 0, '#7BE03A', 3);
        return [[118, 104, 17], [108, 88, 20], [128, 78, 21], [114, 62, 20], [140, 54, 17]].map(function (p, j) { return C(p[0], p[1], p[2], ['#3A3F4C', '#4A505E', '#5B6272', '#6E7586', '#8A92A4'][j]); }).join('') + D('M92 140C80 118 98 112 98 96C112 106 112 116 110 122C118 116 120 110 120 104C136 118 136 132 126 142Z', '#FF9600', '#E33B3B', 2, ' class="pulso"') + D('M102 140C98 128 108 126 110 116C120 126 120 134 116 142Z', '#FFD21A') + h;
      }
      if (k === 1) return perro(58, 104, 1.05) + flecha('M100 96H116', '#fff') + punta(121, 96, 0, '#fff') + R(128, 42, 78, 112, 6, '#C98500', ' stroke="#6B4212" stroke-width="2"') + R(136, 50, 62, 96, 3, '#BDEBFF') + R(136, 116, 62, 30, 0, '#7BE03A') + perro(166, 104, .82) + D('M140 78L158 54', 0, '#fff', 4, ' stroke-opacity=".5"');
      if (k === 2) return D('M108 52V146', 0, '#FFD21A', 6) + C(108, 46, 7, '#FFD21A') + D('M48 66C78 56 92 66 108 60C124 66 138 56 168 66', 0, '#FFD21A', 5) + [48, 168].map(function (x) { return D('M' + x + ' 66L' + (x - 24) + ' 108M' + x + ' 66L' + (x + 24) + ' 108', 0, '#FFF3A0', 1.8) + D('M' + (x - 28) + ' 108H' + (x + 28) + 'C' + (x + 22) + ' 126 ' + (x - 22) + ' 126 ' + (x - 28) + ' 108Z', '#FFD21A', '#9A5E00', 1.5); }).join('') + D('M76 158C78 146 92 144 108 144S138 146 140 158Z', '#C98500', '#6B4212', 1.5);
      return R(103, 138, 10, 32, 2, '#4E5A7A') + R(76, 38, 64, 106, 14, '#1B2238', ' stroke="#8B99BC" stroke-width="2.5"') + C(108, 58, 13, '#FF3B3B', ' class="pulso"') + C(108, 58, 20, '#FF3B3B', ' fill-opacity=".28"') + C(104, 54, 4, '#fff', ' fill-opacity=".6"') + C(108, 91, 13, '#6B5410') + C(108, 124, 13, '#1E5A1A') + D('M40 74V100M40 74C34 68 34 60 40 56C46 60 46 68 40 74Z', 0) + persona(38, 112, .62, 1, { p: 'a', h: 'b', r: 'b' }) + R(160, 80, 46, 28, 8, '#fff') + D('M162 98L150 104L170 106Z', '#fff') + T(183, 99, '¡Alto!', 14, '#C2185B');
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Humo en un cañaveral, retrato de un perro, balanza de la justicia y semáforo en rojo');
  };
  // 1 arbitrario · 2 lineal · 3 inmutable · 4 mutable
  LAM.propsigno = function (N) {
    function mesa(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 0L-30 40M34 0L30 40M-22 0L-20 32M22 0L20 32', 0, '#8A5A2E', 5) + R(-42, -8, 84, 11, 4, '#C98A4A', ' stroke="#5E3A18" stroke-width="1.5"')); }
    var s = cmDefs() + paneles(4, 176, OP, function (k) {
      if (k === 0) return perro(108, 104, .95) + [[40, 56, 'perro', 'r'], [176, 56, 'dog', 'd'], [40, 120, 'chien', 'f'], [176, 120, 'allqu', 'i']].map(function (p) { return D('M' + p[0] + ' ' + p[1] + 'L' + (p[0] < 108 ? 76 : 140) + ' 90', 0, '#fff', 2, ' stroke-opacity=".5"') + piezas(p[0], p[1], [[p[2], p[3]]], 16); }).join('');
      if (k === 1) return D('M4 138H212', 0, '#8B99BC', 4) + D('M10 144H206', 0, '#5E3A18', 5, ' stroke-dasharray="4 12"') + ['m', 'e', 's', 'a'].map(function (t, i) { var x = 32 + i * 44, c = [LI, '#5CCBFF', '#FFB54A', '#FF8DBB'][i]; return (i ? D('M' + (x - 26) + ' 118H' + (x - 18), 0, '#C9D3EE', 4) : '') + R(x - 19, 82, 38, 44, 6, c, ' stroke="#0E1024" stroke-width="2"') + T(x, 113, t, 26, '#0E1024') + C(x - 10, 130, 7, '#1B1426', ' stroke="#C9D3EE" stroke-width="2.5"') + C(x + 10, 130, 7, '#1B1426', ' stroke="#C9D3EE" stroke-width="2.5"') + C(x, 66, 10, '#0E1024', ' stroke="' + c + '" stroke-width="2"') + T(x, 71, i + 1, 14, '#fff'); }).join('') + flecha('M24 46H178', '#5CCBFF') + punta(186, 46, 0, '#5CCBFF') + T(108, 164, 'tiempo', 15, '#5CCBFF');
      if (k === 2) return persona(40, 106, .85, 1, { m: 1, p: 'a', h: 'a', r: 'b' }) + persona(178, 106, .85, -1, { f: 1, p: 'b', h: 'b', r: 'a' }) + mesa(108, 126, .85) + globo(48, 38, 68, 30, 58, 84, '#fff', ['¡Blup!']) + globo(136, 38, 60, 30, 166, 72, '#FFE3F0', ['¿Qué?']);
      return [['filium', 'latín', 'l'], ['fijo', 'antes', 'i'], ['hijo', 'hoy', 'r']].map(function (p, i) { var y = 56 + i * 46; return (i ? flecha('M66 ' + (y - 28) + 'V' + (y - 21), '#fff') : '') + piezas(66, y, [[p[0], p[2]]], 18) + T(128, y + 6, p[1], 17, '#FFB54A', 'start'); }).join('') + G('translate(190 100)', D('M-14 -34H14M-14 34H14', 0, '#C98A4A', 5) + D('M-11 -32C-11 -12 -2 -6 -2 0C-2 6 -11 12 -11 32H11C11 12 2 6 2 0C2 -6 11 -12 11 -32Z', '#BDEBFF', '#fff', 1.5) + D('M-7 -16C-4 -8 -1 -4 0 0C1 -4 4 -8 7 -16ZM-10 30C-8 18 8 18 10 30Z', '#FFD21A') + D('M0 0V22', 0, '#FFD21A', 1.5));
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'El perro con cuatro nombres, el tren de letras de mesa, blup que nadie entiende y filium que llega a hijo');
  };
  // 1 denotación · 2 connotación
  LAM.denota = function (N) {
    var s = cmDefs() + paneles(2, 176, [OP[5], OP[4]], function (k) {
      if (k === 0) return D('M2 128C50 116 150 118 214 130V158C214 168 206 176 196 176H20C10 176 2 168 2 158Z', '#4E9A22') + zorro(74, 112, 1.1) + G('translate(168 122)', D('M-20 0C-20 20 20 22 22 -4C14 0 8 -2 2 -8C-4 -14 -4 -26 -12 -26C-22 -26 -20 -8 -20 0Z', '#fff', '#8B99BC', 1.5) + D('M-18 -26C-18 -34 -12 -34 -11 -29C-8 -34 -3 -30 -5 -24Z', '#E33B3B') + D('M-20 -20L-29 -17L-20 -14Z', '#FF9600') + C(-13, -20, 2, '#1B1426') + D('M-2 2C6 8 14 4 16 -2', 0, '#8B99BC', 2) + D('M-4 16V25M6 16V25', 0, '#FF9600', 2.5));
      return persona(72, 112, 1.1, 1, { p: 'a', h: 'a', r: 'c' }) + D('M66 148L72 156L78 148L74 170H70Z', '#E33B3B') + C(118, 86, 4, '#fff') + C(128, 76, 6, '#fff') + E(168, 72, 40, 34, '#fff') + zorro(166, 78, .62) + R(128, 124, 74, 34, 5, '#7BE03A', ' stroke="#1E5A1A" stroke-width="1.5"') + C(165, 141, 11, '#1E5A1A') + T(165, 147, 'S/', 14, '#fff');
    });
    return svg(s + [0, 1].map(function (k) { return L(N, k, k ? 330 : 110, 20); }).join(''), 184, 'Un zorro que caza una gallina y un vendedor astuto como un zorro');
  };
  LAM.triangulosig = function () {
    return svg(cmDefs() + orgFondo(270, '#14506B', '#081C2C', 'ts') + D('M220 84L92 196H348Z', 0, '#8FDBFF', 3) + E(220, 60, 58, 38, '#fff') + C(262, 98, 6, '#fff') + perro(220, 62, .72) + T(296, 56, 'Interpretante', 18, '#FF8DBB', 'start') + T(296, 78, 'la idea', 16, '#fff', 'start') + piezas(92, 190, [['perro', 'l']], 26) + T(92, 236, 'Representamen', 18, LI) + T(92, 257, 'la forma', 16, '#fff') + E(348, 190, 50, 34, '#4E9A22') + perro(348, 172, .85) + T(348, 236, 'Objeto', 18, '#5CCBFF') + T(348, 257, 'la cosa', 16, '#fff'), 270, 'Triángulo del signo: representamen, objeto e interpretante');
  };
  LAM.nofumar = function () {
    return svg(orgFondo(200, '#23551F', '#0A180A', 'nf') + C(100, 100, 72, '#fff') + G('translate(100 104)', R(-46, -8, 68, 16, 2, '#F3F4F6', ' stroke="#4E5A7A" stroke-width="2"') + R(22, -8, 22, 16, 2, '#E08A2E', ' stroke="#4E5A7A" stroke-width="2"') + D('M-50 -14C-58 -24 -44 -30 -50 -42M-38 -14C-46 -24 -32 -30 -38 -42', 0, '#8B99BC', 4)) + D('M52 52L148 148', 0, '#E3222E', 13) + C(100, 100, 66, 'none', ' stroke="#E3222E" stroke-width="13"') + D('M128 104L214 66M150 146L214 140', 0, '#fff', 2.5) + C(128, 104, 4, '#fff') + T(222, 64, 'Ícono', 21, '#FFD21A', 'start') + T(222, 86, 'se parece a un cigarro', 16, '#fff', 'start') + T(222, 138, 'Símbolo', 21, '#FF8E9C', 'start') + T(222, 160, 'raya roja = prohibido', 16, '#fff', 'start'), 200, 'Prohibido fumar: el cigarro es ícono y la raya roja es símbolo');
  };
  LAM.dosplanos = function () {
    return svg(orgFondo(230, '#4A2C78', '#150C26', 'dp') + '<clipPath id="dpA"><path d="M24 114A86 86 0 0 1 196 114Z"/></clipPath>' + C(110, 114, 90, '#fff') + '<g clip-path="url(#dpA)">' + R(20, 20, 180, 96, 0, '#BDEBFF') + R(20, 100, 180, 16, 0, '#7BE03A') + '</g>' + D('M102 106C106 88 104 80 102 70H118C116 80 114 88 118 106Z', '#8A5A2E', '#5E3A18', 1) + [[88, 66, 17], [132, 66, 17], [110, 50, 21], [110, 70, 16]].map(function (p) { return C(p[0], p[1], p[2], '#4E9A22', ' stroke="#2C6A10" stroke-width="1"'); }).join('') + D('M20 114H200', 0, '#4A2C78', 4) + T(110, 160, '/árbol/', 30, '#C2185B') + D('M200 72H226M200 156H226', 0, '#fff', 2.5) + T(234, 68, 'Significado', 22, LI, 'start') + T(234, 90, 'la idea', 17, '#fff', 'start') + T(234, 152, 'Significante', 22, '#FF8DBB', 'start') + T(234, 174, 'la imagen acústica', 17, '#fff', 'start'), 230, 'Signo de Saussure: arriba la idea de árbol, abajo la imagen acústica');
  };
  LAM.transito = function () {
    function palo(x) { return R(x - 4, 96, 8, 64, 1, '#8B99BC'); }
    return svg(orgFondo(212, '#5A7FA8', '#1B2A44', 'tt') + R(8, 156, 424, 8, 3, '#4E9A22') + palo(76) + palo(220) + palo(364) + G('translate(76 72)', D('M-20 -48H20L48 -20V20L20 48H-20L-48 20V-20Z', '#D8202C', '#fff', 5) + T(0, 10, 'PARE', 27, '#FFFFFE')) + G('translate(220 72)', D('M0 -54L54 0L0 54L-54 0Z', '#FFD21A', '#1B1426', 3) + D('M-10 26V2C-10 -10 -2 -14 10 -14', 0, '#1B1426', 8) + D('M8 -28L28 -14L8 0Z', '#1B1426')) + G('translate(364 72)', R(-60, -32, 120, 64, 7, '#0F7A3A', ' stroke="#fff" stroke-width="4"') + T(0, -4, 'Huacho', 22, '#FFFFFE') + T(0, 20, '12 km', 18, '#FFFFFE')) + T(76, 190, 'Reguladora', 17, '#fff') + T(220, 190, 'Preventiva', 17, '#fff') + T(364, 190, 'Informativa', 17, '#fff'), 212, 'Señal reguladora PARE, preventiva de curva e informativa de distancia');
  };
  // ---- Sustantivo ----
  function pez(x, y, k, c, o) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M18 0L36 -14V14Z', c, o, 1.5) + E(0, 0, 24, 14, c, ' stroke="' + o + '" stroke-width="1.5"') + D('M-2 -13C4 -22 12 -20 12 -10Z', c, o, 1.5) + D('M-8 -8C-4 -3 -4 3 -8 8M4 -6Q8 0 4 6M10 -5Q14 0 10 5', 0, o, 1.4) + C(-14, -3, 4, '#fff') + C(-14.5, -3, 2, '#1B1426') + E(2, 7, 12, 3, '#fff', ' fill-opacity=".35"')); }
  function manzana(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -12C-10 -22 -28 -14 -24 6C-21 22 -8 28 0 22C8 28 21 22 24 6C28 -14 10 -22 0 -12Z', '#E3222E', '#7A1420', 1.5) + D('M0 -12C0 -20 3 -25 7 -28', 0, '#6E3F22', 3.5) + D('M4 -20C10 -30 20 -28 22 -26C18 -18 10 -16 4 -20Z', '#7BE03A', '#2C6A10', 1) + E(-13, -2, 4, 8, '#fff', ' fill-opacity=".45"')); }
  function arbolS(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 40, 26, 4, '#000', ' fill-opacity=".3"') + D('M-6 40C-3 20 -4 8 -6 -4H6C4 8 3 20 6 40Z', '#8A5A2E', '#5E3A18', 1.2) + [[-16, -10, 17], [16, -10, 17], [0, -26, 20], [0, -6, 16]].map(function (p) { return C(p[0], p[1], p[2], '#4E9A22', ' stroke="#2C6A10" stroke-width="1.2"'); }).join('') + C(-8, -32, 6, '#7BE03A', ' fill-opacity=".7"')); }
  // 1 común y propio · 2 concreto y abstracto · 3 individual y colectivo · 4 contable y no contable
  LAM.clasesnom = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[0], OP[2], OP[1], OP[3]], function (k) {
      var p = [[['perro', 'l'], ['Toby', 'r']], [['flor', 'l'], ['amor', 'r']], [['pez', 'l'], ['cardumen', 'r']], [['manzanas', 'l'], ['agua', 'r']]][k], d = D('M108 40V122', 0, '#8B99BC', 2, ' stroke-dasharray="5 6"');
      d += piezas(54, 146, [p[0]], 17) + piezas(162, 146, [p[1]], 17);
      if (k === 0) return d + perro(54, 82, .85) + perro(162, 88, .85) + R(136, 36, 52, 20, 6, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.5"') + T(162, 51, 'Toby', 14, '#0E1024');
      if (k === 1) return d + D('M54 72V122', 0, '#4E9A22', 5) + D('M54 108C40 106 34 98 34 92C46 92 52 98 54 108Z', '#7BE03A', '#2C6A10', 1.2) + florM(54, 64, 20) + persona(156, 86, .56, 1, { f: 1, p: 'a', h: 'a', r: 'b' }) + piezas(162, 146, [p[1]], 17) + [[190, 50, 1], [198, 78, .6], [126, 52, .6]].map(function (h) { return G('translate(' + h[0] + ' ' + h[1] + ') scale(' + h[2] + ')', D('M0 12C-22 -2 -12 -18 0 -7C12 -18 22 -2 0 12Z', '#FF3B6B', '#8E1236', 1.5, ' class="pulso"')); }).join('');
      if (k === 2) return d + pez(48, 82, 1.05, '#FFB54A', '#8A4200') + [[134, 56], [168, 50], [190, 72], [148, 78], [178, 96], [130, 100], [156, 114]].map(function (q) { return pez(q[0], q[1], .48, '#FFB54A', '#8A4200'); }).join('');
      return d + manzana(30, 104, .72) + manzana(76, 104, .72) + manzana(53, 68, .72) + D('M144 44H180L174 118H150Z', '#E3F8FF', '#8FDBFF', 2.5, ' fill-opacity=".35"') + D('M146.5 66Q154 60 162 66T178 66L174 118H150Z', '#1CB0F6', 0, 0, ' fill-opacity=".85"') + D('M152 74L155 110', 0, '#fff', 3, ' stroke-opacity=".6"');
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Perro y Toby, flor y amor, pez y cardumen, manzanas y agua');
  };
  // 1 primitivo · 2 derivado · 3 simple · 4 compuesto
  LAM.formanom = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[0], OP[1], OP[4]], function (k) {
      if (k === 0) return arbolS(108, 80, 1.05) + piezas(108, 146, [['árbol', 'r']], 21);
      if (k === 1) return [[34, 78, .62], [84, 76, .62], [134, 76, .62], [184, 78, .62], [58, 90, .72], [108, 90, .72], [158, 90, .72]].map(function (p) { return arbolS(p[0], p[1], p[2]); }).join('') + piezas(108, 146, [['arbol', 'r'], ['eda', 'd']], 21);
      if (k === 2) return D('M108 34C126 62 138 76 138 92A30 30 0 0 1 78 92C78 76 90 62 108 34Z', '#1CB0F6', '#BDEBFF', 2.5) + D('M90 90C90 102 98 110 106 111', 0, '#fff', 4, ' stroke-opacity=".7"') + piezas(108, 146, [['agua', 'r']], 21);
      return D('M108 48V112C108 122 92 122 92 112', 0, '#C98A4A', 5) + D('M50 86C52 34 164 34 166 86C156 76 146 76 137 86C128 76 118 76 108 86C98 76 88 76 79 86C70 76 60 76 50 86Z', '#FF5FA2', '#8E1C50', 1.5) + D('M79 86C80 62 92 48 108 46C124 48 136 62 137 86C128 76 118 76 108 86C98 76 88 76 79 86Z', '#FFD21A', '#8E1C50', 1.5) + [[36, 50], [186, 46], [28, 88], [190, 88], [64, 40], [150, 38]].map(function (p) { return D('M' + p[0] + ' ' + p[1] + 'c4 7 4 10 0 11c-4 -1 -4 -4 0 -11Z', '#5CCBFF'); }).join('') + piezas(108, 146, [['para', 'r'], ['aguas', 'r']], 21);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Árbol, arboleda, agua y paraguas');
  };
  // 1 heterónimo · 2 común de dos · 3 epiceno · 4 ambiguo · 5 distingüendo
  LAM.generonom = function (N) {
    function olas(y, c) { return D('M2 ' + y + 'q13 -12 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0V176H2Z', c); }
    function gente(l, r) { return persona(56, 86, .74, 1, { p: 'a', h: 'a', r: 'b' }) + persona(160, 86, .74, -1, { f: 1, p: 'b', h: 'b', r: 'a' }) + piezas(56, 148, l, 17) + piezas(160, 148, r, 17); }
    var s = cmDefs() + '<clipPath id="gnA"><rect x="2" y="2" width="212" height="172" rx="16"/></clipPath>' + paneles(5, 176, [OP[0], OP[4], OP[1], OP[5], ['#3B2A6B', '#100A24']], function (k) {
      if (k === 0) return gente([['hombre', 'r']], [['mujer', 'f']]);
      if (k === 1) return gente([], []) + piezas(108, 148, [['el', 'd'], ['dentista', 'l'], ['la', 'f']], 19) + G('translate(108 62)', D('M-16 -16C-10 -22 -4 -16 0 -16C4 -16 10 -22 16 -16C22 -6 14 4 12 20C10 26 6 24 4 10C2 6 -2 6 -4 10C-6 24 -10 26 -12 20C-14 4 -22 -6 -16 -16Z', '#fff', '#8B99BC', 1.8));
      if (k === 2) return D('M24 86C28 50 90 44 134 62C152 70 164 78 176 70C172 60 176 50 186 44C190 54 192 58 204 54C206 68 196 80 186 84C170 108 120 116 78 114C44 112 22 104 24 86Z', '#5C8FC0', '#1B3E66', 2) + D('M25 92C50 100 90 104 128 100C108 114 90 115 78 114C48 112 28 106 25 92Z', '#E3F2FF') + D('M44 100V108M58 102V111M72 103V113M86 103V113', 0, '#8FB4D8', 1.8) + C(48, 80, 5, '#fff') + C(47, 80, 2.8, '#1B1426') + D('M96 100C98 116 110 122 118 120C118 110 112 102 108 98Z', '#3F6F9E', '#1B3E66', 1.5) + D('M84 50V42M84 42C80 32 72 34 70 40M84 42C88 32 96 34 98 40', 0, '#BDEBFF', 3.5) + piezas(108, 148, [['la', 'f'], ['ballena', 'l'], ['macho', 'd']], 15);
      if (k === 3) return '<g clip-path="url(#gnA)">' + C(168, 58, 18, '#FFD21A') + olas(84, '#1CB0F6') + olas(102, '#0F7FC0') + D('M58 82H118L108 98H68Z', '#C98A4A', '#5E3A18', 1.5) + D('M86 82V40L116 76H86Z', '#FFF3DC', '#8B99BC', 1.2) + D('M82 78V48L62 76Z', '#FF9CC8', '#8B99BC', 1.2) + olas(118, '#0A5F96') + '</g>' + piezas(62, 146, [['el', 'd'], ['mar', 'l']], 17) + piezas(156, 146, [['la', 'f'], ['mar', 'l']], 17);
      // el cometa: núcleo de hielo y roca con sus dos colas; la cometa: niña que la vuela en el cerro
      var es = [[14, 44], [30, 62], [16, 82], [52, 40], [98, 96], [90, 118], [64, 122], [22, 122], [100, 72], [38, 46]].map(function (p, j) { return C(p[0], p[1], j % 3 ? 1.1 : 1.9, '#fff', j % 3 ? '' : ' class="pulso"'); }).join('');
      var esp = R(2, 2, 105, 172, 0, 'url(#gnN)') + E(24, 60, 40, 26, '#7A4BC2', ' fill-opacity=".22"') + es +
        D('M27 112C36 82 66 54 108 36L108 66C84 74 62 94 51 116Z', 'url(#gnP)') + D('M24 102C34 72 58 44 84 22L104 22C78 46 56 72 42 104Z', 'url(#gnI)') + D('M42 100C54 80 72 62 96 48M48 106C62 88 80 74 104 62', 0, '#fff', 1.4, ' stroke-opacity=".55"') +
        C(38, 106, 28, 'url(#gnC)') + D('M27 101C29 93 38 91 45 95C51 98 51 108 46 114C40 119 30 117 27 111Z', '#B9C4DA', '#4E5A7A', 1.4) + D('M27 111C31 112 40 114 47 106C50 110 46 118 38 118C32 118 28 115 27 111Z', '#6E7A9C', 0, 0, ' fill-opacity=".7"') + E(35, 101, 3.6, 2.6, '#8B99BC') + E(43, 106, 2.6, 2, '#8B99BC') + E(36, 110, 2.2, 1.6, '#5B6788');
      var dia = R(109, 2, 109, 174, 0, 'url(#gnD)') + C(204, 46, 11, '#FFE27A') + C(204, 46, 17, '#FFE27A', ' fill-opacity=".3"') + [[128, 52, 1], [196, 84, .8]].map(function (n) { return G('translate(' + n[0] + ' ' + n[1] + ') scale(' + n[2] + ')', E(0, 0, 14, 6, '#fff', ' fill-opacity=".92"') + C(-4, -4, 6, '#fff', ' fill-opacity=".92"') + C(5, -3, 5, '#fff', ' fill-opacity=".92"')); }).join('') +
        D('M109 128C130 112 158 114 176 122C190 126 204 122 218 117V176H109Z', '#4E9A22') + D('M109 140C136 126 170 134 218 130V176H109Z', '#7BE03A') +
        D('M134 99C146 98 153 92 158 82', 0, '#fff', 1.4) + G('translate(168 60) rotate(24)', D('M0 -25L18 -5L0 24L-18 -5Z', '#FF5FA2') + D('M0 -25L18 -5H0Z', '#FFD21A') + D('M0 -25L-18 -5H0Z', '#FF9600') + D('M0 -5H18L0 24Z', '#E0337C') + D('M0 -25L18 -5L0 24L-18 -5ZM0 -25V24M-18 -5H18', 0, '#7A1846', 1.5)) +
        D('M158 82C168 90 176 84 182 92C187 99 180 104 188 110', 0, '#7A1846', 1.6) + [[169, 87, '#1CB0F6'], [182, 92, '#7BE03A'], [184, 104, '#FFD21A']].map(function (l) { return G('translate(' + l[0] + ' ' + l[1] + ') rotate(30)', D('M0 0L-6 -4V4ZM0 0L6 -4V4Z', l[2], '#7A1846', .8)); }).join('') +
        G('translate(125 103)', D('M-5 18V29M4 18V29', 0, '#2B3A6B', 4.5) + D('M-8 29H-3M2 29H7', 0, '#E33B3B', 4) + D('M-9 20L-6 3H5L9 20Z', '#A560FF', '#4A2C78', 1) + D('M4 6L9 -4', 0, '#EDB48A', 3.6) + D('M-5 6L-10 13', 0, '#EDB48A', 3.6) + D('M-9 -4C-16 -2 -15 6 -13 9C-10 6 -8 3 -7 0Z', '#33211C') + C(0, -6, 8.5, '#EDB48A', ' stroke="#A8653C" stroke-width=".8"') + D('M-9 -4C-11 -17 9 -19 9 -7C4 -11 -2 -11 -5 -8C-6 -5 -7 -3 -9 -4Z', '#33211C') + C(4.5, -7, 1.3, '#1B1426') + D('M2 -2Q5 0 7 -3', 0, '#8E2436', 1.4) + C(-3, -2.5, 1.8, '#FF6B7E', ' fill-opacity=".5"'));
      return '<defs>' + grad('gnN', '#1A1650', '#05040F') + grad('gnD', '#5CC4FF', '#D6F2FF') + '<radialGradient id="gnC"><stop offset=".35" stop-color="#EFFBFF"/><stop offset=".65" stop-color="#7FDBFF" stop-opacity=".75"/><stop offset="1" stop-color="#1CB0F6" stop-opacity="0"/></radialGradient>' + '<linearGradient id="gnP" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFF3A0"/><stop offset="1" stop-color="#FF9600" stop-opacity=".45"/></linearGradient><linearGradient id="gnI" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#BDEBFF"/><stop offset="1" stop-color="#1CB0F6" stop-opacity=".35"/></linearGradient></defs><g clip-path="url(#gnA)">' + esp + dia + D('M108 2V174', 0, '#fff', 2.5) + '</g>' + piezas(54, 151, [['el', 'd'], ['cometa', 'l']], 13.5) + piezas(162, 151, [['la', 'f'], ['cometa', 'l']], 13.5);
    });
    return svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Hombre y mujer, el y la dentista, la ballena macho, el mar y la mar, el cometa y la cometa');
  };
  LAM.nucleosn = function () {
    return svg(orgFondo(214, '#23551F', '#0A180A', 'ns') + G('translate(220 74)', E(0, 46, 70, 6, '#000', ' fill-opacity=".35"') + R(-44, -8, 88, 54, 2, '#1CB0F6', ' stroke="#0B4A72" stroke-width="2"') + D('M-56 -6L0 -50L56 -6Z', '#E33B3B', '#7A1420', 2) + R(-10, 14, 20, 32, 2, '#8A5A2E', ' stroke="#3E2412" stroke-width="1.5"') + [-34, 18].map(function (x) { return R(x, 6, 16, 16, 2, '#FFF3A0', ' stroke="#0B4A72" stroke-width="1.5"') + D('M' + (x + 8) + ' 6V22M' + x + ' 14H' + (x + 16), 0, '#0B4A72', 1.2); }).join('')) + piezas(104, 156, [['La', 'd']], 26) + piezas(220, 156, [['casa', 'r']], 30) + piezas(346, 156, [['azul', 'd']], 26) + T(104, 200, 'artículo', 17, '#5CCBFF') + T(220, 204, 'NÚCLEO', 18, LI) + T(346, 200, 'adjetivo', 17, '#5CCBFF') + D('M130 156H166M308 156H276', 0, '#8B99BC', 3), 214, 'La casa azul: casa es el núcleo; la y azul lo acompañan');
  };
  LAM.plurales = function () {
    function fl(y) { return flecha('M176 ' + y + 'H206', '#5CCBFF') + punta(214, y, 0, '#5CCBFF'); }
    return svg(orgFondo(226, '#6B4212', '#1E1206', 'pl') + manzana(40, 44, .8) + piezas(118, 44, [['fruta', 'r']], 21) + fl(44) + piezas(300, 44, [['fruta', 'r'], ['s', 'f']], 21) + pez(40, 113, .8, '#5CCBFF', '#0B4A72') + piezas(118, 113, [['pez', 'r']], 21) + fl(113) + piezas(300, 113, [['pec', 'r'], ['es', 'f']], 21) + R(20, 164, 42, 38, 5, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + D('M20 176V169C20 166 22 164 25 164H57C60 164 62 166 62 169V176Z', '#E33B3B') + D('M28 184H54M28 192H48', 0, '#8B99BC', 3) + piezas(118, 183, [['lunes', 'r']], 21) + fl(183) + piezas(300, 183, [['lunes', 'r']], 21) + T(408, 189, 'igual', 17, '#FFB54A'), 226, 'Fruta, frutas; pez, peces; lunes no cambia');
  };
  // ---- Adjetivo ----
  function manzC(x, y, k, c, o) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 25, 20, 4, '#000', ' fill-opacity=".3"') + D('M0 -12C-10 -22 -28 -14 -24 6C-21 22 -8 28 0 22C8 28 21 22 24 6C28 -14 10 -22 0 -12Z', c, o, 1.5) + D('M0 -12C0 -20 3 -25 7 -28', 0, '#6E3F22', 3.5) + D('M4 -20C10 -30 20 -28 22 -26C18 -18 10 -16 4 -20Z', '#4E9A22', '#2C6A10', 1) + E(-13, -2, 4, 8, '#fff', ' fill-opacity=".45"')); }
  // Cerro con cumbre en (x, y), base en b y nieve opcional
  function cerro(x, y, b, w, c, o, n) {
    var h = b - y;
    return D('M' + (x - w) + ' ' + b + 'L' + (x - w * .4) + ' ' + (y + h * .42) + 'L' + (x - w * .24) + ' ' + (y + h * .36) + 'L' + x + ' ' + y + 'L' + (x + w * .3) + ' ' + (y + h * .4) + 'L' + (x + w * .46) + ' ' + (y + h * .44) + 'L' + (x + w) + ' ' + b + 'Z', c, o, 1.8) + D('M' + x + ' ' + y + 'L' + (x + w * .3) + ' ' + (y + h * .4) + 'L' + (x + w * .46) + ' ' + (y + h * .44) + 'L' + (x + w) + ' ' + b + 'H' + (x + w * .2) + 'L' + (x + w * .06) + ' ' + (y + h * .5) + 'Z', '#000', 0, 0, ' fill-opacity=".2"') +
      (n ? D('M' + x + ' ' + y + 'L' + (x + w * .3) + ' ' + (y + h * .4) + 'L' + (x + w * .15) + ' ' + (y + h * .34) + 'L' + (x + w * .04) + ' ' + (y + h * .5) + 'L' + (x - w * .1) + ' ' + (y + h * .36) + 'L' + (x - w * .24) + ' ' + (y + h * .36) + 'Z', '#fff', '#B9C4DA', 1) : '');
  }
  function nubeA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-24 8C-34 8 -34 -6 -23 -6C-22 -18 -4 -20 1 -11C9 -18 23 -12 21 -3C32 -3 32 8 22 8Z', '#fff', '#B9C4DA', 1)); }
  function casco(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', C(0, 0, 14, '#fff', ' stroke="#1B1730" stroke-width="1.5"') + D('M0 -6L6 -1L4 6H-4L-6 -1Z', c || '#1B1730') + D('M0 -6V-14M6 -1L13 -4M4 6L9 11M-4 6L-9 11M-6 -1L-13 -4', 0, '#1B1730', 1.5)); }
  // 1 especificativo · 2 explicativo · 3 relacional · 4 gentilicio
  LAM.clasesadj = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[1], OP[3], OP[2]], function (k) {
      if (k === 0) return C(108, 84, 37, 'none', ' stroke="' + LI + '" stroke-width="3.5" stroke-dasharray="8 6" class="pulso"') + manzC(38, 88, .95, '#E3222E', '#7A1420') + manzC(108, 86, 1.05, '#8BE03A', '#2C6A10') + manzC(178, 88, .95, '#E3222E', '#7A1420') + piezas(108, 146, [['manzana', 'l'], ['verde', 'r']], 19);
      if (k === 1) return cerro(56, 58, 122, 50, '#5C7FA8', '#1B3E66', 1) + cerro(158, 52, 122, 54, '#5C7FA8', '#1B3E66', 1) + cerro(106, 36, 122, 62, '#7A9CC4', '#1B3E66', 1) + D('M14 122C44 108 70 118 104 112C140 106 170 118 202 110V124H14Z', '#fff', '#B9C4DA', 1) + [[26, 46], [190, 42], [70, 40], [146, 44], [20, 84], [198, 76]].map(function (p) { return D('M' + (p[0] - 5) + ' ' + p[1] + 'H' + (p[0] + 5) + 'M' + p[0] + ' ' + (p[1] - 5) + 'V' + (p[1] + 5) + 'M' + (p[0] - 3.5) + ' ' + (p[1] - 3.5) + 'L' + (p[0] + 3.5) + ' ' + (p[1] + 3.5) + 'M' + (p[0] + 3.5) + ' ' + (p[1] - 3.5) + 'L' + (p[0] - 3.5) + ' ' + (p[1] + 3.5), 0, '#8FDBFF', 1.5, ' class="pulso"'); }).join('') + piezas(108, 146, [['blanca', 'r'], ['nieve', 'l']], 20);
      if (k === 2) return C(168, 62, 18, '#FFD21A', ' stroke="#FF9600" stroke-width="2"') + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return G('translate(168 62) rotate(' + a + ')', D('M0 -23V-29', 0, '#FFD21A', 3.5, ' class="pulso"')); }).join('') + D('M84 96L74 122M84 96L98 122M66 122H108', 0, '#8B99BC', 5) + D('M44 50H128L116 100H26Z', '#1B4FA0', '#C9D3EE', 3) + D('M72 50L56 100M100 50L86 100M38 67H124M32 84H120', 0, '#C9D3EE', 1.8) + D('M50 56H66L62 64H47Z', '#fff', 0, 0, ' fill-opacity=".4"') + piezas(108, 146, [['energía', 'l'], ['solar', 'r']], 20);
      return E(108, 112, 74, 11, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + E(108, 109, 56, 7, '#E3EAF6') + D('M68 92V106C68 114 148 114 148 106V92Z', '#FFC629', '#B87800', 1.5) + D('M68 82V93C68 101 148 101 148 93V82Z', '#7BC142', '#3E7A1A', 1.5) + D('M68 66V83C68 91 148 91 148 83V66Z', '#FFC629', '#B87800', 1.5) + E(108, 66, 40, 9, '#FFDD6B', ' stroke="#B87800" stroke-width="1.5"') + E(94, 59, 14, 9, '#fff', ' stroke="#B9C4DA" stroke-width="1.2"') + E(94, 58, 7, 5, '#FFA91A') + E(124, 59, 8, 6, '#3A2247', ' stroke="#1B0E24" stroke-width="1"') + C(122, 57, 1.8, '#fff') + D('M108 60C104 48 108 42 114 40C118 48 114 54 110 60Z', '#7BE03A', '#2C6A10', 1.2) + D('M46 110C40 104 44 98 52 100C58 102 58 110 52 112Z', '#7BE03A', '#2C6A10', 1.2) + D('M160 108q8 -10 14 0', 0, '#E33B3B', 5) + piezas(108, 146, [['causa', 'l'], ['limeña', 'r']], 20);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Manzana verde, blanca nieve, energía solar y causa limeña');
  };
  // 1 positivo · 2 comparativo · 3 superlativo absoluto · 4 superlativo relativo
  LAM.gradosadj = function (N) {
    var V = ['#6BA82E', '#2C6A10'], A = ['#C98A4A', '#5E3A18'], Z = ['#7A9CC4', '#1B3E66'];
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[1], OP[4], OP[3]], function (k) {
      if (k === 0) return C(172, 56, 13, '#FFD21A') + cerro(108, 56, 122, 76, V[0], V[1]) + nubeA(46, 56, .6) + piezas(108, 146, [['alto', 'r']], 21);
      if (k === 1) return cerro(154, 78, 122, 46, A[0], A[1]) + cerro(70, 42, 122, 58, V[0], V[1]) + D('M88 42H196', 0, '#FFD21A', 2.5, ' stroke-dasharray="6 5"') + flecha('M154 72V52', '#FFD21A') + punta(154, 47, -90, '#FFD21A') + piezas(108, 146, [['más', 'd'], ['alto', 'r'], ['que', 'd']], 20);
      if (k === 2) return cerro(108, 34, 122, 84, Z[0], Z[1], 1) + nubeA(48, 74, .72) + nubeA(172, 84, .66) + [[30, 44], [186, 48], [66, 46], [152, 42]].map(function (p) { return D('M' + p[0] + ' ' + (p[1] - 7) + 'L' + (p[0] + 2) + ' ' + (p[1] - 2) + 'L' + (p[0] + 7) + ' ' + p[1] + 'L' + (p[0] + 2) + ' ' + (p[1] + 2) + 'L' + p[0] + ' ' + (p[1] + 7) + 'L' + (p[0] - 2) + ' ' + (p[1] + 2) + 'L' + (p[0] - 7) + ' ' + p[1] + 'L' + (p[0] - 2) + ' ' + (p[1] - 2) + 'Z', '#FFD21A', 0, 0, ' class="pulso"'); }).join('') + piezas(108, 146, [['alt', 'r'], ['ísimo', 'd']], 21);
      return cerro(40, 84, 122, 36, V[0], V[1]) + cerro(176, 78, 122, 36, A[0], A[1]) + cerro(108, 60, 122, 46, Z[0], Z[1], 1) + D('M94 56L90 38L101 46L108 34L115 46L126 38L122 56Z', '#FFD21A', '#9A5E00', 1.8) + C(108, 49, 2.6, '#E33B3B') + C(99, 51, 2, '#1CB0F6') + C(117, 51, 2, '#1CB0F6') + piezas(108, 146, [['el más', 'd'], ['alto', 'r'], ['de', 'd']], 19);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Alto, más alto que, altísimo y el más alto de');
  };
  function globoA(x, y, k, c, o) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 24C-6 34 6 40 0 52', 0, '#8B99BC', 1.8) + E(0, 0, 18, 22, c, ' stroke="' + o + '" stroke-width="1.5"') + D('M-4 26L0 21L4 26Z', c, o, 1.2) + E(-7, -8, 3.5, 6, '#fff', ' fill-opacity=".65"')); }
  function ave(x, y, k, c, d) { return G('translate(' + x + ' ' + y + ') scale(' + (k * d) + ' ' + k + ')', D('M-14 2L-28 -4L-26 6Z', c, '#0E1024', 1.2) + E(0, 0, 16, 11, c, ' stroke="#0E1024" stroke-width="1.2"') + C(13, -7, 8, c, ' stroke="#0E1024" stroke-width="1.2"') + E(8, -3, 7, 5, c) + D('M20 -9L29 -6L20 -3Z', '#FFB54A', '#8A4200', 1) + C(15, -8, 1.8, '#1B1426') + D('M-6 -2C-12 -20 4 -20 6 -2Z', '#fff', '#0E1024', 1.2, ' fill-opacity=".55"')); }
  // 1 demostrativo · 2 posesivo · 3 numeral · 4 indefinido · 5 interrogativo · 6 exclamativo
  LAM.determinat = function (N) {
    var s = cmDefs() + paneles(6, 176, [OP[5], OP[4], OP[1], OP[3], OP[2], OP[0]], function (k) {
      if (k === 0) return persona(56, 84, .68, 1, { p: 'a', h: 'a', r: 'b' }) + arbolS(156, 86, .95) + flecha('M88 92H118', '#FFD21A') + punta(124, 92, 0, '#FFD21A') + piezas(108, 147, [['este', 'r'], ['árbol', 'l']], 20);
      if (k === 1) return persona(64, 84, .7, 1, { f: 1, p: 'b', h: 'b', r: 'c' }) + G('translate(152 82)', D('M-14 -34C-14 -48 14 -48 14 -34', 0, '#7A1420', 5) + R(-31, -34, 62, 72, 16, '#E33B3B', ' stroke="#7A1420" stroke-width="2"') + R(-22, 2, 44, 30, 7, '#FF7A6B', ' stroke="#7A1420" stroke-width="1.8"') + D('M-22 12H22M-24 -14H24', 0, '#7A1420', 2) + R(-3, 9, 6, 9, 2, '#FFD21A') + D('M12 -14V-4', 0, '#FFD21A', 3.5) + D('M-24 -20C-24 -28 -18 -30 -14 -30', 0, '#fff', 3, ' stroke-opacity=".5"')) + piezas(108, 147, [['mi', 'r'], ['mochila', 'l']], 20);
      if (k === 2) return globoA(56, 64, 1.05, '#FF5FA2', '#8E1C50') + globoA(108, 60, 1.05, '#FFD21A', '#9A5E00') + globoA(160, 64, 1.05, '#5CCBFF', '#0B4A72') + piezas(108, 147, [['tres', 'r'], ['globos', 'l']], 20);
      if (k === 3) return D('M12 74C60 82 150 82 204 72M12 118C60 124 150 124 204 116', 0, '#B9C4DA', 2.5) + [[34, 64, '#5CCBFF', 1], [78, 67, '#FF8DBB', 1], [124, 67, '#FFD21A', -1], [172, 64, '#7BE03A', -1], [44, 109, '#FFB54A', 1], [90, 112, '#B98CFF', 1], [136, 112, '#5CCBFF', -1], [178, 108, '#FF8DBB', -1]].map(function (p) { return ave(p[0], p[1], .72, p[2], p[3]); }).join('') + piezas(108, 147, [['muchos', 'r'], ['pájaros', 'l']], 18);
      if (k === 4) return C(86, 82, 40, '#fff', ' stroke="#1B6E9C" stroke-width="6"') + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { return G('translate(86 82) rotate(' + a + ')', D('M0 -33V-' + (a % 90 ? 30 : 26), 0, '#1B1730', a % 90 ? 1.8 : 3.2)); }).join('') + D('M86 82V58', 0, '#1B1730', 4.5) + D('M86 82L106 92', 0, '#E33B3B', 3.5) + C(86, 82, 4, '#1B1730') + T(164, 108, '?', 74, '#FFD21A') + piezas(108, 147, [['¿qué', 'r'], ['hora?', 'l']], 20);
      return persona(46, 66, .46, 1, { f: 1, p: 'a', h: 'a', r: 'a' }) + persona(108, 62, .46, 1, { p: 'b', h: 'b', r: 'c' }) + persona(168, 66, .46, -1, { p: 'a', h: 'a', r: 'b' }) + persona(28, 98, .52, 1, { p: 'b', h: 'b', r: 'b' }) + persona(78, 94, .52, 1, { m: 1, p: 'a', h: 'a', r: 'c' }) + persona(136, 94, .52, -1, { f: 1, m: 1, p: 'b', h: 'b', r: 'a' }) + persona(188, 98, .52, -1, { f: 1, p: 'a', h: 'a', r: 'c' }) + piezas(108, 147, [['¡cuánta', 'r'], ['gente!', 'l']], 18);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Este árbol, mi mochila, tres globos, muchos pájaros, qué hora y cuánta gente');
  };
  // 1 cardinal · 2 ordinal · 3 multiplicativo · 4 fraccionario
  LAM.numerales = function (N) {
    function pato(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-22 0C-26 -6 -28 -10 -26 -14C-18 -8 -6 -10 2 -6L6 -10C2 -28 26 -30 24 -14C24 -8 20 -6 18 -2C20 14 -18 16 -22 0Z', '#FFD21A', '#9A5E00', 1.5) + D('M23 -18L34 -14L23 -10Z', '#FF9600', '#8A4200', 1.2) + C(16, -18, 2.2, '#1B1426') + D('M-12 -2C-6 8 6 6 8 -2Z', '#FFB800', '#9A5E00', 1.2)); }
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[4], OP[2], OP[3]], function (k) {
      if (k === 0) return E(108, 88, 96, 36, '#1CB0F6', ' stroke="#0B4A72" stroke-width="2"') + D('M30 82q8 -5 16 0t16 0M120 112q8 -5 16 0t16 0M160 86q8 -5 16 0', 0, '#fff', 2, ' stroke-opacity=".7"') + pato(72, 74, .82) + pato(140, 72, .82) + pato(58, 104, .82) + pato(150, 102, .82) + D('M14 110C10 92 16 80 12 66M22 114C24 96 20 86 26 74', 0, '#4E9A22', 4) + piezas(108, 146, [['cuatro', 'r'], ['patos', 'l']], 20);
      if (k === 1) return persona(108, 58, .5, 1, { f: 1, m: 1, p: 'b', h: 'b', r: 'a' }) + R(26, 98, 54, 26, 3, '#B9C4DA', ' stroke="#4E5A7A" stroke-width="1.5"') + R(136, 104, 54, 20, 3, '#D08A4A', ' stroke="#5E3A18" stroke-width="1.5"') + R(80, 84, 56, 40, 3, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.5"') + T(108, 114, '1.º', 24, '#1B1730') + T(53, 118, '2.º', 17, '#1B1730') + T(163, 121, '3.º', 15, '#1B1730') + [[56, 48, '#7BE03A'], [160, 46, '#5CCBFF'], [40, 74, '#FF5FA2'], [178, 76, '#FFD21A'], [66, 76, '#FFD21A'], [152, 72, '#FF5FA2']].map(function (p, i) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + (i * 35) + ')', R(-5, -3, 10, 6, 1, p[2], ' class="pulso"')); }).join('') + piezas(108, 146, [['primer', 'r'], ['puesto', 'l']], 19);
      if (k === 2) return D('M90 92H126L108 126Z', '#E0A050', '#7A4A12', 1.8) + D('M96 98L114 114M104 94L118 106M120 98L102 114M112 94L98 106', 0, '#7A4A12', 1.2) + C(94, 78, 17, '#FF8DBB', ' stroke="#8E1C50" stroke-width="1.5"') + C(122, 78, 17, '#8A5230', ' stroke="#3E2412" stroke-width="1.5"') + C(108, 57, 17, '#FFF0C2', ' stroke="#B89A50" stroke-width="1.5"') + D('M80 88q6 8 12 0t12 0t12 0t12 0t10 0', 0, '#fff', 3) + C(108, 39, 5, '#E3222E', ' stroke="#7A1420" stroke-width="1.2"') + E(102, 51, 4, 3, '#fff') + [[46, 64, 1], [46, 88, 1], [46, 112, 1]].map(function (p, i) { return C(p[0], p[1] - 6, 8, ['#FFF0C2', '#FF8DBB', '#8A5230'][i], ' stroke="#0E1024" stroke-width="1.2"'); }).join('') + T(172, 94, '×3', 34, '#FFD21A') + piezas(108, 146, [['helado', 'l'], ['triple', 'r']], 20);
      return [0, 90, 180, 270].map(function (a) { return G('translate(' + (a ? '100 84' : '114 72') + ') rotate(' + a + ')', D('M0 0V-42A42 42 0 0 1 42 0Z', '#C98A4A', '#5E3A18', 1.8) + D('M2 -2V-35A35 35 0 0 1 35 -2Z', '#FFD15A') + C(12, -22, 5.5, '#D8263C', ' stroke="#7A1420" stroke-width="1"') + C(24, -11, 5, '#D8263C', ' stroke="#7A1420" stroke-width="1"') + E(8, -9, 3, 2, '#4E9A22') + E(24, -24, 2.500, 1.8, '#4E9A22')); }).join('') + piezas(178, 66, [['1/4', 'i']], 18) + piezas(108, 147, [['cuarta', 'r'], ['parte', 'l']], 20);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Cuatro patos, primer puesto, helado triple y la cuarta parte de una pizza');
  };
  LAM.funcionadj = function () {
    var f = [[[['niña', 'l'], ['feliz', 'r']], 'modificador directo'], [[['niña', 'l'], ['está', 'd'], ['feliz', 'r']], 'atributo'], [[['niña', 'l'], ['llegó', 'd'], ['feliz', 'r']], 'predicativo']];
    return svg(cmDefs() + orgFondo(232, '#4A2C78', '#150C26', 'fa') + persona(70, 110, 1.05, 1, { f: 1, m: 1, p: 'b', h: 'b', r: 'a' }) + f.map(function (p, i) { var y = 36 + i * 72; return piezas(284, y, p[0], 20) + T(284, y + 38, p[1], 17, ['#FFB54A', '#5CCBFF', '#FF8DBB'][i]); }).join(''), 232, 'Niña feliz: modificador directo; está feliz: atributo; llegó feliz: predicativo');
  };
  LAM.posadj = function () {
    var a = { p: 'a', h: 'a', r: 'b' };
    return svg(cmDefs() + orgFondo(236, '#14506B', '#081C2C', 'po') + persona(112, 104, .95, 1, a) + nubeA(64, 40, 1) + [[48, 60], [64, 64], [80, 60]].map(function (p) { return D('M' + p[0] + ' ' + p[1] + 'c4 7 4 10 0 11c-4 -1 -4 -4 0 -11Z', '#5CCBFF', 0, 0, ' class="pulso"'); }).join('') + persona(312, 104, .95, 1, a) + G('translate(390 86)', D('M-26 -16H22C26 -16 28 -14 28 -10V20C28 24 26 26 22 26H-26Z', '#8A5A2E', '#3E2412', 2) + D('M-26 -16V26M-26 -4H28', 0, '#3E2412', 2) + C(18, 8, 4, '#FFD21A') + C(0, -34, 11, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + T(0, -29, 'S/', 12, '#5E3A18') + D('M-14 -20L14 -48', 0, '#E33B3B', 4)) + D('M220 24V214', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + piezas(112, 188, [['pobre', 'r'], ['hombre', 'l']], 19) + piezas(330, 188, [['hombre', 'l'], ['pobre', 'r']], 19) + T(112, 222, 'da lástima', 17, '#5CCBFF') + T(330, 222, 'no tiene dinero', 17, '#FFB54A'), 236, 'Pobre hombre da lástima; hombre pobre no tiene dinero');
  };
  LAM.concordadj = function () {
    return svg(orgFondo(214, '#6B2348', '#1D0A16', 'cj') + G('translate(84 76)', D('M-20 -44L-46 -30L-52 40H-34L-32 -4V46H32V-4L34 40H52L46 -30L20 -44L0 -8Z', '#2B2E42', '#8B99BC', 2) + D('M-20 -44L0 -8L20 -44L12 -46L0 -34L-12 -46Z', '#fff', '#8B99BC', 1.2) + D('M0 -8V46', 0, '#8B99BC', 1.8) + C(5, 10, 2.5, '#FFD21A') + C(5, 26, 2.5, '#FFD21A')) + T(158, 90, '+', 34, '#FFB54A') + G('translate(220 76)', D('M-9 -46H9L6 -30H-6Z', '#2B2E42', '#8B99BC', 2) + D('M-6 -30H6L16 32L0 48L-16 32Z', '#2B2E42', '#8B99BC', 2) + D('M-9 -8L8 -18M-12 12L11 -2M-15 30L14 14', 0, '#8B99BC', 2)) + flecha('M260 80H292', '#FFB54A') + punta(300, 80, 0, '#FFB54A') + piezas(368, 80, [['negros', 'r']], 25) + piezas(84, 156, [['saco', 'd']], 21) + piezas(220, 156, [['corbata', 'f']], 21) + T(84, 198, 'masculino', 17, '#5CCBFF') + T(220, 198, 'femenino', 17, '#FF8DBB') + T(368, 130, 'masculino', 17, '#FFB54A') + T(368, 152, 'plural', 17, '#FFB54A'), 214, 'Saco y corbata negros: masculino plural');
  };
  LAM.distancias = function () {
    return svg(cmDefs() + orgFondo(236, '#23551F', '#0A180A', 'di') + D('M300 150C330 104 400 96 438 118V160H300Z', '#4E9A22') + D('M2 150C120 138 320 138 438 150V218C438 228 430 234 422 234H18C8 234 2 228 2 218Z', '#6BA82E') + persona(52, 92, .82, 1, { p: 'a', h: 'a', r: 'b' }) + persona(244, 92, .82, -1, { f: 1, p: 'b', h: 'b', r: 'a' }) + casco(112, 138, 1.1) + casco(190, 138, 1.1) + casco(384, 92, .9) + piezas(98, 184, [['este', 'r'], ['balón', 'l']], 16) + piezas(230, 184, [['ese', 'd'], ['balón', 'l']], 16) + piezas(368, 184, [['aquel', 'i'], ['balón', 'l']], 16) + piezas(52, 24, [['yo', 'o']], 15) + piezas(244, 24, [['tú', 'o']], 15) + piezas(384, 60, [['lejos', 'o']], 15), 236, 'Este balón, cerca de mí; ese balón, cerca de ti; aquel balón, lejos de los dos');
  };
  LAM.detpron = function () {
    function torta(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 30, 48, 8, '#E9EDF8', ' stroke="#8B99BC" stroke-width="1.5"') + R(-36, -4, 72, 32, 6, '#8A5230', ' stroke="#3E2412" stroke-width="1.5"') + D('M-36 6V0C-36 -5 -32 -8 -28 -8H28C32 -8 36 -5 36 0V6q-6 10 -12 0t-12 0t-12 0t-12 0t-12 0t-12 0Z', '#FF8DBB', '#8E1C50', 1.5) + C(0, -14, 7, '#E3222E', ' stroke="#7A1420" stroke-width="1.2"') + D('M0 -20C1 -26 5 -28 8 -29', 0, '#4E9A22', 2)); }
    return svg(orgFondo(226, '#6B4212', '#1E1206', 'dp') + torta(72, 58, 1) + piezas(284, 48, [['esa', 'r'], ['torta', 'l']], 24) + T(284, 92, 'acompaña: determinativo', 17, '#5CCBFF') + D('M20 112H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + torta(72, 170, 1) + piezas(284, 160, [['esa', 'f']], 24) + T(284, 204, 'reemplaza: pronombre', 17, '#FF8DBB'), 226, 'Esa torta: determinativo; esa: pronombre');
  };
  // ---- Pronombre ----
  function florT(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 12V50', 0, '#4E9A22', 5) + D('M0 38C-14 36 -18 28 -18 22C-6 22 0 30 0 38ZM0 44C12 42 18 34 18 28C8 28 1 36 0 44Z', '#7BE03A', '#2C6A10', 1.2) + florM(0, 0, 18)); }
  // 1 quien habla · 2 quien escucha · 3 de quien se habla
  LAM.personasgram = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(3, 176, [OP[5], OP[1], OP[4]], function (k) {
      if (k === 0) return persona(70, 82, .78, 1, { m: 1, p: 'a', h: 'a', r: 'b' }) + ondas(112, 84, 5, 17, LI, 1) + D('M176 48V72M176 48L192 44V66', 0, '#FFD21A', 4) + E(171, 73, 6.5, 5, '#FFD21A') + E(187, 67, 6.5, 5, '#FFD21A') + piezas(108, 147, [['yo', 'r'], ['canto', 'l']], 21);
      if (k === 1) return persona(146, 82, .78, -1, b) + [0, 1, 2, 3].map(function (i) { return D('M' + (34 + i * 17) + ' ' + (72 - i * 0) + 'q' + (9 + i) + ' 12 0 24', 0, '#5CCBFF', 3.5, ' class="pulso" style="animation-delay:' + (i * .15) + 's"'); }).join('') + piezas(108, 147, [['tú', 'r'], ['escuchas', 'l']], 20);
      return persona(30, 100, .5, 1, a) + persona(74, 100, .5, 1, b) + globo(18, 36, 62, 28, 40, 76, '#fff', []) + G('translate(49 50)', [-12, 0, 12].map(function (x) { return C(x, 0, 3, '#8B99BC'); }).join('')) + E(158, 124, 40, 5, '#000', ' fill-opacity=".35"') +
        G('translate(158 74)', D('M-6 26L-14 48M6 26L20 40', 0, '#EDB48A', 6) + D('M-14 48H-22M20 40L27 36', 0, '#E33B3B', 6) + D('M-9 0L-32 30C-12 38 14 38 32 28L9 0Z', '#FF5FA2', '#8E1C50', 1.5) + D('M-9 -14H9L10 4H-10Z', '#FF8DBB', '#8E1C50', 1.5) + D('M-9 -12C-20 -16 -26 -26 -28 -36M9 -12C20 -14 28 -20 34 -30', 0, '#EDB48A', 5.5) + D('M-12 -26C-18 -10 -14 -6 -10 -4L-8 -20Z', '#33211C') + C(0, -25, 11, '#EDB48A', ' stroke="#A8653C" stroke-width="1"') + D('M-12 -23C-14 -42 14 -42 12 -24C6 -30 -4 -32 -8 -28Z', '#33211C') + C(-3, -24, 1.5, '#1B1426') + C(5, -24, 1.5, '#1B1426') + D('M-3 -19Q1 -15 5 -19', 0, '#8E2436', 1.6)) + piezas(108, 147, [['ella', 'r'], ['baila', 'l']], 21);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Yo canto, tú escuchas y ella baila');
  };
  // 1 reflexivo · 2 recíproco · 3 en lugar de le · 4 impersonal
  LAM.usosse = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + '<clipPath id="usE"><ellipse cx="156" cy="80" rx="33" ry="42"/></clipPath><clipPath id="usP"><rect x="2" y="2" width="212" height="172" rx="16"/></clipPath>' + paneles(4, 176, [OP[4], OP[2], OP[5], OP[1]], function (k) {
      if (k === 0) return E(156, 80, 39, 48, '#C98A4A', ' stroke="#5E3A18" stroke-width="2"') + E(156, 80, 33, 42, '#BDEBFF') + '<g clip-path="url(#usE)">' + persona(156, 92, .66, -1, a) + '</g>' + D('M134 64L148 46M136 76L158 48', 0, '#fff', 3, ' stroke-opacity=".6"') + persona(58, 86, .72, 1, a) + G('translate(72 46) rotate(18)', R(-20, -5, 40, 7, 2, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2"') + D('M-16 2V10M-10 2V10M-4 2V10M2 2V10M8 2V10M14 2V10', 0, '#FFD21A', 2.6)) + piezas(108, 147, [['él', 'l'], ['se', 'r'], ['peina', 'l']], 20);
      if (k === 1) return persona(76, 88, .74, 1, a) + persona(140, 88, .74, -1, b) + D('M44 122C60 104 92 104 116 114', 0, '#5CCBFF', 11) + D('M172 122C156 108 128 108 102 118', 0, '#FF7DB5', 11) + C(118, 115, 6, '#EDB48A') + C(100, 118, 6, '#B97A4E') + G('translate(108 44)', D('M0 12C-22 -2 -12 -18 0 -7C12 -18 22 -2 0 12Z', '#FF3B6B', '#8E1236', 1.5, ' class="pulso"')) + piezas(108, 147, [['ellos', 'l'], ['se', 'r'], ['abrazan', 'l']], 17);
      if (k === 2) return persona(44, 86, .68, 1, a) + persona(172, 86, .68, -1, b) + florT(100, 62, .78) + flecha('M88 112H128', '#FFD21A') + punta(134, 112, 0, '#FFD21A') + piezas(108, 147, [['se', 'r'], ['la', 'd'], ['doy', 'l']], 21);
      return '<g clip-path="url(#usP)">' + R(2, 2, 212, 110, 0, '#8FDBFF') + C(172, 58, 15, '#FFD21A') + nubeA(56, 52, .7) + D('M2 104q13 -9 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0V176H2Z', '#1CB0F6') + D('M2 122C60 112 150 114 214 124V176H2Z', '#FFE0A0') + D('M42 128C48 100 46 80 38 62', 0, '#8A5A2E', 6) + D('M38 62C24 50 10 56 6 68C20 62 30 62 38 62C32 44 44 38 56 40C50 48 42 54 38 62C52 52 68 58 70 72C58 64 48 62 38 62Z', '#4E9A22', '#2C6A10', 1.2) + D('M48 92C80 124 116 124 148 92', 0, '#FF5FA2', 9) + D('M48 92C80 112 116 112 148 92', 0, '#FFD21A', 3) + D('M150 126V84', 0, '#8A5A2E', 6) + '</g>' + piezas(108, 149, [['se', 'r'], ['vive', 'l'], ['bien', 'l']], 20);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Él se peina, ellos se abrazan, se la doy y se vive bien');
  };
  // 1 demostrativo · 2 posesivo · 3 numeral · 4 indefinido
  LAM.clasespron = function (N) {
    function paleta(x, y, c, o) { return G('translate(' + x + ' ' + y + ')', R(-4, 22, 8, 26, 3, '#E8C890', ' stroke="#8A6A3A" stroke-width="1.2"') + (c ? D('M-18 26V-14C-18 -36 18 -36 18 -14V26C18 28 16 30 14 30H-14C-16 30 -18 28 -18 26Z', c, o, 1.8) + D('M-9 -14V16M4 -14V16', 0, '#fff', 3, ' stroke-opacity=".5"') : D('M-18 26V-14C-18 -36 18 -36 18 -14V26C18 28 16 30 14 30H-14C-16 30 -18 28 -18 26Z', 'none', '#8B99BC', 2, ' stroke-dasharray="5 5"'))); }
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[3], OP[2], OP[4]], function (k) {
      if (k === 0) return persona(48, 84, .7, 1, { f: 1, p: 'a', h: 'a', r: 'c' }) + C(118, 92, 31, 'none', ' stroke="' + LI + '" stroke-width="3" stroke-dasharray="7 6" class="pulso"') + globoReg(118, 92, .8, '#FF5FA2', '#FFD21A') + globoReg(184, 92, .62, '#8B99BC', '#C9D3EE') + D('M118 40V52', 0, '#FFD21A', 5) + punta(118, 56, 90, '#FFD21A') + piezas(108, 147, [['quiero', 'l'], ['este', 'r']], 20);
      if (k === 1) return persona(58, 84, .7, 1, { p: 'b', h: 'b', r: 'c' }) + gato(146, 84, .92, '#F2A24A', '#8A4A12') + G('translate(100 50)', D('M0 12C-22 -2 -12 -18 0 -7C12 -18 22 -2 0 12Z', '#FF3B6B', '#8E1236', 1.5, ' class="pulso"')) + piezas(108, 147, [['es', 'l'], ['mío', 'r']], 22);
      if (k === 2) return paleta(48, 72, '#5CCBFF', '#0B4A72') + paleta(108, 72) + paleta(168, 72) + T(138, 82, '2', 30, '#FFD21A') + piezas(108, 147, [['comí', 'l'], ['dos', 'r']], 21);
      return R(68, 36, 80, 90, 4, '#8A5A2E', ' stroke="#3E2412" stroke-width="3"') + R(76, 72, 64, 46, 3, '#A9713C', ' stroke="#5E3A18" stroke-width="1.5"') + R(82, 42, 52, 28, 4, '#FFF3A0', ' stroke="#5E3A18" stroke-width="2"') + D('M92 70C92 58 100 60 102 56C97 44 119 44 114 56C116 60 124 58 124 70Z', '#2B2440') + C(136, 94, 4, '#FFD21A') + [[52, 0], [164, 1]].map(function (p) { return D(p[1] ? 'M160 78q8 -8 0 -18M170 84q14 -14 0 -30' : 'M56 78q-8 -8 0 -18M46 84q-14 -14 0 -30', 0, LI, 3.5, ' class="pulso"'); }).join('') + T(28, 112, '?', 38, '#FFD21A') + T(188, 112, '?', 38, '#FFD21A') + piezas(108, 147, [['alguien', 'r'], ['toca', 'l']], 20);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Quiero este, es mío, comí dos y alguien toca');
  };
  function globoReg(x, y, k, c, l) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-26, -18, 52, 44, 4, c, ' stroke="#0E1024" stroke-width="1.8"') + R(-6, -18, 12, 44, 0, l) + R(-30, -26, 60, 13, 3, c, ' stroke="#0E1024" stroke-width="1.8"') + R(-6, -26, 12, 13, 0, l) + D('M0 -26C-22 -44 -26 -22 0 -26C22 -44 26 -22 0 -26Z', l, '#0E1024', 1.5)); }
  // 1 relativo · 2 interrogativo · 3 exclamativo
  LAM.relaint = function (N) {
    var s = cmDefs() + paneles(3, 176, [OP[0], OP[4], OP[3]], function (k) {
      if (k === 0) return perro(74, 84, 1.08) + ondas(118, 78, 4, 18, LI, 1) + piezas(108, 147, [['perro', 'l'], ['que', 'r'], ['ladra', 'l']], 18);
      if (k === 1) return E(80, 120, 58, 6, '#000', ' fill-opacity=".35"') + D('M52 118C40 100 44 88 58 82L66 92L74 84L82 96L92 86C106 92 108 104 98 118Z', '#1CB0F6', '#0B4A72', 2) + D('M50 104L60 98L70 106L82 100L102 106', 0, '#FFD21A', 3) + D('M110 116L122 100L132 118ZM28 118L36 104L44 118Z', '#1CB0F6', '#0B4A72', 1.8) + G('translate(66 58) rotate(-24)', D('M-14 14L-12 -8H12L14 10L4 4L-4 14Z', '#5CCBFF', '#0B4A72', 1.8) + E(0, -9, 14, 4, '#0B4A72')) + florM(118, 62, 11) + D('M112 72L98 90', 0, '#4E9A22', 4) + T(174, 112, '?', 82, '#FFD21A') + piezas(108, 147, [['¿quién', 'r'], ['fue?', 'l']], 21);
      return R(150, 34, 24, 92, 3, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.8"') + [44, 54, 64, 74, 84, 94, 104, 114].map(function (y, i) { return D('M150 ' + y + 'H' + (i % 2 ? 158 : 164), 0, '#5E3A18', 2); }).join('') + D('M112 40H148', 0, '#E33B3B', 3.5) + persona(92, 80, .8, 1, { m: 1, p: 'a', h: 'a', r: 'c' }) + flecha('M34 118V56', LI) + punta(34, 48, -90, LI) + T(194, 108, '!', 68, '#FF8DBB') + piezas(108, 147, [['¡cuánto', 'r'], ['creció!', 'l']], 18);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Perro que ladra, quién fue y cuánto creció');
  };
  LAM.reemplaza = function () {
    var q = { f: 1, p: 'b', h: 'b', r: 'a' };
    return svg(cmDefs() + orgFondo(234, '#14506B', '#081C2C', 're') + persona(84, 88, 1, 1, q) + persona(356, 88, 1, 1, q) + flecha('M168 84H262', '#FFB54A') + punta(270, 84, 0, '#FFB54A') + T(220, 66, 'reemplaza', 17, '#FFB54A') + piezas(84, 182, [['Rosa', 'l'], ['canta', 'o']], 19) + piezas(356, 182, [['ella', 'r'], ['canta', 'o']], 19) + T(84, 220, 'nombre', 17, '#5CCBFF') + T(356, 220, 'pronombre', 17, '#FF8DBB'), 234, 'Rosa canta; ella canta: el pronombre reemplaza al nombre');
  };
  LAM.cliticos = function () {
    return svg(orgFondo(226, '#4A2C78', '#150C26', 'cl') + piezas(74, 58, [['lo', 'r']], 27) + piezas(206, 58, [['compro', 'l']], 27) + flecha('M106 58H132', '#FFB54A') + T(354, 54, 'proclítico', 18, '#FFB54A') + T(354, 76, 'separado', 16, '#5CCBFF') + D('M20 112H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + piezas(160, 166, [['comprar', 'l'], ['lo', 'r']], 27) + T(354, 162, 'enclítico', 18, '#FF8DBB') + T(354, 184, 'pegado', 16, '#5CCBFF'), 226, 'Lo compro: proclítico, separado; comprarlo: enclítico, pegado');
  };
  LAM.lelola = function () {
    return svg(cmDefs() + orgFondo(236, '#23551F', '#0A180A', 'll') + persona(66, 84, .95, 1, { p: 'a', h: 'a', r: 'b' }) + persona(374, 84, .95, -1, { f: 1, p: 'b', h: 'b', r: 'a' }) + florT(214, 48, 1) + flecha('M140 122H290', '#FFB54A') + punta(298, 122, 0, '#FFB54A') + piezas(66, 176, [['doy', 'l']], 20) + piezas(214, 176, [['una', 'l'], ['flor', 'l']], 20) + piezas(374, 176, [['a Rosa', 'l']], 20) + T(214, 216, 'directo: la', 18, '#5CCBFF') + T(374, 216, 'indirecto: le', 18, '#FF8DBB'), 236, 'Doy una flor a Rosa: una flor es objeto directo, la; a Rosa es objeto indirecto, le');
  };
  // ---- Verbo ----
  function gotas(x, y, l) { return l.map(function (p, i) { return D('M' + (x + p[0]) + ' ' + (y + p[1]) + 'l-5 13', 0, '#5CCBFF', 3.4, ' class="pulso" style="animation-delay:' + (i % 3 * .2) + 's"'); }).join(''); }
  function gocho(x, y, k) { return G('translate(' + x + ' ' + y + ') rotate(-20) scale(' + k + ')', D('M-20 -5C-24 -16 -38 -10 -32 0C-38 10 -24 16 -20 5H20C24 16 38 10 32 0C38 -10 24 -16 20 -5Z', '#FFF3DC', '#8A6A3A', 1.8)); }
  // Quien corre: de lado, con los brazos y las piernas en movimiento
  function corredor(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 52, 34, 4, '#000', ' fill-opacity=".35"') + D('M-4 -14L-20 -2L-32 -10', 0, '#C98A5A', 7) + D('M-2 14L-14 30L-32 34', 0, '#0B4A72', 9) + D('M-32 34L-38 26', 0, '#E33B3B', 8) + D('M-10 -18C-10 -26 10 -26 11 -18L8 16H-9Z', '#FF5FA2', '#8E1C50', 1.5) + D('M2 14L20 24L14 44', 0, '#1CB0F6', 9) + D('M14 45L26 47', 0, '#E33B3B', 8) + D('M4 -14L18 -2L32 -12', 0, '#EDB48A', 7) + C(6, -36, 13, '#EDB48A', ' stroke="#A8653C" stroke-width="1"') + D('M-8 -34C-12 -54 14 -56 19 -42C10 -44 2 -44 -1 -34Z', '#33211C') + C(12, -36, 1.8, '#1B1426') + D('M9 -29Q13 -27 16 -30', 0, '#8E2436', 1.8));
  }
  function plato(x, y, d) { return E(x, y + 6, 44, 13, '#000', ' fill-opacity=".3"') + E(x, y, 44, 14, '#E9F1FF', ' stroke="#8B99BC" stroke-width="1.8"') + E(x, y - 1, 30, 8, '#C9D3EE') + d; }
  // 1 persona · 2 número · 3 tiempo · 4 modo · 5 aspecto · 6 voz
  LAM.accidverbo = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    var s = cmDefs() + paneles(6, 176, [OP[5], OP[1], OP[3], OP[4], OP[2], OP[0]], function (k) {
      if (k === 0) return [[38, a, 'yo', 'corro'], [108, c, 'tú', 'corres'], [178, b, 'ella', 'corre']].map(function (q, i) { return persona(q[0], 98, .52, 1, q[1]) + piezas(q[0], 50, [[q[2], 'rdf'.charAt(i)]], 14) + piezas(q[0], 151, [[q[3], 'l']], 13.5); }).join('');
      if (k === 1) return D('M100 36V160', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + ave(50, 84, 1.25, '#FFD21A', 1) + ave(136, 60, .85, '#5CCBFF', 1) + ave(184, 78, .85, '#FF8DBB', 1) + ave(146, 106, .85, '#7BE03A', 1) + piezas(50, 147, [['vuel', 'l'], ['a', 'r']], 16) + piezas(158, 147, [['vuel', 'l'], ['an', 'r']], 16);
      if (k === 2) return D('M10 116C40 108 180 108 206 116V126H10Z', '#8A5A2E', '#5E3A18', 1.5) + E(38, 110, 13, 4, '#5E3A18') + E(38, 88, 6, 8, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2"') + E(30, 68, 5, 7, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2"') + D('M100 112V88M100 98C90 98 86 90 86 86C94 86 100 90 100 98ZM100 92C110 92 114 84 114 80C106 80 100 84 100 92Z', '#7BE03A', '#2C6A10', 2) + gotas(100, 48, [[-10, 0], [2, 8], [14, 0]]) + D('M176 112V44', 0, '#4E9A22', 6) + D('M176 94C156 90 150 74 148 64C164 68 174 78 176 94ZM176 82C196 78 204 62 206 50C190 54 178 66 176 82Z', '#7BE03A', '#2C6A10', 1.4) + E(188, 92, 8, 17, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.5"') + E(165, 60, 8, 17, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.5"') + flecha('M54 74H76', '#FFB54A') + punta(80, 74, 0, '#FFB54A') + flecha('M122 74H138', '#FFB54A') + punta(142, 74, 0, '#FFB54A') + piezas(108, 148, [['sembré', 'd'], ['riego', 'r'], ['cosecharé', 'f']], 12.5);
      if (k === 3) return persona(108, 90, .72, 1, a) + C(36, 78, 25, '#7BE03A', ' stroke="#2C6A10" stroke-width="2"') + D('M24 78L33 88L49 67', 0, '#0E1024', 6) + G('translate(180 56) scale(1.35)', D('M0 12C-22 -2 -12 -18 0 -7C12 -18 22 -2 0 12Z', '#FF3B6B', '#8E1236', 1.5, ' class="pulso"')) + C(180, 104, 19, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + R(177, 91, 6, 16, 3, '#0E1024') + C(180, 114, 3.6, '#0E1024') + piezas(108, 149, [['afirma', 'r'], ['desea', 'f'], ['manda', 'i']], 14.5);
      if (k === 4) return plato(56, 98, [[-12, -3], [4, 1], [14, -4], [-2, -6]].map(function (p) { return C(56 + p[0], 98 + p[1], 2.4, '#C98A4A'); }).join('')) + plato(160, 98, D('M126 94C120 62 140 48 160 48C164 58 172 56 174 64C176 72 188 70 190 80C194 86 194 92 193 95C180 101 140 101 126 94Z', '#E8A95A', '#7A4A12', 2) + D('M140 70L150 62M152 80L163 72', 0, '#FFF3DC', 4)) + D('M108 40V166', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + piezas(56, 147, [['comí', 'r']], 19) + piezas(160, 147, [['comía', 'd']], 19) + D('M38 58L50 70L74 44', 0, '#7BE03A', 6);
      return perro(52, 84, 1) + gocho(168, 86, .95) + flecha('M92 84H124', '#FFB54A') + punta(130, 84, 0, '#FFB54A') + piezas(108, 149, [['fue', 'r'], ['mordido', 'l']], 19);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Persona, número, tiempo, modo, aspecto y voz del verbo');
  };
  // 1 indicativo · 2 subjuntivo · 3 imperativo
  LAM.modosverbo = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + '<clipPath id="mvP"><rect x="2" y="2" width="212" height="172" rx="16"/></clipPath>' + paneles(3, 176, [OP[1], OP[4], OP[3]], function (k) {
      if (k === 0) return '<g clip-path="url(#mvP)">' + R(2, 2, 212, 172, 0, '#8FDBFF') + D('M2 122C50 104 150 104 214 122V176H2Z', '#4E9A22') + '</g><g class="pulso">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (g) { return G('translate(108 74) rotate(' + g + ')', D('M30 0H42', 0, '#FF9A1F', 6)); }).join('') + '</g>' + C(108, 74, 25, '#FFD21A', ' stroke="#E08A00" stroke-width="2"') + nubeA(36, 58, .7) + nubeA(182, 88, .7) + piezas(108, 148, [['el sol', 'l'], ['brilla', 'r']], 19);
      if (k === 1) return persona(50, 92, .68, 1, b) + C(88, 72, 4, '#fff') + C(98, 62, 6, '#fff') + E(156, 68, 54, 33, '#fff') + G('translate(156 58) scale(1.1)', D('M-24 8C-34 8 -34 -6 -23 -6C-22 -18 -4 -20 1 -11C9 -18 23 -12 21 -3C32 -3 32 8 22 8Z', '#8B99BC', '#4E5A7A', 1.5)) + gotas(156, 73, [[-16, 0], [-3, 4], [10, 0], [22, 4]]) + piezas(108, 148, [['ojalá', 'l'], ['llueva', 'r']], 20);
      return persona(48, 88, .74, 1, a) + ondas(88, 82, 3, 13, LI, 1) + R(140, 36, 58, 94, 3, '#0B0E1C', ' stroke="#8A5A2E" stroke-width="6"') + D('M143 39L176 50V140L143 127Z', '#C98A4A', '#5E3A18', 2) + D('M149 52L169 58V84L149 80ZM149 92L169 97V125L149 118Z', '#A9713C', '#5E3A18', 1.2) + C(170, 92, 3.4, '#FFD21A') + piezas(84, 150, [['¡cierra!', 'r']], 20);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'El sol brilla, ojalá llueva y cierra la puerta');
  };
  // 1 infinitivo · 2 gerundio · 3 participio
  LAM.verboides = function (N) {
    var s = cmDefs() + '<clipPath id="vbP"><rect x="2" y="2" width="212" height="172" rx="16"/></clipPath>' + paneles(3, 176, [OP[1], OP[5], OP[2]], function (k) {
      if (k === 0) return '<g clip-path="url(#vbP)">' + R(2, 2, 212, 172, 0, '#BDEBFF') + persona(104, 82, .82, 1, { p: 'a', h: 'a', r: 'b' }) + D('M136 104C150 60 176 60 186 98', 0, '#EDB48A', 12) + D('M2 104q13 -10 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0V176H2Z', '#1CB0F6') + D('M2 122q13 -8 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0', 0, '#8FDBFF', 3) + '</g>' + piezas(108, 149, [['nad', 'l'], ['ar', 'r']], 21);
      if (k === 1) return D('M10 127H206', 0, '#7BE03A', 4) + corredor(122, 80, .88) + D('M22 60H66M14 80H58M26 100H64', 0, '#5CCBFF', 4, ' class="pulso"') + piezas(108, 150, [['corr', 'l'], ['iendo', 'r']], 20);
      return E(108, 124, 66, 7, '#000', ' fill-opacity=".35"') + D('M60 46H102L92 66L106 82L94 100L104 122H84C66 118 60 90 60 46Z', '#5CCBFF', '#0B4A72', 2.2) + D('M116 50H156C156 92 150 118 134 122H118L108 102L120 84L106 68Z', '#5CCBFF', '#0B4A72', 2.2) + D('M156 60C182 56 182 98 151 98', 0, '#5CCBFF', 8) + D('M66 58C66 78 70 94 76 104', 0, '#fff', 4, ' stroke-opacity=".7"') + D('M28 118L40 106L46 122ZM172 122L184 110L192 123Z', '#5CCBFF', '#0B4A72', 1.8) + piezas(108, 149, [['taza', 'l'], ['rota', 'r']], 21);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Nadar, corriendo y taza rota: infinitivo, gerundio y participio');
  };
  // 1 copulativo · 2 transitivo · 3 intransitivo · 4 reflexivo · 5 recíproco · 6 impersonal
  LAM.clasesverbo = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    var s = cmDefs() + '<clipPath id="cvP"><rect x="2" y="2" width="212" height="172" rx="16"/></clipPath>' + paneles(6, 176, [OP[5], OP[4], OP[1], OP[2], OP[3], OP[1]], function (k) {
      if (k === 0) return perro(56, 84, 1) + T(112, 96, '=', 42, '#FFD21A') + C(166, 82, 32, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + C(155, 74, 4.5, '#1B1426') + C(177, 74, 4.5, '#1B1426') + D('M150 88Q166 108 182 88', 0, '#1B1426', 5) + piezas(108, 149, [['perro', 'l'], ['está', 'r'], ['feliz', 'd']], 16);
      if (k === 1) return persona(52, 86, .72, 1, b) + libro(164, 88, .95, ['A', 'z']) + flecha('M94 84H112', '#FFB54A') + punta(118, 84, 0, '#FFB54A') + piezas(108, 149, [['lee', 'r'], ['un libro', 'd']], 19);
      if (k === 2) return '<g clip-path="url(#cvP)">' + R(2, 2, 212, 172, 0, '#8FDBFF') + '</g>' + nubeA(44, 56, .9) + nubeA(180, 112, .8) + ave(118, 80, 1.9, '#FFD21A', 1) + D('M30 92H62M22 108H56', 0, '#fff', 4, ' class="pulso"') + piezas(108, 149, [['el ave', 'l'], ['vuela', 'r']], 19);
      if (k === 3) return persona(108, 90, .78, 1, a) + G('translate(124 46) rotate(18)', R(-20, -5, 40, 7, 2, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2"') + D('M-16 2V10M-10 2V10M-4 2V10M2 2V10M8 2V10M14 2V10', 0, '#FFD21A', 2.6)) + flecha('M152 112C206 104 200 44 156 48', '#FFB54A') + punta(150, 50, 170, '#FFB54A') + piezas(108, 150, [['se', 'r'], ['peina', 'l']], 20);
      if (k === 4) return persona(46, 92, .7, 1, a) + persona(170, 92, .7, -1, c) + D('M78 114L108 106L138 114', 0, '#EDB48A', 10) + C(108, 107, 8, '#B97A4E') + flecha('M80 52H132', '#FFB54A') + punta(138, 52, 0, '#FFB54A') + flecha('M136 74H86', '#FF8DBB') + punta(80, 74, 180, '#FF8DBB') + piezas(108, 150, [['se', 'r'], ['saludan', 'l']], 19);
      return G('translate(108 66) scale(2)', D('M-24 8C-34 8 -34 -6 -23 -6C-22 -18 -4 -20 1 -11C9 -18 23 -12 21 -3C32 -3 32 8 22 8Z', '#C9D3EE', '#4E5A7A', 1)) + gotas(108, 92, [[-44, 0], [-24, 12], [-4, 0], [16, 12], [36, 0], [52, 12]]) + piezas(108, 150, [['llueve', 'r']], 21);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Está feliz, lee un libro, vuela, se peina, se saludan y llueve');
  };
  // 1 regular · 2 irregular · 3 defectivo
  LAM.conjugverbo = function (N) {
    function filas(l, t) { return l.map(function (p, i) { return piezas(152, 54 + i * 42, [[p[0], t ? 'rif'.charAt(i) : 'r'], [p[1], 'l']], 16); }).join(''); }
    var s = cmDefs() + paneles(3, 176, [OP[5], OP[4], OP[1]], function (k) {
      if (k === 0) return D('M10 142C16 70 34 70 40 142C46 92 62 92 68 142C72 112 82 112 86 142', 0, '#8FDBFF', 3, ' stroke-dasharray="5 6"') + D('M8 154H92', 0, '#7BE03A', 4) + casco(25, 78, 1.35) + filas([['salt', 'o'], ['salt', 'é'], ['salt', 'aré']]);
      if (k === 1) return R(8, 112, 84, 26, 6, '#1CB0F6', ' stroke="#0B4A72" stroke-width="2"') + R(8, 136, 8, 18, 2, '#8A5A2E') + R(84, 136, 8, 18, 2, '#8A5A2E') + E(28, 104, 22, 11, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + C(30, 92, 15, '#EDB48A', ' stroke="#A8653C" stroke-width="1"') + D('M15 90C14 68 46 70 45 88C38 82 24 82 15 90Z', '#33211C') + D('M23 94q4 3 8 0M35 94q3 3 7 0', 0, '#1B1426', 1.8) + D('M44 106C60 94 86 98 92 114H44Z', '#FF5FA2', '#8E1C50', 1.5) + T(56, 86, 'z', 17, '#8FDBFF') + T(68, 74, 'z', 21, '#8FDBFF') + T(84, 62, 'Z', 25, '#8FDBFF') + filas([['duerm', 'o'], ['dorm', 'í'], ['durm', 'ió']], 1);
      return cerro(58, 70, 152, 50, '#6E7FA8', '#3E4A6E', 1) + nubeA(58, 58, 1) + [[24, 74], [92, 72], [12, 100], [102, 100], [84, 88], [30, 86]].map(function (p) { return C(p[0], p[1], 3.4, '#8FDBFF', ' class="pulso"'); }).join('') + piezas(160, 70, [['nieva', 'r']], 19) + piezas(160, 122, [['yo nievo', 'o']], 14.5) + D('M153 143L167 157M167 143L153 157', 0, '#FF3B6B', 5.5);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Salto, salté, saltaré; duermo, dormí, durmió; nieva');
  };
  LAM.tiemposverbo = function () {
    var q = { f: 1, p: 'b', h: 'b', r: 'a' };
    return svg(cmDefs() + orgFondo(236, '#14506B', '#081C2C', 'tv') + D('M30 150H406', 0, '#FFB54A', 5) + punta(414, 150, 0, '#FFB54A') + [[76, .5, 'canté', 'pasado', 'd', '#5CCBFF'], [220, .72, 'canto', 'ahora', 'r', '#9BE22D'], [350, .92, 'cantaré', 'futuro', 'f', '#FF8DBB']].map(function (p) { return persona(p[0], 140 - 74 * p[1], p[1], 1, q) + C(p[0], 150, 9, p[5], ' stroke="#0E1024" stroke-width="2"') + piezas(p[0], 186, [[p[2], p[4]]], 20) + T(p[0], 224, p[3], 17, p[5]); }).join(''), 236, 'Canté en el pasado, canto ahora y cantaré en el futuro');
  };
  LAM.vozverbo = function () {
    function fila(y, l) { return l.map(function (p) { return piezas(p[0], y, [[p[1], p[2]]], 17) + (p[3] ? T(p[0], p[4], p[3], 15.5, p[5]) : ''); }).join(''); }
    return svg(orgFondo(240, '#4A2C78', '#150C26', 'vv') + flecha('M360 84C350 130 110 116 84 154', '#5CCBFF') + punta(80, 160, 115, '#5CCBFF') + flecha('M80 84C90 130 330 116 356 154', '#FF8DBB') + punta(360, 160, 65, '#FF8DBB') + fila(62, [[80, 'Ana', 'f', 'agente', 34, '#FF8DBB'], [220, 'escribió', 'r', 'activa', 34, '#9BE22D'], [360, 'la carta', 'd', 'objeto directo', 34, '#5CCBFF']]) + fila(186, [[80, 'la carta', 'd', 'sujeto paciente', 226, '#5CCBFF'], [220, 'fue escrita', 'r', 'pasiva', 226, '#9BE22D'], [360, 'por Ana', 'f', 'agente', 226, '#FF8DBB']]), 240, 'Ana escribió la carta; la carta fue escrita por Ana');
  };
  LAM.partesperif = function () {
    return svg(orgFondo(190, '#23551F', '#0A180A', 'pf') + [[90, 'tengo', 'i', 'auxiliar', 'se conjuga', '#FFB54A'], [208, 'que', 'o', 'enlace', 'une', '#C9D3EE'], [336, 'estudiar', 'r', 'principal', 'da el significado', '#9BE22D']].map(function (p) { return piezas(p[0], 60, [[p[1], p[2]]], 25) + D('M' + p[0] + ' 88V104', 0, p[5], 3) + T(p[0], 128, p[3], 19, p[5]) + T(p[0], 154, p[4], 16, '#8FDBFF'); }).join(''), 190, 'Tengo que estudiar: auxiliar tengo, enlace que y principal estudiar');
  };
  // Seis tiempos en una línea vertical: cada uno con la escena de su ejemplo
  LAM.lineaverbo = function () {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var esc6 = [
      R(-34, -28, 68, 56, 0, '#C98A4A') + R(-20, -18, 40, 46, 2, '#5E3A18') + R(-15, -13, 30, 41, 1, '#A9713C') + D('M-34 -28H34V-18Q25 -10 17 -18Q8 -10 0 -18Q-8 -10 -17 -18Q-25 -10 -34 -18Z', '#E33B3B', '#7A1420', 1.2) + R(-26, -4, 52, 17, 3, '#FFF3DC', ' stroke="#5E3A18" stroke-width="1.5"') + T(0, 8.5, 'cerrado', 11.5, '#B3121F'),
      R(-60, -30, 120, 60, 0, '#8FDBFF') + C(40, -16, 8, '#FFD21A') + D('M-60 2q8 -5 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0V30H-60Z', '#1CB0F6') + D('M-60 14C-20 8 20 8 60 14V30H-60Z', '#FFE0A0') + persona(-16, 4, .36, 1, a) + casco(24, 14, .75),
      R(-60, -30, 120, 60, 0, '#6B2348') + persona(-12, 4, .42, 1, b) + D('M10 16L18 4', 0, '#C9D3EE', 4) + C(20, 0, 6, '#8B99BC', ' stroke="#0E1024" stroke-width="1.2"') + D('M38 4V-16L50 -19V0', 0, '#FFD21A', 2.6) + E(35, 5, 4.2, 3.2, '#FFD21A') + E(47, 1, 4.2, 3.2, '#FFD21A'),
      R(-60, -30, 120, 60, 0, '#23551F') + [['#FF5FA2', 12, -4], ['#FFD21A', -2, 3], ['#1CB0F6', -16, -2]].map(function (l) { return R(-32 + l[2], l[1], 64, 13, 3, l[0], ' stroke="#0E1024" stroke-width="1.5"') + R(-26 + l[2], l[1] + 3.5, 58, 6, 1, '#FFF3DC'); }).join(''),
      R(-60, -30, 120, 60, 0, '#4A2C78') + C(-8, 0, 23, '#FFF3DC', ' stroke="#FFB54A" stroke-width="3.5"') + D('M-8 -17V-13M-8 17V13M-25 0H-21M9 0H5', 0, '#0E1024', 2) + D('M-8 0V-13M-8 0V9', 0, '#0E1024', 3) + D('M26 2L34 11L48 -10', 0, '#7BE03A', 6),
      R(-60, -30, 120, 60, 0, '#14506B') + E(0, 0, 52, 26, '#fff') + '<clipPath id="lvC"><ellipse cx="0" cy="0" rx="48" ry="22.5"/></clipPath><g clip-path="url(#lvC)">' + R(-60, -30, 120, 60, 0, '#BDEBFF') + D('M-50 26L-16 -4L-4 6L14 -19L46 26Z', '#4E9A22', '#2C6A10', 1.2) + D('M-50 14H50V30H-50Z', '#7BE03A') + D('M-30 24V14H-18V8H-6V24ZM8 24V12H26V24Z', '#C9B79A', '#6E5A3A', 1.2) + '</g>'
    ], q = [['habían cerrado', 'antes de otro pasado', '#5CCBFF'], ['jugaba', 'duraba o se repetía', '#5CCBFF'], ['canté', 'ya acabó', '#5CCBFF'], ['he leído', 'llega hasta hoy', '#5CCBFF'], ['habré terminado', 'antes de otro futuro', '#FF8DBB'], ['viajaría', 'solo si se cumple algo', '#FFB54A']];
    var s = cmDefs() + '<clipPath id="lvP"><rect x="-60" y="-30" width="120" height="60" rx="12"/></clipPath><defs><linearGradient id="lvF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14506B"/><stop offset="1" stop-color="#1D0A2A"/></linearGradient></defs>' + R(2, 2, 366, 516, 16, 'url(#lvF)') + D('M150 24V440', 0, '#FFB54A', 4) + D('M150 440V494', 0, '#FFB54A', 4, ' stroke-dasharray="4 8"') + punta(150, 502, 90, '#FFB54A');
    s += q.map(function (p, i) {
      var y = 44 + i * 74 + (i > 3 ? 50 : 0);
      return G('translate(74 ' + y + ')', '<g clip-path="url(#lvP)">' + esc6[i] + '</g>') + C(150, y, 8, p[2], ' stroke="#0E1024" stroke-width="2"') + piezas(262, y - 9, [[p[0], i === 5 ? 'i' : i > 3 ? 'f' : 'd']], 16.5) + T(262, y + 25, p[1], 14.5, p[2]);
    }).join('');
    s += R(12, 304, 346, 30, 9, '#9BE22D', ' stroke="#0E1024" stroke-width="2"') + T(185, 325, 'AHORA', 17, '#0E1024');
    return '<svg class="alta" viewBox="0 0 370 520" role="img" aria-label="Línea de tiempo: había cerrado, jugaba, canté, he leído, ahora, habré terminado y viajaría"><defs>' + COMUN + '</defs>' + s + '</svg>';
  };
  // ---- Sintaxis de la oración ----
  function busito(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 30, 50, 5, '#000', ' fill-opacity=".35"') + R(-48, -26, 96, 48, 9, '#FFD21A', ' stroke="#7A4A00" stroke-width="2"') + [-40, -18, 4].map(function (v) { return R(v, -18, 18, 16, 3, '#BDEBFF', ' stroke="#0B4A72" stroke-width="1.5"'); }).join('') + R(27, -18, 15, 34, 3, '#BDEBFF', ' stroke="#0B4A72" stroke-width="1.5"') + D('M-48 6H26', 0, '#E33B3B', 5) + [-26, 24].map(function (v) { return C(v, 22, 9, '#1B1426') + C(v, 22, 4, '#C9D3EE'); }).join('')); }
  function birrete(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-20 2V16C-10 24 10 24 20 16V2Z', '#2B2440', '#0E1024', 1.5) + D('M0 -14L38 0L0 14L-38 0Z', '#4A3F70', '#0E1024', 1.8) + D('M0 0L28 6V24', 0, '#FFD21A', 3) + C(28, 26, 4, '#FFD21A')); }
  function tazon(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 32, 40, 5, '#000', ' fill-opacity=".35"') + D('M-38 0C-36 24 -20 32 0 32C20 32 36 24 38 0Z', '#E33B3B', '#7A1420', 1.8) + E(0, 0, 38, 10, '#FFB54A', ' stroke="#7A1420" stroke-width="1.8"') + C(-12, -1, 4, '#7BE03A') + C(8, 2, 4, '#FF7A3D') + C(18, -2, 3, '#7BE03A') + [-14, 2, 18].map(function (v) { return D('M' + v + ' -14c-6 -7 6 -11 0 -19', 0, '#C9D3EE', 3, ' class="pulso"'); }).join('')); }
  function pensar(x, y, rx, ry, px, py, d) { return C(px, py, 4, '#fff') + C(px + (x - rx - px) * .55, py - 9, 6, '#fff') + E(x, y, rx, ry, '#fff') + d; }
  // 1 enunciativa · 2 interrogativa · 3 exclamativa · 4 exhortativa · 5 desiderativa · 6 dubitativa
  LAM.actitudhab = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    var s = cmDefs() + paneles(6, 176, [OP[1], OP[4], OP[5], OP[2], OP[0], OP[3]], function (k) {
      if (k === 0) return D('M8 116H208', 0, '#8B99BC', 4) + busito(112, 82, 1.15) + D('M20 70H44M14 86H42', 0, '#5CCBFF', 4, ' class="pulso"') + piezas(108, 149, [['el bus', 'l'], ['llegó', 'r']], 19);
      if (k === 1) return persona(56, 88, .74, 1, b) + D('M150 122C126 92 118 80 118 66C118 28 182 28 182 66C182 80 174 92 150 122Z', '#FF5FA2', '#8E1C50', 2) + C(150, 66, 20, '#fff') + T(150, 77, '?', 30, '#8E1C50') + piezas(108, 149, [['¿dónde', 'r'], ['vives?', 'l']], 18);
      if (k === 2) return D('M96 126V40H200V126', 0, '#fff', 5) + D('M112 42V126M130 42V126M148 42V126M166 42V126M184 42V126M98 58H198M98 76H198M98 94H198M98 112H198', 0, '#C9D3EE', 1.4) + casco(158, 78, 1.35) + D('M24 118C50 90 90 78 130 78', 0, '#FFD21A', 4, ' stroke-dasharray="7 7" class="pulso"') + T(46, 86, '¡!', 40, '#FFD21A') + piezas(108, 149, [['¡qué lindo', 'l'], ['gol!', 'r']], 17);
      if (k === 3) return persona(60, 88, .74, 1, c) + globo(116, 42, 84, 42, 90, 84, '#fff', []) + T(158, 71, 'shhh', 24, '#8E1C50') + piezas(108, 149, [['guarden', 'r'], ['silencio', 'l']], 17);
      if (k === 4) return persona(50, 92, .7, 1, a) + pensar(152, 72, 54, 34, 88, 74, birrete(152, 66, .85)) + piezas(108, 149, [['ojalá', 'r'], ['ingrese', 'l']], 19);
      return persona(48, 90, .72, 1, b) + D('M130 122C130 96 142 90 154 88C166 90 178 96 178 122Z', 'none', '#C9D3EE', 3, ' stroke-dasharray="6 6"') + C(154, 68, 18, 'none', ' stroke="#C9D3EE" stroke-width="3" stroke-dasharray="6 6"') + T(154, 80, '?', 32, '#FFD21A') + T(106, 66, '?', 26, '#FFB54A') + T(196, 76, '?', 26, '#FFB54A') + piezas(108, 149, [['tal vez', 'r'], ['venga', 'l']], 19);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'El bus llegó, dónde vives, qué lindo gol, guarden silencio, ojalá ingrese y tal vez venga');
  };
  // 1 núcleo · 2 modificador directo · 3 modificador indirecto · 4 aposición
  LAM.partessujeto = function (N) {
    var b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[1], OP[2], OP[4]], function (k) {
      if (k === 0) return C(108, 84, 46, 'none', ' stroke="#FFD21A" stroke-width="3" stroke-dasharray="8 7" class="pulso"') + gato(108, 84, .92, '#F2A24A', '#8A4A12') + piezas(108, 151, [['el', 'o'], ['gato', 'r'], ['gordo', 'o']], 16);
      if (k === 1) return G('translate(108 84) scale(1.35 1)', gato(0, 0, .95, '#F2A24A', '#8A4A12')) + piezas(108, 151, [['el', 'r'], ['gato', 'o'], ['gordo', 'r']], 16);
      if (k === 2) return persona(58, 86, .74, 1, b) + gato(150, 86, .88, '#F2A24A', '#8A4A12') + D('M88 116C104 130 122 128 134 116', 0, '#FFD21A', 4, ' stroke-dasharray="6 6"') + piezas(108, 151, [['gato', 'o'], ['de Rosa', 'r']], 18);
      return gato(80, 86, .92, '#F2A24A', '#8A4A12') + D('M112 92L132 76', 0, '#8A5A2E', 3) + R(130, 58, 70, 34, 6, '#FFF3DC', ' stroke="#8A5A2E" stroke-width="2.5"') + T(165, 81, 'Mishi', 19, '#8E1C50') + piezas(108, 151, [['Mishi,', 'o'], ['el gato', 'r']], 18);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Gato es el núcleo; el y gordo, modificadores directos; de Rosa, modificador indirecto; el gato, aposición de Mishi');
  };
  // 1 objeto directo · 2 objeto indirecto · 3 circunstancial · 4 agente · 5 de régimen · 6 predicativo
  LAM.complverbo = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    var s = cmDefs() + paneles(6, 176, [OP[5], OP[2], OP[1], OP[3], OP[4], OP[0]], function (k) {
      if (k === 0) return persona(54, 86, .74, 1, a) + flecha('M92 84H112', '#FFB54A') + punta(118, 84, 0, '#FFB54A') + D('M136 96C130 62 160 44 182 58C202 72 192 118 162 120C146 120 138 110 136 96Z', '#FFB02E', '#A8500A', 2) + D('M176 54C178 44 184 42 190 42', 0, '#6E3F22', 4) + D('M182 50C192 38 204 42 208 48C200 58 190 56 182 50Z', '#4E9A22', '#2C6A10', 1.2) + E(158, 78, 7, 12, '#FFE08A', ' fill-opacity=".8"') + piezas(108, 150, [['comí', 'l'], ['un mango', 'r']], 17.5);
      if (k === 1) return persona(44, 86, .7, 1, a) + persona(172, 86, .7, -1, b) + florT(98, 62, .8) + flecha('M88 116H128', '#FFD21A') + punta(134, 116, 0, '#FFD21A') + piezas(108, 151, [['di', 'l'], ['flores', 'o'], ['a mamá', 'r']], 15.5);
      if (k === 2) return D('M8 128H208', 0, '#7BE03A', 5) + arbolS(42, 86, .95) + arbolS(186, 90, .8) + corredor(114, 82, .84) + piezas(108, 151, [['corro', 'l'], ['en el parque', 'r']], 15.5);
      if (k === 3) return libro(92, 88, 1.25, ['A', 'z']) + G('translate(160 74) rotate(28)', D('M0 44L-5 28C-14 2 -8 -26 8 -40C18 -20 14 8 5 28Z', '#5CCBFF', '#0B4A72', 1.6) + D('M0 40C0 10 2 -10 7 -32', 0, '#fff', 2)) + piezas(108, 151, [['escrito', 'l'], ['por Vallejo', 'r']], 15.5);
      if (k === 4) return persona(48, 92, .7, 1, c) + '<clipPath id="cvM"><ellipse cx="152" cy="72" rx="50" ry="30"/></clipPath>' + pensar(152, 72, 54, 34, 86, 76, '<g clip-path="url(#cvM)">' + R(96, 38, 112, 70, 0, '#BDEBFF') + C(178, 58, 9, '#FFD21A') + D('M96 74q9 -7 18 0t18 0t18 0t18 0t18 0t18 0V110H96Z', '#1CB0F6') + D('M126 72L142 72L138 80H130ZM134 71V50L146 68Z', '#FF5FA2', '#8E1C50', 1.2) + '</g>') + piezas(108, 151, [['sueño', 'l'], ['con el mar', 'r']], 16);
      return persona(82, 86, .78, 1, a) + G('translate(158 98)', D('M-10 -22V-32H10V-22', 0, '#5E3A18', 4) + R(-26, -22, 52, 42, 6, '#C98A4A', ' stroke="#5E3A18" stroke-width="2"') + D('M-14 -22V20M14 -22V20', 0, '#5E3A18', 3)) + D('M32 56L22 46M30 74H16M134 56L144 46', 0, '#FFD21A', 4, ' class="pulso"') + piezas(108, 151, [['volvió', 'l'], ['feliz', 'r']], 19);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Comí un mango, di flores a mamá, corro en el parque, escrito por Vallejo, sueño con el mar y volvió feliz');
  };
  // 1 copulativa · 2 disyuntiva · 3 adversativa · 4 explicativa · 5 consecutiva
  LAM.coordinadas = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    var s = cmDefs() + paneles(5, 176, [OP[5], OP[4], OP[1], OP[3], OP[2]], function (k) {
      if (k === 0) return persona(48, 84, .66, 1, b) + libro(50, 118, .62, ['', '']) + T(108, 92, '+', 40, '#FFD21A') + persona(168, 84, .66, -1, a) + R(146, 102, 44, 30, 3, '#fff', ' stroke="#5E3A18" stroke-width="2"') + florM(162, 116, 8) + D('M176 124L190 104', 0, '#FFB54A', 5) + piezas(108, 153, [['lee', 'l'], ['y', 'r'], ['dibuja', 'l']], 16);
      if (k === 1) return busito(54, 84, .86) + T(114, 92, 'o', 34, '#FFD21A') + corredor(168, 82, .84) + piezas(108, 151, [['bus', 'l'], ['o', 'r'], ['caminas', 'l']], 17);
      if (k === 2) return nubeA(52, 52, 1.1) + nubeA(170, 50, 1) + gotas(108, 54, [[-82, 14], [-62, 26], [-44, 12], [-70, 50], [50, 14], [70, 26], [88, 12], [80, 50]]) + persona(108, 104, .56, 1, a) + D('M138 122V66', 0, '#8A5A2E', 4) + D('M80 70C84 32 160 32 166 70Q152 60 138 70Q123 60 109 70Q94 60 80 70Z', '#E33B3B', '#7A1420', 2) + piezas(108, 153, [['llueve', 'l'], ['pero', 'r'], ['salgo', 'l']], 15.5);
      if (k === 3) return persona(108, 96, .68, 1, c) + globo(12, 40, 62, 36, 84, 86, '#FFD21A', []) + T(43, 64, 'hola', 19, '#0E1024') + globo(142, 40, 62, 36, 132, 86, '#5CCBFF', []) + T(173, 64, 'hello', 19, '#0E1024') + piezas(108, 153, [['es decir', 'r'], ['dos lenguas', 'l']], 14.5);
      return libro(50, 88, .95, ['A', 'z']) + flecha('M94 84H118', '#FFB54A') + punta(124, 84, 0, '#FFB54A') + birrete(170, 80, .95) + piezas(108, 151, [['estudió', 'l'], ['así que', 'r'], ['ingresó', 'l']], 13);
    });
    return svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Lee y dibuja; bus o caminas; llueve, pero salgo; es decir, dos lenguas; estudió, así que ingresó');
  };
  // 1 sustantiva · 2 adjetiva · 3 adverbial
  LAM.subordinadas = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(3, 176, [OP[4], OP[5], OP[3]], function (k) {
      if (k === 0) return persona(50, 88, .72, 1, b) + globo(104, 44, 92, 50, 82, 88, '#fff', []) + T(150, 78, 'eso', 30, '#4A2C78') + piezas(108, 150, [['sé', 'l'], ['que vendrás', 'r']], 16.5);
      if (k === 1) return perro(78, 84, 1.02) + ondas(122, 80, 4, 17, LI, 1) + piezas(108, 151, [['perro', 'l'], ['que ladra', 'r']], 17);
      return tazon(62, 88, .95) + R(142, 38, 52, 88, 3, '#0B0E1C', ' stroke="#8A5A2E" stroke-width="5"') + persona(168, 88, .5, -1, a) + piezas(108, 151, [['comemos', 'l'], ['cuando llegas', 'r']], 13);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Sé que vendrás, el perro que ladra y comemos cuando llegas');
  };
  LAM.oracionpartes = function () {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    return svg(cmDefs() + orgFondo(230, '#14506B', '#081C2C', 'op') + D('M20 132H420', 0, '#7BE03A', 5) + persona(70, 84, .62, 1, a) + persona(128, 84, .62, -1, b) + casco(270, 112, 1.25) + arbolS(360, 86, 1.1) + D('M176 100C200 78 230 80 250 100', 0, '#FFD21A', 3, ' stroke-dasharray="6 6"') + piezas(100, 164, [['los niños', 'd']], 19) + piezas(300, 164, [['juegan en el parque', 'r']], 17) + T(100, 212, 'sujeto', 20, '#5CCBFF') + T(300, 212, 'predicado', 20, '#9BE22D'), 230, 'Los niños, sujeto; juegan en el parque, predicado');
  };
  LAM.arbolsint = function () {
    return svg(orgFondo(262, '#4A2C78', '#150C26', 'as') + D('M220 56L116 92M220 56L324 92M116 122L68 158M116 122L156 158M324 122L276 158M324 122L372 158', 0, '#8B99BC', 3) + piezas(220, 38, [['oración', 'i']], 19) + piezas(116, 106, [['s. nominal', 'd']], 16.5) + piezas(324, 106, [['s. verbal', 'r']], 16.5) + piezas(56, 176, [['mi', 'l']], 19) + piezas(154, 176, [['gato', 'd']], 19) + piezas(262, 176, [['come', 'r']], 19) + piezas(376, 176, [['pescado', 'l']], 19) + D('M154 200V214M262 200V214', 0, '#FFB54A', 3) + T(154, 234, 'núcleo', 18, '#FFB54A') + T(262, 234, 'núcleo', 18, '#FFB54A'), 262, 'Mi gato come pescado: sintagma nominal con núcleo gato y sintagma verbal con núcleo come');
  };
  LAM.concuerdasv = function () {
    return svg(orgFondo(210, '#23551F', '#0A180A', 'cs') + D('M220 24V186', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + ave(110, 62, 1.7, '#FFD21A', 1) + ave(290, 48, 1.05, '#5CCBFF', 1) + ave(370, 60, 1.05, '#FF8DBB', 1) + ave(312, 90, 1.05, '#FFB54A', 1) + piezas(110, 134, [['el ave', 'd'], ['vuela', 'r']], 18) + piezas(330, 134, [['las aves', 'd'], ['vuelan', 'r']], 16.5) + T(110, 186, 'singular', 18, '#5CCBFF') + T(330, 186, 'plural', 18, '#FF8DBB'), 210, 'El ave vuela; las aves vuelan: el verbo concuerda con el sujeto');
  };
  LAM.dospredicados = function () {
    return svg(cmDefs() + orgFondo(236, '#6B2348', '#1D0A16', 'dp') + D('M220 24V212', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + tazon(110, 72, 1.2) + persona(300, 82, .8, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + tazon(374, 98, .75) + piezas(110, 158, [['la sopa', 'o'], ['está', 'i'], ['caliente', 'r']], 14) + piezas(330, 158, [['Ana', 'o'], ['toma', 'r'], ['sopa', 'd']], 16) + T(110, 208, 'nominal: cómo es', 17, '#FFB54A') + T(330, 208, 'verbal: qué hace', 17, '#9BE22D'), 236, 'La sopa está caliente, predicado nominal; Ana toma sopa, predicado verbal');
  };
  LAM.puntofinal = function () {
    return svg(orgFondo(190, '#6B4212', '#1E1206', 'pu') + piezas(200, 66, [['mañana', 'o'], ['viajaremos', 'r']], 24) + C(378, 80, 10, '#FF3B6B', ' stroke="#0E1024" stroke-width="2" class="pulso"') + D('M250 96V122', 0, '#9BE22D', 3) + D('M378 98V122', 0, '#FF8DBB', 3) + T(228, 146, 'verbo conjugado', 18, '#9BE22D') + T(378, 146, 'punto', 18, '#FF8DBB'), 190, 'Mañana viajaremos: verbo conjugado y punto final');
  };
  LAM.vocativo = function () {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' }, c = { m: 1, p: 'b', h: 'c', r: 'c' };
    return svg(cmDefs() + orgFondo(250, '#14506B', '#081C2C', 'vo') + persona(62, 92, .9, 1, c) + ondas(108, 88, 4, 17, LI, 1) + persona(214, 92, .9, -1, a) + R(312, 24, 96, 138, 4, '#0B0E1C', ' stroke="#8A5A2E" stroke-width="7"') + persona(360, 100, .8, -1, b) + piezas(214, 188, [['Luis,', 'f']], 20) + piezas(346, 188, [['tu mamá', 'd'], ['llegó', 'r']], 16) + T(214, 236, 'vocativo', 18, '#FF8DBB') + T(300, 236, 'sujeto', 18, '#5CCBFF') + T(390, 236, 'verbo', 18, '#9BE22D'), 250, 'Luis, tu mamá llegó: Luis es vocativo y tu mamá es el sujeto');
  };
  LAM.atriblo = function () {
    return svg(cmDefs() + orgFondo(226, '#23551F', '#0A180A', 'al') + persona(72, 92, 1, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + D('M46 122C48 150 58 160 72 160C86 160 96 150 98 122', 0, '#C9D3EE', 4.5) + C(72, 162, 9, '#C9D3EE', ' stroke="#0E1024" stroke-width="2"') + piezas(282, 60, [['Ana', 'l'], ['es', 'o'], ['doctora', 'r']], 20) + flecha('M330 86C330 106 300 108 288 122', '#FFB54A') + punta(284, 128, 125, '#FFB54A') + piezas(282, 158, [['Ana', 'l'], ['lo', 'r'], ['es', 'o']], 22), 226, 'Ana es doctora; Ana lo es');
  };
  LAM.cambiaye = function () {
    return svg(orgFondo(220, '#6B2348', '#1D0A16', 'ye') + piezas(220, 48, [['padre', 'l'], ['e', 'r'], ['hijo', 'l']], 24) + T(220, 94, 'y cambia a e', 18, '#9BE22D') + D('M30 110H410', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + piezas(220, 150, [['siete', 'l'], ['u', 'd'], ['ocho', 'l']], 24) + T(220, 198, 'o cambia a u', 18, '#5CCBFF'), 220, 'Padre e hijo; siete u ocho');
  };
  LAM.pruebasub = function () {
    return svg(orgFondo(220, '#4A2C78', '#150C26', 'ps') + [['eso', 'r', 'sustantiva', '#9BE22D'], ['el cual', 'd', 'adjetiva', '#5CCBFF'], ['¿cuándo?', 'f', 'adverbial', '#FF8DBB']].map(function (p, i) { var y = 44 + i * 66; return piezas(110, y, [[p[0], p[1]]], 21) + flecha('M186 ' + y + 'H236', '#FFB54A') + punta(244, y, 0, '#FFB54A') + T(334, y + 8, p[2], 23, p[3]); }).join(''), 220, 'Si se cambia por eso, sustantiva; por el cual, adjetiva; si responde a cuándo, adverbial');
  };
  // ---- Etimología (Razonamiento Verbal) ----
  function rana(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 25, 38, 5, '#000', ' fill-opacity=".3"') + D('M-22 24C-44 26 -44 2 -26 4M22 24C44 26 44 2 26 4', '#4E9A22', '#235A0C', 2) + E(0, 8, 28, 19, '#7BD13A', ' stroke="#235A0C" stroke-width="2"') + E(0, 14, 17, 11, '#E6F8B8') + E(0, -10, 25, 15, '#7BD13A', ' stroke="#235A0C" stroke-width="2"') + [-14, 14].map(function (v) { return C(v, -23, 9, '#7BD13A', ' stroke="#235A0C" stroke-width="2"') + C(v, -24, 5.6, '#fff') + C(v + 1, -24, 3, '#1B1426'); }).join('') + D('M-14 -7Q0 4 14 -7', 0, '#235A0C', 2.4) + D('M-18 24l-6 5M-18 24l0 6M-18 24l6 5M18 24l-6 5M18 24l0 6M18 24l6 5', 0, '#4E9A22', 4)); }
  function termo(x, y, k, n, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-8, -42, 16, 68, 8, '#E9F1FF', ' stroke="#8B99BC" stroke-width="2"') + C(0, 30, 14, '#E9F1FF', ' stroke="#8B99BC" stroke-width="2"') + C(0, 30, 9.5, c) + R(-3.5, 28 - n, 7, n, 3.5, c) + D('M8 -28H15M8 -14H15M8 0H15M8 14H15', 0, '#8B99BC', 2)); }
  function arana(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', [-1, 1].map(function (d) { return D('M' + 8 * d + ' -4L' + 26 * d + ' -20L' + 36 * d + ' -6M' + 10 * d + ' 2L' + 30 * d + ' -4L' + 38 * d + ' 12M' + 10 * d + ' 8L' + 28 * d + ' 12L' + 32 * d + ' 28M' + 7 * d + ' 12L' + 18 * d + ' 24L' + 18 * d + ' 38', 0, '#0E1024', 4) + D('M' + 8 * d + ' -4L' + 26 * d + ' -20L' + 36 * d + ' -6M' + 10 * d + ' 2L' + 30 * d + ' -4L' + 38 * d + ' 12M' + 10 * d + ' 8L' + 28 * d + ' 12L' + 32 * d + ' 28M' + 7 * d + ' 12L' + 18 * d + ' 24L' + 18 * d + ' 38', 0, '#7A5AB8', 2); }).join('') + E(0, -8, 14, 13, '#4A3580', ' stroke="#0E1024" stroke-width="1.8"') + E(0, 9, 11, 10, '#6A4CB0', ' stroke="#0E1024" stroke-width="1.8"') + C(-4, 9, 3.6, '#fff') + C(4, 9, 3.6, '#fff') + C(-4, 10, 1.8, '#1B1426') + C(4, 10, 1.8, '#1B1426')); }
  function cuadroP(x, y, w, h, d) { return R(x, y, w, h, 3, '#D9A441', ' stroke="#6E4A10" stroke-width="2"') + R(x + 6, y + 6, w - 12, h - 12, 1, '#EAF6FF') + d; }
  function cajaC(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 25, 30, 4, '#000', ' fill-opacity=".35"') + R(-26, -16, 52, 40, 3, '#D9A05A', ' stroke="#6E4218" stroke-width="2"') + R(-26, -16, 52, 10, 3, '#B97A3A', ' stroke="#6E4218" stroke-width="2"') + R(-5, -16, 10, 40, 0, '#F2D9A8')); }
  function abejaD(x, y, k, d) { return G('translate(' + x + ' ' + y + ') scale(' + k * d + ' ' + k + ')', E(-4, -11, 7, 10, '#E3F8FF', ' fill-opacity=".85" stroke="#6FA8D8" stroke-width="1.2"') + E(6, -11, 7, 10, '#E3F8FF', ' fill-opacity=".85" stroke="#6FA8D8" stroke-width="1.2"') + E(0, 0, 15, 10, '#FFC21A', ' stroke="#0E1024" stroke-width="1.6"') + D('M-5 -8V8M2 -9V9', 0, '#1B1730', 4) + C(10, -2, 2, '#1B1426')); }
  function mosca(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(-8, -9, 11, 6, '#E3F8FF', ' fill-opacity=".8" transform="rotate(30 -8 -9)"') + E(8, -9, 11, 6, '#E3F8FF', ' fill-opacity=".8" transform="rotate(-30 8 -9)"') + E(0, 2, 7, 11, '#3A3550', ' stroke="#0E1024" stroke-width="1.4"') + C(0, -11, 6, '#5A5278', ' stroke="#0E1024" stroke-width="1.4"') + D('M0 -17V-26M-6 4L-15 12M6 4L15 12M-6 -1L-16 0M6 -1L16 0', 0, '#C9D3EE', 1.8)); }
  function rueda(x, y, r) { return C(x, y, r, 'none', ' stroke="#0B0E1C" stroke-width="7"') + C(x, y, r, 'none', ' stroke="#8B99BC" stroke-width="3"') + D([0, 1, 2, 3].map(function (i) { var a = i * Math.PI / 4, c = r * Math.cos(a), s = r * Math.sin(a); return 'M' + (x - c).toFixed(1) + ' ' + (y - s).toFixed(1) + 'L' + (x + c).toFixed(1) + ' ' + (y + s).toFixed(1); }).join(''), 0, '#C9D3EE', 1.3) + C(x, y, 4, '#FFD21A'); }
  // 1 anfi- · 2 peri- · 3 epi- · 4 anti- · 5 hiper-/hipo- · 6 endo-/exo-
  LAM.prefgriegos = function (N) {
    var s = cmDefs() + paneles(6, 176, [OP[1], OP[5], OP[3], OP[4], OP[2], OP[0]], function (k) {
      if (k === 0) return D('M8 84C24 78 40 90 56 84S88 78 108 84V126H8Z', '#1CB0F6', '#0F6CA6', 2) + D('M18 102q10 -6 20 0t20 0M30 115q10 -6 20 0t20 0', 0, '#BDEBFF', 2.5) + D('M108 84C130 76 190 78 208 84V126H108Z', '#8A5A2E', '#5E3A18', 2) + D('M112 82C140 74 180 75 206 82', 0, '#7BE03A', 6) + rana(108, 72, 1.15) + piezas(108, 150, [['anfi', 'r'], ['bio', 'o']], 20);
      if (k === 1) return R(34, 44, 148, 80, 3, '#3E9A2E') + [0, 1, 2].map(function (i) { return R(34 + i * 50, 44, 25, 80, 0, '#4DB03A'); }).join('') + D('M108 44V124', 0, '#fff', 2) + C(108, 84, 15, 'none', ' stroke="#fff" stroke-width="2"') + D('M34 66H52V102H34M182 66H164V102H182', 0, '#fff', 2) + casco(108, 84, .55) + '<path class="fluye" d="M34 44H182V124H34Z" fill="none" stroke="#FFD21A" stroke-width="6" stroke-dasharray="12 8" stroke-linejoin="round"/>' + piezas(108, 151, [['perí', 'r'], ['metro', 'o']], 20);
      if (k === 2) return R(8, 78, 200, 24, 0, '#8A5A2E') + R(8, 100, 200, 28, 0, '#5E3A18') + D('M8 78H208', 0, '#7BE03A', 5) + [14, 24, 34].map(function (r, i) { return C(108, 112, r, 'none', ' stroke="#FF7A3D" stroke-width="2.5" stroke-opacity="' + (.9 - i * .25) + '" class="pulso"'); }).join('') + C(108, 112, 7, '#FF3B3B', ' stroke="#fff" stroke-width="2"') + D('M108 104V84', 0, '#FFD21A', 3, ' stroke-dasharray="4 5"') + D('M108 78C98 64 95 58 95 52A13 13 0 0 1 121 52C121 58 118 64 108 78Z', '#FF5FA2', '#8E1C50', 1.8) + C(108, 52, 5, '#fff') + R(36, 54, 30, 24, 1, '#E9F1FF', ' stroke="#8B99BC" stroke-width="1.5" transform="rotate(-5 50 70)"') + D('M31 57L49 40L68 53Z', '#E33B3B', '#7A1420', 1.6) + R(152, 50, 26, 28, 1, '#FFE2B0', ' stroke="#8A5400" stroke-width="1.5" transform="rotate(5 165 66)"') + D('M150 50L167 36L182 53Z', '#1CB0F6', '#0B4A72', 1.6) + piezas(108, 151, [['epi', 'r'], ['centro', 'o']], 20);
      if (k === 3) return G('translate(66 84) rotate(-35)', R(-36, -15, 72, 30, 15, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M0 -15H-21A15 15 0 0 0 -21 15H0Z', '#E33B3B', '#7A1420', 1.6) + D('M-22 -8H-6M6 -8H22', 0, '#fff', 3, ' stroke-opacity=".6"')) + [[158, 62, 20], [176, 96, -25], [136, 108, 10]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')', D('M-20 -3L-28 -9M-20 3L-28 9M20 -3L28 -9M20 3L28 9M-8 -10L-10 -18M8 -10L10 -18M-8 10L-10 18M8 10L10 18', 0, '#7BE03A', 2) + R(-20, -10, 40, 20, 10, '#7BD13A', ' stroke="#235A0C" stroke-width="2"') + C(-6, -1, 2.4, '#1B1426') + C(6, -1, 2.4, '#1B1426') + D('M-4 5Q0 2 4 5', 0, '#1B1426', 1.6)); }).join('') + C(156, 86, 42, 'none', ' stroke="#FF5A4E" stroke-width="6"') + D('M127 57L185 115', 0, '#FF5A4E', 6) + piezas(108, 151, [['anti', 'r'], ['biótico', 'o']], 19);
      if (k === 4) return D('M108 40V166', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + termo(34, 82, .95, 62, '#FF3B3B') + C(76, 82, 22, '#FF9A7A', ' stroke="#8E2436" stroke-width="2"') + D('M67 78l6 -3M85 78l-6 -3M69 92Q76 86 83 92', 0, '#5E0815', 2.6) + D('M56 60l-5 -8M76 54v-9M96 60l5 -8', 0, '#FFB54A', 3, ' class="pulso"') + termo(134, 82, .95, 14, '#1CB0F6') + C(178, 82, 22, '#9FDCFF', ' stroke="#0F6CA6" stroke-width="2"') + C(170, 79, 2.6, '#0B2A44') + C(186, 79, 2.6, '#0B2A44') + D('M168 91l4 -3 4 3 4 -3 4 3 4 -3', 0, '#0B2A44', 2.4) + D('M160 52v12M155 55l10 6M165 55l-10 6M194 46v12M189 49l10 6M199 49l-10 6', 0, '#E3F8FF', 2.2) + piezas(56, 147, [['hiper', 'r'], ['termia', 'o']], 12.5) + piezas(161, 147, [['hipo', 'd'], ['termia', 'o']], 12.5);
      return D('M108 40V166', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + D('M20 84C34 58 66 60 80 82L100 66V102L80 88C66 108 34 110 20 84Z', '#5CCBFF', '#0F6CA6', 2, ' fill-opacity=".45"') + D('M34 84H94M46 74V94M54 71V97M62 72V96M70 76V92M94 84L99 74M94 84L99 94', 0, '#fff', 3) + C(32, 82, 6, '#fff', ' stroke="#0F6CA6" stroke-width="1.5"') + C(32, 82, 2.6, '#1B1426') + D('M136 74L122 60M182 74L196 60M140 96L126 108M178 96L192 108M136 86L120 88M182 86L198 88', 0, '#E33B3B', 5) + D('M122 62C108 56 112 40 124 42L122 50L130 46C134 56 130 62 122 62ZM196 62C210 56 206 40 194 42L196 50L188 46C184 56 188 62 196 62Z', '#FF5A4E', '#7A1420', 1.8) + E(159, 86, 29, 21, '#FF5A4E', ' stroke="#7A1420" stroke-width="2.5"') + D('M140 78C146 70 172 70 178 78', 0, '#FFC3B0', 3) + C(151, 68, 5, '#fff') + C(167, 68, 5, '#fff') + C(152, 68, 2.4, '#1B1426') + C(168, 68, 2.4, '#1B1426') + D('M152 94Q159 100 166 94', 0, '#7A1420', 2.4) + piezas(56, 147, [['endo', 'r']], 17) + piezas(160, 147, [['exo', 'd']], 17);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Anfibio, perímetro, epicentro, antibiótico, hipertermia e hipotermia, endoesqueleto y exoesqueleto');
  };
  // 1 -fobia · 2 -filia · 3 -teca · 4 -itis
  LAM.sufgriegos = function (N) {
    var a = { p: 'a', h: 'a', r: 'b', m: 1 }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(4, 176, [OP[4], OP[2], OP[3], OP[1]], function (k) {
      if (k === 0) return persona(58, 88, .74, 1, a) + D('M158 34V58', 0, '#C9D3EE', 2) + arana(158, 80, 1) + D('M88 46l6 -10M98 56l10 -6M34 46l-8 -8', 0, '#FFD21A', 3.5, ' class="pulso"') + piezas(108, 151, [['aracno', 'o'], ['fobia', 'r']], 18);
      if (k === 1) return persona(58, 88, .74, 1, b) + libro(154, 96, 1.05, ['A', 'z']) + [[154, 52, 1.3], [122, 58, .7], [186, 58, .7]].map(function (p) { return G('translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')', D('M0 12C-22 -2 -12 -18 0 -7C12 -18 22 -2 0 12Z', '#FF3B6B', '#8E1236', 1.5, ' class="pulso"')); }).join('') + piezas(108, 151, [['biblio', 'o'], ['filia', 'r']], 19);
      if (k === 2) return cuadroP(18, 44, 58, 48, D('M25 84L40 62L50 74L58 66L69 84Z', '#4E9A22') + C(60, 58, 5, '#FFC21A')) + cuadroP(84, 38, 48, 62, G('translate(108 74) scale(.42)', persona(0, 0, 1, 1, b))) + cuadroP(140, 44, 58, 48, R(147, 72, 44, 13, 0, '#1CB0F6') + D('M160 72H180L176 78H164ZM170 72V54L182 68H170Z', '#E33B3B', '#7A1420', 1)) + D('M8 116H208', 0, '#C9A06A', 5) + D('M62 126V108M152 126V108M62 112C90 124 124 124 152 112', 0, '#FF5A4E', 4) + C(62, 106, 4, '#FFD21A') + C(152, 106, 4, '#FFD21A') + piezas(108, 151, [['pinaco', 'o'], ['teca', 'r']], 19);
      return D('M98 124C96 110 78 104 78 76C78 48 98 38 116 40C140 42 148 62 142 82C138 96 126 98 122 112C118 126 104 134 98 124Z', '#F2B48C', '#8E5430', 2.5) + D('M92 78C90 58 104 50 116 52C130 54 134 68 130 80C126 88 118 90 114 98M102 80C102 68 112 64 118 70C122 76 114 82 108 88', 0, '#8E5430', 3) + C(110, 82, 13, '#FF3B3B', ' fill-opacity=".75" class="pulso"') + D('M158 52L172 44M162 72H180M158 92L172 100M60 52L46 44M58 72H40M60 92L46 100', 0, '#FF5A4E', 4.5, ' class="pulso"') + piezas(108, 153, [['ot', 'o'], ['itis', 'r']], 20);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Aracnofobia, bibliofilia, pinacoteca y otitis');
  };
  // 1 sub- · 2 circun- · 3 inter- · 4 extra- · 5 retro- · 6 ex-/in-
  LAM.preflatinos = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(6, 176, [OP[1], OP[5], OP[2], OP[4], OP[3], OP[0]], function (k) {
      if (k === 0) return D('M8 56q12 -8 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V126H8Z', '#0F6CA6', '#5CCBFF', 3) + D('M106 74V44H120', 0, '#FFB000', 6) + R(90, 66, 34, 18, 5, '#FFC21A', ' stroke="#7A4A00" stroke-width="2"') + D('M46 98L30 84V112Z', '#FF7A3D', '#7A2E10', 2) + E(108, 98, 62, 21, '#FFD21A', ' stroke="#7A4A00" stroke-width="2.5"') + [80, 108, 136].map(function (x) { return C(x, 97, 9, '#BDEBFF', ' stroke="#7A4A00" stroke-width="2.5"'); }).join('') + [[186, 106, 4], [192, 90, 3], [184, 76, 5]].map(function (p) { return C(p[0], p[1], p[2], 'none', ' stroke="#BDEBFF" stroke-width="2"'); }).join('') + piezas(108, 151, [['sub', 'r'], ['marino', 'o']], 20);
      if (k === 1) return C(108, 84, 34, '#1CB0F6', ' stroke="#0B4A72" stroke-width="2.5"') + D('M86 66C94 56 106 58 104 68C102 78 92 76 94 88C90 92 82 80 86 66ZM112 92C122 84 134 88 130 98C126 108 116 110 112 104ZM114 58C122 56 130 62 132 68C126 72 116 68 114 58Z', '#7BE03A', '#2C6A10', 1.2) + '<ellipse class="fluye" cx="108" cy="86" rx="72" ry="22" fill="none" stroke="#FFD21A" stroke-width="4" stroke-dasharray="8 8" transform="rotate(-10 108 86)"/>' + G('translate(170 66)', D('M-18 4H18L12 14H-12Z', '#8A5A2E', '#3E1606', 1.8) + D('M0 4V-20', 0, '#3E1606', 2.5) + D('M2 -20C16 -16 16 -4 2 0ZM-2 -16C-12 -12 -12 -4 -2 0Z', '#fff', '#8B99BC', 1.4)) + piezas(108, 151, [['circun', 'r'], ['navegar', 'o']], 17);
      if (k === 2) return persona(44, 90, .68, 1, a) + persona(172, 90, .68, -1, b) + R(92, 78, 32, 26, 3, '#FF5FA2', ' stroke="#8E1C50" stroke-width="2"') + D('M108 78V104M92 88H124', 0, '#FFD21A', 4) + flecha('M78 58C96 42 120 42 136 56', '#FFD21A') + punta(141, 60, 42, '#FFD21A') + flecha('M138 118C120 128 96 128 82 118', '#5CCBFF') + punta(77, 114, 218, '#5CCBFF') + piezas(108, 151, [['inter', 'r'], ['cambio', 'o']], 19);
      if (k === 3) return [[24, 60], [52, 42], [186, 50], [196, 96], [30, 108], [150, 44]].map(function (p) { return C(p[0], p[1], 1.8, '#fff', ' class="pulso"'); }).join('') + D('M76 96L56 130H160L140 96Z', '#FFF2A8', 0, 0, ' fill-opacity=".3"') + D('M82 78C82 40 134 40 134 78Z', '#BDEBFF', '#0F6CA6', 2, ' fill-opacity=".7"') + D('M95 78C95 90 121 90 121 78C130 56 122 48 108 48C94 48 86 56 95 78Z', '#7BE03A', '#2C6A10', 1.8) + E(100, 65, 5, 8, '#0E1024', ' transform="rotate(-18 100 65)"') + E(116, 65, 5, 8, '#0E1024', ' transform="rotate(18 116 65)"') + D('M103 78Q108 81 113 78', 0, '#235A0C', 2) + E(108, 86, 62, 15, '#8B99BC', ' stroke="#2A3050" stroke-width="2.5"') + E(108, 81, 44, 7, '#C9D3EE') + [66, 88, 108, 128, 150].map(function (x, i) { return C(x, 90, 4, i % 2 ? '#FFD21A' : '#FF5FA2', ' class="pulso"'); }).join('') + piezas(108, 151, [['extra', 'r'], ['terrestre', 'o']], 17);
      if (k === 4) return D('M8 40H208V54H8Z', '#2A3050') + R(103, 50, 10, 18, 3, '#4A5278') + R(26, 62, 164, 58, 22, '#0B0E1C', ' stroke="#8B99BC" stroke-width="3"') + '<clipPath id="etR"><rect x="34" y="69" width="148" height="44" rx="16"/></clipPath><g clip-path="url(#etR)">' + R(34, 69, 148, 20, 0, '#9FDCFF') + R(34, 88, 148, 26, 0, '#4A5278') + D('M108 88L60 116M108 88L156 116', 0, '#FFD21A', 2.5) + busito(110, 92, .62) + arbolS(52, 82, .5) + arbolS(166, 82, .5) + '</g>' + D('M48 78L66 74', 0, '#fff', 3, ' stroke-opacity=".7"') + piezas(108, 151, [['retro', 'r'], ['visor', 'o']], 20);
      return D('M108 40V166', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + D('M14 122V66L30 54L46 66V122ZM122 122V66L138 54L154 66V122Z', '#8B99BC', '#2A3050', 2) + D('M22 122V88H38V122ZM130 122V88H146V122Z', '#1B1730') + cajaC(82, 104, .62) + cajaC(186, 104, .62) + flecha('M50 74H84', '#C6E000') + punta(92, 74, 0, '#C6E000') + flecha('M196 74H166', '#5CCBFF') + punta(158, 74, 180, '#5CCBFF') + piezas(56, 147, [['ex', 'r'], ['portar', 'o']], 14) + piezas(161, 147, [['im', 'd'], ['portar', 'o']], 14);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Submarino, circunnavegar, intercambio, extraterrestre, retrovisor, exportar e importar');
  };
  // 1 -voro · 2 -cida · 3 -cultura · 4 -fero
  LAM.elemlatinos = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[2], OP[3], OP[4]], function (k) {
      if (k === 0) return D('M8 122H208', 0, '#7BE03A', 6) + E(96, 92, 52, 32, '#C98A4A', ' stroke="#5E3A18" stroke-width="2.5"') + D('M70 66C90 58 112 62 122 72C112 92 84 90 70 66Z', '#FFF3DC') + E(138, 84, 26, 23, '#C98A4A', ' stroke="#5E3A18" stroke-width="2.5"') + E(124, 63, 9, 11, '#8A5A2E', ' stroke="#5E3A18" stroke-width="2"') + E(156, 92, 11, 9, '#FFF3DC') + C(145, 79, 4.4, '#1B1426') + C(146.5, 77.5, 1.4, '#fff') + E(164, 88, 3.4, 2.6, '#5E3A18') + E(70, 122, 11, 5, '#8A5A2E') + E(118, 122, 11, 5, '#8A5A2E') + D('M160 98C172 92 184 98 196 88M162 100C176 102 186 110 200 106M160 99C172 98 188 98 202 97', 0, '#7BE03A', 4) + piezas(108, 151, [['herbí', 'o'], ['voro', 'r']], 20);
      if (k === 1) return R(34, 66, 40, 58, 7, '#E33B3B', ' stroke="#7A1420" stroke-width="2"') + R(42, 52, 24, 15, 3, '#C9D3EE', ' stroke="#5A6488" stroke-width="2"') + R(60, 54, 12, 7, 2, '#0E1024') + R(34, 82, 40, 24, 0, '#fff') + G('translate(54 95) scale(.62)', mosca(0, 0, 1)) + D('M80 58L112 44M82 62L116 62M80 66L112 80', 0, '#E3F8FF', 4, ' class="pulso" stroke-dasharray="2 9"') + mosca(150, 70, 1.25) + G('rotate(150 176 108)', mosca(176, 108, 1)) + D('M136 94l8 8M144 94l-8 8', 0, '#FFD21A', 3) + piezas(108, 151, [['insecti', 'o'], ['cida', 'r']], 19);
      if (k === 2) return D('M34 122C24 122 24 108 34 108C22 106 24 92 36 92C26 88 30 76 42 76C36 68 46 58 58 58C70 58 82 68 76 76C88 76 92 88 82 92C94 92 96 106 84 108C94 108 94 122 84 122Z', '#FFB02E', '#8A4A00', 2.5) + D('M36 92H82M34 108H84M42 76H76', 0, '#8A4A00', 2) + E(59, 100, 9, 8, '#3E1606') + abejaD(120, 60, 1, 1) + abejaD(166, 82, 1.35, -1) + abejaD(112, 104, .9, -1) + D('M104 72C98 82 90 86 80 88', 0, '#FFD21A', 2.5, ' stroke-dasharray="4 6"') + florT(196, 88, .65) + piezas(108, 151, [['api', 'o'], ['cultura', 'r']], 19);
      return D('M8 122H208', 0, '#C9A06A', 5) + D('M46 120L74 44L102 120M54 98H94M61 78H87M54 98L87 78M94 98L61 78M46 120L94 98M102 120L54 98', 0, '#8B99BC', 4) + R(66, 38, 16, 8, 2, '#FFD21A') + D('M74 44C70 32 62 36 58 30M74 40C78 30 86 34 92 28', 0, '#0E1024', 6) + D('M158 48C142 72 134 84 134 96C134 126 182 126 182 96C182 84 174 72 158 48Z', '#1B1730', '#8B99BC', 2.5) + D('M144 94C144 84 150 76 154 70', 0, '#fff', 4, ' stroke-opacity=".6"') + piezas(108, 151, [['petrolí', 'o'], ['fero', 'r']], 19);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Herbívoro, insecticida, apicultura y petrolífero');
  };
  // 1 cefalo · 2 oftalmo · 3 rino · 4 cardio · 5 hepato · 6 gastro · 7 nefro · 8 podo (en rejilla: un órgano por caja)
  LAM.cuerpogriego = function (N, _h, k) {
    k = k || 0;
    var c = OP8[[4, 1, 2, 0, 3, 5, 4, 1][k]], s = '<defs><radialGradient id="cgF' + k + '" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient>' + rad('cgH', '#E98A6C', '#A93B28', '#4F120B') + rad('cgE', '#FFC3C0', '#E26E75', '#8A2737') + rad('cgC', '#FF8E8E', '#D8263C', '#6A0A17') + rad('cgN', '#F2A08A', '#B0463A', '#5E1A14') + rad('cgS', '#FFE3C8', '#EDB48A', '#A8653C') + rad('cgI', '#BDEBFF', '#1CB0F6', '#07466E') + '</defs>' + R(-60, 0, 260, 110, 0, 'url(#cgF' + k + ')');
    if (k === 0) s += D('M50 110V94C42 94 36 92 36 84V74L28 72C27 70 34 60 35 54C36 26 54 10 78 10C104 10 118 28 116 50C115 66 106 74 104 84V110Z', 'url(#cgS)', '#6E3F22', 2) + D('M46 50C42 30 58 18 72 20C84 14 104 22 106 38C112 50 102 60 90 58C82 64 70 62 66 56C56 60 48 58 46 50Z', '#FF9CB4', '#8E2F57', 2) + D('M54 46C56 36 66 40 64 30M74 24C70 34 82 36 78 46M90 26C86 36 98 38 94 48M68 54C72 46 80 52 84 46', 0, '#8E2F57', 2) + C(44, 66, 2.6, '#1B1426') + D('M37 84Q43 84 47 81', 0, '#8E2436', 2);
    if (k === 1) s += D('M12 58C36 18 104 18 128 58C104 92 36 92 12 58Z', '#fff', '#6E3F22', 3) + C(70, 55, 25, 'url(#cgI)', ' stroke="#07304E" stroke-width="2"') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6; return D('M' + (70 + 13 * Math.cos(a)).toFixed(1) + ' ' + (55 + 13 * Math.sin(a)).toFixed(1) + 'L' + (70 + 22 * Math.cos(a)).toFixed(1) + ' ' + (55 + 22 * Math.sin(a)).toFixed(1), 0, '#07466E', 1.6, ' stroke-opacity=".6"'); }).join('') + C(70, 55, 11, '#0B0E1C') + C(63, 47, 5, '#fff') + D('M12 58C36 18 104 18 128 58M28 34L20 24M48 24L43 12M70 20V8M92 24L97 12M112 34L120 24', 0, '#33211C', 3.5);
    if (k === 2) s += D('M62 12C62 34 54 50 44 68C36 82 46 96 60 90C66 98 80 98 86 90C98 96 108 82 98 68C88 50 82 34 82 12Z', 'url(#cgS)', '#6E3F22', 2.5) + E(58, 84, 7, 4.5, '#5E2F16') + E(86, 84, 7, 4.5, '#5E2F16') + D('M68 20C68 40 66 52 62 64', 0, '#fff', 4, ' stroke-opacity=".5"');
    if (k === 3) s += G('translate(70 60) scale(1.02) translate(-230 -200)', D('M226 176V160C226 150 240 150 240 160V172M218 178C212 168 214 160 210 154', 0, '#5CCBFF', 7) + D('M232 238C204 226 194 206 200 190C206 176 222 174 230 184C240 172 260 176 262 194C264 214 250 230 232 238Z', 'url(#cgC)', '#4A0510', 2, ' class="pulso"') + D('M230 186C228 202 238 212 234 228M214 188C210 196 212 204 216 210', 0, '#FFC3B0', 2.4)) + D('M8 62H22L28 48L34 74L38 62M108 62H116L122 48L128 74L132 62', 0, '#C6E000', 3);
    if (k === 4) s += G('translate(70 55) scale(1.45) translate(-186 -272)', D('M150 268C152 250 186 244 214 252C226 256 222 268 208 274C190 282 178 300 160 298C148 296 148 280 150 268Z', 'url(#cgH)', '#3E0E08', 2) + D('M194 249C193 262 190 272 186 280', 0, '#3E0E08', 1.8) + D('M158 264C164 256 174 254 182 254', 0, '#fff', 3, ' stroke-opacity=".45"') + E(184, 284, 5, 8, '#7BD13A', ' stroke="#2C5209" stroke-width="1.4" transform="rotate(35 184 284)"'));
    if (k === 5) s += G('translate(70 56) scale(1.24) translate(-254 -279)', D('M236 244C238 256 236 260 242 262C252 246 284 252 282 278C280 306 250 318 228 306C222 302 222 294 230 294C246 298 254 288 244 278C234 272 230 262 228 246Z', 'url(#cgE)', '#5E1222', 2) + D('M250 268C262 262 270 270 268 280M248 298C258 298 264 294 270 288M258 260C270 260 276 268 274 278', 0, '#FFE1DE', 2.2));
    if (k === 6) s += [-1, 1].map(function (d) { return G('translate(' + (70 + 30 * d) + ' 46) scale(' + 1.3 * d + ' 1.3)', D('M4 -26C24 -28 28 24 6 26C-4 26 -2 12 -8 4C-12 -2 -4 -24 4 -26Z', 'url(#cgN)', '#3E0E08', 2) + D('M-6 2C-15 4 -16 16 -15 42', 0, '#FFD21A', 4) + D('M10 -18C16 -10 17 4 13 14', 0, '#fff', 2.5, ' stroke-opacity=".5"')); }).join('');
    if (k === 7) s += D('M44 0V46C44 58 34 66 24 72C14 78 16 92 30 94H96C108 94 112 82 106 70C100 54 98 30 98 0Z', 'url(#cgS)', '#6E3F22', 2.5) + D('M22 84q4 -7 9 -1M33 85q4 -6 8 -1M43 86q3 -5 7 -1', 0, '#6E3F22', 2) + D('M88 46A9 9 0 1 1 84 60', 0, '#6E3F22', 2.4) + D('M10 96H124', 0, '#C6E000', 4);
    return celdaG(s, 110, 'Órgano y su raíz griega');
  };
  LAM.cuerpogriego.rejilla = 4;
  LAM.origenesp = function () {
    var f = [['filósofo', 'griego', '#5CCBFF'], ['papa', 'quechua', '#C6E000'], ['tomate', 'náhuatl', '#FF8DBB'], ['azúcar', 'árabe', '#FFB54A'], ['garaje', 'francés', '#C9A6FF']];
    return svg(cmDefs() + orgFondo(300, '#14506B', '#081C2C', 'oe') + persona(52, 72, .6, 1, { p: 'a', h: 'b', r: 'c' }) + papaDib(136, 78, .8) + G('translate(220 78)', C(0, 4, 26, '#E3222E', ' stroke="#7A1420" stroke-width="2"') + D('M0 -20L-14 -26L-6 -16L-12 -8L0 -13L12 -8L6 -16L14 -26Z', '#4E9A22', '#235A0C', 1.5) + D('M-16 -2C-14 -10 -8 -12 -6 -12', 0, '#fff', 3, ' stroke-opacity=".7"')) + G('translate(304 80)', D('M-22 -20H22L26 28H-26Z', '#fff', '#8B99BC', 2) + D('M-22 -20L-16 -30H16L22 -20Z', '#D9E2F2', '#8B99BC', 2) + R(-23, -8, 46, 20, 0, '#1CB0F6') + D('M-12 2H12', 0, '#fff', 4) + R(8, 30, 9, 9, 1, '#fff', ' stroke="#8B99BC" stroke-width="1.5"')) + G('translate(388 78)', D('M-36 -10L0 -32L36 -10V32H-36Z', '#E9C48A', '#7A4A12', 2) + R(-24, -2, 48, 34, 1, '#4A5278') + G('translate(0 18) scale(.42)', busito(0, 0, 1))) + f.map(function (p, i) { var x = 52 + i * 84; return piezas(x, 144, [[p[0], 'l']], 13.5) + flecha('M' + x + ' 162V192', p[2]) + punta(x, 200, 90, p[2]) + R(x - 40, 210, 80, 32, 10, p[2], ' stroke="#0E1024" stroke-width="1.5"') + T(x, 231, p[1], 15, '#0E1024'); }).join('') + T(220, 278, 'El castellano es una mezcla', 18, '#fff'), 300, 'Filósofo es griego; papa, quechua; tomate, náhuatl; azúcar, árabe; garaje, francés');
  };
  LAM.lexicopartes = function () {
    return svg(cmDefs() + orgFondo(260, '#4A2C78', '#150C26', 'lx') + piezas(220, 44, [['hemató', 'd'], ['fago', 'r']], 27) + flecha('M168 76L118 104', '#5CCBFF') + punta(112, 108, 150, '#5CCBFF') + flecha('M276 76L322 104', LI) + punta(328, 108, 30, LI) + G('translate(104 150)', D('M0 -34C-16 -12 -22 -4 -22 8C-22 34 22 34 22 8C22 -4 16 -12 0 -34Z', '#E3222E', '#7A1420', 2.5) + D('M-12 10C-12 0 -8 -4 -5 -8', 0, '#fff', 4, ' stroke-opacity=".7"')) + T(104, 204, 'sangre', 21, '#5CCBFF') + plato(336, 158, D('M296 128V170M290 128V140C290 146 302 146 302 140V128', 0, '#C9D3EE', 3.5) + D('M378 128C386 134 386 148 378 152V170', 0, '#C9D3EE', 3.5)) + T(336, 204, 'que come', 21, LI) + mosca(220, 146, 1.7) + T(220, 240, '«que come sangre»', 22, '#FFD21A'), 260, 'Hematófago: hemato es sangre y fago, que come');
  };
  LAM.numciclos = function () {
    return svg(orgFondo(230, '#23551F', '#0A180A', 'nc') + D('M14 150H426', 0, '#8B99BC', 4) + rueda(74, 122, 26) + D('M74 122V72M60 70H88M64 122H84', 0, '#FF5A4E', 6) + rueda(178, 122, 24) + rueda(254, 122, 24) + D('M178 122L198 86H240L216 122ZM198 86L216 122M240 86L254 122M196 78H188M194 78H204M198 86L195 78M240 86L236 72H248', 0, '#5CCBFF', 5) + rueda(338, 128, 18) + rueda(362, 128, 18) + rueda(412, 122, 24) + D('M350 128L364 92H398L412 122M364 92L384 122H350M398 92L394 74H406M354 86H374', 0, '#FFB54A', 5) + piezas(74, 186, [['mono', 'r'], ['ciclo', 'o']], 16) + piezas(216, 186, [['bi', 'd'], ['cicleta', 'o']], 16) + piezas(368, 186, [['tri', 'i'], ['ciclo', 'o']], 16), 230, 'Monociclo, bicicleta y triciclo');
  };
  LAM.hipotrampa = function () {
    return svg(orgFondo(250, '#6B4212', '#1E1206', 'ht') + D('M220 22V228', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + D('M20 158H206', 0, '#C9A06A', 6) + D('M24 146H204M44 158V136M104 158V136M164 158V136', 0, '#fff', 3) + G('translate(108 92)', D('M-40 6C-62 -2 -62 20 -56 34', 0, '#3E1606', 8) + D('M-34 20L-46 42L-38 60M-24 22L-20 44L-30 58M24 20L44 34L38 52M16 22L28 44L20 58', 0, '#8A4A1E', 8) + E(-4, 8, 42, 20, '#B8682E', ' stroke="#3E1606" stroke-width="2.5"') + D('M20 0L42 -40L66 -26C74 -20 74 -10 64 -10L50 -14L38 18Z', '#B8682E', '#3E1606', 2.5) + D('M40 -40L42 -54L50 -38Z', '#B8682E', '#3E1606', 2) + D('M42 -42C30 -34 22 -18 16 -8', 0, '#3E1606', 8) + C(53, -27, 3, '#0E1024') + D('M64 -17l3 0', 0, '#3E1606', 2.5)) + piezas(112, 190, [['hipó', 'r'], ['dromo', 'o']], 18) + T(112, 228, 'caballo', 19, LI) + R(238, 112, 188, 14, 2, '#F2B48C', ' stroke="#8E5430" stroke-width="1.5"') + R(238, 126, 188, 36, 2, '#FFD98A', ' stroke="#8E5430" stroke-width="1.5"') + [258, 286, 376, 404].map(function (x) { return C(x, 146, 9, '#FFF0C0', ' stroke="#D9A441" stroke-width="1.5"'); }).join('') + G('translate(330 142) rotate(35)', D('M0 0V-36', 0, '#E9F1FF', 3) + R(-11, -88, 22, 52, 3, '#E3F8FF', ' stroke="#0F6CA6" stroke-width="2"') + R(-9, -66, 18, 28, 2, '#1CB0F6') + D('M0 -88V-104M-12 -104H12M-16 -88H16', 0, '#C9D3EE', 5)) + piezas(332, 190, [['hipo', 'd'], ['dérmica', 'o']], 18) + T(332, 228, 'debajo', 19, '#5CCBFF'), 250, 'Hipódromo lleva la raíz caballo; hipodérmica, la raíz debajo');
  };
  LAM.modusop = function () {
    function casaR(x) { return G('translate(' + x + ' 92)', D('M-38 0L0 -34L38 0Z', '#A6462E', '#3E1606', 2) + R(-30, 0, 60, 50, 1, '#E9C48A', ' stroke="#3E1606" stroke-width="2"') + R(-20, 10, 22, 22, 1, '#0E1024', ' stroke="#fff" stroke-width="2.5"') + D('M-20 10L-8 20L-16 32M2 12L-8 20', 0, '#BDEBFF', 1.8) + R(9, 16, 15, 34, 1, '#6E3F22')); }
    return svg(cmDefs() + orgFondo(236, '#2A3050', '#0B0E1C', 'mo') + [66, 156, 246].map(casaR).join('') + D('M20 143H290', 0, '#8B99BC', 4) + [66, 156, 246].map(function (x, i) { return C(x, 172, 14, '#FFD21A', ' stroke="#0E1024" stroke-width="2"') + T(x, 178, i + 1, 17, '#0E1024'); }).join('') + persona(364, 96, .98, -1, { p: 'a', h: 'b', r: 'b' }) + D('M330 60C334 34 394 34 398 60L412 68H316Z', '#8A5A2E', '#3E1606', 2) + D('M332 56H396', 0, '#3E1606', 5) + D('M318 128L304 146', 0, '#8A5A2E', 8) + C(326, 114, 18, '#BDEBFF', ' fill-opacity=".45" stroke="#FFD21A" stroke-width="5"') + T(220, 218, 'Siempre entra por la ventana', 20, '#fff'), 236, 'Un detective nota que el ladrón siempre entra por la ventana');
  };
  // ---- Relaciones semánticas (Razonamiento Verbal) ----
  function llamaA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 46, 34, 5, '#000', ' fill-opacity=".3"') + D('M-22 14V44M-12 16V44M12 16V44M20 14V44', 0, '#E9D3B0', 6) + D('M-32 0C-32 -14 -10 -14 4 -12C8 -26 10 -38 14 -48C18 -56 30 -54 34 -46L42 -42C44 -36 38 -34 30 -35C28 -20 30 0 26 14C10 22 -20 22 -28 16C-32 12 -34 6 -32 0Z', '#FFF3DC', '#7A5A34', 2) + D('M17 -51L14 -66L24 -54M25 -53L27 -67L32 -51', '#FFF3DC', '#7A5A34', 1.8) + C(30, -44, 2.3, '#1B1426') + D('M-24 -10H-2V10H-24Z', '#E33B6B', '#7A1420', 1.6) + D('M-24 -3H-2M-24 4H-2', 0, '#FFD21A', 2.4) + D('M12 -28L28 -26', 0, '#1CB0F6', 4) + D('M-32 2l-6 -8', 0, '#FFF3DC', 6)); }
  function fuego(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -48C6 -28 30 -16 26 14C24 34 -24 34 -26 14C-28 0 -18 -8 -14 -22C-8 -16 -6 -10 -6 -6C2 -16 4 -30 0 -48Z', '#FF7A1A', '#A82A08', 2, ' class="pulso"') + D('M2 -14C6 -2 16 4 12 18C8 28 -12 28 -13 16C-14 8 -6 6 2 -14Z', '#FFD21A') + D('M-30 36L30 28M-30 28L30 36', 0, '#8A5A2E', 8)); }
  function bici(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', rueda(-46, 22, 30) + rueda(50, 22, 30) + D('M-46 22L-22 -26H30L4 22ZM-26 -34L4 22M50 22L28 -38', 0, '#FF5A4E', 6) + D('M-38 -36H-14', 0, '#2A2140', 9) + D('M28 -38H46C54 -38 54 -26 46 -26', 0, '#C9D3EE', 5) + C(4, 22, 8, '#FFD21A', ' stroke="#7A4A00" stroke-width="2"') + D('M4 22L14 38M7 40H23', 0, '#C9D3EE', 5)); }
  function billete(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-20, -12, 40, 24, 3, '#7BE03A', ' stroke="#235A0C" stroke-width="1.8"') + T(0, 6, 'S/', 15, '#0E1024')); }
  function foco2(x, y, on) { return (on ? C(x, y, 34, '#FFF2A8', ' fill-opacity=".28" class="pulso"') : '') + D('M' + (x - 9) + ' ' + (y + 20) + 'C' + (x - 9) + ' ' + (y + 10) + ' ' + (x - 20) + ' ' + (y + 8) + ' ' + (x - 20) + ' ' + (y - 6) + 'A20 20 0 0 1 ' + (x + 20) + ' ' + (y - 6) + 'C' + (x + 20) + ' ' + (y + 8) + ' ' + (x + 9) + ' ' + (y + 10) + ' ' + (x + 9) + ' ' + (y + 20) + 'Z', on ? '#FFD21A' : '#5A6488', on ? '#9A5E00' : '#C9D3EE', 2) + R(x - 9, y + 20, 18, 12, 3, '#C9D3EE', ' stroke="#2A3050" stroke-width="1.5"') + D('M' + (x - 7) + ' ' + (y - 2) + 'L' + (x - 3) + ' ' + (y + 6) + 'L' + (x + 3) + ' ' + (y - 2) + 'L' + (x + 7) + ' ' + (y + 6), 0, on ? '#fff' : '#2A3050', 2); }
  var RSM = D('M108 40V166', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"');
  function girasol(x, y) { return D('M' + x + ' ' + (y + 14) + 'V' + (y + 46), 0, '#4E9A22', 5) + G('translate(' + x + ' ' + y + ')', [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { return G('rotate(' + a + ')', E(0, -20, 5.5, 11, '#FFC21A', ' stroke="#9A5E00" stroke-width="1"')); }).join('') + C(0, 0, 13, '#6E3F22', ' stroke="#3E1606" stroke-width="1.5"')); }
  function rosaD(x, y) { return D('M' + x + ' ' + (y + 14) + 'V' + (y + 46), 0, '#4E9A22', 5) + D('M' + x + ' ' + (y + 34) + 'q14 -14 20 -4q-6 10 -20 4', '#7BE03A', '#2C6A10', 1.2) + G('translate(' + x + ' ' + y + ')', D('M-24 -8C-24 -26 24 -26 24 -8C24 14 10 20 0 20C-10 20 -24 14 -24 -8Z', '#E3222E', '#7A1420', 2) + D('M-24 -8C-10 0 -2 8 0 20M24 -8C10 0 2 8 0 20M-12 -14C-8 -24 12 -22 12 -12C12 -4 -4 -2 -4 -10C-4 -14 4 -16 5 -12', 0, '#7A1420', 2)); }
  function clavel(x, y) { return D('M' + x + ' ' + (y + 14) + 'V' + (y + 46), 0, '#4E9A22', 5) + G('translate(' + x + ' ' + y + ')', D('M-8 8L-28 -10L-20 -12L-22 -22L-12 -18L-8 -28L0 -20L8 -28L12 -18L22 -22L20 -12L28 -10L8 8Z', '#FF8DBB', '#8E1C50', 2) + D('M0 4L-14 -10M0 4L0 -14M0 4L14 -10', 0, '#8E1C50', 1.8) + D('M-8 6H8L5 20H-5Z', '#4E9A22', '#235A0C', 1.5)); }
  LAM.relsem = function () {
    return svg(cmDefs() + orgFondo(250, '#14506B', '#081C2C', 'rs') + D('M220 22V228', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + T(112, 38, 'por el significado', 19, LI) + T(330, 38, 'por la forma', 19, '#5CCBFF') + G('translate(50 88) scale(1.15)', rosaD(0, 0)) + D('M84 104H110', 0, LI, 5) + D('M106 94L122 104L106 114Z', LI, LI, 2) + G('translate(168 78) scale(.68)', girasol(0, 0)) + G('translate(147 122) scale(.68)', rosaD(0, 0)) + G('translate(192 122) scale(.68)', clavel(0, 0)) + piezas(50, 188, [['rosa', 'r']], 18) + piezas(166, 188, [['flor', 'l']], 18) + T(112, 228, 'es un tipo de', 17, '#fff') + G('translate(276 104)', D('M-22 -20H22L16 34H-16Z', '#9BB0C9', '#2A3050', 2) + D('M-27 -26H27', 0, '#C9D3EE', 7) + D('M-8 -10L-6 24M8 -10L6 24', 0, '#5A6488', 3) + D('M-8 -44L8 -52L14 -40L-2 -34Z', '#fff', '#8B99BC', 1.5)) + G('translate(384 108)', R(-30, -16, 60, 46, 4, '#1CB0F6', ' stroke="#0B4A72" stroke-width="2"') + R(-16, -20, 32, 6, 2, '#0B2A44') + R(-13, -48, 26, 32, 2, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + D('M-6 -38L6 -26M6 -38L-6 -26', 0, '#E33B3B', 3)) + piezas(276, 188, [['b', 'd'], ['oto', 'o']], 18) + piezas(384, 188, [['v', 'd'], ['oto', 'o']], 18) + T(330, 228, 'suenan igual', 17, '#fff'), 250, 'Rosa es un tipo de flor; boto y voto suenan igual');
  };
  // 1 conceptual · 2 referencial · 3 contextual · 4 connotativa
  LAM.clasesin = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[4], OP[3], OP[2]], function (k) {
      if (k === 0) return D('M8 118H208', 0, '#8B99BC', 5) + D('M16 116C16 84 30 62 74 62H196V104C196 112 190 116 184 116Z', '#E9F1FF', '#2A3050', 2) + D('M36 84C42 72 54 68 72 68V84Z', '#5CCBFF', '#0B4A72', 1.6) + [86, 116, 146].map(function (x) { return R(x, 70, 22, 15, 3, '#5CCBFF', ' stroke="#0B4A72" stroke-width="1.6"'); }).join('') + D('M18 98H196', 0, '#FF5A4E', 6) + D('M150 46H206M170 54H206', 0, '#fff', 3.5, ' class="pulso"') + piezas(56, 149, [['veloz', 'r']], 17) + T(108, 155, '=', 22, '#fff') + piezas(162, 149, [['rápido', 'r']], 17);
      if (k === 1) return [[24, 52], [52, 84], [178, 48], [196, 86], [148, 100]].map(function (p) { return C(p[0], p[1], 1.8, '#fff'); }).join('') + D('M8 128V112L46 92L84 112L126 86L166 110L208 94V128Z', '#2A1B4A') + C(108, 66, 25, '#FFF2A8', ' fill-opacity=".25" class="pulso"') + D('M108 38L114 60L136 66L114 72L108 94L102 72L80 66L102 60Z', '#FFF2A8', '#FFD21A', 1.5) + piezas(70, 149, [['lucero del alba', 'd']], 12) + piezas(172, 149, [['Venus', 'd']], 13);
      if (k === 2) return G('translate(108 92)', E(0, 14, 66, 18, '#000', ' fill-opacity=".3"') + E(0, 8, 66, 20, '#E9F1FF', ' stroke="#8B99BC" stroke-width="2"') + D('M-48 4C-44 -26 -10 -32 2 -20C18 -36 48 -20 48 4C36 14 -36 14 -48 4Z', '#8A4A1E', '#3E1606', 2) + [[-28, -6], [-12, -14], [6, -8], [22, -14], [34, -2], [-4, 2], [14, 4], [-20, 4]].map(function (p) { return E(p[0], p[1], 6, 4, '#C9803E', ' stroke="#3E1606" stroke-width="1"'); }).join('') + D('M-20 -36q-6 -7 0 -14M2 -38q-6 -7 0 -14M24 -36q-6 -7 0 -14', 0, '#fff', 3)) + piezas(54, 149, [['pesado', 'i']], 15) + T(103, 154, '=', 20, '#fff') + piezas(162, 149, [['indigesto', 'i']], 14.5);
      return E(58, 44, 20, 5, 'none', ' stroke="#FFD21A" stroke-width="4"') + D('M40 96C8 90 10 60 22 58C30 70 40 78 48 80ZM76 96C108 90 106 60 94 58C86 70 76 78 68 80Z', '#fff', '#8B99BC', 1.6) + persona(58, 90, .6, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + G('translate(164 84)', [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return G('rotate(' + a + ')', D('M0 -30V-41', 0, '#FFD21A', 5)); }).join('') + C(0, 0, 25, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + C(-8, -4, 2.6, '#1B1426') + C(8, -4, 2.6, '#1B1426') + D('M-9 6Q0 14 9 6', 0, '#7A3A00', 2.6)) + piezas(58, 149, [['ángel', 'f']], 16) + T(110, 155, '=', 20, '#fff') + piezas(164, 149, [['sol', 'f']], 16);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Veloz y rápido; lucero del alba y Venus; pesado e indigesto; ángel y sol');
  };
  // 1 propia · 2 complementaria · 3 recíproca
  LAM.clasesant = function (N) {
    var s = cmDefs() + paneles(3, 176, [OP[1], OP[4], OP[5]], function (k) {
      if (k === 0) return termo(42, 82, .95, 14, '#1CB0F6') + termo(108, 82, .95, 38, '#FFD21A') + termo(174, 82, .95, 62, '#FF3B3B') + D('M64 126H86M130 126H152', 0, '#fff', 3) + piezas(42, 150, [['frío', 'd']], 14) + piezas(106, 150, [['tibio', 'l']], 14) + piezas(173, 150, [['caliente', 'f']], 11.5);
      if (k === 1) return RSM + foco2(56, 80, 1) + foco2(160, 80, 0) + piezas(56, 150, [['encendida', 'r']], 12.5) + piezas(160, 150, [['apagada', 'o']], 13);
      return persona(46, 90, .66, 1, { f: 1, p: 'a', h: 'a', r: 'b' }) + persona(170, 90, .66, -1, { p: 'b', h: 'b', r: 'a' }) + billete(108, 64, .95) + flecha('M78 84H132', '#FFD21A') + punta(138, 84, 0, '#FFD21A') + manzana(108, 112, .62) + flecha('M136 130H86', LI) + punta(80, 130, 180, LI) + piezas(48, 152, [['compra', 'r']], 15) + piezas(168, 152, [['vende', 'd']], 15);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Frío, tibio y caliente; luz encendida y apagada; comprar y vender');
  };
  LAM.hiperflor = function () {
    return svg(orgFondo(270, '#23551F', '#0A180A', 'hf') + orgLinea('M220 60V84M84 84H356M84 84V104M220 84V104M356 84V104') + piezas(220, 40, [['flor', 'r']], 25) + T(324, 47, 'hiperónimo', 18, LI) + rosaD(84, 138) + clavel(220, 140) + girasol(356, 138) + piezas(84, 208, [['rosa', 'd']], 19) + piezas(220, 208, [['clavel', 'd']], 19) + piezas(356, 208, [['girasol', 'd']], 19) + T(220, 252, 'cohipónimos entre sí', 19, '#5CCBFF'), 270, 'Flor es el hiperónimo de rosa, clavel y girasol');
  };
  LAM.holobici = function () {
    return svg(orgFondo(290, '#4A2C78', '#150C26', 'hb') + piezas(220, 38, [['bicicleta', 'r']], 22) + T(352, 45, 'el todo', 18, LI) + bici(220, 158, 1.25) + D('M112 92L166 110M330 84L286 108M112 236L150 214M322 244L250 210', 0, '#5CCBFF', 3, ' stroke-dasharray="5 5"') + piezas(72, 88, [['asiento', 'd']], 17) + piezas(372, 82, [['timón', 'd']], 17) + piezas(70, 244, [['rueda', 'd']], 17) + piezas(362, 250, [['pedal', 'd']], 17) + T(220, 270, 'las partes', 18, '#5CCBFF'), 290, 'La bicicleta es el todo; asiento, timón, rueda y pedal son las partes');
  };
  LAM.hojapoli = function () {
    var r = function (x, y, t) { return piezas(x, y, [[t, 'd']], 15); };
    return svg(orgFondo(284, '#14506B', '#081C2C', 'hp') + orgLinea('M184 128L132 96M256 128L308 96M184 164L132 188M256 164L308 188') + piezas(220, 146, [['hoja', 'r']], 25) + G('translate(84 64)', D('M-36 20C-40 -14 -8 -34 36 -30C38 8 12 32 -24 24Z', '#7BD13A', '#235A0C', 2) + D('M-44 30C-24 12 -4 -4 24 -20M-14 6L-18 -12M2 -6L0 -22M-10 4L10 10M6 -9L24 -4', 0, '#235A0C', 2.4)) + r(84, 118, 'de árbol') + G('translate(356 62)', R(-28, -36, 56, 72, 3, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M-18 -20H20M-18 -8H20M-18 4H20M-18 16H20', 0, '#5CCBFF', 2.4) + D('M-20 -36V36', 0, '#FF8DBB', 2)) + r(356, 118, 'de cuaderno') + G('translate(84 212)', D('M-50 10H18V-10H-24C-40 -10 -48 0 -50 10Z', '#E9F1FF', '#5A6488', 2) + D('M-44 6H16', 0, '#fff', 2.5) + R(18, -12, 36, 18, 5, '#6E3F22', ' stroke="#3E1606" stroke-width="2"') + C(28, -3, 2, '#FFD21A') + C(42, -3, 2, '#FFD21A')) + r(84, 256, 'de cuchillo') + G('translate(356 206)', R(-28, -34, 24, 66, 2, '#C98A4A', ' stroke="#3E1606" stroke-width="2"') + R(4, -34, 24, 66, 2, '#C98A4A', ' stroke="#3E1606" stroke-width="2"') + D('M-32 -38H32V34', 0, '#8A5A2E', 5) + D('M-32 34V-38', 0, '#8A5A2E', 5) + C(-9, 2, 2.6, '#FFD21A') + C(9, 2, 2.6, '#FFD21A')) + r(356, 256, 'de puerta'), 284, 'Hoja de árbol, de cuaderno, de cuchillo y de puerta');
  };
  // 1 llama · 2 vino · 3 río · 4 nada
  LAM.homografas = function (N) {
    var a = { p: 'a', h: 'a', r: 'b', m: 1 }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(4, 176, [OP[3], OP[2], OP[1], OP[4]], function (k) {
      if (k === 0) return RSM + llamaA(56, 88, .86) + fuego(160, 92, .84) + piezas(56, 151, [['llama', 'r']], 17) + piezas(160, 151, [['llama', 'd']], 17);
      if (k === 1) return RSM + D('M30 46H82C84 74 72 84 56 84C40 84 28 74 30 46Z', '#E3F8FF', '#8B99BC', 2, ' fill-opacity=".35"') + D('M32 60H80C78 76 68 81 56 81C44 81 34 76 32 60Z', '#B0143C') + D('M56 84V116M38 120H74', 0, '#E3F8FF', 5) + busito(166, 72, .52) + persona(142, 106, .42, -1, b) + flecha('M190 110H166', LI) + punta(160, 110, 180, LI) + piezas(56, 151, [['vino', 'r']], 17) + piezas(160, 151, [['vino', 'd']], 17);
      if (k === 2) return RSM + D('M8 84L34 48L56 76L74 56L104 90V128H8Z', '#3E9A2E', '#235A0C', 1.5) + D('M54 76C44 90 74 96 56 110C44 118 40 122 34 130H92C96 116 78 106 78 98C80 88 62 86 60 76Z', '#1CB0F6', '#BDEBFF', 2) + persona(160, 92, .68, 1, a) + T(196, 54, 'ja', 17, '#FFD21A') + T(124, 60, 'ja', 14, '#FFD21A') + piezas(56, 151, [['río', 'r']], 17) + piezas(160, 151, [['río', 'd']], 17);
      return RSM + D('M22 74L56 64L90 74L56 86Z', '#6E4218', '#3E1606', 2) + D('M22 74V112L56 126V86ZM90 74V112L56 126V86Z', '#D9A05A', '#6E4218', 2) + D('M22 74L10 60L44 52L56 64ZM90 74L102 60L68 52L56 64Z', '#B97A3A', '#6E4218', 2) + D('M112 88q8 -8 16 0t16 0t16 0t16 0t16 0t16 0V128H112Z', '#1CB0F6', '#BDEBFF', 2.5) + G('translate(168 78)', C(0, 0, 15, '#C98B5E', ' stroke="#6E3F22" stroke-width="1.5"') + D('M-15 -3C-14 -20 14 -20 15 -3Z', '#FF5A4E', '#7A1420', 1.5) + C(6, 3, 2, '#1B1426') + D('M-18 14C-34 -8 -48 -6 -50 10', 0, '#C98B5E', 7)) + D('M118 108q8 -6 16 0t16 0t16 0t16 0t16 0', 0, '#BDEBFF', 2.5) + piezas(56, 151, [['nada', 'r']], 17) + piezas(160, 151, [['nada', 'd']], 17);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Llama animal y de fuego; vino bebida y de venir; río de agua y de reír; nada y de nadar');
  };
  // 1 abeja/oveja · 2 absolver/absorber · 3 actitud/aptitud · 4 aprender/aprehender
  LAM.paronimas = function (N) {
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(4, 176, [OP[5], OP[4], OP[1], OP[3]], function (k) {
      if (k === 0) return RSM + abejaD(56, 84, 2, 1) + G('translate(160 88)', E(0, 34, 32, 5, '#000', ' fill-opacity=".3"') + D('M-16 14V34M-6 16V34M8 16V34M16 14V34', 0, '#2A2140', 5) + [[-18, 0, 13], [-8, -12, 13], [8, -12, 13], [18, 0, 13], [8, 10, 13], [-8, 10, 13], [0, 0, 14]].map(function (p) { return C(p[0], p[1], p[2], '#fff', ' stroke="#C9D3EE" stroke-width="1"'); }).join('') + E(30, -12, 10, 13, '#2A2140') + D('M22 -20L12 -18L22 -12ZM38 -20L46 -16L38 -12Z', '#2A2140') + C(27, -14, 2.2, '#fff') + C(34, -14, 2.2, '#fff')) + piezas(56, 151, [['ab', 'r'], ['eja', 'o']], 16) + piezas(160, 151, [['ov', 'd'], ['eja', 'o']], 16);
      if (k === 1) return RSM + G('translate(56 84)', G('rotate(-30)', R(-9, -40, 34, 22, 4, '#8A5A2E', ' stroke="#3E1606" stroke-width="2"') + D('M8 -18V28', 0, '#8A5A2E', 7) + D('M-2 -40V-18M18 -40V-18', 0, '#FFD21A', 2.5)) + R(-42, 28, 46, 10, 3, '#6E3F22', ' stroke="#3E1606" stroke-width="2"')) + D('M116 118C132 108 190 108 204 118C204 128 116 128 116 118Z', '#5CCBFF', '#0F6CA6', 1.5) + R(130, 70, 60, 40, 9, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + [[142, 82, 4], [160, 78, 3], [176, 86, 5], [150, 98, 5], [168, 100, 3.5]].map(function (p) { return C(p[0], p[1], p[2], '#C98A00'); }).join('') + D('M124 66L118 50M196 66L202 50M160 62V46', 0, '#5CCBFF', 4, ' stroke-dasharray="3 7" class="pulso"') + piezas(56, 151, [['absol', 'r'], ['ver', 'o']], 14) + piezas(161, 151, [['absor', 'd'], ['ber', 'o']], 14);
      if (k === 2) return RSM + persona(46, 92, .66, 1, b) + G('translate(-10 0)', D('M92 74V58C92 50 100 52 98 60L97 66H104C108 66 106 82 102 82H92Z', '#FFD21A', '#9A5E00', 1.6)) + persona(148, 92, .66, 1, a) + D('M180 60V92M180 60L200 54V86', 0, '#FFD21A', 4) + E(175, 93, 6.5, 5, '#FFD21A') + E(195, 87, 6.5, 5, '#FFD21A') + piezas(56, 151, [['ac', 'r'], ['titud', 'o']], 16) + piezas(160, 151, [['ap', 'd'], ['titud', 'o']], 16);
      return RSM + libro(56, 88, 1.05, ['A', 'z']) + D('M56 48V38M34 52L28 44M78 52L84 44', 0, '#FFD21A', 3.5, ' class="pulso"') + C(140, 88, 19, 'none', ' stroke="#C9D3EE" stroke-width="7"') + C(182, 88, 19, 'none', ' stroke="#C9D3EE" stroke-width="7"') + D('M154 74C158 62 166 62 170 74', 0, '#8B99BC', 5, ' stroke-dasharray="6 5"') + R(134, 102, 12, 12, 2, '#8B99BC') + R(176, 102, 12, 12, 2, '#8B99BC') + piezas(56, 151, [['aprender', 'r']], 13) + piezas(161, 151, [['apre', 'o'], ['hen', 'd'], ['der', 'o']], 11);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Abeja y oveja; absolver y absorber; actitud y aptitud; aprender y aprehender');
  };
  // ---- Comprensión de textos (Razonamiento Verbal) ----
  // Hoja con renglones; m = {renglón: color} para los subrayados
  function hojaTx(x, y, w, h, n, m, x2) { var s = R(x + 3, y + 4, w, h, 5, '#000', ' fill-opacity=".3"') + R(x, y, w, h, 5, '#fff', ' stroke="#8B99BC" stroke-width="1.5"'), i, q = (h - 14) / n; for (i = 0; i < n; i++) { var yy = y + 11 + i * q; if (m && m[i]) s += R(x + 6, yy - 5, (i === n - 1 ? .62 : 1) * (w - 12), 10, 3, m[i]); s += D('M' + (x + 9) + ' ' + yy + 'H' + (x + 9 + (i === n - 1 ? .56 : i % 2 ? .94 : 1) * (w - 18)), 0, m && m[i] ? '#1B2238' : '#A9B4CE', 3); } return s + (x2 || ''); }
  function lupaM(x, y, r, dentro) { return D('M' + (x + r * .7) + ' ' + (y + r * .7) + 'L' + (x + r * 1.7) + ' ' + (y + r * 1.7), 0, '#0E1024', 10) + D('M' + (x + r * .7) + ' ' + (y + r * .7) + 'L' + (x + r * 1.7) + ' ' + (y + r * 1.7), 0, '#C98A4A', 7) + C(x, y, r, '#E3F8FF', ' stroke="#FFD21A" stroke-width="5"') + (dentro || ''); }
  function nubeLl(x, y, k, ll) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', C(-16, 2, 13, '#C9D3EE') + C(0, -7, 17, '#E9EFFC') + C(17, 1, 14, '#C9D3EE') + R(-26, 2, 54, 13, 6, '#DCE4F6') + (ll ? D('M-18 22l-4 11M-4 22l-4 11M10 22l-4 11M24 22l-4 11', 0, '#5CCBFF', 3.5, ' class="pulso"') : '')); }
  function paraguas(x, y, k, roto) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -24V24C0 34 -13 34 -13 24', 0, '#E9EDF8', 4) + D('M-34 0C-32 -34 32 -34 34 0C26 -8 18 -8 11 0C6 -8 -6 -8 -11 0C-18 -8 -26 -8 -34 0Z', '#E33B6B', '#7A1420', 2) + D('M-11 0C-10 -14 -6 -22 0 -26C6 -22 10 -14 11 0', 0, '#7A1420', 1.6) + (roto ? D('M15 -20L22 -10L16 -8L25 2', 0, '#1D0A16', 4) : '')); }
  function sello(x, y, ok, r) { r = r || 12; return C(x, y, r, ok ? '#16A82B' : '#E33B3B', ' stroke="#fff" stroke-width="2.5"') + (ok ? D('M' + (x - r * .45) + ' ' + y + 'L' + (x - r * .1) + ' ' + (y + r * .4) + 'L' + (x + r * .5) + ' ' + (y - r * .4), 0, '#fff', 3.4) : D('M' + (x - r * .38) + ' ' + (y - r * .38) + 'L' + (x + r * .38) + ' ' + (y + r * .38) + 'M' + (x + r * .38) + ' ' + (y - r * .38) + 'L' + (x - r * .38) + ' ' + (y + r * .38), 0, '#fff', 3.4)); }
  function perroL(x, y, k, z) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(4, 31, 32, 5, '#000', ' fill-opacity=".3"') + D('M-22 12C-34 4 -34 -8 -30 -14', 0, '#8A4A1E', 7) + D('M-18 12V29M-8 14V29M12 14V29M22 12V29', 0, '#8A4A1E', 7) + D('M-26 2C-26 -8 14 -10 26 -6V16C20 22 -20 22 -26 16Z', '#C9803E', '#6E3F22', 1.5) + D('M16 -4C10 -26 24 -34 36 -28L52 -20C54 -12 48 -8 38 -8C36 2 24 4 16 -4Z', '#C9803E', '#6E3F22', 1.5) + D('M20 -28C10 -30 6 -16 12 -8C20 -10 24 -18 20 -28Z', '#6E3F22') + C(50, -19, 3.4, '#1B1426') + (z ? D('M28 -21q3 3 6 0', 0, '#1B1426', 2.2) : C(32, -21, 2.6, '#1B1426') + D('M50 -12L40 -10L49 -4Z', '#7A1420', '#6E3F22', 1))); }
  function loma(x, y, v) { // v = con niebla
    var a = v ? '#4EA83A' : '#C9A06A', b = v ? '#2F7D28' : '#A67C48', f = v ? [[-66, 26], [-40, 36], [-8, 30], [22, 40], [52, 30], [72, 40], [-22, 48], [40, 50]] : [];
    return D('M' + (x - 92) + ' ' + (y + 60) + 'V' + (y + 6) + 'C' + (x - 60) + ' ' + (y - 34) + ' ' + (x - 40) + ' ' + (y - 30) + ' ' + (x - 14) + ' ' + (y + 6) + 'C' + (x + 14) + ' ' + (y - 44) + ' ' + (x + 50) + ' ' + (y - 40) + ' ' + (x + 92) + ' ' + (y + 10) + 'V' + (y + 60) + 'Z', b) + D('M' + (x - 92) + ' ' + (y + 60) + 'V' + (y + 28) + 'C' + (x - 50) + ' ' + (y + 6) + ' ' + (x - 20) + ' ' + (y + 30) + ' ' + (x + 10) + ' ' + (y + 20) + 'C' + (x + 40) + ' ' + (y + 8) + ' ' + (x + 70) + ' ' + (y + 14) + ' ' + (x + 92) + ' ' + (y + 28) + 'V' + (y + 60) + 'Z', a) + f.map(function (p, i) { return florM(x + p[0], y + p[1], i % 2 ? 6 : 7.5); }).join('') + (v ? '' : D('M' + (x - 60) + ' ' + (y + 34) + 'l10 6l-4 8M' + (x - 10) + ' ' + (y + 38) + 'l12 4l2 9M' + (x + 44) + ' ' + (y + 30) + 'l8 8l-5 8', 0, '#7A5A34', 2.2));
  }
  // 1 literal · 2 inferencial · 3 crítico
  LAM.nivelesleer = function (N) {
    var a = { f: 1, p: 'b', h: 'b', r: 'a' };
    var s = cmDefs() + paneles(3, 176, [OP[1], OP[4], OP[3]], function (k) {
      if (k === 0) return hojaTx(24, 42, 104, 88, 6, { 2: '#FFE36B' }) + lupaM(142, 80, 25, T(142, 85, 'Aa', 19, '#0F6CA6')) + piezas(108, 153, [['lo que dice', 'd']], 14);
      if (k === 1) return persona(52, 100, .66, 1, a) + paraguas(98, 106, .62, 1) + D('M44 134q8 -5 16 0', 0, '#5CCBFF', 3) + flecha('M118 88H138', LI) + punta(144, 88, 0, LI) + C(180, 84, 30, '#0E1024', ' fill-opacity=".45"') + nubeLl(180, 74, .92, 1) + piezas(108, 153, [['lo que se deduce', 'r']], 13);
      return persona(48, 100, .74, 1, { p: 'a', h: 'a', r: 'b' }) + globo(92, 42, 112, 54, 76, 100, '#fff', ['Yo opino…', 'porque…']) + sello(126, 118, 1, 13) + sello(166, 118, 0, 13) + piezas(108, 153, [['lo que opino', 'i']], 14);
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Lo que el texto dice, lo que se deduce y lo que el lector opina');
  };
  // 1 informar · 2 explicar · 3 convencer · 4 entretener
  LAM.intenciones = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[5], OP[3], OP[4]], function (k) {
      if (k === 0) return G('translate(108 86) rotate(-4)', R(-62, -46, 128, 92, 3, '#000', ' fill-opacity=".3"') + R(-64, -48, 128, 92, 3, '#F6F3EA', ' stroke="#8B99BC" stroke-width="1.5"') + R(-56, -41, 112, 17, 2, '#1B2238') + T(0, -28, 'NOTICIAS', 13, '#fff') + D('M-54 -14L-42 -14L-36 -2L-28 -26L-18 14L-10 -14H2', 0, '#E33B3B', 3.4) + D('M12 -16H54M12 -7H54M12 2H54M12 11H40M-54 24H54M-54 33H30', 0, '#8B99BC', 3)) + piezas(108, 153, [['da datos', 'd']], 14);
      if (k === 1) return D('M10 70H92L106 84L92 98H10Z', '#C98A4A', '#6E3F22', 2) + D('M206 58H124L110 84L128 110H206Z', '#8A5A2E', '#3E1606', 2) + D('M14 78H88M14 88H88M130 70H202M124 84H202M130 98H202', 0, '#3E1606', 2, ' stroke-opacity=".45"') + D('M108 60L100 48M112 56V42M118 60L126 48', 0, '#FFD21A', 4, ' class="pulso"') + flecha('M30 120H82', LI) + punta(88, 120, 0, LI) + flecha('M186 124H138', LI) + punta(132, 124, 180, LI) + T(58, 58, '¿por qué?', 14, '#fff') + piezas(108, 153, [['aclara la causa', 'r']], 13);
      if (k === 2) return persona(50, 98, .74, 1, { f: 1, m: 1, p: 'a', h: 'b', r: 'b' }) + D('M86 92L132 66V118L86 102Z', '#FF9600', '#7A4A00', 2) + E(132, 92, 7, 26, '#FFC06B', ' stroke="#7A4A00" stroke-width="2"') + R(78, 90, 10, 14, 3, '#C9D3EE') + ondas(150, 92, 4, 14, '#FFD21A', 1) + piezas(108, 153, [['da razones', 'i']], 14);
      return D('M4 128C40 118 70 120 108 126C150 118 180 120 212 128V136H4Z', '#2A1B4A') + D('M20 126L52 78L74 106L92 84L120 126Z', '#6A4CA6', '#2A1B4A', 1.5) + D('M44 122l8 -14l-6 -8l10 -14', 0, '#FFD21A', 4, ' class="pulso"') + gato(164, 78, .86, '#F2A24A', '#8A4A12') + D('M140 124L134 130M188 124L194 130M164 124V131', 0, '#fff', 3) + C(26, 54, 11, '#FFF2A8') + C(31, 51, 9.5, '#3B2562') + T(96, 58, '¡miau!', 15, '#fff') + piezas(108, 153, [['cuenta algo', 'f']], 14);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Un periódico, dos placas que chocan, un megáfono y un cuento');
  };
  // 1 sinónimo · 2 antónimo · 3 expresión
  LAM.sentidoctx = function (N) {
    function barra(x, h, c) { return R(x - 15, 126 - h, 30, h, 5, c, ' stroke="#fff" stroke-width="1.5"'); }
    var s = cmDefs() + paneles(3, 176, [OP[5], OP[2], OP[3]], function (k) {
      if (k === 0) return D('M18 127H198', 0, '#C9D3EE', 3) + barra(56, 24, '#7BE03A') + barra(160, 24, '#5CCBFF') + T(108, 118, '=', 34, '#fff') + piezas(56, 82, [['modesto', 'r']], 14) + piezas(160, 82, [['pequeño', 'd']], 14) + T(108, 154, 'dicen lo mismo', 16, '#fff');
      if (k === 1) return D('M18 127H198', 0, '#C9D3EE', 3) + barra(50, 20, '#7BE03A') + barra(162, 58, '#FF8DBB') + D('M92 100H124M92 112H124M118 92L98 120', 0, '#fff', 4) + piezas(52, 86, [['modesto', 'r']], 14) + piezas(156, 50, [['importante', 'f']], 13) + T(108, 154, 'dicen lo contrario', 16, '#fff');
      return R(8, 118, 200, 8, 2, '#C9D3EE') + R(14, 46, 8, 80, 3, '#E33B3B') + R(194, 46, 8, 80, 3, '#E33B3B') + D('M18 62H198M18 82H198M18 102H198', 0, '#fff', 3) + persona(56, 92, .62, 1, { p: 'b', h: 'a', r: 'b' }) + D('M96 56C110 44 124 44 138 56', 0, '#FFD21A', 3, ' stroke-dasharray="4 5"') + G('translate(152 88) rotate(14)', D('M-24 -18H22C28 -10 18 0 24 10C28 18 20 22 22 26H-22C-28 18 -18 8 -24 -2C-28 -10 -20 -14 -24 -18Z', '#fff', '#8B99BC', 1.5) + D('M-22 -10H22M-20 18H22', 0, '#1CB0F6', 4)) + T(108, 154, 'tirar la toalla = rendirse', 14.5, '#fff');
    });
    return svg(s + [0, 1, 2].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Modesto y pequeño; modesto e importante; tirar la toalla es rendirse');
  };
  // 1 niega · 2 tergiversa · 3 generaliza · 4 se aparta
  LAM.incompat = function (N) {
    var luna = C(188, 52, 11, '#FFF2A8') + C(193, 49, 9.5, '#14203C');
    var s = cmDefs() + paneles(4, 176, [OP[2], OP[3], OP[4], OP[1]], function (k) {
      if (k === 0) return luna + perroL(76, 98, 1.05, 1) + T(132, 74, 'z', 22, '#fff') + T(148, 60, 'z', 17, '#fff') + sello(170, 104, 0, 14) + piezas(108, 153, [['nunca', 'f']], 15);
      if (k === 1) return perroL(66, 98, 1.02) + D('M132 104H190L182 124H140Z', '#E33B3B', '#7A1420', 2) + E(161, 104, 29, 7, '#8A4A1E', ' stroke="#7A1420" stroke-width="1.5"') + G('translate(161 84) rotate(-20)', R(-14, -4, 28, 8, 3, '#fff') + C(-15, -5, 5.5, '#fff') + C(-15, 5, 5.5, '#fff') + C(15, -5, 5.5, '#fff') + C(15, 5, 5.5, '#fff')) + sello(186, 60, 0, 13) + piezas(108, 153, [['cambia la causa', 'i']], 13);
      if (k === 2) return [[42, 66], [112, 66], [180, 66], [42, 110], [112, 110], [180, 110]].map(function (p) { return perroL(p[0] - 6, p[1], .6); }).join('') + piezas(108, 153, [['todos', 'f']], 15);
      return perroL(62, 98, 1, 0) + G('translate(158 88) rotate(-38)', R(-26, -10, 44, 20, 4, '#E3F8FF', ' stroke="#5C8FC0" stroke-width="2"') + R(-6, -8, 22, 16, 2, '#7BE03A') + D('M18 0H42', 0, '#C9D3EE', 3) + D('M-26 0H-42M-42 -9V9', 0, '#C9D3EE', 4) + D('M-14 -10V-3M-4 -10V-3M6 -10V-3', 0, '#5C8FC0', 1.8)) + piezas(108, 153, [['otro asunto', 'd']], 14);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Cuatro formas de contradecir el texto sobre los perros que ladran');
  };
  LAM.arboltexto = function () {
    var ho = function (x, y, r) { return C(x, y, r, '#3E9A2E', ' stroke="#235A0C" stroke-width="2"') + C(x - r * .3, y - r * .3, r * .5, '#7BD13A', ' fill-opacity=".45"'); };
    return svg(orgFondo(330, '#14506B', '#081C2C', 'at') + D('M2 262H438V312Q438 328 422 328H18Q2 328 2 312Z', '#6E4527') + D('M2 262H438', 0, '#7BD13A', 5) + D('M212 262C206 220 206 190 190 160L120 124M228 262C234 220 234 190 250 160L320 124M220 200V96', 0, '#8A5A2E', 13) + D('M202 264C208 230 208 200 204 170H236C232 200 232 230 238 264Z', '#A66A34', '#5E3A18', 2) + D('M204 262C180 276 160 276 140 292M236 262C260 276 280 276 300 292M220 264V300', 0, '#C98A4A', 8) + ho(104, 112, 44) + ho(336, 112, 44) + ho(220, 78, 50) + piezas(104, 112, [['secundaria', 'd']], 12.5) + piezas(336, 112, [['secundaria', 'd']], 12.5) + piezas(220, 76, [['secundaria', 'd']], 12.5) + piezas(220, 212, [['idea principal', 'r']], 17) + piezas(220, 300, [['tema', 'i']], 19) + G('translate(220 26)', R(-52, -15, 104, 28, 6, '#fff', ' stroke="#0E1024" stroke-width="1.5"') + T(0, 6, 'título', 18, '#0E1024')), 330, 'Árbol del texto: tema en la raíz, idea principal en el tronco, ideas secundarias en las ramas y título arriba');
  };
  LAM.sombreros = function () {
    function som(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-20 0C-22 -30 -12 -36 0 -28C12 -36 22 -30 20 0Z', c, '#3E1606', 2) + E(0, 1, 40, 8, c, ' stroke="#3E1606" stroke-width="2"') + D('M-20 -5C-10 0 10 0 20 -5', 0, '#3E1606', 5)); }
    var a = { p: 'a', h: 'a', r: 'b' }, b = { f: 1, p: 'b', h: 'b', r: 'a' };
    return svg(cmDefs() + orgFondo(250, '#6B4212', '#1E1206', 'so') + D('M150 24V226M290 24V226', 0, '#C9A06A', 2, ' stroke-dasharray="6 6"') + persona(76, 124, .9, 1, a) + som(76, 104, 1.6, '#E9C48A') + persona(220, 124, .9, 1, b) + som(220, 82, .4, '#E9C48A') + persona(364, 124, .9, -1, a) + som(364, 96, .86, '#E9C48A') + sello(130, 56, 0, 13) + sello(270, 56, 0, 13) + sello(414, 56, 1, 13) + piezas(76, 212, [['muy amplio', 'f']], 14.5) + piezas(220, 212, [['muy específico', 'f']], 11.5) + piezas(364, 212, [['justo', 'r']], 17), 250, 'Tres sombreros: uno enorme, uno diminuto y uno justo');
  };
  LAM.pistas = function () {
    return svg(orgFondo(240, '#4A2C78', '#150C26', 'pi') + G('translate(74 92)', D('M-40 -12H34V22C34 36 20 40 -4 40C-28 40 -40 36 -40 22Z', '#2A3050', '#C9D3EE', 2) + D('M34 0H62', 0, '#C9D3EE', 8) + E(-3, -12, 37, 7, '#0E1024', ' stroke="#C9D3EE" stroke-width="2"') + D('M-20 -26q-8 -9 0 -18M-2 -26q-8 -9 0 -18M16 -26q-8 -9 0 -18', 0, '#8B99BC', 5, ' class="pulso"')) + T(152, 104, '+', 34, '#fff') + G('translate(216 92)', D('M0 40C-26 40 -30 16 -18 0C-14 -14 -12 -26 0 -40C12 -26 14 -14 18 0C30 16 26 40 0 40Z', '#8B99BC', '#E9EDF8', 2, ' fill-opacity=".5"') + T(0, 22, '¿olor?', 15, '#fff')) + flecha('M262 92H296', LI) + punta(304, 92, 0, LI) + foco2(366, 80, 1) + piezas(74, 168, [['olla negra', 'd']], 14.5) + piezas(212, 168, [['a quemado', 'd']], 14.5) + piezas(364, 168, [['se quemó', 'r']], 15) + T(144, 218, 'pistas', 19, '#5CCBFF') + T(364, 218, 'conclusión', 19, LI), 240, 'Olla negra más olor a quemado: se quemó la comida');
  };
  LAM.extrapola = function () {
    return svg('<defs><clipPath id="exA"><rect x="18" y="52" width="184" height="130" rx="14"/></clipPath><clipPath id="exB"><rect x="238" y="52" width="184" height="130" rx="14"/></clipPath></defs>' + orgFondo(250, '#14506B', '#081C2C', 'ex') + T(110, 38, 'con niebla', 19, LI) + T(330, 38, 'si no hubiera', 19, '#FFB54A') + '<g clip-path="url(#exA)">' + D('M18 52H202V182H18Z', '#8FB4CC') + loma(110, 122, 1) + '<g class="pulso">' + E(62, 92, 50, 9, '#fff', ' fill-opacity=".75"') + E(150, 80, 54, 9, '#fff', ' fill-opacity=".7"') + E(104, 108, 44, 7, '#fff', ' fill-opacity=".6"') + '</g></g>' + '<g clip-path="url(#exB)">' + D('M238 52H422V182H238Z', '#8FD3F2') + C(388, 80, 15, '#FFD21A') + loma(330, 122, 0) + '</g>' + [32, 252].map(function (x) { return D('M' + x + ' 52H' + (x + 156) + 'q14 0 14 14V168q0 14 -14 14H' + x + 'q-14 0 -14 -14V66q0 -14 14 -14Z', 0, '#fff', 2.5); }).join('') + flecha('M206 118H226', '#FFD21A') + punta(231, 118, 0, '#FFD21A') + piezas(110, 214, [['hay flores', 'r']], 17) + piezas(330, 214, [['no habría', 'i']], 17), 250, 'Lachay verde con niebla y seco sin ella');
  };
  LAM.subrayado = function () {
    return svg(orgFondo(290, '#23551F', '#0A180A', 'su') + R(35, 25, 250, 246, 8, '#000', ' fill-opacity=".3"') + R(30, 20, 250, 246, 8, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M48 46H262M48 66H262M48 86H170M48 166H262M48 186H262M48 206H262M48 226H150', 0, '#C3CCE0', 5) + R(42, 100, 118, 24, 5, '#FFC06B') + T(101, 118, 'Sin embargo', 17, '#1B2238') + R(164, 100, 104, 24, 5, '#C6F08A') + T(216, 118, 'guarda grasa', 14.5, '#1B2238') + R(42, 128, 226, 22, 5, '#C6F08A') + T(155, 145, 'que usa como reserva', 17, '#1B2238') + G('translate(262 232) rotate(-38)', R(-10, -62, 20, 50, 4, '#7BE03A', ' stroke="#235A0C" stroke-width="2"') + R(-10, -22, 20, 10, 0, '#235A0C') + D('M-7 -12H7L4 0H-2Z', '#C6F08A', '#235A0C', 1.5)) + D('M150 98C150 60 280 60 316 60', 0, '#FFB54A', 3, ' stroke-dasharray="5 5"') + D('M270 138H316', 0, LI, 3, ' stroke-dasharray="5 5"') + piezas(372, 60, [['conector', 'i']], 14.5) + piezas(372, 130, [['idea', 'r']], 16) + piezas(372, 164, [['principal', 'r']], 14.5), 290, 'Hoja con el conector y la idea principal subrayados');
  };
  LAM.titulojusto = function () {
    return svg('<defs><clipPath id="tjA"><rect x="100" y="16" width="240" height="118" rx="14"/></clipPath></defs>' + orgFondo(330, '#14506B', '#081C2C', 'tj') + '<g clip-path="url(#tjA)">' + D('M100 16H340V134H100Z', '#8FB4CC') + G('translate(220 74) scale(1.32 1)', loma(0, 0, 1)) + E(150, 46, 60, 9, '#fff', ' fill-opacity=".75"') + E(282, 34, 62, 9, '#fff', ' fill-opacity=".7"') + '</g>' + D('M114 16H326q14 0 14 14V120q0 14 -14 14H114q-14 0 -14 -14V30q0 -14 14 -14Z', 0, '#fff', 2.5) + [['La naturaleza del Perú', 0], ['Las hojas mojadas', 0], ['El turismo en Huacho', 0], ['Lachay: un oasis de niebla', 1]].map(function (o, i) { var y = 150 + i * 42; return D('M36 ' + y + 'H346q10 0 10 10V' + (y + 24) + 'q0 10 -10 10H36q-10 0 -10 -10V' + (y + 10) + 'q0 -10 10 -10Z', o[1] ? '#C6F08A' : '#FFFFFF', o[1] ? '#235A0C' : '#8B99BC', 2) + T(191, y + 23, o[0], 19, '#1B2238') + sello(390, y + 17, o[1], 15); }).join(''), 330, 'Paisaje de Lachay y cuatro títulos: solo uno calza');
  };
  LAM.temajusto = function () {
    return svg(orgFondo(300, '#6B4212', '#1E1206', 'tm') + C(160, 150, 130, '#8A5A2E', ' stroke="#FFB54A" stroke-width="3"') + C(160, 172, 92, '#4E7A22', ' stroke="#C6E000" stroke-width="4"') + C(160, 214, 36, '#6B2348', ' stroke="#FF8DBB" stroke-width="3"') + G('translate(160 134)', D('M-40 2C-42 -20 -18 -30 4 -28C28 -28 44 -14 40 6C36 24 14 28 -8 26C-28 26 -38 18 -40 2Z', '#FFD21A', '#9A5E00', 2.5) + E(-14, -12, 12, 6, '#FFF2A8', ' fill-opacity=".8"') + [[-18, 8], [8, -8], [20, 10], [-2, 14]].map(function (p) { return E(p[0], p[1], 3.4, 2.2, '#9A5E00'); }).join('')) + G('translate(160 214)', D('M-18 6C-10 -14 12 -16 20 -4C12 -4 4 0 0 10C-6 14 -14 12 -18 6Z', '#E0B060', '#6E4218', 2)) + D('M224 40L286 40M250 160H286M196 222L286 252', 0, '#fff', 2.5, ' stroke-dasharray="5 5"') + piezas(360, 40, [['los tubérculos', 'i']], 15) + piezas(360, 160, [['papa amarilla', 'r']], 15.5) + piezas(360, 252, [['su cáscara', 'f']], 16) + T(360, 74, 'muy amplio', 17, '#fff') + T(360, 194, '¡justo!', 19, LI) + T(360, 285, 'muy específico', 17, '#fff'), 300, 'Tres círculos: los tubérculos, la papa amarilla y su cáscara');
  };
  LAM.explimpli = function () {
    return svg(orgFondo(280, '#4A2C78', '#150C26', 'ei') + D('M220 22V258', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + hojaTx(44, 58, 132, 128, 6, { 0: '#C6F08A' }) + G('translate(170 69) rotate(68)', R(-8, -40, 16, 32, 3, '#7BE03A', ' stroke="#235A0C" stroke-width="2"') + D('M-5 -8H5L2 2H-2Z', '#C6F08A', '#235A0C', 1.5)) + hojaTx(250, 116, 100, 84, 4) + D('M352 126C372 122 382 112 386 100', 0, '#FFD21A', 3, ' stroke-dasharray="3 7"') + foco2(384, 62, 1) + T(110, 40, 'está escrita', 18, '#fff') + T(296, 40, 'la deduces', 18, '#fff') + piezas(110, 232, [['explícita', 'r']], 20) + piezas(330, 232, [['implícita', 'i']], 20), 280, 'Idea subrayada en la hoja e idea que nace en la mente');
  };
  LAM.cantidades = function () {
    var fila = function (y, n, c) { var s = '', i; for (i = 0; i < 8; i++) { var x = 170 + i * 33, f = i < n ? c : '#4A5576'; s += D('M' + (x - 12) + ' ' + (y + 24) + 'C' + (x - 12) + ' ' + (y + 4) + ' ' + (x + 12) + ' ' + (y + 4) + ' ' + (x + 12) + ' ' + (y + 24) + 'Z', f) + C(x, y - 6, 9, f); } return s; };
    return svg(orgFondo(270, '#14506B', '#081C2C', 'cn') + fila(48, 2, '#5CCBFF') + fila(130, 6, '#FFB54A') + fila(212, 8, '#C6E000') + piezas(80, 54, [['algunos', 'd']], 18) + piezas(80, 136, [['la mayoría', 'i']], 16) + piezas(80, 218, [['todos', 'r']], 20) + D('M24 92H416M24 174H416', 0, '#8B99BC', 1.5, ' stroke-dasharray="5 6"'), 270, 'Filas de personas: algunas, la mayoría y todas');
  };
  LAM.verbosinf = function () {
    return svg(orgFondo(230, '#23551F', '#0A180A', 'vi') + [['infiere', 40], ['deduce', 90], ['colige', 140], ['concluye', 190]].map(function (o) { return piezas(90, o[1], [[o[0], 'd']], 18) + flecha('M156 ' + o[1] + 'L256 ' + (o[1] * .3 + 74), LI); }).join('') + punta(268, 108, 0, LI) + foco2(340, 88, 1) + piezas(340, 164, [['conclusión', 'r']], 19), 230, 'Inferir, deducir, colegir y concluir llevan a una conclusión');
  };
  LAM.ratonera = function () {
    return svg(orgFondo(300, '#6B2348', '#1D0A16', 'ra') + E(220, 246, 170, 14, '#000', ' fill-opacity=".35"') + D('M60 206L110 160H372L396 206Z', '#C98A4A', '#5E3A18', 3) + D('M60 206H396V232H60Z', '#8A5A2E', '#5E3A18', 3) + D('M92 192H380M112 174H366', 0, '#8A5A2E', 2.5) + D('M132 186C120 110 128 62 160 46H262C292 62 296 110 286 186', 0, '#C9D3EE', 7) + D('M132 186H286', 0, '#8B99BC', 7) + [150, 176, 242, 268].map(function (x) { return C(x, 186, 9, 'none', ' stroke="#E9EDF8" stroke-width="4"'); }).join('') + G('translate(210 130) rotate(-6)', D('M-62 -34H62q7 0 7 7V27q0 7 -7 7H-62q-7 0 -7 -7V-27q0 -7 7 -7Z', '#FFE36B', '#9A5E00', 3) + T(0, -6, 'opción', 21, '#1B2238') + T(0, 18, 'bonita', 21, '#1B2238')) + D('M296 96l8 -16M308 116l18 -8M126 84l-14 -10', 0, '#FFD21A', 4, ' class="pulso"') + G('translate(362 138)', E(0, 30, 24, 4, '#000', ' fill-opacity=".3"') + D('M22 20C44 26 46 4 34 -4', 0, '#FF9CC8', 4) + D('M-26 14C-22 -12 24 -20 26 16C26 28 -10 28 -26 14Z', '#C9D3EE', '#4E5A7A', 2) + C(-4, -10, 9, '#FF9CC8', ' stroke="#4E5A7A" stroke-width="2"') + C(-15, 6, 2.6, '#1B1426') + C(-27, 14, 3, '#FF5FA2')) + T(220, 276, '¿tiene una línea que la apoye?', 20, '#fff'), 300, 'Una opción bonita sobre una ratonera y un ratón que la mira');
  };
  // ---- Comprensión de textos II (Razonamiento Verbal) ----
  function caraT(x, y, r, c, t) { // t: neutra, burla, enojo, alegre, triste
    var o = t === 'burla' ? D('M' + (x - r * .55) + ' ' + (y - r * .22) + 'h' + r * .4, 0, '#1B1426', 3.5) + C(x + r * .34, y - r * .2, r * .13, '#1B1426') + D('M' + (x + r * .1) + ' ' + (y - r * .55) + 'q' + r * .25 + ' ' + (-r * .22) + ' ' + r * .5 + ' 0', 0, '#1B1426', 3) : C(x - r * .34, y - r * .15, r * .13, '#1B1426') + C(x + r * .34, y - r * .15, r * .13, '#1B1426');
    var b = { neutra: 'M-.35 .4H.35', burla: 'M-.4 .38Q.15 .6 .5 .15', enojo: 'M-.38 .55Q0 .2 .38 .55', alegre: 'M-.45 .22Q0 .8 .45 .22', triste: 'M-.32 .52Q0 .28 .32 .52' }[t].replace(/-?\d*\.?\d+/g, function (n) { return Math.round(n * r * 10) / 10; });
    return C(x, y, r, c, ' stroke="#0E1024" stroke-width="2"') + o + G('translate(' + x + ' ' + y + ')', D(b, 0, '#1B1426', 3.5)) + (t === 'enojo' ? D('M' + (x - r * .6) + ' ' + (y - r * .55) + 'L' + (x - r * .15) + ' ' + (y - r * .35) + 'M' + (x + r * .6) + ' ' + (y - r * .55) + 'L' + (x + r * .15) + ' ' + (y - r * .35), 0, '#1B1426', 3.5) : '') + (t === 'triste' ? D('M' + (x + r * .34) + ' ' + (y + r * .08) + 'q' + r * .16 + ' ' + r * .24 + ' 0 ' + r * .3 + 'q' + (-r * .16) + ' ' + (-r * .06) + ' 0 ' + (-r * .3) + 'Z', '#1CB0F6') : '');
  }
  // 1 científico · 2 humanístico · 3 literario · 4 filosófico
  LAM.contenidotx = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[3], OP[4], OP[5]], function (k) {
      if (k === 0) return D('M24 132C60 118 150 118 192 132', 0, '#235A0C', 9) + G('translate(82 98)', E(2, 28, 44, 6, '#000', ' fill-opacity=".3"') + D('M-34 24C-52 22 -48 0 -32 4M34 24C52 22 50 0 32 4', 0, '#D9A400', 9) + D('M-32 22C-36 -4 -20 -22 0 -22C22 -22 38 -4 32 22C20 30 -20 30 -32 22Z', '#FFD21A', '#9A5E00', 2) + C(-17, -20, 10, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + C(17, -20, 10, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + C(-17, -21, 5.5, '#1B1426') + C(17, -21, 5.5, '#1B1426') + C(-15, -23, 1.8, '#fff') + C(19, -23, 1.8, '#fff') + D('M-16 2Q0 14 16 2', 0, '#9A5E00', 3)) + G('translate(164 82)', D('M-9 -36H9M-6 -36V-10L-26 26C-28 34 -24 38 -18 38H18C24 38 28 34 26 26L6 -10V-36', '#E3F8FF', '#5C8FC0', 3) + D('M-17 12H17L24 27C25 33 22 35 18 35H-18C-22 35 -25 33 -24 27Z', '#7BE03A') + C(-6, 24, 4, '#E9FFD2') + C(8, 19, 3, '#E9FFD2')) + piezas(108, 153, [['naturaleza', 'r']], 14);
      if (k === 1) return G('translate(66 90)', R(-40, 42, 80, 8, 2, '#E9E2CF') + R(-34, 34, 68, 8, 2, '#D6CBAE') + D('M-36 -26L0 -48L36 -26Z', '#F6F0DE', '#A08D5E', 2) + R(-36, -26, 72, 7, 1, '#D6CBAE') + [-26, -5, 16].map(function (x) { return R(x, -19, 11, 53, 2, '#F6F0DE', ' stroke="#A08D5E" stroke-width="1.5"') + D('M' + (x + 5.5) + ' -14V30', 0, '#C9BB94', 2); }).join('')) + G('translate(158 92)', D('M-34 -34C-12 -26 12 -26 34 -34C38 4 24 38 0 44C-24 38 -38 4 -34 -34Z', '#FFC06B', '#7A4A00', 2.5) + D('M-22 -14Q-14 -6 -6 -12M6 -12Q14 -6 22 -14', 0, '#3E1606', 4) + D('M-18 26C-10 8 10 8 18 26C8 20 -8 20 -18 26Z', '#3E1606')) + piezas(108, 153, [['ser humano', 'i']], 14);
      if (k === 2) return C(158, 72, 30, '#FFF2A8') + C(150, 66, 4, '#E9D77A') + C(166, 80, 5.5, '#E9D77A') + D('M118 128C130 118 142 138 154 128S178 118 198 128M124 116C136 106 148 126 160 116S180 108 194 116', 0, '#5CCBFF', 4) + G('translate(64 92)', R(-38, -48, 76, 94, 4, '#F6F0DE', ' stroke="#A08D5E" stroke-width="2"') + D('M-26 -32H18M-26 -20H8M-26 -8H22M-26 8H14M-26 20H20M-26 32H4', 0, '#8A6A3A', 3)) + D('M88 128C98 96 116 66 134 46C108 54 90 82 84 118Z', '#FF8DBB', '#7A1440', 2) + D('M82 134C92 104 108 78 128 52', 0, '#fff', 2) + piezas(108, 153, [['belleza', 'f']], 14);
      return persona(60, 98, .76, 1, { p: 'a', h: 'b', r: 'a' }) + D('M48 118C62 116 72 112 74 104', 0, '#C58A5E', 8) + C(104, 92, 4, '#fff') + C(114, 82, 6, '#fff') + D('M124 72C116 50 142 40 152 50C164 36 190 44 188 60C206 66 202 92 184 92H138C120 92 114 80 124 72Z', '#fff', '#8B99BC', 2) + T(160, 82, '¿?', 32, '#4A2C78') + T(158, 124, '¿qué es el bien?', 13, '#fff') + piezas(108, 153, [['preguntas', 'd']], 14);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Una rana y un matraz, un templo y una máscara, la luna y un poema, una persona que se pregunta');
  };
  // 1 analizante · 2 sintetizante · 3 encuadrado · 4 sintetizante-analizante · 5 paralelo
  LAM.ubicaidea = function (N) {
    var v = '#C6F08A', a = '#8B99BC', al = ' stroke="#fff" stroke-width="2"';
    var arr = function (y) { return D('M124 ' + y + 'H188L156 ' + (y + 46) + 'Z', '#5B7BC0', '#fff', 2) + D('M124 ' + y + 'H188L178 ' + (y + 14) + 'H134Z', v); };
    var aba = function (y) { return D('M124 ' + (y + 46) + 'H188L156 ' + y + 'Z', '#5B7BC0', '#fff', 2) + D('M124 ' + (y + 46) + 'H188L178 ' + (y + 32) + 'H134Z', v); };
    var s = cmDefs() + paneles(5, 176, [OP[0], OP[1], OP[2], OP[3], OP[4]], function (k) {
      var h = hojaTx(20, 42, 88, 94, 5, [{ 0: v }, { 4: v }, { 0: v, 4: v }, { 2: v }, { 0: '#BDEBFF', 2: '#FFE36B', 4: '#FFC2DA' }][k]);
      if (k === 0) h += D('M122 50H192L157 130Z', '#5B7BC0', '#fff', 2) + D('M122 50H192L182 73H132Z', v);
      if (k === 1) h += D('M122 130H192L157 50Z', '#5B7BC0', '#fff', 2) + D('M122 130H192L182 107H132Z', v);
      if (k === 2) h += arr(44) + aba(90);
      if (k === 3) h += D('M157 44L194 90L157 136L120 90Z', '#5B7BC0', '#fff', 2) + D('M129 79H185L194 90L185 101H129L120 90Z', v);
      if (k === 4) h += [['#5CCBFF', 122], ['#FFD21A', 148], ['#FF8DBB', 174]].map(function (p) { return R(p[1], 48, 18, 84, 4, p[0], al); }).join('');
      return h + piezas(108, 153, [[['al inicio', 'al final', 'inicio y final', 'en el medio', 'todas iguales'][k], ['r', 'd', 'f', 'i', 'd'][k]]], 14);
    });
    return svg(s + [0, 1, 2, 3, 4].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Cinco hojas con la idea principal al inicio, al final, en ambos, en el medio o repartida');
  };
  // 1 autoridad · 2 datos · 3 ejemplo · 4 analogía
  LAM.argumentos = function (N) {
    var s = cmDefs() + paneles(4, 176, [OP[1], OP[5], OP[3], OP[4]], function (k) {
      if (k === 0) return persona(64, 98, .8, 1, { f: 1, p: 'b', h: 'a', r: 'b' }) + D('M50 122C48 138 58 146 66 140M80 122V132', 0, '#E9EDF8', 3.5) + C(80, 136, 5, '#C9D3EE', ' stroke="#0E1024" stroke-width="1.5"') + globo(108, 44, 96, 50, 92, 98, '#fff', ['Duerme', '8 horas']) + G('translate(158 118)', C(0, 0, 15, '#E33B3B', ' stroke="#fff" stroke-width="2.5"') + D('M0 -8V8M-8 0H8', 0, '#fff', 5)) + piezas(108, 153, [['un experto', 'd']], 14);
      if (k === 1) return D('M30 46V132H190', 0, '#fff', 3) + R(52, 60, 42, 70, 4, '#7BE03A', ' stroke="#fff" stroke-width="2"') + R(120, 118, 42, 12, 3, '#FF8DBB', ' stroke="#fff" stroke-width="2"') + T(73, 100, '18', 24, '#13322C') + T(141, 111, '2', 24, '#FF8DBB') + piezas(108, 153, [['18 de 20', 'r']], 14);
      if (k === 2) return persona(64, 98, .78, 1, { f: 1, m: 1, p: 'a', h: 'b', r: 'a' }) + G('translate(152 88) rotate(6)', R(-32, -42, 66, 84, 4, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M-22 -26H-2M-22 -12H22M-22 2H22M-22 16H12', 0, '#A9B4CE', 3) + T(16, -18, '20', 22, '#E33B3B')) + sello(182, 126, 1, 12) + piezas(108, 153, [['un caso', 'i']], 14);
      return G('translate(56 88)', D('M-36 6C-44 -14 -28 -34 -8 -32C4 -42 32 -34 32 -12C44 -2 36 20 20 22C12 34 -14 34 -20 24C-34 24 -40 16 -36 6Z', '#FF9CC8', '#A33A6A', 2.5) + D('M-24 -8C-14 -18 -6 -6 -14 2M0 -24C-2 -10 12 -14 14 -4M-14 16C-4 6 6 20 18 8M4 0C8 6 2 10 -4 6', 0, '#A33A6A', 3)) + T(108, 98, '=', 34, '#fff') + G('translate(162 88)', R(-24, -44, 48, 88, 8, '#0B0E1C', ' stroke="#C9D3EE" stroke-width="2.5"') + R(-19, -35, 38, 68, 3, '#E9F1FF') + R(-12, -12, 22, 14, 3, '#fff', ' stroke="#1B2238" stroke-width="2.5"') + R(11, -8, 4, 6, 1, '#1B2238') + R(-10, -10, 5, 10, 1, '#E33B3B', ' class="pulso"')) + piezas(108, 153, [['se parece a', 'f']], 14);
    });
    return svg(s + [0, 1, 2, 3].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 366, 'Una doctora, un gráfico, una alumna con veinte y un cerebro como un celular sin batería');
  };
  // 1 lista · 2 tabla · 3 gráfico · 4 mapa · 5 infografía · 6 aviso
  LAM.discontinuos = function (N) {
    var hj = function (d) { return R(41, 45, 140, 94, 6, '#000', ' fill-opacity=".3"') + R(38, 41, 140, 94, 6, '#fff', ' stroke="#8B99BC" stroke-width="2"') + d; };
    var s = cmDefs() + paneles(6, 176, [OP[0], OP[1], OP[2], OP[5], OP[4], OP[3]], function (k) {
      var h = '', f = [['por elementos', 'r'], ['fila y columna', 'd'], ['cantidades', 'f'], ['lugares', 'r'], ['imagen y texto', 'd'], ['te pide algo', 'i']][k];
      if (k === 0) h = hj(T(108, 61, 'ÚTILES', 16, '#1B2238') + ['lápiz', 'borrador', 'cuaderno'].map(function (t, i) { var y = 82 + i * 20; return R(54, y - 11, 12, 12, 2, '#fff', ' stroke="#235A0C" stroke-width="2"') + (i < 2 ? D('M56 ' + (y - 5) + 'l3 4l7 -9', 0, '#16A82B', 3) : '') + T(76, y, t, 15, '#1B2238', 'start'); }).join(''));
      if (k === 1) h = hj(R(39, 42, 138, 24, 5, '#0F6CA6') + R(84, 66, 47, 22, 0, '#C6F08A') + D('M84 42V134M131 42V134M39 66H177M39 88H177M39 111H177', 0, '#8B99BC', 2) + T(107, 59, 'lun', 15, '#fff') + T(154, 59, 'mar', 15, '#fff') + T(61, 83, '8:00', 14, '#1B2238') + T(61, 105, '9:00', 14, '#1B2238') + T(61, 128, '10:00', 14, '#1B2238') + T(107, 83, 'RV', 15, '#1B2238') + T(154, 83, 'Bio', 14, '#1B2238') + T(107, 105, 'Álg', 14, '#1B2238') + T(154, 105, 'RV', 14, '#1B2238') + T(107, 128, 'Len', 14, '#1B2238') + T(154, 128, 'Fís', 14, '#1B2238'));
      if (k === 2) h = hj(D('M56 52V122H168', 0, '#1B2238', 3) + R(66, 92, 20, 29, 2, '#1CB0F6') + R(96, 62, 20, 59, 2, '#16A82B') + R(126, 78, 20, 43, 2, '#FF9600') + T(76, 86, '30', 14, '#1B2238') + T(106, 57, '60', 14, '#1B2238') + T(136, 73, '45', 14, '#1B2238'));
      if (k === 3) h = hj(D('M39 47Q39 42 44 42H88C76 62 96 82 86 104C80 116 88 126 86 134H44Q39 134 39 129Z', '#8FD3F2') + D('M104 58C122 72 100 88 122 100S142 112 152 116', 0, '#E33B3B', 4, ' stroke-dasharray="7 6"') + C(104, 58, 6, '#16A82B', ' stroke="#fff" stroke-width="2"') + D('M152 118C140 104 144 94 152 94S164 104 152 118Z', '#E33B3B', '#fff', 1.5) + T(114, 58, 'Huacho', 14, '#1B2238', 'start') + T(146, 131, 'Lima', 14, '#1B2238', 'end'));
      if (k === 4) h = hj(R(39, 42, 138, 22, 5, '#4A2C78') + T(108, 58, 'Lávate las manos', 13, '#fff') + [62, 108, 154].map(function (x, i) { return C(x, 88, 17, ['#BDEBFF', '#FFE36B', '#C6F08A'][i], ' stroke="#1B2238" stroke-width="1.5"') + T(x, 126, ['moja', 'frota', 'seca'][i], 13.5, '#1B2238'); }).join('') + D('M62 76C54 88 54 98 62 98S70 88 62 76Z', '#1CB0F6') + C(103, 90, 6, '#fff', ' stroke="#9A5E00" stroke-width="1.5"') + C(113, 86, 7, '#fff', ' stroke="#9A5E00" stroke-width="1.5"') + C(112, 95, 4, '#fff', ' stroke="#9A5E00" stroke-width="1.5"') + R(146, 79, 16, 19, 2, '#fff', ' stroke="#235A0C" stroke-width="2"') + D('M146 85H162', 0, '#16A82B', 3) + D('M81 88H88M127 88H134', 0, '#1B2238', 3));
      if (k === 5) h = hj(R(39, 42, 138, 92, 5, '#FFD21A') + T(108, 66, '¡VACÚNATE!', 18, '#1B2238') + G('translate(108 86) rotate(-14)', R(-24, -8, 42, 16, 3, '#E3F8FF', ' stroke="#1B2238" stroke-width="2"') + R(-10, -6, 24, 12, 2, '#16A82B') + D('M18 0H36M-24 0H-36M-36 -8V8', 0, '#1B2238', 3)) + T(108, 124, 'sábado, 9 a. m.', 14, '#1B2238'));
      return h + piezas(108, 155, [f], 13);
    });
    return svg(s + [0, 1, 2, 3, 4, 5].map(function (k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), 548, 'Lista de útiles, horario, gráfico de barras, mapa de ruta, infografía y afiche');
  };
  LAM.tresojos = function () {
    return svg(orgFondo(290, '#14506B', '#081C2C', 'to') + hojaTx(158, 86, 124, 138, 7, { 0: '#C6F08A' }) + [[78, 62, 'd', '¿de qué área?', 'científico', '#5CCBFF', 'M106 82L150 112'], [362, 62, 'i', '¿dónde va la idea?', 'analizante', '#FFD21A', 'M334 82L290 96'], [78, 206, 'f', '¿cómo está escrito?', 'expositivo', '#FF8DBB', 'M124 190L150 176'], [362, 206, 'r', '¿cómo se ve?', 'continuo', '#C6E000', 'M316 190L290 176']].map(function (o) { return flecha(o[6], o[5]) + D('M' + (o[0] - 24) + ' ' + (o[1] - 4) + 'Q' + o[0] + ' ' + (o[1] - 30) + ' ' + (o[0] + 24) + ' ' + (o[1] - 4) + 'Q' + o[0] + ' ' + (o[1] + 20) + ' ' + (o[0] - 24) + ' ' + (o[1] - 4) + 'Z', '#fff', '#0E1024', 2) + C(o[0], o[1] - 5, 9, o[5]) + C(o[0], o[1] - 5, 4, '#1B1426') + piezas(o[0], o[1] + 34, [[o[4], o[2]]], 16) + T(o[0] < 220 ? 12 : 428, o[1] + 68, o[3], 14, '#fff', o[0] < 220 ? 'start' : 'end'); }).join(''), 290, 'Un texto visto desde cuatro criterios');
  };
  LAM.lineacuento = function () {
    return svg(orgFondo(280, '#4A2C78', '#150C26', 'lc') + D('M20 226C100 222 150 200 206 92C216 74 228 74 238 92C290 196 340 222 420 226V256H20Z', '#6A4CA6', '#C9B6F2', 3) + D('M52 210C120 206 160 160 196 92', 0, '#FFD21A', 4, ' stroke-dasharray="7 8"') + punta(199, 85, -64, '#FFD21A') + D('M248 90C284 160 320 204 384 210', 0, '#5CCBFF', 4, ' stroke-dasharray="7 8"') + punta(390, 210, 4, '#5CCBFF') + G('translate(66 178)', R(-22, -14, 44, 32, 2, '#E9C48A', ' stroke="#6E3F22" stroke-width="2"') + D('M-28 -12L0 -34L28 -12Z', '#E33B3B', '#7A1420', 2) + R(-7, 2, 14, 16, 1, '#6E3F22')) + G('translate(222 48)', D('M4 -28L-14 4H0L-6 28L16 -8H2Z', '#FFD21A', '#7A4A00', 2.5, ' class="pulso"')) + G('translate(372 176)', D('M-36 20V-4Q0 -28 36 -4V20', 0, '#C98A4A', 7) + D('M-36 4H36M-18 -10V4M0 -14V4M18 -10V4', 0, '#C98A4A', 5)) + piezas(72, 244, [['inicio', 'r']], 18) + piezas(222, 140, [['nudo', 'i']], 20) + piezas(366, 244, [['desenlace', 'd']], 17), 280, 'Montaña del cuento: inicio, nudo en la cima y desenlace');
  };
  LAM.retratogato = function () {
    return svg(orgFondo(270, '#6B4212', '#1E1206', 'rg') + G('translate(220 140)', D('M-84 -98H84q8 0 8 8V90q0 8 -8 8H-84q-8 0 -8 -8V-90q0 -8 8 -8Z', '#FFF6DF', '#C98A4A', 9)) + gato(220, 148, 1.75, '#F2A24A', '#8A4A12') + [['pelo naranja', 'i', 66, 62, 'M118 74L186 106'], ['bigotes largos', 'd', 76, 128, 'M130 134L172 134'], ['ojos negros', 'r', 370, 84, 'M318 94L240 116'], ['cola curva', 'f', 372, 176, 'M324 176L288 174']].map(function (o) { return D(o[4], 0, '#0E1024', 3) + piezas(o[2], o[3], [[o[0], o[1]]], 14.5); }).join(''), 270, 'Un gato en un cuadro con sus rasgos señalados');
  };
  LAM.trespisos = function () {
    return svg(orgFondo(280, '#23551F', '#0A180A', 'tp') + hojaTx(34, 24, 150, 58, 3, { 0: '#C6F08A' }) + hojaTx(34, 96, 150, 92, 6) + hojaTx(34, 202, 150, 54, 3, { 2: '#FFE36B' }) + [[53, 'introducción', 'r', 'presenta el tema'], [142, 'desarrollo', 'd', 'datos, causas, ejemplos'], [229, 'conclusión', 'i', 'cierra o resume']].map(function (o) { return flecha('M192 ' + o[0] + 'H214', '#fff') + punta(220, o[0], 0, '#fff') + piezas(320, o[0] - 12, [[o[1], o[2]]], 17) + T(320, o[0] + 24, o[3], 16, '#fff'); }).join(''), 280, 'Introducción, desarrollo y conclusión');
  };
  LAM.pasosreceta = function () {
    var vaso = function (x, y, n, hi) { return G('translate(' + x + ' ' + y + ')', D('M-24 -34H24L18 36H-18Z', '#E3F8FF', '#5C8FC0', 3, ' fill-opacity=".9"') + (n ? D('M-22 -14H22L17 33H-17Z', '#E9FF8A') : '') + (hi ? D('M-13 -10l12 -4l4 11l-12 4ZM4 6l11 2l-2 11l-11 -2Z', '#fff', '#8FD3F2', 1.5) + D('M10 -52L-2 28', 0, '#E33B3B', 5) : '')); };
    var li = function (x, y, r) { return C(x, y, r, '#7BD13A', ' stroke="#235A0C" stroke-width="2"') + C(x, y, r * .7, '#E9FF8A') + D('M' + (x - r * .6) + ' ' + y + 'h' + r * 1.2 + 'M' + x + ' ' + (y - r * .6) + 'v' + r * 1.2, 0, '#7BD13A', 2); };
    return svg(orgFondo(250, '#14506B', '#081C2C', 'pr') + li(48, 88, 17) + li(80, 106, 17) + G('translate(56 136)', D('M-14 -10l14 -5l5 14l-14 5Z', '#fff', '#8FD3F2', 2)) + flecha('M108 104H124', LI) + punta(130, 104, 0, LI) + G('translate(172 60) rotate(20)', D('M-18 0A18 18 0 0 0 18 0Z', '#7BD13A', '#235A0C', 2)) + D('M170 80V92M178 78V88', 0, '#E9FF8A', 4, ' class="pulso"') + vaso(172, 128, 1) + flecha('M206 104H224', LI) + punta(230, 104, 0, LI) + vaso(270, 120, 1, 1) + flecha('M304 104H322', LI) + punta(328, 104, 0, LI) + persona(382, 100, .8, -1, { f: 1, m: 1, p: 'a', h: 'a', r: 'a' }) + T(66, 38, 'necesitas', 17, '#fff') + piezas(66, 200, [['materiales', 'd']], 14) + piezas(172, 200, [['1. exprime', 'i']], 13) + piezas(275, 200, [['2. enfría', 'i']], 13.5) + piezas(382, 200, [['resultado', 'r']], 14), 250, 'Limones y hielo, exprimir, enfriar y tomar la limonada');
  };
  LAM.dosglobos = function () {
    var a = { f: 1, m: 1, p: 'a', h: 'b', r: 'b' };
    return svg(cmDefs() + orgFondo(260, '#6B2348', '#1D0A16', 'dg') + D('M220 22V238', 0, '#fff', 2, ' stroke-dasharray="6 6" stroke-opacity=".6"') + globo(38, 28, 144, 48, 104, 112, '#fff', ['Tengo frío.']) + persona(110, 142, .92, 1, a) + globo(246, 28, 172, 58, 316, 112, '#fff', ['Ana dijo que', 'tenía frío.']) + persona(330, 142, .92, -1, { p: 'b', h: 'a', r: 'a' }) + T(168, 170, 'Ana', 18, '#fff') + piezas(110, 232, [['directo', 'r']], 18) + piezas(330, 232, [['indirecto', 'i']], 18), 260, 'Ana habla y otra persona cuenta lo que dijo Ana');
  };
  LAM.mesatesis = function () {
    return svg(orgFondo(310, '#6B4212', '#1E1206', 'mt') + E(220, 272, 190, 14, '#000', ' fill-opacity=".35"') + [70, 220, 370].map(function (x) { return D('M' + (x - 17) + ' 124H' + (x + 17) + 'L' + (x + 12) + ' 272H' + (x - 12) + 'Z', '#8A5A2E', '#3E1606', 2.5); }).join('') + D('M26 78H414q10 0 10 10V118q0 10 -10 10H26q-10 0 -10 -10V88q0 -10 10 -10Z', '#C98A4A', '#5E3A18', 3) + T(220, 110, 'El celular debe guardarse en clase', 20, '#1B1426') + piezas(220, 48, [['tesis', 'r']], 22) + [['distrae', 70], ['corta la clase', 220], ['tienta a copiar', 366]].map(function (o) { return piezas(o[1], 190, [[o[0], 'i']], 13.5); }).join('') + piezas(220, 238, [['argumentos', 'd']], 17), 310, 'Una mesa: el tablero es la tesis y las patas son los argumentos');
  };
  LAM.discrepa = function () {
    return svg(cmDefs() + orgFondo(300, '#4A2C78', '#150C26', 'di') + C(156, 128, 104, '#1CB0F6', ' fill-opacity=".45" stroke="#5CCBFF" stroke-width="3"') + C(284, 128, 104, '#FF9600', ' fill-opacity=".45" stroke="#FFC06B" stroke-width="3"') + persona(108, 92, .68, 1, { f: 1, p: 'a', h: 'a', r: 'b' }) + persona(332, 92, .68, -1, { p: 'b', h: 'b', r: 'a' }) + T(108, 170, 'mantener', 18, '#fff') + T(330, 170, 'opcional', 18, '#fff') + T(220, 112, 'todos', 18, '#fff') + T(220, 134, 'iguales', 18, '#fff') + D('M220 146V254', 0, LI, 3, ' stroke-dasharray="5 5"') + piezas(220, 268, [['coinciden', 'r']], 17) + D('M96 180V254M344 180V254', 0, '#FF8DBB', 3, ' stroke-dasharray="5 5"') + piezas(82, 268, [['discrepan', 'f']], 15) + piezas(358, 268, [['discrepan', 'f']], 15), 300, 'Dos círculos: Carla y Bruno discrepan, pero coinciden en el centro');
  };
  LAM.carastono = function () {
    return svg(orgFondo(290, '#14506B', '#081C2C', 'ca') + [['neutra', '#C9D3EE', 'objetivo', 'd', 'Llegó tarde.', 114, 72], ['burla', '#FFD21A', 'irónico', 'i', '¡Qué puntual!', 326, 72], ['enojo', '#FF8A6B', 'crítico', 'f', 'No respeta la hora.', 114, 206], ['alegre', '#A6E85A', 'optimista', 'r', 'Mañana llega antes.', 326, 206]].map(function (o) { return caraT(o[5] - 56, o[6], 34, o[1], o[0]) + piezas(o[5] + 38, o[6], [[o[2], o[3]]], 15.5) + T(o[5], o[6] + 58, o[4], 17, '#fff'); }).join('') + D('M220 24V266M24 146H416', 0, '#fff', 2, ' stroke-dasharray="6 6" stroke-opacity=".5"'), 290, 'Cuatro caras: objetivo, irónico, crítico y optimista');
  };
  LAM.ejetrampa = function () {
    var g = function (x, a, b, y0, y1) { return D('M' + (x + 44) + ' 58V196H' + (x + 180), 0, '#fff', 3) + T(x + 38, 202, y0, 16, '#fff', 'end') + T(x + 38, 72, y1, 16, '#fff', 'end') + R(x + 62, 194 - a, 38, a, 3, '#5CCBFF') + R(x + 122, 194 - b, 38, b, 3, '#FF9600') + T(x + 81, 188 - a, '91', 18, '#fff') + T(x + 141, 188 - b, '95', 18, '#fff'); };
    return svg(orgFondo(270, '#6B2348', '#1D0A16', 'et') + D('M222 24V246', 0, '#fff', 2, ' stroke-dasharray="6 6" stroke-opacity=".5"') + g(8, 118, 123, '0', '100') + g(222, 13, 65, '90', '100') + T(112, 38, 'empieza en 0', 18, LI) + T(330, 38, 'empieza en 90', 18, '#FFB54A') + piezas(112, 236, [['casi iguales', 'r']], 16) + piezas(330, 236, [['¡parece enorme!', 'i']], 14.5), 270, 'Las barras 91 y 95 con el eje desde 0 y desde 90');
  };
  LAM.textomarcado = function () {
    return svg(orgFondo(300, '#14506B', '#081C2C', 'tk') + hojaTx(24, 28, 190, 240, 9, { 0: '#C6F08A', 1: '#C6F08A', 3: '#BDEBFF', 4: '#BDEBFF', 6: '#FFE36B' }) + [[48, '#7BE03A', 'idea principal', 'r', 14], [138, '#5CCBFF', 'datos', 'd', 17], [202, '#FFD21A', 'conectores', 'i', 15.5]].map(function (o) { return D('M222 ' + o[0] + 'H252', 0, o[1], 4) + G('translate(268 ' + o[0] + ') rotate(90)', R(-9, -46, 18, 38, 4, o[1], ' stroke="#0E1024" stroke-width="2"') + R(-9, -14, 18, 7, 0, '#0E1024') + D('M-6 -7H6L3 5H-3Z', o[1], '#0E1024', 1.5)) + piezas(350, o[0] + (o[0] === 48 ? 38 : 34), [[o[2], o[3]]], o[4]); }).join(''), 300, 'Hoja marcada con tres colores: idea principal, datos y conectores');
  };
  LAM.respuestapasos = function () {
    return svg(cmDefs() + orgFondo(300, '#23551F', '#0A180A', 'rp') + [[46, 'respondo', 'r', '«La idea principal es…»'], [132, 'doy la razón', 'i', '«…porque…»'], [218, 'muestro la prueba', 'd', '«Por ejemplo, dice…»']].map(function (o, k) { return D('M36 ' + (o[0] - 26) + 'H284q10 0 10 10V' + (o[0] + 32) + 'q0 10 -10 10H36q-10 0 -10 -10V' + (o[0] - 16) + 'q0 -10 10 -10Z', '#fff', '#8B99BC', 2) + piezas(160, o[0] - 4, [[(k + 1) + '. ' + o[1], o[2]]], k === 2 ? 14.5 : 16.5) + T(160, o[0] + 29, o[3], 18, '#1B2238') + (k < 2 ? D('M160 ' + (o[0] + 44) + 'V' + (o[0] + 52), 0, LI, 5) : ''); }).join('') + persona(366, 122, .95, -1, { f: 1, p: 'a', h: 'a', r: 'a' }) + G('translate(352 222) rotate(24)', R(-7, -44, 14, 62, 3, '#FFD21A', ' stroke="#7A4A00" stroke-width="2"') + D('M-7 18H7L0 34Z', '#F6F0DE', '#7A4A00', 2) + R(-7, -50, 14, 10, 3, '#FF8DBB')) + D('M318 262C340 254 360 270 412 258', 0, '#fff', 4), 300, 'Tres pasos para responder: respondo, doy la razón y muestro la prueba');
  };
  LAM.parrafoarg = function () {
    return svg(orgFondo(310, '#4A2C78', '#150C26', 'pg') + [['tesis', 'Estoy de acuerdo…', '#C6E000', 26], ['argumento', '…porque…', '#FFB54A', 94], ['ejemplo', 'Mi hermana estudia…', '#5CCBFF', 162], ['cierre', 'Por eso…', '#FF8DBB', 230]].map(function (o, k) { var y = o[3]; return D('M40 ' + y + 'H' + (k ? '92q0 14 16 14t16 -14' : '124') + 'H400V' + (y + 60) + 'H' + (k < 3 ? '124q0 14 -16 14t-16 -14' : '124') + 'H40Z', o[2], '#0E1024', 2.5); }).reverse().join('') + [['tesis', 'Estoy de acuerdo…', 26], ['argumento', '…porque…', 94], ['ejemplo', 'Mi hermana estudia…', 162], ['cierre', 'Por eso…', 230]].map(function (o) { return T(134, o[2] + 38, o[0], 20, '#0E1024', 'start') + T(388, o[2] + 38, o[1], 14.5, '#0E1024', 'end'); }).join(''), 310, 'Cuatro piezas que encajan: tesis, argumento, ejemplo y cierre');
  };
  // Lámina en zigzag corta: fs = un dibujo por parte (216 × 176)
  function zz3(N, desc, fs) {
    var s = cmDefs() + paneles(fs.length, 176, OP8.slice(1).concat(OP8), function (k) { return fs[k](); });
    return svg(s + fs.map(function (_, k) { return L(N, k, k % 2 ? 330 : 110, 20 + Math.floor(k / 2) * 182); }).join(''), Math.ceil(fs.length / 2) * 182 + 2, desc);
  }
  // ---- Sinonimia ----
  // Idea al centro con palabras alrededor: c = [texto, dibujo], l = palabras (hasta 6)
  function ramas(id, alto, a, b, c, l, desc) {
    var n = l.length, cy = alto / 2, p = l.map(function (_, k) { var g = -Math.PI / 2 + (n % 2 ? 0 : Math.PI / n) + k * 2 * Math.PI / n; return [220 + 146 * Math.cos(g), cy + (alto / 2 - 32) * Math.sin(g)]; });
    return svg(cmDefs() + orgFondo(alto, a, b, id) + p.map(function (q) { return D('M220 ' + cy + 'L' + q[0].toFixed(0) + ' ' + q[1].toFixed(0), 0, '#C9D3EE', 3); }).join('') + C(220, cy, 46, '#FFD21A', ' stroke="#9A5E00" stroke-width="3"') + (c[1] || '') + (c[0] ? T(220, cy + 6, c[0], c[0].length > 8 ? 14 : 17, '#1B1426') : '') + p.map(function (q, k) { return piezas(q[0], q[1], [[l[k], 'rdif'[k % 4]]], 15); }).join(''), alto, desc);
  }
  function fuegoS(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 30C-26 30 -30 6 -16 -8C-14 2 -8 2 -8 -4C-10 -20 0 -28 6 -38C6 -22 26 -12 24 8C24 22 14 30 0 30Z', '#FF7A1A', '#A8320A', 2) + D('M0 28C-13 28 -14 14 -5 4C-2 10 3 6 4 -4C14 6 14 28 0 28Z', '#FFD21A')); }
  LAM.preguntasin = function (N) {
    return zz3(N, 'Tres formatos: por definición, palabra sola y en contexto', [
      function () { return libro(108, 80, 1.15, ['', '']) + D('M70 76H98M70 86H92M118 76H146M118 86H140', 0, '#8A6DFF', 4) + piezas(108, 149, [['palabra', 'r'], ['significado', 'd']], 13); },
      function () { return R(48, 50, 120, 72, 8, '#fff', ' stroke="#8B99BC" stroke-width="2"') + T(108, 82, 'CICATERO', 19, '#1B1426') + T(108, 110, '?', 24, '#C2410C') + piezas(108, 149, [['solo la palabra', 'i']], 14); },
      function () { return hojaTx(38, 42, 140, 84, 5, { 2: '#FFE27A' }) + lupaM(120, 84, 17) + piezas(108, 149, [['dentro de una oración', 'f']], 13); }]);
  };
  LAM.clasesinx = function (N) {
    return zz3(N, 'Sinonimia total, parcial, de grado y sintáctica', [
      function () { return persona(72, 84, .62, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + persona(144, 84, .62, -1, { f: 0, p: 'a', h: 'a', r: 'a' }) + T(108, 84, '=', 34, LI) + piezas(108, 151, [['esposo', 'r'], ['marido', 'd']], 14); },
      function () { return C(84, 82, 40, '#5CCBFF', ' fill-opacity=".55" stroke="#5CCBFF" stroke-width="3"') + C(132, 82, 40, '#FFB54A', ' fill-opacity=".55" stroke="#FFB54A" stroke-width="3"') + D('M108 50A40 40 0 0 1 108 114A40 40 0 0 1 108 50Z', LI, '#23551F', 2) + sello(108, 82, 1, 11) + piezas(108, 149, [['subir', 'd'], ['aumentar', 'i']], 14); },
      function () { return caraT(56, 84, 22, '#FFD21A', 'triste') + caraT(146, 80, 36, '#FF8A5A', 'triste') + flecha('M82 84H100', LI) + punta(106, 84, 0, LI) + piezas(56, 149, [['miedo', 'i']], 13) + piezas(148, 149, [['pavor', 'f']], 18); },
      function () { return hojaTx(24, 46, 70, 76, 5, { 0: '#9BE4FF', 3: '#FFE27A' }) + hojaTx(122, 46, 70, 76, 5, { 0: '#FFE27A', 3: '#9BE4FF' }) + T(108, 90, '=', 26, LI) + piezas(108, 149, [['dos oraciones, un sentido', 'r']], 12); }]);
  };
  LAM.distractores = function (N) {
    return zz3(N, 'Cinco trampas en las opciones', [
      function () { return D('M96 82H30M44 70L28 82L44 94', 0, '#5CCBFF', 9) + D('M120 82H186M172 70L188 82L172 94', 0, '#FF6B5E', 9) + piezas(56, 149, [['aliviar', 'd']], 14) + piezas(156, 149, [['agravar', 'f']], 14); },
      function () { return piezas(108, 66, [['e', 'i'], ['ludir', 'l']], 22) + piezas(108, 112, [['a', 'f'], ['ludir', 'l']], 22) + T(108, 160, 'cambia una letra', 14, LI); },
      function () { return R(28, 48, 70, 72, 8, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2"') + R(118, 48, 70, 72, 8, '#FFB54A', ' stroke="#8A4200" stroke-width="2"') + caraT(63, 82, 20, '#FFD9A8', 'alegre') + D('M136 82H170V108H136ZM132 72H174V82H132ZM153 72V108M153 72C140 58 138 72 153 72C168 58 168 72 153 72', '#E3222E', '#7A1420', 2) + piezas(58, 149, [['dadivoso', 'd']], 13) + piezas(156, 149, [['dádiva', 'i']], 13); },
      function () { return persona(68, 86, .62, 1, { f: 0, p: 'b', h: 'b', r: 'c' }) + [0, 1, 2, 3].map(function (k) { return E(146, 116 - k * 10, 24, 8, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"'); }).join('') + D('M96 84H112', 0, '#fff', 3, ' stroke-dasharray="4 5"') + piezas(108, 152, [['empresario', 'i'], ['rico', 'r']], 13); },
      function () { return caraT(58, 84, 25, '#FFD21A', 'alegre') + caraT(150, 80, 35, '#FFB02E', 'alegre') + D('M108 50L112 60M192 50L200 42M104 98L96 104M150 36V30', 0, LI, 4) + piezas(56, 149, [['contento', 'r']], 13) + piezas(158, 149, [['eufórico', 'f']], 14); }]);
  };
  LAM.balanzasin = function () {
    return svg(cmDefs() + orgFondo(210, '#14506B', '#081C2C', 'bz') + D('M220 40V178M176 182H264', 0, '#C9D3EE', 7) + C(220, 40, 9, '#FFD21A') + D('M96 52H344', 0, '#FFD21A', 6) + D('M96 52L56 116M96 52L136 116M344 52L304 116M344 52L384 116', 0, '#C9D3EE', 2.5) + D('M44 118H148C140 142 52 142 44 118ZM292 118H396C388 142 300 142 292 118Z', '#FFB54A', '#8A4200', 2) + piezas(96, 101, [['contento', 'r']], 17) + piezas(344, 101, [['alegre', 'd']], 17) + T(220, 110, '', 1) + sello(220, 98, 1, 17) + T(96, 172, 'se escriben distinto', 15, LI) + T(344, 172, 'significan lo mismo', 15, '#5CCBFF'), 210, 'Contento y alegre pesan igual en la balanza');
  };
  LAM.partespreg = function () {
    return svg(cmDefs() + orgFondo(236, '#4A2C78', '#150C26', 'pp') + piezas(220, 38, [['LOCUAZ', 'i']], 22) + T(330, 44, 'palabra base', 15, '#FFB54A', 'start').replace('x="330"', 'x="300"') + [['A) Callado', 0], ['B) Veloz', 0], ['C) Hablador', 1], ['D) Loco', 0], ['E) Hablar', 0]].map(function (o, k) { var y = 76 + k * 30; return R(60, y, 172, 25, 6, o[1] ? LI : '#E9F1FF', ' stroke="#0E1024" stroke-width="1.5"') + T(74, y + 18, o[0], 15, '#1B1426', 'start') + (o[1] ? D('M238 ' + (y + 12) + 'H284', 0, LI, 4) + T(292, y + 18, 'clave', 17, LI, 'start') : ''); }).join('') + D('M240 90C262 90 258 96 262 104M240 208C262 208 258 202 262 196', 0, '#FF8DBB', 3) + T(272, 108, 'distractores', 15, '#FF8DBB', 'start') + T(272, 202, 'distractores', 15, '#FF8DBB', 'start'), 236, 'Locuaz es la palabra base, hablador la clave y las demás son distractores');
  };
  LAM.termogrado = function () {
    return svg(cmDefs() + orgFondo(210, '#6B4212', '#1E1206', 'tg') + [['tibio', 14, '#FFD21A', 'r', 15], ['caliente', 34, '#FF8A3A', 'i', 17], ['hirviendo', 60, '#FF4A3A', 'f', 19]].map(function (q, k) { var x = 78 + k * 142; return termo(x, 88, 1.35, q[1], q[2]) + piezas(x, 176, [[q[0], q[3]]], q[4]); }).join('') + [149, 291].map(function (x) { return flecha('M' + (x - 24) + ' 88H' + (x + 14), LI) + punta(x + 22, 88, 0, LI); }).join(''), 210, 'De tibio a caliente y a hirviendo');
  };
  LAM.pesadoctx = function () {
    function bol(x) { return E(x, 96, 48, 12, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M' + (x - 32) + ' 92C' + (x - 30) + ' 62 ' + (x + 30) + ' 62 ' + (x + 32) + ' 92Z', '#B5652A', '#5E2A0A', 2) + D('M' + (x - 12) + ' 60q-6 -8 0 -16M' + (x + 8) + ' 60q-6 -8 0 -16', 0, '#C9D3EE', 3); }
    return svg(cmDefs() + orgFondo(224, '#6B2348', '#1D0A16', 'pc') + piezas(220, 30, [['pesado', 'i']], 20) + [bol(80), R(182, 66, 76, 46, 6, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2.5"') + D('M204 66V54H236V66', 0, '#C9D3EE', 5) + D('M196 66V112M244 66V112', 0, '#0B4A72', 3), R(312, 54, 96, 56, 5, '#1B1426', ' stroke="#C9D3EE" stroke-width="4"') + caraT(360, 82, 18, '#FFD21A', 'neutra') + T(392, 72, 'z', 15, LI) + T(400, 64, 'z', 11, LI)].map(function (d, k) { var x = 80 + k * 140; return d + T(x, 136, ['un plato', 'una maleta', 'una película'][k], 15, '#FFB54A') + D('M' + x + ' 144V158', 0, LI, 4) + punta(x, 166, 90, LI) + piezas(x, 194, [[['indigesto', 'cargada', 'aburrida'][k], 'rdf'[k]]], 16); }).join(''), 224, 'Pesado: un plato indigesto, una maleta cargada, una película aburrida');
  };
  LAM.lupapista = function () {
    return svg(cmDefs() + orgFondo(190, '#23551F', '#0A180A', 'lp') + R(24, 34, 392, 116, 10, '#fff', ' stroke="#8B99BC" stroke-width="2"') + R(100, 48, 104, 30, 5, '#FFE27A') + T(152, 69, 'mezquino', 19, '#1B1426') + T(48, 69, 'Es', 19, '#1B1426', 'start') + T(210, 69, ':', 19, '#1B1426', 'start') + R(42, 94, 300, 30, 5, '#BDEBFF') + T(192, 115, 'no comparte nada con nadie', 19, '#1B1426') + D('M250 90C262 60 238 56 216 60', 0, '#C2410C', 4) + punta(212, 61, 190, '#C2410C') + lupaM(368, 96, 22) + T(368, 104, '?', 24, '#C2410C') + T(180, 172, 'la explicación es la pista', 16, LI), 190, 'La pista «no comparte nada con nadie» explica mezquino');
  };
  LAM.piezapalabra = function () {
    return svg(cmDefs() + orgFondo(190, '#4A5A18', '#141A0A', 'pz') + D('M64 40H150V60C166 52 166 88 150 80V100H64Z', '#FFB54A', '#8A4200', 2.5) + D('M196 40H332V100H196V80C212 88 212 52 196 60Z', '#5CCBFF', '#0B4A72', 2.5) + T(106, 78, 'in', 24, '#1B1426') + T(270, 78, 'cesante', 24, '#1B1426') + T(106, 122, 'no', 17, '#FFB54A') + T(266, 122, 'que para', 17, '#5CCBFF') + D('M220 116V132', 0, LI, 4) + punta(220, 140, 90, LI) + piezas(220, 164, [['incesante = continuo', 'r']], 17), 190, 'In más cesante: que no para, continuo');
  };
  LAM.familiasin = function () { return ramas('fs', 226, '#14506B', '#081C2C', ['tacaño'], ['avaro', 'mezquino', 'roñoso', 'cicatero'], 'Tacaño y sus sinónimos: avaro, mezquino, roñoso y cicatero'); };
  LAM.calmafuego = function () {
    return svg(cmDefs() + orgFondo(196, '#6B2348', '#1D0A16', 'cf') + [[84, 1.35, 74], [220, .95, 84], [350, .55, 96]].map(function (q) { return fuegoS(q[0], q[2], q[1]) + E(q[0], q[2] + 32 * q[1], 34 * q[1], 6, '#6E3F22'); }).join('') + [[130, 172], [264, 306]].map(function (q) { return flecha('M' + q[0] + ' 88H' + q[1], LI) + punta(q[1] + 8, 88, 0, LI); }).join('') + piezas(84, 158, [['mitigar', 'r']], 17) + piezas(220, 158, [['atenuar', 'd']], 17) + piezas(350, 158, [['aplacar', 'i']], 17), 196, 'Mitigar, atenuar y aplacar: hacer que algo sea menos fuerte');
  };
  // ---- fin Sinonimia ----
  // ---- Antónimos ----
  function focoA(x, y, k, on) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', foco2(0, 0, on)); }
  LAM.clasesantx = function (N) {
    return zz3(N, 'Antónimos graduales, complementarios, recíprocos y por prefijo', [
      function () { return termo(50, 78, 1.05, 60, '#FF4A3A') + termo(108, 78, 1.05, 36, '#FFD21A') + termo(166, 78, 1.05, 10, '#5CCBFF') + D('M66 78H92M124 78H150', 0, '#fff', 3, ' stroke-dasharray="4 5"') + piezas(46, 151, [['caliente', 'f']], 12) + piezas(112, 151, [['tibio', 'i']], 12) + piezas(172, 151, [['frío', 'd']], 13); },
      function () { return focoA(60, 82, 1.15, 1) + focoA(156, 82, 1.15, 0) + D('M108 44V124', 0, '#fff', 3, ' stroke-dasharray="5 6"') + piezas(58, 151, [['encendido', 'r']], 13) + piezas(160, 151, [['apagado', 'o']], 13); },
      function () { return persona(56, 88, .62, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + persona(160, 88, .62, -1, { f: 0, p: 'c', h: 'a', r: 'c' }) + E(108, 62, 13, 8, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + D('M88 80H124', 0, LI, 4) + punta(130, 80, 0, LI) + D('M128 98H92', 0, '#5CCBFF', 4) + punta(86, 98, 180, '#5CCBFF') + piezas(56, 153, [['compra', 'r']], 14) + piezas(160, 153, [['vende', 'd']], 14); },
      function () { return piezas(108, 60, [['legal', 'l']], 22) + D('M108 82V94', 0, LI, 4) + punta(108, 102, 90, LI) + piezas(108, 128, [['i', 'f'], ['legal', 'l']], 22) + sello(176, 60, 1, 13) + sello(186, 128, 0, 13); }]);
  };
  LAM.criteriosant = function (N) {
    return zz3(N, 'Tres filtros: misma categoría, mismo rasgo y mayor oposición', [
      function () { return piezas(108, 54, [['CELO', 'r'], ['sust.', 'l']], 15) + piezas(98, 96, [['negligencia', 'r'], ['sust.', 'l']], 13) + sello(196, 96, 1, 11) + piezas(98, 140, [['indiferente', 'o'], ['adj.', 'l']], 13) + sello(196, 140, 0, 11); },
      function () { return persona(50, 88, .56, 1, { f: 0, p: 'b', h: 'a', r: 'a' }) + persona(166, 88, .56, -1, { f: 1, p: 'a', h: 'b', r: 'd' }) + globo(74, 44, 30, 22, 66, 76, '#fff') + T(89, 60, '…', 17, '#1B1426') + globo(106, 38, 46, 30, 150, 80, '#fff') + D('M114 47H144M114 53H140M114 59H144', 0, '#C2266F', 3) + piezas(50, 151, [['lacónico', 'd']], 13) + piezas(164, 151, [['locuaz', 'i']], 13); },
      function () { return D('M26 92H190', 0, '#C9D3EE', 5) + [[32, '#7BE03A'], [108, '#FFD21A'], [184, '#FF5A4E']].map(function (q) { return C(q[0], 92, 13, q[1], ' stroke="#0E1024" stroke-width="2"'); }).join('') + D('M32 70C60 42 156 42 180 68', 0, LI, 4) + punta(184, 74, 60, LI) + piezas(42, 130, [['óptimo', 'r']], 13) + piezas(108, 156, [['regular', 'i']], 13) + piezas(174, 130, [['pésimo', 'f']], 13); }]);
  };
  LAM.trampasant = function (N) {
    return zz3(N, 'Trampas: el sinónimo, el parecido, el tibio y otra categoría', [
      function () { return piezas(108, 56, [['DENOSTAR', 'l']], 18) + piezas(98, 100, [['injuriar  =', 'o']], 16) + sello(182, 100, 0, 13) + piezas(98, 142, [['honrar  ≠', 'r']], 16) + sello(182, 142, 1, 13); },
      function () { return piezas(108, 64, [['PANE', 'i'], ['GÍRICO', 'l']], 17) + piezas(108, 106, [['pana', 'i'], ['dero', 'l']], 17) + T(108, 152, 'solo se parece', 15, '#FFB54A'); },
      function () { return D('M24 126H192', 0, '#C9D3EE', 4) + [[50, '#5CCBFF', 0], [108, '#FFD21A', 1], [168, '#7BE03A', 2]].map(function (q) { var x = q[0]; return q[2] === 0 ? C(x, 76, 9, '#E8B88A') + D('M' + x + ' 86V108H' + (x + 18) + 'M' + (x - 12) + ' 124H' + (x + 2) + 'V108', 0, q[1], 8) : q[2] === 1 ? D('M' + (x + 14) + ' 124V104H' + (x - 14) + 'V80M' + (x - 14) + ' 124V104', 0, '#8A5A2E', 5) + C(x - 4, 70, 9, '#E8B88A') + D('M' + (x - 4) + ' 80V100H' + (x + 10) + 'V122', 0, q[1], 8) : C(x, 50, 9, '#E8B88A') + D('M' + x + ' 60V94M' + x + ' 94L' + (x - 7) + ' 122M' + x + ' 94L' + (x + 7) + ' 122M' + x + ' 68L' + (x - 10) + ' 86M' + x + ' 68L' + (x + 10) + ' 86', 0, q[1], 7); }).join('') + piezas(50, 154, [['genuflexo', 'd']], 11) + piezas(116, 154, [['tibio', 'i']], 12) + piezas(172, 154, [['erguido', 'r']], 12); },
      function () { return piezas(108, 54, [['FINGIDO', 'd'], ['adj.', 'l']], 15) + piezas(98, 98, [['franqueza', 'o'], ['sust.', 'l']], 13) + sello(192, 98, 0, 11) + piezas(98, 140, [['sincero', 'r'], ['adj.', 'l']], 14) + sello(192, 140, 1, 11); }]);
  };
  LAM.dosextremos = function () {
    function cas(x, su) { return R(x - 52, 44, 104, 74, 6, '#EAF6FF', ' stroke="#0B4A72" stroke-width="2.5"') + D('M' + (x - 40) + ' 112V90H' + (x + 6) + 'V112M' + (x - 40) + ' 98H' + (x + 6), 0, '#8A5A2E', 5) + R(x + 16, 56, 26, 24, 2, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2"') + (su ? [[-30, 78, '#8A5A2E'], [-6, 74, '#6E3F22'], [24, 104, '#7A6A3A'], [2, 108, '#8A5A2E'], [36, 98, '#6E3F22']].map(function (p) { return E(x + p[0], p[1], 9, 5, p[2]); }).join('') + D('M' + (x - 22) + ' 58q4 -6 8 0t8 0M' + (x - 34) + ' 66q4 -6 8 0', 0, '#7A8A3A', 3) : D('M' + (x - 30) + ' 52V66M' + (x - 37) + ' 59H' + (x - 23) + 'M' + (x - 6) + ' 60V72M' + (x - 12) + ' 66H' + x, 0, '#FFB000', 3)); }
    return svg(cmDefs() + orgFondo(210, '#14506B', '#081C2C', 'dx') + cas(90, 0) + cas(350, 1) + D('M160 82H280', 0, LI, 5) + punta(152, 82, 180, LI) + punta(288, 82, 0, LI) + T(220, 70, 'limpieza', 15, LI) + piezas(90, 152, [['pulcro', 'r']], 18) + piezas(350, 152, [['sucio', 'f']], 18) + T(220, 194, 'el mismo rasgo, en los dos extremos', 15, '#5CCBFF'), 210, 'Un cuarto pulcro y uno sucio en los extremos de la limpieza');
  };
  LAM.signocontrario = function () {
    return svg(cmDefs() + orgFondo(200, '#4A2C78', '#150C26', 'sc') + piezas(92, 100, [['PULCRO', 'i']], 21) + D('M158 90L212 58M158 110L212 142', 0, '#C9D3EE', 4) + T(238, 66, '=', 32, '#8C93A8') + T(238, 152, '≠', 32, LI) + piezas(312, 56, [['limpio', 'o']], 18) + piezas(312, 142, [['sucio', 'r']], 18) + sello(384, 56, 0, 14) + sello(384, 142, 1, 14), 200, 'Pulcro es igual a limpio y contrario a sucio');
  };
  LAM.dosformas = function () {
    return svg(cmDefs() + orgFondo(200, '#23551F', '#0A180A', 'df') + D('M220 24V176', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + T(112, 38, 'léxicos', 18, LI) + T(328, 38, 'gramaticales', 18, '#5CCBFF') + piezas(112, 80, [['óptimo', 'r']], 18) + T(112, 118, '≠', 24, '#FFB54A') + piezas(112, 146, [['pésimo', 'f']], 18) + piezas(328, 80, [['leal', 'd']], 18) + T(328, 118, '≠', 24, '#FFB54A') + piezas(328, 146, [['des', 'f'], ['leal', 'd']], 18), 200, 'Óptimo y pésimo tienen raíces distintas; leal y desleal comparten la raíz');
  };
  LAM.escalatemp = function () {
    return svg(cmDefs() + orgFondo(206, '#14506B', '#081C2C', 'et') + [['gélido', 6, '#5CCBFF', 'd'], ['fresco', 20, '#7BE0D0', 'o'], ['tibio', 36, '#FFD21A', 'o'], ['ardiente', 62, '#FF4A3A', 'r']].map(function (q, k) { var x = 62 + k * 105; return termo(x, 100, 1.15, q[1], q[2]) + piezas(x, 178, [[q[0], q[3]]], 15); }).join('') + D('M62 40C130 14 310 14 368 38', 0, LI, 4) + punta(374, 43, 40, LI) + T(218, 46, 'el que más se opone', 15, LI), 206, 'Gélido se opone más a ardiente que a fresco o tibio');
  };
  LAM.lineadistancia = function () {
    return svg(cmDefs() + orgFondo(180, '#6B4212', '#1E1206', 'ld') + D('M50 92H392', 0, '#C9D3EE', 6) + [[50, '#5CCBFF', 15], [136, '#8FD8E8', 10], [220, '#FFE27A', 10], [306, '#FF9A3A', 10], [392, '#FF4A3A', 15]].map(function (q) { return C(q[0], 92, q[2], q[1], ' stroke="#0E1024" stroke-width="2"'); }).join('') + piezas(66, 136, [['paupérrimo', 'd']], 14) + T(164, 124, 'pobre', 14, '#8FD8E8') + T(220, 74, 'modesto', 14, '#FFE27A') + T(300, 124, 'rico', 14, '#FF9A3A') + piezas(382, 136, [['opulento', 'r']], 14) + D('M50 66C110 36 330 36 384 62', 0, LI, 4) + punta(389, 68, 55, LI) + T(220, 27, 'mayor distancia', 15, LI), 180, 'Paupérrimo está en un extremo y opulento en el otro');
  };
  LAM.tachados = function () {
    return svg(cmDefs() + orgFondo(216, '#6B2348', '#1D0A16', 'tc') + piezas(220, 34, [['IRACUNDO', 'i']], 19) + [['A) furioso', 0], ['B) sosegado', 1], ['C) furibundo', 0], ['D) irresistible', 2]].map(function (o, k) { var y = 66 + k * 34; return R(56, y, 170, 27, 6, o[1] === 1 ? LI : '#E9F1FF', ' stroke="#0E1024" stroke-width="1.5"') + T(70, y + 19, o[0], 16, '#1B1426', 'start') + (o[1] === 1 ? '' : D('M62 ' + (y + 14) + 'H216', 0, '#E3222E', 3)); }).join('') + D('M236 80H262V148H236M262 114H280', 0, '#FF8DBB', 3.5) + T(288, 110, 'dicen lo mismo:', 15, '#FF8DBB', 'start') + T(288, 130, 'fuera las dos', 15, '#FF8DBB', 'start') + T(240, 188, 'solo se parece', 15, '#FFB54A', 'start'), 216, 'Furioso y furibundo se descartan juntas; la clave es sosegado');
  };
  LAM.ligeroctx = function () {
    return svg(cmDefs() + orgFondo(224, '#23551F', '#0A180A', 'lc') + piezas(220, 30, [['ligero', 'i']], 20) + [G('translate(80 88)', E(0, 14, 44, 11, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M-28 10C-34 -8 -14 -20 -4 -10C6 -24 30 -14 28 10Z', '#7BE03A', '#2C6A10', 2) + C(-8, 0, 6, '#FF5A4E') + C(12, -2, 6, '#FF5A4E')), G('translate(220 88)', C(-2, -30, 9, '#E8B88A') + D('M-2 -20L6 0M-2 -16L-20 -6M-2 -16L18 -12M6 0L22 14L10 28M6 0L-10 14L-28 10', 0, '#5CCBFF', 7) + D('M-52 -14H-30M-58 2H-34M-50 18H-38', 0, '#fff', 3)), G('translate(360 84)', R(-32, -26, 64, 50, 6, '#FFB54A', ' stroke="#8A4200" stroke-width="2.5"') + D('M-32 -6H32M0 -26V24', 0, '#8A4200', 2.5) + D('M22 -34C30 -44 44 -40 40 -28C34 -22 26 -24 22 -34Z', '#fff', '#8B99BC', 1.5))].map(function (d, k) { var x = 80 + k * 140; return d + T(x, 136, ['una cena', 'un corredor', 'una caja'][k], 15, '#FFB54A') + D('M' + x + ' 144V158', 0, LI, 4) + punta(x, 166, 90, LI) + piezas(x, 194, [[['copiosa', 'lento', 'pesada'][k], 'rdf'[k]]], 16); }).join(''), 224, 'Ligero: una cena copiosa, un corredor lento, una caja pesada');
  };
  LAM.pistapero = function () {
    return svg(cmDefs() + orgFondo(190, '#4A2C78', '#150C26', 'pq') + caraT(76, 78, 34, '#FFB02E', 'enojo') + caraT(364, 78, 34, '#FFD21A', 'alegre') + R(180, 58, 80, 40, 8, LI, ' stroke="#0E1024" stroke-width="2"') + T(220, 85, 'pero', 21, '#1B1426') + flecha('M124 78H168', '#FF8DBB') + flecha('M272 78H312', '#5CCBFF') + punta(320, 78, 0, '#5CCBFF') + piezas(76, 146, [['huraño', 'f']], 18) + piezas(364, 146, [['sociable', 'd']], 18) + T(220, 150, '≠', 28, LI), 190, 'Parecía huraño, pero era sociable');
  };
  LAM.pareslibro = function () {
    return svg(cmDefs() + orgFondo(206, '#14506B', '#081C2C', 'pb') + persona(74, 84, .72, 1, { f: 0, p: 'c', h: 'a', r: 'a' }) + persona(366, 84, .72, -1, { f: 1, p: 'b', h: 'b', r: 'd' }) + globo(112, 40, 48, 32, 100, 78, '#fff') + T(136, 62, 'Sí.', 16, '#1B1426') + globo(238, 26, 88, 58, 336, 80, '#fff') + D('M250 41H314M250 51H308M250 61H314M250 71H296', 0, '#C2266F', 4) + T(200, 104, '≠', 30, LI) + piezas(82, 160, [['lacónico', 'r'], ['conciso', 'l']], 13) + piezas(352, 160, [['hablador', 'd'], ['locuaz', 'l']], 13) + T(220, 194, 'un par con sus sinónimos', 15, LI), 206, 'Lacónico y conciso frente a hablador y locuaz');
  };
  // ---- fin Antónimos ----
  // ---- Series y excluido ----
  function vagon(x, y, w, t, c) { return R(x, y, w, 44, 7, c, ' stroke="#0E1024" stroke-width="2"') + [18, w - 18].map(function (d) { return C(x + d, y + 48, 9, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"'); }).join('') + T(x + w / 2, y + 29, t, 15, '#1B1426'); }
  function marti(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ') rotate(20)', R(-4, -14, 8, 44, 3, '#C98A4A', ' stroke="#5E3A18" stroke-width="1.5"') + D('M-18 -26H12L20 -18L12 -12H-18Z', '#C9D3EE', '#3A4468', 2)); }
  function serr(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 -8L20 -10V6L-34 0Z', '#C9D3EE', '#3A4468', 1.8) + D('M-32 2l5 5l5 -4l5 5l5 -4l5 5l5 -4l5 5l5 -4', 0, '#8B99BC', 2) + D('M20 -14H34C42 -12 42 8 34 12H20Z', '#FFB54A', '#8A4200', 2) + R(27, -5, 7, 9, 3, '#1B1426')); }
  function barcoS(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-44 12H44L30 34H-30Z', '#C2563A', '#5E1E0E', 2) + D('M0 12V-38', 0, '#8A5A2E', 5) + D('M4 -36L32 4H4ZM-4 -28L-26 4H-4Z', '#fff', '#8B99BC', 1.6) + D('M-54 38q9 -7 18 0t18 0t18 0t18 0t18 0t18 0', 0, '#5CCBFF', 4)); }
  function peceS(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-14 0C-6 -10 8 -10 16 0C8 10 -6 10 -14 0ZM-12 0L-24 -8V8Z', c || '#FFB54A', '#8A4200', 1.5) + C(9, -2, 2, '#1B1426')); }
  LAM.clasesserie = function (N) {
    return zz3(N, 'Seis relaciones que unen una serie verbal', [
      function () { return persona(108, 88, .72, 1, { f: 0, p: 'b', h: 'a', r: 'a' }) + C(150, 62, 5, '#fff') + C(162, 52, 7, '#fff') + E(180, 48, 14, 10, '#fff') + T(180, 54, '?', 15, '#C2266F') + piezas(108, 152, [['pensar', 'r'], ['meditar', 'd'], ['cogitar', 'i']], 12); },
      function () { return piezas(108, 62, [['verídico', 'r'], ['falaz', 'f']], 15) + T(108, 92, '≠', 20, LI) + piezas(108, 120, [['dañino', 'r'], ['inocuo', 'f']], 15) + T(108, 156, 'de dos en dos', 14, LI); },
      function () { return [48, 88, 128, 168].map(function (x, k) { return D('M' + x + ' 122V74', 0, '#8A7A1E', 3) + [0, 1, 2, 3].map(function (j) { return E(x - 6, 52 + j * 11, 5, 8, '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2" transform="rotate(-20 ' + (x - 6) + ' ' + (52 + j * 11) + ')"') + E(x + 6, 52 + j * 11, 5, 8, k === 3 ? '#fff' : '#FFD21A', ' stroke="#9A5E00" stroke-width="1.2" transform="rotate(20 ' + (x + 6) + ' ' + (52 + j * 11) + ')"'); }).join(''); }).join('') + piezas(108, 149, [['avena', 'i'], ['cebada', 'i'], ['arroz', 'r']], 14); },
      function () { return peceS(46, 82, 1.1, '#FFB54A') + D('M78 82H94', 0, LI, 4) + punta(100, 82, 0, LI) + [[130, 60], [160, 54], [186, 70], [126, 84], [156, 80], [184, 96], [134, 108], [162, 106]].map(function (p) { return peceS(p[0], p[1], .72, '#5CCBFF'); }).join('') + piezas(48, 151, [['pez', 'i']], 14) + piezas(150, 151, [['cardumen', 'd']], 14); },
      function () { return fuegoS(56, 82, 1.05) + D('M88 84H112', 0, LI, 4) + punta(118, 84, 0, LI) + D('M130 122V78C130 66 144 66 144 78V62C144 52 156 52 156 62V58C156 48 168 48 168 58V66C168 58 180 58 180 66V100C180 114 172 122 164 124Z', '#E8B88A', '#8A5A2E', 2) + E(156, 92, 13, 10, '#FF4A3A', ' fill-opacity=".85" class="pulso"') + piezas(52, 152, [['fuego', 'i']], 13) + piezas(152, 152, [['quemadura', 'f']], 13); },
      function () { return [['cabo', 1], ['sargento', 2], ['teniente', 3]].map(function (q, k) { var x = 40 + k * 68, y = 112 - k * 22; return R(x - 30, y, 60, 126 - y, 3, ['#5CCBFF', '#FFB54A', LI][k], ' stroke="#0E1024" stroke-width="1.5"') + [0, 1, 2].slice(0, q[1]).map(function (j) { return D('M' + (x - 12) + ' ' + (y - 10 - j * 9) + 'L' + x + ' ' + (y - 17 - j * 9) + 'L' + (x + 12) + ' ' + (y - 10 - j * 9), 0, '#FFD21A', 4); }).join(''); }).join('') + piezas(108, 152, [['cabo', 'd'], ['sargento', 'i'], ['teniente', 'r']], 11); }]);
  };
  LAM.criteriosexc = function (N) {
    return zz3(N, 'Seis criterios para excluir una palabra', [
      function () { return piezas(108, 52, [['acusar', 'd'], ['culpar', 'd']], 14) + piezas(108, 86, [['imputar', 'd'], ['sindicar', 'd']], 14) + piezas(94, 134, [['recriminar', 'o']], 16) + sello(178, 134, 0, 13); },
      function () { return barcoS(70, 84, .82) + persona(166, 84, .56, -1, { f: 0, p: 'a', h: 'a', r: 'b' }) + sello(194, 50, 0, 11) + piezas(66, 152, [['fragata', 'd']], 14) + piezas(160, 152, [['timonel', 'o']], 14); },
      function () { return D('M50 48H98V68C98 90 86 96 74 96C62 96 50 90 50 68Z', '#FFD21A', '#9A5E00', 2.5) + D('M50 54C34 54 36 78 54 80M98 54C114 54 112 78 94 80', 0, '#FFD21A', 5) + R(68, 94, 12, 16, 0, '#D9A400') + R(54, 108, 40, 12, 3, '#8A5A2E') + D('M150 118V54M180 118V54M142 62L150 46L158 62ZM172 62L180 46L188 62Z', '#C9D3EE', '#C9D3EE', 4) + sello(165, 88, 0, 12) + piezas(72, 151, [['premio', 'r']], 14) + piezas(162, 151, [['invasión', 'o']], 14); },
      function () { return barcoS(58, 82, .85) + [[138, 62], [178, 62], [158, 94]].map(function (p) { return barcoS(p[0], p[1], .38); }).join('') + sello(192, 96, 0, 11) + piezas(56, 151, [['mástil', 'r']], 14) + piezas(158, 151, [['flota', 'o']], 14); },
      function () { return marti(48, 78, 1.1) + D('M82 84H98', 0, LI, 4) + punta(104, 84, 0, LI) + caraT(146, 84, 30, '#FFD9A8', 'triste') + E(160, 66, 12, 8, '#8A4AA8', ' fill-opacity=".8"') + piezas(60, 151, [['moretón', 'r']], 13) + piezas(150, 151, [['venganza', 'o']], 13) + sello(196, 126, 0, 10); },
      function () { return G('translate(66 84)', E(0, 6, 34, 24, '#8B99BC', ' stroke="#3A4468" stroke-width="2"') + C(32, -8, 18, '#8B99BC', ' stroke="#3A4468" stroke-width="2"') + E(24, -6, 10, 14, '#AAB6D4', ' stroke="#3A4468" stroke-width="1.5"') + D('M44 0C54 10 46 24 52 32', 0, '#8B99BC', 8) + D('M-20 26V40M-4 28V40M14 28V40', 0, '#6B789C', 9) + C(38, -12, 2.4, '#1B1426')) + G('translate(172 82)', C(0, 0, 29, '#B5652A', ' stroke="#5E2A0A" stroke-width="2"') + C(0, 2, 19, '#FFC46A') + C(-7, -3, 2.6, '#1B1426') + C(7, -3, 2.6, '#1B1426') + D('M-4 5H4L0 10ZM0 10V14M0 14q-5 5 -9 0M0 14q5 5 9 0', '#5E2A0A', '#5E2A0A', 1.6)) + sello(198, 54, 0, 11) + piezas(66, 151, [['elefante', 'd']], 14) + piezas(170, 151, [['león', 'o']], 14); }]);
  };
  LAM.trenserie = function () {
    return svg(cmDefs() + orgFondo(180, '#14506B', '#081C2C', 'ts') + D('M14 128H426', 0, '#8B99BC', 5) + D('M20 136H420', 0, '#6E4A2E', 5, ' stroke-dasharray="6 12"') + D('M18 114V74H54V54H80V114Z', '#E3222E', '#7A1420', 2) + R(56, 60, 18, 16, 2, '#BDEBFF') + D('M26 74V58H36V74', '#7A1420', '#7A1420', 2) + C(34, 114, 10, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + C(66, 114, 10, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + vagon(90, 66, 74, 'lunes', '#FFB54A') + vagon(172, 66, 74, 'martes', '#5CCBFF') + vagon(254, 66, 82, 'miércoles', '#FF8DBB') + R(344, 66, 78, 44, 7, 'none', ' stroke="' + LI + '" stroke-width="3" stroke-dasharray="7 6"') + T(383, 96, '?', 26, LI) + T(222, 40, 'regla: días en orden', 17, LI) + T(222, 164, 'el que falta es jueves', 15, '#5CCBFF'), 180, 'Tren con lunes, martes, miércoles y un vagón que falta');
  };
  LAM.reglaserie = function () {
    return svg(cmDefs() + orgFondo(200, '#4A2C78', '#150C26', 'rg') + piezas(220, 36, [['egregio', 'd'], ['insigne', 'd'], ['ilustre', 'd']], 17) + D('M136 56L200 84M220 56V84M304 56L240 84', 0, '#C9D3EE', 3) + R(116, 86, 208, 34, 17, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + T(220, 109, 'regla: muy notable', 17, '#1B1426') + D('M220 122V140', 0, LI, 4) + punta(220, 148, 90, LI) + piezas(220, 172, [['celebérrimo', 'r']], 18), 200, 'Egregio, insigne e ilustre comparten la regla muy notable; sigue celebérrimo');
  };
  LAM.ordenserie = function () {
    function mt(x, h) { return D('M' + x + ' 124V' + (124 - h), 0, '#4E9A22', 6); }
    return svg(cmDefs() + orgFondo(190, '#23551F', '#0A180A', 'os') + E(62, 120, 15, 9, '#C98A4A', ' stroke="#5E3A18" stroke-width="2"') + mt(170, 42) + D('M170 100q14 -14 22 -4q-8 12 -22 4M170 92q-14 -14 -22 -4q8 12 22 4', '#7BE03A', '#2C6A10', 1.2) + G('translate(270 62) scale(1)', girasol(0, 0)) + mt(270, 20) + manzana(376, 92, 1.15) + [112, 214, 316].map(function (x) { return D('M' + (x - 10) + ' 96H' + (x + 8), 0, LI, 4) + punta(x + 14, 96, 0, LI); }).join('') + [['semilla', 'i'], ['tallo', 'd'], ['flor', 'f'], ['fruto', 'r']].map(function (q, k) { return piezas([62, 170, 270, 376][k], 160, [q], 16); }).join(''), 190, 'Semilla, tallo, flor y fruto en orden de crecimiento');
  };
  LAM.afinaregla = function () {
    return svg(cmDefs() + orgFondo(212, '#6B4212', '#1E1206', 'ar') + E(200, 102, 172, 84, '#5CCBFF', ' fill-opacity=".18" stroke="#5CCBFF" stroke-width="3"') + T(110, 54, 'frutas', 17, '#5CCBFF') + E(256, 112, 104, 56, LI, ' fill-opacity=".22" stroke="' + LI + '" stroke-width="3"') + T(256, 80, 'cítricos', 17, LI) + [[196, '#FFB02E'], [236, '#C6E000'], [276, '#FF9A3A'], [316, '#FFD21A']].map(function (q) { return C(q[0], 114, 16, q[1], ' stroke="#8A4200" stroke-width="2"') + C(q[0] - 5, 108, 3.5, '#fff', ' fill-opacity=".6"'); }).join('') + manzana(84, 104, .8) + manzana(118, 128, .7) + T(400, 118, '✓', 26, LI) + T(220, 204, 'la regla exacta es «cítricos»', 15, LI), 212, 'Frutas es amplio; cítricos es la regla exacta');
  };
  LAM.tresformas = function () {
    function pt(x, y, c) { return C(x, y, 11, c, ' stroke="#0E1024" stroke-width="2"'); }
    function arc(a, b, y, c) { return D('M' + a + ' ' + (y - 14) + 'Q' + ((a + b) / 2) + ' ' + (y - 40) + ' ' + b + ' ' + (y - 14), 0, c, 3.5); }
    var X = [170, 218, 266, 314, 362, 410];
    return svg(cmDefs() + orgFondo(230, '#14506B', '#081C2C', 'tf') + T(26, 58, 'simple', 17, LI, 'start') + T(26, 128, 'por pares', 17, '#FFB54A', 'start') + T(26, 202, 'alternada', 17, '#FF8DBB', 'start') + X.map(function (x, k) { return (k < 5 ? D('M' + (x + 12) + ' 54H' + (x + 36), 0, LI, 3.5) : '') + pt(x, 54, LI); }).join('') + [0, 2, 4].map(function (k) { return D('M' + (X[k] + 12) + ' 124H' + (X[k + 1] - 12), 0, '#FFB54A', 3.5); }).join('') + X.map(function (x, k) { return pt(x, 124, ['#FFB54A', '#FFE0B0'][k % 2]); }).join('') + [0, 1, 2, 3].map(function (k) { return k % 2 ? D('M' + X[k] + ' 211Q' + ((X[k] + X[k + 2]) / 2) + ' 236 ' + X[k + 2] + ' 211', 0, '#5CCBFF', 3.5) : arc(X[k], X[k + 2], 198, '#FF8DBB'); }).join('') + X.map(function (x, k) { return pt(x, 198, ['#FF8DBB', '#5CCBFF'][k % 2]); }).join(''), 230, 'Serie simple, por pares y alternada');
  };
  LAM.intrusoexc = function () {
    return svg(cmDefs() + orgFondo(210, '#4A5A18', '#141A0A', 'ie') + E(158, 104, 138, 82, '#5CCBFF', ' fill-opacity=".16" stroke="#5CCBFF" stroke-width="3"') + T(158, 48, 'herramientas', 16, '#5CCBFF') + marti(96, 98, 1.05) + serr(184, 84, 1) + G('translate(130 142)', R(-34, -5, 40, 10, 4, '#FFB54A', ' stroke="#8A4200" stroke-width="2"') + D('M6 0H38', 0, '#C9D3EE', 6)) + G('translate(214 134)', D('M-14 22L6 -6', 0, '#8B99BC', 9) + C(12, -14, 13, '#8B99BC', ' stroke="#3A4468" stroke-width="2"') + D('M12 -14L24 -26', 0, '#4A5A18', 9)) + G('translate(368 88)', manzana(0, 0, 1.3)) + sello(404, 52, 0, 14) + T(368, 146, 'el intruso', 16, '#FF8DBB'), 210, 'Cuatro herramientas y una manzana fuera del grupo');
  };
  LAM.formatosexc = function () {
    function op(x, y, c) { return R(x - 26, y - 11, 52, 22, 5, c, ' stroke="#0E1024" stroke-width="1.5"'); }
    var P = [[54, 104], [54, 148], [112, 170], [170, 148], [170, 104]], Q = [[274, 78], [386, 78], [274, 128], [386, 128], [330, 170]];
    return svg(cmDefs() + orgFondo(216, '#6B2348', '#1D0A16', 'fx') + D('M220 22V194', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + P.map(function (p, k) { return D('M112 62L' + p[0] + ' ' + p[1], 0, k === 4 ? '#FF5A4E' : '#C9D3EE', 3, k === 4 ? ' stroke-dasharray="5 6"' : ''); }).join('') + P.map(function (p, k) { return op(p[0], p[1], k === 4 ? '#FF8DBB' : '#E9F1FF'); }).join('') + piezas(112, 54, [['BASE', 'i']], 19) + D('M274 78H386V128H274ZM274 78L386 128M386 78L274 128', 0, '#C9D3EE', 3) + D('M330 158V108', 0, '#FF5A4E', 3, ' stroke-dasharray="5 6"') + Q.map(function (p, k) { return op(p[0], p[1], k === 4 ? '#FF8DBB' : '#BDEBFF'); }).join('') + T(330, 46, 'sin base', 18, '#5CCBFF') + T(112, 28, 'con base', 16, '#FFB54A'), 216, 'Con palabra base se compara con ella; sin base se comparan entre sí');
  };
  LAM.nivelexc = function () {
    return svg(cmDefs() + orgFondo(206, '#4A2C78', '#150C26', 'nx') + piezas(220, 36, [['animal', 'f']], 18) + D('M220 56V72', 0, '#C9D3EE', 3) + piezas(220, 90, [['felino', 'i']], 17) + D('M220 108V124M92 124H348M92 124V138M220 124V138M348 124V138', 0, '#C9D3EE', 3) + piezas(92, 156, [['tigre', 'd']], 17) + piezas(220, 156, [['puma', 'd']], 17) + piezas(348, 156, [['gato', 'd']], 17) + T(330, 42, 'otro nivel', 15, '#FF8DBB') + T(220, 194, 'mismo nivel', 15, '#5CCBFF'), 206, 'Animal está más arriba; tigre, puma y gato están en el mismo nivel');
  };
  LAM.textoserie = function () {
    return svg(cmDefs() + orgFondo(206, '#23551F', '#0A180A', 'tx') + R(26, 24, 388, 118, 10, '#fff', ' stroke="#8B99BC" stroke-width="2"') + [[42, 66, 92, 'desgaste', '#FFE27A'], [148, 66, 94, 'deterioro', '#BDEBFF'], [256, 66, 106, 'menoscabo', '#FFC6DC']].map(function (q) { return R(q[0], q[1], q[2], 30, 5, q[4]) + T(q[0] + q[2] / 2, q[1] + 21, q[3], 17, '#1B1426'); }).join('') + D('M42 48H392M42 118H300', 0, '#C9D3EE', 5) + R(314, 106, 78, 26, 5, 'none', ' stroke="#16A82B" stroke-width="3" stroke-dasharray="6 5"') + T(353, 126, '?', 20, '#0F7A1F') + D('M88 144C100 160 130 164 150 166M196 144V152M310 144C300 160 280 164 270 166', 0, LI, 3) + piezas(212, 174, [['daño que avanza', 'r']], 16), 206, 'Desgaste, deterioro y menoscabo son la serie: daño que avanza');
  };
  // ---- fin Series y excluido ----
  // ---- Eliminación de oraciones ----
  var ROM = ['I', 'II', 'III', 'IV', 'V'];
  function orac(x, y, w, r, c, tch) { return R(x, y, w, 24, 6, c || '#E9F1FF', ' stroke="#0E1024" stroke-width="1.5"') + T(x + 17, y + 17, r, 14, '#C2266F') + D('M' + (x + 36) + ' ' + (y + 12) + 'H' + (x + w - 12), 0, '#8B99BC', 4) + (tch ? D('M' + (x + 4) + ' ' + (y + 12) + 'H' + (x + w - 4), 0, '#E3222E', 3) : ''); }
  LAM.tijeraoracion = function () {
    return svg(cmDefs() + orgFondo(206, '#14506B', '#081C2C', 'to') + ROM.map(function (r, k) { return k === 2 ? orac(150, 24 + k * 33, 190, r, '#FF8DBB') : orac(40, 24 + k * 33, 190, r); }).join('') + D('M40 102H148', 0, LI, 3, ' stroke-dasharray="7 6"') + G('translate(388 102) scale(1.15)', C(12, -14, 9, 'none', ' stroke="#FF5A4E" stroke-width="5"') + C(12, 14, 9, 'none', ' stroke="#FF5A4E" stroke-width="5"') + D('M4 -9L-34 10M4 9L-34 -10', 0, '#E9F1FF', 5) + C(-10, 0, 3, '#1B1426')) + T(300, 170, 'esta sobra', 17, '#FF8DBB') + D('M286 154C276 142 268 136 262 130', 0, '#FF8DBB', 3.5) + punta(258, 126, 225, '#FF8DBB'), 206, 'Cinco oraciones: se corta la tercera');
  };
  LAM.partesoracion = function () {
    return svg(cmDefs() + orgFondo(214, '#4A2C78', '#150C26', 'po') + T(130, 32, 'EL PERÚ', 18, '#FFD21A') + ROM.map(function (r, k) { return orac(30, 46 + k * 31, 200, r, k === 0 ? '#FF8DBB' : '#E9F1FF') + (k ? D('M234 ' + (58 + k * 31) + 'L300 136', 0, '#7BE03A', 3) : D('M234 58H308', 0, '#FF8DBB', 3, ' stroke-dasharray="6 5"')); }).join('') + E(350, 136, 56, 28, '#7BE03A', ' stroke="#235A0C" stroke-width="2.5"') + T(350, 142, 'territorio', 17, '#13322C') + piezas(356, 58, [['historia', 'f']], 16) + T(350, 188, 'tema común', 15, LI), 214, 'Cuatro oraciones hablan del territorio y una de historia');
  };
  LAM.temaenfoque = function () {
    return svg(cmDefs() + orgFondo(210, '#23551F', '#0A180A', 'te') + G('translate(220 100)', D('M0 -44C22 -40 36 -8 32 16C28 40 -28 40 -32 16C-36 -8 -22 -40 0 -44Z', '#4E9A22', '#235A0C', 3) + D('M0 -32C15 -28 25 -4 22 14C19 30 -19 30 -22 14C-25 -4 -15 -28 0 -32Z', '#E6F07A') + C(0, 10, 12, '#8A5A2E', ' stroke="#5E3A18" stroke-width="2"')) + [[92, 50, 'beneficios', 'r'], [348, 50, 'historia', 'o'], [92, 152, 'cultivo', 'o'], [348, 152, 'recetas', 'o']].map(function (q) { return D('M' + (q[0] < 220 ? 184 : 256) + ' ' + (q[1] < 100 ? 84 : 116) + 'L' + (q[0] < 220 ? 146 : 296) + ' ' + q[1], 0, '#C9D3EE', 3) + piezas(q[0], q[1], [[q[2], q[3]]], 17); }).join('') + sello(92, 82, 1, 11) + T(220, 192, 'un tema, varios enfoques', 16, LI), 210, 'La palta: beneficios, historia, cultivo y recetas');
  };
  LAM.criterioselim = function (N) {
    return zz3(N, 'Disociación, redundancia y contradicción', [
      function () { return [[58, 66], [92, 100], [46, 108], [88, 58]].map(function (p) { return C(p[0], p[1], 14, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2"'); }).join('') + D('M58 66L88 58L92 100L46 108L58 66L92 100M88 58L46 108', 0, '#5CCBFF', 2.5) + C(170, 82, 15, '#FF8DBB', ' stroke="#8E1C50" stroke-width="2"') + D('M112 82H148', 0, '#FF5A4E', 3, ' stroke-dasharray="4 6"') + sello(130, 82, 0, 10) + piezas(68, 151, [['mismo tema', 'd']], 13) + piezas(168, 151, [['otro', 'f']], 13); },
      function () { return orac(24, 48, 168, 'I', '#BDEBFF') + orac(24, 96, 120, 'V', '#BDEBFF', 1) + T(108, 92, '=', 20, LI) + piezas(108, 149, [['dicen lo mismo', 'd']], 14); },
      function () { return [50, 90, 130].map(function (x) { return D('M' + (x - 16) + ' 76H' + (x + 8), 0, LI, 6) + punta(x + 14, 76, 0, LI); }).join('') + D('M190 112H92', 0, '#FF5A4E', 6) + punta(84, 112, 180, '#FF5A4E') + piezas(58, 151, [['daña', 'r']], 14) + piezas(150, 151, [['no daña', 'f']], 14); }]);
  };
  LAM.dosrepetidas = function () {
    return svg(cmDefs() + orgFondo(186, '#6B4212', '#1E1206', 'dr') + R(26, 32, 316, 38, 8, '#C9F0A0', ' stroke="#235A0C" stroke-width="2"') + T(184, 57, 'Nació en Moche, en 1910.', 18, '#13322C') + sello(376, 51, 1, 15) + R(26, 100, 190, 38, 8, '#FFC6DC', ' stroke="#8E1C50" stroke-width="2"') + T(121, 125, 'Nació en Moche.', 18, '#1B1426') + sello(250, 119, 0, 15) + D('M121 72V96', 0, '#FFD21A', 4) + T(140, 91, '=', 20, '#FFD21A') + T(220, 168, 'se queda la que da más datos', 16, LI), 186, 'Se queda la oración con más datos');
  };
  LAM.cadenapistas = function () {
    function esl(x, r, c) { return R(x, 70, 74, 40, 20, c, ' stroke="#0E1024" stroke-width="2"') + T(x + 37, 96, r, 18, '#1B1426'); }
    return svg(cmDefs() + orgFondo(186, '#14506B', '#081C2C', 'cp') + D('M60 90H300', 0, '#FFD21A', 9) + esl(24, 'I', '#BDEBFF') + esl(124, 'II', '#BDEBFF') + esl(224, 'IV', '#BDEBFF') + G('rotate(14 380 100)', esl(344, 'III', '#FF8DBB')) + T(110, 52, 'estas', 16, LI) + T(210, 52, 'por eso', 16, LI) + D('M110 58V80M210 58V80', 0, LI, 3) + T(162, 148, 'unidas por pistas', 16, '#5CCBFF') + T(372, 156, 'suelta', 16, '#FF8DBB'), 186, 'Tres oraciones encadenadas y una suelta');
  };
  LAM.tapaoracion = function () {
    return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'tp') + R(40, 20, 236, 166, 10, '#fff', ' stroke="#8B99BC" stroke-width="2"') + ROM.map(function (r, k) { var y = 42 + k * 30; return T(62, y + 5, r, 14, '#C2266F') + D('M84 ' + y + 'H' + (k % 2 ? 236 : 256), 0, k === 3 ? '#FFC6DC' : '#8B99BC', 5); }).join('') + D('M430 160H330C300 160 280 152 246 144C228 140 230 122 250 122H330C350 112 380 104 430 104Z', '#E8B88A', '#8A5A2E', 2.5) + D('M236 126C230 130 232 138 240 140', 0, '#fff', 3) + T(354, 48, '¿se entiende', 16, LI) + T(354, 68, 'sin ella?', 16, LI) + sello(354, 88, 1, 12), 206, 'Una mano tapa la oración IV para probar el texto');
  };
  LAM.trampaselim = function (N) {
    return zz3(N, 'Cuatro trampas: general, particular, repite palabras, opina', [
      function () { return C(108, 86, 46, '#5CCBFF', ' fill-opacity=".25" stroke="#5CCBFF" stroke-width="3"') + C(108, 98, 17, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + T(108, 62, 'las aves', 15, '#5CCBFF') + ave(106, 100, .62, '#1B1426', 1) + piezas(108, 153, [['el cóndor', 'i']], 14); },
      function () { return hojaTx(34, 44, 84, 82, 6) + lupaM(140, 78, 24) + D('M128 78H152', 0, '#C2266F', 5) + piezas(108, 151, [['solo un detalle', 'f']], 14); },
      function () { return piezas(66, 70, [['miseria', 'r']], 15) + piezas(152, 70, [['miseria', 'r']], 15) + D('M66 88V106M152 88V106', 0, '#C9D3EE', 3) + piezas(60, 122, [['políticos', 'd']], 13) + piezas(156, 122, [['países', 'f']], 13) + T(108, 126, '≠', 20, LI) + T(108, 160, 'misma palabra, otra idea', 13, LI); },
      function () { return hojaTx(26, 48, 66, 76, 5) + persona(174, 100, .5, -1, { f: 1, p: 'b', h: 'c', r: 'a' }) + globo(98, 38, 78, 28, 158, 82, '#fff') + T(137, 57, 'deberían', 14, '#C2266F') + piezas(58, 152, [['hechos', 'd']], 13) + piezas(158, 152, [['opinión', 'f']], 13); }]);
  };
  LAM.cualquieraposicion = function () {
    return svg(cmDefs() + orgFondo(204, '#4A5A18', '#141A0A', 'cu') + [0, 1, 2].map(function (g) { var x = 24 + g * 136, m = [0, 2, 4][g]; return ROM.map(function (r, k) { return orac(x, 24 + k * 29, 120, r, k === m ? '#FF8DBB' : '#E9F1FF', k === m); }).join('') + piezas(x + 60, 184, [[['la primera', 'la del medio', 'la última'][g], 'dir'[g]]], 13); }).join(''), 204, 'Puede eliminarse la primera, la del medio o la última');
  };
  // ---- fin Eliminación de oraciones ----
  // ---- Analogías ----
  function flA(x1, x2, y, c) { return D('M' + x1 + ' ' + y + 'H' + (x2 - 6), 0, c || LI, 4) + punta(x2, y, 0, c || LI); }
  function guanteA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-18 26V-6C-18 -14 -8 -14 -8 -6V-22C-8 -30 2 -30 2 -22V-26C2 -34 12 -34 12 -26V-16C12 -24 22 -24 22 -16V12C22 20 18 24 16 26Z', '#E3222E', '#7A1420', 2) + D('M-18 10C-30 4 -32 -6 -26 -8C-20 -8 -20 0 -14 4', '#E3222E', '#7A1420', 2) + R(-20, 24, 38, 12, 4, '#fff', ' stroke="#7A1420" stroke-width="2"')); }
  function mediaA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-12 -30H12V2C16 10 32 12 34 22C36 32 24 34 14 32C0 30 -12 20 -12 6Z', '#5CCBFF', '#0B4A72', 2) + R(-14, -34, 28, 11, 4, '#fff', ' stroke="#0B4A72" stroke-width="2"') + D('M-12 -14H12M-12 -4H12', 0, '#fff', 3)); }
  function mesaA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 -8L-24 -20H24L34 -8Z', '#C9803E', '#6E3F22', 2) + D('M-28 -8V26M28 -8V26M-14 -8V14M14 -8V14', 0, '#8A5A2E', 6)); }
  function tijeraA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', C(-9, 24, 9, 'none', ' stroke="#FF5A4E" stroke-width="5"') + C(9, 24, 9, 'none', ' stroke="#FF5A4E" stroke-width="5"') + D('M-5 16L9 -28M5 16L-9 -28', 0, '#E9F1FF', 5) + C(0, 2, 3, '#1B1426')); }
  function limonA(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 0, 32, 23, '#C6E000', ' stroke="#5E7A00" stroke-width="2.5"') + D('M30 -4L40 0L30 5ZM-30 -4L-38 0L-30 5Z', '#C6E000', '#5E7A00', 2) + E(-10, -9, 9, 4, '#fff', ' fill-opacity=".6"')); }
  LAM.relana1 = function (N) {
    return zz3(N, 'Sinonimia, antonimia, intensidad, género, parte y conjunto', [
      function () { return hojaTx(34, 46, 60, 70, 5) + hojaTx(122, 46, 60, 70, 5) + D('M40 52L88 110M88 52L40 110M128 52L176 110M176 52L128 110', 0, '#FF5A4E', 5) + T(108, 90, '=', 24, LI) + piezas(62, 149, [['derogar', 'r']], 14) + piezas(154, 149, [['abolir', 'd']], 14); },
      function () { return caraT(58, 84, 30, '#FFD21A', 'alegre') + caraT(158, 84, 30, '#7FB0E8', 'triste') + T(108, 94, '≠', 26, LI) + piezas(58, 149, [['gozo', 'i']], 15) + piezas(158, 149, [['pesar', 'd']], 15); },
      function () { return D('M58 100C38 86 44 68 58 78C72 68 78 86 58 100Z', '#FF8DBB', '#8E1C50', 2) + D('M154 122C100 84 116 34 154 62C192 34 208 84 154 122Z', '#FF3A5E', '#8E1C50', 2.5) + flA(82, 112, 86) + piezas(56, 149, [['afecto', 'f']], 13) + piezas(156, 149, [['pasión', 'f']], 16); },
      function () { return G('translate(60 62) scale(.95)', rosaD(0, 0)) + D('M96 84H112', 0, '#fff', 3, ' stroke-dasharray="4 5"') + C(160, 84, 38, LI, ' fill-opacity=".18" stroke="' + LI + '" stroke-width="3"') + G('translate(144 72) scale(.5)', girasol(0, 0)) + G('translate(176 72) scale(.5)', clavel(0, 0)) + G('translate(160 92) scale(.45)', rosaD(0, 0)) + piezas(58, 151, [['rosa', 'f']], 14) + piezas(160, 151, [['flor', 'r']], 14); },
      function () { return R(116, 48, 70, 74, 4, '#1B1426', ' stroke="#8B99BC" stroke-width="2"') + [0, 1, 2, 3, 4].map(function (k) { return R(120 + k * 12.6, 80, 11.6, 38, 2, k === 2 ? '#FFD21A' : '#fff'); }).join('') + R(44, 60, 22, 60, 3, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + flA(78, 106, 90) + piezas(56, 151, [['tecla', 'i']], 14) + piezas(152, 151, [['piano', 'd']], 14); },
      function () { function ab(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(-4, -9, 8, 11, '#fff', ' fill-opacity=".85" stroke="#8B99BC" stroke-width="1"') + E(0, 0, 14, 9, '#FFC21A', ' stroke="#1B1426" stroke-width="1.5"') + D('M-4 -8V8M3 -8V8', 0, '#1B1426', 3) + C(14, -1, 5, '#1B1426')); } return ab(48, 84, 1.5) + flA(82, 108, 84) + [[128, 62], [156, 54], [184, 68], [122, 86], [150, 82], [180, 94], [134, 110], [164, 112]].map(function (p) { return ab(p[0], p[1], .72); }).join('') + piezas(50, 151, [['abeja', 'i']], 14) + piezas(152, 151, [['enjambre', 'r']], 14); }]);
  };
  LAM.relana2 = function (N) {
    return zz3(N, 'Causa, instrumento, lugar, materia, función y característica', [
      function () { return E(56, 116, 32, 8, '#8A5A2E') + nubeLl(56, 72, 1, 1) + flA(92, 118, 84) + E(162, 112, 40, 12, '#3FA0E8') + D('M136 104V74L160 56L184 74V104Z', '#FFB54A', '#8A4200', 2) + D('M126 104q9 -6 18 0t18 0t18 0t18 0', 0, '#BDEBFF', 4) + piezas(54, 151, [['lluvia', 'd']], 14) + piezas(160, 151, [['inundación', 'i']], 12); },
      function () { return persona(64, 86, .62, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + G('translate(158 84) rotate(30)', R(-5, -4, 10, 42, 4, '#C9D3EE', ' stroke="#3A4468" stroke-width="2"') + D('M-5 -4V-22C-5 -34 8 -38 8 -38V-4Z', '#fff', '#3A4468', 2)) + piezas(60, 152, [['cirujana', 'd']], 13) + piezas(158, 152, [['bisturí', 'r']], 13); },
      function () { return persona(54, 88, .58, 1, { f: 0, p: 'c', h: 'a', r: 'b' }) + R(116, 58, 76, 64, 3, '#fff', ' stroke="#8B99BC" stroke-width="2"') + R(147, 64, 14, 36, 0, '#E3222E') + R(136, 75, 36, 14, 0, '#E3222E') + R(144, 104, 20, 18, 0, '#5CCBFF') + D('M110 58H198', 0, '#8B99BC', 5) + piezas(52, 152, [['médico', 'd']], 13) + piezas(154, 152, [['hospital', 'f']], 13); },
      function () { return [[34, 98], [62, 98], [48, 76]].map(function (p) { return E(p[0], p[1], 14, 13, '#D9A05A', ' stroke="#6E3F22" stroke-width="3"') + C(p[0], p[1], 6, 'none', ' stroke="#8A5A2E" stroke-width="2"'); }).join('') + flA(88, 112, 88) + mesaA(158, 88, 1.05) + piezas(50, 151, [['madera', 'i']], 14) + piezas(158, 151, [['mesa', 'r']], 14); },
      function () { return tijeraA(56, 80, 1.15) + flA(88, 112, 84) + R(122, 60, 66, 52, 3, '#FF8DBB', ' stroke="#8E1C50" stroke-width="2"') + D('M154 54V118', 0, '#fff', 4, ' stroke-dasharray="6 5"') + piezas(56, 151, [['tijera', 'f']], 14) + piezas(156, 151, [['cortar', 'r']], 14); },
      function () { return limonA(60, 86, .95) + flA(106, 130, 86) + C(166, 82, 28, '#FFD9A8', ' stroke="#8A5A2E" stroke-width="2"') + D('M150 74L160 78L150 82M182 74L172 78L182 82', 0, '#1B1426', 3) + D('M156 96q5 -6 10 0t10 0', 0, '#1B1426', 3) + piezas(58, 151, [['limón', 'r']], 14) + piezas(162, 151, [['acidez', 'i']], 14); }]);
  };
  LAM.trampasana = function (N) {
    return zz3(N, 'Trampas de analogías', [
      function () { return piezas(108, 58, [['lugar', 'r'], ['animal', 'd']], 16) + sello(190, 58, 1, 11) + piezas(108, 112, [['animal', 'd'], ['lugar', 'r']], 16) + sello(190, 112, 0, 11) + D('M84 76L126 94M130 76L88 94', 0, '#FFD21A', 3) + T(108, 156, 'al revés', 15, '#FFB54A'); },
      function () { return piezas(108, 56, [['médico', 'd'], ['hospital', 'd']], 14) + piezas(108, 100, [['enfermera', 'o'], ['inyección', 'o']], 13) + sello(108, 134, 0, 12) + T(108, 164, 'solo comparten el tema', 13, '#FFB54A'); },
      function () { return E(108, 84, 92, 42, '#5CCBFF', ' fill-opacity=".18" stroke="#5CCBFF" stroke-width="3"') + T(56, 80, 'tiene', 15, '#5CCBFF') + E(140, 86, 50, 26, LI, ' fill-opacity=".28" stroke="' + LI + '" stroke-width="3"') + T(140, 91, 'respira por', 14, LI) + piezas(108, 151, [['afina el puente', 'r']], 14); },
      function () { return piezas(100, 56, [['valor', 'r'], ['héroe', 'r']], 15) + sello(190, 56, 1, 11) + piezas(100, 94, [['cruel', 'o'], ['villano', 'r']], 15) + sello(190, 94, 0, 11) + piezas(94, 138, [['crueldad', 'd'], ['villano', 'r']], 14) + sello(196, 138, 1, 10); }]);
  };
  LAM.puenteana = function () {
    function pu(y, l) { return D('M150 ' + (y + 12) + 'H290', 0, '#C98A4A', 8) + D('M150 ' + (y + 12) + 'C180 ' + (y - 22) + ' 260 ' + (y - 22) + ' 290 ' + (y + 12) + 'M185 ' + (y - 8) + 'V' + (y + 10) + 'M220 ' + (y - 13) + 'V' + (y + 10) + 'M255 ' + (y - 8) + 'V' + (y + 10), 0, '#FFD21A', 3) + T(220, y + 36, 'cubre a', 16, LI); }
    return svg(cmDefs() + orgFondo(232, '#14506B', '#081C2C', 'pa') + guanteA(96, 58, .95) + D('M330 90V66C330 58 338 58 338 64V44C338 37 346 37 346 44V40C346 33 354 33 354 40V44C354 38 362 38 362 45V74C362 84 356 88 354 90Z', '#E8B88A', '#8A5A2E', 2) + pu(56) + mediaA(92, 164, .95) + D('M336 134H356V166C358 174 378 174 378 186H336Z', '#E8B88A', '#8A5A2E', 2) + pu(160) + D('M30 116H410', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + piezas(48, 100, [['guante', 'f']], 13) + piezas(394, 90, [['mano', 'i']], 13) + piezas(46, 206, [['media', 'd']], 13) + piezas(402, 206, [['pie', 'i']], 13), 232, 'El guante cubre la mano y la media cubre el pie');
  };
  LAM.estructuraana = function () {
    return svg(cmDefs() + orgFondo(196, '#4A2C78', '#150C26', 'ea') + piezas(66, 78, [['NIEVE', 'd']], 16) + T(124, 85, ':', 26, LI) + piezas(180, 78, [['BLANCA', 'l']], 16) + T(236, 85, '::', 26, '#FFB54A') + piezas(292, 78, [['carbón', 'o']], 16) + T(344, 85, ':', 26, LI) + piezas(392, 78, [['negro', 'o']], 16) + T(124, 40, 'es a', 14, LI) + T(236, 40, 'como', 14, '#FFB54A') + T(344, 40, 'es a', 14, LI) + D('M124 46V60M344 46V60', 0, LI, 2.5) + D('M236 46V60', 0, '#FFB54A', 2.5) + D('M30 108V118H226V108M250 108V118H420V108', 0, '#C9D3EE', 3) + T(128, 146, 'par básico', 17, '#5CCBFF') + T(335, 146, 'par análogo', 17, LI) + T(335, 170, '(la clave)', 15, LI), 196, 'Nieve es a blanca como carbón es a negro');
  };
  LAM.cogenericosana = function () {
    function ba(x, f) { return persona(x, 104, .56, f ? -1 : 1, { f: f, p: 'b', h: 'b', r: f ? 'a' : 'b' }); }
    return svg(cmDefs() + orgFondo(210, '#6B2348', '#1D0A16', 'cg') + piezas(112, 36, [['danzas', 'i']], 17) + piezas(328, 36, [['deportes', 'i']], 17) + D('M112 54V66M64 66H160M64 66V78M160 66V78M328 54V66M280 66H376M280 66V78M376 66V78M220 24V186', 0, '#C9D3EE', 3) + ba(64, 0) + ba(160, 1) + C(280, 108, 25, '#fff', ' stroke="#8B99BC" stroke-width="2"') + D('M256 102C268 108 292 98 304 104M280 83C272 96 274 122 284 132', 0, '#5CCBFF', 4) + C(376, 108, 25, '#FF9A3A', ' stroke="#8A4200" stroke-width="2.5"') + D('M351 108H401M376 83V133M358 90C368 100 368 116 358 126M394 90C384 100 384 116 394 126', 0, '#8A4200', 2.5) + piezas(62, 172, [['marinera', 'f']], 13) + piezas(162, 172, [['huaino', 'd']], 13) + piezas(280, 172, [['vóley', 'f']], 13) + piezas(376, 172, [['básquet', 'd']], 13), 210, 'Marinera y huaino son danzas; vóley y básquet son deportes');
  };
  LAM.ordenana = function () {
    function g(y, a, b, ok) { return piezas(110, y, [a], 17) + flA(178, 246, y, ok ? LI : '#FF8DBB') + piezas(314, y, [b], 17) + sello(402, y, ok, 14); }
    return svg(cmDefs() + orgFondo(210, '#23551F', '#0A180A', 'oa') + T(110, 32, 'lugar', 16, '#FFB54A') + T(314, 32, 'animal', 16, '#5CCBFF') + g(64, ['gallinero', 'i'], ['gallo', 'd'], 1) + g(114, ['colmena', 'i'], ['abeja', 'd'], 1) + g(168, ['cerdo', 'd'], ['chiquero', 'i'], 0), 210, 'Gallinero a gallo y colmena a abeja van en orden; cerdo a chiquero está al revés');
  };
  LAM.gatollanta = function () {
    return svg(cmDefs() + orgFondo(212, '#6B4212', '#1E1206', 'gl') + D('M220 20V192', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + gato(66, 82, .9, '#FFB54A', '#B5652A') + D('M136 118V98C136 92 144 92 146 98C154 88 170 88 168 102C178 100 178 112 168 114Z', '#C9D3EE', '#3A4468', 2) + D('M168 104C180 108 184 96 180 90', 0, '#C9D3EE', 3) + piezas(66, 158, [['gato', 'i']], 17) + piezas(158, 158, [['ratón', 'o']], 17) + D('M250 124H314M262 124L282 98L302 124M262 74L282 98L302 74M252 72H312', 0, '#FF5A4E', 6) + D('M302 98H328', 0, '#C9D3EE', 5) + C(376, 96, 34, '#1B1426', ' stroke="#8B99BC" stroke-width="3"') + C(376, 96, 17, '#C9D3EE', ' stroke="#3A4468" stroke-width="2"') + C(376, 96, 5, '#3A4468') + piezas(282, 158, [['gato', 'i']], 17) + piezas(376, 158, [['llanta', 'd']], 17) + T(112, 196, 'animal', 15, LI) + T(330, 196, 'herramienta', 15, LI), 212, 'Gato con ratón es el animal; gato con llanta es la herramienta');
  };
  LAM.horvertana = function () {
    return svg(cmDefs() + orgFondo(214, '#14506B', '#081C2C', 'hv') + D('M220 22V194', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + T(112, 36, 'horizontal', 17, LI) + T(328, 36, 'vertical', 17, '#FF8DBB') + piezas(58, 86, [['día', 'i']], 16) + piezas(164, 86, [['noche', 'd']], 16) + flA(88, 122, 86) + piezas(58, 156, [['blanco', 'i']], 16) + piezas(168, 156, [['negro', 'd']], 16) + flA(100, 130, 156) + piezas(276, 86, [['guante', 'i']], 16) + piezas(382, 86, [['media', 'd']], 16) + piezas(276, 156, [['mano', 'i']], 16) + piezas(382, 156, [['pie', 'd']], 16) + [276, 382].map(function (x) { return D('M' + x + ' 106V126', 0, '#FF8DBB', 4) + punta(x, 132, 90, '#FF8DBB'); }).join(''), 214, 'Horizontal: día y noche, blanco y negro. Vertical: guante y mano, media y pie');
  };
  // ---- fin Analogías ----
  // ---- Inclusión e implicancia ----
  function helic(x, y, k, h) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M18 -4H56L62 -16H68V8H56L20 8Z', '#FFB54A', '#8A4200', 2) + E(0, 4, 30, 20, '#FFB54A', ' stroke="#8A4200" stroke-width="2.5"') + D('M-6 -10H-20C-26 -6 -28 2 -28 6H-6Z', '#BDEBFF', '#0B4A72', 2) + D('M-22 32H22M-12 22V32M12 22V32', 0, '#C9D3EE', 4) + (h ? D('M0 -16V-26M-50 -27H50', 0, '#E9F1FF', 5) + C(0, -27, 4, '#E3222E') : D('M0 -16V-24', 0, '#E9F1FF', 5))); }
  LAM.relconcept = function (N) {
    return zz3(N, 'Inclusión necesaria, posible, complementarios y equivalentes', [
      function () { return helic(96, 86, 1.05, 1) + sello(188, 54, 1, 12) + piezas(108, 152, [['siempre con hélice', 'r']], 14); },
      function () { return helic(64, 82, .8, 1) + D('M112 84H126', 0, '#fff', 3, ' stroke-dasharray="4 5"') + R(134, 58, 58, 58, 3, '#fff', ' stroke="#8B99BC" stroke-width="2"') + R(158, 66, 10, 28, 0, '#E3222E') + R(149, 75, 28, 10, 0, '#E3222E') + T(118, 62, '¿?', 20, '#FFB54A') + piezas(108, 151, [['a veces', 'i']], 15); },
      function () { return D('M106 48A38 38 0 0 0 106 124C92 108 120 96 106 86C92 76 120 64 106 48Z', '#5CCBFF', '#0B4A72', 2) + D('M112 48A38 38 0 0 1 112 124C98 108 126 96 112 86C98 76 126 64 112 48Z', '#FFB54A', '#8A4200', 2) + piezas(108, 151, [['dos mitades', 'd']], 15); },
      function () { return C(70, 82, 30, LI, ' stroke="#235A0C" stroke-width="2.5"') + C(146, 82, 30, LI, ' stroke="#235A0C" stroke-width="2.5"') + T(108, 92, '=', 28, '#fff') + D('M56 82h28M132 82h28', 0, '#235A0C', 5) + piezas(108, 151, [['mismo significado', 'r']], 14); }]);
  };
  LAM.cajaconcepto = function () {
    return svg(cmDefs() + orgFondo(220, '#6B4212', '#1E1206', 'cc') + D('M150 118H290V186H150Z', '#C98A4A', '#5E3A18', 3) + D('M150 118L116 98L176 92L220 104L264 92L324 98L290 118Z', '#E8B070', '#5E3A18', 3) + T(220, 160, 'MULA', 24, '#1B1426') + [[84, 48, 'híbrido', 'r'], [178, 34, 'burro', 'd'], [268, 34, 'yegua', 'f'], [360, 48, 'cruce', 'i']].map(function (q, k) { return D('M' + (190 + k * 20) + ' 100Q' + ((q[0] + 220) / 2) + ' 84 ' + q[0] + ' ' + (q[1] + 16), 0, '#FFE27A', 2.5, ' stroke-dasharray="5 5"') + piezas(q[0], q[1], [[q[2], q[3]]], 17); }).join('') + T(220, 208, 'su definición las necesita', 15, LI), 220, 'Dentro de la palabra mula están híbrido, burro, yegua y cruce');
  };
  LAM.dosmiradas = function () {
    return svg(cmDefs() + orgFondo(222, '#14506B', '#081C2C', 'dm') + D('M220 22V200', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + T(112, 32, 'por grupo', 16, '#FFB54A') + T(328, 32, 'por definición', 16, LI) + C(112, 118, 68, '#FFB54A', ' fill-opacity=".2" stroke="#FFB54A" stroke-width="3"') + T(112, 76, 'animal', 17, '#FFB54A') + C(112, 128, 34, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2.5"') + T(112, 134, 'perro', 17, '#1B1426') + C(328, 118, 68, '#5CCBFF', ' fill-opacity=".25" stroke="#5CCBFF" stroke-width="3"') + T(328, 76, 'perro', 17, '#5CCBFF') + C(328, 128, 34, LI, ' stroke="#235A0C" stroke-width="2.5"') + T(328, 134, 'animal', 17, '#1B1426') + sello(404, 64, 1, 13) + T(328, 208, 'así se pregunta', 15, LI), 222, 'Por grupo, animal contiene a perro; por definición, perro contiene a animal');
  };
  LAM.remolinoimp = function () { return ramas('ri', 230, '#4A2C78', '#150C26', ['asiento'], ['silla', 'sofá', 'banca', 'sillón'], 'Asiento está implicado en silla, sofá, banca y sillón'); };
  LAM.tiposimplicada = function () {
    return svg(cmDefs() + orgFondo(236, '#23551F', '#0A180A', 'ti') + [['grupo', 'célula', 'neurona, miocito', '#5CCBFF', 'd'], ['materia', 'madera', 'aserrín, viruta', '#FFB54A', 'i'], ['función', 'defensa', 'escudo, abogado', '#FF8DBB', 'f'], ['tema', 'agua', 'acuario, océano', LI, 'r']].map(function (q, k) { var y = 40 + k * 52; return T(22, y + 5, q[0], 16, q[3], 'start') + piezas(150, y, [[q[1], q[4]]], 17) + D('M200 ' + y + 'H228', 0, '#C9D3EE', 3) + R(234, y - 17, 184, 34, 7, '#E9F1FF', ' stroke="#0E1024" stroke-width="1.5"') + T(326, y + 6, q[2], 16, '#1B1426'); }).join(''), 236, 'La idea implicada puede ser grupo, materia, función o tema');
  };
  LAM.pruebasin = function () {
    return svg(cmDefs() + orgFondo(216, '#6B2348', '#1D0A16', 'ps') + D('M220 22V194', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + helic(104, 96, 1.25, 0) + D('M44 44H164M54 36L154 52', 0, '#FF5A4E', 4, ' stroke-dasharray="6 5"') + T(112, 164, 'sin hélice', 17, '#FFB54A') + piezas(112, 190, [['no existe', 'f']], 16) + helic(322, 94, 1.15, 1) + T(328, 164, 'sin aeropuerto', 17, '#5CCBFF') + piezas(328, 190, [['sí existe', 'r']], 16), 216, 'Sin hélice no hay helicóptero; sin aeropuerto, sí');
  };
  LAM.abuelobaston = function () {
    return svg(cmDefs() + orgFondo(210, '#4A5A18', '#141A0A', 'ab') + persona(220, 92, .85, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + persona(84, 104, .62, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + D('M116 100H166', 0, LI, 5) + sello(141, 78, 1, 12) + D('M352 136V74C352 56 378 56 378 74', 0, '#C98A4A', 9) + D('M270 100H328', 0, '#FF8DBB', 4, ' stroke-dasharray="6 6"') + T(300, 86, '¿?', 18, '#FF8DBB') + piezas(84, 172, [['nieto', 'r']], 17) + piezas(220, 172, [['abuelo', 'i']], 17) + piezas(360, 172, [['bastón', 'o']], 17), 210, 'Abuelo necesita a nieto; bastón solo lo acompaña');
  };
  LAM.escaleraconc = function () {
    return svg(cmDefs() + orgFondo(232, '#14506B', '#081C2C', 'ec') + [['animal', '#C6E000', 96], ['mamífero', '#5CCBFF', 132], ['felino', '#FFB54A', 168], ['gato', '#FF8DBB', 204], ['siamés', '#FFD21A', 240]].map(function (q, k) { var y = 20 + k * 40; return R(24, y, q[2], 36, 5, q[1], ' stroke="#0E1024" stroke-width="2"') + T(24 + q[2] / 2, y + 24, q[0], 17, '#1B1426'); }).join('') + D('M392 206V44', 0, LI, 5) + punta(392, 36, 270, LI) + T(378, 112, 'incluye', 16, LI, 'end') + T(378, 132, 'a los de arriba', 14, LI, 'end'), 232, 'Siamés incluye a gato, felino, mamífero y animal');
  };
  // ---- fin Inclusión e implicancia ----
  // ---- Lit romanticismo ----
  function cerebL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -24C-14 -32 -28 -22 -26 -10C-36 -2 -32 14 -20 16C-18 28 -4 28 0 20C4 28 18 28 20 16C32 14 36 -2 26 -10C28 -22 14 -32 0 -24Z', '#FF9EB8', '#8A1E4E', 2.5) + D('M0 -22V20M-18 -10Q-8 -14 -8 -4M-22 6Q-12 2 -8 10M18 -10Q8 -14 8 -4M22 6Q12 2 8 10', 0, '#8A1E4E', 2.5)); }
  function montL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-46 30L-14 -26L6 4L20 -14L48 30Z', '#5B6A94', '#1B2238', 2.5) + D('M-14 -26L-24 -8L-14 -12L-6 -6Z', '#F4F6FF')); }
  function cuervoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 22L-8 6C-12 -12 0 -26 14 -26C22 -26 26 -22 26 -18L40 -14L25 -10C22 8 8 18 -10 18Z', '#2B3054', '#9BA6C9', 2) + D('M-14 12L-2 -6L8 6Z', '#454C7A') + C(17, -18, 3, '#FFD21A') + D('M0 18V30M8 14V30', 0, '#FFB54A', 3)); }
  function hachaL(x, y, k) { return G('translate(' + x + ' ' + y + ') rotate(20) scale(' + k + ')', R(-4, -34, 8, 72, 2, '#8A5A2E', ' stroke="#4A2C10" stroke-width="1.5"') + D('M4 -32C20 -38 28 -30 32 -24V-2C26 -8 16 -10 4 -10Z', '#C9D3EE', '#3A4466', 2.5)); }
  function espejoL(x, y, w, h, d) { return R(x - w / 2, y - h / 2, w, h, 12, '#9BE4FF', ' stroke="#C98A4A" stroke-width="7"') + D('M' + (x - w / 2 + 12) + ' ' + (y - h / 2 + 26) + 'l14 -14', 0, '#fff', 4) + (d || ''); }
  LAM.rimastemas = function (N) { return zz3(N, 'Poesía, amor, desengaño y soledad en las Rimas', [
    function () { return plumaL(74, 82, 1) + hojaTx(112, 48, 62, 74, 5, { 1: '#FFE27A' }) + piezas(108, 153, [['inspiración', 'd']], 14); },
    function () { return persona(72, 92, .7, 1, { f: 0, p: 'a', h: 'a', r: 'd' }) + persona(144, 92, .7, -1, { f: 1, p: 'a', h: 'b', r: 'b' }) + coraL(108, 58, .5) + piezas(108, 153, [['ilusión', 'f']], 14); },
    function () { return persona(52, 92, .66, 1, { f: 0, p: 'a', h: 'a', r: 'd' }) + persona(166, 92, .66, -1, { f: 1, p: 'a', h: 'b', r: 'b' }) + coraL(108, 84, .7, 1) + piezas(108, 153, [['orgullo', 'i']], 14); },
    function () { return lunaL(170, 66, 15) + D('M54 126V84A20 20 0 0 1 94 84V126Z', '#A9B4CE', '#3A4466', 2.5) + D('M74 76V104M64 87H84', 0, '#3A4466', 4) + rosaD(126, 104) + piezas(108, 153, [['soledad', 'o']], 14); }]); };
  LAM.romneo = function () { return svg(cmDefs() + orgFondo(210, '#6B2348', '#1D0A16', 'rn') + D('M220 20V190', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + cerebL(112, 76, 1.25) + coraL(328, 78, 1.4) + piezas(112, 146, [['razón y reglas', 'd']], 16) + piezas(328, 146, [['emoción y libertad', 'f']], 16) + T(112, 184, 'Neoclasicismo', 16, '#fff') + T(328, 184, 'Romanticismo', 16, '#fff'), 210, 'Razón neoclásica y emoción romántica'); };
  LAM.sturm = function () { return svg(cmDefs() + orgFondo(208, '#14506B', '#081C2C', 'st') + nubeLl(108, 62, 1.35, 1) + rayoL(166, 92, .85) + D('M230 86H252', 0, '#fff', 4) + D('M241 75V97', 0, '#fff', 4) + persona(332, 96, .8, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + D('M286 60L272 46M378 60L392 46M332 40V24', 0, '#FFD21A', 5) + piezas(116, 158, [['Sturm: tormenta', 'd']], 15) + piezas(332, 158, [['Drang: impulso', 'i']], 15) + T(220, 192, 'Alemania, década de 1770', 15, '#fff'), 208, 'Tormenta e impulso'); };
  LAM.rasgosrom = function () { return svg(cmDefs() + orgFondo(280, '#4A2C78', '#150C26', 'ry') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(100, 60, .58, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + coraL(146, 44, .55) + piezas(112, 114, [['subjetividad', 'f']], 16) + D('M296 56C288 40 304 34 312 46M344 46C352 34 368 40 360 56', 0, '#C9D3EE', 7) + D('M312 46L322 58M344 46L334 58', 0, '#FF5A4E', 4) + ave(328, 78, 1, '#E9F1FF', 1) + piezas(328, 114, [['libertad', 'r']], 16) + montL(112, 184, 1) + rayoL(158, 164, .5) + piezas(112, 240, [['naturaleza', 'd']], 16) + castL(314, 184, .75, '#8A6DFF') + lunaL(372, 156, 13) + piezas(328, 240, [['misterio', 'i']], 16), 280, 'Subjetividad, libertad, naturaleza y misterio'); };
  LAM.faustofig = function () { return svg(cmDefs() + orgFondo(212, '#6B2348', '#1D0A16', 'fg') + persona(94, 92, .82, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + libro(48, 122, .4, ['', '']) + hojaTx(186, 48, 68, 84, 5, { 3: '#FF8A8A' }) + plumaL(262, 66, .6) + persona(346, 92, .82, -1, { f: 0, p: 'a', h: 'a', r: 'd' }) + D('M322 58L312 36L336 48M370 58L380 36L356 48', '#E3222E', '#7A0A14', 2) + piezas(94, 170, [['Fausto', 'd']], 16) + piezas(220, 170, [['su alma', 'i']], 16) + piezas(346, 170, [['Mefistófeles', 'f']], 16), 212, 'Fausto firma el pacto con Mefistófeles'); };
  LAM.otrosrom = function () { return svg(cmDefs() + orgFondo(200, '#23551F', '#0A180A', 'or') + C(64, 74, 15, '#E3222E', ' stroke="#7A0A14" stroke-width="2"') + D('M64 59V52', 0, '#5E3A18', 3) + D('M22 74H92', 0, '#E9F1FF', 4) + D('M22 74l-8 -6M22 74l-8 6M94 74l-9 -5M94 74l-9 5', 0, '#E9F1FF', 3) + persona(170, 84, .62, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + G('translate(274 74)', R(-24, -30, 48, 54, 9, '#8AA06A', ' stroke="#3E4E22" stroke-width="2.5"') + D('M-24 -30H24V-18L14 -22L6 -16L-4 -22L-14 -16L-24 -20Z', '#1B1426') + C(-9, -4, 4, '#fff') + C(9, -4, 4, '#fff') + C(-9, -4, 1.8, '#1B1426') + C(9, -4, 1.8, '#1B1426') + D('M-9 13H9M-5 10V16M4 10V16', 0, '#1B1426', 2.5) + R(-31, 0, 7, 8, 1, '#A9B4CE') + R(24, 0, 7, 8, 1, '#A9B4CE')) + espadaL(358, 78, .8, 30) + espadaL(398, 78, .8, -30) + piezas(60, 138, [['Schiller', 'r']], 15) + piezas(170, 138, [['Byron', 'd']], 15) + piezas(274, 138, [['M. Shelley', 'f']], 15) + piezas(378, 138, [['Dumas', 'i']], 15) + T(60, 174, 'libertad', 14, '#fff') + T(170, 174, 'rebeldía', 14, '#fff') + T(274, 174, 'terror', 14, '#fff') + T(378, 174, 'aventura', 14, '#fff'), 200, 'Schiller, Byron, Mary Shelley y Dumas'); };
  LAM.romespana = function () { return svg(cmDefs() + orgFondo(212, '#14506B', '#081C2C', 're') + naveL(96, 84, 1, '#2B2F4A') + G('translate(96 62) scale(.38)', calavL(0, 0, 1)) + olasL(36, 126, 120) + flecha('M182 88H226', LI) + punta(232, 88, 0, LI) + persona(306, 92, .8, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + golondL(378, 66, .8) + piezas(96, 162, [['exaltado', 'i']], 16) + piezas(320, 162, [['íntimo', 'r']], 16) + T(96, 196, 'Espronceda, Zorrilla', 14.5, '#fff') + T(320, 196, 'Bécquer, Rosalía de Castro', 14.5, '#fff'), 212, 'Del romanticismo exaltado al íntimo'); };
  LAM.leyendasfig = function () { return svg(cmDefs() + orgFondo(236, '#4A2C78', '#150C26', 'lg') + lunaL(350, 60, 26) + montL(96, 104, 1.2) + castL(230, 98, .9, '#8A6DFF') + arbolL(320, 112, .75, '#2F6B4A') + persona(378, 124, .5, -1, { f: 0, p: 'a', h: 'a', r: 'a' }) + piezas(96, 172, [['ánimas', 'o']], 15) + piezas(230, 172, [['joya robada', 'i']], 15) + piezas(358, 172, [['rayo de luna', 'd']], 15) + T(220, 212, 'lo real se mezcla con lo sobrenatural', 15, '#fff'), 236, 'Monte, castillo y luna de las leyendas de Bécquer'); };
  LAM.espejoreal = function () { return svg(cmDefs() + orgFondo(220, '#6B4212', '#1E1206', 'er') + casaL(66, 74, .8) + persona(122, 92, .5, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + D('M24 118H160', 0, '#C98A4A', 6) + flecha('M176 84H208', LI) + punta(214, 84, 0, LI) + espejoL(322, 84, 174, 100, casaL(292, 80, .68) + persona(346, 92, .42, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + D('M252 118H392', 0, '#C98A4A', 5)) + piezas(92, 176, [['la calle', 'i']], 16) + piezas(322, 176, [['la novela', 'd']], 16), 220, 'La novela realista refleja la calle como un espejo'); };
  LAM.rasgosreal = function () { return svg(cmDefs() + orgFondo(280, '#14506B', '#081C2C', 'rq') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + E(112, 62, 42, 25, '#fff', ' stroke="#1B1426" stroke-width="3"') + C(112, 62, 17, '#5CCBFF', ' stroke="#0B4A72" stroke-width="2.5"') + C(112, 62, 7, '#1B1426') + piezas(112, 114, [['observar', 'd']], 16) + hojaTx(300, 28, 58, 66, 6, { 1: '#FFE27A', 4: '#9BE4FF' }) + piezas(328, 114, [['describir', 'i']], 16) + cerebL(112, 184, 1) + piezas(112, 240, [['analizar', 'f']], 16) + balanzaL(328, 186, .95) + piezas(328, 240, [['criticar', 'r']], 16), 280, 'Observar, describir, analizar y criticar'); };
  LAM.naturalupa = function () { return svg(cmDefs() + orgFondo(216, '#23551F', '#0A180A', 'nl') + persona(66, 84, .62, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + persona(66, 84, .01, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + D('M100 84H166', 0, '#FF8DBB', 5) + punta(172, 84, 0, '#FF8DBB') + persona(220, 92, .74, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + C(220, 80, 48, 'none', ' stroke="#C9D3EE" stroke-width="6"') + D('M254 114L276 138', 0, '#C98A4A', 9) + D('M340 84H282', 0, '#FFB54A', 5) + punta(274, 84, 180, '#FFB54A') + casaL(380, 84, .8, '#8B95B0') + piezas(66, 162, [['herencia', 'f']], 16) + piezas(220, 162, [['personaje', 'r']], 16) + piezas(378, 162, [['ambiente', 'i']], 16) + T(220, 196, 'determinismo', 15, '#fff'), 216, 'La herencia y el ambiente determinan al personaje'); };
  LAM.emmafig = function () { return svg(cmDefs() + orgFondo(222, '#6B2348', '#1D0A16', 'eg') + persona(220, 104, .82, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + C(106, 68, 42, '#F4F6FF', ' fill-opacity=".16" stroke="#FFD21A" stroke-width="3"') + C(162, 78, 5, '#FFD21A') + C(178, 84, 3.5, '#FFD21A') + persona(90, 76, .42, 1, { f: 1, p: 'a', h: 'b', r: 'a' }) + persona(124, 76, .42, -1, { f: 0, p: 'a', h: 'a', r: 'd' }) + casaL(346, 88, .9, '#A9B4CE') + piezas(106, 172, [['sueña: baile', 'i']], 15) + piezas(220, 172, [['Emma', 'f']], 15) + piezas(346, 172, [['vive: pueblo', 'o']], 15) + T(220, 208, 'el choque la lleva a la deuda y al veneno', 14.5, '#fff'), 222, 'Emma sueña con bailes y vive en un pueblo'); };
  LAM.burguesfig = function () { return svg(cmDefs() + orgFondo(212, '#4A5A18', '#141A0A', 'bg') + D('M220 20V194', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(112, 96, .8, 1, { f: 0, p: 'a', h: 'a', r: 'd' }) + R(88, 26, 48, 22, 2, '#1B1426', ' stroke="#C9D3EE" stroke-width="1.5"') + D('M80 49H144', 0, '#1B1426', 6) + sello(162, 74, 1, 13) + mascT(296, 78, 1) + bolsaL(362, 82, 1.05) + piezas(112, 166, [['por fuera: respeto', 'r']], 15) + piezas(328, 166, [['por dentro: interés', 'f']], 15) + T(220, 200, '', 14, '#fff'), 212, 'La burguesía aparenta respeto y vive del interés'); };
  LAM.bovarismo = function () { return svg(cmDefs() + orgFondo(206, '#4A2C78', '#150C26', 'bv') + persona(84, 94, .78, 1, { f: 1, p: 'a', h: 'b', r: 'a' }) + flecha('M136 84H186', LI) + punta(192, 84, 0, LI) + espejoL(262, 84, 92, 108, persona(262, 96, .68, -1, { f: 1, p: 'a', h: 'b', r: 'b' }) + coronaL(262, 46, .6)) + piezas(84, 170, [['lo que es', 'd']], 16) + piezas(262, 170, [['lo que cree ser', 'f']], 16) + T(372, 84, 'bovarismo', 17, '#FFE27A') + T(372, 106, 'insatisfacción', 14, '#fff'), 206, 'El bovarismo: creerse distinto de lo que uno es'); };
  LAM.raskofig = function () { return svg(cmDefs() + orgFondo(206, '#14506B', '#081C2C', 'rk') + hachaL(58, 78, 1) + cerebL(166, 78, .95) + rayoL(196, 48, .5) + globo(238, 42, 72, 40, 262, 104, '#fff') + T(274, 68, 'fui yo', 16, '#1B1426') + persona(262, 118, .01, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + coraL(384, 80, 1.05) + [112, 222, 326].map(function (x) { return D('M' + (x - 9) + ' 82H' + (x + 5), 0, LI, 4) + punta(x + 11, 82, 0, LI); }).join('') + piezas(58, 156, [['crimen', 'f']], 16) + piezas(166, 156, [['culpa', 'd']], 16) + piezas(274, 156, [['confesión', 'i']], 16) + piezas(384, 156, [['amor', 'r']], 16), 206, 'Crimen, culpa, confesión y amor'); };
  LAM.temascrimen = function () { return lineasL('tc', 226, '#6B4212', '#1E1206', [['la idea', 'd', '«soy superior a la ley»', coronaL(192, 36, .5)], ['la culpa', 'f', 'el castigo está en la mente', cerebL(192, 87, .5)], ['la pobreza', 'i', 'empuja a la desesperación', bolsaL(192, 138, .48)], ['la redención', 'r', 'Sonia lo acompaña', coraL(192, 188, .5)]], 'La idea, la culpa, la pobreza y la redención'); };
  // ---- fin Lit romanticismo ----
  // ---- Lit vanguardismo ----
  function insectoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-24 -8L-40 -22M-10 -14L-18 -32M8 -14L10 -32M24 -8L40 -20M-24 8L-40 22M-10 14L-18 32M8 14L10 32M24 8L40 20', 0, '#5E3A18', 4) + E(0, 0, 32, 18, '#A86A32', ' stroke="#3A2010" stroke-width="2.5"') + D('M-14 -16V16M0 -18V18M14 -16V16', 0, '#3A2010', 2) + C(36, 0, 12, '#C98A4A', ' stroke="#3A2010" stroke-width="2.5"') + C(40, -4, 2.8, '#1B1426') + D('M42 -10L56 -24M46 -6L62 -12', 0, '#3A2010', 2.5)); }
  function autoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-44 14V-2L-24 -6L-10 -24H18L30 -6L46 0V14Z', '#E3222E', '#5E0A10', 2.5) + D('M-6 -20H4V-7H-15ZM9 -20H16L24 -7H9Z', '#BDEBFF') + C(-24, 15, 10, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"') + C(26, 15, 10, '#1B1426', ' stroke="#C9D3EE" stroke-width="3"')); }
  function pezL(x, y, k, hueso) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', hueso ? D('M-44 0H34M-30 -12V12M-18 -14V14M-6 -15V15M6 -14V14M18 -11V11M-44 0L-60 -16M-44 0L-60 16', 0, '#F4F6FF', 4) + D('M34 -10L54 0L34 10Z', '#F4F6FF', '#5A6488', 2) + C(40, -2, 2.5, '#1B1426') + D('M54 0L82 -4', 0, '#F4F6FF', 4) : D('M-42 0L-62 -20L-56 0L-62 20Z', '#3D6FD6', '#12295E', 2) + D('M-46 0C-20 -24 30 -22 52 0C30 18 -20 18 -46 0Z', '#5B8CF0', '#12295E', 2.5) + D('M-10 -16L4 -36L24 -14Z', '#3D6FD6', '#12295E', 2) + C(38, -4, 3.5, '#fff') + C(39, -4, 1.8, '#1B1426') + D('M50 0L84 -5', 0, '#12295E', 5)); }
  function puzL(x, y, c) { return D('M' + x + ' ' + y + 'h16a7 7 0 1 1 14 0h16v16a7 7 0 1 0 0 14v16h-46z', c, '#0E1024', 2.5); }
  LAM.ismosz = function (N) { return zz3(N, 'Futurismo, cubismo, dadaísmo, expresionismo, surrealismo y creacionismo', [
    function () { return autoL(118, 84, 1.05) + D('M20 72H58M30 86H60M16 100H54', 0, '#fff', 3.5) + piezas(108, 153, [['velocidad', 'i']], 15); },
    function () { return D('M108 42L70 60L62 104L92 126L132 124L154 96L146 58Z', '#FFB54A', '#1B1426', 2.5) + D('M108 42L104 84L62 104M104 84L154 96M104 84L92 126', 0, '#1B1426', 2.5) + D('M108 42L146 58L154 96L104 84Z', '#5CCBFF', '#1B1426', 2) + D('M104 84L154 96L132 124L92 126Z', '#FF8DBB', '#1B1426', 2) + C(92, 72, 5, '#1B1426') + E(126, 74, 9, 5, '#fff', ' stroke="#1B1426" stroke-width="2"') + C(126, 74, 2.5, '#1B1426') + piezas(108, 153, [['planos', 'd']], 15); },
    function () { return bolsaL(66, 94, .95) + [['pan', 122, 58, -14], ['luna', 164, 70, 12], ['tres', 126, 92, 9], ['ruge', 170, 106, -10]].map(function (q) { return G('translate(' + q[1] + ' ' + q[2] + ') rotate(' + q[3] + ')', R(-21, -11, 42, 21, 2, '#fff', ' stroke="#8B99BC" stroke-width="1.5"') + T(0, 5, q[0], 14, '#1B1426')); }).join('') + piezas(108, 153, [['azar', 'r']], 15); },
    function () { return D('M20 66Q60 40 108 62T200 54M20 84Q60 60 108 80T200 74', 0, '#FF7A1A', 5) + D('M108 46C130 46 136 70 128 90C124 112 92 112 88 90C80 70 86 46 108 46Z', '#F2E6B8', '#5E4A12', 2.5) + E(99, 72, 5, 7, '#1B1426') + E(117, 72, 5, 7, '#1B1426') + E(108, 94, 6, 10, '#1B1426') + piezas(108, 153, [['angustia', 'f']], 15); },
    function () { return D('M36 118H180', 0, '#C98A4A', 6) + D('M70 60C104 52 132 66 126 90C122 104 134 112 140 126C122 132 112 116 98 112C70 106 50 72 70 60Z', '#F4F6FF', '#5A6488', 3) + D('M92 70V86L108 92', 0, '#1B1426', 4) + lunaL(172, 64, 14) + nubeLl(40, 66, .5) + piezas(108, 153, [['sueño', 'd']], 15); },
    function () { return persona(70, 92, .68, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + D('M100 96Q120 86 132 84', 0, LI, 4, ' stroke-dasharray="4 5"') + rosaD(154, 78) + D('M126 54l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3ZM184 58l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3Z', '#FFD21A') + piezas(108, 153, [['el poeta crea', 'r']], 14); }]); };
  LAM.tecnicasz = function (N) { return zz3(N, 'Monólogo interior, ruptura del tiempo, perspectiva múltiple y dato escondido', [
    function () { return persona(66, 94, .7, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + D('M100 70Q120 44 140 66T180 62M104 88Q124 66 144 86T186 82M108 104Q128 86 148 102T188 100', 0, '#FF8DBB', 4) + piezas(108, 153, [['flujo de la mente', 'f']], 14); },
    function () { return relojL(108, 84, 31) + D('M66 60A48 48 0 0 0 66 108', 0, '#FFB54A', 5) + punta(68, 112, 60, '#FFB54A') + D('M150 60A48 48 0 0 1 150 108', 0, '#5CCBFF', 5) + punta(148, 112, 120, '#5CCBFF') + piezas(108, 153, [['pasado', 'i'], ['futuro', 'd']], 14); },
    function () { return manzana(108, 62, .8) + [44, 108, 172].map(function (x, k) { return persona(x, 108, .44, k > 1 ? -1 : 1, { f: k % 2, p: 'a', h: 'aba'[k], r: 'abc'[k] }); }).join('') + piezas(108, 153, [['varias miradas', 'd']], 14); },
    function () { return hojaTx(52, 42, 112, 84, 5, {}) + R(62, 72, 92, 22, 3, '#1B1426') + T(108, 90, '¿ ? ?', 17, '#FFD21A') + piezas(108, 153, [['lo que se calla', 'i']], 14); }]); };
  LAM.vangfig = function () { return svg(cmDefs() + orgFondo(208, '#4A2C78', '#150C26', 'vg') + [58, 104, 150].map(function (x) { return persona(x, 104, .5, 1, { f: 0, p: 'a', h: 'c', r: 'd' }); }).join('') + D('M206 34V136', 0, '#A9B4CE', 14) + D('M196 60L216 78L198 92L218 112', 0, '#1B1426', 4) + D('M224 52l16 -10M226 84h20M224 114l16 10', 0, '#FFD21A', 5) + persona(300, 96, .8, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + D('M344 134V34L398 50L344 68', '#E3222E', '#fff', 3) + piezas(104, 172, [['tradición', 'o']], 16) + piezas(326, 172, [['vanguardia', 'i']], 16), 208, 'La vanguardia rompe el muro de la tradición'); };
  LAM.causasvang = function () { return svg(cmDefs() + orgFondo(280, '#6B2348', '#1D0A16', 'cx') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + D('M80 88A32 28 0 0 1 144 88Z', '#5E7A3A', '#26361A', 3) + D('M70 90H154', 0, '#26361A', 6) + D('M166 40l-8 12 12 2 -10 14', 0, '#FFD21A', 4) + piezas(112, 118, [['guerra', 'i']], 16) + cerebL(312, 62, 1) + lunaL(362, 44, 12) + piezas(328, 118, [['inconsciente', 'f']], 16) + autoL(112, 188, 1) + piezas(112, 242, [['máquinas', 'd']], 16) + relojL(328, 186, 30) + piezas(328, 242, [['tiempo relativo', 'r']], 16), 280, 'Guerra, inconsciente, máquinas y tiempo relativo'); };
  LAM.rasgosvang = function () { return svg(cmDefs() + orgFondo(280, '#14506B', '#081C2C', 'rw') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + columnaL(92, 34, 44, 20) + D('M112 34L132 56M132 34L112 56', 0, '#FF5A4E', 6) + piezas(112, 118, [['sin tradición', 'f']], 16) + ['sin', 'rima', 'ni', 'reglas'].map(function (t, k) { return T(276 + k * 34, 46 + k * 13, t, 17, ['#FFD21A', '#fff', LI, '#5CCBFF'][k]); }).join('') + piezas(328, 118, [['verso libre', 'r']], 16) + D('M112 156Q82 158 76 190H148Q142 158 112 156ZM112 190V214q0 8 -10 8', '#FFB54A', '#8A4200', 3) + piezas(112, 246, [['forma visual', 'i']], 16) + D('M290 178C302 160 318 170 328 184C338 170 354 160 366 178C360 200 340 200 328 190C316 200 296 200 290 178Z', '#8A6DFF', '#fff', 2) + relojL(328, 184, 10) + piezas(328, 246, [['imágenes raras', 'd']], 16), 280, 'Sin tradición, verso libre, forma visual e imágenes raras'); };
  LAM.simbfig = function () { return svg(cmDefs() + orgFondo(204, '#6B2348', '#1D0A16', 'sb') + D('M40 136Q130 108 220 134T400 128V150H40Z', '#2B1A20') + calavL(104, 108, .75) + G('translate(220 72) scale(1.25)', rosaD(0, 0)) + [[330, 'aroma'], [330, 'color'], [330, 'música']].map(function (q, k) { return piezas(346, 44 + k * 32, [[q[1], 'fdi'[k]]], 15); }).join('') + D('M262 72H300', 0, '#fff', 3, ' stroke-dasharray="5 6"') + T(220, 184, 'sugerir en lugar de nombrar', 16, '#fff'), 204, 'Una flor nace de lo oscuro y sugiere sensaciones'); };
  LAM.caligrama = function () { function col(x, y, t, c) { return t.split('').map(function (l, k) { return T(x - k * 2.2, y + k * 14, l, 14, c); }).join(''); } return svg(cmDefs() + orgFondo(236, '#14506B', '#081C2C', 'cg') + [['llueve', 60, 24], ['lento', 112, 30], ['sobre', 164, 22], ['la', 216, 34], ['ciudad', 268, 22], ['gris', 320, 30], ['otravez', 378, 22]].map(function (q, k) { return col(q[1], q[2] + 6, q[0], ['#5CCBFF', '#9BE4FF'][k % 2]); }).join('') + '<defs><path id="cgpa" d="M112 190A108 78 0 0 1 328 190"/></defs><text font-family="Nunito" font-weight="1000" font-size="16" fill="#FFD21A"><textPath href="#cgpa" startOffset="2%">bajo mi paraguas de palabras no me mojo</textPath></text>' + D('M220 196V214q0 10 -12 10t-12 -8', 0, '#FFB54A', 5) + D('M112 196H328', 0, '#FFB54A', 3, ' stroke-dasharray="3 7"'), 236, 'Palabras que caen como lluvia y otras que forman un paraguas'); };
  LAM.samsafig = function () { return svg(cmDefs() + orgFondo(214, '#4A5A18', '#141A0A', 'sm') + persona(70, 92, .76, 1, { f: 0, p: 'a', h: 'a', r: 'd' }) + bolsaL(122, 104, .55) + D('M154 86H178', 0, LI, 5) + punta(186, 86, 0, LI) + insectoL(244, 88, 1) + D('M314 86H336', 0, LI, 5) + punta(344, 86, 0, LI) + D('M364 40H414V130H364Z', '#8A5A2E', '#4A2C10', 3) + C(405, 86, 4, '#FFD21A') + D('M372 60L406 118M406 60L372 118', 0, '#FF5A4E', 5) + piezas(76, 168, [['trae dinero', 'r']], 15) + piezas(236, 168, [['deja de servir', 'i']], 15) + piezas(380, 168, [['encierro', 'f']], 15) + T(220, 202, 'la familia lo quiere mientras es útil', 14.5, '#fff'), 214, 'Gregorio pasa de sostener a la familia a ser encerrado'); };
  LAM.temaskafka = function () { return svg(cmDefs() + orgFondo(280, '#6B4212', '#1E1206', 'tk') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + relojL(112, 62, 29) + piezas(112, 118, [['trabajo esclavo', 'i']], 16) + globo(284, 34, 88, 42, 300, 92, '#fff') + T(328, 62, '# % ?', 20, '#1B1426') + piezas(328, 118, [['nadie lo entiende', 'd']], 16) + [82, 98, 114, 130, 146].map(function (x) { return D('M' + x + ' 158V214', 0, '#A9B4CE', 6); }).join('') + insectoL(110, 190, .6) + piezas(112, 246, [['encierro', 'f']], 16) + manzana(328, 186, 1.1) + D('M268 172H292M262 188H290M268 204H292', 0, '#fff', 4) + piezas(328, 246, [['padre autoritario', 'r']], 16), 280, 'Trabajo, incomunicación, encierro y autoridad'); };
  LAM.rompec = function () { return svg(cmDefs() + orgFondo(206, '#23551F', '#0A180A', 'rz') + puzL(52, 48, '#5CCBFF') + puzL(118, 78, '#FFB54A') + puzL(188, 42, '#FF8DBB') + T(74, 78, 'final', 13, '#1B1426') + T(141, 108, 'inicio', 13, '#1B1426') + T(211, 72, 'nudo', 13, '#1B1426') + flecha('M256 82H292', LI) + punta(298, 82, 0, LI) + persona(358, 92, .78, -1, { f: 0, p: 'a', h: 'b', r: 'c' }) + foco2(400, 50, 1) + piezas(140, 168, [['historia en desorden', 'd']], 15) + piezas(358, 168, [['lector activo', 'r']], 15), 206, 'El lector activo arma la historia desordenada'); };
  LAM.viejomar = function () { return svg(cmDefs() + orgFondo(232, '#14506B', '#081C2C', 'vm') + C(388, 42, 18, '#FFD21A') + persona(104, 72, .55, 1, { f: 0, p: 'b', h: 'c', r: 'a' }) + D('M44 92H176L160 118H62Z', '#C98A4A', '#5E3A18', 3) + D('M130 66L196 46L244 128', 0, '#fff', 2.5) + olasL(16, 122, 408) + pezL(286, 154, 1) + D('M52 164C76 146 104 150 122 164C104 176 76 178 52 164ZM84 152L94 136L102 152M52 164L36 152L40 164L36 176Z', '#8B95B0', '#2A3050', 2.5) + C(110, 161, 2.2, '#1B1426') + piezas(84, 204, [['tiburones', 'o']], 15) + piezas(286, 204, [['tres días de lucha', 'd']], 15), 232, 'Santiago en su bote, el pez espada y un tiburón'); };
  LAM.dignidad = function () { return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'dg') + D('M220 20V186', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + pezL(106, 80, .95, 1) + piezas(112, 140, [['destruido', 'o']], 17) + T(112, 178, 'pierde la pesca', 15, '#fff') + persona(306, 90, .78, 1, { f: 0, p: 'b', h: 'c', r: 'a' }) + coraL(370, 78, .85) + piezas(328, 146, [['no derrotado', 'r']], 17) + T(328, 180, 'conserva su valor', 15, '#fff'), 206, 'Pierde el pez pero no la dignidad'); };
  LAM.icebergfig = function () { return svg(cmDefs() + orgFondo(232, '#14506B', '#081C2C', 'ic') + D('M190 78L212 34L236 52L258 78Z', '#fff', '#8BBFE0', 3) + D('M168 86L280 86L304 136L262 200L206 206L150 150Z', '#5CA8E0', '#2A6A9E', 3) + olasL(16, 82, 144) + olasL(286, 82, 144) + T(82, 52, 'lo dicho: 1/8', 17, '#fff') + T(76, 136, 'lo sugerido:', 17, '#FFE27A') + T(76, 158, '7/8', 20, '#FFE27A') + T(226, 128, 'miedo', 15, '#1B1426') + T(226, 152, 'amor', 15, '#1B1426') + T(226, 176, 'pasado', 15, '#1B1426') + T(366, 136, 'el lector', 16, '#fff') + T(366, 156, 'lo descubre', 16, '#fff'), 232, 'Un octavo del iceberg se ve y siete octavos quedan ocultos'); };
  // ---- fin Lit vanguardismo ----
  // ---- Lit renacimiento ----
  function bolsaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-9 -16L-16 -28H16L9 -16C30 -4 32 28 0 28C-32 28 -30 -4 -9 -16Z', '#C98A4A', '#5E3A18', 2.5) + D('M-11 -15H11', 0, '#FFD21A', 5) + T(0, 15, '$', 24, '#FFE27A')); }
  function relojL(x, y, r) { return C(x, y, r, '#fff', ' stroke="#5A6488" stroke-width="4"') + D('M' + x + ' ' + (y - r * .6) + 'V' + y + 'L' + (x + r * .45) + ' ' + (y + r * .2), 0, '#1B1426', 4); }
  function casaL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 34V-6H34V34Z', c || '#FFB54A', '#3A2412', 2.5) + D('M-42 -4L0 -38L42 -4Z', '#A8432A', '#3A1408', 2.5) + D('M-9 34V10H9V34Z', '#4A2C10') + R(-27, 4, 12, 12, 1, '#9BE4FF', ' stroke="#3A2412" stroke-width="1.5"') + R(15, 4, 12, 12, 1, '#9BE4FF', ' stroke="#3A2412" stroke-width="1.5"')); }
  function burroL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-22 10V34M-10 12V34M10 12V34M20 10V34', 0, '#6B7490', 6) + E(0, 2, 29, 15, '#8B95B0', ' stroke="#3A4466" stroke-width="2"') + D('M18 -4L34 -26L44 -20L52 -8L44 -2L36 -8L28 8Z', '#8B95B0', '#3A4466', 2) + D('M34 -24L28 -44L38 -28M39 -26L42 -44L44 -22', '#8B95B0', '#3A4466', 2) + C(41, -14, 2.4, '#1B1426') + D('M-28 -2Q-38 8 -34 20', 0, '#6B7490', 3)); }
  LAM.tragshakes = function (N) { return zz3(N, 'Otelo, Macbeth, El rey Lear y Julio César', [
    function () { return persona(70, 92, .72, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + D('M124 60H176V108H124Z', '#fff', '#8B99BC', 2) + D('M132 68H168V100H132Z', 0, '#E3222E', 2, ' stroke-dasharray="4 4"') + coraL(150, 84, .4) + piezas(108, 153, [['celos', 'f']], 15); },
    function () { return coronaL(76, 78, 1.1) + espadaL(146, 82, .95, 18) + D('M152 46C146 56 146 62 152 62C158 62 158 56 152 46Z', '#E3222E') + piezas(108, 153, [['ambición', 'd']], 15); },
    function () { return persona(66, 92, .72, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + coronaL(66, 50, .55) + nubeLl(150, 78, 1.05, 1) + piezas(108, 153, [['ingratitud', 'i']], 15); },
    function () { return columnaL(60, 46, 62, 24) + espadaL(112, 82, .8, 160) + D('M150 58Q132 84 150 110M150 58Q190 84 150 110', 0, LI, 5) + [64, 76, 90, 102].map(function (y) { return E(142, y, 6, 3.5, LI) + E(170, y, 6, 3.5, LI); }).join('') + piezas(108, 153, [['traición', 'r']], 15); }]); };
  LAM.teoantropo = function () { return svg(cmDefs() + orgFondo(222, '#14506B', '#081C2C', 'ta') + C(106, 88, 56, 'none', ' stroke="#8B99BC" stroke-width="2" stroke-dasharray="5 6"') + D('M106 62V112M88 78H124', 0, '#FFD21A', 9) + persona(46, 98, .36, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + persona(166, 98, .36, -1, { f: 1, p: 'a', h: 'b', r: 'b' }) + flecha('M196 88H238', LI) + punta(244, 88, 0, LI) + C(334, 88, 56, 'none', ' stroke="#8B99BC" stroke-width="2" stroke-dasharray="5 6"') + persona(334, 90, .75, 1, { f: 0, p: 'a', h: 'a', r: 'c' }) + D('M394 76V102M384 86H404', 0, '#FFD21A', 5) + libro(276, 92, .38, ['', '']) + piezas(106, 176, [['teocentrismo', 'i']], 16) + piezas(334, 176, [['antropocentrismo', 'r']], 16) + T(106, 208, 'Edad Media', 15, '#fff') + T(334, 208, 'Renacimiento', 15, '#fff'), 222, 'Del teocentrismo medieval al antropocentrismo renacentista'); };
  LAM.rasgosren = function () { return svg(cmDefs() + orgFondo(280, '#23551F', '#0A180A', 'rr') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + columnaL(112, 30, 42, 22) + piezas(112, 114, [['clásicos', 'd']], 16) + arbolL(306, 62, .85) + D('M334 92Q350 78 366 92T398 92', 0, '#5CCBFF', 5) + C(372, 46, 13, '#FFD21A') + piezas(328, 114, [['naturaleza', 'r']], 16) + persona(112, 190, .58, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + D('M74 172L60 160M150 172L164 160M112 144V150', 0, '#FFD21A', 4) + piezas(112, 240, [['optimismo', 'i']], 16) + hojaTx(300, 152, 56, 62, 5, { 0: '#FFE27A' }) + piezas(328, 240, [['forma medida', 'f']], 16), 280, 'Clásicos, naturaleza, optimismo y medida'); };
  LAM.tresitalia = function () { return svg(cmDefs() + orgFondo(230, '#6B2348', '#1D0A16', 'tl') + D('M150 22V208M290 22V208', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + [[80, 'Dante', 'Beatriz', '100 cantos', 'd', 'b'], [220, 'Petrarca', 'Laura', '366 poemas', 'f', 'a'], [360, 'Boccaccio', 'Fiammetta', '100 cuentos', 'i', 'c']].map(function (q, k) { return persona(q[0], 74, .66, 1, { f: 1, p: 'a', h: 'bab'[k], r: 'dba'[k] }) + coraL(q[0] + 38, 44, .42) + piezas(q[0], 132, [[q[2], q[4]]], 15) + T(q[0], 168, q[1], 16, '#fff') + T(q[0], 194, q[3], 15, LI); }).join(''), 230, 'Dante, Petrarca y Boccaccio con sus amadas y sus obras'); };
  LAM.petrarquismo = function () { return svg(cmDefs() + orgFondo(214, '#4A2C78', '#150C26', 'pq') + persona(220, 96, .85, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + coraL(220, 38, .55) + fuegoS(108, 86, 1.15) + D('M332 48V120M301 66L363 102M363 66L301 102', 0, '#5CCBFF', 6) + piezas(108, 160, [['arde', 'i']], 17) + piezas(220, 160, [['el poeta', 'r']], 17) + piezas(332, 160, [['se hiela', 'd']], 17) + T(220, 196, 'goza y sufre a la vez', 15, '#fff'), 214, 'El enamorado arde y se hiela a la vez'); };
  LAM.arquetipos = function () { return lineasL('aq', 226, '#6B4212', '#1E1206', [['Romeo', 'f', 'amor', coraL(192, 36, .5)], ['Hamlet', 'd', 'duda', calavL(192, 87, .5)], ['Otelo', 'r', 'celos', caraT(192, 138, 14, '#9BE86B', 'enojo')], ['Macbeth', 'i', 'ambición', coronaL(192, 188, .55)]], 'Romeo es amor, Hamlet duda, Otelo celos y Macbeth ambición'); };
  LAM.veronafig = function () { return svg(cmDefs() + orgFondo(216, '#6B2348', '#1D0A16', 'vf') + casaL(78, 86, 1.15, '#5CCBFF') + casaL(362, 86, 1.15, '#FF8DBB') + persona(184, 100, .7, 1, { f: 0, p: 'a', h: 'a', r: 'b' }) + persona(256, 100, .7, -1, { f: 1, p: 'a', h: 'b', r: 'a' }) + coraL(220, 60, .55) + piezas(78, 158, [['Montesco', 'd']], 15) + piezas(220, 158, [['Romeo', 'd'], ['Julieta', 'f']], 15) + piezas(362, 158, [['Capuleto', 'f']], 15) + T(220, 196, 'el odio de dos familias destruye a sus hijos', 15, '#fff'), 216, 'Romeo Montesco y Julieta Capuleto entre dos casas enemigas'); };
  LAM.serono = function () { return svg(cmDefs() + orgFondo(216, '#14506B', '#081C2C', 'sn') + persona(220, 100, .85, 1, { f: 0, p: 'a', h: 'a', r: 'd' }) + calavL(278, 104, .75) + T(108, 62, 'ser', 26, LI) + T(108, 92, 'sufrir y seguir', 15, '#fff') + T(350, 62, 'no ser', 26, '#FF8DBB') + T(356, 88, 'morir', 15, '#fff') + D('M176 74H152', 0, '#8B99BC', 3) + D('M270 62H296', 0, '#8B99BC', 3) + piezas(220, 176, [['¿y qué hay después?', 'i']], 17), 216, 'Hamlet duda entre seguir viviendo o morir'); };
  LAM.lineaneo = function () { return svg(cmDefs() + orgFondo(200, '#4A5A18', '#141A0A', 'ln') + [['Renacimiento', 'XV - XVI', 'medida', 'd'], ['Barroco', 'XVII', 'exceso', 'f'], ['Neoclásico', 'XVII - XVIII', 'razón', 'r'], ['Romántico', 'XIX', 'emoción', 'i']].map(function (q, k) { var x = 62 + k * 105; return C(x, 60, 25, ['#5CCBFF', '#FF8DBB', LI, '#FFB54A'][k], ' stroke="#0E1024" stroke-width="2.5"') + [columnaL(x, 38, 20, 12), D('M' + x + ' 60q0 -8 7 -5 7 5 0 12 -11 6 -15 -5 0 -19 13 -18 16 6 13 18', 0, '#1B1426', 3.5), D('M' + (x - 9) + ' 66a11 11 0 1 1 18 0l-3 6h-12z', '#FFF2A8', '#1B1426', 2), coraL(x, 62, .48)][k] + (k < 3 ? D('M' + (x + 31) + ' 60H' + (x + 62), 0, '#fff', 3.5) + punta(x + 69, 60, 0, '#fff') : '') + T(x, 112, q[0], 14.5, '#fff') + T(x, 134, q[1], 14, '#FFE27A') + piezas(x, 164, [[q[2], q[3]]], 14); }).join(''), 200, 'Renacimiento, Barroco, Neoclasicismo y Romanticismo'); };
  LAM.tresunidades = function () { return svg(cmDefs() + orgFondo(204, '#14506B', '#081C2C', 'tu') + D('M150 22V182M290 22V182', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(56, 78, .6, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + persona(104, 78, .6, -1, { f: 1, p: 'a', h: 'a', r: 'b' }) + casaL(220, 72, 1) + relojL(360, 72, 33) + piezas(80, 134, [['acción', 'f']], 17) + piezas(220, 134, [['lugar', 'i']], 17) + piezas(360, 134, [['tiempo', 'd']], 17) + T(80, 172, 'un conflicto', 15, '#fff') + T(220, 172, 'un solo sitio', 15, '#fff') + T(360, 172, 'un día', 15, '#fff'), 204, 'Unidad de acción, de lugar y de tiempo'); };
  LAM.siforzado = function () { return svg(cmDefs() + orgFondo(222, '#4A2C78', '#150C26', 'sf') + D('M220 20V202', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(54, 100, .66, 1, { f: 1, p: 'a', h: 'a', r: 'a' }) + persona(110, 104, .6, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + persona(170, 100, .66, -1, { f: 0, p: 'a', h: 'c', r: 'a' }) + bolsaL(82, 52, .5) + piezas(112, 166, [['madre', 'o'], ['Francisca', 'd'], ['don Diego', 'f']], 12) + T(112, 200, 'un «sí» con miedo', 15, '#fff') + persona(290, 100, .72, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + persona(362, 100, .72, -1, { f: 0, p: 'a', h: 'a', r: 'c' }) + coraL(326, 56, .55) + piezas(328, 166, [['Francisca', 'd'], ['don Carlos', 'r']], 14) + T(328, 200, 'un «sí» libre', 15, '#fff'), 222, 'El sí forzado y el sí libre'); };
  LAM.fabulasfig = function () { return svg(cmDefs() + orgFondo(212, '#23551F', '#0A180A', 'ff') + burroL(94, 88, 1.15) + D('M156 88L196 106', 0, '#FFD21A', 7) + [[206, 64], [226, 82]].map(function (q) { return E(q[0], q[1], 7, 5.5, LI) + D('M' + (q[0] + 6) + ' ' + q[1] + 'V' + (q[1] - 22), 0, LI, 3.5); }).join('') + persona(330, 88, .75, 1, { f: 1, p: 'a', h: 'b', r: 'c' }) + D('M312 26H348L352 50H308Z', '#E9F1FF', '#5A6488', 2.5) + globo(364, 30, 58, 36, 352, 74, '#fff') + T(393, 53, '$ $', 15, '#23551F') + piezas(114, 160, [['El burro flautista', 'r']], 15) + piezas(330, 160, [['La lechera', 'i']], 15) + T(114, 194, 'suerte no es talento', 15, '#fff') + T(330, 194, 'no te adelantes', 15, '#fff'), 212, 'El burro flautista y la lechera'); };
  // ---- fin Lit renacimiento ----
  // ---- Lit clasicismo ----
  function columnaL(x, y, h, w) { return R(x - w / 2 - 6, y, w + 12, 9, 2, '#F4F6FF', ' stroke="#5A6488" stroke-width="1.5"') + R(x - w / 2, y + 9, w, h, 0, '#DCE4F6', ' stroke="#5A6488" stroke-width="1.5"') + D('M' + (x - w / 5) + ' ' + (y + 12) + 'V' + (y + h + 6) + 'M' + (x + w / 5) + ' ' + (y + 12) + 'V' + (y + h + 6), 0, '#A9B4CE', 2.5) + R(x - w / 2 - 6, y + h + 9, w + 12, 9, 2, '#F4F6FF', ' stroke="#5A6488" stroke-width="1.5"'); }
  function rayoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M6 -30L-16 4H-2L-8 30L16 -8H2Z', '#FFD21A', '#9A5E00', 2)); }
  function balanzaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 -28V26M-14 28H14M-28 -20H28M-28 -20L-38 4M-28 -20L-18 4M28 -20L18 4M28 -20L38 4', 0, '#FFD21A', 3.5) + D('M-40 4H-16A12 10 0 0 1 -40 4ZM16 4H40A12 10 0 0 1 16 4Z', '#FFB54A', '#8A4200', 2)); }
  function arcoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-10 -36Q30 0 -10 36', 0, '#C98A4A', 6) + D('M-10 -36L-20 0L-10 36', 0, '#fff', 2) + D('M-24 0H34', 0, '#E9F1FF', 4) + D('M30 -7L44 0L30 7Z', '#E9F1FF', '#5A6488', 1.5)); }
  function anilloL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', C(0, 6, 17, 'none', ' stroke="#FFD21A" stroke-width="7"') + D('M-9 -14L0 -28L9 -14L0 -8Z', '#9BE4FF', '#0B4A72', 2)); }
  LAM.partesodisea = function (N) { return zz3(N, 'Telemaquia, aventuras y venganza', [
    function () { return persona(64, 92, .72, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + T(124, 78, '¿papá?', 17, '#fff') + naveL(158, 104, .5) + piezas(108, 153, [['Telémaco busca', 'r']], 14); },
    function () { return naveL(84, 92, .8) + olasL(34, 128, 100) + C(168, 78, 30, '#8AA06A', ' stroke="#3E4E22" stroke-width="2.5"') + E(168, 72, 13, 9, '#fff', ' stroke="#1B1426" stroke-width="2"') + C(168, 72, 5, '#1B1426') + D('M154 94Q168 86 182 94', 0, '#1B1426', 4) + piezas(108, 153, [['monstruos y mar', 'd']], 14); },
    function () { return arcoL(80, 86, 1) + [148, 166, 184].map(function (x) { return C(x, 86, 13, 'none', ' stroke="#FFD21A" stroke-width="4"'); }).join('') + piezas(108, 153, [['la prueba del arco', 'i']], 14); }]); };
  LAM.tragicos = function (N) { return zz3(N, 'Esquilo, Sófocles y Eurípides', [
    function () { return mascT(74, 84, .85, 1) + mascT(142, 84, .85, 1) + rayoL(182, 62, .6) + piezas(108, 153, [['2 actores', 'd']], 15); },
    function () { return [50, 108, 166].map(function (x) { return mascT(x, 84, .8, 1); }).join('') + piezas(108, 153, [['3 actores', 'i']], 15); },
    function () { return mascT(76, 84, .95, 1) + coraL(148, 84, 1, 1) + piezas(108, 153, [['pasiones humanas', 'f']], 14); }]); };
  LAM.trescantares = function (N) { return zz3(N, 'Destierro, bodas y afrenta de Corpes', [
    function () { return castL(56, 90, .72) + persona(128, 92, .72, 1, { f: 0, p: 'a', h: 'c', r: 'c' }) + D('M162 92H184', 0, '#FFB54A', 5) + punta(192, 92, 0, '#FFB54A') + piezas(108, 153, [['sale de Castilla', 'i']], 14); },
    function () { return anilloL(74, 84, 1) + anilloL(142, 84, 1) + coronaL(108, 58, .6) + piezas(108, 153, [['bodas y perdón', 'r']], 14); },
    function () { return arbolL(44, 88, .95) + arbolL(176, 88, .95) + persona(92, 98, .58, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + persona(130, 98, .58, -1, { f: 1, p: 'a', h: 'a', r: 'a' }) + D('M108 50V60M108 66V68', 0, '#FF5A4E', 6) + piezas(108, 153, [['robledo de Corpes', 'f']], 14); }]); };
  LAM.tresreinos = function (N) { return zz3(N, 'Infierno, purgatorio y paraíso', [
    function () { return [0, 1, 2, 3].map(function (k) { return E(82, 52 + k * 20, 56 - k * 14, 11 - k * 1.8, ['#FF7A1A', '#E8501A', '#C8321A', '#8A1A12'][k], ' stroke="#4A0A08" stroke-width="2"'); }).join('') + fuegoS(168, 88, .8) + piezas(108, 153, [['9 círculos', 'i']], 15); },
    function () { return D('M28 128L46 108H60L72 88H84L96 66H120L132 88H144L156 108H170L188 128Z', '#8A7A5E', '#3E3422', 2.5) + arbolL(108, 50, .45) + persona(66, 76, .32, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + piezas(108, 153, [['7 terrazas', 'r']], 15); },
    function () { return [44, 33, 22].map(function (r, k) { return C(108, 84, r, 'none', ' stroke="' + ['#5CCBFF', '#9BE4FF', '#FFF2A8'][k] + '" stroke-width="4"'); }).join('') + C(108, 84, 12, '#FFD21A', ' class="pulso"') + [[36, 60], [180, 60], [36, 110], [180, 110]].map(function (q) { return D('M' + q[0] + ' ' + (q[1] - 9) + 'l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3Z', '#fff'); }).join('') + piezas(108, 153, [['9 cielos', 'd']], 15); }]); };
  LAM.clasicocar = function () { return svg(cmDefs() + orgFondo(216, '#14506B', '#081C2C', 'cl') + D('M60 74L220 24L380 74Z', '#F4F6FF', '#5A6488', 3) + T(220, 62, 'CLÁSICO', 19, '#1B1426') + [100, 180, 260, 340].map(function (x) { return columnaL(x, 78, 74, 26); }).join('') + ['mitos', 'equilibrio', 'destino', 'ser humano'].map(function (t, k) { return piezas([66, 164, 264, 366][k], 194, [[t, 'dirf'[k]]], 15); }).join(''), 216, 'Templo griego con los rasgos del clasicismo'); };
  LAM.rasgosclas = function () { return svg(cmDefs() + orgFondo(280, '#6B4212', '#1E1206', 'rc') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + rayoL(112, 60, 1.1) + piezas(112, 114, [['mitología', 'i']], 16) + balanzaL(328, 58, .95) + piezas(328, 114, [['equilibrio', 'r']], 16) + D('M58 206Q86 160 112 196T166 176', 0, '#FF8DBB', 5) + C(58, 206, 8, '#FF8DBB') + D('M160 186L180 204', 0, '#E9F1FF', 4) + D('M160 204L180 186', 0, '#E9F1FF', 4) + piezas(112, 240, [['destino', 'f']], 16) + persona(328, 186, .62, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + piezas(328, 240, [['ser humano', 'd']], 16), 280, 'Mitología, equilibrio, destino y ser humano'); };
  LAM.rutaodiseo = function () { return svg(cmDefs() + orgFondo(244, '#14506B', '#081C2C', 'ro') + D('M56 60Q120 30 150 74T236 92T300 160T384 176', 0, '#FFE27A', 4, ' stroke-dasharray="7 8"') + castL(56, 62, .5) + T(56, 104, 'Troya', 15, '#FFB54A') + C(150, 84, 17, '#8AA06A', ' stroke="#3E4E22" stroke-width="2"') + E(150, 81, 8, 5.5, '#fff') + C(150, 81, 3, '#1B1426') + T(150, 124, 'Polifemo', 14, '#fff') + D('M230 104V80M230 82H250L246 92H230', '#FF8DBB', '#8A1E4E', 2) + C(236, 104, 9, '#FF8DBB') + T(236, 62, 'Circe', 14, '#fff') + naveL(238, 158, .6) + olasL(206, 186, 72) + T(314, 122, 'Calipso, 7 años', 14, '#fff', 'start') + D('M362 196L386 172L410 196V212H362Z', '#FFB54A', '#5E3A18', 2.5) + coraL(386, 198, .3) + T(386, 230, 'Ítaca', 15, LI) + piezas(94, 200, [['10 años de viaje', 'd']], 15), 244, 'Viaje de Odiseo de Troya a Ítaca'); };
  LAM.itacafig = function () { return svg(cmDefs() + orgFondo(232, '#4A2C78', '#150C26', 'it') + persona(74, 92, .8, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + R(132, 48, 74, 80, 3, '#8A5A2E', ' stroke="#4A2C10" stroke-width="3"') + [0, 1, 2, 3, 4].map(function (k) { return D('M142 ' + (60 + k * 13) + 'H196', 0, ['#FF8DBB', '#FFD21A', '#5CCBFF', '#9BE86B', '#FF8DBB'][k], 6); }).join('') + piezas(130, 170, [['Penélope: fidelidad', 'r']], 15) + T(130, 204, 'teje de día, desteje de noche', 14, '#fff') + D('M244 26V206', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + [290, 336, 382].map(function (x, k) { return persona(x, 98, .6, k % 2 ? -1 : 1, { f: 0, p: 'a', h: 'abc'[k], r: 'acd'[k] }); }).join('') + piezas(336, 170, [['pretendientes', 'f']], 15) + T(336, 204, 'comen lo ajeno', 14, '#fff'), 232, 'Penélope teje y los pretendientes ocupan la casa'); };
  LAM.teatrogr = function () { return svg(cmDefs() + orgFondo(232, '#6B2348', '#1D0A16', 'tg') + [150, 118, 86].map(function (r, k) { return D('M' + (220 - r) + ' 112A' + r + ' ' + (r * .55) + ' 0 0 0 ' + (220 + r) + ' 112', 0, ['#A9B4CE', '#C9D3EE', '#E9EFFC'][k], 13); }).join('') + mascT(188, 68, 1.05, 1) + mascT(254, 68, 1.05) + piezas(220, 212, [['tragedia', 'd'], ['comedia', 'i'], ['coro', 'r']], 15), 232, 'Teatro griego con máscaras de tragedia y comedia'); };
  LAM.ciegove = function () { return svg(cmDefs() + orgFondo(216, '#23551F', '#0A180A', 'cv') + D('M220 20V196', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(92, 92, .85, 1, { f: 0, p: 'b', h: 'c', r: 'd' }) + R(74, 66, 38, 9, 3, '#fff', ' stroke="#5A6488" stroke-width="1.5"') + D('M150 52V138', 0, '#C98A4A', 6) + foco2(178, 60, 1) + piezas(112, 170, [['Tiresias', 'r']], 16) + T(112, 202, 'ciego, pero sabe', 15, '#fff') + persona(306, 92, .85, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + coronaL(306, 46, .7) + T(372, 90, '¿?', 34, '#FFB54A') + piezas(328, 170, [['Edipo', 'i']], 16) + T(328, 202, 've, pero no sabe', 15, '#fff'), 216, 'Tiresias es ciego pero sabe; Edipo ve pero no sabe'); };
  LAM.romacopia = function () { return svg(cmDefs() + orgFondo(200, '#4A5A18', '#141A0A', 'rm') + liraL(74, 74, .95) + columnaL(134, 34, 60, 22) + flecha('M176 76H232', LI) + punta(238, 76, 0, LI) + D('M290 124V82A20 20 0 0 1 330 82V124M338 124V82A20 20 0 0 1 378 82V124', '#E8C48A', '#6B4212', 3) + R(276, 42, 116, 16, 2, '#E8C48A', ' stroke="#6B4212" stroke-width="2"') + piezas(104, 168, [['Grecia: modelo', 'd']], 16) + piezas(334, 168, [['Roma: patria', 'i']], 16), 200, 'Roma imita el modelo griego y exalta a su patria'); };
  LAM.eneasfig = function () { return svg(cmDefs() + orgFondo(230, '#6B4212', '#1E1206', 'ef') + castL(66, 82, .85, '#8B7A8A') + fuegoS(42, 54, .6) + fuegoS(88, 48, .7) + persona(206, 112, .8, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + persona(166, 66, .48, 1, { f: 0, p: 'a', h: 'c', r: 'd' }) + persona(264, 126, .46, 1, { f: 0, p: 'a', h: 'a', r: 'b' }) + flecha('M304 112H344', LI) + punta(350, 112, 0, LI) + columnaL(388, 74, 62, 24) + piezas(64, 178, [['Troya', 'f']], 15) + piezas(212, 178, [['Anquises, Eneas, Ascanio', 'i']], 14) + piezas(386, 178, [['Roma', 'r']], 15) + T(212, 212, 'pasado, deber y futuro', 15, '#fff'), 230, 'Eneas huye de Troya con su padre y su hijo'); };
  LAM.medievalfig = function () { return svg(cmDefs() + orgFondo(214, '#4A2C78', '#150C26', 'mf') + castL(78, 84, 1.05) + D('M190 128V76L220 50L250 76V128Z', '#C9D3EE', '#3A4466', 2.5) + D('M220 50V26M211 34H229', 0, '#FFD21A', 4.5) + D('M210 128V108A10 10 0 0 1 230 108V128Z', '#4A2C10') + C(220, 84, 8, '#5CCBFF', ' stroke="#3A4466" stroke-width="2"') + persona(346, 92, .72, 1, { f: 0, p: 'a', h: 'a', r: 'c' }) + liraL(392, 92, .55) + piezas(78, 160, [['castillo', 'd']], 16) + piezas(220, 160, [['iglesia', 'i']], 16) + piezas(362, 160, [['plaza', 'r']], 16) + T(78, 194, 'caballeros', 14, '#fff') + T(220, 194, 'clérigos', 14, '#fff') + T(362, 194, 'juglares', 14, '#fff'), 214, 'Castillo, iglesia y plaza'); };
  LAM.rasgosmed = function () { return svg(cmDefs() + orgFondo(280, '#14506B', '#081C2C', 'rg') + D('M220 20V260M20 140H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + D('M112 28V90M90 48H134', 0, '#FFD21A', 9) + piezas(112, 114, [['teocentrismo', 'i']], 16) + libro(328, 60, .95, ['', '']) + piezas(328, 114, [['enseñar', 'd']], 16) + persona(92, 186, .6, 1, { f: 0, p: 'a', h: 'a', r: 'c' }) + D('M126 176q10 8 0 18M138 168q18 16 0 34', 0, LI, 4) + piezas(112, 240, [['voz del juglar', 'r']], 16) + escudoL(310, 186, .75) + espadaL(354, 184, .75, 12) + piezas(328, 240, [['honor', 'f']], 16), 280, 'Teocentrismo, enseñanza, voz y honor'); };
  LAM.donnangel = function () { return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'da') + persona(84, 100, .75, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + coraL(124, 62, .45) + D('M176 74C140 60 142 110 190 116M256 74C292 60 290 110 242 116', '#F4F6FF', '#5A6488', 2.5) + persona(216, 92, .82, 1, { f: 1, p: 'a', h: 'b', r: 'd' }) + E(216, 36, 24, 6, 'none', ' stroke="#FFD21A" stroke-width="4"') + flecha('M300 84H336', LI) + punta(342, 84, 0, LI) + C(382, 80, 24, '#FFD21A', ' class="pulso"') + D('M382 42V50M382 110V118M344 60L352 66M420 60L412 66', 0, '#FFD21A', 4) + piezas(84, 172, [['poeta', 'r']], 16) + piezas(216, 172, [['Beatriz', 'f']], 16) + piezas(382, 172, [['Dios', 'i']], 16), 206, 'La mujer ángel conduce al poeta hacia Dios'); };
  LAM.tresnum = function () { return svg(cmDefs() + orgFondo(206, '#23551F', '#0A180A', 'tn') + [['1', 'selva', '#C9D3EE'], ['33', 'Infierno', '#FF8A5A'], ['33', 'Purgatorio', '#FFD21A'], ['33', 'Paraíso', '#5CCBFF']].map(function (q, k) { var x = 58 + k * 108; return R(x - 40, 34, 80, 64, 9, q[2], ' stroke="#0E1024" stroke-width="2"') + T(x, 78, q[0], 34, '#1B1426') + T(x, 122, q[1], 15, '#fff') + (k < 3 ? T(x + 54, 76, '+', 24, '#fff') : ''); }).join('') + piezas(220, 168, [['= 100 cantos', 'r']], 20), 206, 'Uno más treinta y tres por tres suman cien cantos'); };
  // ---- fin Lit clasicismo ----
  // ---- Lit teoría literaria ----
  // Dibujos de Literatura que sirven en varios temas (x, y = centro; k = escala)
  function espadaL(x, y, k, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ') scale(' + k + ')', D('M-5 18V-34L0 -44L5 -34V18Z', '#E9F1FF', '#5A6488', 2) + D('M0 -34V16', 0, '#A9B4CE', 2) + R(-17, 17, 34, 7, 3, '#FFB54A', ' stroke="#8A4200" stroke-width="2"') + R(-4, 24, 8, 16, 3, '#8A5A2E', ' stroke="#4A2C10" stroke-width="1.5"') + C(0, 43, 5, '#FFD21A', ' stroke="#8A4200" stroke-width="1.5"')); }
  function escudoL(x, y, k, c, h) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-26 -30H26V2C26 22 10 32 0 37C-10 32 -26 22 -26 2Z', c || '#E3222E', '#FFD21A', 4) + (h || D('M0 -26V30M-23 -4H23', 0, '#FFD21A', 5))); }
  function liraL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-14 -22V22M-5 -22V24M5 -22V24M14 -22V22', 0, '#fff', 2) + D('M-26 -36C-40 -20 -36 8 -20 24M26 -36C40 -20 36 8 20 24', 0, '#FFD21A', 7) + D('M-31 -22H31', 0, '#C98A4A', 6) + D('M-24 20H24L18 38H-18Z', '#FFB54A', '#8A4200', 2.5)); }
  function mascT(x, y, k, t) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-24 -28C-8 -34 8 -34 24 -28C28 0 20 28 0 34C-20 28 -28 0 -24 -28Z', t ? '#5CCBFF' : '#FFD21A', t ? '#0B4A72' : '#9A5E00', 2.5) + D(t ? 'M-16 -8L-6 -12M6 -12L16 -8' : 'M-16 -10Q-11 -17 -6 -10M6 -10Q11 -17 16 -10', 0, '#1B1426', 4) + (t ? D('M-11 18Q0 4 11 18Z', '#1B1426') + D('M-12 -2V8', 0, '#fff', 4) : D('M-13 6Q0 26 13 6Z', '#1B1426'))); }
  function lunaL(x, y, r, c) { return D('M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + (x + r) + ' ' + y + 'A' + (r * .8) + ' ' + (r * .8) + ' 0 0 1 ' + x + ' ' + (y - r) + 'Z', c || '#FFF2A8', '#9A5E00', 1.5); }
  function castL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 34V-18H-26V-26H-18V-18H-10V-26H-2V-18H2V-26H10V-18H18V-26H26V-18H34V34Z', c || '#A9B4CE', '#3A4466', 2.5) + D('M-46 34V-34H-40V-42H-34V-34H-28V-42H-22V34Z', c || '#C9D3EE', '#3A4466', 2.5) + D('M46 34V-34H40V-42H34V-34H28V-42H22V34Z', c || '#C9D3EE', '#3A4466', 2.5) + D('M-10 34V14A10 10 0 0 1 10 14V34Z', '#4A2C10', '#1B1426', 2) + R(-38, -20, 8, 14, 3, '#1B2238') + R(30, -20, 8, 14, 3, '#1B2238')); }
  function plumaL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') rotate(28) scale(' + k + ')', D('M0 30C-14 6 -12 -24 6 -42C16 -20 14 8 0 30Z', c || '#E9F1FF', '#5A6488', 2) + D('M3 -30L0 40', 0, '#5A6488', 2.5) + D('M-8 0L1 -6M-7 -14L2 -20M10 -2L1 6', 0, '#A9B4CE', 2)); }
  function coraL(x, y, k, roto) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 30C-40 4 -30 -28 -12 -26C-4 -25 0 -18 0 -14C0 -18 4 -25 12 -26C30 -28 40 4 0 30Z', '#E3222E', '#7A0A14', 2.5) + (roto ? D('M0 -14L-7 -2L6 6L-4 16L0 28', 0, '#1B1426', 3.5) : D('M-17 -12Q-14 -18 -8 -18', 0, '#fff', 3))); }
  function naveL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 12V-46', 0, '#8A5A2E', 5) + D('M-30 -40H30C24 -24 24 -14 30 -2H-30C-24 -14 -24 -24 -30 -40Z', c || '#E9F1FF', '#5A6488', 2) + D('M-50 -2C-50 6 -46 10 -40 10H40C48 10 52 2 50 -10L58 -14C58 12 46 26 34 26H-30C-46 26 -56 14 -58 -4Z', '#C98A4A', '#5E3A18', 2.5) + C(38, 2, 4, '#1B1426') + D('M-24 24L-32 38M-6 24L-14 38M12 24L4 38', 0, '#FFB54A', 3.5)); }
  function olasL(x, y, w) { var s = 'M' + x + ' ' + y, i; for (i = 0; i < w / 24; i++) s += 'q6 -9 12 0t12 0'; return D(s, 0, '#5CCBFF', 4); }
  function coronaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-24 14L-28 -14L-12 0L0 -20L12 0L28 -14L24 14Z', '#FFD21A', '#9A5E00', 2.5) + C(0, 5, 4, '#E3222E') + C(-14, 7, 3, '#5CCBFF') + C(14, 7, 3, '#5CCBFF')); }
  function calavL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-22 6C-30 -30 30 -30 22 6L14 12V24H-14V12Z', '#F4F6FF', '#5A6488', 2.5) + E(-9, 0, 6, 7, '#1B1426') + E(9, 0, 6, 7, '#1B1426') + D('M0 8L-3 13H3Z', '#1B1426') + D('M-6 18V24M0 18V24M6 18V24', 0, '#5A6488', 2)); }
  function arbolL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-5, 4, 10, 30, 2, '#8A5A2E', ' stroke="#4A2C10" stroke-width="1.5"') + C(-14, -4, 16, c || '#35A64A') + C(14, -4, 16, c || '#35A64A') + C(0, -18, 19, c || '#4CC25F')); }
  function ovejaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-10 12V22M10 12V22', 0, '#1B1426', 4) + C(-12, 0, 11, '#fff') + C(0, -5, 13, '#fff') + C(12, 1, 11, '#fff') + E(0, 6, 18, 9, '#fff') + E(24, -4, 8, 10, '#3A3148') + C(26, -6, 1.8, '#fff')); }
  function telonL(x, y, w, h) { return R(x, y, w, h, 4, '#2B1230') + D('M' + x + ' ' + y + 'H' + (x + w * .3) + 'Q' + (x + w * .24) + ' ' + (y + h * .6) + ' ' + x + ' ' + (y + h) + 'ZM' + (x + w) + ' ' + y + 'H' + (x + w * .7) + 'Q' + (x + w * .76) + ' ' + (y + h * .6) + ' ' + (x + w) + ' ' + (y + h) + 'Z', '#E3222E', '#7A0A14', 2) + D('M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + 12) + 'Q' + (x + w * .875) + ' ' + (y + 24) + ' ' + (x + w * .75) + ' ' + (y + 12) + 'T' + (x + w * .5) + ' ' + (y + 12) + 'T' + (x + w * .25) + ' ' + (y + 12) + 'T' + x + ' ' + (y + 12) + 'Z', '#FF5A4E', '#7A0A14', 2) + D('M' + (x - 6) + ' ' + (y + h) + 'H' + (x + w + 6), 0, '#C98A4A', 7); }
  function golondL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M0 0C-10 -16 -26 -18 -34 -14C-24 -8 -16 0 -8 8C-14 14 -20 20 -26 22C-14 22 -4 18 4 10C12 6 18 4 24 6C20 -2 12 -4 8 -4C10 -16 18 -24 26 -28C12 -28 2 -16 0 0Z', '#2B3C8F', '#C9D3EE', 2)); }
  function lineasL(id, alto, a, b, l, desc, w) { // filas: [clase corta, color, texto]
    return svg(cmDefs() + orgFondo(alto, a, b, id) + l.map(function (q, k) { var y = 36 + k * ((alto - 74) / Math.max(1, l.length - 1)); return piezas(w || 84, y, [[q[0], q[1]]], 15) + D('M' + ((w || 84) + 66) + ' ' + y + 'H' + ((w || 84) + 82), 0, '#C9D3EE', 3) + (q[3] || '') + T((w || 84) + (q[3] ? 128 : 94), y + 6, q[2], q[2].length > 28 ? 13.5 : 16, '#fff', 'start'); }).join(''), alto, desc);
  }
  LAM.epicasmay = function (N) { return zz3(N, 'Epopeya, cantar de gesta y poema épico', [
    function () { return naveL(108, 84, .95) + olasL(48, 126, 120) + D('M182 36L168 58H178L166 80', 0, '#FFD21A', 5) + piezas(108, 153, [['héroe + dioses', 'd']], 14); },
    function () { return castL(66, 88, .8) + persona(148, 92, .74, -1, { f: 0, p: 'a', h: 'a', r: 'c' }) + espadaL(184, 86, .8, 14) + piezas(108, 153, [['caballero medieval', 'i']], 14); },
    function () { return hojaTx(34, 44, 84, 82, 6, { 0: '#9BE4FF' }) + plumaL(146, 86, 1) + escudoL(180, 70, .55) + piezas(108, 153, [['autor culto', 'r']], 14); }]); };
  LAM.liricasmay = function (N) { return zz3(N, 'Oda, elegía y égloga', [
    function () { return persona(80, 92, .76, 1, { f: 1, p: 'b', h: 'a', r: 'b' }) + D('M150 60V40M150 108V128M126 84H110M174 84H194M133 67L122 56M167 67L180 54M133 101L122 112M167 101L180 114', 0, '#FFD21A', 4) + C(150, 84, 18, '#FFD21A', ' stroke="#9A5E00" stroke-width="2"') + piezas(108, 153, [['alaba', 'i']], 15); },
    function () { return persona(72, 92, .76, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + D('M126 124V78A22 22 0 0 1 170 78V124Z', '#A9B4CE', '#3A4466', 2.5) + D('M148 72V104M136 84H160', 0, '#3A4466', 5) + piezas(108, 153, [['lamenta', 'd']], 15); },
    function () { return arbolL(44, 84, 1) + persona(98, 92, .74, 1, { f: 0, p: 'a', h: 'a', r: 'c' }) + ovejaL(160, 104, 1.05) + piezas(108, 153, [['pastores', 'r']], 15); }]); };
  LAM.dramasmay = function (N) { return zz3(N, 'Tragedia, comedia y drama', [
    function () { return mascT(74, 82, 1.1, 1) + espadaL(148, 82, .95, 24) + piezas(108, 153, [['final funesto', 'd']], 14); },
    function () { return mascT(108, 82, 1.2) + D('M50 54l8 8M50 72h10M160 62l8 -8M158 80h10', 0, '#FFD21A', 4) + piezas(108, 153, [['final feliz', 'i']], 14); },
    function () { return mascT(72, 82, 1.02, 1) + T(108, 90, '+', 26, '#fff') + mascT(146, 82, 1.02) + piezas(108, 153, [['serio y cómico', 'r']], 14); }]); };
  LAM.simet = function (N) { var f = function (c, h) { return R(4, 32, 212, 142, 0, c) + h; }; return zz3(N, 'Símil, metáfora impura y metáfora pura', [
    function () { return f('#FFD3E2', [0, 1, 2, 3, 4].map(function (i) { return R(4 + i * 44, 32, 22, 142, 0, '#fff', ' fill-opacity=".4"'); }).join('') + R(4, 146, 212, 28, 0, '#E88AAE') +
      // labios
      D('M16 88C30 68 42 70 53 76C64 70 76 68 90 88C76 116 30 116 16 88Z', '#E3264E', '#7A0A24', 2.5) + D('M26 89C40 82 66 82 80 89C66 100 40 100 26 89Z', '#5E0818') + D('M30 87C44 82 62 82 76 87L74 92C60 89 46 89 32 92Z', '#fff') + D('M34 104Q52 110 68 104', 0, '#FF9CB4', 3.5) + D('M36 77Q42 74 47 78', 0, '#FF9CB4', 2.5) +
      // helado con fresas
      D('M144 92L166 160L188 92Z', '#E0A050', '#7A4A18', 2.5) + D('M150 100L176 128M156 122L172 144M184 100L156 128M178 122L162 146', 0, '#A8682A', 2) + C(166, 74, 26, '#FF7FA8', ' stroke="#A82858" stroke-width="2.5"') + D('M141 84Q146 100 152 90Q158 104 166 92Q174 104 180 90Q186 100 191 84Z', '#FF7FA8', '#A82858', 2) + D('M150 64Q156 54 166 54', 0, '#fff', 4, ' stroke-opacity=".8"') +
      [[176, 70], [158, 80], [182, 84]].map(function (q) { return E(q[0], q[1], 1.6, 2.6, '#FFF2A8'); }).join('') + G('translate(172 42)', D('M0 14C-12 6 -12 -6 0 -5C12 -6 12 6 0 14Z', '#E3222E', '#7A0A14', 1.8) + D('M-8 -5L0 -9L8 -5L0 -2Z', '#4EB02A', '#1D5A10', 1.2) + C(-3, 1, 1, '#FFE27A') + C(3, 2, 1, '#FFE27A') + C(0, 7, 1, '#FFE27A')) + piezas(116, 90, [['como', 'r']], 15)); },
    function () { return f('#9AD8FF', C(182, 58, 13, '#FFB54A') + C(182, 58, 20, '#FFB54A', ' fill-opacity=".3"') + nubeE(116, 50, .6) + D('M4 98L38 50L62 82L84 60L116 98Z', '#7E8BC0', '#3A4478', 2) + D('M38 50L28 64L37 61L44 68L49 65ZM84 60L77 67L84 66L92 69Z', '#fff') + D('M4 96Q60 86 110 98L150 174H4Z', '#6CBF4A') + R(110, 98, 106, 76, 0, '#1C8FD6') + D('M110 98H216', 0, '#BDEBFF', 2) +
      D('M58 90C50 100 84 104 74 116C62 130 100 128 104 140C108 150 134 146 150 150L150 128C132 128 134 122 118 118C104 112 112 104 88 100C78 98 68 96 66 90Z', '#4FB4EE', '#1C6EA8', 1.5) + olasL(150, 116, 48) + olasL(138, 134, 72) + olasL(160, 158, 48) +
      // la vida: niño, adulto y anciano junto al río
      [[48, 104, .62, '#FFD21A', 0], [44, 128, .92, '#E3222E', 0], [82, 148, .92, '#6A5AC0', 1]].map(function (q) { return G('translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ')', D('M-4 10V22M4 10V22', 0, '#2B3454', 4) + D('M-8 12C-9 -4 9 -4 8 12Z', q[3], '#1B1426', 1.5) + C(0, -10, 7.5, '#F2C39A', ' stroke="#6E3F22" stroke-width="1"') + D('M-8 -10C-8 -20 8 -20 8 -10C4 -14 -4 -14 -8 -10Z', q[4] ? '#E9EFFC' : '#3A241A') + (q[4] ? D('M12 2V22M12 2Q17 -2 18 3M6 4L12 6', 0, '#5E3A18', 2.5) : '')); }).join('') + piezas(172, 86, [['vida = río', 'i']], 12)); },
    function () { return f('#3A1C4E', C(110, 96, 74, '#FF8DBB', ' fill-opacity=".14"') + D('M22 94C46 54 82 54 110 70C138 54 174 54 198 94C168 156 52 156 22 94Z', '#E3264E', '#5E0818', 3) + D('M42 95C70 78 150 78 178 95C150 134 70 134 42 95Z', '#3A0610') + D('M74 120Q110 104 146 120Q110 134 74 120Z', '#E8627A') + D('M60 134Q110 154 158 134', 0, '#FF9CB4', 4) + D('M62 72Q78 62 92 70', 0, '#FF9CB4', 3.5) +
      [[55, 92, 7], [70, 89, 8.5], [88, 87, 9.5], [107, 86, 10], [126, 87, 9.5], [144, 89, 8.5], [160, 92, 7]].map(function (q) { return C(q[0], q[1], q[2], 'url(#lxAp)', ' stroke="#8FA6C8" stroke-width="1.3"') + C(q[0] - q[2] * .35, q[1] - q[2] * .35, q[2] * .26, '#fff'); }).join('') + [[34, 52], [186, 50], [110, 48], [196, 142]].map(function (q) { return D('M' + q[0] + ' ' + (q[1] - 8) + 'L' + (q[0] + 2) + ' ' + (q[1] - 2) + 'L' + (q[0] + 8) + ' ' + q[1] + 'L' + (q[0] + 2) + ' ' + (q[1] + 2) + 'L' + q[0] + ' ' + (q[1] + 8) + 'L' + (q[0] - 2) + ' ' + (q[1] + 2) + 'L' + (q[0] - 8) + ' ' + q[1] + 'L' + (q[0] - 2) + ' ' + (q[1] - 2) + 'Z', '#fff'); }).join('') + piezas(110, 160, [['solo se dice «perlas»', 'f']], 13)); }]); };
  LAM.figrepite = function (N) { return zz3(N, 'Anáfora, polisíndeton y aliteración', [
    function () { return hojaTx(46, 40, 124, 88, 4, {}) + [54, 73, 91.5].map(function (y) { return R(52, y - 8, 54, 14, 3, '#FFE27A') + T(79, y + 3.5, 'temprano', 11, '#1B1426'); }).join('') + piezas(108, 153, [['al inicio', 'i']], 15); },
    function () { return [40, 85, 131, 176].map(function (x, k) { return caraT(x, 84, 16, '#FFD21A', ['triste', 'alegre', 'burla', 'neutra'][k]); }).join('') + [62, 108, 154].map(function (x) { return T(x, 91, 'y', 20, LI); }).join('') + piezas(108, 153, [['y… y… y…', 'r']], 15); },
    function () { return D('M58 122L70 74Q108 36 160 68L148 122Q104 104 58 122Z', '#FF8DBB', '#8A1E4E', 2.5) + D('M104 110L82 66M106 110L112 52M108 110L140 60', 0, '#8A1E4E', 2.5) + [[40, 60], [178, 56], [186, 96], [34, 98]].map(function (q) { return T(q[0], q[1], 'l', 24, '#5CCBFF'); }).join('') + piezas(108, 153, [['mismo sonido', 'f']], 14); }]); };
  LAM.artepalabra = function () { return svg(cmDefs() + orgFondo(218, '#4A2C78', '#150C26', 'ap') + D('M220 20V198', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + hojaTx(66, 34, 84, 74, 5, {}) + D('M94 46h28M108 32v28', 0, '#E3222E', 7) + T(110, 138, '«Paciente triste»', 16, '#fff') + piezas(110, 176, [['informa', 'd']], 16) + coraL(292, 70, 1.05, 1) + plumaL(354, 68, .95) + T(330, 134, '«Murió mi eternidad', 16, '#fff') + T(330, 152, 'y estoy velándola»', 16, '#fff') + piezas(330, 180, [['emociona', 'f']], 16), 218, 'Un lenguaje informa y el otro emociona'); };
  LAM.tresvoces = function () { return svg(cmDefs() + orgFondo(222, '#14506B', '#081C2C', 'tv') + libro(76, 84, 1.05, ['', '']) + espadaL(76, 62, .5, 0) + persona(220, 92, .8, 1, { f: 1, p: 'b', h: 'b', r: 'b' }) + coraL(258, 58, .5) + telonL(306, 44, 108, 84) + persona(344, 98, .5, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + persona(378, 98, .5, -1, { f: 1, p: 'a', h: 'b', r: 'c' }) + piezas(76, 162, [['épico', 'd']], 17) + piezas(220, 162, [['lírico', 'f']], 17) + piezas(360, 162, [['dramático', 'i']], 17) + T(76, 200, 'cuenta a otro', 14, '#fff') + T(220, 200, 'dice lo que siente', 14, '#fff') + T(360, 200, 'actúa', 14, '#fff'), 222, 'Narrador, yo poético y personajes'); };
  LAM.elemnarr = function () { return ramas('en', 236, '#23551F', '#0A180A', ['historia'], ['narrador', 'personajes', 'lugar', 'tiempo', 'acción'], 'Narrador, personajes, lugar, tiempo y acción'); };
  LAM.epicasmen = function () { return svg(cmDefs() + orgFondo(232, '#6B4212', '#1E1206', 'em') + D('M220 20V212M20 116H420', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + libro(76, 60, .82, ['', '']) + libro(76, 72, .82, ['', '']) + piezas(166, 66, [['novela', 'r']], 16) + hojaTx(262, 34, 48, 62, 5, {}) + piezas(366, 66, [['cuento', 'd']], 16) + ave(66, 160, 1.5, '#4A5A8A', 1) + D('M96 176L122 166L122 182Z', '#FFD21A', '#9A5E00', 2) + piezas(166, 166, [['fábula', 'i']], 16) + castL(288, 170, .62, '#8A6DFF') + lunaL(330, 142, 10) + piezas(372, 176, [['leyenda', 'f']], 16), 232, 'Novela, cuento, fábula y leyenda'); };
  LAM.lirafig = function () { return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'lf') + persona(96, 92, .95, 1, { f: 1, p: 'b', h: 'b', r: 'b' }) + liraL(200, 88, 1.15) + [[262, 60], [292, 88], [268, 116]].map(function (q) { return C(q[0], q[1], 6, LI) + D('M' + (q[0] + 5) + ' ' + q[1] + 'V' + (q[1] - 22) + 'l9 5', 0, LI, 3); }).join('') + ['amor', 'dolor', 'alegría'].map(function (t, k) { return piezas(360, 56 + k * 38, [[t, 'fdi'[k]]], 16); }).join('') + T(220, 188, 'el yo poético muestra su mundo interior', 16, '#fff'), 206, 'Lira y sentimientos del yo poético'); };
  LAM.liricasmen = function () { return lineasL('lm', 250, '#14506B', '#081C2C', [['madrigal', 'f', 'amor breve y delicado', coraL(192, 36, .5)], ['epigrama', 'i', 'corto y punzante', espadaL(192, 82, .45, 40)], ['epístola', 'd', 'carta en verso', D('M176 119H208V141H176ZM176 119L192 132L208 119', '#fff', '#5A6488', 2)], ['himno', 'r', 'canto solemne', R(177, 166, 8, 22, 0, '#E3222E') + R(185, 166, 8, 22, 0, '#fff') + R(193, 166, 8, 22, 0, '#E3222E') + D('M176 164V196', 0, '#C98A4A', 3)], ['sátira', 'f', 'burla de defectos', caraT(192, 226, 15, '#FFD21A', 'burla')]], 'Madrigal, epigrama, epístola, himno y sátira'); };
  LAM.medidaverso = function () { return svg(cmDefs() + orgFondo(190, '#4A5A18', '#141A0A', 'mv') + T(220, 38, 'Volverán las oscuras golondrinas', 19, '#FFE27A') + 'Vol ve rán las os cu ras go lon dri nas'.split(' ').map(function (t, k) { var x = 40 + k * 36; return R(x - 17, 62, 34, 38, 6, k % 2 ? '#5CCBFF' : '#9BE86B', ' stroke="#0E1024" stroke-width="1.5"') + T(x, 87, t, 15, '#1B1426') + T(x, 122, k + 1, 16, '#fff'); }).join('') + piezas(220, 156, [['11 sílabas = endecasílabo', 'i']], 17), 190, 'Volverán las oscuras golondrinas tiene once sílabas'); };
  LAM.escenario = function () { return svg(cmDefs() + orgFondo(232, '#6B2348', '#1D0A16', 'es') + telonL(96, 26, 248, 140) + persona(178, 112, .72, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + persona(262, 112, .72, -1, { f: 1, p: 'b', h: 'b', r: 'b' }) + globo(176, 40, 88, 26, 194, 82, '#fff') + T(220, 58, '¡Vete de aquí!', 12, '#1B1426') + piezas(220, 200, [['acto', 'r'], ['escena', 'd'], ['diálogo', 'i'], ['acotación', 'f']], 15), 232, 'Escenario con telón y dos personajes que dialogan'); };
  LAM.dramasmen = function () { return svg(cmDefs() + orgFondo(224, '#4A2C78', '#150C26', 'dn') + D('M154 22V202M290 22V202', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + mascT(82, 60, .95) + D('M222 30V88M202 50H242', 0, '#FFD21A', 9) + [[348, 72], [384, 64]].map(function (q) { return E(q[0], q[1], 9, 7, LI) + D('M' + (q[0] + 8) + ' ' + q[1] + 'V' + (q[1] - 34), 0, LI, 4); }).join('') + D('M356 38L392 30', 0, LI, 6) + piezas(82, 122, [['paso', 'i']], 15) + piezas(82, 156, [['entremés', 'i']], 15) + piezas(82, 190, [['sainete', 'i']], 15) + piezas(222, 122, [['auto', 'd']], 15) + piezas(222, 156, [['sacramental', 'd']], 15) + piezas(364, 122, [['ópera', 'r']], 15) + piezas(364, 156, [['zarzuela', 'r']], 15), 224, 'Paso, entremés y sainete hacen reír; auto sacramental es religioso; ópera y zarzuela se cantan'); };
  LAM.figmapa = function () {
    var lado = function (x, c, f) { return R(x, 66, 200, 196, 14, f, ' stroke="' + c + '" stroke-width="2.5"'); };
    var bl = function (x, y, t, c, g) { return G('translate(' + x + ' ' + y + ') rotate(' + (g || 0) + ')', R(-24, -15, 48, 30, 6, c, ' stroke="#1B1426" stroke-width="2"') + R(-24, 9, 48, 6, 3, '#000', ' fill-opacity=".2"') + T(0, 5, t, 15, '#1B1426')); };
    return svg(orgFondo(274, '#23551F', '#0A180A', 'fm') + piezas(220, 28, [['figura literaria', 'l']], 18) + D('M176 44L122 62M264 44L318 62', 0, '#fff', 3) + punta(119, 63, 162, '#fff') + punta(321, 63, 18, '#fff') +
      lado(12, '#5CCBFF', '#12304E') + lado(228, '#FFB54A', '#4A2A0E') + T(112, 90, 'cambia el sentido', 17, '#8FE0FF') + T(328, 90, 'cambia la forma', 17, '#FFD08A') +
      // ojos que son estrellas
      D('M30 132Q58 104 86 132Q58 158 30 132Z', '#fff', '#1B1426', 2.5) + C(58, 131, 13, 'url(#lxAz)', ' stroke="#07466E" stroke-width="1.5"') + C(58, 131, 6, '#1B1426') + C(62, 126, 3, '#fff') + D('M34 114L29 107M46 107L43 99M60 104V96M74 107L78 99', 0, '#fff', 2.5) + flecha('M94 131H122', LI) + punta(128, 131, 0, LI) +
      C(166, 131, 28, '#FFE27A', ' fill-opacity=".22" class="pulso"') + D('M166 105L174 123L193 125L179 138L183 157L166 147L149 157L153 138L139 125L158 123Z', '#FFD21A', '#9A5E00', 2.5) + D('M160 124L166 111', 0, '#fff', 2.5) +
      // palabras que cambian de lugar
      bl(262, 118, 'yo', '#FFE27A', -7) + bl(328, 114, 'salí', '#8FE0FF', 4) + bl(394, 119, 'solo', '#FF9CC4', 8) + D('M264 142Q328 172 388 145', 0, LI, 3.5) + punta(391, 142, -38, LI) + punta(261, 139, 220, LI) +
      ['metáfora, símil', 'hipérbole, antítesis', 'metonimia, epíteto'].map(function (t, k) { return T(112, 192 + k * 25, t, 16, '#fff'); }).join('') + ['anáfora, aliteración', 'hipérbaton, elipsis', 'polisíndeton, asíndeton'].map(function (t, k) { return T(328, 192 + k * 25, t, 16, '#fff'); }).join(''), 274, 'Unas figuras cambian el sentido y otras la forma');
  };
  // Tira: un dibujo por viñeta (240 × 135). LAM.x.tira() da la lista; la web pone cada uno al lado de su viñeta
  var tiraN = 0;
  function escena(desc, a, b, h) { var id = 'tf' + (++tiraN); return '<svg viewBox="0 0 240 135" role="img" aria-label="' + esc(desc) + '"><defs>' + COMUN + '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' + R(0, 0, 240, 135, 0, 'url(#' + id + ')') + h + '</svg>'; }
  function tira(n, f) { LAM[n] = function () { return f().join(''); }; LAM[n].tira = f; }
  function nubeE(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 6, 26, 9, c || '#fff') + C(-10, 0, 10, c || '#fff') + C(6, -4, 13, c || '#fff') + C(17, 3, 8, c || '#fff')); }
  function pinoE(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-3, -16, 6, 16, 1, '#5E3A18') + D('M0 -52L14 -30H8L20 -14H-20L-8 -30H-14Z', c || '#2F7D4A', '#12351F', 1.5) + D('M0 -52L4 -30L2 -14H-20L-8 -30H-14Z', '#fff', 0, 0, ' fill-opacity=".12"')); }
  function florE(x, y, c) { return D('M' + x + ' ' + y + 'v9', 0, '#1D5A10', 1.6) + [0, 72, 144, 216, 288].map(function (g) { return G('translate(' + x + ' ' + y + ') rotate(' + g + ')', E(0, -3.2, 2, 3, c)); }).join('') + C(x, y, 1.7, '#FFD21A'); }
  function copoE(x, y, r) { return D('M' + x + ' ' + (y - r) + 'V' + (y + r) + 'M' + (x - r * .87) + ' ' + (y - r / 2) + 'L' + (x + r * .87) + ' ' + (y + r / 2) + 'M' + (x + r * .87) + ' ' + (y - r / 2) + 'L' + (x - r * .87) + ' ' + (y + r / 2), 0, '#fff', Math.max(1.2, r / 4)); }
  function vacaE(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-22 6V26M-14 8V26M14 8V26M21 6V26', 0, '#4A2C10', 5) + D('M-30 -10C-36 0 -34 10 -36 16', 0, '#4A2C10', 2.5) + D('M-30 -10C-20 -18 18 -18 28 -12C32 0 28 12 20 13H-22C-32 12 -33 0 -30 -10Z', c, '#3A1E08', 2) + D('M-16 -14C-6 -15 -4 -4 -12 -2C-20 0 -24 -8 -16 -14ZM8 2C16 -2 20 6 14 11H4C2 8 4 4 8 2Z', '#F4E6D0') + D('M24 -16L22 -24M38 -16L42 -24', 0, '#F4F1E4', 3.5) + D('M22 -14C28 -20 38 -18 40 -10L42 2C40 8 32 8 29 3Z', c, '#3A1E08', 2) + E(37, 3, 6.5, 4.5, '#FFC9B0', ' stroke="#3A1E08" stroke-width="1.2"') + C(34, -9, 1.8, '#1B1426')); }
  function caraVaca() { return D('M-26 -18C-42 -20 -46 -34 -40 -44C-36 -34 -28 -32 -18 -30M26 -18C42 -20 46 -34 40 -44C36 -34 28 -32 18 -30', '#F4F1E4', '#7A6A4A', 2) + E(-34, -12, 13, 7, '#8A4A1E', ' stroke="#3A1E08" stroke-width="2" transform="rotate(18 -34 -12)"') + E(34, -12, 13, 7, '#8A4A1E', ' stroke="#3A1E08" stroke-width="2" transform="rotate(-18 34 -12)"') + D('M-22 -28C-10 -38 10 -38 22 -28C28 -10 20 8 18 22C14 38 -14 38 -18 22C-20 8 -28 -10 -22 -28Z', '#A85E2A', '#3A1E08', 2.5) + D('M-7 -34C-2 -36 4 -36 8 -34C12 -14 8 4 10 16H-10C-8 4 -12 -14 -7 -34Z', '#F4E6D0') + E(0, 22, 21, 14, '#FFC9B0', ' stroke="#3A1E08" stroke-width="2.5"') + E(-8, 20, 3.5, 4.5, '#8E5430') + E(8, 20, 3.500, 4.5, '#8E5430') + D('M-8 29Q0 33 8 29', 0, '#8E5430', 2) + E(-14, -8, 4.500, 5.5, '#fff') + E(14, -8, 4.500, 5.5, '#fff') + C(-13.5, -7, 3, '#1B1426') + C(14.500, -7, 3, '#1B1426'); }
  tira('metosin', function () {
    return [
      escena('Un lector dice que lee a Vallejo: en la mano tiene su libro', '#5A3A78', '#2A1840',
        // pared con estante, lámpara y lector con el libro del autor
        R(150, 12, 78, 5, 1, '#8A5A2E') + [[154, '#E3222E', 24], [162, '#5CCBFF', 20], [170, '#FFD21A', 26], [179, '#7BE03A', 22], [188, '#FF8DBB', 25], [204, '#B98CFF', 21], [213, '#FFB54A', 24]].map(function (q) { return R(q[0], 46 - q[2], 7, q[2], 1, q[1], ' stroke="#1B1426" stroke-width="1"'); }).join('') + R(150, 46, 78, 5, 1, '#8A5A2E') +
        R(0, 116, 240, 19, 0, '#3A2412') + E(74, 118, 66, 8, '#000', ' fill-opacity=".35"') +
        D('M14 116V58Q14 34 40 34H96Q120 34 120 58V116Z', '#C2403A', '#5E0F14', 2.5) + R(6, 78, 22, 40, 9, '#D9534A', ' stroke="#5E0F14" stroke-width="2.5"') + R(106, 78, 22, 40, 9, '#D9534A', ' stroke="#5E0F14" stroke-width="2.5"') +
        cmDefs() + persona(66, 66, .72, 1, { f: 0, p: 'a', h: 'a', r: 'b' }) +
        G('translate(98 92) rotate(-6)', R(-22, -26, 46, 54, 3, '#1F7A4A', ' stroke="#0B2E1A" stroke-width="2.5"') + R(-22, -26, 6, 54, 2, '#145A34') + T(4, -13, 'VALLEJO', 9, '#FFE27A') + C(4, 4, 11, '#FFE9C9') + D('M-5 2C-6 -8 14 -8 13 2C10 -3 0 -3 -5 2Z', '#1B1426') + D('M-1 5H2M6 5H9M1 10Q4 12 7 10', 0, '#1B1426', 1.4) + D('M-4 22H12', 0, '#FFE27A', 2)) + E(80, 100, 7, 6, '#E8B48A', ' stroke="#6E3F22" stroke-width="1.2"') +
        D('M128 58C128 44 226 44 228 66C230 92 160 92 150 82L132 88L138 76C130 72 128 66 128 58Z', '#fff', '#1B1426', 2) + T(182, 67, '«Leo a', 13, '#1B1426') + T(182, 82, 'Vallejo»', 14, '#C2410C')),
      escena('Una cabeza de res en primer plano y todo el ganado detrás', '#7CC8F2', '#D9F2FF',
        C(206, 24, 13, '#FFD21A') + C(206, 24, 19, '#FFD21A', ' fill-opacity=".25"') + nubeE(48, 22, .8) + nubeE(138, 16, .6) +
        D('M0 66Q40 36 84 60T168 52T240 62V135H0Z', '#8CCB6A') + D('M0 82Q60 66 120 78T240 74V135H0Z', '#5FAE3A') +
        vacaE(124, 68, .5, '#8A4A1E') + vacaE(168, 66, .46, '#C98A4A') + vacaE(210, 72, .52, '#6B3A18') + vacaE(146, 90, .7, '#A85E2A') + vacaE(202, 98, .76, '#8A4A1E') +
        D('M0 100H240M0 114H240', 0, '#A87A4A', 4) + [104, 150, 196, 236].map(function (x) { return R(x, 92, 7, 36, 2, '#8A5A2E', ' stroke="#4A2C10" stroke-width="1.5"'); }).join('') +
        C(52, 76, 46, '#fff', ' fill-opacity=".35"') + C(52, 76, 46, 'none', ' stroke="#FFD21A" stroke-width="4"') + G('translate(52 80) scale(.92)', caraVaca()))];
  });
  tira('ideajuego', function () {
    return [
      escena('Un hombre con una nariz enorme que se apoya en una mesa', '#F2C46B', '#C9862E',
        [0, 1, 2, 3, 4, 5].map(function (i) { return R(i * 44, 0, 20, 108, 0, '#fff', ' fill-opacity=".1"'); }).join('') + R(0, 106, 240, 29, 0, '#7A4A20') + D('M0 106H240', 0, '#4A2A0E', 3) +
        R(150, 14, 44, 34, 2, '#3A6EA8', ' stroke="#7A4A20" stroke-width="4"') + D('M154 44L166 28L175 38L182 32L190 44Z', '#7BE03A') +
        // cuerpo del siglo XVII con gola
        D('M4 135C4 106 22 98 44 98C68 98 84 108 86 135Z', '#1B1426', '#000', 2) + D('M20 98Q46 114 72 98Q76 90 68 86H24Q16 90 20 98Z', '#fff', '#A9B4CE', 1.5) + D('M28 88V104M37 88V107M46 88V108M55 88V107M64 88V104', 0, '#A9B4CE', 1.5) +
        D('M20 54C18 22 72 20 74 50C76 74 66 92 46 92C28 92 20 76 20 54Z', '#F2C39A', '#6E3F22', 2) + D('M16 58C8 20 40 8 60 18C76 24 78 38 74 46C66 34 54 32 46 34C32 36 28 48 28 66C24 72 18 68 16 58Z', '#3A241A', '#1B1009', 1.5) +
        C(60, 52, 9, '#DFF4FF', ' stroke="#1B1426" stroke-width="2.5"') + C(39, 52, 9, '#DFF4FF', ' stroke="#1B1426" stroke-width="2.5"') + D('M48 52H51', 0, '#1B1426', 2.5) + C(62, 53, 2.8, '#1B1426') + C(41, 53, 2.8, '#1B1426') + D('M32 39Q39 35 46 39M54 38Q61 34 68 39', 0, '#3A241A', 3) +
        // nariz
        D('M50 56C90 54 150 60 206 66C224 68 226 84 208 86C150 88 90 80 52 72Z', '#F5B08A', '#8A4A22', 2.5) + D('M58 60C100 60 150 64 200 70', 0, '#fff', 3, ' stroke-opacity=".55"') + E(203, 80, 7, 3.5, '#8A4A22') + E(212, 73, 7, 7, '#FF8E7A', ' fill-opacity=".6"') +
        D('M36 78Q46 72 56 78Q50 82 46 79Q42 82 36 78Z', '#3A241A') + D('M43 88L46 96L50 88Z', '#3A241A') +
        // mesa que la sostiene y pajarito encima
        R(172, 87, 62, 6, 2, '#A8652E', ' stroke="#4A2A0E" stroke-width="2"') + D('M182 93V128M224 93V128', 0, '#8A5A2E', 6) + ave(142, 50, .75, '#5CCBFF', -1)),
      escena('Mitad calor y alegría, mitad frío y tristeza', '#1B2F5E', '#6FA4D8',
        R(0, 0, 120, 135, 0, '#FF9A3A') + C(30, 28, 15, '#FFE27A') + [0, 45, 90, 135, 180, 225, 270, 315].map(function (g) { return G('translate(30 28) rotate(' + g + ')', D('M0 -20V-26', 0, '#FFE27A', 3)); }).join('') + D('M0 100Q34 78 70 96T120 92V135H0Z', '#E8763A') + D('M0 116Q50 98 120 112V135H0Z', '#C2521E') +
        D('M26 112V84M26 100H17V90M26 96H35V86', 0, '#2F7D4A', 7) + fuegoS(60, 104, .55) +
        D('M120 135V92L142 62L158 82L184 44L214 86L226 74L240 90V135Z', '#3E5E94', '#16264A', 1.5) + D('M184 44L172 62L181 58L187 66L198 64ZM142 62L135 72L142 70L149 72Z', '#fff') + D('M120 114Q170 100 240 112V135H120Z', '#EAF4FF') + lunaL(212, 24, 12) + pinoE(222, 122, .8, '#2B5A78') + copoE(150, 26, 7) + copoE(178, 22, 4) + copoE(166, 44, 4) + copoE(200, 100, 5) + copoE(230, 52, 4) +
        // rostro partido: ríe y llora
        D('M120 28C92 28 82 48 84 72C86 98 104 112 120 112Z', '#FFD21A', '#7A3A00', 2.5) + D('M120 28C148 28 158 48 156 72C154 98 136 112 120 112Z', '#8FD0FF', '#123A66', 2.5) + D('M120 24V116', 0, '#fff', 3) +
        D('M94 62Q101 52 108 62', 0, '#1B1426', 4) + D('M100 80Q106 98 120 98V82Z', '#7A1420', '#1B1426', 2) + E(97, 76, 6, 4, '#FF7A4A', ' fill-opacity=".6"') + D('M130 54L146 60', 0, '#1B1426', 3.5) + E(138, 67, 4.5, 5.5, '#1B1426') + C(139.5, 65, 1.5, '#fff') + D('M120 94Q132 84 142 96', 0, '#1B1426', 3.5) + D('M141 76C146 84 146 90 141 90C136 90 136 84 141 76Z', '#1C7ED6', '#fff', 1.2)),
      escena('El cuerpo queda abajo y el alma sube, viva, hacia la luz', '#2A1F58', '#0E0A24',
        D('M150 0H222L240 135H96Z', '#FFE27A', 0, 0, ' fill-opacity=".22"') + D('M168 0H206L222 135H124Z', '#FFE27A', 0, 0, ' fill-opacity=".22"') +
        R(12, 14, 44, 62, 20, '#142C5E', ' stroke="#8A7AB8" stroke-width="5"') + D('M34 14V76M12 48H56', 0, '#8A7AB8', 3) + lunaL(24, 34, 7) + C(46, 30, 1.5, '#fff') + C(44, 62, 1.5, '#fff') +
        R(0, 116, 240, 19, 0, '#3B2A66') + D('M0 116H240', 0, '#6A55A0', 2) +
        // cuerpo arrodillado, apagado
        E(100, 118, 42, 6, '#000', ' fill-opacity=".4"') + D('M66 118C64 92 74 76 90 72C108 70 118 84 122 100L136 118Z', '#6E7590', '#2B3048', 2.5, ' stroke-dasharray="6 5"') + D('M80 74C72 56 82 40 96 40C112 40 118 56 112 74Z', '#565C78', '#2B3048', 2.5, ' stroke-dasharray="6 5"') + E(98, 58, 10, 12, '#A9AEC2', ' stroke="#2B3048" stroke-width="1.5"') + D('M92 58H96M101 58H105M95 66H102', 0, '#2B3048', 2) +
        // alma
        G('translate(176 62)', C(0, -4, 44, '#FFF2A8', ' fill-opacity=".28" class="pulso"') + D('M-24 48C-30 20 -22 4 -10 0H10C22 4 30 20 22 42C14 38 10 50 2 44C-6 52 -14 40 -24 48Z', '#FFFBE6', '#E8B93A', 2) + D('M-17 2C-22 -20 -12 -36 0 -36C12 -36 22 -20 17 2C10 8 -10 8 -17 2Z', '#fff', '#E8B93A', 2) + E(0, -14, 10, 12, '#FFDDB8', ' stroke="#C98A4A" stroke-width="1.2"') + D('M-7 -15Q-4 -19 -2 -15M2 -15Q4 -19 7 -15', 0, '#6E3F22', 1.8) + D('M-4 -7Q0 -3 4 -7', 0, '#8E2436', 2) + D('M-8 14L0 6L8 14L0 24Z', '#FFDDB8', '#C98A4A', 1.5)) + coraL(176, 90, .32) +
        D('M118 84Q132 86 146 80', 0, '#FFD21A', 3, ' stroke-dasharray="4 6"') + [[128, 34], [214, 26], [222, 88], [140, 14]].map(function (q) { return D('M' + q[0] + ' ' + (q[1] - 5) + 'L' + (q[0] + 1.5) + ' ' + (q[1] - 1.5) + 'L' + (q[0] + 5) + ' ' + q[1] + 'L' + (q[0] + 1.5) + ' ' + (q[1] + 1.5) + 'L' + q[0] + ' ' + (q[1] + 5) + 'L' + (q[0] - 1.5) + ' ' + (q[1] + 1.5) + 'L' + (q[0] - 5) + ' ' + q[1] + 'L' + (q[0] - 1.5) + ' ' + (q[1] - 1.5) + 'Z', '#FFE27A'); }).join('')),
      escena('Una guitarra con rostro llora de noche', '#16264F', '#3E2A5E',
        [[20, 18], [52, 34], [88, 14], [164, 20], [226, 50], [14, 58]].map(function (q) { return C(q[0], q[1], 1.6, '#fff'); }).join('') + C(204, 28, 15, '#FFF2A8') + C(204, 28, 22, '#FFF2A8', ' fill-opacity=".18"') + C(199, 24, 3, '#E8D98A') + C(209, 33, 2, '#E8D98A') +
        D('M0 135V74H30V62H58V78H70V135Z', '#0E1838') + D('M178 135V70L200 56L222 70V80H240V135Z', '#0E1838') + R(10, 84, 9, 12, 1, '#FFD21A') + R(38, 74, 9, 12, 1, '#FFB54A') + R(195, 78, 10, 13, 1, '#FFD21A') + R(0, 118, 240, 17, 0, '#2B1A38') +
        E(118, 122, 56, 8, '#3E9BE0', ' fill-opacity=".85"') + E(110, 121, 24, 3, '#BDEBFF', ' fill-opacity=".8"') +
        G('translate(116 80) rotate(14) scale(.84)', R(-5, -66, 10, 48, 1, '#5E3A18', ' stroke="#2A1608" stroke-width="1.5"') + D('M-5 -56H5M-5 -47H5M-5 -38H5M-5 -29H5', 0, '#E8D9B0', 1.2) + D('M-9 -66L-7 -84H7L9 -66Z', '#8A4A1E', '#2A1608', 2) + D('M-10 -80H-14M-10 -72H-14M10 -80H14M10 -72H14', 0, '#F4F1E4', 3.5) +
          D('M0 -22C-24 -24 -24 -4 -16 4C-36 14 -34 48 0 48C34 48 36 14 16 4C24 -4 24 -24 0 -22Z', '#E8963E', '#5E2F0A', 3) + D('M0 -17C-18 -18 -19 -4 -11 5C-28 16 -28 42 0 43C28 42 28 16 11 5C19 -4 18 -18 0 -17Z', 0, '#FFD08A', 1.8) +
          D('M-3 -66V20M0 -66V20M3 -66V20', 0, '#FFF8DC', .8) + D('M-18 10L-7 14M18 10L7 14', 0, '#3A1E08', 3) + D('M-18 19Q-12 25 -6 19M6 19Q12 25 18 19', 0, '#3A1E08', 3) + E(0, 34, 7.5, 6, '#3A1E08') + D('M-5 37Q0 32 5 37Z', '#C2303F')) +
        D('M92 92C97 101 97 107 92 107C87 107 87 101 92 92ZM86 108C90 115 90 119 86 119C82 119 82 115 86 108ZM126 100C131 109 131 115 126 115C121 115 121 109 126 100Z', '#7FD4FF', '#0B4A72', 1.5) +
        D('M74 62q-7 -5 -13 0M70 74q-8 -3 -13 2M160 62q7 -5 13 0M158 76q8 -3 13 2', 0, '#FFD21A', 2.5)),
      escena('Una paloma blanca con una rama de olivo sobre el mundo', '#4FB4EE', '#FFE9B8',
        G('translate(120 92)', [-75, -50, -25, 0, 25, 50, 75].map(function (g) { return G('rotate(' + g + ')', D('M-7 -30L-14 -130H14L7 -30Z', '#fff', 0, 0, ' fill-opacity=".2"')); }).join('')) + nubeE(30, 34, .9) + nubeE(212, 30, .8) +
        C(120, 176, 74, '#1C8FD6', ' stroke="#0B4A72" stroke-width="3"') + D('M72 122C84 110 100 108 108 114C112 122 98 126 96 135H64Z', '#5FBF4A') + D('M136 108C150 106 168 114 178 126L172 135H146C138 126 130 118 136 108Z', '#5FBF4A') +
        // paloma con alas abiertas
        G('translate(116 62)', D('M-2 -4C-10 -30 -34 -46 -58 -46C-52 -40 -56 -36 -60 -34C-52 -30 -54 -26 -56 -22C-46 -20 -48 -14 -48 -10C-36 -10 -22 2 -10 12Z', '#F4F8FF', '#5A6E94', 2) + D('M-14 -10C-24 -24 -38 -32 -50 -34M-12 -2C-24 -14 -36 -20 -48 -22', 0, '#A9BAD8', 1.8) +
          D('M10 -6C12 -30 28 -46 50 -50C46 -42 50 -38 54 -36C46 -32 48 -28 50 -24C42 -22 42 -16 42 -12C32 -10 26 0 20 8Z', '#fff', '#5A6E94', 2) + D('M20 -12C26 -26 36 -34 46 -38M22 -4C28 -16 36 -22 44 -24', 0, '#A9BAD8', 1.8) +
          D('M-42 24L-58 16L-56 26L-62 34L-48 32L-26 26Z', '#E9F1FF', '#5A6E94', 2) + D('M-44 26C-24 -4 6 -10 24 -8C26 -20 44 -22 48 -10C50 0 42 6 38 12C28 30 -12 38 -44 26Z', '#fff', '#5A6E94', 2) + C(39, -10, 2.3, '#1B1426') + D('M48 -11L58 -7L48 -4Z', '#FFB54A', '#8A4200', 1.5)) +
        D('M168 55C178 66 186 72 192 86', 0, '#5E7A1E', 2.5) + [[175, 58, -20], [172, 70, 60], [186, 66, -10], [180, 80, 70], [195, 78, 0]].map(function (q) { return G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', E(3, 0, 7, 3.4, '#6BA82E', ' stroke="#2C5209" stroke-width="1.2"')); }).join('') + C(188, 90, 3, '#3E5A12')),
      escena('Dante en la selva oscura, con un camino hacia el monte iluminado', '#141B3E', '#24305E',
        C(172, 40, 40, '#FFE27A', ' fill-opacity=".16"') + C(172, 40, 25, '#FFE27A', ' fill-opacity=".3"') + C(172, 34, 12, '#FFF6C2') + D('M112 96L158 46L172 56L186 44L240 98V135H100Z', '#6A6FB0', '#23284E', 2) + D('M158 46L150 56L160 54L166 60L172 56ZM186 44L180 50L186 54L196 54Z', '#FFF2A8') +
        D('M0 104Q60 88 120 100T240 100V135H0Z', '#14291E') + D('M86 135C104 120 146 122 140 110C136 102 160 102 164 92C166 84 172 80 174 72', 0, '#E8C97A', 7) + D('M70 135H110C116 126 110 124 100 124Z', '#E8C97A') +
        // selva
        [[12, 1.15], [40, .9], [226, 1.05]].map(function (q) { return G('translate(' + q[0] + ' 126) scale(' + q[1] + ')', D('M-7 6C-3 -20 -8 -40 -4 -70H4C6 -44 4 -20 9 6Z', '#2A1B14', '#0A0604', 2) + D('M-3 -56L-24 -80M-3 -44L-18 -52M3 -60L22 -84M3 -40L20 -56M14 -74L12 -90M-16 -71L-16 -88', 0, '#2A1B14', 4) + C(-20, -88, 16, '#0F2A1C') + C(14, -94, 18, '#143522') + C(-2, -102, 17, '#0F2A1C') + C(24, -80, 11, '#0F2A1C')); }).join('') +
        [[24, 70], [54, 62], [214, 74]].map(function (q) { return E(q[0], q[1], 2.8, 3.4, '#FFD21A') + E(q[0] + 9, q[1], 2.8, 3.4, '#FFD21A') + C(q[0] + .6, q[1], 1.3, '#1B1426') + C(q[0] + 9.6, q[1], 1.3, '#1B1426'); }).join('') +
        // Dante de espaldas al bosque, con túnica roja y laurel
        E(92, 128, 18, 4, '#000', ' fill-opacity=".5"') + D('M76 128C76 100 80 84 92 82C104 84 108 100 110 128Z', '#D8323A', '#5E0A10', 2.5) + D('M92 86V126M100 92L104 126', 0, '#8E1420', 2) + D('M104 92L118 88', 0, '#D8323A', 7) + C(120, 87, 3.5, '#E8B48A') + E(93, 70, 9.5, 11, '#E8B48A', ' stroke="#5E2F16" stroke-width="1.2"') + D('M82 76C78 54 90 52 96 54C106 56 106 64 104 66C96 62 90 66 88 82Z', '#D8323A', '#5E0A10', 1.5) + D('M88 62Q96 56 105 63', 0, '#7BE03A', 3.5) + C(99, 70, 1.5, '#1B1426') + D('M102 70L106 74L102 75M99 78H102', 0, '#5E2F16', 1.5)),
      escena('Un prado verde con árbol, sombra, arroyo y ovejas', '#8ED6FF', '#EAF9FF',
        C(208, 24, 13, '#FFD21A') + C(208, 24, 20, '#FFD21A', ' fill-opacity=".25"') + nubeE(120, 20, .8) + nubeE(166, 34, .5) + D('M0 74Q50 46 104 66T240 56V135H0Z', '#A5D96A') + D('M0 86Q70 68 140 82T240 78V135H0Z', '#5FB83A') + D('M0 112Q80 98 240 110V135H0Z', '#3E9A2A') +
        D('M240 88C206 88 214 100 186 104C158 108 172 120 140 135H190C204 122 196 118 214 112C228 108 228 100 240 100Z', '#4FB4EE', '#1C6EA8', 1.5) + D('M196 108q8 -4 14 0M172 122q8 -4 14 0M220 95q6 -3 11 0', 0, '#D9F4FF', 2) +
        E(62, 110, 54, 10, '#0F3A12', ' fill-opacity=".45"') + D('M46 110C54 92 50 78 48 62H66C64 80 66 94 76 110Q60 104 46 110Z', '#8A5A2E', '#3A2210', 2) + D('M56 74L42 60M60 72L76 58', 0, '#8A5A2E', 5) +
        [[26, 48, 22], [94, 46, 22], [42, 28, 22], [78, 24, 23], [60, 44, 25], [60, 14, 18]].map(function (q) { return C(q[0], q[1], q[2], '#2F8A34'); }).join('') + [[24, 42, 13], [44, 22, 14], [78, 18, 15], [92, 40, 12], [62, 36, 13]].map(function (q) { return C(q[0], q[1], q[2], '#58B84A'); }).join('') +
        ovejaL(126, 92, .72) + G('translate(158 84) scale(-1 1)', ovejaL(0, 0, .5)) + [[14, 120, '#FF5FA2'], [34, 124, '#fff'], [104, 118, '#FF5C4A'], [122, 122, '#fff'], [90, 125, '#B98CFF'], [214, 122, '#FF5FA2'], [230, 118, '#fff']].map(function (q) { return florE(q[0], q[1], q[2]); }).join('') + D('M50 126l3 -9l3 9M70 128l3 -9l3 9M136 118l3 -8l3 8M222 130l3 -8l3 8', 0, '#1D5A10', 2))];
  });
  LAM.figmueve = function () { return lineasL('fv', 190, '#4A2C78', '#150C26', [['asíndeton', 'd', 'vine, vi, vencí'], ['elipsis', 'i', 'yo por un camino, ella ___ por otro'], ['hipérbaton', 'f', 'de mi casa  ⇄  yo salí']], 'Asíndeton sin nexos, elipsis con hueco e hipérbaton con otro orden', 78); };
  // ---- fin Lit teoría literaria ----
  // ---- Lit generación 98 y 27 ----
  function guitL(x, y, k) { return G('translate(' + x + ' ' + y + ') rotate(28) scale(' + k + ')', R(-4, -54, 8, 44, 1, '#5E3A18') + R(-7, -64, 14, 12, 3, '#3A2412') + D('M0 -16C-18 -16 -14 0 -12 4C-26 14 -20 38 0 38C20 38 26 14 12 4C14 0 18 -16 0 -16Z', '#E09A48', '#5E3A18', 2.5) + C(0, 8, 7, '#3A2412') + D('M-2 -54V26M2 -54V26', 0, '#FFF4CC', 1) + R(-8, 25, 16, 4, 1, '#3A2412')); }
  function navajaL(x, y, k, a) { return G('translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ') scale(' + k + ')', D('M0 -6L46 -6Q58 -4 62 6H0Z', '#E9EFFC', '#5A6488', 2) + R(-42, -7, 44, 14, 6, '#8A4A1E', ' stroke="#3A1E08" stroke-width="2"') + C(-4, 0, 3, '#FFD21A') + C(-32, 0, 2, '#FFD21A')); }
  function edifL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', [[-50, 40, 26], [-22, 70, 28], [8, 54, 24], [34, 82, 26]].map(function (q, i) { var s = R(q[0], -q[1], q[2], q[1], 2, i % 2 ? '#7E8BB0' : '#5A6488', ' stroke="#1B2238" stroke-width="2"'); for (var h = 8; h < q[1] - 8; h += 13) s += R(q[0] + 5, -q[1] + h, 5, 6, 1, '#FFE27A') + R(q[0] + q[2] - 10, -q[1] + h, 5, 6, 1, h % 2 ? '#FFE27A' : '#2B3454'); return s; }).join('')); }
  LAM.nivolasz = function (N) { return zz3(N, 'Novelas de Unamuno', [
    function () { return persona(58, 88, .6, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + persona(160, 88, .6, -1, { f: 0, p: 'a', h: 'c', r: 'a' }) + nubeLl(108, 58, .5, 0) + piezas(108, 153, [['ficción', 'd']], 15); },
    function () { return persona(68, 88, .62, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + persona(152, 88, .62, -1, { f: 0, p: 'a', h: 'a', r: 'a' }) + coronaL(152, 44, .5) + D('M92 80H126', 0, '#FF5C7A', 4, ' stroke-dasharray="5 5"') + piezas(108, 153, [['envidia', 'f']], 15); },
    function () { return persona(108, 80, .66, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + persona(56, 104, .38, 1, { f: 0, p: 'a', h: 'a', r: 'c' }) + persona(160, 104, .38, -1, { f: 1, p: 'a', h: 'a', r: 'a' }) + piezas(108, 153, [['maternidad', 'i']], 15); },
    function () { return persona(80, 90, .66, 1, { f: 0, p: 'a', h: 'c', r: 'd' }) + D('M150 48V112M132 68H168', 0, '#FFD21A', 9) + T(186, 64, '?', 30, '#fff') + piezas(108, 153, [['fe y duda', 'l']], 15); }]); };
  LAM.librosl = function (N) { return zz3(N, 'Libros de poesía de Lorca', [
    function () { return lunaL(52, 66, 20) + guitL(130, 82, .85) + piezas(108, 153, [['romance', 'i']], 15); },
    function () { return edifL(102, 128, 1.05) + piezas(108, 153, [['surrealismo', 'd']], 15); },
    function () { return relojL(72, 82, 30) + clavel(150, 84) + piezas(108, 153, [['elegía', 'f']], 15); }]); };
  LAM.trilogiar = function (N) { return zz3(N, 'Trilogía rural de Lorca', [
    function () { return lunaL(164, 58, 17) + navajaL(96, 72, .9, -14) + navajaL(110, 110, .9, 12) + piezas(108, 153, [['fatalidad', 'f']], 15); },
    function () { return persona(74, 86, .66, 1, { f: 1, p: 'a', h: 'b', r: 'c' }) + D('M126 112Q152 128 182 112V104H126Z', '#C98A4A', '#5E3A18', 2.5) + D('M134 104V84M174 104V84M128 84H180', 0, '#5E3A18', 4) + piezas(108, 153, [['sin hijos', 'i']], 15); },
    function () { return R(58, 38, 100, 92, 3, '#F4F6FF', ' stroke="#8B95B0" stroke-width="3"') + R(82, 56, 52, 62, 2, '#2B3454') + persona(108, 92, .44, 1, { f: 1, p: 'a', h: 'b', r: 'c' }) + D('M92 56V118M108 56V118M124 56V118', 0, '#8B95B0', 4) + piezas(108, 153, [['encierro', 'd']], 15); }]); };
  LAM.desastren = function () { return svg(cmDefs() + orgFondo(208, '#14506B', '#081C2C', 'd9') + piezas(82, 60, [['Cuba', 'd']], 15) + piezas(82, 98, [['Puerto Rico', 'i']], 15) + piezas(82, 136, [['Filipinas', 'f']], 15) + naveL(210, 88, .9) + olasL(160, 132, 100) + persona(356, 92, .74, -1, { f: 0, p: 'a', h: 'c', r: 'a' }) + globo(286, 16, 140, 34, 350, 52, '#fff') + T(356, 39, '¿Qué es España?', 15, '#1B1426') + T(82, 176, 'se pierden', 15, '#fff') + T(210, 176, '1898', 20, LI) + T(356, 176, 'escritores en crisis', 15, '#fff'), 208, 'En 1898 se pierden Cuba, Puerto Rico y Filipinas y los escritores se preguntan qué es España'); };
  LAM.rasgosn = function () { return svg(cmDefs() + orgFondo(288, '#4A5A18', '#141A0A', 'r9') + coraL(110, 70, 1, 1) + castL(330, 66, .85) + persona(110, 196, .56, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + D('M146 170V226M134 172Q146 158 158 172', 0, '#C98A4A', 5) + cerebL(330, 188, .85) + piezas(110, 124, [['dolor por España', 'f']], 14) + piezas(330, 124, [['Castilla', 'i']], 14) + piezas(110, 254, [['intrahistoria', 'r']], 14) + piezas(330, 254, [['existencia', 'd']], 14), 288, 'Dolor por España, Castilla, intrahistoria y existencia'); };
  LAM.nivolafig = function () { return svg(cmDefs() + orgFondo(206, '#4A2C78', '#150C26', 'nv') + R(40, 60, 118, 92, 5, '#FFF4CC', ' stroke="#8A6DFF" stroke-width="3"') + persona(99, 112, .66, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + globo(132, 18, 148, 34, 120, 70, '#fff') + T(206, 41, '¡Quiero vivir!', 16, '#1B1426') + persona(348, 104, .78, -1, { f: 0, p: 'a', h: 'c', r: 'a' }) + plumaL(270, 108, .8) + piezas(99, 178, [['personaje', 'd']], 15) + piezas(348, 178, [['autor', 'i']], 15), 206, 'Augusto Pérez le reclama a Unamuno'); };
  LAM.simbmachado = function () { return lineasL('sm', 278, '#23551F', '#0A180A', [['camino', 'i', 'la vida', D('M176 48Q196 38 188 30T208 16', 0, '#E8B070', 6)], ['tarde', 'f', 'la tristeza', C(192, 88, 11, '#FF9A3A') + D('M174 94H210', 0, '#8A6DFF', 5)], ['fuente', 'd', 'los recuerdos', D('M176 142H208L202 154H182Z', '#A9B4CE') + D('M192 140V128M192 128Q182 128 180 138M192 128Q202 128 204 138', 0, '#5CCBFF', 3)], ['mar', 'l', 'la muerte', olasL(178, 186, 18) + olasL(178, 196, 18)], ['olmo seco', 'r', 'la esperanza', D('M192 256V228M192 240L180 228M192 236L204 226', 0, '#8A5A2A', 5) + E(178, 226, 5, 3, '#5CD65C') + E(206, 224, 5, 3, '#5CD65C')]], 'Símbolos de Machado', 88); };
  LAM.unionv = function () { return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'u7') + piezas(84, 134, [['tradición', 'i']], 16) + guitL(84, 72, .75) + piezas(356, 134, [['vanguardia', 'd']], 16) + edifL(352, 108, .8) + D('M140 74H174', 0, LI, 5) + punta(182, 74, 0, LI) + D('M300 74H266', 0, LI, 5) + punta(258, 74, 180, LI) + C(220, 74, 32, '#FFD21A') + T(220, 84, '27', 28, '#1B1426') + T(84, 170, 'Góngora, romances', 14, '#fff') + T(352, 170, 'verso libre, sueños', 14, '#fff') + T(220, 134, 'Sevilla,', 14, '#fff') + T(220, 152, '1927', 14, '#fff'), 206, 'La Generación del 27 une tradición y vanguardia'); };
  LAM.rasgosv = function () { return svg(cmDefs() + orgFondo(288, '#14506B', '#081C2C', 'r7') + libro(110, 66, 1, ['', '']) + guitL(326, 62, .72) + hojaTx(82, 158, 56, 66, 4, { 0: '#FF8AC0', 2: '#9BE4FF' }) + lunaL(306, 186, 18) + T(334, 196, '=', 26, '#fff') + clavel(366, 188) + piezas(110, 124, [['lo culto', 'i']], 14) + piezas(330, 124, [['lo popular', 'r']], 14) + piezas(110, 254, [['verso libre', 'd']], 14) + piezas(330, 254, [['metáfora', 'f']], 14), 288, 'Lo culto, lo popular, el verso libre y la metáfora'); };
  LAM.simblorca = function () { return lineasL('sl', 278, '#4A2C78', '#150C26', [['luna', 'l', 'la muerte', lunaL(190, 34, 13)], ['caballo', 'i', 'la pasión', G('translate(188 84) scale(.42)', caballoL(0, 0, 1, '#C9A27A'))], ['agua', 'd', 'la vida o la muerte', D('M192 126Q180 144 192 152Q204 144 192 126Z', '#5CCBFF')], ['verde', 'r', 'deseo y muerte', E(192, 192, 15, 8, '#5CD65C') + D('M178 196L206 188', 0, '#1E7A2E', 2)], ['navaja', 'o', 'la violencia', navajaL(190, 242, .38, -12)]], 'Símbolos de Lorca', 88); };
  LAM.conflictol = function () { return svg(cmDefs() + orgFondo(202, '#6B4212', '#1E1206', 'cl') + persona(92, 92, .74, 1, { f: 1, p: 'a', h: 'b', r: 'a' }) + coraL(146, 62, .7) + D('M168 88H196', 0, LI, 6) + punta(206, 88, 0, LI) + [0, 1, 2, 3, 4].map(function (i) { return [0, 1].map(function (j) { return R(222 + j * 33 - (i % 2) * 10, 34 + i * 20, 32, 19, 2, '#A8553A', ' stroke="#4A1E0E" stroke-width="2"'); }).join(''); }).join('') + persona(356, 92, .74, -1, { f: 1, p: 'a', h: 'c', r: 'd' }) + piezas(98, 162, [['deseo', 'f']], 16) + piezas(250, 162, [['choque', 'i']], 16) + piezas(356, 162, [['norma', 'd']], 16), 202, 'El deseo choca con la norma social'); };
  // ---- fin Lit generación 98 y 27 ----
  // ---- Lit peruana I ----
  function maizL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 0, 11, 26, '#FFD21A', ' stroke="#9A6A00" stroke-width="2"') + D('M-5 -20V20M0 -24V24M5 -20V20M-10 -8H10M-10 0H10M-10 8H10', 0, '#D89A00', 1.5) + D('M0 30C-20 26 -20 4 -16 -8C-10 6 -6 14 0 30C20 26 20 4 16 -8C10 6 6 14 0 30Z', '#4CB84C', '#1E6A22', 2)); }
  function quipuL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-36 -26Q0 -14 36 -26', 0, '#C98A4A', 5) + [['-28', '#FF5C7A'], ['-14', '#FFD21A'], ['0', '#5CCBFF'], ['14', '#7BE05A'], ['28', '#FF9A3A']].map(function (q, i) { var x0 = +q[0], h = [34, 44, 38, 46, 32][i]; return D('M' + x0 + ' -20V' + (h - 20), 0, q[1], 3.5) + C(x0, -4, 3.5, q[1]) + C(x0, 8, 3.5, q[1]); }).join('')); }
  function islaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-34 10Q-22 -24 0 -26Q18 -24 24 -6Q32 -10 36 10Z', '#A8875A', '#4A3416', 2.5) + D('M-12 -14L-4 6M6 -18L12 4', 0, '#7A5A30', 2)); }
  function incaL(x, y, k, dir) { return G('translate(' + x + ' ' + y + ')', persona(0, 0, k, dir || 1, { f: 0, p: 'b', h: 'a', r: 'a' })) + G('translate(' + x + ' ' + (y - 46 * k) + ') scale(' + k + ')', R(-26, -2, 52, 9, 3, '#E0222F', ' stroke="#7A0E16" stroke-width="1.5"') + D('M0 -2L-6 -24L0 -30L6 -24Z', '#FFD21A', '#9A6A00', 1.5) + C(0, 3, 5, '#FFD21A')); }
  function huevoL(x, y, a, b) { return E(x, y, 30, 40, a, ' stroke="' + b + '" stroke-width="3"') + E(x - 10, y - 14, 7, 12, '#fff', ' fill-opacity=".5"'); }
  LAM.huevosz = function (N) { return zz3(N, 'Los tres huevos de Vichama', [
    function () { return huevoL(66, 86, '#FFD21A', '#9A6A00') + incaL(150, 98, .6, -1) + piezas(108, 153, [['nobles', 'i']], 15); },
    function () { return huevoL(66, 86, '#DDE4F2', '#6A7690') + persona(150, 96, .6, -1, { f: 1, p: 'b', h: 'b', r: 'b' }) + piezas(108, 153, [['sus esposas', 'l']], 15); },
    function () { return huevoL(66, 86, '#D07A3E', '#6A3410') + persona(150, 96, .6, -1, { f: 0, p: 'b', h: 'a', r: 'c' }) + piezas(108, 153, [['el pueblo', 'r']], 15); }]); };
  LAM.renacol = function (N) { return zz3(N, 'Poesía renacentista en el Perú', [
    function () { return persona(62, 90, .64, 1, { f: 1, p: 'a', h: 'b', r: 'a' }) + D('M116 58H186V104H116Z', '#FFF4CC', '#8A6A2A', 2.5) + D('M116 58L151 84L186 58', 0, '#8A6A2A', 2.5) + coraL(151, 90, .35) + piezas(108, 153, [['carta a Lope', 'f']], 15); },
    function () { return persona(62, 90, .64, 1, { f: 1, p: 'b', h: 'a', r: 'b' }) + liraL(150, 82, .8) + piezas(108, 153, [['elogio poético', 'd']], 15); },
    function () { return D('M66 40V122M42 64H90', 0, '#C98A4A', 11) + libro(150, 84, .9, ['', '']) + piezas(108, 153, [['epopeya sagrada', 'i']], 15); }]); };
  LAM.oralidad = function () { return svg(cmDefs() + orgFondo(200, '#6B4212', '#1E1206', 'or') + persona(74, 92, .74, 1, { f: 0, p: 'b', h: 'c', r: 'a' }) + D('M112 72Q122 82 112 92M124 64Q140 82 124 100M136 56Q158 82 136 108', 0, LI, 4) + persona(196, 98, .56, -1, { f: 0, p: 'b', h: 'a', r: 'c' }) + persona(246, 98, .56, -1, { f: 1, p: 'b', h: 'b', r: 'b' }) + D('M282 86H308', 0, LI, 5) + punta(316, 86, 0, LI) + quipuL(376, 84, 1) + piezas(74, 158, [['cuenta', 'i']], 15) + piezas(220, 158, [['escuchan', 'd']], 15) + piezas(376, 158, [['recuerdan', 'r']], 15), 200, 'Un anciano cuenta, los niños escuchan y recuerdan'); };
  LAM.rasgosinca = function () { return svg(cmDefs() + orgFondo(288, '#23551F', '#0A180A', 'ri') + persona(92, 72, .56, 1, { f: 0, p: 'b', h: 'a', r: 'a' }) + D('M126 58Q134 66 126 74M136 52Q148 66 136 80', 0, LI, 4) + persona(292, 76, .44, 1, { f: 1, p: 'b', h: 'b', r: 'b' }) + persona(330, 70, .5, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + persona(368, 76, .44, -1, { f: 1, p: 'b', h: 'a', r: 'a' }) + maizL(110, 188, .95) + T(306, 200, '♪', 40, '#FFD21A') + D('M336 160Q356 150 376 160L368 212H344Z', '#E0222F', '#FFD21A', 3) + D('M341 178H371M343 194H369', 0, '#FFD21A', 3) + piezas(110, 124, [['oral', 'd']], 15) + piezas(330, 124, [['colectiva', 'i']], 15) + piezas(110, 254, [['agrarista', 'r']], 15) + piezas(330, 254, [['música y danza', 'f']], 15), 288, 'Oral, colectiva, agrarista y con música y danza'); };
  LAM.mitoley = function () { return svg(cmDefs() + orgFondo(210, '#4A2C78', '#150C26', 'ml') + D('M220 20V190', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + C(76, 60, 24, '#FFD21A') + D('M76 26V18M106 42L112 36M110 62H120M46 42L40 36M42 62H32', 0, '#FFD21A', 4) + olasL(116, 116, 66) + islaL(156, 100, .8) + incaL(286, 96, .62) + persona(338, 98, .58, -1, { f: 1, p: 'b', h: 'b', r: 'b' }) + D('M388 46V120', 0, '#FFD21A', 8) + piezas(110, 160, [['mito: dioses', 'i']], 16) + piezas(330, 160, [['leyenda: héroes', 'd']], 16) + T(110, 194, 'origen del mundo', 15, '#fff') + T(330, 194, 'hecho + fantasía', 15, '#fff'), 210, 'El mito habla de dioses y la leyenda de héroes'); };
  LAM.ollantafig = function () { return svg(cmDefs() + orgFondo(206, '#6B2348', '#1D0A16', 'of') + telonL(118, 22, 204, 122) + incaL(194, 104, .5) + persona(246, 104, .5, -1, { f: 1, p: 'b', h: 'b', r: 'b' }) + coraL(220, 60, .5) + piezas(60, 70, [['quechua', 'r']], 15) + piezas(60, 106, [['incas', 'i']], 15) + piezas(382, 70, [['3 actos', 'd']], 15) + piezas(382, 106, [['gracioso', 'f']], 15) + T(60, 164, 'tema andino', 15, '#fff') + T(382, 164, 'forma española', 15, '#fff') + T(220, 182, 'Ollantay', 18, LI), 206, 'Ollantay: tema andino y forma española'); };
  LAM.tesisoll = function () { return lineasL('to', 206, '#14506B', '#081C2C', [['incaica', 'i', 'tema y lengua', C(190, 32, 13, '#FFD21A')], ['colonial', 'd', 'forma española', plumaL(190, 100, .5)], ['mixta', 'r', 'la más aceptada', sello(190, 168, 1, 12)]], 'Tres tesis sobre Ollantay', 92); };
  LAM.cronicafig = function () { return svg(cmDefs() + orgFondo(204, '#4A5A18', '#141A0A', 'cr') + persona(70, 90, .74, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + plumaL(130, 74, .8) + D('M156 88H176', 0, LI, 5) + punta(184, 88, 0, LI) + hojaTx(196, 38, 72, 92, 6, { 0: '#FFE27A', 3: '#9BE4FF' }) + espadaL(320, 62, .6, 30) + montL(384, 66, .6) + maizL(320, 120, .55) + ovejaL(384, 118, .6) + piezas(70, 158, [['cronista', 'i']], 15) + piezas(232, 158, [['en orden', 'd']], 14) + piezas(354, 158, [['cuenta y describe', 'r']], 14) + T(220, 190, 'historia + literatura', 15, '#fff'), 204, 'El cronista narra en orden y describe'); };
  LAM.coplafig = function () { return svg(cmDefs() + orgFondo(198, '#6B4212', '#1E1206', 'cf') + D('M220 20V178', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(80, 88, .7, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + T(146, 76, '♪', 34, '#FFD21A') + T(172, 100, '♫', 30, LI) + libro(330, 80, 1.05, ['', '']) + piezas(110, 146, [['copla: popular', 'i']], 15) + piezas(330, 146, [['crónica: culta', 'd']], 15) + T(110, 178, 'verso, oral, anónima', 14, '#fff') + T(330, 178, 'prosa, escrita, con autor', 14, '#fff'), 198, 'Copla popular y crónica culta'); };
  LAM.garcimundo = function () { return svg(cmDefs() + orgFondo(206, '#23551F', '#0A180A', 'gm') + montL(80, 78, 1) + C(120, 40, 12, '#FFD21A') + castL(360, 78, .85) + persona(220, 92, .8, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + D('M136 90H160', 0, LI, 5) + punta(168, 90, 0, LI) + D('M304 90H280', 0, LI, 5) + punta(272, 90, 180, LI) + piezas(80, 148, [['madre inca', 'i']], 15) + piezas(360, 148, [['padre español', 'd']], 15) + piezas(220, 160, [['mestizo', 'r']], 16) + T(80, 180, 'Cusco', 15, '#fff') + T(360, 180, 'Córdoba', 15, '#fff'), 206, 'El Inca Garcilaso une el mundo inca y el español'); };
  LAM.trescolonia = function () { return svg(cmDefs() + orgFondo(196, '#4A2C78', '#150C26', 'tc') + liraL(76, 74, .9) + mascT(220, 74, .95, 0) + libro(364, 78, .95, ['', '']) + D('M124 78H150', 0, LI, 5) + punta(158, 78, 0, LI) + D('M276 78H298', 0, LI, 5) + punta(306, 78, 0, LI) + piezas(76, 138, [['Renacimiento', 'i']], 14) + piezas(220, 138, [['Barroco', 'f']], 14) + piezas(364, 138, [['Neoclasicismo', 'd']], 14) + T(76, 170, 'armonía y fe', 14, '#fff') + T(220, 170, 'ingenio y sátira', 14, '#fff') + T(364, 170, 'razón y saber', 14, '#fff'), 196, 'Renacimiento, Barroco y Neoclasicismo en la Colonia'); };
  // ---- fin Lit peruana I ----
  // ---- Lit peruana II ----
  function periodL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-32, -34, 64, 72, 3, '#F4F1E4', ' stroke="#5A5340" stroke-width="2.5"') + R(-26, -28, 52, 9, 1, '#3A3426') + R(-26, -14, 24, 20, 1, '#B9B19A') + D('M4 -12H26M4 -5H26M4 2H26M-26 14H26M-26 21H26M-26 28H14', 0, '#7A725C', 2.5)); }
  function cadenaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', [-44, -26, 26, 44].map(function (q, i) { return E(q, 0, 12, i % 2 ? 7 : 8, 'none', ' stroke="#A9B4CE" stroke-width="5"'); }).join('') + D('M-12 -14L-4 -4M0 -18V-6M12 -14L4 -4M-12 14L-4 4M0 18V6M12 14L4 4', 0, '#FFD21A', 3.5)); }
  function rosarioL(x, y, k) { var s = ''; for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283; s += C(Math.cos(a) * 24, Math.sin(a) * 20, 3.6, '#C98A4A'); } return G('translate(' + x + ' ' + y + ') scale(' + k + ')', s + D('M0 24V50M-8 33H8', 0, '#FFD21A', 5)); }
  LAM.melgarz = function (N) { return zz3(N, 'Obra de Melgar', [
    function () { return guitL(66, 82, .85) + ave(140, 78, 1, '#F4F6FF', 1) + piezas(108, 153, [['amor perdido', 'f']], 15); },
    function () { return hojaTx(44, 44, 56, 76, 5, { 0: '#FFE27A' }) + G('translate(146 80)', D('M-26 28C-34 0 -20 -26 0 -34C20 -26 34 0 26 28', 0, '#5CB84C', 6) + C(0, -2, 9, '#FFD21A')) + piezas(108, 153, [['libertad', 'i']], 15); },
    function () { return D('M54 56H140V110H54Z', '#FFF4CC', '#8A6A2A', 2.5) + D('M54 56L97 88L140 56', 0, '#8A6A2A', 2.5) + coraL(166, 76, .7, 1) + piezas(108, 153, [['a Silvia', 'r']], 15); },
    function () { return burroL(84, 84, .9) + persona(160, 92, .55, -1, { f: 0, p: 'a', h: 'b', r: 'a' }) + piezas(108, 153, [['crítica social', 'd']], 15); }]); };
  LAM.pradaz = function (N) { return zz3(N, 'Ideas de González Prada', [
    function () { return coronaL(82, 82, 1.1) + sello(146, 80, 0, 18) + piezas(108, 153, [['rechaza', 'f']], 15); },
    function () { return persona(108, 84, .64, 1, { f: 0, p: 'b', h: 'a', r: 'a' }) + persona(56, 96, .48, 1, { f: 1, p: 'b', h: 'b', r: 'c' }) + persona(160, 96, .48, -1, { f: 0, p: 'b', h: 'a', r: 'b' }) + piezas(108, 153, [['reivindica', 'r']], 15); },
    function () { return libro(70, 86, .9, ['', '']) + arbolL(152, 82, 1) + piezas(108, 153, [['renueva', 'd']], 15); }]); };
  LAM.emancipa = function () { return svg(cmDefs() + orgFondo(200, '#6B2348', '#1D0A16', 'em') + persona(72, 92, .74, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + plumaL(130, 72, .8) + D('M154 84H172', 0, LI, 5) + punta(180, 84, 0, LI) + cadenaL(258, 84, 1) + D('M344 44V126', 0, '#8A5A2A', 5) + R(346, 46, 20, 40, 0, '#E0222F') + R(366, 46, 20, 40, 0, '#fff') + R(386, 46, 20, 40, 0, '#E0222F') + piezas(72, 158, [['poeta', 'd']], 15) + piezas(258, 158, [['rompe cadenas', 'i']], 15) + piezas(378, 158, [['patria', 'r']], 15), 200, 'La palabra del poeta rompe cadenas y hace patria'); };
  LAM.costumfig = function () { return svg(cmDefs() + orgFondo(204, '#4A2C78', '#150C26', 'co') + casaL(54, 78, .8) + persona(134, 90, .72, 1, { f: 1, p: 'a', h: 'b', r: 'a' }) + D('M174 78H196', 0, LI, 5) + punta(204, 78, 0, LI) + espejoL(262, 78, 74, 96, G('translate(262 88)', persona(0, 0, .56, -1, { f: 1, p: 'a', h: 'b', r: 'a' }))) + caraT(370, 78, 30, '#FFD21A', 'burla') + piezas(100, 158, [['Lima', 'i']], 16) + piezas(262, 158, [['se ve', 'd']], 16) + piezas(370, 158, [['y se ríe', 'f']], 16), 204, 'Lima se mira al espejo y se ríe de sus costumbres'); };
  LAM.rasgoscost = function () { return svg(cmDefs() + orgFondo(286, '#6B4212', '#1E1206', 'rc') + casaL(86, 66, .72) + casaL(140, 66, .72) + caraT(330, 62, 27, '#FFD21A', 'burla') + sello(82, 188, 0, 14) + D('M102 188H122', 0, LI, 4) + punta(128, 188, 0, LI) + sello(152, 188, 1, 14) + periodL(330, 190, .85) + piezas(112, 122, [['vida limeña', 'i']], 15) + piezas(330, 122, [['burla', 'f']], 15) + piezas(114, 250, [['corrige', 'r']], 15) + piezas(330, 250, [['artículos', 'd']], 15), 286, 'Vida limeña, burla, corrección y artículos de periódico'); };
  LAM.catitafig = function () { return svg(cmDefs() + orgFondo(204, '#23551F', '#0A180A', 'ca') + persona(220, 90, .82, 1, { f: 1, p: 'a', h: 'b', r: 'd' }) + rosarioL(98, 66, .95) + D('M166 76H140', 0, LI, 4) + punta(134, 76, 180, LI) + D('M274 76H298', 0, LI, 4) + punta(304, 76, 0, LI) + anilloL(340, 74, .8) + bolsaL(388, 78, .8) + piezas(98, 154, [['beata', 'd']], 14) + piezas(220, 176, [['Ña Catita', 'i']], 16) + piezas(350, 154, [['interés', 'f']], 14), 204, 'Ña Catita parece beata, pero arregla bodas por interés'); };
  LAM.romperu = function () { return svg(cmDefs() + orgFondo(200, '#14506B', '#081C2C', 'rp') + islaL(80, 96, 1.2) + ave(66, 50, .6, '#F4F6FF', 1) + ave(108, 42, .5, '#F4F6FF', 1) + olasL(34, 114, 92) + persona(210, 96, .6, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + persona(256, 96, .6, -1, { f: 0, p: 'a', h: 'b', r: 'b' }) + plumaL(302, 78, .7) + coraL(372, 78, .9, 1) + piezas(80, 154, [['época del guano', 'i']], 14) + piezas(233, 154, [['bohemia', 'd']], 14) + piezas(372, 154, [['sentimiento', 'f']], 14) + T(220, 188, 'desde 1848', 16, LI), 200, 'Jóvenes románticos en la época del guano'); };
  LAM.rasgosromp = function () { return svg(cmDefs() + orgFondo(286, '#6B2348', '#1D0A16', 'rr') + persona(110, 70, .56, 1, { f: 0, p: 'a', h: 'b', r: 'b' }) + coraL(330, 66, .95, 1) + castL(110, 182, .75) + libro(330, 190, .95, ['', '']) + piezas(110, 122, [['el yo', 'd']], 15) + piezas(330, 122, [['melancolía', 'f']], 15) + piezas(110, 250, [['el pasado', 'i']], 15) + piezas(330, 250, [['modelos europeos', 'r']], 15), 286, 'El yo, la melancolía, el pasado y los modelos europeos'); };
  LAM.tradicionfig = function () { return svg(cmDefs() + orgFondo(200, '#4A5A18', '#141A0A', 'tr') + hojaTx(34, 40, 62, 82, 6, { 0: '#FFE27A' }) + T(122, 92, '+', 34, '#fff') + nubeLl(180, 74, .95, 0) + T(236, 92, '+', 34, '#fff') + caraT(292, 78, 28, '#FFD21A', 'burla') + T(342, 92, '=', 34, '#fff') + libro(394, 82, .82, ['', '']) + piezas(65, 152, [['historia', 'd']], 15) + piezas(180, 152, [['ficción', 'f']], 15) + piezas(292, 152, [['humor', 'i']], 15) + piezas(388, 152, [['tradición', 'r']], 15), 200, 'Historia, ficción y humor forman la tradición'); };
  LAM.rasgospalma = function () { return svg(cmDefs() + orgFondo(286, '#14506B', '#081C2C', 'pa') + persona(80, 72, .56, 1, { f: 0, p: 'a', h: 'c', r: 'd' }) + globo(118, 32, 70, 30, 104, 62, '#fff') + T(153, 52, 'ustedes…', 13, '#1B1426') + caraT(330, 64, 27, '#FFD21A', 'burla') + hojaTx(80, 156, 60, 66, 4, {}) + T(110, 196, '1765', 18, '#C0341A') + globo(268, 158, 60, 32, 284, 204, '#FFE27A') + T(298, 179, 'culto', 14, '#1B1426') + globo(338, 172, 62, 32, 384, 216, '#9BE4FF') + T(369, 193, 'criollo', 14, '#1B1426') + piezas(110, 122, [['oralidad', 'd']], 15) + piezas(330, 122, [['ironía', 'f']], 15) + piezas(110, 250, [['datos reales', 'i']], 15) + piezas(330, 250, [['dos lenguajes', 'r']], 15), 286, 'Oralidad, ironía, datos reales y dos lenguajes'); };
  LAM.realismope = function () { return svg(cmDefs() + orgFondo(200, '#6B4212', '#1E1206', 'rl') + naveL(72, 78, .75) + fuegoS(92, 62, .55) + olasL(32, 114, 82) + D('M138 84H162', 0, LI, 5) + punta(170, 84, 0, LI) + persona(222, 92, .72, 1, { f: 0, p: 'a', h: 'c', r: 'd' }) + plumaL(270, 72, .7) + D('M296 84H316', 0, LI, 5) + punta(324, 84, 0, LI) + periodL(366, 80, 1) + piezas(72, 156, [['derrota', 'f']], 16) + piezas(222, 156, [['crítica', 'i']], 16) + piezas(364, 156, [['ensayo y novela', 'd']], 14), 200, 'De la derrota en la guerra nace la crítica en ensayos y novelas'); };
  // ---- fin Lit peruana II ----
  // ---- Lit peruana III ----
  function lampL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', C(0, 0, 32, '#5CCBFF', ' fill-opacity=".25" class="pulso"') + D('M-14 -18H14L18 14H-18Z', '#9BE4FF', '#1F5C8A', 3) + R(-20, 14, 40, 7, 2, '#1F5C8A') + D('M-10 -18A10 12 0 0 1 10 -18', 0, '#1F5C8A', 3) + D('M0 8C-8 0 -3 -6 0 -12C3 -6 8 0 0 8Z', '#FFE27A')); }
  function pinturaL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', R(-34, -36, 68, 72, 3, '#C98A4A', ' stroke="#5E3A18" stroke-width="2.5"') + R(-27, -29, 54, 58, 1, '#9BD8F0') + D('M-27 14L-8 -8L6 8L14 0L27 14V29H-27Z', '#5E8A3C') + C(14, -16, 6, '#FFD21A') + G('translate(0 14)', persona(0, 0, .3, 1, { f: 0, p: 'b', h: 'a', r: 'a' }))); }
  LAM.vallejoz = function (N) { return zz3(N, 'Etapas de la poesía de Vallejo', [
    function () { return cuervoL(70, 82, .95) + montL(154, 80, .8) + piezas(108, 153, [['Los heraldos negros', 'd']], 14); },
    function () { return R(46, 44, 124, 80, 4, '#2B3454', ' stroke="#8B95B0" stroke-width="3"') + T(78, 82, 'T', 30, '#FFD21A') + T(108, 104, 'ri', 26, '#5CCBFF') + T(140, 76, 'L', 32, '#FF8AC0') + T(152, 112, 'ce', 24, LI) + piezas(108, 153, [['Trilce', 'f']], 15); },
    function () { return persona(108, 84, .6, 1, { f: 0, p: 'b', h: 'a', r: 'a' }) + persona(62, 94, .46, 1, { f: 1, p: 'a', h: 'b', r: 'b' }) + persona(154, 94, .46, -1, { f: 0, p: 'a', h: 'c', r: 'c' }) + coraL(170, 54, .45) + piezas(108, 153, [['Poemas humanos', 'r']], 14); }]); };
  LAM.modernope = function () { return svg(cmDefs() + orgFondo(198, '#14506B', '#081C2C', 'mp') + liraL(74, 76, .95) + G('translate(220 78)', C(0, 0, 32, '#FFF4CC', ' stroke="#C98A4A" stroke-width="3"') + [['-14', '-10', '#FF5C7A'], ['4', '-18', '#FFD21A'], ['17', '-2', '#5CCBFF'], ['8', '15', '#5CD65C'], ['-12', '12', '#8A6DFF']].map(function (q) { return C(+q[0], +q[1], 6.5, q[2]); }).join('')) + montL(366, 78, .95) + C(400, 40, 10, '#FFD21A') + piezas(74, 146, [['musicalidad', 'd']], 15) + piezas(220, 146, [['color', 'f']], 15) + piezas(366, 146, [['América', 'i']], 15) + T(220, 182, 'lenguaje elegante y nuevo', 15, '#fff'), 198, 'Modernismo: musicalidad, color y América'); };
  LAM.temaschoc = function () { return svg(cmDefs() + orgFondo(286, '#6B4212', '#1E1206', 'tk') + incaL(80, 78, .54) + T(112, 74, '+', 26, '#fff') + escudoL(146, 68, .7, '#E0222F') + montL(330, 66, .95) + caballoL(98, 186, .85) + espadaL(160, 176, .6, 24) + persona(330, 188, .62, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + piezas(110, 124, [['mestizaje', 'r']], 15) + piezas(330, 124, [['paisaje', 'd']], 15) + piezas(110, 252, [['historia', 'i']], 15) + piezas(330, 252, [['el indio', 'f']], 15), 286, 'Mestizaje, paisaje, historia e indio en Chocano'); };
  LAM.posmoderno = function () { return svg(cmDefs() + orgFondo(202, '#23551F', '#0A180A', 'pp') + castL(68, 76, .82) + coronaL(68, 30, .4) + D('M124 82H150', 0, LI, 5) + punta(158, 82, 0, LI) + casaL(208, 80, .9) + olasL(172, 118, 78) + lampL(360, 74, 1) + piezas(68, 148, [['Modernismo', 'd']], 14) + piezas(212, 148, [['Valdelomar', 'i']], 14) + piezas(360, 148, [['Eguren', 'f']], 14) + T(68, 182, 'palacio', 15, '#fff') + T(212, 182, 'hogar y aldea', 15, '#fff') + T(360, 182, 'sueño y símbolo', 15, '#fff'), 202, 'Del palacio modernista a la aldea de Valdelomar y el sueño de Eguren'); };
  LAM.trilcefig = function () { return svg(cmDefs() + orgFondo(214, '#4A2C78', '#150C26', 'tf') + R(128, 26, 184, 118, 5, '#1B2238', ' stroke="#8B95B0" stroke-width="4"') + T(152, 74, 'tri', 26, '#FFD21A') + T(220, 98, 'LCE', 32, '#FF8AC0') + T(288, 66, 'XVIII', 14, '#5CCBFF') + D('M176 26V144M264 26V144', 0, '#5A6488', 4) + persona(62, 92, .72, 1, { f: 0, p: 'b', h: 'b', r: 'd' }) + persona(378, 92, .72, -1, { f: 1, p: 'b', h: 'b', r: 'a' }) + piezas(62, 162, [['cárcel', 'd']], 15) + piezas(220, 170, [['lenguaje roto', 'i']], 16) + piezas(370, 162, [['madre ausente', 'f']], 13) + T(220, 204, '77 poemas', 15, '#fff'), 214, 'Trilce: cárcel, lenguaje roto y madre ausente'); };
  LAM.pacofig = function () { return svg(cmDefs() + orgFondo(206, '#6B4212', '#1E1206', 'pc') + R(152, 24, 136, 74, 3, '#1E5A3C', ' stroke="#C98A4A" stroke-width="5"') + T(220, 56, 'Los peces', 18, '#fff') + pezL(220, 78, .5) + persona(76, 92, .66, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + persona(364, 92, .72, -1, { f: 0, p: 'a', h: 'b', r: 'a' }) + coronaL(364, 42, .55) + D('M122 118H296', 0, LI, 5) + punta(306, 118, 0, LI) + T(214, 142, 'le roba la tarea', 15, '#fff') + piezas(76, 160, [['Paco Yunque', 'd']], 14) + piezas(364, 160, [['H. Grieve', 'f']], 14) + T(76, 192, 'hijo de la criada', 14, '#fff') + T(364, 192, 'hijo del patrón', 14, '#fff'), 206, 'Humberto Grieve le roba la tarea a Paco Yunque'); };
  LAM.indigenafig = function () { return svg(cmDefs() + orgFondo(200, '#6B2348', '#1D0A16', 'ig') + libro(74, 80, 1, ['', '']) + pinturaL(220, 76, 1) + persona(366, 88, .68, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + maizL(412, 74, .7) + piezas(74, 146, [['narrativa', 'd']], 15) + piezas(220, 146, [['pintura', 'i']], 15) + piezas(366, 146, [['política', 'r']], 15) + T(74, 180, 'Arguedas', 15, '#fff') + T(220, 180, 'Sabogal', 15, '#fff') + T(366, 180, 'Mariátegui', 15, '#fff'), 200, 'El indigenismo en la narrativa, la pintura y la política'); };
  LAM.ciudadfig = function () { return svg(cmDefs() + orgFondo(196, '#14506B', '#081C2C', 'ci') + montL(70, 76, .9) + ovejaL(108, 112, .5) + persona(182, 94, .52, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + persona(228, 94, .52, 1, { f: 1, p: 'b', h: 'b', r: 'a' }) + D('M260 82H284', 0, LI, 5) + punta(292, 82, 0, LI) + edifL(360, 126, 1) + piezas(70, 148, [['campo', 'r']], 15) + piezas(205, 148, [['migrantes', 'i']], 15) + piezas(360, 148, [['ciudad', 'd']], 15) + T(220, 182, 'realismo urbano', 15, '#fff'), 196, 'La migración del campo a la ciudad'); };
  LAM.tecnicasnn = function () { return svg(cmDefs() + orgFondo(286, '#4A5A18', '#141A0A', 'tz') + relojL(110, 66, 28) + D('M108 38L118 56L104 70L116 94', 0, '#E0222F', 3.5) + persona(286, 78, .44, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + persona(330, 72, .5, 1, { f: 0, p: 'b', h: 'a', r: 'b' }) + persona(374, 78, .44, -1, { f: 0, p: 'a', h: 'a', r: 'c' }) + cerebL(110, 190, .85) + puzL(306, 186, '#5CCBFF') + puzL(348, 186, '#FF8AC0') + piezas(110, 124, [['tiempo roto', 'd']], 15) + piezas(330, 124, [['varias voces', 'i']], 15) + piezas(110, 252, [['monólogo interior', 'f']], 14) + piezas(330, 252, [['lector activo', 'r']], 15), 286, 'Tiempo roto, varias voces, monólogo interior y lector activo'); };
  // ---- fin Lit peruana III ----
  // ---- Lit siglo de oro ----
  function molinoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-20 44L-14 -14H14L20 44Z', '#F4F6FF', '#5A6488', 2.5) + D('M-18 -13L0 -34L18 -13Z', '#A8432A', '#3A1408', 2.5) + D('M-6 44V28A6 6 0 0 1 6 28V44Z', '#4A2C10') + G('rotate(18)', D('M0 0V-46M0 0V46M0 0H46M0 0H-46', 0, '#5E3A18', 4) + D('M3 -44H15V-12H3ZM-3 44H-15V12H-3ZM44 3V15H12V3ZM-44 -3V-15H-12V-3Z', '#E9EFFC', '#5A6488', 1.5)) + C(0, 0, 5, '#5E3A18')); }
  function caballoL(x, y, k, c) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-24 10V38M-12 12V38M12 12V38M22 10V38', 0, '#3A2A1A', 5.5) + E(0, 0, 30, 14, c || '#C9A27A', ' stroke="#3A2412" stroke-width="2"') + D('M20 -6L36 -36L46 -38L62 -20L56 -14L46 -20L34 6Z', c || '#C9A27A', '#3A2412', 2) + D('M22 -8L36 -38L40 -44L42 -34', 0, '#3A2412', 4) + C(48, -26, 2, '#1B1426') + D('M-29 -2Q-42 8 -36 28', 0, '#3A2412', 5)); }
  function yelmoL(x, y, k) { return G('translate(' + x + ' ' + y + ') scale(' + k + ')', E(0, 6, 34, 8, '#E8C24A', ' stroke="#7A5A0A" stroke-width="2"') + D('M-22 4C-22 -22 22 -22 22 4Z', '#FFD96A', '#7A5A0A', 2)); }
  LAM.ascmist = function (N) { return zz3(N, 'Ascética y mística', [
    function () { return D('M30 128H62V112H94V96H126V80H158V128Z', '#A9B4CE', '#3A4466', 2.5) + persona(76, 82, .42, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + C(182, 58, 13, '#FFD21A') + piezas(108, 153, [['esfuerzo', 'i']], 15); },
    function () { return persona(80, 94, .68, 1, { f: 1, p: 'a', h: 'b', r: 'd' }) + C(146, 78, 24, '#FFD21A', ' class="pulso"') + coraL(146, 78, .5) + D('M104 70L118 74', 0, '#FFE27A', 4) + piezas(108, 153, [['unión', 'r']], 15); }]); };
  LAM.salidasq = function (N) { return zz3(N, 'Las tres salidas de don Quijote', [
    function () { return caballoL(66, 88, .85) + persona(62, 58, .4, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + casaL(162, 86, .8) + coronaL(162, 48, .4) + piezas(108, 153, [['solo', 'd']], 15); },
    function () { return molinoL(160, 78, .95) + persona(52, 90, .58, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + persona(98, 98, .5, 1, { f: 0, p: 'b', h: 'a', r: 'c' }) + piezas(108, 153, [['con Sancho', 'i']], 15); },
    function () { return escudoL(66, 82, .95, '#E9EFFC', lunaL(-6, 4, 12, '#5CCBFF')) + espadaL(122, 82, .85, 30) + olasL(138, 112, 44) + olasL(138, 98, 44) + piezas(108, 153, [['Barcelona', 'f']], 15); }]); };
  LAM.dossiglos = function () { return svg(cmDefs() + orgFondo(214, '#14506B', '#081C2C', 'ds') + R(24, 28, 190, 104, 10, '#FFF4CC') + R(226, 28, 190, 104, 10, '#241638', ' stroke="#8A6DFF" stroke-width="2"') + C(70, 62, 17, '#FFB000') + arbolL(156, 88, .9) + D('M40 120Q90 104 118 120T200 118', 0, '#5CB8E8', 5) + calavL(280, 82, .9) + relojL(352, 80, 23) + piezas(119, 162, [['Renacimiento', 'i']], 16) + piezas(321, 162, [['Barroco', 'f']], 16) + T(119, 198, 'siglo XVI: armonía', 15, '#fff') + T(321, 198, 'siglo XVII: desengaño', 15, '#fff'), 214, 'Renacimiento armónico y Barroco desengañado'); };
  LAM.puentexv = function () { return svg(cmDefs() + orgFondo(218, '#23551F', '#0A180A', 'px') + castL(52, 78, .72) + arbolL(392, 78, .95) + D('M92 116Q220 44 350 116', 0, '#C9D3EE', 9) + D('M92 118V140M156 92V140M220 82V140M284 92V140M350 118V140', 0, '#8B99BC', 5) + piezas(136, 64, [['Santillana', 'd']], 13) + piezas(220, 44, [['Manrique', 'i']], 14) + piezas(306, 64, [['La Celestina', 'f']], 13) + T(58, 172, 'Edad Media', 16, '#fff') + T(378, 172, 'Renacimiento', 16, '#fff') + piezas(220, 172, [['siglo XV', 'r']], 16), 218, 'Santillana, Manrique y La Celestina unen dos épocas'); };
  LAM.italiaespana = function () { return svg(cmDefs() + orgFondo(206, '#4A5A18', '#141A0A', 'ie') + persona(66, 88, .72, 1, { f: 0, p: 'a', h: 'c', r: 'd' }) + persona(374, 88, .72, -1, { f: 0, p: 'a', h: 'b', r: 'a' }) + hojaTx(192, 38, 58, 70, 4, { 0: '#FFE27A', 1: '#FFE27A', 2: '#9BE4FF', 3: '#9BE4FF' }) + D('M108 78H180', 0, LI, 5) + D('M262 78H322', 0, LI, 5) + punta(330, 78, 0, LI) + piezas(66, 156, [['Petrarca', 'd']], 15) + piezas(220, 134, [['soneto y lira', 'i']], 15) + piezas(368, 156, [['Garcilaso', 'f']], 15) + T(66, 190, 'Italia', 15, '#fff') + T(220, 166, 'verso de 11 sílabas', 15, '#fff') + T(368, 190, 'España', 15, '#fff'), 206, 'El soneto pasa de Italia a España'); };
  LAM.tiposnov = function () { return lineasL('tn6', 270, '#4A2C78', '#150C26', [['caballerías', 'd', 'honor y fama', espadaL(196, 34, .42, 30)], ['pastoril', 'r', 'amor y naturaleza', ovejaL(192, 84, .6)], ['bizantina', 'i', 'viajes y peligros', naveL(194, 136, .34)], ['morisca', 'f', 'moros y cristianos', lunaL(190, 188, 12)], ['picaresca', 'o', 'hambre e ingenio', G('translate(194 234)', D('M-15 -8C-6 -15 8 -15 15 -8V7H-15Z', '#E8B070', '#5E3A18', 2) + D('M-6 -9L-3 -3M3 -10L6 -4', 0, '#5E3A18', 2))]], 'Cinco tipos de novela del Siglo de Oro', 88); };
  LAM.picarofig = function () { return svg(cmDefs() + orgFondo(214, '#6B4212', '#1E1206', 'pf') + D('M220 20V196', 0, '#8B99BC', 2, ' stroke-dasharray="6 6"') + persona(92, 90, .76, 1, { f: 0, p: 'a', h: 'a', r: 'a' }) + coronaL(92, 40, .6) + espadaL(154, 84, .95, 14) + persona(300, 90, .76, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + D('M348 90C360 72 392 72 400 90V108H348Z', '#E8B070', '#5E3A18', 3) + D('M362 82L368 92M376 80L382 90', 0, '#5E3A18', 3) + piezas(112, 160, [['busca honor', 'd']], 16) + piezas(328, 160, [['busca pan', 'i']], 16) + T(112, 194, 'caballero', 15, '#fff') + T(328, 194, 'pícaro', 15, '#fff'), 214, 'El caballero busca honor y el pícaro busca pan'); };
  LAM.amoslaz = function () { return svg(cmDefs() + orgFondo(236, '#14506B', '#081C2C', 'al') + D('M24 196H92V168H160V140H228V112H296V84H416V212H24Z', '#2B5C78', '#9BE4FF', 2.5) + [[58, 188, 'ciego'], [126, 160, 'clérigo'], [194, 132, 'escudero'], [262, 104, 'capellán'], [356, 76, 'pregonero']].map(function (q) { return T(q[0], q[1], q[2], 14, '#fff'); }).join('') + persona(356, 34, .42, 1, { f: 0, p: 'a', h: 'b', r: 'c' }) + persona(58, 150, .34, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + D('M78 146L282 62', 0, LI, 4, ' stroke-dasharray="7 7"') + punta(290, 58, -22, LI) + T(116, 54, 'sube de amo', 16, LI) + T(116, 76, 'en amo', 16, LI) + piezas(338, 146, [['más comida', 'r']], 15) + piezas(338, 182, [['menos honra', 'f']], 15), 236, 'Lázaro sube de amo en amo: más comida y menos honra'); };
  LAM.quijsancho = function () { return svg(cmDefs() + orgFondo(236, '#6B2348', '#1D0A16', 'qs') + molinoL(220, 92, 1.15) + persona(74, 120, .72, 1, { f: 0, p: 'a', h: 'c', r: 'a' }) + yelmoL(74, 76, .62) + persona(366, 122, .74, -1, { f: 0, p: 'b', h: 'a', r: 'c' }) + globo(22, 22, 108, 34, 70, 66, '#fff') + T(76, 45, '¡Gigantes!', 16, '#1B1426') + globo(310, 22, 110, 34, 364, 70, '#fff') + T(365, 45, 'Son molinos', 15, '#1B1426') + piezas(92, 190, [['don Quijote: ideal', 'd']], 14) + piezas(358, 190, [['Sancho: realidad', 'i']], 14) + T(220, 222, 'perspectivismo', 15, '#FFE27A'), 236, 'Don Quijote ve gigantes y Sancho ve molinos'); };
  LAM.barrocofig = function () { return svg(cmDefs() + orgFondo(204, '#4A2C78', '#150C26', 'bf') + D('M132 34H308V132H132Z', '#0E0A1A', '#C98A4A', 6) + D('M220 40L150 128H290Z', '#FFE27A', 0, 0, ' fill-opacity=".28"') + calavL(196, 98, .72) + G('translate(246 102)', R(-6, -20, 12, 34, 2, '#F4F6FF') + fuegoS(0, -30, .36)) + coronaL(66, 80, .85) + relojL(374, 80, 27) + piezas(66, 162, [['apariencia', 'i']], 15) + piezas(220, 162, [['luz y sombra', 'd']], 15) + piezas(374, 162, [['tiempo', 'f']], 15), 204, 'Claroscuro, calavera, corona y reloj'); };
  LAM.temasbarr = function () { return svg(cmDefs() + orgFondo(188, '#14506B', '#081C2C', 'tb') + relojL(62, 68, 27) + mascT(170, 70, .9) + coraL(276, 58, .55) + calavL(276, 92, .72) + bolsaL(382, 70, 1) + piezas(62, 134, [['fugacidad', 'd']], 14) + piezas(164, 134, [['desengaño', 'i']], 14) + piezas(280, 134, [['amor y muerte', 'f']], 14) + piezas(384, 134, [['sátira', 'r']], 14) + T(220, 170, 'todo pasa, todo engaña', 15, '#fff'), 188, 'Fugacidad, desengaño, amor y muerte, y sátira'); };
  LAM.comedianueva = function () { return svg(cmDefs() + orgFondo(216, '#23551F', '#0A180A', 'cw') + telonL(126, 24, 188, 116) + mascT(194, 86, .72, 1) + mascT(246, 86, .72) + sello(58, 62, 0, 14) + T(58, 100, 'rompe las', 15, '#fff') + T(58, 119, '3 unidades', 15, '#fff') + sello(378, 62, 1, 14) + T(378, 100, 'gusta', 15, '#fff') + T(378, 119, 'al pueblo', 15, '#fff') + piezas(220, 182, [['3 actos', 'i'], ['honor', 'f'], ['gracioso', 'r']], 16), 216, 'Comedia nueva: tres actos, honor y gracioso'); };
  LAM.suenofig = function () { return svg(cmDefs() + orgFondo(212, '#6B4212', '#1E1206', 'su') + R(42, 36, 62, 96, 4, '#8B95B0', ' stroke="#3A4466" stroke-width="2.5"') + persona(73, 98, .46, 1, { f: 0, p: 'a', h: 'b', r: 'a' }) + D('M52 48V130M66 48V130M80 48V130M94 48V130', 0, '#1B2238', 3.5) + D('M120 84H146', 0, LI, 5) + punta(154, 84, 0, LI) + persona(220, 94, .72, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + coronaL(220, 46, .65) + D('M286 84H308', 0, LI, 5) + punta(316, 84, 0, LI) + persona(352, 96, .6, 1, { f: 0, p: 'a', h: 'b', r: 'd' }) + persona(396, 96, .6, -1, { f: 0, p: 'a', h: 'c', r: 'a' }) + coraL(374, 50, .45) + piezas(73, 164, [['torre', 'o']], 16) + piezas(220, 164, [['palacio', 'i']], 16) + piezas(374, 164, [['perdón', 'r']], 16) + T(220, 198, 'elige el bien y vence al destino', 15, '#fff'), 212, 'Segismundo pasa de la torre al palacio y al perdón'); };
  // ---- fin Lit siglo de oro ----
  LAM.redes.icono = function (n) { return '<svg viewBox="-30 -30 60 60" aria-hidden="true">' + iconoRed(n, 0, 0, 1) + '</svg>'; };
  // Piezas para los dibujos de cada tema nuevo (assets/laminas/<código>.js), que se bajan solo cuando el tema los usa
  window.MCLamKit = { LAM: LAM, AZ: AZ, NA: NA, RO: RO, LI: LI, MO: MO, VE: VE, BL: BL, GR: GR, CO: CO, rg: rg, ap: ap, esc: esc, T: T, C: C, E: E, R: R, D: D, G: G, svg: svg, grad: grad, HX: HX, PE: PE, flecha: flecha, punta: punta, num: num, L: L, FIS: FIS, higado: higado, pancreas: pancreas, vaso: vaso, helice: helice, rad: rad, bola: bola, tubo: tubo, HX3: HX3, mol: mol, hoja: hoja, esfera: esfera, fondo: fondo, lupa: lupa, globulo: globulo, musculo: musculo, papaDib: papaDib, cadenaB: cadenaB, cola: cola, zig: zig, recorta: recorta, carboxilo: carboxilo, fosfo: fosfo, anillos: anillos, tarjeta: tarjeta, agua: agua, cmDefs: cmDefs, persona: persona, globo: globo, ondas: ondas, telefono: telefono, libro: libro, paneles: paneles, emoji: emoji, pnDefs: pnDefs, pnPan: pnPan, pnRuta: pnRuta, pnD: pnD, perlas: perlas, resorte: resorte, plegada: plegada, ovillo: ovillo, hemo: hemo, hemoglobina: hemoglobina, letraCol: letraCol, pnBase: pnBase, aaMol: aaMol, llama: llama, limon: limon, hoz: hoz, enz: enz, sus: sus, pnPent: pnPent, pnFos: pnFos, baseMol: baseMol, adn: adn, fila: fila, arnt: arnt, ribo: ribo, peine: peine, vpAnillo: vpAnillo, vpOnda: vpOnda, fago: fago, vpVir: vpVir, vpBac: vpBac, vpCap: vpCap, espiVIH: espiVIH, cubiertas: cubiertas, celda: celda, euDefs: euDefs, euR: euR, celdaG: celdaG, euMito: euMito, euClo: euClo, euGolgi: euGolgi, euRib: euRib, euBic: euBic, euAxo: euAxo, euTub: euTub, euCrom: euCrom, euPL: euPL, euAzu: euAzu, meFl: meFl, meLa: meLa, meGi: meGi, meE: meE, meLuz: meLuz, meBri: meBri, meEnz: meEnz, meAn: meAn, meCel: meCel, meF: meF, meQ: meQ, meP: meP, meC: meC, meATP: meATP, meCO2: meCO2, meO2: meO2, meH2O: meH2O, meH: meH, mePr: mePr, meSint: meSint, meRayo: meRayo, iconosRedes: iconosRedes, iconoRed: iconoRed, orgCaja: orgCaja, orgLinea: orgLinea, orgFondo: orgFondo, silabas: silabas, marcada: marcada, frase: frase, signos: signos, letras: letras, piezas: piezas, gato: gato, florM: florM, perro: perro, zorro: zorro, pez: pez, manzana: manzana, arbolS: arbolS, manzC: manzC, cerro: cerro, nubeA: nubeA, casco: casco, globoA: globoA, ave: ave, florT: florT, globoReg: globoReg, gotas: gotas, gocho: gocho, corredor: corredor, plato: plato, busito: busito, birrete: birrete, tazon: tazon, pensar: pensar, rana: rana, termo: termo, arana: arana, cuadroP: cuadroP, cajaC: cajaC, abejaD: abejaD, mosca: mosca, rueda: rueda, llamaA: llamaA, fuego: fuego, bici: bici, billete: billete, foco2: foco2, girasol: girasol, rosaD: rosaD, clavel: clavel, hojaTx: hojaTx, lupaM: lupaM, nubeLl: nubeLl, paraguas: paraguas, sello: sello, perroL: perroL, loma: loma, caraT: caraT };
  window.MCLaminas = LAM;
})();
