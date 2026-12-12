import { $, $$, shuffle } from '../core/utils.js';
import {
  tr,
  PROG,
  saveProg,
  RANKS,
  addXP,
  recordQStat,
  getQWeight,
  touchStreak,
  getDailyDrill,
  completeDailyDrill
} from '../core/store.js';
import { sfx, speak } from '../core/audio.js';
import { pop, confetti } from '../core/fx.js';
import { STAR, SIGN } from '../data/icons.js';
import { SAFETY } from '../data/safety.js';
import { THEORY } from '../data/theory.js';
import { sim } from '../sim/state.js';
import { modal } from './modal.js';
import { langToggle } from './menu.js';

let Q = {};

function weightedSample(bank, kind, count) {
  const pool = bank.map((q) => ({ q, w: getQWeight(kind, q.q[0]) }));
  const picked = [];
  while (picked.length < count && pool.length) {
    const total = pool.reduce((s, item) => s + item.w, 0);
    let r = Math.random() * total;
    let idx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].w;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    picked.push(pool[idx].q);
    pool.splice(idx, 1);
  }
  return picked;
}

export function getWeakQuestions(kind) {
  const bank = kind === 'safety' ? SAFETY : THEORY;
  return bank.filter((q) => {
    const st = PROG.qStats?.[`${kind}:${q.q[0]}`];
    return st && st.miss > 0 && st.miss >= st.ok;
  });
}

function speakNorwegian(text) {
  speak(text, 'no');
}

export function startQuiz(kind, showScreen, opts = {}) {
  const bank = kind === 'safety' ? SAFETY : THEORY;
  const count = kind === 'safety' ? 6 : 8;
  let items;
  if (opts.weakOnly) {
    const weak = getWeakQuestions(kind);
    items = (weak.length ? shuffle(weak) : weightedSample(bank, kind, count)).slice(0, count);
  } else {
    items = weightedSample(bank, kind, count);
  }
  Q = {
    kind,
    weakOnly: !!opts.weakOnly,
    items,
    i: 0,
    ok: 0,
    streak: 0,
    xp: 0,
    sel: null,
    ord: null,
    missed: [],
    dailyBonus: 0
  };
  showScreen('quiz');
  renderQuiz();
}

export function renderQuiz() {
  const el = $('#quiz');
  const bank = Q.kind === 'safety' ? SAFETY : THEORY;
  const title = Q.kind === 'safety' ? ['Safety check', 'Sikkerhetskontroll'] : ['Road rules', 'Trafikkregler'];
  const n = Q.items.length;
  const head = `<div class="qwrap"><div class="qtop"><button class="btn" data-go="menu">← ${sim.exam ? tr(['Stop Exam / Menu', 'Avslutt / Meny']) : tr(['Menu', 'Meny'])}</button><div class="row" style="gap:8px;align-items:center">${!sim.exam ? `<button class="btn" id="qbrowse">${tr(['Browse all', 'Se alle'])} (${bank.length})</button>` : ''}${langToggle()}</div></div>${sim.exam ? `<span class="chip">${tr(['Practical Exam · Section 2/3: Safety Check', 'Førerprøve · Del 2/3: Sikkerhetskontroll'])}</span>` : Q.weakOnly ? `<span class="chip">${tr(['Weak spots drill', 'Øving på svake punkter'])}</span>` : ''}<div class="qtop"><h2 style="margin:0">${tr(title)}</h2><span class="xpc">+${Q.xp} XP</span></div><div class="prog"><i style="width:${(Math.min(n, Q.i + (Q.sel != null ? 1 : 0)) / n) * 100}%"></i></div>`;

  if (Q.i >= n) {
    const pct = Q.ok / n;
    const st = pct >= 0.99 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
    if (!Q.saved) {
      Q.saved = 1;
      Q.bonus = 20 + st * 10;
      Q.up = addXP(Q.xp + Q.bonus);
      PROG.stars[Q.kind] = Math.max(PROG.stars[Q.kind] || 0, st);
      touchStreak();
      const daily = getDailyDrill();
      if (!daily.done && daily.drill.id === Q.kind && ((Q.kind === 'safety' && Q.ok >= 5) || (Q.kind === 'theory' && Q.ok >= 7))) {
        Q.dailyBonus = completeDailyDrill();
      }
      saveProg();
      if (st === 3) {
        confetti();
        sfx('win');
      } else {
        sfx(st ? 'good' : 'lose');
      }
    }
    const missedHTML = Q.missed.length
      ? `<details class="review-box" open><summary>${tr(['Review missed questions', 'Se gjennom feil svar'])} (${Q.missed.length})</summary><ul class="review-list">${Q.missed
          .map(
            (m) =>
              `<li><b>${tr(m.q)}</b><div class="ans-ok">✓ ${tr(m.o[0])}</div><p class="why">${tr(m.w)}</p></li>`
          )
          .join('')}</ul></details>`
      : '';

    if (sim.exam) {
      sim.exam.safety = { ok: Q.ok, n, xp: Q.xp + Q.bonus, pass: pct >= 0.7 };
      el.innerHTML = head + `<div class="qcard" style="text-align:center">${Q.up >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[Q.up][1])}</div>` : ''}<span class="chip">${tr(['Exam · Section 2/3 complete', 'Førerprøve · Del 2/3 ferdig'])}</span><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 52)).join('')}</div><h2>${Q.ok} / ${n} ${tr(['correct', 'riktige'])}</h2><p>+${Q.xp + Q.bonus} XP</p><p class="why">${pct >= 0.7 ? tr(['Safety check passed — time to start the engine and drive.', 'Sikkerhetskontroll bestått – nå starter vi bilen og kjører.']) : tr(['Safety check below 70% — recorded on your exam sheet. Proceed to the driving test.', 'Under 70 % på sikkerhetskontrollen – notert på prøveprotokollen. Gå videre til kjøreprøven.'])}</p>${missedHTML}<div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" id="exam-next">${tr(['Section 3: Driving Test →', 'Del 3: Kjøreprøve →'])}</button><button class="btn" data-go="menu">${tr(['Stop Exam / Main Menu', 'Avslutt til meny'])}</button></div></div></div>`;
      const exNext = $('#exam-next');
      if (exNext) exNext.onclick = () => sim.hooks.examNext();
      return;
    }
    const weakCount = getWeakQuestions(Q.kind).length;
    el.innerHTML = head + `<div class="qcard" style="text-align:center">${Q.up >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[Q.up][1])}</div>` : ''}${Q.dailyBonus ? `<div class="unlock">${tr(['Daily drill complete!', 'Dagens økt fullført!'])} +${Q.dailyBonus} XP</div>` : ''}<span class="chip">${tr(['Finished', 'Ferdig'])}</span><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 52)).join('')}</div><h2>${Q.ok} / ${n} ${tr(['correct', 'riktige'])}</h2><p>+${Q.xp + Q.bonus} XP</p><p class="why">${st === 3 ? tr(['Perfect — that’s how the examiner wants to hear it.', 'Perfekt – akkurat slik sensor vil høre det.']) : tr(['Read the answers out loud a few times and try a new set — spaced repetition prioritizes your weak spots.', 'Les svarene høyt noen ganger og ta en ny runde – repetisjon prioriterer det du synes er vanskelig.'])}</p>${missedHTML}<div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" data-go="${Q.kind}">${tr(['New set', 'Ny runde'])}</button>${weakCount ? `<button class="btn tan" id="qweak">${tr(['Practice weak spots', 'Øv på svake punkter'])} (${weakCount})</button>` : ''}<button class="btn" data-go="menu">${tr(['Menu', 'Meny'])}</button></div></div></div>`;
    const qw = $('#qweak');
    if (qw) qw.onclick = () => startQuiz(Q.kind, (id) => sim.hooks.show?.(id) || ($('#quiz').hidden = false), { weakOnly: true });
    return;
  }

  const q = Q.items[Q.i];
  if (!Q.ord) Q.ord = shuffle([0, 1, 2]);
  const ans = Q.sel != null;
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
  el.innerHTML = head + `<div class="qcard" id="qc"><span class="chip">${tr(q.c)} · ${Q.i + 1}/${n}</span>${Q.streak >= 2 ? `<span class="streak">${Q.streak} ${tr(['in a row', 'på rad'])}</span>` : ''}${q.sign ? `<div class="qsign">${SIGN[q.sign]}</div>` : ''}<h2>${tr(q.q)}</h2><div class="opts">${Q.ord.map((i, k) => `<button class="opt ${ans && i === 0 ? 'right' : ''} ${ans && Q.sel === i && i !== 0 ? 'wrong' : ''}" data-i="${i}" ${ans ? 'disabled' : ''}><span class="k">${'ABC'[k]}</span><span>${tr(q.o[i])}</span></button>`).join('')}</div>
  ${ans ? `<p><b style="color:var(--${Q.sel === 0 ? 'green' : 'red'})">${Q.sel === 0 ? tr(['Correct!', 'Riktig!']) : tr(['Not quite.', 'Ikke helt.'])}</b></p>${q.s ? `<div class="say"><div class="say-head"><b>${tr(['Say this to the examiner (in Norwegian)', 'Si dette til sensor'])}</b>${canSpeak ? `<button type="button" class="say-btn" id="qspeak" aria-label="${tr(['Listen in Norwegian', 'Lytt på norsk'])}">🔊 ${tr(['Listen', 'Lytt'])}</button>` : ''}</div><p lang="nb">«${q.s}»</p></div>` : ''}<p class="why">${tr(q.w)}</p><button class="btn primary" id="qnext">${Q.i + 1 < n ? tr(['Next question', 'Neste spørsmål']) : tr(['See result', 'Se resultat'])}</button>` : ''}</div></div>`;

  if (ans) {
    const spk = $('#qspeak');
    if (spk) spk.onclick = () => speakNorwegian(q.s);
    $('#qnext').focus({ preventScroll: true });
  }
}

export function bindQuizEvents() {
  const quizEl = $('#quiz');
  if (!quizEl) return;
  quizEl.addEventListener('click', (e) => {
    if (e.target.closest('#qbrowse')) {
      openQuestionBank(Q.kind);
      return;
    }
    if (e.target.closest('#qnext')) {
      Q.i++;
      Q.sel = null;
      Q.ord = null;
      renderQuiz();
      return;
    }
    const b = e.target.closest('.opt');
    if (!b || b.disabled) return;
    Q.sel = +b.dataset.i;
    const q = Q.items[Q.i];
    const isOk = Q.sel === 0;
    recordQStat(Q.kind, q.q[0], isOk);
    if (isOk) {
      Q.ok++;
      Q.streak++;
      const g = 10 + (Q.streak >= 3 ? 5 : 0);
      Q.xp += g;
      pop(`+${g} XP${Q.streak >= 3 ? ' · ' + tr(['streak', 'rekke']) : ''}`, 'xp');
      sfx('good');
    } else {
      Q.streak = 0;
      Q.missed.push(q);
      sfx('bad');
    }
    renderQuiz();
    if (!isOk) {
      const c = $('#qc');
      if (c) c.classList.add('shake');
    }
    const fb = $('#qnext');
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  addEventListener('keydown', (e) => {
    if (sim.cur !== 'quiz' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const mod = $('#modal');
    if (mod && !mod.hidden) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      const back = $('#quiz [data-go="menu"]');
      if (back) {
        e.preventDefault();
        back.click();
      }
      return;
    }
    const idx = { a: 0, '1': 0, b: 1, '2': 1, c: 2, '3': 2 }[k];
    if (idx !== undefined) {
      const opt = $$('#quiz .opt')[idx];
      if (opt && !opt.disabled) {
        e.preventDefault();
        opt.click();
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) {
      const next = $('#qnext');
      if (next) {
        e.preventDefault();
        next.click();
      }
    }
  });
}

let QB = { kind: 'theory', status: 'all', cat: 'all', query: '' };

export function openQuestionBank(kind = 'theory') {
  QB = { kind, status: 'all', cat: 'all', query: '' };
  const bank = kind === 'safety' ? SAFETY : THEORY;
  const cats = [...new Set(bank.map((q) => tr(q.c)))];
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const qStatus = (q) => {
    const st = PROG.qStats?.[`${kind}:${q.q[0]}`];
    if (!st) return 'unseen';
    return st.miss > 0 && st.miss >= st.ok ? 'weak' : 'ok';
  };

  const renderList = () => {
    const qText = QB.query.trim().toLowerCase();
    const filtered = bank.filter((q) => {
      if (QB.status !== 'all' && qStatus(q) !== QB.status) return false;
      if (QB.cat !== 'all' && tr(q.c) !== QB.cat) return false;
      if (qText) {
        const hay = `${tr(q.q)} ${tr(q.o[0])} ${tr(q.w)} ${tr(q.c)} ${q.s || ''}`.toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });
    const listEl = $('#qb-list');
    const cntEl = $('#qb-count');
    if (cntEl) cntEl.textContent = `${filtered.length} / ${bank.length}`;
    if (!listEl) return;
    if (!filtered.length) {
      listEl.innerHTML = `<p class="why" style="padding:12px 0">${tr(['No questions match your filter.', 'Ingen spørsmål passer med filteret.'])}</p>`;
      return;
    }
    listEl.innerHTML = filtered
      .map((q, idx) => {
        const st = qStatus(q);
        const badge =
          st === 'unseen'
            ? `<span class="qb-st unseen">${tr(['Unseen', 'Usett'])}</span>`
            : st === 'weak'
              ? `<span class="qb-st weak">${tr(['Needs review', 'Øv mer'])}</span>`
              : `<span class="qb-st ok">${tr(['Mastered', 'Kan denne'])}</span>`;
        return `<article class="qb-item">
          ${q.sign ? `<div class="qsign">${SIGN[q.sign]}</div>` : ''}
          <div class="qb-meta"><span class="chip" style="margin:0">${tr(q.c)}</span>${badge}</div>
          <h4>${idx + 1}. ${tr(q.q)}</h4>
          <div class="ans-ok">✓ ${tr(q.o[0])}</div>
          ${q.s ? `<div class="say" style="margin:6px 0"><div class="say-head"><b>${tr(['Say to examiner', 'Si til sensor'])}</b>${canSpeak ? `<button type="button" class="say-btn" data-qbsay="${encodeURIComponent(q.s)}">🔊 ${tr(['Listen', 'Lytt'])}</button>` : ''}</div><p lang="nb">«${q.s}»</p></div>` : ''}
          <p class="why">${tr(q.w)}</p>
        </article>`;
      })
      .join('');
  };

  modal(
    () => `<span class="chip">${tr(['Question Bank', 'Spørsmålsbank'])} · <span id="qb-count">${bank.length} / ${bank.length}</span></span>
    <h2>${kind === 'safety' ? tr(['All Safety Check Questions', 'Alle sikkerhetskontroll-spørsmål']) : tr(['All Road Rules Questions', 'Alle trafikkregel-spørsmål'])}</h2>
    <div class="qb-controls">
      <input type="search" id="qb-search" class="qb-input" placeholder="${tr(['Search questions, signs, rules…', 'Søk i spørsmål, skilt, regler…'])}" value="${QB.query}">
      <div class="qb-filters">
        <select id="qb-cat" class="qb-select" aria-label="${tr(['Category', 'Kategori'])}">
          <option value="all">${tr(['All categories', 'Alle kategorier'])}</option>
          ${cats.map((c) => `<option value="${c}">${c}</option>`).join('')}
        </select>
        <div class="tabs" style="margin:0">
          <button type="button" class="tab" data-qbst="all" aria-pressed="true">${tr(['All', 'Alle'])}</button>
          <button type="button" class="tab" data-qbst="unseen" aria-pressed="false">${tr(['Unseen', 'Usette'])}</button>
          <button type="button" class="tab" data-qbst="weak" aria-pressed="false">${tr(['Needs review', 'Øv mer'])}</button>
        </div>
      </div>
    </div>
    <div id="qb-list" class="qb-list"></div>
    <div class="row"><button class="btn primary" data-go="${kind}">${tr(['Start Quiz', 'Start quiz'])}</button><button class="btn" data-m="close">${tr(['Close', 'Lukk'])}</button></div>`
  );

  renderList();
  const sheet = $('#sheet');
  if (!sheet) return;
  const srch = $('#qb-search');
  if (srch) {
    srch.addEventListener('input', () => {
      QB.query = srch.value;
      renderList();
    });
  }
  const catSel = $('#qb-cat');
  if (catSel) {
    catSel.addEventListener('change', () => {
      QB.cat = catSel.value;
      renderList();
    });
  }
  const onSheetClick = (e) => {
    const stBtn = e.target.closest('[data-qbst]');
    if (stBtn) {
      QB.status = stBtn.dataset.qbst;
      $$('#sheet [data-qbst]').forEach((b) => b.setAttribute('aria-pressed', String(b === stBtn)));
      renderList();
      return;
    }
    const sayBtn = e.target.closest('[data-qbsay]');
    if (sayBtn) {
      speakNorwegian(decodeURIComponent(sayBtn.dataset.qbsay));
    }
  };
  sheet.addEventListener('click', onSheetClick);
}
