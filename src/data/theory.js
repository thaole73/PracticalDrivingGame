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
  },
  {
    c: ['Weather & Visibility', 'Vær og sikt'],
    q: ['In dense fog or heavy snow at night, which headlights should you use?', 'Hvilke lys skal du bruke i tett tåke eller kraftig snøvær?'],
    o: [
      ['Low-beam headlights (and fog lights if needed) — never high beams.', 'Nærlys (eventuelt tåkelys) – aldri fjernlys.'],
      ['High beams so you can see further ahead.', 'Fjernlys for å se lengst mulig fremover.'],
      ['Parking lights only.', 'Kun parkeringslys.']
    ],
    w: ['High beams reflect off fog and snow particles and blind you; also double your following distance to at least 6 seconds.', 'Fjernlys reflekteres i tåke og snø og blender deg; doble også avstanden til minst 6 sekunder.']
  },
  {
    c: ['Night Driving', 'Mørkekjøring'],
    q: ['An oncoming car leaves its high beams on at night. Where should you look?', 'En møtende bil glemmer å blende ned fjernlyset i mørket. Hvor bør du feste blikket?'],
    o: [
      ['Slightly toward the white line on the right edge of your lane.', 'Lett mot den hvite kantlinjen på høyre side av kjørefeltet.'],
      ['Directly into their headlights to judge their distance.', 'Rett inn i lyktene for å bedømme avstanden.'],
      ['Close one eye until they pass.', 'Lukke det ene øyet til de har passert.']
    ],
    w: ['Averting your gaze to the right edge line preserves your night vision while keeping your lane position.', 'Å se mot høyre kantlinje bevarer nattsynet samtidig som du holder deg i feltet.']
  },
  {
    c: ['Junctions', 'Kryss'],
    q: ['Waiting to make an unprotected left turn across oncoming traffic, how should your front wheels be pointed?', 'Du venter på å svinge til venstre foran møtende trafikk. Hvordan bør forhjulene peke?'],
    o: [
      ['Straight ahead until you actually start turning.', 'Rett frem helt til du faktisk begynner å svinge.'],
      ['Turned left so you can turn faster.', 'Svingt mot venstre så du kommer raskere av gårde.'],
      ['Turned slightly right.', 'Svakt mot høyre.']
    ],
    w: ['If you are rear-ended with your wheels turned left, your car is pushed directly into oncoming traffic.', 'Blir du påkjørt bakfra med hjulene svingt mot venstre, skyves bilen rett ut i møtende trafikk.']
  },
  {
    c: ['Large Vehicles', 'Store kjøretøy'],
    q: ['After passing a large truck on a multi-lane road, when is it safe to pull back into its lane?', 'Når er det trygt å legge seg inn foran en stor lastebil etter forbikjøring?'],
    o: [
      ['When you can see the entire front of the truck in your rearview mirror.', 'Når du ser hele fronten av lastebilen i bakspeilet ditt.'],
      ['As soon as your rear bumper clears its cab.', 'Med én gang bakfangeren din er forbi førerhuset.'],
      ['Immediately after turning on your right signal.', 'Umiddelbart etter at du har skrudd på høyre blinklys.']
    ],
    w: ['Trucks need far longer stopping distances and have a blind spot directly in front of the cab.', 'Lastebiler har lang bremsestrekning og en blindsone rett foran førerhuset.']
  },
  {
    c: ['Defensive Driving', 'Defensiv kjøring'],
    q: ['Someone is tailgating you closely. What is the safest response?', 'En bil ligger helt oppi støtfangeren din. Hva er det tryggeste å gjøre?'],
    o: [
      ['Keep a steady speed and safely move aside or change lanes to let them pass.', 'Hold jevn fart og trekk trygt til side eller skift felt for å slippe dem forbi.'],
      ['Tap your brakes to warn them.', 'Trykke raskt på bremsen for å advare dem.'],
      ['Accelerate well above the speed limit.', 'Gi gass godt over fartsgrensen.']
    ],
    w: ['Never brake-check or speed up; maintain a 3–4 second buffer ahead so you never have to brake abruptly.', 'Ikke bråbrems eller øk farten; hold 3–4 sekunders luke foran slik at du slipper brå oppbremsing.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'danger_cross',
    q: ['How should you drive in the next crossroad when you see this sign?', 'Hvordan bør du kjøre i neste kryss når du ser dette skiltet?'],
    o: [
      ['Keep a slow enough speed and check that crossing traffic actually gives way.', 'Holde lav nok fart og kontrollere at kryssende trafikk faktisk viker.'],
      ['Keep full speed because crossing traffic must yield.', 'Holde full fart fordi kryssende trafikk har vikeplikt.'],
      ['Always give way to traffic from the left and right.', 'Alltid vike for trafikk fra både venstre og høyre.']
    ],
    w: ['This sign warns of a dangerous crossroad — be ready to stop even though crossing traffic has an obligation to give way.', 'Skiltet varsler om farlig veikryss – vær klar til å stoppe selv om kryssende trafikk har vikeplikt.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'danger_cross_100',
    q: ['What do these combined signs indicate?', 'Hva betyr denne skiltkombinasjonen?'],
    o: [
      ['You arrive at a dangerous crossroad 100 meters ahead.', 'Du kommer til et farlig veikryss om 100 meter.'],
      ['You must give way to all traffic for the next 100 meters.', 'Du har vikeplikt for all trafikk de neste 100 meterne.'],
      ['Level crossing without a gate 100 meters ahead.', 'Planovergang uten bom om 100 meter.']
    ],
    w: ['The warning triangle shows a dangerous crossroad, and the supplementary plate gives the distance (100 m).', 'Fareskiltet varsler farlig veikryss, og underskiltet angir avstanden (100 m).']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'dir_marker',
    q: ['What kind of sign is this?', 'Hva slags skilt er dette?'],
    o: [
      ['Directional marker (shows that the road curves to the right).', 'Retningsmarkering (viser at veien svinger til høyre).'],
      ['Obstacle marker.', 'Hindermarkering.'],
      ['Barrier marker.', 'Sperremarkering.']
    ],
    w: ['Directional markers warn about sharp bends and the course of the road; temporary ones may have yellow/white on red.', 'Retningsmarkeringer varsler krappe svinger og veiens forløp; midlertidige kan være gule/hvite på rød bunn.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'one_way',
    q: ['You are on a two-lane street with this sign and need to turn left at the end. Where do you position?', 'Du kjører i en gate med to felt og dette skiltet, og skal svinge til venstre. Hvordan plasserer du deg?'],
    o: [
      ['Position the car in the left-hand lane.', 'Plasser bilen i venstre kjørefelt.'],
      ['Position the car well into the right-hand lane.', 'Plasser bilen godt inn i høyre kjørefelt.'],
      ['Always give way to all traffic when turning left.', 'Du må alltid vike for all annen trafikk ved venstresving.']
    ],
    w: ['In a one-way street, keep left when turning left so you do not block cars going straight or right — watch out for pedestrians and cyclists.', 'I enveiskjørt gate legger du deg til venstre før venstresving så du ikke hindrer biler som skal rett frem eller til høyre.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'no_park_before',
    q: ['This combination of signs means…', 'Denne skiltkombinasjonen betyr…'],
    o: [
      ['No parking in front of (before) the sign.', 'Parkering forbudt før skiltet.'],
      ['No stopping in front of the sign.', 'Stans forbudt før skiltet.'],
      ['No parking past (after) the sign.', 'Parkering forbudt etter skiltet.']
    ],
    w: ['The downward arrow means the parking prohibition applies on the stretch before the sign and is lifted after it.', 'Pilen nedover betyr at parkeringsforbudet gjelder strekningen før skiltet, og oppheves etter skiltet.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'mandatory_ahead',
    q: ['What does this blue circular sign mean?', 'Hva betyr dette blå runde skiltet?'],
    o: [
      ['Mandatory driving direction (must drive straight ahead).', 'Påbudt kjøreretning (du må kjøre rett frem).'],
      ['One-way traffic.', 'Enveiskjøring.'],
      ['Public transport lane.', 'Kollektivfelt.']
    ],
    w: ['Circular blue signs with white arrows indicate mandatory driving direction, unlike rectangular one-way street signs.', 'Runde blå skilt med hvit pil angir påbudt kjøreretning, i motsetning til rektangulære enveiskjøringsskilt.']
  },
  {
    c: ['Signals', 'Signal'],
    sign: 'lane_lights',
    q: ['What is correct regarding these overhead lane control lights?', 'Hva er riktig om disse kjørefeltsignalene?'],
    o: [
      ['A yellow arrow indicates that the lane is closing and you must change lanes.', 'Gul pil betyr at feltet stenger og du må skifte felt i pilens retning.'],
      ['A yellow arrow means the lane is open with caution.', 'Gul pil betyr at feltet kan brukes med forsiktighet.'],
      ['These lights apply only to public transport.', 'Disse lysene gjelder bare kollektivtrafikk.']
    ],
    w: ['Red cross = lane closed; green arrow = lane open; yellow arrow = lane closing soon, merge in the arrow direction.', 'Rødt kryss = feltet er stengt; grønn pil = åpent; gul pil = feltet stenger snart, skift felt.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'dir_yellow',
    q: ['What kind of destination does this yellow road sign indicate?', 'Hva slags mål viser dette gule veiskiltet til?'],
    o: [
      ['A geographic destination (on non-motorway roads).', 'Et geografisk mål (på andre veier enn motorvei).'],
      ['A temporary road diversion.', 'En midlertidig omkjøring.'],
      ['A tourist attraction.', 'En turistattraksjon.']
    ],
    w: ['Geographic direction signs are blue on motorways, yellow on other roads, white for non-geographic targets, and orange for temporary routes.', 'Geografiske veivisere er blå på motorvei, gule på andre veier, hvite for ikke-geografiske mål og oransje ved midlertidig skilting.']
  },
  {
    c: ['Signs', 'Skilt'],
    sign: 'radio_sign',
    q: ['What is the purpose of this Radio sign?', 'Hva er hensikten med dette Radio-skiltet?'],
    o: [
      ['Encourages drivers to tune in so emergency services can reach them with traffic info.', 'Oppfordrer til å lytte på radio slik at nødetater kan nå deg med trafikkmeldinger.'],
      ['Shows that listening to music improves reaction time.', 'Viser at musikk forbedrer reaksjonstiden.'],
      ['Marks where local FM radio coverage ends.', 'Markerer hvor lokal radiodekning tar slutt.']
    ],
    w: ['Tuning to the posted frequency (often before tunnels) lets emergency services broadcast urgent warnings.', 'Ved å stille inn radioen (ofte før tunneler) kan nødetatene nå ut med viktige trafikkmeldinger.']
  },
  {
    c: ['Signals', 'Signal'],
    sign: 'ped_red',
    q: ['Which statement about a red pedestrian traffic light is correct?', 'Hvilken påstand om rødt gangfeltlys er riktig?'],
    o: [
      ['Pedestrians and cyclists may cross on red if it causes no danger or hindrance.', 'Gående og syklende kan krysse på rødt hvis det ikke er til fare eller hinder.'],
      ['Pedestrians are never allowed to cross on a red pedestrian signal.', 'Gående har aldri lov til å krysse på rødt lys.'],
      ['A flashing green man means the traffic light is out of order.', 'Blinkende grønn mann betyr at lyskrysset er ute av drift.']
    ],
    w: ['In Norway, pedestrians/cyclists may cross on red pedestrian signal with extra caution, without hindering traffic.', 'I Norge kan gående og syklende krysse på rød mann dersom de viser ekstra aktsomhet og ikke hindrer trafikken.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    sign: 'left_turn_abc',
    q: ['Car C is turning left and has to give way to…', 'Bil C skal svinge til venstre og har vikeplikt for…'],
    o: [
      ['Car A (oncoming traffic).', 'Bil A (møtende trafikk).'],
      ['Both A and B.', 'Både A og B.'],
      ['Nobody.', 'Ingen.']
    ],
    w: ['When turning left you must give way to oncoming traffic (A); B is on C’s left under normal right-hand rule.', 'Ved venstresving må du vike for møtende (A); B kommer fra venstre for C etter høyreregelen.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    sign: 'three_way_123',
    q: ['Who has to give way in this unsigned 30-zone intersection?', 'Hvem har vikeplikt i dette uregulerte krysset i 30-sone?'],
    o: [
      ['1, 2, and 3 (all three must give way).', '1, 2 og 3 (alle tre har vikeplikt).'],
      ['Only 1 and 2.', 'Bare 1 og 2.'],
      ['Only 2 and 3.', 'Bare 2 og 3.']
    ],
    w: ['Car 1 yields to Car 2 from the right; Car 2 yields to Cyclist 3 from the right; Cyclist 3 turns left across Car 1’s lane and yields to Car 1.', 'Bil 1 viker for 2 fra høyre, 2 viker for syklist 3 fra høyre, og 3 svinger til venstre foran bil 1 og viker for 1.']
  },
  {
    c: ['Parking & Stopping', 'Stans og parkering'],
    q: ['Is it allowed to stop on the left side of a two-way road?', 'Er det lov å stanse på venstre side av veien?'],
    o: [
      ['Yes, as long as it does not cause danger or unnecessary hindrance.', 'Ja, dersom det ikke volder fare eller unødig hinder.'],
      ['No, stopping is only permitted on the right side.', 'Nei, stans er bare tillatt på høyre side.'],
      ['Only on one-way streets.', 'Bare i enveiskjørte gater.']
    ],
    w: ['Stopping on the left is legal if safe and non-obstructive, though you must always show extra care when crossing/re-entering.', 'Du kan stanse på venstre side hvis det ikke er til fare eller hinder, men vis stor aktsomhet.']
  },
  {
    c: ['Priority', 'Vikeplikt'],
    q: ['You have a yield sign and see a car from the left signalling right. How should you proceed?', 'Du har vikeplikt og ser en bil fra venstre som blinker til høyre. Hva gjør du?'],
    o: [
      ['Wait until you see the car reducing speed and positioning itself to turn.', 'Vent til du ser at bilen senker farten og plasserer seg for å svinge.'],
      ['Pull out immediately since it is signalling right.', 'Kjør ut med én gang siden den blinker til høyre.'],
      ['Wait until it has completely cleared the junction.', 'Vent alltid til den er helt ute av krysset.']
    ],
    w: ['Never trust indicators alone — wait for clear physical confirmation (slowing down and turning wheels).', 'Stol aldri på blinklys alene – vent på tydelig fartsreduksjon og plassering før du kjører.']
  },
  {
    c: ['Emergency', 'Førstehjelp og ulykke'],
    q: ['You arrive first at a traffic accident. What is the correct priority order?', 'Du kommer først til en trafikkulykke. Hva er riktig rekkefølge?'],
    o: [
      ['Secure the scene → Get an overview → Call 113 → Provide first aid.', 'Sikre skadestedet → Få oversikt → Varsle 113 → Gi førstehjelp.'],
      ['Provide first aid → Call 113 → Secure the scene.', 'Gi førstehjelp → Varsle 113 → Sikre skadestedet.'],
      ['Call 113 → Move all vehicles → Get an overview.', 'Varsle 113 → Flytt alle biler → Få oversikt.']
    ],
    w: ['Always secure the scene first (vest, hazards, warning triangle) so no secondary collisions occur.', 'Sikre alltid skadestedet først (refleksvest, nødblink, varseltrekant) for å hindre nye ulykker.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'dir_blue',
    q: ['When do geographic directional signs have a blue background with white text?', 'Når har geografiske vegvisningsskilt blå bunn og hvit tekst?'],
    o: [
      ['On motorways (motorveg).', 'På motorveg.'],
      ['On all county roads (fylkesveg).', 'På alle fylkesveger.'],
      ['For temporary detours.', 'Ved midlertidig omkjøring.']
    ],
    w: ['Under Skiltforskriften § 15, geographic targets use blue/white on motorways and yellow/black on other roads.', 'Etter skiltforskriften § 15 har geografiske mål blå bunn og hvit tekst på motorveg, og gul bunn med svart tekst på andre veger.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'dir_orange',
    q: ['What does an orange directional sign with black text indicate?', 'Hva betyr et oransje vegvisningsskilt med svart tekst?'],
    o: [
      ['Temporary directional guidance (e.g., detour during roadworks).', 'Midlertidig vegvisning (for eksempel omkjøring ved vegarbeid).'],
      ['A tourist attraction.', 'Et turistmål.'],
      ['A route for dangerous goods only.', 'En rute kun for farlig gods.']
    ],
    w: ['Skiltforskriften § 15 reserves orange background with black text for temporary directional signs and detours.', 'Skiltforskriften § 15 bruker oransje bunn og svart tekst til midlertidig vegvisning og omkjøring.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'dir_brown',
    q: ['What does a brown directional sign with white text indicate?', 'Hva betyr et brunt vegvisningsskilt med hvit tekst?'],
    o: [
      ['A destination of special interest for tourist traffic.', 'Et mål av særlig interesse for turisttrafikk.'],
      ['A private forest road.', 'En privat skogsbilveg.'],
      ['A heavy-vehicle rest area only.', 'Kun rasteplass for tunge kjøretøy.']
    ],
    w: ['Brown background with white text is used for tourist destinations and sights under Skiltforskriften § 15.', 'Brun bunn og hvit tekst brukes til severdigheter og mål av særlig interesse for turisttrafikk.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'dir_white',
    q: ['What type of destination has a white directional sign with black text?', 'Hvilken type mål har hvitt vegvisningsskilt med svart tekst?'],
    o: [
      ['Non-geographic local targets (e.g., hospital, ferry terminal, industrial area).', 'Ikke-geografiske mål (for eksempel sykehus, ferjekai, industriområde).'],
      ['Motorway exits to major cities.', 'Motorvegavkjøringer til større byer.'],
      ['Temporary road closures.', 'Midlertidig stengte veger.']
    ],
    w: ['Local facilities and non-geographic targets use white background with black text.', 'Andre mål enn geografiske stedsnavn vises med hvit bunn og svart tekst.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'route_dash',
    q: ['What does the dashed white border around this green E6 route sign (723) mean?', 'Hva betyr den stiplede hvite rammen rundt dette grønne E6-skiltet (723)?'],
    o: [
      ['The road you are on leads to E6 (you are not on E6 itself yet).', 'Vegen du kjører på leder til E6 (du er ikke på selve E6 ennå).'],
      ['E6 is closed ahead.', 'E6 er stengt lenger fremme.'],
      ['E6 is a county road (fylkesveg).', 'E6 er en fylkesveg.']
    ],
    w: ['A solid border means you are on the numbered route; a dashed border means the route leads to it.', 'Hel ramme betyr at du er på selve vegen, mens stiplet ramme betyr at vegen leder til den angitte ruten.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    q: ['How can you tell a numbered county road (fylkesveg) route sign (723) from a national/European road?', 'Hvordan ser du forskjell på et vegruteskilt (723) for fylkesveg og riks-/europaveg?'],
    o: [
      ['County roads are white with black text; European and national roads are green with white text.', 'Fylkesveg har hvit bunn og svart tekst; europaveg og riksveg har grønn bunn og hvit tekst.'],
      ['County roads are yellow with black text.', 'Fylkesveg har gul bunn og svart tekst.'],
      ['County roads are blue with white text.', 'Fylkesveg har blå bunn og hvit tekst.']
    ],
    w: ['Under Skiltforskriften § 16 (sign 723), state roads (E/Rv) are green/white while numbered county roads (Fv) are white/black.', 'Etter skiltforskriften § 16 (skilt 723) har europaveg og riksveg grønn bunn med hvit tekst, mens fylkesveg har hvit bunn med svart tekst.']
  },
  {
    c: ['Directional Signs', 'Vegvisningsskilt'],
    sign: 'dir_dist',
    q: ['What does this yellow distance sign (725) show?', 'Hva viser dette gule avstandsskiltet (725)?'],
    o: [
      ['Distance in kilometres to the listed geographic destinations along the road.', 'Avstanden i kilometer til de angitte geografiske målene langs vegen.'],
      ['Speed limits for the next two towns.', 'Fartsgrensene i de to neste tettstedene.'],
      ['Road numbers for Voss and Bergen.', 'Vegnumrene til Voss og Bergen.']
    ],
    w: ['Sign 725 (Avstandsskilt) shows the remaining distance in kilometres to each destination.', 'Skilt 725 (Avstandsskilt) angir avstanden i kilometer til de oppførte reisemålene.']
  },
  {
    c: ['Motorway', 'Motorvei'],
    sign: 'mway_start',
    q: ['Which vehicles are permitted after passing this Motorway sign (502)?', 'Hvilke kjøretøy har lov til å kjøre etter dette motorvegskiltet (502)?'],
    o: [
      ['Only motor vehicles constructed to travel at least 40 km/h on level road.', 'Bare motorvogner som lovlig kan kjøre i minst 40 km/t på vannrett veg.'],
      ['All motor vehicles including mopeds and tractors.', 'Alle motorvogner, inkludert mopeder og traktorer.'],
      ['Cars, buses, and bicycles on the hard shoulder.', 'Biler, busser og syklister på vegskulderen.']
    ],
    w: ['Pedestrians, cyclists, mopeds, and slow vehicles under 40 km/h are prohibited on motorways.', 'Gående, syklende, mopeder og kjøretøy under 40 km/t er forbudt på motorveg.']
  },
  {
    c: ['Motorway', 'Motorvei'],
    sign: 'mway_end',
    q: ['What does this sign (504) indicate?', 'Hva betyr dette skiltet (504)?'],
    o: [
      ['End of motorway — prepare for lower speed limits, junctions, or oncoming traffic.', 'Slutt på motorveg – vær forberedt på lavere fartsgrense, kryss eller møtende trafikk.'],
      ['Motorway begins in 500 meters.', 'Motorveg begynner om 500 meter.'],
      ['No overtaking ahead.', 'Forbikjøring forbudt lenger fremme.']
    ],
    w: ['After the motorway ends, speed and road geometry change quickly; adapt your speed and scanning early.', 'Når motorvegen tar slutt, endres fart og vegstandard raskt – tilpass farten og se langt frem.']
  },
  {
    c: ['Motorway', 'Motorvei'],
    sign: 'motor_road',
    q: ['How does a Motor Vehicle Road (503) differ from a Motorway (502)?', 'Hvordan skiller motortrafikkveg (503) seg fra motorveg (502)?'],
    o: [
      ['It may have at-grade crossroads, roundabouts, or traffic lights and no physical center divider.', 'Den kan ha plankryss, rundkjøringer eller lyskryss og trenger ikke fysisk midtdeler.'],
      ['Mopeds and bicycles are permitted on a motor vehicle road.', 'Mopeder og sykler er tillatt på motortrafikkveg.'],
      ['Direct driveway access from houses is allowed.', 'Direkte avkjørsler fra eiendommer er tillatt.']
    ],
    w: ['Both ban slow vehicles, mopeds, bikes, and direct driveways, but motortrafikkveg can have at-grade junctions.', 'Begge forbyr sakte kjøretøy, moped, sykkel og avkjørsler, men motortrafikkveg kan ha kryss i plan.']
  },
  {
    c: ['Motorway', 'Motorvei'],
    sign: 'merge_sign',
    q: ['When two lanes merge as shown on this sign (530), how should drivers behave?', 'Når to felt fletter sammen slik skiltet (530) viser, hvordan skal førerne opptre?'],
    o: [
      ['Adjust speed and merge alternately with mutual consideration (zipper merge).', 'Tilpasse farten og flette vekselvis med gjensidig hensyn.'],
      ['Traffic in the left lane must always stop completely.', 'Trafikken i venstre felt må alltid stoppe helt.'],
      ['Accelerate to get ahead of every car in the right lane.', 'Gi gass for å komme foran alle bilene i høyre felt.']
    ],
    w: ['At a lane reduction (sammenfletting), both lanes share responsibility to adjust speed and merge smoothly one-by-one.', 'Ved sammenfletting har begge felt ansvar for å tilpasse farten og flette smidig inn annenhver bil.']
  },
  {
    c: ['Motorway', 'Motorvei'],
    sign: 'exit_mway',
    q: ['You are taking this motorway exit. Where should you slow down to exit speed?', 'Du skal ta denne avkjøringen på motorveien. Hvor bør du bremse ned?'],
    o: [
      ['Signal right, move into the exit lane first, and decelerate there.', 'Blink til høyre, legg deg over i avkjøringsfeltet først, og brems der.'],
      ['Brake down to 50 km/h while still in the main motorway lane.', 'Brems ned til 50 km/t mens du fortsatt ligger i hovedfeltet.'],
      ['Signal only after you have entered the exit ramp.', 'Blink først etter at du har kjørt inn på avkjøringsrampen.']
    ],
    w: ['Braking in the main motorway lane creates rear-end collision risk; keep speed until you are in the deceleration lane.', 'Å bremse i hovedfeltet på motorveien skaper fare for påkjørsel bakfra – hold farten til du er inne i avkjøringsfeltet.']
  },
  {
    c: ['Manoeuvres', 'Vending og rygging'],
    q: ['When making a U-turn or turning around on a road, what must you always do?', 'Hva må du alltid gjøre når du skal snu (ta U-sving) på en veg?'],
    o: [
      ['Ensure clear visibility, check blind spots, and give way to all other road users.', 'Sørge for god sikt, sjekke blindsoner og vike for alle andre trafikanter.'],
      ['Only yield to oncoming cars, not following traffic.', 'Bare vike for møtende biler, ikke bakenforliggende trafikk.'],
      ['Make the turn on a motorway acceleration lane if traffic is light.', 'Snu i akselerasjonsfeltet på motorveg hvis det er lite trafikk.']
    ],
    w: ['Drivers turning around or reversing must yield to all other road users, and U-turns/reversing are strictly prohibited on motorways and motor vehicle roads.', 'Den som vil snu eller rygge har vikeplikt for alle andre trafikanter, og vending/rygging er strengt forbudt på motorveg og motortrafikkveg.']
  }
];
