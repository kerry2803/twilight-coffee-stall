// dialogue.js — Mr. Alden's lines. He remembers what the player has
// already done: every finished step changes what he says.

export function lineFor(s) {
  if (s.won) return '“Thank you, child. This coffee... tastes just like your mother’s.”';
  switch (s.step) {
    case 0:
      return '“One last cup of Twilight Coffee... then I can finally go home.”';
    case 1:
      return '“That key... I hid it under Milo, long ago.”';
    case 2:
      return '“Those Twilight Beans... they smell like they used to, when your mother was still here.”';
    case 3:
      return '“The coffee is brewed... serve it to me, child. I have waited so long.”';
    default:
      return '“One last cup of Twilight Coffee... then I can finally go home.”';
  }
}

export function nudgeFor(s) {
  if (s.step === 0) return '“Try petting Milo first... she loves sleeping on the coffee sack.”';
  if (s.step === 1) return '“The key is in your hands now. That cashier drawer... try opening it.”';
  if (s.step === 2) return '“You found the beans. That copper kettle is waiting for you.”';
  return '“Serve the coffee to me, child.”';
}

export function drawDialogue(ctx, s) {
  const w = 980, x = 150, y = 64, h = 58;
  ctx.save();
  ctx.fillStyle = 'rgba(16,11,8,0.88)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 2;
  ctx.stroke();
  // small arrow pointing down toward Mr. Alden
  ctx.fillStyle = 'rgba(16,11,8,0.88)';
  ctx.beginPath(); ctx.moveTo(620, y + h); ctx.lineTo(640, y + h + 12); ctx.lineTo(660, y + h); ctx.closePath(); ctx.fill();
  // mini ghost portrait
  ctx.fillStyle = '#eef4f6';
  ctx.beginPath(); ctx.arc(x + 34, y + h / 2, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#20242a';
  ctx.beginPath(); ctx.ellipse(x + 34, y + h / 2 - 12, 16, 7, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#2a3438';
  ctx.beginPath(); ctx.arc(x + 28, y + h / 2, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 40, y + h / 2, 2, 0, Math.PI * 2); ctx.fill();
  // text
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(lineFor(s), x + 64, y + 37, w - 90);
  ctx.restore();
}
