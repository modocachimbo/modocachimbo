/* =========================================================
   Panel · Subir tema
   Formato:
     CURSO: Lenguaje
     CICLO: 2027-I
     TEMA: 01 - Teoría de la información
     PREGUNTA 1:
     Enunciado… (ecuaciones entre $…$)
     A) …
     B) … ✅
   Además (se ve con assets/pregunta.js):
     [IMAGEN]           pega una imagen en esa línea del enunciado
     [IMAGEN DERECHA]   imagen al lado de las alternativas
     | a | b |          tabla        I. CaO || p) cal viva   columnas
     A) VVV   B) FVV   C) VVF       varias alternativas en una línea
     Las alternativas van con paréntesis: A) o a). Con punto (A. a.) es texto
     del enunciado, por ejemplo una lista para relacionar.
     [GRÁFICO: barras] … [/GRÁFICO]   gráfico escrito como texto (ver assets/pregunta.js)
     TEXTO 03:          lectura que comparten las preguntas de abajo
     …                  (hasta el siguiente TEXTO o hasta FIN TEXTO)
   Pregunta de respuesta abierta (solo Seminarios y Banqueo): sin
   alternativas y con la respuesta escrita; con | van otras que también valen.
     PREGUNTA 2:
     Segundo padre de la geografía moderna
     RESPUESTA: Karl Ritter | Ritter
   Si la respuesta es un número (RESPUESTA: 2,5 · 5/2 · 9,8 ± 0,1) se compara
   como número. Otros tipos sin alternativas: ver tipoEspecial().
   Analogías: CORDERO : OVEJA :: (dos puntos con espacios) en el enunciado y
   en las alternativas; assets/pregunta.js alinea los dos puntos.
   Búho tutor (assets/buho-tutor.js): debajo de las alternativas, la resolución
   en hasta 3 niveles; cada bloque va hasta el siguiente o hasta [FIN RESOLUCIÓN]
   (o la siguiente PREGUNTA). Se guarda como q.res = { rapido, pasos, cero }.
     [RÁPIDO]       ⚡ Al toque: lo directo, para el que ya tiene base
     [PASO A PASO]  📝 explicado con calma
     [DESDE CERO]   🍎 con ejemplos de la vida diaria, para el que recién empieza
   ========================================================= */
const MARCA = /\s*(✅|✔️|✔|☑️|☑|✓)\s*/gu;
const LETRAS = 'ABCDEF';
const MAX_IMG = 6;

// "[imagen]", "[ IMAGEN A LA DERECHA ]"… → '[IMAGEN]' | '[IMAGEN DERECHA]' | null
function marcaImagen(l) {
  const m = sinTildes(l).match(/^\[\s*imagen(?:\s+(?:a\s+la\s+)?(derecha)|\s+(?:para\s+)?(tocar))?\s*\]$/);
  return m ? (m[1] ? '[IMAGEN DERECHA]' : m[2] ? '[IMAGEN TOCAR]' : '[IMAGEN]') : null;
}
// "A) VVV   B) FVV  C) VVF" → ['A) VVV', 'B) FVV', 'C) VVF'] (solo si las letras siguen en orden)
function partirAlternativas(l, desde) {
  const partes = [];
  let resto = l, k = desde;
  while (k + 1 < LETRAS.length) {
    const sig = LETRAS[k + 1];
    const m = resto.match(new RegExp('^(.*?\\S)\\s+\\(?(' + sig + ')\\s*\\)\\s*(.*)$'));
    if (!m) break;
    partes.push(m[1]); resto = m[2] + ') ' + m[3]; k++;
  }
  partes.push(resto);
  return partes;
}

function sinTildes(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
function detectarCurso(txt) {
  const t = sinTildes(txt).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return '';
  const alias = { 'raz verbal': 'raz-verbal', 'rv': 'raz-verbal', 'razonamiento verbal': 'raz-verbal', 'hist del peru': 'historia-peru', 'historia peru': 'historia-peru', 'hist universal': 'historia-universal' };
  if (alias[t]) return alias[t];
  const hit = CURSOS.find(([id, nom]) => sinTildes(nom) === t || id.replace(/-/g, ' ') === t) ||
              CURSOS.find(([id, nom]) => sinTildes(nom).startsWith(t) || t.startsWith(sinTildes(nom)));
  return hit ? hit[0] : '';
}
function normalizarCiclo(s) {
  const m = String(s || '').toUpperCase().replace(/\s+/g, '').match(/^(\d{4})[-–_]?(III|II|I)$/);
  return m ? m[1] + '-' + m[2] : String(s || '').trim();
}

/* Tipos sin alternativas (solo Seminarios y Banqueo), leídos del texto de la pregunta:
     completar    el enunciado lleva [[respuesta]] o [[una | otra que vale]] en cada espacio
     vf           líneas que terminan en (V) o (F)
     relacionar   líneas "izquierda -> derecha" (también → o =>)
     ordenar      "ORDEN:" y debajo los pasos en el orden correcto
     tocar        [IMAGEN TOCAR]: al revisar pegas la imagen y tocas dónde está la respuesta */
const RX_NUM = /^(?:(?:[IVX]{1,4}|\d{1,2}|[a-hA-H])\s*[.)\-–]\s+)/;
const RX_VF = /^(.+?)\s*\(\s*([VvFf])\s*\)\s*\.?$/;
const RX_REL = /^(.+?)\s*(?:->|→|=>|⟶|⇒)\s*(.+)$/;
function tipoEspecial(q) {
  const L = q.textLines;
  const resumen = t => { q.respuestas = [t]; q.abierta = true; q.correct = 0; delete q.clave; delete q.marcas; };
  if (q.orden) {
    q.tipo = 'ordenar';
    q.orden = q.orden.map(x => x.replace(RX_NUM, '').trim()).filter(Boolean);
    if (q.orden.length < 2) q.errores.push('Debajo de ORDEN: van al menos 2 pasos, uno por línea');
    if (q.orden.length > 8) q.errores.push('Máximo 8 pasos para ordenar');
    resumen(q.orden.join(' → '));
    return;
  }
  if (q.tocar) {
    q.tipo = 'tocar';
    if (q.tocar > 1) q.errores.push('Solo puede haber una [IMAGEN TOCAR]');
    if (L.some(l => /^\[IMAGEN( DERECHA)?\]$/.test(l))) q.errores.push('Con [IMAGEN TOCAR] no van otras imágenes');
    resumen('Zona marcada en la imagen');
    return;
  }
  const texto = L.join('\n');
  if (/\[\[[^\]]+\]\]/.test(texto)) {
    const huecos = [];
    q.textLines = L.map(l => l.replace(/\[\[([^\[\]]+?)\]\]/g, (x, r) => {
      huecos.push(r.split('|').map(t => t.trim()).filter(Boolean));
      return '[[' + huecos.length + ']]';
    }));
    q.tipo = 'completar'; q.huecos = huecos;
    if (huecos.some(h => !h.length)) q.errores.push('Hay un espacio [[ ]] vacío: escribe dentro la respuesta');
    if (huecos.length > 10) q.errores.push('Máximo 10 espacios por pregunta');
    resumen(huecos.map(h => h[0] || '').join(' · '));
    return;
  }
  const vf = [], rel = [], resto = [];
  L.forEach(l => {
    let m;
    if (!/\(\s*V\s*\)[\s\S]*\(\s*F\s*\)|\(\s*F\s*\)[\s\S]*\(\s*V\s*\)/i.test(l) && (m = l.match(RX_VF))) vf.push({ texto: m[1].replace(RX_NUM, '').trim(), v: m[2].toUpperCase() === 'V' });
    else if (!/^\[IM|^\|/.test(l) && (m = l.match(RX_REL))) rel.push([m[1].replace(RX_NUM, '').trim(), m[2].trim()]);
    else resto.push(l);
  });
  if (vf.length >= 2 && !rel.length) {
    q.tipo = 'vf'; q.afirmaciones = vf; q.textLines = resto;
    if (vf.length > 10) q.errores.push('Máximo 10 afirmaciones');
    resumen(vf.map(a => a.v ? 'V' : 'F').join(''));
    return;
  }
  if (rel.length >= 2 && !vf.length) {
    q.tipo = 'relacionar'; q.pares = rel; q.textLines = resto;
    if (rel.length > 8) q.errores.push('Máximo 8 parejas para relacionar');
    const izq = rel.map(p => p[0].toLowerCase()), der = rel.map(p => p[1].toLowerCase());
    if (new Set(izq).size < izq.length || new Set(der).size < der.length) q.errores.push('Hay parejas repetidas: cada lado debe ser distinto');
    resumen(rel.map(p => p[0] + ' → ' + p[1]).join('; '));
    return;
  }
  if (vf.length && rel.length) q.errores.push('Mezclaste afirmaciones (V)/(F) y parejas con ->: usa un solo tipo por pregunta');
}

// Búho tutor: [RÁPIDO] / [AL TOQUE], [PASO A PASO] / [RESOLUCIÓN], [DESDE CERO] / [MANZANITAS]
const RX_RES = /^\[\s*(R[AÁ]PIDO|AL\s+TOQUE|DIRECTO|PASO\s+A\s+PASO|RESOLUCI[OÓ]N|DESDE\s+CERO|MANZANITAS|M[AÁ]S\s+F[AÁ]CIL)\s*\]$/i;
const RX_RES_FIN = /^\[\s*(?:FIN\s+(?:DE\s+LA\s+)?RESOLUCI[OÓ]N|\/\s*(?:R[AÁ]PIDO|AL\s+TOQUE|DIRECTO|PASO\s+A\s+PASO|RESOLUCI[OÓ]N|DESDE\s+CERO|MANZANITAS|M[AÁ]S\s+F[AÁ]CIL))\s*\]$/i;
const MAX_RES = 6000;
function claveRes(t) {
  t = sinTildes(t);
  return /rapido|toque|directo/.test(t) ? 'rapido' : /paso|resolucion/.test(t) ? 'pasos' : 'cero';
}

// Lee el texto y devuelve { meta, preguntas: [{num, text, options, correct, errores[]}], avisos[] }
const RX_GRAF_PANEL = /^\[\s*GR[AÁ]FICO(\s+DERECHA)?\s*:\s*([^\]]+)\]$/i;
function parsearTexto(raw) {
  const meta = { curso: '', ciclo: '', tema: '', nombre: '' };
  const preguntas = [], avisos = [];
  let cur = null, lastOpt = null, lectura = null, enLectura = false, etiqueta = '', graf = null, resK = null, optG = null;
  const lecturas = [];
  const lineas = String(raw || '').replace(/\r/g, '').split('\n');
  for (const linea of lineas) {
    const l = linea.trim();
    // Dentro de un [GRÁFICO: …]: las líneas van tal cual hasta [/GRÁFICO] (si aparece otra PREGUNTA, se cerró mal)
    if (graf) {
      if (/^\[\s*\/\s*GR[AÁ]FICO\s*\]$/i.test(l)) { graf.push('[/GRÁFICO]'); graf = null; continue; }
      if (!/^PREGUNTA\s*N?[°º]?\s*\d{1,3}\b/i.test(l)) { if (l) graf.push(l); continue; }
      graf = null;
    }
    // Alternativa con gráfico: "A) [GRÁFICO: función]" y debajo sus líneas, hasta [/GRÁFICO] o la siguiente alternativa
    if (optG) {
      if (/^\[\s*\/\s*GR[AÁ]FICO\s*\]$/i.test(l)) { optG.text += '\n[/GRÁFICO]'; optG = null; continue; }
      if (!l) continue;
      const sig = LETRAS[cur.options.length];
      const corta = /^PREGUNTA\s*N?[°º]?\s*\d{1,3}\b/i.test(l) || (sig && new RegExp('^\\(?' + sig + '\\s*\\)', 'i').test(l)) || /^(?:RESPUESTA|CLAVE|RPTA\.?)\b/i.test(l) || RX_RES.test(l) || /^(TEXTO|LECTURA|FIN\s)/i.test(l);
      if (!corta) {
        MARCA.lastIndex = 0;
        if (MARCA.test(l)) { if (!cur.marcas.includes(cur.options.length - 1)) cur.marcas.push(cur.options.length - 1); }
        MARCA.lastIndex = 0;
        const t = l.replace(MARCA, ' ').trim();
        if (t) optG.text += '\n' + t;
        continue;
      }
      optG.text += '\n[/GRÁFICO]'; optG = null;
    }
    // Dentro de una resolución del Búho tutor: las líneas van tal cual (también las vacías)
    if (resK) {
      if (RX_RES_FIN.test(l)) { resK = null; continue; }
      if (!/^PREGUNTA\s*N?[°º]?\s*\d{1,3}\b/i.test(l) && !/^(TEXTO|LECTURA)\s*(?:N?[°º]?\s*\d{1,3})?\s*[:.]?\s*$/i.test(l) && !RX_RES.test(l)) { if (!/^[-=_*]{3,}$/.test(l)) cur.res[resK].push(l); continue; }
      resK = null;
    }
    if (enLectura && !l) { lectura.lines.push(''); continue; }
    if (!l || /^[-=_*]{3,}$/.test(l)) continue;
    let m;
    // Lectura compartida: "TEXTO 03:" … hasta la PREGUNTA; vale para las preguntas de abajo
    if ((m = l.match(/^(TEXTO|LECTURA)\s*(?:N?[°º]?\s*(\d{1,3}))?\s*[:.]?\s*$/i))) {
      lectura = { titulo: m[1].toUpperCase() + (m[2] ? ' ' + m[2] : ''), lines: [], n: 0 };
      lecturas.push(lectura); enLectura = true; cur = null; lastOpt = null; continue;
    }
    if (/^(FIN\s+(DEL\s+)?(TEXTO|LECTURA)|\[\/(TEXTO|LECTURA)\])$/i.test(l)) { lectura = null; enLectura = false; continue; }
    // Etiqueta opcional (Sinónimos, Antónimos…): vale para las preguntas de abajo hasta otra ETIQUETA; "ETIQUETA:" vacía la quita
    if ((m = l.match(/^\[?\s*ETIQUETA\s*:\s*([^\]]*?)\s*\]?$/i))) {
      etiqueta = /^(ninguna|no|-)$/i.test(m[1]) ? '' : m[1].replace(/\s+/g, ' ').slice(0, 40);
      if (cur && !cur.textLines.length && !cur.options.length) cur.etiqueta = etiqueta;
      continue;
    }
    if (!cur && !enLectura && (m = l.match(/^(CURSO|ASIGNATURA)\s*:\s*(.+)$/i))) { meta.curso = m[2].trim(); continue; }
    if (!cur && !enLectura && (m = l.match(/^(CICLO|AÑO|ANIO|PERIODO)\s*:\s*(.+)$/i))) { meta.ciclo = m[2].trim(); continue; }
    if (!cur && !enLectura && (m = l.match(/^TEMA\s*:?\s*N?[°º]?\s*(\d{1,3})\s*[-–—:.)]?\s*(.*)$/i))) { meta.tema = m[1]; meta.nombre = m[2].trim(); continue; }
    if ((m = l.match(/^PREGUNTA\s*N?[°º]?\s*(\d{1,3})\s*(?:[:.)]\s*(.*))?$/i))) {
      cur = { num: +m[1], textLines: m[2] ? [m[2]] : [], options: [], marcas: [], clave: null, resp: null, lec: lectura, etiqueta };
      if (lectura) lectura.n++;
      preguntas.push(cur); lastOpt = null; enLectura = false; continue;
    }
    if (enLectura) {
      if (RX_GRAF_PANEL.test(l)) lectura.grafico = true;
      if (marcaImagen(l)) lectura.malas = true; else lectura.lines.push(l);
      continue;
    }
    if (!cur) { avisos.push('Línea ignorada (antes de la PREGUNTA 1): "' + l.slice(0, 60) + '"'); continue; }
    if ((m = l.match(RX_RES))) {
      resK = claveRes(m[1]);
      cur.res = cur.res || {};
      if (cur.res[resK]) cur.resDoble = true;
      cur.res[resK] = []; lastOpt = null; continue;
    }
    if ((m = l.match(RX_GRAF_PANEL))) {
      if (lastOpt && !m[1]) cur.grafTarde = true;
      cur.textLines.push('[GRÁFICO' + (m[1] ? ' DERECHA' : '') + ': ' + m[2].trim() + ']');
      graf = cur.textLines; continue;
    }
    const marca = marcaImagen(l);
    if (marca === '[IMAGEN TOCAR]') { cur.tocar = (cur.tocar || 0) + 1; if (cur.options.length) cur.tocarTarde = true; continue; }
    // Ordenar: "ORDEN:" y debajo los pasos en el orden correcto (hasta la siguiente PREGUNTA)
    if ((m = l.match(/^ORDEN\s*(?:CORRECTO)?\s*:\s*(.*)$/i))) { cur.orden = m[1] ? [m[1]] : []; lastOpt = null; continue; }
    if (cur.orden && !/^(?:RESPUESTA|CLAVE|RPTA\.?)\b/i.test(l)) { cur.orden.push(l); continue; }
    if (marca) {
      if (lastOpt && marca === '[IMAGEN]') cur.malas = (cur.malas || 0) + 1;
      else cur.textLines.push(marca);
      continue;
    }
    if ((m = l.match(/^(?:RESPUESTA|CLAVE|RPTA\.?)\s*(?:CORRECTA)?\s*[:=]?\s*\(?([A-Fa-f])\)?\s*$/i))) { cur.clave = m[1].toUpperCase(); cur.resp = m[1]; continue; }
    // Respuesta escrita (pregunta abierta): "RESPUESTA: Karl Ritter | Ritter"
    // (si va antes de las alternativas puede ser parte del enunciado, como RESPUESTA : PREGUNTA en una analogía)
    if ((m = l.match(/^(?:RESPUESTA|RPTA\.?)\s*(?:CORRECTA)?\s*[:=]\s*(.+)$/i))) {
      cur.resp = m[1].trim(); lastOpt = null;
      if (!cur.options.length) cur.respLinea = { l, pos: cur.textLines.length };
      continue;
    }
    const esperada = LETRAS[cur.options.length];
    if (esperada && (m = l.match(/^\(?([A-Fa-f])\s*\)\s*(.*)$/)) && m[1].toUpperCase() === esperada) {
      partirAlternativas(m[2], cur.options.length).forEach((pt, j) => {
        let t = j ? pt.replace(/^\(?[A-F]\s*\)\s*/, '') : pt;
        MARCA.lastIndex = 0;
        if (MARCA.test(t)) { cur.marcas.push(cur.options.length); MARCA.lastIndex = 0; t = t.replace(MARCA, ' ').trim(); }
        lastOpt = { letter: LETRAS[cur.options.length], text: t.trim() };
        // Alternativa que es imagen o gráfico
        if (marcaImagen(lastOpt.text) === '[IMAGEN]') lastOpt.text = '[IMAGEN]';
        const g = lastOpt.text.match(/^\[\s*GR[AÁ]FICO\s*:\s*([^\]]+)\]\s*(.*)$/i);
        if (g) { lastOpt.text = '[GRÁFICO: ' + g[1].trim() + ']' + (g[2].trim() ? '\n' + g[2].trim() : ''); optG = lastOpt; }
        else optG = null;
        cur.options.push(lastOpt);
      });
      continue;
    }
    if (lastOpt) {
      MARCA.lastIndex = 0;
      if (MARCA.test(l)) { if (!cur.marcas.includes(cur.options.length - 1)) cur.marcas.push(cur.options.length - 1); MARCA.lastIndex = 0; }
      const extra = l.replace(MARCA, ' ').trim();
      if (extra) lastOpt.text += ' ' + extra;
    } else cur.textLines.push(l);
  }
  if (optG) optG.text += '\n[/GRÁFICO]';
  lecturas.forEach(x => {
    x.cuerpo = x.lines.join('\n').trim();
    if (!x.n) avisos.push('El ' + x.titulo + ' no tiene preguntas debajo (escribe PREGUNTA … después del texto)');
  });
  preguntas.forEach((q, i) => {
    // RESPUESTA escrita antes de las alternativas: era una línea del enunciado
    if (q.respLinea && q.options.length && !q.clave) { q.textLines.splice(q.respLinea.pos, 0, q.respLinea.l); q.resp = null; }
    delete q.respLinea;
    q.errores = [];
    if (!q.options.length) tipoEspecial(q);
    else {
      if (q.orden) q.errores.push('Una pregunta de ORDEN no lleva alternativas');
      if (q.tocar) q.errores.push('Una pregunta con [IMAGEN TOCAR] no lleva alternativas');
      if (q.textLines.some(l => /\[\[[^\]]+\]\]/.test(l))) q.errores.push('Los espacios [[…]] son para completar sin alternativas; si tiene alternativas, escribe ____');
    }
    if (q.tipo !== 'ordenar') delete q.orden;
    // Búho tutor: cada nivel queda como texto (sin líneas vacías al inicio o al final)
    if (q.res) {
      Object.keys(q.res).forEach(k => {
        const t = q.res[k].join('\n').replace(/^\s*\n+|\n+\s*$/g, '').trim();
        if (t) q.res[k] = t; else delete q.res[k];
        if (t.length > MAX_RES) q.errores.push('La resolución es muy larga (máximo ' + MAX_RES + ' letras por nivel)');
      });
      if (!Object.keys(q.res).length) { delete q.res; q.errores.push('Hay un bloque de resolución vacío: escribe la resolución debajo de [RÁPIDO], [PASO A PASO] o [DESDE CERO]'); }
    }
    if (q.resDoble) q.errores.push('Un mismo nivel de resolución está dos veces');
    delete q.resDoble;
    delete q.tocar; delete q.tocarTarde;
    q.text = q.textLines.join('\n').trim();
    delete q.textLines;
    const x = q.lec; delete q.lec;
    q.lectura = x && x.cuerpo ? '[' + x.titulo + ']\n' + x.cuerpo + '\n[/TEXTO]\n' : '';
    if (x && !x.cuerpo) q.errores.push('El ' + x.titulo + ' está vacío');
    if (x && x.malas) q.errores.push('Por ahora el ' + x.titulo + ' no puede llevar [IMAGEN]; ponla en la pregunta');
    if (x && x.grafico) q.errores.push('Por ahora el ' + x.titulo + ' no puede llevar [GRÁFICO]; ponlo en la pregunta');
    // Sin alternativas y con RESPUESTA: pregunta abierta (el alumno escribe la respuesta)
    const resp = q.resp; delete q.resp;
    if (q.tipo) { /* completar, vf, relacionar, ordenar o tocar: ya se leyó del texto */ }
    else if (!q.options.length && resp) {
      q.abierta = true;
      q.respuestas = resp.split('|').map(r => r.replace(MARCA, ' ').trim()).filter(Boolean);
      q.correct = 0;
      delete q.clave; delete q.marcas;
      if (!q.respuestas.length) q.errores.push('Falta la respuesta');
      if (q.respuestas.length > 10) q.errores.push('Máximo 10 respuestas que valgan');
    } else if (resp && !q.clave) q.errores.push('Esta pregunta tiene alternativas: en RESPUESTA va solo la letra (por ejemplo RESPUESTA: B)');
    if (q.abierta) { /* la respuesta escrita es la clave */ }
    else if (q.clave) {
      const idx = q.options.findIndex(o => o.letter === q.clave);
      if (idx < 0) q.errores.push('La clave ' + q.clave + ' no existe entre las alternativas');
      else if (q.marcas.length && !q.marcas.includes(idx)) q.errores.push('La ✅ y la CLAVE no coinciden');
      else q.correct = idx;
    } else if (q.marcas.length === 1) q.correct = q.marcas[0];
    else if (q.marcas.length > 1) q.errores.push(VARIAS_CLAVES_TXT);
    if (!q.text) q.errores.push('Falta el enunciado');
    if (!q.abierta && q.options.length < 2) q.errores.push(q.options.length ? 'Tiene menos de 2 alternativas' : 'No tiene alternativas. Si es de respuesta abierta, escribe debajo RESPUESTA: y la respuesta (o usa otro tipo: completar, V o F, relacionar, ORDEN)');
    q.options.forEach(o => { if (!o.text) q.errores.push('La alternativa ' + o.letter + ' está vacía'); });
    const marcas = (q.text.match(/^\[IMAGEN( DERECHA)?\]$/gm) || []);
    q.marcasImg = marcas.length;
    if (q.malas) q.errores.push('La marca [IMAGEN] va en el enunciado, antes de las alternativas (o usa [IMAGEN DERECHA])');
    delete q.malas;
    // Gráficos escritos como texto: que estén bien escritos y en el enunciado
    if (q.grafTarde) q.errores.push('El [GRÁFICO] va en el enunciado, antes de las alternativas (o usa [GRÁFICO DERECHA: …])');
    delete q.grafTarde;
    if (window.MCPregunta && MCPregunta.grafico) MCPregunta.grafico.errores(q.text).forEach(er => q.errores.push(er));
    if (window.MCPregunta && MCPregunta.grafico) q.options.forEach(o => { if (/^\[GRÁFICO:/.test(o.text)) MCPregunta.grafico.errores(o.text).forEach(er => q.errores.push('Alternativa ' + o.letter + ': ' + er)); });
    q.marcasAlt = q.options.filter(o => o.text === '[IMAGEN]').length;
    if (/^\[GRÁFICO DERECHA:/m.test(q.text) && (/^\[IMAGEN DERECHA\]$/m.test(q.text) || (q.text.match(/^\[GRÁFICO DERECHA:/gm) || []).length > 1)) q.errores.push('Solo puede haber una imagen o gráfico al lado de las alternativas');
    if (marcas.filter(x => x === '[IMAGEN DERECHA]').length > 1) q.errores.push('Solo puede haber una [IMAGEN DERECHA]');
    if (marcas.length > MAX_IMG) q.errores.push('Máximo ' + MAX_IMG + ' imágenes por pregunta');
    if (q.text && !q.text.replace(/^\[IMAGEN( DERECHA)?\]$/gm, '').trim()) q.errores.push('Falta el enunciado');
    if (q.correct == null && !q.errores.length) q.errores.push(FALTA_CLAVE_TXT);
    if (q.num !== i + 1) avisos.push('La PREGUNTA ' + q.num + ' está en la posición ' + (i + 1) + ' (se numerará como ' + (i + 1) + ')');
  });
  return { meta, preguntas, avisos };
}

const FALTA_CLAVE_TXT = 'Falta marcar la clave con ✅';
const VARIAS_CLAVES_TXT = 'Tiene más de una ✅';
// Clave: una (q.correct) o varias (q.claves, solo en exámenes)
const esClaveP = (q, k) => Array.isArray(q.claves) ? q.claves.includes(k) : k === q.correct;

/* ---------- Vista previa (igual que la web del alumno) ---------- */
// Búho tutor: los niveles que tiene la pregunta, plegados (se abren para revisarlos)
const NIVELES_RES = [['rapido', '⚡ Al toque'], ['pasos', '📝 Paso a paso'], ['cero', '🍎 Desde cero']];
function vistaRes(res) {
  if (!res) return '';
  const ns = NIVELES_RES.filter(n => res[n[0]]);
  if (!ns.length) return '';
  const armar = t => window.MCBuhoTutor ? MCBuhoTutor.armarTexto(t) : MCPregunta.armar(String(t).replace(/^\s*(Paso\s*\d{1,2}\s*[:.)-])/gim, '**$1**')).html;
  return `<details class="pres"><summary>🦉 Búho tutor · ${ns.map(n => n[1]).join(' · ')}</summary>${ns.map(n => `<div class="pres-n"><div class="pres-t">${n[1]}</div><div class="pres-x">${armar(res[n[0]])}</div></div>`).join('')}</details>`;
}
function formatQText(str) {
  let e = esc(str);
  // Etiquetas permitidas: <u> <i> <b> <em> <strong> <sub> <sup> (también una dentro de otra)
  for (var k = 0; k < 3; k++) e = e.replace(/&lt;(u|i|b|em|strong|sub|sup)&gt;([\s\S]*?)&lt;\/\1&gt;/gi, function (x, t, d) { t = t.toLowerCase(); return '<' + t + '>' + d + '</' + t + '>'; });
  e = e.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  e = e.replace(/\*(.+?)\*/g, '<em>$1</em>');
  return e;
}
function renderMath(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
  }
}

const SUB = { parse: null, zonas: {}, borrador: 'mc_panel_borrador', modo: 'tema' };
const PLACE_TEMA = $('subTexto') ? $('subTexto').placeholder : '';

// modo: 'tema' (Libro, Seminarios, Banqueo, Fijas) o 'examen' (Ordinario, CPU, Examen de control)
function initSubir(modo) {
  modo = modo === 'examen' ? 'examen' : 'tema';
  const ta = $('subTexto');
  if (SUB.modo !== modo) {
    ss('set', SUB.borrador, ta.value);
    SUB.modo = modo; SUB.parse = null; SUB.zonas = {};
    SUB.borrador = modo === 'examen' ? 'mc_panel_borrador_examen' : 'mc_panel_borrador';
    ta.value = ss('get', SUB.borrador) || '';
    $('subPaso2').hidden = true; $('subListo').hidden = true; $('subPaso1').hidden = false;
  }
  const ex = modo === 'examen';
  $('subTitulo').textContent = ex ? 'Subir examen' : 'Subir tema';
  $('subIntro').textContent = ex ? 'Pega el examen completo (Ordinario, CPU o Examen de control). Revisas la vista previa, agregas imágenes y publicas.'
    : 'Pega las preguntas en tu formato de siempre. Revisas la vista previa, agregas imágenes y publicas.';
  ta.placeholder = ex ? 'EXAMEN: Ordinario\nCICLO: 2027-I\n\nCURSO: Lenguaje\nTEMA: Lenguaje audiovisual\n\nPREGUNTA 1:\nEnunciado…\nA) Alternativa\nB) Alternativa correcta ✅\nC) Alternativa\nD) Alternativa\nE) Alternativa\n\nCURSO: Literatura\n\nPREGUNTA 6:\n…' : PLACE_TEMA;
  // En examen se ve la guía del examen y, debajo, la misma guía de formato de las preguntas (sin el encabezado del tema)
  $('exAyuda').hidden = !ex; $('temaEncabezado').hidden = ex;
  $('temaAyudaTit').textContent = ex ? 'Formato de las preguntas (lecturas, tablas, imágenes, fórmulas)' : 'Cómo escribir las preguntas (formato y trucos)';
  if ($('subNovAviso')) $('subNovAviso').style.display = ex ? 'none' : '';
  $('subMetaExamen').hidden = !ex;
  if (ex && window.initClavesOpcionales) initClavesOpcionales(); $('subMetaTema').hidden = ex;
  $('subPublicar').textContent = ex ? 'Publicar examen' : 'Publicar tema';
  if (!ta.dataset.listo) {
    ta.dataset.listo = '1';
    const b = ss('get', SUB.borrador); if (b && !ta.value) ta.value = b;
    ta.addEventListener('input', () => ss('set', SUB.borrador, ta.value));
    // Un solo botón "Prompts ▾" (prompt-ia.js): formato (tema o examen según el modo), gráfico e imagen
    const bPrompts = botonPrompts(() => SUB.modo === 'examen' ? 'examen' : 'tema');
    $('subArchivo').closest('label').after(bPrompts);
    // «Ordenar con IA» (prompt-ia.js + supabase/funciones/ordenar-preguntas): Gemini lo formatea directo
    bPrompts.after(botonOrdenarIA(() => SUB.modo === 'examen' ? 'examen' : 'tema', ta));
    $('subArchivo').addEventListener('change', async e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      if (f.size > 2000000) { toast('El archivo es muy grande', true); return; }
      ta.value = await f.text(); ss('set', SUB.borrador, ta.value);
      toast('Archivo cargado: ' + f.name);
    });
    $('subRevisar').addEventListener('click', revisarTexto);
    $('subVolver').addEventListener('click', () => { $('subPaso2').hidden = true; $('subPaso1').hidden = false; window.scrollTo(0, 0); });
    $('subPublicar').addEventListener('click', () => SUB.modo === 'examen' ? publicarExamen() : publicarTema());
    ['subCurso', 'subCiclo', 'subNum', 'subNombre', 'subDestino', 'exTipo', 'exCiclo', 'exParte'].forEach(id => $(id).addEventListener('input', validarMeta));
    // Crédito: solo Seminarios y Banqueo; se recuerda el último
    try { $('subCredito').value = localStorage.getItem('mc_panel_credito') || ''; } catch (e) {}
    const verCredito = () => { $('subCreditoBox').hidden = !conCredito(); };
    $('subDestino').addEventListener('change', verCredito); $('subDestino').addEventListener('input', verCredito); verCredito();
  }
  const actual = $('subCurso').value;
  $('subCurso').innerHTML = '<option value="">— Elige el curso —</option>' + CURSOS.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('');
  $('subCurso').value = actual;
}

function revisarTexto() {
  const ex = SUB.modo === 'examen';
  const r = ex ? parsearExamen($('subTexto').value) : parsearTexto($('subTexto').value);
  if (!r.preguntas.length) { toast('No encontré preguntas. Revisa que cada una empiece con "PREGUNTA 1:"', true); return; }
  // conservar imágenes ya pegadas (por pregunta y posición)
  const previas = {};
  Object.keys(SUB.zonas).forEach(k => { previas[k] = SUB.zonas[k].estado(); });
  SUB.parse = r;
  if (ex) {
    $('exTipo').value = r.meta.tipo || $('exTipo').value;
    $('exCiclo').value = normalizarCiclo(r.meta.ciclo) || $('exCiclo').value;
    $('exParte').value = r.meta.parte || $('exParte').value;
  } else {
    $('subCurso').value = detectarCurso(r.meta.curso) || $('subCurso').value;
    $('subCiclo').value = normalizarCiclo(r.meta.ciclo) || $('subCiclo').value;
    $('subNum').value = r.meta.tema ? pad2(r.meta.tema) : $('subNum').value;
    $('subNombre').value = r.meta.nombre || $('subNombre').value;
  }

  // Agregando a un tema publicado: la numeración sigue desde donde quedó el tema
  const ini = !ex && SUB.agregar ? SUB.agregar.n : 0;
  if (ini) r.avisos = r.avisos.filter(a => !/está en la posición/.test(a))
    .concat(r.preguntas.map((q, i) => q.num && q.num !== ini + i + 1 ? 'La PREGUNTA ' + q.num + ' quedará como la ' + (ini + i + 1) + ' del tema' : null).filter(Boolean));
  const errores = r.preguntas.filter(q => q.errores.length).length;
  $('subAvisos').innerHTML =
    (errores ? `<div class="banner warn"><div><b>${ex ? 'Revisa la' + (errores > 1 ? 's preguntas ' : ' pregunta ') + esc(listaNums(r.preguntas.filter(q => q.errores.length).map(q => q.num))) : errores + ' pregunta' + (errores > 1 ? 's tienen' : ' tiene') + ' errores'}.</b> Corrígelas en el texto y vuelve a revisar.</div></div>` : '') +
    (r.avisos.length ? `<div class="banner info"><div>${r.avisos.slice(0, 6).map(esc).join('<br>')}${r.avisos.length > 6 ? '<br>…' : ''}</div></div>` : '');

  // Vista previa: un recuadro por cada [IMAGEN]; sin marcas, uno debajo del enunciado (como antes)
  // Preguntas del mismo TEXTO: la lectura se muestra una vez, en la primera
  const rango = {};
  r.preguntas.forEach((q, i) => { const n = ex ? q.num : ini + i + 1; if (q.lectura) { const x = rango[q.lectura] = rango[q.lectura] || [n, n]; x[1] = n; } });
  const txtRango = l => { const x = rango[l]; return x[0] === x[1] ? 'pregunta ' + x[0] : 'preguntas ' + x[0] + ' a ' + x[1]; };
  const visto = {};
  $('subLista').innerHTML = r.preguntas.map((q, i) => {
    const k = q.lectura ? (visto[q.lectura] = (visto[q.lectura] || 0) + 1) : 0;
    const sigue = k > 1;
    // La lectura va arriba; el número de la pregunta, debajo de ella (justo antes del enunciado)
    const lec = k === 1 ? MCPregunta.armar(q.lectura, { lecPos: txtRango(q.lectura) }).html : '';
    const v = MCPregunta.armar(q.text, { marca: (k, der) => `<div class="pimg" data-z="${i}|${k}"></div>` });
    const opts = q.tipo
      ? `<div class="popt ok pab ptipo"><span class="l">R</span><div>${q.tipo === 'tocar' ? `<div class="pimg" data-z="${i}|t"></div><div class="ptoc-ayuda hint">Pega la imagen y luego tócala donde está la respuesta.</div>` : MCPregunta.solucion(q)}</div></div><div class="hint">${esc(MCPregunta.nombreTipo(q))}: ${AYUDA_TIPO[q.tipo]}</div>`
      : q.abierta
      ? `<div class="popt ok pab"><span class="l">R</span><span>${q.respuestas.map(formatQText).join('<i class="pab-o"> o </i>')}</span><span class="chk">✓</span></div><div class="hint">Respuesta abierta: el alumno la escribe. No importan tildes ni mayúsculas.</div>`
      : q.options.map((o, k) => `<div class="popt ${esClaveP(q, k) ? 'ok' : ''}"><span class="l">${esc(o.letter)}</span><span class="text">${o.text === '[IMAGEN]' ? `<div class="pimg" data-z="${i}|a${k}"></div>` : MCPregunta.figAlt(o.text) != null ? MCPregunta.figAlt(o.text) : formatQText(o.text)}</span>${esClaveP(q, k) ? '<span class="chk">✓</span>' : ''}</div>`).join('') + (q.sinClave ? '<span class="ppend">Clave pendiente</span>' : '');
    return `
    <article class="pcard ${q.errores.length ? 'bad' : ''} ${k ? 'en-texto' : ''} ${sigue ? 'sigue' : ''}">
      ${lec}
      ${sigue ? `<div class="plec-sig">${esc(q.lectura.split('\n')[0].replace(/[\[\]]/g, ''))} · ${txtRango(q.lectura)} (misma lectura de arriba)</div>` : ''}
      <div class="qnum2">${ex ? esc(q.num) : ini + i + 1}</div>${q.etiqueta ? `<span class="qetq">${esc(q.etiqueta)}</span>` : ''}${ex ? `<div class="hint" style="margin:-4px 0 8px;">${esc(q.asignatura || '¿curso?')}${q.tema ? ' · ' + esc(q.tema) : ''}</div>` : ''}
      ${q.errores.length ? `<div class="perr">⚠ ${q.errores.map(esc).join(' · ')}</div>` : ''}
      <div class="ptext">${v.html}</div>
      ${q.marcasImg ? '' : `<div class="pimg" data-z="${i}|g"></div>`}
      ${v.derecha ? `<div class="pder"><div>${opts}</div><div><div class="hint">Al lado de las alternativas</div>${v.derecha}</div></div>` : `<div class="popts ${!q.abierta && MCPregunta.conFiguras(q.options) ? 'popts-figs mcq-figs' : !q.abierta && MCPregunta.cortas(q.options) ? 'popts-cortas mcq-cortas' : ''}">${opts}</div>`}
      ${vistaRes(q.res)}
    </article>`;
  }).join('');
  SUB.zonas = {};
  const tocarPrev = SUB.tocar || {};
  SUB.tocar = {};
  $('subLista').querySelectorAll('.pimg').forEach(el => {
    const k = el.dataset.z;
    const toc = /\|t$/.test(k) ? +k.split('|')[0] : null;
    const z = SUB.zonas[k] = crearZonaImagen(el, { actual: '', onChange: () => { if (toc != null) pintarTocar(toc); validarMeta(); } });
    if (previas[k] && previas[k].cambio === 'nueva') {
      z.recibirPreparada(previas[k].img);
      if (toc != null && tocarPrev[toc]) SUB.tocar[toc] = tocarPrev[toc];
    }
    if (toc != null) pintarTocar(toc);
  });
  $('subLista').querySelectorAll('.ptext').forEach((el, i) => MCPregunta.llenarHuecos(el, r.preguntas[i]));
  // Con [IMAGEN DERECHA] las alternativas van dentro de .pder, no de .popts
  $('subLista').querySelectorAll('.pcard').forEach((el, i) => { const q = r.preguntas[i], l = el.querySelector('.popts') || el.querySelector('.pder > div'); if (q && !q.abierta && l) MCPregunta.analogias(l, q); });
  renderMath($('subLista'));
  $('subPaso1').hidden = true; $('subPaso2').hidden = false;
  validarMeta();
  window.scrollTo(0, 0);
}

const AYUDA_TIPO = {
  completar: 'el alumno escribe en cada espacio. No importan tildes ni mayúsculas; con | van otras que también valen.',
  vf: 'el alumno marca V o F en cada afirmación. Acierta si todas están bien.',
  relacionar: 'la columna de la derecha sale mezclada y el alumno une cada pareja.',
  ordenar: 'los pasos salen mezclados y el alumno los toca en orden.',
  tocar: 'el alumno toca la imagen; acierta si toca dentro del círculo.'
};
// Pregunta de tocar: sobre la imagen pegada, toca para marcar la respuesta y ajusta el tamaño del círculo
function pintarTocar(i) {
  const z = SUB.zonas[i + '|t'];
  if (!z) return;
  const el = z.el, prev = el.querySelector('.iz-prev'), card = el.closest('.pcard');
  const ayuda = card && card.querySelector('.ptoc-ayuda');
  let ctrl = card && card.querySelector('.ptoc');
  if (!prev) { if (ctrl) ctrl.remove(); if (ayuda) ayuda.textContent = 'Pega la imagen y luego tócala donde está la respuesta.'; delete SUB.tocar[i]; return; }
  const zona = SUB.tocar[i];
  prev.classList.add('ptoc-img');
  let c = prev.querySelector('.ptoc-c');
  if (!c) {
    // el círculo va junto a la imagen (sin el borde blanco del recuadro)
    const img = prev.querySelector('img'), w = document.createElement('span');
    w.className = 'ptoc-w'; if (img) { img.before(w); w.appendChild(img); } else prev.appendChild(w);
    c = document.createElement('span'); c.className = 'ptoc-c'; w.appendChild(c);
  }
  c.hidden = !zona;
  if (zona) { c.style.left = zona.x * 100 + '%'; c.style.top = zona.y * 100 + '%'; c.style.width = zona.r * 200 + '%'; }
  if (ayuda) ayuda.innerHTML = zona ? '<b>Listo.</b> Toca otra vez para mover el círculo.' : '<b>Ahora toca la imagen</b> donde está la respuesta.';
  if (!prev.dataset.toc) {
    prev.dataset.toc = '1';
    prev.addEventListener('click', e => {
      const img = prev.querySelector('img'); if (!img) return;
      const b = img.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      if (x < 0 || y < 0 || x > 1 || y > 1) return;
      SUB.tocar[i] = { x: Math.round(x * 1000) / 1000, y: Math.round(y * 1000) / 1000, r: (SUB.tocar[i] && SUB.tocar[i].r) || 0.08 };
      pintarTocar(i); validarMeta();
    });
  }
  if (!ctrl) {
    ctrl = document.createElement('label'); ctrl.className = 'ptoc';
    ctrl.innerHTML = '<span>Tamaño del círculo</span><input type="range" min="3" max="30" step="1">';
    el.after(ctrl);
    ctrl.querySelector('input').addEventListener('input', e => {
      if (!SUB.tocar[i]) return;
      SUB.tocar[i].r = +e.target.value / 100; pintarTocar(i);
    });
  }
  ctrl.hidden = !zona;
  ctrl.querySelector('input').value = Math.round(((zona && zona.r) || 0.08) * 100);
}

function validarMeta() {
  if (!SUB.parse) return;
  if (SUB.modo === 'examen') return validarMetaExamen();
  const curso = $('subCurso').value, ciclo = normalizarCiclo($('subCiclo').value), num = $('subNum').value.trim(), nombre = $('subNombre').value.trim();
  const errs = [];
  if (!curso) errs.push('elige el curso');
  if (!/^\d{4}-(I|II|III)$/.test(ciclo)) errs.push('el ciclo debe ser como 2027-I');
  if (!/^\d{1,3}$/.test(num)) errs.push('pon el número de tema');
  if (!nombre) errs.push('pon el nombre del tema');
  const malas = SUB.parse.preguntas.filter(q => q.errores.length).length;
  if (malas) errs.push('corrige ' + malas + ' pregunta' + (malas > 1 ? 's' : ''));
  const abiertas = SUB.parse.preguntas.filter(q => q.abierta).length;
  if (abiertas && !conCredito()) errs.push('las preguntas sin alternativas (respuesta escrita, completar, V o F, relacionar, ordenar, tocar) solo van en Seminarios o Banqueo (elige el destino o ponles alternativas)');
  const sinImg = Object.keys(SUB.zonas).filter(k => !/\|g$/.test(k) && SUB.zonas[k].estado().cambio !== 'nueva').length;
  const sinZona = SUB.parse.preguntas.filter((q, i) => q.tipo === 'tocar' && SUB.zonas[i + '|t'] && SUB.zonas[i + '|t'].estado().cambio === 'nueva' && !SUB.tocar[i]).length;
  if (sinZona) errs.push('toca en la imagen dónde está la respuesta (' + sinZona + ' pregunta' + (sinZona > 1 ? 's' : '') + ' de tocar)');
  if (sinImg) errs.push('pega ' + (sinImg === 1 ? 'la imagen que falta' : 'las ' + sinImg + ' imágenes que faltan'));
  const n = SUB.parse.preguntas.length;
  $('subResumen').innerHTML = errs.length
    ? `<span class="bad">Falta: ${errs.join(', ')}.</span>`
    : (SUB.agregar && SUB.agregar.carpeta === carpetaDestino(curso, $('subDestino').value) && SUB.agregar.anio === ciclo && SUB.agregar.tema === pad2(num))
    ? `<b>${n} pregunta${n > 1 ? 's' : ''} nueva${n > 1 ? 's' : ''}</b> (de la ${SUB.agregar.n + 1} a la ${SUB.agregar.n + n}) para ${esc(NOMBRE[curso])} · ${esc(ciclo)} · Tema ${esc(pad2(num))}${DESTINO_TXT[$('subDestino').value] ? ' · <b>' + DESTINO_TXT[$('subDestino').value].slice(3) + '</b>' : ''}`
    : `<b>${n} pregunta${n > 1 ? 's' : ''}</b> para ${esc(NOMBRE[curso])} · ${esc(ciclo)} · Tema ${esc(pad2(num))}${DESTINO_TXT[$('subDestino').value] ? ' · <b>' + DESTINO_TXT[$('subDestino').value].slice(3) + '</b>' : ''}`;
  $('subPublicar').disabled = !!errs.length;
}

// Carpeta donde se guarda según el destino: quimica · quimica--seminarios · quimica--banqueo
function carpetaDestino(curso, destino) {
  // Ordinario (prospecto): quimica--prospecto (su Banco de Fijas también va ahí) · quimica--banqueo-ord
  if (destino === 'prospecto' || destino === 'fijas-ord') return curso + '--prospecto';
  if (destino === 'banqueo-ord') return curso + '--banqueo-ord';
  return destino === 'seminario' ? curso + '--seminarios' : destino === 'banqueo' ? curso + '--banqueo' : curso;
}
function conCredito() { return ['seminario', 'banqueo', 'banqueo-ord'].indexOf($('subDestino').value) >= 0; }
function esFijas(d) { return d === 'fijas' || d === 'fijas-ord'; }
const DESTINO_TXT = { fijas: ' · Banco de Fijas', seminario: ' · Seminarios', banqueo: ' · Banqueo', prospecto: ' · Ordinario · Prospecto', 'banqueo-ord': ' · Ordinario · Banqueo', 'fijas-ord': ' · Ordinario · Banco de Fijas' };

// ruta(q, ext) → dónde va cada imagen; base(q) → campos de la pregunta además de text/options/correct
function armarPreguntas(carpeta, anio, tema, nombre) {
  return armarConImagenes((q, ext) => imgRuta(carpeta, anio, tema, ext), () => ({ topic: NOMBRE[partesCarpeta(carpeta).curso] + ' · ' + nombre }));
}
function armarConImagenes(ruta, base) {
  const imagenes = [];
  const subir = (q, st) => {
    const path = ruta(q, st.img.ext);
    imagenes.push({ path, data: st.img.dataUrl });
    return path;
  };
  const preguntas = SUB.parse.preguntas.map((q, i) => {
    // Cada [IMAGEN] se cambia por la ruta de la imagen pegada ahí
    let k = 0;
    const text = q.text.replace(/^\[IMAGEN( DERECHA)?\]$/gm, (x, der) => {
      const z = SUB.zonas[i + '|' + (k++)], st = z && z.estado();
      return st && st.cambio === 'nueva' ? '[IMG' + (der ? '-DER' : '') + ':' + subir(q, st) + ']' : '';
    });
    const out = Object.assign(base(q), { text: q.lectura + text + (q.etiqueta ? '\n[ETIQUETA: ' + q.etiqueta + ']' : ''), options: q.options.map((o, k) => {
      // Alternativa [IMAGEN]: la imagen pegada en su recuadro
      if (o.text !== '[IMAGEN]') return { letter: o.letter, text: o.text };
      const z = SUB.zonas[i + '|a' + k], st = z && z.estado();
      return { letter: o.letter, text: st && st.cambio === 'nueva' ? '[IMG:' + subir(q, st) + ']' : '' };
    }), correct: q.correct });
    if (q.sinClave) Object.assign(out, { correct: null, sinClave: true });
    if (Array.isArray(q.claves)) Object.assign(out, { correct: q.claves[0], claves: q.claves.slice() });
    if (q.abierta) Object.assign(out, { abierta: true, respuestas: q.respuestas.slice(), options: [], correct: 0 });
    if (q.tipo) out.tipo = q.tipo;
    if (q.res) out.res = Object.assign({}, q.res);
    if (q.tipo === 'completar') out.huecos = q.huecos.map(h => h.slice());
    if (q.tipo === 'vf') out.afirmaciones = q.afirmaciones.map(a => ({ texto: a.texto, v: a.v }));
    if (q.tipo === 'relacionar') out.pares = q.pares.map(p => p.slice());
    if (q.tipo === 'ordenar') out.orden = q.orden.slice();
    if (q.tipo === 'tocar') {
      const zt = SUB.zonas[i + '|t'] && SUB.zonas[i + '|t'].estado();
      if (zt && zt.cambio === 'nueva') out.imagen = subir(q, zt);
      out.zona = Object.assign({}, SUB.tocar[i]);
    }
    const st = SUB.zonas[i + '|g'] && SUB.zonas[i + '|g'].estado();
    if (st && st.cambio === 'nueva') out.graphic = imgHtml(subir(q, st));
    return out;
  });
  return { preguntas, imagenes };
}

async function publicarTema() {
  const destino = $('subDestino').value;
  const carpeta = carpetaDestino($('subCurso').value, destino), anio = normalizarCiclo($('subCiclo').value), tema = pad2($('subNum').value.trim()), nombre = $('subNombre').value.trim();
  const btn = $('subPublicar');
  btn.disabled = true; btn.innerHTML = '<span class="spin-s"></span> Revisando…';
  try {
    // ¿Ya existe el tema?
    let existente = null, temasCurso = null;
    if (esFijas(destino)) {
      try { existente = ((await api('archivo', { carpeta, anio: anio + '-fijas' })).temas || []).find(t => pad2(t.num) === tema) || null; } catch (e) { existente = null; }
    } else {
      const man = await api('archivo', { carpeta });
      temasCurso = (man.manifest || []).reduce((n, x) => n + (+x.temas || 0), 0);
      if ((man.manifest || []).some(x => x.id === anio)) {
        const temas = (await api('archivo', { carpeta, anio })).temas || [];
        existente = temas.find(t => pad2(t.num) === tema) || null;
      }
    }
    let modo = 'nuevo';
    const ag = SUB.agregar;
    if (existente && ag && ag.carpeta === carpeta && ag.anio === anio && ag.tema === tema) modo = 'agregar';
    else if (existente) {
      modo = await elegirModo(existente, SUB.parse.preguntas.length);
      if (!modo) { btn.disabled = false; btn.textContent = 'Publicar tema'; return; }
    }
    const { preguntas, imagenes } = armarPreguntas(carpeta, anio, tema, nombre);
    btn.innerHTML = '<span class="spin-s"></span> ' + (imagenes.length ? `Subiendo ${imagenes.length} imagen${imagenes.length > 1 ? 'es' : ''} y publicando…` : 'Publicando…');
    const credito = conCredito() ? $('subCredito').value.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
    if (conCredito()) { try { localStorage.setItem('mc_panel_credito', credito); } catch (e) {} }
    const r = await api('publicarTema', { carpeta, curso: NOMBRE[carpeta], anio, tema, nombre, credito, modo, destino: esFijas(destino) ? 'fijas' : 'libro', preguntas: JSON.stringify(preguntas), imagenes: JSON.stringify(imagenes) });
    delete cacheManifest[carpeta]; delete cacheArchivos[carpeta + '|' + anio];
    ss('del', SUB.borrador);
    SUB.agregar = null; pintarAgregando();
    const url = SITE_ROOT + rutaWeb(carpeta) + '/tema.html?year=' + encodeURIComponent(anio) + '&tema=' + encodeURIComponent(tema);
    $('subPaso2').hidden = true;
    $('subListo').hidden = false;
    $('subListo').innerHTML = `<div class="done">
        <div class="ico">${ICON_OK}</div>
        <div class="eyebrow">Publicado</div>
        <h3>¡Tema ${esc(tema)} publicado!</h3>
        <p><b style="color:#f5ffcc">${esc(NOMBRE[partesCarpeta(carpeta).curso])} · ${esc(anio)}${DESTINO_TXT[destino] || ''} · ${esc(nombre)}</b><br>
        ${modo === 'agregar' ? (preguntas.length === 1 ? 'Se agregó 1 pregunta' : 'Se agregaron ' + preguntas.length + ' preguntas') + '; el tema ahora tiene ' + r.preguntasTema + '.' : r.preguntasTema + ' preguntas' + (imagenes.length ? ' y ' + imagenes.length + ' imagen' + (imagenes.length > 1 ? 'es' : '') : '') + '.'}
        ${destino === 'fijas-ord' ? 'Lo usan las Fijas de Ordinario del curso.' : destino === 'fijas' ? 'Para usarlo, en <b>Cursos → Repaso y Fijas</b> elige "Banco de Fijas propio".' : `El año ${esc(anio)} tiene ${r.temas} tema${r.temas > 1 ? 's' : ''}.`}<br>Los alumnos lo verán en 1 a 10 minutos.</p>
        <div class="mfoot" style="justify-content:center;">
          <a class="rbtn link" href="${esc(url)}" target="_blank" rel="noopener">Ver en la web ${ICON_EXT}</a>
          <button type="button" class="btn-main" id="subOtro">Subir otro tema</button>
        </div></div>`;
    // Aviso a los alumnos: solo temas nuevos (no Fijas). El primer tema de un curso avisa "curso nuevo".
    // Ordinario está en beta: sus temas no avisan a todos los alumnos
    if (modo === 'nuevo' && !esFijas(destino) && !/--(prospecto|banqueo-ord)$/.test(carpeta)) {
      const res = document.createElement('div'); res.className = 'nv-res'; res.textContent = 'Avisando a los alumnos…';
      $('subListo').querySelector('.mfoot').before(res);
      const d = { tipo: temasCurso === 0 && !/--/.test(carpeta) ? 'curso' : 'tema', carpeta, curso: NOMBRE[carpeta], anio, tema, nombre };
      avisarNovedad(d).then(r => pintarResultadoNovedad(res, d, r), () => pintarResultadoNovedad(res, d, { ok: false, motivo: 'error' }));
    }
    $('subOtro').addEventListener('click', () => {
      $('subTexto').value = ''; SUB.parse = null; SUB.zonas = {};
      $('subListo').hidden = true; $('subPaso1').hidden = false;
    });
    window.scrollTo(0, 0);
  } catch (e) {
    toast(e.message === 'TEMA_EXISTE' ? 'Ese tema ya existe; vuelve a publicar y elige qué hacer.' : e.message, true);
  }
  btn.disabled = false; btn.textContent = 'Publicar tema';
  validarMeta();
}

// Franja "Agregando preguntas al Tema …" (viene de Editar preguntas → Agregar preguntas)
function pintarAgregando() {
  let el = $('subAgregando');
  if (!el) {
    el = document.createElement('div'); el.id = 'subAgregando'; el.className = 'banner info';
    $('subPaso1').prepend(el);
  }
  const ag = SUB.agregar;
  el.style.display = ag ? '' : 'none';
  if (!ag) return;
  el.innerHTML = `<div style="flex:1;">Agregando preguntas al <b>Tema ${+ag.tema} · ${esc(ag.nombre)}</b> (${esc(ag.titulo)}), que ya tiene ${ag.n} pregunta${ag.n === 1 ? '' : 's'}. Pega solo las nuevas: se agregarán al final.</div><button type="button" class="btn-ghost" id="subAgNo">Cancelar</button>`;
  $('subAgNo').addEventListener('click', () => { SUB.agregar = null; pintarAgregando(); });
}

// Pregunta qué hacer si el tema ya existe → 'reemplazar' | 'agregar' | null
function elegirModo(existente, nuevas) {
  return new Promise(resolve => {
    const o = document.createElement('div');
    o.className = 'ov';
    const n = existente.questions.length;
    o.innerHTML = `<div class="mcard" style="max-width:520px;">
      <div class="eyebrow" style="color:var(--amber)">Este tema ya existe</div>
      <h3>Tema ${esc(existente.num)} · ${esc(existente.name)}</h3>
      <p class="sub" style="margin-top:6px;">Ya tiene <b>${n} pregunta${n > 1 ? 's' : ''}</b> publicadas. ¿Qué hago con las ${nuevas} nuevas?</p>
      <div class="modo-op" data-m="reemplazar"><b>Reemplazar el tema completo</b><span>Quedarán solo las ${nuevas} nuevas (y el nombre nuevo).</span></div>
      <div class="modo-op" data-m="agregar"><b>Agregar al final</b><span>El tema quedará con ${n + nuevas} preguntas.</span></div>
      <div class="mfoot"><button type="button" class="btn-ghost" data-m="">Cancelar</button></div>
    </div>`;
    document.body.appendChild(o);
    o.addEventListener('click', e => {
      const b = e.target.closest('[data-m]');
      if (!b && e.target !== o) return;
      o.remove(); resolve(b ? (b.dataset.m || null) : null);
    });
  });
}
