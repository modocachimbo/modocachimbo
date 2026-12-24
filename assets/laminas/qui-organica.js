/* Láminas de Química · Química orgánica (ver MCLamKit en assets/teoria-laminas.js) */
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
  const cad = (p, c, w) => D('M' + p.map(q => q.join(' ')).join('L'), 0, c || '#A9B6DA', w || 4), hx = (x, y, r) => Array.from({ length: 6 }, (_, i) => [+(x + r * Math.cos((i * 60 - 90) * Math.PI / 180)).toFixed(1), +(y + r * Math.sin((i * 60 - 90) * Math.PI / 180)).toFixed(1)]), hex = (x, y, r, c, w) => D('M' + hx(x, y, r).map(p => p.join(' ')).join('L') + 'Z', 0, c || '#A9B6DA', w || 3.6);
  const benc = (x, y, r) => hex(x, y, r) + sm(C(x, y, r * .56, 'none', st('#FFC93C', 3)), '1;.4;1', 2);

  LAM.carbonoprop = (N, _, k) => cel([
    () => enl(80, 50, 80, 16, 1) + enl(80, 50, 80, 84, 1) + enl(80, 50, 44, 50, 1) + enl(80, 50, 116, 50, 1) + at(80, 50, 20, 'C', 'C') + [[80, 14], [80, 88], [42, 50], [118, 50]].map((p, i) => vib(at(p[0], p[1], 11, 'H', 'H'), 1, i)).join(''),
    () => enl(52, 52, 108, 52, 1) + at(46, 52, 22, 'C', 'C') + at(114, 52, 22, 'C', 'C') + mueve(ele(76, 52, 5) + ele(86, 52, 5), '0 0;-2 0;2 0;0 0', 1.8) + T(80, 98, 'comparte', 13, '#FFC93C'),
    () => cad([[20, 66], [44, 40], [68, 66], [92, 40], [116, 66], [140, 40]]) + cad([[92, 40], [92, 14]]) + [[20, 66], [44, 40], [68, 66], [92, 40], [116, 66], [140, 40], [92, 14]].map((p, i) => sm(at(p[0], p[1], 10, 'C', 'C', 10), '.6;1;.6', 2, 0, i * .2)).join('') + T(80, 98, 'cadenas', 13, '#FFC93C'),
    () => T(32, 40, '2s 2p', 13, GR) + [0, 1, 2, 3].map(i => R(14 + i * 12, 50, 10, 16, 2, i ? '#C2570C' : '#1CB0F6')).join('') + meF(68, 54, 88, 54, '#FFC93C', 3.4) + G('translate(122 52)', gira([0, 112, 172, 248].map(g => G(`rotate(${g})`, D('M0 0C-15 -14 -13 -30 0 -30C13 -30 15 -14 0 0Z', 'url(#qP)', 'rgba(255,255,255,.5)', 1))).join(''), 10)) + T(122, 100, 'sp³', 14, '#FFC93C')][k](), N[k]);
  LAM.carbonoprop.rejilla = 4;

  LAM.alotropos = (N, _, k) => cel([
    () => { const p = [[80, 12], [44, 36], [116, 36], [80, 48], [44, 72], [116, 72], [80, 92], [62, 56], [98, 56]], e = [[0, 3], [1, 3], [2, 3], [1, 7], [2, 8], [7, 4], [8, 5], [7, 6], [8, 6], [3, 7], [3, 8]]; return e.map(q => enl(p[q[0]][0], p[q[0]][1], p[q[1]][0], p[q[1]][1], 1)).join('') + p.map(q => at(q[0], q[1], 7, 'X')).join(''); },
    () => [22, 50, 78].map((y, j) => mueve(G(`translate(0 ${y}) scale(1 .42)`, [40, 74, 108].map(x => hex(x + j * 3, 0, 19.6, '#AEB9D6', 4)).join('') + [57, 91, 125].map(x => hex(x + j * 3, 29.4, 19.6, '#AEB9D6', 4)).join('')), j === 1 ? '0 0;4 0;0 0' : '0 0;-3 0;0 0', 3)).join(''),
    () => mueve([0, 1, 2, 3].map(j => [0, 1, 2, 3].map(i => hex(34 + i * 27.7 + (j % 2) * 13.8, 18 + j * 24, 16, '#8BE04E', 3)).join('')).join(''), '0 0;0 -2;0 0', 3),
    () => C(80, 52, 40, 'rgba(255,201,60,.12)', st('#FFC93C', 2)) + G('translate(80 52)', gira(D('M0 -14L13.3 -4.3L8.2 11.3H-8.2L-13.3 -4.3Z', '#C2570C', '#FFC93C', 2.4) + [0, 72, 144, 216, 288].map(g => G(`rotate(${g})`, D('M0 -14V-27M0 -27L-12 -34M0 -27L12 -34M-12 -34L-16.6 -23', 0, '#FFC93C', 2.4))).join(''), 14))][k](), N[k]);
  LAM.alotropos.rejilla = 4;

  LAM.tiposcarb = N => {
    const H = 270, p = { a: [46, 150], b: [112, 116], c: [178, 150], d: [244, 116], e: [310, 150], f: [376, 116], g: [178, 216], h: [244, 50], i: [298, 74] }, q = ['a b', 'b c', 'c d', 'd e', 'e f', 'c g', 'd h', 'd i'], col = { a: '#5CC8FF', f: '#5CC8FF', g: '#5CC8FF', h: '#5CC8FF', i: '#5CC8FF', b: '#8BE04E', e: '#8BE04E', c: '#FFC93C', d: '#FF8FBE' };
    return lam(q.map(t => { const [a, b] = t.split(' '); return enl(...p[a], ...p[b], 1); }).join('') + Object.keys(p).map(k => C(p[k][0], p[k][1], 21, 'none', st(col[k], 4)) + at(p[k][0], p[k][1], 16, 'C', 'C', 16)).join('') + L(N, 0, 66, 226, 50, 172) + L(N, 1, 112, 64, 112, 94) + L(N, 2, 262, 250, 188, 170) + L(N, 3, 366, 206, 256, 136), H, 'Tipos de carbono');
  };

  LAM.nombrecad = N => {
    const H = 260, X = i => 70 + i * 62, Y = i => i % 2 ? 122 : 156, n = 6; let s = D(`M${X(0) - 26} 182L${X(0)} 184L${X(1)} 150L${X(2)} 184L${X(3)} 150L${X(4)} 184L${X(5)} 150L${X(5) + 24} 152V96L${X(5)} 94L${X(4)} 128L${X(3)} 94L${X(2)} 128L${X(1)} 94L${X(0)} 128L${X(0) - 26} 126Z`, 'rgba(92,200,255,.16)', '#5CC8FF', 2.4, ' stroke-dasharray="6 6"');
    s += cad(Array.from({ length: n }, (_, i) => [X(i), Y(i)]), '#A9B6DA', 5) + cad([[X(1), Y(1)], [X(1), 66]], '#FFC93C', 5) + cad([[X(2), Y(2)], [X(2), 212], [X(2) + 50, 236]], '#FF8FBE', 5) + Array.from({ length: n }, (_, i) => at(X(i), Y(i), 15, 'C', i + 1, 16)).join('') + at(X(1), 62, 12, 'P') + at(X(2), 210, 12, 'Y') + at(X(2) + 50, 234, 12, 'Y') + meFl('M' + Array.from({ length: n }, (_, i) => X(i) + ' ' + Y(i)).join('L'), meBri('#fff'), 4);
    return lam(s + L(N, 0, 330, 206, X(4), 160) + L(N, 1, 92, 30, X(0), 142) + L(N, 2, 268, 34, X(1) + 10, 58) + L(N, 3, 82, 232, X(2) - 10, 212), H, 'Cómo se nombra: 3-etil-2-metilhexano');
  };

  LAM.aromaticos = (N, _, k) => cel([
    () => benc(80, 54, 34), () => benc(80, 62, 30) + D('M80 32V14', 0, '#A9B6DA', 3.6) + T(104, 20, 'CH₃', 14, '#FFC93C'),
    () => benc(80, 62, 30) + D('M80 32V16', 0, '#A9B6DA', 3.6) + T(100, 20, 'OH', 14, '#FF9A90'),
    () => benc(57, 54, 26.5) + benc(103, 54, 26.5)][k](), N[k]);
  LAM.aromaticos.rejilla = 4;

  LAM.funcionesorg = (N, _, k) => { const g = (t, x, y, c, z) => T(x, y, t, z || 16, c || '#fff'), R1 = (x, y) => g('R', x, y, '#8BE04E', 18), R2 = (x, y) => g("R'", x, y, '#8BE04E', 18), O = (x, y) => g('O', x, y, '#FF9A90', 18), l = (d) => D(d, 0, '#A9B6DA', 3.4), CO = l('M76 44V28M84 44V28') + O(80, 22) + g('C', 80, 64, 0, 18); return cel(sm(C([104, 80, 96, 80, 98, 92, 104, 98][k], [58, 58, 46, 46, 46, 46, 58, 46][k], [24, 20, 36, 34, 40, 40, 26, 42][k], '#FFC93C', ' fill-opacity=".16"'), '1;.3;1', 2) + [
    () => R1(52, 64) + l('M62 58H84') + g('OH', 104, 64, '#FF9A90', 18), () => R1(40, 64) + l('M50 58H70') + O(80, 64) + l('M90 58H110') + R2(121, 64),
    () => R1(38, 64) + l('M48 58H70M90 58H108') + CO + g('H', 118, 64, 0, 18), () => R1(38, 64) + l('M48 58H70M90 58H108') + CO + R2(120, 64),
    () => R1(38, 64) + l('M48 58H70M90 58H106') + CO + g('OH', 124, 64, '#FF9A90', 18), () => R1(28, 64) + l('M38 58H70M90 58H100M120 58H132') + CO + O(110, 64) + R2(143, 64),
    () => R1(50, 64) + l('M60 58H82') + g('NH₂', 106, 64, '#A9C1FF', 18), () => R1(38, 64) + l('M48 58H70M90 58H102') + CO + g('NH₂', 124, 64, '#A9C1FF', 17)][k]() + g(['–OH', '–O–', '–CHO', '–CO–', '–COOH', '–COO–', '–NH₂', '–CONH₂'][k], 80, 98, '#FFC93C', 15), N[k]); };
  LAM.funcionesorg.rejilla = 4;

  LAM.isomeros = (N, _, k) => { const p = (a, y) => cad(a.map(q => [q[0], q[1] + y]), '#A9B6DA', 4.4), o = (x, y) => T(x, y, 'OH', 12, '#FF9A90'); return cel([
    () => p([[36, 30], [66, 14], [96, 30], [126, 14]], 0) + p([[50, 92], [80, 76], [110, 92]], 0) + p([[80, 76], [80, 56]], 0),
    () => p([[30, 34], [60, 18], [90, 34], [112, 22]], 0) + o(126, 24) + p([[40, 92], [74, 76], [108, 92]], 0) + p([[74, 76], [74, 62]], 0) + o(74, 58),
    () => p([[42, 34], [74, 18], [98, 30]], 0) + o(112, 34) + p([[36, 90], [68, 78]], 0) + T(80, 82, 'O', 15, '#FF9A90') + p([[92, 78], [124, 90]], 0),
    () => D('M66 31H94M66 24H94', 0, '#FFC93C', 3.4) + p([[66, 28], [44, 12]], 0) + p([[94, 28], [116, 12]], 0) + T(24, 34, 'cis', 13, '#8BE04E') + D('M66 81H94M66 74H94', 0, '#FFC93C', 3.4) + p([[66, 78], [44, 62]], 0) + p([[94, 78], [116, 96]], 0) + T(24, 96, 'trans', 13, '#FF8FBE')][k](), N[k]); };
  LAM.isomeros.rejilla = 4;

  LAM.torrepetro = N => {
    const H = 420, c = ['#CFE8FF', '#FFE58A', '#FFC93C', '#F59A2A', '#B5652A', '#2A2230'], t = ['< 40 °C', '40 – 200 °C', '175 – 270 °C', '250 – 350 °C', '300 – 400 °C', '> 500 °C'];
    let s = '<defs><linearGradient id="qTo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CB0E8"/><stop offset=".5" stop-color="#F2B01A"/><stop offset="1" stop-color="#C21F1A"/></linearGradient></defs>' + R(96, 24, 96, 374, 40, 'url(#qTo)', st('#47546A', 4)) + c.map((x, i) => { const y = 66 + i * 60; return (i < 5 ? D(`M98 ${y + 28}H150M138 ${y + 28 + 0}V${y + 22}M190 ${y + 28}H164`, 0, '#2A3450', 4) : '') + D(`M190 ${y}H238`, 0, '#5A6A8A', 13) + D(`M190 ${y}H238`, 0, x, 7) + meFl(`M194 ${y}H240`, C(0, 0, 3.6, '#fff'), 1.4, i * .2) + T(398, y + 5, t[i], 12, GR); }).join('');
    s += [0, .7, 1.4, 2.1].map((b, i) => meFl(`M${116 + i * 18} 370V60`, C(0, 0, 4.4, '#fff', ' fill-opacity=".8"'), 3.4, b)).join('') + D('M8 372H98', 0, '#5A6A8A', 16) + D('M8 372H98', 0, '#2A2230', 9) + meFl('M8 372H96', C(0, 0, 4, '#FF9F5A'), 1.4) + llama(48, 366, .7) + T(48, 402, 'crudo', 13, '#FF9F5A');
    return lam(s + N.map((n, i) => { const y = 66 + i * 60, w = n.length * 7.4 + 34; return R(242, y - 15, Math.max(w, 96), 30, 15, '#1D1834', st(i === 5 ? '#8FA3D9' : c[i], 2.4)) + C(257, y, 10, i === 5 ? '#8FA3D9' : c[i]) + T(257, y + 4.6, i + 1, 12, '#10142A') + izq(272, y + 5, n, 13); }).join(''), H, 'Destilación fraccionada del petróleo');
  };
})();
