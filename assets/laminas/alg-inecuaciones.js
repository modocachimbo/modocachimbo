/* Láminas de Álgebra · Inecuaciones (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, NOCHE, f1, st, M, t, cel, ficha } = K, { capa, late, fle } = EJ;
  const gui = (d, k) => D(d, 0, k || GR, 1.4, ' stroke-dasharray="4 3"');
  const lleno = (x, y, k, r) => C(x, y, r || 5.5, k, st(k, 2)), hueco = (x, y, k, r) => C(x, y, r || 5.5, NOCHE, st(k, 2.4) + ' data-papel="#FFFFFF"');
  const curva = (g, a, b, ox, oy, u, v, k, w) => { let d = ''; for (let i = 0; i <= 48; i++) { const x = a + (b - a) * i / 48; d += (i ? 'L' : 'M') + f1(ox + x * u) + ' ' + f1(oy - g(x) * v); } return D(d, 0, k, w || 2.8, ' stroke-linejoin="round" stroke-linecap="round"'); };
  // Recta con flecha en los dos lados
  const recta = (x1, x2, y) => fle((x1 + x2) / 2, y, x2, y, GR, 1.5) + fle((x1 + x2) / 2, y, x1, y, GR, 1.5);
  // Tramo pintado de a hasta b; pa y pb: 1 = punto lleno, 0 = vacío, 2 = sigue (flecha)
  const tramo = (a, b, y, pa, pb, k) => (pb === 2 ? fle(a, y, b, y, k, 3.6) : pa === 2 ? fle(b, y, a, y, k, 3.6) : D(`M${a} ${y}H${b}`, 0, k, 3.6)) + [[a, pa], [b, pb]].map(p => p[1] === 1 ? lleno(p[0], y, k) : p[1] === 0 ? hueco(p[0], y, k) : '').join('');
  const signo = (x, y, s, k) => C(x, y, 11, k) + M(x, y + 6, s, 19, '#10142A');

  LAM.ineintervalo = () => {
    const F = [['[2; 5]', 1, 1, CE], ['⟨2; 5⟩', 0, 0, AM], ['⟨2; 5]', 0, 1, VE], ['[2; +∞⟩', 1, 2, RS]], a = 168, b = 250;
    return cel(F.map((f, i) => { const y = 30 + i * 41; return M(16, y + 6, f[0], 20, f[3], 'start') + recta(106, 308, y) + late(tramo(a, f[2] === 2 ? 308 : b, y, f[1], f[2], f[3]), 2 + i * .25) + M(a, y + 21, '2', 14, GR) + (f[2] === 2 ? '' : M(b, y + 21, '5', 14, GR)); }).join(''),
      'Intervalos en la recta: punto lleno con corchete y punto vacío cuando el extremo no cuenta', 320, 184);
  };

  LAM.ineopera = () => {
    const x = n => 104 + n * 26, F = [['A', 1, 5, 1, 1, CE], ['B', 3, 7, 1, 1, AM], ['A ∪ B', 1, 7, 1, 1, VE], ['A ∩ B', 3, 5, 1, 1, RS], ['A − B', 1, 3, 1, 0, MO]];
    return cel([1, 3, 5, 7].map(n => gui(`M${x(n)} 14V176`) + M(x(n), 192, n, 15, GR)).join('') + F.map((f, i) => { const y = 24 + i * 35; return M(16, y + 6, f[0], 19, f[5], 'start') + D(`M92 ${y}H304`, 0, GR, 1.2) + late(tramo(x(f[1]), x(f[2]), y, f[3], f[4], f[5]), 2 + i * .25); }).join(''),
      'A va de uno a cinco y B de tres a siete: la unión va de uno a siete, la intersección de tres a cinco y la diferencia de uno a tres sin el tres', 316, 200);
  };

  LAM.inegira = () => {
    const X = 160, Y = 112, u = 25, P = [[2, AM], [5, CE]];
    return cel(recta(12, 308, Y) + D(`M${X} ${Y - 6}v12`, 0, GR, 1.6) + M(X, Y + 24, '0', 16, GR) + P.map((p, i) => { const r = p[0] * u, h = p[0] * 15; return D(`M${X + r} ${Y - 10}A${r} ${h} 0 0 0 ${X - r + 4} ${Y - 16}`, 0, p[1], 2, ' stroke-dasharray="5 3"') + D(`M${X - r} ${Y - 9}l-3 -10h9z`, p[1]) + lleno(X + r, Y, p[1]) + late(lleno(X - r, Y, p[1]), 2.3 + i * .3) + M(X + r, Y + 25, p[0], 18, p[1]) + M(X - r, Y + 25, '−' + p[0], 18, p[1]); }).join('') +
      t(X, 22, 'por −1', 12.5, NA) + M(X + 88, 170, '2 < 5', 20, VE) + M(X - 88, 170, '−2 > −5', 20, RS), 'Al multiplicar por menos uno, dos y cinco pasan a menos dos y menos cinco: el orden se invierte', 320, 184);
  };

  LAM.inerecta = () => {
    const X = 70, Y = 100, u = 36, v = 13, p = X + 3 * u, g = x => 2 * x - 6;
    return cel(fle(30, Y, 300, Y, GR, 1.5) + fle(X, 178, X, 14, GR, 1.5) + D(`M${p} ${Y}H288V${f1(Y - g(6) * v)}Z`, VE, 0, 0, ' fill-opacity=".14"') + curva(g, .2, 3, X, Y, u, v, RS) + curva(g, 3, 6, X, Y, u, v, VE, 3.2) + late(tramo(p, 300, Y, 0, 2, VE), 2.4) + M(p - 2, Y + 24, '3', 18, BL) + t(p - 22, Y - 16, 'negativa', 12.5, RS, 'end') + t(p + 50, Y + 20, 'positiva', 12.5, VE, 'start') + M(X + 16, 34, 'y = 2x − 6', 19, BL, 'start'),
      'La recta y igual a dos equis menos seis es positiva a la derecha de tres', 318, 186);
  };

  LAM.ineparab = () => {
    const X = 160, Y = 104, u = 34, v = 13, g = x => x * x - 4;
    return cel(fle(16, Y, 306, Y, GR, 1.5) + curva(g, -3.2, -2, X, Y, u, v, VE) + curva(g, -2, 2, X, Y, u, v, RS) + curva(g, 2, 3.2, X, Y, u, v, VE) + D(`M20 ${Y}H${X - 2 * u}M${X + 2 * u} ${Y}H290`, 0, VE, 3.6) + D(`M${X - 2 * u} ${Y}H${X + 2 * u}`, 0, RS, 3.6) + [-1, 1].map(s => lleno(X + s * 2 * u, Y, BL, 5)).join('') +
      late(signo(X - 2 * u - 40, Y - 24, '+', VE), 2.2) + late(signo(X, Y + 26, '−', RS), 2.5) + late(signo(X + 2 * u + 40, Y - 24, '+', VE), 2.8) + M(X - 2 * u - 8, Y + 22, 'r', 19, BL) + M(X + 2 * u + 8, Y + 22, 's', 19, BL) + t(X, 34, 'fuera: positiva', 12.5, VE) + t(X, 52, 'entre r y s: negativa', 12.5, RS),
      'Parábola que se abre hacia arriba: negativa entre las raíces erre y ese, positiva fuera de ellas', 320, 184);
  };

  LAM.inesiempre = () => {
    const Y = 96, u = 17, p = (X, s, c, k, m) => fle(X - 46, Y, X + 48, Y, GR, 1.4) + curva(x => s * (x * x + c), -(m || 1.7), m || 1.7, X, Y, u, 17, k, 2.6);
    return cel(p(58, 1, .9, VE) + p(166, 1, 0, AM) + late(lleno(166, Y, AM, 5), 2.4) + p(274, -1, .9, RS, 1.45) + late(signo(58, 40, '+', VE), 2.2) + M(166, 34, '≥ 0', 19, AM) + late(signo(274, 38, '−', RS), 2.6) +
      t(58, 128, 'siempre', 12.5, VE) + t(58, 143, 'positiva', 12.5, VE) + t(166, 128, 'cero en', 12.5, AM) + t(166, 143, 'un punto', 12.5, AM) + t(274, 172, 'siempre negativa', 12.5, RS) + M(58, 172, 'Δ < 0', 17, GR) + M(166, 172, 'Δ = 0', 17, GR) + M(274, 74, 'Δ < 0', 17, GR),
      'Si el discriminante es negativo la parábola no toca el eje y mantiene su signo; si es cero, toca en un punto', 332, 184);
  };

  LAM.inesignos = () => {
    const Y = 100, P = [92, 168, 244], k = [RS, VE, RS, VE], s = ['−', '+', '−', '+'], z = [48, 130, 206, 282], b = [18, 92, 168, 244, 308];
    return cel(recta(10, 318, Y) + z.map((x, i) => D(`M${b[i]} ${Y}H${b[i + 1]}`, 0, k[i], 3.4)).join('') + D(`M22 ${Y + 40}Q80 ${Y + 36} 92 ${Y}C104 ${Y - 44} 156 ${Y - 44} 168 ${Y}C180 ${Y + 44} 232 ${Y + 44} 244 ${Y}Q256 ${Y - 36} 306 ${Y - 44}`, 0, CE, 2, ' stroke-dasharray="5 3"') + P.map(x => lleno(x, Y, BL, 5)).join('') +
      z.map((x, i) => late(signo(x + (i === 3 ? 6 : 0), i % 2 ? Y - 16 : Y + 16, s[i], k[i]), 3 - i * .25)).join('') + M(108, Y + 24, '−2', 17, BL) + M(158, Y + 24, '1', 17, BL) + M(256, Y + 24, '4', 17, BL) + fle(296, 34, 200, 34, AM, 1.8) + t(190, 38, 'empieza por la derecha', 12.5, AM, 'end') + M(164, 174, '(x + 2)(x − 1)(x − 4)', 19, CE),
      'Puntos críticos menos dos, uno y cuatro; desde la derecha los signos son más, menos, más, menos', 328, 188);
  };

  LAM.ejinecuad = () => {
    const Y = 96, a = 100, b = 204;
    return cel(capa(1, M(152, 34, '(x − 4)(x + 3) ≤ 0', 20, BL) + recta(12, 292, Y)) + capa(2, lleno(a, Y, BL) + lleno(b, Y, BL) + M(a, Y + 26, '−3', 19, BL) + M(b, Y + 26, '4', 19, BL)) + capa(3, signo(248, Y - 22, '+', VE) + signo(152, Y - 22, '−', RS) + signo(56, Y - 22, '+', VE) + D(`M${a} ${Y}H${b}`, 0, RS, 3.8) + lleno(a, Y, RS) + lleno(b, Y, RS)) + capa(4, M(152, 164, '[−3; 4]', 22, VE)),
      'Puntos menos tres y cuatro; la zona negativa queda entre ellos', 304, 184);
  };

  LAM.ejinepuntos = () => {
    const Y = 100, P = [82, 152, 222], n = ['−2', '1', '4'], z = [47, 117, 187, 257];
    return cel(capa(1, M(152, 34, '(x + 2)(x − 1)(x − 4) > 0', 19, BL) + recta(10, 294, Y) + P.map((x, i) => hueco(x, Y, BL) + M(x, Y + 27, n[i], 19, BL)).join('')) + capa(2, z.map((x, i) => signo(x, Y - 24, i % 2 ? '+' : '−', i % 2 ? VE : RS)).join('')) + capa(3, tramo(82, 152, Y, 0, 0, VE) + tramo(222, 294, Y, 0, 2, VE)) + capa(4, M(152, 168, '⟨−2; 1⟩ ∪ ⟨4; +∞⟩', 21, VE)),
      'Puntos menos dos, uno y cuatro; las zonas positivas van de menos dos a uno y de cuatro en adelante', 304, 188);
  };

  LAM.inehueco = () => {
    const Y = 122, a = 176, b = 254;
    return cel(M(66, 52, 'x − 1', 22, VE) + D('M34 62H98', 0, BL, 1.8) + M(66, 88, 'x − 4', 22, RS) + M(108, 69, '≤ 0', 20, BL, 'start') + D(`M92 38C130 14 176 30 ${a} ${Y - 14}`, 0, VE, 1.7, ' stroke-dasharray="4 3"') + D(`M96 88C150 112 214 34 ${b} ${Y - 14}`, 0, RS, 1.7, ' stroke-dasharray="4 3"') + D(`M${a} ${Y - 10}l-5 -9h10z`, VE) + D(`M${b} ${Y - 10}l-8 -7 9 -4z`, RS) + recta(120, 312, Y) + late(D(`M${a} ${Y}H${b}`, 0, AM, 3.8) + lleno(a, Y, VE) + hueco(b, Y, RS), 2.3) + M(a, Y + 27, '1', 19, VE) + M(b, Y + 27, '4', 19, RS) +
      t(a, Y + 46, 'sí cuenta', 12, VE) + t(b, Y + 46, 'nunca cuenta', 12, RS) + M(62, Y + 27, '[1; 4⟩', 21, AM), 'En equis menos uno entre equis menos cuatro, el uno va con punto lleno y el cuatro con punto vacío', 326, 184);
  };

  LAM.ineabs = () => {
    const X = 200, u = 21, l = (y, s, k) => M(16, y + 7, s, 21, k, 'start') + recta(94, 308, y) + D(`M${X} ${y - 5}v10`, 0, GR, 1.5) + M(X, y + 25, '0', 15, GR) + M(X - 3 * u, y + 25, '−3', 17, k) + M(X + 3 * u, y + 25, '3', 17, k);
    return cel(l(52, '|x| < 3', VE) + late(tramo(X - 3 * u, X + 3 * u, 52, 0, 0, VE), 2.2) + t(X, 30, 'en medio: cerca del cero', 12.5, VE) + l(132, '|x| > 3', AM) + late(tramo(94, X - 3 * u, 132, 2, 0, AM) + tramo(X + 3 * u, 308, 132, 0, 2, AM), 2.6) + t(X, 110, 'a los lados: lejos del cero', 12.5, AM),
      'Valor absoluto menor que tres: entre menos tres y tres; mayor que tres: a los dos lados', 320, 176);
  };

  LAM.ineraiz = () => {
    const X = 166, Y = 112, u = 21, n = (a, b) => D([...Array(b - a + 1)].map((_, i) => { const y = (i + a) / 10; return (i ? 'L' : 'M') + f1(X + (y * y - 6) * u) + ' ' + f1(Y - y * u); }).join(''), 0, b > 30 ? CE : VE, b > 30 ? 2.4 : 3.4);
    return cel(fle(18, Y, 304, Y, GR, 1.5) + fle(X, 176, X, 12, GR, 1.5) + D(`M${X - 3 * u} ${Y + 3 * u}L${X + 4.3 * u} ${Y - 4.3 * u}`, 0, AM, 2.4) + n(30, 34) + n(0, 30) + gui(`M${X + 3 * u} ${Y - 3 * u}V${Y}`) + late(tramo(X - 6 * u, X + 3 * u, Y, 1, 0, VE), 2.4) + hueco(X + 3 * u, Y - 3 * u, BL, 4.5) + M(X - 6 * u, Y + 24, '−6', 17, VE) + M(X + 3 * u + 2, Y + 24, '3', 17, VE) +
      M(34, 48, 'y = √', 18, VE, 'start') + D('M76 32H114', 0, VE, 1.5) + M(78, 48, 'x + 6', 17, VE, 'start') + M(X + 98, 26, 'y = x', 18, AM, 'start') + t(246, Y + 52, 'la curva va arriba', 12.5, VE), 'La curva raíz de equis más seis va por encima de la recta y igual a equis desde menos seis hasta tres', 322, 184);
  };

  LAM.inefrases = () => {
    const F = [['al menos 5', 'x ≥ 5', 1, 1, VE], ['como máximo 5', 'x ≤ 5', 1, 0, CE], ['más de 5', 'x > 5', 0, 1, AM], ['menos de 5', 'x < 5', 0, 0, RS]], X = 244;
    return cel(F.map((f, i) => { const y = 34 + i * 38; return t(14, y + 4, f[0], 12.5, f[4], 'start') + M(142, y + 6, f[1], 19, BL) + recta(182, 312, y) + late(f[3] ? tramo(X, 312, y, f[2], 2, f[4]) : tramo(182, X, y, 2, f[2], f[4]), 2 + i * .25); }).join('') + M(X, 176, '5', 16, GR) + gui(`M${X} 160V20`),
      'Al menos cinco y como máximo cinco incluyen al cinco; más de cinco y menos de cinco no lo incluyen', 324, 186);
  };
});
