'use strict';
/* The Clockwork Lighthouse — wiring.
   One job: hook the page's clicks up to the puzzle rules and re-render.
   Loaded last, after state.js, scenes.js, puzzle.js and render.js. */
(function () {
  var C = window.Clockwork;
  var state = C.freshState();

  function rerender() { C.render(state); }

  document.addEventListener('DOMContentLoaded', function () {
    /* Hotspots (event delegation: render() rebuilds the buttons each time). */
    document.getElementById('hotspots').addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-hotspot]');
      if (!btn || state.won) return;
      var hs = null;
      C.SCENES[state.scene].hotspots.forEach(function (h) { if (h.id === btn.getAttribute('data-hotspot')) hs = h; });
      if (!hs) return;
      C.handleHotspot(state, hs);
      rerender();
    });

    /* Inventory: click an item to select it (click again to put it away). */
    document.getElementById('inventory').addEventListener('click', function (ev) {
      var chip = ev.target.closest('[data-item]');
      if (!chip || state.won) return;
      var id = chip.getAttribute('data-item');
      state.selected = (state.selected === id) ? null : id;
      state.clicks += 1;
      state.message = state.selected
        ? 'You hold the ' + C.ITEMS[id].name.toLowerCase() + ' ready. Click a hotspot to use it there.'
        : 'You put the ' + C.ITEMS[id].name.toLowerCase() + ' away.';
      rerender();
    });

    /* Scene navigation. */
    document.getElementById('btnDock').addEventListener('click', function () { C.goScene(state, 'dock'); rerender(); });
    document.getElementById('btnGround').addEventListener('click', function () { C.goScene(state, 'ground'); rerender(); });
    document.getElementById('btnLamp').addEventListener('click', function () { C.goScene(state, 'lamp'); rerender(); });

    /* Restart: a fresh state, same page. */
    document.getElementById('btnRestart').addEventListener('click', function () {
      state = C.freshState();
      rerender();
    });
    document.getElementById('btnWinRestart').addEventListener('click', function () {
      state = C.freshState();
      rerender();
    });

    rerender();
  });
})();
