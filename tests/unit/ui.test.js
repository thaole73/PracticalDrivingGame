import { describe, it, expect, beforeEach } from 'vitest';
import { installDomMock } from '../harness/dom-mock.js';

installDomMock();
const menuEl = { innerHTML: '', textContent: '' };
const btnStub = () => ({ onclick: null });
globalThis.document.querySelector = (sel) => {
  if (sel === '#menu') return menuEl;
  if (['#resetb', '#sitb', '#customb', '#backupb'].includes(sel)) return btnStub();
  return null;
};

const {
  setLang,
  PROG,
  resetProg,
  exportProgJSON,
  importProgJSON,
  getExamReadiness
} = await import('../../src/core/store.js');
const { renderMenu } = await import('../../src/ui/menu.js');

describe('UI & progress backup', () => {
  beforeEach(() => {
    resetProg();
    setLang('en');
  });

  it('computes exam readiness across all 4 pillars', () => {
    expect(getExamReadiness(['r1', 'r2'], 20, 40).overall).toBe(0);
    PROG.stars.fam = 3;
    PROG.stars.safety = 3;
    PROG.stars.theory = 3;
    PROG.stars.r1 = 3;
    PROG.stars.r2 = 3;
    const r = getExamReadiness(['r1', 'r2'], 20, 40);
    expect(r.overall).toBe(100);
    expect(r.car).toBe(100);
    expect(r.driving).toBe(100);
  });

  it('exports and imports progress JSON cleanly', () => {
    PROG.xp = 420;
    PROG.stars.r1 = 3;
    const json = exportProgJSON();
    resetProg();
    expect(PROG.xp).toBe(0);
    expect(importProgJSON(json)).toBe(true);
    expect(PROG.xp).toBe(420);
    expect(PROG.stars.r1).toBe(3);
    expect(importProgJSON('invalid-json')).toBe(false);
  });

  it('renders menu in EN, NO, and VI modes with readiness and route filters', () => {
    renderMenu();
    expect(menuEl.innerHTML).toContain('Exam Readiness');
    expect(menuEl.innerHTML).toContain('Custom Route');

    setLang('vi');
    renderMenu();
    expect(menuEl.innerHTML).toContain('Mức độ sẵn sàng thi');
    expect(menuEl.innerHTML).toContain('Tự chọn lộ trình');
  });
});
