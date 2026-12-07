// Keeper of the Last Light — sound: tiny WebAudio blips, synthesised live, no files.
// Every sound is a short oscillator note, so the game loads nothing over the network.

let audioContext = null;

/** The shared AudioContext, created on the first user gesture. */
export function ensureAudio() {
  if (audioContext === null) {
    try {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      audioContext = new Ctor();
    } catch {
      audioContext = null;
    }
  }
  if (audioContext !== null && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

/** One short note: frequency in hertz, length in seconds, a soft triangle wave. */
function blip(frequency, seconds, gainValue) {
  const ctx = ensureAudio();
  if (ctx === null) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + seconds);
}

/** A soft click for walking and selecting. */
export function playClick() {
  blip(660, 0.07, 0.08);
}

/** A two-note chime for picking something up. */
export function playPickup() {
  blip(523, 0.1, 0.1);
  setTimeout(() => blip(784, 0.14, 0.1), 70);
}

/** A warm rising chord for the lamp catching. */
export function playLight() {
  blip(392, 0.25, 0.12);
  setTimeout(() => blip(523, 0.3, 0.12), 120);
  setTimeout(() => blip(659, 0.4, 0.12), 240);
}
