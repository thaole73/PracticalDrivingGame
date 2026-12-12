import { $, $$ , shuffle } from '../core/utils.js';
import { tr, PROG, saveProg, RANKS, addXP } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { pop, confetti } from '../core/fx.js';
import { STAR, SIGN } from '../data/icons.js';
import { SAFETY } from '../data/safety.js';
import { THEORY } from '../data/theory.js';
import { sim } from '../sim/state.js';
import { langToggle } from './menu.js';

let Q = {};

export function startQuiz(kind, showScreen) {
  const bank = kind === 'safety' ? SAFETY : THEORY;
  Q = {
    kind,
    items: shuffle(bank.slice()).slice(0, kind === 'safety' ? 6 : 8),
    i: 0,
    ok: 0,
    streak: 0,
    xp: 0,
    sel: null,
    ord: null
  };
  showScreen('quiz');
  renderQuiz();
}

export function renderQuiz() {
  const el = $('#quiz');
  const title = Q.kind === 'safety' ? ['Safety check', 'Sikkerhetskontroll'] : ['Road rules', 'Trafikkregler'];
  const n = Q.items.length;
  const head = `<div class="qwrap"><div class="qtop"><button class="btn" data-go="menu">← ${sim.exam ? tr(['Stop Exam / Menu', 'Avslutt / Meny']) : tr(['Menu', 'Meny'])}</button>${langToggle()}</div>${sim.exam ? `<span class="chip">${tr(['Practical Exam · Section 2/3: Safety Check', 'Førerprøve · Del 2/3: Sikkerhetskontroll'])}</span>` : ''}<div class="qtop"><h2 style="margin:0">${tr(title)}</h2><span class="xpc">+${Q.xp} XP</span></div><div class="prog"><i style="width:${(Math.min(n, Q.i + (Q.sel != null ? 1 : 0)) / n) * 100}%"></i></div>`;

  if (Q.i >= n) {
    const pct = Q.ok / n;
    const st = pct >= 0.99 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
    if (!Q.saved) {
      Q.saved = 1;
      Q.bonus = 20 + st * 10;
      Q.up = addXP(Q.xp + Q.bonus);
      PROG.stars[Q.kind] = Math.max(PROG.stars[Q.kind] || 0, st);
      saveProg();
      if (st === 3) {
        confetti();
        sfx('win');
      } else {
        sfx(st ? 'good' : 'lose');
      }
    }
    if (sim.exam) {
      sim.exam.safety = { ok: Q.ok, n, xp: Q.xp + Q.bonus, pass: pct >= 0.7 };
      el.innerHTML = head + `<div class="qcard" style="text-align:center">${Q.up >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[Q.up][1])}</div>` : ''}<span class="chip">${tr(['Exam · Section 2/3 complete', 'Førerprøve · Del 2/3 ferdig'])}</span><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 52)).join('')}</div><h2>${Q.ok} / ${n} ${tr(['correct', 'riktige'])}</h2><p>+${Q.xp + Q.bonus} XP</p><p class="why">${pct >= 0.7 ? tr(['Safety check passed — time to start the engine and drive.', 'Sikkerhetskontroll bestått – nå starter vi bilen og kjører.']) : tr(['Safety check below 70% — recorded on your exam sheet. Proceed to the driving test.', 'Under 70 % på sikkerhetskontrollen – notert på prøveprotokollen. Gå videre til kjøreprøven.'])}</p><div class="row" style="justify-content:center"><button class="btn primary" id="exam-next">${tr(['Section 3: Driving Test →', 'Del 3: Kjøreprøve →'])}</button><button class="btn" data-go="menu">${tr(['Stop Exam / Main Menu', 'Avslutt til meny'])}</button></div></div></div>`;
      const exNext = $('#exam-next');
      if (exNext) exNext.onclick = () => sim.hooks.examNext();
      return;
    }
    el.innerHTML = head + `<div class="qcard" style="text-align:center">${Q.up >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[Q.up][1])}</div>` : ''}<span class="chip">${tr(['Finished', 'Ferdig'])}</span><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < st, 52)).join('')}</div><h2>${Q.ok} / ${n} ${tr(['correct', 'riktige'])}</h2><p>+${Q.xp + Q.bonus} XP</p><p class="why">${st === 3 ? tr(['Perfect — that’s how the examiner wants to hear it.', 'Perfekt – akkurat slik sensor vil høre det.']) : tr(['Read the answers out loud a few times and try a new set — the questions are random.', 'Les svarene høyt noen ganger og ta en ny runde – spørsmålene trekkes tilfeldig.'])}</p><div class="row" style="justify-content:center"><button class="btn primary" data-go="${Q.kind}">${tr(['New set', 'Ny runde'])}</button><button class="btn" data-go="menu">${tr(['Menu', 'Meny'])}</button></div></div></div>`;
    return;
  }

  const q = Q.items[Q.i];
  if (!Q.ord) Q.ord = shuffle([0, 1, 2]);
  const ans = Q.sel != null;
  el.innerHTML = head + `<div class="qcard" id="qc"><span class="chip">${tr(q.c)} · ${Q.i + 1}/${n}</span>${Q.streak >= 2 ? `<span class="streak">${Q.streak} ${tr(['in a row', 'på rad'])}</span>` : ''}${q.sign ? `<div class="qsign">${SIGN[q.sign]}</div>` : ''}<h2>${tr(q.q)}</h2><div class="opts">${Q.ord.map((i, k) => `<button class="opt ${ans && i === 0 ? 'right' : ''} ${ans && Q.sel === i && i !== 0 ? 'wrong' : ''}" data-i="${i}" ${ans ? 'disabled' : ''}><span class="k">${'ABC'[k]}</span><span>${tr(q.o[i])}</span></button>`).join('')}</div>
  ${ans ? `<p><b style="color:var(--${Q.sel === 0 ? 'green' : 'red'})">${Q.sel === 0 ? tr(['Correct!', 'Riktig!']) : tr(['Not quite.', 'Ikke helt.'])}</b></p>${q.s ? `<div class="say"><b>${tr(['Say this to the examiner (in Norwegian)', 'Si dette til sensor'])}</b><p lang="nb">«${q.s}»</p></div>` : ''}<p class="why">${tr(q.w)}</p><button class="btn primary" id="qnext">${Q.i + 1 < n ? tr(['Next question', 'Neste spørsmål']) : tr(['See result', 'Se resultat'])}</button>` : ''}</div></div>`;

  if (ans) $('#qnext').focus({ preventScroll: true });
}

export function bindQuizEvents() {
  const quizEl = $('#quiz');
  if (!quizEl) return;
  quizEl.addEventListener('click', (e) => {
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
    if (Q.sel === 0) {
      Q.ok++;
      Q.streak++;
      const g = 10 + (Q.streak >= 3 ? 5 : 0);
      Q.xp += g;
      pop(`+${g} XP${Q.streak >= 3 ? ' · ' + tr(['streak', 'rekke']) : ''}`, 'xp');
      sfx('good');
    } else {
      Q.streak = 0;
      sfx('bad');
    }
    renderQuiz();
    if (Q.sel !== 0) {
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
