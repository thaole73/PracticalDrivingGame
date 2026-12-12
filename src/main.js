import { $, $$ } from './core/utils.js';
import { getLang, setLang, tr } from './core/store.js';
import { audio, sfx, stopSpeech } from './core/audio.js';
import { S } from './data/i18n.js';
import { LEVELS } from './data/levels.js';
import { modal, closeModal, getLastModal, bindModalEvents } from './ui/modal.js';
import { renderMenu } from './ui/menu.js';
import { startQuiz, renderQuiz, bindQuizEvents } from './ui/quiz.js';
import { startFam, renderFam, bindFamEvents } from './ui/fam.js';
import { sim } from './sim/state.js';
import { setup, offroad } from './sim/roundabout.js';
import { rBuild, rStart, rSteer, rWorld, rBrief, rMini, rHint, rOff } from './sim/road.js';
import { draw, rDraw } from './sim/renderer.js';
import { miniMap, hud, bindDriveControls } from './sim/hud.js';
import { openLevel, brief, startRun, world, finish, startTour, nextTourStage, tourBrief, rewind } from './sim/runner.js';
import { hideWarmup } from './sim/hud.js';

export function applyStatic() {
  $$('[data-t]').forEach((e) => (e.textContent = tr(S[e.dataset.t])));
  const l = getLang();
  document.documentElement.lang = l === 'no' ? 'nb' : l === 'vi' ? 'vi' : 'en';
}

export function show(id) {
  sim.cur = id;
  $$('.screen').forEach((e) => (e.hidden = e.id !== id));
  window.scrollTo(0, 0);
}

export function go(to) {
  audio();
  if (to === 'menu') {
    sim.tour = null;
    sim.exam = null;
    stopSpeech();
    hideWarmup();
    closeModal();
    show('menu');
    renderMenu();
  } else if (to === 'exam') {
    sim.tour = null;
    sim.exam = { step: 0, fam: null, safety: null };
    sim.mode = 'test';
    startFam(show, { exam: true });
  } else if (to === 'safety' || to === 'theory') {
    sim.tour = null;
    if (to === 'theory') sim.exam = null;
    startQuiz(to, show);
  } else if (to === 'fam') {
    sim.tour = null;
    sim.exam = null;
    startFam(show);
  } else if (to === 'tour') {
    sim.exam = null;
    show('drive');
    startTour();
  } else {
    sim.tour = null;
    sim.exam = null;
    const L = LEVELS.find((l) => l.id === to);
    if (L) {
      show('drive');
      openLevel(L);
    }
  }
}

export function rerender() {
  if (sim.cur === 'menu') renderMenu();
  else if (sim.cur === 'quiz') renderQuiz();
  else if (sim.cur === 'fam') renderFam();
  const lm = getLastModal();
  if (!$('#modal').hidden && lm) modal(lm);
  if (sim.cur === 'drive' && sim.P) miniMap();
}

export function examNext() {
  if (!sim.exam) return;
  sim.exam.step++;
  if (sim.exam.step === 1) {
    startQuiz('safety', show);
  } else if (sim.exam.step >= 2) {
    sim.mode = 'test';
    show('drive');
    startTour();
  }
}

// Wire hooks so modules don't have circular imports
Object.assign(sim.hooks, {
  go,
  show,
  examNext,
  openLevel,
  startRun,
  rewind,
  brief,
  finish,
  renderMenu,
  miniMap,
  nextTourStage,
  tourBrief,
  applyStatic,
  rSteer,
  rBuild,
  rStart,
  rWorld,
  rBrief,
  rMini,
  rHint,
  rDraw
});

document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-daily]');
  if (d) {
    if (d.dataset.dmode === 'test') sim.mode = 'test';
    go(d.dataset.daily);
    return;
  }
  const g = e.target.closest('[data-go]');
  if (g && !g.disabled) {
    go(g.dataset.go);
    return;
  }
  const l = e.target.closest('[data-lang]');
  if (l) {
    setLang(l.dataset.lang);
    applyStatic();
    rerender();
  }
});

document.addEventListener('keydown', (e) => {
  if (sim.cur !== 'menu' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  const mod = $('#modal');
  if (mod && !mod.hidden) return;
  const k = e.key.toLowerCase();
  if (k === 'l') {
    const order = ['en', 'no', 'vi'];
    const next = order[(order.indexOf(getLang()) + 1) % order.length];
    setLang(next);
    applyStatic();
    rerender();
  } else if (k >= '1' && k <= '9') {
    const btn = $$('#menu .route [data-go]:not(:disabled)')[+k - 1];
    if (btn) {
      e.preventDefault();
      btn.click();
    }
  } else if (e.key === 'Enter' && !e.target.closest('button, a, summary')) {
    const heroBtn = $('#menu .hero [data-go]');
    if (heroBtn) {
      e.preventDefault();
      heroBtn.click();
    }
  }
});

bindModalEvents();
bindQuizEvents();
bindFamEvents();
bindDriveControls();

let last = 0;
let lastBlink = null;
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0);
  last = ts;
  if (sim.cur !== 'drive' || !sim.P) return;
  if (!sim.paused) {
    world(dt / 2);
    if (!sim.paused) world(dt / 2);
  }
  hud();
  const b = draw();
  if (!sim.paused && sim.P.sig && b !== lastBlink) sfx('tick');
  lastBlink = b;
}

requestAnimationFrame(frame);
applyStatic();
renderMenu();

if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}

// Simulation inspection & test hook (preserved from original monolith)
window.__sim = {
  offroad,
  rOff,
  load: (id) => {
    const L = LEVELS.find((l) => l.id === id);
    sim.LV = L;
    if (L.kind === 'road') rBuild();
    else setup(L);
  },
  get RS() {
    return sim.RS;
  },
  setup: (L) => setup(LEVELS.find((l) => l.id === L)),
  levels: LEVELS,
  setTask: (n) => (sim.task = n),
  setMode: (m) => (sim.mode = m),
  startRun,
  world,
  get P() {
    return sim.P;
  },
  get faults() {
    return sim.faults;
  },
  get done() {
    return sim.done;
  },
  get run() {
    return sim.RUN;
  },
  get cars() {
    return sim.cars;
  },
  get peds() {
    return sim.peds;
  },
  go,
  setLang: (l) => {
    setLang(l);
    applyStatic();
    rerender();
  }
};
