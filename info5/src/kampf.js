/* ---------- Zufallskämpfe (seit 05.12.2026) ----------
   Nach einem geschafften Teil kann überraschend ein kurzer Kampf aufpoppen: Duell (Tag-Sprint oder Klingen-Wirbel)
   oder alle gemeinsam gegen einen Boss. Zählt nicht für die Note. Kein Text zwischen Kindern, nur Figuren und Zahlen.
   Online: Die Datenbank (kampf_puls) entscheidet, wer gegen wen kämpft; während des Kampfs schicken sich die Geräte
   nur Spielstände über Supabase Realtime (Kanal „if5k-<id>“). Vorschau/Lehrer: Gegner ist der COM.
   Ablauf: kampfStart → Ansage (… FORDERT DICH HERAUS!) → 3-2-1-LOS → Spiel → Sieg/Niederlage → zurück zur Aufgabe.
   Die Aufgabe darunter bleibt unangetastet (kein Neuzeichnen), „Weiter“ zählt während des Kampfs nicht herunter. */
const KAMPF={an:false,takt:"normal",bereitBis:0,aktiv:null,letzte:null,fehlerBis:0,vsTeile:0,vsLetzt:0};
/* Die Quellseite enthält nicht die benötigten Multiplayer-RPC-Migrationen. Bis diese separat ergänzt sind,
   laufen Zufallskämpfe und Herausfordern lokal gegen den COM statt mit fehlerhaften Serveraufrufen. */
const KAMPF_NETZ=false;
const KAMPF_ARTEN={
  sprint:{titel:"TIPP-RENNEN",ic:"⌨️",regel:"Tippe schneller als dein Gegner!",farbe:"#7a5af5",dauer:50},
  klinge:{titel:"KLINGEN-WIRBEL",ic:"⚔️",regel:"Wisch durch die Kristalle. Keine Viren!",farbe:"#19b48f",dauer:40},
  kreatur:{titel:"KREATUREN-DUELL",ic:"🐉",regel:"Wähl deinen Angriff. Feuer schlägt Pflanze!",farbe:"#ff7a5a",dauer:80},
  quiz:{titel:"QUIZ-PARTY",ic:"❓",regel:"Gleiche Frage, wer ist schneller richtig?",farbe:"#2f9bff",dauer:60},
  raetsel:{titel:"RÄTSEL-RENNEN",ic:"🧩",regel:"Was kommt als Nächstes? Wer zuerst 6 schafft!",farbe:"#7a5af5",dauer:60},
  reaktion:{titel:"BLITZ-DUELL",ic:"⚡",regel:"Erst bei JETZT! tippen. Wer schneller ist, holt die Runde!",farbe:"#ffb020",dauer:32},
  lauf:{titel:"HÜPF-LAUF",ic:"🏃",regel:"Spring über Bugs und Lücken, sammle Code-Münzen!",farbe:"#35b6d6",dauer:45},
  minischach:{titel:"MINI-SCHACH",ic:"♟",regel:"Kleines Brett, 12 Sekunden pro Zug. Figur ziehen oder antippen. Setz matt oder schlag mehr!",farbe:"#e0569b",dauer:100},
  vierer:{titel:"VIERER-BLITZ",ic:"●",regel:"Vier in einer Reihe gewinnt. Nur 5 Sekunden pro Zug!",farbe:"#ff8a3c",dauer:60},
  prompt:{titel:"PROMPT-DUELL",ic:"✦",regel:"Bau aus Bausteinen den besseren Prompt für die KI!",farbe:"#13a3a0",dauer:80},
  schach:{titel:"SCHACH",ic:"♚",regel:"Echtes Schach. Jeder hat 4 Minuten Bedenkzeit.",farbe:"#6b4fd8",dauer:560,halle:true},
  vier:{titel:"VIER GEWINNT",ic:"●",regel:"Vier in einer Reihe gewinnt. 20 Sekunden pro Zug.",farbe:"#2f9bff",dauer:400,halle:true},
  boss:{titel:"BOSS-ALARM",ic:"👾",regel:"Alle zusammen gegen einen Boss!",farbe:"#f2643b",dauer:55},
};
const kampfAktiv=()=>!!KAMPF.aktiv;
const kampfZufall=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const kampfRuhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function kampfFigur(tier){try{if(typeof figurBild==="function"){const b=figurBild(tier);if(b)return b}}catch(e){}
  return`<span class="kf-emo">${tierInfo(tier).emoji}</span>`}
const kampfName=t=>tierInfo(t).name.toUpperCase();

/* ---- Lokale Einstellungen (Vorschau) und COM-Stärke ---- */
const kampfRegelLokal=()=>lsGet("if5-kampfregel")||{an:true,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
const comStufe=()=>Math.max(0,Math.min(6,lsGet("if5-com")??0));
const comStufeSetzen=sieg=>lsSet("if5-com",Math.max(0,Math.min(6,comStufe()+(sieg?1:-1))));

/* ---- Auslöser: ein Teil ist geschafft ---- */
function kampfTeilGeschafft(){
  if(KAMPF.aktiv)return;
  if(VS||!KAMPF_NETZ){   // Vorschau bzw. lokale Info5-Fassung: Kampf gegen den COM auf diesem Gerät
    const r=kampfRegelLokal();if(!r.an)return;
    KAMPF.vsTeile++;const n=KAMPF.vsTeile-KAMPF.vsLetzt,p={selten:.15,normal:.3,viel:.5}[r.takt]||.3;
    if(n>=2&&(Math.random()<p||n>=({selten:7,normal:4,viel:2}[r.takt]||4))){KAMPF.vsLetzt=KAMPF.vsTeile;setTimeout(()=>kampfCom(),1900)}
    return}
  if(!sitzung||!db.online)return;
  /* Gesunde Mitte (Talib 09.12.2026): während der Stunde höchstens ein Zufallskampf alle 15 Minuten */
  if(kampfInStunde()&&Date.now()-(lsGet("if5-kz")||0)<15*60000)return;
  KAMPF.bereitBis=Date.now()+170000;kampfPuls();
}

/* ---- Puls zur Datenbank: alle 5 Sekunden, solange ein Kind angemeldet ist ---- */
function kampfStandDaten(){const s=meineStaende(),P=PFAD();
  return{stand:P.reduce((a,x)=>a+Object.keys(s[x.id]?.punkte||{}).length,0),stoff:P.filter(x=>s[x.id]?.fertig).map(x=>x.id)}}
function kampfZeitOk(){if(!sitzung)return false;const b=berlin();
  const s=STUNDENPLAN.find(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)-PUFFER&&b.min<hm(x.von)+x.min);
  if(!s)return true;const v=b.min-hm(s.von);return v>=10&&v<s.min-5}
let kampfPulsLaeuft=false;
async function kampfPuls(){
  if(!sitzung||!db.online||!sb||kampfPulsLaeuft||Date.now()<KAMPF.fehlerBis)return;
  kampfPulsLaeuft=true;
  try{const d=kampfStandDaten();
    const arg={p_token:sitzung.token,p_bereit:!KAMPF.aktiv&&Date.now()<KAMPF.bereitBis&&kampfZeitOk()&&!document.hidden,p_stand:d.stand,p_stoff:d.stoff,p_hinten:false};
    /* Das Gerät sagt, welche Spiele es kennt; ältere Datenbank (ohne p_arten) → alte Form */
    let {data,error}=KAMPF.alteDb?{error:1}:await sb.rpc("kampf_puls",{...arg,p_arten:Object.keys(KAMPF_ARTEN).filter(a=>!KAMPF_ARTEN[a].halle)});
    if(error){if(!KAMPF.alteDb){KAMPF.alteDb=true}({data,error}=await sb.rpc("kampf_puls",arg))}
    if(error)throw error;
    KAMPF.an=!!data?.an;KAMPF.takt=data?.takt||"normal";
    if(data?.stopp&&KAMPF.aktiv&&KAMPF.aktiv.online)KAMPF.aktiv.abbruch(lkSatz("wer")+" hat die Kämpfe gestoppt.");
    const k=data?.kampf;
    if(k&&k.id&&!KAMPF.aktiv&&k.id!==KAMPF.letzte&&k.ich!=null){KAMPF.letzte=k.id;KAMPF.bereitBis=0;lsSet("if5-kz",Date.now());kampfStart({...k,online:true,einladung:true})}
  }catch(e){KAMPF.fehlerBis=Date.now()+5*60000}   // Datenbank-Teil fehlt noch o. Ä.: 5 Minuten Ruhe
  finally{kampfPulsLaeuft=false}
}
setInterval(()=>{if(KAMPF_NETZ&&sitzung&&!VS&&!document.hidden)kampfPuls()},5000);

/* ---- Kampf gegen den COM (Vorschau, Lehrer-Test) ---- */
function kampfCom(art,ich){
  const r=kampfRegelLokal(),erlaubt=Object.keys(KAMPF_ARTEN).filter(a=>r.arten?.[a]!==false&&!KAMPF_ARTEN[a].halle);
  art=art||erlaubt[Math.floor(Math.random()*erlaubt.length)]||"sprint";
  ich=ich||agentTier();
  const andere=TIERE.map(t=>t[1]).filter(t=>t!==ich).sort(()=>Math.random()-.5);
  const wer=[{tier:ich,slot:0,bonus:0}];
  if(art==="boss")for(let k=0;k<3;k++)wer.push({tier:andere[k],slot:k+1,com:true});
  else wer.push({tier:andere[0],slot:1,com:true,bonus:0});
  kampfStart({id:"com-"+Date.now(),art,seed:Math.floor(Math.random()*2e9),ich:0,wer,in:9000,stoff:[],online:false});
}

/* ---- Der Kampf ---- */
function kampfStart(info){
  if(KAMPF.aktiv)return;
  const A=KAMPF_ARTEN[info.art];if(!A)return;
  const ich=info.wer.find(w=>w.slot===info.ich);if(!ich)return;
  const gegner=info.wer.filter(w=>w.slot!==info.ich);
  const team=info.art==="boss";
  const el=document.createElement("div");el.className="kf";el.setAttribute("role","dialog");el.setAttribute("aria-label",A.titel);
  document.body.append(el);document.body.classList.add("kf-offen");
  ["keydown","keyup","keypress"].forEach(t=>el.addEventListener(t,e=>e.stopPropagation()));   // Tasten nicht an die Aufgabe darunter
  const aktivVorher=document.activeElement;try{aktivVorher?.blur()}catch(e){}
  /* Werte aller Teilnehmer (Punkte bzw. Schaden), Zeitpunkt der letzten Meldung, COM-Ersatz für weggefallene */
  const W={},zuletzt={},com={},weg={};info.wer.forEach(w=>{W[w.slot]=0;zuletzt[w.slot]=0;if(w.com)com[w.slot]=true});
  const K={info,A,el,ich,gegner,team,W,beendet:false,online:!!info.online,timer:[],
    abbruch(t){if(K.beendet)return;K.beendet=true;K.aufraeumen();toast(t);schliessen()}};
  KAMPF.aktiv=K;
  let kanal=null,sendeTimer=null,letzterSend=-1;
  /* Endstand jedes Spielers, so wie ER ihn selbst meldet (seit 09.12.2026: vorher entschied jedes Gerät mit seinem eigenen,
     evtl. veralteten Bild vom Gegner → beide sahen „Sieg“). Beide Geräte vergleichen jetzt dieselben zwei gemeldeten Zahlen. */
  const endWert={};
  K.aufraeumen=()=>{K.timer.forEach(clearTimeout);clearInterval(sendeTimer);K.spielStopp?.();if(kanal){try{sb.removeChannel(kanal)}catch(e){}kanal=null}};
  const senden=(extra={})=>{if(!kanal)return;try{kanal.send({type:"broadcast",event:"z",payload:{s:info.ich,v:Math.round(W[info.ich]),...extra}})}catch(e){}};
  if(K.online&&sb){
    kanal=sb.channel("if5k-"+info.id,{config:{broadcast:{self:false}}});
    kanal.on("broadcast",{event:"z"},({payload:p})=>{if(!p||typeof p.s!=="number"||p.s===info.ich||!(p.s in W))return;
      if(p.n){weg[p.s]=true;K.pruefe?.();if(!team&&!K.laeuft)K.abbruch(kampfName(gegner[0].tier)+" hat gerade keine Zeit. Weiter geht's!");return}   // „Nicht jetzt“: kein COM, Duell fällt aus
      if(p.j){K.bereitVon?.(p.s);return}   // Einladung: Mitspieler hat „Spielen“ gedrückt
      if(p.r!=null){K.empfang?.(p);zuletzt[p.s]=Date.now();return}   // Runden-Spiele: Zug eines Mitspielers
      if(!com[p.s]&&!K.spiel?.eigeneWerte){W[p.s]=Math.max(W[p.s],Math.min(+p.v||0,99999));zuletzt[p.s]=Date.now()}
      if(p.f){if(!(p.s in endWert))endWert[p.s]=Math.min(+p.v||0,99999);K.gegnerFertig?.(p.s);K.endWarte?.()}});
    kanal.subscribe();
    sendeTimer=setInterval(()=>{const v=Math.round(W[info.ich]);if(v!==letzterSend){letzterSend=v;senden()}},250);
  }
  /* COM-Werte: Spiele melden ihren COM über K.comTick(slot,dt) */
  /* COM nur in der Vorschau / beim Test der Lehrkraft. Online spielen nur Kinder: Fällt eines aus, bleibt sein Stand einfach stehen. */
  const vonCom=s=>!K.online&&com[s];
  K.istCom=vonCom;

  /* 1. Ansage – vier Szenen nacheinander, nie übereinander:
     ① Herausforderung (Gegner/Boss groß, Titel Wort für Wort)  ② VS  ③ Spielkarte  ④ 3-2-1-LOS allein auf der Bühne */
  const bossNr=Math.floor(kampfZufall(info.seed)()*BOSSE.length);
  /* Zufallskampf (Talib 16.12.2026: „Nicht jetzt“ war zu schnell weg): erst eine ruhige Einladung mit „Spielen“ / „Nicht jetzt“.
     Los geht's, sobald alle „Spielen“ gedrückt haben, spätestens nach der Wartezeit (gleiche Frist auf allen Geräten). */
  const einl=!!(K.online&&info.einladung),neinOk=!lsGet("if5-nein-"+heuteTag());
  const worte=t=>t.split(" ").map((w,k)=>`<span class="kf-wort" style="--w:${.55+k*.2}s">${w}</span>`).join(" ");
  const bonusChip=w=>w.bonus?`<span class="kf-chip gut">+${w.bonus} Sek. Vorsprung</span>`:w.hinten&&team?`<span class="kf-chip gut">Treffer ×2</span>`:"";
  const funken=n=>Array.from({length:n},(_,k)=>`<i style="--x:${(Math.sin(k*2.39)*50).toFixed(1)}vw;--y:${(Math.cos(k*1.7)*40).toFixed(1)}vh;--d:${(k%7)*.09}s;--s:${.5+(k%4)*.25}"></i>`).join("");
  el.innerHTML=`<div class="kf-blitz"></div><div class="kf-strahlen"></div><div class="kf-spot"></div>
   <div class="kf-ansage ${team?"team":"duell"}${einl?" einl":""}" style="--kf-farbe:${A.farbe}">
    <div class="kf-sz kf-sz1">
      <div class="kf-band">${A.halle?"SPIELHALLE":"⚡ ZUFALLSKAMPF ⚡"}</div>
      ${team?`<canvas class="kf-bossbild"></canvas><div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${BOSSE[bossNr].name}</span> ${worte("GREIFT AN!")}</div>`
        :`<div class="kf-held"><div class="kf-welle"></div><div class="kf-welle w2"></div><div class="kf-port riesig lebt">${kampfFigur(gegner[0].tier)}</div></div>
          <div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${esc(kampfName(gegner[0].tier))}${gegner[0].com&&!K.online?` <small>COM</small>`:""}</span> ${worte("FORDERT DICH HERAUS!")}</div>`}
      <div class="kf-funken">${funken(18)}</div>
    </div>
    <div class="kf-sz kf-sz2" hidden>
      ${team?`<div class="kf-crew">EURE CREW</div><div class="kf-teamreihe">${[ich,...gegner].slice(0,8).map((w,k)=>`<div class="kf-tm${w.slot===info.ich?" ich":""}" style="--d:${.1+k*.08}s"><div class="kf-port lebt" style="--lv:${k*.37}s">${kampfFigur(w.tier)}</div><b>${w.slot===info.ich?"DU":esc(tierInfo(w.tier).name)}</b>${w.slot===info.ich?bonusChip(w):""}</div>`).join("")}${info.wer.length>8?`<div class="kf-tm mehr" style="--d:.8s"><div class="kf-port">+${info.wer.length-8}</div><b>&nbsp;</b></div>`:""}</div>
         <div class="kf-vs">VS</div><canvas class="kf-bossbild klein"></canvas>`
       :`<div class="kf-split l"></div><div class="kf-split r"></div><div class="kf-riss"></div>
         <div class="kf-seite links"><div class="kf-port gross lebt">${kampfFigur(ich.tier)}</div><div class="kf-name">DU</div>${bonusChip(ich)}</div>
         <div class="kf-vs">VS</div>
         <div class="kf-seite rechts"><div class="kf-port gross lebt" style="--lv:.6s">${kampfFigur(gegner[0].tier)}</div><div class="kf-name">${esc(tierInfo(gegner[0].tier).name)}</div>${bonusChip(gegner[0])}</div>`}
    </div>
    <div class="kf-sz kf-sz3" hidden>
      <div class="kf-karte"><div class="kf-ic">${kampfIc(team?"boss":info.art,64)}</div><div><b>${team?BOSSE[bossNr].name:A.titel}</b><span>${team?BOSSE[bossNr].regel:A.regel}</span></div><div class="kf-demo kf-demo-${info.art}"></div></div>
      <div class="kf-mini"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><span>bereit?</span>${team?"":`<div class="kf-port lebt" style="--lv:.5s">${kampfFigur(gegner[0].tier)}</div>`}</div>
    </div>
    <div class="kf-sz kf-sz4" hidden>
      <div class="kf-zahlkopf">${kampfIc(info.art,26)} ${A.titel}</div>
      <div class="kf-zahlbuehne"><div class="kf-zring"></div><div class="kf-zahl" aria-live="polite"></div></div>
    </div>
    ${einl?`<div class="kf-einl"><div class="kf-einl-k"><button class="kf-ja" type="button">Spielen</button>${neinOk?`<button class="kf-nein" type="button">Nicht jetzt</button>`:""}</div>
      <div class="kf-einl-zeit"><i></i></div><small class="kf-einl-t">${neinOk?"Spielst du mit?":"Spielst du mit? (Nicht jetzt hast du heute schon benutzt)"}</small></div>`
     :K.online&&neinOk?`<button class="kf-nein" type="button">Nicht jetzt</button>`:""}
   </div>
   <div class="kf-spiel" hidden></div><div class="kf-ende" hidden></div>`;
  const ans=el.querySelector(".kf-ansage");
  if(team){const t0=performance.now(),d=Math.min(2,devicePixelRatio||1);
    el.querySelectorAll(".kf-bossbild").forEach(c=>{const gg=c.getContext("2d");
      const malen=()=>{if(!c.isConnected||K.laeuft)return;if(c.offsetParent){const w=c.clientWidth,h=c.clientHeight;if(c.width!==w*d){c.width=w*d;c.height=h*d}
        gg.setTransform(d,0,0,d,0,0);gg.clearRect(0,0,w,h);const z=performance.now()-t0;bossMalen(gg,BOSSE[bossNr],w/2,h*.5+Math.sin(z/500)*6,Math.min(w,h)*.4,z,z%1400<180?.25:0,true)}
        requestAnimationFrame(malen)};requestAnimationFrame(malen)})}
  /* Online starten alle zur selben Zeit (info.in = ms bis zum Start); wer später dazukommt, sieht weniger Szenen */
  let vorlauf=K.online?Math.max(3300,Math.min(14000,info.in??9000)):Math.max(6500,info.in||9000);
  let vorZahl=vorlauf-3000;
  /* Szenenwechsel: alte Szene zoomt weg, kurzer Blitz, dann erst die neue */
  const szene=n=>{if(K.beendet)return;const alt=ans.querySelector(".kf-sz:not([hidden])"),neu=ans.querySelector(".kf-sz"+n);
    if(alt===neu)return;alt?.classList.add("raus");ans.dataset.s=n;
    K.timer.push(setTimeout(()=>{if(alt){alt.hidden=true;alt.classList.remove("raus")}neu.hidden=false;
      if(n<4){const b=el.querySelector(".kf-blitz");b.classList.remove("an");void b.offsetWidth;b.classList.add("an")}
      if(n===2){el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")}},230))};
  ans.dataset.s=1;el.classList.add("bebt");
  const ablauf=()=>{
  if(vorZahl>=3000){K.timer.push(setTimeout(()=>szene(2),vorZahl*.34));K.timer.push(setTimeout(()=>szene(3),vorZahl*.68))}
  else if(vorZahl>=1400)K.timer.push(setTimeout(()=>szene(3),vorZahl*.45));
  K.timer.push(setTimeout(()=>{szene(4);nein?.remove()},vorZahl-230));
  [3,2,1].forEach(n=>K.timer.push(setTimeout(()=>{if(!K.beendet)zeigeZahl(n)},vorlauf-n*1000)));
  K.timer.push(setTimeout(()=>{if(K.beendet)return;zeigeZahl("LOS!","los");
    K.timer.push(setTimeout(()=>spielStart(),550))},vorlauf))};
  const nein=el.querySelector(".kf-nein");
  if(nein)nein.onclick=async()=>{lsSet("if5-nein-"+heuteTag(),1);senden({n:1});
    try{await sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:true,p_sieg:false,p_wert:0})}catch(e){}
    K.beendet=true;K.aufraeumen();schliessen()};
  /* Countdown: 3-2-1 allein auf der Bühne, jede Zahl mit Druckwelle, dann LOS */
  const zahl=el.querySelector(".kf-zahl"),zring=el.querySelector(".kf-zring");
  const ZF={3:"#ff5a4f",2:"#ffb020",1:"#ffd23f"};
  const zeigeZahl=(t,cls="")=>{zahl.textContent=t;zahl.className="kf-zahl "+cls;ans.style.setProperty("--zf",ZF[t]||"#7ee2b8");
    void zahl.offsetWidth;zahl.classList.add("pop");zring.classList.remove("pop");void zring.offsetWidth;zring.classList.add("pop");
    el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")};
  el.addEventListener("scroll",()=>{el.scrollTop=0;el.scrollLeft=0});   // Fokus im Tipp-Feld darf nichts verschieben
  if(!einl)ablauf();
  else{
    /* Frist: Serverstart + 16 s, für alle Geräte gleich (info.in kommt vom Server) */
    const frist=Math.max(9000,Math.min(26000,(info.in??9000)+16000));
    const bereit={},box=el.querySelector(".kf-einl"),ja=el.querySelector(".kf-ja"),bar=el.querySelector(".kf-einl-zeit i"),txt=el.querySelector(".kf-einl-t");
    bar.style.animationDuration=frist+"ms";
    let gestartet=false,wdh=0;
    const andere=()=>info.wer.filter(w=>w.slot!==info.ich&&!weg[w.slot]);
    const los=()=>{if(gestartet||K.beendet)return;gestartet=true;K.timer.push(setTimeout(()=>clearInterval(wdh),3000));box.classList.add("weg");
      vorlauf=6000;vorZahl=3000;K.timer.push(setTimeout(()=>{box.remove();ablauf()},250))};
    const pruefen=()=>{if(bereit[info.ich]&&andere().every(w=>bereit[w.slot]))los()};
    K.pruefe=pruefen;
    K.bereitVon=s=>{bereit[s]=true;if(!team&&!bereit[info.ich])txt.textContent=kampfName(gegner[0].tier)+" ist bereit!";pruefen()};
    ja.onclick=()=>{if(bereit[info.ich])return;bereit[info.ich]=true;ja.disabled=true;ja.textContent="Bereit!";nein?.remove();
      if(!gestartet)txt.textContent=team?"Gleich geht's los …":"Warte auf "+kampfName(gegner[0].tier)+" …";
      senden({j:1});wdh=setInterval(()=>senden({j:1}),1000);pruefen()};
    K.timer.push(setTimeout(los,frist));
    K.timer.push(setTimeout(()=>{try{ja.focus({preventScroll:true})}catch(e){}},400));
    const altAuf=K.aufraeumen;K.aufraeumen=()=>{clearInterval(wdh);altAuf()};
  }

  /* 2. Spiel */
  function spielStart(){if(K.beendet)return;
    el.querySelector(".kf-ansage").classList.add("weg");
    const sp=el.querySelector(".kf-spiel");sp.hidden=false;sp.classList.add("art-"+info.art);if(A.halle)sp.classList.add("halle");sp.addEventListener("scroll",()=>{sp.scrollTop=0},{passive:true});
    K.startZeit=Date.now();K.laeuft=true;
    const dauer=A.dauer*1000;K.dauer=dauer;
    sp.innerHTML=`<div class="kf-hud">${team
      ?`<div class="kf-bosshp"><i></i><span></span></div>`
      :`<div class="kf-spieler ich"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><div class="kf-wert">0</div></div>
        <div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>
        <div class="kf-spieler geg"><div class="kf-wert">0</div><div class="kf-port lebt" style="--lv:.8s">${kampfFigur(gegner[0].tier)}</div></div>`}
      ${team?`<div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>`:""}</div>
      <div class="kf-feld"></div>`;
    const feld=sp.querySelector(".kf-feld"),uhrB=sp.querySelector(".kf-uhr b"),uhrR=sp.querySelector(".kf-uhr .r");
    const api={feld,seed:info.seed,info,K,dauer,sende:x=>senden(x),
      ich:info.ich,wert:v=>{W[info.ich]=v},W,istCom:vonCom,
      fertig:()=>{senden({f:1});ende()}};
    const spiel=KAMPF_SPIELE[info.art](api);K.spiel=spiel;
    K.spielStopp=spiel.stopp;if(spiel.empfang)K.empfang=spiel.empfang;
    K.gegnerFertig=s=>{if(!team)spiel.gegnerFertig?.(s)};
    K.gegnerWeg=s=>{};
    /* Takt: Uhr, HUD, COM */
    let letzt=performance.now(),raf=0;
    const hudIch=sp.querySelector(".kf-spieler.ich .kf-wert"),hudGeg=sp.querySelector(".kf-spieler.geg .kf-wert");
    /* Figuren im HUD leben: Jubel-Hüpfer bei Punkten, Wackeln bei Schaden, „+12“ fliegt hoch */
    let hudAlt=null,hudZeit=0;
    const hudReagiere=(sel,d)=>{if(!d)return;const box=sp.querySelector(sel),port=box?.querySelector(".kf-port");if(!port)return;
      port.classList.remove("jubel","autsch");void port.offsetWidth;port.classList.add(d>0?"jubel":"autsch");clearTimeout(port._t);port._t=setTimeout(()=>port.classList.remove("jubel","autsch"),600);
      if(Math.abs(d)>=2||info.art!=="sprint"){const t=document.createElement("div");t.className="kf-plus"+(d<0?" minus":"");t.textContent=(d>0?"+":"−")+Math.abs(d);
        t.style.left=(port.offsetLeft+port.offsetWidth/2)+"px";t.style.top=(port.offsetTop+port.offsetHeight+2)+"px";box.append(t);setTimeout(()=>t.remove(),1000)}};
    const tick=now=>{if(K.beendet||!K.laeuft)return;const dt=Math.min(.1,(now-letzt)/1000);letzt=now;
      const rest=Math.max(0,dauer-(Date.now()-K.startZeit));
      uhrB.textContent=Math.ceil(rest/1000);uhrR.style.strokeDashoffset=String(119.4*(1-rest/dauer));
      sp.querySelector(".kf-uhr").classList.toggle("knapp",rest<10000);
      info.wer.forEach(w=>{if(w.slot!==info.ich&&vonCom(w.slot))W[w.slot]=spiel.com(w,dt,W[w.slot])});
      if(hudIch){const a=Math.round(W[info.ich]),b=Math.round(W[gegner[0].slot]);hudIch.textContent=a;hudGeg.textContent=b;if(!hudAlt)hudAlt=[a,b];
        if(info.art!=="lauf"&&now-hudZeit>(info.art==="sprint"||info.art==="klinge"?650:140)){hudZeit=now;hudReagiere(".kf-spieler.ich",a-hudAlt[0]);hudReagiere(".kf-spieler.geg",b-hudAlt[1]);hudAlt=[a,b]}}
      spiel.tick?.(dt,rest);
      if(rest<=0||spiel.vorbei?.())return ende();
      raf=requestAnimationFrame(tick)};
    raf=requestAnimationFrame(tick);
    const altStopp=K.spielStopp;K.spielStopp=()=>{cancelAnimationFrame(raf);altStopp?.()};
  }

  /* 3. Ende: Sieg oder Niederlage */
  function ende(){if(K.beendet)return;K.beendet=true;K.laeuft=false;
    clearInterval(sendeTimer);const st=K.spielStopp;K.spielStopp=null;try{st?.()}catch(e){}
    const gs=team?null:gegner[0].slot;
    if(!K.online||team||!kanal||(gs in endWert)){senden({f:1});setTimeout(()=>K.aufraeumen(),2500);return auswerten()}
    /* Online-Duell: auf den gemeldeten Endstand des Gegners warten (er spielt evtl. noch), solange immer wieder den eigenen schicken */
    const e0=el.querySelector(".kf-ende");e0.hidden=false;el.querySelector(".kf-spiel")?.classList.add("aus");
    e0.innerHTML=`<div class="kf-erg remis"><div class="kf-erg-titel" style="font-size:clamp(22px,3.4vw,34px)">Gleich kommt das Ergebnis …</div><div class="kf-erg-zeile">${esc(tierInfo(gegner[0].tier).name)} spielt noch fertig.</div></div>`;
    senden({f:1});const wieder=setInterval(()=>senden({f:1}),700);
    const rest=Math.max(0,(K.dauer||60000)-(Date.now()-(K.startZeit||Date.now())));
    let fertig=false;const los=()=>{if(fertig)return;fertig=true;clearTimeout(t);K.endWarte=null;
      setTimeout(()=>{clearInterval(wieder);K.aufraeumen()},2500);auswerten()};
    const t=setTimeout(los,Math.min(rest,90000)+5000);K.endWarte=()=>{if(gs in endWert)los()};
  }
  function auswerten(){
    if(!team&&K.online){W[info.ich]=Math.round(W[info.ich]);if(gegner[0].slot in endWert)W[gegner[0].slot]=endWert[gegner[0].slot]}
    let sieg,knapp=false,remis=false;
    if(team)sieg=!!K.spiel?.vorbei?.();
    else{const a=W[info.ich],b=W[gegner[0].slot];sieg=a>b;remis=a===b;knapp=!A.halle&&Math.abs(a-b)<=Math.max(3,Math.max(a,b)*.12)}
    if(!K.online)comStufeSetzen(sieg);
    if(sieg)lsSet("if5-siege",(lsGet("if5-siege")||0)+1);
    const neueAbz=abzNachKampf(K,sieg&&!remis);
    if(K.online&&sitzung)sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:false,p_sieg:!!sieg,p_wert:Math.round(W[info.ich])}).then(()=>{},()=>{});
    const e=el.querySelector(".kf-ende");e.hidden=false;
    const sp=el.querySelector(".kf-spiel");sp.classList.add("aus");
    const titel=team?(sieg?"BOSS BESIEGT!":"BOSS ENTKOMMEN!"):remis?"UNENTSCHIEDEN!":sieg?"SIEG!":knapp?"KNAPP VERLOREN!":"VERLOREN!";
    const sieger=team?null:remis?null:sieg?ich:gegner[0];
    e.innerHTML=`<div class="kf-erg ${sieg?"sieg":remis?"remis":"nieder"}">
      <div class="kf-erg-titel">${titel}</div>
      ${team?`<div class="kf-teamreihe end">${info.wer.map(w=>`<div class="kf-tm${w.slot===info.ich?" ich":""}"><div class="kf-port">${kampfFigur(w.tier)}</div><b>${Math.round(W[w.slot])}</b></div>`).join("")}</div>
        <div class="kf-erg-zeile">${sieg?"Ihr habt zusammen gewonnen!":"Fast! Beim nächsten Mal schafft ihr ihn."}</div>`
      :`<div class="kf-podest">
        <div class="kf-pp ${sieger===ich?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===ich?kampfIc("krone",56):""}</div><div class="kf-port gross">${kampfFigur(ich.tier)}</div><b>DU</b><span class="kf-pz">${Math.round(W[info.ich])}</span></div>
        <div class="kf-pp ${sieger===gegner[0]?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===gegner[0]?kampfIc("krone",56):""}</div><div class="kf-port gross">${kampfFigur(gegner[0].tier)}</div><b>${esc(tierInfo(gegner[0].tier).name)}</b><span class="kf-pz">${Math.round(W[gegner[0].slot])}</span></div>
       </div>
       <div class="kf-erg-zeile">${sieg?`${lsGet("if5-siege")||1}. Sieg!`:remis?"Gleich stark!":knapp?"So knapp! Revanche kommt bestimmt.":"Nächstes Mal holst du ihn!"}</div>`}
      ${neueAbz.length?`<div class="kf-abz">${neueAbz.slice(0,2).map((b,k)=>`<div class="kf-abz-k" style="--d:${1+k*.35}s">${abzBild(b,58)}<span><small>NEUES ABZEICHEN!</small><b>${b.n}</b></span></div>`).join("")}</div>`:""}
      <button class="kf-weiter" type="button">${A.halle?"Zurück":"Weiter lernen"}</button>
      <div class="kf-hinweis">Zählt nicht für die Note.</div></div>`;
    if(sieg&&typeof agentKonfetti==="function")setTimeout(()=>agentKonfetti(160),250);
    const w=e.querySelector(".kf-weiter");w.onclick=()=>schliessen();
    let n=neueAbz.length?14:9;const wt=w.textContent;const zaehl=setInterval(()=>{n--;if(!w.isConnected)return clearInterval(zaehl);w.textContent=`${wt} (${n})`;if(n<=0){clearInterval(zaehl);schliessen()}},1000);
  }
  function schliessen(){K.aufraeumen();el.classList.add("zu");document.body.classList.remove("kf-offen");
    setTimeout(()=>{el.remove();if(KAMPF.aktiv===K)KAMPF.aktiv=null},380)}
  return K;
}

/* ============ Die Minispiele ============
   Jedes Spiel: f(api) → {stopp, com(w,dt,wert), tick?, vorbei?}. Beim Boss heißt vorbei() = besiegt. */
const KAMPF_SPIELE={};

/* --- 1) TAG-SPRINT: beide tippen dieselben Zeilen, zwei Figuren rasen über die Rennbahn --- */
const SPRINT_ZEILEN={   // Info5: Wörter und kurze Sätze rund um den Computer
  basis:["Maus","Tastatur","Bildschirm","Ordner","Datei","Passwort","Drucker","Lautsprecher","Computer","Internet","Klick","Doppelklick","Leertaste","Enter","Kamera",
    "Die Maus ist schnell.","Ich speichere die Datei.","Mein Passwort ist geheim.","Der Ordner ist voll.","Ich tippe ganz schnell.","Der Drache fliegt.","Hallo Welt!"],
};
KAMPF_SPIELE.sprint=api=>{
  const r=kampfZufall(api.seed),pool=[...SPRINT_ZEILEN.basis,...(api.info.stoff||[]).flatMap(s=>SPRINT_ZEILEN[s]||[])];
  const zeilen=[];while(zeilen.join("").length<150){const z=pool[Math.floor(r()*pool.length)];if(zeilen[zeilen.length-1]!==z)zeilen.push(z)}
  const text=zeilen,ziel=text.join("").length;
  const meins=api.info.wer.find(w=>w.slot===api.ich),geg=api.info.wer.find(w=>w.slot!==api.ich);
  const vorsprung=w=>Math.round((w.bonus||0)*2.6);
  let z=0,pos=0,wert=vorsprung(meins),fehler=0,serie=0;
  api.wert(wert);api.W[geg.slot]=vorsprung(geg);
  api.feld.classList.add("sp");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div>
      <div class="sp-ziel"></div></div>
    <div class="sp-karte"><div class="sp-nr"></div><div class="sp-code" aria-live="off"></div><div class="sp-naechste"></div>
      <div class="sp-hilfe">Einfach lostippen. Großbuchstabe = <span class="sp-taste">Shift</span> festhalten + Buchstabe</div></div>
    <input class="sp-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Hier tippen">`;
  const code=api.feld.querySelector(".sp-code"),nr=api.feld.querySelector(".sp-nr"),nae=api.feld.querySelector(".sp-naechste"),inp=api.feld.querySelector(".sp-in");
  const figIch=api.feld.querySelector(".sp-spur.ich .sp-figur"),figGeg=api.feld.querySelector(".sp-spur.geg .sp-figur");
  const malen=()=>{const t=text[z]||"";
    code.innerHTML=[...t].map((c,k)=>`<span class="${k<pos?"ok":k===pos?"jetzt":""}${c===" "?" leer":""}">${c===" "?"":esc(c)}</span>`).join("");
    nr.textContent=`Zeile ${Math.min(z+1,text.length)} von ${text.length}`;nae.innerHTML=text[z+1]?`danach: <code>${esc(text[z+1])}</code>`:"letzte Zeile!"};
  malen();
  const fokus=()=>{try{inp.focus({preventScroll:true})}catch(e){}};fokus();
  api.feld.addEventListener("pointerdown",()=>setTimeout(fokus,0));
  const zeichen=c=>{if(z>=text.length)return;const soll=text[z][pos];
    if(c===soll){pos++;wert++;serie++;api.wert(wert);
      if(pos>=text[z].length){z++;pos=0;code.classList.remove("zeile");void code.offsetWidth;code.classList.add("zeile");if(z>=text.length){malen();return api.fertig()}}
      malen()}
    else{fehler++;serie=0;code.classList.remove("wack");void code.offsetWidth;code.classList.add("wack")}};
  inp.addEventListener("input",()=>{const v=inp.value;inp.value="";for(const c of v)zeichen(c)});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key==="Tab")e.preventDefault()});
  inp.addEventListener("blur",()=>{if(!api.K.beendet)setTimeout(fokus,30)});
  /* COM: Tempo nach Stufe, mit kleinen Zögerern und Endspurt */
  const st=comStufe(),cps=1.1+st*.35;let pauseBis=0;
  return{
    stopp(){inp.blur()},
    com(w,dt,v){const t=Date.now();if(t<pauseBis)return v;if(Math.random()<dt*.6)pauseBis=t+300+Math.random()*700;
      const rest=api.dauer-(t-api.K.startZeit);return Math.min(ziel,v+cps*dt*(rest<8000?1.25:1)*(.75+Math.random()*.5))},
    tick(){const a=Math.min(1,api.W[api.ich]/ziel),b=Math.min(1,api.W[geg.slot]/ziel);
      figIch.style.transform=`translateX(calc(${a} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${b} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[geg.slot]>=ziel||api.W[api.ich]>=ziel,
  }};

/* --- 2) KLINGEN-WIRBEL: Kristalle fliegen hoch, wer mehr zerschneidet, gewinnt. Viren (rot) kosten Punkte. --- */
KAMPF_SPIELE.klinge=api=>{
  api.feld.classList.add("kl");const cv=document.createElement("canvas");cv.className="kl-cv";api.feld.append(cv);
  api.feld.insertAdjacentHTML("beforeend",`<div class="bo-banner" hidden></div><div class="kl-fieber" hidden><b>FIEBER ×2</b><i></i></div><div class="kl-tipp">${matchMedia("(pointer:coarse)").matches?"Wisch mit dem Finger":"Fahr schnell mit der Maus"} durch die Kristalle!</div>`);
  const g=cv.getContext("2d");let W=0,H=0,dpr=1;
  const groesse=()=>{const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)};
  groesse();addEventListener("resize",groesse);
  const r=kampfZufall(api.seed),FARBEN=["#7a5af5","#2f9bff","#19b48f","#ffd23f","#ff7ac8","#ff9a2e"];
  /* Wurfplan aus dem gemeinsamen Zufall: beide sehen dieselben Kristalle zur selben Zeit */
  const plan=[];let t=600;
  while(t<api.dauer){const welle=2+Math.floor(r()*(t>api.dauer*.6?3:2));
    for(let k=0;k<welle;k++){const z=r(),art=z<.13?"virus":z<.19?"gold":z<.225?"frost":"kristall";
      plan.push({t:t+k*140,x:.12+r()*.76,vx:(r()-.5)*.34,vy:-(.98+r()*.2),dreh:(r()-.5)*5,f:FARBEN[Math.floor(r()*FARBEN.length)],art,form:Math.floor(r()*3)})}
    t+=700+r()*500}
  /* Zweimal „Kristall-Regen“: viele auf einmal, für beide gleich */
  const regen=[api.dauer*.33,api.dauer*.68];
  regen.forEach(t0=>{for(let k=0;k<14;k++)plan.push({t:t0+900+k*90,x:.08+r()*.84,vx:(r()-.5)*.3,vy:-(1+r()*.18),dreh:(r()-.5)*6,f:FARBEN[Math.floor(r()*FARBEN.length)],art:r()<.12?"gold":"kristall",form:Math.floor(r()*3)})});
  plan.sort((a,b)=>a.t-b.t);
  const banEl=api.feld.querySelector(".bo-banner"),fiebEl=api.feld.querySelector(".kl-fieber");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  let fieberBis=0,frostBis=0,serie=0,flecken=[],blitze=[],rot=0,regenNr=0;
  let flug=[],stuecke=[],funken=[],texte=[],spur=[],wert=0,naechster=0,wack=0;
  const pkt=a=>(a==="gold"?5:a==="virus"?-5:1)*(a!=="virus"&&zeit<fieberBis?2:1);
  /* Klinge: Maus schnell bewegt oder gedrückt; Finger nur beim Wischen */
  let unten=false,lx=null,ly=null,lt=0;
  const zug=(x,y)=>{const now=performance.now();if(lx!==null){const d=Math.hypot(x-lx,y-ly),v=d/Math.max(1,now-lt);
      if(unten||v>.45){spur.push({x,y,l:1});schneide(lx,ly,x,y)}}
    lx=x;ly=y;lt=now};
  const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener("pointerdown",e=>{unten=true;const [x,y]=pos(e);lx=x;ly=y;lt=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener("pointermove",e=>{const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const q of evs){const [x,y]=pos(q);zug(x,y)}});
  const hoch=()=>{unten=false;if(matchMedia("(pointer:coarse)").matches){lx=null}};
  cv.addEventListener("pointerup",hoch);cv.addEventListener("pointercancel",hoch);
  let combo=0,comboT=0;
  function schneide(x1,y1,x2,y2){for(const o of flug){if(o.weg)continue;const R=o.r;
      const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((o.x-x1)*dx+(o.y-y1)*dy)/l2)),px=x1+u*dx-o.x,py=y1+u*dy-o.y;
      if(px*px+py*py<R*R){o.weg=true;const winkel=Math.atan2(dy,dx),p=pkt(o.art);wert=Math.max(0,wert+p);api.wert(wert);
        if(o.art==="virus"){wack=.6;rot=.45;serie=0;if(zeit<fieberBis){fieberBis=0;banner("FIEBER WEG!","warn")}else banner("VIRUS! −5","warn");
          for(let k=0;k<(kampfRuhig()?4:26);k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*900,vy:(Math.random()-.5)*900,l:.8,f:k%2?"#ff5a4f":"#1f2340"});texte.push({x:o.x,y:o.y,t:"−5",f:"#ff5a4f",l:1,gross:true});combo=0;continue}
        flecken.push({x:o.x,y:o.y,f:o.art==="gold"?"#ffd23f":o.f,r:R*(1.2+Math.random()*.6),l:3,a:Math.random()*7});if(flecken.length>26)flecken.shift();
        blitze.push({x:o.x,y:o.y,w:Math.atan2(dy,dx),l:.18,R});
        if(o.art==="frost"){frostBis=zeit+3200;api.feld.classList.add("frost");banner("❄ FROST! Zeitlupe","gut")}
        serie++;if(serie===10&&zeit>=fieberBis){fieberBis=zeit+7000;serie=0;banner("FIEBER! ×2","krit");wack=.3}
        [-1,1].forEach(s=>stuecke.push({x:o.x,y:o.y,vx:o.vx+Math.cos(winkel+s*Math.PI/2)*140,vy:o.vy+Math.sin(winkel+s*Math.PI/2)*140,a:o.a,va:o.va+s*4,f:o.f,r:R,s,w:winkel,art:o.art,form:o.form,l:1}));
        for(let k=0;k<(kampfRuhig()?0:8);k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,l:.5,f:o.f});
        const n=performance.now();combo=n-comboT<300?combo+1:1;comboT=n;
        /* Mehrere in einem Zug: Bonus */
        let bonus=combo>=5?3:combo===4?2:combo===3?1:0;if(bonus){wert+=bonus;api.wert(wert);if(combo>=3)banner(combo>=5?`MEGA-WIRBEL ×${combo}!`:combo===4?"VIERFACH!":"DREIFACH!",combo>=5?"krit":"gut")}
        texte.push({x:o.x,y:o.y-10,t:"+"+(pkt(o.art)+bonus),f:o.art==="gold"?"#ffd23f":zeit<fieberBis?"#ff7ac8":"#fff",l:1,gross:bonus>0||o.art==="gold"})}}}
  const zeichneKristall=(o,halb)=>{const R=o.r;g.save();g.translate(o.x,o.y);g.rotate(o.a);
    if(halb){g.rotate(o.w-o.a);g.beginPath();g.rect(-R*1.4,o.s<0?-R*1.4:0,R*2.8,R*1.4);g.clip();g.rotate(o.a-o.w)}
    if(o.art==="virus"){g.fillStyle="#ff5a4f";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      for(let k=0;k<16;k++){const a=k/16*Math.PI*2,rr=k%2?R*.72:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
      g.fillStyle="#fff";g.beginPath();g.arc(-R*.25,-R*.1,R*.18,0,7);g.arc(R*.25,-R*.1,R*.18,0,7);g.fill();g.fillStyle="#1f2340";g.beginPath();g.arc(-R*.22,-R*.06,R*.08,0,7);g.arc(R*.28,-R*.06,R*.08,0,7);g.fill();
      g.strokeStyle="#1f2340";g.lineWidth=3;g.beginPath();g.moveTo(-R*.4,-R*.38);g.lineTo(-R*.1,-R*.25);g.moveTo(R*.4,-R*.38);g.lineTo(R*.1,-R*.25);g.stroke()}
    else{const f=o.art==="gold"?"#ffd23f":o.art==="frost"?"#c8f4ff":o.f;g.fillStyle=f;g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      const ecken=o.art==="gold"?10:[6,4,8][o.form];
      for(let k=0;k<ecken;k++){const a=k/ecken*Math.PI*2-Math.PI/2,rr=o.art==="gold"?(k%2?R*.5:R):R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}
      g.closePath();g.fill();g.stroke();
      g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse(-R*.28,-R*.3,R*.22,R*.12,-.6,0,7);g.fill();
      if(o.art==="frost"){g.fillStyle="#2f9bff";g.font=`${Math.round(R*1.05)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("❄",0,R*.06)}
      else if(o.art!=="gold"){g.fillStyle="rgba(31,35,64,.85)";g.font=`700 ${Math.round(R*.62)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.textBaseline="middle";g.fillText("</>",0,R*.08)}}
    g.restore()};
  let zeit=0;
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){zeit+=dt*1000;const R=Math.max(28,Math.min(48,W*.042));
      if(regenNr<regen.length&&zeit>=regen[regenNr]){regenNr++;banner("💎 KRISTALL-REGEN!","krit")}
      const fieber=zeit<fieberBis;api.feld.classList.toggle("fieber",fieber);fiebEl.hidden=!fieber;if(fieber)fiebEl.querySelector("i").style.transform=`scaleX(${(fieberBis-zeit)/7000})`;
      if(zeit>=frostBis)api.feld.classList.remove("frost");
      const echtDt=dt;dt*=zeit<frostBis?.45:1;   // Frost: alles fliegt langsamer
      rot=Math.max(0,rot-echtDt);for(const f of flecken)f.l-=echtDt;flecken=flecken.filter(f=>f.l>0);for(const q of blitze)q.l-=echtDt;blitze=blitze.filter(q=>q.l>0);
      while(naechster<plan.length&&plan[naechster].t<=zeit){const p=plan[naechster++];
        flug.push({x:p.x*W,y:H+R,vx:p.vx*W*.5,vy:p.vy*Math.sqrt(H*2*980)*1.0,a:0,va:p.dreh,f:p.f,art:p.art,form:p.form,r:p.art==="gold"?R*.9:R})}
      const grav=980;
      for(const o of flug){o.vy+=grav*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt}
      flug=flug.filter(o=>!o.weg&&o.y<H+R*2);
      for(const s of stuecke){s.vy+=grav*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;s.l-=dt*.9}
      stuecke=stuecke.filter(s=>s.l>0&&s.y<H+80);
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92;f.l-=dt}
      funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=50*dt;q.l-=dt*1.1}texte=texte.filter(q=>q.l>0);
      for(const s of spur)s.l-=dt*5;spur=spur.filter(s=>s.l>0).slice(-14);
      wack=Math.max(0,wack-dt);
      g.save();g.clearRect(0,0,W,H);if(wack>0&&!kampfRuhig())g.translate((Math.random()-.5)*14*wack/.35,(Math.random()-.5)*14*wack/.35);
      for(const f of flecken){g.globalAlpha=Math.min(.35,f.l*.15);g.fillStyle=f.f;g.beginPath();for(let j=0;j<9;j++){const a=f.a+j/9*7,rr=f.r*(j%2?.6:1);g.lineTo(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr)}g.closePath();g.fill()}g.globalAlpha=1;
      for(const s of stuecke){g.globalAlpha=Math.max(0,s.l);zeichneKristall(s,true)}g.globalAlpha=1;
      for(const o of flug)zeichneKristall(o,false);
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.fillRect(f.x-3,f.y-3,6,6)}g.globalAlpha=1;
      if(spur.length>1){g.lineCap="round";g.lineJoin="round";
        for(let k=1;k<spur.length;k++){const a=spur[k-1],b=spur[k];g.strokeStyle=`rgba(255,255,255,${b.l})`;g.lineWidth=2+10*b.l*(k/spur.length);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
        g.strokeStyle=fieber?`hsla(${(zeit/4)%360},100%,65%,.9)`:"rgba(122,240,255,.5)";g.lineWidth=fieber?6:3;g.beginPath();spur.forEach((p,k)=>k?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke()}
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.gross?34:26}px "Lilita One",sans-serif`;g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.f;g.fillText(q.t,q.x,q.y)}
      for(const q of blitze){g.save();g.translate(q.x,q.y);g.rotate(q.w);g.globalAlpha=q.l/.18;g.fillStyle="#fff";g.shadowColor="#fff";g.shadowBlur=20;g.fillRect(-q.R*2.2,-3,q.R*4.4,6);g.restore()}
      g.globalAlpha=1;g.restore();
      if(rot>0){g.fillStyle=`rgba(255,40,40,${rot*.6})`;g.fillRect(0,0,W,H)}},
    /* COM: trifft je nach Stufe einen Teil der Kristalle, ab und zu ein Virus */
    com(w,dt,v){w._z=(w._z||0)+dt*1000;w._n=w._n||0;const st=comStufe();
      while(w._n<plan.length&&plan[w._n].t+700<=w._z){const p=plan[w._n++],rr=Math.random();
        if(p.art==="virus"){if(rr<.22-st*.025)v=Math.max(0,v-5)}else if(rr<.5+st*.075)v+=pkt(p.art)}
      return v},
  }};

/* --- 3) BOSS-ALARM: Vier Bosse, jeder mit eigenem Prinzip. Alle Kinder kämpfen gemeinsam (Schaden = Summe aller).
   Was der Boss tut, läuft auf jedem Gerät für sich; geteilt wird nur der Schaden. Wer nicht abwehrt, ist kurz betäubt. --- */
const BOSSE=[
  {name:"BUG-KÖNIG",typ:"kaefer",f:"#4a2fb0",f2:"#7a5af5",regel:"Zerquetscht den Käfer-Schwarm! Leuchtet die Krone: Volltreffer!"},
  {name:"GLITCH-GOLEM",typ:"golem",f:"#2a6f86",f2:"#35b6d6",regel:"Panzer zerschlagen, dann auf den Kern! Faust kommt: Schild tippen!"},
  {name:"SPAM-TITAN",typ:"brief",f:"#f6f5fb",f2:"#ff5a4f",regel:"Spam-Bomben abfangen, bevor sie einschlagen! Maul offen: Volltreffer!"},
  {name:"VIRUS-HYDRA",typ:"hydra",f:"#19b48f",f2:"#7ee2b8",regel:"Haut auf die Köpfe! Aber nie auf den Stachel-Kopf!"}];
const HY_PLATZ=[[-1.05,-.05],[-.6,-.6],[0,-.85],[.6,-.6],[1.05,-.05]];
const GO_PLATTEN=[[-.42,.12],[.42,.12],[0,.36],[-.4,.68],[.4,.68]];
function bossMalen(g,B,x,y,s,zeit,flinch,wut,st){const fl=flinch>0?(Math.random()-.5)*14:0,T="#1f2340";
  g.save();g.translate(x+fl,y);const sk=1-flinch*.15;g.scale(sk,2-sk);
  if(st?.ko){g.globalAlpha=Math.max(0,1-st.ko*.9)}
  g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.ellipse(0,s*1.15,s*.95,s*.13,0,0,7);g.fill();
  g.strokeStyle=T;g.lineWidth=7;g.lineCap="round";g.lineJoin="round";
  const auge=(ax,ay,r,farbe)=>{g.fillStyle="#fff";g.beginPath();g.ellipse(ax,ay,r,r*.95,0,0,7);g.fill();g.lineWidth=5;g.stroke();
    const bl=(zeit%3200)<120;if(bl){g.lineWidth=6;g.beginPath();g.moveTo(ax-r,ay);g.lineTo(ax+r,ay);g.stroke();return}
    g.fillStyle=farbe;g.beginPath();g.arc(ax+(Math.sin(zeit/700)*r*.25),ay+r*.15,r*.48,0,7);g.fill()};
  const glanz=(gx,gy,gr)=>{g.fillStyle="rgba(255,255,255,.45)";g.beginPath();g.ellipse(gx,gy,gr,gr*.55,-.6,0,7);g.fill()};
  if(B.typ==="kaefer"){
    for(let k=-1;k<=1;k+=2)for(let j=0;j<3;j++){g.beginPath();g.moveTo(k*s*.6,s*(.05+j*.3));g.lineTo(k*s*(1.05+.1*Math.sin(zeit/140+j*2)),s*(.1+j*.32));g.lineTo(k*s*1.18,s*(.35+j*.32));g.stroke()}
    g.fillStyle=wut?"#7a2a8a":B.f;g.beginPath();g.ellipse(0,s*.35,s*.8,s*.74,0,0,7);g.fill();g.stroke();
    g.beginPath();g.moveTo(0,-s*.3);g.lineTo(0,s*1.05);g.stroke();
    g.fillStyle=B.f2;[[-.38,.25,.16],[.34,.55,.2],[.3,.05,.11],[-.3,.72,.12]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*s,b*s,c*s,0,7);g.fill()});
    glanz(-s*.4,s*.05,s*.22);
    g.fillStyle=wut?"#7a2a8a":B.f;g.beginPath();g.ellipse(0,-s*.42,s*.56,s*.42,0,0,7);g.fill();g.stroke();
    if(st?.krone>0){g.fillStyle=`rgba(255,210,63,${.35+.25*Math.sin(zeit/60)})`;g.beginPath();g.arc(0,-s*.92,s*.42,0,7);g.fill()}
    g.fillStyle="#ffd23f";g.beginPath();g.moveTo(-s*.4,-s*.72);[-.3,-.15,0,.15,.3].forEach((a,k)=>g.lineTo(a*s,-s*(k%2?.82:1.1)));g.lineTo(s*.4,-s*.72);g.closePath();g.fill();g.stroke();
    g.fillStyle="#ff5a4f";g.beginPath();g.arc(0,-s*.86,s*.06,0,7);g.fill();
    [-1,1].forEach(k=>{auge(k*s*.21,-s*.45,s*.14,wut?"#ff5a4f":"#1f2340");g.lineWidth=7;g.beginPath();g.moveTo(k*s*.38,-s*(wut?.68:.63));g.lineTo(k*s*.06,-s*.57);g.stroke()});
    g.fillStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(-s*.22,-s*.24);for(let k=0;k<=6;k++)g.lineTo(-s*.22+k*s*.44/6,-s*(k%2?.15:.24));g.lineTo(s*.22,-s*.24);g.closePath();g.fill();g.stroke()}
  else if(B.typ==="golem"){
    const faust=st?.faust||0;
    [-1,1].forEach(k=>{const hoch=k===1?faust:0;g.save();g.translate(k*s*.85,s*.05);g.rotate(k*(.25-hoch*2.2));
      g.fillStyle=B.f;g.fillRect(-s*.16,0,s*.32,s*.62);g.strokeRect(-s*.16,0,s*.32,s*.62);
      g.fillStyle=hoch>.3?"#ff7a5a":"#8a94a8";g.fillRect(-s*.22,s*.58,s*.44,s*.34);g.strokeRect(-s*.22,s*.58,s*.44,s*.34);g.restore()});
    g.fillStyle=wut?"#7a3b3b":B.f;g.fillRect(-s*.72,-s*.2,s*1.44,s*1.15);g.strokeRect(-s*.72,-s*.2,s*1.44,s*1.15);
    g.fillStyle="rgba(255,255,255,.12)";for(let k=0;k<6;k++)g.fillRect(-s*.66+(k%3)*s*.46,-s*.14+Math.floor(k/3)*s*.55,s*.4,s*.06);
    /* Kern */
    const offen=st?st.kern>0:false,pk=1+Math.sin(zeit/70)*.12;
    g.fillStyle=offen?"#ffd23f":"#3b3f63";g.beginPath();g.arc(0,s*.4,s*.2*(offen?pk:1),0,7);g.fill();g.lineWidth=5;g.stroke();
    if(offen){g.fillStyle="rgba(255,210,63,.35)";g.beginPath();g.arc(0,s*.4,s*.36*pk,0,7);g.fill()}
    /* Platten */
    GO_PLATTEN.forEach(([px,py],k)=>{const hp=st?st.platten[k]:3;if(hp<=0)return;const ps=s*.3;
      g.fillStyle=["#6b7488","#8a94a8","#a7b0c2"][hp-1];g.lineWidth=5;g.fillRect(px*s-ps/2,py*s-ps/2,ps,ps);g.strokeRect(px*s-ps/2,py*s-ps/2,ps,ps);
      g.fillStyle=T;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{g.beginPath();g.arc(px*s+a*ps*.32,py*s+b*ps*.32,3,0,7);g.fill()});
      if(hp<3){g.lineWidth=3;g.beginPath();g.moveTo(px*s-ps*.3,py*s-ps*.4);g.lineTo(px*s,py*s);g.lineTo(px*s-ps*.1,py*s+ps*.4);if(hp<2){g.moveTo(px*s,py*s);g.lineTo(px*s+ps*.4,py*s-ps*.15)}g.stroke()}});
    g.lineWidth=7;g.fillStyle=wut?"#7a3b3b":B.f;g.fillRect(-s*.42,-s*.88,s*.84,s*.68);g.strokeRect(-s*.42,-s*.88,s*.84,s*.68);
    g.fillStyle=wut?"#ff5a4f":"#7af0ff";g.shadowColor=g.fillStyle;g.shadowBlur=18;[-1,1].forEach(k=>g.fillRect(k*s*.18-s*.1,-s*.66,s*.2,s*.1));g.shadowBlur=0;
    g.fillStyle=T;g.fillRect(-s*.2,-s*.42,s*.4,s*.08);
    if(flinch>0){g.fillStyle="rgba(122,240,255,.5)";for(let k=0;k<4;k++)g.fillRect((Math.random()-.5)*s*1.6,(Math.random()-.3)*s*1.4,s*(.2+Math.random()*.6),s*.05)}}
  else if(B.typ==="brief"){
    const maul=st?.maul||0;
    [-1,1].forEach(k=>{g.fillStyle="#ff9a2e";g.beginPath();g.moveTo(k*s*.45-s*.12,s*.62);g.lineTo(k*s*.45+s*.12,s*.62);g.lineTo(k*s*.45,s*(.95+.15*Math.sin(zeit/50+k)));g.closePath();g.fill()});
    g.fillStyle=wut?"#ffd6d1":B.f;g.lineWidth=7;g.beginPath();g.roundRect(-s*.9,-s*.5,s*1.8,s*1.15,s*.1);g.fill();g.stroke();
    g.strokeStyle=B.f2;g.lineWidth=6;g.setLineDash([s*.12,s*.08]);g.beginPath();g.roundRect(-s*.82,-s*.42,s*1.64,s*.99,s*.06);g.stroke();g.setLineDash([]);g.strokeStyle=T;
    g.fillStyle="#2a1440";g.lineWidth=6;g.beginPath();g.moveTo(-s*.9,-s*.5);g.lineTo(0,-s*.5+s*.55*maul);g.lineTo(s*.9,-s*.5);g.closePath();
    if(maul>.05){g.fill();g.stroke();if(st?.maulGlut){g.fillStyle=`rgba(255,90,79,${.5+.3*Math.sin(zeit/50)})`;g.beginPath();g.arc(0,-s*.3,s*.18,0,7);g.fill()}}
    g.fillStyle=wut?"#ffb4ab":"#fff";g.lineWidth=6;g.beginPath();g.moveTo(-s*.9,-s*.5);g.lineTo(0,-s*.5-s*.55*maul+s*.5*(1-maul));g.lineTo(s*.9,-s*.5);g.closePath();g.fill();g.stroke();
    g.fillStyle="#fff";for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*s*.12-s*.05,-s*.5+s*.04);g.lineTo(k*s*.12+s*.05,-s*.5+s*.04);g.lineTo(k*s*.12,-s*.5+s*.14);g.closePath();if(maul>.2){g.fill();g.lineWidth=2;g.stroke()}}
    g.font=`900 ${Math.round(s*.42)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";
    [-1,1].forEach(k=>{g.fillStyle=wut?"#d93b31":B.f2;g.lineWidth=6;g.strokeText("@",k*s*.36,s*.18);g.fillText("@",k*s*.36,s*.18)});
    g.lineWidth=7;g.beginPath();g.moveTo(-s*.2,s*.45);g.quadraticCurveTo(0,s*(wut?.36:.52),s*.2,s*.45);g.stroke()}
  else if(B.typ==="hydra"){
    const kp=st?.koepfe||HY_PLATZ.map((p,k)=>({up:k%2?0:1,art:"n"}));
    g.fillStyle=wut?"#8a3b5a":B.f;g.beginPath();g.ellipse(0,s*.72,s*.95,s*.45,0,0,7);g.fill();g.stroke();
    g.fillStyle=B.f2;[[-.5,.65,.12],[.1,.85,.1],[.55,.62,.14]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*s,b*s,c*s,0,7);g.fill()});
    HY_PLATZ.forEach(([px,py],k)=>{const h=kp[k];if(!h||h.up<=0)return;const hx=px*s,hy=py*s+(1-h.up)*s*.5,hr=s*.27*Math.min(1,.4+h.up*.6);
      g.strokeStyle=T;g.lineWidth=s*.2;g.beginPath();g.moveTo(px*s*.4,s*.55);g.quadraticCurveTo(px*s*.7,s*.1+Math.sin(zeit/300+k)*s*.06,hx,hy);g.stroke();
      g.strokeStyle=h.art==="falle"?"#b0372f":h.art==="gold"?"#e0a800":(wut?"#8a3b5a":B.f);g.lineWidth=s*.14;g.stroke();g.strokeStyle=T;g.lineWidth=5;
      if(h.art==="falle"){g.fillStyle="#ff5a4f";for(let j=0;j<8;j++){const a=j/8*Math.PI*2;g.beginPath();g.moveTo(hx+Math.cos(a)*hr*.8,hy+Math.sin(a)*hr*.8);g.lineTo(hx+Math.cos(a+.2)*hr*1.45,hy+Math.sin(a+.2)*hr*1.45);g.lineTo(hx+Math.cos(a+.4)*hr*.8,hy+Math.sin(a+.4)*hr*.8);g.fill();g.stroke()}}
      g.fillStyle=h.art==="falle"?"#d93b31":h.art==="gold"?"#ffd23f":(wut?"#8a3b5a":B.f);g.beginPath();g.arc(hx,hy,hr,0,7);g.fill();g.stroke();glanz(hx-hr*.35,hy-hr*.45,hr*.28);
      if(h.bonk>0){g.lineWidth=6;[-1,1].forEach(j=>{g.beginPath();g.moveTo(hx+j*hr*.5-hr*.15,hy-hr*.25);g.lineTo(hx+j*hr*.5+hr*.15,hy-hr*.05);g.moveTo(hx+j*hr*.5+hr*.15,hy-hr*.25);g.lineTo(hx+j*hr*.5-hr*.15,hy-hr*.05);g.stroke()})}
      else[-1,1].forEach(j=>auge(hx+j*hr*.4,hy-hr*.15,hr*.3,h.art==="falle"?"#ff5a4f":T));
      g.fillStyle="#fff";g.lineWidth=3;g.beginPath();g.moveTo(hx-hr*.4,hy+hr*.35);for(let j=0;j<=4;j++)g.lineTo(hx-hr*.4+j*hr*.2,hy+hr*(j%2?.55:.35));g.closePath();g.fill();g.stroke()})}
  g.restore()}
KAMPF_SPIELE.boss=api=>{
  const r=kampfZufall(api.seed),B=BOSSE[Math.floor(r()*BOSSE.length)],n=api.info.wer.length;
  const HP=Math.round(520*n);
  const meins=api.info.wer.find(w=>w.slot===api.ich),mal=meins?.hinten?2:1;
  api.feld.classList.add("bo",`bo-${B.typ}`);
  api.feld.innerHTML=`<canvas class="kl-cv"></canvas><div class="bo-name">${B.name}</div>
    <div class="bo-team">${api.info.wer.map(w=>`<div class="bo-tm${w.slot===api.ich?" ich":""}" data-s="${w.slot}"><div class="kf-port lebt" style="--lv:${w.slot*.4}s">${kampfFigur(w.tier)}</div><b>0</b></div>`).join("")}</div>
    <div class="bo-combo" hidden></div><div class="bo-banner" hidden></div><div class="bo-stun" hidden><b>💫 BETÄUBT!</b></div><div class="bo-rand"></div>
    <div class="kl-tipp">${B.regel}</div>`;
  const cv=api.feld.querySelector("canvas"),g=cv.getContext("2d");let W=0,H=0;
  const groesse=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  groesse();addEventListener("resize",groesse);
  const $b=s=>api.feld.querySelector(s);
  const hpBar=api.K.el.querySelector(".kf-bosshp i"),hpTxt=api.K.el.querySelector(".kf-bosshp span"),combEl=$b(".bo-combo"),banEl=$b(".bo-banner"),stunEl=$b(".bo-stun");
  const ruhig=kampfRuhig();
  let zeit=0,wert=0,flinch=0,beben=0,combo=0,comboBis=0,stunBis=0,koZeit=0,wutAn=false,rotBlitz=0;
  let funken=[],texte=[],geschosse=[],schuesse=[],kaefer=[],nGe=0;
  const st={krone:0,faust:0,kern:0,platten:[3,3,3,3,3],maul:0,maulGlut:false,koepfe:HY_PLATZ.map(()=>({up:0,ziel:0,art:"n",bis:0,bonk:0})),ko:0};
  const schaden=()=>Object.values(api.W).reduce((a,b)=>a+b,0);
  const bx=()=>W/2,by=()=>H*.44+Math.sin(zeit/600)*8,bs=()=>Math.min(W*.2,H*.32);
  const tempo=()=>wutAn?1.45:1;
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const boom=(x,y,n,farben,kraft=600)=>{if(ruhig)n=Math.min(n,4);for(let k=0;k<n;k++){const a=Math.random()*7,v=kraft*(.3+Math.random()*.7);funken.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5+Math.random()*.4,f:farben[k%farben.length],g:4+Math.random()*6})}};
  /* Treffer: Combo erhöht den Schaden bis ×2 */
  const treffer=(x,y,basis,krit=false)=>{if(koZeit)return;
    combo=zeit<comboBis?combo+1:1;comboBis=zeit+1300;const m=1+Math.min(1,Math.floor(combo/5)*.2);
    const d=Math.round(basis*m*mal*(krit?1:1));wert+=d;api.wert(wert);flinch=krit?.4:.22;if(krit){beben=.35;banner("VOLLTREFFER!","krit")}
    boom(x,y,krit?26:12,krit?["#ffd23f","#fff","#ff7a5a"]:["#ffd23f","#fff"],krit?900:600);
    texte.push({x,y,t:"−"+d,l:1,gross:krit,f:krit?"#ff7a5a":"#ffd23f"});
    if(combo>=3){combEl.hidden=false;combEl.innerHTML=`COMBO <b>×${combo}</b>${m>1?`<i>Schaden ×${m.toFixed(1)}</i>`:""}`;combEl.classList.remove("pop");void combEl.offsetWidth;combEl.classList.add("pop")}};
  const autsch=(t="AUTSCH!")=>{if(koZeit||zeit<stunBis)return;stunBis=zeit+1300;combo=0;combEl.hidden=true;beben=.5;rotBlitz=.5;stunEl.hidden=false;stunEl.querySelector("b").textContent="💫 "+t;
    clearTimeout(stunEl._t);stunEl._t=setTimeout(()=>stunEl.hidden=true,1300)};
  /* Geschosse fliegen auf den Bildschirm zu (z: 0 → 1). Antippen = zerstören, Einschlag = betäubt */
  const schiess=(vx,vy,art,dauer=2200)=>geschosse.push({x0:vx,y0:vy,x1:W*(.15+Math.random()*.7),y1:H*(.3+Math.random()*.55),z:0,v:1/(dauer/1000),art,dreh:Math.random()*6});
  const gPos=q=>{const e=q.z*q.z;return{x:q.x0+(q.x1-q.x0)*q.z,y:q.y0+(q.y1-q.y0)*q.z,r:(14+70*e)}};
  /* Mitspieler-Treffer: kleine Lichtkugel fliegt von ihrem Bild zum Boss */
  const altW={};api.info.wer.forEach(w=>altW[w.slot]=0);
  const teamTick=()=>{const cb=cv.getBoundingClientRect();
    api.feld.querySelectorAll(".bo-tm").forEach(e=>{const s=+e.dataset.s,v=Math.round(api.W[s]||0);e.querySelector("b").textContent=v;
      if(v>=altW[s]+10){const d=v-altW[s];altW[s]=v;if(s===api.ich)return;const p=e.querySelector(".kf-port"),pb=p.getBoundingClientRect();
        p.classList.remove("jubel");void p.offsetWidth;p.classList.add("jubel");
        if(schuesse.length<14)schuesse.push({x:pb.left+pb.width/2-cb.left,y:pb.top+pb.height/2-cb.top,l:0,d})}})};
  cv.addEventListener("pointerdown",e=>{if(koZeit)return;const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    if(zeit<stunBis){texte.push({x,y,t:"💫",l:.6});return}
    const s=bs();
    for(const q of [...geschosse].sort((a,c)=>c.z-a.z)){const p=gPos(q);if(!q.weg&&Math.hypot(x-p.x,y-p.y)<p.r+16){q.weg=true;treffer(p.x,p.y,q.art==="gift"?7:8);boom(p.x,p.y,10,q.art==="gift"?["#7ee2b8","#19b48f"]:["#ff5a4f","#fff"]);return}}
    if(B.typ==="kaefer"){
      if(st.krone>0&&Math.hypot(x-bx(),y-(by()-s*.9))<s*.45){st.krone=0;treffer(bx(),by()-s*.9,38,true);return}
      for(const k of kaefer)if(!k.weg&&Math.hypot(x-k.x,y-k.y)<k.r+14){k.weg=true;treffer(k.x,k.y,7);boom(k.x,k.y,8,["#7a5af5","#b9a8ff"]);return}}
    else if(B.typ==="golem"){
      if(st.faustZiel&&Math.hypot(x-st.faustZiel.x,y-st.faustZiel.y)<st.faustZiel.r){st.faustZiel=null;st.faust=0;banner("GEBLOCKT!","gut");treffer(x,y,10);return}
      if(st.kern>0&&Math.hypot(x-bx(),y-(by()+s*.4))<s*.32){treffer(bx(),by()+s*.4,9);return}
      for(let k=0;k<5;k++){const [px,py]=GO_PLATTEN[k];if(st.platten[k]>0&&Math.abs(x-(bx()+px*s))<s*.2&&Math.abs(y-(by()+py*s))<s*.2){
        st.platten[k]--;if(st.platten[k]===0){treffer(bx()+px*s,by()+py*s,12);boom(bx()+px*s,by()+py*s,16,["#8a94a8","#6b7488","#fff"],800);
          if(st.platten.every(p=>p<=0)){st.kern=5000;banner("KERN OFFEN!","krit")}}else treffer(bx()+px*s,by()+py*s,5);return}}}
    else if(B.typ==="brief"){
      if(st.maul>.5&&Math.hypot(x-bx(),y-(by()-s*.3))<s*.4){st.maul=0;st.maulGlut=false;treffer(bx(),by()-s*.3,32,true);return}}
    else if(B.typ==="hydra"){
      for(let k=0;k<5;k++){const h=st.koepfe[k];if(h.up<.5||h.bonk>0)continue;const [px,py]=HY_PLATZ[k],hx=bx()+px*s,hy=by()+py*s+(1-h.up)*s*.5;
        if(Math.hypot(x-hx,y-hy)<s*.34){if(h.art==="falle"){h.ziel=0;autsch("STACHEL!");return}
          h.bonk=.6;h.ziel=0;treffer(hx,hy,h.art==="gold"?34:12,h.art==="gold");texte.push({x:hx,y:hy-s*.4,t:"BONK!",l:.8,f:"#fff"});return}}}
    boom(x,y,4,["rgba(255,255,255,.7)"],200)});
  /* Zeitplan der Angriffe je Boss */
  let naechsterAngriff=5000,naechsterSpawn=600,naechsteKrone=4000;
  const angriff=()=>{const s=bs();
    if(B.typ==="kaefer"){banner("⚠ SCHWARM-WELLE!","warn");K2(1000,()=>{for(let k=0;k<(wutAn?11:8);k++)kaefer.push(neuerKaefer(true))})}
    else if(B.typ==="golem"){banner("⚠ FAUST!","warn");st.faust=.01;const z={x:W*(.2+Math.random()*.6),y:H*(.45+Math.random()*.35),r:Math.max(50,s*.42),bis:zeit+1700/tempo(),max:1700/tempo()};st.faustZiel=z}
    else if(B.typ==="brief"){banner("⚠ MAIL-STURM!","warn");st.maul=1;st.maulGlut=true;K2(700,()=>{for(let k=0;k<(wutAn?7:5);k++)K2(k*160,()=>schiess(bx(),by()-s*.3,"spam",2000/tempo()))});K2(2600,()=>{st.maul=0;st.maulGlut=false})}
    else if(B.typ==="hydra"){banner("⚠ GIFT-SPUCKE!","warn");K2(600,()=>{for(let k=0;k<(wutAn?5:3);k++)K2(k*260,()=>{const [px,py]=HY_PLATZ[Math.floor(Math.random()*5)];schiess(bx()+px*s,by()+py*s,"gift",2100/tempo())})})}};
  const plan=[];const K2=(ms,f)=>plan.push({t:zeit+ms,f});
  const neuerKaefer=schnell=>{const s=bs(),a=Math.random()*Math.PI;return{x:bx()+Math.cos(a)*s*.8,y:by()+s*.5,vx:(Math.random()-.5)*80,vy:(schnell?130:70+Math.random()*40)*tempo()*H/650,r:Math.max(20,s*.16),ph:Math.random()*7,f:Math.random()<.2?"#ff7a5a":"#7a5af5"}};
  const zeichneKaefer=k=>{const R=k.r;g.save();g.translate(k.x,k.y);g.rotate(Math.atan2(k.vy,k.vx)-Math.PI/2);g.strokeStyle="#1f2340";g.lineWidth=3;
    for(let j=-1;j<=1;j++)[-1,1].forEach(si=>{g.beginPath();g.moveTo(0,j*R*.5);g.lineTo(si*R*1.2,j*R*.6+Math.sin(zeit/50+k.ph+j)*R*.3);g.stroke()});
    g.fillStyle=k.f;g.lineWidth=3.5;g.beginPath();g.ellipse(0,0,R*.75,R,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(0,-R*.4);g.lineTo(0,R);g.stroke();
    g.fillStyle="#1f2340";g.beginPath();g.arc(0,R*.95,R*.42,0,7);g.fill();g.fillStyle="#fff";[-1,1].forEach(si=>{g.beginPath();g.arc(si*R*.18,R*1.05,R*.12,0,7);g.fill()});g.restore()};
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){
      const sch=schaden(),hp=Math.max(0,HP-sch);
      if(koZeit){dt*=.35}   // Zeitlupe beim K.O.
      zeit+=dt*1000;flinch=Math.max(0,flinch-dt);beben=Math.max(0,beben-dt);rotBlitz=Math.max(0,rotBlitz-dt);const s=bs();
      if(!koZeit&&hp<=0){koZeit=zeit;banner("K.O.!","ko");beben=1;}
      if(koZeit){st.ko=Math.min(1,(zeit-koZeit)/900);if(Math.random()<.5)boom(bx()+(Math.random()-.5)*s*1.6,by()+(Math.random()-.4)*s*1.4,6,["#ffd23f","#ff7a5a","#fff",B.f2],700)}
      if(!wutAn&&hp<HP*.5&&!koZeit){wutAn=true;api.feld.classList.add("wut");banner("WUT-MODUS!","wut");beben=.6}
      if(zeit>=comboBis&&combo){combo=0;combEl.hidden=true}
      for(let k=plan.length-1;k>=0;k--)if(plan[k].t<=zeit){const p=plan.splice(k,1)[0];if(!koZeit)p.f()}
      if(!koZeit&&zeit>=naechsterAngriff){angriff();naechsterAngriff=zeit+(B.typ==="golem"?6500:9000)/tempo()+Math.random()*2000}
      /* je Boss: Grund-Rhythmus */
      if(!koZeit){
        if(B.typ==="kaefer"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(650+Math.random()*500)/tempo();const m=1+Math.floor(Math.random()*2);for(let k=0;k<m;k++)kaefer.push(neuerKaefer(false))}
          if(zeit>=naechsteKrone){st.krone=1800;naechsteKrone=zeit+5500+Math.random()*2500}st.krone=Math.max(0,st.krone-dt*1000)}
        if(B.typ==="golem"){if(st.kern>0){st.kern-=dt*1000;if(st.kern<=0){st.platten=[3,3,3,3,3];banner("PANZER WIEDER DA!","warn")}}
          if(st.faustZiel){st.faust=Math.min(1,st.faust+dt*1.5);if(zeit>=st.faustZiel.bis){st.faustZiel=null;st.faust=0;beben=.6;autsch("ZERQUETSCHT!")}}}
        if(B.typ==="brief"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(1500+Math.random()*900)/tempo();st.maul=Math.max(st.maul,.6);K2(350,()=>schiess(bx(),by()-s*.3,"spam",2500/tempo()));K2(700,()=>{if(!st.maulGlut)st.maul=0})}}
        if(B.typ==="hydra"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(520+Math.random()*420)/tempo();
            const frei=st.koepfe.map((h,k)=>h.ziel===0&&h.up<.1?k:-1).filter(k=>k>=0);
            if(frei.length){const h=st.koepfe[frei[Math.floor(Math.random()*frei.length)]],rr=Math.random();h.art=rr<.14?"falle":rr<.24?"gold":"n";h.ziel=1;h.bis=zeit+(h.art==="gold"?800:1300)/tempo();h.bonk=0}}
          for(const h of st.koepfe){if(h.ziel===1&&zeit>=h.bis)h.ziel=0;h.up+=(h.ziel-h.up)*Math.min(1,dt*14);h.bonk=Math.max(0,h.bonk-dt)}}}
      for(const k of kaefer){k.ph+=dt;k.x+=(k.vx+Math.sin(zeit/200+k.ph)*60)*dt;k.y+=k.vy*dt;if(!k.weg&&k.y>H-24){k.weg=true;if(!koZeit)autsch("GEBISSEN!")}}
      kaefer=kaefer.filter(k=>!k.weg&&k.x>-40&&k.x<W+40);
      for(const q of geschosse){q.z+=q.v*dt;q.dreh+=dt*4;if(!q.weg&&q.z>=1){q.weg=true;const p=gPos(q);boom(p.x,p.y,18,q.art==="gift"?["#7ee2b8","#19b48f"]:["#ff5a4f","#ffd23f"],700);if(!koZeit)autsch(q.art==="gift"?"VERGIFTET!":"SPAM-TREFFER!")}}
      geschosse=geschosse.filter(q=>!q.weg);
      for(const q of schuesse)q.l+=dt*2.2;schuesse=schuesse.filter(q=>{if(q.l>=1){flinch=Math.max(flinch,.12);boom(bx()+(Math.random()-.5)*s*.6,by(),6,["#7af0ff","#fff"],400);if(q.d>=25)texte.push({x:bx()+(Math.random()-.5)*s,y:by()-s*.2,t:"−"+q.d,l:.7,f:"#7af0ff",klein:true});return false}return true});
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy=f.vy*.9+300*dt;f.l-=dt}funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=60*dt;q.l-=dt*1.2}texte=texte.filter(q=>q.l>0);
      if(hpBar){hpBar.style.transform=`scaleX(${hp/HP})`;hpTxt.textContent=`${B.name}: ${Math.ceil(hp)} / ${HP}`;hpBar.parentElement.classList.toggle("wut",wutAn)}
      teamTick();
      /* Zeichnen */
      g.save();g.clearRect(0,0,W,H);
      if(beben>0&&!ruhig)g.translate((Math.random()-.5)*28*beben,(Math.random()-.5)*28*beben);
      bossMalen(g,B,bx(),by(),s*(koZeit?1+st.ko*.3:1),zeit,flinch+(koZeit?.3:0),wutAn,st);
      if(koZeit&&(zeit-koZeit)%200<100){g.globalCompositeOperation="lighter";g.globalAlpha=.4;bossMalen(g,B,bx(),by(),s*(1+st.ko*.3),zeit,0,false,st);g.globalAlpha=1;g.globalCompositeOperation="source-over"}
      if(st.faustZiel){const z=st.faustZiel,p=(z.bis-zeit)/z.max;g.save();g.translate(z.x,z.y);
        g.fillStyle=`rgba(255,90,79,${.18+.12*Math.sin(zeit/60)})`;g.beginPath();g.arc(0,0,z.r*1.7,0,7);g.fill();
        g.strokeStyle="#ff5a4f";g.lineWidth=6;g.setLineDash([14,10]);g.beginPath();g.arc(0,0,z.r*(.9+p*.9),0,7);g.stroke();g.setLineDash([]);
        g.fillStyle="#fff";g.strokeStyle="#1f2340";g.lineWidth=5;g.beginPath();g.arc(0,0,z.r*.75,0,7);g.fill();g.stroke();
        g.font=`${Math.round(z.r*.8)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("🛡️",0,2);
        g.font=`${Math.round(z.r*.36)}px "Lilita One",sans-serif`;g.fillStyle="#fff";g.lineWidth=5;g.strokeText("TIPPEN!",0,z.r*1.15);g.fillText("TIPPEN!",0,z.r*1.15);g.restore()}
      for(const k of kaefer)zeichneKaefer(k);
      for(const q of [...geschosse].sort((a,c)=>a.z-c.z)){const p=gPos(q);g.save();g.translate(p.x,p.y);g.rotate(Math.sin(q.dreh)*.3);
        g.fillStyle=q.z>.7?`rgba(255,90,79,${.25+.2*Math.sin(zeit/40)})`:"rgba(255,255,255,.12)";g.beginPath();g.arc(0,0,p.r*1.35,0,7);g.fill();
        g.strokeStyle="#1f2340";g.lineWidth=Math.max(3,p.r*.09);
        if(q.art==="gift"){g.fillStyle="#3ccf7a";g.beginPath();for(let j=0;j<10;j++){const a=j/10*7,rr=p.r*(j%2?.8:1);g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
          g.fillStyle="#1f2340";[-1,1].forEach(j=>{g.beginPath();g.arc(j*p.r*.3,-p.r*.1,p.r*.13,0,7);g.fill()})}
        else{g.fillStyle="#fff";g.beginPath();g.roundRect(-p.r,-p.r*.68,p.r*2,p.r*1.36,p.r*.15);g.fill();g.stroke();g.beginPath();g.moveTo(-p.r,-p.r*.68);g.lineTo(0,p.r*.1);g.lineTo(p.r,-p.r*.68);g.stroke();
          g.fillStyle="#ff5a4f";g.font=`900 ${Math.round(p.r*.7)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("!",0,p.r*.32)}
        g.restore()}
      for(const q of schuesse){const x=q.x+(bx()-q.x)*q.l,y=q.y+(by()-q.y)*q.l-Math.sin(q.l*Math.PI)*60;g.fillStyle="#7af0ff";g.shadowColor="#7af0ff";g.shadowBlur=16;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.shadowBlur=0}
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*1.8);g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,f.g*f.l+1,0,7);g.fill()}g.globalAlpha=1;
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.gross?46:q.klein?22:32}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=7;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.f||"#ffd23f";g.fillText(q.t,q.x,q.y)}
      g.globalAlpha=1;
      if(rotBlitz>0){g.fillStyle=`rgba(255,40,40,${rotBlitz*.5})`;g.fillRect(-50,-50,W+100,H+100)}
      g.restore()},
    vorbei:()=>koZeit>0&&zeit-koZeit>700,
    /* COM-Mitspieler (nur Lehrkraft-Test): Schaden mit Schwankung, je nach Stufe */
    com(w,dt,v){return v+dt*(9+comStufe()*1.8)*(.6+Math.random()*.8)},
  }};

/* --- 4) KREATUREN-DUELL: Runden-Kampf. Beide wählen gleichzeitig: 🔥 schlägt 🌿, 🌿 schlägt 💧, 💧 schlägt 🔥.
   🛡️ Schild blockt Elemente (nicht zweimal hintereinander), ⚡ Spezial kostet 2 Energie und trifft immer. --- */
const KR_ZUEGE=[{k:"feuer",ic:"🔥",f:"#ff7a3c",n:"Feuer"},{k:"wasser",ic:"💧",f:"#2f9bff",n:"Wasser"},{k:"pflanze",ic:"🌿",f:"#19b48f",n:"Pflanze"},{k:"schild",ic:"🛡️",f:"#9aa3b5",n:"Schild"},{k:"spezial",ic:"⚡",f:"#ffd23f",n:"Spezial"}];
const KR_SCHLAEGT={feuer:"pflanze",pflanze:"wasser",wasser:"feuer"};
function krRunde(a,b){   // Schaden [an a, an b]
  const el=x=>x in KR_SCHLAEGT;
  if(a==="spezial"&&b==="spezial")return[30,30];
  if(a==="spezial")return[el(b)?10:0,b==="schild"?15:35];
  if(b==="spezial"){const r=krRunde(b,a);return[r[1],r[0]]}
  if(a==="schild"||b==="schild")return[0,0];
  if(a===b)return[12,12];
  return KR_SCHLAEGT[a]===b?[0,25]:[25,0];
}
KAMPF_SPIELE.kreatur=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const HP={[ich]:100,[geg.slot]:100},EN={[ich]:1,[geg.slot]:1},LETZT={},ZUG={};let runde=0,phase="wahl",phaseBis=0,meinZug=null,fertig=false;
  const MAXR=8,WAHL=6000,ZEIG=3700,TREFF=1450;
  api.W[ich]=100;api.W[geg.slot]=100;
  api.feld.classList.add("kr");
  api.feld.innerHTML=`<div class="kr-arena">
      <div class="kr-seite geg"><div class="kr-info"><b>${esc(tierInfo(geg.tier).name)}</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div>
        <div class="kr-wesen"><div class="kr-blase"></div><div class="kf-port lebt" style="--lv:.7s">${kampfFigur(geg.tier)}</div><div class="kr-boden"></div></div></div>
      <div class="kr-mitte"><div class="kr-runde"></div><div class="kr-rad" title="Feuer schlägt Pflanze, Pflanze schlägt Wasser, Wasser schlägt Feuer"><span>🔥</span><i>›</i><span>🌿</span><i>›</i><span>💧</span><i>›</i><span>🔥</span></div></div>
      <div class="kr-seite ich"><div class="kr-wesen"><div class="kr-blase"></div><div class="kf-port lebt">${kampfFigur(meins.tier)}</div><div class="kr-boden"></div></div>
        <div class="kr-info"><b>DU</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div></div>
      <canvas class="kr-fx"></canvas><div class="bo-banner" hidden></div>
    </div>
    <div class="kr-wahl"><div class="kr-zeit"><i></i></div><div class="kr-knoepfe">${KR_ZUEGE.map((z,k)=>`<button class="kr-zug" data-z="${z.k}" style="--zf:${z.f}"><span>${z.ic}</span><b>${z.n}</b>${z.k==="spezial"?"<small>2 ⚡</small>":z.k==="schild"?"<small>blockt</small>":""}</button>`).join("")}</div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const seite=s=>s===ich?".kr-seite.ich":".kr-seite.geg";
  const malen=()=>{[ich,geg.slot].forEach(s=>{const e=$f(seite(s));e.querySelector(".kr-hp i").style.transform=`scaleX(${Math.max(0,HP[s])/100})`;
      e.querySelector(".kr-hp").classList.toggle("knapp",HP[s]<=30);
      e.querySelector(".kr-en").innerHTML=[0,1,2,3].map(k=>`<i class="${k<EN[s]?"an":""}">⚡</i>`).join("");});
    api.feld.querySelectorAll(".kr-zug").forEach(b=>{const z=b.dataset.z;
      b.disabled=phase!=="wahl"||meinZug!==null||(z==="spezial"&&EN[ich]<2)||(z==="schild"&&LETZT[ich]==="schild");
      b.classList.toggle("gewaehlt",meinZug===z)});
    $f(".kr-runde").textContent=`RUNDE ${Math.min(runde+1,MAXR)}`};
  const waehle=z=>{if(phase!=="wahl"||meinZug!==null)return;meinZug=z;(ZUG[runde]=ZUG[runde]||{})[ich]=z;api.sende({r:runde,m:KR_ZUEGE.findIndex(x=>x.k===z)});malen();
    $f(".kr-wahl").classList.add("warte")};
  api.feld.querySelectorAll(".kr-zug").forEach(b=>b.onclick=()=>waehle(b.dataset.z));
  /* Tasten 1–5 für Schnelle */
  const taste=e=>{const n=+e.key;if(n>=1&&n<=5){const b=api.feld.querySelectorAll(".kr-zug")[n-1];if(b&&!b.disabled)waehle(b.dataset.z)}};
  addEventListener("keydown",taste);
  const zufallElement=()=>["feuer","wasser","pflanze"][Math.floor(Math.random()*3)];
  /* COM: wählt nach Stufe klüger (kontert, was du oft nimmst) */
  const comWahl=()=>{const st=comStufe(),meine=Object.entries(ZUG).filter(([r])=>+r<runde).map(([,x])=>x[ich]).filter(x=>x in KR_SCHLAEGT);   // nur frühere Runden, nie die aktuelle
    if(EN[geg.slot]>=2&&Math.random()<.35+st*.06)return"spezial";
    if(LETZT[geg.slot]!=="schild"&&Math.random()<.12)return"schild";
    if(meine.length&&Math.random()<.08+st*.1){const oft=meine.sort((a,b)=>meine.filter(x=>x===b).length-meine.filter(x=>x===a).length)[0];return Object.keys(KR_SCHLAEGT).find(k=>KR_SCHLAEGT[k]===oft)||zufallElement()}
    return zufallElement()};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||!KR_ZUEGE[p.m])return;(ZUG[p.r]=ZUG[p.r]||{})[geg.slot]=KR_ZUEGE[p.m].k};
  /* Effekte auf eigener Leinwand: Feuerball, Welle, Blätter-Wirbel, Blitz, Schild-Blase */
  const cv=$f(".kr-fx"),g=cv.getContext("2d"),ar=$f(".kr-arena");let FW=0,FH=0;
  const fxGroesse=()=>{const b=ar.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);FW=b.width;FH=b.height;cv.width=FW*d;cv.height=FH*d;g.setTransform(d,0,0,d,0,0)};
  fxGroesse();addEventListener("resize",fxGroesse);
  const mitte=s=>{const e=$f(seite(s)+" .kr-wesen .kf-port").getBoundingClientRect(),b=ar.getBoundingClientRect();return{x:e.left+e.width/2-b.left,y:e.top+e.height/2-b.top,r:e.width/2}};
  let fx=[],teile=[],revealT=0,zug=null,beben=0;
  const banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.innerHTML=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const FARBE={feuer:["#ff7a3c","#ffd23f","#ff3b1f"],wasser:["#2f9bff","#9fd8ff","#fff"],pflanze:["#19b48f","#7ee2b8","#b8f06a"],spezial:["#ffd23f","#fff","#b9a8ff"],schild:["#9fd8ff","#fff"]};
  const spritz=(x,y,n,farben,kraft=500)=>{if(kampfRuhig())n=Math.min(n,4);for(let j=0;j<n;j++){const w=Math.random()*7,v=kraft*(.3+Math.random()*.7);teile.push({x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v,l:.5+Math.random()*.5,f:farben[j%farben.length],r:3+Math.random()*6})}};
  const krit=(s,runde)=>kampfZufall(api.seed+runde*31+s*7)()<.15;
  const zeige=()=>{const z=ZUG[runde],a=z[ich],b=z[geg.slot];phase="zeig";phaseBis=performance.now()+ZEIG;$f(".kr-wahl").classList.remove("warte");malen();
    let [sa,sb]=krRunde(a,b);const ka=sb>0&&krit(ich,runde),kb=sa>0&&krit(geg.slot,runde);if(ka)sb=Math.round(sb*1.5);if(kb)sa=Math.round(sa*1.5);
    revealT=performance.now();zug={a,b,sa,sb,ka,kb,klash:(a in KR_SCHLAEGT)&&(b in KR_SCHLAEGT),fertig:false};
    /* Sprechblasen: was wurde gewählt? */
    [[ich,a],[geg.slot,b]].forEach(([s,m])=>{const bl=$f(seite(s)+" .kr-blase"),x=KR_ZUEGE.find(q=>q.k===m);bl.innerHTML=`${x.ic} ${x.n}!`;bl.style.setProperty("--zf",x.f);bl.classList.remove("an");void bl.offsetWidth;bl.classList.add("an");
      const w=$f(seite(s)+" .kr-wesen");w.classList.remove("angriff");void w.offsetWidth;if(m!=="schild")w.classList.add("angriff")});
    $f(".kr-wahl").classList.add("zeigt");
    setTimeout(()=>{if(api.K.beendet)return;
      [[ich,sa,ka],[geg.slot,sb,kb]].forEach(([s,d,kr])=>{const e=$f(seite(s)+" .kr-wesen");
        if(d>0){HP[s]-=d;e.classList.remove("treffer");void e.offsetWidth;e.classList.add("treffer");
          e.insertAdjacentHTML("beforeend",`<div class="kr-zahl${kr?" krit":""}">−${d}</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1400)}
        else if((s===ich?b:a)!=="schild"&&(s===ich?a:b)==="schild"){e.insertAdjacentHTML("beforeend",`<div class="kr-zahl blockt">GEBLOCKT!</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1400)}});
      const txt=ka||kb?"KRITISCH!":a==="spezial"&&b==="spezial"?"DOPPEL-BLITZ!":sa===35||sb===35?"VOLLTREFFER!":sa===25||sb===25?"SEHR EFFEKTIV!":sa===12&&sb===12?"GLEICHSTAND!":(a==="schild"||b==="schild")?"GEBLOCKT!":"";
      if(txt)banner(txt,ka||kb||sa>=35||sb>=35?"krit":txt==="GEBLOCKT!"?"gut":"");
      beben=sa+sb>=25?.45:.25;
      [ich,geg.slot].forEach(s=>{const m=s===ich?a:b;if(m==="spezial")EN[s]-=2;LETZT[s]=m;EN[s]=Math.min(3,EN[s]+1);
        const w=$f(seite(s)+" .kr-wesen");w.classList.toggle("schwach",HP[s]>0&&HP[s]<=30);if(HP[s]<=0){w.classList.add("ko");setTimeout(()=>banner("K.O.!","ko"),500)}});
      api.W[ich]=Math.max(0,HP[ich]);api.W[geg.slot]=Math.max(0,HP[geg.slot]);malen()},TREFF)};
  /* Ein Bild der Effekte (t = ms seit Aufdecken) */
  const fxMalen=dt=>{g.clearRect(0,0,FW,FH);beben=Math.max(0,beben-dt);
    g.save();if(beben>0&&!kampfRuhig()){const v=beben*24;g.translate((Math.random()-.5)*v,(Math.random()-.5)*v);ar.style.transform=`translate(${(Math.random()-.5)*v*.5}px,${(Math.random()-.5)*v*.5}px)`}else ar.style.transform="";
    if(zug&&phase==="zeig"){const t=performance.now()-revealT,A=mitte(ich),Bp=mitte(geg.slot),M={x:(A.x+Bp.x)/2,y:(A.y+Bp.y)/2};
      const ziel=(s)=>s===ich?Bp:A;
      [[ich,zug.a,zug.sb],[geg.slot,zug.b,zug.sa]].forEach(([s,m,dGeg])=>{const von=s===ich?A:Bp,nach=ziel(s),C=FARBE[m];
        if(m==="schild"){if(t<TREFF+900){const p=Math.min(1,t/250),R=von.r*1.45*p+Math.sin(t/80)*4;g.save();g.globalAlpha=.85;g.strokeStyle="#9fd8ff";g.lineWidth=6;g.shadowColor="#9fd8ff";g.shadowBlur=24;
          g.beginPath();for(let j=0;j<6;j++){const w=j/6*7+t/600;g.lineTo(von.x+Math.cos(w)*R,von.y+Math.sin(w)*R)}g.closePath();g.stroke();g.globalAlpha=.18;g.fillStyle="#9fd8ff";g.fill();g.restore()}return}
        if(m==="spezial"){if(t>450&&t<TREFF){const p=(t-450)/(TREFF-450),R=10+p*30;g.save();g.fillStyle="#ffd23f";g.shadowColor="#ffd23f";g.shadowBlur=40;g.beginPath();g.arc(von.x,von.y-von.r*1.2,R,0,7);g.fill();g.restore();
            if(Math.random()<.6)spritz(von.x+(Math.random()-.5)*80,von.y-von.r*1.2+(Math.random()-.5)*80,1,C,-60)}
          if(t>=TREFF-150&&t<TREFF+350&&Math.floor(t/60)%2===0){g.save();g.strokeStyle="#fff";g.lineWidth=9;g.shadowColor="#ffd23f";g.shadowBlur=30;g.beginPath();let x=nach.x+(Math.random()-.5)*30,y=0;g.moveTo(x,y);
            while(y<nach.y){y+=FH*.08;x=nach.x+(Math.random()-.5)*70*(1-y/nach.y);g.lineTo(x,Math.min(y,nach.y))}g.stroke();g.strokeStyle="#ffd23f";g.lineWidth=4;g.stroke();g.restore();const gl=g.createRadialGradient(nach.x,nach.y,0,nach.x,nach.y,nach.r*3.5);gl.addColorStop(0,"rgba(255,246,192,.75)");gl.addColorStop(1,"rgba(255,246,192,0)");g.fillStyle=gl;g.beginPath();g.arc(nach.x,nach.y,nach.r*3.5,0,7);g.fill()}
          return}
        /* Elemente: fliegen los, stoßen ggf. in der Mitte zusammen */
        const start=450,klashT=950;if(t<start)return;
        const verliert=zug.klash&&(KR_SCHLAEGT[m]!==(s===ich?zug.b:zug.a));   // nicht gewonnen (verloren oder gleich)
        let x,y,sichtbar=true;
        if(zug.klash){if(t<klashT){const p=(t-start)/(klashT-start);x=von.x+(M.x-von.x)*p;y=von.y+(M.y-von.y)*p-Math.sin(p*Math.PI)*40}
          else if(!verliert&&t<TREFF){const p=(t-klashT)/(TREFF-klashT);x=M.x+(nach.x-M.x)*p;y=M.y+(nach.y-M.y)*p}else sichtbar=false;
          if(!zug.klashBum&&t>=klashT){zug.klashBum=true;spritz(M.x,M.y,30,[...FARBE[zug.a],...FARBE[zug.b]],700);beben=.25}}
        else{if(t<TREFF){const p=(t-start)/(TREFF-start);x=von.x+(nach.x-von.x)*p;y=von.y+(nach.y-von.y)*p-Math.sin(p*Math.PI)*70}else sichtbar=false}
        if(!sichtbar){if(!zug["bum"+s]&&dGeg>0&&t>=TREFF){zug["bum"+s]=true;spritz(nach.x,nach.y,28,C,750)}return}
        g.save();g.translate(x,y);
        if(m==="feuer"){spritz(x,y,2,C,120);const R=26+Math.sin(t/40)*3,gr=g.createRadialGradient(0,0,2,0,0,R*1.4);gr.addColorStop(0,"#fff6c0");gr.addColorStop(.4,"#ffd23f");gr.addColorStop(.75,"#ff7a3c");gr.addColorStop(1,"rgba(255,59,31,0)");
          g.fillStyle=gr;g.beginPath();g.arc(0,0,R*1.4,0,7);g.fill()}
        else if(m==="wasser"){const w=Math.atan2(nach.y-von.y,nach.x-von.x);g.rotate(w);g.strokeStyle="#2f9bff";g.lineWidth=14;g.lineCap="round";g.beginPath();g.arc(-20,0,38,-1.1,1.1);g.stroke();g.strokeStyle="#9fd8ff";g.lineWidth=6;g.beginPath();g.arc(-14,0,38,-1,1);g.stroke();
          if(Math.random()<.8)spritz(x,y,1,C,160)}
        else if(m==="pflanze"){for(let j=0;j<7;j++){const w=t/90+j/7*Math.PI*2,R=24+Math.sin(t/120+j)*6;g.save();g.translate(Math.cos(w)*R,Math.sin(w)*R);g.rotate(w*2);g.fillStyle=C[j%3];g.strokeStyle="#1f2340";g.lineWidth=2.5;
            g.beginPath();g.ellipse(0,0,12,6,0,0,7);g.fill();g.stroke();g.restore()}}
        g.restore()})}
    for(const q of teile){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy=q.vy*.92+200*dt;q.l-=dt}teile=teile.filter(q=>q.l>0);
    for(const q of teile){g.globalAlpha=Math.max(0,Math.min(1,q.l*2));g.fillStyle=q.f;g.beginPath();g.arc(q.x,q.y,q.r*q.l+1,0,7);g.fill()}g.globalAlpha=1;
    g.restore()};
  const neueRunde=()=>{runde++;meinZug=null;phase="wahl";phaseBis=performance.now()+WAHL;malen();$f(".kr-wahl").classList.remove("zeigt");
    api.feld.querySelectorAll(".kr-wesen").forEach(w=>w.classList.remove("angriff"));
    api.feld.classList.remove("neu");void api.feld.offsetWidth;api.feld.classList.add("neu")};
  phaseBis=performance.now()+WAHL;malen();
  let warteSeit=0;
  return{eigeneWerte:true,empfang,
    stopp(){removeEventListener("keydown",taste);removeEventListener("resize",fxGroesse)},
    com(w,dt,v){const z=ZUG[runde]=ZUG[runde]||{};if(phase==="wahl"&&!z[w.slot]&&performance.now()>phaseBis-WAHL+900+Math.random()*2500)z[w.slot]=comWahl();return api.W[w.slot]},
    tick(dt){const now=performance.now(),z=ZUG[runde]=ZUG[runde]||{};fxMalen(dt||.016);
      const bar=$f(".kr-zeit i");$f(".kr-wahl").classList.toggle("eilig",phase==="wahl"&&phaseBis-now<2000);
      $f(".kr-seite.geg").classList.toggle("bereit",phase==="wahl"&&!!z[geg.slot]);
      if(phase==="wahl"){bar.style.transform=`scaleX(${Math.max(0,(phaseBis-now)/WAHL)})`;
        if(now>=phaseBis&&meinZug===null)waehle(EN[ich]>=2&&Math.random()<.3?"spezial":zufallElement());   // nicht gewählt: Zufall
        if(z[ich]&&z[geg.slot]){warteSeit=0;zeige()}
        else if(z[ich]&&now>phaseBis+4000){z[geg.slot]=z[geg.slot]||"schild";}   // Gegner meldet sich nicht
      }else if(phase==="zeig"&&now>=phaseBis){if(HP[ich]<=0||HP[geg.slot]<=0||runde+1>=MAXR){fertig=true}else neueRunde()}},
    vorbei:()=>fertig,
  }};

/* --- 5) QUIZ-PARTY: beide bekommen dieselbe Frage zur selben Zeit. Richtig = Punkte, schneller = mehr Punkte. --- */
/*@@QUIZ@@*/const QUIZ_FRAGEN=[
  ["Womit klickst du auf dem Bildschirm?",["Maus","Drucker","Lautsprecher","Kamera"]],
  ["Welche Taste macht ein Leerzeichen?",["Leertaste","Enter","Shift","Esc"]],
  ["Womit schreibst du einen Großbuchstaben?",["Shift + Buchstabe","Enter + Buchstabe","Leertaste","Doppelklick"]],
  ["Wie öffnest du einen Ordner?",["Doppelklick","Rechtsklick","Leertaste","Bildschirm aus"]],
  ["Wo legst du Dateien ordentlich ab?",["in Ordnern","im Drucker","im Kabel","in der Maus"]],
  ["Welches Passwort ist am sichersten?",["Dr4che!Flug9","123456","passwort","hallo"]],
  ["Wem verrätst du dein Passwort?",["niemandem","dem besten Freund","allen im Chat","dem Fremden"]],
  ["Was ist ein Ausgabegerät?",["Bildschirm","Maus","Tastatur","Mikrofon"]],
  ["Was ist ein Eingabegerät?",["Tastatur","Lautsprecher","Drucker","Bildschirm"]],
  ["Welche Taste löscht nach links?",["Rücktaste ⌫","Entf","Enter","Tab"]],
  ["Was bedeutet „speichern“?",["sichern für später","löschen","drucken","ausschalten"]],
  ["Was gehört NICHT zum Computer?",["Fahrradklingel","Tastatur","Maus","Bildschirm"]],
  ["Wie viele Beine hat eine Spinne?",["8","6","10","4"]],
  ["Ein Fremder will online dein Foto. Was tust du?",["Erwachsenen fragen","sofort schicken","Adresse schicken","Passwort schicken"]],
  ["Was ist das Internet?",["ein weltweites Netz","ein Spiel","eine Maus","ein Drucker"]],
  ["Welche Finger liegen auf F und J?",["die Zeigefinger","die Daumen","die kleinen Finger","die Ringfinger"]],
  ["Welche Taste beendet einen Absatz?",["Enter","Shift","Strg","Alt"]],
  ["Was macht ein Rechtsklick meist?",["öffnet ein Menü","löscht alles","schaltet aus","druckt"]],
  ["Wie heißt der Pfeil auf dem Bildschirm?",["Mauszeiger","Mausfalle","Klickstab","Zeigestock"]],
  ["Woran erkennst du eine Fake-Nachricht oft?",["Druck und Eile","nette Grüße","richtiger Name","kein Link"]],
  ["Was ist ein Virus am Computer?",["ein schädliches Programm","ein Kabel","ein Bildschirm","ein Spiel"]],
  ["Welches Tier ist am schnellsten?",["Gepard","Schnecke","Elefant","Kuh"]],
  ["Wie viele Tage hat eine Woche?",["7","5","10","6"]],
  ["Was ist größer?",["1 Gigabyte","1 Megabyte","1 Kilobyte","1 Byte"]],
];/*@@QUIZENDE@@*/
KAMPF_SPIELE.quiz=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const N=6,FRAGE=7000,ZEIG=2200,FARBEN=["#ff5a4f","#2f9bff","#19b48f","#ffb020"],FORMEN=["▲","●","■","◆"];
  const pool=[...QUIZ_FRAGEN];const fragen=[];
  while(fragen.length<N&&pool.length){const q=pool.splice(Math.floor(r()*pool.length),1)[0];const o=q[1].map((t,k)=>({t,ok:k===0}));
    for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}fragen.push({f:q[0],o})}
  const ANT={};let nr=-1,phase="",phaseBis=0,fertig=false,t0=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("qz");
  api.feld.innerHTML=`<div class="qz-kopf"><span class="qz-nr"></span><div class="qz-zeit"><i></i></div></div>
    <div class="qz-frage"></div><div class="qz-antw"></div>
    <div class="qz-wer"><div class="qz-p ich"><div class="kf-port">${kampfFigur(meins.tier)}</div><span>?</span></div><div class="qz-p geg"><div class="kf-port">${kampfFigur(geg.tier)}</div><span>?</span></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const punkte=ms=>Math.round(100+100*Math.max(0,1-ms/FRAGE));
  const zeigFrage=()=>{nr++;phase="frage";t0=performance.now();phaseBis=t0+FRAGE;const q=fragen[nr];
    $f(".qz-nr").textContent=`FRAGE ${nr+1} / ${fragen.length}`;
    const fr=$f(".qz-frage");fr.textContent=q.f;fr.classList.remove("rein");void fr.offsetWidth;fr.classList.add("rein");
    $f(".qz-antw").innerHTML=q.o.map((o,k)=>`<button class="qz-a" style="--qf:${FARBEN[k]};--d:${k*.07}s" data-k="${k}"><i>${FORMEN[k]}</i><span>${esc(o.t)}</span></button>`).join("");
    api.feld.querySelectorAll(".qz-p>span").forEach(x=>{x.textContent="?";x.className=""});
    api.feld.querySelectorAll(".qz-a").forEach(b=>b.onclick=()=>antworte(+b.dataset.k))};
  const antworte=k=>{if(phase!=="frage")return;const a=ANT[nr]=ANT[nr]||{};if(a[ich]!=null)return;
    const ms=performance.now()-t0;a[ich]={k,ms};api.sende({r:nr,m:k,t:Math.round(ms)});
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;b.classList.toggle("mein",+b.dataset.k===k)});
    $f(".qz-p.ich>span").textContent="✓";$f(".qz-p.ich>span").className="drin"};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number")return;const a=ANT[p.r]=ANT[p.r]||{};if(a[geg.slot]==null){a[geg.slot]={k:p.m,ms:Math.max(0,+p.t||FRAGE)};
    if(p.r===nr){$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}};
  const aufloesen=()=>{phase="zeig";phaseBis=performance.now()+ZEIG;const q=fragen[nr],a=ANT[nr]=ANT[nr]||{};
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;const ok=q.o[+b.dataset.k].ok;b.classList.add(ok?"richtig":"falsch")});
    [[ich,".qz-p.ich"],[geg.slot,".qz-p.geg"]].forEach(([s,sel])=>{const x=a[s],sp=$f(sel+">span");
      if(x&&q.o[x.k].ok){const p=punkte(x.ms);api.W[s]+=p;sp.textContent="+"+p;sp.className="gut"}else{sp.textContent=x?"✗":"–";sp.className="schlecht"}
      if(x){const b=api.feld.querySelector(`.qz-a[data-k="${x.k}"]`);b?.insertAdjacentHTML("beforeend",`<b class="qz-mini">${kampfFigur(s===ich?meins.tier:geg.tier)}</b>`)}})};
  zeigFrage();
  return{eigeneWerte:true,empfang,
    stopp(){},
    com(w,dt,v){const a=ANT[nr]=ANT[nr]||{};if(phase==="frage"&&a[w.slot]==null){a._comT=a._comT||1500+Math.random()*(5200-comStufe()*500);
        if(performance.now()-t0>a._comT){const q=fragen[nr],ok=Math.random()<.5+comStufe()*.07,k=ok?q.o.findIndex(o=>o.ok):[0,1,2,3].filter(i=>!q.o[i].ok)[Math.floor(Math.random()*3)];
          a[w.slot]={k,ms:performance.now()-t0};$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}
      return api.W[w.slot]},
    tick(){const now=performance.now();
      if(phase==="frage"){$f(".qz-zeit i").style.transform=`scaleX(${Math.max(0,(phaseBis-now)/FRAGE)})`;
        const a=ANT[nr]||{};if(now>=phaseBis||(a[ich]&&a[geg.slot]))aufloesen()}
      else if(phase==="zeig"&&now>=phaseBis){if(nr+1>=fragen.length)fertig=true;else zeigFrage()}},
    vorbei:()=>fertig,
  }};

/* --- 6) RÄTSEL-RENNEN: Muster und Zahlenreihen. Wer zuerst 6 Rätsel löst, gewinnt. Falsch = 2 Sekunden Pause. --- */
function raetselBauen(r){const pick=a=>a[Math.floor(r()*a.length)],SYM=["🔴","🔵","🟡","🟢","🟣","🟠"],FORM=["⭐","🌙","☀️","⚡","💎","🍀"];
  const typ=Math.floor(r()*4);let reihe,loes,falsch;
  if(typ===0){const a=pick(SYM),b=pick(SYM.filter(x=>x!==a)),c=pick(SYM.filter(x=>x!==a&&x!==b)),m=r()<.5?[a,b]:[a,b,c];reihe=Array.from({length:6},(_,i)=>m[i%m.length]);loes=m[6%m.length];falsch=SYM.filter(x=>x!==loes)}
  else if(typ===1){const s=2+Math.floor(r()*8),d=pick([2,3,4,5,10]);reihe=[0,1,2,3].map(i=>s+i*d);loes=s+4*d;falsch=[loes+1,loes-d+1,loes+d,loes-1,loes+2].filter(x=>x!==loes)}
  else if(typ===2){const s=1+Math.floor(r()*3),f=pick([2,3]);reihe=[0,1,2,3].map(i=>s*f**i);loes=s*f**4;falsch=[loes+s,loes-f,reihe[3]*2+1,loes+f].filter(x=>x!==loes)}
  else{const a=pick(FORM),b=pick(FORM.filter(x=>x!==a));reihe=[a,b,b,a,b,b];loes=a;falsch=FORM.filter(x=>x!==a)}
  const opt=[loes,...[...new Set(falsch)].sort(()=>r()-.5).slice(0,3)];for(let i=opt.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opt[i],opt[j]]=[opt[j],opt[i]]}
  return{reihe,loes,opt}}
KAMPF_SPIELE.raetsel=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const ZIEL=6,R=Array.from({length:ZIEL+2},()=>raetselBauen(r));let n=0,sperreBis=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("sp","rr");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div><div class="sp-ziel"></div></div>
    <div class="rr-karte"><div class="rr-reihe"></div><div class="rr-opt"></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const malen=()=>{const q=R[n];if(!q)return;
    $f(".rr-reihe").innerHTML=q.reihe.map((x,i)=>`<span style="--d:${i*.05}s">${x}</span>`).join("")+`<span class="rr-frage">?</span>`;
    $f(".rr-opt").innerHTML=q.opt.map(x=>`<button class="rr-o">${x}</button>`).join("");
    api.feld.querySelectorAll(".rr-o").forEach(b=>b.onclick=()=>{if(performance.now()<sperreBis)return;
      if(String(q.opt[[...b.parentNode.children].indexOf(b)])===String(q.loes)){b.classList.add("richtig");n++;api.wert(n*10);
        const k=$f(".rr-karte");k.classList.remove("weiter");void k.offsetWidth;k.classList.add("weiter");setTimeout(malen,250)}
      else{b.classList.add("falsch");sperreBis=performance.now()+2000;const k=$f(".rr-karte");k.classList.add("gesperrt");setTimeout(()=>k.classList.remove("gesperrt"),2000)}})};
  malen();
  const figIch=$f(".sp-spur.ich .sp-figur"),figGeg=$f(".sp-spur.geg .sp-figur");
  return{
    stopp(){},
    com(w,dt,v){w._t=(w._t||0)+dt;const proR=9-comStufe()*.8;if(w._t>proR*(.7+Math.random()*.6)){w._t=0;return Math.min(ZIEL*10,v+10)}return v},
    tick(){figIch.style.transform=`translateX(calc(${Math.min(1,api.W[ich]/(ZIEL*10))} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${Math.min(1,api.W[geg.slot]/(ZIEL*10))} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[ich]>=ZIEL*10||api.W[geg.slot]>=ZIEL*10,
  }};

/* --- 7) BLITZ-DUELL: Showdown. Auf „JETZT!“ tippen – wer schneller ist, holt die Runde. Zu früh = Runde weg. 5 Runden. --- */
KAMPF_SPIELE.reaktion=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const RUNDEN=5,LANG=5600,r=kampfZufall(api.seed);
  /* Gemeinsamer Plan: wann kommt das Signal, gibt es vorher eine Finte? */
  const plan=Array.from({length:RUNDEN},()=>({sig:1700+r()*2600,finte:r()<.45?.35+r()*.4:0,farbe:["#ffd23f","#7ee2b8","#ff7ac8","#2f9bff"][Math.floor(r()*4)]}));
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  api.feld.classList.add("rx");
  api.feld.innerHTML=`<div class="rx-buehne">
      <div class="rx-fig ich"><div class="kf-port lebt">${kampfFigur(meins.tier)}</div><b>DU</b><span class="rx-zeit"></span></div>
      <div class="rx-mitte"><div class="rx-runde"></div><div class="rx-sig">BEREIT …</div><div class="rx-punkte"></div></div>
      <div class="rx-fig geg"><div class="kf-port lebt" style="--lv:.5s">${kampfFigur(geg.tier)}</div><b>${esc(tierInfo(geg.tier).name)}</b><span class="rx-zeit"></span></div>
    </div><div class="rx-hilfe">Erst bei <b>JETZT!</b> tippen oder Leertaste drücken. Nicht bei der Finte!</div>`;
  const $f=q=>api.feld.querySelector(q),sig=$f(".rx-sig");
  const t0=performance.now();let runde=-1,zustand="warte",sigZeit=0,meins_=null,erg={},fertig=false,auswert=false;
  const punkte=()=>{$f(".rx-punkte").innerHTML=Array.from({length:RUNDEN},(_,k)=>{const e=erg[k];return`<i class="${!e?"":e.s===ich?"ich":e.s===geg.slot?"geg":"leer"}"></i>`}).join("")};
  const setzeSig=(t,kl)=>{sig.textContent=t;sig.className="rx-sig "+kl;void sig.offsetWidth;sig.classList.add("pop")};
  const drueck=()=>{if(fertig||runde<0||meins_!==null)return;const now=performance.now();
    if(zustand==="jetzt"){meins_=Math.round(now-sigZeit);if(!api.istCom(ich))api.K.blitz=api.K.blitz?Math.min(api.K.blitz,meins_):meins_}else if(zustand==="warte"||zustand==="finte"){meins_=-1}else return;
    (erg["m"+runde]=erg["m"+runde]||{})[ich]=meins_;api.sende({r:runde,m:meins_});
    $f(".rx-fig.ich .rx-zeit").textContent=meins_<0?"ZU FRÜH!":`${(meins_/1000).toFixed(3).replace(".",",")} s`;$f(".rx-fig.ich").classList.add(meins_<0?"foul":"drueckt")};
  api.feld.addEventListener("pointerdown",drueck);
  const taste=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();drueck()}};addEventListener("keydown",taste);
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number")return;(erg["m"+p.r]=erg["m"+p.r]||{})[geg.slot]=p.m;
    if(p.r===runde){$f(".rx-fig.geg .rx-zeit").textContent=p.m<0?"ZU FRÜH!":"✓";if(p.m<0)$f(".rx-fig.geg").classList.add("foul")}};
  const comZeit=()=>{const st=comStufe(),pl=plan[runde];if(pl.finte&&Math.random()<.14-st*.015)return-1;return Math.round(250+(6-st)*45+Math.random()*120)};
  const auswerten=()=>{const m=erg["m"+runde]||{},a=m[ich]??9999,b=m[geg.slot]??9999;
    const ok=x=>x>=0&&x<9999;let s=null;
    if(ok(a)&&(!ok(b)||a<b))s=ich;else if(ok(b)&&(!ok(a)||b<a))s=geg.slot;
    erg[runde]={s};if(s!=null){W[s]++;const f=$f(s===ich?".rx-fig.ich":".rx-fig.geg");f.classList.add("sieg");setzeSig(s===ich?"DU!":kampfName(geg.tier)+"!",s===ich?"gewinn":"verlust")}
    else setzeSig("KEINER!","leer");
    $f(".rx-fig.geg .rx-zeit").textContent=b<0?"ZU FRÜH!":b>=9999?"—":`${(b/1000).toFixed(3).replace(".",",")} s`;
    punkte()};
  punkte();
  return{eigeneWerte:true,empfang,
    stopp(){removeEventListener("keydown",taste)},
    com(w,dt,v){if(runde>=0&&zustand!=="pause"){const m=erg["m"+runde]=erg["m"+runde]||{};if(m[w.slot]==null){if(!m._c)m._c=comZeit();
        if(m._c<0&&(zustand==="finte"))m[w.slot]=-1;else if(m._c>0&&zustand==="jetzt"&&performance.now()-sigZeit>=m._c)m[w.slot]=m._c}}return W[w.slot]},
    tick(){const t=performance.now()-t0,nr=Math.floor(t/LANG);if(fertig)return;
      if(nr>=RUNDEN){fertig=true;return}
      if(nr!==runde){runde=nr;meins_=null;auswert=false;zustand="warte";setzeSig("BEREIT …","warte");$f(".rx-runde").textContent=`RUNDE ${runde+1} / ${RUNDEN}`;
        api.feld.querySelectorAll(".rx-fig").forEach(f=>{f.classList.remove("foul","drueckt","sieg");f.querySelector(".rx-zeit").textContent=""});api.feld.classList.remove("blitz")}
      const tr=t-runde*LANG,pl=plan[runde];
      if(zustand==="warte"&&pl.finte&&tr>=pl.sig*pl.finte&&tr<pl.sig*pl.finte+500){zustand="finte";setzeSig(["JE…","JETZ…","J-JA?","WAR…"][runde%4],"finte")}
      else if(zustand==="finte"&&tr>=pl.sig*pl.finte+500){zustand="warte";setzeSig("…","warte")}
      if((zustand==="warte"||zustand==="finte")&&tr>=pl.sig){zustand="jetzt";sigZeit=performance.now();setzeSig("JETZT!","jetzt");sig.style.setProperty("--rf",pl.farbe);api.feld.classList.add("blitz")}
      if(!auswert&&zustand==="jetzt"&&(tr>=pl.sig+1500||(erg["m"+runde]&&erg["m"+runde][ich]!=null&&erg["m"+runde][geg.slot]!=null))){auswert=true;zustand="pause";auswerten()}
      if(!auswert&&zustand!=="jetzt"&&erg["m"+runde]&&erg["m"+runde][ich]===-1&&erg["m"+runde][geg.slot]===-1){auswert=true;zustand="pause";auswerten()}},
    vorbei:()=>fertig,
  }};

/* --- 8) HÜPF-LAUF: Läufer mit Sprüngen (Doppelsprung). Strecke für beide gleich, der Gegner läuft als Geist mit. --- */
KAMPF_SPIELE.lauf=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const r=kampfZufall(api.seed);
  api.feld.classList.add("lf");
  api.feld.innerHTML=`<canvas class="kl-cv"></canvas><div class="lf-fig geist"><span class="lf-lbl">vorne</span><div class="kf-port">${kampfFigur(geg.tier)}</div></div><div class="lf-fig ich"><div class="kf-port">${kampfFigur(meins.tier)}</div></div><div class="bo-banner" hidden></div><div class="kl-tipp">${matchMedia("(pointer:coarse)").matches?"Tippen":"Leertaste oder Klick"} = springen, zweimal = Doppelsprung!</div>`;
  const cv=api.feld.querySelector("canvas"),g=cv.getContext("2d");let W=0,H=0;
  const groesse=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  groesse();addEventListener("resize",groesse);
  const banEl=api.feld.querySelector(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1300)};
  /* Strecke in Welt-Einheiten (1 = Bodenhöhe-Abstand). Hindernisse: bug (springen), hoch (Doppelsprung), luecke; Münzen </> in der Luft */
  const strecke=[];let x=14;
  while(x<900){const z=r(),art=z<.5?"bug":z<.72?"hoch":z<.86?"luecke":"block";strecke.push({x,art,b:art==="luecke"?2.2+r()*1.2:art==="hoch"?1:1.1});
    if(r()<.7){const n=3+Math.floor(r()*3),h=1.6+r()*2.4;for(let k=0;k<n;k++)strecke.push({x:x+(k-n/2)*1.1+.5,art:"muenze",h:h+Math.sin(k/(n-1||1)*Math.PI)*1.1})}
    x+=7+r()*7-Math.min(3,x/250)}
  const ICH={y:0,vy:0,sprung:0,stolper:0,dist:0,muenzen:0,tempo:8};
  let zeit=0,funken=[],texte=[],genommen=new Set(),getroffen=new Set(),kam=0;
  const elIch=api.feld.querySelector(".lf-fig.ich"),elG=api.feld.querySelector(".lf-fig.geist");
  const setz=(el,x,y,R,dreh=0)=>{el.style.setProperty("--g",R*2+"px");el.style.transform=`translate(${x-R}px,${y-R}px) rotate(${dreh}rad)`};
  const springe=()=>{if(ICH.stolper>0)return;if(ICH.y<=0.001){ICH.vy=13;ICH.sprung=1;boom(px(),boden(),6,["#fff"])}else if(ICH.sprung===1){ICH.vy=11.5;ICH.sprung=2;boom(px(),boden()-ICH.y*E(),8,["#7af0ff","#fff"])}};
  api.feld.addEventListener("pointerdown",springe);
  const taste=e=>{if(e.key===" "||e.key==="ArrowUp"||e.key==="w"){e.preventDefault();springe()}};addEventListener("keydown",taste);
  const E=()=>Math.min(H/9,W/16);                 // Pixel pro Welt-Einheit
  const boden=()=>H*.78,px=()=>W*.24;
  const boom=(x,y,n,f,k=300)=>{if(kampfRuhig())n=Math.min(n,3);for(let j=0;j<n;j++){const w=Math.random()*7,v=k*(.3+Math.random()*.7);funken.push({x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v-100,l:.5+Math.random()*.4,f:f[j%f.length],r:3+Math.random()*4})}};
  const wert=()=>Math.round(ICH.dist+ICH.muenzen*3);
  return{eigeneWerte:false,
    stopp(){removeEventListener("resize",groesse);removeEventListener("keydown",taste)},
    tick(dt){zeit+=dt*1000;const e=E(),B=boden();
      ICH.tempo=Math.min(15,8+zeit/1000*.16)*(ICH.stolper>0?.35:1);ICH.stolper=Math.max(0,ICH.stolper-dt);
      ICH.dist+=ICH.tempo*dt;ICH.vy-=34*dt;ICH.y+=ICH.vy*dt;
      /* Boden / Lücken */
      const unterLuecke=strecke.some(o=>o.art==="luecke"&&ICH.dist>o.x+.3&&ICH.dist<o.x+o.b-.3);
      if(ICH.y<=0&&!unterLuecke){ICH.y=0;ICH.vy=0;ICH.sprung=0}
      if(ICH.y<-1.2){ICH.y=3;ICH.vy=0;ICH.stolper=1.1;banner("PLUMPS!","warn");ICH.sprung=1}
      for(let k=0;k<strecke.length;k++){const o=strecke[k];if(o.x<ICH.dist-3)continue;if(o.x>ICH.dist+2)break;
        if(o.art==="muenze"){if(!genommen.has(k)&&Math.abs(o.x-ICH.dist)<.7&&Math.abs(o.h-(ICH.y+.6))<.9){genommen.add(k);ICH.muenzen++;boom(px(),B-(ICH.y+.6)*e,6,["#ffd23f","#fff"]);texte.push({x:px(),y:B-(ICH.y+1.4)*e,t:"+3",l:.8})}}
        else if(o.art!=="luecke"&&!getroffen.has(k)){const hoeh=o.art==="hoch"?2.6:o.art==="block"?1.2:.9;if(Math.abs(o.x-ICH.dist)<.65&&ICH.y<hoeh){getroffen.add(k);ICH.stolper=.9;
          boom(px(),B-ICH.y*e-e*.5,14,["#ff5a4f","#ffd23f","#fff"],420);banner(o.art==="bug"?"BUG! AUA!":"BUMM!","warn")}}}
      api.wert(wert());
      if(Math.floor(ICH.dist/100)>kam){kam=Math.floor(ICH.dist/100);banner(`${kam*100} m!`,"gut")}
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=600*dt;f.l-=dt}funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=50*dt;q.l-=dt}texte=texte.filter(q=>q.l>0);
      /* Zeichnen: Himmel, Parallax-Stadt aus Code-Blöcken, Boden */
      g.clearRect(0,0,W,H);
      const off=ICH.dist*e;
      [[.15,"rgba(255,255,255,.06)",.35,2.6],[.35,"rgba(31,35,64,.35)",.55,1.6]].forEach(([fak,f,hh,brt])=>{g.fillStyle=f;for(let k=-1;k<14;k++){const bx=((k*W/8-off*fak)%(W*1.75)+W*1.75)%(W*1.75)-W*.25,h=H*hh*(.4+((k*37)%10)/14);g.fillRect(bx,B-h,W/8*brt/2,h)}});
      const Bx=w=>px()+(w-ICH.dist)*e;
      g.fillStyle="#2b1d6e";g.fillRect(0,B,W,H-B);g.fillStyle="#7a5af5";g.fillRect(0,B,W,8);
      g.fillStyle="rgba(255,255,255,.12)";for(let k=0;k<30;k++){const sx=((k*e*2-off)%(W+e*2)+W+e*2)%(W+e*2)-e;g.fillRect(sx,B+22,e*.9,6)}
      for(let k=0;k<strecke.length;k++){const o=strecke[k],sx=Bx(o.x);if(sx<-e*4)continue;if(sx>W+e*4)break;
        if(o.art==="luecke"){g.fillStyle="#140c3a";g.fillRect(sx,B,o.b*e,H-B);g.fillStyle="#ff5a4f";g.fillRect(sx,B,o.b*e,4)}
        else if(o.art==="muenze"){if(genommen.has(k))continue;const y=B-o.h*e,ss=Math.abs(Math.cos(zeit/200+k));g.save();g.translate(sx,y);g.scale(.3+.7*ss,1);g.fillStyle="#ffd23f";g.strokeStyle="#1f2340";g.lineWidth=3;g.beginPath();g.arc(0,0,e*.36,0,7);g.fill();g.stroke();
          g.fillStyle="#1f2340";g.font=`700 ${Math.round(e*.32)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.textBaseline="middle";g.fillText("</>",0,1);g.restore()}
        else if(o.art==="bug"){const y=B-e*.45;g.save();g.translate(sx,y);g.fillStyle=getroffen.has(k)?"#8a8fa8":"#ff5a4f";g.strokeStyle="#1f2340";g.lineWidth=3;
          for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(j*e*.2,0);g.lineTo(j*e*.35,e*.45+Math.sin(zeit/60+j)*3);g.stroke()}
          g.beginPath();g.ellipse(0,0,e*.45,e*.38,0,0,7);g.fill();g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(-e*.18,-e*.08,e*.12,0,7);g.fill();g.fillStyle="#1f2340";g.beginPath();g.arc(-e*.2,-e*.06,e*.06,0,7);g.fill();g.restore()}
        else{const hh=o.art==="hoch"?2.5:1.1;g.fillStyle=o.art==="hoch"?"#35b6d6":"#ffb020";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();g.roundRect(sx-e*.45,B-hh*e,e*.9,hh*e,6);g.fill();g.stroke();
          g.fillStyle="rgba(31,35,64,.7)";g.font=`700 ${Math.round(e*.3)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.fillText(o.art==="hoch"?"{ }":"[ ]",sx,B-hh*e/2+e*.1)}}
      /* Geist des Gegners: Abstand aus Punkten */
      const gd=(api.W[geg.slot]||0)-wert(),gx=Math.max(e*.6,Math.min(W-e*.6,px()+gd*e*.5)),gy=B-e*.6-Math.abs(Math.sin(zeit/180))*e*.25;
      setz(elG,gx,gy,e*.55);elG.querySelector(".lf-lbl").textContent=gd>0?"vorne":"hinten";
      /* ich */
      const iy=B-ICH.y*e-e*.6,lauf=ICH.y<=0?Math.sin(zeit/60)*.12:0;
      g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(px(),B+4,e*.5*(1/(1+ICH.y*.3)),e*.12,0,0,7);g.fill();
      g.strokeStyle="#1f2340";g.lineWidth=5;g.lineCap="round";if(ICH.y<=0)[-1,1].forEach(j=>{g.beginPath();g.moveTo(px()+j*e*.15,iy+e*.45);g.lineTo(px()+j*e*.15+Math.sin(zeit/60*(j))*e*.2,B);g.stroke()});
      elIch.classList.toggle("blink",ICH.stolper>0&&Math.floor(zeit/90)%2===1);
      setz(elIch,px(),iy,e*.62,ICH.sprung===2?zeit/90:lauf);
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}g.globalAlpha=1;
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font='28px "Lilita One",sans-serif';g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle="#ffd23f";g.fillText(q.t,q.x,q.y)}g.globalAlpha=1;
      g.fillStyle="#fff";g.font=`${Math.round(e*.5)}px "Lilita One",sans-serif`;g.textAlign="left";g.lineWidth=6;g.strokeStyle="#1f2340";const tx=`${Math.round(ICH.dist)} m   </> ×${ICH.muenzen}`;g.strokeText(tx,16,e*.8);g.fillText(tx,16,e*.8)},
    /* COM (nur Lehrkraft-Test) */
    com(w,dt,v){const st=comStufe();w._d=(w._d||0)+Math.min(15,8+(w._z=(w._z||0)+dt)*.16)*dt*(.72+st*.05)*(Math.random()<.004?0:1);w._m=(w._m||0)+(Math.random()<dt*(.4+st*.08)?1:0);return Math.round(w._d+w._m*3)},
  }};

/* ============ 07.12.2026: Mini-Schach, Vierer-Blitz, Prompt-Duell, Spielhalle (Schach, Vier gewinnt), Abzeichen ============ */

/* ---- Eigene Symbole statt Emojis ---- */
const KS=(inhalt,px=40)=>`<svg class="kic" viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true"><g stroke="#1f2340" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${inhalt}</g></svg>`;
const KAMPF_IC={
  sprint:'<rect x="4" y="13" width="40" height="24" rx="5" fill="#fff"/><path d="M10 20h4M17 20h4M24 20h4M31 20h7M10 27h4M17 27h14M34 27h4"/><path d="M14 32h20" stroke="#7a5af5"/>',
  klinge:'<path d="M24 4l10 13-10 13-10-13z" fill="#7ee2b8"/><path d="M24 4v26M14 17h20" stroke-width="1.4"/><path d="M5 41L42 29" stroke="#fff" stroke-width="5"/><path d="M5 41L42 29" stroke-width="1.6"/>',
  kreatur:'<path d="M24 5c9 8 15 14 15 23a15 15 0 0 1-30 0c0-6 4-10 6-12 0 5 3 7 5 7-2-6 0-12 4-18z" fill="#ff7a3c"/><path d="M24 26c4 3 7 6 7 10a7 7 0 0 1-14 0c0-4 3-7 7-10z" fill="#ffd23f"/>',
  quiz:'<path d="M8 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-9 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#fff"/><path d="M19.5 16.5a4.5 4.5 0 1 1 6.5 4c-1.6.9-2 1.7-2 3.3" fill="none" stroke-width="3"/><circle cx="24" cy="28.5" r="1.4" fill="#1f2340"/>',
  raetsel:'<path d="M7 7h12a5 5 0 1 1 10 0h12v12a5 5 0 1 0 0 10v12H29a5 5 0 1 0-10 0H7V29a5 5 0 1 1 0-10z" fill="#b9a8ff"/>',
  reaktion:'<path d="M28 3L9 27h13l-4 18 21-26H26z" fill="#ffd23f"/>',
  lauf:'<path d="M5 41h38" stroke-width="3"/><path d="M9 36c7-18 23-18 30 0" fill="none" stroke-dasharray="3 5"/><circle cx="24" cy="15" r="7" fill="#7af0ff"/><path d="M21 14l2 2 4-4" fill="none" stroke-width="2"/>',
  boss:'<path d="M9 22a15 15 0 0 1 30 0v9l-4 5-5-3-6 5-6-5-5 3-4-5z" fill="#8a5bd6"/><path d="M13 12L8 4l9 5M35 12l5-8-9 5" fill="#ffc531"/><circle cx="18" cy="22" r="4.5" fill="#fff"/><circle cx="30" cy="22" r="4.5" fill="#fff"/><circle cx="18" cy="23" r="1.8" fill="#1f2340"/><circle cx="30" cy="23" r="1.8" fill="#1f2340"/>',
  minischach:'<rect x="5" y="5" width="38" height="38" rx="6" fill="#f3eaff"/><path d="M5 18h38M5 30h38M18 5v38M30 5v38" stroke-width="1.4" stroke="#b8a6f0"/><path d="M18 5h12v13H18zM5 18h13v12H5zM30 18h13v12H30zM18 30h12v13H18z" fill="#b8a6f0" stroke="none"/><rect x="5" y="5" width="38" height="38" rx="6" fill="none"/><circle cx="24" cy="17" r="5" fill="#fff"/><path d="M17 36c0-6 3-10 7-11 4 1 7 5 7 11z" fill="#fff"/>',
  vierer:'<rect x="4" y="8" width="40" height="32" rx="6" fill="#2f9bff"/><circle cx="12" cy="31" r="4" fill="#ffd23f"/><circle cx="20" cy="31" r="4" fill="#ffd23f"/><circle cx="28" cy="31" r="4" fill="#ffd23f"/><circle cx="36" cy="31" r="4" fill="#ffd23f"/><circle cx="20" cy="18" r="4" fill="#ff5a4f"/><circle cx="28" cy="18" r="4" fill="#ff5a4f"/><circle cx="36" cy="18" r="4" fill="#fff" stroke-width="1.6"/><circle cx="12" cy="18" r="4" fill="#fff" stroke-width="1.6"/>',
  prompt:'<path d="M6 8h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-8 7v-7H6a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#fff"/><rect x="8" y="14" width="9" height="5" rx="2" fill="#ffd23f" stroke-width="1.6"/><rect x="19" y="14" width="13" height="5" rx="2" fill="#7ee2b8" stroke-width="1.6"/><rect x="8" y="21" width="15" height="5" rx="2" fill="#b9a8ff" stroke-width="1.6"/><path d="M39 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd23f"/>',
  schach:'<path d="M21.5 3h5v5h5v5h-5v4h-5v-4h-5V8h5z" fill="#ffd23f"/><path d="M12 38l-3-14c4-5 10-7 15-7s11 2 15 7l-3 14z" fill="#fff"/><rect x="9" y="38" width="30" height="6" rx="2" fill="#fff"/>',
  vier:'<rect x="4" y="5" width="40" height="38" rx="6" fill="#2f9bff"/><g stroke-width="1.6"><circle cx="12" cy="13" r="3.6" fill="#fff"/><circle cx="20" cy="13" r="3.6" fill="#fff"/><circle cx="28" cy="13" r="3.6" fill="#fff"/><circle cx="36" cy="13" r="3.6" fill="#ff5a4f"/><circle cx="12" cy="21" r="3.6" fill="#fff"/><circle cx="20" cy="21" r="3.6" fill="#fff"/><circle cx="28" cy="21" r="3.6" fill="#ff5a4f"/><circle cx="36" cy="21" r="3.6" fill="#ffd23f"/><circle cx="12" cy="29" r="3.6" fill="#fff"/><circle cx="20" cy="29" r="3.6" fill="#ff5a4f"/><circle cx="28" cy="29" r="3.6" fill="#ffd23f"/><circle cx="36" cy="29" r="3.6" fill="#ffd23f"/><circle cx="12" cy="37" r="3.6" fill="#ff5a4f"/><circle cx="20" cy="37" r="3.6" fill="#ffd23f"/><circle cx="28" cy="37" r="3.6" fill="#ff5a4f"/><circle cx="36" cy="37" r="3.6" fill="#ffd23f"/></g>',
  zufall:'<rect x="7" y="7" width="34" height="34" rx="8" fill="#fff"/><circle cx="16" cy="16" r="3" fill="#1f2340"/><circle cx="32" cy="16" r="3" fill="#1f2340"/><circle cx="24" cy="24" r="3" fill="#1f2340"/><circle cx="16" cy="32" r="3" fill="#1f2340"/><circle cx="32" cy="32" r="3" fill="#1f2340"/>',
  abz:'<path d="M15 3h7l2 9-6 3zM33 3h-7l-2 9 6 3z" fill="#ff5a4f"/><circle cx="24" cy="29" r="15" fill="#ffd23f"/><circle cx="24" cy="29" r="10" fill="#ffe680" stroke-width="1.6"/><path d="M24 22l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#fff" stroke-width="1.6"/>',
  halle:'<path d="M6 20L24 6l18 14v22H6z" fill="#b9a8ff"/><rect x="17" y="27" width="14" height="15" rx="2" fill="#fff"/><circle cx="24" cy="18" r="4" fill="#ffd23f"/>',
  krone:'<path d="M6 36L3 13l11 9 10-15 10 15 11-9-3 23z" fill="#ffd23f"/><rect x="6" y="36" width="36" height="6" rx="2" fill="#ffb020"/><circle cx="24" cy="26" r="3.5" fill="#ff5a4f" stroke-width="1.8"/>',
};
const kampfIc=(a,px=40)=>KS(KAMPF_IC[a]||KAMPF_IC.boss,px);
const kampfKurz=()=>Object.keys(KAMPF_ARTEN).filter(a=>a!=="boss"&&!KAMPF_ARTEN[a].halle);
const kampfHalle=()=>Object.keys(KAMPF_ARTEN).filter(a=>KAMPF_ARTEN[a].halle);
const kampfNm=t=>t.charAt(0)+t.slice(1).toLowerCase().replace(/([- ])(.)/g,(m,z,c)=>z+c.toUpperCase());
/* Läuft gerade eine Stunde dieser Klasse? Die Spielhalle (lange Spiele) öffnet erst danach. */
function kampfInStunde(){if(VS||!sitzung||typeof STUNDENPLAN==="undefined")return false;const b=berlin();
  return STUNDENPLAN.some(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)&&b.min<hm(x.von)+x.min)}

/* ---- Gemeinsamer Zug-Takt für Brettspiele ----
   Züge laufen über den Kampf-Kanal: {r: Zugnummer, m: Zugcode}. Wer am Zug ist, schickt den Zug und wiederholt ihn,
   bis der Gegner weiterzieht (falls eine Nachricht verloren geht). Läuft die Zugzeit ab, ziehen BEIDE Geräte denselben
   Zufallszug (aus dem Seed) – so bleibt das Brett überall gleich, auch wenn jemand nicht reagiert. */
function brettTakt(api,o){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich);
  const T={n:0,seit:performance.now(),post:{},letzt:null,wdh:0,zu:false};
  T.amZug=()=>o.amZug(T.n);
  T.meinZug=()=>!T.zu&&T.amZug()===ich;
  T.ausfuehren=(code,vonMir)=>{if(T.zu)return;const n=T.n,wer=T.amZug();
    if(vonMir){T.letzt={r:n,m:code};T.wdh=performance.now();api.sende({r:n,m:code})}
    T.n++;T.seit=performance.now();o.anwenden(code,wer,n)};
  T.empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||typeof p.r!=="number")return;if(p.r<T.n)return;T.post[p.r]=p.m};
  T.tick=()=>{if(T.zu)return;const now=performance.now(),wer=T.amZug(),zeit=o.zugZeit(wer);
    if(wer!==ich&&T.post[T.n]!=null){const m=T.post[T.n];delete T.post[T.n];if(o.erlaubt(m))T.ausfuehren(m,false)}
    if(T.zu)return;
    if(T.letzt&&now-T.wdh>900&&T.amZug()!==ich){T.wdh=now;api.sende(T.letzt)}
    if(zeit!=null){const ueber=now-T.seit-zeit;
      if(wer===ich&&ueber>=0)T.ausfuehren(o.notZug(T.n),true);
      else if(wer!==ich&&ueber>=12000)T.ausfuehren(o.notZug(T.n),false)}};   // 09.12.: 3,5 s war im Schul-WLAN zu knapp → Bretter liefen auseinander
  T.com=(w)=>{if(T.zu||T.amZug()!==w.slot||!api.istCom(w.slot))return;
    if(!T.comBis)T.comBis=performance.now()+(o.comDenk?.()??(900+Math.random()*1600));
    if(performance.now()>=T.comBis){T.comBis=0;T.ausfuehren(o.comZug(),false)}};
  return T}
const brettRest=(ms)=>{const s=Math.max(0,Math.ceil(ms/1000));return s>=60?`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`:String(s)};

/* ---- Schach-Regeln (5×5 Mini oder 8×8) ----
   Figuren: B Bauer, S Springer, L Läufer, T Turm, D Dame, K König. Farben w/s. Feld = y*N+x, y=0 ist die weiße Grundreihe. Zug = von*100+nach. */
const SCH_WERT={B:1,S:3,L:3,T:5,D:9,K:0};
function schachNeu(gross){const N=gross?8:5,b=Array(N*N).fill(null),reihe=gross?"TSLDKLST":"TSKLT";
  for(let x=0;x<N;x++){b[x]="w"+reihe[x];b[N+x]="wB";b[(N-2)*N+x]="sB";b[(N-1)*N+x]="s"+reihe[x]}
  return{N,b,am:"w",ro:gross?{wK:1,wD:1,sK:1,sD:1}:{},ep:-1,gross}}
function schachPseudo(st,f,nurAngriff){const{N,b}=st,z=[],g=f==="w"?"s":"w",dir=f==="w"?1:-1,auf=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
  for(let i=0;i<N*N;i++){const p=b[i];if(!p||p[0]!==f)continue;const x=i%N,y=(i-x)/N,t=p[1],add=(nx,ny)=>z.push(i*100+ny*N+nx),frei=(nx,ny)=>auf(nx,ny)&&(nurAngriff||!b[ny*N+nx]||b[ny*N+nx][0]===g);
    if(t==="B"){const ny=y+dir;
      if(!nurAngriff&&auf(x,ny)&&!b[ny*N+x]){add(x,ny);const st0=f==="w"?1:N-2;if(st.gross&&y===st0&&!b[(y+2*dir)*N+x])add(x,y+2*dir)}
      for(const dx of[-1,1]){const nx=x+dx;if(!auf(nx,ny))continue;const q=ny*N+nx;if(nurAngriff||(b[q]&&b[q][0]===g)||q===st.ep)add(nx,ny)}}
    else if(t==="S"){for(const[dx,dy]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])if(frei(x+dx,y+dy))add(x+dx,y+dy)}
    else if(t==="K"){for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if((dx||dy)&&frei(x+dx,y+dy))add(x+dx,y+dy);
      if(!nurAngriff&&st.gross&&x===4&&y===(f==="w"?0:7)){const r=y*N;
        if(st.ro[f+"K"]&&!b[r+5]&&!b[r+6]&&b[r+7]===f+"T")add(6,y);
        if(st.ro[f+"D"]&&!b[r+3]&&!b[r+2]&&!b[r+1]&&b[r]===f+"T")add(2,y)}}
    else{const R=t==="T"?[[1,0],[-1,0],[0,1],[0,-1]]:t==="L"?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
      for(const[dx,dy]of R){let nx=x+dx,ny=y+dy;while(auf(nx,ny)){const q=ny*N+nx;if(b[q]){if(nurAngriff||b[q][0]===g)add(nx,ny);break}add(nx,ny);nx+=dx;ny+=dy}}}}
  return z}
const schachAngriff=(st,feld,von)=>feld>=0&&schachPseudo(st,von,true).some(z=>z%100===feld);
function schachZiehe(st,code){const{N}=st,b=st.b.slice(),von=Math.floor(code/100),nach=code%100,p=b[von],f=p[0];let weg=b[nach]||null;
  const x=nach%N,y=(nach-x)/N,vx=von%N;
  if(p[1]==="B"&&nach===st.ep&&!weg){const q=nach-(f==="w"?N:-N);weg=b[q];b[q]=null}
  b[nach]=p;b[von]=null;let umw=false;
  if(p[1]==="B"&&(y===N-1||y===0)){b[nach]=f+"D";umw=true}
  let roch=0;if(p[1]==="K"&&Math.abs(x-vx)===2){const r=y*N;roch=x===6?1:2;if(x===6){b[r+5]=b[r+7];b[r+7]=null}else{b[r+3]=b[r];b[r]=null}}
  const ro={...st.ro};if(p[1]==="K"){ro[f+"K"]=0;ro[f+"D"]=0}
  if(st.gross)[[0,"wD"],[7,"wK"],[56,"sD"],[63,"sK"]].forEach(([q,k])=>{if(von===q||nach===q)ro[k]=0});
  const ep=p[1]==="B"&&Math.abs(nach-von)===2*N?(von+nach)/2:-1;
  return{...st,b,am:f==="w"?"s":"w",ro,ep,weg,umw,roch}}
const schachImSchach=(st,f)=>schachAngriff(st,st.b.indexOf(f+"K"),f==="w"?"s":"w");
function schachLegal(st){const f=st.am,g=f==="w"?"s":"w";
  return schachPseudo(st,f).filter(z=>{const von=Math.floor(z/100),nach=z%100;
    if(st.b[von][1]==="K"&&Math.abs(nach%st.N-von%st.N)===2&&(schachAngriff(st,von,g)||schachAngriff(st,(von+nach)/2,g)))return false;
    return!schachImSchach(schachZiehe(st,z),f)})}
function schachComZug(st,stufe){const L=schachLegal(st);if(!L.length)return null;
  let best=null,bw=-1e9;for(const z of L){const n=schachZiehe(st,z);let w=(n.weg?SCH_WERT[n.weg[1]]*10:0)+(n.umw?60:0)+Math.random()*(26-stufe*3);
    if(!schachLegal(n).length&&schachImSchach(n,n.am))w+=1000;
    /* schützt die eigene Figur? grob: ist das Zielfeld danach angegriffen, Wert abziehen */
    if(stufe>1&&schachAngriff(n,z%100,n.am))w-=SCH_WERT[n.b[z%100][1]]*7;
    if(w>bw){bw=w;best=z}}
  return best}
/* Figuren selbst gezeichnet (Schwarz = dunkles Lila) */
function schachFigur(p){const w=p[0]==="w",f=w?"#fff":"#4a3a9e",s="#1f2340",a=w?"#1f2340":"#fff";
  const P={B:`<circle cx="20" cy="12" r="5.5"/><path d="M13 31c0-6 3-10 7-12 4 2 7 6 7 12z"/>`,
    T:`<path d="M11 7h4v3h3V7h4v3h3V7h4v8l-3 3v13H14V18l-3-3z"/>`,
    L:`<circle cx="20" cy="5.5" r="2.4"/><path d="M20 8c6.5 4 8.5 11 4.5 15.5h-9C11.5 19 13.5 12 20 8z"/><path d="M14.5 31c1-4 2-6 3-7.5h5c1 1.5 2 3.5 3 7.5z"/><path d="M22 13l-3.5 4.5" stroke="${a}"/>`,
    S:`<path d="M13 31c0-5 2-8 5-10-3 1-6 1-8.5-1C9 14 13 8 18 6.5L19 3l3.5 4C28 9 30 15 30 20v11z"/><circle cx="17" cy="12.5" r="1.6" fill="${a}" stroke="none"/><path d="M24 10c2 3 3 6 2.5 10" stroke="${a}" fill="none"/>`,
    D:`<path d="M10 31L7 14l7 8 2.5-12L20 21l3.5-11L26 22l7-8-3 17z"/><circle cx="7" cy="12.5" r="2.2"/><circle cx="16.5" cy="8.5" r="2.2"/><circle cx="23.5" cy="8.5" r="2.2"/><circle cx="33" cy="12.5" r="2.2"/>`,
    K:`<path d="M18 2.5h4v4h4v4h-4v3.5h-4V10.5h-4v-4h4z"/><path d="M11 31L8.5 20c3-4.5 8-6 11.5-6s8.5 1.5 11.5 6L29 31z"/><path d="M14 25h12" stroke="${a}"/>`};
  return`<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="${f}" stroke="${s}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${P[p[1]]}<rect x="9" y="31" width="22" height="5.5" rx="2"/></g></svg>`}
const SCH_NAME={B:"Bauer",S:"Springer",L:"Läufer",T:"Turm",D:"Dame",K:"König"};

/* Schach-Spiel für beide Größen. Mini: 8 s pro Zug, 100 s, Matt oder mehr Punkte gewinnt. Groß: 4 Minuten Bedenkzeit pro Person. */
function schachSpiel(api,gross){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const farbe=s=>s===0?"w":"s",meineF=farbe(ich),N=gross?8:5,ZUG=12000;
  let st=schachNeu(gross),wahl=-1,ziele=[],letzt=null,fertig=false,uhr={0:240000,1:240000},geschl={0:[],1:[]},ergebnis=null;
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  api.feld.classList.add("bs",gross?"bs-gross":"bs-mini");
  const seite=(w,wer)=>`<div class="bs-seite ${wer}"><div class="bs-kopf"><div class="kf-port lebt"${wer==="geg"?' style="--lv:.6s"':""}>${kampfFigur(w.tier)}</div>
      <div><b>${wer==="ich"?"DU":esc(tierInfo(w.tier).name)}</b><span class="bs-farbe ${farbe(w.slot)}">${farbe(w.slot)==="w"?"Weiß":"Lila"}</span></div></div>
      ${gross?`<div class="bs-uhr"></div>`:""}<div class="bs-weg"></div></div>`;
  api.feld.innerHTML=`<div class="bs-tisch">${seite(geg,"geg")}<div class="bs-mitte"><div class="bs-brett${meineF==="s"?" dreh":""}" style="--n:${N}"></div>
      <div class="bs-status"><span class="bs-txt"></span><div class="bs-zeit"><i></i></div></div></div>${seite(meins,"ich")}</div>
    ${gross?`<button class="bs-auf" type="button">Aufgeben</button>`:""}<div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),brett=$f(".bs-brett"),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  /* Felder in Anzeige-Reihenfolge: eigene Seite unten */
  const reihen=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++){const y=meineF==="w"?N-1-r:r,x=meineF==="w"?c:N-1-c;reihen.push(y*N+x)}
  brett.innerHTML=reihen.map(i=>{const x=i%N,y=(i-x)/N;return`<button class="bs-f ${(x+y)%2?"h":"d"}" data-i="${i}" type="button"></button>`}).join("");
  const feldEl=i=>brett.querySelector(`[data-i="${i}"]`);
  const pos=i=>{const k=reihen.indexOf(i);return{c:k%N,r:Math.floor(k/N)}};
  const malen=(anim)=>{const inCheck=schachImSchach(st,st.am),kg=st.b.indexOf(st.am+"K");
    brett.querySelectorAll(".bs-f").forEach(e=>{const i=+e.dataset.i,p=st.b[i];
      e.classList.toggle("wahl",i===wahl);e.classList.toggle("ziel",ziele.includes(i));e.classList.toggle("schlag",ziele.includes(i)&&!!p);
      e.classList.toggle("letzt",!!letzt&&(i===letzt.von||i===letzt.nach));e.classList.toggle("schach",inCheck&&i===kg);
      e.classList.toggle("meins",!!p&&p[0]===meineF&&T.meinZug());
      const html=p?`<span class="bs-fig ${p[0]}">${schachFigur(p)}</span>`:"";if(e._p!==p){e.innerHTML=html;e._p=p}});
    if(anim){const von=pos(anim.von),nach=pos(anim.nach),e=feldEl(anim.nach).querySelector(".bs-fig");
      if(e){e.style.setProperty("--dx",von.c-nach.c);e.style.setProperty("--dy",von.r-nach.r);e.classList.add("zieht")}
      if(anim.weg){const k=document.createElement("i");k.className="bs-knall";feldEl(anim.nach).append(k);setTimeout(()=>k.remove(),700)}}
    [[ich,".bs-seite.ich"],[geg.slot,".bs-seite.geg"]].forEach(([s,sel])=>{const box=$f(sel);
      box.querySelector(".bs-weg").innerHTML=geschl[s].map(p=>`<span class="bs-mini-fig">${schachFigur(p)}</span>`).join("");
      box.classList.toggle("dran",!fertig&&T.amZug()===s);if(gross)box.querySelector(".bs-uhr").textContent=brettRest(uhr[s])})};
  const status=()=>{if(fertig)return;const dran=T.amZug(),t=$f(".bs-txt");
    t.textContent=dran===ich?(schachImSchach(st,st.am)?"Schach! Rette deinen König!":"Du bist dran! Zieh eine Figur."):`${tierInfo(geg.tier).name} überlegt …`;
    $f(".bs-status").classList.toggle("dran",dran===ich)};
  const schluss=(sieger,grund)=>{if(fertig)return;fertig=true;T.zu=true;ergebnis={sieger,grund};
    if(sieger==null){const m=Math.max(W[ich],W[geg.slot]);W[ich]=W[geg.slot]=m}
    else{const v=sieger===ich?geg.slot:ich;W[sieger]=Math.max(W[sieger],W[v]+1)}
    banner(grund,sieger===ich?"gut":sieger==null?"":"krit");$f(".bs-txt").textContent=grund;
    if(sieger!=null){const kg=st.b.indexOf(farbe(sieger===ich?geg.slot:ich)+"K");feldEl(kg)?.classList.add("matt")}
    setTimeout(()=>{T.ende=true},1900)};
  const T=brettTakt(api,{
    amZug:n=>n%2,                                  // Weiß = Platz 0 beginnt
    zugZeit:wer=>gross?uhr[wer]:ZUG,
    erlaubt:m=>schachLegal(st).includes(m),
    notZug:n=>{const L=schachLegal(st);return L[Math.floor(kampfZufall(api.seed+n*131)()*L.length)]},
    comZug:()=>schachComZug(st,comStufe()),
    comDenk:()=>gross?1500+Math.random()*3500:900+Math.random()*2200,
    anwenden:(code,wer,n)=>{const vorher=st;if(gross)uhr[wer]=Math.max(0,uhr[wer]-(performance.now()-zugStart));zugStart=performance.now();
      st=schachZiehe(st,code);wahl=-1;ziele=[];letzt={von:Math.floor(code/100),nach:code%100};
      if(st.weg){geschl[wer].push(st.weg);W[wer]+=SCH_WERT[st.weg[1]]}
      malen({...letzt,weg:st.weg});
      if(st.umw)banner("NEUE DAME!","gut");else if(st.roch)banner("ROCHADE!","");
      const L=schachLegal(st);
      if(!L.length){if(schachImSchach(st,st.am))schluss(wer,wer===ich?"SCHACHMATT! Du gewinnst!":"SCHACHMATT!");else schluss(null,"PATT! Unentschieden.")}
      else if(schachImSchach(st,st.am))banner("SCHACH!","warn");
      else if(st.weg&&SCH_WERT[st.weg[1]]>=3)banner(`${SCH_NAME[st.weg[1]].toUpperCase()} GESCHLAGEN!`,wer===ich?"gut":"warn");
      /* nur noch Könige: Remis */
      if(!fertig&&st.b.filter(Boolean).length===2)schluss(null,"Nur noch die Könige: Unentschieden.");
      status()}});
  let zugStart=performance.now();
  /* Ziehen mit Maus oder Finger (09.12.2026: Kinder wollten die Figuren ziehen, Antippen allein hat bei manchen „nicht funktioniert“).
     Antippen + Zielfeld antippen geht weiter. touch-action:none, damit das iPad beim Ziehen nicht scrollt. */
  let zug=null;
  const unter=(e,von)=>{for(const f of brett.children){if(+f.dataset.i===von)continue;const r=f.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom)return f}return null};   // nach Lage, nicht elementFromPoint (die gezogene Figur liegt darüber)
  const warteHinweis=()=>{if(fertig)return;const sx=$f(".bs-status");sx.classList.remove("wackel");void sx.offsetWidth;sx.classList.add("wackel")};
  brett.addEventListener("pointerdown",e=>{const f=e.target.closest(".bs-f");if(!f)return;if(!T.meinZug())return warteHinweis();const i=+f.dataset.i,p=st.b[i];
    if(!p||p[0]!==meineF)return;
    wahl=i;ziele=schachLegal(st).filter(z=>Math.floor(z/100)===i).map(z=>z%100);malen();
    if(!ziele.length){f.classList.remove("nein");void f.offsetWidth;f.classList.add("nein");return}
    const fig=f.querySelector(".bs-fig");fig?.classList.remove("zieht");zug={i,x:e.clientX,y:e.clientY,fig,weit:false,id:e.pointerId};try{brett.setPointerCapture(e.pointerId)}catch(_){}
    zug.ohneKlick=true});
  brett.addEventListener("pointermove",e=>{if(!zug||e.pointerId!==zug.id)return;const dx=e.clientX-zug.x,dy=e.clientY-zug.y;
    if(!zug.weit&&Math.hypot(dx,dy)<8)return;zug.weit=true;if(zug.fig){zug.fig.classList.add("haengt");zug.fig.style.transform=`translate(${dx}px,${dy}px) scale(1.15)`}
    brett.querySelectorAll(".bs-f.ueber").forEach(x=>x.classList.remove("ueber"));const u=unter(e,zug.i);if(u&&ziele.includes(+u.dataset.i))u.classList.add("ueber")});
  const loslassen=e=>{if(!zug||e.pointerId!==zug.id)return;const z=zug;zug=null;brett.querySelectorAll(".bs-f.ueber").forEach(x=>x.classList.remove("ueber"));
    if(z.fig){z.fig.classList.remove("haengt");z.fig.style.transform=""}
    if(!z.weit)return;   // nur angetippt: Auswahl bleibt, das Zielfeld wird danach angetippt
    brett._kein=Date.now();
    const u=e.type==="pointerup"?unter(e,z.i):null;if(!u||!T.meinZug())return malen();const i=+u.dataset.i;
    if(ziele.includes(i)&&schachLegal(st).includes(z.i*100+i)){T.ausfuehren(z.i*100+i,true);return}
    malen()};
  brett.addEventListener("pointerup",loslassen);brett.addEventListener("pointercancel",loslassen);
  brett.addEventListener("click",e=>{if(Date.now()-(brett._kein||0)<350)return;const f=e.target.closest(".bs-f");if(!f||!T.meinZug())return;const i=+f.dataset.i,p=st.b[i];
    if(p&&p[0]===meineF&&wahl===i&&ziele.length)return;   // gerade per pointerdown gewählt
    if(ziele.includes(i)){const code=wahl*100+i;if(schachLegal(st).includes(code))T.ausfuehren(code,true);return}
    if(p&&p[0]===meineF){wahl=i;ziele=schachLegal(st).filter(z=>Math.floor(z/100)===i).map(z=>z%100);if(!ziele.length){f.classList.remove("nein");void f.offsetWidth;f.classList.add("nein")}}
    else{wahl=-1;ziele=[]}
    malen()});
  if(gross)$f(".bs-auf").onclick=()=>{if(fertig)return;api.sende({r:T.n,m:-1});schluss(geg.slot,"Aufgegeben.")};
  const empfang=p=>{if(p.s===geg.slot&&p.m===-1){schluss(ich,`${tierInfo(geg.tier).name} gibt auf. Du gewinnst!`);return}T.empfang(p)};
  malen();status();
  return{eigeneWerte:true,empfang,
    stopp(){},
    com(w){T.com(w);return W[w.slot]},
    tick(){if(fertig)return;T.tick();if(fertig)return;
      const now=performance.now(),dran=T.amZug();
      if(gross){const rest=uhr[dran]-(now-zugStart);$f(`.bs-seite.${dran===ich?"ich":"geg"} .bs-uhr`).textContent=brettRest(rest);
        $f(`.bs-seite.${dran===ich?"ich":"geg"} .bs-uhr`).classList.toggle("knapp",rest<30000);
        if(rest<=(dran===ich?0:-4000)){uhr[dran]=0;schluss(dran===ich?geg.slot:ich,dran===ich?"Deine Zeit ist um!":"Zeit um! Du gewinnst!")}
        $f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,Math.min(1,rest/240000))})`}
      else{const rest=ZUG-(now-T.seit);$f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,rest/ZUG)})`;$f(".bs-status").classList.toggle("eilig",rest<2500&&dran===ich)}
      if(api.K&&!gross&&api.K.startZeit&&Date.now()-api.K.startZeit>api.dauer-400&&!fertig){
        const a=W[ich],b=W[geg.slot];schluss(a===b?null:a>b?ich:geg.slot,a===b?"Zeit um: Gleichstand!":a>b?"Zeit um: Du hast mehr geschlagen!":"Zeit um: Mehr geschlagen hat "+tierInfo(geg.tier).name+".")}},
    vorbei:()=>!!T.ende,
  }}
KAMPF_SPIELE.minischach=api=>schachSpiel(api,false);
KAMPF_SPIELE.schach=api=>schachSpiel(api,true);

/* ---- Vier in einer Reihe: kurz (6×5, 5 s pro Zug, mehrere Runden) oder lang (7×6, 20 s pro Zug, eine Partie) ---- */
function vierSpiel(api,lang){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const S=lang?7:6,Z=lang?6:5,ZUG=lang?20000:5000;
  let g,runde=0,startN=0,beginner=0,pause=0,fertig=false,gewinnLinie=null,zuege=0;
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  const neu=()=>{g=Array.from({length:S},()=>[]);gewinnLinie=null;zuege=0};neu();
  api.feld.classList.add("vg",lang?"vg-lang":"vg-kurz");
  const kopf=(w,wer)=>`<div class="vg-seite ${wer}"><div class="kf-port lebt"${wer==="geg"?' style="--lv:.6s"':""}>${kampfFigur(w.tier)}</div><b>${wer==="ich"?"DU":esc(tierInfo(w.tier).name)}</b><i class="vg-stein s${w.slot}"></i></div>`;
  api.feld.innerHTML=`<div class="vg-tisch">${kopf(meins,"ich")}<div class="vg-mitte"><div class="vg-runde"></div>
      <div class="vg-brett" style="--s:${S};--z:${Z}"><div class="vg-vorschau"></div>${Array.from({length:S},(_,x)=>`<button class="vg-spalte" data-x="${x}" type="button" aria-label="Spalte ${x+1}">${Array.from({length:Z},(_,y)=>`<span class="vg-loch" data-y="${Z-1-y}"></span>`).join("")}</button>`).join("")}</div>
      <div class="bs-status vg-status"><span class="bs-txt"></span><div class="bs-zeit"><i></i></div></div></div>${kopf(geg,"geg")}</div><div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const frei=()=>[...Array(S).keys()].filter(x=>g[x].length<Z);
  const sieg=(x,y,s)=>{for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const L=[[x,y]];
      for(const k of[1,-1]){let a=x+dx*k,b=y+dy*k;while(a>=0&&a<S&&g[a][b]===s){L.push([a,b]);a+=dx*k;b+=dy*k}}
      if(L.length>=4)return L}return null};
  const zelle=(x,y)=>$f(`.vg-spalte[data-x="${x}"] .vg-loch[data-y="${y}"]`);
  const malen=()=>{api.feld.querySelectorAll(".vg-spalte").forEach(sp=>{const x=+sp.dataset.x;sp.disabled=!T.meinZug()||pause>0||g[x].length>=Z});
    $f(".vg-runde").textContent=lang?"":`RUNDE ${runde+1}  ·  ${W[ich]} : ${W[geg.slot]}`;
    $f(".vg-seite.ich").classList.toggle("dran",!pause&&!fertig&&T.amZug()===ich);$f(".vg-seite.geg").classList.toggle("dran",!pause&&!fertig&&T.amZug()===geg.slot);
    const t=$f(".bs-txt");if(!pause&&!fertig)t.textContent=T.amZug()===ich?"Du bist dran! Tipp auf eine Spalte.":`${tierInfo(geg.tier).name} ist dran …`;
    $f(".vg-status").classList.toggle("dran",!pause&&T.amZug()===ich)};
  const T=brettTakt(api,{
    amZug:n=>(beginner+(n-startN))%2===0?0:1,
    zugZeit:()=>pause>0?null:ZUG,
    erlaubt:m=>m>=0&&m<S&&g[m].length<Z,
    notZug:n=>{const F=frei();const r=kampfZufall(api.seed+n*53)();const mitte=F.sort((a,b)=>Math.abs(a-(S-1)/2)-Math.abs(b-(S-1)/2));return mitte[Math.floor(r*r*mitte.length)]},
    comZug:()=>{const F=frei(),s=T.amZug(),o=1-s,st=comStufe();
      for(const x of F){g[x].push(s);const w=sieg(x,g[x].length-1,s);g[x].pop();if(w)return x}
      if(Math.random()<.5+st*.08)for(const x of F){g[x].push(o);const w=sieg(x,g[x].length-1,o);g[x].pop();if(w)return x}
      const m=F.slice().sort((a,b)=>Math.abs(a-(S-1)/2)-Math.abs(b-(S-1)/2)+(Math.random()-.5)*3);return m[0]},
    comDenk:()=>lang?1200+Math.random()*2500:500+Math.random()*1500,
    anwenden:(x,wer)=>{const y=g[x].length;g[x].push(wer);zuege++;
      const c=zelle(x,y);c.innerHTML=`<i class="vg-stein s${wer}" style="--f:${Z-y}"></i>`;
      const L=sieg(x,y,wer);
      if(L){gewinnLinie=L;L.forEach(([a,b])=>zelle(a,b).classList.add("sieg"));W[wer]+=1;
        banner(wer===ich?"VIER IN REIHE!":`${kampfName(geg.tier)} HAT VIER!`,wer===ich?"gut":"warn");rundeEnde()}
      else if(!frei().length){banner("UNENTSCHIEDEN!","");rundeEnde()}
      malen()}});
  const rundeEnde=()=>{if(lang){fertig=true;T.zu=true;$f(".bs-txt").textContent=gewinnLinie?"Partie vorbei!":"Brett voll: Unentschieden!";setTimeout(()=>{T.ende=true},1900);return}
    pause=performance.now()+1900};
  const naechste=()=>{pause=0;runde++;beginner=runde%2;startN=T.n;neu();
    api.feld.querySelectorAll(".vg-loch").forEach(l=>{l.innerHTML="";l.classList.remove("sieg")});
    const b=$f(".vg-brett");b.classList.remove("neu");void b.offsetWidth;b.classList.add("neu");T.seit=performance.now();malen()};
  /* Vorschau-Stein über der Spalte */
  const vs=$f(".vg-vorschau");
  api.feld.querySelectorAll(".vg-spalte").forEach(sp=>{sp.onpointerenter=()=>{vs.style.setProperty("--x",sp.dataset.x);vs.classList.toggle("an",T.meinZug()&&!pause)};
    sp.onclick=()=>{if(!T.meinZug()||pause)return;const x=+sp.dataset.x;if(g[x].length<Z){vs.classList.remove("an");T.ausfuehren(x,true)}}});
  $f(".vg-brett").onpointerleave=()=>vs.classList.remove("an");
  vs.innerHTML=`<i class="vg-stein s${ich}"></i>`;
  malen();
  return{eigeneWerte:true,empfang:p=>T.empfang(p),
    stopp(){},
    com(w){if(!pause)T.com(w);return W[w.slot]},
    tick(){if(fertig)return;const now=performance.now();
      if(pause){if(now>=pause)naechste();return}
      T.tick();const rest=ZUG-(now-T.seit);$f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,rest/ZUG)})`;
      $f(".vg-status").classList.toggle("eilig",rest<(lang?5000:2000)&&T.amZug()===ich)},
    vorbei:()=>!!T.ende,
  }}
KAMPF_SPIELE.vierer=api=>vierSpiel(api,false);
KAMPF_SPIELE.vier=api=>vierSpiel(api,true);

/* ---- PROMPT-DUELL: beide bekommen denselben Auftrag und bauen einen Prompt aus Bausteinen (kein freies Tippen).
   Jeder Baustein hat einen Wert (2 gut, 1 geht so, 0 schwach) und einen Grund. Die KI ist simuliert: Je besser der Prompt,
   desto besser die vorbereitete Antwort. 3 Runden. */
const PROMPT_TEILE=["Rolle","Auftrag","Details","Form","Für wen"];
/*@@PROMPT@@*/const PROMPT_AUFGABEN=[
  {ziel:"Die KI soll dir drei Fakten über den Mars nennen.",o:[
    [["Du bist Weltraum-Profi.",2,"passende Rolle"],["Du bist Koch.",0,"Rolle passt nicht"],["Du bist schlau.",1,"zu allgemein"]],
    [["Nenne 3 Fakten über den Mars.",2,"klarer Auftrag"],["Erzähl was über Planeten.",1,"zu ungenau"],["Mach irgendwas.",0,"kein Auftrag"]],
    [["Mit Zahlen und Vergleichen.",2,"genaue Details"],["Irgendwie spannend.",1,"wenig genau"],["Egal wie.",0,"keine Details"]],
    [["Als Liste mit 3 Punkten.",2,"klare Form"],["Als langer Text.",1,"Form unpraktisch"],["Als Rätsel ohne Lösung.",0,"Form passt nicht"]],
    [["Für Kinder in meiner Klasse.",2,"passt zur Zielgruppe"],["Für Profis an der Uni.",0,"zu schwer"],["Für irgendwen.",1,"keine Zielgruppe"]]],
   a:["1. Der Mars ist etwa halb so groß wie die Erde.\n2. Ein Tag dort dauert 24 Stunden und 37 Minuten.\n3. Sein höchster Berg ist fast dreimal so hoch wie der Mount Everest.","Der Mars ist ein Planet. Er ist rot und weit weg. Es gibt dort Berge und Staub. Viele finden ihn spannend.","Planeten sind toll! Es gibt viele davon. Hier ist ein Rätsel: Was ist rot? Rate mal!"]},
  {ziel:"Die KI soll dir einen Tipp für ein sicheres Passwort geben.",o:[
    [["Du bist IT-Sicherheits-Profi.",2,"passende Rolle"],["Du bist ein Pirat.",0,"Rolle passt nicht"],["Du bist ein Mensch.",1,"zu allgemein"]],
    [["Erkläre, wie ein sicheres Passwort aussieht.",2,"klarer Auftrag"],["Sag was zu Computern.",1,"zu ungenau"],["Rede einfach.",0,"kein Auftrag"]],
    [["Mit einem Beispiel, das man nicht benutzt.",2,"hilfreiches Detail"],["Mit vielen Fachwörtern.",0,"macht es schwer"],["Kurz und knapp.",1,"geht so"]],
    [["In 3 kurzen Schritten.",2,"klare Form"],["Als Witz.",0,"Form passt nicht"],["In einem Absatz.",1,"geht so"]],
    [["Für Kinder, die neu am PC sind.",2,"passt zur Zielgruppe"],["Für Hacker.",0,"falsche Zielgruppe"],["Für alle.",1,"zu allgemein"]]],
   a:["1. Nimm mindestens 12 Zeichen.\n2. Mische Groß- und Kleinbuchstaben, Zahlen und Zeichen.\n3. Bau einen Satz um, z. B. „Mein Drache fliegt um 7!“ → MDfu7! (nur als Beispiel, nicht benutzen).","Passwörter sollten sicher sein. Benutze am besten keine einfachen Wörter. Das ist wichtig.","Computer sind Maschinen. Manche sind schnell. Warum ging der Computer zum Arzt? Er hatte einen Virus!"]},
  {ziel:"Die KI soll dir eine Idee für eine kurze Geschichte über einen Roboter geben.",o:[
    [["Du bist Kinderbuch-Autorin.",2,"passende Rolle"],["Du bist Steuerberater.",0,"Rolle passt nicht"],["Du bist kreativ.",1,"zu allgemein"]],
    [["Schreib einen Anfang für eine Roboter-Geschichte.",2,"klarer Auftrag"],["Schreib was.",0,"kein Auftrag"],["Erzähl von Technik.",1,"zu ungenau"]],
    [["Der Roboter verliert seinen Akku im Wald.",2,"genaue Idee"],["Mit Robotern.",1,"wenig genau"],["Ganz egal.",0,"keine Details"]],
    [["In 4 Sätzen.",2,"klare Länge"],["So lang wie möglich.",0,"viel zu lang"],["Ein paar Sätze.",1,"ungenau"]],
    [["Für Kinder ab 10 Jahren.",2,"passt zur Zielgruppe"],["Für Babys.",0,"falsche Zielgruppe"],["Für Leser.",1,"zu allgemein"]]],
   a:["Robo-7 piepte leise: Sein Akku war im Moos verschwunden. Die Bäume wurden dunkel, und seine Lampe flackerte. Da raschelte etwas im Laub. Zwei leuchtende Augen sahen ihn an …","Es war einmal ein Roboter. Er war ein Roboter und machte Roboter-Sachen. Dann war die Geschichte zu Ende.","Technik ist überall. Es gibt Handys, Computer und Maschinen. Ende."]},
  {ziel:"Die KI soll dir erklären, wie man ein gesundes Pausenbrot macht.",o:[
    [["Du bist Ernährungs-Profi.",2,"passende Rolle"],["Du bist Rennfahrer.",0,"Rolle passt nicht"],["Du bist nett.",1,"zu allgemein"]],
    [["Erkläre ein gesundes Pausenbrot.",2,"klarer Auftrag"],["Sag was über Essen.",1,"zu ungenau"],["Mach was Lustiges.",0,"kein Auftrag"]],
    [["Mit Vollkorn, Gemüse und Käse.",2,"genaue Details"],["Mit leckeren Sachen.",1,"wenig genau"],["Mit viel Zucker.",0,"passt nicht zum Ziel"]],
    [["Als Schritt-für-Schritt-Anleitung.",2,"klare Form"],["Als Gedicht.",0,"Form passt nicht"],["Als Text.",1,"geht so"]],
    [["Für Kinder, die es selbst machen.",2,"passt zur Zielgruppe"],["Für ein Restaurant.",0,"falsche Zielgruppe"],["Für jemanden.",1,"zu allgemein"]]],
   a:["1. Nimm eine Scheibe Vollkornbrot.\n2. Streiche etwas Frischkäse darauf.\n3. Leg Gurke, Tomate und eine Scheibe Käse darauf.\n4. Zuklappen, fertig!","Ein Pausenbrot ist ein Brot für die Pause. Man kann verschiedene Sachen drauflegen, zum Beispiel was Leckeres.","Essen ist wichtig. Hier ist ein Gedicht: Brot, Brot, Brot, ich hab keine Not."]},
  {ziel:"Die KI soll dir sagen, was ein Bug in einem Programm ist.",o:[
    [["Du bist Informatik-Lehrer.",2,"passende Rolle"],["Du bist Gärtner.",0,"Rolle passt nicht"],["Du bist ein Profi.",1,"zu allgemein"]],
    [["Erkläre, was ein Bug ist.",2,"klarer Auftrag"],["Erzähl was über Käfer.",0,"falsches Thema"],["Sag was über Programme.",1,"zu ungenau"]],
    [["Mit einem Beispiel aus einem Spiel.",2,"hilfreiches Detail"],["Mit allen Fachwörtern.",0,"macht es schwer"],["Kurz.",1,"geht so"]],
    [["In 2 bis 3 Sätzen.",2,"klare Länge"],["Als Liedtext.",0,"Form passt nicht"],["Beliebig lang.",1,"ungenau"]],
    [["Für Kinder in meiner Klasse.",2,"passt zur Zielgruppe"],["Für Programmier-Profis.",0,"zu schwer"],["Für irgendwen.",1,"keine Zielgruppe"]]],
   a:["Ein Bug ist ein Fehler im Programm. Zum Beispiel, wenn deine Spielfigur plötzlich durch eine Wand läuft. Programmierer suchen solche Fehler und reparieren sie.","Ein Bug ist etwas in Programmen. Programme haben manchmal Bugs. Das ist nicht so gut.","Käfer haben sechs Beine. Manche sind grün, manche glänzen. Sie leben im Garten."]},
  {ziel:"Die KI soll dir drei Ideen für ein Klassenfest geben.",o:[
    [["Du bist Party-Planer.",2,"passende Rolle"],["Du bist Zahnarzt.",0,"Rolle passt nicht"],["Du bist lustig.",1,"zu allgemein"]],
    [["Gib mir 3 Ideen für ein Klassenfest.",2,"klarer Auftrag"],["Sag was über Feiern.",1,"zu ungenau"],["Schreib irgendwas.",0,"kein Auftrag"]],
    [["Drinnen, mit wenig Geld, für 25 Kinder.",2,"genaue Details"],["Soll cool sein.",1,"wenig genau"],["Mit Feuerwerk im Klassenraum.",0,"passt nicht"]],
    [["Als Liste mit je einem Satz.",2,"klare Form"],["Als Roman.",0,"viel zu lang"],["Als Text.",1,"geht so"]],
    [["Für eine Schulklasse.",2,"passt zur Zielgruppe"],["Für eine Hochzeit.",0,"falsche Zielgruppe"],["Für Leute.",1,"zu allgemein"]]],
   a:["1. Spiele-Turnier mit Teams und selbst gebastelten Medaillen.\n2. Picknick im Klassenraum: Jeder bringt eine Kleinigkeit mit.\n3. Quiz-Show über die Klasse mit Punkte-Tafel.","Man kann eine Party machen. Mit Musik vielleicht und Essen. Das macht Spaß.","Feste gibt es schon lange. Es war einmal ein König, der feierte jeden Tag …"]},
];/*@@PROMPTENDE@@*/
KAMPF_SPIELE.prompt=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const r=kampfZufall(api.seed),RUNDEN=3,BAU=19000,ZEIG=7000;
  const pool=[...PROMPT_AUFGABEN.keys()],auf=[];while(auf.length<RUNDEN&&pool.length)auf.push(pool.splice(Math.floor(r()*pool.length),1)[0]);
  /* gleiche, gemischte Reihenfolge der Bausteine für beide */
  const ordnung=auf.map(()=>PROMPT_TEILE.map(()=>{const o=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}));
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  let runde=-1,phase="bau",phaseBis=0,wahl=[],fertigMein=false,wahlen={},voll=false,fertig=false;
  api.feld.classList.add("pd");
  api.feld.innerHTML=`<div class="pd-wrap"><div class="pd-kopf"><span class="pd-runde"></span><div class="pd-auftrag"></div><div class="pd-gegner"><div class="kf-port lebt" style="--lv:.4s">${kampfFigur(geg.tier)}</div><span></span></div></div>
    <div class="pd-bau"></div><div class="pd-zeig" hidden></div>
    <div class="pd-fuss"><div class="pd-satz"></div><button class="pd-los" type="button" disabled>Prompt abschicken</button></div>
    <div class="bs-zeit pd-zeit"><i></i></div></div><div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1400)};
  const A=()=>PROMPT_AUFGABEN[auf[runde]];
  const code=w=>w.reduce((s,x,k)=>s+(x==null?3:x)*4**k,0);
  const ausCode=c=>PROMPT_TEILE.map((_,k)=>{const x=Math.floor(c/4**k)%4;return x===3?null:x});
  const punkte=w=>w.reduce((s,x,k)=>s+(x==null?0:A().o[k][x][1]),0);
  const satz=w=>w.map((x,k)=>x==null?"":A().o[k][x][0]).filter(Boolean).join(" ");
  const bauMalen=()=>{const a=A();
    $f(".pd-bau").innerHTML=PROMPT_TEILE.map((t,k)=>`<div class="pd-zeile"><b>${t}</b><div class="pd-opts">${ordnung[runde][k].map(i=>`<button class="pd-o${wahl[k]===i?" an":""}" data-k="${k}" data-i="${i}" type="button" ${fertigMein?"disabled":""}>${esc(a.o[k][i][0])}</button>`).join("")}</div></div>`).join("");
    $f(".pd-satz").innerHTML=wahl.some(x=>x!=null)?`<span class="pd-sprech">${kampfIc("prompt",26)}</span>${esc(satz(wahl))}`:`<span class="pd-leer">Wähl aus jeder Zeile einen Baustein.</span>`;
    $f(".pd-los").disabled=fertigMein||wahl.filter(x=>x!=null).length<PROMPT_TEILE.length;
    $f(".pd-los").textContent=fertigMein?"Abgeschickt! Warte …":"Prompt abschicken"};
  api.feld.addEventListener("click",e=>{const b=e.target.closest(".pd-o");if(!b||phase!=="bau"||fertigMein)return;wahl[+b.dataset.k]=+b.dataset.i;bauMalen()});
  const abschicken=()=>{if(fertigMein)return;fertigMein=true;(wahlen[runde]=wahlen[runde]||{})[ich]=code(wahl);api.sende({r:runde,m:code(wahl)});bauMalen()};
  $f(".pd-los").onclick=abschicken;
  const neueRunde=()=>{runde++;phase="bau";phaseBis=performance.now()+BAU;wahl=PROMPT_TEILE.map(()=>null);fertigMein=false;
    $f(".pd-runde").textContent=`RUNDE ${runde+1} / ${RUNDEN}`;$f(".pd-auftrag").textContent=A().ziel;
    $f(".pd-bau").hidden=false;$f(".pd-zeig").hidden=true;$f(".pd-fuss").hidden=false;$f(".pd-gegner span").textContent="baut …";$f(".pd-gegner").classList.remove("fertig");
    const k=$f(".pd-kopf");k.classList.remove("neu");void k.offsetWidth;k.classList.add("neu");bauMalen()};
  const spalte=(w,wer,tier)=>{const p=punkte(w);return`<div class="pd-sp ${wer}"><div class="pd-sp-kopf"><span class="kf-port">${kampfFigur(tier)}</span><b>${wer==="ich"?"DEIN PROMPT":esc(tierInfo(tier).name.toUpperCase())}</b><span class="pd-summe">${p}<small>/10</small></span></div>
      <ul>${w.map((x,k)=>{const o=x==null?null:A().o[k][x];return`<li class="w${o?o[1]:0}" style="--d:${.15+k*.12}s"><span>${o?esc(o[0]):"(nichts gewählt)"}</span><em>${o?`+${o[1]} ${esc(o[2])}`:"+0"}</em></li>`}).join("")}</ul></div>`};
  const zeigen=()=>{phase="zeig";phaseBis=performance.now()+ZEIG;if(!fertigMein)abschicken();
    const m=wahlen[runde]||{},meine=wahl,seine=m[geg.slot]!=null?ausCode(m[geg.slot]):PROMPT_TEILE.map(()=>null);
    const pa=punkte(meine),pb=punkte(seine);W[ich]+=pa;W[geg.slot]+=pb;if(pa===10)voll=true;
    const q=pa>=9?0:pa>=6?1:2;
    $f(".pd-bau").hidden=true;$f(".pd-fuss").hidden=true;const z=$f(".pd-zeig");z.hidden=false;
    z.innerHTML=`<div class="pd-vergleich">${spalte(meine,"ich",meins.tier)}${spalte(seine,"geg",geg.tier)}</div>
      <div class="pd-ki q${q}"><div class="pd-ki-kopf"><span class="pd-bot">${kampfIc("prompt",30)}</span><b>So antwortet die KI auf deinen Prompt</b><span class="pd-note">${["Super genau!","Geht so …","Hilft dir nicht."][q]}</span></div><p>${esc(A().a[q]).replace(/\n/g,"<br>")}</p></div>`;
    banner(pa>pb?"DEIN PROMPT GEWINNT!":pa<pb?`${kampfName(geg.tier)} PROMPTET BESSER!`:"GLEICH GUT!",pa>pb?"gut":pa<pb?"warn":"")};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||typeof p.r!=="number")return;(wahlen[p.r]=wahlen[p.r]||{})[geg.slot]=p.m;
    if(p.r===runde){$f(".pd-gegner span").textContent="fertig!";$f(".pd-gegner").classList.add("fertig")}};
  neueRunde();
  return{eigeneWerte:true,empfang,stopp(){},
    get voll(){return voll},
    com(w){const m=wahlen[runde]=wahlen[runde]||{};if(phase==="bau"&&m[w.slot]==null&&performance.now()>phaseBis-BAU+5000+Math.random()*9000){const st=comStufe();
        m[w.slot]=code(PROMPT_TEILE.map((_,k)=>{const o=A().o[k],gut=o.findIndex(x=>x[1]===2),mit=o.findIndex(x=>x[1]===1),z=Math.random();return z<.45+st*.08?gut:z<.85?mit:o.findIndex(x=>x[1]===0)}));
        $f(".pd-gegner span").textContent="fertig!";$f(".pd-gegner").classList.add("fertig")}return W[w.slot]},
    tick(){if(fertig)return;const now=performance.now(),m=wahlen[runde]||{};
      if(phase==="bau"){$f(".pd-zeit i").style.transform=`scaleX(${Math.max(0,(phaseBis-now)/BAU)})`;$f(".pd-zeit").classList.toggle("eilig",phaseBis-now<4000);
        if(now>=phaseBis||(fertigMein&&m[geg.slot]!=null&&now>=phaseBis-BAU+3000))zeigen()}
      else if(now>=phaseBis){if(runde+1>=RUNDEN){fertig=true}else neueRunde()}},
    vorbei:()=>fertig,
  }};

/* ---------- Abzeichen ----------
   Zählt Siege und Besonderheiten. Gespeichert pro Kind im Gerät und – wenn die Datenbank-Ergänzung da ist – in kampf_kind.abzeichen. */
const KAMPF_ABZ=[
  {id:"erster",n:"Erster Sieg",t:"Gewinne einen Kampf.",f:"#ffd23f",ic:"krone",ok:s=>s.siege>=1},
  {id:"dabei",n:"Immer dabei",t:"Spiele 10 Kämpfe.",f:"#7ee2b8",ic:"zufall",ok:s=>s.kaempfe>=10},
  {id:"fuenf",n:"Sieges-Sammler",t:"Gewinne 5 Kämpfe.",f:"#ffb020",ic:"krone",ok:s=>s.siege>=5},
  {id:"champ",n:"Champion",t:"Gewinne 15 Kämpfe.",f:"#ff5a4f",ic:"krone",ok:s=>s.siege>=15},
  {id:"boss",n:"Boss-Jäger",t:"Besiege zusammen einen Boss.",f:"#8a5bd6",ic:"boss",ok:s=>s.boss>=1},
  {id:"boss5",n:"Boss-Legende",t:"Besiege 5 Bosse.",f:"#4a2fb0",ic:"boss",ok:s=>s.boss>=5},
  {id:"blitz",n:"Blitzreflex",t:"Reagiere im Blitz-Duell schneller als 0,25 Sekunden.",f:"#ffd23f",ic:"reaktion",ok:s=>s.blitz>0&&s.blitz<250},
  {id:"tipp",n:"Tipp-Rakete",t:"Gewinne ein Tipp-Duell.",f:"#7a5af5",ic:"sprint",ok:s=>(s.a?.sprint||0)>=1},
  {id:"stratege",n:"Stratege",t:"Gewinne Mini-Schach.",f:"#e0569b",ic:"minischach",ok:s=>(s.a?.minischach||0)>=1},
  {id:"vierer",n:"Vierer-Profi",t:"Gewinne ein Vier-in-Reihe-Spiel.",f:"#2f9bff",ic:"vierer",ok:s=>(s.a?.vierer||0)+(s.a?.vier||0)>=1},
  {id:"prompt",n:"Prompt-Profi",t:"Bau im Prompt-Duell einen perfekten Prompt (10 von 10).",f:"#13a3a0",ic:"prompt",ok:s=>s.prompt>=1},
  {id:"meister",n:"Großmeister",t:"Gewinne eine Partie Schach in der Spielhalle.",f:"#6b4fd8",ic:"schach",ok:s=>(s.a?.schach||0)>=1},
  {id:"allround",n:"Allrounder",t:"Gewinne in 5 verschiedenen Spielen.",f:"#19b48f",ic:"raetsel",ok:s=>Object.values(s.a||{}).filter(x=>x>0).length>=5},
];
const abzSchluessel=()=>"if5-abz-"+(sitzung?sitzung.klasse+"-"+sitzung.tier:"vorschau");
const abzStand=()=>({kaempfe:0,siege:0,boss:0,blitz:0,prompt:0,a:{},...(lsGet(abzSchluessel())||{})});
const abzOffen=s=>KAMPF_ABZ.filter(b=>b.ok(s)).map(b=>b.id);
const abzBild=(b,px=64,zu)=>`<span class="abz-bild${zu?" zu":""}" style="--af:${b.f};--ap:${px}px">${kampfIc(b.ic,Math.round(px*.62))}</span>`;
/* Server-Abgleich: nimmt jeweils den besseren Wert (falls die Datenbank-Ergänzung noch fehlt, bleibt es lokal) */
async function abzSync(s){if(!KAMPF_NETZ||!sitzung||!db.online||!sb||VS||KAMPF.abzFehlt)return s;
  try{const {data,error}=await sb.rpc("kampf_abzeichen",{p_token:sitzung.token,p_daten:s});if(error){KAMPF.abzFehlt=true;return s}
    if(data&&typeof data==="object"){const m=abzMisch(s,data);lsSet(abzSchluessel(),m);return m}}catch(e){}return s}
function abzMisch(a,b){const m={...a};for(const k of["kaempfe","siege","boss","prompt"])m[k]=Math.max(+a[k]||0,+b[k]||0);
  m.blitz=[+a.blitz||0,+b.blitz||0].filter(x=>x>0).sort((x,y)=>x-y)[0]||0;m.a={...(a.a||{})};for(const[k,v]of Object.entries(b.a||{}))m.a[k]=Math.max(+m.a[k]||0,+v||0);return m}
/* nach jedem Kampf: zählen, neue Abzeichen zurückgeben */
function abzNachKampf(K,sieg){const s=abzStand(),vorher=new Set(abzOffen(s)),art=K.info.art;
  s.kaempfe++;if(sieg){if(art==="boss")s.boss++;else{s.siege++;s.a[art]=(s.a[art]||0)+1}}
  if(K.blitz>0)s.blitz=s.blitz>0?Math.min(s.blitz,K.blitz):K.blitz;
  if(K.spiel?.voll)s.prompt++;
  lsSet(abzSchluessel(),s);abzSync(s);
  return KAMPF_ABZ.filter(b=>b.ok(s)&&!vorher.has(b.id))}
function abzAlbum(){const s=abzStand(),offen=new Set(abzOffen(s));
  const d=document.createElement("div");d.className="kpz-dlg abz-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-label","Abzeichen");
  d.innerHTML=`<div class="kpz-box abz-box"><button class="kpz-x" type="button" aria-label="Schließen">✕</button>
    <h2 class="kpz-h2">${kampfIc("abz",34)}Deine Abzeichen <small>${offen.size} von ${KAMPF_ABZ.length}</small></h2>
    <div class="abz-raster">${KAMPF_ABZ.map((b,k)=>`<div class="abz-k${offen.has(b.id)?" hat":""}" style="--d:${k*.03}s">${abzBild(b,56,!offen.has(b.id))}<b>${b.n}</b><small>${b.t}</small></div>`).join("")}</div>
    <p class="kpz-hin">${s.kaempfe} ${s.kaempfe===1?"Kampf":"Kämpfe"} · ${s.siege} ${s.siege===1?"Sieg":"Siege"} · ${s.boss} ${s.boss===1?"Boss":"Bosse"} besiegt. Zählt nicht für die Note.</p></div>`;
  document.body.append(d);const zu=()=>d.remove();d.querySelector(".kpz-x").onclick=zu;d.onclick=e=>{if(e.target===d)zu()};
  abzSync(abzStand()).then(n=>{if(d.isConnected&&abzOffen(n).length!==offen.size){zu();abzAlbum()}})}

/* ---------- Spielplatz: Mitschüler gezielt herausfordern ----------
   Nur wer seinen Spielplatz offen hat (Station geschafft), erscheint in der Liste. Nur Figuren, keine Namen. */
const PLATZ={an:null,liste:[],frageId:null,warteBis:0,fehlt:false,laeuft:false,timer:0,offen:false,dlg:null};
/* Herausfordern während der Stunde (nach geschaffter Station)? Info5: ja, mit Pause zwischen zwei Herausforderungen (Talib 16.12.2026).
   WP7: erst nach der Stunde (Talib 09.12.2026: 59 Herausforderungen in 30 Minuten). */
const PLATZ_IN_STUNDE=true,PLATZ_PAUSE=5*60000;
const platzGesperrt=()=>kampfInStunde()&&!PLATZ_IN_STUNDE;
const platzPauseRest=()=>kampfInStunde()?Math.max(0,PLATZ_PAUSE-(Date.now()-(lsGet("if5-fz")||0))):0;
const kampfDuelle=()=>Object.keys(KAMPF_ARTEN).filter(a=>a!=="boss");
const KPZ_SCHWERTER=(px=40)=>`<svg viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true"><g stroke="#1f2340" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M41 7l-1.6 6.4L19.5 33.3l-4.8-4.8L34.6 8.6z" fill="#eef2fb"/><path d="M37.5 10.5L17 31" stroke="#b9c4dc" stroke-width="1.4"/><path d="M7 7l6.4 1.6 19.9 19.9-4.8 4.8L8.6 13.4z" fill="#eef2fb"/><path d="M10.5 10.5L31 31" stroke="#b9c4dc" stroke-width="1.4"/><path d="M11.5 26.5l10 10" stroke-width="5.5"/><path d="M11.5 26.5l10 10" stroke="#ffc531" stroke-width="2.6"/><path d="M36.5 26.5l-10 10" stroke-width="5.5"/><path d="M36.5 26.5l-10 10" stroke="#ffc531" stroke-width="2.6"/><path d="M15.5 34.5l-6 6M32.5 34.5l6 6" stroke-width="5"/><path d="M15.5 34.5l-6 6M32.5 34.5l6 6" stroke="#9a5b34" stroke-width="2.4"/><circle cx="8" cy="42" r="2.8" fill="#ffc531"/><circle cx="40" cy="42" r="2.8" fill="#ffc531"/></g></svg>`;
function kampfPlatzKarte(offen,mini){
  if(mini)return`<span class="kpz kpz-mini" id="kpz"><button class="kpz-knopf" id="kpz-auf" type="button" ${offen||VS?"":"disabled"}><span class="kpz-ic">${KPZ_SCHWERTER(20)}</span>Herausfordern<small id="kpz-info" hidden></small><span id="kpz-figs" hidden></span></button></span>`;
  return`<section class="sn-karte kpz" id="kpz"><button class="kpz-knopf" id="kpz-auf" type="button" ${offen||VS?"":"disabled"}><span class="kpz-ic">${KPZ_SCHWERTER(34)}</span>
    <span class="kpz-txt"><b>Herausfordern</b><small id="kpz-info">${VS?"Vorschau: gegen den COM":offen?"Wer ist gerade da?":"Erst nach deiner Station"}</small></span><span class="kpz-figs" id="kpz-figs"></span></button></section>`}
function kampfPlatzAktiv(offen){
  const k=$("#kpz");if(!k)return;PLATZ.offen=!!offen;
  $("#kpz-auf").onclick=()=>KAMPF_NETZ?kampfPlatzDialog():kampfCom();
  clearInterval(PLATZ.timer);
  if(VS||!KAMPF_NETZ)return;
  const lauf=()=>{if(!$("#kpz")){clearInterval(PLATZ.timer);kampfPlatzPuls(false);return}if(!document.hidden)kampfPlatzPuls(PLATZ.offen)};
  PLATZ.timer=setInterval(lauf,2500);lauf();
}
async function kampfPlatzPuls(da){
  if(!KAMPF_NETZ||!sitzung||!db.online||!sb||PLATZ.laeuft||PLATZ.fehlt)return;PLATZ.laeuft=true;
  try{const {data,error}=await sb.rpc("kampf_platz",{p_token:sitzung.token,p_da:!!da&&!KAMPF.aktiv,p_arten:kampfDuelle().slice(0,12)});
    if(error){PLATZ.fehlt=true;const k=$("#kpz");if(k)k.hidden=true;return}
    PLATZ.an=!!data?.an;PLATZ.liste=data?.liste||[];
    const info=$("#kpz-info"),figs=$("#kpz-figs"),knopf=$("#kpz-auf");
    if(info){knopf.disabled=!PLATZ.an||!PLATZ.offen||platzGesperrt();
      info.textContent=!PLATZ.an?"Gerade aus":!PLATZ.offen?"Erst nach deiner Station":platzGesperrt()?"Nach der Stunde":PLATZ.liste.length?`${PLATZ.liste.length} ${PLATZ.liste.length===1?"ist":"sind"} da`:"Noch keiner da";
      figs.innerHTML=PLATZ.an&&PLATZ.offen?PLATZ.liste.slice(0,4).map(x=>`<span class="kf-port">${kampfFigur(x.tier)}</span>`).join(""):""}
    if(PLATZ.dlg&&!PLATZ.warteBis)kampfPlatzListe();
    const k=data?.kampf;
    if(k&&k.id&&!KAMPF.aktiv&&k.id!==KAMPF.letzte&&k.ich!=null){KAMPF.letzte=k.id;kampfPlatzZu();kampfFrageZu();kampfStart({...k,online:true});return}
    const m=data?.meine;
    if(PLATZ.warteBis&&m&&m.status==="nein"){PLATZ.warteBis=0;kampfPlatzWarte(`${tierInfo(m.tier).name} hat gerade keine Lust. Fordere jemand anderen heraus!`)}
    const f=data?.frage;
    if(f&&f.id!==PLATZ.frageId&&!KAMPF.aktiv)kampfFrage(f);
  }catch(e){}finally{PLATZ.laeuft=false}
}
function kampfPlatzZu(){PLATZ.dlg?.remove();PLATZ.dlg=null;PLATZ.warteBis=0}
function kampfPlatzDialog(){
  /* Info5: Herausfordern auch in der Stunde, sobald die Station geschafft ist (Talib 16.12.2026) */
  if(platzGesperrt()){toast("Herausfordern geht nach der Stunde wieder. Jetzt zählt deine Station!");return}
  kampfPlatzZu();const halleZu=kampfInStunde(),chip=(a,aus)=>`<button class="kpz-chip" data-art="${a}" type="button" ${aus?"disabled":""}>${kampfIc(a,22)}${kampfNm(KAMPF_ARTEN[a].titel)}</button>`;
  const d=document.createElement("div");d.className="kpz-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-label","Herausfordern");
  d.innerHTML=`<div class="kpz-box"><button class="kpz-x" type="button" aria-label="Schließen">✕</button>
    <h2 class="kpz-h2">${KPZ_SCHWERTER(34)}Wen forderst du heraus?</h2><button class="kpz-abz" type="button">${kampfIc("abz",26)}Abzeichen</button>
    <div class="kpz-gruppe"><span class="kpz-gk">Kurze Duelle</span><div class="kpz-spiele"><button class="kpz-chip an" data-art="" type="button">${kampfIc("zufall",22)}Zufall</button>${kampfKurz().map(a=>chip(a)).join("")}</div></div>
    <div class="kpz-gruppe halle${halleZu?" zu":""}"><span class="kpz-gk">${kampfIc("halle",22)}Spielhalle <small>${halleZu?"öffnet nach der Stunde":"längere Klassiker"}</small></span><div class="kpz-spiele">${kampfHalle().map(a=>chip(a,halleZu)).join("")}</div></div>
    <div class="kpz-liste"></div><p class="kpz-hin">Nur wer seine Station geschafft hat, ist hier. Zählt nicht für die Note.</p></div>`;
  document.body.append(d);PLATZ.dlg=d;PLATZ.art="";
  d.querySelector(".kpz-x").onclick=kampfPlatzZu;d.onclick=e=>{if(e.target===d)kampfPlatzZu()};d.querySelector(".kpz-abz").onclick=()=>abzAlbum();
  d.querySelectorAll(".kpz-chip").forEach(c=>c.onclick=()=>{PLATZ.art=c.dataset.art;d.querySelectorAll(".kpz-chip").forEach(x=>x.classList.toggle("an",x===c))});
  kampfPlatzListe();
}
function kampfPlatzListe(){const d=PLATZ.dlg;if(!d)return;const l=d.querySelector(".kpz-liste");
  const liste=VS?TIERE.map(t=>t[1]).filter(t=>t!==agentTier()).slice(0,5).map((t,k)=>({h:"com"+k,tier:t})):PLATZ.liste;
  const sig=liste.map(x=>x.h).join();if(l.dataset.sig===sig)return;l.dataset.sig=sig;
  l.innerHTML=liste.length?liste.map((x,k)=>`<button class="kpz-wer" data-h="${esc(x.h)}" data-tier="${esc(x.tier)}" type="button" style="--d:${k*.05}s"><span class="kf-port lebt" style="--lv:${k*.3}s">${kampfFigur(x.tier)}</span><b>${esc(tierInfo(x.tier).name)}</b><i>Herausfordern</i></button>`).join("")
    :`<div class="kpz-leer">Gerade ist sonst niemand auf dem Spielplatz.<br>Schau gleich nochmal!</div>`;
  l.querySelectorAll(".kpz-wer").forEach(b=>b.onclick=async()=>{
    if(VS){kampfPlatzZu();kampfCom(PLATZ.art||undefined,agentTier());return}
    const rest=platzPauseRest();if(rest>0)return toast(`Kurze Pause: In ${Math.ceil(rest/60000)} ${Math.ceil(rest/60000)===1?"Minute":"Minuten"} kannst du wieder herausfordern.`);
    b.disabled=true;
    try{const {data,error}=await sb.rpc("kampf_fordern",{p_token:sitzung.token,p_h:b.dataset.h,p_art:PLATZ.art||kampfKurz()[Math.floor(Math.random()*kampfKurz().length)]});
      if(error||!data?.ok){b.disabled=false;return toast(data?.grund==="besetzt"?"Wird gerade schon herausgefordert. Versuch's gleich nochmal.":data?.grund==="warte"?"Warte kurz auf die Antwort.":data?.grund==="aus"?"Herausfordern ist gerade aus.":"Das hat nicht geklappt. Versuch's nochmal.")}
      lsSet("if5-fz",Date.now());PLATZ.warteBis=Date.now()+16000;kampfPlatzWarte(null,b.dataset.tier,data.art)}catch(e){b.disabled=false}});
}
function kampfPlatzWarte(text,tier,art){const d=PLATZ.dlg;if(!d)return;const box=d.querySelector(".kpz-box");
  if(text){box.innerHTML=`<button class="kpz-x" type="button">✕</button><h2>Schade!</h2><p class="kpz-msg">${esc(text)}</p><button class="kpz-ok" type="button">Okay</button>`;
    box.querySelector(".kpz-x").onclick=box.querySelector(".kpz-ok").onclick=kampfPlatzZu;return}
  box.innerHTML=`<h2>Warte auf ${esc(tierInfo(tier).name)} …</h2><div class="kpz-warte"><span class="kf-port lebt">${kampfFigur(tier)}</span><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"/></svg></div>
    <p class="kpz-msg">${kampfIc(art,28)} ${esc(KAMPF_ARTEN[art]?.titel||"")}</p><button class="kpz-ok ghost" type="button">Abbrechen</button>`;
  box.querySelector(".kpz-ok").onclick=kampfPlatzZu;
  const t=setInterval(()=>{if(!PLATZ.warteBis||!box.isConnected)return clearInterval(t);if(Date.now()>PLATZ.warteBis){clearInterval(t);PLATZ.warteBis=0;kampfPlatzWarte(`${tierInfo(tier).name} hat nicht geantwortet.`)}},500)}
/* Eingehende Herausforderung */
let kampfFrageEl=null;
function kampfFrageZu(){kampfFrageEl?.remove();kampfFrageEl=null}
function kampfFrage(f){PLATZ.frageId=f.id;kampfFrageZu();kampfPlatzZu();
  const A=KAMPF_ARTEN[f.art]||{ic:"⚔️",titel:"DUELL"};
  const e=document.createElement("div");e.className="kpz-frage";e.setAttribute("role","alertdialog");
  e.innerHTML=`<div class="kpz-fbox"><div class="kpz-held"><div class="kf-welle"></div><span class="kf-port lebt">${kampfFigur(f.tier)}</span></div>
    <div class="kpz-ftitel"><span>${esc(kampfName(f.tier))}</span> FORDERT DICH HERAUS!</div>
    <div class="kpz-fspiel">${kampfIc(f.art,28)} ${esc(A.titel)}${A.halle?" <small>(länger)</small>":""}</div>
    <div class="kpz-fknoepfe"><button class="kpz-ja" type="button">Annehmen</button><button class="kpz-nein" type="button">Nein danke</button></div>
    <div class="kpz-fzeit"><i></i></div></div>`;
  document.body.append(e);kampfFrageEl=e;
  const antw=async ja=>{kampfFrageZu();try{const {data}=await sb.rpc("kampf_antwort",{p_token:sitzung.token,p_id:f.id,p_ja:ja});
      const k=data?.kampf;if(ja&&k&&k.id&&!KAMPF.aktiv){KAMPF.letzte=k.id;kampfStart({...k,online:true})}else if(ja&&!k)toast("Zu spät – die Herausforderung ist abgelaufen.")}catch(_){}};
  e.querySelector(".kpz-ja").onclick=()=>antw(true);e.querySelector(".kpz-nein").onclick=()=>antw(false);
  setTimeout(()=>{if(kampfFrageEl===e)antw(false)},13000);
}

/* ---------- Lehrer-Ansicht: Karte „Zufallskämpfe“ ---------- */
let kampfLRegel=null,kampfLFehlt=false;
const KAMPF_TAKT={selten:"Selten (≈1 pro Stunde)",normal:"Normal (≈2–3 pro Stunde)",viel:"Viel (≈5 pro Stunde)"};
function kampfLehrerBox(kl){
  const r=kampfLRegel&&kampfLRegel.klasse===kl?kampfLRegel:db.online&&KAMPF_NETZ?{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}:{klasse:kl,...kampfRegelLokal()};
  const nm=t=>t.charAt(0)+t.slice(1).toLowerCase().replace(/-(.)/g,(m,c)=>"-"+c.toUpperCase());
  const art=(a,x)=>`<label class="kfl-art" style="--f:${x.farbe||"#f2643b"}"><input type="checkbox" data-art="${a}" ${r.arten?.[a]!==false?"checked":""}><i></i>${nm(x.titel)}</label>`;
  /* 07.12.2026 neu gestaltet: Schalter oben, Spielarten als Farb-Chips, Aktionen mit Symbolen, Test gegen den COM klein unten */
  return`<details class="block kfl kfl2" id="kfl" open><summary><h2 style="display:inline">Zufallskämpfe</h2> <span class="chip ${r.an?"good":""}">${r.an?"an":"aus"}</span></summary>
    ${!KAMPF_NETZ?`<div class="msg no" style="margin-top:10px">Zufallskämpfe und Herausfordern laufen auf diesem Gerät gegen den COM. Live-Duelle zwischen Geräten sind nicht aktiv.</div>`:kampfLFehlt?`<div class="msg no" style="margin-top:10px">Die Datenbank-Ergänzung fehlt noch. Bis dahin gibt es Kämpfe nur in der Vorschau (gegen den COM).</div>`:""}
    <p class="kfl-intro">Nach einem geschafften Teil kann ein kurzer Kampf aufpoppen (30–80 Sekunden): Duell oder alle gegen einen Boss. Ohne Note, kein Chat. Nie in den ersten 10 und letzten 5 Minuten.</p>
    <div class="kfl-schalt${r.an?" an":""}"><button class="kfl-an" id="kfl-an" role="switch" aria-checked="${!!r.an}"><i></i><span><b>${r.an?"Kämpfe sind an":"Kämpfe sind aus"}</b><small>${r.an?"Tippen zum Ausschalten":"Tippen zum Einschalten"}</small></span></button>
      <label class="kfl-takt"><small>Wie oft?</small><select id="kfl-takt" aria-label="Wie oft">${Object.entries(KAMPF_TAKT).map(([k,t])=>`<option value="${k}" ${r.takt===k?"selected":""}>${t}</option>`).join("")}</select></label></div>
    <h3 class="kfl-h">Spielarten</h3>
    <div class="kfl-arten">${Object.entries(KAMPF_ARTEN).filter(([,x])=>!x.halle).map(([a,x])=>art(a,x)).join("")}</div>
    <h3 class="kfl-h">Spielhalle <small>(nur Herausfordern, erst nach der Stunde)</small></h3>
    <div class="kfl-arten">${Object.entries(KAMPF_ARTEN).filter(([,x])=>x.halle).map(([a,x])=>art(a,x)).join("")}</div>
    <label class="kfl-art kfl-platz" style="--f:#6b34c4"><input type="checkbox" data-art="platz" ${r.arten?.platz!==false?"checked":""}><i></i>Herausfordern auf dem Spielplatz<small>nach geschaffter Station</small></label>
      <h3 class="kfl-h">Jetzt sofort</h3>
    <div class="kfl-jetzt"><button class="kfl-akt boss" id="kfl-boss" ${KAMPF_NETZ?"":"disabled"}><span>${KFL_IC.boss}</span><b>Boss für alle</b><small>alle Angemeldeten kämpfen zusammen</small></button>
      <button class="kfl-akt stopp" id="kfl-stopp" ${KAMPF_NETZ?"":"disabled"}><span>${KFL_IC.stopp}</span><b>Alle Kämpfe stoppen</b><small>laufende Kämpfe enden sofort</small></button></div>
    <div class="kfl-test-box"><span>Selbst ausprobieren gegen den COM:</span>${Object.entries(KAMPF_ARTEN).map(([a,x])=>`<button class="kfl-test" data-test="${a}" style="--f:${x.farbe||"#f2643b"}">${nm(x.titel)}</button>`).join("")}</div>
    <div id="kfl-live" class="kfl-live"></div></details>`}
const KFL_IC={boss:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M6 14a10 10 0 0 1 20 0v6l-3 3-3-2-4 3-4-3-3 2-3-3z" fill="#8a5bd6" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M8 8L5 3l6 3M24 8l3-5-6 3" fill="#ffc531" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="2.6" fill="#fff"/><circle cx="20" cy="14" r="2.6" fill="#fff"/><circle cx="12.5" cy="14.5" r="1.2" fill="#1f2340"/><circle cx="19.5" cy="14.5" r="1.2" fill="#1f2340"/></svg>',
  stopp:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M11 3h10l8 8v10l-8 8H11l-8-8V11z" fill="#e5482c" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="14" width="12" height="4" rx="1.5" fill="#fff"/></svg>'};
async function kampfLehrerLaden(kl){if(!db.online||!sb||!KAMPF_NETZ){
  const neu={klasse:kl,...kampfRegelLokal()},anders=JSON.stringify(neu)!==JSON.stringify(kampfLRegel)||kampfLFehlt;
  kampfLRegel=neu;kampfLFehlt=false;if(anders){const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}return}
  try{const {data,error}=await sb.from("kampf_regel").select("*").eq("klasse",kl).maybeSingle();if(error)throw error;
    const neu=data||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
    const anders=JSON.stringify(neu)!==JSON.stringify(kampfLRegel)||kampfLFehlt;kampfLRegel=neu;kampfLFehlt=false;
    if(anders){const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}
    const heute=new Date();heute.setHours(0,0,0,0);
    const {data:kf}=await sb.from("kaempfe").select("art,erstellt,start,teilnehmer,ergebnis").eq("klasse",kl).gte("erstellt",heute.toISOString()).order("erstellt",{ascending:false}).limit(60);
    const live=$("#kfl-live");if(live&&kf){const jetzt=Date.now(),lauf=kf.filter(k=>jetzt-new Date(k.start)<70000);
      live.innerHTML=`<b>Heute ${kf.length} ${kf.length===1?"Kampf":"Kämpfe"}</b>${lauf.length?" · Gerade: "+lauf.map(k=>`${esc((KAMPF_ARTEN[k.art]?.titel)||"")}: ${(k.teilnehmer||[]).map(t=>esc(tierInfo(t.tier).name)).join(k.art==="boss"?", ":" gegen ")}`).join(" · "):""}`}
  }catch(e){if(!kampfLFehlt){kampfLFehlt=true;const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}}}
async function kampfRegelSpeichern(kl,aend){
  if(!db.online||!KAMPF_NETZ){lsSet("if5-kampfregel",{...kampfRegelLokal(),...aend});const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}return}
  const r={...(kampfLRegel||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}),...aend,klasse:kl};
  try{const {error}=await sb.from("kampf_regel").upsert({klasse:kl,an:r.an,takt:r.takt,arten:r.arten,geaendert:new Date().toISOString()});if(error)throw error;
    kampfLRegel=null;await kampfLehrerLaden(kl);toast(aend.an===true?"Kämpfe sind an.":aend.an===false?"Kämpfe sind aus.":"Gespeichert.")}
  catch(e){toast("Hat nicht geklappt: "+(e.message||e))}}
let kampfLTimer=null;
function kampfLehrerAktiv(kl,nurKnoepfe){const b=$("#kfl");if(!b)return;
  b.ontoggle=()=>lsSet("if5-kfl-offen",b.open);
  const r=()=>kampfLRegel||(db.online?{an:false,takt:"normal",arten:{}}:kampfRegelLokal());
  $("#kfl-an").onclick=()=>kampfRegelSpeichern(kl,{an:!r().an});
  $("#kfl-takt").onchange=e=>kampfRegelSpeichern(kl,{takt:e.target.value});
  b.querySelectorAll("[data-art]").forEach(c=>c.onchange=()=>{const a={...(r().arten||{})};a[c.dataset.art]=c.checked;
    if(!Object.keys(KAMPF_ARTEN).some(k=>a[k]!==false)){c.checked=true;return toast("Mindestens eine Kampfart muss an bleiben.")}
    kampfRegelSpeichern(kl,{arten:a})});
  $("#kfl-boss").onclick=async()=>{try{const {error}=await sb.rpc("kampf_boss_alle",{p_klasse:kl});if(error)throw error;toast("Boss kommt! Alle angemeldeten Kinder steigen in 15 Sekunden ein.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  $("#kfl-stopp").onclick=async()=>{try{const {error}=await sb.rpc("kampf_stopp",{p_klasse:kl});if(error)throw error;toast("Alle Kämpfe gestoppt.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  b.querySelectorAll("[data-test]").forEach(x=>x.onclick=()=>kampfCom(x.dataset.test,"Fuchs"));
  if(!nurKnoepfe){kampfLehrerLaden(kl);clearInterval(kampfLTimer);kampfLTimer=setInterval(()=>{if($("#kfl")&&!document.hidden)kampfLehrerLaden(kl);else if(!$("#kfl"))clearInterval(kampfLTimer)},10000)}
}
