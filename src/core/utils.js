export const $ = (s) => document.querySelector(s);
export const $$ = (s) => [...document.querySelectorAll(s)];

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const rnd = () => Math.random();

export function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const uniq = (a) => [...new Set(a)];

export const K = 1.263;
export const kmh = (v) => v / K;
export const D2R = Math.PI / 180;
export const CZ0 = 210;
export const CZ1 = 240;
export const CW = 225;

export const norm = (d) => (((d + 180) % 360) + 360) % 360 - 180;
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
