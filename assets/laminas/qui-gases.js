/* Láminas de Química · Estado gaseoso (ver MCLamKit en assets/teoria-laminas.js) */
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
  // Cilindro con émbolo: a = altura del gas (de h)
  const emb = (x, y, w, h, a, n, el, v) => { const p = nub(n, 31), g = p.map((q, i) => { const X = x - w / 2 + 9 + q[0] * (w - 18), Y = y - 9 - q[1] * (a - 20), X2 = x - w / 2 + 9 + q[1] * (w - 18), Y2 = y - 9 - q[0] * (a - 20); return mueve(at(0, 0, 5, el || 'X'), `${X.toFixed(0)} ${Y.toFixed(0)};${X2.toFixed(0)} ${Y2.toFixed(0)};${X.toFixed(0)} ${Y.toFixed(0)}`, (v || 2) + (i % 4) * .25); }).join(''); return R(x - w / 2, y - a, w, a, 2, '#5CC8FF', ' fill-opacity=".14"') + g + D(`M${x - w / 2} ${y - h}V${y}H${x + w / 2}V${y - h}`, 0, '#9FC0EA', 3) + R(x - w / 2 + 1.5, y - a - 9, w - 3, 9, 2, '#9FB0C6', st('#47546A', 1.4)) + R(x - 4, y - a - 26, 8, 18, 1, '#7F8FAC') + R(x - 15, y - a - 30, 30, 6, 2, '#9FB0C6', st('#47546A', 1.2)); };
  const curva = (f, a, b, n) => 'M' + Array.from({ length: (n || 24) + 1 }, (_, i) => { const t = a + (b - a) * i / (n || 24), p = f(t); return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');

  LAM.variablesgas = N => {
    const H = 330; const s = emb(220, 270, 180, 200, 150, 16, 'X', 1.8) + llama(180, 316, .8) + llama(220, 316, .9) + llama(260, 316, .8) + [150, 290].map(x => meF(x, 60, x, 100, '#FF8FBE', 5)).join('') + D('M322 122V268M316 130L322 120L328 130M316 260L322 270L328 260', 0, '#8BE04E', 3) + R(96, 170, 10, 90, 5, '#E9EEF8', st('#5A6A8A', 1.6)) + C(101, 264, 10, '#E2384A', st('#5E0A16', 1.6)) + R(98.5, 200, 5, 60, 2, '#E2384A') + sm(R(98.5, 190, 5, 12, 2, '#E2384A'), '0;1;0', 3);
    return lam(s + L(N, 0, 80, 60, 150, 78) + L(N, 1, 380, 196, 324, 196) + L(N, 2, 72, 142, 101, 196) + L(N, 3, 366, 292, 262, 236), H, 'Variables de un gas');
  };

  LAM.barometrot = N => {
    const H = 330; const s = R(110, 236, 220, 66, 8, '#9FB0C6', st('#47546A', 2.4)) + D('M110 236V214M330 236V214', 0, '#9FC0EA', 4) + R(204, 30, 32, 236, 14, '#1A2250', st('#9FC0EA', 3)) + R(207, 88, 26, 178, 4, '#9FB0C6') + sm(R(207, 84, 26, 8, 2, '#DCE5F2'), '1;.5;1', 2) + D('M282 90V234M276 98L282 88L288 98M276 226L282 236L288 226', 0, '#FFC93C', 3) + D('M236 88H292', 0, '#FFC93C', 1.6, ' stroke-dasharray="4 4"') + [136, 164].map(x => meF(x, 160, x, 222, '#FF8FBE', 5)).join('') + [304].map(x => meF(x, 160, x, 222, '#FF8FBE', 5)).join('') + T(330, 130, '760 mm', 17, '#FFC93C');
    return lam(s + L(N, 0, 96, 52, 216, 58) + L(N, 1, 78, 132, 136, 178) + L(N, 2, 360, 280, 284, 266), H, 'Barómetro de Torricelli');
  };

  LAM.leyesgas = (N, _, k) => cel([
    () => emb(44, 98, 56, 84, 60, 7, 'X') + emb(122, 98, 56, 84, 30, 7, 'X') + meF(74, 60, 92, 60, '#FFC93C', 3) + R(110, 34, 24, 6, 2, '#E2384A') + R(107, 26, 30, 9, 2, '#E2384A', st('#5E0A16', 1.2)),
    () => emb(44, 88, 56, 74, 30, 7, 'N', 3) + emb(122, 88, 56, 74, 50, 7, 'P', 1.2) + meF(74, 56, 92, 56, '#FFC93C', 3) + llama(122, 110, .42) + llama(108, 110, .34) + llama(136, 110, .34),
    () => [[44, 'N', 3, 20], [122, 'Y', .9, 70]].map((p, i) => R(p[0] - 28, 40, 56, 48, 6, '#1A2250', st('#9FC0EA', 3)) + nub(7, 9 + i).map((q, j) => mueve(at(0, 0, 5, p[1]), `${(p[0] - 20 + q[0] * 40).toFixed(0)} ${(47 + q[1] * 34).toFixed(0)};${(p[0] - 20 + q[1] * 40).toFixed(0)} ${(47 + q[0] * 34).toFixed(0)};${(p[0] - 20 + q[0] * 40).toFixed(0)} ${(47 + q[1] * 34).toFixed(0)}`, p[2] + j * .1)).join('') + D(`M${p[0]} 40V30`, 0, '#9FC0EA', 4) + C(p[0], 20, 11, '#fff', st('#47546A', 2)) + G(`translate(${p[0]} 20) rotate(${p[3] - 40})`, D('M0 0V-8', 0, '#E2384A', 2.4))).join('') + meF(76, 64, 92, 64, '#FFC93C', 3) + llama(122, 110, .42) + llama(108, 110, .34) + llama(136, 110, .34)][k](), N[k]);
  LAM.leyesgas.rejilla = 3;

  LAM.grafgas = (N, _, k) => { const f = k ? t => [30 + t * 110, 88 - t * 66] : t => [30 + 14 / t, 88 - t * 66], c = ['#5CC8FF', '#FF9F5A', '#FF8FBE'][k], d = k ? curva(f, 0, 1, 2) : curva(f, 1, .125); return cel(ejes(28, 88, 116, 74, ['V', 'T (K)', 'T (K)'][k], ['P', 'V', 'P'][k], 12) + (k ? '' : D(curva(t => [30 + 26 / t, 88 - t * 66], 1, .24), 0, '#C9A6FF', 2.4, ' stroke-dasharray="5 4"') + T(122, 52, 'T mayor', 9, '#C9A6FF')) + D(d, 0, c, 4) + meFl(d, meBri('#fff'), 3) + (k ? C(30, 88, 4, '#FFC93C') : ''), N[k]); };
  LAM.grafgas.rejilla = 3;

  LAM.volmolar = N => {
    const H = 236, g = [['H₂', 'H', '2 g', 74], ['O₂', 'O', '32 g', 220], ['CO₂', 'C', '44 g', 366]];
    return lam(g.map((q, i) => D(`M${q[3]} 158C${q[3] - 62} 130 ${q[3] - 58} 34 ${q[3]} 32C${q[3] + 58} 34 ${q[3] + 62} 130 ${q[3]} 158Z`, ['rgba(92,200,255,.25)', 'rgba(255,143,190,.25)', 'rgba(139,224,78,.25)'][i], ['#5CC8FF', '#FF8FBE', '#8BE04E'][i], 3) + nub(8, 20 + i).map((p, j) => { const x = q[3] - 26 + p[0] * 52, y = 56 + p[1] * 62; return vib(q[1] === 'C' ? at(x - 6, y, 3.4, 'O') + at(x, y, 4, 'C') + at(x + 6, y, 3.4, 'O') : at(x - 3.4, y, 4, q[1]) + at(x + 3.4, y, 4, q[1]), 2.4, j); }).join('') + D(`M${q[3]} 158q-5 16 3 28`, 0, '#AEB9D6', 2) + T(q[3], 206, '1 mol de ' + q[0], 13) + T(q[3], 226, q[2], 14, '#FFC93C')).join('') + T(147, 24, '=', 1) + L(N, 0, 220, 16), H, 'Volumen molar');
  };

  LAM.presparcial = N => {
    const H = 230, tq = (x, a, b, t, c) => R(x - 46, 66, 92, 92, 12, '#1A2250', st('#9FC0EA', 3)) + nub(12, 44).slice(0, a + b).map((p, i) => mueve(at(0, 0, 7, i < a ? 'X' : 'P'), `${(x - 34 + p[0] * 68).toFixed(0)} ${(78 + p[1] * 68).toFixed(0)};${(x - 34 + p[1] * 68).toFixed(0)} ${(78 + p[0] * 68).toFixed(0)};${(x - 34 + p[0] * 68).toFixed(0)} ${(78 + p[1] * 68).toFixed(0)}`, 2 + i * .1)).join('') + T(x, 184, t, 18, c);
    return lam(tq(70, 4, 0, '2 atm', '#5CC8FF') + T(145, 120, '+', 30) + tq(220, 0, 6, '3 atm', '#FF9F5A') + T(295, 120, '=', 30) + tq(370, 4, 6, '5 atm', '#FFC93C') + L(N, 0, 70, 36) + L(N, 1, 220, 36) + L(N, 2, 372, 36) + T(220, 214, 'mismo volumen y misma temperatura', 12, GR), H, 'Presiones parciales');
  };

  LAM.difusion = N => {
    const H = 220, s = R(40, 84, 360, 46, 23, 'rgba(200,225,255,.12)', st('#9FC0EA', 3)) + R(30, 88, 26, 38, 6, '#5CC8FF', st('#0E3A66', 2)) + R(384, 88, 26, 38, 6, '#8BE04E', st('#1F5A0C', 2)) + [0, 1, 2, 3, 4, 5].map(i => meFl(`M56 ${98 + (i % 3) * 9}H262`, at(0, 0, 5, 'N'), 2.2, i * .36) + meFl(`M384 ${98 + (i % 3) * 9}H270`, at(0, 0, 7, 'Cl'), 2.2, i * .36)).join('') + sm(R(256, 80, 20, 54, 6, '#fff', ' fill-opacity=".85"'), '.5;1;.5', 1.6) + T(43, 160, 'NH₃', 14, '#5CC8FF') + T(43, 178, '17', 13, GR) + T(396, 160, 'HCl', 14, '#8BE04E') + T(396, 178, '36,5', 13, GR) + D('M58 196H262M272 196H382', 0, '#FFC93C', 3) + T(160, 214, 'recorre más', 12, '#FFC93C') + T(328, 214, 'recorre menos', 12, '#FFC93C');
    return lam(s + L(N, 0, 92, 40, 90, 98) + L(N, 1, 262, 28, 266, 84) + L(N, 2, 378, 56, 350, 98), H, 'Difusión de dos gases');
  };
})();
