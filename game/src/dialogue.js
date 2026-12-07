// Keeper of the Last Light — dialogue: what Mira says, and what the gull remembers.
// The gull is the NPC who remembers what you did: it answers differently before and
// after the lamp is lit, and again once it has greeted the lit lamp.

import { addLog } from './state.js';

/** Say a line: it becomes the dialogue-bar text, with its speaker named. */
export function say(state, speaker, line) {
  state.dialogue = line;
  state.dialogueSpeaker = speaker;
}

/** The gull's answer, which depends on what has happened so far. */
export function gullLine(state) {
  if (state.lampLit) {
    if (state.gullGreetedLit) return 'Kree! Bright again, keeper. The ships can see us now.';
    state.gullGreetedLit = true;
    return 'Kree! The light! I knew you would bring it back, keeper.';
  }
  if (state.gullSpoken) return 'Kree... the dark is coming in off the sea. Hurry, keeper.';
  state.gullSpoken = true;
  return 'Kree! The lamp is out, keeper. The ships cannot see the rocks tonight.';
}

/** The logbook's warning, read once. */
export function readLogbook(state) {
  state.logbookRead = true;
  addLog(state, 'Read the logbook: "Oil first, then flame — a dry wick takes no spark."');
  say(state, 'Mira', '“Oil first, then flame — a dry wick takes no spark.” Noted, old keeper.');
}

/** The window's view of the storm, which changes once the lamp burns. */
export function lookOutWindow(state) {
  if (state.lampLit) {
    say(state, 'Mira', 'The beam sweeps the sea. Out there, a ship turns for home. Thank the light.');
  } else {
    say(state, 'Mira', 'Rain, black water, and somewhere out there — ships, blind in the dark.');
  }
}
