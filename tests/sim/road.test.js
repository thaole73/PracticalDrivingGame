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
    const res = runAutopilot({ levelId: 'by', maxSeconds: 260 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  }, 30000);

  it('autopilot completes Motorway (motorvei) with zero fail faults and stays on road', () => {
    const res = runAutopilot({ levelId: 'motorvei', maxSeconds: 120 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  });

  it('autopilot completes Parking & bay control (parking) with zero fail faults and stays on road', () => {
    const res = runAutopilot({ levelId: 'parking', maxSeconds: 90 });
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

  it('allows reversing the car with rev input without turning around or triggering too_slow', () => {
    const sim = initScenario({ levelId: 'parking', demo: false, mode: 'practice' });
    sim.P.v = 0;
    sim.P.s = 300;
    sim.P.look.R = sim.T;
    const startH = sim.P.hr;
    sim.inp.rev = true;
    stepSeconds(1.0);
    expect(sim.P.v).toBeLessThan(0);
    expect(sim.P.s).toBeLessThan(300);
    expect(Math.abs(sim.P.hr - startH)).toBeLessThan(0.1);
    expect(sim.faults).not.toContain('too_slow');
  });

  it('flags rev_motorway when reversing on the motorway', () => {
    const sim = initScenario({ levelId: 'motorvei', demo: false, mode: 'test' });
    sim.P.v = 0;
    sim.P.s = 300;
    sim.inp.rev = true;
    stepSeconds(1.0);
    expect(sim.faults).toContain('rev_motorway');
  });

  it('autopilot completes Emergency stop (emergency) with zero fail faults', () => {
    const res = runAutopilot({ levelId: 'emergency', maxSeconds: 60 });
    expect(res.done).toBe(true);
    expect(res.fails).toEqual([]);
    expect(res.offroadSamples).toEqual([]);
  });

  it('uturn scenario completes cleanly after mirror check and reverse in turning zone', () => {
    const sim = initScenario({ levelId: 'uturn', demo: false, mode: 'test' });
    sim.P.s = 420;
    sim.P.v = 0;
    sim.P.look.L = sim.T;
    sim.inp.rev = true;
    stepSeconds(0.5);
    sim.inp.rev = false;
    sim.inp.gas = true;
    stepSeconds(25);
    expect(sim.done).toBe(true);
    expect(sim.faults).not.toContain('uturn_no_rev');
  });
});
