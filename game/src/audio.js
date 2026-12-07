// audio.js — procedural WebAudio sounds only: clicks, chimes, kettle hisses,
// and the win chime. No audio files, no network.

let ctx = null;

function ensure() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.12, when = 0) {
  const ac = ensure();
  if (!ac) return;
  try {
    const t0 = ac.currentTime + when;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(ac.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  } catch { /* optional sound: fail silently */ }
}

function noise(dur, vol = 0.08) {
  const ac = ensure();
  if (!ac) return;
  try {
    const len = Math.floor(ac.sampleRate * dur);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const g = ac.createGain();
    g.gain.value = vol;
    const f = ac.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 3000;
    src.connect(f).connect(g).connect(ac.destination);
    src.start();
  } catch { /* abaikan */ }
}

export const sfx = {
  unlock() { if (ensure()) { try { ctx.resume(); } catch { /* abaikan */ } } },
  blip() { tone(520, 0.09, 'triangle', 0.08); },
  ding() { tone(880, 0.25, 'sine', 0.12); tone(1320, 0.35, 'sine', 0.07, 0.07); },
  locked() { tone(180, 0.12, 'square', 0.05); tone(140, 0.16, 'square', 0.05, 0.09); },
  hiss() { noise(1.4, 0.07); tone(220, 1.2, 'sine', 0.03); },
  chime() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'sine', 0.1, i * 0.12));
  },
};
