/* Láminas de Física · Electrodinámica (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, mueve, gira, varia, ejes, hoja, celda, f1 } = K.fina;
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
    let s = panel(w, h, ['#22306B', '#23492F', '#4A3416', '#4A2350'][k]) + malla(w, h, 20);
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
    const w = 200, h = 170, fo = ['#22306B', '#23492F'][k]; let s = panel(w, h, fo) + malla(w, h, 20);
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
    const w = 200, h = 150, fo = ['#4A2350', '#1C4560'][k]; let s = panel(w, h, fo) + malla(w, h, 20);
    if (k === 0) s += cable('M10 76H100L176 30M100 76L176 122') + [0, .4, .8, 1.2].map(b => K.meFl('M10 76H100L176 30', C(0, 0, 5, AM, st(OS, 1.4)), 1.6, b)).join('') + [.2, 1].map(b => K.meFl('M10 76H100L176 122', C(0, 0, 5, AM, st(OS, 1.4)), 1.6, b)).join('') + C(100, 76, 10, '#fff', st(OS, 2.6)) + M(48, 60, 'I_1 = 6 A', 14, AM) + M(118, 34, '4 A', 15, VE) + M(118, 128, '2 A', 15, '#FF9AC4');
    else s += cable('M30 28H170V122H30Z') + res(100, 28, VE, 0, fo) + res(170, 75, NA, 1, fo) + bat(30, 75, 1, fo) + bat(100, 122, 0, fo) + gira(D('M100 52A24 24 0 1 1 78 66', 0, AM, 4) + D('M70 60L78 66L81 56', 0, AM, 4), 100, 76, 5) + M(100, 82, 'I', 18, AM) + M(56, 80, 'ε_1', 14) + M(128, 112, 'ε_2', 14) + M(100, 14, 'R_1', 13, VE) + M(148, 80, 'R_2', 13, NA);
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
});
