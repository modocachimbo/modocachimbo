/* Láminas de Química · Unidades de masa y estequiometría (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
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
  const xg = (id, c, v) => `<linearGradient id="es${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${c.split(' ').map((q, i, t) => `<stop offset="${(i / (t.length - 1)).toFixed(2)}" stop-color="${q}"/>`).join('')}</linearGradient>`;
  const DG = '<defs>' + xg('Me', '#5E6C88 #E9F0FA #A9B8D0 #566480') + xg('Mh', '#E9F0FA #A9B8D0 #5E6C88', 1) + xg('Ro', '#8E1A2A #FF6A74 #C22A3A #7A1220') + xg('Am', '#A86A08 #FFE08A #F2B21A #9A5E06') + xg('Ma', '#8A5A2E #6A4220 #4A2C12', 1) + xg('Co', '#7A3A16 #F0A070 #C8683A #6E2E0E') + xg('Zn', '#8894AC #E4EAF4 #AEB9CC #707C96') + xg('Pi', '#F6C9A0 #D99A6A', 1) + xg('Cs', '#3E8ED8 #1C5FA8', 1) + xg('Ho', '#4A5068 #23283A', 1) + '</defs>';
  // cada dibujo lleva sus propios ids: si el primero está oculto, los demás no pierden sus colores
  let nId = 0; const propio = h => { const k = 'e' + (++nId); return h.replace(/ id="(\w+)"/g, (_, i) => ` id="${i + k}"`).replace(/url\(#(\w+)\)/g, (m, i) => h.includes(` id="${i}"`) ? `url(#${i + k})` : m); };
  const lamG = (s, H, n) => propio(lam(DG + s, H, n)), celG = (s, n, w, h) => propio(cel(DG + s, n, w, h));
  const mesa = (y, a, b) => R(a || 0, y, (b || 440) - (a || 0), 9, 2, 'url(#esMa)', st('#2E1A08', 1)) + D(`M${(a || 0) + 6} ${y + 3}H${(b || 440) - 6}`, 0, 'rgba(255,220,170,.35)', 1.2);
  const mesaC = R(0, 100, 160, 10, 0, 'url(#esMa)') + D('M0 100H160', 0, 'rgba(255,220,170,.5)', 1.4);
  // algo que sube a unidades, reaparece b más abajo y vuelve a su sitio (con a negativo, cae)
  const sube = (h, a, b, t, d) => { const p = (a / (a + b)).toFixed(3); return `<g>${h}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-a};0 ${b};0 0" keyTimes="0;${p};${p};1" dur="${t}s" begin="${d || 0}s" repeatCount="indefinite"/></g>`; };
  const burb = (x, y, w, h, n, c, r) => nub(n, 11).map((q, i) => { const yy = (i + .5) / n, X = x + 4 + ((i * .618 + .2) % 1) * (w - 8); return sube(C(X.toFixed(1), (y - h * yy).toFixed(1), ((r || 3) * (.6 + q[0] * .6)).toFixed(1), 'rgba(255,255,255,.22)', st(c || '#DDF3FF', 1.3)), +(h * (1 - yy)).toFixed(1), +(h * yy).toFixed(1), (1.5 + q[1]).toFixed(1)); }).join('');
  const cae = (x, y, w, h, n, c, r) => nub(n, 5).map((q, i) => { const yy = (i + .5) / n, X = x + 4 + ((i * .618 + .35) % 1) * (w - 8), a = h * (1 - yy), b = h * yy, p = (a / h).toFixed(3); return `<g>${C(X.toFixed(1), (y + h * yy).toFixed(1), (r || 2.2) * (.7 + q[0] * .6), c)}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${a.toFixed(1)};0 ${(-b).toFixed(1)};0 0" keyTimes="0;${p};${p};1" dur="${(2.2 + q[1]).toFixed(1)}s" repeatCount="indefinite"/></g>`; }).join('');
  const vid = (x, y, w, h) => D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 7}Q${x - w / 2} ${y} ${x - w / 2 + 7} ${y}H${x + w / 2 - 7}Q${x + w / 2} ${y} ${x + w / 2} ${y - 7}V${y - h}`, 'rgba(200,225,255,.07)', '#BFDcff', 2.8) + D(`M${x - w / 2 + 6} ${y - h + 10}V${y - 12}`, 0, 'rgba(255,255,255,.45)', 2.4) + [.3, .5, .7].map(f => D(`M${x + w / 2 - 1} ${(y - h * f).toFixed(1)}h-7`, 0, 'rgba(225,238,255,.6)', 1.4)).join('');
  const liq = (x, y, w, h, c, o) => D(`M${x - w / 2 + 2} ${y - h}H${x + w / 2 - 2}V${y - 8}Q${x + w / 2 - 2} ${y - 2} ${x + w / 2 - 8} ${y - 2}H${x - w / 2 + 8}Q${x - w / 2 + 2} ${y - 2} ${x - w / 2 + 2} ${y - 8}Z`, c, 0, 0, ` fill-opacity="${o || .55}"`) + E(x, y - h, w / 2 - 2, 3, '#fff', ' fill-opacity=".35"');
  const tubo = (x, y, w, h, c, n) => D(`M${x - w / 2 + 1.5} ${y - h * n}V${y - w / 2}A${w / 2 - 1.5} ${w / 2 - 1.5} 0 0 0 ${x + w / 2 - 1.5} ${y - w / 2}V${y - h * n}Z`, c, 0, 0, ' fill-opacity=".7"') + D(`M${x - w / 2 - 3} ${y - h}H${x + w / 2 + 3}M${x - w / 2} ${y - h}V${y - w / 2}A${w / 2} ${w / 2} 0 0 0 ${x + w / 2} ${y - w / 2}V${y - h}`, 0, '#BFDCFF', 2.6) + D(`M${x - w / 2 + 5} ${y - h + 6}V${y - w / 2}`, 0, 'rgba(255,255,255,.5)', 2);
  const meche = (x, y, k) => P(x, y, k || 1, R(-6, 6, 12, 20, 2, 'url(#esMe)', st('#2B3650', 1.2)) + R(-8, 14, 16, 5, 2, 'url(#esAm)', st('#6A4206', 1)) + D('M-22 32Q-20 25 -8 25H8Q20 25 22 32Z', 'url(#esMe)', '#2B3650', 1.2) + llama(0, 7, .62));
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
  const mv = (h, i, f, c) => `<g class="${c || 'ejm'}" style="--i:${i};--f:${f}">${h}</g>`;
  // balanza digital: el objeto se apoya en y - 21
  const bas = (x, y, w, t) => R(x - w / 2, y - 16, w, 16, 4, 'url(#esMh)', st('#2B3650', 1.4)) + R(x - w / 2 - 4, y - 21, w + 8, 5, 2, 'url(#esMe)', st('#2B3650', 1)) + R(x - w * .36, y - 13, w * .72, 10.5, 2, '#10241A', st('#0A140E', 1) + ' data-papel="#DDF7DC"') + T(x, y - 4.4, t, 10, VE);
  const bl = h => `<g data-letra="1">${h}</g>`;   // letra blanca que en papel se queda blanca
  const eti = (x, y, t, c, w, z) => R(x - w / 2, y - 13, w, 26, 9, c + '26', st(c, 1.4)) + T(x, y + 5.4, t, z || 15, '#fff');

  // ===== 1. Unidad de masa atómica =====
  LAM.esuma = N => {
    const H = 250, x = 104, y = 128, r = 62, sec = i => { const a = (i * 30 - 90) * Math.PI / 180, b = a + Math.PI / 6; return `M0 0L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}Z`; };
    const s = P(x, y, 1, Array.from({ length: 11 }, (_, i) => D(sec(i + 2), i % 2 ? '#5A647E' : '#6B7694', '#1A2036', 1.6, ` data-papel="${i % 2 ? '#C3CCDE' : '#D5DCEA'}"`)).join('') + mueve(D(sec(1), AM, '#8A5A00', 1.8), '0 0;0 0;16 -20;16 -20;0 0', 4) + E(-22, -26, 16, 9, 'rgba(255,255,255,.18)')) + T(x - 6, y + 34, 'C-12', 17, '#fff') +
      mesa(228, 226, 436) + R(328, 104, 7, 116, 2, 'url(#esMe)', st('#2B3650', 1)) + D('M300 226Q304 214 331 214T362 226Z', 'url(#esMh)', '#2B3650', 1.2) + `<g><animateTransform attributeName="transform" type="rotate" values="0 331 104;1.5 331 104;0 331 104;-1.5 331 104;0 331 104" dur="5s" repeatCount="indefinite"/>` + R(262, 100, 139, 7, 3, 'url(#esMh)', st('#2B3650', 1.2)) + [262, 401].map(q => D(`M${q} 106L${q - 30} 176M${q} 106L${q + 30} 176`, 0, '#8FA3D9', 1.4) + D(`M${q - 34} 176H${q + 34}Q${q + 28} 187 ${q} 187T${q - 34} 176Z`, 'url(#esMh)', '#2B3650', 1.2)).join('') + at(262, 156, 19, 'C', 'C', 17) + Array.from({ length: 12 }, (_, i) => i < 5 ? [i * 12 - 24, 0] : i < 9 ? [(i - 5) * 12 - 18, -11] : [(i - 9) * 12 - 12, -22]).map(q => at(401 + q[0], 169 + q[1], 6.4, 'H')).join('') + '</g>' + C(331, 103, 6, 'url(#esAm)', st('#6A4206', 1));
    return lamG(s + L(N, 0, 74, 24, 74, 82) + L(N, 1, 206, 52, 140, 74) + L(N, 2, 362, 24, 401, 140), H, 'El carbono-12 es el patrón');
  };

  // ===== 2. Masa atómica promedio =====
  LAM.esisot = N => {
    const H = 236, X = v => 250 + (v - 35) * 74, bx = [[52, 178], [84, 180], [116, 178], [146, 180], [66, 150], [100, 152], [132, 152], [84, 123]], s = mesa(214) + D('M34 74H168V84Q176 92 176 104V200Q176 212 164 212H38Q26 212 26 200V104Q26 92 34 84Z', 'rgba(200,225,255,.08)', '#BFDCFF', 2.8) + R(30, 62, 142, 13, 4, 'url(#esMe)', st('#2B3650', 1.2)) + bx.map((q, i) => mueve(at(0, 0, 14.500, i === 3 || i === 7 ? 'P' : 'Cl', i === 3 || i === 7 ? '37' : '35', 12), `${q[0]} ${q[1]};${q[0] + (i % 2 ? 2 : -2)} ${q[1] - 3};${q[0]} ${q[1]}`, 2 + i * .13)).join('') + D('M38 100V190', 0, 'rgba(255,255,255,.4)', 3) +
      `<g><animateTransform attributeName="transform" type="rotate" values="0 287 164;1.6 287 164;0 287 164;-1.6 287 164;0 287 164" dur="4s" repeatCount="indefinite"/>` + R(232, 158, 184, 7, 3, 'url(#esMh)', st('#2B3650', 1.2)) + [[-15, 0], [15, 0], [0, -25]].map(q => at(X(35) + q[0], 144 + q[1], 14, 'Cl', '35', 12)).join('') + at(X(37), 144, 14, 'P', '37', 12) + '</g>' + D(`M${X(35.5)} 166L${X(35.5) - 17} 208H${X(35.5) + 17}Z`, AM, '#8A5A00', 1.6) + T(X(35), 188, '35', 13, '#fff') + T(X(36), 188, '36', 13, GR) + T(X(37), 188, '37', 13, '#fff') + T(X(35.5) + 46, 206, '35,5', 17, AM);
    return lamG(s + L(N, 0, 60, 34, 66, 138) + L(N, 1, 172, 34, 92, 112) + L(N, 2, 344, 58, X(35.5), 174), H, 'Isótopos del cloro');
  };

  // ===== 3. Masa molecular y masa fórmula =====
  LAM.esmasa = (N, _, k) => celG([
    () => mueve(enl(80, 44, 50, 74, 1) + enl(80, 44, 110, 74, 1) + at(50, 76, 15, 'H', '1', 14) + at(110, 76, 15, 'H', '1', 14) + at(80, 44, 24, 'O', '16', 17), '0 2;0 -2;0 2', 3) + T(80, 105, '16 + 1 + 1 = 18 u', 12, AM),
    () => [0, 1, 2, 3, 4].map(i => [0, 1, 2].map(j => (i + j) % 2 ? at(30 + i * 25, 30 + j * 25, 13.500, 'Cl') : at(30 + i * 25, 30 + j * 25, 9.500, 'Na')).join('')).join('') + sm(R(40, 38, 57, 34, 14, 'none', st(AM, 2.6)), '1;.35;1', 1.8) + T(55, 60, '23', 10, '#fff') + T(80, 60, '35,5', 11, '#10142A') + T(80, 105, '23 + 35,5 = 58,5 u', 12, AM)][k](), N[k]);
  LAM.esmasa.rejilla = 2;

  // ===== 4. Mol =====
  LAM.escuenta = (N, _, k) => celG([
    () => mesaC + D('M20 66H140L132 98H28Z', '#9A8A78', '#4A3E30', 1.6) + [0, 1, 2, 3, 4, 5].map(i => E(36 + i * 17.600, 58, 8, 11, 'url(#esPi)', st('#8A5230', 1)) + E(33.500 + i * 17.600, 53, 2, 3, 'rgba(255,255,255,.6)')).join('') + [0, 1, 2, 3, 4, 5].map(i => D(`M${27 + i * 17.600} 68Q${36 + i * 17.600} 82 ${45 + i * 17.600} 68`, '#B8A894', '#4A3E30', 1.2) + E(36 + i * 17.600, 67, 7.500, 7, 'url(#esPi)', st('#8A5230', 1))).join('') + D('M22 78H138', 0, 'rgba(255,255,255,.25)', 1.4) + T(80, 32, '12', 22, AM),
    () => mesaC + Array.from({ length: 11 }, (_, i) => D(`M28 ${96 - i * 4.4}L52 ${84 - i * 4.4}H134L112 ${96 - i * 4.4}Z`, i % 2 ? '#DCE3F0' : '#fff', '#8794AE', .8)).join('') + T(80, 30, '500', 22, AM),
    () => mesaC + D('M44 42H116V50Q122 56 122 64V92Q122 99 114 99H46Q38 99 38 92V64Q38 56 44 50Z', 'rgba(200,225,255,.08)', '#BFDCFF', 2.4) + Array.from({ length: 40 }, (_, i) => { const f = Math.floor(i / 10), c = i % 10; return sm(C(45.500 + c * 7.600 + (f % 2) * 1.600, 94 - f * 8, 3.8, ['#5CC8FF', '#8BE04E', '#FFC93C'][(i * 7) % 3], st('#10142A', .6)), '1;.55;1', 1.2 + (i % 5) * .3); }).join('') + T(80, 30, '6 × 10²³', 20, AM)][k](), N[k]);
  LAM.escuenta.rejilla = 3;
  LAM.esunmol = (N, _, k) => celG([
    () => mesaC + bas(80, 100, 84, '56 g') + [0, 1, 2, 3, 4].map(i => G(`translate(${52 + i * 13} ${72 - (i % 2) * 7}) rotate(${-16 + i * 8})`, R(-3, -4, 6, 12, 1, 'url(#esMe)', st('#2B3650', .8)) + E(0, -5, 9, 5, 'url(#esMh)', st('#2B3650', 1)))).join('') + [0, 1, 2].map(i => G(`translate(${60 + i * 19} 55) rotate(${20 - i * 18})`, R(-3, -3, 6, 11, 1, 'url(#esMe)', st('#2B3650', .8)) + E(0, -4, 9, 5, 'url(#esMh)', st('#2B3650', 1)))).join('') + T(80, 26, 'Fe', 17, '#fff'),
    () => mesaC + bas(80, 100, 84, '18 g') + liq(80, 79, 44, 14, '#4DB8FF', .8) + vid(80, 79, 46, 38) + mueve(gota(0, 0, .3), '80 40;80 60', 1.1) + T(80, 26, 'H₂O', 17, '#fff'),
    () => mesaC + bas(80, 100, 84, '58,5 g') + D('M46 79Q62 70 72 54Q80 46 88 54Q98 70 114 79Z', '#F6F8FC', '#AEB9D6', 1.4) + nub(16, 9).map(q => R(58 + q[0] * 44, 66 + q[1] * 10, 3, 3, .5, '#C9D2E2')).join('') + T(80, 26, 'NaCl', 17, '#fff')][k](), N[k]);
  LAM.esunmol.rejilla = 3;

  // ===== 5. Número de moles =====
  const globo = (x, y, k, t) => P(x, y, k, D('M0 30C-30 22 -32 -30 0 -32C32 -30 30 22 0 30Z', '#FF6A8A', '#8E1A3A', 1.8) + D('M-5 36L0 29L5 36Z', '#FF6A8A', '#8E1A3A', 1.4) + E(-11, -14, 6, 10, 'rgba(255,255,255,.45)') + D('M0 36Q8 46 0 56T2 72', 0, '#E9F0FA', 1.6) + (t ? bl(T(0, 4, t, 14, '#fff')) : ''));
  LAM.espuente = N => {
    const H = 262, ida = (d, t) => D(d, 0, 'rgba(255,210,26,.45)', 2.6, ' stroke-dasharray="6 5"') + `<g>${C(0, 0, 5, AM, st('#fff', 1.2))}<animateMotion path="${d}" dur="${t}s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></g>`;
    const s = ida('M118 140H182', 3) + ida('M250 122L322 84', 3.4) + ida('M250 160L322 196', 3.8) + C(216, 140, 40, '#3A2C08', st(AM, 3) + ' data-papel="#FFF3C9"') + T(216, 138, 'n', 30, AM) + T(216, 160, 'moles', 13, '#fff') +
      R(14, 92, 104, 96, 12, 'rgba(92,200,255,.10)', st(CE, 1.4)) + bas(66, 180, 74, 'gramos') + D('M42 159L50 138L70 130L88 140L92 159Z', 'url(#esAm)', '#6A4206', 1.4) + D('M50 138L66 146L88 140M66 146V159', 0, 'rgba(110,60,0,.6)', 1.4) +
      R(322, 40, 104, 80, 12, 'rgba(139,224,78,.10)', st(VE, 1.4)) + [[346, 66], [378, 58], [406, 72], [354, 98], [386, 96]].map((q, i) => mueve(h2o(0, 0, 7), `${q[0]} ${q[1]};${q[0] + 3} ${q[1] - 3};${q[0]} ${q[1]}`, 1.6 + i * .2)).join('') +
      R(322, 152, 104, 96, 12, 'rgba(255,106,138,.10)', st('#FF6A8A', 1.4)) + mueve(globo(374, 192, .86, '22,4 L'), '0 0;0 -3;0 0', 2.4) + T(150, 128, '÷ M', 13, '#fff') + T(272, 88, '× 6·10²³', 13, '#fff') + T(276, 194, '× 22,4', 13, '#fff');
    return lamG(s + L(N, 0, 66, 66, 66, 92) + L(N, 1, 374, 20, 374, 40) + L(N, 2, 216, 232, 330, 226), H, 'Todo pasa por el mol');
  };

  // ===== 6. Composición centesimal =====
  LAM.escompo = N => {
    const H = 210, s = mueve(enl(80, 86, 46, 120, 1) + enl(80, 86, 114, 120, 1) + at(46, 122, 16, 'H', '1', 14) + at(114, 122, 16, 'H', '1', 14) + at(80, 86, 30, 'O', '16', 20), '0 2;0 -2;0 2', 3) + T(80, 172, '18 g de H₂O', 15, AM) + flecha(152, 104, 26) + C(262, 112, 66, '#E8463A', st('#7A1220', 1.6)) + D('M262 112L262 46A66 66 0 0 1 304.400 61.400Z', '#E9F0FA', '#4A5794', 1.6) + E(238, 82, 18, 10, 'rgba(255,255,255,.2)') + bl(T(256, 140, '88,9 %', 20, '#fff')) + T(352, 60, '11,1 %', 16, '#fff') + T(352, 150, '16 ÷ 18', 15, '#FF9A90') + T(382, 60, '', 1);
    return lamG(s + L(N, 0, 300, 24, 280, 62) + L(N, 1, 372, 186, 300, 146), H, 'Composición centesimal del agua');
  };

  // ===== 7. Masa equivalente: cuántas cargas entrega =====
  const ionv = (x, y, t, c, i, z) => mueve(C(0, 0, 11, c, st('#fff', 1.2)) + bl(T(0, 4, t, z || 11, '#fff')), `${x} ${y};${x + 4} ${y - 5};${x - 3} ${y + 2};${x} ${y}`, 2 + i * .3);
  LAM.eseq = (N, _, k) => celG(mesaC + liq(80, 100, 84, 62, ['#FF8A8A', '#6FA8FF', '#7FE0B0'][k], .35) + vid(80, 100, 86, 80) + [
    () => ionv(58, 56, 'H⁺', '#D8303F', 0) + ionv(102, 60, 'H⁺', '#D8303F', 1) + ionv(80, 82, 'SO₄²⁻', '#5A647E', 2, 7.500),
    () => ionv(58, 56, 'OH⁻', '#2E6BD0', 0, 9) + ionv(102, 60, 'OH⁻', '#2E6BD0', 1, 9) + ionv(80, 82, 'Ca²⁺', '#5A647E', 2, 8.500),
    () => ionv(62, 82, 'Al³⁺', '#1F9A5A', 0, 9) + ionv(98, 82, 'Al³⁺', '#1F9A5A', 1, 9) + ionv(54, 56, 'SO₄²⁻', '#5A647E', 2, 7.500) + ionv(80, 54, 'SO₄²⁻', '#5A647E', 3, 7.500) + ionv(106, 56, 'SO₄²⁻', '#5A647E', 1, 7.500)][k]() + T(141, 30, 'θ = ' + [2, 2, 6][k], 13, AM), N[k]);
  LAM.eseq.rejilla = 3;

  // ===== 8. Leyes ponderales =====
  const frasco = (x, y, h) => D(`M${x - 18} ${y - 104}V${y - 88}Q${x - 62} ${y - 78} ${x - 62} ${y - 42}T${x} ${y}T${x + 62} ${y - 42}T${x + 18} ${y - 88}V${y - 104}`, 'rgba(200,225,255,.08)', '#BFDCFF', 2.8) + R(x - 22, y - 116, 44, 15, 4, '#8A5A2E', st('#3A2008', 1.2)) + D(`M${x - 48} ${y - 56}Q${x - 44} ${y - 70} ${x - 32} ${y - 76}`, 0, 'rgba(255,255,255,.5)', 3) + h;
  LAM.eslavoi = N => {
    const H = 236, mol = (q, h, i) => mueve(h, `${q[0]} ${q[1]};${q[0] + 5} ${q[1] - 4};${q[0] - 3} ${q[1] + 3};${q[0]} ${q[1]}`, 1.8 + i * .25), s = mesa(222) + bas(104, 222, 124, '34 g') + bas(336, 222, 124, '34 g') + frasco(104, 200, mol([84, 150], m2('N', 0, 0, 12, 3), 0) + mol([122, 138], m2('H', 0, 0, 8), 1) + mol([126, 166], m2('H', 0, 0, 8), 2) + mol([88, 178], m2('H', 0, 0, 8), 3)) + frasco(336, 200, mol([314, 150], nh3(0, 0, 12), 0) + mol([358, 160], nh3(0, 0, 12), 1)) + flecha(190, 142, 52);
    return lamG(s + L(N, 0, 104, 24, 104, 84) + L(N, 1, 336, 24, 336, 84), H, 'Ley de conservación de la masa');
  };
  // la misma ecuación contada de tres maneras: átomos y masa quedan iguales, los moles no
  LAM.esleer = N => {
    const H = 252, sb = (h, x, y, i) => mueve(h, `${x} ${y};${x} ${y - 3};${x} ${y}`, 1.8 + i * .2), fila = (y, a, b, ok, i) => { const c = ok ? VE : '#FF6A5A', p = (x, t) => R(x - 64, y - 16, 128, 32, 10, ok ? '#1C4A2A' : '#4E1C26', st(c, 1.5) + ` data-papel="${ok ? '#DDF7DC' : '#FFE0E4'}"`) + T(x, y + 6, t, 16, '#fff'); return p(172, a) + p(362, b) + C(267, y, 14, c) + sm(D(`M260 ${y - 3.500}H274M260 ${y + 3.500}H274` + (ok ? '' : `M272 ${y - 9}L262 ${y + 9}`), 0, '#10142A', 2.8), '1;.35;1', 1.8, 0, i * .3); };
    const s = sb(m2('N', 0, 0, 13, 3), 118, 40, 0) + T(154, 46, '+', 20, GR) + sb(m2('H', 0, 0, 8.500), 180, 27, 1) + sb(m2('H', 0, 0, 8.500), 222, 27, 2) + sb(m2('H', 0, 0, 8.500), 201, 53, 3) + flecha(254, 40, 30) + sb(nh3(0, 0, 13), 334, 36, 1) + sb(nh3(0, 0, 13), 390, 36, 2) + T(172, 86, 'N₂ + 3 H₂', 17, CE) + T(362, 86, '2 NH₃', 17, VE) + fila(122, '2 N y 6 H', '2 N y 6 H', 1, 0) + fila(168, '28 + 6 = 34 g', '34 g', 1, 1) + fila(214, '1 + 3 = 4 mol', '2 mol', 0, 2);
    return lamG(s + L(N, 0, 52, 122, 108, 122) + L(N, 1, 52, 168, 108, 168) + L(N, 2, 52, 214, 108, 214), H, 'Qué se conserva en una reacción');
  };
  LAM.esleyes = (N, _, k) => celG([
    () => { const g = (x, c, t) => vid(x, 82, 40, 44) + liq(x, 82, 40, 26, c, .7) + T(x, 24, t, 10.500, '#fff'); return g(44, '#4DB8FF', 'del río') + g(116, '#8FE3FF', 'del caño') + mueve(gota(0, 0, .28), '44 40;44 54', 1.1) + mueve(gota(0, 0, .28), '116 40;116 54', 1.3) + T(80, 102, 'H : O = 1 : 8', 13, AM); },
    () => mueve(enl(44, 34, 78, 34, 3) + at(44, 34, 12, 'C', '12', 11) + at(78, 34, 13, 'O', '16', 11), '0 0;0 -2;0 0', 2) + mueve(co2(61, 70, 12.500), '0 0;0 -2;0 0', 2.3) + bl(T(39, 74, '16', 10, '#fff') + T(83, 74, '16', 10, '#fff')) + T(118, 39, 'CO', 14, '#fff') + T(120, 75, 'CO₂', 14, '#fff') + T(80, 102, 'O: 16 y 32 = 1 : 2', 13, AM),
    () => D('M80 28L34 78H126Z', 'none', 'rgba(255,210,26,.7)', 2.4) + at(80, 26, 15, 'C', 'C', 14) + at(34, 78, 13, 'H', 'H', 13) + at(126, 78, 15, 'O', 'O', 14) + T(36, 48, 'CH₄ 3 : 1', 10.500, '#fff') + T(127, 48, 'CO₂ 3 : 8', 10.500, '#fff') + T(80, 74, 'H₂O', 11, '#fff') + T(80, 102, 'H : O = 1 : 8', 13, AM)][k](), N[k]);
  LAM.esleyes.rejilla = 3;

  // ===== 9. Ley volumétrica =====
  const cubo = (x, y, a, c, h) => D(`M${x} ${y}L${x + a * .28} ${y - a * .28}H${x + a * 1.28}V${y + a * .72}L${x + a} ${y + a}`, c, c, 1.4, ' fill-opacity=".28"') + R(x, y, a, a, 2, c, ` fill-opacity=".16"` + st(c, 1.8)) + D(`M${x + a} ${y}L${x + a * 1.28} ${y - a * .28}`, 0, c, 1.6) + h;
  LAM.esvolu = N => {
    const H = 222, a = 46, dentro = (x, y, f) => [[.3, .32], [.7, .5], [.36, .76]].map((q, i) => mueve(f, `${x + a * q[0]} ${y + a * q[1]};${x + a * q[0] + 3} ${y + a * q[1] - 3};${x + a * q[0]} ${y + a * q[1]}`, 1.4 + i * .3)).join('');
    const s = [[14, 72], [82, 72], [48, 134]].map(q => cubo(q[0], q[1], a, '#9FB6DA', dentro(q[0], q[1], m2('H', 0, 0, 4.4)))).join('') + T(166, 132, '+', 24, GR) + cubo(184, 104, a, '#6F8FFF', dentro(184, 104, m2('N', 0, 0, 5, 3))) + flecha(256, 126, 34) + [[304, 104], [372, 104]].map(q => cubo(q[0], q[1], a, '#8BE04E', dentro(q[0], q[1], nh3(0, 0, 5.4)))).join('') + T(80, 208, '3 L de H₂', 15, '#fff') + T(212, 208, '1 L de N₂', 15, '#8FB0FF') + T(366, 208, '2 L de NH₃', 15, VE);
    return lamG(s + L(N, 0, 110, 26, 110, 62) + L(N, 1, 362, 26, 362, 92), H, 'Volúmenes de combinación');
  };

  // ===== 12. Reactivo limitante =====
  const pan = (x, y, k) => P(x, y, k || 1, D('M-15 12V-3C-22 -8 -17 -17 -9 -15H9C17 -17 22 -8 15 -3V12Z', '#E0A45C', '#7A4A16', 1.8) + D('M-11.500 9V-4C-16 -8 -13 -12.500 -8 -11.500H8C13 -12.500 16 -8 11.500 -4V9Z', '#F9E2B4') + C(-4, -4, 1.2, '#D9B070') + C(5, 1, 1.4, '#D9B070') + C(-2, 4, 1, '#D9B070'));
  const queso = (x, y, k) => P(x, y, k || 1, D('M-16 8L10 -9L16 8Z', '#FFD21A', '#9A6A00', 1.6) + R(-16, 8, 32, 6, 1, '#F2B21A', st('#9A6A00', 1.4)) + C(2, 2, 2.4, '#D99A06') + C(9, 5, 1.6, '#D99A06') + C(-5, 5.500, 1.6, '#D99A06'));
  const sang = (x, y) => P(x, y, 1, D('M-23 14Q-24 6 -20 5H20Q24 6 23 14Q22 18 18 18H-18Q-22 18 -23 14Z', '#E0A45C', '#7A4A16', 1.6) + D('M-25 5Q-18 11 -12 5T0 5T12 5T25 5L22 0H-22Z', '#6FC02E', '#2F6A0C', 1) + D('M-23 1L23 1L12 8L4 1Z', '#FFD21A', '#9A6A00', 1) + D('M-23 0Q-24 -16 0 -16T23 0Z', '#E8B06A', '#7A4A16', 1.6) + [[-9, -9], [1, -12], [10, -8]].map(q => E(q[0], q[1], 2, 1.2, '#FFF3D6')).join(''));
  LAM.eslimit = N => {
    const H = 224, s = mesa(200) + R(14, 62, 176, 134, 12, 'rgba(255,255,255,.05)', st('rgba(255,255,255,.25)', 1.4)) + [0, 1, 2, 3, 4, 5].map(i => pan(42 + (i % 3) * 44, 90 + Math.floor(i / 3) * 34, 1)).join('') + [0, 1, 2, 3].map(i => queso(38 + i * 42, 172, 1)).join('') + flecha(200, 128, 34) + [0, 1, 2].map(i => mueve(sang(274 + i * 58, 104), '0 0;0 -3;0 0', 1.6 + i * .15)).join('') + sm(C(332, 168, 24, 'none', st(NO, 2) + ' stroke-dasharray="5 4"'), '1;.4;1', 1.4) + queso(332, 166, 1);
    return lamG(s + L(N, 0, 76, 24, 86, 76) + L(N, 1, 248, 176, 312, 168) + L(N, 2, 332, 40, 332, 86), H, 'Dos panes y un queso por sándwich');
  };

  // ===== 13. Pureza =====
  LAM.espureza = N => {
    const H = 232, roca = (x, y, k, c, b) => P(x, y, k, D('M-12 7L-9 -5L0 -9L10 -5L12 6L3 10H-7Z', c, b, 1.2) + D('M-9 -5L1 -1L10 -5M1 -1L3 10', 0, 'rgba(0,0,0,.22)', 1.1)), pt = [[60, 184], [88, 186], [118, 184], [148, 187], [178, 185], [206, 186], [74, 164], [104, 164], [134, 166], [164, 164], [192, 166], [90, 144], [120, 144], [150, 146], [178, 146], [106, 124], [136, 125], [162, 127], [122, 106], [148, 108]], im = [1, 4, 8, 11, 14, 17];
    const s = mesa(200) + pt.map((q, i) => im.includes(i) ? roca(q[0], q[1], 1.25, '#8A5A2E', '#3A2008') : roca(q[0], q[1], 1.25, '#EEF3FB', '#7C8AA8')).join('') + sm(D('M146 96l3 -7l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3Z', '#fff'), '1;.1;1', 1.6) + flecha(232, 146, 30) + R(284, 70, 60, 126, 6, 'rgba(200,225,255,.08)', st('#BFDCFF', 2.4)) + R(287, 158, 54, 35, 3, '#8A5A2E', st('#3A2008', 1.2)) + R(287, 75, 54, 83, 3, '#EEF3FB', st('#7C8AA8', 1.2)) + T(314, 122, '70 %', 17, '#10142A') + bl(T(314, 181, '30 %', 17, '#fff')) + D('M348 76Q356 76 356 86V108Q356 116 362 116Q356 116 356 124V148Q356 157 348 157', 0, VE, 2);
    return lamG(s + L(N, 0, 60, 60, 104, 160) + L(N, 1, 176, 40, 162, 122) + L(N, 2, 392, 52, 362, 116), H, 'Pureza de un mineral');
  };

  // ===== 14. Rendimiento =====
  const pop = (x, y, k) => P(x, y, k || 1, C(-5, 1, 6, '#FFF8E0', st('#D9B070', 1)) + C(5, 1, 6, '#FFFDF2', st('#D9B070', 1)) + C(0, -5, 6, '#fff', st('#D9B070', 1)) + C(0, 4, 4.4, '#FFE9A8', st('#D9B070', .8)) + E(0, 5, 2.4, 1.6, '#C98A1E'));
  const olla = D('M36 58H124V88Q124 98 114 98H46Q36 98 36 88Z', 'url(#esMe)', '#2B3650', 1.6) + R(32, 53, 96, 7, 3, 'url(#esMh)', st('#2B3650', 1.2)) + R(18, 64, 18, 7, 3, '#1A2036') + R(124, 64, 18, 7, 3, '#1A2036');
  LAM.esrend = (N, _, k) => { const P10 = [[46, 48], [62, 48], [78, 48], [94, 48], [110, 48], [54, 35], [70, 35], [86, 35], [102, 35], [78, 23]], cr = [4, 8], g = P10.map((q, i) => k && cr.includes(i) ? G(`translate(${q[0] + 2} ${q[1] + 3})`, D('M0 -7Q7 -2 5 4Q0 8 -5 4Q-7 -2 0 -7Z', '#F2B21A', '#8A5A06', 1.4)) : mueve(pop(q[0], q[1], .95), `0 0;0 ${-3 - i % 3};0 0`, .9 + (i % 4) * .15)).join('');
    return celG(mesaC + g + olla + T(80, 85, k ? '8 de 10' : '10 de 10', 15, '#10142A'), N[k]); };
  LAM.esrend.rejilla = 2;

  // ===== Dibujos de ejemplos por pasos =====
  // Promedio: el apoyo se corre hasta donde queda el equilibrio
  LAM.ejprom = () => { const X = v => 80 + (v - 35) * 80; return celG(G('translate(0 14)', R(50, 92, 220, 7, 3, 'url(#esMh)', st('#2B3650', 1.2)) + at(X(35), 74, 18, 'Cl', '35', 14) + at(X(37), 74, 18, 'P', '37', 14) + T(X(35), 44, '75 %', 16, '#fff') + T(X(37), 44, '25 %', 16, '#fff') + [35, 36, 37].map(v => T(X(v), 118, v, 13, GR)).join('')) + capa(1, past(X(35), 17, '35 × 75 = 2625', 124, 13) + past(X(37) + 2, 17, '37 × 25 = 925', 116, 13)) + mv(D('M0 114L-15 148H15Z', AM, '#8A5A00', 1.4), `translate(${X(36)}px,0px)`, `translate(${X(35.5)}px,0px)`) + capa(3, T(X(35.5), 170, '35,5 u', 18, AM)), 'Masa atómica promedio', 320, 180); };
  // Suma de masas atómicas del ácido sulfúrico
  LAM.ejsuma = () => { const c = (x, h, t) => R(x - 46, 8, 92, 78, 10, 'rgba(255,255,255,.05)', st('rgba(255,255,255,.2)', 1.2)) + h + capa(1, T(x, 78, t, 14, '#fff')); return celG(c(56, at(38, 38, 13, 'H', 'H', 12) + at(72, 38, 13, 'H', 'H', 12), '2(1) = 2') + c(160, at(160, 38, 20, 'S', 'S', 15), '1(32) = 32') + c(264, [[250, 26], [278, 26], [250, 50], [278, 50]].map(q => at(q[0], q[1], 12, 'O', 'O', 11)).join(''), '4(16) = 64') + T(108, 52, '+', 18, AM) + T(212, 52, '+', 18, AM) + D('M108 92V104H212V92M160 104V114', 0, '#8FA3D9', 2) + capa(2, past(160, 131, '2 + 32 + 64 = 98 u', 190, 17)), 'Masa molecular del H₂SO₄', 320, 152); };
  // Cadena de conversiones
  const CAD = { agua: ['90 g', '÷ 18', '5 mol', '× 6 × 10²³', '3 × 10²⁴'], co2: ['44,8 L', '÷ 22,4', '2 mol', '× 44', '88 g'] };
  LAM.ejcadena = id => { const c = CAD[id] || CAD.agua, X = [56, 210, 364]; return celG(X.map((x, i) => { const b = R(x - 48, 34, 96, 44, 12, ['#12405E', '#4A3808', '#1C5A2A'][i], st([CE, AM, VE][i], 1.8) + ` data-papel="${['#DCF0FF', '#FFF3C9', '#DDF7DC'][i]}"`) + T(x, 62, c[i * 2], 18, '#fff'); return i ? capa(i, flecha(X[i - 1] + 52, 56, 50) + T(X[i - 1] + 77, 26, c[i * 2 - 1], 14, AM) + b) : b; }).join('') + T(X[0], 98, id === 'co2' ? 'volumen en CN' : 'masa', 13, GR) + T(X[1], 98, 'moles', 13, GR) + T(X[2], 98, id === 'co2' ? 'masa' : 'moléculas', 13, GR), 'Cadena de conversiones', 420, 110); };
  // Barra de composición del CaCO3
  LAM.ejbarra = () => { const S = [['Ca', 40, '#8E9BB5'], ['C', 12, '#7A6FB8'], ['O', 48, '#D8433A']]; let x = 14; return celG(S.map(q => { const w = q[1] * 2.92, X = x + w / 2; x += w; return R(X - w / 2, 46, w, 46, 3, q[2], st('#10142A', 1.4)) + bl(T(X, 75, q[0], 18, '#fff')) + capa(1, T(X, 34, q[1] + ' g', 15, '#fff')) + capa(2, past(X, 118, q[1] + ' %', q[1] === 12 ? 44 : 62, 15)); }).join('') + capa(1, T(160, 15, 'total: 100 g', 14, AM)), 'Composición del CaCO₃', 320, 142); };
  // Regla de tres sobre la ecuación
  const TRES = {
    kclo3: { e: '2 KClO₃ → 2 KCl + 3 O₂', c: ['KClO₃', 'O₂'], a: ['2 mol', '3 mol'], d: ['4 mol', 'x'], r: 'x = 6 mol' },
    nh3: { e: 'N₂ + 3 H₂ → 2 NH₃', c: ['H₂', 'NH₃'], a: ['3 mol', '2 mol'], d: ['x', '6 mol'], r: 'x = 9 mol' },
    ch4: { e: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', c: ['CH₄', 'H₂O'], a: ['16 g', '36 g'], d: ['32 g', 'x'], r: 'x = 72 g' },
    caco3: { e: 'CaCO₃ → CaO + CO₂', c: ['CaCO₃', 'CO₂'], a: ['100 g', '22,4 L'], d: ['50 g', 'x'], r: 'x = 11,2 L' } };
  LAM.ejtres = id => { const t = TRES[id] || TRES.kclo3, X = [88, 232], b = (x, y, q, on) => R(x - 44, y - 15, 88, 30, 9, on ? '#4A3808' : '#1B2A5E', st(on ? AM : '#5C74C8', 1.6) + ` data-papel="${on ? '#FFF3C9' : '#E3EBFF'}"`) + T(x, y + 6, q, 17, on ? AM : '#fff');
    return celG(R(16, 5, 288, 26, 8, N2, st('#4A5794', 1) + ' data-papel="#EEF2FF"') + T(160, 23, t.e, 15, '#fff') + X.map((x, i) => T(x, 54, t.c[i], 16, i ? VE : CE)).join('') + capa(1, b(X[0], 78, t.a[0]) + b(X[1], 78, t.a[1]) + D('M136 78H184', 0, '#8FA3D9', 2)) + capa(2, D(`M136 88L184 114M136 114L184 88`, 0, 'rgba(255,210,26,.75)', 2.2, ' stroke-dasharray="5 4"') + X.map((x, i) => b(x, 124, t.d[i], t.d[i] === 'x')).join('')) + capa(3, past(160, 164, t.r, 150, 17)), 'Regla de tres', 320, 186); };
  // Limitante: 8 H2 y 3 O2
  LAM.ejlimit = () => { const hx = i => [26 + (i % 4) * 32, 40 + Math.floor(i / 4) * 24]; return celG(R(8, 8, 140, 116, 10, 'rgba(255,255,255,.05)', st('rgba(255,255,255,.22)', 1.2)) + T(78, 24, '8 H₂ y 3 O₂', 13, '#fff') + Array.from({ length: 8 }, (_, i) => m2('H', ...hx(i), 6.4)).join('') + [0, 1, 2].map(i => m2('O', 40 + i * 40, 98, 9.500, 2)).join('') + capa(1, T(78, 142, 'H₂: 8 ÷ 2 = 4', 13, '#fff') + T(78, 160, 'O₂: 3 ÷ 1 = 3', 13, '#FF9A90')) + capa(2, R(76, 53, 65, 23, 9, 'none', st(AM, 2) + ' stroke-dasharray="5 4"') + T(196, 160, 'sobran 2 H₂', 13, AM)) + capa(3, flecha(154, 66, 20) + R(186, 8, 126, 116, 10, 'rgba(139,224,78,.10)', st(VE, 1.4)) + T(249, 24, '6 H₂O', 14, VE) + Array.from({ length: 6 }, (_, i) => h2o(212 + (i % 3) * 37, 54 + Math.floor(i / 3) * 38, 9)).join('')), 'Reactivo limitante', 320, 172); };
  // Pureza: la impureza se aparta y solo entra lo puro
  LAM.ejpureza = () => celG(T(92, 18, '250 g de caliza', 14, '#fff') + R(62, 28, 60, 112, 4, '#EEF3FB', st('#7C8AA8', 1.4)) + mv(R(62, 112, 60, 28, 3, '#8A5A2E', st('#3A2008', 1.4)) + bl(T(92, 131, '50 g', 14, '#fff')), 'translate(0px,0px)', 'translate(38px,32px)') + capa(1, T(92, 74, '200 g', 17, '#10142A')) + capa(2, T(240, 162, 'impurezas: no reaccionan', 12, '#D9A05A')) + capa(3, flecha(132, 66, 34) + R(180, 40, 122, 50, 12, '#1C5A2A', st(VE, 1.6) + ' data-papel="#DDF7DC"') + T(241, 71, '112 g de CaO', 16, '#fff')), 'Pureza', 320, 178);
  // Rendimiento: columna teórica y columna real
  LAM.ejrend = () => { const col = (x, h, c, t, n) => R(x - 26, 132 - h, 52, h, 4, c, st('#fff', 1.2)) + T(x, 126 - h, n, 15, '#fff') + T(x, 150, t, 13, '#fff'); return celG(D('M20 132H300', 0, '#8FA3D9', 2) + capa(1, col(80, 100, '#5CC8FF', 'teórico', '34 g')) + capa(2, col(170, 75, '#FFC93C', 'real', '25,5 g') + D('M112 32H264', 0, 'rgba(255,255,255,.35)', 1.6, ' stroke-dasharray="5 4"') + past(256, 84, '75 %', 82, 20)), 'Rendimiento', 320, 160); };
})();
