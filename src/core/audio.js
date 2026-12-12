import { store, getLang } from './store.js';

export const SND = { ctx: null, on: store.get('snd', true), eng: null };

export function audio() {
  if (SND.ctx || !SND.on || typeof window === 'undefined') return;
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) SND.ctx = new C();
  } catch {
    // Web Audio not available
  }
}

export function tone(fq, dur, type, vol, when) {
  if (!SND.ctx || !SND.on) return;
  try {
    const t = SND.ctx.currentTime + (when || 0);
    const o = SND.ctx.createOscillator();
    const g = SND.ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(fq, t);
    g.gain.setValueAtTime(vol || 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(SND.ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  } catch {
    // Ignore audio scheduling errors
  }
}

let tickAlt = 0;

export function sfx(k) {
  if (k === 'tick') {
    tickAlt ^= 1;
    tone(tickAlt ? 1180 : 880, 0.035, 'sine', 0.03);
  } else if (k === 'good') {
    tone(784, 0.16, 'triangle', 0.07);
    tone(1175, 0.22, 'triangle', 0.06, 0.1);
  } else if (k === 'bad') {
    tone(392, 0.18, 'sine', 0.06);
    tone(294, 0.28, 'sine', 0.06, 0.14);
  } else if (k === 'win') {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, 'triangle', 0.07, i * 0.12));
  } else if (k === 'lose') {
    tone(440, 0.22, 'sine', 0.06);
    tone(330, 0.36, 'sine', 0.06, 0.18);
  } else if (k === 'click') {
    tone(660, 0.03, 'sine', 0.03);
  }
}

export function stopSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors
  }
}

export function speak(text, lang) {
  if (!SND.on || !text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const l = lang || getLang();
    u.lang = l === 'no' ? 'nb-NO' : 'en-US';
    u.rate = 0.96;
    const voices = synth.getVoices ? synth.getVoices() : [];
    const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(l === 'no' ? 'nb' : 'en'));
    if (match) u.voice = match;
    synth.speak(u);
  } catch {
    // Ignore speech synthesis errors in unsupported environments
  }
}
