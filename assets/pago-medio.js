/* =========================================================
   Modo Cachimbo · ¿Con qué pagaste? (Yape · Plin · Lemon · B. Nación)
   Lo usan la compra de planes (assets/yape-plan.js) y de diamantes (tienda.html).
   El pago siempre llega a nuestro Yape; desde Plin y otros bancos (Banco de la
   Nación, etc.) también se puede pagar a un número de Yape.
   - Yape: el alumno escribe el «Código de seguridad» (3 dígitos).
   - Plin / Lemon / bancos: no hay código de seguridad → escribe los últimos 3
     números del N.º de operación. La IA (leer-yape) verifica el número completo.
   MCPagoMedio.poner(antes, cambio) → pone las pestañas antes del elemento «antes»
   y llama cambio(medio, textos) al elegir. MCPagoMedio.textos(medio, monto).
   ========================================================= */
(function () {
  var MEDIOS = [
    { id: 'yape', nom: 'Yape', c: '#A23BEC' },
    { id: 'plin', nom: 'Plin', c: '#00BFD8' },
    { id: 'lemon', nom: 'Lemon', c: '#00E676' },
    { id: 'banco', nom: 'B. Nación', c: '#E8493A' }
  ];
  function textos(medio, monto) {
    if (medio === 'plin') return {
      paso1: 'Paga ' + monto + ' por Plin a este Yape', paso3: 'Últimos 3 números de la operación',
      ej: 'Los 3 <b>últimos</b> números de «N.º de operación» en tu captura de Plin.', nota: 'Desde Plin (Interbank, BBVA, Scotiabank…) paga a este número de Yape.'
    };
    if (medio === 'lemon') return {
      paso1: 'Paga ' + monto + ' desde Lemon a este Yape', paso3: 'Últimos 3 números de la operación',
      ej: 'Los 3 <b>últimos</b> números de «N.º de operación» en tu comprobante de Lemon.', nota: 'Desde Lemon, envía a este número de Yape.'
    };
    if (medio === 'banco') return {
      paso1: 'Paga ' + monto + ' desde B. Nación a este Yape', paso3: 'Últimos 3 números de la operación',
      ej: 'Los 3 <b>últimos</b> números de «N.º de operación» en la constancia de tu banco.', nota: 'Desde la app del Banco de la Nación (u otro banco), paga a este número de Yape.'
    };
    return {
      paso1: 'Yapea ' + monto, paso3: 'Código de seguridad',
      ej: 'Los 3 números que salen en <b>tu</b> captura, junto a «Código de seguridad».', nota: ''
    };
  }
  var css = false;
  function estilos() {
    if (css) return; css = true;
    var s = document.createElement('style');
    s.textContent =
      '.pm-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 2px}' +
      '.pm-tabs button{--mc:#A23BEC;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 4px;border-radius:12px;border:1.5px solid #2A2346;background:#1A1530;color:#A99FC8;font:900 12.5px Nunito,sans-serif;white-space:nowrap;cursor:pointer;transition:border-color .15s,background .15s,color .15s}' +
      '.pm-tabs button i{width:9px;height:9px;border-radius:50%;background:var(--mc);flex:none}' +
      '.pm-tabs button.on{border-color:var(--mc);background:color-mix(in srgb,var(--mc) 18%,#1A1530);color:#fff}' +
      '.pm-tabs-t{font:800 12px Nunito,sans-serif;color:#A99FC8;margin-top:8px}' +
      '.pm-nota{margin-top:6px;font:700 12px/1.35 Nunito,sans-serif;color:#A99FC8}.pm-nota:empty{display:none}' +
      // Modo claro
      'html[data-modo="claro"] .pm-tabs button{border-color:#E2E4E8;background:#FFFFFF;color:#3D4F4A}' +
      'html[data-modo="claro"] .pm-tabs button.on{border-color:var(--mc);background:color-mix(in srgb,var(--mc) 12%,#FFFFFF);color:#13322C}' +
      'html[data-modo="claro"] .pm-tabs-t,html[data-modo="claro"] .pm-nota{color:#5B6B67}';
    document.head.appendChild(s);
  }
  function poner(antes, cambio) {
    estilos();
    var t = document.createElement('div'); t.className = 'pm-tabs-t'; t.textContent = '¿Con qué vas a pagar?';
    var caja = document.createElement('div'); caja.className = 'pm-tabs'; caja.setAttribute('role', 'tablist');
    var actual = 'yape';
    MEDIOS.forEach(function (m) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.medio = m.id;
      b.style.setProperty('--mc', m.c); b.innerHTML = '<i></i>' + m.nom;
      if (m.id === actual) b.classList.add('on');
      b.addEventListener('click', function () {
        actual = m.id;
        Array.prototype.forEach.call(caja.children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
        cambio(actual);
      });
      caja.appendChild(b);
    });
    antes.parentNode.insertBefore(t, antes);
    antes.parentNode.insertBefore(caja, antes);
    return function () { return actual; };
  }
  window.MCPagoMedio = { poner: poner, textos: textos };
})();
