/* Láminas de Química · Nomenclatura inorgánica (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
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
  const agH = (x, y, k) => enl(x, y, x - 24 * k, y + 20 * k, 1) + enl(x, y, x + 24 * k, y + 20 * k, 1) + at(x, y, 15 * k, 'O', 'O') + at(x - 25 * k, y + 21 * k, 10 * k, 'H', 'H') + at(x + 25 * k, y + 21 * k, 10 * k, 'H', 'H');
  const capa = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`;

  // Fórmula con subíndices (_4, _{12}) y cargas (^{2+}); {c:#color|texto} pinta un trozo
  const fo = (x, y, t, z, c, a) => { let h = '', d = 0; z = z || 16; const mv = n => { const r = +(n - d).toFixed(2); d = n; return r ? ` dy="${r}"` : ''; };
    const run = (s, col) => { const re = /_\{([^}]*)\}|_(\d)|\^\{([^}]*)\}|([^_^]+)/g; let m; while ((m = re.exec(s))) { const sub = m[1] || m[2], sup = m[3], f = col ? ` fill="${col}"` : ''; h += sub ? `<tspan${mv(z * .24)} font-size="${(z * .66).toFixed(1)}"${f}>${sub}</tspan>` : sup ? `<tspan${mv(-z * .4)} font-size="${(z * .62).toFixed(1)}"${f}>${sup}</tspan>` : `<tspan${mv(0)}${f}>${m[4]}</tspan>`; } };
    t.split(/(\[#[0-9A-Fa-f]{6}\|[^\]]*\])/).forEach(p => { const q = p.match(/^\[(#[0-9A-Fa-f]{6})\|([^\]]*)\]$/); if (q) run(q[2], q[1]); else if (p) run(p); });
    return `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || '#fff'}">${h}</text>`; };
  const pie5 = (t, c) => fo(80, 103, t, 17, c || '#FFC93C');
  const vib = (h, a, i) => mueve(h, `0 0;${a} ${-a};${-a} ${a * .6};${a * .6} ${a};0 0`, 1.4 + (i % 5) * .23);
  const iob = (x, y, r, e, t, z) => at(x, y, r, e) + fo(x, y + (z || r * .7) * .36, t, z || r * .7, /^(H|S|Cl|M|Au|P|X)$/.test(e) ? '#10142A' : '#fff');
  const btl = (x, y, k, c, t, z) => P(x, y, k, D('M-14 -40H14V-27L27 -14V36Q27 42 21 42H-21Q-27 42 -27 36V-14L-14 -27Z', c, '#3A4A6E', 2) + R(-16, -47, 32, 10, 3, '#E2384A', st('#5E0A16', 1.4)) + R(-22, -4, 44, 26, 4, '#fff', st('#3A4A6E', 1.2)) + fo(0, 13, t, z || 13, '#1B2A4A'));
  const bol = (x, y, k, c, t, z) => P(x, y, k, D('M-34 -34C-18 -42 18 -42 34 -34L39 34C18 41 -18 41 -39 34Z', c, '#3A4A6E', 2) + D('M-32 -28C-14 -34 14 -34 32 -28', 0, '#3A4A6E', 1.5, ' stroke-dasharray="4 4"') + R(-26, -12, 52, 26, 4, '#fff', st('#3A4A6E', 1.2)) + fo(0, 6, t, z || 13, '#1B2A4A'));
  const roc = (x, y, k, c, o) => P(x, y, k, D('M-46 30L-32 -10L-2 -30L32 -18L48 30Z', c, o, 2) + D('M-32 -10L-10 4L-2 -30M-10 4L-18 30M-10 4L24 6L32 -18M24 6L28 30', 0, o, 1.6));
  const cris = (x, y, k, c, o) => P(x, y, k, D('M-26 28L-34 -6L-12 -32L16 -36L36 -8L28 28Z', c, o, 2) + D('M-12 -32L-2 -4L-34 -6M-2 -4L36 -8M-2 -4L4 28', 0, o, 1.6) + sm(D('M18 -26l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3Z', '#fff'), '1;.2;1', 1.8));

  // ===== Nomenclatura =====
  // Mapa de funciones: c = [fórmulas y nombres de las 7 cajas], bola = lo que se agrega en el primer paso
  const mapaF = (N, c, bola, d) => {
    const H = 400, cj = (x, y, q, w) => R(x - w / 2, y - 26, w, 52, 11, '#1A2250', st(q[2], 3)) + T(x, y - 5, q[0], q[0].length > 18 && w < 170 ? 11.8 : 13, q[2]) + fo(x, y + 16, q[1], 16);
    return lam(c.map((q, i) => cj(i === 6 ? 220 : i % 2 ? 354 : 86, [40, 142, 244, 358][i >> 1], q, i === 6 ? 170 : q[0].length > 15 ? 158 : 132)).join('') +
      [[86, 68, 86, 112], [354, 68, 354, 112], [86, 170, 86, 214], [354, 170, 354, 214], [106, 272, 174, 328], [334, 272, 266, 328]].map((p, i) => meF(...p, '#8FA3D9', 4) + meFl(`M${p[0]} ${p[1]}L${p[2]} ${p[3]}`, i < 2 ? bola : i < 4 ? agua(0, 0, .8) : C(0, 0, 4, '#fff'), 2.4)).join('') +
      [['M220 90H346', 346, 90, '#C6E000'], ['M220 192H346', 346, 192, CE], ['M220 288L298 302', 298, 302, RS]].map(q => D(q[0], 0, q[3], 2) + C(q[1], q[2], 4, q[3])).join('') + L(N, 0, 220, 90, 94, 90) + L(N, 1, 220, 192, 94, 192) + L(N, 2, 220, 288, 142, 302), H, d);
  };
  LAM.mapafunc = N => mapaF(N, [['METAL', 'Ca', VI], ['NO METAL', 'S', SI], ['ÓXIDO BÁSICO', 'CaO', AM], ['ÓXIDO ÁCIDO', 'SO_3', NJ], ['HIDRÓXIDO', 'Ca(OH)_2', CE], ['ÁCIDO OXÁCIDO', 'H_2SO_4', RS], ['SAL OXISAL + AGUA', 'CaSO_4 + 2H_2O', '#fff']], at(0, 0, 8, 'O'), 'Funciones que se forman con oxígeno');
  LAM.mapahid = N => mapaF(N, [['METAL', 'Na', VI], ['NO METAL', 'Cl', SI], ['HIDRURO METÁLICO', 'NaH', AM], ['HIDRURO NO METÁLICO', 'HCl (g)', NJ], ['HIDRÓXIDO', 'NaOH + H_2', CE], ['ÁCIDO HIDRÁCIDO', 'HCl (ac)', RS], ['SAL HALOIDEA + AGUA', 'NaCl + H_2O', '#fff']], at(0, 0, 8, 'H'), 'Funciones que se forman con hidrógeno');

  LAM.cuantosel = (N, _, k) => cel([
    () => at(58, 46, 22, 'M', 'Ca', 17) + at(102, 46, 22, 'O', 'O', 18) + pie5('CaO'),
    () => at(38, 46, 17, 'H', 'H', 15) + at(80, 46, 20, 'N', 'N', 17) + at(122, 46, 20, 'O', 'O', 17) + pie5('HNO_3'),
    () => at(28, 46, 17, 'Na', 'Na', 13) + at(64, 46, 13, 'H', 'H', 13) + at(97, 46, 17, 'C', 'C', 14) + at(134, 46, 17, 'O', 'O', 14) + pie5('NaHCO_3')][k](), N[k]);
  LAM.cuantosel.rejilla = 3;

  LAM.cargaeo = (N, _, k) => cel(k ? E(84, 46, 54, 32, CE, ' fill-opacity=".16"' + st(CE, 2)) + at(50, 46, 17, 'H', 'H', 15) + at(112, 46, 25, 'Cl', 'Cl', 18) + mueve(ele(0, 0, 4), '76 40;80 40;76 40', 2) + mueve(ele(0, 0, 4), '76 53;80 53;76 53', 2) + fo(48, 100, '+1', 18, NJ) + fo(112, 100, '−1', 18, CE)
    : iob(40, 46, 20, 'Na', 'Na', 15) + iob(116, 46, 27, 'Cl', 'Cl', 18) + D('M44 22C60 6 86 6 96 20', 0, AM, 2.4, ' stroke-dasharray="5 4"') + punta(97, 22, 50, AM) + meFl('M44 22C60 6 86 6 96 20', ele(0, 0, 4.5), 2.4) + fo(40, 100, '+1', 18, NJ) + fo(116, 100, '−1', 18, CE), N[k]);
  LAM.cargaeo.rejilla = 2;

  LAM.tablaeo = N => {
    const H = 262, x = 26, y = 66, a = 21.6, u = 'Li Na K Rb Cs Fr Ag'.split(' '), d = 'Be Mg Ca Sr Ba Ra Zn Cd'.split(' '), t = 'Al Ga In Tl Sc'.split(' ');
    return lam(tabla(x, y, a, s => u.includes(s) ? CE : d.includes(s) ? AM : t.includes(s) ? RS : '#4A5794') + L(N, 0, 62, 24, x + 10, y + a * 1.5) + L(N, 1, 62, 242, x + a * 1.5, y + a * 5.5) + L(N, 2, 300, 40, x + a * 12.5, y + a * 2.4), H, 'Elementos con un solo estado de oxidación');
  };

  LAM.anfotero = (N, _, k) => cel(iob(36, 44, 20, 'Y', 'Mn', 15) + fo(36, 84, k ? '+7' : '+2', 20, AM) + meF(62, 44, 84, 44, '#fff', 3) + (k ? vaso(122, 74, 44, 56, '#8A2BC8', .7) + pie5('HMnO_4', RS) : P(122, 72, 1, D('M-30 0Q0 -44 30 0Z', '#8C9A78', '#3E4A30', 1.6) + nub(12, 3).map(q => C((-16 + q[0] * 32).toFixed(1), (-6 - q[1] * 9).toFixed(1), 1.8, '#C3CEB0')).join('')) + pie5('MnO', SI)), N[k]);
  LAM.anfotero.rejilla = 2;

  LAM.tresnomb = (N, _, k) => cel([
    () => fo(80, 52, `[${NJ}|Fe]_2O_3`, 36) + T(56, 20, '+3', 17, NJ) + T(80, 90, 'férr', 18, '#fff', 'end') + T(82, 90, '-ico', 18, NJ, 'start'),
    () => fo(80, 52, `[${CE}|Fe]_2O_3`, 36) + T(56, 20, '+3', 17, CE) + T(74, 90, 'hierro', 18, '#fff', 'end') + T(80, 90, '(III)', 18, CE, 'start'),
    () => fo(80, 42, `Fe[${SI}|_2]O[${AM}|_3]`, 36) + T(52, 90, 'di', 20, SI) + T(116, 90, 'tri', 20, AM) + meF(76, 58, 58, 74, SI, 2.4) + meF(110, 58, 115, 74, AM, 2.4)][k](), N[k]);
  LAM.tresnomb.rejilla = 3;

  // ===== Hidruros =====
  LAM.cruceval = N => {
    const H = 146, V = '#3DDC6A', c1 = 'M100 62C112 98 160 116 206 98', c2 = 'M212 38C176 4 112 14 84 92', nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return lam(T(58, 86, 'Al', 40, VI) + nu(98, '3+', AM) + T(146, 84, '+', 28, '#fff') + T(186, 86, 'O', 40, '#FF9A90') + nu(224, '2−', CE) + D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M196 95L207 98L199 106', 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M81 81L83 93L92 85', 0, V, 1.8) + meFl(c1, T(0, 5, '3', 17, AM), 3) + meFl(c2, T(0, 5, '2', 17, CE), 3) + meF(254, 74, 282, 74, '#8FA3D9', 3) + fo(350, 88, `Al[${CE}|_2]O[${AM}|_3]`, 40) +
      L(N, 0, 150, 130, 150, 106) + L(N, 1, 350, 130, 350, 104), H, 'Cruce de los estados de oxidación');
  };

  // El mismo cruce con un no metal, para ver la simplificación: S 6+ y O 2− dan S2O6, que queda SO3
  LAM.cruceac = N => {
    const H = 146, V = '#3DDC6A', c1 = 'M86 62C98 98 140 116 176 98', c2 = 'M182 38C150 4 98 14 72 92', nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return lam(T(52, 86, 'S', 40, '#FFE680') + nu(84, '6+', AM) + T(124, 84, '+', 28, '#fff') + T(160, 86, 'O', 40, '#FF9A90') + nu(194, '2−', CE) + D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M166 95L177 98L169 106', 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M69 81L71 93L80 85', 0, V, 1.8) + meFl(c1, T(0, 5, '6', 17, AM), 3) + meFl(c2, T(0, 5, '2', 17, CE), 3) + meF(217, 74, 239, 74, '#8FA3D9', 3) + fo(286, 86, `S[${CE}|_2]O[${AM}|_6]`, 32) + meF(332, 74, 356, 74, '#8FA3D9', 3) + T(343, 60, '÷ 2', 14, SI) + fo(400, 87, `SO[${AM}|_3]`, 36) +
      L(N, 0, 126, 130, 126, 106) + L(N, 1, 343, 130, 343, 84), H, 'Cruce de los estados de oxidación con un no metal');
  };

  // El cruce con el ion peróxido: Ca 2+ y O2 2− dan Ca2(O2)2, que queda CaO2 sin partir el O2
  LAM.cruceper = N => {
    const H = 146, V = '#3DDC6A', c1 = 'M88 62C100 98 138 116 172 100', c2 = 'M188 38C156 4 100 14 74 92', nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return lam(fo(48, 86, 'Ca', 36, '#C9A6FF') + nu(88, '2+', AM) + T(124, 84, '+', 26, '#fff') + fo(160, 86, 'O_2', 36, '#FF9A90') + nu(200, '2−', CE) + D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M162 97L173 100L164 108', 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M71 81L73 93L82 85', 0, V, 1.8) + meFl(c1, T(0, 5, '2', 17, AM), 3) + meFl(c2, T(0, 5, '2', 17, CE), 3) + meF(222, 74, 240, 74, '#8FA3D9', 3) + fo(290, 85, `Ca[${CE}|_2](O_2)[${AM}|_2]`, 23) + meF(340, 74, 360, 74, '#8FA3D9', 3) + T(349, 60, '÷ 2', 14, SI) + fo(399, 86, 'CaO_2', 26) +
      L(N, 0, 126, 130, 126, 107) + L(N, 1, 349, 130, 349, 84), H, 'Cruce del calcio con el ion peróxido');
  };

  // El cruce con el ion superóxido: K 1+ y O2 1− dan K1(O2)1, y el 1 no se escribe
  LAM.crucesup = N => {
    const H = 146, V = '#3DDC6A', c1 = 'M84 62C96 98 138 116 172 100', c2 = 'M188 38C156 4 98 14 70 92', nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return lam(fo(50, 86, 'K', 38, '#C9A6FF') + nu(84, '1+', AM) + T(122, 84, '+', 26, '#fff') + fo(160, 86, 'O_2', 36, '#FF9A90') + nu(200, '1−', CE) + D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M162 97L173 100L164 108', 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M67 81L69 93L78 85', 0, V, 1.8) + meFl(c1, T(0, 5, '1', 17, AM), 3) + meFl(c2, T(0, 5, '1', 17, CE), 3) + meF(222, 74, 240, 74, '#8FA3D9', 3) + fo(288, 85, `K[${CE}|_1](O_2)[${AM}|_1]`, 24) + meF(336, 74, 358, 74, '#8FA3D9', 3) + fo(394, 86, 'KO_2', 29) +
      L(N, 0, 124, 130, 124, 107) + L(N, 1, 347, 130, 347, 84), H, 'Cruce del potasio con el ion superóxido');
  };

  // El cruce con el hidrógeno de los hidruros: Al 3+ y H 1− dan Al1H3, y el 1 no se escribe
  LAM.crucehid = N => {
    const H = 146, V = '#3DDC6A', c1 = 'M88 62C100 98 138 116 172 98', c2 = 'M182 38C152 4 98 14 74 92', nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return lam(T(50, 86, 'Al', 38, VI) + nu(88, '3+', AM) + T(124, 84, '+', 26, '#fff') + T(160, 86, 'H', 38, '#CFE3FF') + nu(194, '1−', CE) + D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M162 95L173 98L165 106', 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M71 81L73 93L82 85', 0, V, 1.8) + meFl(c1, T(0, 5, '3', 17, AM), 3) + meFl(c2, T(0, 5, '1', 17, CE), 3) + meF(222, 74, 244, 74, '#8FA3D9', 3) + fo(288, 86, `Al[${CE}|_1]H[${AM}|_3]`, 27) + meF(330, 74, 354, 74, '#8FA3D9', 3) + fo(397, 86, `AlH[${AM}|_3]`, 30) +
      L(N, 0, 126, 130, 126, 106) + L(N, 1, 342, 130, 342, 84), H, 'Cruce del aluminio con el hidrógeno');
  };

  // Prefijos del 1 al 10 en dos filas; en amarillo, la vocal que se pierde ante «óxido»
  LAM.prefijos = () => lam([['mon', 'o'], ['di', ''], ['tri', ''], ['tetr', 'a'], ['pent', 'a'], ['hex', 'a'], ['hept', 'a'], ['oct', 'a'], ['non', 'a'], ['dec', 'a']].map((q, i) => {
    const x = 16 + (i % 5) * 83, y = i < 5 ? 16 : 106;
    return R(x, y, 76, 80, 11, '#1A2250', st('#8FA3D9', 1.6)) + T(x + 38, y + 40, i + 1, 32, CE) + fo(x + 38, y + 67, q[1] ? `${q[0]}[${AM}|${q[1]}]` : q[0], 20);
  }).join(''), 202, 'Prefijos del uno al diez');

  // Hidrógenos que lleva cada grupo: arriba IA a IVA y abajo VA a VIIA, con un hidruro de ejemplo
  LAM.valhid = () => lam([['IA', 1, 'NaH'], ['IIA', 2, 'MgH_2'], ['IIIA', 3, 'AlH_3'], ['IVA', 4, 'CH_4'], ['VA', 3, 'NH_3'], ['VIA', 2, 'H_2S'], ['VIIA', 1, 'HCl']].map((q, i) => {
    const a = i < 4, x = a ? 16 + i * 104 : 68 + (i - 4) * 104, y = a ? 14 : 124, c = a ? '#C6E000' : CE;
    return R(x, y, 96, 98, 11, '#1A2250', st(c, 1.8)) + T(x + 48, y + 22, q[0], 15, c) + T(x + 48, y + 57, q[1], 30, '#fff') + fo(x + 48, y + 84, q[2], 18, AM);
  }).join(''), 236, 'Hidrógenos que lleva el hidruro de cada grupo');

  LAM.hidespec = (N, _, k) => cel([
    () => [[60, 22], [60, 70], [22, 22], [22, 70]].length && (enl(56, 46, 80, 24, 1) + enl(56, 46, 80, 68, 1) + enl(104, 46, 80, 24, 1) + enl(104, 46, 80, 68, 1) + enl(56, 46, 28, 26, 1) + enl(56, 46, 28, 66, 1) + enl(104, 46, 132, 26, 1) + enl(104, 46, 132, 66, 1) + at(56, 46, 14, 'Y', 'B', 14) + at(104, 46, 14, 'Y', 'B', 14) + [[80, 23], [80, 69], [28, 26], [28, 66], [132, 26], [132, 66]].map(q => at(q[0], q[1], 9, 'H', 'H', 10)).join('')) + pie5('B_2H_6'),
    () => [[80, 14], [42, 62], [118, 58], [90, 78]].map(q => enl(80, 46, q[0], q[1], 1) + at(q[0], q[1], 9.5, 'H', 'H', 10)).join('') + at(80, 46, 17, 'C', 'C', 16) + pie5('CH_4'),
    () => par(80, 42, 0) + [[44, 70], [116, 70], [80, 80]].map(q => enl(80, 50, q[0], q[1], 1) + at(q[0], q[1], 9.5, 'H', 'H', 10)).join('') + at(80, 50, 17, 'N', 'N', 16) + pie5('NH_3'),
    () => par(80, 42, 0) + [[42, 70], [118, 70], [80, 80]].map(q => enl(80, 50, q[0], q[1], 1) + at(q[0], q[1], 9.5, 'H', 'H', 10)).join('') + at(80, 50, 18, 'P', 'P', 18) + pie5('PH_3')][k](), N[k]);
  LAM.hidespec.rejilla = 4;

  LAM.hidacid = (N, _, k) => cel((k ? [[44, 30], [104, 26], [70, 66], [128, 66]] : [[40, 30], [100, 24], [66, 62], [126, 62]]).map((p, i) => vib(k ? at(p[0] - 12, p[1], 8, 'H', 'H', 9) + at(p[0] + 5, p[1], 13, 'Cl', 'Cl', 11) : at(p[0] - 11, p[1] + 9, 7, 'H', 'H', 8) + at(p[0] + 11, p[1] + 9, 7, 'H', 'H', 8) + at(p[0], p[1], 12, 'S', 'S', 12), 2.4, i)).join('') + pie5(k ? 'HCl (g)' : 'H_2S (g)'), N[k]);
  LAM.hidacid.rejilla = 2;

  // ===== Óxidos =====
  // Dibujos detallados de los óxidos conocidos: degradados propios (xo…), piedras con caras de varios tonos y polvo con grano
  const xoG = (id, c, v) => `<linearGradient id="xo${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${c.split(' ').map((q, i, t) => `<stop offset="${(i / (t.length - 1)).toFixed(2)}" stop-color="${q}"/>`).join('')}</linearGradient>`;
  const xoD = '<defs>' + xoG('Me', '#7D8AA3 #F4F7FB #B4C0D2 #E9EEF6 #6A7690') + xoG('Sa', '#C9CFDC #FFFFFF #EEF1F7 #B9C1D1') + xoG('Vi', '#8CC4E0 #EAF7FF #BFE4F7 #7DB4D2') + xoG('Ma', '#6B3E18 #B9793A #8A5626') + xoG('Pi', '#1C7A3A #46C46C #2E9B4F #176330') + xoG('Ho', '#2A0D04 #8E2A08 #F08A1E', 1) + xoG('Ce', '#A97B0A #FFE680 #E3B92E #8A6206') + '</defs>';
  const som = (x, y, w) => E(x, y, w, w * .13, 'rgba(0,0,0,.28)');   // sombra en el piso
  const caras = (o, w, q) => q.map(f => D(f[0], f[1], o, w)).join('');
  const grano = (x, y, w, h, n, c, r) => nub(n, r || 11).map((q, i) => { const u = q[0] * 2 - 1; return C((x + u * w).toFixed(1), (y - q[1] * h * (1 - Math.abs(u)) - 1.5).toFixed(1), (.6 + (i % 3) * .35).toFixed(2), c[i % c.length]); }).join('');
  const brillo = (x, y, k, t) => sm(P(x, y, k, D('M0 -7L1.700 -1.700L7 0L1.700 1.700L0 7L-1.700 1.700L-7 0L-1.700 -1.700Z', '#fff')), '1;.15;1', t || 1.8);
  // cristal de caras: t = [clara, media, oscura, muy oscura, borde]
  const gema = (x, y, k, t, g) => P(x, y, k, caras(t[4], 1.1, [['M-14 0L-9 -20L0 -30L0 -13Z', t[1]], ['M0 -30L10 -19L15 0L0 -13Z', t[0]], ['M-14 0L0 -13L3 10L-8 16Z', t[2]], ['M0 -13L15 0L10 15L3 10Z', t[1]], ['M-8 16L3 10L10 15L2 20Z', t[3]]]) + D('M2 -25L9 -17', 0, 'rgba(255,255,255,.7)', 1.6), g);
  LAM.oxusos = (N, _, k) => cel(xoD + [
    // cal viva: saco cosido con terrones, badilejo y muro de ladrillo con mezcla
    () => som(80, 84, 74) + R(100, 34, 54, 48, 1, '#D9D6CC') + [0, 1, 2, 3].map(j => [0, 1, 2].map(i => { const x = 101 + i * 18 - (j % 2 ? 9 : 0), x1 = Math.max(x, 101), x2 = Math.min(x + 16, 153); return R(x1, 35 + j * 12, x2 - x1, 10, .8, ['#C8553D', '#B5462F', '#D4664C'][(i + j) % 3], st('#5E1A0E', .8)) + D(`M${x1 + 1.5} ${37 + j * 12}H${x2 - 2}`, 0, 'rgba(255,255,255,.3)', 1); }).join('')).join('') +
      D('M16 20Q22 12 30 17Q40 10 50 16Q62 11 72 19L70 27Q76 54 78 80Q46 87 10 80Q12 52 18 27Z', 'url(#xoSa)', '#5B6780', 1.6) + D('M18 27Q44 33 70 27', 0, '#5B6780', 1.4) + D('M19 31Q44 37 70 31', 0, '#C8553D', 1.6, ' stroke-dasharray="3 2.500"') + D('M22 38Q18 58 17 76M66 38Q70 56 71 76M30 36Q28 42 30 46M58 36Q60 41 58 46', 0, '#A9B3C6', 1.3) + R(24, 45, 40, 24, 3, '#CFE4FF', st('#2F6FD0', 1.8)) + T(44, 55, 'CAL', 10.5, '#173E80') + T(44, 65, 'VIVA', 10.5, '#C8553D') +
      D('M66 84Q72 74 82 73Q92 72 100 84Z', '#F7F9FC', '#8794AE', 1.2) + grano(83, 84, 14, 9, 14, ['#BFC8D8', '#E3E8F0', '#9AA7BC']) + D('M80 70l6 -3l5 3l-2 5l-7 1Z', '#fff', '#8794AE', 1.1) + pie5('CaO'),
    // hematita: roca con caras y vetas, trozos, polvo rojo y clavo oxidado
    () => som(76, 84, 62) + D('M18 84Q34 74 60 78Q100 72 142 84Z', '#8E2C1C') + grano(80, 84, 56, 9, 34, ['#D96A4E', '#6E1D10', '#B5462F']) +
      caras('#3C0D06', 1.2, [['M26 78L36 46L56 52L52 80Z', '#8E2F20'], ['M36 46L54 20L70 34L56 52Z', '#C25440'], ['M54 20L82 10L88 30L70 34Z', '#E08468'], ['M82 10L108 26L102 46L88 30Z', '#A93E2C'], ['M70 34L88 30L102 46L84 56L56 52Z', '#B34733'], ['M56 52L84 56L82 81L52 80Z', '#7A2114'], ['M84 56L102 46L118 58L114 80L82 81Z', '#93301F'], ['M108 26L118 58L102 46Z', '#6A1A0E']]) + D('M40 60Q48 56 50 66M62 42Q74 40 78 48M92 62Q102 60 108 68M64 62Q70 70 76 66', 0, '#4E120A', 1.2) + D('M57 23L79 14M39 48L53 27M73 36L86 33', 0, 'rgba(255,220,205,.6)', 1.3) + nub(16, 5).map(q => C((44 + q[0] * 64).toFixed(1), (38 + q[1] * 36).toFixed(1), .9, '#F2B39E')).join('') +
      caras('#3C0D06', 1, [['M122 82L126 72L135 70L133 83Z', '#A93E2C'], ['M135 70L143 77L141 84L133 83Z', '#7A2114']]) + brillo(84, 20, .6) + pie5('Fe_2O_3'),
    // alúmina: polvo con grano en una placa, flecha y lata de aluminio con arrugas y reflejo
    () => som(44, 84, 38) + som(126, 84, 22) + E(44, 79, 37, 6.500, '#9FC0EA', st('#4C6A94', 1.2)) + E(44, 77.500, 34, 5, '#DDEBFA') + D('M13 78Q22 68 29 58Q36 46 45 45Q54 47 60 58Q66 69 75 78Q44 84 13 78Z', 'url(#xoSa)', '#8794AE', 1.2) + D('M45 46Q40 58 44 66Q50 74 46 80M54 54Q56 64 64 72M32 58Q28 68 22 75', 0, '#BFC8D8', 1.3) + grano(44, 80, 28, 32, 46, ['#AEB9CC', '#fff', '#8794AE']) +
      meF(82, 56, 99, 56, '#FFC93C', 3) + D('M108 26L112 19H140L144 26V74L140 81H112L108 74Z', 'url(#xoMe)', '#47546A', 1.4) + E(126, 19.500, 14, 3.600, '#EEF3F9', st('#47546A', 1.2)) + E(126, 19.500, 10.500, 2.400, '#A9B6CA', st('#6A7690', .8)) + D('M123 19.500h6', 0, '#47546A', 2) + D('M108 26Q126 31 144 26M108 74Q126 79 144 74', 0, '#6A7690', 1.2) + R(108, 38, 36, 24, 0, '#2F6FD0', ' fill-opacity=".9"') + D('M108 38Q126 42 144 38V62Q126 66 108 62Z', '#3E82E6', '#173E80', 1) + T(126, 57, 'Al', 18, '#fff') + D('M114 28V73', 0, 'rgba(255,255,255,.75)', 2.4) + brillo(138, 30, .6) + pie5('Al_2O_3'),
    // magnesia: horno de ladrillo refractario con arco, fuego, crisol y chimenea
    () => som(80, 86, 58) + R(98, 2, 18, 20, 1, '#8E3F2C', st('#3A140C', 1.2)) + D('M98 8H116M98 14H116M107 2V8M103 8V14M111 8V14', 0, '#3A140C', .9) + R(95, 1, 24, 4, 1, '#B9604A', st('#3A140C', 1)) + sm(D('M106 0Q100 -5 107 -8', 0, '#8FA3D9', 2), '.2;.8;.2', 2.2) + R(30, 20, 100, 65, 2, '#4E1A10') +
      [0, 1, 2, 3, 4, 5].map(j => [0, 1, 2, 3, 4, 5].map(i => { const x = 31.500 + i * 20 - (j % 2 ? 10 : 0), a = Math.max(x, 31.500), z = Math.min(x + 18.500, 128.500); return z - a > 2 ? R(a, 21.500 + j * 10.500, (z - a), 9, .8, ['#A8513B', '#93422E', '#B9604A', '#874030'][(i * 3 + j * 2) % 4]) + D(`M${a + 1} ${22.800 + j * 10.500}H${z - 1.500}`, 0, 'rgba(255,255,255,.22)', .9) : ''; }).join('')).join('') + R(26, 16, 108, 6, 1.500, '#C9CFDC', st('#47546A', 1)) +
      D('M48 85V60Q50 34 80 32Q110 34 112 60V85Z', '#F1EAD8', '#5A4A30', 1.2) + [-75, -50, -25, 0, 25, 50, 75].map(g => G(`translate(80 64) rotate(${g})`, D('M0 -23V-32', 0, '#8A7A58', 1.4))).join('') + D('M48 70H57M48 78H57M103 70H112M103 78H112', 0, '#8A7A58', 1.4) + D('M57 85V62Q59 43 80 41Q101 43 103 62V85Z', 'url(#xoHo)', '#2A0D04', 1.4) + llama(68, 85, .6) + llama(92, 85, .56) + llama(80, 85, .78) + D('M71 62H89L86 77H74Z', '#EDEFF4', '#5B6780', 1.2) + E(80, 62, 9, 2.400, '#FFB13D', st('#5B6780', 1)) + [60, 72, 86, 98].map((x, i) => sm(C(x, 84, 2, '#FFD84A'), '1;.4;1', 1 + i * .2)).join('') + pie5('MgO'),
    // cuprita: cristales rojos sobre roca y rollo de alambre de cobre
    () => som(74, 85, 58) + caras('#2E1C10', 1.1, [['M18 84L26 68L48 62L56 84Z', '#6B5238'], ['M48 62L84 64L92 84H56Z', '#83684A'], ['M84 64L104 72L110 84H92Z', '#594229']]) + D('M30 74Q38 70 44 76M66 72Q74 68 80 76', 0, '#3E2A18', 1.2) + grano(64, 84, 40, 14, 18, ['#3FA08A', '#A98C66', '#46B39A'], 4) +
      gema(38, 52, .82, ['#F2796B', '#C93A33', '#8E1B18', '#5E0D0C', '#3A0605'], -14) + gema(86, 54, .78, ['#F2796B', '#C93A33', '#8E1B18', '#5E0D0C', '#3A0605'], 16) + gema(62, 45, 1.250, ['#FF9486', '#DB463D', '#A3211D', '#6B100E', '#3A0605'], 0) + brillo(70, 22, .9) + brillo(33, 40, .5, 2.4) +
      P(130, 66, 1, E(0, 12, 17, 6, '#8A4A1E', st('#4A2208', 1)) + [9, 5, 1, -3, -7, -11].map((y, i) => E(0, y, 17, 6, 'none', st(i % 2 ? '#E89A5E' : '#C46A2C', 3.4))).join('') + E(0, -11, 10, 3, NOCHE, st('#8A4A1E', 1)) + D('M16 -8Q24 -20 14 -28', 0, '#E89A5E', 3)) + pie5('Cu_2O'),
    // verde de cromo: lata con asa, etiqueta y chorreo, brocha con cerdas y pincelada
    () => som(64, 85, 36) + som(126, 86, 22) + D('M36 32Q38 6 64 6Q92 6 92 32', 0, '#9AA7BC', 2) + D('M36 30V78Q64 89 92 78V30Z', 'url(#xoMe)', '#47546A', 1.4) + D('M36 44Q64 54 92 44V67Q64 77 36 67Z', '#F7F9FC', '#8794AE', 1) + D('M36 44Q64 54 92 44V49Q64 59 36 49Z', '#2E9B4F') + T(64, 68, 'VERDE', 11, '#176330') + E(64, 30, 28, 8.500, '#C9D3E2', st('#47546A', 1.4)) + E(64, 30.500, 24, 6.500, 'url(#xoPi)', st('#145A2A', 1)) + D('M48 29Q58 26 68 28', 0, '#9BE8B4', 1.6) + D('M41 34V52Q44 57 47 52V36ZM50 37V46Q52.500 50 55 46V38ZM82 36V56Q85 61 88 56V33Z', 'url(#xoPi)', '#145A2A', .9) +
      D('M102 84Q112 76 124 80Q138 74 150 81Q146 88 132 86Q116 90 102 84Z', 'url(#xoPi)', '#145A2A', 1) + D('M108 83Q124 80 144 82', 0, '#7ADB98', 1.3) + G('translate(129 47) rotate(16)', D('M-4 -14Q-6 -30 -3.500 -40Q0 -45 3.500 -40Q6 -30 4 -14Z', 'url(#xoMa)', '#3A1E08', 1.1) + C(0, -38, 1.500, '#2A1406') + R(-10, -14, 20, 13, 1.500, 'url(#xoMe)', st('#47546A', 1.1)) + D('M-10 -10H10M-10 -5H10', 0, '#6A7690', 1) + D('M-9.500 -1H9.500L8 22Q0 28 -8 22Z', '#D9B77A', '#6B4A18', 1) + D('M-6 0L-5 14M-2 0V14M2 0V14M6 0L5 14', 0, '#8A6430', .9) + D('M-8.700 11Q0 15 8.700 11L8 22Q0 29 -8 22Z', 'url(#xoPi)', '#145A2A', 1)) + pie5('Cr_2O_3'),
    // bismita: cristales amarillos sobre roca y jarrón de cerámica esmaltada
    () => som(58, 85, 48) + som(130, 86, 20) + caras('#2E2A20', 1.1, [['M12 84L20 70L42 64L50 84Z', '#77705E'], ['M42 64L76 65L86 84H50Z', '#918973'], ['M76 65L94 74L100 84H86Z', '#625B4A']]) + D('M24 76Q32 72 38 78M58 73Q66 70 72 77', 0, '#4A4434', 1.2) + grano(56, 84, 38, 12, 18, ['#E3C33A', '#B8AF96', '#FFE680'], 6) +
      gema(32, 55, .8, ['#FFF0A0', '#EBCB45', '#B8941A', '#7F620A', '#4E3B04'], -16) + gema(78, 56, .76, ['#FFF0A0', '#EBCB45', '#B8941A', '#7F620A', '#4E3B04'], 15) + gema(56, 46, 1.250, ['#FFF6BE', '#F5D74E', '#C9A422', '#8E700E', '#4E3B04'], 0) + brillo(64, 23, .9) + brillo(28, 43, .5, 2.4) +
      D('M123 20H139Q137 30 142 38Q153 48 151 62Q149 78 140 84H122Q113 78 111 62Q109 48 120 38Q125 30 123 20Z', 'url(#xoCe)', '#5E4504', 1.3) + E(131, 20, 9, 2.600, '#7A5A08', st('#5E4504', 1.1)) + D('M112.500 53Q131 60 150 53M112 66Q131 73 150.500 66', 0, '#2F6FD0', 1.800) + D('M114 60l4.500 3.500l4.500 -2.500l4.500 3.500l4.500 -2.500l4.500 2.500l4.500 -3.500l4.500 2.500l4 -3.500', 0, '#2F6FD0', 1.600) + D('M119 46Q116 56 119 72', 0, 'rgba(255,255,255,.75)', 2.4) + pie5('Bi_2O_3'),
    () => R(76, 14, 14, 7, 2, '#C9D3E2', st('#47546A', 1.3)) + R(60, 21, 46, 62, 5, '#2B3145', st('#8C9AB8', 1.6)) + R(60, 21, 46, 18, 5, '#D9912B', st('#8C9AB8', 1.6)) + T(83, 36, '+', 17, '#10142A') + T(83, 78, '−', 17, '#fff') + D('M88 41L77 55H84L80 66L92 51H85Z', '#FFD84A') + pie5('MnO_2'),
    () => D('M40 80V52Q40 26 68 26H92Q116 26 116 48V56H102V50Q102 40 92 40H70Q56 40 56 54V80Z', '#C9D3E2', '#47546A', 1.6) + D('M46 74V52Q47 33 68 32H90', 0, '#fff', 2.4) + R(33, 78, 30, 7, 2, '#9AA7BC', st('#47546A', 1.4)) + R(74, 14, 8, 13, 2, '#9AA7BC', st('#47546A', 1.3)) + R(64, 9, 28, 7, 3, '#C9D3E2', st('#47546A', 1.3)) + D('M109 62Q103 71 109 73Q115 71 109 62Z', '#6EC6F5') + pie5('CrO_3'),
    // litargirio: polvo naranja con grano y copa de cristal tallado
    () => som(46, 84, 42) + som(123, 85, 18) + D('M7 83Q18 74 27 60Q35 44 45 43Q55 45 63 60Q72 74 86 83Q46 89 7 83Z', '#E0812A', '#6E3606', 1.3) + D('M45 44Q36 58 39 70Q42 80 34 85Q18 86 7 83Q18 74 27 60Q35 45 45 44Z', '#F5A94E') + D('M45 45Q52 58 49 68Q52 78 60 84M56 54Q62 66 71 75', 0, '#A8540F', 1.3) + grano(46, 85, 36, 38, 64, ['#FFD08A', '#A8540F', '#C96A18', '#FFE3B5'], 9) +
      caras('#6E3606', .9, [['M82 84L86 77L92 79L93 85Z', '#E0812A'], ['M74 86L77 81L82 84L81 87Z', '#F5A94E']]) +
      D('M103 12H143Q145 42 127 50Q123 52 119 50Q101 42 103 12Z', 'url(#xoVi)', '#3F7698', 1.3) + E(123, 12, 20, 3.800, '#DDF2FC', st('#3F7698', 1.1)) +
      D('M108 33L118 47M115 32L123 48L131 32M138 33L128 47M108 33L115 41L119 33L123 42L127 33L131 41L138 33', 0, '#5E97B8', 1.2) + D('M106 31Q123 36 140 31', 0, '#5E97B8', 1.1) + D('M121 50L122 60L119.500 63L122 66L121.500 77H124.500L124 66L126.500 63L124 60L125 50Z', 'url(#xoVi)', '#3F7698', 1) + E(123, 80, 17, 4.600, 'url(#xoVi)', st('#3F7698', 1.2)) + D('M112 79Q123 76 134 79', 0, '#fff', 1.2) + D('M107.500 17Q107 24 108.500 29', 0, '#fff', 2.200) + brillo(138, 18, .75) + pie5('PbO')][k](), N[k]);
  LAM.oxusos.rejilla = 10;

  // Anhídridos conocidos, con el mismo detalle
  LAM.anhusos = (N, _, k) => cel(xoD + '<defs>' + xoG('Ro', '#8E1410 #F2564A #D22B22 #7A0E0A') + xoG('Co', '#2A0D04 #7A3412 #4E1C08 #240A03') + xoG('Ne', '#0A0D16 #4A5470 #232A3E #0A0D16') + xoG('Or', '#8A5A08 #FFD76A #E0A21E #7A4E06') + xoG('Am', '#5E2A06 #C9772A #96500F #4E2204') + xoG('Lv', '#FFE680 #FF9A2E #D8391A', 1) + xoG('Hu', 'rgba(230,226,190,.85) rgba(200,205,220,.35)') + '</defs>' + [
    // gas carbónico: extintor y vaso de gaseosa con hielo, burbujas y sorbete
    () => som(38, 86, 26) + som(112, 86, 34) + D('M46 22Q66 22 66 44V56', 0, '#0A0D16', 5) + D('M46 22Q66 22 66 44V56', 0, '#4A5470', 2) + D('M61 55H71L74 72H58Z', '#2B3145', '#8C9AB8', 1.2) + R(24, 30, 30, 55, 8, 'url(#xoRo)', st('#5E0A06', 1.3)) + D('M24 38Q24 28 34 27H44Q54 28 54 38', 'url(#xoRo)', '#5E0A06', 1.2) + R(33, 18, 12, 10, 2, 'url(#xoMe)', st('#47546A', 1.1)) + D('M30 17L52 11L53 14L34 21ZM32 22L50 25L49 28L33 26Z', '#2B3145', '#8C9AB8', 1) + C(31, 23, 3.600, '#fff', st('#47546A', 1)) + D('M31 23l1.500 -2', 0, '#E2384A', 1.4) + R(27, 46, 24, 22, 2, '#fff', st('#C9CFDC', .8)) + fo(39, 61, 'CO_2', 12, '#8E1410') + D('M28 34V80', 0, 'rgba(255,255,255,.55)', 2.2) +
      D('M92 24H134L129 82Q113 87 97 82Z', 'rgba(191,228,247,.35)', '#9FD0EA', 1.5) + D('M94 36H132L128.500 80Q113 84.500 97.500 80Z', 'url(#xoCo)') + E(113, 36, 19, 3.800, '#A8653A', st('#5E2A10', .8)) + [[100, 34, 11, -12], [113, 32, 12, 10], [122, 37, 9, 24]].map(q => G(`translate(${q[0]} ${q[1]}) rotate(${q[3]})`, R(-q[2] / 2, -q[2] / 2, q[2], q[2], 2, 'rgba(225,243,255,.82)', st('#8CC4E0', .9)) + D(`M${-q[2] / 4} ${-q[2] / 4}h${q[2] / 3}`, 0, '#fff', 1.4))).join('') + D('M116 34L126 4L134 2', 0, '#E2384A', 4) + D('M117 32L126.500 5L134 3', 0, '#fff', 1, ' stroke-dasharray="4 4"') + nub(16, 21).map((q, j) => mueve(C(0, 0, (1 + (j % 3) * .5).toFixed(1), 'rgba(255,240,220,.85)'), `${(100 + q[0] * 26).toFixed(1)} ${(76 - q[1] * 8).toFixed(1)};${(100 + q[0] * 26).toFixed(1)} 42`, (1.6 + q[1] * 1.6).toFixed(2))).join('') + D('M97 28L101 78', 0, 'rgba(255,255,255,.7)', 2.2),
    // gas sulfuroso: volcán con lava, azufre y humo, y orejones conservados
    () => som(62, 86, 58) + G('translate(61 27) scale(.86 .72) translate(-61 -26)', sm(D('M52 26Q38 22 44 12Q34 4 48 1Q54 -6 64 1Q80 -3 80 8Q92 12 80 20Q78 28 70 26Z', 'url(#xoHu)'), '.95;.6;.95', 2.6) + D('M50 14Q56 8 62 13M66 8Q74 6 76 13', 0, 'rgba(255,255,255,.55)', 1.4)) +
      caras('#1A1214', 1.1, [['M4 86L30 58L48 28L54 32L44 58L40 86Z', '#6A5450'], ['M54 32L48 28L74 28L68 33Z', '#3A2A2A'], ['M54 32L68 33L72 60L80 86H40L44 58Z', '#574240'], ['M68 33L74 28L92 58L120 86H80L72 60Z', '#3E2E2E']]) + D('M49 28L73 28L69 33Q61 36 53 32Z', 'url(#xoLv)', '#8E2A08', .8) + sm(D('M58 33Q56 44 60 52Q54 62 58 72Q56 80 60 86H67Q64 78 66 70Q62 60 67 52Q64 44 65 34Z', 'url(#xoLv)', '#8E2A08', .8), '1;.75;1', 1.6) + D('M62 40Q60 48 63 54Q60 62 62 70', 0, '#FFF4B0', 1.4) + D('M46 34L40 46M76 36L84 50M30 62L22 74M94 66L102 78', 0, 'rgba(255,255,255,.18)', 1.3) + [[45, 36, 3], [50, 42, 2.400], [76, 40, 3], [81, 48, 2.200], [42, 46, 2]].map(q => C(...q, '#FFE14A', st('#9A7A08', .7))).join('') + grano(62, 86, 52, 7, 24, ['#8A716C', '#2A1E1E', '#FFE14A'], 8) +
      E(132, 82, 25, 6, '#EEF3F9', st('#8794AE', 1.2)) + E(132, 80.500, 19, 4, '#CBD6E6') + [[120, 76, -10], [134, 77, 8], [146, 77, -6], [127, 69, 12], [140, 70, -14], [133, 62, 4]].map(q => G(`translate(${q[0]} ${q[1]}) rotate(${q[2]})`, D('M-9 1Q-8 -6 0 -6Q9 -6 9 1Q7 6 0 5Q-7 6 -9 1Z', 'url(#xoOr)', '#7A4406', 1) + D('M-5 0Q0 -3 5 0', 0, '#8A4E0A', 1) + D('M-5 -3.500Q-2 -5 2 -4.500', 0, 'rgba(255,255,255,.6)', 1.1))).join(''),
    // sílice: cristales de cuarzo sobre roca, arena y botella de vidrio
    () => som(56, 85, 50) + som(132, 86, 20) + caras('#2A2E3A', 1.1, [['M10 84L18 70L42 64L52 84Z', '#8A8478'], ['M42 64L74 65L86 84H52Z', '#A59E90'], ['M74 65L92 74L98 84H86Z', '#6E685C']]) + D('M22 76Q32 72 38 78M56 73Q64 70 72 77', 0, '#4E4A40', 1.2) +
      gema(30, 55, .8, ['#FFFFFF', '#D6ECFA', '#9CC3DE', '#6E9ABA', '#3A5E7A'], -16) + gema(78, 55, .8, ['#FFFFFF', '#D6ECFA', '#9CC3DE', '#6E9ABA', '#3A5E7A'], 15) + gema(54, 45, 1.300, ['#FFFFFF', '#E4F4FE', '#ACD0E8', '#7AA6C6', '#3A5E7A'], 0) + brillo(62, 21, .95) + brillo(26, 42, .55, 2.4) +
      D('M92 86Q104 74 114 78Q124 74 154 86Z', '#E8C98A', '#8A6430', 1.1) + grano(122, 86, 28, 11, 34, ['#B98A44', '#FFF0C8', '#9A6E30'], 14) + D('M124 14H138V32Q149 38 149 48V78Q149 82 145 82H117Q113 82 113 78V48Q113 38 124 32Z', 'rgba(110,200,150,.55)', '#2E7A56', 1.4) + R(122.500, 10, 17, 6, 1.500, 'rgba(150,225,185,.8)', st('#2E7A56', 1.2)) + D('M118 50V76M127 18V32', 0, 'rgba(255,255,255,.8)', 2.4) + D('M144 50V74', 0, 'rgba(20,70,50,.4)', 2),
    // arsénico blanco: frasco ámbar con calavera, polvo y espátula
    () => som(56, 86, 28) + som(116, 86, 36) + R(42, 10, 28, 12, 3, 'url(#xoNe)', st('#0A0D16', 1.1)) + D('M46 12V20M51 12V20M56 12V20M61 12V20M66 12V20', 0, 'rgba(255,255,255,.22)', 1) + D('M46 22H66V29Q82 32 82 44V80Q82 85 77 85H35Q30 85 30 80V44Q30 32 46 29Z', 'url(#xoAm)', '#3A1804', 1.4) + D('M35 44V78', 0, 'rgba(255,240,215,.65)', 2.4) + R(38, 42, 38, 36, 2, '#FFF8E6', st('#8A6430', 1)) + R(38, 42, 38, 7, 0, '#D22B22') + T(57, 48, 'VENENO', 6.800, '#fff') +
      D('M49 74L65 64M49 64L65 74', 0, '#1B2030', 3) + D('M48 59Q48 51 57 51Q66 51 66 59Q66 64 62.500 65.500V69H51.500V65.500Q48 64 48 59Z', '#fff', '#1B2030', 1.3) + E(53.300, 59.500, 2.300, 2.600, '#1B2030') + E(60.700, 59.500, 2.300, 2.600, '#1B2030') + D('M57 62l-1.200 2.500h2.400ZM54.500 66.500V69M57 66.500V69M59.500 66.500V69', '#1B2030', '#1B2030', .9) +
      E(116, 82, 33, 6, '#9FC0EA', st('#4C6A94', 1.1)) + E(116, 80.500, 29, 4.500, '#DDEBFA') + D('M90 81Q98 72 104 63Q110 53 117 53Q124 54 129 64Q134 73 143 81Q116 87 90 81Z', 'url(#xoSa)', '#8794AE', 1.2) + D('M117 54Q112 64 116 72Q120 78 117 83M126 62Q128 70 135 77', 0, '#BFC8D8', 1.2) + grano(116, 82, 24, 26, 36, ['#AEB9CC', '#fff', '#8794AE'], 17) + G('translate(127 48) rotate(38)', E(0, 10, 5, 9, 'url(#xoMe)', st('#47546A', 1.1)) + R(-1.800, -34, 3.600, 36, 1.500, 'url(#xoMe)', st('#47546A', 1)) + E(0, 12, 3.600, 5.500, '#fff')) + brillo(100, 40, .6),
    // pirolusita: mineral negro con agujas brillantes, polvo y pila en corte
    () => som(52, 86, 48) + som(127, 86, 22) + D('M4 86Q24 78 52 80Q82 78 100 86Z', '#1B2030') + grano(52, 86, 44, 8, 26, ['#5A6480', '#0A0D16', '#8A94B0'], 3) + caras('#05070E', 1.2, [['M12 82L20 52L38 46L42 82Z', '#2E364C'], ['M20 52L34 24L48 32L38 46Z', '#59658A'], ['M34 24L58 12L66 28L48 32Z', '#8692B4'], ['M58 12L80 30L76 48L66 28Z', '#3E4866'], ['M48 32L66 28L76 48L60 58L38 46Z', '#49557A'], ['M38 46L60 58L62 83L42 82Z', '#222A3E'], ['M60 58L76 48L92 62L88 83H62Z', '#343E5A'], ['M80 30L92 62L76 48Z', '#1B2234']]) +
      D('M26 56L30 76M31 53L35 77M36 52L39 72M48 56L50 78M54 60L56 80M66 58L70 80M73 55L78 79M80 56L85 78M46 36L58 48M52 34L66 46M60 32L72 46', 0, 'rgba(200,212,240,.4)', 1.1) + D('M37 26L56 15M24 51L33 32', 0, 'rgba(255,255,255,.7)', 1.4) + brillo(60, 20, .75) +
      R(120, 8, 14, 7, 2, 'url(#xoMe)', st('#47546A', 1.1)) + R(109, 14, 36, 70, 4, 'url(#xoNe)', st('#05070E', 1.3)) + R(109, 14, 36, 20, 4, 'url(#xoOr)', st('#5E3E04', 1)) + D('M109 31H145V35H109Z', '#E8EDF6') + R(109, 79, 36, 5, 2, 'url(#xoMe)', st('#47546A', 1)) + T(127, 28, '+', 17, '#3A2604') + T(127, 78, '−', 15, '#fff') + D('M129 39L118 57H126L122 71L137 52H128.500Z', '#FFD84A', '#8A5A08', 1) + D('M114 18V76', 0, 'rgba(255,255,255,.5)', 2),
    // trióxido de cromo: cristales rojo oscuro en luna de reloj y caño cromado con gota
    () => som(42, 86, 38) + som(124, 88, 28) + D('M4 70Q42 92 80 70Q78 84 42 87Q6 84 4 70Z', 'rgba(191,228,247,.5)', '#9FD0EA', 1.3) + E(42, 71, 38, 6.500, 'rgba(191,228,247,.22)', st('#9FD0EA', 1.1)) + caras('#2E0206', 1, [['M12 72L20 60L34 58L38 74Z', '#8E1420'], ['M34 58L52 60L58 74H38Z', '#6A0C16'], ['M52 60L66 62L72 72L58 74Z', '#A31C2A']]) + gema(26, 54, .68, ['#F07080', '#B82436', '#7A0E1C', '#4E0610', '#2E0206'], -20) + gema(60, 55, .66, ['#F07080', '#B82436', '#7A0E1C', '#4E0610', '#2E0206'], 18) + gema(43, 47, 1.050, ['#FF8A98', '#CF3044', '#8E1424', '#5A0812', '#2E0206'], 0) + brillo(50, 28, .8) +
      D('M96 82V46Q96 18 122 18Q148 18 148 42V54H134V44Q134 32 122 32Q111 32 111 48V82Z', 'url(#xoMe)', '#3A4660', 1.4) + D('M100.500 78V46Q101 23 122 22.500', 0, 'rgba(255,255,255,.9)', 2.6) + D('M108 80V48Q108 30 122 29', 0, 'rgba(40,52,80,.45)', 1.8) + R(132, 52, 18, 6, 2, 'url(#xoMe)', st('#3A4660', 1.2)) + R(89, 79, 30, 7, 2.500, 'url(#xoMe)', st('#3A4660', 1.3)) + R(117.500, 8, 9, 11, 2, 'url(#xoMe)', st('#3A4660', 1.1)) + R(104, 3, 36, 7, 3.500, 'url(#xoMe)', st('#3A4660', 1.2)) + D('M108 5.500H134', 0, '#fff', 1.4) + mueve(D('M0 -6Q-5 2 0 4Q5 2 0 -6Z', '#6EC6F5', '#1C6FA8', 1), '141 66;141 82', 1.5) + brillo(104, 34, .8)
  ][k]() + pie5(['CO_2', 'SO_2', 'SiO_2', 'As_2O_3', 'MnO_2', 'CrO_3'][k]), N[k]);
  LAM.anhusos.rejilla = 6;

  // Peróxidos conocidos, con el mismo detalle
  LAM.perusos = (N, _, k) => cel(xoD + '<defs>' + xoG('PeB', '#3A1606 #A8562A #6E3010 #331204') + xoG('PeY', '#FFF6C8 #F2DE8A #C9A94A', 1) + xoG('PeS', '#8794AE #4A5878 #232C44', 1) + xoG('PeP', '#F4C27A #C97E34 #7E430F', 1) + xoG('PeT', '#8A5A34 #5E3A1E #3A220E', 1) + xoG('PeC', '#1C9A8A #5AE0CC #28B09E #127266', 1) + xoG('PeM', '#7FC4E8 #2C78AC #123E66', 1) + '</defs>' + [
    // agua oxigenada: frasco marrón, algodón con espuma y curita
    () => som(48, 86, 28) + som(112, 86, 40) + R(37, 6, 22, 15, 2.500, 'url(#xoSa)', st('#6A7690', 1.1)) + D('M41 8V20M45 8V20M49 8V20M53 8V20', 0, '#AEB9CC', 1) + D('M40 21H56V27Q70 30 70 42V80Q70 85 65 85H31Q26 85 26 80V42Q26 30 40 27Z', 'url(#xoPeB)', '#2A0E02', 1.4) + R(27, 41, 42, 34, 0, '#F4F7FB', st('#8794AE', .8)) + R(27, 41, 42, 8, 0, '#1C6FA8') + T(48, 47.300, 'AGUA', 6.800, '#fff') + T(48, 56.500, 'OXIGENADA', 6.600, '#123E66') + T(48, 63.500, '10 VOL.', 6, '#C0392B') + D('M33 69H63M37 72H59', 0, '#AEB9CC', 1.2) + D('M31 36V80', 0, 'rgba(255,235,215,.6)', 2) +
      D('M84 78Q78 70 85 65Q84 56 94 57Q99 50 106 56Q116 53 117 62Q125 66 119 74Q120 83 110 82Q104 87 97 83Q87 86 84 78Z', 'url(#xoSa)', '#8794AE', 1.2) + D('M91 66Q95 61 100 65M103 73Q109 68 113 73M90 76Q95 72 99 77', 0, '#AEB9CC', 1.3) + nub(14, 5).map((q, j) => mueve(C(0, 0, (1.600 + (j % 3)).toFixed(1), 'rgba(207,234,250,.85)', st('#5AA9D8', .7)), `${(90 + q[0] * 24).toFixed(1)} ${(60 - q[1] * 4).toFixed(1)};${(90 + q[0] * 24).toFixed(1)} ${(48 - q[1] * 12).toFixed(1)}`, (1.500 + q[1]).toFixed(2))).join('') + G('translate(134 72) rotate(-32)', R(-20, -7, 40, 14, 7, '#E9B384', st('#8A5426', 1.2)) + R(-7, -7, 14, 14, 1, '#F6DCC0', st('#8A5426', .9)) + [[-14, -2], [-14, 2.500], [-11, 0], [14, -2], [14, 2.500], [11, 0], [-3, -3], [0, 0], [3, 3], [3, -3], [-3, 3]].map(q => C(q[0], q[1], .8, '#8A5426')).join('')),
    // oxilita: submarino bajo el agua y polvo amarillento
    () => D('M2 24Q22 18 42 24T82 24T122 24T158 24V84H2Z', 'url(#xoPeM)') + D('M2 24Q22 18 42 24T82 24T122 24T158 24', 0, '#CFEAFA', 1.8) + D('M10 84Q40 76 70 82Q110 74 156 84Z', '#C8A86A', '#6A4E1E', 1) + D('M20 32H40M110 34H134M134 44H150M12 46H22', 0, 'rgba(255,255,255,.35)', 1.4) +
      D('M74 40V24H79V20H86V24H82V40Z', '#5A6888', '#1B2234', 1.1) + D('M62 45L66 34H92L96 45Z', 'url(#xoPeS)', '#1B2234', 1.3) + D('M30 55Q32 43 54 43H112Q134 44 142 54Q134 66 112 67H54Q32 67 30 55Z', 'url(#xoPeS)', '#1B2234', 1.4) + D('M36 50Q44 46 56 46H110', 0, 'rgba(255,255,255,.55)', 1.800) + D('M32 48L18 40V52L26 55L18 58V70L32 62Z', '#3A4660', '#1B2234', 1.2) + [66, 84, 102].map(x => C(x, 55, 5, '#FFE08A', st('#C9CFDC', 1.8)) + D(`M${x - 2.500} 53.500l2.500 -2`, 0, '#fff', 1.2)).join('') + D('M120 48V62M52 45V65', 0, 'rgba(10,14,26,.5)', 1.1) + [0, 1, 2, 3].map(i => mueve(C(0, 0, 1.500 + i * .5, 'rgba(225,243,255,.75)', st('#CFEAFA', .6)), `${16 + i * 3} 40;${14 + i * 4} 28`, 1.500 + i * .35)).join('') +
      D('M98 83Q106 74 114 69Q122 66 128 72Q136 77 146 83Q122 88 98 83Z', 'url(#xoPeY)', '#8A6E1E', 1.1) + grano(122, 83, 20, 12, 24, ['#A88A2E', '#FFFBE0', '#C9A94A'], 6),
    // peróxido de calcio: pan y saco de harina
    () => som(42, 86, 32) + som(114, 86, 42) + D('M18 84Q12 60 20 36Q16 28 22 24Q42 30 62 24Q68 28 64 36Q72 60 66 84Q42 88 18 84Z', '#F2E6CC', '#8A7040', 1.4) + D('M20 36Q42 42 64 36', 0, '#B89A5E', 1.8) + D('M22 24Q30 18 42 21Q54 18 62 24Q42 30 22 24Z', '#FFFFFF', '#8A7040', 1.1) + D('M58 40Q64 60 60 82', 0, 'rgba(120,90,40,.3)', 3) + R(26, 48, 32, 24, 2, '#C0392B') + T(42, 58, 'HARINA', 7.500, '#fff') + D('M42 70V62M42 66l-4 -3M42 66l4 -3M42 69l-4 -3M42 69l4 -3', 0, '#FFE08A', 1.6) +
      D('M76 80Q70 62 84 54Q98 44 116 46Q140 46 150 60Q156 72 150 80Q114 88 76 80Z', 'url(#xoPeP)', '#5E300A', 1.400) + D('M90 55Q98 60 98 68M106 49Q115 55 115 65M124 48Q133 54 133 64', 0, '#FFE6B0', 4) + D('M90 55Q98 60 98 68M106 49Q115 55 115 65M124 48Q133 54 133 64', 0, '#A8622A', 1.200) + D('M81 62Q86 55 94 52', 0, 'rgba(255,255,255,.6)', 2) + grano(114, 88, 40, 4, 22, ['#fff', '#E8DCC0'], 9) + grano(118, 62, 26, 12, 16, ['#FFF4DC', '#fff'], 12) + [0, 1, 2].map(i => sm(D(`M${98 + i * 15} 40q-4 -6 0 -11t0 -11`, 0, 'rgba(255,255,255,.5)', 2), '.15;.9;.15', 2 + i * .3)).join(''),
    // peróxido de magnesio: planta sana, suelo en corte y burbujas de oxígeno
    () => D('M6 52Q40 47 80 51Q120 47 154 52V80Q154 85 149 85H11Q6 85 6 80Z', 'url(#xoPeT)', '#24140A', 1.300) + D('M6 52Q40 47 80 51Q120 47 154 52V57Q120 53 80 57Q40 53 6 58Z', '#4C9A3C', '#24501C', 1) + D('M14 51l-2 -6M18 50.500l1 -7M28 50l-1 -5M110 49.500l-1 -6M116 49l2 -6M140 50.500l1 -7M146 51l-2 -5', 0, '#5FB84A', 1.800) + grano(80, 85, 70, 18, 34, ['#A87848', '#24140A', '#C89A6A'], 21) + D('M80 54Q78 64 70 72M80 54Q82 66 80 78M80 56Q86 66 94 70M75 65L64 66M87 65L98 62', 0, '#F2E0C0', 1.900) +
      D('M80 54Q78 40 80 20', 0, '#2E7A32', 3.600) + [[80, 44, -62], [80, 40, 60], [80, 32, -48], [80, 29, 48], [80, 22, -12]].map((q, j) => G(`translate(${q[0]} ${q[1]}) rotate(${q[2]})`, D('M0 0Q-9 -9 0 -23Q9 -9 0 0Z', j % 2 ? '#46C46C' : 'url(#xoPi)', '#1C5A2A', 1.100) + D('M0 -2V-18M0 -8l3 -3M0 -8l-3 -3M0 -13l2.500 -3M0 -13l-2.500 -3', 0, 'rgba(255,255,255,.55)', .900))).join('') +
      [[34, 70], [122, 70]].map(q => D(`M${q[0] - 13} ${q[1] + 6}Q${q[0] - 8} ${q[1] - 5} ${q[0]} ${q[1] - 6}Q${q[0] + 8} ${q[1] - 5} ${q[0] + 13} ${q[1] + 6}Q${q[0]} ${q[1] + 10} ${q[0] - 13} ${q[1] + 6}Z`, 'url(#xoSa)', '#8794AE', 1)).join('') + [[34, 60, 0], [44, 64, .4], [26, 62, .7], [122, 60, .2], [112, 64, .6], [131, 62, .9]].map(q => mueve(C(0, 0, 4.400, 'rgba(110,198,245,.9)', st('#1C6FA8', .8)) + fo(0, 1.800, 'O_2', 5.200, '#062338'), `${q[0]} ${q[1]};${q[0]} ${q[1] - 32}`, 2.400 + q[2])).join(''),
    // peróxido de bario: fuegos artificiales verdes y cohete
    () => som(132, 86, 18) + D('M0 86V72H14V62H26V74H36V66H50V78H62V70H78V86Z', '#2C3658', '#151B30', 1) + [[5, 77], [18, 67], [18, 74], [30, 79], [41, 71], [54, 82], [68, 75], [44, 78]].map(q => R(q[0], q[1], 3, 3, 0, '#FFD86A')).join('') + D('M52 72Q50 56 50 42', 0, 'rgba(180,255,190,.5)', 1.600, ' stroke-dasharray="2 4"') +
      [[50, 34, 27, 16, '#5CFF8A', 0], [94, 26, 17, 12, '#B6FF6A', .5]].map(q => sm(Array.from({ length: q[3] }, (_, i) => { const a = i / q[3] * 6.2832, r = q[2] * (i % 2 ? .78 : 1), X = (q[0] + r * Math.cos(a)).toFixed(1), Y = (q[1] + r * Math.sin(a)).toFixed(1); return D(`M${(q[0] + 5 * Math.cos(a)).toFixed(1)} ${(q[1] + 5 * Math.sin(a)).toFixed(1)}L${X} ${Y}`, 0, q[4], 2) + C(X, Y, i % 2 ? 1.300 : 2, i % 2 ? '#E8FFD0' : '#1FD65A'); }).join('') + C(q[0], q[1], 3.200, '#fff'), '1;.45;1', 1.800 + q[5])).join('') +
      D('M131 58V86', 0, '#B98A4A', 3) + R(122, 34, 18, 32, 1.500, '#1FA84A', st('#0C4A20', 1.300)) + D('M122 42L140 36V44L122 50ZM122 56L140 50V58L122 64Z', '#fff') + D('M126 36V64', 0, 'rgba(255,255,255,.5)', 1.800) + D('M119 34L131 14L143 34Z', '#E2384A', '#5E0A16', 1.300) + D('M125 31L131 20', 0, 'rgba(255,255,255,.65)', 1.600) + D('M136 66Q141 70 138 76', 0, '#D8DEEC', 1.500) + brillo(138, 77, .7, 1),
    // peróxido de cinc: tubo de crema antiséptica y pote
    () => som(56, 86, 48) + som(130, 86, 24) + G('translate(56 60) rotate(-24)', D('M-40 -15L22 -12V12L-40 15Z', 'url(#xoSa)', '#6A7690', 1.300) + D('M-33 -14.700L16 -12.300V-4L-33 -4Z', '#28B09E') + R(-45, -17, 6, 34, 1, '#AEB9CC', st('#6A7690', 1.100)) + D('M-42 -15V15', 0, '#6A7690', .900) + D('M22 -8L30 -5V5L22 8Z', '#D8DEEC', '#6A7690', 1.100) + R(-26, 0, 8, 2.600, 0, '#E2384A') + R(-23.300, -2.700, 2.600, 8, 0, '#E2384A') + T(-1, 4, 'CREMA', 8.500, '#123E66') + D('M-14 8H14', 0, '#AEB9CC', 1.400) + D('M-34 -12L14 -9.500', 0, 'rgba(255,255,255,.75)', 1.700)) + D('M84 48Q92 44 94 52Q102 54 98 62Q106 66 98 74Q104 84 90 83Q76 84 80 76Q74 68 82 64Q78 56 86 54Z', 'url(#xoSa)', '#8794AE', 1.100) + D('M86 56Q92 55 95 58M83 66Q90 64 96 67M82 77Q90 74 97 77', 0, '#AEB9CC', 1.300) +
      D('M110 54H150V78Q150 85 143 85H117Q110 85 110 78Z', 'url(#xoPeC)', '#0C4A42', 1.300) + E(130, 54, 20, 5.500, '#fff', st('#8794AE', 1.100)) + D('M118 54Q124 46 130 51Q136 44 141 54Q130 58 118 54Z', 'url(#xoSa)', '#8794AE', 1) + D('M115 62V78', 0, 'rgba(255,255,255,.6)', 2.200) + R(127, 63, 6, 16, 1, '#fff') + R(122, 68, 16, 6, 1, '#fff') + G('translate(134 22) rotate(18)', E(0, 0, 18, 5.500, 'url(#xoMe)', st('#47546A', 1.100)) + D('M-18 0V5Q0 14 18 5V0Q0 9 -18 0Z', 'url(#xoMe)', '#47546A', 1)) + brillo(120, 20, .6)
  ][k]() + pie5(['H_2O_2', 'Na_2O_2', 'CaO_2', 'MgO_2', 'BaO_2', 'ZnO_2'][k]), N[k]);
  LAM.perusos.rejilla = 6;

  // Superóxidos: máscara de respiración (KO2) y batería de sodio y oxígeno (NaO2)
  LAM.superusos = (N, _, k) => cel(xoD + '<defs>' + xoG('SuG', '#59657F #2A3246 #12172A', 1) + xoG('SuC', '#A83E0C #FFA24A #E8721C #8A2E06') + xoG('SuB', '#0C4A7A #4FB4F0 #1C78B8 #083456') + xoG('SuY', '#FFF3B0 #F2C94A #B98A12', 1) + '</defs>' + [
    // máscara con manguera y cartucho que da oxígeno, y polvo amarillo
    () => som(52, 86, 34) + som(120, 86, 34) + D('M56 62Q60 80 80 78Q96 76 96 66', 0, '#12172A', 12) + D('M56 62Q60 80 80 78Q96 76 96 66', 0, '#59657F', 8) + D('M53 68l8 -3M56 74l7 -5M63 79l4 -7M71 82l2 -8M80 82l-1 -8M88 80l-3 -7M95 75l-7 -5', 0, '#12172A', 1.600) +
      D('M22 26Q8 30 6 44M82 26Q92 30 94 42', 0, '#2A3246', 4.500) + D('M20 28Q22 8 52 8Q82 8 84 28Q86 46 74 56Q68 70 52 70Q36 70 30 56Q18 46 20 28Z', 'url(#xoSuG)', '#070A14', 1.500) + D('M27 30Q28 17 48 17Q50 26 47 37Q42 44 33 42Q27 38 27 30ZM77 30Q76 17 56 17Q54 26 57 37Q62 44 71 42Q77 38 77 30Z', 'url(#xoVi)', '#070A14', 1.500) + D('M31 31Q32 23 40 21M61 33Q61 25 66 21', 0, '#fff', 2.200) + C(52, 57, 9, 'url(#xoMe)', st('#2A3246', 1.300)) + C(52, 57, 5, '#2A3246') + D('M48 57h8M49 54.500h6M49 59.500h6', 0, '#8794AE', 1) + D('M26 48Q32 58 38 62', 0, 'rgba(255,255,255,.3)', 1.600) +
      R(100, 32, 38, 52, 5, 'url(#xoSuC)', st('#5E1E04', 1.400)) + R(98, 28, 42, 7, 2.500, 'url(#xoMe)', st('#47546A', 1.100)) + R(98, 78, 42, 7, 2.500, 'url(#xoMe)', st('#47546A', 1.100)) + R(103, 42, 32, 26, 2, '#FFF8E6', st('#8A4E0A', .900)) + fo(119, 59, 'KO_2', 12, '#8A2E06') + D('M106 38V76', 0, 'rgba(255,255,255,.55)', 2) + D('M96 66L100 62', 0, '#12172A', 5) +
      [[107, 0], [119, .5], [131, .9]].map(q => mueve(sm(C(0, 0, 5, 'rgba(110,198,245,.9)', st('#1C6FA8', .8)) + fo(0, 1.900, 'O_2', 5.600, '#062338'), '1;.5;1', 2), `${q[0]} 23;${q[0]} 10`, 2 + q[1])).join('') + D('M134 86Q140 78 146 76Q152 78 157 86Z', 'url(#xoSuY)', '#8A6410', 1) + grano(146, 86, 9, 7, 12, ['#A87A12', '#FFFBE0'], 4),
    // celda de sodio y oxígeno que prende un foco
    () => som(62, 86, 54) + som(136, 86, 16) + R(14, 38, 94, 46, 6, 'url(#xoSuB)', st('#062338', 1.400)) + R(20, 44, 24, 34, 2, 'url(#xoMe)', st('#3A4660', 1.100)) + T(32, 65, 'Na', 12, '#1B2A4A') + R(78, 44, 24, 34, 2, '#1B2234', st('#05070E', 1.100)) + grano(90, 77, 10, 30, 26, ['#59657F', '#8794AE'], 9) + fo(90, 65, 'O_2', 12, '#8CD8FF') + R(48, 44, 26, 34, 1, 'rgba(225,243,255,.28)', st('#BFE4F7', 1)) + [[0, 52], [.6, 62], [1.100, 71]].map(q => mueve(C(0, 0, 4.300, '#C9A6FF', st('#4A2A8A', .900)) + T(0, 1.800, 'Na⁺', 4.600, '#2A1458'), `52 ${q[1]};70 ${q[1]}`, 1.800 + q[0] * .4)).join('') +
      R(26, 31, 12, 8, 1.500, 'url(#xoMe)', st('#47546A', 1)) + R(84, 31, 12, 8, 1.500, 'url(#xoMe)', st('#47546A', 1)) + T(22, 32, '−', 12, '#8CD8FF') + T(103, 33, '+', 12, '#FF9A90') + D('M32 31V16Q32 12 40 12H118Q128 12 128 24V66H132', 0, '#FF6B5A', 2.200) + D('M90 31V24Q90 20 98 20H112Q118 20 118 28V72Q118 76 126 76H132', 0, '#5CC8FF', 2.200) + D('M18 42V80', 0, 'rgba(255,255,255,.55)', 1.800) +
      sm(C(138, 42, 19, 'rgba(255,224,120,.28)'), '1;.4;1', 1.500) + D('M126 42Q126 29 138 29Q150 29 150 42Q150 50 144 56V62H132V56Q126 50 126 42Z', 'rgba(255,240,170,.92)', '#A87A12', 1.300) + D('M134 60V48L136.500 44L138 48L139.500 44L142 48V60', 0, '#D8741C', 1.500) + D('M130 41Q130 34 136 32.500', 0, '#fff', 2) + R(131, 62, 14, 14, 2, 'url(#xoMe)', st('#47546A', 1.100)) + D('M131 66.500H145M131 71H145', 0, '#47546A', 1.200) + R(127, 76, 22, 8, 2, '#2A3246', st('#070A14', 1))
  ][k]() + pie5(['KO_2', 'NaO_2'][k]), N[k]);
  LAM.superusos.rejilla = 2;

  // Hidruros metálicos conocidos, con el mismo detalle
  LAM.hidusos = (N, _, k) => cel(xoD + '<defs>' + xoG('HiG', '#4A3A1A #C9A24A #8A6A24 #3E3012') + xoG('HiL', '#FFFFFF #E8EDF6 #A8B4CA') + xoG('HiT', '#0A5A44 #4ADBA8 #1FA67C #0A4A38') + xoG('HiF', '#FFF4B0 #FFA51F #E8381A', 1) + xoG('HiA', '#FF8A7A #D8332A #7E120C', 1) + '</defs>' + [
    // hidrolita: con agua suelta hidrógeno e infla el globo meteorológico
    () => som(38, 86, 28) + som(116, 86, 22) + D('M54 40Q70 36 82 52Q92 66 104 62', 0, '#12172A', 5.500) + D('M54 40Q70 36 82 52Q92 66 104 62', 0, '#8794AE', 3) + R(16, 40, 42, 45, 5, 'rgba(191,228,247,.3)', st('#9FD0EA', 1.500)) + D('M18 58H56V80Q56 83 53 83H21Q18 83 18 80Z', 'rgba(70,160,220,.6)') + D('M20 83Q26 70 34 72Q40 66 47 73Q53 75 54 83Z', 'url(#xoSa)', '#8794AE', 1) + grano(37, 83, 14, 8, 12, ['#8794AE', '#fff'], 7) + nub(12, 6).map((q, j) => mueve(C(0, 0, 1.400 + (j % 3) * .6, 'rgba(255,255,255,.85)'), `${(23 + q[0] * 28).toFixed(1)} 72;${(23 + q[0] * 28).toFixed(1)} 60`, (.9 + q[1]).toFixed(2))).join('') + R(13, 34, 48, 8, 2.500, 'url(#xoMe)', st('#47546A', 1.100)) + D('M21 47V78', 0, 'rgba(255,255,255,.7)', 2) + mueve(fo(37, 53, 'H_2', 10, '#fff'), '0 0;0 -2;0 0', 1.800) +
      mueve(D('M116 66L108 50M116 66L124 50M116 66V74', 0, '#C9CFDC', 1.300) + D('M116 2Q144 4 142 28Q138 46 119 52H113Q94 46 90 28Q88 4 116 2Z', 'url(#xoHiL)', '#7A88A4', 1.400) + D('M112 52H120L118 57H114Z', '#C9CFDC', '#7A88A4', 1) + D('M98 24Q100 10 113 8', 0, '#fff', 3) + fo(117, 31, 'H_2', 15, '#1C6FA8') + R(107, 70, 18, 13, 2, '#E8721C', st('#5E1E04', 1.200)) + R(110, 73, 7, 5, 1, '#1B2234') + C(121, 75.500, 1.600, '#A6E35A') + D('M125 72L131 66', 0, '#C9CFDC', 1.300) + C(131, 66, 1.500, '#FF6B5A'), '0 0;0 -2.500;0 0', 3),
    // hidruro de magnesio: tanque en corte que guarda hidrógeno y auto que lo usa
    () => som(48, 86, 44) + som(126, 86, 28) + D('M14 46Q14 30 30 30H70Q86 30 86 46V66Q86 82 70 82H30Q14 82 14 66Z', 'url(#xoHiT)', '#04261C', 1.500) + D('M24 48Q24 38 34 38H66Q76 38 76 48V64Q76 74 66 74H34Q24 74 24 64Z', '#12202E', '#04261C', 1.100) + nub(34, 12).map((q, j) => C((29 + q[0] * 42).toFixed(1), (43 + q[1] * 26).toFixed(1), 3 + (j % 3) * .5, j % 2 ? '#B4C0D2' : '#8794AE', st('#47546A', .7))).join('') + nub(11, 23).map((q, j) => mueve(at(-1.700, 0, 1.900, 'H') + at(1.700, 0, 1.900, 'H'), `${(31 + q[0] * 36).toFixed(1)} ${(45 + q[1] * 22).toFixed(1)};${(33 + q[0] * 36).toFixed(1)} ${(43 + q[1] * 22).toFixed(1)};${(31 + q[0] * 36).toFixed(1)} ${(45 + q[1] * 22).toFixed(1)}`, 1.500 + (j % 4) * .3)).join('') + D('M20 40Q22 34 30 33.500H66', 0, 'rgba(255,255,255,.6)', 2) + R(26, 80, 10, 5, 1, '#2A3246') + R(64, 80, 10, 5, 1, '#2A3246') + R(44, 19, 12, 12, 2, 'url(#xoMe)', st('#47546A', 1.100)) + R(38, 14, 24, 5, 2.500, '#E2384A', st('#5E0A16', 1)) + D('M56 25H84Q92 25 92 34V62Q92 70 100 70H104', 0, '#12172A', 4.500) + D('M56 25H84Q92 25 92 34V62Q92 70 100 70H104', 0, '#8794AE', 2.200) +
      D('M102 80V68Q103 62 110 61L118 51Q121 48 126 48H138Q142 48 145 52L151 62Q156 63 156 70V80Q156 83 153 83H105Q102 83 102 80Z', 'url(#xoSa)', '#47546A', 1.300) + D('M115 61L122 53H130V61ZM133 53H139Q141 53 143 56L146 61H133Z', '#5CA8D8', '#47546A', 1) + D('M118 59L123 54', 0, '#fff', 1.500) + fo(129, 73, 'H_2', 10, '#1C6FA8') + E(154, 69, 1.700, 2.600, '#FFE08A') + [115, 144].map(x => C(x, 82, 6, '#161A28', st('#05070E', 1)) + C(x, 82, 2.800, 'url(#xoMe)')).join(''),
    // alano: cohete que despega
    () => nub(20, 15).map((q, j) => sm(C((38 + q[0] * 84).toFixed(1), (80 - q[1] * 9 * (1 - Math.abs(q[0] * 2 - 1))).toFixed(1), (6 + (j % 4) * 1.800).toFixed(1), ['#C9CFDC', '#EEF1F7', '#AEB9CC'][j % 3]), '1;.75;1', 1.500 + (j % 5) * .2)).join('') + D('M118 86V20M130 86V20M118 28L130 40L118 52L130 64L118 76M130 28L118 40L130 52L118 64L130 76', 0, '#8A5A4A', 1.800) + R(114, 16, 20, 5, 1, '#A8624A', st('#3E160E', 1)) + D('M100 40H118', 0, '#A8624A', 3) + sm(D('M70 62Q62 73 72 83Q76 77 80 86Q84 77 88 83Q98 73 90 62Z', 'url(#xoHiF)', '#A82A08', 1) + D('M75 62Q72 72 80 82Q88 72 85 62Z', '#FFFBE0'), '1;.75;1;.85;1', .6) +
      D('M66 44L52 60V68L66 62ZM94 44L108 60V68L94 62Z', 'url(#xoHiA)', '#4E0804', 1.300) + D('M66 24Q68 8 80 0Q92 8 94 24V60H66Z', 'url(#xoSa)', '#47546A', 1.400) + D('M68.500 16Q72 5 80 0Q88 5 91.500 16Z', 'url(#xoHiA)', '#4E0804', 1.200) + C(80, 28, 6.500, '#5CC8FF', st('#47546A', 2)) + D('M76 26Q78 23.500 81 23.500', 0, '#fff', 1.600) + R(66, 42, 28, 9, 0, '#1C6FA8') + fo(80, 49, 'AlH_3', 8, '#fff') + D('M70 22V58', 0, 'rgba(255,255,255,.85)', 1.800) + D('M72 60H88L91 65H69Z', '#47546A', '#12172A', 1.100) + brillo(28, 18, .6) + brillo(140, 10, .5, 2.300) + brillo(46, 34, .4, 1.500),
    // hidruro de sodio: polvo gris guardado en aceite, matraz y pastillas
    () => som(34, 86, 24) + som(86, 86, 24) + som(134, 86, 22) + R(16, 24, 36, 11, 3, '#1C6FA8', st('#062338', 1.200)) + D('M21 26V33M26 26V33M31 26V33M36 26V33M41 26V33M46 26V33', 0, 'rgba(255,255,255,.3)', 1) + D('M18 35H50V40Q54 42 54 48V80Q54 85 49 85H19Q14 85 14 80V48Q14 42 18 40Z', 'rgba(225,238,250,.32)', '#9FD0EA', 1.500) + D('M16 54H52V79Q52 83 48 83H20Q16 83 16 79Z', 'rgba(242,201,74,.42)') + D('M16.500 72Q26 66 34 69Q44 65 51.500 71V79Q51.500 83 48 83H20Q16.500 83 16.500 79Z', '#9AA5BC', '#59657F', 1) + grano(34, 83, 16, 12, 26, ['#59657F', '#D8DEEC', '#6E7A94'], 10) + R(19, 47, 30, 15, 1.500, '#FFF8E6', st('#8A6430', .900)) + fo(34, 58, 'NaH', 10.500, '#8E1410') + D('M18.500 48V78', 0, 'rgba(255,255,255,.75)', 1.900) +
      D('M79 22V44L63 76Q59 85 68 85H104Q113 85 109 76L93 44V22', 'rgba(200,230,250,.25)', '#9FD0EA', 1.500) + D('M72 60H100L108 77Q111 83.500 104 83.500H68Q61 83.500 64 77Z', 'url(#xoPi)') + R(76, 18, 20, 5, 2, 'rgba(225,243,255,.7)', st('#9FD0EA', 1.200)) + D('M82 26V45L70 70', 0, 'rgba(255,255,255,.7)', 1.900) + [[76, 0], [86, .4], [96, .8]].map(q => mueve(C(0, 0, 2.200, 'rgba(230,255,235,.85)'), `${q[0]} 80;${q[0]} 64`, 1.300 + q[1])).join('') +
      G('translate(134 40) rotate(28)', D('M-20 0Q-20 -8 -12 -8H0V8H-12Q-20 8 -20 0Z', '#E2384A', '#5E0A16', 1.200) + D('M0 -8H12Q20 -8 20 0Q20 8 12 8H0Z', '#F4F7FB', '#7A88A4', 1.200) + D('M-14 -4.500H13', 0, 'rgba(255,255,255,.7)', 2)) + E(126, 76, 12, 7, '#C9D2E2', st('#6A7690', 1.100)) + E(126, 73, 12, 7, '#fff', st('#6A7690', 1.100)) + D('M118 73H134', 0, '#AEB9CC', 1.400) + E(146, 80, 9, 5, '#E8B52E', st('#7A5204', 1.100)) + E(146, 78, 9, 5, '#FFE08A', st('#7A5204', 1.100)) + D('M140 78H152', 0, '#B98A12', 1.200)
  ][k]() + pie5(['CaH_2', 'MgH_2', 'AlH_3', 'NaH'][k]), N[k]);
  LAM.hidusos.rejilla = 4;

  LAM.oxdoble = (N, _, k) => cel([
    () => roc(58, 54, .82, '#3A4258', '#0E1220') + [[112, 30, 20], [118, 50, -8], [110, 70, 30]].map((q, i) => mueve(G(`translate(${q[0]} ${q[1]}) rotate(${q[2]})`, D('M-10 -3H9A4 4 0 0 1 9 5H-7A2.600 2.600 0 0 1 -7 0H6', 0, '#DCE5F2', 2)), '0 0;-7 0;0 0', 1.8 + i * .3)).join('') + pie5('Fe_3O_4'),
    () => R(24, 24, 112, 16, 2, '#D9472B', st('#5E1408', 1.6)) + R(66, 40, 28, 26, 0, '#8FA0B8', st('#47546A', 1.6)) + R(66, 40, 28, 12, 0, '#D9472B', st('#5E1408', 1.6)) + R(24, 66, 112, 14, 2, '#8FA0B8', st('#47546A', 1.6)) + mueve(R(0, 0, 26, 10, 3, '#F2D9A8', st('#7A5A08', 1.4)) + R(10, -14, 6, 14, 2, '#8A5A2A', st('#3A1E08', 1.2)), '40 14;96 14;40 14', 3) + pie5('Pb_3O_4'),
    () => cris(80, 50, .95, '#5A4A48', '#1E1412') + pie5('Mn_3O_4')][k](), N[k]);
  LAM.oxdoble.rejilla = 3;

  LAM.lluviaac = N => {
    const H = 292, defs = '<defs>' + xoG('LlN', '#C3CCE2 #7C88AA #46506E', 1) + xoG('LlF', '#8FA0C8 #5A6A9A #3C4874') + xoG('LlL', '#C4684A #A04A34 #743020') + xoG('LlC', '#6A3022 #C87256 #A04A34 #5A2418') + xoG('LlT', '#5E8A4A #3E6234', 1) + xoG('LlA', '#7FC4D8 #2E7A98 #1A4E6C', 1) + xoG('LlK', '#5A3A20 #A87A4C #6A4628') + xoG('LlR', '#FF7A6A #D8332A #8E1A14', 1) + '</defs>';
    // suelo, cerros y pista
    const suelo = D('M0 214Q40 188 92 208Q138 196 190 212Q240 188 300 206Q360 186 440 208V240H0Z', '#2C3E66') + D('M0 236Q110 226 220 234Q330 226 440 234V292H0Z', 'url(#xoLlT)', '#2A4624', 1) + D('M0 262H226Q236 270 226 280H0Z', '#4A5064', '#2B3145', 1.2) + D('M8 271H222', 0, '#FFE08A', 2, ' stroke-dasharray="14 10"') + grano(250, 262, 180, 20, 46, ['#8A9A4A', '#2A4624', '#B9A23A'], 5);
    // fábrica de ladrillo con dos chimeneas
    const lad = (x, y, w, h) => { let d = ''; for (let j = 0; j * 7 < h; j++) { d += `M${x} ${y + j * 7}h${w}`; for (let i = j % 2 ? 7 : 14; i < w; i += 14) d += `M${x + i} ${y + j * 7}v${Math.min(7, h - j * 7)}`; } return D(d, 0, 'rgba(60,18,10,.45)', 1); };
    const chim = (x, y, h) => D(`M${x} ${y + h}L${x + 3} ${y}H${x + 15}L${x + 18} ${y + h}Z`, 'url(#xoLlC)', '#3E160E', 1.3) + D(`M${x + 2.300} ${y + 14}H${x + 15.700}L${x + 16.300} ${y + 24}H${x + 1.700}Z`, '#F2E6D8') + R(x + 1, y - 4, 16, 6, 1.500, '#8A3E2C', st('#3E160E', 1.2)) + E(x + 9, y - 3.500, 6, 1.600, '#1A0A08');
    const vent = (x, y) => R(x, y, 15, 15, 1, '#FFD86A', st('#3E160E', 1.4)) + D(`M${x + 7.500} ${y}v15M${x} ${y + 7.500}h15`, 0, '#8A4E0A', 1.2) + D(`M${x + 2} ${y + 5}l3 -3`, 0, '#fff', 1.4);
    const fab = E(74, 252, 70, 6, 'rgba(0,0,0,.28)') + chim(82, 124, 80) + chim(108, 142, 66) + caras('#3E160E', 1.3, [['M10 204V182L38 168V182L66 168V182L94 168V204Z', '#7A8AB4']]) + D('M14 186L34 176M42 186L62 176M70 186L90 176', 0, '#C6D2EE', 2.4) + R(10, 200, 122, 50, 0, 'url(#xoLlL)', st('#3E160E', 1.4)) + lad(10, 200, 122, 50) + R(8, 197, 126, 5, 1, '#D8DEEC', st('#4A5574', 1)) + vent(18, 210) + vent(40, 210) + vent(62, 210) + R(90, 214, 32, 36, 1, '#4A5574', st('#1B2030', 1.4)) + D('M90 221H122M90 228H122M90 235H122M90 242H122', 0, '#8794AE', 1.2) + R(10, 246, 80, 4, 0, '#5A2418');
    // humo que sale y sube
    const bola = (r, c) => C(0, 0, r, c) + E(-r * .3, -r * .32, r * .5, r * .38, 'rgba(255,255,255,.22)');
    const hum = [[91, 116, 0], [117, 134, 1]].map(q => [0, 1, 2, 3].map(i => { const X = q[0] + i * 9, Y = q[1] - i * 13; return mueve(sm(bola(7 + i * 2.600, ['#8C96B2', '#7A849F', '#98A2BC', '#A9B2CA'][i]), '.95;.7;.95', 2.600 + i * .3), `${X} ${Y};${X + 6} ${Y - 7};${X} ${Y}`, 2.800 + i * .4 + q[2] * .3); }).join('')).join('');
    // auto con humo del escape
    const auto = E(184, 275, 36, 4, 'rgba(0,0,0,.35)') + D('M150 268V256Q151 250 160 249L170 238Q173 235 178 235H196Q201 235 204 239L211 249Q219 250 220 257V268Q220 271 216 271H154Q150 271 150 268Z', 'url(#xoLlR)', '#5E0A06', 1.4) + D('M166 249L174 240H185V249ZM189 240H197Q200 240 202 243L206 249H189Z', '#CFEAFA', '#5E0A06', 1.1) + D('M169 247L175 241M192 247L196 242', 0, '#fff', 1.6) + D('M154 256H216', 0, 'rgba(255,255,255,.45)', 1.6) + E(217, 256, 2.400, 3, '#FFF4B0', st('#8A5A08', .8)) + R(150, 254, 3.500, 5, 1, '#FFB0A0') + [166, 204].map(x => C(x, 271, 7.500, '#161A28', st('#05070E', 1)) + C(x, 271, 3.600, 'url(#xoMe)', st('#47546A', .8))).join('') + R(143, 266, 8, 3, 1, '#8794AE') + [0, 1, 2].map(i => mueve(sm(bola(3.500 + i * 1.300, '#98A2BC'), '.9;.3;.9', 1.800), `${140 - i * 8} ${265 - i * 5};${135 - i * 8} ${261 - i * 5};${140 - i * 8} ${265 - i * 5}`, 1.800 + i * .3)).join('');
    // nube cargada
    const nube = mueve(E(326, 118, 76, 8, 'rgba(20,28,50,.5)') + D('M262 120C236 120 234 90 260 88C258 66 288 56 302 70C314 48 350 50 356 72C376 60 402 74 396 94C416 98 412 120 392 120Z', 'url(#xoLlN)', '#36405C', 1.6) + D('M266 90C266 74 286 68 298 78M308 74C318 60 342 62 348 78M362 80C376 74 388 82 388 92', 0, 'rgba(255,255,255,.6)', 2.6) + D('M256 110Q276 118 296 110Q318 120 342 111Q366 119 392 109', 0, 'rgba(30,38,62,.45)', 2.4) + fo(327, 104, 'H_2SO_4  HNO_3', 15, '#10142A'), '0 0;3 0;0 0', 5);
    const gotas = nub(26, 9).map((q, i) => { const x = 258 + (i + .5) / 26 * 158, y = 124 + q[1] * 74; return mueve(D('M0 0l-4 11', 0, i % 3 ? '#B6EE5E' : '#E2FF9A', 2.4, ' stroke-linecap="round"'), `${x.toFixed(0)} ${y.toFixed(0)};${(x - 11).toFixed(0)} ${(y + 30).toFixed(0)}`, .8 + (i % 4) * .15); }).join('');
    // árbol con hojas quemadas
    const hoj = (x, y, g, c) => G(`translate(${x} ${y}) rotate(${g})`, D('M0 0Q4 -6 11 -1Q6 5 0 0Z', c, '#4A3208', .9) + D('M1 0L9 -.5', 0, '#4A3208', .7));
    const arb = E(262, 251, 26, 4, 'rgba(0,0,0,.28)') + D('M254 251Q259 236 257 218Q250 206 238 199L240 196Q252 202 258 209Q259 194 253 180L256 179Q263 192 263 204Q270 192 284 187L285 190Q273 197 267 212Q266 236 272 251Q263 247 254 251Z', 'url(#xoLlK)', '#3A2010', 1.3) + D('M259 246Q262 230 261 214M266 244Q264 232 264 222M248 203L243 189M274 195L276 181', 0, '#3A2010', 1.7) + [[238, 198, 190, '#C98A2A'], [243, 189, 250, '#A86A1E'], [253, 180, 220, '#B9A23A'], [256, 179, 310, '#C98A2A'], [276, 181, 280, '#A86A1E'], [285, 188, 340, '#B9A23A'], [280, 190, 40, '#8A5A1E'], [246, 201, 130, '#8A5A1E'], [262, 193, 330, '#C98A2A']].map(q => hoj(...q)).join('') + mueve(hoj(0, 0, 20, '#C98A2A'), '282 200;276 222;284 244', 3) + hoj(240, 252, 10, '#A86A1E') + hoj(280, 254, 170, '#C98A2A');
    // lago con peces muertos
    const pez = (x, y, g) => G(`translate(${x} ${y}) rotate(${g})`, D('M-10 0Q-2 -6 8 0L14 -4V4L8 0Q-2 6 -10 0Z', '#D8E2EE', '#5A6A86', 1) + D('M-7.500 -1.500l2.400 2.400M-5.100 -1.500l-2.400 2.400', 0, '#1B2030', 1) + D('M-1 -2.500Q1 0 -1 2.500', 0, '#5A6A86', .9));
    const lago = D('M250 270Q258 257 306 258Q362 256 372 269Q374 284 312 285Q250 285 250 270Z', 'url(#xoLlA)', '#C8B27A', 2.4) + D('M264 267H286M326 264H350M292 280H314M340 278H356', 0, 'rgba(255,255,255,.6)', 1.6) + mueve(pez(0, 0, -6), '286 273;286 271;286 273', 2.2) + mueve(pez(0, 0, 8), '330 272;330 274;330 272', 2.600);
    // busto de mármol gastado
    const est = E(400, 253, 32, 4.500, 'rgba(0,0,0,.3)') + R(372, 243, 56, 9, 1, 'url(#xoSa)', st('#6A7690', 1.3)) + R(378, 212, 44, 31, 1, 'url(#xoSa)', st('#6A7690', 1.3)) + R(374, 207, 52, 6, 1, 'url(#xoSa)', st('#6A7690', 1.2)) + D('M379 207Q378 192 392 188L393 181Q385 176 386 166Q386 153 399 152Q412 152 413 165Q414 176 407 181L408 188Q422 192 421 207Q412 201 400 206Q388 201 379 207Z', 'url(#xoSa)', '#6A7690', 1.4) + D('M386 166Q384 154 392 151Q399 146 407 151Q415 155 413 166Q408 160 406 156Q398 162 390 158Q388 162 386 166Z', '#C3CBDA', '#6A7690', 1.1) + D('M391 167Q393.500 165 396 167M403 167Q405.500 165 408 167M399.500 167L398 173H401.500M395.500 177.500Q399.500 176 403.500 177.500M388 196Q394 201 398 206M412 196Q406 201 403 206', 0, '#6A7690', 1.300) + D('M410 153L405 160L409 165L404 172M382 200L388 203L386 206M384 214L390 222L386 229L393 238M416 243L411 234L415 226M396 243L399 236', 0, '#3E4A62', 1.700) + D('M421 212L414 212L417 219L422 221ZM378 236L384 239L383 243H378Z', '#2C3E66') + [[392, 171], [406, 176], [404, 194], [390, 195], [402, 222], [396, 228], [407, 231], [386, 248], [414, 248]].map(q => E(q[0], q[1], 1.700, 1.200, '#8A96AE')).join('') + [[370, 254], [376, 256], [429, 254], [424, 257]].map(q => D(`M${q[0]} ${q[1]}l3 -3l4 1l1 3Z`, '#E8ECF4', '#6A7690', .8)).join('');
    return lam(xoD + defs + suelo + hum + fab + lago + arb + est + gotas + nube + auto + fo(181, 100, 'SO_2', 17, AM) + fo(181, 194, 'NO_2', 15, AM) + meF(200, 94, 234, 96, '#fff', 3) + meF(201, 180, 240, 132, '#fff', 3) +
      L(N, 0, 62, 34, 108, 88) + L(N, 1, 326, 26, 326, 62) + L(N, 2, 336, 226, 288, 196), H, 'Cómo se forma la lluvia ácida');
  };

  LAM.puenteo = (N, _, k) => cel(k ? iob(28, 48, 17, 'Na', 'Na^{+}', 13) + iob(132, 48, 17, 'Na', 'Na^{+}', 13) + D('M52 20H46V76H52M108 20H114V76H108', 0, '#fff', 2.4) + enl(66, 48, 94, 48, 1, AM) + at(66, 48, 13, 'O', 'O', 13) + at(94, 48, 13, 'O', 'O', 13) + T(122, 24, '2−', 13, CE) + pie5('Na_2O_2')
    : enl(62, 50, 98, 50, 1, AM) + enl(62, 50, 34, 74, 1) + enl(98, 50, 126, 26, 1) + sm(D('M80 38V62', 0, 'none') + E(80, 50, 9, 14, AM, ' fill-opacity=".35"'), '1;.3;1', 1.6) + at(60, 50, 17, 'O', 'O') + at(100, 50, 17, 'O', 'O') + at(33, 75, 10, 'H', 'H') + at(127, 25, 10, 'H', 'H') + pie5('H_2O_2'), N[k]);
  LAM.puenteo.rejilla = 2;

  // ===== Hidróxidos =====
  LAM.formahid = N => {
    const H = 232, y = 116, oh = (x, yy, m) => at(x, yy, 18, 'O', 'O', 16) + at(x + 22 * (m || 1), yy - 9, 10, 'H', 'H', 11);
    return lam(iob(50, y, 23, 'M', 'Ca^{2+}', 16) + iob(94, y, 21, 'O', 'O^{2−}', 16) + T(134, y + 9, '+', 26) + mueve(agH(186, y - 12, 1.05), '0 0;0 -4;0 0', 2.4) + meF(232, y, 266, y, '#fff', 4) + iob(338, y, 23, 'M', 'Ca^{2+}', 16) + mueve(oh(296, y + 6, -1), '0 0;0 -4;0 0', 2.2) + mueve(oh(382, y + 6), '0 0;0 -4;0 0', 2.6) + fo(72, 172, 'CaO', 20, AM) + fo(186, 172, 'H_2O', 20, CE) + fo(338, 172, 'Ca(OH)_2', 20, SI) +
      L(N, 0, 72, 40, 72, y - 22) + L(N, 1, 186, 212, 186, 180) + L(N, 2, 338, 40, 338, y - 24), H, 'Formación del hidróxido de calcio');
  };

  const cinta = (x, y, c) => R(x - 9, y - 46, 18, 52, 2, '#F2E6D0', st('#8A7A58', 1.4)) + R(x - 9, y + 6, 18, 26, 2, c, st(OS, 1.2));
  const mtz = (x, y, k, c) => P(x, y, k, D('M-9 -46V-20L-30 18C-34 26 -30 32 -22 32H22C30 32 34 26 30 18L9 -20V-46', 'rgba(200,225,255,.14)', '#9FC0EA', 2.6) + D('M-20 3L-28 18C-31 25 -28 29 -22 29H22C28 29 31 25 28 18L20 3Z', c) + D('M-13 -46H13', 0, '#9FC0EA', 4));
  tiraF('propbase', () => [
    esc3('Tacto jabonoso', R(66, 62, 96, 38, 13, '#FFC6DE', st('#7A1646', 2)) + R(80, 72, 68, 18, 8, 'none', st('#C9608E', 1.6)) + [[58, 48, 9], [84, 36, 13], [120, 44, 9], [150, 32, 14], [176, 54, 10]].map((q, i) => mueve(C(q[0], q[1], q[2], '#BFE8FF', ' fill-opacity=".35"' + st('#CDEBFF', 1.4)), '0 0;0 -7;0 0', 2 + i * .3)).join('')),
    esc3('Papel tornasol en una base', vaso(120, 118, 90, 62, '#7FB8E8', .6) + mueve(cinta(120, 66, '#2F62E8'), '0 0;0 5;0 0', 2.4) + T(196, 74, 'azul', 18, CE)),
    esc3('Fenolftaleína en una base', mtz(110, 76, 1.05, '#E0218A') + mueve(C(0, 0, 4, '#F5D6E6'), '110 8;110 60', 1.4) + T(188, 82, 'rojo', 17, RS) + T(188, 100, 'grosella', 17, RS)),
    esc3('Neutraliza un ácido', iob(44, 62, 20, 'H', 'H^{+}', 17) + T(78, 70, '+', 24) + iob(112, 62, 24, 'O', 'OH^{−}', 16) + meF(142, 62, 166, 62, '#fff', 3.4) + mueve(agH(194, 54, 1), '0 0;0 -4;0 0', 2.2) + T(194, 114, 'agua', 17, CE))]);

  LAM.basescasa = (N, _, k) => cel([
    () => btl(56, 50, .86, '#C9E4FF', 'NaOH', 13) + D('M96 24H120Q134 24 134 38V56Q134 66 124 66Q114 66 114 74V84', 0, '#8FA0B8', 11) + D('M96 24H120Q134 24 134 38V56Q134 66 124 66Q114 66 114 74V84', 0, '#C9D3E2', 6) + pie5('NaOH'),
    () => btl(56, 50, .86, '#FFE0B8', 'KOH', 14) + P(116, 58, .9, R(-16, -14, 32, 40, 6, '#8BE0C8', st('#1E6A56', 1.6)) + D('M0 -14V-26M-10 -26H8', 0, '#1E6A56', 4)) + [[108, 22, 6], [126, 14, 8]].map((q, i) => mueve(C(q[0], q[1], q[2], '#BFE8FF', ' fill-opacity=".35"' + st('#CDEBFF', 1.2)), '0 0;0 -5;0 0', 2 + i * .4)).join('') + pie5('KOH'),
    () => R(16, 18, 128, 66, 0, '#B98A62', st('#5E3A1E', 1.6)) + R(16, 18, 76, 66, 0, '#F7F9FC') + D('M92 18V84', 0, '#fff', 2) + G('translate(92 46) rotate(12)', R(-13, -6, 26, 16, 2, '#F2D9A8', st('#7A5A08', 1.3)) + R(-4, -30, 8, 24, 3, '#8A5A2A', st('#3A1E08', 1.3))) + pie5('Ca(OH)_2'),
    () => btl(62, 50, .86, '#3E7BE0', 'Mg(OH)_2', 10.500) + P(118, 62, 1, D('M-16 -18H16L12 18H-12Z', 'rgba(255,255,255,.2)', '#9FC0EA', 1.8) + D('M-14 -6H14L11.500 16H-11.500Z', '#fff')) + pie5('Mg(OH)_2')][k](), N[k]);
  LAM.basescasa.rejilla = 4;

  // ===== Ácidos =====
  tiraF('propacid', () => [
    esc3('Sabor agrio', E(84, 70, 40, 30, '#FFE14A', st('#8A6A00', 2)) + D('M122 62Q136 62 132 72Q128 80 120 78', '#FFE14A', '#8A6A00', 2) + C(168, 74, 28, '#FFF3A6', st('#C9A21A', 5)) + [0, 1, 2, 3, 4, 5].map(i => G(`translate(168 74) rotate(${i * 60})`, D('M0 -3L-7 -20Q0 -26 7 -20Z', '#FFE14A', '#C9A21A', 1))).join('') + D('M62 58Q72 46 88 46', 0, '#FFF7C8', 3)),
    esc3('Papel tornasol en un ácido', vaso(120, 118, 90, 62, '#9FD0E8', .6) + mueve(cinta(120, 66, '#E8392E'), '0 0;0 5;0 0', 2.4) + T(196, 74, 'rojo', 18, '#FF9A90')),
    esc3('Corroe un metal', vaso(112, 120, 116, 78, 'url(#qAg)', .72) + D('M78 114V96L92 90L100 98L112 88L124 97L138 91L146 100V114Z', '#9FB0C6', '#47546A', 1.6) + [[88, 84], [104, 72], [122, 80], [138, 74], [112, 56]].map((q, i) => mueve(C(q[0], q[1], 5, '#DFF3FF', ' fill-opacity=".5"' + st('#fff', 1.2)), '0 0;0 -12;0 0', 1.6 + i * .2)).join('') + fo(200, 60, 'H_2', 22, AM)),
    esc3('Conduce la electricidad', circ(120, iob(96, 94, 9, 'H', 'H^{+}', 9) + iob(120, 102, 10, 'Cl', 'Cl^{−}', 9), 1))]);

  LAM.gasagua = (N, _, k) => cel(k ? vaso(80, 88, 100, 74, 0, .78) + [[50, 50, 0], [84, 42, 1], [108, 62, 0], [66, 72, 1], [96, 74, 1], [44, 70, 0]].map((p, i) => vib(p[2] ? iob(p[0], p[1], 11, 'Cl', 'Cl^{−}', 10) : iob(p[0], p[1], 8, 'H', 'H^{+}', 9), 1.8, i)).join('') + pie5('HCl (ac)', SI)
    : R(30, 14, 100, 72, 9, 'rgba(200,225,255,.08)', st('#9FC0EA', 2.4)) + [[52, 34], [100, 32], [72, 60], [112, 66]].map((p, i) => vib(at(p[0] - 11, p[1], 7, 'H', 'H', 8) + at(p[0] + 4, p[1], 11, 'Cl', 'Cl', 10), 2.6, i)).join('') + pie5('HCl (g)'), N[k]);
  LAM.gasagua.rejilla = 2;

  LAM.formaoxac = N => {
    const H = 236, y = 108, so = (x, h) => (h ? [[-30, -26, 1], [30, -26, 1], [-30, 26, 2], [30, 26, 2]] : [[0, -36, 2], [-32, 22, 2], [32, 22, 2]]).map((q, i) => enl(x, y, x + q[0], y + q[1], q[2]) + (h && i < 2 ? enl(x + q[0], y + q[1], x + q[0] * 1.72, y + q[1] * .9, 1) + at(x + q[0] * 1.75, y + q[1] * .9, 9, 'H', 'H', 10) : '') + at(x + q[0], y + q[1], 14, 'O', 'O', 14)).join('') + at(x, y, 19, 'S', 'S', 18);
    return lam(so(70) + T(132, y + 9, '+', 26) + mueve(agH(184, y - 10, 1), '0 0;0 -4;0 0', 2.4) + meF(226, y, 260, y, '#fff', 4) + so(336, 1) + fo(70, 172, 'SO_3', 20, NJ) + fo(184, 172, 'H_2O', 20, CE) + fo(336, 172, 'H_2SO_4', 20, SI) +
      L(N, 0, 70, 30, 70, y - 50) + L(N, 1, 184, 214, 184, 180) + L(N, 2, 336, 30, 336, y - 22), H, 'Formación del ácido sulfúrico');
  };

  LAM.polihidrata = (N, _, k) => cel(fo(34, 52, 'P_2O_5', 20, NJ) + T(66, 53, '+', 20) + Array.from({ length: k + 1 }, (_, i) => mueve(agua(0, 0, 1.05), k > 1 ? ['98 34;98 30;98 34', '134 34;134 30;134 34', '116 64;116 60;116 64'][i] : `${(k ? 94 : 112) + i * 36} 46;${(k ? 94 : 112) + i * 36} 42;${(k ? 94 : 112) + i * 36} 46`, 2 + i * .3)).join('') + pie5(['HPO_3', 'H_4P_2O_7', 'H_3PO_4'][k], SI), N[k]);
  LAM.polihidrata.rejilla = 3;

  LAM.poliac = (N, _, k) => { const e = ['S', 'X', 'Cl'][k], t = ['S', 'Cr', 'Cl'][k], x = k > 1 ? [26, 62, 98, 134] : [50, 110]; return cel(x.slice(1).map((q, i) => enl(x[i], 46, q, 46, 1)).join('') + x.slice(1).map((q, i) => at((x[i] + q) / 2, 46, k > 1 ? 7 : 12, 'O', k > 1 ? '' : 'O', 13)).join('') + x.map((q, i) => (k > 1 ? [[0, -26], [0, 26]] : [[0, -30], [0, 30], [i ? 32 : -32, 0]]).map(v => enl(q, 46, q + v[0], 46 + v[1], 1) + at(q + v[0], 46 + v[1], 8, 'O')).join('') + at(q, 46, k > 1 ? 13 : 17, e, t, k > 1 ? 12 : 15)).join('') + pie5(['H_2S_2O_7', 'H_2Cr_2O_7', 'H_2Cl_4O_{11}'][k]), N[k]); };
  LAM.poliac.rejilla = 3;

  LAM.tioac = (N, _, k) => { const q = [[[-34, 0], [34, 0]], [[0, -30], [34, 0], [0, 30], [-34, 0]], [[0, -30], [-32, 20], [32, 20]]][k], n = [1, 2, 3][k]; return cel(q.map((v, i) => { const s = k === 0 ? i === 1 : k === 1 ? i < 2 : true; return enl(80, 48, 80 + v[0], 48 + v[1], 1) + (s ? sm(C(80 + v[0], 48 + v[1], 14.5, 'none', st(AM, 2.4)), '1;.3;1', 1.6) : '') + at(80 + v[0], 48 + v[1], 11, s ? 'S' : 'O', s ? 'S' : 'O', 12); }).join('') + at(80, 48, 16, ['Cl', 'S', 'C'][k], ['Cl', 'S', 'C'][k], 14) + pie5(['HClOS', 'H_2S_3O_2', 'H_2CS_3'][k]), N[k]); };
  LAM.tioac.rejilla = 3;

  // ===== Iones y sales =====
  LAM.cationanion = (N, _, k) => cel(k ? capas(54, 50, '17+', [2, 8, 8], [14, 25, 37], ['#8FA3D9', '#8FA3D9', CE], 4) + meF(136, 26, 100, 40, AM, 2.4) + mueve(ele(0, 0, 5), '136 26;104 38;136 26', 2.4) + fo(126, 74, 'Cl^{1−}', 24, CE) + T(126, 95, 'gana 1 e⁻', 12, GR)
    : capas(50, 50, '12+', [2, 8], [16, 30], ['#8FA3D9', NJ], 4) + [0, 1].map(i => meF(86, 38 - i * 14, 116, 28 - i * 14, AM, 2.4) + mueve(ele(0, 0, 5), `${86} ${38 - i * 14};118 ${27 - i * 14};86 ${38 - i * 14}`, 2.4 + i * .3)).join('') + fo(122, 74, 'Mg^{2+}', 24, NJ) + T(122, 95, 'pierde 2 e⁻', 12, GR), N[k]);
  LAM.cationanion.rejilla = 2;

  LAM.neutral = N => {
    const H = 300, g = (x, y, r, e, t, z, i) => vib(iob(x, y, r, e, t, z), 1.6, i);
    return lam(vaso(92, 136, 112, 84, '#4A3A8E', .72) + vaso(348, 136, 112, 84, '#1E5A7E', .72) + g(68, 104, 13, 'H', 'H^{+}', 13, 1) + g(112, 110, 17, 'Cl', 'Cl^{−}', 14, 2) + g(326, 106, 15, 'Na', 'Na^{+}', 13, 3) + g(372, 108, 16, 'O', 'OH^{−}', 12, 4) + fo(92, 160, 'HCl', 18, RS) + fo(348, 160, 'NaOH', 18, CE) + meF(126, 172, 164, 206, '#8FA3D9', 4) + meF(314, 172, 276, 206, '#8FA3D9', 4) + vaso(220, 282, 150, 100, 0, .74) + g(178, 240, 15, 'Na', 'Na^{+}', 13, 5) + g(206, 256, 17, 'Cl', 'Cl^{−}', 14, 6) + vib(agH(256, 236, .8), 1.6, 2) +
      L(N, 0, 92, 30, 74, 92) + L(N, 1, 348, 30, 370, 92) + L(N, 2, 376, 216, 268, 236) + L(N, 3, 62, 226, 164, 240), H, 'Neutralización del ácido clorhídrico con hidróxido de sodio');
  };

  LAM.clasesal = (N, _, k) => cel([
    () => iob(80, 46, 26, 'S', 'SO_4^{2−}', 17) + iob(32, 46, 17, 'Na', 'Na^{+}', 14) + iob(128, 46, 17, 'Na', 'Na^{+}', 14) + pie5('Na_2SO_4'),
    () => iob(48, 46, 19, 'Na', 'Na^{+}', 15) + at(100, 46, 26, 'C') + fo(105, 52, 'CO_3^{2−}', 15, '#fff') + sm(C(74, 30, 13.5, 'none', st(AM, 2.4)), '1;.3;1', 1.6) + at(74, 30, 10, 'H', 'H', 12) + pie5(`Na[${AM}|H]CO_3`, '#fff'),
    () => iob(80, 46, 21, 'M', 'Mg^{2+}', 15) + iob(34, 46, 19, 'O', 'OH^{−}', 13) + sm(C(34, 46, 22.5, 'none', st(AM, 2.4)), '1;.3;1', 1.6) + iob(126, 46, 20, 'Cl', 'Cl^{−}', 15) + pie5(`Mg[${AM}|(OH)]Cl`, '#fff'),
    () => iob(26, 46, 17, 'M', 'Ca^{2+}', 13) + iob(62, 46, 19, 'C', 'CO_3^{2−}', 12.500) + iob(98, 46, 16, 'Cu', 'Mg^{2+}', 12) + iob(134, 46, 19, 'C', 'CO_3^{2−}', 12.500) + pie5(`[${AM}|CaMg](CO_3)_2`, '#fff'),
    () => P(80, 80, 1.3, D('M-40 0Q0 -58 40 0Z', '#F4F7FB', '#AEB9D6', 1.6) + nub(20, 6).map(q => C((-20 + q[0] * 40).toFixed(1), (-7 - q[1] * 12).toFixed(1), 1.6, '#C3CEE2')).join('')) + pie5('CuSO_4'),
    () => cris(80, 48, .95, '#2F8FFF', '#0B3A8E') + mueve(agua(24, 30, 1), '0 0;0 -4;0 0', 2) + mueve(agua(136, 34, 1), '0 0;0 -4;0 0', 2.4) + mueve(agua(28, 72, 1), '0 0;0 -4;0 0', 2.7) + pie5('CuSO_4·5H_2O', CE)][k](), N[k]);
  LAM.clasesal.rejilla = 3;

  LAM.salescasa = (N, _, k) => cel([
    () => btl(80, 50, .88, '#FFF3A6', 'NaClO', 12) + pie5('NaClO'),
    () => bol(56, 50, .86, '#DCE6FF', 'NaHCO_3', 11) + P(122, 60, 1, D('M-20 18V-2Q-24 -22 -8 -20Q0 -32 10 -20Q24 -20 20 -2V18Z', '#D99A4A', '#6E3E0E', 1.6) + D('M-8 -8L-4 4M2 -10L6 2', 0, '#F2CF92', 2.4)) + pie5('NaHCO_3'),
    () => R(46, 16, 68, 10, 1, '#F2E6D0', st('#8A7A58', 1.6)) + R(54, 26, 52, 50, 0, '#F7F0E2', st('#8A7A58', 1.6)) + D('M64 26V76M74 26V76M86 26V76M96 26V76', 0, '#C9BC9C', 1.6) + R(44, 76, 72, 9, 1, '#F2E6D0', st('#8A7A58', 1.6)) + D('M58 34Q70 44 66 58M92 40Q100 52 90 66', 0, '#A89A78', 1.2) + pie5('CaCO_3'),
    () => D('M40 20H70V58Q72 66 84 66H112Q126 66 126 76V84H50Q40 84 40 74Z', '#F7F9FC', '#8794AE', 1.8) + [28, 40, 52].map(y => D(`M40 ${y}Q55 ${y + 6} 70 ${y - 2}`, 0, '#C3CEE2', 1.6)).join('') + D('M86 66Q82 76 88 84M104 66Q100 76 106 84', 0, '#C3CEE2', 1.6) + D('M126 74q9 -2 9 4t-9 6', '#E8B48A', '#8A5A3A', 1.4) + pie5('CaSO_4·2H_2O')][k](), N[k]);
  LAM.salescasa.rejilla = 4;

  // ===== Ejemplos resueltos =====
  const ASP = {   // izquierda, su carga, derecha, su carga, subíndices que recibe cada uno, fórmula, respuesta, ancho
    PbH: ['Pb', '4+', 'H', '1−', '1', '4', `Pb[${CE}|]H[${AM}|_4]`, 'hidruro plúmbico', 170],
    FeO: ['Fe', '3+', 'O', '2−', '2', '3', `Fe[${CE}|_2]O[${AM}|_3]`, 'óxido férrico', 140],
    NO: ['N', '5+', 'O', '2−', '2', '5', `N[${CE}|_2]O[${AM}|_5]`, 'anhídrido nítrico', 170],
    FeOH: ['Fe', '3+', 'OH', '1−', '1', '3', `Fe(OH)[${AM}|_3]`, 'hidróxido férrico', 170],
    AlSO: ['Al', '3+', 'SO_4', '2−', '2', '3', `Al[${CE}|_2](SO_4)[${AM}|_3]`, 'sulfato de aluminio', 186],
    NaOO: ['Na', '1+', 'O_2', '2−', '2', '1', `Na[${CE}|_2]O_2`, 'peróxido de sodio', 170],
    CsOO: ['Cs', '1+', 'O_2', '1−', '1', '1', 'CsO_2', 'superóxido de cesio', 178]
  };
  // En una sola fila, como «Ejemplo visual»
  LAM.ejaspa = a => {
    const q = ASP[a] || ASP.FeO, g = q[2].length > 1, V = '#3DDC6A', gx = g ? 204 : 186, w = q[2] === 'SO_4' ? 36 : g ? 28 : 15, cx = gx + w + 23, so = q[2] === 'SO_4', fx = so ? 386 : g ? 372 : 350;
    const c1 = `M100 62C112 98 160 116 ${gx + 20} 98`, c2 = `M${cx - 12} 38C${cx - 48} 4 112 14 84 92`, nu = (x, t, c) => E(x, 46, 17, 12, 'none', st(V, 1.6)) + T(x, 51, t, 15, c);
    return cel(fo(58, 86, q[0], 40, VI) + T(146, 84, '+', 28, '#fff') + fo(gx, 86, q[2], g ? 36 : 40, '#FF9A90') +
      capa(1, nu(98, q[1], AM) + nu(cx, q[3], CE)) +
      capa(2, D(c1, 0, V, 1.8, ' stroke-dasharray="5 5"') + D(`M${gx + 10} 95L${gx + 21} 98L${gx + 13} 106`, 0, V, 1.8) + D(c2, 0, V, 1.8, ' stroke-dasharray="5 5"') + D('M81 81L83 93L92 85', 0, V, 1.8) + meFl(c1, T(0, 5, q[5], 17, AM), 3) + meFl(c2, T(0, 5, q[4], 17, CE), 3)) +
      capa(3, meF(cx + 24, 74, cx + 46, 74, '#8FA3D9', 3) + fo(fx, 86, q[6], so ? 30 : g ? 34 : 40)) +
      capa(4, past(fx, 124, q[7], q[8], 15)), 'Regla del aspa', so ? 488 : g ? 462 : 448, 146);
  };

  LAM.ejestado = a => {
    const s = a === 'S', X = s ? [104, 216] : [58, 160, 262], F = s ? ['S', 'O_4'] : ['K_2', 'Cr_2', 'O_7'], E0 = s ? ['x', '−2'] : ['+1', 'x', '−2'], M = s ? ['x', '4(−2) = −8'] : ['2(+1) = +2', '2x', '7(−2) = −14'];
    return cel(X.map((x, i) => R(x - 40, 46, 80, 50, 9, '#1A2250', st('#8FA3D9', 2)) + fo(x, 82, F[i], 32, E0[i] === 'x' ? VI : '#fff')).join('') + (s ? T(282, 52, '2−', 20, NJ) : '') +
      capa(1, X.map((x, i) => E0[i] === 'x' ? T(x, 32, '?', 24, VI) : T(x, 32, E0[i], 22, CE)).join('')) +
      capa(2, X.map((x, i) => T(x, 122, M[i], 17, AM)).join('')) +
      capa(3, T(160, 160, s ? 'x − 8 = −2' : '2 + 2x − 14 = 0', 22, SI)) +
      capa(4, past(160, 194, s ? 'S = +6' : 'Cr = +6', 110, 19) + sm(R(X[s ? 0 : 1] - 44, 42, 88, 58, 11, 'none', st(SI, 3.6)), '1;.35;1', 1.6)), 'Cálculo del estado de oxidación', 320, 218);
  };

  LAM.ejescala = () => {
    const X = [44, 121, 198, 275], h = [36, 66, 96, 126], n = ['+1', '+3', '+5', '+7'], u = ['hipo-…-oso', '-oso', '-ico', 'per-…-ico'];
    return cel(X.map((x, i) => R(x - 32, 176 - h[i], 64, h[i], 6, '#26306A', st('#8FA3D9', 2))).join('') + T(160, 24, 'Cl', 28, '#CFF7A6') +
      capa(1, X.map((x, i) => T(x, 168, n[i], 22, CE)).join('')) +
      capa(2, X.map((x, i) => T(x, 168 - h[i], u[i], 13, AM)).join('')) +
      capa(3, sm(R(X[2] - 36, 76, 72, 104, 9, 'none', st(SI, 4)), '1;.35;1', 1.6)) +
      capa(4, past(198, 204, 'clórico', 100, 18)), 'Los cuatro estados del cloro', 320, 228);
  };

  LAM.ejperox = () => cel(fo(92, 70, 'Ca', 40, VI) + fo(230, 70, 'O_2', 40, '#FF9A90') +
    capa(1, T(132, 34, '2+', 22, AM) + T(270, 34, '2−', 22, CE) + R(196, 32, 60, 52, 9, 'none', st(CE, 2.4) + ' stroke-dasharray="5 4"')) +
    capa(2, D('M134 42C150 96 210 82 262 92M276 42C290 112 190 84 132 92', 0, '#8FA3D9', 2.4, ' stroke-dasharray="5 5"') + fo(160, 134, `Ca[${CE}|_2](O_2)[${AM}|_2]`, 34)) +
    capa(3, sm(D('M138 146L151 130M203 146L216 130', 0, NO, 4), '1;.4;1', 1.6) + T(262, 134, '÷ 2', 20, SI)) +
    capa(4, fo(160, 178, 'CaO_2', 32, SI) + past(160, 218, 'peróxido de calcio', 176, 16)), 'Peróxido de calcio', 320, 240);

  LAM.ejoxacido = () => cel(T(160, 26, 'ácido nítrico', 18, GR) + [70, 160, 250].map((x, i) => R(x - 36, 44, 72, 64, 10, '#1A2250', st('#8FA3D9', 2)) + T(x, 88, ['H', 'N', 'O'][i], 36, ['#fff', '#A9C1FF', '#FF9A90'][i])).join('') +
    capa(1, T(160, 130, 'n = +5', 18, CE)) + capa(2, T(70, 130, 'impar: 1 H', 15, AM)) +
    capa(3, T(250, 130, '(5 + 1) ÷ 2', 15, SI) + T(273, 98, '3', 20, SI)) +
    capa(4, fo(160, 174, 'HNO_3', 34, SI) + past(160, 215, 'ácido nítrico', 136, 17)), 'Fórmula del ácido nítrico', 320, 238);

  LAM.ejpiro = () => cel(T(160, 26, 'ácido pirofosfórico', 18, GR) +
    capa(1, R(24, 42, 104, 58, 10, '#1A2250', st(CE, 2.4)) + fo(76, 80, 'P_2O_5', 28, CE)) +
    capa(2, T(148, 80, '+', 26) + mueve(agua(196, 66, 1.5), '0 0;0 -4;0 0', 2.2) + mueve(agua(258, 66, 1.5), '0 0;0 -4;0 0', 2.6) + fo(227, 112, '2H_2O', 20, AM)) +
    capa(3, [['H', '4', 62], ['P', '2', 160], ['O', '5 + 2 = 7', 258]].map(q => T(q[2], 142, q[0] + ': ' + q[1], 18, SI)).join('')) +
    capa(4, fo(160, 180, 'H_4P_2O_7', 32, SI) + past(160, 219, 'pirofosfórico', 142, 16)), 'Fórmula del ácido pirofosfórico', 320, 242);

  LAM.ejanion = () => { const x = 150, y = 78, o = [[-30, -26], [30, -26], [-30, 26], [30, 26]]; return cel(o.map(q => enl(x, y, x + q[0], y + q[1], 1) + at(x + q[0], y + q[1], 15, 'O', 'O', 15)).join('') + at(x, y, 20, 'S', 'S', 19) +
    capa(1, fo(38, 84, `[${AM}|H_2]SO_4`, 19, CE)) +
    capa(2, [[-1, 66], [1, 66]].map((q, i) => mueve(iob(0, 0, 13, 'H', 'H^{+}', 13), `${i ? 258 : 292} ${i ? 118 : 118};${i ? 264 : 298} 110;${i ? 258 : 292} 118`, 2 + i * .3)).join('') + T(276, 148, 'salen 2', 14, AM)) +
    capa(3, D('M218 24H226V132H218M82 24H74V132H82', 0, '#8FA3D9', 2) + sm(T(244, 40, '2−', 26, NJ), '1;.4;1', 1.6)) +
    capa(4, T(160, 164, 'sulfúr-ico  →  sulf-ato', 18, AM)) +
    capa(5, past(160, 196, 'ion sulfato', 126, 18)), 'Del ácido sulfúrico al ion sulfato', 320, 220); };

  LAM.ejneutra = () => cel(fo(82, 34, `[${AM}|H_2]CO_3`, 26) + T(160, 34, '+', 24) + fo(240, 34, `Ca[${AM}|(OH)_2]`, 26) +
    capa(1, R(18, 8, 122, 40, 9, 'none', st(CE, 2.4)) + R(180, 8, 122, 40, 9, 'none', st(CE, 2.4))) +
    capa(2, [58, 98].map((x, i) => iob(x, 78, 13, 'H', 'H^{+}', 13) + iob(x + 32 + 0, 78, 0.1, 'H', '', 1)).join('') + [218, 258].map(x => iob(x, 78, 16, 'O', 'OH^{−}', 12)).join('') + meF(124, 78, 144, 78, AM, 2.8) + meF(194, 78, 178, 78, AM, 2.8) + fo(161, 116, '2H_2O', 21, AM)) +
    capa(3, iob(116, 154, 22, 'M', 'Ca^{2+}', 16) + iob(204, 154, 25, 'C', 'CO_3^{2−}', 16) + meF(142, 154, 152, 154, SI, 2.6) + meF(176, 154, 168, 154, SI, 2.6)) +
    capa(4, past(160, 206, 'CaCO₃ + 2 H₂O', 160, 18)), 'Neutralización del ácido carbónico con hidróxido de calcio', 320, 230);
})();
