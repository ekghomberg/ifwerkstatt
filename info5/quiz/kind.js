/* ===== Klassen-Quiz: Seite für die Kinder (iPad/Handy) =====
   QR-Code öffnet …/quiz/?c=CODE. Spitzname + Figur wählen, dann zeigt die Seite immer, was gerade an der Tafel passiert. */
const K={code:null,id:null,name:"",figur:QZ_FIGUREN[Math.floor(Math.random()*QZ_FIGUREN.length)],s:null,schl:"",ende:0,dauer:20,lokal:null,poll:null,fehlerZ:0};
const box=$q("#kind");
const url=new URL(location.href);
const ADJ=["Flinker","Schlauer","Wilder","Mutiger","Cooler","Schneller","Leiser","Starker","Kluger","Fixer"];
const SPITZ={Fuchs:"Fuchs",Panda:"Panda",Löwe:"Löwe",Tiger:"Tiger",Pinguin:"Pinguin",Eule:"Uhu",Hai:"Hai",Delfin:"Delfin",Adler:"Adler",Wolf:"Wolf",Drache:"Drache",Dino:"Dino",Krake:"Krake",Otter:"Otter",Zebra:"Zebra",Igel:"Igel"};
function gespeichert(){try{return JSON.parse(localStorage.getItem("quiz-ich")||"null")}catch(e){return null}}

/* ---------- Beitreten ---------- */
function beitreten(meldung){clearInterval(K.poll);K.s=null;K.schl="";
  const codeFest=/^\d{6}$/.test(K.code||"");
  box.className="k-start";
  box.innerHTML=`<section class="k-karte q-karte">
    <div class="k-kopf"><p class="q-eyebrow">Klassen-Quiz</p><h1>Mach mit!</h1></div>
    ${meldung?`<p class="k-meldung">${qEsc(meldung)}</p>`:""}
    <label class="k-feld"><span>Quiz-Code</span>
      ${codeFest?`<div class="k-code-fest"><b>${K.code.slice(0,3)} ${K.code.slice(3)}</b><button class="q-pille" id="codeAendern">ändern</button></div>`
        :`<input id="code" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="123 456" value="${qEsc(K.code||"")}">`}</label>
    <label class="k-feld"><span>Dein Spitzname</span>
      <div class="k-name"><input id="name" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="z. B. Blitz" value="${qEsc(K.name)}"><button class="q-pille" id="wuerfeln" type="button">Vorschlag</button></div>
      <small>Denk dir einen Spitznamen aus. Dein echter Name ist nicht nötig.</small></label>
    <div class="k-feld"><span>Deine Figur</span><div class="k-figuren" id="figuren">${QZ_FIGUREN.map(f=>`<button type="button" data-f="${f}" class="${f===K.figur?"an":""}" aria-label="${f}">${qFigur(f,52)}</button>`).join("")}</div></div>
    <button class="q-knopf gross k-los" id="los">Mitspielen</button>
  </section>`;
  const n=$q("#name");
  $q("#figuren").onclick=e=>{const b=e.target.closest("button");if(!b)return;K.figur=b.dataset.f;$q("#figuren").querySelectorAll("button").forEach(x=>x.classList.toggle("an",x===b))};
  $q("#wuerfeln").onclick=()=>{n.value=ADJ[Math.floor(Math.random()*ADJ.length)]+" "+SPITZ[K.figur];n.focus()};
  if(codeFest)$q("#codeAendern").onclick=()=>{K.code="";K.name=n.value;beitreten()};
  $q("#los").onclick=los;
  n.addEventListener("keydown",e=>{if(e.key==="Enter")los()});
  if(!codeFest)$q("#code").focus();
}
async function los(){const c=(K.code&&/^\d{6}$/.test(K.code))?K.code:($q("#code")?.value||"").replace(/\D/g,"");
  const name=$q("#name").value.trim().replace(/\s+/g," ");K.name=name;
  const fehl=t=>{let m=box.querySelector(".k-meldung");if(!m){m=document.createElement("p");m.className="k-meldung";box.querySelector(".k-kopf").after(m)}m.textContent=t;m.classList.remove("wackel");void m.offsetWidth;m.classList.add("wackel")};
  if(!/^\d{6}$/.test(c))return fehl("Der Code hat sechs Ziffern. Er steht an der Tafel.");
  if(name.length<2)return fehl("Dein Spitzname braucht mindestens zwei Zeichen.");
  if(!qzNameOk(name))return fehl("Bitte nimm einen netten Spitznamen.");
  const b=$q("#los");b.disabled=true;b.textContent="Einen Moment …";
  try{const r=await qzRpc("quiz_beitreten",{p_code:c,p_name:name,p_figur:K.figur});
    if(r.fehler){b.disabled=false;b.textContent="Mitspielen";
      return fehl({kein_raum:"Diesen Code gibt es nicht. Schau noch mal an die Tafel.",vorbei:"Dieses Quiz ist schon vorbei.",laenge:"Der Spitzname muss 2 bis 16 Zeichen haben.",vergeben:"Diesen Spitznamen hat schon jemand. Nimm einen anderen.",voll:"Das Quiz ist voll."}[r.fehler]||"Das hat nicht geklappt.")}
    K.code=c;K.id=r.id;K.name=r.name;localStorage.setItem("quiz-ich",JSON.stringify({code:c,id:r.id,name:r.name,figur:K.figur}));
    history.replaceState(null,"",location.pathname+"?c="+c);spielen()}
  catch(e){b.disabled=false;b.textContent="Mitspielen";fehl("Keine Verbindung. Ist das WLAN an?")}}

/* ---------- Mitspielen: Stand abfragen ---------- */
function spielen(){clearInterval(K.poll);K.poll=setInterval(abfragen,1000);abfragen();requestAnimationFrame(uhr)}
let unterwegs=false;
async function abfragen(){if(unterwegs)return;unterwegs=true;
  try{const s=await qzRpc("quiz_status",{p_code:K.code,p_id:K.id});K.fehlerZ=0;document.body.classList.remove("k-offline");
    if(s.fehlt){localStorage.removeItem("quiz-ich");K.id=null;beitreten("Dieses Quiz gibt es nicht mehr. Gib den neuen Code ein.");return}
    if(s.raus){localStorage.removeItem("quiz-ich");K.id=null;K.name="";beitreten("Die Lehrkraft hat deinen Spitznamen entfernt. Bitte wähle einen anderen.");return}
    K.s=s;if(s.rest_ms!=null){const neu=performance.now()+s.rest_ms;if(!K.ende||Math.abs(neu-K.ende)>600||s.frage_nr!==K.endeNr){K.ende=neu;K.endeNr=s.frage_nr}}K.dauer=s.dauer;
    zeichnen()}
  catch(e){if(++K.fehlerZ>2)document.body.classList.add("k-offline")}
  finally{unterwegs=false}}
function kopfzeile(s){return `<header class="k-leiste"><span class="k-ich">${qFigur(s.figur||K.figur,40)}<b>${qEsc(s.name)}</b></span><span class="q-pille"><b>${s.punkte}</b> Punkte</span></header>`}
function zeichnen(){const s=K.s;if(!s)return;
  if(K.lokal&&K.lokal.nr!==s.frage_nr)K.lokal=null;
  const wahl=s.wahl!=null?s.wahl:(K.lokal&&K.lokal.nr===s.frage_nr?K.lokal.k:null);
  const schl=[s.phase,s.frage_nr,wahl,s.punkte,s.platz,s.anzahl].join("|");if(schl===K.schl)return;K.schl=schl;
  const f=s.frage||{};let inhalt="";
  if(s.phase==="warten"){
    inhalt=`<div class="k-mitte"><div class="k-fig-gross">${qFigur(s.figur||K.figur,150)}</div><h1>Du bist dabei!</h1><p>Schau nach vorne an die Tafel. Gleich geht's los.</p><p class="k-klein">${s.anzahl} ${s.anzahl===1?"Kind ist":"Kinder sind"} schon da.</p></div>`}
  else if(s.phase==="intro"){
    inhalt=`<div class="k-mitte"><span class="q-plakette">Frage ${s.frage_nr+1} von ${s.n_fragen}</span><h1 class="k-frage-gross">${qEsc(f.f)}</h1><p>Lies die Frage. Gleich kommen die Antworten.</p><div class="k-lade"><i></i></div></div>`}
  else if(s.phase==="frage"&&wahl==null){
    inhalt=`<div class="k-frage"><p class="k-frage-text">${qEsc(f.f)}</p><div class="k-zeit"><i id="zeitbalken"></i></div>
      <div class="k-antworten n${(f.a||[]).length}">${(f.a||[]).map((a,k)=>`<button class="q-antw" data-k="${k}" style="background:${QZ_FORM[k].c};animation:q-rein .35s ${k*.06}s both">${qForm(k,44)}<span class="txt">${qEsc(a)}</span></button>`).join("")}</div></div>`}
  else if(s.phase==="frage"){
    inhalt=`<div class="k-mitte"><div class="k-gewaehlt q-antw" style="background:${QZ_FORM[wahl].c}">${qForm(wahl,44)}<span class="txt">${qEsc((f.a||[])[wahl])}</span></div><h1>Antwort ist drin!</h1><p>Warte auf die anderen <span class="k-punkte"><i></i><i></i><i></i></span></p><div class="k-zeit klein"><i id="zeitbalken"></i></div></div>`}
  else if(s.phase==="aufloesung"||s.phase==="rangliste"){
    const r=s.richtig,ok=s.ok,ohne=wahl==null;
    inhalt=`<div class="k-mitte k-erg ${ok?"gut":"schlecht"}"><div class="k-erg-symbol">${ok?QZ_IC.haken:QZ_IC.kreuz}</div>
      <h1>${ok?"Richtig!":ohne?"Zu spät":"Leider falsch"}</h1>
      ${ok?`<p class="k-plus">+${s.letzte} Punkte</p>${s.serie>=2?`<p class="k-serie">${QZ_IC.blitz} ${s.serie} richtig hintereinander</p>`:""}`
        :`<p>Richtig war:</p><div class="k-gewaehlt q-antw klein" style="background:${QZ_FORM[r]?.c||"#888"}">${r!=null?qForm(r,34):""}<span class="txt">${qEsc((f.a||[])[r])}</span></div>`}
      <p class="k-platz">Platz <b>${s.platz}</b> von ${s.anzahl}</p></div>`}
  else if(s.phase==="ende"){
    inhalt=`<div class="k-mitte k-ende"><p class="q-eyebrow">Quiz vorbei</p><div class="k-fig-gross">${s.platz===1?`<span class="k-krone">${QZ_IC.krone}</span>`:""}${qFigur(s.figur||K.figur,150)}</div>
      <h1>Platz ${s.platz} von ${s.anzahl}</h1><p class="k-plus">${s.punkte} Punkte</p><p>Danke fürs Mitspielen, ${qEsc(s.name)}!</p></div>`;
    clearInterval(K.poll);K.poll=setInterval(abfragen,5000)}
  box.className="k-spiel k-"+s.phase;box.innerHTML=kopfzeile(s)+inhalt;
  box.querySelectorAll(".k-antworten .q-antw").forEach(b=>b.onclick=()=>antworten(+b.dataset.k));
  if(s.phase==="aufloesung"&&navigator.vibrate)try{navigator.vibrate(s.ok?[60,40,60]:200)}catch(e){}}
async function antworten(k){const s=K.s;if(!s||s.phase!=="frage")return;K.lokal={nr:s.frage_nr,k};K.schl="";zeichnen();
  try{const r=await qzRpc("quiz_antworten",{p_code:K.code,p_id:K.id,p_nr:s.frage_nr,p_wahl:k});
    if(!r.ok){K.lokal=null;K.schl="";if(r.grund==="zu_spaet"){abfragen()}}}
  catch(e){setTimeout(()=>antworten(k),800)}}
function uhr(){const b=$q("#zeitbalken");if(b&&K.s&&K.s.phase==="frage"){const rest=Math.max(0,K.ende-performance.now());b.style.width=(100*rest/(K.dauer*1000))+"%";b.classList.toggle("knapp",rest<5000)}
  requestAnimationFrame(uhr)}

/* ---------- Start ---------- */
(function(){const c=(url.searchParams.get("c")||"").replace(/\D/g,"");const g=gespeichert();
  if(c)K.code=c;
  if(g&&(!c||g.code===c)){K.code=g.code;K.id=g.id;K.name=g.name;K.figur=g.figur||K.figur;spielen()}
  else{if(g)K.name=g.name||"";if(g&&g.figur)K.figur=g.figur;beitreten()}})();
