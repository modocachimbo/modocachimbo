/* Botón «volver» que regresa a la pantalla anterior (2026-12-14).
   Un <a class="mc-volver" data-atras href="..."> vuelve atrás en el historial si se llegó
   desde otra página de la web; si se abrió directo (enlace, app), usa su href. */
(function () {
  function listo() {
    var vino = false;
    try { vino = !!document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1; } catch (e) {}
    if (!vino) return;
    document.querySelectorAll('.mc-volver[data-atras]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); history.back(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
})();
