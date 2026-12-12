import { describe, it, expect } from 'vitest';
import { initScenario, stepSeconds, runAutopilot } from '../harness/sim-harness.js';
import { K } from '../../src/core/utils.js';

describe('road simulation', () => {
  it('autopilot completes Country road (landevei) with zero fail faults and stays on road', () => {
    const res = runAutopilot({ levelId: 'landevei', maxSeconds: 150 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  });

  it('autopilot completes City centre (by) with zero fail faults and stays on road', () => {
    const res = runAutopilot({ levelId: 'by', maxSeconds: 160 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  }, 15000);

  it('autopilot completes Motorway (motorvei) with zero fail faults and stays on road', () => {
    const res = runAutopilot({ levelId: 'motorvei', maxSeconds: 120 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  });

  it('flags speeding on country road when exceeding limit + 5 km/h', () => {
    const sim = initScenario({ levelId: 'landevei', demo: false, mode: 'test' });
    sim.P.v = 100 * K;
    sim.inp.gas = true;
    stepSeconds(1.5);
    expect(sim.faults).toContain('speeding');
  });
});
