import { $, shuffle } from '../core/utils.js';
import { getLang, tr, store, PROG, saveProg, addXP } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { pop, confetti } from '../core/fx.js';
import { STAR, COCKPIT, ENGINE, POLESTAR_COCKPIT, POLESTAR_ENGINE } from '../data/icons.js';
import { CAR_BRANDS } from '../data/parts.js';
import { sim } from '../sim/state.js';
import { langToggle } from './menu.js';

let FM = { brand: store.get('brand', 'polestar'), view: 'cockpit', mode: 'explore', sel: null, seen: {}, round: [], ri: 0, miss: 0, xp: 0, res: null };

function brandObj() {
  return CAR_BRANDS.find((b) => b.id === FM.brand) || CAR_BRANDS[0];
}

function brandParts() {
  return brandObj().parts;
}

function brandSvg() {
  if (FM.brand === 'polestar') return FM.view === 'cockpit' ? POLESTAR_COCKPIT : POLESTAR_ENGINE;
  return FM.view === 'cockpit' ? COCKPIT : ENGINE;
}

export function startFam(showScreen, opts) {
  const isExam = !!opts?.exam;
  FM = {
    brand: store.get('brand', 'polestar'),
    view: 'cockpit',
    mode: isExam ? 'find' : 'explore',
    sel: null,
    seen: store.get('seen', {}),
    round: [],
    ri: 0,
    miss: 0,
    xp: 0,
    res: null
  };
  if (isExam) newRound();
  showScreen('fam');
  renderFam();
}

function newRound() {
  const all = [];
  const bp = brandParts();
  for (const v of ['cockpit', 'engine']) bp[v].forEach((p, i) => all.push({ v, i }));
  FM.round = shuffle(all).slice(0, 8);
  FM.ri = 0;
  FM.miss = 0;
  FM.xp = 0;
  FM.res = null;
}

export function renderFam() {
  const LANG = getLang();
  const bp = brandParts();
  const parts = bp[FM.view];
  const el = $('#fam');
  const seenKey = (v, i) => `${FM.brand}_${v}${i}`;
  const totalParts = bp.cockpit.length + bp.engine.length;
  const seenCount = ['cockpit', 'engine'].reduce((acc, v) => acc + bp[v].filter((_, i) => FM.seen[seenKey(v, i)]).length, 0);
  const brandTabs = `<div class="tabs" style="margin-bottom:8px">${CAR_BRANDS.map((b) => `<button class="tab" data-brand="${b.id}" aria-pressed="${FM.brand === b.id}">${tr(b.label)}</button>`).join('')}</div>`;
  const tabs = `<div class="tabs"><button class="tab" data-v="cockpit" aria-pressed="${FM.view === 'cockpit'}">${tr(['Cockpit', 'Førerplass'])}</button><button class="tab" data-v="engine" aria-pressed="${FM.view === 'engine'}">${FM.brand === 'polestar' ? tr(['Under the bonnet (Frunk)', 'Under panseret (Frunk)']) : tr(['Under the bonnet', 'Motorrom'])}</button><span style="flex:1"></span><button class="tab" data-mode2="explore" aria-pressed="${FM.mode === 'explore'}">${tr(['Explore', 'Utforsk'])}</button><button class="tab" data-mode2="find" aria-pressed="${FM.mode === 'find'}">${tr(['Find it!', 'Finn den!'])}</button></div>`;
  let info = '';

  if (FM.mode === 'explore') {
    const p = parts[FM.sel];
    info = p
      ? `<span class="kick">${LANG === 'no' ? p.n[0] : p.n[1]}</span><h3>${tr(p.n)}</h3><p>${tr(p.d)}</p><div class="tip"><b>${tr(['On the test', 'På prøven'])}:</b> ${tr(p.tip)}</div>`
      : `<h3>${tr(['Hover or tap a numbered dot', 'Hold over eller trykk på et nummer'])}</h3><p class="why">${tr(['Learn every part, then switch to “Find it!” to be tested.', 'Lær alle delene, og bytt så til «Finn den!» for å bli testet.'])} ${seenCount}/${totalParts} ${tr(['explored', 'utforsket'])}.</p>`;
  } else if (FM.res) {
    const st = FM.miss === 0 ? 3 : FM.miss <= 2 ? 2 : 1;
    if (sim.exam) {
      sim.exam.fam = { miss: FM.miss, xp: FM.xp, pass: FM.miss <= 3 };
      info = `<div style="text-align:center"><span class="chip">${tr(['Exam · Section 1/3 complete', 'Førerprøve · Del 1/3 ferdig'])}</span><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 46)).join('')}</div><h3>${tr(['Car Check', 'Bilkjennskap'])} · ${FM.miss <= 3 ? tr(['Passed', 'Bestått']) : tr(['Needs review', 'Bør øves mer'])}</h3><p>${FM.miss} ${tr(['wrong taps', 'feiltrykk'])} · +${FM.xp} XP</p><div class="row" style="justify-content:center"><button class="btn primary" id="exam-next">${tr(['Section 2: Safety Check →', 'Del 2: Sikkerhetskontroll →'])}</button><button class="btn" data-go="menu">${tr(['Stop Exam / Main Menu', 'Avslutt til meny'])}</button></div></div>`;
    } else {
      info = `<div style="text-align:center"><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 46)).join('')}</div><h3>${tr(['Round complete', 'Runde ferdig'])} · +${FM.xp} XP</h3><p>${FM.miss} ${tr(['wrong taps', 'feiltrykk'])}</p><div class="row" style="justify-content:center"><button class="btn primary" id="fagain">${tr(['Play again', 'Spill igjen'])}</button><button class="btn" data-go="menu">${tr(['Menu', 'Meny'])}</button></div></div>`;
    }
  } else {
    const tg = FM.round[FM.ri];
    info = `<span class="kick">${tr(['The examiner asks', 'Sensor spør'])} · ${FM.ri + 1}/${FM.round.length}</span><div class="findq">${tr(['Show me', 'Vis meg'])}: ${tr(bp[tg.v][tg.i].n)}</div><p class="why">${tr(['Switch view if it’s in the other picture.', 'Bytt bilde hvis den er i det andre.'])} +${FM.xp} XP</p>`;
  }

  el.innerHTML = `<div class="qwrap"><div class="qtop"><button class="btn" data-go="menu">← ${sim.exam ? tr(['Stop Exam / Menu', 'Avslutt / Meny']) : tr(['Menu', 'Meny'])}</button>${langToggle()}</div>${sim.exam ? `<span class="chip">${tr(['Practical Exam · Section 1/3: Car Check', 'Førerprøve · Del 1/3: Bilkjennskap'])}</span>` : ''}<h2>${tr(['Know your car', 'Bli kjent med bilen'])}</h2>${brandTabs}${tabs}<div class="figure">${brandSvg()}${parts.map((p, i) => `<button class="hs ${FM.mode === 'explore' && FM.sel === i ? 'on' : ''} ${FM.mode === 'explore' && FM.seen[seenKey(FM.view, i)] ? 'seen' : ''}" style="left:${p.x / 4}%;top:${p.y / (FM.view === 'cockpit' ? 3.2 : 3)}%" data-hs="${i}" aria-label="${tr(p.n)}">${FM.mode === 'explore' ? i + 1 : ''}</button>`).join('')}<div class="hstip" id="hstip" hidden></div></div><div class="info">${info}</div></div>`;

  const exNext = $('#exam-next');
  if (exNext) exNext.onclick = () => sim.hooks.examNext();

  const fagain = $('#fagain');
  if (fagain) {
    fagain.onclick = () => {
      newRound();
      renderFam();
    };
  }
}

function showTip(h) {
  const tip = $('#hstip');
  if (!tip || FM.mode !== 'explore') return;
  const i = +h.dataset.hs;
  const p = brandParts()[FM.view][i];
  if (!p) return;
  const xPct = p.x / 4;
  const yPct = p.y / (FM.view === 'cockpit' ? 3.2 : 3);
  const clampedX = Math.max(22, Math.min(78, xPct));
  tip.style.left = `${clampedX}%`;
  tip.style.top = `${yPct}%`;
  tip.classList.toggle('below', yPct < 24);
  tip.innerHTML = `<b>${tr(p.n)}</b><span>${tr(p.d)}</span>`;
  tip.hidden = false;
}

function hideTip() {
  const tip = $('#hstip');
  if (tip) tip.hidden = true;
}

export function bindFamEvents() {
  const famEl = $('#fam');
  if (!famEl) return;

  famEl.addEventListener('pointerover', (e) => {
    const h = e.target.closest('[data-hs]');
    if (h) showTip(h);
  });
  famEl.addEventListener('pointerout', (e) => {
    const h = e.target.closest('[data-hs]');
    if (h && !h.contains(e.relatedTarget)) hideTip();
  });
  famEl.addEventListener('focusin', (e) => {
    const h = e.target.closest('[data-hs]');
    if (h) showTip(h);
  });
  famEl.addEventListener('focusout', (e) => {
    const h = e.target.closest('[data-hs]');
    if (h) hideTip();
  });

  famEl.addEventListener('click', (e) => {
    const br = e.target.closest('[data-brand]');
    if (br) {
      FM.brand = br.dataset.brand;
      store.set('brand', FM.brand);
      FM.sel = null;
      if (FM.mode === 'find') newRound();
      renderFam();
      return;
    }
    const t = e.target.closest('[data-v]');
    if (t) {
      FM.view = t.dataset.v;
      FM.sel = null;
      renderFam();
      return;
    }
    const m = e.target.closest('[data-mode2]');
    if (m) {
      FM.mode = m.dataset.mode2;
      FM.sel = null;
      if (FM.mode === 'find') newRound();
      renderFam();
      return;
    }
    const h = e.target.closest('[data-hs]');
    if (!h) return;
    const i = +h.dataset.hs;
    if (FM.mode === 'explore') {
      FM.sel = i;
      const sk = `${FM.brand}_${FM.view}${i}`;
      if (!FM.seen[sk]) {
        FM.seen[sk] = 1;
        store.set('seen', FM.seen);
        addXP(2);
        pop('+2 XP', 'xp');
      }
      sfx('click');
      renderFam();
      return;
    }
    if (FM.res) return;
    const tg = FM.round[FM.ri];
    if (tg.v === FM.view && tg.i === i) {
      h.classList.add('good');
      FM.xp += 10;
      pop('+10 XP', 'xp');
      sfx('good');
      setTimeout(() => {
        FM.ri++;
        if (FM.ri >= FM.round.length) {
          FM.res = 1;
          const st = FM.miss === 0 ? 3 : FM.miss <= 2 ? 2 : 1;
          FM.xp += st * 10;
          addXP(FM.xp);
          PROG.stars.fam = Math.max(PROG.stars.fam || 0, st);
          saveProg();
          if (st === 3) {
            confetti();
            sfx('win');
          }
        }
        renderFam();
      }, 350);
    } else {
      h.classList.add('bad');
      FM.miss++;
      sfx('bad');
      pop('−', 'bad');
    }
  });

  addEventListener('keydown', (e) => {
    if (sim.cur !== 'fam' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const mod = $('#modal');
    if (mod && !mod.hidden) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      const back = $('#fam [data-go="menu"]');
      if (back) {
        e.preventDefault();
        back.click();
      }
    } else if (k === 'b') {
      const nextB = FM.brand === 'polestar' ? 'standard' : 'polestar';
      const tab = $(`#fam [data-brand="${nextB}"]`);
      if (tab) {
        e.preventDefault();
        tab.click();
      }
    } else if (k === 'v') {
      const nextV = FM.view === 'cockpit' ? 'engine' : 'cockpit';
      const tab = $(`#fam [data-v="${nextV}"]`);
      if (tab) {
        e.preventDefault();
        tab.click();
      }
    } else if (k === 'f') {
      const nextM = FM.mode === 'explore' ? 'find' : 'explore';
      const tab = $(`#fam [data-mode2="${nextM}"]`);
      if (tab) {
        e.preventDefault();
        tab.click();
      }
    } else if (k >= '1' && k <= '9') {
      const hs = $(`#fam [data-hs="${+k - 1}"]`);
      if (hs) {
        e.preventDefault();
        hs.click();
      }
    }
  });
}
