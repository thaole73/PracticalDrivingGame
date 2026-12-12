export const THEORY = [
  {
    c: ['Signs', 'Skilt'],
    sign: 'yield',
    q: ['What does this sign mean?', 'Hva betyr dette skiltet?'],
    o: [
      ['Give way to traffic on the road you are entering, from both directions.', 'Vikeplikt for trafikk på veien du kjører inn på, fra begge retninger.'],
      ['Stop is always required.', 'Du må alltid stoppe.'],
      ['You have priority.', 'Du har forkjørsrett.']
    ],
    w: ['You only need to stop if traffic requires it — but slow down early and look both ways.', 'Du må bare stoppe hvis trafikken krever det – men senk farten tidlig og se til begge sider.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'stop',
    q: ['What must you do at this sign?', 'Hva må du gjøre ved dette skiltet?'],
    o: [
      ['Come to a complete stop at the line, then give way.', 'Stoppe helt ved stopplinjen, og deretter vike.'],
      ['Slow down to walking pace.', 'Senke farten til gangfart.'],
      ['Stop only if there is traffic.', 'Stoppe bare hvis det er trafikk.']
    ],
    w: ['Rolling through a stop sign is a classic test fail even with no traffic.', 'Å rulle gjennom et stoppskilt er en klassisk strykgrunn, selv uten trafikk.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'priority',
    q: ['What does this yellow diamond mean?', 'Hva betyr dette gule skiltet?'],
    o: [
      ['Priority road: traffic from side roads must give way to you.', 'Forkjørsvei: trafikk fra sideveier har vikeplikt for deg.'],
      ['Danger ahead.', 'Fare fremover.'],
      ['End of speed limit.', 'Slutt på fartsgrense.']
    ],
    w: ['Priority still means you watch out — someone may not give way.', 'Forkjørsrett betyr fortsatt at du må følge med – noen kan unnlate å vike.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'endpri',
    q: ['And this one?', 'Og dette?'],
    o: [
      ['End of the priority road — normal rules (often the right-hand rule) apply again.', 'Slutt på forkjørsvei – vanlige regler (ofte høyreregelen) gjelder igjen.'],
      ['Road closed.', 'Veien er stengt.'],
      ['Motorway begins.', 'Motorvei begynner.']
    ],
    w: ['After this sign, be ready to give way to traffic from the right.', 'Etter dette skiltet må du være klar til å vike for trafikk fra høyre.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'cross',
    q: ['You see this sign. What must you do at the crossing?', 'Du ser dette skiltet. Hva må du gjøre ved gangfeltet?'],
    o: [
      ['Give way to pedestrians who are on or about to step onto the crossing.', 'Vike for gående som er i eller på vei ut i gangfeltet.'],
      ['Pedestrians must wait for cars.', 'Gående må vente på bilene.'],
      ['Sound the horn and continue.', 'Tute og kjøre videre.']
    ],
    w: ['Adjust your speed early so you can stop smoothly — the examiner watches your approach.', 'Tilpass farten tidlig så du kan stoppe rolig – sensor ser på hvordan du nærmer deg.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'noentry',
    q: ['What does this sign mean?', 'Hva betyr dette skiltet?'],
    o: [
      ['No entry for vehicles.', 'Innkjøring forbudt.'],
      ['Parking forbidden.', 'Parkering forbudt.'],
      ['One-way street ahead.', 'Enveiskjøring fremover.']
    ],
    w: ['Often seen at the exit end of one-way streets.', 'Står ofte i enden av enveiskjørte gater.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'round',
    q: ['What does the blue roundabout sign tell you?', 'Hva forteller det blå rundkjøringsskiltet?'],
    o: [
      ['Roundabout: drive anticlockwise around the island.', 'Rundkjøring: kjør mot klokka rundt midtøya.'],
      ['You have priority in the junction.', 'Du har forkjørsrett i krysset.'],
      ['U-turn forbidden.', 'Forbudt å snu.']
    ],
    w: ['It is usually combined with a give-way sign: traffic already in the roundabout has priority.', 'Det står som regel sammen med vikepliktskilt: trafikken i rundkjøringen har forkjørsrett.']
  },
  {
    c: ['Speed', 'Fart'],
    q: ['What is the general speed limit in built-up areas (tettbygd strøk)?', 'Hva er generell fartsgrense i tettbygd strøk?'],
    o: [['50 km/h', '50 km/t'], ['60 km/h', '60 km/t'], ['40 km/h', '40 km/t']],
    w: ['Signs can set lower or higher limits — 30 km/h zones near schools are common.', 'Skilt kan gi lavere eller høyere grense – 30-soner ved skoler er vanlig.']
  },
  {
    c: ['Speed', 'Fart'],
    q: ['What is the general speed limit outside built-up areas?', 'Hva er generell fartsgrense utenfor tettbygd strøk?'],
    o: [['80 km/h', '80 km/t'], ['90 km/h', '90 km/t'], ['70 km/h', '70 km/t']],
    w: ['Higher limits, up to 110 km/h on some motorways, are always signed.', 'Høyere grenser, opptil 110 km/t på enkelte motorveier, er alltid skiltet.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    q: ['Unmarked junction, a car comes from your right. Who gives way?', 'Uregulert kryss, en bil kommer fra høyre. Hvem har vikeplikt?'],
    o: [
      ['You — the right-hand rule (høyreregelen).', 'Du – høyreregelen.'],
      ['The other car.', 'Den andre bilen.'],
      ['Whoever is faster.', 'Den som er raskest.']
    ],
    w: ['Watch for signs: a priority road or give-way sign overrides the right-hand rule.', 'Se etter skilt: forkjørsvei eller vikepliktskilt overstyrer høyreregelen.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    q: ['In a roundabout with a give-way sign, who has priority?', 'I en rundkjøring med vikepliktskilt, hvem har forkjørsrett?'],
    o: [
      ['Traffic already in the roundabout.', 'Trafikken som allerede er i rundkjøringen.'],
      ['Traffic entering from the right.', 'Trafikken som kommer inn fra høyre.'],
      ['The bigger vehicle.', 'Det største kjøretøyet.']
    ],
    w: ['Look left, choose a gap, and enter at a calm, steady speed.', 'Se til venstre, velg en luke og kjør inn i rolig og jevn fart.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    q: ['A bus signals to pull out from a stop on a 50 km/h road. What do you do?', 'En buss blinker ut fra holdeplassen på en 50-vei. Hva gjør du?'],
    o: [
      ['Give way and let it out — on roads with a limit of 60 km/h or less.', 'Vike og slippe den ut – på veier med fartsgrense 60 km/t eller lavere.'],
      ['Speed up to pass first.', 'Gi gass for å komme forbi først.'],
      ['Only give way if a passenger waves.', 'Bare vike hvis en passasjer vinker.']
    ],
    w: ['The bus driver must still make sure it’s safe to pull out.', 'Bussjåføren må likevel forsikre seg om at det er trygt.']
  },
  {
    c: ['Pedestrians', 'Gående'],
    q: ['A car in the lane next to you has stopped just before a crossing. What do you do?', 'En bil i feltet ved siden av har stoppet like før et gangfelt. Hva gjør du?'],
    o: [
      ['Slow down and be ready to stop — a pedestrian may be hidden in front of it.', 'Senk farten og vær klar til å stoppe – en fotgjenger kan være skjult foran den.'],
      ['Pass it quickly.', 'Kjør raskt forbi.'],
      ['Use the horn.', 'Bruk hornet.']
    ],
    w: ['This is one of the most dangerous situations at multi-lane crossings.', 'Dette er en av de farligste situasjonene ved gangfelt med flere felt.']
  },
  {
    c: ['Pedestrians', 'Gående'],
    q: ['How close to a pedestrian crossing may you park?', 'Hvor nær et gangfelt kan du parkere?'],
    o: [
      ['Not on it or within 5 m before it.', 'Ikke i gangfeltet eller nærmere enn 5 m foran det.'],
      ['Right up to the stripes.', 'Helt inntil stripene.'],
      ['Anywhere if you leave the hazards on.', 'Hvor som helst med nødblink på.']
    ],
    w: ['Parked cars hide pedestrians, especially children.', 'Parkerte biler skjuler gående, særlig barn.']
  },
  {
    c: ['Cyclists', 'Syklister'],
    q: ['How much space should you give a cyclist when overtaking?', 'Hvor stor avstand bør du ha når du kjører forbi en syklist?'],
    o: [
      ['At least 1.5 m is recommended — more at higher speed.', 'Minst 1,5 m anbefales – mer i høy fart.'],
      ['30 cm is enough.', '30 cm er nok.'],
      ['No need to move out at all.', 'Du trenger ikke å trekke ut.']
    ],
    w: ['If there isn’t room, stay behind — in a single-lane roundabout you don’t pass cyclists.', 'Er det ikke plass, blir du bak – i en rundkjøring med ett felt kjører du ikke forbi syklister.']
  },
  {
    c: ['Cyclists', 'Syklister'],
    q: ['You’re turning right. A cyclist is coming up on your right. What do you check?', 'Du skal svinge til høyre. En syklist kommer på høyre side. Hva sjekker du?'],
    o: [
      ['Mirror and shoulder check right — and give way to the cyclist going straight on.', 'Speil og skulderblikk til høyre – og vik for syklisten som kjører rett frem.'],
      ['Nothing, cyclists must stop for cars.', 'Ingenting, syklister må stoppe for biler.'],
      ['Only the rear-view mirror.', 'Bare innvendig speil.']
    ],
    w: ['Cyclists in the blind spot are behind many serious right-turn collisions.', 'Syklister i blindsonen er involvert i mange alvorlige ulykker ved høyresving.']
  },
  {
    c: ['Following', 'Avstand'],
    q: ['What is a good rule for following distance?', 'Hva er en god regel for avstand til bilen foran?'],
    o: [
      ['At least 3 seconds — more on wet or icy roads.', 'Minst 3 sekunder – mer på våt eller glatt vei.'],
      ['One car length at any speed.', 'Én billengde uansett fart.'],
      ['Half a second.', 'Et halvt sekund.']
    ],
    w: ['Pick a fixed point; when the car ahead passes it, count — you should need 3 seconds to reach it.', 'Velg et fast punkt; når bilen foran passerer, teller du – du skal bruke 3 sekunder dit.']
  },
  {
    c: ['Alcohol', 'Rus'],
    q: ['What is the blood-alcohol limit for driving in Norway?', 'Hva er promillegrensen i Norge?'],
    o: [['0.2 per mille', '0,2 promille'], ['0.5 per mille', '0,5 promille'], ['0.8 per mille', '0,8 promille']],
    w: ['Even small amounts slow your reactions. The safe choice is zero.', 'Selv små mengder gir tregere reaksjoner. Det tryggeste er null.']
  },
  {
    c: ['Passengers', 'Passasjerer'],
    q: ['Which children must use a child restraint (barnesikring)?', 'Hvilke barn må bruke barnesikring?'],
    o: [
      ['Children shorter than 135 cm.', 'Barn under 135 cm.'],
      ['Only babies under 1 year.', 'Bare babyer under 1 år.'],
      ['Children under 7 kg.', 'Barn under 7 kg.']
    ],
    w: ['Use a seat suited to the child’s weight and height.', 'Bruk et sete tilpasset barnets vekt og høyde.']
  },
  {
    c: ['Phone', 'Mobil'],
    q: ['May you hold your phone while driving?', 'Kan du holde mobilen mens du kjører?'],
    o: [
      ['No — handheld use while driving is not allowed.', 'Nei – håndholdt bruk under kjøring er ikke lov.'],
      ['Yes, at under 50 km/h.', 'Ja, under 50 km/t.'],
      ['Yes, at red lights only while moving.', 'Ja, bare ved rødt lys mens du kjører.']
    ],
    w: ['Two seconds looking at a screen at 50 km/h is almost 30 m driven blind.', 'To sekunder på skjermen i 50 km/t er nesten 30 meter i blinde.']
  },
  {
    c: ['Emergency', 'Utrykning'],
    q: ['An ambulance with blue lights and siren approaches from behind. What do you do?', 'En ambulanse med blålys og sirene kommer bakfra. Hva gjør du?'],
    o: [
      ['Give way and make room — move aside safely, stop if needed.', 'Vik og gi plass – trekk til side på en trygg måte, stopp om nødvendig.'],
      ['Speed up to stay ahead.', 'Gi gass for å holde deg foran.'],
      ['Brake hard in your lane.', 'Bråbremse i feltet ditt.']
    ],
    w: ['Signal and move over calmly; don’t block junctions or drive through red.', 'Blink og trekk rolig til side; ikke sperr kryss eller kjør på rødt.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['Driving with high beam, you meet a car. When do you dip?', 'Du kjører med fjernlys og møter en bil. Når blender du ned?'],
    o: [
      ['In good time before you would dazzle the oncoming driver.', 'I god tid før du blender den møtende.'],
      ['Only when they flash at you.', 'Først når de blinker til deg.'],
      ['When you have passed them.', 'Når du har passert dem.']
    ],
    w: ['Also dip when you drive close behind another vehicle.', 'Blend også ned når du kjører tett bak et annet kjøretøy.']
  },
  {
    c: ['Signals', 'Signal'],
    q: ['The traffic light flashes yellow. What does it mean?', 'Trafikklyset blinker gult. Hva betyr det?'],
    o: [
      ['Proceed with caution — signs and normal priority rules apply.', 'Kjør med forsiktighet – skilt og vanlige vikepliktregler gjelder.'],
      ['Stop and wait for green.', 'Stopp og vent på grønt.'],
      ['You always have priority.', 'Du har alltid forkjørsrett.']
    ],
    w: ['A flashing light is often a fault or a night mode — check the signs at the junction.', 'Blinkende gult er ofte feil eller nattmodus – se etter skilt i krysset.']
  }
];
