/* ---------- Start ---------- */
STATIONEN.sort((a,b)=>(a.nr||99)-(b.nr||99));
stundeVorbeiPruefen().finally(render);
planLaden();

/* Neue Version holen (wie KT Schule): beim Start und beim Zurückkehren */
async function versionPruefen(){if(!/github\.io$/.test(location.hostname))return;
  try{const r=await fetch(WURZEL+"version.txt?"+Date.now(),{cache:"no-store"});const v=(await r.text()).trim();
    if(!v||v===VERSION)return;
    /* höchstens ein Neuladen pro Version (sonst Schleife, solange GitHub noch die alte Seite ausliefert) */
    let schon=null;try{schon=sessionStorage.getItem("if5-neu")}catch(e){}
    if(schon===v)return;try{sessionStorage.setItem("if5-neu",v)}catch(e){}
    neuBereit=v;if(!laufend||laufend.st.spiel)neuLaden()}catch(e){}}
/* Seit 09.12.2026: Eine neue Version wirft niemanden mehr aus der Arbeit. Mitten in einem Teil wird nur vorgemerkt;
   geladen wird erst beim nächsten Teil- oder Stationswechsel (bzw. sofort, wenn das Kind gerade in keiner Station ist).
   Beim Neuladen wird das Tier NICHT freigegeben (kein db.pause), damit die neue Seite die Anmeldung nahtlos übernimmt. */
var neuBereit=null,neuLaedt=false;
async function neuLaden(){if(!neuBereit||neuLaedt||VS||location.hash.startsWith("#lehrer"))return false;
  neuLaedt=true;try{if(laufend)speichern(true);clearTimeout(pushTimer);await hochladen()}catch(e){}
  location.replace(location.pathname+"?v="+neuBereit+location.hash);return true}
/* Tab wird unsichtbar (auch kurz vor dem Schließen): Tier schon jetzt freigeben. Das klappt zuverlässiger als beim Schließen selbst (Firefox).
   Bleibt der Tab nur im Hintergrund offen, holt das nächste Lebenszeichen (≤ 20 s) das Tier mit demselben Schlüssel zurück. */
document.addEventListener("visibilitychange",()=>{if(!document.hidden){versionPruefen();lebenszeichen()}else if(sitzung&&!VS&&!neuLaedt){clearTimeout(pushTimer);hochladen();db.pause(sitzung.token)}});
/* Tab oder Fenster zu (seit 27.11.2026): Tier sofort wieder frei. Beim nächsten Öffnen tippt das Kind einfach wieder auf sein Tier.
   Solange die Seite offen ist, meldet sie sich regelmäßig („lebt“), siehe unten. */
/* Seit 07.12.2026: Lebenszeichen alle 20 Sekunden, auch wenn der Tab im Hintergrund ist (das Kind sitzt ja noch am PC).
   Kommt 90 Sekunden keins (PC aus, Browser abgestürzt, Schließen nicht angekommen), ist das Tier automatisch frei.
   Neu laden: pagehide gibt kurz frei, die neue Seite holt das Tier mit demselben Schlüssel sofort zurück.
   Antwortet der Server „gibt es nicht mehr“ (Lehrkraft hat abgemeldet oder jemand anderes ist jetzt drin), wird das Kind hier abgemeldet. */
function lebenszeichen(){if(!sitzung||VS)return;const t=sitzung.token;
  db.lebt(t).then(ok=>{if(ok===false&&sitzung&&sitzung.token===t)rauswurf("Du wurdest abgemeldet. Bitte melde dich neu an.")},()=>{})}
addEventListener("pagehide",()=>{if(!sitzung||neuLaedt)return;clearTimeout(pushTimer);hochladen();db.pause(sitzung.token)});
/* Zurück aus dem Seiten-Zwischenspeicher (Zurück-Knopf): Tier wieder belegen */
addEventListener("pageshow",e=>{if(e.persisted)lebenszeichen()});
setInterval(lebenszeichen,20000);
lebenszeichen();
versionPruefen();setInterval(versionPruefen,120000);
if("serviceWorker"in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register(WURZEL+"sw.js").catch(()=>{});
