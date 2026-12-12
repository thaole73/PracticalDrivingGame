export const PARTS = {
  cockpit: [
    {
      x: 200,
      y: 31,
      n: ['Rear-view mirror', 'Innvendig speil'],
      d: ['Shows what is directly behind. Set it before you drive.', 'Viser hva som er rett bak. Still det før du kjører.'],
      tip: ['Mirror → shoulder check → act. Mirrors alone miss the blind spot.', 'Speil → skulderblikk → handling. Speilene alene dekker ikke blindsonen.']
    },
    {
      x: 384,
      y: 134,
      n: ['Side mirror', 'Sidespeil'],
      d: ['Shows the lane beside and behind you.', 'Viser feltet ved siden av og bak deg.'],
      tip: ['Set it so you just see the side of your own car.', 'Still det slik at du så vidt ser siden av bilen.']
    },
    {
      x: 112,
      y: 172,
      n: ['Speedometer', 'Speedometer'],
      d: ['Your speed in km/h.', 'Farten din i km/t.'],
      tip: ['The examiner watches for both speeding and driving far too slowly.', 'Sensor ser etter både for høy fart og for lav fart.']
    },
    {
      x: 190,
      y: 172,
      n: ['Rev counter', 'Turteller'],
      d: ['Engine speed. Helps you change gear at the right time.', 'Motorens turtall. Hjelper deg å gire riktig.'],
      tip: ['In an automatic, you mainly use it to sense engine load.', 'I automat bruker du den mest for å kjenne belastningen.']
    },
    {
      x: 151,
      y: 154,
      n: ['Warning lamps', 'Varsellamper'],
      d: ['Red = stop safely now. Yellow = check soon. Green/blue = information.', 'Rødt = stopp trygt nå. Gult = sjekk snart. Grønt/blått = informasjon.'],
      tip: ['Blue lamp = high beam on.', 'Blått lys = fjernlys på.']
    },
    {
      x: 62,
      y: 195,
      n: ['Indicator stalk', 'Blinklyshendel'],
      d: ['Up for right, down for left. Also high beam on most cars.', 'Opp for høyre, ned for venstre. Også fjernlys på de fleste biler.'],
      tip: ['Signal in good time — before you brake and move.', 'Blink i god tid – før du bremser og flytter deg.']
    },
    {
      x: 240,
      y: 195,
      n: ['Wiper stalk', 'Viskerhendel'],
      d: ['Wipers and washer fluid.', 'Vindusvisker og spylervæske.'],
      tip: ['Show both front and rear wipers in the safety check.', 'Vis både frontvisker og bakvisker i sikkerhetskontrollen.']
    },
    {
      x: 30,
      y: 206,
      n: ['Light switch', 'Lysbryter'],
      d: ['Daytime lights, dipped beam, fog lights.', 'Kjørelys, nærlys, tåkelys.'],
      tip: ['Lights must be on at all times when driving in Norway.', 'Lys skal alltid være på når du kjører i Norge.']
    },
    {
      x: 151,
      y: 236,
      n: ['Steering wheel & horn', 'Ratt og horn'],
      d: ['Hold at quarter-to-three. Press the centre for the horn.', 'Hold på kvart på tre. Trykk midt på for horn.'],
      tip: ['Horn only to warn of danger.', 'Horn bare for å varsle fare.']
    },
    {
      x: 296,
      y: 131,
      n: ['Hazard warning button', 'Nødsignalknapp'],
      d: ['All indicators flash together.', 'Alle blinklys blinker samtidig.'],
      tip: ['Use when stopped where you are a danger or obstacle.', 'Brukes når bilen står til fare eller hinder.']
    },
    {
      x: 296,
      y: 221,
      n: ['Defroster', 'Defroster'],
      d: ['Blows air on the windscreen to clear mist and ice.', 'Blåser luft på frontruta mot dugg og is.'],
      tip: ['With A/C and fresh air it clears fastest.', 'Med AC og friskluft går det raskest.']
    },
    {
      x: 297,
      y: 262,
      n: ['Gear selector', 'Girspak'],
      d: ['P–R–N–D in an automatic; gears 1–6 + R in a manual.', 'P–R–N–D i automat; gir 1–6 + R i manuell.'],
      tip: ['Foot on the brake when you select D or R.', 'Fot på bremsen når du velger D eller R.']
    },
    {
      x: 339,
      y: 298,
      n: ['Parking brake', 'Parkeringsbrems'],
      d: ['Holds the car when parked. Often an electric button.', 'Holder bilen når den står. Ofte en elektrisk knapp.'],
      tip: ['A lamp shows when it is on — don’t drive off with it applied.', 'En lampe viser når den er på – ikke kjør med den på.']
    },
    {
      x: 141,
      y: 295,
      n: ['Brake pedal', 'Bremsepedal'],
      d: ['Middle pedal (wide in automatics). Right foot only.', 'Midtre pedal (bred i automat). Bare høyre fot.'],
      tip: ['Brake early and smoothly — harsh braking is noted.', 'Brems tidlig og jevnt – bråbremsing blir notert.']
    },
    {
      x: 180,
      y: 294,
      n: ['Accelerator', 'Gasspedal'],
      d: ['Right pedal: controls speed.', 'Høyre pedal: styrer farten.'],
      tip: ['Smooth acceleration back to the limit after junctions.', 'Jevn akselerasjon opp til fartsgrensen etter kryss.']
    },
    {
      x: 22,
      y: 251,
      n: ['Bonnet release', 'Panserhendel'],
      d: ['Opens the bonnet for the engine checks.', 'Åpner panseret for motorkontrollene.'],
      tip: ['Then find the second catch at the front of the bonnet.', 'Finn deretter den andre sperren foran på panseret.']
    }
  ],
  engine: [
    {
      x: 93,
      y: 58,
      n: ['Brake fluid reservoir', 'Bremsevæskebeholder'],
      d: ['Small reservoir, usually by the driver’s side bulkhead.', 'Liten beholder, som regel ved spruteveggen på førersiden.'],
      tip: ['Level between MIN and MAX — don’t open it.', 'Nivå mellom MIN og MAX – ikke åpne.']
    },
    {
      x: 147,
      y: 66,
      n: ['Oil dipstick', 'Peilepinne'],
      d: ['Yellow handle. Shows the engine oil level.', 'Gult håndtak. Viser oljenivået.'],
      tip: ['Level ground, engine off a while; read between the marks.', 'Vannrett, motor av en stund; les av mellom merkene.']
    },
    {
      x: 232,
      y: 198,
      n: ['Oil filler cap', 'Oljepåfyllingslokk'],
      d: ['Where engine oil is topped up.', 'Her fylles motorolje.'],
      tip: ['Use the oil type in the owner’s manual.', 'Bruk oljetypen i instruksjonsboka.']
    },
    {
      x: 318,
      y: 80,
      n: ['Coolant expansion tank', 'Ekspansjonstank'],
      d: ['Holds coolant; see-through with MIN/MAX marks.', 'Inneholder kjølevæske; gjennomsiktig med MIN/MAX.'],
      tip: ['Only check and open when the engine is cold.', 'Sjekk og åpne bare når motoren er kald.']
    },
    {
      x: 334,
      y: 196,
      n: ['Washer fluid', 'Spylervæske'],
      d: ['Blue cap with a windscreen symbol.', 'Blått lokk med frontrute-symbol.'],
      tip: ['Winter fluid with antifreeze.', 'Vinterspylervæske med frostvæske.']
    },
    {
      x: 76,
      y: 168,
      n: ['Battery', 'Batteri'],
      d: ['12 V battery. Red is plus, black is minus.', '12 V batteri. Rødt er pluss, svart er minus.'],
      tip: ['Red battery lamp while driving = charging fault.', 'Rød batterilampe under kjøring = feil på ladingen.']
    }
  ]
};

export const POLESTAR_PARTS = {
  cockpit: [
    {
      x: 200,
      y: 29,
      n: ['Frameless rear-view mirror', 'Rammeløst innvendig speil'],
      d: ['Auto-dimming mirror showing directly behind.', 'Automatisk nedblendbart speil som viser rett bak.'],
      tip: ['Mirror → shoulder check → act. Mirrors alone miss the blind spot.', 'Speil → skulderblikk → handling. Speilene alene dekker ikke blindsonen.']
    },
    {
      x: 384,
      y: 133,
      n: ['Side mirror', 'Sidespeil'],
      d: ['Frameless heated mirror with blind-spot indicator.', 'Rammeløst speil med varme og blindsonevarsel.'],
      tip: ['Always do a physical shoulder check — never trust blind-spot lamps alone.', 'Ta alltid et fysisk skulderblikk – stol aldri bare på blindsonevarsling.']
    },
    {
      x: 113,
      y: 168,
      n: ['Digital speedometer', 'Digitalt speedometer'],
      d: ['12.3" driver display showing speed in km/h and speed-limit sign.', '12,3" førerdisplay som viser fart i km/t og fartsgrenseskilt.'],
      tip: ['The examiner watches for both speeding and driving far too slowly.', 'Sensor ser etter både for høy fart og for lav fart.']
    },
    {
      x: 192,
      y: 168,
      n: ['Battery & range meter', 'Batteri- og rekkeviddemåler'],
      d: ['Shows state of charge (%) and remaining range in km.', 'Viser batteriprosent (%) og gjenstående rekkevidde i km.'],
      tip: ['Know your winter range — cold weather and motorway speeds use more.', 'Kjenn rekkevidden om vinteren – kulde og motorveifart bruker mer strøm.']
    },
    {
      x: 151,
      y: 154,
      n: ['Warning lamps', 'Varsellamper'],
      d: ['Red = stop safely now. Yellow = check soon. Blue = high beam.', 'Rødt = stopp trygt nå. Gult = sjekk snart. Blått = fjernlys.'],
      tip: ['Explain what red vs yellow warning lamps mean if asked.', 'Forklar forskjellen på rød og gul varsellampe hvis sensor spør.']
    },
    {
      x: 62,
      y: 195,
      n: ['Indicator & light stalk', 'Blinklys- og lyshendel'],
      d: ['Indicators, auto high beam and dipped beam control.', 'Blinklys, automatisk fjernlys og nærlys.'],
      tip: ['Signal in good time — before you brake and move.', 'Blink i god tid – før du bremser og flytter deg.']
    },
    {
      x: 240,
      y: 195,
      n: ['Wiper stalk', 'Viskerhendel'],
      d: ['Front wipers, rain sensor and windscreen washer.', 'Frontviskere, regnsensor og spylervæske.'],
      tip: ['Know how to turn off auto wipers or trigger a single wipe.', 'Vis hvordan du aktiverer viskere og spyler i sikkerhetskontrollen.']
    },
    {
      x: 151,
      y: 236,
      n: ['Polestar steering wheel & horn', 'Polestar-ratt og horn'],
      d: ['Hold at quarter-to-three. Centre pad sounds the horn.', 'Hold kvart på tre. Trykk midt på for horn.'],
      tip: ['Horn only to warn of danger.', 'Horn bare for å varsle fare.']
    },
    {
      x: 299,
      y: 166,
      n: ['11.2" centre touchscreen', '11,2" midtskjerm'],
      d: ['Google Maps, defroster/climate, one-pedal drive & mirrors.', 'Google Maps, defroster/klima, enpedalkjøring og speil.'],
      tip: ['Set climate, defroster and one-pedal drive before driving off.', 'Still inn klima, defroster og enpedalkjøring før du kjører av gårde.']
    },
    {
      x: 299,
      y: 230,
      n: ['Hazard warning button', 'Nødsignalknapp'],
      d: ['All indicators flash together.', 'Alle blinklys blinker samtidig.'],
      tip: ['Use when stopped where you are a danger or obstacle.', 'Brukes når bilen står til fare eller hinder.']
    },
    {
      x: 299,
      y: 262,
      n: ['Polestar gear selector', 'Polestar-girvelger'],
      d: ['Hex-faceted R–N–D selector. Tap P button for Park.', 'Sekskantet R–N–D-velger. Trykk på P-knappen for Park.'],
      tip: ['Foot on the brake when shifting between R and D.', 'Fot på bremsen når du skifter mellom R og D.']
    },
    {
      x: 343,
      y: 296,
      n: ['Electronic parking brake', 'Elektrisk parkeringsbrems'],
      d: ['Engages automatically in P, or pull/press manually.', 'Aktiveres automatisk i P, eller brukes manuelt.'],
      tip: ['A red P lamp shows when applied.', 'Rød P-lampe viser når den er på.']
    },
    {
      x: 141,
      y: 295,
      n: ['Brake pedal', 'Bremsepedal'],
      d: ['Wide EV brake pedal. Always use your right foot.', 'Bred elbil-bremsepedal. Bruk alltid høyre fot.'],
      tip: ['Even with one-pedal regen, keep your foot ready over the brake.', 'Selv med enpedalkjøring må du være klar på bremsen.']
    },
    {
      x: 180,
      y: 294,
      n: ['Accelerator (one-pedal)', 'Gasspedal (enpedalkjøring)'],
      d: ['Controls power and regenerative braking when lifted.', 'Styrer pådrag og regenerativ bremsing når du slipper opp.'],
      tip: ['Ease off smoothly so passengers don’t feel jerky regen.', 'Slipp opp jevnt så bremsingen blir myk.']
    },
    {
      x: 22,
      y: 251,
      n: ['Bonnet release', 'Panserhendel'],
      d: ['Pull twice (or pull + front catch) to open the frunk.', 'Trekk for å åpne panseret og frunken foran.'],
      tip: ['Know where the washer fluid and brake fluid are under the bonnet.', 'Vit hvor spylervæske og bremsevæske sitter under panseret.']
    }
  ],
  engine: [
    {
      x: 85,
      y: 66,
      n: ['Brake fluid reservoir', 'Bremsevæskebeholder'],
      d: ['Translucent tank by the driver’s side bulkhead.', 'Gjennomsiktig beholder ved torpedoveggen på førersiden.'],
      tip: ['Level between MIN and MAX — never open the cap yourself.', 'Nivå mellom MIN og MAX – ikke åpne lokket selv.']
    },
    {
      x: 68,
      y: 106,
      n: ['High-voltage warning', 'Høyspenningsadvarsel'],
      d: ['Marks orange 400 V EV cables — never touch.', 'Markerer oransje 400 V høyspentkabler – må aldri røres.'],
      tip: ['Only certified technicians service high-voltage components.', 'Kun fagfolk skal røre høyspentkomponenter.']
    },
    {
      x: 66,
      y: 174,
      n: ['12 V auxiliary battery', '12 V hjelpebatteri'],
      d: ['Powers lights, locks and electronics (separate from drive battery).', 'Driver lys, låser og elektronikk (atskilt fra fremdriftsbatteriet).'],
      tip: ['If 12 V dies, the car won’t boot even if the main battery is full.', 'Hvis 12 V er tomt, starter ikke bilen selv om hovedbatteriet er fullt.']
    },
    {
      x: 161,
      y: 160,
      n: ['Frunk & tyre repair kit', 'Frunk og dekkreparasjonssett'],
      d: ['Front storage compartment holding compressor & sealant.', 'Oppbevaringsrom foran med kompressor og tetningsmiddel.'],
      tip: ['Also a great place to store your charging cable and warning triangle.', 'Et praktisk sted å oppbevare ladekabel og varseltrekant.']
    },
    {
      x: 234,
      y: 160,
      n: ['Towing eye', 'Slepekrok'],
      d: ['Screws into the bumper if the car needs recovery.', 'Skrues inn i støtfangeren hvis bilen må taues.'],
      tip: ['EVs should normally be transported on a flatbed, not towed far.', 'Elbiler bør normalt fraktes på plan, ikke slepes langt.']
    },
    {
      x: 320,
      y: 78,
      n: ['Thermal coolant tank', 'Kjølevæsketank (batteri/motor)'],
      d: ['Cools the EV battery, inverter and cabin heater.', 'Kjøler batteri, inverter og varmeapparat.'],
      tip: ['Check level between MIN and MAX when cold.', 'Sjekk nivået mellom MIN og MAX når systemet er kaldt.']
    },
    {
      x: 334,
      y: 180,
      n: ['Washer fluid', 'Spylervæske'],
      d: ['Blue cap with windscreen symbol.', 'Blått lokk med frontrute-symbol.'],
      tip: ['Use winter washer fluid with antifreeze in Norway.', 'Bruk vinterspylervæske med frostvæske i Norge.']
    },
    {
      x: 200,
      y: 260,
      n: ['Bonnet safety catch', 'Pansersperre'],
      d: ['Secondary latch at the front edge of the bonnet.', 'Ekstra sperre i forkant av panseret.'],
      tip: ['Close firmly and check that the bonnet warning lamp is off.', 'Lukk ordentlig og sjekk at panservarselet slukker.']
    }
  ]
};

export const CAR_BRANDS = [
  { id: 'polestar', label: ['Polestar 2 (EV)', 'Polestar 2 (Elbil)'], parts: POLESTAR_PARTS },
  { id: 'standard', label: ['VW Golf (1.5 TSI)', 'VW Golf (1.5 TSI)'], parts: PARTS }
];
