import { $, clamp, kmh, CZ0, CZ1, angDiff } from '../core/utils.js';
import { sim } from './state.js';
import { toWorld } from './roundabout.js';
import { pPos, laneD, lightMain, lightCross } from './road.js';

let cv = null;
let ctx = null;

function ensureCtx() {
  if (!cv && typeof document !== 'undefined') {
    cv = $('#cv');
    if (cv) ctx = cv.getContext('2d');
  }
  return ctx;
}

const PL = {
  grass: '#c9d2ad',
  grass2: '#d4dbba',
  road: '#dad2d4',
  walk: '#ece4d6',
  line: '#fffaf2',
  yellow: '#e2b04a',
  ink: '#5a4636',
  island: '#b6c294',
  apron: '#e8dfcf',
  tree: ['#a3b590', '#9fb3b3', '#bcc39c'],
  trunk: '#8a6a50',
  glass: '#e8eef2',
  sh: 'rgba(70,50,35,.17)',
  txt: '#5a4636'
};

const PD = {
  grass: '#3b4636',
  grass2: '#434f3d',
  road: '#5c5b61',
  walk: '#6e6a64',
  line: '#e6e0d4',
  yellow: '#cf9f3c',
  ink: '#1b1918',
  island: '#4c5a43',
  apron: '#6d675f',
  tree: ['#5d7357', '#55706f', '#6b7552'],
  trunk: '#5b4636',
  glass: '#9db3c4',
  sh: 'rgba(0,0,0,.32)',
  txt: '#e6e0d4'
};

const isDark = () => {
  const t = document.documentElement.dataset.theme;
  return t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
};

function getPalette() {
  const base = isDark() ? PD : PL;
  if (sim.weather !== 'rain') return base;
  return isDark()
    ? { ...base, road: '#3a3d45', grass: '#2f3a2e', grass2: '#364235', apron: '#504e4b' }
    : { ...base, road: '#8c9099', grass: '#a9b597', grass2: '#b3bf9f', apron: '#c4c0ba' };
}

function camera(W, H, ch, sc, dpr) {
  const P = sim.P;
  const cam = sim.cam;
  $('#drive').classList.toggle('pb', sim.PB);
  if (sim.PB) {
    const spd = kmh(P.v);
    const ahead = 55 + spd * 0.85;
    const tx = P.x + Math.cos(P.hr) * ahead;
    const ty = P.y + Math.sin(P.hr) * ahead;
    cam.x += (tx - cam.x) * 0.28;
    cam.y += (ty - cam.y) * 0.28;
    const ta = -P.hr - Math.PI / 2;
    if (cam.a == null) cam.a = ta;
    cam.a += angDiff(ta, cam.a) * 0.14;
    const Ws = Math.min(W / 1.8, 460);
    const Hs = H / 2.6;
    const k = (Ws / 125) * 0.78 * clamp(1.08 - spd / 260, 0.52, 0.96);
    const c = Math.cos(cam.a) * k;
    const s = Math.sin(cam.a) * k;
    const ax = W / 2;
    const ctrlH = $('#controls') ? $('#controls').offsetHeight : 118;
    const hp = Math.max(Hs * 0.34, (ctrlH + 62 + Hs * 0.1 * 2.6) / 0.829);
    const ay = H - hp;
    const f = 1000 / (1000 + hp * 0.5592);
    const proj = hp * 0.829 * f - Hs * 0.1 * 2.6;
    const cs0 = $('#carspr');
    cs0.style.setProperty('--cb', Math.max(proj - 4, ctrlH + 46) + 'px');
    cs0.style.setProperty('--cw', clamp(k * f * P.wid * 1.6, 56, 94) + 'px');
    ctx.setTransform(dpr * c, dpr * s, -dpr * s, dpr * c, dpr * (ax - (c * cam.x - s * cam.y)), dpr * (ay - (s * cam.x + c * cam.y)));
    const cs = $('#carspr');
    cs.classList.toggle('L', !!(P.sig === 'L'));
    cs.classList.toggle('R', !!(P.sig === 'R'));
    cs.classList.toggle('B', !!P.braking);
    const rel = clamp(angDiff(P.hr, -cam.a - Math.PI / 2), -0.6, 0.6);
    cs.style.transform = `translateX(-50%) rotate(${(rel * 57.3).toFixed(1)}deg)`;
    cs.style.transformOrigin = '50% 85%';
    return;
  }
  const tx = P.x + Math.cos(P.hr) * 45;
  const ty = P.y + Math.sin(P.hr) * 45;
  cam.x += (tx - cam.x) * 0.08;
  cam.y += (ty - cam.y) * 0.08;
  cam.a = null;
  const ax = W / 2;
  const ay = 110 + (H - ch - 110) * 0.55;
  ctx.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * (ax - cam.x * sc), dpr * (ay - cam.y * sc));
}

function rr(x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

function tree(t, p) {
  const [x, y, r, c] = t;
  ctx.fillStyle = p.sh;
  ctx.beginPath();
  ctx.ellipse(x + r * 0.4, y + r * 0.5, r, r * 0.8, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = p.tree[c];
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = p.trunk;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.1);
  ctx.lineTo(x, y - r * 0.5);
  ctx.moveTo(x, y - r * 0.1);
  ctx.lineTo(x + r * 0.35, y - r * 0.45);
  ctx.stroke();
}

function armBase(i, p) {
  ctx.save();
  ctx.rotate(sim.ARMS[i].phi);
  ctx.fillStyle = p.walk;
  ctx.fillRect(-sim.HW - 15, sim.FL.ay - 6, sim.HW * 2 + 30, 1900);
  ctx.restore();
}

function kerbs(p) {
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.3;
  for (let i = 0; i < sim.ARMS.length; i++) {
    ctx.save();
    ctx.rotate(sim.ARMS[i].phi);
    for (const sg of [1, -1]) {
      ctx.beginPath();
      ctx.moveTo(sg * sim.HW, 1900);
      ctx.lineTo(sg * sim.HW, sim.FL.ay);
      ctx.quadraticCurveTo(sg * sim.HW, sim.FL.cy, sg * sim.FL.fx, sim.FL.fy);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function armMarks(i, p) {
  ctx.save();
  ctx.rotate(sim.ARMS[i].phi);
  ctx.strokeStyle = p.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-sim.HW + 3, sim.FL.ay);
  ctx.lineTo(-sim.HW + 3, 1900);
  ctx.moveTo(sim.HW - 3, sim.FL.ay);
  ctx.lineTo(sim.HW - 3, 1900);
  ctx.stroke();
  if (sim.LV.lanes === 2) {
    ctx.beginPath();
    ctx.moveTo(30, sim.RE + 1);
    ctx.lineTo(30, CZ0 - 2);
    ctx.moveTo(-30, sim.RE + 1);
    ctx.lineTo(-30, CZ0 - 2);
    ctx.moveTo(30, CZ1 + 2);
    ctx.lineTo(30, 265);
    ctx.moveTo(-30, CZ1 + 2);
    ctx.lineTo(-30, 265);
    ctx.stroke();
    ctx.setLineDash([16, 14]);
    ctx.beginPath();
    ctx.moveTo(30, 265);
    ctx.lineTo(30, 1900);
    ctx.moveTo(-30, 265);
    ctx.lineTo(-30, 1900);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = p.yellow;
  ctx.beginPath();
  ctx.moveTo(-2.5, 252);
  ctx.lineTo(-2.5, 1900);
  ctx.moveTo(2.5, 252);
  ctx.lineTo(2.5, 1900);
  ctx.stroke();
  ctx.fillStyle = p.line;
  for (let x = -sim.HW + 5; x < sim.HW - 6; x += 10) {
    if (Math.abs(x + 3) < 9) continue;
    ctx.fillRect(x, CZ0, 6, CZ1 - CZ0);
  }
  const iw = sim.LV.lanes === 2 ? 15 : 11;
  ctx.fillStyle = p.island;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-iw, sim.RE + 3);
  ctx.lineTo(iw, sim.RE + 3);
  ctx.lineTo(3.5, 252);
  ctx.lineTo(-3.5, 252);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = p.line;
  for (let x = iw + 2; x < sim.HW - 5; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, sim.RE + 1);
    ctx.lineTo(x + 7, sim.RE + 1);
    ctx.lineTo(x + 3.5, sim.RE + 10);
    ctx.fill();
  }
  ctx.restore();
}

function sign(x, y, p, k) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = p.sh;
  ctx.beginPath();
  ctx.ellipse(3, 12, 8, 3, 0, 0, 7);
  ctx.fill();
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(0, 2);
  ctx.stroke();
  if (k === 'yield') {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#c9443b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -14);
    ctx.lineTo(10, -14);
    ctx.lineTo(0, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (k === 'cross') {
    ctx.fillStyle = '#3d6fb0';
    ctx.fillRect(-10, -18, 20, 20);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(9, 0);
    ctx.lineTo(-9, 0);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(0, -8, 2.2, 0, 7);
    ctx.fill();
    ctx.fillRect(-1, -6, 2, 5);
  } else {
    ctx.fillStyle = '#3d6fb0';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -8, 10, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const a = i * 2.09 + 0.3;
      ctx.beginPath();
      ctx.arc(0, -8, 5.5, a, a + 1.3);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function vehicle(v, p, blink) {
  ctx.save();
  ctx.translate(v.x, v.y);
  ctx.rotate(v.hr);
  const L = v.len;
  const W = v.wid;
  if (v.type === 'truck') {
    ctx.fillStyle = p.sh;
    rr(-L / 2 + 2, -W / 2 + 2, L, W, 3);
    ctx.fill();
    ctx.fillStyle = v.color;
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 1.4;
    rr(-L / 2, -W / 2, L - 14, W, 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.12)';
    for (let x = -L / 2 + 6; x < L / 2 - 16; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, -W / 2 + 1);
      ctx.lineTo(x, W / 2 - 1);
      ctx.stroke();
    }
    ctx.fillStyle = '#d98f7f';
    ctx.strokeStyle = p.ink;
    rr(L / 2 - 13, -W / 2 + 0.5, 13, W - 1, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.glass;
    ctx.fillRect(L / 2 - 5, -W / 2 + 2.5, 3, W - 5);
    if (v.sig && blink) {
      ctx.fillStyle = '#ffb12e';
      const y = v.sig === 'R' ? W / 2 - 1 : -W / 2 + 1;
      ctx.beginPath();
      ctx.arc(L / 2 - 1, y, 2.2, 0, 7);
      ctx.arc(-L / 2 + 1, y, 2.2, 0, 7);
      ctx.fill();
    }
    ctx.restore();
    return;
  }
  if (v.type === 'tractor') {
    ctx.fillStyle = p.sh;
    rr(-L / 2 + 2, -W / 2 + 2, L, W, 4);
    ctx.fill();
    ctx.fillStyle = '#3a2f28';
    ctx.fillRect(-L / 2, -W / 2 - 2, 11, 4);
    ctx.fillRect(-L / 2, W / 2 - 2, 11, 4);
    ctx.fillRect(L / 2 - 8, -W / 2, 6, 3);
    ctx.fillRect(L / 2 - 8, W / 2 - 3, 6, 3);
    ctx.fillStyle = v.color;
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 1.4;
    rr(-L / 2 + 2, -W / 2 + 2.5, L - 3, W - 5, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2f0e8';
    rr(-L / 2 + 3, -W / 2 + 3, 11, W - 6, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f0b543';
    ctx.beginPath();
    ctx.arc(-L / 2 + 8, 0, 1.8, 0, 7);
    ctx.fill();
    ctx.restore();
    return;
  }
  if (v.type === 'bike') {
    ctx.fillStyle = p.sh;
    ctx.beginPath();
    ctx.ellipse(1.5, 2.5, 8, 3, 0, 0, 7);
    ctx.fill();
    ctx.strokeStyle = '#3a2f28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7.5, 0);
    ctx.lineTo(7.5, 0);
    ctx.stroke();
    ctx.fillStyle = v.rider;
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(-1, 0, 3.4, 4.6, 0, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f0e0c8';
    ctx.beginPath();
    ctx.arc(1.5, 0, 2.6, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }
  ctx.fillStyle = p.sh;
  rr(-L / 2 + 1, -W / 2 + 2, L + 1, W + 1, 5);
  ctx.fill();
  ctx.fillStyle = v.color;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.4;
  rr(-L / 2, -W / 2, L, W, v.type === 'bus' ? 4 : 5);
  ctx.fill();
  ctx.stroke();
  if (v.type === 'bus') {
    ctx.fillStyle = p.glass;
    for (let x = -L / 2 + 6; x < L / 2 - 8; x += 8) {
      ctx.fillRect(x, -W / 2 + 1.5, 6, 2.5);
      ctx.fillRect(x, W / 2 - 4, 6, 2.5);
    }
    rr(L / 2 - 5, -W / 2 + 2, 3.5, W - 4, 1);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    ctx.fillRect(-L / 2 + 8, -3, L - 18, 6);
  } else {
    ctx.fillStyle = p.glass;
    rr(L / 2 - 10.5, -W / 2 + 1.5, 5.5, W - 3, 2);
    ctx.fill();
    ctx.stroke();
    rr(-L / 2 + 2.5, -W / 2 + 1.5, 3.5, W - 3, 1.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    rr(-6.5, -W / 2 + 1.9, 8.5, W - 3.8, 3);
    ctx.fill();
  }
  ctx.fillStyle = '#fff6dc';
  ctx.beginPath();
  ctx.arc(L / 2 - 1, -W / 2 + 2.5, 1.4, 0, 7);
  ctx.arc(L / 2 - 1, W / 2 - 2.5, 1.4, 0, 7);
  ctx.fill();
  if (v.player && v.braking) {
    ctx.fillStyle = '#e04b3c';
    ctx.fillRect(-L / 2 - 0.5, -W / 2 + 1.5, 2, 3);
    ctx.fillRect(-L / 2 - 0.5, W / 2 - 4.5, 2, 3);
  }
  if (v.sig && blink) {
    ctx.fillStyle = '#ffb12e';
    const y = v.sig === 'R' ? W / 2 - 1 : -W / 2 + 1;
    ctx.beginPath();
    ctx.arc(L / 2 - 1.5, y, 2.2, 0, 7);
    ctx.arc(-L / 2 + 1.5, y, 2.2, 0, 7);
    ctx.fill();
  }
  if (v.player) {
    ctx.fillStyle = '#e3ad62';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-5, 8.2, 3.3, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d6984a';
    ctx.beginPath();
    ctx.ellipse(-8.6, 9.6 + Math.sin(sim.T * 14) * 0.6, 2.6, 1.4, 0.5, 0, 7);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function person(p, pal) {
  const [x, y] = toWorld(p.arm, p.x, p.d);
  personAt(x, y, p, pal);
}

function personAt(x, y, p, pal) {
  const s = p.kid ? 0.75 : 1;
  ctx.save();
  ctx.translate(x, y);
  if (p.st === 'wait' || p.st === 'isl') {
    ctx.strokeStyle = 'rgba(227,173,98,.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 8 + Math.sin(sim.T * 6) * 1.5, 0, 7);
    ctx.stroke();
  }
  ctx.rotate(p.ang);
  ctx.fillStyle = pal.sh;
  ctx.beginPath();
  ctx.ellipse(1.5, 2, 5 * s, 3.5 * s, 0, 0, 7);
  ctx.fill();
  const sw = p.st === 'c1' || p.st === 'c2' || p.st === 'walk' || p.st === 'leave' ? Math.sin(sim.T * 12) * 1.6 : 0;
  ctx.fillStyle = '#4a3c34';
  ctx.beginPath();
  ctx.arc(sw * s, -2 * s, 1.3 * s, 0, 7);
  ctx.arc(-sw * s, 2 * s, 1.3 * s, 0, 7);
  ctx.fill();
  ctx.fillStyle = p.col;
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.8 * s, 4.6 * s, 0, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#6b4a33';
  ctx.beginPath();
  ctx.arc(0.6, 0, 2.4 * s, 0, 7);
  ctx.fill();
  ctx.stroke();
  if (p.dog) {
    ctx.fillStyle = '#e3ad62';
    ctx.beginPath();
    ctx.ellipse(-6, 5, 3.2, 1.8, 0, 0, 7);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function moose(x, y, a, p) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = p.sh;
  ctx.beginPath();
  ctx.ellipse(2, 3, 16, 7, 0, 0, 7);
  ctx.fill();
  const sw = Math.sin(sim.T * 8) * 2;
  ctx.fillStyle = '#4a3424';
  for (const [lx, ly] of [[-9, -6], [-9, 6], [8, -6], [8, 6]]) {
    ctx.fillRect(lx + (ly > 0 ? sw : -sw) - 1.5, ly - 1.5, 3, 3);
  }
  ctx.fillStyle = '#6b4a33';
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 6.5, 0, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(17, 0, 6, 3.6, 0, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#c9b48e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(14, -2);
  ctx.lineTo(12, -9);
  ctx.lineTo(16, -11);
  ctx.moveTo(14, 2);
  ctx.lineTo(12, 9);
  ctx.lineTo(16, 11);
  ctx.stroke();
  ctx.restore();
}

function rLine(pa, s0, s1, d, col, w, dash) {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.setLineDash(dash || []);
  ctx.beginPath();
  let f = 1;
  for (let s = s0; s <= s1 + 0.1; s += 8) {
    const q = pPos(pa, Math.min(s, s1), typeof d === 'function' ? d(s) : d);
    if (f) {
      ctx.moveTo(q[0], q[1]);
      f = 0;
    } else ctx.lineTo(q[0], q[1]);
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

function rStrip(pa, s0, s1, d0, d1, col) {
  if (s1 <= s0) return;
  const a = [];
  const b = [];
  for (let s = s0; ; s += 8) {
    const ss = Math.min(s, s1);
    a.push(pPos(pa, ss, typeof d0 === 'function' ? d0(ss) : d0));
    b.push(pPos(pa, ss, typeof d1 === 'function' ? d1(ss) : d1));
    if (ss >= s1) break;
  }
  ctx.fillStyle = col;
  ctx.beginPath();
  a.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  for (let i = b.length - 1; i >= 0; i--) ctx.lineTo(b[i][0], b[i][1]);
  ctx.closePath();
  ctx.fill();
}

function rSign(pa, s, d, k, v, p) {
  const [x, y] = pPos(pa, s, d);
  ctx.save();
  ctx.translate(x, y);
  if (sim.PB) ctx.rotate(-sim.cam.a);
  ctx.fillStyle = p.sh;
  ctx.beginPath();
  ctx.ellipse(3, 10, 9, 3, 0, 0, 7);
  ctx.fill();
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, 0);
  ctx.stroke();
  if (k === 'limit') {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#c9443b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, -10, 11, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#222';
    ctx.font = '800 10px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(v, 0, -6.5);
  } else if (k === 'moose') {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#c9443b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(12, -3);
    ctx.lineTo(-12, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.ellipse(0, -9, 5, 2.5, 0, 0, 7);
    ctx.fill();
    ctx.fillRect(3, -14, 2, 5);
  } else if (k === 'cross') {
    ctx.fillStyle = '#3d6fb0';
    ctx.fillRect(-10, -20, 20, 20);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(9, -2);
    ctx.lineTo(-9, -2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(0, -10, 2.2, 0, 7);
    ctx.fill();
    ctx.fillRect(-1, -8, 2, 5);
  } else if (k === 'bus' || k === 'stop') {
    ctx.fillStyle = '#3d6fb0';
    ctx.fillRect(-12, -22, 24, 22);
    ctx.fillStyle = '#fff';
    ctx.font = '800 8px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BUS', 0, -8);
  } else if (k === 'mway') {
    ctx.fillStyle = '#3d6fb0';
    ctx.fillRect(-12, -22, 24, 22);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, -3);
    ctx.lineTo(-2, -19);
    ctx.moveTo(5, -3);
    ctx.lineTo(2, -19);
    ctx.moveTo(-8, -16);
    ctx.lineTo(8, -16);
    ctx.stroke();
  } else if (k === 'dir') {
    ctx.fillStyle = '#3d6fb0';
    ctx.fillRect(-26, -24, 52, 22);
    ctx.fillStyle = '#fff';
    ctx.font = '800 9px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Asker ↗', 0, -9);
  }
  ctx.restore();
}

function rLights(L, p) {
  const RS = sim.RS;
  const heads = [
    [RS.path, L.s - 34, RS.edgeR + 12, lightMain(L)],
    [RS.path, L.s + 34, -(RS.edgeL + 12), lightMain(L)],
    [L.cross, 862, 30 + 12, lightCross(L)],
    [L.cross, 938, -(30 + 12), lightCross(L)]
  ];
  for (const [pa, s, d, st] of heads) {
    const [x, y] = pPos(pa, s, d);
    ctx.save();
    ctx.translate(x, y);
    if (sim.PB) ctx.rotate(-sim.cam.a);
    ctx.fillStyle = '#2a2b2e';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 1.2;
    rr(-5, -26, 10, 24, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a4c50';
    ctx.fillRect(-1, -2, 2, 10);
    [
      ['R', '#e04b3c', -21],
      ['Y', '#f0b543', -14],
      ['G', '#4fb36a', -7]
    ].forEach(([k, c, yy]) => {
      ctx.fillStyle = st === k ? c : '#3b3d41';
      ctx.beginPath();
      ctx.arc(0, yy, 2.8, 0, 7);
      ctx.fill();
    });
    ctx.restore();
  }
}

function rRoadDraw(pa, sp, s0, s1, p, opt) {
  const eR = sp.M + sp.nS * sp.W;
  const eL = sp.M + sp.nO * sp.W;
  const jx = opt.junctions || [];
  if (sp.walk) {
    rStrip(pa, s0, s1, eR, eR + sp.walk, p.walk);
    rStrip(pa, s0, s1, -eL - sp.walk, -eL, p.walk);
  }
  rStrip(pa, s0, s1, -eL - sp.sh, eR + sp.sh, p.road);
  if (sp.M > 8) {
    rStrip(pa, s0, s1, -sp.M + 3, sp.M - 3, p.grass2);
    rLine(pa, s0, s1, 0, '#a7a9ad', 2.5);
  }
  const segs = [];
  let a = s0;
  for (const j of jx) {
    if (j + 40 < a || j - 40 > s1) continue;
    segs.push([a, Math.max(a, j - 40)]);
    a = Math.min(s1, j + 40);
  }
  segs.push([a, s1]);
  for (const [x0, x1] of segs) {
    if (x1 <= x0) continue;
    if (sp.sh > 0) {
      let g0 = x0;
      for (const gp of opt.gaps || []) {
        const a0 = Math.max(g0, x0);
        const a1 = Math.min(x1, gp[0]);
        if (a1 > a0) rLine(pa, a0, a1, eR + 2, p.line, 2);
        g0 = Math.max(g0, gp[1]);
      }
      if (x1 > g0) rLine(pa, Math.max(g0, x0), x1, eR + 2, p.line, 2);
      rLine(pa, x0, x1, -eL - 2, p.line, 2);
    } else {
      rLine(pa, x0, x1, eR, p.ink, 1.4);
      rLine(pa, x0, x1, -eL, p.ink, 1.4);
    }
    for (let k = 1; k < sp.nS; k++) rLine(pa, x0, x1, sp.M + sp.W * k, p.line, 2, [16, 14]);
    for (let k = 1; k < sp.nO; k++) rLine(pa, x0, x1, -(sp.M + sp.W * k), p.line, 2, [16, 14]);
    if (sp.M > 8) {
      rLine(pa, x0, x1, sp.M - 1, p.yellow, 2);
      rLine(pa, x0, x1, -sp.M + 1, p.yellow, 2);
    } else if (sp.M > 0) {
      rLine(pa, x0, x1, 2.5, p.yellow, 2);
      rLine(pa, x0, x1, -2.5, p.yellow, 2);
    } else if (opt.center) {
      const cs = opt.center;
      for (let i = 0; i < cs.length; i++) {
        const c0 = Math.max(x0, cs[i][0]);
        const c1 = Math.min(x1, i + 1 < cs.length ? cs[i + 1][0] : 1e9);
        if (c1 > c0) rLine(pa, c0, c1, 0, p.yellow, 2.4, cs[i][1] === 'dashed' ? [18, 16] : null);
      }
    }
  }
}

function drawTireSpray(v) {
  if (sim.weather !== 'rain' || v.v < 6) return;
  const spd = Math.min(1, v.v / 55);
  const len = 10 + spd * 24;
  ctx.save();
  ctx.translate(v.x, v.y);
  ctx.rotate(v.hr);
  for (const sy of [-1, 1]) {
    const g = ctx.createLinearGradient(-v.len / 2, sy * (v.wid / 2 - 2), -v.len / 2 - len, sy * (v.wid / 2 + 2));
    g.addColorStop(0, `rgba(215, 228, 240, ${(0.28 * spd).toFixed(2)})`);
    g.addColorStop(1, 'rgba(215, 228, 240, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-v.len / 2, sy * (v.wid / 2 - 3));
    ctx.lineTo(-v.len / 2 - len, sy * (v.wid / 2 + 3.5));
    ctx.lineTo(-v.len / 2 - len, sy * (v.wid / 2 - 4));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawWeather(W, H, dpr) {
  if (sim.weather === 'clear') return;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (sim.weather === 'dusk') {
    ctx.fillStyle = 'rgba(20, 28, 48, 0.24)';
    ctx.fillRect(0, 0, W, H);
  } else if (sim.weather === 'rain') {
    const mist = ctx.createLinearGradient(0, 0, 0, H);
    mist.addColorStop(0, 'rgba(46, 64, 82, 0.24)');
    mist.addColorStop(0.5, 'rgba(72, 92, 112, 0.14)');
    mist.addColorStop(1, 'rgba(34, 48, 62, 0.20)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, W, H);

    const hash = (n) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const layers = [
      { count: 95, speed: 540, lenMin: 10, lenMax: 18, width: 0.9, alpha: 0.15, slant: -0.14 },
      { count: 75, speed: 820, lenMin: 20, lenMax: 32, width: 1.2, alpha: 0.28, slant: -0.16 },
      { count: 35, speed: 1150, lenMin: 30, lenMax: 46, width: 1.5, alpha: 0.44, slant: -0.18 }
    ];

    for (let li = 0; li < layers.length; li++) {
      const L = layers[li];
      ctx.strokeStyle = `rgba(218, 236, 252, ${L.alpha})`;
      ctx.lineWidth = L.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < L.count; i++) {
        const seed = li * 1000 + i;
        const h1 = hash(seed + 1);
        const h2 = hash(seed + 2);
        const h3 = hash(seed + 3);
        const len = L.lenMin + h3 * (L.lenMax - L.lenMin);
        const fall = sim.T * L.speed * (0.88 + h3 * 0.28);
        const rx = ((h1 * (W + 80) + fall * L.slant) % (W + 80) + (W + 80)) % (W + 80) - 40;
        const ry = ((h2 * (H + 80) + fall) % (H + 80)) - 40;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + len * L.slant, ry + len);
      }
      ctx.stroke();
    }

    // Raindrop splash ripples on wet pavement
    ctx.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const period = 0.55 + hash(i + 50) * 0.35;
      const phase = ((sim.T + hash(i + 90) * 2) % period) / period;
      const cyc = Math.floor((sim.T + hash(i + 90) * 2) / period);
      const sx = hash(i * 19 + cyc * 7) * W;
      const sy = H * (0.38 + hash(i * 31 + cyc * 13) * 0.54);
      const r = 2 + phase * 10;
      ctx.strokeStyle = `rgba(225, 240, 255, ${(0.34 * (1 - phase)).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy, r, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function rDraw() {
  if (!ensureCtx()) return false;
  const dpr = Math.min(sim.PB ? 1.5 : 2, devicePixelRatio || 1);
  const W = cv.clientWidth;
  const H = cv.clientHeight;
  if (!W || !sim.P) return false;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const p = getPalette();
  const RS = sim.RS;
  const c = RS.c;
  const ch = $('#controls').offsetHeight;
  const sc = (Math.min(W, (H - ch) * 1.05) / 400) * 1.02 * clamp(1.1 - kmh(sim.P.v) / 320, 0.62, 1);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = sim.LV.id === 'by' ? (isDark() ? '#3c3a37' : '#dcd5c9') : p.grass;
  ctx.fillRect(0, 0, W, H);
  camera(W, H, ch, sc, dpr);

  const ms = sim.P.path === RS.path ? sim.P.s : RS.turnL.s;
  const s0 = ms - 800;
  const s1 = ms + (sim.PB ? 2800 : 1100);
  const js = RS.lights.map((L) => L.s);
  for (const L of RS.lights) {
    if (Math.abs(L.s - ms) < (sim.PB ? 2800 : 1300)) {
      rRoadDraw(L.cross, { nS: 1, nO: 1, W: 30, M: 0, sh: 0, walk: 22 }, 0, 1800, p, { junctions: [900], center: [[0, 'dashed']] });
    }
  }
  rRoadDraw(RS.path, RS.sp, s0, s1, p, {
    junctions: js,
    center: c.center,
    gaps: [c.ramp ? [c.ramp.m0, c.ramp.sEnd] : null, c.exit ? [c.exit.s0, 1e9] : null].filter(Boolean)
  });

  for (const L of RS.lights) {
    if (Math.abs(L.s - ms) < (sim.PB ? 2800 : 1300)) {
      rStrip(RS.path, L.s - 30, L.s + 30, -RS.edgeL, RS.edgeR, p.road);
      rLine(RS.path, L.s - 45, L.s - 45 + 0.01, 0, p.line, 0);
      const q1 = pPos(RS.path, L.s - 45, RS.sp.M);
      const q2 = pPos(RS.path, L.s - 45, RS.edgeR);
      const q3 = pPos(RS.path, L.s + 45, -RS.sp.M);
      const q4 = pPos(RS.path, L.s + 45, -RS.edgeL);
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(q1[0], q1[1]);
      ctx.lineTo(q2[0], q2[1]);
      ctx.moveTo(q3[0], q3[1]);
      ctx.lineTo(q4[0], q4[1]);
      ctx.stroke();
      const c1 = pPos(L.cross, 855, 0);
      const c2 = pPos(L.cross, 855, 30);
      const c3 = pPos(L.cross, 945, 0);
      const c4 = pPos(L.cross, 945, -30);
      ctx.beginPath();
      ctx.moveTo(c1[0], c1[1]);
      ctx.lineTo(c2[0], c2[1]);
      ctx.moveTo(c3[0], c3[1]);
      ctx.lineTo(c4[0], c4[1]);
      ctx.stroke();
      if (L.turn) {
        for (const [s, lane, turn] of [[L.s - 140, 1, 1], [L.s - 140, 0, 0]]) {
          const [x, y, h] = pPos(RS.path, s, laneD(lane, s));
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(h);
          ctx.fillStyle = p.line;
          ctx.beginPath();
          ctx.moveTo(-16, -2);
          ctx.lineTo(4, -2);
          ctx.lineTo(4, -6);
          ctx.lineTo(13, 0);
          ctx.lineTo(4, 6);
          ctx.lineTo(4, 2);
          ctx.lineTo(-16, 2);
          ctx.fill();
          if (turn) {
            ctx.fillRect(2, -12, 3, 12);
            ctx.beginPath();
            ctx.moveTo(-2, -11);
            ctx.lineTo(3.5, -17);
            ctx.lineTo(9, -11);
            ctx.fill();
          }
          ctx.restore();
        }
      }
    }
  }

  const r = c.ramp;
  const e = c.exit;
  const base = (s) => laneD(-1, s);
  if (r && s0 < r.sEnd) {
    rStrip(
      RS.path,
      Math.max(s0, -300),
      Math.min(s1, r.sEnd),
      (s) => base(s) - RS.sp.W / 2 - 4,
      (s) => base(s) + RS.sp.W / 2 + RS.sp.sh - (Math.max(0, s - (r.sEnd - 130)) / 130) * (RS.sp.W + RS.sp.sh),
      p.road
    );
    rLine(RS.path, Math.max(s0, -300), Math.min(s1, r.m0), (s) => base(s) - RS.sp.W / 2, p.line, 2);
    rLine(RS.path, Math.max(s0, r.m0), Math.min(s1, r.sEnd - 120), RS.edgeR, p.line, 2, [8, 8]);
  }
  if (e && s1 > e.s0) {
    const ex0 = Math.max(s0, e.s0);
    rStrip(
      RS.path,
      ex0,
      s1,
      (s) => Math.min(base(s) - RS.sp.W / 2, RS.edgeR),
      (s) => base(s) + RS.sp.W / 2 + RS.sp.sh - (Math.max(0, e.s0 + 110 - s) / 110) * (RS.sp.W + RS.sp.sh),
      p.road
    );
    rLine(RS.path, Math.max(ex0, e.s0 + 110), Math.min(s1, e.sDiv), RS.edgeR, p.line, 2, [8, 8]);
    if (s1 > e.sDiv) rLine(RS.path, Math.max(s0, e.sDiv), s1, (s) => base(s) - RS.sp.W / 2, p.line, 2);
  }
  if (c.busStop) {
    const bs = c.busStop.s;
    rStrip(RS.path, bs - 110, bs + 110, RS.edgeR - 1, (s) => RS.edgeR + 24 - (Math.max(0, Math.abs(s - bs) - 70) / 40) * 24, p.road);
  }
  if (c.parkBay) {
    const bay = c.parkBay;
    rStrip(RS.path, bay.s0 - 80, bay.s1 + 80, RS.edgeR - 1, RS.edgeR + 24, p.road);
    const [bx, by, bh] = pPos(RS.path, (bay.s0 + bay.s1) / 2, bay.d);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(bh);
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 2.4;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(-(bay.s1 - bay.s0) / 2, -11, bay.s1 - bay.s0, 22);
    ctx.setLineDash([]);
    ctx.fillStyle = p.line;
    ctx.font = '800 14px Fredoka,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('P', 0, 5);
    ctx.restore();
  }
  if (c.busLane) {
    const b = c.busLane;
    rLine(RS.path, Math.max(s0, b.s0), Math.min(s1, b.s1), RS.sp.M + RS.sp.W, p.line, 4);
    for (let s = b.s0 + 60; s < b.s1; s += 170) {
      if (s < s0 || s > s1) continue;
      const [x, y, h] = pPos(RS.path, s, laneD(0, s));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(h + Math.PI / 2);
      ctx.fillStyle = p.line;
      ctx.font = '800 13px Nunito,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BUS', 0, 4);
      ctx.restore();
    }
  }
  for (const cs of c.crossings || []) {
    if (cs < s0 || cs > s1) continue;
    ctx.fillStyle = p.line;
    for (let d = -RS.edgeL + 4; d < RS.edgeR - 4; d += 10) {
      if (Math.abs(d + 3) < RS.sp.M + 2 && RS.sp.M) continue;
      const a1 = pPos(RS.path, cs - 15, d);
      const a2 = pPos(RS.path, cs + 15, d);
      const a3 = pPos(RS.path, cs + 15, d + 6);
      const a4 = pPos(RS.path, cs - 15, d + 6);
      ctx.beginPath();
      ctx.moveTo(a1[0], a1[1]);
      ctx.lineTo(a2[0], a2[1]);
      ctx.lineTo(a3[0], a3[1]);
      ctx.lineTo(a4[0], a4[1]);
      ctx.fill();
    }
  }
  const R2 = (sim.PB ? 2000 : 900) ** 2;
  for (const o of RS.scen) {
    const dx = o.x - sim.cam.x;
    const dy = o.y - sim.cam.y;
    if (dx * dx + dy * dy > R2) continue;
    if (o.t === 'tree') tree([o.x, o.y, o.r, o.c], p);
    else {
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.rotate(o.h);
      const w = o.w;
      const d = o.dep;
      ctx.fillStyle = p.sh;
      ctx.fillRect(-w / 2 + 4, -d / 2 + 4, w, d);
      const cols = o.t === 'house' ? ['#d98f7f', '#e3ad62', '#efe0bf', '#a7c4cf', '#c7b8d8'] : ['#e9e1d3', '#d9cdb8', '#cfd6dc', '#e3d3c4', '#c9c2b6'];
      ctx.fillStyle = cols[Math.floor(o.c * 5)];
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(-w / 2, -d / 2, w, d);
      ctx.strokeRect(-w / 2, -d / 2, w, d);
      if (o.t === 'house') {
        ctx.fillStyle = 'rgba(0,0,0,.12)';
        ctx.fillRect(-w / 2, -d / 2, w, d / 2);
        ctx.beginPath();
        ctx.moveTo(-w / 2, 0);
        ctx.lineTo(w / 2, 0);
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        for (let i = -w / 2 + 8; i < w / 2 - 8; i += 14) ctx.fillRect(i, -d / 2 + 6, 8, d - 12);
      }
      ctx.restore();
    }
  }
  for (const g of RS.signs) if (Math.abs(g.s - ms) < (sim.PB ? 2000 : 900)) rSign(RS.path, g.s, RS.edgeR + RS.sp.sh + RS.sp.walk + 12, g.k, g.v, p);
  for (const L of RS.lights) if (Math.abs(L.s - ms) < 1300) rLights(L, p);
  for (const q of sim.peds) {
    const [x, y] = pPos(RS.path, q.ps, q.pd);
    if (q.moose) moose(x, y, q.ang, p);
    else personAt(x, y, q, p);
  }
  const blink = Math.floor(sim.T * 2.6) % 2 === 0;
  for (const v of sim.cars) {
    drawTireSpray(v);
    vehicle(v, p, blink);
  }
  for (const side of ['L', 'R']) {
    if (sim.T - sim.P.look[side] < 0.9) {
      ctx.save();
      ctx.translate(sim.P.x, sim.P.y);
      ctx.rotate(sim.P.hr);
      const sd = side === 'R' ? 1 : -1;
      ctx.fillStyle = sim.P.lookHit ? 'rgba(201,68,59,.22)' : 'rgba(120,150,176,.25)';
      ctx.beginPath();
      ctx.moveTo(-2, sd * 6);
      ctx.lineTo(-90, sd * 12);
      ctx.lineTo(-80, sd * 50);
      ctx.lineTo(10, sd * 48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (sim.P.lookHit) {
        ctx.strokeStyle = '#c9443b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(sim.P.lookHit.x, sim.P.lookHit.y, 19, 0, 7);
        ctx.stroke();
      }
    }
  }
  if (!sim.PB) {
    drawTireSpray(sim.P);
    vehicle(sim.P, p, blink);
  }
  drawWeather(W, H, dpr);
  return blink;
}

export function draw() {
  if (sim.LV.kind === 'road') return rDraw();
  if (!ensureCtx()) return false;
  const dpr = Math.min(sim.PB ? 1.5 : 2, devicePixelRatio || 1);
  const W = cv.clientWidth;
  const H = cv.clientHeight;
  if (!W || !sim.P) return false;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const p = getPalette();
  const ch = $('#controls').offsetHeight;
  const sc = (Math.min(W, (H - ch) * 1.05) / 400) * 1.02;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = p.grass;
  ctx.fillRect(0, 0, W, H);
  camera(W, H, ch, sc, dpr);

  ctx.fillStyle = p.grass2;
  for (const [x, y, rx, ry] of [[-420, -380, 260, 150], [430, 360, 280, 170], [-380, 520, 240, 140], [360, -520, 260, 150], [0, -900, 320, 160]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 7);
    ctx.fill();
  }
  for (let i = 0; i < sim.ARMS.length; i++) armBase(i, p);
  ctx.fillStyle = p.road;
  for (const r of sim.ROADS) ctx.fill(r);
  kerbs(p);
  if (sim.LV.lanes === 2) {
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.arc(0, 0, 100, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (let i = 0; i < sim.ARMS.length; i++) armMarks(i, p);
  ctx.fillStyle = p.apron;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, sim.APR, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = p.island;
  ctx.beginPath();
  ctx.arc(0, 0, sim.ISL, 0, 7);
  ctx.fill();
  ctx.stroke();
  for (const t of sim.TREES) {
    if (Math.abs(t[0] - sim.cam.x) < (sim.PB ? 1100 : 720) && Math.abs(t[1] - sim.cam.y) < (sim.PB ? 1100 : 820)) tree(t, p);
  }
  sign(sim.HW + 18, sim.RE + 30, p, 'yield');
  sign(sim.HW + 18, sim.RE + 62, p, 'round');
  sign(sim.HW + 18, CZ1 + 26, p, 'cross');
  ctx.fillStyle = p.txt;
  ctx.font = '600 15px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  for (let i = 1; i < sim.ARMS.length; i++) {
    const [x, y] = toWorld(i, -(sim.HW + 52), 330);
    ctx.fillText(sim.LV.names[i], x, y);
  }
  for (const q of sim.peds) person(q, p);
  const blink = Math.floor(sim.T * 2.6) % 2 === 0;
  for (const v of sim.cars) {
    drawTireSpray(v);
    vehicle(v, p, blink);
  }
  for (const side of ['L', 'R']) {
    if (sim.T - sim.P.look[side] < 0.9) {
      ctx.save();
      ctx.translate(sim.P.x, sim.P.y);
      ctx.rotate(sim.P.hr);
      const s = side === 'R' ? 1 : -1;
      ctx.fillStyle = sim.P.lookHit ? 'rgba(201,68,59,.22)' : 'rgba(120,150,176,.25)';
      ctx.beginPath();
      ctx.moveTo(-2, s * 6);
      ctx.lineTo(-90, s * 12);
      ctx.lineTo(-80, s * 50);
      ctx.lineTo(10, s * 48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (sim.P.lookHit) {
        ctx.strokeStyle = '#c9443b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(sim.P.lookHit.x, sim.P.lookHit.y, 19, 0, 7);
        ctx.stroke();
      }
    }
  }
  if (!sim.PB) {
    drawTireSpray(sim.P);
    vehicle(sim.P, p, blink);
  }
  drawWeather(W, H, dpr);
  return blink;
}
