'use strict';
/* The Clockwork Lighthouse — scene and hotspot data.
   One job: describe each scene's painted SVG art and its clickable hotspots.
   All art is inline SVG here; nothing is fetched. Star positions are fixed,
   so every load paints identically. */
window.Clockwork = window.Clockwork || {};
(function (C) {
  /* The keeper: oilskin coat, sou'wester hat, a lantern in one hand.
     Drawn once here and placed in the dock and lamp-room scenes. */
  C.KEEPER_SVG = function (x, y, scale) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' +
      '<ellipse cx="0" cy="118" rx="26" ry="5" fill="#000" opacity="0.35"/>' +
      '<path d="M-16 118 L-12 62 Q-11 44 0 44 Q11 44 12 62 L16 118 Z" fill="#3a4a2e"/>' +
      '<path d="M-16 118 L-12 62 Q-11 44 0 44 Q11 44 12 62 L16 118 Z" fill="none" stroke="#20291a" stroke-width="2"/>' +
      '<path d="M-12 66 Q0 74 12 66" fill="none" stroke="#20291a" stroke-width="2"/>' +
      '<circle cx="0" cy="34" r="11" fill="#e8c39a"/>' +
      '<path d="M-13 30 Q0 14 13 30 L13 26 Q0 10 -13 26 Z" fill="#2e3d24"/>' +
      '<path d="M-18 28 Q0 20 18 28" fill="none" stroke="#2e3d24" stroke-width="4"/>' +
      '<path d="M14 66 L26 78" stroke="#e8c39a" stroke-width="5" stroke-linecap="round"/>' +
      '<g transform="translate(26 78)"><rect x="-7" y="0" width="14" height="20" rx="3" fill="#2b2b33" stroke="#e8b64c" stroke-width="2"/>' +
      '<rect x="-3" y="5" width="6" height="10" rx="2" fill="#f7c948"/></g>' +
      '<path d="M-14 70 L-26 82" stroke="#e8c39a" stroke-width="5" stroke-linecap="round"/>' +
      '</g>';
  };

  C.GULL_SVG =
    '<g transform="translate(700 128)">' +
    '<rect x="-4" y="58" width="8" height="46" fill="#5a3d24"/>' +
    '<ellipse cx="0" cy="30" rx="22" ry="15" fill="#f2f2ee"/>' +
    '<circle cx="16" cy="16" r="9" fill="#f2f2ee"/>' +
    '<path d="M24 15 L33 18 L24 20 Z" fill="#e8a33d"/>' +
    '<circle cx="18" cy="14" r="1.8" fill="#14181f"/>' +
    '<path d="M-20 26 Q-6 14 8 24" fill="none" stroke="#d8d8d2" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-4 44 L-14 56 M4 44 L12 56" stroke="#e8a33d" stroke-width="3"/>' +
    '</g>';

  var STARS = '';
  var STAR_POS = [[40, 40], [110, 90], [180, 36], [260, 70], [330, 30], [420, 80], [500, 44], [580, 90], [660, 38], [760, 70], [840, 44], [910, 88], [70, 150], [300, 130], [540, 140], [880, 150], [150, 180], [460, 170], [700, 180]];
  STAR_POS.forEach(function (p, i) {
    var r = (i % 3 === 0) ? 2.2 : 1.4;
    STARS += '<circle class="star" style="animation-delay:' + ((i % 5) * 0.7) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#dfe9f2"/>';
  });

  var DOCK_SVG =
    '<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A wooden dock at night, with a rowboat, a crate, a gull, and the dark lighthouse in the distance">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="0.7" stop-color="#16244d"/><stop offset="1" stop-color="#1d325e"/></linearGradient>' +
    '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12264a"/><stop offset="1" stop-color="#0a1730"/></linearGradient></defs>' +
    '<rect width="960" height="330" fill="url(#sky)"/>' + STARS +
    '<circle cx="830" cy="70" r="34" fill="#f4e8c1"/><circle cx="818" cy="62" r="30" fill="#f7efce" opacity="0.6"/>' +
    '<path d="M0 250 Q120 238 240 250 T480 250 T720 250 T960 250 L960 330 L0 330 Z" fill="#0e1c3a"/>' +
    '<g><path d="M120 250 L150 120 L170 120 L190 250 Z" fill="#232a35"/><rect x="138" y="118" width="44" height="10" fill="#232a35"/>' +
    '<rect x="146" y="132" width="10" height="10" fill="#f7c948" opacity="0.25"/><rect x="164" y="132" width="10" height="10" fill="#f7c948" opacity="0.25"/></g>' +
    '<rect y="330" width="960" height="210" fill="url(#sea)"/>' +
    '<path d="M0 360 Q80 352 160 360 T320 360 T480 360 T640 360 T800 360 T960 360" fill="none" stroke="#2c4a72" stroke-width="2" opacity="0.7"/>' +
    '<path d="M0 400 Q80 392 160 400 T320 400 T480 400 T640 400 T800 400 T960 400" fill="none" stroke="#2c4a72" stroke-width="2" opacity="0.5"/>' +
    '<g><polygon points="60,330 900,330 880,540 40,540" fill="#4a3420"/>' +
    '<path d="M120 330 L100 540 M240 330 L230 540 M360 330 L360 540 M480 330 L490 540 M600 330 L620 540 M720 330 L750 540 M820 330 L850 540" stroke="#2e2012" stroke-width="4"/>' +
    '<path d="M50 400 L890 400 M45 470 L885 470" stroke="#2e2012" stroke-width="4"/></g>' +
    '<g><path d="M180 470 Q260 430 360 462 Q380 470 360 486 Q260 510 180 492 Q160 480 180 470 Z" fill="#5d4630"/>' +
    '<path d="M190 468 L350 462" stroke="#3a2a18" stroke-width="3"/><path d="M250 452 L255 500 M310 452 L312 500" stroke="#3a2a18" stroke-width="2"/></g>' +
    '<g><rect x="620" y="430" width="90" height="70" rx="4" fill="#6b4a26"/><rect x="620" y="430" width="90" height="12" rx="4" fill="#7d5a30"/>' +
    '<path d="M620 465 L710 465 M620 482 L710 482" stroke="#4a3016" stroke-width="3"/><path d="M640 430 L640 500 M690 430 L690 500" stroke="#4a3016" stroke-width="2"/></g>' +
    C.GULL_SVG + C.KEEPER_SVG(520, 330, 1.15) +
    '<path d="M0 540 L960 540" stroke="#000" stroke-width="2"/>' +
    '</svg>';

  var GROUND_SVG =
    '<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The lighthouse ground floor: a heavy door, a workbench, a lens cloth on a hook, and a winding stair">' +
    '<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#23262e"/></linearGradient></defs>' +
    '<rect width="960" height="540" fill="url(#wall)"/>' +
    '<g stroke="#1a1c22" stroke-width="3" opacity="0.8">' +
    '<path d="M0 90 H960 M0 180 H960 M0 270 H960 M0 360 H960 M120 0 V540 M300 0 V540 M480 0 V540 M660 0 V540 M840 0 V540"/></g>' +
    '<rect y="440" width="960" height="100" fill="#2c2620"/>' +
    '<g><rect x="90" y="130" width="220" height="310" rx="6" fill="#4a3420"/><rect x="90" y="130" width="220" height="310" rx="6" fill="none" stroke="#241a10" stroke-width="4"/>' +
    '<path d="M90 180 H310 M90 240 H310 M90 300 H310 M90 360 H310" stroke="#241a10" stroke-width="5"/>' +
    '<circle cx="290" cy="300" r="10" fill="#c9a227"/><rect x="110" y="150" width="60" height="14" rx="4" fill="#2b2b33"/>' +
    '<rect x="120" y="200" width="180" height="22" rx="4" fill="#2b2b33"/></g>' +
    '<g><rect x="420" y="330" width="260" height="26" rx="4" fill="#6b4a26"/><rect x="430" y="356" width="14" height="84" fill="#4a3016"/><rect x="650" y="356" width="14" height="84" fill="#4a3016"/>' +
    '<rect x="470" y="300" width="70" height="30" rx="4" fill="#8a5a2b"/><circle cx="505" cy="315" r="10" fill="#e8b64c"/>' +
    '<path d="M560 306 h50 M560 318 h50" stroke="#c9a227" stroke-width="3"/></g>' +
    '<g><path d="M760 150 q10 40 -8 70" fill="none" stroke="#8a6a3a" stroke-width="4"/>' +
    '<circle cx="760" cy="148" r="6" fill="#c9a227"/>' +
    '<path d="M742 220 h36 l-6 74 q-12 10 -24 0 z" fill="#7fa8c9"/><path d="M748 240 h24 M750 262 h20" stroke="#dfe9f2" stroke-width="3"/></g>' +
    '<g><path d="M790 440 L880 440 L880 90 L820 90 L820 440" fill="#1d1f26"/>' +
    '<path d="M800 400 L870 400 L870 130 L830 130 L830 400" fill="#2c2f3a"/>' +
    '<path d="M810 360 L860 360 L860 170 L840 170 L840 360" fill="#3a3e4c"/>' +
    '<path d="M820 320 L850 320 L850 210 L840 210 L840 320" fill="#23262e"/></g>' +
    '<g><rect x="700" y="150" width="26" height="40" rx="4" fill="#2b2b33" stroke="#e8b64c" stroke-width="2"/><rect x="706" y="158" width="14" height="20" rx="2" fill="#3a3a44"/></g>' +
    '</svg>';

  var LAMP_SVG =
    '<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The lamp room: tall windows with rain, the great lamp with lens prisms, a crank, and an oil drum">' +
    '<defs><linearGradient id="lampSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="1" stop-color="#1d325e"/></linearGradient>' +
    '<radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#f7c948" stop-opacity="0.9"/><stop offset="1" stop-color="#f7c948" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="960" height="540" fill="#23262e"/>' +
    '<g><rect x="60" y="60" width="180" height="300" rx="8" fill="url(#lampSky)"/><rect x="60" y="60" width="180" height="300" rx="8" fill="none" stroke="#14161c" stroke-width="8"/>' +
    '<path d="M150 60 V360 M60 210 H240" stroke="#14161c" stroke-width="6"/>' +
    '<path d="M90 90 l-12 40 M120 100 l-10 44 M180 80 l-12 40 M210 110 l-10 44" stroke="#9db8d6" stroke-width="3" opacity="0.8"/></g>' +
    '<g><rect x="720" y="60" width="180" height="300" rx="8" fill="url(#lampSky)"/><rect x="720" y="60" width="180" height="300" rx="8" fill="none" stroke="#14161c" stroke-width="8"/>' +
    '<path d="M810 60 V360 M720 210 H900" stroke="#14161c" stroke-width="6"/>' +
    '<path d="M750 90 l-12 40 M780 100 l-10 44 M840 80 l-12 40 M870 110 l-10 44" stroke="#9db8d6" stroke-width="3" opacity="0.8"/></g>' +
    '<circle class="lamp-glow" cx="480" cy="230" r="190" fill="url(#lampGlow)"/>' +
    '<g><rect x="380" y="400" width="200" height="40" rx="6" fill="#3a3f4a"/><rect x="410" y="360" width="140" height="44" rx="6" fill="#2b2b33"/>' +
    '<rect x="430" y="150" width="100" height="220" rx="10" fill="#c9d6e2" opacity="0.9"/>' +
    '<path class="lamp-soot" d="M430 150 h100 v220 h-100 z" fill="#4a4640" opacity="0.75"/>' +
    '<path d="M430 190 H530 M430 240 H530 M430 290 H530 M430 340 H530" stroke="#8fa3b5" stroke-width="4"/>' +
    '<rect x="455" y="120" width="50" height="34" rx="6" fill="#2b2b33"/>' +
    '<g class="lamp-flame"><path d="M480 200 q22 34 0 62 q-22 -28 0 -62" fill="#f7c948"/><path d="M480 214 q12 20 0 36 q-12 -16 0 -36" fill="#f7e08a"/></g>' +
    '<rect x="400" y="110" width="160" height="16" rx="6" fill="#2b2b33"/></g>' +
    '<g><circle cx="300" cy="430" r="34" fill="none" stroke="#c9a227" stroke-width="8"/><circle cx="300" cy="430" r="10" fill="#c9a227"/><path d="M300 396 v-24 M300 464 v24 M266 430 h-24 M334 430 h24" stroke="#c9a227" stroke-width="6"/></g>' +
    '<g><rect x="640" y="380" width="80" height="90" rx="8" fill="#5a3a1a"/><ellipse cx="680" cy="380" rx="40" ry="10" fill="#7d5a30"/><circle cx="680" cy="378" r="10" fill="#2b2b33"/></g>' +
    C.KEEPER_SVG(120, 330, 1.0) +
    '</svg>';

  C.SCENES = {
    dock: {
      title: 'The Dock',
      art: DOCK_SVG,
      intro: 'The dock. The rowboat, the crate, the gull — and the keeper, lantern in hand, waiting on you.',
      hotspots: [
        { id: 'boat', label: 'Rowboat', x: 17, y: 80, w: 22, h: 12, kind: 'take', item: 'key', flag: 'keyTaken', look: 'A weathered rowboat, beached on the planks. Something glints under its seat.' },
        { id: 'crate', label: 'Supply Crate', x: 63, y: 78, w: 12, h: 14, kind: 'take', item: 'oil', flag: 'oilTaken', look: 'A supply crate, stencilled LAMP OIL. It rattles when you nudge it.' },
        { id: 'door', label: 'Lighthouse Door', x: 12, y: 38, w: 8, h: 9, kind: 'door', look: 'The lighthouse door, iron-banded and locked, at the foot of the dark tower.' },
        { id: 'gull', label: 'Gull', x: 70, y: 20, w: 9, h: 16, kind: 'talk', look: 'A grey gull on a post, watching the storm like it owns the bay.' },
        { id: 'keeper', label: 'The Keeper', x: 52, y: 58, w: 10, h: 24, kind: 'keeper', look: 'The keeper stands in his oilskin coat, lantern in hand. "The lamp is out," he says. "Find what I need."' },
        { id: 'sea', label: 'The Sea', x: 2, y: 62, w: 14, h: 12, kind: 'look', look: 'Black water, white caps. Somewhere out there a ship is making for the rocks.' },
        { id: 'lighthouse', label: 'Lighthouse', x: 11, y: 20, w: 10, h: 16, kind: 'look', look: 'The lighthouse stands dark against the storm. Its great lamp should be burning — it is not.' },
        { id: 'moon', label: 'Moon', x: 82, y: 4, w: 12, h: 16, kind: 'look', look: 'A pale moon behind racing cloud. Not enough light to save any ship.' }
      ]
    },
    ground: {
      title: 'Ground Floor',
      art: GROUND_SVG,
      intro: 'Inside at last. Stone walls, the workbench, the cloth on its hook — and the winding stair up to the lamp.',
      hotspots: [
        { id: 'door', label: 'Heavy Door', x: 8, y: 22, w: 25, h: 58, kind: 'door', look: 'A heavy iron-banded door. It is the only way in — or out.' },
        { id: 'workbench', label: 'Workbench', x: 42, y: 54, w: 30, h: 26, kind: 'take', item: 'matches', flag: 'matchesTaken', look: 'The workbench: wicks, tools, and a tin of matches, dry as bone.' },
        { id: 'clothHook', label: 'Lens Cloth', x: 76, y: 24, w: 7, h: 22, kind: 'take', item: 'cloth', flag: 'clothTaken', look: 'A soft lens cloth hangs on a hook by the stair, made for polishing glass.' },
        { id: 'stair', label: 'Winding Stair', x: 83, y: 16, w: 10, h: 66, kind: 'go', to: 'lamp', look: 'The winding stair climbs into the dark, up to the lamp room.' },
        { id: 'wallLamp', label: 'Wall Lamp', x: 69, y: 28, w: 5, h: 9, kind: 'look', look: 'An unlit wall lamp. The keeper lights it last, after the great lamp burns.' }
      ]
    },
    lamp: {
      title: 'Lamp Room',
      art: LAMP_SVG,
      intro: 'The lamp room. Rain on the windows, the great lamp in the middle — sooty, dry, and unlit.',
      hotspots: [
        { id: 'lamp', label: 'The Great Lamp', x: 38, y: 18, w: 24, h: 62, kind: 'lamp', look: 'The great lamp. Its lens is sooty, its reservoir dry, and no flame burns.' },
        { id: 'keeperLamp', label: 'The Keeper', x: 11, y: 58, w: 10, h: 24, kind: 'keeper', look: 'The keeper has followed you up. "Clean it, fill it, light it," he says. "In that order."' },
        { id: 'crank', label: 'Crank', x: 28, y: 74, w: 10, h: 14, kind: 'look', look: 'The crank that turns the lamp. It will matter once the lamp burns — not before.' },
        { id: 'drum', label: 'Oil Drum', x: 65, y: 68, w: 11, h: 20, kind: 'look', look: 'A drum of lamp oil, long empty. The can from the dock is what you have.' },
        { id: 'window', label: 'Rainy Window', x: 5, y: 10, w: 20, h: 56, kind: 'look', look: 'Rain streaks the glass. Beyond it, the ship\'s lights pitch toward the rocks.' }
      ]
    }
  };
})(window.Clockwork);
