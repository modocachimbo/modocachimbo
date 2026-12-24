/* Láminas de Química · Tabla periódica (ver MCLamKit en assets/teoria-laminas.js) */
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
  // Tabla completa: símbolos por fila; «.» = casilla vacía
  const TB = ['H . . . . . . . . . . . . . . . . He', 'Li Be . . . . . . . . . . B C N O F Ne', 'Na Mg . . . . . . . . . . Al Si P S Cl Ar', 'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr', 'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe', 'Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn', 'Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'].map(f => f.split(' '));
  const LN = 'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' '), AC = 'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
  const tabla = (x, y, a, col, f) => { const g = (t, i, j, c) => R((x + i * a).toFixed(1), (y + j * a).toFixed(1), a - 1.6, a - 1.6, 3, c, st(OS, .8)) + (a > 15 ? T((x + i * a + a / 2 - .8).toFixed(1), (y + j * a + a / 2 + 2.6).toFixed(1), t, 8.6, '#10142A') : ''); let s = ''; TB.forEach((r, j) => r.forEach((t, i) => { if (t !== '.') s += g(t, i, j, col(t, i, j)); })); if (f) [LN, AC].forEach((r, j) => r.forEach((t, i) => { s += g(t, i + 3, j + 7.5, col(t, i, 7 + j)); })); return s; };
  const NM = 'H He C N O F Ne P S Cl Ar Se Br Kr I Xe At Rn Ts Og'.split(' '), MT = 'B Si Ge As Sb Te'.split(' ');

  LAM.tablabloques = N => {
    const H = 344, c = ['#FFC93C', '#8BE04E', '#5CC8FF', '#FF8FBE'];
    const s = tabla(8, 66, 23.6, (t, i, j) => j > 6 ? c[3] : t === 'He' || i < 2 ? c[0] : i > 11 ? c[2] : c[1], true) + ['IA', 'IIA'].map((t, i) => T(19 + i * 23.6, 60 + (i ? 24 : 0), t, 9, GR)).join('') + ['IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'].map((t, i) => T(302 + i * 23.6, 60 + (i < 5 ? 24 : 0), t, 8, GR)).join('') + ['IIIB', 'IVB', 'VB', 'VIB', 'VIIB', '', 'VIIIB', '', 'IB', 'IIB'].map((t, i) => T(66 + i * 23.6, 132, t, 8, GR)).join('');
    return lam(s + L(N, 0, 64, 24, 20, 98) + L(N, 1, 190, 94, 184, 150) + L(N, 2, 330, 24, 337, 98) + L(N, 3, 226, 322, 220, 282), H, 'Bloques de la tabla periódica');
  };

  LAM.tablametal = N => {
    const H = 300, s = tabla(8, 60, 23.6, (t, i, j) => i === 17 ? '#C9A6FF' : NM.includes(t) ? '#8BE04E' : MT.includes(t) ? '#FFC93C' : '#9FB0C6', false) + D('M291 82V107H315V131H339V154H362V178H386V226', 0, '#FF5F6E', 3.6);
    return lam(s + L(N, 0, 130, 262, 130, 196) + L(N, 1, 218, 90, 303, 95) + L(N, 2, 262, 30, 374, 92) + L(N, 3, 370, 262, 421, 180), H, 'Metales, metaloides y no metales');
  };

  LAM.gruposa = (N, _, k) => { const e = [1, 2, 4, 5, 6, 7, 8][k], x = [['Na', 'Na'], ['Ca', 'M'], ['C', 'C'], ['N', 'N'], ['O', 'O'], ['Cl', 'Cl'], ['Ne', 'X']][k]; return cel(G('translate(80 55)', C(0, 0, 40, 'none', st('#7F8FCB', 2)) + gira(Array.from({ length: e }, (_, i) => G(`rotate(${i * 360 / e - 90})`, ele(40, 0, 6))).join(''), 7)) + at(80, 55, 22, x[1], x[0], 18), N[k]); };
  LAM.gruposa.rejilla = 4;

  LAM.tendencias = (N, _, k) => {
    const up = k > 0, c = ['#5CC8FF', '#FF9F5A', '#8BE04E', '#FF8FBE'][k];
    const s = [0, 1, 2].map(j => [0, 1, 2, 3].map(i => { const v = up ? (i + (2 - j)) / 5 : ((3 - i) + j) / 5; return at(38 + i * 27, 28 + j * 26, 4.4 + v * 7.6, ['X', 'P', 'Cl', 'Y'][k]); }).join('')).join('');
    return cel(s + (up ? meF(28, 102, 134, 102, c, 3.6) + meF(146, 90, 146, 14, c, 3.6) : meF(134, 102, 28, 102, c, 3.6) + meF(146, 14, 146, 90, c, 3.6)) + sm(C(up ? 119 : 38, up ? 28 : 80, 15, 'none', st('#fff', 2)), '1;.1;1', 1.6), N[k]);
  };
  LAM.tendencias.rejilla = 4;

  LAM.radioion = N => {
    const H = 210, d = [['N³⁻', 7, 38, 'N', 50], ['O²⁻', 8, 35, 'O', 134], ['F¹⁻', 9, 32, 'Cl', 212], ['Na¹⁺', 11, 25, 'Na', 282], ['Mg²⁺', 12, 20, 'P', 340], ['Al³⁺', 13, 15, 'M', 390]];
    return lam(d.map(p => sm(at(p[4], 86, p[2], p[3]), '1;.8;1', 3) + T(p[4], 90, p[1] + 'p', p[2] > 20 ? 14 : 11, p[3] === 'P' || p[3] === 'Cl' || p[3] === 'M' ? '#10142A' : '#fff') + T(p[4], 144, p[0], 15, '#fff')).join('') + T(220, 26, 'todos tienen 10 electrones', 14, '#5CC8FF') + meF(40, 176, 400, 176, '#FF9F5A', 5) + T(220, 200, 'más protones: jalan más y el ion se encoge', 13, '#FF9F5A'), H, 'Iones isoelectrónicos');
  };

  LAM.graficaei = N => {
    const H = 330, v = [13.6, 24.6, 5.4, 9.3, 8.3, 11.3, 14.5, 13.6, 17.4, 21.6, 5.1, 7.6, 6.0, 8.2, 10.5, 10.4, 13.0, 15.8, 4.3, 6.1], X = i => +(66 + i * 18.4).toFixed(1), Y = e => +(276 - e * 9.2).toFixed(1);
    const s = ejes(56, 276, 366, 240, 'Número atómico (Z)', 'Energía de ionización (eV)', 13, 30) + [5, 10, 15, 20].map(e => T(44, Y(e) + 4, e, 11, GR)).join('') + D('M' + v.map((e, i) => X(i) + ' ' + Y(e)).join('L'), 0, '#8FA3D9', 3) + v.map((e, i) => C(X(i), Y(e), 6, [1, 9, 17].includes(i) ? '#C9A6FF' : [2, 10, 18].includes(i) ? '#FF9F5A' : '#5CC8FF', st(OS, 1.5))).join('') + meFl('M' + v.map((e, i) => X(i) + ' ' + Y(e)).join('L'), meBri('#fff'), 9) + [[2, 'Li'], [10, 'Na'], [18, 'K']].map(p => T(X(p[0]), Y(v[p[0]]) + 20, p[1], 13, '#FF9F5A')).join('') + [[1, 'He'], [9, 'Ne'], [17, 'Ar']].map(p => T(X(p[0]), Y(v[p[0]]) - 11, p[1], 13, '#C9A6FF')).join('');
    return lam(s + L(N, 0, 254, 32, X(9) + 6, Y(21.6) - 2) + L(N, 1, 150, 262, X(10) - 6, Y(5.1) + 3), H, 'Energía de ionización de los 20 primeros elementos');
  };
})();
