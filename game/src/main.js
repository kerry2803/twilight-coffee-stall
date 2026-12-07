// main.js — loop + state for Twilight Coffee Stall: mouse/keyboard input, toast,
// win screen, screenshot presets (?shot=), and the title header.

import { drawScene } from './scene.js';
import { HOTSPOTS, hitHotspot, drawHotspotHints, handleHotspot } from './hotspots.js';
import { drawInventory, hitSlot, SLOTS } from './inventory.js';
import { drawDialogue, lineFor, nudgeFor } from './dialogue.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = {
  step: 0,            // 0 start, 1 key, 2 beans, 3 brewing, 4 won
  items: [],
  selected: null,
  catAwake: false,
  drawerOpen: false,
  brewing: false,
  brewStart: 0,
  steam: false,
  won: false,
  toast: 'Click Milo the cat to begin.',
  toastUntil: 0,
  hoverId: null,
  hoverSlotId: null,
  mouseX: -1,
  mouseY: -1,
};

function setToast(text, ms = 4200) {
  state.toast = text;
  state.toastUntil = performance.now() + ms;
  if (statusEl) statusEl.textContent = text;
}

function reset() {
  state.step = 0;
  state.items = [];
  state.selected = null;
  state.catAwake = false;
  state.drawerOpen = false;
  state.brewing = false;
  state.steam = false;
  state.won = false;
  setToast('Click Milo the cat to begin.');
}

// Deterministic presets for screenshots (?shot=cover|cat|drawer|win|start).
function applyShot(name) {
  reset();
  if (name === 'cat') {
    state.catAwake = true;
    state.items = ['key'];
    state.step = 1;
    setToast('Milo woke up! The Drawer Key dropped — it’s in your bag.', 9000);
  } else if (name === 'drawer') {
    state.catAwake = true;
    state.drawerOpen = true;
    state.items = ['key', 'beans'];
    state.step = 2;
    setToast('Click! The drawer opens — Twilight Coffee Beans inside!', 9000);
  } else if (name === 'cover') {
    state.catAwake = true;
    state.drawerOpen = true;
    state.items = ['key', 'beans'];
    state.step = 2;
    state.steam = true;
    setToast('Beans in your bag. Brew them in the Copper Kettle, then serve Mr. Alden.', 9000);
  } else if (name === 'win') {
    state.catAwake = true;
    state.drawerOpen = true;
    state.items = ['key', 'beans'];
    state.step = 4;
    state.brewing = true;
    state.won = true;
    setToast('Twilight Coffee served — Mr. Alden smiles, at last he can go home.', 9000);
  }
}

function toCanvas(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * 1280,
    y: ((e.clientY - r.top) / r.height) * 720,
  };
}

function playSound(name) {
  if (!name) return;
  if (name === 'ding') sfx.ding();
  else if (name === 'locked') sfx.locked();
  else if (name === 'hiss') sfx.hiss();
  else if (name === 'chime') sfx.chime();
  else sfx.blip();
}

function clickAt(x, y) {
  sfx.unlock();
  if (state.won) {
    // the "Play Again" button on the win screen
    if (x >= 540 && x <= 740 && y >= 520 && y <= 572) {
      reset();
      sfx.blip();
    }
    return;
  }
  const slot = hitSlot(x, y);
  if (slot) {
    if (state.items.includes(slot.id)) {
      state.selected = state.selected === slot.id ? null : slot.id;
      sfx.blip();
    }
    return;
  }
  const h = hitHotspot(x, y);
  if (!h) {
    state.selected = null;
    return;
  }
  // Using a selected item is optional: if the needed item
  // is already owned, clicking a hotspot uses it directly.
  const res = handleHotspot(h.id, state);
  if (res.toast) setToast(res.toast);
  else if (h.id === 'ghost') setToast(nudgeFor(state));
  playSound(res.sound);
}

canvas.addEventListener('click', (e) => {
  const p = toCanvas(e);
  clickAt(p.x, p.y);
});

canvas.addEventListener('mousemove', (e) => {
  const p = toCanvas(e);
  state.mouseX = p.x;
  state.mouseY = p.y;
  const h = hitHotspot(p.x, p.y);
  state.hoverId = h ? h.id : null;
  const slot = hitSlot(p.x, p.y);
  state.hoverSlotId = slot ? slot.id : null;
  canvas.style.cursor = (h || (slot && state.items.includes(slot.id))) ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  state.hoverId = null;
  state.hoverSlotId = null;
});

window.addEventListener('keydown', (e) => {
  if (e.key === '1' && state.items.includes('key')) {
    state.selected = state.selected === 'key' ? null : 'key';
    sfx.blip();
  } else if (e.key === '2' && state.items.includes('beans')) {
    state.selected = state.selected === 'beans' ? null : 'beans';
    sfx.blip();
  } else if (e.key === 'Escape') {
    state.selected = null;
  } else if ((e.key === 'r' || e.key === 'R') && state.won) {
    reset();
  }
});

function drawHeader() {
  ctx.fillStyle = '#120d0a';
  ctx.fillRect(0, 0, 1280, 56);
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(0, 56, 1280, 3);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('☕  TWILIGHT COFFEE STALL', 24, 38);
  ctx.fillStyle = '#e8cfa0';
  ctx.font = 'italic 17px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('The mystery of one last cup', 1256, 36);
}

function drawToast(t) {
  if (!state.toast || t > state.toastUntil) return;
  ctx.font = '16px Georgia, serif';
  const w = Math.min(900, ctx.measureText(state.toast).width + 36);
  const x = (1280 - w) / 2, y = 602;
  ctx.fillStyle = 'rgba(16,11,8,0.9)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 30, 15); ctx.fill();
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.fillText(state.toast, 640, y + 20);
}

function drawWin(t) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(10,6,4,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  const pulse = 1 + Math.sin(t / 600) * 0.02;
  ctx.save();
  ctx.translate(640, 330);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = '#2b1d16';
  ctx.beginPath(); ctx.roundRect(-330, -150, 660, 300, 20); ctx.fill();
  ctx.strokeStyle = '#ffd94d';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffd94d';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Twilight Coffee Served', 0, -88);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('“Thank you, child. This coffee...', 0, -38);
  ctx.fillText('tastes just like your mother’s.”', 0, -8);
  ctx.fillStyle = '#e8cfa0';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Mr. Alden smiles — at last, he can go home.', 0, 34);
  // play-again button
  ctx.fillStyle = '#c97b2e';
  ctx.beginPath(); ctx.roundRect(-100, 62, 200, 52, 12); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('↻  Play Again', 0, 96);
  ctx.restore();
}

function draw(t) {
  ctx.clearRect(0, 0, 1280, 720);
  drawScene(ctx, t, state);
  drawHeader();
  drawDialogue(ctx, state);
  drawHotspotHints(ctx, t, state, state.hoverId);
  drawToast(t);
  drawInventory(ctx, state, state.hoverSlotId);
  drawWin(t);
}

function loop(t) {
  draw(t);
  requestAnimationFrame(loop);
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(shot);
requestAnimationFrame(loop);

// used by the headless playtest: reads state + scripted clicks
window.__stall = {
  state,
  clickAt,
  reset,
  applyShot,
  hotspots: HOTSPOTS,
  slots: SLOTS,
  line: () => lineFor(state),
};
