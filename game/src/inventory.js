// inventory.js — the inventory strip at the bottom of the screen: two
// item slots, selection by click / keys 1-2, and each item's drawn icon.

import { drawKeyIcon } from './scene.js';

export const ITEMS = {
  key: { name: 'Drawer Key', key: '1' },
  beans: { name: 'Twilight Coffee Beans', key: '2' },
};

export const SLOTS = [
  { id: 'key', x: 452, y: 646, w: 178, h: 58 },
  { id: 'beans', x: 650, y: 646, w: 178, h: 58 },
];

export function hitSlot(x, y) {
  for (const slot of SLOTS) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot;
  }
  return null;
}

export function drawInventory(ctx, s, hoverSlotId) {
  ctx.fillStyle = 'rgba(16,11,8,0.92)';
  ctx.fillRect(0, 636, 1280, 84);
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(0, 636, 1280, 3);
  ctx.fillStyle = '#e8cfa0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('BAG', 24, 676);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#b99a68';
  ctx.fillText('Click an item, then click where to use it  •  1 / 2 select  •  Esc cancel', 24, 696);

  for (const slot of SLOTS) {
    const owned = s.items.includes(slot.id);
    const selected = s.selected === slot.id;
    const hovered = hoverSlotId === slot.id;
    ctx.save();
    ctx.fillStyle = selected ? '#4a3410' : hovered ? '#33241a' : '#241a12';
    ctx.strokeStyle = selected ? '#ffd94d' : owned ? '#c9a35f' : 'rgba(201,163,95,0.4)';
    ctx.lineWidth = selected ? 3 : 2;
    if (!owned) ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    if (owned) {
      drawItemIcon(ctx, slot.id, slot.x + 28, slot.y + 29);
      ctx.fillStyle = '#ffe9a8';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'left';
      const name = ITEMS[slot.id].name;
      ctx.fillText(name, slot.x + 54, slot.y + 25);
      ctx.fillStyle = '#b99a68';
      ctx.font = '11px Georgia, serif';
      ctx.fillText(`key ${ITEMS[slot.id].key}`, slot.x + 54, slot.y + 44);
    } else {
      ctx.fillStyle = 'rgba(185,154,104,0.55)';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('— empty —', slot.x + slot.w / 2, slot.y + 34);
    }
    ctx.restore();
  }

  // goal on the right
  ctx.fillStyle = '#e8cfa0';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Goal: serve Twilight Coffee to Mr. Alden', 1256, 676);
  ctx.fillStyle = s.won ? '#ffd94d' : '#b99a68';
  ctx.font = '13px Georgia, serif';
  ctx.fillText(s.won ? '✓ DONE' : `Step ${Math.min(s.step + 1, 4)} of 4`, 1256, 696);
}

export function drawItemIcon(ctx, id, x, y) {
  if (id === 'key') {
    drawKeyIcon(ctx, x, y, 1.0);
    return;
  }
  // coffee beans: three brown ellipses
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath(); ctx.ellipse(x - 8, y + 2, 9, 12, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 8, y - 2, 9, 12, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 8, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x - 8, y - 8); ctx.lineTo(x - 8, y + 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 8, y - 12); ctx.lineTo(x + 8, y + 8); ctx.stroke();
}
