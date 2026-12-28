/* Láminas de Ciudadanía 06 «El Estado Peruano». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, FO, L, LAM, NE, OS, P, PM, PT, T, abue, afro, amaz, andi, arbo, auto, bala, band, barco, bebe, bus, caf, calle, calleC, cam, campo, campoC, casc, cbar, chul, cieloC, come, cong, cons, conta, cora, cto, cuar, dam, docu, edP, escd, escena, esco, eti, flec, gorP, hemi, juez, letC, ley, malE, mand, mapP, mazo, meda, mili, munE, nota, obr, olaE, pala, papa, per, pist, piz, poli, pres, pue, reyI, sen, st, tien, tira, trac, trj, urna, vb, zz } = window.MCCiu;
  const vicu = (x, y, k) => P(x, y, k, D('M-14 0L-12 -16Q-12 -24 0 -23Q8 -23 9 -34L8 -44L13 -47L18 -42L14 -38L15 -20Q15 -14 12 -12L12 0H8L6 -11H-7L-9 0Z', '#D9964A', OS, 1.4) + C(13, -43, 1, OS) + D0('M-12 -18q-5 4 -3 8', 0, '#F2D2A0', 2.4));
  const escP = (x, y, k) => P(x, y, k, D('M-30 -34H30V8Q28 28 0 38Q-28 28 -30 8Z', '#fff', OS, 2) + D0('M-29 -33H0V4H-29Z', '#7AC4F0') + D0('M0 -33H29V4H0Z', '#fff') + D0('M-29 4H29V9Q27 27 0 37Q-27 27 -29 9Z', '#D9202C') + D0('M-30 4H30M0 -34V4', 0, OS, 1.4) + vicu(-15, 0, .62) + D0('M15 0V-14', 0, '#7A4A20', 3) + C(15, -20, 8.5, '#3E8A44', st(OS, 1)) + D('M-14 14Q2 8 12 18Q18 24 14 28Q4 28 0 20Q-6 20 -14 14Z', '#F2B82A', OS, 1.2) + C(17, 26, 2, '#FFE45A') + C(12, 31, 2, '#FFE45A') + D0('M-34 30Q-44 0 -34 -30M34 30Q44 0 34 -30', 0, '#3E8A44', 4));
  const avioM = (x, y, k) => P(x, y, k, D('M-30 0Q-26 -7 14 -7L30 0L14 6Q-26 7 -30 0Z', '#7E8A9A', OS, 1.5) + D('M-6 0L-20 18H-10L10 2Z', '#5E6A7A', OS, 1.3) + D('M-26 -4L-34 -18H-26L-14 -5Z', '#5E6A7A', OS, 1.3) + D('M12 -6Q18 -10 22 -4Z', '#8AD4F4', OS, 1));
  const sold = (x, y, k, q) => mili(x, y, k, q);
  const mari = (x, y, k, q) => per(x, y, k, { r: '#fff', c: '#fff', m: 'n', ...(q || {}), z: D0('M-9 -12L0 0L9 -12', 0, '#2F4A8E', 2.6) + D('M-12 -36Q0 -44 12 -36V-31H-12Z', '#fff', OS, 1.3) });
  const carr = (d, w) => D0(d, 0, OS, (w || 14) + 3) + D0(d, 0, '#5E6474', w || 14) + D0(d, 0, '#FFE45A', 1.8, ' stroke-dasharray="6 5"');
  const chale = (c) => D('M-10 -11H10V15H-10Z', c || '#F28A2A', OS, 1.1) + D0('M-10 0H10', 0, '#FFF6C0', 3);
  // ── Parte 1
  LAM.cdelement = N => vb(300, '#8ACDF4', '#F3FAFF', 'cdel', D0('M0 236H440V300H0Z', '#C9C4B8') + D0('M0 236H440', 0, '#F2EEE2', 3) + andi(38, 206, 1.02) + per(76, 206, 1.02, { r: '#2F6FD4' }) + amaz(114, 206, 1.02) + mapP(220, 172, 1.42) + pala(362, 238, 1.02) + pres(362, 244, .8) + L(N, 0, 76, 138, null) + L(N, 1, 220, 74, null) + L(N, 2, 362, 118, null), 'Los tres elementos del Estado: población, territorio y poder');
  tira('cdestgob', () => [
    escena('El Perú ante el mundo', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + mapP(64, 60, .9) + trj(150, 82, 1.08, { b: [[-20, 0], [20, 0]] }) + band(104, 92, .9) + C(208, 52, 20, '#4AA4E4', st('#fff', 2)) + D0('M196 42q10 -8 14 2q-2 8 -10 8ZM208 58q10 -4 12 4q-6 8 -12 -4Z', '#6EC46A')),
    escena('El presidente con sus ministros', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + band(26, 60, .7) + dam(66, 78, 1, { r: '#8A5AB4' }) + pres(120, 74, 1.06) + trj(174, 78, 1, { p: CA }) + come(32, 94, 176, 32)),
    escena('Peruanos de distintos pueblos celebran', '#8ACDF4', '#EFF9FF', campo() + band(108, 104, 1.15) + andi(34, 86, 1) + chul(74, 86, 1) + afro(156, 86, 1, { b: [[-13, 9], [16, -18]] }) + amaz(198, 86, 1))]);

  // ── Parte 2
  LAM.cdterrit = N => vb(320, '#7AC4F0', '#DDF2FF', 'cdte', D0('M0 176H190V320H0Z', '#2F8FD4') + D0('M0 176H190', 0, '#CFEAFA', 3) + olaE(186, 180) + D('M178 320V186Q196 172 214 164Q240 150 262 112L282 128L306 84L334 120L356 104Q392 142 440 148V320Z', '#B98A5E', OS, 2) + D0('M178 200V186Q196 172 214 164Q240 150 262 112L282 128L306 84L334 120L356 104Q392 142 440 148V170Q392 160 356 130L334 142L306 110L282 148L262 134Q240 172 214 184Q196 192 178 204Z', '#7EBE62') + D0('M306 84l-12 20l8 -3l5 6l6 -6l6 5Z', '#fff') + D0('M180 236Q300 214 440 232M180 274Q300 256 440 272', 0, '#8A5A34', 3) + D('M300 250l12 -10l14 6l4 14l-16 8Z', '#F2B82A', OS, 1.4) + D('M386 262l10 -8l12 6l2 10l-14 6Z', '#C9D2E0', OS, 1.3) + D('M230 262Q256 250 276 264Q262 280 234 276Z', '#1E1A22') + barco(82, 168, .8) + avioM(120, 70, 1) + cbar(392, 160, 34, 28, '#F2C27A') + L(N, 0, 384, 88, null) + L(N, 1, 348, 300, null) + L(N, 2, 82, 232, null) + L(N, 3, 206, 34, null), 'Partes del territorio: suelo, subsuelo, mar y espacio aéreo');
  tira('cdvecinos', () => [
    escena('Al norte, Ecuador y Colombia', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + mapP(70, 66, .9) + D0('M100 38h24M124 38l-7 -5M124 38l-7 5M100 66h22M122 66l-7 -5M122 66l-7 5', 0, '#C9202C', 3) + eti(166, 38, 'Ecuador', '#FFE45A', 70) + eti(166, 66, 'Colombia', '#FFE45A', 76)),
    escena('Al este, Brasil', '#D9F2DC', '#F4FCF4', campo() + mapP(66, 62, .9) + D0('M104 60h26M130 60l-8 -6M130 60l-8 6', 0, '#C9202C', 3.4) + eti(174, 60, 'Brasil', '#FFE45A', 58) + arbo(222, 118, .55)),
    escena('Al sureste, Bolivia y el lago Titicaca', '#8ACDF4', '#EFF9FF', FO.mont(80, '#B8A48A', 50) + D0('M0 78H240V135H0Z', '#2F8FD4') + D0('M20 92h30M90 100h36M170 90h34M50 118h40M150 122h40', 0, '#8AD0F4', 2) + D('M60 110Q90 126 134 110L146 92Q134 100 120 102H76Q64 100 52 90Z', '#D9A84A', OS, 1.5) + andi(98, 76, .8) + eti(190, 40, 'Bolivia', '#FFE45A', 62)),
    escena('Al sur, Chile, junto a Tacna', '#FFE4B8', '#FFF6E2', campo(FO.mont(92, '#C2A78A', 40), '#E4C88A') + D('M46 118V60Q46 30 78 30Q110 30 110 60V118H94V62Q94 46 78 46Q62 46 62 62V118Z', '#E8DCC4', OS, 1.7) + eti(78, 20, 'Tacna', '#D9F5B8', 48) + D0('M136 70h28M164 70l-8 -6M164 70l-8 6', 0, '#C9202C', 3.4) + eti(200, 70, 'Chile', '#FFE45A', 52))]);

  // ── Parte 3
  zz('cdnaciona', 'Una bebé nacida en el Perú, un niño inscrito en el consulado y un extranjero que se naturaliza', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + edP(116, 142, 92, 84, '#F4F8FC', 'HOSPITAL', 11) + dam(46, 132, 1.12, { r: '#F2A02A', b: [[-12, 8], [16, 4]] }) + bebe(72, 134, 1.05, '#FFD0DC') + band(94, 128, .8)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + eti(150, 52, 'CONSULADO', '#FFE45A', 88) + sen(44, 130, 1.08, { r: '#D9567E' }) + esco(82, 140, .82) + docu(100, 82, 38, 44, 'ACTA', 11) + conta(130, 164, 82, 34) + trj(172, 124, 1)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + munE(60, 130, 1.12, { r: '#fff', c: '#8AB4D4', p: '#8A5A2A', s: PM, m: 's', b: [[-13, 9], [18, -18]], z: D0('M-6 -12Q-8 4 0 4T6 -12', 0, '#33507E', 1.8) }) + docu(96, 74, 48, 54, 'TÍTULO', 10) + band(178, 124, 1.4))]);
  tira('cdsimbol', () => [
    escena('La bandera en una jura', '#8ACDF4', '#EFF9FF', calle() + band(96, 112, 1.4) + mili(50, 86, 1.04, { b: [[-13, 9], [14, -22]] }) + esco(200, 94, .86)),
    escena('El escudo nacional', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + escP(120, 60, 1.42) + vicu(36, 118, 1.1) + arbo(208, 118, .7)),
    escena('Un coro canta el himno', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + [44, 92, 140].map((x, i) => esco(x, 88, .98, { l: i % 2, m: 'o' })).join('') + nota(66, 26, 1, '#C9202C') + nota(116, 20, 1, '#2F6FD4') + nota(164, 32, .9, '#2FAE6E') + trj(200, 82, 1.06, { b: [[-20, -14], [13, 9]] }))]);

  // ── Parte 4
  zz('cdformest', 'Un Estado con un solo centro y otro formado por varios estados', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + mapP(110, 104, 1.1) + P(98, 104, .5, pala(0, 0, .5)) + cons(178, 116, .9) + eti(42, 60, 'un centro', '#FFE45A', 66)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + [['M26 58H92L100 100H26Z', '#4AB4F0', 58, 80], ['M96 58H190V92L104 100Z', '#F2A02A', 148, 78], ['M26 104H100L110 142H40Z', '#2FAE6E', 68, 122], ['M104 104L190 96V142H114Z', '#D9567E', 152, 118]].map(q => D(q[0], q[1], OS, 2) + cons(q[2], q[3], .54)).join('') + C(103, 101, 13, '#FFE45A', st(OS, 1.8)) + pala(103, 107, .15))]);
  tira('cdformgob', () => [
    escena('Una presidenta elegida por voto', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + urna(64, 122, 1.2) + flec(98, 80, 0, 26, '#2FAE4E') + munE(160, 82, 1.12, { l: 1, r: '#33507E', c: '#33507E', p: NE, s: PT, m: 's', b: [[-13, 9], [16, -18]], z: D0('M-9.500 -11L9 11', 0, '#D9202C', 7) + D0('M-9.500 -11L9 11', 0, '#fff', 2.4) }) + band(186, 100, .95)),
    escena('Un rey y su hija heredera', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + D('M52 30H100V118H52Z', '#8E1420', OS, 1.8) + reyI(76, 82, 1.08) + munE(160, 90, .92, { f: 1, l: 1, r: '#D9567E', p: CA, s: PT, m: 's', z: D('M-9 -34L-9 -41L-4 -37L0 -43L4 -37L9 -41V-34Z', '#F2B82A', OS, 1) }) + flec(106, 76, 0, 28, '#8A5AB4')),
    escena('Un parlamento elige al primer ministro', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + hemi(76, 104, 128, 5) + flec(144, 66, 0, 24, '#2FAE4E') + trj(200, 82, 1.1, { p: CA })),
    escena('El pueblo elige al presidente', '#8ACDF4', '#EFF9FF', calle() + dam(28, 90, .94, { r: '#2FAE6E' }) + chul(64, 90, .94) + per(100, 90, .94, { r: '#F2A02A' }) + flec(120, 70, 0, 26, '#2FAE4E') + pres(172, 86, 1.1) + band(192, 100, .8))]);

  // ── Parte 5
  zz('cdpoderes', 'El Congreso vota, el Ejecutivo construye y una jueza sentencia', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + hemi(140, 138, 130, 5) + ley(150, 66, .7) + cong(42, 130, 1.08, { p: CA, b: [[-13, 9], [16, -18]] })),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + edP(110, 142, 96, 82, '#F4F8FC', 'HOSPITAL', 12) + pres(42, 132, 1.12, { b: [[-13, 9], [20, -6]] }) + obr(86, 136, 1)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + juez(76, 118, 1.14, { l: 1, p: CA, b: [[-13, 9], [20, -2]] }) + come(24, 138, 104, 26) + mazo(108, 128, .74) + bala(166, 160, 1.08))]);
  tira('cddeberes', () => [
    escena('Un soldado en la frontera', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#8CBA6A', 50)) + band(70, 92, 1.5) + sold(150, 86, 1.12, { b: [[-13, 9], [14, -22]] }) + D('M196 118V74H210V118Z', '#fff', OS, 1.6) + eti(203, 84, 'PERÚ', '#FFE45A', 42)),
    escena('Un juez protege a una familia', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(48, 82, 1.08, { b: [[-13, 9], [20, -4]] }) + escd(102, 62, 1.3, '#2F6FD4', cora(0, 0, .8)) + andi(160, 84, 1.02) + esco(202, 94, .8)),
    escena('Un patrullero en el barrio', '#1E2748', '#46558C', C(212, 20, 9, '#FFF2B8') + D0('M0 98H240V135H0Z', '#4A5262') + cbar(8, 104, 66, 60, '#C98A5A') + poli(100, 84, 1.06) + auto(172, 116, 1.1, '#2E7A4A') + D('M160 88h12v-6h-12Z', '#E3323E', OS, 1) + D('M172 88h12v-6h-12Z', '#2F6FD4', OS, 1)),
    escena('Un pueblo con escuela y agua', '#8ACDF4', '#EFF9FF', campo() + edP(16, 108, 92, 68, '#F2D27A', 'ESCUELA', 12) + esco(128, 94, .84, { l: 1 }) + D('M166 118V84H158V76H186V84H174V118Z', '#8A96AC', OS, 1.5) + D0('M160 84V104', 0, '#4AB4F0', 5) + D('M148 104h24l-3 14h-18Z', '#2F6FD4', OS, 1.3) + andi(208, 88, 1))]);

  // ── Parte 6
  LAM.cdniveles = N => vb(330, '#E4EEF8', '#F7FAFD', 'cdni', mapP(98, 166, 2.1) + C(82, 176, 27, '#FFE45A', st(OS, 2)) + D('M70 166L84 160L96 170L92 188L74 190Z', '#F28A2A', OS, 1.6) + C(82, 178, 3.4, '#8E1420') + D0('M109 172Q170 160 196 166M86 179Q170 262 206 266', 0, '#5E6A84', 2.2, ' stroke-dasharray="5 4"') + pala(330, 110, .96) + pres(330, 120, .68) + casc(324, 206, 1.16, 'REGIÓN', '#F2D27A') + chul(264, 184, .82, { z: meda('#2FAE4E') }) + casc(324, 306, 1.16, 'MUNICIPIO', '#E4A87A') + trj(264, 284, .82, { z: meda('#2F6FD4') }) + L(N, 0, 226, 40, null) + L(N, 1, 216, 144, null) + L(N, 2, 216, 242, null), 'Tres niveles de gobierno: nacional, regional y local');
  tira('cdregion', () => [
    escena('Una maestra y una enfermera de la región', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + piz(16, 14, 84, 48, T(58, 44, '3 × 4 = 12', 14, '#2F6FD4')) + dam(116, 82, 1.04, { r: '#2FAE6E' }) + munE(190, 82, 1.06, { l: 1, r: '#fff', c: '#CFE4F4', p: NE, s: PT, m: 's', b: [[-13, 9], [16, 2]], z: D('M-9 -36H9V-42H-9Z', '#fff', OS, 1) + D0('M0 -41.500v4M-2 -39.500h4', 0, '#E3323E', 1.4) })),
    escena('Una carretera entre montañas', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#8CBA6A', 60)) + carr('M20 132Q80 110 120 112T220 84', 16) + cam(130, 108, .8, '#E3323E') + obr(40, 84, .96)),
    escena('Un papero de la sierra', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#8CBA6A', 56), '#9A7A4A') + chul(66, 86, 1.1, { b: [[-13, 9], [20, 2]] }) + papa(136, 112, .9) + papa(156, 116, .9) + papa(148, 104, .9) + trac(198, 118, .8))]);

  // ── Parte 7
  zz('cdmunici', 'El concejo municipal debate y el alcalde inaugura un parque', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + [44, 82, 138, 176].map((x, i) => [per, dam, sen, per][i](x, 120, .94, { r: ['#2FAE6E', '#D9567E', '#2F6FD4', '#8A5AB4'][i] })).join('') + trj(110, 112, 1.04, { z: meda('#2F6FD4') }) + come(24, 136, 172, 28) + docu(82, 122, 56, 26, 'ORDENANZA', 7.6)),
    () => cieloC('#8ACDF4', '#EFF9FF', campoC() + arbo(34, 138, .8) + arbo(190, 138, .8) + D('M118 146V112M166 146V112', 0, '#5E6474', 3) + D0('M118 146V108H166V146M130 108V132M154 108V132M126 132H158', 0, '#5E6474', 3.4) + trj(76, 132, 1.12, { z: meda('#2F6FD4'), b: [[-13, 9], [20, 0]] }) + esco(142, 148, .7))]);
  tira('cdservmun', () => [
    escena('El camión de la basura', '#8ACDF4', '#EFF9FF', calle() + cam(150, 118, 1.2, '#2FAE6E') + obr(60, 86, 1.04, { z: chale() }) + D('M78 100h20l-3 20h-14Z', '#5E6474', OS, 1.4)),
    escena('Un semáforo y un bus', '#8ACDF4', '#EFF9FF', calle() + pist(100, 30) + D0('M50 118V40', 0, '#3A4050', 5) + D('M40 14H60V58H40Z', '#23202E', OS, 1.6) + C(50, 22, 5, '#E3323E') + C(50, 36, 5, '#F2B82A') + C(50, 50, 5, '#2FAE4E') + bus(150, 120, 1.16, '#2F6FD4', 'RUTA 4')),
    escena('Una inspectora revisa un puesto del mercado', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + pue(170, 118, .96, '#E3323E') + dam(54, 82, 1.08, { r: '#2F6FD4', b: [[-13, 9], [22, 0]] }) + docu(76, 50, 34, 40, 'ACTA', 9.6)),
    escena('Una vecina recibe su licencia', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + sen(54, 82, 1.08, { r: '#D9567E', z: mand('#fff'), b: [[-13, 9], [22, 0]] }) + docu(78, 36, 58, 60, 'LICENCIA', 11) + tien(150, 118, 78, 72, '#2FAE6E', 'BODEGA', 10))]);

  // ── Parte 8
  zz('cdfuerzas', 'Ejército, Marina y Fuerza Aérea, y una policía que atiende una denuncia', [
    () => cieloC('#8ACDF4', '#EFF9FF', D0('M4 104H216V174H4Z', '#4AA4E4') + barco(168, 114, .6) + D0('M4 138H216V174H4Z', '#C9B48A') + avioM(110, 62, .9) + mili(50, 132, 1.08) + mari(110, 132, 1.08) + per(168, 132, 1.08, { r: '#33507E', c: '#33507E', m: 'n', z: gorP('#33507E') })),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + D('M118 44H204V64H118Z', '#2E5A3A', OS, 1.5) + letC(161, 58.500, 'COMISARÍA', 11, '#fff') + abue(50, 130, 1.08, { m: 'o', b: [[-13, 9], [20, 0]] }) + poli(162, 122, 1.08, { b: [[-20, 0], [13, 9]] }) + conta(114, 164, 92, 32) + docu(110, 100, 30, 34, 'DENUNCIA', 5))]);
  tira('cdreglas', () => [
    escena('Un general sin propaganda', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + mili(70, 82, 1.1) + docu(126, 24, 86, 80, 'VOTA POR…', 11) + malE(169, 72, 18)),
    escena('Militares saludan al presidente', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + pres(58, 82, 1.1, { b: [[-13, 9], [14, -22]] }) + mili(130, 84, 1.04, { b: [[-14, -22], [13, 9]] }) + mari(170, 84, 1.04, { b: [[-14, -22], [13, 9]] }) + mili(210, 84, 1.04, { b: [[-14, -22], [13, 9]] })),
    escena('Una joven se inscribe de forma voluntaria', '#8ACDF4', '#EFF9FF', calle() + dam(56, 86, 1.08, { r: '#F2A02A', b: [[-13, 9], [22, 0]] }) + docu(78, 44, 50, 50, 'SERVICIO', 9.6) + mili(180, 78, 1.04) + come(136, 94, 88, 32))]);
  tira('cdriesgo', () => [
    escena('Una ingeniera señala una zona de huaicos', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + piz(98, 14, 126, 82, D('M104 90L140 34L166 62L186 40L218 90Z', '#B8A48A', OS, 1.4) + D0('M150 48Q160 70 148 90', 0, '#8A4A1E', 9) + C(148, 78, 15, 'none', st('#E3323E', 3)))  + dam(52, 82, 1.08, { r: '#fff', z: chale('#2F8FD4'), b: [[-13, 9], [24, -6]] })),
    escena('Rescatistas llevan carpas y ayuda', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#B8A48A', 46), '#C9B48A') + D('M136 116L176 62L218 116Z', '#2F8FD4', OS, 1.8) + D('M164 116L176 86L188 116Z', '#1E3A6E') + per(46, 86, 1.06, { r: '#E3323E', z: chale(), b: [[-13, 9], [20, 2]] }) + caf(80, 116, .8, '#D9A06A', '') + abue(114, 90, .94))]);
})();
