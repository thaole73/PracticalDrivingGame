import { store } from '../core/store.js';

export const COLS = ['#e3ad62', '#d98f7f', '#9fb7a0', '#c7b8d8', '#efe0bf', '#a7c4cf', '#e2bf98', '#b7a99a'];
export const SHIRT = ['#d98f7f', '#7896b0', '#e3ad62', '#9fb7a0', '#c7b8d8', '#5f8c8a', '#c4554a'];

export const sim = {
  cur: 'menu',
  P: null,
  cars: [],
  peds: [],
  T: 0,
  task: 1,
  demo: false,
  paused: true,
  lap: 0,
  once: {},
  faults: [],
  slowT: 0,
  hesT: 0,
  tailT: 0,
  spawnT: 0,
  pedT: 0,
  A: {},
  hints: true,
  done: false,
  mode: 'practice',
  weather: 'clear',
  navPromptsOnly: false,
  snapshots: [],
  tour: null,
  RUN: { pts: 0, log: [] },
  inp: { gas: false, brake: false, rev: false },
  PB: store.get('pb', true),

  // Roundabout geometry
  LV: null,
  ARMS: [],
  HW: 36,
  OFF: { L: 20, R: 20 },
  RIN: 108,
  ROUT: 108,
  RE: 130,
  ISL: 78,
  APR: 88,
  EXOFF: 0,
  EXL: [],
  TREES: [],
  ROADS: [],
  FL: {},

  // Road engine state
  RS: null,

  // Camera
  cam: { x: 0, y: 0, a: null },

  // Callbacks wired by runner/router to avoid circular imports
  hooks: {
    go: () => {},
    openLevel: () => {},
    startRun: () => {},
    brief: () => {},
    finish: () => {},
    renderMenu: () => {},
    miniMap: () => {},
    nextTourStage: () => {},
    tourBrief: () => {},
    rSteer: () => {},
    rBuild: () => {},
    rStart: () => {},
    rWorld: () => {},
    rBrief: () => {},
    rMini: () => {},
    rHint: () => '',
    rDraw: () => false
  }
};

export const allVehicles = () => (sim.P ? sim.cars.concat([sim.P]) : sim.cars);
