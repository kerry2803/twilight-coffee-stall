// scene.js — paints the Twilight Coffee Stall backdrop: dusk wall, window, shelf,
// hanging lamp, wooden counter, sack + Milo, drawer, stove + kettle, chalk menu,
// and the ghost Mr. Alden.
// Everything is drawn with pure Canvas 2D, no outside images or fonts.

export function drawScene(ctx, t, s) {
  drawWall(ctx);
  drawWindow(ctx, t);
  drawShelf(ctx);
  drawLamp(ctx, t);
  drawCounter(ctx);
  drawSackAndCat(ctx, t, s);
  drawDrawer(ctx, s);
  drawStoveAndKettle(ctx, t, s);
  drawGhost(ctx, t, s);
  drawChalkMenu(ctx);
  drawSteam(ctx, t, s);
}

function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#3a2418');
  g.addColorStop(0.45, '#54301c');
  g.addColorStop(1, '#241812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  // faint wall boards
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let y = 90; y < 480; y += 46) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // teal shadow in the corner
  const sh = ctx.createRadialGradient(80, 620, 40, 80, 620, 560);
  sh.addColorStop(0, 'rgba(22,60,66,0.55)');
  sh.addColorStop(1, 'rgba(22,60,66,0)');
  ctx.fillStyle = sh;
  ctx.fillRect(0, 0, 1280, 720);
}

function drawWindow(ctx, t) {
  // left window frame
  ctx.fillStyle = '#5d3517';
  ctx.fillRect(84, 138, 340, 260);
  const sky = ctx.createLinearGradient(0, 150, 0, 386);
  sky.addColorStop(0, '#f7b733');
  sky.addColorStop(0.55, '#e8783a');
  sky.addColorStop(1, '#7a3b4d');
  ctx.fillStyle = sky;
  ctx.fillRect(96, 150, 316, 236);
  // dusk sun
  const pulse = 1 + Math.sin(t / 900) * 0.04;
  const sun = ctx.createRadialGradient(300, 300, 8, 300, 300, 74 * pulse);
  sun.addColorStop(0, 'rgba(255,236,170,0.95)');
  sun.addColorStop(0.4, 'rgba(255,190,90,0.75)');
  sun.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(200, 200, 200, 180);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(300, 300, 34, 0, Math.PI * 2); ctx.fill();
  // hills + rooftops
  ctx.fillStyle = '#4a2a33';
  ctx.beginPath(); ctx.moveTo(96, 386); ctx.quadraticCurveTo(200, 318, 300, 362);
  ctx.quadraticCurveTo(360, 386, 412, 352); ctx.lineTo(412, 386); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#33202a';
  ctx.beginPath(); ctx.moveTo(130, 386); ctx.lineTo(160, 348); ctx.lineTo(205, 348); ctx.lineTo(235, 386); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(172, 360, 12, 12);
  // window crossbar
  ctx.fillStyle = '#5d3517';
  ctx.fillRect(250, 150, 10, 236);
  ctx.fillRect(96, 262, 316, 10);
  // curtains
  ctx.fillStyle = '#8c2f2f';
  ctx.fillRect(84, 138, 26, 260);
  ctx.fillRect(398, 138, 26, 260);
}

function drawShelf(ctx) {
  // top-right shelf of jars
  ctx.fillStyle = '#5d3517';
  ctx.fillRect(880, 208, 320, 14);
  ctx.fillRect(900, 222, 10, 26);
  ctx.fillRect(1170, 222, 10, 26);
  const jars = [
    { x: 905, w: 52, h: 62, c: '#c98a3a', label: 'SUGAR' },
    { x: 972, w: 46, h: 54, c: '#7a4a26', label: 'COFFEE' },
    { x: 1032, w: 56, h: 68, c: '#a8622c', label: 'TEA' },
    { x: 1104, w: 48, h: 58, c: '#8a5a2e', label: 'GINGER' },
  ];
  for (const j of jars) {
    ctx.fillStyle = j.c;
    ctx.beginPath(); ctx.roundRect(j.x, 208 - j.h, j.w, j.h, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,150,0.35)';
    ctx.fillRect(j.x + 6, 208 - j.h + 8, 8, j.h - 16);
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(j.label, j.x + j.w / 2, 208 - j.h / 2 + 5);
  }
}

function drawLamp(ctx, t) {
  // centre hanging lamp, swaying gently
  const sway = Math.sin(t / 1600) * 6;
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(640, 56); ctx.lineTo(640 + sway, 128); ctx.stroke();
  const glow = ctx.createRadialGradient(640 + sway, 168, 6, 640 + sway, 168, 150);
  glow.addColorStop(0, 'rgba(255,196,90,0.5)');
  glow.addColorStop(1, 'rgba(255,196,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(470 + sway, 20, 340, 300);
  ctx.fillStyle = '#3a2a12';
  ctx.beginPath(); ctx.moveTo(600 + sway, 128); ctx.lineTo(680 + sway, 128); ctx.lineTo(664 + sway, 168); ctx.lineTo(616 + sway, 168); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(640 + sway, 168, 16, 0, Math.PI * 2); ctx.fill();
}

function drawCounter(ctx) {
  // wooden cashier counter across the bottom
  const g = ctx.createLinearGradient(0, 470, 0, 620);
  g.addColorStop(0, '#8a5a2e');
  g.addColorStop(1, '#5d3517');
  ctx.fillStyle = g;
  ctx.fillRect(0, 470, 1280, 150);
  ctx.fillStyle = '#a86f3a';
  ctx.fillRect(0, 470, 1280, 10);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let x = 160; x < 1280; x += 160) {
    ctx.beginPath(); ctx.moveTo(x, 480); ctx.lineTo(x, 620); ctx.stroke();
  }
  // floor below the counter
  ctx.fillStyle = '#1d130d';
  ctx.fillRect(0, 620, 1280, 100);
  ctx.strokeStyle = 'rgba(255,190,110,0.08)';
  for (let y = 650; y < 720; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
}

function drawSackAndCat(ctx, t, s) {
  // sack at the left end of the counter
  ctx.fillStyle = '#b99a68';
  ctx.beginPath(); ctx.moveTo(120, 470); ctx.quadraticCurveTo(110, 420, 160, 408);
  ctx.quadraticCurveTo(210, 396, 262, 410); ctx.quadraticCurveTo(306, 424, 300, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6f45';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(150, 430); ctx.quadraticCurveTo(210, 444, 272, 428); ctx.stroke();
  ctx.fillStyle = '#8a6f45';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('COFFEE', 210, 458);
  // Milo the orange cat
  const breathe = Math.sin(t / 700) * 2;
  ctx.fillStyle = '#e8862e';
  if (!s.catAwake) {
    // sleeping, curled up
    ctx.beginPath(); ctx.ellipse(210, 402, 62, 26 + breathe * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(262, 392, 22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(246, 376); ctx.lineTo(250, 356); ctx.lineTo(262, 372); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(268, 372); ctx.lineTo(280, 356); ctx.lineTo(282, 376); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e8862e';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(158, 408, 22, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
    ctx.strokeStyle = '#7a3a10';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(272, 390); ctx.lineTo(280, 390); ctx.stroke(); // closed eyes
  } else {
    // awake, sitting
    ctx.beginPath(); ctx.ellipse(210, 404, 46, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(210, 366, 26, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(190, 350); ctx.lineTo(194, 326); ctx.lineTo(208, 346); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(214, 346); ctx.lineTo(228, 326); ctx.lineTo(232, 350); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath(); ctx.ellipse(210, 396, 24, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(201, 362, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(219, 362, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c65a6a';
    ctx.beginPath(); ctx.moveTo(206, 372); ctx.lineTo(214, 372); ctx.lineTo(210, 377); ctx.closePath(); ctx.fill();
    // tail upright
    ctx.strokeStyle = '#e8862e';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(252, 410); ctx.quadraticCurveTo(286, 392, 280, 356); ctx.stroke();
  }
  // key lying beside the sack after Milo wakes
  if (s.catAwake && !s.items.includes('key')) {
    drawKeyIcon(ctx, 316, 448, 1);
  }
}

function drawDrawer(ctx, s) {
  // wooden drawer in the counter
  ctx.fillStyle = '#6e421e';
  ctx.fillRect(468, 496, 176, 84);
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.strokeRect(468, 496, 176, 84);
  if (!s.drawerOpen) {
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath(); ctx.arc(556, 538, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2410';
    ctx.beginPath(); ctx.arc(556, 538, 4, 0, Math.PI * 2); ctx.fill();
    // small padlock
    ctx.fillStyle = '#d8b25e';
    ctx.fillRect(540, 506, 32, 22);
    ctx.strokeStyle = '#8a6f2a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(556, 506, 9, Math.PI, 0); ctx.stroke();
  } else {
    // drawer open: box slides out + coffee beans inside
    ctx.fillStyle = '#7a4a26';
    ctx.fillRect(478, 556, 156, 34);
    ctx.strokeStyle = '#3a2410';
    ctx.strokeRect(478, 556, 156, 34);
    ctx.fillStyle = '#4a2c14';
    for (const [bx, by] of [[500, 572], [530, 568], [560, 574], [590, 569], [615, 573]]) {
      ctx.beginPath(); ctx.ellipse(bx, by, 11, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath(); ctx.arc(556, 540, 10, 0, Math.PI * 2); ctx.fill();
  }
}

function drawStoveAndKettle(ctx, t, s) {
  // small stove on the right
  ctx.fillStyle = '#2e2a28';
  ctx.fillRect(948, 520, 180, 60);
  ctx.fillStyle = '#45403c';
  ctx.fillRect(948, 520, 180, 10);
  ctx.fillStyle = s.brewing ? '#ff7a2a' : '#7a4a26';
  ctx.beginPath(); ctx.arc(1038, 516, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(s.brewing ? 'BREWING...' : 'STOVE', 1038, 556);
  // copper kettle
  const bob = s.brewing ? Math.sin(t / 120) * 2 : 0;
  ctx.fillStyle = '#c97b2e';
  ctx.beginPath(); ctx.moveTo(986, 516); ctx.quadraticCurveTo(980, 452, 1010, 436);
  ctx.lineTo(1066, 436); ctx.quadraticCurveTo(1096, 452, 1090, 516); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8a54a';
  ctx.beginPath(); ctx.ellipse(1038, 440, 30, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a4d16';
  ctx.beginPath(); ctx.arc(1038, 432, 10, 0, Math.PI * 2); ctx.fill();
  // spout
  ctx.fillStyle = '#c97b2e';
  ctx.beginPath(); ctx.moveTo(1088, 470); ctx.lineTo(1122, 440 + bob); ctx.lineTo(1126, 462); ctx.lineTo(1096, 492); ctx.closePath(); ctx.fill();
  // handle
  ctx.strokeStyle = '#5d3517';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(978, 478, 22, Math.PI * 0.6, Math.PI * 1.5); ctx.stroke();
  // copper sheen
  ctx.fillStyle = 'rgba(255,230,170,0.5)';
  ctx.fillRect(1002, 452, 10, 52);
}

function drawGhost(ctx, t, s) {
  // Mr. Alden: the ghost regular, seated behind the counter, semi-transparent
  const bob = Math.sin(t / 1100) * 5;
  const x = 640, y = 300 + bob;
  const glow = ctx.createRadialGradient(x, y, 20, x, y, 170);
  glow.addColorStop(0, 'rgba(255,200,110,0.30)');
  glow.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 180, y - 170, 360, 340);
  ctx.save();
  ctx.globalAlpha = s.won ? 0.95 : 0.82;
  // robe
  const robe = ctx.createLinearGradient(0, y - 60, 0, y + 170);
  robe.addColorStop(0, '#eef4f6');
  robe.addColorStop(1, '#9fb8c4');
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(x - 78, y + 168);
  ctx.quadraticCurveTo(x - 84, y + 40, x - 52, y - 18);
  ctx.quadraticCurveTo(x, y - 52, x + 52, y - 18);
  ctx.quadraticCurveTo(x + 84, y + 40, x + 78, y + 168);
  ctx.quadraticCurveTo(x + 40, y + 150, x, y + 168);
  ctx.quadraticCurveTo(x - 40, y + 150, x - 78, y + 168);
  ctx.closePath(); ctx.fill();
  // head
  ctx.fillStyle = '#f2f7f8';
  ctx.beginPath(); ctx.arc(x, y - 78, 46, 0, Math.PI * 2); ctx.fill();
  // black cap
  ctx.fillStyle = '#20242a';
  ctx.beginPath(); ctx.ellipse(x, y - 108, 42, 20, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 42, y - 112, 84, 10);
  // eyes + smile
  ctx.strokeStyle = '#2a3438';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x - 18, y - 82, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 18, y - 82, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 62, 14, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  // white moustache
  ctx.strokeStyle = '#e8eef0';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 16, y - 66); ctx.quadraticCurveTo(x - 30, y - 58, x - 38, y - 64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 16, y - 66); ctx.quadraticCurveTo(x + 30, y - 58, x + 38, y - 64); ctx.stroke();
  // hand holding an empty cup
  ctx.fillStyle = '#f2f7f8';
  ctx.beginPath(); ctx.arc(x - 44, y + 96, 16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 44, y + 96, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8e6';
  ctx.beginPath(); ctx.roundRect(x - 22, y + 78, 44, 34, 6); ctx.fill();
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 22, y + 78, 44, 34);
  ctx.restore();
}

function drawChalkMenu(ctx) {
  // chalkboard menu on the wall, right of Mr. Alden
  ctx.fillStyle = '#5d3517';
  ctx.beginPath(); ctx.roundRect(736, 201, 143, 113, 6); ctx.fill();
  ctx.fillStyle = '#233028';
  ctx.beginPath(); ctx.roundRect(742, 207, 131, 101, 4); ctx.fill();
  ctx.fillStyle = '#f3e2c2';
  ctx.textAlign = 'center';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText("TODAY'S MENU", 807, 228);
  ctx.strokeStyle = 'rgba(243,226,194,0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(754, 236); ctx.lineTo(860, 236); ctx.stroke();
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Twilight Coffee', 807, 254);
  ctx.fillText('Honey Ginger Tea', 807, 272);
  ctx.fillText('Burnt Sugar Latte', 807, 290);
}

function drawSteam(ctx, t, s) {
  if (!s.brewing && !s.steam) return;
  ctx.strokeStyle = 'rgba(240,244,246,0.75)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const phase = (t / 1400 + i * 0.33) % 1;
    const sx = 1038 + (i - 1) * 16 + Math.sin(t / 500 + i * 2) * 6;
    const sy = 428 - phase * 90;
    ctx.globalAlpha = 0.7 * (1 - phase);
    ctx.beginPath();
    ctx.moveTo(sx, sy + 26);
    ctx.quadraticCurveTo(sx + 10, sy + 12, sx - 4, sy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawKeyIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#d8b25e';
  ctx.lineWidth = 5;
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6f2a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#d8b25e';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(9, 4); ctx.lineTo(26, 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, 14); ctx.lineTo(26, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, 18); ctx.lineTo(30, 14); ctx.stroke();
  ctx.restore();
}
