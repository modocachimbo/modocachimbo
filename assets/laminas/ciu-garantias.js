/* Láminas de Ciudadanía 02 «Garantías constitucionales». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, G, L, LAM, NE, OS, P, PT, T, abue, abuo, afro, auto, band, barco, barr, bill, calle, calleC, campo, cand, casc, cbar, cel, chul, cieloC, come, cong, cons, conta, cora, cruz, cto, cuar, dam, docu, edP, escd, escena, esco, espo, eti, fab, fil, flec, glob, hemi, humG, juez, lent, letC, ley, malE, mar4, marco, mazo, meda, mili, munE, pala, per, piz, plant, poli, pres, reja, relo, st, suP, temp, tira, trj, vb, zz } = window.MCCiu;
  const veh = (x, y, k, c, t) => auto(x, y, k, c) + (t ? eti(x, y - 34 * k, t, '#FFE45A', t.length * 7 + 10) : '');
  // ── Parte 1
  zz('cdgarantia', 'Una detenida pide ayuda y una ley es expulsada', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + reja(18, 52, 84, 96) + trj(60, 130, 1, { b: [[-13, 9], [13, 9]] }) + barr(18, 52, 84, 96) + juez(166, 120, 1.1, { b: [[-18, 0], [13, 9]] }) + come(124, 138, 84, 26) + mazo(148, 128, .7)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#DCE8F4') + cons(54, 100, 1.5) + ley(158, 92, 1.45, 'LEY', '#8E1420') + D0('M132 62L186 124M186 62L132 124', 0, '#E3323E', 6) + flec(94, 96, 0, 24, '#E3323E'))]);
  tira('cddonde', () => [
    escena('Un juez atiende a una ciudadana', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + dam(54, 82, 1.08, { r: '#2F6FD4', b: [[-13, 9], [20, 0]] }) + docu(76, 50, 38, 42, 'PEDIDO', 8) + juez(180, 72, 1.08, { b: [[-18, 0], [13, 9]] }) + come(136, 92, 88, 32) + mazo(156, 80, .7)),
    escena('La Corte Superior revisa un decreto', '#8ACDF4', '#EFF9FF', calle() + temp(150, 106, 1.02, 'CORTE', 15) + per(42, 84, 1.06, { r: '#2FAE6E', b: [[-13, 9], [20, 0]] }) + docu(60, 44, 40, 44, 'DECRETO', 7.8)),
    escena('El Tribunal Constitucional', '#FFD9A0', '#FFF6E2', calle() + temp(120, 104, 1.06, 'TRIBUNAL', 13) + juez(26, 90, .94) + juez(214, 90, .94, { l: 1, p: CA }) + cons(120, 114, .6))]);

  // ── Parte 2
  tira('cdrapido', () => [
    escena('Una vecina reclama por un joven detenido', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + reja(140, 20, 86, 100) + per(183, 84, 1, { r: '#F2A02A', m: 't' }) + barr(140, 20, 86, 100) + abue(54, 84, 1.08, { b: [[-13, 9], [22, -6]] }) + glob(66, 8, 68, 24, '¡suéltenlo!', -1, 10)),
    escena('Un hombre lo pide por celular', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + chul(60, 84, 1.08, { b: [[-13, 9], [14, -22]] }) + cel(75, 58, .8) + glob(82, 10, 60, 24, 'mi hijo…', -1, 10.5) + juez(188, 74, 1.02, { l: 1, p: CA, b: [[-14, -20], [13, 9]] }) + come(146, 92, 84, 32) + cel(172, 50, .8)),
    escena('El juzgado de turno abierto de noche', '#1E2748', '#46558C', C(206, 24, 11, '#FFF2B8') + [[20, 18], [60, 12], [110, 20], [160, 14]].map(q => C(q[0], q[1], 1.4, '#fff')).join('') + D0('M0 98H240V135H0Z', '#4A5262') + edP(96, 110, 110, 74, '#F2D27A', 'JUZGADO', 13) + eti(151, 27, 'de turno', '#FFE45A', 58) + trj(46, 86, 1.06, { b: [[-13, 9], [20, 0]] }) + docu(66, 60, 28, 32, '', 8))]);
  zz('cdtiposhc', 'Un detenido, una reja en la calle, un preso enfermo y una orden de captura', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + reja(20, 50, 90, 100) + barr(20, 50, 90, 100) + per(150, 132, 1.14, { r: '#F2A02A', b: [[-16, -18], [16, -18]] }) + espo(150, 60, .9) + D0('M150 52v16', 0, '#E3323E', 3) + flec(112, 112, 0, 22, '#2FAE4E')),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + cbar(14, 142, 74, 72, '#E4A87A') + fil(9, i => D0(`M${100 + i * 12} 84V152`, 0, OS, 4.4) + D0(`M${100 + i * 12} 84V152`, 0, '#5E9A6A', 2.4)) + D0('M96 92H202M96 146H202', 0, OS, 5) + D0('M96 92H202M96 146H202', 0, '#5E9A6A', 2.6) + cand(148, 120, 1.05) + dam(70, 140, .96, { r: '#D9567E', m: 't', b: [[-13, 9], [18, -4]] })),
    () => cieloC('#C9CEDC', '#EEF0F6', cto('#A8AEC0', '#7E8698') + D('M150 50H200V84H150Z', '#DDEBFA', OS, 2) + D0('M162 50V84M175 50V84M188 50V84', 0, OS, 3) + D('M22 146H112V156H22Z', '#8A6A4A', OS, 1.5) + per(66, 126, 1, { r: '#8A92A8', m: 't', b: [[-8, 6], [8, 6]] }) + C(82, 92, 3, '#8AD4F4', st('#2A78B4', 1)) + poli(168, 132, 1.04, { b: [[-13, 9], [13, 9]] }) + D('M108 132h16v14h-16Z', '#C9D2E0', OS, 1.4) + T(116, 126, 'sin agua', 11, '#8E1420')),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + poli(48, 132, 1.1, { b: [[-13, 9], [22, 0]] }) + docu(72, 88, 46, 50, 'ORDEN', 11) + malE(108, 132, 11) + per(172, 132, 1.1, { r: '#2F6FD4', m: 'o', b: [[-15, -18], [15, -18]] }))]);

  // ── Parte 3
  tira('cdamparo', () => [
    escena('Un jefe despide a una mujer embarazada', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + trj(48, 82, 1.06, { m: 't', b: [[-13, 9], [22, -6]] }) + docu(80, 36, 46, 48, 'DESPIDO', 8.4) + dam(176, 82, 1.1, { r: '#F2A02A', m: 't', b: [[-12, 6], [10, 6]], z: E(0, 5, 10.5, 9.5, '#F2A02A', st(OS, 1.3)) }) + D('M200 100h30v20h-30Z', '#C99A5E', OS, 1.4) + plant(214, 100, .5)),
    escena('Un colegio rechaza a una niña', '#8ACDF4', '#EFF9FF', calle() + edP(122, 108, 106, 82, '#F2D27A', 'COLEGIO', 13) + trj(140, 92, .92, { m: 't', b: [[-20, -8], [13, 9]] }) + dam(38, 86, 1.02, { r: '#8A5AB4', m: 't' }) + esco(76, 94, .8, { l: 1, m: 't' }) + malE(104, 46, 11)),
    escena('Una fábrica contamina un barrio', '#C9CCD4', '#EEEFF2', calle(D0('M0 0H240V98H0Z', '#D4D4D8')) + fab(60, 104, .9, '#A86A5A') + humG(44, 26, .9) + cbar(136, 108, 46, 42, '#F2C27A') + cbar(188, 108, 44, 42, '#8AC4A0') + dam(160, 96, .84, { r: '#2F6FD4', m: 't', b: [[-6, -16], [12, 8]] }))]);
  tira('cdcondi', () => [
    escena('Dos caminos, solo uno lleva al amparo', '#DDEBFA', '#F6FBFF', campo() + D0('M108 135L116 100L40 84M132 135L124 100L200 84', 0, '#E4D2AA', 12) + eti(48, 56, 'juicio civil', '#fff', 74) + D0('M48 66V86', 0, '#7A4A20', 3) + eti(194, 56, 'amparo', '#FFE45A', 58) + D0('M194 66V86', 0, '#7A4A20', 3) + per(120, 88, .92, { r: '#E3323E', b: [[-18, -8], [18, -8]] })),
    escena('Un vecino deja su reclamo en la municipalidad', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + D('M126 12H230V32H126Z', '#2F6FD4', OS, 1.5) + letC(178, 26.500, 'MUNICIPALIDAD', 11, '#fff') + conta(122, 126, 110, 36) + dam(186, 82, .96, { r: '#33507E' }) + abuo(50, 82, 1.06, { b: [[-13, 9], [22, 0]] }) + docu(76, 48, 40, 44, 'RECLAMO', 7.6)),
    escena('Un calendario marca sesenta días', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + D('M36 18H130V104H36Z', '#fff', OS, 2) + D0('M36 18H130V38H36Z', '#D9202C') + letC(83, 33, 'PLAZO', 13, '#fff') + T(83, 76, '60', 32, '#1B1426') + T(83, 94, 'días hábiles', 11, '#1B1426') + dam(182, 82, 1.08, { r: '#2FAE6E', m: 'o', b: [[-22, -4], [13, 9]] }) + relo(216, 34, .9))]);

  // ── Parte 4
  zz('cddata', 'Una vecina pide un gasto público y un paciente ve sus datos en una pantalla', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + dam(46, 132, 1.12, { r: '#D9567E', b: [[-14, 9], [22, 0]] }) + glob(44, 42, 96, 26, '¿cuánto costó?', -1, 11) + conta(110, 164, 102, 34, '#8A9AC4') + trj(182, 124, 1, { m: 'n', b: [[-14, 4], [12, 9]] }) + docu(124, 88, 38, 40, 'GASTOS', 8.6) + cand(143, 116, .7)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + D('M20 50H128V122H20Z', '#23202E', OS, 2) + D0('M26 56H122V116H26Z', '#EAF4FC') + D0('M66 122h16v18h-16Z', '#5E6474', OS, 1.3) + D0('M50 140h48v5h-48Z', '#5E6474', OS, 1.3) + T(74, 72, 'PACIENTES', 11, '#C9202C') + C(38, 94, 8, PT, st(OS, 1.2)) + D0('M52 84H114M52 94H104M52 104H110', 0, '#5E6A84', 3) + per(172, 132, 1.12, { r: '#2FAE6E', m: 't', b: [[-20, -8], [8, -16]] }))]);
  tira('cdexcep', () => [
    escena('Una historia clínica cerrada', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + munE(60, 82, 1.08, { r: '#fff', c: '#8AB4D4', p: NE, s: PT, m: 's', b: [[-13, 9], [22, -8]] }) + docu(128, 26, 74, 82, 'HISTORIA', 11) + cand(165, 78, 1.2)),
    escena('Un soldado cuida un plano secreto', '#D9E4C8', '#F6F9EE', cuar('#CBD8B4') + mili(56, 82, 1.08, { b: [[-13, 9], [20, -4]] }) + marco(108, 18, 112, 74, D0('M116 80Q140 40 168 60T212 32', 0, '#4AB4F0', 5) + D0('M140 40l8 8m0 -8l-8 8M184 66l8 8m0 -8l-8 8', 0, '#E3323E', 3)) + eti(164, 104, 'SECRETO', '#FFD0C8', 66)),
    escena('Un banco protege una cuenta', '#FFE4B8', '#FFF6E2', calle() + edP(20, 108, 104, 84, '#F4E4B8', 'BANCO', 14) + escd(170, 62, 1.7, '#2F6FD4', T(0, 7, 'S/', 18, '#1B1426')) + per(216, 90, .94, { r: '#8A5AB4', m: 'o' }))]);

  // ── Parte 5
  tira('cdcumplir', () => [
    escena('Una persona en silla de ruedas frente a unas gradas sin rampa', '#8ACDF4', '#EFF9FF', calle() + edP(116, 90, 112, 74, '#F4F8FC', 'POSTA', 14) + D('M106 90H234V100H106ZM98 100H234V110H98ZM90 110H234V120H90Z', '#B8BECC', OS, 1.5) + C(46, 106, 14, 'none', st(OS, 3.4)) + per(50, 84, .96, { r: '#2F6FD4', m: 't', b: [[-8, 10], [22, -6]] }) + C(46, 106, 14, 'none', st(OS, 3.6)) + C(46, 106, 14, 'none', st('#C9D2E0', 1.6)) + D0('M30 68V98H62', 0, OS, 4) + ley(82, 34, .72)),
    escena('Una profesora con su resolución aprobada', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + piz(130, 14, 94, 56, T(177, 48, '2 + 3 = 5', 16, '#2F6FD4')) + dam(52, 82, 1.1, { r: '#2FAE6E', z: lent, m: 't', b: [[-13, 9], [22, -2]] }) + docu(76, 38, 46, 52, 'APROBADO', 7.2) + bill(172, 98, 1) + D0('M156 84L190 112', 0, '#E3323E', 4)),
    escena('Un reglamento vacío y un reloj', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(56, 78, 1.04, { b: [[-13, 6], [13, 6]], m: 'n' }) + come(14, 94, 96, 30) + ley(134, 62, 1.4) + flec(162, 62, 0, 18, '#8A5AB4') + D('M186 34H226V92H186Z', '#fff', '#8A92A8', 2, ' stroke-dasharray="5 4"') + T(206, 72, '?', 26, '#E3323E') + relo(86, 32, .9))]);

  // ── Parte 6
  LAM.cdrango = N => vb(345, '#E4EEF8', '#F7FAFD', 'cdra', mar4(N, [[8, 24, '#D9ECFF'], [236, 24, '#FFE9C0'], [8, 188, '#DDF2DC'], [236, 188, '#F6DCEC']],
    G('translate(8 24)', suP() + pala(74, 100, .84) + ley(158, 78, 1.1)) +
    G('translate(236 24)', suP('#B98A5E') + pres(46, 78, 1.02, { b: [[-13, 6], [20, 4]] }) + come(12, 94, 176, 26) + docu(74, 34, 48, 54, 'D. LEG.', 9.4) + docu(132, 34, 48, 54, 'D. U.', 11)) +
    G('translate(8 188)', suP() + band(26, 62, .7) + D0('M160 30V98', 0, '#7A4A20', 3) + D0('M160 24H188V46H160Z', '#2F8FD4', OS, 1.3) + trj(66, 84, 1, { b: [[-13, 9], [22, 0]] }) + dam(130, 84, 1, { r: '#8A5AB4', b: [[-22, 0], [13, 9]] }) + docu(82, 26, 34, 36, 'PACTO', 8)) +
    G('translate(236 188)', suP() + casc(52, 100, 1.02, 'REGIÓN', '#F2D27A') + casc(144, 100, 1.02, 'MUNI', '#E4A87A')) +
    L(N, 0, 106, 22, null) + L(N, 1, 334, 22, null) + L(N, 2, 106, 186, null) + L(N, 3, 334, 186, null)), 'Cuatro normas con rango de ley: leyes, decretos, tratados y ordenanzas');
  tira('cdlegit', () => [
    escena('El presidente, un juez y la defensora', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + pres(52, 82, 1.06) + juez(120, 82, 1.06, { l: 1, p: CA }) + trj(188, 82, 1.06, { z: lent, b: [[-18, 2], [13, 9]] }) + ley(154, 88, .7, 'LEY', '#8E1420')),
    escena('Un grupo de congresistas en el hemiciclo', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + hemi(154, 100, 158, 4) + cong(36, 82, 1.04, { b: [[-13, 9], [16, -18]] }) + eti(154, 26, '25 %', '#FFE45A', 48)),
    escena('Ciudadanos firman un planillón', '#8ACDF4', '#EFF9FF', calle() + come(84, 92, 82, 30) + docu(98, 48, 54, 42, '5 000', 12) + dam(58, 86, 1, { r: '#2FAE6E', b: [[-13, 9], [24, 2]] }) + chul(24, 88, .92) + per(190, 86, 1, { r: '#E3323E', b: [[-24, 2], [13, 9]] }) + afro(222, 88, .92, { r: '#8A5AB4' })),
    escena('Un alcalde con su municipalidad', '#FFD9A0', '#FFF6E2', calle() + casc(166, 108, 1.3, 'PROVINCIA', '#F2D27A') + trj(54, 84, 1.08, { z: meda('#2F6FD4'), b: [[-13, 9], [20, -4]] }) + ley(84, 62, .8, 'LEY', '#8E1420')),
    escena('Una doctora del Colegio Médico', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + D('M118 12H230V32H118Z', '#2F6FD4', OS, 1.5) + letC(174, 26.500, 'COLEGIO MÉDICO', 11, '#fff') + cruz(202, 66, 14) + munE(66, 82, 1.1, { f: 1, l: 1, r: '#fff', p: CA, s: PT, m: 'n', b: [[-13, 9], [22, 0]], z: D0('M-6 -12Q-8 4 0 4T6 -12', 0, '#33507E', 1.8) }) + ley(134, 72, 1.1, 'LEY'))]);

  // ── Parte 7
  zz('cdpopular', 'Una joven denuncia un reglamento y dos autoridades se disputan un puerto', [
    () => cieloC('#FFE4B8', '#FFF6E2', calleC() + temp(152, 142, .92, 'JUDICIAL', 13) + dam(44, 134, 1.12, { r: '#2F6FD4', m: 'n', b: [[-14, 9], [22, -2]] }) + docu(64, 84, 48, 46, 'REGLAMENTO', 6.6) + D0('M72 90L104 126', 0, '#E3323E', 4)),
    () => cieloC('#8ACDF4', '#EFF9FF', D0('M4 104H216V146H4Z', '#4AA4E4') + barco(112, 116, .86) + D0('M4 140H216V174H4Z', '#C9C4B8') + D0('M4 140H216', 0, '#7A6A54', 3) + pres(40, 132, 1.08, { m: 'n', b: [[-13, 9], [24, -4]] }) + trj(180, 132, 1.08, { p: CA, m: 'n', z: meda('#2FAE4E'), b: [[-24, -4], [13, 9]] }) + glob(24, 42, 58, 24, 'es mío', -1, 11) + glob(140, 42, 66, 24, 'no, mío', 1, 11))]);
  tira('cdconflic', () => [
    escena('El Ejecutivo y el Congreso frente a frente', '#DDEBFA', '#F6FBFF', calle() + pala(48, 104, .62) + pala(192, 104, .62) + pres(98, 90, .92, { m: 'n' }) + cong(142, 90, .92, { m: 'n', p: CA }) + T(120, 34, '¿?', 24, '#E3323E')),
    escena('Un ministro y un gobernador regional ante un puerto', '#8ACDF4', '#EFF9FF', D0('M0 74H240V104H0Z', '#4AA4E4') + barco(120, 84, .8) + D0('M0 100H240V135H0Z', '#C9C4B8') + trj(44, 84, 1.04, { m: 'n', b: [[-13, 9], [22, -4]] }) + chul(196, 84, 1.04, { m: 'n', b: [[-22, -4], [13, 9]] })),
    escena('Dos alcaldes y una misma vía', '#FFD9A0', '#FFF6E2', campo(FO.mont(92, '#C2A78A', 44)) + D('M88 135L112 92H128L152 135Z', '#5E6474', OS, 1.4) + D0('M120 96V135', 0, '#FFE45A', 2.4, ' stroke-dasharray="7 5"') + trj(48, 86, 1.04, { m: 'n', z: meda('#2F6FD4'), b: [[-13, 9], [22, -4]] }) + trj(192, 86, 1.04, { m: 'n', p: CA, z: meda('#2FAE4E'), b: [[-22, -4], [13, 9]] }) + T(120, 50, '¿de quién?', 13, '#8E1420'))]);

  // ── Parte 8
  LAM.cdtc = N => vb(300, '#8ACDF4', '#F3FAFF', 'cdtc', D0('M0 232H440V300H0Z', '#C9C4B8') + D0('M0 232H440', 0, '#F2EEE2', 3) + temp(220, 232, 1.7, 'TRIBUNAL', 12) + [34, 74, 114, 326, 366, 406].map((x, i) => juez(x, 248, .92, { l: i % 2, p: ['#23202E', CA, '#A8ACB8', '#23202E', '#D4D8E0', CA][i] })).join('') + juez(220, 250, 1.02, { l: 1 }) +
    P(66, 128, 1, D('M-44 -30H44V42H-44Z', '#fff', OS, 2) + ley(-16, 6, .9, 'LEY', '#8E1420') + malE(20, 6, 14)) + P(220, 40, 1, '') + P(374, 128, 1, D('M-44 -30H44V42H-44Z', '#fff', OS, 2) + P(-18, 8, .6, pala(0, 20, .6)) + P(18, 8, .6, pala(0, 20, .6)) + T(0, 34, '¿?', 15, '#E3323E')) + escd(220, 58, 1.1, '#F2B82A', cora(0, 0, .8)) +
    L(N, 0, 66, 92, null) + L(N, 1, 220, 22, null) + L(N, 2, 374, 92, null), 'El Tribunal Constitucional con sus siete magistrados y sus tres tareas');

  LAM.cdrango.ancha = true;
})();
