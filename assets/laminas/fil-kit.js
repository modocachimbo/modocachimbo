/* Piezas comunes de las láminas de Filosofía (window.MCFil): filósofos griegos, romanos, medievales y modernos, ágora, caverna, elementos, vela, pergamino, tinaja, planetas y símbolos.
   Usa hu-kit.js, eco-kit.js, ciu-kit.js y psi-kit.js, que teoria.js baja antes. Lo cargan solo los archivos fil-*.js */
(function () {
  const K = window.MCPsi;
  const { T, C, E, D, D0, G, P, OS, st, munE, osc, cla, n1, som, FO, fuegoS, temG, colG, cto, cuar, campo, campoC, per } = K;
  const PG = '#EDBD94';

  // ── Personas
  const barL = c => D('M-10.500 -24Q-10 -6 0 -3Q10 -6 10.500 -24Q7 -17 3 -18Q0 -19.500 -3 -18Q-7 -17 -10.500 -24Z', c, OS, .9) + D0('M-3 -15.500Q0 -13.500 3 -15.500M-4 -11q1 4 2 5M4 -11q-1 4 -2 5', 0, osc(c, .35), 1.1) + D0('M-3 -16Q0 -14 3 -16', 0, '#A8423A', 1.4);
  const calva = s => D('M-10 -29Q-10 -40 0 -40Q10 -40 10 -29Q0 -35 -10 -29Z', s, OS, .8);
  // griego: hi manto, bb barba, lau laurel, cv calvo
  const gri = (x, y, k, q) => { q = q || {}; return munE(x, y, k, { f: 1, r: '#FBF6EA', p: '#5E3214', s: PG, m: q.bb ? 'n' : 's', ...q, z: D('M-12 -12L11 12V31Q-4 20 -14 4Z', q.hi || '#2F7AC8', OS, 1.3) + D0('M-10 -4Q0 6 9 22M-12 1Q-4 14 4 25', 0, osc(q.hi || '#2F7AC8', .28), 1.1) + (q.cv ? calva(q.s || PG) : '') + (q.bb ? barL(q.bb) : '') + (q.lau ? D('M-12 -31Q0 -40 12 -31', 0, '#2F7D4A', 3.4) : '') + (q.z || '') }); };
  // romano: to toga, fr franja, lau laurel
  const rom = (x, y, k, q) => { q = q || {}; return munE(x, y, k, { f: 1, r: '#FBF6EA', p: '#3A2010', s: PG, m: 's', ...q, z: D('M-13 -10Q4 -4 13 14V31Q6 14 -15 6Z', q.to || '#F4ECD8', OS, 1.3) + D('M-13 -10Q4 -4 13 14', 0, q.fr || '#8E2A7E', 3) + D('M-10 0Q2 8 10 26M-13 3Q-2 12 4 30', 0, osc(q.to || '#F4ECD8', .2), 1.1) + (q.cv ? calva(q.s || PG) : '') + (q.bb ? barL(q.bb) : '') + (q.lau ? D('M-13 -30Q-8 -40 0 -36Q8 -40 13 -30', 0, '#2F7D4A', 3.8) : '') + (q.z || '') }); };
  // sabio del Renacimiento o del siglo XVII: cp capa, go gorro (0 = sin gorro), bb barba, cu cuello blanco
  const hum = (x, y, k, q) => { q = q || {}; return munE(x, y, k, { f: 1, r: '#3A2A5E', p: '#5E3214', s: PG, m: 's', ...q, z: D('M-12 -13L-17 32H-8L-3 -9ZM12 -13L17 32H8L3 -9Z', q.cp || '#5E3214', OS, 1.2) + D('M-8 -13Q0 -7 8 -13L6 -5L0 -9L-6 -5Z', q.cu || '#fff', OS, 1) + (q.bb ? barL(q.bb) : '') + (q.go ? D('M-15 -29Q-17 -43 -3 -44Q16 -46 15 -30Q0 -37 -15 -29Z', q.go, OS, 1.4) : '') + (q.z || '') }); };
  // dominico o fraile: hábito blanco y capa negra
  const domi = (x, y, k, q) => K.monj(x, y, k, { r: '#F6F2E6', ...(q || {}), z: D('M-12 -13L-17 32H-9L-4 -8ZM12 -13L17 32H9L4 -8Z', '#2A2632', OS, 1.2) + ((q || {}).z || '') });
  // musulmán con turbante
  const turb = (x, y, k, q) => { q = q || {}; return munE(x, y, k, { f: 1, r: '#3E8E7E', p: '#2A1C14', s: '#C98A5E', m: 'n', ...q, z: D('M-12 -13L-16 32H-8L-2 -9ZM12 -13L16 32H8L2 -9Z', q.cp || '#F2E6C8', OS, 1.2) + barL(q.bb || '#2A1C14') + D('M-14 -28Q-18 -42 -4 -46Q14 -49 15 -30Q6 -37 -14 -28Z', '#fff', OS, 1.4) + D0('M-13 -33Q0 -40 13 -36M-10 -40Q2 -45 11 -41', 0, '#B8C0CC', 1.2) + (q.z || '') }); };
  // señor del siglo XIX o XX con saco: mo mostacho, ba barba, le lentes
  const sen9 = (x, y, k, q) => { q = q || {}; return per(x, y, k, { r: '#3A3E52', c: '#2A2C3A', p: '#5E3214', m: 'n', ...q, z: D('M-5 -13H5L0 1Z', '#fff', OS, 1) + D0('M0 -11L-2 -8L0 -2L2 -8Z', q.co || '#A82436', OS, .8) + D0('M-5 -13L-1 3M5 -13L1 3', 0, OS, 1.3) + (q.ba ? barL(q.ba) : '') + (q.mo ? D('M-8 -18.500Q-4 -23 0 -20.500Q4 -23 8 -18.500Q5 -14.500 0 -17Q-5 -14.500 -8 -18.500Z', q.mo, OS, .8) : '') + (q.le ? K.lent : '') + (q.z || '') }); };

  // ── Fondos: ágora (temple y ciudad), biblioteca, claustro
  const agora = (c, x) => campo(FO.col(108, '#B4C8A0') + temG(x || 176, 105, .62), c || '#DCC79A');
  const agoraC = (c, x) => campoC(FO.col(140, '#B4C8A0') + temG(x || 160, 142, .62), c || '#DCC79A');
  const costa = () => campo(FO.mar(56, 104), '#E8D4A0');
  const costaC = () => campoC(FO.mar(78, 138), '#E8D4A0');
  const claus = c => FO.sal('igl', c || '#D8CCB4', 104) + D0('M0 104H240V135H0Z', '#A8926E');
  const clausC = c => D0('M4 32H216V174H4Z', c || '#D8CCB4') + [36, 110, 184].map(a => D(`M${a - 26} 140V72Q${a} 34 ${a + 26} 72V140Z`, '#BFE0F4', '#8A7A5E', 3)).join('') + D0('M4 140H216V174H4Z', '#A8926E') + D0('M4 140H216', 0, '#6E5E44', 1.6);
  const biblio = (c, p) => cuar(c || '#EADCC4', p || '#A8794A') + D('M6 8H70V100H6Z', '#6E4422', OS, 1.4) + [0, 1, 2].map(i => D0(`M10 ${14 + i * 29}h56v23h-56Z`, '#3A2210') + [0, 1, 2, 3, 4, 5, 6].map(j => D0(`M${12 + j * 7.6} ${n1(37 + i * 29)}v${-(15 + (i * 3 + j * 5) % 6)}h6v${15 + (i * 3 + j * 5) % 6}Z`, ['#A8322E', '#2F6E9E', '#C9942A', '#3E7E52', '#7A4A9E'][(i + j * 2) % 5], OS, .6)).join('')).join('');
  const biblioC = p => cto(p || '#D9BC94') + D('M8 38H80V140H8Z', '#6E4422', OS, 1.4) + [0, 1, 2].map(i => D0(`M12 ${43 + i * 32}h64v26h-64Z`, '#3A2210') + [0, 1, 2, 3, 4, 5, 6, 7].map(j => D0(`M${14 + j * 7.6} ${n1(69 + i * 32)}v${-(17 + (i * 3 + j * 5) % 7)}h6v${17 + (i * 3 + j * 5) % 7}Z`, ['#A8322E', '#2F6E9E', '#C9942A', '#3E7E52', '#7A4A9E'][(i + j * 2) % 5], OS, .6)).join('')).join('');

  // ── Objetos
  const rollo = (x, y, k, t) => P(x, y, k, D('M-18 -14H18V14H-18Z', '#F6E8C4', '#7A5A2A', 1.4) + D('M-21 -17H21V-11H-21ZM-21 11H21V17H-21Z', '#D9B87A', '#7A5A2A', 1.4) + (t ? T(0, 5, t, 13, '#3A2410') : D0('M-13 -6h26M-13 0h22M-13 6h25', 0, '#A88A5A', 1.6)));
  const velaF = (x, y, k) => P(x, y, k, som(0, 0, 11, 2) + D('M-10 0Q-10 -4 0 -4T10 0Z', '#C9942A', OS, 1.2) + D('M-4 -3V-24H4V-3Z', '#FFF6DC', OS, 1.2) + D0('M0 -24V-28', 0, OS, 1.4) + C(0, -34, 13, '#FFD968', ' fill-opacity=".3"') + D('M0 -42q7 8 0 14q-7 -5 0 -14Z', '#FFB03A', '#E3701A', 1));
  const gotaF = (x, y, r, c) => D(`M${x} ${n1(y - r * 1.5)}Q${n1(x + r * 1.1)} ${n1(y - r * .2)} ${n1(x + r * .85)} ${n1(y + r * .35)}A${n1(r * .9)} ${n1(r * .9)} 0 1 1 ${n1(x - r * .85)} ${n1(y + r * .35)}Q${n1(x - r * 1.1)} ${n1(y - r * .2)} ${x} ${n1(y - r * 1.5)}Z`, c || '#4AB4F0', '#1E5A8E', 1.6) + D0(`M${n1(x - r * .45)} ${n1(y + r * .1)}q0 ${n1(r * .45)} ${n1(r * .35)} ${n1(r * .6)}`, 0, '#fff', 2.2);
  const viento = (x, y, k, c) => P(x, y, k, D0('M-26 -8H8Q18 -8 18 -15T10 -21T4 -16M-32 0H22Q32 0 32 8T24 15T17 10M-22 8H4', 0, c || '#7AB4DC', 3.2, ' stroke-linecap="round"'));
  const tierra = (x, y, r) => C(x, y, r, '#4AA4DC', st('#123A66', 1.6)) + D(`M${n1(x - r * .7)} ${n1(y - r * .5)}q${n1(r * .5)} ${n1(-r * .4)} ${n1(r * .8)} 0q${n1(-r * .1)} ${n1(r * .4)} ${n1(-r * .4)} ${n1(r * .5)}q0 ${n1(r * .5)} ${n1(-r * .2)} ${n1(r * .6)}q${n1(-r * .5)} ${n1(-r * .5)} ${n1(-r * .2)} ${n1(-r * 1.1)}ZM${n1(x + r * .35)} ${n1(y - r * .1)}q${n1(r * .4)} ${n1(-r * .1)} ${n1(r * .45)} ${n1(r * .2)}q${n1(-r * .2)} ${n1(r * .5)} ${n1(-r * .45)} ${n1(r * .4)}Z`, '#6CBE5A', '#2A6A2E', 1) + D0(`M${n1(x - r * .6)} ${n1(y - r * .62)}q${n1(r * .3)} ${n1(-r * .25)} ${n1(r * .6)} ${n1(-r * .22)}`, 0, '#fff', 1.8, ' stroke-opacity=".7"');
  const atom = (x, y, r, c) => C(x, y, r, c || '#E3701A', st(OS, 1.3)) + C(n1(x - r * .35), n1(y - r * .35), n1(r * .28), '#fff', ' fill-opacity=".75"');
  const tinaja = (x, y, k, h) => P(x, y, k, som(0, 1, 40, 5) + D('M-34 -2Q-46 -26 -34 -50Q-10 -62 26 -54Q38 -30 26 -2Z', '#C9763A', '#5E2A0E', 2) + D0('M-20 -55Q-30 -28 -20 -2M4 -57Q12 -28 4 -2', 0, '#8E4A1E', 2) + E(28, -28, 11, 26, '#4A2410', st('#5E2A0E', 2)) + (h || ''));
  const cueva = (x, y, w, h) => D(`M${x} ${y}V${n1(y - h * .5)}Q${n1(x + w * .1)} ${n1(y - h * .95)} ${n1(x + w * .4)} ${n1(y - h)}Q${n1(x + w * .8)} ${n1(y - h * 1.05)} ${n1(x + w * .95)} ${n1(y - h * .6)}L${x + w} ${y}Z`, '#6E6478', '#2E2838', 2);
  const llave = (x, y, k, c) => P(x, y, k, C(-14, 0, 8, 'none', st(OS, 6)) + C(-14, 0, 8, 'none', st(c || '#F2B82A', 3.4)) + D('M-6 -2.500H20V9H15V3H11V7H7V2.500H-6Z', c || '#F2B82A', OS, 1.3));
  const cadena = (x, y, n, c) => Array.from({ length: n }, (_, i) => E(x + i * 9, y, 6, i % 2 ? 2 : 3.6, 'none', st(OS, 3.4)) + E(x + i * 9, y, 6, i % 2 ? 2 : 3.6, 'none', st(c || '#B8C0CC', 1.8))).join('');
  // pizarra limpia con líneas de texto: [texto, tamaño, color]
  const piza = (x, y, w, h, l) => D(`M${x} ${y}h${w}v${h}h${-w}Z`, '#24584A', '#8A5A2E', 3.6) + D0(`M${x + 6} ${y + h + 3}h${w - 12}`, 0, '#5E3214', 3) + D(`M${x + w - 22} ${y + h - 1}h12v4h-12Z`, '#fff') + l.map((t, i) => T(x + w / 2, n1(y + h / (l.length + 1) * (i + 1) + 5), t[0], t[1] || 13, t[2] || '#fff')).join('');
  const manz = (x, y, k) => P(x, y, k, D('M0 -8Q-14 -14 -14 2Q-12 15 0 13Q12 15 14 2Q14 -14 0 -8Z', '#E3323E', OS, 1.4) + D0('M0 -8Q0 -14 4 -17', 0, '#5E3214', 2) + D('M3 -13q8 -6 12 0q-6 5 -12 0Z', '#4EB02A', OS, .9) + D0('M-9 -2Q-9 5 -6 8', 0, '#fff', 2));
  const interr = (x, y, z, c) => T(x, y, '?', z || 26, c || '#C2410C');
  const plet = (x, y, w, t, c, z) => D(`M${n1(x - w / 2)} ${y - 11}h${w}v21h${-w}Z`, c || '#FFE9A0', OS, 1.3) + T(x, y + 4.500, t, z || 13, '#1B1426');
  const cayado = (x, y, h) => D0(`M${x} ${y}V${y - h + 8}q0 -10 9 -10t8 9`, 0, OS, 5) + D0(`M${x} ${y}V${y - h + 8}q0 -10 9 -10t8 9`, 0, '#E8B93A', 2.8);
  const reloA = (x, y, k) => P(x, y, k, som(0, 1, 14, 2.4) + D('M-13 0H13V-4H-13ZM-13 -44H13V-40H-13Z', '#8A5A2E', OS, 1.3) + D('M-9 -40H9Q9 -28 1.500 -22Q9 -16 9 -4H-9Q-9 -16 -1.500 -22Q-9 -28 -9 -40Z', '#E8F6FF', OS, 1.3) + D0('M-6 -32H6Q4 -27 0 -24Q-4 -27 -6 -32ZM-7.500 -5Q-5 -13 0 -14Q5 -13 7.500 -5Z', '#F2C24A') + D0('M0 -24V-13', 0, '#F2C24A', 1.4));
  const estat = (x, y, k, q) => D(`M${n1(x - 20 * k)} ${n1(y + 34 * k)}h${n1(40 * k)}v${n1(18 * k)}h${n1(-40 * k)}Z`, '#C9C4B8', '#5E5A50', 1.6) + gri(x, y, k, { r: '#F0EEE6', hi: '#DCD8CC', p: '#D4D0C4', s: '#EAE6DA', c: '#DCD8CC', ...(q || {}) });
  const rejaV = (x, y, w, h) => D0(Array.from({ length: Math.floor(w / 13) + 1 }, (_, i) => `M${x + i * 13} ${y}v${h}`).join(''), 0, OS, 4.6) + D0(Array.from({ length: Math.floor(w / 13) + 1 }, (_, i) => `M${x + i * 13} ${y}v${h}`).join(''), 0, '#8A96AC', 2.4) + D0(`M${x - 4} ${y + 4}h${w + 8}M${x - 4} ${y + h - 4}h${w + 8}`, 0, OS, 4);
  // alma: figura clara y transparente
  const alma = (x, y, k) => P(x, y, k, C(0, -4, 34, '#FFF6C8', ' fill-opacity=".45"') + D('M0 -30Q12 -30 12 -18Q12 -10 8 -7Q20 0 18 26Q12 20 6 27Q0 20 -6 27Q-12 20 -18 26Q-20 0 -8 -7Q-12 -10 -12 -18Q-12 -30 0 -30Z', '#fff', '#8AB4E0', 1.5) + C(-4, -19, 1.4, '#3A5A8E') + C(4, -19, 1.4, '#3A5A8E') + D0('M-3 -14Q0 -12 3 -14', 0, '#3A5A8E', 1.2));

  window.MCFil = { ...K, barL, calva, gri, rom, hum, domi, turb, sen9, agora, agoraC, costa, costaC, claus, clausC, biblio, biblioC, rollo, velaF, gotaF, viento, tierra, atom, tinaja, cueva, llave, cadena, manz, piza, interr, plet, cayado, reloA, estat, rejaV, alma };
})();
