/* =====================================================================
   Informatik 5 — eigene Stunden-Seite für Jahrgang 5 (EKG Homberg, GNDO)
   Kinder: Klasse → Tier antippen (beim ersten Mal selbst aussuchen), dann im Lernpfad die nächste Station lösen.
   Lernpfad: Stationen der Reihe nach. Wie sie öffnen, stellt die Lehrkraft pro Klasse ein (wochenweise / alle frei / eine pro Tag). Wer heute fertig ist, darf auf den Spielplatz.
   Anmelden geht nur während der eigenen Stunde (Stundenplan unten) oder wenn die Lehrkraft von Hand öffnet.
   Lehrkraft (#lehrer): Stände sehen, Vornamen zuordnen (nur lokal), Klassen von Hand öffnen/schließen.
   Neue Stunde = neue Datei in src/stationen/ (siehe README).
   ===================================================================== */
const VERSION="2fdd8c770e";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=q=>document.querySelector(q);
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
/* Anmeldung des Kindes nur für diesen Tab: Neu laden behält sie, Tab oder Browser schließen meldet ab */
const ssGet=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}};
const ssSet=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ssDel=k=>{try{sessionStorage.removeItem(k)}catch(e){}};
function toast(t){document.querySelectorAll(".toast").forEach(x=>x.remove());const el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.textContent=t;document.body.append(el);setTimeout(()=>el.remove(),2400)}

/* Klassen und Stundenplan liegen in der Datenbank. Die Lehrkraft legt sie in der Lehrer-Ansicht an („+ Klasse“, „Unterricht ändern“).
   START_KLASSEN und START_PLAN sind nur der Startwert für ein Gerät, das noch nie verbunden war (und die erste Füllung der Vorschau). */
const START_KLASSEN=["5B","5D","5E"];
let KLASSEN=[...START_KLASSEN];
/* So lange öffnet „Jetzt öffnen“ von Hand */
const FREIGABE_MIN=90;

/* Stundenplan Informatik (deutsche Zeit). tag: 1=Mo … 5=Fr. Jedes Schuljahr anpassen.
   Anmelden geht PUFFER Minuten vor Beginn bis zum Ende der Stunde. Speichern geht auch danach noch.
   (Kein Puffer nach dem Ende, sonst überschneiden sich Stunden, die direkt aufeinander folgen.) */
const PUFFER=5;
/* gruppe: Halbgruppe wie im Notenbuch (1 oder 2). Steht auf den Kärtchen und ordnet die Lehrer-Ansicht. */
const START_PLAN=[
  {klasse:"5B",tag:1,von:"09:05",min:60,gruppe:1},   // 5B-1 Mo
  {klasse:"5B",tag:3,von:"11:25",min:60,gruppe:2},   // 5B-2 Mi
  {klasse:"5D",tag:3,von:"10:20",min:60,gruppe:1},   // 5D-1 Mi (laut Anmeldungen der Kinder)
  {klasse:"5D",tag:4,von:"13:40",min:60,gruppe:2},   // 5D-2 Do
  {klasse:"5E",tag:1,von:"08:00",min:60,gruppe:1},   // 5E-1 Mo
  {klasse:"5E",tag:5,von:"10:20",min:60,gruppe:2},   // 5E-2 Fr
];
let STUNDENPLAN=START_PLAN.map(x=>({...x}));
const TAGNAME=["","Montag","Dienstag","Mittwoch","Donnerstag","Freitag"];
const gruppenStunde=(kl,g)=>STUNDENPLAN.find(s=>s.klasse===kl&&s.gruppe===g);
const gruppenText=(kl,g,kurz)=>{const s=gruppenStunde(kl,g);return s?`Gruppe ${g} · ${kurz?TAGNAME[s.tag].slice(0,2):TAGNAME[s.tag]} ${s.von}`:`Gruppe ${g}`};
/* Ferien NRW 2026/27 (erster und letzter Ferientag). Bewegliche Ferientage der Schule hier ergänzen. */
const FERIEN=[["2026-12-23","2027-01-06"],["2027-03-22","2027-04-03"],["2027-05-18","2027-05-18"],["2027-07-19","2027-08-31"]];

/* =====================================================================
   Datenschicht. Zwei Modi mit denselben Funktionen:
   - ONLINE (GitHub Pages): isolierte Info5-Tabellen mit RLS; Kinderzugriff nur über enge RPC-Funktionen.
   - VORSCHAU (sonst): alles in diesem Browser.
   Namen liegen in der Lehrkraftansicht lokal und passwortverschlüsselt im eigenen Info5-Tresor.
   ===================================================================== */

/* Ausschließlich der öffentliche Publishable Key, nie ein service_role-Schlüssel. */
const ONLINE={url:"https://dvlvqtegkiqcrrryvptf.supabase.co",key:"sb_publishable_qlfHN92uscV60EW0-yCQBA_V9FZPvZm"};

/* Info5 und Info7 teilen sich eine Datenbank: Klassen, die mit „WP“ anfangen, gehören zu Info7 */
const IF5_KLASSE=k=>!/^WP/i.test(String(k||""));
const nurIF5Plan=p=>p&&Array.isArray(p.klassen)?{...p,klassen:p.klassen.filter(x=>IF5_KLASSE(x.klasse)),plan:(p.plan||[]).filter(x=>IF5_KLASSE(x.klasse))}:p;

const CLOUD=!!(ONLINE.url&&ONLINE.key&&/github\.io$/.test(location.hostname)&&window.supabase);
const sb=CLOUD?window.supabase.createClient(ONLINE.url,ONLINE.key):null;

/* Tiere: Jedes Kind sucht sich beim ersten Mal ein Tier aus (in der Klasse einmalig) */
/* Tiere: bewusst nur solche, die kein Schimpfwort und keine Angriffsfläche sind (kein Schwein, Hund, Esel, Affe, Schnecke …) */
const TIERE=[["🦊","Fuchs"],["🐼","Panda"],["🦁","Löwe"],["🐯","Tiger"],["🐨","Koala"],["🐧","Pinguin"],["🦉","Eule"],["🦈","Hai"],
  ["🐬","Delfin"],["🦜","Papagei"],["🦅","Adler"],["🐺","Wolf"],["🐻","Bär"],["🦔","Igel"],["🦦","Otter"],["🐆","Leopard"],
  ["🦌","Hirsch"],["🦎","Gecko"],["🐊","Krokodil"],["🦘","Känguru"],["🦖","Dino"],["🐉","Drache"],["🦓","Zebra"],["🐿️","Eichhörnchen"],
  ["🦇","Fledermaus"],["🦢","Schwan"],["🐙","Krake"],["🦂","Skorpion"],["🐴","Pferd"],["🦡","Dachs"],["🦝","Waschbär"],["🦞","Hummer"],["🦀","Krabbe"]];
const tierInfo=n=>{const t=TIERE.find(x=>x[1]===n);return t?{emoji:t[0],name:t[1]}:{emoji:"❓",name:n}};
const WEIBLICH=new Set(["Eule","Krake","Fledermaus","Krabbe"]),SAECHLICH=new Set(["Zebra","Känguru","Eichhörnchen","Krokodil","Pferd"]);
const artikel=n=>WEIBLICH.has(n)?"die":SAECHLICH.has(n)?"das":"der";

/* Gerätekennung (für „besetzt“): bleibt auf dem PC, auch nach dem Abmelden */
const GERAET=(()=>{let g=lsGet("if5-geraet");if(!g){g=Math.random().toString(36).slice(2,12);lsSet("if5-geraet",g)}return g})();

/* ---------- Stundenplan: Ist die Klasse gerade offen? (deutsche Zeit, Sommer-/Winterzeit automatisch) ---------- */
function berlin(ms=Date.now()){
  const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short",hourCycle:"h23"})
    .formatToParts(new Date(ms)).map(x=>[x.type,x.value]));
  return{datum:`${p.year}-${p.month}-${p.day}`,tag:{Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6,Sun:7}[p.weekday],min:+p.hour*60+ +p.minute};
}
const hm=s=>{const [h,m]=s.split(":").map(Number);return h*60+m};
function planOffen(klasse,ms=Date.now()){
  const b=berlin(ms);
  if(FERIEN.some(([v,z])=>b.datum>=v&&b.datum<=z))return false;
  return STUNDENPLAN.some(s=>s.klasse===klasse&&s.tag===b.tag&&b.min>=hm(s.von)-PUFFER&&b.min<hm(s.von)+s.min);
}
/* Nächste geplante Stunde (für die Anzeige) */
function naechsteStunde(klasse){
  for(let d=0;d<21;d++){const ms=Date.now()+d*864e5,b=berlin(ms);
    if(FERIEN.some(([v,z])=>b.datum>=v&&b.datum<=z))continue;
    const s=STUNDENPLAN.filter(x=>x.klasse===klasse&&x.tag===b.tag&&(d>0||hm(x.von)+x.min>b.min)).sort((a,c)=>hm(a.von)-hm(c.von))[0];
    if(s)return`${d===0?"heute":d===1?"morgen":new Date(ms).toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"2-digit"})} um ${s.von} Uhr`}
  return null;
}
function offenAus(klasse,fg){const n=Date.now();fg=fg||{};
  if((fg.zu_bis||0)>n)return false;if((fg.offen_bis||0)>n)return true;return planOffen(klasse)}

/* ---------- Vorschau-Datenbank im Browser (bildet die Supabase-Funktionen nach) ---------- */
const MIN75=90000;   // „besetzt“: Lebenszeichen in den letzten 90 Sekunden (seit 07.12.2026; davor 4 Min., bis 27.11. 75 Min.)
const vdb={
  lesen(){const d=lsGet("if5-vdb")||{kinder:[],staende:{},freigaben:{}};
    /* Erste Füllung der Vorschau: Klassen und Stundenplan aus START_KLASSEN / START_PLAN */
    if(!d.klassen){d.klassen={};START_KLASSEN.forEach(k=>d.klassen[k]={...STANDARD_REGEL,...((d.regeln||{})[k]||{})});d.plan=START_PLAN.map(x=>({...x}));delete d.regeln}
    return d},
  schreiben(d){lsSet("if5-vdb",d)},
};
const jetztMs=()=>Date.now();
/* Gruppensperre (seit 07.12.2026, wie aktuelle_gruppe in der Datenbank): Figur der anderen Halbgruppe in dieser Stunde nicht wählbar */
const vFremd=k=>{const g=aktuelleGruppe(k.klasse);return!!(k.gruppe&&g&&k.gruppe!==g)};
const vBesetzt=k=>!!(k.token&&k.geraet&&jetztMs()-k.aktiv<MIN75);

const db={
  online:CLOUD,

  /* --- Kinder --- */
  async offeneKlassen(){
    if(CLOUD){const {data,error}=await sb.rpc("info5_offene_klassen",{p_klassen:KLASSEN});if(error)throw error;return data||[]}
    const d=vdb.lesen();return KLASSEN.filter(k=>offenAus(k,d.freigaben[k]));
  },
  async tiere(klasse){
    /* Seit 07.12.2026 mit Gerätekennung: Das eigene Tier ist auf diesem PC nie „besetzt“ (Tab zu und wieder auf geht immer).
       Ohne die neue SQL (kind_tiere mit p_geraet) wie früher. */
    if(CLOUD){let {data,error}=await sb.rpc("info5_kind_tiere",{p_klasse:klasse,p_geraet:GERAET});
      if(error)({data,error}=await sb.rpc("info5_kind_tiere",{p_klasse:klasse}));if(error)throw error;return data}
    const d=vdb.lesen();
    return{offen:offenAus(klasse,d.freigaben[klasse]),
      liste:d.kinder.filter(k=>k.klasse===klasse).map(k=>({tier:k.tier,besetzt:vBesetzt(k)&&k.geraet!==GERAET,fremd:vFremd(k)}))};
  },
  async neu(klasse,tier){
    if(CLOUD){const {data,error}=await sb.rpc("info5_kind_neu",{p_klasse:klasse,p_tier:tier,p_geraet:GERAET});if(error)throw error;return data}
    const d=vdb.lesen();
    if(!offenAus(klasse,d.freigaben[klasse]))return{fehler:"zu"};
    if(d.kinder.some(x=>x.klasse===klasse&&x.tier===tier))return{fehler:"vergeben"};
    const k={id:Math.random().toString(36).slice(2,12),klasse,tier,token:Math.random().toString(36).slice(2),geraet:GERAET,aktiv:jetztMs(),erstellt:jetztMs()};
    d.kinder.push(k);vdb.schreiben(d);return{token:k.token,staende:{}};
  },
  async anmelden(klasse,tier){
    if(CLOUD){const {data,error}=await sb.rpc("info5_kind_anmelden",{p_klasse:klasse,p_tier:tier,p_geraet:GERAET});if(error)throw error;return data}
    const d=vdb.lesen();
    if(!offenAus(klasse,d.freigaben[klasse]))return{fehler:"zu"};
    const k=d.kinder.find(x=>x.klasse===klasse&&x.tier===tier);
    if(!k)return{fehler:"unbekannt"};
    if(vFremd(k))return{fehler:"fremd"};
    if(vBesetzt(k)&&k.geraet!==GERAET)return{fehler:"besetzt"};
    k.token=Math.random().toString(36).slice(2);k.geraet=GERAET;k.aktiv=jetztMs();vdb.schreiben(d);
    return{token:k.token,staende:d.staende[k.id]||{}};
  },
  async speichern(token,station,prog){
    if(CLOUD){const {data,error}=await sb.rpc("info5_kind_speichern",{p_token:token,p_station:station,p_prog:prog});if(error)throw error;return data}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.token===token);if(!k)return false;
    (d.staende[k.id]=d.staende[k.id]||{})[station]=prog;k.aktiv=jetztMs();vdb.schreiben(d);return true;
  },
  /* Klassen (mit Regel „Stationen öffnen“) und Stundenplan aller Klassen – ohne Namen, für die Anmeldeseite der Kinder */
  async plan(){
    if(CLOUD){const {data,error}=await sb.rpc("info5_plan_alle");if(error)throw error;return nurIF5Plan(data)}
    const d=vdb.lesen();return{klassen:Object.entries(d.klassen).map(([klasse,r])=>({klasse,...r})),plan:d.plan};
  },
  /* Lebenszeichen (jede Minute, solange die Seite offen ist): hält das Tier besetzt */
  async lebt(token){
    if(CLOUD){const {data}=await sb.rpc("info5_kind_lebt",{p_token:token,p_geraet:GERAET});return data}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.token===token);if(k){k.aktiv=jetztMs();k.geraet=GERAET;vdb.schreiben(d)}return!!k;
  },
  /* Tab/Fenster wird geschlossen: Tier sofort frei (muss auch während des Schließens noch ankommen → keepalive) */
  pause(token){
    /* Zwei Wege gleichzeitig, damit mindestens einer ankommt (seit 07.12.2026):
       1. sendBeacon als „einfache“ Anfrage (text/plain, Schlüssel in der Adresse, keine Vorab-Anfrage) → kommt auch beim Schließen
          des ganzen Browsers meist noch an. Die Info5-Funktion nimmt ausschließlich das Sitzungstoken an.
       2. fetch mit keepalive als zusätzlicher Weg. */
    if(CLOUD){try{navigator.sendBeacon&&navigator.sendBeacon(ONLINE.url+"/rest/v1/rpc/info5_kind_tschuess?apikey="+encodeURIComponent(ONLINE.key),new Blob([String(token)],{type:"text/plain"}))}catch(e){}
      try{fetch(ONLINE.url+"/rest/v1/rpc/info5_kind_pause",{method:"POST",keepalive:true,headers:{apikey:ONLINE.key,Authorization:"Bearer "+ONLINE.key,"Content-Type":"application/json"},body:JSON.stringify({p_token:token})}).catch(()=>{})}catch(e){}return}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.token===token);if(k){k.geraet=null;k.aktiv=0;vdb.schreiben(d)}
  },
  async abmelden(token){
    if(CLOUD){await sb.rpc("info5_kind_abmelden",{p_token:token});return}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.token===token);if(k){k.token=null;k.geraet=null;vdb.schreiben(d)}
  },

  /* --- Lehrkraft --- */
  async lSitzung(){if(!CLOUD){window.dispatchEvent(new Event("if5-teacher-authenticated"));return true}const {data}=await sb.auth.getSession();const ok=!!data.session&&this.hatSchluessel();if(ok)window.dispatchEvent(new Event("if5-teacher-authenticated"));return ok},
  async lAnmelden(email,pw){const {error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;await this._schluessel(email,pw);window.dispatchEvent(new Event("if5-teacher-authenticated"))},
  async _schluessel(email,pw){
    /* Aus dem Passwort entsteht ein Schlüssel, der nur in diesem Browser bleibt. Damit wird die Namensliste verschlüsselt,
       bevor sie zum Server geht: Dort liegt nur Zeichensalat, den ohne das Passwort niemand lesen kann. */
    try{const enc=new TextEncoder(),roh=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);
      const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode("if5:"+email.toLowerCase()),iterations:250000,hash:"SHA-256"},roh,256);
      localStorage.setItem("if5-schluessel",btoa(String.fromCharCode(...new Uint8Array(bits))))}catch(e){}},
  hatSchluessel(){return!!localStorage.getItem("if5-schluessel")},
  async _key(){const b=localStorage.getItem("if5-schluessel");if(!b)return null;
    return crypto.subtle.importKey("raw",Uint8Array.from(atob(b),c=>c.charCodeAt(0)),"AES-GCM",false,["encrypt","decrypt"])},
  /* Verschlüsselte Namensliste der Lehrkraft holen / sichern (nur online) */
  async lGeheimLaden(){
    if(!CLOUD)return null;const key=await this._key();if(!key)return null;
    const {data,error}=await sb.from("info5_teacher_vault").select("inhalt").maybeSingle();if(error)throw error;if(!data)return null;
    const roh=Uint8Array.from(atob(data.inhalt),c=>c.charCodeAt(0));
    const klar=await crypto.subtle.decrypt({name:"AES-GCM",iv:roh.slice(0,12)},key,roh.slice(12));
    return JSON.parse(new TextDecoder().decode(klar));
  },
  /* Einmalige Übergabe: vorbereitete Namen-Zuordnung abholen; sie wird danach verschlüsselt gesichert und hier gelöscht */
  async lUebergabeHolen(){if(!CLOUD)return null;const {data,error}=await sb.from("info5_teacher_transfer").select("inhalt").maybeSingle();if(error)throw error;return data?data.inhalt:null},
  async lUebergabeLoeschen(){if(CLOUD)await sb.from("info5_teacher_transfer").delete().eq("id",1)},
  async lGeheimSpeichern(obj){
    if(!CLOUD)return false;const key=await this._key();if(!key)return false;
    const {data:u}=await sb.auth.getUser();if(!u?.user)return false;
    const iv=crypto.getRandomValues(new Uint8Array(12)),geh=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(JSON.stringify(obj))));
    const alles=new Uint8Array(12+geh.length);alles.set(iv);alles.set(geh,12);let s="";alles.forEach(b=>s+=String.fromCharCode(b));
    const {error}=await sb.from("info5_teacher_vault").upsert({user_id:u.user.id,inhalt:btoa(s),geaendert:new Date().toISOString()});if(error)throw error;return true;
  },
  async lAbmelden(){if(CLOUD)await sb.auth.signOut();localStorage.removeItem("if5-schluessel");window.dispatchEvent(new Event("if5-teacher-logged-out"))},
  /* Ferien aus src/app.js zum Server bringen (beim Öffnen der Lehrer-Ansicht). Den Stundenplan pflegt jede Lehrkraft selbst.
     Seit 29.12.2026 nur die Leitung und nur, wenn sich etwas geändert hat (sonst wären die Ferien kurz leer). */
  async lPlanUebertragen(){
    if(!CLOUD)return;
      const da=await sb.from("info5_holidays").select("von,bis");if(da.error)throw da.error;
    const text=l=>l.map(x=>x.join("|")).sort().join(",");
    if(text((da.data||[]).map(x=>[x.von,x.bis]))===text(FERIEN))return;
      const r3=await sb.from("info5_holidays").delete().gte("von","1900-01-01");if(r3.error)throw r3.error;
      const r4=await sb.from("info5_holidays").insert(FERIEN.map(([von,bis])=>({von,bis})));if(r4.error)throw r4.error;
  },
  async lAlles(){
    if(CLOUD){
      /* Der Server gibt höchstens 1000 Zeilen auf einmal heraus. Stände und Abschlüsse wachsen darüber hinaus → seitenweise holen. */
      const alle=async f=>{let z=[];for(let v=0;;v+=1000){const r=await f().range(v,v+999);if(r.error)return r;z=z.concat(r.data);if(r.data.length<1000)return{data:z}}};
      const [k,s,f,a,rg]=await Promise.all([alle(()=>sb.from("info5_students").select("*").order("erstellt").order("id")),alle(()=>sb.from("info5_progress").select("kind_id,station,prog").order("kind_id").order("station")),
        sb.from("info5_releases").select("*"),alle(()=>sb.from("info5_completions").select("*").order("fertig_am").order("id")),sb.from("info5_classes").select("klasse,modus,start,stationen")]);
      const sp=await sb.from("info5_schedule").select("klasse,tag,von,min,gruppe");
      if(rg.error)throw rg.error;if(sp.error)throw sp.error;
      const lk=lsGet("if5-lprofil")||{};
      const klassenMitLehrkraft=(rg.data||[]).map(r=>({...r,lk:{anrede:lk.anrede||"",name:lk.name||""}}));
      const regeln={};rg.data.forEach(r=>regeln[r.klasse]={modus:r.modus,start:r.start,stationen:r.stationen||{}});
      /* Die Datenbank teilt sich Info5 mit Info7: Kurse „WP…“ gehören zu Info7 und bleiben hier unsichtbar */
      for(const kl of Object.keys(regeln))if(!IF5_KLASSE(kl))delete regeln[kl];
      const plan=nurIF5Plan({klassen:rg.data,plan:sp.data});
      k.data=(k.data||[]).filter(r=>IF5_KLASSE(r.klasse));const ids=new Set(k.data.map(r=>r.id));
      s.data=(s.data||[]).filter(r=>ids.has(r.kind_id));f.data=(f.data||[]).filter(r=>IF5_KLASSE(r.klasse));
      if(a.data)a.data=a.data.filter(r=>r.klasse?IF5_KLASSE(r.klasse):ids.has(r.kind_id));
      for(const r of [k,s,f])if(r.error)throw r.error;
      const staende={};s.data.forEach(r=>{(staende[r.kind_id]=staende[r.kind_id]||{})[r.station]=r.prog});
      const freigaben={};f.data.forEach(r=>freigaben[r.klasse]={offen_bis:r.offen_bis?new Date(r.offen_bis).getTime():0,zu_bis:r.zu_bis?new Date(r.zu_bis).getTime():0});
      return{kinder:k.data.map(r=>({id:r.id,klasse:r.klasse,tier:r.tier,gruppe:r.gruppe||null,
        besetzt:!!(r.token&&Date.now()-new Date(r.aktiv_seit).getTime()<MIN75),aktiv:r.aktiv_seit?new Date(r.aktiv_seit).getTime():0})),staende,freigaben,regeln,plan:nurIF5Plan({klassen:klassenMitLehrkraft,plan:sp.data}),abschluesse:a.error?[]:a.data};
    }
    const d=vdb.lesen();
    return{kinder:d.kinder.map(k=>({...k,besetzt:vBesetzt(k)})),staende:d.staende,freigaben:d.freigaben,regeln:d.klassen,
      plan:{klassen:Object.entries(d.klassen).map(([klasse,r])=>({klasse,...r})),plan:d.plan}};
  },
  /* Die Lehrkraft legt die Kinder an (Tier zuteilen); Kinder können sich nicht selbst neu anlegen */
  async lKindAnlegen(klasse,tier){
    if(CLOUD){const {data,error}=await sb.from("info5_students").insert({klasse,tier}).select("id").single();if(error)throw error;return data.id}
    const d=vdb.lesen();const k={id:Math.random().toString(36).slice(2,12),klasse,tier,token:null,geraet:null,aktiv:0,erstellt:jetztMs()};
    d.kinder.push(k);vdb.schreiben(d);return k.id;
  },
  /* Viele Kinder auf einmal: [{tier,gruppe}] → {tier: id}. Alles oder nichts. */
  async lKinderAnlegen(klasse,liste){
    if(CLOUD){const {data,error}=await sb.from("info5_students").insert(liste.map(x=>({klasse,tier:x.tier,gruppe:x.gruppe||null}))).select("id,tier");if(error)throw error;
      return Object.fromEntries(data.map(x=>[x.tier,x.id]))}
    const d=vdb.lesen(),z={};
    liste.forEach((x,i)=>{const k={id:Math.random().toString(36).slice(2,12),klasse,tier:x.tier,gruppe:x.gruppe||null,token:null,geraet:null,aktiv:0,erstellt:jetztMs()+i};d.kinder.push(k);z[x.tier]=k.id});
    vdb.schreiben(d);return z;
  },
  async lKindGruppe(id,g){
    if(CLOUD){const {error}=await sb.from("info5_students").update({gruppe:g||null}).eq("id",id);if(error)throw error;return}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.id===id);if(k){k.gruppe=g||null;vdb.schreiben(d)}},
  async lAbmeldenKind(id){
    if(CLOUD){const {error}=await sb.from("info5_students").update({token:null,geraet:null,aktiv_seit:null}).eq("id",id);if(error)throw error;return}
    const d=vdb.lesen();const k=d.kinder.find(x=>x.id===id);if(k){k.token=null;k.geraet=null;vdb.schreiben(d)}
  },
  /* Mühe-Stern: steht im Stand der Station; nur die Lehrkraft setzt ihn (der Server übernimmt ihn beim Speichern des Kindes) */
  async lStern(id,station,an){
    if(CLOUD){const {data,error}=await sb.from("info5_progress").select("prog").eq("kind_id",id).eq("station",station).single();if(error)throw error;
      const prog={...data.prog};if(an)prog.stern=true;else delete prog.stern;
      const r=await sb.from("info5_progress").update({prog}).eq("kind_id",id).eq("station",station);if(r.error)throw r.error;return}
    const d=vdb.lesen();const pr=d.staende[id]?.[station];if(pr){if(an)pr.stern=true;else delete pr.stern;vdb.schreiben(d)}
  },
  /* Stand eines Kindes als Lehrkraft ändern (z. B. Lehrernote): lesen, fn(prog) anwenden, zurückschreiben */
  async lProg(id,station,fn){
    if(CLOUD){const {data,error}=await sb.from("info5_progress").select("prog").eq("kind_id",id).eq("station",station).maybeSingle();if(error)throw error;
      const prog={schritt:0,punkte:{},daten:{},start:Date.now(),aktiv:0,...(data?.prog||{})};fn(prog);
      const r=data?await sb.from("info5_progress").update({prog,geaendert:new Date().toISOString()}).eq("kind_id",id).eq("station",station)
        :await sb.from("info5_progress").insert({kind_id:id,station,prog});if(r.error)throw r.error;return}
    const d=vdb.lesen();d.staende[id]=d.staende[id]||{};const pr=d.staende[id][station]=d.staende[id][station]||{schritt:0,punkte:{},daten:{},start:Date.now(),aktiv:0};fn(pr);vdb.schreiben(d)
  },
  async lStandLoeschen(id,station){
    if(CLOUD){const {error}=await sb.from("info5_progress").delete().eq("kind_id",id).eq("station",station);if(error)throw error;return}
    const d=vdb.lesen();if(d.staende[id])delete d.staende[id][station];vdb.schreiben(d);
  },
  async lKindLoeschen(id){
    if(CLOUD){const {error}=await sb.from("info5_students").delete().eq("id",id);if(error)throw error;return}
    const d=vdb.lesen();d.kinder=d.kinder.filter(x=>x.id!==id);delete d.staende[id];vdb.schreiben(d);
  },
  /* Schalter der Lehrkraft für einzelne Stationen: {stationId: true (offen) | false (zu)} */
  async lStationen(klasse,obj){
    if(CLOUD){const {error}=await sb.from("info5_classes").update({stationen:obj,geaendert:new Date().toISOString()}).eq("klasse",klasse);if(error)throw error;return}
    const d=vdb.lesen();d.klassen[klasse]={...d.klassen[klasse],stationen:obj};vdb.schreiben(d);
  },
  /* Klasse anlegen (neu=true) oder ihren Unterricht ändern. k={modus,start,stunden:[{tag,von,min,gruppe}]}.
     Antwort: true oder {fehler:"vergeben"} (Name gibt es schon, auch bei einer anderen Lehrkraft) */
  async lKlasseSpeichern(klasse,k,neu){
    const zeilen=k.stunden.map(x=>({klasse,tag:x.tag,von:x.von,min:x.min,gruppe:x.gruppe||null,puffer:PUFFER}));
    if(CLOUD){
      if(neu){const r=await sb.rpc("info5_klasse_anlegen",{p_klasse:klasse,p_modus:k.modus,p_start:k.start||null,p_stunden:zeilen});if(r.error)throw r.error;return r.data===true?true:{fehler:"vergeben"}}
      const r=await sb.rpc("info5_klasse_unterricht",{p_klasse:klasse,p_stunden:zeilen});if(r.error)throw r.error;return true}
    const d=vdb.lesen();
    if(neu){if(Object.keys(d.klassen).some(x=>x.toLowerCase()===klasse.toLowerCase()))return{fehler:"vergeben"};d.klassen[klasse]={modus:k.modus,start:k.start||null}}
    d.plan=d.plan.filter(x=>x.klasse!==klasse).concat(zeilen.map(({puffer,...x})=>({...x,gruppe:x.gruppe||0})));vdb.schreiben(d);return true;
  },
  /* Wie die Stationen öffnen: modus "woche" (mit Startwoche) oder "tag" */
  async lKlasseRegel(klasse,modus,start){
    if(CLOUD){const {error}=await sb.from("info5_classes").update({modus,start:start||null,geaendert:new Date().toISOString()}).eq("klasse",klasse);if(error)throw error;return}
    const d=vdb.lesen();d.klassen[klasse]={...d.klassen[klasse],modus,start:start||null};vdb.schreiben(d);
  },
  /* Umbenennen/Löschen geht nur, solange noch kein Kind gearbeitet hat (prüft der Server). "ok" | "vergeben" | "benutzt" */
  async lKlasseUmbenennen(klasse,neu){
    if(CLOUD){const {data,error}=await sb.rpc("info5_klasse_umbenennen",{p_klasse:klasse,p_neu:neu});if(error)throw error;return data}
    const d=vdb.lesen();if(Object.keys(d.klassen).some(x=>x!==klasse&&x.toLowerCase()===neu.toLowerCase()))return"vergeben";
    if(d.kinder.some(k=>k.klasse===klasse&&Object.keys(d.staende[k.id]||{}).length))return"benutzt";
    d.klassen[neu]=d.klassen[klasse];if(neu!==klasse)delete d.klassen[klasse];d.plan.concat(d.kinder).forEach(x=>{if(x.klasse===klasse)x.klasse=neu});vdb.schreiben(d);return"ok";
  },
  async lKlasseLoeschen(klasse){
    if(CLOUD){const {data,error}=await sb.rpc("info5_klasse_loeschen",{p_klasse:klasse});if(error)throw error;return data}
    const d=vdb.lesen();if(d.kinder.some(k=>k.klasse===klasse&&Object.keys(d.staende[k.id]||{}).length))return false;
    delete d.klassen[klasse];d.plan=d.plan.filter(x=>x.klasse!==klasse);d.kinder=d.kinder.filter(k=>k.klasse!==klasse);vdb.schreiben(d);return true;
  },
  /* --- Eigenes Profil und Kolleg:innen (seit 29.12.2026) --- */
  async lProfil(){
    if(!CLOUD)return{id:"vorschau",anrede:"Herr",name:"Gündoğdu",chef:true,start:false,email:"vorschau@schule.de",...(lsGet("if5-vprofil")||{})};
    const {data:u}=await sb.auth.getUser();if(!u?.user)return null;
    const {data,error}=await sb.from("info5_teachers").select("*").eq("user_id",u.user.id).maybeSingle();if(error)throw error;
    /* Ältere Datenbank ohne Anrede/Name: wie bisher */
    return data?{id:u.user.id,email:u.user.email,start:!!u.user.user_metadata?.startpasswort,anrede:data.anrede??"Herr",name:data.name??"Gündoğdu",chef:data.chef??true}:null;
  },
  async lProfilSpeichern(anrede,name){
    if(CLOUD){const {error}=await sb.rpc("info5_lehrkraft_profil",{p_anrede:anrede,p_name:name});if(error)throw error;return}
    lsSet("if5-vprofil",{...(lsGet("if5-vprofil")||{}),anrede,name});
  },
  /* Eigenes Passwort setzen (Startpasswort ersetzen oder ändern). Verschickt keine Mail. Der Schlüssel der Namensliste hängt am
     Passwort: Danach muss die Namensliste neu gesichert werden (macht namenHolen bzw. der Aufrufer). */
  async lPasswort(neu){
    if(!CLOUD)return;
    const {data,error}=await sb.auth.updateUser({password:neu,data:{startpasswort:false}});if(error)throw error;
    await this._schluessel(data.user.email,neu);
  },
  async lKollegen(){
    if(CLOUD){const {data,error}=await sb.rpc("info5_kollegen");if(error)throw error;return data}
    return[{id:"vorschau",anrede:"Herr",name:"Gündoğdu",email:"vorschau@schule.de",chef:true,klassen:[...KLASSEN]},...(lsGet("if5-vkoll")||[])];
  },
  /* Konten verwalten (nur Leitung): {aktion:"neu",email} | {aktion:"passwort"|"loeschen",id} → {ok,email,passwort} | {fehler} */
  async lKonto(o){
    if(CLOUD){const {data,error}=await sb.functions.invoke("lehrkraft-konto",{body:o});if(error)throw error;return data}
    const l=lsGet("if5-vkoll")||[];
    if(o.aktion==="neu")lsSet("if5-vkoll",[...l,{id:String(Date.now()),anrede:"",name:"",email:o.email,chef:false,start:true,klassen:[]}]);
    if(o.aktion==="loeschen")lsSet("if5-vkoll",l.filter(x=>x.id!==o.id));
    return{ok:true,email:o.email||l.find(x=>x.id===o.id)?.email,passwort:"nur-ein-bei-spiel"};
  },
  /* Wem gehören diese Kinder-Kennungen? (für die Namen im Browser) */
  async lMeineKinder(ids){if(!CLOUD)return ids;const {data,error}=await sb.from("info5_students").select("id").in("id",ids.slice(0,60));if(error)throw error;return data.map(x=>x.id)},
  /* Hand-Steuerung: {offen_bis} öffnet, {zu_bis} schließt, {} = wieder nach Stundenplan */
  async lFreigabe(klasse,f){
    const row={klasse,offen_bis:f.offen_bis?new Date(f.offen_bis).toISOString():null,zu_bis:f.zu_bis?new Date(f.zu_bis).toISOString():null};
    if(CLOUD){const r=await sb.from("info5_releases").upsert(row);if(r.error)throw r.error;return}
    const d=vdb.lesen();d.freigaben[klasse]={offen_bis:f.offen_bis||0,zu_bis:f.zu_bis||0};vdb.schreiben(d);
  },
};


/* Alle Stationen tragen sich selbst hier ein (Dateien in src/stationen/) */
const STATIONEN=[];
function station(s){STATIONEN.push(s)}

/* Kapitel des Lernpfads (Reihenfolge = Reihenfolge im Schuljahr) */
const KAPITEL_NAME={fit:"Fit am Computer",netz:"Sicher im Netz",daten:"Daten und Codes",algo:"Algorithmen",ki:"Automaten und KI",ich:"Ich und meine Daten"};
const KAPITEL={fit:"🖥️ Fit am Computer",netz:"🛡️ Sicher im Netz",daten:"🔢 Daten & Codes",algo:"🤖 Algorithmen",ki:"🧠 Automaten & KI",ich:"👣 Ich & meine Daten"};
/* Ränge nach gesammelten Sternen (= Punkte aller Stationen) */
const RAENGE=[[0,"🌱","Neuling"],[150,"🖱️","Klick-Kenner"],[400,"💾","Daten-Detektiv"],[750,"🔐","Code-Knacker"],[1100,"🤖","Robo-Meister"],[1500,"🧠","Informatik-Ass"],[1900,"🏆","Informatik-Legende"]];

/* Bewertung wie im Notenbuch: + / o / − aus den Prozent der Punkte (Grenzen hier anpassen) */
const PLUS_AB=90,O_AB=70;
/* Milde (30.11.2026): Fehlversuche beim Ausprobieren drücken die Punkte stark. Für die Note zählt deshalb ein Drittel
   des fehlenden Rests wieder dazu: 81 % → 87 % (2), 72 % → 81 % (3+), 60 % → 73 % (3). Die Prozentanzeige bleibt echt. */
const MILDE=1/3,mild=p=>Math.min(100,Math.round(p+(100-p)*MILDE));
const zeichenAus=p=>(p=mild(p))>=PLUS_AB?"+":p>=O_AB?"o":"−";
const ZEICHEN_TEXT={"+":"Stark gearbeitet","o":"Ordentlich, da geht mehr","−":"Das war zu wenig"};
/* Schulnote mit Tendenz, passend zu den Zeichen: + = 1+ bis 2+, o = 2 bis 3−, − = 4+ und schlechter */
const NOTEN=[[98,"1+"],[95,"1"],[92,"1−"],[90,"2+"],[86,"2"],[82,"2−"],[78,"3+"],[74,"3"],[70,"3−"],[66,"4+"],[62,"4"],[58,"4−"],[54,"5+"],[50,"5"],[45,"5−"],[0,"6"]];
const noteAus=p=>NOTEN.find(([g])=>p>=g)[1];
/* Mühe-Stern (vergibt nur die Lehrkraft): hebt die Note um eine Stufe, z. B. 3+ → 2− */
const notenIndex=p=>NOTEN.findIndex(([g])=>p>=g);
/* Lehrernote (p.lnote, z. B. "2−"): Die Lehrkraft legt die Note selbst fest. Sie ersetzt Note der App und Stern, bis sie wieder entfernt wird. */
const zeichenVonIndex=i=>i<=3?"+":i<=8?"o":"−";
/* Note – EIN Maßstab für alle (seit 23.11.2026), fertig oder nicht:
   1. Fertig: Punkte geteilt durch die Punkte der Station (bzw. das Soll, siehe SOLL_ANTEIL) – wie bisher.
   2. Nicht fertig: Punkte geteilt durch die Punkte der GANZEN Station (die Station ist die Aufgabe der Woche),
      und höchstens UNFERTIG_BESTE. So schneidet niemand, der weniger gemacht hat, besser ab als jemand, der alles gemacht hat.
   3. Mühe-Boden für ALLE gleich: Wer mindestens MUEHE_MIN Minuten wirklich an der Station gearbeitet hat, bekommt nicht
      schlechter als MUEHE_BODEN – egal ob fertig oder nicht. Wer kaum gearbeitet hat, bekommt keinen Boden.
   Nichts bearbeitet (z. B. Stunde ausgefallen): keine Note.
   Kinder sehen bei nicht fertigen Stationen keine Note; die Lehrer-Ansicht zeigt sie mit „vorl.“ (Woche läuft) bzw. „n. f.“. */
const notenStufe=n=>NOTEN.findIndex(([,x])=>x===n);
const UNFERTIG_BESTE=notenStufe("2−"),MUEHE_BODEN=notenStufe("4"),MUEHE_MIN=30;
const unfertig=p=>!p?.fertig||!!p.gestoppt;
function bewertung(st,p){
  st=defVon(st,p);
  const uf=unfertig(p),leer=!Object.keys(p?.punkte||{}).length,pz=uf?Math.min(100,Math.round(summe(p)/(maxPunkte(st)||1)*100)):prozent(st,p);
  if(uf&&leer&&!p?.lnote)return{pz,note:"–",z:"",stern:false,lehrer:false,vorl:true,leer:true};
  let i=notenIndex(mild(pz));
  if(uf)i=Math.max(i,UNFERTIG_BESTE);
  if((p?.aktiv||0)>=MUEHE_MIN*60000)i=Math.min(i,MUEHE_BODEN);
  if(p?.stern)i=Math.max(0,i-1);
  const li=p?.lnote?NOTEN.findIndex(([,n])=>n===p.lnote):-1;if(li>=0)i=li;
  return{pz,note:NOTEN[i][1],z:zeichenVonIndex(i),stern:li<0&&!!p?.stern,lehrer:li>=0,vorl:uf&&li<0}}
const zeichenKlasse=z=>z==="+"?"good":z==="o"?"":"bad";
const zeit=ms=>{const m=Math.round((ms||0)/60000);return m<1?"unter 1 Min.":m+" Min."};
const maxPunkte=st=>st.schritte.reduce((a,s)=>a+(s.punkte||0),0);
const summe=prog=>Object.values(prog?.punkte||{}).reduce((a,b)=>a+b,0);
/* Fertige Stationen behalten ihr damaliges Maximum – kommen später Teile dazu, bleibt die alte Note gültig */
/* Soll: Bewertet wird, was das Kind bearbeitet hat – aber mindestens SOLL_ANTEIL der Station. Was bis zum Soll fehlt, zählt 0.
   So drückt eine sehr lange Station die Note nicht, Fleiß zählt trotzdem. */
const SOLL_ANTEIL=0.6;
const wertMax=(st,prog)=>{st=defVon(st,prog);const m=prog?.fertig&&prog.erg?.max?prog.erg.max:maxPunkte(st);
  const bearb=Object.keys(prog?.punkte||{}).reduce((a,k)=>a+(st.schritte[k]?.punkte||0),0);
  return Math.min(m,Math.max(bearb,Math.ceil(m*SOLL_ANTEIL)))};
const prozent=(st,prog)=>{const m=wertMax(st,prog);return m?Math.min(100,Math.round(summe(prog)/m*100)):100};
const ABZEICHEN={"+":"🥇","o":"🥈","−":"🥉"};
const heuteTag=()=>new Date().toDateString(),tagVon=ms=>new Date(ms).toDateString();
/* Stationen mit ab/bis gelten nur in diesem Zeitraum (z. B. neue Fassung ab Schuljahr 2027/28) */
const stationAktiv=s=>{const h=isoTag(new Date());return!s.archiv&&(!s.ab||h>=s.ab)&&(!s.bis||h<=s.bis)};
/* Neue Fassung ersetzt alte Station (seit 05.12.2026: maus27 → Station 1, computer27 → Station 2; Feld „ersetzt“ = alte id).
   Die alten Stände bleiben unter der alten id in der Datenbank und werden weiter nach der alten Fassung (archiv:true) bewertet.
   standAlias() hängt sie unsichtbar (nicht aufzählbar, wird nie gespeichert) unter die neue id; p._def zeigt auf die alte Fassung.
   Wer schon einen alten Stand hat, arbeitet in der alten Fassung weiter (seiteStation leitet um) – Noten bleiben, nichts mischt sich. */
const defVon=(st,p)=>p?._def||st,echteId=(st,p)=>defVon(st,p).id;
function standAlias(obj){if(!obj)return obj;
  for(const s of STATIONEN){if(!s.ersetzt||!obj[s.ersetzt]||Object.prototype.hasOwnProperty.call(obj,s.id))continue;
    const p=obj[s.ersetzt],d=STATIONEN.find(x=>x.id===s.ersetzt);
    if(d&&!p._def)Object.defineProperty(p,"_def",{value:d,enumerable:false,configurable:true});
    Object.defineProperty(obj,s.id,{value:p,enumerable:false,configurable:true,writable:true})}
  return obj}
const PFAD=()=>STATIONEN.filter(s=>!s.spiel&&stationAktiv(s)),SPIELE=()=>STATIONEN.filter(s=>s.spiel&&!s.warm);
const sterne=()=>PFAD().reduce((a,s)=>a+summe(meineStaende()[s.id]),0);
const rang=n=>{let r=RAENGE[0];for(const x of RAENGE)if(n>=x[0])r=x;return r};
const naechsterRang=n=>RAENGE.find(x=>x[0]>n);
/* Status einer Station im Lernpfad: fertig | offen | zu (vorherige fehlt) | morgen (noch nicht dran) | vorbei (Woche vorbei) | schluss (Stunde gleich zu Ende)
   WOCHEN-NEUSTART (seit 23.11.2026, Regel „woche“): Jede Station gehört zu genau einer Schulwoche. Nur in dieser Woche ist sie offen –
   ohne Rücksicht darauf, ob die Station davor fertig ist. Danach ist sie zu („vorbei“); was nicht fertig wurde, bekommt die
   vorläufige (gnädige) Note, die die Kinder nicht sehen. Fällt die Stunde in einer Woche aus, bleibt die Station ohne Note,
   und nächste Woche geht es mit der nächsten Station weiter – alle Klassen bleiben im gleichen Takt.
   Schalter der Lehrkraft: false = zu; true = offen (eine alte Station wieder öffnen oder die nächste früher – früher nur,
   wenn die Station davor fertig ist). */
const wocheVon=(rg,i)=>{const ab=stAb(rg.start);return{von:ab[i]||null,bis:ab[i+1]||null}};
/* Schalter der Lehrkraft (klassen.stationen): Schlüssel "id" = ganze Klasse, "id@1" / "id@2" = nur Gruppe 1 / 2 (Gruppe geht vor).
   Werte: false = zu · true = offen (auch eine alte Station noch einmal) · "frueh" = die nächste Station schon vor ihrer Woche;
   "frueh" läuft von selbst aus: Ist ihre Woche da, gilt der Plan; danach geht es im normalen Takt weiter. */
const schalterFuer=(st,id,g)=>{const a=g?st?.[id+"@"+g]:undefined,v=a!==undefined?a:st?.[id];if(v!==undefined)return v;
  const alt=STATIONEN.find(x=>x.id===id)?.ersetzt;return alt?schalterFuer(st,alt,g):undefined};
/* Gruppe des Kindes = Gruppe der Stunde, die gerade läuft (laut Stundenplan, mit Vorlauf). Außerhalb der Stunde: keine. */
const aktuelleGruppe=kl=>{const b=berlin();const x=STUNDENPLAN.find(s=>s.klasse===kl&&s.tag===b.tag&&b.min>=hm(s.von)-PUFFER&&b.min<hm(s.von)+s.min);return x?.gruppe||0};
const inWoche=(rg,i)=>{if(rg.modus!=="woche")return true;const {von,bis}=wocheVon(rg,i),h=isoTag(new Date());return!!von&&von<=h&&(!bis||h<bis)};
function status(st){
  if(st.archiv&&!st.spiel){const n=STATIONEN.find(x=>x.ersetzt===st.id);if(n)return status(n)}   // alte Fassung: gilt wie die neue Station im Pfad
  const s=meineStaende(),p=s[st.id];
  if(p?.fertig&&!p.gestoppt)return"fertig";   // per Zeitstopp beendet (bis 23.11.2026) = nicht fertig
  if(VS||st.spiel)return"offen";
  const pfad=PFAD(),i=pfad.indexOf(st),rg=regelVon(sitzung?.klasse),schalter=schalterFuer(rg.stationen,st.id,aktuelleGruppe(sitzung?.klasse)),vor=i>0?s[pfad[i-1].id]:null;
  if(schalter===false)return p?"vorbei":"morgen";
  if(rg.modus==="woche"){
    const {von}=wocheVon(rg,i),h=isoTag(new Date()),jetzt=inWoche(rg,i);
    const frueh=schalter==="frueh"&&!!von&&von>h;
    if(!jetzt&&schalter!==true&&!frueh)return von&&von>h?"morgen":"vorbei";
    if(!jetzt&&von&&von>h&&i>0&&unfertig(vor))return"zu";   // früher geöffnet: erst die Station davor
    return stoppZeit()?"schluss":"offen";
  }
  /* Regeln „frei“ und „tag“ (nur für neue Klassen denkbar): der Reihe nach */
  if(i>0&&unfertig(vor))return p?"offen":"zu";
  if(stoppZeit())return"schluss";
  if(p||schalter===true)return"offen";
  if(rg.modus==="tag"&&vor?.fertig&&tagVon(vor.fertig)===heuteTag()&&tagVon(vor.start||vor.fertig)===heuteTag())return"morgen";
  return"offen";
}
/* Der Spielplatz ist die Belohnung für gute Arbeit: Er öffnet nur, wenn die Station von heute ein + hat (Schnell-Durchklicken lohnt sich nicht). */
const heuteFertig=()=>PFAD().filter(s=>{const p=meineStaende()[s.id];return p?.fertig&&!p.gestoppt&&tagVon(p.fertig)===heuteTag()});
const plusHeute=()=>heuteFertig().some(s=>bewertung(s,meineStaende()[s.id]).z==="+");
/* Gespielt wird für alle gleichzeitig: erst in den letzten SPIEL_MIN Minuten der Stunde. Davor: Note verbessern. */
const SPIEL_MIN=10;
function spielAb(){ /* Uhrzeit (Minuten) ab der der Spielplatz heute öffnet – null, wenn gerade keine Stunde laut Plan läuft */
  if(!sitzung)return null;const b=berlin();
  const s=STUNDENPLAN.find(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)-PUFFER&&b.min<hm(x.von)+x.min+15);
  return s?hm(s.von)+s.min-SPIEL_MIN:null}
const uhr=m=>`${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;
const spielZeit=()=>{const a=spielAb();return a===null||berlin().min>=a};
/* Spielplatz immer offen (seit 27.11.2026): Die Lehrkraft sagt in der Stunde, wann gespielt werden darf. */
const spielplatzOffen=()=>true;
/* Schluss-Stopp: STOPP_MIN Minuten vor Ende der Stunde wird jede angefangene Station PAUSIERT (seit 23.11.2026):
   Der Stand wird gespeichert, es gibt KEINE Note. Nächste Stunde macht das Kind dort weiter; die Note kommt erst, wenn es fertig ist.
   (Bis 23.11.2026 wurde die Station hier beendet und benotet – das war ungerecht für Kinder, die spät angefangen hatten.)
   Danach in dieser Stunde kein Weiterarbeiten, kein neuer Anfang und kein Verbessern mehr. Ein laufendes Verbessern wird abgeschlossen (Punkte steigen nur). */
const STOPP_MIN=5;
function stoppAb(){
  if(!sitzung)return null;const b=berlin();
  const s=STUNDENPLAN.find(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)-PUFFER&&b.min<hm(x.von)+x.min+15);
  return s?hm(s.von)+s.min-STOPP_MIN:null}
const stoppZeit=()=>{if(VS||!sitzung)return false;const a=stoppAb();return a!==null&&berlin().min>=a};
function stoppPruefen(){
  if(!stoppZeit())return;
  if(laufend&&!laufend.st.spiel&&!staende[laufend.st.id]&&Object.keys(laufend.prog.punkte||{}).length)staende[laufend.st.id]=laufend.prog;
  let neu=0,pausiert=0;
  for(const st of PFAD()){const p=standAlias(staende)[st.id];if(!p)continue;
    if(p.verb){delete p.verb;p.verbessert=Date.now();p.erg={...p.erg,p:summe(p),z:zeichenAus(prozent(st,p))}}
    else if(!p.fertig&&!(p.pause&&tagVon(p.pause)===heuteTag())&&status(st)!=="vorbei"){p.pause=Date.now();pausiert++}
    else continue;
    neu++;pushWarte.add(echteId(st,p))}
  if(!neu)return;
  staendeLokal();clearTimeout(pushTimer);hochladen();
  toast(pausiert?"Die Stunde ist gleich vorbei. Dein Stand ist gespeichert.":"Die Zeit ist um.");
  if(!location.hash.includes("s/spiel"))render();
}
/* Welche Teile einer fertigen Station lassen sich verbessern? (nur Teile aus dem eigenen Durchgang, bei denen Punkte fehlen) */
const verbesserbar=(st,p)=>(st=defVon(st,p),p?.fertig)&&!p.gestoppt&&!p.lnote&&!stoppZeit()?st.schritte.map((_,k)=>k).filter(k=>k in (p.punkte||{})&&p.punkte[k]<st.schritte[k].punkte):[];
const kartenHinweis=()=>{const a=spielAb(),kann=heuteFertig().some(x=>verbesserbar(x,meineStaende()[x.id]).length);
  return kann?"Du kannst deine Note noch verbessern: Tippe unten im Lernpfad auf deine Station.":""};
/* Aufräumen beim Verlassen eines Teils (z. B. Tastatur-Abhörer, Zeitgeber) */
let aufraeumListe=[];
function aufraeumen(){aufraeumListe.forEach(f=>{try{f()}catch(e){}});aufraeumListe=[]}

/* ---------- Sitzung des Kindes ---------- */
/* Alte Versionen hatten die Anmeldung dauerhaft gespeichert: nur übernehmen, wenn die Stunde gerade läuft */
(()=>{const alt=lsGet("if5-sitzung");if(alt&&!ssGet("if5-sitzung")&&planOffen(alt.klasse)){ssSet("if5-sitzung",alt);ssSet("if5-staende",lsGet("if5-staende")||{})}
  lsDel("if5-sitzung");lsDel("if5-staende")})();
let sitzung=ssGet("if5-sitzung");      // {klasse, tier, token} – nur in diesem Tab
let staende=ssGet("if5-staende")||{};  // {stationId: prog}
let laufend=null;                      // {st, prog}
/* Lehrer-Vorschau (#v): alle Stationen und Teile frei durchklicken, nichts wird gespeichert */
let VS=false,vStaende={};
const basis=()=>VS?"v/":"",home=()=>VS?"v":"";
const meineStaende=()=>VS?vStaende:standAlias(staende);

function staendeLokal(){ssSet("if5-staende",staende)}
/* Spielplatz-Statistik: zählt leise mit (Starts, Zeit, Rekord). Liegt als eigener Stand „spielplatz“ beim Kind.
   Die Lehrkraft sieht sie nur auf Wunsch (aufklappbar), sie hat nichts mit der Note zu tun. */
let vSpiel={spiele:{}};
function spielStat(id,f){
  const p=VS||!sitzung?vSpiel:(staende.spielplatz=staende.spielplatz||{spiele:{}});p.spiele=p.spiele||{};
  const g=p.spiele[id]=p.spiele[id]||{n:0,ms:0};f(g);
  if(VS||!sitzung)return;
  staendeLokal();pushWarte.add("spielplatz");clearTimeout(pushTimer);pushTimer=setTimeout(hochladen,4000)}
const spielRekord=id=>((VS||!sitzung?vSpiel:staende.spielplatz)?.spiele?.[id]?.best)??null;
/* Ein Spiel meldet sein Ergebnis. klein=true: weniger ist besser (z. B. Züge). Gibt true zurück bei neuem Rekord. */
function rekord(id,wert,klein){let neu=false;spielStat(id,g=>{g.runden=(g.runden||0)+1;if(!klein&&wert<=0)return;if(g.best==null||(klein?wert<g.best:wert>g.best)){neu=g.best!=null;g.best=wert}});return neu}
let pushTimer=null,pushWarte=new Set();
/* ---------- Lernzeit-Karten: Abgabe der Lösungswörter ----------
   Die Karte liegt auf Papier. Das Kind tippt in der nächsten Informatik-Stunde seine Lösungswörter ein.
   Gespeichert wird nur „abgegeben am“ als eigener Stand „lernzeit“ (wie der Spielplatz), keine Note.
   Die Wörter stehen nur als Prüfsumme im Code, damit niemand sie im Quelltext liest. */
const lzNorm=w=>String(w||"").trim().toUpperCase().replace(/\s+/g,"").replace(/Ä/g,"AE").replace(/Ö/g,"OE").replace(/Ü/g,"UE").replace(/ß/g,"SS");
const lzHash=w=>{let h=2166136261;for(const c of lzNorm(w)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)};
/* Erzeugt mit dem Karten-Programm (python3 lz.py --hash N). f: welche Aufgabe, Wort oder Zahl. */
const LERNZEIT={
"01":{titel:"Maus- und Tasten-Profi",f:[["Aufgabe 1","Wort"],["Aufgabe 3","Wort"]],w:["1cyhppb","3s8y0r"]},
"02":{titel:"Was steckt im Computer?",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Wort"]],w:["1iu4cqi","1ns75ha"]},
"03":{titel:"Ordnung im Computer",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["91vwd6","kzvamd"]},
"04":{titel:"Tipp-Training",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["13vsdn1","1ez1x1n"]},
"05":{titel:"Passwort-Werkstatt",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Wort"]],w:["15i2l20","bgxngy"]},
"06":{titel:"Echt oder Fake?",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["1517obi","13u1te7"]},
"07":{titel:"Nett im Netz",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["1rxlka4","159hnjj"]},
"08":{titel:"Pixel-Werkstatt",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["b3sywn","11pcryb"]},
"09":{titel:"Geheimsprache Binär",f:[["Aufgabe 1","Zahl"],["Aufgabe 3","Wort"]],w:["15vzeev","182vlxw"]},
"10":{titel:"Geheimschrift",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Wort"]],w:["nfqf6t","1qr6gul"]},
"11":{titel:"Algorithmen im Alltag",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Wort"]],w:["n8ok35","12zo62c"]},
"12":{titel:"Robo-Labyrinth",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["h0d9qx","12tb6q7"]},
"13":{titel:"Schleifen-Profi",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Zahl"]],w:["b1mtmh","13nv4eq"]},
"14":{titel:"Suchen und Sortieren",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["127uwdj","tixyvq"]},
"15":{titel:"Automaten überall",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Wort"]],w:["zyockl","xxv1dn"]},
"16":{titel:"Wie lernt eine KI?",f:[["Aufgabe 1","Wort"],["Aufgabe 2","Zahl"]],w:["7rexkp","cg56bw"]},
"17":{titel:"Meine Daten-Spuren",f:[["Aufgabe 1","Zahl"],["Aufgabe 2","Wort"]],w:["cezz86","1sjdn12"]},
};
/* Wochenplan der Lernzeit-Karten: Karte 01 in der Woche ab LZ_START, danach jede Schulwoche eine neue Karte.
   Ab dem Montag ihrer Woche kann eine Karte abgegeben werden, danach bleibt sie offen.
   Schulwoche = mindestens 3 Schultage Mo–Fr außerhalb der FERIEN (kurze Wochen vor und nach Weihnachten zählen nicht).
   In der Vorschau (Lehrer) sind alle Karten offen. */
const LZ_START="2026-11-16";
const isoTag=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
/* Montage der Schulwochen ab start (Datum „JJJJ-MM-TT“, ein Montag): die ersten n Stück */
function schulWochen(start,n){const ferien=t=>FERIEN.some(([a,b])=>t>=a&&t<=b),ab=[];
  const d=new Date(start+"T12:00:00");
  for(let w=0;w<120&&ab.length<n;w++,d.setDate(d.getDate()+7)){
    let schule=0;for(let k=0;k<5;k++){const t=new Date(d);t.setDate(d.getDate()+k);if(!ferien(isoTag(t)))schule++}
    if(schule>=3)ab.push(isoTag(d))}
  return ab}
const LZ_AB=(()=>{const nrs=Object.keys(LERNZEIT).sort(),w=schulWochen(LZ_START,nrs.length),ab={};nrs.forEach((n,i)=>ab[n]=w[i]);return ab})();
/* Wie die Stationen öffnen: pro Klasse, eingestellt in der Lehrer-Ansicht, gespeichert in der Datenbank (Tabelle pfad_regeln).
   modus "woche" = Station 1 in der Woche ab start, danach jede Schulwoche eine (gleiche Regel wie bei den Karten)
   modus "frei"  = alle offen (immer der Reihe nach)
   modus "tag"   = höchstens eine NEUE Station pro Tag
   Klassen ohne Eintrag: STANDARD_REGEL. Das Kind bekommt die Regel beim Anmelden; sie wird auf dem Gerät zwischengespeichert. */
const ST_START="2026-11-16";   // Station 1 = Woche ab 16.11.2026 (auf Talibs Wunsch vom 23.11.: diese Woche Station 2)
const STANDARD_REGEL={modus:"woche",start:ST_START};
const MODI={woche:"wochenweise ab Startwoche",frei:"alle frei",tag:"eine pro Tag"};
const regelOk=r=>!!r&&(r.modus==="frei"||r.modus==="tag"||(r.modus==="woche"&&/^\d{4}-\d\d-\d\d$/.test(r.start||"")));
let REGELN={};   // {klasse: {modus,start}} – kommt mit dem Plan aus der Datenbank
const regelVon=kl=>{const r=kl&&REGELN[kl];return regelOk(r)?r:STANDARD_REGEL};
const stAb=(()=>{const c={};return start=>c[start]||(c[start]=schulWochen(start,PFAD().length))})();
/* Datum auf den Montag seiner Woche setzen */
const montagVon=iso=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()-((d.getDay()+6)%7));return isoTag(d)};
const ALT_LK={anrede:"Herr",name:"Gündoğdu"};   // Datenbank noch ohne Namen der Lehrkraft
/* Plan = {klassen:[{klasse,modus,start}], plan:[{klasse,tag,von,min,gruppe}]} – aus der Datenbank, auf dem Gerät zwischengespeichert */
function planAnwenden(p){if(!p||!Array.isArray(p.klassen)||!Array.isArray(p.plan))return false;p=nurIF5Plan(p);
  const alt=JSON.stringify([KLASSEN,STUNDENPLAN,REGELN]);
  KLASSEN=p.klassen.map(k=>k.klasse).sort((a,b)=>a.localeCompare(b,"de",{numeric:true}));
  STUNDENPLAN=p.plan.map(x=>({klasse:x.klasse,tag:+x.tag,von:String(x.von).slice(0,5),min:+x.min,gruppe:x.gruppe==null?0:+x.gruppe}));
  REGELN={};p.klassen.forEach(k=>REGELN[k.klasse]={modus:k.modus,start:k.start||null,stationen:k.stationen||{},lk:"lk"in k?k.lk:ALT_LK});
  return JSON.stringify([KLASSEN,STUNDENPLAN,REGELN])!==alt}
/* Name der Lehrkraft auf Kinderseiten (seit 29.12.2026, vorher fest „Herr Gündoğdu“): jede Klasse hat ihre eigene.
   lk("wer") Herr Muster · lk("wen") Herrn Muster · lk("wem") Herrn Muster. Ohne Namen: deine / deine / deiner Lehrkraft.
   Welche Klasse? Die des Kindes, sonst die gerade gewählte, sonst – wenn alle Klassen dieselbe Lehrkraft haben – diese. */
let lkKlasse=null;
function lk(fall="wer",kl){
  const k=kl||sitzung?.klasse||lkKlasse;let p=VS?lsGet("if5-lprofil"):k&&REGELN[k]?.lk;
  if(!p&&!VS&&!k){const alle=[...new Set(Object.values(REGELN).map(r=>JSON.stringify(r.lk||null)))];if(alle.length===1)p=JSON.parse(alle[0])}
  if(!p?.name)return fall==="wem"?"deiner Lehrkraft":"deine Lehrkraft";
  return`${p.anrede==="Herr"&&fall!=="wer"?"Herrn":p.anrede} ${p.name}`.trim()}
const lkSatz=(fall,kl)=>{const t=lk(fall,kl);return t[0].toUpperCase()+t.slice(1)};   // am Satzanfang
planAnwenden(lsGet("if5-plan"));
async function planLaden(){
  let p;try{p=await db.plan()}catch(e){return}   // keine Verbindung: zuletzt bekannter Plan bleibt
  if(!p||!Array.isArray(p.klassen))return;lsSet("if5-plan",p);
  if(planAnwenden(p)&&!laufend&&!location.hash.startsWith("#lehrer")&&!/^#?(v\/)?s\//.test(location.hash))render()}
/* Seit 29.12.2026 pro Klasse: Karte 01 gehört zur Startwoche der Klasse (Start 16.11. = wie LZ_START).
   Klassen ohne Lernzeit-Karten: klassen.stationen._lernzeit=false → Kinder sehen nichts von Karten. */
const lzAn=kl=>regelVon(kl).stationen?._lernzeit!==false;
const lzAb=(()=>{const c={};return start=>c[start]||(c[start]=schulWochen(start,Object.keys(LERNZEIT).length))})();
const lzOffen=nr=>{if(VS)return true;const kl=sitzung?.klasse,r=regelVon(kl);if(!lzAn(kl))return false;if(r.modus!=="woche")return true;
  const ab=lzAb(r.start)[Object.keys(LERNZEIT).sort().indexOf(nr)];return!ab||ab<=isoTag(new Date())};
/* Seit 02.12.2026: keine Sperre mehr – das Kind darf so oft probieren, wie es will.
   Ab LZ_HILFE falschen Versuchen am selben Tag kommt der Hinweis, die Lehrkraft zu rufen. */
const LZ_HILFE=5;
let vLern={karten:{}};
const lernStand=()=>VS||!sitzung?vLern:(staende.lernzeit=staende.lernzeit||{karten:{}});
/* Rückmeldung bei falscher Abgabe: nie gesperrt; ab LZ_HILFE Versuchen Hinweis auf die Lehrkraft */
const lzMeldung=(r,w)=>{const a=w.length===1?"Das stimmt noch nicht.":"Mindestens eine Lösung stimmt noch nicht.";
  return r==="hilfe"?`${a} Du hast es schon oft probiert. Heb die Hand und ruf ${lk("wen")}, dann schaut ihr zusammen auf deine Karte.`
    :`${a} Schau noch mal auf deine Karte und probier es wieder.`};
function lernAbgeben(nr,woerter){
  if(!lzOffen(nr))return"zu";
  const k=LERNZEIT[nr],p=lernStand();p.karten=p.karten||{};const e=p.karten[nr]=p.karten[nr]||{};
  if(e.am)return"schon";
  const heute=new Date().toDateString();if(e.tag!==heute){e.tag=heute;e.falsch=0}
  const ok=k.w.every((h,i)=>lzHash(woerter[i])===h);
  if(ok){e.am=Date.now();delete e.falsch;delete e.tag}else e.falsch=(e.falsch||0)+1;
  if(!VS&&sitzung){staendeLokal();pushWarte.add("lernzeit");clearTimeout(pushTimer);pushTimer=setTimeout(hochladen,ok?0:1500)}
  return ok?"ok":e.falsch>=LZ_HILFE?"hilfe":"falsch";
}
function speichern(sofort){
  if(!laufend)return;
  if(VS){vStaende[laufend.st.id]=laufend.prog;return}
  staende[laufend.st.id]=laufend.prog;staendeLokal();
  if(laufend.st.spiel)return;   // Spielplatz bleibt nur auf diesem Gerät
  pushWarte.add(laufend.st.id);
  clearTimeout(pushTimer);pushTimer=setTimeout(hochladen,sofort?0:1500);
}
async function hochladen(){
  if(!sitzung)return;
  const ids=[...pushWarte];pushWarte.clear();
  for(const id of ids){
    try{const ok=await db.speichern(sitzung.token,id,staende[id]);
      if(ok===false){rauswurf("Du wurdest abgemeldet. Bitte melde dich neu an.");return}}
    catch(e){pushWarte.add(id);clearTimeout(pushTimer);pushTimer=setTimeout(hochladen,8000)}
  }
  /* Solange etwas nicht beim Server angekommen ist: sichtbar machen und eine Notkopie auf diesem PC behalten */
  document.body.dataset.offline=pushWarte.size?"1":"";
  if(pushWarte.size)notkopie();else lsDel("if5-ungesendet");
}
function notkopie(){if(!sitzung||!pushWarte.size)return;const s={};pushWarte.forEach(id=>{if(staende[id])s[id]=staende[id]});
  const alt=lsGet("if5-ungesendet")||[];const rest=alt.filter(x=>!(x.klasse===sitzung.klasse&&x.tier===sitzung.tier));
  rest.push({klasse:sitzung.klasse,tier:sitzung.tier,staende:s,zeit:Date.now()});lsSet("if5-ungesendet",rest.slice(-12))}
const weiterAls=(a,b)=>!b||(!!a.fertig&&!b.fertig)||Object.keys(a.punkte||{}).length>Object.keys(b.punkte||{}).length;
function rauswurf(t){notkopie();sitzung=null;staende={};laufend=null;ssDel("if5-sitzung");ssDel("if5-staende");toast(t);location.hash="";render()}

/* Automatisch abmelden, wenn die Stunde vorbei ist (10 Minuten Nachlauf für Ergebniskarte und Speichern),
   damit die nächste Gruppe am selben PC nicht im fremden Tier landet. */
const NACHLAUF=10;
async function stundeVorbeiPruefen(){
  if(!sitzung||VS||location.hash.startsWith("#lehrer"))return;
  const k=sitzung.klasse;
  if(planOffen(k)||planOffen(k,Date.now()-NACHLAUF*60000))return;
  let offen=[];try{offen=await db.offeneKlassen()}catch(e){return}
  if(offen.includes(k))return;
  clearTimeout(pushTimer);await hochladen();try{await db.abmelden(sitzung.token)}catch(e){}
  rauswurf("Die Stunde ist vorbei. Du wurdest abgemeldet – dein Stand ist gespeichert.");
}
setInterval(stundeVorbeiPruefen,60000);
setInterval(stoppPruefen,15000);

/* Aktive Zeit messen (nur wenn die Seite sichtbar ist) */
let tick=Date.now();
setInterval(()=>{const n=Date.now(),d=Math.min(n-tick,15000);tick=n;
  if(laufend&&!laufend.st.spiel&&!document.hidden&&!laufend.prog.fertig){laufend.prog.aktiv=(laufend.prog.aktiv||0)+d;speichern()}},10000);

/* ---------- Seiten ---------- */
/* Safari auf iPad/iPhone vergrößert bei schnellem Doppeltippen auf Text oder Bilder trotzdem manchmal.
   Darum: zweites Tippen kurz nach dem ersten nicht als Zoom-Geste durchlassen – außer auf Knöpfen und Eingabefeldern,
   damit dort schnelles Tippen (z. B. zweimal +) weiter zählt. */
let letzteBeruehrung=0;
document.addEventListener("touchend",e=>{const t=Date.now();
  if(t-letzteBeruehrung<400&&e.touches.length===0&&!e.target.closest("button,a,input,textarea,select,label,summary"))e.preventDefault();
  letzteBeruehrung=t},{passive:false});
document.addEventListener("dblclick",e=>{if(!e.target.closest("input,textarea"))e.preventDefault()},{passive:false});

/* lehrer/ = dieselbe App, aber als eigene Startbildschirm-App für Lehrkräfte (eigenes Manifest): öffnet die Lehrer-Ansicht.
   Dateien liegen eine Ebene höher (WURZEL). Alte Adressen …/#lehrer und …/lehrer.html leiten hierher um. */
/* Alles vor dem ersten „lehrer…“ ist die Wurzel der App (z. B. /info5/). Doppelte Pfade (…/lehrer/lehrer/) werden repariert. */
const APP_WURZEL=(location.pathname.match(/^(.*?\/)(lehrer(\/|\.html)|index\.html$|$)/)||[,location.pathname])[1];
const LEHRER_SEITE=location.pathname.startsWith(APP_WURZEL+"lehrer/"),WURZEL=LEHRER_SEITE?"../":"";
if(LEHRER_SEITE&&!/^\/?(index\.html)?$/.test(location.pathname.slice(APP_WURZEL.length+7)))location.replace(APP_WURZEL+"lehrer/"+location.search+location.hash);
if(LEHRER_SEITE&&!location.hash)history.replaceState(null,"",location.pathname+location.search+"#lehrer");
/* Die Lehrer-Seite zeigt nie die Schüler-Ansicht: nur #lehrer… oder die Vorschau #v… */
function lehrerHash(){if(LEHRER_SEITE&&!/^#(lehrer|v)(\/|$)/.test(location.hash))history.replaceState(null,"",location.pathname+location.search+"#lehrer")}
lehrerHash();
function render(){
  if(neuBereit&&!VS&&!location.hash.startsWith("#lehrer")){neuLaden();return}
  lehrerHash();
  if(!LEHRER_SEITE&&location.hash.startsWith("#lehrer")&&location.pathname!==APP_WURZEL+"lehrer/"){location.replace(APP_WURZEL+"lehrer/"+location.search+location.hash);return}
  aufraeumen();
  document.body.dataset.seite=location.hash.startsWith("#lehrer")?"lehrer":"kind";
  welt(false);
  if(ONLINE.url&&/github\.io$/.test(location.hostname)&&!db.online)return weltFehler();
  let h=location.hash.slice(1);
  if(h==="lehrer"||h.startsWith("lehrer/"))return seiteLehrer();
  const vs=h==="v"||h.startsWith("v/");if(vs!==VS){VS=vs;laufend=null}
  if(VS)h=h.slice(2);
  else if(!sitzung)return seiteKlasse();
  if(h.startsWith("s/")){const st=STATIONEN.find(s=>s.id===h.slice(2));if(st)return seiteStation(st)}
  laufend=null;seiteStart();
}
window.addEventListener("hashchange",render);

/* Pixelzeichen: 7×7-Kästchen je Station (statt Emojis), gezeichnet in der Textfarbe */
const PIX={
  logo:["0111110","0100000","0111100","0000010","0000010","0100010","0011100"],
  maus:["1000000","1100000","1110000","1111000","1111100","1101000","0000100"],
  computer:["1111111","1000001","1000001","1000001","1111111","0011100","0111110"],
  ordner:["1110000","1111111","1000001","1000001","1000001","1000001","1111111"],
  tippen:["0000000","1010101","0000000","1010101","0000000","1011101","0000000"],
  passwort:["0011100","0100010","0100010","1111111","1110111","1110111","1111111"],
  fake:["0011100","0011100","0011100","0011100","0000000","0011100","0011100"],
  chat:["1111111","1000001","1000001","1000001","1111111","0011000","0010000"],
  pixel:["1010101","0101010","1010101","0101010","1010101","0101010","1010101"],
  binaer:["1110010","1010110","1010010","1010010","1010010","1010010","1110111"],
  geheim:["0111000","1101100","1101100","0111000","0011000","0011100","0011000"],
  algorithmus:["1100000","1100000","1111000","0011000","0011110","0000110","0000111"],
  robo:["0010100","1111111","1011101","1111111","1100011","1111111","0100010"],
  schleifen:["0111110","1000001","1000001","1000111","1000010","1000000","0111110"],
  suchen:["0111000","1000100","1000100","1000100","0111100","0000110","0000011"],
  automat:["1111111","1011101","1011101","1111111","1100011","1111111","1111111"],
  ki:["0001000","0011100","0001000","0111110","0100010","1110111","1110111"],
  spuren:["0110000","0110000","0000110","0000110","0110000","0110000","0000110"],
  atelier:["0110110","1111111","1111111","1111111","0111110","0011100","0001000"],
  raetsel:["0111110","1100011","0000110","0001100","0001100","0000000","0001100"],
  zahlen:["0100100","1111111","0100100","0100100","1111111","0100100","0000000"],
};
PIX.robobonus=PIX.robo;PIX.tipprennen=PIX.tippen;PIX.kimalen=PIX.ki;
PIX.schlange=["0000000","1110000","0010000","0011100","0000100","0100111","0000000"];
PIX.jagd=["0011100","0100010","1001001","1011101","1001001","0100010","0011100"];
PIX.memory=["1110111","1010101","1110111","0000000","1110111","1010111","1110111"];
PIX.ball=["0011100","0110110","1101011","1011101","1101011","0110110","0011100"];
PIX.lampen=["0011100","0111110","0111110","0111110","0011100","0011100","0001000"];
const pix=(id,px=28,kl="")=>{const m=PIX[id]||PIX[String(id).replace(/27$/,"")]||PIX.pixel;
  return`<svg class="pix ${kl}" width="${px}" height="${px}" viewBox="0 0 7 7" aria-hidden="true" shape-rendering="crispEdges">${m.map((r,y)=>[...r].map((c,x)=>c==="1"?`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="currentColor"/>`:"").join("")).join("")}</svg>`};
const LOGO=pix("logo",26,"blau");
/* Was Informatik 5 und 7 in der gemeinsamen Datei src/welt.js unterscheidet */
const APP={name:"Informatik 5",pre:"if5",klasse:"Klasse",tier:"Tier",tiere:"Tiere",einTier:"ein Tier",welches:"Welches Tier bist du?",deins:"dein Tier",deinsG:"Dein Tier",maskottchen:"🦊",maskottTier:"Fuchs",
  bild:(n,px=48)=>(typeof figurBild==="function"&&figurBild(n,px))||`<span class="w-emo" style="font-size:${Math.round(px*.84)}px">${tierInfo(n).emoji}</span>`,
  schueler:()=>APP_WURZEL,id:(st,p)=>echteId(st,p),nr:(st,i)=>i+1};
const ich=()=>{if(VS)return"Lehrkraft";const t=tierInfo(sitzung.tier);return`${t.emoji} ${esc(t.name)}`};
const kopf=()=>`<div class="top noprint"><div class="brand">${LOGO}<span>Informatik 5</span></div>${VS?`<div class="row">${vsLeiste()}</div>`:sitzung?`<div class="row"><span class="who">${ich()}, ${esc(sitzung.klasse)}</span><button class="link" id="raus">Abmelden</button></div>`:""}</div>`;
function kopfAktiv(){const b=$("#raus");if(b)b.onclick=async()=>{
  if(!confirm("Abmelden? Dein Stand ist gespeichert."))return;
  clearTimeout(pushTimer);await hochladen();notkopie();try{await db.abmelden(sitzung.token)}catch(e){}
  sitzung=null;staende={};laufend=null;ssDel("if5-sitzung");ssDel("if5-staende");location.hash="";render()}}
const vorschauHinweis=()=>db.online?"":`<p class="muted small" style="margin-top:18px">Vorschau: Alles wird nur in diesem Browser gespeichert.</p>`;

/* 1. Klasse wählen */
/* Ist genau eine Klasse gerade offen (der Normalfall nach Stundenplan), geht es direkt zu ihren Tieren. */
/* ---------- Startseite der Kinder (auch der Link auf IServ) ----------
   Klassen als Karten mit Status. Ist gerade keine Stunde, gibt es statt „zu“ die nächsten Stunden und eine Vorschau auf den Lernpfad. */
const TAGKURZ=["","Mo","Di","Mi","Do","Fr"];
function naechsteKurz(klasse){   // {wann:"heute"|"morgen"|"Mo 23.11.", von:"09:05", gruppe} – nächste Stunde laut Plan (ohne Ferien)
  for(let d=0;d<28;d++){const ms=Date.now()+d*864e5,b=berlin(ms);
    if(FERIEN.some(([v,z])=>b.datum>=v&&b.datum<=z))continue;
    const s=STUNDENPLAN.filter(x=>x.klasse===klasse&&x.tag===b.tag&&(d>0||hm(x.von)+x.min>b.min)).sort((a,c)=>hm(a.von)-hm(c.von))[0];
    if(s)return{wann:d===0?"heute":d===1?"morgen":`${TAGKURZ[s.tag]} ${b.datum.slice(8)}.${b.datum.slice(5,7)}.`,von:s.von,gruppe:s.gruppe}}
  return null}
const grussText=()=>{const h=berlin().min/60;return h<11?"Guten Morgen":h<17?"Hallo":"Guten Abend"};
const datumHeute=()=>new Date().toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
/* 2. Tier wählen (oder neu anlegen) */
/* Neu: eigenes Tier aussuchen (in der Klasse noch frei) */
/* Aufwärmen: kleines Spiel zu Stundenbeginn, immer offen, ohne Note */
/* Vorschau: neue Fassungen, die erst später gelten */
const kommendeStationen=()=>"";   // seit 05.12.2026 keine „Neu ab …“-Liste mehr: neue Fassungen ersetzen die alten
function seiteStart(){
  const s=meineStaende(),pfad=PFAD(),fertig=pfad.filter(x=>!unfertig(s[x.id])).length;
  const n=sterne(),[,,rName]=rang(n),nr=naechsterRang(n);
  /* Oben steht die Station der Woche: die neueste offene, noch nicht fertige Station. Ältere offene, nicht fertige = Nachholen. */
  const offenUnfertig=VS?[]:pfad.filter(x=>unfertig(s[x.id])&&status(x)==="offen");
  const akt=offenUnfertig[offenUnfertig.length-1]||pfad.find(x=>unfertig(s[x.id])&&status(x)!=="vorbei");
  const nachholen=offenUnfertig.filter(x=>x!==akt);
  const stAkt=akt?status(akt):null,spOffen=spielplatzOffen();
  /* Startseite im Laptop-Look (06.12.2026, Talib: Aufwärmen passte nicht, Lernzeit-Feld verwirrte, „viel schöner, viel effektiver“).
     Alles auf einen Bildschirm (1366×657): links die Mission von heute + der Weg durch alle Stationen, rechts drei Karten
     (Lernzeit, Aufwärmen, Spielplatz). Abgegeben wird die Lernzeit nur noch im Fenster (lernFenster), nicht mehr auf der Seite. */
  const t=VS?{emoji:"🧑‍🏫",name:"Lehrkraft"}:tierInfo(sitzung.tier),[,rEmo]=rang(n);
  const rangBar=nr?Math.round((n-rang(n)[0])/(nr[0]-rang(n)[0])*100):100;
  const pAkt=akt?s[akt.id]:null,dAkt=akt?defVon(akt,pAkt):null,teile=dAkt?dAkt.schritte.length:0,gemacht=pAkt?Object.keys(pAkt.punkte||{}).length:0;
  const heroText=!akt?["Alles geschafft",`Du hast alle ${pfad.length} Stationen geschafft!`,"Starke Leistung. Der Spielplatz gehört dir."]
    :stAkt==="schluss"?["Gleich ist Schluss","Die Stunde ist gleich vorbei.","Dein Stand ist gespeichert. Gut gemacht für heute!"]
    :stAkt==="morgen"&&!heuteFertig().length?["Gleich geht es weiter","Deine Station ist noch zu.",`„${akt.titel}“ öffnet bald. Du kannst eine fertige Station unten verbessern.`]
    :stAkt==="morgen"?["Für heute fertig","Deine Station ist geschafft!",(plusHeute()?kartenHinweis().replace("im Lernpfad","im Weg"):"Du kannst deine Station unten im Weg verbessern.")+` Nächstes Mal: „${akt.titel}“.`]
    :null;
  const blase=VS?"So sieht die Startseite für Kinder aus.":!akt?"Wow, alles geschafft!":heroText?"Gut gemacht!":pAkt?`Weiter geht's, ${esc(t.name)}!`:`Hallo ${esc(t.name)}! Bereit?`;
  const hero=`<section class="sn-hero${heroText?" ruhig":""}"${heroText?"":` data-id="${akt.id}"`}>
    <div class="sn-figur" aria-hidden="true"><span class="sn-blase">${blase}</span>${VS?`<span class="sn-tier sn-fig">${APP.bild(APP.maskottTier,104)}</span>`:`<span class="sn-tier sn-fig">${APP.bild(sitzung.tier,104)}</span>`}</div>
    <div class="sn-mission">
      ${heroText?`<p class="sn-eyebrow">${heroText[0]}</p><h1>${esc(heroText[1])}</h1><p class="sn-kurz">${esc(heroText[2]).replace(/^$/,"")}</p>`
      :`<p class="sn-eyebrow">${pAkt?"Hier machst du weiter":"Deine Mission heute"}</p>
      <h1><span class="sn-pix">${pix(akt.id,34)}</span>${esc(akt.titel)}</h1><p class="sn-kurz">${esc(akt.kurz)}</p>
      <div class="sn-los"><button class="btn sn-start">${pAkt?"Weitermachen":"Los geht's"}<span aria-hidden="true">›</span></button>
      ${pAkt&&!VS?`<span class="sn-teile"><i style="width:${Math.round(gemacht/teile*100)}%"></i></span><span class="sn-teile-t">${gemacht} von ${teile} Teilen</span>`:""}</div>`}
      ${nachholen.length?`<div class="sn-nach"><b>Wieder offen:</b> ${nachholen.map(x=>`<button class="sn-chip" data-id="${x.id}">${pix(x.id,16)}${pfad.indexOf(x)+1}. ${esc(x.titel)}</button>`).join("")}</div>`:""}
    </div></section>`;
  const KF={fit:"#2f9bd6",netz:"#f2643b",daten:"#8a5bd6",algo:"#19b48f",ki:"#e0a21b",ich:"#e0508a"};
  const weg=`<section class="sn-weg"><div class="sn-weg-kopf"><h2 class="sn-kopf"><span class="sn-kopf-ic weg">${W_IC.pfad}</span>${VS?"Lernpfad":"Dein Weg"}</h2><span class="sn-fort"><i><u style="width:${Math.round(fertig/pfad.length*100)}%"></u></i><b>${fertig}</b>&nbsp;von ${pfad.length} geschafft</span></div>
    <ol class="sn-knoten">${pfad.map((x,i)=>{const p=s[x.id],stt=status(x),bw=p?.fertig&&!p.gestoppt?bewertung(x,p):null;
      const hier=x===akt&&!heroText;
      const tip=stt==="fertig"?`Note ${bw.z}${bw.stern?" ⭐":""}`:stt==="offen"?(p?"angefangen":"offen"):stt==="vorbei"?(p?"Woche vorbei":"vorbei"):stt==="schluss"?"nächste Stunde":"kommt noch";
      return`<li style="--kf:${KF[x.kapitel]||"#2f9bd6"}"><button class="sn-k ${stt}${hier?" hier":""}" data-id="${x.id}" title="${i+1}. ${esc(x.titel)}: ${tip}">
        <span class="sn-kreis">${pix(x.id,26)}${bw?`<b class="sn-note ${zeichenKlasse(bw.z)}">${bw.z}</b>`:""}<em>${i+1}</em></span>
        <small>${esc(x.titel)}</small></button></li>`}).join("")}</ol></section>`;
  const lzP=lernStand().karten||{},lzNrs=Object.keys(LERNZEIT).sort().filter(lzOffen),lzOffenNrs=lzNrs.filter(x=>!lzP[x]?.am),lzFertig=lzNrs.filter(x=>lzP[x]?.am);
  const lzNeu=lzOffenNrs[lzOffenNrs.length-1];
  const lzZeig=lzNeu||lzFertig[lzFertig.length-1];
  const lzKarte=`<section class="sn-karte sn-lz sn-lz2${lzOffenNrs.length?"":" fertig"}">
    <div class="sn-lz2-oben"><div class="sn-blatt" aria-hidden="true"><span>${lzZeig||"–"}</span>${lzOffenNrs.length||!lzZeig?"":`<i>${HAKEN}</i>`}</div>
      <div class="sn-lz2-text"><small>Lernzeit</small><h3>${lzOffenNrs.length?`Karte ${lzNeu}`:lzFertig.length?"Alles abgegeben":"Keine Karte"}</h3>
        <p>${lzOffenNrs.length?(lzOffenNrs.length>1?`${lzOffenNrs.length} Karten noch offen`:"noch nicht abgegeben"):lzFertig.length?"Super gemacht!":"Gerade gibt es keine Karte."}</p></div></div>
    ${lzOffenNrs.length?`<button class="btn sn-lz2-btn" id="lzauf">Lösung eintippen</button>`:""}
    ${lzNrs.length?`<ul class="sn-lz2-liste">${lzNrs.slice(-4).reverse().map(x=>`<li class="${lzP[x]?.am?"ok":"offen"}"><b>${x}</b><span>${esc(LERNZEIT[x].titel)}</span><i>${lzP[x]?.am?HAKEN+"abgegeben":"offen"}</i></li>`).join("")}</ul>`:""}
  </section>`;
  const rek=spielRekord("aufwaermen");
  const warm=STATIONEN.some(x=>x.id==="aufwaermen")?`<button class="sn-karte sn-warm" data-sp="aufwaermen"><span class="sn-flamme sn-uhr" aria-hidden="true"><svg viewBox="0 0 40 40" width="38" height="38"><rect x="15.5" y="1.5" width="9" height="5" rx="1.5" fill="#ffc531" stroke="#1f2340" stroke-width="2"/><path d="M30 9.5l3-3" stroke="#1f2340" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="22.5" r="14" fill="#fff" stroke="#1f2340" stroke-width="2.6"/><path d="M8.5 22.5h2M29.5 22.5h2M20 11v2" stroke="#1f2340" stroke-width="1.8" stroke-linecap="round"/><path d="M22 12.5l-7.5 11.5h6l-2 9 8.5-12.5h-6z" fill="#ffc531" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
    <span class="sn-k-text"><h3>Aufwärmen</h3><p>90 Sekunden Blitz-Fragen${rek!=null?` · Rekord: ${rek}`:""}</p></span><span class="sn-pfeil" aria-hidden="true">›</span></button>`:"";
  const platzFrei=VS||!akt||stAkt==="morgen"||stAkt==="schluss";
  const spiele=`<section class="sn-karte sn-spielzeile"><div class="sn-sz-kopf"><span class="sn-kopf-ic spiel">${W_IC.spiel}</span><div><h3>Spielplatz</h3><span>ohne Note</span></div></div>
    <div class="sn-sz-liste">${SPIELE().map(x=>`<button class="sn-spiel" data-sp="${x.id}" title="${esc(x.titel)}${spielRekord(x.id)!=null?` · Rekord ${spielRekord(x.id)}`:""}">${pix(x.id,22)}<small>${esc(x.titel)}</small></button>`).join("")}</div>
    ${typeof kampfPlatzKarte==="function"?`<div class="sn-sz-kampf">${kampfPlatzKarte(platzFrei)}</div>`:""}</section>`;
  document.body.classList.add("agent","sn");aufraeumListe.push(()=>document.body.classList.remove("agent","sn"));
  $("#app").innerHTML=`<header class="sn-top noprint"><div class="brand">${LOGO}<span>Informatik 5</span></div>
    <div class="sn-stats">${VS?`${vsLeiste(true)}`
      :`<span class="sn-pill" title="Deine Punkte">${W_IC.stern}<b>${n}</b> Punkte</span>
      <span class="sn-pill sn-rang" title="${nr?`Noch ${nr[0]-n} Punkte bis ${nr[2]}`:"Höchster Rang"}">${W_IC.medaille}<b>${rName}</b><i><u style="width:${rangBar}%"></u></i></span>
      <span class="sn-pill sn-ich"><span class="w-mini">${APP.bild(sitzung.tier,24)}</span> <b>${esc(t.name)}</b> · ${esc(sitzung.klasse)}</span><button class="sn-pill knopf" id="raus">Abmelden</button>`}</div></header>
  <div class="sn-raster">
    <div class="sn-links">${hero}${weg}</div>
    <div class="sn-rechts">${VS||lzAn(sitzung?.klasse)?lzKarte:""}${warm}</div>
  </div>
  ${spiele}
  `;
  if(!VS&&!spOffen&&plusHeute()){const t=setInterval(()=>{if(spielplatzOffen()){clearInterval(t);toast("Der Spielplatz ist jetzt offen.");render()}},20000);aufraeumListe.push(()=>clearInterval(t))}
  kopfAktiv();if(typeof kampfPlatzAktiv==="function")kampfPlatzAktiv(platzFrei);
  document.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{const x=STATIONEN.find(y=>y.id===b.dataset.id),stt=status(x);
    if(stt==="zu")return toast("Schaff zuerst die Station davor.");
    if(stt==="vorbei")return toast("Diese Woche ist vorbei. Jetzt ist eine neue Station dran.");
    if(stt==="morgen")return toast("Diese Station ist noch nicht dran.");
    if(stt==="schluss")return toast("Die Stunde ist gleich vorbei. Nächste Stunde geht es weiter.");
    location.hash=basis()+"s/"+x.id});
  document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>location.hash=basis()+"s/"+b.dataset.sp);
  if($("#vreset"))$("#vreset").onclick=()=>{vStaende={};laufend=null;vLern={karten:{}};seiteStart();toast("Vorschau zurückgesetzt")};
  if($("#lzauf"))$("#lzauf").onclick=()=>lernFenster(true);
  if(!VS&&ssGet("if5-lz-erinnern")){ssDel("if5-lz-erinnern");lernErinnern()}
}
/* Nach dem Anmelden: freundlich nach der Lernzeit-Karte fragen – nur wenn eine offene Karte noch nicht abgegeben ist. Einmal pro Anmeldung. */
function lernErinnern(){
  const p=lernStand().karten||{};
  if(!Object.keys(LERNZEIT).filter(lzOffen).some(n=>!p[n]?.am)||stoppZeit())return;
  lernFenster(false)}
/* Lernzeit-Fenster (06.12.2026 neu): Schritt 1 „Hast du Karte 04 gemacht?“ mit zwei großen Knöpfen,
   Schritt 2 sieht aus wie das Lösungsfeld auf dem Blatt. Mehrere offene Karten: Nummern-Reiter statt Auswahlliste.
   direkt=true (Knopf auf der Startseite): gleich Schritt 2. */
const HAKEN='<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function lernFenster(direkt){
  const p=lernStand().karten||{},offen=Object.keys(LERNZEIT).sort().filter(lzOffen).filter(n=>!p[n]?.am);
  if(!offen.length)return;
  let nr=offen[offen.length-1];
  const dlg=document.createElement("dialog");dlg.className="lz-dlg sn-dlg";document.body.append(dlg);
  const zu=()=>{dlg.close();dlg.remove()};
  const blatt=(x,haken)=>`<div class="sn-blatt sn-blatt-g" aria-hidden="true"><span>${x}</span>${haken?`<i>${HAKEN}</i>`:""}</div>`;
  const frage=()=>{dlg.innerHTML=`${blatt(nr)}
    <h2>Hast du deine <span class="nw">Lernzeit-Karte ${nr}</span> gemacht?</h2>
    <p class="muted">„${esc(LERNZEIT[nr].titel)}“${offen.length>1?` · und ${offen.length-1} ältere Karte${offen.length>2?"n":""}`:""}</p>
    <div class="lz-dlg-knoepfe lz-gross"><button class="btn ghost" id="dlznein">Noch nicht</button><button class="btn" id="dlzja">Ja, eintippen</button></div>`;
    $("#dlzja").onclick=eintippen;$("#dlznein").onclick=zu;setTimeout(()=>$("#dlzja")?.focus(),50)};
  const eintippen=()=>{dlg.innerHTML=`${offen.length>1?`<div class="sn-reiter" role="tablist">${offen.map(x=>`<button role="tab" class="${x===nr?"an":""}" data-nr="${x}" aria-selected="${x===nr}">Karte ${x}</button>`).join("")}</div>`:""}
    <h2>Karte ${nr} · ${esc(LERNZEIT[nr].titel)}</h2>
    <p class="muted">Schau auf dein Blatt und tippe ab, was im <b>Lösungsfeld</b> steht.</p>
    <div class="sn-loesung">${LERNZEIT[nr].f.map(([a,art],i)=>`<label><span>${art} aus ${a}</span><input type="text" class="dlzw${art==="Zahl"?" zahl":""}" data-i="${i}" ${art==="Zahl"?'inputmode="numeric" maxlength="6"':'maxlength="20"'} autocomplete="off" spellcheck="false"></label>`).join("")}</div>
    <div id="dlzm"></div>
    <div class="lz-dlg-knoepfe"><button class="btn ghost" id="dlzspaeter">Später</button><button class="btn" id="dlzab">Abgeben</button></div>`;
    dlg.querySelectorAll("[data-nr]").forEach(b=>b.onclick=()=>{nr=b.dataset.nr;eintippen()});
    const los=()=>{const w=[...dlg.querySelectorAll(".dlzw")].map(x=>x.value),m=$("#dlzm");
      if(w.some(x=>!x.trim())){m.className="msg no";m.textContent=w.length===1?"Tippe deine Lösung ein.":"Füll alle Felder aus.";return}
      const r=lernAbgeben(nr,w);
      if(r==="ok"){dlg.innerHTML=`${blatt(nr,true)}<h2>Super! Karte ${nr} ist abgegeben.</h2><p class="muted">${esc(lkSatz("wer"))} sieht das jetzt.</p>`;dlg.classList.add("geschafft");
        setTimeout(()=>{if(dlg.isConnected){zu();if(!location.hash.includes("s/"))seiteStart()}},1600);return}
      m.className="msg no";m.textContent=lzMeldung(r,w);};
    $("#dlzab").onclick=los;dlg.querySelectorAll(".dlzw").forEach(x=>x.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();los()}});
    $("#dlzspaeter").onclick=zu;
    const f=dlg.querySelector(".dlzw");if(f)setTimeout(()=>f.focus(),50)};
  dlg.addEventListener("cancel",()=>dlg.remove());
  (direkt?eintippen:frage)();dlg.showModal()}
function seiteStation(st){
  if(neuBereit&&!VS){neuLaden();return}
  aufraeumen();
  const stt=status(st);
  if(stt==="zu"||stt==="morgen"||stt==="schluss"||stt==="vorbei"){location.hash=home();return}
  {const ap=VS?null:meineStaende()[st.id];if(ap?._def&&ap._def!==st)return seiteStation(ap._def)}   // alter Stand: in der alten Fassung weiter
  if(st.spiel&&!spielplatzOffen()){toast(plusHeute()?"🔒 Der Spielplatz öffnet erst am Ende der Stunde.":"🔒 Der Spielplatz öffnet, wenn du heute deine Station mit + geschafft hast.");location.hash=home();return}
  const frei=VS||!!st.spiel;   // frei: „Weiter“ geht immer (Vorschau und Spielplatz)
  if(st.spiel){if(!laufend||laufend.st!==st)spielStat(st.id,g=>g.n++);
    const t0=Date.now();aufraeumListe.push(()=>spielStat(st.id,g=>g.ms=(g.ms||0)+Math.min(Date.now()-t0,20*60000)))}
  if(!laufend||laufend.st!==st){
    const prog=meineStaende()[st.id]||{schritt:0,punkte:{},daten:{},start:Date.now(),aktiv:0};
    laufend={st,prog};
  }
  const {prog}=laufend;
  /* Per Zeitstopp beendet (bis 23.11.2026): wieder aufmachen. Punkte bleiben, weiter beim ersten offenen Teil. */
  if(prog.gestoppt&&!VS&&!prog.lnote){delete prog.fertig;delete prog.erg;delete prog.gestoppt;prog.fortgesetzt=Date.now();
    const offenK=st.schritte.findIndex((_,k)=>!(k in prog.punkte));prog.schritt=offenK<0?st.schritte.length-1:offenK}
  /* Verbessern-Modus (prog.verb): Die Station bleibt fertig, das Kind macht nur die Teile mit Punktverlust noch einmal.
     Punkte können dabei nur steigen. vb={offen:[Teile],punkte:{},fehler:{},schritt} */
  const vb=prog.verb||null;
  if(prog.fertig&&!vb)return seiteErgebnis(st,prog);
  const i=Math.min(vb?vb.schritt:prog.schritt,st.schritte.length-1),sch=st.schritte[i];
  const erledigt=k=>vb?(!vb.offen.includes(k)||k in vb.punkte):k in prog.punkte;
  const fk=vb?(vb.fehler=vb.fehler||{}):(prog.fehler=prog.fehler||{});
  const geloest=erledigt(i);
  const rest=st.schritte.map((_,k)=>k).filter(k=>k!==i&&!erledigt(k)).length;
  $("#app").innerHTML=`
  <div class="leiste noprint"><button class="haus" id="haus" title="Zur Übersicht – dein Stand bleibt gespeichert" aria-label="Zur Übersicht"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 9.5 10 3l7 6.5M5 8v9h4v-5h2v5h4V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg><span>Übersicht</span></button><div class="wo">${pix(st.id,22)}<span>${esc(st.titel)}</span></div><span>Teil ${i+1} von ${st.schritte.length}${vb?` · <b>Note verbessern</b>`:""}</span>${st.spiel?`<span class="pts">Spielplatz, ohne Note</span>`:`<span class="pts">${summe(prog)} Punkte</span>`}</div>
  <div class="steps noprint springen">${st.schritte.map((_,k)=>{const darf=VS||(vb?vb.offen.includes(k):k in prog.punkte||k<=(prog.weitester||0));
    return`<i class="${k===i&&!erledigt(k)?"now":erledigt(k)?"ok":""}${k===i?" hier":""}${darf?"":" zu"}"${darf?` data-sp="${k}" title="Zu Teil ${k+1}"`:""}></i>`}).join("")}</div>
  ${sch.art?`<p class="art"><i></i>${esc(sch.art)}</p>`:""}<h1>${esc(sch.titel)}</h1>
  ${sch.merke?`<div class="aha merke"><b>Merke</b> ${sch.merke}</div>`:""}
  <div id="body"></div>
  <div id="hilfe"></div>
  <div class="nav noprint">
    <button class="btn ghost pfeil" id="zur">${vb?"Zum Ergebnis":i===0?"Zum Lernpfad":"Zurück"}</button>
    <button class="btn pfeil" id="weiter">${(VS||st.spiel?i===st.schritte.length-1:rest===0)?"Fertig":"Weiter"}</button>
  </div>`;
  if(!vb)prog.weitester=Math.max(prog.weitester||0,i);
  kopfAktiv();
  const AG=agentAn(st);
  if(AG){const art=$(".art i");if(art)art.outerHTML=agentArtIcon(sch.art);
    if(sch.auftrag){document.body.classList.add("ag-spiel","lb-weit");aufraeumListe.push(()=>document.body.classList.remove("ag-spiel","lb-weit"))}
    /* Wie Info7 (05.12.2026): eine Kopfzeile statt zwei – die Teil-Punkte rücken in die Leiste, das Spielfeld bekommt die Höhe */
    {const lst=$(".leiste"),stp=$(".steps");if(lst&&stp&&innerWidth>=1100){stp.classList.add("in-leiste");lst.insertBefore(stp,lst.querySelector(".pts"))}}
    agentEinbauen(st,sch.auftrag&&!geloest?sch.auftrag:geloest?"Das hast du schon geschafft. Tippe auf „Weiter“!":i===0&&!Object.keys(prog.punkte).length?`Hallo! Lies den Auftrag und leg los.`:agZufall(["Neuer Auftrag.","Lies erst, dann los.","Weiter geht's."]))}
  /* Übersicht: jederzeit zurück zum Lernpfad (z. B. für die Lernzeit-Wörter). Der Stand ist gespeichert; Fortsetzen über die Station. */
  $("#haus").onclick=()=>{if(Object.keys(prog.punkte||{}).length||vb)speichern(true);location.hash=home()};
  prog.daten[i]=prog.daten[i]||{};
  /* Hilfe-Kasten: nach 3 Fehlversuchen ein Schubs, nach 6 (oder 6 Minuten am selben Teil) darf man überspringen */
  const hilfeBox=mitSkip=>{const h=$("#hilfe");if(!h||VS||erledigt(i))return;
    h.innerHTML=`<div class="hilfe-box"><b>Kurz durchatmen.</b> ${sch.tipp||"Lies die Aufgabe oben noch einmal langsam, Wort für Wort. Schau dir das Beispiel und den Merke-Kasten an."} Kommst du trotzdem nicht weiter? <b>Heb die Hand.</b> Fragen ist schlau, nicht peinlich.
      ${mitSkip?`<div class="skip-zeile">Du hast es oft versucht. Das ist okay. <button class="btn ghost" id="skip">Diesen Teil überspringen</button><span class="muted small">Dafür gibt es keine Punkte. Du kannst den Teil später noch einmal machen.</span></div>`:""}</div>`;
    if(mitSkip)$("#skip").onclick=()=>{if(erledigt(i))return;
      if(vb)vb.punkte[i]=0;else{prog.punkte[i]=0;prog.skip=prog.skip||{};prog.skip[i]=1}
      speichern(true);toast("Übersprungen. Weiter geht es mit dem nächsten Teil.");vor()};
    h.scrollIntoView({block:"nearest",behavior:"smooth"})};
  if(!frei&&!geloest){const t=setTimeout(()=>hilfeBox(true),6*60000);aufraeumListe.push(()=>clearTimeout(t))}
  const ctx={
    daten:prog.daten[i],
    geloest,
    speichern:()=>speichern(),
    /* Ein falscher Versuch kostet 1 Punkt, aber höchstens die Hälfte der Punkte dieses Teils (bis 18.11.2026: 2 Punkte) */
    fehler(){fk[i]=(fk[i]||0)+1;speichern();aufgabeZeigen();if(AG)agentFehler();
      if(fk[i]>=6)hilfeBox(true);else if(fk[i]%3===0)hilfeBox(false);
      /* Raten erkennen: zwei falsche Versuche innerhalb weniger Sekunden → kurze Lese-Pause statt weiterem Raten */
      const jetzt=Date.now();serie=jetzt-letzterFehler<7000?serie+1:1;letzterFehler=jetzt;
      if(serie>=2&&!frei){serie=0;lesePause(15)}},
    geschafft(p){if(!erledigt(i)){const f=fk[i]||0;p=Math.max(Math.ceil(p/2),p-f);
        if(vb){vb.punkte[i]=p;if(p>(prog.punkte[i]||0)){prog.punkte[i]=p;if(prog.skip)delete prog.skip[i]}
          prog.erg={...prog.erg,p:summe(prog),z:zeichenAus(prozent(st,prog))}}
        else prog.punkte[i]=p;
        speichern(true);const h=$("#hilfe");if(h)h.innerHTML="";
        if(AG)agentGeschafft(p,sch.auftrag?sch.merke:"");else if(p>0)toast(`Geschafft, +${p} Punkte`);
        $(".pts").textContent=`${summe(prog)} Punkte`;
        $(".steps").children[i].className="ok";
        if(!frei)setTimeout(()=>{if(!sperre)autoWeiter()},0);
        if(typeof kampfTeilGeschafft==="function")kampfTeilGeschafft()}   // Zufallskampf möglich (kampf.js)   // Teil von selbst gelöst (nicht über „Weiter“): gleich automatisch weiter
      ctx.geloest=true},
    pruefer:null,   // Teil setzt hier eine Prüf-Funktion (true = richtig); „Weiter“ ruft sie auf
    loesung:null,   // Teil setzt hier eine Funktion, die die Lösung zeigt (Lehrer-Vorschau)
    beimVerlassen:f=>aufraeumListe.push(f),
  };
  window._ctx=ctx;   // für automatische Tests
  /* Auftrag steht bei Laptop-Spielen IM Bildschirm (Talib: das Tier links und die Überschrift gehen unter) */
  window.LP_AUFTRAG=AG&&sch.auftrag?{text:sch.auftrag,tier:tierInfo(agentTier()).emoji}:null;
  /* Auftrags-Karte vor jedem Laptop-Spiel (seit 04.12.2026, Talib: Kinder wissen nicht, was dran ist): Erst steht der Auftrag groß
     in der Mitte, mit „Los geht's“. Das Spiel startet erst danach (Timer laufen noch nicht). Einmal pro Teil, nicht in der Lehrer-Vorschau. */
  const starte=()=>{sch.zeige($("#body"),ctx);rundenBeobachten($("#body"));nachZeige()};
  if(AG&&sch.auftrag&&!geloest&&!VS&&!prog.daten[i].intro){
    $("#body").innerHTML=`<div class="ag-intro" role="dialog" aria-label="Dein Auftrag"><p class="ai-kopf">${agentArtIcon(sch.art)}<span>Teil ${i+1} von ${st.schritte.length}</span></p>
      <div class="ai-tier" aria-hidden="true">${tierInfo(agentTier()).emoji}</div><h2>${esc(sch.titel)}</h2><p class="ai-auftrag">${lpDateiChips(sch.auftrag)}</p>
      <button class="btn ai-los" id="ailos">Los geht's <span aria-hidden="true">➜</span></button><small class="ai-taste">oder <b>Enter</b> drücken</small></div>`;
    const los=()=>{document.removeEventListener("keydown",taste,true);prog.daten[i].intro=1;speichern();starte()};
    const taste=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();los()}};
    document.addEventListener("keydown",taste,true);aufraeumListe.push(()=>document.removeEventListener("keydown",taste,true));
    $("#ailos").onclick=los;setTimeout(()=>$("#ailos")?.focus({preventScroll:true}),50)}
  else starte();
  function nachZeige(){
  /* Nachholen (seit 04.12.2026): Ist ein Spiel schon im Ziel (ctx.fertig), aber noch nicht als gelöst gezählt – z. B. weil die Seite
     zwischen Lösen und „Geschafft“ neu gezeichnet wurde –, zählt es jetzt. Vorher blieb so ein Teil „hängen“ (Foto 04.12.: Pfad lesen, leeres Fenster). */
  {const nachholen=()=>{if(sperre||erledigt(i)||!ctx.fertig)return;let ok=false;try{ok=ctx.fertig()}catch(e){}if(ok&&ctx.pruefer)ctx.pruefer()};
    const t0=setTimeout(nachholen,500);let t1=0;const b=$("#body"),spaeter=()=>{clearTimeout(t1);t1=setTimeout(nachholen,2500)};
    b.addEventListener("pointerup",spaeter);b.addEventListener("keyup",spaeter);aufraeumListe.push(()=>{clearTimeout(t0);clearTimeout(t1)})}
  /* Schubs (seit 04.12.2026, Talib: Kinder merken oft nicht, dass eine Aktion gefragt ist): Tut ein Kind 20 Sekunden nichts,
     wackelt der Auftrag oben und das Tier sagt, was zu tun ist. Höchstens 3-mal pro Teil. */
  if(AG&&!frei&&!geloest){let n=0,t=0;const b=$("#body");
    const schubs=()=>{if(erledigt(i)||ctx.geloest||n>=3)return;n++;const a=b.querySelector(".lp-auftrag");
      if(a){a.classList.remove("schubs");void a.offsetWidth;a.classList.add("schubs")}
      agentSag("Lies hier: Was sollst du tun?","oops");t=setTimeout(schubs,25000)};
    const neu=()=>{clearTimeout(t);t=setTimeout(schubs,20000)};neu();
    b.addEventListener("pointerdown",neu);b.addEventListener("keydown",neu);aufraeumListe.push(()=>clearTimeout(t))}
  if(VS&&ctx.loesung){{const pts=document.querySelector(".leiste .pts");if(pts)pts.insertAdjacentHTML("beforebegin",`<button class="btn ghost noprint lsg-klein" id="loesung">Lösung zeigen</button>`);else $("#body").insertAdjacentHTML("beforebegin",`<button class="btn ghost noprint" id="loesung" style="margin:0 0 14px;min-height:40px;padding:6px 14px">Lösung zeigen (nur Vorschau)</button>`)}
    $("#loesung").onclick=()=>{ctx.loesung();$("#loesung").remove()}}
  }
  const geheZu=k=>{if(vb)vb.schritt=k;else prog.schritt=k;speichern();seiteStation(st);scrollTo(0,0)};
  const endeVerb=()=>{delete prog.verb;prog.verbessert=Date.now();prog.erg={...prog.erg,p:summe(prog),z:zeichenAus(prozent(st,prog))};speichern(true);seiteErgebnis(st,prog);scrollTo(0,0)};
  document.querySelectorAll("[data-sp]").forEach(x=>x.onclick=()=>geheZu(+x.dataset.sp));
  $("#zur").onclick=()=>{if(vb)return endeVerb();if(i===0){location.hash=home()}else geheZu(i-1)};
  const naechster=()=>{const n=st.schritte.length;for(let k=i+1;k<n;k++)if(!erledigt(k))return k;for(let k=0;k<i;k++)if(!erledigt(k))return k;return -1};
  const vor=()=>{
    if(vb){const k=naechster();return k<0?endeVerb():geheZu(k)}
    if(!frei){const k=naechster();if(k>=0){
      /* Pause-Spiel (seit 04.12.2026): Nach jedem PAUSE_ALLE. gelösten Teil kommt ein kurzes Spiel ohne Note (st.pause), dann geht es weiter. */
      const n=Object.keys(prog.punkte).length;prog.pausen=prog.pausen||[];
      if(AG&&st.pause&&n>0&&n%PAUSE_ALLE===0&&!prog.pausen.includes(n)&&!stoppZeit()){prog.pausen.push(n);speichern();return pauseSpiel(st,()=>geheZu(k))}
      return geheZu(k)}}
    if(frei?i===st.schritte.length-1:true){
      if(st.spiel){delete staende[st.id];staendeLokal();laufend=null;toast("Gut gespielt.");location.hash=home();return}
      prog.fertig=Date.now();prog.erg={p:summe(prog),max:maxPunkte(st),z:zeichenAus(prozent(st,prog)),f:Object.values(prog.fehler||{}).reduce((a,b)=>a+b,0)};speichern(true);seiteErgebnis(st,prog)}
    else{prog.schritt=i+1;speichern();seiteStation(st)}
    scrollTo(0,0)};
  /* „Weiter“ prüft automatisch: richtig → kurz Erfolg zeigen, dann weiter; falsch → bleiben, Rückmeldung steht da */
  let sperre=false,pause=0,letzterFehler=0,serie=0,pauseTimer=null;
  /* Automatisch weiter (seit 26.11.2026): Ist ein Teil gelöst, geht es nach ein paar Sekunden von selbst weiter.
     Seit 04.12.2026 (Talib: Kinder merken nicht, dass sie fertig sind): Es erscheint IMMER die große Karte „Geschafft!“ mit
     Knopf „Weiter“ und einem Balken, der abläuft. Klicken in der Aufgabe hält den Countdown NICHT mehr an (früher schon – dann blieb das Kind hängen). */
  function autoWeiter(){const w=$("#weiter");if(!w||sperre)return;const text=w.disabled?(w.dataset.text||"Weiter"):w.textContent;
    let n=AG&&sch.auftrag&&sch.merke?7:5,t=null;
    w.classList.add("puls");if(!w.disabled)w.textContent=`${text} (${n})`;
    const k=weiterKarte(n,()=>{clearInterval(t);if(w.isConnected){w.textContent=text;w.click()}});aufraeumListe.push(()=>k.remove());
    t=setInterval(()=>{if(!w.isConnected){k.remove();return clearInterval(t)}if(w.disabled||(typeof kampfAktiv==="function"&&kampfAktiv()))return;   // Lese-Pause läuft: erst danach zählen
      n--;k.zahl(n);if(n<=0){clearInterval(t);w.textContent=text;w.click()}else w.textContent=`${text} (${n})`},1000);
    aufraeumListe.push(()=>clearInterval(t))}
  function lesePause(sek){const w=$("#weiter");if(!w)return;pause=Date.now()+sek*1000;const text=w.textContent.replace(/ \(\d+\)$/,"");w.dataset.text=text;w.disabled=true;
    const tick=()=>{const r=Math.ceil((pause-Date.now())/1000);if(r<=0||!w.isConnected){clearInterval(pauseTimer);if(w.isConnected){w.disabled=false;w.textContent=text}return}
      w.textContent=`Erst lesen (${r})`};
    tick();pauseTimer=setInterval(tick,500);aufraeumListe.push(()=>clearInterval(pauseTimer));
    toast("Nicht raten. Lies die Aufgabe noch einmal in Ruhe.")}
  $("#weiter").onclick=()=>{if(sperre)return;
    if(frei||erledigt(i))return vor();
    if(ctx.pruefer){if(ctx.pruefer()){sperre=true;setTimeout(vor,900)}else aufgabeZeigen();return}
    toast("Löse zuerst diesen Teil.");aufgabeZeigen()};
}

/* Große „Geschafft!“-Karte mit Weiter-Knopf und ablaufendem Balken (seit 04.12.2026, für alle Stationen gleich).
   Bei Laptop-Stationen wird die vorhandene Erfolgs-Karte (agentRuf, mit Punkten und Merksatz) genommen und bleibt stehen. */
/* Pause-Spiel zwischendurch (seit 04.12.2026, Talib: Minispiele, die Spaß machen). Ohne Note, nichts wird gespeichert, man kann es überspringen. */
const PAUSE_ALLE=7;
function pauseSpiel(st,weiter){aufraeumen();const sp=st.pause();
  document.body.classList.add("agent","ag-spiel");aufraeumListe.push(()=>document.body.classList.remove("ag-spiel"));
  $("#app").innerHTML=`<div class="leiste noprint"><div class="wo">${pix(st.id,22)}<span>${esc(st.titel)}</span></div><span class="pts">🎮 Pause-Spiel · ohne Note</span></div>
    <h1>${esc(sp.titel)}</h1><div id="body"></div><div class="nav noprint"><span></span><button class="btn ghost" id="pweiter">Überspringen</button></div>`;
  window.LP_AUFTRAG=sp.auftrag?{text:sp.auftrag,tier:tierInfo(agentTier()).emoji}:null;
  let fertig=false;const ende=()=>{if(fertig)return;fertig=true;aufraeumen();document.body.classList.remove("agent","ag-spiel");weiter()};
  const ctx={daten:{},geloest:false,speichern(){},fehler(){},beimVerlassen:f=>aufraeumListe.push(f),pruefer:null,loesung:null,
    geschafft(){if(ctx.geloest)return;ctx.geloest=true;agentKonfetti(90);agentRuf("Super gespielt!","Weiter geht's mit der Station.");
      const k=weiterKarte(4,ende);let n=4;const t=setInterval(()=>{n--;k.zahl(n);if(n<=0){clearInterval(t);ende()}},1000);aufraeumListe.push(()=>{clearInterval(t);k.remove()})}};
  $("#pweiter").onclick=ende;
  /* Auftrags-Karte wie bei den Teilen */
  $("#body").innerHTML=`<div class="ag-intro"><p class="ai-kopf"><span>🎮 Pause! Kurz spielen, dann geht es weiter.</span></p><div class="ai-tier" aria-hidden="true">${tierInfo(agentTier()).emoji}</div>
    <h2>${esc(sp.titel)}</h2><p class="ai-auftrag">${sp.auftrag||""}</p><button class="btn ai-los" id="ailos">Los geht's <span aria-hidden="true">➜</span></button><small class="ai-taste">ohne Note · oder <b>Enter</b> drücken</small></div>`;
  const los=()=>{document.removeEventListener("keydown",taste,true);sp.zeige($("#body"),ctx)};
  const taste=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();los()}};
  document.addEventListener("keydown",taste,true);aufraeumListe.push(()=>document.removeEventListener("keydown",taste,true));
  $("#ailos").onclick=los;scrollTo(0,0)}

function weiterKarte(sek,los){let k=document.querySelector(".ag-ruf");
  if(!k){k=document.createElement("div");k.className="ag-ruf";k.innerHTML="<b>Geschafft!</b>";document.body.append(k)}
  k.classList.add("bleibt");k.removeAttribute("aria-hidden");k.setAttribute("role","status");
  k.insertAdjacentHTML("beforeend",`<button class="btn wk-los" type="button">Weiter <span aria-hidden="true">➜</span> <em>${sek}</em></button><i class="wk-balken" aria-hidden="true"><u style="animation-duration:${sek}s"></u></i>`);
  k.querySelector(".wk-los").onclick=()=>{k.remove();los()};
  k.zahl=n=>{const e=k.querySelector(".wk-los em");if(e)e.textContent=n>0?n:"";if(n<=0)k.remove()};
  setTimeout(()=>k.querySelector(".wk-los")?.focus({preventScroll:true}),50);
  return k}

/* Runden-Wechsel deutlich machen (seit 26.11.2026): Viele Teile haben mehrere Runden („Auftrag 2 von 4“).
   Springt die Zahl hoch, erscheint kurz „✓ Geschafft – jetzt Auftrag 2 von 4“, die neue Aufgabe gleitet herein und leuchtet kurz blau.
   Neben „… von N“ stehen kleine Punkte für die Runden. Funktioniert für alle Teile, ohne sie einzeln anzufassen. */
function rundenBeobachten(b){if(!b)return;let letzte=null;
  const pruefen=()=>{const e=[...b.querySelectorAll(".eyebrow")].find(x=>/\b(\d+) von (\d+)\b/.test(x.textContent));
    if(!e){return}const [,a,n]=e.textContent.match(/\b(\d+) von (\d+)\b/).map(Number);
    if(!e.querySelector(".r-punkte")&&n<=12)e.insertAdjacentHTML("beforeend",` <span class="r-punkte" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k<a-1?"ok":k===a-1?"jetzt":""}"></i>`).join("")}</span>`);
    if(letzte!==null&&a>letzte){const was=e.textContent.replace(/\s*$/,"").trim();
      const fr=[...b.querySelectorAll(".frage")].filter(x=>x.offsetParent)[0];
      /* ruhig (27.11.): kleines „✓ Geschafft“ in derselben Zeile, nichts verschiebt sich; die neue Aufgabe wird sanft hinterlegt */
      e.insertAdjacentHTML("beforeend",`<span class="r-geschafft" role="status">✓ Geschafft</span>`);
      if(document.body.classList.contains("agent"))agentRunde();
      [e,fr].forEach(x=>{if(!x)return;x.classList.remove("runde-neu");void x.offsetWidth;x.classList.add("runde-neu")});
      const r=e.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)e.scrollIntoView({block:"center",behavior:"smooth"})}
    letzte=a};
  pruefen();const mo=new MutationObserver(()=>{mo.disconnect();pruefen();mo.observe(b,{childList:true,subtree:true})});
  mo.observe(b,{childList:true,subtree:true});aufraeumListe.push(()=>mo.disconnect())}

/* „Lies hier!“ (seit 26.11.2026): Bei einem falschen Versuch oder „Weiter“ ohne Lösung leuchtet die Aufgabenstellung kurz auf –
   die letzte Frage (.frage) im Teil, sonst der Text oben (.regel). Fett gedruckte Wörter darin springen kurz größer.
   Höchstens alle 4 Sekunden, damit es beim schnellen Klicken nicht flackert. */
let lesHierZeit=0;
function aufgabeZeigen(){if(Date.now()-lesHierZeit<4000)return;lesHierZeit=Date.now();setTimeout(lesHier,30)}   // nach dem Neuzeichnen des Teils
function lesHier(){const b=$("#body");if(!b)return;
  const fr=[...b.querySelectorAll(".frage")].filter(x=>x.offsetParent),z=fr[fr.length-1]||b.querySelector(".regel");if(!z)return;
  z.classList.remove("lies-hier");void z.offsetWidth;z.classList.add("lies-hier");
  const r=z.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-90)z.scrollIntoView({block:"center",behavior:"smooth"});
  setTimeout(()=>z.classList.remove("lies-hier"),2600)}

function konfetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const box=document.createElement("div");box.className="konfetti";box.setAttribute("aria-hidden","true");
  for(let k=0;k<40;k++){const i=document.createElement("i");i.textContent=["🎉","⭐","✨","🎊"][k%4];
    i.style.left=Math.random()*100+"%";i.style.animationDelay=Math.random()*.8+"s";i.style.fontSize=(16+Math.random()*18)+"px";box.append(i)}
  document.body.append(box);setTimeout(()=>box.remove(),3500);
}
/* =====================================================================
   Lehrer-Ansicht (#lehrer). Vornamen bleiben NUR in diesem Browser.
   ===================================================================== */
let namen=lsGet("if5-namen")||{};      // {kindId: "Vorname"}
let listen=lsGet("if5-listen")||{};    // {klasse: ["Vorname", …]} – Klassenlisten, nur in diesem Browser
let lKlasse=lsGet("if5-lklasse")||KLASSEN[0];
let lDaten=null,lTimer=null,lPlanGesendet=false;

/* Namen: lokal merken und (online) verschlüsselt beim Lehrer-Konto sichern, damit sie auf jedem Gerät da sind */
let namenTimer=null,namenStand="";
/* Wem gehören die Namen in diesem Browser? (seit 29.12.2026, zweite Lehrkraft) Meldet sich hier jemand anderes an, werden die Namen
   des vorigen Kontos beiseitegelegt und kommen erst zurück, wenn dieses Konto sich wieder anmeldet. Nie mischen, nie ins fremde Konto sichern. */
async function namenBesitzer(uid){if(!uid)return;const wer=lsGet("if5-namen-wer");
  if(wer===uid)return;
  const da=Object.keys(namen);let weg=!!wer;
  if(!wer&&da.length){try{weg=!(await db.lMeineKinder(da)).length}catch(e){weg=true}}
  if(weg){lsSet("if5-namen:"+(wer||"alt"),{namen,listen});const e=lsGet("if5-namen:"+uid);namen=e?.namen||{};listen=e?.listen||{}}
  lsSet("if5-namen",namen);lsSet("if5-listen",listen);lsSet("if5-namen-wer",uid);lsDel("if5-namen:"+uid)}
function namenMerken(){lsSet("if5-namen",namen);lsSet("if5-listen",listen);clearTimeout(namenTimer);
  namenTimer=setTimeout(async()=>{try{if(await db.lGeheimSpeichern({namen,listen}))namenStand="gesichert"}catch(e){namenStand="fehler"}},800)}
async function namenHolen(){
  try{const g=await db.lGeheimLaden();if(g){namen={...(g.namen||{}),...namen};listen={...(g.listen||{}),...listen};lsSet("if5-namen",namen);lsSet("if5-listen",listen);namenStand="gesichert"}
    else if(db.online&&db.hatSchluessel()&&(Object.keys(namen).length||Object.keys(listen).length))namenMerken()}
  /* Lässt sich nicht entschlüsseln = Passwort wurde neu gesetzt. Kennt dieser Browser die Namen noch, neu verschlüsselt sichern. */
  catch(e){namenStand="fehler";if(e?.name==="OperationError"){if(Object.keys(namen).length)namenMerken();else namenStand="weg"}}
  try{const u=await db.lUebergabeHolen();
    if(u&&lProfil?.chef!==false){namen={...namen,...(u.namen||{})};listen={...listen,...(u.listen||{})};lsSet("if5-namen",namen);lsSet("if5-listen",listen);
      if(await db.lGeheimSpeichern({namen,listen})){await db.lUebergabeLoeschen();namenStand="gesichert"}}}
  catch(e){namenStand="fehler"}}

/* Notenverteilung von heute als Kreis (nur fertige Stationen, ganze Noten 1–6) */
const N_FARBEN=["#1B7A3E","#58A55C","#E2B93B","#E8833A","#D24B3E","#8E2A2A"];
function notenKreis(liste){if(!liste.length)return"";
  const n=[0,0,0,0,0,0];liste.forEach(no=>n[parseInt(no)-1]++);
  const R=15.9155,U=100;let pos=0;
  const teile=n.map((a,i)=>{if(!a)return"";const l=a/liste.length*U,t=`<circle r="${R}" cx="21" cy="21" fill="none" stroke="${N_FARBEN[i]}" stroke-width="7" stroke-dasharray="${l} ${U-l}" stroke-dashoffset="${25-pos}"/>`;pos+=l;return t}).join("");
  const schnitt=(liste.reduce((a,no)=>a+parseInt(no),0)/liste.length).toFixed(1).replace(".",",");
  return`<div class="nkreis"><svg viewBox="0 0 42 42" width="96" height="96" aria-hidden="true">${teile}<text x="21" y="20" text-anchor="middle" class="nk-z">${schnitt}</text><text x="21" y="26.5" text-anchor="middle" class="nk-t">Schnitt</text></svg>
    <ul>${n.map((a,i)=>a?`<li><i style="background:${N_FARBEN[i]}"></i><b>${a}×</b> Note ${i+1}</li>`:"").join("")}</ul></div>`}

/* Notfall-Datei: alle Noten als Tabelle (öffnet in Excel) – nur auf Knopfdruck */
function notfallCsv(){const d=lDaten;if(!d)return"";
  const tierVon=Object.fromEntries(d.kinder.map(k=>[k.id,k])),titel=Object.fromEntries(STATIONEN.map(s=>[s.id,s.titel]));
  const q=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
  const kopf=["Klasse","Name","Tier","Station","Stand","Note","Note 1–6","Punkte","von","Fehlversuche","Minuten","Fertig am"];
  const z=[];const schon=new Set();
  (d.abschluesse||[]).forEach(a=>{schon.add(a.kind_id+"|"+a.station+"|"+new Date(a.fertig_am).getTime());
    z.push([a.klasse,namen[a.kind_id]||"",a.tier,titel[a.station]||a.station,tierVon[a.kind_id]?"fertig":"fertig (Kind gelöscht)",...(()=>{const pk=d.staende[a.kind_id]?.[a.station];if(pk&&pk.fertig&&new Date(a.fertig_am).getTime()===pk.fertig){const st=STATIONEN.find(s=>s.id===a.station);if(st){const b=bewertung(st,pk);return[b.z,b.note+(b.lehrer?" (Lehrernote)":b.vorl?" (nicht fertig)":b.stern?" ⭐":"")]}}
        if(pk&&(unfertig(pk)||pk.fertig!==new Date(a.fertig_am).getTime()))return["","(ersetzt, siehe aktuelle Zeile)"];
      return[a.note,a.max?noteAus(mild(Math.round(a.punkte*100/a.max))):""]})(),a.punkte,a.max,a.fehlversuche,a.minuten,new Date(a.fertig_am).toLocaleString("de-DE")])});
  d.kinder.forEach(k=>Object.entries(d.staende[k.id]||{}).forEach(([id,p])=>{const st=STATIONEN.find(s=>s.id===id);if(!st||st.spiel)return;
    if(p.fertig&&schon.has(k.id+"|"+id+"|"+p.fertig))return;
    z.push([k.klasse,namen[k.id]||"",k.tier,st.titel,!unfertig(p)?"fertig":`vorläufig · Teil ${(p.schritt||0)+1} von ${st.schritte.length}`,bewertung(st,p).z,bewertung(st,p).note+(p.lnote?" (Lehrernote)":p.stern?" ⭐":""),summe(p),wertMax(st,p),Object.values(p.fehler||{}).reduce((a,b)=>a+b,0),Math.round((p.aktiv||0)/60000),p.fertig?new Date(p.fertig).toLocaleString("de-DE"):""])}));
  z.sort((a,b)=>String(a[0]+a[1]+a[2]).localeCompare(String(b[0]+b[1]+b[2]),"de"));
  return"\uFEFF"+[kopf,...z].map(r=>r.map(q).join(";")).join("\r\n")}
function notfallLaden(auto){const csv=notfallCsv();if(!csv)return;
  try{localStorage.setItem("if5-notfall",csv);localStorage.setItem("if5-notfall-zeit",new Date().toISOString())}catch(e){}
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  a.download=`Informatik5-Noten-${new Date().toLocaleDateString("sv")}.csv`;a.click();URL.revokeObjectURL(a.href);
  lsSet("if5-notfall-tag",{tag:new Date().toDateString(),n:(lDaten.abschluesse||[]).length});
  toast(auto?"Notfall-Datei mit allen Noten wurde automatisch gespeichert.":"Notfall-Datei gespeichert.")}

async function lehrerLaden(){
  try{lDaten=await db.lAlles();Object.values(lDaten.staende||{}).forEach(standAlias)}catch(e){$("#lb").innerHTML=`<div class="msg no">Laden fehlgeschlagen: ${esc(e.message||e)}</div>`;return}
  planAnwenden(lDaten.plan);   // Lehrkraft: nur die eigenen Klassen
  if(!KLASSEN.includes(lKlasse))lKlasse=KLASSEN[0]||null;
  if($("#kdlg")?.open)return;   // Fenster „Klasse“ offen: nicht dazwischenfunken
  lehrerZeigen();
  /* Kopie der Notenliste immer auch in diesem Browser (kein automatischer Download mehr) */
  try{localStorage.setItem("if5-notfall",notfallCsv());localStorage.setItem("if5-notfall-zeit",new Date().toISOString())}catch(e){}
}

/* Halbgruppe: gespeichert, sonst aus den Zeiten der fertigen Stationen erkannt (welche Stunde laut Stundenplan) */
function gruppeVon(k){if(k.gruppe)return{g:k.gruppe,erkannt:false};
  const z=[0,0,0];(lDaten.abschluesse||[]).filter(a=>a.kind_id===k.id).forEach(a=>{const t=new Date(a.fertig_am);
    const tag=t.getDay(),m=t.getHours()*60+t.getMinutes();
    STUNDENPLAN.filter(s=>s.klasse===k.klasse&&s.tag===tag).forEach(s=>{const [h,mi]=s.von.split(":").map(Number),v=h*60+mi;if(m>=v-PUFFER&&m<=v+s.min+30)z[s.gruppe]++})});
  return z[1]>z[2]?{g:1,erkannt:true}:z[2]>z[1]?{g:2,erkannt:true}:{g:0,erkannt:false}}

/* „Stationen“: Jede Schulwoche öffnet automatisch eine neue Station (Regel der Klasse).
   Mit dem Schalter öffnet oder schließt die Lehrkraft eine Station sofort (klassen.stationen: {id: true|false}).
   Stimmt der Schalter wieder mit „automatisch“ überein, wird der Eintrag gelöscht. */
const datumDE=iso=>{const [y,m,d]=iso.split("-");return`${d}.${m}.${y}`};
const regelDerKlasse=kl=>{const r=(lDaten?.regeln||{})[kl];return regelOk(r)?{...r,stationen:r.stationen||{}}:{...STANDARD_REGEL,stationen:{}}};
const gruppenDerKlasse=kl=>[...new Set(STUNDENPLAN.filter(x=>x.klasse===kl&&x.gruppe).map(x=>x.gruppe))].sort();
function stationenStand(kl){const r=regelDerKlasse(kl),heute=isoTag(new Date()),ab=r.modus==="woche"?stAb(r.start):[],gr=gruppenDerKlasse(kl);
  return PFAD().map((st,i)=>{const auto=inWoche(r,i),spaeter=!!ab[i]&&ab[i]>heute,d=ab[i]?datumDE(ab[i]).slice(0,6):"";
    const wirk=v=>v===undefined?auto:v===false?false:v==="frueh"?(spaeter||auto):true;
    const teile=(gr.length?gr:[0]).map(g=>{const v=schalterFuer(r.stationen,st.id,g);return{g,v,offen:wirk(v),hand:v!==undefined&&wirk(v)!==auto}});
    const hand=teile.some(t=>t.hand),eigen=Object.keys(r.stationen).some(key=>key===st.id||key.startsWith(st.id+"@"));
    const plan=auto?(r.modus==="woche"?`diese Woche dran (seit ${d})`:"offen"):spaeter?`dran ab ${d}`:`Woche ab ${d} – vorbei`;
    const wer=t=>t.g?`Gr. ${t.g}`:"Klasse";
    const info=!hand?plan:teile.filter(t=>t.hand).map(t=>`${wer(t)} ${t.offen?(spaeter?"schon offen":"wieder offen"):"geschlossen"}`).join(", ")+(spaeter?` · sonst ab ${d}`:"");
    return{st,i,auto,spaeter,teile,hand,eigen,offen:teile.some(t=>t.offen),info}})}
/* Klasse anlegen / ändern, Kinder eintragen, Hilfe, Konto: siehe src/einstieg.js */
const unterrichtText=kl=>{const z=STUNDENPLAN.filter(x=>x.klasse===kl).sort((a,b)=>a.tag-b.tag||hm(a.von)-hm(b.von));
  return z.length?z.map(x=>`${TAGNAME[x.tag].slice(0,2)} ${x.von}–${uhr(hm(x.von)+x.min)}${x.gruppe?` (Gruppe ${x.gruppe})`:""}`).join(" · "):"noch kein Unterricht eingetragen"};
/* ---------- Statistik je Teil: Welche Aufgabe ist zu schwer oder unklar? ---------- */
let statStation=null,statAlle=false;
function statistikDaten(kl,stid){const d=lDaten,st=STATIONEN.find(x=>x.id===stid);if(!st)return null;
  const kinder=d.kinder.filter(k=>statAlle||k.klasse===kl);
  const teile=st.schritte.map((sch,i)=>({i,titel:sch.titel,max:sch.punkte||0,da:0,geloest:0,pSum:0,fSum:0,skip:0}));
  let mit=0;
  kinder.forEach(k=>{const p=(d.staende[k.id]||{})[stid];if(!p||p._def&&p._def!==st)return;mit++;
    teile.forEach(t=>{const pk=p.punkte||{},f=(p.fehler||{})[t.i]||0;
      if(t.i in pk||f||(p.schritt||0)>=t.i){t.da++;t.fSum+=f}
      if(t.i in pk){t.geloest++;t.pSum+=t.max?pk[t.i]/t.max:1}
      if((p.skip||{})[t.i])t.skip++})});
  return{st,mit,teile}}
/* ---------- Lernbericht je Kind (Druckansicht → als PDF speichern) ---------- */
function lernbericht(liste){const d=lDaten,P=PFAD(),heute=new Date().toLocaleDateString("de-DE");
  const seite=k=>{const t=tierInfo(k.tier),s=d.staende[k.id]||{},name=namen[k.id]||t.name;
    const zeilen=P.map((st,i)=>{const p=s[st.id];if(!p)return`<tr class="leer"><td>${i+1}</td><td>${esc(st.titel)}</td><td colspan="5">noch nicht bearbeitet</td></tr>`;
      const b=bewertung(st,p),f=Object.values(p.fehler||{}).reduce((a,x)=>a+x,0),min=Math.round((p.aktiv||0)/60000);
      return`<tr><td>${i+1}</td><td>${esc(st.titel)}</td><td>${unfertig(p)?`bis Teil ${(p.schritt||0)+1} von ${st.schritte.length}`:"fertig"}</td><td class="c">${b.pz} %</td><td class="c"><b>${b.z||"–"}</b> ${b.note}${b.stern?" ★":""}${b.lehrer?" (L)":""}</td><td class="c">${f}</td><td class="c">${min}</td></tr>`}).join("");
    const fertig=P.filter(st=>s[st.id]&&!unfertig(s[st.id]));
    const gut=fertig.filter(st=>bewertung(st,s[st.id]).z==="+").map(st=>st.titel);
    const schwer=[];P.forEach(st=>{const p=s[st.id];if(!p)return;Object.entries(p.fehler||{}).forEach(([i,f])=>{if(f>=3&&st.schritte[i])schwer.push(`${st.titel}: „${st.schritte[i].titel}“`)})});
    const lk=(s.lernzeit||{}).karten||{},lz=Object.keys(lk).filter(n=>lk[n].am).sort();
    return`<section class="lb-seite"><header><div><h1>Lernbericht Informatik</h1><p class="lb-wer"><span class="lb-fig">${APP.bild(k.tier,34)}</span><span>${esc(name)} · Klasse ${esc(k.klasse)}${namen[k.id]?` · ${APP.tier}: ${esc(t.name)}`:""}${s.profil?.leicht?" · leichter Modus":""}</span></p></div><p class="lb-datum">Stand: ${heute}</p></header>
      <div class="lb-kacheln"><div><b>${fertig.length}</b> von ${P.length}<br>Stationen fertig</div><div><b>${P.reduce((a,st)=>a+summe(s[st.id]),0)}</b><br>Punkte gesamt</div><div><b>${Math.round(P.reduce((a,st)=>a+(s[st.id]?.aktiv||0),0)/60000)}</b><br>Minuten gearbeitet</div><div><b>${lz.length}</b><br>Lernzeit-Karten</div></div>
      <table><thead><tr><th>Nr.</th><th>Station</th><th>Stand</th><th class="c">Punkte</th><th class="c">Bewertung</th><th class="c">Fehlversuche</th><th class="c">Minuten</th></tr></thead><tbody>${zeilen}</tbody></table>
      <div class="lb-text">${gut.length?`<p><b>Besonders gut:</b> ${gut.map(esc).join(", ")}</p>`:""}${schwer.length?`<p><b>Hier gab es Schwierigkeiten:</b> ${schwer.slice(0,6).map(esc).join("; ")}</p>`:""}
        <p><b>Bemerkung der Lehrkraft:</b></p><div class="lb-linien"></div></div>
      <footer>Bewertung: + / o / − nach Punkten im Verhältnis zur bearbeiteten Menge. ★ = Mühe-Stern, (L) = von der Lehrkraft festgelegt.</footer></section>`};
  /* 07.12.2026: im selben Fenster statt Pop-up – als Homescreen-App gab es sonst keinen Weg zurück (Talib) */
  document.querySelectorAll(".lb-ueber").forEach(x=>x.remove());
  const ov=document.createElement("div");ov.className="lb-ueber";
  ov.innerHTML=`<style>.lb-ueber{font:13px/1.45 system-ui,sans-serif;color:#1f2340;margin:0}.lb-ueber .lb-seite{padding:18mm 16mm;page-break-after:always;box-sizing:border-box;max-width:210mm;margin:0 auto}.lb-ueber header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #f2643b;padding-bottom:8px;margin-bottom:12px}.lb-ueber h1{font-size:22px;margin:0}.lb-ueber header p{margin:2px 0 0}.lb-ueber .lb-datum{color:#6b6880}.lb-ueber .lb-kacheln{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}.lb-ueber .lb-kacheln div{background:#f6f3ff;border-radius:10px;padding:8px;text-align:center;font-size:12px}.lb-ueber .lb-kacheln b{font-size:20px}.lb-ueber table{width:100%;border-collapse:collapse}.lb-ueber th,.lb-ueber td{border-bottom:1px solid #e3e7ef;padding:4px 6px;text-align:left}.lb-ueber th{background:#f1f3f8;font-size:12px}.lb-ueber .c{text-align:center}.lb-ueber tr.leer td{color:#9aa0b4}.lb-ueber .lb-text{margin-top:12px}.lb-ueber .lb-linien{height:70px;background:repeating-linear-gradient(transparent 0 22px,#c9ceda 22px 23px)}.lb-ueber footer{margin-top:12px;font-size:11px;color:#6b6880}.lb-ueber .knopf{position:fixed;right:16px;top:16px;padding:10px 16px;border:0;border-radius:10px;background:#f2643b;color:#fff;font:600 14px system-ui;cursor:pointer}
    .lb-ueber{position:fixed;inset:0;z-index:9000;overflow:auto;background:#fff;-webkit-overflow-scrolling:touch}
    .lb-ueber .lb-wer{display:flex;align-items:center;gap:8px}.lb-ueber .lb-fig{display:inline-grid;line-height:0}
    .lb-leiste{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 16px;background:#fffffff2;border-bottom:1.5px solid #e6def3}
    .lb-ueber .lb-leiste button{font:700 15px system-ui,sans-serif!important;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 18px;border-radius:12px;font:700 15px system-ui,sans-serif;cursor:pointer;border:2px solid #1f2340;box-shadow:0 3px 0 #1f2340;background:#fff;color:#1f2340}
    .lb-leiste .lb-druck{background:#f2643b;color:#fff}
    @media print{body>*:not(.lb-ueber){display:none!important}.lb-leiste{display:none!important}.lb-ueber{position:static;overflow:visible}}
    </style><div class="lb-leiste"><button class="lb-zu" type="button">${W_IC.zurueck}Zurück</button><b style="font:700 15px system-ui">${liste.length===1?"Lernbericht":liste.length+" Lernberichte"}</b><button class="lb-druck" type="button">Drucken / als PDF</button></div>${liste.map(seite).join("")}`;
  document.body.append(ov);const zu=()=>{ov.remove();document.removeEventListener("keydown",esc_)};const esc_=e=>{if(e.key==="Escape")zu()};
  ov.querySelector(".lb-zu").onclick=zu;ov.querySelector(".lb-druck").onclick=()=>print();document.addEventListener("keydown",esc_);
  document.querySelectorAll("dialog[open]").forEach(d=>{try{d.close()}catch(e){}})}

async function lAktion(f){try{await f();await lehrerLaden()}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}}

/* Kärtchen als echte PDF-Datei (A4 hoch, 10 Kärtchen pro Seite, Schnittlinien). Jede Gruppe beginnt auf einer neuen Seite.
   Wird direkt heruntergeladen; öffnen und ganz normal drucken (100 %, „Tatsächliche Größe“). */
function jsPdfLaden(){return window.jspdf?Promise.resolve():new Promise((ok,nein)=>{const s=document.createElement("script");s.src=WURZEL+"vendor/jspdf.js?v="+VERSION;s.onload=ok;s.onerror=()=>nein(new Error("PDF-Baustein lädt nicht"));document.head.append(s)})}
function emojiBild(e){try{const c=document.createElement("canvas");c.width=c.height=160;const x=c.getContext("2d");
  x.textAlign="center";x.textBaseline="middle";x.font='120px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.fillText(e,80,88);
  const d=x.getImageData(0,0,160,160).data;let n=0;for(let i=3;i<d.length;i+=40)if(d[i])n++;return n>20?c.toDataURL("image/png"):null}catch(err){return null}}
/* Text ins PDF. Die Standardschrift kennt nur westeuropäische Zeichen; Namen wie „Işıl“ oder „Doğa“ kommen deshalb als Bild hinein. */
function pdfText(doc,text,x,y,pt,fett){
  if(!/[^\x20-\xff]/.test(text)){doc.setFont("helvetica",fett?"bold":"normal");doc.setFontSize(pt);doc.text(text,x,y);return}
  const K=10,mm=pt*.3528,c=document.createElement("canvas"),g=c.getContext("2d"),f=`${fett?"bold ":""}${mm*K}px Arial,Helvetica,"Liberation Sans",sans-serif`;
  g.font=f;c.width=Math.ceil(g.measureText(text).width)+4;c.height=Math.ceil(mm*K*1.4);g.font=f;g.fillStyle="#000";g.textBaseline="alphabetic";g.fillText(text,0,mm*K);
  doc.addImage(c.toDataURL("image/png"),"PNG",x,y-mm,c.width/K,c.height/K)}
/* Gezeichnetes Tier als Bild (gleich wie auf dem Bildschirm); geht das nicht, das Emoji */
function tierBildPng(name,emoji){return new Promise(ok=>{const s=typeof figurBild==="function"&&figurBild(name,320);if(!s||!/^\s*<svg/.test(s))return ok(emojiBild(emoji));
  /* über den HTML-Leser: der verzeiht doppelte Angaben, ein <img> mit SVG nicht */
  const t=document.createElement("div");t.innerHTML=s;const svg=new XMLSerializer().serializeToString(t.firstElementChild),i=new Image();
  i.onload=()=>{try{const c=document.createElement("canvas");c.width=c.height=320;c.getContext("2d").drawImage(i,0,0,320,320);ok(c.toDataURL("image/png"))}catch(e){ok(emojiBild(emoji))}};
  i.onerror=()=>ok(emojiBild(emoji));i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)})}
async function kaertchenPdf(kl,kinder){
  try{await jsPdfLaden()}catch(e){return toast("Hat nicht geklappt: "+e.message)}
  const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"});
  const RAND=10,SP=2,ZE=5,B=(210-2*RAND)/SP,H=(297-2*RAND)/ZE;
  const gruppen=[1,2,0].map(g=>kinder.filter(k=>gruppeVon(k).g===g).sort((a,b)=>(namen[a.id]||"~").localeCompare(namen[b.id]||"~","de"))).map((ks,i)=>({g:[1,2,0][i],ks})).filter(x=>x.ks.length);
  const bilder={};let seite=0;for(const k of kinder)bilder[tierInfo(k.tier).emoji]=await tierBildPng(k.tier,tierInfo(k.tier).emoji);
  const linien=()=>{doc.setDrawColor(150);doc.setLineWidth(.2);doc.setLineDashPattern([2,1.5],0);
    for(let i=0;i<=SP;i++)doc.line(RAND+i*B,RAND,RAND+i*B,297-RAND);for(let j=0;j<=ZE;j++)doc.line(RAND,RAND+j*H,210-RAND,RAND+j*H);doc.setLineDashPattern([],0)};
  gruppen.forEach(({g,ks})=>{for(let i=0;i<ks.length;i++){const pos=i%(SP*ZE);
    if(pos===0){if(seite++)doc.addPage();linien()}
    const k=ks[i],t=tierInfo(k.tier),x=RAND+(pos%SP)*B,y=RAND+Math.floor(pos/SP)*H,P=6;
    doc.setTextColor(90);doc.setFont("helvetica","normal");doc.setFontSize(9);
    doc.text("Informatik 5",x+P,y+P+2);doc.text(`Klasse ${k.klasse} · ${g?gruppenText(k.klasse,g):""}`,x+B-P,y+P+2,{align:"right"});
    doc.setTextColor(0);pdfText(doc,namen[k.id]||" ",x+P,y+P+10,15,true);
    const bx=bilder[t.emoji]?20:0;if(bx)doc.addImage(bilder[t.emoji],"PNG",x+P,y+20,18,18);
    doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(90);doc.text("Dein Tier",x+P+bx+2,y+26);
    doc.setTextColor(0);doc.setFont("helvetica","bold");doc.setFontSize(24);doc.text(t.name,x+P+bx+2,y+35);
    doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(60);
    doc.text(`So geht's: Lesezeichen "Informatik 5"  >  ${k.klasse}  >  ${t.name}`,x+P,y+H-P)}});
  doc.save(`Informatik5-Kaertchen-${kl}.pdf`);lsSet("if5-kaertchen-"+kl,kinder.length);toast("PDF ist heruntergeladen. Öffnen und drucken.")}

/* ---------- Bausteine für Stationen ---------- */

/* Pixel-Raster: w×h Kästchen, Werte = Index in palette. Malen mit Maus, Finger oder Stift (auch Ziehen). */
function pixelRaster({w,h,werte,palette,malbar=false,farbe=()=>1,klein=false,onAenderung}){
  const el=document.createElement("div");el.className="px"+(malbar?" malbar":"")+(klein?" klein":"");
  el.style.gridTemplateColumns=`repeat(${w},1fr)`;el.style.aspectRatio=`${w}/${h}`;
  if(h<w)el.style.maxWidth=`${Math.round(340*Math.max(h/w,.5))*w/h}px`;
  const v=werte?werte.slice():Array(w*h).fill(0);
  const zellen=v.map((x,k)=>{const c=document.createElement("i");c.style.background=palette[x];c.dataset.k=k;el.append(c);return c});
  const setze=(k,x)=>{if(v[k]===x)return;v[k]=x;zellen[k].style.background=palette[x];zellen[k].classList.remove("falsch");onAenderung&&onAenderung(v)};
  if(malbar){let mal=null;
    const ziel=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.parentNode===el?+t.dataset.k:null};
    el.addEventListener("pointerdown",e=>{const k=ziel(e);if(k==null)return;e.preventDefault();el.setPointerCapture(e.pointerId);
      const f=farbe();mal=v[k]===f?0:f;setze(k,mal)});
    el.addEventListener("pointermove",e=>{if(mal==null)return;const k=ziel(e);if(k!=null)setze(k,mal)});
    const ende=()=>{mal=null};el.addEventListener("pointerup",ende);el.addEventListener("pointercancel",ende);
  }
  return{el,werte:v,setzeAlle(a){a.forEach((x,k)=>setze(k,x))},markiere(falsch){zellen.forEach((c,k)=>c.classList.toggle("falsch",falsch.includes(k)))}};
}

/* Aha-Frage: kurze Frage mit 3 leichten Antworten. Nach der richtigen Antwort erklärt ein „Aha!“-Kasten den Sinn.
   frage("Titel","Frage?",["richtig","falsch"],"Erklärung",punkte,bildHTML)  – die erste Antwort ist die richtige, angezeigt wird gemischt.
   Für Klasse 5: kurze Frage, 2 Antworten mit Emoji, eine davon offensichtlich falsch. */
function frage(titel,text,antworten,aha,punkte=5,bild=""){return{titel,punkte,zeige(el,ctx){
  const reihe=ctx.daten.reihe||(ctx.daten.reihe=antworten.map((_,k)=>k).sort(()=>Math.random()-.5));ctx.speichern();
  el.innerHTML=`<p class="frage">${text}</p>${bild}<div class="antworten">${reihe.map(k=>`<button class="antwort" data-k="${k}">${esc(antworten[k])}</button>`).join("")}</div><div id="aha"></div>`;
  const zeigeAha=()=>{el.querySelector("#aha").innerHTML=`<div class="aha"><b>💡 Aha!</b> ${aha}</div>`;
    el.querySelectorAll(".antwort").forEach(b=>{b.disabled=true;if(b.dataset.k==="0")b.classList.add("richtig")})};
  ctx.pruefer=()=>{toast("Tippe zuerst auf eine Antwort.");return false};
  ctx.loesung=()=>{const b=el.querySelector('.antwort[data-k="0"]');b.classList.add("richtig");el.querySelector("#aha").innerHTML=`<div class="aha"><b>💡 Aha!</b> ${aha}</div>`};
  if(ctx.geloest)return zeigeAha();
  el.querySelectorAll(".antwort").forEach(b=>b.onclick=()=>{
    if(b.dataset.k==="0"){zeigeAha();ctx.geschafft(punkte)}
    else{ctx.fehler();b.classList.add("falsch");b.disabled=true;toast("Nicht ganz – versuch es noch mal!")}});
}}}

/* Farbauswahl für Pixel-Raster */
function farbLeiste(palette,nm,start=1,ohneWeiss=false,mitZahlen=true){
  const el=document.createElement("div");el.className="pal";let wahl=start;
  palette.forEach((f,k)=>{if(ohneWeiss&&k===0)return;const b=document.createElement("button");b.type="button";b.style.setProperty("--c",f);
    const rad=k===0;b.setAttribute("aria-label",rad?"Radierer":nm[k]);b.title=rad?"Radierer (macht weiß)":nm[k];
    b.innerHTML=rad?`<span class="rad">🧽</span>`:mitZahlen?`<span>${k}</span>`:"";b.className=(k===wahl?"an":"")+(rad?" radierer":"");
    b.onclick=()=>{wahl=k;el.querySelectorAll("button").forEach(x=>x.classList.remove("an"));b.classList.add("an")};el.append(b)});
  return{el,farbe:()=>wahl};
}

/* =====================================================================
   Gemeinsame Bausteine für alle Stationen.
   Jeder Baustein ist ein Teil (Schritt): {titel, punkte, merke, zeige(el, ctx)}.
   Er setzt ctx.pruefer (true = richtig, wird von „Weiter“ aufgerufen) und ctx.loesung (Lehrer-Vorschau).
   Rückmeldungen erscheinen im Kasten .mld unter der Aufgabe.
   ===================================================================== */
const mischen=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const mischenAnders=a=>{if(a.length<2)return a.slice();let b;do{b=mischen(a)}while(b.every((x,i)=>x===a[i]));return b};
const MLD=`<div class="mld"></div>`;
function meldung(el,ok,html){const m=el.querySelector(".mld");if(!m)return;m.className="mld msg "+(ok===null?"info":ok?"ok":"no");m.innerHTML=html;m.scrollIntoView({block:"nearest",behavior:"smooth"})}
function schonGeloest(el){meldung(el,true,"Schon gelöst. Tippe auf „Weiter“.")}
/* Einheitliche Bewertung: leer → Hinweis ohne Abzug; Fehler → 2 Punkte Abzug (nur einmal pro gleichem Stand); ab 2. Versuch Fehler markieren */
function bewerte(ctx,el,{leer,leerText,fehler,stand,punkte,okText,markiere}){
  if(leer){meldung(el,false,leerText||"Mach zuerst die Aufgabe, dann tippe auf „Weiter“.");return false}
  if(!fehler){meldung(el,true,okText||"Richtig!");ctx.geschafft(punkte);return true}
  const d=ctx.daten;
  if(stand!==d.letzterFehler){ctx.fehler();d.letzterFehler=stand;d.versuche=(d.versuche||0)+1;ctx.speichern()}
  let t=fehler===1?"Fast! Noch <b>1 Fehler</b>.":`Noch <b>${fehler} Fehler</b>.`;
  if(stand===d.letzterFehler&&d.versuche&&markiere&&d.versuche>=2){markiere();t+=" Die falschen sind jetzt <b style='color:var(--bad)'>rot</b> markiert."}
  else t+=" Schau noch mal genau hin.";
  meldung(el,false,t);return false;
}

/* ---------- Eigene Symbole (Strichzeichnungen in Textfarbe): ruhiger als Emojis, drucken in Schwarz-Weiß ---------- */
const SVG=(inh,px=28)=>`<svg class="ic" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inh}</svg>`;
const IC={ordner:'<path d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5h15A1.5 1.5 0 0 0 21 18V9a1.5 1.5 0 0 0-1.5-1.5H12L10 5H4.5A1.5 1.5 0 0 0 3 6.5z"/>',
  blatt:'<path d="M6 2.5h8l4.5 4.5v13.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1z"/><path d="M14 2.5V7h4.5"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',pc:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20h7M12 16v4"/>',
  stick:'<rect x="8" y="9" width="8" height="12" rx="1.5"/><path d="M10 9V3.5h4V9"/>',korb:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13.5h10L18 7M10 11v6M14 11v6"/>',
  lupe:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',telefon:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  stecker:'<path d="M9 2.5v5M15 2.5v5M6.5 7.5h11v4a5.5 5.5 0 0 1-11 0zM12 17v4.5"/>',platte:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3.2"/><path d="M16.5 16.5h.01"/>',
  chip:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3"/>',schloss:'<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'};
const GL={bild:'<path d="M8 18l3-4 2 2.5 1.2-1.2L16 18z"/><circle cx="9.7" cy="11.5" r=".8"/>',video:'<path d="M10 11.5v6l5-3z"/>',musik:'<path d="M11 17.5v-6l4-1v6"/><circle cx="9.8" cy="17.5" r="1.2"/><circle cx="13.8" cy="16.5" r="1.2"/>',
  text:'<path d="M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4"/>',prog:'<circle cx="12" cy="14.5" r="2.6"/><path d="M12 10.4v1.5M12 17.1v1.5"/>'};
const dateiArt=n=>/\.(jpe?g|png)\b/i.test(n)?"bild":/\.mp4\b/i.test(n)?"video":/\.mp3\b/i.test(n)?"musik":/\.exe\b/i.test(n)?"prog":"text";
const dico=(name,px=28)=>SVG(IC.blatt+GL[dateiArt(name)],px);
const sym=(n,px=28)=>SVG(IC[n],px);
/* Nachricht einer Figur (Rahmengeschichte): Pixelbild + ruhige Sprechblase */
const nachricht=(wer,bild,t)=>`<div class="figur"><span class="nb">${pix(bild,34)}</span><div><span class="nv">${wer}</span><p>${t}</p></div></div>`;
const kopfText=t=>t?`<div class="regel">${t}</div>`:"";

/* ---------- Sortieren: Karten in Kästen verteilen (antippen oder ziehen) ----------
   sortieren({titel,punkte,merke,text,toepfe:[["id","Name","🙂"]],karten:[["Text","🙂","zielId"]],warum:"Erklärung nach dem Lösen"}) */
function sortieren({titel,punkte=10,merke,text,toepfe,karten,warum,breit,art="Sortieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.wo=d.wo||{};if(!d.reihe){d.reihe=mischen(karten.map((_,i)=>i));ctx.speichern()}
  let wahl=null,falsch=new Set();
  const karte=i=>{const [t,ico]=karten[i];return`<button class="karte${wahl===i?" an":""}${falsch.has(i)?" falsch":""}" data-i="${i}" draggable="true">${ico?`<span class="kico">${ico}</span>`:""}<span>${t}</span></button>`};
  const zeichne=()=>{
    const frei=d.reihe.filter(i=>d.wo[i]==null);
    el.innerHTML=kopfText(text)+`
      <p class="eyebrow" style="margin-top:12px">${frei.length?`Tippe eine Karte an, dann den passenden Kasten · noch ${frei.length}`:"Alle verteilt! Tippe auf „Weiter“."}</p>
      <div class="sortier"><div class="karten">${frei.map(karte).join("")}</div>
      <div class="toepfe${breit?" breit":""}" style="--n:${toepfe.length}">${toepfe.map(([id,name,ico])=>`<div class="topf${wahl!=null?" bereit":""}" data-t="${id}"><div class="topf-kopf">${ico?`<span>${ico}</span>`:""}${name}</div><div class="topf-inhalt">${d.reihe.filter(i=>d.wo[i]===id).map(karte).join("")}</div></div>`).join("")}</div></div>${MLD}`;
    el.querySelectorAll(".karte").forEach(b=>{const i=+b.dataset.i;
      b.onclick=e=>{e.stopPropagation();if(d.wo[i]!=null){delete d.wo[i];falsch.delete(i);wahl=i;ctx.speichern()}else wahl=wahl===i?null:i;zeichne()};
      b.ondragstart=e=>{wahl=i;e.dataTransfer.setData("text/plain",String(i))}});
    el.querySelectorAll(".topf").forEach(t=>{
      const legen=()=>{if(wahl==null)return toast("Tippe zuerst oben eine Karte an.");d.wo[wahl]=t.dataset.t;falsch.delete(wahl);wahl=null;ctx.speichern();zeichne()};
      t.onclick=legen;t.ondragover=e=>e.preventDefault();t.ondrop=e=>{e.preventDefault();legen()}});
  };
  zeichne();
  ctx.pruefer=()=>{const fs=karten.map((k,i)=>i).filter(i=>d.wo[i]!==karten[i][2]);
    return bewerte(ctx,el,{leer:karten.some((k,i)=>d.wo[i]==null),leerText:"Verteile zuerst alle Karten.",fehler:fs.length,stand:JSON.stringify(d.wo),punkte,
      okText:`Richtig! Alles passt.${warum?`<div class="aha" style="margin-top:10px"><b>💡</b> ${warum}</div>`:""}`,markiere:()=>{falsch=new Set(fs);zeichne()}})};
  ctx.loesung=()=>{karten.forEach((k,i)=>d.wo[i]=k[2]);wahl=null;falsch.clear();zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Reihenfolge: Schritte in die richtige Reihenfolge bringen ----------
   reihenfolge({titel,punkte,merke,text,schritte:["erst","dann",…]})  (in richtiger Reihenfolge angeben) */
function reihenfolge({titel,punkte=10,merke,text,schritte,art="Reihenfolge"}){return{titel,punkte,merke,art,zeige(el,ctx){
  /* Schritt für Schritt: Das Kind wählt immer nur den NÄCHSTEN Schritt und erfährt sofort, ob er stimmt.
     (Früher: erst alles einordnen, dann prüfen – das war für viele zu schwer.) */
  const d=ctx.daten;if(!d.reihe||d.reihe.length!==schritte.length){d.reihe=mischenAnders(schritte.map((_,i)=>i));d.gew=[];ctx.speichern()}
  let fehlHier=0;   // Fehler am aktuellen Platz – ab 2 leuchtet der richtige Schritt (seit 02.12.2026)
  d.gew=(d.gew||[]).filter((x,k)=>x===k);   // nur der richtige Anfang zählt (auch bei alten Ständen)
  const n=schritte.length,WORT=["Erstes","Zweites","Drittes","Viertes","Fünftes","Sechstes","Siebtes","Achtes"];
  let falsch=-1;
  const zeichne=()=>{
    const k=d.gew.length,fertig=k>=n,frei=d.reihe.filter(i=>!d.gew.includes(i));
    const tipp=fertig?`<span class="pschritt">✓</span> Alle Schritte stehen in der richtigen Reihenfolge. Tippe unten auf „Weiter“.`
      :`<span class="pschritt">${k+1}</span> Was kommt als <b>${WORT[k]||(k+1)+"."}</b>? Klick den Schritt links an.`;
    el.innerHTML=kopfText(text)+`<p class="paar-tipp">${tipp}</p>
      <div class="paar"><div><p class="eyebrow">Diese Schritte fehlen noch</p><div class="karten spalte">${frei.map(i=>`<button class="karte${falsch===i?" falsch":""}${fehlHier>=2&&i===k?" tipp-leucht":""}" data-f="${i}">${schritte[i]}</button>`).join("")||`<p class="muted">Alle eingeordnet.</p>`}</div></div>
      <div><p class="eyebrow">Die richtige Reihenfolge</p><ol class="reihe fest">${schritte.map((_,q)=>q<k?`<li class="ok">${schritte[q]}</li>`:`<li class="leer${q===k?" dran":""}">${q===k?"Hier kommt der nächste Schritt hin":"…"}</li>`).join("")}</ol></div></div>${MLD}`;
    el.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const i=+b.dataset.f;
      if(i===d.gew.length){d.gew.push(i);falsch=-1;fehlHier=0;ctx.speichern();zeichne();
        if(d.gew.length>=n){meldung(el,true,"Richtig. Die Reihenfolge stimmt.");ctx.geschafft(punkte)}
        else meldung(el,true,"Richtig! Und was kommt danach?")}
      else{falsch=i;fehlHier++;ctx.fehler();zeichne();
        meldung(el,false,i<d.gew.length?"Der Schritt ist schon eingeordnet.":"Das kommt erst <b>später</b>. Überleg: Was muss man <b>vorher</b> machen?")}});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.gew.length>=n){ctx.geschafft(punkte);return true}meldung(el,false,"Ordne zuerst alle Schritte ein. Klick links den nächsten Schritt an.");return false};
  ctx.loesung=()=>{d.gew=schritte.map((_,i)=>i);zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Tempo-Runde: einen kurzen Satz auf Zeit tippen (Stoppuhr, eigener Rekord) ----------
   tippTempo({titel,punkte,text,satz}) – volle Punkte fürs Schaffen; die Zeit ist nur Ansporn */
function tippTempo({titel,punkte=10,merke,text,satz,art="Tippen"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;let p=0,f=0,start=0,ende=0,timer=null,neuRekord=false;
  const mmss=ms=>{const t=Math.floor(ms/1000);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};
  const uhr=()=>{const u=el.querySelector(".tempo-uhr");if(u)u.textContent="⏱ "+mmss(start?(ende||Date.now())-start:0)};
  const zeichne=blitz=>{
    const fertig=!!ende;
    el.innerHTML=kopfText(text)+`
      <div class="tempo-kopf"><span class="tempo-uhr">⏱ 0:00</span><span>${d.best?`Dein Rekord: <b>${mmss(d.best)}</b>`:"Noch kein Rekord"}</span></div>
      <div class="tippzeile${blitz?" blitz":""}">${[...satz].map((x,i)=>`<span class="${i<p?"ok":i===p&&!fertig?"jetzt":""}">${x===" "?"␣":esc(x)}</span>`).join("")}</div>
      ${fertig?`<div class="msg ok">${neuRekord?"<b>Neuer Rekord!</b> ":""}Geschafft in <b>${Math.round((ende-start)/1000)} Sekunden</b>. Das sind ${Math.round(satz.length/((ende-start)/60000))} Anschläge pro Minute. Tippfehler: ${f}.</div>
        <button class="btn ghost" id="tnoch" style="margin-top:10px">Noch einmal: Rekord knacken</button>`
        :`<p class="muted small">Einfach lostippen. Die Uhr startet mit dem ersten Buchstaben.</p>`}${MLD}`;
    uhr();
    const b=el.querySelector("#tnoch");if(b)b.onclick=()=>{p=0;f=0;start=0;ende=0;neuRekord=false;zeichne()};
  };
  const taste=e=>{   /* ⇪ an zählt wie aus (tasteOhneCaps, 09.12.2026) */
    if(ende||e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1)return;
    if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
    e.preventDefault();
    if(!start){start=Date.now();timer=setInterval(uhr,250)}
    if(tasteOhneCaps(e)===satz[p]){p++;
      if(p>=satz.length){ende=Date.now();clearInterval(timer);const t=ende-start;
        neuRekord=!!d.best&&t<d.best;if(!d.best||t<d.best)d.best=t;d.runden=(d.runden||0)+1;ctx.speichern();ctx.geschafft(punkte)}
      zeichne()}
    else{f++;zeichne(true)}
  };
  document.addEventListener("keydown",taste);ctx.beimVerlassen(()=>{document.removeEventListener("keydown",taste);clearInterval(timer)});
  zeichne();
  ctx.pruefer=()=>{if(d.best){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe zuerst den Satz einmal ganz ab.");return false};
  ctx.loesung=()=>{d.best=d.best||20000;p=satz.length;start=Date.now()-20000;ende=Date.now();zeichne()};
}}}

/* ---------- Vorlage: ein Satz oder Text, den das Kind bearbeiten soll – bewusst NICHT fett, damit Fettdruck in der Aufgabe wertvoll bleibt ---------- */
const vorlage=(t,label="So steht es da")=>`<div class="vorlage"><span class="vl">${label}</span><p>${t}</p></div>`;

/* ---------- Lückentext mit Wortkasten (Merk-Check am Ende einer Station) ----------
   luecken({titel,punkte,text,saetze:["Die {Maus} ist ein {Eingabegerät}."],extra:["Drucker"]})
   Wort antippen → es springt in die nächste freie Lücke. Lücke antippen → Wort geht zurück. */
function luecken({titel,punkte=15,merke,text,saetze,extra=[],art="Merk-Check"}){return{titel,punkte,merke,art,zeige(el,ctx){
  /* Seit 02.12.2026 viel leichter: immer nur EIN Satz mit EINER Lücke und drei Wörtern zur Auswahl.
     Richtig → Wort springt in die Lücke, nächster Satz. Falsch → Wort wackelt, kostet wie überall einen Versuch.
     (Vorher: alle Sätze und ein großer Wortkasten auf einmal – zu viel Text und zu schwer.) */
  const d=ctx.daten;const teile=[],soll=[];
  saetze.forEach(z=>{const t=[];z.split(/(\{[^}]+\})/).forEach(x=>{if(/^\{.*\}$/.test(x)){t.push(soll.length);soll.push(x.slice(1,-1))}else if(x)t.push(x)});teile.push(t)});
  const woerter=[...soll,...extra];
  if(!d.reihe||d.reihe.length!==woerter.length){d.reihe=mischen(woerter.map((_,i)=>i));d.f={};ctx.speichern()}
  d.f=d.f||{};Object.keys(d.f).forEach(g=>{if(woerter[d.f[g]]!==soll[g])delete d.f[g]});   // alte Stände: nur richtige Wörter behalten
  d.wahl=d.wahl||{};let falsch=-1;
  const satzVon=g=>teile.findIndex(t=>t.includes(g));
  const offen=()=>soll.map((_,g)=>g).filter(g=>d.f[g]==null);
  /* drei Wörter: das richtige und zwei andere, pro Lücke einmal gemischt und gespeichert */
  const auswahl=g=>{if(!d.wahl[g]){const andere=mischen(woerter.map((_,i)=>i).filter(i=>woerter[i]!==soll[g]));d.wahl[g]=mischen([g,...andere.slice(0,2)]);ctx.speichern()}return d.wahl[g]};
  const zeig=(t,dran)=>t.map(x=>typeof x==="number"?(d.f[x]!=null?`<b class="lk-ok">${esc(woerter[d.f[x]])}</b>`:x===dran?`<span class="lk-hier">?</span>`:`<span class="lk-hier leer">…</span>`):esc(x)).join("");
  const zeichne=()=>{
    const o=offen(),n=soll.length,g=o[0];
    if(g==null){el.innerHTML=kopfText(text||"")+`<ol class="lk-fertig">${teile.map(t=>`<li>${zeig(t,-1)}</li>`).join("")}</ol>${MLD}`;return}
    const t=teile[satzVon(g)];
    el.innerHTML=kopfText(text||"")+`<p class="eyebrow">Satz ${n-o.length+1} von ${n}</p>
      <p class="lk-satz">${zeig(t,g)}</p>
      <p class="lk-frage">Welches Wort passt?</p>
      <div class="lk-wahl">${auswahl(g).map(i=>`<button class="karte lk-wort${falsch===i?" falsch":""}" data-w="${i}" ${falsch===i?"disabled":""}>${esc(woerter[i])}</button>`).join("")}</div>
      ${n-o.length?`<ol class="lk-fertig">${soll.map((_,k)=>k).filter(k=>d.f[k]!=null).map(k=>satzVon(k)).filter((v,i,a)=>a.indexOf(v)===i).map(si=>`<li>${zeig(teile[si],-1)}</li>`).join("")}</ol>`:""}${MLD}`;
    el.querySelectorAll("[data-w]").forEach(k=>k.onclick=()=>{const i=+k.dataset.w;
      if(woerter[i]===soll[g]){d.f[g]=i;falsch=-1;ctx.speichern();zeichne();
        if(!offen().length){meldung(el,true,"Richtig. Alle Sätze sind fertig.");ctx.geschafft(punkte)}else meldung(el,true,"Richtig!")}
      else{falsch=i;ctx.fehler();zeichne();meldung(el,false,"Das passt nicht. Lies den Satz noch einmal.")}});
  };
  zeichne();
  ctx.pruefer=()=>{if(!offen().length){ctx.geschafft(punkte);return true}meldung(el,false,"Wähle zuerst das passende Wort.");return false};
  ctx.loesung=()=>{soll.forEach((w,g)=>{d.f[g]=woerter.indexOf(w)});zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Die geheime Maschine: EVA zum Ausprobieren ----------
   maschine({titel,punkte,text,runden:[{f:x=>x*2,regel:"mal 2",falsch:["plus 2","plus 4"]}]})
   Das Kind gibt Zahlen ein, sieht die Ausgabe und findet heraus, was die Verarbeitung macht. */
function maschine({titel,punkte=15,merke,text,runden,wort,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.v=d.v||[];
  const zeichne=()=>{
    if(d.r>=runden.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${runden.length} Maschinen durchschaut. Tippe auf „Weiter“.</div>`;return}
    const R=runden[d.r];if(!d.opt||d.opt.length!==R.falsch.length+1){d.opt=mischen([R.regel,...R.falsch])}
    const genug=d.v.length>=3,was=wort?"Wort":"Zahl",was3=wort?"3 verschiedene Wörter":"3 verschiedene Zahlen",nr=Math.min(d.v.length+1,3);
    const spalten=[...d.v,...Array(Math.max(0,3-d.v.length)).fill(null)];
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Maschine ${d.r+1} von ${runden.length}</p>
      <p class="frage schritt-t"><span class="schritt-n">1</span><span>Tippe nacheinander <b>${was3}</b> ein. Drück nach ${wort?"jedem Wort":"jeder Zahl"} auf <b>Los</b>.</span></p>
      <div class="eva-m"><div class="eva-k"><span>Eingabe</span><input type="text" ${wort?'maxlength="12" autocapitalize="off" spellcheck="false"':'inputmode="numeric" maxlength="3"'} placeholder="${was}" autocomplete="off" id="mz"></div>
        <i>→</i><div class="eva-k mitte"><span>Verarbeitung</span><b class="zahnrad">${sym("chip",34)}</b></div><i>→</i>
        <div class="eva-k"><span>Ausgabe</span><b id="ma">${d.v.length?R.f(d.v[d.v.length-1]):"…"}</b></div>
        <button class="btn" id="ml">Los</button></div>
      <table class="liste eva-t"><thead><tr><th>Eingabe</th>${spalten.map((x,i)=>x===null?`<td class="leer">${was} ${i+1}</td>`:`<td>${x}</td>`).join("")}</tr></thead><tbody><tr><th>Ausgabe</th>${spalten.map(x=>x===null?`<td class="leer">?</td>`:`<td><b>${R.f(x)}</b></td>`).join("")}</tr></tbody></table>
      <p class="frage schritt-t${genug?"":" aus"}" style="margin-top:16px"><span class="schritt-n">2</span><span>Was macht die Maschine mit ${wort?"dem Wort":"der Zahl"}?</span></p>
      ${genug?`<div class="karten">${d.opt.map((o,i)=>`<button class="karte" data-o="${i}">${wort?"Sie":"Sie rechnet"} <b>${o}</b></button>`).join("")}</div>`
        :`<p class="muted">Noch <b>${3-d.v.length}</b> ${3-d.v.length===1?(wort?"Wort":"Zahl"):(wort?"Wörter":"Zahlen")} eintippen, dann geht es hier weiter.</p>`}${MLD}`;
    const inp=el.querySelector("#mz"),los=()=>{const x=wort?inp.value.trim():parseInt(inp.value,10);
      if(wort?!/^[a-zäöüßA-ZÄÖÜ]{2,12}$/.test(x):(isNaN(x)||x<0||x>999)){meldung(el,false,wort?"Tippe ein Wort ins Feld <b>Eingabe</b>. Nur Buchstaben.":"Tippe eine Zahl von 0 bis 999 ins Feld <b>Eingabe</b>.");inp.focus();return}
      if(d.v.includes(x)&&d.v.length<3){inp.value="";meldung(el,false,`<b>${esc(String(x))}</b> hattest du schon. Nimm ${wort?"ein anderes Wort":"eine andere Zahl"}.`);inp.focus();return}
      if(!d.v.includes(x))d.v.push(x);else{d.v=d.v.filter(y=>y!==x);d.v.push(x)}
      if(d.v.length>8)d.v.shift();ctx.speichern();zeichne();
      if(d.v.length<3)meldung(el,true,`Gut! Jetzt ${wort?"Wort":"Zahl"} ${d.v.length+1}: Tippe ${wort?"ein anderes Wort":"eine andere Zahl"} ein.`);
      else if(d.v.length===3)meldung(el,true,"Super, 3 geschafft! Schau in die Tabelle und wähle bei Schritt 2.");
      el.querySelector("#mz").focus()};
    el.querySelector("#ml").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();los()}};
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
      if(d.opt[+b.dataset.o]===R.regel){d.r++;d.v=[];d.opt=null;ctx.speichern();zeichne();
        if(d.r>=runden.length)ctx.geschafft(punkte);else meldung(el,true,`Richtig: Die Maschine ${wort?"":"rechnete "}<b>${R.regel}</b>. Hier kommt die nächste.`)}
      else{ctx.fehler();b.classList.add("falsch");meldung(el,false,wort?"Das passt nicht zu allen Wörtern. Schau in die Tabelle und probier noch ein Wort aus.":"Das passt nicht zu allen Zahlen. Schau in die Tabelle und probier noch eine Zahl aus.")}});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.r>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Finde zuerst bei allen Maschinen heraus, was sie rechnen.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}


/* ---------- Was bin ich? Rätsel mit Hinweisen, die man nach und nach aufdeckt (auf dunkler Tafel) ----------
   raetsel({titel,punkte,text,runden:[{hinweise:["…","…","…"],antwort:["Maus"]}]})  Mehr Hinweise kosten nichts, nur falsche Antworten. */
function raetsel({titel,punkte=10,merke,text,runden,wahl=[],art="Rätsel"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.h=d.h||1;
  const norm=v=>String(v||"").trim().toLowerCase().replace(/^(der|die|das|eine?)\s+/,"").replace(/[\s+-]+/g,"");
  const woerter=[...runden.map(r=>r.antwort[0]),...wahl].sort((a,b)=>a.localeCompare(b,"de"));
  const zeichne=()=>{
    if(d.r>=runden.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${runden.length} Rätsel gelöst. Tippe auf „Weiter“.</div>`;return}
    const R=runden[d.r],n=Math.min(d.h,R.hinweise.length);
    el.innerHTML=kopfText(text)+`<div class="tafel"><p class="eyebrow">Rätsel ${d.r+1} von ${runden.length}</p>
      <ol class="hinweise">${R.hinweise.slice(0,n).map(h=>`<li>${h}</li>`).join("")}</ol>
      ${n<R.hinweise.length?`<button class="btn ghost" id="mehr">Noch ein Hinweis</button>`:""}
      <div class="eing" style="margin-top:14px"><input type="text" id="ra" placeholder="Was bin ich?" autocomplete="off" spellcheck="false" maxlength="30" value="${esc(d.v||"")}"></div></div>
      <p class="muted small" style="margin:14px 0 6px">Du kannst auch ein Wort antippen. Dann auf „Weiter“.</p>
      <div class="karten">${woerter.map(w=>{const fertig=runden.slice(0,d.r).some(r=>r.antwort[0]===w);return`<button class="karte${d.v===w?" an":""}" data-w="${esc(w)}" ${fertig?"disabled style='opacity:.35;text-decoration:line-through'":""}>${esc(w)}</button>`}).join("")}</div>${MLD}`;
    el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{d.v=b.dataset.w;ctx.speichern();zeichne()});
    const m=el.querySelector("#mehr");if(m)m.onclick=()=>{d.h++;ctx.speichern();zeichne()};
    const inp=el.querySelector("#ra");inp.oninput=()=>{d.v=inp.value;ctx.speichern()};
    inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
  };
  zeichne();
  ctx.pruefer=()=>{if(d.r>=runden.length){ctx.geschafft(punkte);return true}
    const R=runden[d.r],v=norm(d.v);
    if(!v){meldung(el,false,"Schreib deine Antwort ins Feld.");return false}
    if(R.antwort.map(norm).includes(v)){const w=R.antwort[0];d.r++;d.h=1;d.v="";ctx.speichern();
      if(d.r>=runden.length){zeichne();ctx.geschafft(punkte);return true}
      zeichne();meldung(el,true,`Richtig: <b>${esc(w)}</b>. Hier kommt das nächste Rätsel.`);return false}
    if(d.falsch!==v){ctx.fehler();d.falsch=v}
    if(d.h<R.hinweise.length){d.h++;ctx.speichern();zeichne();meldung(el,false,"Noch nicht. Du bekommst einen Hinweis mehr.")}
    else{ctx.speichern();meldung(el,false,"Noch nicht. Lies alle Hinweise noch einmal. Achte auf die Schreibweise.")}
    return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ---------- Kette bauen: aus fünf Karten die drei richtigen in die Kette Eingabe → Verarbeitung → Ausgabe legen ---------- */
function evaKette({titel,punkte=15,merke,text,runden,art="Kette bauen"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;const NAME=["Eingabe","Verarbeitung","Ausgabe"];let falsch=new Set();
  const zeichne=()=>{
    if(d.r>=runden.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${runden.length} Ketten stimmen. Tippe auf „Weiter“.</div>`;return}
    const R=runden[d.r],karten=[...R.kette,...R.extra];
    if(!d.reihe||d.reihe.length!==karten.length){d.reihe=mischen(karten.map((_,i)=>i));d.s=[null,null,null]}
    const weg=new Set(d.s.filter(x=>x!=null));
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Gerät ${d.r+1} von ${runden.length}</p><p class="frage">${R.geraet}</p>
      <div class="kette">${NAME.map((n,k)=>`<button class="glied${d.s[k]!=null?" voll":""}${falsch.has(k)?" falsch":""}" data-k="${k}"><span>${n}</span><b>${d.s[k]!=null?karten[d.s[k]]:"&nbsp;"}</b></button>`).join(`<i aria-hidden="true">→</i>`)}</div>
      <p class="muted small" style="margin:12px 0 6px">Tippe eine Karte an. Sie springt in das nächste freie Feld. Zwei Karten bleiben übrig.</p>
      <div class="karten">${d.reihe.map(i=>`<button class="karte" data-i="${i}" ${weg.has(i)?"disabled style='opacity:.35'":""}>${karten[i]}</button>`).join("")}</div>${MLD}`;
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const k=d.s.indexOf(null);if(k<0)return toast("Die Kette ist voll. Tippe ein Feld an, um es zu leeren.");d.s[k]=+b.dataset.i;falsch.clear();ctx.speichern();zeichne()});
    el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{d.s[+b.dataset.k]=null;falsch.clear();ctx.speichern();zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.r>=runden.length){ctx.geschafft(punkte);return true}
    if(d.s.includes(null)){meldung(el,false,"Füll zuerst alle drei Felder der Kette.");return false}
    const fs=[0,1,2].filter(k=>d.s[k]!==k);
    if(!fs.length){d.r++;d.reihe=null;ctx.speichern();
      if(d.r>=runden.length){zeichne();ctx.geschafft(punkte);return true}
      zeichne();meldung(el,true,"Die Kette stimmt. Hier kommt das nächste Gerät.");return false}
    const st=d.s.join();if(d.falsch!==st){ctx.fehler();d.falsch=st;ctx.speichern()}
    falsch=new Set(fs);zeichne();meldung(el,false,fs.length===1?"Ein Feld stimmt noch nicht. Es ist markiert.":`${fs.length} Felder stimmen noch nicht. Sie sind markiert.`);return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ---------- Strom-Probe: schreiben, speichern oder nicht, Stecker ziehen – und sehen, was bleibt ---------- */
function stromProbe({titel,punkte=20,merke,text,missionen,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;if(d.an==null)d.an=true;d.ram=d.ram||"";d.platte=d.platte||"";
  const zeichne=()=>{
    if(d.r>=missionen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${missionen.length} Versuche gemacht. Tippe auf „Weiter“.</div>`;return}
    const M=missionen[d.r],frage=d.erledigt&&M.frage;if(frage&&!d.opt)d.opt=mischen([M.richtig,...M.falsch]);
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Versuch ${d.r+1} von ${missionen.length}</p><p class="frage">${M.auftrag}</p>
      <div class="strom"><div class="st-pc${d.an?"":" aus"}"><div class="st-kopf">${sym("pc",22)} Bildschirm <span class="muted small">zeigt, was im Arbeitsspeicher ist</span></div>
          ${d.an?`<input type="text" id="sr" maxlength="24" placeholder="Schreib hier ein Wort" autocomplete="off" spellcheck="false" value="${esc(d.ram)}" ${d.erledigt?"disabled":""}>`:`<p class="st-aus">Kein Strom.</p>`}</div>
        <div class="st-platte"><div class="st-kopf">${sym("platte",22)} Festplatte</div><p>${d.platte?`${dico("wort.txt",22)} <b>${esc(d.platte)}</b>`:`<span class="muted">leer</span>`}</p></div></div>
      ${d.erledigt?"":`<div class="kp-knoepfe">${d.an?`<button class="btn" data-a="sp">Speichern</button><button class="btn ghost" data-a="auf" ${d.platte?"":"disabled"}>Datei öffnen</button><button class="btn ghost" data-a="aus">${sym("stecker",20)} Stecker ziehen</button>`:`<button class="btn" data-a="an">Wieder einschalten</button>`}</div>`}
      ${frage?`<p class="frage" style="margin-top:18px">${M.frage}</p><div class="antworten">${d.opt.map((o,i)=>`<button class="antwort" data-o="${i}">${o}</button>`).join("")}</div>`:""}${MLD}`;
    const inp=el.querySelector("#sr");if(inp)inp.oninput=()=>{d.ram=inp.value;ctx.speichern()};
    el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a,vor={ram:d.ram.trim(),platte:d.platte};
      if(a==="sp"){if(!vor.ram)return meldung(el,false,"Schreib zuerst ein Wort.");d.platte=vor.ram}
      else if(a==="auf")d.ram=d.platte;
      else if(a==="aus"){d.an=false;d.ram=""}
      else if(a==="an")d.an=true;
      if(M.test(a,vor)){d.erledigt=!!M.frage;ctx.speichern();
        if(M.frage){zeichne();meldung(el,true,M.ok||"Geschafft. Beantworte noch die Frage.")}else naechste(M.ok||"Geschafft.")}
      else{ctx.speichern();zeichne();if(M.fast){const t=M.fast(a,vor);if(t)meldung(el,null,t)}}});
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
      if(d.opt[+b.dataset.o]===M.richtig)naechste("Richtig.");
      else{ctx.fehler();b.classList.add("falsch");b.disabled=true;meldung(el,false,"Schau noch mal oben: Wo steht dein Wort, wo nicht?")}});
  };
  const naechste=t=>{d.r++;d.erledigt=false;d.opt=null;ctx.speichern();zeichne();
    if(d.r>=missionen.length)ctx.geschafft(punkte);else meldung(el,true,t+" Hier kommt der nächste Versuch.")};
  zeichne();
  ctx.pruefer=()=>{if(d.r>=missionen.length){ctx.geschafft(punkte);return true}meldung(el,false,d.erledigt?"Beantworte zuerst die Frage.":"Mach zuerst den Versuch.");return false};
  ctx.loesung=()=>{d.r=missionen.length;zeichne()};
}}}

/* ---------- Laser-Gang: den Zeiger durch einen Gang führen, ohne den Rand zu berühren (Maus-Kontrolle; mit dem Finger: ziehen) ---------- */
function mausGang({titel,punkte=15,merke,text,gaenge,art="Ruhige Hand"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;let aktiv=false;
  const zeichne=(hinweis)=>{
    if(d.r>=gaenge.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${gaenge.length} Gänge geschafft. Tippe auf „Weiter“.</div>`;return}
    const G=gaenge[d.r];aktiv=false;
    el.innerHTML=kopfText(text)+`<div class="tafel gang"><p class="eyebrow">Gang ${d.r+1} von ${gaenge.length}</p>
      <svg viewBox="0 0 600 300" id="gsvg"><path class="g-weg" d="${G.d}" stroke-width="${G.b}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="g-ziel" cx="${G.ziel[0]}" cy="${G.ziel[1]}" r="${G.b/2+4}"/><text x="${G.ziel[0]}" y="${G.ziel[1]+5}" text-anchor="middle" class="g-t">Ziel</text>
        <circle class="g-start" cx="${G.start[0]}" cy="${G.start[1]}" r="${G.b/2+4}"/><text x="${G.start[0]}" y="${G.start[1]+5}" text-anchor="middle" class="g-t s">Start</text></svg>
      <p class="g-stand" id="gst">${hinweis||"Klick auf Start. Führ dann den Zeiger langsam bis zum Ziel."}</p></div>${MLD}`;
    const svg=el.querySelector("#gsvg"),st=el.querySelector("#gst");
    const art=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return!t?"":t.classList.contains("g-ziel")||(t.classList.contains("g-t")&&!t.classList.contains("s"))?"ziel":t.classList.contains("g-weg")||t.classList.contains("g-start")||t.classList.contains("g-t")?"weg":""};
    svg.addEventListener("pointerdown",e=>{const t=e.target;if(t.classList.contains("g-start")||t.classList.contains("s")){e.preventDefault();aktiv=true;svg.classList.add("an");st.textContent="Los. Bleib auf dem hellen Weg."}});
    svg.addEventListener("pointermove",e=>{if(!aktiv)return;const a=art(e);
      if(a==="ziel"){aktiv=false;d.r++;ctx.speichern();zeichne();if(d.r>=gaenge.length)ctx.geschafft(punkte);else meldung(el,true,"Geschafft. Der nächste Gang ist schmaler.")}
      else if(a!=="weg"){d.raus=(d.raus||0)+1;ctx.speichern();zeichne("Rand berührt. Klick wieder auf Start und versuch es langsamer.")}});
    svg.addEventListener("pointerup",e=>{if(aktiv&&e.pointerType!=="mouse"){zeichne("Finger abgehoben. Tippe auf Start und zieh ohne abzusetzen.")}});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.r>=gaenge.length){ctx.geschafft(punkte);return true}meldung(el,false,"Bring den Zeiger zuerst durch alle Gänge.");return false};
  ctx.loesung=()=>{d.r=gaenge.length;zeichne()};
}}}

/* ---------- Paare: Links und rechts verbinden ----------
   paare({titel,punkte,merke,text,paare:[["links","rechts"],…]}) */
const PAAR_FARBEN=["#4338CA","#E5383B","#2DA44E","#F08A24","#8E5BD6","#0EA5B7","#C2185B","#8B5A2B"];
function paare({titel,punkte=10,merke,text,paare:liste,art="Verbinden"}){return{titel,punkte,merke,art,zeige(el,ctx){
  /* Häppchenweise: höchstens 3 bis 4 Paare auf einmal, dann die nächsten */
  const gruppen=[];for(let k=0;k<liste.length;k+=3)gruppen.push(liste.map((_,i)=>i).slice(k,k+3));
  if(gruppen.length>1&&gruppen[gruppen.length-1].length===1)gruppen[gruppen.length-2].push(...gruppen.pop());
  const d=ctx.daten;if(!d.reihe){d.reihe=mischenAnders(liste.map((_,i)=>i));ctx.speichern()}d.zu=d.zu||{};d.runde=Math.min(d.runde||0,gruppen.length-1);   // d.zu: rechtsIndex → linksIndex
  let wahl=null,wahlR=null,falsch=new Set(),lob="";   // wahl = links gewählt, wahlR = rechts gewählt
  const zeichne=()=>{const g=gruppen[d.runde],rechts=d.reihe.filter(r=>g.includes(r));
    const fertigG=g.every(r=>d.zu[r]!=null);
    const schritt=fertigG?`<span class="pschritt">✓</span> Alle verbunden. Tippe unten auf „Weiter“.`
      :wahl!=null?`<span class="pschritt">2</span> Gut! Jetzt <b>rechts</b> das Passende anklicken.`
      :wahlR!=null?`<span class="pschritt">2</span> Gut! Jetzt <b>links</b> das Passende anklicken.`
      :`<span class="pschritt">1</span> Klick <b>links</b> auf eine Karte. Dann klickst du <b>rechts</b> auf das, was dazu passt.`;
    el.innerHTML=kopfText(text)+(gruppen.length>1?`<p class="eyebrow" style="margin-top:12px">Runde ${d.runde+1} von ${gruppen.length}</p>`:"")+`
      <p class="paar-tipp">${schritt}</p>
      <div class="paare${wahl!=null?" wartet-r":wahlR!=null?" wartet-l":""}"><div>${g.map((i,n)=>{const vergeben=Object.values(d.zu).includes(i);return`<button class="karte links${wahl===i?" an":""}" data-l="${i}" style="--pf:${PAAR_FARBEN[n%8]}"><span class="pnr${vergeben?" voll":""}">${n+1}</span>${liste[i][0]}</button>`}).join("")}</div>
      <div>${rechts.map(r=>{const l=d.zu[r],n=g.indexOf(l);return`<button class="karte rechts${falsch.has(r)?" falsch":""}${wahlR===r?" an":""}" data-r="${r}" ${l!=null?`style="--pf:${PAAR_FARBEN[n%8]}"`:""}><span class="pnr${l!=null?" voll":""}">${l!=null?n+1:"?"}</span>${liste[r][1]}</button>`}).join("")}</div></div>${MLD}`;
    if(lob){meldung(el,true,lob);lob=""}
    const verbinde=(l,r)=>{for(const k in d.zu)if(d.zu[k]===l)delete d.zu[k];d.zu[r]=l;wahl=null;wahlR=null;falsch.delete(r);ctx.speichern();zeichne()};
    el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const i=+b.dataset.l;
      if(wahlR!=null)return verbinde(i,wahlR);
      wahl=wahl===i?null:i;zeichne()});
    el.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const r=+b.dataset.r;
      if(wahl!=null)return verbinde(wahl,r);
      if(d.zu[r]!=null){delete d.zu[r];ctx.speichern()}   // schon verbunden: lösen und neu wählen
      wahlR=wahlR===r?null:r;zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{const g=gruppen[d.runde],fs=g.filter(r=>d.zu[r]!==r),leer=g.some(r=>d.zu[r]==null),letzte=d.runde===gruppen.length-1;
    if(!leer&&!fs.length&&!letzte){d.runde++;d.letzterFehler=null;d.versuche=0;ctx.speichern();lob="Richtig. Jetzt die nächsten Paare.";zeichne();return false}
    return bewerte(ctx,el,{leer,leerText:"Verbinde zuerst alle Paare.",fehler:fs.length,stand:JSON.stringify(d.zu),punkte,
      okText:"Richtig. Alle Paare passen.",markiere:()=>{falsch=new Set(fs);zeichne()}})};
  ctx.loesung=()=>{gruppen[d.runde].forEach(i=>d.zu[i]=i);zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Fehler-Suche: verdächtige Stellen in einer Nachricht antippen ----------
   fehlerSuche({titel,punkte,merke,text,kopf:"Von: … Betreff: …",teile:[["Text",true,"warum verdächtig"],["normaler Text"]]}) */
function fehlerSuche({titel,punkte=10,merke,text,kopf,teile,art="📩 Nachricht"}){return{titel,punkte,merke,art:"Fehler finden",zeige(el,ctx){
  const d=ctx.daten;d.an=d.an||[];
  const anzahl=teile.filter(t=>t[1]).length;let falsch=new Set();
  const zeichne=()=>{
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">🔍 Tippe die verdächtigen Stellen an · Finde ${anzahl} Stück · markiert: ${d.an.length}</p>
      <div class="nachricht"><div class="n-art">${art}</div>${kopf?`<div class="n-kopf">${kopf}</div>`:""}<div class="n-text zeilen">${teile.map(([t],i)=>`<span class="stelle${d.an.includes(i)?" an":""}${falsch.has(i)?" falsch":""}" data-i="${i}" role="button" tabindex="0">${t}</span>`).join(" ")}</div></div>${MLD}`;
    el.querySelectorAll(".stelle").forEach(s=>s.onclick=()=>{const i=+s.dataset.i,k=d.an.indexOf(i);if(k<0)d.an.push(i);else d.an.splice(k,1);falsch.clear();ctx.speichern();zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{const zuviel=d.an.filter(i=>!teile[i][1]),fehlt=teile.map((t,i)=>t[1]?i:-1).filter(i=>i>=0&&!d.an.includes(i));
    const r=bewerte(ctx,el,{leer:!d.an.length,leerText:"Tippe zuerst die verdächtigen Stellen an.",fehler:zuviel.length+fehlt.length,stand:d.an.slice().sort().join(),punkte,
      okText:`Richtig! Du hast alle gefunden.<ul class="warum">${teile.filter(t=>t[1]).map(t=>`<li><b>${t[0]}</b> – ${t[2]||""}</li>`).join("")}</ul>`,
      markiere:()=>{falsch=new Set(zuviel);zeichne()}});
    if(!r&&!zuviel.length&&fehlt.length){meldung(el,false,`Gut so weit! Es fehlen noch <b>${fehlt.length}</b> verdächtige Stellen.`)}
    return r};
  ctx.loesung=()=>{d.an=teile.map((t,i)=>t[1]?i:-1).filter(i=>i>=0);zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Entscheidung: Situationen, in denen das Kind entscheidet, was es tun würde ----------
   entscheidung({titel,punkte,merke,szenen:[{bild:"💬",text:"…",optionen:[["Antwort",true,"Rückmeldung"],…]}]}) */
function entscheidung({titel,punkte=10,merke,text,szenen,frage:frage0,art="Entscheiden"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.s=d.s||0;d.ok=d.ok||{};if(!d.reihen){d.reihen=szenen.map(s=>mischen(s.optionen.map((_,i)=>i)));ctx.speichern()}
  let weg=new Set();
  const zeichne=()=>{
    if(d.s>=szenen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle Situationen geschafft! Tippe auf „Weiter“.</div>`;return}
    const sz=szenen[d.s],gut=d.ok[d.s]!=null;
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Situation ${d.s+1} von ${szenen.length}</p>
      <div class="szene"><span class="sz-bild">${sz.bild||"💭"}</span><div class="sz-text">${sz.text}</div></div>
      <p class="frage">${sz.frage||frage0||"Was machst du?"}</p>
      <div class="antworten">${d.reihen[d.s].map(i=>{const [t,r]=sz.optionen[i];return`<button class="antwort${gut&&r?" richtig":""}${weg.has(i)?" falsch":""}" data-o="${i}" ${gut||weg.has(i)?"disabled":""}>${t}</button>`}).join("")}</div>${MLD}`;
    if(gut){const o=sz.optionen.find(o=>o[1]);meldung(el,true,`${o[2]||"Richtig!"} <br><b>Tippe auf „Weiter“.</b>`)}
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const i=+b.dataset.o,o=sz.optionen[i];
      if(o[1]){d.ok[d.s]=i;ctx.speichern();zeichne()}
      else{weg.add(i);ctx.fehler();zeichne();meldung(el,false,`✗ ${o[2]||"Das ist keine gute Idee."} Versuch es noch mal.`)}});
  };
  zeichne();
  ctx.pruefer=()=>{
    if(d.s>=szenen.length){ctx.geschafft(punkte);return true}
    if(d.ok[d.s]==null){meldung(el,false,"Tippe zuerst auf eine Antwort.");return false}
    d.s++;weg=new Set();ctx.speichern();
    if(d.s>=szenen.length){ctx.geschafft(punkte);return true}
    zeichne();scrollTo({top:0,behavior:"smooth"});return false};
  ctx.loesung=()=>{if(d.s<szenen.length){d.ok[d.s]=szenen[d.s].optionen.findIndex(o=>o[1]);zeichne()}};
}}}

/* ---------- Ordner-Explorer: durch Ordner klicken und an der richtigen Stelle speichern ----------
   ordnerPfad({titel,punkte,merke,text,datei:"🖼️ urlaub.jpg",baum:{"Bilder":{"Urlaub":{}},…},ziel:["Bilder","Urlaub"]}) */
function ordnerPfad({titel,punkte=10,merke,text,datei,baum,ziel,art="Speichern"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.pfad=d.pfad||[];
  const ordner=p=>p.reduce((o,n)=>o[n],baum);
  const zeichne=()=>{
    const hier=ordner(d.pfad),kinder=Object.keys(hier);
    el.innerHTML=kopfText(text)+`<div class="explorer"><div class="ex-leiste"><button class="btn ghost klein-btn" id="hoch" ${d.pfad.length?"":"disabled"}>Eine Ebene zurück</button>
      <div class="ex-pfad">Dieser PC ${d.pfad.map(n=>`<span>›</span> ${n}`).join(" ")}</div></div>
      <div class="ex-inhalt">${kinder.map(n=>`<button class="ex-ordner" data-n="${esc(n)}"><span>${sym("ordner",44)}</span>${n}</button>`).join("")||`<p class="muted" style="grid-column:1/-1">Dieser Ordner ist leer.</p>`}
      ${d.gespeichert&&d.gespeichert.join("/")===d.pfad.join("/")?`<div class="ex-datei">${datei}</div>`:""}</div>
      <div class="ex-speichern"><span>Datei: <b>${datei}</b></span><button class="btn" id="spei">Hier speichern</button></div></div>${MLD}`;
    el.querySelector("#hoch").onclick=()=>{d.pfad.pop();ctx.speichern();zeichne()};
    el.querySelectorAll("[data-n]").forEach(b=>b.ondblclick=b.onclick=()=>{d.pfad.push(b.dataset.n);ctx.speichern();zeichne()});
    el.querySelector("#spei").onclick=()=>{d.gespeichert=d.pfad.slice();ctx.speichern();zeichne();
      meldung(el,true,`Gespeichert in: Dieser PC › ${d.pfad.join(" › ")||"(ganz oben)"}. Wenn das richtig ist, tippe auf „Weiter“.`)};
  };
  zeichne();
  ctx.pruefer=()=>bewerte(ctx,el,{leer:!d.gespeichert,leerText:"Geh in den richtigen Ordner und tippe auf „Hier speichern“.",fehler:d.gespeichert&&d.gespeichert.join("/")===ziel.join("/")?0:1,stand:(d.gespeichert||[]).join("/"),punkte,okText:"Richtig gespeichert. So findest du die Datei immer wieder."});
  ctx.loesung=()=>{d.pfad=ziel.slice();d.gespeichert=ziel.slice();zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Eingabe: ein Wort oder eine Zahl eintippen ----------
   eingabe({titel,punkte,merke,text,html,antwort:"HALLO" oder ["…","…"],gross:true,zahl:false,platz:"?"}) */
function eingabe({titel,punkte=10,merke,text,html="",antwort,zahl,platz="Deine Antwort",laenge,egal,art="Antwort tippen"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;const norm=v=>{v=String(v).trim();return egal==="nichts"?v:v.toUpperCase().replace(/\s+/g," ")};
  const gut=(Array.isArray(antwort)?antwort:[antwort]).map(norm);
  el.innerHTML=kopfText(text)+html+`<div class="eing"><input type="text" ${zahl?'inputmode="numeric"':""} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${platz}" ${laenge?`maxlength="${laenge}"`:""} value="${esc(d.v||"")}"></div>${MLD}`;
  const inp=el.querySelector(".eing input");inp.oninput=()=>{d.v=inp.value;ctx.speichern()};
  inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
  ctx.pruefer=()=>bewerte(ctx,el,{leer:!inp.value.trim(),leerText:"Tippe zuerst deine Antwort ins Feld.",fehler:gut.includes(norm(inp.value))?0:1,stand:norm(inp.value),punkte,okText:"Richtig."});
  ctx.loesung=()=>{inp.value=Array.isArray(antwort)?antwort[0]:antwort;d.v=inp.value};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Tipp-Training: Zeilen abtippen, Tastatur zeigt den nächsten Buchstaben und den Finger ---------- */
const TAST_REIHEN=["1234567890ß","qwertzuiopü","asdfghjklöä","yxcvbnm,.-"];
const FINGER={};["1qay","2wsx","3edc","4rfv5tgb","6zhn7ujm","8ik,","9ol.","0pöäüß-"].forEach((g,f)=>[...g].forEach(c=>FINGER[c]=f));
const FINGER_NAME=["kleiner Finger links","Ringfinger links","Mittelfinger links","Zeigefinger links","Zeigefinger rechts","Mittelfinger rechts","Ringfinger rechts","kleiner Finger rechts"];
function tastaturBild(naechst){
  const sh=typeof TF_SHIFT!=="undefined"&&TF_SHIFT[naechst],k=sh||(naechst||"").toLowerCase(),gross=naechst&&(!!sh||naechst!==k);
  return`<div class="tastatur">${TAST_REIHEN.map((r,ri)=>`<div class="t-reihe" style="padding-left:${ri*14}px">${ri===3?`<span class="taste breit${gross?" naechst":""}">⇧</span>`:""}${[...r].map(c=>`<span class="taste f${FINGER[c]}${c===k?" naechst":""}${c==="f"||c==="j"?" huegel":""}">${typeof tfKappe==="function"?tfKappe(c):c==="ß"?"ß":c.toUpperCase()}</span>`).join("")}</div>`).join("")}
    <div class="t-reihe"><span class="taste leer${naechst===" "?" naechst":""}">Leertaste</span></div></div>`;
}
function tippen({titel,punkte=15,merke,text,zeilen,zeigeTastatur=true,rennen,art="Tippen"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.z=d.z||0;d.p=d.p||0;d.f=d.f||0;
  const fertig=()=>d.z>=zeilen.length;
  const zeichne=(blitz)=>{
    if(fertig()){el.innerHTML=kopfText(text)+`<div class="msg ok">Alles abgetippt! Fehler: ${d.f}${d.zeit?` · Zeit: ${Math.round(d.zeit/1000)} Sek.`:""}. Tippe auf „Weiter“.</div>`;return}
    const z=zeilen[d.z],c=z[d.p];
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Zeile ${d.z+1} von ${zeilen.length} · Fehler: ${d.f}${c&&FINGER[c.toLowerCase()]!=null?` · nimm den <b style="text-transform:none">${FINGER_NAME[FINGER[c.toLowerCase()]]}</b>`:""}</p>
      <div class="tippzeile${blitz?" blitz":""}">${[...z].map((x,i)=>`<span class="${i<d.p?"ok":i===d.p?"jetzt":""}">${x===" "?"␣":esc(x)}</span>`).join("")}</div>
      <p class="muted small">Einfach lostippen – die Seite hört zu. Kein Klick nötig.</p>
      ${zeigeTastatur?tastaturBild(c):""}${MLD}`;
  };
  const taste=e=>{   /* ⇪ an zählt wie aus (tasteOhneCaps, 09.12.2026) */
    if(fertig()||e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1)return;
    if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
    e.preventDefault();if(!d.start)d.start=Date.now();
    const z=zeilen[d.z];
    if(tasteOhneCaps(e)===z[d.p]){d.p++;if(d.p>=z.length){d.z++;d.p=0;if(fertig()){d.zeit=Date.now()-d.start;
        const p=Math.max(Math.ceil(punkte/2),punkte-Math.floor(d.f/4));ctx.speichern();ctx.geschafft(p)}}zeichne()}
    else{d.f++;zeichne(true);
      const soll=z[d.p],caps=e.getModifierState&&e.getModifierState("CapsLock");
      if(typeof TF_SHIFT!=="undefined"&&TF_SHIFT[soll]&&e.key===TF_SHIFT[soll])meldung(el,false,`Hier kommt <b>${esc(soll)}</b>: Halte <b>Umschalt ⇧</b> gedrückt und drück dann <b>${esc(TF_SHIFT[soll].toUpperCase())}</b>. (Die Feststelltaste ⇪ hilft hier nicht.)`);
      else if(e.key.toLowerCase()===soll.toLowerCase()&&e.key!==soll){
        if(soll===soll.toLowerCase())meldung(el,false,caps?`Du schreibst <b>GROSS</b>, hier soll aber <b>klein</b> stehen. Die <b>Feststelltaste ⇪</b> ist an: Drück sie einmal, dann ist sie aus.`
          :`Du schreibst <b>GROSS</b>, hier soll aber <b>klein</b> stehen. Lass die <b>Umschalt-Taste ⇧</b> los.`);
        else meldung(el,false,`Hier kommt ein <b>Großbuchstabe</b>: Halte <b>Umschalt ⇧</b> gedrückt und drück dann ${esc(soll.toLowerCase())}.`)}}
    ctx.speichern();
  };
  document.addEventListener("keydown",taste);ctx.beimVerlassen(()=>document.removeEventListener("keydown",taste));
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(Math.max(Math.ceil(punkte/2),punkte-Math.floor(d.f/4)));return true}meldung(el,false,"Tippe zuerst alle Zeilen ab.");return false};
  ctx.loesung=()=>{d.z=zeilen.length;d.zeit=d.zeit||1;zeichne()};
}}}

/* ---------- Tasten-Missionen: echte Tasten und Tastenkürzel in einem Übungsfeld ausprobieren ----------
   tastenMissionen({titel,punkte,merke,text,start:"Text im Feld",missionen:[{text:"…",tasten:["Strg","C"],test:e=>…}]}) */
function tastenMissionen({titel,punkte=15,merke,text,start="",missionen,art="Tasten"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.m=d.m||0;let pause=false;
  const zeichne=()=>{
    const fertig=d.m>=missionen.length,ms=missionen[d.m];
    el.innerHTML=kopfText(text)+(fertig?`<div class="msg ok">Alle ${missionen.length} Aufgaben geschafft. Tippe auf „Weiter“.</div>`
      :`<div class="tastaufgabe"><p class="eyebrow">Aufgabe ${d.m+1} von ${missionen.length}</p><p class="was">${ms.text}</p>
        <p class="wie"><b>${ms.tasten.length?"So geht es:":"Tipp:"}</b> ${ms.wie||""}</p><p class="kappen">${ms.tasten.map(t=>`<kbd>${t}</kbd>`).join("<i>+</i>")}</p></div>`)+`
      <p class="eyebrow" style="margin-top:14px">Dein Übungsfeld – klick hinein und probier es aus</p>
      <textarea class="uebfeld" spellcheck="false">${esc(d.feld??start)}</textarea>${MLD}`;
    const f=el.querySelector(".uebfeld");
    f.oninput=()=>{d.feld=f.value;ctx.speichern()};
    f.onkeydown=e=>{
      if((e.ctrlKey||e.metaKey)&&["s","p","f","d","h","w","n","t"].includes(e.key.toLowerCase()))e.preventDefault();
      const ms=missionen[d.m];if(!ms||pause)return;
      if(ms.test(e,f)){pause=true;setTimeout(()=>{d.feld=f.value;d.m++;ctx.speichern();
        const weiter=()=>{pause=false;zeichne();const g=el.querySelector(".uebfeld");g.focus();g.selectionStart=g.selectionEnd=g.value.length;
          if(d.m>=missionen.length)ctx.geschafft(punkte);else el.querySelector(".tastaufgabe")?.classList.add("neu")};
        /* Deutlich zeigen, dass es geklappt hat – erst dann kommt die nächste Aufgabe */
        const box=el.querySelector(".tastaufgabe");
        if(box&&d.m<missionen.length){box.classList.add("geschafft");box.innerHTML=`<p class="haken">✓</p><p class="was">Richtig!</p><p class="wie">Gleich kommt Aufgabe ${d.m+1} von ${missionen.length}.</p>`;setTimeout(weiter,1100)}
        else weiter()},ms.verzoegert?150:30);return}
      /* Falsche Taste: sofort sagen, was passiert ist – sonst tippen Kinder nur weiter und hängen fest */
      if(e.ctrlKey||e.metaKey||e.key.length!==1)return;
      const zwei=ms.tasten.length>1,shift=ms.tasten.some(t=>t.startsWith("Umschalt"));
      if(shift&&e.getModifierState&&e.getModifierState("CapsLock"))
        meldung(el,null,`Die <b>Feststelltaste ⇪</b> ist an. Das ist die falsche Taste. Drück sie einmal, dann ist sie aus. <b>Umschalt ⇧</b> ist die Taste direkt darunter.`);
      else meldung(el,null,`Da kam „<b>${esc(e.key===" "?"Leerzeichen":e.key)}</b>“. Das ist noch nicht richtig. `+
        (zwei?`Halte <b>${ms.tasten[0]}</b> fest gedrückt und drück <b>dann</b> ${ms.tasten[1]}. Erst danach loslassen.`:`Schau noch mal: ${ms.wie||""}`))};
    if(!fertig)setTimeout(()=>{f.focus();f.selectionStart=f.selectionEnd=f.value.length},50);
  };
  zeichne();
  ctx.pruefer=()=>{if(d.m>=missionen.length){ctx.geschafft(punkte);return true}meldung(el,false,`Mach zuerst alle Aufgaben. Du bist bei Aufgabe ${d.m+1} von ${missionen.length}.`);return false};
  ctx.loesung=()=>{d.m=missionen.length;zeichne()};
}}}
const strg=b=>e=>(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===b;

/* ---------- Maus-Parcours: Klick, Doppelklick, Rechtsklick, Ziehen ----------
   mausParcours({titel,punkte,merke,text,aufgaben:["klick","doppel","rechts","ziehen",…]}) */
/* ---------- Gerät erkennen: Touch (iPad/iPhone/Android ohne Maus) oder Computer ----------
   Zum Ausprobieren am PC: Adresse mit ?touch öffnen. */
const TOUCH=/[?&]touch\b/.test(location.search)||(matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches);
/* geraet(pcTeil, touchTeil): Auf Touch-Geräten wird automatisch die Touch-Variante gezeigt (gleiche Punkte!) */
const geraet=(pc,touch)=>new Proxy({},{get:(_,k)=>(TOUCH?touch:pc)[k],has:(_,k)=>k in (TOUCH?touch:pc)});

/* ---------- Touch-Parcours: Tippen, Doppeltippen, lange drücken, ziehen, wischen, zoomen ---------- */
const FINGER_AUF={tipp:{ico:"⭐",t:"<b>Tippe</b> einmal kurz auf den Stern ⭐"},
  doppel:{ico:"📦",t:"<b>Doppeltippen</b>: Tippe zweimal ganz schnell auf die Kiste 📦"},
  lang:{ico:"🎁",t:"<b>Lange drücken</b>: Leg den Finger auf das Geschenk 🎁 und lass ihn liegen, bis ein Menü aufgeht"},
  ziehen:{ico:"🍎",t:"<b>Zieh</b> den Apfel 🍎 mit dem Finger in den Korb 🧺"},
  wischen:{ico:"🏞️",t:"<b>Wische</b> das Foto mit dem Finger zur Seite – wie in der Foto-Galerie"},
  zoom:{ico:"🐞",t:"<b>Zoomen</b>: Leg zwei Finger auf den Käfer 🐞 und zieh sie auseinander, bis er ganz groß ist"}};
function touchParcours({titel,punkte=10,merke,text,aufgaben,art="Finger"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.n=d.n||0;let tipp=0,timer=null;
  ctx.beimVerlassen(()=>clearTimeout(timer));
  const zeichne=()=>{clearTimeout(timer);
    if(d.n>=aufgaben.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Parcours geschafft! Tippe auf „Weiter“.</div>`;return}
    const a=aufgaben[d.n],m=FINGER_AUF[a],x=10+Math.random()*62,y=14+Math.random()*52;
    const pos=a==="wischen"?"left:50%;top:50%":a==="zoom"?"left:46%;top:42%":`left:${x}%;top:${y}%`;
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Aufgabe ${d.n+1} von ${aufgaben.length}</p><p class="frage">${m.t}</p>
      <div class="arena touch">${a==="ziehen"?`<span class="ziel" style="left:${x>50?8:70}%;top:40%">🧺</span>`:""}<span class="mz${a==="wischen"?" foto":""}${a==="zoom"?" klein":""}" style="${pos}">${m.ico}</span></div>${MLD}`;
    const z=el.querySelector(".mz"),ar=el.querySelector(".arena");
    ar.addEventListener("gesturestart",e=>e.preventDefault());ar.oncontextmenu=e=>e.preventDefault();
    let fertig=false;
    const gut=()=>{if(fertig)return;fertig=true;clearTimeout(timer);z.classList.add("treffer");d.n++;ctx.speichern();setTimeout(()=>{zeichne();if(d.n>=aufgaben.length)ctx.geschafft(punkte)},380)};
    const hinweis=t=>{if(Date.now()-tipp>1400){tipp=Date.now();meldung(el,null,t)}};
    if(a==="tipp")z.onpointerup=gut;
    if(a==="doppel"){let letzt=0;z.onpointerup=()=>{const jetzt=Date.now();if(jetzt-letzt<450)return gut();letzt=jetzt;
      timer=setTimeout(()=>{if(!fertig&&letzt===jetzt)hinweis("Das war einmal tippen. Tippe <b>zweimal ganz schnell</b> hintereinander!")},500)}}
    if(a==="lang"){let x0,y0,lauf=false;
      z.onpointerdown=e=>{e.preventDefault();x0=e.clientX;y0=e.clientY;lauf=true;z.classList.add("drueckt");
        timer=setTimeout(()=>{lauf=false;z.classList.remove("drueckt");
          const r=z.getBoundingClientRect(),ra=ar.getBoundingClientRect(),mn=document.createElement("div");mn.className="lmenu";
          mn.innerHTML="<span>📋 Kopieren</span><span>📤 Teilen</span><span>Löschen</span>";
          mn.style.left=Math.min(r.left-ra.left,ra.width-170)+"px";mn.style.top=Math.min(r.bottom-ra.top+6,ra.height-130)+"px";ar.append(mn);setTimeout(gut,1100)},650)};
      z.onpointermove=e=>{if(lauf&&Math.hypot(e.clientX-x0,e.clientY-y0)>14){lauf=false;clearTimeout(timer);z.classList.remove("drueckt");hinweis("Nicht schieben – lass den Finger <b>ganz ruhig</b> liegen.")}};
      z.onpointerup=z.onpointercancel=()=>{if(!lauf)return;lauf=false;clearTimeout(timer);z.classList.remove("drueckt");hinweis("Zu kurz! Lass den Finger <b>länger</b> liegen, bis das Menü aufgeht.")}}
    if(a==="ziehen"){const korb=el.querySelector(".ziel");let ziehe=false;
      z.onpointerdown=e=>{ziehe=true;z.setPointerCapture(e.pointerId);e.preventDefault()};
      z.onpointermove=e=>{if(!ziehe)return;const r=ar.getBoundingClientRect();z.style.left=((e.clientX-r.left)/r.width*100-4)+"%";z.style.top=((e.clientY-r.top)/r.height*100-8)+"%"};
      z.onpointerup=()=>{if(!ziehe)return;ziehe=false;const a1=z.getBoundingClientRect(),b1=korb.getBoundingClientRect();
        const cx=a1.left+a1.width/2,cy=a1.top+a1.height/2;
        if(cx>b1.left-14&&cx<b1.right+14&&cy>b1.top-14&&cy<b1.bottom+14)gut();else hinweis("Fast! Lass den Apfel genau <b>über dem Korb</b> los.")}}
    if(a==="wischen"){let x0=null,y0;
      z.onpointerdown=e=>{e.preventDefault();z.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;z.style.transition="none"};
      z.onpointermove=e=>{if(x0==null)return;const dx=e.clientX-x0;z.style.transform=`translate(calc(-50% + ${dx}px),-50%) rotate(${dx/18}deg)`};
      z.onpointerup=z.onpointercancel=e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;z.style.transition="";
        if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)){z.style.transform=`translate(calc(-50% + ${dx>0?600:-600}px),-50%) rotate(${dx>0?30:-30}deg)`;setTimeout(gut,250)}
        else{z.style.transform="";hinweis("Wisch <b>weiter zur Seite</b> – mit Schwung nach links oder rechts!")}}}
    if(a==="zoom"){const finger=new Map();let d0=0;
      const abstand=()=>{const [p,q]=[...finger.values()];return Math.hypot(p.x-q.x,p.y-q.y)};
      ar.onpointerdown=e=>{e.preventDefault();finger.set(e.pointerId,{x:e.clientX,y:e.clientY});if(finger.size===2)d0=abstand()};
      ar.onpointermove=e=>{if(!finger.has(e.pointerId))return;finger.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(finger.size===2&&d0>0){const f=Math.max(1,Math.min(3.2,abstand()/d0));z.style.transform=`translate(-50%,-50%) scale(${f})`;if(f>=2.2)gut()}};
      ar.onpointerup=ar.onpointercancel=e=>{const zwei=finger.size===2;finger.delete(e.pointerId);
        if(!fertig&&finger.size===0){z.style.transform="";if(!zwei)hinweis("Du brauchst <b>zwei Finger</b>: Daumen und Zeigefinger auf den Käfer und dann auseinanderziehen.")}}}
  };
  zeichne();
  ctx.pruefer=()=>{if(d.n>=aufgaben.length){ctx.geschafft(punkte);return true}meldung(el,false,"Mach zuerst alle Aufgaben im Parcours.");return false};
  ctx.loesung=()=>{d.n=aufgaben.length;zeichne()};
}}}

const MAUS={klick:{ico:"⭐",t:"<b>Klick</b> einmal auf den Stern ⭐ (linke Maustaste)"},doppel:{ico:"📦",t:"<b>Doppelklick</b> auf die Kiste 📦 (zweimal ganz schnell links klicken)"},
  rechts:{ico:"🎁",t:"<b>Rechtsklick</b> auf das Geschenk 🎁 (rechte Maustaste)"},ziehen:{ico:"🍎",t:"<b>Zieh</b> den Apfel 🍎 in den Korb 🧺 (Taste gedrückt halten und schieben)"}};
function mausParcours({titel,punkte=10,merke,text,aufgaben,art="Maus"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.n=d.n||0;let tipp=0;
  const zeichne=()=>{
    if(d.n>=aufgaben.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Parcours geschafft! Tippe auf „Weiter“.</div>`;return}
    const a=aufgaben[d.n],m=MAUS[a],x=8+Math.random()*70,y=12+Math.random()*58;
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Aufgabe ${d.n+1} von ${aufgaben.length}</p><p class="frage">${m.t}</p>
      <div class="arena">${a==="ziehen"?`<span class="ziel" style="left:${x>50?8:70}%;top:40%">🧺</span>`:""}<span class="mz" style="left:${x}%;top:${y}%">${m.ico}</span></div>${MLD}`;
    const z=el.querySelector(".mz"),ar=el.querySelector(".arena");
    const gut=()=>{z.classList.add("treffer");d.n++;ctx.speichern();setTimeout(()=>{zeichne();if(d.n>=aufgaben.length)ctx.geschafft(punkte)},350)};
    const hinweis=t=>{if(Date.now()-tipp>1500){tipp=Date.now();meldung(el,false,t)}};
    if(a==="klick")z.onclick=gut;
    if(a==="doppel"){z.ondblclick=gut;z.onclick=()=>setTimeout(()=>{if(z.isConnected&&!z.classList.contains("treffer"))hinweis("Das war ein einfacher Klick. Du brauchst einen <b>Doppelklick</b>: zweimal ganz schnell!")},450)}
    if(a==="rechts"){z.oncontextmenu=e=>{e.preventDefault();gut()};z.onclick=()=>hinweis("Das war die linke Taste. Nimm die <b>rechte</b> Maustaste!")}
    ar.oncontextmenu=e=>e.preventDefault();
    if(a==="ziehen"){const korb=el.querySelector(".ziel");let ziehe=false;
      z.onpointerdown=e=>{ziehe=true;z.setPointerCapture(e.pointerId);e.preventDefault()};
      z.onpointermove=e=>{if(!ziehe)return;const r=ar.getBoundingClientRect();z.style.left=((e.clientX-r.left)/r.width*100-4)+"%";z.style.top=((e.clientY-r.top)/r.height*100-8)+"%"};
      z.onpointerup=e=>{if(!ziehe)return;ziehe=false;const a1=z.getBoundingClientRect(),b1=korb.getBoundingClientRect();
        const cx=a1.left+a1.width/2,cy=a1.top+a1.height/2;
        if(cx>b1.left-10&&cx<b1.right+10&&cy>b1.top-10&&cy<b1.bottom+10)gut();else hinweis("Fast! Lass den Apfel genau <b>über dem Korb</b> los.")}}
  };
  zeichne();
  ctx.pruefer=()=>{if(d.n>=aufgaben.length){ctx.geschafft(punkte);return true}meldung(el,false,"Mach zuerst alle Aufgaben im Parcours.");return false};
  ctx.loesung=()=>{d.n=aufgaben.length;zeichne()};
}}}

/* ---------- Mal-Roboter: ein Programm Schritt für Schritt ausführen und das Ergebnis malen ----------
   malRoboter({titel,punkte,merke,text,w,h,programm:"R R M D M …"})  R/L/U/D = Schritt, M = Feld anmalen. Start oben links. */
const MALBEF={R:"➡️",L:"⬅️",U:"⬆️",D:"⬇️",M:"🖌️"};
/* Programm-Text: "R M D M" oder mit Wiederholung "3x(R M)" */
const malTeile=t=>{const out=[];const re=/(\d+)x\(([^)]*)\)|([RLUDM])/g;let m;while((m=re.exec(t))){if(m[3])out.push(m[3]);else out.push({w:+m[1],k:m[2].trim().split(/\s+/)})}return out};
const malFlach=t=>malTeile(t).flatMap(x=>typeof x==="string"?[x]:Array.from({length:x.w},()=>x.k).flat());
function malRoboter({titel,punkte=15,merke,text,w=6,h=6,programm}){return{titel,punkte,merke,zeige(el,ctx){
  const bef=malFlach(programm),soll=Array(w*h).fill(0);let x=0,y=0;
  bef.forEach(b=>{if(b==="R")x++;if(b==="L")x--;if(b==="U")y--;if(b==="D")y++;if(b==="M")soll[y*w+x]=1});
  const d=ctx.daten;
  const liste=malTeile(programm).map(t=>typeof t==="string"?`<li>${MALBEF[t]}</li>`:`<li class="loop"><span>🔁 ${t.w}×</span>${t.k.map(b=>MALBEF[b]).join("")}</li>`).join("");
  el.innerHTML=kopfText(text||"Du bist der Roboter! Er startet <b>oben links</b> 🤖. Führe das Programm Schritt für Schritt aus: ➡️⬅️⬆️⬇️ = ein Feld gehen, 🖌️ = das Feld anmalen, auf dem du gerade stehst.")+`
    <div class="paar" style="margin-top:12px"><div><p class="eyebrow">Programm</p><ol class="programm">${liste}</ol></div><div><p class="eyebrow">Dein Bild</p><div id="mr"></div></div></div>
    <div class="row" style="margin-top:12px"><button class="btn ghost" id="mrl">Alles löschen</button></div>${MLD}`;
  const r=pixelRaster({w,h,werte:d.bild,palette:["#FFFFFF","#1B1B1F"],malbar:true,onAenderung:v=>{d.bild=v.slice();ctx.speichern()}});
  r.el.classList.add("start-ol");el.querySelector("#mr").append(r.el);
  el.querySelector("#mrl").onclick=()=>{if(confirm("Wirklich alles löschen?"))r.setzeAlle(Array(w*h).fill(0))};
  ctx.pruefer=()=>{const fs=soll.map((v,k)=>r.werte[k]!==v?k:-1).filter(k=>k>=0);
    return bewerte(ctx,el,{leer:r.werte.every(v=>!v),leerText:"Mal zuerst, was der Roboter malt.",fehler:fs.length,stand:r.werte.join(""),punkte,okText:"Richtig. Du hast das Programm genau ausgeführt – wie ein Computer. 🤖",markiere:()=>r.markiere(fs)})};
  ctx.loesung=()=>r.setzeAlle(soll);
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Info: ein reiner Erklär-Teil mit großem Bild (zählt 0 Punkte) ---------- */
function info({titel,html,merke}){return{titel,punkte:0,merke,zeige(el,ctx){el.innerHTML=`<div class="block info">${html}</div>`;ctx.geschafft(0)}}}

/* ===== Tier-Porträts für Informatik 5 (Talib 06.12.: „bei WP7 sind die Figuren richtig gelungen – bei den 5ern auch, ohne die Tiere zu wechseln“) =====
   Gleicher Stil wie Info7: rundes Abzeichen, Brustbild, flache Farben, dunkle Kontur (#1f2340), für Klasse 5 etwas freundlicher.
   figurBild(name) liefert das SVG; ohne Porträt fällt alles auf das Emoji aus TIERE zurück. Jedes Kind behält sein Tier. */
const TB_K='stroke="#1f2340" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const TB_D="#1f2340";
/* freundliche Augen mit Glanzpunkt */
const tbAugen=(x,y,a,{r=2.8,f=TB_D,weiss=false,brau=false}={})=>{const e=cx=>`${weiss?`<circle cx="${cx}" cy="${y}" r="${r+2}" fill="#fff" ${TB_K} stroke-width="1.5"/>`:""}<circle cx="${cx}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${cx+r*.35}" cy="${y-r*.4}" r="${r*.38}" fill="#fff"/>`;
  return e(x)+e(x+a)+(brau?`<path d="M${x-4} ${y-5.5}l7 1.5M${x+a+4} ${y-5.5}l-7 1.5" ${TB_K} stroke-width="2.2"/>`:"")};
const tbWangen=(y=40,a=24,x=20)=>`<circle cx="${x}" cy="${y}" r="3" fill="#ff7a8a" opacity=".45"/><circle cx="${x+a}" cy="${y}" r="3" fill="#ff7a8a" opacity=".45"/>`;
const tbSchultern=(f,extra="")=>`<path d="M6 66c2-12 12-17 26-17s24 5 26 17z" fill="${f}" ${TB_K}/>${extra}`;
const tbKopf=(f,rx=16,ry=14,cy=33)=>`<ellipse cx="32" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${TB_K}/>`;
const tbSchnauze=(f,cy=40,rx=8,ry=6)=>`<ellipse cx="32" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${TB_K} stroke-width="1.6"/>`;
const tbNase=(y=37,f=TB_D,b=3.4)=>`<path d="M${32-b} ${y}h${b*2}q0 3-${b} 3.6q-${b}-.6-${b}-3.6z" fill="${f}" ${TB_K} stroke-width="1.2"/>`;
const tbMund=(y=41)=>`<path d="M28.5 ${y}q1.75 2 3.5 0q1.75 2 3.5 0" fill="none" ${TB_K} stroke-width="1.5"/>`;
const tbOhrSpitz=(f,i)=>`<path d="M18 26L14 9l13 9z" fill="${f}" ${TB_K}/><path d="M46 26l4-17-13 9z" fill="${f}" ${TB_K}/>${i?`<path d="M18.5 21l-2-8 6.5 4.5z" fill="${i}"/><path d="M45.5 21l2-8-6.5 4.5z" fill="${i}"/>`:""}`;
const tbOhrRund=(f,i,r=6,y=21,x=19)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${TB_K}/><circle cx="${64-x}" cy="${y}" r="${r}" fill="${f}" ${TB_K}/>${i?`<circle cx="${x}" cy="${y}" r="${r*.5}" fill="${i}"/><circle cx="${64-x}" cy="${y}" r="${r*.5}" fill="${i}"/>`:""}`;
const tbOhrLang=(f,i,w=-28)=>`<g transform="rotate(${w} 21 20)"><ellipse cx="21" cy="14" rx="4.5" ry="10" fill="${f}" ${TB_K}/>${i?`<ellipse cx="21" cy="15" rx="2.2" ry="6.5" fill="${i}"/>`:""}</g><g transform="rotate(${-w} 43 20)"><ellipse cx="43" cy="14" rx="4.5" ry="10" fill="${f}" ${TB_K}/>${i?`<ellipse cx="43" cy="15" rx="2.2" ry="6.5" fill="${i}"/>`:""}</g>`;
const tbSaeuger=({fell,hell,ohr,nase=TB_D,schulter,davor="",danach="",augen={},sn=[8,6],wangen=true,mund=true})=>
  davor+ohr+tbSchultern(schulter||fell)+tbKopf(fell)+danach+(hell?tbSchnauze(hell,40,sn[0],sn[1]):"")+tbNase(37,nase)+(mund?tbMund(41):"")+tbAugen(25,30,14,augen)+(wangen?tbWangen(37,28,18):"");
const FIGUREN={
  Fuchs:{bg:"#19b48f",svg:tbSaeuger({fell:"#f2843b",schulter:"#e06a26",ohr:tbOhrSpitz("#f2843b","#1f2340"),
    danach:`<path d="M16 34c4 0 10 2 16 10 6-8 12-10 16-10-1 7-7 13-16 13s-15-6-16-13z" fill="#fff8ee" ${TB_K} stroke-width="1.6"/>`,sn:[0,0]}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"")},
  Panda:{bg:"#8a5bd6",svg:tbOhrRund(TB_D,"",6.5)+tbSchultern("#2b2f4a",`<path d="M22 49c3 4 7 6 10 6s7-2 10-6" fill="#fff" ${TB_K} stroke-width="1.6"/>`)+tbKopf("#fff")
    +`<ellipse cx="24.5" cy="31" rx="4.8" ry="6" transform="rotate(25 24.5 31)" fill="${TB_D}"/><ellipse cx="39.5" cy="31" rx="4.8" ry="6" transform="rotate(-25 39.5 31)" fill="${TB_D}"/>`
    +`<circle cx="25" cy="30.5" r="2.2" fill="#fff"/><circle cx="39" cy="30.5" r="2.2" fill="#fff"/><circle cx="25.5" cy="30.5" r="1.2" fill="${TB_D}"/><circle cx="38.5" cy="30.5" r="1.2" fill="${TB_D}"/>`
    +tbNase(37)+tbMund(41)+tbWangen(38,28,18)},
  Löwe:{bg:"#2f6fd6",svg:`<path d="M32 7l5 5 7-2 2 7 7 2-2 7 5 6-5 6 2 7-7 2-2 7-7-2-5 5-5-5-7 2-2-7-7-2 2-7-5-6 5-6-2-7 7-2 2-7 7 2z" fill="#d9662b" ${TB_K}/>`
    +tbSaeuger({fell:"#ffc25a",hell:"#fff1c4",schulter:"#d9662b",ohr:tbOhrRund("#ffc25a","#e09a3a",4.5,20,21),sn:[8.5,6]})},
  Tiger:{bg:"#19b48f",svg:tbSaeuger({fell:"#f28a2e",hell:"#fff",schulter:"#e0761e",ohr:tbOhrRund("#f28a2e","#fff",5,21,20),
    danach:`<path d="M32 19v6M27 20l1.5 4M37 20l-1.5 4M16.5 30h5M16.5 35h4M47.5 30h-5M47.5 35h-4" ${TB_K} stroke-width="2.2"/>`})},
  Koala:{bg:"#ffc531",svg:`<circle cx="16" cy="23" r="9" fill="#9a98b0" ${TB_K}/><circle cx="48" cy="23" r="9" fill="#9a98b0" ${TB_K}/><circle cx="16" cy="23" r="5" fill="#f1eef8"/><circle cx="48" cy="23" r="5" fill="#f1eef8"/>`
    +tbSchultern("#8a88a0")+tbKopf("#b3b1c6")+`<ellipse cx="32" cy="37" rx="4.6" ry="6" fill="#3a3550" ${TB_K} stroke-width="1.6"/><ellipse cx="31" cy="34.5" rx="1.4" ry="1" fill="#fff" opacity=".6"/>`
    +tbAugen(24,30,16)+tbWangen(40,24,20)},
  Pinguin:{bg:"#2f9bd6",svg:tbSchultern("#262a45",`<path d="M22 66c0-8 4-14 10-14s10 6 10 14z" fill="#fff" ${TB_K} stroke-width="1.6"/>`)
    +`<ellipse cx="32" cy="32" rx="17" ry="16" fill="#262a45" ${TB_K}/><path d="M32 25c-4-5-12-4-12 4 0 8 5 14 12 16 7-2 12-8 12-16 0-8-8-9-12-4z" fill="#fff"/>`
    +tbAugen(26,31,12)+`<path d="M28 36h8l-4 5z" fill="#ffa62b" ${TB_K} stroke-width="1.5"/>`+tbWangen(39,22,21)},
  Eule:{bg:"#8a5bd6",svg:`<path d="M15 22l2-12 8 8M49 22l-2-12-8 8" fill="#a0612d" ${TB_K}/>`+tbSchultern("#8a4f22",`<path d="M24 56l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3" fill="none" stroke="#f3d7a8" stroke-width="1.6"/>`)
    +tbKopf("#b8733a",17,15)+`<circle cx="25" cy="31" r="7" fill="#f3d7a8" ${TB_K} stroke-width="1.6"/><circle cx="39" cy="31" r="7" fill="#f3d7a8" ${TB_K} stroke-width="1.6"/>`
    +`<circle cx="25" cy="31" r="4.2" fill="#ffc531"/><circle cx="39" cy="31" r="4.2" fill="#ffc531"/>`+tbAugen(25,31,14,{r:2.4})+`<path d="M29.5 37h5l-2.5 5z" fill="#ffa62b" ${TB_K} stroke-width="1.4"/>`},
  Hai:{bg:"#ffc531",svg:`<path d="M30 3l10 14H24z" fill="#5f86c4" ${TB_K}/>`+tbSchultern("#4a6fb0")+`<ellipse cx="32" cy="33" rx="19" ry="16" fill="#6f95d0" ${TB_K}/>`
    +`<path d="M15 38c4 7 10 10 17 10s13-3 17-10c-5 2-11 3-17 3s-12-1-17-3z" fill="#fff" ${TB_K} stroke-width="1.6"/><path d="M21 41l2 2.5 2-2.2 2 2.4 2-2.3 2 2.4 2-2.3 2 2.4 2-2.3 2 2.4 2-2.4" fill="none" stroke="${TB_D}" stroke-width="1.3"/>`
    +tbAugen(23,30,18)+`<path d="M18 22l3 1.5M46 22l-3 1.5" ${TB_K} stroke-width="1.6"/>`},
  Delfin:{bg:"#8a5bd6",svg:`<path d="M30 6c6 2 10 7 10 12H26z" fill="#5fb7e8" ${TB_K}/>`+tbSchultern("#4aa3d8")+`<ellipse cx="32" cy="31" rx="17" ry="15" fill="#6cc3ef" ${TB_K}/>`
    +`<ellipse cx="32" cy="41" rx="10" ry="6" fill="#dff3fc" ${TB_K} stroke-width="1.6"/><path d="M25 41q7 4 14 0" fill="none" ${TB_K} stroke-width="1.6"/>`
    +tbAugen(24,30,16)+`<circle cx="32" cy="20" r="1.4" fill="${TB_D}"/>`+tbWangen(36,28,18)},
  Papagei:{bg:"#19b48f",svg:`<path d="M27 19c-2-8 0-13 4-15 0 5 2 8 4 9 1-5 4-8 8-8-2 4-2 9-4 14z" fill="#ffc531" ${TB_K}/>`+tbSchultern("#2f6fd6",`<path d="M14 66l6-12 6 12M50 66l-6-12-6 12" fill="#19b48f" ${TB_K} stroke-width="1.6"/>`)
    +tbKopf("#e8412c",16,15)+`<ellipse cx="25" cy="30" rx="6" ry="5" fill="#fff" ${TB_K} stroke-width="1.4"/><ellipse cx="39" cy="30" rx="6" ry="5" fill="#fff" ${TB_K} stroke-width="1.4"/>`
    +tbAugen(25,30,14,{r:2.3})+`<path d="M27 35c0-3 2.5-4 5-4s5 1 5 4c0 5-3 9-5 10 0-3-1.5-4-3-4.5-1.3-.5-2-2.5-2-5.5z" fill="#3a3550" ${TB_K} stroke-width="1.5"/><path d="M28 34.5c1-1.8 2.5-2.3 4-2.3s3 .5 4 2.3" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>`},
  Adler:{bg:"#2f9bd6",svg:tbSchultern("#7a4a24",`<path d="M10 66l8-12 4 6 4-8 6 8 6-8 4 8 4-6 8 12z" fill="#8f5a2c" ${TB_K} stroke-width="1.6"/>`)
    +`<path d="M15 33c0-11 8-18 17-18s17 7 17 18c0 4-1 8-4 11l-2 6H21l-2-6c-3-3-4-7-4-11z" fill="#fff" ${TB_K}/>`
    +`<path d="M26 34c0-3 3-5 6-5s9 2 9 6c0 5-4 9-7 11 1-3 0-5-2-6-3-1-6-3-6-6z" fill="#ffc531" ${TB_K} stroke-width="1.6"/>`
    +tbAugen(23,28,16,{r:2.5,brau:true})},
  Wolf:{bg:"#8a5bd6",svg:tbSaeuger({fell:"#8e93b0",schulter:"#767b98",ohr:tbOhrSpitz("#8e93b0","#f1eef8"),
    danach:`<path d="M18 33c4 1 9 4 14 10 5-6 10-9 14-10-1 8-6 14-14 14s-13-6-14-14z" fill="#e8e9f2" ${TB_K} stroke-width="1.6"/><path d="M32 19v8" stroke="#6a6f8c" stroke-width="3" stroke-linecap="round"/>`,sn:[0,0]}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"")},
  Bär:{bg:"#19b48f",svg:tbSaeuger({fell:"#a0663a",hell:"#e8c49a",schulter:"#8a5530",ohr:tbOhrRund("#a0663a","#e8c49a",6.5,20,19),sn:[8.5,6.5]})},
  Igel:{bg:"#ffc531",svg:`<path d="M8 40l3-8-5-5 7-3-2-8 8 1 1-8 7 4 5-6 5 6 7-4 1 8 8-1-2 8 7 3-5 5 3 8z" fill="#6b4a2e" ${TB_K}/>`
    +tbSchultern("#5a3d24")+`<ellipse cx="32" cy="37" rx="13" ry="11" fill="#f0d2a8" ${TB_K}/>`+`<circle cx="32" cy="40" r="2.8" fill="${TB_D}"/><circle cx="31.2" cy="39.2" r=".8" fill="#fff"/>`
    +tbAugen(26,34,12,{r:2.3})+tbWangen(41,20,22)},
  Otter:{bg:"#2f9bd6",svg:tbSaeuger({fell:"#8a5a34",hell:"#f2dcc0",schulter:"#74482a",ohr:tbOhrRund("#8a5a34","#5e3a20",3.6,23,18),sn:[11,7.5],
    danach:``}).replace(/(<path d="M28\.5 41)/,`<path d="M18 40h7M18 43l7-1M46 40h-7M46 43l-7-1" stroke="${TB_D}" stroke-width="1.1" stroke-linecap="round"/>$1`)},
  Leopard:{bg:"#8a5bd6",svg:tbSaeuger({fell:"#f6c453",hell:"#fff7df",schulter:"#e8b23e",ohr:tbOhrRund("#f6c453","#c98a2a",5,21,20),
    danach:`<g fill="none" stroke="#7a4a1c" stroke-width="1.8" stroke-linecap="round"><path d="M24 22a2 2 0 1 0 3 1M37 21a2 2 0 1 1-2 2M19 32a1.8 1.8 0 1 0 2.5 1M45 32a1.8 1.8 0 1 1-2.5 1M30 19.5h.1M34 25h.1"/></g>`})},
  Hirsch:{bg:"#19b48f",svg:`<path d="M22 20c-3-6-6-8-10-9M17 15c-1-3 0-6 1-8M14 12c-3-1-5 0-7 2M42 20c3-6 6-8 10-9M47 15c1-3 0-6-1-8M50 12c3-1 5 0 7 2" fill="none" stroke="#8a5a34" stroke-width="3.2" stroke-linecap="round"/>`
    +tbSaeuger({fell:"#c07a45",hell:"#f2dcc0",schulter:"#a8653a",ohr:tbOhrLang("#c07a45","#f2c7a8",-62),
    danach:`<circle cx="23" cy="20" r="1.2" fill="#fff"/><circle cx="41" cy="21" r="1.2" fill="#fff"/>`})},
  Gecko:{bg:"#ffc531",svg:tbSchultern("#2e9e5b",`<circle cx="22" cy="58" r="2" fill="#a6e07a"/><circle cx="42" cy="60" r="2" fill="#a6e07a"/>`)
    +`<ellipse cx="32" cy="36" rx="18" ry="13" fill="#46c26f" ${TB_K}/><circle cx="22" cy="25" r="7.5" fill="#46c26f" ${TB_K}/><circle cx="42" cy="25" r="7.5" fill="#46c26f" ${TB_K}/>`
    +tbAugen(22,25,20,{r:4.2,weiss:true})+`<path d="M20 39q12 8 24 0" fill="none" ${TB_K} stroke-width="1.8"/><circle cx="29" cy="33" r="1" fill="${TB_D}"/><circle cx="35" cy="33" r="1" fill="${TB_D}"/>`
    +`<circle cx="18" cy="35" r="1.6" fill="#a6e07a"/><circle cx="46" cy="36" r="1.6" fill="#a6e07a"/>`+tbWangen(40,30,17)},
  Krokodil:{bg:"#8a5bd6",svg:tbSchultern("#3c8a4a",`<path d="M22 50l3 4 3-4 3 4 3-4 3 4 3-4 3 4" fill="none" stroke="#a6e07a" stroke-width="1.8"/>`)
    +`<circle cx="23" cy="20" r="6.5" fill="#4fae5e" ${TB_K}/><circle cx="41" cy="20" r="6.5" fill="#4fae5e" ${TB_K}/>`
    +`<path d="M14 28c0-6 8-9 18-9s18 3 18 9v12c0 5-8 8-18 8s-18-3-18-8z" fill="#4fae5e" ${TB_K}/>`+tbAugen(23,20,18,{r:3.2,weiss:true})
    +`<path d="M15 38q17 6 34 0" fill="none" ${TB_K} stroke-width="1.8"/><path d="M20 39.5l1.5 3 1.5-2.6M42 39.5l1.5 2.6 1.5-3M30 41l2 3 2-3" fill="#fff" ${TB_K} stroke-width="1.2"/>`
    +`<circle cx="28" cy="28" r="1.2" fill="${TB_D}"/><circle cx="36" cy="28" r="1.2" fill="${TB_D}"/>`},
  Känguru:{bg:"#2f9bd6",svg:tbSaeuger({fell:"#d08a4e",hell:"#f6dcbc",schulter:"#b87440",ohr:tbOhrLang("#d08a4e","#f2b8a0",-18),sn:[9,7]})},
  Dino:{bg:"#f2643b",svg:`<path d="M20 22l2-8 5 6 5-9 5 9 5-6 2 8z" fill="#ffc531" ${TB_K}/>`+tbSchultern("#2aa58a",`<path d="M24 54c2 3 5 4 8 4s6-1 8-4" fill="none" stroke="#bff0d8" stroke-width="2"/>`)
    +`<ellipse cx="32" cy="34" rx="18" ry="15" fill="#34c09c" ${TB_K}/><path d="M17 38q15 9 30 0" fill="none" ${TB_K} stroke-width="1.8"/><path d="M24 40.5l1.5 2.6 1.5-2.2M37 40.5l1.5 2.2 1.5-2.6" fill="#fff" ${TB_K} stroke-width="1.2"/>`
    +tbAugen(24,29,16,{r:3})+`<circle cx="29" cy="35" r="1" fill="${TB_D}"/><circle cx="35" cy="35" r="1" fill="${TB_D}"/>`+tbWangen(36,32,16)},
  Drache:{bg:"#ffc531",svg:`<path d="M20 22l-6-13 11 7M44 22l6-13-11 7" fill="#fff1c4" ${TB_K}/>`+tbSchultern("#7a3fc0",`<path d="M8 58l8-8 4 6M56 58l-8-8-4 6" fill="#b48cf0" ${TB_K} stroke-width="1.6"/>`)
    +`<path d="M15 32c0-11 8-17 17-17s17 6 17 17c0 6-2 9-4 11l-2 6H21l-2-6c-2-2-4-5-4-11z" fill="#9a5ce0" ${TB_K}/>`
    +`<path d="M22 40c2 5 6 8 10 8s8-3 10-8z" fill="#d9c2ff" ${TB_K} stroke-width="1.6"/><circle cx="28.5" cy="43" r="1.1" fill="${TB_D}"/><circle cx="35.5" cy="43" r="1.1" fill="${TB_D}"/>`
    +tbAugen(24.5,30,15,{r:2.8,brau:true})+`<path d="M29 18l3-4 3 4" fill="#ffc531" ${TB_K} stroke-width="1.4"/>`},
  Zebra:{bg:"#f2643b",svg:`<path d="M24 16c2-6 5-9 8-10 3 1 6 4 8 10" fill="${TB_D}" ${TB_K}/>`+tbOhrLang("#fff","#f2b8c4",-35)+tbSchultern("#fff",`<path d="M12 60l8-6M18 64l6-8M52 60l-8-6M46 64l-6-8" stroke="${TB_D}" stroke-width="2.6" stroke-linecap="round"/>`)
    +`<path d="M18 30c0-9 6-15 14-15s14 6 14 15v8c0 6-6 10-14 10s-14-4-14-10z" fill="#fff" ${TB_K}/>`
    +`<path d="M19 26l6 1M18.5 31l5 .5M45 26l-6 1M45.5 31l-5 .5M28 17l1.5 5M36 17l-1.5 5" stroke="${TB_D}" stroke-width="2.4" stroke-linecap="round"/>`
    +`<ellipse cx="32" cy="41" rx="10" ry="6.5" fill="#4a4e70" ${TB_K} stroke-width="1.6"/><circle cx="28" cy="40" r="1.3" fill="#fff"/><circle cx="36" cy="40" r="1.3" fill="#fff"/>`+tbAugen(25,31,14)},
  Eichhörnchen:{bg:"#2f9bd6",svg:`<path d="M48 64c10-4 14-14 12-24-2-9-10-13-16-10 6 2 8 8 6 14-2 7-8 10-10 20z" fill="#e2702e" ${TB_K}/>`
    +tbSaeuger({fell:"#ee8a3c",hell:"#fff1dc",schulter:"#d8692a",ohr:`<path d="M17 25l-1-14 4-3 1 4 6 9zM47 25l1-14-4-3-1 4-6 9z" fill="#ee8a3c" ${TB_K}/>`,sn:[8,6]})},
  Fledermaus:{bg:"#ffc531",svg:`<path d="M2 60c4-10 10-14 18-14-2 4-1 8 2 10-6-1-10 1-12 6-2-3-5-4-8-2zM62 60c-4-10-10-14-18-14 2 4 1 8-2 10 6-1 10 1 12 6 2-3 5-4 8-2z" fill="#4a3a7a" ${TB_K}/>`
    +`<path d="M18 28L12 5l15 13zM46 28l6-23-15 13z" fill="#5c4a90" ${TB_K}/><path d="M18 22l-3-11 7 6zM46 22l3-11-7 6z" fill="#c9a6ff"/>`
    +tbSchultern("#4a3a7a")+tbKopf("#6a57a3",15,13,34)+tbAugen(25,32,14,{r:3})+`<path d="M29 38q3 2.5 6 0" fill="none" ${TB_K} stroke-width="1.5"/><path d="M29.5 38.5l1 2.5 1-2M34.5 38.5l-1 2.5-1-2" fill="#fff" stroke="${TB_D}" stroke-width=".8"/>`+tbWangen(37,26,19)},
  Schwan:{bg:"#2f6fd6",svg:tbSchultern("#f6f5fb",`<path d="M16 66c2-6 6-10 10-11M48 66c-2-6-6-10-10-11" fill="none" stroke="#c9c6dc" stroke-width="1.6"/>`)
    +`<path d="M25 50c0-6 2-9 2-14" fill="none" stroke="#1f2340" stroke-width="13" stroke-linecap="round"/><path d="M25 50c0-6 2-9 2-14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`
    +`<ellipse cx="31" cy="28" rx="12" ry="11" fill="#fff" ${TB_K}/><path d="M38 26c4-1 9 0 11 3-3 2-8 3-11 2z" fill="#ff8a2b" ${TB_K} stroke-width="1.6"/><path d="M36 24c2 0 3 2 3 4s-1 3-3 3z" fill="${TB_D}"/>`
    +`<circle cx="31" cy="25" r="2.4" fill="${TB_D}"/><circle cx="31.8" cy="24.2" r=".8" fill="#fff"/><circle cx="27" cy="31" r="2.5" fill="#ff7a8a" opacity=".4"/>`},
  Krake:{bg:"#19b48f",svg:`<g fill="#e35a9a" ${TB_K}><path d="M12 64c0-10 4-16 8-18 1 6-3 10-2 18z"/><path d="M22 66c-1-10 2-16 6-18 1 6-2 11 0 18z"/><path d="M42 66c1-10-2-16-6-18-1 6 2 11 0 18z"/><path d="M52 64c0-10-4-16-8-18-1 6 3 10 2 18z"/></g>`
    +`<g fill="#ffc2dd"><circle cx="17" cy="58" r="1.3"/><circle cx="25" cy="60" r="1.3"/><circle cx="39" cy="60" r="1.3"/><circle cx="47" cy="58" r="1.3"/></g>`
    +`<path d="M13 34c0-14 9-24 19-24s19 10 19 24c0 9-8 15-19 15s-19-6-19-15z" fill="#f06aa8" ${TB_K}/><circle cx="24" cy="20" r="2.2" fill="#ffc2dd"/><circle cx="40" cy="17" r="1.6" fill="#ffc2dd"/>`
    +tbAugen(24,33,16,{r:3.6,weiss:true})+`<path d="M28 41q4 3 8 0" fill="none" ${TB_K} stroke-width="1.6"/>`+tbWangen(39,30,17)},
  Skorpion:{bg:"#8a5bd6",svg:`<path d="M44 48c8-4 10-14 6-22-3-6-9-8-14-6" fill="none" stroke="#1f2340" stroke-width="8" stroke-linecap="round"/><path d="M44 48c8-4 10-14 6-22-3-6-9-8-14-6" fill="none" stroke="#e8973a" stroke-width="5" stroke-linecap="round"/>`
    +`<path d="M36 20l-6-4 1 7z" fill="#c23b2e" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M6 30c0-6 4-9 8-9l2 4-4 2 5 2c0 4-3 7-7 7-3 0-4-3-4-6zM58 30c0-6-4-9-8-9l-2 4 4 2-5 2c0 4 3 7 7 7 3 0 4-3 4-6z" fill="#f0a64a" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M14 36l6 6M50 36l-6 6" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M14 36l6 6M50 36l-6 6" stroke="#f0a64a" stroke-width="2.6" stroke-linecap="round"/>`
    +tbSchultern("#d07f28")+`<ellipse cx="32" cy="40" rx="13" ry="11" fill="#f0a64a" ${TB_K}/>`+tbAugen(26,38,12,{r:2.6})+`<path d="M29 44q3 2 6 0" fill="none" ${TB_K} stroke-width="1.5"/>`},
  Pferd:{bg:"#ffc531",svg:tbOhrSpitz("#9a5a2e","#d99a6a")+tbSchultern("#84492a")+`<path d="M22 14c4-4 10-5 14-2-2 2-3 4-3 7" fill="${TB_D}" ${TB_K}/>`
    +`<path d="M20 28c0-9 5-14 12-14s12 5 12 14v10c0 7-5 11-12 11s-12-4-12-11z" fill="#a8643a" ${TB_K}/><path d="M24 14c-1 6 1 10 4 12" fill="none" stroke="#3a2a40" stroke-width="3" stroke-linecap="round"/>`
    +`<ellipse cx="32" cy="42" rx="10" ry="7" fill="#e6b58a" ${TB_K} stroke-width="1.6"/><ellipse cx="28.5" cy="42" rx="1.4" ry="2" fill="${TB_D}"/><ellipse cx="35.5" cy="42" rx="1.4" ry="2" fill="${TB_D}"/>`
    +`<path d="M32 18l-2.5 4h5z" fill="#fff"/>`+tbAugen(25,28,14)},
  Dachs:{bg:"#19b48f",svg:tbOhrRund("#7a7a90","#4a4e70",4,23,18)+tbSchultern("#6a6a80")+tbKopf("#f6f5fb",16,14,33)
    +`<path d="M22 20c2 6 3 14 4 22-3 0-6-3-7-8-1-6 0-11 3-14zM42 20c-2 6-3 14-4 22 3 0 6-3 7-8 1-6 0-11-3-14z" fill="#2b2f4a"/>`
    +`<path d="M17 26c-1 4 0 9 2 12M47 26c1 4 0 9-2 12" fill="none" stroke="#8e8ea6" stroke-width="3" stroke-linecap="round"/>`
    +`<circle cx="25" cy="31" r="2.6" fill="#fff"/><circle cx="39" cy="31" r="2.6" fill="#fff"/><circle cx="25.4" cy="31" r="1.4" fill="${TB_D}"/><circle cx="38.6" cy="31" r="1.4" fill="${TB_D}"/>`
    +tbNase(38)+tbMund(42)},
  Waschbär:{bg:"#f2643b",svg:tbSaeuger({fell:"#9a98b0",schulter:"#7f7d96",ohr:tbOhrSpitz("#9a98b0","#f1eef8"),
    danach:`<path d="M15 31c3-5 9-6 13-3l4 2 4-2c4-3 10-2 13 3-3 5-8 6-12 4l-5-2-5 2c-4 2-9 1-12-4z" fill="#2b2f4a"/><path d="M24 36c2 5 5 8 8 8s6-3 8-8c-3 1-5 2-8 2s-5-1-8-2z" fill="#f6f5fb" ${TB_K} stroke-width="1.4"/><path d="M28 19c2 2 6 2 8 0" fill="none" stroke="#f6f5fb" stroke-width="2.4" stroke-linecap="round"/>`,
    augen:{r:2.4,f:"#fff"},sn:[0,0],wangen:false}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"").replace(/<circle cx="(\d+\.?\d*)" cy="30" r="2.4" fill="#fff"\/><circle cx="[\d.]+" cy="[\d.]+" r="[\d.]+" fill="#fff"\/>/g,`<circle cx="$1" cy="30" r="2.4" fill="#fff"/><circle cx="$1" cy="30" r="1.3" fill="${TB_D}"/>`)},
  Hummer:{bg:"#2f9bd6",svg:`<path d="M27 20C22 12 14 8 6 8M37 20c5-8 13-12 21-12" fill="none" stroke="#c23b2e" stroke-width="1.8" stroke-linecap="round"/>`
    +`<path d="M4 34c0-8 5-12 10-12l1 5-5 1 6 3c0 5-4 8-8 8-3 0-4-2-4-5zM60 34c0-8-5-12-10-12l-1 5 5 1-6 3c0 5 4 8 8 8 3 0 4-2 4-5z" fill="#e8412c" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M14 40l6 4M50 40l-6 4" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M14 40l6 4M50 40l-6 4" stroke="#e8412c" stroke-width="2.6" stroke-linecap="round"/>`
    +tbSchultern("#c9321f",`<path d="M20 56h24M18 61h28" stroke="#9a2416" stroke-width="1.6"/>`)+`<path d="M21 34c0-9 5-14 11-14s11 5 11 14c0 7-5 12-11 12s-11-5-11-12z" fill="#f05a3c" ${TB_K}/>`
    +`<path d="M27 23v-5M37 23v-5" ${TB_K}/>`+tbAugen(27,17,10,{r:2.6,weiss:true})+`<path d="M28 38q4 3 8 0" fill="none" ${TB_K} stroke-width="1.6"/>`+tbWangen(35,20,22)},
  Krabbe:{bg:"#8a5bd6",svg:`<path d="M6 26c-2-7 2-12 7-12l1 5-4 1 6 2c1 5-2 9-6 9-2 0-3-2-4-5zM58 26c2-7-2-12-7-12l-1 5 4 1-6 2c-1 5 2 9 6 9 2 0 3-2 4-5z" fill="#ff7a3c" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M13 31l5 6M51 31l-5 6" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M13 31l5 6M51 31l-5 6" stroke="#ff7a3c" stroke-width="2.6" stroke-linecap="round"/>`
    +`<g stroke="#1f2340" stroke-width="2" stroke-linecap="round"><path d="M12 50l-6 5M13 55l-5 6M52 50l6 5M51 55l5 6"/></g>`
    +`<path d="M27 30v-8M37 30v-8" ${TB_K}/><ellipse cx="32" cy="44" rx="20" ry="14" fill="#ff8a4a" ${TB_K}/>`+tbAugen(27,21,10,{r:3,weiss:true})
    +`<path d="M26 46q6 5 12 0" fill="none" ${TB_K} stroke-width="1.8"/>`+tbWangen(44,24,20)}
};
const figurBild=(name,px=48)=>{const f=FIGUREN[name];if(!f)return null;
  return`<svg class="fig-svg" viewBox="0 0 64 64" width="${px}" height="${px}" aria-hidden="true"><defs><clipPath id="tbc"><circle cx="32" cy="32" r="30"/></clipPath></defs>
    <circle cx="32" cy="32" r="30" fill="${f.bg}"/><circle cx="32" cy="26" r="22" fill="#fff" opacity=".14"/><g clip-path="url(#tbc)">${f.svg}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#1f2340" stroke-width="2.5"/></svg>`};

/* =====================================================================
   Spezial-Bausteine: Robo, Binär, Caesar, Automat, Ampel, Entscheidungsbaum, KI, Passwort, Auswählen
   ===================================================================== */

/* ---------- Auswählen: alle passenden Karten antippen (Mehrfachauswahl) ----------
   auswaehlen({titel,punkte,merke,text,karten:[["Text/HTML",true,"warum"],…]}) */
function auswaehlen({titel,punkte=10,merke,text,karten,spalten,art="Auswählen"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.an=d.an||[];if(!d.reihe){d.reihe=mischen(karten.map((_,i)=>i));ctx.speichern()}
  const n=karten.filter(k=>k[1]).length;let falsch=new Set();
  const zeichne=()=>{
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Tippe alle passenden Karten an · ${n} sind richtig · ausgewählt: ${d.an.length}</p>
      <div class="wahlkarten"${spalten?` style="grid-template-columns:repeat(auto-fill,minmax(${spalten},1fr))"`:""}>${d.reihe.map(i=>`<button class="wkarte${d.an.includes(i)?" an":""}${falsch.has(i)?" falsch":""}" data-i="${i}">${karten[i][0]}</button>`).join("")}</div>${MLD}`;
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=d.an.indexOf(i);if(k<0)d.an.push(i);else d.an.splice(k,1);falsch.clear();ctx.speichern();zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{const zuviel=d.an.filter(i=>!karten[i][1]),fehlt=karten.map((k,i)=>k[1]&&!d.an.includes(i)?i:-1).filter(i=>i>=0);
    const w=karten.filter(k=>k[1]&&k[2]);
    const r=bewerte(ctx,el,{leer:!d.an.length,leerText:"Tippe zuerst die passenden Karten an.",fehler:zuviel.length+fehlt.length,stand:d.an.slice().sort().join(),punkte,
      okText:`Richtig!${w.length?`<ul class="warum">${w.map(k=>`<li>${k[0]} – ${k[2]}</li>`).join("")}</ul>`:""}`,markiere:()=>{falsch=new Set(zuviel);zeichne()}});
    if(!r&&!zuviel.length&&fehlt.length)meldung(el,false,`Gut so weit! Es fehlen noch <b>${fehlt.length}</b>.`);
    return r};
  ctx.loesung=()=>{d.an=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   🤖 Robo-Labyrinth. Karte: # Wand, . Weg, S Start, Z Ziel ⭐, M Münze 🪙 (alle einsammeln)
   Programm-Text für Vorgabe/Lösung: "R R D 3x(R D) U"  (R rechts, L links, U hoch, D runter)
   ===================================================================== */
const RB={U:["↑",0,-1],D:["↓",0,1],L:["←",-1,0],R:["→",1,0]};
function roboParse(t){const out=[];const re=/(\d+)x\(([^)]*)\)|([UDLR])/g;let m;
  while((m=re.exec(t||""))){if(m[3])out.push({c:m[3]});else out.push({w:+m[1],k:m[2].trim().split(/\s+/).filter(Boolean).map(c=>({c}))})}return out}
const roboFlach=p=>p.flatMap(t=>t.w?Array.from({length:t.w},()=>t.k.map(x=>x.c)).flat():[t.c]);
const roboZahl=p=>p.reduce((a,t)=>a+(t.w?1+t.k.length:1),0);
function robo({titel,punkte=10,merke,text,karte,max,schleifen,vorgabe,loesung}){return{titel,punkte,merke,zeige(el,ctx){
  const H=karte.length,W=karte[0].length,feld=karte.map(r=>[...r]);
  let sx,sy;feld.forEach((r,y)=>r.forEach((c,x)=>{if(c==="S"){sx=x;sy=y}}));
  const muenzen=[];feld.forEach((r,y)=>r.forEach((c,x)=>{if(c==="M")muenzen.push(y*W+x)}));
  const d=ctx.daten;if(!d.prog){d.prog=roboParse(vorgabe);ctx.speichern()}
  let pos=[sx,sy],spur=[],gesammelt=new Set(),laeuft=null,crash=null,offen=d.offen??null;
  const simuliere=()=>{let x=sx,y=sy;const sp=[],ge=new Set();const fl=roboFlach(d.prog);
    for(let i=0;i<fl.length;i++){const [,dx,dy]=RB[fl[i]];const nx=x+dx,ny=y+dy;
      if(ny<0||ny>=H||nx<0||nx>=W||feld[ny][nx]==="#")return{ok:false,crash:[nx,ny],x,y,sp,ge,schritt:i};
      x=nx;y=ny;sp.push(y*W+x);if(feld[y][x]==="M")ge.add(y*W+x);
      if(feld[y][x]==="Z"&&ge.size===muenzen.length)return{ok:true,x,y,sp,ge,schritt:i}}
    return{ok:false,x,y,sp,ge,ende:true}};
  const zelle=(c,x,y)=>{const k=y*W+x,hier=pos[0]===x&&pos[1]===y;
    let inh=c==="#"?"":c==="Z"?"⭐":c==="M"&&!gesammelt.has(k)?"🪙":"";
    if(hier)inh=crash?"💥":"🤖";
    return`<span class="rz${c==="#"?" wand":""}${spur.includes(k)?" spur":""}${crash&&crash[0]===x&&crash[1]===y?" crash":""}">${inh}</span>`};
  const chips=()=>d.prog.map((t,i)=>t.w?`<span class="schleife${offen===i?" offen":""}"><span class="sk">🔁 <button data-wm="${i}">−</button><b>${t.w}×</b><button data-wp="${i}">+</button></span>${t.k.map((x,j)=>`<button class="bef" data-li="${i}" data-lj="${j}">${RB[x.c][0]}</button>`).join("")}${offen===i?`<button class="zu-btn" data-zu="${i}">✔ fertig</button>`:""}<button class="weg-btn" data-wl="${i}" title="Schleife löschen">✕</button></span>`
    :`<button class="bef" data-i="${i}" title="Löschen">${RB[t.c][0]}</button>`).join("");
  const zeichne=()=>{
    const n=roboZahl(d.prog);
    el.innerHTML=kopfText(text)+`<div class="robo">
      <div class="rfeld" style="grid-template-columns:repeat(${W},1fr)">${feld.map((r,y)=>r.map((c,x)=>zelle(c,x,y)).join("")).join("")}</div>
      <div class="rsteuer">
        <p class="eyebrow">Dein Programm · ${n} Befehle${max?` · höchstens ${max}`:""}${muenzen.length?` · sammle alle 🪙`:""}</p>
        <div class="rprog">${chips()||`<span class="muted">Noch leer – tippe unten auf die Pfeile.</span>`}</div>
        <div class="rknoepfe">${Object.entries(RB).map(([k,[i]])=>`<button class="btn ghost rk" data-add="${k}" ${laeuft?"disabled":""}>${i}</button>`).join("")}
          ${schleifen?`<button class="btn ghost rk breit" id="rloop" ${laeuft||offen!=null?"disabled":""}>Wiederhole …</button>`:""}</div>
        <div class="row"><button class="btn" id="rstart" ${laeuft?"disabled":""}>Start</button><button class="btn ghost" id="rleer" ${laeuft?"disabled":""}>Alles löschen</button></div>
        <p class="muted small">Tippe auf einen Befehl im Programm, um ihn zu löschen.</p>
      </div></div>${MLD}`;
    const neu=()=>{crash=null;pos=[sx,sy];spur=[];gesammelt=new Set();d.ok=false;ctx.speichern();zeichne()};
    el.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const c=b.dataset.add;if(offen!=null&&d.prog[offen])d.prog[offen].k.push({c});else d.prog.push({c});neu()});
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{d.prog.splice(+b.dataset.i,1);if(offen!=null&&offen>=d.prog.length)offen=null;d.offen=offen;neu()});
    el.querySelectorAll("[data-li]").forEach(b=>b.onclick=()=>{d.prog[+b.dataset.li].k.splice(+b.dataset.lj,1);neu()});
    el.querySelectorAll("[data-wm]").forEach(b=>b.onclick=()=>{const t=d.prog[+b.dataset.wm];t.w=Math.max(2,t.w-1);neu()});
    el.querySelectorAll("[data-wp]").forEach(b=>b.onclick=()=>{const t=d.prog[+b.dataset.wp];t.w=Math.min(9,t.w+1);neu()});
    el.querySelectorAll("[data-wl]").forEach(b=>b.onclick=()=>{d.prog.splice(+b.dataset.wl,1);offen=null;d.offen=null;neu()});
    el.querySelectorAll("[data-zu]").forEach(b=>b.onclick=()=>{offen=null;d.offen=null;neu()});
    const lp=el.querySelector("#rloop");if(lp)lp.onclick=()=>{d.prog.push({w:2,k:[]});offen=d.prog.length-1;d.offen=offen;neu()};
    el.querySelector("#rleer").onclick=()=>{d.prog=[];offen=null;d.offen=null;neu()};
    el.querySelector("#rstart").onclick=()=>{if(!d.prog.length)return meldung(el,false,"Dein Programm ist noch leer. Tippe auf die Pfeile!");
      if(d.prog.some(t=>t.w&&!t.k.length))return meldung(el,false,"In deiner 🔁 Schleife steht noch nichts drin.");
      offen=null;d.offen=null;const r=simuliere(),fl=roboFlach(d.prog);let i=0;crash=null;pos=[sx,sy];spur=[];gesammelt=new Set();
      const bis=r.ok||r.ende?r.sp.length:r.schritt;
      laeuft=setInterval(()=>{
        if(i<bis){const k=r.sp[i];pos=[k%W,Math.floor(k/W)];spur.push(k);if(r.ge.has(k))gesammelt.add(k);i++;zeichne();return}
        clearInterval(laeuft);laeuft=null;
        if(!r.ok&&!r.ende){crash=r.crash;pos=[r.x,r.y];zeichne();d.fehlLauf=(d.fehlLauf||0)+1;if(d.fehlLauf%2===0)ctx.fehler();
          meldung(el,false,"💥 Bumm! Der Roboter ist gegen eine Wand gefahren. Finde den Fehler in deinem Programm und probier es noch mal.");return}
        zeichne();
        if(!r.ok){d.fehlLauf=(d.fehlLauf||0)+1;if(d.fehlLauf%2===0)ctx.fehler();
          meldung(el,false,muenzen.length&&r.ge.size<muenzen.length&&feld[r.y][r.x]==="Z"?"Du bist am Ziel, aber es fehlen noch Münzen 🪙!":"Das Programm ist zu Ende, aber der Roboter ist noch nicht beim ⭐. Was fehlt noch?");return}
        if(max&&roboZahl(d.prog)>max){meldung(el,false,`⭐ Ziel erreicht! Aber du hast <b>${roboZahl(d.prog)} Befehle</b> gebraucht. Schaffst du es mit höchstens <b>${max}</b>?${schleifen?" Tipp: Nimm 🔁 Wiederhole!":""}`);return}
        d.ok=true;ctx.speichern();meldung(el,true,`⭐ Ziel erreicht! Super programmiert. Tippe auf „Weiter“.`)},300);
      ctx.beimVerlassen(()=>{clearInterval(laeuft)});zeichne()};
  };
  zeichne();
  ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Bring den Roboter zuerst mit Start zum ⭐.");return false};
  ctx.loesung=()=>{d.prog=roboParse(loesung);offen=null;d.offen=null;const r=simuliere();pos=[r.x,r.y];spur=r.sp;gesammelt=r.ge;d.ok=r.ok&&(!max||roboZahl(d.prog)<=max);if(!d.ok)console.warn("ROBO-LOESUNG FALSCH",titel);ctx.speichern();zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   0️⃣ Binär-Karten (16, 8, 4, 2, 1): Karten umdrehen, bis die Zahl stimmt
   ===================================================================== */
const PUNKTE_HTML=n=>`<span class="bpunkte">${"●".repeat(n)}</span>`;
function binaerTresor({titel,punkte=15,merke,text,zahlen,hilfe=true,stellen=5}){return{titel,punkte,merke,zeige(el,ctx){
  const werte=Array.from({length:stellen},(_,i)=>2**(stellen-1-i));
  const d=ctx.daten;d.i=d.i||0;d.k=d.k||werte.map(()=>0);
  const zeichne=()=>{
    if(d.i>=zahlen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">🔓 Alle Tresore offen! Tippe auf „Weiter“.</div>`;return}
    const sum=werte.reduce((a,w,i)=>a+(d.k[i]?w:0),0),ziel=zahlen[d.i];
    el.innerHTML=kopfText(text)+`<div class="tresor"><span class="tico">${sum===ziel?"🔓":"🔒"}</span><div><p class="eyebrow">Tresor ${d.i+1} von ${zahlen.length}</p><h2 style="margin:0">Geheimzahl: ${ziel}</h2></div></div>
      <div class="bkarten">${werte.map((w,i)=>`<button class="bkarte${d.k[i]?" auf":""}" data-k="${i}"><span class="bwert">${w}</span>${d.k[i]?PUNKTE_HTML(w):`<span class="brueck">aus</span>`}</button>`).join("")}</div>
      <div class="bbits">${werte.map((w,i)=>`<span>${d.k[i]?1:0}</span>`).join("")}</div>
      ${hilfe?`<p class="bsum">Punkte zusammen: <b>${sum}</b>${sum>ziel?" – zu viel!":""}</p>`:`<p class="muted">Zähl selbst die Punkte zusammen!</p>`}${MLD}`;
    el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const i=+b.dataset.k;d.k[i]=d.k[i]?0:1;ctx.speichern();
      const s=werte.reduce((a,w,j)=>a+(d.k[j]?w:0),0);zeichne();
      if(s===zahlen[d.i]){meldung(el,true,`🔓 Tresor offen! ${zahlen[d.i]} heißt in Binär: <b>${d.k.join("")}</b>`);d.i++;d.k=werte.map(()=>0);ctx.speichern();
        setTimeout(()=>{zeichne();if(d.i>=zahlen.length)ctx.geschafft(punkte)},1400)}});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.i>=zahlen.length){ctx.geschafft(punkte);return true}meldung(el,false,`Öffne zuerst alle Tresore. Noch ${zahlen.length-d.i}.`);return false};
  ctx.loesung=()=>{d.i=zahlen.length;zeichne()};
}}}
const bitsHTML=bits=>`<div class="bkarten klein">${[...bits].map((b,i)=>{const w=2**(bits.length-1-i);return`<span class="bkarte${b==="1"?" auf":""}"><span class="bwert">${w}</span>${b==="1"?PUNKTE_HTML(w):`<span class="brueck">aus</span>`}</span>`}).join("")}</div><div class="bbits">${[...bits].map(b=>`<span>${b}</span>`).join("")}</div>`;

/* =====================================================================
   🔤 Caesar-Rad: Buchstaben um eine Zahl verschieben
   caesarRad({titel,punkte,merke,text,wort:"KDOOR",schluessel:3,modus:"ent"|"ver"|"knacken",antwort:"HALLO"})
   ===================================================================== */
const ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const verschiebe=(t,k)=>t.toUpperCase().replace(/[A-Z]/g,c=>ABC[(ABC.indexOf(c)+k+260)%26]);
function caesarRad({titel,punkte=10,merke,text,wort,schluessel,modus="ent",antwort}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;if(d.k==null)d.k=modus==="knacken"?0:schluessel;
  const zeichne=()=>{
    el.innerHTML=kopfText(text)+`<div class="crad">
      <div class="crow"><span class="clab">Normal</span>${[...ABC].map((c,i)=>`<span data-sp="${i}">${c}</span>`).join("")}</div>
      <div class="crow geheim"><span class="clab">Geheim</span>${[...ABC].map((c,i)=>`<span data-sp="${i}">${ABC[(i+d.k)%26]}</span>`).join("")}</div>
      <div class="ckey">${modus==="knacken"?`<button class="btn ghost klein-btn" id="cm">◀</button>`:""}<b>Schlüssel: ${d.k}</b>${modus==="knacken"?`<button class="btn ghost klein-btn" id="cp">▶</button>`:""}</div></div>
      <div class="cwort"><span class="muted">${modus==="ver"?"Normaler Text":"Geheimtext"}:</span> <b>${wort}</b>${modus==="knacken"?`<br><span class="muted">Mit Schlüssel ${d.k} ergibt das:</span> <b class="cvor">${verschiebe(wort,-d.k)}</b>`:""}</div>
      <div class="eing"><input type="text" autocomplete="off" spellcheck="false" placeholder="${modus==="ver"?"Geheimtext":"Lösungswort"}" value="${esc(d.v||"")}"></div>${MLD}`;
    const inp=el.querySelector(".eing input");inp.oninput=()=>{d.v=inp.value;ctx.speichern()};
    inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
    el.querySelectorAll(".crow [data-sp]").forEach(x=>x.onclick=()=>{const an=x.classList.contains("an");el.querySelectorAll(".crow .an").forEach(y=>y.classList.remove("an"));
      if(!an)el.querySelectorAll(`.crow [data-sp="${x.dataset.sp}"]`).forEach(y=>y.classList.add("an"))});
    const m=el.querySelector("#cm"),p=el.querySelector("#cp");
    if(m)m.onclick=()=>{d.k=(d.k+25)%26;ctx.speichern();zeichne()};if(p)p.onclick=()=>{d.k=(d.k+1)%26;ctx.speichern();zeichne()};
  };
  zeichne();
  ctx.pruefer=()=>{const v=(el.querySelector(".eing input").value||"").toUpperCase().replace(/\s+/g,"");
    return bewerte(ctx,el,{leer:!v,leerText:"Tippe zuerst deine Lösung ins Feld.",fehler:v===antwort.replace(/\s+/g,"")?0:1,stand:v,punkte,okText:"Richtig entschlüsselt."})};
  ctx.loesung=()=>{d.v=antwort;if(modus==="knacken")d.k=schluessel;zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   🥤 Automat: Zustände, Knöpfe, Übergänge. Ziele erreichen durch Ausprobieren.
   automat({titel,punkte,merke,text,zustaende:{id:["Name","ico","Anzeige"]},start,knoepfe:[["id","Beschriftung"]],
            ueber:{"zustand|knopf":"neu"},ziele:[["Text",log=>bool]]})
   ===================================================================== */
function automat({titel,punkte=15,merke,text,zustaende,start,knoepfe,ueber,ziele,diagramm=true}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.z=d.z||start;d.log=d.log||[];
  const zeichne=(blitz)=>{
    const erfuellt=ziele.map(([,f])=>d.alle||f(d.log));
    el.innerHTML=kopfText(text)+`<div class="automat">
      <div class="zustaende">${Object.entries(zustaende).map(([id,[n,ico]])=>`<div class="zst${d.z===id?" jetzt":""}"><span>${ico}</span><b>${n}</b></div>`).join("")}</div>
      <div class="anzeige${blitz?" blitz":""}">${zustaende[d.z][2]||""}</div>
      <div class="aknoepfe">${knoepfe.map(([id,t])=>`<button class="btn ghost" data-kn="${id}">${t}</button>`).join("")}<button class="btn ghost" id="areset">Neu starten</button></div>
      ${diagramm?`<details class="diagramm"><summary>📋 So arbeitet der Automat (Zustandsdiagramm)</summary><ul>${Object.entries(ueber).map(([k,neu])=>{const [z,kn]=k.split("|");return`<li><b>${zustaende[z][1]} ${zustaende[z][0]}</b> → bei <b>${(kn==="*"?"jedem anderen Knopf":knoepfe.find(x=>x[0]===kn)[1])}</b> → <b>${zustaende[neu][1]} ${zustaende[neu][0]}</b></li>`}).join("")}</ul><p class="muted small">Alles, was hier nicht steht, ändert nichts.</p></details>`:""}
      <p class="eyebrow" style="margin-top:14px">Deine Aufträge</p>
      <ul class="ziele">${ziele.map(([t],i)=>`<li class="${erfuellt[i]?"ok":""}">${erfuellt[i]?"✅":"⬜"} ${t}</li>`).join("")}</ul></div>${MLD}`;
    el.querySelectorAll("[data-kn]").forEach(b=>b.onclick=()=>{const kn=b.dataset.kn,neu=ueber[d.z+"|"+kn]||ueber[d.z+"|*"]||d.z;
      d.log.push({von:d.z,kn,nach:neu});d.z=neu;ctx.speichern();zeichne(true);
      if(ziele.every(([,f])=>f(d.log))){d.alle=true;ctx.speichern();meldung(el,true,"✅ Alle Aufträge erledigt! Tippe auf „Weiter“.")}});
    el.querySelector("#areset").onclick=()=>{d.z=start;d.log.push({von:"neu",kn:"reset",nach:start});ctx.speichern();zeichne()};
  };
  zeichne();
  ctx.pruefer=()=>{const off=d.alle?0:ziele.filter(([,f])=>!f(d.log)).length;if(!off){ctx.geschafft(punkte);return true}
    meldung(el,false,`Noch <b>${off}</b> ${off===1?"Auftrag":"Aufträge"} offen. Probier die Knöpfe aus!`);return false};
  ctx.loesung=()=>{d.alle=true;zeichne()};
}}}
/* Hilfen für Ziele: Gab es den Übergang von → nach über Knopf? */
const gab=(von,kn,nach)=>log=>log.some(e=>(von==null||e.von===von)&&(kn==null||e.kn===kn)&&(nach==null||e.nach===nach));

/* ---------- 🚦 Ampel bauen: für jede Phase die richtigen Lampen einschalten ---------- */
function ampelBauen({titel,punkte=15,merke,text,phasen,namen}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.a=d.a||phasen.map(()=>[0,0,0]);let falsch=new Set(),spiel=null,an=-1;
  const FARB=["#ff3b30","#ffcc00","#34c759"];
  const zeichne=()=>{
    el.innerHTML=kopfText(text)+`<div class="ampeln">${d.a.map((p,i)=>`<div class="ampelbox${falsch.has(i)?" falsch":""}${an===i?" spielt":""}"><p class="eyebrow">${i+1}. ${namen[i]}</p><div class="ampel">${p.map((v,j)=>`<button class="lampe-a${v?" an":""}" data-p="${i}" data-l="${j}" style="--lc:${FARB[j]}"></button>`).join("")}</div></div>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="btn ghost" id="abspiel">Ampel abspielen</button></div>${MLD}`;
    el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const i=+b.dataset.p,j=+b.dataset.l;d.a[i][j]=d.a[i][j]?0:1;falsch.delete(i);ctx.speichern();zeichne()});
    el.querySelector("#abspiel").onclick=()=>{clearInterval(spiel);let k=0;an=0;zeichne();spiel=setInterval(()=>{k++;if(k>=d.a.length*2){clearInterval(spiel);an=-1}else an=k%d.a.length;zeichne()},900)};
  };
  ctx.beimVerlassen(()=>clearInterval(spiel));
  zeichne();
  ctx.pruefer=()=>{const fs=phasen.map((p,i)=>p.join()===d.a[i].join()?-1:i).filter(i=>i>=0);
    return bewerte(ctx,el,{leer:d.a.every(p=>!p.some(Boolean)),leerText:"Schalte zuerst die Lampen ein.",fehler:fs.length,stand:JSON.stringify(d.a),punkte,okText:"Richtig. Deine Ampel arbeitet wie ein echter Automat. 🚦",markiere:()=>{falsch=new Set(fs);zeichne()}})};
  ctx.loesung=()=>{d.a=phasen.map(p=>p.slice());zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   🌳 Entscheidungsbaum
   Baum: {t:"Frage?",f:"merkmal",ja:{…}|{blatt:"Name",ico},nein:{…}}
   ===================================================================== */
function baumHTML(knoten,pfad,weg=""){
  if(knoten.blatt)return`<div class="bk blatt${pfad.startsWith(weg)&&pfad.length===weg.length?" jetzt":""}"><span>${knoten.ico||""}</span>${knoten.blatt}</div>`;
  const aktiv=pfad===weg;
  return`<div class="bzweig"><div class="bk frage${aktiv?" jetzt":""}${pfad.startsWith(weg)&&!aktiv?" weg":""}">${knoten.t}</div>
    <div class="bkinder"><div><span class="bj">ja</span>${baumHTML(knoten.ja,pfad,weg+"j")}</div><div><span class="bj nein">nein</span>${baumHTML(knoten.nein,pfad,weg+"n")}</div></div></div>`;
}
function baumFolgen({titel,punkte=15,merke,text,baum,dinge}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.i=d.i||0;d.pfad=d.pfad||"";
  const knotenBei=p=>[...p].reduce((k,c)=>c==="j"?k.ja:k.nein,baum);
  const zeichne=()=>{
    if(d.i>=dinge.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alles einsortiert! Tippe auf „Weiter“.</div><div class="baum">${baumHTML(baum,"x")}</div>`;return}
    const ding=dinge[d.i],k=knotenBei(d.pfad);
    el.innerHTML=kopfText(text)+`<div class="szene"><span class="sz-bild">${ding.ico}</span><div class="sz-text"><p class="eyebrow">Ding ${d.i+1} von ${dinge.length}</p><b style="font-size:1.25rem">${ding.name}</b></div></div>
      ${k.blatt?`<div class="row"><button class="btn" id="naechst">${d.i+1<dinge.length?"Nächstes Ding ▶":"Fertig ✔"}</button></div>`
        :`<p class="frage">${k.t}</p><div class="antworten"><button class="antwort" data-a="j">Ja</button><button class="antwort" data-a="n">Nein</button></div>`}
      <div class="baum">${baumHTML(baum,d.pfad)}</div>${MLD}`;
    if(k.blatt){meldung(el,!ding.hinweis,`${ding.ico} ${ding.name} landet bei <b>${k.ico||""} ${k.blatt}</b>.${ding.hinweis?" "+ding.hinweis:" ✔️"}`);
      el.querySelector("#naechst").onclick=()=>{d.i++;d.pfad="";ctx.speichern();zeichne();if(d.i>=dinge.length)ctx.geschafft(punkte)};return}
    el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const ja=b.dataset.a==="j",richtig=!!ding.eig[k.f];
      if(ja!==richtig){ctx.fehler();meldung(el,false,`Hmm, stimmt das? Denk noch mal nach: ${ding.ico} <b>${ding.name}</b> – ${k.t}`);return}
      d.pfad+=b.dataset.a;ctx.speichern();zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{if(d.i>=dinge.length){ctx.geschafft(punkte);return true}meldung(el,false,"Sortiere zuerst alle Dinge mit dem Baum ein.");return false};
  ctx.loesung=()=>{d.i=dinge.length;zeichne()};
}}}
/* Baum selbst bauen: Wurzel + 2 Unterfragen, 4 Blätter. Jedes Blatt soll genau ein Ding bekommen. */
function baumBauen({titel,punkte=20,merke,text,fragen,dinge}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.w=d.w??null;d.j=d.j??null;d.n=d.n??null;let wahl="w";
  const teile=(liste,f)=>[liste.filter(x=>x.eig[f]),liste.filter(x=>!x.eig[f])];
  const blaetter=()=>{if(d.w==null)return null;const [ja,nein]=teile(dinge,fragen[d.w].f);
    return[d.j!=null?teile(ja,fragen[d.j].f):[ja,null],d.n!=null?teile(nein,fragen[d.n].f):[nein,null]]};
  const zeichne=()=>{
    const b=blaetter(),feldF=k=>d[k]!=null?fragen[d[k]].t:"❓ Frage wählen";
    const blatt=l=>l==null?"":`<div class="bk blatt${l.length===1?" gut":l.length>1?" voll":""}">${l.map(x=>x.ico).join(" ")||"leer"}</div>`;
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Diese Tiere sollen am Ende einzeln in den Blättern landen: ${dinge.map(x=>x.ico+" "+x.name).join(" · ")}</p>
      <div class="baum bauen"><div class="bzweig"><div class="bstart">${dinge.map(x=>x.ico).join("")}</div><button class="bk frage${wahl==="w"?" jetzt":""}" data-feld="w">${feldF("w")}</button>
        <div class="bkinder"><div><span class="bj">ja</span><div class="bzweig"><button class="bk frage${wahl==="j"?" jetzt":""}" data-feld="j">${feldF("j")}</button>
          ${b?`<div class="bkinder"><div><span class="bj">ja</span>${blatt(b[0][0])}</div><div><span class="bj nein">nein</span>${blatt(b[0][1])}</div></div>`:""}</div></div>
        <div><span class="bj nein">nein</span><div class="bzweig"><button class="bk frage${wahl==="n"?" jetzt":""}" data-feld="n">${feldF("n")}</button>
          ${b?`<div class="bkinder"><div><span class="bj">ja</span>${blatt(b[1][0])}</div><div><span class="bj nein">nein</span>${blatt(b[1][1])}</div></div>`:""}</div></div></div></div></div>
      <p class="eyebrow">Tippe oben ein Fragefeld an, dann hier eine Frage</p>
      <div class="karten">${fragen.map((f,i)=>`<button class="karte" data-fr="${i}">${f.t}</button>`).join("")}</div>${MLD}`;
    el.querySelectorAll("[data-feld]").forEach(x=>x.onclick=()=>{wahl=x.dataset.feld;zeichne()});
    el.querySelectorAll("[data-fr]").forEach(x=>x.onclick=()=>{d[wahl]=+x.dataset.fr;wahl=wahl==="w"?"j":wahl==="j"?"n":"w";ctx.speichern();zeichne()});
  };
  zeichne();
  const gut=()=>{const b=blaetter();return b&&b.every(([a,c])=>c&&a.length===1&&c.length===1)};
  ctx.pruefer=()=>bewerte(ctx,el,{leer:d.w==null||d.j==null||d.n==null,leerText:"Setze zuerst in alle drei Felder eine Frage.",fehler:gut()?0:1,stand:[d.w,d.j,d.n].join(),punkte,
    okText:"Richtig. Dein Baum kann jedes Tier erkennen – so ähnlich lernt eine KI. 🌳"});
  ctx.loesung=()=>{for(let w=0;w<fragen.length;w++)for(let j=0;j<fragen.length;j++)for(let n=0;n<fragen.length;n++){d.w=w;d.j=j;d.n=n;if(gut())return zeichne()}};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   🧠 KI-Zeichenerkennung: Das Kind malt, die „KI“ vergleicht mit gelernten Mustern und rät.
   ===================================================================== */
const KI_MUSTER={
  "❤️ Herz":["00000000","01100110","11111111","11111111","01111110","00111100","00011000","00000000"],
  "🏠 Haus":["00011000","00111100","01111110","11111111","01000010","01011010","01011010","01111110"],
  "🙂 Gesicht":["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"],
  "⬆️ Pfeil":["00011000","00111100","01111110","11111111","00011000","00011000","00011000","00011000"],
  "🌲 Baum":["00011000","00111100","01111110","00111100","01111110","11111111","00011000","00011000"],
  "➕ Plus":["00011000","00011000","00011000","11111111","11111111","00011000","00011000","00011000"],
};
function kiRaten(werte){
  /* Vergleich mit jedem gelernten Muster, auch um 1 Kästchen verschoben (Jaccard: gemeinsame / alle schwarzen Kästchen) */
  const t=Object.entries(KI_MUSTER).map(([n,m])=>{let best=0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let schnitt=0,verein=0;
      for(let y=0;y<8;y++)for(let x=0;x<8;x++){const sx=x-dx,sy=y-dy;const v=sx>=0&&sx<8&&sy>=0&&sy<8?+m[sy][sx]:0,w=werte[y*8+x]?1:0;
        if(v&&w)schnitt++;if(v||w)verein++}
      if(verein)best=Math.max(best,schnitt/verein)}
    return[n,best]});
  return t.sort((a,b)=>b[1]-a[1])}
function kiZeichnen({titel,punkte=15,merke,text,ziel=3}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.erkannt=d.erkannt||[];
  el.innerHTML=kopfText(text)+`<div class="paar" style="margin-top:12px"><div><p class="eyebrow">Mal hier</p><div id="kz"></div>
      <div class="row" style="margin-top:10px"><button class="btn ghost" id="kzl">Löschen</button></div></div>
    <div><p class="eyebrow">🤖 Die KI denkt …</p><div class="kidenk" id="kd"></div>
      <p class="eyebrow" style="margin-top:12px">Erkannt (${ziel} verschiedene schaffen)</p><div class="kierk" id="ke"></div></div></div>${MLD}`;
  const r=pixelRaster({w:8,h:8,werte:d.bild,palette:["#FFFFFF","#1B1B1F"],malbar:true,onAenderung:v=>{d.bild=v.slice();ctx.speichern();denke(v)}});
  el.querySelector("#kz").append(r.el);
  const denke=v=>{const t=kiRaten(v),leer=!v.some(Boolean);
    el.querySelector("#kd").innerHTML=leer?`<p class="muted">Mal etwas! Ein Herz, ein Haus, ein Gesicht, einen Pfeil, einen Baum oder ein Plus.</p>`
      :t.slice(0,3).map(([n,p])=>`<div class="kibalken"><span>${n}</span><div><i style="width:${Math.round(p*100)}%"></i></div><b>${Math.round(p*100)} %</b></div>`).join("");
    if(!leer&&t[0][1]>=.6&&!d.erkannt.includes(t[0][0])){d.erkannt.push(t[0][0]);ctx.speichern();toast(`🤖 Erkannt: ${t[0][0]}!`);
      if(d.erkannt.length>=ziel){meldung(el,true,`🎉 Die KI hat ${ziel} verschiedene Bilder erkannt! Tippe auf „Weiter“.`);ctx.geschafft(punkte)}}
    el.querySelector("#ke").innerHTML=d.erkannt.map(n=>`<span class="chip good">${n}</span>`).join(" ")||`<span class="muted">noch nichts</span>`};
  denke(r.werte);
  el.querySelector("#kzl").onclick=()=>r.setzeAlle(Array(64).fill(0));
  ctx.pruefer=()=>{if(d.erkannt.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,`Bring die KI dazu, ${ziel} verschiedene Bilder zu erkennen (über 60 %). Bisher: ${d.erkannt.length}.`);return false};
  ctx.loesung=()=>{d.erkannt=Object.keys(KI_MUSTER).slice(0,ziel);r.setzeAlle(KI_MUSTER["❤️ Herz"].join("").split("").map(Number))};
}}}

/* =====================================================================
   🔐 Passwort-Tester: Stärke, Knackzeit, Hacker-Wörterbuch. Das Passwort wird NIE gespeichert.
   ===================================================================== */
const OFT=["123456","1234567","12345678","123456789","passwort","password","hallo","hallo123","qwertz","qwerty","111111","000000","abc123","schatz","fussball","fußball","ficken","iloveyou","lol123","gaming","minecraft","fortnite","pokemon","master","hallo1","admin","geheim"];
function knackzeit(pw){if(!pw)return[0,"–"];if(OFT.includes(pw.toLowerCase()))return[0,"sofort! (steht in der Hacker-Liste)"];
  let n=0;if(/[a-zäöüß]/.test(pw))n+=30;if(/[A-ZÄÖÜ]/.test(pw))n+=29;if(/\d/.test(pw))n+=10;if(/[^a-zA-ZäöüÄÖÜß0-9]/.test(pw))n+=33;
  const sek=Math.pow(n,pw.length)/2e10;
  const t=sek<1?"unter 1 Sekunde":sek<60?Math.round(sek)+" Sekunden":sek<3600?Math.round(sek/60)+" Minuten":sek<86400?Math.round(sek/3600)+" Stunden":sek<3.15e7?Math.round(sek/86400)+" Tage":sek<3.15e10?Math.round(sek/3.15e7).toLocaleString("de-DE")+" Jahre":"über 1000 Jahre";
  return[sek,t]}
const PW_REGELN=[["Mindestens 10 Zeichen",p=>p.length>=10],["Großbuchstaben (A–Z)",p=>/[A-ZÄÖÜ]/.test(p)],["Kleinbuchstaben (a–z)",p=>/[a-zäöüß]/.test(p)],["Zahlen (0–9)",p=>/\d/.test(p)],["Sonderzeichen (! ? # …)",p=>/[^a-zA-ZäöüÄÖÜß0-9]/.test(p)],["Kein bekanntes Passwort",p=>p&&!OFT.includes(p.toLowerCase())]];
function passwortTester({titel,punkte=15,merke,text,regeln=6}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;
  el.innerHTML=kopfText(text)+`<div class="msg no" style="margin:12px 0">⚠️ Tippe hier <b>nicht</b> dein echtes Passwort ein! Erfinde ein neues zum Üben.</div>
    <div class="eing pw"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Passwort zum Testen"></div>
    <div class="pwmeter"><i></i></div><p class="pwzeit"></p><ul class="pwregeln"></ul>${MLD}`;
  const inp=el.querySelector("input"),mt=el.querySelector(".pwmeter i");
  const pruef=()=>{const p=inp.value,ok=PW_REGELN.map(([,f])=>f(p)),n=ok.filter(Boolean).length,[sek,t]=knackzeit(p);
    mt.style.width=Math.min(100,Math.round(n/6*100))+"%";mt.style.background=n>=6?"var(--good)":n>=4?"#F5C518":"var(--bad)";
    el.querySelector(".pwzeit").innerHTML=p?`🤖 Ein Hacker-Computer bräuchte zum Knacken: <b>${t}</b>`:"";
    el.querySelector(".pwregeln").innerHTML=PW_REGELN.map(([r],i)=>`<li class="${ok[i]?"ok":""}">${ok[i]?"✅":"⬜"} ${r}</li>`).join("");
    return n>=regeln};
  inp.oninput=pruef;pruef();
  ctx.pruefer=()=>{if(d.ok||pruef()){d.ok=true;ctx.speichern();meldung(el,true,"🛡️ Super! Dieses Passwort ist richtig stark.");ctx.geschafft(punkte);return true}
    meldung(el,false,"Dein Passwort erfüllt noch nicht alle Regeln. Schau in die Liste!");return false};
  ctx.loesung=()=>{inp.value="Mein!Hund7Bello";pruef()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* =====================================================================
   🔢 Zahl raten (Binäre Suche): Der Computer denkt sich eine Zahl, das Kind rät, Hinweis größer/kleiner.
   ===================================================================== */
function zahlRaten({titel,punkte=15,merke,text,bis=100,max=7}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;const neu=()=>{d.geheim=1+Math.floor(Math.random()*bis);d.tipps=[];d.lo=1;d.hi=bis;ctx.speichern()};
  if(!d.geheim)neu();d.runden=d.runden||0;
  const zeichne=()=>{const gef=d.tipps.includes(d.geheim);
    const pos=v=>((v-1)/(bis-1)*100).toFixed(2);
    el.innerHTML=kopfText(text)+`<div class="raten">
      <p class="eyebrow">Der Computer denkt sich eine Zahl von 1 bis ${bis} · Versuche: ${d.tipps.length}${d.best?` · dein Rekord: ${d.best}`:""}</p>
      <div class="zstrahl"><div class="zbereich" style="left:${pos(d.lo)}%;width:${Math.max(1,pos(d.hi)-pos(d.lo))}%"></div>
        ${d.tipps.map(t=>`<span class="ztipp${t===d.geheim?" ok":""}" style="left:${pos(t)}%">${t}</span>`).join("")}
        <span class="zende l">1</span><span class="zende r">${bis}</span></div>
      <p class="muted small">Grün = da kann die Zahl noch sein: <b>${d.lo} bis ${d.hi}</b></p>
      ${gef?`<div class="msg ${d.tipps.length<=max?"ok":"no"}">${d.tipps.length<=max?`🎉 Gefunden in <b>${d.tipps.length}</b> Versuchen! Super Strategie.`:`Gefunden! Aber mit ${d.tipps.length} Versuchen. Schaffst du es in höchstens <b>${max}</b>? Tipp: Rate immer genau die <b>Mitte</b> vom grünen Bereich.`}</div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="nochmal">Neue Zahl</button></div>`
      :`<div class="row raten-ein"><input type="text" inputmode="numeric" autocomplete="off" placeholder="Deine Zahl" maxlength="3"><button class="btn" id="raten">Raten</button></div>`}
    </div>${MLD}`;
    if(gef){el.querySelector("#nochmal").onclick=()=>{neu();zeichne()};return}
    const inp=el.querySelector("input"),los=()=>{const v=parseInt(inp.value,10);
      if(!(v>=1&&v<=bis))return meldung(el,false,`Tippe eine Zahl von 1 bis ${bis}.`);
      d.tipps.push(v);if(v<d.geheim)d.lo=Math.max(d.lo,v+1);if(v>d.geheim)d.hi=Math.min(d.hi,v-1);
      if(v===d.geheim){d.lo=d.hi=v;d.runden++;if(!d.best||d.tipps.length<d.best)d.best=d.tipps.length;if(d.tipps.length<=max)d.ok=true}
      ctx.speichern();zeichne();
      if(v!==d.geheim){meldung(el,null,v<d.geheim?`⬆️ <b>${v}</b> ist zu klein. Die Zahl ist größer.`:`⬇️ <b>${v}</b> ist zu groß. Die Zahl ist kleiner.`);el.querySelector("input").focus()}
      else if(d.ok)ctx.geschafft(punkte)};
    el.querySelector("#raten").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();los()}};
    setTimeout(()=>inp.focus(),50);
  };
  zeichne();
  ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,`Finde die Zahl in höchstens ${max} Versuchen.`);return false};
  ctx.loesung=()=>{d.tipps=[];let lo=1,hi=bis;while(true){const m=Math.floor((lo+hi)/2);d.tipps.push(m);if(m===d.geheim)break;if(m<d.geheim)lo=m+1;else hi=m-1}d.lo=d.hi=d.geheim;d.ok=true;zeichne()};
}}}

/* =====================================================================
   ⚖️ Waage: Kisten mit verstecktem Gewicht. Immer zwei vergleichen, dann von leicht nach schwer ordnen.
   ===================================================================== */
const KISTEN=["🟥","🟧","🟨","🟩","🟦","🟪","🟫","⬛"];
function waage({titel,punkte=15,merke,text,n=5,ziel}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;if(!d.w){d.w=mischen(Array.from({length:n},(_,i)=>i+1));d.log=[];d.gew=[];ctx.speichern()}
  let wahl=[],falsch=false;
  const zeichne=()=>{const [a,b]=d.letzt||[];
    const kipp=d.letzt?(d.w[a]>d.w[b]?"links":"rechts"):"";
    el.innerHTML=kopfText(text)+`<div class="waage-box">
      <div class="waage ${kipp}"><div class="balken-w"><div class="schale">${d.letzt?KISTEN[a]:""}</div><div class="schale">${d.letzt?KISTEN[b]:""}</div></div><div class="fuss">▲</div></div>
      <p class="eyebrow">Tippe zwei Kisten an, um sie zu wiegen · gewogen: ${d.log.length}-mal${ziel?` · Profis schaffen es mit ${ziel}`:""}</p>
      <div class="kisten">${d.w.map((_,i)=>`<button class="kiste${wahl.includes(i)?" an":""}${d.gew.includes(i)?" weg":""}" data-k="${i}">${KISTEN[i]}</button>`).join("")}</div>
      ${d.log.length?`<p class="eyebrow" style="margin-top:12px">Das weißt du schon</p><div class="wlog">${d.log.map(([x,y])=>`<span>${KISTEN[x]} ${d.w[x]>d.w[y]?"ist schwerer als":"ist leichter als"} ${KISTEN[y]}</span>`).join("")}</div>`:""}
      <p class="eyebrow" style="margin-top:14px">Deine Reihenfolge: leicht → schwer <span class="muted">(tippe unten die Kisten der Reihe nach an)</span></p>
      <div class="reihe-w${falsch?" falsch":""}">${d.gew.map((i,k)=>`<button class="kiste klein" data-g="${k}" title="Zurücklegen">${KISTEN[i]}</button>`).join("<i>‹</i>")}${d.gew.length<n?`<span class="muted">… noch ${n-d.gew.length}</span>`:""}</div>
      <div class="karten" style="margin-top:8px">${d.w.map((_,i)=>d.gew.includes(i)?"":`<button class="karte" data-r="${i}">${KISTEN[i]} einordnen</button>`).join("")}</div>
    </div>${MLD}`;
    el.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{const i=+x.dataset.k;if(wahl.includes(i))wahl=wahl.filter(j=>j!==i);else wahl.push(i);
      if(wahl.length===2){d.letzt=wahl.slice();d.log.push(wahl.slice());wahl=[];ctx.speichern()}zeichne()});
    el.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>{d.gew.push(+x.dataset.r);falsch=false;ctx.speichern();zeichne()});
    el.querySelectorAll("[data-g]").forEach(x=>x.onclick=()=>{d.gew.splice(+x.dataset.g,1);falsch=false;ctx.speichern();zeichne()});
  };
  zeichne();
  ctx.pruefer=()=>{const ok=d.gew.every((i,k)=>k===0||d.w[d.gew[k-1]]<d.w[i]);
    const r=bewerte(ctx,el,{leer:d.gew.length<n,leerText:"Ordne zuerst alle Kisten ein (unten).",fehler:ok?0:1,stand:d.gew.join(),punkte,
      okText:`Richtig sortiert! Du hast ${d.log.length}-mal gewogen. ⚖️`});
    if(!r&&d.gew.length===n){falsch=true;const l=el.querySelector(".mld").innerHTML;zeichne();meldung(el,false,l+" Wiege noch ein paar Kisten nach!")}return r};
  ctx.loesung=()=>{d.gew=d.w.map((_,i)=>i).sort((a,b)=>d.w[a]-d.w[b]);zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- ⇄ Tausch-Sortieren: Nur Nachbarn tauschen (wie Bubblesort) ---------- */
function tauschSortieren({titel,punkte=15,merke,text,zahlen:start}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.z=d.z||start.slice();d.t=d.t||0;
  const fehlst=a=>{let n=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])n++;return n};
  const best=fehlst(start);
  const zeichne=()=>{const fertig=fehlst(d.z)===0;
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Getauscht: ${d.t}-mal${fertig?"":" · Ziel: von klein nach groß"}</p>
      <div class="tausch">${d.z.map((v,i)=>`${i?`<button class="tbtn" data-t="${i-1}" ${fertig?"disabled":""} title="Tauschen">⇄</button>`:""}<span class="tkarte${fertig?" ok":""}">${v}</span>`).join("")}</div>
      ${fertig?`<div class="msg ok">Sortiert mit ${d.t} Tauschen${d.t===best?" – kürzer geht es nicht! 🏆":""}. Tippe auf „Weiter“.</div>`:""}
      <div class="row" style="margin-top:12px"><button class="btn ghost" id="treset">Von vorn</button></div>${MLD}`;
    el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const i=+b.dataset.t;[d.z[i],d.z[i+1]]=[d.z[i+1],d.z[i]];d.t++;ctx.speichern();zeichne();
      if(fehlst(d.z)===0)ctx.geschafft(punkte)});
    el.querySelector("#treset").onclick=()=>{d.z=start.slice();d.t=0;ctx.speichern();zeichne()};
  };
  zeichne();
  ctx.pruefer=()=>{if(fehlst(d.z)===0){ctx.geschafft(punkte);return true}meldung(el,false,"Sortiere zuerst alle Zahlen von klein nach groß.");return false};
  ctx.loesung=()=>{d.z=start.slice().sort((a,b)=>a-b);d.t=best;zeichne()};
}}}

/* =====================================================================
   🧠 KI-Trainer: Beispiele beschriften, die KI lernt (ähnlichstes Beispiel) und testet an neuen Dingen.
   kiTrainer({titel,punkte,merke,text,klassen:[["o","Obst","🍎"],…],merkmale:[["süß","🍬"],…],
              beispiele:[{ico,name,f:[1,0,…],ist:"o",label:"g"}],tests:[{ico,name,f,ist}]})
   ===================================================================== */
function kiTrainer({titel,punkte=20,merke,text,klassen,merkmale,beispiele,tests}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;if(!d.lab){d.lab=beispiele.map(b=>b.label||b.ist);ctx.speichern()}
  const kl=id=>klassen.find(k=>k[0]===id);
  const abst=(a,b)=>a.reduce((s,v,i)=>s+(v!==b[i]?1:0),0);
  const rate=t=>{let best=null,bd=1e9;beispiele.forEach((b,i)=>{const x=abst(t.f,b.f);if(x<bd){bd=x;best=i}});return{i:best,lab:d.lab[best]}};
  const chips=f=>merkmale.map(([n,ico],i)=>f[i]?`<span class="mm" title="${n}">${ico}</span>`:"").join("");
  const zeichne=()=>{
    el.innerHTML=kopfText(text)+`<p class="muted small" style="margin-top:10px">Merkmale: ${merkmale.map(([n,ico])=>`${ico} ${n}`).join(" · ")}</p>
      <p class="eyebrow" style="margin-top:10px">Trainings-Beispiele · tippe an, um die Beschriftung zu ändern</p>
      <div class="kibsp">${beispiele.map((b,i)=>{const k=kl(d.lab[i]);return`<button class="kib k-${d.lab[i]}" data-b="${i}"><span class="kico2">${b.ico}</span><b>${b.name}</b><span class="mms">${chips(b.f)}</span><span class="chip">${k[2]} ${k[1]}</span></button>`}).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="btn" id="kitest">KI lernen lassen und testen</button></div>
      ${d.test?`<p class="eyebrow" style="margin-top:14px">Test mit neuen Dingen, die die KI noch nie gesehen hat</p>
        <div class="kitests">${tests.map(t=>{const r=rate(t),ok=r.lab===t.ist,k=kl(r.lab),b=beispiele[r.i];
          return`<div class="kit ${ok?"ok":"no"}"><span class="kico2">${t.ico}</span><div><b>${t.name}</b> <span class="mms">${chips(t.f)}</span><br><span class="small">KI sagt: <b>${k[2]} ${k[1]}</b> ${ok?"✅":"❌"}<br><span class="muted">weil es so ähnlich ist wie ${b.ico} ${b.name}</span></span></div></div>`}).join("")}</div>`:""}${MLD}`;
    el.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>{const i=+x.dataset.b,k=klassen.findIndex(c=>c[0]===d.lab[i]);d.lab[i]=klassen[(k+1)%klassen.length][0];d.test=false;ctx.speichern();zeichne()});
    el.querySelector("#kitest").onclick=()=>{d.test=true;const falsch=tests.filter(t=>rate(t).lab!==t.ist).length;ctx.speichern();zeichne();
      if(!falsch){d.ok=true;ctx.speichern();meldung(el,true,"🎉 Die KI erkennt jetzt alles richtig! Tippe auf „Weiter“.")}
      else{d.fl=(d.fl||0)+1;if(d.fl%2===0)ctx.fehler();
        meldung(el,false,`Die KI liegt ${falsch}-mal falsch. Schau dir die Trainings-Beispiele genau an: Ist eins falsch beschriftet? Dann lernt die KI etwas Falsches!`)}};
  };
  zeichne();
  ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,d.test?"Die KI macht noch Fehler. Verbessere die Beispiele und teste noch mal.":"Tippe zuerst auf „KI lernen lassen und testen“.");return false};
  ctx.loesung=()=>{d.lab=beispiele.map(b=>b.ist);d.test=true;d.ok=true;zeichne()};
}}}

/* ---------- 🔓 PIN-Knacker: Wie schnell probiert ein Computer alle Zahlen durch? (Die PIN wird nicht gespeichert) ---------- */
function pinKnacker({titel,punkte=5,merke,text}){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;let lauf=null;
  el.innerHTML=kopfText(text)+`<div class="row raten-ein" style="margin-top:12px"><input type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 Ziffern, z. B. 2580"><button class="btn" id="hack">Hacker starten</button></div>
    <div class="hacker"><div class="hzahl">0000</div><div class="small" id="hinfo">Der Computer probiert einfach alle Zahlen durch: 0000, 0001, 0002 …</div></div>${MLD}`;
  const inp=el.querySelector("input"),z=el.querySelector(".hzahl");
  inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,"").slice(0,4)};
  el.querySelector("#hack").onclick=()=>{const pin=inp.value;if(pin.length!==4)return meldung(el,false,"Tippe eine ausgedachte PIN mit 4 Ziffern ein.");
    clearInterval(lauf);const ziel=+pin;let i=0;const schritt=Math.max(7,Math.ceil(ziel/60));
    lauf=setInterval(()=>{i=Math.min(ziel,i+schritt);z.textContent=String(i).padStart(4,"0");
      if(i>=ziel){clearInterval(lauf);z.classList.add("geknackt");
        el.querySelector("#hinfo").innerHTML=`Geknackt nach <b>${(ziel+1).toLocaleString("de-DE")}</b> Versuchen! Ein echter Computer braucht dafür weniger als <b>1 Tausendstel Sekunde</b>.`;
        d.ok=true;ctx.speichern();meldung(el,true,"Eine 4-stellige PIN hat nur 10.000 Möglichkeiten. Ein Passwort mit 12 Zeichen hat mehr Möglichkeiten, als es Sandkörner auf der Erde gibt!");ctx.geschafft(punkte)}},30)};
  ctx.beimVerlassen(()=>clearInterval(lauf));
  ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Probier den Hacker-Computer zuerst einmal aus.");return false};
  ctx.loesung=()=>{inp.value="2580";el.querySelector("#hack").click()};
  if(ctx.geloest)schonGeloest(el);
}}}

/* ---------- Spiel-Bausteine (seit 02.12.2026) ----------
   Wunsch von Talib: weniger Liste und Text, mehr Spiel wie in der Maus-Mission, aber ruhig und hochwertig.
   Immer nur EIN Ding auf einmal, große Ziele, sofortige Rückmeldung, die Handlung selbst ist die Übung. */

/* Ordner als Zeichnung: Rückwand mit Reiter, vorne die Klappe, darauf ein Symbol. offen = Klappe kippt nach vorn */
const ORDNER_FARBE={b:["#ff8fab","#e8668a"],v:["#ff9966","#e5743f"],m:["#a98bff","#8566e6"],d:["#6fb1ff","#4a8fe6"],x:["#9aa6bd","#7a86a0"]};
const ORDNER_ICO={
  b:'<rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"/><circle cx="-6" cy="-3" r="3.2" fill="#e8668a"/><path d="M-12 8 L-3 0 L3 5 L7 1 L12 8Z" fill="#e8668a"/>',
  v:'<rect x="-14" y="-10" width="28" height="20" rx="4" fill="#fff"/><path d="M-4 -6 L7 0 L-4 6Z" fill="#e5743f"/>',
  m:'<circle cx="-6" cy="6" r="5" fill="#fff"/><circle cx="8" cy="3" r="5" fill="#fff"/><path d="M-1.5 6 V-10 L12.5 -13 V3" stroke="#fff" stroke-width="3.5" fill="none"/>',
  d:'<rect x="-11" y="-13" width="22" height="26" rx="3" fill="#fff"/><path d="M-6 -6 H6 M-6 -1 H6 M-6 4 H3" stroke="#4a8fe6" stroke-width="2.6" stroke-linecap="round"/>',
  x:''};
function ordnerBild(art){const [hell,dunkel]=ORDNER_FARBE[art]||ORDNER_FARBE.x;
  return`<svg viewBox="0 0 120 96" aria-hidden="true"><path d="M8 18 Q8 10 16 10 H44 L52 18 H104 Q112 18 112 26 V82 Q112 88 106 88 H14 Q8 88 8 82Z" fill="${dunkel}"/>
    <rect class="o-blatt" x="20" y="16" width="80" height="50" rx="4" fill="#fff" opacity=".9"/>
    <g class="o-klappe"><path d="M6 34 Q6 28 12 28 H108 Q114 28 114 34 L110 82 Q110 88 104 88 H16 Q10 88 10 82Z" fill="${hell}"/>
    <g transform="translate(60 58)">${ORDNER_ICO[art]||""}</g></g></svg>`}

/* Datei als echtes Symbol: weißes Blatt mit Eselsohr, unten ein farbiges Band mit der Endung */
const ENDUNG_FARBE={jpg:"#e8668a",png:"#e8668a",mp4:"#e5743f",mp3:"#8566e6",docx:"#4a8fe6",pdf:"#d9463b",txt:"#6b7280",exe:"#374151"};
function dateiBild(name,{gesicht=true}={}){const e=name.split(".").pop().toLowerCase(),f=ENDUNG_FARBE[e]||"#6b7280";
  return`<svg viewBox="0 0 64 76" aria-hidden="true"><path d="M8 4 H42 L58 20 V70 Q58 74 54 74 H10 Q6 74 6 70 V8 Q6 4 10 4Z" fill="#fff" stroke="#c9cfdd" stroke-width="1.5"/>
    <path d="M42 4 V16 Q42 20 46 20 H58" fill="#e6eaf2" stroke="#c9cfdd" stroke-width="1.5"/>
    ${gesicht?`<circle cx="24" cy="31" r="2.8" fill="#1f2340"/><circle cx="40" cy="31" r="2.8" fill="#1f2340"/><circle cx="25" cy="30" r=".9" fill="#fff"/><circle cx="41" cy="30" r=".9" fill="#fff"/>
    <circle cx="18" cy="37" r="3" fill="${f}" opacity=".28"/><circle cx="46" cy="37" r="3" fill="${f}" opacity=".28"/><path d="M27 36.5 Q32 41 37 36.5" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/>`:""}
    <rect x="6" y="47" width="52" height="17" rx="2" fill="${f}"/><text x="32" y="59.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Fredoka,system-ui,sans-serif" fill="#fff">.${e}</text></svg>`}
/* Auftragsleiste oben im Bildschirm: das Tier des Kindes + ein Satz. Gesetzt von seiteStation (window.LP_AUFTRAG). */
/* Seit 04.12.2026 (Talib: Kinder sehen nicht, welche Datei gemeint ist): Dateinamen im Auftrag erscheinen als Datei-Bild mit Namen,
   genau so, wie die Datei im Spiel aussieht. Nur außerhalb von HTML-Tags ersetzen. */
const LP_NAME_RE=/([A-Za-z0-9äöüÄÖÜß_-]+(?:\.[A-Za-z0-9äöüß_-]+)*\.(?:mp4|mp3|jpg|png|docx|pdf|exe|txt))(?![\w.])/g;
const lpDateiChips=html=>String(html||"").split(/(<[^>]*>)/).map(t=>t.startsWith("<")?t:t.replace(LP_NAME_RE,n=>`<span class="lp-chip">${dateiBild(n)}<span>${n}</span></span>`)).join("");
const lpAuftrag=()=>{const a=window.LP_AUFTRAG;return a?`<div class="lp-auftrag"><span class="lp-tier">${a.tier}</span><p>${lpDateiChips(a.text)}</p><span class="lp-reakt"></span></div>`:""};
const lpMitAuftrag=()=>window.LP_AUFTRAG?" mit-auftrag":"";
/* Deko für den Bildschirm-Hintergrund und den Schreibtisch unter dem Laptop */
const LP_HIMMEL=`<div class="os-himmel" aria-hidden="true"><div class="os-sonne"></div><div class="os-wolke w1"></div><div class="os-wolke w2"></div><i class="os-vogel v1"></i><i class="os-vogel v2"></i></div>`;
const LP_TISCH=`<div class="lp-tisch" aria-hidden="true"><svg class="lp-pflanze" viewBox="0 0 60 70"><path d="M30 40 C14 34 8 20 12 8 C22 14 28 24 30 40Z" fill="#5fbf7f"/><path d="M30 40 C42 30 52 26 56 14 C44 14 34 24 30 40Z" fill="#45a96a"/><path d="M30 42 C26 26 30 12 36 2 C40 16 36 30 30 42Z" fill="#6fd08f"/><path d="M16 42 H44 L40 68 H20Z" fill="#f2826a"/><rect x="13" y="38" width="34" height="7" rx="3" fill="#e86a52"/></svg>
  <svg class="lp-becher" viewBox="0 0 50 70"><rect x="20" y="2" width="5" height="34" rx="2" fill="#ffc531" transform="rotate(-10 22 36)"/><rect x="27" y="6" width="5" height="30" rx="2" fill="#4a8fe6" transform="rotate(8 30 36)"/><rect x="23" y="10" width="5" height="28" rx="2" fill="#f2643b"/><path d="M10 32 H40 L37 68 H13Z" fill="#8566e6"/><rect x="8" y="29" width="34" height="6" rx="3" fill="#6f52d6"/></svg></div>`;

/* Datei-Sortier-Spiel auf dem Laptop-Bildschirm, in drei Wellen (seit 02.12.2026 abends):
   Welle 1 ruhig – eine Datei liegt in der Mitte. Welle 2 – die Dateien fallen langsam von oben. Welle 3 – sie fallen schneller.
   Ziehen (oder auf den Ordner klicken). Richtig: Datei fliegt hinein, „Zack!“. Falsch: rotes Blitzen, „Nein!“ und warum.
   Erreicht eine fallende Datei die Taskleiste: „Zu spät!“, sie startet oben neu (kostet nichts). */
const OS_WELLEN=[{bis:3,tempo:0,name:"Räum auf!"},{bis:6,tempo:9,name:"Achtung, sie fallen!"},{bis:99,tempo:5.5,name:"Schneller!"}];
const OS_JUBEL=["Zack!","Rein!","Bäm!","Top!","Sauber!"];
function ordnerSpiel({titel,punkte=10,merke,text,auftrag,ordner,dateien,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;if(!d.sp||d.sp.n!==dateien.length){d.sp={n:dateien.length,reihe:mischen(dateien.map((_,i)=>i)),fertig:0};ctx.speichern()}
  const S=d.sp,zahl=k=>S.reihe.slice(0,S.fertig).filter(i=>dateien[i][1]===k).length,NAME=Object.fromEntries(ordner);
  const welle=()=>OS_WELLEN.findIndex(w=>S.fertig<w.bis);
  let raf=0,serie=0,zuletztWelle=-1;ctx.beimVerlassen(()=>cancelAnimationFrame(raf));
  const uhr=()=>{const t=new Date();return`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`};
  el.innerHTML=kopfText(text)+`<div class="lp-szene"><div class="os-buehne"><div class="os-kamera"></div><div class="os-schirm${lpMitAuftrag()}" id="oss">
      ${LP_HIMMEL}${lpAuftrag()}
      <div class="os-ordner">${ordner.map(([k,name])=>`<button class="os-o" data-k="${k}" aria-label="Ordner ${esc(name)}"><span class="os-bild">${ordnerBild(k)}</span><span class="os-on">${esc(name)}</span><span class="os-anz"></span></button>`).join("")}</div>
      <div class="os-mitte" id="osm"></div>
      <div class="os-leiste"><i class="os-start"></i><i class="os-app a1"></i><i class="os-app a2"></i><span class="os-rest" id="osr"></span><b class="os-uhr">${uhr()}</b></div>
    </div></div>${LP_TISCH}</div>${MLD}`;
  const schirm=el.querySelector("#oss"),mitte=el.querySelector("#osm"),os=[...el.querySelectorAll(".os-o")];
  const pop=(x,y,t,farbe)=>{const p=document.createElement("b");p.className="os-pop";p.textContent=t;p.style.left=x+"px";p.style.top=y+"px";if(farbe)p.style.color=farbe;schirm.append(p);setTimeout(()=>p.remove(),900)};
  const relativ=r=>{const s=schirm.getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.top-s.top+r.height/2}};
  const zaehler=()=>{os.forEach(o=>{const n=zahl(o.dataset.k),a=o.querySelector(".os-anz");a.textContent=n||"";a.classList.toggle("da",n>0)});
    const r=dateien.length-S.fertig;el.querySelector("#osr").textContent=r?`${r} ${r===1?"Datei liegt":"Dateien liegen"} noch herum`:"Alles ordentlich"};
  const banner=(t)=>{const b=document.createElement("div");b.className="os-banner";b.textContent=t;schirm.append(b);setTimeout(()=>b.remove(),1700)};
  function naechste(){
    cancelAnimationFrame(raf);zaehler();
    if(S.fertig>=dateien.length){mitte.innerHTML=`<div class="os-alles">Alles aufgeräumt!</div>`;schirm.classList.add("os-fertig");return}
    const w=welle(),W=OS_WELLEN[w],i=S.reihe[S.fertig];
    if(w!==zuletztWelle){if(zuletztWelle>=0||S.fertig>0)banner(W.name);zuletztWelle=w}
    mitte.innerHTML=`<div class="os-datei${W.tempo?"":" schwebt"}" id="osd" aria-label="Datei ${esc(dateien[i][0])}"><span class="os-dico">${dateiBild(dateien[i][0])}</span><span class="os-name">${esc(dateien[i][0])}</span></div>`;
    /* Eine Position für alles: Grundlage (Mitte oder Fallhöhe) + Ziehen + Neigung, gesetzt in einem Animationsbild pro Frame (flüssig, nur transform) */
    const f=mitte.querySelector("#osd");let fy=0,dx=0,dy=0,neig=0,ziehen=null,ueber=null,t0=performance.now(),letzt=t0,aus=false;
    const M=()=>({w:mitte.clientWidth,h:mitte.clientHeight,fw:f.offsetWidth,fh:f.offsetHeight});
    const setze=()=>{const m=M(),bx=(m.w-m.fw)/2,by=W.tempo?fy:(m.h-m.fh)/2-10;
      f.style.transform=`translate3d(${bx+dx}px,${by+dy}px,0) rotate(${neig}deg) scale(${ziehen?1.08:1})`};
    const schleife=t=>{if(aus)return;const dt=Math.min(50,t-letzt);letzt=t;
      if(W.tempo&&!ziehen){const m=M(),H=m.h-m.fh;fy=Math.min(H,fy+dt/1000/W.tempo*H);
        if(fy>=H){aus=true;f.classList.add("platt");pop(mitte.offsetLeft+mitte.clientWidth/2,mitte.clientHeight-6,"Zu spät!","#c23b2e");serie=0;
          setTimeout(()=>{if(f.isConnected)naechste()},600);return}}
      neig*=.82;setze();raf=requestAnimationFrame(schleife)};
    setze();raf=requestAnimationFrame(schleife);
    f.querySelector(".os-dico").animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:340,easing:"cubic-bezier(.2,1.5,.5,1)"});
    const ablegen=o=>{if(aus)return;const k=o.dataset.k,ziel=relativ(o.getBoundingClientRect());
      if(dateien[i][1]===k){aus=true;cancelAnimationFrame(raf);f.style.pointerEvents="none";f.classList.remove("zieht","schwebt");
        const a=f.getBoundingClientRect(),b=o.getBoundingClientRect(),start=f.style.transform,
          zx=b.left+b.width/2-(a.left+a.width/2),zy=b.top+b.height*.42-(a.top+a.height/2);
        o.classList.add("offen");
        f.animate([{transform:start,opacity:1},{transform:`${start} translate(${zx*.55}px,${zy*.55-30}px) scale(.7) rotate(-8deg)`,opacity:1,offset:.55},{transform:`${start} translate(${zx}px,${zy}px) scale(.12) rotate(-16deg)`,opacity:0}],
          {duration:420,easing:"cubic-bezier(.45,0,.55,1)",fill:"forwards"});
        setTimeout(()=>{o.classList.remove("offen","schluckt");void o.offsetWidth;o.classList.add("schluckt")},380);serie++;
        setTimeout(()=>pop(ziel.x+90,ziel.y+4,serie>=3?`${serie}× in Folge!`:agZufallOS(OS_JUBEL),serie>=3?"#d98a00":"#0f7a5f"),380);
        S.fertig++;ctx.speichern();const m=el.querySelector(".mld");m.className="mld";m.innerHTML="";
        setTimeout(()=>{naechste();if(S.fertig>=dateien.length){meldung(el,true,"Alle Dateien sind im richtigen Ordner.");ctx.geschafft(punkte)}},520)}
      else{ctx.fehler();serie=0;
        o.classList.remove("nein");void o.offsetWidth;o.classList.add("nein");
        schirm.classList.remove("blitz");void schirm.offsetWidth;schirm.classList.add("blitz");
        pop(ziel.x+80,ziel.y+4,"Nein!","#c23b2e");
        /* zurückfedern zur Grundposition */
        const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();const ende=f.style.transform;
        f.animate([{transform:ende.replace("translate3d(",`translate(${vx}px,${vy}px) translate3d(`)},{transform:ende}],{duration:380,easing:"cubic-bezier(.3,1.5,.5,1)"});
        f.animate([{marginLeft:"0"},{marginLeft:"-8px"},{marginLeft:"8px"},{marginLeft:"0"}],{duration:300,delay:330});
        const e=dateien[i][0].split(".").pop();
        meldung(el,false,`<b>.${esc(e)}</b> ist nicht „${esc(NAME[k])}“. Schau auf das Ende des Namens.`)}};
    os.forEach(o=>o.onclick=()=>ablegen(o));
    f.onpointerdown=e=>{if(aus)return;e.preventDefault();ziehen={x:e.clientX-dx,y:e.clientY-dy,lx:e.clientX};f.setPointerCapture(e.pointerId);f.classList.add("zieht");f.classList.remove("schwebt")};
    f.onpointermove=e=>{if(!ziehen)return;dx=e.clientX-ziehen.x;dy=e.clientY-ziehen.y;neig=Math.max(-12,Math.min(12,neig+(e.clientX-ziehen.lx)*.5));ziehen.lx=e.clientX;
      const t=os.find(o=>{const r=o.getBoundingClientRect();return e.clientX>r.left-12&&e.clientX<r.right+12&&e.clientY>r.top-12&&e.clientY<r.bottom+12});
      if(t!==ueber){ueber?.classList.remove("offen");ueber=t;t?.classList.add("offen")}};
    f.onpointerup=f.onpointercancel=e=>{if(!ziehen)return;ziehen=null;f.classList.remove("zieht");
      if(ueber){const o=ueber;ueber=null;ablegen(o);if(!aus)o.classList.remove("offen")}
      else{const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();const ende=f.style.transform;
        f.animate([{transform:ende.replace("translate3d(",`translate(${vx}px,${vy}px) translate3d(`)},{transform:ende}],{duration:420,easing:"cubic-bezier(.3,1.5,.5,1)"});
        if(!W.tempo)f.classList.add("schwebt")}};
  }
  naechste();
  ctx.fertig=()=>!!(S.fertig>=dateien.length);ctx.pruefer=()=>{if(S.fertig>=dateien.length){ctx.geschafft(punkte);return true}meldung(el,false,"Räum zuerst alle Dateien ein.");return false};
  ctx.loesung=()=>{S.fertig=dateien.length;naechste()};
  if(ctx.geloest)schonGeloest(el);
}}}
const agZufallOS=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- Laptop-Spiele (seit 02.12.2026) ----------
   Alles spielt auf demselben gezeichneten Laptop wie ordnerSpiel: echte Fenster, echte Ordner, Rechtsklick, Doppelklick, Ziehen.
   Regeln: kaum Text (den Auftrag sagt das Tier über das Feld `auftrag`), eine Handlung auf einmal, sofort sichtbare Folge,
   kleine Belohnungs-Effekte („Zack!“, „Raus!“), Fehler = kurzes rotes Blitzen + Grund in einem Satz. */

const LP_UHR=()=>{const t=new Date();return`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`};
const LP_ART={"Bilder":"b","Videos":"v","Musik":"m","Dokumente":"d"};
const lpOrdnerArt=pfad=>LP_ART[pfad[0]]||"x";
const lpZuf=a=>a[Math.floor(Math.random()*a.length)];
/* Laptop-Rahmen: innen = Inhalt des Bildschirms */
const lpDots=(i,n)=>`<span class="lp-dots" aria-label="${Math.min(i+1,n)} von ${n}">${Array.from({length:n},(_,k)=>`<i class="${k<i?"ok":k===i?"jetzt":""}"></i>`).join("")}</span>`;
function laptop(innen,{leiste="",cls="",fort=null}={}){return`<div class="lp-szene"><div class="os-buehne ${cls}"><div class="os-kamera"></div><div class="os-schirm lp${lpMitAuftrag()}" id="oss">
  ${LP_HIMMEL}${lpAuftrag()}${innen}
  <div class="os-leiste"><i class="os-start"></i><i class="os-app a1"></i><i class="os-app a2"></i><span class="os-rest" id="osr">${leiste}</span>${fort?lpDots(fort[0],fort[1]):""}<b class="os-uhr">${LP_UHR()}</b></div></div></div>${LP_TISCH}</div>${MLD}`}
/* Runden-Auftrag in die Leiste oben schreiben (ersetzt die zweite Zeile im Bildschirm) */
const lpSetze=(el,html)=>{const p=el.querySelector(".lp-auftrag p");if(p&&html){p.innerHTML=lpDateiChips(html);return true}return false};
/* Effekte auf dem Bildschirm */
function lpFx(el){const s=el.querySelector("#oss");
  const rel=e=>{const a=s.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:r.left-a.left+r.width/2,y:r.top-a.top+r.height/2}};
  const fx={schirm:s,rel,
    pop(x,y,t,farbe){const p=document.createElement("b");p.className="os-pop";p.textContent=t;p.style.top=y+"px";if(farbe)p.style.color=farbe;s.append(p);
      const h=p.offsetWidth/2+8;p.style.left=Math.max(h,Math.min(s.clientWidth-h,x))+"px";setTimeout(()=>p.remove(),900)},   // nicht über den Rand (04.12.2026)
    popAn(e,t,farbe,dx=0,dy=-34){const p=rel(e);fx.pop(p.x+dx,p.y+dy,t,farbe)},
    jubel(e,t){fx.popAn(e,t||lpZuf(["Zack!","Top!","Sauber!","Bäm!","Genau!"]),"#0f7a5f")},
    nein(e,t="Nein!"){fx.popAn(e,t,"#c23b2e");fx.blitz();if(e)fx.wackel(e)},
    banner(t){const b=document.createElement("div");b.className="os-banner";b.textContent=t;s.append(b);setTimeout(()=>b.remove(),1700)},
    blitz(){s.classList.remove("blitz");void s.offsetWidth;s.classList.add("blitz")},
    wackel(e){e.classList.remove("nein");void e.offsetWidth;e.classList.add("nein")},
    hopp(e){e.classList.remove("hopp");void e.offsetWidth;e.classList.add("hopp")},
    leiste(t){const r=el.querySelector("#osr");if(r)r.textContent=t},
    sag(ok,html){meldung(el,ok,html)},
    still(){const m=el.querySelector(".mld");if(m){m.className="mld";m.innerHTML=""}}};
  return fx}
/* Symbole */
/* Dateinamen nur an sinnvollen Stellen umbrechen: nach „-“ und vor der Endung */
const lpName=n=>esc(n).replace(/-/g,"-<wbr>").replace(/\.(?=[^.]*$)/,"<wbr>.");
const lpDatei=(name,attr="",zusatz="")=>`<button class="lp-icon datei" ${attr}><span class="lp-i">${dateiBild(name)}${zusatz}</span><span class="lp-n">${lpName(name)}</span></button>`;
const lpOrdner=(name,art,attr="")=>`<button class="lp-icon ordner" ${attr}><span class="lp-i">${ordnerBild(art)}</span><span class="lp-n">${esc(name)}</span></button>`;
const LP_PC='<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="5" width="18" height="11" rx="1.5" fill="#4a8fe6"/><path d="M8 20h8M12 16v4" stroke="#4a5068" stroke-width="2"/></svg>';
const LP_STICK='<svg viewBox="0 0 64 64"><rect x="18" y="22" width="28" height="36" rx="6" fill="#2f6fd6"/><rect x="24" y="6" width="16" height="18" rx="2" fill="#c9cfdd"/><rect x="28" y="11" width="3" height="5" fill="#8a91a8"/><rect x="33" y="11" width="3" height="5" fill="#8a91a8"/><rect x="24" y="34" width="16" height="6" rx="3" fill="#fff" opacity=".7"/></svg>';
const LP_KORB=(voll)=>`<svg viewBox="0 0 64 64"><path d="M14 18 H50 L46 58 Q45.5 61 42 61 H22 Q18.5 61 18 58Z" fill="#dfe4ee" stroke="#9aa3b5" stroke-width="2"/><path d="M24 26 V52 M32 26 V52 M40 26 V52" stroke="#b9c0d0" stroke-width="2.5" stroke-linecap="round"/>${voll?'<path d="M20 18 Q24 8 32 12 Q40 6 46 18Z" fill="#f2c94c" stroke="#d9a400" stroke-width="1.5"/>':""}<rect x="10" y="13" width="44" height="6" rx="3" fill="#b9c0d0"/><rect x="26" y="8" width="12" height="5" rx="2" fill="#b9c0d0"/></svg>`;
/* Fenster */
const lpFenster=(titel,ico,inhalt,{pfad="",cls="",fuss="",id="",farbe=""}={})=>`<div class="lw ${cls}"${id?` id="${id}"`:""}${farbe?` style="--wf:${farbe}"`:""}><div class="lw-kopf"><span class="lw-ico">${ico}</span><b>${esc(titel)}</b><i class="lw-kn"><u></u><u></u><u class="x"></u></i></div>${pfad}<div class="lw-inhalt">${inhalt}</div>${fuss}</div>`;
const lpPfad=(teile,{klick=false,zurueck=false}={})=>`<div class="lw-pfad">${zurueck?`<button class="lw-zur" id="lwzur" ${teile.length?"":"disabled"} aria-label="Zurück">‹</button>`:""}<span class="lw-crumbs"><span class="lw-c pc"${klick?' data-c="0"':""}>${LP_PC} Dieser PC</span>${teile.map((t,k)=>`<i>›</i><span class="lw-c"${klick?` data-c="${k+1}"`:""}>${ordnerBild(LP_ART[teile[0]]||"x").replace('<svg','<svg width="18" height="15"')} ${esc(t)}</span>`).join("")}</span></div>`;

/* Ziehen mit Feder, Neigung und Ziel-Erkennung. beimLoslassen(ziel) gibt true zurück, wenn das Element verschwindet. */
function lpZiehbar(f,{ziele,beimLoslassen,beiKlick}){
  /* Seit 04.12.2026 (Talib: Ziehen „nicht eindeutig genug“): Beim Anfassen leuchten alle Ziele gestrichelt auf.
     Als Treffer zählt auch, wenn nur die Datei (nicht die Maus) über dem Ziel ist. Lässt man daneben los, kommt ein Hinweis. */
  let z=null,ueber=null,dx=0,dy=0,neig=0,raf=0,an=[];
  const setze=()=>{f.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${neig}deg) scale(${z?1.08:1})`};
  const tick=()=>{neig*=.82;setze();if(z||Math.abs(neig)>.2)raf=requestAnimationFrame(tick)};
  const drin=(o,e)=>{const r=o.getBoundingClientRect();return e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-24&&e.clientY<r.bottom+24};
  const deckung=o=>{const a=f.getBoundingClientRect(),r=o.getBoundingClientRect(),w=Math.min(a.right,r.right)-Math.max(a.left,r.left),h=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);
    return w>0&&h>0?w*h/Math.max(1,a.width*a.height):0};
  const treffer=e=>{const zs=ziele().filter(o=>o!==f&&!o.contains(f));const d=zs.find(o=>drin(o,e));if(d)return d;
    let best=null,b=.3;zs.forEach(o=>{const q=deckung(o);if(q>b){b=q;best=o}});return best};
  const leuchtAus=()=>{an.forEach(o=>o.classList.remove("lp-ziel","offen"));an=[];f.closest(".os-schirm")?.classList.remove("lp-zieht")};
  f.style.touchAction="none";
  f.addEventListener("pointerdown",e=>{if(f.dataset.aus||e.button>0)return;e.preventDefault();z={x:e.clientX-dx,y:e.clientY-dy,lx:e.clientX,sx:e.clientX,sy:e.clientY};
    f.setPointerCapture(e.pointerId);f.classList.add("zieht");f.closest(".lw")?.classList.add("lw-frei");cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)});
  f.addEventListener("pointermove",e=>{if(!z)return;dx=e.clientX-z.x;dy=e.clientY-z.y;neig=Math.max(-12,Math.min(12,neig+(e.clientX-z.lx)*.5));z.lx=e.clientX;
    if(!an.length&&Math.hypot(e.clientX-z.sx,e.clientY-z.sy)>6){an=ziele().filter(o=>o!==f&&!o.contains(f));an.forEach(o=>o.classList.add("lp-ziel"));f.closest(".os-schirm")?.classList.add("lp-zieht")}
    const t=treffer(e);if(t!==ueber){ueber?.classList.remove("offen");ueber=t;t?.classList.add("offen")}});
  const zurueck=()=>{const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();f.animate([{transform:`translate3d(${vx}px,${vy}px,0)`},{transform:"translate3d(0,0,0)"}],{duration:420,easing:"cubic-bezier(.3,1.5,.5,1)"})};
  const daneben=()=>{const s=f.closest(".os-schirm");if(!s)return;const a=s.getBoundingClientRect(),r=f.getBoundingClientRect();
    const p=document.createElement("b");p.className="os-pop lp-daneben";p.textContent="Zieh bis auf das Ziel!";p.style.left=(r.left-a.left+r.width/2)+"px";p.style.top=(r.top-a.top-20)+"px";s.append(p);setTimeout(()=>p.remove(),1600)};
  const los=e=>{if(!z)return;const weit=Math.hypot(e.clientX-z.sx,e.clientY-z.sy);z=null;f.classList.remove("zieht");setTimeout(()=>f.closest(".lw")?.classList.remove("lw-frei"),450);const t=ueber||(weit>=6?treffer(e):null);ueber=null;leuchtAus();
    if(weit<6&&beiKlick){zurueck();beiKlick(e);return}
    if(!t&&weit>=40)daneben();
    const r=t?beimLoslassen(t):false;if(r!==true&&r!=="halten")zurueck()};
  f.addEventListener("pointerup",los);f.addEventListener("pointercancel",los);
  return{zurueck,einsaugen(t,cb){f.dataset.aus=1;const a=f.getBoundingClientRect(),b=t.getBoundingClientRect(),st=f.style.transform||"";
    const zx=b.left+b.width/2-(a.left+a.width/2),zy=b.top+b.height/2-(a.top+a.height/2);
    f.animate([{transform:st,opacity:1},{transform:`${st} translate(${zx*.55}px,${zy*.55-26}px) scale(.7) rotate(-8deg)`,opacity:1,offset:.55},{transform:`${st} translate(${zx}px,${zy}px) scale(.12) rotate(-16deg)`,opacity:0}],
      {duration:420,easing:"cubic-bezier(.45,0,.55,1)",fill:"forwards"}).onfinish=()=>cb&&cb()}}}

/* Rechtsklick-Menü (auch langes Drücken auf dem iPad) */
function lpRechtsklick(e,fn){let t=0;
  e.addEventListener("contextmenu",ev=>{ev.preventDefault();ev.stopPropagation();fn(ev.clientX,ev.clientY)});
  e.addEventListener("pointerdown",ev=>{if(ev.pointerType==="mouse")return;t=setTimeout(()=>fn(ev.clientX,ev.clientY),550)});
  ["pointerup","pointercancel","pointermove"].forEach(n=>e.addEventListener(n,()=>clearTimeout(t)))}
function lpMenue(fx,x,y,punkte,wahl){fx.schirm.querySelectorAll(".lp-menue").forEach(m=>m.remove());
  const m=document.createElement("div");m.className="lp-menue";const a=fx.schirm.getBoundingClientRect();
  m.innerHTML=punkte.map(p=>p==="-"?"<hr>":`<button data-p="${p.id}"><span>${p.ico||""}</span>${p.t}${p.sub?"<em>›</em>":""}</button>`).join("");
  fx.schirm.append(m);m.style.left=Math.min(x-a.left,a.width-m.offsetWidth-8)+"px";m.style.top=Math.min(y-a.top,a.height-m.offsetHeight-40)+"px";
  m.querySelectorAll("[data-p]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();const p=punkte.find(q=>q.id===b.dataset.p);
    if(p.sub){const r=b.getBoundingClientRect();lpMenue(fx,r.right-4,r.top,p.sub,wahl);return}m.remove();wahl(p.id)});
  setTimeout(()=>document.addEventListener("pointerdown",function weg(ev){if(!m.contains(ev.target)&&!ev.target.closest(".lp-menue")){fx.schirm.querySelectorAll(".lp-menue").forEach(x=>x.remove());document.removeEventListener("pointerdown",weg)}}),0);
  return m}
const LP_MI={offen:"📂",kopie:"📄",ausschn:"✂️",umben:"✏️",loesch:"🗑️",neu:"➕",ordner:"📁",text:"📝",einf:"📋"};

/* Inhalt eines geöffneten Programms (für Endungs-Doktor) */
const LP_PROG={".mp4":["Video-Player","video"],".jpg":["Fotos","foto"],".mp3":["Musik-Player","musik"],".docx":["Word","text"]};
function lpProgInhalt(art){
  if(art==="video")return`<div class="pg-video"><div class="pg-play">▶</div><div class="pg-bar"><i></i></div></div>`;
  if(art==="foto")return`<div class="pg-foto"><svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#bfe3ff"/><circle cx="92" cy="18" r="9" fill="#ffd54a"/><path d="M0 70 L35 30 L60 55 L80 38 L120 70Z" fill="#5fb38a"/><path d="M50 62 q6-14 12 0" fill="#fff"/></svg></div>`;
  if(art==="musik")return`<div class="pg-musik">${"<i></i>".repeat(9)}</div>`;
  return`<div class="pg-text"><b>Aufstellung Samstag</b>${"<i></i>".repeat(5)}</div>`}

/* ===== 1. Endungs-Doktor: kaputte Datei, die richtige Endung draufziehen ===== */
function endungDoktor({titel,punkte=15,merke,auftrag,dateien,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ed=d.ed||0;const ENDS=Object.keys(LP_PROG);
  const zeichne=()=>{
    const fertig=d.ed>=dateien.length,D=dateien[d.ed]||{};
    el.innerHTML=laptop(`<div class="ed-feld">${fertig?`<div class="os-alles">Alle Dateien gehen wieder auf!</div>`
      :`<div class="ed-bett"><div class="ed-patient" id="edp"><span class="lp-i"><svg viewBox="0 0 64 76"><path d="M8 4 H42 L58 20 V70 Q58 74 54 74 H10 Q6 74 6 70 V8 Q6 4 10 4Z" fill="#eef0f5" stroke="#b9c0d0" stroke-width="1.5"/><path d="M42 4 V16 Q42 20 46 20 H58" fill="#e1e5ee" stroke="#b9c0d0" stroke-width="1.5"/>
          <path d="M20 29 l6 4 M26 29 l-6 4 M38 29 l6 4 M44 29 l-6 4" stroke="#6b7280" stroke-width="2.2" stroke-linecap="round"/><path d="M26 42 Q32 37 38 42" fill="none" stroke="#6b7280" stroke-width="2.2" stroke-linecap="round"/>
          <g transform="rotate(-24 46 54)"><rect x="34" y="50" width="26" height="9" rx="3" fill="#ffd9b0" stroke="#e8b27e"/><circle cx="44" cy="54.5" r=".9" fill="#e8b27e"/><circle cx="50" cy="54.5" r=".9" fill="#e8b27e"/></g>
          <text x="20" y="64" font-size="11" font-weight="700" fill="#9aa3b5" font-family="Fredoka,sans-serif">.???</text></svg></span>
        <span class="lp-n">${esc(D.name)}<b class="ed-loch">.???</b></span></div><div class="ed-decke"></div></div>
        <div class="ed-tablett"><span class="ed-t">💊 Medizin</span>${ENDS.map(e=>`<span class="ed-end" data-e="${e}" style="--f:${ENDUNG_FARBE[e.slice(1)]}"><i></i><b>${e}</b></span>`).join("")}</div>`}</div>
      <div class="ed-prog" id="edprog"></div>`,{leiste:fertig?"Alle wieder gesund":"Datei-Krankenhaus",fort:[d.ed,dateien.length]});
    if(fertig)return;
    const fx=lpFx(el),pat=el.querySelector("#edp"),prog=el.querySelector("#edprog");
    const versuch=(e,chip)=>{const [pname,part]=LP_PROG[e],ok=e===D.echt;
      prog.innerHTML=lpFenster(pname,"",ok?lpProgInhalt(part):`<div class="pg-fehler"><b>⚠</b><p>${pname} kann diese Datei nicht öffnen.</p></div>`,{cls:"auf"+(ok?"":" kaputt")});
      if(ok){chip.dataset.aus=1;chip.classList.add("weg");pat.querySelector(".lp-i").innerHTML=dateiBild("x"+e);pat.querySelector(".ed-loch").textContent=e;pat.classList.add("heil");fx.jubel(pat,"Geheilt!");
        for(let h=0;h<6;h++)setTimeout(()=>{const p=fx.rel(pat);fx.pop(p.x+(Math.random()-.5)*120,p.y-20-Math.random()*40,"❤","#ff6b8a")},h*90);
        d.ed++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ed>=dateien.length){fx.still();ctx.geschafft(punkte)}},1700)}
      else{fx.nein(pat,"Geht nicht!");setTimeout(()=>{prog.innerHTML=""},1300)}};
    el.querySelectorAll(".ed-end").forEach(c=>{const z=lpZiehbar(c,{ziele:()=>[pat],beimLoslassen:()=>{versuch(c.dataset.e,c);return c.dataset.e===D.echt},beiKlick:()=>versuch(c.dataset.e,c)})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ed>=dateien.length);ctx.pruefer=()=>{if(d.ed>=dateien.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh eine Endung auf die kaputte Datei.");return false};
  ctx.loesung=()=>{d.ed=dateien.length;zeichne()};
}}}

/* ===== 2. Endungs-Memory: Endung und Inhalt finden ===== */
function endungMemory({titel,punkte=10,merke,auftrag,paare,art="Memory"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  if(!d.mk||d.mk.length!==paare.length*2){d.mk=mischen(paare.flatMap((_,i)=>[i*2,i*2+1]));d.ok=[];ctx.speichern()}
  d.ok=d.ok||[];let offen=[],sperre=false;
  const karte=k=>{const [e,was,ico]=paare[k>>1];return k%2===0?`<b class="mm-end" style="--f:${ENDUNG_FARBE[e.replace(/^\./,"").split(" ")[0]]||"#6b7280"}">${esc(e)}</b>`:`<span class="mm-was"><i>${ico}</i>${esc(was)}</span>`};
  el.innerHTML=laptop(`<div class="mm-feld">${d.mk.map(k=>`<button class="mm-k${d.ok.includes(k>>1)?" auf fertig":""}" data-k="${k}"><span class="mm-in"><span class="mm-r" style="--mf:${["#ff8fab","#ffb347","#6fb1ff","#19b48f","#a98bff","#ff7a6b"][d.mk.indexOf(k)%6]}"></span><span class="mm-v">${karte(k)}</span></span></button>`).join("")}</div>`,{leiste:"Memory",fort:[d.ok.length,paare.length]});
  const fx=lpFx(el);
  el.querySelectorAll(".mm-k").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(sperre||b.classList.contains("auf"))return;
    b.classList.add("auf");offen.push(b);if(offen.length<2)return;
    const [a,c]=offen.map(x=>+x.dataset.k);
    if(a>>1===c>>1){d.ok.push(a>>1);ctx.speichern();offen.forEach(x=>{x.classList.add("fertig");fx.hopp(x)});fx.jubel(offen[1],"Paar!");offen=[];const dots=el.querySelector(".lp-dots");if(dots)dots.outerHTML=lpDots(d.ok.length,paare.length);
      if(d.ok.length>=paare.length)setTimeout(()=>ctx.geschafft(punkte),500)}
    else{sperre=true;offen.forEach(x=>fx.wackel(x));setTimeout(()=>{offen.forEach(x=>x.classList.remove("auf"));offen=[];sperre=false},900)}});
  ctx.fertig=()=>!!(d.ok.length>=paare.length);ctx.pruefer=()=>{if(d.ok.length>=paare.length){ctx.geschafft(punkte);return true}meldung(el,false,"Finde zuerst alle Paare.");return false};
  ctx.loesung=()=>{d.ok=paare.map((_,i)=>i);ctx.speichern();el.querySelectorAll(".mm-k").forEach(b=>b.classList.add("auf","fertig"))};
}}}

/* ===== 3. Eindringling: Ordner-Fenster, eine Datei gehört nicht hinein → rauswerfen ===== */
function eindringling({titel,punkte=10,merke,auftrag,runden,art="Finden"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ei=d.ei||0;
  const zeichne=()=>{
    const fertig=d.ei>=runden.length,R=runden[d.ei]||{};
    if(!fertig&&(!d.eo||d.eo.length!==R.dateien.length))d.eo=mischen(R.dateien.map((_,i)=>i));
    el.innerHTML=laptop(`<div class="ei-feld">${fertig?`<div class="os-alles">Alle Ordner sind sauber!</div>`
      :lpFenster(R.ordner.join(" › "),ordnerBild(LP_ART[R.ordner[0]]).replace("<svg",'<svg width="20" height="16"'),`<div class="lw-grid">${d.eo.map(i=>lpDatei(R.dateien[i],`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross",farbe:ORDNER_FARBE[LP_ART[R.ordner[0]]][0]})}</div>`,
      {leiste:fertig?"Alles ordentlich":"Finde den Eindringling",fort:[d.ei,runden.length]});
    if(fertig)return;
    const fx=lpFx(el);
    el.querySelectorAll(".lp-icon").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(i===0){b.dataset.aus=1;fx.jubel(b,"Raus!");b.animate([{transform:"none",opacity:1},{transform:"translate(260px,-160px) rotate(220deg) scale(.4)",opacity:0}],{duration:600,easing:"cubic-bezier(.4,0,.9,.6)",fill:"forwards"});
        d.ei++;d.eo=null;ctx.speichern();setTimeout(()=>{zeichne();if(d.ei>=runden.length)ctx.geschafft(punkte)},800)}
      else{ctx.fehler();fx.nein(b,"Passt doch!");fx.sag(false,`<b>${esc(R.dateien[i])}</b> gehört in diesen Ordner. Welche Endung passt <b>nicht</b>?`)}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ei>=runden.length);ctx.pruefer=()=>{if(d.ei>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Klick die Datei an, die nicht in den Ordner gehört.");return false};
  ctx.loesung=()=>{d.ei=runden.length;zeichne()};
}}}

/* ===== 4. Ordner-Reise: echtes Explorer-Fenster. Doppelklick öffnet, oben wächst der Pfad mit.
   modus "speichern": Datei im Zielordner speichern. modus "finden": Zieldatei doppelklicken. modus "raetsel": Hinweis-Dateien lesen, Codewort ins Schloss. ===== */
function ordnerReise({titel,punkte=10,merke,auftrag,baum,modus="speichern",ziel=[],datei="",hilfe=false,code="",art="Ordner"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  if(!Array.isArray(d.rp))d.rp=[];if(d.fertig==null)d.fertig=false;
  const knoten=p=>p.reduce((o,n)=>o&&o[n],baum);
  let auswahl=null,klickHinweis=0;
  const zeichne=(rein)=>{
    const hier=knoten(d.rp)||{},namen=Object.keys(hier).sort((a,b)=>(typeof hier[a]==="string")-(typeof hier[b]==="string")||a.localeCompare(b,"de",{numeric:true}));
    const naechster=hilfe&&!d.fertig&&ziel.slice(0,d.rp.length).every((n,k)=>n===d.rp[k])?ziel[d.rp.length]:null;
    const inhalt=namen.length?`<div class="lw-grid">${namen.map(n=>typeof hier[n]==="string"||hier[n]===null?lpDatei(n,`data-f="${esc(n)}"`):lpOrdner(n,lpOrdnerArt(d.rp.length?d.rp:[n]),`data-n="${esc(n)}"${n===naechster?' data-tipp="1"':""}`)).join("")}</div>`:`<p class="lw-leer">Dieser Ordner ist leer.</p>`;
    const fuss=modus==="speichern"?`<div class="lw-fuss"><span class="lw-mitnahme">${dateiBild(datei).replace("<svg",'<svg width="24"')} ${esc(datei)}</span><button class="btn" id="speich" ${d.fertig?"disabled":""}>Hier speichern</button></div>`
      :modus==="finden"?`<div class="lw-fuss lw-dk"><span class="lw-maus" aria-hidden="true">🖱️</span><span><b>Doppelklick</b> = Ordner oder Datei öffnen</span></div>`
      :modus==="raetsel"?`<div class="lw-fuss"><span class="lw-schloss">🔒 Codewort</span><input type="text" id="cw" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(d.v||"")}" placeholder="…"><button class="btn" id="cwok">Öffnen</button></div>`:"";
    el.innerHTML=laptop(`<div class="rs-feld">${lpFenster(d.rp.length?d.rp[d.rp.length-1]:"Dieser PC",LP_PC,inhalt,{pfad:lpPfad(d.rp,{zurueck:true}),cls:"auf gross"+(rein?" rein":""),fuss,farbe:d.rp.length?ORDNER_FARBE[lpOrdnerArt(d.rp)][0]:"#6fb1ff"})}<div class="ed-prog" id="txt"></div></div>`,
      {leiste:modus==="speichern"?`Speichere: ${datei}`:modus==="finden"?`Suche: ${datei}`:"Folge den Hinweisen"});
    const fx=lpFx(el);
    el.querySelector("#lwzur").onclick=()=>{if(!d.rp.length)return;d.rp.pop();ctx.speichern();zeichne(true)};
    el.querySelectorAll("[data-n]").forEach(b=>{
      b.ondblclick=()=>{d.rp.push(b.dataset.n);ctx.speichern();zeichne(true)};
      /* Seit 04.12.2026 (Talib: Doppelklick nicht klar): zweiter einzelner Klick auf das schon markierte Symbol öffnet auch; erster Klick zeigt sofort „Doppelklick!“ */
      b.onclick=e=>{const schon=b.classList.contains("an");el.querySelectorAll(".lp-icon.an").forEach(x=>x.classList.remove("an"));b.classList.add("an");
        if(e.pointerType!=="mouse"&&e.detail===1&&matchMedia("(pointer:coarse)").matches){d.rp.push(b.dataset.n);ctx.speichern();zeichne(true);return}
        if(schon&&e.detail===1){d.rp.push(b.dataset.n);ctx.speichern();zeichne(true);return}
        if(e.detail===1&&klickHinweis++<3)fx.popAn(b,"Doppelklick!","#2f6fd6")}});
    el.querySelectorAll("[data-f]").forEach(b=>{const n=b.dataset.f;
      const oeffne=()=>{if(modus==="finden"){if(d.rp.join("/")===ziel.join("/")&&n===datei){if(!d.fertig){d.fertig=true;ctx.speichern();fx.jubel(b,"Gefunden!");ctx.geschafft(punkte)}}else{ctx.fehler();fx.nein(b,"Falsche Datei")}}
        else if(modus==="raetsel"&&typeof hier[n]==="string"){el.querySelector("#txt").innerHTML=lpFenster(n,"📝",`<p class="pg-notiz">${hier[n]}</p>`,{cls:"auf"})}};
      b.ondblclick=oeffne;b.onclick=e=>{const schon=b.classList.contains("an");el.querySelectorAll(".lp-icon.an").forEach(x=>x.classList.remove("an"));b.classList.add("an");
        if(matchMedia("(pointer:coarse)").matches||(schon&&e.detail===1))return oeffne();
        if(e.detail===1&&modus!=="speichern")fx.popAn(b,"Doppelklick zum Öffnen!","#2f6fd6")}});
    const sp=el.querySelector("#speich");if(sp)sp.onclick=()=>{if(d.fertig)return;
      if(d.rp.join("/")===ziel.join("/")){d.fertig=true;ctx.speichern();sp.disabled=true;
        const grid=el.querySelector(".lw-grid")||el.querySelector(".lw-inhalt");grid.insertAdjacentHTML(grid.classList.contains("lw-grid")?"beforeend":"afterbegin",lpDatei(datei,'data-neu="1"'));
        const neu=el.querySelector("[data-neu]");neu.classList.add("plopp");fx.jubel(neu,"Gespeichert!");setTimeout(()=>ctx.geschafft(punkte),500)}
      else{ctx.fehler();fx.nein(sp,"Falscher Ordner");fx.sag(false,d.rp.length?`Hier nicht. Der Weg ist: <b>${ziel.join(" › ")}</b>`:"Öffne zuerst einen Ordner mit Doppelklick.")}};
    const cw=el.querySelector("#cw");if(cw){cw.oninput=()=>{d.v=cw.value;ctx.speichern()};
      const pruef=()=>{const v=(d.v||"").trim().toUpperCase();if(!v)return;if(v===code){if(!d.fertig){d.fertig=true;ctx.speichern();fx.banner("Schrank offen! 🏆");ctx.geschafft(punkte)}}else if(d.falsch!==v){d.falsch=v;ctx.fehler();fx.nein(cw,"Falsch")}else fx.nein(cw,"Falsch")};
      el.querySelector("#cwok").onclick=pruef;cw.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();pruef()}}}
  };
  zeichne();
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(punkte);return true}
    meldung(el,false,modus==="speichern"?"Öffne den richtigen Ordner und tippe auf „Hier speichern“.":modus==="finden"?"Öffne die Ordner bis zur Datei. Dann Doppelklick auf die Datei.":"Folge den Hinweisen. Das Codewort steht in der letzten Datei.");return false};
  ctx.loesung=()=>{d.rp=modus==="raetsel"?[]:ziel.slice();if(modus==="raetsel")d.v=code;zeichne()};
}}}

/* ===== 5. Pfad-Detektiv: auf den Ordner im Pfad tippen, in dem die Datei direkt liegt ===== */
function pfadDetektiv({titel,punkte=10,merke,auftrag,pfad,datei,baum,art="Pfad"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Seit 02.12.2026 (23 Uhr, Talib: „undeutlich“): Der Pfad steht groß als Kette aus Ordnern, am Ende die Datei.
     Man tippt den Ordner an, in dem sie liegt. Er öffnet sich darunter: Liegt sie dort, fliegt sie hinein. Sonst sieht man: hier nicht. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.pz=d.pz??null;
  const farbe=k=>ORDNER_FARBE[lpOrdnerArt(pfad)]?.[0]||"#6fb1ff";
  const zeichne=()=>{const k=d.pz,ok=k===pfad.length;
    const inhalt=k==null?`<p class="pk-leer">👆 Tippe oben auf einen Ordner.</p>`:(()=>{const o=pfad.slice(0,k).reduce((a,n)=>a&&a[n],baum)||{},n=Object.keys(o).filter(x=>x!==datei);
        return`<div class="lw-grid">${n.map(x=>typeof o[x]==="string"?lpDatei(x):lpOrdner(x,lpOrdnerArt(pfad))).join("")}${ok?lpDatei(datei,'id="pkneu"'):""}</div>${ok?"":`<p class="pk-nicht">Hier ist <b>${esc(datei)}</b> nicht.</p>`}`})();
    el.innerHTML=laptop(`<div class="pk-feld">
      <div class="pk-kette">${[["💻","Dieser PC"],...pfad.map(n=>["📁",n])].map(([ico,n],i)=>`<button class="pk-glied${d.pz===i?" an":""}${ok&&i===pfad.length?" richtig":""}" data-c="${i}">${i?ordnerBild(lpOrdnerArt(pfad)):LP_PC.replace(/width="18" height="18"/,'width="40" height="40"')}<span>${esc(n)}</span></button><i class="pk-pfeil">›</i>`).join("")}
        <span class="pk-datei${ok?" weg":""}" id="pkd">${dateiBild(datei)}<span>${esc(datei)}</span></span></div>
      ${lpFenster(k==null?"…":k===0?"Dieser PC":pfad[k-1],k==null?"📂":k===0?LP_PC:ordnerBild(lpOrdnerArt(pfad)).replace("<svg",'<svg width="20" height="16"'),inhalt,{cls:"auf gross pk-fenster",farbe:k?farbe():"#6fb1ff"})}</div>`,{leiste:"Pfad lesen"});
    const fx=lpFx(el);
    el.querySelectorAll(".pk-glied").forEach(c=>c.onclick=()=>{if(d.pz===pfad.length)return;const i=+c.dataset.c;d.pz=i;ctx.speichern();
      if(i===pfad.length){const quelle=el.querySelector("#pkd").getBoundingClientRect();zeichne();
        const neu=el.querySelector("#pkneu"),ziel=neu.getBoundingClientRect();
        neu.animate([{transform:`translate(${quelle.left-ziel.left}px,${quelle.top-ziel.top}px) scale(1.2)`},{transform:"none"}],{duration:600,easing:"cubic-bezier(.3,1.2,.5,1)"});
        fx.jubel(el.querySelector(".pk-glied.richtig"),"Da liegt sie!");setTimeout(()=>ctx.geschafft(punkte),700)}
      else{zeichne();ctx.fehler();fx.nein(el.querySelectorAll(".pk-glied")[i],"Hier nicht!")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.pz===pfad.length);ctx.pruefer=()=>{if(d.pz===pfad.length){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe oben den Ordner an, in dem die Datei liegt.");return false};
  ctx.loesung=()=>{d.pz=pfad.length;zeichne()};
}}}

/* ===== 6. Ordner-Tiefe: Ordner öffnen sich wie Schachteln ineinander, dann die Zahl antippen ===== */
function ordnerTiefe({titel,punkte=10,merke,auftrag,pfad,datei,antwort,art="Zählen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  
  const schachtel=k=>k>=pfad.length?`<div class="tf-datei">${dateiBild(datei).replace("<svg",'<svg width="40"')}<span>${esc(datei)}</span></div>`
    :`<div class="tf-box" style="--f:${["#ff8fab","#ffb347","#a98bff","#6fb1ff","#19b48f"][k%5]}"><span class="tf-name">${ordnerBild(["b","v","m","d","x"][k%5]).replace("<svg",'<svg width="22" height="18"')} ${esc(pfad[k])}</span>${schachtel(k+1)}</div>`;
  el.innerHTML=laptop(`<div class="tf-feld"><div class="tf-pc">${LP_PC} Dieser PC${schachtel(0)}</div>
    <div class="tf-rechts"><div class="tf-frage"><b>Wie viele Ordner</b> musst du öffnen?</div><div class="tf-zahlen">${[2,3,4,5,6].map(z=>`<button class="tf-z" data-z="${z}">${z}</button>`).join("")}</div></div></div>`,{leiste:"Zähl die Ordner"});
  const fx=lpFx(el);
  el.querySelectorAll(".tf-box").forEach((b,k)=>b.style.animationDelay=(k*.35)+"s");
  if(d.ok)el.querySelector(`[data-z="${antwort}"]`).classList.add("richtig");
  el.querySelectorAll(".tf-z").forEach(b=>b.onclick=()=>{if(d.ok)return;
    if(+b.dataset.z===antwort){d.ok=true;ctx.speichern();b.classList.add("richtig");fx.jubel(b,"Genau!");
      el.querySelectorAll(".tf-name").forEach((n,k)=>setTimeout(()=>{n.dataset.n=k+1;n.classList.add("gezaehlt")},k*250));setTimeout(()=>ctx.geschafft(punkte),pfad.length*250+300)}
    else{ctx.fehler();fx.nein(b);fx.sag(false,"Zähl nur die farbigen Ordner. „Dieser PC“ und die Datei zählen nicht.")}});
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe auf die richtige Zahl.");return false};
  ctx.loesung=()=>{el.querySelector(`[data-z="${antwort}"]`).click()};
}}}

/* ===== 7. Such-Blitz: EIN Suchfeld. Was nicht passt, fliegt weg. Antwort per Antippen (Datei oder Zahl) ===== */
function suchBlitz({titel,punkte=15,merke,auftrag,dateien,fragen,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.sb=d.sb||0;d.q=d.q||"";
  const zeichne=()=>{
    const fertig=d.sb>=fragen.length,F=fragen[d.sb]||{};
    el.innerHTML=laptop(`<div class="sb-feld">${fertig?`<div class="os-alles">Such-Profi!</div>`:`
      <div class="sb-frage">${F.frage}</div>
      ${lpFenster("Alle Dateien","🔍",`<div class="lw-grid klein" id="sbg">${dateien.map((n,i)=>lpDatei(n,`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross",pfad:`<div class="lw-pfad"><span class="sb-suche">🔍 <input type="text" id="sbq" placeholder="Suchen …" autocomplete="off" spellcheck="false" value="${esc(d.q)}"></span><span class="sb-zahl" id="sbz"></span></div>`})}
      ${F.zahl?`<div class="tf-zahlen sb-z">${F.optionen.map(z=>`<button class="tf-z" data-z="${z}">${z}</button>`).join("")}</div>`:""}`}</div>`,{leiste:fertig?"Fertig":"Suchen",fort:[d.sb,fragen.length]});
    if(fertig)return;
    if(lpSetze(el,F.frage))el.querySelector(".sb-frage")?.remove();
    const fx=lpFx(el),q=el.querySelector("#sbq"),icons=[...el.querySelectorAll("#sbg .lp-icon")];
    const filter=()=>{const s=d.q.trim().toLowerCase();let n=0;icons.forEach(b=>{const t=dateien[+b.dataset.i].toLowerCase().includes(s)||!s;b.classList.toggle("weg",!t);if(t)n++;if(t&&s)b.classList.add("treffer");else b.classList.remove("treffer")});
      el.querySelector("#sbz").textContent=s?`${n} ${n===1?"Treffer":"Treffer"}`:""};
    q.oninput=()=>{d.q=q.value;ctx.speichern();filter()};filter();setTimeout(()=>q.focus(),50);
    const weiter=(b)=>{fx.jubel(b,"Richtig!");d.sb++;d.q="";ctx.speichern();setTimeout(()=>{zeichne();if(d.sb>=fragen.length)ctx.geschafft(punkte)},700)};
    icons.forEach(b=>b.onclick=()=>{if(F.zahl)return;const n=dateien[+b.dataset.i];
      if(F.antwort.includes(n))weiter(b);else{ctx.fehler();fx.nein(b);fx.sag(false,F.tipp||"Das ist nicht die gesuchte Datei.")}});
    el.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{if(String(b.dataset.z)===String(F.antwort[0]))weiter(b);else{ctx.fehler();fx.nein(b);fx.sag(false,F.tipp||"Zähl die Treffer noch einmal.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sb>=fragen.length);ctx.pruefer=()=>{if(d.sb>=fragen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Benutze das Suchfeld und beantworte die Frage.");return false};
  ctx.loesung=()=>{d.sb=fragen.length;zeichne()};
}}}

/* ===== 8. Sortier-Detektiv: Explorer-Liste, Spaltenkopf anklicken sortiert (mit Animation), dann die Datei oben antippen ===== */
function sortDetektiv({titel,punkte=15,merke,auftrag,dateien,fragen,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.sd=d.sd||0;let sort=null,ab=true,fehlR=0;const maxG=Math.max(...dateien.map(x=>x[4]));
  const zeichne=()=>{
    const fertig=d.sd>=fragen.length,F=fragen[d.sd]||{};
    const rf=[...dateien];if(sort==="n")rf.sort((a,b)=>a[0].localeCompare(b[0]));if(sort==="d")rf.sort((a,b)=>b[2]-a[2]);if(sort==="g")rf.sort((a,b)=>b[4]-a[4]);if(sort&&!ab)rf.reverse();
    const kopf=(k,t,ico)=>`<button class="sd-h${sort===k?" an":""}${fehlR>=2&&F.spalte===k?" tipp":""}" data-s="${k}">${ico} ${t}${sort===k?(ab?" ▼":" ▲"):""}</button>`;
    el.innerHTML=laptop(`<div class="sb-feld">${fertig?`<div class="os-alles">Detektiv-Arbeit erledigt!</div>`:`
      <div class="sb-frage">${F.frage}</div>
      ${lpFenster("Dateien vom Trainer","📁",`<div class="sd-tab"><div class="sd-kopf">${kopf("n","Name","🔤")}${kopf("d","Geändert am","📅")}${kopf("g","Größe","⚖️")}</div>
        ${rf.map(x=>`<button class="sd-z" data-n="${esc(x[0])}"><span class="sd-n">${dateiBild(x[0]).replace("<svg",'<svg width="20"')} ${esc(x[0])}</span><span class="sd-d">${x[1]}</span><span class="sd-g"><i style="width:${Math.max(4,Math.round(Math.log10(x[4]+1)/Math.log10(maxG+1)*100))}%"></i>${x[3]}</span></button>`).join("")}</div>`,{cls:"auf gross"})}`}</div>`,
      {leiste:fertig?"Fertig":"Detektiv",fort:[d.sd,fragen.length]});
    if(fertig)return;
    const fx=lpFx(el);
    if(lpSetze(el,F.frage))el.querySelector(".sb-frage")?.remove();
    el.querySelectorAll(".sd-h").forEach(h=>h.onclick=()=>{const k=h.dataset.s;
      const vorher=new Map([...el.querySelectorAll(".sd-z")].map(z=>[z.dataset.n,z.getBoundingClientRect().top]));
      if(sort===k)ab=!ab;else{sort=k;ab=true}zeichne();
      el.querySelectorAll(".sd-z").forEach(z=>{const v=vorher.get(z.dataset.n),n=z.getBoundingClientRect().top;if(v!=null&&v!==n)z.animate([{transform:`translateY(${v-n}px)`},{transform:"none"}],{duration:450,easing:"cubic-bezier(.3,1.2,.5,1)"})})});
    el.querySelectorAll(".sd-z").forEach(z=>z.onclick=()=>{if(z.dataset.n===F.antwort){fx.jubel(z,"Erwischt!");d.sd++;fehlR=0;ctx.speichern();setTimeout(()=>{sort=null;zeichne();if(d.sd>=fragen.length)ctx.geschafft(punkte)},700)}
      else{ctx.fehler();fehlR++;fx.nein(z);fx.sag(false,fehlR>=2?`Tipp oben auf <b>${{n:"Name",d:"Geändert am",g:"Größe"}[F.spalte]}</b>. Dann steht die Antwort ganz oben.`:"Nicht raten: Sortier zuerst die Liste.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sd>=fragen.length);ctx.pruefer=()=>{if(d.sd>=fragen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Sortier die Liste und tippe auf die gesuchte Datei.");return false};
  ctx.loesung=()=>{d.sd=fragen.length;zeichne()};
}}}

/* ===== 9. Namen-Check: Karten-Stapel, 👍 guter Name / 👎 schlechter Name (Knopf oder Wischen) ===== */
function namenCheck({titel,punkte=10,merke,auftrag,karten,art="Entscheiden"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Karte oben in der Mitte, darunter zwei Kisten: links „Schlechter Name“, rechts „Guter Name“. Ziehen oder auf die Kiste tippen. */
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.nr||d.nr.length!==karten.length){d.nr=mischen(karten.map((_,i)=>i));d.nk=0;ctx.speichern()}
  const kiste=g=>{const drin=d.nr.slice(0,d.nk).filter(i=>karten[i][1]===g);
    return`<button class="nc-kiste ${g?"gut":"schlecht"}" data-g="${g?1:0}" aria-label="${g?"Guter Name":"Schlechter Name"}">
      <span class="nc-hier">${drin.map((i,k)=>`<i style="--r:${(k%3-1)*9}deg;--x:${(k%4)*18-27}px">${dateiBild(karten[i][0],{gesicht:false})}</i>`).join("")}</span>
      <span class="nc-front"><b>${g?"👍 Guter Name":"👎 Schlechter Name"}</b>${drin.length?`<em>${drin.length}</em>`:""}</span></button>`};
  const zeichne=()=>{const fertig=d.nk>=karten.length,i=d.nr[d.nk];
    el.innerHTML=laptop(`<div class="nc-feld"><div class="nc-mitte">${fertig?`<div class="os-alles">Namen-Profi!</div>`:`<div class="nc-karte" id="nck"><span class="nc-bild">${dateiBild(karten[i][0])}</span><b>${lpName(karten[i][0])}</b></div>`}</div>
      <div class="nc-kisten">${kiste(false)}${kiste(true)}</div></div>`,{leiste:fertig?"Fertig":"Verrät der Name, was drin ist?",fort:[d.nk,karten.length]});
    if(fertig)return;
    const fx=lpFx(el),k=el.querySelector("#nck"),abl=[...el.querySelectorAll(".nc-kiste")];let z=null;
    const urteil=(gut,box)=>{if(k.dataset.aus)return false;
      if(gut===karten[i][1]){d.nk++;ctx.speichern();fx.jubel(box,gut?"Guter Name!":"Stimmt!");z.einsaugen(box.querySelector(".nc-hier"),()=>{zeichne();if(d.nk>=karten.length)ctx.geschafft(punkte)});return true}
      ctx.fehler();fx.nein(box,gut?"Unklar!":"Der ist gut!");fx.wackel(k);fx.sag(false,gut?"Bei diesem Namen weiß man nicht, was in der Datei ist.":"Dieser Name verrät, was drin ist. Das ist gut!");return false};
    z=lpZiehbar(k,{ziele:()=>abl,beimLoslassen:t=>urteil(t.dataset.g==="1",t)});
    abl.forEach(b=>b.onclick=()=>urteil(b.dataset.g==="1",b));
  };
  zeichne();
  ctx.fertig=()=>!!(d.nk>=karten.length);ctx.pruefer=()=>{if(d.nk>=karten.length){ctx.geschafft(punkte);return true}meldung(el,false,"Sortiere jede Datei: guter oder schlechter Name?");return false};
  ctx.loesung=()=>{d.nk=karten.length;zeichne()};
}}}

/* ===== 10. Umbenennen wie echt: Rechtsklick → Umbenennen → tippen → Enter ===== */
function umbenennen({titel,punkte=15,merke,auftrag,runden,art="Umbenennen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ub=d.ub||0;
  const zeichne=()=>{const fertig=d.ub>=runden.length,R=runden[d.ub]||{};
    const prog={jpg:["Fotos","#e8668a"],mp4:["Video-Player","#e5743f"],docx:["Word","#4a8fe6"]}[R.start&&R.start.split(".").pop()]||["Vorschau","#6fb1ff"];
    el.innerHTML=laptop(`<div class="ub-feld">${fertig?`<div class="os-alles">Alles gut benannt!</div>`:`
      <div class="ub-oben">${lpFenster(prog[0]+" – Vorschau","👁️",`<div class="ub-bild">${R.bild||"📋"}</div><p class="ub-unter">${esc(R.was||"")}</p>`,{cls:"auf ub-fenster",farbe:prog[1]})}
        <div class="ub-pfeil">→</div>
        <div class="ub-platz">${lpDatei(d.neu||R.start,'id="ubd"')}</div></div>
      <ol class="ub-schritte"><li class="${d.us>=1?"ok":""}"><b>1</b>Rechtsklick auf die Datei</li><li class="${d.us>=2?"ok":""}"><b>2</b>„Umbenennen“ wählen</li><li class="${d.us>=3?"ok":""}"><b>3</b>Namen tippen + Enter</li></ol>`}</div>`,
      {leiste:fertig?"Fertig":"Umbenennen",fort:runden.length>1?[d.ub,runden.length]:null});
    if(fertig)return;
    const fx=lpFx(el),f=el.querySelector("#ubd"),schritt=n=>{d.us=n;el.querySelectorAll(".ub-schritte li").forEach((s,k)=>s.classList.toggle("ok",k<n))};
    f.onclick=()=>{f.classList.add("an")};
    f.ondblclick=()=>fx.popAn(f,"Rechtsklick!","#2f6fd6");
    lpRechtsklick(f,(x,y)=>{schritt(1);f.classList.add("an");lpMenue(fx,x,y,[{id:"offen",t:"Öffnen",ico:LP_MI.offen},{id:"kopie",t:"Kopieren",ico:LP_MI.kopie},{id:"umben",t:"Umbenennen",ico:LP_MI.umben},"-",{id:"loesch",t:"Löschen",ico:LP_MI.loesch}],
      id=>{if(id!=="umben"){fx.nein(f,"Nicht das");return}schritt(2);
        const lab=f.querySelector(".lp-n"),alt=R.start,punkt=alt.lastIndexOf(".");
        lab.innerHTML=`<input class="ub-in" value="${esc(alt)}" spellcheck="false" autocomplete="off">`;const inp=lab.querySelector("input");inp.focus();inp.setSelectionRange(0,R.endung?alt.length:Math.max(0,punkt));
        inp.onpointerdown=e=>e.stopPropagation();
        inp.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();const v=inp.value.trim(),k=v.toLowerCase();schritt(3);
          const fehler=R.pruef(k,v);
          if(!fehler){lab.textContent=v;d.neu=null;d.us=0;fx.jubel(f,"Umbenannt!");d.ub++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ub>=runden.length)ctx.geschafft(punkte)},900)}
          else{ctx.fehler();fx.nein(inp,"Noch nicht");fx.sag(false,fehler)}}})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ub>=runden.length);ctx.pruefer=()=>{if(d.ub>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Rechtsklick auf die Datei → „Umbenennen“ → Namen tippen → Enter.");return false};
  ctx.loesung=()=>{d.ub=runden.length;zeichne()};
}}}

/* ===== 11. Neuer Ordner wie echt: Rechtsklick auf freie Stelle → Neu → Ordner → Namen tippen → Enter ===== */
function neuerOrdner({titel,punkte=10,merke,auftrag,name,art="Anlegen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="no-feld" id="nof">${lpOrdner("Bilder","b")}${lpOrdner("Videos","v")}${lpOrdner("Dokumente","d")}${d.ok?lpOrdner(name,"x",'data-neu="1"'):""}<span id="noplatz"></span></div>
      <div class="ub-schritte unten"><span>🖱️ Rechtsklick auf eine freie Stelle</span><span>➕ Neu › Ordner</span><span>⌨️ ${esc(name)} + Enter</span></div>`,{leiste:d.ok?"Ordner angelegt":`Lege den Ordner „${name}“ an`});
    if(d.ok)return;
    const fx=lpFx(el),feld=el.querySelector("#nof"),sch=el.querySelectorAll(".ub-schritte span");
    lpRechtsklick(feld,(x,y)=>{sch[0].classList.add("ok");lpMenue(fx,x,y,[{id:"ansicht",t:"Ansicht"},{id:"aktual",t:"Aktualisieren"},"-",{id:"neu",t:"Neu",ico:LP_MI.neu,sub:[{id:"ordner",t:"Ordner",ico:LP_MI.ordner},{id:"text",t:"Textdokument",ico:LP_MI.text}]}],
      id=>{if(id!=="ordner"){fx.nein(null,"Nicht das");fx.sag(false,"Fahr auf „Neu“ und wähle dann „Ordner“.");return}sch[1].classList.add("ok");
        const p=el.querySelector("#noplatz");p.outerHTML=`<span class="lp-icon ordner plopp" id="nneu"><span class="lp-i">${ordnerBild("x")}</span><span class="lp-n"><input class="ub-in" value="Neuer Ordner" spellcheck="false"></span></span>`;
        const inp=el.querySelector("#nneu input");inp.focus();inp.select();
        inp.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();sch[2].classList.add("ok");
          if(inp.value.trim().toLowerCase()===name.toLowerCase()){d.ok=true;ctx.speichern();el.querySelector("#nneu .lp-n").textContent=name;fx.jubel(el.querySelector("#nneu"),"Neuer Ordner!");setTimeout(()=>ctx.geschafft(punkte),600)}
          else{ctx.fehler();fx.nein(inp,"Name?");fx.sag(false,`Der Ordner soll <b>${esc(name)}</b> heißen.`)}}})});
    feld.querySelectorAll(".lp-icon").forEach(b=>b.addEventListener("contextmenu",e=>{e.preventDefault();e.stopPropagation();fx.nein(b,"Freie Stelle!")}));
  };
  zeichne();
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Rechtsklick auf eine freie Stelle → Neu → Ordner.");return false};
  ctx.loesung=()=>{d.ok=true;zeichne()};
}}}

/* ===== 12. Stick-Mission: Laptop-Desktop, USB-Stick-Fenster, Papierkorb. Ziehen auf den Stick fragt: Kopieren oder Verschieben? ===== */
function stickMission({titel,punkte=20,merke,auftrag,start,missionen,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Desktop links, USB-Stick-Fenster rechts, Papierkorb unten. Zieht man eine Datei auf den Stick (oder zurück), bleibt sie dort liegen
     und daneben erscheinen zwei große Knöpfe: Kopieren / Verschieben. Dann fliegt sie hinein. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.sm=d.sm||0;if(!d.o)d.o=JSON.parse(JSON.stringify(start));d.o.korb=d.o.korb||[];
  const zeichne=()=>{const fertig=d.sm>=missionen.length,M=missionen[d.sm]||{};
    el.innerHTML=laptop(`<div class="sm-feld">
      <div class="sm-auftrag">${fertig?"Alle Aufträge erledigt!":M.auftrag}</div>
      <div class="sm-desk" id="smd"><span class="sm-t">💻 Laptop</span><div class="sm-dat">${d.o.laptop.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="laptop"`)).join("")}</div></div>
      ${lpFenster("USB-Stick (E:)",LP_STICK.replace("<svg",'<svg width="18" height="18"'),`<div class="sm-dat">${d.o.stick.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="stick"`)).join("")||'<p class="lw-leer sm-hier">⬇ Zieh eine Datei hierher</p>'}</div>`,{cls:"sm-stick",id:"smst",farbe:"#4a8fe6"})}
      <button class="sm-korb" id="smk"><span>${LP_KORB(d.o.korb.length)}</span><b>Papierkorb</b></button>
      ${d.korbAuf?lpFenster("Papierkorb","🗑️",`<div class="sm-dat">${d.o.korb.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="korb"`)).join("")||'<p class="lw-leer">leer</p>'}</div>`,{cls:"auf sm-korbf",id:"smkf",farbe:"#8a93ad"}):""}
    </div>`,{leiste:fertig?"Fertig":"Zieh die Dateien",fort:[d.sm,missionen.length]});
    if(fertig)return;
    if(lpSetze(el,M.auftrag))el.querySelector(".sm-auftrag")?.remove();
    const fx=lpFx(el),desk=el.querySelector("#smd"),stick=el.querySelector("#smst"),korb=el.querySelector("#smk");
    const oeffneKorb=()=>{d.korbAuf=!d.korbAuf;ctx.speichern();zeichne()};
    korb.ondblclick=oeffneKorb;korb.onclick=()=>{if(matchMedia("(pointer:coarse)").matches)oeffneKorb();else if(!d.korbAuf)fx.popAn(korb,"Doppelklick!","#2f6fd6")};
    const pruefe=()=>{if(M.test((o,n)=>d.o[o].includes(n))){fx.banner("Auftrag erledigt!");d.sm++;d.korbAuf=false;ctx.speichern();setTimeout(()=>{zeichne();if(d.sm>=missionen.length)ctx.geschafft(punkte)},1100)}};
    const raus=(von,n)=>{d.o[von]=d.o[von].filter(x=>x!==n)},rein=(o,n)=>{if(!d.o[o].includes(n))d.o[o].push(n)};
    const ziel=t=>t===stick?"stick":t===korb?"korb":"laptop";
    /* Seit 04.12.2026: Was zu tun ist, leuchtet (Datei mit Ring, Ziel orange). zeig:{datei,von,ziel} in der Mission */
    const Z=M.zeig;if(Z){const korbZu=Z.von==="korb"&&!d.korbAuf;
      const dz=korbZu?null:el.querySelector(`.sm-feld .lp-icon.datei[data-von="${Z.von||"laptop"}"][data-n="${Z.datei}"]`);if(dz)dz.dataset.tipp="1";
      const zz=korbZu?korb:{stick,korb,laptop:desk}[Z.ziel];zz?.classList.add("sm-tipp")}
    const wahlWeg=()=>fx.schirm.querySelectorAll(".sm-wahl").forEach(w=>w.remove());
    el.querySelectorAll(".sm-feld .lp-icon.datei").forEach(f=>{const von=f.dataset.von,n=f.dataset.n;
      const z=lpZiehbar(f,{ziele:()=>[desk,stick,korb].filter(x=>x),beimLoslassen:t=>{const zz=ziel(t);if(zz===von)return false;
        if(zz==="korb"){raus(von,n);rein("korb",n);ctx.speichern();fx.popAn(korb,"Gelöscht","#6b7280");z.einsaugen(korb,()=>{zeichne();pruefe()});return true}
        if(von==="korb"){raus("korb",n);rein(zz,n);ctx.speichern();fx.jubel(t,"Zurückgeholt!");z.einsaugen(t,()=>{zeichne();pruefe()});return true}
        /* Laptop ↔ Stick: Datei bleibt liegen, Wahl erscheint daneben */
        wahlWeg();const w=document.createElement("div");w.className="sm-wahl";const r=fx.rel(f);
        w.innerHTML=`<button data-w="k"><span>📄📄</span>Kopieren<em>Datei bleibt auch hier</em></button><button data-w="v"><span>📄➡️</span>Verschieben<em>Datei zieht um</em></button><button class="sm-x" data-w="x" aria-label="Abbrechen">✕</button>`;
        fx.schirm.append(w);w.style.left=Math.max(8,Math.min(r.x-150,fx.schirm.clientWidth-318))+"px";w.style.top=Math.max(8,Math.min(r.y+40,fx.schirm.clientHeight-150))+"px";
        w.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{wahlWeg();const a=b.dataset.w;if(a==="x"){f.classList.remove("haelt");z.zurueck();return}
          if(a==="v")raus(von,n);rein(zz,n);ctx.speichern();fx.jubel(t,a==="k"?"Kopiert!":"Verschoben!");
          if(a==="k"){const c=f.cloneNode(true);c.style.cssText="";c.removeAttribute("data-aus");f.after(c);c.classList.add("plopp")}
          z.einsaugen(t.querySelector(".sm-dat")||t,()=>{zeichne();pruefe()})});
        f.classList.add("haelt");return "halten"}})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sm>=missionen.length);ctx.pruefer=()=>{if(d.sm>=missionen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Erledige zuerst den Auftrag oben.");return false};
  ctx.loesung=()=>{d.sm=missionen.length;zeichne()};
}}}

/* ===== 13. Papierkorb-Rettung: Papierkorb ist offen. Was der Trainer braucht, rausziehen (oder antippen) ===== */
function korbRettung({titel,punkte=10,merke,auftrag,karten,art="Retten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Seit 02.12.2026 (22:45, Talib: „unklar“): Links ein Zettel vom Trainer mit den 4 Dateien, die er braucht (Haken beim Retten),
     darunter das Ablagefeld „Laptop“. Retten: ins Feld ziehen ODER Rechtsklick → Wiederherstellen. Müll wird abgewiesen. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.kr=d.kr||[];const n=karten.filter(k=>k[1]).length;
  const zeichne=()=>{const fertig=d.kr.length>=n;
    el.innerHTML=laptop(`<div class="kr-feld">
      <div class="kr-links">
        <div class="kr-zettel"><b>📝 Das brauche ich noch!</b><ul>${karten.filter(k=>k[1]).map(k=>{const i=karten.indexOf(k);return`<li class="${d.kr.includes(i)?"ok":""}"><i>${d.kr.includes(i)?"✓":""}</i>${lpName(k[0])}</li>`}).join("")}</ul><span>– Trainer</span></div>
        <div class="kr-ziel" id="krd"><span class="kr-zt">💻 Laptop</span><div class="sm-dat">${d.kr.map(i=>lpDatei(karten[i][0])).join("")}</div>${fertig?"":`<em class="kr-pfeil">⬅ Hierher ziehen</em>`}</div>
      </div>
      ${lpFenster("Papierkorb","🗑️",`<div class="lw-grid">${karten.map((k,i)=>d.kr.includes(i)?"":lpDatei(k[0],`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross kr-korb",farbe:"#8a93ad"})}</div>`,
      {leiste:fertig?"Alles Wichtige gerettet":"Papierkorb",fort:[d.kr.length,n]});
    if(fertig)return;
    const fx=lpFx(el),desk=el.querySelector("#krd");
    const retten=(b,z)=>{const i=+b.dataset.i;
      if(karten[i][1]){d.kr.push(i);ctx.speichern();const fertigJetzt=d.kr.length>=n;
        const go=()=>{zeichne();fx.jubel(el.querySelector("#krd"),"Gerettet!");if(fertigJetzt)ctx.geschafft(punkte)};if(z)z.einsaugen(desk,go);else go();return true}
      ctx.fehler();fx.nein(b,"Steht nicht auf dem Zettel!");fx.sag(false,(karten[i][2]?karten[i][2]+" ":"")+"Rette nur, was auf dem Zettel steht.");return false};
    el.querySelectorAll("[data-i]").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[desk],beimLoslassen:()=>retten(b,z),beiKlick:()=>fx.popAn(b,"Ziehen oder Rechtsklick","#2f6fd6")});
      lpRechtsklick(b,(x,y)=>lpMenue(fx,x,y,[{id:"wieder",t:"Wiederherstellen",ico:"♻️"},{id:"loesch",t:"Endgültig löschen",ico:LP_MI.loesch}],id=>{if(id==="wieder")retten(b,z);else{fx.nein(b,"Lieber nicht!")}}))});
  };
  zeichne();
  ctx.fertig=()=>!!(d.kr.length>=n);ctx.pruefer=()=>{if(d.kr.length>=n){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh die Dateien vom Zettel aus dem Papierkorb auf den Laptop.");return false};
  ctx.loesung=()=>{d.kr=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);zeichne()};
}}}

/* ===== 14. Anruf: Videoanruf vom Trainer, drei große Bild-Antworten ===== */
function anruf({titel,punkte=15,merke,auftrag,szenen,art="Helfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.an=d.an||0;
  const zeichne=()=>{const fertig=d.an>=szenen.length,S=szenen[d.an]||{};
    if(!fertig&&(!d.ao||d.ao.length!==S.optionen.length))d.ao=mischen(S.optionen.map((_,i)=>i));
    el.innerHTML=laptop(`<div class="an-feld">${fertig?`<div class="os-alles">Der Trainer sagt: Danke! ⚽</div>`:`
      <div class="an-anruf"><div class="an-bild">⚽<i></i></div><div class="an-text"><span>Trainer · Anruf ${d.an+1}/${szenen.length}</span><p>${S.text}</p></div></div>
      <div class="an-wahl">${d.ao.map(i=>`<button class="an-o" data-i="${i}"><span>${S.optionen[i][0]}</span>${S.optionen[i][1]}</button>`).join("")}</div>`}</div>`,{leiste:fertig?"Aufgelegt":"Was rätst du dem Trainer?"});
    if(fertig)return;
    const fx=lpFx(el);
    el.querySelectorAll(".an-o").forEach(b=>b.onclick=()=>{const o=S.optionen[+b.dataset.i];
      if(o[2]){b.classList.add("richtig");fx.jubel(b,"Super Tipp!");d.an++;d.ao=null;ctx.speichern();setTimeout(()=>{zeichne();if(d.an>=szenen.length)ctx.geschafft(punkte)},900)}
      else{ctx.fehler();fx.nein(b);fx.sag(false,o[3]||"Das hilft dem Trainer nicht.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.an>=szenen.length);ctx.pruefer=()=>{if(d.an>=szenen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Wähle den besten Tipp für den Trainer.");return false};
  ctx.loesung=()=>{d.an=szenen.length;zeichne()};
}}}

/* ===== 15. Rettungs-Einsatz (ersetzt seit 02.12.2026 den Anruf mit drei Antworten – Talib: „blöd“):
   Der Trainer schreibt eine Nachricht, das Kind LÖST das Problem selbst auf dem Laptop.
   typ "suche": unten in die Suche tippen, Treffer anklicken. typ "korb": Papierkorb öffnen, Datei herausziehen. typ "stick": Datei auf den USB-Stick ziehen. ===== */
const LP_DESK=["mannschaftsfoto-2026.jpg","training-plan-november.docx","kabinen-playlist.mp3","turnier-mai.pdf","freistoss-tor.mp4","elfmeter-finale.mp4","aufstellung-pokal.docx","sammelkarte-nr7.jpg"];
function einsatz({titel,punkte=15,merke,auftrag,szenen,art="Einsatz"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ez=d.ez||0;
  const zeichne=()=>{const fertig=d.ez>=szenen.length,S=szenen[d.ez]||{};
    const desk=fertig?[]:LP_DESK.filter(n=>n!==S.datei||S.typ==="stick").slice(0,6);
    el.innerHTML=laptop(`<div class="ez-feld">${fertig?`<div class="os-alles">Der Trainer sagt: Danke! ⚽</div>`:`
      <div class="ez-desk" id="ezd">${desk.map(n=>lpDatei(n,`data-n="${esc(n)}"`)).join("")}</div>
      ${S.typ==="korb"?`<button class="sm-korb ez-korb" id="ezk"><span>${LP_KORB(true)}</span><b>Papierkorb</b></button>`:""}
      ${S.typ==="stick"?`<button class="ez-stick" id="ezs"><span>${LP_STICK}</span><b>USB-Stick (E:)</b></button>`:""}
      <div class="ez-handy"><div class="ez-kopf"><span>⚽</span><b>Trainer</b><i>jetzt</i></div><p>${S.nachricht}</p>${window.LP_AUFTRAG?"":`<div class="ez-tun"><b>Deine Aufgabe:</b> ${S.tun}</div>`}</div>
      ${S.typ==="suche"?`<div class="ez-pfeil such">Hier tippen ⬇</div>`:S.typ==="korb"?`<div class="ez-pfeil korb">Doppelklick ➘</div>`:`<div class="ez-pfeil stick">Hierher ziehen ➘</div>`}
      <div class="ez-fenster" id="ezf"></div>`}</div>`,{leiste:fertig?"Fertig":S.typ==="suche"?`<span class="ez-such">🔍 <input id="ezq" placeholder="Suchen …" autocomplete="off" spellcheck="false"></span>`:"Rettungs-Einsatz",fort:[d.ez,szenen.length]});
    if(fertig)return;
    lpSetze(el,S.tun);
    const fx=lpFx(el),fen=el.querySelector("#ezf");
    const geschafft=(e,t)=>{fx.jubel(e,t);d.ez++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ez>=szenen.length)ctx.geschafft(punkte)},1100)};
    el.querySelectorAll("#ezd .lp-icon").forEach(b=>b.ondblclick=()=>{if(S.typ==="suche")fx.popAn(b,"Such unten!","#2f6fd6")});
    if(S.typ==="suche"){const q=el.querySelector("#ezq");setTimeout(()=>q.focus(),60);
      const alle=[...LP_DESK,S.datei,"aufstellung-alt.docx","notizen.txt"];
      q.oninput=()=>{el.querySelector(".ez-pfeil")?.remove();const w=q.value.trim().toLowerCase();if(!w){fen.innerHTML="";return}
        const t=alle.filter((n,i,a)=>a.indexOf(n)===i&&n.toLowerCase().includes(w)).slice(0,5);
        fen.innerHTML=`<div class="ez-treffer">${t.length?t.map(n=>`<button class="ez-t" data-n="${esc(n)}">${dateiBild(n,{gesicht:false}).replace("<svg",'<svg width="20"')} ${esc(n)}</button>`).join(""):'<p class="lw-leer" style="margin:8px">Nichts gefunden</p>'}</div>`;
        fen.querySelectorAll(".ez-t").forEach(b=>b.onclick=()=>{if(b.dataset.n===S.datei){fen.innerHTML=lpFenster(S.datei,"📝",lpProgInhalt("text"),{cls:"auf ez-auf"});geschafft(fen,"Gefunden!")}
          else{ctx.fehler();fx.nein(b,"Die nicht");fx.sag(false,`Der Trainer sucht <b>${esc(S.datei)}</b>.`)}})}}
    if(S.typ==="korb"){const k=el.querySelector("#ezk"),deskEl=el.querySelector("#ezd");
      const auf=()=>{if(fen.innerHTML)return;el.querySelector(".ez-pfeil")?.remove();fx.sag(null,"Zieh das richtige Foto aus dem Papierkorb nach links auf den Laptop.");fen.innerHTML=lpFenster("Papierkorb","🗑️",`<div class="lw-grid">${[S.datei,...S.andere].sort().map(n=>lpDatei(n,`data-n="${esc(n)}"`)).join("")}</div>`,{cls:"auf ez-korbf"});
        fen.querySelectorAll(".lp-icon").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[deskEl],beimLoslassen:()=>{if(b.dataset.n===S.datei){z.einsaugen(deskEl,()=>{deskEl.insertAdjacentHTML("beforeend",lpDatei(S.datei,'data-neu="1"'));geschafft(deskEl.lastElementChild,"Gerettet!")});return true}
            ctx.fehler();fx.nein(b,"Nicht die");fx.sag(false,`Der Trainer braucht <b>${esc(S.datei)}</b>.`);return false},
          beiKlick:()=>fx.popAn(b,"Zieh sie raus!","#2f6fd6")})})};
      k.ondblclick=auf;k.onclick=()=>{fx.hopp(k);if(matchMedia("(pointer:coarse)").matches)auf();else fx.popAn(k,"Doppelklick!","#2f6fd6")}}
    if(S.typ==="stick"){const st=el.querySelector("#ezs");st.classList.add("sm-tipp");
      el.querySelectorAll("#ezd .lp-icon").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[st],beimLoslassen:()=>{
          if(b.dataset.n===S.datei){const kopie=b.cloneNode(true);kopie.style.cssText="";b.after(kopie);kopie.classList.add("plopp");z.einsaugen(st,()=>{b.remove();fx.hopp(st);geschafft(st,"Kopiert!")});return true}
          ctx.fehler();fx.nein(b,"Falsche Datei");fx.sag(false,`Gesucht ist <b>${esc(S.datei)}</b>.`);return false}})})}
  };
  zeichne();
  ctx.fertig=()=>!!(d.ez>=szenen.length);ctx.pruefer=()=>{if(d.ez>=szenen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Hilf dem Trainer: Lies seine Nachricht.");return false};
  ctx.loesung=()=>{d.ez=szenen.length;zeichne()};
}}}

/* ---------- Tipp-Spiele auf dem Laptop (Station 4, seit 03.12.2026) ----------
   Gleiche Regeln wie die Laptop-Spiele: Auftrag oben im Bildschirm, kaum Text, sofortige Rückmeldung, Merksatz nach dem Lösen.
   Viele verschiedene Spielarten, damit es nicht eintönig wird:
   tastenMalen (Finger-Farben mit der Maus), arcadeTippen (Ballons, Regen, Fische), maulwurf (Löcher wie eine Tastatur),
   wortSpiel (Zug, Namensschilder, Tresor), chatTippen (Nachrichten mit Antwort), blitzWort (Wort merken), nachtTippen (blind mit Taschenlampe),
   sonderTasten (Rücktaste und Enter), tempoRennen (gegen Schnecke und eigene Bestzeit).
   Finger-Farben: kleiner Finger rosa, Ring orange, Mittel gelb, Zeige grün, Daumen lila – links und rechts gleich. */
/* Leichter Modus: von der Lehrkraft pro Kind eingeschaltet (Stand „profil“), das Kind merkt davon nichts.
   Weniger Runden, mehr Zeit, mehr Hilfe – die Punkte bleiben gleich. In der Vorschau: localStorage if5-vs-leicht. */
const leicht=()=>{try{return!!(meineStaende().profil?.leicht)||(VS&&!!lsGet("if5-vs-leicht"))}catch(e){return false}};
const weniger=(a,anteil=.6,min=2)=>leicht()?a.slice(0,Math.max(min,Math.ceil(a.length*anteil))):a;
const TF_FARBE=["#ff9fb8","#ffbf7a","#ffe07a","#8fe0a8","#8fe0a8","#ffe07a","#ffbf7a","#ff9fb8","#c3a6ff"];
const TF_NAME=[...FINGER_NAME,"Daumen"];
/* Zeichen, die man mit ⇧ + Taste bekommt (deutsche Tastatur). Seit 09.12.2026 alle Ziffern-/Satzzeichen-Tasten; das Tastatur-Bild zeigt
   sie klein oben auf der Taste (Talib: auf dem Bild stand nur „1“, Kinder erkannten das „!“ nicht). */
const TF_SHIFT={"!":"1","\"":"2","§":"3","$":"4","%":"5","&":"6","/":"7","(":"8",")":"9","=":"0","?":"ß",";":",",":":".","_":"-"};
const TF_OBEN=Object.fromEntries(Object.entries(TF_SHIFT).map(([a,b])=>[b,a]));
const tfKappe=c=>TF_OBEN[c]?`<i class="tk-ob">${esc(TF_OBEN[c])}</i><i class="tk-un">${esc(c)}</i>`:c==="ß"?"ß":c.toUpperCase();
const TF_SONDER={Backspace:"⌫",Enter:"↵"};
const tfBasis=c=>TF_SONDER[c]?c:TF_SHIFT[c]||(c||"").toLowerCase();
const tfGross=c=>!TF_SONDER[c]&&(!!TF_SHIFT[c]||(c!==c.toLowerCase()&&/\p{L}/u.test(c)));
const tfFinger=c=>c===" "?8:TF_SONDER[c]?7:FINGER[tfBasis(c)];
const tfStrafe=(punkte,f)=>Math.max(Math.ceil(punkte/2),punkte-Math.floor(f/4));
/* Tipp-Training strenger (seit 04.12.2026, Talib: zu viele Einsen und Zweien): jeder 2. Fehler kostet 1 Punkt (vorher jeder 4.),
   höchstens die Hälfte. Gilt nur für die Tipp-Spiele in dieser Datei; tfStrafe bleibt für die anderen Stationen. */
const tfStreng=(punkte,f)=>Math.max(Math.ceil(punkte/2),punkte-Math.floor(f/2));
const tfHilfe=c=>c==null?"&nbsp;":`<i class="nt-punkt" style="background:${TF_FARBE[tfFinger(c)]}"></i><b>${TF_NAME[tfFinger(c)]??""}</b>${TF_SHIFT[c]?` · <span class="tf-kombi"><kbd>⇧</kbd> halten + <kbd>${esc(TF_SHIFT[c].toUpperCase())}</kbd> = <kbd>${esc(c)}</kbd></span>`:tfGross(c)?" + <b>⇧</b> mit der anderen Hand":""}`;
const tfSpans=(t,p,ohneLeer)=>[...t].map((x,i)=>`<span class="${i<p?"ok":i===p?"jetzt":""}">${x===" "?(ohneLeer?"&nbsp;":"␣"):esc(x)}</span>`).join("");

/* Bildschirm-Tastatur (klein). opt: naechst, sonder (Rücktaste/Enter zeigen), neutral (ohne Farben) */
function tfTastatur({naechst="",sonder=false,neutral=false,cls=""}={}){
  const fa=f=>neutral?"#eef1f7":TF_FARBE[f];
  const taste=c=>`<span class="tk${c==="f"||c==="j"?" huegel":""}" data-c="${esc(c)}" style="--f:${fa(FINGER[c])}">${tfKappe(c)}</span>`;
  const so=k=>sonder?`<span class="tk so" data-c="${k}" style="--f:${fa(7)}">${TF_SONDER[k]}${k==="Enter"?" Enter":""}</span>`:"";
  const h=`<div class="tf-tast ${cls}">
    ${TAST_REIHEN.map((r,ri)=>`<div class="tk-r" style="margin-left:${ri*12}px">${ri===3?`<span class="tk sh" data-s="l" style="--f:${fa(0)}">⇧</span>`:""}${[...r].map(taste).join("")}${ri===0?so("Backspace"):ri===1?so("Enter"):""}${ri===3?`<span class="tk sh" data-s="r" style="--f:${fa(7)}">⇧</span>`:""}</div>`).join("")}
    <div class="tk-r"><span class="tk leer" data-c=" " style="--f:${fa(8)}">Leertaste</span></div></div>`;
  return naechst?h.replace(/<span class="tk([^"]*)" data-c="([^"]*)"/g,(m,a,c)=>c===esc(tfBasis(naechst))?`<span class="tk${a} an" data-c="${c}"`:m):h}
const tfTaste=(el,c)=>el.querySelector(`.tf-tast .tk[data-c="${CSS.escape(c===" "?" ":tfBasis(c))}"]`);
function tfLeucht(el,zeichen){el.querySelectorAll(".tf-tast .tk.an").forEach(t=>t.classList.remove("an"));
  for(const c of zeichen){if(c==null)continue;tfTaste(el,c)?.classList.add("an");
    if(tfGross(c))el.querySelector(`.tf-tast .tk.sh[data-s="${tfFinger(c)<=3?"r":"l"}"]`)?.classList.add("an")}}
const tfKurz=(t,cls,ms)=>{if(!t)return;t.classList.remove(cls);void t.offsetWidth;t.classList.add(cls);clearTimeout(t["_"+cls]);t["_"+cls]=setTimeout(()=>t.classList.remove(cls),ms)};
const tfRot=(el,c)=>tfKurz(tfTaste(el,c),"rot",500);
const tfDrueck=(el,c)=>tfKurz(tfTaste(el,c),"drueck",200);
/* Tastendruck auf dem ganzen Dokument.
   Seit 09.12.2026 (Talib: Kinder drücken die Feststelltaste, weil sie glauben, sie müssten groß tippen; manchmal „hängt“ das Spiel und nur
   Neuladen hilft): ⇪ wird so gewertet, als wäre sie aus (tasteOhneCaps), dazu ein Schild „Feststelltaste ist an“. Tab und Alt schicken den
   Fokus nicht mehr in die Browser-Leiste. Kommen keine Tasten mehr an (Fokus woanders), erscheint groß „Hier klicken, dann geht's weiter“;
   Zeit-Spiele halten so lange an (opt.ruhe(true/false)). */
function tfHoeren(ctx,fn,{sonder=false,ruhe=null}={}){
  const h=e=>{tfCaps(e);
    if(e.key==="Tab"||e.key==="Alt"){e.preventDefault();return}
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key.length!==1&&!(sonder&&TF_SONDER[e.key]))return;
    const a=document.activeElement;
    if(a&&/INPUT|TEXTAREA/.test(a.tagName)){if(a.isConnected&&a.offsetParent!==null)return;a.blur()}   // unsichtbares Feld behält sonst alle Tasten
    e.preventDefault();tfWachAus();fn(tfOhneCaps(e))};
  const hoch=e=>{tfCaps(e);if(e.key==="Alt")e.preventDefault()};   // Alt loslassen öffnet sonst das Browser-Menü
  document.addEventListener("keydown",h);document.addEventListener("keyup",hoch);
  const w=tfWach(ruhe);
  ctx.beimVerlassen(()=>{document.removeEventListener("keydown",h);document.removeEventListener("keyup",hoch);w()})}
/* Taste so, als wäre ⇪ aus (Umschalt bleibt wirksam). Für alle Tipp-Spiele (auch tkHoeren, Satz-Tippen in 00-bausteine.js). */
function tasteOhneCaps(e){const k=e.key;if(!k||k.length!==1)return k;let c=false;try{c=!!e.getModifierState?.("CapsLock")}catch(x){}if(!c)return k;
  const g=k.toUpperCase(),l=k.toLowerCase();if(g===l||g.length!==1||l.length!==1)return k;return k===g?l:g}
const tfOhneCaps=e=>({key:tasteOhneCaps(e),code:e.code,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey,repeat:e.repeat,target:e.target,
  getModifierState:m=>m==="CapsLock"?false:e.getModifierState?.(m),preventDefault:()=>e.preventDefault(),stopPropagation:()=>e.stopPropagation(),capsAn:(()=>{try{return!!e.getModifierState?.("CapsLock")}catch(x){return false}})()});
/* Schild „Feststelltaste ist an“ oben im Laptop-Bildschirm */
function tfCaps(e){let an=false;try{an=!!e.getModifierState?.("CapsLock")}catch(x){return}
  if(e.key==="CapsLock"&&e.type==="keydown")return;   // beim Drücken meldet manches System noch den alten Zustand; keyup zählt
  const s=document.querySelector("#oss")||document.querySelector("#body");if(!s)return;let b=s.querySelector(".tf-caps");
  if(an&&!b){s.insertAdjacentHTML("beforeend",`<div class="tf-caps" role="status"><b>⇪</b><span>Feststelltaste ist an.<small>Macht nichts: Klein und groß zählt beides.</small></span></div>`)}
  else if(!an&&b)b.remove()}
/* Wach-Schild: Tasten kommen nicht an (Fenster hat den Fokus verloren) → groß „Hier klicken“, Spiel ruht. Gibt eine Aufräum-Funktion zurück. */
let tfWachAus=()=>{};
function tfWach(ruhe){let zu=false,an=false;
  const zeig=()=>{if(zu||an)return;const s=document.querySelector("#oss")||document.querySelector("#body");if(!s)return;an=true;ruhe?.(true);
    s.insertAdjacentHTML("beforeend",`<button class="tf-wach" type="button"><b>Pause</b><span>Klick hier, dann geht's weiter.</span></button>`);
    s.querySelector(".tf-wach").addEventListener("pointerdown",e=>{e.preventDefault();window.focus();weg()})};
  const weg=()=>{if(!an)return;an=false;document.querySelectorAll(".tf-wach").forEach(x=>x.remove());if(!zu)ruhe?.(false)};
  const blur=()=>{setTimeout(()=>{if(!document.hasFocus())zeig()},120)};
  const fokus=()=>weg();
  const sicht=()=>{if(document.hidden)ruhe?.(true);else if(!an)ruhe?.(false)};
  addEventListener("blur",blur);addEventListener("focus",fokus);document.addEventListener("visibilitychange",sicht);
  /* Nachschauen, falls kein blur kam (nicht in der Lehrer-Vorschau im Rahmen) */
  const t=window.top===window?setInterval(()=>{if(!document.hidden&&!document.hasFocus())zeig()},1500):0;
  tfWachAus=weg;
  return()=>{zu=true;weg();clearInterval(t);removeEventListener("blur",blur);removeEventListener("focus",fokus);document.removeEventListener("visibilitychange",sicht)}}
/* Hinweis bei Groß/Klein-Verwechslung */
function tfGrossHinweis(e,soll){if(soll&&TF_SHIFT[soll]&&e.key===TF_SHIFT[soll])return`${soll} geht so: ⇧ halten, dann ${TF_SHIFT[soll].toUpperCase()} drücken.`;
  if(!soll||e.key.toLowerCase()!==soll.toLowerCase()||e.key===soll)return"";
  const caps=e.getModifierState&&e.getModifierState("CapsLock");
  if(soll===soll.toLowerCase())return caps?"⇪ Feststelltaste ist an – einmal drücken!":"Klein! Lass ⇧ los.";
  return"Groß! Halte ⇧ mit der anderen Hand."}
const tfFertig=(el,t)=>{const f=el.querySelector(".kb-feld");if(f)f.insertAdjacentHTML("beforeend",`<div class="os-alles">${t}</div>`)};

/* ===== 1. Tasten anmalen: Finger-Farbe wählen ist vorgegeben, alle Tasten dieses Fingers mit der Maus anmalen ===== */
function tastenMalen({titel,punkte=10,merke,auftrag,art="Finger"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=[3,4,2,5,1,6,0,7,8],d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.ok=d.ok||[];
  const tasten=f=>f===8?[" "]:[...TAST_REIHEN.slice(1).join("")].filter(c=>FINGER[c]===f);
  const zeichne=()=>{const fertig=d.r>=R.length,f=R[d.r],t=fertig?[]:tasten(f),n=t.filter(c=>d.ok.includes(c)).length;
    const k=(c,ri)=>`<button class="tk${d.ok.includes(c)?" gemalt":""}${c==="f"||c==="j"?" huegel":""}" data-c="${esc(c)}" style="--f:${TF_FARBE[c===" "?8:FINGER[c]]}"${ri===0?" disabled":""}>${c===" "?"Leertaste":tfKappe(c)}</button>`;
    el.innerHTML=laptop(`<div class="kb-feld tm">
      ${fertig?"":`<div class="tm-karte" style="--f:${TF_FARBE[f]}"><svg class="tm-stift" viewBox="0 0 40 40"><path d="M8 32 L12 22 L28 6 L34 12 L18 28Z" fill="${TF_FARBE[f]}" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 32 L12 22 L18 28Z" fill="#1f2340"/></svg>
        <span>Mal an:</span><b>${TF_NAME[f]}</b><small>${n} / ${t.length}</small></div>`}
      <div class="tf-tast tf-gross malen">${TAST_REIHEN.map((r,ri)=>`<div class="tk-r${ri===0?" aus":""}" style="margin-left:${ri*16}px">${[...r].map(c=>k(c,ri)).join("")}</div>`).join("")}<div class="tk-r">${k(" ",1).replace('class="tk','class="tk leer')}</div></div></div>`,{leiste:"Tasten anmalen",fort:[Math.min(d.r,R.length),R.length]});
    if(fertig){tfFertig(el,"Alles bunt! 🎨");return}
    const fx=lpFx(el);
    el.querySelectorAll(".malen .tk:not([disabled])").forEach(b=>b.addEventListener("click",()=>{const c=b.dataset.c;if(d.ok.includes(c))return;
      if(t.includes(c)){d.ok.push(c);b.classList.add("gemalt");fx.popAn(b,lpZuf(["Klecks!","Zack!","Bunt!"]),"#f2643b",0,-26);ctx.speichern();
        const m=t.filter(x=>d.ok.includes(x)).length;el.querySelector(".tm-karte small").textContent=`${m} / ${t.length}`;
        if(m>=t.length){d.r++;ctx.speichern();fx.hopp(el.querySelector(".tm-karte"));agentSag(lpZuf(["Super gemalt!","Fertig – nächste Farbe!","Top!"]),"gut");
          setTimeout(()=>{zeichne();if(d.r>=R.length)ctx.geschafft(punkte)},700)}}
      else{ctx.fehler();fx.nein(b,"Anderer Finger!")}}));
  };
  zeichne();
  ctx.fertig=()=>!!(d.r>=R.length);ctx.pruefer=()=>{if(d.r>=R.length){ctx.geschafft(punkte);return true}meldung(el,false,"Mal zuerst alle Tasten an.");return false};
  ctx.loesung=()=>{d.r=R.length;d.ok=[...TAST_REIHEN.slice(1).join("")," "];zeichne()};
}}}

/* ===== 2. Arcade: Ballons steigen, Tropfen fallen, Fische schwimmen – Buchstabe oder Wort tippen ===== */
const AR_SKIN={
  ballon:{ico:"🎈",leiste:"Ballons platzen lassen",jubel:["Plopp!","Peng!","Zack!"],nein:k=>"Kein Ballon mit "+k+"!",
    bild:f=>`<svg viewBox="0 0 60 90"><path d="M30 4 C48 4 56 18 56 32 C56 50 42 62 30 64 C18 62 4 50 4 32 C4 18 12 4 30 4Z" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><path d="M14 22 Q18 12 28 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M26 64 L34 64 L30 70Z" fill="${f}" stroke="#1f2340" stroke-width="2"/><path d="M30 70 Q24 78 32 86" stroke="#1f2340" stroke-width="1.5" fill="none"/></svg>`},
  regen:{ico:"💧",leiste:"Regentropfen fangen",jubel:["Gefangen!","Trocken! ☂","Zack!"],nein:k=>"Kein Tropfen mit "+k+"!",
    bild:f=>`<svg viewBox="0 0 60 76"><path d="M30 3 C38 18 54 34 54 50 A24 24 0 0 1 6 50 C6 34 22 18 30 3Z" fill="#8fd0ff" stroke="#1f2340" stroke-width="2.5"/><path d="M16 46 Q16 36 24 30" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/></svg>`},
  fisch:{ico:"🐟",leiste:"Fische angeln",jubel:["Hab dich!","Gefangen!","Zack!"],nein:k=>"Kein Fisch fängt mit "+k+" an!",
    bild:f=>`<svg viewBox="0 0 150 64"><path d="M26 32 L4 12 Q2 32 4 52Z" fill="${f}" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 10 Q76 -2 96 8" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><ellipse cx="80" cy="34" rx="58" ry="26" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><circle cx="122" cy="27" r="6" fill="#fff" stroke="#1f2340" stroke-width="2"/><circle cx="123.5" cy="27" r="2.6" fill="#1f2340"/><path d="M128 40 Q132 42 136 40" stroke="#1f2340" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`}};
/* Groß/klein egal (09.12.2026): Ein kleiner Buchstabe zählt auch, wenn er groß getippt wurde (⇧ gehalten). Große Ziel-Buchstaben bleiben streng. */
const arGleich=(k,s)=>k===s||(!!s&&s.length===1&&s===s.toLowerCase()&&k.toLowerCase()===s);
function arcadeTippen({titel,punkte=15,merke,auftrag,art="Tippen",skin="ballon",dinge,ziel:ZIEL_=20}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const LEICHT=leicht(),ziel=LEICHT?Math.ceil(ZIEL_*.6):ZIEL_;let ruht=false;
  const S=AR_SKIN[skin],W=dinge.some(x=>x.length>1),d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;d.f=d.f||0;
  el.innerHTML=laptop(`<div class="kb-feld ar ar-${skin}"><div class="ar-feld" id="arf">${skin==="regen"?'<div class="ar-wolken"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ar-boden"></div>':skin==="fisch"?'<div class="ar-wasser"><i></i><i></i><i></i></div><div class="ar-pflanze"></div>':""}
    <div class="ar-zahl" id="arz">${S.ico} <b>${Math.min(d.n,ziel)}</b> / ${ziel}</div></div>${tfTastatur()}</div>`,{leiste:S.leiste});
  const F=el.querySelector("#arf"),fx=lpFx(el);let objs=[],lock=null,aus=false,raf=0,letzt=performance.now(),naechst=0,bahn=0;
  const BAHNEN=skin==="fisch"?3:4;
  const w=()=>Math.min(1,d.n/ziel),dauer=()=>((W?13:7.5)-w()*(W?3.5:3))*(LEICHT?1.4:1),abstand=()=>(W?2800:1500)-w()*(W?600:550),maxN=W?2:3;
  const leucht=()=>tfLeucht(el,lock?[lock.t[lock.i]]:objs.map(o=>o.t[0]));
  const setze=o=>{const B=F.clientWidth,H=F.clientHeight;let x,y;
    if(skin==="fisch"){x=-160+(B+160)*o.p;y=14+o.bahn*((H-80)/(BAHNEN-1))}
    else{x=8+o.bahn*((B-70)/(BAHNEN-1));y=skin==="ballon"?H-60-(H+50)*o.p:-80+(H+10)*o.p}
    o.e.style.transform=`translate(${x}px,${y}px)`};
  const neu=()=>{const frei=dinge.filter(t=>!objs.some(o=>o.t[0].toLowerCase()===t[0].toLowerCase()));if(!frei.length)return;
    const t=lpZuf(frei),e=document.createElement("div");e.className="ar-ding"+(W?" ar-wort":"");
    e.innerHTML=S.bild(TF_FARBE[tfFinger(t[0])])+`<b class="ar-t">${tfSpans(t,-1,true)}</b>`;
    bahn=(bahn+(BAHNEN===4?3:2))%BAHNEN;const o={t,e,p:0,bahn,i:0};F.append(e);objs.push(o);setze(o);leucht()};
  const weg=o=>{objs=objs.filter(x=>x!==o);if(lock===o)lock=null};
  /* Eine Ausnahme in einem Bild darf die Schleife nicht stoppen (sonst stehen die Ballons still, bis man neu lädt). Pause (ruht): nichts bewegt sich. */
  const schleife=t=>{if(aus)return;raf=requestAnimationFrame(schleife);const dt=Math.max(0,Math.min(60,t-letzt))/1000;letzt=t;
    if(ruht||!el.isConnected){naechst=Math.max(naechst,t+400);return}
    try{if(t>naechst&&objs.length<maxN){neu();naechst=t+abstand()}
    for(const o of objs.slice()){o.p+=dt/dauer();setze(o);
      if(o.p>=1){weg(o);d.f++;ctx.speichern();if(skin==="regen"){o.e.classList.add("platsch");const r=fx.rel(o.e);fx.pop(r.x,r.y+10,"Platsch!","#4a8fe6")}else o.e.classList.add("fort");setTimeout(()=>o.e.remove(),400);leucht()}}}
    catch(x){console.warn("arcadeTippen",x)}};
  const ende=()=>{aus=true;cancelAnimationFrame(raf);objs.forEach(o=>o.e.remove());objs=[];lock=null;tfLeucht(el,[]);tfFertig(el,{ballon:"Alle geplatzt! 🎈",regen:"Alles trocken! ☂️",fisch:"Eimer voll! 🪣"}[skin])};
  const treffer=o=>{weg(o);o.e.classList.add("weg");const r=fx.rel(o.e);fx.pop(r.x,r.y-14,lpZuf(S.jubel),"#f2643b");setTimeout(()=>o.e.remove(),420);
    d.n++;ctx.speichern();const z=el.querySelector("#arz b");z.textContent=Math.min(d.n,ziel);fx.hopp(z.parentNode);
    const drittel=Math.ceil(ziel/3);if(d.n%drittel===0&&d.n<ziel)fx.banner("Schneller!");
    if(d.n>=ziel){ende();ctx.geschafft(tfStreng(punkte,d.f))}else leucht()};
  const fehl=(e,soll)=>{d.f++;ctx.speichern();tfRot(el,e.key);fx.blitz();agentSag(tfGrossHinweis(e,soll)||(lock?"Gesucht: "+(soll===" "?"Leertaste":soll):S.nein(e.key===" "?"Leertaste":e.key.toUpperCase())),"oops")};
  tfHoeren(ctx,e=>{if(aus)return;const k=e.key;tfDrueck(el,k);
    if(lock){const s=lock.t[lock.i];if(arGleich(k,s)){lock.e.querySelectorAll(".ar-t span")[lock.i].classList.add("ok");lock.i++;if(lock.i>=lock.t.length)treffer(lock);else leucht()}else fehl(e,s);return}
    const c=objs.filter(o=>arGleich(k,o.t[0])).sort((a,b)=>b.p-a.p)[0];
    if(!c){fehl(e,objs[0]?.t[0]);return}
    if(c.t.length===1){treffer(c);return}
    lock=c;c.i=1;c.e.classList.add("lock");c.e.querySelector(".ar-t span").classList.add("ok");leucht()},{ruhe:r=>{ruht=r}});
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf)});
  if(d.n>=ziel)ende();else{naechst=performance.now()+200;raf=requestAnimationFrame(schleife)}
  ctx.fertig=()=>!!(d.n>=ziel);ctx.pruefer=()=>{if(d.n>=ziel){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Tippe die Buchstaben, bis der Zähler voll ist.");return false};
  ctx.loesung=()=>{d.n=ziel;ende()};
}}}

/* ===== 3. Maulwurf: Löcher liegen da, wo die Tasten sind. Maulwurf guckt raus → Taste drücken → Bonk! ===== */
const MW_SVG=`<svg viewBox="0 0 60 64"><ellipse cx="30" cy="40" rx="25" ry="27" fill="#9a6a48" stroke="#1f2340" stroke-width="2.5"/><ellipse cx="30" cy="48" rx="15" ry="13" fill="#c8966f"/><circle cx="21" cy="31" r="3.4" fill="#1f2340"/><circle cx="39" cy="31" r="3.4" fill="#1f2340"/><circle cx="22" cy="30" r="1.1" fill="#fff"/><circle cx="40" cy="30" r="1.1" fill="#fff"/><ellipse cx="30" cy="40" rx="7" ry="5" fill="#ff8fa3" stroke="#1f2340" stroke-width="2"/><rect x="27" y="45" width="6" height="6" rx="1.5" fill="#fff" stroke="#1f2340" stroke-width="1.5"/><circle cx="13" cy="42" r="3.5" fill="#ff9fb8" opacity=".55"/><circle cx="47" cy="42" r="3.5" fill="#ff9fb8" opacity=".55"/></svg>`;
function maulwurf({titel,punkte=15,merke,auftrag,buchstaben,ziel:ZIEL_=20,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const ziel=leicht()?Math.ceil(ZIEL_*.6):ZIEL_;
  const B=[...buchstaben],d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;d.f=d.f||0;
  const reihen=TAST_REIHEN.map((r,ri)=>ri).filter(ri=>ri>0||B.some(c=>TAST_REIHEN[0].includes(c)));
  el.innerHTML=laptop(`<div class="kb-feld mw"><div class="ar-zahl" id="arz">🔨 <b>${Math.min(d.n,ziel)}</b> / ${ziel}</div><div class="mw-brett">
    ${reihen.map(ri=>`<div class="mw-r" style="margin-left:${ri*16}px">${[...TAST_REIHEN[ri]].map(c=>B.includes(c)
      ?`<div class="mw-loch" data-c="${esc(c)}" style="--f:${TF_FARBE[FINGER[c]]}"><i class="mw-erde"></i><div class="mw-tief"><i class="mw-tier">${MW_SVG}</i></div><b>${c.toUpperCase()}</b></div>`
      :`<span class="mw-gras${c==="f"||c==="j"?" huegel":""}">${c==="ß"?"ß":c.toUpperCase()}</span>`).join("")}</div>`).join("")}</div></div>`,{leiste:"Maulwurf hauen"});
  const fx=lpFx(el);let aktiv=[],aus=false,tim=0,letzter="";
  const zeit=()=>2300-Math.min(1,d.n/ziel)*1000+(leicht()?900:0);
  const loch=c=>el.querySelector(`.mw-loch[data-c="${CSS.escape(c)}"]`);
  const runter=(a,wie)=>{aktiv=aktiv.filter(x=>x!==a);clearTimeout(a.t);const l=loch(a.c);l.classList.remove("oben");if(wie)l.classList.add(wie);setTimeout(()=>l.classList.remove(wie||"x"),500)};
  const hoch=()=>{if(aus)return;const frei=B.filter(c=>c!==letzter&&!aktiv.some(a=>a.c===c));const c=lpZuf(frei.length?frei:B);letzter=c;
    const a={c};a.t=setTimeout(()=>{runter(a);const l=loch(c),r=fx.rel(l);fx.pop(r.x,r.y-36,"Hihi!","#9aa0b4")},zeit());aktiv.push(a);loch(c).classList.add("oben")};
  let ruht=false;
  const takt=()=>{if(aus)return;if(ruht){tim=setTimeout(takt,400);return}const max=d.n>=ziel*0.5?2:1;if(aktiv.length<max)hoch();tim=setTimeout(takt,aktiv.length<max?250:420)};
  const ende=()=>{aus=true;clearTimeout(tim);aktiv.forEach(a=>clearTimeout(a.t));el.querySelectorAll(".mw-loch.oben").forEach(l=>l.classList.remove("oben"));aktiv=[];tfFertig(el,"Alle erwischt! 🔨")};
  ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim);aktiv.forEach(a=>clearTimeout(a.t))});
  tfHoeren(ctx,e=>{if(aus)return;const k=e.key.toLowerCase(),a=aktiv.find(x=>x.c===k);
    if(a){runter(a,"bonk");const r=fx.rel(loch(k));fx.pop(r.x,r.y-40,lpZuf(["Bonk!","Erwischt!","Zack!"]),"#f2643b");
      d.n++;ctx.speichern();const z=el.querySelector("#arz b");z.textContent=Math.min(d.n,ziel);fx.hopp(z.parentNode);
      if(d.n===Math.ceil(ziel/2))fx.banner("Jetzt zwei auf einmal!");
      if(d.n>=ziel){ende();ctx.geschafft(tfStreng(punkte,d.f))}}
    else{d.f++;ctx.speichern();const l=loch(k.toLowerCase());if(l)fx.wackel(l);fx.blitz();agentSag(tfGrossHinweis(e,aktiv[0]?.c)||(l?"Da war keiner!":"Die Taste "+(k===" "?"Leertaste":k.toUpperCase())+" hat kein Loch."),"oops")}},{ruhe:r=>{ruht=r}});
  if(d.n>=ziel)ende();else tim=setTimeout(takt,600);
  ctx.fertig=()=>!!(d.n>=ziel);ctx.pruefer=()=>{if(d.n>=ziel){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Drück die Taste, wo der Maulwurf rausguckt.");return false};
  ctx.loesung=()=>{d.n=ziel;ende()};
}}}

/* ===== 4. Wort-Spiele: ein Wort nach dem anderen – Zug (Wagen koppeln), Namensschilder, Tresor-Codes ===== */
const ZG_LOK=`<svg viewBox="0 0 96 70"><rect x="8" y="26" width="58" height="28" rx="6" fill="#f2643b" stroke="#1f2340" stroke-width="2.5"/><rect x="50" y="8" width="34" height="46" rx="6" fill="#4a8fe6" stroke="#1f2340" stroke-width="2.5"/><rect x="57" y="15" width="20" height="14" rx="3" fill="#dff1ff" stroke="#1f2340" stroke-width="2"/><rect x="16" y="12" width="12" height="16" rx="2" fill="#1f2340"/><path d="M84 46 L94 54 L84 54Z" fill="#ffe07a" stroke="#1f2340" stroke-width="2"/><circle cx="24" cy="58" r="9" fill="#fff" stroke="#1f2340" stroke-width="2.5"/><circle cx="62" cy="58" r="9" fill="#fff" stroke="#1f2340" stroke-width="2.5"/><circle cx="24" cy="58" r="3" fill="#1f2340"/><circle cx="62" cy="58" r="3" fill="#1f2340"/></svg>`;
const NM_KIND=["👧","👦","🧒","👩‍🦱","👦🏽","👧🏻"],NM_FARBE=["#ffd6e3","#d8ecff","#e3f6d8","#fff1c4","#ece2ff","#ffe1cc"];
function wortSpiel({titel,punkte=15,merke,auftrag,skin="zug",woerter:WOERTER_,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const woerter=weniger(WOERTER_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.w=d.w||0;d.p=d.p||0;d.f=d.f||0;let warte=false;
  const fertig=()=>d.w>=woerter.length;
  const buehne=(t,p,neu)=>{
    if(skin==="zug")return`<div class="zg${neu?" rein":""}"><div class="zg-zug">${[...t].map((c,i)=>`<span class="zg-wagen ${i<p?"ok":i===p?"jetzt":""}" style="--f:${TF_FARBE[tfFinger(c)]??"#ddd"}"><b>${c===" "?"␣":esc(c)}</b><i></i><i></i></span>`).join("")}<span class="zg-lok">${ZG_LOK}</span></div><div class="zg-gleis"></div></div>`;
    if(skin==="namen"){const k=d.w%NM_KIND.length;return`<div class="nm${neu?" rein":""}"><div class="nm-kind" style="background:${NM_FARBE[k]}">${NM_KIND[k]}</div><div class="nm-schild"><small>Hallo, ich heiße</small><div class="nm-name">${tfSpans(t,p,true)}</div></div></div>`}
    return`<div class="ts${neu?" rein":""}"><div class="ts-zettel">Code:<b>${esc(t)}</b></div><div class="ts-tresor"><div class="ts-tuer"><div class="ts-anzeige">${[...t].map((c,i)=>`<span class="${i<p?"ok":i===p?"jetzt":""}">${i<p?esc(c):"•"}</span>`).join("")}</div><div class="ts-rad"></div><div class="ts-griff"></div></div><div class="ts-innen">💰</div></div></div>`};
  const zeichne=neu=>{const t=woerter[d.w]||"",c=t[d.p];
    el.innerHTML=laptop(`<div class="kb-feld ws ws-${skin}"><div class="ws-buehne">${fertig()?"":buehne(t,d.p,neu)}</div><div class="nt-hinweis">${fertig()?"&nbsp;":tfHilfe(c)}</div>${tfTastatur({naechst:fertig()?"":c})}</div>`,
      {leiste:{zug:"Wort-Zug",namen:"Namensschilder",tresor:"Tresor knacken"}[skin],fort:[d.w,woerter.length]});
    if(fertig())tfFertig(el,{zug:"Alle Züge sind los! 🚂",namen:"Alle haben ein Schild! 🏷️",tresor:"Alle Tresore offen! 💰"}[skin])};
  zeichne(true);
  tfHoeren(ctx,e=>{if(fertig()||warte)return;const t=woerter[d.w],soll=t[d.p];
    if(e.key===soll){tfDrueck(el,soll);d.p++;ctx.speichern();
      if(skin==="zug"){const w=el.querySelectorAll(".zg-wagen");w[d.p-1].className="zg-wagen ok";w[d.p]?.classList.add("jetzt")}
      else if(skin==="namen"){const s=el.querySelectorAll(".nm-name span");s[d.p-1].className="ok";s[d.p]?.classList.add("jetzt")}
      else{const s=el.querySelectorAll(".ts-anzeige span");s[d.p-1].className="ok";s[d.p-1].textContent=soll;s[d.p]?.classList.add("jetzt")}
      if(d.p>=t.length){warte=true;const fx=lpFx(el),b=el.querySelector(".ws-buehne>div");b.classList.add("ab");
        fx.popAn(b,{zug:"Tuut! 🚂",namen:"Hallo "+t+"!",tresor:"Klick – offen!"}[skin],"#0f7a5f",0,-10);
        setTimeout(()=>{d.w++;d.p=0;ctx.speichern();warte=false;zeichne(true);if(fertig())ctx.geschafft(tfStreng(punkte,d.f))},skin==="zug"?1100:1300)}
      else{el.querySelector(".nt-hinweis").innerHTML=tfHilfe(t[d.p]);tfLeucht(el,[t[d.p]])}}
    else{d.f++;ctx.speichern();tfRot(el,e.key);const b=el.querySelector(".ws-buehne>div");if(b)lpFx(el).wackel(b);agentSag(tfGrossHinweis(e,soll)||(soll===" "?"Leertaste – mit dem Daumen!":"Gesucht: "+soll),"oops")}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Tippe zuerst alle Wörter.");return false};
  ctx.loesung=()=>{d.w=woerter.length;zeichne()};
}}}

/* ===== 5. Chat: Nachricht abtippen → wird gesendet → Freund antwortet ===== */
function chatTippen({titel,punkte=15,merke,auftrag,zeilen:ZEILEN_,antworten,freund=["Mia","👧"],start="",farbe="#19b48f",art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const zeilen=weniger(ZEILEN_,.67);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.z=d.z||0;d.p=d.p||0;d.f=d.f||0;let warte=false;
  const fertig=()=>d.z>=zeilen.length;
  const blasen=()=>{const b=[];if(start)b.push(["du",start]);for(let i=0;i<d.z;i++){b.push(["ich",zeilen[i]]);if(antworten[i])b.push(["du",antworten[i]])}
    return b.slice(-4).map(([w,t])=>`<p class="ch-b ${w}">${esc(t)}</p>`).join("")};
  const zeichne=()=>{const t=zeilen[d.z]||"",c=t[d.p];
    el.innerHTML=laptop(`<div class="kb-feld ch">${lpFenster(freund[0],`<span class="ch-av">${freund[1]}</span>`,`<div class="ch-verlauf" id="chv">${blasen()}</div>
      <div class="ch-eingabe">${fertig()?`<span class="ch-leer">Alles gesendet ✓</span>`:`<span class="ch-text">${tfSpans(t,d.p,true)}</span>`}<b class="ch-senden">➤</b></div>`,{cls:"auf ch-fenster",farbe})}
      <div class="nt-hinweis">${fertig()?"&nbsp;":tfHilfe(c)}</div>${tfTastatur({naechst:fertig()?"":c})}</div>`,{leiste:"Chat",fort:[d.z,zeilen.length]})};
  zeichne();
  tfHoeren(ctx,e=>{if(fertig()||warte)return;const t=zeilen[d.z],soll=t[d.p];
    if(e.key===soll){tfDrueck(el,soll);d.p++;ctx.speichern();const s=el.querySelectorAll(".ch-text span");s[d.p-1].className="ok";s[d.p]?.classList.add("jetzt");
      if(d.p>=t.length){warte=true;const fx=lpFx(el),v=el.querySelector("#chv");fx.hopp(el.querySelector(".ch-senden"));
        v.insertAdjacentHTML("beforeend",`<p class="ch-b ich neu">${esc(t)}</p>`);el.querySelector(".ch-eingabe").classList.add("leer");
        setTimeout(()=>v.insertAdjacentHTML("beforeend",`<p class="ch-b du tippt"><i></i><i></i><i></i></p>`),350);
        setTimeout(()=>{d.z++;d.p=0;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(tfStreng(punkte,d.f))},1500)}
      else{el.querySelector(".nt-hinweis").innerHTML=tfHilfe(t[d.p]);tfLeucht(el,[t[d.p]])}}
    else{d.f++;ctx.speichern();tfRot(el,e.key);lpFx(el).wackel(el.querySelector(".ch-eingabe"));agentSag(tfGrossHinweis(e,soll)||(soll===" "?"Leertaste – mit dem Daumen!":"Gesucht: "+soll),"oops")}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Schick zuerst alle Nachrichten.");return false};
  ctx.loesung=()=>{d.z=zeilen.length;zeichne()};
}}}

/* ===== 6. Blitz-Wort: Wort kurz zeigen, dann aus dem Kopf tippen ===== */
function blitzWort({titel,punkte=15,merke,auftrag,woerter:WOERTER_,ms:MS_=1800,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const ms=leicht()?Math.round(MS_*1.6):MS_;
  const woerter=weniger(WOERTER_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.w=d.w||0;d.p=d.p||0;d.f=d.f||0;let zeigt=false,falsch=0,tim=0;
  const fertig=()=>d.w>=woerter.length;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld bw"><div class="bw-karte" id="bwk"></div>${tfTastatur()}</div>`,{leiste:"Blitz-Wort",fort:[d.w,woerter.length]});
    if(fertig()){tfFertig(el,"Super Gedächtnis! 🧠");return}zeige(ms)};
  const karte=()=>el.querySelector("#bwk");
  const zeige=dauer=>{const t=woerter[d.w];zeigt=true;karte().className="bw-karte zeigt";karte().innerHTML=`<b>${esc(t)}</b><i class="bw-zeit" style="animation-duration:${dauer}ms"></i>`;
    clearTimeout(tim);tim=setTimeout(()=>{zeigt=false;luecken()},dauer)};
  const luecken=()=>{const t=woerter[d.w];karte().className="bw-karte";karte().innerHTML=`<small>Was stand da?</small><div class="bw-slots">${[...t].map((c,i)=>`<span class="${i<d.p?"ok":""}">${i<d.p?esc(c):""}</span>`).join("")}</div>`};
  ctx.beimVerlassen(()=>clearTimeout(tim));
  zeichne();
  tfHoeren(ctx,e=>{if(fertig()||zeigt)return;const t=woerter[d.w],soll=t[d.p];
    if(e.key===soll){tfDrueck(el,soll);d.p++;ctx.speichern();const s=karte().querySelectorAll(".bw-slots span");s[d.p-1].className="ok";s[d.p-1].textContent=soll;
      if(d.p>=t.length){zeigt=true;falsch=0;karte().classList.add("richtig");lpFx(el).popAn(karte(),lpZuf(["Gemerkt!","Blitzschnell!","Richtig!"]),"#0f7a5f");
        setTimeout(()=>{d.w++;d.p=0;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStreng(punkte,d.f))},900)}}
    else{d.f++;falsch++;ctx.speichern();tfRot(el,e.key);lpFx(el).wackel(karte());
      if(falsch>=2){falsch=0;agentSag("Noch mal gucken! 👀","oops");zeige(1100)}else agentSag(tfGrossHinweis(e,soll)||"Hm, das passt nicht.","oops")}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Merk dir das Wort und tippe es.");return false};
  ctx.loesung=()=>{d.w=woerter.length;zeichne()};
}}}

/* ===== 7. Nacht-Tippen (blind): Licht aus, keine Tastatur, nur eine Taschenlampe auf dem Text ===== */
function nachtTippen({titel,punkte=20,merke,auftrag,zeilen:ZEILEN_,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const zeilen=weniger(ZEILEN_,.67);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.z=d.z||0;d.p=d.p||0;d.f=d.f||0;
  const fertig=()=>d.z>=zeilen.length;
  const zeichne=()=>{const t=zeilen[d.z]||"";
    el.innerHTML=laptop(`<div class="kb-feld na"><div class="na-sterne"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="na-mond">🌙</span>
      <div class="na-alt">${zeilen.slice(0,d.z).slice(-2).map(x=>`<p>✓ ${esc(x)}</p>`).join("")}</div>
      ${fertig()?"":`<div class="na-zeile">${tfSpans(t,d.p,true)}</div>`}
      <div class="na-tipp">🔦 Keine Tastatur – deine Finger wissen den Weg.</div></div>`,{leiste:"Nachtmodus",fort:[d.z,zeilen.length]});
    if(fertig())tfFertig(el,"Blind geschafft! 🦉")};
  zeichne();
  tfHoeren(ctx,e=>{if(fertig())return;const t=zeilen[d.z],soll=t[d.p];
    if(e.key===soll){d.p++;ctx.speichern();
      if(d.p>=t.length){d.z++;d.p=0;ctx.speichern();zeichne();if(!fertig())lpFx(el).banner(lpZuf(["Zeile geschafft!","Super!","Weiter so!"]));else ctx.geschafft(tfStreng(punkte,d.f))}
      else{const s=el.querySelectorAll(".na-zeile span");s[d.p-1].className="ok";s[d.p].classList.add("jetzt")}}
    else{d.f++;ctx.speichern();lpFx(el).wackel(el.querySelector(".na-zeile"));agentSag(tfGrossHinweis(e,soll)||(soll===" "?"Leertaste!":"Gesucht: "+soll),"oops")}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Tippe zuerst alle Zeilen.");return false};
  ctx.loesung=()=>{d.z=zeilen.length;zeichne()};
}}}

/* ===== 8. Sondertasten-Werkstatt: Nachricht reparieren mit ⌫ Rücktaste und ↵ Enter ===== */
function sonderTasten({titel,punkte=15,merke,auftrag,start,schritte,art="Tasten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});if(d.txt==null){d.txt=start;d.s=0;d.p=0;d.f=0}
  const fertig=()=>d.s>=schritte.length;
  const soll=()=>{const s=schritte[d.s];return s.loesche?"Backspace":s.taste||s.tippe[d.p]};
  const zeichne=()=>{const s=schritte[d.s]||{},rest=s.loesche?s.loesche-d.p:0,t=d.txt;
    const sicht=esc(rest?t.slice(0,t.length-rest):t).replace(/\n/g,"<br>")+(rest?`<del>${esc(t.slice(t.length-rest))}</del>`:"")+(fertig()?"":`<i class="sw-cursor"></i>`)+(s.tippe?`<span class="sw-geist">${esc(s.tippe.slice(d.p))}</span>`:"")+(s.taste?`<span class="sw-enter">↵</span>`:"");
    el.innerHTML=laptop(`<div class="kb-feld sw">${fertig()?"":`<div class="sw-info">${s.info}</div>`}
      ${lpFenster("Nachricht an Tim","✉️",`<div class="sw-text">${sicht}</div>`,{cls:"auf sw-fenster",farbe:"#7a5af5"})}
      ${tfTastatur({naechst:fertig()?"":soll(),sonder:true})}</div>`,{leiste:"Tasten-Werkstatt",fort:[d.s,schritte.length]});
    if(fertig())tfFertig(el,"Nachricht repariert! ✉️")};
  zeichne();
  tfHoeren(ctx,e=>{if(fertig())return;const s=schritte[d.s],k=e.key,so=soll();
    if(k===so){tfDrueck(el,k);
      if(s.loesche){d.txt=d.txt.slice(0,-1);d.p++}else if(s.taste){d.txt+="\n";d.p=1}else{d.txt+=k;d.p++}
      const n=s.loesche||(s.taste?1:s.tippe.length);
      if(d.p>=n){d.s++;d.p=0;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStreng(punkte,d.f));else lpFx(el).jubel(el.querySelector(".sw-info"))}
      else{ctx.speichern();zeichne()}}
    else{d.f++;ctx.speichern();tfRot(el,k);lpFx(el).wackel(el.querySelector(".sw-info"));agentSag(so==="Backspace"?"Die Rücktaste ⌫ ist oben rechts!":so==="Enter"?"Enter ↵ ist rechts, groß!":tfGrossHinweis(e,so)||"Gesucht: "+so,"oops")}},{sonder:true});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Mach zuerst alle Schritte.");return false};
  ctx.loesung=()=>{d.s=schritte.length;zeichne()};
}}}

/* ===== 9. Tempo-Rennen: Rakete gegen Schnecke und die eigene Bestzeit (Geist) ===== */
function tempoRennen({titel,punkte=10,merke,auftrag,satz,art="Tempo"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={}),id="tempo-"+satz.length;let p=0,f=0,start=0,ende=0,raf=0,neuRek=false,best=null;
  try{const sp=VS||!sitzung?vSpiel:staende.spielplatz;best=sp?.spiele?.[id]?.best??null}catch(e){}
  const sek=ms=>(ms/1000).toFixed(1).replace(".",",");
  const SCHNECKE=satz.length/1.4*1000;   // Schnecke: 1,4 Zeichen pro Sekunde
  const bahn=(ico,cls,name)=>`<div class="tr-bahn ${cls}"><span class="tr-name">${name}</span><i class="tr-spur"></i><span class="tr-fig">${ico}</span><span class="tr-ziel">🏁</span></div>`;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld tr">
      <div class="tr-bahnen">${bahn("🚀","du","Du")}${bahn("🐌","sn","Schnecke")}${best?bahn("👻","gs","Bestzeit"):""}</div>
      <div class="tr-uhr" id="tru">⏱ ${sek(d.zeit&&!start?d.zeit:0)} s</div>
      ${d.zeit&&!start?`<div class="tr-ergebnis">${d.platz||""}<br>Zeit: <b>${sek(d.zeit)} s</b>${neuRek?" – neuer Rekord! 🏆":""}<br><button class="btn" id="trnoch">Noch mal – schneller!</button></div>`
        :`<div class="nt-zeile tr-satz">${tfSpans(satz,p,true)}</div><p class="tr-tipp">Start, sobald du tippst!</p>`}</div>`,{leiste:"Tempo-Rennen"});
    const n=el.querySelector("#trnoch");if(n)n.onclick=()=>{d.zeit=0;p=0;f=0;start=0;ende=0;zeichne()};
    if(d.zeit&&!start){fahre("du",1);fahre("sn",d.zeit/SCHNECKE);if(best)fahre("gs",d.zeit/best)}};
  const fahre=(cls,anteil)=>{const b=el.querySelector(".tr-bahn."+cls);if(!b)return;const x=Math.min(1,anteil)*100;b.querySelector(".tr-fig").style.left=x+"%";b.querySelector(".tr-spur").style.width=x+"%"};
  const lauf=()=>{if(!start||ende)return;const t=Date.now()-start;el.querySelector("#tru").textContent=`⏱ ${sek(t)} s`;fahre("sn",t/SCHNECKE);if(best)fahre("gs",t/best);raf=requestAnimationFrame(lauf)};
  ctx.beimVerlassen(()=>cancelAnimationFrame(raf));
  zeichne();
  tfHoeren(ctx,e=>{if(ende||(d.zeit&&!start))return;
    if(!start){start=Date.now();raf=requestAnimationFrame(lauf);const tp=el.querySelector(".tr-tipp");if(tp)tp.textContent=""}
    if(e.key===satz[p]){p++;const s=el.querySelectorAll(".tr-satz span");s[p-1].className="ok";s[p]?.classList.add("jetzt");fahre("du",p/satz.length);
      if(p>=satz.length){ende=Date.now();cancelAnimationFrame(raf);d.zeit=ende-start;
        const gegner=[SCHNECKE,best].filter(Boolean),platz=1+gegner.filter(g=>g<d.zeit).length;
        d.platz=platz===1?"🥇 Du hast gewonnen!":d.zeit<SCHNECKE?"🥈 Schneller als die Schnecke!":"🐌 Die Schnecke war schneller – noch mal!";
        neuRek=rekord(id,d.zeit,true);start=0;ctx.speichern();zeichne();lpFx(el).banner("Ziel! 🏁");ctx.geschafft(tfStreng(d.zeit<SCHNECKE?punkte:Math.ceil(punkte*.7),f))}}
    else{f++;const z=el.querySelector(".tr-satz");if(z)lpFx(el).wackel(z);agentSag(tfGrossHinweis(e,satz[p])||"Gesucht: "+(satz[p]===" "?"Leertaste":satz[p]),"oops")}});
  ctx.fertig=()=>!!(d.zeit);ctx.pruefer=()=>{if(d.zeit){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe den Satz – die Rakete fliegt mit!");return false};
  ctx.loesung=()=>{d.zeit=d.zeit||15000;zeichne()};
}}}

/* ---------- Passwort-Spiele auf dem Laptop (Station 5, seit 03.12.2026) ----------
   Gleiche Regeln wie die anderen Laptop-Spiele: Auftrag oben, wenig Text, sofort sichtbare Folge, Merksatz erst nach dem Lösen.
   Spielarten: hackerRoboter, daumenCheck, knackSortieren, kontoLabor, satzMaschine, satzTippen, hackerDetektiv,
   handyChat, wimmelZimmer, schluesselBund, passwortAendern. Eingetippte Passwörter werden nie gespeichert. */
/* Passwort als bunte Kästchen: klein = blau, GROSS = lila, Zahl = gelb, Zeichen = rosa. So sehen Kinder „gemischt“ und „lang“, ohne Text zu lesen. */
const pwArt=c=>/[a-zäöüß]/.test(c)?"k":/[A-ZÄÖÜ]/.test(c)?"g":/\d/.test(c)?"z":"s";
const pwKaestchen=(pw,min=0)=>{const n=Math.max(min,pw.length);return`<div class="pw-kae">${Array.from({length:n},(_,i)=>i<pw.length?`<i class="${pwArt(pw[i])}"></i>`:"<i></i>").join("")}</div>`};
const pwStufe=sek=>sek<1?0:sek<86400?1:sek<3.15e10?2:3;   // sofort · Stunden · Jahre · über 1000 Jahre
const PW_STUFEN=[["⚡","Sofort"],["⏰","Stunden"],["📅","Jahre"],["🦕","Ewig – über 1000 Jahre"]];
const PW_ROBO=["😎","🙂","🤔","😰","😵"];   // Laune des Hacker-Roboters: je stärker das Passwort, desto verzweifelter
const pwRobo=(sek,leer)=>leer?"🤖":PW_ROBO[sek<1?0:sek<86400?1:sek<3.15e7?2:sek<3.15e10?3:4];
const pwInput=(id,ph="Passwort")=>`<input id="${id}" class="pw-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}">`;

/* ===== 1. Hacker-Roboter: erst PIN (sofort geknackt), dann langes Passwort (Roboter gibt auf) ===== */
function hackerRoboter({titel,punkte=10,merke,auftrag,art="Hacker"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;let lauf=0;
  const zeichne=()=>{
    const links=d.ph===0?`<div class="hr-handy"><div class="hr-schloss">🔒</div><div class="hr-pin" id="hrp">${"<i></i>".repeat(4)}</div>
        <div class="hr-tasten">${[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(z=>z===""?"<span></span>":`<button data-z="${z}">${z}</button>`).join("")}</div></div>`
      :d.ph===1?`${lpFenster("Anmelden","🔑",`${pwInput("hri","Passwort ausdenken")}<div id="hrk">${pwKaestchen("",12)}</div><button class="btn hr-los" id="hrlos" disabled>🤖 Hacker los!</button>`,{cls:"auf hr-fenster",farbe:"#7a5af5"})}`
      :`<div class="os-alles">Der Roboter gibt auf! 😵</div>`;
    el.innerHTML=laptop(`<div class="kb-feld hr">${links}
      <div class="hr-robo"><div class="hr-blase" id="hrb">${d.ph===0?"Tipp eine PIN. Ich knacke sie! 😎":d.ph===1?"Füll alle 12 Kästchen! 😏":"Zu lang für mich … 💤"}</div><div class="hr-figur" id="hrf">${d.ph===2?"😵":"🤖"}</div><div class="hr-zahl" id="hrz"></div></div></div>`,{leiste:"Hacker-Roboter",fort:[d.ph,2]});
    const fx=lpFx(el),b=el.querySelector("#hrb"),f=el.querySelector("#hrf"),z=el.querySelector("#hrz");
    if(d.ph===0){let pin="";const zeige=()=>el.querySelectorAll("#hrp i").forEach((x,i)=>x.classList.toggle("voll",i<pin.length));
      el.querySelectorAll(".hr-tasten button").forEach(t=>t.onclick=()=>{if(lauf)return;const v=t.dataset.z;if(v==="⌫")pin=pin.slice(0,-1);else if(pin.length<4)pin+=v;zeige();
        if(pin.length===4){const ziel=+pin;let i=0;b.textContent="Ich probiere alles durch …";f.classList.add("rechnet");
          lauf=setInterval(()=>{i=Math.min(ziel,i+Math.max(37,Math.ceil(ziel/40)));z.textContent=String(i).padStart(4,"0");
            if(i>=ziel){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");f.textContent="🤖";z.classList.add("rot");el.querySelector(".hr-schloss").textContent="🔓";el.querySelector(".hr-handy").classList.add("offen");
              b.innerHTML="Geknackt! In <b>0,001 Sekunden</b>.";fx.banner("Geknackt! 🔓");d.ph=1;ctx.speichern();setTimeout(()=>{if(d.ph===1)zeichne()},2600)}},28)}})}
    else if(d.ph===1){const inp=el.querySelector("#hri"),btn=el.querySelector("#hrlos");inp.focus();
      inp.oninput=()=>{const v=inp.value;el.querySelector("#hrk").innerHTML=pwKaestchen(v,12);const war=btn.disabled;btn.disabled=v.length<12;if(war&&!btn.disabled)fx.hopp(btn)};inp.oninput();
      inp.onkeydown=e=>{if(e.key==="Enter"&&!btn.disabled)btn.click()};
      btn.onclick=()=>{const pw=inp.value,[sek,t]=knackzeit(pw);inp.disabled=true;btn.disabled=true;f.classList.add("rechnet");b.textContent="Ich probiere alles durch …";
        const zeichen="abcdefghijkABCDEFGH0123456789!#?&";let n=0;
        lauf=setInterval(()=>{z.textContent=Array.from({length:Math.min(pw.length,10)},()=>zeichen[Math.floor(Math.random()*zeichen.length)]).join("");
          if(++n>55){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");
            if(sek<3.15e7){f.textContent="🤖";b.innerHTML=`Geknackt in <b>${t}</b>! Mach es bunter: GROSS, Zahl, Zeichen!`;inp.disabled=false;inp.value="";inp.oninput();inp.focus();z.textContent="";agentSag("Bunte Kästchen = stark!","oops")}
            else{f.textContent="😵";f.classList.add("aufgabe");z.textContent="💤";b.innerHTML=`Das dauert <b>${t}</b>! Ich gebe auf …`;fx.banner("Sicher! 🛡️");d.ph=2;ctx.speichern();ctx.geschafft(punkte)}}},45)}}};
  ctx.beimVerlassen(()=>clearInterval(lauf));
  zeichne();
  ctx.fertig=()=>!!(d.ph>=2);ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,"Lass zuerst den Hacker-Roboter arbeiten.");return false};
  ctx.loesung=()=>{d.ph=2;zeichne()};
}}}

/* ===== 2. Wisch-Stapel (für Daumen-Check und Echt-oder-Fake): Karte ziehen ODER Knopf klicken ODER Pfeiltasten.
   Die nächste Karte liegt schon darunter und rückt weich nach vorne. ===== */
function wischSpiel(o){const {titel,punkte=10,merke,auftrag,art}=o;return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const karten=weniger(o.karten),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let warte=false;
  const fertig=()=>d.i>=karten.length;
  const karte=(i,cls)=>i<karten.length?`<div class="dc-karte ${o.kls||""} ${cls}" data-i="${i}">${o.html(karten[i])}<div class="dc-grund"></div></div>`:"";
  el.innerHTML=laptop(`<div class="kb-feld dc"><div class="dc-reihe">
    <button class="dc-knopf schwach atmet" data-w="0"><span>${o.links[0]}</span>${o.links[1]}</button>
    <div class="dc-stapel ${o.stapelCls||""}">${karte(d.i+1,"hinten")}${karte(d.i,"vorn")}</div>
    <button class="dc-knopf stark atmet" data-w="1"><span>${o.rechts[0]}</span>${o.rechts[1]}</button></div>
    <div class="dc-tipp">👆 Karte zur Seite ziehen – oder Knopf drücken</div></div>`,{leiste:o.leiste,fort:[Math.min(d.i,karten.length),karten.length]});
  if(fertig()){tfFertig(el,o.fertigText);return}
  const fx=lpFx(el),stapel=el.querySelector(".dc-stapel"),kn=[...el.querySelectorAll(".dc-knopf")];
  const vorn=()=>stapel.querySelector(".dc-karte.vorn");
  const wahl=w=>{if(warte||fertig())return;const k=karten[d.i],c=vorn(),ok=(w===1)===o.istRechts(k);c.querySelector(".dc-grund").innerHTML=o.grund(k)||"";
    el.querySelector(".dc-tipp")?.classList.add("weg");
    if(ok){warte=true;c.style.transition="transform .5s cubic-bezier(.45,0,.55,1),opacity .5s";c.style.transform=`translateX(${w?170:-170}%) rotate(${w?22:-22}deg)`;c.style.opacity="0";
      fx.popAn(kn[w],o.okText(w),w?"#0f7a5f":"#c23b2e",0,-50);fx.hopp(kn[w]);d.i++;ctx.speichern();
      const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.i,karten.length);
      const h=stapel.querySelector(".dc-karte.hinten");if(h){h.classList.remove("hinten");h.classList.add("vorn")}
      setTimeout(()=>{c.remove();if(d.i+1<karten.length)stapel.insertAdjacentHTML("afterbegin",karte(d.i+1,"hinten neu"));
        warte=false;binde();if(fertig()){tfFertig(el,o.fertigText);ctx.geschafft(punkte)}},480)}
    else{ctx.fehler();c.style.transition="transform .35s cubic-bezier(.2,1.4,.5,1)";c.style.transform="";setTimeout(()=>fx.wackel(c),300);
      kn[w].classList.add("nein");setTimeout(()=>kn[w].classList.remove("nein"),500);agentSag(o.fehlText(k),"oops")}};
  const binde=()=>{const c=vorn();if(!c)return;let x0=null,dx=0;
    c.onpointerdown=e=>{if(warte)return;x0=e.clientX;dx=0;c.setPointerCapture(e.pointerId);c.style.transition="none";c.classList.add("zieht")};
    c.onpointermove=e=>{if(x0==null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/16}deg)`;kn[0].classList.toggle("hell",dx<-50);kn[1].classList.toggle("hell",dx>50)};
    c.onpointerup=c.onpointercancel=()=>{if(x0==null)return;x0=null;c.classList.remove("zieht");kn.forEach(b=>b.classList.remove("hell"));
      if(Math.abs(dx)>80)wahl(dx>0?1:0);else{c.style.transition="transform .35s cubic-bezier(.2,1.4,.5,1)";c.style.transform=""}}};
  binde();kn.forEach(b=>b.onclick=()=>wahl(+b.dataset.w));
  const t=e=>{if(e.key==="ArrowLeft")wahl(0);if(e.key==="ArrowRight")wahl(1)};document.addEventListener("keydown",t);ctx.beimVerlassen(()=>document.removeEventListener("keydown",t));
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Sortier zuerst alle Karten.");return false};
  ctx.loesung=()=>{d.i=karten.length;ctx.speichern()};
}}}
const daumenCheck=({titel,punkte=10,merke,auftrag,karten,art="Passwort"})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste:"Daumen-Check",fertigText:"Alle geprüft! 🔍",
  links:["👎","schwach"],rechts:["👍","stark"],html:k=>`<small>Passwort</small><b>${esc(k[0])}</b>`,istRechts:k=>k[1],grund:k=>k[2],
  okText:w=>w?"Stark! 💪":"Erkannt! 🔓",fehlText:k=>k[1]?"Das ist stark – schau, wie lang!":"Das knackt der Hacker sofort!"});

/* ===== 3. Knack-Zeit: Passwörter in die richtige Sanduhr ziehen (oder antippen, dann Sanduhr antippen) ===== */
/* Weiches Umsortieren: Positionen merken, ändern, dann von alt nach neu gleiten (FLIP) */
function lpFlip(els,aendern){const vor=new Map(els.map(e=>[e,e.getBoundingClientRect()]));aendern();
  els.forEach(e=>{if(!e.isConnected)return;const a=vor.get(e),b=e.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
    if(dx||dy)e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:380,easing:"cubic-bezier(.2,.9,.3,1)"})})}
function knackSortieren({titel,punkte=10,merke,auftrag,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const st=pw=>pwStufe(knackzeit(pw)[0]),FARBE=["#ff6b5e","#ffb347","#4a8fe6","#19b48f"];
  const chip=k=>`<i class="ks-in"><b>${esc(k)}</b><small>${knackzeit(k)[1]}</small></i>`;
  el.innerHTML=laptop(`<div class="kb-feld ks"><div class="ks-stapel">${karten.filter(k=>!d.ok.includes(k)).map(k=>`<button class="ks-pw" data-k="${esc(k)}"><span>🔑</span>${esc(k)}</button>`).join("")}</div>
    <div class="ks-zonen">${PW_STUFEN.map(([i,t],s)=>`<div class="ks-zone" data-s="${s}" style="--z:${FARBE[s]}"><div class="ks-kopf"><b>${i}</b><span>${t}</span></div><div class="ks-drin">${d.ok.filter(k=>st(k)===s).map(chip).join("")}</div></div>`).join("")}</div></div>`,
    {leiste:"Knack-Zeit",fort:[d.ok.length,karten.length]});
  const fx=lpFx(el),zonen=[...el.querySelectorAll(".ks-zone")],stapel=el.querySelector(".ks-stapel");let gewaehlt=null;
  const fertig=()=>{if(d.ok.length>=karten.length){tfFertig(el,"Richtig sortiert! ⏳");return true}return false};
  if(fertig())return;
  const rein=(b,t)=>{const k=b.dataset.k;
    if(+t.dataset.s!==st(k)){ctx.fehler();fx.nein(t,+t.dataset.s<st(k)?"Länger!":"Schneller!");return false}
    d.ok.push(k);ctx.speichern();const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,karten.length);
    const ziel=t.querySelector(".ks-drin");ziel.insertAdjacentHTML("beforeend",chip(k));const neu=ziel.lastElementChild;neu.style.visibility="hidden";
    const a=b.getBoundingClientRect(),z=neu.getBoundingClientRect(),S=fx.schirm.getBoundingClientRect();
    const flug=document.createElement("div");flug.className="ks-flug";flug.textContent=k;flug.style.cssText=`left:${a.left-S.left}px;top:${a.top-S.top}px;width:${a.width}px;height:${a.height}px`;fx.schirm.append(flug);
    const rest=[...stapel.querySelectorAll(".ks-pw")].filter(x=>x!==b);lpFlip(rest,()=>b.remove());
    flug.animate([{transform:"none"},{transform:`translate(${z.left-a.left}px,${z.top-a.top}px) scale(${z.width/a.width},${z.height/a.height})`}],{duration:420,easing:"cubic-bezier(.3,.9,.3,1)",fill:"forwards"}).onfinish=()=>{flug.remove();neu.style.visibility="";neu.classList.add("plopp")};
    fx.jubel(t.querySelector(".ks-kopf"),knackzeit(k)[1]);fx.hopp(t);
    if(d.ok.length>=karten.length){setTimeout(fertig,700);ctx.geschafft(punkte)}
    return"halten"};
  el.querySelectorAll(".ks-pw").forEach(b=>lpZiehbar(b,{ziele:()=>zonen,beimLoslassen:t=>rein(b,t),
    beiKlick:()=>{el.querySelectorAll(".ks-pw.gewaehlt").forEach(x=>x.classList.remove("gewaehlt"));gewaehlt=b;b.classList.add("gewaehlt");zonen.forEach(z=>z.classList.add("waehlbar"))}}));
  zonen.forEach(z=>z.addEventListener("click",()=>{if(!gewaehlt)return;const b=gewaehlt;gewaehlt=null;b.classList.remove("gewaehlt");zonen.forEach(x=>x.classList.remove("waehlbar"));rein(b,z)}));
  ctx.fertig=()=>!!(d.ok.length>=karten.length);ctx.pruefer=()=>{if(d.ok.length>=karten.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh jedes Passwort in eine Sanduhr.");return false};
  ctx.loesung=()=>{d.ok=[...karten];ctx.speichern()};
}}}

/* ===== 4. Konto-Labor: Konto anlegen, Regeln haken sich ab, Hacker-Gesicht reagiert ===== */
function kontoLabor({titel,punkte=15,merke,auftrag,app=["PixelPlay","🎮","#7a5af5"],tipp="",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});
  el.innerHTML=laptop(`<div class="kb-feld kl">${lpFenster("Neues Konto – "+app[0],app[1],`
      <label class="pw-lab">Passwort${tipp?` <em>${tipp}</em>`:""}</label>${pwInput("kli","Passwort ausdenken")}
      <div id="klk">${pwKaestchen("",10)}</div><div class="kl-balken"><i id="klb"></i></div>
      <button class="btn" id="klok" disabled>Konto erstellen</button>`,{cls:"auf kl-fenster",farbe:app[2]})}
    <div class="kl-seite"><div class="kl-robo"><span class="kl-figur">🤖<i id="klr"></i></span><small id="klz">Hacker wartet …</small></div>
      <ul class="kl-regeln">${PW_REGELN.map(([r],i)=>`<li data-i="${i}" class="${["","g","k","z","s",""][i]}"><i></i>${r}</li>`).join("")}</ul></div></div>`,{leiste:app[0]});
  const inp=el.querySelector("#kli"),btn=el.querySelector("#klok"),fx=lpFx(el);let vorher=[];
  const pruef=()=>{const p=inp.value,ok=PW_REGELN.map(([,f])=>f(p)),n=ok.filter(Boolean).length,[sek,t]=knackzeit(p);el.querySelector("#klk").innerHTML=pwKaestchen(d.ok?"":p,10);
    el.querySelectorAll(".kl-regeln li").forEach((li,i)=>{li.classList.toggle("ok",ok[i]&&!!p);if(ok[i]&&p&&!vorher[i])fx.hopp(li)});vorher=ok.map(x=>x&&!!p);
    const b=el.querySelector("#klb");b.style.width=(p?Math.max(8,n/6*100):0)+"%";b.style.background=n>=6?"#19b48f":n>=4?"#f5c518":"#ff6b5e";
    el.querySelector("#klr").textContent=p?pwRobo(sek,false):"";el.querySelector("#klz").innerHTML=p?`Knacken dauert: <b>${t}</b>`:"Hacker wartet …";
    btn.disabled=n<6;return n>=6};
  inp.oninput=pruef;pruef();
  if(d.ok){inp.value="●●●●●●●●●●●●";inp.disabled=true;btn.disabled=true;btn.textContent="Konto erstellt ✓"}
  btn.onclick=()=>{if(!pruef())return;d.ok=true;ctx.speichern();inp.disabled=true;btn.textContent="Konto erstellt ✓";btn.disabled=true;fx.banner("Konto sicher! 🛡️");ctx.geschafft(punkte)};
  ctx.pruefer=()=>{if(d.ok||pruef()){d.ok=true;ctx.speichern();ctx.geschafft(punkte);return true}meldung(el,false,"Dein Passwort schafft noch nicht alle Regeln.");return false};
  ctx.loesung=()=>{inp.value="Mein!Hund7Bello";pruef()};
}}}

/* ===== 5. Satz-Trick-Maschine: Wörter antippen → erster Buchstabe fliegt ins Passwort ===== */
const pwStuecke=s=>s.match(/[\p{L}]+|\d+|[^\s\p{L}\d]/gu);
const pwAusSatz=s=>pwStuecke(s).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?w:w[0]).join("");
function satzMaschine({titel,punkte=10,merke,auftrag,saetze:SAETZE_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const saetze=weniger(SAETZE_,.5,1);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;d.p=d.p||0;
  const fertig=()=>d.s>=saetze.length;
  const zeichne=()=>{const st=fertig()?[]:pwStuecke(saetze[d.s]),pw=fertig()?"":pwAusSatz(saetze[d.s]);
    el.innerHTML=laptop(`<div class="kb-feld sm5">${fertig()?"":`<div class="sm5-satz">${st.map((w,i)=>`<button class="sm5-w${i<d.p?" weg":""}" data-i="${i}">${/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`}</button>`).join("")}</div>
      <div class="sm5-pfeil">⬇</div>
      <div class="sm5-pw"><span class="sm5-lab">🔑 Passwort</span>${[...pw].map((c,i)=>`<i class="${i<d.p?"ok":""}">${i<d.p?esc(c):""}</i>`).join("")}</div>`}</div>`,{leiste:"Satz-Trick-Maschine",fort:[d.s,saetze.length]});
    if(fertig()){tfFertig(el,"Satz-Trick kann ich! 🧠");return}
    const fx=lpFx(el);
    el.querySelectorAll(".sm5-w").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i<d.p)return;
      if(i!==d.p){fx.nein(b,"Der Reihe nach!");return}
      const fl=document.createElement("b");fl.className="sm5-flug";fl.textContent=pw[i];const a=fx.rel(b.querySelector("b")),slot=el.querySelectorAll(".sm5-pw i")[i],z=fx.rel(slot);
      fl.style.left=a.x+"px";fl.style.top=a.y+"px";fx.schirm.append(fl);requestAnimationFrame(()=>{fl.style.transform=`translate(${z.x-a.x}px,${z.y-a.y}px) scale(1.2)`});
      b.classList.add("weg");d.p++;ctx.speichern();
      setTimeout(()=>{fl.remove();slot.textContent=pw[i];slot.classList.add("ok");
        if(d.p>=pw.length){fx.banner(pw);setTimeout(()=>{d.s++;d.p=0;ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)},1500)}},420)})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe die Wörter der Reihe nach an.");return false};
  ctx.loesung=()=>{d.s=saetze.length;zeichne()};
}}}

/* ===== 6. Satz-Trick tippen: Satz auf dem Zettel → im Anmelde-Fenster als Passwort eintippen ===== */
function satzTippen({titel,punkte=10,merke,auftrag,satz,hilfe:HILFE_=false,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const hilfe=HILFE_||leicht();
  const d=ctx.daten.lp||(ctx.daten.lp={}),pw=pwAusSatz(satz);
  const zettel=hilfe?pwStuecke(satz).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`).join(" ").replace(/ (<b>[^\p{L}\d]<\/b>)/gu,"$1"):esc(satz);
  el.innerHTML=laptop(`<div class="kb-feld st5"><div class="st5-zettel">${zettel}</div>
    ${lpFenster("Anmelden","🔑",`<label class="pw-lab">Passwort aus dem Satz</label>${pwInput("sti","Passwort")}
      <div class="st5-slots">${[...pw].map(()=>"<i></i>").join("")}</div><button class="btn" id="stok">Anmelden</button>`,{cls:"auf st5-fenster",farbe:"#2f6fd6"})}</div>`,{leiste:"Anmelden"});
  const inp=el.querySelector("#sti"),fx=lpFx(el),slots=[...el.querySelectorAll(".st5-slots i")];
  const pruef=()=>{const v=inp.value;slots.forEach((s,i)=>{s.className=i<v.length?(v[i]===pw[i]?"ok":"no"):""});return v===pw};
  inp.oninput=pruef;
  const fertig=()=>{inp.value=pw;pruef();inp.disabled=true;el.querySelector("#stok").textContent="Angemeldet ✓";el.querySelector(".st5-fenster").classList.add("drin")};
  if(d.ok)fertig();else inp.focus();
  const los=()=>{if(d.ok)return;if(pruef()){d.ok=true;ctx.speichern();fertig();fx.banner("Willkommen! 🔓");ctx.geschafft(punkte);return}
    ctx.fehler();fx.wackel(el.querySelector(".st5-fenster"));const i=[...inp.value].findIndex((c,k)=>c!==pw[k]);
    agentSag(i>=0?`Das ${i+1}. Zeichen stimmt nicht.`:inp.value.length<pw.length?"Da fehlt noch was!":"Zu lang!","oops")};
  el.querySelector("#stok").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter")los()};
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}los();return d.ok};
  ctx.loesung=()=>{inp.value=pw;pruef()};
}}}

/* ===== 7. Hacker-Detektiv: Profil lesen, erratbare Passwörter finden ===== */
function hackerDetektiv({titel,punkte=10,merke,auftrag,profil,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const ziel=karten.filter(k=>k[1]).length;
  el.innerHTML=laptop(`<div class="kb-feld hd">${lpFenster(profil.name+" · Profil","👤",`<div class="hd-kopf"><span class="hd-bild">${profil.bild}</span><b>${esc(profil.name)}</b></div>
      <ul class="hd-info">${profil.infos.map(([i,t],n)=>`<li data-n="${n}"><span>${i}</span>${esc(t)}</li>`).join("")}</ul>`,{cls:"auf hd-profil",farbe:"#e86fa0"})}
    <div class="hd-rechts"><div class="hd-titel">🕵️ Welche kann ein Hacker erraten? <b id="hdz">${d.ok.length}/${ziel}</b></div>
      <div class="hd-karten">${karten.map(([pw,err,info],i)=>`<button class="hd-k${d.ok.includes(i)?" erwischt":""}" data-i="${i}">${esc(pw)}</button>`).join("")}</div></div></div>`,{leiste:"Hacker-Detektiv"});
  const fx=lpFx(el);
  if(d.ok.length>=ziel)tfFertig(el,"Alle durchschaut! 🕵️");
  el.querySelectorAll(".hd-k").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,[pw,err,info]=karten[i];if(d.ok.includes(i)||d.ok.length>=ziel)return;
    if(err){d.ok.push(i);ctx.speichern();b.classList.add("erwischt");fx.popAn(b,"Erratbar!","#c23b2e",0,-30);
      (info||[]).forEach(n=>{const li=el.querySelector(`.hd-info li[data-n="${n}"]`);li?.classList.remove("glueht");void li?.offsetWidth;li?.classList.add("glueht")});
      el.querySelector("#hdz").textContent=`${d.ok.length}/${ziel}`;
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle durchschaut! 🕵️"),600);ctx.geschafft(punkte)}}
    else{ctx.fehler();b.classList.add("sicher");fx.popAn(b,"Sicher! ✓","#0f7a5f",0,-30);agentSag("Das steht nirgends im Profil.","oops")}});
  ctx.fertig=()=>!!(d.ok.length>=ziel);ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,"Finde alle Passwörter, die man aus dem Profil erraten kann.");return false};
  ctx.loesung=()=>{d.ok=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);ctx.speichern()};
}}}

/* ===== 8. Handy-Chat: Nachricht kommt, Antwort-Blase antippen ===== */
function handyChat({titel,punkte=15,merke,auftrag,szenen:SZENEN_,art="Chat",fertigText="Passwort-Profi! 🛡️"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const szenen=weniger(SZENEN_,.67);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;let warte=false;
  const fertig=()=>d.s>=szenen.length;
  const zeichne=()=>{const s=szenen[d.s]||{};
    el.innerHTML=laptop(`<div class="kb-feld hc">${fertig()?"":lpFenster(s.von,`<span class="ch-av">${s.ico}</span>`,`<div class="ch-verlauf" id="hcv"><p class="ch-b du neu">${s.text}</p></div>`,{cls:"auf hc-fenster",farbe:s.farbe||"#19b48f"})}
      ${fertig()?"":`<div class="hc-wahl">${s.optionen.map(([t],i)=>`<button class="hc-a" data-i="${i}">${t}</button>`).join("")}</div>`}</div>`,{leiste:"Nachrichten",fort:[d.s,szenen.length]});
    if(fertig()){tfFertig(el,fertigText);return}
    const fx=lpFx(el);
    el.querySelectorAll(".hc-a").forEach(b=>b.onclick=()=>{if(warte)return;const [t,ok,reakt]=s.optionen[+b.dataset.i];
      if(ok){warte=true;const v=el.querySelector("#hcv");v.insertAdjacentHTML("beforeend",`<p class="ch-b ich neu">${t}</p>`);el.querySelector(".hc-wahl").classList.add("weg");
        setTimeout(()=>v.insertAdjacentHTML("beforeend",`<p class="ch-b du tippt"><i></i><i></i><i></i></p>`),400);
        setTimeout(()=>{v.querySelector(".tippt")?.remove();v.insertAdjacentHTML("beforeend",`<p class="ch-b du neu">${s.antwort||"👍"}</p>`);agentSag("Richtig! 👍","gut");
          const w=el.querySelector(".hc-wahl");w.innerHTML=`<p class="hc-warum">💡 ${reakt}</p><button class="btn hc-weiter">${d.s+1<szenen.length?"Nächste Nachricht ›":"Fertig ›"}</button>`;w.classList.remove("weg");
          w.querySelector(".hc-weiter").onclick=()=>{d.s++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)}},1500)}
      else{ctx.fehler();b.classList.add("falsch");fx.wackel(b);agentSag(reakt,"oops")}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Beantworte zuerst alle Nachrichten.");return false};
  ctx.loesung=()=>{d.s=szenen.length;zeichne()};
}}}

/* ===== 9. Wimmelbild: Kinderzimmer – gefährliche Passwort-Verstecke finden ===== */
function wimmelZimmer({titel,punkte=10,merke,auftrag,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const DINGE=[
    {id:"zettel",x:30,y:20,gefahr:true,html:`<div class="wz-monitor"><div class="wz-bild"></div><span class="wz-zettel">PW:<br>Bello12</span></div>`,info:"Zettel am Bildschirm – jeder sieht ihn!"},
    {id:"handy",x:64,y:52,gefahr:true,html:`<div class="wz-handy"><span>Klassenchat</span><p>mein pw ist tiger7 😜</p></div>`,info:"Im Klassenchat lesen es alle!"},
    {id:"etui",x:12,y:66,gefahr:true,html:`<div class="wz-etui">✏️<span>pw: Bello12</span></div>`,info:"Auf dem Mäppchen – das sieht die ganze Klasse!"},
    {id:"heft",x:84,y:70,gefahr:false,html:`<div class="wz-schublade"><span>📒</span></div>`,info:"Passwort-Heft gut versteckt zu Hause – okay."},
    {id:"kopf",x:86,y:14,gefahr:false,html:`<div class="wz-kopf">🧠<span>Im Kopf</span></div>`,info:"Im Kopf ist es am sichersten!"},
    {id:"poster",x:8,y:12,gefahr:false,html:`<div class="wz-poster">⚽<b>BVB</b></div>`,info:"Nur ein Poster – kein Passwort."}];
  const ziel=DINGE.filter(x=>x.gefahr).length;
  el.innerHTML=laptop(`<div class="kb-feld wz"><div class="wz-raum"><div class="wz-wand"></div><div class="wz-boden"></div><div class="wz-tisch"></div><span class="wz-pflanze">🪴</span>
    ${DINGE.map(x=>`<button class="wz-d${d.ok.includes(x.id)?" gefunden":""}" data-id="${x.id}" style="left:${x.x}%;top:${x.y}%">${x.html}</button>`).join("")}
    <div class="ar-zahl" id="wzz">🔍 <b>${d.ok.length}</b> / ${ziel}</div></div></div>`,{leiste:"Zimmer-Check"});
  const fx=lpFx(el);if(d.ok.length>=ziel)tfFertig(el,"Alle Verstecke gefunden! 🔍");
  el.querySelectorAll(".wz-d").forEach(b=>b.onclick=()=>{const x=DINGE.find(q=>q.id===b.dataset.id);
    if(x.gefahr){if(d.ok.includes(x.id)||d.ok.length>=ziel)return;d.ok.push(x.id);ctx.speichern();b.classList.add("gefunden");fx.popAn(b,"Gefunden! ❌","#c23b2e",0,-20);agentSag(x.info,"gut");
      const z=el.querySelector("#wzz b");z.textContent=d.ok.length;fx.hopp(z.parentNode);
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle Verstecke gefunden! 🔍"),700);ctx.geschafft(punkte)}}
    else{b.classList.add("okay");fx.popAn(b,"Okay ✓","#0f7a5f",0,-20);agentSag(x.info,"gut")}});
  ctx.fertig=()=>!!(d.ok.length>=ziel);ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,`Finde alle ${ziel} gefährlichen Stellen.`);return false};
  ctx.loesung=()=>{d.ok=DINGE.filter(x=>x.gefahr).map(x=>x.id);ctx.speichern()};
}}}

/* ===== 10. Schlüsselbund: ein Passwort für alles → Hacker kommt überall rein. Dann jedem Konto eigenen Schlüssel geben. ===== */
function schluesselBund({titel,punkte=10,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;d.zu=d.zu||{};
  const APPS=[["spiel","🎮","Spiel"],["mail","📧","E-Mail"],["chat","💬","Chat"],["schule","🏫","Schul-Konto"]];
  const KEYS=[["a","#ff9fb8","Rot#Fuchs7"],["b","#8fe0a8","Mo&Di=2Tage"],["c","#ffe07a","Blau!Eis9x"],["e","#c3a6ff","7Zwerge_tanzen"]];
  const schl=(f,t)=>`<svg viewBox="0 0 60 30" class="sb-svg"><circle cx="13" cy="15" r="10" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><circle cx="13" cy="15" r="3.5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M23 13 H56 V18 H50 V23 H45 V18 H23Z" fill="${f}" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/></svg>${t?`<small>${esc(t)}</small>`:""}`;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld sb5"><div class="sb5-apps">${APPS.map(([id,i,t])=>{const k=d.ph===0?["x","#ffb347","Fussball10"]:KEYS.find(k=>k[0]===d.zu[id]);
        return`<div class="sb5-app${d.ph===1&&!k?" leer":""}" data-id="${id}"><span class="sb5-ico">${i}</span><b>${t}</b><div class="sb5-schloss">${k?schl(k[1],k[2]):"🔒 ?"}</div></div>`}).join("")}</div>
      ${d.ph===0?`<button class="btn sb5-hack" id="sbh">🤖 Hacker-Roboter knackt das Spiel …</button>`:d.ph===1?`<div class="sb5-bund">${KEYS.filter(k=>!Object.values(d.zu).includes(k[0])).map(k=>`<button class="sb5-k" data-k="${k[0]}">${schl(k[1],k[2])}</button>`).join("")}</div>`:""}</div>`,
      {leiste:"Schlüsselbund",fort:[d.ph,2]});
    const fx=lpFx(el);
    if(d.ph===0)el.querySelector("#sbh").onclick=e=>{e.target.disabled=true;const apps=[...el.querySelectorAll(".sb5-app")];
      apps.forEach((a,i)=>setTimeout(()=>{a.classList.add("gehackt");a.querySelector(".sb5-schloss").insertAdjacentHTML("beforeend","<em>🔓</em>");fx.popAn(a,i===0?"Geknackt!":"Auch offen!","#c23b2e",0,-30)},i*550));
      setTimeout(()=>{fx.banner("Überall drin! 😱");agentSag("Ein Passwort für alles = ein Schlüssel für alle Türen!","oops")},apps.length*550+200);
      setTimeout(()=>{d.ph=1;ctx.speichern();zeichne()},apps.length*550+2600)};
    if(d.ph===1){const apps=[...el.querySelectorAll(".sb5-app")];
      el.querySelectorAll(".sb5-k").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>apps.filter(a=>!d.zu[a.dataset.id]),beimLoslassen:t=>{
        z.einsaugen(t,()=>{d.zu[t.dataset.id]=b.dataset.k;ctx.speichern();
          if(Object.keys(d.zu).length>=APPS.length){d.ph=2;ctx.speichern();zeichne();fx.banner("Jedes Konto eigenes Passwort! 🛡️");ctx.geschafft(punkte)}else zeichne()});return true}})})}
    if(d.ph===2)tfFertig(el,"Jedes Konto eigener Schlüssel! 🔑")};
  zeichne();
  ctx.fertig=()=>!!(d.ph>=2);ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,d.ph===0?"Lass zuerst den Hacker los.":"Gib jedem Konto einen eigenen Schlüssel.");return false};
  ctx.loesung=()=>{d.ph=2;APPS.forEach(([id],i)=>d.zu[id]=KEYS[i][0]);zeichne()};
}}}

/* ===== 11. Passwort ändern: echtes Einstellungs-Fenster durchklicken ===== */
function passwortAendern({titel,punkte=10,merke,auftrag,alt="Blau#Hund7",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;
  const HINWEIS=["Öffne die <b>Einstellungen</b> ⚙️","Wähle <b>Passwort ändern</b>","Altes Passwort, dann zweimal ein neues starkes","Geschafft!"];
  const zeichne=()=>{const s=d.s;let inhalt;
    if(s===0)inhalt=`<div class="pa-start"><span class="pa-ico">🎮</span><b>Hallo pixel_kid!</b><small>Level 12 · 340 Münzen</small></div>`;
    else if(s===1)inhalt=`<div class="pa-menue">${[["👤","Profil"],["🔔","Benachrichtigungen"],["🔑","Passwort ändern","pw"],["🎨","Aussehen"],["❓","Hilfe"]].map(([i,t,id])=>`<button class="pa-m" data-id="${id||""}"><span>${i}</span>${t}<em>›</em></button>`).join("")}</div>`;
    else if(s===2)inhalt=`<div class="pa-form"><label class="pw-lab">Altes Passwort</label>${pwInput("pa1","steht auf dem Zettel")}<label class="pw-lab">Neues Passwort</label>${pwInput("pa2","stark: 10+ Zeichen, gemischt")}<label class="pw-lab">Neues Passwort wiederholen</label>${pwInput("pa3","noch einmal")}<button class="btn" id="paok">Speichern</button></div>`;
    else inhalt=`<div class="pa-start"><span class="pa-ico">✅</span><b>Passwort geändert!</b><small>Ab jetzt gilt das neue.</small></div>`;
    el.innerHTML=laptop(`<div class="kb-feld pa"><div class="pa-info">${HINWEIS[Math.min(s,3)]}</div><div class="pa-reihe">${s===2?`<div class="st5-zettel pa-zettel">Altes Passwort:<br><b>${esc(alt)}</b></div>`:""}
      ${lpFenster("PixelPlay","🎮",inhalt,{cls:"auf pa-fenster",farbe:"#7a5af5"}).replace('<i class="lw-kn">',`<button class="pa-zahn${s===0?" puls":""}" id="paz" title="Einstellungen">⚙️</button><i class="lw-kn">`)}</div></div>`,{leiste:"Einstellungen",fort:[Math.min(s,3),3]});
    const fx=lpFx(el);
    el.querySelector("#paz").onclick=()=>{if(d.s===0){d.s=1;ctx.speichern();zeichne()}};
    if(s===0)el.querySelector(".pa-start").onclick=()=>{fx.nein(el.querySelector(".pa-start"),"Oben: ⚙️");};
    if(s===1)el.querySelectorAll(".pa-m").forEach(b=>b.onclick=()=>{if(b.dataset.id==="pw"){d.s=2;ctx.speichern();zeichne()}else{ctx.fehler();fx.nein(b,"Nicht hier!")}});
    if(s===2){const [a,b,c]=["#pa1","#pa2","#pa3"].map(q=>el.querySelector(q));a.focus();
      el.querySelector("#paok").onclick=()=>{const fehl=(e,t)=>{ctx.fehler();fx.nein(e,t);e.focus()};
        if(a.value!==alt)return fehl(a,"Altes Passwort falsch!");
        if(PW_REGELN.filter(([,f])=>f(b.value)).length<6)return fehl(b,"Noch nicht stark!");
        if(b.value===alt)return fehl(b,"Das ist das alte!");
        if(c.value!==b.value)return fehl(c,"Nicht gleich!");
        d.s=3;ctx.speichern();zeichne();fx.banner("Gespeichert! 🔐");ctx.geschafft(punkte)}}
    if(s>=3)tfFertig(el,"Passwort geändert! 🔐")};
  zeichne();
  ctx.fertig=()=>!!(d.s>=3);ctx.pruefer=()=>{if(d.s>=3){ctx.geschafft(punkte);return true}meldung(el,false,"Ändere zuerst das Passwort.");return false};
  ctx.loesung=()=>{d.s=3;zeichne()};
}}}

/* ===== 12. Passwort-Duell: Welches hält länger? Dann greift der Roboter beide an ===== */
function pwDuell({titel,punkte=10,merke,auftrag,paare:PAARE_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const paare=weniger(PAARE_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let warte=false;
  const fertig=()=>d.r>=paare.length,paar=r=>r%2?[...paare[r]]:[...paare[r]].reverse();
  const zeichne=()=>{const p=fertig()?[]:paar(d.r);
    el.innerHTML=laptop(`<div class="kb-feld du">${fertig()?"":`<div class="du-arena">${p.map((pw,i)=>`<button class="du-karte" data-i="${i}"><span class="du-schild">🛡️</span><b>${esc(pw)}</b><div class="du-hp"><i></i></div><small class="du-zeit"></small></button>`).join('<div class="du-vs">VS</div>')}</div>
      <div class="du-robo"><span>🤖</span><small>Ich greife beide an!</small></div>`}</div>`,{leiste:"Passwort-Duell",fort:[d.r,paare.length]});
    if(fertig()){tfFertig(el,"Duell-Profi! 🏆");return}
    el.querySelectorAll(".du-karte").forEach(b=>b.onclick=()=>wahl(+b.dataset.i))};
  const wahl=i=>{if(warte)return;warte=true;const p=paar(d.r),z=p.map(x=>knackzeit(x)),stark=z[0][0]>=z[1][0]?0:1,karten=[...el.querySelectorAll(".du-karte")],fx=lpFx(el);
    karten[i].classList.add("gewaehlt");el.querySelector(".du-robo").classList.add("greift");
    karten.forEach((k,j)=>{const hp=k.querySelector(".du-hp i");hp.style.transitionDuration=(j===stark?2.2:.7)+"s";requestAnimationFrame(()=>hp.style.width=j===stark?"62%":"0%")});
    setTimeout(()=>{const s=karten[1-stark];s.classList.add("geknackt");s.querySelector(".du-schild").textContent="💥";s.querySelector(".du-zeit").textContent="Geknackt: "+z[1-stark][1];fx.popAn(s,"Geknackt!","#c23b2e",0,-40)},800);
    setTimeout(()=>{const s=karten[stark];s.classList.add("haelt");s.querySelector(".du-zeit").textContent="Hält: "+z[stark][1];el.querySelector(".du-robo small").textContent="Das schaffe ich nicht! 😵";
      if(i===stark){fx.jubel(s,"Richtig getippt!");agentSag("Genau! Länger und gemischter gewinnt.","gut")}else{ctx.fehler();agentSag("Das andere war stärker – schau auf die Länge!","oops")}},2300);
    setTimeout(()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)},4300)};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe immer das stärkere Passwort an.");return false};
  ctx.loesung=()=>{d.r=paare.length;zeichne()};
}}}

/* ===== 13. Passwort-Mixer: Zutaten in den Mixer – Wort, Zahl, Zeichen, GROSS – bis das Passwort „ewig“ hält ===== */
function pwMixer({titel,punkte=10,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.pw=d.pw||"";d.arten=d.arten||[];
  const WOERTER=["pinguin","banane","rakete","mond","pizza","drache","wolke","tiger"],ZEICHEN="!#?&%*+";
  const Z=[["wort","🍓","Wort","#ff9fb8"],["zahl","🫐","Zahl","#8fb8ff"],["zeichen","🍋","Zeichen","#ffe07a"],["gross","🥝","GROSS","#8fe0a8"]];
  el.innerHTML=laptop(`<div class="kb-feld mx"><div class="mx-zutaten">${Z.map(([id,i,t,f])=>`<button class="mx-z" data-id="${id}" style="--f:${f}"><span>${i}</span>${t}</button>`).join("")}</div>
    <div class="mx-mitte"><div class="mx-glas" id="mxg"><div class="mx-saft" id="mxs"></div><div class="mx-deckel"></div><div class="mx-etikett" id="mxe"></div></div><button class="mx-neu" id="mxn">↺ ausleeren</button></div>
    <div class="mx-anzeige"><div class="mx-stufen">${PW_STUFEN.map(([i,t],s)=>`<div class="mx-st" data-s="${s}"><b>${i}</b>${t}</div>`).join("")}</div><div class="mx-haken" id="mxh"></div></div></div>`,{leiste:"Passwort-Mixer"});
  const fx=lpFx(el),g=el.querySelector("#mxg");
  const zeige=()=>{const [sek,t]=knackzeit(d.pw),s=d.pw?pwStufe(sek):-1;
    el.querySelector("#mxe").innerHTML=d.pw?`<b>${esc(d.pw)}</b><small>${t}</small>`:"<small>leer</small>";
    el.querySelector("#mxs").style.height=Math.min(90,d.pw.length*5)+"%";
    el.querySelector("#mxs").style.background=`linear-gradient(${d.arten.map(a=>Z.find(z=>z[0]===a)[3]).concat(["#ffd6e3","#ffd6e3"]).slice(0,Math.max(2,d.arten.length)).join(",")})`;
    el.querySelectorAll(".mx-st").forEach(x=>x.classList.toggle("an",+x.dataset.s===s));
    el.querySelector("#mxh").innerHTML=Z.map(([id,i,t])=>`<span class="${d.arten.includes(id)?"ok":""}">${i} ${t}</span>`).join("");
    return s===3&&d.arten.length===4};
  const add=id=>{if(d.fertig)return;let p=d.pw;
    if(id==="wort")p+=lpZuf(WOERTER);else if(id==="zahl")p+=Math.floor(Math.random()*10);else if(id==="zeichen")p+=ZEICHEN[Math.floor(Math.random()*ZEICHEN.length)];
    else{const idx=[...p].map((c,i)=>/[a-zäöü]/.test(c)?i:-1).filter(i=>i>=0);if(!idx.length){fx.nein(g,"Erst ein Wort!");return}const i=lpZuf(idx);p=p.slice(0,i)+p[i].toUpperCase()+p.slice(i+1)}
    if(p.length>28){fx.nein(g,"Glas voll!");return}
    d.pw=p;if(!d.arten.includes(id))d.arten.push(id);ctx.speichern();
    const b=el.querySelector(`.mx-z[data-id="${id}"] span`),a=fx.rel(b),z=fx.rel(g),fl=document.createElement("b");fl.className="mx-flug";fl.textContent=b.textContent;fl.style.left=a.x+"px";fl.style.top=a.y+"px";fx.schirm.append(fl);
    fl.animate([{transform:"translate(-50%,-50%)"},{transform:`translate(calc(-50% + ${(z.x-a.x)/2}px),calc(-50% + ${z.y-a.y-90}px)) rotate(180deg)`,offset:.5},{transform:`translate(calc(-50% + ${z.x-a.x}px),calc(-50% + ${z.y-a.y-20}px)) scale(.4) rotate(360deg)`,opacity:.2}],{duration:600,easing:"ease-in"}).onfinish=()=>{fl.remove();g.classList.remove("mixt");void g.offsetWidth;g.classList.add("mixt");
      if(zeige()){d.fertig=true;ctx.speichern();fx.banner("Ewig sicher! 🥤");ctx.geschafft(punkte)}}};
  el.querySelectorAll(".mx-z").forEach(b=>b.onclick=()=>add(b.dataset.id));
  el.querySelector("#mxn").onclick=()=>{if(d.fertig)return;d.pw="";d.arten=[];ctx.speichern();zeige()};
  zeige();if(d.fertig)tfFertig(el,"Ewig sicher! 🥤");
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(punkte);return true}meldung(el,false,"Mix alle 4 Zutaten, bis das Passwort „ewig“ hält.");return false};
  ctx.loesung=()=>{d.pw="Pinguin7!rakeTe";d.arten=Z.map(z=>z[0]);d.fertig=true;zeige()};
}}}

/* ===== 14. Satz-Automat: Hebel ziehen → Walzen drehen → Ticket mit verrücktem Satz kommt raus → Passwort daraus eintippen ===== */
function satzAutomat({titel,punkte=15,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});
  const W=[["Wer?","#ff9fb8",["Der lila Pinguin","Oma Erna","Mein Hamster","Ein Roboter","Kapitän Keks"]],["Was tut er?","#ffbf7a",["isst","malt","zählt","versteckt","jongliert"]],
    ["Wie viele?","#ffe07a",["3","7","12","5","9"]],["Was?","#8fe0a8",["Pizzen","Bananen","Sterne","Socken","Kekse"]],["Wo?","#8fb8ff",["im Bus!","auf dem Mond!","unterm Bett!","im Zoo!","beim Zahnarzt!"]]];
  const H=44,RUNDEN=4;let dreht=false;
  const maschine=()=>`<div class="sa-masch${d.satz?" klein":""}"><div class="sa-schild"><div class="sa-lichter">${"<i></i>".repeat(16)}</div><b>SATZ-O-MAT</b></div>
    <div class="sa-walzen">${W.map(([t,f,w],i)=>`<div class="sa-w" style="--f:${f}"><small>${t}</small><div class="sa-fen"><i class="sa-linie"></i><div class="sa-band" id="sab${i}">${Array.from({length:RUNDEN},()=>w).flat().map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div>`).join("")}</div>
    <div class="sa-schlitz"><div class="sa-ticket" id="sat"></div></div>
    <button class="sa-hebel" id="sah" aria-label="Hebel ziehen"><i></i><b></b></button>${d.satz?"":`<div class="sa-zieh">Zieh mich! ⬇</div>`}</div>`;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld sa${d.satz?" fertig":""}">${maschine()}<div class="sa-rechts" id="sar"></div></div>`,{leiste:"Satz-O-Mat"});
    if(d.wahl)stelle(d.wahl,true);if(d.satz)login();el.querySelector("#sah").onclick=ziehen};
  const stelle=(wahl,sofort)=>W.forEach(([,,w],i)=>{const b=el.querySelector("#sab"+i);const ziel=((RUNDEN-1)*w.length+wahl[i]-1)*H;
    b.style.transition=sofort?"none":`transform ${1.2+i*.4}s cubic-bezier(.15,.85,.25,1.06)`;b.style.transform=`translateY(${-ziel}px)`;
    if(!sofort){b.parentNode.classList.add("dreht");setTimeout(()=>{b.parentNode.classList.remove("dreht");b.parentNode.classList.add("stopp");lpFx(el).hopp(b.closest(".sa-w"))},(1.2+i*.4)*1000-150)}});
  const login=()=>{const pw=pwAusSatz(d.satz),r=el.querySelector("#sar");
    r.innerHTML=`<div class="sa-zettel"><small>Dein Satz</small><b>${esc(d.satz)}</b></div>${lpFenster("Anmelden","🔑",`${pwInput("sai","Passwort")}<div class="st5-slots">${[...pw].map(()=>"<i></i>").join("")}</div><button class="btn" id="saok">Anmelden</button>`,{cls:"auf sa-fenster",farbe:"#2f6fd6"})}`;
    const inp=el.querySelector("#sai"),slots=[...el.querySelectorAll(".st5-slots i")],fx=lpFx(el);
    const pr=()=>{const v=inp.value;slots.forEach((s,i)=>{s.className=i<v.length?(v[i]===pw[i]?"ok":"no"):""});return v===pw};inp.oninput=pr;
    if(d.ok){inp.value=pw;pr();inp.disabled=true;el.querySelector("#saok").textContent="Angemeldet ✓";return}
    setTimeout(()=>inp.focus(),300);
    const los=()=>{if(pr()){d.ok=true;ctx.speichern();inp.disabled=true;el.querySelector("#saok").textContent="Angemeldet ✓";fx.banner("Jackpot! 🎰");ctx.geschafft(punkte)}
      else{ctx.fehler();fx.wackel(el.querySelector(".sa-fenster"));const i=[...inp.value].findIndex((c,k)=>c!==pw[k]);agentSag(i>=0?`Das ${i+1}. Zeichen stimmt nicht.`:"Da fehlt noch was!","oops")}};
    el.querySelector("#saok").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter")los()}};
  const ziehen=()=>{if(dreht||d.satz)return;dreht=true;const m=el.querySelector(".sa-masch"),fx=lpFx(el);
    el.querySelector("#sah").classList.add("zieht");el.querySelector(".sa-zieh")?.remove();m.classList.add("laeuft");
    W.forEach((_,i)=>{const b=el.querySelector("#sab"+i);b.style.transition="none";b.style.transform="translateY(0)"});void el.offsetWidth;
    const wahl=W.map(([,,w])=>Math.floor(Math.random()*w.length));setTimeout(()=>stelle(wahl),200);
    const dauer=200+(1.2+(W.length-1)*.4)*1000;
    setTimeout(()=>{m.classList.remove("laeuft");m.classList.add("jackpot");fx.banner("JACKPOT! 🎉");
      for(let k=0;k<10;k++)setTimeout(()=>{const r=fx.rel(m);fx.pop(r.x+(Math.random()-.5)*360,r.y+(Math.random()-.5)*120,lpZuf(["🪙","⭐","✨"]),"#f2a20c")},k*60);
      const satz=W.map(([,,w],i)=>w[wahl[i]]).join(" "),t=el.querySelector("#sat");t.textContent=satz;t.classList.add("raus");
      setTimeout(()=>{d.wahl=wahl;d.satz=satz;ctx.speichern();dreht=false;
        const fe=el.querySelector(".kb-feld");fe.classList.add("wechsel");setTimeout(zeichne,350)},1900)},dauer+100)};
  zeichne();
  ctx.pruefer=()=>{if(!d.ok&&d.satz&&el.querySelector("#sai")?.value===pwAusSatz(d.satz)){el.querySelector("#saok").click()}if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,d.satz?"Tippe das Passwort aus dem Satz.":"Zieh zuerst den Hebel!");return false};
  ctx.loesung=()=>{if(!d.satz){d.wahl=[0,0,0,0,0];d.satz=W.map(([,,w])=>w[0]).join(" ")}zeichne();el.querySelector("#sai").value=pwAusSatz(d.satz)};
}}}

/* ===== 15. Zwei-Faktor-Tür: Passwort + Code vom Handy. Der Hacker hat nur das Passwort – und kommt nicht rein. ===== */
function zweiFaktor({titel,punkte=15,merke,auftrag,pw="Mond7!Eis#Bahn",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;if(!d.code)d.code=String(100000+Math.floor(Math.random()*900000));
  const HIN=["Melde dich mit deinem Passwort an.","Dein Handy hat einen Code bekommen. Tipp ihn ein!","Oh nein! Der Roboter hat dein Passwort geklaut …","Geschafft!"];
  const zeichne=()=>{const s=d.s;
    const handy=`<div class="zf-handy${s===1||s===2?" summt":""}"><div class="zf-zeit">${LP_UHR()}</div>${s===1?`<div class="zf-push"><b>🔐 SchulCloud</b>Dein Code: <span>${d.code.slice(0,3)} ${d.code.slice(3)}</span></div>`
      :s===2?`<div class="zf-push warn"><b>🔐 SchulCloud</b>Jemand will sich anmelden! Code an ihn weitergeben?<div class="zf-wahl"><button id="zfja">Ja, Code zeigen</button><button id="zfnein">Nein!</button></div></div>`:s>=3?`<div class="zf-push ok"><b>🛡️ Geschützt</b>Anmeldung blockiert.</div>`:""}</div>`;
    const links=s===0?lpFenster("SchulCloud","☁️",`<label class="pw-lab">Benutzer</label><div class="pw-fest">pixel_kid</div><label class="pw-lab">Passwort</label>${pwInput("zfp")}<button class="btn" id="zfok">Weiter</button>`,{cls:"auf zf-fenster",farbe:"#2f6fd6"})
      :s===1?lpFenster("SchulCloud","☁️",`<div class="zf-schritt">✓ Passwort richtig</div><label class="pw-lab">Code vom Handy (6 Ziffern)</label>${pwInput("zfc","______")}<button class="btn" id="zfok">Anmelden</button>`,{cls:"auf zf-fenster",farbe:"#2f6fd6"})
      :`<div class="zf-dieb"><span class="zf-robo">🤖</span><div class="zf-blase">${s===2?`Ich hab das Passwort: <b>${esc(pw)}</b><br>Aber … welcher Code?? 🤔`:"Mist! Ohne Code komme ich nicht rein! 😵"}</div>${s>=3?'<div class="zf-stopp">🛑 Zugang verweigert</div>':""}</div>`;
    el.innerHTML=laptop(`<div class="kb-feld zf"><div class="pa-info">${HIN[s]}</div><div class="zf-reihe">${s===0?`<div class="st5-zettel zf-zettel">Mein Passwort:<br><b>${esc(pw)}</b></div>`:""}${links}${handy}</div></div>`,{leiste:"Zwei-Faktor",fort:[Math.min(s,3),3]});
    const fx=lpFx(el);
    if(s===0){const i=el.querySelector("#zfp");i.focus();const los=()=>{if(i.value===pw){d.s=1;ctx.speichern();zeichne();lpFx(el).banner("📳 Brrr!")}else{ctx.fehler();fx.nein(i,"Falsch!")}};el.querySelector("#zfok").onclick=los;i.onkeydown=e=>{if(e.key==="Enter")los()}}
    if(s===1){const i=el.querySelector("#zfc");i.focus();const los=()=>{if(i.value.replace(/\s/g,"")===d.code){fx.banner("Angemeldet! ✅");d.s=2;ctx.speichern();setTimeout(zeichne,1800)}else{ctx.fehler();fx.nein(i,"Code falsch!")}};el.querySelector("#zfok").onclick=los;i.onkeydown=e=>{if(e.key==="Enter")los()}}
    if(s===2){el.querySelector("#zfja").onclick=()=>{ctx.fehler();fx.nein(el.querySelector(".zf-push"),"Niemals!");agentSag("Den Code gibst du nie weiter – er ist dein zweiter Schlüssel!","oops")};
      el.querySelector("#zfnein").onclick=()=>{d.s=3;ctx.speichern();zeichne();lpFx(el).banner("Hacker ausgesperrt! 🛡️");ctx.geschafft(punkte)}}
    if(s>=3)fx.hopp(el.querySelector(".zf-stopp"))};
  zeichne();
  ctx.fertig=()=>!!(d.s>=3);ctx.pruefer=()=>{if(d.s>=3){ctx.geschafft(punkte);return true}meldung(el,false,"Mach zuerst alle Schritte an der Tür.");return false};
  ctx.loesung=()=>{d.s=3;zeichne()};
}}}

