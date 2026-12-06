/* The Clockwork Lighthouse — a point-and-click adventure.
 *
 * You are the keeper of a clockwork lighthouse on a stormy night. The great
 * lamp has gone dark and a ship is making for the rocks. Find what you need,
 * climb to the lamp room, and relight the lamp before it is too late.
 *
 * How to play: click things to look at them, pick them up, or use them.
 * Click an item in your satchel to select it, then click where to use it.
 * Everything runs locally in the browser: no network, no randomness that
 * matters — the decorative star twinkle uses a fixed seed, so every visit
 * plays exactly the same way.
 */
(function () {
  'use strict';

  /* A tiny fixed-seed generator, used only for decoration (star twinkle).
   * Deterministic on purpose: the same seed gives the same sky every load. */
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var ITEMS = {
    key:     { name: 'Brass Key',   icon: 'key' },
    oil:     { name: 'Oil Can',     icon: 'oil' },
    matches: { name: 'Matches',     icon: 'matches' },
    cloth:   { name: 'Lens Cloth',  icon: 'cloth' }
  };

  var OBJECTIVES = [
    { id: 'inside', text: 'Find a way inside the lighthouse' },
    { id: 'supplies', text: 'Gather supplies: oil, matches, a lens cloth' },
    { id: 'clean', text: 'Clean the sooty lens' },
    { id: 'fill', text: 'Fill the lamp with oil' },
    { id: 'light', text: 'Light the lamp' }
  ];

  /* Hotspots are positioned in percent over the 16:9 stage. Each one has an
   * id, a scene, a box, a label, and what happens when clicked. `use` maps an
   * inventory item id to the result of using that item here. */
  var HOTSPOTS = [
    {
      id: 'rowboat', scene: 'dock', x: 73, y: 74, w: 17, h: 12, label: 'Rowboat',
      look: 'Your old rowboat, hauled up for the night. Something brass glints under the seat.',
      take: 'key',
      takeText: 'Under the seat: a brass key, green with salt. You take it. It should fit the lighthouse door.'
    },
    {
      id: 'crate', scene: 'dock', x: 23, y: 82, w: 11, h: 16, label: 'Crate',
      look: 'A supply crate, stencilled LAMP OIL. It rattles when you nudge it.',
      take: 'oil',
      takeText: 'You pry the crate open and lift out a full can of lamp oil. Heavy, and it sloshes.'
    },
    {
      id: 'gull', scene: 'dock', x: 46, y: 21, w: 7, h: 6, label: 'Gull',
      look: 'A gull rides the wind and eyes you with professional contempt. It knows about the ship, probably.',
      take: null
    },
    {
      id: 'distant-light', scene: 'dock', x: 15, y: 42, w: 9, h: 20, label: 'Lighthouse',
      look: 'Your lighthouse, standing dark against the storm. The lamp room is up there, waiting.',
      take: null
    },
    {
      id: 'door', scene: 'ground', x: 18, y: 55, w: 20, h: 62, label: 'Heavy Door',
      look: 'The lighthouse door, oak banded with iron. It is locked fast.',
      use: {
        key: {
          ok: true,
          text: 'The brass key turns with a satisfying clunk. The door swings open — the ground floor is yours, and the stairs beyond it lead up to the lamp room.',
          once: 'doorUnlocked'
        }
      }
    },
    {
      id: 'workbench', scene: 'ground', x: 58, y: 64, w: 30, h: 22, label: 'Workbench',
      look: 'Your workbench: a wrench, a box of spare mantles, and a tin of matches, right where you left them.',
      take: 'matches',
      takeText: 'You pocket the tin of matches. Dry, thank goodness — you keep them in the oilskin pouch for exactly this kind of night.'
    },
    {
      id: 'cloth-hook', scene: 'ground', x: 80, y: 29, w: 7, h: 13, label: 'Lens Cloth',
      look: 'A soft cotton cloth hangs from a hook by the stair, kept for polishing the lens.',
      take: 'cloth',
      takeText: 'You take the lens cloth. It is soft, clean, and smells faintly of vinegar.'
    },
    {
      id: 'stairs', scene: 'ground', x: 90, y: 55, w: 12, h: 62, label: 'Winding Stair',
      look: 'The winding stair climbs into the dark above. The lamp room waits at the top.',
      take: null
    },
    {
      id: 'wall-lamp', scene: 'ground', x: 35, y: 38, w: 5, h: 12, label: 'Wall Lamp',
      look: 'A small wall lamp, unlit. The big lamp upstairs matters more tonight.',
      take: null
    },
    {
      id: 'lamp', scene: 'lamp', x: 50, y: 52, w: 18, h: 45, label: 'The Great Lamp',
      look: 'The great lamp. Its lens is black with soot, its reservoir is dry, and its flame is out. It needs cleaning, oil, and a light — in that order.',
      use: {
        cloth: {
          ok: true,
          text: 'You polish the lens in slow circles until the glass shines again. Now the light will actually get out.',
          once: 'lensClean',
          need: null
        },
        oil: {
          ok: true,
          text: 'You pour the oil into the reservoir until it gurgles full. The wick drinks it up.',
          once: 'lampOiled',
          need: 'lensClean',
          needText: 'The lens is still black with soot. Clean it first, or the light will never get out.'
        },
        matches: {
          ok: true,
          text: 'You strike a match, shield it with your hand, and touch it to the wick. The flame catches — and the great lamp blooms into light, sweeping out over the storm.',
          once: 'lampLit',
          need: 'lampOiled',
          needText: 'The reservoir is dry. A match on a dry wick is just a burnt finger. Fill it with oil first.'
        }
      }
    },
    {
      id: 'crank', scene: 'lamp', x: 64, y: 74, w: 7, h: 10, label: 'Crank',
      look: 'The rotation crank. Once the lamp burns, this will sweep its beam around the bay.',
      take: null
    },
    {
      id: 'oil-drum', scene: 'lamp', x: 34, y: 74, w: 7, h: 12, label: 'Oil Drum',
      look: 'A spare drum, long since empty. You already have what you need — or you will, down at the dock.',
      take: null
    },
    {
      id: 'window', scene: 'lamp', x: 11, y: 42, w: 16, h: 44, label: 'Window',
      look: 'Rain lashes the glass. Out in the dark, a ship’s lantern bobs toward the rocks. Hurry.',
      take: null
    }
  ];

  var state;

  function freshState() {
    return {
      scene: 'dock',
      inventory: [],
      used: {},
      flags: { doorUnlocked: false, lensClean: false, lampOiled: false, lampLit: false },
      selected: null,
      clicks: 0,
      won: false
    };
  }

  function $(id) { return document.getElementById(id); }

  function say(html) {
    $('message').innerHTML = html;
  }

  function objectiveDone(id) {
    if (id === 'inside') return state.flags.doorUnlocked;
    if (id === 'supplies') {
      return state.inventory.indexOf('oil') !== -1 &&
        state.inventory.indexOf('matches') !== -1 &&
        state.inventory.indexOf('cloth') !== -1;
    }
    if (id === 'clean') return state.flags.lensClean;
    if (id === 'fill') return state.flags.lampOiled;
    if (id === 'light') return state.flags.lampLit;
    return false;
  }

  function renderObjectives() {
    var html = '<b>To do:</b> ';
    html += OBJECTIVES.map(function (o) {
      var done = objectiveDone(o.id);
      return '<span class="' + (done ? 'done' : '') + '">' +
        (done ? '&#10003; ' : '&#9675; ') + o.text + '</span>';
    }).join(' &nbsp;&middot;&nbsp; ');
    $('objective').innerHTML = html;
  }

  function renderInventory() {
    var bar = $('inventory');
    while (bar.children.length > 1) bar.removeChild(bar.lastChild);
    if (state.inventory.length === 0) {
      var empty = document.createElement('span');
      empty.className = 'inv-label';
      empty.textContent = 'Empty for now — click around to find things.';
      bar.appendChild(empty);
      return;
    }
    state.inventory.forEach(function (id) {
      var b = document.createElement('button');
      b.className = 'item' + (state.used[id] ? ' used' : '') +
        (state.selected === id ? ' selected' : '');
      b.textContent = ITEMS[id].name;
      b.disabled = !!state.used[id];
      b.setAttribute('aria-pressed', state.selected === id ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (state.used[id]) return;
        state.selected = (state.selected === id) ? null : id;
        renderInventory();
        if (state.selected) {
          say('<span class="who">You:</span> ' + ITEMS[id].name +
            ' in hand. Now click where to use it.');
        }
      });
      bar.appendChild(b);
    });
  }

  function renderNav() {
    var btns = document.querySelectorAll('#controls .navbtn');
    btns.forEach(function (b) {
      var target = b.getAttribute('data-goto');
      b.classList.toggle('current', target === state.scene);
      if (target === 'ground') b.disabled = !state.flags.doorUnlocked;
      if (target === 'lamp') b.disabled = !state.flags.doorUnlocked;
    });
    $('clicks').textContent = 'Clicks: ' + state.clicks;
  }

  /* Build the hotspot buttons once, from the data above. */
  function buildHotspots() {
    var stage = $('stage');
    HOTSPOTS.forEach(function (h) {
      var b = document.createElement('button');
      b.className = 'hotspot';
      b.id = 'hs-' + h.id;
      b.setAttribute('data-label', h.label);
      b.setAttribute('aria-label', h.label);
      b.style.left = h.x + '%';
      b.style.top = h.y + '%';
      b.style.width = h.w + '%';
      b.style.height = (h.h * 9 / 16) + '%';
      b.addEventListener('click', function () { onHotspot(h); });
      stage.appendChild(b);
    });
  }

  function refreshHotspots() {
    HOTSPOTS.forEach(function (h) {
      var el = $('hs-' + h.id);
      if (!el) return;
      var sceneEl = $('scene-' + h.scene);
      var visible = h.scene === state.scene;
      el.style.display = visible ? '' : 'none';
      if (h.take && state.inventory.indexOf(h.take) !== -1) {
        el.classList.add('taken');
      } else {
        el.classList.remove('taken');
      }
      if (sceneEl) sceneEl.classList.toggle('active', visible);
    });
  }

  function goTo(scene) {
    if (scene === 'ground' && !state.flags.doorUnlocked) {
      say('<span class="who">Keeper:</span> The door is locked. I need the key first.');
      return;
    }
    if (scene === 'lamp' && !state.flags.doorUnlocked) {
      say('<span class="who">Keeper:</span> I cannot reach the lamp room from outside. Through the door first.');
      return;
    }
    state.scene = scene;
    state.selected = null;
    renderAll();
  }

  function onHotspot(h) {
    if (state.won) return;
    state.clicks += 1;

    /* Using a selected item on this hotspot. */
    if (state.selected) {
      var item = state.selected;
      state.selected = null;
      var rule = h.use && h.use[item];
      if (rule) {
        if (rule.need && !state.flags[rule.need]) {
          say('<span class="who">Keeper:</span> ' + rule.needText);
        } else if (state.flags[rule.once]) {
          say('<span class="who">Keeper:</span> Already done — that part is finished.');
        } else {
          state.flags[rule.once] = true;
          state.used[item] = true;
          say('<span class="who">Keeper:</span> ' + rule.text);
          if (rule.once === 'lampLit') return win();
        }
      } else {
        say('<span class="who">Keeper:</span> The ' + ITEMS[item].name +
          ' does nothing useful here.');
      }
      renderAll();
      return;
    }

    /* Taking something that is here. */
    if (h.take && state.inventory.indexOf(h.take) === -1) {
      state.inventory.push(h.take);
      say('<span class="who">You:</span> ' + h.takeText);
      renderAll();
      return;
    }

    /* Walking somewhere through a hotspot. */
    if (h.id === 'door' && !state.flags.doorUnlocked) {
      say('<span class="who">Keeper:</span> Locked fast. The key must be somewhere around the dock.');
      renderAll();
      return;
    }
    if (h.id === 'stairs') {
      goTo('lamp');
      say('<span class="who">Keeper:</span> Up the winding stair, two steps at a time — the lamp room at last.');
      return;
    }
    if (h.id === 'distant-light') {
      say('<span class="who">Keeper:</span> That dark tower is my whole job tonight. First, find the key.');
      renderAll();
      return;
    }

    /* Otherwise, just look. */
    say('<span class="who">Keeper:</span> ' + h.look);
    renderAll();
  }

  function win() {
    state.won = true;
    renderAll();
    var text = 'The beam sweeps out over the bay, steady and bright. Out in the dark, ' +
      'the ship turns — it has seen the light, and the rocks will not have it tonight. ' +
      'You relit the lamp in ' + state.clicks + ' clicks. The storm can do its worst now.';
    $('win-text').textContent = text;
    $('win').classList.add('show');
    var flame = document.getElementById('lamp-flame');
    if (flame) flame.setAttribute('fill', '#ffcf5c');
    var glow = document.getElementById('lamp-glow');
    if (glow) { glow.setAttribute('fill', '#ffdf8a'); glow.setAttribute('opacity', '0.9'); }
    var lens = document.getElementById('lamp-lens');
    if (lens) lens.setAttribute('opacity', '1');
    say('<span class="who">Keeper:</span> The lamp burns. The ship is safe.');
  }

  function renderAll() {
    renderObjectives();
    renderInventory();
    renderNav();
    refreshHotspots();
  }

  function reset() {
    state = freshState();
    $('win').classList.remove('show');
    var flame = document.getElementById('lamp-flame');
    if (flame) flame.setAttribute('fill', '#3a3f55');
    var glow = document.getElementById('lamp-glow');
    if (glow) { glow.setAttribute('fill', '#3a3f55'); glow.setAttribute('opacity', '0.55'); }
    var lens = document.getElementById('lamp-lens');
    if (lens) lens.setAttribute('opacity', '0.75');
    renderAll();
    say('<span class="who">Keeper:</span> Storm coming in, lamp gone dark, and a ship out there ' +
      'making for the rocks. Start at the dock — something around here will open that door.');
  }

  /* Decorative twinkle: fixed seed, same sky on every load. */
  function twinkle() {
    var rand = mulberry32(20261206);
    document.querySelectorAll('.scene svg circle[fill="#ffffff"]').forEach(function (star) {
      var r = parseFloat(star.getAttribute('r') || '2');
      star.setAttribute('r', (r * (0.8 + rand() * 0.4)).toFixed(2));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildHotspots();
    document.querySelectorAll('#controls .navbtn').forEach(function (b) {
      b.addEventListener('click', function () { goTo(b.getAttribute('data-goto')); });
    });
    $('restart').addEventListener('click', reset);
    $('win-restart').addEventListener('click', reset);
    twinkle();
    reset();
  });
})();
