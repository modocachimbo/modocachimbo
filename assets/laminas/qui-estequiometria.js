/* Láminas de Química · Unidades de masa y estequiometría (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, svg, recorta, meCel, meF, meFl, meBri, punta } = window.MCLamKit;
  const OS = '#0A0D20', NOCHE = '#141B3E', AM = '#FFD21A', VE = '#8BE04E', CE = '#5CC8FF', RS = '#FF8FBE', NJ = '#FF9F5A', VI = '#C9A6FF', GR = '#AEB9D6';
  // Átomos: color fijo por elemento (C gris, H blanco, O rojo, N azul, Cl verde, S amarillo, Na morado, M metal)
  const EL = { H: ['#fff', '#DCE5F2', '#8794AE'], O: ['#FF9A90', '#E8392E', '#7A0E0A'], C: ['#9AA3B8', '#525B73', '#1B2030'], N: ['#A9C1FF', '#3F6BE8', '#142A6E'], Cl: ['#CFF7A6', '#5FC22A', '#1F5A0C'], S: ['#FFF3A6', '#F2C21A', '#7A5A08'], Na: ['#E2C4FF', '#9B5BE8', '#43197E'], M: ['#F2F6FB', '#9FB0C6', '#47546A'], P: ['#FFD5A8', '#F08A2A', '#7A3A08'], X: ['#A6F1FF', '#22B8D6', '#0B4E63'], Y: ['#FFC6DE', '#F0559A', '#7A1646'], Cu: ['#FFCBA0', '#D9733A', '#6E2E0E'], Au: ['#FFF0A0', '#F0B81A', '#8A5A00'] };
  const qD = '<defs>' + Object.keys(EL).map(k => `<radialGradient id="q${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${EL[k][0]}"/><stop offset=".5" stop-color="${EL[k][1]}"/><stop offset="1" stop-color="${EL[k][2]}"/></radialGradient>`).join('') + '<linearGradient id="qAg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD6FF"/><stop offset="1" stop-color="#1C6FC4"/></linearGradient><linearGradient id="qFu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF4B1F"/><stop offset=".6" stop-color="#FFA51F"/><stop offset="1" stop-color="#FFE66B"/></linearGradient></defs>';
  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 2}"`;
  const at = (x, y, r, e, t, z) => C(x, y, r, `url(#q${e})`, st(EL[e][2], 1)) + (t ? T(x, y + (z || r * .9) * .36, t, z || r * .9, /^(H|S|Cl|M|Au|P|X)$/.test(e) ? '#10142A' : '#fff') : '');
  const enl = (x, y, x2, y2, n, c) => { const l = Math.hypot(x2 - x, y2 - y), a = (y2 - y) / l, b = (x2 - x) / l; return (n === 2 ? [-3.6, 3.6] : n === 3 ? [-6, 0, 6] : [0]).map(d => D(`M${(x - a * d).toFixed(1)} ${(y + b * d).toFixed(1)}L${(x2 - a * d).toFixed(1)} ${(y2 + b * d).toFixed(1)}`, 0, c || '#A9B6DA', n === 3 ? 3 : 3.6)).join(''); };
  const ele = (x, y, r) => C(x, y, r || 5, '#5CC8FF', st('#0B3A5E', 1.4)) + D(`M${x - (r || 5) * .5} ${y}h${r || 5}`, 0, '#062338', 1.6);
  const P = (x, y, k, h, g) => G(`translate(${x} ${y}) scale(${k})${g ? ` rotate(${g})` : ''}`, h);
  const gira = (h, t, i) => `<g>${h}<animateTransform attributeName="transform" type="rotate" from="${i ? 360 : 0}" to="${i ? 0 : 360}" dur="${t || 6}s" repeatCount="indefinite"/></g>`;
  const mueve = (h, v, t, b) => `<g${/^0 0/.test(v) ? '' : ` transform="translate(${v.split(';')[0]})"`}>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const vib = (h, a, i) => mueve(h, `0 0;${a} ${-a};${-a} ${a * .6};${a * .6} ${a};0 0`, .5 + (i % 5) * .13);
  const sm = (h, v, t, a, b) => `<g>${h}<animate attributeName="${a || 'opacity'}" values="${v}" dur="${t || 2}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + s, w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + s, H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const pil = (x, y, t, c, z) => { z = z || 12; const w = t.length * z * .6 + 16; return R(x - w / 2, y - z * .85, w, z * 1.7, z * .85, c || AM, st(OS, 1.5)) + T(x, y + z * .36, t, z, '#120E22'); };
  // Ejes de una gráfica: origen (x, y), ancho w y alto h, con sus nombres
  const ejes = (x, y, w, h, nx, ny, z, m) => Array.from({ length: 4 }, (_, i) => D(`M${x} ${y - h * (i + 1) / 5}H${x + w}`, 0, 'rgba(255,255,255,.1)', 1.2) + D(`M${x + w * (i + 1) / 5} ${y}V${y - h}`, 0, 'rgba(255,255,255,.1)', 1.2)).join('') + D(`M${x} ${y - h - 8}V${y}H${x + w + 8}M${x - 5} ${y - h - 1}L${x} ${y - h - 9}L${x + 5} ${y - h - 1}M${x + w + 1} ${y - 5}L${x + w + 9} ${y}L${x + w + 1} ${y + 5}`, 0, '#8FA3D9', 2.6) + T(x + w / 2, y + (z || 13) + 8, nx, z || 13, GR) + `<text transform="translate(${x - (m || 12)} ${y - h / 2}) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 13}" fill="${GR}">${ny}</text>`;
  const llama = (x, y, k) => P(x, y, k, sm(D('M0 0C-16 -2 -16 -20 -8 -30C-7 -22 -2 -22 -2 -28C-3 -38 4 -44 8 -50C8 -36 18 -28 16 -14C15 -4 8 0 0 0Z', 'url(#qFu)', '#A82A08', 1.6) + D('M1 -2C-6 -4 -6 -12 0 -20C2 -14 9 -12 7 -6C6 -3 4 -2 1 -2Z', '#FFF4B0'), '1;.82;1;.9;1', .7));
  const matraz = (x, y, k, c, h) => P(x, y, k, D('M-9 -46V-20L-30 18C-34 26 -30 32 -22 32H22C30 32 34 26 30 18L9 -20V-46', 'rgba(200,225,255,.14)', '#9FC0EA', 2.6) + D('M-20 3L-28 18C-31 25 -28 29 -22 29H22C28 29 31 25 28 18L20 3Z', c || 'url(#qAg)') + (h || '') + D('M-13 -46H13', 0, '#9FC0EA', 4));
  const vaso = (x, y, w, h, c, n) => R(x - w / 2 + 2, y - h * (n || .65), w - 4, h * (n || .65) - 2, 4, c || 'url(#qAg)') + D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 6}Q${x - w / 2} ${y} ${x - w / 2 + 6} ${y}H${x + w / 2 - 6}Q${x + w / 2} ${y} ${x + w / 2} ${y - 6}V${y - h}`, 0, '#9FC0EA', 2.6);
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const agua = (x, y, k, g) => P(x, y, k || 1, at(-8, 7, 5.4, 'H') + at(8, 7, 5.4, 'H') + at(0, 0, 9, 'O'), g);
  LAM.puentemol = N => {
    const H = 350, cj = (x, y, a, b, c) => R(x - 72, y - 32, 144, 64, 14, '#1A2250', st(c, 3)) + T(x, y - 5, a, 15, c) + T(x, y + 17, b, 13);
    const f = (a, b, c, d, t, x, y, c2) => meF(a, b, c, d, '#8FA3D9', 4) + meF(c + (d - b) * .09, d - (c - a) * .09, a + (d - b) * .09, b - (c - a) * .09, '#8FA3D9', 4) + meFl(`M${a} ${b}L${c} ${d}`, meBri(c2), 2) + pil(x, y, t, c2, 13);
    return lam(f(220, 132, 220, 78, 'M', 250, 104, '#FFC93C') + f(166, 196, 118, 244, '6,02 × 10²³', 82, 206, '#8BE04E') + f(274, 196, 322, 244, '22,4 L (C. N.)', 364, 206, '#5CC8FF') + cj(220, 46, 'MASA', 'gramos', '#FFC93C') + R(172, 124, 96, 96, 48, '#1A2250', st('#FF8FBE', 4)) + T(220, 170, 'MOLES', 16, '#FF8FBE') + T(220, 190, 'n', 16) + cj(88, 284, 'PARTÍCULAS', 'átomos, moléculas', '#8BE04E') + cj(352, 284, 'VOLUMEN', 'solo gases', '#5CC8FF') + T(220, 338, 'hacia el mol divides; desde el mol multiplicas', 13, GR), H, 'Conversiones con el mol');
  };

  LAM.molejemplos = (N, _, k) => cel([
    () => nub(22, 6).map(p => C(48 + p[0] * 64, 78 - Math.min(1, 1.4 - Math.abs(p[0] - .5) * 2) * p[1] * 40, 7, 'url(#qCu)', st('#6E2E0E', 1))).join('') + T(80, 102, '63,5 g', 15, '#FFC93C'),
    () => vaso(80, 82, 44, 62, 0, .3) + agua(80, 30, .9) + T(80, 102, '18 g', 15, '#FFC93C'),
    () => D('M44 80C50 60 66 44 80 40C94 44 110 60 116 80Z', '#fff', '#8FA3D9', 2) + nub(16, 3).map(p => R(58 + p[0] * 42, 64 + p[1] * 12, 4, 4, 1, '#C9D3E6')).join('') + T(80, 102, '58,5 g', 15, '#FFC93C'),
    () => D('M80 80C44 66 48 12 80 10C112 12 116 66 80 80Z', 'rgba(92,200,255,.3)', '#5CC8FF', 2.6) + nub(6, 9).map((p, i) => vib(at(64 + p[0] * 32, 26 + p[1] * 36, 4, 'O'), 2, i)).join('') + T(80, 102, '32 g · 22,4 L', 13, '#FFC93C')][k](), N[k]);
  LAM.molejemplos.rejilla = 4;

  LAM.composicion = N => {
    const H = 230, ar = (x, y, r, a, b, c) => { const p = t => `${(x + r * Math.sin(t * 6.2832)).toFixed(1)} ${(y - r * Math.cos(t * 6.2832)).toFixed(1)}`; return D(`M${x} ${y}L${p(a)}A${r} ${r} 0 ${b - a > .5 ? 1 : 0} 1 ${p(b)}Z`, c, OS, 2.4); };
    return lam(P(96, 112, 3.4, agua(0, 0)) + meF(176, 112, 214, 112, '#8FA3D9', 4) + ar(306, 118, 76, .111, 1, '#E8392E') + ar(306, 118, 76, 0, .111, '#DCE5F2') + T(292, 142, '88,9 %', 20) + L(N, 0, 390, 26, 326, 56) + L(N, 1, 236, 206, 270, 168), H, 'Composición centesimal del agua');
  };

  LAM.balanzamasa = N => {
    const H = 290, b = mueve; let s = D('M220 252V74M160 262H280', 0, '#9FB0C6', 10) + D('M90 80H350', 0, '#9FB0C6', 8) + C(220, 78, 10, '#FFC93C', st('#8A6A00', 2)) + D('M90 82L50 176H130ZM350 82L310 176H390Z', 0, '#8FA3D9', 2.4) + D('M40 176H140C134 200 46 200 40 176ZM300 176H400C394 200 306 200 300 176Z', '#5A6A8A', '#2A3450', 2.4);
    s += [[60, 160], [84, 160], [60, 138], [84, 138]].map(p => at(p[0] - 5, p[1], 7, 'H') + at(p[0] + 5, p[1], 7, 'H')).join('') + [[114, 160], [114, 134]].map(p => at(p[0], p[1] - 6, 9, 'O') + at(p[0], p[1] + 6, 9, 'O')).join('') + [[324, 158], [352, 158], [378, 158], [338, 132]].map((p, i) => vib(agua(p[0], p[1], 1), 1, i)).join('');
    return lam(s + T(90, 222, '4 g + 32 g', 15, '#FFC93C') + T(350, 222, '36 g', 15, '#FFC93C') + T(220, 284, '2H₂ + O₂ → 2H₂O', 15) + L(N, 0, 92, 36, 90, 126) + L(N, 1, 350, 36, 350, 122), H, 'Conservación de la masa');
  };

  LAM.sanguche = N => {
    const H = 290, pan = (x, y) => D(`M${x - 24} ${y}C${x - 26} ${y - 16} ${x + 26} ${y - 16} ${x + 24} ${y}V${y + 5}H${x - 24}Z`, '#E8B56A', '#7A4A12', 2), qs = (x, y) => D(`M${x - 24} ${y}H${x + 24}L${x + 14} ${y + 8}L${x + 4} ${y + 2}L${x - 8} ${y + 8}Z`, '#FFD21A', '#8A6A00', 1.8);
    let s = [0, 1, 2, 3, 4, 5].map(i => pan(50 + (i % 2) * 58, 84 + Math.floor(i / 2) * 26)).join('') + [0, 1, 2, 3, 4].map(i => qs(196 + (i % 2) * 58, 80 + Math.floor(i / 2) * 26)).join('') + T(150, 116, '+', 26) + meF(268, 116, 300, 116, '#FFC93C', 5);
    s += [0, 1, 2].map(i => mueve(pan(362, 78 + i * 44) + qs(362, 84 + i * 44) + G(`translate(0 ${2 * (92 + i * 44)}) scale(1 -1)`, pan(362, 88 + i * 44)), `0 0;0 -3;0 0`, 1.6 + i * .3)).join('') + T(80, 176, '6 panes', 14, '#FFC93C') + T(224, 176, '5 quesos', 14, '#FFC93C') + T(362, 214, '3 sánguches', 14, '#8BE04E') + mueve(qs(244, 246) + qs(300, 246), '0 0;0 -4;0 0', 2) + T(272, 276, 'sobran 2', 14, '#FF9F5A');
    return lam(s + T(220, 26, '2 panes + 1 queso → 1 sánguche', 15) + L(N, 0, 80, 210, 80, 186) + L(N, 1, 104, 254, 218, 250), H, 'Reactivo limitante');
  };
})();
