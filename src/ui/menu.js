import { $, $$ } from '../core/utils.js';
import { getLang, tr, PROG, RANKS, rankOf, topFaults, getDailyDrill, getExamReadiness, exportProgJSON, importProgJSON } from '../core/store.js';
import { F } from '../data/faults.js';
import { SITUATIONS } from '../data/situations.js';
import { SAFETY } from '../data/safety.js';
import { THEORY } from '../data/theory.js';
import { ICON, LOCK, HERO, BADGE, LOGO, starsHTML } from '../data/icons.js';
import { LEVELS } from '../data/levels.js';
import { modal } from './modal.js';
import { openQuestionBank } from './quiz.js';

export const langToggle = () => {
  const LANG = getLang();
  return `<div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${LANG === 'en'}">EN</button><button data-lang="no" aria-pressed="${LANG === 'no'}">NO</button><button data-lang="vi" aria-pressed="${LANG === 'vi'}">VI</button></div>`;
};

let menuCat = 'all';

const STOPS = () => [
  {
    id: 'fam',
    no: 'Bli kjent med bilen',
    en: 'Know your car',
    d: ['Explore the cockpit and engine bay, then find each part against the examiner.', 'Utforsk førerplassen og motorrommet, og finn delene sensor spør etter.'],
    ic: 'wheel'
  },
  {
    id: 'safety',
    no: 'Sikkerhetskontroll',
    en: 'Safety check',
    d: ['Questions like the examiner asks before you drive — and the answer to say out loud.', 'Spørsmål som sensor stiller før kjøringen – og svaret du sier høyt.'],
    ic: 'check'
  },
  {
    id: 'theory',
    no: 'Trafikkregler',
    en: 'Road rules',
    d: ['Signs, priority, limits, pedestrians and cyclists — with explanations.', 'Skilt, vikeplikt, fartsgrenser, gående og syklister – med forklaringer.'],
    ic: 'book'
  },
  ...LEVELS.map((L) => ({ id: L.id, no: L.no, en: L.en, d: L.d, ic: L.ic || 'round', level: L })),
  {
    id: 'tour',
    no: 'Lang øvingsøkt (alle etapper)',
    en: 'Full practice route (7 stages)',
    d: [
      'Combine all roundabouts (different exits & double lanes), city centre, country road and motorway in one longer session.',
      'Kombiner alle rundkjøringer (ulike avkjøringer og to felt), bykjøring, landevei og motorvei i én lengre økt.'
    ],
    ic: 'mway'
  },
  {
    id: 'exam',
    no: 'Full førerprøve (oppkjøring)',
    en: 'Full practical exam (start to finish)',
    d: [
      'Simulate the complete Norwegian Class B practical test from start to end: 1) Car check, 2) Safety check, 3) 7-stage driving test in exam mode.',
      'Simuler hele den praktiske førerprøven fra start til slutt: 1) Bilkjennskap, 2) Sikkerhetskontroll, 3) 7-etappers kjøreprøve i eksamensmodus.'
    ],
    ic: 'check'
  }
];

const locked = (s) => !!s.soon;

export function renderMenu() {
  const LANG = getLang();
  const ri = rankOf(PROG.xp);
  const lo = RANKS[ri][0];
  const nx = RANKS[ri + 1];
  const hi = nx ? nx[0] : lo;
  const pct = nx ? ((PROG.xp - lo) / (hi - lo)) * 100 : 100;
  const st = STOPS();
  const real = st.filter((s) => !s.soon);
  const tot = real.reduce((a, s) => a + (PROG.stars[s.id] || 0), 0);
  const here = real.find((s) => !locked(s) && !(PROG.stars[s.id] > 0));
  const NC = ['#a7c4cf', '#e3ad62', '#d98f7f', '#c3cca7'];
  const lvl = here || real[3];
  const daily = getDailyDrill();
  const streakCount = PROG.streak?.count || 0;
  const faults = topFaults(3).filter(([id]) => F[id]);
  const readiness = getExamReadiness(LEVELS.map((l) => l.id), SAFETY.length, THEORY.length);
  const faultLevel = (id) => {
    if (id.startsWith('park_')) return 'parking';
    if (['bus_lane', 'bus_yield', 'red_light', 'turn_signal', 'turn_yield', 'missed_turn'].includes(id)) return 'by';
    if (['merge_yield', 'merge_slow', 'pass_right', 'wrong_lane_mway', 'missed_exit'].includes(id)) return 'motorvei';
    if (['overtake_solid', 'overtake_oncoming', 'cut_in', 'moose_hit'].includes(id)) return 'landevei';
    return 'r2';
  };

  const catOf = (s) => {
    if (['fam', 'safety', 'theory'].includes(s.id)) return 'prep';
    if (['tour', 'exam'].includes(s.id)) return 'exam';
    if (s.level?.kind === 'road') return 'road';
    return 'round';
  };
  const filteredSt = menuCat === 'all' ? st : st.filter((s) => catOf(s) === menuCat);
  const cats = [
    ['all', ['All', 'Alle']],
    ['prep', ['Prep & Theory', 'Forberedelse & teori']],
    ['round', ['Roundabouts', 'Rundkjøringer']],
    ['road', ['Roads & Parking', 'Vei & parkering']],
    ['exam', ['Exam', 'Prøve']]
  ];

  const qbIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v17H6.5A2.5 2.5 0 0 0 4 22z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H19" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const routeIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 18H13a3 3 0 0 0 3-3V8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const sitIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5m0 3v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  $('#menu').innerHTML = `<header class="topbar"><div class="brand">${LOGO}<span>Oppkjøring</span></div>${langToggle()}</header>
  <section class="band"><div class="hero"><div>
   <h1>${tr(['Pass your oppkjøring', 'Klar for oppkjøring'])}</h1>
   <p class="lede">${tr(['Practise the Norwegian class B driving test: know the car, nail the safety check, learn the rules — then drive roundabouts full of cars, cyclists and pedestrians while the examiner scores you.', 'Øv til førerprøven for klasse B: bli kjent med bilen, mestre sikkerhetskontrollen, lær reglene – og kjør rundkjøringer med biler, syklister og gående mens sensor gir deg poeng.'])}</p>
   <div class="rank">${BADGE(ri)}<div style="flex:1"><span class="kick">${tr(['Your rank', 'Din rang'])}</span><b>${tr(RANKS[ri][1])}</b><div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><small>${PROG.xp} XP${nx ? ` · ${hi - PROG.xp} ${tr(['to', 'til'])} ${tr(nx[1])}` : ''} · ${tot}/${real.length * 3} ${tr(['stars', 'stjerner'])}${streakCount ? ` · 🔥 ${streakCount} ${tr(['day streak', 'dager på rad'])}` : ''}</small></div></div>
   <div class="row hero-actions"><button class="btn primary" data-go="${lvl.id}">${here ? tr(['Continue', 'Fortsett']) + ': ' + tr([here.en, here.no]) : tr(['Drive', 'Kjør'])}</button><button class="btn tan" data-go="exam">${tr(['Full Practical Exam', 'Full førerprøve'])}</button></div>
   <div class="row hero-subactions"><button class="btn sub" data-browse="theory">${qbIcon}<span>${tr(['Question Bank', 'Spørsmålsbank'])}</span></button><button class="btn sub" id="customb">${routeIcon}<span>${tr(['Custom Route', 'Egen rute'])}</span></button><button class="btn sub" id="sitb">${sitIcon}<span>${SITUATIONS.length} ${tr(['High-Pressure Situations', 'krevende situasjoner'])} (${Object.keys(PROG.reviewedSituations || {}).length}/${SITUATIONS.length})</span></button></div>
  </div>${HERO}</div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
   <div class="ready-card">
    <div class="dash-head"><span class="chip" style="margin:0">${tr(['Exam Readiness', 'Klar for prøve'])}</span><b>${readiness.overall}%</b></div>
    <div class="bar"><i style="width:${readiness.overall}%"></i></div>
    <div class="ready-grid">
      <div class="ready-pill"><b>${readiness.car}%</b><span>${tr(['Car Check', 'Bilkjennskap'])}</span></div>
      <div class="ready-pill"><b>${readiness.safety}%</b><span>${tr(['Safety', 'Sikkerhet'])}</span></div>
      <div class="ready-pill"><b>${readiness.theory}%</b><span>${tr(['Rules', 'Regler'])}</span></div>
      <div class="ready-pill"><b>${readiness.driving}%</b><span>${tr(['Driving', 'Kjøring'])}</span></div>
    </div>
   </div>
   <div class="dash-grid">
    <div class="dash-card ${daily.done ? 'done' : ''}">
      <div class="dash-head"><span class="chip" style="margin:0">${tr(['Daily Drill', 'Dagens økt'])} · +40 XP</span>${streakCount ? `<span class="streak">🔥 ${streakCount}</span>` : ''}</div>
      <h3>${tr(daily.drill.title)}</h3>
      <p class="why">${tr(daily.drill.desc)}</p>
      ${daily.done ? `<span class="sev ok">✓ ${tr(['Completed today', 'Fullført i dag'])}</span>` : `<button class="btn primary" data-daily="${daily.drill.go}" data-dmode="${daily.drill.mode}">${tr(['Start Daily Drill', 'Start dagens økt'])}</button>`}
    </div>
    <div class="dash-card">
      <div class="dash-head"><span class="chip" style="margin:0">${tr(['Focus Areas', 'Fokusområder'])}</span></div>
      <h3>${tr(['Your top habits to fix', 'Vanlige feil å øve på'])}</h3>
      ${
        faults.length
          ? `<ul class="focus-list">${faults
              .map(
                ([id, cnt]) =>
                  `<li><span><b>${tr(F[id].t)}</b> <small class="why">(${cnt}×)</small></span><button class="linkb" data-go="${faultLevel(id)}">${tr(['Practice', 'Øv'])} →</button></li>`
              )
              .join('')}</ul>`
          : `<p class="why">${tr(['No driving faults recorded yet. Complete a drive to track your weak spots.', 'Ingen kjørefeil registrert ennå. Fullfør en kjøretur for å se hva du bør øve på.'])}</p>`
      }
    </div>
   </div>
  <h2>${tr(['Your route to the licence', 'Veien til førerkortet'])}</h2>
  <div class="tabs" style="margin:10px 0 4px">${cats.map(([id, lbl]) => `<button class="tab" data-mcat="${id}" aria-pressed="${menuCat === id}">${tr(lbl)}</button>`).join('')}</div>
  <ol class="route">${filteredSt.map((s, i) => {
    const n = PROG.stars[s.id] || 0;
    const lk = locked(s);
    const num = st.indexOf(s) + 1;
    return `<li class="stop ${lk ? (s.soon ? 'soonx' : 'locked') : ''} ${s === here ? 'here' : ''}"><span class="node" style="--c:${NC[i % 4]}">${lk && !s.soon ? LOCK : n === 3 ? '✓' : num}</span><div class="scard" style="position:relative">${s === here ? `<span class="you">${tr(['You are here', 'Du er her'])}</span>` : ''}<div class="shead">${ICON[s.ic]}<div><span class="kick">${LANG === 'no' ? s.en : s.no}</span><h3>${tr([s.en, s.no])}</h3></div></div><p>${tr(s.d)}</p><div class="sfoot">${s.soon ? `<span class="soon">${tr(['Coming next', 'Kommer snart'])}</span>` : `${starsHTML(n)}<div class="row" style="gap:8px">${s.id === 'safety' || s.id === 'theory' ? `<button class="btn" data-browse="${s.id}">${tr(['Review all', 'Se alle'])} (${s.id === 'safety' ? SAFETY.length : THEORY.length})</button>` : ''}<button class="btn ${lk ? '' : 'primary'}" data-go="${s.id}" ${lk ? 'disabled' : ''}>${lk ? tr(['Locked', 'Låst']) : n ? tr(['Play again', 'Spill igjen']) : 'Start'}</button></div>`}</div></div></li>`;
  }).join('')}</ol>
  <details class="arch"><summary>${tr(['How it’s built', 'Slik er det laget'])}</summary><ul>
   <li>${tr(['<b>Modular web app.</b> HTML/CSS for menus and quizzes, Canvas 2D for driving, Web Audio for sounds. Progress is saved in this browser.', '<b>Modulær nettapp.</b> HTML/CSS for menyer og quiz, Canvas 2D for kjøring, Web Audio for lyd. Fremgang lagres i denne nettleseren.'])}</li>
   <li>${tr(['<b>Content as data.</b> Safety, theory and car-part banks plus fault rules are bilingual arrays — add a question without touching the engine.', '<b>Innhold som data.</b> Spørsmål, bildeler og feilregler er tospråklige lister – legg til et spørsmål uten å røre motoren.'])}</li>
   <li>${tr(['<b>Level data.</b> Each roundabout is a config: number of arms and their angles, one or two lanes, traffic, pedestrian and cyclist density.', '<b>Nivådata.</b> Hver rundkjøring er en konfigurasjon: antall armer og vinkler, ett eller to felt, trafikk, gående og syklister.'])}</li>
   <li>${tr(['<b>Road users.</b> Cars, buses and cyclists give way, keep gaps and signal; pedestrians wait at the kerb, use the refuge island and only step out when it’s safe.', '<b>Trafikanter.</b> Biler, busser og syklister viker, holder avstand og blinker; gående venter på fortauskanten, bruker trafikkøya og går når det er trygt.'])}</li>
   <li>${tr(['<b>Examiner engine.</b> Rules run every tick and at events (entry, lane change, exit, crossing). Good actions score points; faults cost points; a fail-level fault means “ikke bestått”.', '<b>Sensor-motor.</b> Regler sjekkes hele tiden og ved hendelser (innkjøring, feltskifte, utkjøring, gangfelt). Riktige valg gir poeng, feil koster poeng, og en alvorlig feil gir «ikke bestått».'])}</li>
   <li>${tr(['<b>Road engine.</b> Country road, city and motorway run on a second engine: a road centreline with lanes, ramps, junctions, traffic lights, crossings and a bus stop as data.', '<b>Veimotor.</b> Landevei, by og motorvei bruker en egen motor: en veilinje med felt, ramper, kryss, lyskryss, gangfelt og holdeplass som data.'])}</li>
   <li>${tr(['<b>Two cameras.</b> Picture-book view tilts the map in 3D behind an illustrated car; map view shows it from above.', '<b>To kameraer.</b> Bildebok-visning vipper kartet i 3D bak en tegnet bil; kartvisning viser det ovenfra.'])}</li></ul></details>
  <div class="row" style="gap:8px;margin-top:8px"><button class="linkb" id="backupb">${tr(['Export / Import Progress', 'Eksporter / importer fremgang'])}</button><button class="linkb" id="resetb">${tr(['Reset progress', 'Nullstill fremgang'])}</button></div>
  <p class="fine">${tr(['Rules follow Statens vegvesen guidance. A practice aid only — your instructor and the examiner have the final word.', 'Reglene følger Statens vegvesens veiledning. Kun et øvingsverktøy – trafikklæreren og sensor har siste ord.'])}</p></div></section>`;

  $('#resetb').onclick = () =>
    modal(() => `<h2>${tr(['Reset progress?', 'Nullstille fremgang?'])}</h2><p>${tr(['XP, rank and stars will be cleared.', 'XP, rang og stjerner slettes.'])}</p><div class="row"><button class="btn primary" data-m="doreset">${tr(['Reset', 'Nullstill'])}</button><button class="btn" data-m="close">${tr(['Cancel', 'Avbryt'])}</button></div>`);

  const sitb = $('#sitb');
  if (sitb) sitb.onclick = () => openSituationsModal();
  const customb = $('#customb');
  if (customb) customb.onclick = () => openCustomRouteModal();
  const backupb = $('#backupb');
  if (backupb) backupb.onclick = () => openBackupModal();
  $$('[data-browse]').forEach((b) => {
    b.onclick = () => openQuestionBank(b.dataset.browse);
  });
  $$('[data-mcat]').forEach((b) => {
    b.onclick = () => {
      menuCat = b.dataset.mcat;
      renderMenu();
    };
  });
}

export function openSituationsModal() {
  modal(() => {
    const rev = PROG.reviewedSituations || {};
    const count = Object.keys(rev).length;
    return `<span class="chip">${tr(['New Driver Survival Guide', 'Guide for ferske sjåfører'])} · ${count}/${SITUATIONS.length}</span>
    <h2>${SITUATIONS.length} ${tr(['High-Pressure Situations', 'krevende trafikksituasjoner'])}</h2>
    <p class="why">${tr(['Review how to handle each situation safely, mark it reviewed (+5 XP), or jump straight into the matching scenario.', 'Les hvordan du håndterer hver situasjon trygt, marker som gjennomgått (+5 XP), eller øv direkte i simulatoren.'])}</p>
    <div class="sit-list">${SITUATIONS.map((s, idx) => {
      const done = !!rev[s.id];
      return `<details class="sit-item ${done ? 'done' : ''}">
        <summary><span><b>${idx + 1}. ${tr(s.title)}</b></span><span class="sit-tag">${done ? '✓' : '▸'}</span></summary>
        <div class="sit-body">
          <p>${tr(s.summary)}</p>
          <ul class="tips">${s.steps.map((st) => `<li>${tr(st)}</li>`).join('')}</ul>
          <div class="row" style="margin-top:8px">
            <button type="button" class="btn ${done ? '' : 'tan'}" data-revsit="${s.id}">${done ? `✓ ${tr(['Reviewed', 'Gjennomgått'])}` : tr(['Mark reviewed (+5 XP)', 'Marker gjennomgått (+5 XP)'])}</button>
            <button type="button" class="btn primary" data-go="${s.level}">${tr(['Practice now', 'Øv nå'])} →</button>
          </div>
        </div>
      </details>`;
    }).join('')}</div>
    <div class="row"><button class="btn" data-m="close">${tr(['Close', 'Lukk'])}</button></div>`;
  });
}

export function openCustomRouteModal() {
  modal(() => {
    return `<span class="chip">${tr(['Custom Practice Builder', 'Bygg egen øvingsrute'])}</span>
    <h2>${tr(['Pick your practice stages', 'Velg øvingsetapper'])}</h2>
    <p class="why">${tr(['Select 1 to 5 stages to combine into a focused practice session.', 'Velg 1 til 5 etapper for en målrettet øvingsøkt.'])}</p>
    <div class="custom-list">${LEVELS.map(
      (L, idx) =>
        `<label><input type="checkbox" class="cr-chk" value="${L.id}" ${idx < 3 ? 'checked' : ''}><span>${tr([L.en, L.no])}</span></label>`
    ).join('')}</div>
    <div class="row"><button type="button" class="btn primary" id="cr-start">${tr(['Start Custom Route', 'Start egen rute'])}</button><button type="button" class="btn" data-m="close">${tr(['Cancel', 'Avbryt'])}</button></div>`;
  });
  const btn = $('#cr-start');
  if (btn) {
    btn.onclick = () => {
      const picked = $$('.cr-chk:checked').map((c) => c.value);
      if (!picked.length) return;
      const stages = picked.map((id) => {
        const L = LEVELS.find((l) => l.id === id);
        return { levelId: id, task: L.kind === 'road' ? 1 : 2, title: [L.en, L.no] };
      });
      import('../sim/state.js').then(({ sim }) => {
        sim.exam = null;
        sim.hooks.show('drive');
        import('../sim/runner.js').then(({ startTour }) => startTour({ stages }));
      });
    };
  }
}

export function openBackupModal() {
  modal(() => {
    const json = exportProgJSON();
    return `<span class="chip">${tr(['Backup & Restore', 'Sikkerhetskopi'])}</span>
    <h2>${tr(['Export / Import Progress', 'Eksporter / importer fremgang'])}</h2>
    <p class="why">${tr(['Copy your progress JSON to back up or paste a backup below to restore.', 'Kopier fremgangen din som JSON, eller lim inn en sikkerhetskopi under.'])}</p>
    <textarea id="bk-txt" class="qb-input" rows="5" style="font-family:monospace;font-size:12px">${json}</textarea>
    <div class="row"><button type="button" class="btn primary" id="bk-imp">${tr(['Import JSON', 'Importer JSON'])}</button><button type="button" class="btn" data-m="close">${tr(['Close', 'Lukk'])}</button></div>`;
  });
  const imp = $('#bk-imp');
  if (imp) {
    imp.onclick = () => {
      const txt = $('#bk-txt')?.value || '';
      if (importProgJSON(txt)) {
        import('./modal.js').then(({ closeModal }) => closeModal());
        renderMenu();
      }
    };
  }
}
