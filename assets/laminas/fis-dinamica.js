/* Láminas de Física · Dinámica y gravitación (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, pasto, bola, bloque, auto, gente, polea, cuerda, mueve, gira, hoja, celda, f1, pizarra, late, GU, tt, sombra, med, medv, tray, reloj, plano: ejesp, ej, mc, mcv, capa, pas, tx, CE, YA, V2 } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);

  LAM.segundaley = function (N, _h, k) {
    const w = 160, h = 130, a = [1, 2, .5][k]; let s = panel(w, h, '#22306B') + malla(w, h, 16) + suelo(6, 154, 92);
    s += mueve((k === 2 ? bloque(0, 91, 30, 24, 'ma', 'm', 13) + bloque(0, 65, 30, 24, 'ma', 'm', 13) : bloque(0, 91, 30, 24, 'ma', 'm', 13)) + F(33, 79, k === 1 ? 78 : 56, 79, AM, 5) + (k === 1 ? '' : ''), q => [8 + 46 * a * q * q * (k === 1 ? .7 : 1), 0], 3, 24, .35);
    s += pil(36, 20, k === 1 ? '2F' : 'F', AM, 13) + pil(80, 114, k === 0 ? 'a' : k === 1 ? '2a' : 'a/2', RO, 14) + F(104, 114, 104 + 16 * a + 8, 114, RO, 5) + pil(118, 20, k === 2 ? '2m' : 'm', NA, 13);
    return celda(s, w, h, N[k]);
  };
  LAM.segundaley.rejilla = 3;

  LAM.ascensor = function (N, _h, k) {
    const w = 160, h = 200, c = [NA, AZ, VE, RJ][k], kg = ['72', '60', '48', '0'][k]; let s = panel(w, h, '#1C2350', '#0E1130') + D('M22 0V200M138 0V200', 0, '#3B4580', 5) + raya('M30 0V200M130 0V200', '#3B4580', 2, '10 10');
    const cab = (k < 3 ? D('M80 -60V0', 0, '#C9D3F5', 3) : D('M80 -10q6 -8 -2 -14q-6 -6 4 -12', 0, '#C9D3F5', 3)) + R(40, 0, 80, 116, 6, '#4A5696', st('#C9D3F5', 3)) + R(46, 6, 68, 104, 4, '#DDE6FF') + R(58, 100, 44, 9, 2, '#2B3352', st(OS, 1.4)) + G(`translate(80 ${k === 3 ? 95 : 100})`, gente(0, 0, k === 3 ? .82 : .92, AZ, k === 3 ? 'a' : '')) + pil(80, 20, kg + ' kg', c, 11);
    s += mueve(cab, q => [0, [58 - 18 * q * q, 50 - 0 * q, 38 + 18 * q * q, 34 + 40 * q * q][k]], 2.6, 16, .3);
    s += (k === 0 ? F(18, 120, 18, 70, RO, 5) : k === 1 ? '' : F(18, 70, 18, k === 3 ? 140 : 114, RO, 5)) + V(18, k === 0 ? 62 : 58, 'a', k === 1 ? 'transparent' : RO, 15) + (k === 1 ? pil(80, 184, 'a = 0', RO, 12) : '') + D('M0 0', 0, OS, 1);
    return celda(s, w, h, N[k]);
  };
  LAM.ascensor.rejilla = 4;

  // polea que gira lo mismo que avanza la cuerda (d = recorrido, sg = 1 horario, -1 antihorario) y recorte para que la cuerda termine en la polea
  const rueda = (x, y, r, d, sg, t, n, s0) => { const a = q => f1(sg * d * q * q / r * 180 / Math.PI) + ` ${x} ${y}`; return `<g transform="rotate(${a(s0)})">${polea(x, y, r)}<animateTransform attributeName="transform" type="rotate" values="${Array.from({ length: n + 1 }, (_, i) => a(i / n)).join(';')}" dur="${t}s" begin="0s" repeatCount="indefinite"/></g>`; };
  const corta = (id, x, y, w, h, s) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`;
  LAM.sistemas = function (N, _h, k) {
    const w = 160, h = 150, t = 3; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350'][k]) + malla(w, h, 16);
    if (k === 0) s += suelo(6, 154, 110) + mueve(F(0, 88, 28, 88, AM, 5) + bloque(32, 109, 38, 40, 'na', 'm_1', 15) + bloque(70, 109, 28, 30, 'az', 'm_2', 14), q => [6 + 40 * q * q, 0], t, 24, .2) + V(18, 66, 'F', AM, 15) + F(104, 34, 138, 34, RO, 4.5) + V(92, 40, 'a', RO, 14);
    if (k === 1) s += techo(44, 116, 12) + D('M80 12V34', 0, '#C9D3F5', 4) + corta('fdA', 0, 34, 160, 116, mueve(cuerda('M62 -60V64') + bloque(47, 94, 30, 30, 'na', 'm_1', 14), q => [0, 34 * q * q], t, 24, .3) + mueve(cuerda('M98 -60V98') + bloque(87, 122, 22, 24, 'az', 'm_2', 12), q => [0, -34 * q * q], t, 24, .3)) + rueda(80, 34, 18, 34, -1, t, 24, .3) + cuerda('M62 34A18 18 0 0 1 98 34') + F(26, 68, 26, 104, RO, 4.5) + F(136, 104, 136, 68, RO, 4.5) + V(26, 58, 'a', RO, 13) + V(136, 122, 'a', RO, 13);
    if (k === 2) s += D('M4 72H112V84H4Z', '#8A5A2E', '#3A1F08', 2) + D('M20 84V148M96 84V148', 0, '#5A3310', 7) + D('M108 78L124 69', 0, '#C9D3F5', 5) + corta('fdB', 0, 40, 124, 40, mueve(cuerda('M36 59H190') + bloque(0, 71, 30, 25, 'na', 'm_1', 13), q => [6 + 30 * q * q, 0], t, 24, .2)) + corta('fdC', 112, 69, 48, 81, mueve(cuerda('M134 -40V92') + bloque(122, 114, 24, 22, 'az', 'm_2', 12), q => [0, 30 * q * q], t, 24, .2)) + rueda(124, 69, 10, 30, 1, t, 24, .2) + cuerda('M124 59A10 10 0 0 1 134 69') + F(40, 26, 74, 26, RO, 4.5) + V(28, 32, 'a', RO, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.sistemas.rejilla = 3;

  LAM.planodin = function (N, _h, k) {
    const w = 210, h = 150, a = 30, y = 132, x = 16, b = 180, L0 = 178; let s = panel(w, h, k ? '#4A2350' : '#22306B') + malla(w, h, 18) + D(`M${x} ${y}H${x + b}V${f1(y - b * Math.tan(a * Math.PI / 180))}Z`, '#3B4C8F', '#C9D3F5', 3);
    if (k) s += G(`translate(${x} ${y}) rotate(${-a})`, D(Array.from({ length: 20 }, (_, i) => `M${4 + i * 10} -1l5 -4l5 4`).join(''), 0, '#FFB9D8', 1.8));
    s += G(`translate(${x} ${y}) rotate(${-a})`, mueve(bloque(-18, k ? -4 : -1, 36, 26, k ? 'na' : 'az', 'm', 14) + F(-20, -16, -58, -16, RO, 5) + (k ? F(20, -10, 44, -10, RJ, 5) : ''), q => [L0 - (k ? 58 : 100) * q * q, 0], 2.8, 24, .5));
    s += arco(x, y, 34, 0, a, AM) + M(x + 46, y - 7, 'θ', 14, AM) + pil(62, 24, k ? 'baja más lento' : 'sin fricción', k ? RJ : VE, 12) + V(30, 66, 'a', RO, 15) + (k ? V(180, 30, 'f', RJ, 15) : '');
    return celda(s, w, h, N[k]);
  };
  LAM.planodin.rejilla = 2;

  LAM.centripeta = function (N, _h, k) {
    const w = 160, h = 130; let s;
    if (k === 0) s = panel(w, h, '#2F7A3C', '#14431F') + D('M-10 118A92 92 0 0 1 170 118', 0, '#2B3048', 34) + D('M-10 118A92 92 0 0 1 170 118', 0, '#FFE48A', 2, ' stroke-dasharray="10 9"') + G('translate(80 34)', R(-19, -11, 38, 22, 7, '#FF5A4F', st(OS, 2)) + R(-6, -8, 14, 16, 3, '#CDEFFF', st(OS, 1.2)) + R(-15, -14, 9, 4, 1, OS) + R(7, -14, 9, 4, 1, OS) + R(-15, 10, 9, 4, 1, OS) + R(7, 10, 9, 4, 1, OS)) + F(80, 48, 80, 92, RJ, 5) + V(98, 88, 'f', RJ, 15) + F(100, 34, 134, 34, AZ, 4.5) + V(146, 52, 'v', AZ, 14) + C(80, 118, 4, '#fff');
    if (k === 1) s = panel(w, h, '#1C4560') + malla(w, h, 16) + C(80, 72, 46, 'none', st('#8FA3D9', 2, ' stroke-dasharray="5 5"')) + gira(D('M80 72V34', 0, '#F0D9A8', 2.6) + D('M70 16H90L87 36H73Z', '#2E9BDC', OS, 2) + D('M71 24H89L87 36H73Z', '#9FD8FF'), 80, 72, 3.2) + C(80, 72, 5, '#E8B48A', st(OS, 2)) + F(40, 20, 40, 54, VE, 4.5) + V(24, 46, 'P', VE, 14) + F(120, 20, 120, 46, NA, 4.5) + V(136, 42, 'T', NA, 14);
    if (k === 2) s = panel(w, h, '#2C5C9E', '#173566') + D('M0 112Q80 26 160 112V130H0Z', '#5B688F', '#C9D3F5', 3) + D('M26 130Q80 62 134 130Z', '#2E8FD0') + auto(80, 68, .62, 'rj', .7) + F(66, 56, 66, 112, VE, 5) + F(94, 44, 94, 14, MO, 5) + V(48, 106, 'P', VE, 14) + V(112, 26, 'N', MO, 14);
    if (k === 3) s = panel(w, h, '#2C5C9E', '#173566') + D('M0 40Q80 144 160 40V130H0Z', '#2E7A34', '#7BE03A', 3) + auto(80, 91, .62, 'az', .7) + F(66, 82, 66, 116, VE, 5) + F(94, 64, 94, 12, MO, 5) + V(48, 116, 'P', VE, 14) + V(112, 26, 'N', MO, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.centripeta.rejilla = 4;

  LAM.gravita = function (N) {
    const X = 118, Y = 118, tierra = r => C(X, Y, r, '#1C7FD0', st('#0E3F66', 2.4)) + D(`M${X - 30} ${Y - 26}q14 -16 30 -8q10 8 -2 16q2 14 -12 16q-20 -2 -16 -24ZM${X + 10} ${Y + 4}q18 -6 22 8q-4 18 -16 20q-10 -12 -6 -28ZM${X - 22} ${Y + 26}q10 -2 12 8q-8 8 -12 -8Z`, '#5DB82A', '#22560C', 1.4) + E(X - 18, Y - 26, 16, 8, '#fff', ' opacity=".25"'), luna = (x, y, r) => C(x, y, r, '#D5DCEC', st('#6A7698', 2)) + C(x - r * .3, y - r * .2, r * .22, '#A9B4D6') + C(x + r * .3, y + r * .3, r * .16, '#A9B4D6');
    let s = panel(440, 380, '#14183C', '#080A1C') + Array.from({ length: 46 }, (_, i) => C(i * 97 % 437, i * 61 % 377, i % 3 * .5 + .7, '#fff', ' opacity=".7"')).join('');
    s += tierra(48) + luna(338, 118, 22) + F(168, 118, 226, 118, AM, 6) + F(314, 118, 256, 118, AM, 6) + V(196, 102, 'F', AM, 17) + V(286, 102, 'F', AM, 17) + raya('M118 118V188M338 118V188', '#fff', 1.6) + cota(118, 182, 338, 182, '') + pil(228, 182, 'd', AZ, 15, 28) + M(118, 60, 'm_1', 16) + M(338, 84, 'm_2', 16);
    s += D('M20 214H420', 0, '#2B3368', 2) + [[40, 100, 'F', 5.5], [260, 150, 'F/4', 2.6]].map((q, i) => bola(q[0], 290, 14, 'na') + bola(q[0] + q[1], 290, 14, 'az') + F(q[0] + 16, 290, q[0] + 16 + (i ? 14 : 32), 290, AM, q[3]) + F(q[0] + q[1] - 16, 290, q[0] + q[1] - 16 - (i ? 14 : 32), 290, AM, q[3]) + cota(q[0], 322, q[0] + q[1], 322, '') + pil(q[0] + q[1] / 2, 322, i ? '2d' : 'd', AZ, 13) + pil(q[0] + q[1] / 2, 258, q[2], AM, 14)).join('');
    s += '<g>' + E(X, Y, 92, 78, 'none', st('#8FA3D9', 1.6, ' stroke-dasharray="4 6"')) + mueve(R(-7, -5, 14, 10, 2, '#FFE48A', st(OS, 1.6)) + R(-20, -4, 11, 8, 1, '#2E9BDC', st(OS, 1.2)) + R(9, -4, 11, 8, 1, '#2E9BDC', st(OS, 1.2)), q => [X + 92 * Math.cos(q * 2 * Math.PI + 2.4), Y - 78 * Math.sin(q * 2 * Math.PI + 2.4)], 7, 32) + '</g>';
    s += L(N, 0, 236, 30, 212, 118) + L(N, 1, 346, 212, 300, 182) + L(N, 2, 330, 358, 378, 322) + L(N, 3, 66, 224, 74, 187);
    return hoja(s, 380, 'Gravitación universal');
  };

  const rampa = (x, y, b, a, l, h) => D(`M${x} ${y}H${x + b}V${f1(y - b * Math.tan(a * Math.PI / 180))}Z`, '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + G(`translate(${f1(x + l * cs(a))} ${f1(y - l * sn(a))}) rotate(${-a})`, h);
  const planeta = (x, y, r) => C(x, y, r, '#1C7FD0', st('#0E3F66', 2.4)) + G(`translate(${x} ${y}) scale(${f1(r / 48)})`, D('M-30 -26q14 -16 30 -8q10 8 -2 16q2 14 -12 16q-20 -2 -16 -24ZM10 4q18 -6 22 8q-4 18 -16 20q-10 -12 -6 -28ZM-22 26q10 -2 12 8q-8 8 -12 -8Z', '#5DB82A', '#22560C', 1.4));
  const sat = R(-5, -4, 10, 8, 2, '#FFE48A', st(OS, 1.4)) + R(-15, -3, 8, 6, 1, '#2E9BDC', st(OS, 1)) + R(7, -3, 8, 6, 1, '#2E9BDC', st(OS, 1));
  const sol = (x, y, r) => C(x, y, r, '#FFB52E', st('#8A5A00', 2)) + late(C(x, y, r + 4, 'none', st('#FFD97A', 2)));
  const cubeta = (x, y, a) => G(`translate(${x} ${y}) rotate(${a || 0})`, D('M-12 -10H12L8 10H-8Z', '#2E9BDC', OS, 1.8) + D('M-11 -4H11L8 10H-8Z', '#9FD8FF'));

  LAM.juntoatado = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h) + suelo(0, w, 100);
    const c = k ? bloque(20, 99, 34, 28, 'na', 'B', 14) + D('M61 84H102', 0, '#F0D9A8', 3.4) + bloque(102, 99, 44, 36, 'az', 'A', 15) + F(154, 78, 188, 78, AM, 5) + F(58, 76, 78, 76, RO, 4.6) + F(104, 76, 84, 76, RO, 4.6) : F(10, 78, 42, 78, AM, 5) + bloque(46, 99, 48, 40, 'az', 'A', 15) + bloque(94, 99, 34, 28, 'na', 'B', 14);
    s += mueve(c, q => [18 * q * q, 0], 3, 16, 0) + (k ? V(182, 62, 'F', AM, 15) + V(84, 58, 'T', RO, 15) : V(24, 62, 'F', AM, 15) + F(120, 48, 156, 48, RO, 5) + V(170, 54, 'R', RO, 15) + tt(118, 32, 'A empuja a B', 12, RO));
    return celda(s, w, h, N[k]);
  };
  LAM.juntoatado.rejilla = 2;

  LAM.planosube = function (N, _h, k) {
    const w = 210, h = 150; let s = pizarra(w, h);
    if (!k) s += rampa(14, 134, 176, 30, 0, mueve(bloque(-16, 0, 32, 24, 'az', 'm', 13) + F(-20, -5, -52, -5, RJ, 5) + F(-20, -18, -60, -18, VE, 5), q => { const z = Math.min(1, q * 1.2); return [62 + 84 * (2 * z - z * z), 0]; }, 3, 24, .5)) + V(34, 76, 'v', AZ, 15) + F(44, 80, 76, 62, AZ, 5) + arco(14, 134, 32, 0, 30, AM, 'θ', 12) + tt(150, 24, 'frenan juntos', 12, RJ);
    else s += rampa(10, 138, 140, 30, 78, bloque(-15, 0, 30, 22, 'az', 'm_1', 11)) + D('M94 80L148 49', 0, '#F0D9A8', 3) + D('M166 52V92', 0, '#F0D9A8', 3) + D('M150 57L157 53', 0, '#C9D3F5', 5) + polea(157, 50, 10) + bloque(152, 120, 28, 28, 'na', 'm_2', 11) + F(166, 124, 166, 146, VE, 5) + arco(10, 138, 28, 0, 30, AM, 'θ', 12);
    return celda(s, w, h, N[k]);
  };
  LAM.planosube.rejilla = 2;

  LAM.girohoriz = function (N, _h, k) {
    const w = 160, h = 140; let s = pizarra(w, h);
    const carro = (x, y) => G(`translate(${x} ${y})`, R(-15, -20, 30, 15, 5, '#E23F35', st(OS, 1.8)) + D('M-10 -20L-7 -31H7L10 -20Z', '#CDEFFF', OS, 1.6) + R(-15, -7, 8, 8, 2, OS) + R(7, -7, 8, 8, 2, OS));
    if (k === 0) s += D('M0 92H160', 0, '#8FA0D0', 3) + carro(104, 91) + F(104, 98, 58, 98, RJ, 5) + F(104, 76, 104, 118, VE, 5) + F(112, 91, 112, 40, MO, 5) + V(48, 112, 'f', RJ, 14) + V(126, 50, 'N', MO, 14) + V(120, 126, 'P', VE, 14) + D('M20 96V30', 0, GU, 1.6, ' stroke-dasharray="4 4"') + tt(22, 24, 'centro', 11);
    if (k === 1) s += D('M20 114H150V62Z', '#26305F', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + G('translate(98 83) rotate(-22)', carro(0, 0) + F(0, -14, 0, -66, MO, 5)) + F(92, 68, 92, 110, VE, 5) + F(92, 68, 72, 68, AM, .1 + 4) + V(56, 26, 'N', MO, 14) + V(78, 112, 'P', VE, 14) + arco(20, 114, 34, 0, 22, AM, 'θ', 12);
    if (k === 2) s += raya('M80 14V104', GU, 1.6) + E(80, 104, 46, 13, 'none', st('#8FA0D0', 2, ' stroke-dasharray="5 5"')) + `<g>${[0]}</g>`.replace('0', '') + D('M80 14L126 104', 0, '#F0D9A8', 3) + bola(126, 104, 9, 'na') + F(126, 104, 104, 61, NA, 5) + F(126, 104, 126, 136, VE, 5) + V(126, 66, 'T', NA, 14) + V(144, 132, 'P', VE, 14) + arco(80, 14, 34, -90, -63, AM, 'θ', 12) + mueve(C(0, 0, 4, '#fff', st(OS, 1.4)), q => [80 + 46 * cs(360 * q), 104 + 13 * sn(360 * q)], 4, 32, .3);
    return celda(s, w, h, N[k]);
  };
  LAM.girohoriz.rejilla = 3;

  LAM.girovert = function (N, _h, k) {
    const w = 160, h = 150, X = 80, Y = 76, r = 46, a = [90, 0, -90][k], x = X + r * cs(a), y = Y - r * sn(a); let s = pizarra(w, h) + C(X, Y, r, 'none', st('#8FA0D0', 2.2, ' stroke-dasharray="5 5"')) + C(X, Y, 4, '#fff') + D(`M${X} ${Y}L${x} ${y}`, 0, '#F0D9A8', 3);
    s += cubeta(x, y, [180, 90, 0][k]);
    if (k === 0) s += F(x - 7, y + 8, x - 7, y + 38, VE, 5) + F(x + 7, y + 8, x + 7, y + 38, NA, 5) + V(56, 66, 'P', VE, 14) + V(104, 66, 'T', NA, 14);
    if (k === 1) s += F(x - 10, y, x - 42, y, NA, 5) + F(x, y + 10, x, y + 46, VE, 5) + V(96, 64, 'T', NA, 14) + V(144, 122, 'P', VE, 14);
    if (k === 2) s += F(x, y - 10, x, y - 52, NA, 5) + F(x, y + 8, x, y + 26, VE, 5) + V(100, 92, 'T', NA, 14) + V(98, 146, 'P', VE, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.girovert.rejilla = 3;

  LAM.galtura = function () {
    const y = 104, u = 62, X = i => 64 + u * i; let s = pizarra(440, 200) + planeta(64, y, 46) + raya(`M64 ${y}H430`, GU, 1.6);
    s += [1, 2, 3].map((i, k) => { const x = [110, 202, 294][k] ; return C(x, y, 5, AM, st(OS, 1.8)) + F(x, y - 12, x - [64, 26, 13][k], y - 12, RO, 6) + pil(x + (k ? 0 : 18), 58, ['g', 'g/4', 'g/9'][k], RO, 14); }).join('') + med(64, 110, 172, 'R', '#fff') + med(64, 202, 190, '', AZ).replace(/<rect[^>]*>/, '');
    s = pizarra(440, 210) + planeta(64, y, 46) + raya(`M64 ${y}H430`, GU, 1.6);
    s += [[112, 40, 'g'], [204, 24, 'g/4'], [296, 14, 'g/9']].map((p, k) => C(p[0], y, 5, AM, st(OS, 1.8)) + F(p[0], y + 14, p[0] - p[1], y + 14, RO, 5.5) + pil(p[0], y - 28, p[2], RO, 14) + raya(`M${p[0]} ${y + 8}V${156 + k * 18}`, GU, 1.4) + K.fina.cota(64, 152 + k * 18, p[0], 152 + k * 18, '', 0, 0, [AZ, VE, AM][k]) + tt(p[0] + 8, 157 + k * 18, ['R', '2R', '3R'][k], 14, [AZ, VE, AM][k], 'start')).join('');
    s += mueve(sat, q => [380 + 26 * cs(360 * q), 60 + 14 * sn(360 * q)], 6, 24) + tt(372, 128, 'más lejos,', 13) + tt(372, 146, 'menos gravedad', 13);
    return hoja(s, 210, 'La gravedad disminuye con el cuadrado de la distancia');
  };

  LAM.kepler = function (N, _h, k) {
    const w = 160, h = 130, X = 80, Y = 66, A = 62, B = 46, c = Math.sqrt(A * A - B * B), P = e => [X + A * Math.cos(e), Y - B * Math.sin(e)]; let s = pizarra(w, h);
    const kep = m => { let e = m; for (let i = 0; i < 8; i++) e = m + c / A * Math.sin(e); return e; };   // anomalía excéntrica con el Sol en el foco derecho: rápido cerca del Sol
    if (k < 2) s += E(X, Y, A, B, 'none', st('#8FA0D0', 2.4)) + sol(X + c, Y, 9);
    if (k === 0) s += C(X - c, Y, 3.4, GU) + tt(X + c, Y + 26, 'foco', 11.5, AM) + tt(X - c, Y + 18, 'foco', 11.5) + mueve(bola(0, 0, 7, 'az'), q => P(kep(2 * Math.PI * q)), 6, 40, .3);
    if (k === 1) { const sec = (a, b, col) => { const p = Array.from({ length: 13 }, (_, i) => P(kep(a + (b - a) * i / 12)).map(f1).join(' ')); return D(`M${X + c} ${Y}L${p.join('L')}Z`, col, 0, 0, ' opacity=".4"'); }, d = .62; s += sec(-d / 1, d / 1, RO) + sec(Math.PI - d, Math.PI + d, AZ) + sol(X + c, Y, 9) + mueve(bola(0, 0, 7, 've'), q => P(kep(2 * Math.PI * q)), 6, 40, .3) + tt(X - 40, Y + 4, 'A', 14, '#fff') + tt(X + 56, Y - 34, 'A', 14, '#fff'); }
    if (k === 2) s += sol(X, Y, 10) + [26, 54].map((r, i) => C(X, Y, r, 'none', st('#8FA0D0', 2)) + gira(bola(X + r, Y, 6 + i, i ? 'na' : 've'), X, Y, i ? 12 : 4, [0, -360])).join('') + tt(X, 14 + 112, 'lejos: lento', 11.5, NA);
    return celda(s, w, h, N[k]);
  };
  LAM.kepler.rejilla = 3;

  // ---- ejemplos con dibujo por pasos
  ej('ejcajaocho', 'Caja jalada con fricción', () => suelo(0, 320, 136) + mueve(bloque(92, 135, 70, 54, 'ma', '8 kg', 15) + F(170, 106, 240, 106, AM, 6) + F(92, 144, 66, 144, RJ, 5.5), q => [40 * q * q, 0], 3, 16, 0) + tx(256, 92, '50 N', 14, AM) + tx(52, 166, '10 N', 14, RJ) +
    capa(1, pas(96, 28, 'a favor: 50', CE) + pas(224, 28, 'en contra: 10', '#FF9CC6')) + capa(2, pas(160, 60, '50 − 10 = 8a', YA)) + capa(3, F(130, 186, 190, 186, V2, 5.5) + pas(244, 186, '5 m/s²', V2, 14)));

  ej('ejdisco', 'Dos fuerzas perpendiculares', () => { const X = 70, Y = 160, u = 13; return E(X, Y, 26, 26, '#2E9BDC', st('#0E3F66', 2.4)) + tx(X - 2, Y + 44, '4 kg', 13) + F(X, Y, X + 8 * u, Y, AM, 6) + F(X, Y, X, Y - 6 * u, RO, 6) + tx(X + 8 * u + 24, Y + 5, '8 N', 14, AM) + tx(X - 28, Y - 6 * u + 6, '6 N', 14, RO) +
    capa(1, raya(`M${X} ${Y - 6 * u}H${X + 8 * u}V${Y}`, GU, 2) + F(X, Y, X + 8 * u, Y - 6 * u, CE, 6.4) + pas(X + 8 * u + 34, Y - 6 * u - 10, '10 N', CE, 14)) + capa(2, pas(254, 124, 'a = 10 ÷ 4', YA)) + capa(3, pas(110, 34, '2,5 m/s²', V2, 14)); });

  ej('ejfriccion', 'Bloque jalado con fricción', () => suelo(0, 320, 130) + bloque(100, 129, 66, 50, 'az', '5 kg', 15) + F(174, 104, 244, 104, AM, 6) + tx(264, 94, '40 N', 14, AM) + F(112, 106, 112, 176, VE, 5.4) + tx(84, 172, '50 N', 13, VE) +
    capa(1, F(158, 104, 158, 38, MO, 5.4) + pas(208, 42, 'N = 50 N', '#D3B8FF')) + capa(2, F(100, 138, 62, 138, RJ, 5.5) + pas(42, 116, 'f = 10 N', '#FF9CC6')) + capa(3, pas(236, 162, '40 − 10 = 5a', YA)) + capa(4, pas(236, 192, 'a = 6 m/s²', V2, 14)));

  ej('ejjalado', 'Bloque jalado con una cuerda inclinada', () => { const x = 126, y = 118; return suelo(0, 320, 150) + bloque(64, 149, 60, 46, 'az', '10 kg', 14) + F(x, y, x + 84, y - 63, AM, 6) + tx(x + 96, y - 72, '100 N', 14, AM) + arco(x, y, 34, 0, 37, AM, '37°', 16) + raya(`M${x} ${y}H${x + 80}`, GU, 1.4) +
    capa(1, F(x, y, x + 84, y, CE, 5.4) + F(x, y, x, y - 63, CE, 5.4) + pas(x + 108, y + 10, '80 N', CE) + pas(x - 2, y - 76, '60 N', CE)) + capa(2, F(92, 112, 92, 66, MO, 5.4) + pas(50, 52, 'N = 40 N', '#D3B8FF')) + capa(3, F(64, 158, 30, 158, RJ, 5.4) + pas(48, 182, 'f = 10 N', '#FF9CC6')) + capa(4, pas(160, 182, '80 − 10 = 10a', YA, 12)) + capa(5, pas(268, 182, '7 m/s²', V2, 14)); });

  const cabina = (x, y) => D(`M${x} 0V${y}`, 0, '#C9D3F5', 3) + R(x - 36, y, 72, 104, 4, '#0E1330', st('#8FA0D0', 4), ' data-papel="#EEF2FB"') + gente(x, y + 92, .95, AZ) + R(x - 20, y + 92, 40, 8, 2, '#D5DCEC', st(OS, 1.6));
  ej('ejascensor', 'La balanza en un ascensor', () => cabina(72, 40) + cabina(232, 40) + tx(72, 164, 'sube acelerando', 13, AM) + tx(232, 164, 'sube frenando', 13, AM) + F(128, 120, 128, 74, RO, 5.6) + tx(146, 100, 'a', 15, RO) + F(288, 74, 288, 120, RO, 5.6) + tx(304, 100, 'a', 15, RO) +
    capa(1, F(58, 132, 58, 76, V2, 5.5) + pas(72, 190, '720 N', V2, 14)) + capa(2, F(218, 132, 218, 98, YA, 5.5) + pas(232, 190, '480 N', YA, 14)) + capa(3, pas(160, 20, 'el peso real: 600 N', CE)));

  ej('ejcontacto', 'Fuerza entre dos bloques juntos', () => suelo(0, 320, 116) + F(26, 86, 78, 86, AM, 6) + tx(44, 72, '30 N', 14, AM) + bloque(84, 115, 72, 54, 'az', 'A: 4 kg', 13) + bloque(156, 115, 52, 40, 'na', 'B: 2 kg', 11.5) +
    capa(1, F(120, 36, 178, 36, V2, 5.5) + pas(230, 36, 'a = 5 m/s²', V2)) + capa(2, bloque(150, 192, 52, 40, 'na', 'B', 14) + F(104, 172, 146, 172, RO, 5.6) + pas(72, 172, 'R = 2(5)', '#FF9CC6')) + capa(3, pas(262, 172, 'R = 10 N', V2, 14)));

  ej('ejdosempujes', 'Dos fuerzas opuestas', () => suelo(0, 320, 116) + F(24, 86, 78, 86, AM, 6) + tx(44, 72, '12 N', 14, AM) + bloque(84, 115, 62, 50, 'az', 'A: 3 kg', 12) + bloque(146, 115, 54, 44, 'na', 'B: 2 kg', 11.5) + F(252, 90, 212, 90, RJ, 6) + tx(264, 78, '7 N', 14, RJ) +
    capa(1, F(110, 36, 146, 36, V2, 5.5) + pas(200, 36, 'a = 1 m/s²', V2)) + capa(2, bloque(130, 194, 54, 40, 'na', 'B', 14) + F(78, 174, 126, 174, RO, 5.6) + tx(66, 179, 'R', 15, RO) + F(228, 174, 194, 174, RJ, 5.6) + tx(244, 179, '7 N', 13, RJ)) + capa(3, pas(262, 140, 'R = 9 N', V2, 13)));

  ej('ejatwood', 'Máquina de Atwood', () => techo(50, 150, 12) + D('M100 12V38', 0, '#C9D3F5', 4) + corta('fdD', 0, 38, 320, 172, mueve(cuerda('M76 -40V106') + bloque(55, 146, 42, 40, 'na', '6 kg', 13), q => [0, 16 * q * q], 3, 14, 0) + mueve(cuerda('M124 -40V96') + bloque(106, 128, 36, 32, 'az', '4 kg', 12), q => [0, -16 * q * q], 3, 14, 0)) + rueda(100, 38, 24, 16, -1, 3, 14, 0) + cuerda('M76 38A24 24 0 0 1 124 38') +
    capa(1, F(36, 110, 36, 158, RO, 5.5) + F(162, 112, 162, 70, RO, 5.5) + pas(236, 40, 'a = 20/10 = 2 m/s²', CE, 12)) + capa(2, bloque(214, 146, 40, 36, 'az', '', 13) + F(234, 106, 234, 72, NA, 5.5) + tx(250, 84, 'T', 15, NA) + F(234, 148, 234, 176, VE, 5.5) + tx(258, 172, '40 N', 13, VE)) + capa(3, pas(86, 192, '2 m/s² y 48 N', V2)));

  ej('ejmesapolea', 'Mesa lisa y polea', () => D('M14 104H170M28 104V196M154 104V196', 0, '#B5793E', 8) + D('M164 104L180 92', 0, '#C9D3F5', 5) + corta('fdE', 0, 40, 180, 62, mueve(cuerda('M110 78H240') + bloque(48, 99, 54, 42, 'az', 'B: 6', 13), q => [10 * q * q, 0], 3, 14, 0)) + corta('fdF', 160, 92, 160, 118, mueve(cuerda('M194 -20V124') + bloque(172, 166, 44, 42, 'na', 'A: 12', 12), q => [0, 10 * q * q], 3, 14, 0)) + rueda(180, 92, 14, 10, 1, 3, 14, 0) + cuerda('M180 78A14 14 0 0 1 194 92') + tx(74, 40, 'en kg', 12, GR) +
    capa(1, F(194, 178, 194, 206, VE, 5.5) + pas(244, 196, '120 N', V2) + pas(254, 40, 'a = 120/18', CE)) + capa(2, F(112, 66, 156, 66, NA, 5.5) + pas(134, 44, 'T = 6a', YA)) + capa(3, pas(266, 100, 'T = 40 N', V2, 14)));

  ej('ejbajaplano', 'Bloque que baja con fricción', () => rampa(14, 186, 196, 37, 0, mueve(bloque(-18, 0, 38, 28, 'az', 'm', 14), q => [168 - 40 * q * q, 0], 3, 14, .5)) + arco(14, 186, 34, 0, 37, AM, '37°', 16) + tx(256, 30, 'μ = 0,5', 14, AM) +
    capa(1, G('translate(14 186) rotate(-37)', F(134, -14, 92, -14, CE, 5.6) + F(182, -4, 214, -4, RJ, 5.6)) + pas(60, 84, 'lo baja', CE, 12) + pas(160, 34, 'fricción', '#FF9CC6', 12)) + capa(2, pas(262, 96, '6 − 4', YA)) + capa(3, pas(262, 134, 'a = 2 m/s²', V2, 14)));

  ej('ejplanopolea', 'Plano, polea y bloque que cuelga', () => rampa(12, 180, 180, 30, 104, bloque(-18, 0, 38, 28, 'az', '2 kg', 12)) + D('M118 104L192 61', 0, '#F0D9A8', 3.4) + D('M216 72V108', 0, '#F0D9A8', 3.4) + D('M192 77L204 70', 0, '#C9D3F5', 5) + polea(204, 66, 12) + bloque(196, 148, 42, 40, 'na', '3 kg', 13) + arco(12, 180, 32, 0, 30, AM, '30°', 16) +
    capa(1, F(217, 152, 217, 186, VE, 5.5) + pas(262, 176, '30 N', V2) + G('translate(12 180) rotate(-30)', F(82, -13, 44, -13, CE, 5.5)) + pas(36, 112, '10 N', CE)) + capa(2, pas(100, 40, 'a = 20/5 = 4 m/s²', YA)) + capa(3, F(228, 106, 228, 74, NA, 5.5) + pas(262, 78, '30−T = 12', YA, 11.5)) + capa(4, pas(262, 36, 'T = 18 N', V2, 14)));

  ej('ejhilo', 'Esfera atada que gira en una mesa', () => { const X = 106, Y = 106, r = 72; return C(X, Y, r, 'none', st('#8FA0D0', 2.4, ' stroke-dasharray="6 5"')) + gira(D(`M${X} ${Y}H${X + r}`, 0, '#F0D9A8', 3.4) + bola(X + r, Y, 11, 'na') + F(X + r, Y - 10, X + r, Y - 46, AZ, 5) + capa(1, F(X + r - 11, Y, X + r - 44, Y, CE, 6)), X, Y, 7, [0, -360]) + C(X, Y, 5, '#fff', st(OS, 2)) + tx(250, 32, '2 kg; 3 m/s', 14, AM) + tx(250, 54, 'R = 0,5 m', 14, AM) +
    capa(1, pas(250, 90, 'T = m v²/R', CE)) + capa(2, pas(250, 122, '2 × 9 ÷ 0,5', YA)) + capa(3, pas(250, 158, 'T = 36 N', V2, 14)); });

  ej('ejcurvaplana', 'Rapidez máxima en una curva', () => D('M20 196A150 150 0 0 1 170 46H310', 0, '#26305F', 40, ' data-papel="#E3E9F7"') + D('M0 196A170 170 0 0 1 170 26H310M40 196A130 130 0 0 1 170 66H310', 0, '#8FA0D0', 2.4) + raya('M20 196A150 150 0 0 1 170 46H310', AM, 2) + C(170, 196, 4, '#fff') + med(170, 170, 196, '', GU).replace(/.*/, '') + raya('M170 196L64 90', GU, 1.6) + tx(134, 146, '20 m', 13) + G('translate(64 90) rotate(-45)', R(-17, -10, 34, 20, 6, '#FF5A4F', st(OS, 2)) + R(-5, -7, 13, 14, 3, '#CDEFFF', st(OS, 1.2))) + F(72, 78, 100, 50, AZ, 5) + tx(248, 90, 'μ = 0,5', 14, AM) +
    capa(1, F(74, 100, 108, 134, RJ, 6) + pas(226, 126, 'fricción = m v²/R', '#FF9CC6', 12)) + capa(2, pas(246, 156, 'v² = 100', YA)) + capa(3, pas(246, 188, '10 m/s', V2, 14)));

  ej('ejconico', 'Péndulo cónico', () => { const X = 100, y = 146, r = 72; return techo(60, 140, 14) + raya(`M${X} 14V${y}`, GU, 1.6) + E(X, y, r, 17, 'none', st('#8FA0D0', 2, ' stroke-dasharray="5 5"')) + mueve(C(0, 0, 4, '#fff'), q => [X + r * cs(360 * q), y + 17 * sn(360 * q)], 4, 32, .3) + D(`M${X} 14L${X + r} ${y}`, 0, '#F0D9A8', 3.4) + bola(X + r, y, 11, 'na') + arco(X, 14, 42, -90, -61, AM, 'θ', 13) + tx(X + 30, y - 6, '20 cm', 12) +
    capa(1, F(X + r, y, X + r, y + 44, VE, 5.5) + tx(X + r + 26, y + 42, 'mg', 14, VE) + F(X + r, y, X + r - 27, y - 50, NA, 5.6) + tx(X + r + 6, y - 44, 'T', 15, NA)) + capa(2, F(X + r, y, X + r - 40, y, CE, 5.6) + pas(60, 188, 'm ω² R', CE)) + capa(3, pas(260, 64, 'tan θ = 10/10', YA)) + capa(4, pas(260, 100, 'θ = 45°', V2, 14)); });

  ej('ejbalde', 'Balde en lo más alto', () => { const X = 104, Y = 112, r = 70; return C(X, Y, r, 'none', st('#8FA0D0', 2.4, ' stroke-dasharray="6 5"')) + sombra(gira(D(`M${X} ${Y}V${Y - r}`, 0, '#F0D9A8', 3) + cubeta(X, Y - r, 180), X, Y, 4)) + D(`M${X} ${Y}V${Y - r}`, 0, '#F0D9A8', 3) + cubeta(X, Y - r, 180) + C(X, Y, 5, '#E8B48A', st(OS, 2)) + medv(X - 28, Y - r, Y, '0,9 m', '#C9D3F5') + F(X + 18, Y - r, X + 62, Y - r, AZ, 5.5) + tx(X + 76, Y - r + 5, 'v', 15, AZ) +
    capa(1, F(X, Y - r + 12, X, Y - r + 50, VE, 6) + pas(248, 70, 'solo peso: T = 0', CE, 12)) + capa(2, pas(248, 104, 'v² = 10(0,9) = 9', YA, 12)) + capa(3, pas(258, 140, 'v = 3 m/s', V2, 14)); });

  ej('ejmontanarusa', 'Fondo de una montaña rusa', () => D('M10 60Q100 236 190 60', 0, '#8FA0D0', 7) + D('M10 60Q100 236 190 60', 0, RJ, 2.4) + C(100, 48, 3.5, '#fff') + raya('M100 48V136', GU, 1.6) + tx(124, 74, '10 m', 13) + G('translate(100 146)', R(-22, -22, 44, 17, 5, '#2E9BDC', st('#0E3F66', 2)) + [-10, 8].map(x => C(x, -28, 6, '#E8B48A', st(OS, 1.4))).join('') + [-13, 13].map(x => C(x, -4, 5, OS, st('#8E9ABF', 2))).join('')) + F(126, 134, 172, 134, AZ, 5.5) + tx(166, 156, '20 m/s', 13, AZ) + F(92, 150, 92, 188, VE, 5.5) + tx(60, 188, '6000 N', 13, VE) +
    capa(1, F(108, 116, 108, 24, MO, 5.8) + tx(122, 32, 'N', 15, MO) + pas(248, 60, 'N − 6000 = 24 000', CE, 11.5)) + capa(2, pas(256, 92, '6000 + 24 000', YA, 12)) + capa(3, pas(256, 128, '30 kN', V2, 15)));

  ej('ejnulagrav', 'Punto donde se anula la gravedad', () => { const X = d => 40 + 8 * d; return raya(`M${X(0)} 100H${X(30)}`, GU, 1.8) + bola(X(0), 100, 14, 'az') + bola(X(30), 100, 26, 'na') + tx(X(0), 72, 'm', 16, AZ) + tx(X(30), 62, '4m', 16, NA) + mc(X(0), X(30), 150, '30 m', '#C9D3F5') + C(X(10), 100, 7, '#fff', st(OS, 2)) + tx(X(10), 82, 'M', 14) +
    capa(1, F(X(10) - 8, 100, X(10) - 42, 100, CE, 6) + F(X(10) + 8, 100, X(10) + 42, 100, YA, 6) + pas(160, 24, 'fuerzas iguales', CE)) + capa(2, pas(160, 50, '30 − x = 2x', YA)) + capa(3, mc(X(0), X(10), 182, 'x = 10 m', V2)); });

  ej('ejaltura', 'Gravedad a una altura R', () => planeta(74, 112, 50) + raya('M74 112H250', GU, 1.6) + C(124, 112, 5, AM, st(OS, 2)) + tx(146, 98, '10 m/s²', 13, AM) + C(174, 112, 5, RO, st(OS, 2)) + K.fina.cota(74, 178, 124, 178, '', 0, 0, '#C9D3F5') + tx(99, 196, 'R', 14) + K.fina.cota(124, 178, 174, 178, '', 0, 0, '#C9D3F5') + tx(149, 196, 'h = R', 14) +
    capa(1, mc(74, 174, 40, '2R', CE)) + capa(2, F(166, 122, 144, 122, YA, 5.5) + pas(252, 142, '10 ÷ 2²', YA)) + capa(3, pas(252, 176, '2,5 m/s²', V2, 14)));

  ej('ejsatelites', 'Dos satélites a distinta distancia', () => { const X = 104, Y = 105; return planeta(X, Y, 14) + C(X, Y, 25, 'none', st('#8FA0D0', 2)) + C(X, Y, 94, 'none', st('#8FA0D0', 2)) + gira(G(`translate(${X + 25} ${Y}) scale(.7)`, sat), X, Y, 1.5, [0, -360]) + gira(G(`translate(${X} ${Y - 94})`, sat), X, Y, 12, [0, -360]) + tx(X + 42, Y + 20, 'r', 15, AM) + tx(X + 74, Y + 84, '4r', 15, AM) + tx(260, 34, 'el de r: 3 h', 14, AM) +
    capa(1, pas(254, 74, '(T/3)² = 4³ = 64', CE, 12)) + capa(2, pas(260, 106, 'T/3 = 8', YA)) + capa(3, pas(260, 142, 'T = 24 h', V2, 14)); });
});
