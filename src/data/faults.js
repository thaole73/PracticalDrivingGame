export const F = {
  lane_wrong_R: {
    sev: 'fail',
    t: ['Wrong lane for a right exit', 'Feil felt for avkjøring til høyre'],
    what: ['You entered from the left lane, but your exit is to the right.', 'Du kjørte inn fra venstre felt, men avkjøringen din er til høyre.'],
    why: ['Turning right from the left lane cuts across the outer lane. Positioning (plassering) is one of the most common reasons for failing.', 'Å svinge til høyre fra venstre felt krysser det ytre feltet. Plassering er en av de vanligste strykgrunnene.'],
    fix: ['For exits to the right: right lane well before the roundabout.', 'Ved avkjøring til høyre: høyre felt i god tid før rundkjøringen.']
  },
  lane_wrong_L: {
    sev: 'fail',
    t: ['Wrong lane for a left exit', 'Feil felt for avkjøring til venstre'],
    what: ['You entered from the right lane, but your exit is past straight ahead.', 'Du kjørte inn fra høyre felt, men avkjøringen din er forbi rett frem.'],
    why: ['Staying in the outer lane past the straight-ahead exit blocks cars that want to leave, and others expect you to exit.', 'Å bli i ytre felt forbi rett frem sperrer for biler som skal ut, og andre tror du skal ut.'],
    fix: ['Signal left early, mirror and shoulder check, move to the left lane before the solid line.', 'Blink til venstre tidlig, speil og skulderblikk, bytt til venstre felt før heltrukken linje.']
  },
  no_signal_first: {
    sev: 'fail',
    t: ['No right signal before entering', 'Blinket ikke til høyre før innkjøring'],
    what: ['You entered heading for the 1st exit without signalling right in good time.', 'Du kjørte inn mot 1. avkjøring uten å blinke til høyre i god tid.'],
    why: ['For the first exit you signal right before entering and keep it on until you are out.', 'Ved første avkjøring blinker du til høyre før du kjører inn, og beholder blinklyset til du er ute.'],
    fix: ['Signal right on the approach, before the give-way line.', 'Blink til høyre før vikepliktlinjen.']
  },
  no_signal_exit: {
    sev: 'fail',
    t: ['Left without signalling', 'Blinket ikke ut'],
    what: ['You exited without the right indicator on.', 'Du kjørte ut uten å blinke til høyre.'],
    why: ['Signalling out of a roundabout is mandatory. Drivers waiting at your exit rely on it.', 'Det er påbudt å blinke ut av en rundkjøring. De som venter ved avkjøringen din stoler på det.'],
    fix: ['Start signalling right when level with the exit before yours.', 'Blink til høyre når du er på høyde med avkjøringen før din.']
  },
  late_signal: {
    sev: 'note',
    t: ['Signal came late', 'Sent blinklys'],
    what: ['Your right signal went on less than a second before you exited.', 'Blinklyset kom under ett sekund før du kjørte ut.'],
    why: ['A signal only helps if others see it in time.', 'Blinklys hjelper bare om andre ser det i tide.'],
    fix: ['Signal as you pass the exit before yours.', 'Blink når du passerer avkjøringen før din.']
  },
  early_signal: {
    sev: 'note',
    t: ['Signalled right too early', 'Blinket ut for tidlig'],
    what: ['Your right indicator was on before you reached the exit before yours.', 'Du blinket til høyre før du var ved avkjøringen før din.'],
    why: ['A driver waiting at an earlier exit may think you are leaving and pull out.', 'En som venter ved en tidligere avkjøring kan tro du skal ut og kjøre frem.'],
    fix: ['Signal right only when level with the last exit before yours.', 'Blink til høyre først på høyde med siste avkjøring før din.']
  },
  lane_no_signal: {
    sev: 'fail',
    t: ['Lane change without a timely signal', 'Feltskifte uten blinklys i tide'],
    what: ['You moved over without signalling that way for at least a second.', 'Du skiftet felt uten å blinke minst ett sekund først.'],
    why: ['Others need warning before you move. It is a classic test fail.', 'Andre trenger varsel før du flytter deg. Det er en klassisk strykgrunn.'],
    fix: ['Signal → mirror → shoulder check → move smoothly.', 'Blink → speil → skulderblikk → flytt deg rolig.']
  },
  lane_no_check: {
    sev: 'fail',
    t: ['No shoulder check (skulderblikk)', 'Manglende skulderblikk'],
    what: ['You changed lane or position without checking that side in the last few seconds.', 'Du skiftet felt uten å sjekke den siden de siste sekundene.'],
    why: ['A car or cyclist can hide in the blind spot. Missing the check fails the test even when nothing happens.', 'En bil eller syklist kan skjule seg i blindsonen. Manglende skulderblikk gir stryk selv om ingenting skjer.'],
    fix: ['Tap the eye button on the side you move to, then move within a couple of seconds.', 'Trykk øyeknappen på siden du skal til, og flytt deg innen et par sekunder.']
  },
  yield_lane: {
    sev: 'fail',
    t: ['Cut in on another road user', 'Skar inn foran en annen trafikant'],
    what: ['You moved into a lane where someone was alongside or just behind.', 'Du flyttet deg inn i et felt der noen var ved siden av eller like bak.'],
    why: ['The one who changes lanes must give way.', 'Den som skifter felt har vikeplikt.'],
    fix: ['If it isn’t clear, wait — or take another lap.', 'Er det ikke klart, vent – eller kjør en runde til.']
  },
  yield_entry: {
    sev: 'fail',
    t: ['Broke the give-way rule (vikeplikt)', 'Brudd på vikeplikten'],
    what: ['You entered in front of someone already circulating.', 'Du kjørte inn foran noen som allerede var i rundkjøringen.'],
    why: ['Traffic in the roundabout has priority. Making them brake or swerve fails the test.', 'Trafikken i rundkjøringen har forkjørsrett. Får du dem til å bremse eller svinge, er det stryk.'],
    fix: ['Slow early, look left, pick a gap. A car signalling right before your entry is leaving.', 'Senk farten tidlig, se til venstre, velg en luke. En bil som blinker til høyre før deg skal ut.']
  },
  ped_yield: {
    sev: 'fail',
    t: ['Didn’t give way at the crossing', 'Vek ikke ved gangfeltet'],
    what: ['You drove onto the crossing while a pedestrian was on it or waiting to cross.', 'Du kjørte inn i gangfeltet mens en fotgjenger gikk der eller ventet på å gå.'],
    why: ['You must give way to pedestrians on, or on their way onto, a crossing. Examiners fail this every time.', 'Du har vikeplikt for gående som er i eller på vei ut i gangfeltet. Dette gir alltid stryk.'],
    fix: ['Look for people at the kerb as you exit, slow down early and stop before the stripes.', 'Se etter folk på fortauskanten når du kjører ut, senk farten tidlig og stopp før stripene.']
  },
  ped_hit: {
    sev: 'fail',
    t: ['Hit a pedestrian', 'Påkjørsel av fotgjenger'],
    what: ['You struck a pedestrian.', 'Du kjørte på en fotgjenger.'],
    why: ['The most serious outcome there is. The test ends.', 'Det alvorligste som kan skje. Prøven avbrytes.'],
    fix: ['Approach crossings at a speed where you can stop.', 'Kjør mot gangfelt i en fart der du kan stoppe.']
  },
  fast_entry: {
    sev: 'fail',
    t: ['Too fast into the roundabout', 'For høy fart inn i rundkjøringen'],
    what: ['You entered above 35 km/h.', 'Du kjørte inn i over 35 km/t.'],
    why: ['You can’t adapt to circulating traffic at that speed.', 'I den farten rekker du ikke å tilpasse deg trafikken.'],
    fix: ['About 20–30 km/h at the give-way line.', 'Rundt 20–30 km/t ved vikepliktlinjen.']
  },
  speeding: {
    sev: 'fail',
    t: ['Over the speed limit', 'Over fartsgrensen'],
    what: ['You went clearly above 50 km/h.', 'Du kjørte tydelig over 50 km/t.'],
    why: ['Speeding fails the test.', 'Fartsoverskridelse gir stryk.'],
    fix: ['Ease off near 50.', 'Slipp gassen nær 50.']
  },
  too_slow: {
    sev: 'fail',
    t: ['Driving well below the limit', 'For lav fart'],
    what: ['Under 20 km/h on a clear 50 road for several seconds.', 'Under 20 km/t på fri 50-vei i flere sekunder.'],
    why: ['Crawling without reason holds up traffic and shows uncertainty — it can fail you like speeding.', 'Å snike seg frem uten grunn hindrer trafikken og viser usikkerhet – det kan gi stryk.'],
    fix: ['On a clear road aim for 45–50 km/h.', 'På fri vei sikter du mot 45–50 km/t.']
  },
  hesitate: {
    sev: 'note',
    t: ['Stopped inside the roundabout', 'Stoppet i rundkjøringen'],
    what: ['You stopped with nothing ahead.', 'Du stoppet uten noe foran deg.'],
    why: ['Traffic behind doesn’t expect it.', 'Trafikken bak forventer det ikke.'],
    fix: ['Keep a steady 20–30 km/h; unsure? take another lap.', 'Hold jevn fart; usikker? kjør en runde til.']
  },
  tailgate: {
    sev: 'note',
    t: ['Too close to the one ahead', 'For kort avstand'],
    what: ['You drove right up behind another road user.', 'Du kjørte helt inntil en annen trafikant.'],
    why: ['Too little distance leaves no time to react — especially behind cyclists.', 'For kort avstand gir ingen tid til å reagere – særlig bak syklister.'],
    fix: ['Keep a gap; in a single-lane roundabout, stay behind cyclists.', 'Hold avstand; i rundkjøring med ett felt blir du bak syklisten.']
  },
  collision: {
    sev: 'fail',
    t: ['Collision', 'Kollisjon'],
    what: ['You hit another road user.', 'Du kolliderte med en annen trafikant.'],
    why: ['Any collision ends the test.', 'Enhver kollisjon avbryter prøven.'],
    fix: ['Keep a gap, check before moving sideways, give way at entry.', 'Hold avstand, sjekk før sideforflytning, vik ved innkjøring.']
  },
  missed_exit: {
    sev: 'note',
    t: ['Missed your exit — another lap', 'Bom på avkjøring – en runde til'],
    what: ['You passed your exit.', 'Du passerte avkjøringen din.'],
    why: ['A calm extra lap is far better than a late swerve.', 'En rolig ekstra runde er mye bedre enn en sen sving.'],
    fix: ['Be in the outer lane with the signal on; tap ▶ when it turns green.', 'Vær i ytre felt med blinklys; trykk ▶ når den blir grønn.']
  },
  solid_line: {
    sev: 'fail',
    t: ['Crossed a solid lane line', 'Krysset heltrukken feltlinje'],
    what: ['You changed lane where the line is solid.', 'Du skiftet felt der linjen er heltrukken.'],
    why: ['Solid means no lane change. Choose your lane earlier.', 'Heltrukken linje betyr ikke feltskifte. Velg felt tidligere.'],
    fix: ['Change while the line is still broken.', 'Skift felt mens linjen fortsatt er stiplet.']
  },
  signal_on: {
    sev: 'note',
    t: ['Indicator left on', 'Glemte blinklyset på'],
    what: ['Your indicator stayed on after the lane change.', 'Blinklyset sto på etter feltskiftet.'],
    why: ['It tells others you’re about to move.', 'Det sier til andre at du skal flytte deg.'],
    fix: ['Switch it off once settled.', 'Slå det av når du er på plass.']
  },
  unsafe_overtake: {
    sev: 'fail',
    t: ['Unsafe overtaking', 'Farlig forbikjøring'],
    what: ['You pulled out to overtake with oncoming traffic too close.', 'Du trakk ut for å kjøre forbi med møtende trafikk for nær.'],
    why: ['An overtake needs a long clear view. Forcing oncoming drivers to brake is one of the most dangerous mistakes on a country road.', 'En forbikjøring krever lang fri sikt. Å tvinge møtende til å bremse er en av de farligste feilene på landevei.'],
    fix: ['Wait behind until the road is clear well beyond what you need — when in doubt, don’t.', 'Vent bak til veien er klar langt fremover – er du i tvil, la være.']
  },
  solid_center: {
    sev: 'fail',
    t: ['Crossed the solid centre line', 'Krysset sperrelinje'],
    what: ['You drove over a solid yellow centre line (sperrelinje).', 'Du kjørte over en heltrukken gul midtlinje (sperrelinje).'],
    why: ['Solid centre lines mark places where overtaking is too dangerous — crossing them is forbidden.', 'Sperrelinje viser at forbikjøring er for farlig – det er forbudt å krysse den.'],
    fix: ['Overtake only where the centre line is broken, and finish before it turns solid.', 'Kjør forbi bare der midtlinjen er stiplet, og bli ferdig før den blir heltrukken.']
  },
  cut_in: {
    sev: 'fail',
    t: ['Cut in too early', 'Skar inn for tidlig'],
    what: ['You moved back right in front of the vehicle you overtook.', 'Du gikk tilbake rett foran kjøretøyet du kjørte forbi.'],
    why: ['The overtaken driver has to brake. Leave a clear gap first.', 'Den du kjørte forbi må bremse. Ha god avstand før du går inn.'],
    fix: ['Return when you can see the vehicle in your inside mirror.', 'Gå inn igjen når du ser kjøretøyet i innvendig speil.']
  },
  stay_onc: {
    sev: 'note',
    t: ['Stayed in the oncoming lane', 'Ble liggende i motsatt felt'],
    what: ['You stayed on the wrong side after passing.', 'Du ble liggende i motsatt kjørefelt etter forbikjøringen.'],
    why: ['Every second there is a head-on risk.', 'Hvert sekund der er en risiko for frontkollisjon.'],
    fix: ['Signal right, check and move back as soon as there is room.', 'Blink høyre, sjekk og gå tilbake så snart det er plass.']
  },
  slow_merge: {
    sev: 'fail',
    t: ['Merged far too slowly', 'For lav fart ved innfletting'],
    what: ['You merged onto the motorway below 60 km/h.', 'Du flettet inn på motorveien under 60 km/t.'],
    why: ['Traffic arriving at 100+ km/h has to brake hard. Using the acceleration lane properly is a classic test point.', 'Trafikk i over 100 km/t må bremse kraftig. Riktig bruk av akselerasjonsfeltet er et klassisk prøvepunkt.'],
    fix: ['Accelerate firmly on the ramp to match traffic speed before merging.', 'Gi god gass på rampen og tilpass farten før du fletter inn.']
  },
  merge_slowish: {
    sev: 'note',
    t: ['Merged a bit slowly', 'Litt lav fart ved innfletting'],
    what: ['You merged between 60 and 80 km/h.', 'Du flettet inn mellom 60 og 80 km/t.'],
    why: ['Close to traffic speed makes it easy for others to fit around you.', 'Nær trafikkens fart gjør det lett for andre å tilpasse seg.'],
    fix: ['Aim for 80–100 km/h at the end of the ramp.', 'Sikt mot 80–100 km/t ved slutten av rampen.']
  },
  ramp_end: {
    sev: 'fail',
    t: ['Ran out of acceleration lane', 'Akselerasjonsfeltet tok slutt'],
    what: ['You reached the end of the on-ramp without merging.', 'Du kom til enden av påkjøringen uten å flette inn.'],
    why: ['Stopping at the end of the ramp is dangerous and very hard to recover from.', 'Å stoppe ved enden av rampen er farlig og vanskelig å komme seg ut av.'],
    fix: ['Look for your gap early and adjust speed to fit in.', 'Se etter luka tidlig og tilpass farten.']
  },
  keep_right: {
    sev: 'note',
    t: ['Stayed in the left lane', 'Ble liggende i venstre felt'],
    what: ['You stayed in the left lane with the right lane free.', 'Du ble i venstre felt selv om høyre var ledig.'],
    why: ['On a motorway you keep right and use the left lane to overtake.', 'På motorvei holder du til høyre og bruker venstre felt til forbikjøring.'],
    fix: ['Signal right, check and move back once you have passed.', 'Blink høyre, sjekk og gå tilbake når du har kjørt forbi.']
  },
  pass_right: {
    sev: 'fail',
    t: ['Overtook on the right', 'Kjørte forbi på høyre side'],
    what: ['You passed a car in the left lane while you were in the right lane.', 'Du kjørte forbi en bil i venstre felt mens du lå i høyre felt.'],
    why: ['Others don’t expect it, and it is not allowed in free-flowing traffic.', 'Andre forventer det ikke, og det er ikke tillatt i fri trafikk.'],
    fix: ['Ease off and stay behind, or pass properly on the left.', 'Slipp av og bli bak, eller kjør forbi på venstre side.']
  },
  brake_main: {
    sev: 'note',
    t: ['Slowed down on the motorway', 'Bremset på motorveien'],
    what: ['You dropped below 85 km/h before you were in the exit lane.', 'Du gikk under 85 km/t før du var i avkjøringsfeltet.'],
    why: ['Traffic behind expects motorway speed — slow down in the exit lane instead.', 'Trafikken bak forventer motorveifart – senk farten i avkjøringsfeltet.'],
    fix: ['Keep your speed, move into the exit lane, then brake.', 'Hold farten, gå inn i avkjøringsfeltet, og brems der.']
  },
  red_light: {
    sev: 'fail',
    t: ['Drove through a red light', 'Kjørte på rødt lys'],
    what: ['You crossed the stop line on red.', 'Du kjørte over stopplinjen på rødt.'],
    why: ['Running a red light is an immediate fail and a serious danger to cross traffic.', 'Å kjøre på rødt gir umiddelbar stryk og er livsfarlig for kryssende trafikk.'],
    fix: ['Look ahead at the lights and adjust your speed early.', 'Se langt frem på lysene og tilpass farten tidlig.']
  },
  amber: {
    sev: 'fail',
    t: ['Drove on amber when you could stop', 'Kjørte på gult når du kunne stoppet'],
    what: ['The light had been amber for a while, so you had time to stop.', 'Lyset hadde vært gult en stund, så du rakk å stoppe.'],
    why: ['Amber means stop if you can do so safely.', 'Gult betyr stopp hvis du kan gjøre det trygt.'],
    fix: ['Watch for the change and be ready to stop.', 'Følg med på skiftet og vær klar til å stoppe.']
  },
  turn_lane: {
    sev: 'fail',
    t: ['Wrong lane for the left turn', 'Feil felt for venstresving'],
    what: ['You reached the junction in the right lane while turning left.', 'Du kom til krysset i høyre felt og skulle til venstre.'],
    why: ['You cross the path of traffic in the left lane.', 'Du krysser kjørebanen til dem i venstre felt.'],
    fix: ['Get into the left lane in good time.', 'Legg deg i venstre felt i god tid.']
  },
  turn_signal: {
    sev: 'fail',
    t: ['No signal for the left turn', 'Blinket ikke før venstresving'],
    what: ['You weren’t signalling left in good time before the junction.', 'Du blinket ikke til venstre i god tid før krysset.'],
    why: ['Oncoming and following traffic need to know your intention.', 'Møtende og bakenforliggende må vite hva du skal.'],
    fix: ['Signal left well before the stop line.', 'Blink til venstre godt før stopplinjen.']
  },
  turn_yield: {
    sev: 'fail',
    t: ['Didn’t give way when turning left', 'Vek ikke ved venstresving'],
    what: ['You turned in front of oncoming traffic.', 'Du svingte foran møtende trafikk.'],
    why: ['When turning left you give way to oncoming traffic, even on green.', 'Ved venstresving har du vikeplikt for møtende, også på grønt.'],
    fix: ['Drive into the junction, wait, and turn only with a clear gap.', 'Kjør frem i krysset, vent, og sving bare når det er klart.']
  },
  missed_turn: {
    sev: 'note',
    t: ['Missed the left turn', 'Bom på venstresvingen'],
    what: ['You drove straight on.', 'Du kjørte rett frem.'],
    why: ['Not a fail if done safely — the examiner will guide you back.', 'Ikke stryk om det skjer trygt – sensor leder deg tilbake.'],
    fix: ['Arm the turn with ◀ once you are past the stop line.', 'Trykk ◀ når du er forbi stopplinjen.']
  },
  bus_lane: {
    sev: 'fail',
    t: ['Drove in the bus lane', 'Kjørte i kollektivfeltet'],
    what: ['You drove in the lane reserved for buses and taxis.', 'Du kjørte i feltet som er reservert for buss og taxi.'],
    why: ['Bus lanes are only for permitted vehicles.', 'Kollektivfelt er bare for kjøretøy med tillatelse.'],
    fix: ['Read the signs early and move left in good time.', 'Les skiltene tidlig og bytt felt i god tid.']
  },
  bus_yield: {
    sev: 'fail',
    t: ['Didn’t let the bus out', 'Slapp ikke ut bussen'],
    what: ['You drove past the bus while it was signalling to leave the stop.', 'Du kjørte forbi bussen mens den blinket ut fra holdeplassen.'],
    why: ['On roads of 60 km/h or less you must give way to a bus leaving a stop.', 'På veier med 60 km/t eller lavere har du vikeplikt for buss som kjører ut fra holdeplass.'],
    fix: ['Slow down and let it pull out, or change lane in good time.', 'Senk farten og slipp den ut, eller skift felt i god tid.']
  },
  moose_hit: {
    sev: 'fail',
    t: ['Hit a moose', 'Kolliderte med elg'],
    what: ['You hit the moose crossing the road.', 'Du kjørte på elgen som krysset veien.'],
    why: ['Moose collisions are often deadly. After a warning sign you must be ready to brake.', 'Elgkollisjoner er ofte dødelige. Etter elgfare-skilt må du være klar til å bremse.'],
    fix: ['Scan the verges and slow down when an animal appears.', 'Følg med i veikanten og senk farten når et dyr dukker opp.']
  },
  wrong_exit: {
    sev: 'note',
    t: ['Took a different exit', 'Tok feil avkjøring'],
    what: ['You left by another exit than instructed.', 'Du kjørte ut en annen avkjøring enn sagt.'],
    why: ['Not a fail by itself if safe — the examiner guides you back.', 'Ikke stryk i seg selv om det er trygt – sensor leder deg tilbake.'],
    fix: ['Count the exits as you pass them.', 'Tell avkjøringene mens du passerer.']
  },
  park_curb: {
    sev: 'fail',
    t: ['Hit the kerb or parked car', 'Trafikkskade mot kantstein eller bil'],
    what: ['You touched the kerb or another parked car while manoeuvring.', 'Du var borti kantsteinen eller en annen parkert bil under manøvreringen.'],
    why: ['Touching another vehicle or mounting the kerb is an immediate fail on the test.', 'Å komme borti en annen bil eller kjøre opp på fortauet gir umiddelbar stryk.'],
    fix: ['Keep low speed, check both mirrors and stop before steering sharply.', 'Hold lav fart, sjekk begge speil og stopp før du svinger skarpt.']
  },
  park_no_check: {
    sev: 'fail',
    t: ['Parked without observation check', 'Parkerte uten observasjon / skulderblikk'],
    what: ['You pulled into the bay without checking mirrors/blind spot or signalling.', 'Du svingte inn i luken uten å sjekke speil/blindsone eller blinke.'],
    why: ['Examiners require full 360° observation and clear signalling before parking.', 'Sensor krever full 360°-observasjon og tydelig blinklys før parkering.'],
    fix: ['Signal towards the bay and tap the eye check before steering in.', 'Blink mot luken og sjekk speil/blindsone før du svinger inn.']
  },
  park_line: {
    sev: 'note',
    t: ['Parked outside the bay lines', 'Utenfor oppmerkingen'],
    what: ['You stopped before reaching the parking bay or left the car crooked.', 'Du stoppet før oppmerkingen eller sto skjevt i luken.'],
    why: ['You should align cleanly inside the marked bay.', 'Du bør stå rett og innenfor linjene i oppmerkingen.'],
    fix: ['Pull forward or adjust until the car is centred inside the bay.', 'Kjør rolig frem til bilen står midt i oppmerkingen.']
  },
  rev_motorway: {
    sev: 'fail',
    t: ['Reversed on a motorway', 'Rygget på motorvei'],
    what: ['You reversed on the motorway or motorway ramp.', 'Du rygget på motorveien eller på-/avkjøringsrampen.'],
    why: ['Reversing or turning around on a motorway or motor vehicle road is strictly prohibited and extremely dangerous.', 'Det er strengt forbudt og livsfarlig å rygge eller snu på motorvei og motortrafikkvei.'],
    fix: ['Never reverse on a motorway — continue to the next exit if you miss yours.', 'Rygg aldri på motorvei – kjør til neste avkjøring hvis du kjører feil.']
  },
  rev_roundabout: {
    sev: 'fail',
    t: ['Reversed inside a roundabout', 'Rygget inne i rundkjøringen'],
    what: ['You reversed while circulating in the roundabout.', 'Du rygget inne i selve rundkjøringen.'],
    why: ['Traffic behind you expects forward movement; reversing in a roundabout creates immediate collision risk.', 'Trafikken bak forventer flyt fremover – rygging i rundkjøringen gir stor fare for kollisjon.'],
    fix: ['If you miss your exit, stay in the roundabout and take another lap.', 'Bommer du på avkjøringen, kjør en runde til.']
  },
  rev_no_check: {
    sev: 'fail',
    t: ['Reversed without observation check', 'Rygget uten å sjekke speil/blindsone'],
    what: ['You reversed without checking your mirrors or blind spots.', 'Du rygget uten å sjekke speil eller blindsone.'],
    why: ['When reversing you have a strict duty to give way to everyone and ensure clear visibility.', 'Ved rygging har du vikeplikt for alle og må sikre god sikt bakover.'],
    fix: ['Tap Check L (A) or Check R (D) before and while reversing.', 'Trykk Sjekk V (A) eller Sjekk H (D) før og mens du rygger.']
  },
  emerg_slow: {
    sev: 'fail',
    t: ['Stopped too late in emergency stop', 'Stoppet for sent ved nødbrems'],
    what: ['You did not bring the car to a complete stop within the safe zone after the command.', 'Du fikk ikke bilen til full stans innen sikkerhetssonen etter kommandoen.'],
    why: ['In an emergency stop, delayed reaction or weak braking can cause a severe collision.', 'Ved nødbrems kan sen reaksjon eller svak bremsing føre til alvorlig ulykke.'],
    fix: ['Brake firmly and smoothly as soon as the examiner calls STOP.', 'Brems bestemt og kontrollert med én gang sensor roper STOPP.']
  },
  uturn_no_rev: {
    sev: 'note',
    t: ['Completed turn without reversing', 'Fullførte uten å rygge'],
    what: ['You drove through the turning zone without practising the reverse step.', 'Du kjørte gjennom snusonene uten å øve på ryggetrinnet.'],
    why: ['On narrow streets, a 3-point turn requires reversing cleanly with mirror checks.', 'I trange gater krever en vending at du rygger kontrollert med speil- og skulderblikk.'],
    fix: ['Stop in the zone, check mirrors (A/D), reverse briefly (R), then drive on.', 'Stopp i sonen, sjekk speil (A/D), rygg kort (R), og kjør videre.']
  }
};

export const REW = {
  overtake_ok: ['Safe overtake', 'Trygg forbikjøring'],
  merge_ok: ['Smooth merge', 'Fin innfletting'],
  light_ok: ['Stopped for the light', 'Stoppet for lyset'],
  turn_ok: ['Gave way, then turned', 'Vek, så svingte'],
  bus_ok: ['Let the bus out', 'Slapp ut bussen'],
  moose_ok: ['Watched out for the moose', 'Passet på elgen'],
  lane_ok: ['Right lane choice', 'Riktig feltvalg'],
  entry_ok: ['Safe entry', 'Trygg innkjøring'],
  lc_ok: ['Clean lane change', 'Fint feltskifte'],
  sig_ok: ['Signalled out in time', 'Blinket ut i tide'],
  ped_ok: ['Gave way to pedestrian', 'Vek for fotgjenger'],
  park_ok: ['Clean bay park', 'Fin parkering i luke'],
  emerg_ok: ['Clean emergency stop', 'Fin nødbrems'],
  uturn_ok: ['Safe 3-point turn', 'Trygg vending i tre trinn'],
  finish: ['Scenario complete', 'Fullført']
};

export const PEN = { fail: -40, note: -10 };
