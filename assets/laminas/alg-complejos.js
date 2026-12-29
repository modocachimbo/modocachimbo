/* Láminas de Álgebra · Números Complejos (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, ficha } = K, { capa, late, fle } = EJ;
  // Ejes: (ox, oy) = origen; a la izquierda, derecha, arriba y abajo hasta dónde llegan
  const ejes = (ox, oy, iz, de, ar, ab) => fle(ox - iz, oy, ox + de, oy, GR, 1.5) + fle(ox, oy + ab, ox, oy - ar, GR, 1.5) + t(ox + de - 2, oy + 15, 'Re', 12, GR, 'end') + t(ox + 8, oy - ar + 9, 'Im', 12, GR, 'start');
  const pun = (x, y, k, r) => C(x, y, r || 5, k, st('#0E1330', 1.2));
  const gui = (d, k) => D(d, 0, k || GR, 1.4, ' stroke-dasharray="4 3"');
  const rad = g => g * Math.PI / 180, pol = (ox, oy, r, g) => [ox + r * Math.cos(rad(g)), oy - r * Math.sin(rad(g))];
  // Arco de ángulo desde a hasta b grados, contra las agujas del reloj
  const arco = (ox, oy, r, a, b, k, w) => { const p = pol(ox, oy, r, a), q = pol(ox, oy, r, b); return D(`M${f1(p[0])} ${f1(p[1])}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${f1(q[0])} ${f1(q[1])}`, 0, k, w || 2); };
  const pta = (x, y, g, k, l) => `<g transform="translate(${f1(x)} ${f1(y)})rotate(${g})">${D(`M${l} 0L${-l * .6} ${-l * .75}V${l * .75}Z`, k)}</g>`;

  LAM.comejes = () => {
    const o = [70, 142], u = 36, p = [o[0] + 3 * u, o[1] - 2 * u]; let m = '';
    for (let i = 1; i < 5; i++) m += D(`M${o[0] + i * u} ${o[1] - 3}v6`, 0, GR, 1.3) + t(o[0] + i * u, o[1] + 16, i, 11.5, GR);
    for (let j = 1; j < 4; j++) m += D(`M${o[0] - 3} ${o[1] - j * u}h6`, 0, GR, 1.3) + t(o[0] - 8, o[1] - j * u + 4, j, 11.5, GR, 'end');
    return cel(fle(40, o[1], 260, o[1], GR, 1.5) + fle(o[0], 172, o[0], 14, GR, 1.5) + t(266, o[1] + 4, 'eje real', 12, GR, 'start') + t(80, 20, 'eje imaginario', 12, GR, 'start') + m + gui(`M${p[0]} ${o[1]}V${p[1]}H${o[0]}`) +
      D(`M${o[0]} ${o[1]}H${p[0]}`, 0, CE, 3) + D(`M${o[0]} ${o[1]}V${p[1]}`, 0, AM, 3) + late(pun(p[0], p[1], VE, 6), 2.4) + M(p[0] + 12, p[1] - 8, 'z = 3 + 2i', 20, VE, 'start') + t(o[0] + 1.5 * u, o[1] - 8, 'real: 3', 12.5, CE) + t(o[0] + 8, o[1] - u + 4, 'imaginaria: 2', 12.5, AM, 'start'),
      'El complejo tres más dos i es el punto que está tres a la derecha y dos hacia arriba', 322, 182);
  };

  // Ciclo de las potencias de i
  LAM.comciclo = () => {
    const X = 156, Y = 94, r = 58, P = [[0, '1', 'i^{4}', VE], [90, 'i', 'i^{1}', CE], [180, '−1', 'i^{2}', AM], [270, '−i', 'i^{3}', RS]];
    return cel(P.map(p => arco(X, Y, r, p[0] + 21, p[0] + 66, GR, 2) + (q => pta(q[0], q[1], -(p[0] + 66) - 90, GR, 6))(pol(X, Y, r, p[0] + 67))).join('') + P.map((p, i) => { const q = pol(X, Y, r, p[0]); return late(C(q[0], q[1], 19, p[3], st('#0E1330', 1.4)) + M(q[0], q[1] + 7, p[1], 20, OS), 2 + i * .25); }).join('') +
      [[X + r + 28, Y, 'i^{4}', 0, VE], [X + 50, Y - r, 'i^{1}', 1, CE], [X - r - 74, Y, 'i^{2}', 2, AM], [X + 34, Y + r + 4, 'i^{3}', 3, RS]].map(v => M(v[0], v[1], v[2], 18, v[4], 'start') + t(v[0], v[1] + 15, 'resto ' + v[3], 12, v[4], 'start')).join('') + t(X, Y - 2, 'por i', 12.5, GR) + t(X, Y + 13, 'cada vez', 12.5, GR),
      'Las potencias de i dan vueltas: i, menos uno, menos i y uno', 326, 188);
  };

  LAM.comsuma = () => {
    const o = [48, 158], u = 26, q = (a, b) => [o[0] + a * u, o[1] - b * u], z = q(4, 1), w = q(2, 3), s = q(6, 4), fl = (a, b, k, g) => fle(a[0], a[1], b[0], b[1], k, g || 2.6);
    return cel(ejes(o[0], o[1], 24, 226, 138, 18) + gui(`M${w[0]} ${w[1]}L${s[0]} ${s[1]}`, CE) + fl(o, w, AM, 1.6) + fl(o, z, CE) + fl(z, s, AM) + late(fl(o, s, VE, 3), 2.6) + M(z[0] - 8, z[1] + 22, '4 + i', 18, CE) + M(w[0] + 6, w[1] - 9, '2 + 3i', 18, AM) + M(s[0] + 8, s[1] + 4, '6 + 4i', 20, VE, 'start') + t(z[0] + 32, z[1] - 29, 'la segunda empieza', 12, AM, 'start') + t(z[0] + 32, z[1] - 15, 'donde acaba la primera', 12, AM, 'start'),
      'Cuatro más i, seguido de dos más tres i, llega a seis más cuatro i', 324, 186);
  };

  LAM.comgiro = () => {
    const X = 118, Y = 112, u = 26, a = [X + 3 * u, Y - u], b = [X - u, Y - 3 * u], c = [X - 3 * u, Y + u], r = u * Math.sqrt(10), g = Math.atan2(1, 3) * 180 / Math.PI;
    return cel(ejes(X, Y, 104, 116, 100, 60) + arco(X, Y, r * .62, g + 4, g + 82, NA, 2) + (q => pta(q[0], q[1], -(g + 82) - 90, NA, 6))(pol(X, Y, r * .62, g + 82)) + arco(X, Y, r * .62, g + 94, g + 172, NA, 2) + (q => pta(q[0], q[1], -(g + 172) - 90, NA, 6))(pol(X, Y, r * .62, g + 172)) +
      fle(X, Y, a[0], a[1], CE, 2.6) + fle(X, Y, b[0], b[1], AM, 2.6) + fle(X, Y, c[0], c[1], RS, 2.6) + M(a[0] + 6, a[1] - 6, '3 + i', 18, CE, 'start') + M(b[0] - 4, b[1] - 4, '−1 + 3i', 18, AM, 'end') + M(c[0] + 4, c[1] + 20, '−3 − i', 18, RS) + t(X + 62, Y - 58, '90°', 13, NA) + t(X - 60, Y - 30, '90°', 13, NA) +
      t(X + 128, 128, 'cada vez que', 12.5, GR, 'start') + t(X + 128, 144, 'multiplico por i', 12.5, GR, 'start'), 'Tres más i por i da menos uno más tres i; otra vez por i da menos tres menos i: gira noventa grados cada vez', 340, 184);
  };

  LAM.comconj = () => {
    const X = 156, Y = 92, a = 78, b = 50, L = (x, y, k) => fle(X, Y, X + x, Y + y, k, 2.4) + pun(X + x, Y + y, k);
    return cel(ejes(X, Y, 130, 136, 80, 78) + gui(`M${X + a} ${Y - b}V${Y + b}`) + gui(`M${X + a} ${Y - b}L${X - a} ${Y + b}`) + L(a, -b, CE) + L(a, b, VE) + L(-a, b, RS) + M(X + a + 10, Y - b + 2, 'z = 3 + 2i', 17, CE, 'start') + D(`M${X + a + 11} ${Y + b - 14}h9`, 0, VE, 1.6) + M(X + a + 10, Y + b + 4, 'z = 3 − 2i', 17, VE, 'start') + M(X - a - 6, Y + b + 24, '−z = −3 − 2i', 17, RS) + t(X + a + 12, Y + b + 22, 'conjugado', 12, VE, 'start') + t(X - a - 6, Y + b - 12, 'opuesto', 12, RS, 'end'),
      'El conjugado tres menos dos i es el reflejo de tres más dos i en el eje real; el opuesto es menos tres menos dos i', 330, 186);
  };

  LAM.commodulo = () => {
    const X = 62, Y = 154, u = 33, p = [X + 3 * u, Y - 4 * u];
    return cel(ejes(X, Y, 34, 160, 144, 18) + R(p[0] - 10, Y - 10, 10, 10, 0, 'none', st(GR, 1.3)) + D(`M${X} ${Y}L${p[0]} ${Y}V${p[1]}Z`, CE, 0, 0, ' fill-opacity=".16"') + D(`M${X} ${Y}H${p[0]}`, 0, CE, 3) + D(`M${p[0]} ${Y}V${p[1]}`, 0, AM, 3) + late(D(`M${X} ${Y}L${p[0]} ${p[1]}`, 0, VE, 3.2), 2.4) + pun(p[0], p[1], VE, 5) + M(X + 1.5 * u, Y + 20, '3', 19, CE) + M(p[0] + 12, Y - 2 * u + 6, '4', 19, AM) + M(X + 38, Y - 2 * u - 12, '|z|', 20, VE) +
      M(p[0] + 10, p[1] + 6, 'z = 3 + 4i', 18, BL, 'start') + M(206, 84, '|z|^{2} = 3^{2} + 4^{2}', 19, BL, 'start') + M(206, 116, '|z| = 5', 22, VE, 'start'), 'Triángulo rectángulo de catetos tres y cuatro: el módulo de tres más cuatro i es cinco', 336, 184);
  };

  LAM.comcirculo = () => {
    const X = 98, Y = 126, u = 19, c = [X, Y - 2 * u], q = pol(c[0], c[1], 3 * u, 25);
    return cel(ejes(X, Y, 78, 88, 116, 46) + C(c[0], c[1], 3 * u, CE, ' fill-opacity=".16"' + st(CE, 2.4)) + pun(c[0], c[1], AM) + D(`M${c[0]} ${c[1]}L${f1(q[0])} ${f1(q[1])}`, 0, VE, 2.6) + late(pun(q[0], q[1], VE), 2.4) + M(c[0] - 14, c[1] + 6, '2i', 18, AM, 'end') + M((c[0] + q[0]) / 2, (c[1] + q[1]) / 2 - 8, '3', 18, VE) + M(q[0] + 12, q[1] + 2, 'z', 20, VE, 'start') + M(206, 84, '|z − 2i| = 3', 21, BL, 'start') + t(206, 108, 'todos los puntos que', 12.5, GR, 'start') + t(206, 124, 'están a 3 de 2i', 12.5, GR, 'start'),
      'Circunferencia de centro dos i y radio tres', 332, 184);
  };

  LAM.comraiz = () => {
    const X = 118, Y = 104, u = 24, z = [X + 3 * u, Y - 4 * u + 6], w = [X + 2 * u * 1.1, Y - u * 1.1], v = [X - 2 * u * 1.1, Y + u * 1.1];
    return cel(ejes(X, Y, 100, 112, 96, 62) + fle(X, Y, z[0], z[1], GR, 1.8) + pun(z[0], z[1], CE) + late(fle(X, Y, w[0], w[1], VE, 2.8) + fle(X, Y, v[0], v[1], AM, 2.8), 2.4) + M(z[0] + 10, z[1] + 8, 'z = 3 + 4i', 18, CE, 'start') + M(w[0] + 8, w[1] + 8, '2 + i', 18, VE, 'start') + M(v[0] - 2, v[1] + 20, '−2 − i', 18, AM) +
      M(234, 136, '(2 + i)^{2} = z', 18, VE, 'start') + M(234, 162, '(−2 − i)^{2} = z', 18, AM, 'start'), 'Las raíces cuadradas de tres más cuatro i son dos más i y menos dos menos i, opuestas entre sí', 350, 180);
  };

  LAM.compolar = () => {
    const X = 58, Y = 150, r = 138, g = 40, p = pol(X, Y, r, g);
    return cel(ejes(X, Y, 32, 156, 128, 22) + gui(`M${f1(p[0])} ${Y}V${f1(p[1])}`) + arco(X, Y, 38, 0, g, AM, 2.4) + (q => pta(q[0], q[1], -g - 90, AM, 6))(pol(X, Y, 38, g - 4)) + late(D(`M${X} ${Y}L${f1(p[0])} ${f1(p[1])}`, 0, VE, 3), 2.4) + pun(p[0], p[1], CE) + M(X + 54, Y - 14, 'θ', 20, AM) + M(X + 46, Y - 60, 'r', 21, VE) + M(p[0] + 10, p[1] + 2, 'z', 21, CE, 'start') + M(X + 74, Y + 20, 'r cos θ', 16, CE) + M(p[0] + 8, Y - 38, 'r sen θ', 16, CE, 'start') +
      M(232, 62, 'z = r cis θ', 20, BL, 'start') + t(232, 90, 'r: distancia', 12.5, VE, 'start') + t(232, 108, 'θ: ángulo', 12.5, AM, 'start'), 'Un complejo se ubica con su distancia al origen, erre, y su ángulo, theta', 338, 184);
  };
  LAM.ejcompolar = () => {
    const X = 166, Y = 142, u = 58, p = [X - u, Y - u * Math.sqrt(3)];
    return cel(ejes(X, Y, 140, 120, 128, 26) + capa(1, gui(`M${p[0]} ${Y}V${f1(p[1])}H${X}`) + pun(p[0], p[1], CE) + M(p[0], Y + 20, '−1', 18, CE) + K.raiz(X + 8, p[1] + 14, 18, 14, CE) + M(X + 21, p[1] + 11, '3', 18, CE)) + capa(2, D(`M${X} ${Y}L${p[0]} ${f1(p[1])}`, 0, VE, 3) + M(X - 18, Y - 58, '2', 21, VE)) +
      capa(3, arco(X, Y, 24, 120, 180, GR, 2) + t(X - 36, Y - 10, '60°', 12.5, GR) + arco(X, Y, 36, 0, 120, AM, 2.4) + t(X + 48, Y - 28, '120°', 14, AM)) + capa(4, M(X + 44, 66, '2 cis 120°', 18, VE, 'start')), 'Punto menos uno más raíz de tres i: módulo dos y ángulo de ciento veinte grados', 308, 182);
  };

  // Raíces sextas de 1: hexágono
  LAM.comhexa = () => {
    const X = 112, Y = 92, r = 64, P = [0, 60, 120, 180, 240, 300].map(g => pol(X, Y, r, g));
    return cel(ejes(X, Y, 94, 104, 86, 84) + C(X, Y, r, 'none', st(GR, 1.3) + ' stroke-dasharray="4 3"') + D('M' + P.map(p => p.map(f1).join(' ')).join('L') + 'Z', CE, CE, 2.4, ' fill-opacity=".2"') + D(`M${X} ${Y}L${f1(P[1][0])} ${f1(P[1][1])}`, 0, AM, 2) + arco(X, Y, 22, 0, 60, AM, 2) + t(X + 34, Y - 12, '60°', 12.5, AM) + P.map((p, i) => late(pun(p[0], p[1], i ? VE : AM), 2 + i * .15)).join('') + M(P[0][0] + 10, Y - 8, '1', 18, AM, 'start') +
      M(228, 74, 'w^{6} = 1', 21, BL, 'start') + t(228, 100, '6 raíces:', 12.5, GR, 'start') + t(228, 116, '360° ÷ 6 = 60°', 12.5, AM, 'start') + t(228, 132, 'entre una y otra', 12.5, GR, 'start'), 'Las seis raíces sextas de uno forman un hexágono regular', 336, 184);
  };
  LAM.ejcomraices = () => {
    const X = 118, Y = 92, r = 62, P = [0, 120, 240].map(g => pol(X, Y, r, g));
    return cel(ejes(X, Y, 88, 100, 84, 82) + capa(1, C(X, Y, r, 'none', st(CE, 2) + ' stroke-dasharray="5 3"') + D(`M${X} ${Y}H${X + r}`, 0, CE, 2.6) + M(X + 24, Y + 17, '2', 17, CE)) + capa(2, D(`M${X} ${Y}L${f1(P[1][0])} ${f1(P[1][1])}`, 0, AM, 2) + arco(X, Y, 20, 0, 120, AM, 2.4) + t(X + 38, Y - 58, '120°', 12.5, AM, 'start')) +
      capa(3, P.map((p, i) => pun(p[0], p[1], VE) + t(p[0] + [9, -10, -10][i], p[1] + [-8, 2, 10][i], ['0°', '120°', '240°'][i], 13, VE, i ? 'end' : 'start')).join('')) + capa(4, D('M' + P.map(p => p.map(f1).join(' ')).join('L') + 'Z', VE, VE, 2.4, ' fill-opacity=".16"') + t(218, 146, 'triángulo', 12.5, VE, 'start') + t(218, 161, 'equilátero', 12.5, VE, 'start')), 'Las raíces cúbicas de ocho están a distancia dos, en cero, ciento veinte y doscientos cuarenta grados', 304, 182);
  };
});
