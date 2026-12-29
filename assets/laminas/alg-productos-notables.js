/* Láminas de Álgebra · Productos Notables (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, ficha } = K, { late, pas, fle } = EJ, NO = '#0E1330';
  // Pedazo de un área con su letra al centro
  const ped = (x, y, w, h, k, e, s = 20) => R(x, y, w, h, 0, k, st(NO, 1.6)) + (e ? M(x + w / 2, y + h / 2 + s * .33, e, s, OS) : '');

  // (a + b)² como área: a², b² y dos rectángulos ab
  LAM.pncuadrado = () => {
    const X = 46, Y = 38, a = 88, b = 48;
    return cel(ped(X, Y, a, a, CE, 'a^{2}', 24) + late(ped(X + a, Y, b, a, AM, 'ab') + ped(X, Y + a, a, b, AM, 'ab'), 2.4) + ped(X + a, Y + a, b, b, VE, 'b^{2}') +
      M(X + a / 2, 28, 'a', 20, BL) + M(X + a + b / 2, 28, 'b', 20, BL) + M(30, Y + 51, 'a', 20, BL) + M(30, Y + a + 30, 'b', 20, BL) +
      M(204, 72, '(a + b)^{2}', 21, BL, 'start') + M(204, 104, '= a^{2} + 2ab + b^{2}', 19, VE, 'start') + ped(206, 128, 14, 24, AM) + ped(224, 128, 14, 24, AM) + t(246, 144, 'los dos ab', 12.5, AM, 'start'),
      'Cuadrado de lado a más b partido en a al cuadrado, dos rectángulos a por b y b al cuadrado', 344, 190);
  };

  // a² − b²: se corta y se acomoda en un rectángulo
  LAM.pndifcuad = () => {
    const X = 34, Y = 40, a = 104, b = 42, c = a - b, Z = 200;
    return cel(ped(X, Y, a, c, CE, '1') + ped(X, Y + c, c, b, AM, '2') + R(X + c, Y + c, b, b, 0, 'none', st(RS, 1.6) + ' stroke-dasharray="4 4"') + M(X + c + b / 2, Y + c + 27, 'b^{2}', 18, RS) +
      M(X + a / 2, 30, 'a', 19, BL) + M(20, Y + 57, 'a', 19, BL) + M(X + a / 2, 172, 'a^{2} − b^{2}', 19, BL) + fle(150, 72, 186, 72, NA, 2.2) +
      ped(Z, Y, a, c, CE, '1') + late(ped(Z + a, Y, b, c, AM, '2'), 2.4) + M(Z + a / 2, 30, 'a', 19, BL) + M(Z + a + b / 2, 30, 'b', 19, BL) +
      D(`M${Z + a + b + 7} ${Y}V${Y + c}`, 0, GR, 1.6) + M(Z + a + b + 14, Y + 37, 'a − b', 17, BL, 'start') + M(Z + (a + b) / 2, 140, '(a + b)(a − b)', 19, VE) + t(Z + (a + b) / 2, 168, 'la misma área, otra forma', 12, GR),
      'Al cuadrado a se le quita una esquina b; lo que queda se corta y se acomoda en un rectángulo de lados a más b y a menos b', 412, 186);
  };

  // Caja en perspectiva: esquina (x, y, z) y medidas (p, q, r)
  const caja = (ox, oy, k, x, y, z, p, q, r, c) => {
    const P = (u, v, w) => `${f1(ox + (u - v) * .866 * k)} ${f1(oy + (u + v) * .5 * k - w * k)}`, X = x + p, Y = y + q, Z = z + r;
    const cara = (l, s) => D(`M${l.join('L')}Z`, c, NO, 1.3) + (s ? D(`M${l.join('L')}Z`, `rgba(14,19,48,${s})`) : '');
    return cara([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)], 0) + cara([P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z)], .3) + cara([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)], .15);
  };
  // (a + b)³ con 8 bloques
  LAM.pncubo = () => {
    const a = 3, b = 1.6, co = [CE, AM, RS, VE], g = .22;
    let s = '';
    [[0, b, 1], [b + g, a, 0]].forEach(x => [[0, b, 1], [b + g, a, 0]].forEach(y => [[0, a, 0], [a + g, b, 1]].forEach(z => { s += caja(100, 102, 17.5, x[0], y[0], z[0], x[1], y[1], z[1], co[x[2] + y[2] + z[2]]); })));
    const F = [['1', 'a^{3}', CE, 3, 3, 3], ['3', 'a^{2}b', AM, 3, 3, 1.6], ['3', 'ab^{2}', RS, 3, 1.6, 1.6], ['1', 'b^{3}', VE, 1.6, 1.6, 1.6]];
    return cel(s + F.map((f, i) => { const y = 30 + i * 46; return M(214, y + 7, f[0], 21, BL) + t(230, y + 6, '×', 13, GR) + caja(262, y - (f[3] + f[4]) * 2 + f[5] * 4, 8, 0, 0, 0, f[3], f[4], f[5], f[2]) + M(296, y + 7, f[1], 21, f[2], 'start'); }).join(''),
      'Cubo de arista a más b armado con un bloque a al cubo, tres bloques a al cuadrado b, tres bloques a b al cuadrado y un bloque b al cubo', 344, 202);
  };

  // Signos de la suma y la diferencia de cubos
  LAM.pncubos = () => {
    const fila = (y, s, o) => [['a^{3}', 24], [s, 52, CE], ['b^{3}', 78], ['=', 106, GR], ['(a', 136], [s, 160, CE], ['b)', 182], ['(a^{2}', 218], [o, 248, RS], ['ab', 274], ['+', 302, VE], ['b^{2})', 332]].map(p => M(p[1], y, p[0], 22, p[2] || BL)).join('');
    const col = (x, k) => D(`M${x} 26V120`, 0, k, 20, ' stroke-opacity=".16" stroke-linecap="round"');
    return cel(col(52, CE) + col(160, CE) + col(248, RS) + col(302, VE) + fila(50, '+', '−') + fila(108, '−', '+') +
      t(52, 150, 'signo', 12.5, CE) + t(160, 150, 'el mismo', 12.5, CE) + late(t(238, 150, 'el contrario', 12.5, RS), 2.2) + t(314, 150, 'siempre más', 12.5, VE),
      'En la suma y la diferencia de cubos, el binomio lleva el mismo signo, el término a b lleva el contrario y el último siempre es más', 358, 164);
  };

  // (x + 1/x)²: cada rectángulo vale 1
  LAM.pninverso = () => {
    const X = 52, Y = 38, a = 86, b = 48;
    return cel(ped(X, Y, a, a, CE, 'x^{2}', 24) + late(ped(X + a, Y, b, a, AM, '1', 24) + ped(X, Y + a, a, b, AM, '1', 24), 2.4) + ped(X + a, Y + a, b, b, VE, '1/x^{2}', 15) +
      M(X + a / 2, 28, 'x', 20, BL) + M(X + a + b / 2, 28, '1/x', 18, BL) + M(34, Y + 50, 'x', 20, BL) + M(30, Y + a + 30, '1/x', 18, BL) +
      t(208, 66, 'cada rectángulo mide', 12.5, AM, 'start') + M(208, 94, 'x · 1/x = 1', 20, BL, 'start') + t(208, 128, 'los dos juntos', 12.5, AM, 'start') + M(208, 156, '1 + 1 = 2', 20, VE, 'start'),
      'Cuadrado de lado equis más uno sobre equis: los dos rectángulos miden uno cada uno y juntos valen dos', 344, 188);
  };

  // (a + b + c)²: 3 cuadrados y 6 rectángulos
  LAM.pntrinomio = () => {
    const L = [['a', 66], ['b', 46], ['c', 34]], X = 44, Y = 36, K2 = { ab: AM, bc: RS, ac: VE };
    let s = '', y = Y;
    L.forEach((f, i) => { let x = X; L.forEach((g, j) => { const n = [f[0], g[0]].sort().join(''); s += ped(x, y, g[1], f[1], i === j ? CE : K2[n], i === j ? f[0] + '^{2}' : n === 'ac' ? 'ca' : n, 17); if (!i) s += M(x + g[1] / 2, 27, g[0], 19, BL); x += g[1]; }); s += M(30, y + f[1] / 2 + 6, f[0], 19, BL); y += f[1]; });
    const par = (y, k, e) => ped(212, y, 18, 18, k) + (k === CE ? '' : ped(234, y, 18, 18, k)) + M(262, y + 15, e, 19, k, 'start');
    return cel(s + par(44, CE, 'a^{2} + b^{2} + c^{2}').replace('x="262"', 'x="240"') + par(78, AM, '+ 2ab') + par(108, RS, '+ 2bc') + par(138, VE, '+ 2ca'),
      'Cuadrado de lado a más b más c con tres cuadrados en la diagonal y seis rectángulos iguales de dos en dos', 344, 196);
  };

  // Lo que ves y lo que usas
  LAM.pnargand = () => cel([['(x^{2} + x + 1)(x^{2} − x + 1)', 'Argand', CE], ['a^{3} + b^{3} + c^{3} − 3abc', 'Gauss', AM], ['(a^{2} + b^{2})(x^{2} + y^{2})', 'Lagrange', VE]].map((f, i) => {
    const y = 36 + i * 46;
    return ficha(12, y, 208, 36, f[2]) + M(116, y + 25, f[0], 17, BL) + fle(226, y + 18, 246, y + 18, f[2], 2) + pas(294, y + 18, f[1], f[2], 13);
  }).join('') + t(116, 24, 'si ves esto', 12.5, GR) + t(294, 24, 'usa', 12.5, GR),
    'Dos trinomios que solo cambian el signo del medio llevan a Argand; tres cubos menos tres a b c, a Gauss; dos sumas de cuadrados multiplicadas, a Lagrange', 344, 180);

  // (x − 3)² nunca baja de cero
  LAM.pncero = () => {
    const x = u => f1(50 + u * 34), y = v => f1(146 - v * 21), c = `M${x(.75)} ${y(5.06)}Q${x(3)} ${y(-5.06)} ${x(5.25)} ${y(5.06)}`;
    return cel(D('M34 146H246', 0, GR, 1.8) + [1, 2, 3, 4, 5].map(u => D(`M${x(u)} 143v6`, 0, GR, 1.4) + M(+x(u), 166, '' + u, 15, u === 3 ? VE : GR)).join('') + D(c, 0, CE, 2.6) +
      late(C(x(3), y(0), 6, VE), 2.2) + `<circle class="mv" r="5" fill="${AM}"><animateMotion path="${c}" dur="5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keyPoints="0;1;0" keySplines=".45 0 .55 1;.45 0 .55 1"/></circle>` +
      M(+x(3), 30, '(x − 3)^{2}', 19, CE) + t(256, 72, 'siempre arriba', 12.5, BL, 'start') + t(256, 88, 'o en cero', 12.5, BL, 'start') + t(256, 130, 'solo vale 0', 12.5, VE, 'start') + t(256, 152, 'si', 12.5, VE, 'start') + M(272, 153, 'x = 3', 18, VE, 'start'),
      'La curva de equis menos tres al cuadrado nunca baja de cero y solo toca el cero cuando equis vale tres', 350, 180);
  };
});
