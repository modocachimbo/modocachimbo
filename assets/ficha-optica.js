/* =========================================================
   Modo Cachimbo · Lector de la ficha óptica (foto → respuestas)
   ---------------------------------------------------------
   Lee la «Hoja de respuestas» que sale en el PDF del simulacro
   (assets/descarga-pdf.js · armarFichas): 4 cuadros negros en las
   esquinas y 4 columnas × 20 filas de burbujas A–E (80 por ficha).
   1) Busca los 4 cuadros negros (manchas oscuras, macizas y cuadradas).
   2) Con ellos endereza la hoja (homografía) y prueba los 4 giros:
      se queda con el que hace calzar las líneas impresas de la ficha.
   3) Mide qué tan rellena está cada burbuja.
   MCFicha.leer(imagen, { ficha: 0, total: 80 }) →
     { ok, resp: [k|null…], dudas: [i…], dobles: [i…], mensaje }
   Usa el motor de OptiCheck si está cargado (assets/opticheck-omr.js); si no, el lector propio.
   La geometría es la misma de descarga-pdf.js (OPTI y MK): si cambia allá, cambiar aquí.
   ========================================================= */
(function () {
  if (window.MCFicha) return;
  var P = { cols: 4, rows: 20, opts: 5, x0: 0.0558, dx: 0.0385, dcol: 0.2522, y0: 0.0292, dy: 0.04938, r: 0.0150, aspect: 0.75854, vlines: [0, 0.2413, 0.4916, 0.7441, 1], mk: [0.35769, 0.26906, 0.96538, 0.95131] };
  var MK = { x0: 14, y0: 14.2, x1: 283, s: 7 }, Wm = MK.x1 - MK.x0, Hm = Wm * (P.aspect * (P.mk[2] - P.mk[0]) / (P.mk[3] - P.mk[1]));
  MK.y1 = MK.y0 + Hm;
  var BX = { l: MK.x0 + P.mk[0] * Wm, t: MK.y0 + P.mk[1] * Hm, w: (P.mk[2] - P.mk[0]) * Wm, h: (P.mk[3] - P.mk[1]) * Hm };
  var ESQ = [[MK.x0, MK.y0], [MK.x1, MK.y0], [MK.x1, MK.y1], [MK.x0, MK.y1]];   // sup. izq., sup. der., inf. der., inf. izq. (mm)

  // Homografía de 4 puntos: mm de la hoja → píxeles de la foto
  function homografia(de, a) {
    var M = [], i;
    for (i = 0; i < 4; i++) {
      var x = de[i][0], y = de[i][1], u = a[i][0], v = a[i][1];
      M.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
      M.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    for (var c = 0; c < 8; c++) {
      var p = c; for (i = c + 1; i < 8; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
      var t = M[c]; M[c] = M[p]; M[p] = t;
      if (Math.abs(M[c][c]) < 1e-12) return null;
      for (i = 0; i < 8; i++) if (i !== c) { var f = M[i][c] / M[c][c]; for (var j = c; j < 9; j++) M[i][j] -= f * M[c][j]; }
    }
    var h = []; for (i = 0; i < 8; i++) h.push(M[i][8] / M[i][i]); h.push(1);
    return function (x, y) { var w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
  }

  function grises(img) {
    var max = 1500, s = Math.min(1, max / Math.max(img.width, img.height));
    var W = Math.max(1, Math.round(img.width * s)), H = Math.max(1, Math.round(img.height * s));
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0, W, H);
    var d = cx.getImageData(0, 0, W, H).data, g = new Uint8Array(W * H);
    for (var i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (d[j] * 299 + d[j + 1] * 587 + d[j + 2] * 114) / 1000;
    return { g: g, W: W, H: H };
  }
  function otsu(g) {
    var hist = new Array(256).fill(0), i, N = g.length;
    for (i = 0; i < N; i++) hist[g[i]]++;
    var sum = 0; for (i = 0; i < 256; i++) sum += i * hist[i];
    var sB = 0, wB = 0, best = 0, T = 128;
    for (i = 0; i < 256; i++) {
      wB += hist[i]; if (!wB) continue; var wF = N - wB; if (!wF) break;
      sB += i * hist[i]; var mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF);
      if (v > best) { best = v; T = i; }
    }
    return T;
  }
  // Manchas oscuras macizas y cuadradas (candidatas a cuadros negros)
  function cuadros(G, T) {
    var W = G.W, H = G.H, g = G.g, vis = new Uint8Array(W * H), out = [], pila = new Int32Array(W * H), N = W * H;
    var minA = N * 0.00004, maxA = N * 0.02;
    for (var s = 0; s < N; s++) {
      if (vis[s] || g[s] >= T) continue;
      var n = 0, top = 0, x0 = W, y0 = H, x1 = 0, y1 = 0, sx = 0, sy = 0, sg = 0;
      pila[top++] = s; vis[s] = 1;
      while (top) {
        var p = pila[--top], x = p % W, y = (p - x) / W;
        n++; sx += x; sy += y; sg += g[p];
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x > 0 && !vis[p - 1] && g[p - 1] < T) { vis[p - 1] = 1; pila[top++] = p - 1; }
        if (x < W - 1 && !vis[p + 1] && g[p + 1] < T) { vis[p + 1] = 1; pila[top++] = p + 1; }
        if (y > 0 && !vis[p - W] && g[p - W] < T) { vis[p - W] = 1; pila[top++] = p - W; }
        if (y < H - 1 && !vis[p + W] && g[p + W] < T) { vis[p + W] = 1; pila[top++] = p + W; }
      }
      if (n < minA || n > maxA) continue;
      var bw = x1 - x0 + 1, bh = y1 - y0 + 1, asp = bw / bh;
      if (bw < 5 || bh < 5 || asp < 0.45 || asp > 2.2 || n / (bw * bh) < 0.6) continue;
      // Un cuadrado girado llena la mitad de su caja: se mide lo macizo con el área frente al tamaño
      var lado = Math.sqrt(n), lleno = n / (bw * bh);
      out.push({ x: sx / n, y: sy / n, a: n, lado: lado, lleno: lleno, gris: sg / n });
    }
    return out;
  }
  function elegirEsquinas(c) {
    if (c.length < 4) return null;
    var maxA = Math.max.apply(null, c.map(function (o) { return o.a; }));
    var L = c.filter(function (o) { return o.a >= maxA * 0.25; });
    if (L.length < 4) return null;
    var f = [function (o) { return -(o.x + o.y); }, function (o) { return o.x - o.y; }, function (o) { return o.x + o.y; }, function (o) { return o.y - o.x; }];
    var r = f.map(function (fn) { return L.reduce(function (b, o) { return fn(o) > fn(b) ? o : b; }); });
    if (new Set(r).size < 4) return null;
    return r;   // en la foto: sup. izq., sup. der., inf. der., inf. izq.
  }
  function muestra(G, pt) {
    var x = Math.round(pt[0]), y = Math.round(pt[1]);
    if (x < 0 || y < 0 || x >= G.W || y >= G.H) return 255;
    return G.g[y * G.W + x];
  }
  // ¿Qué tan bien calzan las líneas impresas de la ficha con este giro?
  function calce(G, H) {
    var s = 0, n = 0;
    P.vlines.forEach(function (fx) {
      var lx = BX.l + fx * BX.w;
      for (var k = 1; k < 20; k++) {
        var y = BX.t + BX.h * k / 20, lin = 255;
        for (var d = -0.6; d <= 0.6; d += 0.3) lin = Math.min(lin, muestra(G, H(lx + d, y)));
        var fondo = (muestra(G, H(lx - 2.5, y)) + muestra(G, H(lx + 2.5, y))) / 2;
        s += fondo - lin; n++;
      }
    });
    return s / n;
  }

  // Con el motor de OptiCheck (assets/opticheck-omr.js), que ya conoce esta ficha; si no cargó, el lector propio de abajo
  function leer(img, op) {
    op = op || {};
    if (window.OMR && OMR.CACHIMBO_PROFILE) {
      try {
        var Pc = OMR.CACHIMBO_PROFILE, d = OMR.detect(img, Pc);
        if (d.mode === 'manual') return leerPropio(img, op);   // si OptiCheck no ubica la hoja, se intenta con el lector propio
        var wp = OMR.warp(img, d.corners, 900, Math.round(900 * Pc.aspect)), rd = OMR.read(wp, Pc);
        var ini0 = (op.ficha || 0) * 80, tot0 = op.total || 80, out = { ok: true, resp: [], dudas: [], dobles: [] };
        rd.answers.forEach(function (a, k) {
          var qi = ini0 + k; if (qi >= tot0) return;
          out.resp[qi] = a && a !== '*' ? 'ABCDE'.indexOf(a) : null;
          if (rd.flags[k] === 'multi') out.dobles.push(qi); else if (rd.flags[k] === 'weak') out.dudas.push(qi);
        });
        out.vista = { wp: wp, C: rd.C, rr: rd.rr, ini: ini0 };   // la ficha enderezada, para mostrarla con las marcas
        return out;
      } catch (e) { /* sigue con el lector propio */ }
    }
    return leerPropio(img, op);
  }
  function leerPropio(img, op) {
    var G = grises(img), T = otsu(G.g);
    var c = cuadros(G, Math.min(T, 110)) ;
    var esq = elegirEsquinas(c);
    if (!esq) { c = cuadros(G, T); esq = elegirEsquinas(c); }
    if (!esq) return { ok: false, mensaje: 'No encontramos los 4 cuadros negros de las esquinas. Toma la foto de frente, con toda la hoja a la vista y buena luz.' };
    var pts = esq.map(function (o) { return [o.x, o.y]; }), mejor = null;
    for (var k = 0; k < 4; k++) {
      var de = [0, 1, 2, 3].map(function (i) { return ESQ[(i + k) % 4]; });
      var H = homografia(de, pts); if (!H) continue;
      var sc = calce(G, H);
      if (!mejor || sc > mejor.sc) mejor = { sc: sc, H: H };
    }
    if (!mejor || mejor.sc < 12) return { ok: false, mensaje: 'La hoja no se ve clara. Toma la foto de frente, sin sombras y que la ficha ocupe casi toda la foto.' };
    var H = mejor.H;
    // Blanco del papel y negro de los cuadros para el umbral
    var blancos = [];
    for (var i = 0; i < 200; i++) blancos.push(muestra(G, H(BX.l + BX.w * ((i * 37) % 100) / 100, BX.t + BX.h * ((i * 61) % 100) / 100)));
    blancos.sort(function (a, b) { return a - b; });
    var blanco = blancos[Math.floor(blancos.length * 0.85)], negro = esq.reduce(function (s, o) { return s + o.gris; }, 0) / 4;
    var U = (blanco + negro) / 2;
    var f = op.ficha || 0, total = op.total || 80, ini = f * 80, resp = [], dudas = [], dobles = [], niv = [];
    var rr = P.r * BX.w * 0.6;
    for (var col = 0; col < P.cols; col++) for (var row = 0; row < P.rows; row++) {
      var qi = ini + col * P.rows + row; if (qi >= total) continue;
      var cy = BX.t + (P.y0 + row * P.dy) * BX.h, ax = BX.l + (P.x0 + col * P.dcol) * BX.w, fr = [];
      for (var o = 0; o < P.opts; o++) {
        var cx = ax + o * P.dx * BX.w, osc = 0, tot = 0;
        for (var a = -3; a <= 3; a++) for (var b = -3; b <= 3; b++) {
          if (a * a + b * b > 9) continue;
          tot++; if (muestra(G, H(cx + a * rr / 3, cy + b * rr / 3)) < U) osc++;
        }
        fr.push(osc / tot);
      }
      var orden = fr.map(function (v, k2) { return k2; }).sort(function (x, y) { return fr[y] - fr[x]; });
      var m1 = fr[orden[0]], m2 = fr[orden[1]];
      niv[qi] = fr;
      if (m1 >= 0.5 && m2 >= 0.5) { resp[qi] = null; dobles.push(qi); }
      else if (m1 >= 0.5) resp[qi] = orden[0];
      else if (m1 >= 0.28 && m1 - m2 >= 0.18) { resp[qi] = orden[0]; dudas.push(qi); }
      else resp[qi] = null;
    }
    // Vista enderezada del recuadro (misma forma que la de OptiCheck)
    var VW = 900, VH = Math.round(VW * BX.h / BX.w), vg = new Float32Array(VW * VH), C = [];
    for (var y = 0; y < VH; y++) for (var x = 0; x < VW; x++) vg[y * VW + x] = muestra(G, H(BX.l + x / VW * BX.w, BX.t + y / VH * BX.h));
    for (var c2 = 0; c2 < P.cols; c2++) for (var r2 = 0; r2 < P.rows; r2++) { var fila = []; for (var o2 = 0; o2 < P.opts; o2++) fila.push([(P.x0 + c2 * P.dcol + o2 * P.dx) * VW, (P.y0 + r2 * P.dy) * VH]); C.push(fila); }
    return { ok: true, resp: resp, dudas: dudas, dobles: dobles, niveles: niv, vista: { wp: { g: vg, W: VW, H: VH }, C: C, rr: P.r * VW, ini: ini } };
  }

  // Abre una imagen (File) como <img> lista para leer
  function abrirFoto(file) {
    return new Promise(function (ok, mal) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () { ok(im); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); };
      im.onerror = function () { mal(new Error('No se pudo abrir la foto.')); };
      im.src = url;
    });
  }

  // Dibuja la ficha enderezada (vista.wp) y encima un círculo por pregunta:
  // marcas[i] = { k: alternativa marcada o null, clave: alternativa correcta o null, estado: 'leida' | 'ok' | 'mal' | 'blanco' }
  function dibujar(cv, vista, marcas) {
    var W = vista.wp.W, H = vista.wp.H, g = vista.wp.g;
    cv.width = W; cv.height = H;
    var cx = cv.getContext('2d'), im = cx.createImageData(W, H);
    for (var i = 0, j = 0; i < g.length; i++, j += 4) { var v = g[i]; im.data[j] = v; im.data[j + 1] = v; im.data[j + 2] = v; im.data[j + 3] = 255; }
    cx.putImageData(im, 0, 0);
    var COL = { leida: '#E5B400', ok: '#2EBD59', mal: '#F0443A', blanco: '#8A93A6' };
    vista.C.forEach(function (fila, k) {
      var m = marcas[vista.ini + k]; if (!m) return;
      cx.lineWidth = 3;
      if (m.k != null) { var p = fila[m.k]; cx.strokeStyle = COL[m.estado] || COL.leida; cx.fillStyle = (COL[m.estado] || COL.leida) + '55'; cx.beginPath(); cx.arc(p[0], p[1], vista.rr * 1.25, 0, 7); cx.fill(); cx.stroke(); }
      if (m.clave != null && m.estado !== 'ok' && m.estado !== 'leida') { var q = fila[m.clave]; cx.strokeStyle = COL.ok; cx.setLineDash([4, 3]); cx.beginPath(); cx.arc(q[0], q[1], vista.rr * 1.25, 0, 7); cx.stroke(); cx.setLineDash([]); }
    });
  }

  window.MCFicha = { dibujar: dibujar, leer: leer, abrirFoto: abrirFoto, POR_FICHA: 80, _geo: { P: P, MK: MK, BX: BX } };
})();
