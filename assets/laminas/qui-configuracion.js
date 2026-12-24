/* Láminas de Química · Configuración electrónica y números cuánticos (ver MCLamKit en assets/teoria-laminas.js) */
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
  const cj = (x, y, a, w, c) => { w = w || 22; const f = (d, k) => D(d > 0 ? `M${k} ${y + w - 4}V${y + 5}M${k - 3} ${y + 8.4}L${k} ${y + 4}L${k + 3} ${y + 8.4}` : `M${k} ${y + 4}V${y + w - 5}M${k - 3} ${y + w - 8.4}L${k} ${y + w - 4}L${k + 3} ${y + w - 8.4}`, 0, d > 0 ? '#FFC93C' : '#5CC8FF', 2.2); return a.split('').map((e, i) => R(x + i * (w + 2), y, w, w, 4, '#1A2250', st(c || '#7F8FCB', 1.6)) + (e === '2' ? f(1, x + i * (w + 2) + w * .32) + f(-1, x + i * (w + 2) + w * .7) : e === '1' ? f(1, x + i * (w + 2) + w / 2) : '')).join(''); };
  const lob = (g, c, l, a) => G(`rotate(${g})`, D(`M0 0C-${a} -${l * .5} -${a * .9} -${l} 0 -${l}C${a * .9} -${l} ${a} -${l * .5} 0 0Z`, c, 'rgba(255,255,255,.55)', 1));

  LAM.nivelsub = N => {
    const H = 340, X = 40, Y = 170, c = ['#FFD21A', '#8BE04E', '#5CC8FF', '#FF8FBE'], n = [2, 8, 18, 32];
    let s = at(X, Y, 20, 'O', '+', 22);
    [90, 160, 235, 315].forEach((r, i) => { const a0 = [58, 35, 23, 17][i]; s += D(`M${(X + r * Math.cos(a0 * Math.PI / 180)).toFixed(1)} ${(Y - r * Math.sin(a0 * Math.PI / 180)).toFixed(1)}A${r} ${r} 0 0 1 ${(X + r * Math.cos(a0 * Math.PI / 180)).toFixed(1)} ${(Y + r * Math.sin(a0 * Math.PI / 180)).toFixed(1)}`, 0, c[i], 4); const m = [2, 4, 6, 8][i]; for (let j = 0; j < m; j++) { const a = (-a0 + (j + .5) * 2 * a0 / m) * Math.PI / 180; s += mueve(ele(0, 0, 6), `${(X + r * Math.cos(a)).toFixed(1)} ${(Y + r * Math.sin(a)).toFixed(1)};${(X + r * Math.cos(a) + 3).toFixed(1)} ${(Y + r * Math.sin(a) + 7).toFixed(1)};${(X + r * Math.cos(a)).toFixed(1)} ${(Y + r * Math.sin(a)).toFixed(1)}`, 1.8 + j * .1); } });
    return lam(s + L(N, 0, 72, 54, 88, 95) + L(N, 1, 150, 20, 171, 78) + L(N, 2, 262, 54, 256, 78) + L(N, 3, 366, 20, 341, 78) + meF(70, 322, 400, 322, '#FF9F5A', 4) + T(236, 312, 'más energía, menos estable', 13, '#FF9F5A'), H, 'Niveles de energía');
  };

  LAM.orbitales = (N, _, k) => cel(D('M80 6V104M24 55H136', 0, '#5E6E9E', 1.4, ' stroke-dasharray="4 4"') + G('translate(80 55)', [
    () => sm(C(0, 0, 34, 'url(#qX)', ' fill-opacity=".92"'), '1;.75;1', 3),
    () => gira(lob(0, 'url(#qP)', 44, 26) + lob(180, 'url(#qP)', 44, 26), 14),
    () => gira([45, 135, 225, 315].map(g => lob(g, 'url(#qCl)', 46, 19)).join(''), 18),
    () => gira([0, 45, 90, 135, 180, 225, 270, 315].map((g, i) => lob(g, i % 2 ? 'url(#qY)' : 'url(#qNa)', i % 2 ? 36 : 46, 11)).join(''), 22)][k]() + C(0, 0, 3, '#fff')), N[k]);
  LAM.orbitales.rejilla = 4;

  LAM.moeller = N => {
    const H = 392, X = l => 96 + l * 78, Y = n => 50 + (n - 1) * 50, c = ['#FFC93C', '#5CC8FF', '#8BE04E', '#FF8FBE'], e = [2, 6, 10, 14]; let s = '';
    for (let k = 1; k <= 7 + 1; k++) { const a = []; for (let l = 3; l >= 0; l--) { const n = k - l; if (n >= 1 && n <= 7 && l < n) a.push([X(l), Y(n)]); } if (!a.length) continue; const p = a[0], q = a[a.length - 1]; s += D(`M${p[0] + 26} ${p[1] - 17}L${q[0] - 30} ${q[1] + 19}`, 0, '#5E6E9E', 2.6) + punta(q[0] - 30, q[1] + 19, 147, '#8FA3D9'); }
    const sec = '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' ').map(t => [X('spdf'.indexOf(t[1])), Y(+t[0])]);
    for (let n = 1; n <= 7; n++) { s += T(30, Y(n) + 5, 'n = ' + n, 13, GR); for (let l = 0; l < Math.min(n, 4); l++) { if (n + l > 8) continue; s += R(X(l) - 23, Y(n) - 14, 46, 28, 9, '#1A2250', st(c[l], 2.2)) + `<text x="${X(l)}" y="${Y(n) + 5}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="15" fill="${c[l]}">${n}${'spdf'[l]}<tspan dy="-6" font-size="10">${e[l]}</tspan></text>`; } }
    s += meFl('M' + sec.map(p => p.join(' ')).join('L'), C(0, 0, 9, '#fff', ' fill-opacity=".4"') + C(0, 0, 5, '#fff'), 16);
    return lam(s + L(N, 0, 196, 24, 122, 46) + L(N, 1, 334, 112, 184, 130) + L(N, 2, 366, 314, 214, 252), H, 'Regla de Möller');
  };

  LAM.reglasconf = (N, _, k) => cel([
    () => [['1s', '2'], ['2s', '2'], ['2p', '211']].map((r, i) => T(26, 96 - i * 32, r[0], 13, '#FFC93C') + cj(44, 80 - i * 32, r[1])).join('') + meF(142, 98, 142, 16, '#FF9F5A', 3.4),
    () => cj(26, 38, '2', 34) + T(43, 92, 'sí', 15, '#8BE04E') + R(94, 38, 34, 34, 4, '#1A2250', st('#FF5F6E', 2)) + D('M105 66V44M101 49L105 43L109 49M118 66V44M114 49L118 43L122 49', 0, '#FFC93C', 2.4) + T(111, 92, 'no', 15, '#FF5F6E'),
    () => cj(42, 16, '111', 24) + T(136, 34, 'sí', 14, '#8BE04E') + cj(42, 62, '210', 24, '#FF5F6E') + T(136, 80, 'no', 14, '#FF5F6E')][k](), N[k]);
  LAM.reglasconf.rejilla = 3;

  LAM.anomalas = (N, _, k) => cel(T(48, 16, k ? '3d⁹' : '3d⁴', 12, '#FF5F6E') + T(140, 16, '4s²', 12, '#FF5F6E') + cj(4, 22, k ? '22221' : '11110', 20, '#FF5F6E') + cj(130, 22, '2', 20, '#FF5F6E') + D('M140 44C138 60 122 60 110 58', 0, '#FFD21A', 2.6) + meFl('M140 44C138 60 122 60 104 62', ele(0, 0, 4.6), 2) + T(48, 66, k ? '3d¹⁰' : '3d⁵', 12, '#8BE04E') + T(140, 66, '4s¹', 12, '#8BE04E') + cj(4, 72, k ? '22222' : '11111', 20, '#8BE04E') + cj(130, 72, '1', 20, '#8BE04E'), N[k]);
  LAM.anomalas.rejilla = 2;

  LAM.numcuant = (N, _, k) => cel([
    () => [16, 28, 40].map((r, i) => C(80, 55, r, 'none', st(['#FFD21A', '#8BE04E', '#5CC8FF'][i], 2.4))).join('') + at(80, 55, 7, 'O') + meF(80, 55, 119, 55, '#fff', 2.4) + G('translate(80 55)', gira(ele(40, 0, 5), 5)),
    () => C(32, 56, 17, 'url(#qX)') + G('translate(80 56)', lob(0, 'url(#qP)', 26, 16) + lob(180, 'url(#qP)', 26, 16)) + G('translate(128 56)', [45, 135, 225, 315].map(g => lob(g, 'url(#qCl)', 26, 11)).join('')) + ['s', 'p', 'd'].map((t, i) => T(32 + i * 48, 102, t, 15, '#fff')).join(''),
    () => [[0, 'x'], [90, 'y'], [45, 'z']].map((g, i) => G(`translate(${32 + i * 48} 48)`, D('M-20 0H20M0 -26V26M-14 14L14 -14', 0, '#5E6E9E', 1.2) + G(`rotate(${[90, 0, 45][i]})`, lob(0, 'url(#qP)', 24, 13) + lob(180, 'url(#qP)', 24, 13))) + T(32 + i * 48, 98, ['−1', '0', '+1'][i], 15, '#FFC93C')).join(''),
    () => [48, 112].map((x, i) => D(`M${x - 22} 76A22 7 0 1 ${i ? 0 : 1} ${x + 14} 81`, 0, '#8FA3D9', 2.4) + mueve(C(x, 54, 17, 'url(#qX)'), '0 0;0 -3;0 0', 1.4) + D(i ? `M${x} 24V84M${x - 6} 76L${x} 86L${x + 6} 76` : `M${x} 86V24M${x - 6} 34L${x} 22L${x + 6} 34`, 0, i ? '#5CC8FF' : '#FFC93C', 4) + T(x, 104, i ? '−½' : '+½', 14, '#fff')).join('')][k](), N[k]);
  LAM.numcuant.rejilla = 4;

  LAM.magnetismo = (N, _, k) => cel(D('M22 8H52V22H36V56H52V70H22Z', '#E2384A', '#5E0A16', 2.4) + R(42, 8, 12, 14, 0, '#E9EEF8') + R(42, 56, 12, 14, 0, '#E9EEF8') + (k ? mueve(at(104, 39, 17, 'M', 'Zn', 12), '-6 0;12 0;-6 0', 3) + meF(84, 11, 130, 11, '#FF8FBE', 3) : mueve(at(104, 39, 17, 'Cu', 'Fe', 12), '12 0;-22 0;12 0', 2.6) + meF(126, 11, 80, 11, '#8BE04E', 3)) + cj(20, 80, k ? '22222' : '21111', 21), N[k]);
  LAM.magnetismo.rejilla = 2;
})();
