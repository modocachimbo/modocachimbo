/* Láminas de Álgebra · Ecuaciones (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, ficha, ruf } = K, { capa, late, fle } = EJ;
  const pun = (x, y, k, r) => C(x, y, r || 5, k, st('#0E1330', 1.2));
  const gui = (d, k) => D(d, 0, k || GR, 1.4, ' stroke-dasharray="4 3"');
  const ejeX = (x1, x2, y) => fle(x1, y, x2, y, GR, 1.5) + M(x2 - 2, y + 18, 'x', 16, GR);
  const ejeY = (x, y1, y2) => fle(x, y1, x, y2, GR, 1.5) + M(x + 11, y2 + 10, 'y', 16, GR);
  // Curva y = g(x) entre a y b; (ox, oy) = origen; u, v = lo que mide 1 en cada eje
  const curva = (g, a, b, ox, oy, u, v, k, w) => { let d = ''; for (let i = 0; i <= 48; i++) { const x = a + (b - a) * i / 48; d += (i ? 'L' : 'M') + f1(ox + x * u) + ' ' + f1(oy - g(x) * v); } return D(d, 0, k, w || 2.8, ' stroke-linejoin="round" stroke-linecap="round"'); };
  const caja = (x, y, w, h, k, s, z) => R(x, y, w, h, 3, k, st('#0E1330', 1.2)) + (s ? M(x + w / 2, y + h / 2 + z * .34, s, z, OS) : '');

  LAM.ecubalanza = () => {
    const y = 104, u = 17, un = (x, n, k) => { let s = ''; for (let i = 0; i < n; i++) s += caja(x + (i % 4) * u, y - u - (i / 4 | 0) * u, u, u, k, '1', 12); return s; };
    return cel(D('M160 112L138 164H182Z', GR) + R(120, 162, 80, 6, 3, GR) + R(22, 106, 276, 6, 3, BL) + C(160, 109, 6, AM, st('#0E1330', 1.2)) +
      caja(38, y - 40, 40, 40, CE, 'x', 22) + un(84, 3, RS) + un(196, 4, CE) + late([0, 1, 2].map(i => caja(196 + i * u, y - 2 * u, u, u, RS, '1', 12)).join(''), 2.6) + M(84, 40, 'x + 3', 21, BL) + M(230, 40, '7', 21, BL) + M(160, 40, '=', 21, AM) +
      t(22, 142, 'quita 3 aquí', 12.5, RS, 'start') + t(298, 142, 'y 3 aquí', 12.5, RS, 'end') + M(160, 188, 'x = 4', 20, VE), 'Balanza en equilibrio: equis más tres pesa igual que siete; al quitar tres en los dos lados queda equis igual a cuatro', 320, 198);
  };

  LAM.ecurecta = () => {
    const X = 84, Y = 84, u = 36, v = 13;
    return cel(ejeX(40, 296, Y) + ejeY(X, 178, 12) + [1, 2, 4, 5].map(i => D(`M${X + i * u} ${Y - 3}v6`, 0, GR, 1.3) + t(X + i * u, Y + 17, i, 11.5, GR)).join('') + curva(x => 2 * x - 6, 0, 5.2, X, Y, u, v, CE) + pun(X, Y + 6 * v, AM) + M(X - 10, Y + 6 * v + 6, '−6', 17, AM, 'end') +
      late(pun(X + 3 * u, Y, VE, 6), 2.4) + M(X + 3 * u + 12, Y + 36, 'x = 3', 20, VE, 'start') + M(X + 3 * u - 4, 34, 'y = 2x − 6', 19, CE, 'end'), 'La recta y igual a dos equis menos seis corta al eje equis en tres', 316, 186);
  };

  LAM.ecucompleta = () => {
    const X = 38, Y = 34, a = 92, b = 42;
    return cel(caja(X, Y, a, a, CE, 'x^{2}', 24) + caja(X + a, Y, b, a, AM, '3x', 19) + caja(X, Y + a, a, b, AM, '3x', 19) + late(R(X + a, Y + a, b, b, 3, VE, st(BL, 1.6) + ' stroke-dasharray="4 3"') + M(X + a + b / 2, Y + a + 28, '9', 20, OS), 2.6) +
      M(X + a / 2, 26, 'x', 18, CE) + M(X + a + b / 2, 26, '3', 18, AM) + M(X - 12, Y + a / 2 + 6, 'x', 18, CE) + M(X - 12, Y + a + b / 2 + 6, '3', 18, AM) +
      M(190, 64, 'x^{2} + 6x = 16', 18, BL, 'start') + t(190, 90, 'sumo 9 a los dos lados', 12, VE, 'start') + M(190, 122, '(x + 3)^{2} = 25', 19, VE, 'start') + M(190, 156, 'x + 3 = ±5', 19, AM, 'start'), 'Equis cuadrado y dos rectángulos de tres equis; con la esquina de nueve se completa el cuadrado de lado equis más tres', 330, 186);
  };

  LAM.ecudiscri = () => {
    const Y = 104, u = 17, p = (X, c, k) => fle(X - 46, Y, X + 48, Y, GR, 1.4) + curva(x => x * x - c, -Math.sqrt(3.6 + c), Math.sqrt(3.6 + c), X, Y, u, 17, k, 2.6);
    return cel(p(58, 1.6, CE) + [-1, 1].map(s => late(pun(58 + s * Math.sqrt(1.6) * u, Y, VE), 2.4)).join('') + p(166, 0, AM) + late(pun(166, Y, VE), 2.4) + p(274, -1, RS) +
      M(58, 30, 'Δ > 0', 20, CE) + M(166, 30, 'Δ = 0', 20, AM) + M(274, 30, 'Δ < 0', 20, RS) + t(58, 154, 'dos cortes', 12.5, CE) + t(166, 154, 'un solo toque', 12.5, AM) + t(274, 154, 'no lo toca', 12.5, RS), 'Discriminante positivo: la parábola corta en dos puntos; cero: toca en uno; negativo: no toca el eje', 332, 172);
  };

  LAM.ecueje = () => {
    const X = 46, Y = 92, u = 38, v = 15;
    return cel(ejeX(26, 300, Y) + gui(`M${X + 3 * u} 14V176`, AM) + curva(x => (x - 1) * (x - 5), .35, 5.65, X, Y, u, v, CE) + D(`M${X + u} ${Y}H${X + 5 * u}`, 0, VE, 3) + [1, 5].map(i => late(pun(X + i * u, Y, VE, 6), 2.4)).join('') + pun(X + 3 * u, Y + 4 * v, AM) +
      M(X + u - 12, Y + 20, '1', 18, VE) + M(X + 5 * u + 12, Y + 20, '5', 18, VE) + M(X + 3 * u + 10, Y + 20, '3', 18, AM) + t(X + 2 * u, Y - 9, '2', 13, BL) + t(X + 4 * u, Y - 9, '2', 13, BL) + M(X + 3 * u + 10, 26, 'x = S ÷ 2 = 3', 17, AM, 'start'), 'Las raíces uno y cinco están a dos unidades del eje de la parábola, que pasa por tres', 318, 184);
  };

  LAM.ecumulti = () => {
    const X = 106, Y = 112, u = 46, v = 17;
    return cel(ejeX(30, 306, Y) + ejeY(X, 178, 14) + curva(x => (x + 1) * (x - 2) * (x - 2), -1.36, 3.12, X, Y, u, v, CE) + late(pun(X - u, Y, AM, 6), 2.4) + late(pun(X + 2 * u, Y, VE, 6), 2.8) +
      M(X - u - 12, Y - 8, '−1', 18, AM, 'end') + M(X + 2 * u, Y + 22, '2', 18, VE) + t(X - u + 8, Y + 22, 'cruza', 12, AM, 'start') + t(X + 2 * u, Y + 40, 'toca y rebota', 12, VE) + M(X + 24, 28, '(x + 1)(x − 2)^{2}', 17, CE, 'start'),
      'La gráfica de equis más uno por equis menos dos al cuadrado cruza el eje en menos uno y rebota en dos', 324, 184);
  };

  LAM.ecuvieta = () => {
    const X = [44, 122, 200, 278], k = [BL, CE, AM, VE], c = ['ax^{3}', 'bx^{2}', 'cx', 'd'], s = ['−', '+', '−'], q = ['b', 'c', 'd'], n = ['suma', 'de dos en dos', 'producto'];
    return cel(c.map((v, i) => ficha(X[i] - 29, 18, 58, 38, k[i]) + M(X[i], 44, v, 21, k[i]) + (i < 3 ? M(X[i] + 39, 43, '+', 17, GR) : '')).join('') +
      [1, 2, 3].map(i => fle(X[i], 62, X[i], 84, k[i], 1.8) + late(C(X[i] - 21, 110, 10, k[i]) + M(X[i] - 21, 116, s[i - 1], 18, OS), 2 + i * .3) + M(X[i] + 8, 104, q[i - 1], 19, k[i]) + D(`M${X[i] - 4} 111h24`, 0, k[i], 1.6) + M(X[i] + 8, 128, 'a', 19, k[i]) + t(X[i], 154, n[i - 1], 12, k[i])).join('') + t(44, 104, 'divides', 12, GR) + t(44, 119, 'entre a', 12, GR),
      'Suma: menos b entre a. Productos de dos en dos: más c entre a. Producto: menos d entre a', 326, 172);
  };

  LAM.ecubicua = () => {
    const X = 160, Y = 108, u = 42, P = [-3, -1, 1, 3], k = [CE, AM, AM, CE], a = r => D(`M${X - r * u} ${Y - 10}A${r * u} ${r * 24} 0 0 1 ${X + r * u} ${Y - 10}`, 0, r > 1 ? CE : AM, 1.8, ' stroke-dasharray="5 3"');
    return cel(gui(`M${X} 14V${Y + 8}`) + fle(10, Y, 310, Y, GR, 1.5) + a(3) + a(1) + P.map((p, i) => late(pun(X + p * u, Y, k[i], 6), 2.2 + i * .2) + M(X + p * u, Y + 26, ['−3m', '−m', 'm', '3m'][i], 19, k[i])).join('') + M(X, Y + 26, '0', 16, GR) +
      [-3, -1, 1].map(p => D(`M${X + p * u + 3} ${Y + 40}v5h${2 * u - 6}v-5`, 0, VE, 1.6) + M(X + (p + 1) * u, Y + 62, '2m', 17, VE)).join(''), 'Las raíces menos tres eme, menos eme, eme y tres eme son simétricas y se separan por igual', 320, 182);
  };

  LAM.ecuradical = () => {
    const X = 162, Y = 106, u = 21, q = (a, b) => [X + a * u, Y - b * u], c = q(3, 3), n = q(-2, 2), m = q(-2, -2);
    return cel(ejeX(18, 304, Y) + ejeY(X, 176, 12) + D([...Array(36)].map((_, i) => (i ? 'L' : 'M') + f1(X + (i * i / 100 - 6) * u) + ' ' + f1(Y - i / 10 * u)).join(''), 0, CE, 2.8) + curva(x => x, -3, 4.2, X, Y, u, u, AM) + gui(`M${c[0]} ${c[1]}V${Y}`, VE) + gui(`M${n[0]} ${n[1]}V${m[1]}`, RS) + pun(n[0], n[1], RS) + pun(m[0], m[1], RS) + late(pun(c[0], c[1], VE, 6), 2.4) +
      M(c[0], Y + 20, '3', 18, VE) + M(n[0] - 6, Y + 20, '−2', 18, RS, 'end') + M(36, 44, 'y = √', 18, CE, 'start') + D('M78 28H116', 0, CE, 1.5) + M(80, 44, 'x + 6', 17, CE, 'start') + M(X + 98, 30, 'y = x', 18, AM, 'start') + t(m[0] - 10, m[1] + 6, 'no se cruzan', 12, RS, 'end') + t(c[0] + 12, c[1] + 24, 'sí se cruzan', 12, VE, 'start'),
      'La curva raíz de equis más seis y la recta y igual a equis se cruzan solo en tres; en menos dos no se cruzan', 322, 184);
  };

  LAM.ecurectas = () => {
    const c = X => D(`M${X - 44} 118H${X + 44}M${X - 34} 128V44`, 0, GR, 1.3), r = (X, a, b, d, e, k) => D(`M${X + a} ${b}L${X + d} ${e}`, 0, k, 2.6, ' stroke-linecap="round"');
    return cel([58, 166, 274].map(c).join('') + r(58, -30, 108, 38, 50, CE) + r(58, -30, 52, 38, 110, AM) + late(pun(58 + 3.4, 79.5, VE, 6), 2.4) + r(166, -30, 92, 26, 48, CE) + r(166, -14, 112, 40, 69, AM) + r(274, -30, 108, 38, 52, CE) + D('M244 108L312 52', 0, AM, 2.6, ' stroke-dasharray="8 8"') +
      t(58, 28, 'se cortan', 12.5, BL) + t(166, 28, 'paralelas', 12.5, BL) + t(274, 28, 'la misma', 12.5, BL) + t(58, 152, 'una solución', 12.5, VE) + t(166, 152, 'ninguna', 12.5, RS) + t(274, 152, 'infinitas', 12.5, AM), 'Rectas que se cortan: una solución; paralelas: ninguna; la misma recta: infinitas', 332, 170);
  };

  LAM.ecutraduce = () => {
    const P = [[10, 138, CE, 'El triple de un número', '3x'], [156, 98, AM, 'disminuido en 4', '− 4'], [262, 54, VE, 'es 11', '= 11']];
    return cel(P.map((p, i) => { const x = p[0] + p[1] / 2; return ficha(p[0], 26, p[1], 34, p[2]) + t(x, 47, p[3], 12, p[2]) + fle(x, 66, x, 96, p[2], 1.8) + late(M(x, 126, p[4], 25, p[2]), 2 + i * .3); }).join('') + D('M20 140H306', 0, GR, 1.3) + t(163, 160, 'cada trozo de la frase, un trozo de la ecuación', 12, GR), 'El triple de un número es tres equis; disminuido en cuatro, menos cuatro; es once, igual a once', 326, 176);
  };

  LAM.ejecuruf = () => {
    const F = ruf([1, -4, 1, 6], -1, 70, 44, 48, capa);
    return cel(F.svg + capa(2, t(F.x(3), 138, 'da cero', 12.5, RS)) + capa(3, t(F.x(1), 138, '(x − 2)(x − 3)', 12.5, VE)) + capa(4, M(152, 168, '(x + 1)(x − 2)(x − 3) = 0', 19, VE)), 'Ruffini con menos uno: uno, menos cinco, seis y residuo cero', 304, 184);
  };

  LAM.ejecubarra = () => {
    const X = 18, Y = 64, h = 42, a = 82, b = 62, lla = (x, w, y, k, s, z) => D(`M${x + 2} ${y}v6h${w - 4}v-6`, 0, k, 1.6) + M(x + w / 2, y + 25, s, z || 18, k);
    return cel(capa(1, D(`M${X + 2} ${Y - 8}v-6h${a + 3 * b - 4}v6`, 0, BL, 1.6) + M(X + (a + 3 * b) / 2, Y - 22, 'x', 21, BL) + R(X, Y, a, h, 4, RS, st('#0E1330', 1.2)) + M(X + a / 2, Y + 28, '20', 20, OS) + R(X + a, Y, 3 * b, h, 4, CE, st('#0E1330', 1.2)) + lla(X + a, 3 * b, Y + h + 8, CE, 'x − 20')) +
      capa(2, [0, 1].map(i => R(X + a + i * b, Y, b, h, 4, AM, st('#0E1330', 1.2)) + t(X + a + (i + .5) * b, Y + 26, 'gasta', 12.5, OS)).join('') + R(X + a + 2 * b, Y, b, h, 4, VE, st('#0E1330', 1.2)) + t(X + a + 2.5 * b, Y + 26, 'queda', 12.5, OS)) +
      capa(3, [0, 1, 2].map(i => R(X + a + i * b, Y, b, h, 4, i < 2 ? AM : VE, st('#0E1330', 1.2)) + M(X + a + (i + .5) * b, Y + 28, '15', 20, OS)).join('')) + capa(4, M(152, 168, 'x = 20 + 3(15) = 65', 20, VE)), 'Barra de lo que tenía Rosa: veinte que gastó y tres partes iguales de quince', 304, 184);
  };
});
