// Julekalender til Kine – innhold
// Fyll ut én linje per dag. Legg bildene i mappen "bilder" med samme navn som her.
// Står et felt tomt, viser siden en hyggelig "kommer snart"-tekst i stedet.
//
//   bilde:   filnavn i bilder-mappen (jpg/png). Bruk liggende eller kvadratiske bilder.
//   tekst:   kort bildetekst, f.eks. hvor og når bildet er tatt
//   hint:    hvor dagens godteri er gjemt
//   melding: en hilsen fra deg (kan stå tom)

window.DAGER = [
  { bilde: "bilder/01.jpg", tekst: "Omsorgsfull", hint: "Takk for at du er omsorgsfull, du plastrer knær og trøster tårer. Godteriet ligger der du alltid finner noe som hjelper.", melding: "" }, // 1. desember
  { bilde: "bilder/02.jpg", tekst: "Trygg havn", hint: "Takk for at du er den tryggeste plassen de vet om. Godteriet har krøpet inn der det er like varmt og mykt som fanget ditt.", melding: "" }, // 2.
  { bilde: "bilder/03.jpg", tekst: "Heiagjeng", hint: "Takk for at du alltid heier, på hver konsert og i hvert 17. mai-tog. Godteriet venter der bunaden henger og gleder seg til mai.", melding: "" }, // 3.
  { bilde: "bilder/04.jpg", tekst: "Eventyrlyst", hint: "Takk for at du tar dem med ut og lar dem finne skatter i skogen. Dagens skatt ligger klar til neste tur.", melding: "" }, // 4.
  { bilde: "bilder/05.jpg", tekst: "Hjertet i familien", hint: "Takk for at du samler oss alle sammen. Godteriet gjemmer seg bak et av de små ansiktene på veggen.", melding: "" }, // 5.
  { bilde: "bilder/06.jpg", tekst: "Tøysekopp", hint: "Takk for at du tøyser og har det moro med oss. Godteriet er hos den som alltid rekker tunge tilbake når du gjør det.", melding: "" }, // 6.
  { bilde: "bilder/07.jpg", tekst: "Nysgjerrig", hint: "Takk for at du er nysgjerrig på verden og lærer dem å se de små tingene. Godteriet venter hos noe som alltid følger deg på oppdagelsesferd, ett skritt om gangen.", melding: "" }, // 7.
  { bilde: "bilder/08.jpg", tekst: "Løvemamma", hint: "Takk for at du har et så sterkt morsinstinkt og alltid passer på dem. Godteriet ligger der omsorgen får lokk på hver morgen.", melding: "" }, // 8.
  { bilde: "bilder/09.jpg", tekst: "Leser på kvelden", hint: "Takk for at du leser for dem på kvelden, kapittel etter kapittel. Godteriet har lagt seg mellom bladene i noe som aldri trenger strøm, rett ved der telefonen din får nattmat.", melding: "" }, // 9.
  { bilde: "bilder/10.jpg", tekst: "Allsidig", hint: "Takk for at du kan litt av alt, fra pepperkakehus til planlegging av hele familien. Godteriet ligger hos stjerner, hjerter og griser som bare får komme ut én gang i året.", melding: "" }, // 10.
  { bilde: "bilder/11.jpg", tekst: "Med på leken", hint: "Takk for at du aldri er for voksen til å prøve den dummeste hjelmen. Godteriet har krøpet inn i noe som holder tankene dine varme.", melding: "" }, // 11.
  { bilde: "bilder/12.jpg", tekst: "Stiller alltid opp", hint: "Takk for at du holder dem oppe til de står selv, på isen og ellers. Godteriet venter hos noe som har tunge, men aldri sier et ord.", melding: "" }, // 12.
  { bilde: "bilder/13.jpg", tekst: "Husker alt", hint: "Takk for at du husker hver bursdag og fikser det som trengs før noen andre har tenkt tanken. Godteriet ligger hos noe som alltid blir revet i stykker, og som alltid gjør noen glad.", melding: "" }, // 13.
  { bilde: "bilder/14.jpg", tekst: "Frisk luft", hint: "Takk for at du får oss ut av huset og gjør oss sunnere og friskere. Godteriet har sneket seg inn blant fem om dagen, og håper ingen teller.", melding: "" }, // 14.
  { bilde: "bilder/15.jpg", tekst: "Modig", hint: "Takk for at du kaster deg ut i det, og tar dem med deg. Godteriet har funnet det eneste stedet i huset der det regner innendørs.", melding: "" }, // 15.
  { bilde: "bilder/16.jpg", tekst: "Kosesjef", hint: "Takk for at du minner oss på å kose oss, også midt i en travel hverdag. Godteriet har sneket seg inn der det alltid er vinter, rett ved siden av sommerens beste kos.", melding: "" }, // 16.
  { bilde: "bilder/17.jpg", tekst: "Tålmodig", hint: "Takk for at du viser barna tålmodighet, også der jeg ikke har den selv. Godteriet venter i et rom som er oppkalt etter noe du har på hendene, men som aldri har sett et par.", melding: "" }, // 17.
  { bilde: "bilder/18.jpg", tekst: "Leser for dem", hint: "Takk for at du leser for dem på kvelden og lar historiene bli deres. Godteriet står i rekke og rad med eventyr som venter på å bli lest høyt.", melding: "" }, // 18.
  { bilde: "bilder/19.jpg", tekst: "Skinner", hint: "Takk for at du får huset, barna og deg selv til å skinne. Godteriet har gjemt seg blant pensler som aldri har malt et bilde.", melding: "" }, // 19.
  { bilde: "bilder/20.jpg", tekst: "Alt for barna", hint: "Takk for at du alltid setter barna først, og for at ingenting er for stort eller for smått når det gjelder dem. Godteriet venter der gresset, gjørma og syltetøyet forsvinner, runde etter runde.", melding: "" }, // 20.
  { bilde: "bilder/21.jpg", tekst: "Tar ansvar", hint: "Takk for at du tar ansvar, også for alt det ingen andre ser. Godteriet henger der det som låser opp hele huset hviler om natta.", melding: "" }, // 21.
  { bilde: "bilder/22.jpg", tekst: "Lyset i mørketida", hint: "Takk for at du tenner lys og gjør huset til et hjem, også de mørkeste dagene. Godteriet har lagt seg hos noen som bare jobber når det er mørkt, og som blir mindre for hver kveld.", melding: "" }, // 22.
  { bilde: "bilder/23.jpg", tekst: "Reiseleder", hint: "Takk for alle turene og reisene vi har hatt sammen, og for at du gjør dem til eventyr. Godteriet har pakket seg ned i noe som blir med på alle reisene, men står og venter resten av året.", melding: "" }, // 23.
  { bilde: "bilder/24.jpg", tekst: "Dronningen min", hint: "Disse 24 dagene har fått meg til å tenke på hvor mye jeg er takknemlig for med deg, Kine. Selv om du ikke alltid merker det i hverdagen, er jeg så glad for at du er akkurat den du er. I dag ligger godteriet der du hver morgen bestemmer hvem du skal være i dag.", melding: "" }  // 24. desember
];
