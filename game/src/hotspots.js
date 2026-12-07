// Keeper of the Last Light — hotspots: the clickable things in the room, their
// shapes, their cursor labels, and what a click on each one does. Walking answers
// at once: clicking a hotspot first walks Mira to it, then the action fires.

import { ITEM_MATCHES, ITEM_OILCAN } from './state.js';
import { gullLine, lookOutWindow, readLogbook, say } from './dialogue.js';
import { inspectLamp, openDrawer, takeOilCan, useItemOnLamp } from './puzzles.js';

/** Every hotspot: a name, a canvas rectangle, a cursor label, and its action. */
export const HOTSPOTS = [
  {
    id: 'drawer',
    name: 'Drawer',
    rect: { x: 60, y: 470, w: 150, h: 110 },
    label: 'Open the drawer',
    act: (state) => openDrawer(state),
  },
  {
    id: 'shelf',
    name: 'Oil shelf',
    rect: { x: 250, y: 250, w: 170, h: 90 },
    label: 'Take the oil can',
    act: (state) => takeOilCan(state),
  },
  {
    id: 'lamp',
    name: 'Great lamp',
    rect: { x: 880, y: 180, w: 260, h: 300 },
    label: 'The great lamp',
    act: (state) => {
      if (state.selectedItem === ITEM_OILCAN || state.selectedItem === ITEM_MATCHES) {
        useItemOnLamp(state, state.selectedItem);
      } else {
        inspectLamp(state);
      }
    },
  },
  {
    id: 'gull',
    name: 'Gull',
    rect: { x: 480, y: 190, w: 90, h: 80 },
    label: 'Talk to the gull',
    act: (state) => say(state, 'Gull', gullLine(state)),
  },
  {
    id: 'window',
    name: 'Storm window',
    rect: { x: 560, y: 120, w: 220, h: 200 },
    label: 'Look out at the storm',
    act: (state) => lookOutWindow(state),
  },
  {
    id: 'logbook',
    name: 'Logbook',
    rect: { x: 700, y: 480, w: 130, h: 70 },
    label: 'Read the logbook',
    act: (state) => readLogbook(state),
  },
];

/** The hotspot under a canvas point, or null when the point is bare floor. */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const r = spot.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return spot;
  }
  return null;
}

/** Where Mira stands to work a hotspot: just in front of it, on the floor. */
export function standPoint(spot) {
  const r = spot.rect;
  return { x: Math.min(Math.max(r.x + r.w / 2, 120), 1160), y: 560 };
}
