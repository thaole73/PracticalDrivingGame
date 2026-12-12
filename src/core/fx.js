import { $, rnd } from './utils.js';

export function pop(t, c) {
  const root = $('#pops');
  if (!root) return;
  const e = document.createElement('div');
  e.className = 'pop ' + c;
  e.textContent = t;
  root.appendChild(e);
  setTimeout(() => e.remove(), 1700);
}

export function confetti() {
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = $('#fx');
  if (!root) return;
  const cols = ['#e3ad62', '#7896b0', '#c3cca7', '#d98f7f', '#f0b543', '#fff'];
  for (let i = 0; i < 70; i++) {
    const e = document.createElement('i');
    e.className = 'cf';
    e.style.left = rnd() * 100 + 'vw';
    e.style.background = cols[i % 6];
    e.style.animationDelay = rnd() * 0.6 + 's';
    e.style.animationDuration = 1.8 + rnd() * 1.4 + 's';
    root.appendChild(e);
    setTimeout(() => e.remove(), 3800);
  }
}

let tt;
export function toast(m, c) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = m;
  t.className = 'toast' + (c ? ' ' + c : '');
  t.style.opacity = 1;
  clearTimeout(tt);
  tt = setTimeout(() => {
    t.style.opacity = 0;
  }, c ? 5500 : 3500);
}
