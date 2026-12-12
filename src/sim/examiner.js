import { $ } from '../core/utils.js';
import { tr, recordFault } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { pop, toast } from '../core/fx.js';
import { F, REW, PEN } from '../data/faults.js';
import { modal } from '../ui/modal.js';
import { sim } from './state.js';

export function reward(id, pts) {
  if (sim.demo || sim.done) return;
  sim.RUN.pts += pts;
  sim.RUN.log.push({ id, pts });
  if (sim.mode !== 'test') {
    pop(`+${pts} · ${tr(REW[id])}`, 'good');
    sfx('good');
  }
}

export function flag(id, ctx) {
  if (sim.done) return;
  if (id !== 'collision' && sim.once[id]) return;
  sim.once[id] = 1;
  const f = F[id];
  sim.faults.push(id);
  if (sim.demo) {
    toast(tr(f.t), 'note');
    return;
  }
  recordFault(id);
  const pen = PEN[f.sev];
  sim.RUN.pts += pen;
  sim.RUN.log.push({ id, pts: pen });
  if (ctx && ctx.car) sim.cars = sim.cars.filter((c) => c !== ctx.car);
  if (ctx && ctx.ped) sim.peds = sim.peds.filter((p) => p !== ctx.ped);
  if (sim.mode === 'test') {
    if (id === 'collision' || id === 'ped_hit') {
      sfx('bad');
      sim.hooks.finish(true);
    }
    return;
  }
  pop(`${pen} · ${tr(f.t)}`, 'bad');
  sfx('bad');
  if (f.sev === 'note') {
    toast(tr(f.t), 'note');
    return;
  }
  sim.paused = true;
  sim.inp.gas = sim.inp.brake = sim.inp.rev = false;
  const mod = $('#modal');
  if (!mod || !mod.hidden) return;
  modal(
    () =>
      `<span class="sev fail">${tr(['Stryk — would fail the test', 'Stryk – ville gitt ikke bestått'])}</span><h2>${tr(f.t)}</h2><h3>${tr(['What happened', 'Hva skjedde'])}</h3><p>${tr(f.what)}</p><h3>${tr(['Why it fails', 'Hvorfor det er stryk'])}</h3><p>${tr(f.why)}</p><h3>${tr(['Do this instead', 'Gjør dette i stedet'])}</h3><p>${tr(f.fix)}</p><div class="row">${sim.snapshots?.length ? `<button class="btn primary" data-m="rewind">↺ ${tr(['Rewind 5s', 'Spol tilbake 5s'])}</button>` : ''}<button class="btn ${sim.snapshots?.length ? 'tan' : 'primary'}" data-m="demo">${tr(['Watch the correct way', 'Se riktig måte'])}</button><button class="btn" data-m="retry">${tr(['Try again', 'Prøv igjen'])}</button><button class="btn" data-m="keep">${tr(['Keep driving', 'Kjør videre'])}</button></div>`
  );
}
