/* Láminas de Álgebra · Radicación y Racionalización (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, st, M, t, cel, ficha, raiz, cubo } = K, { capa, late, fle } = EJ, NO = '#0E1330';
  const ped = (x, y, w, h, k, e, s) => R(x, y, w, h, 0, k, st(NO, 1.6)) + (e ? M(x + w / 2, y + h / 2 + (s || 19) * .33, e, s || 19, OS) : '');
  // Raíz con su contenido: (x, y) = donde empieza el número, sobre su línea base; n = índice; w = ancho del contenido
  const rz = (x, y, s, w, f, c, n) => raiz(x - 7, y + 3, f * 1.05, w + 4, c) + M(x + w / 2, y, s, f, c) + (n ? M(x - f * .66, y - f * .5, n, f * .58, c) : '');
  // Punta de flecha en (x, y) que mira hacia g grados
  const pta = (x, y, g, k, l) => `<g transform="translate(${x} ${y})rotate(${g})">${D(`M${l} 0L${-l * .6} ${-l * .75}V${l * .75}Z`, k)}</g>`;
  const marca = (x, y, s, k) => raiz(x - 7, y + 3, 16, 13, k) + M(x + 5, y, s, 15, k);

  // Área 9 → lado 3; volumen 8 → arista 2
  LAM.radlado = () => {
    let a = '', b = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) a += ped(38 + i * 28, 30 + j * 28, 28, 28, (i + j) % 2 ? '#8AD8FF' : CE);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) b += cubo(188 + i * 36, 124 - j * 36, 36, AM);
    return cel(a + b + M(24, 78, '3', 19, RS) + M(80, 134, '3', 19, RS) + M(172, 94, '2', 19, RS) + M(224, 144, '2', 19, RS) + t(80, 22, 'área 9', 12.5, CE) + t(236, 22, 'volumen 8', 12.5, AM) +
      late(rz(56, 170, '9', 11, 20, VE) + M(94, 170, '= 3', 20, VE) + rz(206, 170, '8', 11, 20, VE, '3') + M(244, 170, '= 2', 20, VE), 2.6),
      'Un cuadrado de área nueve tiene lado tres y un cubo de volumen ocho tiene arista dos', 312, 186);
  };

  // √50: la pareja de cincos sale
  LAM.radsaca = () => cel(rz(118, 38, '50', 24, 24, BL) + fle(156, 48, 156, 68, GR, 2) + raiz(92, 112, 38, 140, BL) + late(R(104, 82, 68, 34, 9, 'none', st(VE, 1.8)), 2.4) + M(120, 107, '5', 23, CE) + M(138, 106, '·', 22, GR) + M(156, 107, '5', 23, CE) + M(184, 106, '·', 22, GR) + M(206, 107, '2', 23, AM) +
    D('M104 122C82 134 88 146 112 152', 0, VE, 2, ' stroke-linecap="round"') + pta(112, 152, 14, VE, 7) + M(130, 164, '5', 26, CE) + rz(156, 164, '2', 12, 24, AM) + t(80, 134, 'la pareja', 12, VE, 'end') + t(80, 148, 'sale una vez', 12, VE, 'end') + t(196, 148, 'sin pareja:', 12, AM, 'start') + t(196, 162, 'se queda', 12, AM, 'start'),
    'Raíz de cincuenta es raíz de cinco por cinco por dos: la pareja de cincos sale como un cinco y el dos se queda', 312, 186);

  // 3√2 + 2√2 = 5√2 con piezas iguales
  LAM.radsuma = () => {
    const pz = (x, y, n, k) => Array.from({ length: n }, (_, i) => R(x + i * 44, y, 44, 32, 0, k, st(NO, 1.6)) + raiz(x + i * 44 + 15, y + 24, 16, 13, OS, 1.5) + M(x + i * 44 + 27, y + 21, '2', 16, OS)).join('');
    return cel(pz(18, 34, 3, CE) + M(164, 57, '+', 20, GR) + pz(178, 34, 2, AM) + rz(80, 26, '2', 10, 16, CE) + M(61, 26, '3', 16, CE) + rz(222, 26, '2', 10, 16, AM) + M(203, 26, '2', 16, AM) + fle(156, 74, 156, 96, NA, 2) +
      late(pz(46, 104, 3, CE) + pz(178, 104, 2, AM), 2.6) + M(138, 166, '5', 22, VE) + rz(162, 166, '2', 11, 21, VE), 'Tres piezas de raíz de dos más dos piezas de raíz de dos hacen cinco piezas de raíz de dos', 312, 182);
  };

  // La raíz tiene la mitad del grado
  LAM.radgrado = () => cel(ficha(16, 40, 122, 44, AM) + M(77, 68, 'x + 3', 21, BL) + ficha(174, 40, 122, 44, CE) + M(235, 68, 'x^{2} + 6x + 9', 18, BL) + D('M92 36C120 10 192 10 220 32', 0, NA, 2) + pta(220, 34, 48, NA, 8) + t(156, 12, 'al cuadrado', 12.5, NA) +
    D('M220 88C192 114 120 114 92 92', 0, VE, 2) + pta(92, 90, 228, VE, 8) + t(156, 124, 'raíz cuadrada', 12.5, VE) + t(77, 144, 'grado 1', 13.5, AM) + t(235, 144, 'grado 2', 13.5, CE) + t(156, 166, 'el grado baja a la mitad', 12.5, GR),
    'Equis más tres al cuadrado da equis cuadrado más seis equis más nueve; la raíz regresa', 312, 180);

  // Raíz de 4x⁴ + 12x³ + 5x² − 6x + 1, por pasos
  LAM.ejradpoli = () => {
    const X = [36, 78, 118, 154, 182], f = (y, a, k) => a.map((s, i) => s ? M(X[i], y, s, 14.5, k) : '').join(''), ra = (a, b, y) => D(`M${a} ${y}H${b}`, 0, GR, 1.2);
    return cel(raiz(16, 34, 21, 178, BL) + f(30, ['4x^{4}', '+12x^{3}', '+5x^{2}', '−6x', '+1'], BL) + D('M200 10V184', 0, GR, 1.4) +
      capa(1, M(210, 30, '2x^{2}', 16, VE, 'start') + f(50, ['−4x^{4}'], RS) + ra(18, 60, 56) + t(210, 52, 'doble: 4x²', 11.5, GR, 'start')) +
      capa(2, M(234, 30, '+ 3x', 16, VE, 'start') + f(74, [0, '12x^{3}', '+5x^{2}'], BL) + f(94, [0, '−12x^{3}', '−9x^{2}'], RS) + ra(56, 138, 100) + M(210, 86, '(4x^{2} + 3x)·3x', 13.5, AM, 'start')) +
      capa(3, M(268, 30, '− 1', 16, VE, 'start') + f(118, [0, 0, '−4x^{2}', '−6x', '+1'], BL) + f(138, [0, 0, '+4x^{2}', '+6x', '−1'], RS) + ra(98, 192, 144) + t(210, 118, 'doble: 4x² + 6x', 11.5, GR, 'start') + M(210, 140, '(4x^{2} + 6x − 1)(−1)', 12, AM, 'start')) +
      capa(4, M(182, 164, '0', 17, VE) + t(210, 164, 'raíz exacta', 12.5, VE, 'start')), 'Raíz cuadrada de un polinomio de cuarto grado por pasos; la raíz es dos equis cuadrado más tres equis menos uno', 314, 194);
  };

  // Cuadrado de lado √3 + √2
  LAM.raddoble = () => {
    const X = 52, Y = 38, a = 74, b = 58;
    const r6 = (x, y) => raiz(x - 11, y + 7, 17, 14, OS, 1.5) + M(x + 3, y + 5, '6', 17, OS);
    return cel(ped(X, Y, a, a, CE, '3', 24) + ped(X + a, Y, b, a, AM) + r6(X + a + b / 2, Y + a / 2) + ped(X, Y + a, a, b, AM) + r6(X + a / 2, Y + a + b / 2) + ped(X + a, Y + a, b, b, VE, '2', 22) +
      marca(X + a / 2, 28, '3', CE) + marca(X + a + b / 2, 28, '2', VE) + marca(28, Y + a / 2 + 6, '3', CE) + marca(28, Y + a + b / 2 + 6, '2', VE) +
      t(202, 62, 'área total', 12.5, GR, 'start') + M(202, 88, '3 + 2 + 2', 18, BL, 'start') + raiz(283, 91, 18, 14, BL, 1.6) + M(296, 88, '6', 18, BL) + t(202, 116, 'es decir', 12.5, GR, 'start') + late(M(202, 144, '5 + 2', 21, VE, 'start') + raiz(265, 147, 20, 15, VE, 1.8) + M(278, 144, '6', 20, VE), 2.4),
      'Un cuadrado de lado raíz de tres más raíz de dos tiene áreas tres, dos y dos veces raíz de seis: en total cinco más dos raíz de seis', 324, 186);
  };

  // Raíz sin fin: dentro se repite todo
  LAM.radfin = () => cel(M(26, 48, 'x =', 21, VE) + raiz(60, 60, 44, 222, BL) + M(84, 50, '6 +', 21, BL) + late(R(106, 22, 180, 38, 9, 'none', st(AM, 1.8)), 2.4) + raiz(120, 56, 28, 156, AM) + M(146, 49, '6 +', 19, AM) + raiz(174, 53, 20, 100, AM) + M(200, 48, '6 + …', 17, AM, 'start') +
    fle(198, 64, 198, 86, AM, 2) + t(208, 80, 'es otra vez x', 12.5, AM, 'start') + M(106, 118, 'x =', 22, VE) + raiz(140, 125, 28, 62, BL) + M(172, 118, '6 +', 21, BL) + M(200, 118, 'x', 22, AM) + M(156, 158, 'x^{2} = 6 + x', 20, BL) + t(156, 180, 'x = 3', 14, VE),
    'Equis es raíz de seis más otra raíz que se repite sin fin: lo de adentro es otra vez equis, y equis vale tres', 312, 192);

  // Completar el exponente hasta el índice
  LAM.radcompleta = () => {
    let s = '';
    for (let i = 0; i < 5; i++) { const q = i > 1, c = q ? VE : CE, g = R(30 + i * 52, 74, 44, 40, 8, q ? 'none' : c, st(c, 1.8) + (q ? ' stroke-dasharray="4 3"' : '')) + M(52 + i * 52, 101, 'x', 21, q ? VE : OS); s += q ? late(g, 2.2 + i * .2) : g; }
    return cel(rz(150, 40, 'x^{2}', 20, 23, BL, '5') + t(156, 62, 'el índice pide 5', 12.5, GR) + s + D('M30 122V128H126V122', 0, CE, 1.6) + D('M134 122V128H282V122', 0, VE, 1.6) + t(78, 146, 'tengo 2', 13, CE) + t(208, 146, 'me faltan 3', 13, VE) + t(118, 176, 'multiplico por', 12.5, GR) + rz(192, 176, 'x^{3}', 20, 20, VE, '5'),
      'En la raíz quinta de equis al cuadrado hay dos equis y faltan tres para llegar a cinco', 312, 192);
  };

  // Conjugadas: la raíz se va
  LAM.radconj = () => {
    const par = (x, s, k) => ficha(x, 28, 124, 44, k) + marca(x + 28, 56, '5', BL) + M(x + 57, 56, s, 20, k) + marca(x + 88, 56, '2', BL);
    return cel(par(16, '+', CE) + M(156, 57, '·', 26, GR) + par(172, '−', AM) + t(156, 18, 'solo cambia el signo', 12.5, GR) + fle(156, 78, 156, 100, NA, 2) +
      marca(98, 126, '5', CE) + M(113, 114, '2', 12, CE) + M(150, 126, '−', 19, GR) + marca(188, 126, '2', AM) + M(203, 114, '2', 12, AM) + late(M(156, 164, '5 − 2 = 3', 23, VE), 2.4), 'Raíz de cinco más raíz de dos por raíz de cinco menos raíz de dos es cinco menos dos, tres', 312, 182);
  };
});
