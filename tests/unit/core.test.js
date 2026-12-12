import { describe, it, expect, beforeEach } from 'vitest';
import { installDomMock } from '../harness/dom-mock.js';

installDomMock();

const { clamp, norm, angDiff, kmh, K, uniq } = await import('../../src/core/utils.js');
const { getLang, setLang, tr, rankOf, addXP, PROG, RANKS } = await import('../../src/core/store.js');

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
});
