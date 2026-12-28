/* Láminas de Ciudadanía 04 «Constitución Política del Perú». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, G, L, LAM, NE, OS, P, T, abuo, afro, amaz, andi, arbo, bala, band, bien, calle, calleC, campo, cand, casc, cbar, chul, cieloC, come, cong, cons, conta, cora, cto, cuar, dam, docu, edP, escd, escena, esco, eti, fil, flec, hemi, juez, lent, letC, ley, libA, mand, mapP, mazo, meda, mega, mone, n1, pala, per, piz, pres, relo, reyI, sen, st, temp, tien, tira, trj, urna, vb, zz } = window.MCCiu;
  const conA = (x, y, k, t) => P(x, y, k, D('M-34 -20Q-16 -28 0 -18Q16 -28 34 -20V22Q16 14 0 24Q-16 14 -34 22Z', '#FFFDF4', OS, 1.8) + D0('M0 -18V24', 0, '#A88A5A', 1.6) + fil(4, i => D0(`M-28 ${-11 + i * 8}q11 -5 22 0M6 ${-11 + i * 8}q11 -5 22 0`, 0, '#A8AEC0', 1.5)).replace(/undefined/g, '') + (t ? T(0, -30, t, 11, '#8E1420') : ''));   // Constitución abierta
  const pueb = (y, k) => andi(30, y, k) + per(62, y, k, { r: '#2F6FD4' }) + amaz(94, y, k) + dam(126, y, k, { r: '#8A5AB4' }) + afro(158, y, k) + chul(190, y, k);
  const ano = (x, y, t) => D(`M${x - 27} ${y - 13}h54v24h-54Z`, '#C9202C', OS, 1.6) + letC(x, y + 5, t, 16, '#fff');
  const cab19 = (x, y, k, q) => trj(x, y, k, { ...(q || {}), z: D('M-15 -33H15V-30H-15Z', '#23202E', OS, 1.2) + D('M-10 -33L-11 -52H11L10 -33Z', '#23202E', OS, 1.3) + D0('M-10.500 -37H10.500', 0, '#8E1420', 2.4) + D0('M-10 -22v7M10 -22v7', 0, NE, 3) + D('M-5 -13Q0 -7 5 -13L3 -5H-3Z', '#fff', OS, .9) + ((q || {}).z || '') });   // caballero del siglo XIX
  // ── Parte 1
  tira('cdfincon', () => [
    escena('Una joven protegida por la Constitución', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + cons(74, 66, 1.7) + dam(162, 82, 1.1, { r: '#2FAE6E', b: [[-18, -18], [18, -18]] }) + cora(204, 40, 1)),
    escena('Tres poderes repartidos', '#8ACDF4', '#EFF9FF', calle() + pala(48, 104, .58) + casc(120, 104, .82, 'CONGRESO', '#F2D27A') + temp(196, 104, .62, 'JUSTICIA', 13)),
    escena('Un presidente se detiene ante un límite', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + pres(62, 82, 1.08, { m: 'o', b: [[-13, 9], [22, -6]] }) + D0('M112 20V118', 0, '#E3323E', 5, ' stroke-dasharray="9 6"') + docu(136, 34, 78, 62, 'EL DIARIO', 11) + cons(210, 98, .62))]);
  zz('cdconstit', 'Una asamblea escribe una Constitución nueva y el Congreso cambia una parte', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + G('translate(4 12)', pueb(96, .92)) + come(38, 138, 144, 28) + conA(110, 126, .86) + eti(110, 48, 'NUEVA', '#D9F5B8', 54)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + conA(82, 96, 1.5) + D0('M58 90h34M58 102h34', 0, '#E3323E', 3) + cong(174, 130, 1.12, { b: [[-22, -4], [13, 9]] }) + D0('M150 122L124 100', 0, '#2F6FD4', 4) + D0('M124 100l-5 -5l2 7Z', '#FFE4B8', OS, 1))]);

  // ── Parte 2
  zz('cdclacon', 'Clases de Constitución según forma, reforma, extensión y origen', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + cons(56, 104, 1.5) + D0('M108 44V140', 0, '#8A92A8', 2, ' stroke-dasharray="6 5"') + docu(122, 56, 30, 36, 'LEY', 8) + docu(160, 68, 30, 36, '1689', 8) + docu(134, 102, 30, 36, 'USOS', 8) + docu(174, 106, 30, 36, '1215', 8)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + cons(60, 100, 1.4) + cand(60, 116, 1.1) + D0('M110 44V140', 0, '#8A92A8', 2, ' stroke-dasharray="6 5"') + ley(162, 96, 1.4) + D0('M140 84q22 -24 44 0M184 84l1 -11M184 84l-11 -2', 0, '#2FAE4E', 4)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + P(66, 112, 1, D('M-34 -34H26Q34 -34 34 -26V30H-26Q-34 30 -34 22Z', '#C9202C', OS, 2) + D0('M-28 24H34', 0, '#FFF6DC', 9) + letC(0, 0, '206', 22, '#FFE9A0')) + P(158, 130, 1, D('M-28 -14H24V12H-28Z', '#2F4A8E', OS, 1.8) + D0('M-24 8H24', 0, '#FFF6DC', 3) + letC(-1, 2, '7', 16, '#FFE9A0')) + T(66, 58, 'Perú', 13, '#1B1426') + T(158, 100, 'EE. UU.', 13, '#1B1426')),
    () => cieloC('#8ACDF4', '#EFF9FF', cto('#CFE4F4') + reyI(40, 128, 1.02, { b: [[-13, 9], [18, 0]] }) + conA(76, 104, .5) + D0('M106 44V140', 0, '#8A92A8', 2, ' stroke-dasharray="6 5"') + urna(160, 160, 1.05) + dam(130, 134, .96, { r: '#2FAE6E' }) + chul(192, 134, .96))]);
  LAM.cdpartes = N => vb(300, '#E4EEF8', '#F7FAFD', 'cdpt', D0('M0 244H440V300H0Z', '#B98A5E') + D0('M0 244H440', 0, '#7A4A20', 3) + D('M36 64Q128 40 220 66Q312 40 404 64V226Q312 204 220 230Q128 204 36 226Z', '#C9202C', OS, 2.4) + D('M46 58Q132 38 220 62V218Q132 194 46 216Z', '#FFFDF4', OS, 1.8) + D('M394 58Q308 38 220 62V218Q308 194 394 216Z', '#FFFDF4', OS, 1.8) + D0('M220 62V218', 0, '#A88A5A', 2) +
    andi(84, 150, 1) + esco(126, 156, .84) + afro(166, 150, 1) + cora(126, 92, 1.1) + pala(276, 182, .54) + temp(354, 182, .5, 'JUSTICIA', 14) + urna(312, 206, .5) + L(N, 0, 126, 26, null) + L(N, 1, 312, 26, null), 'Una Constitución abierta: derechos de las personas a un lado y poderes del Estado al otro');

  // ── Parte 3
  tira('cdtrescon', () => [
    escena('El Congreso de 1823 jura la primera Constitución', '#8ACDF4', '#EFF9FF', calle(FO.ciu(98, '#E4C89A', 'eur')) + ano(120, 26, '1823') + cab19(66, 84, 1.06, { r: '#2F4A8E', b: [[-13, 9], [20, -4]] }) + conA(120, 72, .86) + cab19(176, 84, 1.06, { r: '#5E3A2E', b: [[-20, -4], [13, 9]] })),
    escena('La Constitución de 1860, la más duradera', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + ano(120, 26, '1860') + cab19(52, 84, 1.08, { r: '#23202E', p: CA, z: D0('M-9 -11L9 11', 0, '#D9202C', 6) + D0('M-9 -11L9 11', 0, '#fff', 2) }) + cons(122, 82, 1.3) + relo(188, 74, 1.4)),
    escena('Una mujer andina vota por primera vez', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + ano(120, 24, '1979') + andi(70, 84, 1.08, { b: [[-13, 9], [22, -4]] }) + urna(120, 122, 1.2) + chul(178, 84, 1.06))]);

  // ── Parte 4
  zz('cddoscon', 'Haya de la Torre firma la Constitución de 1979 y un ciudadano vota en el referéndum de 1993', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + ano(110, 52, '1979') + abuo(104, 112, 1.1, { r: '#33507E', b: [[-13, 9], [16, 6]] }) + come(38, 132, 144, 34) + conA(146, 122, .68) + trj(34, 124, .9) + dam(186, 124, .9, { r: '#8A5AB4' })),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + ano(110, 52, '1993') + per(54, 130, 1.12, { r: '#F2A02A', b: [[-13, 9], [22, -2]] }) + urna(112, 166, 1.3) + docu(148, 78, 52, 58, 'CÉDULA', 9.6) + eti(162, 112, 'SÍ', '#D9F5B8', 22) + eti(187, 112, 'NO', '#FFD0C8', 24))]);
  tira('cdnuevo', () => [
    escena('La defensora del Pueblo escucha a una vecina', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + D('M118 12H230V32H118Z', '#C9202C', OS, 1.5) + letC(174, 26.500, 'DEFENSORÍA', 12, '#fff') + trj(186, 80, 1.04, { p: CA, b: [[-20, 2], [13, 9]] }) + andi(60, 82, 1.08, { b: [[-13, 9], [22, 0]] }) + come(110, 96, 60, 28)),
    escena('Vecinos llevan firmas para sacar a un alcalde', '#8ACDF4', '#EFF9FF', calle() + casc(176, 104, 1.1, 'MUNICIPIO', '#F2D27A') + trj(196, 92, .92, { m: 't', z: meda('#2F6FD4') }) + per(36, 88, .98, { r: '#E3323E' }) + dam(76, 88, .98, { r: '#2FAE6E', b: [[-13, 9], [22, 0]] }) + docu(98, 58, 40, 44, 'FIRMAS', 8.6)),
    escena('Un joven recibe la información que pidió', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + per(62, 82, 1.08, { r: '#2F6FD4', b: [[-13, 9], [22, -2]] }) + docu(86, 40, 46, 54, 'GASTOS', 10) + conta(144, 126, 88, 36, '#8A9AC4') + dam(190, 82, .96, { r: '#8A5AB4', b: [[-22, 0], [13, 9]] }) + bien(136, 96, 9))]);
  LAM.cdbicam = N => vb(262, '#8ACDF4', '#F3FAFF', 'cdbi', D0('M0 210H440V262H0Z', '#C9C4B8') + D0('M0 210H440', 0, '#F2EEE2', 3) +
    P(116, 210, 1, D('M-96 -132H96V0H-96Z', '#F0E2C4', '#6E5A38', 2) + D('M-104 -132L0 -166L104 -132Z', '#E4D2AA', '#6E5A38', 2) + D('M-84 -118H84V-8H-84Z', '#8A4A2A', OS, 1.6) + hemi(0, -22, 116, 3)) +
    P(324, 210, 1, D('M-96 -132H96V0H-96Z', '#F0E2C4', '#6E5A38', 2) + D('M-104 -132L0 -166L104 -132Z', '#E4D2AA', '#6E5A38', 2) + D('M-84 -118H84V-8H-84Z', '#8A4A2A', OS, 1.6) + hemi(0, -18, 156, 6)) + letC(116, 118, '60', 26, '#FFE9A0') + letC(324, 112, '130', 20, '#FFE9A0') + L(N, 0, 116, 26, null) + L(N, 1, 324, 26, null), 'Las dos cámaras del Congreso: el Senado con 60 y Diputados con 130');

  // ── Parte 5
  LAM.cdtitulos = N => { const m = (i, c, h) => { const x = 10 + (i % 3) * 144, y = 24 + Math.floor(i / 3) * 142; return D(`M${x} ${y}h132v108h-132Z`, c, OS, 1.8) + D0(`M${x + 1} ${y + 84}h130v23h-130Z`, '#C9B48A') + G(`translate(${x} ${y})`, h) + L(N, i, x + 66, y - 2, null); };
    return vb(300, '#E4EEF8', '#F7FAFD', 'cdtt', m(0, '#FFE4B8', dam(44, 66, .86, { r: '#2FAE6E' }) + per(86, 66, .86, { r: '#2F6FD4' })) + m(1, '#CFE6FA', mapP(48, 56, .74) + band(94, 74, .62)) + m(2, '#DDF2DC', tien(20, 90, 60, 54, '#2FAE6E', 'BODEGA', 9) + mone(104, 78, 12)) + m(3, '#E8DCF6', pala(66, 90, .72)) + m(4, '#FFD9D0', escd(66, 56, 1.2, '#2F6FD4', cora(0, 0, 1))) + m(5, '#FFF2C0', conA(58, 60, 1) + D0('M96 82L76 60', 0, '#C9202C', 5)), 'Los seis títulos de la Constitución de 1993'); };
  tira('cdarticu', () => [
    escena('Una niña en el centro de todo', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + C(120, 62, 46, '#FFF2B8', st('#F2B82A', 3)) + esco(120, 78, 1.1, { l: 1, b: [[-18, -16], [18, -16]] }) + T(36, 66, 'Art. 1', 18, '#8E1420') + cora(204, 62, 1.3)),
    escena('Personas que ejercen sus derechos', '#8ACDF4', '#EFF9FF', calle() + eti(40, 24, 'Art. 2', '#FFE45A', 54) + mega(82, 72, .9) + dam(58, 86, 1.02, { r: '#D9567E', b: [[-13, 9], [16, -4]] }) + abuo(116, 86, 1.02) + D0('M133 90V120', 0, '#6E4424', 3.4) + afro(162, 86, 1.02) + libA(186, 92, .6) + andi(212, 88, .98)),
    escena('El mapa y la bandera del Perú', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + mapP(88, 62, .98) + band(154, 100, 1.4) + eti(36, 24, 'Art. 43', '#FFE45A', 58))]);

  // ── Parte 6
  LAM.cdpiramide = N => { const n = (a, b, y1, y2, c) => { const f = y => (y - 26) * .72; return D(`M${n1(220 - f(y1))} ${y1}H${n1(220 + f(y1))}L${n1(220 + f(y2))} ${y2}H${n1(220 - f(y2))}Z`, c, OS, 2); };
    return vb(340, '#E4EEF8', '#F7FAFD', 'cdpi', E(220, 318, 200, 10, 'rgba(20,20,40,.18)') + n(0, 0, 26, 118, '#C9202C') + n(0, 0, 122, 184, '#F2B82A') + n(0, 0, 188, 246, '#2F8FD4') + n(0, 0, 250, 312, '#2FAE6E') + cons(220, 84, .82) + ley(158, 158, .7) + docu(190, 142, 32, 34, 'D. LEG.', 7) + docu(228, 142, 32, 34, 'TRATADO', 6.4) + docu(266, 142, 32, 34, 'ORD.', 8) + pres(164, 214, .5) + docu(182, 204, 36, 34, 'D. S.', 10) + docu(224, 204, 36, 34, 'D. S.', 10) + trj(292, 214, .52) + [90, 136, 182, 228, 274, 320].map((x, i) => docu(x - 6, 268, 36, 34, 'R. ' + 'SMDSMD'[i] + '.', 9)).join('') + D0('M414 300V60M414 60l-7 12M414 60l7 12', 0, '#5E6A84', 3.4) + T(398, 48, 'más fuerza', 12, '#33507E') + L(N, 0, 96, 70, null) + L(N, 1, 74, 146, null) + L(N, 2, 72, 196, null) + L(N, 3, 58, 250, null), 'Pirámide de normas: Constitución, leyes, decretos supremos y resoluciones'); };
  tira('cdchoque', () => [
    escena('Una ley pesa más que un decreto', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + bala(120, 124, 1.5, -10) + ley(78, 60, .8) + docu(148, 40, 30, 32, 'D. S.', 8) + juez(28, 84, .96) + bien(78, 28, 8)),
    escena('Una profesora con la ley del maestro', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + piz(136, 14, 88, 50, T(180, 45, 'a, e, i, o, u', 13, '#2F6FD4')) + dam(58, 82, 1.08, { r: '#2FAE6E', z: lent, b: [[-13, 9], [22, 0]] }) + docu(82, 44, 46, 52, 'MAESTRO', 8.6) + esco(182, 94, .8, { l: 1 })),
    escena('Una ley nueva reemplaza a una antigua', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + docu(34, 34, 58, 68, '2010', 13, 1) + D0('M34 34L92 102', 0, '#E3323E', 4) + flec(104, 66, 0, 34, '#2FAE4E') + docu(150, 34, 58, 68, '2025', 13) + bien(208, 100, 10))]);

  // ── Parte 7
  zz('cdreforma', 'El pueblo ratifica en las urnas y dos votaciones seguidas en el Congreso', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + casc(54, 142, 1.02, 'CONGRESO', '#F2D27A') + flec(100, 112, 0, 22, '#2FAE4E') + urna(160, 164, 1.2) + dam(130, 136, .92, { r: '#D9567E' }) + per(194, 136, .92, { r: '#2FAE6E' })),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + hemi(58, 136, 92, 4) + hemi(162, 136, 92, 4) + eti(58, 58, '1.ª vez', '#FFE45A', 52) + eti(162, 58, '2.ª vez', '#FFE45A', 52) + bien(58, 78, 9) + bien(162, 78, 9) + flec(110, 74, 0, 24, '#2F6FD4') + conA(110, 158, .5))]);
  tira('cdinicia', () => [
    escena('El presidente y sus ministros en una mesa', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + band(24, 60, .7) + trj(66, 78, .96, { p: CA }) + pres(120, 74, 1.02) + trj(174, 78, .96) + come(30, 94, 180, 32) + conA(120, 90, .5)),
    escena('Una diputada presenta un proyecto', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + hemi(170, 104, 124, 4) + cong(48, 82, 1.08, { p: CA, b: [[-13, 9], [22, -2]] }) + docu(70, 44, 42, 46, 'PROYECTO', 7.4)),
    escena('Ciudadanos firman una propuesta', '#8ACDF4', '#EFF9FF', calle() + come(82, 92, 84, 30) + docu(98, 48, 52, 42, '0,3 %', 13) + andi(54, 88, 1, { b: [[-13, 9], [24, 2]] }) + per(194, 86, 1, { r: '#2F6FD4', b: [[-24, 2], [13, 9]] }) + esco(20, 98, .7) + dam(224, 90, .88, { r: '#F2A02A' }))]);

  // ── Parte 8
  zz('cdcontrol', 'Un juez no aplica una ley en un caso y el Tribunal la expulsa para todos', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + juez(64, 118, 1.1, { b: [[-13, 9], [22, -4]] }) + come(18, 138, 92, 28) + mazo(40, 128, .7) + docu(92, 74, 40, 48, 'CASO', 10) + ley(172, 92, 1.1, 'LEY', '#8E1420') + eti(172, 134, 'sigue', '#FFE45A', 44)),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + temp(78, 142, 1.06, 'TRIBUNAL', 13) + flec(142, 98, 0, 18, '#E3323E') + ley(184, 92, 1.1, 'LEY', '#8E1420') + D0('M162 66L206 118M206 66L162 118', 0, '#E3323E', 5) + eti(178, 136, 'para todos', '#FFD0C8', 72))]);
  tira('cdregeco', () => [
    escena('Una señora abre su bodega', '#8ACDF4', '#EFF9FF', calle() + tien(92, 110, 126, 88, '#2FAE6E', 'BODEGA', 13) + sen(54, 86, 1.08, { r: '#D9567E', z: mand('#fff'), b: [[-18, -14], [18, -10]] })),
    escena('Un banco del Estado llega a un pueblo de la selva', '#8ACDF4', '#EFF9FF', campo() + arbo(20, 104, .8) + arbo(222, 104, .8) + edP(66, 108, 104, 66, '#E4F0D8', 'BANCO', 13) + amaz(46, 90, .98) + chul(192, 90, .96)),
    escena('Dos empresas multadas por acordar precios', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + trj(46, 82, 1.04, { m: 'o', b: [[-13, 9], [22, 0]] }) + trj(108, 82, 1.04, { m: 'o', p: CA, b: [[-22, 0], [13, 9]] }) + docu(148, 30, 66, 70, 'MULTA', 14) + mone(181, 76, 13)),
    escena('Una familia dueña de su casa', '#8ACDF4', '#EFF9FF', campo() + cbar(100, 112, 104, 84, '#F2C27A') + dam(48, 86, 1.06, { r: '#8A5AB4', b: [[-13, 9], [20, -4]] }) + docu(68, 48, 34, 38, 'TÍTULO', 7.4) + arbo(222, 110, .6))]);

  for (const n of 'cdtitulos cdpiramide'.split(' ')) LAM[n].ancha = true;
  // ── Ejemplos resueltos con dibujo por pasos (piezas EJ de teoria-laminas.js)
  const { CE, YA, VE, GR, tx, capa, late, pas, fle, guia, cua } = window.MCLamKit.EJ;
  LAM.ejnorma = () => { const niv = (y, h, t, c) => { const a = (y - 18) * .5, b = (y + h - 18) * .5; return D(`M${100 - a} ${y}H${100 + a}L${100 + b} ${y + h}H${100 - b}Z`, c, OS, 1.6) + (t ? tx(100, y + h / 2 + 5, t, 13, '#10142A') : ''); }, doc = (y, t, a, d, c) => D(`M211 ${y}h106v62h-106Z`, '#FFFDF4', OS, 1.5) + D0(`M211 ${y}h106v18h-106Z`, c) + letC(264, y + 13, t, 11.5, '#fff') + tx(264, y + 36, d, 15, '#1B1426') + tx(264, y + 53, 'año ' + a, 12, '#4A4658');
    return cua(D('M100 18L125 68H75Z', '#8FA3D9', OS, 1.6) + niv(68, 50, '', '#8FA3D9') + niv(118, 50, '', '#8FA3D9') + doc(18, 'LEY', 2015, '30 días', '#33507E') + doc(106, 'DECRETO SUPREMO', 2025, '15 días', '#8A5A34').replace('font-size="11.5"', 'font-size="9.5"') +
    capa(1, niv(68, 50, 'ley', CE) + niv(118, 50, 'decreto supremo', '#C9A6FF') + fle(206, 48, 142, 88, CE) + fle(206, 140, 176, 144, '#C9A6FF')) +
    capa(2, late(D0('M208 103H319V171H208Z', 'none', YA, 2.6)) + tx(264, 186, 'es más nuevo', 12.5, YA)) +
    capa(3, fle(18, 166, 18, 34, VE, 3.4) + tx(28, 28, 'manda', 12.5, VE, 'start') + tx(28, 43, 'más', 12.5, VE, 'start') + tx(100, 186, 'primero, la jerarquía', 12.5, VE)) +
    capa(4, late(D0('M208 15H319V83H208Z', 'none', VE, 3)) + pas(160, 206, 'se cumple la ley: 30 días')), 'La ley está sobre el decreto supremo aunque sea más antigua', 320, 224); };
})();
