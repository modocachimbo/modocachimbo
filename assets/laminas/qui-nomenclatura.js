/* Láminas de Química · Nomenclatura inorgánica (ver MCLamKit en assets/teoria-laminas.js) */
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
  const fx = (x, y, t, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 15}" fill="${c || '#fff'}">${t.replace(/_(\d+)/g, `<tspan dy="${(z || 15) * .28}" font-size="${(z || 15) * .68}">$1</tspan><tspan dy="-${(z || 15) * .28}">&#8203;</tspan>`)}</text>`;
  LAM.mapafunc = N => {
    const H = 410, cj = (x, y, a, b, c, w) => { w = w || 128; return R(x - w / 2, y - 26, w, 52, 12, '#1A2250', st(c, 3)) + T(x, y - 4, a, 13.5, c) + fx(x, y + 16, b, 14); };
    const s = cj(100, 36, 'METAL', 'Ca', '#C9A6FF') + cj(340, 36, 'NO METAL', 'S', '#8BE04E') + cj(100, 142, 'ÓXIDO BÁSICO', 'CaO', '#FFC93C') + cj(340, 142, 'ANHÍDRIDO', 'SO_3', '#FF9F5A') + cj(100, 248, 'HIDRÓXIDO', 'Ca(OH)_2', '#5CC8FF') + cj(340, 248, 'ÁCIDO OXÁCIDO', 'H_2SO_4', '#FF8FBE') + cj(220, 366, 'SAL OXISAL + AGUA', 'CaSO_4 + H_2O', '#fff', 176)
      + [[100, 64, 100, 112], [340, 64, 340, 112], [100, 170, 100, 218], [340, 170, 340, 218], [112, 276, 176, 336], [328, 276, 264, 336]].map((p, i) => meF(...p, '#8FA3D9', 4) + meFl(`M${p[0]} ${p[1]}L${p[2]} ${p[3]}`, i < 2 ? at(0, 0, 7, 'O') : i < 4 ? agua(0, 0, .7) : meBri('#fff'), 2)).join('') + ['+ O₂', '+ H₂O'].map((t, i) => pil(220, 90 + i * 106, t, i ? '#5CC8FF' : '#FF9A90', 14) + D(`M${i ? 186 : 190} ${90 + i * 106}H112M${i ? 254 : 250} ${90 + i * 106}H328`, 0, '#5E6E9E', 2, ' stroke-dasharray="4 5"')).join('') + pil(220, 302, 'neutralización', '#8BE04E', 13);
    return lam(s, H, 'Cómo se forma cada función química');
  };

  LAM.cruceval = N => {
    const H = 240, s = T(120, 92, 'Al', 54, '#C9A6FF') + T(320, 92, 'O', 54, '#FF9A90') + T(172, 58, '3+', 24, '#FFC93C') + T(360, 58, '2−', 24, '#5CC8FF') + D('M174 66C190 110 270 80 346 112M352 66C330 110 240 84 160 112', 0, '#5E6E9E', 2.6, ' stroke-dasharray="5 6"') + meFl('M174 60C190 110 270 80 350 116', T(0, 6, '3', 24, '#FFC93C'), 3) + meFl('M356 60C330 110 240 84 160 116', T(0, 6, '2', 24, '#5CC8FF'), 3) + meF(220, 128, 220, 156, '#8FA3D9', 4) + fx(220, 204, 'Al<tspan fill="#5CC8FF">_2</tspan>O<tspan fill="#FFC93C">_3</tspan>', 46);
    return lam(s + L(N, 0, 92, 144, 158, 120) + L(N, 1, 372, 190, 294, 200), H, 'Cruce de los números de oxidación');
  };

  LAM.especiales = (N, _, k) => cel([
    () => enl(62, 50, 98, 50, 1, '#FFD21A') + enl(62, 50, 36, 72, 1) + enl(98, 50, 124, 28, 1) + at(62, 50, 17, 'O', 'O') + at(98, 50, 17, 'O', 'O') + at(34, 74, 10, 'H', 'H') + at(126, 26, 10, 'H', 'H') + fx(80, 102, 'H_2O_2', 15, '#FFC93C'),
    () => [0, 1, 2].map(j => [0, 1, 2, 3].map(i => at(36 + i * 30, 22 + j * 27, (i + j) % 2 ? 8 : 12, (i + j) % 2 ? 'H' : 'Na')).join('')).join('') + T(80, 104, 'NaH', 15, '#FFC93C'),
    () => vaso(80, 88, 78, 68, 0, .72) + [[60, 50], [96, 58], [76, 74]].map((p, i) => vib(at(p[0], p[1], 8, 'Cl', 'Cl', 7), 2, i) + vib(at(p[0] + 14, p[1] + 6, 5, 'H'), 2.6, i + 1)).join('') + T(80, 105, 'HCl(ac)', 14, '#FFC93C')][k](), N[k]);
  LAM.especiales.rejilla = 3;

  LAM.polihidrata = (N, _, k) => cel(G('translate(38 48)', enl(0, 0, -20, -20, 1) + enl(0, 0, 20, -20, 1) + at(0, 0, 14, 'P', 'P') + at(-20, -20, 9, 'O') + at(20, -20, 9, 'O')) + T(72, 53, '+', 20) + Array.from({ length: k + 1 }, (_, i) => mueve(agua(0, 0, .92), `${98 + (i % 2) * 34} ${(k > 1 ? 32 : 46) + (i > 1 ? 36 : 0)};${90 + (i % 2) * 34} ${(k > 1 ? 32 : 46) + (i > 1 ? 36 : 0)};${98 + (i % 2) * 34} ${(k > 1 ? 32 : 46) + (i > 1 ? 36 : 0)}`, 2 + i * .3)).join('') + fx(80, 102, ['HPO_3', 'H_4P_2O_7', 'H_3PO_4'][k], 16, '#FFC93C'), N[k]);
  LAM.polihidrata.rejilla = 3;

  LAM.sales4 = (N, _, k) => { const f = ['NaCl', 'K_2SO_4', 'NaHCO_3', 'CuSO_4·5H_2O'][k], c = ['#fff', '#FFE58A', '#DCE6FF', '#2F8FFF'][k], o = ['#7F8FCB', '#8A6A00', '#6A7AA8', '#0B3A8E'][k]; return cel(D('M50 84L42 48L66 18L98 14L120 44L112 84Z', c, o, 2.4) + D('M66 18L78 50L42 48M78 50L120 44M78 50L84 84', 0, o, 1.8) + sm(D('M100 24l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3Z', '#fff'), '1;.1;1', 1.7) + (k === 3 ? agua(26, 30, .8) + agua(136, 26, .8) + agua(138, 72, .8) : '') + fx(80, 104, f, 15, '#FFC93C'), N[k]); };
  LAM.sales4.rejilla = 4;

  LAM.productosq = (N, _, k) => {
    const c = ['#E9EEF8', '#DCE6FF', '#FFF3A6', '#CFE8FF', '#F2E6D0', '#FFC6DE', '#FFE0B8', '#C9F0E0'][k], f = ['CaO', 'Ca(OH)_2', 'NaClO', 'NaHCO_3', 'CaCO_3', 'NaOH', 'Mg(OH)_2', 'H_2SO_4'][k];
    const bolsa = D('M44 24C60 16 100 16 116 24L122 86C100 92 60 92 38 86Z', c, '#3A4A6E', 2.4) + D('M46 30C66 24 94 24 114 30', 0, '#3A4A6E', 1.8, ' stroke-dasharray="4 4"'), bot = D('M66 12H94V24L108 36V84Q108 90 102 90H58Q52 90 52 84V36L66 24Z', c, '#3A4A6E', 2.4) + R(64, 8, 32, 9, 3, '#E2384A', st('#5E0A16', 1.6)), roca = D('M34 84L48 44L78 24L112 36L128 84Z', c, '#7A6A4A', 2.4) + D('M48 44L70 58L78 24M70 58L62 84M70 58L104 60L112 36M104 60L108 84', 0, '#B9A888', 2);
    return cel([bolsa, bolsa, bot, bolsa, roca, bolsa, bot, bot][k] + (k === 4 ? '' : R(56, 44, 48, 26, 5, '#fff', st('#3A4A6E', 1.4))) + (k === 4 ? fx(80, 104, f, 15, '#FFC93C') : fx(80, 61, f, f.length > 7 ? 10 : 12, '#1B2A4A')), N[k]);
  };
  LAM.productosq.rejilla = 4;
})();
