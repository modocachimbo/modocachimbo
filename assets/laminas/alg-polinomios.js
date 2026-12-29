/* Láminas de Álgebra · Polinomios (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, G, L, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, lam, ficha } = K, { capa, late, pas, fle } = EJ;
  // Bolita que recorre el camino `d` en `s` segundos, a paso de los tiempos kt (posiciones kp)
  const rueda = (d, s, kt, kp) => `<circle class="mv" r="5" fill="${AM}"><animateMotion path="${d}" dur="${s}s" repeatCount="indefinite" calcMode="linear" keyTimes="${kt}" keyPoints="${kp}"/></circle>`;

  // Partes de un término: −5x³y²
  LAM.polpartes = N => lam(
    M(122, 150, '−5', 86, CE) + M(212, 150, 'x', 86, VE) + M(252, 104, '3', 46, AM) + M(302, 150, 'y', 86, VE) + M(342, 104, '2', 46, AM) +
    L(N, 0, 74, 206, 112, 160) + D('M212 164V180H302V170', 0, VE, 1.8) + L(N, 1, 257, 212, 257, 182) + D('M252 62V52H342V62', 0, AM, 1.8) + L(N, 2, 297, 24, 297, 50),
    236, 'El término menos cinco equis al cubo ye al cuadrado, con su coeficiente, sus variables y sus exponentes');

  // Términos semejantes como piezas: cuadrados x² y barras x
  LAM.polfichas = () => {
    const q = (x, y) => R(x, y, 34, 34, 4, CE) + M(x + 17, y + 23, 'x^{2}', 16, OS), b = (x, y) => R(x, y, 13, 34, 3, AM) + M(x + 6.5, y + 22, 'x', 14, OS), sg = (x, y, s) => M(x, y, s, 22, BL);
    return cel(
      t(16, 24, 'Cada pieza con las de su forma', 12.5, BL, 'start') +
      q(16, 38) + q(54, 38) + b(98, 38) + sg(128, 62, '+') + q(146, 38) + b(190, 38) + b(207, 38) +
      M(16, 98, '2x^{2} + x', 18, GR, 'start') + M(146, 98, 'x^{2} + 2x', 18, GR, 'start') + fle(118, 108, 118, 128, VE, 2) +
      late(q(16, 138) + q(54, 138) + q(92, 138), 2.4) + sg(140, 162, '+') + b(156, 138) + b(173, 138) + b(190, 138) + M(212, 163, '= 3x^{2} + 3x', 17.5, VE, 'start'),
      'Piezas de equis al cuadrado se juntan entre sí y piezas de equis entre sí: tres equis al cuadrado más tres equis', 312, 186);
  };

  // (x + 3)(x + 2) como área de un rectángulo
  LAM.polrect = () => {
    const X = 58, Y = 48, a = 84, b3 = 60, b2 = 44;
    const c = (x, y, w, h, k, e) => R(x, y, w, h, 0, k, st('#0E1330', 1.6)) + M(x + w / 2, y + h / 2 + 7, e, 20, OS);
    return cel(c(X, Y, a, a - 14, CE, 'x^{2}') + c(X + a, Y, b3, a - 14, AM, '3x') + c(X, Y + a - 14, a, b2, AM, '2x') + c(X + a, Y + a - 14, b3, b2, VE, '6') +
      M(X + a / 2, 38, 'x', 20, BL) + M(X + a + b3 / 2, 38, '3', 20, BL) + M(X + a, 36, '+', 16, GR) + M(40, Y + 41, 'x', 20, BL) + M(40, Y + 100, '2', 20, BL) + M(40, Y + 76, '+', 16, GR) +
      M(218, 66, '(x + 3)(x + 2)', 18, BL, 'start') + M(218, 98, '= x^{2} + 3x + 2x + 6', 17, GR, 'start') + M(218, 130, '= x^{2} + 5x + 6', 19, VE, 'start') + t(146, 184, '4 productos: cada uno es un pedazo del área', 12, GR),
      'Rectángulo de lados equis más tres y equis más dos, partido en equis al cuadrado, tres equis, dos equis y seis', 372, 196);
  };

  // Grados: se suman los exponentes de cada término y manda la mayor suma
  LAM.polgrados = () => {
    const F = [['2x^{5}y^{2}', '5 + 2', '7'], ['x^{3}y^{6}', '3 + 6', '9'], ['4xy^{4}', '1 + 4', '5']];
    return cel(M(150, 28, 'P(x, y) = 2x^{5}y^{2} − x^{3}y^{6} + 4xy^{4}', 17, BL) +
      F.map((f, i) => { const y = 44 + i * 36, g = i === 1; return ficha(14, y, 196, 30, g ? VE : '#4A568F') + M(62, y + 22, f[0], 18, BL) + fle(98, y + 15, 114, y + 15, GR, 1.5) + M(150, y + 21, f[1], 17, GR) + M(190, y + 22, f[2], 20, g ? VE : BL); }).join('') +
      late(C(190, 95, 13, 'none', st(VE, 1.6)), 2.2) + fle(214, 95, 230, 95, VE, 2) + pas(264, 95, 'GA = 9', VE, 13) +
      M(18, 179, 'x^{5}', 18, CE, 'start') + fle(42, 173, 58, 173, CE, 1.8) + pas(94, 173, 'GRx = 5', CE, 12) + M(166, 179, 'y^{6}', 18, RS, 'start') + fle(190, 173, 206, 173, RS, 1.8) + pas(242, 173, 'GRy = 6', RS, 12),
      'En cada término se suman los exponentes: siete, nueve y cinco; el grado absoluto es nueve; el relativo a equis es cinco y el relativo a ye es seis', 306, 194);
  };

  // Máquina: entra 3, sale P(3) = 10
  const maq = (x, y, w, n, e, c) => R(x, y, w, 70, 12, '#1D2656', st(c, 2) + ' data-papel="#EEF3FF"') + D(`M${x - 12} ${y + 24}h12v22h-12M${x + w + 12} ${y + 24}h-12v22h12`, 0, c, 2) + t(x + w / 2, y - 9, n, 12.5, c) + M(x + w / 2, y + 43, e, 21, BL);
  LAM.polmaquina = () => cel(
    maq(94, 56, 112, 'regla de P', 'x^{2} + 1', CE) + M(34, 99, '3', 34, AM) + fle(48, 91, 76, 91, AM, 2) + fle(224, 91, 250, 91, VE, 2) + M(272, 101, '10', 32, VE) +
    t(34, 128, 'entra', 12, GR) + t(272, 128, 'sale', 12, GR) + M(150, 160, '3^{2} + 1 = 10', 20, BL) + t(150, 24, 'cambia x por 3', 12.5, AM) +
    rueda('M48 91H250', 4, '0;.3;.5;.8;1', '0;.23;.62;1;1'),
    'Una máquina con la regla equis al cuadrado más uno: entra tres y sale diez', 304, 178);

  // Composición: 2 → Q → 5 → P → 10
  LAM.polcadena = () => cel(
    M(20, 99, '2', 28, AM) + fle(30, 91, 48, 91, AM, 2) + maq(64, 56, 74, 'primero Q', 'x + 3', RS) + M(172, 81, '5', 24, BL) + fle(154, 91, 190, 91, NA, 2) + maq(206, 56, 74, 'después P', '2x', CE) + fle(296, 91, 312, 91, VE, 2) + M(332, 100, '10', 26, VE) +
    M(176, 166, 'P(Q(2)) = P(5) = 10', 20, BL) + rueda('M30 91H312', 5, '0;.22;.45;.6;.85;1', '0;.25;.5;.62;1;1'),
    'El dos entra en Q y sale cinco; el cinco entra en P y sale diez', 352, 184);

  // Completo: ningún escalón falta; de grado 3 hay 4 términos
  LAM.polescalon = () => {
    const P = [['x^{3}', '3', CE], ['4x^{2}', '2', CE], ['−5x', '1', CE], ['+7', '0', AM]];
    return cel(P.map((p, i) => { const x = 18 + i * 56, y = 46 + i * 24; return R(x, y, 52, 146 - y, 5, '#1D2656', st(p[2], 1.6) + ' data-papel="#EEF3FF"') + M(x + 26, y - 8, p[0], 19, p[2]) + M(x + 26, 138, p[1], 17, BL); }).join('') +
      t(130, 164, 'exponentes: del 3 al 0, sin saltos', 12, GR) + M(262, 74, '3 + 1', 21, BL, 'start') + t(262, 96, '= 4 términos', 13, VE, 'start') + late(C(212, 133, 12, 'none', st(AM, 1.6)), 2.2) + t(246, 128, 'el cero', 11.5, AM, 'start') + t(246, 142, 'también cuenta', 11.5, AM, 'start'),
      'Escalones con los exponentes tres, dos, uno y cero: un polinomio completo de grado tres tiene cuatro términos', 346, 178);
  };

  // Idénticos: cada coeficiente con su pareja
  LAM.polparejas = () => {
    const X = [58, 150, 242], F = [['a', 'x^{2}', '3', CE], ['b', 'x', '5', AM], ['c', '', '8', RS]];
    const par = (x, y, c, v, k) => R(x - (v ? 26 : 13), y - 23, 26, 32, 7, k) + M(x - (v ? 13 : 0), y, c, 22, OS) + (v ? M(x + 4, y, v, 22, BL, 'start') : '');
    return cel(F.map((f, i) => par(X[i], 56, f[0], f[1], f[3]) + par(X[i], 128, f[2], f[1], f[3]) + late(D(`M${X[i] - (f[1] ? 13 : 0)} 70V100`, 0, f[3], 2.4), 2 + i * .3)).join('') + [104, 200].map(x => M(x + 2, 56, '+', 20, GR) + M(x + 2, 128, '+', 20, GR)).join('') + M(20, 94, '≡', 24, GR) +
      M(150, 172, 'a = 3   b = 5   c = 8', 20, VE) + t(150, 20, 'cada coeficiente con su pareja', 12.5, BL),
      'Dos polinomios idénticos: el coeficiente de equis al cuadrado, el de equis y el término independiente son iguales', 306, 188);
  };

  // ---- Ejemplo con dibujo por pasos: h(t) = −5t² + 20t
  LAM.ejpolpelota = () => {
    const x = s => f1(40 + s * 56), y = h => f1(150 - h * 5.2), c = `M${x(0)} ${y(0)}Q${x(2)} ${y(40)} ${x(4)} ${y(0)}`;
    return cel(D('M40 22V150H296', 0, GR, 1.8) + [0, 1, 2, 3, 4].map(s => D(`M${x(s)} 147v6`, 0, GR, 1.4) + t(x(s), 167, s + ' s', 12, GR)).join('') + t(48, 24, 'altura', 11.5, GR, 'start') +
      D(c, 0, CE, 2.2, ' stroke-dasharray="5 4"') + D(`M${x(2)} ${y(20)}V150`, 0, '#4A568F', 1.4, ' stroke-dasharray="3 4"') + t(x(2) + 6, 98, '20 m', 12.5, CE, 'start') +
      rueda(c, 5, '0;.08;.8;1', '0;0;1;1') +
      capa(1, D(`M40 150H${x(4)}`, 0, AM, 3) + t(x(3) - 22, 141, 'h = 0', 12.5, AM)) + capa(3, C(x(0), 150, 6, VE) + C(x(4), 150, 6, VE)) + capa(4, pas(282, 122, '4 s', VE, 13)),
      'Recorrido de la pelota: sube hasta veinte metros a los dos segundos y cae al suelo a los cuatro', 306, 178);
  };
});
