export const SAFETY = [
  {
    c: ['Brakes', 'Bremser'],
    q: ['The examiner says «Kontroller at bremseservoen virker». What do you do?', 'Sensor sier «Kontroller at bremseservoen virker». Hva gjør du?'],
    o: [
      ['Engine off: press the brake pedal a few times and hold it. Start the engine — the pedal should sink slightly.', 'Motor av: tråkk bremsepedalen noen ganger og hold den inne. Start motoren – pedalen skal synke litt.'],
      ['Drive slowly and pull the handbrake.', 'Kjør sakte og dra i håndbrekket.'],
      ['Open the brake-fluid cap and check the colour.', 'Åpne lokket på bremsevæsken og sjekk fargen.']
    ],
    s: 'Med motoren av tråkker jeg bremsepedalen inn noen ganger og holder den inne. Når jeg starter motoren, skal pedalen synke litt – da virker servoen.',
    w: ['The servo boosts your foot pressure. Without it the car still brakes, but you need much more force.', 'Servoen forsterker trykket fra foten. Uten den bremser bilen fortsatt, men du må trykke mye hardere.']
  },
  {
    c: ['Brakes', 'Bremser'],
    q: ['Where do you check the brake fluid, and what is the right level?', 'Hvor sjekker du bremsevæsken, og hva er riktig nivå?'],
    o: [
      ['In the reservoir under the bonnet — between MIN and MAX, read without opening it.', 'På beholderen under panseret – mellom MIN og MAX, uten å åpne den.'],
      ['On a dipstick, between the marks.', 'På en peilepinne, mellom merkene.'],
      ['In the dashboard menu; anything above zero is fine.', 'I menyen på dashbordet; alt over null er greit.']
    ],
    s: 'Bremsevæsken sjekker jeg på beholderen under panseret. Nivået skal være mellom MIN og MAX. Lavt nivå kan bety slitte bremseklosser eller lekkasje.',
    w: ['Brake fluid absorbs moisture, so you read the level through the see-through reservoir.', 'Bremsevæske trekker til seg fuktighet, så du leser av nivået gjennom den gjennomsiktige beholderen.']
  },
  {
    c: ['Tyres', 'Dekk'],
    q: ['What is the legal minimum tread depth (mønsterdybde)?', 'Hva er minstekravet til mønsterdybde?'],
    o: [
      ['1.6 mm on summer tyres; 3 mm on winter tyres in the winter season.', '1,6 mm på sommerdekk; 3 mm på vinterdekk i vintersesongen.'],
      ['3 mm summer, 5 mm winter.', '3 mm sommer, 5 mm vinter.'],
      ['1 mm all year.', '1 mm hele året.']
    ],
    s: 'Minst 1,6 mm på sommerdekk og 3 mm på vinterdekk i vintersesongen. Slitasjevarslerne i mønsteret viser minstekravet.',
    w: ['Check where the tyre is most worn. The small wear bars in the grooves show the minimum.', 'Sjekk der dekket er mest slitt. Slitasjevarslerne i sporene viser minstekravet.']
  },
  {
    c: ['Tyres', 'Dekk'],
    q: ['What can happen if you drive with too little tread?', 'Hva kan skje hvis du kjører med for lite mønster?'],
    o: [
      ['Higher risk of aquaplaning and longer braking distance.', 'Større fare for vannplaning og lengre bremselengde.'],
      ['The engine loses power.', 'Motoren mister kraft.'],
      ['Nothing if the pressure is right.', 'Ingenting hvis lufttrykket er riktig.']
    ],
    s: 'Faren for vannplaning øker fordi mønsteret ikke klarer å lede bort vannet, og bremselengden blir lengre.',
    w: ['The grooves pump water away. Without them the tyre can ride up on a film of water.', 'Sporene leder bort vannet. Uten dem kan dekket flyte opp på en vannfilm.']
  },
  {
    c: ['Registration', 'Vognkort'],
    q: ['The vognkort says the car’s permitted total weight is 1,945 kg. How heavy a trailer may you tow on a class B licence?', 'Vognkortet sier tillatt totalvekt 1945 kg. Hvor tung henger kan du trekke med klasse B?'],
    o: [
      ['1,555 kg: 3,500 minus 1,945 — if the car’s own towing limit allows it.', '1555 kg: 3500 minus 1945 – hvis bilens tillatte hengervekt tillater det.'],
      ['1,945 kg — same as the car.', '1945 kg – det samme som bilen.'],
      ['3,500 kg.', '3500 kg.']
    ],
    s: '3500 kg minus bilens tillatte totalvekt: 3500 − 1945 = 1555 kg. Jeg sjekker også i vognkortet at bilen kan trekke så mye. En henger på 750 kg kan jeg alltid trekke.',
    w: ['Car plus trailer may be up to 3,500 kg combined permitted weight; a trailer up to 750 kg is always allowed.', 'Bil og henger kan til sammen ha tillatt totalvekt opp til 3500 kg; henger opp til 750 kg er alltid lov.']
  },
  {
    c: ['Tyres', 'Dekk'],
    q: ['How do you check that the tyres are legal for this car?', 'Hvordan sjekker du at dekkene er lovlige på bilen?'],
    o: [
      ['Compare size and load index on the sidewall with the vognkort.', 'Sammenlign dimensjon og bæreevne på dekket med vognkortet.'],
      ['Check all four are the same brand.', 'Sjekk at alle fire er samme merke.'],
      ['Check the production year only.', 'Sjekk bare produksjonsåret.']
    ],
    s: 'Jeg sammenligner dekkdimensjonen, for eksempel 215/50R18, og bæreevnen på dekket med vognkortet.',
    w: ['Also look for cuts and bulges. Wear on one edge can mean a wheel-alignment fault.', 'Se også etter kutt og bulker. Slitasje på én kant kan bety feil på hjulstillingen.']
  },
  {
    c: ['Tyres', 'Dekk'],
    q: ['Where do you find the correct tyre pressure (lufttrykk)?', 'Hvor finner du riktig lufttrykk?'],
    o: [
      ['On the sticker in the door pillar or fuel flap, or in the manual — measured on cold tyres.', 'På merket i dørstolpen eller tanklokket, eller i instruksjonsboka – målt på kalde dekk.'],
      ['On the sidewall: always the maximum.', 'På dekksiden: alltid maksimum.'],
      ['In the vognkort.', 'I vognkortet.']
    ],
    s: 'Riktig lufttrykk står på merket i dørstolpen eller tanklokket, eller i instruksjonsboka. Jeg måler når dekkene er kalde.',
    w: ['Low pressure gives vague steering and longer braking; with a heavy load, use the higher “loaded” pressure.', 'Lavt trykk gir dårlig styring og lengre bremselengde; med tung last bruker du trykket for full last.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['How can you check the brake lights on your own?', 'Hvordan kan du sjekke bremselysene alene?'],
    o: [
      ['Press the pedal and look at the reflection in a window or garage door — or ask someone.', 'Tråkk på bremsen og se refleksen i et vindu eller en garasjeport – eller spør noen.'],
      ['Look at the dashboard with hazards on.', 'Se på dashbordet med nødblink på.'],
      ['Only a workshop can check them.', 'Bare et verksted kan sjekke dem.']
    ],
    s: 'Jeg tråkker på bremsen og ser refleksen i et vindu eller en garasjeport bak bilen, eller ber noen se etter.',
    w: ['Drivers behind rely on your brake lights to react in time.', 'Bilistene bak deg trenger bremselysene for å reagere i tide.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['When should you use the hazard lights (nødsignal)?', 'Når skal du bruke nødsignal?'],
    o: [
      ['When the car is stopped where it may endanger or block others — with the warning triangle out.', 'Når bilen står slik at den kan være til fare eller hinder – og sett ut varseltrekanten.'],
      ['When parking briefly on the pavement.', 'Når du parkerer kort på fortauet.'],
      ['To thank another driver.', 'For å takke en annen sjåfør.']
    ],
    s: 'Nødsignal bruker jeg når bilen står slik at den kan være til fare eller hinder, for eksempel ved motorstopp. Da setter jeg også ut varseltrekanten.',
    w: ['Show the examiner the button and that all indicators flash.', 'Vis sensor knappen og at alle blinklysene blinker.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['Must you drive with lights on in daylight in Norway?', 'Må du kjøre med lys om dagen i Norge?'],
    o: [
      ['Yes — dipped beam or daytime running lights at all times.', 'Ja – nærlys eller kjørelys hele tiden.'],
      ['Only October to March.', 'Bare oktober til mars.'],
      ['Only in tunnels.', 'Bare i tunneler.']
    ],
    s: 'Ja, i Norge skal jeg alltid kjøre med lys – nærlys eller kjørelys – også om dagen.',
    w: ['Daytime running lights often leave the rear lamps off — use dipped beam in rain, dusk and tunnels.', 'Kjørelys tenner ofte ikke baklysene – bruk nærlys i regn, skumring og tunnel.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['How do you show that the high beam (fjernlys) works?', 'Hvordan viser du at fjernlyset virker?'],
    o: [
      ['Switch it on: a blue indicator lamp lights up in the dashboard and the lights shine further.', 'Slå det på: et blått kontrollys tennes i dashbordet og lyset når lenger.'],
      ['Flash the hazard lights.', 'Blink med nødsignalet.'],
      ['Turn on the fog lights.', 'Slå på tåkelyset.']
    ],
    s: 'Jeg slår på fjernlyset. Da tennes det blå kontrollyset, og lyset når lenger frem. Jeg blender ned når jeg møter trafikk.',
    w: ['Dip in good time when meeting or following other traffic so you don’t dazzle them.', 'Blend ned i god tid når du møter eller kjører bak andre, så du ikke blender dem.']
  },
  {
    c: ['Lights', 'Lys'],
    q: ['When may you use the rear fog light (tåkebaklys)?', 'Når kan du bruke tåkebaklys?'],
    o: [
      ['Only in very poor visibility, e.g. thick fog or heavy snow.', 'Bare ved svært dårlig sikt, f.eks. tett tåke eller kraftig snøvær.'],
      ['Whenever it is dark.', 'Når det er mørkt.'],
      ['In all rain.', 'I alt regn.']
    ],
    s: 'Tåkebaklys bruker jeg bare når sikten er svært dårlig. Ellers kan det blende de som kjører bak meg.',
    w: ['It is as bright as a brake light, so in normal conditions it dazzles and confuses drivers behind.', 'Det er like sterkt som et bremselys, så ellers blender og forvirrer det dem bak.']
  },
  {
    c: ['Engine', 'Motor'],
    q: ['How do you check the coolant (kjølevæske)?', 'Hvordan sjekker du kjølevæsken?'],
    o: [
      ['Engine cold: level in the expansion tank between MIN and MAX. Never open it hot.', 'Kald motor: nivået på ekspansjonstanken mellom MIN og MAX. Aldri åpne den varm.'],
      ['Engine hot, open the cap and look.', 'Varm motor, åpne lokket og se.'],
      ['Pull the dipstick.', 'Trekk ut peilepinnen.']
    ],
    s: 'Kjølevæsken sjekker jeg når motoren er kald. Nivået på ekspansjonstanken skal være mellom MIN og MAX. Jeg åpner aldri lokket når motoren er varm.',
    w: ['The system is under pressure when hot — opening it can spray scalding liquid.', 'Systemet står under trykk når det er varmt – åpner du, kan kokende væske sprute ut.']
  },
  {
    c: ['Engine', 'Motor'],
    q: ['How do you check the engine oil?', 'Hvordan sjekker du motoroljen?'],
    o: [
      ['Level ground, engine off a few minutes; pull, wipe, reinsert and read the dipstick.', 'Vannrett, motor av en stund; trekk ut, tørk av, stikk inn igjen og les av peilepinnen.'],
      ['Engine running, read at once.', 'Med motoren i gang, les av med en gang.'],
      ['If the oil light is off, the level is fine.', 'Er oljelampen av, er nivået greit.']
    ],
    s: 'Bilen skal stå vannrett og motoren ha vært av en stund. Jeg trekker ut peilepinnen, tørker av, stikker den inn igjen og leser av. Nivået skal være mellom merkene.',
    w: ['The oil lamp usually warns about pressure, not level — by then damage may already be happening.', 'Oljelampen varsler som regel om trykk, ikke nivå – da kan skaden allerede være i gang.']
  },
  {
    c: ['Dashboard', 'Instrumenter'],
    q: ['A red warning light comes on. What does it mean?', 'Et rødt varsellys tennes. Hva betyr det?'],
    o: [
      ['Stop as soon as it’s safe and find out why — red means serious.', 'Stopp så snart det er trygt og finn ut hvorfor – rødt betyr alvorlig.'],
      ['Book a service next month.', 'Bestill service neste måned.'],
      ['Information only.', 'Bare informasjon.']
    ],
    s: 'Rødt varsellys betyr at jeg skal stoppe så snart det er trygt og finne ut hva det er. Gult betyr at noe bør sjekkes snart.',
    w: ['Learn the red lamps for brakes, oil pressure, charging and coolant temperature in your test car.', 'Lær de røde lampene for brems, oljetrykk, lading og kjølevæsketemperatur i bilen du kjører opp i.']
  },
  {
    c: ['Dashboard', 'Instrumenter'],
    q: ['The yellow ABS lamp stays on while driving. What does it mean?', 'Den gule ABS-lampen lyser under kjøring. Hva betyr det?'],
    o: [
      ['The ABS may not work; normal brakes still work, but the wheels can lock — get it checked.', 'ABS kan ha falt ut; vanlige bremser virker, men hjulene kan låse seg – få det sjekket.'],
      ['The brakes have failed completely.', 'Bremsene har sviktet helt.'],
      ['The parking brake is on.', 'Parkeringsbremsen er på.']
    ],
    s: 'ABS-lampen betyr feil på låsefrie bremser. Bilen bremser fortsatt, men hjulene kan låse seg ved hard oppbremsing. Den må sjekkes på verksted.',
    w: ['With locked wheels you can’t steer while braking hard — leave more distance until it’s fixed.', 'Med låste hjul kan du ikke styre under kraftig oppbremsing – hold større avstand til det er fikset.']
  },
  {
    c: ['Dashboard', 'Instrumenter'],
    q: ['The red battery lamp comes on while driving. What is wrong?', 'Den røde batterilampen lyser under kjøring. Hva er galt?'],
    o: [
      ['The charging system has a fault — the battery is not being charged.', 'Det er feil på ladingen – batteriet blir ikke ladet.'],
      ['The battery is full.', 'Batteriet er fulladet.'],
      ['The radio uses too much power.', 'Radioen bruker for mye strøm.']
    ],
    s: 'Batterilampen betyr at batteriet ikke lades, for eksempel feil på dynamoen eller drivreima. Jeg stopper og får det sjekket.',
    w: ['A broken drive belt can also stop the coolant pump on some engines.', 'En røket drivreim kan på enkelte motorer også stoppe vannpumpa.']
  },
  {
    c: ['Steering', 'Styring'],
    q: ['How do you check the power steering (styreservo)?', 'Hvordan kontrollerer du styreservoen?'],
    o: [
      ['Turn the wheel with the engine off, then start the engine — it should get much lighter.', 'Vri på rattet med motoren av, start motoren – det skal bli mye lettere.'],
      ['Drive fast and let go of the wheel.', 'Kjør fort og slipp rattet.'],
      ['Check the oil dipstick.', 'Sjekk peilepinnen.']
    ],
    s: 'Med motoren av er rattet tungt. Når jeg starter motoren og vrir, skal det gå mye lettere – da virker styreservoen.',
    w: ['If the servo fails while driving, you can still steer, but it takes much more force.', 'Svikter servoen under kjøring, kan du fortsatt styre, men det krever mye mer kraft.']
  },
  {
    c: ['Brakes', 'Bremser'],
    q: ['How do you check the parking brake?', 'Hvordan kontrollerer du parkeringsbremsen?'],
    o: [
      ['Apply it — the warning lamp lights. With gear in and a little gas, the car should stay still.', 'Sett den på – varsellampen tennes. Med gir i og litt gass skal bilen stå i ro.'],
      ['Pull it while driving at speed.', 'Dra i den i fart.'],
      ['Push the car by hand.', 'Dytt bilen for hånd.']
    ],
    s: 'Jeg setter på parkeringsbremsen, varsellampen lyser, og med gir i og forsiktig gass skal bilen ikke rikke seg.',
    w: ['A weak parking brake can let the car roll on a hill.', 'En svak parkeringsbrems kan la bilen rulle i bakker.']
  },
  {
    c: ['Visibility', 'Sikt'],
    q: ['Why does washer fluid (spylervæske) matter in winter?', 'Hvorfor er spylervæske viktig om vinteren?'],
    o: [
      ['You must keep the windscreen clear; use fluid with antifreeze.', 'Du må holde frontruta ren; bruk væske med frostvæske.'],
      ['It cools the engine.', 'Den kjøler motoren.'],
      ['It is only for the rear window.', 'Den er bare for bakruta.']
    ],
    s: 'Jeg må kunne holde frontruta ren for god sikt. Om vinteren bruker jeg spylervæske med frostvæske.',
    w: ['Salt spray from an oncoming truck can blind you within seconds.', 'Saltsprut fra en møtende lastebil kan gjøre deg blind på sekunder.']
  },
  {
    c: ['Visibility', 'Sikt'],
    q: ['Snow on the car in the morning. What must be cleared before you drive?', 'Snø på bilen om morgenen. Hva må ryddes før du kjører?'],
    o: [
      ['All windows, mirrors and lights — and the roof, so snow doesn’t slide down.', 'Alle ruter, speil og lys – og taket, så snøen ikke sklir ned.'],
      ['Just a hole in the windscreen.', 'Bare et hull i frontruta.'],
      ['Nothing — the heater will fix it.', 'Ingenting – varmen fikser det.']
    ],
    s: 'Alle ruter, speil og lykter skal være rene før jeg kjører. Jeg fjerner også snø fra taket så den ikke sklir ned på ruta.',
    w: ['You need all-round visibility to see cyclists and pedestrians at crossings.', 'Du trenger sikt rundt hele bilen for å se syklister og gående ved gangfelt.']
  },
  {
    c: ['Visibility', 'Sikt'],
    q: ['The windows mist up. What is quickest?', 'Rutene dugger. Hva virker raskest?'],
    o: [
      ['Defroster on the windscreen with A/C and fresh air (not recirculation).', 'Defroster på frontruta med AC og friskluft (ikke resirkulering).'],
      ['Wipe with your hand while driving.', 'Tørk med hånda mens du kjører.'],
      ['Open the sunroof.', 'Åpne soltaket.']
    ],
    s: 'Jeg setter vifta på frontruta, slår på AC og friskluft. AC tørker lufta, så duggen forsvinner raskt.',
    w: ['Recirculated air keeps the moisture inside and makes it worse.', 'Resirkulert luft holder fuktigheten inne og gjør det verre.']
  },
  {
    c: ['Seating', 'Sittestilling'],
    q: ['How should the side mirrors be adjusted?', 'Hvordan skal sidespeilene stilles inn?'],
    o: [
      ['You just see the side of your own car, with the horizon about mid-mirror.', 'Du ser så vidt siden av din egen bil, med horisonten omtrent midt i speilet.'],
      ['Pointing at the rear wheels.', 'Rettet mot bakhjulene.'],
      ['Pointing at the sky to avoid glare.', 'Rettet mot himmelen mot blending.']
    ],
    s: 'Jeg skal så vidt se siden av bilen min, og horisonten skal ligge omtrent midt i speilet.',
    w: ['Even well-set mirrors leave a blind spot — that’s why you still need the shoulder check.', 'Selv riktige speil har en blindsone – derfor trenger du skulderblikk.']
  },
  {
    c: ['Seating', 'Sittestilling'],
    q: ['How should the head restraint (nakkestøtte) be set?', 'Hvordan skal nakkestøtten stilles?'],
    o: [
      ['Top level with the top of your head, and close to it.', 'Toppen i høyde med toppen av hodet, og nær hodet.'],
      ['As low as it goes.', 'Så lavt som mulig.'],
      ['Removed for comfort.', 'Tatt av for komforten.']
    ],
    s: 'Toppen av nakkestøtten skal være i høyde med toppen av hodet, og så nær hodet som mulig.',
    w: ['It protects against whiplash in a rear-end collision.', 'Den beskytter mot nakkeslengskader ved påkjøring bakfra.']
  },
  {
    c: ['Passengers', 'Passasjerer'],
    q: ['A rear-facing child seat in the front passenger seat. What must you do?', 'Bakovervendt barnesete i forsetet. Hva må du gjøre?'],
    o: [
      ['Deactivate the passenger airbag.', 'Koble ut kollisjonsputa på passasjersiden.'],
      ['Nothing special.', 'Ingenting spesielt.'],
      ['Lower the seat fully.', 'Senke setet helt.']
    ],
    s: 'Kollisjonsputa foran passasjeren må kobles ut når et bakovervendt barnesete står der.',
    w: ['An airbag inflating against a rear-facing seat can seriously injure the child.', 'En kollisjonspute som løser ut mot et bakovervendt sete kan skade barnet alvorlig.']
  },
  {
    c: ['Passengers', 'Passasjerer'],
    q: ['Who is responsible for passengers under 15 using a seat belt?', 'Hvem har ansvaret for at passasjerer under 15 år bruker belte?'],
    o: [
      ['The driver.', 'Føreren.'],
      ['The child’s parents only.', 'Bare foreldrene.'],
      ['Nobody — it’s optional for children.', 'Ingen – det er frivillig for barn.']
    ],
    s: 'Det er jeg som fører som har ansvaret for at passasjerer under 15 år er sikret.',
    w: ['Children under 135 cm must also use a suitable child restraint.', 'Barn under 135 cm skal i tillegg bruke egnet barnesikring.']
  },
  {
    c: ['Equipment', 'Utstyr'],
    q: ['Where do you place the warning triangle (varseltrekant)?', 'Hvor setter du ut varseltrekanten?'],
    o: [
      ['Well before the car so others can react in time — further back on fast roads.', 'God avstand bak bilen så andre rekker å reagere – lenger unna på veier med høy fart.'],
      ['On the roof of the car.', 'På taket av bilen.'],
      ['Right next to the bumper.', 'Rett ved støtfangeren.']
    ],
    s: 'Jeg setter varseltrekanten godt bak bilen, lenger unna jo høyere farten er, slik at andre rekker å reagere.',
    w: ['Put on a reflective vest and keep passengers behind the crash barrier if there is one.', 'Ta på refleksvest og få passasjerene bak autovernet hvis det finnes.']
  },
  {
    c: ['Load', 'Last'],
    q: ['You load a heavy roof box and luggage. What changes?', 'Du laster en tung takboks og bagasje. Hva endrer seg?'],
    o: [
      ['Longer braking distance, more body roll and crosswind effect — adjust tyre pressure and speed.', 'Lengre bremselengde, mer krengning og sidevind – juster lufttrykk og fart.'],
      ['Nothing at all.', 'Ingenting.'],
      ['Better grip in corners.', 'Bedre veigrep i svinger.']
    ],
    s: 'Med tung last blir bremselengden lengre og bilen mer påvirket av sidevind. Jeg justerer lufttrykket og farten, og sikrer lasten.',
    w: ['Loose items fly forward in a hard stop — secure everything.', 'Løse gjenstander flyr fremover ved kraftig bremsing – sikre alt.']
  },
  {
    c: ['Engine', 'Motor'],
    q: ['The red coolant-temperature lamp comes on. What do you do?', 'Den røde lampen for kjølevæsketemperatur tennes. Hva gjør du?'],
    o: [
      ['Stop safely, switch off and let it cool; don’t open the cap while hot.', 'Stopp trygt, slå av og la motoren kjøle seg; ikke åpne lokket mens den er varm.'],
      ['Drive faster to cool it with air.', 'Kjør fortere så lufta kjøler.'],
      ['Ignore it until home.', 'Ignorer den til du er hjemme.']
    ],
    s: 'Jeg stopper så snart det er trygt, slår av motoren og lar den kjøle seg. Jeg åpner ikke lokket før motoren er kald.',
    w: ['Driving on an overheated engine can destroy it.', 'Å kjøre videre med overopphetet motor kan ødelegge den.']
  },
  {
    c: ['Horn', 'Horn'],
    q: ['When should you use the horn?', 'Når skal du bruke hornet?'],
    o: [
      ['To warn of danger, to avoid an accident.', 'For å varsle om fare og unngå en ulykke.'],
      ['To greet friends.', 'For å hilse på venner.'],
      ['When someone drives slowly.', 'Når noen kjører sakte.']
    ],
    s: 'Hornet bruker jeg bare for å varsle om fare. Jeg viser at det virker ved å trykke kort på rattet.',
    w: ['Unnecessary use of the horn is not allowed.', 'Unødvendig bruk av horn er ikke tillatt.']
  }
];
