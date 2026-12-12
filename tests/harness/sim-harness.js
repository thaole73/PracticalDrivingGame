import { installDomMock } from './dom-mock.js';

installDomMock();

const { LEVELS } = await import('../../src/data/levels.js');
const { F } = await import('../../src/data/faults.js');
const { sim } = await import('../../src/sim/state.js');
const { setup } = await import('../../src/sim/roundabout.js');
const { rBuild, rStart, rSteer, rWorld, rOff } = await import('../../src/sim/road.js');
const { startRun, world, finish } = await import('../../src/sim/runner.js');

function wireHeadlessHooks() {
  Object.assign(sim.hooks, {
    go: () => {},
    openLevel: () => {},
    startRun,
    brief: () => {},
    finish,
    renderMenu: () => {},
    miniMap: () => {},
    applyStatic: () => {},
    rSteer,
    rBuild,
    rStart,
    rWorld,
    rBrief: () => {},
    rMini: () => {},
    rHint: () => '',
    rDraw: () => false
  });
}

/**
 * Load a level and initialize a run in headless mode.
 */
export function initScenario({ levelId, task = 1, demo = true, mode = 'practice' }) {
  wireHeadlessHooks();
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) throw new Error(`Unknown level: ${levelId}`);

  sim.LV = level;
  sim.task = task;
  sim.mode = mode;
  sim.paused = false;

  if (level.kind === 'road') {
    rBuild();
    rStart(demo, true);
  } else {
    setup(level);
    startRun(demo, true);
  }
  sim.paused = false;
  return sim;
}

/**
 * Step the simulation forward by `seconds` in fixed `dt` increments.
 */
export function stepSeconds(seconds, dt = 1 / 60) {
  const steps = Math.round(seconds / dt);
  for (let i = 0; i < steps; i++) {
    if (sim.done) break;
    world(dt / 2);
    if (!sim.done && !sim.paused) world(dt / 2);
  }
}

/**
 * Run a full autopilot scenario until completion or timeout, returning diagnostics.
 */
export function runAutopilot({ levelId, task = 1, maxSeconds = 120, dt = 1 / 60 }) {
  initScenario({ levelId, task, demo: true, mode: 'practice' });

  const offroadSamples = [];
  const maxSteps = Math.round(maxSeconds / dt);
  for (let i = 0; i < maxSteps; i++) {
    if (sim.done) break;
    world(dt / 2);
    if (!sim.done && !sim.paused) world(dt / 2);

    if (sim.LV.kind === 'road' && i % 15 === 0) {
      const off = rOff();
      if (off.length) offroadSamples.push({ t: sim.T, off });
    }
  }

  const fails = sim.faults.filter((id) => F[id]?.sev === 'fail');
  const notes = sim.faults.filter((id) => F[id]?.sev === 'note');

  return {
    levelId,
    task,
    done: sim.done,
    elapsed: sim.T,
    pts: sim.RUN.pts,
    faults: [...sim.faults],
    fails,
    notes,
    offroadSamples
  };
}
