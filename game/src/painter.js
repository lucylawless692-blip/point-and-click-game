// Keeper of the Last Light — painter: the painted room, the character, the lamp
// and every panel, drawn on canvas with no image files at all.

import { ITEM_MATCHES, ITEM_OILCAN, resourceLine } from './state.js';
import { HOTSPOTS } from './hotspots.js';

const W = 1280;
const H = 720;

/** The warm wood wall, stone floor and the storm window with rain. */
export function paintRoom(ctx, state, now) {
  // Wall of warm planks, darker toward the edges.
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#3a2a1c');
  wall.addColorStop(1, '#241a10');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 560);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  // Stone floor.
  ctx.fillStyle = '#2c2a33';
  ctx.fillRect(0, 560, W, 160);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let y = 590; y < H; y += 42) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // A braided rug under the lamp table.
  ctx.fillStyle = '#6b2d2d';
  ctx.beginPath();
  ctx.ellipse(1000, 600, 210, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(1000, 600, 180, 26, 0, 0, Math.PI * 2);
  ctx.stroke();

  paintStormWindow(ctx, now);
  paintShelf(ctx, state);
  paintDrawer(ctx, state);
  paintLogbook(ctx);
  paintLampTable(ctx, state, now);
  paintGull(ctx, state, now);
}

/** The arched storm window: black sea, rain streaks, a lightning flash now and then. */
function paintStormWindow(ctx, now) {
  const flash = Math.sin(now / 2600) > 0.985;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(560, 320);
  ctx.lineTo(560, 160);
  ctx.quadraticCurveTo(670, 90, 780, 160);
  ctx.lineTo(780, 320);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 100, 0, 320);
  sky.addColorStop(0, flash ? '#8fa8c9' : '#101826');
  sky.addColorStop(1, flash ? '#3d5470' : '#05070d');
  ctx.fillStyle = sky;
  ctx.fillRect(540, 90, 260, 240);
  // The black sea, rolling.
  ctx.fillStyle = '#0a1420';
  ctx.beginPath();
  ctx.moveTo(540, 260);
  for (let x = 540; x <= 800; x += 20) ctx.lineTo(x, 260 + Math.sin((x + now / 60) / 40) * 8);
  ctx.lineTo(800, 330);
  ctx.lineTo(540, 330);
  ctx.closePath();
  ctx.fill();
  // Rain streaks.
  ctx.strokeStyle = 'rgba(180,200,230,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 26; i += 1) {
    const rx = 560 + ((i * 67 + now / 14) % 210);
    const ry = 110 + ((i * 53 + now / 7) % 200);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = '#171008';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(560, 320);
  ctx.lineTo(560, 160);
  ctx.quadraticCurveTo(670, 90, 780, 160);
  ctx.lineTo(780, 320);
  ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(670, 110);
  ctx.lineTo(670, 320);
  ctx.moveTo(560, 220);
  ctx.lineTo(780, 220);
  ctx.stroke();
}

/** The shelf with the oil can, and a row of jars. */
function paintShelf(ctx, state) {
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(250, 330, 170, 14);
  ctx.fillRect(250, 250, 10, 94);
  ctx.fillRect(410, 250, 10, 94);
  // Jars.
  ctx.fillStyle = '#7a5c2e';
  ctx.fillRect(268, 292, 26, 38);
  ctx.fillStyle = '#5c7a4a';
  ctx.fillRect(306, 300, 22, 30);
  // The oil can, until Mira takes it down from the shelf.
  if (!state.oilCanTaken) {
    ctx.fillStyle = '#b08d2e';
    ctx.fillRect(348, 282, 52, 48);
    ctx.fillStyle = '#8a6d1f';
    ctx.beginPath();
    ctx.moveTo(400, 292);
    ctx.lineTo(416, 278);
    ctx.lineTo(416, 300);
    ctx.lineTo(400, 306);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d9b64a';
    ctx.fillRect(362, 272, 20, 12);
  }
}

/** The drawer cabinet, open once the matches are taken. */
function paintDrawer(ctx, state) {
  ctx.fillStyle = '#3d2a18';
  ctx.fillRect(60, 470, 150, 110);
  ctx.fillStyle = '#54371f';
  ctx.fillRect(70, 480, 130, 44);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(135, 502, 6, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpened && !state.inventory.includes(ITEM_MATCHES)) {
    ctx.fillStyle = '#2a1d10';
    ctx.fillRect(70, 480, 130, 44);
  }
}

/** The logbook on its little stand. */
function paintLogbook(ctx) {
  ctx.fillStyle = '#5a4026';
  ctx.fillRect(700, 520, 130, 12);
  ctx.fillStyle = '#e8d9b0';
  ctx.save();
  ctx.translate(765, 510);
  ctx.rotate(-0.06);
  ctx.fillRect(-52, -14, 104, 28);
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 1;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-44, i * 8);
    ctx.lineTo(44, i * 8);
    ctx.stroke();
  }
  ctx.restore();
}

/** The great brass lamp on its table, with its glow when lit. */
function paintLampTable(ctx, state, now) {
  // Table.
  ctx.fillStyle = '#3d2a18';
  ctx.fillRect(880, 480, 260, 16);
  ctx.fillRect(900, 496, 16, 64);
  ctx.fillRect(1104, 496, 16, 64);
  // Brass lamp body.
  const flicker = state.lampLit ? 0.85 + Math.sin(now / 130) * 0.1 : 0;
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.ellipse(1010, 452, 62, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b08d2e';
  ctx.fillRect(1000, 380, 20, 60);
  ctx.beginPath();
  ctx.moveTo(986, 380);
  ctx.lineTo(1034, 380);
  ctx.lineTo(1024, 330);
  ctx.lineTo(996, 330);
  ctx.closePath();
  ctx.fill();
  // Glass chimney and flame.
  ctx.fillStyle = 'rgba(200,220,235,0.35)';
  ctx.fillRect(996, 300, 28, 34);
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(1010, 315, 4, 1010, 315, 190);
    glow.addColorStop(0, `rgba(255,210,90,${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255,210,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(800, 110, 420, 420);
    ctx.fillStyle = '#ffd25a';
    ctx.beginPath();
    ctx.ellipse(1010, 316, 9, 15 + Math.sin(now / 90) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(1010, 319, 4, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(1006, 308, 8, 16);
  }
  // Oil gauge on the tank.
  ctx.fillStyle = '#1c1408';
  ctx.fillRect(958, 440, 14, 26);
  ctx.fillStyle = '#d9a521';
  ctx.fillRect(959, 465 - Math.round(24 * state.lampOil / 100), 12, Math.round(24 * state.lampOil / 100));
}

/** The gull on the windowsill, who watches everything. */
function paintGull(ctx, state, now) {
  const bob = Math.sin(now / 500) * 2;
  const x = 525;
  const y = 240 + bob;
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 20, y - 12, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2a541';
  ctx.beginPath();
  ctx.moveTo(x + 28, y - 12);
  ctx.lineTo(x + 40, y - 9);
  ctx.lineTo(x + 28, y - 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(x + 23, y - 14, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 6);
  ctx.quadraticCurveTo(x - 34, y + 2, x - 30, y - 12);
  ctx.stroke();
}

/** Mira, the keeper: hooded cloak, lantern in hand, walking with a small bob. */
export function paintMira(ctx, state, now) {
  const walking = state.walkTargetX !== null;
  const bob = walking ? Math.sin(now / 110) * 3 : Math.sin(now / 700) * 1;
  const x = state.miraX;
  const y = state.miraY + bob;
  const dir = state.facing;
  // Cloak.
  ctx.fillStyle = '#274b63';
  ctx.beginPath();
  ctx.moveTo(x - 22, y);
  ctx.quadraticCurveTo(x - 26, y - 62, x - 8, y - 78);
  ctx.lineTo(x + 8, y - 78);
  ctx.quadraticCurveTo(x + 26, y - 62, x + 22, y);
  ctx.closePath();
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#1d3a4d';
  ctx.beginPath();
  ctx.arc(x, y - 82, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x + dir * 4, y - 80, 8, 0, Math.PI * 2);
  ctx.fill();
  // Her little hand lantern, swaying as she walks.
  const sway = walking ? Math.sin(now / 110) * 4 : 0;
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + dir * 18, y - 46);
  ctx.lineTo(x + dir * 30, y - 30 + sway);
  ctx.stroke();
  ctx.fillStyle = '#ffd25a';
  ctx.fillRect(x + dir * 26 - 5, y - 30 + sway, 10, 14);
  ctx.fillStyle = '#8a6d1f';
  ctx.fillRect(x + dir * 26 - 6, y - 33 + sway, 12, 4);
}

/** The pulsing glow around hotspots, and the hovered one's label. */
export function paintHotspotGlow(ctx, hovered, now) {
  const pulse = 0.45 + Math.sin(now / 300) * 0.2;
  for (const spot of HOTSPOTS) {
    const r = spot.rect;
    ctx.strokeStyle = spot === hovered ? `rgba(255,210,90,${0.95})` : `rgba(255,210,90,${pulse})`;
    ctx.lineWidth = spot === hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.setLineDash([]);
    // A small sparkle dot above each hotspot so it reads as usable.
    ctx.fillStyle = `rgba(255,220,120,${0.6 + pulse * 0.4})`;
    ctx.beginPath();
    ctx.arc(r.x + r.w / 2, r.y - 8, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The top bar: title on the left, the lamp's resource figure on the right. */
export function paintTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(10,8,16,0.72)';
  ctx.fillRect(0, 0, W, 44);
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Keeper of the Last Light', 18, 23);
  ctx.textAlign = 'right';
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = state.lampLit ? '#ffd25a' : '#c9c2b2';
  ctx.fillText(resourceLine(state), W - 18, 23);
  ctx.textAlign = 'left';
}

/** The dialogue bar: speaker name and the current line, always readable. */
export function paintDialogueBar(ctx, state) {
  ctx.fillStyle = 'rgba(10,8,16,0.82)';
  ctx.fillRect(0, 584, W, 64);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 584);
  ctx.lineTo(W, 584);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`${state.dialogueSpeaker}:`, 22, 608);
  ctx.fillStyle = '#f2ead2';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText(state.dialogue, 22, 634);
}

/** The inventory strip: two slots, each holding an object Mira carries. */
export function paintInventoryStrip(ctx, state, hoveredSlot) {
  ctx.fillStyle = 'rgba(10,8,16,0.82)';
  ctx.fillRect(0, 648, W, 72);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('POCKET', 22, 672);
  const slots = [ITEM_MATCHES, ITEM_OILCAN];
  slots.forEach((item, i) => {
    const x = 110 + i * 92;
    const y = 656;
    const held = state.inventory.includes(item);
    const selected = state.selectedItem === item;
    ctx.fillStyle = selected ? '#4a3410' : '#1d1826';
    ctx.fillRect(x, y, 76, 56);
    ctx.strokeStyle = selected ? '#ffd25a' : '#6b5a33';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeRect(x, y, 76, 56);
    if (held) {
      paintItemIcon(ctx, item, x + 38, y + 24);
      ctx.fillStyle = '#e8d9b0';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(item === ITEM_MATCHES ? 'Matches' : 'Oil can', x + 38, y + 50);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#5a5344';
      ctx.font = 'italic 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('empty', x + 38, y + 32);
      ctx.textAlign = 'left';
    }
  });
  ctx.fillStyle = '#8a8272';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('Click an object to pick it up, then click the lamp to use it.', 320, 690);
  void hoveredSlot;
}

/** The little icons drawn in the inventory slots. */
function paintItemIcon(ctx, item, cx, cy) {
  if (item === ITEM_MATCHES) {
    ctx.fillStyle = '#c96a2e';
    ctx.fillRect(cx - 14, cy - 4, 28, 5);
    ctx.fillStyle = '#e8d9b0';
    ctx.fillRect(cx - 14, cy - 8, 28, 4);
    ctx.fillStyle = '#8a2a1a';
    ctx.beginPath();
    ctx.arc(cx + 16, cy - 2, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#b08d2e';
    ctx.fillRect(cx - 14, cy - 8, 28, 20);
    ctx.fillStyle = '#8a6d1f';
    ctx.beginPath();
    ctx.moveTo(cx + 14, cy - 4);
    ctx.lineTo(cx + 24, cy - 10);
    ctx.lineTo(cx + 24, cy + 2);
    ctx.lineTo(cx + 14, cy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d9b64a';
    ctx.fillRect(cx - 6, cy - 14, 12, 7);
  }
}

/** The log of what was found and done, top right under the resource line. */
export function paintLogPanel(ctx, state) {
  if (state.log.length === 0) return;
  ctx.fillStyle = 'rgba(10,8,16,0.6)';
  const lines = state.log.slice(-3);
  const h = 20 + lines.length * 18;
  ctx.fillRect(W - 330, 52, 312, h);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('KEEPER’S LOG', W - 318, 70);
  ctx.fillStyle = '#d8d0bc';
  ctx.font = '13px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(`• ${line}`, W - 318, 90 + i * 18));
}

/** The win overlay: the beam sweeps the sea and the ending line appears. */
export function paintWinOverlay(ctx, state, now) {
  if (!state.won) return;
  const sweep = 1010 + Math.sin(now / 900) * 260;
  const beam = ctx.createLinearGradient(1010, 315, sweep, 120);
  beam.addColorStop(0, 'rgba(255,220,110,0.5)');
  beam.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(1010, 300);
  ctx.lineTo(sweep, 100);
  ctx.lineTo(sweep, 180);
  ctx.lineTo(1010, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(10,8,16,0.55)';
  ctx.fillRect(0, 240, W, 150);
  ctx.fillStyle = '#ffd25a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS BACK', W / 2, 300);
  ctx.fillStyle = '#f2ead2';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('The beam turns over the sea — and out there, the ships turn for home.', W / 2, 340);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#c9a227';
  ctx.fillText('Click anywhere to play again', W / 2, 372);
  ctx.textAlign = 'left';
}

/** One whole frame: room, character, glows, bars, log and the win overlay. */
export function paintFrame(ctx, state, hovered, now) {
  ctx.clearRect(0, 0, W, H);
  paintRoom(ctx, state, now);
  paintMira(ctx, state, now);
  paintHotspotGlow(ctx, hovered, now);
  paintTopBar(ctx, state);
  paintLogPanel(ctx, state);
  paintDialogueBar(ctx, state);
  paintInventoryStrip(ctx, state, null);
  paintWinOverlay(ctx, state, now);
  if (hovered) {
    ctx.fillStyle = '#0d0a14';
    ctx.fillRect(18, 52, 220, 28);
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 52, 220, 28);
    ctx.fillStyle = '#ffd25a';
    ctx.font = '15px Georgia, serif';
    ctx.fillText(hovered.label, 30, 71);
  }
}
