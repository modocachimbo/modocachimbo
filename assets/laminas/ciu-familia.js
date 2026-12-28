/* Láminas de Ciudadanía 03 «La Familia». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, FO, G, L, LAM, NE, OS, P, PO, PT, T, abue, abuo, afro, andi, arbo, barr, bebe, bill, bus, calle, calleC, cama, campo, campoC, canP, cbar, chozaV, chul, cieloC, come, cora, cruz, cto, cuar, dam, docu, edP, escena, esco, eti, fil, flec, glob, juez, ladr, lap, lent, letC, libA, libM, maiz, male, marco, mot, munE, n1, pan, per, piso, piz, plant, polo, reja, sen, sill, st, tien, tira, trj, vaso, vb, zz } = window.MCCiu;
  const papel = (x, y, k) => P(x, y, k, D('M-26 -18H26V18H-26Z', '#FFF6DC', OS, 1.6) + D('M-26 -18L0 4L26 -18', '#FFE9B0', OS, 1.4) + C(0, 4, 6, '#C9202C', st('#6E0A14', 1.3)));   // sobre lacrado
  const inca = (x, y, k, q) => per(x, y, k, { r: '#C9202C', c: '#8A2E1E', s: PO, ...(q || {}), z: D('M-13 -13H13L15 25H-15Z', '#F2E4C0', OS, 1.3) + D0('M-14 8H14M-14 13H14', 0, '#C9202C', 2.4) + D('M-12 -34H12V-28H-12Z', '#C9202C', OS, 1.1) + D0('M0 -35V-42', 0, '#FFD21A', 2.4) + ((q || {}).z || '') });
  const regad = (x, y, k) => P(x, y, k, D0('M-10 -4Q-20 -18 2 -16', 0, OS, 3) + D('M-10 -8H10V12H-10Z', '#4AB4F0', OS, 1.5) + D('M10 4L24 -8L27 -5L10 11Z', '#4AB4F0', OS, 1.3) + D0('M28 -4l4 8M31 -6l6 8M25 0l3 8', 0, '#2A78B4', 1.6));
  const estL = (x, y, w) => D(`M${x} ${y}h${w}v84h${-w}Z`, '#7A4A20', OS, 1.8) + fil(3, j => D0(`M${x + 4} ${y + 4 + j * 27}h${w - 8}v23h${8 - w}Z`, '#4A2A10') + fil(Math.floor((w - 12) / 7), i => D(`M${x + 6 + i * 7} ${y + 27 + j * 27}v-${16 + (i * 5 + j * 3) % 5}h6v${16 + (i * 5 + j * 3) % 5}Z`, ['#D9202C', '#2F6FD4', '#2FAE6E', '#F2B82A', '#8A5AB4'][(i * 2 + j) % 5], OS, .8)));   // librero
  // ── Parte 1
  tira('cdayllu', () => [
    escena('Familias de un ayllu trabajan la tierra', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#8CBA6A', 50), '#9A7A4A') + chozaV(40, 100, .74) + chozaV(84, 100, .6) + inca(130, 86, .92) + andi(166, 88, .92) + chul(202, 86, .92) + fil(5, i => maiz(112 + i * 26, 130, .5))),
    escena('Dos vecinos levantan juntos una casa', '#FFE4B8', '#FFF6E2', campo(FO.mont(92, '#C2A78A', 46)) + D('M96 108V60H124V72H138V84H154V108Z', '#D9A06A', OS, 1.6) + D0('M96 72H124M96 84H138M96 96H154M110 60V72M104 72V84M118 72V84M110 84V96M126 84V96M142 84V96M104 96V108M120 96V108M136 96V108', 0, '#8A5230', 1.5) + chul(66, 86, 1.02, { b: [[-13, 9], [22, -6]] }) + inca(186, 86, 1.02, { b: [[-22, -6], [13, 9]] }) + D('M84 64h18v9h-18Z', '#C98A5A', OS, 1.2)),
    escena('La familia real alrededor del inca', '#FFD98A', '#FFF4D8', D0('M0 0H240V104H0Z', '#D9B87A') + ladr(0, 30, 240, 74, '#B8A07A') + piso(104, '#9A7A4A') + D('M98 74H142V120H98Z', '#F2B82A', '#6E4208', 1.6) + inca(120, 76, 1.08, { r: '#8A2E8E', z: C(0, -46, 6, '#FFD21A', st('#7A4A08', 1.2)) }) + andi(58, 86, 1) + inca(184, 86, 1) + andi(216, 90, .84))]);

  // ── Parte 2
  zz('cdtipofam', 'Cuatro hogares: nuclear, extenso, monoparental y reconstituido', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + cbar(24, 146, 172, 98, '#F2C27A') + per(66, 132, 1.08, { r: '#2F6FD4' }) + dam(104, 132, 1.08, { r: '#D9567E' }) + esco(138, 142, .8) + esco(168, 142, .72, { l: 1 })),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + marco(84, 44, 52, 34, C(100, 60, 5, PT) + C(118, 60, 5, PT) + D0('M92 76q8 -10 16 0M110 76q8 -10 16 0', '#33507E')) + abuo(32, 130, 1) + abue(64, 130, 1) + per(98, 130, 1, { r: '#2F6FD4' }) + dam(130, 130, 1, { r: '#2FAE6E' }) + esco(160, 140, .76) + afro(190, 130, 1)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + D('M20 60H76V106H20Z', '#8ACDF4', OS, 1.8) + D0('M48 60V106M20 83H76', 0, OS, 1.8) + dam(98, 128, 1.16, { r: '#F2A02A', b: [[-14, 9], [22, -2]] }) + esco(142, 140, .9, { b: [[-16, -4], [13, 9]] }) + plant(188, 144, 1)),
    () => cieloC('#8ACDF4', '#EFF9FF', campoC() + arbo(28, 138, .7) + esco(58, 142, .8, { l: 1 }) + dam(88, 132, 1.08, { r: '#8A5AB4', b: [[-13, 9], [16, 2]] }) + cora(110, 84, .9) + per(132, 132, 1.08, { r: '#2FAE6E', b: [[-16, 2], [13, 9]] }) + esco(166, 142, .8, { p: CA }) + arbo(196, 138, .7))]);
  tira('cdcambio', () => [
    escena('Un padre se despide para trabajar lejos', '#8ACDF4', '#EFF9FF', calle() + bus(178, 118, 1.06, '#2FAE4E', 'A LA SELVA') + per(94, 86, 1.02, { r: '#2F6FD4', b: [[-20, -14], [13, 9]] }) + male(112, 126, .7) + dam(28, 88, .98, { r: '#D9567E' }) + esco(56, 96, .76, { l: 1, b: [[-13, 9], [16, -16]] })),
    escena('Una pareja conversa con una obstetra', '#FFE4EE', '#FFF6FA', cuar('#FBE2EC') + per(34, 82, 1.02, { r: '#2F6FD4' }) + dam(70, 82, 1.02, { r: '#F2A02A' }) + come(94, 96, 72, 28) + docu(110, 48, 44, 48, 'PLAN', 11) + munE(194, 82, 1.06, { l: 1, r: '#fff', c: '#8AB4D4', p: NE, s: PT, m: 's', b: [[-20, 0], [13, 9]] })),
    escena('Una abuela que vive sola riega sus plantas', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + D('M20 20H84V72H20Z', '#8ACDF4', OS, 1.8) + D0('M52 20V72M20 46H84', 0, OS, 1.8) + abue(124, 82, 1.08, { b: [[-13, 9], [22, 0]] }) + regad(156, 80, .9) + plant(190, 106, 1.2) + plant(220, 112, .8))]);

  // ── Parte 3
  tira('cdfunfam', () => [
    escena('Una pareja recibe a su bebé', '#FFE4EE', '#FFF6FA', cuar('#FBE2EC') + dam(92, 82, 1.1, { r: '#F2A02A', b: [[-12, 8], [18, 2]] }) + per(150, 82, 1.1, { r: '#2F6FD4', b: [[-18, 2], [13, 9]] }) + bebe(120, 88, 1.2) + cora(121, 38, 1)),
    escena('Un padre enseña a su hija a compartir', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + per(70, 82, 1.1, { r: '#2FAE6E', b: [[-13, 9], [20, 0]] }) + esco(146, 90, .92, { l: 1 }) + glob(82, 8, 90, 24, 'di «por favor»', -1, 10.5) + libA(108, 90, .7) + estL(184, 22, 48)),
    escena('Una pareja reparte los gastos en la mesa', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + dam(52, 80, 1.04, { r: '#D9567E', b: [[-13, 9], [20, 2]] }) + per(188, 80, 1.04, { r: '#8A5AB4', b: [[-20, 2], [13, 9]] }) + come(66, 94, 108, 30) + bill(96, 86, .8) + bill(120, 84, .8) + eti(100, 58, 'comida', '#D9F5B8', 50) + eti(148, 58, 'luz', '#FFE45A', 32) + canP(152, 92, .5)),
    escena('Una madre lleva a su hijo a la posta', '#8ACDF4', '#EFF9FF', calle() + edP(124, 108, 104, 78, '#F4F8FC', 'POSTA', 13) + cruz(176, 58, 8) + andi(52, 86, 1.06, { b: [[-13, 9], [18, 4]] }) + esco(90, 96, .78, { m: 'o', b: [[-16, 0], [13, 9]] })),
    escena('Un abrazo después de un mal día', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + sill(120, 124, 1) + abuo(100, 82, 1.08, { b: [[-13, 9], [20, 0]] }) + esco(136, 90, .94, { l: 1, b: [[-20, -2], [12, 8]] }) + cora(120, 32, 1.1) + plant(206, 106, 1))]);
  zz('cddebpad', 'Una madre ayuda a su hijo a estudiar y una nieta acompaña a su abuelo', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F6DDB0') + piz(24, 44, 70, 40, T(59, 70, 'A B C', 16, '#2F6FD4')) + dam(82, 130, 1.12, { r: '#2F6FD4', b: [[-14, 9], [22, 0]] }) + esco(142, 128, .94, { b: [[-13, 9], [16, 4]] }) + come(112, 142, 92, 24) + libA(160, 140, .8)),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + edP(130, 142, 78, 70, '#F4F8FC', 'SALUD', 12) + abuo(60, 132, 1.1, { b: [[-15, 9], [18, 2]] }) + D0('M42 142V166', 0, '#6E4424', 3.6) + dam(104, 132, 1.08, { r: '#D9567E', b: [[-18, 2], [13, 9]] }))]);

  // ── Parte 4
  zz('cdparentes', 'Una abuela con su nieta, una pareja de recién casados con la suegra y una familia adoptiva', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + arbo(110, 144, 1.5) + abue(40, 130, 1.06) + dam(90, 132, 1, { r: '#D9202C' }) + sen(134, 132, 1, { r: '#2F6FD4' }) + esco(180, 140, .84, { l: 1 })),
    () => cieloC('#FFE4EE', '#FFF6FA', cto('#F6D4E2') + trj(66, 130, 1.08, { b: [[-13, 9], [16, 4]] }) + munE(102, 130, 1.08, { f: 1, l: 1, r: '#fff', p: NE, s: PT, m: 's', b: [[-16, 4], [13, 9]], z: D0('M-13 -28Q-26 0 -20 26L-12 20V-28Z', '#EEF4FC', '#A8B4C4', 1) }) + abue(166, 130, 1.06, { r: '#8A5AB4' }) + flec(130, 112, 0, 18, '#D9567E') + cora(84, 78, .9)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + docu(18, 46, 60, 48, 'ADOPCIÓN', 9) + cora(48, 82, .6) + per(76, 130, 1.08, { r: '#2FAE6E', b: [[-13, 9], [18, 2]] }) + afro(112, 140, .78, { r: '#F2A02A', b: [[-16, -6], [16, -6]] }) + dam(148, 130, 1.08, { r: '#2F6FD4', b: [[-18, 2], [13, 9]] }) + plant(194, 144, .9))]);
  LAM.cdgrados = N => { const nod = (x, y, g, h, t, c) => C(x, y, 25, c, st(OS, 2)) + G(`translate(${x} ${y + 12}) scale(.62)`, h) + D(`M${x - 34} ${y + 20}h68v16h-68Z`, '#fff', OS, 1.4) + T(x, y + 32, t, 11.5, '#1B1426'); const v = '#2FAE6E', a = '#2F8FD4', o = '#F2A02A', r = '#D9567E';
    return vb(360, '#E4EEF8', '#F7FAFD', 'cdgr', D0('M220 60V130M220 100H330V130M220 156V230M220 194H110V230M330 156V230', 0, '#5E6A84', 4) +
      nod(220, 50, 2, abue(0, 0, 1), 'abuela', '#CFE6FA') + nod(220, 146, 1, dam(0, 0, 1, { r: '#D9202C' }), 'mamá', '#D9F5D0') + nod(330, 146, 3, dam(0, 0, 1, { r: '#8A5AB4', p: CA }), 'tía', '#FFE4B8') + nod(110, 246, 2, per(0, 0, 1, { r: '#2FAE6E' }), 'hermano', '#CFE6FA') + nod(220, 246, 0, esco(0, 0, 1, { l: 1 }), 'TÚ', '#FFE45A') + nod(330, 246, 4, dam(0, 0, 1, { r: '#F2A02A' }), 'prima', '#FFD9E6') +
      [[252, 34, '2', a], [252, 130, '1', v], [362, 130, '3', o], [142, 230, '2', a], [362, 230, '4', r]].map(q => C(q[0], q[1], 11, q[3], st(OS, 1.4)) + letC(q[0], q[1] + 4.500, q[2], 13, '#fff')).join('') + D0('M28 328H412', 0, '#C4CCDA', 1.4) +
      T(150, 312, 'Sube hasta la abuela y luego baja', 12.5, '#33507E') + L(N, 0, 64, 146, null) + L(N, 1, 74, 50, null) + L(N, 2, 366, 84, null) + L(N, 3, 350, 304, null), 'Árbol familiar con los grados de parentesco contados desde ti'); };

  // ── Parte 5
  tira('cddebmat', () => [
    escena('Una pareja intercambia aros', '#FFE4EE', '#FFF6FA', cuar('#FBE2EC') + trj(84, 82, 1.1, { b: [[-13, 9], [20, 0]] }) + munE(150, 82, 1.1, { f: 1, l: 1, r: '#fff', p: NE, s: PT, m: 's', b: [[-20, 0], [13, 9]] }) + C(112, 44, 9, 'none', st('#E8AA1E', 3.6)) + C(124, 44, 9, 'none', st('#C98A0E', 3.6))),
    escena('Una esposa cuida a su esposo enfermo', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + cama(80, 122, 1.2, P(-29, -32, .72, C(0, 0, 11, PT, st(OS, 1.6)) + D0('M-5 -1h3M2 -1h3M-3 5q3 -3 6 0', 0, OS, 1.6))) + dam(172, 82, 1.1, { r: '#2FAE6E', b: [[-22, 0], [13, 9]] }) + vaso(144, 84, .5)),
    escena('Una pareja frente a su casa', '#8ACDF4', '#EFF9FF', campo() + cbar(110, 112, 104, 84, '#F2C27A') + per(46, 86, 1.04, { r: '#2F6FD4', b: [[-13, 9], [16, 4]] }) + dam(80, 86, 1.04, { r: '#D9567E', b: [[-16, 4], [13, 9]] }) + arbo(226, 112, .6))]);
  zz('cdregimen', 'Una casa de los dos y dos negocios separados', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + cbar(62, 146, 96, 84, '#F2C27A') + eti(110, 58, 'de los dos', '#D9F5B8', 74) + per(38, 132, 1.1, { r: '#2F6FD4', b: [[-14, 9], [20, 2]] }) + dam(184, 132, 1.1, { r: '#D9567E', b: [[-20, 2], [13, 9]] })),
    () => cieloC('#FFE4B8', '#FFF6E2', calleC() + tien(10, 144, 84, 66, '#2F6FD4', 'LIBROS', 10) + tien(126, 144, 84, 66, '#D9567E', 'FLORES', 10) + D0('M110 48V172', 0, '#5E3A20', 3, ' stroke-dasharray="7 5"') + per(76, 136, .98, { r: '#2F6FD4' }) + dam(146, 136, .98, { r: '#D9567E' }))]);

  // ── Parte 6
  zz('cddivorcio', 'Una pareja en casas distintas y otra que firma el divorcio', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + cbar(8, 142, 66, 66, '#F2C27A') + cbar(146, 142, 66, 66, '#8AC4A0') + per(62, 134, 1.02, { r: '#2F6FD4', m: 'n' }) + dam(156, 134, 1.02, { r: '#8A5AB4', m: 'n' }) + C(104, 96, 8, 'none', st('#E8AA1E', 3.4)) + C(115, 96, 8, 'none', st('#C98A0E', 3.4)) + eti(110, 118, 'casados', '#FFE45A', 56)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + juez(110, 104, .96, { l: 1, p: CA }) + come(20, 134, 176, 32) + docu(88, 98, 44, 40, 'DIVORCIO', 7.6) + per(34, 120, 1.02, { r: '#2F6FD4', m: 'n', b: [[-13, 9], [22, 2]] }) + dam(186, 120, 1.02, { r: '#8A5AB4', m: 'n', b: [[-22, 2], [13, 9]] }) + C(70, 66, 9, 'none', st('#E8AA1E', 3.6)) + C(150, 66, 9, 'none', st('#C98A0E', 3.6)) + come(20, 134, 176, 32))]);
  tira('cdunion', () => [
    escena('Un calendario de dos años de convivencia', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + [[30, '2023'], [88, '2024']].map(q => D(`M${q[0]} 24h50v56h-50Z`, '#fff', OS, 1.7) + D0(`M${q[0]} 24h50v14h-50Z`, '#D9202C') + T(q[0] + 25, 66, q[1], 17, '#1B1426')).join('') + per(172, 82, 1.06, { r: '#2FAE6E', b: [[-13, 9], [16, 4]] }) + dam(208, 82, 1.06, { r: '#F2A02A', b: [[-16, 4], [13, 9]] })),
    escena('Una pareja con su moto', '#8ACDF4', '#EFF9FF', calle() + mot(120, 118, 1.2, '#E3323E') + chul(48, 86, 1.04, { b: [[-13, 9], [22, 0]] }) + andi(196, 86, 1.04, { b: [[-22, 0], [13, 9]] }) + eti(120, 40, 'de ambos', '#D9F5B8', 66)),
    escena('Una conviviente recibe la constancia de heredera', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + sen(58, 82, 1.08, { m: 'o', r: '#33507E', b: [[-13, 9], [20, 0]] }) + docu(82, 40, 52, 54, 'HEREDERA', 8.2) + trj(196, 76, 1.02, { z: lent, b: [[-20, 2], [13, 9]] }) + come(150, 92, 82, 32) + eti(192, 20, 'notario', '#FFE45A', 52))]);

  // ── Parte 7
  zz('cdfiguras', 'Padres con su hija, una tía con su sobrino, un pródigo con su curadora y una adopción', [
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + edP(122, 142, 86, 76, '#F2D27A', 'COLEGIO', 11) + per(34, 132, 1.04, { r: '#2F6FD4' }) + dam(70, 132, 1.04, { r: '#D9567E' }) + esco(104, 142, .8, { l: 1 })),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + marco(24, 46, 52, 42, C(41, 64, 6, PT, st(OS, 1)) + C(59, 64, 6, PT, st(OS, 1)) + D0('M31 86q10 -14 20 0M49 86q10 -14 20 0', '#5E6474')) + dam(112, 130, 1.12, { r: '#8A5AB4', b: [[-14, 9], [20, 0]] }) + esco(154, 140, .88, { b: [[-16, -4], [13, 9]] }) + plant(196, 144, .8)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + per(54, 130, 1.12, { r: '#F2A02A', m: 'o', b: [[-18, -16], [20, -14]] }) + bill(28, 72, .7) + bill(80, 66, .7) + bill(96, 92, .7) + trj(164, 128, 1.08, { m: 'n', b: [[-22, -2], [13, 9]] }) + docu(120, 96, 30, 36, 'CUENTAS', 5.6)),
    () => cieloC('#DDEBFA', '#F6FBFF', calleC() + cbar(16, 144, 72, 74, '#F2C27A') + per(106, 132, 1.04, { r: '#2FAE6E', b: [[-13, 9], [18, 2]] }) + esco(140, 143, .78, { s: PO, b: [[-16, -6], [16, -6]] }) + dam(174, 132, 1.04, { r: '#2F6FD4', b: [[-18, 2], [13, 9]] }) + cora(140, 88, 1))]);
  tira('cdalimen', () => [
    escena('Comida, ropa, casa, estudios y salud', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + come(18, 90, 204, 34) + pan(44, 88, .7) + polo(84, 74, .7, '#2F6FD4') + cbar(108, 90, 38, 34, '#F2C27A') + libM(166, 78, .8, '#D9202C', '') + D('M190 66h24v24h-24Z', '#fff', OS, 1.4) + cruz(202, 78, 7) + eti(120, 28, 'alimentos', '#D9F5B8', 70)),
    escena('Una universitaria con su laptop', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + estL(16, 20, 62) + dam(126, 80, 1.08, { r: '#D9567E', z: lent, b: [[-13, 9], [18, 4]] }) + come(110, 94, 112, 30) + lap(176, 93, 1.1, D0('M-10 -16H10M-10 -11H6', 0, '#2F6FD4', 2)) + eti(126, 14, '21 años', '#FFE45A', 54)),
    escena('Un padre detenido por no pagar alimentos', '#C9CEDC', '#EEF0F6', cuar('#B8BECC', '#7E8698') + reja(120, 18, 100, 102) + per(170, 84, 1, { r: '#8A92A8', m: 't' }) + barr(120, 18, 100, 102) + juez(54, 82, 1.06, { b: [[-13, 9], [20, -4]] }) + docu(74, 44, 38, 42, 'DEUDA', 8.6))]);

  // ── Parte 8
  tira('cdtestam', () => [
    escena('Una señora dicta su testamento a un notario', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + abue(44, 82, 1.06, { b: [[-13, 9], [20, 0]] }) + glob(52, 8, 76, 24, 'dejo a mis…', -1, 10.5) + trj(188, 76, 1.04, { z: lent, b: [[-18, 6], [13, 9]] }) + come(124, 92, 108, 32) + docu(130, 58, 34, 34, 'TESTAM.', 6.4)),
    escena('Un sobre lacrado con dos testigos', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + papel(120, 62, 1.7) + abuo(40, 82, 1.06, { b: [[-13, 9], [22, 0]] }) + per(202, 82, 1.06, { r: '#2FAE6E', b: [[-22, 0], [13, 9]] })),
    escena('Un hombre escribe a mano su testamento', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + abuo(66, 78, 1.08, { b: [[-13, 9], [22, 4]] }) + come(14, 94, 112, 30) + D('M140 18H222V108H140Z', '#FFFDF0', OS, 1.7) + D0('M150 34q6 -6 12 0t12 0t12 0t12 0M150 48q6 -6 12 0t12 0t12 0M150 62q6 -6 12 0t12 0t12 0t12 0', 0, '#33507E', 1.8) + T(181, 82, '5 de mayo', 11, '#1B1426') + D0('M160 98q8 -12 12 -2t12 -4t14 2', 0, '#C9202C', 2) + D0('M92 90l12 -18', 0, '#C9202C', 3.4))]);
  LAM.cdlegitima = N => { const tor = (x, y, r, f) => { const a = f * Math.PI * 2, X = n1(x + r * Math.sin(a)), Y = n1(y - r * Math.cos(a)); return C(x, y + 5, r, '#8A6A2A') + C(x, y, r, '#2F6FD4', st(OS, 2)) + (f >= 1 ? C(x, y, r, '#F2B82A', st(OS, 2)) : D(`M${x} ${y}V${y - r}A${r} ${r} 0 ${f > .5 ? 1 : 0} 1 ${X} ${Y}Z`, '#F2B82A', OS, 2)); };
    return vb(285, '#E4EEF8', '#F7FAFD', 'cdle', D0('M0 214H440V285H0Z', '#B98A5E') + D0('M0 214H440', 0, '#7A4A20', 3) + tor(80, 96, 48, 1 / 3) + tor(220, 96, 48, .5) + tor(360, 96, 48, 1) +
      T(100, 82, '1/3', 15, '#1B1426') + T(243, 101, '1/2', 15, '#1B1426') + T(360, 101, 'todo', 17, '#1B1426') + letC(68, 120, 'legítima', 12.5, '#fff') + letC(196, 101, 'legítima', 10.5, '#fff') +
      per(48, 200, .9, { r: '#2F6FD4' }) + dam(82, 200, .9, { r: '#D9567E' }) + esco(112, 208, .68) + abuo(204, 200, .94) + abue(240, 200, .94) + per(360, 200, .94, { r: '#8A5AB4' }) + C(44, 262, 7, '#F2B82A', st(OS, 1.3)) + '<g></g>' + eti(96, 262, 'parte libre', '#FFE45A', 78) +
      L(N, 0, 80, 24, null) + L(N, 1, 220, 24, null) + L(N, 2, 360, 24, null), 'Cuánto se puede dejar libremente según los herederos forzosos'); };

  LAM.cdgrados.ancha = LAM.cdlegitima.ancha = true;
})();
