/* Láminas de Biología · Genética (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, esfera, punta, svg, recorta, euDefs, euR, meCel, meF, meQ, meP, meFl, meLa, meGi, meBri, meEnz, vpAnillo, euMito } = window.MCLamKit;
  const OS = '#0A0D20', AGUA = '#123A5C', NOCHE = '#1C1740', AZ = '#1CB0F6', RO = '#FF5FA2', AM = '#FFD21A', VE = '#7BE03A';
  const mueve = (h, v, t, b) => `<g>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  // arveja: a = amarilla, l = lisa
  function arv(x, y, r, a, l) {
    const c = a ? ['#FFE98A', '#F2C318', '#8A6400'] : ['#B9F07A', '#5DB02A', '#23600C']; let p = '', i;
    if (!l) { for (i = 0; i < 9; i++) { const g = i * 40 * Math.PI / 180, q = (i * 40 + 20) * Math.PI / 180; p += (i ? 'Q' + (r * 1.12 * Math.cos(g - .35)).toFixed(1) + ' ' + (r * 1.12 * Math.sin(g - .35)).toFixed(1) + ' ' : 'M') + (r * .86 * Math.cos(g)).toFixed(1) + ' ' + (r * .86 * Math.sin(g)).toFixed(1); } p += 'Z'; }
    const q = (a, b) => (r * a).toFixed(1) + ' ' + (r * b).toFixed(1);
    return G(`translate(${x} ${y})`, E(r * .1, r * 1.02, r * .8, r * .16, '#000', ' fill-opacity=".28"') + (l ? C(0, 0, r, c[1], ` stroke="${c[2]}" stroke-width="${r * .12}"`) : D(p, c[1], c[2], r * .12)) + D(`M${q(.78, -.2)}C${q(.86, .5)} ${q(.3, .92)} ${q(-.36, .74)}C${q(.2, .62)} ${q(.62, .3)} ${q(.78, -.2)}Z`, c[2], 0, 0, ' fill-opacity=".38"') + G('rotate(-32)', E(-r * .08, -r * .52, r * .4, r * .2, c[0])) + (l ? E(r * .3, r * .34, r * .13, r * .07, c[2], ' fill-opacity=".8"') : D(`M${q(-.62, .02)}Q${q(-.2, -.2)} ${q(.02, .34)}M${q(.06, -.5)}Q${q(.4, -.28)} ${q(.5, .14)}M${q(-.4, .46)}Q${q(-.1, .4)} ${q(.12, .62)}`, 0, c[2], r * .11)));
  }
  const flor = (x, y, k, c, o) => G(`translate(${x} ${y}) scale(${k})`, [36, 108, 180, 252, 324].map(g => G(`rotate(${g})`, D('M0 -6C-4 -14 -4 -24 0 -30C4 -24 4 -14 0 -6Z', '#4EB02A', '#1D5A10', 1.4))).join('') + [0, 72, 144, 216, 288].map(g => G(`rotate(${g})`, D('M0 0C-20 -8 -19 -31 -5 -31Q0 -27 5 -31C19 -31 20 -8 0 0Z', c, o, 1.8) + D('M0 -5V-23M0 -9Q-4 -16 -8 -21M0 -9Q4 -16 8 -21', 0, o, 1.1, ' stroke-opacity=".5"') + D('M-11 -24Q-9 -28 -5 -28', 0, '#fff', 2.2, ' stroke-opacity=".6"'))).join('') + C(0, 0, 6.4, '#F2A900', ` stroke="${OS}" stroke-width="1.3"`) + [0, 60, 120, 180, 240, 300].map(g => { const a = g * Math.PI / 180; return C((3.6 * Math.cos(a)).toFixed(1), (3.6 * Math.sin(a)).toFixed(1), 1.3, '#FFF1A8'); }).join('') + C(0, 0, 1.3, '#FFF1A8'));
  const crom = (x, y, h, c) => R(x - 9, y, 18, h, 9, c, ` stroke="${OS}" stroke-width="2.5"`) + R(x - 5, y + 5, 4, h - 10, 2, '#fff', ' fill-opacity=".45"');
  const alelo = (x, y, t, c) => R(x - 13, y - 11, 26, 22, 6, c, ` stroke="${OS}" stroke-width="2"`) + T(x, y + 6, t, 16, '#0A0D20');
  const gam = (x, y, t, c, r) => C(x, y, r || 15, c || '#1C6FA6', ' stroke="#fff" stroke-width="2"') + T(x, y + 5.5, t, 15, '#fff');
  // persona: v varón, m mujer
  function per(x, y, k, m, o) {
    o = o || {}; const ro = m ? '#FF5FA2' : '#1CB0F6', so = m ? '#C22E72' : '#0E78B0', cab = o.pelo || '#4A2A10', pi = o.piel || '#EDB98A', ps = o.sombra || '#C98A5C';
    return G(`translate(${x} ${y}) scale(${k})`, (m ? D('M-18 -34C-24 -64 24 -64 18 -34C20 -22 27 -14 21 -4C14 2 8 -2 0 -2S-14 2 -21 -4C-27 -14 -20 -22 -18 -34Z', cab, OS, 2) : '') + D('M-25 34C-26 12 -18 2 -7 0H7C18 2 26 12 25 34Z', ro, OS, 2) + D('M-16 34C-17 24 -16 18 -14 13M16 34C17 24 16 18 14 13', 0, so, 2) + D('M-6 -12V0Q0 7 6 0V-12Z', ps, OS, 1.4) + D(m ? 'M-9 0Q0 11 9 0' : 'M-8 0L0 8L8 0', 0, '#fff', 2.4) + (m ? '' : D('M0 8V32', 0, so, 1.6) + C(0, 15, 1.2, '#fff') + C(0, 23, 1.2, '#fff'))
      + C(-14, -26, 3.6, pi, ` stroke="${OS}" stroke-width="1.4"`) + C(14, -26, 3.6, pi, ` stroke="${OS}" stroke-width="1.4"`) + E(0, -27, 14, 16.5, pi, ` stroke="${OS}" stroke-width="2"`)
      + (m ? D('M-15 -28C-15 -50 15 -50 15 -28C12 -34 6 -38 2 -40C-3 -35 -10 -33 -15 -28Z', cab) + D('M-9 -44Q0 -50 8 -45', 0, '#fff', 1.6, ' stroke-opacity=".35"') : D('M-15 -29C-18 -52 17 -54 16 -29C13 -33 13 -37 11 -39C4 -35 -6 -36 -11 -39C-12 -35 -14 -33 -15 -29Z', cab, OS, 1) + D('M-7 -46Q1 -50 8 -45', 0, '#fff', 1.6, ' stroke-opacity=".3"'))
      + [-5.5, 5.500].map(q => E(q, -26, 3.2, 2.6, '#fff', ` stroke="${OS}" stroke-width=".8"`) + C(q, -26, 1.7, OS) + C(q + .6, -26.700, .6, '#fff')).join('') + D('M-8.500 -31Q-5.500 -33 -3 -31M3 -31Q5.500 -33 8.500 -31', 0, cab, 1.5) + D('M0 -25L-1.500 -21H1', 0, ps, 1.3) + E(-9, -20.500, 2.4, 1.5, '#FF7A8A', ' fill-opacity=".45"') + E(9, -20.500, 2.4, 1.5, '#FF7A8A', ' fill-opacity=".45"') + D(o.mal ? 'M-4.500 -15Q0 -18.500 4.500 -15' : 'M-4.500 -17.500Q0 -13 4.500 -17.500', 0, '#9A2F3A', 1.7));
  }

  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 2}"`;
  // gallina: 1 negra, 2 blanca, 3 mosaico (plumas negras y blancas)
  function gallina(x, y, k, m) {
    const c = m === 1 ? '#23232E' : '#F7F3EA', o = m === 1 ? '#8B84B3' : OS, w = m === 1 ? '#34343F' : '#E6DFD0', pl = '#8C8474', man = (a, b, g, z) => G(`translate(${a} ${b}) rotate(${g}) scale(${z || 1})`, D('M0 -6C5 -3 5 4 0 7C-5 4 -5 -3 0 -6Z', '#23232E'));
    return G(`translate(${x} ${y}) scale(${k})`, E(4, 37, 24, 4, '#000', ' fill-opacity=".3"') + D('M0 20V34M-5 36L0 33L6 36M11 20V34M6 36L11 33L17 36', 0, '#F2A026', 2.8) + D('M-18 -2C-38 -4 -46 -22 -40 -38C-34 -32 -31 -30 -31 -40C-24 -36 -22 -30 -20 -36C-13 -30 -10 -18 -8 -8Z', c, o, 2) + D('M-36 -28C-30 -22 -26 -14 -20 -8M-29 -32C-24 -26 -20 -18 -16 -10', 0, m === 1 ? '#6E6A8A' : pl, 1.3)
      + D('M-24 -8C-22 10 -14 23 5 23C25 23 33 8 29 -8C27 -18 29 -26 27 -33C24 -43 11 -42 10 -32C8 -18 -6 -8 -24 -8Z', c, o, 2) + (m === 3 ? [[-33, -26, -30], [-25, -30, -20], [-14, 2, 60], [18, -18, 10], [22, -4, 0], [14, 15, 40], [-2, 17, 70], [24, 8, 20], [14, -30, 0, .7], [-20, -14, -30], [22, -28, 10, .6]].map(q => man(...q)).join('') : '')
      + D('M-12 -3C-2 -10 15 -8 17 1C13 13 -3 14 -13 7C-10 5 -13 1 -12 -3Z', w, o, 1.8) + (m === 3 ? [[-3, 0, 60], [7, 5, 70], [8, -4, 60, .8], [-5, 8, 80, .7]].map(q => man(...q)).join('') : '') + D('M-6 -1Q4 -5 11 0M-7 4Q4 1 12 5', 0, m === 1 ? '#6E6A8A' : pl, 1.2)
      + D('M10 -37C7 -45 12 -49 14 -43C15 -51 21 -51 21 -43C25 -48 30 -43 26 -36Z', '#E2384A', '#7A0C1C', 1.5) + D('M27 -33L38 -29L27 -26Z', '#F2A026', '#7A4300', 1.5) + D('M25 -26C31 -25 31 -16 27 -15C23 -16 22 -23 25 -26Z', '#E2384A', '#7A0C1C', 1.4) + C(20.500, -33, 3, '#FFD86B', st(OS, 1)) + C(21, -33, 1.4, OS));
  }
  // ratón: c color, b panza, j ojo
  function raton(x, y, k, c, b, j) {
    const o = c === '#33333F' ? '#8B84B3' : OS;
    return G(`translate(${x} ${y}) scale(${k})`, E(2, 15, 34, 3.6, '#000', ' fill-opacity=".3"') + D('M-28 9C-42 14 -46 -2 -56 5', 0, OS, 4.6) + D('M-28 9C-42 14 -46 -2 -56 5', 0, '#FFB3BC', 2.6) + C(17, -15, 7, c, st(o, 1.6)) + D('M-30 10C-35 -13 -10 -23 9 -14C22 -13 35 -3 41 6C43 11 38 14 32 14H-21C-27 14 -30 13 -30 10Z', c, o, 1.8) + D('M-14 13C-6 5 16 5 31 9C36 11 35 13 31 13Z', b) + D('M-20 -2C-10 -8 -2 0 -8 9', 0, o, 1.3, ' stroke-opacity=".6"') + D('M-22 -9C-14 -16 -4 -16 4 -13', 0, '#fff', 2, ' stroke-opacity=".28"') + C(9, -14, 8, c, st(o, 1.6)) + C(9.500, -13.500, 4.8, '#FFB3BC') + E(-13, 14, 7, 2.6, '#FFB3BC', st(OS, 1)) + E(16, 14, 5, 2.2, '#FFB3BC', st(OS, 1)) + C(26, -2, 2.8, j || OS, st(OS, .8)) + C(26.900, -3, .9, '#fff') + C(41, 6, 2.6, '#FF7A8A', st(OS, 1)) + D('M35 6L46 0M35 8L48 8M35 9L45 14', 0, '#fff', .9, ' stroke-opacity=".7"'));
  }
  // perro sentado: c pelo, z sombra, o borde; m = manchas (color) sobre pecho, cara y patas; h = lazo (hembra)
  function perro(x, y, k, c, z, o, m, h) {
    const id = 'pr' + c.slice(1) + (m ? m.slice(1) : ''), w = 1.9, cuerpo = 'M-15 -6C-23 6 -27 22 -25 38H25C27 22 23 6 15 -6Z', cara = 'M-17 -30C-17 -48 17 -48 17 -30C18 -20 13 -9 0 -7C-13 -9 -18 -20 -17 -30Z';
    return G(`translate(${x} ${y}) scale(${k})`, `<defs><clipPath id="${id}a"><path d="${cuerpo}"/></clipPath><clipPath id="${id}b"><path d="${cara}"/></clipPath></defs>` + E(2, 40, 34, 4, '#000', ' fill-opacity=".3"')
      + D('M20 32C36 34 42 20 37 8C35 4 30 6 31 11C33 20 28 24 19 23Z', c, o, w) + D(cuerpo, c, o, w)
      + `<g clip-path="url(#${id}a)">` + (m ? E(-17, 20, 11, 9, m) + E(20, 6, 9, 8, m) : '') + D('M-9 -4C-5 6 5 6 9 -4L6 14C3 19 -3 19 -6 14Z', z) + '</g>' + D(cuerpo, 'none', o, w)
      + E(-19, 34, 10, 7, m || c, st(o, w)) + E(19, 34, 10, 7, c, st(o, w)) + D('M-11 12C-12 22 -12 30 -13 37C-13 42 -2 42 -2 37V16M11 12C12 22 12 30 13 37C13 42 2 42 2 37V16', c, o, w) + D('M-9.500 36V39.500M-6 36V39.500M6 36V39.500M9.500 36V39.500', 0, o, 1.3)
      + D(cara, c, o, w) + `<g clip-path="url(#${id}b)">` + (m ? E(9, -32, 10, 11, m) : '') + '</g>' + D(cara, 'none', o, w)
      + D('M-13 -42C-25 -46 -31 -30 -26 -17C-24 -12 -18 -14 -17 -20C-16 -28 -11 -33 -8 -41Z', m || z, o, w) + D('M13 -42C25 -46 31 -30 26 -17C24 -12 18 -14 17 -20C16 -28 11 -33 8 -41Z', m || z, o, w)
      + E(0, -17, 9.5, 7.500, z, st(o, 1.2)) + D('M-3 -11.500C-3 -4 3 -4 3 -11.500Z', '#FF7A94', '#7A1C34', 1) + D('M0 -18V-13M-6 -14C-4 -11 -1 -11 0 -13C1 -11 4 -11 6 -14', 0, o === OS ? OS : '#0A0D20', 1.4) + E(0, -20.500, 4, 2.900, '#15131F', st('#5A5470', .8)) + E(-1.2, -21.500, 1.2, .7, '#fff', ' fill-opacity=".7"')
      + [-7, 7].map(q => C(q, -29, 3.500, '#2A1608', st(q > 0 && m ? '#fff' : o, .9)) + C(q + 1.1, -30.200, 1.2, '#fff')).join('') + D('M-6 -39Q0 -41.500 6 -39', 0, '#fff', 1.8, ' stroke-opacity=".35"')
      + D('M-14 -8C-6 -2 6 -2 14 -8L14 -4C6 2 -6 2 -14 -4Z', h ? RO : AZ, OS, 1.3) + C(0, 1, 3.2, AM, st(OS, 1.2)));
  }
  // mosca Drosophila: g gris (si no, negra), a alas largas (si no, vestigiales)
  function mosca(x, y, k, g, a) {
    const c = g ? '#B79A6A' : '#2A2A34', o = g ? OS : '#8B84B3';
    return G(`translate(${x} ${y}) scale(${k})`, D('M-8 -8L-20 -16M-9 0L-22 2M-8 6L-18 16M8 -8L20 -16M9 0L22 2M8 6L18 16', 0, o, 2) + E(0, 15, 8.5, 14, c, st(o, 1.8)) + D('M-8 11H8M-8 17H8M-6 23H6', 0, g ? '#5A4322' : '#6E6A8A', 2) + E(0, -4, 9, 9, c, st(o, 1.8)) + (a ? D('M-5 -6C-22 0 -26 26 -17 38C-6 32 -2 10 -3 -4ZM5 -6C22 0 26 26 17 38C6 32 2 10 3 -4Z', '#DDF1FF', '#5A86A8', 1.4, ' fill-opacity=".72"') + D('M-6 0C-14 10 -17 22 -16 34M6 0C14 10 17 22 16 34', 0, '#5A86A8', 1) : D('M-5 -5C-13 -4 -15 4 -11 9C-7 8 -4 2 -4 -3ZM5 -5C13 -4 15 4 11 9C7 8 4 2 4 -3Z', '#DDF1FF', '#5A86A8', 1.4, ' fill-opacity=".85"')) + E(0, -16, 8, 6.5, c, st(o, 1.6)) + E(-6, -17, 4, 5, '#E2384A', st('#7A0C1C', 1.2)) + E(6, -17, 4, 5, '#E2384A', st('#7A0C1C', 1.2)) + D('M-2 -22L-4 -27M2 -22L4 -27', 0, o, 1.4));
  }
  // eritrocito con sus antígenos: t = A, B, AB, O o D (Rh)
  const ag = (x, y, q) => q === 'A' ? D(`M${x} ${y - 5}L${x + 5} ${y + 4}H${x - 5}Z`, AM, OS, 1.3) : q === 'D' ? R(x - 4, y - 4, 8, 8, 1.5, VE, st(OS, 1.3)) : C(x, y, 4, '#5AC8FF', st(OS, 1.3));
  const glob = (x, y, r, t) => [0, 45, 90, 135, 180, 225, 270, 315].map((g, i) => { const a = g * Math.PI / 180; return t === 'O' ? '' : ag(+(x + (r + 2) * Math.cos(a)).toFixed(1), +(y + (r + 2) * Math.sin(a)).toFixed(1), t === 'AB' ? 'AB'[i % 2] : t); }).join('') + C(x, y, r, '#E2384A', st('#7A0C1C', 2)) + C(x, y, r * .55, '#B51F33') + D(`M${x - r * .7} ${y - r * .25}Q${x - r * .4} ${y - r * .8} ${x + r * .1} ${y - r * .8}`, 0, '#FF9CA8', 2.2);
  const hoz = (x, y, k) => G(`translate(${x} ${y}) scale(${k}) rotate(-20)`, D('M-22 10C-16 -16 16 -16 22 10C12 -2 -12 -2 -22 10Z', '#E2384A', '#7A0C1C', 2) + D('M-12 -2C-6 -8 4 -8 10 -4', 0, '#FF9CA8', 2));
  // en el PDF: data-papel = color de ese fondo en papel; data-letra = la letra conserva su color
  const papel = c => ` data-papel="#${[1, 3, 5].map(i => Math.round(255 - (255 - parseInt(c.slice(i, i + 2), 16)) * .16).toString(16).padStart(2, '0')).join('')}"`;
  const fija = h => `<g data-letra="1">${h}</g>`;
  // gameto: óvalo con su alelo; cuadro de Punnett
  const go = (x, y, t, c) => { const w = Math.max(30, t.length * 11 + 14); return `<g data-letra="1">${R(x - w / 2, y - 14, w, 28, 14, c, ` stroke="#fff" stroke-width="2" data-papel="${c}"`)}${T(x, y + 5.500, t + '  ', 16, '#fff')}</g>`; };
  // cols y fils: [texto, color]; cel: [dibujo centrado en 0 0, texto, fondo]
  function cuadro(X, Y, c, cols, fils, cel, z) {
    return cols.map((q, i) => go(X + c * (i + .5), Y - 20, q[0], q[1])).join('') + fils.map((q, i) => go(X - 24, Y + c * (i + .5), q[0], q[1])).join('') + cel.map((q, i) => { const x = X + c * (i % cols.length), y = Y + c * Math.floor(i / cols.length); return R(x, y, c, c, 0, q[2], ' stroke="#fff" stroke-width="2"' + papel(q[2])) + G(`translate(${x + c / 2} ${y + c * .41})`, q[0]) + T(x + c / 2, y + c - 7, q[1] + '  ', z || 15, '#fff'); }).join('');
  }
  // cruce completo: líneas puras → F₁ → cuadro F₁ × F₁. d(k) dibuja RR, Rr y rr
  function puras(N, o) {
    const c = o.lado || 90, H = 212 + 2 * c, d = o.d, g = o.g, X = 222 - c, Y = 200;
    let s = euDefs() + R(0, 0, 440, H, 14, o.f1) + D(`M0 150H440V${H}H0Z`, o.f2);
    s += G('translate(74 80)', d(0, 1.15)) + T(146, 90, '×', 28, '#fff') + G('translate(216 80)', d(2, 1.15)) + meF(262, 82, 302, 82, '#fff', 3.6) + G('translate(362 80)', d(1, 1.25)) + [[74, 0], [216, 2], [362, 1]].map(q => T(q[0], 140, o.t[q[1]] + '  ', 17, '#FFE066')).join('');
    s += cuadro(X, Y, c, [[g[0], o.c[0]], [g[1], o.c[1]]], [[g[0], o.c[0]], [g[1], o.c[1]]], [0, 1, 1, 2].map(k => [d(k, c / 110), o.t[k], o.b[k]]));
    s += [[0, 0, 1], [1, 1, 2], [2, 2, 1]].map(q => [Y + c * (.4 + q[0] * .6), q[1], q[2]]).map(q => G(`translate(372 ${q[0]})`, d(q[1], c / 145)) + T(420, q[0] + 9, q[2] + '  ', 24, '#FFE066')).join('');
    return recorta(svg(s + L(N, 0, 146, 20, 96, 54) + L(N, 1, 290, 20, 334, o.py || 56) + L(N, 2, 56, 168, X + 30, Y - 20) + L(N, 3, 386, 178, X + 2 * c - 2, Y + 8), H, o.a));
  }
  // cruce de dos padres: o.m y o.p = [dibujo, texto]; cuadro 2 × 2; o.l = rótulos
  function pareja(N, o) {
    const X = 128, Y = 160, c = 90, H = Y + 2 * c + 12;
    let s = euDefs() + R(0, 0, 440, H, 14, o.f1) + D(`M0 114H440V${H}H0Z`, o.f2) + [[136, o.m], [302, o.p]].map(q => G(`translate(${q[0]} 54)`, q[1][0]) + T(q[0], 108, q[1][1] + '  ', 16, '#FFE066')).join('') + T(219, 66, '×', 28, '#fff') + cuadro(X, Y, c, o.cols, o.fils, o.cel, o.z) + (o.x || '');
    return recorta(svg(s + o.l.map((q, i) => L(N, i, ...q)).join(''), H, o.a));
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

  // perro negro por perra blanca: según Mendel y en la realidad
  LAM.perrosmendel = function (N, _h, k) {
    const NE = ['#24242E', '#3C3C49', '#A9A2CC'], BL = ['#F6F3EC', '#DDD6C8', OS], MA = ['#8A5228', '#B98252', OS], CR = ['#E9C383', '#F7E3BC', OS];
    let s = R(0, 0, 330, 148, 0, k ? '#123018' : NOCHE) + perro(33, 78, .96, ...NE) + T(83, 88, '×', 22, '#fff') + perro(124, 78, .98, ...BL, 0, 1);
    s += meF(161, 78, 186, 78, '#fff', 3.4) + R(192, 6, 132, 136, 12, k ? '#1F4A28' : '#2C2560', papel(k ? '#1F4A28' : '#2C2560'));
    s += (k ? [[...BL, '#2B2B36'], MA, CR, [...BL, '#8A5228']] : [NE, BL, BL, NE]).map((q, i) => perro(224 + i % 2 * 64, 41 + (i > 1 ? 66 : 0), .69, ...q)).join('');
    return meCel(s, 330, 148, N[k]);
  };
  LAM.perrosmendel.rejilla = 2;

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

  LAM.uniforme = N => pareja(N, { f1: '#123018', f2: NOCHE, m: [arv(-10, -2, 29, 1, 1), 'AA'], p: [arv(10, -2, 29, 0, 1), 'aa'], cols: [['A', '#C28A00'], ['A', '#C28A00']], fils: [['a', '#3E8A1A'], ['a', '#3E8A1A']],
    cel: [0, 1, 2, 3].map(() => [arv(0, -2, 23, 1, 1), 'Aa', '#4A3A08']), l: [[219, 18, 152, 38], [54, 140, 156, 140], [378, 246, 310, 246]], x: T(378, 276, '100 % Aa', 14, '#FFE066'), a: 'Principio de la uniformidad: AA por aa da toda la F1 Aa, amarilla' });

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
    const H = 710, U = 120;
    // líneas puras → F₁ dihíbrida
    let s = euDefs() + R(0, 0, 440, H, 14, NOCHE) + D('M14 0H426A14 14 0 0 1 440 14V112H0V14A14 14 0 0 1 14 0Z', '#123018') + arv(66, 60, 24, 1, 1) + T(124, 67, '×', 28, '#fff') + arv(182, 60, 24, 0, 0) + meF(226, 58, 286, 58, '#fff', 3.6) + arv(334, 59, 25, 1, 1);
    s += [[66, 'AABB'], [182, 'aabb'], [334, 'AaBb']].map(q => T(q[0], 105, q[1] + ' ', 16, '#FFE066')).join('');
    s += `<g transform="translate(0 ${U})">` + T(62, 48, 'F₁ × F₁', 17, '#fff') + arv(150, 42, 27, 1, 1) + arv(300, 42, 27, 1, 1) + T(225, 50, '×', 30, '#fff') + T(150, 88, 'AaBb ', 16, '#FFE066') + T(300, 88, 'AaBb ', 16, '#FFE066');
    const g = ['AB', 'Ab', 'aB', 'ab'], cg = ['#E0A81A', '#E5832E', '#62B530', '#35A878'], X = 88, Y = 168, c = 72;
    const ga = (x, y, i) => R(x - 20, y - 14, 40, 28, 14, cg[i], ' stroke="#fff" stroke-width="2"') + T(x, y + 6, g[i] + '  ', 16, '#fff');
    s += g.map((t, i) => ga(X + c * (i + .5), Y - 22, i) + ga(X - 26, Y + c * (i + .5), i)).join('');
    s += [0, 1, 2, 3].map(f => [0, 1, 2, 3].map(q => { const a = g[f][0] + g[q][0], b = g[f][1] + g[q][1], A = /A/.test(a), B = /B/.test(b), or = z => z.split('').sort().join('').replace(/^([a-z])([A-Z])$/, '$2$1'), x = X + q * c, y = Y + f * c; return R(x, y, c, c, 0, A && B ? '#4A3A08' : A ? '#4A2402' : B ? '#1C4A10' : '#0E3A2A', ' stroke="#8B84B3" stroke-width="1.4"') + arv(x + c / 2, y + 27, 17, A, B) + T(x + c / 2, y + 65, or(a) + or(b), 16, '#fff'); }).join('')).join('');
    s += g.map((t, i) => meFl(`M${X + c * (i + .5)} ${Y - 22}V${Y + c * (i + .5)}`, C(0, 0, 8, '#fff', ' fill-opacity=".6"'), 3.2, i * .6)).join('');
    s += [[1, 1, '9'], [1, 0, '3'], [0, 1, '3'], [0, 0, '1']].map((q, i) => arv(62 + i * 98, 550, 17, q[0], q[1]) + T(88 + i * 98, 559, q[2] + '    ', 24, ['#C6E000', '#FFB347', '#B98CFF', VE][i], 'start') + (i < 3 ? T(122 + i * 98, 556, ':', 22, '#fff') : '')).join('');
    return recorta(svg(s + '</g>' + L(N, 0, 124, 16, 84, 44) + L(N, 1, 404, 26, 354, 44) + L(N, 2, 54, 118 + U, 106, 138 + U) + L(N, 3, 74, 508 + U, 68, 534 + U) + L(N, 4, 150, 478 + U, 158, 534 + U) + L(N, 5, 312, 508 + U, 264, 536 + U) + L(N, 6, 366, 478 + U, 358, 534 + U), H, 'Segunda ley de Mendel: AABB por aabb da AaBb; cuadro de 16 casillas, 9 a 3 a 3 a 1'));
  };

  // cruce de prueba: flor púrpura (AA o Aa) por flor blanca (aa)
  LAM.cruceprueba = function (N, _h, k) {
    const f = (a, z) => flor(0, 0, z, a ? '#A560FF' : '#fff', a ? '#4A1F86' : '#7A7A92'), P = ['A', '#7A35D0'], b = ['a', '#7A7A92'], c = 72;
    let s = R(0, 0, 330, 198, 0, k ? '#123018' : NOCHE) + G('translate(56 42)', f(1, 1.1)) + T(56, 92, k ? 'Aa' : 'AA', 16, '#FFE066') + T(56, 116, '×', 22, '#fff') + G('translate(56 148)', f(0, .98)) + T(56, 192, 'aa', 16, '#FFE066') + meF(94, 104, 124, 104, '#fff', 3.4);
    s += cuadro(176, 44, c, [P, k ? b : P], [b, b], [1, !k, 1, !k].map(q => [f(q, .72), q ? 'Aa' : 'aa', q ? '#3A2470' : '#3A3A56']));
    return meCel(s, 330, 198, N[k]);
  };
  LAM.cruceprueba.rejilla = 2;

  // conejo sentado: n negro (si no, marrón), z rizado (si no, liso)
  function conejo(x, y, k, n, z) {
    const c = n ? '#262631' : '#9A5E30', d = n ? '#45455A' : '#CF9A68', o = n ? '#A9A2CC' : OS, w = 1.8;
    // contorno: óvalo liso o con rizos
    const ov = (a, b, p, q, m) => { if (!z) return E(a, b, p, q, c, st(o, w)); let r = '', i; for (i = 0; i <= m; i++) { const t = i * 2 * Math.PI / m, u = t - Math.PI / m; r += (i ? 'Q' + (a + p * 1.24 * Math.cos(u)).toFixed(1) + ' ' + (b + q * 1.24 * Math.sin(u)).toFixed(1) + ' ' : 'M') + (a + p * Math.cos(t)).toFixed(1) + ' ' + (b + q * Math.sin(t)).toFixed(1); } return D(r + 'Z', c, o, w); };
    const oreja = g => G(`translate(0 -20) rotate(${g})`, D('M-6 0C-11 -14 -9 -34 0 -36C9 -34 11 -14 6 0Z', c, o, w) + D('M-3 -4C-6 -14 -5 -27 0 -29C5 -27 6 -14 3 -4Z', '#FFB3BC'));
    const rizo = (a, b) => D(`M${a - 4} ${b}c0 -5 7 -5 7 0c0 3.500 -4.500 3.500 -4.500 .5`, 0, o, 1.5);
    return G(`translate(${x} ${y}) scale(${k})`, E(0, 39, 30, 4, '#000', ' fill-opacity=".3"') + C(24, 26, 8, '#F7F3EA', st(OS, 1.5)) + oreja(-14) + oreja(14) + ov(0, 18, 22, 21, 13) + E(0, 20, 11, 13, d)
      + E(-13, 36, 11, 5.500, c, st(o, w)) + E(13, 36, 11, 5.500, c, st(o, w)) + ov(0, -11, 17.5, 15, 11) + (z ? rizo(-14, 14) + rizo(17, 14) + rizo(-16, 24) + rizo(18, 24) + rizo(0, -22) + rizo(-7, -20) + rizo(8, -20) : D('M-9 -21Q-3 -25 4 -23', 0, '#fff', 1.8, ' stroke-opacity=".45"'))
      + E(-5, -4, 6, 5, d) + E(5, -4, 6, 5, d) + D('M-3 -8H3L0 -4.500Z', '#FF7A94', '#7A1C34', .9) + D('M0 -4.500V-1M-4 .5Q-1 2 0 -1Q1 2 4 .5', 0, OS, 1.3) + D('M-8 -5L-20 -7M-8 -3L-20 -1M8 -5L20 -7M8 -3L20 -1', 0, n ? '#D9D5EC' : OS, .9) + [-7.5, 7.5].map(q => C(q, -13, 3.300, '#15131F', st('#fff', .9)) + C(q + 1, -14.200, 1.1, '#fff')).join(''));
  }
  // ejemplo resuelto: BbRr × bbrr
  LAM.figconejos = function () {
    const c = 96, X = 50, Y = 176, g = [['BR', '#4B4B66'], ['Br', '#2F6FA8'], ['bR', '#9A5E30'], ['br', '#B8860B']];
    let s = R(0, 0, 440, 324, 14, NOCHE) + D('M14 0H426A14 14 0 0 1 440 14V136H0V14A14 14 0 0 1 14 0Z', '#123018') + conejo(136, 62, .98, 1, 1) + T(220, 72, '×', 28, '#fff') + conejo(304, 62, .98, 0, 0) + T(136, 124, 'BbRr', 16, '#FFE066') + T(304, 124, 'bbrr', 16, '#FFE066');
    s += [[56, 'negro', 'rizado'], [382, 'marrón', 'liso']].map(q => T(q[0], 58, q[1], 18, '#fff') + T(q[0], 80, q[2], 18, '#fff')).join('');
    s += cuadro(X, Y, c, g, [['br', '#B8860B']], [[1, 1, 'BbRr'], [1, 0, 'Bbrr'], [0, 1, 'bbRr'], [0, 0, 'bbrr']].map(q => [conejo(0, 5, .72, q[0], q[1]), q[2], q[0] ? '#3A3A56' : '#4A2E14']), 17);
    s += [['negro', 'rizado'], ['negro', 'liso'], ['marrón', 'rizado'], ['marrón', 'liso']].map((t, i) => T(X + c * (i + .5), 292, t[0], 17, '#fff') + T(X + c * (i + .5), 312, t[1], 17, '#fff')).join('');
    return svg(s, 324, 'Cruce BbRr por bbrr en conejos: 1 de 4 crías es negra y lisa');
  };

  // dondiego de noche (Mirabilis jalapa): flor en trompeta. q: 0 roja, 1 rosada, 2 blanca
  function dondiego(x, y, k, q) {
    const [c, m, t, o] = [['#EE2C48', '#CE1230', '#7E0419', '#5E0312'], ['#FFB4CF', '#F58DB4', '#C9457A', '#8E1F52'], ['#FFFFFF', '#F0F0EA', '#B9BCA6', '#6F7268']][q], id = 'dg' + q;
    // pétalo unido a sus vecinos: a ángulo, l largo, w medio ancho; borde redondo con una muesca suave
    const pet = (a, l, w) => G(`rotate(${a})`, D(`M0 0C${-w * .3} ${-l * .3} ${-w * .95} ${-l * .55} ${-w * 1.05} ${-l * .8}C${-w * 1.05} ${-l * .98} ${-w * .5} ${-l * 1.05} 0 ${-l}C${w * .5} ${-l * 1.05} ${w * 1.05} ${-l * .98} ${w * 1.05} ${-l * .8}C${w * .95} ${-l * .55} ${w * .3} ${-l * .3} 0 0Z`, `url(#${id})`, o, 1.2)
      + D(`M0 ${-l * .25}L0 ${-l * .8}M${-w * .15} ${-l * .3}Q${-w * .45} ${-l * .55} ${-w * .55} ${-l * .74}M${w * .15} ${-l * .3}Q${w * .45} ${-l * .55} ${w * .55} ${-l * .74}`, 0, t, .8, ' stroke-opacity=".45"') + D(`M${-w * .8} ${-l * .85}Q${-w * .5} ${-l * .97} ${-w * .1} ${-l * .93}`, 0, '#fff', 1.6, ' stroke-opacity=".5"'));
    return G(`translate(${x} ${y}) scale(${k}) rotate(24)`, `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="40"><stop offset="0" stop-color="${t}"/><stop offset=".28" stop-color="${m}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>`
      // tallo, tubo largo y cáliz con sus puntas
      + D('M0 66C0 73 -2 78 -6 83', 0, '#2C5A12', 6.5) + D('M0 66C0 73 -2 78 -6 83', 0, '#7DB443', 3.8) + D('M-11 8C-7 20 -5.500 36 -5 54H5C5.500 36 7 20 11 8Z', m, o, 1.3) + D('M-5 14C-3 28 -2 40 -2 52M1 14V52M6 14C4 28 3 40 2.500 52', 0, t, 1.1, ' stroke-opacity=".6"') + D('M-6.500 20C-5 30 -4 38 -4 48', 0, '#fff', 1.4, ' stroke-opacity=".45"')
      + D('M-6.500 66C-10 59 -8 53 -10 44C-6 47 -5 50 -3.500 54C-3 49 -1 46 0 42C1 46 3 49 3.500 54C5 50 6 47 10 44C8 53 10 59 6.500 66Q0 72 -6.500 66Z', '#86BC4A', '#2C5A12', 1.4) + D('M-3.500 56Q-4 61 -2 66M3.500 56Q4 61 2 66', 0, '#4F8424', 1)
      // corola vista en ángulo: atrás los pétalos largos, adelante los cortos
      + G('translate(0 4)', pet(-34, 42, 14) + pet(34, 42, 14) + pet(0, 43, 14.5) + pet(-68, 42, 14) + pet(68, 42, 14) + pet(-103, 36, 11) + pet(103, 36, 11) + pet(-146, 18, 10.5) + pet(146, 18, 10.5) + pet(180, 14, 10)
      + E(0, -2, 5, 4, t) + [[-5, -13], [0, -16], [5, -12]].map(e => D(`M0 -2L${e[0]} ${e[1]}`, 0, q === 2 ? '#C9A227' : '#FFE9A8', .9) + C(e[0], e[1], 1.500, AM, st('#8A6400', .6))).join('')));
  }
  LAM.domincompleta = N => puras(N, { f1: '#123018', f2: NOCHE, d: (k, z) => dondiego(5 * z, -14 * z, z * .66, k), g: ['Cᴿ', 'Cᴮ'], t: ['CᴿCᴿ', 'CᴿCᴮ', 'CᴮCᴮ'], c: ['#C22437', '#7A7A92'], b: ['#4A1020', '#5A2446', '#3A3A56'], lado: 104, a: 'Dominancia incompleta: roja por blanca da rosada; F2 1 a 2 a 1' });

  // vacuno de lado: q 0 negro, 1 roano (pelos negros y blancos mezclados), 2 blanco; p: 1 = padre (toro con cuernos y argolla, vaca con ubre)
  function vacuno(x, y, k, q, p) {
    const c = q === 0 ? '#25252F' : '#F6F2E8', h = q === 0 ? '#3D3D4B' : '#DCD5C4', o = q === 0 ? '#A9A2CC' : OS, w = 1.8, id = 'vc' + q, toro = p && q === 0, vaca = p && q === 2;
    const cuerpo = 'M-36 -14C-34 -21 -24 -21 -14 -19C-4 -17 6 -19 14 -22C22 -26 30 -26 34 -20C37 -12 33 -2 28 5C24 11 14 12 6 13C-6 14 -18 14 -27 11C-36 8 -39 -4 -36 -14Z', cara = 'M28 -30C32 -35 42 -35 46 -30C49 -25 51 -17 54 -11C56 -5 51 -1 46 -2C40 -3 36 -8 33 -13C29 -18 26 -24 28 -30Z';
    // pelaje roano: mechones negros repartidos, sin tapar el blanco
    let pelo = ''; if (q === 1) { for (let i = 0; i < 260; i++) { const a = -40 + 98 * (i * .7548777 % 1), b = -36 + 54 * (i * .5698403 % 1), l = 1.8 + i % 3 * .7; pelo += `M${a.toFixed(1)} ${b.toFixed(1)}l${(-l).toFixed(1)} ${(l * .8).toFixed(1)}`; } pelo = D(pelo, 0, '#2B2B36', 1.5) + [[-24, -8, 8, 6], [2, 4, 9, 5], [18, -13, 7, 6], [-8, -14, 6, 3.500], [41, -27, 5, 4]].map(e => E(e[0], e[1], e[2], e[3], '#2B2B36', ' fill-opacity=".72"')).join(''); }
    const pata = (a, b, f) => D(`M${a - 4.500} ${b}C${a - 4} ${b + 9} ${a - 3.500} ${b + 14} ${a - 3.500} 29H${a + 3.500}C${a + 3.500} ${b + 14} ${a + 5} ${b + 9} ${a + 5.500} ${b}Z`, f, o, w) + (q === 1 ? D(`M${a - 1} ${b + 7}l-1.500 2M${a + 2} ${b + 11}l-1.500 2M${a - 1} ${b + 15}l-1.500 2M${a + 2} ${b + 4}l-1.500 2`, 0, '#2B2B36', 1.5) : '') + D(`M${a - 4} 29H${a + 4}L${a + 4.500} 34H${a - 4.500}Z`, '#5A4632', OS, 1.2);
    return G(`translate(${x} ${y}) scale(${k})`, `<defs><clipPath id="${id}a"><path d="${cuerpo}"/></clipPath><clipPath id="${id}b"><path d="${cara}"/></clipPath></defs>` + E(0, 35, 40, 3.600, '#000', ' fill-opacity=".3"')
      + D('M-35 -14C-44 -10 -42 4 -43 12', 0, o, 4.4) + D('M-35 -14C-44 -10 -42 4 -43 12', 0, c, 2) + D('M-43 10C-47 16 -46 21 -43 25C-40 21 -39 16 -43 10Z', q === 2 ? h : '#2B2B36', o, 1.2)
      + pata(-20, 8, h) + pata(19, 6, h) + (vaca ? D('M-18 11C-18 20 -5 20 -4 12Z', '#FFB3BC', '#8E3A50', 1.4) + D('M-14 17V21M-8 17V21', 0, '#E58A9A', 2.6) : '') + D(cuerpo, c, o, w) + `<g clip-path="url(#${id}a)">` + E(-6, 14, 30, 6, h, ' fill-opacity=".8"') + pelo + '</g>' + D(cuerpo, 'none', o, w)
      + pata(-29, 6, c) + pata(27, 1, c) + D('M-31 -14Q-24 -18 -14 -16', 0, '#fff', 1.8, ' stroke-opacity=".4"')
      + (toro ? D('M32 -31C26 -36 25 -42 29 -46C30 -40 34 -37 38 -34ZM42 -33C46 -36 50 -40 50 -46C55 -40 52 -33 46 -30Z', '#F3E6C4', '#6B5222', 1.4) : '')
      + D('M30 -28C23 -32 17 -29 16 -24C21 -21 27 -21 31 -23Z', q === 1 ? '#5B5B68' : c, o, w) + D('M27 -27C23 -29 20 -27 19 -25C23 -23 26 -24 29 -25Z', '#FFB3BC') + D(cara, c, o, w) + `<g clip-path="url(#${id}b)">` + pelo + '</g>' + D(cara, 'none', o, w)
      + D('M45 -11C49 -14 54 -12 55 -7C56 -2 51 0 46 -1C42 -2 42 -8 45 -11Z', '#F3A9B0', '#7A3040', 1.3) + E(51.5, -8, 1.300, 1.700, '#5A1C2C') + D('M46 -3.500Q50 -2 53 -4', 0, '#7A3040', 1.1) + (toro ? D('M51 -5C49 0 54 2 55 -3', 0, AM, 1.8) : '')
      + C(40, -23, 2.900, '#15131F', st('#fff', 1)) + C(41, -24, .9, '#fff'));
  }
  LAM.codominancia = N => puras(N, { f1: AGUA, f2: '#123018', d: (k, z) => vacuno((z > 1 ? -8 : -4) * z, (z > 1 ? 7 : 2) * z, z * (z > 1 ? .72 : .86), k, z > 1), g: ['Cᴺ', 'Cᴮ'], t: ['CᴺCᴺ', 'CᴺCᴮ', 'CᴮCᴮ'], c: ['#33333F', '#7A7A92'], b: ['#4A5A6E', '#3E6A4A', '#2E5A7A'], lado: 104, py: 70, a: 'Codominancia: toro negro por vaca blanca da crías roanas' });

  LAM.cruceabo = N => pareja(N, { f1: NOCHE, f2: AGUA, m: [G('translate(-6 4)', per(0, 0, .95, 1)) + glob(-54, 6, 15, 'A'), 'Iᴬi'], p: [G('translate(6 4)', per(0, 0, .95)) + glob(54, 6, 15, 'B'), 'Iᴮi'], cols: [['Iᴬ', '#C22E72'], ['i', '#6A6488']], fils: [['Iᴮ', '#0E78B0'], ['i', '#6A6488']],
    cel: [[glob(0, -2, 19, 'AB') + fija(T(0, 4, 'AB  ', 14, '#fff')), 'IᴬIᴮ', '#4A2A6E'], [glob(0, -2, 19, 'B') + fija(T(0, 4, 'B  ', 15, '#fff')), 'Iᴮi', '#1A4A7A'], [glob(0, -2, 19, 'A') + fija(T(0, 4, 'A  ', 15, '#fff')), 'Iᴬi', '#6A2450'], [glob(0, -2, 19, 'O') + fija(T(0, 4, 'O  ', 15, '#fff')), 'ii', '#3A3A56']],
    l: [[42, 20, 118, 32], [398, 20, 320, 32], [374, 300, 304, 304], [378, 206, 304, 206]], a: 'Cruce de grupo A por grupo B: hijos AB, B, A y O' });

  LAM.crucerh = N => pareja(N, { f1: '#4A1626', f2: NOCHE, m: [G('translate(-6 4)', per(0, 0, .95, 1)) + glob(-54, 6, 15, 'D'), 'Rr'], p: [G('translate(6 4)', per(0, 0, .95)) + glob(54, 6, 15, 'D'), 'Rr'], cols: [['R', '#B07A00'], ['r', '#6A6488']], fils: [['R', '#B07A00'], ['r', '#6A6488']],
    cel: [['D', 'RR'], ['D', 'Rr'], ['D', 'Rr'], ['O', 'rr']].map(q => [glob(0, -2, 19, q[0]) + fija(T(0, 4, q[0] === 'D' ? 'Rh+  ' : 'Rh−  ', 12.5, '#fff')), q[1], q[0] === 'D' ? '#5A4410' : '#3A3A56']),
    l: [[219, 20, 154, 34], [380, 186, 306, 190], [380, 288, 308, 290]], x: T(380, 214, '3 de 4', 15, '#FFE066') + T(380, 316, '1 de 4', 15, '#C9D3EE'), a: 'Cruce de dos padres Rh positivo heterocigotos: 3 a 1' });

  LAM.donacion = function (N) {
    const H = 330; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE); const p = [[220, 62, 'O'], [104, 164, 'A'], [336, 164, 'B'], [220, 266, 'AB']];
    const bolsa = (x, y) => G(`translate(${x} ${y})`, D('M0 -26V-32M-6 -32H6', 0, '#C9D3EE', 3) + R(-15, -26, 30, 38, 7, '#F6E9EC', st(OS, 2)) + D('M-12 -8H12V4Q12 9 7 9H-7Q-12 9 -12 4Z', '#C22437') + D('M0 12V22', 0, '#C22437', 3) + R(-9, -21, 18, 9, 2, '#fff', st(OS, 1)));
    s += [[192, 86, 134, 138], [248, 86, 306, 138], [220, 98, 220, 226], [134, 190, 186, 242], [306, 190, 254, 242]].map((q, i) => meF(...q, '#FFE066', 4) + meFl(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}`, D('M0 -8C6 0 7 4 0 7C-7 4 -6 0 0 -8Z', '#E2384A', '#7A0C1C', 1.4), 2.2, i * .3)).join('');
    s += [['M238 32C262 8 282 36 256 50', 254, 51, 150], ['M78 142C44 140 44 188 78 186', 80, 186, -5], ['M362 142C396 140 396 188 362 186', 360, 186, 185], ['M202 296C178 322 156 292 184 278', 186, 277, -30]].map(q => meQ(q[0], q[1], q[2], q[3], '#7BE03A', 3)).join('');
    s += p.map(q => glob(q[0], q[1], 28, q[2]) + fija(T(q[0], q[1] + 8, q[2] + '  ', 22, '#fff'))).join('') + bolsa(36, 60) + bolsa(404, 60);
    return recorta(svg(s + L(N, 0, 92, 18, 196, 50) + L(N, 1, 350, 304, 248, 276) + L(N, 2, 66, 236, 84, 188) , H, 'Quién dona a quién: O dona a todos y AB recibe de todos'));
  };

  // cuadro de 16 casillas de dos genes; f(a, b) = [dibujo, fondo], a y b = número de dominantes
  function dieciseis(X, Y, c, la, lb, col, f, z) {
    const g = [[1, 1], [1, 0], [0, 1], [0, 0]], n = q => (q[0] ? la[0] : la[1]) + (q[1] ? lb[0] : lb[1]), par = (l, k) => k === 2 ? l[0] + l[0] : k ? l[0] + l[1] : l[1] + l[1];
    return g.map((q, i) => go(X + c * (i + .5), Y - 19, n(q), col[i]) + go(X - 26, Y + c * (i + .5), n(q), col[i])).join('') + g.map((q, i) => g.map((r, j) => { const a = q[0] + r[0], b = q[1] + r[1], v = f(a, b), x = X + j * c, y = Y + i * c; return R(x, y, c, c, 0, v[1], ' stroke="#8B84B3" stroke-width="1.4"' + papel(v[1])) + G(`translate(${x + c / 2} ${y + c * .42})`, v[0]) + T(x + c / 2, y + c - 6, par(la, a) + par(lb, b), z || 12.5, '#fff'); }).join('')).join('');
  }
  const RAT = [['#33333F', '#6E6A8A'], ['#9A5E30', '#D9A877'], ['#FBF7F2', '#FFE3E0', '#E03048']];
  LAM.epistasis = function (N) {
    const H = 468, X = 112, Y = 140, c = 58; let s = euDefs() + R(0, 0, 440, H, 14, AGUA) + raton(130, 60, 1.05, ...RAT[0]) + T(224, 70, '×', 28, '#fff') + raton(318, 60, 1.05, ...RAT[0]) + T(130, 96, 'BbCc', 16, '#FFE066') + T(318, 96, 'BbCc', 16, '#FFE066');
    s += dieciseis(X, Y, c, 'Bb', 'Cc', ['#33333F', '#7A7A92', '#9A5E30', '#A08A78'], (a, b) => [raton(2, 0, .54, ...RAT[!b ? 2 : a ? 0 : 1]), !b ? '#5A2A3A' : a ? '#2E4A6E' : '#4A2E14']);
    s += [[62, 0, 9], [206, 1, 3], [350, 2, 4]].map((q, i) => raton(q[0], 440, .72, ...RAT[q[1]]) + T(q[0] + 50, 450, q[2] + '  ', 26, '#FFE066') + (i < 2 ? T(q[0] + 84, 448, ':', 22, '#fff') : '')).join('');
    return recorta(svg(s + L(N, 0, 224, 20, 172, 46) + L(N, 1, 66, 400, 66, 426) + L(N, 2, 210, 400, 210, 426) + L(N, 3, 354, 400, 354, 426), H, 'Epistasis recesiva en ratones: 9 negros, 3 marrones y 4 albinos'));
  };

  LAM.poligenia = function (N) {
    const pi = ['#F9DEC4', '#E7B88C', '#BE8353', '#83502E', '#4A2A18'], so = ['#E0B48E', '#C48A5A', '#94592F', '#5C3218', '#2C160A'];
    const cara = (k, z) => G(`scale(${z})`, C(-14, 1, 3.4, pi[k], st(OS, 1.4)) + C(14, 1, 3.4, pi[k], st(OS, 1.4)) + E(0, 0, 14, 16, pi[k], st(OS, 1.8)) + D('M-15 -3C-18 -26 18 -26 15 -3C12 -8 11 -11 9 -13C3 -9 -5 -10 -10 -13C-11 -9 -13 -7 -15 -3Z', '#22140C', OS, 1) + [-5.5, 5.500].map(q => E(q, 1, 3, 2.4, '#fff') + C(q, 1, 1.5, OS)).join('') + D('M0 2L-1.500 6H1', 0, so[k], 1.4) + D('M-4 9.500Q0 13 4 9.500', 0, '#8E2F2F', 1.6));
    const H = 478, X = 112, Y = 146, c = 58; let s = euDefs() + R(0, 0, 440, H, 14, NOCHE) + G('translate(130 60)', cara(2, 1.5)) + T(224, 70, '×', 28, '#fff') + G('translate(318 60)', cara(2, 1.5)) + T(130, 104, 'AaBb', 16, '#FFE066') + T(318, 104, 'AaBb', 16, '#FFE066');
    s += dieciseis(X, Y, c, 'Aa', 'Bb', ['#6A3D20', '#9A6A42', '#9A6A42', '#C9A27E'], (a, b) => [cara(a + b, .95), ['#3A3A56', '#2E4A6E', '#1E5A5A', '#3A4A2A', '#4A2A44'][a + b]]);
    // de 0 a 4 dominantes
    s += [1, 4, 6, 4, 1].map((n, k) => { const x = 92 + k * 64, h = n * 8; return R(x - 20, 452 - h, 40, h, 5, pi[k], st('#fff', 1.6)) + T(x, 469, k + '  ', 13, '#fff') + T(x, 452 - h - 5, n + '  ', 15, '#FFE066'); }).join('');
    return recorta(svg(s + L(N, 0, 224, 20, 156, 50) + L(N, 1, 46, 124, 116, 152) + L(N, 2, 386, 404, 302, 436), H, 'Poligenia: dos genes que suman dan cinco tonos en proporción 1, 4, 6, 4, 1'));
  };

  LAM.pleiotropia = N => pareja(N, { f1: '#4A1626', f2: NOCHE, m: [G('translate(-6 4)', per(0, 0, .95, 1)) + glob(-56, -4, 13, 'O') + hoz(-54, 24, .62), 'AS'], p: [G('translate(6 4)', per(0, 0, .95)) + glob(56, -4, 13, 'O') + hoz(56, 24, .62), 'AS'], cols: [['A', '#C22437'], ['S', '#7A3FC0']], fils: [['A', '#C22437'], ['S', '#7A3FC0']],
    cel: [[glob(-14, -8, 13, 'O') + glob(14, 6, 13, 'O'), 'AA', '#1E5A3A'], [glob(-14, -6, 13, 'O') + hoz(16, 6, .7), 'AS', '#5A4410'], [glob(-14, -6, 13, 'O') + hoz(16, 6, .7), 'AS', '#5A4410'], [hoz(-13, -12, .78) + hoz(14, 0, .78) + hoz(-10, 14, .78), 'SS', '#6A1626']],
    l: [[219, 20, 154, 34], [372, 178, 312, 196], [372, 294, 310, 290]], x: T(374, 206, 'sanos, resisten', 12, '#FFE066') + T(374, 221, 'la malaria', 12, '#FFE066') + T(374, 322, '1 de 4', 14, '#FF9CA6'), a: 'Anemia falciforme: un gen con muchos efectos; cruce AS por AS' });

  const rata = (c, k) => raton(2, 0, k, ...(c ? ['#F2C318', '#FFE98A'] : ['#8C8CA0', '#C9C9D8']));
  LAM.letales = N => pareja(N, { f1: '#123018', f2: NOCHE, m: [G('translate(-14 8)', rata(1, 1.05)), 'Aʸa'], p: [G('translate(14 8)', rata(1, 1.05)), 'Aʸa'], cols: [['Aʸ', '#B07A00'], ['a', '#6A6488']], fils: [['Aʸ', '#B07A00'], ['a', '#6A6488']],
    cel: [[G('translate(0 0)', rata(1, .72), ' opacity=".35"') + D('M-22 -20L22 18M22 -20L-22 18', 0, '#FF5A4A', 6), 'AʸAʸ', '#5A1420'], [rata(1, .72), 'Aʸa', '#4A3A08'], [rata(1, .72), 'Aʸa', '#4A3A08'], [rata(0, .72), 'aa', '#2E3A56']],
    l: [[219, 18, 172, 40], [54, 142, 134, 166], [378, 236, 312, 236]], x: rata(1, .5).replace('translate(2 0)', 'translate(366 274)') + rata(0, .5).replace('translate(2 0)', 'translate(366 312)') + T(420, 281, '2  ', 22, '#FFE066') + T(420, 319, '1  ', 22, '#FFE066'), a: 'Alelo letal: amarillo por amarillo da 2 a 1 entre los vivos' });

  LAM.ligados = function (N) {
    const H = 344; let s = euDefs() + R(0, 0, 440, H, 14, AGUA) + D(`M0 150H440V${H}H0Z`, NOCHE);
    const cro = (x, y, a, b, c, ca, cb) => R(x - 8, y - 38, 16, 76, 8, c, st(OS, 2)) + R(x - 4, y - 33, 3.5, 64, 2, '#fff', ' fill-opacity=".4"') + [[a, -18, ca], [b, 20, cb]].map(q => R(x - 13, y + q[1] - 10, 26, 20, 6, q[2], st(OS, 1.8)) + T(x, y + q[1] + 5.500, q[0], 15, OS)).join('');
    const g = '#E8CC94', n = '#A9A4C4', l = '#BDE6FF', v = '#FFB3D2';
    s += mosca(70, 68, 1.35, 1, 1) + cro(130, 74, 'G', 'L', '#1C8FD6', g, l) + cro(164, 74, 'g', 'l', '#D9468A', n, v) + T(216, 82, '×', 28, '#fff') + mosca(374, 68, 1.35, 0, 0) + cro(274, 74, 'g', 'l', '#D9468A', n, v) + cro(308, 74, 'g', 'l', '#D9468A', n, v);
    s += [[62, 1, 1, '41,5 %', '#2E5A3A', 'GgLl'], [167, 0, 0, '41,5 %', '#2E5A3A', 'ggll'], [272, 1, 0, '8,5 %', '#5A4410', 'Ggll'], [377, 0, 1, '8,5 %', '#5A4410', 'ggLl']].map(q => R(q[0] - 48, 196, 96, 136, 12, q[4], st('#8B84B3', 1.6) + papel(q[4])) + mosca(q[0], 236, 1.1, q[1], q[2]) + T(q[0], 304, q[5], 14, '#fff') + T(q[0], 324, q[3], 17, '#FFE066')).join('');
    return recorta(svg(s + L(N, 0, 216, 18, 146, 44) + L(N, 1, 116, 174, 114, 206) + L(N, 2, 322, 174, 324, 206), H, 'Genes ligados en Drosophila: 83 por ciento parentales y 17 por ciento recombinantes'));
  };

  LAM.detsexo = function (N, _h, k) {
    let s = R(0, 0, 160, 120, 0, k % 2 ? '#123018' : NOCHE);
    const cx = (x, y, z, c, h) => G(`translate(${x} ${y}) scale(${z})`, D(h ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, OS, 10) + D(h ? 'M0 0C-3 -8 -3 -14 -6 -18M0 0C3 -8 3 -14 6 -18M0 0V14' : 'M-8 -18C-4 -6 4 6 8 18M8 -18C4 -6 -4 6 -8 18', 0, c, 6.5) + C(0, 0, 3, AM));
    const bicho = (x, c, l) => G(`translate(${x} 42)`, D(`M-${l} 2C-${l} -6 12 -10 20 -4C26 0 22 8 14 8H-${l - 6}C-${l + 2} 8 -${l} 4 -${l} 2Z`, c, OS, 2) + D('M-6 6L-16 -16L-26 20M4 8L0 22M12 8L14 22', 0, c, 3.4) + D('M18 -6L32 -20M20 -4L36 -12', 0, c, 2) + C(16, -1, 2, OS));
    const abj = (x, z, zg) => G(`translate(${x} 40) scale(${z})`, E(-6, -16, 15, 8, '#D9F1FF', ` fill-opacity=".8" stroke="${OS}" stroke-width="1.4" transform="rotate(20 -6 -16)"`) + E(-8, 0, zg ? 21 : 19, zg ? 13 : 10, '#FFC21A', ` stroke="${OS}" stroke-width="2"`) + D('M-18 -7V7M-9 -10V10M0 -9V9', 0, OS, 4) + C(15, -1, zg ? 9 : 7, '#4A2A10', ` stroke="${OS}"`) + (zg ? E(17, -3, 5, 6, '#C0392B') : C(17, -2, 2, '#fff')));
    const d = [['XX', 'XY'], ['ZW', 'ZZ'], ['XX', 'XO'], ['2n', 'n']][k];
    if (k === 0) s += per(40, 46, .7, 1) + per(118, 46, .7, 0) + cx(30, 90, .62, RO) + cx(50, 90, .62, RO) + cx(108, 90, .62, RO) + cx(130, 90, .62, AZ, 1);
    if (k === 1) s += gallina(42, 40, .74, 2) + gallina(118, 39, .8, 1) + cx(30, 90, .62, '#FFB347') + cx(52, 90, .5, '#A560FF', 1) + cx(108, 90, .62, '#FFB347') + cx(130, 90, .62, '#FFB347');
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

  LAM.daltonismo = N => pareja(N, { f1: NOCHE, f2: AGUA, m: [G('translate(0 4)', per(0, 0, .95, 1)), 'XᵈXᵈ'], p: [G('translate(0 4)', per(0, 0, .95)), 'XᴰY'], cols: [['Xᵈ', '#D8472E'], ['Xᵈ', '#D8472E']], fils: [['Xᴰ', '#C22E72'], ['Y', '#0E78B0']],
    cel: [[0, 1], [0, 1], [1, 0], [1, 0]].map(q => [per(0, 5, .68, q[1]), q[1] ? 'XᴰXᵈ' : 'XᵈY', q[0] ? '#5A1420' : '#5A4410']),
    l: [[46, 24, 122, 36], [398, 24, 318, 36], [376, 194, 308, 194], [376, 288, 308, 288]], a: 'Madre daltónica por padre sano: hijas portadoras e hijos daltónicos' });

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
