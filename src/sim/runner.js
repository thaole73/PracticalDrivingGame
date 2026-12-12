import { $, rnd, uniq, K, CW } from '../core/utils.js';
import { getLang, tr, PROG, saveProg, RANKS, addXP } from '../core/store.js';
import { audio, sfx } from '../core/audio.js';
import { toast, confetti } from '../core/fx.js';
import { STAR } from '../data/icons.js';
import { F, REW } from '../data/faults.js';
import { LEVELS, TOUR_STAGES } from '../data/levels.js';
import { modal, closeModal } from '../ui/modal.js';
import { langToggle } from '../ui/menu.js';
import { sim } from './state.js';
import { reward, flag } from './examiner.js';
import {
  setup,
  geo,
  armN,
  laneReq,
  arrowOf,
  tgtN,
  spawn,
  spawnPed,
  aiStep,
  pedStep,
  playerStep,
  evalTick
} from './roundabout.js';
import { rBuild, rStart, rWorld, rBrief } from './road.js';
import { miniMap } from './hud.js';

export function brief() {
  if (sim.LV.kind === 'road') {
    rBrief();
    return;
  }
  const LANG = getLang();
  modal(() => {
    const m = sim.ARMS.length;
    const req = laneReq(0, armN(sim.task));
    const two = sim.LV.lanes === 2;
    const tips = [];
    if (two) {
      tips.push(
        req === 'R'
          ? ['Right lane on the approach.', 'Høyre felt inn mot rundkjøringen.']
          : req === 'L'
            ? ['Move to the left lane early: signal, check left (eye), then ◀.', 'Bytt til venstre felt tidlig: blink, sjekk venstre (øyet), så ◀.']
            : ['Right lane preferred (left allowed).', 'Høyre felt anbefales (venstre er lov).']
      );
    }
    tips.push(['Give way to everyone already in the roundabout — look left.', 'Vik for alle som er i rundkjøringen – se til venstre.']);
    tips.push(
      sim.task === 1
        ? ['1st exit: signal right before you enter, keep it on.', '1. avkjøring: blink til høyre før du kjører inn, og behold det.']
        : ['Signal right when level with the exit before yours — not on entry.', 'Blink til høyre på høyde med avkjøringen før din – ikke ved innkjøring.']
    );
    if (req === 'L') {
      tips.push(['Before your exit: signal right, check right, ▶ to the outer lane, then ▶ to exit.', 'Før avkjøringen: blink høyre, sjekk høyre, ▶ til ytre felt, så ▶ for å kjøre ut.']);
    }
    tips.push(['Pedestrian crossings (gangfelt) on every arm — stop for anyone on or waiting at them.', 'Gangfelt på hver arm – stopp for alle som går eller venter.']);
    if (sim.LV.bikes) tips.push(['Cyclists ride in the outer lane — keep your distance, no squeezing past.', 'Syklister kjører i ytre felt – hold avstand, ikke press deg forbi.']);
    tips.push(['After the exit, get back up to about 50 km/h.', 'Etter avkjøringen: opp mot 50 km/t igjen.']);

    const ord = (n) => (LANG === 'no' ? n + '.' : ['', '1st', '2nd', '3rd', '4th'][n]);
    return `<div class="qtop" style="margin:0 0 6px"><span class="chip" style="margin:0">${LANG === 'no' ? sim.LV.no : sim.LV.en} · ${two ? tr(['two lanes', 'to felt']) : tr(['one lane', 'ett felt'])}</span>${langToggle()}</div>
  <h2>${tr(['The examiner says', 'Sensor sier'])}</h2><p style="font-size:17px"><b lang="nb">«I rundkjøringen skal du ta ${sim.task}. avkjøring mot ${sim.LV.names[armN(sim.task)]}.»</b>${LANG === 'en' ? `<br><span class="why">${tr(['Take the', 'Ta'])} ${ord(sim.task)} exit towards ${sim.LV.names[armN(sim.task)]}.</span>` : ''}</p>
  <div class="chips">${Array.from({ length: m - 1 }, (_, i) => i + 1).map((n) => `<button class="chipb" data-exit="${n}" aria-pressed="${n === sim.task}">${ord(n)} ${tr(['exit', 'avkjøring'])}<small>${sim.LV.names[armN(n)]} ${arrowOf(n)}</small></button>`).join('')}</div>
  <div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-mode="practice" aria-pressed="${sim.mode === 'practice'}">${tr(['Practice', 'Øving'])}<small>${tr(['Coach stops you at every fail', 'Lærer stopper deg ved hver feil'])}</small></button><button class="chipb" data-mode="test" aria-pressed="${sim.mode === 'test'}">${tr(['Test (oppkjøring)', 'Prøve (oppkjøring)'])}<small>${tr(['Verdict at the end · ×1.5 XP', 'Dom til slutt · ×1,5 XP'])}</small></button></div>
  <div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-view="pb" aria-pressed="${sim.PB}">${tr(['Picture-book view', 'Bildebok-visning'])}<small>${tr(['Behind the car', 'Bak bilen'])}</small></button><button class="chipb" data-view="map" aria-pressed="${!sim.PB}">${tr(['Map view', 'Kartvisning'])}<small>${tr(['From above', 'Ovenfra'])}</small></button></div>
  ${sim.mode === 'practice' ? `<label class="tog"><input type="checkbox" id="hints" ${sim.hints ? 'checked' : ''}> ${tr(['Show coach hints while driving', 'Vis tips mens du kjører'])}</label>` : ''}
  <div class="row"><button class="btn primary" data-m="start">${tr(['Start driving', 'Start kjøringen'])}</button><button class="btn tan" data-m="demo">${tr(['Watch the correct way', 'Se riktig måte'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>
  <details open style="margin-top:14px"><summary style="font-weight:800;cursor:pointer;min-height:40px">${tr(['How to pass this exit', 'Slik består du denne avkjøringen'])}</summary><ul class="tips">${tips.map((t) => `<li>${tr(t)}</li>`).join('')}</ul></details>
  <p class="keys">${tr(['PC: ↑/W gas · ↓/S/Space brake · ← → lane/exit · Q/E signal · A/D check · V view · M sound · P/Esc pause', 'PC: ↑/W gass · ↓/S/Space brems · ← → felt/ut · Q/E blink · A/D sjekk · V visning · M lyd · P/Esc pause'])}</p>`;
  });
}

export function openLevel(L) {
  if (L.kind === 'road') {
    sim.LV = L;
    rBuild();
    sim.paused = true;
    sim.demo = false;
    rStart(false, true);
    rBrief();
    return;
  }
  setup(L);
  if (sim.task > sim.ARMS.length - 1) sim.task = 1;
  sim.paused = true;
  sim.demo = false;
  startRun(false, true);
  brief();
}

function loadTourStage(idx, showModal) {
  const st = sim.tour.stages[idx];
  const L = LEVELS.find((l) => l.id === st.levelId);
  sim.tour.idx = idx;
  sim.task = st.task;
  sim.LV = L;
  if (L.kind === 'road') {
    rBuild();
    sim.paused = true;
    rStart(false, true);
  } else {
    setup(L);
    sim.paused = true;
    startRun(false, true);
  }
  if (showModal) tourBrief();
}

export function tourBrief() {
  const st = sim.tour.stages[sim.tour.idx];
  const isExam = !!sim.exam;
  if (isExam) sim.mode = 'test';
  modal(
    () => `<div class="qtop" style="margin:0 0 6px"><span class="chip" style="margin:0">${isExam ? tr(['Practical Exam · Section 3/3: Driving Test', 'Førerprøve · Del 3/3: Kjøreprøve']) : tr(['Full practice route', 'Lang øvingsrute'])} · ${sim.tour.stages.length} ${tr(['stages', 'etapper'])}</span>${langToggle()}</div>
  <h2>${isExam ? tr(['Practical driving test', 'Praktisk kjøreprøve']) : tr(['Combined oppkjøring session', 'Sammenhengende øvingsøkt'])}</h2>
  <p>${tr(['Drive all roundabouts (different exits & double lanes), city centre, country road and motorway in one continuous session.', 'Kjør alle rundkjøringer (ulike avkjøringer og to felt), bykjøring, landevei og motorvei i én sammenhengende økt.'])}</p>
  <ol class="tips" style="margin:8px 0 12px">${sim.tour.stages.map((s, i) => `<li style="${i === sim.tour.idx ? 'font-weight:800;color:var(--ink)' : ''}">${tr(s.title)}</li>`).join('')}</ol>
  ${isExam ? '' : `<div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-mode="practice" aria-pressed="${sim.mode === 'practice'}">${tr(['Practice', 'Øving'])}<small>${tr(['Coach stops you at every fail', 'Lærer stopper deg ved hver feil'])}</small></button><button class="chipb" data-mode="test" aria-pressed="${sim.mode === 'test'}">${tr(['Test (oppkjøring)', 'Prøve (oppkjøring)'])}<small>${tr(['Verdict at the end · ×1.5 XP', 'Dom til slutt · ×1,5 XP'])}</small></button></div>`}
  <div class="chips" style="grid-template-columns:1fr 1fr"><button class="chipb" data-view="pb" aria-pressed="${sim.PB}">${tr(['Picture-book view', 'Bildebok-visning'])}<small>${tr(['Behind the car', 'Bak bilen'])}</small></button><button class="chipb" data-view="map" aria-pressed="${!sim.PB}">${tr(['Map view', 'Kartvisning'])}<small>${tr(['From above', 'Ovenfra'])}</small></button></div>
  ${!isExam && sim.mode === 'practice' ? `<label class="tog"><input type="checkbox" id="hints" ${sim.hints ? 'checked' : ''}> ${tr(['Show coach hints while driving', 'Vis tips mens du kjører'])}</label>` : ''}
  <div class="row"><button class="btn primary" data-m="start">${isExam ? tr(['Start driving test', 'Start kjøreprøve']) : `${tr(['Start stage', 'Start etappe'])} ${sim.tour.idx + 1} · ${tr(st.title).split(' · ')[0]}`}</button>${isExam ? '' : `<button class="btn tan" data-m="demo">${tr(['Watch demo', 'Se demo'])}</button>`}<button class="btn" data-m="menu">${isExam ? tr(['Stop Exam / Main Menu', 'Avslutt til meny']) : tr(['Main Menu', 'Hovedmeny'])}</button></div>
  <p class="keys">${tr(['PC: ↑/W gas · ↓/S/Space brake · ← → lane/exit · Q/E signal · A/D check · V view · M sound · P/Esc pause', 'PC: ↑/W gass · ↓/S/Space brems · ← → felt/ut · Q/E blink · A/D sjekk · V visning · M lyd · P/Esc pause'])}</p>`
  );
}

export function startTour() {
  sim.tour = { stages: TOUR_STAGES, idx: 0, pts: 0, faults: [], log: [] };
  loadTourStage(0, true);
}

export function nextTourStage() {
  if (!sim.tour) return;
  const wasDemo = sim.demo;
  const nextIdx = sim.tour.idx + 1;
  if (nextIdx >= sim.tour.stages.length) return;
  loadTourStage(nextIdx, false);
  startRun(wasDemo, false);
}

export function startRun(isDemo, silent) {
  if (sim.LV.kind === 'road') return rStart(isDemo, silent);
  sim.demo = isDemo;
  sim.lap = 0;
  sim.once = {};
  sim.faults = [];
  sim.slowT = sim.hesT = sim.tailT = 0;
  sim.T = 0;
  sim.A = { tv: 0 };
  sim.done = false;
  sim.RUN = { pts: 0, log: [] };
  const g = geo(0, true, 'R');
  sim.P = {
    player: true,
    type: 'car',
    len: 26,
    wid: 13,
    edge: 0,
    x: g.ox,
    y: 1000,
    h: -Math.PI / 2,
    hr: -Math.PI / 2,
    v: 40 * K,
    mode: 'line',
    arm: 0,
    inb: true,
    lane: 'R',
    sig: null,
    sigT: -99,
    look: { L: -99, R: -99 },
    a: 0,
    r: 0,
    rT: 0,
    color: '#7896b0',
    s: -1000,
    lastCD: null
  };
  sim.cars = [];
  sim.peds = [];
  sim.spawnT = 0;
  sim.pedT = 1;
  for (let i = 0; i < 900; i++) world(1 / 60, true);
  sim.cam.x = sim.P.x;
  sim.cam.y = sim.P.y - 60;
  const capEl = $('#cap');
  if (capEl) capEl.hidden = !sim.demo;
  sim.A.cap = '';
  const capT = $('#cap-t');
  if (capT) capT.textContent = tr(['Demo: watch how it’s done.', 'Demo: se hvordan det gjøres.']);
  miniMap();
  if (sim.hooks.applyStatic) sim.hooks.applyStatic();
  if (silent) return;
  closeModal();
  sim.paused = false;
  audio();
  toast(`«${sim.task}. avkjøring mot ${sim.LV.names[armN(sim.task)]}»`);
}

export function world(dt, warm) {
  if (sim.LV.kind === 'road') return rWorld(dt, warm);
  sim.T += dt;
  sim.spawnT -= dt;
  if (sim.spawnT <= 0) {
    spawn();
    sim.spawnT = (1.4 + rnd() * 1.7) / sim.LV.traffic;
  }
  sim.pedT -= dt;
  if (sim.pedT <= 0) {
    spawnPed();
    sim.pedT = (5 + rnd() * 6) / Math.max(0.1, sim.LV.peds);
  }
  for (const v of sim.cars) aiStep(v, dt);
  sim.cars = sim.cars.filter((v) => !(v.mode === 'line' && !v.inb && v.s > 950));
  for (const p of sim.peds) pedStep(p, dt);
  sim.peds = sim.peds.filter((p) => !p.dead);
  if (warm) return;
  if (!sim.P.scripted && sim.P.mode === 'line' && sim.P.inb && Math.hypot(sim.P.x, sim.P.y) < 560) {
    sim.P.scripted = 1;
    if (rnd() < sim.LV.pedScript) spawnPed(armN(tgtN()), -1, CW + 170);
  }
  playerStep(dt);
  if (!sim.paused) evalTick(dt);
}

export function finish(crash) {
  if (sim.done) return;
  if (!crash) {
    if (sim.LV.kind === 'road') {
      if (sim.RS.wrong) flag(sim.RS.wrong);
    } else if (sim.P.exitArm !== armN(sim.task)) flag('wrong_exit');
    reward('finish', 20);
  }
  sim.done = true;
  sim.paused = true;
  sim.inp.gas = sim.inp.brake = false;
  const fails = uniq(sim.faults.filter((f) => F[f].sev === 'fail'));
  const notes = uniq(sim.faults.filter((f) => F[f].sev === 'note'));
  const pass = !fails.length;
  const stars = pass ? (notes.length === 0 ? 3 : notes.length <= 2 ? 2 : 1) : 0;

  if (sim.demo) {
    if (sim.tour && sim.tour.idx + 1 < sim.tour.stages.length) {
      const nxt = sim.tour.stages[sim.tour.idx + 1];
      modal(
        () =>
          `<span class="sev ok">${tr(['Stage demo complete', 'Etappedemo ferdig'])} (${sim.tour.idx + 1}/${sim.tour.stages.length})</span><h2>${tr(sim.tour.stages[sim.tour.idx].title)}</h2><p>${tr(['Next stage', 'Neste etappe'])}: <b>${tr(nxt.title)}</b></p><div class="row"><button class="btn primary" data-m="nextstage">${tr(['Next stage demo', 'Neste etappedemo'])}</button><button class="btn tan" data-m="start">${tr(['Drive this stage myself', 'Kjør denne etappen selv'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>`
      );
      return;
    }
    modal(
      () =>
        `<span class="sev ok">${tr(['Demo complete', 'Demo ferdig'])}</span><h2>${tr(['That’s the correct way', 'Slik gjør du det riktig'])}</h2><p>${tr(['Lane chosen early, give-way respected, signal at the exit before yours, stopped for pedestrians, back up to speed.', 'Felt valgt tidlig, vikeplikt overholdt, blinket ved avkjøringen før, stoppet for gående og opp i fart igjen.'])}</p><div class="row"><button class="btn primary" data-m="start">${tr(['Now you drive it', 'Nå kjører du'])}</button><button class="btn" data-m="brief">${tr(['Choose another exit', 'Velg en annen avkjøring'])}</button></div>`
    );
    return;
  }

  if (sim.tour) {
    sim.tour.pts += sim.RUN.pts;
    sim.tour.faults.push(...sim.faults);
    sim.tour.log.push({ id: `stage_${sim.tour.idx}`, title: sim.tour.stages[sim.tour.idx].title, pts: sim.RUN.pts, fails: fails.length });

    if (!crash && sim.tour.idx + 1 < sim.tour.stages.length) {
      const nxt = sim.tour.stages[sim.tour.idx + 1];
      sfx(pass ? 'good' : 'lose');
      modal(
        () => `<span class="sev ${pass ? 'ok' : 'fail'}">${tr(['Stage', 'Etappe'])} ${sim.tour.idx + 1}/${sim.tour.stages.length} · ${pass ? tr(['Clean', 'Bestått']) : tr(['Faults', 'Feil'])}</span>
        <h2>${tr(sim.tour.stages[sim.tour.idx].title)}</h2>
        <div class="total"><span>${tr(['Stage points', 'Etappepoeng'])}</span><span>${sim.RUN.pts}</span></div>
        <p class="why">${tr(['Total so far', 'Totalt hittil'])}: <b>${sim.tour.pts}</b> ${tr(['pts', 'poeng'])} · ${tr(['Next', 'Neste'])}: <b>${tr(nxt.title)}</b></p>
        <div class="row"><button class="btn primary" data-m="nextstage">${tr(['Continue to next stage', 'Fortsett til neste etappe'])}</button><button class="btn" data-m="retry">${tr(['Retry stage', 'Prøv etappen på nytt'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>`
      );
      return;
    }

    const allFails = uniq(sim.tour.faults.filter((f) => F[f].sev === 'fail'));
    const allNotes = uniq(sim.tour.faults.filter((f) => F[f].sev === 'note'));
    const tourPass = !crash && !allFails.length;
    const tourStars = tourPass ? (allNotes.length <= 1 ? 3 : allNotes.length <= 4 ? 2 : 1) : 0;
    const tourXp = Math.round(Math.max(0, sim.tour.pts) * (sim.mode === 'test' ? 1.5 : 1)) + tourStars * 25 + (crash ? 0 : 50);
    PROG.stars.tour = Math.max(PROG.stars.tour || 0, tourStars);
    PROG.best.tour = Math.max(PROG.best.tour || 0, sim.tour.pts);
    const upT = addXP(tourXp);
    sfx(tourPass ? 'win' : 'lose');
    if (tourPass) confetti();
    const stageLog = sim.tour.log.slice();
    const totalPts = sim.tour.pts;

    if (sim.exam) {
      const fam = sim.exam.fam || { miss: 0, xp: 0, pass: true };
      const saf = sim.exam.safety || { ok: 0, n: 6, xp: 0, pass: true };
      const examPass = fam.pass && saf.pass && tourPass;
      if (examPass) PROG.stars.exam = 3;
      else PROG.stars.exam = Math.max(PROG.stars.exam || 0, tourPass ? 2 : 1);
      saveProg();
      modal(
        () => `${upT >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[upT][1])}</div>` : ''}<span class="sev ${examPass ? 'ok' : 'fail'}">${examPass ? tr(['Practical Exam Passed · Bestått', 'Førerprøve bestått']) : tr(['Not Passed · Ikke bestått', 'Ikke bestått'])}</span>
        <h2>${tr(['Complete Practical Exam Report', 'Fullstendig førerprøve-rapport'])}</h2>
        <div class="bigstars">${[0, 1, 2].map((i) => STAR(i < (examPass ? 3 : tourStars), 52)).join('')}</div>
        <ul class="ledger">
          <li><span>1. ${tr(['Car check', 'Bilkjennskap'])} (${fam.miss} ${tr(['wrong', 'feil'])})</span><span class="p ${fam.pass ? 'g' : 'b'}">${fam.pass ? tr(['Passed', 'Bestått']) : tr(['Failed', 'Ikke bestått'])}</span></li>
          <li><span>2. ${tr(['Safety check', 'Sikkerhetskontroll'])} (${saf.ok}/${saf.n})</span><span class="p ${saf.pass ? 'g' : 'b'}">${saf.pass ? tr(['Passed', 'Bestått']) : tr(['Failed', 'Ikke bestått'])}</span></li>
          <li><span>3. ${tr(['Driving test', 'Kjøreprøve'])} (${stageLog.length} ${tr(['stages', 'etapper'])})</span><span class="p ${tourPass ? 'g' : 'b'}">${tourPass ? tr(['Passed', 'Bestått']) : tr(['Failed', 'Ikke bestått'])}</span></li>
        </ul>
        <div class="total"><span>${tr(['Driving points', 'Kjørepoeng'])}</span><span>${totalPts}</span></div>
        <p class="why">+${tourXp + fam.xp + saf.xp} ${tr(['total XP earned', 'XP totalt'])}</p>
        <div class="row"><button class="btn primary" data-m="exam">${tr(['Retake Full Exam', 'Ta prøven på nytt'])}</button><button class="btn" data-m="menu">${tr(['Main Menu', 'Hovedmeny'])}</button></div>`
      );
      return;
    }

    modal(
      () => `${upT >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[upT][1])}</div>` : ''}<span class="sev ${tourPass ? 'ok' : 'fail'}">${tourPass ? tr(['Full route passed · Bestått', 'Lang rute bestått']) : tr(['Not passed · Ikke bestått', 'Ikke bestått'])}</span>
      <h2>${tr(['Full route assessment', 'Samlet vurdering'])}</h2><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < tourStars, 52)).join('')}</div>
      <ul class="ledger">${stageLog.map((e) => `<li><span>${tr(e.title)}</span><span class="p ${e.fails ? 'b' : 'g'}">${e.pts}</span></li>`).join('')}</ul>
      <div class="total"><span>${tr(['Total points', 'Totale poeng'])}</span><span>${totalPts}</span></div><p class="why">+${tourXp} XP${sim.mode === 'test' ? ' (×1.5)' : ''} · ${tr(['Best', 'Beste'])}: ${PROG.best.tour}</p>
      <div class="row"><button class="btn primary" data-m="brief">${tr(['Drive full route again', 'Kjør hele ruten igjen'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>`
    );
    return;
  }

  const xpg = Math.round(Math.max(0, sim.RUN.pts) * (sim.mode === 'test' ? 1.5 : 1)) + stars * 15;
  const prev = PROG.stars[sim.LV.id] || 0;
  PROG.stars[sim.LV.id] = Math.max(prev, stars);
  PROG.best[sim.LV.id] = Math.max(PROG.best[sim.LV.id] || 0, sim.RUN.pts);
  const up = addXP(xpg);
  const li = LEVELS.indexOf(sim.LV);
  const nextL = LEVELS[li + 1];
  const unlocked = !!nextL;
  sfx(pass ? 'win' : 'lose');
  if (pass) confetti();
  const log = sim.RUN.log.slice();

  modal(
    () => `${up >= 0 ? `<div class="rankup">${tr(['New rank', 'Ny rang'])}: ${tr(RANKS[up][1])}</div>` : ''}<span class="sev ${pass ? 'ok' : 'fail'}">${pass ? tr(['Passed · Bestått', 'Bestått']) : tr(['Not passed · Ikke bestått', 'Ikke bestått'])}</span>
   <h2>${tr(['Examiner’s assessment', 'Sensors vurdering'])}</h2><div class="bigstars">${[0, 1, 2].map((i) => STAR(i < stars, 52)).join('')}</div>
   <ul class="ledger">${log.map((e) => `<li><span>${tr(REW[e.id] || F[e.id].t)}</span><span class="p ${e.pts > 0 ? 'g' : 'b'}">${e.pts > 0 ? '+' : ''}${e.pts}</span></li>`).join('')}</ul>
   <div class="total"><span>${tr(['Points', 'Poeng'])}</span><span>${sim.RUN.pts}</span></div><p class="why">+${xpg} XP${sim.mode === 'test' ? ' (×1.5)' : ''} · ${tr(['Best', 'Beste'])}: ${PROG.best[sim.LV.id]}</p>
   ${fails.length ? `<p class="why">${tr(['Any fail-level fault means “ikke bestått”, however many points you earn — just like the real test.', 'Én alvorlig feil gir «ikke bestått», uansett poeng – akkurat som på ekte.'])}</p>` : ''}
   <div class="row">${unlocked ? `<button class="btn primary" data-m="next">${tr(['Next level', 'Neste nivå'])}</button>` : ''}<button class="btn ${unlocked ? '' : 'primary'}" data-m="retry">${tr(['Drive again', 'Kjør igjen'])}</button>${fails.length ? `<button class="btn tan" data-m="demo">${tr(['Watch the correct way', 'Se riktig måte'])}</button>` : ''}<button class="btn" data-m="brief">${sim.LV.kind === 'road' ? tr(['Options', 'Valg']) : tr(['Another exit', 'Annen avkjøring'])}</button><button class="btn" data-m="menu">${tr(['Menu', 'Meny'])}</button></div>`
  );
}
