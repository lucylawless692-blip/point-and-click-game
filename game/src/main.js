// Keeper of the Last Light — main: the game loop, the mouse, and the walk-then-act
// rule. Clicking a hotspot walks Mira to it first and the action fires on arrival,
// so walking and using answer at once and the player never waits on a dead click.

import { ITEM_MATCHES, ITEM_OILCAN, createGameState } from './state.js';
import { hotspotAt, standPoint } from './hotspots.js';
import { paintFrame } from './painter.js';
import { stageShot } from './shots.js';
import { playClick, playLight, playPickup } from './audio.js';
import { say } from './dialogue.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const state = createGameState();
let hovered = null;
let pendingAction = null;
let lastDialogue = '';

const WALK_SPEED = 260;
const ARRIVE_WITHIN = 8;

/** The canvas point under a mouse event, in the canvas's own 1280x720 space. */
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

/** The inventory slot under a canvas point, or null. */
function inventorySlotAt(x, y) {
  if (y < 656 || y > 712) return null;
  if (x >= 110 && x <= 186) return ITEM_MATCHES;
  if (x >= 202 && x <= 278) return ITEM_OILCAN;
  return null;
}

/** Walk Mira toward her target; true when she has arrived. */
function stepWalk(state, dt) {
  if (state.walkTargetX === null) return true;
  const dx = state.walkTargetX - state.miraX;
  if (Math.abs(dx) <= ARRIVE_WITHIN) {
    state.miraX = state.walkTargetX;
    state.walkTargetX = null;
    return true;
  }
  state.facing = dx > 0 ? 1 : -1;
  state.miraX += Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
  return false;
}

/** Fire the action Mira walked to, with its sound. */
function firePendingAction() {
  if (pendingAction === null) return;
  const action = pendingAction;
  pendingAction = null;
  const beforeLit = state.lampLit;
  const beforeItems = state.inventory.length;
  action(state);
  if (state.lampLit && !beforeLit) playLight();
  else if (state.inventory.length > beforeItems) playPickup();
  else playClick();
}

canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(event);
  hovered = hotspotAt(p.x, p.y);
  const slot = inventorySlotAt(p.x, p.y);
  canvas.style.cursor = hovered !== null || slot !== null ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  const p = canvasPoint(event);
  if (state.won) {
    // A fresh game: a new state, same as the opening frame.
    const fresh = createGameState();
    Object.assign(state, fresh);
    say(state, 'Mira', 'Storm night. The great lamp is dark, and the ships are out there.');
    return;
  }
  const slot = inventorySlotAt(p.x, p.y);
  if (slot !== null) {
    if (!state.inventory.includes(slot)) return;
    state.selectedItem = state.selectedItem === slot ? null : slot;
    say(state, 'Mira', slot === ITEM_MATCHES
      ? 'Matches, dry as bone — for the lamp’s wick.'
      : 'The oil can — for the lamp’s tank.');
    playClick();
    return;
  }
  const spot = hotspotAt(p.x, p.y);
  if (spot !== null) {
    const stand = standPoint(spot);
    state.walkTargetX = stand.x;
    pendingAction = spot.act;
    return;
  }
  // Bare floor: just walk there.
  state.walkTargetX = Math.min(Math.max(p.x, 60), 1220);
  pendingAction = null;
  playClick();
});

/** One frame: walk, act on arrival, draw, and announce the dialogue line. */
function frame(now, dt) {
  if (stepWalk(state, dt) && pendingAction !== null) firePendingAction();
  paintFrame(ctx, state, hovered, now);
  if (state.dialogue !== lastDialogue) {
    lastDialogue = state.dialogue;
    statusLine.textContent = `${state.dialogueSpeaker}: ${state.dialogue}`;
  }
}

// A staged screenshot scene (?shot=cover|start|oil|win) sets the state up front and
// freezes the clock, so the same seed always gives the same frame.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot !== null) {
  stageShot(shot, state);
  paintFrame(ctx, state, hotspotAt(1010, 300), 1000);
} else {
  let last = performance.now();
  const loop = (now) => {
    frame(now, Math.min((now - last) / 1000, 0.05));
    last = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
