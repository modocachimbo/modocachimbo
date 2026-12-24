/* Láminas de Química · Reacciones químicas (ver MCLamKit en assets/teoria-laminas.js) */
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
  const curva = (f, a, b, n) => 'M' + Array.from({ length: (n || 30) + 1 }, (_, i) => { const p = f(a + (b - a) * i / (n || 30)); return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
  LAM.evidencias = (N, _, k) => cel([
    () => matraz(80, 66, 1, '#5CC8FF') + [0, .5, 1, 1.5].map((b, i) => meFl(`M${68 + i * 8} 88C${62 + i * 8} 60 ${90 - i * 4} 40 80 6`, C(0, 0, 4, 'none', st('#EAF6FF', 2)), 2, b)).join('') + [[70, 84], [88, 78], [78, 70]].map(p => C(p[0], p[1], 3.4, 'none', st('#EAF6FF', 1.6))).join(''),
    () => vaso(80, 100, 78, 84, '#3F8FE0', .8) + D('M44 92Q80 74 116 92V96H44Z', '#FFD21A', '#8A6A00', 1.4) + nub(14, 8).map((p, i) => mueve(C(0, 0, 3, '#FFD21A'), `${(48 + p[0] * 64).toFixed(0)} ${(40 + p[1] * 14).toFixed(0)};${(48 + p[0] * 64).toFixed(0)} 88`, 2 + p[1] * 2)).join(''),
    () => vaso(44, 96, 52, 66, '#3F8FE0', .75) + vaso(118, 96, 52, 66, '#E2559A', .75) + meF(76, 60, 88, 60, '#FFC93C', 3.4),
    () => vaso(70, 88, 66, 60, '#FF9F5A', .75) + R(112, 14, 9, 66, 4.5, '#E9EEF8', st('#5A6A8A', 1.4)) + C(116.5, 84, 8, '#E2384A', st('#5E0A16', 1.4)) + R(114, 40, 5, 40, 2, '#E2384A') + sm(R(114, 26, 5, 16, 2, '#E2384A'), '0;1;0', 2.4) + [52, 70, 88].map((x, i) => sm(D(`M${x} 24q-6 -5 0 -10t0 -10`, 0, '#FF9F5A', 3), '0;1;0', 1.8, 0, i * .3)).join('')][k](), N[k]);
  LAM.evidencias.rejilla = 4;

  LAM.tiposreac = (N, _, k) => { const A = (x, y) => at(x, y, 12, 'X', 'A', 13), B = (x, y) => at(x, y, 12, 'Y', 'B', 13), K = (x, y) => at(x, y, 12, 'Cl', 'C', 13), Z = (x, y) => at(x, y, 12, 'P', 'D', 13), fl = meF(72, 54, 90, 54, '#FFC93C', 3.4), m = (h, dx, dy) => mueve(h, `0 0;${dx} ${dy || 0};0 0`, 2.4); return cel([
    () => m(A(20, 54), 5) + T(39, 59, '+', 15) + m(B(57, 54), -5) + fl + A(114, 54) + B(134, 54),
    () => A(26, 54) + B(46, 54) + fl + m(A(108, 54), -4) + T(125, 59, '+', 15) + m(B(143, 54), 4),
    () => K(24, 30) + T(41, 58, '+', 15) + A(24, 78) + B(44, 78) + fl + K(110, 30) + B(130, 30) + T(124, 58, '+', 15) + m(A(120, 80), 6),
    () => A(22, 30) + B(42, 30) + T(32, 58, '+', 15) + K(22, 78) + Z(42, 78) + fl + A(110, 30) + m(Z(130, 30), 0, -4) + T(120, 58, '+', 15) + K(110, 78) + m(B(130, 78), 0, 4)][k]() + T(80, 104, ['A + B → AB', 'AB → A + B', 'C + AB → CB + A', 'AB + CD → AD + CB'][k], 12, '#FFC93C'), N[k]); };
  LAM.tiposreac.rejilla = 4;

  LAM.perfilreac = (N, _, k) => {
    const r = k ? 76 : 44, p = k ? 44 : 80, f = t => { const u = 1 / (1 + Math.exp(-(t - .55) * 14)); return [34 + t * 108, r + (p - r) * u - 34 * Math.exp(-Math.pow((t - .48) / .14, 2)) + (k ? 6 * Math.exp(-Math.pow((t - .48) / .14, 2)) : 0)]; }, d = curva(f, 0, 1), c = k ? '#5CC8FF' : '#FF9F5A';
    const cima = Math.min(...Array.from({ length: 41 }, (_, i) => f(i / 40)[1]));
    return cel(ejes(30, 91, 118, 78, 'avance', 'energía', 9, 8) + D(d, 0, c, 4) + D(`M34 ${r}H120M82 ${p}H146`, 0, '#8FA3D9', 1, ' stroke-dasharray="3 3"') + D(`M52 ${r}V${(cima + 1).toFixed(1)}M49 ${(cima + 5).toFixed(1)}L52 ${cima.toFixed(1)}L55 ${(cima + 5).toFixed(1)}M52 ${cima.toFixed(1)}H86`, 0, '#FFC93C', 1.6) + T(44, ((r + cima) / 2 + 3).toFixed(1), 'Ea', 9, '#FFC93C') + D(`M118 ${r}V${p}M115 ${p + (k ? 5 : -5)}L118 ${p}L121 ${p + (k ? 5 : -5)}`, 0, '#FF8FBE', 2) + T(133, (r + p) / 2 + 3, 'ΔH', 10, '#FF8FBE') + meFl(d, meBri('#fff'), 3.4), N[k]);
  };
  LAM.perfilreac.rejilla = 2;

  LAM.catalizador = N => {
    const H = 270, g = a => t => { const u = 1 / (1 + Math.exp(-(t - .55) * 13)); return [70 + t * 330, 130 + 70 * u - a * Math.exp(-Math.pow((t - .48) / .15, 2))]; }, d1 = curva(g(112), 0, 1, 50), d2 = curva(g(62), 0, 1, 50);
    return lam(ejes(58, 226, 356, 200, 'Avance de la reacción', 'Energía', 13, 20) + D(d1, 0, '#FF9F5A', 4.5) + D(d2, 0, '#8BE04E', 4.5) + meFl(d1, meBri('#FF9F5A'), 5) + meFl(d2, meBri('#8BE04E'), 2.6) + L(N, 0, 344, 48, 250, 58) + L(N, 1, 348, 104, 252, 100), H, 'Efecto del catalizador');
  };

  LAM.redoxflujo = N => {
    const H = 330; let s = vaso(220, 290, 300, 210, '#2F7FD0', .84) + R(98, 60, 46, 196, 4, 'url(#qM)', st('#47546A', 2.4)) + D('M98 170C90 180 92 200 96 214C88 224 92 244 100 256H142C150 244 146 226 144 214C150 200 148 180 144 170Z', '#B5522A', '#5E2A10', 2) + nub(16, 3).map(p => C(98 + p[0] * 46, 176 + p[1] * 74, 3.4, '#E08A5A')).join('') + T(121, 100, 'Zn', 20, '#10142A');
    s += [0, 1, 2].map(i => meFl(`M124 ${140 + i * 20}H${206 + i * 14}`, ele(0, 0, 6), 2.4, i * .7)).join('') + [[260, 170], [320, 220], [290, 262]].map((p, i) => vib(at(p[0], p[1], 16, 'Cu', 'Cu²⁺', 10), 2, i)).join('') + [[204, 262], [340, 160]].map((p, i) => vib(at(p[0], p[1], 14, 'M', 'Zn²⁺', 9), 2, i + 2)).join('') + mueve(at(0, 0, 14, 'M'), '136 150;190 224;190 224', 4) + mueve(at(0, 0, 14, 'Cu'), '250 200;160 200;160 200', 4);
    return lam(s + L(N, 0, 82, 30, 110, 66) + L(N, 1, 330, 60, 262, 156) + L(N, 2, 230, 118, 176, 140) + L(N, 3, 86, 306, 110, 236), H, 'Zinc en sulfato de cobre');
  };

  LAM.escalared = N => {
    const H = 200, X = n => 220 + n * 27; let s = D('M24 104H416', 0, '#8FA3D9', 4) + Array.from({ length: 15 }, (_, i) => i - 7).map(n => D(`M${X(n)} 96V112`, 0, '#8FA3D9', 2.6) + T(X(n), 130, n > 0 ? '+' + n : n < 0 ? '−' + -n : 0, 12, n ? '#fff' : '#FFC93C')).join('');
    s += meF(70, 66, 370, 66, '#FF9F5A', 5) + meFl('M70 66H370', ele(0, 0, 6), 2.6) + meF(370, 160, 70, 160, '#5CC8FF', 5) + meFl('M370 160H70', ele(0, 0, 6), 2.6);
    return lam(s + L(N, 0, 220, 34) + L(N, 1, 220, 184), H, 'Escala de números de oxidación');
  };
})();
