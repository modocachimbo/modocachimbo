/* Láminas de Química · Soluciones (ver MCLamKit en assets/teoria-laminas.js) */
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
  LAM.disolucion = N => {
    const H = 310, ion = (x, y, e) => at(x, y, e === 'Na' ? 13 : 18, e, e === 'Na' ? 'Na¹⁺' : 'Cl¹⁻', e === 'Na' ? 8.5 : 10), hid = (x, y, e, n, r) => Array.from({ length: n }, (_, i) => { const a = i * 360 / n; return G(`translate(${x} ${y}) rotate(${a}) translate(0 -${r})`, agua(0, 0, .8, e === 'Na' ? 180 : 0).replace('rotate(180)', 'rotate(0)')); }).join('') + ion(x, y, e);
    let s = R(8, 60, 424, 242, 14, '#1C4E8E', ' fill-opacity=".55"') + D('M8 62Q60 54 112 62T216 62T320 62T432 62', 0, '#5CC8FF', 3);
    s += [0, 1, 2, 3].map(j => [0, 1, 2, 3].map(i => i + j > 5 ? '' : ion(36 + i * 31, 270 - j * 31, (i + j) % 2 ? 'Na' : 'Cl')).join('')).join('');
    s += mueve(hid(0, 0, 'Na', 6, 28), '244 130;252 122;244 130', 3) + mueve(hid(0, 0, 'Cl', 6, 34), '356 210;346 216;356 210', 3.6) + mueve(ion(0, 0, 'Cl'), '140 180;190 160;190 160', 3.4) + nub(9, 17).map((p, i) => vib(agua(170 + p[0] * 110, 200 + p[1] * 90, .8, p[1] * 180), 3, i)).join('');
    return lam(s + L(N, 0, 82, 30, 60, 176) + L(N, 1, 258, 30, 246, 104) + L(N, 2, 366, 96, 356, 182), H, 'Cómo se disuelve la sal');
  };

  LAM.saturacion = (N, _, k) => { const c = ['#A9D8F5', '#5CB0E8', '#2F7FD0', '#1E5CB0'][k]; return cel(vaso(80, 92, 80, 74, c, .78) + nub([5, 14, 24, 34][k], 12).map((p, i) => vib(C(48 + p[0] * 64, 42 + p[1] * 40, 2.6, '#fff'), 1.4, i)).join('') + (k === 2 ? D('M46 88Q80 70 114 88Z', '#fff', '#8FA3D9', 1.4) : '') + (k === 3 ? mueve(D('M0 -7L6 0L0 7L-6 0Z', '#fff', '#8FA3D9', 1.2), '80 14;80 34;80 34', 2.4) : '') + T(80, 106, ['20 g', '100 g', '204 g + sobra', '240 g'][k], 12, '#FFC93C'), N[k]); };
  LAM.saturacion.rejilla = 4;

  LAM.solubil = N => {
    const H = 330, X = t => +(66 + t * 3.4).toFixed(1), Y = s => +(272 - s * 1.24).toFixed(1), d = [['#FF9F5A', [13, 21, 32, 46, 64, 85, 110, 138, 169]], ['#5CC8FF', [28, 31, 34, 37, 40, 43, 46, 48, 51, 54, 56]], ['#8BE04E', [35.7, 35.8, 36, 36.3, 36.6, 37, 37.3, 37.8, 38.4, 39, 39.8]], ['#C9A6FF', [88, 70, 53, 41, 32, 24, 15, 10, 7, 4, 0]]], p = v => 'M' + v.map((s, i) => X(i * 10) + ' ' + Y(s)).join('L');
    return lam(ejes(66, 272, 346, 226, 'Temperatura (°C)', 'g de soluto en 100 g de agua', 13, 40) + [0, 20, 40, 60, 80, 100].map(t => T(X(t), 288, t, 11, GR)).join('').replace(/y="288"/g, 'y="286"') + [50, 100, 150].map(s => T(58, Y(s) + 4, s, 11, GR, 'end')).join('') + d.map(x => D(p(x[1]), 0, x[0], 4)).join('') + meFl(p(d[0][1]), meBri('#FF9F5A'), 4) + meFl(p(d[3][1]), meBri('#C9A6FF'), 4) + L(N, 0, 232, 60, X(70), Y(138)) + L(N, 1, 384, 182, X(90), Y(54)) + L(N, 2, 372, 250, X(80), Y(38.4)) + L(N, 3, 134, 130, X(10), Y(70)), H, 'Curvas de solubilidad').replace('>Temperatura (°C)<', ' dy="8">Temperatura (°C)<');
  };

  LAM.dilucionm = N => {
    const H = 250, pt = (x, n, w, h, s) => nub(n, s).map((p, i) => vib(C(x - w / 2 + 8 + p[0] * (w - 16), 190 - 8 - p[1] * (h - 14), 4.6, '#FFD21A', st('#8A6A00', 1)), 2, i)).join('');
    return lam(vaso(94, 190, 96, 130, '#E2559A', .4) + pt(94, 12, 96, 52, 3) + vaso(346, 190, 96, 130, '#EFA6CB', .86) + pt(346, 12, 96, 112, 3) + G('translate(222 62) rotate(24)', R(-24, -26, 48, 52, 5, 'url(#qAg)', st('#9FC0EA', 2.6))) + [0, .5, 1].map(b => meFl('M252 72Q300 70 330 92', D('M0 -6C4 0 5 3 0 6C-5 3 -4 0 0 -6Z', '#5CC8FF'), 1.5, b)).join('') + meF(160, 150, 282, 150, '#FFC93C', 5) + T(94, 218, '12 M · 100 mL', 13, '#FFC93C') + T(346, 218, '4 M · 300 mL', 13, '#FFC93C') + T(220, 242, 'los mismos moles de soluto, más agua', 13, GR) + L(N, 0, 94, 30, 94, 136) + L(N, 1, 212, 126, 222, 84) + L(N, 2, 350, 30, 350, 76), H, 'Dilución');
  };

  LAM.titulacion = N => {
    const H = 350, s = D('M330 330H60M90 330V16M90 60H196', 0, '#7F8FAC', 7) + R(196, 14, 28, 180, 4, '#1A2250', st('#9FC0EA', 2.8)) + R(198.5, 60, 23, 132, 2, 'url(#qAg)') + sm(R(198.5, 46, 23, 16, 1, '#5CC8FF'), '1;0;0', 5) + [80, 100, 120, 140, 160, 180].map(y => D(`M214 ${y}H223`, 0, '#0E3A66', 2)).join('') + D('M204 194H216L213 226H207Z', '#9FC0EA', '#47546A', 1.6) + R(194, 200, 32, 8, 3, '#E2384A', st('#5E0A16', 1.6)) + [0, .5, 1].map(b => meFl('M210 228V268', D('M0 -6C4 0 5 3 0 6C-5 3 -4 0 0 -6Z', '#5CC8FF'), 1.4, b)).join('') + D('M200 232V252L156 310C152 322 158 328 168 328H252C262 328 268 322 264 310L220 252V232', 'rgba(200,225,255,.1)', '#9FC0EA', 3) + D('M182 280L158 312C154 322 160 326 168 326H252C260 326 266 322 262 312L238 280Z', '#DDE8F8') + sm(D('M182 280L158 312C154 322 160 326 168 326H252C260 326 266 322 262 312L238 280Z', '#FF5FA2'), '.25;.25;.9;.9', 5);
    return lam(s + L(N, 0, 336, 90, 222, 100) + L(N, 1, 344, 292, 246, 300) + L(N, 2, 334, 232, 226, 290), H, 'Titulación ácido-base');
  };

  LAM.escalaph = N => {
    const H = 204, c = ['#E2203A', '#EE4B2B', '#F5792A', '#F9A02A', '#FBC02D', '#E8D53A', '#B5D33D', '#5FC22A', '#2FB07A', '#1FA3A8', '#2A86D0', '#3F63D0', '#5548C0', '#6A35B0', '#7A2A9E'], X = i => 13 + i * 27.6, e = [[1.5, 'jugo gástrico', 186], [2.4, 'limón', 154], [5, 'café', 154], [7.4, 'sangre', 154], [8.4, 'bicarbonato', 186], [11, 'amoniaco', 154], [12.7, 'lejía', 186]];
    return lam(c.map((x, i) => R(X(i), 84, 27, 44, 4, x, st(OS, 1)) + T(X(i) + 13.5, 112, i, 14, '#fff')).join('') + e.map((p, i) => { const x = X(p[0]) + 13.5, y = p[2]; return D(`M${x} 130V${y - 12}`, 0, '#8FA3D9', 1.6) + T(Math.max(44, Math.min(396, x)), y, p[1], 12, '#FFC93C'); }).join('') + L(N, 0, 92, 36, 92, 84) + L(N, 1, 220, 60, 220, 84) + L(N, 2, 344, 36, 344, 84), H, 'Escala de pH');
  };
})();
