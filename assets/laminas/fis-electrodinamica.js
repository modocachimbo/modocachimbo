/* Láminas de Física · Electrodinámica (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, mueve, gira, varia, ejes, hoja, celda, f1, pizarra, late, auto, GU, tt, sombra, med, medv, tray, reloj, agua, plano: EJP, ej, mc, mcv, capa, pas, tx, CE, YA, V2, gente, muelle, polea, bola, bloque, techo, arco, cuerda, suelo, llanta } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  const CU = '#E08A4A', cable = d => D(d, 0, OS, 8) + D(d, 0, CU, 4.6);
  const elec = (d, n, t) => Array.from({ length: n }, (_, i) => K.meFl(d, C(0, 0, 5.4, '#1C7FD0', st('#DCF3FF', 1.2)) + D('M-2.6 0h5.2', 0, '#fff', 1.7), t, i * t / n)).join('');
  // resistor en zigzag sobre un fondo que tapa el cable; v = vertical
  const res = (x, y, c, v, fo) => G(`translate(${x} ${y})${v ? ' rotate(90)' : ''}`, R(-28, -7, 56, 14, 0, fo || '#141B3E') + D('M-28 0H-22L-17 -9L-8 9L1 -9L10 9L17 -9L22 0H28', 0, OS, 7.4) + D('M-28 0H-22L-17 -9L-8 9L1 -9L10 9L17 -9L22 0H28', 0, c, 4));
  const bat = (x, y, v, fo) => G(`translate(${x} ${y})${v ? ' rotate(-90)' : ''}`, R(-7, -18, 14, 36, 0, fo || '#141B3E') + D('M7 -17V17', 0, '#fff', 3.4) + D('M-7 -9V9', 0, '#fff', 7));
  const medidor = (x, y, l, c, v) => C(x, y, 17, '#F4F7FF', st(OS, 2.6)) + C(x, y, 14.5, 'none', st(c, 2.4)) + T(x, y + 6, l, 17, c === AM ? '#A86A00' : '#1C5FA8');
  const nudo = (x, y) => C(x, y, 5, '#fff', st(OS, 2));
  const foco = (x, y, k, c) => G(`translate(${x} ${y}) scale(${k || 1})`, `<g>${C(0, 0, 34, '#FFE066', ' opacity=".28"')}${C(0, 0, 25, '#FFE066', ' opacity=".35"')}${varia('opacity', [1, .55, 1], 1.6)}</g>` + D('M0 -18C12 -18 17 -9 17 -1C17 8 9 11 8 19H-8C-9 11 -17 8 -17 -1C-17 -9 -12 -18 0 -18Z', '#FFF2A8', '#8A5A00', 2) + D('M-5 18V4L-2 -2L0 4L2 -2L5 4V18', 0, '#E07A00', 1.8) + R(-9, 19, 18, 12, 2, '#94A2C4', st(OS, 1.6)) + D('M-9 23h18M-9 27h18', 0, OS, 1.2));

  LAM.circuitosimple = function (N) {
    const d = 'M150 270H60V96H380V270H290', inv = 'M150 270H60V96H380V270H290'; let s = panel(440, 350) + malla(440, 350, 20) + cable(d) + elec(inv, 14, 9);
    s += R(140, 244, 160, 52, 10, '#2B3352', st(OS, 3)) + R(250, 244, 50, 52, 10, '#D9822B', st(OS, 3)) + R(300, 258, 9, 24, 3, '#C9D3F5', st(OS, 2)) + T(276, 278, '+', 24) + T(162, 277, '−', 24) + T(208, 277, '12 V', 17) + E(200, 250, 48, 3, '#fff', ' opacity=".25"');
    s += foco(220, 86, 1.5) + R(100, 84, 44, 24, 4, '#141B3E') + cable('M100 96L142 96') + C(100, 96, 6, '#C9D3F5', st(OS, 2)) + C(144, 96, 6, '#C9D3F5', st(OS, 2));
    s += F(402, 236, 402, 160, AM, 6) + M(420, 202, 'I', 18, AM);
    s += L(N, 0, 214, 326, 220, 290) + L(N, 1, 82, 52, 122, 94) + L(N, 2, 316, 38, 242, 82) + L(N, 3, 284, 208, 400, 208) + L(N, 4, 138, 172, 62, 190);
    return hoja(s, 350, 'Circuito eléctrico simple');
  };

  LAM.factoresres = function (N, _h, k) {
    const w = 200, h = 130, tubo = (x, y, l, r, c, n, t) => { const o = []; let q = R(x, y - r, l, r * 2, 0, c, st(OS, 2)) + R(x, y - r + 2, l, r * .5, 0, '#fff', ' opacity=".28"') + E(x + l, y, r * .42, r, '#F6C08A', st(OS, 2)) + E(x, y, r * .42, r, c, st(OS, 2)); for (let i = 0; i < n; i++) q += mueve(C(0, 0, 3.4, '#1C7FD0', st('#DCF3FF', 1)), z => [x + 5 + (l - 10) * z, y + (r > 9 ? (i % 3 - 1) * r * .5 : 0)], t, 4, .5, i * t / n); return q; };
    let s = panel(w, h, ['#141B3E', '#141B3E', '#4A3416', '#141B3E'][k]) + malla(w, h, 20);
    if (k === 0) s += tubo(24, 38, 62, 9, CU, 3, 1.6) + tubo(24, 92, 148, 9, CU, 5, 4) + pil(146, 38, 'R', VE, 14, 32) + pil(100, 118, '2R', RJ, 13, 36);
    if (k === 1) s += tubo(20, 38, 110, 18, CU, 9, 2) + tubo(20, 94, 110, 8, CU, 3, 3.4) + pil(166, 38, 'menor R', VE, 11) + pil(166, 94, 'mayor R', RJ, 11);
    if (k === 2) s += tubo(20, 38, 110, 12, CU, 7, 1.8) + tubo(20, 94, 110, 12, '#8E9ABF', 4, 5) + pil(166, 38, 'cobre', NA, 12) + pil(166, 94, 'nicrom', GR, 12);
    if (k === 3) s += tubo(26, 50, 148, 16, '#E2583A', 0, 2) + [0, 1, 2, 3, 4, 5].map(i => mueve(C(0, 0, 6, '#FFD0A0', st(OS, 1.4)), z => [44 + i * 23 + 2.4 * Math.sin(z * 6.283 + i), 50 + (i % 2 ? 5 : -5) + 2.4 * Math.cos(z * 12.566 + i)], .7, 8)).join('') + [0, 1, 2].map(i => mueve(C(0, 0, 3.4, '#1C7FD0', st('#DCF3FF', 1)), z => [32 + 136 * z, 50 + 9 * Math.sin(z * 22)], 4.2, 24, .5, i * 1.4)).join('') + [64, 100, 136].map(x => G(`translate(${x} 108) scale(.8)`, `<g>${D('M0 -28C14 -12 16 2 9 9C5 14 -5 14 -9 9C-16 2 -12 -10 -6 -14C-5 -8 -2 -8 0 -28Z', '#FF7A2E', '#A83A08', 1.6)}${D('M0 -10C7 -2 7 6 0 11C-7 6 -6 -2 0 -10Z', '#FFE066')}<animateTransform attributeName="transform" type="scale" values="1 1;1.05 1.14;.96 .94;1 1" dur=".7s" repeatCount="indefinite"/></g>`)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.factoresres.rejilla = 4;

  LAM.graficaohm = function () {
    const g = ejes(60, 190, 230, 150, '', 'V (V)'); let s = panel(440, 236) + malla(440, 236, 20) + g.s + g.lin([[0, 0], [.46, .92]], RO, 6) + g.lin([[0, 0], [.92, .46]], AZ, 6) + g.guia(.4, .8, '2', '24') + g.pto(z => [.46 * z, .92 * z], 4) + g.pto(z => [.92 * z, .46 * z], 4);
    return hoja(s + T(318, 196, 'I (A)', 13, GR) + pil(214, 48, 'R = 12 Ω', RO, 14) + pil(330, 118, 'R = 3 Ω', AZ, 14) + T(350, 66, 'más parada:', 13, GR) + T(350, 82, 'más resistencia', 13, GR) + T(50, 206, '0', 13), 236, 'Gráfica voltaje contra corriente');
  };

  LAM.serieparal = function (N, _h, k) {
    const w = 200, h = 170, fo = ['#141B3E', '#141B3E'][k]; let s = panel(w, h, fo) + malla(w, h, 20);
    if (k === 0) s += cable('M100 138H24V56H176V138Z') + elec('M90 138H24V56H176V138H110', 9, 6) + foco(66, 50, .8) + foco(134, 50, .8) + bat(100, 138, 0, fo);
    else s += cable('M24 42H176V146H24ZM24 96H176') + elec('M90 146H24V42H176V146H110', 6, 5.4) + elec('M90 146H24V96H176V146H110', 6, 4.2) + foco(100, 34, .8) + foco(100, 90, .8) + nudo(24, 96) + nudo(176, 96) + bat(100, 146, 0, fo);
    return celda(s, w, h, N[k]);
  };
  LAM.serieparal.rejilla = 2;

  LAM.mixto = function () {
    let s = panel(440, 230) + malla(440, 230, 20) + cable('M60 176V62H230V38H350V176H60M230 62V96H350') + elec('M60 146V176H350V38H230V62H60V130', 9, 7) + elec('M60 146V176H350V96H230V62H60V130', 9, 7) + res(146, 62, VE) + res(290, 38, RO) + res(290, 96, AZ) + nudo(230, 62) + nudo(350, 96) + bat(60, 138, 1);
    s += pil(146, 36, '4 Ω', VE, 13) + pil(290, 66, '6 Ω', RO, 13) + pil(290, 124, '3 Ω', AZ, 13) + T(28, 144, '12 V', 14) + pil(146, 102, '2 A', AM, 14) + F(122, 82, 170, 82, AM, 5) + pil(205, 206, '6 ∥ 3 = 2 Ω;  4 + 2 = 6 Ω', '#fff', 13, 210);
    return hoja(s, 230, 'Circuito mixto');
  };

  LAM.kirchhoff = function (N, _h, k) {
    const w = 200, h = 150, fo = ['#141B3E', '#141B3E'][k]; let s = panel(w, h, fo) + malla(w, h, 20);
    if (k === 0) s += cable('M10 76H100L176 30M100 76L176 122') + [0, .4, .8, 1.2].map(b => K.meFl('M10 76H100L176 30', C(0, 0, 5, AM, st(OS, 1.4)), 1.6, b)).join('') + [.2, 1].map(b => K.meFl('M10 76H100L176 122', C(0, 0, 5, AM, st(OS, 1.4)), 1.6, b)).join('') + C(100, 76, 10, '#fff', st(OS, 2.6)) + M(48, 60, 'I_1 = 6 A', 14, AM) + M(112, 32, 'I_2 = 4 A', 14, VE) + M(112, 130, 'I_3 = 2 A', 14, '#FF9AC4');
    // las dos baterías empujan a favor del giro (horario): raya larga = polo +
    else s += cable('M30 28H170V122H30Z') + res(100, 28, VE, 0, fo) + res(170, 75, NA, 1, fo) + bat(30, 75, 1, fo) + G('rotate(180 100 122)', bat(100, 122, 0, fo)) + Array.from({ length: 7 }, (_, i) => K.meFl('M30 68V28H170V122H30V82', C(0, 0, 4.2, AM, st(OS, 1.2)), 6, i * 6 / 7)).join('') + D('M110 57.7A20 20 0 1 1 90 57.7', 0, AM, 4) + D('M98 53L92.6 62.2L87.4 53.2Z', AM) + M(100, 81, 'I', 18, AM) + M(56, 80, 'ε_1', 14) + M(126, 112, 'ε_2', 14) + M(100, 14, 'R_1', 13, VE) + M(148, 80, 'R_2', 13, NA);
    return celda(s, w, h, N[k]);
  };
  LAM.kirchhoff.rejilla = 2;

  LAM.medidores = function () {
    let s = panel(440, 220) + malla(440, 220, 20) + cable('M70 176V88H350V176ZM150 88V34H290V88') + elec('M70 142V176H350V88H70V126', 11, 7) + res(220, 88, VE) + nudo(150, 88) + nudo(290, 88) + medidor(220, 34, 'V', AZ) + medidor(350, 134, 'A', AM) + bat(70, 134, 1);
    s += pil(352, 32, 'en paralelo', AZ, 12) + pil(392, 176, 'en serie', AM, 12) + pil(220, 118, 'R', VE, 14, 30) + T(38, 140, 'ε', 18);
    return hoja(s, 212, 'Amperímetro en serie y voltímetro en paralelo');
  };

  LAM.efectojoule = function () {
    const at = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) at.push([64 + i * 39, 78 + j * 34, i + j]);
    let s = panel(440, 220) + malla(440, 220, 20) + `<rect x="30" y="54" width="380" height="118" rx="20" fill="#E2583A" stroke="${OS}" stroke-width="3">${varia('fill', ['#B5442C', '#F0703F', '#B5442C'], 2.4)}</rect>` + R(38, 60, 364, 14, 7, '#fff', ' opacity=".18"');
    s += at.map(a => mueve(C(0, 0, 10, '#FFD0A0', st(OS, 1.8)) + T(0, 5, '+', 14, '#A83A08'), z => [a[0] + 2.6 * Math.sin(z * 6.283 + a[2]), a[1] + 2.6 * Math.cos(z * 12.566 + a[2])], .8, 8)).join('');
    s += [95, 129, 95, 129].map((y, i) => mueve(C(0, 0, 6, '#1C7FD0', st('#DCF3FF', 1.6)) + D('M-3 0h6', 0, '#fff', 1.8), z => [40 + 360 * z, y + 9 * Math.sin(z * 9.23 * 6.283 / 1.0)], 5, 60, .55, i * 1.25)).join('');
    s += [90, 170, 250, 330].map((x, i) => D(`M${x} 44q-8 -8 0 -16t0 -16`, 0, RJ, 4, ` opacity=".9"`)).join('') + pil(220, 198, 'electrones que chocan: sale calor', AM, 13, 238) + T(384, 32, 'calor', 14, RJ);
    return hoja(s, 220, 'Efecto Joule');
  };

  // ---- láminas y ejemplos nuevos
  const hue = (x, y, a, b) => R(x - a, y - b, 2 * a, 2 * b, 0, '#141B3E', ' data-papel="#fff"'), hilo = d => D(d, 0, CU, 4.4);
  // resistor (v = parado), pila con la raya larga hacia el lado positivo (dir: 1 der, -1 izq, 2 arriba, -2 abajo)
  const rs = (x, y, c, v) => G(`translate(${x} ${y})${v ? ' rotate(90)' : ''}`, hue(0, 0, 21, 5) + D('M-22 0H-18L-14 -8L-7 8L0 -8L7 8L14 -8L18 0H22', 0, c, 4));
  const pl = (x, y, d) => G(`translate(${x} ${y}) rotate(${{ 1: 0, '-1': 180, 2: -90, '-2': 90 }[d]})`, hue(0, 0, 6, 12) + D('M6 -16V16', 0, '#C9D3F5', 3) + D('M-6 -9V9', 0, '#C9D3F5', 7));
  const nd = (x, y) => C(x, y, 4, '#fff', st(OS, 1.8)), med1 = (x, y, l, c) => C(x, y, 15, '#0E1330', st(c, 2.6), ) + tx(x, y + 5, l, 15, c);

  LAM.trucoscirc = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (k === 0) s += hilo('M10 80H200M60 80V34H150V80') + rs(105, 80, VE) + nd(60, 80) + nd(150, 80) + [0, 1, 2].map(i => K.meFl('M10 80H60V34H150V80H200', C(0, 0, 4.4, AM, st(OS, 1.2)), 3, i)).join('') + tt(105, 108, 'por aquí no pasa', 12) + tt(105, 24, 'cable', 12, AM);
    else s += hilo('M20 40H190M60 40V96H150V40') + rs(105, 40, VE) + rs(105, 96, AZ) + nd(60, 40) + nd(150, 40) + [[40, 40], [60, 68], [60, 40]].map(p => C(p[0], p[1], 4, RO)).join('') + [[170, 40], [150, 68], [150, 40]].map(p => C(p[0], p[1], 4, NA)).join('') + tt(38, 28, 'A', 14, RO) + tt(46, 74, 'A', 14, RO) + tt(172, 28, 'B', 14, NA) + tt(164, 74, 'B', 14, NA) + tt(105, 122, 'los dos van de A a B: paralelo', 11.5);
    return celda(s, w, h, N[k]);
  };
  LAM.trucoscirc.rejilla = 2;

  LAM.fuentesmalla = function (N, _h, k) {
    const w = 210, h = 140; let s = pizarra(w, h) + hilo('M36 30H174V112H36Z') + rs(174, 71, VE, 1) + pl(105, 30, 1) + pl(36, 71, k ? -2 : 2) + tt(105, 60, '12 V', 13, AM) + tt(66, 76, '5 V', 13, AZ);
    s += F(120, 16, 148, 16, AM, 5) + (k ? F(18, 58, 18, 86, AZ, 5) : F(18, 86, 18, 58, AZ, 5)) + tt(105, 100, k ? '12 − 5 = 7 V' : '12 + 5 = 17 V', 13.5, '#fff') + Array.from({ length: k ? 3 : 6 }, (_, i) => K.meFl('M36 100V30H174V112H36Z', C(0, 0, 3.8, AM, st(OS, 1.1)), k ? 7 : 4, i * (k ? 7 / 3 : 4 / 6))).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.fuentesmalla.rejilla = 2;

  LAM.focos = function (N, _h, k) {
    const w = 210, h = 150; const f = (x, y, b) => C(x, y, 14 + 12 * b, '#FFE066', ` opacity="${.12 + .3 * b}"`) + C(x, y, 12, b > .5 ? '#FFE066' : '#8A7A3A', st(OS, 1.8)) + R(x - 5, y + 10, 10, 8, 2, '#8E9ABF', st(OS, 1.4)); let s = pizarra(w, h);
    if (k === 0) s += hilo('M24 28H186V124H24ZM24 78H186') + hue(105, 28, 12, 6) + f(105, 26, 1) + hue(105, 78, 12, 6) + f(105, 76, .3) + pl(105, 124, 1) + tt(152, 20, '2 Ω', 13, VE) + tt(152, 70, '6 Ω', 13, RO);
    else s += hilo('M24 48H186V120H24Z') + hue(66, 48, 12, 6) + f(66, 46, .3) + hue(144, 48, 12, 6) + f(144, 46, 1) + pl(105, 120, 1) + tt(66, 88, '2 Ω', 13, VE) + tt(144, 88, '6 Ω', 13, RO);
    return celda(s, w, h, N[k]);
  };
  LAM.focos.rejilla = 2;

  ej('ejelectrones', 'Electrones que cruzan un cable', () => R(20, 60, 190, 52, 0, CU, st(OS, 2.4)) + E(210, 86, 12, 26, '#F6C08A', st(OS, 2.4)) + E(20, 86, 12, 26, CU, st(OS, 2.4)) + elec('M30 74H206', 4, 3) + elec('M30 98H206', 4, 3.6) + tx(116, 40, 'I = 1,6 A', 15, AM) + reloj(262, 44, 20, 5) + tx(262, 82, '10 s', 14, AM) +
    capa(1, pas(90, 146, 'Q = 16 C', CE)) + capa(2, pas(160, 176, '16 ÷ (1,6 × 10⁻¹⁹)', YA, 12)) + capa(3, pas(256, 132, '10²⁰', V2, 15)));

  ej('ejcablecobre', 'Resistencia de un cable de cobre', () => R(30, 58, 190, 26, 0, CU, st(OS, 2.4)) + E(220, 71, 7, 13, '#F6C08A', st(OS, 2.4)) + E(30, 71, 7, 13, CU, st(OS, 2.4)) + med(30, 196, 110, '100 m', '#C9D3F5') + tx(256, 76, '2 mm²', 14, AM) + tx(124, 40, 'cobre', 14) +
    capa(1, pas(256, 104, '2 × 10⁻⁶ m²', CE, 12)) + capa(2, pas(104, 152, '1,7 × 10⁻⁶ ÷ 2 × 10⁻⁶', YA, 12)) + capa(3, pas(256, 152, '0,85 Ω', V2, 15)));

  ej('ejestira', 'Alambre que se estira', () => R(40, 40, 90, 32, 0, CU, st(OS, 2.4)) + E(130, 56, 8, 16, '#F6C08A', st(OS, 2.4)) + E(40, 56, 8, 16, CU, st(OS, 2.4)) + tx(174, 62, '5 Ω', 15) + tx(84, 28, 'L', 15, AM) + F(24, 118, 6, 118, GU, 4.6) + F(236, 118, 256, 118, GU, 4.6) + R(40, 107, 180, 22, 0, CU, st(OS, 2.4)) + E(220, 118, 6, 11, '#F6C08A', st(OS, 2.4)) + E(40, 118, 6, 11, CU, st(OS, 2.4)) + tx(130, 98, '2L', 15, AM) +
    capa(1, pas(250, 88, 'área: A/2', CE)) + capa(2, pas(100, 168, '2 ÷ ½ = 4 veces', YA)) + capa(3, pas(240, 168, '20 Ω', V2, 15)));

  ej('ejohm', 'Resistencia de un foco', () => hilo('M40 60H200V160H40Z') + hue(120, 60, 14, 8) + foco(120, 54, 1.1) + pl(120, 160, 1) + tx(120, 196, '12 V', 15, AM) + tx(258, 38, '30 C en 60 s', 14, AM) + F(214, 130, 214, 90, AZ, 5.4) + tx(230, 114, 'I', 15, AZ) +
    capa(1, pas(262, 74, '0,5 A', CE)) + capa(2, pas(268, 140, '12 ÷ 0,5', YA)) + capa(3, pas(120, 108, 'R = 24 Ω', V2, 14)));

  ej('ejtresserie', 'Tres resistores en serie', () => hilo('M20 60H220V156H20Z') + rs(56, 60, VE) + rs(120, 60, AZ) + rs(184, 60, RO) + pl(120, 156, 1) + tx(56, 40, '2 Ω', 14, VE) + tx(120, 40, '4 Ω', 14, AZ) + tx(184, 40, '6 Ω', 14, RO) + tx(120, 192, '24 V', 15, AM) +
    capa(1, pas(272, 60, 'R = 12 Ω', CE)) + capa(2, pas(272, 94, 'I = 2 A', YA)) + capa(3, pas(272, 128, 'V = 2R', YA)) + capa(4, pas(56, 90, '4 V', V2) + pas(120, 90, '8 V', V2) + pas(184, 90, '12 V', V2)));

  ej('ejdosparalelo', 'Dos resistores en paralelo', () => hilo('M30 42H200V168H30ZM30 102H200') + rs(115, 42, VE) + rs(115, 102, RO) + pl(115, 168, 1) + nd(30, 102) + nd(200, 102) + tx(115, 24, '6 Ω', 14, VE) + tx(115, 84, '3 Ω', 14, RO) + tx(115, 200, '12 V', 15, AM) +
    capa(1, pas(66, 62, '2 A', CE)) + capa(2, pas(66, 122, '4 A', YA)) + capa(3, F(214, 156, 214, 120, V2, 5.6) + pas(270, 138, 'total: 6 A', V2)));

  ej('ejmixtores', 'Circuito mixto', () => hilo('M24 70H120V40H206V100H120V70M206 70H226V166H24V70') + rs(72, 70, VE) + rs(163, 40, RO) + rs(163, 100, AZ) + nd(120, 70) + nd(206, 70) + pl(120, 166, 1) + tx(72, 50, '4 Ω', 14, VE) + tx(163, 24, '6 Ω', 14, RO) + tx(163, 128, '3 Ω', 14, AZ) + tx(120, 200, '12 V', 15, AM) +
    capa(1, R(130, 8, 66, 128, 10, 'none', st(CE, 2.4, ' stroke-dasharray="6 5"')) + pas(163, 70, '2 Ω', CE)) + capa(2, pas(270, 60, '4 + 2 = 6', YA, 12)) + capa(3, pas(276, 94, '12 ÷ 6', YA)) + capa(4, pas(276, 132, 'I = 2 A', V2, 14)));

  ej('ejnodo', 'Corrientes en un nodo', () => hilo('M30 40L130 100L30 164M130 100L236 46M130 100L236 160') + F(50, 40, 88, 63, AM, 5.6) + F(50, 164, 88, 140, AM, 5.6) + F(168, 68, 210, 47, AZ, 5.6) + C(130, 100, 9, '#fff', st(OS, 2.4)) + tx(84, 40, '5 A', 15, AM) + tx(84, 178, '3 A', 15, AM) + tx(178, 44, '6 A', 15, AZ) +
    capa(1, pas(60, 102, 'entran 8 A', CE)) + capa(2, pas(262, 102, '8 = 6 + I', YA)) + capa(3, F(168, 132, 210, 156, V2, 5.8) + pas(262, 160, '2 A', V2, 15)));

  ej('ejmalla', 'Malla con dos baterías opuestas', () => hilo('M40 46H210V160H40Z') + pl(40, 103, 2) + pl(210, 103, 2) + rs(125, 46, VE) + rs(125, 160, RO) + tx(72, 108, '20 V', 15, AM) + tx(178, 108, '8 V', 15, AZ) + tx(125, 28, '2 Ω', 14, VE) + tx(125, 188, '4 Ω', 14, RO) + F(22, 118, 22, 86, AM, 5) + F(228, 118, 228, 86, AZ, 5) +
    capa(1, pas(264, 28, '20 − 8 = 12 V', CE, 11)) + capa(2, pas(276, 150, '12 = 6I', YA)) + capa(3, gira(D('M125 82A22 22 0 1 1 104 98', 0, V2, 3.6) + D('M97 107L104 97L112 105', 0, V2, 3.6), 125, 104, 5) + pas(276, 182, 'I = 2 A', V2, 14)));

  ej('ejmedidores', 'Amperímetro y voltímetro', () => hilo('M30 100H220V176H30ZM118 100V48H206V100') + rs(74, 100, VE) + rs(162, 100, RO) + med1(162, 48, 'V', AZ) + med1(220, 140, 'A', AM) + pl(120, 176, 1) + nd(118, 100) + nd(206, 100) + tx(74, 80, '3 Ω', 14, VE) + tx(162, 128, '7 Ω', 14, RO) + tx(120, 205, '20 V', 14, AM) +
    capa(1, pas(276, 140, 'I = 2 A', CE)) + capa(2, pas(262, 48, '2 × 7', YA)) + capa(3, pas(66, 40, 'V: 14 V; A: 2 A', V2, 11.5)));

  ej('ejfocopot', 'Foco conectado a menor voltaje', () => foco(56, 58, 1.35) + tx(56, 126, '220 V', 15, AM) + tx(56, 146, '100 W', 15) + F(100, 74, 134, 74, GU, 5) + `<g opacity=".6">${C(178, 64, 26, '#8A7A3A', st(OS, 2.4))}</g>` + R(168, 88, 20, 18, 3, '#8E9ABF', st(OS, 1.8)) + tx(178, 126, '110 V', 15, AM) + tx(178, 146, '¿?', 15) +
    capa(1, pas(268, 44, 'R = 484 Ω', CE)) + capa(2, pas(262, 84, '110² ÷ 484', YA)) + capa(3, pas(178, 178, '25 W', V2, 15)));

  ej('ejcalentador', 'Calentador dentro del agua', () => agua('M30 74H170V180H30Z') + D('M30 50V180H170V50', 0, '#C9D3F5', 4.4) + D('M70 20V130Q70 160 84 160Q96 160 96 130Q96 112 104 112Q112 112 112 130Q112 160 122 160Q134 160 134 130V20', 0, RJ, 6) + tx(100, 96, '2 kg', 15, '#fff') + tx(102, 36, '5 A', 14, AM) + tx(238, 30, '40 Ω; de 20 a 80 °C', 13, AM) +
    capa(1, pas(244, 64, '120 000 cal', CE)) + capa(2, pas(244, 98, '240 cal/s', YA)) + capa(3, pas(244, 132, '120 000 ÷ 240', YA, 12)) + capa(4, pas(244, 170, '500 s', V2, 15)));

  ej('ejterma', 'Consumo de una terma', () => R(44, 30, 84, 120, 16, '#C9D3F5', st('#2B3352', 2.6)) + R(58, 116, 56, 20, 4, '#0E1330', st('#2B3352', 1.6)) + late(C(72, 126, 4, RJ)) + D('M66 150V178M106 150V178', 0, '#8E9ABF', 6) + D('M128 100H150V60', 0, '#8E9ABF', 5) + tx(86, 72, '220 V', 15, OS) + tx(86, 94, '10 A', 15, OS) + tx(86, 200, '30 min al día', 13, AM) +
    capa(1, pas(236, 46, '2,2 kW', CE)) + capa(2, pas(236, 80, '0,5 × 30 = 15 h', YA)) + capa(3, pas(236, 114, '2,2 × 15', YA)) + capa(4, pas(236, 152, '33 kWh', V2, 15)));
});
