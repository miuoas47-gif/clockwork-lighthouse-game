'use strict';
/* The Clockwork Lighthouse — rendering.
   One job: paint the current state into the page (scene art, hotspots,
   objectives, inventory, navigation, message, win overlay). No rules here. */
window.Clockwork = window.Clockwork || {};
(function (C) {
  function el(id) { return document.getElementById(id); }

  C.render = function (state) {
    var scene = C.SCENES[state.scene];

    /* Scene art + lit state. */
    var stage = el('stage');
    stage.innerHTML = scene.art;
    stage.classList.toggle('lit', state.flags.lampLit);
    stage.classList.toggle('sooty', state.scene === 'lamp' && !state.flags.lensCleaned);

    /* Hotspots: faintly visible at rest (dashed gold + label chip) so a still
       image still shows what can be clicked; stronger on hover/focus. */
    var layer = el('hotspots');
    layer.innerHTML = '';
    scene.hotspots.forEach(function (hs) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hotspot';
      b.setAttribute('data-hotspot', hs.id);
      b.setAttribute('aria-label', hs.label);
      b.style.left = hs.x + '%';
      b.style.top = hs.y + '%';
      b.style.width = hs.w + '%';
      b.style.height = hs.h + '%';
      var tag = document.createElement('span');
      tag.className = 'hotspot-label';
      tag.textContent = hs.label;
      b.appendChild(tag);
      layer.appendChild(b);
    });

    /* Objectives. */
    var list = el('objectives');
    list.innerHTML = '';
    C.OBJECTIVES.forEach(function (o) {
      var li = document.createElement('li');
      li.className = o.done(state) ? 'done' : '';
      li.textContent = (o.done(state) ? '✓ ' : '○ ') + o.label;
      list.appendChild(li);
    });

    /* Inventory satchel. */
    var satchel = el('inventory');
    satchel.innerHTML = '';
    if (state.inventory.length === 0) {
      var empty = document.createElement('span');
      empty.className = 'inventory-empty';
      empty.textContent = 'Satchel is empty — click things in the scene to pick them up.';
      satchel.appendChild(empty);
    }
    state.inventory.forEach(function (id) {
      var item = C.ITEMS[id];
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'inventory-item' + (state.selected === id ? ' selected' : '');
      chip.setAttribute('data-item', id);
      chip.setAttribute('aria-pressed', state.selected === id ? 'true' : 'false');
      chip.title = item.blurb + ' Click to select, then click a hotspot to use it.';
      chip.innerHTML = '<span class="inventory-icon">' + C.ICONS[id] + '</span><span>' + item.name + '</span>';
      satchel.appendChild(chip);
    });

    /* Navigation: ground floor and lamp room stay locked until the door opens. */
    [['dock', 'btnDock'], ['ground', 'btnGround'], ['lamp', 'btnLamp']].forEach(function (pair) {
      var btn = el(pair[1]);
      btn.disabled = !C.canVisit(state, pair[0]);
      btn.classList.toggle('active', state.scene === pair[0]);
    });

    el('sceneTitle').textContent = scene.title;
    el('message').textContent = state.message;
    el('dialogue').textContent = state.dialogue;
    el('clicks').textContent = 'Clicks: ' + state.clicks;
    el('selectedNote').textContent = state.selected
      ? 'Holding: ' + C.ITEMS[state.selected].name + ' — click a hotspot to use it.'
      : 'Click an item in your satchel to pick it up in hand.';

    /* Win overlay. */
    var win = el('winOverlay');
    if (state.won) {
      el('winClicks').textContent = 'It took ' + state.clicks + ' clicks to relight the lamp.';
      win.classList.remove('hidden');
    } else {
      win.classList.add('hidden');
    }
  };
})(window.Clockwork);
