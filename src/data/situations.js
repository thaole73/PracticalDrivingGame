export const SITUATIONS = [
  {
    id: 'merge_highway',
    level: 'motorvei',
    title: ['Merging onto high-speed highways', 'Innfletting på motorvei'],
    summary: [
      'Use the entire acceleration lane to match the speed of highway traffic before merging. Check your side mirror and glance over your shoulder to clear your blind spot; never stop at the end of a merge lane unless traffic is completely gridlocked.',
      'Bruk hele akselerasjonsfeltet til å matche farten til motorveitrafikken før du fletter inn. Sjekk sidespeil og ta skulderblikk for å sjekke blindsonen; stopp aldri i enden av feltet med mindre trafikken står helt stille.'
    ],
    steps: [
      ['Accelerate firmly on the ramp to match traffic speed.', 'Akselerer bestemt på påkjøringsrampen opp til trafikkens fart.'],
      ['Signal left, check side mirror and shoulder-check your blind spot.', 'Blink til venstre, sjekk speil og ta skulderblikk i blindsonen.'],
      ['Merge smoothly into a gap without stopping at the end of the lane.', 'Flett mykt inn i en luke uten å stoppe i enden av feltet.']
    ]
  },
  {
    id: 'multi_roundabout',
    level: 'r2',
    title: ['Navigating multi-lane roundabouts', 'Kjøring i tofelts rundkjøring'],
    summary: [
      'Choose your lane before entering based on your exit (typically the right lane for turning right or going straight, and the left lane for turning left or making a U-turn). Yield to all lanes of traffic already inside the circle, and signal right just as you pass the exit before yours.',
      'Velg felt tidlig før innkjøring ut fra hvor du skal ut (høyre felt til høyre eller rett frem, venstre felt til venstre eller U-sving). Vik for alle felt som allerede er i rundkjøringen, og blink til høyre på høyde med avkjøringen før din.'
    ],
    steps: [
      ['Pick right or left lane well before the solid approach line.', 'Velg høyre eller venstre felt i god tid før heltrukken linje.'],
      ['Give way to all circulating lanes already in the roundabout.', 'Vik for all trafikk som allerede er inne i rundkjøringen.'],
      ['Signal right as you pass the exit before yours and shoulder-check before moving out.', 'Blink høyre på høyde med avkjøringen før din, og ta skulderblikk før du flytter ut.']
    ]
  },
  {
    id: 'rain_snow_fog',
    level: 'landevei',
    title: ['Driving in heavy rain, snow, or fog', 'Kjøring i kraftig regn, snø eller tåke'],
    summary: [
      'Double your normal following distance to at least 6 seconds to account for reduced tire grip and longer braking distances. Turn on your low-beam headlights (never high beams in fog or heavy snow, which reflect back and blind you) and avoid using cruise control on wet or icy roads.',
      'Doble avstanden til bilen foran til minst 6 sekunder på grunn av dårligere veigrep og lengre bremselengde. Bruk nærlys (aldri fjernlys i tåke eller tett snøvær, da lyset reflekteres og blender deg) og unngå cruisekontroll på vått eller glatt føre.'
    ],
    steps: [
      ['Keep at least a 6-second following distance.', 'Hold minst 6 sekunders avstand til bilen foran.'],
      ['Use low-beam headlights — never high beams in fog or heavy snow.', 'Bruk nærlys – aldri fjernlys i tåke eller tett snøvær.'],
      ['Turn off cruise control on wet, slushy, or icy roads.', 'Slå av cruisekontroll på våte, slapsede eller glatte veier.']
    ]
  },
  {
    id: 'sudden_stops_tailgaters',
    level: 'landevei',
    title: ['Handling sudden stops and tailgaters', 'Plutselige stopp og biler som ligger tett'],
    summary: [
      'Keep a minimum 3-to-4-second buffer behind the car ahead so you never have to slam on your brakes. If someone is tailgating you, do not brake-check or speed up; maintain a steady speed or safely change lanes to let them pass.',
      'Hold minst 3–4 sekunders luke til bilen foran slik at du slipper å bråbremse. Hvis noen ligger tett bak deg, ikke bråbrems eller øk farten; hold jevn fart eller skift felt trygt slik at de kan kjøre forbi.'
    ],
    steps: [
      ['Maintain a 3–4 second buffer ahead of you.', 'Hold minst 3–4 sekunders avstand forover.'],
      ['Never brake-check or speed up when tailgated.', 'Ikke «brake-check» eller gi gass når noen presser deg bakfra.'],
      ['Hold a steady speed or move aside safely to let them pass.', 'Hold jevn fart eller slipp dem forbi på et trygt sted.']
    ]
  },
  {
    id: 'parallel_parking',
    level: 'parking',
    title: ['Parallel parking and tight spaces', 'Lukeparkering og trange plasser'],
    summary: [
      'Signal early so drivers behind you know you are stopping, then pull up parallel to the car in front of the open space. Use your mirrors and rear camera as guides, but always turn your head to physically check all corners of your vehicle to avoid clipping adjacent bumpers.',
      'Blink tidlig så biler bak forstår at du skal stoppe, og legg deg parallelt med bilen foran luken. Bruk speil og ryggekamera som støtte, men snu alltid hodet og sjekk alle hjørner fysisk så du ikke treffer andre støtfangere.'
    ],
    steps: [
      ['Signal early and align parallel to the front reference car.', 'Blink tidlig og legg deg parallelt med bilen foran luken.'],
      ['Use mirrors and camera as guides, not your only check.', 'Bruk speil og kamera som hjelpemiddel, ikke som eneste sjekk.'],
      ['Turn your head to check all vehicle corners at low speed.', 'Snu hodet og sjekk alle hjørner i lav fart.']
    ]
  },
  {
    id: 'night_driving',
    level: 'landevei',
    title: ['Driving at night', 'Kjøring i mørket'],
    summary: [
      'Slow down slightly so you do not overdrive your headlights—meaning you can stop within the distance your lights illuminate. If an oncoming driver leaves their high beams on, avert your gaze slightly toward the white line on the right edge of your lane to preserve your night vision.',
      'Senk farten litt slik at du alltid kan stoppe innenfor den strekningen lysene dine lyser opp. Hvis en møtende bil glemmer å blende ned fjernlyset, fest blikket lett mot den hvite kantlinjen til høyre for å bevare nattsynet.'
    ],
    steps: [
      ['Adjust speed so you can stop within your headlight reach.', 'Tilpass farten slik at du kan stoppe innenfor lyskjeglen.'],
      ['Dip high beams early for oncoming cars and when following closely.', 'Blend ned fjernlys tidlig ved møte og når du ligger bak noen.'],
      ['Look slightly toward the right white edge line if dazzled.', 'Se lett mot den hvite høyre kantlinjen hvis du blir blendet.']
    ]
  },
  {
    id: 'trucks_buses',
    level: 'motorvei',
    title: ['Sharing the road with large trucks and buses', 'Samhandling med store lastebiler og busser'],
    summary: [
      'Commercial trucks have massive blind spots (directly behind them, immediately in front, and along both sides) and require wide turns. Never linger beside a truck while passing, and wait until you can see the entire front of the truck in your rearview mirror before pulling back into its lane.',
      'Tunge kjøretøy har store blindsoner (rett bak, rett foran og langs begge sider) og trenger stor plass i svinger. Bli aldri liggende på siden av en lastebil under forbikjøring, og vent til du ser hele fronten på lastebilen i bakspeilet før du legger deg inn igjen.'
    ],
    steps: [
      ['Stay out of blind spots behind, in front of, and beside trucks.', 'Hold deg unna blindsonene bak, foran og langs sidene.'],
      ['Give extra room at junctions where trucks swing wide.', 'Gi ekstra plass i kryss der store kjøretøy svinger vidt.'],
      ['Pass decisively and wait until the truck’s full front is in your mirror before merging back.', 'Kjør bestemt forbi og vent til hele fronten synes i bakspeilet før du går tilbake.']
    ]
  },
  {
    id: 'distractions',
    level: 'theory',
    title: ['Handling distractions (passengers and phones)', 'Håndtering av distraksjoner (mobil og passasjerer)'],
    summary: [
      'Set your navigation, climate controls, and music before putting the car in drive, and put your phone on Do Not Disturb. Limit the number of passengers during your first few months, as peer conversation is one of the highest-risk distractions for new drivers.',
      'Still inn navigasjon, klima og musikk før du setter bilen i gir, og sett mobilen på Ikke forstyrr. Begrens antall passasjerer de første månedene, siden livlig prat i bilen er en av de største risikofaktorene for ferske sjåfører.'
    ],
    steps: [
      ['Configure navigation, climate, and audio before moving.', 'Still inn GPS, varme og lyd før du kjører av gårde.'],
      ['Put your phone on Do Not Disturb while driving.', 'Sett telefonen på Ikke forstyrr under kjøring.'],
      ['Keep passenger distractions low, especially in new or busy traffic.', 'Hold ro i bilen og begrens passasjerstøy i krevende trafikk.']
    ]
  },
  {
    id: 'unprotected_left',
    level: 'by',
    title: ['Executing unprotected left turns', 'Ubeskyttet venstresving i kryss'],
    summary: [
      'Wait behind the crosswalk—not halfway into the intersection—if your view of oncoming traffic is blocked. Keep your front wheels pointed straight ahead while waiting; if you are rear-ended with your wheels already turned left, your car will be pushed directly into oncoming traffic.',
      'Vent før fotgjengerfeltet hvis sikten mot møtende er blokkert, og hold forhjulene pekende rett frem mens du venter på luke. Blir du påkjørt bakfra med hjulene svingt mot venstre, dyttes bilen rett ut i møtende trafikk.'
    ],
    steps: [
      ['Don’t creep forward if oncoming visibility is blocked.', 'Ikke kryp frem hvis sikten mot møtende er sperret.'],
      ['Keep front wheels straight ahead while waiting to turn.', 'Hold forhjulene rett frem mens du venter på å svinge.'],
      ['Give way to all oncoming traffic before turning smoothly.', 'Vik for all møtende trafikk før du svinger rolig over.']
    ]
  },
  {
    id: 'emergency_vehicles',
    level: 'by',
    title: ['Responding to emergency vehicles', 'Utrykningskjøretøy med blålys og sirene'],
    summary: [
      'The moment you hear a siren or see flashing lights, check your mirrors, signal, and pull smoothly to the right edge of the road to come to a complete stop. Never stop inside an intersection or block a driveway, and wait until the emergency vehicle has passed before checking traffic and re-entering the lane.',
      'Med én gang du hører sirene eller ser blålys: sjekk speilene, blink til høyre, trekk rolig inn til høyre veikant og stopp helt. Stopp aldri inne i et kryss eller foran en innkjørsel, og sjekk trafikken nøye før du kjører ut igjen.'
    ],
    steps: [
      ['Check mirrors, signal right, and pull smoothly to the right kerb.', 'Sjekk speil, blink høyre og trekk rolig inntil høyre kant.'],
      ['Come to a complete stop clear of intersections and driveways.', 'Stopp helt uten å sperre kryss eller avkjørsler.'],
      ['Wait until it passes, check blind spots, and re-enter safely.', 'Vent til det har passert, sjekk blindsone og kjør rolig ut igjen.']
    ]
  },
  {
    id: 'u_turn',
    level: 'by',
    title: ['Executing a safe U-turn (or 3-point turn)', 'Trygg U-sving (eller vending i tre trinn)'],
    summary: [
      'Choose a spot with clear visibility in both directions where U-turns are legal (never on motorways, motor vehicle roads, or near blind curves/hilltops). Signal early, check mirrors and both blind spots, yield to all traffic and pedestrians, and complete the turn smoothly without blocking the road.',
      'Velg et sted med god sikt begge veier der det er lovlig å snu (aldri på motorveg, motortrafikkveg eller i uoversiktlige svinger/bakketopper). Blink tidlig, sjekk speil og begge blindsoner, vik for all trafikk og gående, og snu smidig uten å sperre vegen.'
    ],
    steps: [
      ['Confirm U-turns are legal and you have full sightlines in both directions.', 'Sjekk at det er lovlig å snu og at du har fri sikt begge veier.'],
      ['Signal, check mirrors and shoulder-check both blind spots before turning.', 'Blink, sjekk speil og ta skulderblikk til begge sider før du svinger.'],
      ['Yield to all oncoming, following, and crossing road users (use reverse if doing a 3-point turn).', 'Vik for all møtende, bakenforliggende og kryssende trafikk (bruk revers ved vending i tre trinn).']
    ]
  }
];
