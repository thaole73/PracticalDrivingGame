import { $ } from '../core/utils.js';
import { store, resetProg, PROG, saveProg, addXP } from '../core/store.js';
import { audio, speak } from '../core/audio.js';
import { LEVELS } from '../data/levels.js';
import { sim } from '../sim/state.js';

let lastModal = null;

export function getLastModal() {
  return lastModal;
}

export function modal(fn) {
  lastModal = fn;
  const sheet = $('#sheet');
  const mod = $('#modal');
  if (!sheet || !mod) return;
  sheet.innerHTML = `<button class="modal-x" type="button" aria-label="Close" data-m="xclose">×</button>` + fn();
  mod.hidden = false;
  const b = $('#sheet .btn.primary');
  if (b) b.focus({ preventScroll: true });
}

export function closeModal() {
  const mod = $('#modal');
  if (mod) mod.hidden = true;
  lastModal = null;
}

export function bindModalEvents() {
  const sheet = $('#sheet');
  if (!sheet) return;
  sheet.addEventListener('click', (e) => {
    const sayBtn = e.target.closest('[data-say]');
    if (sayBtn) {
      audio();
      speak(decodeURIComponent(sayBtn.dataset.say), sayBtn.dataset.saylang || undefined);
      return;
    }
    const rs = e.target.closest('[data-revsit]');
    if (rs) {
      const id = rs.dataset.revsit;
      if (!PROG.reviewedSituations) PROG.reviewedSituations = {};
      if (!PROG.reviewedSituations[id]) {
        PROG.reviewedSituations[id] = 1;
        addXP(5);
        saveProg();
      }
      modal(lastModal);
      sim.hooks.renderMenu();
      return;
    }
    if (e.target.closest('[data-go]')) {
      closeModal();
      return;
    }
    const x = e.target.closest('[data-exit]');
    if (x) {
      sim.task = +x.dataset.exit;
      modal(lastModal);
      return;
    }
    const vw = e.target.closest('[data-view]');
    if (vw) {
      sim.PB = vw.dataset.view === 'pb';
      store.set('pb', sim.PB);
      modal(lastModal);
      return;
    }
    const md = e.target.closest('[data-mode]');
    if (md) {
      sim.mode = md.dataset.mode;
      modal(lastModal);
      return;
    }
    const wx = e.target.closest('[data-wx]');
    if (wx) {
      sim.weather = wx.dataset.wx;
      modal(lastModal);
      return;
    }
    const m = e.target.closest('[data-m]');
    if (!m) return;
    const a = m.dataset.m;
    const h = $('#hints');
    if (h) sim.hints = h.checked;
    const nv = $('#navonly');
    if (nv) sim.navPromptsOnly = nv.checked;
    audio();
    if (a === 'xclose') {
      const alt = $('#sheet [data-m="close"], #sheet [data-m="resume"], #sheet [data-m="keep"]');
      if (alt) alt.click();
      else if (sim.cur === 'drive' && !sim.done) {
        closeModal();
        sim.paused = false;
      } else {
        sim.paused = true;
        sim.hooks.go('menu');
      }
      return;
    }
    if (a === 'close') closeModal();
    else if (a === 'doreset') {
      resetProg();
      closeModal();
      sim.hooks.renderMenu();
    } else if (a === 'start' || a === 'retry') sim.hooks.startRun(false);
    else if (a === 'rewind') sim.hooks.rewind?.();
    else if (a === 'demo') sim.hooks.startRun(true);
    else if (a === 'exam') sim.hooks.go('exam');
    else if (a === 'nextstage') sim.hooks.nextTourStage();
    else if (a === 'brief') {
      if (sim.tour && sim.done) sim.hooks.go('tour');
      else if (sim.tour) sim.hooks.tourBrief();
      else sim.hooks.openLevel(sim.LV);
    }
    else if (a === 'next') {
      const i = LEVELS.indexOf(sim.LV);
      sim.hooks.openLevel(LEVELS[Math.min(i + 1, LEVELS.length - 1)]);
    } else if (a === 'menu') {
      sim.paused = true;
      sim.hooks.go('menu');
    } else if (a === 'keep' || a === 'resume') {
      closeModal();
      sim.paused = false;
    }
  });

  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || sim.cur === 'drive') return;
    const mod = $('#modal');
    if (!mod || mod.hidden) return;
    const closeBtn = $('#sheet [data-m="close"], #sheet [data-m="resume"], #sheet [data-m="keep"]');
    if (closeBtn) {
      e.preventDefault();
      closeBtn.click();
    }
  });
}
