/* Láminas de Ciudadanía 08 «El Poder Judicial y los Órganos Constitucionales Autónomos». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, G, L, LAM, NE, OS, P, PT, T, abuo, andi, bala, bcr, bill, bril, calle, calleC, cama, camp, campo, casc, cedu, cel, chul, cieloC, come, cora, cto, cuar, dam, dni, docu, edP, escd, escena, espo, eti, fab, flec, glob, juez, lent, letC, ley, lupa, malE, male, mand, mar4, mazo, meda, mili, mone, obr, pala, pan, per, piz, poli, relo, sen, sier, sill, st, suP, temp, tien, tira, trj, urna, vb, zz } = window.MCCiu;
  const fisc = (x, y, k, q) => trj(x, y, k, { p: CA, ...(q || {}), z: lent + ((q || {}).z || '') });
  const rond = (x, y, k, q) => camp(x, y, k, { ...(q || {}) });
  // ── Parte 1
  tira('cdautono', () => [
    escena('Una funcionaria autónoma dice que no a una orden', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + trj(52, 82, 1.06, { m: 'n', b: [[-13, 9], [22, -6]] }) + malE(108, 58, 12) + dam(168, 82, 1.1, { r: '#33507E', m: 'n', b: [[-18, -16], [13, 9]] }) + escd(214, 66, 1, '#2F6FD4', cora(0, 0, .7))),
    escena('Trabajadores cuentan votos', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + urna(40, 122, 1.1) + dam(108, 78, 1.04, { r: '#2F6FD4' }) + per(164, 78, 1.04, { r: '#2F6FD4' }) + come(78, 94, 124, 30) + D('M96 84h20v10h-20ZM126 84h20v10h-20ZM156 84h20v10h-20Z', '#fff', OS, 1.2)),
    escena('Una auditora revisa cuentas', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + dam(58, 82, 1.08, { r: '#5E3A5E', z: lent, b: [[-13, 9], [22, 0]] }) + lupa(104, 74, 1) + docu(136, 26, 82, 78, 'CUENTAS', 12) + mone(196, 84, 11))]);
  LAM.cdgobjud = N => vb(300, '#8ACDF4', '#F3FAFF', 'cdgj', D0('M0 236H440V300H0Z', '#C9C4B8') + D0('M0 236H440', 0, '#F2EEE2', 3) + temp(220, 236, 1.7, 'JUSTICIA', 12) + juez(220, 246, 1.24, { l: 1, p: '#A8ACB8' }) + [26, 60, 94].map((x, i) => juez(x, 246, .9, { l: i % 2, p: [NE, CA, '#A8ACB8'][i] })).join('') + D('M330 252H430V262H330Z', '#A8683A', OS, 1.5) + [350, 382, 412].map((x, i) => [trj, dam, trj][i](x, 232, .84)).join('') + D('M326 252H434V262H326Z', '#A8683A', OS, 1.5) + docu(368, 232, 26, 24, '', 6) + L(N, 0, 220, 44, null) + L(N, 1, 62, 184, null) + L(N, 2, 356, 176, null), 'Gobierno del Poder Judicial: presidente, Sala Plena y Consejo Ejecutivo');

  // ── Parte 2
  zz('cdprinjus', 'Una jueza independiente, un acusado con defensora, un caso que sube de instancia y una sentencia motivada', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + juez(146, 120, 1.12, { l: 1, p: CA, m: 'n', b: [[-18, -14], [13, 9]] }) + come(104, 138, 88, 26) + trj(42, 130, 1.06, { m: 'n', b: [[-13, 9], [14, -20]] }) + cel(56, 104, .8) + malE(90, 86, 13)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + per(60, 130, 1.1, { r: '#F2A02A', m: 'o' }) + dam(104, 130, 1.1, { r: '#23202E', b: [[-13, 9], [20, -10]] }) + male(132, 164, .7) + glob(98, 42, 86, 26, 'soy su defensa', -1, 11) + juez(184, 126, .98)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + D('M14 156H74V132H124V108H206V170H14Z', '#A89AC4', OS, 1.8) + juez(44, 122, .92) + juez(100, 98, .92, { l: 1, p: CA }) + juez(166, 74, .92, { p: '#A8ACB8' }) + docu(66, 100, 20, 24, '', 5) + D0('M64 88L78 72M78 72l-8 1M78 72l0 8', 0, '#E3323E', 3.4)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + docu(96, 44, 106, 98, 'SENTENCIA', 14) + T(150, 88, 'porque…', 14, '#C9202C') + juez(50, 128, 1.16, { b: [[-13, 9], [22, -2]] }))]);
  tira('cdrerere', () => [
    escena('Un interno aprende carpintería', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + per(74, 80, 1.08, { r: '#F2A02A', b: [[-13, 9], [20, 4]] }) + come(56, 96, 118, 28) + sier(116, 88, .9) + D('M130 88h36v8h-36Z', '#D9A06A', OS, 1.2) + abuo(204, 82, 1, { b: [[-22, 2], [12, 9]] })),
    escena('Un interno conversa con una psicóloga', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + sill(66, 122, 1) + per(66, 82, 1.06, { r: '#F2A02A' }) + sill(170, 122, 1) + dam(170, 82, 1.06, { r: '#fff', z: lent, b: [[-20, 2], [13, 9]] }) + glob(82, 12, 74, 24, 'te escucho', 1, 11)),
    escena('Un hombre libre consigue trabajo', '#8ACDF4', '#EFF9FF', calle() + tien(120, 108, 100, 84, '#8A5AB4', 'MUEBLES', 12) + per(62, 86, 1.08, { r: '#2FAE6E', z: mand('#F2D27A'), b: [[-13, 9], [18, -14]] }))]);

  // ── Parte 3
  LAM.cdescalera = N => { const g = (i, c, h) => { const x = 62 + i * 75, y = 300 - i * 50; return D(`M${x} 322V${y}h75V322Z`, c, OS, 1.8) + G(`translate(${x + 37} ${y})`, h); };
    return vb(360, '#E4EEF8', '#F7FAFD', 'cdes', g(0, '#C9DDF4', D('M-30 0V-24L0 -40L30 -24V0Z', '#E4C89A', OS, 1.5) + chul(0, -30, .8)) + g(1, '#A8C8EC', D('M-30 0V-36H30V0Z', '#F2D27A', OS, 1.5) + dam(0, -30, .8, { r: '#23202E' })) + g(2, '#86B2E2', D('M-32 0V-44H32V0Z', '#F4F8FC', OS, 1.5) + juez(0, -30, .82)) + g(3, '#6298D4', [-22, 0, 22].map((x, j) => juez(x, -28, .72, { l: j % 2, p: [NE, CA, NE][j] })).join('')) + g(4, '#3E7CC4', [-28, -14, 14, 28, 0].map((x, j) => juez(x, -26, .7, { l: j % 2, p: [NE, CA, NE, '#D4D8E0', '#A8ACB8'][j] })).join('')) + D('M0 322H440V360H0Z', '#B98A5E') +
      L(N, 0, 290, 48, null) + L(N, 1, 212, 98, null) + L(N, 2, 116, 148, null) + L(N, 3, 76, 196, null) + L(N, 4, 99, 342, null), 'Jerarquía de los jueces como una escalera de cinco peldaños'); };
  tira('cdfueros', () => [
    escena('Un tribunal militar', '#D9E4C8', '#F6F9EE', cuar('#CBD8B4') + [44, 84, 124].map(x => mili(x, 76, 1)).join('') + come(20, 92, 130, 32) + mazo(84, 82, .6) + poli(198, 84, 1.04, { m: 'o' })),
    escena('Un árbitro entre dos empresas', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + trj(44, 80, 1.02, { m: 'n', b: [[-13, 9], [18, 0]] }) + dam(196, 80, 1.02, { r: '#33507E', m: 'n', b: [[-18, 0], [13, 9]] }) + abuo(120, 72, 1.06, { r: '#5E3A5E' }) + come(60, 92, 120, 32) + docu(102, 70, 36, 28, 'CONTRATO', 6)),
    escena('Una asamblea de ronderos', '#8ACDF4', '#EFF9FF', campo() + rond(36, 86, 1) + D0('M52 118V60', 0, '#7A4A20', 4) + chul(84, 88, 1) + andi(168, 88, 1, { m: 'n' }) + rond(212, 86, 1) + D('M108 92h36v18h-36Z', '#C9A86A', OS, 1.4) + docu(114, 72, 24, 26, 'ACTA', 7.4))]);

  // ── Parte 4
  zz('cdjnj', 'Una jueza gana un concurso, otro es evaluado y uno es destituido', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + docu(26, 46, 62, 60, 'PUNTAJE', 10.5) + T(57, 86, '92', 22, '#2FAE4E') + juez(136, 128, 1.16, { l: 1, p: CA, m: 'o', b: [[-18, -16], [18, -16]] }) + bril(184, 74, 11)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + juez(48, 130, 1.08) + dam(164, 122, 1.04, { r: '#33507E', z: lent }) + come(118, 138, 92, 26) + docu(136, 108, 30, 30, '', 6) + eti(110, 58, 'cada 7 años', '#FFE45A', 84) + relo(100, 98, .8)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + temp(58, 146, .82, 'CORTE', 14) + juez(132, 130, 1.1, { m: 't' }) + flec(156, 96, 0, 36, '#E3323E') + male(172, 166, .8))]);
  tira('cdjefes', () => [
    escena('El jefe de la ONPE', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + eti(60, 20, 'ONPE', '#FFE45A', 52) + trj(60, 82, 1.1, { p: '#A8ACB8', b: [[-13, 9], [22, -4]] }) + urna(136, 122, 1.2) + cedu(200, 68, 1.4)),
    escena('La jefa del RENIEC', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + eti(60, 20, 'RENIEC', '#FFE45A', 62) + dam(60, 82, 1.1, { r: '#33507E', b: [[-13, 9], [22, -4]] }) + dni(156, 64, 2.4))]);

  // ── Parte 5
  zz('cdfisdef', 'Una fiscal en la escena del delito y el defensor en un hospital', [
    () => cieloC('#A8B8D4', '#E4EAF4', calleC(0, '#8A92A4') + dam(56, 132, 1.12, { r: '#23202E', z: lent, b: [[-13, 9], [22, 2]] }) + lupa(94, 124, .9) + poli(180, 132, 1.08, { b: [[-18, 0], [13, 9]] }) + D0('M4 158L216 150', 0, '#FFD21A', 7) + D0('M20 157l8 0M50 156l8 0M80 155l8 0M110 154l8 0M140 153l8 0M170 152l8 0M200 150.500l8 0', 0, '#1B1426', 7) + D('M120 146h16v-12l-8 -6l-8 6Z', '#FFE45A', OS, 1.3) + T(128, 144, '1', 10, '#1B1426')),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + eti(154, 50, 'HOSPITAL', '#fff', 78) + cama(164, 160, .9, P(-29, -32, .7, C(0, 0, 11, PT, st(OS, 1.6)) + D0('M-5 -1h3M2 -1h3M-3 5q3 -3 6 0', 0, OS, 1.6))) + trj(56, 130, 1.12, { p: '#A8ACB8', b: [[-13, 9], [22, -2]] }) + docu(80, 78, 42, 48, 'INFORME', 8.4))]);
  tira('cddefenso', () => [
    escena('Una vecina cuenta su queja', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + D('M122 10H232V30H122Z', '#C9202C', OS, 1.5) + letC(177, 24.500, 'DEFENSORÍA', 12, '#fff') + andi(52, 84, 1.06, { m: 't', b: [[-13, 9], [22, 0]] }) + come(96, 98, 60, 26) + dam(190, 80, 1.06, { r: '#33507E', b: [[-20, 2], [13, 9]] }) + docu(112, 70, 30, 30, 'QUEJA', 7)),
    escena('Un mediador entre una comunidad y una mina', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#B8A48A', 56)) + chul(30, 88, 1) + andi(68, 88, 1, { b: [[-13, 9], [18, 2]] }) + trj(120, 84, 1.06, { p: '#A8ACB8', b: [[-20, -2], [20, -2]] }) + obr(174, 88, 1, { b: [[-18, 2], [13, 9]] }) + trj(212, 88, 1)),
    escena('La Defensoría presenta una demanda ante el Tribunal', '#8ACDF4', '#EFF9FF', calle() + temp(164, 106, 1, 'TRIBUNAL', 13) + dam(52, 86, 1.1, { r: '#C9202C', b: [[-13, 9], [22, 0]] }) + docu(76, 46, 40, 46, 'DEMANDA', 7.6))]);

  // ── Parte 6
  tira('cdgarante', () => [
    escena('Un magistrado explica un artículo', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(64, 82, 1.1, { b: [[-13, 9], [22, -6]] }) + piz(112, 14, 112, 74, T(168, 38, 'Artículo 2', 15, '#C9202C') + D0('M124 52h88M124 64h88M124 76h56', 0, '#5E6A84', 3))),
    escena('Una ley sale por la puerta', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + juez(52, 82, 1.08, { l: 1, p: CA, b: [[-13, 9], [22, -2]] }) + ley(118, 72, 1.1, 'LEY', '#8E1420') + flec(142, 72, 0, 30, '#E3323E') + D('M182 22H226V120H182Z', '#7A4A20', OS, 1.8) + C(192, 74, 3, '#F2B82A')),
    escena('Una trabajadora vuelve a su puesto', '#8ACDF4', '#EFF9FF', calle() + fab(172, 106, .86, '#A86A5A') + dam(62, 86, 1.1, { r: '#F2A02A', b: [[-16, -16], [16, -16]], z: E(0, 5, 10.5, 9.5, '#F2A02A', st(OS, 1.3)) }) + flec(98, 82, 0, 24, '#2FAE4E')),
    escena('Un magistrado entre el Congreso y el Ejecutivo', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + casc(44, 106, .92, 'CONGRESO', '#F2D27A') + pala(196, 106, .6) + juez(120, 82, 1.08, { b: [[-20, -6], [20, -6]] }))]);

  // ── Parte 7
  zz('cdecono', 'Una auditora en una obra, billetes del Banco Central y una financiera cerrada', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + D('M112 142V84H200V142Z', '#D9A06A', OS, 1.8) + D0('M112 104H200M112 124H200M140 84V142M172 84V142', 0, '#8A5230', 1.8) + D0('M112 84V62M140 84V66M172 84V60M200 84V64', 0, '#5E6474', 3) + dam(52, 132, 1.12, { r: '#33507E', z: lent, b: [[-13, 9], [22, 0]] }) + lupa(92, 122, .9) + eti(156, 50, 'S/ 8 000 000', '#FFE45A', 86)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + bcr(76, 144, .98) + bill(168, 88, 1.3) + bill(176, 116, 1.3, '#4AB4F0') + mone(152, 146, 14)),
    () => cieloC('#E8DCF6', '#FAF6FE', calleC() + edP(18, 142, 96, 84, '#F2D27A', 'CRÉDITO YA', 11) + D0('M22 98L110 140M22 140L110 98', 0, '#E3323E', 5) + trj(152, 132, 1.1, { m: 'n', b: [[-20, -4], [13, 9]] }) + escd(192, 84, .9, '#2F6FD4', T(0, 6, 'S/', 14, '#1B1426')))]);
  tira('cdbcrno', () => [
    escena('Un ministro pide dinero y se lo niegan', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + trj(48, 82, 1.06, { m: 'o', b: [[-13, 9], [22, 0]] }) + mone(92, 70, 12) + malE(92, 70, 9) + bcr(174, 106, .86)),
    escena('Una carretilla de billetes para un pan', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + sen(40, 82, 1.06, { m: 't', b: [[-13, 9], [22, 4]] }) + D('M74 84H134L124 106H84Z', '#8A92A8', OS, 1.7) + C(104, 112, 8, '#5E6474', st(OS, 1.6)) + D0('M74 86L58 80', 0, '#7A4A20', 4) + bill(92, 78, .8) + bill(116, 78, .8) + bill(104, 68, .8) + flec(144, 84, 0, 22, '#E3323E') + pan(200, 84, 1.6)),
    escena('Un aval rechazado', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(50, 82, 1.06, { z: meda('#2FAE4E'), m: 'o', b: [[-13, 9], [22, 0]] }) + docu(92, 28, 76, 74, 'GARANTÍA', 11) + malE(130, 70, 16) + dam(202, 82, 1.06, { r: '#33507E', m: 'n', b: [[-20, -4], [13, 9]] }))]);

  // ── Parte 8
  LAM.cddiez = N => vb(345, '#E4EEF8', '#F7FAFD', 'cddz', mar4(N, [[8, 24, '#FFE9C0'], [236, 24, '#FFD9D0'], [8, 188, '#DDF2DC'], [236, 188, '#E8DCF6']],
    G('translate(8 24)', suP('#B98A5E') + juez(44, 82, .98, { l: 1, p: CA }) + fisc(94, 82, .98) + bala(152, 116, .92)) +
    G('translate(236 24)', suP('#B98A5E') + dam(58, 82, 1, { r: '#C9202C', b: [[-13, 9], [20, 0]] }) + andi(136, 84, 1) + cora(97, 56, .9)) +
    G('translate(8 188)', suP() + bcr(66, 100, .72) + mone(126, 92, 12) + lupa(160, 78, .84)) +
    G('translate(236 188)', suP('#B98A5E') + urna(62, 114, 1.04) + dni(136, 70, 1.5)) +
    L(N, 0, 106, 22, null) + L(N, 1, 334, 22, null) + L(N, 2, 106, 186, null) + L(N, 3, 334, 186, null)), 'Los organismos autónomos según lo que cuidan');
  tira('cdtrucos', () => [
    escena('Un juez con su mazo', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(80, 74, 1.1) + come(36, 92, 96, 32) + mazo(108, 80, .7) + espo(186, 66, 1.6)),
    escena('Una fiscal con un expediente', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + dam(72, 82, 1.1, { r: '#23202E', z: lent, b: [[-13, 9], [22, -4]] }) + docu(110, 26, 82, 78, 'ACUSACIÓN', 11) + lupa(200, 86, .8)),
    escena('El defensor recomienda', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(70, 82, 1.1, { p: '#A8ACB8', b: [[-13, 9], [18, -14]] }) + glob(92, 16, 118, 30, 'recomiendo reparar', -1, 11.5) + andi(188, 88, 1)),
    escena('Una contralora ante una obra', '#8ACDF4', '#EFF9FF', calle() + D('M124 108V56H222V108Z', '#D9A06A', OS, 1.8) + D0('M124 74H222M124 92H222M156 56V108M190 56V108', 0, '#8A5230', 1.8) + dam(56, 86, 1.1, { r: '#33507E', z: lent, b: [[-13, 9], [22, 0]] }) + lupa(98, 80, .9) + mone(172, 40, 11))]);
  // ── Ejemplos resueltos con dibujo por pasos (piezas EJ de teoria-laminas.js)
  const { cbar } = window.MCEco;
  const { CE, YA, VE, GR, tx, capa, late, pas, fle, guia, cua } = window.MCLamKit.EJ;
  LAM.ejjuicio = () => { const gra = (x, y, w, c) => D(`M${x} ${y}h${w}V212h${-w}Z`, c, '#8FA3D9', 1.2).replace('<path', '<path data-papel="#E6ECFA"'), hu1 = (x, y) => tx(x, y, '?', 22, '#8FA3D9'); return cua(gra(6, 172, 102, '#26306A') + gra(108, 136, 102, '#303C7E') + gra(210, 100, 104, '#3A4892') + hu1(57, 160) + hu1(159, 124) + hu1(262, 88) +
    cbar(50, 60, 40, 38) + per(28, 38, .6, { r: '#2F6FD4', b: [[-13, 6], [16, -6]] }) + per(112, 38, .6, { r: '#F2801E', b: [[-16, -6], [13, 6]] }) + tx(70, 78, 'pelean una casa', 11.5, '#fff') +
    capa(1, temp(57, 168, .72, 'JUZGADO', 13) + tx(57, 192, '1.ª instancia', 12.5, CE) + tx(57, 207, 'juzgado civil', 11, '#fff')) +
    capa(2, temp(159, 132, .72, 'SUPERIOR', 13, '#F6E2B0') + tx(159, 158, 'apelación', 12.5, YA) + tx(159, 173, 'Corte Superior', 11, '#fff') + tx(159, 187, 'de Huaura', 11, '#fff') + fle(96, 100, 112, 84, YA, 3)) +
    capa(3, temp(262, 96, .72, 'SUPREMA', 13, '#D8F0C0') + tx(262, 122, 'casación', 12.5, VE) + tx(262, 137, 'Corte Suprema', 11, '#fff') + tx(262, 151, 'solo casos de ley', 11, '#fff') + fle(198, 62, 214, 46, VE, 3)) +
    capa(4, late(D0('M214 22H312V98H214Z', 'none', VE, 2.4)) + pas(262, 188, 'revisa la ley', VE, 11)), 'Un juicio sube del juzgado a la Corte Superior y a la Suprema', 320, 214); };
})();
