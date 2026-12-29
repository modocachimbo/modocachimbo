/* Láminas de Álgebra · Funciones (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, E, R, D, AM, CE, VE, RS, MO, NA, GR, BL, NOCHE, f1, st, M, t, cel, ficha } = K, { capa, late, fle } = EJ;
  const gui = (d, k) => D(d, 0, k || GR, 1.4, ' stroke-dasharray="4 3"');
  const lleno = (x, y, k, r) => C(x, y, r || 5, k, st(k, 2)), hueco = (x, y, k, r) => C(x, y, r || 5, NOCHE, st(k, 2.4) + ' data-papel="#FFFFFF"');
  // Curva y = g(x) desde a hasta b; (ox, oy) es el origen; u y v, lo que mide cada unidad
  const curva = (g, a, b, ox, oy, u, v, k, w, x) => { let d = ''; for (let i = 0; i <= 48; i++) { const x = a + (b - a) * i / 48; d += (i ? 'L' : 'M') + f1(ox + x * u) + ' ' + f1(oy - g(x) * v); } return D(d, 0, k, w || 2.8, ' stroke-linejoin="round" stroke-linecap="round"' + (x || '')); };
  const PUN = ' stroke-dasharray="5 4"';
  const ejes = (ox, oy, x1, x2, y1, y2) => fle(x1, oy, x2, oy, GR, 1.4) + fle(ox, y1, ox, y2, GR, 1.4);
  const bien = (x, y) => D(`M${x - 8} ${y}l6 6 11 -13`, 0, VE, 3, ' stroke-linecap="round" stroke-linejoin="round"'), mal = (x, y) => D(`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, 0, RS, 3, ' stroke-linecap="round"');

  LAM.funsagital = () => {
    const Y = [58, 94, 130], g = (x, ab, k, a) => E(x, 94, 27, 62, '#1D2656', st(CE, 1.6) + ' data-papel="#EEF3FF"') + E(x + 94, 94, 27, 62, '#1D2656', st(AM, 1.6) + ' data-papel="#FFF7E2"') + t(x, 24, 'A', 14, CE) + t(x + 94, 24, 'B', 14, AM) + Y.map((y, i) => M(x, y + 6, i + 1, 18, BL)).join('') + ab.map((n, i) => M(x + 94, [68, 124][i] + 6, n, 18, BL)).join('') + a.map((p, i) => late(fle(x + 11, Y[p[0]], x + 78, [68, 124][p[1]], p[2] || k, 2), 2 + i * .25)).join('');
    return cel(g(38, [3, 5], VE, [[0, 0], [1, 1], [2, 0]]) + g(210, [4, 6], GR, [[0, 0, RS], [0, 1, RS], [2, 1]]) + bien(42, 178) + t(56, 182, 'sí es función', 12.5, VE, 'start') + mal(214, 178) + t(228, 182, 'no es función', 12.5, RS, 'start'),
      'A la izquierda sale una flecha de cada elemento y es función; a la derecha salen dos flechas del uno y no es función', 342, 196);
  };

  LAM.funvertical = () => {
    const g = x => .55 * (x * x * x / 4 - x), c = 250, l = (x, a, b, k) => gui(`M${x} ${a}V${b}`, k);
    return cel(ejes(84, 92, 14, 154, 162, 20) + curva(g, -2.5, 2.5, 84, 92, 25, 38, CE) + [-46, -8, 34].map((d, i) => { const x = 84 + d; return l(x, 32, 152, AM) + late(lleno(x, 92 - g(d / 25) * 38, AM, 4.5), 2 + i * .25); }).join('') +
      ejes(c, 92, 180, 320, 162, 20) + C(c, 92, 46, 'none', st(CE, 2.8)) + l(c + 24, 32, 152, RS) + late(lleno(c + 24, 92 - 39.2, RS, 4.5) + lleno(c + 24, 92 + 39.2, RS, 4.5), 2.6) + bien(30, 180) + t(44, 184, 'un corte: función', 12.5, VE, 'start') + mal(206, 180) + t(220, 184, 'dos cortes: no es', 12.5, RS, 'start'),
      'Las rectas verticales cortan a la primera curva en un punto y a la circunferencia en dos', 334, 198);
  };

  LAM.funmaquina = () => {
    const c = (x, s, k) => C(x, 84, 19, k) + M(x, 91, s, 21, '#10142A');
    return cel(c(38, '3', CE) + fle(62, 84, 96, 84, CE, 2.6) + ficha(100, 44, 124, 80, AM, 14) + M(162, 74, 'f(x) = 2x + 1', 18, BL) + D('M112 84H212', 0, GR, 1) + late(M(162, 108, '2(3) + 1', 18, AM), 2.4) + fle(228, 84, 260, 84, VE, 2.6) + late(c(286, '7', VE), 2.8) + t(38, 122, 'entra x', 12.5, CE) + t(286, 122, 'sale f(x)', 12.5, VE) + M(162, 160, 'f(3) = 7', 21, VE),
      'Entra el tres, la regla dos equis más uno lo transforma y sale el siete', 324, 178);
  };

  const sombra = () => {
    const X = 116, Y = 134, u = 32, v = 24, g = x => .5 * (x - 1) * (x - 1) + .5, a = -1.5, b = 4;
    return { X, Y, u, v, g, a, b, px: x => X + x * u, py: x => Y - g(x) * v };
  };
  LAM.fundominio = () => {
    const s = sombra(), P = [s.px(s.a), s.px(s.b)], Q = [s.py(s.a), s.py(s.b)];
    return cel(D(`M${P[0]} ${s.Y}V${Q[0]}` + [...Array(25)].map((_, i) => { const x = s.a + (s.b - s.a) * i / 24; return `L${f1(s.px(x))} ${f1(s.py(x))}`; }).join('') + `V${s.Y}Z`, CE, 0, 0, ' fill-opacity=".14"') + ejes(s.X, s.Y, 24, 306, 168, 12) + curva(s.g, s.a, s.b, s.X, s.Y, s.u, s.v, AM) + gui(`M${P[0]} ${Q[0]}V${s.Y}M${P[1]} ${Q[1]}V${s.Y}`, CE) + late(D(`M${P[0]} ${s.Y}H${P[1]}`, 0, CE, 4) + lleno(P[0], s.Y, CE) + hueco(P[1], s.Y, CE), 2.3) + lleno(P[0], Q[0], AM) + hueco(P[1], Q[1], AM) +
      M(P[0], s.Y + 25, 'a', 19, CE) + M(P[1], s.Y + 25, 'b', 19, CE) + M(160, s.Y + 52, 'Dom(f) = [a; b⟩', 19, CE) + M(298, s.Y - 10, 'x', 17, GR) + M(s.X + 14, 22, 'y', 17, GR), 'La sombra de la curva sobre el eje equis va de a, que cuenta, hasta be, que no cuenta', 320, 198);
  };
  LAM.funrango = () => {
    const X = 92, Y = 154, u = 36, v = 22, g = x => .5 * (x - 2.4) * (x - 2.4) + 1, a = .5, b = 5.4, p = x => [X + x * u, Y - g(x) * v], L = p(2.4), H = p(b), A = p(a);
    return cel(ejes(X, Y, 20, 312, 178, 12) + gui(`M${L[0]} ${L[1]}H${X}M${H[0]} ${H[1]}H${X}`, RS) + curva(g, a, b, X, Y, u, v, AM) + lleno(A[0], f1(A[1]), AM) + lleno(H[0], f1(H[1]), AM) + late(D(`M${X} ${L[1]}V${f1(H[1])}`, 0, RS, 4) + lleno(X, L[1], RS) + lleno(X, f1(H[1]), RS), 2.3) + M(X - 14, L[1] + 6, 'm', 18, RS, 'end') + M(X - 14, H[1] + 6, 'n', 18, RS, 'end') + t(L[0], L[1] + 18, 'el más bajo', 12.5, RS) + t(H[0] - 14, H[1] - 10, 'el más alto', 12.5, RS) + M(46, 78, 'Ran(f)', 18, RS) + M(46, 100, '[m; n]', 18, RS) + M(304, Y - 10, 'x', 17, GR),
      'La sombra de la curva sobre el eje ye va del punto más bajo al más alto', 326, 186);
  };

  LAM.funlineal = () => {
    const X = 96, Y = 140, u = 34, v = 20, g = x => 2 * x + 1, p = x => [X + x * u, Y - g(x) * v], A = p(1), B = p(2);
    return cel(ejes(X, Y, 20, 304, 178, 10) + curva(g, -1.4, 2.6, X, Y, u, v, CE) + D(`M${A[0]} ${A[1]}H${B[0]}`, 0, AM, 2.4) + D(`M${B[0]} ${A[1]}V${B[1]}`, 0, VE, 2.4) + lleno(A[0], A[1], BL, 4) + lleno(B[0], B[1], BL, 4) + late(lleno(X, Y - v, RS), 2.3) + t(X - 12, Y - v - 6, 'corta en 1', 12.5, RS, 'end') + t((A[0] + B[0]) / 2 + 2, A[1] + 17, 'avanza 1', 12.5, AM) + t(B[0] + 9, (A[1] + B[1]) / 2 + 4, 'sube 2', 12.5, VE, 'start') + M(238, 46, 'f(x) = 2x + 1', 19, CE) + M(294, Y - 10, 'x', 17, GR),
      'La recta dos equis más uno corta al eje ye en uno y sube dos por cada paso a la derecha', 316, 186);
  };

  LAM.funcuadra = () => {
    const X = 130, Y = 84, u = 32, v = 17, g = x => x * x - 2 * x - 3, V = [X + u, Y + 4 * v];
    return cel(ejes(X, Y, 24, 296, 170, 12) + gui(`M${V[0]} 18V${V[1]}`, MO) + curva(g, -1.75, 3.75, X, Y, u, v, CE) + lleno(X - u, Y, AM) + lleno(X + 3 * u, Y, AM) + late(lleno(V[0], V[1], VE), 2.3) + M(X - u - 14, Y + 22, '−1', 17, AM) + M(X + 3 * u + 13, Y + 22, '3', 17, AM) + M(V[0] + 14, V[1] + 12, '(1; −4)', 18, VE, 'start') + t(V[0] + 78, V[1] + 11, 'vértice', 12.5, VE, 'start') + t(V[0] + 7, 30, 'eje de', 12.5, MO, 'start') + t(V[0] + 7, 45, 'simetría', 12.5, MO, 'start') + M(258, 130, 'x^{2} − 2x − 3', 18, CE),
      'Parábola equis cuadrado menos dos equis menos tres: corta al eje en menos uno y tres; vértice en uno, menos cuatro', 316, 178);
  };

  LAM.ejfuncua = () => {
    const X = 90, Y = 124, u = 36, v = 27, g = x => x * x - 4 * x + 3, V = [X + 2 * u, Y + v];
    return cel(ejes(X, Y, 24, 284, 178, 14) + capa(1, gui(`M${V[0]} 20V172`, MO) + M(V[0] + 12, 34, 'x = 2', 18, MO, 'start')) + capa(2, lleno(V[0], V[1], VE) + M(V[0] + 10, V[1] + 20, '(2; −1)', 18, VE, 'start')) + capa(3, curva(g, -.2, 4.2, X, Y, u, v, CE)) + capa(4, D(`M${X} ${V[1]}V22`, 0, RS, 4) + lleno(X, V[1], RS) + D(`M${X} 14l-6 11h12z`, RS) + M(X - 12, V[1] + 6, '−1', 17, RS, 'end') + t(X - 12, 72, 'rango', 12.5, RS, 'end')),
      'Eje en equis igual a dos, vértice dos, menos uno, y parábola hacia arriba', 304, 184);
  };

  LAM.funbasicas = () => {
    const F = [['x^{2}', CE, (x, y) => curva(q => q * q, -1.45, 1.45, x, y, 20, 17, CE, 2.6)], ['|x|', AM, (x, y) => D(`M${x - 34} ${y - 34}L${x} ${y}L${x + 34} ${y - 34}`, 0, AM, 2.6, ' stroke-linejoin="round" stroke-linecap="round"')], ['√', VE, (x, y) => D([...Array(20)].map((_, i) => { const q = i / 10.5; return (i ? 'L' : 'M') + f1(x + q * q * 12) + ' ' + f1(y - q * 18); }).join(''), 0, VE, 2.6)], ['x^{3}', RS, (x, y) => curva(q => q * q * q, -1.25, 1.25, x, y, 24, 17, RS, 2.6)], ['1/x', MO, (x, y) => curva(q => 1 / q, .42, 2.8, x, y, 13, 14, MO, 2.6) + curva(q => 1 / q, -2.8, -.42, x, y, 13, 14, MO, 2.6)], ['⌊x⌋', NA, (x, y) => [-2, -1, 0, 1].map(n => D(`M${x + n * 17} ${y - n * 16}h14`, 0, NA, 2.8) + C(x + n * 17, y - n * 16, 2.8, NA)).join('')]];
    return cel(F.map((f, i) => { const x = 58 + (i % 3) * 106, r = i > 2, y = r ? 154 : 74; return D(`M${x - 42} ${y}H${x + 42}M${x} ${y - 46}V${y + (r ? 36 : 10)}`, 0, GR, 1.1) + f[2](x, y) + (f[0] === '√' ? M(x - 24, y - 26, '√', 18, f[1]) + M(x - 12, y - 26, 'x', 18, f[1]) + D(`M${x - 18} ${y - 41}h12`, 0, f[1], 1.2) : M(i < 2 ? x + (i ? 14 : 0) : x - 24, i < 2 ? y + 22 : y - 26, f[0], 18, f[1])); }).join(''),
      'Las seis gráficas básicas: parábola, valor absoluto, raíz cuadrada, cúbica, inversa de equis y máximo entero', 328, 200);
  };

  LAM.funpiso = () => {
    const X = 128, Y = 116, u = 40, v = 27;
    return cel(ejes(X, Y, 22, 306, 180, 14) + [-2, -1, 0, 1, 2, 3].map((n, i) => { const x = X + n * u, y = Y - n * v; return n > 3 ? '' : late(D(`M${x} ${y}H${x + u}`, 0, AM, 3) + lleno(x, y, AM, 4.2) + hueco(x + u, y, AM, 4.2), 2 + i * .15); }).join('') + [1, 2, 3].map(n => M(X + n * u, Y + 21, n, 16, GR) + D(`M${X + n * u} ${Y - 3}v6`, 0, GR, 1.3)).join('') + gui(`M${X + 2.6 * u} ${Y}V${Y - 2 * v}`, CE) + C(X + 2.6 * u, Y, 3.6, CE) + C(X + 2.6 * u, Y - 2 * v, 3.6, CE) + t(X + 2.6 * u - 2, Y + 38, '2,6', 12.5, CE) + M(66, 46, '⌊2,6⌋ = 2', 19, CE),
      'Escalera del máximo entero: el valor de dos coma seis es dos', 318, 188);
  };

  LAM.funmueve = () => {
    const X = 116, Y = 150, u = 25, v = 21, q = x => x * x, a = 1.65;
    return cel(ejes(X, Y, 20, 312, 178, 14) + curva(q, -1.35, 1.35, X, Y, u, v, GR, 2.2, PUN) + curva(q, -a, a, X, Y - 62, u, v, VE) + curva(q, -a, a, X + 4 * u + 20, Y, u, v, AM) + late(fle(X, Y - 6, X, Y - 56, VE, 2.4), 2.3) + late(fle(X + 7, Y, X + 4 * u + 12, Y, AM, 2.4), 2.6) + M(X - 48, 46, 'x^{2} + 3', 18, VE, 'end') + M(X + 4 * u + 20, 82, '(x − 3)^{2}', 18, AM) + M(X - 40, Y - 26, 'x^{2}', 18, GR, 'end') + t(X + 72, Y + 20, '3 a la derecha', 12.5, AM) + t(X + 8, Y - 45, 'sube 3', 12.5, VE, 'start'),
      'La parábola con más tres afuera sube tres; con menos tres junto a la equis va tres a la derecha', 322, 184);
  };

  LAM.funrefleja = () => {
    const r = (x, y, sx, sy, k, p) => D([...Array(20)].map((_, i) => { const q = i / 10; return (i ? 'L' : 'M') + f1(x + sx * q * q * 14) + ' ' + f1(y - sy * q * 22); }).join(''), 0, k, p ? 2.2 : 2.8, p ? PUN : '');
    const g = (x, k, sx, sy, s) => fle(x - 62, 90, x + 66, 90, GR, 1.4) + fle(x, 152, x, 26, GR, 1.4) + r(x, 90, 1, 1, CE, 1) + late(r(x, 90, sx, sy, k), 2.4) + M(x + 40, 38, 'f(x)', 17, CE) + M(...s, 18, k);
    return cel(g(82, RS, 1, -1, [122, 150, '−f(x)']) + g(244, VE, -1, 1, [206, 38, 'f(−x)']) + t(82, 178, 'de arriba abajo', 12.5, RS) + t(244, 178, 'de lado a lado', 12.5, VE), 'Menos efe voltea la curva hacia abajo; efe de menos equis la voltea hacia la izquierda', 328, 190);
  };

  LAM.ejfuntras = () => {
    const X = 88, Y = 122, u = 25, V = (x, y, k, p) => { const m = Math.min(y - 30, p ? 76 : 98); return D(`M${x - m} ${y - m}L${x} ${y}L${x + m} ${y - m}`, 0, k, p ? 2 : 3, ' stroke-linejoin="round" stroke-linecap="round"' + (p ? PUN : '')); };
    return cel(ejes(X, Y, 10, 294, 184, 14) + capa(1, V(X, Y, GR, 1) + lleno(X, Y, GR, 4) + M(26, 32, '|x|', 18, GR)) + capa(2, V(X + 3 * u, Y, AM, 1) + fle(X + 6, Y, X + 3 * u - 7, Y, AM, 2.4) + lleno(X + 3 * u, Y, AM, 4) + t(204, Y + 28, '3 a la derecha', 12.5, AM, 'start')) + capa(3, V(X + 3 * u, Y + 2 * u, VE) + fle(X + 3 * u, Y + 6, X + 3 * u, Y + 2 * u - 7, VE, 2.4) + t(204, Y + 46, 'baja 2', 12.5, VE, 'start')) + capa(4, lleno(X + 3 * u, Y + 2 * u, VE) + M(X + 3 * u - 12, Y + 2 * u + 10, '(3; −2)', 18, VE, 'end')),
      'La ve de valor absoluto se mueve tres a la derecha y baja dos: su punta queda en tres, menos dos', 304, 192);
  };

  LAM.funcompone = () => {
    const c = (x, s, k) => C(x, 78, 18, k) + M(x, 85, s, 20, '#10142A'), q = (x, n, r, k) => ficha(x, 50, 66, 56, k, 12) + M(x + 33, 74, n, 20, k) + M(x + 33, 96, r, 16, BL);
    return cel(c(26, '2', CE) + fle(47, 78, 64, 78, CE, 2.4) + q(68, 'g', 'x^{2}', AM) + fle(137, 78, 150, 78, AM, 2.4) + late(c(172, '4', AM), 2.3) + fle(193, 78, 208, 78, AM, 2.4) + q(212, 'f', '2x + 3', VE) + fle(281, 78, 294, 78, VE, 2.4) + late(c(316, '11', VE), 2.8) + t(101, 36, 'primero', 12.5, AM) + t(245, 36, 'después', 12.5, VE) + D('M26 104V128H316V107', 0, GR, 1.5, ' stroke-dasharray="4 3"') + D('M316 100l-5 9h10z', GR) + M(171, 156, 'f(g(2)) = f(4) = 11', 20, BL),
      'El dos entra en ge y sale cuatro; el cuatro entra en efe y sale once', 342, 172);
  };

  LAM.funhoriz = () => {
    const g = x => x * x * x * .16 + .35 * x, c = 248;
    return cel(ejes(84, 92, 14, 154, 162, 20) + curva(g, -2.3, 2.3, 84, 92, 25, 23, CE) + [1.6, .5, -1].map((x, i) => gui(`M22 ${f1(92 - g(x) * 23)}H148`, AM) + late(lleno(f1(84 + x * 25), f1(92 - g(x) * 23), AM, 4.5), 2 + i * .25)).join('') +
      ejes(c, 132, 180, 318, 162, 20) + curva(x => x * x, -1.9, 1.9, c, 132, 28, 26, CE) + gui('M188 78H308', RS) + late(lleno(c - 40.3, 78, RS, 4.5) + lleno(c + 40.3, 78, RS, 4.5), 2.6) + bien(32, 180) + t(46, 184, 'es inyectiva', 12.5, VE, 'start') + mal(204, 180) + t(218, 184, 'no es inyectiva', 12.5, RS, 'start'),
      'Las rectas horizontales cortan a la primera curva una vez y a la parábola dos veces', 332, 198);
  };

  LAM.funinversa = () => {
    const X = 122, Y = 152, u = 27, p = (x, y) => [X + x * u, Y - y * u], A = p(1, 4), B = p(4, 1);
    const F = x => Math.pow(4, x), G = x => Math.log(x) / Math.log(4);
    return cel(ejes(X, Y, 24, 300, 182, 12) + D(`M${X - 26} ${Y + 26}L${X + 132} ${Y - 132}`, 0, GR, 1.6, PUN) + curva(F, -2.6, 1.13, X, Y, u, u, CE) + curva(G, .3, 5.6, X, Y, u, u, VE) + gui(`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`, AM) + late(lleno(...A, CE), 2.2) + late(lleno(...B, VE), 2.7) + M(X - 10, A[1] + 6, '(1; 4)', 18, CE, 'end') + M(B[0] + 4, B[1] + 23, '(4; 1)', 18, VE) + M(56, Y - 18, 'f', 20, CE) + M(X + 158, Y - 46, 'f^{−1}', 20, VE) + M(X + 146, Y - 118, 'y = x', 18, GR, 'start'),
      'La función pasa por uno, cuatro y su inversa por cuatro, uno: son reflejo en la recta y igual a equis', 324, 188);
  };

  LAM.funexpo = () => {
    const X = 118, Y = 118, u = 25;
    return cel(ejes(X, Y, 20, 304, 182, 12) + D(`M${X - 56} ${Y + 56}L${X + 100} ${Y - 100}`, 0, GR, 1.6, PUN) + curva(x => Math.pow(2, x), -3.6, 2.02, X, Y, u, u, CE) + curva(x => Math.log2(x), .19, 6.6, X, Y, u, u, VE) + late(lleno(X, Y - u, CE), 2.2) + late(lleno(X + u, Y, VE), 2.6) + M(X - 10, Y - u - 8, '1', 17, CE, 'end') + M(X + u + 6, Y + 21, '1', 17, VE) + M(X + 32, 34, '2^{x}', 20, CE, 'end') + M(X + 154, Y - 36, 'log_{2} x', 20, VE) + M(X + 104, 26, 'y = x', 17, GR, 'start') + t(X + 40, Y + 44, 'nunca toca el eje y', 12.5, VE, 'start') + t(X - 44, Y + 20, 'nunca toca', 12.5, CE, 'end') + t(X - 44, Y + 35, 'el eje x', 12.5, CE, 'end'),
      'Dos a la equis pasa por cero, uno; el logaritmo en base dos pasa por uno, cero; son reflejo en y igual a equis', 316, 188);
  };
});
