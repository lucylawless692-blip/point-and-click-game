// Keeper of the Last Light — the puzzle chain: every use of an item on a hotspot.
// The chain is solved from the story, not by combining everything with everything:
// matches are for the lamp's wick, oil is for the lamp's tank, and the logbook warns
// that a dry wick takes no spark, so oil must come before flame.

import { ITEM_MATCHES, ITEM_OILCAN, addLog, giveItem, takeItem } from './state.js';
import { say } from './dialogue.js';

/** Open the drawer and take the matches from it. */
export function openDrawer(state) {
  if (state.inventory.includes(ITEM_MATCHES)) {
    say(state, 'Mira', 'The drawer is empty now — the matches are in my pocket.');
    return;
  }
  state.drawerOpened = true;
  giveItem(state, ITEM_MATCHES);
  addLog(state, 'Found the matches in the drawer.');
  say(state, 'Mira', 'Matches, dry as bone. One spark is all the lamp will need.');
}

/** Take the oil can down from the shelf. */
export function takeOilCan(state) {
  if (state.inventory.includes(ITEM_OILCAN)) {
    say(state, 'Mira', 'The oil can is already in my hand.');
    return;
  }
  giveItem(state, ITEM_OILCAN);
  state.oilCanTaken = true;
  addLog(state, 'Took the oil can from the shelf.');
  say(state, 'Mira', 'The oil can — heavy, and full. The lamp drinks first tonight.');
}

/**
 * Use the selected inventory item on the great lamp.
 * Oil fills the tank; matches light the wick, but only once the tank holds oil.
 * Lighting the lamp wins the game.
 */
export function useItemOnLamp(state, item) {
  if (item === ITEM_OILCAN) {
    if (state.lampOil >= 100) {
      say(state, 'Mira', 'The tank is full already. No sense spilling good oil.');
      return;
    }
    state.lampOil = 100;
    takeItem(state, ITEM_OILCAN);
    addLog(state, 'Filled the lamp with oil — tank full.');
    say(state, 'Mira', 'Oil glugs into the tank, right to the brim. Now — a spark.');
    return;
  }
  if (item === ITEM_MATCHES) {
    if (state.lampLit) {
      say(state, 'Mira', 'The lamp already burns bright. No need for another match.');
      return;
    }
    if (state.lampOil < 100) {
      say(state, 'Mira', 'The wick is dry — the match hisses and dies. Oil first, then flame.');
      return;
    }
    state.lampLit = true;
    state.won = true;
    addLog(state, 'Lit the great lamp — the light is back!');
    say(state, 'Mira', 'The lamp catches — and the whole room turns to gold. The light is back!');
    return;
  }
  say(state, 'Mira', 'That will not help the lamp.');
}

/** Plain clicks on the lamp with nothing selected: a nudge toward the chain. */
export function inspectLamp(state) {
  if (state.lampLit) {
    say(state, 'Mira', 'The great lamp burns steady, turning its beam out over the sea.');
  } else if (state.lampOil < 100) {
    say(state, 'Mira', 'The great lamp, cold and dry. It needs oil — and then a match.');
  } else {
    say(state, 'Mira', 'The tank is full and the wick waits. One match, and we are lit.');
  }
}
