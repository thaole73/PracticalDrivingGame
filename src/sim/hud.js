import { $, $$, kmh, D2R } from '../core/utils.js';
import { getLang, tr, store, PROG, saveProg } from '../core/store.js';
import { SND, audio, sfx, stopSpeech } from '../core/audio.js';
import { toast } from '../core/fx.js';
import { S } from '../data/i18n.js';
import { STAR } from '../data/icons.js';
import { modal } from '../ui/modal.js';
import { sim } from './state.js';
import { armN, angN, laneReq, isInner, pedBlock, tgtN, windowN, setSig, look, steer } from './roundabout.js';
import { rLimit, rHint, rMini } from './road.js';

export function miniMap() {
  if (sim.LV.kind === 'road') return rMini();
  const LANG = getLang();
  const tn = sim.task;
  const ae = armN(tn);
  const pt = (a, r) => `${(r * Math.cos(a * D2R)).toFixed(1)} ${(r * Math.sin(a * D2R)).toFixed(1)}`;
  let path = `M${pt(sim.ARMS[0].t - 9, 47)} L${pt(sim.ARMS[0].t - 22, 21)}`;
  const a0 = sim.ARMS[0].t - 22;
  let a1 = sim.ARMS[ae].t + 22;
  while (a1 > a0) a1 -= 360;
  for (let a = a0; a > a1; a -= 8) path += ` L${pt(a, 21)}`;
  path += ` L${pt(a1, 21)} L${pt(sim.ARMS[ae].t + 9, 47)}`;
  const mini = $('#mini');
  if (!mini) return;
  mini.innerHTML = `<g stroke="currentColor" stroke-width="13" opacity=".22" stroke-linecap="round">${sim.ARMS.map((a) => `<path d="M${pt(a.t, 24)}L${pt(a.t, 47)}"/>`).join('')}</g><circle r="21" fill="none" stroke="currentColor" stroke-width="13" opacity=".22"/><circle r="11" fill="var(--sage)" stroke="currentColor" stroke-width="1.5"/>${sim.navPromptsOnly ? '' : `<path d="${path}" fill="none" stroke="var(--tan)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}<circle cx="${(47 * Math.cos((sim.ARMS[0].t - 9) * D2R)).toFixed(1)}" cy="${(47 * Math.sin((sim.ARMS[0].t - 9) * D2R)).toFixed(1)}" r="5" fill="var(--blue)" stroke="currentColor" stroke-width="1.2"/>`;
  const tTitle = $('#t-title');
  if (tTitle) {
    tTitle.textContent =
      LANG === 'vi'
        ? `Lối ra thứ ${tn} · ${sim.LV.names[ae]}`
        : `${LANG === 'no' ? tn + '.' : ['', '1st', '2nd', '3rd', '4th'][tn]} ${tr(['exit', 'avkjøring'])} · ${sim.LV.names[ae]}`;
  }
  const modep = $('#modep');
  if (modep) {
    const base = sim.demo ? 'Demo' : sim.mode === 'test' ? tr(['Test', 'Prøve']) : tr(['Practice', 'Øving']);
    modep.textContent = sim.tour ? `${tr(['Stage', 'Etappe'])} ${sim.tour.idx + 1}/${sim.tour.stages.length} · ${base}` : base;
    modep.classList.toggle('test', sim.mode === 'test' && !sim.demo);
  }
}

function hint() {
  if (sim.LV.kind === 'road') return rHint();
  const P = sim.P;
  const d = Math.hypot(P.x, P.y);
  const tn = tgtN();
  const req = laneReq(0, armN(tn));
  if (pedBlock(P) < 110) return tr(['Pedestrian at the crossing — stop', 'Fotgjenger ved gangfeltet – stopp']);
  if (P.mode === 'line' && P.inb) {
    if (req === 'L' && P.lane !== 'L') {
      return d < 255 ? tr(['Too late to change lane — solid line', 'For sent å bytte felt – heltrukken linje']) : tr(['Signal left, check left, then ◀', 'Blink venstre, sjekk venstre, så ◀']);
    }
    if (req === 'R' && P.lane !== 'R') return tr(['Get into the right lane', 'Bytt til høyre felt']);
    if (tn === 1 && P.sig !== 'R' && d < 700) return tr(['Signal right before you enter', 'Blink til høyre før du kjører inn']);
    if (d < 330) return tr(['Slow down · give way to the left', 'Senk farten · vik for trafikk fra venstre']);
    return tr(['Keep close to 50 km/h', 'Hold rundt 50 km/t']);
  }
  if (P.mode === 'ring') {
    const pa = tn > 1 ? angN(tn - 1) : 1e9;
    const an = angN(tn);
    if (isInner(P) && P.a <= pa + 6) {
      return P.sig === 'R' ? tr(['Check right, then ▶ to move out', 'Sjekk høyre, så ▶ for å flytte ut']) : tr(['Signal right, check right, move out', 'Blink høyre, sjekk høyre, flytt ut']);
    }
    if (P.a <= an + 12 && !isInner(P)) {
      return P.sig === 'R' ? tr(['Tap ▶ to exit now', 'Trykk ▶ for å kjøre ut']) : tr(['Signal right and exit', 'Blink høyre og kjør ut']);
    }
    if (P.a <= pa + 6) return tr(['Level with the exit before yours: signal right', 'På høyde med avkjøringen før: blink høyre']);
    return isInner(P) ? tr(['Stay in the inner lane for now', 'Bli i indre felt foreløpig']) : tr(['Follow the lane round', 'Følg feltet rundt']);
  }
  return P.exitArm === armN(sim.task) ? tr(['Back up to 50 km/h', 'Opp mot 50 km/t']) : tr(['Carry on — the examiner will guide you back', 'Kjør videre – sensor leder deg tilbake']);
}

let lastH = '';
const SPD_LEN = 195;
const RPM_LEN = 185;
let WU = null;

export function startWarmup() {
  const w = $('#warmup');
  if (!w) return;
  if (PROG.onboarded || sim.demo || sim.exam) {
    w.hidden = true;
    WU = null;
    return;
  }
  WU = { gas: false, brake: false, sig: false, look: false };
  renderWarmup();
  w.hidden = false;
}

export function hideWarmup() {
  const w = $('#warmup');
  if (w) w.hidden = true;
  WU = null;
}

function renderWarmup() {
  const w = $('#warmup');
  if (!w || !WU) return;
  w.innerHTML = `<div class="wu-head"><b>${tr(['Quick Controls Warm-up', 'Rask kontroll-oppvarming'])}</b><button type="button" class="wu-skip" id="wuskip">${tr(['Skip', 'Hopp over'])}</button></div><div class="wu-steps"><span class="${WU.gas ? 'ok' : ''}">1. ${tr(['Gas (↑/W)', 'Gass (↑/W)'])}</span><span class="${WU.brake ? 'ok' : ''}">2. ${tr(['Brake (↓/S)', 'Brems (↓/S)'])}</span><span class="${WU.sig ? 'ok' : ''}">3. ${tr(['Signal (Q/E)', 'Blink (Q/E)'])}</span><span class="${WU.look ? 'ok' : ''}">4. ${tr(['Check (A/D)', 'Sjekk (A/D)'])}</span></div>`;
  const sk = $('#wuskip');
  if (sk) {
    sk.onclick = () => {
      PROG.onboarded = true;
      saveProg();
      hideWarmup();
    };
  }
}

function updateWarmup() {
  if (!WU || sim.paused || sim.demo) return;
  let changed = false;
  if (!WU.gas && sim.inp.gas) { WU.gas = true; changed = true; }
  if (!WU.brake && sim.inp.brake) { WU.brake = true; changed = true; }
  if (!WU.sig && sim.P.sig) { WU.sig = true; changed = true; }
  if (!WU.look && ((sim.P.look?.L ?? -99) > 0 || (sim.P.look?.R ?? -99) > 0)) { WU.look = true; changed = true; }
  if (changed) {
    renderWarmup();
    if (WU.gas && WU.brake && WU.sig && WU.look) {
      PROG.onboarded = true;
      saveProg();
      toast(tr(['Controls mastered — good luck!', 'Kontrollene på plass – lykke til!']));
      setTimeout(hideWarmup, 1200);
    }
  }
}
export function hud() {
  if (!sim.P) return;
  const vKmh = Math.round(kmh(Math.abs(sim.P.v)));
  $('#spd').textContent = sim.P.v < -0.5 ? `R ${vKmh}` : vKmh;
  const spdArc = $('#spd-arc');
  if (spdArc) {
    const pct = Math.min(1, Math.max(0, vKmh / 120));
    spdArc.style.strokeDashoffset = (SPD_LEN * (1 - pct)).toFixed(1);
  }
  const rpmArc = $('#rpm-arc');
  if (rpmArc) {
    const rpmPct = Math.abs(sim.P.v) < 0.2 ? 0.14 : Math.min(1, 0.2 + ((vKmh % 32) / 32) * 0.72);
    rpmArc.style.strokeDashoffset = (RPM_LEN * (1 - rpmPct)).toFixed(1);
  }
  if (sim.LV.kind === 'road') {
    const m = sim.RS.mm;
    const dot = $('#mdot');
    if (dot && m) {
      const q = sim.P;
      dot.setAttribute('cx', ((q.x - m.cx) * m.sc).toFixed(1));
      dot.setAttribute('cy', ((q.y - m.cy) * m.sc).toFixed(1));
    }
    const lt = String(rLimit());
    if ($('.limit').textContent !== lt) $('.limit').textContent = lt;
    const tt = tr(sim.RS.title);
    if ($('#t-title').textContent !== tt) $('#t-title').textContent = tt;
  } else if ($('.limit').textContent !== '50') {
    $('.limit').textContent = '50';
  }
  const sigReady = !!(sim.P.sig && sim.T - sim.P.sigT >= 0.8);
  $('#sigL').classList.toggle('on', sim.P.sig === 'L');
  $('#sigR').classList.toggle('on', sim.P.sig === 'R');
  $('#sigL').classList.toggle('ready', sim.P.sig === 'L' && sigReady);
  $('#sigR').classList.toggle('ready', sim.P.sig === 'R' && sigReady);
  const chkL = sim.T - (sim.P.look?.L ?? -99) < 3;
  const chkR = sim.T - (sim.P.look?.R ?? -99) < 3;
  const lookLB = $('[data-act="lookL"]');
  const lookRB = $('[data-act="lookR"]');
  if (lookLB) lookLB.classList.toggle('checked', chkL);
  if (lookRB) lookRB.classList.toggle('checked', chkR);
  const mp = $('#mirror-peek');
  if (mp) {
    const tL = sim.T - (sim.P.look?.L ?? -99);
    const tR = sim.T - (sim.P.look?.R ?? -99);
    const showL = tL >= 0 && tL < 1.8;
    const showR = tR >= 0 && tR < 1.8;
    if (sim.PB && !sim.demo && (showL || showR)) {
      const side = showL && (!showR || tL < tR) ? 'L' : 'R';
      const hit = !!sim.P.lookHit;
      mp.hidden = false;
      mp.className = `mirror-peek ${side === 'L' ? 'left' : 'right'} ${hit ? 'busy' : 'clear'}`;
      mp.innerHTML = `<span class="mp-dir">${side === 'L' ? '◀ ' + tr(['Left mirror', 'Venstre speil']) : tr(['Right mirror', 'Høyre speil']) + ' ▶'}</span><b>${hit ? tr(['Vehicle in blind spot!', 'Kjøretøy i blindsonen!']) : tr(['Blind spot clear ✓', 'Blindsone klar ✓'])}</b>`;
    } else {
      mp.hidden = true;
    }
  }
  const drv = $('#drive');
  if (drv) {
    drv.classList.toggle('wx-rain', sim.weather === 'rain');
    drv.classList.toggle('wx-dusk', sim.weather === 'dusk');
  }
  updateWarmup();
  const w = sim.P.mode === 'ring' && !isInner(sim.P) && windowN();
  $('#laneR').classList.toggle('go', !!w);
  $('#laneR-t').textContent = tr(w ? S.exit : S.lane);
  const sc = `${STAR(true, 16)} ${sim.mode === 'test' && !sim.demo ? '?' : sim.RUN.pts}`;
  if ($('#score').dataset.v !== sc) {
    $('#score').innerHTML = sc;
    $('#score').dataset.v = sc;
  }
  const h = sim.demo ? tr(['Coach demo', 'Lærerdemo']) : sim.mode === 'test' ? tr(['Examiner is watching', 'Sensor følger med']) : sim.hints ? hint() : '';
  if (h !== lastH) {
    $('#t-hint').textContent = h;
    lastH = h;
  }
  const vb = $('#viewb');
  if (vb && vb.dataset.pb !== String(sim.PB)) {
    vb.dataset.pb = String(sim.PB);
    vb.innerHTML = viewIcon();
    vb.title = tr(sim.PB ? ['Picture-book view (V)', 'Bildebok-visning (V)'] : ['Map view (V)', 'Kartvisning (V)']);
    vb.setAttribute('aria-pressed', String(!sim.PB));
  }
}

const sndIcon = () =>
  SND.on
    ? '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const viewIcon = () =>
  sim.PB
    ? '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 18l4-12h8l4 12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 8v8" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

function act(a) {
  if (sim.paused || sim.demo) return;
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(10); } catch {}
  }
  if (a === 'laneL') steer('L');
  else if (a === 'laneR') steer('R');
  else if (a === 'sigL') setSig(sim.P.sig === 'L' ? null : 'L');
  else if (a === 'sigR') setSig(sim.P.sig === 'R' ? null : 'R');
  else if (a === 'lookL') look('L');
  else if (a === 'lookR') look('R');
}

export function bindDriveControls() {
  const viewb = $('#viewb');
  const syncViewBtn = () => {
    if (!viewb) return;
    viewb.innerHTML = viewIcon();
    viewb.title = tr(sim.PB ? ['Picture-book view (V)', 'Bildebok-visning (V)'] : ['Map view (V)', 'Kartvisning (V)']);
    viewb.setAttribute('aria-pressed', String(!sim.PB));
  };
  if (viewb) {
    syncViewBtn();
    viewb.addEventListener('click', () => {
      sim.PB = !sim.PB;
      store.set('pb', sim.PB);
      syncViewBtn();
      toast(tr(sim.PB ? ['Picture-book view', 'Bildebok-visning'] : ['Map view', 'Kartvisning']));
    });
  }

  const hornb = $('#hornb');
  if (hornb) {
    hornb.addEventListener('click', () => {
      audio();
      sfx('horn');
    });
  }

  const sndb = $('#sndb');
  if (sndb) {
    sndb.innerHTML = sndIcon();
    sndb.addEventListener('click', () => {
      SND.on = !SND.on;
      store.set('snd', SND.on);
      if (SND.on) audio();
      else stopSpeech();
      sndb.innerHTML = sndIcon();
    });
  }

  const pauseb = $('#pauseb');
  if (pauseb) {
    pauseb.addEventListener('click', () => {
      if (sim.done || !$('#modal').hidden) return;
      sim.paused = true;
      sim.inp.gas = sim.inp.brake = false;
      modal(
        () =>
          `<h2>${tr(['Paused', 'Pause'])}</h2><div class="row"><button class="btn primary" data-m="resume">${tr(['Resume', 'Fortsett'])}</button><button class="btn" data-m="retry">${tr(['Restart', 'Start på nytt'])}</button><button class="btn" data-m="brief">${sim.LV.kind === 'road' ? tr(['Options', 'Valg']) : tr(['Change exit', 'Bytt avkjøring'])}</button><button class="btn" data-m="menu">${tr(['Stop & Main Menu', 'Avslutt til meny'])}</button></div>`
      );
    });
  }

  const menub = $('#menub');
  if (menub) {
    menub.addEventListener('click', () => {
      sim.paused = true;
      sim.inp.gas = sim.inp.brake = false;
      sim.hooks.go('menu');
    });
  }

  const takeover = $('#takeover');
  if (takeover) takeover.addEventListener('click', () => sim.hooks.startRun(false));

  $$('[data-act]').forEach((b) => {
    const a = b.dataset.act;
    if (a === 'gas' || a === 'brake' || a === 'rev') {
      const on = (e) => {
        e.preventDefault();
        audio();
        sim.inp[a] = true;
        b.classList.add('down');
        try {
          b.setPointerCapture(e.pointerId);
        } catch {
          // Ignore pointer capture errors
        }
      };
      const off = () => {
        sim.inp[a] = false;
        b.classList.remove('down');
      };
      b.addEventListener('pointerdown', on);
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => b.addEventListener(ev, off));
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    } else {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('down');
        act(a);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => b.addEventListener(ev, () => b.classList.remove('down')));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          act(a);
        }
      });
    }
  });

  const KEYS = { ArrowLeft: 'laneL', ArrowRight: 'laneR', q: 'sigL', e: 'sigR', a: 'lookL', d: 'lookR' };
  const GAS_KEYS = new Set(['ArrowUp', 'w']);
  const BRAKE_KEYS = new Set(['ArrowDown', 's', ' ']);
  const REV_KEYS = new Set(['r']);
  const held = new Set();

  const syncPedals = () => {
    const gas = [...held].some((k) => GAS_KEYS.has(k));
    const brake = [...held].some((k) => BRAKE_KEYS.has(k));
    const rev = [...held].some((k) => REV_KEYS.has(k));
    sim.inp.gas = gas;
    sim.inp.brake = brake;
    sim.inp.rev = rev;
    const gBtn = $('[data-act="gas"]');
    const bBtn = $('[data-act="brake"]');
    const rBtn = $('[data-act="rev"]');
    if (gBtn) gBtn.classList.toggle('down', gas);
    if (bBtn) bBtn.classList.toggle('down', brake);
    if (rBtn) rBtn.classList.toggle('down', rev);
  };

  const clearHeld = () => {
    if (!held.size && !sim.inp.gas && !sim.inp.brake && !sim.inp.rev) return;
    held.clear();
    sim.inp.gas = false;
    sim.inp.brake = false;
    sim.inp.rev = false;
    $$('.cb.down').forEach((b) => b.classList.remove('down'));
  };

  addEventListener('blur', clearHeld);

  addEventListener('keydown', (e) => {
    if (sim.cur !== 'drive' || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.length > 1 ? e.key : e.key.toLowerCase();
    const mod = $('#modal');
    const modalOpen = mod && !mod.hidden;

    if (k === 'Escape' || k === 'p') {
      if (modalOpen) {
        const res = $('#sheet [data-m="resume"], #sheet [data-m="keep"], #sheet [data-m="close"]');
        if (res) {
          e.preventDefault();
          res.click();
        }
      } else if (!sim.done && pauseb) {
        e.preventDefault();
        clearHeld();
        pauseb.click();
      }
      return;
    }

    if (modalOpen) return;

    if (sim.demo && (k === ' ' || k === 'Enter')) {
      const tk = $('#takeover');
      if (tk && $('#cap') && !$('#cap').hidden) {
        e.preventDefault();
        tk.click();
      }
      return;
    }

    if (k === 'h' && !e.repeat) {
      e.preventDefault();
      audio();
      sfx('horn');
      return;
    }

    if (k === 'm' && !e.repeat && sndb) {
      e.preventDefault();
      sndb.click();
      return;
    }

    if (k === 'v' && !e.repeat) {
      e.preventDefault();
      if (viewb) viewb.click();
      else {
        sim.PB = !sim.PB;
        store.set('pb', sim.PB);
        toast(tr(sim.PB ? ['Picture-book view', 'Bildebok-visning'] : ['Map view', 'Kartvisning']));
      }
      return;
    }

    if (GAS_KEYS.has(k) || BRAKE_KEYS.has(k) || REV_KEYS.has(k)) {
      e.preventDefault();
      audio();
      held.add(k);
      syncPedals();
    } else if (KEYS[k] && !e.repeat) {
      e.preventDefault();
      audio();
      const btn = $(`[data-act="${KEYS[k]}"]`);
      if (btn) btn.classList.add('down');
      act(KEYS[k]);
    }
  });

  addEventListener('keyup', (e) => {
    const k = e.key.length > 1 ? e.key : e.key.toLowerCase();
    if (held.delete(k)) syncPedals();
    if (KEYS[k]) {
      const btn = $(`[data-act="${KEYS[k]}"]`);
      if (btn) btn.classList.remove('down');
    }
  });
}
