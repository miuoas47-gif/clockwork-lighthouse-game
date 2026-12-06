'use strict';
/* The Clockwork Lighthouse — state and inventory.
   One job: hold the game's state and the item catalogue. No DOM here. */
window.Clockwork = window.Clockwork || {};
(function (C) {
  C.ITEMS = {
    key: { id: 'key', name: 'Brass Key', blurb: 'A heavy brass key, cold from the night air.' },
    oil: { id: 'oil', name: 'Lamp Oil', blurb: 'A dented can of lamp oil, still half full.' },
    matches: { id: 'matches', name: 'Tin of Matches', blurb: 'A tin of matches, dry as bone.' },
    cloth: { id: 'cloth', name: 'Lens Cloth', blurb: 'A soft cloth, made for polishing glass.' }
  };

  /* Small inline-SVG glyphs for the inventory chips (drawn, not fetched). */
  C.ICONS = {
    key: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="16" r="6" fill="none" stroke="#e8b64c" stroke-width="3"/><path d="M17 16h12M25 16v5M29 16v4" stroke="#e8b64c" stroke-width="3" fill="none"/></svg>',
    oil: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 12h12l4 6v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8z" fill="#c98f2e"/><path d="M20 12V6l6 4" fill="none" stroke="#e8b64c" stroke-width="2.5"/></svg>',
    matches: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="10" width="20" height="14" rx="2" fill="#8a5a2b"/><rect x="6" y="10" width="20" height="5" rx="2" fill="#a06a35"/><path d="M12 10V4M20 10V4" stroke="#e8b64c" stroke-width="2.5"/></svg>',
    cloth: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 8h20l-3 16H9z" fill="#7fa8c9"/><path d="M10 14h12M11 19h10" stroke="#dfe9f2" stroke-width="2"/></svg>'
  };

  C.freshState = function () {
    return {
      scene: 'dock',
      inventory: [],
      selected: null,
      clicks: 0,
      won: false,
      flags: {
        keyTaken: false,
        oilTaken: false,
        doorUnlocked: false,
        matchesTaken: false,
        clothTaken: false,
        lensCleaned: false,
        lampOiled: false,
        lampLit: false
      },
      message: 'Rain hammers the dock. The great lamp is dark, and a ship is making for the rocks. Relight the lamp.',
      dialogue: 'Keeper: "The lamp is out. Find what I need, and be quick — that ship will not wait."'
    };
  };

  C.hasItem = function (state, id) {
    return state.inventory.indexOf(id) !== -1;
  };

  C.giveItem = function (state, id) {
    if (!C.hasItem(state, id)) state.inventory.push(id);
  };

  /* Objectives in story order; each is done when its test passes. */
  C.OBJECTIVES = [
    { id: 'find', label: 'Find the brass key and the lamp oil on the dock', done: function (s) { return s.flags.keyTaken && s.flags.oilTaken; } },
    { id: 'door', label: 'Unlock the lighthouse door with the brass key', done: function (s) { return s.flags.doorUnlocked; } },
    { id: 'supplies', label: 'Take the matches and the lens cloth downstairs', done: function (s) { return s.flags.matchesTaken && s.flags.clothTaken; } },
    { id: 'climb', label: 'Climb the winding stair to the lamp room', done: function (s) { return s.scene === 'lamp' || s.flags.lensCleaned || s.flags.lampOiled || s.flags.lampLit; } },
    { id: 'light', label: 'Clean the lamp, fill it with oil, then light it', done: function (s) { return s.flags.lampLit; } }
  ];
})(window.Clockwork);
