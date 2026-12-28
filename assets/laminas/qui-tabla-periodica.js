/* Láminas de Química · Tabla periódica (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, svg, recorta, meCel, meF, meFl, meBri, punta } = window.MCLamKit;
  const OS = '#0A0D20', NOCHE = '#141B3E', AM = '#FFD21A', VE = '#8BE04E', CE = '#5CC8FF', RS = '#FF8FBE', NJ = '#FF9F5A', VI = '#C9A6FF', GR = '#AEB9D6';
  // Átomos: color fijo por elemento (C gris, H blanco, O rojo, N azul, Cl verde, S amarillo, Na morado, M metal)
  const EL = { H: ['#fff', '#DCE5F2', '#8794AE'], O: ['#FF9A90', '#E8392E', '#7A0E0A'], C: ['#9AA3B8', '#525B73', '#1B2030'], N: ['#A9C1FF', '#3F6BE8', '#142A6E'], Cl: ['#CFF7A6', '#5FC22A', '#1F5A0C'], S: ['#FFF3A6', '#F2C21A', '#7A5A08'], Na: ['#E2C4FF', '#9B5BE8', '#43197E'], M: ['#F2F6FB', '#9FB0C6', '#47546A'], P: ['#FFD5A8', '#F08A2A', '#7A3A08'], X: ['#A6F1FF', '#22B8D6', '#0B4E63'], Y: ['#FFC6DE', '#F0559A', '#7A1646'], Cu: ['#FFCBA0', '#D9733A', '#6E2E0E'], Au: ['#FFF0A0', '#F0B81A', '#8A5A00'] };
  const qD = '<defs>' + Object.keys(EL).map(k => `<radialGradient id="q${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${EL[k][0]}"/><stop offset=".5" stop-color="${EL[k][1]}"/><stop offset="1" stop-color="${EL[k][2]}"/></radialGradient>`).join('') + '<linearGradient id="qAg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD6FF"/><stop offset="1" stop-color="#1C6FC4"/></linearGradient><linearGradient id="qFu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF4B1F"/><stop offset=".6" stop-color="#FFA51F"/><stop offset="1" stop-color="#FFE66B"/></linearGradient></defs>';
  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 2}"`;
  const at = (x, y, r, e, t, z) => C(x, y, r, `url(#q${e})`, st(EL[e][2], 1)) + (t ? T(x, y + (z || r * .9) * .36, t, z || r * .9, /^(H|S|Cl|M|Au|P|X)$/.test(e) ? '#10142A' : '#fff') : '');
  const ele = (x, y, r) => C(x, y, r || 5, '#5CC8FF', st('#0B3A5E', 1.4)) + D(`M${x - (r || 5) * .5} ${y}h${r || 5}`, 0, '#062338', 1.6);
  const gira = (h, t, i) => `<g>${h}<animateTransform attributeName="transform" type="rotate" from="${i ? 360 : 0}" to="${i ? 0 : 360}" dur="${t || 6}s" repeatCount="indefinite"/></g>`;
  const mueve = (h, v, t, b) => `<g${/^0 0/.test(v) ? '' : ` transform="translate(${v.split(';')[0]})"`}>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const sm = (h, v, t, a, b) => `<g>${h}<animate attributeName="${a || 'opacity'}" values="${v}" dur="${t || 2}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  // Trazo fino: líneas y letras más delgadas; las letras propias del dibujo, un poco más chicas (los rótulos L no cambian de tamaño)
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .62).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"');
  const chico = h => h.replace(/font-size="([\d.]+)"/g, (_, n) => `font-size="${+(n > 60 ? n * .72 : n > 11 ? n * .86 : +n).toFixed(1)}"`);
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + fino(chico(s)), w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + fino(s), H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const { escena, tira } = window.MCHistU;
  const conD = h => h.replace('<defs>', qD.replace('</defs>', ''));   // las bolas usan los degradados de qD
  const tiraF = (n, f) => tira(n, () => f().map(h => conD(fino(chico(h)))));
  const N1 = '#141B3E', N2 = '#26306A', CS = ['#FFC93C', '#5CC8FF', '#8BE04E', '#FF8FBE'], NO = '#FF5F6E', SI = '#8BE04E';   // color fijo de s, p, d y f
  const esc3 = (d, h) => escena(d, N1, N2, h);
  // Flechas sueltas de electrones: u = 1 hacia arriba (+½), −1 hacia abajo (−½)
  const fle = (x, y, h, u) => { const c = u > 0 ? '#FFC93C' : '#5CC8FF', a = u > 0 ? y - h / 2 : y + h / 2, b = u > 0 ? y + h / 2 : y - h / 2, k = h * .24 * u; return D(`M${x} ${b}V${a}M${(x - h * .2).toFixed(1)} ${(a + k).toFixed(1)}L${x} ${a}L${(x + h * .2).toFixed(1)} ${(a + k).toFixed(1)}`, 0, c, 3); };
  const caja = (x, y, w, c, q) => R(x, y, w, w, 4, '#1A2250', st(c || '#7F8FCB', 1.6) + (q || ''));
  const bien = (x, y, k) => C(x, y, 9 * (k || 1), SI) + D(`M${x - 4} ${y}l3 3.500l5.500 -7`, 0, '#10142A', 3), mal = (x, y, k) => C(x, y, 9 * (k || 1), NO) + D(`M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7`, 0, '#fff', 3);
  // Subnivel escrito con su exponente
  const sub = (x, y, n, l, e, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || CS['spdf'.indexOf(l)]}">${n}${l}<tspan dy="${-z * .4}" font-size="${(z * .68).toFixed(1)}">${e}</tspan></text>`;
  const arco = (x, y, r, m, c, w, q) => { const a = Math.min(1.15, Math.asin(Math.min(1, m / r))); return D(`M${(x + r * Math.cos(a)).toFixed(1)} ${(y - r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`, 0, c, w, q); };
  const elA = (x, y, r, m, t, b) => { const a = Math.min(1.1, Math.asin(Math.min(1, m / r))) * .9, p = s => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + s * r * Math.sin(a)).toFixed(1)}`; return meFl(`M${p(-1)}A${r} ${r} 0 0 1 ${p(1)}A${r} ${r} 0 0 0 ${p(-1)}`, ele(0, 0, 5), t, b); };
  // Átomo de capas: n = electrones por capa, r = radios, col = color de los electrones de cada capa
  const capas = (x, y, z, n, r, col, e) => r.map((q, i) => C(x, y, q, 'none', st('#8FA3D9', 1.8)) + G(`translate(${x} ${y})`, gira(Array.from({ length: n[i] }, (_, j) => { const a = j / n[i] * 6.2832; return C(+(q * Math.cos(a)).toFixed(1), +(q * Math.sin(a)).toFixed(1), e || 4, (col || [])[i] || '#5CC8FF', st('#0B3A5E', 1)); }).join(''), 14 + i * 5, i % 2))).join('') + at(x, y, Math.min(14, r[0] * .6), 'O', z, Math.min(12, r[0] * .5));
  const ejes = (x, y, w, h, nx, ny, z, m) => Array.from({ length: 4 }, (_, i) => D(`M${x} ${y - h * (i + 1) / 5}H${x + w}`, 0, 'rgba(255,255,255,.1)', 1.2) + D(`M${x + w * (i + 1) / 5} ${y}V${y - h}`, 0, 'rgba(255,255,255,.1)', 1.2)).join('') + D(`M${x} ${y - h - 8}V${y}H${x + w + 8}M${x - 5} ${y - h - 1}L${x} ${y - h - 9}L${x + 5} ${y - h - 1}M${x + w + 1} ${y - 5}L${x + w + 9} ${y}L${x + w + 1} ${y + 5}`, 0, '#8FA3D9', 2.6) + T(x + w / 2, y + (z || 13) + 8, nx, z || 13, GR) + `<text transform="translate(${x - (m || 12)} ${y - h / 2}) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 13}" fill="${GR}">${ny}</text>`;
  const TB = ['H . . . . . . . . . . . . . . . . He', 'Li Be . . . . . . . . . . B C N O F Ne', 'Na Mg . . . . . . . . . . Al Si P S Cl Ar', 'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr', 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe', 'Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn', 'Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'].map(f => f.split(' '));
  const LN = 'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' '), AC = 'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
  const tabla = (x, y, a, col, f) => { const g = (t, i, j, c) => R((x + i * a).toFixed(1), (y + j * a).toFixed(1), a - 1.6, a - 1.6, 3, c, st(OS, .8)) + (a > 15 ? T((x + i * a + a / 2 - .8).toFixed(1), (y + j * a + a / 2 + 2.6).toFixed(1), t, 8.6, '#10142A') : ''); let s = ''; TB.forEach((r, j) => r.forEach((t, i) => { if (t !== '.') s += g(t, i, j, col(t, i, j)); })); if (f) [LN, AC].forEach((r, j) => r.forEach((t, i) => { s += g(t, i + 3, j + 7.5, col(t, i, 7 + j)); })); return s; };
  const NM = 'H He C N O F Ne P S Cl Ar Se Br Kr I Xe At Rn Ts Og'.split(' ');
  const op1 = p => meFl('M' + p.slice(0, 7).join('L') + 'L' + p[7], C(0, 0, 7, '#fff', ' fill-opacity=".55"'), 6);
  const S4 = ['#FFC93C', '#8BE04E', '#5CC8FF', '#FF8FBE'];   // color de los bloques s, d, p y f
  const eti = (x, y, t, c, w) => R(x - (w || t.length * 8 + 16) / 2, y - 12, w || t.length * 8 + 16, 24, 8, '#1A2250', st(c, 2)) + T(x, y + 5, t, 14, '#fff');
  // Contorno de la tabla: a = lado de una casilla
  const sil = (x, y, a, f, c, w) => D(`M${x} ${y}h${a}v${a}h${a}v${2 * a}h${10 * a}v${-2 * a}h${5 * a}v${-a}h${a}v${7 * a}h${-18 * a}Z`, f || '#1A2250', c || '#8FA3D9', w || 2, ' data-papel="#DCE4F8"');
  const cor = (x, y, h, s) => D(`M${x + 8 * s} ${y}H${x}V${y + h}H${x + 8 * s}`, 0, '#fff', 2.4);
  // Letra con superíndice de carga
  const ion = (x, y, t, q, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || '#fff'}">${t}<tspan dy="${-z * .4}" font-size="${(z * .68).toFixed(1)}">${q}</tspan></text>`;

  // ===== Historia =====
  const cara = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, D('M-20 -10L-21 -30L-8 -20H8L21 -30L20 -10Q22 16 0 20Q-22 16 -20 -10Z', '#E8923A', OS, 2) + D('M0 -20V-12M-7 -19V-13M7 -19V-13', 0, '#7A3A08', 3) + sm(E(-8, -4, 3.4, 5, '#D8F7A0', st(OS, 1.4)) + E(8, -4, 3.4, 5, '#D8F7A0', st(OS, 1.4)) + E(-8, -4, 1.200, 4, OS) + E(8, -4, 1.200, 4, OS), '1;1;.1;1;1', 4) + D('M-3 5H3L0 8Z', '#FF8FA8', OS, 1.2) + D('M0 8Q-5 13 -8 9M0 8Q5 13 8 9M-12 6H-28M-12 9L-27 13M12 6H28M12 9L27 13', 0, OS, 1.6));
  LAM.porclasif = (N, _, k) => cel([
    () => cara(80, 58, 1.35),
    () => G('translate(80 54)', D('M-6 10Q-30 20 -50 40L-26 34L-22 42Q-6 34 8 24Z', '#7A5A3A', OS, 2) + D('M-14 6Q-10 -18 16 -20Q34 -18 32 0Q24 26 -2 26Q-16 22 -14 6Z', '#A9794A', OS, 2) + C(24, -20, 13, '#fff', st(OS, 2)) + C(28, -23, 2.4, OS) + D('M36 -24Q50 -22 46 -12Q42 -16 35 -15Z', '#FFC93C', OS, 1.8) + D('M2 26V40M12 25V40M-3 41H6M8 41H17', 0, '#FFC93C', 3.4) + `<g>${D('M-8 0Q-34 -34 -50 -26Q-46 -8 -26 8Q-10 16 4 10Z', '#5E4028', OS, 2)}<animateTransform attributeName="transform" type="rotate" values="0 0 4;24 0 4;0 0 4" dur="1.6s" repeatCount="indefinite"/></g>`),
    () => G('translate(80 58)', mueve(D('M-58 24C-40 4 -30 40 -12 24S14 4 26 -6Q36 -16 46 -16', 0, OS, 17) + D('M-58 24C-40 4 -30 40 -12 24S14 4 26 -6Q36 -16 46 -16', 0, '#5FC22A', 13) + D('M-58 24C-40 4 -30 40 -12 24S14 4 26 -6Q36 -16 46 -16', 0, '#D9F7A8', 5, ' stroke-dasharray="2 11"') + E(50, -17, 11, 8.500, '#5FC22A', st(OS, 2)) + C(53, -20, 2, OS) + sm(D('M61 -16H70L75 -20M70 -16L75 -12', 0, '#FF5F6E', 2), '1;0;1', 1.4), '-3 0;3 0;-3 0', 2.4))][k](), N[k]);
  LAM.porclasif.rejilla = 3;

  tiraF('berzprout', () => [
    esc3('Berzelius: el metal pierde electrones y el no metal los gana', at(58, 58, 26, 'Na', 'Na', 20) + at(182, 58, 26, 'Cl', 'Cl', 20) + meFl('M84 46Q120 14 156 46', ele(0, 0, 7), 2.6) + meF(92, 72, 148, 72, '#5CC8FF', 3) + T(58, 108, 'electropositivo', 14, '#fff') + T(182, 108, 'electronegativo', 14, '#fff')),
    esc3('Prout: los elementos se formarían con hidrógeno', [0, 1, 2].map(i => mueve(at(34 + i * 34, 60, 14, 'H', 'H', 15), `0 0;${8 - i * 4} 0;0 0`, 2.4) + (i < 2 ? T(51 + i * 34, 66, '+', 18, '#fff') : '')).join('') + meF(126, 60, 156, 60, AM, 4) + at(192, 60, 24, 'Y', 'Li', 20) + T(70, 110, 'hidrógeno', 14, '#fff') + T(192, 110, 'otro elemento', 14, '#fff'))]);

  LAM.triadas = N => {
    const H = 236, d = [['Li', 7, 78, 24, 'Y'], ['Na', 23, 220, 31, 'Na'], ['K', 39, 362, 38, 'P']];
    return lam(d.map(p => at(p[2], 78, p[3], p[4], p[0], p[3] * .8) + eti(p[2], 146, String(p[1]), p[2] === 220 ? AM : '#8FA3D9', 54)).join('') + D('M78 160V190H200M362 160V190H240', 0, NJ, 2.6) + meF(220, 190, 220, 162, NJ, 4) + sm(R(192, 133, 56, 26, 9, 'none', st(AM, 3)), '1;.1;1', 1.8) + T(220, 220, '(7 + 39) ÷ 2 = 23', 18, '#fff') + L(N, 0, 60, 22, 70, 58) + L(N, 1, 220, 22, 220, 48) + L(N, 2, 376, 22, 368, 42), H, 'Tríada de litio, sodio y potasio');
  };

  LAM.telurico = N => {
    const H = 338, X = 220, a = 92, b = 20, y0 = 296, paso = 66, p = t => [X + a * Math.cos(t), y0 - t / 6.2832 * paso - b * Math.sin(-t) * -1 + b * Math.sin(t) * 2];
    const pt = t => { const q = [X + a * Math.sin(t), y0 - 22 - t / 6.2832 * paso + b * Math.cos(t)]; return q; };
    const tr = (u, v) => 'M' + Array.from({ length: 33 }, (_, i) => pt(u + (v - u) * i / 32).map(z => z.toFixed(1)).join(' ')).join('L');
    let at0 = '', fr = ''; for (let i = 0; i < 4; i++) { const m = i * 6.2832; at0 += i ? D(tr(m - 4.7124, m - 1.5708), 0, '#54639A', 2.4, ' stroke-dasharray="5 5"') : ''; fr += D(tr(m - 1.5708 < 0 ? 0 : m - 1.5708, Math.min(m + 1.5708, 6.2832 * 3 + 1.2)), 0, AM, 3.4); }
    const g = [['Li', 7, 'Y'], ['Na', 23, 'Na'], ['K', 39, 'P']], o = [['Be', 9, .75], ['Mg', 24, .75], ['O', 16, -.85], ['S', 32, -.85]];
    const cil = D(`M${X - a} 46V288A${a} ${b} 0 0 0 ${X + a} 288V46`, '#22306E', '#8FA3D9', 2.4, ' data-papel="#DCE4F8"') + E(X, 46, a, b, '#33438C', st('#8FA3D9', 2.4) + ' data-papel="#EDF1FC"');
    const e = (t, m, th, c) => { const q = pt(th); return at(q[0], q[1], 15, c, t, 15) + T(q[0] + (th % 6.2832 > 0 && th % 6.2832 < 1 ? 1 : 25), q[1] + (th % 6.2832 > 0 && th % 6.2832 < 1 ? 28 : 15), m, 13, '#fff'); };
    return lam(cil + at0 + fr + D(`M${X} 62V312`, 0, RS, 3, ' stroke-dasharray="7 5"') + meFl(tr(0, 6.2832 * 3), C(0, 0, 6, '#fff', st(OS, 1.4)), 9) + g.map((q, i) => e(q[0], q[1], i * 6.2832, q[2])).join('') + o.map((q, i) => e(q[0], q[1], (i % 2 + (q[2] < 0 ? 1 : 0)) * 6.2832 + q[2], q[2] > 0 ? 'X' : 'O')).join('') + L(N, 0, 70, 48, X - a, 74) + L(N, 1, 66, 176, X - 88, 188) + L(N, 2, 376, 26, X, 62), H, 'Caracol o tornillo telúrico de Chancourtois');
  };

  LAM.octavas = N => {
    const H = 226, f = [['Li', 7], ['Be', 9], ['B', 11], ['C', 12], ['N', 14], ['O', 16], ['F', 19], ['Na', 23], ['Mg', 24], ['Al', 27], ['Si', 28], ['P', 31], ['S', 32], ['Cl', '35,5']], X = i => 60 + (i % 7) * 53.5, Y = i => i < 7 ? 66 : 146;
    return lam(f.map((q, i) => { const e = i % 7 === 0; return R(X(i) - 23, Y(i) - 24, 46, 50, 8, e ? AM : '#1A2250', st(e ? OS : '#8FA3D9', 1.8)) + T(X(i), Y(i) - 1, q[0], 18, e ? '#10142A' : '#fff') + T(X(i), Y(i) + 17, q[1], 13.5, e ? '#10142A' : GR) + C(X(i) + 20, Y(i) - 24, 9, '#5C2D91') + T(X(i) + 20, Y(i) - 20, i + 1, 11.5, '#fff'); }).join('') + meF(60, 94, 60, 118, NJ, 4) + op1(f.map((_, i) => `${X(i)} ${Y(i)}`)) + L(N, 0, 130, 22, 114, 42) + L(N, 1, 330, 204, 328, 172) + L(N, 2, 74, 204, 60, 172), H, 'Octavas de Newlands: dos series de siete elementos');
  };

  LAM.volmeyer = N => {
    const H = 292, v = [[3, 13.1, 'Li'], [4, 4.9], [5, 4.6], [6, 5.3], [11, 23.7, 'Na'], [12, 14], [13, 10], [14, 12.1], [15, 17], [16, 15.5], [19, 45.3, 'K'], [20, 29.9], [21, 15], [22, 10.6], [23, 8.8], [24, 7.2], [26, 7.1], [28, 6.6], [29, 7.1], [30, 9.2], [31, 11.8], [32, 13.6], [33, 13.1], [34, 16.5], [37, 55.9, 'Rb'], [38, 33.7], [39, 19.8], [40, 14.1]], X = z => 58 + z * 8.7, Y = q => 238 - q * 3.3, d = 'M' + v.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L');
    return lam(ejes(58, 238, 356, 196, 'Masa atómica (creciente)', 'Volumen atómico', 14, 16) + D(d, 0, '#8FA3D9', 3) + v.map(p => C(X(p[0]).toFixed(1), Y(p[1]).toFixed(1), p[2] ? 7 : 4, p[2] ? NJ : '#5CC8FF', st(OS, 1.2)) + (p[2] ? T(X(p[0]) + (p[0] === 37 ? 20 : -16), Y(p[1]) + 4, p[2], 15, NJ) : '')).join('') + meFl(d, meBri('#fff'), 9) + L(N, 0, 214, 40, X(37) - 6, Y(55.9) - 2) + L(N, 1, 304, 120, X(28), Y(6.6) - 3), H, 'Curva del volumen atómico de Meyer');
  };

  LAM.tablacorta = N => {
    const F = ['H', 'Li Be B C N O F', 'Na Mg Al Si P S Cl', 'K Ca eka-B Ti V Cr Mn Fe Co Ni', 'Cu Zn eka-Al eka-Si As Se Br', 'Rb Sr Y Zr Nb Mo ? Ru Rh Pd', 'Ag Cd In Sn Sb Te I'].map(f => f.split(' ')), H = 330, X = i => 40 + i * 39, Y = j => 58 + j * 33;
    let s = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].map((t, i) => T(X(i) + 18, 50, t, 14, AM)).join('') + T(X(8) + 18, 50, 'VIII', 14, AM);
    F.forEach((f, j) => { s += T(22, Y(j) + 21, j + 1, 14, '#5CC8FF'); f.forEach((t, i) => { const e = /eka|\?/.test(t); s += R(X(i), Y(j), 36, 30, 5, e ? '#141B3E' : '#D5DEF6', st(e ? RS : OS, e ? 2.4 : 1) + (e ? ' stroke-dasharray="4 3"' : '')) + (e ? sm(T(X(i) + 18, Y(j) + 20, t === '?' ? '?' : t.replace('eka-', 'E-'), t === '?' ? 17 : 13, RS), '1;.35;1', 1.8) : T(X(i) + 18, Y(j) + 21, t, 15, '#10142A')); }); });
    return lam(s + L(N, 0, 130, 20, 134, 40) + L(N, 1, 68, 308, 22, 282) + L(N, 2, 376, 206, X(6) + 34, Y(5) + 4), H, 'Tabla corta de Mendeléiev con espacios vacíos');
  };

  // Onda de rayos X: sale de (x, y), gira g grados y mide n ondas; el brillo la recorre
  const onda = (x, y, g, n, c) => { const d = 'M0 0' + 'q6 5 0 10t0 10'.repeat(n); return G(`translate(${x} ${y}) rotate(${g})`, D(d, 0, c || '#A97BFF', 2.6) + D(d, 0, '#fff', 2.2, ` stroke-dasharray="12 ${n * 23 - 12}"><animate attributeName="stroke-dashoffset" values="${n * 23};0" dur="1.3s" repeatCount="indefinite"/></path><path d="M0 0"`)); };
  const mD = '<defs><linearGradient id="mVi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEBFF" stop-opacity=".42"/><stop offset=".3" stop-color="#8FB4F0" stop-opacity=".12"/><stop offset="1" stop-color="#8FB4F0" stop-opacity=".3"/></linearGradient><linearGradient id="mMe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F9FF"/><stop offset=".45" stop-color="#A9B6CF"/><stop offset="1" stop-color="#56637F"/></linearGradient><linearGradient id="mCu" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFC79A"/><stop offset=".4" stop-color="#DB7A3E"/><stop offset="1" stop-color="#7E3512"/></linearGradient><radialGradient id="mGo"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".4" stop-color="#FFB53A" stop-opacity=".75"/><stop offset="1" stop-color="#FF7A1F" stop-opacity="0"/></radialGradient></defs>';
  LAM.moseleyrx = N => {
    const H = 326, y = 130, fx = 254;
    const cable = (d, c) => D(d, 0, '#0A0D20', 7) + D(d, 0, c, 4) + D(d, 0, '#fff', 2.4, ' stroke-dasharray="3 15"><animate attributeName="stroke-dashoffset" values="18;0" dur=".9s" repeatCount="indefinite"/></path><path d="M0 0"');
    const tubo = `M34 ${y - 17}H108C128 ${y - 17} 142 ${y - 66} 220 ${y - 66}S312 ${y - 17} 332 ${y - 17}H406V${y + 17}H332C312 ${y + 17} 298 ${y + 66} 220 ${y + 66}S128 ${y + 17} 108 ${y + 17}H34Z`;
    return lam(mD + cable(`M22 ${y}H12V262H28`, '#4AA8E8') + cable(`M418 ${y}H428V312H122V284`, '#F0645A') +
      R(26, 236, 118, 50, 8, '#2A3566', st('#8FA3D9', 2) + ' data-papel="#DCE4F8"') + T(85, 257, 'fuente de', 13.5, '#fff') + T(85, 274, 'alto voltaje', 13.5, '#fff') +
      D(tubo, 'url(#mVi)', '#B9D2F7', 3) + D(`M150 ${y - 38}Q174 ${y - 56} 216 ${y - 58}M44 ${y - 11}H100M344 ${y - 11}H398`, 0, '#fff', 3.4, ' stroke-opacity=".6"') +
      // cátodo: casquete, varilla y disco cóncavo
      R(18, y - 20, 20, 40, 4, 'url(#mMe)', st(OS, 1.6)) + R(36, y - 4, 96, 8, 3, 'url(#mMe)', st(OS, 1.2)) + D(`M130 ${y - 28}Q152 ${y} 130 ${y + 28}L122 ${y + 26}Q140 ${y} 122 ${y - 26}Z`, 'url(#mMe)', OS, 1.6) +
      // haz de electrones que converge en el metal
      D(`M134 ${y - 23}L${fx} ${y - 3}V${y + 3}L134 ${y + 23}Q148 ${y} 134 ${y - 23}Z`, '#5CC8FF', 0, 0, ' fill-opacity=".22"') + [-20, -10, 0, 10, 20].map((q, i) => [0, 1].map(b => meFl(`M140 ${y + q}L${fx - 3} ${y + q * .1}`, ele(0, 0, 5), 1.5, -(i * .31 + b * .75))).join('')).join('') +
      // ánodo: varilla, bloque y cara de metal
      R(286, y - 6, 122, 12, 3, 'url(#mMe)', st(OS, 1.2)) + R(402, y - 20, 20, 40, 4, 'url(#mMe)', st(OS, 1.6)) + D(`M${fx - 28} ${y - 28}L${fx + 28} ${y + 28}H${fx + 48}V${y - 28}Z`, 'url(#mCu)', '#4E1F08', 2) + D(`M${fx - 28} ${y - 28}L${fx + 28} ${y + 28}`, 0, '#FFE1C6', 4) + T(fx + 28, y - 4, 'Cu', 19, '#fff') +
      sm(C(fx, y, 21, 'url(#mGo)'), '1;.45;1', .7) +
      [24, 8, -8, -24].map(g => onda(fx - 3, y + 7, g, 6)).join('') +
      // placa fotográfica que se vela
      R(172, 266, 158, 18, 4, '#E9EDF7', st('#8FA3D9', 2)) + sm(R(204, 269, 94, 12, 3, '#3A2A5E'), '.9;.45;.9', 1.3) + T(251, 302, 'placa fotográfica', 13.5, '#fff') +
      C(32, 98, 10, '#5CC8FF', st(OS, 1.4)) + D('M27 98H37', 0, '#062338', 3) + C(408, 98, 10, '#FF7A6E', st(OS, 1.4)) + D('M403 98H413M408 93V103', 0, '#3A0806', 3) +
      L(N, 0, 64, 28, 131, y - 22) + L(N, 1, 188, 28, 186, y - 11) + L(N, 2, 352, 28, fx + 36, y - 24) + L(N, 3, 376, 222, 276, 208), H, 'Tubo de rayos X de Moseley: el cátodo lanza electrones contra el metal del ánodo y salen rayos X');
  };

  tiraF('moseleypasos', () => [
    esc3('Cambia el metal del ánodo con un carrito', D('M18 104H222', 0, '#8FA3D9', 4) + D('M18 110H222', 0, '#54639A', 2, ' stroke-dasharray="3 7"') + mueve(R(-94, 74, 188, 20, 4, '#3A4880', st('#8FA3D9', 1.6)) + [-72, 72].map(x => C(x, 98, 7, '#B9C4DE', st(OS, 1.6)) + C(x, 98, 2, OS)).join('') + ['Fe', 'Co', 'Ni', 'Cu', 'Zn'].map((t, i) => R(-88 + i * 36, 48, 32, 28, 4, ['#9FB0C6', '#8FA8E0', '#C9D2B8', '#E08A4A', '#B8C4D4'][i], st(OS, 1.6)) + T(-72 + i * 36, 67, t, 16, '#10142A')).join(''), '120 0;120 0;84 0;84 0;156 0;156 0;120 0', 7) + D('M112 6H128L122 46H118Z', '#5CC8FF', 0, 0, ' fill-opacity=".35"') + [0, .5].map(b => meFl('M120 8V44', ele(0, 0, 5), 1, -b)).join('') + izq(136, 24, 'electrones', 14, '#fff') + T(120, 129, 'carrito con metales', 14, '#fff')),
    esc3('Un cristal separa los rayos X y los envía a una placa', R(10, 14, 38, 34, 5, '#E08A4A', st('#4E1F08', 1.8)) + T(29, 37, 'Cu', 17, '#10142A') + G('translate(50 40)', onda(0, 0, -62, 3)) + D('M82 92L106 78L150 88L126 104Z', '#9FE3F5', '#2A7E99', 2) + D('M82 92L126 104V116L82 104ZM126 104L150 88V100L126 116Z', '#5BB8D6', '#2A7E99', 2) + onda(118, 86, -138, 3, '#A97BFF') + onda(122, 88, -122, 3, '#FF8FBE') + G('rotate(18 196 46)', R(188, 10, 14, 76, 3, '#E9EDF7', st('#8FA3D9', 1.8)) + sm(R(189, 32, 12, 4, 1, '#3A2A5E') + R(189, 52, 12, 4, 1, '#3A2A5E'), '1;.4;1', 1.3)) + T(60, 126, 'cristal', 14, '#fff') + T(200, 126, 'placa', 14, '#fff')),
    esc3('Las líneas se corren al aumentar el número atómico', [['Fe', 26, 1.94, 1.76], ['Co', 27, 1.79, 1.62], ['Ni', 28, 1.66, 1.5], ['Cu', 29, 1.54, 1.39], ['Zn', 30, 1.44, 1.3]].map((q, i) => { const y = 8 + i * 20, X = l => 82 + (1.98 - l) * 196; return T(24, y + 14, q[0], 15, AM) + T(52, y + 14, q[1], 14, '#fff') + R(74, y, 150, 17, 2, '#E9EDF7') + sm(R(X(q[2]).toFixed(1), y, 6, 17, 1, '#2A1C6E') + R(X(q[3]).toFixed(1), y, 3, 17, 1, '#7A5BC8'), '1;.45;1', 2.5, 0, i * .3); }).join('') + meF(80, 118, 218, 118, NJ, 4) + T(38, 124, 'sube Z', 14, NJ))]);

  LAM.rectamos = N => {
    const H = 268, d = [[13, 'Al'], [20, 'Ca'], [26, 'Fe'], [30, 'Zn'], [35, 'Br'], [42, 'Mo'], [47, 'Ag']], X = z => 62 + z * 6.900, Y = z => 220 - (z - 1) * 3.900;
    return lam(ejes(62, 220, 346, 188, 'Número atómico (Z)', '√ν', 15, 14) + D(`M${X(1)} ${Y(1)}L${X(49)} ${Y(49)}`, 0, SI, 3.4) + d.map(q => C(X(q[0]), Y(q[0]), 7, AM, st(OS, 1.4)) + T(X(q[0]) + 15, Y(q[0]) + 17, q[1], 15, '#fff')).join('') + meFl(`M${X(1)} ${Y(1)}L${X(49)} ${Y(49)}`, meBri('#fff'), 5) + L(N, 0, 176, 60, X(33), Y(33)), H, 'La raíz de la frecuencia crece en línea recta con Z');
  };

  // ===== Tabla actual =====
  const cb = (t, i, j) => j > 6 ? S4[3] : t === 'He' || i < 2 ? S4[0] : i > 11 ? S4[2] : S4[1];
  LAM.tpaq = N => {
    const H = 318, X = 26, Y = 52, a = 22.6;
    return lam(tabla(X, Y, a, cb, true) + Array.from({ length: 7 }, (_, j) => T(14, Y + j * a + 16, j + 1, 13, AM)).join('') + sm(R(X - 1, Y + 3 * a - 1, 18 * a + 1, a + .5, 4, 'none', st('#fff', 3)), '1;1;0;0;1', 5) + sm(R(X + 16 * a - 1.2, Y + a - 1, a + .8, 6 * a + .6, 4, 'none', st('#fff', 3)), '0;0;1;1;0', 5) + L(N, 0, 200, 86, 168, Y + 3 * a) + L(N, 1, 296, 24, X + 16.5 * a, Y + a) + L(N, 2, 210, 300, 210, Y + 9.4 * a), H, 'Tabla periódica actual');
  };

  LAM.natart = N => {
    const H = 214, X = z => 26 + (z - 1) * 3.32, y = 112;
    return lam(R(X(1), y - 14, X(92) - X(1), 28, 6, SI) + R(X(92) + 2, y - 14, X(118) - X(92), 28, 6, NJ) + [43, 61].map(z => sm(R(X(z) - 3, y - 20, 6, 40, 2, NJ, st(OS, 1.2)), '1;.35;1', 1.8)).join('') + [['H', 1], ['Tc', 43], ['Pm', 61], ['U', 92], ['Og', 118]].map(q => T(X(q[1]) + (q[1] === 92 ? -6 : 0), y + 40, q[0], 16, '#fff') + T(X(q[1]) + (q[1] === 92 ? -6 : 0), y + 57, q[1], 13.5, GR)).join('') + L(N, 0, 76, 40, X(18), y - 10) + L(N, 1, 216, 40, X(52), y - 26) + D(`M${X(43)} ${y - 21}V${y - 27}H${X(61)}V${y - 21}`, 0, NJ, 2.4) + L(N, 2, 360, 40, X(106), y - 10), H, 'Elementos naturales y artificiales según su número atómico');
  };

  LAM.estadosel = (N, _, k) => cel([
    () => R(46, 14, 68, 74, 8, 'rgba(150,190,255,.12)', st('#9FC0EA', 2.4)) + nub(11, 9).map((q, i) => mueve(C(0, 0, 4.6, ['#8BE04E', '#5CC8FF', '#FF8FBE'][i % 3], st(OS, 1)), Array.from({ length: 5 }, (_, j) => { const r = nub(5, i * 7 + 3)[j % 4]; return `${(54 + r[0] * 52).toFixed(1)} ${(22 + r[1] * 58).toFixed(1)}`; }).join(';'), 5 + i % 3)).join('') + T(80, 106, '11 gases', 14, '#fff'),
    () => [[50, '#B9C4DE', 'Hg'], [110, '#B5381E', 'Br']].map(q => D(`M${q[0] - 20} 26V80Q${q[0] - 20} 88 ${q[0] - 12} 88H${q[0] + 12}Q${q[0] + 20} 88 ${q[0] + 20} 80V26`, 'rgba(150,190,255,.1)', '#9FC0EA', 2.4) + `<path fill="${q[1]}" d="M${q[0] - 18} 50Q${q[0] - 9} 44 ${q[0]} 50T${q[0] + 18} 50V80Q${q[0] + 18} 86 ${q[0] + 12} 86H${q[0] - 12}Q${q[0] - 18} 86 ${q[0] - 18} 80Z"><animate attributeName="d" values="M${q[0] - 18} 50Q${q[0] - 9} 44 ${q[0]} 50T${q[0] + 18} 50V80Q${q[0] + 18} 86 ${q[0] + 12} 86H${q[0] - 12}Q${q[0] - 18} 86 ${q[0] - 18} 80Z;M${q[0] - 18} 50Q${q[0] - 9} 56 ${q[0]} 50T${q[0] + 18} 50V80Q${q[0] + 18} 86 ${q[0] + 12} 86H${q[0] - 12}Q${q[0] - 18} 86 ${q[0] - 18} 80Z;M${q[0] - 18} 50Q${q[0] - 9} 44 ${q[0]} 50T${q[0] + 18} 50V80Q${q[0] + 18} 86 ${q[0] + 12} 86H${q[0] - 12}Q${q[0] - 18} 86 ${q[0] - 18} 80Z" dur="2.4s" repeatCount="indefinite"/></path>` + T(q[0], 75, q[2], 16, q[2] === 'Hg' ? '#10142A' : '#fff')).join('') + T(80, 106, '2 líquidos', 14, '#fff'),
    () => D('M40 86L52 52H108L120 86Z', '#F0B81A', '#8A5A00', 2) + D('M52 52L60 44H116L108 52ZM108 52L116 44L128 78L120 86Z', '#FFE27A', '#8A5A00', 2) + T(80, 76, 'Au', 20, '#4A2E00') + sm(D('M66 24V36M60 30H72M112 26V34M108 30H116', 0, '#FFF6C8', 2.6), '1;.1;1', 1.6) + T(80, 106, '105 sólidos', 14, '#fff')][k](), N[k]);
  LAM.estadosel.rejilla = 3;

  LAM.periodosq = N => {
    const H = 300, n = [2, 8, 8, 18, 18, 32, 32], c = ['#5CC8FF', '#5CC8FF', '#5CC8FF', '#8BE04E', '#8BE04E', '#FF9F5A', '#FF9F5A'], Y = j => 14 + j * 40;
    return lam(n.map((q, j) => T(18, Y(j) + 21, j + 1, 17, AM) + Array.from({ length: q }, (_, i) => R(36 + i * 8.600, Y(j) + 3, 7.400, 25, 2, c[j], st(OS, .8))).join('') + `<g>${R(36, Y(j) + 1, 9, 29, 2, '#fff', ' fill-opacity=".75"')}<animateTransform attributeName="transform" type="translate" values="0 0;${(q - 1) * 8.6} 0" dur="${2 + q * .12}s" repeatCount="indefinite"/></g>` + T(36 + q * 8.6 + 18, Y(j) + 22, q, 17, '#fff')).join('') + D('M156 16V122M242 138V198', 0, '#8FA3D9', 2.4) + L(N, 0, 226, 70, 156, 70) + L(N, 1, 312, 150, 242, 150) + L(N, 2, 350, 192, 300, 218), H, 'Cantidad de elementos de cada periodo');
  };

  const eA = { Na: [2, 8, 1], Mg: [2, 8, 2], Cl: [2, 8, 7], Li: [2, 1], K: [2, 8, 8, 1] };
  const atq = (x, y, z, e, r, e0) => capas(x, y, z, eA[e], r, eA[e].map((_, i) => i === eA[e].length - 1 ? AM : '#5CC8FF'), e0);
  tiraF('periodoc', () => [
    esc3('Sodio y cloro tienen tres niveles', atq(62, 58, '11p', 'Na', [18, 32, 46], 3.4) + atq(178, 58, '17p', 'Cl', [18, 32, 46], 3.4) + T(62, 126, 'Na: 3 niveles', 14, '#fff') + T(178, 126, 'Cl: 3 niveles', 14, '#fff')),
    esc3('El sodio es un metal y el cloro es un gas', D('M24 84L36 48H92L104 84Z', '#C3CDE2', '#47546A', 2) + D('M36 48L44 38H100L92 48ZM92 48L100 38L112 74L104 84Z', '#EEF3FB', '#47546A', 2) + T(64, 74, 'Na', 20, '#10142A') + R(148, 26, 62, 62, 8, 'rgba(139,224,78,.16)', st('#9FC0EA', 2.4)) + nub(9, 4).map((q, i) => mueve(C(156 + q[0] * 46, 34 + q[1] * 46, 5, '#5FC22A', st('#1F5A0C', 1)), `0 0;${i % 2 ? 6 : -6} ${i % 3 ? 5 : -5};0 0`, 2 + i * .2)).join('') + T(64, 112, 'metal sólido', 14, '#fff') + T(179, 112, 'gas tóxico', 14, '#fff')),
    esc3('Cada periodo empieza con un alcalino y termina con un gas noble', ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'].map((t, i) => R(12 + i * 27, 46, 25, 30, 4, i === 0 ? NJ : i === 7 ? VI : '#D5DEF6', st(OS, 1)) + T(24.5 + i * 27, 66, t, 13.5, '#10142A')).join('') + meF(14, 94, 226, 94, AM, 4) + T(40, 30, 'alcalino', 14, NJ) + T(192, 30, 'gas noble', 14, VI) + T(120, 122, 'aumenta Z', 14, '#fff'))]);

  LAM.gruposa = (N, _, k) => { const e = k + 1, x = [['Na', 'Na'], ['Ca', 'M'], ['Al', 'Cu'], ['C', 'C'], ['N', 'N'], ['O', 'O'], ['Cl', 'Cl'], ['Ne', 'X']][k]; return cel(G('translate(80 55)', C(0, 0, 40, 'none', st('#7F8FCB', 2)) + gira(Array.from({ length: e }, (_, i) => G(`rotate(${i * 360 / e - 90})`, ele(40, 0, 6))).join(''), 7)) + at(80, 55, 22, x[1], x[0], 18), N[k]); };
  LAM.gruposa.rejilla = 4;

  LAM.familiasb = N => {
    const H = 282, F = ['Sc Ti V Cr Mn Fe Co Ni Cu Zn', 'Y Zr Nb Mo Tc Ru Rh Pd Ag Cd', 'La Hf Ta W Re Os Ir Pt Au Hg', 'Ac Rf Db Sg Bh Hs Mt Ds Rg Cn'].map(f => f.split(' ')), X = i => 24 + i * 40, Y = j => 72 + j * 40;
    return lam(['IIIB', 'IVB', 'VB', 'VIB', 'VIIB', '', 'VIIIB', '', 'IB', 'IIB'].map((t, i) => T(X(i) + 18, 58, t, 14, '#fff')).join('') + D(`M${X(5) + 2} 64H${X(7) + 34}`, 0, '#fff', 2) + F.map((f, j) => f.map((t, i) => R(X(i), Y(j), 37, 37, 6, i === 8 ? '#FF9F5A' : i === 9 ? '#5CC8FF' : j === 0 && i > 4 ? '#FF8FBE' : '#D5DEF6', st(OS, 1.2)) + T(X(i) + 18.5, Y(j) + 24, t, 16, '#10142A')).join('')).join('') + sm(R(X(5) - 2, Y(0) - 2, 121, 41, 8, 'none', st('#fff', 3)), '1;.1;1', 2) + L(N, 0, 232, 22, X(6) + 18, Y(0) + 4) + L(N, 1, 270, 258, X(8) + 14, Y(3) + 32) + L(N, 2, 392, 258, X(9) + 20, Y(3) + 32), H, 'Familias de los grupos B');
  };

  LAM.tablabloques = N => {
    const H = 318, X = 16, Y = 52, a = 23.1;
    return lam(tabla(X, Y, a, cb, true) + L(N, 0, 58, 24, X + 8, Y + 4) + L(N, 1, 324, 24, X + 13.5 * a, Y + a + 4) + L(N, 2, 172, 84, X + 6 * a, Y + 3 * a + 6) + L(N, 3, 226, 300, 220, Y + 9.3 * a), H, 'Bloques de la tabla periódica');
  };

  LAM.ubica = (N, _, k) => {
    // Cada signo va en su propio punto, así el círculo queda centrado en él
    const o = (x, n, l, e, c) => T(x, 64, n, 32, c) + T(x + 22, 64, l, 32, c) + T(x + 42, 45, e, 23, c), an = (x, y, r) => sm(C(x, y, r, 'none', st(AM, 3)), '1;.35;1', 1.8);
    const g = T(32, 63, k < 2 ? '[Ne]' : '[Ar]', 22, GR);
    return cel(g + o(74, k < 2 ? 3 : 4, 's', '2', CS[0]) + o(150, 3, k < 2 ? 'p' : 'd', '1', CS[k < 2 ? 1 : 2]) + (k ? an(116, 38, 12) + an(192, 38, 12) + D('M116 52V84H192V52', 0, AM, 2.4) : an(150, 54, 12.5) + meF(150, 71, 150, 96, AM, 3)) + T(110, 119, ['mayor nivel: periodo 3', '2 + 1 = 3: grupo IIIA', '2 + 1 = 3: grupo IIIB'][k], 15, '#fff'), N[k], 220, 134);
  };
  LAM.ubica.rejilla = 3;

  // Ejemplo resuelto con dibujo: las capas data-ver aparecen con cada paso (1 configuración, 2 periodo, 3 grupo, 4 respuesta; un ion empieza hallando Z)
  const UB = {
    Fe: { g: '[Ar]', c: [[4, 's', 2, 1], [3, 'd', 6, 1]], f: 4, k: 8, n: 'VIIIB' },
    Se: { g: '[Ar]', c: [[4, 's', 2, 1], [3, 'd', 10, 0], [4, 'p', 4, 1]], f: 4, k: 16, n: 'VIA' },
    S: { g: '[Ne]', c: [[3, 's', 2, 1], [3, 'p', 4, 1]], f: 3, k: 16, n: 'VIA', ion: ['X²⁻: 18 e⁻', 'Z = 16'] }
  };
  LAM.ubicaejem = a => {
    const u = UB[a], d = u.ion ? 1 : 0, A = 15.6, X = 26, Y = 98, W = 320, H = 236, x0 = u.c.length > 2 ? 86 : 112, xi = i => x0 + i * 78, ver = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`, an = (x, y, r, c) => sm(C(x, y, r, 'none', st(c, 3)), '1;.4;1', 1.8);
    const cy = TB.findIndex(r => r[u.k - 1] !== '.'), px = X + (u.k - 1) * A, py = Y + (u.f - 1) * A, suma = u.c.filter(q => q[3]).map(q => q[2]);
    const conf = T(x0 - 50, 42, u.g, 23, GR) + u.c.map((q, i) => { const c = CS['spdf'.indexOf(q[1])]; return T(xi(i), 43, q[0], 32, c) + T(xi(i) + 22, 43, q[1], 32, c) + T(xi(i) + 44, 26, q[2], 22, c); }).join('');
    return cel((d ? ver(1, T(62, 26, u.ion[0], 16, '#fff') + T(252, 26, u.ion[1], 18, AM) + meF(116, 21, 208, 21, '#fff', 2.6) + T(160, 12, '18 − 2', 13, GR)) : '') + G(`translate(0 ${d * 32})`, tabla(X, Y, A, () => '#4A5794', false).replace(/<text[\s\S]*?<\/text>/g, '') +
      ver(1 + d, conf) +
      ver(2 + d, u.c.map((q, i) => q[0] === u.f ? an(xi(i), 32, 13, '#FFC93C') : '').join('') + TB[u.f - 1].map((t, i) => t === '.' ? '' : R((X + i * A).toFixed(1), py, 14, 14, 3, '#FFC93C')).join('') + T(14, py + 13, u.f, 17, '#FFC93C') + T(84, 228, 'periodo ' + u.f, 18, '#FFC93C')) +
      ver(3 + d, u.c.map((q, i) => q[3] ? an(xi(i) + 44, 18, 13, SI) : '').join('') + D(`M${xi(0) + 44} 33V60H${xi(u.c.length - 1) + 44}V33`, 0, SI, 2.6) + T((xi(0) + xi(u.c.length - 1)) / 2 + 44, 76, suma.join(' + ') + ' = ' + suma.reduce((m, n) => m + n), 17, SI) + R(px - .5, Y + cy * A - .5, A, (7 - cy) * A, 3, SI, ' fill-opacity=".75"') + T(px + A / 2, Y + cy * A - (cy === u.f - 1 ? 13 : 5), u.n, 14, SI) + T(228, 228, 'grupo ' + u.n, 18, SI)) +
      ver(4 + d, sm(R(px - 7, py - 7, A + 13, A + 13, 5, '#fff', st('#FF5F6E', 3)), '1;.7;1', 1.4) + T(px + A / 2 - .8, py + A / 2 + 5, a, 18, '#10142A'))), 'Ubicación de ' + a + ' en la tabla periódica', W, H + d * 32);
  };

  // Los demás ejemplos resueltos con capas: el penúltimo paso va en amarillo y el último en verde, como sus números
  const capa = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`, YA = '#FFC93C';
  LAM.ejtriada = () => {
    const X = [58, 160, 262], caj = (x, t, c, r) => R(x - 34, 110, 68, 30, 9, '#1A2250', st(c, 2.4) + (r || '')) + T(x, 131, t, 19, '#fff');
    return cel(at(X[0], 58, 25, 'Cl', 'Cl', 20) + at(X[1], 58, 32, 'P', 'Br', 24) + at(X[2], 58, 38, 'Y', 'I', 28) + X.map((x, i) => caj(x, i === 1 ? '?' : '', '#8FA3D9')).join('') +
      capa(1, sm(C(X[0], 58, 31, 'none', st(YA, 3)) + C(X[2], 58, 44, 'none', st(YA, 3)), '1;.4;1', 1.8) + caj(X[0], '35,5', YA) + caj(X[2], '127', YA)) +
      capa(2, D(`M${X[0]} 142V172H${X[1] - 6}M${X[2]} 142V172H${X[1] + 6}`, 0, SI, 2.8) + meF(X[1], 174, X[1], 146, SI, 4) + T(160, 202, '(35,5 + 127) ÷ 2', 18, SI)) +
      capa(3, R(X[1] - 38, 106, 76, 38, 10, SI) + sm(R(X[1] - 42, 102, 84, 46, 13, 'none', st(SI, 2)), '1;.2;1', 1.6) + T(X[1], 132, '81,25', 21, '#10142A')), 'Tríada de cloro, bromo y yodo', 320, 218);
  };
  LAM.ejradio = () => {
    const d = [['S', '2−', 16, 'S', 60], ['Ar', '', 18, 'X', 160], ['Ca', '2+', 20, 'P', 260]], o = [[2, 60, 18], [1, 150, 27], [0, 252, 35]], nom = (x, y, q, z) => ion(x, y, q[0], q[1], z, '#10142A');
    return cel(d.map(q => at(q[4], 34, 24, q[3]) + nom(q[4], 40, q, 19) + T(q[4], 76, q[2] + ' p⁺', 15, '#fff')).join('') +
      capa(1, d.map(q => R(q[4] - 28, 84, 56, 24, 8, YA) + T(q[4], 101, '18 e⁻', 16, '#10142A')).join('')) +
      capa(2, meF(36, 124, 286, 124, SI, 4.5) + T(160, 144, 'más protones, menor radio', 16, SI)) +
      capa(3, o.map(p => { const q = d[p[0]]; return at(p[1], 190, p[2], q[3]) + nom(p[1], 196, q, p[2] < 20 ? 14 : 19); }).join('') + T(100, 197, '<', 26, '#fff') + T(198, 197, '<', 26, '#fff')), 'Iones con 18 electrones ordenados por radio', 320, 234);
  };
  LAM.ejionizacion = () => {
    const v = [738, 1451, 7733], X = [40, 98, 156], B = 194, h = v.map(q => q / 7733 * 138), bar = (i, c) => R(X[i] - 20, (B - h[i]).toFixed(1), 40, h[i].toFixed(1), 3, c);
    return cel(D('M12 194H186', 0, '#8FA3D9', 2.4) + v.map((q, i) => bar(i, '#6F7FC4') + T(X[i], B - h[i] - 8, q, 16, '#fff') + T(X[i], 213, (i + 1) + '.ª', 16, '#fff')).join('') +
      capa(1, D('M40 150Q68 126 94 140', 0, '#5CC8FF', 2.6) + punta(94, 140, 30, '#5CC8FF') + T(66, 122, '× 2', 17, '#5CC8FF')) +
      capa(2, D('M100 138Q104 92 130 76', 0, YA, 3.4) + punta(130, 76, -32, YA) + T(98, 88, '× 5', 19, YA) + sm(R(X[2] - 23, B - 141, 46, 144, 5, 'none', st(YA, 3)), '1;.35;1', 1.6) + T(78, 24, 'gran salto', 17, YA)) +
      capa(3, bar(0, SI) + bar(1, SI) + capas(254, 96, '12p', [2, 8, 2], [20, 36, 54], ['#5CC8FF', '#5CC8FF', SI], 4.5) + T(254, 172, '2 electrones', 16, SI) + T(254, 190, 'de valencia', 16, SI)) +
      capa(4, R(204, 200, 100, 28, 9, '#fff') + sm(R(204, 200, 100, 28, 9, 'none', st('#FF5F6E', 3)), '1;.3;1', 1.6) + T(254, 220, 'Mg: IIA', 18, '#10142A')), 'Salto en las energías de ionización del magnesio', 320, 236);
  };
  LAM.ejelectroneg = () => {
    const A = 15.6, X = 26, Y = 22, p = { K: [0, 3], Ca: [1, 3], Br: [16, 3], F: [16, 1] }, cx = t => X + p[t][0] * A + 7, cy = t => Y + p[t][1] * A + 7, L4 = ['K', 'Ca', 'Br', 'F'], en = ['0,8', '1,0', '2,8', '4,0'];
    const ficha = (x, y, t, c) => R(x - 12, y - 12, 24, 24, 5, c || '#fff', st(OS, 1.6)) + T(x, y + 6, t, 16, '#10142A');
    return cel(tabla(X, Y, A, () => '#4A5794', false).replace(/<text[\s\S]*?<\/text>/g, '') +
      capa(1, L4.map(t => ficha(cx(t) + (t === 'K' ? -9 : 0), cy(t), t)).join('')) +
      capa(2, TB[3].map((t, i) => i > 2 && i < 16 ? R((X + i * A).toFixed(1), Y + 3 * A, 14, 14, 3, YA) : '').join('') + D(`M${X + 3 * A + 5} ${Y + 3 * A + 7}H${X + 15 * A}`, 0, '#10142A', 3) + punta(X + 15.1 * A, Y + 3 * A + 7, 0, '#10142A') + T(150, 60, 'aumenta', 17, YA)) +
      capa(3, meF(cx('Br') + 23, cy('Br') + 4, cx('F') + 23, cy('F') - 8, SI, 4.5) + T(238, 18, 'aumenta', 17, SI)) +
      capa(4, L4.map((t, i) => { const x = 48 + i * 75; return at(x, 172, 21, ['P', 'M', 'Cu', 'Cl'][i], t, 19) + T(x, 212, en[i], 17, '#fff') + (i ? T(x - 37, 180, '<', 25, '#fff') : ''); }).join('')), 'K, Ca, Br y F ordenados por electronegatividad', 320, 224);
  };

  // ===== Clases de elementos =====
  const MT = 'B Si Ge As Sb Te Po At'.split(' ');
  LAM.tablametal = N => {
    const H = 292, X = 16, Y = 56, a = 23.1;
    return lam(tabla(X, Y, a, (t, i) => i === 17 ? VI : MT.includes(t) ? '#5CC8FF' : NM.includes(t) ? SI : AM, false) + L(N, 0, 130, 260, 130, Y + 5.5 * a) + L(N, 1, 230, 96, X + 12 * a + 2, Y + 1.5 * a) + L(N, 2, 300, 24, X + 15.5 * a, Y + a + 4) + L(N, 3, 366, 260, X + 17.5 * a, Y + 7 * a), H, 'Metales, metaloides y no metales');
  };

  LAM.metalprop = (N, _, k) => cel([
    () => D('M14 60H146', 0, '#6E2E0E', 26) + D('M14 60H146', 0, '#E08A4A', 21) + [0, 1, 2, 3].map(i => meFl('M10 60H150', ele(0, 0, 6), 2.4, i * .6)).join('') + D('M84 12L70 34H82L74 50L96 28H84L92 12Z', AM, OS, 1.6),
    () => D('M22 78H138V88H22Z', '#8794AE', OS, 1.6) + D('M34 68H126V77H34Z', '#F0B81A', '#8A5A00', 1.8) + `<g>${D('M70 20H96V40H70Z', '#8F9DB8', OS, 2) + D('M96 30H140', 0, '#A9794A', 7)}<animateTransform attributeName="transform" type="translate" values="0 0;0 26;0 26;0 0;0 0" keyTimes="0;.2;.3;.6;1" dur="1.8s" repeatCount="indefinite"/></g>`,
    () => R(12, 34, 44, 44, 6, '#D9733A', st('#6E2E0E', 2)) + D('M62 40L84 52V60L62 72Z', '#8794AE', OS, 1.6) + D('M56 56H64', 0, '#E08A4A', 12) + D('M84 56H150', 0, '#E08A4A', 3.6) + D('M84 56H150', 0, '#FFE3C8', 1.6, ' stroke-dasharray="7 9"><animate attributeName="stroke-dashoffset" values="16;0" dur=".8s" repeatCount="indefinite"/></path><path d="M0 0"'),
    () => D('M36 80L50 44H112L126 80Z', '#C3CDE2', '#47546A', 2) + D('M50 44L58 34H120L112 44ZM112 44L120 34L134 70L126 80Z', '#EEF3FB', '#47546A', 2) + T(80, 70, 'Ag', 20, '#10142A') + sm(D('M52 14V26M46 20H58M106 10V22M100 16H112M82 18V24M79 21H85', 0, '#FFF6C8', 2.6), '1;.1;1', 1.4)][k](), N[k]);
  LAM.metalprop.rejilla = 4;

  LAM.nometalq = (N, _, k) => cel([
    () => R(44, 16, 72, 74, 8, 'rgba(150,190,255,.12)', st('#9FC0EA', 2.4)) + [[62, 36], [94, 32], [70, 66], [98, 68]].map((q, i) => mueve(at(q[0], q[1], 7, 'O') + at(q[0] + 9, q[1] + 3, 7, 'O'), `0 0;${i % 2 ? -8 : 6} ${i % 3 ? 6 : -5};0 0`, 2.6 + i * .3)).join('') + T(80, 105, 'O₂', 15, '#fff'),
    () => R(66, 8, 28, 14, 3, '#8794AE', st(OS, 1.6)) + D('M68 22V38Q48 46 48 60V82Q48 90 56 90H104Q112 90 112 82V60Q112 46 92 38V22Z', 'rgba(150,190,255,.1)', '#9FC0EA', 2.4) + D('M50 62H110V82Q110 88 104 88H56Q50 88 50 82Z', '#B5381E') + sm(D('M52 60Q56 48 70 41V26H90V41Q104 48 108 60Z', '#E0703A', 0, 0, ' fill-opacity=".45"'), '1;.5;1', 2.4) + T(80, 105, 'Br₂', 15, '#fff'),
    () => D('M34 84L44 52L64 40L82 58L96 34L118 50L128 84Z', '#F2C21A', '#7A5A08', 2) + D('M44 52L58 62L64 40M58 62L54 84M82 58L88 84M96 34L104 60L118 50M104 60L108 84', 0, '#A87F0C', 2) + T(80, 105, 'S', 15, '#fff')][k](), N[k]);
  LAM.nometalq.rejilla = 3;

  tiraF('semimet', () => [
    esc3('Los metaloides están entre los metales y los no metales', ['Al', 'Si', 'P'].map((t, i) => R(28 + i * 64, 34, 56, 48, 8, [AM, '#5CC8FF', SI][i], st(OS, 1.6)) + T(56 + i * 64, 65, t, 24, '#10142A') + T(56 + i * 64, 106, ['metal', 'metaloide', 'no metal'][i], 14, '#fff')).join('')),
    esc3('Al subir la temperatura, el metaloide conduce más', D('M46 14V106H214M40 22L46 12L52 22M206 100L216 106L206 112', 0, '#8FA3D9', 2.6) + D('M56 96Q140 92 194 26', 0, '#5CC8FF', 4) + D('M56 36L194 74', 0, AM, 4) + T(166, 26, 'Si', 17, '#5CC8FF') + T(208, 80, 'Cu', 17, AM) + meFl('M56 96Q140 92 194 26', C(0, 0, 6, '#fff', st(OS, 1.4)), 3) + T(130, 126, 'temperatura', 14, '#fff') + `<text transform="translate(32 62) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="14" fill="#fff">conduce</text>`),
    esc3('Con silicio se fabrican los chips', [0, 1, 2, 3, 4].map(i => D(`M${82 + i * 19} 22V112M58 ${30 + i * 18.5}H182`, 0, '#B9C4DE', 4)).join('') + R(70, 28, 100, 78, 8, '#1D2434', st('#8FA3D9', 2)) + R(92, 46, 56, 42, 5, '#3C6E9E', st('#9FDCFF', 1.6)) + T(120, 74, 'Si', 22, '#fff') + sm(D('M92 58H78M148 58H162M92 76H78M148 76H162', 0, SI, 2.6), '1;.1;1', 1.2))]);

  // ===== Propiedades periódicas =====
  LAM.zefec = N => {
    const H = 238, x = 128, y = 120;
    return lam(C(x, y, 90, 'none', st('#8FA3D9', 2)) + C(x, y, 60, 'rgba(92,200,255,.16)', st('#8FA3D9', 2)) + C(x, y, 34, 'rgba(92,200,255,.22)', st('#8FA3D9', 2)) + at(x, y, 19, 'O', '11+', 15) + G(`translate(${x} ${y})`, gira([0, 180].map(g => G(`rotate(${g})`, ele(34, 0, 5))).join(''), 9) + gira(Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45})`, ele(60, 0, 5))).join(''), 14, 1)) + ele(x + 90, y, 9) + sm(meF(x + 78, y, x + 26, y, AM, 4), '1;.3;1', 1.8) + L(N, 0, 316, 40, x + 10, y - 14) + L(N, 1, 334, 196, x + 42, y + 42) + L(N, 2, 338, 120, x + 100, y), H, 'Carga nuclear efectiva en el sodio');
  };

  tiraF('tiporadio', () => [
    esc3('Radio atómico: mitad de la distancia entre dos núcleos de un metal', [82, 158].map(x => at(x, 54, 38, 'M') + C(x, 54, 3.4, OS)).join('') + D('M82 54V106M158 54V106', 0, '#fff', 1.6, ' stroke-dasharray="4 4"') + meF(120, 104, 84, 104, AM, 3) + meF(120, 104, 156, 104, AM, 3) + T(120, 125, 'd', 17, AM) + D('M82 54H120', 0, '#10142A', 3) + T(101, 48, 'r', 17, '#10142A')),
    esc3('Radio covalente: átomos unidos que comparten electrones', [92, 148].map(x => at(x, 54, 38, 'Cl')).join('') + E(120, 54, 9, 27, '#EAFBD8', ' fill-opacity=".55"') + mueve(ele(120, 46, 4.6) + ele(120, 62, 4.6), '0 -2;0 2;0 -2', 1.6) + [92, 148].map(x => C(x, 54, 3.4, OS) + D(`M${x} 54V106`, 0, '#fff', 1.6, ' stroke-dasharray="4 4"')).join('') + meF(120, 104, 94, 104, AM, 3) + meF(120, 104, 146, 104, AM, 3) + T(120, 125, 'd', 17, AM))]);

  // Variación: una escena para el periodo 3 y otra para un grupo. v = valores, u = 1 si crece a la derecha y hacia arriba
  const P3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], cm = n => String(n).replace('.', ',');
  const varia = (n, t, v, g, gv, c, dp, dg) => tiraF(n, () => { const M = Math.max(...v), W = Math.max(...gv); return [
    esc3(`${t} en el periodo 3`, P3.map((s, i) => { const x = 26 + i * 31, h = Math.max(2, v[i] / M * 58); return `<rect x="${x - 11}" y="${84 - h}" width="22" height="${h}" rx="3" fill="${c}"><animate attributeName="height" values="${h};${h};0;${h}" keyTimes="0;.7;.72;1" dur="6s" repeatCount="indefinite"/><animate attributeName="y" values="${84 - h};${84 - h};84;${84 - h}" keyTimes="0;.7;.72;1" dur="6s" repeatCount="indefinite"/></rect>` + T(x, 80 - h, cm(v[i]), 13, '#fff') + T(x, 100, s, 15, AM); }).join('') + (dp > 0 ? meF(16, 118, 222, 118, NJ, 5) : meF(222, 118, 16, 118, NJ, 5))),
    esc3(`${t} en el grupo`, g.map((s, i) => { const y = 14 + i * 29, w = gv[i] / W * 118; return T(56, y + 15, s, 16, AM) + `<rect x="74" y="${y}" width="${w}" height="20" rx="3" fill="${c}"><animate attributeName="width" values="${w};${w};0;${w}" keyTimes="0;.7;.72;1" dur="6s" repeatCount="indefinite"/></rect>` + T(74 + w + 20, y + 15, cm(gv[i]), 14, '#fff'); }).join('') + (dg > 0 ? meF(22, 122, 22, 14, NJ, 5) : meF(22, 14, 22, 122, NJ, 5)))]; });
  tiraF('varradio', () => [
    esc3('Radio atómico en el periodo 3', P3.map((s, i) => { const r = [186, 160, 143, 118, 110, 104, 99][i] * .108, x = [26, 65, 99, 129, 156, 181, 205][i]; return at(x, 48, r, ['Na', 'M', 'Cu', 'C', 'P', 'S', 'Cl'][i], s, Math.min(13, r)) + T(x + (i ? 3 : 0), 88, [186, 160, 143, 118, 110, 104, 99][i], 12, '#fff'); }).join('') + meF(222, 112, 16, 112, NJ, 5)),
    esc3('Radio atómico en el grupo IA', [['Li', 152, 14, 34], ['Na', 186, 17, 67], ['K', 227, 21, 108], ['Rb', 248, 23.500, 157]].map((q, i) => at(q[3] + 28, 52, q[2], ['Y', 'Na', 'P', 'M'][i], q[0], 14) + T(q[3] + 28, 94, q[1], 14, '#fff')).join('') + T(38, 116, 'arriba', 14, GR) + meF(66, 111, 172, 111, NJ, 5) + T(202, 116, 'abajo', 14, GR))]);
  varia('variaei', 'Energía de ionización', [5.1, 7.6, 6, 8.2, 10.5, 10.4, 13], ['Li', 'Na', 'K', 'Cs'], [5.4, 5.1, 4.3, 3.9], '#FF9F5A', 1, 1);
  varia('variaae', 'Afinidad electrónica', [53, 0, 42, 134, 72, 200, 349], ['F', 'Cl', 'Br', 'I'], [328, 349, 325, 295], '#8BE04E', 1, 1);
  varia('variaen', 'Electronegatividad', [.9, 1.2, 1.5, 1.8, 2.1, 2.5, 3], ['F', 'Cl', 'Br', 'I'], [4, 3, 2.8, 2.5], '#FF8FBE', 1, 1);

  LAM.radiocat = (N, _, k) => { const d = k ? [['Cl', '', 99, 17, 17, 'Cl'], ['Cl', '−', 181, 17, 18, 'Cl']] : [['Na', '', 186, 11, 11, 'Na'], ['Na', '+', 102, 11, 10, 'Na']]; return cel(d.map((q, i) => { const x = 56 + i * 108, r = q[2] * .21; return (i ? sm(at(x, 52, r, q[5]), '1;.8;1', 3) : at(x, 52, r, q[5])) + ion(x, 58, q[0], q[1], 18, k ? '#10142A' : '#fff') + T(x, 112, `${q[3]} p⁺, ${q[4]} e⁻`, 14, '#fff') + T(x, 131, q[2] + ' pm', 14, AM); }).join('') + (k ? meFl('M110 14Q132 14 142 30', ele(0, 0, 6), 2) : meFl('M84 26Q100 6 124 14', ele(0, 0, 6), 2)) + (k ? meF(86, 52, 116, 52, '#fff', 3) : meF(101, 52, 128, 52, '#fff', 3)), N[k], 220, 140); };
  LAM.radiocat.rejilla = 2;

  LAM.radioion = N => {
    const H = 232, d = [['N', '3−', 7, 171, 'N'], ['O', '2−', 8, 140, 'O'], ['F', '−', 9, 133, 'Cl'], ['Na', '+', 11, 102, 'Na'], ['Mg', '2+', 12, 72, 'P'], ['Al', '3+', 13, 54, 'M']], X = [48, 128, 204, 274, 336, 394];
    return lam(T(220, 26, 'todos tienen 10 electrones', 15, '#fff') + d.map((p, i) => { const r = p[3] * .235; return at(X[i], 86, r, p[4]) + T(X[i], 91, p[2] + '+', r > 22 ? 16 : 11, 'P Cl M'.includes(p[4]) ? '#10142A' : '#fff') + ion(X[i], 154, p[0], p[1], 18) + T(X[i], 172, p[3] + ' pm', 13, GR); }).join('') + meF(30, 196, 412, 196, NJ, 5) + T(220, 222, 'aumenta Z, disminuye el radio', 15, NJ), H, 'Iones isoelectrónicos: a más protones, menor radio');
  };

  const LiN = (x, y, n, col) => capas(x, y, '3p', n, [24, 46], col, 5);
  LAM.ionizali = N => {
    const H = 236;
    return lam(LiN(82, 112, [2, 1], ['#5CC8FF', AM]) + D('M14 22q8 -9 16 0t16 0t16 0', 0, NJ, 4) + meF(62, 22, 80, 54, NJ, 4) + meF(152, 112, 190, 112, '#fff', 4) + cor(212, 60, 104, 1) + capas(262, 112, '3p', [2], [30], ['#5CC8FF'], 5) + cor(312, 60, 104, -1) + T(330, 72, '1+', 18, '#fff') + T(342, 118, '+', 22, '#fff') + mueve(C(376, 112, 9, AM, st(OS, 1.4)) + D('M371 112H381', 0, '#10142A', 2.4), '-6 0;14 0;-6 0', 2.4) + ion(82, 188, 'Li', '', 18) + ion(262, 188, 'Li', '1+', 18) + ion(380, 188, 'e', '−', 18) + L(N, 0, 150, 22, 66, 24) + L(N, 1, 352, 220, 300, 150), H, 'El litio pierde su electrón externo');
  };
  LAM.afinli = N => {
    const H = 236;
    return lam(LiN(96, 112, [2, 1], ['#5CC8FF', AM]) + meFl('M10 38Q34 46 58 78', C(0, 0, 8, AM, st(OS, 1.4)) + D('M-4 0H4', 0, '#10142A', 2.2), 2.4) + meF(164, 112, 200, 112, '#fff', 4) + cor(214, 52, 120, 1) + LiN(276, 112, [2, 2], ['#5CC8FF', AM]) + cor(338, 52, 120, -1) + T(356, 64, '1−', 18, '#fff') + D('M352 112q8 -10 16 0t16 0t16 0t16 0', 0, NJ, 4, ' stroke-dasharray="9 5"><animate attributeName="stroke-dashoffset" values="14;0" dur=".9s" repeatCount="indefinite"/></path><path d="M0 0"') + punta(424, 112, 0, NJ) + ion(96, 192, 'Li', '', 18) + ion(276, 192, 'Li', '1−', 18) + L(N, 0, 84, 22, 24, 42) + L(N, 1, 372, 22, 404, 104), H, 'El litio gana un electrón y libera energía');
  };

  LAM.sucesivas = N => {
    const H = 252, v = [['1.ª', 5.39], ['2.ª', 75.65], ['3.ª', 122.45]], X = i => 128 + i * 112;
    return lam(D('M60 210H420', 0, '#8FA3D9', 2.6) + v.map((q, i) => { const h = q[1] * 1.28; return `<rect x="${X(i) - 30}" y="${210 - h}" width="60" height="${h}" rx="4" fill="${i ? NJ : SI}"><animate attributeName="height" values="${h};${h};0;${h}" keyTimes="0;.7;.72;1" dur="6s" repeatCount="indefinite"/><animate attributeName="y" values="${210 - h};${210 - h};210;${210 - h}" keyTimes="0;.7;.72;1" dur="6s" repeatCount="indefinite"/></rect>` + T(X(i), 200 - h, cm(q[1].toFixed(2)) + ' eV', 16, '#fff') + T(X(i), 234, q[0], 17, '#fff'); }).join('') + L(N, 0, 72, 140, X(0) - 28, 206) + L(N, 1, 120, 40, X(1) - 32, 130), H, 'Energías de ionización sucesivas del litio');
  };

  LAM.graficaei = N => {
    const H = 318, v = [13.6, 24.6, 5.4, 9.3, 8.3, 11.3, 14.5, 13.6, 17.4, 21.6, 5.1, 7.6, 6.0, 8.2, 10.5, 10.4, 13.0, 15.8, 4.3, 6.1], X = i => +(66 + i * 18.4).toFixed(1), Y = e => +(268 - e * 8.8).toFixed(1), d = 'M' + v.map((e, i) => X(i) + ' ' + Y(e)).join('L');
    return lam(ejes(56, 268, 366, 230, 'Número atómico (Z)', 'Energía de ionización (eV)', 14, 32) + [5, 10, 15, 20].map(e => T(43, Y(e) + 4, e, 13, GR)).join('') + D(d, 0, '#8FA3D9', 3) + v.map((e, i) => C(X(i), Y(e), 6, [1, 9, 17].includes(i) ? VI : [2, 10, 18].includes(i) ? NJ : '#5CC8FF', st(OS, 1.5))).join('') + meFl(d, meBri('#fff'), 9) + [[2, 'Li'], [10, 'Na'], [18, 'K']].map(p => T(X(p[0]), Y(v[p[0]]) + 20, p[1], 14, NJ)).join('') + [[1, 'He'], [9, 'Ne'], [17, 'Ar']].map(p => T(X(p[0]) + (p[0] === 1 ? 16 : 0), Y(v[p[0]]) - (p[0] === 1 ? 2 : 11), p[1], 14, VI)).join('') + L(N, 0, 300, 34, X(9) + 6, Y(21.6) - 2) + L(N, 1, 180, 254, X(10) - 5, Y(5.1) + 4), H, 'Energía de ionización de los 20 primeros elementos');
  };

  LAM.enhcl = N => {
    const H = 214;
    return lam(E(250, 104, 96, 74, '#5FC22A', ' fill-opacity=".28"') + E(142, 104, 50, 44, '#fff', ' fill-opacity=".2"') + at(142, 104, 27, 'H', 'H', 24) + at(260, 104, 46, 'Cl', 'Cl', 30) + mueve(ele(0, 0, 6.500), '184 96;202 96;184 96', 2) + mueve(ele(0, 0, 6.500), '184 114;202 114;184 114', 2) + T(82, 160, 'δ+', 22, '#fff') + T(352, 160, 'δ−', 22, AM) + T(142, 164, '2,1', 18, '#fff') + T(260, 184, '3,0', 18, '#fff') + L(N, 0, 60, 24, 122, 86) + L(N, 1, 372, 24, 290, 72) + L(N, 2, 210, 24, 194, 88), H, 'El cloro atrae más los electrones del enlace');
  };

  tiraF('carmetal', () => [
    esc3('Un metal pierde electrones con facilidad', atq(72, 62, '11p', 'Na', [18, 32, 48], 4) + meFl('M112 34Q150 14 196 28', C(0, 0, 7, AM, st(OS, 1.4)), 2.2) + meF(130, 74, 196, 74, NJ, 4) + T(166, 100, 'pierde e⁻', 15, '#fff') + T(72, 128, 'sodio', 14, '#fff')),
    esc3('Un no metal gana electrones con facilidad', atq(168, 62, '17p', 'Cl', [18, 32, 48], 4) + meFl('M42 28Q84 14 128 34', C(0, 0, 7, AM, st(OS, 1.4)), 2.2) + meF(42, 74, 108, 74, SI, 4) + T(74, 100, 'gana e⁻', 15, '#fff') + T(168, 128, 'cloro', 14, '#fff'))]);

  LAM.resumtend = N => {
    const H = 322, p = (y, c, t, u, a, b) => sil(96, y, 13.6, '#1A2250', '#8FA3D9', 2) + (u ? meF(112, y + 82, 316, y + 82, c, 6) + meF(74, y + 92, 74, y + 4, c, 6) : meF(316, y + 82, 112, y + 82, c, 6) + meF(74, y + 4, 74, y + 92, c, 6)) + T(216, y + 66, t, 15, '#fff') + sm(R(a[0], y + a[1], 13.6, 13.6, 2, c), '1;.2;1', 1.6) + T(b[0], y + b[1], b[2], 16, c);
    return lam(p(46, NJ, 'E.I., A.E., E.N., no metálico', 1, [313.600, 13.600], [366, 28, 'F']) + p(208, '#5CC8FF', 'R.A., R.I., metálico', 0, [96, 81.600], [74, 108, 'Fr']) + L(N, 0, 220, 22) + L(N, 1, 220, 184), H, 'Resumen de las propiedades periódicas');
  };
})();
