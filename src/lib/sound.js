/**
 * Tiny synthesized UI sounds via the Web Audio API. No audio files.
 * The AudioContext is created lazily on the first user gesture.
 */
let ctx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(ac, { freq, start = 0, duration = 0.08, type = 'sine', gain = 0.06, glide }) {
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t0 + duration);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

/** kind: 'click' | 'step' | 'open' | 'unlock' */
export function playSound(kind = 'click') {
  const ac = getCtx();
  if (!ac) return;
  switch (kind) {
    case 'step':
      tone(ac, { freq: 180, duration: 0.05, type: 'triangle', gain: 0.025 });
      break;
    case 'open':
      tone(ac, { freq: 520, duration: 0.09, type: 'sine', gain: 0.05, glide: 780 });
      break;
    case 'unlock':
      tone(ac, { freq: 523.25, duration: 0.16, gain: 0.05 });
      tone(ac, { freq: 659.25, start: 0.11, duration: 0.16, gain: 0.05 });
      tone(ac, { freq: 783.99, start: 0.22, duration: 0.3, gain: 0.05 });
      break;
    default:
      tone(ac, { freq: 880, duration: 0.05, type: 'triangle', gain: 0.04, glide: 620 });
  }
}
