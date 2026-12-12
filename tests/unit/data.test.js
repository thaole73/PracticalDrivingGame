import { describe, it, expect } from 'vitest';
import { SAFETY } from '../../src/data/safety.js';
import { THEORY } from '../../src/data/theory.js';
import { PARTS, POLESTAR_PARTS, CAR_BRANDS } from '../../src/data/parts.js';
import { F, REW, PEN } from '../../src/data/faults.js';
import { LEVELS, TOUR_STAGES, SPEC, RCFG } from '../../src/data/levels.js';
import { SITUATIONS } from '../../src/data/situations.js';
import { SIGN } from '../../src/data/icons.js';

const isBilingual = (v) => Array.isArray(v) && v.length === 2 && typeof v[0] === 'string' && typeof v[1] === 'string';

describe('data integrity', () => {
  it('all SAFETY questions have bilingual fields and 3 options', () => {
    expect(SAFETY.length).toBeGreaterThanOrEqual(20);
    for (const q of SAFETY) {
      expect(isBilingual(q.c)).toBe(true);
      expect(isBilingual(q.q)).toBe(true);
      expect(isBilingual(q.w)).toBe(true);
      expect(typeof q.s).toBe('string');
      expect(q.o.length).toBe(3);
      q.o.forEach((opt) => expect(isBilingual(opt)).toBe(true));
    }
  });

  it('all THEORY questions have bilingual fields, 3 options, and valid sign refs', () => {
    expect(THEORY.length).toBeGreaterThanOrEqual(20);
    for (const q of THEORY) {
      expect(isBilingual(q.c)).toBe(true);
      expect(isBilingual(q.q)).toBe(true);
      expect(isBilingual(q.w)).toBe(true);
      expect(q.o.length).toBe(3);
      q.o.forEach((opt) => expect(isBilingual(opt)).toBe(true));
      if (q.sign) expect(SIGN[q.sign]).toBeDefined();
    }
  });

  it('all car PARTS and POLESTAR_PARTS have valid coordinates and bilingual text', () => {
    expect(CAR_BRANDS.length).toBeGreaterThanOrEqual(2);
    for (const bank of [PARTS, POLESTAR_PARTS]) {
      for (const view of ['cockpit', 'engine']) {
        expect(bank[view].length).toBeGreaterThan(0);
        for (const p of bank[view]) {
          expect(typeof p.x).toBe('number');
          expect(typeof p.y).toBe('number');
          expect(isBilingual(p.n)).toBe(true);
          expect(isBilingual(p.d)).toBe(true);
          expect(isBilingual(p.tip)).toBe(true);
        }
      }
    }
  });

  it('all fault rules and rewards have valid severities and bilingual labels', () => {
    for (const [id, f] of Object.entries(F)) {
      expect(['fail', 'note'], `fault ${id}`).toContain(f.sev);
      expect(PEN[f.sev]).toBeLessThan(0);
      expect(isBilingual(f.t)).toBe(true);
      expect(isBilingual(f.what)).toBe(true);
      expect(isBilingual(f.why)).toBe(true);
      expect(isBilingual(f.fix)).toBe(true);
    }
    for (const [id, label] of Object.entries(REW)) {
      expect(isBilingual(label), `reward ${id}`).toBe(true);
    }
  });

  it('all LEVELS are properly configured', () => {
    expect(LEVELS.length).toBe(8);
    for (const lvl of LEVELS) {
      expect(isBilingual(lvl.d)).toBe(true);
      if (lvl.kind === 'road') {
        expect(SPEC[lvl.id]).toBeDefined();
        expect(typeof RCFG[lvl.id]).toBe('function');
        const cfg = RCFG[lvl.id]();
        expect(cfg.path.length).toBeGreaterThan(0);
        expect(cfg.tips.length).toBeGreaterThan(0);
      } else {
        expect([1, 2]).toContain(lvl.lanes);
        expect(lvl.arms.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it('TOUR_STAGES reference valid levels, exits, and bilingual titles', () => {
    expect(TOUR_STAGES.length).toBe(7);
    for (const st of TOUR_STAGES) {
      const lvl = LEVELS.find((l) => l.id === st.levelId);
      expect(lvl).toBeDefined();
      expect(isBilingual(st.title)).toBe(true);
      expect(st.task).toBeGreaterThanOrEqual(1);
    }
  });

  it('all 10 SITUATIONS have bilingual content, steps, and valid target levels', () => {
    expect(SITUATIONS.length).toBe(10);
    const validTargets = new Set([...LEVELS.map((l) => l.id), 'theory', 'safety', 'fam']);
    for (const s of SITUATIONS) {
      expect(isBilingual(s.title)).toBe(true);
      expect(isBilingual(s.summary)).toBe(true);
      expect(s.steps.length).toBe(3);
      s.steps.forEach((step) => expect(isBilingual(step)).toBe(true));
      expect(validTargets.has(s.level)).toBe(true);
    }
  });
});
