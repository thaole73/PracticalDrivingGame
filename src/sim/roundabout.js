import { $, clamp, rnd, K, kmh, D2R, CZ0, CZ1, CW, norm, angDiff } from '../core/utils.js';
import { tr } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { toast } from '../core/fx.js';
import { sim, allVehicles, COLS, SHIRT } from './state.js';
import { reward, flag } from './examiner.js';

export const exA = (i) => sim.ARMS[i].t + sim.EXOFF;
export const angN = (n) => {
  const m = sim.ARMS.length;
  const k = ((n - 1) % m) + 1;
  return sim.EXL[k] - 360 * Math.floor((n - 1) / m);
};
export const armN = (n) => (((n - 1) % sim.ARMS.length) + 1) % sim.ARMS.length;
export const turnOf = (f, t) => {
  const d = (((sim.ARMS[f].t - sim.ARMS[t].t) % 360) + 360) % 360;
  return d || 360;
};
export const laneReq = (f, t) => {
  if (sim.LV.lanes < 2) return 'R';
  const d = turnOf(f, t);
  return d <= 110 ? 'R' : d >= 200 ? 'L' : 'any';
};
export const arrowOf = (n) => {
  const d = turnOf(0, armN(n));
  return d <= 110 ? '↱' : d >= 200 ? '↰' : '↑';
};

export function local(i, x, y) {
  const p = sim.ARMS[i].phi;
  const c = Math.cos(p);
  const s = Math.sin(p);
  return [x * c + y * s, -x * s + y * c];
}

export function toWorld(i, lx, ld) {
  const p = sim.ARMS[i].phi;
  const c = Math.cos(p);
  const s = Math.sin(p);
  return [lx * c - ld * s, lx * s + ld * c];
}

export function geo(i, inb, lane, edge) {
  const a = sim.ARMS[i];
  const off = sim.OFF[lane] + (edge || 0);
  const dx = inb ? -a.ux : a.ux;
  const dy = inb ? -a.uy : a.uy;
  const rx = -dy;
  const ry = dx;
  return { ox: rx * off, oy: ry * off, dx, dy, rx, ry };
}

export function entryA(i, lane) {
  const g = geo(i, true, lane);
  const off = sim.OFF[lane];
  const al = Math.sqrt((sim.RE - 4) * (sim.RE - 4) - off * off);
  return Math.atan2(g.oy - g.dy * al, g.ox - g.dx * al) / D2R;
}

export const isInner = (v) => sim.LV.lanes === 2 && v.rT < 100;

export function buildRoad() {
  const fx = sim.HW + (sim.ARMS.length > 4 ? 18 : 48);
  const fy = Math.sqrt(sim.RE * sim.RE - fx * fx);
  const cy = fy + ((fx - sim.HW) * fx) / fy;
  const ay = Math.max(sim.RE + 50, cy + 20);
  sim.FL = { fx, fy, cy, ay };
  if (typeof Path2D === 'undefined') {
    sim.ROADS = [];
    return;
  }
  const ring = new Path2D();
  ring.arc(0, 0, sim.RE, 0, Math.PI * 2);
  sim.ROADS = [ring];
  for (let i = 0; i < sim.ARMS.length; i++) {
    const w = (x, y) => toWorld(i, x, y);
    const q = new Path2D();
    let a = w(sim.HW, 2000);
    let b;
    let c;
    q.moveTo(a[0], a[1]);
    a = w(sim.HW, ay);
    q.lineTo(a[0], a[1]);
    c = w(sim.HW, cy);
    b = w(fx, fy);
    q.quadraticCurveTo(c[0], c[1], b[0], b[1]);
    a = w(0, 0);
    q.lineTo(a[0], a[1]);
    b = w(-fx, fy);
    q.lineTo(b[0], b[1]);
    c = w(-sim.HW, cy);
    a = w(-sim.HW, ay);
    q.quadraticCurveTo(c[0], c[1], a[0], a[1]);
    a = w(-sim.HW, 2000);
    q.lineTo(a[0], a[1]);
    q.closePath();
    sim.ROADS.push(q);
  }
}

export function setup(L) {
  sim.LV = L;
  const two = L.lanes === 2;
  sim.HW = two ? 60 : 36;
  sim.OFF = { L: two ? 15 : 20, R: two ? 45 : 20 };
  sim.RIN = two ? 85 : 108;
  sim.ROUT = two ? 115 : 108;
  sim.RE = two ? 136 : 130;
  sim.ISL = two ? 68 : 78;
  sim.APR = two ? 78 : 88;
  sim.ARMS = L.arms.map((t) => ({ t, ux: Math.cos(t * D2R), uy: Math.sin(t * D2R), phi: (t - 90) * D2R }));
  sim.EXOFF = Math.atan2(sim.OFF.R, 120) / D2R + 15;
  const m = sim.ARMS.length;
  sim.EXL = [0];
  let prev = entryA(0, 'R');
  for (let k = 1; k <= m; k++) {
    let a = exA(k % m);
    while (a > prev) a -= 360;
    while (a < prev - 360) a += 360;
    sim.EXL[k] = a;
    prev = a;
  }
  let sd = 11;
  const sr = () => {
    sd = (sd * 16807) % 2147483647;
    return sd / 2147483647;
  };
  sim.TREES = [];
  for (let k = 0; sim.TREES.length < 95 && k < 3000; k++) {
    const x = (sr() - 0.5) * 2300;
    const y = (sr() - 0.5) * 2500;
    if (Math.hypot(x, y) < sim.RE + 50) continue;
    if (
      sim.ARMS.some((a, i) => {
        const [lx, ld] = local(i, x, y);
        return ld > 0 && Math.abs(lx) < sim.HW + 40;
      })
    ) {
      continue;
    }
    sim.TREES.push([x, y, 9 + sr() * 9, Math.floor(sr() * 3)]);
  }
  sim.TREES.push([-22, -18, 13, 0], [24, 10, 10, 2], [-4, 30, 8, 1]);
  buildRoad();
}

export function circles(v) {
  const n = Math.max(2, Math.ceil(v.len / v.wid) + 1);
  const r = v.wid / 2;
  const sp = (v.len - v.wid) / (n - 1);
  const c = Math.cos(v.h);
  const s = Math.sin(v.h);
  const o = [];
  for (let i = 0; i < n; i++) {
    const d = -(v.len - v.wid) / 2 + i * sp;
    o.push([v.x + c * d, v.y + s * d, r]);
  }
  return o;
}

export function hits(a, b) {
  if (Math.hypot(a.x - b.x, a.y - b.y) > (a.len + b.len) / 2 + 4) return false;
  for (const p of circles(a)) {
    for (const q of circles(b)) {
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < p[2] + q[2] - 1.5) return true;
    }
  }
  return false;
}

export function ahead(s) {
  let m = 999;
  const cx = Math.cos(s.h);
  const cy = Math.sin(s.h);
  for (const o of allVehicles()) {
    if (o === s) continue;
    const hl = (s.len + o.len) / 2;
    if (s.mode === 'ring' && o.mode === 'ring') {
      if (Math.abs(o.r - s.r) < 14 || (s.changing && Math.abs(o.r - s.rT) < 14)) {
        const ar = norm(s.a - o.a) * D2R * s.r;
        if (ar > 0 && ar - hl < m) m = ar - hl;
      }
      continue;
    }
    if (s.mode === 'ring' && o.mode === 'line' && o.inb && Math.hypot(o.x, o.y) - o.len / 2 > sim.RE + 1) continue;
    const rx = o.x - s.x;
    const ry = o.y - s.y;
    const al = rx * cx + ry * cy;
    if (al <= 0) continue;
    const g = al - hl;
    if (g >= m) continue;
    if (Math.abs(-rx * cy + ry * cx) < (s.wid + o.wid) / 2 + 3) m = g;
  }
  return m;
}

export function leaving(o, aE) {
  if (o.player || o.sig !== 'R' || isInner(o)) return false;
  const ex = exA(o.exitArm);
  return norm(o.a - ex) > -3 && norm(ex - aE) > 0 && norm(o.a - aE) >= norm(ex - aE);
}

export function entryConflict(aE, self, m) {
  for (const o of allVehicles()) {
    if (o === self || o.mode !== 'ring' || leaving(o, aE)) continue;
    const d = norm(o.a - aE);
    if (d > -14 && d < 50 * m) return o;
  }
  return null;
}

export function forcedBrake() {
  for (const o of sim.cars) {
    if (o.mode !== 'ring' || leaving(o, sim.P.a)) continue;
    const d = norm(o.a - sim.P.a);
    if (d <= -12 || d >= 70) continue;
    const arc = d * D2R * o.r;
    if (arc < 30 || arc / Math.max(o.v, 1) < 1.3) return o;
  }
  return null;
}

export function ringConflict(self, rT) {
  for (const o of allVehicles()) {
    if (o === self || o.mode !== 'ring' || Math.abs(o.r - rT) > 17) continue;
    const arc = norm(o.a - self.a) * D2R * rT;
    const hl = (self.len + o.len) / 2;
    if (arc > -(hl + 12) && arc < 48 + hl) return o;
  }
  return null;
}

export function lineConflict(self, lane) {
  const g = geo(self.arm, self.inb, lane);
  const ss = (self.x - g.ox) * g.dx + (self.y - g.oy) * g.dy;
  for (const o of allVehicles()) {
    if (o === self || o.mode !== 'line') continue;
    const px = o.x - g.ox;
    const py = o.y - g.oy;
    if (Math.abs(px * g.rx + py * g.ry) < 13 && Math.abs(px * g.dx + py * g.dy - ss) < 45) return o;
  }
  return null;
}

export function move(v, dt) {
  if (v.mode === 'line') {
    const g = geo(v.arm, v.inb, v.lane, v.edge);
    const px = v.x - g.ox;
    const py = v.y - g.oy;
    const s = px * g.dx + py * g.dy;
    const lat = px * g.rx + py * g.ry;
    v.s = s;
    v.changing = Math.abs(lat) > 3;
    const lk = Math.max(40, v.v * 1.2);
    const tx = g.ox + g.dx * (s + lk);
    const ty = g.oy + g.dy * (s + lk);
    const mt = 3.4 * dt * Math.min(1, Math.abs(v.v) / 20 + 0.15);
    v.h += clamp(angDiff(Math.atan2(ty - v.y, tx - v.x), v.h), -mt, mt);
    v.x += Math.cos(v.h) * v.v * dt;
    v.y += Math.sin(v.h) * v.v * dt;
    if (v.inb && Math.hypot(v.x, v.y) < sim.RE - 4) enterRing(v);
  } else {
    const dr = clamp(v.rT - v.r, -18 * dt, 18 * dt);
    v.r += dr;
    v.a -= ((v.v / v.r) * dt) / D2R;
    const ar = v.a * D2R;
    v.x = v.r * Math.cos(ar);
    v.y = v.r * Math.sin(ar);
    const rv = dt > 0 ? dr / dt : 0;
    if (v.v > 0.5) v.h = Math.atan2(-Math.cos(ar) * v.v + Math.sin(ar) * rv, Math.sin(ar) * v.v + Math.cos(ar) * rv);
    v.changing = Math.abs(v.rT - v.r) > 2;
  }
  v.hr += angDiff(v.h, v.hr) * Math.min(1, dt * 9);
}

export function enterRing(v) {
  v.mode = 'ring';
  v.a = Math.atan2(v.y, v.x) / D2R;
  v.r = Math.hypot(v.x, v.y);
  v.rT = (v.lane === 'L' && sim.LV.lanes === 2 ? sim.RIN : sim.ROUT) + (v.type === 'bike' ? 8 : 0);
  if (v.player) onEnter();
  else {
    v.exA = exA(v.exitArm);
    while (v.exA > v.a) v.exA -= 360;
    while (v.exA < v.a - 360) v.exA += 360;
  }
}

export function exitTo(v, arm) {
  v.mode = 'line';
  v.arm = arm;
  v.inb = false;
  v.lane = 'R';
}

const DIM = { car: [26, 13], bus: [54, 15], bike: [15, 6] };

export function spawn() {
  const m = sim.ARMS.length;
  const arm = 1 + Math.floor(rnd() * (m - 1));
  const r = rnd();
  const type = r < sim.LV.bus ? 'bus' : r < sim.LV.bus + sim.LV.bikes * 0.4 ? 'bike' : 'car';
  let n = 1 + Math.floor(rnd() * (m - 1));
  if (type === 'bus') n = Math.min(n, 2);
  const ex = (arm + n) % m;
  const req = laneReq(arm, ex);
  const lane = type !== 'car' ? 'R' : req === 'any' ? (rnd() < 0.5 ? 'L' : 'R') : req;
  const edge = type === 'bike' ? 8 : 0;
  const g = geo(arm, true, lane, edge);
  const s = -680;
  const [len, wid] = DIM[type];
  const v = {
    x: g.ox + g.dx * s,
    y: g.oy + g.dy * s,
    h: Math.atan2(g.dy, g.dx),
    v: type === 'bike' ? 24 : 44,
    mode: 'line',
    arm,
    inb: true,
    lane,
    edge,
    exitArm: ex,
    type,
    len,
    wid,
    s,
    color: type === 'bus' ? '#cf6a5b' : COLS[Math.floor(rnd() * COLS.length)],
    rider: SHIRT[Math.floor(rnd() * SHIRT.length)],
    sig: lane === 'L' && rnd() < 0.5 ? 'L' : null,
    cruise: type === 'bus' ? 42 : type === 'bike' ? 24 : 50,
    ringV: type === 'bus' ? 25 : type === 'bike' ? 24 : 31
  };
  v.hr = v.h;
  if (allVehicles().some((o) => Math.hypot(o.x - v.x, o.y - v.y) < 80)) return;
  sim.cars.push(v);
}

export function aiStep(v, dt) {
  let tv = v.mode === 'ring' ? v.ringV : v.cruise;
  if (v.mode === 'line' && v.inb) {
    const d = Math.hypot(v.x, v.y);
    if (d < sim.RE + 80) {
      tv = Math.min(tv, v.ringV);
      const nose = d - v.len / 2 - sim.RE;
      if (nose > 2 && entryConflict(entryA(v.arm, v.lane), v, v.len > 30 ? 1.7 : 1.2)) {
        tv = clamp((nose - 4) * 1.4, 0, tv);
      }
    }
  }
  if (v.mode === 'ring') {
    if (v.sig === 'L') v.sig = null;
    if (isInner(v) && v.a < v.exA + 85) {
      v.sig = 'R';
      if (!v.changing && !ringConflict(v, sim.ROUT)) v.rT = sim.ROUT;
    }
    if (!isInner(v) && v.a < v.exA + 55) v.sig = 'R';
    if (!isInner(v) && Math.abs(v.r - v.rT) < 4 && v.a <= v.exA + 4) exitTo(v, v.exitArm);
    else if (v.a < v.exA - 12) v.exA -= 360;
  }
  if (v.mode === 'line' && !v.inb && v.s > 50) v.sig = null;
  const pb = pedBlock(v);
  if (pb < 85 && pb > -4) tv = Math.min(tv, Math.max(0, (pb - 6) * 1.5));
  const a = ahead(v);
  if (a < 40) tv = Math.min(tv, Math.max(0, (a - 5) * 1.6));
  v.v = Math.max(0, v.v + clamp(tv - v.v, -110 * dt, 45 * dt));
  move(v, dt);
}

export function crossDist(v) {
  if (v.mode !== 'line') return null;
  const [, ld] = local(v.arm, v.x, v.y);
  return v.inb ? ld - v.len / 2 - CZ1 : CZ0 - (ld + v.len / 2);
}

export function pedRel(p, arm, half) {
  if (p.arm !== arm) return false;
  if (p.st === 'wait' || p.st === 'c1') return p.sg === half;
  if (p.st === 'isl') return -p.sg === half && sim.T - p.t0 > 0.3;
  if (p.st === 'c2') return -p.sg === half;
  return false;
}

export function pedBlock(v) {
  const cd = crossDist(v);
  if (cd == null || cd < -34) return 999;
  const h = v.inb ? 1 : -1;
  return sim.peds.some((p) => pedRel(p, v.arm, h)) ? cd : 999;
}

export function halfClear(arm, half) {
  const [cx, cy] = toWorld(arm, (half * sim.HW) / 2, CW);
  for (const v of allVehicles()) {
    if (v.mode === 'line' && v.arm === arm && (v.inb ? 1 : -1) === half) {
      const cd = crossDist(v);
      if (cd < -10 && cd > -(CZ1 - CZ0) - v.len) return false;
    }
    const dx = cx - v.x;
    const dy = cy - v.y;
    const d = Math.hypot(dx, dy);
    if (v.v > 3 && d < 34) return false;
    if (d < 100 && v.v > 9 && (dx * Math.cos(v.h) + dy * Math.sin(v.h)) / d > 0.55) return false;
  }
  return true;
}

export function spawnPed(arm, sg, d) {
  if (sim.peds.length >= 8) return;
  arm = arm ?? Math.floor(rnd() * sim.ARMS.length);
  sg = sg ?? (rnd() < 0.5 ? 1 : -1);
  sim.peds.push({
    arm,
    sg,
    x: sg * (sim.HW + 7),
    d: d ?? CW + 190,
    st: 'walk',
    t0: sim.T,
    sp: 12 + rnd() * 5,
    col: SHIRT[Math.floor(rnd() * SHIRT.length)],
    dog: rnd() < 0.22,
    kid: rnd() < 0.2,
    ang: 0
  });
}

export function pedStep(p, dt) {
  const ox = p.x;
  const od = p.d;
  if (p.st === 'walk') {
    p.d += Math.sign(CW - p.d) * p.sp * 0.8 * dt;
    if (Math.abs(p.d - CW) < 1.5) {
      p.d = CW;
      p.st = 'wait';
      p.t0 = sim.T;
    }
  } else if (p.st === 'wait') {
    if (sim.T - p.t0 > 0.9 && halfClear(p.arm, p.sg)) {
      p.st = 'c1';
      p.t0 = sim.T;
    }
  } else if (p.st === 'c1') {
    p.x -= p.sg * p.sp * dt;
    if (p.sg * p.x <= 4) {
      p.x = p.sg * 4;
      p.st = 'isl';
      p.t0 = sim.T;
    }
  } else if (p.st === 'isl') {
    if (sim.T - p.t0 > 0.5 && halfClear(p.arm, -p.sg)) {
      p.st = 'c2';
      p.t0 = sim.T;
    }
  } else if (p.st === 'c2') {
    p.x -= p.sg * p.sp * dt;
    if (-p.sg * p.x >= sim.HW + 7) {
      p.x = -p.sg * (sim.HW + 7);
      p.st = 'leave';
    }
  } else if (p.st === 'leave') {
    p.d += p.sp * 0.8 * dt;
    if (p.d > 560) p.dead = 1;
  }
  if (p.x !== ox || p.d !== od) {
    const [a, b] = toWorld(p.arm, ox, od);
    const [c, d] = toWorld(p.arm, p.x, p.d);
    p.ang = Math.atan2(d - b, c - a);
  }
}

export function setSig(s) {
  if (sim.P.sig === s) return;
  sim.P.sig = s;
  if (s) sim.P.sigT = sim.T;
  sim.P.autoCancel = false;
  sfx('click');
}

export function look(side) {
  const P = sim.P;
  P.look[side] = sim.T;
  const c = Math.cos(P.h);
  const s = Math.sin(P.h);
  let hit = null;
  for (const o of sim.cars) {
    const rx = o.x - P.x;
    const ry = o.y - P.y;
    const lx = rx * c + ry * s;
    const ly = -rx * s + ry * c;
    if (lx > -90 && lx < 22 && (side === 'R' ? ly > 5 && ly < 48 : ly < -5 && ly > -48)) hit = o;
  }
  P.lookHit = hit;
  if (!sim.demo) {
    toast(
      hit
        ? tr(side === 'L' ? ['Left: someone there — wait', 'Venstre: noen der – vent'] : ['Right: someone there — wait', 'Høyre: noen der – vent'])
        : tr(side === 'L' ? ['Left: clear', 'Venstre: klart'] : ['Right: clear', 'Høyre: klart'])
    );
  }
}

export function laneChange(dir, conf) {
  const P = sim.P;
  let ok = true;
  if (P.sig !== dir || sim.T - P.sigT < 0.8) {
    flag('lane_no_signal');
    ok = false;
  }
  if (sim.T - P.look[dir] > 3) {
    flag('lane_no_check');
    ok = false;
  }
  if (conf) {
    flag('yield_lane');
    ok = false;
  }
  if (ok) reward('lc_ok', 10);
  P.lcPending = true;
}

export function windowN() {
  for (let n = 1; n <= 15; n++) {
    const an = angN(n);
    if (sim.P.a <= an + 12 && sim.P.a >= an - 9) return n;
  }
  return 0;
}

export const tgtN = () => sim.task + sim.ARMS.length * sim.lap;

export function doExit(n) {
  const P = sim.P;
  if (P.sig !== 'R') flag('no_signal_exit');
  else if (sim.T - P.sigT < 1) flag('late_signal');
  else reward('sig_ok', 10);
  P.exitArm = armN(n);
  P.lcEnd = 0;
  P.lcPending = false;
  exitTo(P, P.exitArm);
  P.autoCancel = P.sig === 'R';
}

export function steer(dir) {
  if (sim.LV.kind === 'road') return sim.hooks.rSteer(dir);
  const P = sim.P;
  if (P.mode === 'line') {
    if (sim.LV.lanes < 2) {
      toast(tr(['Only one lane here', 'Bare ett felt her']));
      return;
    }
    if (P.lane === dir) {
      toast(tr(dir === 'L' ? ['Already in the left lane', 'Allerede i venstre felt'] : ['Already in the right lane', 'Allerede i høyre felt']));
      return;
    }
    if (P.inb && Math.hypot(P.x, P.y) < 255) flag('solid_line');
    laneChange(dir, lineConflict(P, dir));
    P.lane = dir;
    P.changing = true;
    return;
  }
  if (dir === 'R') {
    if (isInner(P)) {
      laneChange('R', ringConflict(P, sim.ROUT));
      P.rT = sim.ROUT;
      return;
    }
    const n = windowN();
    if (!n) {
      toast(tr(['No exit here — wait until ▶ turns green', 'Ingen avkjøring her – vent til ▶ blir grønn']));
      return;
    }
    doExit(n);
  } else {
    if (sim.LV.lanes === 2 && !isInner(P)) {
      laneChange('L', ringConflict(P, sim.RIN));
      P.rT = sim.RIN;
    } else toast(tr(['Already in the inner lane', 'Allerede i indre felt']));
  }
}

export function onEnter() {
  const P = sim.P;
  const sp = kmh(P.v);
  const req = laneReq(0, armN(tgtN()));
  let ok = true;
  if (req === 'R' && P.lane !== 'R') {
    flag('lane_wrong_R');
    ok = false;
  }
  if (req === 'L' && P.lane !== 'L') {
    flag('lane_wrong_L');
    ok = false;
  }
  if (ok && sim.LV.lanes === 2) reward('lane_ok', 10);
  if (tgtN() === 1 && !(P.sig === 'R' && sim.T - P.sigT > 1)) flag('no_signal_first');
  if (forcedBrake()) flag('yield_entry');
  else reward('entry_ok', 10);
  if (sp > 36) flag('fast_entry');
}

function cap(m, def) {
  if (sim.A.cap === m) return;
  if (def && sim.T - (sim.A.capT || -9) < 4.2) return;
  if (!def) sim.A.capT = sim.T;
  sim.A.cap = m;
  const el = $('#cap-t');
  if (el) el.textContent = m;
}

export function autopilot() {
  const P = sim.P;
  const tn = tgtN();
  const req = laneReq(0, armN(tn));
  const want = req === 'L' ? 'L' : 'R';
  const d = Math.hypot(P.x, P.y);
  const gap = ahead(P);
  let tv = 46 * K;

  if (P.mode === 'line' && P.inb) {
    if (sim.LV.lanes === 2 && P.lane !== want && d > 300) {
      if (P.sig !== want) {
        if (d < 930) {
          setSig(want);
          cap(tr(['Left exit ahead, so the left lane. Signal left early.', 'Avkjøring til venstre, altså venstre felt. Blink til venstre tidlig.']));
        }
      } else if (sim.T - P.sigT > 1 && sim.T - P.look[want] > 3) {
        look(want);
        cap(tr(['Mirror and shoulder check (skulderblikk) to the left.', 'Speil og skulderblikk til venstre.']));
      } else if (sim.T - P.look[want] > 0.4 && sim.T - P.look[want] < 2.5 && sim.T - P.sigT > 1 && !lineConflict(P, want)) {
        steer(want);
        cap(tr(['Clear — move over smoothly.', 'Klart – flytt deg rolig over.']));
      }
    } else if (want === 'L' && !P.changing && d > 330) {
      cap(tr(['Keeping the left signal on is optional — it helps others.', 'Å holde venstreblinken på er valgfritt – det hjelper andre.']), 1);
    }
    if (tn === 1 && d < 640 && P.sig !== 'R') {
      setSig('R');
      cap(tr(['1st exit: signal right before entering, keep it on.', '1. avkjøring: blink til høyre før innkjøring, og behold det.']));
    }
    if (req === 'any' && d < 560 && d > 330) {
      cap(tr(['Straight on: no right signal yet — it would mislead.', 'Rett frem: ikke blink til høyre ennå – det villeder.']), 1);
    }
    if (d < 540) tv = 32 * K;
    if (d < sim.RE + 130) tv = 22 * K;
    if (d < sim.RE + 125) {
      if (d - 13 - sim.RE > 2 && entryConflict(entryA(0, P.lane), P, 1.6)) {
        tv = d > sim.RE + 17 ? Math.max(0, d - sim.RE - 17) * 1.1 : 0;
        cap(tr(['Give way: someone is coming from the left in the roundabout.', 'Vikeplikt: noen kommer fra venstre i rundkjøringen.']));
      } else if (d < sim.RE + 95) {
        cap(tr(['Gap is clear — enter at a calm, steady speed.', 'Luka er klar – kjør inn i rolig, jevn fart.']), 1);
      }
    }
  } else if (P.mode === 'ring') {
    tv = 26 * K;
    const an = angN(tn);
    const pa = tn > 1 ? angN(tn - 1) : 1e9;
    cap(
      isInner(P)
        ? tr(['Inner lane — follow it until the exit before yours.', 'Indre felt – følg det til avkjøringen før din.'])
        : tr(['Steady 20–30 km/h towards your exit.', 'Jevn fart, 20–30 km/t, mot avkjøringen.']),
      1
    );
    if (P.a <= pa + 4 && P.sig !== 'R') {
      setSig('R');
      cap(tr(['Level with the exit before yours: signal right now.', 'På høyde med avkjøringen før din: blink til høyre nå.']));
    }
    if (isInner(P) && P.sig === 'R' && sim.T - P.sigT > 0.9) {
      if (sim.T - P.look.R > 3) {
        look('R');
        cap(tr(['Shoulder check right before moving out.', 'Skulderblikk til høyre før du flytter deg ut.']));
      } else if (sim.T - P.look.R > 0.4 && !ringConflict(P, sim.ROUT)) {
        steer('R');
        cap(tr(['Move out — you give way while changing lanes.', 'Flytt deg ut – du har vikeplikt når du skifter felt.']));
      }
    }
    if (!isInner(P) && !P.changing && P.a <= an + 5 && P.a >= an - 8 && P.sig === 'R') {
      steer('R');
      cap(tr(['Exit — watch the crossing ahead.', 'Kjør ut – se etter gangfeltet foran.']));
    }
  } else {
    tv = 50 * K;
    cap(tr(['Out — back up towards 50 km/h.', 'Ute – opp mot 50 km/t igjen.']), 1);
  }

  const pb = pedBlock(P);
  if (pb < 95 && pb > -4) {
    tv = Math.min(tv, Math.max(0, (pb - 9) * 1.3));
    cap(tr(['Pedestrian at the crossing — stop and let them cross.', 'Fotgjenger ved gangfeltet – stopp og la dem gå.']));
  }
  if (gap < 45) tv = Math.min(tv, Math.max(0, (gap - 7) * 1.5));
  sim.A.tv = tv;
}

export function playerStep(dt) {
  const P = sim.P;
  let gas = sim.inp.gas;
  let br = sim.inp.brake;
  let rev = !sim.demo && sim.inp.rev;
  if (sim.demo) {
    autopilot();
    gas = P.v < sim.A.tv - 1;
    br = P.v > sim.A.tv + 3 || (sim.A.tv < 1 && P.v > 0);
  }
  P.braking = br;
  const brDecel = sim.weather === 'rain' ? -45 : -62;
  if (gas) P.v += 32 * dt;
  else if (br) {
    if (P.v > 0) P.v = Math.max(0, P.v + brDecel * dt);
    else if (P.v < 0) P.v = Math.min(0, P.v - brDecel * dt);
  } else if (rev) P.v += (P.v > 0 ? brDecel : -36) * dt;
  else if (P.v > 0) P.v = Math.max(0, P.v - 1.6 * dt);
  else if (P.v < 0) P.v = Math.min(0, P.v + 6 * dt);
  P.v = clamp(P.v, -18 * K, 95);
  move(P, dt);
}

export function evalTick(dt) {
  const P = sim.P;
  const sp = kmh(P.v);
  const d = Math.hypot(P.x, P.y);
  const gap = ahead(P);
  const pb = pedBlock(P);

  if (sp > 56) flag('speeding');
  if (P.v < -2) {
    if (P.mode === 'ring') flag('rev_roundabout');
    else if (sim.T - P.look.L > 4 && sim.T - P.look.R > 4) {
      sim.revT = (sim.revT || 0) + dt;
      if (sim.revT > 0.8) flag('rev_no_check');
    } else sim.revT = 0;
  } else sim.revT = 0;
  const zone = P.mode === 'line' && ((P.inb && d > 330) || (!P.inb && P.s > CZ1 + 40)) && pb > 150;
  if (zone && sp < 20 && gap > 90) {
    sim.slowT += dt;
    if (sim.slowT > 5) flag('too_slow');
  } else sim.slowT = 0;

  if (gap < 8 && P.v > 12) {
    sim.tailT += dt;
    if (sim.tailT > 1.2) flag('tailgate');
  } else sim.tailT = 0;

  if (P.mode === 'ring') {
    if (sp < 5 && gap > 70) {
      sim.hesT += dt;
      if (sim.hesT > 3) flag('hesitate');
    } else sim.hesT = 0;
    if (P.sig === 'R') {
      const n = tgtN();
      if (n > 1 && P.a > angN(n - 1) + 22) flag('early_signal');
    }
    if (P.a < angN(tgtN()) - 9) {
      sim.once.missed_exit = 0;
      flag('missed_exit');
      sim.lap++;
      if (sim.demo) setSig(null);
    }
  }

  const cd = crossDist(P);
  if (cd != null) {
    const h = P.inb ? 1 : -1;
    if (P.lastCD != null && P.lastCD > 0 && cd <= 0) {
      const bad = sim.peds.find((p) => pedRel(p, P.arm, h) && (p.st === 'c1' || p.st === 'c2' || sim.T - p.t0 > 1.2));
      if (bad) flag('ped_yield');
    }
    if (P.v < 4 && cd > -3 && cd < 70) {
      for (const p of sim.peds) {
        if (!p.rew && pedRel(p, P.arm, h)) {
          p.rew = 1;
          reward('ped_ok', 15);
        }
      }
    }
  }
  P.lastCD = cd;

  for (const o of sim.cars) {
    if (hits(P, o)) {
      flag('collision', { car: o });
      break;
    }
  }
  for (const p of sim.peds) {
    if (p.st === 'walk' || p.st === 'leave' || p.st === 'wait') continue;
    const [x, y] = toWorld(p.arm, p.x, p.d);
    if (circles(P).some((c) => Math.hypot(c[0] - x, c[1] - y) < c[2] + 3)) {
      flag('ped_hit', { ped: p });
      break;
    }
  }

  if (P.lcPending && !P.changing) {
    P.lcPending = false;
    P.lcEnd = sim.T;
  }
  if (P.lcEnd && sim.T - P.lcEnd > 4 && P.mode === 'line' && !P.inb && P.sig) {
    flag('signal_on');
    P.lcEnd = 0;
  }
  if (P.autoCancel && P.mode === 'line') {
    const g = geo(P.arm, false, 'R');
    if (Math.abs(angDiff(P.h, Math.atan2(g.dy, g.dx))) < 0.12) {
      P.sig = null;
      P.autoCancel = false;
    }
  }
  if (P.mode === 'line' && !P.inb && P.s > 440) sim.hooks.finish();
}

let tctx = null;
export function offroad() {
  if (typeof document !== 'undefined' && !tctx) {
    tctx = document.createElement('canvas').getContext('2d');
  }
  if (!tctx || !sim.ROADS.length) return [];
  const bad = [];
  for (const v of allVehicles()) {
    const c = Math.cos(v.h);
    const s = Math.sin(v.h);
    const hl = v.len / 2 - 1.5;
    const hw = v.wid / 2 - 1.5;
    for (const [a, b] of [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw]]) {
      const x = v.x + c * a - s * b;
      const y = v.y + s * a + c * b;
      if (!sim.ROADS.some((r) => tctx.isPointInPath(r, x, y))) {
        bad.push([v.player ? 'P' : v.type, v.mode, Math.round(x), Math.round(y), Math.round(v.a || 0)]);
        break;
      }
    }
  }
  return bad;
}
