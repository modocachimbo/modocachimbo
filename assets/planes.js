/* =========================================================
   Modo Cachimbo · Planes y precios (página precios.html)
   Lo edita el admin en Panel → Web → Planes y precios, y se guarda en
   Supabase (tabla ajustes, clave 'planes'). Si nunca se guardó, o no hay
   internet, se usa el ejemplo de abajo (BASE).
   Cada plan: { id, rango (nombre grande: Bronce/Amatista/Leyenda), nombre, sub, semanal (7 días), quince, mes, ciclo, vidas (semanas de vidas ilimitadas de regalo, 0 = no), si: [...], no: [...] }
   tabla: [[texto, modo, otro]]  → true = Sí, false = No, texto = detalle
   ========================================================= */
(function () {
  if (window.MCPlanes) return;
  var BASE = {
    // Tienda de descargas (descargas.html): 'vip' = solo VIP Total (TODO-VIP), 'todos' o 'apagado'
    tienda: { modo: 'vip' },
    // Cómo se venden Amatista y Leyenda: 1 semana (para quien paga poco a poco), 2 semanas, mensual y/o 3 meses (el alumno elige). 3 meses solo si se marca
    periodos: { semanal: true, quince: true, mes: true, ciclo: false, dia: true },   // dia: en 1 semana, «Pagas solo S/ X al día»
    preventa: { activa: true, ciclo: '2027-I', hasta: '30/11', cupos: 100, pct: 20 },   // % en Amatista y Leyenda (mes o 3 meses)
    planes: [
      { id: 'gratis', rango: 'Bronce', nombre: 'Gratis', sub: 'Para conocer la app y repasar lo del ciclo pasado.', semanal: 0, quince: 0, mes: 0, ciclo: 0,
        si: ['Leer los Libros y practicar ciclos pasados', 'Exámenes pasados y Temas fijos', 'Ranking, racha, amigos y clanes', 'Laboratorio completo y test vocacional'],
        no: ['Material del ciclo actual', 'Flashcards y Búho tutor', 'Simulacro y duelos', 'Descargas PDF (paquete aparte)'] },
      { id: 'area', rango: 'Amatista', nombre: 'Un área', sub: 'Refuerza solo el área que más te cuesta.', semanal: 4.90, quince: 7.90, mes: 12.90, ciclo: 29.90, vidas: 0,
        si: ['Todo lo gratis', 'Material nuevo de los cursos del área', 'Repaso, Fijas y Flashcards del área', 'Biblioteca'],
        no: ['Búho tutor', 'Simulacro y duelos', 'Descargas PDF (paquete aparte)'] },
      { id: 'total', rango: 'Leyenda', nombre: 'Total', sub: 'Las 4 áreas y todo lo que tiene Modo Cachimbo.', semanal: 8.90, quince: 14.90, mes: 24.90, ciclo: 62.90, vidas: 2,
        si: ['Las 4 áreas con todo el material nuevo', 'Repaso, Fijas, Flashcards y Banqueo', 'Búho tutor: resolución paso a paso (beta)', 'Simulacro de 80 preguntas con puntaje por bloque', 'Duelos con amigos', 'Seminarios, Vocabulario y Biblioteca', 'Descargas sin internet'],
        no: ['Descargas PDF (paquete aparte)'] }
    ],
    // Extras que se compran aparte en Tienda → Accesos (solo web). Laboratorio es gratis y Sin internet va con Leyenda
    extras: [
      { id: 'descarga', nombre: 'Descargas PDF', sub: 'Descarga tus temas, Fijas y simulacros en PDF, con claves y ficha óptica.', activa: true,
        // Paquetes de 30 días: n = PDF al día (igual que supabase/147-planes-paquetes-pdf.sql)
        paquetes: [{ n: 3, precio: 4.90 }, { n: 7, precio: 6.90, tag: 'El más elegido' }, { n: 12, precio: 9.90, tag: 'Mejor precio' }] }
    ],
    // Descuento para todo lo de Tienda → Accesos (si hay preventa, los planes llevan la preventa)
    descuento: { activa: false, pct: 10, texto: 'Oferta por tiempo limitado' },
    // Ofertas por separado (Panel → Planes y precios → Ofertas). Si hay General y una por separado, vale la mayor.
    // hasta: 'AAAA-MM-DD' (vacío = sin fecha). doble: la PRIMERA recarga de diamantes de cada alumno vale el doble.
    ofertas: {
      planes: { activa: false, pct: 10, texto: 'Oferta en planes', hasta: '' },
      pdf: { activa: false, pct: 10, texto: 'Oferta en PDF', hasta: '' },
      diamantes: { activa: false, pct: 10, texto: 'Recargas con descuento', hasta: '' },
      doble: { activa: false, texto: 'Tu primera recarga vale el doble', hasta: '' }
    },
    // Ciclos que se cobran y ciclos que se descargan (assets/acceso.js · cicloAnterior / cicloDescarga)
    ciclos: { modo: 'auto', cobrados: [], descarga: { modo: 'auto', lista: [] } },
    amigos: { activa: true, titulo: 'Trae 2 amigos y te regalamos 1 mes', texto: 'Cuando 2 amigos que agregaste en Modo Cachimbo activen un plan, tu acceso suma 30 días más.' },
    // Qué incluye cada plan (tabla de abajo). Cada fila: [texto, Bronce, Amatista, Leyenda, 'beta'?]
    // true = sí · false = no · texto = sí, con condición
    detalle: {
      activa: true,
      titulo: 'Qué incluye cada plan',
      sub: 'Lo de ciclos pasados es gratis para todos. Solo se paga el material del ciclo actual.',
      grupos: [
        { nombre: 'Estudiar', filas: [
          ['Leer los Libros', true, true, true],
          ['Practicar el material de ciclos pasados', true, true, true],
          ['Exámenes de admisión pasados', true, true, true],
          ['Temas fijos de admisión', true, true, true],
          ['Material del ciclo actual', false, 'Su área', 'Las 4 áreas'],
          ['Repaso y Fijas', 'Ciclos pasados', 'Su área', 'Las 4 áreas'],
          ['Flashcards', false, 'Su área', 'Las 4 áreas'],
          ['Búho tutor: resolución paso a paso', false, false, true, 'beta'],
          ['Seminarios y Banqueo', false, false, true],
          ['Vocabulario', false, false, true],
          ['Biblioteca universitaria', false, true, true],
          ['Simulacro de 80 preguntas con puntaje por bloque', false, false, true]
        ] },
        { nombre: 'Competir', filas: [
          ['Ranking y Top de la semana', true, true, true],
          ['Racha, XP y Mi colección', true, true, true],
          ['Amigos y Clanes', true, true, true],
          ['Duelos con amigos', false, false, true]
        ] },
        { nombre: 'Herramientas', filas: [
          ['Laboratorio: todos los simuladores', true, true, true],
          ['Test vocacional', true, true, true],
          ['Descargas sin internet', false, false, true],
          ['Descargas PDF', 'Paquete aparte', 'Paquete aparte', 'Paquete aparte']
        ] }
      ]
    },
    comparar: {
      activa: true,
      titulo: '¿Por qué no un banco en Quizizz?',
      sub: 'Quizizz sirve para jugar preguntas. Modo Cachimbo es una academia completa para la UNJFSC.',
      otro: 'Banco en Quizizz',
      nota: 'Comparamos con un banco de preguntas armado en Quizizz y vendido a S/ 30 por 3 meses. Quizizz es una marca de sus dueños; no tenemos relación con ellos.',
      tabla: [
        ['Preguntas del ciclo UNJFSC con su clave', true, true],
        ['Resolución explicada paso a paso (Búho tutor)', true, 'Depende de quien lo arma'],
        ['Simulacro con puntaje real por bloque y carrera', true, false],
        ['Repaso de tus preguntas falladas', true, false],
        ['Libros y exámenes pasados por curso', true, false],
        ['Ranking semanal con todos los postulantes', true, 'Solo dentro de cada juego'],
        ['Racha, duelos con amigos y Arcade', true, false],
        ['Descarga del material en PDF', true, false],
        ['Material del ciclo pasado gratis', true, false],
        ['Precio por 3 meses', 'S/ 49.90', 'S/ 30']
      ]
    }
  };
  var CLAVE = 'mc_planes';

  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  // Junta lo guardado con el ejemplo: lo que falte se toma del ejemplo
  function mezclar(v) {
    var b = copia(BASE);
    if (!v || typeof v !== 'object') return b;
    if (v.periodos) b.periodos = Object.assign(b.periodos, v.periodos);
    if (!b.periodos.semanal && !b.periodos.quince && !b.periodos.mes && !b.periodos.ciclo) b.periodos = { semanal: true, quince: true, mes: true, ciclo: false };
    if (v.preventa) b.preventa = Object.assign(b.preventa, v.preventa);
    if (v.ciclos) { b.ciclos = Object.assign(b.ciclos, v.ciclos); b.ciclos.descarga = Object.assign({ modo: 'auto', lista: [] }, v.ciclos.descarga || {}); }
    if (v.amigos) b.amigos = Object.assign(b.amigos, v.amigos);
    if (v.detalle) b.detalle = Object.assign(b.detalle, v.detalle);
    if (v.comparar) b.comparar = Object.assign(b.comparar, v.comparar);
    if (v.tienda) b.tienda = Object.assign(b.tienda, v.tienda);
    if (v.descuento) b.descuento = Object.assign(b.descuento, v.descuento);
    if (v.ofertas) Object.keys(b.ofertas).forEach(function (k) { if (v.ofertas[k]) b.ofertas[k] = Object.assign(b.ofertas[k], v.ofertas[k]); });
    if (Array.isArray(v.extras)) b.extras = b.extras.map(function (p) {
      var g = v.extras.filter(function (x) { return x && x.id === p.id; })[0];
      return g ? Object.assign(p, g) : p;
    });
    if (Array.isArray(v.planes)) b.planes = b.planes.map(function (p) {
      var g = v.planes.filter(function (x) { return x && x.id === p.id; })[0];
      return g ? Object.assign(p, g) : p;
    });
    return b;
  }

  // Lo último guardado en el equipo (para pintar al instante sin los precios de fábrica); null si no hay
  function guardado() {
    var g = null; try { g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (e) {}
    return g ? mezclar(g) : null;
  }

  // Lo guardado en Supabase (con lo último guardado en el equipo si tarda o falla)
  function cargar() {
    var guardado = null; try { guardado = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (e) {}
    var red = !window.MCAuth ? Promise.resolve(null) : MCAuth.listo
      .then(function (c) { return c.from('ajustes').select('valor').eq('clave', 'planes').maybeSingle(); })
      .then(function (r) {
        if (!r || r.error) return null;
        var v = (r.data && r.data.valor) || {};
        try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch (e) {}
        return v;
      }, function () { return null; });
    var espera = new Promise(function (res) { setTimeout(function () { res(null); }, guardado ? 1500 : 4000); });
    return Promise.race([red, espera]).then(function (v) { return mezclar(v || guardado); });
  }

  // Precio que se cobra (igual que supabase/146-yape-planes.sql · yape_plan_precio)
  // → { monto, antes (sin descuento, o null), preventa: bool }
  function precio(cfg, id, periodo) {
    var p = (cfg.planes || []).concat(cfg.extras || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return null;
    // Paquetes de Descargas PDF: periodo 'p3', 'p7', 'p12'…
    var pq = /^p(\d+)$/.exec(periodo || ''), m;
    if (pq) { var q = (p.paquetes || []).filter(function (x) { return +x.n === +pq[1]; })[0]; m = q ? +q.precio || 0 : 0; }
    else m = +p[periodo] || 0;
    var pv = cfg.preventa || {};
    // Preventa: % en Amatista y Leyenda, precio exacto sin redondear (igual que supabase/201)
    var pp = +(pv.pct == null ? 20 : pv.pct);
    if ((id === 'total' || id === 'area') && pv.activa && pp >= 1 && pp <= 90 && m > 0) {
      var r = Math.round(m * (100 - pp)) / 100;
      if (r > 0) return { monto: Math.round(r * 100) / 100, antes: m, preventa: true };
    }
    var dp = Math.max(oferta(cfg, 'general'), pq ? oferta(cfg, 'pdf') : ofertaPlan(cfg, id, periodo));
    // Con oferta: precio exacto sin redondear (5.00 con -50 % → 2.50), igual que supabase/201
    if (dp > 0 && m > 0) return { monto: Math.round(m * (100 - dp)) / 100, antes: m, preventa: false, semana: semana(cfg, id, periodo) };
    return { monto: m, antes: null, preventa: false };
  }

  // ¿Sigue vigente? (hasta 'AAAA-MM-DD', hora de Lima; vacío = sin fecha)
  function vigente(o) {
    if (!o || !o.activa) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.hasta || '')) return true;
    var hoy = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
    return hoy <= o.hasta;
  }
  // % de una oferta vigente (general = el descuento de siempre), o 0
  function oferta(cfg, tipo) {
    var o = tipo === 'general' ? cfg.descuento : (cfg.ofertas || {})[tipo];
    return vigente(o) && +o.pct >= 1 && +o.pct <= 90 ? +o.pct : 0;
  }
  // Oferta en Planes solo para ciertos planes y/o duraciones (ofertas.planes.solo: { planes: [...], periodos: [...] }, vacío = todos)
  function aplica(cfg, id, periodo) {
    var s = ((cfg.ofertas || {}).planes || {}).solo || {};
    var okP = !Array.isArray(s.planes) || !s.planes.length || s.planes.indexOf(id) >= 0;
    var okD = !Array.isArray(s.periodos) || !s.periodos.length || !periodo || s.periodos.indexOf(periodo) >= 0;
    return okP && okD;
  }
  function ofertaPlan(cfg, id, periodo) { return aplica(cfg, id, periodo) ? oferta(cfg, 'planes') : 0; }
  // Oferta en Planes con «solo 1 semana»: el plan de 2 semanas sale tachado y dura 7 días (igual que supabase/201)
  function semana(cfg, id, periodo) {
    return periodo === 'quince' && (id === 'area' || id === 'total') && !!((cfg.ofertas || {}).planes || {}).semana && ofertaPlan(cfg, id, periodo) > 0;
  }
  // Precio de una recarga de diamantes en S/ (igual que supabase/185 · yape_paquete)
  function recarga(cfg, soles) {
    var dp = Math.max(oferta(cfg, 'general'), oferta(cfg, 'diamantes'));
    return dp > 0 ? { monto: Math.max(0.5, Math.round(soles * (100 - dp)) / 100), antes: soles, pct: dp } : { monto: soles, antes: null, pct: 0 };
  }
  // Cuánto sale por día (S/ 8.90 a la semana → 1.27): para quien paga por semana
  function porDia(monto, periodo) {
    var d = { semanal: 7, quince: 14, mes: 30, ciclo: 90 }[periodo];
    return d && monto > 0 ? Math.round(monto / d * 100) / 100 : 0;
  }
  // Ofertas vigentes para el banner: [{tipo, pct, texto, hasta}] (la mayor primero)
  function vigentes(cfg) {
    var l = [];
    if (oferta(cfg, 'general')) l.push({ tipo: 'general', pct: oferta(cfg, 'general'), texto: cfg.descuento.texto, hasta: cfg.descuento.hasta || '' });
    ['planes', 'pdf', 'diamantes'].forEach(function (t) { var o = cfg.ofertas[t]; if (oferta(cfg, t)) l.push({ tipo: t, pct: +o.pct, texto: o.texto, hasta: o.hasta || '' }); });
    if (vigente(cfg.ofertas.doble)) l.push({ tipo: 'doble', pct: 0, texto: cfg.ofertas.doble.texto, hasta: cfg.ofertas.doble.hasta || '' });
    return l.sort(function (a, b) { return b.pct - a.pct; });
  }
  window.MCPlanes = { base: function () { return copia(BASE); }, mezclar: mezclar, cargar: cargar, guardado: guardado, precio: precio,
    oferta: oferta, ofertaPlan: ofertaPlan, semana: semana, aplica: aplica, vigente: vigente, recarga: recarga, porDia: porDia, vigentes: vigentes };
})();
