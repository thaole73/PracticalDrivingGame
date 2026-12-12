import { describe, it, expect, beforeEach } from 'vitest';
import { installDomMock } from '../harness/dom-mock.js';

installDomMock();

const { clamp, norm, angDiff, kmh, K, uniq } = await import('../../src/core/utils.js');
const {
  getLang,
  setLang,
  tr,
  rankOf,
  addXP,
  PROG,
  RANKS,
  recordQStat,
  getQWeight,
  recordFault,
  topFaults,
  touchStreak,
  getDailyDrill,
  completeDailyDrill,
  resetProg
} = await import('../../src/core/store.js');

describe('core/utils', () => {
  it('clamps values within [a, b]', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
  });

  it('normalizes degrees to [-180, 180)', () => {
    expect(norm(0)).toBe(0);
    expect(norm(270)).toBe(-90);
    expect(norm(-270)).toBe(90);
    expect(norm(540)).toBe(-180);
  });

  it('computes shortest angular difference in radians', () => {
    expect(angDiff(0, 0)).toBeCloseTo(0);
    expect(angDiff(Math.PI * 1.9, 0)).toBeCloseTo(-0.1 * Math.PI);
  });

  it('converts internal speed to km/h', () => {
    expect(kmh(50 * K)).toBeCloseTo(50);
  });

  it('deduplicates arrays with uniq', () => {
    expect(uniq(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
  });
});

describe('core/store', () => {
  beforeEach(() => {
    PROG.xp = 0;
    setLang('en');
  });

  it('translates bilingual pairs according to active language', () => {
    setLang('en');
    expect(getLang()).toBe('en');
    expect(tr(['Lane', 'Felt'])).toBe('Lane');
    setLang('no');
    expect(tr(['Lane', 'Felt'])).toBe('Felt');
    setLang('vi');
    expect(tr(['Lane', 'Felt'])).toBe('Làn');
    expect(tr(['Untranslated string', 'Uoversatt tekst'])).toBe('Untranslated string');
  });

  it('computes rank progression and level-ups', () => {
    expect(rankOf(0)).toBe(0);
    expect(rankOf(150)).toBe(1);
    expect(rankOf(2000)).toBe(RANKS.length - 1);

    const up1 = addXP(100);
    expect(up1).toBe(-1);
    const up2 = addXP(60);
    expect(up2).toBe(1);
  });

  it('tracks spaced repetition weights, lifetime faults, streaks, and daily drills', () => {
    resetProg();
    expect(getQWeight('safety', 'q1')).toBe(4);
    recordQStat('safety', 'q1', false);
    expect(getQWeight('safety', 'q1')).toBeGreaterThan(4);
    recordQStat('safety', 'q1', true);
    recordQStat('safety', 'q1', true);
    expect(getQWeight('safety', 'q1')).toBeLessThan(getQWeight('safety', 'q_unseen'));

    recordFault('ped_yield');
    recordFault('ped_yield');
    recordFault('lane_no_check');
    expect(topFaults(2)).toEqual([
      ['ped_yield', 2],
      ['lane_no_check', 1]
    ]);

    const d = new Date(2026, 11, 12);
    expect(touchStreak(d)).toBe(1);
    const drillInfo = getDailyDrill(d);
    expect(drillInfo.done).toBe(false);
    expect(completeDailyDrill(d)).toBe(40);
    expect(getDailyDrill(d).done).toBe(true);
    expect(completeDailyDrill(d)).toBe(0);
  });
});
