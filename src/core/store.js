import { VI } from '../data/vi.js';

export const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem('opk2_' + k);
      return v == null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('opk2_' + k, JSON.stringify(v));
    } catch {
      // Ignore storage quota/availability errors in restricted contexts
    }
  }
};

const defaultLang = () => {
  const navLang = typeof navigator !== 'undefined' ? navigator.language || '' : '';
  return /^(nb|nn|no)/i.test(navLang) ? 'no' : 'en';
};

let LANG = store.get('lang', defaultLang());

export function getLang() {
  return LANG;
}

export function setLang(lang) {
  LANG = lang;
  store.set('lang', lang);
}

export const tr = (x) => {
  if (!Array.isArray(x)) return x == null ? '' : x;
  if (LANG === 'no') return x[1];
  if (LANG === 'vi') return x[2] ?? VI[x[0]] ?? x[0];
  return x[0];
};

export const PROG = Object.assign(
  {
    xp: 0,
    stars: {},
    best: {},
    unlockAll: false,
    qStats: {},
    faults: {},
    streak: { count: 0, lastDay: null },
    daily: { day: null, done: false },
    onboarded: false,
    reviewedSituations: {}
  },
  store.get('prog', {})
);

export const saveProg = () => store.set('prog', PROG);

export function resetProg() {
  PROG.xp = 0;
  PROG.stars = {};
  PROG.best = {};
  PROG.qStats = {};
  PROG.faults = {};
  PROG.streak = { count: 0, lastDay: null };
  PROG.daily = { day: null, done: false };
  PROG.onboarded = false;
  PROG.reviewedSituations = {};
  saveProg();
}

export function exportProgJSON() {
  return JSON.stringify(PROG, null, 2);
}

export function importProgJSON(jsonStr) {
  try {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') return false;
    Object.assign(PROG, {
      xp: Number(parsed.xp) || 0,
      stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
      best: parsed.best && typeof parsed.best === 'object' ? parsed.best : {},
      unlockAll: !!parsed.unlockAll,
      qStats: parsed.qStats && typeof parsed.qStats === 'object' ? parsed.qStats : {},
      faults: parsed.faults && typeof parsed.faults === 'object' ? parsed.faults : {},
      streak: parsed.streak && typeof parsed.streak === 'object' ? parsed.streak : { count: 0, lastDay: null },
      daily: parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : { day: null, done: false },
      onboarded: !!parsed.onboarded,
      reviewedSituations: parsed.reviewedSituations && typeof parsed.reviewedSituations === 'object' ? parsed.reviewedSituations : {}
    });
    saveProg();
    return true;
  } catch {
    return false;
  }
}

export function getExamReadiness(levelIds, safetyCount, theoryCount) {
  const famScore = Math.min(1, (PROG.stars.fam || 0) / 3);
  const safStats = Object.entries(PROG.qStats || {}).filter(([k]) => k.startsWith('safety:'));
  const safMastered = safStats.filter(([, s]) => s.ok > s.miss).length;
  const safScore = Math.max((PROG.stars.safety || 0) / 3, safMastered / Math.max(1, safetyCount));
  const thStats = Object.entries(PROG.qStats || {}).filter(([k]) => k.startsWith('theory:'));
  const thMastered = thStats.filter(([, s]) => s.ok > s.miss).length;
  const thScore = Math.max((PROG.stars.theory || 0) / 3, thMastered / Math.max(1, theoryCount));
  const drvSum = levelIds.reduce((acc, id) => acc + Math.min(3, PROG.stars[id] || 0), 0);
  const drvScore = drvSum / Math.max(1, levelIds.length * 3);
  const overall = Math.round((famScore * 0.15 + safScore * 0.2 + thScore * 0.2 + drvScore * 0.45) * 100);
  return {
    overall,
    car: Math.round(famScore * 100),
    safety: Math.round(safScore * 100),
    theory: Math.round(thScore * 100),
    driving: Math.round(drvScore * 100)
  };
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function touchStreak(date = new Date()) {
  const today = todayKey(date);
  if (!PROG.streak) PROG.streak = { count: 0, lastDay: null };
  if (PROG.streak.lastDay === today) return PROG.streak.count;
  const yest = new Date(date);
  yest.setDate(yest.getDate() - 1);
  const yestKey = todayKey(yest);
  PROG.streak.count = PROG.streak.lastDay === yestKey ? PROG.streak.count + 1 : 1;
  PROG.streak.lastDay = today;
  saveProg();
  return PROG.streak.count;
}

export function recordQStat(kind, qId, isOk) {
  if (!PROG.qStats) PROG.qStats = {};
  const k = `${kind}:${qId}`;
  const cur = PROG.qStats[k] || { ok: 0, miss: 0, last: 0 };
  if (isOk) cur.ok++;
  else cur.miss++;
  cur.last = Date.now();
  PROG.qStats[k] = cur;
  saveProg();
}

export function getQWeight(kind, qId) {
  const st = PROG.qStats?.[`${kind}:${qId}`];
  if (!st) return 4; // unseen questions get high priority
  const ratio = st.miss / Math.max(1, st.ok + st.miss);
  return 1 + ratio * 4 + Math.min(2, st.miss);
}

export function recordFault(id) {
  if (!PROG.faults) PROG.faults = {};
  PROG.faults[id] = (PROG.faults[id] || 0) + 1;
  saveProg();
}

export function topFaults(limit = 3) {
  return Object.entries(PROG.faults || {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

const DAILY_DRILLS = [
  { id: 'safety', go: 'safety', mode: 'quiz', title: ['Safety Check Drill', 'Sikkerhetskontroll-økt'], desc: ['Score at least 5/6 in Safety Check.', 'Få minst 5/6 på sikkerhetskontrollen.'] },
  { id: 'r2', go: 'r2', mode: 'test', title: ['Two-lane Roundabout (Test)', 'Tofelts rundkjøring (Prøve)'], desc: ['Pass the two-lane roundabout in Test mode.', 'Bestå tofelts rundkjøring i prøvemodus.'] },
  { id: 'theory', go: 'theory', mode: 'quiz', title: ['Road Rules Sprint', 'Trafikkregler-sprint'], desc: ['Score at least 7/8 in Road Rules.', 'Få minst 7/8 på trafikkregler.'] },
  { id: 'r4', go: 'r4', mode: 'test', title: ['Rush Hour Calm (Test)', 'Rushtid i ro (Prøve)'], desc: ['Pass Rush Hour roundabout in Test mode.', 'Bestå rushtid-rundkjøringen i prøvemodus.'] },
  { id: 'by', go: 'by', mode: 'test', title: ['City Centre Precision', 'Presisjon i bykjøring'], desc: ['Pass City Centre with 0 fail faults.', 'Bestå bykjøring uten strykfeil.'] },
  { id: 'landevei', go: 'landevei', mode: 'test', title: ['Country Road Overtake', 'Forbikjøring på landevei'], desc: ['Pass Country Road in Test mode.', 'Bestå landevei i prøvemodus.'] }
];

export function getDailyDrill(date = new Date()) {
  const day = todayKey(date);
  const seed = day.split('-').reduce((a, b) => a * 31 + Number(b), 0);
  const drill = DAILY_DRILLS[Math.abs(seed) % DAILY_DRILLS.length];
  const done = PROG.daily?.day === day && !!PROG.daily?.done;
  return { day, done, drill };
}

export function completeDailyDrill(date = new Date()) {
  const day = todayKey(date);
  if (PROG.daily?.day === day && PROG.daily?.done) return 0;
  PROG.daily = { day, done: true };
  touchStreak(date);
  addXP(40);
  saveProg();
  return 40;
}

export const RANKS = [
  [0, ['Learner', 'Øvelseskjører']],
  [150, ['Step 2 · Basics', 'Trinn 2 · Grunnleggende']],
  [400, ['Step 3 · In traffic', 'Trinn 3 · Trafikal del']],
  [800, ['Step 4 · Final stage', 'Trinn 4 · Avsluttende']],
  [1300, ['Test ready', 'Klar for oppkjøring']],
  [2000, ['Licence holder', 'Førerkort i boks']]
];

export const rankOf = (xp) => {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
  return i;
};

export function addXP(n) {
  const r0 = rankOf(PROG.xp);
  PROG.xp += n;
  saveProg();
  const r1 = rankOf(PROG.xp);
  return r1 > r0 ? r1 : -1;
}
