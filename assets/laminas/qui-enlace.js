/* Láminas de Química · Enlace químico (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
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
  const sm = (h, v, t, a, b) => `<g>${h}<animate attributeName="${a || 'opacity'}" values="${v}" dur="${t || 2}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  // Trazo fino: líneas y letras más delgadas; las letras propias del dibujo, un poco más chicas (los rótulos L no cambian de tamaño)
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .62).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"');
  const chico = h => h.replace(/font-size="([\d.]+)"/g, (_, n) => `font-size="${+(n > 60 ? n * .72 : n > 11 ? n * .86 : +n).toFixed(1)}"`);
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + fino(chico(s)), w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + fino(s), H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const ejes = (x, y, w, h, nx, ny, z, m) => Array.from({ length: 4 }, (_, i) => D(`M${x} ${y - h * (i + 1) / 5}H${x + w}`, 0, 'rgba(255,255,255,.1)', 1.2) + D(`M${x + w * (i + 1) / 5} ${y}V${y - h}`, 0, 'rgba(255,255,255,.1)', 1.2)).join('') + D(`M${x} ${y - h - 8}V${y}H${x + w + 8}M${x - 5} ${y - h - 1}L${x} ${y - h - 9}L${x + 5} ${y - h - 1}M${x + w + 1} ${y - 5}L${x + w + 9} ${y}L${x + w + 1} ${y + 5}`, 0, '#8FA3D9', 2.6) + T(x + w / 2, y + (z || 13) + 8, nx, z || 13, GR) + `<text transform="translate(${x - (m || 12)} ${y - h / 2}) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 13}" fill="${GR}">${ny}</text>`;
  const llama = (x, y, k) => P(x, y, k, sm(D('M0 0C-16 -2 -16 -20 -8 -30C-7 -22 -2 -22 -2 -28C-3 -38 4 -44 8 -50C8 -36 18 -28 16 -14C15 -4 8 0 0 0Z', 'url(#qFu)', '#A82A08', 1.6) + D('M1 -2C-6 -4 -6 -12 0 -20C2 -14 9 -12 7 -6C6 -3 4 -2 1 -2Z', '#FFF4B0'), '1;.82;1;.9;1', .7));
  const vaso = (x, y, w, h, c, n) => R(x - w / 2 + 2, y - h * (n || .65), w - 4, h * (n || .65) - 2, 4, c || 'url(#qAg)') + D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 6}Q${x - w / 2} ${y} ${x - w / 2 + 6} ${y}H${x + w / 2 - 6}Q${x + w / 2} ${y} ${x + w / 2} ${y - 6}V${y - h}`, 0, '#9FC0EA', 2.6);
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const agua = (x, y, k, g) => P(x, y, k || 1, at(-8, 7, 5.4, 'H') + at(8, 7, 5.4, 'H') + at(0, 0, 9, 'O'), g);
  const lew = (x, y, t, p, c) => T(x, y + 7, t, 20, '#fff') + p.split('').map((n, i) => { const [a, b, h] = [[0, -18, 1], [18, 0, 0], [0, 18, 1], [-18, 0, 0]][i], q = d => C(x + a + (h ? d : 0), y + b + (h ? 0 : d), 3, c || '#5CC8FF'); return n === '2' ? q(-4.5) + q(4.5) : n === '1' ? q(0) : ''; }).join('');
  const lb = (x, y, g, c, l, a) => G(`translate(${x} ${y}) rotate(${g})`, D(`M0 0C-${a} -${l * .5} -${a * .9} -${l} 0 -${l}C${a * .9} -${l} ${a} -${l * .5} 0 0Z`, c, 'rgba(255,255,255,.5)', 1));
  const par = (x, y, g) => G(`translate(${x} ${y}) rotate(${g})`, E(0, -20, 9, 15, '#FFD21A', ' fill-opacity=".45"' + st('#FFD21A', 1.4)) + C(-3.5, -22, 2.6, '#5CC8FF') + C(3.5, -22, 2.6, '#5CC8FF'));
  const { escena, tira } = window.MCHistU;
  const conD = h => h.replace('<defs>', qD.replace('</defs>', ''));   // las bolas usan los degradados de qD
  const tiraF = (n, f) => tira(n, () => f().map(h => conD(fino(chico(h)))));
  const N1 = '#141B3E', N2 = '#26306A', CS = ['#FFC93C', '#5CC8FF', '#8BE04E', '#FF8FBE'], NO = '#FF5F6E', SI = '#8BE04E';   // color fijo de s, p, d y f
  const esc3 = (d, h) => escena(d, N1, N2, h);
  const bien = (x, y, k) => C(x, y, 9 * (k || 1), SI) + D(`M${x - 4} ${y}l3 3.500l5.500 -7`, 0, '#10142A', 3), mal = (x, y, k) => C(x, y, 9 * (k || 1), NO) + D(`M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7`, 0, '#fff', 3);
  const capas = (x, y, z, n, r, col, e) => r.map((q, i) => C(x, y, q, 'none', st('#8FA3D9', 1.8)) + G(`translate(${x} ${y})`, gira(Array.from({ length: n[i] }, (_, j) => { const a = j / n[i] * 6.2832; return C(+(q * Math.cos(a)).toFixed(1), +(q * Math.sin(a)).toFixed(1), e || 4, (col || [])[i] || '#5CC8FF', st('#0B3A5E', 1)); }).join(''), 14 + i * 5, i % 2))).join('') + at(x, y, Math.min(14, r[0] * .6), 'O', z, Math.min(12, r[0] * .5));
  const TB = ['H . . . . . . . . . . . . . . . . He', 'Li Be . . . . . . . . . . B C N O F Ne', 'Na Mg . . . . . . . . . . Al Si P S Cl Ar', 'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr', 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe', 'Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn', 'Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'].map(f => f.split(' '));
  const LN = 'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' '), AC = 'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
  const tabla = (x, y, a, col, f) => { const g = (t, i, j, c) => R((x + i * a).toFixed(1), (y + j * a).toFixed(1), a - 1.6, a - 1.6, 3, c, st(OS, .8)) + (a > 15 ? T((x + i * a + a / 2 - .8).toFixed(1), (y + j * a + a / 2 + 2.6).toFixed(1), t, 8.6, '#10142A') : ''); let s = ''; TB.forEach((r, j) => r.forEach((t, i) => { if (t !== '.') s += g(t, i, j, col(t, i, j)); })); if (f) [LN, AC].forEach((r, j) => r.forEach((t, i) => { s += g(t, i + 3, j + 7.5, col(t, i, 7 + j)); })); return s; };
  const NM = 'H He C N O F Ne P S Cl Ar Se Br Kr I Xe At Rn Ts Og'.split(' ');
  const ion = (x, y, t, q, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || '#fff'}">${t}<tspan dy="${-z * .4}" font-size="${(z * .68).toFixed(1)}">${q}</tspan></text>`;

  const onda = (x, y, n, c, g) => G(`translate(${x} ${y})${g ? ` rotate(${g})` : ''}`, D('M0 0' + 'q4 -8 8 0t8 0'.repeat(n), 0, c, 3) + punta(16 * n + 7, 0, 0, c));
  const pt = (d, c) => sm(D(d, 0, c || AM, 3.8, ' stroke-dasharray="1 7" stroke-linecap="round"'), '1;.35;1', 1.4);   // atracción entre moléculas
  const pep = (x, y, c) => C(x, y, 4, c || CE, st('#0B3A5E', 1));   // electrón de la notación Lewis
  const aspa = (x, y, c) => D(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, 0, c || AM, 3.4);
  const past = (x, y, t, w, z) => R(x - w / 2, y - 15, w, 30, 9, SI) + T(x, y + 6, t, z || 18, '#10142A');
  const foco = (x, y, on) => (on ? sm(C(x, y, 20, '#FFE66B', ' fill-opacity=".35"'), '1;.4;1', 1.6) : '') + C(x, y, 12, on ? '#FFE66B' : '#4A5794', st('#fff', 1.8)) + D(`M${x - 4} ${y + 4}L${x - 2} ${y - 3}L${x} ${y + 2}L${x + 2} ${y - 3}L${x + 4} ${y + 4}`, 0, on ? '#8A5A00' : '#AEB9D6', 1.6) + R(x - 5, y + 11, 10, 8, 2, '#9FB0C6', st(OS, 1));
  const term = (x, y, h, n, c) => R(x - 5, y, 10, h, 5, '#fff', st('#8794AE', 1.6)) + R(x - 2.5, y + h * (1 - n), 5, h * n, 2, c || NO) + C(x, y + h + 5, 9, c || NO, st('#8794AE', 1.6));
  const gota = (x, y, k, c) => P(x, y, k, D('M0 -16C8 -4 11 0 11 6A11 11 0 0 1 -11 6C-11 0 -8 -4 0 -16Z', c || 'url(#qAg)', '#CDEBFF', 1.6));
  // Circuito: vaso con dos barras y un foco
  const circ = (x, dentro, on) => vaso(x, 118, 92, 58) + R(x - 26, 50, 7, 56, 2, '#9FB0C6', st(OS, 1)) + R(x + 19, 50, 7, 56, 2, '#9FB0C6', st(OS, 1)) + D(`M${x - 22} 50V26H${x - 14}M${x + 22} 50V26H${x + 14}`, 0, '#FFC93C', 3) + foco(x, 26, on) + dentro;

  // ===== Fundamentos =====
  LAM.sustcasa = (N, _, k) => cel([
    () => vaso(40, 92, 48, 66) + D('M52 56L92 34M52 70L92 84', 0, '#8FA3D9', 1.6, ' stroke-dasharray="4 4"') + mueve(agH(118, 44, 1.15), '0 0;0 -4;0 0', 2.6),
    () => D('M8 94Q36 42 66 94Z', '#F4F7FB', '#AEB9D6', 1.6) + nub(18, 4).map(q => R((20 + q[0] * 34).toFixed(1), (78 + q[1] * 12).toFixed(1), 4, 4, 1, '#C3CEE2')).join('') + D('M44 66L78 40M50 84L78 76', 0, '#8FA3D9', 1.6, ' stroke-dasharray="4 4"') + mueve(at(90, 58, 14, 'Na', 'Na⁺', 13), '0 0;3 0;0 0', 1.6) + at(126, 58, 23, 'Cl', 'Cl⁻', 18),
    () => [0, 1, 2, 3].map(i => E(36, 38 + i * 11, 24, 9, 'none', st('#C9D3E2', 4))).join('') + D('M58 46L88 30M58 74L88 84', 0, '#8FA3D9', 1.6, ' stroke-dasharray="4 4"') + [0, 1, 2].map(j => [0, 1, 2].map(i => at(98 + i * 21 + (j % 2) * 7, 32 + j * 20, 11.5, 'M')).join('')).join('') + [0, 1, 2].map(i => mueve(ele(0, 0, 4), `${96 + i * 8} ${42 + i * 20};${148 - i * 6} ${42 + i * 20};${96 + i * 8} ${42 + i * 20}`, 2.6 + i * .4)).join('')][k](), N[k]);
  LAM.sustcasa.rejilla = 3;

  LAM.curvaenl = N => {
    const H = 300, d = 'M206 86C256 86 236 218 300 218';
    return lam(ejes(60, 266, 340, 224, 'Avance de la reacción', 'Energía', 14, 20) + D('M60 86H206M60 218H392', 0, '#8FA3D9', 1.6, ' stroke-dasharray="6 5"') + at(108, 84, 17, 'H', 'H') + at(170, 84, 25, 'Cl', 'Cl') + D(d, 0, NJ, 4) + punta(302, 218, 0, NJ) + meFl(d, C(0, 0, 6, '#fff'), 3) + at(334, 210, 17, 'H', 'H') + at(366, 208, 25, 'Cl', 'Cl') + sm(onda(258, 134, 3, NO, -14) + onda(270, 160, 3, NO, -4), '1;.35;1', 1.5) + D('M84 214V94M79 102L84 92L89 102M79 206L84 216L89 206', 0, AM, 2.6) + T(134, 160, '431 kJ/mol', 15, AM) +
      L(N, 0, 130, 34, 150, 62) + L(N, 1, 352, 104, 318, 132) + L(N, 2, 350, 249, 350, 228), H, 'Energía al formarse el enlace H–Cl');
  };

  LAM.valenciaq = (N, _, k) => cel(capas(48, 54, k ? '17+' : '11+', k ? [2, 8, 7] : [2, 8, 1], [16, 28, 41], ['#8FA3D9', '#8FA3D9', AM], 4.4) + T(127, 52, k ? '7 e⁻' : '1 e⁻', 22, AM) + T(127, 70, 'de valencia', 12, GR), N[k]);
  LAM.valenciaq.rejilla = 2;

  LAM.lewisgrupos = N => {
    const H = 150, d = [['Li', '0100', 'IA'], ['Be', '0101', 'IIA'], ['B', '1101', 'IIIA'], ['C', '1111', 'IVA'], ['N', '2111', 'VA'], ['O', '2121', 'VIA'], ['F', '2221', 'VIIA'], ['Ne', '2222', 'VIIIA']];
    return lam(d.map((x, i) => R(8 + i * 53.4, 14, 49, 122, 10, '#1A2250', st('#5E6E9E', 1.4)) + T(32.5 + i * 53.4, 36, x[2], 12, '#FFC93C') + G(`translate(${32.5 + i * 53.4} 82) scale(.92)`, lew(0, 0, x[0], x[1])) + T(32.5 + i * 53.4, 128, i + 1 + ' e⁻', 11, GR)).join(''), H, 'Símbolos de Lewis');
  };

  LAM.enpauling = N => {
    const H = 270, x = 40, y = 66, a = 20;
    return lam(tabla(x, y, a, t => t === 'F' || t === 'Fr' ? AM : NM.includes(t) ? '#8BE04E' : '#8FB6E8', false) + sm(R(x + 16 * a - 3, y + a - 3, a + 4, a + 4, 5, 'none', st('#fff', 3.4)) + R(x - 3, y + 6 * a - 3, a + 4, a + 4, 5, 'none', st('#fff', 3.4)), '1;.35;1', 1.6) + meF(150, 226, 392, 226, NJ, 5) + T(272, 248, 'aumenta la electronegatividad', 15, NJ) + meF(416, 200, 416, 80, NJ, 5) +
      L(N, 0, 372, 22, x + 16.5 * a, y + a) + L(N, 1, 68, 240, x + 9, y + 7 * a) + L(N, 2, 150, 92, 190, 136) + L(N, 3, 262, 56, 332, 94), H, 'Electronegatividad en la tabla periódica');
  };

  LAM.octetona = (N, _, k) => cel((k ? capas(40, 50, '17+', [2, 8, 7], [12, 21, 31], ['#8FA3D9', '#8FA3D9', CE], 3.6) + capas(120, 50, '17+', [2, 8, 8], [12, 21, 31], ['#8FA3D9', '#8FA3D9', SI], 3.6) + mueve(ele(0, 0, 5), '64 14;50 20;40 20;64 14', 2.4) : capas(40, 50, '11+', [2, 8, 1], [12, 21, 31], ['#8FA3D9', '#8FA3D9', AM], 3.6) + capas(120, 50, '11+', [2, 8], [12, 24], ['#8FA3D9', SI], 3.6) + mueve(ele(0, 0, 5), '78 18;92 6;96 4;78 18', 2.4)) + meF(73, 50, 87, 50, '#fff', 2) + ion(40, 102, k ? 'Cl' : 'Na', '', 18) + ion(120, 102, k ? 'Cl' : 'Na', k ? '1−' : '1+', 18, SI), N[k]);
  LAM.octetona.rejilla = 2;

  tiraF('excepoct', () => [
    esc3('Dos hidrógenos comparten dos electrones', C(94, 58, 38, CE, ' fill-opacity=".18"' + st(CE, 1.8)) + C(146, 58, 38, CE, ' fill-opacity=".18"' + st(CE, 1.8)) + at(82, 58, 15, 'H', 'H') + at(158, 58, 15, 'H', 'H') + G('translate(120 58)', gira(ele(0, -9, 5) + ele(0, 9, 5), 3)) + T(120, 124, '2 electrones', 16, AM)),
    esc3('El boro con seis electrones', [[-90], [30], [150]].map(g => { const a = g[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), X = 120, Y = 62; return at(X + 48 * c, Y + 44 * s, 14, 'Cl', 'F') + pep(X + 25 * c - 5 * s, Y + 24 * s + 5 * c) + pep(X + 25 * c + 5 * s, Y + 24 * s - 5 * c); }).join('') + at(120, 62, 16, 'Y', 'B') + T(120, 124, '6 electrones', 16, AM)),
    esc3('El azufre con doce electrones', [0, 60, 120, 180, 240, 300].map(g => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), X = 120, Y = 58; return at(X + 60 * c, Y + 48 * s, 11, 'Cl', 'F') + pep(X + 34 * c - 5 * s, Y + 30 * s + 5 * c) + pep(X + 34 * c + 5 * s, Y + 30 * s - 5 * c); }).join('') + at(120, 58, 18, 'S', 'S') + T(120, 129, '12 electrones', 16, AM))]);

  // ===== Enlace iónico =====
  LAM.transfiere = N => {
    const H = 300, d = 'M168 138Q214 52 262 106';
    return lam(capas(112, 140, '11+', [2, 8, 1], [18, 36, 56], ['#8FA3D9', '#8FA3D9', AM], 5) + capas(322, 140, '17+', [2, 8, 7], [18, 38, 62], ['#8FA3D9', '#8FA3D9', CE], 5) + D(d, 0, AM, 2.6, ' stroke-dasharray="6 5"') + punta(264, 109, 48, AM) + meFl(d, ele(0, 0, 8), 2.4) + T(214, 78, '1 e⁻', 16, AM) + sm(meF(180, 158, 208, 158, NO, 4) + meF(250, 158, 222, 158, NO, 4), '1;.35;1', 1.4) + ion(112, 232, 'Na', '1+', 24, '#FF9A90') + ion(322, 238, 'Cl', '1−', 24, CE) + T(112, 254, 'catión', 14, GR) + T(322, 260, 'anión', 14, GR) +
      L(N, 0, 74, 34, 96, 88) + L(N, 1, 346, 34, 336, 80) + L(N, 2, 217, 282, 215, 164), H, 'El sodio cede un electrón al cloro');
  };

  LAM.redcris = N => {
    const H = 300, p = (i, j, k) => [120 + i * 84 + k * 36, 262 - j * 78 - k * 26], cl = (i, j, k) => (i + j + k) % 2 === 0; let s = '';
    for (let k = 2; k >= 0; k--) {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const a = p(i, j, k); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(v => { if (i + v[0] < 3 && j + v[1] < 3 && k + v[2] < 3) { const b = p(i + v[0], j + v[1], k + v[2]); s += D(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, 0, '#7F8FCB', 2.2); } }); }
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const a = p(i, j, k), c = cl(i, j, k), h = at(a[0], a[1], c ? 17 : 11, c ? 'Cl' : 'Na', k ? '' : c ? '−' : '+', 17); s += k ? h : mueve(h, '0 0;0 -2;0 0', 1.4 + (i + j) * .2); }
    }
    return lam(s + L(N, 0, 52, 72, 112, 98) + L(N, 1, 66, 26, 202, 104) + L(N, 2, 390, 274, 334, 236), H, 'Red cristalina del cloruro de sodio');
  };

  const par2 = (x, y, a, b, r1, r2, q) => at(x - r1, y, r1, 'Na', a, Math.min(15, r1 * .95)) + at(x + r2, y, r2, 'Cl', b, Math.min(16, r2 * .9)) + (q || '');
  const barE = (x, y, w, v, t, c) => R(x, y, w, 17, 4, c) + T(x + w + 6, y + 13, v, 13, '#fff', 'start') + (t ? T(x - 6, y + 13, t, 14, '#fff', 'end') : '');
  tiraF('reticular', () => [
    esc3('Los iones de un cristal se separan', [0, 1].map(j => [0, 1, 2, 3].map(i => { const c = (i + j) % 2; return mueve(at(66 + i * 36, 44 + j * 36, c ? 16 : 11, c ? 'Cl' : 'Na', c ? '−' : '+', 15), `${(i - 1.5) * 9} ${(j - .5) * 18};0 0;${(i - 1.5) * 9} ${(j - .5) * 18}`, 3); }).join('')).join('') + T(120, 126, 'se separan: absorbe energía', 14, AM)),
    esc3('El óxido de magnesio tiene más energía reticular', par2(52, 34, '2+', '2−', 14, 17) + barE(92, 26, 98, 3795, '', NJ) + par2(52, 86, '1+', '1−', 14, 20) + barE(98, 78, 24, 787, '', '#8FA3D9') + T(200, 58, 'MgO', 15, NJ) + T(170, 108, 'NaCl', 15, GR) + T(120, 129, 'en kJ/mol', 12, GR)),
    esc3('El fluoruro de litio tiene más energía reticular', par2(50, 34, 'Li⁺', 'F⁻', 11, 14) + barE(92, 26, 94, 1030, '', NJ) + par2(54, 86, 'K⁺', 'Br⁻', 19, 24) + barE(108, 78, 60, 671, '', '#8FA3D9') + T(200, 58, 'LiF', 15, NJ) + T(200, 108, 'KBr', 15, GR) + T(120, 129, 'en kJ/mol', 12, GR))]);

  const cubo = (x, y, a, f) => D(`M${x} ${y}h${a}v${a}h${-a}Z`, f || '#CFE4F7', '#7FA6CC', 2) + D(`M${x} ${y}l${a * .35} ${-a * .3}h${a}l${-a * .35} ${a * .3}Z`, '#F2F9FF', '#7FA6CC', 2) + D(`M${x + a} ${y}l${a * .35} ${-a * .3}v${a}l${-a * .35} ${a * .3}Z`, '#9CC2E4', '#7FA6CC', 2);
  tiraF('propion', () => [
    esc3('Cristal de sal que se quiebra', cubo(34, 54, 52) + D('M58 56L64 70L56 82L66 104', 0, '#2C5078', 2.6) + G('translate(114 52)', mueve(D('M-8 -34H26V-12H-8Z', '#9FB0C6', '#47546A', 2) + D('M26 -23H58', 0, '#8A5528', 8), '0 0;0 -10;0 0', 1.4)) + cubo(130, 74, 26) + G('rotate(16 196 96)', cubo(184, 78, 24)) + T(120, 129, 'duro y quebradizo', 14, AM)),
    esc3('La sal se funde a 801 grados', term(56, 18, 74, .9) + T(112, 42, '801 °C', 20, AM) + D('M118 100Q176 120 218 100L210 78Q166 92 126 78Z', '#5A6880', '#C9D3E2', 2) + E(168, 80, 42, 8, '#FF9F5A') + llama(168, 132, .5)),
    esc3('La sal se disuelve en agua', vaso(120, 116, 150, 92) + [[74, 74], [104, 96], [140, 72], [168, 98]].map((q, i) => mueve(i % 2 ? at(q[0], q[1], 13, 'Cl', 'Cl⁻', 11) : at(q[0], q[1], 9, 'Na', 'Na⁺', 9), `0 0;${i % 2 ? 6 : -6} -5;0 0`, 2 + i * .3)).join('') + agua(122, 84, .7) + agua(90, 58, .7, 40) + agua(158, 62, .7, 200) + agua(188, 76, .7, 90) + agua(56, 96, .7, 120)),
    esc3('El agua con sal enciende el foco', circ(120, mueve(at(106, 96, 8, 'Na', '+', 11), '0 0;-6 0;0 0', 1.6) + mueve(at(128, 98, 10, 'Cl', '−', 13), '0 0;6 0;0 0', 1.6), 1) + T(38, 84, 'disuelta', 14, AM))]);

  // ===== Enlace covalente =====
  LAM.comparte = N => {
    const H = 240;
    return lam(C(172, 126, 78, CE, ' fill-opacity=".2"' + st(CE, 2)) + C(268, 126, 78, SI, ' fill-opacity=".2"' + st(SI, 2)) + at(150, 126, 20, 'H', '+', 24) + at(290, 126, 20, 'H', '+', 24) + G('translate(220 126)', gira(ele(0, -15, 7) + ele(0, 15, 7), 4)) + sm(meF(174, 126, 202, 126, AM, 3.6) + meF(266, 126, 238, 126, AM, 3.6), '1;.35;1', 1.4) + T(116, 160, 'H', 22, CE) + T(324, 160, 'H', 22, SI) +
      L(N, 0, 58, 40, 142, 110) + L(N, 1, 220, 22, 221, 104) + L(N, 2, 380, 40, 330, 82), H, 'Dos hidrógenos comparten un par de electrones');
  };

  LAM.escalaen = N => {
    const H = 226, X = v => 40 + v / 3.3 * 360; let s = '<defs><linearGradient id="qEn"><stop offset="0" stop-color="#8BE04E"/><stop offset=".3" stop-color="#5CC8FF"/><stop offset=".6" stop-color="#C9A6FF"/><stop offset="1" stop-color="#FF8FBE"/></linearGradient></defs>' + R(40, 96, 360, 26, 13, 'url(#qEn)', st(OS, 2));
    s += [[0, '0'], [1.7, '1,7'], [3.3, '3,3']].map(p => D(`M${X(p[0]).toFixed(1)} 90V128`, 0, '#8FA3D9', 2.6) + T(X(p[0]).toFixed(1), 146, p[1], 14)).join('') + T(220, 170, 'diferencia de electronegatividad (ΔEN)', 12, GR);
    s += [[0, 'Cl₂', 0], [.9, 'HCl', 1], [1.4, 'H₂O', 1], [2.1, 'NaCl', 2], [3.2, 'KF', 2]].map(p => C(X(p[1] === 'Cl₂' ? .05 : p[0]).toFixed(1), 109, 6, '#fff', st(OS, 2)) + T(X(p[0] || .08).toFixed(1), 208, p[1], 13, '#FFC93C') + D(`M${X(p[0] || .05).toFixed(1)} 116V194`, 0, '#5E6E9E', 1.4, ' stroke-dasharray="3 4"')).join('');
    return lam(s + L(N, 0, 62, 24, 44, 96) + L(N, 1, 176, 50, 150, 96) + L(N, 2, 328, 24, 330, 96), H, 'Escala de diferencia de electronegatividad');
  };

  const agH = (x, y, k) => enl(x, y, x - 24 * k, y + 20 * k, 1) + enl(x, y, x + 24 * k, y + 20 * k, 1) + at(x, y, 15 * k, 'O', 'O') + at(x - 25 * k, y + 21 * k, 10 * k, 'H', 'H') + at(x + 25 * k, y + 21 * k, 10 * k, 'H', 'H');
  tiraF('propcov', () => [
    esc3('Moléculas lineal, plana y tridimensional', enl(26, 58, 58, 58, 1) + at(24, 58, 11, 'H', 'H') + at(56, 58, 17, 'Cl', 'Cl') + agH(120, 48, 1) + enl(196, 56, 196, 24, 1) + enl(196, 56, 170, 72, 1) + enl(196, 56, 222, 70, 1) + D('M196 56L204 86L212 83Z', '#D5DDF0') + at(196, 56, 14, 'C', 'C') + [[196, 22], [168, 74], [224, 71], [208, 87]].map(q => at(q[0], q[1], 9, 'H', 'H')).join('') + T(40, 118, 'lineal', 14, AM) + T(120, 118, 'plana', 14, AM) + T(196, 118, 'tetraedro', 14, AM)),
    esc3('El azúcar se funde a 186 grados', term(56, 18, 74, .3, '#5CC8FF') + T(114, 42, '186 °C', 20, AM) + D('M118 100Q176 120 218 100L210 78Q166 92 126 78Z', '#5A6880', '#C9D3E2', 2) + E(168, 80, 42, 8, '#E0A050') + llama(168, 130, .36)),
    esc3('Azúcar sólida, agua líquida y oxígeno gaseoso', cubo(20, 52, 32, '#fff') + gota(120, 62, 1.7) + [[180, 40], [214, 60], [188, 80]].map((q, i) => mueve(at(q[0] - 6, q[1], 8, 'O') + at(q[0] + 6, q[1], 8, 'O'), `0 0;${i % 2 ? -7 : 7} -5;0 0`, 1.6 + i * .3)).join('') + T(42, 118, 'sólido', 14, AM) + T(120, 118, 'líquido', 14, AM) + T(198, 118, 'gas', 14, AM)),
    esc3('El agua con azúcar no enciende el foco', circ(120, [[104, 92], [122, 102], [138, 90]].map(q => D(`M${q[0] - 7} ${q[1]}l3.500 -6h7l3.500 6l-3.500 6h-7Z`, '#fff', '#C9A66B', 1.6)).join(''), 0) + T(36, 84, 'azúcar', 14, AM))]);

  LAM.covalentes = (N, _, k) => cel([
    () => enl(48, 50, 112, 50, 1) + at(48, 50, 24, 'Cl', 'Cl') + at(112, 50, 24, 'Cl', 'Cl') + T(80, 98, '1 par', 13, '#FFC93C'),
    () => enl(48, 50, 112, 50, 2) + at(48, 50, 22, 'O', 'O') + at(112, 50, 22, 'O', 'O') + T(80, 98, '2 pares', 13, '#FFC93C'),
    () => enl(48, 50, 112, 50, 3) + at(48, 50, 22, 'N', 'N') + at(112, 50, 22, 'N', 'N') + T(80, 98, '3 pares', 13, '#FFC93C')][k](), N[k]);
  LAM.covalentes.rejilla = 3;

  LAM.origenpar = (N, _, k) => cel(k ? par(56, 60, 90) + meF(82, 60, 100, 60, NJ, 3.4) + enl(44, 60, 44, 24, 1) + enl(44, 60, 14, 80, 1) + enl(44, 60, 66, 92, 1) + at(44, 60, 17, 'N', 'N') + at(44, 22, 10, 'H', 'H') + at(14, 82, 10, 'H', 'H') + at(68, 94, 10, 'H', 'H') + mueve(at(0, 0, 13, 'H', 'H⁺', 13), '118 60;136 60;118 60', 2.6) + T(118, 28, '2 e⁻ del N', 14, AM) : at(44, 52, 16, 'H', 'H') + at(118, 52, 25, 'Cl', 'Cl') + E(78, 52, 13, 22, AM, ' fill-opacity=".16"' + st(AM, 2)) + mueve(aspa(78, 43, AM), '0 0;-3 0;0 0', 1.8) + mueve(pep(78, 62), '0 0;3 0;0 0', 1.8) + D('M50 34Q62 24 72 36', 0, AM, 2, ' stroke-dasharray="3 3"') + D('M102 76Q90 82 82 70', 0, CE, 2, ' stroke-dasharray="3 3"') + T(44, 98, '1 e⁻', 16, AM) + T(118, 98, '1 e⁻', 16, CE), N[k]);
  LAM.origenpar.rejilla = 2;

  LAM.polarenl = (N, _, k) => cel(k ? D('M26 50C26 30 48 34 66 26C96 10 140 18 140 50C140 82 96 90 66 74C48 66 26 70 26 50Z', CE, CE, 2, ' fill-opacity=".2"') + at(46, 50, 13, 'H', 'H') + at(108, 50, 22, 'Cl', 'Cl') + mueve(pep(74, 44) + pep(74, 56), '0 0;5 0;0 0', 1.8) + ion(24, 28, 'δ', '+', 18, '#FF9A90') + ion(148, 24, 'δ', '−', 18, CE) + meF(50, 98, 110, 98, AM, 3.6) : E(80, 50, 62, 32, CE, ' fill-opacity=".2"' + st(CE, 2)) + at(46, 50, 20, 'Cl', 'Cl') + at(114, 50, 20, 'Cl', 'Cl') + G('translate(80 50)', gira(pep(0, -8) + pep(0, 8), 4)) + T(80, 100, 'al centro', 14, AM), N[k]);
  LAM.polarenl.rejilla = 2;

  LAM.sigmapi = (N, _, k) => cel(D('M14 52H146', 0, '#5E6E9E', 1.4, ' stroke-dasharray="4 4"') + (k ? [48, 112].map(x => lb(x, 52, 0, 'url(#qY)', 38, 20) + lb(x, 52, 180, 'url(#qX)', 38, 20)).join('') + sm(D('M52 22Q80 10 108 22M52 82Q80 94 108 82', 0, '#FFD21A', 4), '1;.3;1', 1.8) + T(80, 56, 'π', 20, '#FFD21A') : mueve(lb(24, 52, 90, 'url(#qP)', 54, 22), '-4 0;2 0;-4 0', 2.4) + mueve(lb(136, 52, 270, 'url(#qCl)', 54, 22), '4 0;-2 0;4 0', 2.4) + E(80, 52, 9, 13, '#FFD21A', ' fill-opacity=".9"') + T(80, 100, 'σ', 20, '#FFD21A')) + C(k ? 48 : 24, 52, 5, '#fff', st(OS, 1.4)) + C(k ? 112 : 136, 52, 5, '#fff', st(OS, 1.4)), N[k]);
  LAM.sigmapi.rejilla = 2;

  LAM.parenlace = (N, _, k) => cel([
    () => mueve(at(34, 52, 14, 'H', 'H'), '0 0;6 0;0 0', 2) + mueve(at(126, 52, 22, 'Cl', 'Cl'), '0 0;-6 0;0 0', 2) + D('M52 52L66 46L74 58L84 46L92 58L102 52', 0, AM, 3) + meF(36, 18, 12, 18, NJ, 2.4) + meF(124, 18, 148, 18, NJ, 2.4) + T(80, 100, '431 kJ/mol', 17, AM),
    () => at(54, 46, 20, 'H') + at(100, 46, 28, 'Cl') + T(54, 41, 'H', 15, '#10142A') + T(100, 41, 'Cl', 18, '#10142A') + C(54, 47, 2.6, '#10142A') + C(100, 47, 2.6, '#10142A') + D('M54 47V88M100 47V88', 0, '#fff', 1.6, ' stroke-dasharray="4 3"') + D('M58 84H96M64 80L57 84L64 88M90 80L97 84L90 88', 0, AM, 2.6) + T(77, 104, '127 pm', 16, AM),
    () => D('M80 38L28 80M80 38L132 80', 0, '#8FA3D9', 1.8, ' stroke-dasharray="5 4"') + enl(80, 36, 46, 64, 1) + enl(80, 36, 114, 64, 1) + at(80, 34, 19, 'O', 'O') + at(42, 67, 13, 'H', 'H') + at(118, 67, 13, 'H', 'H') + sm(D('M56 57Q80 78 104 57', 0, AM, 3.4), '1;.35;1', 1.6) + T(80, 98, '104,5°', 17, AM)][k](), N[k]);
  LAM.parenlace.rejilla = 3;

  tiraF('variaenl', () => [
    esc3('Tres enlaces entre carbonos: 154, 134 y 120 pm', [[1, 74, 154], [2, 62, 134], [3, 52, 120]].map((q, i) => { const y = 24 + i * 42, a = 88 - q[1] / 2, b = 88 + q[1] / 2; return enl(a, y, b, y, q[0]) + at(a, y, 14, 'C', 'C') + at(b, y, 14, 'C', 'C') + T(196, y + 6, q[2] + ' pm', 16, AM); }).join('')),
    esc3('Enlaces H–F, H–Cl y H–Br: 92, 127 y 141 pm', [['F', 'X', 13, 32, 92], ['Cl', 'Cl', 18, 42, 127], ['Br', 'P', 22, 50, 141]].map((q, i) => { const y = 22 + i * 43; return enl(54, y, 54 + q[3], y, 1) + at(54, y, 11, 'H', 'H') + at(54 + q[3], y, q[2], q[1], q[0], 15) + T(192, y + 6, q[4] + ' pm', 16, AM); }).join(''))]);

  LAM.resonan = (N, _, k) => cel([[30, 66], [130, 66]].map((q, i) => k === 2 ? enl(80, 40, q[0], q[1], 1) + D(i ? 'M92 36L128 56' : 'M68 36L32 56', 0, AM, 3, ' stroke-dasharray="5 4"') : enl(80, 40, q[0], q[1], k === i ? 2 : 1, k === i ? AM : 0)).join('') + at(80, 38, 17, 'O', 'O') + at(30, 68, 17, 'O', 'O') + at(130, 68, 17, 'O', 'O') + (k === 2 ? sm(D('M22 46Q46 18 80 14Q114 18 138 46', 0, AM, 2.6), '1;.3;1', 1.8) + T(80, 104, '128 pm cada uno', 14, AM) : T(80, 104, k ? 'doble a la derecha' : 'doble a la izquierda', 13, GR)), N[k]);
  LAM.resonan.rejilla = 3;

  // ===== Enlace metálico =====
  LAM.marelec = N => {
    const H = 250; let s = R(56, 62, 328, 164, 16, '#26407E', st('#8FB6E8', 2.4));
    [0, 1, 2].forEach(j => { for (let i = 0; i < 6; i++) s += at(88 + i * 53, 92 + j * 52, 17, 'Cu', '+', 22); });
    nub(20, 11).forEach((q, i) => { const y = [66, 118, 170, 221][i % 4] + (i % 4 ? 0 : 5) - (i % 4 === 3 ? 4 : 0), x = 70 + q[0] * 120, b = 200 + q[1] * 160; s += mueve(ele(0, 0, 5), `${x.toFixed(0)} ${y};${b.toFixed(0)} ${y};${x.toFixed(0)} ${y}`, 5 + i % 5); });
    return lam(s + L(N, 0, 92, 28, 141, 76) + L(N, 1, 322, 28, 300, 114), H, 'Cationes de un metal en un mar de electrones');
  };
  const ling = (x, y, k, c) => P(x, y, k, D('M0 30L16 0H84L100 30V54H0Z', c || '#D9733A', '#6E2E0E', 2) + D('M0 30H100M16 0L0 30M84 0L100 30', 0, '#FFD9B8', 2));
  tiraF('propmetal', () => [
    esc3('La luz se refleja en un lingote', ling(66, 60, 1.1) + sm([0, 1, 2].map(i => meF(70 + i * 24, 12, 100 + i * 24, 58, '#FFE66B', 3.4) + meF(112 + i * 24, 58, 150 + i * 24, 12, '#FFF4B0', 3)).join(''), '1;.4;1', 1.8)),
    esc3('Un cable de cobre enciende un foco', R(28, 76, 184, 26, 13, '#D9733A', st('#6E2E0E', 2)) + [0, 1, 2, 3].map(i => at(54 + i * 44, 89, 10, 'Cu', '+', 14)).join('') + [0, 1, 2, 3].map(i => mueve(ele(0, 0, 4.4), `${34 + i * 44} ${i % 2 ? 82 : 96};${70 + i * 40} ${i % 2 ? 82 : 96}`, 1.4)).join('') + D('M212 89H226V34H136M28 89H14V34H104', 0, '#FFC93C', 3) + foco(120, 32, 1)),
    esc3('Cobre en hilo y en lámina', [0, 1, 2, 3].map(i => E(64, 40 + i * 13, 34, 11, 'none', st('#E08A50', 5))).join('') + D('M134 78L156 34H226L204 78Z', '#E08A50', '#6E2E0E', 2) + D('M134 78V84H204V78M204 84L226 40V34', 0, '#8E4A1E', 2.4) + D('M156 70L170 42', 0, '#FFD9B8', 2.4) + T(64, 122, 'hilo: dúctil', 14, AM) + T(180, 122, 'lámina: maleable', 14, AM)),
    esc3('Metal sólido y mercurio líquido', ling(20, 40, .86, '#9FB0C6') + E(178, 72, 34, 16, '#C9D3E2', st('#6B7A94', 2)) + E(168, 65, 12, 4, '#fff') + mueve(C(214, 88, 7, '#C9D3E2', st('#6B7A94', 1.6)) + C(146, 92, 5, '#C9D3E2', st('#6B7A94', 1.6)), '0 0;3 -2;0 0', 1.6) + T(63, 122, 'sólido', 14, AM) + T(178, 122, 'mercurio (Hg)', 14, AM))]);

  LAM.cizalla = (N, _, k) => {
    const f = (y, d) => [0, 1, 2, 3].map(i => { const p = (i + d) % 2; return k ? at(34 + i * 28, y, 12, p ? 'Cl' : 'Na', p ? '−' : '+', 17) : at(34 + i * 28, y, 12, 'Cu', '+', 16); }).join('');
    const mv = k ? '28 -5;0 5;0 5;28 -5;28 -5' : '14 0;0 0;0 0;14 0;14 0';
    return cel(f(82, 1) + mueve(f(36, 0), mv, 4) + (k ? sm(D('M14 60L36 54L54 64L76 54L96 64L118 54L142 62', 0, NO, 3.6), '1;.2;.2;1;1', 4) + T(80, 107, 'se repelen y se quiebra', 13, '#FF9A90') : nub(12, 3).map((q, i) => mueve(ele(0, 0, 3.8), `${(18 + q[0] * 40).toFixed(0)} ${i % 2 ? 59 : 55};${(90 + q[1] * 50).toFixed(0)} ${i % 2 ? 59 : 55};${(18 + q[0] * 40).toFixed(0)} ${i % 2 ? 59 : 55}`, 3 + i % 4)).join('') + T(80, 107, 'se desliza, no se rompe', 13, SI)) + meF(6, 14, 34, 14, NJ, 4), N[k]);
  };
  LAM.cizalla.rejilla = 2;

  // ===== Forma molecular =====
  LAM.hibridos = (N, _, k) => { const g = [[90, 270], [0, 120, 240], [0, 112, 172, 248]][k], c = ['url(#qX)', 'url(#qCl)', 'url(#qP)'][k]; return cel(G('translate(80 55)', gira(g.map(a => lb(0, 0, a, c, 44, 22)).join(''), 16) + C(0, 0, 5, '#fff', st(OS, 1.5))) + T(154, 102, ['180°', '120°', '109,5°'][k], 13, '#FFC93C', 'end'), N[k]); };
  LAM.hibridos.rejilla = 3;

  LAM.geometrias = (N, _, k) => cel([
    () => enl(80, 50, 34, 50, 2) + enl(80, 50, 126, 50, 2) + at(80, 50, 17, 'C', 'C') + at(32, 50, 15, 'O', 'O') + at(128, 50, 15, 'O', 'O') + T(80, 98, 'CO₂ · 180°', 13, '#FFC93C'),
    () => enl(80, 54, 80, 18, 1) + enl(80, 54, 44, 78, 1) + enl(80, 54, 116, 78, 1) + at(80, 54, 15, 'Y', 'B', 14) + at(80, 16, 13, 'Cl', 'F') + at(42, 78, 13, 'Cl', 'F') + at(118, 78, 13, 'Cl', 'F') + T(80, 104, 'BF₃ · 120°', 13, '#FFC93C'),
    () => enl(80, 48, 80, 14, 1) + enl(80, 48, 42, 66, 1) + enl(80, 48, 120, 60, 1) + D('M80 48L96 84L104 80Z', '#D5DDF0') + at(80, 48, 16, 'C', 'C') + at(80, 13, 10, 'H', 'H') + at(40, 67, 10, 'H', 'H') + at(122, 61, 10, 'H', 'H') + at(100, 82, 11, 'H', 'H') + T(36, 100, 'CH₄', 13, '#FFC93C') + T(132, 100, '109,5°', 12, '#FFC93C'),
    () => par(80, 44, 0) + enl(80, 46, 42, 74, 1) + enl(80, 46, 118, 74, 1) + D('M80 46L74 84L84 84Z', '#D5DDF0') + at(80, 46, 16, 'N', 'N') + at(40, 75, 10, 'H', 'H') + at(120, 75, 10, 'H', 'H') + at(79, 86, 11, 'H', 'H') + T(24, 102, 'NH₃', 13, '#FFC93C') + T(136, 102, '107°', 12, '#FFC93C'),
    () => par(76, 48, -38) + par(84, 48, 38) + enl(80, 50, 44, 80, 1) + enl(80, 50, 116, 80, 1) + at(80, 50, 18, 'O', 'O') + at(42, 82, 11, 'H', 'H') + at(118, 82, 11, 'H', 'H') + T(24, 26, 'H₂O', 13, '#FFC93C') + T(136, 26, '104,5°', 12, '#FFC93C'),
    () => par(80, 42, 0) + enl(80, 46, 38, 72, 2) + enl(80, 46, 122, 72, 2) + at(80, 46, 18, 'S', 'S') + at(36, 74, 14, 'O', 'O') + at(124, 74, 14, 'O', 'O') + T(80, 100, 'SO₂ · 119°', 12, '#FFC93C')][k](), N[k]);
  LAM.geometrias.rejilla = 3;

  LAM.polaridad = (N, _, k) => cel(k ? enl(80, 34, 46, 64, 1) + enl(80, 34, 114, 64, 1) + at(80, 34, 18, 'O', 'O') + at(44, 66, 12, 'H', 'H') + at(116, 66, 12, 'H', 'H') + T(110, 24, 'δ⁻', 14, '#FF9A90') + T(22, 62, 'δ⁺', 14, '#5CC8FF') + T(140, 62, 'δ⁺', 14, '#5CC8FF') + sm(meF(80, 96, 80, 62, '#8BE04E', 4), '1;.4;1', 1.6) + T(80, 106, 'μ ≠ 0', 12, '#8BE04E') : enl(80, 44, 34, 44, 2) + enl(80, 44, 126, 44, 2) + at(80, 44, 16, 'C', 'C') + at(32, 44, 15, 'O', 'O') + at(128, 44, 15, 'O', 'O') + sm(meF(70, 74, 28, 74, '#FF8FBE', 4) + meF(90, 74, 132, 74, '#FF8FBE', 4), '1;.4;1', 1.6) + T(80, 100, 'se anulan: μ = 0', 13, '#FF8FBE'), N[k]);
  LAM.polaridad.rejilla = 2;

  // ===== Fuerzas intermoleculares =====
  const hcl = (x, y, k, z) => { k = k || 1; return enl(x - 15 * k, y, x + 10 * k, y, 1) + at(x - 17 * k, y, 11 * k, 'H', z ? '' : 'H') + at(x + 9 * k, y, 18 * k, 'Cl', z ? '' : 'Cl', 15 * k); };
  LAM.intraenter = (N, _, k) => cel(k ? mueve(hcl(38, 50), '0 0;3 0;0 0', 1.8) + mueve(hcl(124, 50), '0 0;-3 0;0 0', 1.8) + pt('M69 50H94') + T(80, 98, 'débil', 17, AM) : sm(D('M60 50H90', 0, AM, 12), '1;.5;1', 1.6) + at(44, 50, 18, 'H', 'H') + at(114, 50, 27, 'Cl', 'Cl') + T(80, 98, 'fuerte', 17, AM), N[k]);
  LAM.intraenter.rejilla = 2;

  LAM.dipdip = N => {
    const H = 200, y = 112, X = [84, 220, 356];
    return lam(X.map((x, i) => mueve(hcl(x, y, 1.7), `0 0;${[4, 0, -4][i]} 0;0 0`, 2) + ion(x - 32, y + 44, 'δ', '+', 20, '#FF9A90') + ion(x + 18, y + 52, 'δ', '−', 20, CE)).join('') + pt(`M134 ${y}H168`) + pt(`M270 ${y}H304`) + L(N, 0, 220, 32, 193, y - 17) + L(N, 1, 372, 32, 372, y - 28) + L(N, 2, 78, 32, 150, y - 5), H, 'Moléculas de HCl que se atraen');
  };

  const ag2 = (x, y, a, b, k) => { k = k || 1; const q = g => [x + 30 * k * Math.cos(g * Math.PI / 180), y + 30 * k * Math.sin(g * Math.PI / 180)], A = q(a), B = q(b); return enl(x, y, A[0], A[1], 1) + enl(x, y, B[0], B[1], 1) + at(x, y, 18 * k, 'O', 'O') + at(A[0], A[1], 11 * k, 'H', 'H') + at(B[0], B[1], 11 * k, 'H', 'H'); };
  LAM.puenteh = N => {
    const H = 320, x = 220, y = 160;
    return lam(pt('M160 201L122 228') + pt('M280 201L318 228') + pt('M206 142L166 102') + pt('M234 142L274 102') + ag2(x, y, 145, 35, 1.5) + ag2(104, 242, 200, 95, 1.2) + ag2(336, 242, -20, 85, 1.2) + ag2(134, 70, 45, 160, 1.2) + ag2(306, 70, 135, 20, 1.2) + L(N, 0, 356, 128, 300, 214) + L(N, 1, 76, 134, 198, 172) + L(N, 2, 220, 34, 220, 132), H, 'Una molécula de agua con cuatro puentes de hidrógeno');
  };

  tiraF('dondeph', () => [
    esc3('Moléculas de fluoruro de hidrógeno', [[40, 78], [112, 44], [184, 78]].map(q => enl(q[0] - 14, q[1], q[0] + 14, q[1], 1) + at(q[0] - 14, q[1], 11, 'H', 'H') + at(q[0] + 12, q[1], 16, 'X', 'F')).join('') + pt('M68 68L90 52') + pt('M140 52L160 70')),
    esc3('Agua y etanol unidos por un puente de hidrógeno', ag2(60, 60, 0, 130, 1.1) + pt('M106 60H132') + enl(150, 60, 184, 82, 1) + enl(184, 82, 216, 62, 1) + enl(150, 60, 150, 30, 1) + at(150, 60, 17, 'O', 'O') + at(150, 28, 11, 'H', 'H') + at(184, 82, 14, 'C', 'C') + at(216, 62, 14, 'C', 'C') + T(56, 124, 'agua', 14, AM) + T(182, 124, 'etanol', 14, AM)),
    esc3('Dos moléculas de amoniaco', [62, 178].map((x, i) => enl(x, 58, x, 24, 1) + enl(x, 58, x - 26, 82, 1) + enl(x, 58, x + (i ? 26 : 32), i ? 82 : 58, 1) + at(x, 58, 17, 'N', 'N') + at(x, 22, 11, 'H', 'H') + at(x - 26, 84, 11, 'H', 'H') + at(x + (i ? 26 : 34), i ? 84 : 58, 11, 'H', 'H')).join('') + pt('M112 58H156')),
    esc3('Pares de bases del ADN', [['A', 'T', 2, '#FF9F5A', '#8BE04E'], ['G', 'C', 3, '#5CC8FF', '#FF8FBE'], ['T', 'A', 2, '#8BE04E', '#FF9F5A']].map((q, i) => { const y = 26 + i * 40; return R(44, y - 13, 58, 26, 5, q[3], st(OS, 1.6)) + R(138, y - 13, 58, 26, 5, q[4], st(OS, 1.6)) + T(73, y + 6, q[0], 17, '#10142A') + T(167, y + 6, q[1], 17, '#10142A') + (q[2] === 3 ? [-8, 0, 8] : [-5, 5]).map(d => pt(`M106 ${y + d}H135`)).join(''); }).join('') + R(30, 6, 14, 118, 5, '#8794AE', st(OS, 1.4)) + R(196, 6, 14, 118, 5, '#8794AE', st(OS, 1.4)))]);

  LAM.london = (N, _, k) => {
    const m = (x, d) => E(x, 50, 31, 25, 'url(#qX)', ' fill-opacity=".8"' + st('#A6F1FF', 1.6)) + mueve([[-18, -8], [-8, 10], [4, -12], [12, 8], [18, -4], [-2, 0]].map(q => pep(x + (d ? q[0] * .45 + d : q[0]), 50 + q[1])).join(''), d ? `0 0;${-d} 0;0 0` : '0 0;2 2;-2 -1;0 0', 2.4), dl = x => ion(x - 24, 92, 'δ', '−', 17, CE) + ion(x + 26, 92, 'δ', '+', 17, '#FF9A90');
    return cel(k === 2 ? m(42, -13) + m(118, -13) + dl(42) + dl(118) + pt('M75 50H86') : m(80, k ? -13 : 0) + (k ? dl(80) : T(80, 98, 'sin polos', 14, GR)), N[k]);
  };
  LAM.london.rejilla = 3;

  tiraF('licua', () => [
    esc3('Halógenos: gas, líquido y sólido', [['F₂', 6, 38, 'X'], ['Cl₂', 8, 38, 'Cl'], ['Br₂', 10, 24, 'P'], ['I₂', 12, 0, 'Y']].map((q, i) => { const x = 32 + i * 59; return (i < 2 ? [[-10, 34], [10, 62], [-8, 86]] : i === 2 ? [[-12, 90], [12, 88], [0, 72]] : [[0, 92], [0, 68], [0, 44]]).map((p, j) => mueve(at(x + p[0] - q[1] * .8, p[1], q[1], q[3]) + at(x + p[0] + q[1] * .8, p[1], q[1], q[3]), i < 2 ? `0 0;${j % 2 ? -5 : 5} -5;0 0` : i === 2 ? `0 0;${j % 2 ? 2 : -2} 0;0 0` : '0 0;0 0', 1.5 + j * .3)).join('') + T(x, 124, q[0], 16, AM); }).join('') + T(61, 16, 'gases', 13, GR) + T(150, 16, 'líquido', 13, GR) + T(209, 16, 'sólido', 13, GR)),
    esc3('El butano gaseoso se comprime y se vuelve líquido', [0, 1].map(k => { const x = 30 + k * 120; return R(x, 18, 60, 92, 6, 'rgba(200,225,255,.12)', st('#9FC0EA', 2.4)) + (k ? R(x + 3, 78, 54, 30, 4, 'url(#qAg)') : '') + R(x + 2, k ? 60 : 22, 56, 8, 2, '#9FB0C6', st(OS, 1.2)) + D(`M${x + 30} ${k ? 60 : 22}V6`, 0, '#9FB0C6', 5) + nub(8, 6 + k).map((q, i) => mueve(D(`M${(x + 10 + q[0] * 34).toFixed(0)} ${((k ? 84 : 40) + q[1] * (k ? 18 : 58)).toFixed(0)}l4 -4l4 4l4 -4`, 0, '#fff', 3), `0 0;${i % 2 ? 3 : -3} ${k ? 0 : -4};0 0`, 1.6 + i % 3 * .3)).join('') + T(x + 30, 128, k ? 'líquido' : 'gas', 15, AM); }).join('') + meF(102, 64, 138, 64, '#fff', 4) + T(120, 52, '↑ P', 14, AM) + T(120, 86, '↓ T', 14, CE))]);

  LAM.iondip = N => {
    const H = 250, y = 136, ro = (x, r, inv) => [0, 60, 120, 180, 240, 300].map(g => { const a = g * Math.PI / 180; return agua(+(x + r * Math.cos(a)).toFixed(1), +(y + r * Math.sin(a)).toFixed(1), 1.25, inv ? g + 90 : g - 90); }).join('');
    return lam(ro(118, 56, 0) + ro(322, 64, 1) + at(118, y, 21, 'Na', 'Na⁺', 17) + at(322, y, 28, 'Cl', 'Cl⁻', 20) + [0, 60, 120, 180, 240, 300].map(g => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pt(`M${118 + 25 * c} ${y + 25 * s}L${118 + 42 * c} ${y + 42 * s}`) + pt(`M${322 + 32 * c} ${y + 32 * s}L${322 + 48 * c} ${y + 48 * s}`); }).join('') + L(N, 0, 66, 30, 112, 116) + L(N, 1, 376, 30, 330, 108) + L(N, 2, 218, 30, 254, 130), H, 'El agua rodea a los iones de la sal');
  };

  LAM.ebullhid = N => {
    const H = 330, X = i => 122 + i * 82, Y = t => +(252 - (t + 180) * .72).toFixed(1), d = [['#5CC8FF', [100, -60, -41, -2], ['H₂O', 'H₂S', 'H₂Se', 'H₂Te']], ['#8BE04E', [20, -85, -67, -35], ['HF', 'HCl', 'HBr', 'HI']], ['#C9A6FF', [-33, -88, -62, -17], ['NH₃', 'PH₃', 'AsH₃', 'SbH₃']], ['#FF9F5A', [-161, -112, -88, -52], ['CH₄', 'SiH₄', 'GeH₄', 'SnH₄']]];
    const s = ejes(64, 262, 352, 226, 'Periodo del elemento', 'Temperatura de ebullición (°C)', 13, 44) + [-150, -100, -50, 0, 50, 100].map(t => T(56, Y(t) + 4, t, 11, GR, 'end')).join('') + [2, 3, 4, 5].map((p, i) => T(X(i), 277, '', 1) + C(X(i), 262, 3, '#8FA3D9')).join('') + d.map(x => D('M' + x[1].map((t, i) => X(i) + ' ' + Y(t)).join('L'), 0, x[0], 3) + x[1].map((t, i) => C(X(i), Y(t), 5.4, x[0], st(OS, 1.4))).join('')).join('') + d.map((x, j) => T(X(0) - 8, Y(x[1][0]) - 9, x[2][0], 13, x[0], 'end') + T(X(3) + 8, Y(x[1][3]) + [-2, 5, 3, 9][j], x[2][3], 11, x[0], 'start')).join('') + sm(C(X(0), Y(100), 13, 'none', st('#FFD21A', 2.4)) + C(X(0), Y(20), 13, 'none', st('#FFD21A', 2.4)) + C(X(0), Y(-33), 13, 'none', st('#FFD21A', 2.4)), '1;.2;1', 1.6);
    return lam(s + L(N, 0, 270, 50, X(0) + 10, Y(100) + 2) + L(N, 1, 330, 236, X(1), Y(-112)), H, 'Temperatura de ebullición de los hidruros');
  };

  // ===== Ejemplos resueltos: cada capa sale con su paso (la última, con la respuesta) =====
  const capa = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`;
  LAM.ejlewis = () => {
    const X = 92, Y = 88;
    return cel(T(X, Y + 16, 'S', 54, '#fff') +
      capa(1, ion(214, 50, '3s', '2', 24, CE) + ion(264, 50, '3p', '4', 24, CE) + T(238, 24, 'último nivel', 14, GR)) +
      capa(2, T(238, 84, '2 + 4 = 6 e⁻', 18, CE) + [0, 1, 2, 3, 4, 5].map(i => pep(203 + i * 14, 102)).join('')) +
      capa(3, [[X, Y - 40], [X + 40, Y], [X, Y + 40], [X - 40, Y]].map((q, i) => C(q[0] - (i % 2 ? 0 : 7), q[1] - (i % 2 ? 7 : 0), 6, AM, st('#8A5A00', 1))).join('')) +
      capa(4, sm(C(X + 7, Y - 40, 6, SI, st('#1F5A0C', 1)) + C(X + 7, Y + 40, 6, SI, st('#1F5A0C', 1)), '1;.35;1', 1.6)) +
      capa(5, past(238, 140, '2 pares', 104, 17) + past(238, 176, '2 solos', 104, 17)), 'Notación Lewis del azufre', 320, 204);
  };
  LAM.ejbf3 = () => {
    const X = 118, Y = 98, d = [-90, 30, 150].map(g => [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180)]);
    return cel(T(X, Y + 11, 'B', 32, '#fff') + d.map(q => T(X + 74 * q[0], Y + 74 * q[1] + 9, 'F', 27, SI)).join('') +
      capa(1, d.map(q => pep(X + 28 * q[0] - 6 * q[1], Y + 28 * q[1] + 6 * q[0])).join('') + T(262, 46, 'B: 3 e⁻', 18, CE)) +
      capa(2, d.map(q => C(X + 28 * q[0] + 6 * q[1], Y + 28 * q[1] - 6 * q[0], 4, AM, st('#8A5A00', 1)) + meF(X + 58 * q[0] + 13 * q[1], Y + 58 * q[1] - 13 * q[0], X + 37 * q[0] + 9 * q[1], Y + 37 * q[1] - 9 * q[0], AM, 2.6)).join('') + T(262, 78, '+ 3 de los F', 16, AM)) +
      capa(3, sm(C(X, Y, 40, 'none', st(SI, 3.6)), '1;.3;1', 1.6) + T(262, 112, '3 × 2 = 6', 19, SI)) +
      capa(4, past(258, 152, '6 electrones', 108, 16)), 'Electrones que rodean al boro', 320, 200);
  };
  const corch = (x, y, w, h) => D(`M${x - w + 7} ${y - h}H${x - w}V${y + h}H${x - w + 7}M${x + w - 7} ${y - h}H${x + w}V${y + h}H${x + w - 7}`, 0, '#fff', 2.8);
  const anion = (x, y, t, q, n) => (n ? T(x - 48, y + 9, n, 24, AM) : '') + lew(x, y, t, '2222', SI) + corch(x, y, 28, 29) + T(x + 42, y - 16, q, 17, CE);
  LAM.ejiones = a => {
    const al = a !== 'MgBr2';
    if (al) {
      const X = [36, 98, 160, 222, 284], Y = 62;
      return cel(X.map((x, i) => i % 2 ? T(x, Y + 7, 'Al', 21, '#E2C4FF') : T(x, Y + 7, 'O', 22, '#fff')).join('') +
        capa(1, [['1122', 0], ['2121', 2], ['1221', 4]].map(q => lew(X[q[1]], Y, '', q[0], CE)).join('') + [1, 3].map(i => aspa(X[i], Y - 19) + aspa(X[i] - 19, Y) + aspa(X[i] + 19, Y)).join('')) +
        capa(2, D(`M94 38Q68 12 41 36M226 38Q252 12 279 36`, 0, AM, 2.8) + punta(39, 38, 135, AM) + punta(281, 38, 45, AM) + [[73, 60], [123, 135], [197, 185], [247, 260]].map(q => meF(q[0], Y, q[1], Y, AM, 1.8)).join('') + T(160, 114, '6 electrones', 16, AM)) +
        capa(3, T(62, 163, '2', 24, AM) + ion(96, 163, 'Al', '3+', 25, '#FF9A90') + anion(226, 155, 'O', '2−', '3')) +
        capa(4, past(160, 208, 'se transfieren 6 e⁻', 170, 16)), 'Formación del óxido de aluminio', 320, 232);
    }
    const Y = 60;
    return cel(T(66, Y + 7, 'Br', 23, '#fff') + T(160, Y + 7, 'Mg', 23, '#E2C4FF') + T(254, Y + 7, 'Br', 23, '#fff') +
      capa(1, lew(66, Y, '', '2122', CE) + lew(254, Y, '', '2221', CE) + aspa(137, Y) + aspa(183, Y)) +
      capa(2, D(`M133 50Q110 24 90 48M187 50Q210 24 230 48`, 0, AM, 2.8) + punta(88, 51, 130, AM) + punta(232, 51, 50, AM) + T(108, 26, '1 e⁻', 15, AM) + T(212, 26, '1 e⁻', 15, AM)) +
      capa(3, ion(84, 142, 'Mg', '2+', 26, '#FF9A90') + anion(212, 134, 'Br', '1−', '2')) +
      capa(4, past(160, 188, 'cada Br: 8 electrones', 176, 16)), 'Formación del bromuro de magnesio', 320, 214);
  };
  LAM.ejagua = () => {
    const Y = 52;
    return cel(T(70, Y + 7, 'H', 24, '#fff') + T(160, Y + 7, 'O', 24, '#FF9A90') + T(250, Y + 7, 'H', 24, '#fff') +
      capa(1, lew(160, Y, '', '2121', CE) + aspa(90, Y) + aspa(230, Y)) +
      capa(2, [[116, 94, 138], [204, 226, 182]].map(q => sm(E(q[0], Y, 36, 15, AM, ' fill-opacity=".14"' + st(AM, 3)), '1;.5;1', 1.8)).join('') + T(116, 88, '1 par', 15, AM) + T(204, 88, '1 par', 15, AM)) +
      capa(3, enl(148, 131, 118, 154, 1, SI) + enl(172, 131, 202, 154, 1, SI) + T(160, 130, 'O', 25, '#FF9A90') + T(108, 170, 'H', 24, '#fff') + T(212, 170, 'H', 24, '#fff')) +
      capa(4, sm([[144, 108], [152, 102], [168, 102], [176, 108]].map(q => pep(q[0], q[1], AM)).join(''), '1;.4;1', 1.6) + past(160, 200, '2 enlaces y 2 pares libres', 206, 16)), 'Estructura Lewis del agua', 320, 224);
  };
  LAM.ejsigma = () => {
    const Y = 80, mk = (x, y, t, c) => C(x, y, 9, c) + T(x, y + 5, t, 14, '#10142A');
    return cel(enl(34, Y, 88, Y, 1) + enl(88, Y, 158, Y, 3) + enl(158, Y, 228, Y, 1) + enl(228, Y, 284, Y, 1) + enl(228, Y, 228, 30, 1) + enl(228, Y, 228, 130, 1) + [88, 158, 228].map(x => at(x, Y, 16, 'C', 'C')).join('') + [[32, Y], [286, Y], [228, 28], [228, 132]].map(q => at(q[0], q[1], 11, 'H', 'H')).join('') +
      capa(1, mk(58, Y, 'σ', CE) + mk(260, Y, 'σ', CE) + mk(228, 53, 'σ', CE) + mk(228, 107, 'σ', CE) + T(52, 178, '4 σ', 19, CE)) +
      capa(2, mk(193, Y, 'σ', AM) + T(108, 178, '+ 1 σ', 19, AM)) +
      capa(3, mk(123, Y, 'σ', SI) + mk(123, 53, 'π', RS) + mk(123, 107, 'π', RS) + T(196, 178, '+ 1 σ + 2 π', 19, SI)) +
      capa(4, past(160, 210, '6 σ y 2 π', 110, 18)), 'Enlaces sigma y pi del propino', 320, 234);
  };
  LAM.ejgeom = () => cel(T(36, 58, 'H', 24, '#fff') + T(82, 58, 'O', 24, '#FF9A90') + T(128, 58, 'H', 24, '#fff') + D('M48 50H68M96 50H116', 0, '#A9B6DA', 3.6) +
    capa(1, sm(D('M48 50H68M96 50H116', 0, CE, 6), '1;.4;1', 1.8) + T(58, 86, 'σ', 18, CE) + T(106, 86, 'σ', 18, CE)) +
    capa(2, [[76, 30], [88, 30], [76, 70], [88, 70]].map(q => pep(q[0], q[1], CE)).join('') + T(82, 108, '2 pares libres', 14, CE)) +
    capa(3, T(82, 146, '2 + 2 = 4', 19, AM) + ion(82, 174, 'sp', '3', 22, AM)) +
    capa(4, par(224, 72, -36) + par(232, 72, 36) + D('M188 118Q228 146 268 118', 0, SI, 3.4) + enl(228, 78, 178, 122, 1) + enl(228, 78, 278, 122, 1) + at(228, 76, 21, 'O', 'O') + at(174, 125, 14, 'H', 'H') + at(282, 125, 14, 'H', 'H') + T(228, 156, '104,5°', 18, SI)) +
    capa(5, past(228, 188, 'angular', 96, 17)), 'Geometría del agua', 320, 212);
  LAM.ejpolar = () => {
    const A = [84, 92], B = [236, 84], f = [[84, 40], [38, 120], [130, 120]], h = [[190, 118], [236, 134], [282, 118]];
    const al = (p, q, a, b, c) => { const l = (u, v, t) => u + (v - u) * t; return meF(l(p[0], q[0], a), l(p[1], q[1], a), l(p[0], q[0], b), l(p[1], q[1], b), c, 4.4); };
    return cel(ion(84, 20, 'BF₃', '', 19) + ion(236, 20, 'NH₃', '', 19) + D('M160 14V196', 0, '#5E6E9E', 1.6, ' stroke-dasharray="5 5"') +
      capa(1, par(B[0], B[1] - 4, 0) + f.map(q => enl(A[0], A[1], q[0], q[1], 1)).join('') + h.map(q => enl(B[0], B[1], q[0], q[1], 1)).join('') + at(A[0], A[1], 15, 'Y', 'B') + at(B[0], B[1], 17, 'N', 'N') + f.map(q => at(q[0], q[1], 13, 'X', 'F')).join('') + h.map(q => at(q[0], q[1], 11, 'H', 'H')).join('') + T(84, 152, 'plana', 14, CE) + T(236, 160, 'piramidal', 14, CE)) +
      capa(2, sm(f.map(q => al(A, q, .3, .74, AM)).join('') + h.map(q => al(q, B, .24, .66, AM)).join(''), '1;.5;1', 1.8)) +
      capa(3, T(84, 174, 'suma = 0', 16, SI) + meF(298, 100, 298, 46, SI, 6) + T(236, 180, 'suma ≠ 0', 16, SI)) +
      capa(4, past(84, 204, 'apolar', 88, 17) + past(236, 204, 'polar', 88, 17)), 'Polaridad del BF₃ y del NH₃', 320, 228);
  };
  LAM.ejebull = () => {
    const X = [62, 160, 258], m = [['F', 'X', 12], ['Cl', 'Cl', 17], ['Br', 'P', 21]], v = [20, -85, -66];
    return cel(m.map((q, i) => enl(X[i] - 14, 42, X[i] + 12, 42, 1) + at(X[i] - 16, 42, 10, 'H', 'H') + at(X[i] + 12, 42, q[2], q[1], q[0], 14)).join('') +
      capa(1, sm(R(24, 14, 80, 56, 9, 'none', st(CE, 3.4)), '1;.35;1', 1.6) + T(62, 90, 'puente de H', 14, CE)) +
      capa(2, T(160, 90, '36,5', 17, AM) + T(258, 90, '81', 17, AM) + T(209, 108, 'g/mol', 13, GR)) +
      capa(3, T(209, 92, '<', 24, SI) + T(209, 48, '<', 28, SI)) +
      capa(4, D('M18 190H302', 0, '#8FA3D9', 2.2) + v.map((t, i) => { const h = (t + 100) * .52; return R(X[i] - 20, 190 - h, 40, h, 4, [CE, NJ, NJ][i]) + T(X[i], 184 - h, String(t).replace('-', '−') + ' °C', 14, '#fff'); }).join('') + past(160, 216, 'HCl < HBr < HF', 156, 17)), 'Temperatura de ebullición de HF, HCl y HBr', 320, 240);
  };
})();
