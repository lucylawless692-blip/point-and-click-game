// Keeper of the Last Light — screenshot scenes behind ?shot=cover|start|oil|win.
// Each scene plays the real rules forward from a fresh state with a fixed script of
// actions, so the frame is what a short game really looks like and the same seed
// always gives the same frame. No randomness is used anywhere in the staging.

import { ITEM_MATCHES, ITEM_OILCAN } from './state.js';
import { openDrawer, takeOilCan, useItemOnLamp } from './puzzles.js';
import { say } from './dialogue.js';

/**
 * Stage the named scene on `state` and return the dialogue the frame should show.
 * cover: mid-game, both objects in the pocket, Mira walking to the lamp.
 * start: the opening frame, lamp dark, log empty, Mira by the drawer.
 * oil:   the tank just filled, Mira at the lamp with the matches ready.
 * win:   the lamp lit, beam sweeping, the ending line showing.
 */
export function stageShot(name, state) {
  if (name === 'cover') {
    openDrawer(state);
    takeOilCan(state);
    state.miraX = 820;
    state.walkTargetX = 950;
    state.facing = 1;
    say(state, 'Mira', 'Oil in hand, matches in pocket — the lamp is waiting.');
    return;
  }
  if (name === 'oil') {
    openDrawer(state);
    takeOilCan(state);
    useItemOnLamp(state, ITEM_OILCAN);
    state.selectedItem = ITEM_MATCHES;
    state.miraX = 950;
    state.walkTargetX = null;
    say(state, 'Mira', 'The tank is full and the wick waits. One match, and we are lit.');
    return;
  }
  if (name === 'win') {
    openDrawer(state);
    takeOilCan(state);
    useItemOnLamp(state, ITEM_OILCAN);
    useItemOnLamp(state, ITEM_MATCHES);
    state.miraX = 950;
    state.walkTargetX = null;
    return;
  }
  // start: leave the fresh state alone, Mira by the drawer.
  state.miraX = 300;
  state.walkTargetX = null;
}
