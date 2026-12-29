/* Láminas de Química · Reacciones químicas (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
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
  // ===== Piezas del tema: vidrio, burbujas, moléculas y caritas =====
  const xg = (id, c, v) => `<linearGradient id="rx${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${c.split(' ').map((q, i, t) => `<stop offset="${(i / (t.length - 1)).toFixed(2)}" stop-color="${q}"/>`).join('')}</linearGradient>`;
  const DG = '<defs>' + xg('Me', '#5E6C88 #E9F0FA #A9B8D0 #566480') + xg('Mh', '#E9F0FA #A9B8D0 #5E6C88', 1) + xg('Ro', '#8E1A2A #FF6A74 #C22A3A #7A1220') + xg('Am', '#A86A08 #FFE08A #F2B21A #9A5E06') + xg('Ma', '#8A5A2E #6A4220 #4A2C12', 1) + xg('Co', '#7A3A16 #F0A070 #C8683A #6E2E0E') + xg('Zn', '#8894AC #E4EAF4 #AEB9CC #707C96') + xg('Pi', '#F6C9A0 #D99A6A', 1) + xg('Cs', '#3E8ED8 #1C5FA8', 1) + xg('Ho', '#4A5068 #23283A', 1) + '</defs>';
  // cada dibujo lleva sus propios ids: si el primero está oculto, los demás no pierden sus colores
  let nId = 0; const propio = h => { const k = 'x' + (++nId); return h.replace(/ id="(\w+)"/g, (_, i) => ` id="${i + k}"`).replace(/url\(#(\w+)\)/g, (m, i) => h.includes(` id="${i}"`) ? `url(#${i + k})` : m); };
  const lamG = (s, H, n) => propio(lam(DG + s, H, n)), celG = (s, n, w, h) => propio(cel(DG + s, n, w, h));
  const mesa = (y, a, b) => R(a || 0, y, (b || 440) - (a || 0), 9, 2, 'url(#rxMa)', st('#2E1A08', 1)) + D(`M${(a || 0) + 6} ${y + 3}H${(b || 440) - 6}`, 0, 'rgba(255,220,170,.35)', 1.2);
  const mesaC = R(0, 100, 160, 10, 0, 'url(#rxMa)') + D('M0 100H160', 0, 'rgba(255,220,170,.5)', 1.4);
  // algo que sube a unidades, reaparece b más abajo y vuelve a su sitio (con a negativo, cae)
  const sube = (h, a, b, t, d) => { const p = (a / (a + b)).toFixed(3); return `<g>${h}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-a};0 ${b};0 0" keyTimes="0;${p};${p};1" dur="${t}s" begin="${d || 0}s" repeatCount="indefinite"/></g>`; };
  const burb = (x, y, w, h, n, c, r) => nub(n, 11).map((q, i) => { const yy = (i + .5) / n, X = x + 4 + ((i * .618 + .2) % 1) * (w - 8); return sube(C(X.toFixed(1), (y - h * yy).toFixed(1), ((r || 3) * (.6 + q[0] * .6)).toFixed(1), 'rgba(255,255,255,.22)', st(c || '#DDF3FF', 1.3)), +(h * (1 - yy)).toFixed(1), +(h * yy).toFixed(1), (1.5 + q[1]).toFixed(1)); }).join('');
  const cae = (x, y, w, h, n, c, r) => nub(n, 5).map((q, i) => { const yy = (i + .5) / n, X = x + 4 + ((i * .618 + .35) % 1) * (w - 8), a = h * (1 - yy), b = h * yy, p = (a / h).toFixed(3); return `<g>${C(X.toFixed(1), (y + h * yy).toFixed(1), (r || 2.2) * (.7 + q[0] * .6), c)}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${a.toFixed(1)};0 ${(-b).toFixed(1)};0 0" keyTimes="0;${p};${p};1" dur="${(2.2 + q[1]).toFixed(1)}s" repeatCount="indefinite"/></g>`; }).join('');
  const vid = (x, y, w, h) => D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 7}Q${x - w / 2} ${y} ${x - w / 2 + 7} ${y}H${x + w / 2 - 7}Q${x + w / 2} ${y} ${x + w / 2} ${y - 7}V${y - h}`, 'rgba(200,225,255,.07)', '#BFDcff', 2.8) + D(`M${x - w / 2 + 6} ${y - h + 10}V${y - 12}`, 0, 'rgba(255,255,255,.45)', 2.4) + [.3, .5, .7].map(f => D(`M${x + w / 2 - 1} ${(y - h * f).toFixed(1)}h-7`, 0, 'rgba(225,238,255,.6)', 1.4)).join('');
  const liq = (x, y, w, h, c, o) => D(`M${x - w / 2 + 2} ${y - h}H${x + w / 2 - 2}V${y - 8}Q${x + w / 2 - 2} ${y - 2} ${x + w / 2 - 8} ${y - 2}H${x - w / 2 + 8}Q${x - w / 2 + 2} ${y - 2} ${x - w / 2 + 2} ${y - 8}Z`, c, 0, 0, ` fill-opacity="${o || .55}"`) + E(x, y - h, w / 2 - 2, 3, '#fff', ' fill-opacity=".35"');
  const tubo = (x, y, w, h, c, n) => D(`M${x - w / 2 + 1.5} ${y - h * n}V${y - w / 2}A${w / 2 - 1.5} ${w / 2 - 1.5} 0 0 0 ${x + w / 2 - 1.5} ${y - w / 2}V${y - h * n}Z`, c, 0, 0, ' fill-opacity=".7"') + D(`M${x - w / 2 - 3} ${y - h}H${x + w / 2 + 3}M${x - w / 2} ${y - h}V${y - w / 2}A${w / 2} ${w / 2} 0 0 0 ${x + w / 2} ${y - w / 2}V${y - h}`, 0, '#BFDCFF', 2.6) + D(`M${x - w / 2 + 5} ${y - h + 6}V${y - w / 2}`, 0, 'rgba(255,255,255,.5)', 2);
  const meche = (x, y, k) => P(x, y, k || 1, R(-6, 6, 12, 20, 2, 'url(#rxMe)', st('#2B3650', 1.2)) + R(-8, 14, 16, 5, 2, 'url(#rxAm)', st('#6A4206', 1)) + D('M-22 32Q-20 25 -8 25H8Q20 25 22 32Z', 'url(#rxMe)', '#2B3650', 1.2) + llama(0, 7, .62));
  const m2 = (e, x, y, r, f) => enl(x - r * .9, y, x + r * .9, y, f || 1) + at(x - r * .95, y, r, e) + at(x + r * .95, y, r, e);
  const nh3 = (x, y, r) => at(x - r * 1.25, y + r * .5, r * .66, 'H') + at(x + r * 1.25, y + r * .5, r * .66, 'H') + at(x, y, r, 'N') + at(x, y + r * 1.05, r * .66, 'H');
  const ch4 = (x, y, r) => [[-1.1, -.75], [1.1, -.75], [-1.1, .85], [1.1, .85]].map(q => at(x + q[0] * r, y + q[1] * r, r * .62, 'H')).join('') + at(x, y, r, 'C');
  const co2 = (x, y, r) => enl(x - r * 1.7, y, x + r * 1.7, y, 2) + at(x - r * 1.75, y, r * .95, 'O') + at(x + r * 1.75, y, r * .95, 'O') + at(x, y, r, 'C');
  const h2o = (x, y, r) => at(x - r * .9, y + r * .75, r * .62, 'H') + at(x + r * .9, y + r * .75, r * .62, 'H') + at(x, y, r, 'O');
  const MOL = { N2: (x, y) => m2('N', x, y, 8, 3), H2: (x, y) => m2('H', x, y, 6), O2: (x, y) => m2('O', x, y, 8, 2), NH3: (x, y) => nh3(x, y - 3, 9), CH4: (x, y) => ch4(x, y, 9), CO2: (x, y) => co2(x, y, 7.500), H2O: (x, y) => h2o(x, y - 3, 9) };
  const sub = s => s.replace(/([A-Za-z)])(\d+)/g, (_, a, b) => a + b.split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));
  const F = (x, y, s, z, c, a) => T(x, y, sub(s), z || 14, c || '#fff', a);
  const flecha = (x, y, w, t, c) => meF(x, y, x + w, y, c || AM, 4) + (t ? T(x + w / 2, y - 9, t, 11, c || AM) : '');
  const cora = (x, y, k, roto) => P(x, y, k, D('M0 8C-14 -2 -10 -13 -4 -12C-1 -12 0 -9 0 -8C0 -9 1 -12 4 -12C10 -13 14 -2 0 8Z', '#FF4F66', '#8E1A2A', 1.4) + E(-5, -7, 2, 2.6, 'rgba(255,255,255,.6)') + (roto ? D('M0 -10L-3 -5L2 -2L-2 3L0 8', 0, NOCHE, 3.4) : ''));
  // carita con brazos: letra, ánimo (1 feliz, 0 triste)
  const cara = (x, y, e, t, an) => D(`M${x - 13} ${y + 14}L${x - 16} ${y + 30}M${x + 5} ${y + 15}L${x + 7} ${y + 30}`, 0, EL[e][2], 4) + E(x - 18, y + 31, 6, 3, EL[e][2]) + E(x + 9, y + 31, 6, 3, EL[e][2]) + at(x - 4, y, 18, e) + E(x - 10, y - 7, 5, 3.4, 'rgba(255,255,255,.45)') + C(x - 9, y - 4, 2.4, '#10142A') + C(x + 2, y - 4, 2.4, '#10142A') + D(an ? `M${x - 10} ${y + 3}Q${x - 4} ${y + 9} ${x + 2} ${y + 3}` : `M${x - 9} ${y + 7}Q${x - 4} ${y + 2} ${x + 1} ${y + 7}`, 0, '#10142A', 2.2) + (an ? E(x - 14, y + 2, 2.6, 1.6, '#FF7A9A', ' fill-opacity=".6"') + E(x + 6, y + 2, 2.6, 1.6, '#FF7A9A', ' fill-opacity=".6"') : '') + C(x - 4, y - 25, 8, '#10142A', st(EL[e][1], 1.6)) + T(x - 4, y - 21, t, 11, '#fff');
  const pareja = (x, y, a, b, roto) => mueve(D(`M${x - 8} ${y + 6}Q${x + 2} ${y + 14} ${x + 12} ${y + 6}`, 0, '#E9F0FA', 4) + cara(x - 18, y, a[0], a[1], !roto) + cara(x + 26, y, b[0], b[1], !roto) + sm(cora(x, y - 32, .9, roto), '1;.55;1', 1.2), roto ? '0 0;-1.5 0;1.5 0;0 0' : '0 0;0 -3;0 0', roto ? .5 : 1.4);
  const solo = (x, y, a, an, dx, t) => mueve(cara(x, y, a[0], a[1], an), `0 0;${dx || 0} -2;0 0`, t || 1.8);
  const pista = (y) => E(108, y, 100, 9, 'rgba(120,160,255,.14)') + E(336, y, 96, 9, 'rgba(139,224,78,.14)');
  const Q = { A: ['X', 'A'], B: ['Y', 'B'], C: ['P', 'C'], D: ['Na', 'D'] };

  // 1. Reacción química
  LAM.rxenlace = N => {
    const H = 202, y = 112, cj = (x, w, c) => R(x, 46, w, 116, 14, c, st('rgba(255,255,255,.18)', 1.4));
    const lib = [['O', 206, 88], ['O', 236, 126], ['H', 192, 124], ['H', 222, 70], ['H', 248, 92], ['H', 214, 146]].map((q, i) => mueve(at(0, 0, q[0] === 'O' ? 13 : 9, q[0], q[0]), `${q[1]} ${q[2]};${q[1] + (i % 2 ? 7 : -6)} ${q[2] + (i % 3 - 1) * 7};${q[1] + (i % 3 - 1) * 5} ${q[2] - 5};${q[1]} ${q[2]}`, 2 + i * .2)).join('');
    const s = cj(12, 122, 'rgba(92,200,255,.10)') + cj(164, 112, 'rgba(255,210,26,.09)') + cj(306, 122, 'rgba(139,224,78,.10)') +
      mueve(enl(44, 76, 64, 76, 1) + at(44, 76, 10, 'H', 'H') + at(65, 76, 10, 'H', 'H'), '0 0;3 2;0 0', 1.7) + mueve(enl(82, 100, 103, 100, 1) + at(82, 100, 10, 'H', 'H') + at(103, 100, 10, 'H', 'H'), '0 0;-3 -2;0 0', 1.9) + mueve(enl(48, 134, 78, 134, 2) + at(48, 134, 14, 'O', 'O') + at(77, 134, 14, 'O', 'O'), '0 0;2 -3;0 0', 2.2) + lib +
      mueve(agH(344, 78, .8), '0 0;3 -3;0 0', 2) + mueve(agH(392, 122, .8), '0 0;-3 3;0 0', 2.3) + flecha(138, y, 18) + flecha(280, y, 18) + sm(D('M150 60l-5 9h6l-5 9', 0, AM, 3), '1;.2;1', .8) + T(73, 184, '2 H₂ + O₂', 14, CE) + T(220, 184, '4 H y 2 O', 14, AM) + T(367, 184, '2 H₂O', 14, VE);
    return lamG(s + L(N, 0, 73, 24, 73, 50) + L(N, 1, 220, 24, 220, 50) + L(N, 2, 367, 24, 367, 50), H, 'Los átomos se reordenan');
  };
  LAM.rxevid = (N, _, k) => celG([
    // gas: pastilla efervescente
    () => mesaC + liq(80, 100, 62, 56, '#7CC8FF') + burb(52, 94, 56, 50, 12, 0, 3.4) + mueve(D('M66 88Q80 82 94 88V93Q80 98 66 93Z', '#fff', '#AEB9D6', 1.2) + E(80, 88, 14, 3.4, '#FFF3E0', st('#D8C8A8', 1)), '0 0;1 -2;-1 0;0 0', 1.1) + vid(80, 100, 64, 82) + burb(56, 42, 48, 30, 5, '#fff', 2),
    // precipitado: PbI2 amarillo
    () => mesaC + liq(80, 100, 64, 54, '#CFE6FF', .35) + D('M50 97V91Q66 82 80 86T110 90V97Z', '#FFD21A', '#A87A08', 1.2) + cae(52, 48, 56, 40, 12, '#FFD21A', 2.8) + vid(80, 100, 66, 74) + P(118, 26, .9, D('M-26 -14L14 6L8 18L-32 -2Z', 'rgba(200,225,255,.3)', '#BFDCFF', 2) + D('M-4 6L12 9L8 17Z', '#CFE6FF')) + sube(gota(100, 38, .35, '#DDF0FF'), -10, 0.1, 1.2),
    // color: manzana cortada
    () => mesaC + D('M80 34C62 22 42 34 44 58C46 84 62 98 80 92C98 98 114 84 116 58C118 34 98 22 80 34Z', 'url(#rxRo)', '#5E0A16', 1.6) + D('M80 34C66 26 50 36 51 58C52 80 64 92 80 87Z', '#F3E3B0', '#8A5A1E', 1.6) + D('M80 34C94 26 110 36 109 58C108 80 96 92 80 87Z', '#B9803C', '#6A3A12', 1.6) + sm(D('M80 34C94 26 110 36 109 58C108 80 96 92 80 87Z', '#8A5522'), '.1;.8;.1', 4) + E(72, 62, 3, 6, '#5A3210') + E(88, 62, 3, 6, '#4A2608') + D('M80 34Q80 22 88 16', 0, '#6A4220', 3.4) + D('M84 22Q98 12 106 20Q96 28 84 22Z', '#5FC22A', '#1F5A0C', 1),
    // luz y calor: fósforo
    () => sm(C(92, 40, 38, '#FFB21F', ' fill-opacity=".18"'), '1;.4;1', 1.3) + sm(C(92, 40, 24, '#FFE66B', ' fill-opacity=".22"'), '.5;1;.5', .9) + G('rotate(-24 60 80)', R(20, 74, 74, 7, 1, 'url(#rxAm)', st('#6A4206', 1)) + R(78, 74, 16, 7, 1, '#3A2408')) + E(92, 60, 7, 6, '#7A1220', st('#3A0610', 1)) + llama(92, 60, .92) + P(22, 74, 1, R(-14, 0, 40, 24, 3, '#2E6BD0', st('#12306A', 1.4)) + R(-14, 16, 40, 8, 1, '#5A3210') + T(6, 12, 'fósforos', 8, '#fff')) + [0, 1, 2].map(i => sm(D(`M${120 + i * 9} ${58 - i * 8}q5 -5 0 -10t0 -10`, 0, '#FF9F5A', 2.4), '.2;1;.2', 1.5, 0, i * .3)).join('')][k](), N[k]);
  LAM.rxevid.rejilla = 2;

  // 2. Ecuación química: cada signo con su nombre
  LAM.rxecuacion = N => {
    const H = 196, y = 108, s = R(14, 78, 178, 48, 12, 'rgba(92,200,255,.12)', st(CE, 1.4)) + R(258, 78, 168, 48, 12, 'rgba(139,224,78,.12)', st(VE, 1.4)) + T(38, y + 4, 'Zn', 24) + T(65, y + 9, '(s)', 13, NJ) + T(86, y + 4, '+', 22, GR) + sm(T(107, y + 4, '2', 27, AM), '1;.45;1', 1.6) + T(142, y + 4, 'HCl', 24) + T(178, y + 9, '(ac)', 13, NJ) + flecha(200, y - 4, 44) + T(294, y + 4, 'ZnCl₂', 24) + T(335, y + 9, '(ac)', 13, NJ) + T(357, y + 4, '+', 22, GR) + T(384, y + 4, 'H₂', 24) + sm(T(410, y + 9, '(g)', 13, NJ), '1;.4;1', 1.8);
    return lamG(s + L(N, 0, 60, 34, 60, 78) + L(N, 1, 156, 166, 109, 116) + L(N, 2, 222, 34, 222, 96) + L(N, 3, 300, 166, 334, 120) + L(N, 4, 372, 34, 352, 78), H, 'Partes de una ecuación química');
  };
  LAM.rxzinc = N => {
    const H = 256, s = mesa(226) + liq(104, 226, 120, 100, '#8FD0FF') + burb(56, 216, 96, 96, 16, 0, 4.4) + P(104, 210, 1, D('M-34 8L-28 -10L-8 -18L14 -14L32 -6L36 8L20 14H-22Z', 'url(#rxZn)', '#47546A', 1.6) + D('M-28 -10L-6 -4L14 -14M-6 -4L-2 14M20 -4L18 14', 0, 'rgba(60,75,100,.6)', 1.6)) + vid(104, 226, 122, 150) + sube(m2('H', 80, 70, 6), 20, 26, 2.4) + sube(m2('H', 122, 56, 6), 14, 34, 2.9) +
      C(150, 196, 14, 'rgba(255,255,255,.12)', st('#fff', 1.6)) + D('M162 188L246 74M160 206L262 206', 0, 'rgba(255,255,255,.4)', 1.3, ' stroke-dasharray="5 4"') + C(322, 136, 88, '#12204A', st('url(#rxMe)', 6)) +
      [0, 1, 2, 3].map(i => at(262 + i * 24, 196 - Math.abs(i - 1.5) * -2, 13, 'M', 'Zn', 10)).join('') + [0, 1, 2].map(i => at(274 + i * 24, 176, 13, 'M', 'Zn', 10)).join('') + mueve(at(0, 0, 13, 'M', 'Zn²⁺', 9), '356 160;380 128;356 160', 3.4) + [[272, 96], [388, 158]].map((q, i) => mueve(at(0, 0, 13, 'Cl', 'Cl⁻', 10), `${q[0]} ${q[1]};${q[0] + 6} ${q[1] + 8};${q[0]} ${q[1]}`, 2.4 + i * .5)).join('') + mueve(at(0, 0, 9, 'H', 'H⁺', 8), '262 134;286 156;262 134', 1.8) + mueve(at(0, 0, 9, 'H', 'H⁺', 8), '310 134;306 156;310 134', 2) + mueve(m2('H', 0, 0, 9), '338 118;336 78;338 118', 2.6);
    return lamG(s + L(N, 0, 54, 24, 80, 64) + L(N, 1, 190, 240, 112, 212) + L(N, 2, 322, 24, 337, 104), H, 'Zinc en ácido clorhídrico');
  };

  // 3 a 6. Parejas de baile: cómo se reordenan
  LAM.rxbaile1 = N => lamG(pista(104) + solo(66, 70, Q.A, 1, 14) + solo(158, 70, Q.B, 1, -14) + T(108, 74, '+', 22, GR) + flecha(206, 72, 34) + pareja(334, 70, Q.A, Q.B) + L(N, 0, 108, 128, 108, 106) + L(N, 1, 334, 128, 334, 106), 146, 'A y B se unen');
  LAM.rxbaile2 = N => lamG(pista(104) + pareja(104, 70, Q.A, Q.B, 1) + flecha(206, 72, 34) + solo(294, 70, Q.A, 1, -10) + solo(386, 70, Q.B, 1, 10) + T(336, 74, '+', 22, GR) + L(N, 0, 108, 128, 108, 106) + L(N, 1, 334, 128, 334, 106), 146, 'AB se separa');
  LAM.rxbaile3 = N => lamG(pista(104) + solo(34, 70, Q.A, 1, 10) + T(66, 74, '+', 22, GR) + pareja(130, 70, Q.B, Q.C) + flecha(206, 72, 34) + pareja(302, 70, Q.A, Q.C) + T(366, 74, '+', 22, GR) + solo(408, 70, Q.B, 0, 4) + L(N, 0, 108, 128, 108, 106) + L(N, 1, 334, 128, 334, 106), 146, 'A desplaza a B');
  LAM.rxbaile4 = N => lamG(pista(104) + G('translate(-6 0)', pareja(54, 70, Q.A, Q.B) + pareja(158, 70, Q.C, Q.D)) + T(100, 58, '+', 22, GR) + flecha(208, 72, 26) + G('translate(6 0)', pareja(280, 70, Q.A, Q.D) + pareja(382, 70, Q.C, Q.B)) + T(338, 58, '+', 22, GR) + L(N, 0, 104, 128, 104, 106) + L(N, 1, 338, 128, 338, 106), 146, 'Cambio de parejas');
  LAM.rxadic = (N, _, k) => celG([
    // agua: chispa en una ampolla con H2 y O2
    () => mesaC + R(66, 88, 28, 12, 2, 'url(#rxMe)', st('#2B3650', 1)) + C(80, 50, 38, 'rgba(120,180,255,.16)', st('#BFDCFF', 2.8)) + [[60, 38], [98, 34], [76, 72], [104, 60]].map((q, i) => mueve(i === 2 ? m2('O', 0, 0, 6, 2) : m2('H', 0, 0, 5), `${q[0]} ${q[1]};${q[0] + 5} ${q[1] - 5};${q[0]} ${q[1]}`, 1.6 + i * .2)).join('') + D('M20 50H68M140 50H92', 0, 'url(#rxMe)', 5).replace(/url\(#rxMe\)/g, '#C8D3E6') + sm(D('M68 50l6 -7l3 10l5 -9l4 9l6 -3', 0, AM, 3) + C(80, 49, 12, '#FFE66B', ' fill-opacity=".35"'), '1;.1;1;.3;1', .9) + gota(124, 88, .5) + gota(138, 94, .4) + T(26, 40, '⚡', 14, AM),
    // amoniaco: reactor de Haber
    () => mesaC + R(52, 18, 56, 82, 16, 'url(#rxMe)', st('#2B3650', 1.6)) + R(62, 34, 36, 48, 8, '#12204A', st('#2B3650', 1.4)) + [[72, 46], [88, 60], [74, 74]].map((q, i) => mueve(nh3(0, 0, 6), `${q[0]} ${q[1]};${q[0] + 3} ${q[1] - 3};${q[0]} ${q[1]}`, 1.5 + i * .3)).join('') + D('M6 36H52M6 64H52', 0, '#7C8AA8', 7) + mueve(m2('N', 0, 0, 5, 3), '14 36;44 36', 1.6) + mueve(m2('H', 0, 0, 4.4), '14 64;44 64', 1.2) + D('M108 78H140V88', 0, '#7C8AA8', 7) + gota(140, 96, .45, '#9FE0B0') + T(20, 26, 'N₂', 12, '#8FB0FF') + T(20, 84, 'H₂', 12, '#fff') + T(134, 66, 'NH₃', 12, VE),
    // cal viva y agua
    () => mesaC + D('M24 72H136L122 98H38Z', 'url(#rxMh)', '#2B3650', 1.6) + D('M34 74Q56 54 80 60T126 74Z', '#F4F6FA', '#AEB9D6', 1.4) + C(58, 66, 5, '#fff', st('#C9D2E2', 1)) + C(92, 64, 6, '#fff', st('#C9D2E2', 1)) + P(112, 26, .9, G('rotate(-28)', R(-22, -12, 34, 24, 4, 'rgba(140,200,255,.55)', st('#BFDCFF', 2)))) + [0, 1, 2].map(i => mueve(gota(0, 0, .34), `${88 - i * 2} 36;${84 - i * 2} 60`, .8, i * .26)).join('') + [44, 64, 104].map((x, i) => sm(D(`M${x} 50q-6 -7 0 -14t0 -14`, 0, '#E9F0FA', 2.6), '.1;.8;.1', 2, 0, i * .5)).join('')][k](), N[k]);
  LAM.rxadic.rejilla = 3;

  // 4. Descomposición
  LAM.rxdesc = (N, _, k) => celG([
    // pirólisis
    () => mesaC + D('M44 74H116', 0, '#7C8AA8', 4) + D('M50 74L42 100M110 74L118 100', 0, '#7C8AA8', 3.4) + D('M56 46H104L98 72H62Z', 'url(#rxMh)', '#2B3650', 1.6) + D('M58 48Q70 36 82 42T102 48Z', '#F4F6FA', '#AEB9D6', 1.4) + meche(80, 74, .8) + [[66, 34], [94, 30]].map((q, i) => sube(co2(q[0], q[1], 5), 22, 8, 2 + i * .4)).join('') + T(30, 40, 'CaCO₃', 11, GR) + T(130, 24, 'CO₂', 12, '#fff'),
    // fotólisis
    () => mesaC + C(28, 24, 14, '#FFE66B', st('#F2B21A', 2)) + gira(Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45})`, D('M0 -18V-24', 0, AM, 3))).join(''), 12).replace('<g>', '<g>').replace(/^/, '<g transform="translate(28 24)">') + '</g>' + [0, 1, 2].map(i => sm(D(`M${44 + i * 3} ${36 + i * 9}L${72} ${50 + i * 14}`, 0, AM, 2.6, ' stroke-dasharray="5 4"'), '1;.3;1', 1, 0, i * .2)).join('') + liq(98, 100, 48, 50, '#CFE6FF', .5) + burb(76, 94, 44, 48, 10, 0, 3) + vid(98, 100, 50, 70) + T(46, 94, 'H₂O₂', 12, '#fff') + sube(m2('O', 100, 24, 5, 2), 10, 12, 2),
    // electrólisis del NaCl fundido
    () => mesaC + D('M56 34V14H70M104 34V14H90', 0, '#FFC93C', 3) + R(68, 6, 24, 16, 3, 'url(#rxHo)', st('#0E1428', 1)) + T(75, 18, '+', 13, NO) + T(86, 17, '−', 13, CE) + liq(80, 100, 96, 52, '#FF9A3A', .55) + R(51, 32, 10, 58, 2, '#3A4056', st('#11152A', 1)) + R(99, 32, 10, 58, 2, '#3A4056', st('#11152A', 1)) + burb(38, 92, 16, 44, 6, '#CFF7A6', 3.2) + mueve(at(0, 0, 7, 'Cl', 'Cl⁻', 6), '80 80;66 72', 1.6) + mueve(at(0, 0, 7, 'Na', 'Na⁺', 6), '80 62;94 68', 1.6) + [58, 70, 82].map(y => C(113, y, 5, 'url(#qM)', st('#47546A', 1))).join('') + vid(80, 100, 98, 72) + T(18, 40, 'Cl₂', 12, VE) + T(143, 62, 'Na', 12, VI),
    // catálisis: catalasa en una herida
    () => D('M0 62Q40 48 80 52T160 46V110H0Z', 'url(#rxPi)', '#8A5230', 1.6) + D('M52 60Q70 52 98 56Q90 70 72 70T52 60Z', '#C22A3A', '#7A1220', 1.4) + [[58, 54, 6], [68, 48, 8], [80, 50, 7], [91, 50, 8], [74, 40, 6], [86, 40, 5]].map((q, i) => sm(C(q[0], q[1], q[2], 'rgba(255,255,255,.75)', st('#DCEBFF', 1.2)), '1;.5;1', .8 + i * .15)).join('') + P(116, 24, 1, G('rotate(38)', R(-10, -20, 20, 30, 4, '#7A4A1E', st('#3A2008', 1.4)) + R(-5, 10, 10, 7, 1, '#fff', st('#AEB9D6', 1)) + R(-8, -12, 16, 14, 1, '#fff') + T(0, -2, 'H₂O₂', 7, '#10142A'))) + [0, 1].map(i => mueve(gota(0, 0, .3), '100 40;88 50', .8, i * .4)).join('') + sube(m2('O', 60, 26, 5, 2), 14, 10, 1.8) + T(34, 26, 'O₂', 12, '#FF9A90')][k](), N[k]);
  LAM.rxdesc.rejilla = 2;

  // 5. Simple desplazamiento
  LAM.rxserie = N => {
    const M = ['K', 'Ba', 'Ca', 'Na', 'Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au'], H = 218, w = 21.4;
    const s = D('M14 182H428', 0, '#8FA3D9', 2) + M.map((m, i) => { const h = 112 - i * 5.2, x = 15 + i * w, c = i < 13 ? ['#FF6A5A', '#FF9F5A', '#FFC93C'][Math.floor(i / 4.4)] : i === 13 ? '#fff' : '#8FA3D9'; return R(x, 180 - h, w - 3, h, 4, c, ' fill-opacity=".9"' + st(OS, .8)) + (i < 2 ? llama(x + 9, 180 - h + 2, .34) : '') + T(x + 9, 198, m, 12, i === 13 ? AM : '#fff'); }).join('') + D(`M${15 + 13 * w - 2} 60V204M${15 + 14 * w - 1} 60V204`, 0, AM, 1.6, ' stroke-dasharray="4 4"') + mueve(meF(150, 54, 110, 54, '#FF6A5A', 4), '0 0;-8 0;0 0', 1.6);
    return lamG(s + L(N, 0, 110, 28, 100, 92) + L(N, 1, 262, 28, 302, 132) + L(N, 2, 380, 78, 372, 146), H, 'Serie de reactividad de los metales');
  };
  LAM.rxsimple = (N, _, k) => celG([
    // zinc en ácido
    () => mesaC + liq(80, 100, 62, 54, '#8FD0FF') + burb(54, 94, 52, 50, 12, 0, 3.2) + D('M60 92L66 80L80 76L98 82L102 93Z', 'url(#rxZn)', '#47546A', 1.4) + vid(80, 100, 64, 76) + sube(m2('H', 70, 24, 5), 10, 14, 1.8) + sube(m2('H', 94, 18, 5), 8, 16, 2.1) + T(124, 26, 'H₂', 13, '#fff'),
    // clavo de hierro en CuSO4
    () => mesaC + liq(80, 100, 62, 56, '#2E8BE0', .75) + sm(liq(80, 100, 62, 56, '#8BD8A0', .6), '0;.8;0', 6) + G('rotate(12 80 60)', R(76, 18, 8, 72, 1, 'url(#rxMe)', st('#2B3650', 1)) + R(70, 13, 20, 6, 2, 'url(#rxMh)', st('#2B3650', 1)) + D('M76 90L80 98L84 90Z', '#A9B8D0', '#2B3650', 1) + R(75, 46, 10, 44, 2, 'url(#rxCo)', st('#6E2E0E', 1)) + [[74, 54], [86, 62], [73, 74], [87, 82], [80, 68]].map((q, i) => sm(C(q[0], q[1], 3.4, 'url(#qCu)', st('#6E2E0E', .8)), '1;.6;1', 1.4 + i * .2)).join('')) + vid(80, 100, 64, 76) + T(28, 62, 'CuSO₄', 11, CE) + T(130, 74, 'Cu', 13, NJ),
    // cobre en HCl: no pasa nada
    () => mesaC + liq(80, 100, 62, 54, '#CFE6FF', .4) + D('M56 88Q66 70 76 88T98 86Q104 80 104 92', 0, '#D9733A', 6) + D('M56 86Q66 68 76 86T98 84', 0, 'rgba(255,220,190,.7)', 2) + vid(80, 100, 64, 76) + sm(C(130, 34, 15, 'rgba(255,95,110,.18)', st(NO, 3)) + D('M124 28l12 12M136 28l-12 12', 0, NO, 4), '1;.5;1', 1.8) + T(28, 60, 'HCl', 12, GR)][k](), N[k]);
  LAM.rxsimple.rejilla = 3;

  // 6. Doble desplazamiento
  LAM.rxdoble = (N, _, k) => celG([
    // neutralización con fenolftaleína
    () => mesaC + D('M66 40V54L42 92Q40 98 48 98H112Q120 98 118 92L94 54V40', 'rgba(200,225,255,.08)', '#BFDCFF', 2.8) + D('M55 74H105L116 92Q117 96 111 96H49Q43 96 44 92Z', '#FF5FA2', 0, 0, ' fill-opacity=".7"') + sm(D('M55 74H105L116 92Q117 96 111 96H49Q43 96 44 92Z', '#DCEBFF'), '0;0;1;1;0', 5) + D('M62 40H98', 0, '#BFDCFF', 3.4) + R(75, 0, 10, 24, 1, 'rgba(120,190,255,.5)', st('#BFDCFF', 2)) + D('M70 14H90', 0, '#E2384A', 4) + D('M77 24H83L80 31Z', '#BFDCFF') + mueve(gota(0, 0, .3), '80 36;80 70', .9) + T(118, 16, 'HCl', 12, '#fff') + T(134, 82, 'NaOH', 11, RS),
    // precipitación de AgCl
    () => mesaC + liq(80, 100, 62, 54, '#CFE6FF', .35) + D('M51 97V90Q64 80 80 84T109 88V97Z', '#F6F8FC', '#AEB9D6', 1.2) + cae(52, 48, 56, 38, 14, '#fff', 2.8) + vid(80, 100, 64, 74) + P(116, 24, .9, G('rotate(-30)', R(-26, -9, 40, 18, 8, 'rgba(200,225,255,.45)', st('#BFDCFF', 2)))) + mueve(gota(0, 0, .32, '#DDF0FF'), '92 36;90 46', .7) + T(130, 74, 'AgCl', 12, '#fff') + T(26, 40, 'AgNO₃', 11, GR),
    // volcán de bicarbonato y vinagre
    () => mesaC + D('M18 100Q44 88 58 46H102Q116 88 142 100Z', 'url(#rxMa)', '#2E1A08', 1.6) + D('M30 98Q50 84 62 56M128 98Q112 86 100 60', 0, 'rgba(255,220,170,.35)', 2) + E(80, 46, 22, 6, '#3A2008') + D('M60 46Q58 62 50 74Q58 76 64 66Q66 82 74 80Q78 66 82 62Q88 78 96 74Q96 60 100 46Z', '#FF9A90', '#E2384A', 1.2) + [[68, 42, 7], [80, 38, 9], [92, 42, 7], [74, 32, 5], [87, 31, 6]].map((q, i) => sm(C(q[0], q[1], q[2], '#FFD9D4', st('#FF9A90', 1)), '1;.55;1', .8 + i * .14)).join('') + sube(co2(70, 18, 4.4), 8, 12, 1.8) + sube(co2(98, 14, 4.4), 6, 14, 2.1) + T(130, 22, 'CO₂', 13, '#fff')][k](), N[k]);
  LAM.rxdoble.rejilla = 3;

  // 7. Energía
  LAM.rxenerg = (N, _, k) => celG([
    // exotérmica: fogata
    () => sm(C(80, 58, 48, '#FF8A1F', ' fill-opacity=".16"'), '1;.4;1', 1.4) + E(80, 98, 54, 7, 'rgba(0,0,0,.4)') + G('rotate(14 80 90)', R(42, 84, 76, 11, 5, 'url(#rxMa)', st('#2E1A08', 1.4))) + G('rotate(-14 80 90)', R(42, 84, 76, 11, 5, 'url(#rxMa)', st('#2E1A08', 1.4)) + C(116, 89.500, 5, '#C99A62', st('#6A4220', 1))) + llama(62, 86, .9) + llama(98, 86, .9) + llama(80, 88, 1.35) + [[26, 56, -1], [134, 56, 1], [40, 26, -1], [120, 26, 1]].map((q, i) => sm(meF(q[0], q[1], q[0] + q[2] * 16, q[1] - 6, '#FF9F5A', 3.4), '1;.3;1', 1.2, 0, i * .2)).join(''),
    // endotérmica: compresa fría
    () => R(34, 34, 92, 60, 12, '#2E7BD0', st('#12306A', 1.6)) + R(40, 40, 80, 48, 8, 'rgba(200,232,255,.35)') + D('M46 34Q80 26 114 34', 0, '#8FD0FF', 2.4) + [[58, 56], [84, 70], [102, 52]].map((q, i) => G(`translate(${q[0]} ${q[1]})`, gira([0, 60, 120].map(a => G(`rotate(${a})`, D('M0 -9V9M-3 -6L0 -9L3 -6M-3 6L0 9L3 6', 0, '#fff', 1.8))).join(''), 9 + i * 2, i % 2))).join('') + [[10, 62, 1], [150, 62, -1], [22, 22, 1], [138, 22, -1]].map((q, i) => sm(meF(q[0], q[1], q[0] + q[2] * 16, q[1] + (i > 1 ? 9 : 0), '#FF9F5A', 3.4), '1;.3;1', 1.2, 0, i * .2)).join('') + R(76, 8, 8, 26, 4, '#fff', st('#8794AE', 1.2)) + R(78.500, 22, 3, 14, 1, CE)][k](), N[k]);
  LAM.rxenerg.rejilla = 2;
  const suav = u => (1 - Math.cos(Math.PI * u)) / 2, perf = (x, w, a, p, b) => u => [x + w * u, u < .18 ? a : u < .5 ? a + (p - a) * suav((u - .18) / .32) : u < .82 ? p + (b - p) * suav((u - .5) / .32) : b];
  const cur = (f, n) => 'M' + Array.from({ length: (n || 40) + 1 }, (_, i) => f(i / (n || 40)).map(v => v.toFixed(1)).join(' ')).join('L');
  const bola = (f, t, c) => mueve(C(0, 0, 7, c || AM, st('#fff', 1.4)), [0, .1, .18, .24, .3, .35, .4, .45, .5, .55, .6, .65, .7, .76, .82, .9, 1, 1, 1].map(u => f(u).map(v => v.toFixed(1)).join(' ')).join(';'), t || 5);
  const cota = (x, y1, y2, c) => D(`M${x} ${y1}V${y2}`, 0, c, 2.6) + (y2 < y1 ? D(`M${x - 5} ${y2 + 8}L${x} ${y2}L${x + 5} ${y2 + 8}`, 0, c, 2.6) : D(`M${x - 5} ${y2 - 8}L${x} ${y2}L${x + 5} ${y2 - 8}`, 0, c, 2.6));
  LAM.rxperfil = N => {
    const H = 256, g = (x, a, p, b, t, c, ca, cb) => { const f = perf(x, 168, a, p, b); return ejes(x, 204, 168, 150, 'Avance de la reacción', 'Entalpía (H)', 11, 9) + D(`M${x + 30} ${a}H${x + 164}`, 0, 'rgba(255,255,255,.35)', 1.4, ' stroke-dasharray="4 4"') + D(cur(f), 0, c, 4) + bola(f, 5) + T(x + 22, a - 9, 'R', 13, '#fff') + T(x + 156, b + (b > a ? 18 : -9), 'P', 13, '#fff') + cota(x + 84, a, p + 3, AM) + cota(x + 128, a, b, cb) + T(x + 84, 246, t, 14, c); };
    const s = g(30, 124, 82, 172, 'Exotérmica', '#FF9F5A', 0, '#FF6A5A') + g(254, 166, 72, 110, 'Endotérmica', CE, 0, CE);
    return lamG(s + L(N, 0, 38, 24, 113, 100) + L(N, 1, 146, 24, 159, 146) + L(N, 2, 258, 24, 337, 120) + L(N, 3, 368, 24, 383, 138), H, 'Perfil de energía de una reacción');
  };
  LAM.rxcatal = N => {
    const H = 226, f = perf(60, 320, 122, 58, 164), h = perf(60, 320, 122, 92, 164), s = ejes(50, 190, 336, 150, 'Avance de la reacción', 'Entalpía (H)', 12, 10) + D('M60 190V122H117' + cur(f).replace(/^M[^L]*/, '').split('L').slice(8, 40).map(q => 'L' + q).join('') + 'V190Z', '#5CC8FF', 0, 0, ' fill-opacity=".10"') + D(cur(f), 0, '#8FA3D9', 3.4) + D(cur(h), 0, VE, 3.8, ' stroke-dasharray="8 5"') + bola(f, 6, '#C9D6F2') + bola(h, 3.2, VE) + D('M120 122H374', 0, 'rgba(255,255,255,.3)', 1.3, ' stroke-dasharray="4 4"') + cota(352, 122, 162, '#FF6A5A') + T(374, 146, 'ΔH', 13, '#FF9A90');
    return lamG(s + L(N, 0, 120, 28, 196, 68) + L(N, 1, 322, 40, 232, 92), H, 'Un catalizador baja la energía de activación');
  };

  // 8. Sentido
  LAM.rxsent = (N, _, k) => celG([
    // irreversible: papel que se vuelve ceniza
    () => mesaC + D('M34 28L96 20L104 78L40 88Z', '#F4F1E6', '#B9B29A', 1.4) + [38, 48, 58].map(y => D(`M44 ${y}L84 ${y - 5}`, 0, '#9AA3B8', 1.8)).join('') + D('M96 20L104 78L74 83Q82 68 76 54T86 21Z', '#2A2018') + D('M86 21Q74 38 78 54T74 83', 0, '#FF7A1F', 4) + llama(88, 54, .6) + llama(82, 78, .7) + llama(92, 34, .5) + D('M108 100Q116 90 126 94T146 100Z', '#4A5068', '#23283A', 1) + [[112, 60], [120, 40], [106, 26]].map((q, i) => sube(R(q[0], q[1], 5, 3, 1, '#7C8AA8'), 18, 20, 2 + i * .4)).join('') + flecha(112, 78, 22, '', NO),
    // reversible: N2O4 y NO2 en frío y calor
    () => mesaC + [[44, '#F3E3C0', .5], [116, '#A84A12', .85]].map((q, i) => D(`M${q[0] - 6} 24V38A24 24 0 1 0 ${q[0] + 6} 38V24Z`, q[1], '#BFDCFF', 2.6, ` fill-opacity="${q[2]}"`) + R(q[0] - 8, 16, 16, 9, 2, '#5A3210', st('#2E1A08', 1)) + E(q[0] - 10, 52, 4, 8, 'rgba(255,255,255,.4)')).join('') + mueve(m2('N', 0, 0, 5) + at(-11, -5, 4, 'O') + at(-11, 5, 4, 'O') + at(11, -5, 4, 'O') + at(11, 5, 4, 'O'), '44 62;46 58;44 62', 2) + [[108, 54], [124, 66], [108, 74]].map((q, i) => mueve(at(-5, 3, 4, 'O') + at(5, 3, 4, 'O') + at(0, 0, 5, 'N'), `${q[0]} ${q[1]};${q[0] + 5} ${q[1] - 4};${q[0]} ${q[1]}`, .9 + i * .1)).join('') + meF(68, 52, 92, 52, AM, 3.4) + meF(92, 64, 68, 64, CE, 3.4) + P(44, 95, .9, R(-22, -6, 14, 12, 3, 'rgba(190,235,255,.85)', st('#fff', 1)) + R(-5, -8, 14, 14, 3, 'rgba(190,235,255,.75)', st('#fff', 1)) + R(11, -5, 12, 11, 3, 'rgba(190,235,255,.85)', st('#fff', 1))) + llama(110, 100, .3) + llama(122, 100, .3)][k](), N[k]);
  LAM.rxsent.rejilla = 2;

  // 9. Combustión
  const hornilla = (c1, c2, a) => R(0, 92, 160, 18, 0, '#3A4668') + R(24, 84, 112, 8, 2, '#1A2036', st('#0A0E1C', 1)) + [44, 62, 80, 98, 116].map((x, i) => sm(D(`M${x - 7} 84Q${x - 9} ${84 - a * .5} ${x} ${84 - a}Q${x + 9} ${84 - a * .5} ${x + 7} 84Z`, c1, 0, 0, ' fill-opacity=".9"') + D(`M${x - 3} 84Q${x - 4} ${84 - a * .3} ${x} ${84 - a * .55}Q${x + 4} ${84 - a * .3} ${x + 3} 84Z`, c2), '1;.75;1;.85;1', .7 + i * .06)).join('');
  LAM.rxcomb = (N, _, k) => celG([
    () => hornilla('#2E8BFF', '#A9E4FF', 22) + R(34, 24, 92, 38, 6, 'url(#rxMe)', st('#2B3650', 1.4)) + D('M34 34H126', 0, 'rgba(255,255,255,.6)', 2) + R(20, 30, 14, 6, 3, '#1A2036') + R(126, 30, 14, 6, 3, '#1A2036') + sube(co2(46, 12, 4.6), 4, 6, 1.8) + sube(h2o(112, 11, 5.4), 4, 6, 2),
    () => hornilla('#FF9A1F', '#FFE66B', 34) + R(34, 18, 92, 34, 6, 'url(#rxMe)', st('#2B3650', 1.4)) + D('M36 46Q50 36 66 44T98 42T124 46V49Q124 52 120 52H40Q36 52 36 49Z', '#10142A', 0, 0, ' fill-opacity=".85"') + R(20, 24, 14, 6, 3, '#1A2036') + R(126, 24, 14, 6, 3, '#1A2036') + [[16, 60], [144, 56], [150, 78], [10, 80]].map((q, i) => sube(C(q[0], q[1], 3.4, '#10142A', st('#5A647E', 1)), 20, 16, 2 + i * .3)).join('') + sube(enl(44, 9, 56, 9, 3) + at(44, 9, 4.6, 'C') + at(56, 9, 4.6, 'O'), 2, 5, 1.6) + sube(enl(104, 9, 116, 9, 3) + at(104, 9, 4.6, 'C') + at(116, 9, 4.6, 'O'), 2, 5, 1.9)][k](), N[k]);
  LAM.rxcomb.rejilla = 2;

  // 10. Redox
  LAM.rxredox = N => {
    const H = 256, el = (x, y) => ele(x, y, 5.4), s = mesa(234) + liq(96, 234, 124, 112, '#2E8BE0', .7) + R(82, 66, 26, 146, 3, 'url(#rxZn)', st('#47546A', 1.4)) + D('M80 132Q74 140 80 150T78 172T82 196T80 212H110Q114 202 108 190T112 166T108 146T110 132Z', 'url(#rxCo)', '#6E2E0E', 1.2) + vid(96, 234, 126, 150) + cae(46, 150, 30, 72, 4, '#D9733A', 2.6) +
      C(96, 176, 16, 'rgba(255,255,255,.1)', st('#fff', 1.6)) + D('M108 165L236 70M108 187L250 214', 0, 'rgba(255,255,255,.4)', 1.3, ' stroke-dasharray="5 4"') + C(318, 142, 94, '#12204A', st('#A9B8D0', 4)) +
      [0, 1, 2, 3].map(i => at(258, 94 + i * 30, 15, 'M', 'Zn', 11)).join('') + mueve(at(0, 0, 14, 'M', 'Zn²⁺', 9.500), '290 204;304 212;290 204', 3) + mueve(at(0, 0, 15, 'Cu', 'Cu²⁺', 10), '378 132;366 136;378 132', 2.6) + at(330, 172, 15, 'Cu', 'Cu', 11) + at(300, 184, 0.1, 'Cu') +
      [0, 1].map(i => mueve(el(0, 0), `274 ${118 + i * 14};304 ${106 + i * 14};340 ${116 + i * 12};360 ${128 + i * 8}`, 2, i * .3)).join('') + D('M276 108Q316 84 352 112', 0, CE, 1.6, ' stroke-dasharray="4 4"') + T(316, 86, '2 e⁻', 14, CE);
    return lamG(s + L(N, 0, 218, 238, 258, 198) + L(N, 1, 392, 26, 380, 118) + L(N, 2, 232, 24, 300, 98) + L(N, 3, 390, 238, 334, 186), H, 'Zinc en sulfato de cobre');
  };
  LAM.rxescala = N => {
    const H = 176, x = v => 220 + v * 26, s = D('M24 92H416', 0, '#8FA3D9', 3) + Array.from({ length: 15 }, (_, i) => i - 7).map(v => D(`M${x(v)} 85V99`, 0, v ? '#8FA3D9' : AM, v ? 2 : 3.4) + T(x(v), 118, v > 0 ? '+' + v : v < 0 ? '−' + -v : '0', 13, v ? '#fff' : AM)).join('') + mueve(meF(150, 62, 292, 62, '#FF6A5A', 6), '0 0;8 0;0 0', 1.6) + mueve(meF(292, 142, 150, 142, VE, 6), '0 0;-8 0;0 0', 1.6);
    return lamG(s + L(N, 0, 220, 28, 220, 58) + L(N, 1, 356, 154, 288, 143), H, 'Escala del estado de oxidación');
  };
  LAM.rxredusos = (N, _, k) => celG([
    // clavo oxidado
    () => mesaC + R(28, 62, 88, 11, 2, 'url(#rxMe)', st('#2B3650', 1.2)) + R(20, 55, 9, 25, 2, 'url(#rxMh)', st('#2B3650', 1.2)) + D('M116 62L136 67.500L116 73Z', '#A9B8D0', '#2B3650', 1.2) + D('M54 60Q62 56 72 61T96 60T122 65Q116 76 100 74T72 76T54 74Q50 66 54 60Z', '#B4531A', '#6A2A08', 1.2) + [[62, 66], [78, 64], [92, 70], [108, 66], [70, 71]].map((q, i) => sm(C(q[0], q[1], 3, '#E88A3A'), '1;.4;1', 1.6 + i * .2)).join('') + [70, 98].map((X, i) => mueve(gota(0, 0, .4), `${X} 26;${X} 48`, 1.4, i * .5)).join('') + mueve(m2('O', 0, 0, 5, 2), '36 34;44 40;36 34', 2),
    // pila y foco
    () => mesaC + R(26, 58, 60, 32, 4, 'url(#rxHo)', st('#0E1428', 1.4)) + R(62, 58, 24, 32, 3, 'url(#rxAm)', st('#6A4206', 1)) + R(86, 67, 6, 14, 1, 'url(#rxMe)', st('#2B3650', 1)) + T(36, 79, '−', 17, CE) + T(74, 79, '+', 15, '#7A1220') + D('M26 74H12V28H108V44M92 74H140V52H128V48', 0, '#FFC93C', 3) + foco(118, 34, 1) + [0, 1, 2].map(i => mueve(ele(0, 0, 4), '12 70;12 28;60 28;100 28', 2.4, i * .8)).join(''),
    // lejía que quita la mancha
    () => D('M52 26L34 40L42 56L52 50V100H108V50L118 56L126 40L108 26Q80 40 52 26Z', '#F4F8FF', '#AEB9D6', 1.6) + sm(D('M66 64Q74 56 84 62T98 74Q92 88 78 84T66 64Z', '#7A3FB0'), '1;1;.1;.1;1', 5) + D('M52 50V100M108 50V100', 0, '#C9D2E2', 1.4) + P(134, 24, 1, G('rotate(-24)', R(-12, -14, 24, 34, 5, '#2E7BD0', st('#12306A', 1.4)) + R(-6, -22, 12, 9, 2, '#E9F0FA', st('#7C8AA8', 1)) + R(-9, -4, 18, 14, 2, '#fff') + T(0, 6, 'lejía', 8, '#12306A'))) + mueve(gota(0, 0, .32, '#DDF6FF'), '112 34;92 58', 1)][k](), N[k]);
  LAM.rxredusos.rejilla = 3;

  // 11. Tipos de redox: arcos de quién pierde y quién gana
  const arco = (a, b, y, h, c, t) => D(`M${a} ${y}Q${(a + b) / 2} ${y - h * 2} ${b} ${y}`, 0, c, 2.6) + D(`M${b - (b > a ? 7 : -7)} ${y - 6}L${b} ${y}L${b + (b > a ? 2 : -2)} ${y - 9}`, 0, c, 2.6) + (t ? T((a + b) / 2, y - h - 5, t, 12, c) : '');
  LAM.rxtipos = (N, _, k) => celG([
    () => R(14, 52, 46, 36, 8, 'rgba(159,176,198,.2)', st('#9FB0C6', 1.4)) + R(82, 52, 64, 36, 8, 'rgba(95,194,42,.14)', st('#5FC22A', 1.4)) + at(37, 70, 12, 'M', 'Zn', 10) + at(100, 70, 9, 'H', 'H') + at(119, 70, 12, 'Cl', 'Cl', 10) + [0, 1].map(i => mueve(ele(0, 0, 4.4), '40 54;58 34;84 34;98 56', 1.8, i * .4)).join('') + D('M40 52Q68 14 98 54', 0, CE, 1.6, ' stroke-dasharray="4 4"') + T(69, 24, 'e⁻', 13, CE),
    () => R(16, 44, 128, 48, 10, 'rgba(155,91,232,.14)', st('#9B5BE8', 1.4)) + at(38, 68, 12, 'Na', 'K') + at(72, 68, 13, 'Cl', 'Cl', 11) + [98, 114, 130].map((x, i) => at(x, 68 + (i - 1) * (i % 2 ? 0 : 5), 9, 'O', 'O')).join('') + [0, 1].map(i => mueve(ele(0, 0, 4.4), '112 54;98 32;84 34;74 52', 1.8, i * .4)).join('') + D('M114 54Q94 12 74 52', 0, CE, 1.6, ' stroke-dasharray="4 4"') + T(94, 22, 'e⁻', 13, CE),
    () => R(46, 58, 68, 34, 10, 'rgba(232,57,46,.14)', st('#E8392E', 1.4)) + at(58, 74, 7, 'H', 'H') + at(102, 74, 7, 'H', 'H') + enl(72, 74, 88, 74, 1) + at(72, 74, 10, 'O', 'O') + at(88, 74, 10, 'O', 'O') + meF(66, 56, 38, 34, '#FF6A5A', 3) + meF(94, 56, 122, 34, VE, 3) + mueve(m2('O', 0, 0, 7, 2), '28 24;28 21;28 24', 1.8) + mueve(h2o(0, 0, 8), '134 22;134 19;134 22', 1.8) + T(58, 32, 'sube', 11, '#FF9A90') + T(102, 32, 'baja', 11, VE)][k](), N[k]);
  LAM.rxtipos.rejilla = 3;

  // 13. Electrones iguales: los que uno pierde, el otro los gana
  LAM.rxelec = N => {
    const H = 164, s = R(18, 58, 130, 88, 14, 'rgba(255,106,90,.12)', st('#FF6A5A', 1.4)) + R(292, 58, 130, 88, 14, 'rgba(139,224,78,.12)', st(VE, 1.4)) + mueve(cara(84, 98, 'Y', 'S', 1), '0 0;0 -2;0 0', 1.6) + mueve(cara(362, 98, 'X', 'Mn', 1), '0 0;0 -2;0 0', 1.8) + D('M150 104H288', 0, 'rgba(92,200,255,.5)', 2, ' stroke-dasharray="5 5"') + [0, 1, 2, 3, 4].map(i => mueve(ele(0, 0, 6), '152 104;286 104', 2.4, i * .48)).join('') + [0, 1, 2, 3].map(i => ele(180 + i * 26, 84, 5)).join('') + T(220, 134, 'igual número de e⁻', 12, CE);
    return lamG(s + L(N, 0, 82, 28, 82, 60) + L(N, 1, 358, 28, 358, 60), H, 'Electrones perdidos y ganados');
  };

  // 15. Medio ácido y básico: el permanganato cambia de color
  LAM.rxmedio = (N, _, k) => { const v = (c1, c2, ions, t) => mesaC + liq(80, 100, 78, 60, '#8E2AC8', .8) + sm(liq(80, 100, 78, 60, c1, .95), '0;0;1;1;0', 6) + ions.map((q, i) => mueve(C(0, 0, 9, q[2], st('#fff', 1)) + T(0, 3.6, q[3], 9, q[4] || '#fff'), `${q[0]} ${q[1]};${q[0] + 5} ${q[1] - 6};${q[0] - 4} ${q[1] + 3};${q[0]} ${q[1]}`, 2 + i * .3)).join('') + vid(80, 100, 80, 82) + R(118, 20, 11, 48, 2, '#fff', st('#AEB9D6', 1)) + R(118, 46, 11, 22, 2, c2) + T(124, 13, t, 12, c2);
    return celG([() => v('#F6E3F0', '#FF4B5A', [[56, 62, '#E2384A', 'H⁺'], [82, 78, '#E2384A', 'H⁺'], [104, 60, '#E2384A', 'H⁺'], [58, 86, '#E2384A', 'H⁺']], 'pH < 7'), () => v('#7A4A1E', '#3F7BFF', [[56, 62, '#2E6BD0', 'OH⁻'], [82, 78, '#2E6BD0', 'OH⁻'], [104, 60, '#2E6BD0', 'OH⁻'], [58, 86, '#2E6BD0', 'OH⁻']], 'pH > 7')][k](), N[k]); };
  LAM.rxmedio.rejilla = 2;

  // ===== Ejemplos con dibujo por pasos (ejm: se mueve una vez con el último paso; ver teoria.html) =====
  const mv = (h, i, f, c) => `<g class="${c || 'ejm'}" style="--i:${i};--f:${f}">${h}</g>`;
  // Balanza: las moléculas aparecen con su paso y la cuenta de átomos se corrige; con el último queda nivelada
  const BAL = {
    nh3: { L: [['N2', 80, 114], ['H2', 48, 92, 0], ['H2', 80, 90, 2], ['H2', 112, 92, 2]], R: [['NH3', 220, 112], ['NH3', 260, 112, 1]], n: [['N', 2, 1, 1, 2, 2], ['H', 2, 3, 2, 6, 6]], f: [['N₂ + H₂ → NH₃', 0], ['N₂ + H₂ → 2 NH₃', 1], ['N₂ + 3 H₂ → 2 NH₃', 2]] },
    ch4: { L: [['CH4', 52, 110], ['O2', 104, 116], ['O2', 104, 94, 2]], R: [['CO2', 212, 116], ['H2O', 262, 114], ['H2O', 240, 92, 1]], n: [['C', 1, 1], ['H', 4, 2, 1, 4, 4], ['O', 2, 3, 2, 4, 4]], f: [['CH₄ + O₂ → CO₂ + H₂O', 0], ['CH₄ + O₂ → CO₂ + 2 H₂O', 1], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 2]] } };
  LAM.ejbal = id => { const b = BAL[id] || BAL.nh3, con = (h, c) => c ? capa(c, h) : h, pl = (x, m) => D(`M${x} 56L${x - 58} 128M${x} 56L${x + 58} 128`, 0, '#8FA3D9', 1.6) + D(`M${x - 64} 128H${x + 64}Q${x + 56} 140 ${x} 140T${x - 64} 128Z`, 'url(#rxMh)', '#2B3650', 1.4) + m.map(q => con(MOL[q[0]](q[1], q[2]), q[3])).join('');
    const col = 320 / (b.n.length + 1), tx = (i, v, w, ok) => R(col * (i + 1) - 36, 176, 72, 24, 9, ok ? '#1C5A2A' : '#5A1A26', st(ok ? VE : NO, 1.4) + ` data-papel="${ok ? '#DDF7DC' : '#FFE0E4'}"`) + T(col * (i + 1), 193, b.n[i][0], 14, AM) + T(col * (i + 1) - 22, 193, v, 14, '#fff') + T(col * (i + 1) + 22, 193, w, 14, '#fff');
    const s = b.f.map(q => con(R(20, 4, 280, 24, 8, N2, st('#4A5794', 1) + ' data-papel="#FFF3C9"') + T(160, 21, q[0], 15, AM), q[1])).join('') + R(156, 50, 8, 108, 2, 'url(#rxMe)', st('#2B3650', 1)) + D('M120 166Q124 156 160 156T200 166Z', 'url(#rxMh)', '#2B3650', 1.4) + mv(R(-86, -4, 172, 8, 4, 'url(#rxMh)', st('#2B3650', 1.2)), 'translate(160px,54px) rotate(5deg)', 'translate(160px,54px) rotate(0deg)') + C(160, 54, 7, 'url(#rxAm)', st('#6A4206', 1.2)) + mv(pl(80, b.L), 'translate(0px,-7px)', 'translate(0px,0px)') + mv(pl(240, b.R), 'translate(0px,7px)', 'translate(0px,0px)') +
      b.n.map((q, i) => tx(i, q[1], q[2], q[1] === q[2]) + (q[3] ? capa(q[3], tx(i, q[4], q[5], 1)) : '')).join('');
    return celG(s, 'Balanza de átomos', 320, 210); };
  // Arcos: estados de oxidación, quién sube, quién baja y los agentes
  const ARC = {
    ca: { t: [['Ca', 30, '0'], ['+', 58], ['H₂SO₄', 98, '+1', 78], ['→', 142], ['H₂', 178, '0'], ['+', 208], ['CaSO₄', 256, '+2', 242]], ox: [30, 242, 'pierde 2 e⁻'], re: [80, 178, 'gana 2 e⁻'], g: [['agente reductor', 40, '#FF9A90'], ['agente oxidante', 128, VE]], h: 192 },
    hno3: { t: [['HNO₃', 34, '+5', 36], ['+', 66], ['I₂', 88, '0'], ['→', 116], ['HIO₃', 154, '+5', 152], ['+', 186], ['NO', 212, '+2', 207], ['+', 238], ['H₂O', 268]], ox: [88, 152, 'pierde 10 e⁻'], re: [36, 207, 'gana 3 e⁻'], b: 1, h: 192 } };
  LAM.ejarcos = id => { const a = ARC[id] || ARC.ca, y = 104, alto = a.b ? [30, 44] : [44, 28];
    return celG(a.t.map(q => T(q[1], y, q[0], 16, q[2] ? '#fff' : GR)).join('') + capa(1, a.t.filter(q => q[2]).map(q => R((q[3] || q[1]) - 12, y - 36, 24, 17, 6, '#1B4E8E', ' data-papel="#CFE5FF"') + T(q[3] || q[1], y - 23, q[2], 13, '#fff')).join('')) +
      capa(2, D(`M${a.ox[0]} ${y - 38}V${a.b ? y - 52 : 26}H${a.ox[1]}V${y - 40}`, 0, '#FF6A5A', 2.4) + D(`M${a.ox[1] - 5} ${y - 47}L${a.ox[1]} ${y - 39}L${a.ox[1] + 5} ${y - 47}`, 0, '#FF6A5A', 2.4) + T((a.ox[0] + a.ox[1]) / 2, a.b ? y - 58 : 19, (a.b ? '' : 'se oxida: ') + a.ox[2], 12, '#FF9A90') + D(`M${a.re[0]} ${y + 8}V${y + 28}H${a.re[1]}V${y + 10}`, 0, VE, 2.4) + D(`M${a.re[1] - 5} ${y + 17}L${a.re[1]} ${y + 9}L${a.re[1] + 5} ${y + 17}`, 0, VE, 2.4) + T((a.re[0] + a.re[1]) / 2, y + 42, 'se reduce: ' + a.re[2], 12, VE)) +
      (a.g ? capa(3, a.g.map((q, i) => past(i ? 224 : 76, 172, (i ? 'H₂SO₄: ' : 'Ca: ') + q[0].replace('agente ', ''), 138, 13)).join('')) : capa(3, past(150, 172, '10 HNO₃ y 3 I₂', 142, 13))), 'Estados de oxidación', 300, a.h); };
  // Perfil del ejemplo: 40, 90 y 15 kJ
  LAM.ejperfil = () => { const Y = e => 164 - e * 1.4, f = perf(48, 250, Y(40), Y(90), Y(15)); return celG(ejes(44, 168, 258, 138, 'Avance', 'H (kJ)', 13, 26) + [[40, Y(40)], [90, Y(90)], [15, Y(15)]].map(q => D(`M44 ${q[1]}H298`, 0, 'rgba(255,255,255,.22)', 1.2, ' stroke-dasharray="4 4"') + T(32, q[1] + 5, q[0], 13, '#fff')).join('') + D(cur(f), 0, NJ, 4) + mv(C(0, 0, 7, AM, st('#fff', 1.4)), `translate(60px,${Y(40)}px)`, `translate(290px,${Y(15)}px)`, 'ejm3').replace('--i:', `--m:translate(173px,${Y(90)}px);--i:`) + capa(1, cota(140, Y(40), Y(90) + 2, AM) + T(108, Y(68), '50 kJ', 14, AM)) + capa(2, cota(262, Y(40), Y(15), '#FF6A5A') + T(291, Y(24), '−25 kJ', 14, '#FF9A90')) + capa(3, past(258, 21, 'exotérmica', 116, 14)), 'Perfil de energía', 320, 196); };
})();
