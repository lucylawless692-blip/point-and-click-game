// Keeper of the Last Light — game state: inventory, log, flags and the lamp.
// Pure logic, no DOM: the headless play-through test imports this directly.

export const ITEM_MATCHES = 'matches';
export const ITEM_OILCAN = 'oilcan';

export function createGameState() {
  return {
    // Where Mira stands, and where she is walking to (null when idle).
    miraX: 300,
    miraY: 560,
    walkTargetX: null,
    facing: 1,
    // What Mira carries. The inventory strip shows these, two at most.
    inventory: [],
    selectedItem: null,
    // The lamp's resource figure: oil in percent, and whether it burns.
    lampOil: 0,
    lampLit: false,
    won: false,
    // The gull remembers: true once it has been spoken to after the lamp is lit.
    gullGreetedLit: false,
    gullSpoken: false,
    drawerOpened: false,
    oilCanTaken: false,
    logbookRead: false,
    // The running log of what was found and done, newest last.
    log: [],
    // The dialogue line shown in the dialogue bar.
    dialogue: 'Storm night. The great lamp is dark, and the ships are out there.',
    dialogueSpeaker: 'Mira',
  };
}

/** Add a line to the in-game log, keeping it short enough to read at a glance. */
export function addLog(state, line) {
  state.log.push(line);
  if (state.log.length > 6) state.log.shift();
}

/** Give Mira an item, if she does not already carry it. */
export function giveItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

/** Take an item out of Mira's inventory. */
export function takeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selectedItem === item) state.selectedItem = null;
}

/** The one-line summary of the lamp's resource, shown top right. */
export function resourceLine(state) {
  const matches = state.inventory.includes(ITEM_MATCHES) ? 'Matches: in pocket' : 'Matches: none';
  return `Lamp oil: ${state.lampOil}%  ·  ${matches}`;
}
