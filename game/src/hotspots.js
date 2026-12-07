// hotspots.js — the four Twilight Coffee Stall hotspots + Mr. Alden: positions,
// labels, pulsing markers, and the logic for using items on each hotspot.

export const HOTSPOTS = [
  { id: 'cat', label: 'Milo the Cat', x: 118, y: 330, w: 210, h: 150 },
  { id: 'drawer', label: 'Wooden Drawer', x: 458, y: 486, w: 196, h: 104 },
  { id: 'kettle', label: 'Copper Kettle', x: 940, y: 400, w: 200, h: 130 },
  { id: 'menu', label: 'Chalk Menu', x: 736, y: 201, w: 143, h: 113 },
  { id: 'ghost', label: 'Mr. Alden', x: 552, y: 180, w: 176, h: 300 },
];

export function hitHotspot(x, y) {
  // reverse order: later-drawn hotspots take priority
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function drawHotspotHints(ctx, t, s, hoverId) {
  for (const h of HOTSPOTS) {
    const active = hoverId === h.id;
    const pulse = 0.55 + Math.sin(t / 450 + h.x) * 0.25;
    ctx.save();
    ctx.strokeStyle = active ? '#ffd94d' : `rgba(255,217,77,${pulse})`;
    ctx.lineWidth = active ? 4 : 3;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -t / 40;
    ctx.beginPath(); ctx.roundRect(h.x, h.y, h.w, h.h, 14); ctx.stroke();
    ctx.setLineDash([]);
    // label above the hotspot
    const label = h.id === 'drawer' && !s.drawerOpen ? 'Wooden Drawer  🔒' : h.label;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(label).width + 22;
    const lx = Math.max(8, Math.min(1280 - w - 8, h.x + h.w / 2 - w / 2));
    const ly = h.y - 34;
    ctx.fillStyle = active ? 'rgba(60,40,8,0.95)' : 'rgba(20,16,12,0.8)';
    ctx.beginPath(); ctx.roundRect(lx, ly, w, 26, 13); ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.fillText(label, lx + w / 2, ly + 18);
    ctx.restore();
  }
}

// Handles a click on a hotspot. Returns { toast, sound, changed }.
export function handleHotspot(id, s) {
  if (id === 'cat') {
    if (!s.catAwake) {
      s.catAwake = true;
      s.items.push('key');
      s.step = Math.max(s.step, 1);
      return { toast: 'Milo woke up! The Drawer Key dropped — it’s in your bag.', sound: 'ding', changed: true };
    }
    return { toast: 'Milo purrs softly. "Meow." The key is already in your bag.', sound: 'blip', changed: false };
  }
  if (id === 'drawer') {
    if (s.drawerOpen) {
      return { toast: 'The drawer is already open. The beans are in your bag.', sound: 'blip', changed: false };
    }
    if (s.items.includes('key')) {
      s.drawerOpen = true;
      s.items.push('beans');
      s.step = Math.max(s.step, 2);
      return { toast: 'Click! The drawer opens — Twilight Coffee Beans inside!', sound: 'ding', changed: true };
    }
    return { toast: 'The drawer is locked. It needs a key... Milo may have hidden it.', sound: 'locked', changed: false };
  }
  if (id === 'kettle') {
    if (s.brewing || s.step >= 3) {
      return { toast: 'The coffee is brewing. Serve it to Mr. Alden!', sound: 'blip', changed: false };
    }
    if (s.items.includes('beans')) {
      s.brewing = true;
      s.brewStart = performance.now();
      s.step = Math.max(s.step, 3);
      return { toast: 'Twilight Coffee Beans go into the kettle... the aroma rises. Wait a moment!', sound: 'hiss', changed: true };
    }
    return { toast: 'The kettle is cold. It needs Twilight Coffee Beans from the drawer.', sound: 'locked', changed: false };
  }
  if (id === 'menu') {
    return { toast: 'Chalk menu: Twilight Coffee · Honey Ginger Tea · Burnt Sugar Latte — “One last cup, then home.”', sound: 'blip', changed: false };
  }
  if (id === 'ghost') {
    if (s.step >= 3 && s.brewing) {
      s.won = true;
      s.step = 4;
      return { toast: 'Twilight Coffee served!', sound: 'chime', changed: true };
    }
    return { toast: null, sound: 'blip', changed: false };
  }
  return { toast: null, sound: null, changed: false };
}
