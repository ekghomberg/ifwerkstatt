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
