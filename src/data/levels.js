export const LEVELS = [
  {
    id: 'r1',
    no: 'Liten rundkjøring',
    en: 'Village roundabout',
    lanes: 1,
    arms: [90, 0, -90, 180],
    names: ['', 'Skolen', 'Sentrum', 'Stasjonen'],
    traffic: 0.55,
    peds: 0.6,
    bikes: 0.45,
    bus: 0,
    pedScript: 1,
    d: [
      'Single lane, a school crossing and cyclists. Learn give-way and signalling out.',
      'Ett felt, gangfelt ved skolen og syklister. Lær vikeplikt og å blinke ut.'
    ]
  },
  {
    id: 'r2',
    no: 'Tofelts rundkjøring',
    en: 'Two-lane roundabout',
    lanes: 2,
    arms: [90, 0, -90, 180],
    names: ['', 'Sandvika', 'Sentrum', 'Drammen'],
    traffic: 1,
    peds: 0.4,
    bikes: 0.3,
    bus: 0,
    pedScript: 0.7,
    d: [
      'Lane choice, lane changes inside the roundabout and blind-spot checks.',
      'Feltvalg, feltskifte i rundkjøringen og skulderblikk.'
    ]
  },
  {
    id: 'r3',
    no: 'Femarmet rundkjøring',
    en: 'Five-arm roundabout',
    lanes: 2,
    arms: [90, 18, -54, -126, -198],
    names: ['', 'Lysaker', 'Sentrum', 'Bekkestua', 'Ring 3'],
    traffic: 1.1,
    peds: 0.5,
    bikes: 0.35,
    bus: 0.15,
    pedScript: 0.7,
    d: [
      'Five exits to count, buses and busier crossings.',
      'Fem avkjøringer å telle, busser og travlere gangfelt.'
    ]
  },
  {
    id: 'r4',
    no: 'Rushtid',
    en: 'Rush hour',
    lanes: 2,
    arms: [90, 0, -90, 180],
    names: ['', 'Flyplassen', 'Sentrum', 'Bergen'],
    traffic: 1.75,
    peds: 0.9,
    bikes: 0.5,
    bus: 0.25,
    pedScript: 1,
    d: [
      'Heavy traffic, queues, buses and pedestrians everywhere. Stay calm.',
      'Tett trafikk, køer, busser og gående overalt. Hold roen.'
    ]
  },
  {
    id: 'landevei',
    kind: 'road',
    ic: 'road',
    no: 'Landevei',
    en: 'Country road',
    d: [
      '80 km/h with curves and oncoming traffic: a tractor to overtake legally, a village with a crossing, and a moose.',
      '80 km/t med svinger og møtende trafikk: traktor å kjøre forbi lovlig, tettsted med gangfelt og elg.'
    ]
  },
  {
    id: 'by',
    kind: 'road',
    ic: 'city',
    no: 'Bykjøring',
    en: 'City centre, double lanes',
    d: [
      'A bus pulling out, a crossing, traffic lights, a bus lane and a left turn across oncoming traffic.',
      'Buss som kjører ut, gangfelt, lyskryss, kollektivfelt og venstresving foran møtende trafikk.'
    ]
  },
  {
    id: 'motorvei',
    kind: 'road',
    ic: 'mway',
    no: 'Motorvei',
    en: 'Motorway',
    d: [
      'Merge from the on-ramp, keep right, overtake a truck and take the exit.',
      'Flett inn fra påkjøringen, hold til høyre, kjør forbi en lastebil og ta avkjøringen.'
    ]
  },
  {
    id: 'parking',
    kind: 'road',
    ic: 'park',
    no: 'Parkering & rygging',
    en: 'Parking & bay control',
    d: [
      'Low-speed control: stop at a crossing, signal, check mirrors and park cleanly inside the marked bay.',
      'Lavfartskontroll: stopp for gangfelt, blink, sjekk speil og parker pent i oppmerket luke.'
    ]
  },
  {
    id: 'uturn',
    kind: 'road',
    ic: 'round',
    no: 'Vending i tre trinn',
    en: '3-Point Turn & U-Turn',
    d: [
      'Check mirrors, signal, stop in the turning zone, reverse safely and continue.',
      'Sjekk speil, blink, stopp i snusonene, rygg trygt og kjør videre.'
    ]
  },
  {
    id: 'emergency',
    kind: 'road',
    ic: 'check',
    no: 'Nødbrems',
    en: 'Emergency stop',
    d: [
      'Accelerate up to 50 km/h and bring the car to a firm, controlled stop when the examiner calls STOP.',
      'Øk farten til 50 km/t og brems kontrollert til full stans når sensor sier STOPP.'
    ]
  }
];

export const TOUR_STAGES = [
  { levelId: 'r1', task: 1, title: ['Village roundabout · 1st exit', 'Liten rundkjøring · 1. avkjøring'] },
  { levelId: 'r2', task: 3, title: ['Two-lane roundabout · 3rd exit', 'Tofelts rundkjøring · 3. avkjøring'] },
  { levelId: 'by', task: 1, title: ['City centre · Double lanes & lights', 'Bykjøring · To felt og lyskryss'] },
  { levelId: 'r3', task: 4, title: ['Five-arm roundabout · 4th exit', 'Femarmet rundkjøring · 4. avkjøring'] },
  { levelId: 'landevei', task: 1, title: ['Country road · 80 km/h & overtake', 'Landevei · 80 km/t og forbikjøring'] },
  { levelId: 'r4', task: 2, title: ['Rush hour roundabout · 2nd exit', 'Rushtid rundkjøring · 2. avkjøring'] },
  { levelId: 'motorvei', task: 1, title: ['Motorway · Merge, overtake & exit', 'Motorvei · Fletting, forbikjøring og avkjøring'] }
];

export const SPEC = {
  landevei: { nS: 1, nO: 1, W: 34, M: 0, sh: 10, walk: 0 },
  motorvei: { nS: 2, nO: 2, W: 32, M: 24, sh: 16, walk: 0 },
  by: { nS: 2, nO: 2, W: 30, M: 4, sh: 0, walk: 22 },
  parking: { nS: 1, nO: 1, W: 36, M: 0, sh: 26, walk: 16 },
  uturn: { nS: 1, nO: 1, W: 36, M: 0, sh: 12, walk: 16 },
  emergency: { nS: 1, nO: 1, W: 36, M: 0, sh: 12, walk: 16 }
};

export const RCFG = {
  landevei: () => ({
    path: [
      ['S', 700],
      ['A', 900, 18],
      ['S', 500],
      ['A', 700, -22],
      ['S', 1500],
      ['A', 1200, 14],
      ['S', 600],
      ['A', 800, -10],
      ['S', 1600],
      ['A', 900, 12],
      ['S', 1200]
    ],
    limits: [[0, 80], [3300, 60], [4500, 80]],
    center: [[0, 'solid'], [1800, 'dashed'], [3100, 'solid'], [3350, 'dashed'], [4450, 'dashed'], [5800, 'solid']],
    crossings: [3800],
    pedRate: [6, 6],
    village: [3300, 4500],
    tractor: { s: 560, kmh: 35, off: 3150 },
    moose: { s: 5250 },
    onc: [3, 11],
    oncKmh: 78,
    overtake: true,
    end: 6950,
    start: { lane: 0, kmh: 60 },
    signs: [[5000, 'moose']],
    instr: ['Follow the road. Overtake the tractor when it is safe and legal.', 'Følg veien. Kjør forbi traktoren når det er trygt og lovlig.'],
    msgs: [
      [0, ['Follow the road · 80 km/h', 'Følg veien · 80 km/t'], ['Follow the road.', 'Følg veien.']],
      [1700, ['Overtake when safe & legal', 'Kjør forbi når det er trygt'], ['Overtake the tractor when it is safe and legal.', 'Kjør forbi traktoren når det er trygt og lovlig.']],
      [3200, ['Village · 60 km/h', 'Tettsted · 60 km/t'], ['Now entering a village.', 'Nå kommer vi inn i et tettsted.']],
      [4900, ['Watch for wildlife', 'Se opp for vilt'], ['Watch out for wildlife.', 'Følg med på viltet.']]
    ],
    tips: [
      ['Solid yellow centre line: no overtaking. Stay behind the tractor at a safe distance.', 'Heltrukken gul midtlinje: forbikjøring forbudt. Hold avstand bak traktoren.'],
      ['Broken line: overtake only with a long clear view — signal left, check, ◀, pass, signal right, check, ▶.', 'Stiplet linje: kjør forbi bare med lang fri sikt – blink venstre, sjekk, ◀, kjør forbi, blink høyre, sjekk, ▶.'],
      ['Don’t cut in: leave room in front of the tractor before you move back.', 'Ikke skjær inn: ha god avstand foran traktoren før du går tilbake.'],
      ['Drop to 60 in the village and stop for pedestrians at the crossing.', 'Ned til 60 i tettstedet, og stopp for gående ved gangfeltet.'],
      ['Moose warning sign: be ready to brake.', 'Elgfare-skilt: vær klar til å bremse.'],
      ['Keep close to the limit on clear road — crawling can fail you.', 'Hold nær fartsgrensen på fri vei – for lav fart kan gi stryk.']
    ]
  }),
  motorvei: () => ({
    path: [
      ['S', 1400],
      ['A', 3000, 10],
      ['S', 1200],
      ['A', 3000, -10],
      ['S', 2400]
    ],
    limits: [[0, 110]],
    ramp: { m0: 430, sEnd: 960 },
    exit: { s0: 4300, sDiv: 4660 },
    truck: { s: 640, kmh: 70 },
    onc: [1.6, 3],
    oncKmh: 105,
    same: [2.6, 4],
    start: { lane: -1, kmh: 55 },
    signs: [[160, 'mway'], [3700, 'dir'], [4250, 'dir']],
    end: null,
    instr: ['Merge onto the motorway. Take the exit towards Asker.', 'Kjør ut på motorveien. Ta avkjøringen mot Asker.'],
    msgs: [
      [0, ['Merge onto the motorway', 'Kjør inn på motorveien'], ['Merge onto the motorway.', 'Kjør inn på motorveien.']],
      [1300, ['Keep right · overtake if needed', 'Hold til høyre · kjør forbi ved behov'], ['Keep to the right lane, and overtake if needed.', 'Hold deg i høyre felt, og kjør forbi ved behov.']],
      [3500, ['Exit towards Asker', 'Avkjøring mot Asker'], ['Take the next exit towards Asker.', 'Ta neste avkjøring mot Asker.']]
    ],
    tips: [
      ['On the ramp: speed up to match motorway traffic (80–100 km/h). Merging too slowly is a classic fail.', 'På rampen: øk farten til motorveitrafikken (80–100 km/t). For lav fart ved innfletting er en klassisk strykgrunn.'],
      ['Merge when the line turns broken: signal left, shoulder check, ◀ into a gap — you give way.', 'Flett inn når linjen blir stiplet: blink venstre, skulderblikk, ◀ inn i en luke – du har vikeplikt.'],
      ['Keep to the right lane. Use the left lane only to overtake, then move back.', 'Kjør i høyre felt. Venstre felt brukes bare til forbikjøring.'],
      ['Never overtake on the right.', 'Aldri kjør forbi på høyre side.'],
      ['For the exit: signal right, check, ▶ into the exit lane — brake there, not on the motorway.', 'Ved avkjøring: blink høyre, sjekk, ▶ inn i avkjøringsfeltet – brems der, ikke på motorveien.']
    ]
  }),
  by: () => ({
    path: [['S', 3700]],
    limits: [[0, 50]],
    busStop: { s: 760 },
    crossings: [1250],
    pedRate: [3, 4],
    lights: [{ s: 1900 }, { s: 3250, turn: 1 }],
    busLane: { s0: 2300, s1: 3080 },
    onc: [1.8, 3.2],
    oncKmh: 45,
    same: [4, 6],
    crossRate: [2.5, 3],
    start: { lane: 0, kmh: 35 },
    signs: [[2270, 'bus'], [700, 'stop'], [1210, 'cross']],
    turnLimit: 30,
    instr: ['Drive straight ahead, and turn left at the second traffic light towards Sentrum.', 'Kjør rett frem, og sving til venstre i det andre lyskrysset mot Sentrum.'],
    msgs: [
      [0, ['Straight on · 50 km/h', 'Rett frem · 50 km/t'], ['Drive straight ahead.', 'Kjør rett frem.']],
      [1950, ['Bus lane ahead — use the left lane', 'Kollektivfelt – bruk venstre felt'], ['The right lane becomes a bus lane. Use the left lane.', 'Høyre felt blir kollektivfelt. Bruk venstre felt.']],
      [2650, ['Turn left at the lights', 'Sving til venstre i lyskrysset'], ['At the traffic light, turn left towards Sentrum.', 'I lyskrysset skal du svinge til venstre mot Sentrum.']]
    ],
    tips: [
      ['On roads of 60 km/h or less you must let a bus out when it signals from a stop.', 'På veier med 60 km/t eller lavere skal du slippe ut bussen når den blinker ut fra holdeplassen.'],
      ['Stop for anyone on or waiting at the pedestrian crossing.', 'Stopp for alle som går i eller venter ved gangfeltet.'],
      ['Red: stop at the line. Amber: stop if you safely can.', 'Rødt: stopp ved linjen. Gult: stopp hvis du kan gjøre det trygt.'],
      ['The right lane becomes a bus lane (kollektivfelt): move left in good time.', 'Høyre felt blir kollektivfelt: bytt til venstre felt i god tid.'],
      ['Left turn: left lane, signal left, drive into the junction on green and give way to oncoming traffic before turning (◀).', 'Venstresving: venstre felt, blink venstre, kjør inn i krysset på grønt og vik for møtende før du svinger (◀).']
    ]
  }),
  parking: () => ({
    path: [['S', 1350]],
    limits: [[0, 30]],
    crossings: [420],
    pedRate: [4, 5],
    parkBay: { s0: 780, s1: 940, d: 49 },
    onc: [5, 8],
    oncKmh: 28,
    start: { lane: 0, kmh: 22 },
    signs: [[380, 'cross']],
    end: 1120,
    instr: ['Drive calmly in the 30 zone and park in the marked bay on the right.', 'Kjør rolig i 30-sonen og parker i den ledige luken på høyre side.'],
    msgs: [
      [0, ['30 km/h zone · watch for pedestrians', '30-sone · følg med på gående'], ['Drive calmly in the 30 zone.', 'Kjør rolig i 30-sonen.']],
      [520, ['Signal right, check right (D), then ▶ into the bay', 'Blink høyre, sjekk høyre (D), så ▶ inn i luken'], ['Park in the empty bay on the right.', 'Parker i den ledige luken på høyre side.']]
    ],
    tips: [
      ['Keep speed at or below 30 km/h and stop for pedestrians at the crossing.', 'Hold maks 30 km/t og stopp for gående ved gangfeltet.'],
      ['Before pulling into the bay: signal right (E), tap shoulder check (D), then tap ▶.', 'Før du svinger inn i luken: blink høyre (E), ta skulderblikk (D), så trykk ▶.'],
      ['Brake to a full stop inside the marked bay between the parked cars.', 'Brems helt ned til full stans inne i den oppmerkede luken.']
    ]
  }),
  uturn: () => ({
    path: [['S', 1100]],
    limits: [[0, 30]],
    uturnZone: { s0: 360, s1: 560 },
    onc: [5, 8],
    oncKmh: 28,
    start: { lane: 0, kmh: 22 },
    signs: [],
    end: 780,
    instr: ['Drive to the turning zone, signal left, check mirrors, reverse briefly (R), then continue.', 'Kjør til snusonene, blink venstre, sjekk speil, rygg kort (R) og kjør videre.'],
    msgs: [
      [0, ['30 km/h zone · prepare to turn around', '30-sone · gjør klar for vending'], ['Drive to the turning zone.', 'Kjør frem til snusonene.']],
      [330, ['Stop, check mirrors (A/D), reverse (R), then drive on', 'Stopp, sjekk speil (A/D), rygg (R), og kjør videre'], ['Complete your 3-point turn here.', 'Gjennomfør vending i tre trinn her.']]
    ],
    tips: [
      ['Signal left and check both mirrors/blind spots before stopping in the turning zone.', 'Blink til venstre og sjekk begge speil/blindsoner før du stopper i snusonene.'],
      ['Tap Check L (A) or Check R (D), then hold Reverse (R) briefly to practise the 3-point turn.', 'Trykk Sjekk V (A) eller Sjekk H (D), og hold Rygg (R) kort for å øve på vendingen.'],
      ['Drive forward past the zone once clear.', 'Kjør rolig videre når det er klart.']
    ]
  }),
  emergency: () => ({
    path: [['S', 1150]],
    limits: [[0, 50]],
    emergZone: { s0: 480, s1: 720 },
    onc: [5, 8],
    oncKmh: 45,
    start: { lane: 0, kmh: 35 },
    signs: [],
    end: 860,
    instr: ['Accelerate to 50 km/h and stop promptly when the examiner calls STOP.', 'Øk til 50 km/t og brems til full stans når sensor roper STOPP.'],
    msgs: [
      [0, ['Accelerate to 50 km/h', 'Øk farten til 50 km/t'], ['Get up to 50 km/h and stay ready to brake.', 'Kom opp i 50 km/t og vær klar til å bremse.']],
      [480, ['STOP NOW! Brake firmly!', 'STOPP NÅ! Brems bestemt!'], ['STOP!', 'STOPP!']]
    ],
    tips: [
      ['Maintain steady 45–50 km/h until the command.', 'Hold jevn 45–50 km/t frem til kommandoen.'],
      ['When STOP appears, brake firmly to a complete standstill before the end of the zone.', 'Når STOPP vises, brems bestemt til full stans før sonen slutter.']
    ]
  })
};
