/* Láminas de Química · Materia, energía y estructura atómica (ver MCLamKit en assets/teoria-laminas.js) */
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
  // Trazo fino: líneas y letras más delgadas; las letras propias del dibujo, un poco más chicas (los rótulos L no cambian de tamaño)
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .62).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"');
  const chico = h => h.replace(/font-size="([\d.]+)"/g, (_, n) => `font-size="${+(n > 60 ? n * .72 : n > 11 ? n * .86 : +n).toFixed(1)}"`);
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + fino(chico(s)), w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + fino(s), H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const pil = (x, y, t, c, z) => { z = z || 12; const w = t.length * z * .6 + 16; return R(x - w / 2, y - z * .85, w, z * 1.7, z * .85, c || AM, st(OS, 1.5)) + T(x, y + z * .36, t, z, '#120E22'); };
  // Ejes de una gráfica: origen (x, y), ancho w y alto h, con sus nombres
  const ejes = (x, y, w, h, nx, ny, z, m) => Array.from({ length: 4 }, (_, i) => D(`M${x} ${y - h * (i + 1) / 5}H${x + w}`, 0, 'rgba(255,255,255,.1)', 1.2) + D(`M${x + w * (i + 1) / 5} ${y}V${y - h}`, 0, 'rgba(255,255,255,.1)', 1.2)).join('') + D(`M${x} ${y - h - 8}V${y}H${x + w + 8}M${x - 5} ${y - h - 1}L${x} ${y - h - 9}L${x + 5} ${y - h - 1}M${x + w + 1} ${y - 5}L${x + w + 9} ${y}L${x + w + 1} ${y + 5}`, 0, '#8FA3D9', 2.6) + T(x + w / 2, y + (z || 13) + 8, nx, z || 13, GR) + `<text transform="translate(${x - (m || 12)} ${y - h / 2}) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 13}" fill="${GR}">${ny}</text>`;
  const llama = (x, y, k) => P(x, y, k, sm(D('M0 0C-16 -2 -16 -20 -8 -30C-7 -22 -2 -22 -2 -28C-3 -38 4 -44 8 -50C8 -36 18 -28 16 -14C15 -4 8 0 0 0Z', 'url(#qFu)', '#A82A08', 1.6) + D('M1 -2C-6 -4 -6 -12 0 -20C2 -14 9 -12 7 -6C6 -3 4 -2 1 -2Z', '#FFF4B0'), '1;.82;1;.9;1', .7));
  const matraz = (x, y, k, c, h) => P(x, y, k, D('M-9 -46V-20L-30 18C-34 26 -30 32 -22 32H22C30 32 34 26 30 18L9 -20V-46', 'rgba(200,225,255,.14)', '#9FC0EA', 2.6) + D('M-20 3L-28 18C-31 25 -28 29 -22 29H22C28 29 31 25 28 18L20 3Z', c || 'url(#qAg)') + (h || '') + D('M-13 -46H13', 0, '#9FC0EA', 4));
  const vaso = (x, y, w, h, c, n) => R(x - w / 2 + 2, y - h * (n || .65), w - 4, h * (n || .65) - 2, 4, c || 'url(#qAg)') + D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 6}Q${x - w / 2} ${y} ${x - w / 2 + 6} ${y}H${x + w / 2 - 6}Q${x + w / 2} ${y} ${x + w / 2} ${y - 6}V${y - h}`, 0, '#9FC0EA', 2.6);
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const agua = (x, y, k, g) => P(x, y, k || 1, at(-8, 7, 5.4, 'H') + at(8, 7, 5.4, 'H') + at(0, 0, 9, 'O'), g);
  LAM.clasmateria = (N, _, k) => {
    const cja = R(12, 10, 136, 90, 12, '#1A2250', st('#3C4C8F', 1.5)), n = nub(20, 11);
    const s = [
      () => [[36, 32], [62, 32], [88, 32], [114, 32], [36, 56], [62, 56], [88, 56], [114, 56], [36, 80], [62, 80], [88, 80], [114, 80]].map((p, i) => vib(at(p[0] + 5, p[1], 11.4, 'Cu', 'Cu', 9), .8, i)).join(''),
      () => [[38, 32, 0], [80, 30, 30], [122, 34, -20], [34, 74, 40], [78, 74, -10], [122, 76, 20]].map((p, i) => vib(agua(p[0], p[1], 1.2, p[2]), 1.4, i)).join(''),
      () => n.slice(0, 14).map((p, i) => vib(i % 3 ? agua(26 + (i % 5) * 27, 28 + Math.floor(i / 5) * 27, .82, p[0] * 90) : (i % 2 ? at(26 + (i % 5) * 27, 28 + Math.floor(i / 5) * 27, 8, 'Cl') : at(26 + (i % 5) * 27, 28 + Math.floor(i / 5) * 27, 6.4, 'Na')), 1.4, i)).join(''),
      () => R(14, 56, 132, 42, 10, '#2B7FD6') + D('M14 60C40 52 60 66 90 58S130 54 146 60V46C130 40 100 50 70 44S30 40 14 46Z', '#F2C53A', '#8A6206', 1.4) + mueve(E(50, 50, 9, 4, '#FFE58A'), '0 0;6 1;0 0', 3) + mueve(E(104, 50, 11, 4, '#FFE58A'), '0 0;-5 1;0 0', 3.6) + T(80, 34, 'aceite', 12, '#FFE58A') + T(80, 86, 'agua', 12, '#EAF6FF')][k];
    return cel(cja + s(), N[k]);
  };
  LAM.clasmateria.rejilla = 4;

  LAM.separa = (N, _, k) => cel([
    () => D('M46 14H114L86 44V60H74V44Z', 'rgba(200,225,255,.16)', '#9FC0EA', 2.4) + D('M54 18H106L82 42H78Z', '#F3EAD2', '#B9A574', 1.4) + D('M64 24H96L83 38H77Z', '#8A5A2A') + [0, .5, 1].map(b => meFl('M80 58V88', C(0, 0, 3, '#7FD6FF'), 1.5, b)).join('') + vaso(80, 102, 50, 32, 0, .45),
    () => D('M80 8C112 8 112 48 86 62V74H74V62C48 48 48 8 80 8Z', 'rgba(200,225,255,.14)', '#9FC0EA', 2.4) + D('M58 32C60 50 74 58 77 60H83C86 58 100 50 102 32Z', '#2B8FE0') + D('M58 32C57 20 66 12 80 11C94 12 103 20 102 32Z', '#F2C53A') + R(68, 66, 24, 5, 2, '#FFB03A') + [0, .6].map(b => meFl('M80 74V92', C(0, 0, 3, '#5CC8FF'), 1.2, b)).join('') + vaso(80, 104, 44, 22, '#2B8FE0', .5),
    () => llama(34, 100, .5) + G('translate(34 50) scale(.72)', matraz(0, 0, 1, '#C25B7E')) + D('M34 16C44 8 56 12 64 20L116 58', 0, '#9FC0EA', 9) + D('M34 16C44 8 56 12 64 20L116 58', 0, NOCHE, 5) + D('M66 14L118 52L110 64L58 26Z', 'rgba(92,200,255,.35)', '#5CC8FF', 1.6) + [0, .8, 1.6].map(b => meFl('M34 40V18C44 8 56 12 64 20L116 58V74', C(0, 0, 2.6, '#EAF6FF'), 2.6, b)).join('') + vaso(120, 104, 36, 28, 0, .5),
    () => mueve(D('M34 34H126L116 54H44Z', '#8A5A2A', '#4A2C10', 2) + D('M46 54H114', 0, '#F4E6D0', 3, ' stroke-dasharray="4 4"') + [48, 62, 76, 92, 108].map((x, i) => C(x, 30 - (i % 2) * 4, 7, '#B9A07A', st('#5E4A28', 1.4))).join(''), '-5 0;5 0;-5 0', .7) + [52, 66, 80, 94, 108].map((x, i) => meFl(`M${x} 58V92`, C(0, 0, 2, '#F2D79A'), 1.1, i * .2)).join('') + D('M44 100C60 84 100 84 116 100Z', '#E3BE76', '#8A6A2A', 1.6),
    () => D('M50 14V40A30 30 0 0 0 110 40V14H92V40A12 12 0 0 1 68 40V14Z', '#E2384A', '#5E0A16', 2.4) + R(50, 10, 18, 14, 2, '#E9EEF8', st('#5A6A8A', 1.6)) + R(92, 10, 18, 14, 2, '#E9EEF8', st('#5A6A8A', 1.6)) + [58, 70, 82, 94, 104].map((x, i) => mueve(D('M-6 0L6 -3', 0, '#C9D3E6', 3.6), `${x} 94;${x} 94;${72 + i * 4} 76;${72 + i * 4} 76`, 2.4, i * .15)).join('') + nub(26, 5).map(p => C(38 + p[0] * 84, 94 + p[1] * 9, 2.4, '#F2C53A')).join(''),
    () => G('translate(80 52)', gira([0, 90, 180, 270].map(a => G(`rotate(${a})`, D('M0 0V-22', 0, '#9FB0C6', 6) + G('translate(0 -22) rotate(0)', R(-6, -20, 12, 26, 5, 'rgba(255,255,255,.2)', st('#9FC0EA', 1.8)) + R(-4, -18, 8, 8, 3, '#C21F34') + R(-4, -10, 8, 13, 2, '#FFE9A8')))).join('') + C(0, 0, 9, '#5A6A8A', st('#C9D3E6', 2)), 2.2)) + D('M30 104H130', 0, '#5A6A8A', 6)][k](), N[k]);
  LAM.separa.rejilla = 3;

  LAM.estadosmat = (N, _, k) => {
    const v = vaso(80, 100, 112, 84, 'none', 1), n = nub(30, 23); return cel(v + [
      () => [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => vib(at(36 + i * 22, 88 - j * 21, 10.6, 'X'), .9, i + j)).join('')).join(''),
      () => [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => mueve(at(37 + i * 21.5 + (j % 2) * 4, 88 - j * 17, 9.4, 'N'), `0 0;${5 - i * 2} ${j - 2};${-3 + j * 2} 2;0 0`, 2 + (i * j % 4) * .4)).join('')).join(''),
      () => n.slice(0, 7).map((p, i) => { const x = 36 + p[0] * 88, y = 26 + p[1] * 62, x2 = 36 + p[1] * 88, y2 = 26 + p[0] * 62; return mueve(at(0, 0, 8.4, 'Y'), `${x.toFixed(0)} ${y.toFixed(0)};${x2.toFixed(0)} ${y2.toFixed(0)};${(160 - x).toFixed(0)} ${(118 - y).toFixed(0)};${x.toFixed(0)} ${y.toFixed(0)}`, 2.6 + i * .2); }).join(''),
      () => R(28, 22, 104, 76, 6, '#7B2FD6', ' fill-opacity=".35"') + n.slice(8, 18).map((p, i) => { const x = 36 + p[0] * 88, y = 26 + p[1] * 64; return mueve(i % 2 ? ele(0, 0, 4.4) : at(0, 0, 8, 'P', '+', 14), `${x.toFixed(0)} ${y.toFixed(0)};${(160 - x).toFixed(0)} ${y.toFixed(0)};${x.toFixed(0)} ${(120 - y).toFixed(0)};${x.toFixed(0)} ${y.toFixed(0)}`, 1.4 + i * .12); }).join('') + sm(D('M40 30L62 52L54 58L78 84M120 28L104 50L112 56L94 82', 0, '#F0C6FF', 2), '1;.2;.9;.1;1', .9)][k](), N[k]);
  };
  LAM.estadosmat.rejilla = 4;

  LAM.cambiosest = N => {
    const H = 390, S = [84, 312], Q = [356, 312], V = [220, 80];
    const caja = (p, t, c, h) => C(p[0], p[1], 46, '#1A2250', st(c, 3)) + h + T(p[0], p[1] + 66, t, 14, c);
    const par = (a, b, c, d) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(g) * d, ny = Math.cos(g) * d, x1 = a[0] + Math.cos(g) * 54 + nx, y1 = a[1] + Math.sin(g) * 54 + ny, x2 = b[0] - Math.cos(g) * 54 + nx, y2 = b[1] - Math.sin(g) * 54 + ny; return meF(+x1.toFixed(1), +y1.toFixed(1), +x2.toFixed(1), +y2.toFixed(1), c, 4) + meFl(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, meBri('#fff'), 2.2); };
    const s = caja(S, 'SÓLIDO', '#A6F1FF', D('M62 300L84 288L106 300V326L84 338L62 326Z', '#A8E4FA', '#2A7FA8', 2) + D('M62 300L84 312L106 300M84 312V338', 0, '#2A7FA8', 2)) + caja(Q, 'LÍQUIDO', '#5CC8FF', D('M356 284C370 302 376 310 376 320A20 20 0 0 1 336 320C336 310 342 302 356 284Z', 'url(#qAg)', '#0E3A66', 2) + E(348, 320, 4, 7, '#fff', ' fill-opacity=".6"')) + T(V[0], 22, 'GAS', 14, '#FFC6DE') + C(V[0], V[1], 46, '#1A2250', st('#FF8FBE', 3)) + [[-18, -10], [14, -18], [-4, 10], [20, 12], [-22, 18]].map((p, i) => vib(at(V[0] + p[0], V[1] + p[1], 7, 'Y'), 4, i)).join('')
      + par(S, Q, '#FF9F5A', -9) + par(Q, S, '#5CC8FF', -9) + par(Q, V, '#FF9F5A', -9) + par(V, Q, '#5CC8FF', -9) + par(S, V, '#FF9F5A', -9) + par(V, S, '#5CC8FF', -9);
    return lam(s + L(N, 0, 220, 282) + L(N, 1, 220, 344) + L(N, 2, 372, 170) + L(N, 3, 244, 196) + L(N, 4, 70, 170) + L(N, 5, 196, 236), H, 'Cambios de estado');
  };

  LAM.curvacal = N => {
    const H = 330, d = 'M76 262L118 208H182L264 98H362L402 60';
    const s = ejes(72, 272, 336, 230, 'Calor que recibe (Q)', 'Temperatura (°C)', 13, 46) + D('M72 208H118M72 98H264', 0, '#8794AE', 1.6, ' stroke-dasharray="5 5"') + T(56, 213, '0°', 14, '#A6F1FF') + T(50, 103, '100°', 14, '#FF9F5A') + D(d, 0, OS, 9) + D(d, 0, '#FF9F5A', 5) + meFl(d, meBri('#FFE66B'), 6) + llama(80, 326, .5) + llama(380, 326, .5);
    return lam(s + L(N, 0, 160, 248, 96, 236) + L(N, 1, 150, 176, 150, 208) + L(N, 2, 282, 176, 216, 157) + L(N, 3, 300, 70, 312, 98) + L(N, 4, 366, 30, 390, 70), H, 'Curva de calentamiento del agua');
  };

  LAM.modelosat = (N, _, k) => cel([
    () => C(80, 55, 36, 'url(#qM)', st('#47546A', 2)) + E(68, 40, 10, 6, '#fff', ' fill-opacity=".7"'),
    () => C(80, 55, 40, 'url(#qP)', st('#7A3A08', 2)) + [[62, 40], [90, 34], [104, 58], [82, 58], [58, 66], [88, 80]].map((p, i) => vib(ele(p[0], p[1], 6), 1, i)).join('') + T(74, 52, '+', 15, '#7A1A08') + T(98, 46, '+', 15, '#7A1A08') + T(70, 86, '+', 15, '#7A1A08') + T(98, 78, '+', 15, '#7A1A08'),
    () => [0, 60, 120].map((g, i) => G(`translate(80 55) rotate(${g})`, E(0, 0, 58, 18, 'none', st('#6F7FBE', 1.8)) + meFl('M-58 0A58 18 0 1 1 58 0A58 18 0 1 1 -58 0', ele(0, 0, 4.6), 2.2 + i * .4) + ele(i % 2 ? 58 : -58, 0, 4.6))).join('') + C(80, 55, 9, 'url(#qO)', st('#7A0E0A', 1.4)) + T(80, 60, '+', 14),
    () => [16, 30, 44].map((r, i) => C(80, 55, r, 'none', st(['#FFD21A', '#8BE04E', '#5CC8FF'][i], 1.8)) + G('translate(80 55)', gira(Array.from({ length: [2, 5, 1][i] }, (_, j) => G(`rotate(${j * 360 / [2, 5, 1][i] + i * 40})`, ele(r, 0, 4))).join(''), 3 + i * 2))).join('') + C(80, 55, 7, 'url(#qO)') + T(80, 59, '+', 11),
    () => nub(170, 77).map(p => { const r = 46 * Math.pow(p[0], 1.1), a = p[1] * 6.283; return C((80 + r * Math.cos(a)).toFixed(1), (55 + r * Math.sin(a)).toFixed(1), 1.7, '#5CC8FF', ` fill-opacity="${(1 - p[0] * .7).toFixed(2)}"`); }).join('') + sm(C(80, 55, 44, '#5CC8FF', ' fill-opacity=".14"'), '1;.3;1', 3) + C(80, 55, 6, 'url(#qO)')][k](), N[k]);
  LAM.modelosat.rejilla = 5;

  LAM.laminaoro = N => {
    const H = 350, a = '#FFD21A';
    let s = D('M150 128A112 100 0 1 1 150 172', 0, '#5E6E9E', 14) + D('M150 128A112 100 0 1 1 150 172', 0, '#9FEFB0', 4) + R(18, 124, 78, 52, 8, '#5A6A8A', st('#2A3450', 2.6)) + R(92, 144, 14, 12, 0, NOCHE) + C(48, 150, 13, 'url(#qO)') + T(48, 155, 'Ra', 11);
    s += R(248, 98, 9, 104, 2, 'url(#qAu)', st('#8A5A00', 1.6)) + D('M104 150H364M252 150L340 84M252 150L340 216M252 144L176 74', 0, a, 2, ' stroke-dasharray="3 6" stroke-opacity=".6"');
    s += [0, .5, 1, 1.5].map(b => meFl('M104 150H360', C(0, 0, 4, a), 2, b)).join('') + meFl('M104 150H252L340 84', C(0, 0, 4, '#FF9F5A'), 2.4, .3) + meFl('M104 150H252L340 216', C(0, 0, 4, '#FF9F5A'), 2.4, 1.4) + meFl('M104 144H252L176 74', C(0, 0, 4.6, '#FF5F6E'), 3, .8);
    s += R(16, 268, 408, 70, 12, '#1A2250', st('#3C4C8F', 1.6)) + [84, 220, 356].map(x => C(x, 303, 31, '#5CC8FF', ' fill-opacity=".14"') + C(x, 303, 5, 'url(#qO)')).join('') + [282, 324].map((y, i) => D(`M20 ${y}H420`, 0, a, 1.6, ' stroke-opacity=".5"') + meFl(`M20 ${y}H420`, C(0, 0, 3.4, a), 2.6, i * .7)).join('') + D('M20 304H210L150 336', 0, '#FF5F6E', 2) + meFl('M20 304H210L150 336', C(0, 0, 3.8, '#FF5F6E'), 2.6);
    return lam(s + L(N, 0, 66, 86, 48, 138) + L(N, 1, 246, 238, 252, 196) + L(N, 2, 372, 30, 352, 100) + L(N, 3, 374, 184, 330, 150) + L(N, 4, 96, 30, 184, 82), H, 'Experimento de la lámina de oro');
  };

  // Estructura del átomo: los colores van con las letras de la fórmula (A naranja, Z azul, N rosa, electrones verde, carga morada)
  const cA = '#FFC93C', cZ = '#5CC8FF', cN = '#FF8FBE', cE = '#8BE04E', cQ = '#C9A6FF';
  const nota = (x, y, z, e, A, Z, q, N) => { const w = z * (e.length > 1 ? .7 : .4), u = z * .42; return T(x, y, e, z) + T(x - w, y - z * .5, A, u, cA, 'end') + T(x - w, y + z * .1, Z, u, cZ, 'end') + (q ? T(x + w, y - z * .5, q, u, cQ, 'start') : '') + (N ? T(x + w, y + z * .1, N, u, cN, 'start') : ''); };
  const nucleo = (x, y, n, r, k) => Array.from({ length: n }, (_, i) => { const d = k * Math.sqrt((n - i - .5) / n), a = i * 2.4; return at(+(x + d * Math.cos(a)).toFixed(1), +(y + d * Math.sin(a)).toFixed(1), r, i % 2 ? 'O' : 'M'); }).join('');
  LAM.atomozonas = N => {
    const H = 320, X = 140, Y = 158; let s = `<defs><radialGradient id="qNu"><stop offset="0" stop-color="#5CC8FF" stop-opacity=".55"/><stop offset=".6" stop-color="#3F6BE8" stop-opacity=".28"/><stop offset="1" stop-color="#3F6BE8" stop-opacity=".04"/></radialGradient></defs>`;
    s += C(X, Y, 112, 'url(#qNu)', st('#5E78D0', 1.6) + ' stroke-dasharray="4 6"') + nub(150, 77).map(p => { const r = 26 + 82 * p[0], a = p[1] * 6.283; return C((X + r * Math.cos(a)).toFixed(1), (Y + r * Math.sin(a)).toFixed(1), 1.5, '#9FDCFF', ` fill-opacity="${(.95 - p[0] * .6).toFixed(2)}"`); }).join('');
    s += [[92, 34, 20], [84, 30, 80], [94, 34, 140]].map((o, i) => G(`translate(${X} ${Y}) rotate(${o[2]})`, meFl(`M-${o[0]} 0A${o[0]} ${o[1]} 0 1 1 ${o[0]} 0A${o[0]} ${o[1]} 0 1 1 -${o[0]} 0`, ele(0, 0, 6), 3 + i * .7))).join('') + ele(X - 74, Y + 48, 7);
    s += D(`M${X + 3} ${Y - 9}L322 78M${X + 3} ${Y + 9}L322 238`, 0, '#FFD21A', 1.6, ' stroke-dasharray="5 5"') + nucleo(X, Y, 7, 3.2, 6) + C(X, Y, 11, 'none', st('#FFD21A', 1.8));
    s += C(338, Y, 82, '#0E1433', st('#FFD21A', 3)) + sm(C(338, Y, 58, '#FF9F5A', ' fill-opacity=".2"'), '1;.4;1', 2.4) + [[338, 118, 'O'], [306, 134, 'M'], [370, 134, 'M'], [300, 170, 'O'], [376, 172, 'O'], [324, 198, 'M'], [356, 198, 'O'], [338, 158, 'M']].map((p, i) => vib(at(p[0], p[1], 20, p[2], p[2] === 'O' ? '+' : 'n', p[2] === 'O' ? 20 : 15), .7, i)).join('');
    return lam(s + L(N, 0, 92, 24, 104, 62) + L(N, 1, 56, 296, X - 74, Y + 55) + L(N, 2, 196, 296, X + 3, Y + 12) + L(N, 3, 384, 296, 358, 212) + L(N, 4, 338, 24, 308, 116), H, 'El átomo: zona extranuclear y núcleo');
  };

  LAM.quarksn = (N, _, k) => {
    const Q = [['d', 'u', 'u'], ['u', 'd', 'd']][k], p = [[80, 30], [55, 73], [105, 73]], c = k ? '#9FB0C6' : '#FF7A6E';
    const res = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.atan2(b[1] - a[1], b[0] - a[0]); let d = ''; for (let i = 0; i <= 40; i++) { const t = 15 + (l - 30) * i / 40, o = 3.4 * Math.sin(i / 40 * Math.PI * 8); d += (i ? 'L' : 'M') + (a[0] + t * Math.cos(g) - o * Math.sin(g)).toFixed(1) + ' ' + (a[1] + t * Math.sin(g) + o * Math.cos(g)).toFixed(1); } return sm(D(d, 0, '#FFD21A', 2), '1;.45;1', 1.1); };
    return cel(C(80, 57, 50, c, ' fill-opacity=".16"' + st(c, 2.4)) + res(p[0], p[1]) + res(p[1], p[2]) + res(p[2], p[0]) + p.map((q, i) => { const u = Q[i] === 'u'; return at(q[0], q[1], 15, u ? 'P' : 'N') + T(q[0], q[1] + 1, Q[i], 15) + T(q[0], q[1] + 10.5, u ? '+2/3' : '−1/3', 8); }).join('') + T(143, 24, k ? '0' : '+1', 17, c), N[k]);
  };
  LAM.quarksn.rejilla = 2;

  LAM.nuclidolee = N => {
    const H = 300; let s = R(20, 52, 232, 166, 18, '#1A2250', st('#C6E000', 3)) + T(136, 170, 'E', 96) + T(84, 112, 'A', 28, cA) + T(84, 184, 'Z', 28, cZ) + T(190, 112, 'q', 28, cQ) + T(190, 184, 'N', 28, cN);
    s += R(276, 52, 148, 166, 18, '#0E1433', st('#3C4C8F', 2)) + T(350, 76, 'sodio', 14, GR) + nota(348, 124, 38, 'Na', '23', '11', '1+', '12') + D('M290 146H410', 0, '#3C4C8F', 2) + [['p⁺', '11', cZ], ['n⁰', '23 − 11 = 12', cN], ['e⁻', '11 − 1 = 10', cE]].map((r, i) => izq(292, 167 + i * 20, r[0], 14, r[2]) + izq(322, 167 + i * 20, r[1], 14)).join('');
    return lam(s + L(N, 0, 136, 278, 136, 174) + L(N, 1, 78, 244, 84, 190) + L(N, 2, 222, 244, 190, 190) + L(N, 3, 78, 24, 84, 88) + L(N, 4, 214, 24, 190, 88), H, 'Cómo se lee un núclido');
  };

  LAM.ionespar = (N, _, k) => {
    const d = [['Ar', '40', '18', '', 22, 'X'], ['Ca', '40', '20', '2+', 20, 'P'], ['Cl', '35', '17', '1−', 18, 'Cl']][k], O = [49, 55];
    const s = [2, 8, 8].map((n, i) => C(O[0], O[1], 18 + i * 13, 'none', st('#5E6E9E', 1.4)) + G(`translate(${O[0]} ${O[1]})`, gira(Array.from({ length: n }, (_, j) => G(`rotate(${j * 360 / n + i * 20})`, ele(18 + i * 13, 0, 3.2))).join(''), 6 + i * 3))).join('') + at(O[0], O[1], 12, d[5], d[2] + 'p', 10);
    const m = k === 1 ? mueve(ele(0, 0, 4), '79 28;98 8', 1.6) + mueve(ele(0, 0, 4), '83 78;100 100', 1.6, .5) : k === 2 ? mueve(ele(0, 0, 4), '100 8;79 26', 1.6) : '';
    return cel(s + m + nota(126, 42, 21, d[0], d[1], d[2], d[3]) + [['p⁺', d[2], cZ], ['n⁰', d[4], cN]].map((r, i) => izq(116, 60 + i * 14, r[0], 11, r[2]) + izq(136, 60 + i * 14, r[1], 11)).join('') + R(111, 79, 46, 18, 6, cE) + izq(116, 92, 'e⁻', 11, '#10142A') + izq(136, 92, '18', 11, '#10142A'), N[k]);
  };
  LAM.ionespar.rejilla = 3;

  LAM.nucleido = N => {
    const H = 300; let s = R(30, 60, 170, 170, 18, '#1A2250', st('#C6E000', 3)) + T(120, 172, 'Na', 74) + T(62, 108, '23', 28, '#FFC93C') + T(62, 206, '11', 28, '#5CC8FF') + T(180, 106, '1+', 24, '#FF8FBE');
    const X = 326, Y = 148; s += [42, 68, 94].map((r, i) => C(X, Y, r, 'none', st('#5E6E9E', i === 2 ? 1.4 : 2, 0) + (i === 2 ? ' stroke-dasharray="4 6"' : ''))).join('') + G(`translate(${X} ${Y})`, gira([0, 180].map(a => G(`rotate(${a})`, ele(42, 0, 5))).join(''), 5) + gira(Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45})`, ele(68, 0, 5))).join(''), 9));
    s += nub(23, 41).map((p, i) => { const r = 21 * Math.sqrt((i + .5) / 23), a = i * 2.4; return at(+(X + r * Math.cos(a)).toFixed(1), +(Y + r * Math.sin(a)).toFixed(1), 6, i % 2 ? 'O' : 'M'); }).join('') + mueve(ele(0, 0, 5), `${X + 66} ${Y - 66};${X + 100} ${Y - 120}`, 2.4);
    return lam(s + L(N, 0, 96, 28, 62, 86) + L(N, 1, 96, 262, 62, 210) + L(N, 2, 250, 28, 184, 90) + L(N, 3, 250, 276, 318, 158) + L(N, 4, 372, 262, 370, 200), H, 'Notación de un ion: sodio');
  };

  LAM.ionforma = (N, _, k) => {
    const cap = [[2, 8, 1], [2, 8], [2, 8, 8]][k], c = [0, '#FFD21A', '#8BE04E'][k];
    return cel(G('translate(80 57)', cap.map((n, i) => C(0, 0, 18 + i * 14, 'none', st('#5E6E9E', 1.5)) + gira(Array.from({ length: n }, (_, j) => G(`rotate(${j * 360 / n + i * 20})`, ele(18 + i * 14, 0, 3.4))).join(''), 5 + i * 3)).join('') + at(0, 0, 12, k === 2 ? 'Cl' : 'Na', k === 2 ? '17p' : '11p', 10)) + (k === 1 ? mueve(ele(0, 0, 4.4), '104 34;34 12', 1.8) + T(24, 26, '−1 e⁻', 12, '#FF8FBE') : k === 2 ? mueve(ele(0, 0, 4.4), '12 10;44 30', 1.8) + T(22, 34, '+1 e⁻', 12, '#8BE04E') : '') + T(132, 102, ['Na', 'Na¹⁺', 'Cl¹⁻'][k], 15, c || '#fff'), N[k]);
  };
  LAM.ionforma.rejilla = 3;

  LAM.isotopos = (N, _, k) => cel(G('translate(80 52)', C(0, 0, 40, 'none', st('#5E6E9E', 1.8)) + gira(ele(40, 0, 5), 3) + [[at(0, 0, 11, 'O', '+', 16)], [at(-8, 0, 11, 'O', '+', 16), at(9, 2, 11, 'M', 'n', 12)], [at(-9, 5, 11, 'O', '+', 16), at(10, 5, 11, 'M', 'n', 12), at(0, -10, 11, 'M', 'n', 12)]][k].join('')) + T(128, 100, ['¹H', '²H', '³H'][k], 18, AM), N[k]);
  LAM.isotopos.rejilla = 3;

  LAM.ondapartes = N => {
    const H = 270, Y = 140, o = (x0, n, a) => { let d = `M${x0} ${Y}`; for (let i = 0; i < n; i++) d += `q45 ${i % 2 ? a * 2 : -a * 2} 90 0`; return d; };
    const s = D(`M16 ${Y}H424`, 0, '#8794AE', 1.8, ' stroke-dasharray="6 5"') + `<g>${D(o(-155, 8, 52), 0, OS, 9) + D(o(-155, 8, 52), 0, '#C6E000', 5)}</g>` + D('M70 60V46M250 60V46M74 52H246M80 46L72 52L80 58M240 46L248 52L240 58', 0, '#FFC93C', 2.8) + D(`M340 ${Y - 4}V${Y + 48}M335 ${Y + 2}L340 ${Y - 6}L345 ${Y + 2}M335 ${Y + 42}L340 ${Y + 50}L345 ${Y + 42}`, 0, '#FF8FBE', 2.8) + meFl(o(-155, 8, 52), meBri('#fff'), 7) + meF(352, 34, 420, 34, '#5CC8FF', 3.6) + T(386, 24, 'c', 16, '#5CC8FF');
    return lam(s + L(N, 0, 160, 26, 160, 52) + L(N, 1, 60, 218, 70, 92) + L(N, 2, 180, 236, 160, 189) + L(N, 3, 382, 206, 340, 170), H, 'Partes de una onda');
  };

  LAM.espectro = N => {
    const H = 410, W = [92, 60, 40, 24, 16, 10, 6], c = ['#FF6B5E', '#FF9F5A', '#FFC93C', '#fff', '#C9A6FF', '#8FA8FF', '#5CC8FF'], l = ['km – m', '1 m – 1 mm', '1 mm – 700 nm', '700 – 400 nm', '400 – 10 nm', '10 – 0,01 nm', '< 0,01 nm'];
    let s = `<defs><linearGradient id="qVis" gradientUnits="userSpaceOnUse" x1="168" y1="0" x2="318" y2="0">${['#FF2A1A', '#FF8A00', '#FFE600', '#28D228', '#1C9BFF', '#7A2AF0'].map((x, i) => `<stop offset="${i / 5}" stop-color="${x}"/>`).join('')}</linearGradient></defs>`;
    s += W.map((w, i) => { const y = 50 + i * 48; let d = `M168 ${y}`; const n = Math.round(150 / (w / 2)); for (let j = 0; j < n; j++) d += `q${(75 / n).toFixed(2)} ${j % 2 ? 26 : -26} ${(150 / n).toFixed(2)} 0`; return R(8, y - 21, 424, 42, 10, i % 2 ? '#161E46' : '#1A2250') + D(d, 0, i === 3 ? 'url(#qVis)' : c[i], 3) + meFl(`M168 ${y}H318`, meBri(c[i]), 2) + T(376, y + 5, l[i], 12, GR) + num1(N, i, y, c[i]); }).join('');
    s += T(243, 20, 'longitud de onda λ', 12, '#FFC93C') + meF(60, 390, 380, 390, '#FF8FBE', 5) + T(220, 380, 'más frecuencia y más energía', 13, '#FF8FBE');
    return lam(s, H, 'Espectro electromagnético');
    function num1(N, i, y, c) { return C(26, y, 11, c, st(OS, 1.5)) + T(26, y + 5, i + 1, 13, '#10142A') + izq(43, y + 5, N[i], 14); }
  };

  LAM.saltoelec = (N, _, k) => cel(G('translate(62 55)', [16, 30, 46].map((r, i) => C(0, 0, r, 'none', st(['#FFD21A', '#8BE04E', '#5CC8FF'][i], 1.8)) + R(-10, r - 6, 20, 11, 5, NOCHE) + T(0, r + 3, 'n=' + (i + 1), 8, '#fff')).join('') + at(0, 0, 8, 'O', '+', 12) + (k ? mueve(ele(0, 0, 5), '46 0;46 0;16 0;16 0', 2.6) : mueve(ele(0, 0, 5), '16 0;16 0;46 0;46 0', 2.6))) + D(k ? 'M106 55q5 -9 10 0t10 0t10 0t10 0' : 'M152 55q-5 -9 -10 0t-10 0t-10 0t-8 0', 0, '#FFC93C', 2.8) + punta(k ? 152 : 112, 55, k ? 0 : 180, '#FFC93C') + T(132, 40, 'h·f', 14, '#FFC93C'), N[k]);
  LAM.saltoelec.rejilla = 2;
})();
