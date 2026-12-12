import { $, clamp, rnd, K, kmh, D2R, angDiff } from '../core/utils.js';
import { getLang, tr } from '../core/store.js';
import { audio, speak } from '../core/audio.js';
import { toast } from '../core/fx.js';
import { F } from '../data/faults.js';
import { SPEC, RCFG } from '../data/levels.js';
import { modal, closeModal } from '../ui/modal.js';
import { langToggle } from '../ui/menu.js';
import { sim, allVehicles, COLS, SHIRT } from './state.js';
import { reward, flag } from './examiner.js';
import { circles, hits, setSig, look } from './roundabout.js';

export function mkPath(x, y, h, segs) {
  const pts = [{ x, y, h, s: 0 }];
  let s = 0;
  for (const g of segs) {
    if (g[0] === 'S') {
      const n = Math.max(1, Math.ceil(g[1] / 6));
      for (let i = 0; i < n; i++) {
        x += (Math.cos(h) * g[1]) / n;
        y += (Math.sin(h) * g[1]) / n;
        s += g[1] / n;
        pts.push({ x, y, h, s });
      }
    } else {
      const R = g[1];
      const ang = g[2] * D2R;
      const len = Math.abs(ang) * R;
      const n = Math.max(2, Math.ceil(len / 6));
      const dh = ang / n;
      for (let i = 0; i < n; i++) {
        h += dh / 2;
        x += (Math.cos(h) * len) / n;
        y += (Math.sin(h) * len) / n;
        h += dh / 2;
        s += len / n;
        pts.push({ x, y, h, s });
      }
    }
  }
  return { pts, len: s };
}

export function pAt(pa, s) {
  const pts = pa.pts;
  if (s <= 0) {
    const p = pts[0];
    return { x: p.x + Math.cos(p.h) * s, y: p.y + Math.sin(p.h) * s, h: p.h };
  }
  if (s >= pa.len) {
    const p = pts[pts.length - 1];
    const e = s - pa.len;
    return { x: p.x + Math.cos(p.h) * e, y: p.y + Math.sin(p.h) * e, h: p.h };
  }
  let lo = 0;
  let hi = pts.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (pts[m].s <= s) lo = m;
    else hi = m;
  }
  const a = pts[lo];
  const b = pts[hi];
  const t = (s - a.s) / (b.s - a.s || 1);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, h: a.h + angDiff(b.h, a.h) * t };
}

export function pPos(pa, s, d) {
  const q = pAt(pa, s);
  return [q.x - Math.sin(q.h) * d, q.y + Math.cos(q.h) * d, q.h];
}

export const laneD = (L, s) => {
  const c = sim.RS.sp;
  if (L >= 100) return -(c.M + c.W * (L - 100 + 0.5));
  if (L === -1) {
    if (sim.RS.c.parkBay) return sim.RS.c.parkBay.d;
    const base = c.M + c.W * (c.nS + 0.5);
    const r = sim.RS.c.ramp;
    const e = sim.RS.c.exit;
    if (r && s < r.sEnd + 60) return base + Math.min(240, Math.max(0, r.m0 - s) * 0.45);
    if (e) return base + Math.max(0, s - e.sDiv) * 0.42;
    return base;
  }
  return c.M + c.W * (c.nS - L - 0.5);
};

export const centerAt = (s) => {
  let t = 'dashed';
  for (const x of sim.RS.c.center || []) if (s >= x[0]) t = x[1];
  return t;
};

export function dashedUntil(s) {
  const cs = sim.RS.c.center || [];
  for (const x of cs) if (x[0] > s && x[1] === 'solid') return x[0];
  return sim.RS.path.len;
}

export const rLimit = () => {
  if (sim.P.path !== sim.RS.path) return sim.RS.c.turnLimit || 50;
  let l = 80;
  for (const x of sim.RS.c.limits) if (sim.P.s >= x[0]) l = x[1];
  return l;
};

export function lightPhase(L) {
  return (((sim.T + L.off) % 27) + 27) % 27;
}

export function lightMain(L) {
  const t = lightPhase(L);
  return t < 9 ? 'G' : t < 12 ? 'Y' : 'R';
}

export function lightCross(L) {
  const t = lightPhase(L);
  return t >= 13.8 && t < 21.2 ? 'G' : t >= 21.2 && t < 24.2 ? 'Y' : 'R';
}

export function rBuild() {
  const c = RCFG[sim.LV.id]();
  const sp = SPEC[sim.LV.id];
  const RS = {
    c,
    sp,
    path: mkPath(0, 0, -Math.PI / 2, c.path),
    edgeR: sp.M + sp.nS * sp.W,
    edgeL: sp.M + sp.nO * sp.W,
    lights: [],
    turnL: null,
    turnPath: null,
    wrong: null,
    msgI: 0,
    title: c.msgs[0][1],
    scen: [],
    signs: [],
    onT: 0,
    sameT: 0,
    pedT: 2
  };
  sim.RS = RS;

  for (const l of c.lights || []) {
    const q = pAt(RS.path, l.s);
    const ch = q.h + Math.PI / 2;
    const L = {
      s: l.s,
      off: rnd() * 27,
      turn: !!l.turn,
      C: q,
      cross: mkPath(q.x - 900 * Math.cos(ch), q.y - 900 * Math.sin(ch), ch, [['S', 1800]]),
      cT: rnd() * 2
    };
    RS.lights.push(L);
    if (l.turn) {
      RS.turnL = L;
      const st = pPos(RS.path, l.s - 30, laneD(1, l.s));
      RS.turnPath = mkPath(st[0], st[1], q.h, [['A', 45, -90], ['S', 620]]);
    }
  }

  let prev = null;
  for (const x of c.limits) {
    if (x[1] !== prev) RS.signs.push({ s: x[0] + (x[0] ? 0 : 40), k: 'limit', v: x[1] });
    prev = x[1];
  }
  for (const g of c.signs || []) RS.signs.push({ s: g[0], k: g[1] });
  for (const cs of c.crossings || []) {
    if (!RS.signs.some((g) => g.k === 'cross' && Math.abs(g.s - cs) < 80)) RS.signs.push({ s: cs - 40, k: 'cross' });
  }

  let sd = 7;
  const sr = () => {
    sd = (sd * 16807) % 2147483647;
    return sd / 2147483647;
  };
  const sc = RS.scen;
  const E = Math.max(RS.edgeR, RS.edgeL);
  const nearJ = (s) => RS.lights.some((L) => Math.abs(s - L.s) < 95);
  for (let s = -300; s < RS.path.len + 600; s += sim.LV.id === 'by' ? 110 : 26) {
    for (const sg of [1, -1]) {
      if (sim.LV.id === 'by') {
        if (nearJ(s) || Math.abs(s - c.crossings[0]) < 40) continue;
        const dep = 60 + sr() * 50;
        const w = 86 + sr() * 20;
        const [x, y, h] = pPos(RS.path, s, sg * (E + sp.walk + 10 + dep / 2));
        sc.push({ t: 'bld', x, y, h, w, dep, c: sr(), r: sr() });
        if (sr() < 0.6) {
          const [x2, y2] = pPos(RS.path, s + 55, sg * (E + sp.walk - 6));
          sc.push({ t: 'tree', x: x2, y: y2, r: 8 + sr() * 3, c: 0 });
        }
        continue;
      }
      const vil = c.village && s > c.village[0] && s < c.village[1];
      if (vil) {
        if (sr() < 0.45 && Math.abs(s - (c.crossings || [0])[0]) > 60) {
          const [x, y, h] = pPos(RS.path, s, sg * (E + 40 + sr() * 40));
          sc.push({ t: 'house', x, y, h, w: 34 + sr() * 18, dep: 28 + sr() * 14, c: sr() });
        }
        continue;
      }
      if (sr() < (sim.LV.id === 'motorvei' ? 0.28 : 0.5)) {
        const [x, y] = pPos(RS.path, s, sg * (E + sp.sh + 26 + sr() * (sim.LV.id === 'motorvei' ? 320 : 260)));
        sc.push({ t: 'tree', x, y, r: 10 + sr() * 10, c: Math.floor(sr() * 3) });
      }
    }
  }
  rMini();
}

const RDIM = { car: [26, 13], bus: [54, 15], truck: [62, 16], tractor: [28, 15] };

export function mkVeh(type, path, s, lane, dir, kmhV, extra) {
  const [len, wid] = RDIM[type];
  const v = Object.assign(
    {
      type,
      path,
      s,
      lane,
      dir,
      len,
      wid,
      v: kmhV * K,
      vT: kmhV * K,
      sig: null,
      color:
        type === 'bus'
          ? '#cf6a5b'
          : type === 'truck'
            ? '#e9e4da'
            : type === 'tractor'
              ? '#6f9a5b'
              : COLS[Math.floor(rnd() * COLS.length)]
    },
    extra || {}
  );
  v.off = 0;
  v.d = v.dT = v.d0 != null ? v.d0 : laneD(lane, s);
  const q = pPos(path, s, v.d);
  v.x = q[0];
  v.y = q[1];
  v.h = v.hr = q[2] + (dir < 0 ? Math.PI : 0);
  return v;
}

export function place(v, dt) {
  const q = pPos(v.path, v.s, v.d);
  const dx = q[0] - v.x;
  const dy = q[1] - v.y;
  if (dx * dx + dy * dy > 0.0004) {
    v.h = v.v < 0 ? Math.atan2(-dy, -dx) : Math.atan2(dy, dx);
  }
  v.x = q[0];
  v.y = q[1];
  v.hr += angDiff(v.h, v.hr) * Math.min(1, dt * 10);
}

export function aheadR(v) {
  let g = 999;
  let ob = null;
  const cx = Math.cos(v.h);
  const cy = Math.sin(v.h);
  for (const o of allVehicles()) {
    if (o === v || o.dead) continue;
    if (o.path === v.path && o.dir === v.dir) {
      if (Math.min(Math.abs(o.d - v.d), Math.abs(o.dT - v.d)) > (v.wid + o.wid) / 2 + 3) continue;
      const gg = (o.s - v.s) * v.dir - (v.len + o.len) / 2;
      if (gg > -6 && gg < g) {
        g = gg;
        ob = o;
      }
    } else {
      if (!o.player && !v.player) continue;
      if (v.player && v.path === sim.RS.turnPath && o.path === sim.RS.path && o.dir === -1) continue;
      const rx = o.x - v.x;
      const ry = o.y - v.y;
      const al = rx * cx + ry * cy;
      if (al <= 0 || al > 150) continue;
      const sn = Math.abs(Math.sin(o.h - v.h));
      const ext = (sn * o.len) / 2 + ((1 - sn) * o.wid) / 2;
      if (Math.abs(-rx * cy + ry * cx) < v.wid / 2 + ext + 3) {
        const gg = al - v.len / 2 - ((sn * o.wid) / 2 + ((1 - sn) * o.len) / 2);
        if (gg < g) {
          g = gg;
          ob = o;
        }
      }
    }
  }
  return { g, o: ob };
}

export function lightStop(v) {
  let m = 999;
  for (const L of sim.RS.lights) {
    let stop;
    let st;
    if (v.player && v.path === sim.RS.path && lightMain(L) === 'Y' && L.yP == null) {
      const f = L.s - 45 - (v.s + v.len / 2);
      L.yP = f > (v.v * v.v) / 120 + 4;
    }
    if (lightMain(L) === 'G') L.yP = null;
    if (v.path === sim.RS.path) {
      stop = v.dir > 0 ? L.s - 45 : L.s + 45;
      st = lightMain(L);
    } else if (v.path === L.cross) {
      stop = v.dir > 0 ? 855 : 945;
      st = lightCross(L);
    } else continue;
    const dist = (stop - v.s) * v.dir - v.len / 2;
    const yStop = v.player && v.path === sim.RS.path ? L.yP : dist > (v.v * v.v) / (2 * 60) + 6;
    if (dist > -3 && dist < 200 && (st === 'R' || (st === 'Y' && yStop)) && dist < m) m = dist;
  }
  return m;
}

export function rPedBlock(v) {
  if (v.path !== sim.RS.path) return 999;
  let m = 999;
  for (const p of sim.peds) {
    const on = p.moose ? Math.abs(p.pd) < Math.max(sim.RS.edgeR, sim.RS.edgeL) + 30 : p.st === 'cross' || p.st === 'wait';
    if (!on) continue;
    const near = p.ps - v.dir * (p.moose ? 24 : 16);
    const dist = (near - v.s) * v.dir - v.len / 2;
    if (p.st === 'wait' && (dist < 0 || (v.v > 5 && dist < (v.v * v.v) / 140 + 2))) continue;
    if (dist > -25 && dist < m) m = dist;
  }
  return m;
}

export function rRoadClear(cs) {
  for (const v of allVehicles()) {
    if (v.path !== sim.RS.path) continue;
    const dist = (cs - 16 * v.dir - v.s) * v.dir - v.len / 2;
    if (dist < -10 && dist > -(32 + v.len)) return false;
    if (dist >= -10 && dist < 115 && v.v > 9) return false;
  }
  return true;
}

export function rSpawnPed(cs, side) {
  if (sim.peds.length >= 7) return;
  const E = side > 0 ? sim.RS.edgeR : sim.RS.edgeL;
  sim.peds.push({
    cs,
    ps: cs + (rnd() < 0.5 ? -1 : 1) * (120 + rnd() * 60),
    pd: side * (E + 9),
    side,
    st: 'walk',
    t0: sim.T,
    sp: 12 + rnd() * 4,
    col: SHIRT[Math.floor(rnd() * SHIRT.length)],
    dog: rnd() < 0.2,
    kid: rnd() < 0.2,
    ang: 0
  });
}

export function rPedStep(p, dt) {
  const ox = p.ps;
  const od = p.pd;
  if (p.moose) {
    p.pd -= p.side * p.sp * dt;
    if (-p.side * p.pd > Math.max(sim.RS.edgeR, sim.RS.edgeL) + 70) {
      p.dead = 1;
      if (!p.hit) reward('moose_ok', 15);
    }
  } else if (p.st === 'walk') {
    p.ps += Math.sign(p.cs - p.ps) * p.sp * 0.8 * dt;
    if (Math.abs(p.ps - p.cs) < 1.5) {
      p.ps = p.cs;
      p.st = 'wait';
      p.t0 = sim.T;
    }
  } else if (p.st === 'wait') {
    if (sim.T - p.t0 > 0.9 && rRoadClear(p.cs)) {
      p.st = 'cross';
      p.t0 = sim.T;
    }
  } else if (p.st === 'cross') {
    p.pd -= p.side * p.sp * dt;
    const E = p.side > 0 ? sim.RS.edgeL : sim.RS.edgeR;
    if (-p.side * p.pd >= E + 9) {
      p.st = 'leave';
      p.lv = rnd() < 0.5 ? 1 : -1;
    }
  } else if (p.st === 'leave') {
    p.ps += p.lv * p.sp * 0.8 * dt;
    if (Math.abs(p.ps - p.cs) > 260) p.dead = 1;
  }
  const [a, b] = pPos(sim.RS.path, ox, od);
  const [c, d] = pPos(sim.RS.path, p.ps, p.pd);
  if (a !== c || b !== d) p.ang = Math.atan2(d - b, c - a);
}

export function rSpawn() {
  const c = sim.RS.c;
  const sp = sim.RS.sp;
  const far = sim.LV.id === 'by' ? 1300 : 2300;
  const lane = 100 + Math.floor(rnd() * sp.nO);
  const s = sim.P.s + far;
  if (s > sim.RS.path.len + far) return;
  if (sim.cars.some((o) => o.path === sim.RS.path && o.lane === lane && Math.abs(o.s - s) < 110)) return;
  const type = sim.LV.id === 'motorvei' && rnd() < 0.2 ? 'truck' : sim.LV.id === 'by' && rnd() < 0.12 ? 'bus' : 'car';
  sim.cars.push(mkVeh(type, sim.RS.path, s, lane, -1, c.oncKmh * (type === 'truck' ? 0.85 : 0.93 + rnd() * 0.1)));
}

export function rSpawnSame() {
  let v;
  if (sim.LV.id === 'motorvei') {
    if (rnd() < 0.6) v = mkVeh('car', sim.RS.path, sim.P.s - 650, 1, 1, 110);
    else v = mkVeh(rnd() < 0.35 ? 'truck' : 'car', sim.RS.path, sim.P.s + 1500, 0, 1, 0);
    if (v.type === 'truck') v.v = v.vT = 80 * K;
    else if (v.lane === 0) v.v = v.vT = (90 + rnd() * 8) * K;
  } else {
    const ahead = rnd() < 0.6;
    const s = ahead ? sim.P.s + 700 : sim.P.s - 400;
    const lane = s < 1750 && rnd() < 0.5 ? 0 : 1;
    if (s < 40) return;
    v = mkVeh('car', sim.RS.path, s, lane, 1, 44 + rnd() * 4);
  }
  if (
    sim.cars.some((o) => o.path === v.path && o.dir === 1 && Math.abs(o.d - v.d) < 16 && Math.abs(o.s - v.s) < 120) ||
    Math.abs(v.s - sim.P.s) < 160
  ) {
    return;
  }
  sim.cars.push(v);
}

export function rSpawnCross(L) {
  const dir = rnd() < 0.5 ? 1 : -1;
  const s = dir > 0 ? 40 : 1760;
  if (sim.cars.some((o) => o.path === L.cross && o.dir === dir && Math.abs(o.s - s) < 70)) return;
  sim.cars.push(mkVeh(rnd() < 0.1 ? 'bus' : 'car', L.cross, s, 'x', dir, 44, { d0: dir > 0 ? 15 : -15 }));
}

export function busStep(v) {
  const P0 = sim.P;
  if (v.st === 'park') {
    v.v = 0;
    v.vT = 0;
    if (P0.s > v.s - 250 && P0.s < v.s - 40) {
      v.st = 'sig';
      v.sig = 'L';
      v.t0 = sim.T;
      v.sigGap = v.s - P0.s;
    }
  } else if (v.st === 'sig') {
    v.vT = 0;
    if (
      sim.T - v.t0 > 1.7 &&
      !allVehicles().some(
        (o) =>
          o !== v &&
          o.path === sim.RS.path &&
          o.dir === 1 &&
          Math.abs(o.d - laneD(0, v.s)) < 14 &&
          o.s > v.s - 95 &&
          o.s < v.s + 40
      )
    ) {
      v.st = 'pull';
      v.d0 = null;
    }
  } else if (v.st === 'pull') {
    v.vT = 38 * K;
    if (Math.abs(v.d - laneD(0, v.s)) < 2) {
      v.st = 'go';
      v.sig = null;
    }
  } else v.vT = 40 * K;
  if (v.s > 3150) v.dead = 1;
}

export function aiR(v, dt) {
  if (v.parked) return;
  if (v.bus) busStep(v);
  let tv = v.vT;
  const ld = lightStop(v);
  if (ld < 999) tv = Math.min(tv, Math.max(0, (ld - 3) * 1.3));
  const pb = rPedBlock(v);
  if (pb < 140) tv = Math.min(tv, Math.max(0, (pb - 6) * 1.3));
  const a = aheadR(v);
  for (const L of sim.RS.lights) {
    let bIn;
    let bOut;
    if (v.path === sim.RS.path) {
      bIn = L.s - v.dir * 30;
      bOut = L.s + v.dir * 30;
    } else if (v.path === L.cross) {
      bIn = 900 - v.dir * 30;
      bOut = 900 + v.dir * 30;
    } else continue;
    const f = v.s + (v.dir * v.len) / 2;
    const dIn = (bIn - f) * v.dir;
    if (dIn > 0 && dIn < 45 && a.o && a.o.path === v.path && a.o.dir === v.dir) {
      const rear = a.o.s - (a.o.dir * a.o.len) / 2;
      if ((rear - bOut) * v.dir < v.len + 6) tv = Math.min(tv, Math.max(0, (dIn - 3) * 1.3));
    }
  }
  if (a.o) {
    const same = a.o.path === v.path && a.o.dir === v.dir;
    tv = Math.min(tv, Math.max(0, (same ? a.o.v : 0) + (a.g - (9 + v.v * 0.75)) * 0.9));
  }
  const acc = v.type === 'truck' || v.type === 'bus' ? 14 : 26;
  v.v = Math.max(0, v.v + clamp(tv - v.v, -100 * dt, acc * dt));
  v.s += v.dir * v.v * dt;
  v.dT = v.d0 != null ? v.d0 : laneD(v.lane, v.s);
  if (v.wasD0 && v.d0 == null) v.off = v.d - v.dT;
  v.wasD0 = v.d0 != null;
  v.off -= clamp(v.off, -14 * dt, 14 * dt);
  v.d = v.dT + v.off;
  place(v, dt);
  if (v.path === sim.RS.path && v.dir > 0 && v.lane === 0 && sim.LV.id === 'by' && v.s > 1945 && !v.bus) v.dead = 1;
  if (v.path !== sim.RS.path) {
    if (v.s < 0 || v.s > 1800) v.dead = 1;
  } else if (v.dir < 0 ? v.s < sim.P.s - 1000 : v.s > sim.P.s + 2700 || v.s < sim.P.s - 1300) v.dead = 1;
}

export function rStart(isDemo, silent) {
  const RS = sim.RS;
  const c = RS.c;
  sim.demo = isDemo;
  sim.once = {};
  sim.faults = [];
  sim.slowT = sim.tailT = 0;
  sim.T = 0;
  sim.A = { tv: 0 };
  sim.done = false;
  sim.inp.gas = sim.inp.brake = sim.inp.rev = false;
  sim.RUN = { pts: 0, log: [] };
  RS.msgI = 0;
  RS.wrong = null;
  RS.title = c.msgs[0][1];
  RS.keepT = 0;
  RS.mooseOn = false;
  RS.lightRew = {};
  RS.busRew = false;
  RS.parkedOk = false;
  RS.emergDone = false;
  RS.uturnRev = false;
  for (const L of RS.lights) {
    L.rew = 0;
    L.yP = null;
  }
  sim.P = {
    player: true,
    type: 'car',
    len: 26,
    wid: 13,
    path: RS.path,
    s: 0,
    lane: c.start.lane,
    dir: 1,
    v: c.start.kmh * K,
    sig: null,
    sigT: -99,
    look: { L: -99, R: -99 },
    color: '#7896b0',
    prevS: 0
  };
  sim.P.off = 0;
  sim.P.d = sim.P.dT = laneD(sim.P.lane, 0);
  const q = pPos(RS.path, 0, sim.P.d);
  sim.P.x = q[0];
  sim.P.y = q[1];
  sim.P.h = sim.P.hr = q[2];
  sim.cars = [];
  if (c.parkBay) {
    for (const ps of [c.parkBay.s0 - 42, c.parkBay.s1 + 42]) {
      const pq = pPos(RS.path, ps, c.parkBay.d);
      sim.cars.push({
        type: 'car',
        len: 26,
        wid: 13,
        path: RS.path,
        s: ps,
        d: c.parkBay.d,
        dT: c.parkBay.d,
        lane: -1,
        dir: 1,
        v: 0,
        parked: true,
        x: pq[0],
        y: pq[1],
        h: pq[2],
        hr: pq[2],
        color: ps < c.parkBay.s0 ? '#9fb7a0' : '#d98f7f'
      });
    }
  }
  sim.peds = [];
  if (c.tractor) {
    RS.tractor = mkVeh('tractor', RS.path, c.tractor.s, 0, 1, c.tractor.kmh);
    sim.cars.push(RS.tractor);
  }
  if (c.truck) {
    RS.truck = mkVeh('truck', RS.path, c.truck.s, 0, 1, c.truck.kmh);
    sim.cars.push(RS.truck);
  }
  if (c.busStop) {
    RS.bus = mkVeh('bus', RS.path, c.busStop.s, 0, 1, 0, { bus: 1, st: 'park', d0: laneD(0, 0) + 24 });
    sim.cars.push(RS.bus);
  }
  for (let s = 400; s < 2300; s += 260 + rnd() * 500) {
    const v = mkVeh(
      sim.LV.id === 'motorvei' && rnd() < 0.2 ? 'truck' : 'car',
      RS.path,
      s,
      100 + Math.floor(rnd() * RS.sp.nO),
      -1,
      c.oncKmh * (0.93 + rnd() * 0.1)
    );
    if (s < sim.P.s + 2300) sim.cars.push(v);
  }
  for (let i = 0; i < 300; i++) rWorld(1 / 60, true);
  sim.cam.x = sim.P.x;
  sim.cam.y = sim.P.y;
  sim.cam.a = null;
  const capEl = $('#cap');
  if (capEl) capEl.hidden = !sim.demo;
  sim.A.cap = '';
  const capT = $('#cap-t');
  if (capT) capT.textContent = tr(['Demo: watch how it’s done.', 'Demo: se hvordan det gjøres.']);
  rMini();
  if (sim.hooks.applyStatic) sim.hooks.applyStatic();
  if (silent) return;
  closeModal();
  sim.paused = false;
  audio();
  const instrText = tr(c.instr);
  toast('«' + instrText + '»');
  if (!sim.demo) speak(instrText);
}

export function rWorld(dt, warm) {
  const RS = sim.RS;
  sim.T += dt;
  const c = RS.c;
  RS.onT -= dt;
  if (RS.onT <= 0) {
    rSpawn();
    RS.onT = c.onc[0] + rnd() * c.onc[1];
  }
  if (c.same) {
    RS.sameT -= dt;
    if (RS.sameT <= 0) {
      rSpawnSame();
      RS.sameT = c.same[0] + rnd() * c.same[1];
    }
  }
  if (c.crossRate) {
    for (const L of RS.lights) {
      L.cT -= dt;
      if (L.cT <= 0) {
        rSpawnCross(L);
        L.cT = c.crossRate[0] + rnd() * c.crossRate[1];
      }
    }
  }
  if (c.crossings) {
    RS.pedT -= dt;
    if (RS.pedT <= 0) {
      const cs = c.crossings[Math.floor(rnd() * c.crossings.length)];
      if (cs - sim.P.s > -100 && cs - sim.P.s < 1000) rSpawnPed(cs, rnd() < 0.5 ? 1 : -1);
      RS.pedT = c.pedRate[0] + rnd() * c.pedRate[1];
    }
  }
  for (const v of sim.cars) aiR(v, dt);
  sim.cars = sim.cars.filter((v) => !v.dead);
  for (const p of sim.peds) rPedStep(p, dt);
  sim.peds = sim.peds.filter((p) => !p.dead);
  if (RS.tractor && RS.tractor.s > c.tractor.off) RS.tractor.dead = 1;
  if (warm) return;
  if (c.moose && !RS.mooseOn && sim.P.s > c.moose.s - 300) {
    RS.mooseOn = true;
    sim.peds.push({ moose: true, ps: sim.P.s + 340, pd: RS.edgeR + 60, side: 1, sp: 8, st: 'cross', ang: 0 });
  }
  if (c.crossings && !RS.pedScript && sim.P.s > c.crossings[0] - 520) {
    RS.pedScript = 1;
    rSpawnPed(c.crossings[0], 1);
  }
  rPlayer(dt);
  if (!sim.paused) rEval(dt);
}

export function rPlayer(dt) {
  const P = sim.P;
  let gas = sim.inp.gas;
  let br = sim.inp.brake;
  let rev = !sim.demo && sim.inp.rev;
  if (sim.demo) {
    rAuto();
    gas = P.v < sim.A.tv - 1;
    br = P.v > sim.A.tv + 3 || (sim.A.tv < 1 && P.v > 0);
  }
  P.braking = br;
  const acc = P.v < 70 ? 30 : P.v < 110 ? 22 : 15;
  const brDecel = sim.weather === 'rain' ? -45 : -62;
  if (gas) P.v += acc * dt;
  else if (br) {
    if (P.v > 0) P.v = Math.max(0, P.v + brDecel * dt);
    else if (P.v < 0) P.v = Math.min(0, P.v - brDecel * dt);
  } else if (rev) P.v += (P.v > 0 ? brDecel : -36) * dt;
  else if (P.v > 0) P.v = Math.max(0, P.v - 1.6 * dt);
  else if (P.v < 0) P.v = Math.min(0, P.v + 6 * dt);
  P.v = clamp(P.v, -18 * K, 170);
  P.prevS = P.s;
  P.s = Math.max(-120, P.s + P.v * dt);
  if (P.s === -120 && P.v < 0) P.v = 0;
  if (P.path === sim.RS.path) P.dT = laneD(P.lane, P.s);
  const lr = Math.min(20, 6 + Math.abs(P.v) * 0.12);
  P.off -= clamp(P.off, -lr * dt, lr * dt);
  P.d = P.dT + P.off;
  P.changing = Math.abs(P.off) > 2;
  const r = sim.RS.c.ramp;
  if (r && P.lane === -1 && P.s + P.len / 2 > r.sEnd && P.s < r.sEnd + 200) {
    P.s = r.sEnd - P.len / 2;
    P.v = 0;
    flag('ramp_end');
  }
  const L = sim.RS.turnL;
  if (L && P.turnArmed && P.path === sim.RS.path && P.s >= L.s - 30) {
    rDoTurn();
    P.path = sim.RS.turnPath;
    P.s = P.s - (L.s - 30);
    P.prevS = P.s;
    P.d = P.dT = P.off = 0;
    P.lane = 't';
    P.turnT = sim.T;
  }
  place(P, dt);
}

export function rDoTurn() {
  const L = sim.RS.turnL;
  let bad = false;
  for (const o of sim.cars) {
    if (o.path !== sim.RS.path || o.dir !== -1) continue;
    if (o.s > L.s - 30 && o.s < L.s + 30 && o.v > 1) {
      bad = true;
      break;
    }
    if (o.s >= L.s + 30 && o.s < L.s + 340 && o.v > 3 && (o.s - L.s) / o.v < 2.8) {
      bad = true;
      break;
    }
  }
  if (bad) flag('turn_yield');
  else reward('turn_ok', 15);
}

export function turnClear(m) {
  const L = sim.RS.turnL;
  const g = lightMain(L) === 'G';
  const redLeft = 27 - lightPhase(L);
  const hold = lightMain(L) === 'Y' || (lightMain(L) === 'R' && redLeft > Math.max(5.0, m));
  for (const o of sim.cars) {
    if (o.path !== sim.RS.path || o.dir !== -1) continue;
    if (o.s > L.s - 32 && o.s < L.s + 34) return false;
    if (o.s >= L.s + 34 && o.s < L.s + 460) {
      const atLine = o.v < 2 && o.s - o.len / 2 < L.s + 50 && hold;
      if (atLine) continue;
      const spd = hold ? Math.max(o.v, 0.01) : Math.max(o.v, 25 * K);
      if ((o.s - L.s) / spd < m) return false;
    }
  }
  return true;
}

export function rConflict(lane) {
  const td = laneD(lane, sim.P.s);
  for (const o of allVehicles()) {
    if (o === sim.P || o.path !== sim.RS.path || o.dir !== 1) continue;
    if (Math.abs(o.d - td) > 16 && Math.abs(o.dT - td) > 16) continue;
    const rel = o.s - sim.P.s;
    const rs = Math.max(0, o.v - sim.P.v);
    if (rel > -(34 + rs * 1.3) && rel < 34) return o;
  }
  return null;
}

export function rLane(lane, dir) {
  const P = sim.P;
  const from = P.lane;
  let ok = true;
  if (P.sig !== dir || sim.T - P.sigT < 0.8) {
    flag('lane_no_signal');
    ok = false;
  }
  if (sim.T - P.look[dir] > 3) {
    flag('lane_no_check');
    ok = false;
  }
  if (rConflict(lane)) {
    flag('yield_lane');
    ok = false;
  }
  if (from === -1 && sim.RS.c.ramp && lane === 0) {
    const k = kmh(P.v);
    if (k < 60) flag('slow_merge');
    else if (k < 80) flag('merge_slowish');
    else if (ok) reward('merge_ok', 15);
  } else if (ok) reward('lc_ok', 10);
  P.off = P.d - laneD(lane, P.s);
  P.lane = lane;
  P.lcPending = true;
  P.lcDir = dir;
}

export function oncomingAhead() {
  let b = null;
  for (const v of sim.cars) if (v.dir === -1 && v.path === sim.RS.path && v.s > sim.P.s && (!b || v.s < b.s)) b = v;
  return b;
}

export function rOvertake() {
  const P = sim.P;
  let ok = true;
  if (centerAt(P.s) !== 'dashed') {
    flag('solid_center');
    ok = false;
  }
  if (P.sig !== 'L' || sim.T - P.sigT < 0.8) {
    flag('lane_no_signal');
    ok = false;
  }
  if (sim.T - P.look.L > 3) {
    flag('lane_no_check');
    ok = false;
  }
  const o = oncomingAhead();
  if (o && (o.s - P.s) / (P.v + o.v + 1) < 4.5) {
    flag('unsafe_overtake');
    ok = false;
  }
  let tgt = null;
  for (const v of sim.cars) {
    if (v.dir === 1 && v.path === sim.RS.path && v.lane === 0 && v.s > P.s && v.s - P.s < 260 && (!tgt || v.s < tgt.s)) tgt = v;
  }
  P.ovT = tgt;
  P.ovStart = sim.T;
  P.ovPassed = 0;
  P.ovOk = ok;
  P.off = P.d - laneD(100, P.s);
  P.lane = 100;
  P.lcPending = true;
  P.lcDir = 'L';
}

export function rReturn() {
  const P = sim.P;
  let ok = P.ovOk;
  if (P.sig !== 'R' || sim.T - P.sigT < 0.5) {
    flag('lane_no_signal');
    ok = false;
  }
  if (sim.T - P.look.R > 3) {
    flag('lane_no_check');
    ok = false;
  }
  const t = P.ovT;
  if (t && !t.dead && P.s - P.len / 2 - (t.s + t.len / 2) < 25) {
    flag('cut_in');
    ok = false;
  }
  if (ok && t) reward('overtake_ok', 20);
  P.off = P.d - laneD(0, P.s);
  P.lane = 0;
  P.ovT = null;
  P.lcPending = true;
  P.lcDir = 'R';
}

export function rSteer(dir) {
  const P = sim.P;
  const c = sim.RS.c;
  if (P.path !== sim.RS.path) {
    toast(tr(['Follow the road', 'Følg veien']));
    return;
  }
  if (dir === 'L') {
    const L = sim.RS.turnL;
    if (L && P.lane === 1 && P.s > L.s - 80 && P.s < L.s - 22) {
      if (!P.turnArmed) {
        P.turnArmed = true;
        toast(tr(['Turning left in the middle of the junction', 'Svinger til venstre midt i krysset']));
      }
      return;
    }
    if (P.lane === -1) {
      if (c.ramp && P.s < c.ramp.sEnd) {
        if (P.s < c.ramp.m0) {
          toast(tr(['Solid line — wait for the broken line', 'Heltrukken linje – vent til den blir stiplet']));
          return;
        }
        rLane(0, 'L');
        return;
      }
      if (c.exit && P.s < c.exit.sDiv) {
        rLane(0, 'L');
        return;
      }
      toast(tr(['You have left the motorway', 'Du har forlatt motorveien']));
      return;
    }
    if (P.lane === 100) {
      toast(tr(['Already overtaking', 'Allerede i forbikjøring']));
      return;
    }
    if (P.lane < sim.RS.sp.nS - 1) {
      rLane(P.lane + 1, 'L');
      return;
    }
    if (c.overtake) {
      rOvertake();
      return;
    }
    toast(tr(['No lane to the left', 'Ingen felt til venstre']));
    return;
  }
  if (P.lane === 100) {
    rReturn();
    return;
  }
  if (P.lane > 0) {
    rLane(P.lane - 1, 'R');
    return;
  }
  if (P.lane === 0 && c.exit && P.s >= c.exit.s0 && P.s < c.exit.sDiv) {
    rLane(-1, 'R');
    return;
  }
  if (sim.LV.id === 'parking' && c.parkBay) {
    if (P.lane === -1 && (dir === 'L' || dir === 'R')) {
      P.off = clamp(P.off + (dir === 'L' ? -5 : 5), -10, 10);
      return;
    }
  }
  if (P.lane === 0 && c.parkBay) {
    if (P.s < c.parkBay.s0 - 65 || P.s > c.parkBay.s1 + 20) {
      toast(tr(['Wait until you reach the marked bay', 'Vent til du er ved den oppmerkede luken']));
      return;
    }
    if (P.sig !== 'R' || sim.T - P.sigT < 0.8) flag('lane_no_signal');
    if (sim.T - P.look.R > 3) flag('park_no_check');
    const oldD = P.d;
    P.lane = -1;
    P.dT = c.parkBay.d;
    P.off = oldD - P.dT;
    P.lcEnd = sim.T + 0.8;
    return;
  }
  toast(tr(['No lane to the right', 'Ingen felt til høyre']));
}

export function rEval(dt) {
  const P = sim.P;
  const RS = sim.RS;
  const c = RS.c;
  const kv = kmh(P.v);
  const lim = rLimit();
  const a = aheadR(P);
  const onMain = P.path === RS.path;

  if (kv > lim + 5) {
    RS.spT = (RS.spT || 0) + dt;
    if (RS.spT > 0.8) flag('speeding');
  } else RS.spT = 0;

  if (P.v < -2) {
    if (sim.LV.id === 'motorvei') flag('rev_motorway');
    else if (sim.T - P.look.L > 4 && sim.T - P.look.R > 4) {
      RS.revT = (RS.revT || 0) + dt;
      if (RS.revT > 0.8) flag('rev_no_check');
    } else RS.revT = 0;
  } else RS.revT = 0;

  const wait =
    a.g < 140 ||
    lightStop(P) < 230 ||
    rPedBlock(P) < 230 ||
    (c.parkBay && P.s > c.parkBay.s0 - 130) ||
    P.v < 0 ||
    (RS.turnL && onMain && P.s > RS.turnL.s - 330) ||
    (P.lane === -1 && c.ramp && P.s < c.ramp.sEnd) ||
    (RS.bus && (RS.bus.st === 'sig' || RS.bus.st === 'pull')) ||
    (P.lane === -1 && c.exit);

  if (kv < lim * 0.6 && !wait) {
    sim.slowT += dt;
    if (sim.slowT > 5) flag('too_slow');
  } else sim.slowT = 0;

  if (a.o && a.o.dir === P.dir && a.o.path === P.path && P.v > 25 && a.g < Math.max(8, P.v * 0.55)) {
    sim.tailT += dt;
    if (sim.tailT > 2) flag('tailgate');
  } else sim.tailT = 0;

  while (onMain && RS.msgI < c.msgs.length && P.s >= c.msgs[RS.msgI][0]) {
    const m = c.msgs[RS.msgI];
    RS.title = m[1];
    if (RS.msgI) {
      const mText = tr(m[2]);
      toast('«' + mText + '»');
      if (!sim.demo) speak(mText);
    }
    RS.msgI++;
  }

  if (P.lcPending && !P.changing) {
    P.lcPending = false;
    P.lcEnd = sim.T;
    P.lcSigT = P.sigT;
  }
  if (P.lcEnd && sim.T - P.lcEnd > 4 && P.sig && P.sig === P.lcDir && P.sigT === P.lcSigT && !(RS.turnL && P.s > RS.turnL.s - 330)) {
    flag('signal_on');
    P.lcEnd = 0;
  }
  if (P.path === RS.turnPath && P.sig === 'L' && sim.T - P.turnT > 1.4) P.sig = null;

  if (onMain) {
    const f0 = P.prevS + P.len / 2;
    const f1 = P.s + P.len / 2;
    for (const L of RS.lights) {
      const stop = L.s - 45;
      if (f0 < stop && f1 >= stop) {
        const st = lightMain(L);
        if (st === 'R') flag('red_light');
        else if (st === 'Y' && L.yP) flag('amber');
        if (L.turn) {
          if (P.lane !== 1) flag('turn_lane');
          if (!(P.sig === 'L' && sim.T - P.sigT > 1.5)) flag('turn_signal');
        }
      }
      if (P.v < 3 && lightMain(L) !== 'G' && stop - f1 > -2 && stop - f1 < 45 && !L.rew) {
        L.rew = 1;
        reward('light_ok', 10);
      }
      if (L.turn && !P.turnArmed && P.s > L.s - 20 && !RS.wrong) {
        RS.wrong = 'missed_turn';
        toast(tr(F.missed_turn.t), 'note');
      }
    }
    for (const cs of c.crossings || []) {
      const near = cs - 16;
      if (f0 < near && f1 >= near && sim.peds.some((p) => !p.moose && p.cs === cs && (p.st === 'cross' || (p.st === 'wait' && sim.T - p.t0 > 1.2)))) {
        flag('ped_yield');
      }
      if (P.v < 4 && near - f1 > -3 && near - f1 < 70) {
        for (const p of sim.peds) {
          if (!p.moose && p.cs === cs && !p.rew && (p.st === 'cross' || p.st === 'wait')) {
            p.rew = 1;
            reward('ped_ok', 15);
          }
        }
      }
    }
  }

  for (const p of sim.peds) {
    if (!(p.st === 'cross' || p.moose)) continue;
    const [x, y] = pPos(RS.path, p.ps, p.pd);
    const r = p.moose ? 11 : 3;
    if (circles(P).some((q) => Math.hypot(q[0] - x, q[1] - y) < q[2] + r)) {
      if (p.moose) p.hit = 1;
      flag(p.moose ? 'moose_hit' : 'ped_hit', { ped: p });
      break;
    }
  }

  for (const o of sim.cars) {
    if (!o.dead && hits(P, o)) {
      flag('collision', { car: o });
      break;
    }
  }

  if (sim.LV.id === 'landevei' && P.lane === 100) {
    const t = P.ovT;
    if (t && !t.dead && !P.ovPassed && P.s - P.len / 2 > t.s + t.len / 2) P.ovPassed = sim.T;
    if (centerAt(P.s) === 'solid' && sim.T - P.ovStart > 1) flag('solid_center');
    const since = P.ovPassed || (t && !t.dead ? 0 : P.ovStart);
    if (since && sim.T - since > 3.5) flag('stay_onc');
  }

  if (sim.LV.id === 'motorvei') {
    const e = c.exit;
    if (P.lane === 1 && !P.changing) {
      const free = !sim.cars.some((o) => o.path === RS.path && o.dir === 1 && o.lane === 0 && o.s > P.s - 40 && o.s < P.s + 280);
      RS.keepT = free ? RS.keepT + dt : 0;
      if (RS.keepT > 7) flag('keep_right');
    } else RS.keepT = 0;
    for (const o of sim.cars) {
      if (o.path !== RS.path || o.dir !== 1 || o.lane !== 1) continue;
      const rel = o.s - P.s;
      if (P.lane === 0 && !P.changing && o.rel != null && o.rel > 0 && rel <= 0 && P.v > o.v + 2) flag('pass_right');
      o.rel = rel;
    }
    if (P.lane >= 0 && P.s > e.s0 - 250 && P.s < e.sDiv && kv < 85 && a.g > 120 && !P.changing) flag('brake_main');
    if (P.s > e.sDiv + 5 && P.lane !== -1 && !RS.wrong) {
      RS.wrong = 'wrong_exit';
      toast(tr(F.wrong_exit.t), 'note');
    }
  }

  if (sim.LV.id === 'by') {
    const b = c.busLane;
    const bus = RS.bus;
    if (P.lane === 0 && !P.changing && P.s > b.s0 && P.s < b.s1) {
      RS.blT = (RS.blT || 0) + dt;
      if (RS.blT > 1) flag('bus_lane');
    } else RS.blT = 0;
    if (
      bus &&
      !bus.dead &&
      (bus.st === 'sig' || bus.st === 'pull') &&
      bus.sigGap > 45 &&
      Math.abs(P.d - laneD(0, P.s)) < 12 &&
      P.s + P.len / 2 > bus.s - bus.len / 2 - 2 &&
      P.prevS + P.len / 2 <= bus.s - bus.len / 2 - 2
    ) {
      flag('bus_yield');
    }
    if (bus && bus.st === 'go' && !RS.busRew && P.lane === 0 && bus.s > P.s && bus.s - P.s < 260 && !sim.once.bus_yield) {
      RS.busRew = 1;
      reward('bus_ok', 10);
    }
  }

  if (sim.LV.id === 'parking' && c.parkBay) {
    const bay = c.parkBay;
    if (P.lane === -1 && P.v < 1 && P.s >= bay.s0 && P.s <= bay.s1) {
      RS.parkedOk = true;
      reward('park_ok', 35);
      sim.hooks.finish();
      return;
    }
    if (P.s >= c.end) {
      if (!RS.parkedOk) flag('park_line');
      sim.hooks.finish();
    }
    return;
  }

  if (sim.LV.id === 'uturn' && c.uturnZone) {
    const uz = c.uturnZone;
    if (P.s >= uz.s0 && P.s <= uz.s1 && P.v < -0.8) RS.uturnRev = true;
    if (P.s >= c.end) {
      if (RS.uturnRev) reward('uturn_ok', 30);
      else flag('uturn_no_rev');
      sim.hooks.finish();
    }
    return;
  }

  if (sim.LV.id === 'emergency' && c.emergZone) {
    const ez = c.emergZone;
    if (!RS.emergDone && P.s >= ez.s0 && P.s <= ez.s1 && P.v < 0.8) {
      RS.emergDone = true;
      reward('emerg_ok', 35);
      sim.hooks.finish();
      return;
    }
    if (P.s > ez.s1) {
      if (!RS.emergDone) flag('emerg_slow');
      sim.hooks.finish();
    }
    return;
  }

  const fin =
    sim.LV.id === 'landevei'
      ? P.s >= c.end
      : sim.LV.id === 'motorvei'
        ? (P.lane === -1 && P.s > c.exit.sDiv + 380) || P.s > RS.path.len - 80
        : (P.path === RS.turnPath && P.s > 380) || (onMain && P.s > 3620);
  if (fin) sim.hooks.finish();
}

function cap(m, def) {
  if (sim.A.cap === m) return;
  if (def && sim.T - (sim.A.capT || -9) < 4.2) return;
  if (!def) sim.A.capT = sim.T;
  sim.A.cap = m;
  const el = $('#cap-t');
  if (el) el.textContent = m;
}

function autoMove(dir, doIt) {
  const P = sim.P;
  if (P.sig !== dir) {
    setSig(dir);
    return;
  }
  if (sim.T - P.sigT > 1 && sim.T - P.look[dir] > 3) {
    look(dir);
    return;
  }
  if (sim.T - P.look[dir] > 0.4 && sim.T - P.look[dir] < 2.6 && sim.T - P.sigT > 1) doIt();
}

export function rAuto() {
  const P = sim.P;
  let tv = rLimit() * K * 0.97;
  const a = aheadR(P);
  if (a.o) {
    const same = a.o.path === P.path && a.o.dir === P.dir;
    tv = Math.min(tv, Math.max(0, (same ? a.o.v : 0) + (a.g - (12 + P.v * 0.8)) * 0.9));
  }
  const ld = P.path === sim.RS.path ? lightStop(P) : 999;
  if (ld < 999) {
    tv = Math.min(tv, Math.max(0, (ld - 4) * 1.3));
    if (ld < 160) cap(tr(['Red or amber: stop at the line.', 'Rødt eller gult: stopp ved linjen.']));
  }
  const pb = rPedBlock(P);
  if (pb < 180) {
    tv = Math.min(tv, Math.max(0, (pb - 9) * 1.3));
    cap(tr(['Someone is crossing — slow down and stop.', 'Noen krysser – senk farten og stopp.']));
  }
  tv = (sim.LV.id === 'landevei' ? autoLand : sim.LV.id === 'motorvei' ? autoMway : sim.LV.id === 'parking' ? autoPark : sim.LV.id === 'uturn' ? autoUturn : sim.LV.id === 'emergency' ? autoEmerg : autoCity)(tv);
  sim.A.tv = tv;
}

function autoUturn(tv) {
  const P = sim.P;
  const uz = sim.RS.c.uturnZone;
  if (!uz) return tv;
  if (!sim.RS.uturnRev && P.s >= uz.s0 + 30) {
    look('L');
    look('R');
    if (P.sig !== 'L') setSig('L');
    sim.RS.uturnRev = true;
    tv = 0;
    cap(tr(['Stop, check mirrors, reverse briefly, then drive on.', 'Stopp, sjekk speil, rygg kort og kjør videre.']));
  }
  return tv;
}

function autoEmerg(tv) {
  const P = sim.P;
  const ez = sim.RS.c.emergZone;
  if (!ez) return tv;
  if (P.s >= ez.s0) {
    cap(tr(['STOP! Brake firmly to a standstill.', 'STOPP! Brems bestemt til full stans.']));
    return 0;
  }
  return Math.min(tv, 48 * K);
}

function autoPark(tv) {
  const P = sim.P;
  const bay = sim.RS.c.parkBay;
  if (!bay) return tv;
  if (P.lane === 0) {
    if (P.s > bay.s0 - 95) {
      tv = Math.min(tv, 16 * K);
      cap(tr(['Signal right, check right, then pull into the bay.', 'Blink høyre, sjekk høyre, og sving inn i luken.']));
      if (P.s >= bay.s0 - 45) autoMove('R', () => rSteer('R'));
    }
  } else if (P.lane === -1) {
    const target = (bay.s0 + bay.s1) / 2;
    tv = P.s < target - 8 ? Math.min(tv, 10 * K) : 0;
    cap(tr(['Brake smoothly to a full stop inside the bay.', 'Brems rolig til full stans inne i luken.']));
  }
  return tv;
}

function autoLand(tv) {
  const P = sim.P;
  const t = sim.RS.tractor;
  if (P.lane === 0) {
    if (t && !t.dead && t.s > P.s && t.s - P.s < 200) {
      const o = oncomingAhead();
      const tOn = o ? (o.s - P.s) / (P.v + o.v + 1) : 99;
      const left = dashedUntil(P.s) - P.s;
      if (centerAt(P.s) === 'dashed' && tOn > 8 && left > 700) {
        cap(tr(['Broken line and oncoming far away: signal, check, overtake.', 'Stiplet linje og møtende langt unna: blink, sjekk, kjør forbi.']));
        autoMove('L', () => rSteer('L'));
      } else {
        if (P.sig === 'L' && !P.changing) setSig(null);
        cap(
          centerAt(P.s) === 'solid'
            ? tr(['Solid centre line — stay behind the tractor.', 'Heltrukken midtlinje – bli bak traktoren.'])
            : tr(['Waiting for a long enough gap in oncoming traffic.', 'Venter på en lang nok luke i møtende trafikk.'])
        );
      }
    } else if (P.sig && !P.changing && sim.T - (P.lcEnd || 0) > 0.5) setSig(null);
    if (kmh(P.v) > 40 && rLimit() === 60 && P.s > 3300) cap(tr(['Village: 60 km/h.', 'Tettsted: 60 km/t.']), 1);
  }
  if (P.lane === 100) {
    tv = 80 * K;
    const t2 = P.ovT;
    if (!t2 || t2.dead || P.s - P.len / 2 - (t2.s + t2.len / 2) > 45) {
      cap(tr(['Past it — signal right, check, move back.', 'Forbi – blink høyre, sjekk, tilbake.']));
      autoMove('R', () => rSteer('R'));
    } else if (P.sig === 'L' && !P.changing) setSig(null);
  }
  return tv;
}

function autoMway(tv) {
  const P = sim.P;
  const c = sim.RS.c;
  const e = c.exit;
  tv = Math.min(tv, 103 * K);
  if (P.lane === -1 && P.s < c.ramp.sEnd) {
    tv = 100 * K;
    if (P.s > c.ramp.m0 + 20) {
      const cf = rConflict(0);
      cap(tr(['Signal left, shoulder check, merge into a gap.', 'Blink venstre, skulderblikk, flett inn i en luke.']));
      if (!cf) autoMove('L', () => rSteer('L'));
      else {
        if (P.sig !== 'L') setSig('L');
        tv = Math.min(tv, Math.max(70 * K, cf.v - 15));
      }
    } else cap(tr(['Accelerate on the ramp to motorway speed.', 'Øk farten på rampen til motorveifart.']));
    return tv;
  }
  if (P.lane === -1) {
    tv = Math.min(tv, (P.s > e.sDiv ? 60 : 80) * K);
    if (P.sig && !P.changing && sim.T - (P.lcEnd || 0) > 1) setSig(null);
    cap(tr(['In the exit lane — now you slow down.', 'I avkjøringsfeltet – nå senker du farten.']), 1);
    return tv;
  }
  if (P.s > e.s0 - 650) {
    if (P.lane === 1 && !P.changing) {
      if (!rConflict(0)) autoMove('R', () => rSteer('R'));
    } else if (P.lane === 0 && P.s >= e.s0 + 10 && P.s < e.sDiv - 40) {
      cap(tr(['Signal right, check, move into the exit lane.', 'Blink høyre, sjekk, inn i avkjøringsfeltet.']));
      autoMove('R', () => rSteer('R'));
    } else if (P.sig === 'R' && P.lane === 0 && !P.changing && P.s < e.s0) {
      cap(tr(['Exit lane coming — keep your speed until you are in it.', 'Avkjøringsfeltet kommer – hold farten til du er i det.']), 1);
    }
    return tv;
  }
  const a = aheadR(P);
  if (P.lane === 0 && a.o && a.o.dir === 1 && a.g < 240 && a.o.v < 96 * K) {
    if (!rConflict(1)) {
      cap(tr(['Slower vehicle ahead: signal left, check, overtake.', 'Saktere kjøretøy foran: blink venstre, sjekk, kjør forbi.']));
      autoMove('L', () => rSteer('L'));
    }
  } else if (P.lane === 1 && !P.changing) {
    const slow = sim.cars.some((o) => o.path === sim.RS.path && o.dir === 1 && o.lane === 0 && o.s > P.s - 70 && o.s < P.s + 200 && o.v < 96 * K);
    if (!slow && !rConflict(0)) {
      cap(tr(['Overtaken — back to the right lane.', 'Forbi – tilbake til høyre felt.']));
      autoMove('R', () => rSteer('R'));
    } else if (P.sig === 'L') setSig(null);
  } else if (P.sig && !P.changing && sim.T - (P.lcEnd || 0) > 0.5) setSig(null);
  return tv;
}

function autoCity(tv) {
  const P = sim.P;
  const L = sim.RS.turnL;
  const b = sim.RS.bus;
  if (P.path !== sim.RS.path) {
    cap(tr(['Turned — 30 zone now.', 'Svingt – nå 30-sone.']), 1);
    return Math.min(tv, 28 * K);
  }
  if (b && !b.dead && (b.st === 'sig' || b.st === 'pull') && P.lane === 0 && b.s > P.s) {
    tv = Math.min(tv, Math.max(0, (b.s - b.len / 2 - (P.s + P.len / 2) - 16) * 1.2));
    cap(tr(['The bus is signalling to leave the stop — let it out.', 'Bussen blinker ut fra holdeplassen – slipp den ut.']));
  }
  if (P.lane === 0 && P.s > 1300 && P.s < sim.RS.c.busLane.s0 - 20) {
    const cf = rConflict(1);
    cap(tr(['Bus lane ahead: signal left, check, move left.', 'Kollektivfelt foran: blink venstre, sjekk, bytt felt.']));
    if (!cf) autoMove('L', () => rSteer('L'));
    else {
      if (P.sig !== 'L') setSig('L');
      if (cf.v > P.v - 3 && cf.s < P.s + 10) tv = Math.min(tv, Math.max(20 * K, cf.v - 8));
      tv = Math.min(tv, Math.max(0, (sim.RS.c.busLane.s0 - 40 - (P.s + P.len / 2)) * 1.2));
    }
  } else if (P.lane === 1 && P.sig === 'L' && !P.changing && P.s < L.s - 340 && sim.T - (P.lcEnd || 0) > 0.5) setSig(null);

  if (P.s > L.s - 320 && P.lane === 1 && P.sig !== 'L') {
    setSig('L');
    cap(tr(['Left turn ahead: signal left in good time.', 'Venstresving: blink venstre i god tid.']));
  }
  if (P.s > L.s - 140) tv = Math.min(tv, 30 * K);
  if (P.s + P.len / 2 > L.s - 46 && !P.turnArmed && P.lane === 1) {
    if (turnClear(5.2)) {
      rSteer('L');
      cap(tr(['Oncoming clear — turn left.', 'Fritt for møtende – sving til venstre.']));
    } else {
      tv = Math.min(tv, Math.max(0, (L.s - 32 - P.s) * 1.3));
      cap(tr(['In the junction: give way to oncoming traffic.', 'I krysset: vik for møtende trafikk.']));
    }
  }
  if (P.turnArmed) tv = Math.min(tv, 24 * K);
  return tv;
}

export function rHint() {
  const P = sim.P;
  const RS = sim.RS;
  const c = RS.c;
  const lim = rLimit();
  const onMain = P.path === RS.path;
  if (rPedBlock(P) < 170) return tr(['Pedestrian or animal ahead — stop', 'Gående eller dyr foran – stopp']);
  if (onMain && lightStop(P) < 200) return tr(['Light is red/amber — stop at the line', 'Rødt/gult lys – stopp ved linjen']);
  if (sim.LV.id === 'landevei') {
    const t = RS.tractor;
    if (P.lane === 100) return tr(['Pass, then signal right, check, ▶ back', 'Kjør forbi, blink høyre, sjekk, ▶ tilbake']);
    if (t && !t.dead && t.s > P.s && t.s - P.s < 220) {
      return centerAt(P.s) === 'solid'
        ? tr(['Solid centre line — no overtaking', 'Heltrukken midtlinje – ikke forbikjøring'])
        : tr(['Broken line: overtake only if oncoming is far away', 'Stiplet: kjør forbi bare om møtende er langt unna']);
    }
  }
  if (sim.LV.id === 'motorvei') {
    const e = c.exit;
    if (P.lane === -1 && P.s < c.ramp.sEnd) {
      return P.s < c.ramp.m0 ? tr(['Accelerate to motorway speed', 'Øk til motorveifart']) : tr(['Signal left, check, ◀ into a gap', 'Blink venstre, sjekk, ◀ inn i en luke']);
    }
    if (P.lane === -1) return tr(['Slow down in the exit lane', 'Senk farten i avkjøringsfeltet']);
    if (P.s > e.s0 - 200 && P.s < e.sDiv) return tr(['Signal right, check, ▶ into the exit lane', 'Blink høyre, sjekk, ▶ inn i avkjøringsfeltet']);
    if (P.lane === 1) return tr(['Back to the right lane when clear', 'Tilbake til høyre felt når det er klart']);
  }
  if (sim.LV.id === 'parking' && c.parkBay) {
    if (P.lane === -1) return tr(['Brake to a full stop inside the bay', 'Brems helt ned inne i luken']);
    if (P.s >= c.parkBay.s0 - 65) return tr(['Signal right, check right (D), then ▶ to park', 'Blink høyre, sjekk høyre (D), så ▶ for å parkere']);
    return tr(['Keep max 30 km/h and watch for pedestrians', 'Hold maks 30 km/t og se etter gående']);
  }
  if (sim.LV.id === 'uturn' && c.uturnZone) {
    if (P.s >= c.uturnZone.s0 && P.s <= c.uturnZone.s1 && !RS.uturnRev) {
      return tr(['Stop, check mirrors (A/D), reverse (R), then drive on', 'Stopp, sjekk speil (A/D), rygg (R), og kjør videre']);
    }
    return RS.uturnRev ? tr(['Now drive forward past the zone', 'Kjør nå fremover forbi sonen']) : tr(['Drive to the turning zone', 'Kjør frem til snusonene']);
  }
  if (sim.LV.id === 'emergency' && c.emergZone) {
    return P.s >= c.emergZone.s0
      ? tr(['STOP NOW! Brake firmly!', 'STOPP NÅ! Brems bestemt!'])
      : tr(['Accelerate to 50 km/h and stay ready', 'Øk til 50 km/t og vær klar til å bremse']);
  }
  if (sim.LV.id === 'by') {
    const L = RS.turnL;
    const b = RS.bus;
    if (!onMain) return tr(['30 zone — take it easy', '30-sone – rolig']);
    if (b && (b.st === 'sig' || b.st === 'pull') && P.lane === 0 && b.s > P.s) return tr(['Bus signalling — let it out', 'Bussen blinker – slipp den ut']);
    if (P.lane === 0 && P.s > 1300 && P.s < c.busLane.s1) return tr(['Move to the left lane — bus lane ahead', 'Bytt til venstre felt – kollektivfelt foran']);
    if (P.s > L.s - 330 && P.s + P.len / 2 < L.s - 46) {
      return P.sig === 'L' ? tr(['Left lane, signal on — stop on red', 'Venstre felt, blinklys på – stopp på rødt']) : tr(['Signal left for the turn', 'Blink venstre for svingen']);
    }
    if (P.s + P.len / 2 >= L.s - 46 && !P.turnArmed) return tr(['Give way to oncoming, then ◀ to turn', 'Vik for møtende, så ◀ for å svinge']);
  }
  return tr(['Keep close to', 'Hold rundt']) + ' ' + lim + ' ' + tr(['km/h', 'km/t']);
}

export function rMini() {
  const RS = sim.RS;
  const mini = $('#mini');
  if (!mini) return;
  const pts = RS.path.pts.concat(RS.turnPath ? RS.turnPath.pts : []);
  let x0 = 1e9;
  let x1 = -1e9;
  let y0 = 1e9;
  let y1 = -1e9;
  for (const p of pts) {
    x0 = Math.min(x0, p.x);
    x1 = Math.max(x1, p.x);
    y0 = Math.min(y0, p.y);
    y1 = Math.max(y1, p.y);
  }
  const sc = 84 / Math.max(x1 - x0, y1 - y0, 1);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  RS.mm = { sc, cx, cy };
  const pt = (p) => `${((p.x - cx) * sc).toFixed(1)} ${((p.y - cy) * sc).toFixed(1)}`;
  const line = (pa) => 'M' + pa.pts.filter((p, i) => i % 6 === 0).map(pt).join('L');
  mini.innerHTML = `<path d="${line(RS.path)}" fill="none" stroke="currentColor" stroke-width="9" opacity=".22" stroke-linecap="round" stroke-linejoin="round"/>${!sim.navPromptsOnly && RS.turnPath ? `<path d="${line(RS.turnPath)}" fill="none" stroke="var(--tan)" stroke-width="4" stroke-linecap="round"/>` : ''}${!sim.navPromptsOnly && RS.c.exit ? `<circle cx="${((pAt(RS.path, RS.c.exit.sDiv).x - cx) * sc + 6).toFixed(1)}" cy="${((pAt(RS.path, RS.c.exit.sDiv).y - cy) * sc).toFixed(1)}" r="4" fill="var(--tan)"/>` : ''}<circle id="mdot" r="5" fill="var(--blue)" stroke="currentColor" stroke-width="1.2"/>`;
  $('#t-title').textContent = tr(RS.title);
  const base = sim.demo ? 'Demo' : sim.mode === 'test' ? tr(['Test', 'Prøve']) : tr(['Practice', 'Øving']);
  $('#modep').textContent = sim.tour ? `${tr(['Stage', 'Etappe'])} ${sim.tour.idx + 1}/${sim.tour.stages.length} · ${base}` : base;
  $('#modep').classList.toggle('test', sim.mode === 'test' && !sim.demo);
}

export function rBrief() {
  const LANG = getLang();
  const instrText = tr(sim.RS.c.instr);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
  modal(
    () => `<div class="qtop" style="margin:0 0 6px"><span class="chip" style="margin:0">${LANG === 'no' ? sim.LV.no : sim.LV.en}</span>${langToggle()}</div>
  <div class="say-head"><h2>${tr(['The examiner says', 'Sensor sier'])}</h2>${canSpeak ? `<button type="button" class="say-btn" data-say="${encodeURIComponent(instrText)}">🔊 ${tr(['Listen', 'Lytt'])}</button>` : ''}</div><p style="font-size:17px"><b>«${instrText}»</b></p>
  <div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-mode="practice" aria-pressed="${sim.mode === 'practice'}">${tr(['Practice', 'Øving'])}<small>${tr(['Coach stops you at every fail', 'Lærer stopper deg ved hver feil'])}</small></button><button class="chipb" data-mode="test" aria-pressed="${sim.mode === 'test'}">${tr(['Test (oppkjøring)', 'Prøve (oppkjøring)'])}<small>${tr(['Verdict at the end · ×1.5 XP', 'Dom til slutt · ×1,5 XP'])}</small></button></div>
  <div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-view="pb" aria-pressed="${sim.PB}">${tr(['Picture-book view', 'Bildebok-visning'])}<small>${tr(['Behind the car', 'Bak bilen'])}</small></button><button class="chipb" data-view="map" aria-pressed="${!sim.PB}">${tr(['Map view', 'Kartvisning'])}<small>${tr(['From above', 'Ovenfra'])}</small></button></div>
  <div class="chips" style="grid-template-columns:1fr 1fr 1fr"><button class="chipb" data-wx="clear" aria-pressed="${sim.weather === 'clear'}">${tr(['Clear', 'Klart'])}</button><button class="chipb" data-wx="rain" aria-pressed="${sim.weather === 'rain'}">${tr(['Rain', 'Regn'])}<small>${tr(['Longer braking', 'Lengre bremsestrekning'])}</small></button><button class="chipb" data-wx="dusk" aria-pressed="${sim.weather === 'dusk'}">${tr(['Dusk', 'Skumring'])}</button></div>
  <label class="tog"><input type="checkbox" id="navonly" ${sim.navPromptsOnly ? 'checked' : ''}> ${tr(['Examiner prompts only (hide minimap route)', 'Kun sensor-beskjeder (skjul rute på minikart)'])}</label>
  ${sim.mode === 'practice' ? `<label class="tog"><input type="checkbox" id="hints" ${sim.hints ? 'checked' : ''}> ${tr(['Show coach hints while driving', 'Vis tips mens du kjører'])}</label>` : ''}
  <div class="row"><button class="btn primary" data-m="start">${tr(['Start driving', 'Start kjøringen'])}</button><button class="btn tan" data-m="demo">${tr(['Watch the correct way', 'Se riktig måte'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>
  <details open style="margin-top:14px"><summary style="font-weight:800;cursor:pointer;min-height:40px">${tr(['How to pass this drive', 'Slik består du denne kjøringen'])}</summary><ul class="tips">${sim.RS.c.tips.map((t) => `<li>${tr(t)}</li>`).join('')}</ul></details>
  <p class="keys">${tr(['PC: ↑/W gas · ↓/S/Space brake · ← → lane · Q/E signal · A/D check · V view · M sound · P/Esc pause', 'PC: ↑/W gass · ↓/S/Space brems · ← → felt · Q/E blink · A/D sjekk · V visning · M lyd · P/Esc pause'])}</p>`
  );
}

export function rOff() {
  const bad = [];
  for (const v of allVehicles()) {
    if (v.path !== sim.RS.path) continue;
    const sp = sim.RS.sp;
    const lo = v.d - v.wid / 2;
    const hi = v.d + v.wid / 2;
    let ok = lo >= -sim.RS.edgeL - sp.sh - 0.5 && hi <= sim.RS.edgeR + sp.sh + 0.5;
    if (!ok && (v.lane === -1 || (sim.RS.c.ramp && v.s < sim.RS.c.ramp.sEnd + 20) || (sim.RS.c.exit && v.s > sim.RS.c.exit.s0))) {
      const b = laneD(-1, v.s);
      ok = lo >= Math.min(b - sp.W / 2 - 4, sim.RS.edgeR) - 0.5 && hi <= b + sp.W / 2 + sp.sh + 0.5;
    }
    if (!ok && v.bus) ok = hi <= sim.RS.edgeR + 24.5;
    if (!ok) bad.push([v.player ? 'P' : v.type, v.lane, Math.round(v.s), +v.d.toFixed(1)]);
  }
  return bad;
}
