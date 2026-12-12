import { describe, it, expect } from 'vitest';
import { initScenario, stepSeconds, runAutopilot } from '../harness/sim-harness.js';
import { K } from '../../src/core/utils.js';

describe('roundabout simulation', () => {
  it('autopilot completes Village roundabout (r1) exits 1, 2, 3 with zero fail faults', () => {
    for (const task of [1, 2, 3]) {
      const res = runAutopilot({ levelId: 'r1', task, maxSeconds: 90 });
      expect(res.done).toBe(true);
      expect(res.fails).toEqual([]);
    }
  });

  it('autopilot completes Two-lane roundabout (r2) exits 1, 2, 3 with zero fail faults', () => {
    for (const task of [1, 2, 3]) {
      const res = runAutopilot({ levelId: 'r2', task, maxSeconds: 90 });
      expect(res.done).toBe(true);
      expect(res.fails).toEqual([]);
    }
  });

  it('autopilot completes Five-arm roundabout (r3) exit 4 with zero fail faults', () => {
    const res = runAutopilot({ levelId: 'r3', task: 4, maxSeconds: 110 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
  });

  it('autopilot completes Rush hour (r4) exit 2 with zero fail faults', () => {
    const res = runAutopilot({ levelId: 'r4', task: 2, maxSeconds: 120 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
  });

  it('flags speeding when player exceeds 56 km/h', () => {
    const sim = initScenario({ levelId: 'r1', task: 2, demo: false, mode: 'test' });
    sim.P.v = 70 * K;
    stepSeconds(0.5);
    expect(sim.faults).toContain('speeding');
  });

  it('flags missing right signal on 1st exit entry', () => {
    const sim = initScenario({ levelId: 'r1', task: 1, demo: false, mode: 'test' });
    sim.inp.gas = true;
    // Drive straight into roundabout without signalling right
    stepSeconds(25);
    expect(sim.faults).toContain('no_signal_first');
  });
});
