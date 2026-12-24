/* Láminas de Biología · Genética (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, esfera, punta, svg, recorta, euDefs, euR, meCel, meF, meQ, meP, meFl, meLa, meGi, meBri, meEnz, vpAnillo, euMito } = window.MCLamKit;
  const OS = '#0A0D20', AGUA = '#123A5C', NOCHE = '#1C1740', AZ = '#1CB0F6', RO = '#FF5FA2', AM = '#FFD21A', VE = '#7BE03A';
  const mueve = (h, v, t, b) => `<g>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  // arveja: a = amarilla, l = lisa
  function arv(x, y, r, a, l) {
    const c = a ? ['#FFE98A', '#F2C318', '#8A6400'] : ['#B9F07A', '#5DB02A', '#23600C']; let p = '', i;
    if (!l) { for (i = 0; i < 9; i++) { const g = i * 40 * Math.PI / 180, q = (i * 40 + 20) * Math.PI / 180; p += (i ? 'Q' + (r * 1.12 * Math.cos(g - .35)).toFixed(1) + ' ' + (r * 1.12 * Math.sin(g - .35)).toFixed(1) + ' ' : 'M') + (r * .86 * Math.cos(g)).toFixed(1) + ' ' + (r * .86 * Math.sin(g)).toFixed(1); } p += 'Z'; }
    return G(`translate(${x} ${y})`, (l ? C(0, 0, r, c[1], ` stroke="${c[2]}" stroke-width="${r * .14}"`) : D(p, c[1], c[2], r * .14)) + E(-r * .32, -r * .36, r * .34, r * .22, c[0]) + (l ? '' : D(`M${-r * .5} ${r * .1}Q${-r * .1} ${-r * .15} ${r * .1} ${r * .3}M${r * .1} ${-r * .4}Q${r * .4} ${-r * .2} ${r * .5} ${r * .2}`, 0, c[2], r * .12)));
  }
  const flor = (x, y, k, c, o) => G(`translate(${x} ${y}) scale(${k})`, [0, 72, 144, 216, 288].map(g => G(`rotate(${g})`, D('M0 0C-14 -10 -12 -28 0 -30C12 -28 14 -10 0 0Z', c, o, 2))).join('') + C(0, 0, 6, AM, ` stroke="${OS}" stroke-width="1.4"`));
  const crom = (x, y, h, c) => R(x - 9, y, 18, h, 9, c, ` stroke="${OS}" stroke-width="2.5"`) + R(x - 5, y + 5, 4, h - 10, 2, '#fff', ' fill-opacity=".45"');
  const alelo = (x, y, t, c) => R(x - 13, y - 11, 26, 22, 6, c, ` stroke="${OS}" stroke-width="2"`) + T(x, y + 6, t, 16, '#0A0D20');
  const gam = (x, y, t, c, r) => C(x, y, r || 15, c || '#1C6FA6', ' stroke="#fff" stroke-width="2"') + T(x, y + 5.5, t, 15, '#fff');
  // persona: v varón, m mujer
  function per(x, y, k, m, o) {
    o = o || {}; const ro = m ? '#FF5FA2' : '#1CB0F6', cab = o.pelo || '#4A2A10';
    return G(`translate(${x} ${y}) scale(${k})`, (m ? D('M-17 -34C-22 -62 22 -62 17 -34C24 -20 22 -10 16 -6H-16C-22 -10 -24 -20 -17 -34Z', cab, OS, 2) : '') + D('M-24 34C-24 8 -14 0 0 0C14 0 24 8 24 34Z', ro, OS, 2) + R(-5, -12, 10, 15, 4, '#D99A6C') + E(0, -28, 14, 16, '#EDB98A', ` stroke="${OS}" stroke-width="2"`) + (m ? D('M-14 -30C-12 -46 12 -46 14 -30C6 -38 -4 -38 -14 -30Z', cab) : D('M-15 -30C-16 -52 16 -52 15 -30C8 -38 -8 -38 -15 -30Z', cab, OS, 1)) + C(-5, -26, 1.8, OS) + C(5, -26, 1.8, OS) + D(o.mal ? 'M-5 -16Q0 -20 5 -16' : 'M-5 -19Q0 -14 5 -19', 0, OS, 1.6));
  }

  LAM.locusgen = function (N) {
    const H = 590; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE) + '<g transform="translate(0 34)">' + T(166, 26, 'del padre', 14, '#9BDCFF') + T(274, 26, 'de la madre', 14, '#FFB3D2');
    s += D('M150 40C140 40 140 60 140 100V300C140 360 132 420 140 470', 0, 0, 0) + crom(166, 38, 180, '#1C8FD6') + crom(166, 214, 270, '#1C8FD6') + crom(274, 38, 180, '#D9468A') + crom(274, 214, 270, '#D9468A') + [166, 274].map(x => E(x, 216, 13, 9, AM, ` stroke="${OS}" stroke-width="2"`)).join('');
    const loc = (y, a, b, ca, cb) => R(134, y - 18, 172, 36, 12, 'none', ' stroke="#fff" stroke-width="2" stroke-dasharray="5 5"') + alelo(166, y, a, ca) + alelo(274, y, b, cb);
    s += loc(98, 'A', 'a', '#FFE066', '#B5F08A') + loc(300, 'B', 'B', '#FFC06B', '#FFC06B') + loc(410, 'd', 'd', '#E3CBFF', '#E3CBFF');
    s += arv(400, 98, 20, 1, 1) + meF(312, 98, 372, 98, '#fff', 3) + flor(398, 300, .75, '#A560FF', '#4A1F86') + meF(312, 300, 366, 300, '#fff', 3) + T(396, 137, 'Aa: amarilla', 12.5, '#FFE066') + T(394, 340, 'BB: púrpura', 12.5, '#E3CBFF') + meF(312, 410, 352, 410, '#fff', 3) + G('translate(398 410)', D('M0 34V-20M0 10C-18 8 -20 -8 -4 -4M0 -4C16 -6 18 -20 2 -16', 0, '#5DB02A', 4) + E(0, 38, 26, 5, '#8A5A2E')) + T(396, 466, 'dd: enana', 12.5, '#B5F08A');
    // hebra que se amplía
    s += D('M156 236L18 226M156 262L18 292', 0, '#fff', 1.4, ' stroke-opacity=".5"') + R(14, 226, 96, 66, 10, AGUA, ' stroke="#9BDCFF" stroke-width="2"') + D('M22 259C34 236 46 236 58 259S82 282 100 259', 0, AZ, 4) + D('M22 259C34 282 46 282 58 259S82 236 100 259', 0, RO, 4) + D('M34 246V272M46 244V274M70 246V272M82 244V274', 0, '#FFE066', 2);
    return recorta(svg(s + L(N, 0, 220, 504, 178, 476) + L(N, 1, 62, 322, 62, 292) + L(N, 2, 62, 150, 136, 114) + L(N, 3, 62, 66, 156, 92) + L(N, 4, 62, 366, 136, 318) + L(N, 5, 372, 182, 304, 112) + '</g>', H, 'Par de cromosomas homólogos con tres genes'));
  };

  LAM.guisantes = function (N, _h, k) {
    let s = R(0, 0, 160, 128, 0, k % 2 ? '#123018' : NOCHE);
    const vs = T(80, 58, '/', 26, '#fff'), vaina = (x, c, o, inf) => G(`translate(${x} 52) rotate(-70)`, inf ? D('M-34 0C-26 -14 26 -14 34 0C26 14 -26 14 -34 0Z', c, o, 2) + [-20, -7, 7, 20].map(q => C(q, 0, 6.5, '#fff', ' fill-opacity=".28"')).join('') : D('M-34 0C-28 -9 -24 -4 -20 -9C-14 -12 -12 -4 -6 -9C0 -12 2 -4 8 -9C14 -12 16 -4 22 -8L34 0C26 9 22 4 18 9C12 12 10 4 4 9C-2 12 -4 4 -10 9C-16 12 -18 4 -24 8Z', c, o, 2));
    const pl = (x, h, ax) => D(`M${x} 96V${96 - h}`, 0, '#4EB02A', 4) + [.3, .55, .8].map((q, i) => D(`M${x} ${96 - h * q}q${i % 2 ? 12 : -12} -8 ${i % 2 ? 16 : -16} 2q${i % 2 ? -6 : 6} 6 ${i % 2 ? -16 : 16} -2Z`, '#7BE03A', '#1D5A10', 1.2)).join('') + (ax === 1 ? flor(x + 13, 96 - h * .42, .34, '#A560FF', '#4A1F86') + flor(x - 13, 96 - h * .68, .34, '#A560FF', '#4A1F86') : ax === 2 ? flor(x, 92 - h, .42, '#A560FF', '#4A1F86') : '');
    if (k === 0) s += arv(40, 52, 26, 1, 1) + vs + arv(120, 52, 26, 1, 0);
    if (k === 1) s += arv(40, 52, 26, 1, 1) + vs + arv(120, 52, 26, 0, 1);
    if (k === 2) s += flor(40, 56, 1.05, '#A560FF', '#4A1F86') + vs + flor(120, 56, 1.05, '#fff', '#7A7A92');
    if (k === 3) s += vaina(40, '#5DB02A', '#1D5A10', 1) + vs + vaina(120, '#5DB02A', '#1D5A10', 0);
    if (k === 4) s += vaina(40, '#5DB02A', '#1D5A10', 1) + vs + vaina(120, '#F2C318', '#8A6400', 1);
    if (k === 5) s += pl(40, 82, 1) + vs + pl(120, 72, 2);
    if (k === 6) s += pl(40, 88) + vs + pl(120, 38) + D('M8 96H152', 0, '#8A5A2E', 5);
    if (k === 7) s += G('translate(0 12)', pl(80, 84, 1) + mueve(C(56, 34, 4, AM) + C(64, 26, 3, AM), '0 0;16 12;0 0', 3) + arv(24, 80, 12, 1, 1) + arv(136, 80, 12, 0, 1) + arv(24, 50, 12, 1, 0) + arv(136, 50, 12, 1, 1));
    if (k < 7) s += [[40, 'dominante', AM], [120, 'recesivo', '#C9D3EE']].map(q => R(q[0] - 36, 105, 72, 18, 9, q[2], ` stroke="${OS}" stroke-width="1.5"`) + T(q[0], 118, q[1], 12.5, '#120E22')).join('');
    return meCel(s, 160, 128, N[k]);
  };
  LAM.guisantes.rejilla = 4;

  LAM.uniforme = function (N) {
    const H = 246; let s = euDefs() + R(0, 0, 440, H, 14, '#123018');
    s += arv(150, 44, 28, 1, 1) + arv(300, 44, 28, 0, 1) + T(225, 52, '×', 30, '#fff') + T(104, 40, 'AA ', 20, '#FFE066', 'end') + T(346, 40, 'aa ', 20, '#B5F08A', 'start');
    s += meF(150, 78, 150, 94, '#fff', 3.4) + meF(300, 78, 300, 94, '#fff', 3.4) + gam(150, 114, 'A', '#C28A00') + gam(300, 114, 'a', '#3E8A1A') + meF(164, 126, 190, 152, '#fff', 3.4) + meF(286, 126, 260, 152, '#fff', 3.4) + meFl('M150 114L200 166', C(0, 0, 8, AM), 2.8) + meFl('M300 114L250 166', C(0, 0, 8, VE), 2.8);
    s += [117, 171, 225, 279, 333].map(x => arv(x, 184, 21, 1, 1) + T(x, 226, 'Aa  ', 16, '#FFE066')).join('');
    return recorta(svg(s + L(N, 0, 60, 76, 126, 56) + L(N, 1, 386, 116, 316, 114) + L(N, 2, 44, 156, 100, 176), H, 'Principio de la uniformidad: AA por aa da toda la F1 Aa, amarilla'));
  };

  LAM.leyuno = function (N) {
    const H = 372; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE);
    s += arv(146, 48, 24, 1, 1) + arv(294, 48, 24, 1, 1) + T(220, 57, '×', 28, '#fff') + T(114, 42, 'Aa ', 18, '#FFE066', 'end') + T(326, 42, 'Aa ', 18, '#FFE066', 'start');
    // los dos alelos se separan: uno a cada gameto
    s += [146, 294].map(x => [[-1, 'A', '#C28A00', AM], [1, 'a', '#3E8A1A', VE]].map(q => meF(x + q[0] * 10, 76, x + q[0] * 26, 100, '#fff', 3.2) + gam(x + q[0] * 34, 118, q[1], q[2]) + meFl(`M${x} 52L${x + q[0] * 34} 112`, C(0, 0, 7, q[3]), 2.8)).join('')).join('');
    // cuadro de Punnett
    const X = 132, Y = 196, c = 80; s += gam(X + c / 2, Y - 20, 'A', '#C28A00', 14) + gam(X + c * 1.5, Y - 20, 'a', '#3E8A1A', 14) + gam(X - 20, Y + c / 2, 'A', '#C28A00', 14) + gam(X - 20, Y + c * 1.5, 'a', '#3E8A1A', 14);
    s += [[0, 0, 'AA', 1], [1, 0, 'Aa', 1], [0, 1, 'Aa', 1], [1, 1, 'aa', 0]].map(q => R(X + q[0] * c, Y + q[1] * c, c, c, 0, q[3] ? '#4A3A08' : '#1C4A10', ' stroke="#fff" stroke-width="2"') + arv(X + q[0] * c + c / 2, Y + q[1] * c + 31, 21, q[3], 1) + T(X + q[0] * c + c / 2, Y + q[1] * c + 72, q[2] + '  ', 17, '#fff')).join('');
    s += arv(334, 330, 11, 1, 1) + arv(358, 330, 11, 1, 1) + arv(382, 330, 11, 1, 1) + T(400, 336, ':', 20, '#fff') + arv(418, 330, 11, 0, 1) + T(372, 363, '3 : 1', 22, '#FFE066');
    return recorta(svg(s + L(N, 0, 60, 76, 124, 58) + L(N, 1, 392, 154, 340, 126) + L(N, 2, 62, 184, 136, 202) + L(N, 3, 366, 268, 358, 318), H, 'Primera ley de Mendel: los alelos se separan y la F2 sale 3 a 1'));
  };

  LAM.leydos = function (N) {
    const H = 590; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE) + arv(150, 42, 27, 1, 1) + arv(300, 42, 27, 1, 1) + T(225, 50, '×', 30, '#fff') + T(150, 88, 'AaBb ', 16, '#FFE066') + T(300, 88, 'AaBb ', 16, '#FFE066');
    const g = ['AB', 'Ab', 'aB', 'ab'], cg = ['#E0A81A', '#E5832E', '#62B530', '#35A878'], X = 88, Y = 168, c = 72;
    const ga = (x, y, i) => R(x - 20, y - 14, 40, 28, 14, cg[i], ' stroke="#fff" stroke-width="2"') + T(x, y + 6, g[i] + '  ', 16, '#fff');
    s += g.map((t, i) => ga(X + c * (i + .5), Y - 22, i) + ga(X - 26, Y + c * (i + .5), i)).join('');
    s += [0, 1, 2, 3].map(f => [0, 1, 2, 3].map(q => { const a = g[f][0] + g[q][0], b = g[f][1] + g[q][1], A = /A/.test(a), B = /B/.test(b), or = z => z.split('').sort().join('').replace(/^([a-z])([A-Z])$/, '$2$1'), x = X + q * c, y = Y + f * c; return R(x, y, c, c, 0, A && B ? '#4A3A08' : A ? '#4A2402' : B ? '#1C4A10' : '#0E3A2A', ' stroke="#8B84B3" stroke-width="1.4"') + arv(x + c / 2, y + 29, 17, A, B) + T(x + c / 2, y + 64, or(a) + or(b), 13, '#fff'); }).join('')).join('');
    s += g.map((t, i) => meFl(`M${X + c * (i + .5)} ${Y - 22}V${Y + c * (i + .5)}`, C(0, 0, 8, '#fff', ' fill-opacity=".6"'), 3.2, i * .6)).join('');
    s += [[1, 1, '9'], [1, 0, '3'], [0, 1, '3'], [0, 0, '1']].map((q, i) => arv(62 + i * 98, 550, 17, q[0], q[1]) + T(88 + i * 98, 559, q[2] + '    ', 24, ['#C6E000', '#FFB347', '#B98CFF', VE][i], 'start') + (i < 3 ? T(122 + i * 98, 556, ':', 22, '#fff') : '')).join('');
    return recorta(svg(s + L(N, 0, 382, 34, 324, 38) + L(N, 1, 54, 118, 106, 138) + L(N, 2, 74, 508, 68, 534) + L(N, 3, 150, 478, 158, 534) + L(N, 4, 312, 508, 264, 536) + L(N, 5, 366, 478, 358, 534), H, 'Segunda ley de Mendel: cuadro de 16 casillas, 9 a 3 a 3 a 1'));
  };

  LAM.nomendel = function (N, _h, k) {
    let s = R(0, 0, 200, 128, 0, k % 2 ? AGUA : NOCHE);
    const vaca = (x, y, z, m) => G(`translate(${x} ${y}) scale(${z})`, D('M-30 -12C-30 -20 24 -22 30 -12L32 14H22V30H14V14H-16V30H-24V14C-32 12 -32 -2 -30 -12Z', m === 1 ? '#A8401A' : m === 2 ? '#F6F1E6' : '#C98A6A', OS, 2) + D('M28 -18L46 -22L52 -8L42 2L30 -4Z', m === 1 ? '#8E3010' : m === 2 ? '#fff' : '#B87454', OS, 2) + D('M34 -22L30 -32M44 -23L48 -33', 0, '#FFE2B0', 3) + C(43, -13, 2, OS) + (m === 3 ? D('M-22 -10l3 4M-14 -14l3 5M-6 -8l3 5M4 -14l3 5M12 -8l3 5M20 -14l3 5M-20 2l3 5M-10 0l3 5M0 2l3 5M10 2l3 5M20 0l3 5', 0, '#fff', 3) + D('M-18 -14l3 4M-10 -6l3 5M0 -14l3 5M8 -2l3 5M16 -14l3 5M-14 6l3 4M4 8l3 4', 0, '#8E3010', 3) : ''));
    const rat = (x, y, z, c, o) => G(`translate(${x} ${y}) scale(${z})`, D('M-20 6C-36 10 -38 -6 -50 0', 0, '#FFB3BC', 3) + D('M-22 8C-24 -12 0 -20 14 -10C24 -6 30 2 32 6C24 12 -14 14 -22 8Z', c, OS, 2) + C(10, -12, 7, c, ` stroke="${OS}" stroke-width="2"`) + C(10, -12, 3.5, '#FFB3BC') + C(21, -1, 2, o || OS));
    if (k === 0) s += flor(44, 32, .8, '#E03048', '#6A0A17') + T(100, 40, '×', 22, '#fff') + flor(156, 32, .8, '#fff', '#7A7A92') + meF(100, 50, 100, 66, '#fff', 3) + meLa(100, 90, flor(0, 0, .85, '#FF9EC0', '#8E1F52'), 2.4) + T(154, 96, 'rosada', 13, '#FFB3D2');
    if (k === 1) s += vaca(46, 36, .72, 1) + T(98, 42, '×', 22, '#fff') + vaca(146, 36, .72, 2) + meF(100, 52, 100, 68, '#fff', 3) + vaca(96, 98, .84, 3) + T(164, 104, 'roano', 13, '#FFC79A');
    if (k === 2) s += [['Iᴬ', RO, 40], ['Iᴮ', AZ, 100], ['i', '#A99FC8', 160]].map((q, i) => R(q[2] - 22, 14, 44, 32, 10, q[1], ` stroke="${OS}" stroke-width="2"`) + T(q[2], 37, q[0] + '  ', 20, '#fff')).join('') + D('M40 48L62 72M100 48L62 72M100 48L138 72M160 48L138 72', 0, '#fff', 2, ' stroke-dasharray="4 5"') + [[62, 'AB'], [138, 'B']].map((q, i) => mueve(E(q[0], 92, 26, 20, '#D8263C', ' stroke="#5E0815" stroke-width="2"') + E(q[0], 92, 13, 8, '#8E1022') + (i ? [[-26, 0], [26, 0], [0, -20], [0, 20]] : [[-26, 0], [26, 0]]).map(p => R(q[0] + p[0] - 4, 92 + p[1] - 4, 8, 8, 2, AZ, ` stroke="${OS}"`)).join('') + (i ? '' : [[0, -20], [0, 20]].map(p => C(q[0] + p[0], 92 + p[1], 5, RO, ` stroke="${OS}"`)).join('')), '0 0;0 -3;0 0', 2.4, i) + T(q[0], 97, q[1] + '   ', 14, '#fff')).join('');
    if (k === 3) s += rat(52, 30, .95, '#33333F') + T(112, 36, '9  negros', 13.5, '#fff', 'start') + rat(52, 66, .95, '#9A5E30') + T(112, 72, '3  marrones', 13.5, '#FFC79A', 'start') + rat(52, 102, .95, '#fff', '#E03048') + T(112, 108, '4  albinos', 13.5, '#FFB3BC', 'start');
    if (k === 4) { const h = [10, 22, 42, 62, 74, 62, 42, 22, 10], c = ['#FBE3CC', '#F3CFA8', '#E3B083', '#CB9062', '#AD7246', '#8A5530', '#6A3D20', '#4C2912', '#351B0A']; s += h.map((a, i) => R(18 + i * 18.4, 104 - a, 17, a, 3, c[i], ` stroke="${OS}" stroke-width="1.2"`)).join('') + D('M14 98C50 92 66 24 100 24S150 92 186 98', 0, '#FFE066', 3) + meFl('M14 98C50 92 66 24 100 24S150 92 186 98', meBri('#fff'), 4) + D('M12 105H188', 0, '#fff', 2) + T(100, 121, 'de claro a oscuro, sin saltos', 11.5, '#fff'); }
    if (k === 5) s += R(76, 12, 48, 26, 8, AM, ` stroke="${OS}" stroke-width="2"`) + T(100, 31, '1 gen', 14, '#0A0D20') + [[34, 'ojo'], [78, 'corazón'], [122, 'hueso'], [166, 'sangre']].map((q, i) => meF(100, 40, q[0], 66, '#fff', 2.6) + meFl(`M100 40L${q[0]} 72`, meBri('#FFE066'), 2.4, i * .4)).join('') + E(34, 86, 17, 11, '#fff', ` stroke="${OS}" stroke-width="2"`) + C(34, 86, 7, '#1C8FD6') + C(34, 86, 3, OS) + D('M78 100C60 88 62 72 72 74Q77 75 78 80Q79 75 84 74C94 72 96 88 78 100Z', '#E03048', OS, 2) + D('M116 72C110 70 108 78 113 80L117 94C110 96 113 104 120 100C126 105 131 98 126 94L122 80C130 78 124 70 119 74Z', '#F3E3C8', OS, 2) + E(166, 86, 16, 12, '#D8263C', ' stroke="#5E0815" stroke-width="2"') + E(166, 86, 7, 4.5, '#8E1022') + T(34, 118, 'ojo ', 12, '#fff') + T(78, 118, 'corazón', 12, '#fff') + T(122, 118, 'hueso', 12, '#fff') + T(168, 118, 'sangre', 12, '#fff');
    return meCel(s, 200, 128, N[k]);
  };
  LAM.nomendel.rejilla = 3;

  LAM.detsexo = function (N, _h, k) {
    let s = R(0, 0, 160, 120, 0, k % 2 ? '#123018' : NOCHE);
    const cx = (x, y, z, c, h) => G(`translate(${x} ${y}) scale(${z})`, D(h ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, OS, 10) + D(h ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, c, 6.5) + C(0, 0, 3, AM));
    const ave = (x, c, cr) => G(`translate(${x} 40)`, D('M-20 6C-26 -2 -34 -6 -36 -14C-28 -12 -22 -10 -16 -6C-6 -14 6 -12 12 -20C16 -28 28 -26 28 -16C28 -4 18 14 0 16C-10 16 -16 12 -20 6Z', c, OS, 2) + D('M28 -18L37 -14L28 -12Z', NA, OS, 1.4) + C(22, -18, 2, OS) + (cr ? D('M16 -24C14 -32 20 -30 20 -26C22 -34 28 -30 25 -25Z', '#E03048', OS, 1.4) : '') + D('M-2 16V26M6 15V25', 0, NA, 2.6)), NA = '#FF9600';
    const bicho = (x, c, l) => G(`translate(${x} 42)`, D(`M-${l} 2C-${l} -6 12 -10 20 -4C26 0 22 8 14 8H-${l - 6}C-${l + 2} 8 -${l} 4 -${l} 2Z`, c, OS, 2) + D('M-6 6L-16 -16L-26 20M4 8L0 22M12 8L14 22', 0, c, 3.4) + D('M18 -6L32 -20M20 -4L36 -12', 0, c, 2) + C(16, -1, 2, OS));
    const abj = (x, z, zg) => G(`translate(${x} 40) scale(${z})`, E(-6, -16, 15, 8, '#D9F1FF', ` fill-opacity=".8" stroke="${OS}" stroke-width="1.4" transform="rotate(20 -6 -16)"`) + E(-8, 0, zg ? 21 : 19, zg ? 13 : 10, '#FFC21A', ` stroke="${OS}" stroke-width="2"`) + D('M-18 -7V7M-9 -10V10M0 -9V9', 0, OS, 4) + C(15, -1, zg ? 9 : 7, '#4A2A10', ` stroke="${OS}"`) + (zg ? E(17, -3, 5, 6, '#C0392B') : C(17, -2, 2, '#fff')));
    const d = [['XX', 'XY'], ['ZW', 'ZZ'], ['XX', 'XO'], ['2n', 'n']][k];
    if (k === 0) s += per(40, 46, .7, 1) + per(118, 46, .7, 0) + cx(30, 90, .62, RO) + cx(50, 90, .62, RO) + cx(108, 90, .62, RO) + cx(130, 90, .62, AZ, 1);
    if (k === 1) s += ave(42, '#B5794A') + ave(118, '#3A6FD0', 1) + cx(30, 90, .62, '#FFB347') + cx(52, 90, .5, '#A560FF', 1) + cx(108, 90, .62, '#FFB347') + cx(130, 90, .62, '#FFB347');
    if (k === 2) s += bicho(42, '#6BC02E', 30) + bicho(120, '#4E9A22', 22) + cx(30, 90, .62, RO) + cx(52, 90, .62, RO) + cx(110, 90, .62, RO) + C(132, 90, 10, 'none', ' stroke="#fff" stroke-width="2" stroke-dasharray="4 4"');
    if (k === 3) s += abj(42, 1) + abj(118, 1.1, 1) + [28, 40, 52].map(x => cx(x - 4, 90, .4, RO) + cx(x + 3, 90, .4, AZ)).join('') + [108, 120, 132].map(x => cx(x, 90, .42, RO)).join('');
    s += T(41, 117, '♀ ' + d[0], 13, '#FFB3D2') + T(119, 117, '♂ ' + d[1], 13, '#9BDCFF');
    return meCel(s, 160, 120, N[k]);
  };
  LAM.detsexo.rejilla = 4;

  LAM.ligadox = function (N) {
    const H = 470; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE) + per(130, 74, 1.1, 1) + per(310, 74, 1.1, 0) + T(220, 72, '×', 30, '#fff');
    const cx = (x, y, z, h, y1) => G(`translate(${x} ${y}) scale(${z})`, D(y1 ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, OS, 11) + D(y1 ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, y1 ? AZ : h ? '#FF5A4A' : RO, 7) + C(0, 0, 3, AM)) + (y1 ? '' : T(x + 15 * z, y - 12 * z, h ? 'h' : 'H', 13 * z + 2, h ? '#FF9CA6' : '#fff', 'start'));
    s += cx(108, 140, .9, 0) + cx(146, 140, .9, 1) + cx(288, 140, .9, 0) + cx(330, 140, .9, 0, 1);
    s += meFl('M108 140L62 232', C(0, 0, 9, RO), 3) + meFl('M146 140L168 232', C(0, 0, 9, '#FF5A4A'), 3, .5) + meFl('M330 140L276 232', C(0, 0, 9, AZ), 3, 1) + meFl('M330 140L382 232', C(0, 0, 9, AZ), 3, 1.5);
    s += [[62, [0, 0], 1], [168, [1, 0], 1], [276, [0, 2], 0], [382, [1, 2], 0]].map((q, i) => { const x = q[0], mal = i === 3, por = i === 1; return D(`M220 170V190H${x}V204`, 0, '#8B84B3', 2.4) + R(x - 48, 208, 96, 150, 14, mal ? '#5A1420' : AGUA, ` stroke="${mal ? '#FF5A4A' : por ? '#FFE066' : '#9BDCFF'}" stroke-width="2.5"`) + per(x, 276, .9, q[2], { mal }) + cx(x - 18, 332, .68, q[1][0]) + cx(x + 18, 332, .68, q[1][1] === 1, q[1][1] === 2) + T(x, 378, mal ? 'hemofílico' : por ? 'portadora' : q[2] ? 'sana  ' : 'sano  ', 13.5, mal ? '#FF9CA6' : por ? '#FFE066' : '#fff') + T(x, 396, '25 % ', 13, '#fff'); }).join('');
    return recorta(svg(s + L(N, 0, 52, 40, 112, 52) + L(N, 1, 390, 40, 330, 52) + L(N, 2, 116, 434, 116, 356) + L(N, 3, 330, 434, 330, 356), H, 'Hemofilia: hijos de madre portadora y padre sano'));
  };

  LAM.pedigri = function (N) {
    const H = 476; let s = '';
    const ln = d => D(d, 0, OS, 6) + D(d, 0, '#fff', 3), V = (x, y, a) => R(x - 18, y - 18, 36, 36, 3, OS) + R(x - 15, y - 15, 30, 30, 2, a ? '#FF5A4A' : '#0E2A44', ' stroke="#fff" stroke-width="3"'), M = (x, y, p, a) => E(x, y, 19.5, 19.5, OS) + E(x, y, 16, 16, a ? '#FF5A4A' : '#0E2A44', ' stroke="#fff" stroke-width="3"') + (p ? C(x, y, 5.5, '#FFE066') : '');
    s += ['I', 'II', 'III'].map((t, i) => T(22, 76 + i * 122, t + '   ', 17, '#FFE066')).join('');
    s += ln('M150 70H270M210 70V136M66 136H330M66 136V175M212 136V175M330 136V175') + V(150, 70, 1) + M(270, 70);
    s += ln('M212 192H132M330 192H404M172 192V256M112 256H232M112 256V298M172 256V298M232 256V298M367 192V256M340 256H396M340 256V298M396 256V298') + M(66, 192, 1) + V(132, 192) + M(212, 192, 1) + M(330, 192, 1) + V(404, 192);
    s += V(112, 316, 1) + M(172, 316) + V(232, 316) + M(340, 316, 1) + V(396, 316, 1);
    return recorta(svg(euDefs() + R(0, 0, 440, H, 14, AGUA) + '<g transform="translate(0 38)">' + s + L(N, 0, 94, 28, 146, 54) + L(N, 1, 326, 28, 276, 54) + L(N, 2, 330, 98, 226, 70) + L(N, 3, 84, 376, 110, 332) + L(N, 4, 270, 240, 218, 198) + L(N, 5, 284, 376, 348, 256) + '</g>', H, 'Árbol genealógico de una familia con hemofilia'));
  };

  LAM.mutacrom = function (N, _h, k) {
    let s = R(0, 0, 160, 140, 0, NOCHE); const c = ['#1C8FD6', '#D9468A', '#E08A1A', '#4EA82A', '#7A4FD0'];
    const cr = (x, y, l, o) => l.map((q, i) => R(x - 11, y + i * 18, 22, 18, i === 0 || i === l.length - 1 ? 7 : 1, typeof q === 'string' ? q : c[q], ` stroke="${OS}" stroke-width="1.8"`) + (typeof q === 'string' ? '' : T(x, y + i * 18 + 14, 'ABCDE'[q] + '   ', 13, '#fff'))).join(''), fl = meF(66, 66, 92, 66, '#fff', 3.4);
    if (k === 0) s += cr(44, 22, [0, 1, 2, 3, 4]) + fl + cr(116, 31, [0, 1, 3, 4]) + mueve(cr(144, 58, [2]), '0 0;6 10;0 0', 3);
    if (k === 1) s += cr(44, 22, [0, 1, 2, 3, 4]) + fl + cr(116, 13, [0, 1, 2, 2, 3, 4]) + D('M132 50H140V84H132', 0, '#FFE066', 2.6);
    if (k === 2) s += cr(44, 22, [0, 1, 2, 3, 4]) + fl + cr(116, 22, [0, 3, 2, 1, 4]) + meQ('M134 44C152 54 152 80 136 90', 134, 91, 160, '#FFE066', 3);
    if (k === 3) { const g = ['#A99FC8', '#8B84B3', '#6E678F', '#524C70']; s += cr(24, 22, [0, 1, 2, 3, 4]) + cr(54, 31, g) + meF(72, 66, 88, 66, '#fff', 3) + cr(108, 22, [0, 1, 2, g[2], g[3]]) + cr(140, 31, [g[0], g[1], 3, 4]); }
    return meCel(s, 160, 140, N[k]);
  };
  LAM.mutacrom.rejilla = 4;

  LAM.recombinante = function (N) {
    const H = 620; let s = euDefs() + R(0, 0, 440, H, 14, '#123018') + D('M0 0H440V214H0Z', NOCHE) + D(`M0 372H440V${H}H0Z`, AGUA);
    const adn = (x, y, n, a, b) => { let h = '', i; for (i = 0; i < n; i++) h += D(`M${x + i * 9} ${y - 9}V${y + 9}`, 0, '#fff', 1.6, ' stroke-opacity=".6"'); return h + D(`M${x - 4} ${y - 9}H${x + n * 9 - 4}`, 0, a, 5) + D(`M${x - 4} ${y + 9}H${x + n * 9 - 4}`, 0, b, 5); };
    // célula humana y gen
    s += C(52, 52, 38, '#4A2A5A', ' stroke="#E3CBFF" stroke-width="3"') + C(52, 52, 18, '#6A35C0', ' stroke="#E3CBFF" stroke-width="2"') + D('M42 50Q48 42 54 52T64 54', 0, RO, 3) + T(52, 108, 'célula humana', 12, '#E3CBFF') + meF(94, 52, 122, 52, '#fff', 3) + adn(134, 52, 8, '#8B84B3', '#8B84B3') + adn(206, 52, 10, RO, RO) + adn(296, 52, 8, '#8B84B3', '#8B84B3') + D('M204 32V28H290V32', 0, '#FFB3D2', 2.4);
    // tijeras
    const tij = (x, y, g) => G(`translate(${x} ${y}) rotate(${g}) scale(.8)`, mueve(D('M0 0L-9 -30M0 0L9 -30', 0, '#E6EEF6', 5) + C(-8, 10, 7, 'none', ' stroke="#FF9600" stroke-width="4"') + C(8, 10, 7, 'none', ' stroke="#FF9600" stroke-width="4"') + C(0, 0, 3, OS), '0 0;0 -5;0 0', 1.4));
    s += tij(204, 92, 0) + tij(290, 92, 0) + meF(247, 74, 247, 122, '#fff', 3.4) + adn(206, 142, 10, RO, RO) + D('M196 133H206M288 151H300', 0, RO, 5) + T(247, 176, 'puntas pegajosas', 12, '#FFB3D2');
    // plásmido
    s += vpAnillo(82, 170, 40, 30, 22, 5, '#8FDBFF', '#1CB0F6', 4) + T(82, 176, 'vector', 13, '#9BDCFF') + tij(82, 224, 0) + meQ('M82 208C96 250 120 268 150 276', 153, 277, 14, '#fff', 3.4) + meQ('M247 184V226', 247, 230, 90, '#fff', 3.4);
    // recombinante
    s += vpAnillo(226, 294, 62, 42, 30, 6, '#8FDBFF', '#1CB0F6', 5) + D('M186 262C204 246 248 246 266 262', 0, OS, 17) + D('M186 262C204 246 248 246 266 262', 0, RO, 12) + mueve(meEnz(288, 262, 1, 'Ve'), '0 0;-6 -4;0 0', 2) + T(226, 300, 'plásmido', 13, '#fff') + T(226, 315, 'recombinante', 12, '#fff') + meF(226, 344, 226, 390, '#fff', 4) + meFl('M226 300V440', C(0, 0, 10, 'none', ` stroke="${RO}" stroke-width="4"`), 3);
    // bacterias
    const ba = (x, y, k, b) => G(`translate(${x} ${y}) scale(${k})`, R(-70, -30, 140, 60, 30, '#2F7D4A', ` stroke="#7ED69A" stroke-width="4"`) + D('M-46 -2C-34 -20 -20 14 -8 -4S14 12 20 -6', 0, '#D5F7A8', 3) + C(44, 0, 11, 'none', ' stroke="#8FDBFF" stroke-width="5"') + D('M37 -9A11 11 0 0 1 53 -6', 0, RO, 5) + D('M-70 0C-84 -10 -90 10 -104 0', 0, '#7ED69A', 3));
    s += ba(226, 438, 1.05) + meF(166, 476, 122, 504, '#fff', 3) + meF(226, 478, 226, 502, '#fff', 3) + meF(286, 476, 330, 504, '#fff', 3) + [96, 226, 352].map(x => ba(x, 526, .62)).join('');
    s += [[70, 566], [112, 576], [200, 570], [246, 578], [330, 568], [376, 578]].map((p, i) => mueve([0, 1, 2, 3].map(j => esfera(p[0] + j * 8, p[1] + (j % 2 ? 5 : 0), 5, ['Or', 'Na', 'Or', 'Ro'][j])).join(''), '0 0;0 5;0 0', 2, i * .3)).join('');
    return recorta(svg(s + L(N, 0, 356, 24, 284, 34) + L(N, 1, 372, 116, 300, 92) + L(N, 2, 62, 262, 60, 194) + L(N, 3, 362, 262, 300, 264) + L(N, 4, 370, 408, 296, 428) + L(N, 5, 222, 602, 214, 578), H, 'Pasos para fabricar insulina humana en bacterias'));
  };

  LAM.pcr = function (N, _h, k) {
    let s = R(0, 0, 200, 124, 0, ['#4A2402', AGUA, '#123018'][k]);
    const he = (y, a, up, x0, n) => { let h = '', i; x0 = x0 || 24; n = n || 15; for (i = 0; i < n; i++) h += D(`M${x0 + i * 9} ${y}v${up ? -7 : 7}`, 0, ['#FFE066', '#FF9CA6', '#9BDCFF', '#B5F08A'][(i * 3 + (up ? 1 : 0)) % 4], 3); return h + D(`M${x0 - 4} ${y}H${x0 + n * 9 - 5}`, 0, a, 5); };
    s += R(8, 8, 60, 22, 8, OS, ' fill-opacity=".6"') + T(38, 24, ['95 °C', '55 °C', '72 °C'][k], 14, ['#FF9CA6', '#9BDCFF', '#B5F08A'][k]);
    if (k === 0) s += mueve(he(52, AZ, 0), '0 14;0 0;0 0', 3) + mueve(he(96, RO, 1), '0 -14;0 0;0 0', 3) + [60, 100, 140].map((x, i) => mueve(D(`M${x} 118q4 -5 0 -9t0 -8`, 0, '#FF5A4A', 3), '0 0;0 -4;0 0', 1.4, i * .3)).join('');
    if (k === 1) s += he(50, AZ, 0) + he(98, RO, 1) + mueve(he(66, '#C6E000', 1, 114, 5), '0 10;0 0;0 0', 3) + mueve(he(82, '#C6E000', 0, 24, 5), '0 -10;0 0;0 0', 3) + T(68, 70, 'cebador', 12, '#C6E000').replace('x="68"', 'x="76"') + T(112, 88, 'cebador', 12, '#C6E000', 'start').replace('x="112"', 'x="74"').replace('x="74"', 'x="76"');
    if (k === 2) s += he(46, AZ, 0) + he(62, '#C6E000', 1, 60, 11) + he(104, RO, 1) + he(88, '#C6E000', 0, 24, 11) + mueve(meEnz(54, 56, .95, 'Or', 'Taq'), '40 0;0 0;0 0', 3) + mueve(meEnz(130, 96, .95, 'Or', 'Taq'), '-40 0;0 0;0 0', 3) + T(186, 80, '', 1);
    return meCel(s, 200, 124, N[k]);
  };
  LAM.pcr.rejilla = 3;
  ['locusgen', 'leyuno', 'leydos', 'ligadox', 'pedigri', 'recombinante'].forEach(n => { LAM[n].par = true; });
})();
