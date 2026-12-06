'use strict';
/* The Clockwork Lighthouse — puzzle and use-item rules.
   One job: decide what happens when the player clicks a hotspot, with or
   without an inventory item selected. Story order is enforced here. */
window.Clockwork = window.Clockwork || {};
(function (C) {
  C.GULL_LINES = {
    beforeDoor: 'Gull: "Squawk." (It eyes the rowboat, then the lighthouse, as if it knows the order of things.)',
    afterDoor: 'Gull: "Squawk!" (It flaps once, pleased — the door stands open at last.)',
    afterLit: 'Gull: "Squawk! Squawk!" (It wheels into the sky as the beam sweeps out over the bay.)'
  };

  C.gullLine = function (state) {
    if (state.flags.lampLit) return C.GULL_LINES.afterLit;
    if (state.flags.doorUnlocked) return C.GULL_LINES.afterDoor;
    return C.GULL_LINES.beforeDoor;
  };

  C.canVisit = function (state, scene) {
    if (scene === 'dock') return true;
    return state.flags.doorUnlocked;
  };

  /* Apply one hotspot click. Mutates state, returns nothing; the message and
     dialogue on state are what render() shows. */
  C.handleHotspot = function (state, hs) {
    state.clicks += 1;
    var sel = state.selected ? C.ITEMS[state.selected] : null;

    if (hs.kind === 'take') {
      if (state.flags[hs.flag]) {
        state.message = 'Nothing more here. You already took the ' + C.ITEMS[hs.item].name.toLowerCase() + '.';
        return;
      }
      if (sel) {
        state.message = 'The ' + sel.name.toLowerCase() + ' does nothing useful there.';
        return;
      }
      state.flags[hs.flag] = true;
      C.giveItem(state, hs.item);
      if (hs.item === 'key') state.message = 'Under the rowboat seat: a brass key! You pocket it.';
      else if (hs.item === 'oil') state.message = 'Inside the crate: a dented can of lamp oil. You take it.';
      else if (hs.item === 'matches') state.message = 'You take the tin of matches from the workbench.';
      else if (hs.item === 'cloth') state.message = 'You lift the soft lens cloth from its hook.';
      else state.message = 'You take the ' + C.ITEMS[hs.item].name.toLowerCase() + '.';
      return;
    }

    if (hs.kind === 'door') {
      if (state.flags.doorUnlocked) {
        if (state.scene === 'ground') {
          state.message = 'The door stands open behind you, rain blowing in off the bay.';
        } else {
          state.scene = 'ground';
          state.message = 'The heavy door swings open. You step into the ground floor.';
          state.dialogue = 'Keeper: "Matches and cloth, down here. Then up the stair."';
        }
        return;
      }
      if (sel && sel.id === 'key') {
        state.flags.doorUnlocked = true;
        state.inventory = state.inventory.filter(function (id) { return id !== 'key'; });
        if (state.selected === 'key') state.selected = null;
        state.scene = 'ground';
        state.message = 'The brass key turns with a heavy clunk. The door is unlocked — you step inside.';
        state.dialogue = 'Keeper: "In you go. The workbench and the cloth hook are down here."';
        return;
      }
      if (sel) {
        state.message = 'The ' + sel.name.toLowerCase() + ' does nothing useful there.';
        return;
      }
      state.message = 'The heavy door is locked. It needs a key.';
      return;
    }

    if (hs.kind === 'go') {
      if (!C.canVisit(state, hs.to)) {
        state.message = 'The way up is barred until the door is unlocked.';
        return;
      }
      if (sel) {
        state.message = 'The ' + sel.name.toLowerCase() + ' does nothing useful there.';
        return;
      }
      state.scene = hs.to;
      state.message = 'You climb the winding stair to the lamp room.';
      state.dialogue = 'Keeper: "Clean it, fill it, light it. In that order."';
      return;
    }

    if (hs.kind === 'talk') {
      state.dialogue = C.gullLine(state);
      state.message = 'The gull watches you with one bright eye.';
      return;
    }

    if (hs.kind === 'keeper') {
      if (state.scene === 'lamp') state.dialogue = 'Keeper: "Clean it, fill it, light it. In that order."';
      else if (state.flags.doorUnlocked) state.dialogue = 'Keeper: "Matches and cloth, down here. Then up the stair."';
      else state.dialogue = 'Keeper: "The lamp is out. Find what I need, and be quick."';
      state.message = 'The keeper waits, lantern in hand, rain dripping from his coat.';
      return;
    }

    if (hs.kind === 'lamp') {
      if (!sel) {
        if (state.flags.lampLit) state.message = 'The great lamp burns bright, its beam sweeping the bay.';
        else if (!state.flags.lensCleaned) state.message = 'The great lamp: its lens is sooty, its reservoir dry, and no flame burns.';
        else if (!state.flags.lampOiled) state.message = 'The lens is clean now, but the reservoir is still dry.';
        else state.message = 'The lamp is clean and full of oil. It only needs a flame.';
        return;
      }
      if (sel.id === 'cloth') {
        if (state.flags.lensCleaned) { state.message = 'The lens is already clean and gleaming.'; return; }
        state.flags.lensCleaned = true;
        state.inventory = state.inventory.filter(function (id) { return id !== 'cloth'; });
        if (state.selected === 'cloth') state.selected = null;
        state.message = 'You polish the lens until it gleams. Now the lamp can shine.';
        return;
      }
      if (sel.id === 'oil') {
        if (!state.flags.lensCleaned) { state.message = 'The lens is still sooty — clean it with the cloth first, or the light will never shine through.'; return; }
        if (state.flags.lampOiled) { state.message = 'The reservoir is already full.'; return; }
        state.flags.lampOiled = true;
        state.inventory = state.inventory.filter(function (id) { return id !== 'oil'; });
        if (state.selected === 'oil') state.selected = null;
        state.message = 'You fill the reservoir with lamp oil. Now it only needs a flame.';
        return;
      }
      if (sel.id === 'matches') {
        if (!state.flags.lensCleaned) { state.message = 'The lens is still sooty — clean it first, or the light will never shine through.'; return; }
        if (!state.flags.lampOiled) { state.message = 'The reservoir is dry. Fill it with oil first, then strike a match.'; return; }
        state.flags.lampLit = true;
        state.won = true;
        state.inventory = state.inventory.filter(function (id) { return id !== 'matches'; });
        state.selected = null;
        state.message = 'You strike a match. The wick catches — the great lamp burns!';
        state.dialogue = 'Keeper: "There she burns! Look at her go!"';
        return;
      }
      state.message = 'The ' + sel.name.toLowerCase() + ' does nothing useful there.';
      return;
    }

    /* Plain scenery. */
    if (sel) {
      state.message = 'The ' + sel.name.toLowerCase() + ' does nothing useful there.';
      return;
    }
    state.message = hs.look;
  };

  C.goScene = function (state, scene) {
    state.clicks += 1;
    if (!C.canVisit(state, scene)) {
      state.message = scene === 'lamp'
        ? 'The lamp room is up the winding stair — past the locked door.'
        : 'The ground floor is behind the locked door. Find the key first.';
      return;
    }
    state.scene = scene;
    state.message = C.SCENES[scene].intro;
  };
})(window.Clockwork);
