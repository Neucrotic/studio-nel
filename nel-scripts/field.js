/* ===========================================================================
   field.js — cursor feed for the board field glow
   Writes --mx/--my onto .board; the mask in nel.css reads them. Unlike
   grid.js (whose layers are viewport-fixed), the board scrolls and centres
   itself, so coordinates are board-local: a cached bounding rect, re-measured
   on scroll/resize.
   =========================================================================== */

(function () {
  // Skipped entirely under prefers-reduced-motion — the mask stays off-screen
  // and the field renders at its resting dim state.
  var reduce = window.matchMedia &&
               window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var board = document.querySelector('.board');

  var ox = 0, oy = 0;
  function measure() {
    var r = board.getBoundingClientRect();
    ox = r.left;
    oy = r.top;
  }
  measure();
  window.addEventListener('scroll', measure, { passive: true });
  window.addEventListener('resize', measure);

  window.addEventListener('pointermove', function (e) {
    board.style.setProperty('--mx', (e.clientX - ox) + 'px');
    board.style.setProperty('--my', (e.clientY - oy) + 'px');
  }, { passive: true });
})();