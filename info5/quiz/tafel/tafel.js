/* ===== Klassen-Quiz: Tafel (Lehrkraft zeigt am Board, iPad gespiegelt) =====
   Ablauf: Quiz wählen → Raum mit Code + QR → Kinder treten mit Spitznamen bei → je Frage: Ankündigung, Frage, Auflösung, Rangliste → Siegerpodest.
   Die Tafel kennt die richtigen Antworten; die Datenbank bekommt die richtige Antwort erst beim Auflösen. */
const SETS=[];
function quizSet(s){SETS.push(s)}
const T={set:null,fragen:[],i:0,code:null,key:null,zeit:20,b:null,ende:0,poll:null,auf:false,raus:null,ansicht:"",tick:-1,warte:null};
const KIND_URL=new URL("../",location.href).href.replace(/\/$/,"/");
const KURZ_URL=KIND_URL.replace(/^https?:\/\//,"").replace(/\/$/,"");
const tafel=$q("#tafel");

/* ---------- Grundgerüst ---------- */
function himmelBauen(){
  const formen=Array.from({length:10},(_,k)=>{const s=30+(k*37)%60;return `<svg class="form" viewBox="0 0 40 40" width="${s}" height="${s}" style="left:${(k*61+7)%96}vw;animation-duration:${26+(k*7)%22}s;animation-delay:-${(k*5)%30}s;color:${QZ_FORM[k%4].c}" fill="${QZ_FORM[k%4].c}">${QZ_FORM[k%4].svg}</svg>`}).join("");
  const wolken=[[8,16,40],[30,10,55],[18,26,70],[44,6,85]].map(([t,w,d],k)=>`<div class="wolke" style="top:${t}vh;width:${w}vw;animation-duration:${d}s;animation-delay:-${k*17}s"></div>`).join("");
  $q("#himmel").innerHTML=`<div class="sonne"></div>${wolken}${formen}<div class="huegel h1"></div><div class="huegel h2"></div>`;
  $q("#logo").innerHTML=`<svg viewBox="0 0 40 40" width="34" height="34"><rect x="2" y="2" width="36" height="36" rx="10" fill="#f2643b" stroke="#1f2340" stroke-width="3"/><text x="20" y="30" text-anchor="middle" font-size="26" font-family="Lilita One,Fredoka,sans-serif" fill="#fff">?</text></svg>`;
}
function tonKnopf(){const b=$q("#knopfTon");b.innerHTML=(Ton.an?QZ_IC.ton:QZ_IC.stumm)+`<span>${Ton.an?"Musik an":"Musik aus"}</span>`}
$q("#knopfTon").onclick=()=>{Ton.wecken();Ton.setzen(!Ton.an);tonKnopf()};
$q("#knopfVoll").innerHTML=QZ_IC.voll+"<span>Vollbild</span>";
$q("#knopfVoll").onclick=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const e=d.documentElement;(e.requestFullscreen||e.webkitRequestFullscreen||(()=>{})).call(e)}};
if(!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen))$q("#knopfVoll").classList.add("versteckt");
function zeige(html,klasse=""){T.ansicht=klasse;tafel.className="ansicht-"+klasse;tafel.innerHTML=html;document.body.classList.toggle("nacht",klasse==="ende")}
function kopf(){const k=$q("#kopfCode");if(T.code){k.classList.remove("versteckt");k.innerHTML=`Code <b>${T.code.slice(0,3)} ${T.code.slice(3)}</b>`}else k.classList.add("versteckt");
  $q("#kopfTitel").textContent=T.set?T.set.titel:""}
function speichern(){if(!T.code){localStorage.removeItem("quiz-tafel");return}
  localStorage.setItem("quiz-tafel",JSON.stringify({code:T.code,key:T.key,i:T.i,zeit:T.zeit,set:T.set,zeitpunkt:Date.now()}))}

/* ---------- Eigene Quizze (nur auf diesem Gerät) ---------- */
const eigene=()=>{try{return JSON.parse(localStorage.getItem("quiz-eigene")||"[]")}catch(e){return[]}};
function eigeneSpeichern(l){localStorage.setItem("quiz-eigene",JSON.stringify(l))}
/* Textformat: erste Zeile Titel, dann je Zeile: Frage | Antwort* | Antwort | Antwort  (Stern = richtig) */
function textLesen(txt){const z=txt.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);if(!z.length)return{fehler:"Der Text ist leer."};
  let titel=z[0].includes("|")?"Eigenes Quiz":z.shift();const fragen=[],fehler=[];
  z.forEach((zeile,k)=>{const t=zeile.split("|").map(s=>s.trim()).filter(Boolean);if(t.length<3){fehler.push(`Zeile ${k+2}: Frage und mindestens zwei Antworten mit | trennen.`);return}
    const f=t.shift();if(t.length>4){fehler.push(`Zeile ${k+2}: höchstens vier Antworten.`);return}
    const r=t.findIndex(a=>a.endsWith("*"));if(r<0||t.filter(a=>a.endsWith("*")).length>1){fehler.push(`Zeile ${k+2}: genau eine Antwort mit * markieren.`);return}
    fragen.push({thema:titel,bild:"frage",f,a:t.map(a=>a.replace(/\*$/,"").trim()),r,mischen:true})});
  return{titel,fragen,fehler}}
function editorZeigen(vorlage){const alt=vorlage||{};
  const beispiel="Rom Wiederholung\nWer gründete Rom laut Sage? | Romulus* | Caesar | Nero | Asterix\nWie hieß der Versammlungsplatz in Rom? | Forum* | Arena | Markt\nRom liegt in Italien. | stimmt* | stimmt nicht";
  const d=document.createElement("div");d.className="t-schicht";d.innerHTML=`<div class="q-karte t-editor" role="dialog" aria-label="Eigenes Quiz">
    <div class="t-ed-kopf"><h2>Eigenes Quiz</h2><button class="q-pille" data-zu>${QZ_IC.zurueck}<span>Zurück</span></button></div>
    <p class="t-ed-hilfe">Erste Zeile: Titel. Dann eine Frage pro Zeile, Antworten mit <b>|</b> trennen, die richtige mit <b>*</b> markieren. Die Reihenfolge der Antworten wird gemischt.</p>
    <textarea spellcheck="false" placeholder="${qEsc(beispiel)}">${qEsc(alt.text||"")}</textarea>
    <div class="t-ed-fuss"><span class="t-ed-info"></span><button class="q-knopf" data-ok>Speichern</button></div></div>`;
  document.body.appendChild(d);const ta=d.querySelector("textarea"),info=d.querySelector(".t-ed-info");
  const pruef=()=>{const r=textLesen(ta.value);info.innerHTML=!ta.value.trim()?"Noch leer.":r.fehler&&r.fehler.length?`<span class="schlecht">${qEsc(r.fehler[0])}</span>`:`<b>${r.fragen.length}</b> Fragen erkannt.`;return r};
  ta.oninput=pruef;pruef();ta.focus();
  d.querySelector("[data-zu]").onclick=()=>d.remove();
  d.querySelector("[data-ok]").onclick=()=>{const r=pruef();if(!r.fragen||!r.fragen.length||r.fehler.length)return;
    const l=eigene().filter(x=>x.id!==alt.id);l.unshift({id:alt.id||"eigen-"+Date.now(),titel:r.titel,text:ta.value});eigeneSpeichern(l);d.remove();auswahl()}}

/* ---------- 1. Auswahl ---------- */
function setAusEigen(e){const r=textLesen(e.text);return{id:e.id,titel:r.titel,fach:"Eigenes Quiz",bild:"frage",zeit:20,fragen:r.fragen,eigen:true}}
function auswahl(){T.code=null;T.key=null;T.set=null;clearInterval(T.poll);Ton.musik(null);kopf();
  let alt=null;try{alt=JSON.parse(localStorage.getItem("quiz-tafel")||"null")}catch(e){}
  if(alt&&Date.now()-alt.zeitpunkt>6*3600e3)alt=null;
  const alle=[...SETS,...eigene().map(setAusEigen)];
  const karte=(s,k)=>`<button class="t-set" data-k="${k}" style="animation-delay:${k*60}ms">
      <div class="q-fenster${Q_NACHT.has(s.bild)?" nacht":""}">${qBild(s.bild)}</div>
      <div class="t-set-text"><span class="q-plakette">${qEsc(s.fach)}</span><h3>${qEsc(s.titel)}</h3><span class="t-set-n">${s.fragen.length} Fragen</span></div>
      ${s.eigen?`<span class="t-set-edit" data-edit="${k}" role="button" aria-label="Bearbeiten">${QZ_IC.stift}</span>`:""}</button>`;
  zeige(`<section class="t-start">
    <div class="t-start-buehne q-karte"><div><p class="q-eyebrow">Für die ganze Klasse</p><h1>Welches Quiz spielen wir?</h1>
      <p class="t-unter">Die Kinder spielen auf ihrem iPad mit: QR-Code scannen, Spitznamen ausdenken, los. Keine Anmeldung, keine echten Namen.</p></div>
      <div class="t-zeitwahl"><span>${QZ_IC.uhr} Zeit pro Frage</span><div class="t-seg">${[10,20,30,45].map(z=>`<button data-z="${z}" class="${z===T.zeit?"an":""}">${z} s</button>`).join("")}</div></div></div>
    ${alt?`<div class="t-weiter q-karte"><span>Ein Quiz läuft noch: <b>${qEsc(alt.set.titel)}</b>, Code ${alt.code.slice(0,3)} ${alt.code.slice(3)}, bei Frage ${alt.i+1}.</span><button class="q-knopf" id="fortsetzen">Fortsetzen</button><button class="q-pille" id="verwerfen">Neu anfangen</button></div>`:""}
    <div class="t-sets">${alle.map(karte).join("")}
      <button class="t-set t-neu" id="neuQuiz"><div class="t-neu-plus">${QZ_IC.stift}</div><div class="t-set-text"><h3>Eigenes Quiz</h3><span class="t-set-n">Fragen eintippen oder einfügen</span></div></button></div>
  </section>`,"auswahl");
  tafel.querySelectorAll(".t-seg button").forEach(b=>b.onclick=()=>{T.zeit=+b.dataset.z;tafel.querySelectorAll(".t-seg button").forEach(x=>x.classList.toggle("an",x===b))});
  tafel.querySelectorAll(".t-set[data-k]").forEach(b=>b.onclick=e=>{const ed=e.target.closest("[data-edit]");const s=alle[+b.dataset.k];
    if(ed){editorZeigen(eigene().find(x=>x.id===s.id));return}starten(s)});
  $q("#neuQuiz").onclick=()=>editorZeigen();
  if(alt){$q("#fortsetzen").onclick=()=>fortsetzen(alt);$q("#verwerfen").onclick=()=>{localStorage.removeItem("quiz-tafel");auswahl()}}
}
function fragenVorbereiten(s){return s.fragen.map(q=>{if(!q.mischen)return q;const idx=q.a.map((_,k)=>k).sort(()=>Math.random()-.5);
  return{...q,a:idx.map(k=>q.a[k]),r:idx.indexOf(q.r)}})}
async function starten(s){Ton.wecken();Ton.plopp();
  zeige(`<div class="t-laden"><div class="t-spinner"></div><p>Raum wird vorbereitet …</p></div>`,"laden");
  try{const r=await qzRpc("quiz_neu",{p_titel:s.titel,p_n:s.fragen.length});
    T.set={...s,fragen:fragenVorbereiten(s)};T.fragen=T.set.fragen;T.code=r.code;T.key=r.schluessel;T.i=0;speichern();kopf();lobby()}
  catch(e){fehler("Der Raum konnte nicht angelegt werden. Ist das Internet da?",()=>auswahl())}}
function fortsetzen(a){T.set=a.set;T.fragen=a.set.fragen;T.code=a.code;T.key=a.key;T.i=a.i;T.zeit=a.zeit||20;kopf();
  qzRpc("quiz_board",{p_code:T.code,p_key:T.key}).then(b=>{if(b.fehlt){localStorage.removeItem("quiz-tafel");auswahl();return}T.b=b;
    if(b.phase==="warten")lobby();else if(b.phase==="ende")ende();else if(b.phase==="intro"||b.phase==="frage")ankuendigen();else rangliste(true)}).catch(()=>fehler("Keine Verbindung.",()=>auswahl()))}
function fehler(t,zurueck){zeige(`<div class="t-laden q-karte t-fehler"><h2>Hoppla</h2><p>${qEsc(t)}</p><button class="q-knopf" id="fz">Zurück</button></div>`,"laden");$q("#fz").onclick=zurueck}

/* ---------- Abfrage der Datenbank ---------- */
function pollStarten(){clearInterval(T.poll);T.poll=setInterval(abfragen,1000);abfragen()}
let laeuft=false;
async function abfragen(){if(laeuft||!T.code)return;laeuft=true;
  try{const b=await qzRpc("quiz_board",{p_code:T.code,p_key:T.key});if(!b.fehlt){T.b=b;aktualisieren()}}catch(e){}finally{laeuft=false}}
function aktualisieren(){if(T.ansicht==="lobby")lobbyListe();if(T.ansicht==="frage")frageStand()}

/* ---------- 2. Lobby mit QR-Code ---------- */
function qrSvg(text){const q=qrcode(0,"M");q.addData(text);q.make();const n=q.getModuleCount();let p="";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitspielen"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${p}" fill="#1f2340"/></svg>`}
function lobby(){const url=KIND_URL+"?c="+T.code;
  zeige(`<section class="t-lobby">
    <div class="t-qr q-karte"><p class="q-eyebrow">Mitspielen</p><h2>Scanne den Code mit der Kamera</h2>
      <div class="t-qr-bild">${qrSvg(url)}</div>
      <p class="t-qr-oder">oder öffne <b>${qEsc(KURZ_URL)}</b></p>
      <div class="t-code"><span>Code</span><b>${T.code.slice(0,3)}</b><b>${T.code.slice(3)}</b></div></div>
    <div class="t-warte q-karte"><div class="t-warte-kopf"><h2>Wer spielt mit?</h2><span class="q-pille">${QZ_IC.person}<b id="anz">0</b></span></div>
      <div class="t-spieler" id="spieler"></div>
      <div class="t-warte-fuss"><span class="t-tipp">Tippe auf einen Spitznamen, um ihn zu entfernen.</span><button class="q-knopf gross" id="los" disabled>Los geht's ${QZ_IC.pfeil}</button></div></div>
  </section>`,"lobby");
  T.bekannt=new Set();lobbyListe();pollStarten();Ton.musik("warten");
  $q("#los").onclick=()=>{T.i=0;ankuendigen()}}
function lobbyListe(){const l=(T.b&&T.b.spieler)||[],box=$q("#spieler");if(!box)return;
  $q("#anz").textContent=l.length;$q("#los").disabled=!l.length;
  if(!l.length){box.innerHTML=`<div class="t-leer"><div class="t-leer-fig">${qFigur("Eule",120)}</div><p>Warte auf die ersten Mitspieler <span class="t-punkte"><i></i><i></i><i></i></span></p></div>`;T.bekannt=new Set();return}
  const ids=new Set(l.map(s=>s.id));let neu=false;
  box.querySelectorAll(".t-leer").forEach(e=>e.remove());
  box.querySelectorAll(".t-chip").forEach(c=>{if(!ids.has(c.dataset.id))c.remove()});
  l.slice().reverse().forEach(s=>{if(box.querySelector(`[data-id="${s.id}"]`))return;neu=true;
    const c=document.createElement("button");c.className="t-chip";c.dataset.id=s.id;c.innerHTML=`${qFigur(s.figur,44)}<span>${qEsc(s.name)}</span>`;
    c.onclick=()=>{if(c.classList.contains("weg")){qzRpc("quiz_raus",{p_code:T.code,p_key:T.key,p_id:s.id}).then(b=>{T.b=b;lobbyListe()});c.remove()}
      else{box.querySelectorAll(".weg").forEach(x=>{x.classList.remove("weg");x.querySelector("em")?.remove()});c.classList.add("weg");c.insertAdjacentHTML("beforeend",`<em>${QZ_IC.muell} Entfernen?</em>`);setTimeout(()=>{c.classList.remove("weg");c.querySelector("em")?.remove()},4000)}};
    box.appendChild(c)});
  if(neu&&T.bekannt.size)Ton.plopp();T.bekannt=ids}

/* ---------- 3. Ankündigung: Frage lesen ---------- */
const nurFrage=q=>({f:q.f,a:q.a,thema:q.thema||""});
async function ankuendigen(){const q=T.fragen[T.i];T.auf=false;speichern();Ton.musik(null);Ton.swoosh();
  zeige(`<section class="t-intro">
    <div class="t-intro-zeile"><span class="q-plakette">${qEsc(q.thema||T.set.titel)}</span><span class="t-nr">Frage ${T.i+1} von ${T.fragen.length}</span></div>
    <div class="q-fenster t-intro-bild${Q_NACHT.has(q.bild)?" nacht":""}">${qBild(q.bild)}</div>
    <h1 class="t-intro-frage">${qEsc(q.f)}</h1>
    <div class="t-ladebalken"><i></i></div></section>`,"intro");
  qzRpc("quiz_steuer",{p_code:T.code,p_key:T.key,p_phase:"intro",p_nr:T.i,p_frage:nurFrage(q),p_dauer:null}).catch(()=>{});
  clearTimeout(T.warte);T.warte=setTimeout(frage,4200)}

/* ---------- 4. Frage ---------- */
const ringLaenge=2*Math.PI*44;
async function frage(){const q=T.fragen[T.i],zeit=q.zeit||T.zeit;T.auf=false;T.tick=-1;
  zeige(`<section class="t-frage">
    <h1 class="t-frage-text q-karte">${qEsc(q.f)}</h1>
    <div class="t-mitte">
      <div class="t-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="bg"/><circle cx="50" cy="50" r="44" class="vg" id="ring" stroke-dasharray="${ringLaenge}" stroke-dashoffset="0"/></svg><b id="sek">${zeit}</b></div>
      <div class="q-fenster t-bild${Q_NACHT.has(q.bild)?" nacht":""}" id="mitteBild">${qBild(q.bild)}</div>
      <div class="t-zaehler"><b id="antZ">0</b><span>Antworten</span><button class="q-pille" id="aufl">Auflösen</button></div>
    </div>
    <div class="t-antworten n${q.a.length}" id="antw">${q.a.map((a,k)=>`<div class="q-antw" style="background:${QZ_FORM[k].c};animation:q-rein .45s ${k*.09}s both">${qForm(k,54)}<span class="txt">${qEsc(a)}</span><span class="marke">${QZ_IC.haken}</span></div>`).join("")}</div>
  </section>`,"frage");
  $q("#aufl").onclick=aufloesen;
  T.ende=performance.now()+zeit*1000;Ton.musik("frage");
  try{const b=await qzRpc("quiz_steuer",{p_code:T.code,p_key:T.key,p_phase:"frage",p_nr:T.i,p_frage:nurFrage(q),p_dauer:zeit});T.b=b;
    if(b.rest_ms!=null)T.ende=performance.now()+b.rest_ms}catch(e){}
  pollStarten();requestAnimationFrame(uhr)}
function uhr(){if(T.ansicht!=="frage"||T.auf)return;const q=T.fragen[T.i],zeit=(q.zeit||T.zeit)*1000,rest=Math.max(0,T.ende-performance.now());
  const r=$q("#ring");if(r){r.style.strokeDashoffset=ringLaenge*(1-rest/zeit);r.classList.toggle("knapp",rest<5500)}
  const s=Math.ceil(rest/1000);if($q("#sek"))$q("#sek").textContent=s;
  if(s!==T.tick){T.tick=s;if(s<=5&&s>0)Ton.tick(s<=3)}
  if(rest<=0){aufloesen();return}requestAnimationFrame(uhr)}
function frageStand(){if(!T.b||T.auf)return;const n=T.b.antworten||0,m=(T.b.spieler||[]).length;
  const z=$q("#antZ");if(z&&z.textContent!==String(n)){z.textContent=n;z.parentElement.classList.remove("hops");void z.offsetWidth;z.parentElement.classList.add("hops")}
  if(m>0&&n>=m&&T.b.phase==="frage")setTimeout(()=>{if(!T.auf&&T.ansicht==="frage")aufloesen()},500)}

/* ---------- 5. Auflösung ---------- */
async function aufloesen(){if(T.auf)return;T.auf=true;const q=T.fragen[T.i];Ton.musik(null);Ton.gong();
  let b=T.b;try{b=await qzRpc("quiz_aufloesen",{p_code:T.code,p_key:T.key,p_richtig:q.r});T.b=b}catch(e){}
  clearInterval(T.poll);
  const v=(b&&b.verteilung)||{},sum=q.a.reduce((s,_,k)=>s+(+v[k]||0),0),max=Math.max(1,...q.a.map((_,k)=>+v[k]||0)),ok=+v[q.r]||0;
  tafel.querySelectorAll(".q-antw").forEach((el,k)=>{el.style.animation="none";el.classList.add(k===q.r?"ok":"no")});
  const mitte=$q(".t-mitte");
  mitte.innerHTML=`<div class="t-ergebnis q-karte"><span class="t-erg-zahl">${ok}</span><span>von ${(b&&b.spieler||[]).length} richtig</span></div>
    <div class="t-balken q-karte">${q.a.map((a,k)=>`<div class="t-balk ${k===q.r?"ok":""}"><b>${+v[k]||0}</b><i style="background:${QZ_FORM[k].c};--h:${(+v[k]||0)/max}"></i>${qForm(k,34,true)}</div>`).join("")}</div>
    <div class="t-zaehler"><button class="q-knopf gross" id="weiter">Weiter ${QZ_IC.pfeil}</button></div>`;
  setTimeout(()=>Ton.richtig(),500);
  $q("#weiter").onclick=()=>rangliste();speichern()}

/* ---------- 6. Rangliste ---------- */
async function rangliste(nurAnzeigen){Ton.musik(null);
  if(!nurAnzeigen)qzRpc("quiz_steuer",{p_code:T.code,p_key:T.key,p_phase:"rangliste",p_nr:T.i,p_frage:null,p_dauer:null}).then(b=>{T.b=b}).catch(()=>{});
  const l=((T.b&&T.b.spieler)||[]).slice(),letzte=T.i>=T.fragen.length-1;
  const vorher=l.map(s=>({...s,alt:s.punkte-s.letzte})).sort((a,b)=>b.alt-a.alt);
  const top=l.slice(0,6),hoeheVar=`calc((100% - 5*var(--lueck))/6)`;
  const altPlatz=id=>vorher.findIndex(s=>s.id===id);
  zeige(`<section class="t-rang">
    <div class="t-rang-kopf"><div><p class="q-eyebrow">Nach Frage ${T.i+1} von ${T.fragen.length}</p><h1>Rangliste</h1></div>
      <button class="q-knopf gross" id="naechste">${letzte?"Zum Siegerpodest":"Nächste Frage"} ${QZ_IC.pfeil}</button></div>
    <div class="t-rang-liste" id="rl">${top.map((s,k)=>{const a=Math.min(altPlatz(s.id),6);
      return `<div class="t-zeile ${k===0?"erster":""}" data-neu="${k}" style="--p:${a};animation-delay:${k*70}ms"><span class="t-platz">${k+1}</span>${qFigur(s.figur,48)}<span class="t-name">${qEsc(s.name)}</span>
      ${s.serie>=2?`<span class="t-serie">${QZ_IC.blitz}${s.serie} in Folge</span>`:""}${s.letzte?`<span class="t-plus">+${s.letzte}</span>`:""}<b class="t-pkt" data-von="${s.punkte-s.letzte}" data-bis="${s.punkte}">${s.punkte-s.letzte}</b></div>`}).join("")}
      ${!top.length?`<p class="t-leer-rang">Noch niemand dabei.</p>`:""}</div>
  </section>`,"rang");
  setTimeout(()=>{tafel.querySelectorAll(".t-zeile").forEach(z=>z.style.setProperty("--p",z.dataset.neu));zaehlen()},900);
  $q("#naechste").onclick=()=>{if(letzte)ende();else{T.i++;ankuendigen()}}}
function zaehlen(){const els=tafel.querySelectorAll(".t-pkt"),t0=performance.now();
  const f=t=>{const p=Math.min(1,(t-t0)/900);els.forEach(e=>{const v=+e.dataset.von,b=+e.dataset.bis;e.textContent=Math.round(v+(b-v)*(1-Math.pow(1-p,3)))});if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- 7. Siegerpodest ---------- */
async function ende(){clearInterval(T.poll);
  try{T.b=await qzRpc("quiz_steuer",{p_code:T.code,p_key:T.key,p_phase:"ende",p_nr:T.i,p_frage:null,p_dauer:null})}catch(e){}
  const l=(T.b&&T.b.spieler)||[],top=l.slice(0,3),rest=l.slice(3,12);
  const stufe=(s,p)=>s?`<div class="t-stufe p${p}"><div class="t-sieger" style="animation-delay:${[2.6,1.6,.8][p-1]}s">${p===1?`<span class="t-krone">${QZ_IC.krone}</span>`:""}${qFigur(s.figur,p===1?118:92)}<b>${qEsc(s.name)}</b><span>${s.punkte} Punkte</span></div><div class="t-sockel" style="animation-delay:${[2.2,1.2,.4][p-1]}s"><span>${p}</span></div></div>`:`<div class="t-stufe p${p} leer"></div>`;
  zeige(`<section class="t-ende">
    <h1 class="t-ende-titel">Geschafft!</h1>
    <div class="t-podest">${stufe(top[1],2)}${stufe(top[0],1)}${stufe(top[2],3)}</div>
    ${rest.length?`<div class="t-rest">${rest.map((s,k)=>`<span class="q-pille">${k+4}. ${qEsc(s.name)} <b>${s.punkte}</b></span>`).join("")}</div>`:""}
    <div class="t-ende-fuss"><button class="q-knopf hell" id="neues">${QZ_IC.zurueck} Anderes Quiz</button></div>
  </section>`,"ende");
  Ton.wirbel(2.4);setTimeout(()=>{Ton.fanfare();konfetti();setTimeout(()=>Ton.musik("ende"),1400)},2600);
  localStorage.removeItem("quiz-tafel");
  $q("#neues").onclick=()=>{konfettiStopp();auswahl()}}

/* ---------- Konfetti ---------- */
let kfRaf=0;
function konfetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const cv=$q("#q-konfetti"),cx=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
  const cs=["#f2643b","#2f6fd6","#8a5bd6","#19b48f","#ffc531","#fff"],t=Array.from({length:160},()=>({x:Math.random()*cv.width,y:-Math.random()*cv.height,vx:Math.random()*2-1,vy:2+Math.random()*3,r:Math.random()*6,vr:Math.random()*.2-.1,w:8+Math.random()*8,h:6+Math.random()*6,c:cs[Math.floor(Math.random()*cs.length)]}));
  const ende=performance.now()+9000;cancelAnimationFrame(kfRaf);
  const step=now=>{cx.clearRect(0,0,cv.width,cv.height);t.forEach(p=>{p.x+=p.vx+Math.sin(p.y/40);p.y+=p.vy;p.r+=p.vr;if(p.y>cv.height+20&&now<ende){p.y=-20;p.x=Math.random()*cv.width}
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w*Math.abs(Math.cos(p.r)),p.h);cx.restore()});
    if(now<ende+4000)kfRaf=requestAnimationFrame(step);else cx.clearRect(0,0,cv.width,cv.height)};kfRaf=requestAnimationFrame(step)}
function konfettiStopp(){cancelAnimationFrame(kfRaf);const cv=$q("#q-konfetti");cv.getContext("2d").clearRect(0,0,cv.width,cv.height)}

/* ---------- Tastatur: Leertaste/Pfeil = weiter ---------- */
document.addEventListener("keydown",e=>{if(e.target.closest("textarea,input"))return;if(e.key===" "||e.key==="ArrowRight"||e.key==="Enter"){
  const b=$q("#los:not(:disabled)")||$q("#weiter")||$q("#naechste");if(b){e.preventDefault();b.click()}}});

/* ---------- Start: alle Fragen-Dateien laden ---------- */
himmelBauen();tonKnopf();
(function laden(){const s=document.createElement("script");s.src="../fragen/liste.js";s.onload=()=>{let offen=QUIZ_DATEIEN.length;
  if(!offen)auswahl();QUIZ_DATEIEN.forEach(n=>{const x=document.createElement("script");x.src=`../fragen/${n}.js`;x.onload=x.onerror=()=>{if(--offen===0){
    SETS.sort((a,b)=>QUIZ_DATEIEN.indexOf(a.id)-QUIZ_DATEIEN.indexOf(b.id));auswahl()}};document.body.appendChild(x)})};document.body.appendChild(s)})();
