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

export const tr = (x) => (Array.isArray(x) ? x[LANG === 'no' ? 1 : 0] : x == null ? '' : x);

export const PROG = Object.assign(
  { xp: 0, stars: {}, best: {}, unlockAll: false },
  store.get('prog', {})
);

export const saveProg = () => store.set('prog', PROG);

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
