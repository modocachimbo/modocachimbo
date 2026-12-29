/* Láminas de Álgebra · Factorización, MCD, MCM y fracciones (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, NA, GR, BL, OS, st, M, t, cel, ficha, ruf } = K, { capa, late, pas, fle } = EJ, NO = '#0E1330', nada = (n, s) => s;
  const ped = (x, y, w, h, k, e, s) => R(x, y, w, h, 0, k, st(NO, 1.6)) + (e ? M(x + w / 2, y + h / 2 + (s || 19) * .33, e, s || 19, OS) : '');
  // Cruz entre dos columnas (xa, xb) y dos filas (y1, y2)
  const cruz = (xa, xb, y1, y2, k, w) => D(`M${xa} ${y1 - 4}L${xb} ${y2 - 10}M${xa} ${y2 - 10}L${xb} ${y1 - 4}`, 0, k, w || 1.8, ' stroke-linecap="round"');
  // Marco horizontal que junta una fila en un factor
  const marco = (x, y, w, k) => R(x, y - 24, w, 34, 9, 'none', st(k, 1.8));

  // Aspa simple: filas [izquierda, derecha, producto]; s = suma; cp reparte por pasos
  const aspa = (f, s, cp) => {
    const X1 = 56, X2 = 158, Y = [56, 118];
    return cp(1, f.map((r, i) => M(X1, Y[i], r[0], 23, CE) + M(X2, Y[i], r[1], 23, AM)).join('')) +
      cp(2, cruz(X1 + 24, X2 - 26, Y[0], Y[1], GR) + f.map((r, i) => fle(186, Y[i] - 7, 214, Y[i] - 7, GR, 1.6) + M(272, Y[i], r[2], 21, BL, 'end')).join('')) +
      cp(3, D('M218 132H282', 0, GR, 1.5) + M(272, 158, s, 22, VE, 'end')) + cp(4, marco(26, Y[0], 158, VE) + marco(26, Y[1], 158, VE) + t(105, 158, 'cada fila es un factor', 12.5, VE));
  };
  LAM.facaspa = () => cel(aspa([['x', '+3', '3x'], ['x', '+2', '2x']], '5x', nada) + M(160, 24, 'x^{2} + 5x + 6', 19, BL), 'Aspa simple de equis al cuadrado más cinco equis más seis: en cruz salen tres equis y dos equis, que suman cinco equis', 312, 178);
  LAM.ejfacaspa = () => cel(aspa([['2x', '+5', '15x'], ['3x', '−4', '−8x']], '7x', capa), 'Aspa simple: dos equis más cinco y tres equis menos cuatro; en cruz suman siete equis', 304, 174);

  // Tres columnas y tres aspas. f = 2 filas de 3; q = textos de las aspas 1-2, 2-3 y 1-3; o = paso de cada pieza [col1, col2, col3, aspa12, aspa23, aspa13]
  const triple = (f, q, o, cp, r) => {
    const X = [48, 152, 256], Y = [50, 118], col = j => f.map((v, i) => M(X[j], Y[i], v[j], 22, BL)).join(''), y = 160;
    return cp(o[5], cruz(X[0] + 24, X[2] - 24, Y[0], Y[1], RS, 1.6) + M(X[2], y, q[2], 19, RS)) + cp(o[3], cruz(X[0] + 24, X[1] - 28, Y[0], Y[1], CE, 2) + M(X[0], y, q[0], 19, CE)) +
      cp(o[4], cruz(X[1] + 28, X[2] - 24, Y[0], Y[1], AM, 2) + M(X[1], y, q[1], 19, AM)) + cp(o[0], col(0)) + cp(o[1], col(1)) + cp(o[2], col(2)) + cp(4, marco(14, Y[0], 276, VE) + marco(14, Y[1], 276, VE)) + (r || '');
  };
  const pie = t(48, 180, '1.ª aspa', 12, CE) + t(152, 180, '2.ª aspa', 12, AM) + t(256, 180, 'aspa grande', 12, RS);
  LAM.facdoble = () => cel(triple([['x', '+y', '+2'], ['x', '+2y', '+1']], ['3xy', '5y', '3x'], [1, 1, 1, 1, 1, 1], nada, pie), 'Aspa doble: equis más ye más dos y equis más dos ye más uno; las tres aspas dan tres equis ye, cinco ye y tres equis', 304, 194);
  LAM.ejfacdoble = () => cel(triple([['2x', '+y', '+1'], ['x', '+3y', '−2']], ['7xy', 'y', '−3x'], [1, 1, 2, 1, 2, 3], capa, pie), 'Aspa doble de dos equis más ye más uno y equis más tres ye menos dos', 304, 194);
  const pie2 = t(48, 180, 'sale x³', 12, CE) + t(152, 180, 'sale x', 12, AM) + t(256, 180, 'los extremos', 12, RS);
  LAM.facespecial = () => cel(triple([['x^{2}', '+x', '+2'], ['x^{2}', '+2x', '+3']], ['3x^{3}', '7x', '5x^{2}'], [1, 1, 1, 1, 1, 1], nada, pie2), 'Aspa doble especial: equis cuadrado más equis más dos y equis cuadrado más dos equis más tres; los extremos dan cinco equis cuadrado', 304, 194);
  LAM.ejfacespecial = () => cel(triple([['x^{2}', '+x', '+3'], ['x^{2}', '+2x', '+2']], ['3x^{3}', '8x', '5x^{2}'], [1, 2, 1, 3, 3, 1], capa, pie2), 'Aspa doble especial de equis cuadrado más equis más tres y equis cuadrado más dos equis más dos', 304, 194);

  // x² + 5x + 6 armado como rectángulo
  LAM.facrect = () => {
    const X = 44, Y = 46, a = 72, u = 21;
    let s = ped(X, Y, a, a, CE, 'x^{2}', 23);
    for (let i = 0; i < 3; i++) { s += ped(X + a + i * u, Y, u, a, AM, 'x', 16); for (let j = 0; j < 2; j++) s += ped(X + a + i * u, Y + a + j * u, u, u, VE, '1', 14); }
    for (let j = 0; j < 2; j++) s += ped(X, Y + a + j * u, a, u, AM, 'x', 16);
    return cel(s + M(X + (a + 3 * u) / 2, 34, 'x + 3', 20, BL) + M(X - 8, Y + a + u + 24, '', 9, BL) + `<g transform="translate(30 ${Y + a / 2 + u})rotate(-90)">${M(0, 0, 'x + 2', 20, BL)}</g>` +
      M(200, 78, 'x^{2} + 5x + 6', 20, BL, 'start') + t(200, 104, 'es lo mismo que', 12.5, GR, 'start') + late(M(200, 134, '(x + 3)(x + 2)', 20, VE, 'start'), 2.4),
      'Un cuadrado equis cuadrado, cinco barras equis y seis unidades arman un rectángulo de lados equis más tres y equis más dos', 336, 178);
  };

  // a·x + a·y: misma altura, se juntan
  LAM.faccomun = () => cel(ped(38, 30, 84, 44, CE, 'ax') + M(140, 59, '+', 20, GR) + ped(160, 30, 56, 44, AM, 'ay') + M(24, 58, 'a', 19, RS) + M(80, 92, 'x', 18, BL) + M(188, 92, 'y', 18, BL) + fle(127, 86, 127, 108, NA, 2) +
    late(ped(58, 118, 84, 44, CE, 'ax') + ped(142, 118, 56, 44, AM, 'ay'), 2.6) + M(44, 146, 'a', 19, RS) + M(128, 182, 'x + y', 19, BL) + M(224, 147, '= a(x + y)', 20, VE, 'start'),
    'Dos rectángulos de la misma altura a se juntan en uno de base equis más ye', 330, 194);

  // Qué probar según el número de términos
  LAM.facguia = () => cel([['2', 'diferencia de cuadrados', 'o cubos', CE], ['3', 'cuadrado perfecto', 'o aspa simple', AM], ['4 +', 'agrupar, aspa doble', 'o divisores binómicos', VE]].map((f, i) => {
    const y = 34 + i * 48;
    return C(44, y + 18, 19, f[3]) + M(44, y + 25, f[0], 20, OS) + fle(72, y + 18, 96, y + 18, f[3], 2) + ficha(104, y, 200, 38, f[3]) + t(204, y + 16, f[1], 12.5, BL) + t(204, y + 31, f[2], 12.5, BL);
  }).join('') + t(44, 20, 'términos', 12, GR) + t(204, 20, 'prueba con', 12, GR), 'Con dos términos, diferencia de cuadrados o cubos; con tres, cuadrado perfecto o aspa simple; con cuatro o más, agrupar, aspa doble o divisores binómicos', 318, 184);

  // Ceros posibles de x³ − 3x² − 4x + 12
  LAM.facceros = () => {
    const P = v => v * v * v - 3 * v * v - 4 * v + 12, sg = v => String(v).replace('-', '−');
    return cel(M(160, 26, 'P(x) = x^{3} − 3x^{2} − 4x + 12', 18, BL) + [1, -1, 2, -2, 3, -3].map((v, i) => {
      const x = 18 + i * 48, z = P(v) === 0, k = z ? VE : '#4A568F', s = ficha(x, 44, 42, 74, k) + M(x + 21, 70, sg(v), 20, z ? VE : BL) + D(`M${x + 8} 80h26`, 0, k, 1.3) + M(x + 21, 106, sg(P(v)), 19, z ? VE : GR);
      return z ? late(s, 2.2 + i * .2) : s;
    }).join('') + t(160, 140, 'arriba, el valor que pruebo; abajo, cuánto sale', 12, GR) + M(160, 170, '(x − 2)(x + 2)(x − 3)', 20, VE), 'Se prueban divisores de doce: con dos, menos dos y tres el polinomio da cero', 320, 186);
  };
  // Ruffini con el cero 1: x³ − 2x² − 5x + 6
  LAM.ejfaccero = () => {
    const F = ruf([1, -2, -5, 6], 1, 70, 44, 48, capa);
    return cel(F.svg + capa(2, t(F.x(3), 138, 'da cero', 12.5, RS)) + capa(3, t(F.x(1), 138, 'x² − x − 6', 12.5, VE)) + capa(4, M(158, 168, '(x − 1)(x − 3)(x + 2)', 20, VE)), 'Ruffini con uno: uno, menos uno, menos seis y residuo cero', 304, 184);
  };

  // Cambio de variable: se va a m y se vuelve a x
  LAM.faccambio = () => cel(ficha(14, 22, 292, 36, CE) + M(160, 47, '(x^{2} + 2x)^{2} − 2(x^{2} + 2x) − 3', 18, BL) + ficha(14, 82, 140, 36, AM) + M(84, 107, 'm^{2} − 2m − 3', 18, BL) + ficha(182, 82, 124, 36, AM) + M(244, 107, '(m − 3)(m + 1)', 17, BL) +
    ficha(14, 142, 292, 36, VE) + M(160, 167, '(x^{2} + 2x − 3)(x^{2} + 2x + 1)', 18, BL) + fle(84, 60, 84, 79, AM, 2) + t(98, 74, 'x² + 2x = m', 12, AM, 'start') + fle(157, 100, 179, 100, GR, 2) + fle(244, 120, 244, 139, VE, 2) + t(232, 134, 'vuelvo a x', 12, VE, 'end'),
    'Equis cuadrado más dos equis se llama eme; se factoriza en eme y se vuelve a equis', 320, 194);

  // MCD y MCM en dos círculos
  LAM.facvenn = () => cel(C(114, 82, 66, CE, ' fill-opacity=".28"' + st(CE, 2)) + C(196, 82, 66, AM, ' fill-opacity=".28"' + st(AM, 2)) + M(86, 89, 'x', 23, CE) + late(M(155, 88, 'x + 2', 17, VE), 2.4) + M(222, 89, 'x − 5', 20, AM) +
    M(40, 34, 'P', 20, CE) + M(272, 34, 'Q', 20, AM) + t(20, 172, 'MCD', 13, VE, 'start') + M(56, 173, 'x + 2', 18, VE, 'start') + t(128, 172, 'MCM', 13, BL, 'start') + M(166, 173, 'x(x + 2)(x − 5)', 18, BL, 'start'),
    'P es equis por equis más dos; Q es equis más dos por equis menos cinco; el MCD es lo común y el MCM es todo', 312, 188);

  // Se va el factor repetido
  LAM.faccancela = () => {
    const tacha = (x, y) => D(`M${x - 30} ${y + 6}L${x + 30} ${y - 18}`, 0, RS, 2.4, ' stroke-linecap="round"');
    return cel(M(62, 66, '(x + 2)', 21, GR) + M(134, 66, '(x + 5)', 21, CE) + D('M24 80H172', 0, BL, 1.8) + M(62, 108, '(x + 2)', 21, GR) + M(134, 108, '(x − 1)', 21, AM) + late(tacha(62, 66) + tacha(62, 108), 2.4) + M(196, 87, '=', 22, GR) +
      M(254, 66, 'x + 5', 21, CE) + D('M218 80H290', 0, BL, 1.8) + M(254, 108, 'x − 1', 21, AM) + t(62, 140, 'el repetido se va', 12.5, RS) + t(254, 140, 'ya no hay más', 12.5, VE), 'Se cancela el factor equis más dos que está arriba y abajo; queda equis más cinco entre equis menos uno', 312, 160);
  };
});
