/* ---------- Agenten-Spiele (Station 1 „Maus & Tasten“ ab Schuljahr 2027/28, seit 03.12.2026) ----------
   Vorbild: Talibs Maus-Mission – große Einblendungen („DROHNEN-ALARM!“), Wellen, Boss mit Lebensbalken, Combos, 3-2-1-LOS.
   Alles im Laptop wie die anderen Spiele. Maus und Finger gehen beide: Rechtsklick = auch lange drücken, Doppelklick = auch doppelt tippen. */

/* Große Einblendung quer über den Bildschirm */
function lpSchrei(el,text,sub="",farbe="#f2643b",klein=false){const s=el.querySelector("#oss");if(!s)return;s.querySelector(".lp-schrei")?.remove();
  const b=document.createElement("div");b.className="lp-schrei"+(klein?" klein":"");b.innerHTML=`<b style="color:${farbe}">${text}</b>${sub?`<span>${sub}</span>`:""}`;s.append(b);setTimeout(()=>b.remove(),klein?950:1600)}
/* 3 – 2 – 1 – LOS! */
function lpLos(el,fertig,aus=()=>false){const s=el.querySelector("#oss");const c=document.createElement("div");c.className="lp-count";s.append(c);
  ["3","2","1","LOS!"].forEach((n,i)=>setTimeout(()=>{if(aus()){c.remove();return}c.textContent=n;c.classList.toggle("los",n==="LOS!");c.classList.remove("an");void c.offsetWidth;c.classList.add("an")},i*550));
  setTimeout(()=>{c.remove();if(!aus())fertig()},4*550+150)}
/* Funken an einer Stelle */
function lpFunken(el,x,y,n=8,farbe="#ffd54a"){const s=el.querySelector("#oss");for(let k=0;k<n;k++){const f=document.createElement("i");f.className="lp-funke";f.style.cssText=`left:${x}px;top:${y}px;--a:${k*(360/n)+Math.random()*30}deg;background:${farbe}`;s.append(f);setTimeout(()=>f.remove(),550)}}
/* Rechtsklick ODER lange drücken (Finger) */
function lpRechts(e,fn){let t=0;e.addEventListener("contextmenu",ev=>{ev.preventDefault();fn(ev)});
  e.addEventListener("pointerdown",ev=>{if(ev.pointerType==="mouse")return;t=setTimeout(()=>fn(ev),550)});["pointerup","pointerleave","pointercancel"].forEach(n=>e.addEventListener(n,()=>clearTimeout(t)))}
/* Doppelklick ODER doppelt tippen; einzelner Klick ruft einfach() */
function lpDoppel(e,doppelt,einfach){let zuletzt=0,tim=0;e.addEventListener("pointerup",ev=>{if(ev.button>0)return;const j=performance.now();
  if(j-zuletzt<420){clearTimeout(tim);zuletzt=0;doppelt(ev)}else{zuletzt=j;tim=setTimeout(()=>{if(zuletzt===j&&einfach)einfach(ev)},430)}})}

const DROHNE=(farbe,boss)=>`<svg viewBox="0 0 100 70"><rect class="rotor" x="2" y="6" width="34" height="6" rx="3" fill="#1f2340"/><rect class="rotor" x="64" y="6" width="34" height="6" rx="3" fill="#1f2340"/>
  <path d="M19 12v10M81 12v10" stroke="#1f2340" stroke-width="4"/><path d="M14 22h72" stroke="#1f2340" stroke-width="6" stroke-linecap="round"/>
  ${boss?'<path d="M22 40 L8 30 L14 46Z M78 40 L92 30 L86 46Z" fill="#ff4d4d" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/>':""}
  <ellipse cx="50" cy="40" rx="30" ry="20" fill="${farbe}" stroke="#1f2340" stroke-width="4"/><circle cx="50" cy="40" r="9" fill="#fff" stroke="#1f2340" stroke-width="3"/><circle cx="50" cy="40" r="4" fill="${boss?"#ff2d2d":"#1f2340"}"/>
  ${boss?'<path d="M36 26 L46 32 M64 26 L54 32" stroke="#fff" stroke-width="4" stroke-linecap="round"/>':""}<path d="M30 60 l-6 8M70 60 l6 8" stroke="#1f2340" stroke-width="4" stroke-linecap="round"/></svg>`;
const VOGEL=`<svg viewBox="0 0 100 70"><path class="fluegel" d="M44 36 Q34 4 10 8 Q26 26 44 42Z" fill="#3d8fe0" stroke="#1f2340" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 44 L6 34 L10 54Z" fill="#3d8fe0" stroke="#1f2340" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="52" cy="44" rx="30" ry="19" fill="#5fb8ff" stroke="#1f2340" stroke-width="4"/><circle cx="70" cy="38" r="5" fill="#1f2340"/><circle cx="71.5" cy="36.5" r="1.6" fill="#fff"/><path d="M80 42 L97 46 L80 50Z" fill="#ffb020" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/></svg>`;

/* ===== 1. Drohnen-Jagd (Klick): Wellen, „nur die Roten“, Vögel nicht treffen, Boss mit Lebensbalken ===== */
function drohnenJagd({titel,punkte=10,merke,auftrag,art="Klick"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht();
  const WELLEN=[{s:"DROHNEN-ALARM!",sub:"Klick jede Drohne!",n:L?6:10,k:"alle"},{s:"NUR DIE ROTEN!",sub:"Die bunten gehören zu uns.",n:L?5:8,k:"rot"},
    {s:"VORSICHT, VÖGEL!",sub:"Vögel nicht anklicken!",n:L?5:8,k:"vogel"},{s:"MEGA-DROHNE!",sub:"Klick sie 15-mal!",n:L?10:15,k:"boss"}];
  const d=ctx.daten.lp||(ctx.daten.lp={});let w=-1,treffer=0,ds=[],raf=0,letzt=performance.now(),live=false,aus=false,combo=0,letzterT=0;const tims=[];
  el.innerHTML=laptop(`<div class="kb-feld dj"><div class="dj-feld" id="djf"><div class="dj-hp" id="djhp"><span>MEGA-DROHNE</span><i></i></div></div><div class="ar-zahl" id="djz">🎯 bereit</div></div>`,{leiste:"Drohnen-Jagd"});
  const F=el.querySelector("#djf"),fx=lpFx(el),hp=el.querySelector("#djhp"),z=el.querySelector("#djz");
  if(d.fertig){tfFertig(el,"Drohnen-Chef! 🏆");ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const ROT="#ff4d4d",BUNT=["#2f9bff","#22c493","#ffb020","#a066ff"];
  const neu=(typ,farbe,bei)=>{const gr=typ==="boss"?150:typ==="mini"?52:typ==="vogel"?84:Math.max(60,86-treffer*2),b=document.createElement("button");
    b.dataset.t=typ;b.className="dj-d"+(typ==="vogel"?" vogel":typ==="boss"?" boss":"");b.style.width=gr+"px";b.style.height=gr*.7+"px";b.innerHTML=typ==="vogel"?VOGEL:DROHNE(typ==="mini"?"#ff9a3d":farbe,typ==="boss");
    const B=F.clientWidth,H=F.clientHeight,o={el:b,b:gr,h:gr*.7,x:bei?bei.x:10+Math.random()*(B-gr-20),y:bei?bei.y:10+Math.random()*(H-gr*.7-20),typ,hp:WELLEN[3].n,farbe};
    const v=(typ==="boss"?95:typ==="mini"?150:typ==="vogel"?70:(L?32:42)+w*12+treffer*2),a=Math.random()*Math.PI*2;o.vx=Math.cos(a)*v;o.vy=Math.sin(a)*v;
    if(typ==="mini")o.weg=performance.now()+4500;if(typ==="boss")o.akt=performance.now()+1500;
    b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();klick(o)});F.append(b);ds.push(o)};
  const zahl=t=>ds.filter(o=>o.typ===t).length;
  const fuell=()=>{if(!live)return;const W=WELLEN[w];
    while(zahl("ziel")<2&&treffer+zahl("ziel")<W.n)neu("ziel",W.k==="rot"?ROT:lpZuf(BUNT.concat(ROT)));
    if(W.k==="rot")while(zahl("freund")<3)neu("freund",lpZuf(BUNT));
    if(W.k==="vogel")while(zahl("vogel")<2)neu("vogel")};
  const weg=o=>{ds=ds.filter(x=>x!==o);o.el.classList.add("platzt");setTimeout(()=>o.el.remove(),300)};
  const mitte=o=>fx.rel(o.el);
  const klick=o=>{if(!live)return;const m=mitte(o);
    if(o.typ==="freund"){fx.pop(m.x,m.y-30,"Nicht die!","#2f6fd6");fx.wackel(o.el);agentSag("Die gehört zu uns! Nur die ROTEN!","oops");combo=0;return}
    if(o.typ==="vogel"){fx.pop(m.x,m.y-30,"Piep! Aua!","#2f6fd6");o.vx*=-1.3;o.vy*=-1.3;agentSag("Lass die Vögel in Ruhe!","oops");combo=0;return}
    if(o.typ==="mini"){weg(o);lpFunken(el,m.x,m.y,6,"#ff9a3d");fx.pop(m.x,m.y-26,"Zack!","#f2643b");return}
    if(o.typ==="boss"){if(o.schild){fx.pop(m.x,m.y-50,"SCHILD!","#2f6fd6");return}
      o.hp--;F.classList.remove("wackelt");void F.offsetWidth;F.classList.add("wackelt");lpFunken(el,m.x,m.y,8);o.el.classList.remove("blitz");void o.el.offsetWidth;o.el.classList.add("blitz");
      fx.pop(m.x,m.y-50,lpZuf(["BÄM!","POW!","ZACK!","WUMM!"]),"#ff4d4d");hp.querySelector("i").style.width=o.hp/WELLEN[3].n*100+"%";z.innerHTML=`👾 noch <b>${o.hp}</b>`;o.vx*=1.06;o.vy*=1.06;
      if(o.hp===5&&!o.wut){o.wut=true;o.el.classList.add("wut");o.vx*=1.3;o.vy*=1.3;tims.push(setTimeout(()=>lpSchrei(el,"NUR NOCH 5!","Sie wird wütend!","#ff4d4d"),250))}
      if(o.hp<=0){weg(o);lpFunken(el,m.x,m.y,16,"#ff4d4d");weiter()}return}
    weg(o);treffer++;lpFunken(el,m.x,m.y);fx.pop(m.x,m.y-30,lpZuf(["Hab dich!","Zack!","Erwischt!"]),"#0f7a5f");
    const j=performance.now();combo=j-letzterT<1200?combo+1:1;letzterT=j;if(combo===3||combo===5||combo===8)lpSchrei(el,`${combo}er-COMBO!`,"","#f2a20c",true);
    z.innerHTML=`🎯 <b>${treffer}</b> / ${WELLEN[w].n}`;if(treffer>=WELLEN[w].n)weiter();else fuell()};
  const weiter=()=>{live=false;ds.forEach(o=>o.el.remove());ds=[];hp.classList.remove("an");
    if(w===WELLEN.length-1){lpSchrei(el,"BOSS BESIEGT!","Du bist der Drohnen-Chef!");d.fertig=true;ctx.speichern();tims.push(setTimeout(()=>{tfFertig(el,"Drohnen-Chef! 🏆");ctx.geschafft(punkte)},1500));return}
    if(w>=0)lpSchrei(el,"WELLE GESCHAFFT!","","#19b48f",true);tims.push(setTimeout(welle,w>=0?1100:0))};
  const welle=()=>{if(aus)return;w++;treffer=0;combo=0;const W=WELLEN[w];lpSchrei(el,W.s,W.sub);z.innerHTML=W.k==="boss"?`👾 noch <b>${W.n}</b>`:`🎯 <b>0</b> / ${W.n}`;
    tims.push(setTimeout(()=>{live=true;if(W.k==="boss"){hp.classList.add("an");hp.querySelector("i").style.width="100%";neu("boss","#4b2fa0")}else fuell()},1500))};
  const boss=(o,t)=>{if(t<o.akt||!live)return;o.akt=t+(o.wut?900:1400)+Math.random()*900;const was=lpZuf(["sprint","sprint","weg","minis","schild"]);
    if(was==="sprint"){o.vx*=2.4;o.vy*=2.4;o.el.classList.add("sprint");tims.push(setTimeout(()=>{o.vx/=2.4;o.vy/=2.4;o.el.classList.remove("sprint")},700))}
    if(was==="weg"){o.el.classList.add("weg");tims.push(setTimeout(()=>{o.x=10+Math.random()*(F.clientWidth-o.b-20);o.y=10+Math.random()*(F.clientHeight-o.h-20)},250),setTimeout(()=>o.el.classList.remove("weg"),520))}
    if(was==="minis"){agentSag("Mini-Drohnen! Klick sie weg!","oops");for(let k=0;k<3;k++)neu("mini","",{x:o.x+o.b/2-26,y:o.y+o.h/2-18})}
    if(was==="schild"){o.schild=true;o.el.classList.add("schild");tims.push(setTimeout(()=>{o.schild=false;o.el.classList.remove("schild")},1200))}};
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-letzt)/1000);letzt=t;const B=F.clientWidth,H=F.clientHeight;
    for(const o of ds.slice()){if(o.typ==="mini"&&t>o.weg){ds=ds.filter(x=>x!==o);o.el.remove();continue}if(o.typ==="boss")boss(o,t);
      o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<4||o.x>B-o.b-4){o.vx*=-1;o.x=Math.max(4,Math.min(B-o.b-4,o.x))}if(o.y<4||o.y>H-o.h-4){o.vy*=-1;o.y=Math.max(4,Math.min(H-o.h-4,o.y))}
      o.el.style.transform=`translate(${o.x}px,${o.y}px)`+(o.typ==="vogel"&&o.vx<0?" scaleX(-1)":"")}
    raf=requestAnimationFrame(schleife)};
  F.addEventListener("pointerdown",e=>{if(live&&e.target===F){combo=0;agentSag("Knapp daneben!","oops")}});
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf);tims.forEach(clearTimeout)});
  lpLos(el,()=>{raf=requestAnimationFrame(schleife);weiter()},()=>aus);
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(punkte);return true}meldung(el,false,"Fang zuerst alle Drohnen.");return false};
  ctx.loesung=()=>{d.fertig=true;ctx.speichern()};
}}}

/* ===== 2. Tresor-Knacker (Doppelklick): Tresore öffnen sich nur mit Doppelklick, später wandern sie ===== */
const TRESOR_SCHATZ=["💎","👑","🪙","🗝️","🏆","💰","⭐","🎁"];
function tresorDoppel({titel,punkte=10,merke,auftrag,art="Doppelklick"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),RUNDEN=L?[4,4]:[6,6],d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.n=d.n||0;let aus=false;const tims=[];
  const zeichne=()=>{const fertig=d.r>=RUNDEN.length,n=RUNDEN[d.r]||0;
    el.innerHTML=laptop(`<div class="kb-feld td${d.r===1?" wandern":""}"><div class="td-feld">${fertig?"":Array.from({length:n},(_,i)=>`<button class="td-t${i<d.n?" auf":""}" data-i="${i}" style="--v:${i*90}ms"><div class="td-innen">${TRESOR_SCHATZ[(i+d.r*3)%TRESOR_SCHATZ.length]}</div><div class="td-tuer"><i class="td-rad"></i><i class="td-griff"></i></div></button>`).join("")}</div>
      <div class="ar-zahl">🔓 <b id="tdz">${d.n}</b> / ${n}</div></div>`,{leiste:"Tresor-Knacker",fort:[Math.min(d.r,RUNDEN.length),RUNDEN.length]});
    if(fertig){tfFertig(el,"Alle Tresore offen! 💰");return}
    const fx=lpFx(el);
    el.querySelectorAll(".td-t:not(.auf)").forEach(b=>lpDoppel(b,()=>{if(b.classList.contains("auf"))return;b.classList.add("auf");const m=fx.rel(b);lpFunken(el,m.x,m.y,10);fx.pop(m.x,m.y-50,lpZuf(["Klack!","Offen!","Schatz!"]),"#0f7a5f");
        d.n++;ctx.speichern();el.querySelector("#tdz").textContent=d.n;
        if(d.n>=n){d.r++;d.n=0;ctx.speichern();lpSchrei(el,d.r<RUNDEN.length?"ALLE OFFEN!":"TRESOR-PROFI!",d.r<RUNDEN.length?"Jetzt wandern sie …":"",d.r<RUNDEN.length?"#19b48f":"#f2643b");
          tims.push(setTimeout(()=>{if(aus)return;zeichne();if(d.r>=RUNDEN.length)ctx.geschafft(punkte)},1500))}},
      ()=>{if(b.classList.contains("auf"))return;b.classList.remove("zu");void b.offsetWidth;b.classList.add("zu");fx.popAn(b,"Doppelt!","#f2643b",0,-50);agentSag("Zweimal ganz schnell klicken!","oops")}))};
  ctx.beimVerlassen(()=>{aus=true;tims.forEach(clearTimeout)});
  zeichne();
  ctx.fertig=()=>!!(d.r>=RUNDEN.length);ctx.pruefer=()=>{if(d.r>=RUNDEN.length){ctx.geschafft(punkte);return true}meldung(el,false,"Öffne alle Tresore mit Doppelklick.");return false};
  ctx.loesung=()=>{d.r=RUNDEN.length;zeichne()};
}}}

/* ===== 3. Viren-Jagd (Rechtsklick): Käfer auf Desktop-Symbolen → Rechtsklick → „Virus entfernen“ ===== */
const VJ_DATEIEN=["Fotos","Musik","Referat.docx","Spiel.exe","Videos","Hausaufgabe.pdf","Urlaub.jpg","Notizen.txt","Mathe","Steckbrief.docx"];
function virenJagd({titel,punkte=10,merke,auftrag,art="Rechtsklick"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),ZIEL=L?5:8,d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;let menue=null,aus=false,krank=[],tim=0;
  el.innerHTML=laptop(`<div class="kb-feld vj"><div class="vj-desk" id="vjd">${VJ_DATEIEN.map((n,i)=>/\./.test(n)?lpDatei(n,`data-i="${i}"`,'<i class="vj-kaefer">🐞</i>'):lpOrdner(n,"",`data-i="${i}"`).replace('</span><span class="lp-n">','<i class="vj-kaefer">🐞</i></span><span class="lp-n">')).join("")}</div>
    <div class="ar-zahl">🐞 <b id="vjz">${Math.min(d.n,ZIEL)}</b> / ${ZIEL}</div></div>`,{leiste:"Viren-Jagd"});
  const fx=lpFx(el),D=el.querySelector("#vjd"),icons=[...D.querySelectorAll(".lp-icon")];
  const zu=()=>{menue?.remove();menue=null};
  const fertig=()=>{aus=true;clearTimeout(tim);icons.forEach(i=>i.classList.remove("krank"));zu();tfFertig(el,"Computer sauber! 🧹")};
  if(d.n>=ZIEL){fertig();ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const anstecken=()=>{if(aus)return;const frei=icons.filter(i=>!i.classList.contains("krank"));const max=d.n>=ZIEL/2?2:1;
    if(icons.filter(i=>i.classList.contains("krank")).length<max&&frei.length){const i=lpZuf(frei);i.classList.add("krank");fx.hopp(i)}tim=setTimeout(anstecken,1200)};
  icons.forEach(ic=>{ic.addEventListener("click",()=>{if(aus)return;if(ic.classList.contains("krank")){fx.popAn(ic,"Rechtsklick!","#f2643b",0,-46);agentSag("Mit der RECHTEN Maustaste klicken!","oops")}});
    lpRechts(ic,ev=>{if(aus)return;zu();const S=fx.schirm.getBoundingClientRect(),r=ic.getBoundingClientRect();
      menue=document.createElement("div");menue.className="vj-menue";menue.style.left=(r.left-S.left+r.width*.6)+"px";menue.style.top=(r.top-S.top+r.height*.4)+"px";
      menue.innerHTML=`<button data-m="auf">📂 Öffnen</button><button data-m="um">✏️ Umbenennen</button><button data-m="virus" class="vj-gut">🧹 Virus entfernen</button><button data-m="loe">🗑️ Löschen</button>`;fx.schirm.append(menue);
      menue.querySelectorAll("button").forEach(b=>b.onclick=()=>{const m=b.dataset.m;zu();
        if(m!=="virus"){fx.popAn(ic,m==="loe"?"Nicht löschen!":"Falsches Menü!","#c23b2e",0,-46);agentSag("Wähl „Virus entfernen“!","oops");return}
        if(!ic.classList.contains("krank")){fx.popAn(ic,"Hier ist kein Virus","#6b6880",0,-46);return}
        ic.classList.remove("krank");const p=fx.rel(ic);lpFunken(el,p.x,p.y,10,"#19b48f");fx.pop(p.x,p.y-46,lpZuf(["Weg damit!","Sauber!","Zack!"]),"#0f7a5f");
        d.n++;ctx.speichern();el.querySelector("#vjz").textContent=Math.min(d.n,ZIEL);if(d.n===Math.ceil(ZIEL/2))lpSchrei(el,"ZWEI AUF EINMAL!","Sie werden schneller!","#c23b2e");
        if(d.n>=ZIEL){lpSchrei(el,"ALLES SAUBER!","","#19b48f");fertig();ctx.geschafft(punkte)}})})});
  fx.schirm.addEventListener("pointerdown",e=>{if(menue&&!menue.contains(e.target))zu()});
  ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim)});
  lpLos(el,()=>{lpSchrei(el,"VIREN-ALARM!","Rechtsklick auf den Käfer!","#c23b2e");setTimeout(anstecken,900)},()=>aus);
  ctx.fertig=()=>!!(d.n>=ZIEL);ctx.pruefer=()=>{if(d.n>=ZIEL){ctx.geschafft(punkte);return true}meldung(el,false,"Entferne die Viren mit Rechtsklick.");return false};
  ctx.loesung=()=>{d.n=ZIEL;fertig()};
}}}

/* ===== 4. Scanner (gedrückt halten): Finger/Maustaste auf dem Scanner halten, bis der Ring voll ist ===== */
function scannerHalten({titel,punkte=10,merke,auftrag,art="Halten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),RUNDEN=[{t:"Fingerabdruck",ms:1600,ico:"👆"},{t:"Augen-Scanner",ms:2000,ico:"👁️"},{t:"Laser-Generator",ms:2600,ico:"⚡",bewegt:!L}];
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let raf=0,aus=false;
  const zeichne=()=>{const fertig=d.r>=RUNDEN.length,R=RUNDEN[d.r]||{};
    el.innerHTML=laptop(`<div class="kb-feld sc">${fertig?"":`<div class="sc-titel">${R.ico} ${R.t}</div><button class="sc-scanner${R.bewegt?" bewegt":""}" id="scs"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="sc-bahn"/><circle cx="60" cy="60" r="52" class="sc-ring" id="scr"/></svg><span>${R.ico}</span><i class="sc-strahl"></i></button><div class="sc-tipp">Maustaste <b>gedrückt halten</b>!</div>`}</div>`,{leiste:"Agenten-Scanner",fort:[Math.min(d.r,RUNDEN.length),RUNDEN.length]});
    if(fertig){tfFertig(el,"Zugang erlaubt! ✅");return}
    const s=el.querySelector("#scs"),ring=el.querySelector("#scr"),U=2*Math.PI*52,fx=lpFx(el);ring.style.strokeDasharray=U;ring.style.strokeDashoffset=U;
    let start=0;
    const los=()=>{start=performance.now();s.classList.add("an");const f=t=>{if(!start||aus)return;const p=Math.min(1,(t-start)/R.ms);ring.style.strokeDashoffset=U*(1-p);
        if(p>=1){start=0;s.classList.remove("an");s.classList.add("ok");const m=fx.rel(s);lpFunken(el,m.x,m.y,14,"#19b48f");lpSchrei(el,"ZUGANG ERLAUBT!","","#19b48f",true);d.r++;ctx.speichern();
          setTimeout(()=>{if(aus)return;zeichne();if(d.r>=RUNDEN.length)ctx.geschafft(punkte)},1100);return}
        raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
    const stopp=()=>{if(!start)return;const p=(performance.now()-start)/R.ms;start=0;cancelAnimationFrame(raf);s.classList.remove("an");ring.style.transition="stroke-dashoffset .3s";ring.style.strokeDashoffset=U;setTimeout(()=>ring.style.transition="",320);
      if(p<1){fx.popAn(s,"Zu früh losgelassen!","#c23b2e",0,-80);fx.wackel(s);agentSag("Halten, bis der Ring voll ist!","oops")}};
    s.addEventListener("pointerdown",e=>{e.preventDefault();s.setPointerCapture?.(e.pointerId);los()});["pointerup","pointercancel","lostpointercapture"].forEach(n=>s.addEventListener(n,stopp));
    s.addEventListener("contextmenu",e=>e.preventDefault())};
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf)});
  zeichne();
  ctx.fertig=()=>!!(d.r>=RUNDEN.length);ctx.pruefer=()=>{if(d.r>=RUNDEN.length){ctx.geschafft(punkte);return true}meldung(el,false,"Halte die Maustaste auf dem Scanner gedrückt.");return false};
  ctx.loesung=()=>{d.r=RUNDEN.length;zeichne()};
}}}

/* ===== 5. Koffer packen (Ziehen): Sachen in den Agenten-Koffer ziehen – die Stinke-Socke in den Müll ===== */
function kofferPacken({titel,punkte=10,merke,auftrag,art="Ziehen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),ALLE=[["🕶️","koffer"],["🔦","koffer"],["🗺️","koffer"],["📷","koffer"],["🧦","muell"],["🔭","koffer"],["🍎","koffer"],["🥾","koffer"],["🧦","muell"],["📱","koffer"]];
  const DINGE=L?ALLE.slice(0,6):ALLE,d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld kp"><div class="kp-tisch">${DINGE.map(([e,z],i)=>d.ok.includes(i)?"":`<button class="kp-ding${z==="muell"?" stinkt":""}" data-i="${i}" style="--r:${(i*37)%20-10}deg">${e}${z==="muell"?"<i></i><i></i><i></i>":""}</button>`).join("")}</div>
      <div class="kp-ziele"><div class="kp-koffer" data-z="koffer"><div class="kp-griff"></div><div class="kp-innen">${DINGE.map(([e,z],i)=>d.ok.includes(i)&&z==="koffer"?`<span>${e}</span>`:"").join("")}</div><b>Koffer</b></div>
        <div class="kp-muell" data-z="muell"><span>🗑️</span><b>Müll</b></div></div></div>`,{leiste:"Koffer packen",fort:[d.ok.length,DINGE.length]});
    if(d.ok.length>=DINGE.length){tfFertig(el,"Koffer gepackt! 🧳");return}
    const fx=lpFx(el),ziele=[...el.querySelectorAll("[data-z]")];
    el.querySelectorAll(".kp-ding").forEach(b=>{const i=+b.dataset.i,z=lpZiehbar(b,{ziele:()=>ziele,beimLoslassen:t=>{
      if(t.dataset.z!==DINGE[i][1]){fx.nein(t,DINGE[i][1]==="muell"?"Iiih, die stinkt!":"Das brauchst du!");return false}
      z.einsaugen(t,()=>{d.ok.push(i);ctx.speichern();zeichne();if(d.ok.length>=DINGE.length){lpSchrei(el,"ABFLUG!","Der Koffer ist voll.","#19b48f");ctx.geschafft(punkte)}});
      fx.jubel(t,DINGE[i][1]==="muell"?"Weg damit!":"Eingepackt!");return true}})})};
  zeichne();
  ctx.fertig=()=>!!(d.ok.length>=DINGE.length);ctx.pruefer=()=>{if(d.ok.length>=DINGE.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh alles in den Koffer – die Stinke-Socken in den Müll.");return false};
  ctx.loesung=()=>{d.ok=DINGE.map((x,i)=>i);zeichne()};
}}}

/* ===== 6. Scroll-Suche (Mausrad / Wischen): In einer langen Seite die versteckten Code-Teile finden ===== */
function scrollSuche({titel,punkte=10,merke,auftrag,art="Scrollen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const TEILE=["🔴 7","🟢 3","🔵 9"],d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const FUELL=["🌲","🏠","🚗","🌳","🏫","🚲","⛲","🌻","🏪","🚌","🌲","🏠"];
  const zeilen=Array.from({length:22},(_,k)=>{const t=[4,11,19].indexOf(k);return t>=0?`<div class="ss-z"><button class="ss-code${d.ok.includes(t)?" gefunden":""}" data-t="${t}">${TEILE[t]}</button></div>`:`<div class="ss-z">${Array.from({length:5},(_,j)=>FUELL[(k*3+j)%FUELL.length]).join(" ")}</div>`}).join("");
  el.innerHTML=laptop(`<div class="kb-feld ss">${lpFenster("Stadtplan","🗺️",`<div class="ss-scroll" id="sss">${zeilen}<div class="ss-ende">🏁 Ende der Karte</div></div>`,{cls:"auf ss-fenster",farbe:"#19b48f"})}
    <div class="ss-rechts"><div class="ss-maus"><svg viewBox="0 0 60 90"><rect x="5" y="5" width="50" height="80" rx="25" fill="#fff" stroke="#1f2340" stroke-width="3"/><path d="M30 5 V38 M5 38 H55" stroke="#1f2340" stroke-width="3"/><rect x="25" y="14" width="10" height="18" rx="5" fill="#ffd54a" stroke="#1f2340" stroke-width="2.5" class="ss-rad"/></svg><small>Mausrad drehen<br>oder wischen</small></div>
      <div class="ss-fund">${TEILE.map((t,i)=>`<span class="${d.ok.includes(i)?"ok":""}">${d.ok.includes(i)?t:"?"}</span>`).join("")}</div></div></div>`,{leiste:"Geheime Karte"});
  const fx=lpFx(el);if(d.ok.length>=TEILE.length)tfFertig(el,"Code komplett! 🔐");
  el.querySelectorAll(".ss-code").forEach(b=>b.onclick=()=>{const t=+b.dataset.t;if(d.ok.includes(t))return;d.ok.push(t);ctx.speichern();b.classList.add("gefunden");fx.popAn(b,"Gefunden!","#0f7a5f",0,-30);
    const s=el.querySelectorAll(".ss-fund span")[t];s.textContent=TEILE[t];s.classList.add("ok");
    if(d.ok.length>=TEILE.length){lpSchrei(el,"CODE KOMPLETT!","7 – 3 – 9","#19b48f");setTimeout(()=>tfFertig(el,"Code komplett! 🔐"),900);ctx.geschafft(punkte)}});
  ctx.fertig=()=>!!(d.ok.length>=TEILE.length);ctx.pruefer=()=>{if(d.ok.length>=TEILE.length){ctx.geschafft(punkte);return true}meldung(el,false,"Scroll durch die Karte und klick die 3 Code-Teile an.");return false};
  ctx.loesung=()=>{d.ok=[0,1,2];ctx.speichern()};
}}}

/* Tasten-Namen für die Anzeige */
const TK_NAME={Enter:"↵ Enter"," ":"Leertaste",Backspace:"⌫ Rücktaste",Tab:"⇥ Tab",Escape:"Esc",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Delete:"Entf",Home:"Pos1",End:"Ende"};
const tkKappe=t=>`<kbd class="tk-kappe${t.length>2?" breit":""}">${esc(t)}</kbd>`;
/* Tastendruck inkl. Sondertasten und Strg; verhindert Browser-Aktionen (Strg+S, Tab, Pfeile …) */
function tkHoeren(ctx,fn){const h=e=>{if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
    if(["Shift","Control","Alt","AltGraph","Meta"].includes(e.key))return;if(e.key.length===1||TK_NAME[e.key]||e.ctrlKey||e.metaKey){e.preventDefault()}tfCaps(e);fn(tfOhneCaps(e))};   // ⇪ an zählt wie aus (09.12.2026)
  document.addEventListener("keydown",h);ctx.beimVerlassen(()=>document.removeEventListener("keydown",h))}
const strgT=(e,k)=>(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===k;

/* ===== 7. Tasten-Invasion: UFOs mit Tasten-Zeichen sinken herab – richtige Taste drücken, Laser feuert ===== */
const UFO=f=>`<svg viewBox="0 0 100 70"><ellipse cx="50" cy="30" rx="22" ry="18" fill="#bfe9ff" stroke="#1f2340" stroke-width="3.5"/><circle cx="42" cy="28" r="4" fill="#1f2340"/><circle cx="58" cy="28" r="4" fill="#1f2340"/><ellipse cx="50" cy="44" rx="46" ry="14" fill="${f}" stroke="#1f2340" stroke-width="3.5"/><circle cx="24" cy="46" r="3.5" fill="#ffe07a"/><circle cx="50" cy="50" r="3.5" fill="#ffe07a"/><circle cx="76" cy="46" r="3.5" fill="#ffe07a"/></svg>`;
function tastenInvasion({titel,punkte=15,merke,auftrag,art="Tasten",wellen=null}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),W=wellen||[{s:"UFO-ALARM!",sub:"Drück die Taste auf dem UFO!",k:["Enter"," ","Backspace"],n:L?5:7},{s:"PFEIL-ANGRIFF!",sub:"Jetzt mit Pfeiltasten!",k:["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "],n:L?5:8},
    {s:"ALLE TASTEN!",sub:"Tab und Esc kommen dazu!",k:["Tab","Escape","Backspace","Enter"," ","ArrowUp","ArrowDown"],n:L?5:8},{s:"MUTTERSCHIFF!",sub:"Tipp den ganzen Code!",boss:["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight"," ","Enter"]}];
  const d=ctx.daten.lp||(ctx.daten.lp={});d.f=d.f||0;let w=-1,treffer=0,us=[],raf=0,letzt=performance.now(),live=false,aus=false,bossI=0;const tims=[];
  el.innerHTML=laptop(`<div class="kb-feld ti"><div class="ti-feld" id="tif">${Array.from({length:40},(_,i)=>`<i class="ti-stern" style="left:${(i*53)%100}%;top:${(i*37)%92}%;--v:${(i%7)*.3}s"></i>`).join("")}<div class="ti-kanone" id="tik">🚀</div></div><div class="ar-zahl" id="tiz">🛸 bereit</div></div>`,{leiste:"Tasten-Invasion"});
  const F=el.querySelector("#tif"),fx=lpFx(el),z=el.querySelector("#tiz"),FARB=["#ff9fb8","#8fe0a8","#ffbf7a","#c3a6ff","#8fb8ff"];
  if(d.fertig){tfFertig(el,"Erde gerettet! 🌍");ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const neu=()=>{const W0=W[w],frei=W0.k.filter(k=>!us.some(u=>u.k===k)),k=lpZuf(frei.length?frei:W0.k),b=document.createElement("div");b.className="ti-ufo";
    b.innerHTML=UFO(lpZuf(FARB))+`<span>${tkKappe(TK_NAME[k]||k.toUpperCase())}</span>`;const B=F.clientWidth;const u={el:b,k,x:20+Math.random()*(B-140),y:-80};F.append(b);us.push(u)};
  const laser=u=>{const k=el.querySelector("#tik"),a=fx.rel(k),b=fx.rel(u.el),s=document.createElement("i");s.className="ti-laser";
    const len=Math.hypot(b.x-a.x,b.y-a.y),ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;s.style.cssText=`left:${a.x}px;top:${a.y}px;width:${len}px;transform:rotate(${ang}deg)`;fx.schirm.append(s);setTimeout(()=>s.remove(),220);
    k.style.transform=`rotate(${ang+45}deg)`};
  const weiter=()=>{live=false;us.forEach(u=>u.el.remove());us=[];
    if(w===W.length-1){lpSchrei(el,"ERDE GERETTET!","Du kennst alle Tasten!","#19b48f");d.fertig=true;ctx.speichern();tims.push(setTimeout(()=>{tfFertig(el,"Erde gerettet! 🌍");ctx.geschafft(tfStrafe(punkte,d.f))},1500));return}
    if(w>=0)lpSchrei(el,"WELLE GESCHAFFT!","","#19b48f",true);tims.push(setTimeout(welle,w>=0?1100:0))};
  const welle=()=>{if(aus)return;w++;treffer=0;const W0=W[w];lpSchrei(el,W0.s,W0.sub);
    tims.push(setTimeout(()=>{live=true;if(W0.boss){bossI=0;const b=document.createElement("div");b.className="ti-ufo boss";b.innerHTML=UFO("#7a5af5")+`<div class="ti-code">${W0.boss.map((k,i)=>`<span class="${i===0?"jetzt":""}">${tkKappe(TK_NAME[k]||k.toUpperCase())}</span>`).join("")}</div>`;
      const u={el:b,k:"boss",x:F.clientWidth/2-110,y:20,boss:true};F.append(b);us.push(u);z.innerHTML=`🛸 Code <b>0</b> / ${W0.boss.length}`}else z.innerHTML=`🛸 <b>0</b> / ${W0.n}`},1500))};
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-letzt)/1000);letzt=t;
    if(live&&!W[w].boss&&us.length<2&&treffer+us.length<W[w].n)neu();
    const H=F.clientHeight;for(const u of us.slice()){if(!u.boss){u.y+=(L?18:26+w*6)*dt;if(u.y>H-60){u.el.classList.add("weg");us=us.filter(x=>x!==u);setTimeout(()=>u.el.remove(),300);agentSag("Ein UFO ist durch! Weiter so!","oops")}}
      u.el.style.transform=`translate(${u.x}px,${u.y}px)`}
    raf=requestAnimationFrame(schleife)};
  tkHoeren(ctx,e=>{if(!live||aus)return;const W0=W[w];
    if(W0.boss){const soll=W0.boss[bossI],u=us[0];if(e.key===soll){bossI++;laser(u);const m=fx.rel(u.el);lpFunken(el,m.x,m.y,8);fx.pop(m.x,m.y-60,lpZuf(["BÄM!","ZAP!","POW!"]),"#ff4d4d");
        const sp=u.el.querySelectorAll(".ti-code span");sp[bossI-1].className="ok";sp[bossI]?.classList.add("jetzt");z.innerHTML=`🛸 Code <b>${bossI}</b> / ${W0.boss.length}`;
        if(bossI>=W0.boss.length){lpFunken(el,m.x,m.y,20,"#ff4d4d");weiter()}}
      else{d.f++;ctx.speichern();fx.blitz();agentSag(`Gesucht: ${TK_NAME[soll]||soll.toUpperCase()}`,"oops")}return}
    const u=us.filter(x=>arGleich(e.key,x.k)).sort((a,b)=>b.y-a.y)[0];
    if(u){laser(u);us=us.filter(x=>x!==u);const m=fx.rel(u.el);u.el.classList.add("platzt");setTimeout(()=>u.el.remove(),300);lpFunken(el,m.x,m.y,10);fx.pop(m.x,m.y-40,lpZuf(["Treffer!","ZAP!","Weg!"]),"#0f7a5f");
      treffer++;z.innerHTML=`🛸 <b>${treffer}</b> / ${W0.n}`;if(treffer>=W0.n)weiter()}
    else{d.f++;ctx.speichern();fx.blitz();agentSag(`Kein UFO hat ${TK_NAME[e.key]||e.key.toUpperCase()}!`,"oops")}});
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf);tims.forEach(clearTimeout)});
  lpLos(el,()=>{raf=requestAnimationFrame(schleife);weiter()},()=>aus);
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Schieß zuerst alle UFOs ab.");return false};
  ctx.loesung=()=>{d.fertig=true;ctx.speichern()};
}}}

/* ===== 8. Tasten-Funk: Funkspruch-Aufträge – die richtige Taste (oder Kombi) drücken. Nach 2 Fehlern kommt der Tipp. ===== */
function tastenFunk({titel,punkte=15,merke,auftrag,missionen:M_,anzeige=true,art="Tasten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const missionen=weniger(M_,.7,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.txt=d.txt??"";let falsch=0,warte=false;
  const fertig=()=>d.i>=missionen.length;
  const zeichne=()=>{const m=missionen[d.i]||{};
    el.innerHTML=laptop(`<div class="kb-feld tf6">${fertig()?"":`<div class="tf6-funk"><div class="tf6-kopf"><span class="tf6-led"></span>FUNKSPRUCH ${d.i+1}/${missionen.length}</div><div class="tf6-text">${m.text}</div>
      <div class="tf6-tasten">${(m.tasten||[]).map(tkKappe).join('<b class="tf6-plus">+</b>')}</div><div class="tf6-wie" id="tfw">${falsch>=2&&m.wie?"💡 "+m.wie:""}</div></div>
      ${anzeige?`<div class="tf6-anzeige"><small>Bildschirm</small><div id="tfa">${esc(d.txt).replace(/\n/g,"<br>")}<i class="sw-cursor"></i></div></div>`:""}`}</div>`,{leiste:"Tasten-Funk",fort:[Math.min(d.i,missionen.length),missionen.length]});
    if(fertig())tfFertig(el,"Funk beendet! 📡")};
  zeichne();
  tkHoeren(ctx,e=>{if(fertig()||warte)return;const m=missionen[d.i],fx=lpFx(el);
    if(e.key.length===1&&!e.ctrlKey&&!e.metaKey)d.txt+=e.key;else if(e.key==="Backspace")d.txt=d.txt.slice(0,-1);else if(e.key==="Enter")d.txt+="\n";
    const a=el.querySelector("#tfa");if(a)a.innerHTML=esc(d.txt).replace(/\n/g,"<br>")+'<i class="sw-cursor"></i>';
    if(m.test(e)){warte=true;falsch=0;const f=el.querySelector(".tf6-funk");f.classList.add("ok");fx.jubel(f.querySelector(".tf6-tasten")||f,lpZuf(["Funk bestätigt!","Richtig!","Zack!"]));
      d.i++;ctx.speichern();setTimeout(()=>{warte=false;zeichne();if(fertig()){lpSchrei(el,"FUNK BEENDET!","","#19b48f");ctx.geschafft(punkte)}},800)}
    else{falsch++;ctx.speichern();fx.wackel(el.querySelector(".tf6-funk"));if(falsch>=2&&m.wie)el.querySelector("#tfw").innerHTML="💡 "+m.wie;else agentSag("Noch nicht. Schau auf die Tasten!","oops")}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Erledige zuerst alle Funksprüche.");return false};
  ctx.loesung=()=>{d.i=missionen.length;zeichne()};
}}}

/* ===== 9. Kürzel-Labor: Text-Dokument + Zwischenablage. Strg+A/C/V/X/Z/S sichtbar machen ===== */
function kuerzelLabor({titel,punkte=15,merke,auftrag,start,schritte:S_,art="Kürzel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const schritte=S_,d=ctx.daten.lp||(ctx.daten.lp={});if(d.doc==null){d.doc=start;d.i=0;d.clip="";d.alle=false;d.hist=[];d.pos="ende"}let falsch=0;
  const fertig=()=>d.i>=schritte.length;
  const zeichne=()=>{const s=schritte[d.i]||{};
    const doc=d.doc?`<span class="${d.alle?"mark":""}">${esc(d.doc).replace(/\n/g,"<br>")}</span>`:"";
    el.innerHTML=laptop(`<div class="kb-feld kl6"><div class="pa-info">${fertig()?"Geschafft!":`${s.text} &nbsp;${(s.tasten||[]).map(tkKappe).join(" + ")}`}</div>
      <div class="kl6-reihe">${lpFenster("Mein Dokument","📝",`<div class="kl6-doc" id="kld">${d.pos==="anfang"?'<i class="sw-cursor"></i>':""}${doc}${d.pos!=="anfang"?'<i class="sw-cursor"></i>':""}</div>`,{cls:"auf kl6-fenster",farbe:"#2f6fd6"})}
      <div class="kl6-clip" id="klc"><small>📋 Zwischenablage</small><div>${d.clip?esc(d.clip):"<em>leer</em>"}</div></div></div>
      <div class="tf6-wie" id="klw">${falsch>=2&&s.wie?"💡 "+s.wie:""}</div></div>`,{leiste:"Kürzel-Labor",fort:[Math.min(d.i,schritte.length),schritte.length]});
    if(fertig())tfFertig(el,"Kürzel-Profi! ⌨️")};
  const flieg=(von,nach,text)=>{const fx=lpFx(el),a=fx.rel(von),b=fx.rel(nach),f=document.createElement("div");f.className="kl6-flug";f.textContent=text.slice(0,24)+(text.length>24?"…":"");f.style.left=a.x+"px";f.style.top=a.y+"px";fx.schirm.append(f);
    f.animate([{transform:"translate(-50%,-50%) scale(1)"},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(.6)`,opacity:.3}],{duration:550,easing:"cubic-bezier(.3,.9,.3,1)"}).onfinish=()=>f.remove()};
  zeichne();
  tkHoeren(ctx,e=>{if(fertig())return;const s=schritte[d.i],fx=lpFx(el),ok=s.k.length===1?strgT(e,s.k):s.k==="Ende"?["End","ArrowRight","ArrowDown"].includes(e.key):e.key===s.k;
    if(!ok){falsch++;fx.wackel(el.querySelector(".pa-info"));if(falsch>=2&&s.wie)el.querySelector("#klw").innerHTML="💡 "+s.wie;else agentSag("Andere Taste! Schau oben.","oops");return}
    falsch=0;const doc=el.querySelector("#kld"),clip=el.querySelector("#klc");
    if(s.k==="a")d.alle=true;
    if(s.k==="c"){d.clip=d.doc;flieg(doc,clip,d.doc)}
    if(s.k==="x"){d.clip=d.doc;d.hist.push(d.doc);flieg(doc,clip,d.doc);d.doc="";d.alle=false}
    if(s.k==="v"){d.hist.push(d.doc);flieg(clip,doc,d.clip);d.doc=(d.alle?"":d.doc)+(d.pos==="anfang"?"":"")+d.clip;d.alle=false;d.pos="ende"}
    if(s.k==="z"&&d.hist.length){d.doc=d.hist.pop();d.alle=false}
    if(s.k==="Ende"){d.alle=false;d.pos="ende"}if(s.k==="Home"){d.alle=false;d.pos="anfang"}
    if(s.k==="Enter"){d.hist.push(d.doc);d.doc+="\n";d.pos="ende"}
    if(s.k==="s")lpSchrei(el,"💾 GESPEICHERT!","","#2f6fd6",true);
    d.i++;ctx.speichern();setTimeout(()=>{zeichne();if(fertig()){lpSchrei(el,"KÜRZEL-PROFI!","","#19b48f");ctx.geschafft(punkte)}else lpFx(el).jubel(el.querySelector(".pa-info"),"✓")},s.k==="c"||s.k==="v"||s.k==="x"?450:120)});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mach alle Schritte mit der Tastatur.");return false};
  ctx.loesung=()=>{d.i=schritte.length;zeichne()};
}}}

/* ===== 10. Kopier-Mission: Text auf der Webseite mit der Maus markieren → Strg+C → ins Dokument klicken → Strg+V ===== */
function kopierMission({titel,punkte=10,merke,auftrag,satz="Ein Blauwal ist so lang wie drei Busse.",art="Kürzel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;const W=satz.split(" ");let mark=new Set(),zieht=false;
  const HIN=["<b>Markiere</b> den Satz: Maustaste drücken, über alle Wörter ziehen","Jetzt <b>kopieren</b>: "+tkKappe("Strg")+" + "+tkKappe("C"),"<b>Klick</b> ins Referat (rechts)","Jetzt <b>einfügen</b>: "+tkKappe("Strg")+" + "+tkKappe("V"),"Geschafft!"];
  const zeichne=()=>{const s=d.s;
    el.innerHTML=laptop(`<div class="kb-feld km"><div class="pa-info">${HIN[s]}</div><div class="km-reihe">
      ${lpFenster("Tier-Lexikon","🌐",`<div class="km-seite"><b>🐋 Der Blauwal</b><p class="km-satz">${W.map((w,i)=>`<span data-i="${i}" class="${s>=1?"mark":""}">${esc(w)}</span>`).join(" ")}</p><p class="km-rest">Er frisst jeden Tag bis zu 4 Tonnen Krill.</p></div>`,{cls:"auf km-web",farbe:"#6b7390"})}
      ${lpFenster("Mein Referat","📝",`<div class="km-doc${s>=3?" fokus":""}" id="kmd"><b>Referat: Wale</b><p>${s>=4?`<span class="neu">${esc(satz)}</span>`:""}${s===3?'<i class="sw-cursor"></i>':""}</p></div>`,{cls:"auf km-ref",farbe:"#2f6fd6"})}</div></div>`,{leiste:"Kopier-Mission",fort:[Math.min(s,4),4]});
    const fx=lpFx(el);
    if(s===0){const sp=[...el.querySelectorAll(".km-satz span")],p=el.querySelector(".km-satz");
      const ueber=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.dataset&&t.dataset.i!=null&&p.contains(t)){mark.add(+t.dataset.i);t.classList.add("mark")}};
      p.addEventListener("pointerdown",e=>{e.preventDefault();zieht=true;mark=new Set();sp.forEach(x=>x.classList.remove("mark"));p.setPointerCapture?.(e.pointerId);ueber(e)});
      p.addEventListener("pointermove",e=>{if(zieht)ueber(e)});
      p.addEventListener("pointerup",()=>{zieht=false;if(mark.size>=W.length){d.s=1;ctx.speichern();fx.jubel(p,"Markiert!");setTimeout(zeichne,400)}else{fx.popAn(p,"Noch nicht alles!","#c23b2e");sp.forEach(x=>x.classList.remove("mark"))}})}
    if(s===2)el.querySelector("#kmd").onclick=()=>{d.s=3;ctx.speichern();zeichne()};
    if(s===4)tfFertig(el,"Kopiert wie ein Profi! 📋")};
  tkHoeren(ctx,e=>{const fx=lpFx(el);
    if(d.s===1){if(strgT(e,"c")){d.s=2;ctx.speichern();lpSchrei(el,"KOPIERT!","Der Computer merkt sich den Satz.","#2f6fd6",true);setTimeout(zeichne,500)}else fx.wackel(el.querySelector(".pa-info"))}
    else if(d.s===3){if(strgT(e,"v")){d.s=4;ctx.speichern();zeichne();lpSchrei(el,"EINGEFÜGT!","","#19b48f");ctx.geschafft(punkte)}else fx.wackel(el.querySelector(".pa-info"))}
    else if(d.s===2&&strgT(e,"v")){fx.wackel(el.querySelector(".pa-info"));agentSag("Erst ins Referat klicken!","oops")}});
  zeichne();
  ctx.fertig=()=>!!(d.s>=4);ctx.pruefer=()=>{if(d.s>=4){ctx.geschafft(punkte);return true}meldung(el,false,"Mach alle Schritte: markieren, kopieren, klicken, einfügen.");return false};
  ctx.loesung=()=>{d.s=4;zeichne()};
}}}

/* ===== 11. Text-Reparatur: Satz mit Fehlern – Cursor mit Pfeilen/Klick setzen, löschen, tippen, bis er wie das Vorbild aussieht ===== */
function textReparatur({titel,punkte=10,merke,auftrag,runden:R_,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.67,1),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let t="",c=0,warte=false;
  const fertig=()=>d.r>=runden.length;
  const neu=()=>{if(fertig())return;t=runden[d.r][0];c=t.length};
  const diff=()=>{const z=runden[d.r][1];let a=0;while(a<t.length&&a<z.length&&t[a]===z[a])a++;let b=0;while(b<t.length-a&&b<z.length-a&&t[t.length-1-b]===z[z.length-1-b])b++;return[a,t.length-b]};
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld tr6"></div>`,{leiste:"Text-Werkstatt",fort:[runden.length,runden.length]});tfFertig(el,"Alles repariert! 🔧");return}
    const [a,b]=diff(),z=runden[d.r][1];
    el.innerHTML=laptop(`<div class="kb-feld tr6"><div class="tr6-vorbild"><small>✅ So soll es aussehen</small><b>${esc(z)}</b></div>
      ${lpFenster("Text-Werkstatt","🔧",`<div class="tr6-text" id="trt">${[...t].map((x,i)=>`<span data-i="${i}" class="${i>=a&&i<b?"falsch":""}">${i===c?'<i class="sw-cursor"></i>':""}${x===" "?"&nbsp;":esc(x)}</span>`).join("")}<span data-i="${t.length}" class="end">${c===t.length?'<i class="sw-cursor"></i>':""}&nbsp;</span></div>
        <div class="tr6-hilfe">${["ArrowLeft","ArrowRight","Backspace","Delete"].map(k=>tkKappe(TK_NAME[k])).join(" ")} <span>oder in den Text klicken</span></div>`,{cls:"auf tr6-fenster",farbe:"#f2643b"})}</div>`,{leiste:"Text-Werkstatt",fort:[d.r,runden.length]});
    el.querySelectorAll("#trt span").forEach(s=>s.onclick=()=>{c=+s.dataset.i;zeichne()})};
  const pruef=()=>{if(t===runden[d.r][1]){warte=true;const fx=lpFx(el);lpSchrei(el,"REPARIERT!","","#19b48f",true);fx.jubel(el.querySelector(".tr6-fenster"),"Perfekt!");d.r++;ctx.speichern();
    setTimeout(()=>{warte=false;neu();zeichne();if(fertig())ctx.geschafft(punkte)},1100)}};
  neu();zeichne();
  tkHoeren(ctx,e=>{if(fertig()||warte||e.ctrlKey||e.metaKey)return;
    if(e.key==="ArrowLeft")c=Math.max(0,c-1);else if(e.key==="ArrowRight")c=Math.min(t.length,c+1);else if(e.key==="Home")c=0;else if(e.key==="End")c=t.length;
    else if(e.key==="Backspace"){if(c>0){t=t.slice(0,c-1)+t.slice(c);c--}}else if(e.key==="Delete"){t=t.slice(0,c)+t.slice(c+1)}
    else if(e.key.length===1){t=t.slice(0,c)+e.key+t.slice(c);c++}else return;
    zeichne();pruef()});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Repariere den Satz, bis er wie das Vorbild aussieht.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ===== 12. Agenten-Parcours: Gemischte Maus-Aufgaben in schneller Folge – Klick, Doppelklick, Rechtsklick, Ziehen, Halten ===== */
const PC_ART={klick:["🎯","KLICK!"],doppel:["🔓","DOPPELKLICK!"],rechts:["🐞","RECHTSKLICK!"],ziehen:["📦","ZIEHEN!"],halten:["👆","HALTEN!"]};
function agentenParcours({titel,punkte=10,merke,auftrag,aufgaben:A_,art="Maus"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const aufgaben=weniger(A_,.6,4),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let aus=false;
  el.innerHTML=laptop(`<div class="kb-feld pc6"><div class="pc6-feld" id="pcf"></div><div class="ar-zahl" id="pcz">🏃 <b>${d.i}</b> / ${aufgaben.length}</div></div>`,{leiste:"Agenten-Parcours"});
  const F=el.querySelector("#pcf"),fx=lpFx(el);
  const fertig=()=>{F.innerHTML="";tfFertig(el,"Parcours geschafft! 🏅")};
  if(d.i>=aufgaben.length){fertig();ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const geschafft=(e)=>{const m=fx.rel(e);lpFunken(el,m.x,m.y,10);fx.pop(m.x,m.y-50,lpZuf(["Zack!","Sauber!","Bäm!"]),"#0f7a5f");d.i++;ctx.speichern();el.querySelector("#pcz b").textContent=d.i;
    if(d.i>=aufgaben.length){lpSchrei(el,"MEISTER-AGENT!","Alle Maus-Tricks geschafft!","#19b48f");setTimeout(fertig,900);ctx.geschafft(punkte)}else setTimeout(naechste,350)};
  const naechste=()=>{if(aus)return;F.innerHTML="";const a=aufgaben[d.i],[ico,txt]=PC_ART[a],B=F.clientWidth,H=F.clientHeight;lpSchrei(el,txt,"","#f2643b",true);
    const x=30+Math.random()*(B-200),y=20+Math.random()*(H-140);
    const z=document.createElement("button");z.className="pc6-ziel "+a;z.style.left=x+"px";z.style.top=y+"px";z.innerHTML=`<span>${ico}</span><small>${txt.replace("!","")}</small>${a==="halten"?'<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="sc-ring"/></svg>':""}`;F.append(z);
    const falsch=t=>{fx.popAn(z,t,"#c23b2e",0,-60);fx.wackel(z);ctx.fehler()};
    if(a==="klick")z.addEventListener("click",()=>geschafft(z));
    if(a==="doppel")lpDoppel(z,()=>geschafft(z),()=>falsch("Doppelt!"));
    if(a==="rechts"){lpRechts(z,()=>geschafft(z));z.addEventListener("click",()=>falsch("Rechte Taste!"))}
    if(a==="halten"){const r=z.querySelector(".sc-ring"),U=2*Math.PI*54;r.style.strokeDasharray=U;r.style.strokeDashoffset=U;let s=0,raf=0;
      z.addEventListener("pointerdown",e=>{e.preventDefault();s=performance.now();const f=t=>{if(!s)return;const p=Math.min(1,(t-s)/1300);r.style.strokeDashoffset=U*(1-p);if(p>=1){s=0;geschafft(z)}else raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)});
      ["pointerup","pointerleave","pointercancel"].forEach(n=>z.addEventListener(n,()=>{if(s){s=0;cancelAnimationFrame(raf);r.style.strokeDashoffset=U;falsch("Länger halten!")}}));z.addEventListener("contextmenu",e=>e.preventDefault())}
    if(a==="ziehen"){const k=document.createElement("div");k.className="pc6-korb";const kx=x>B/2?40:B-160;k.style.left=kx+"px";k.style.top=(H/2-50)+"px";k.innerHTML="<span>🧺</span><small>hier rein</small>";F.append(k);
      const zz=lpZiehbar(z,{ziele:()=>[k],beimLoslassen:t=>{zz.einsaugen(t,()=>{k.remove();geschafft(t)});return true},beiKlick:()=>falsch("Festhalten und ziehen!")})}};
  ctx.beimVerlassen(()=>{aus=true});
  lpLos(el,naechste,()=>aus);
  ctx.fertig=()=>!!(d.i>=aufgaben.length);ctx.pruefer=()=>{if(d.i>=aufgaben.length){ctx.geschafft(punkte);return true}meldung(el,false,"Schaff zuerst den ganzen Parcours.");return false};
  ctx.loesung=()=>{d.i=aufgaben.length;ctx.speichern()};
}}}

/* ===== 13. Laser-Gang: Zeiger durch den Gang führen, ohne die Laser zu berühren ===== */
function laserGang({titel,punkte=15,merke,auftrag,gaenge:G_,art="Maus"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),gaenge=G_.map(g=>({...g,b:g.b+(L?14:0)})),d=ctx.daten.lp||(ctx.daten.lp={});d.g=d.g||0;let aktiv=false;
  const zeichne=()=>{const fertig=d.g>=gaenge.length,g=gaenge[d.g]||{};
    el.innerHTML=laptop(`<div class="kb-feld lg6">${fertig?"":`<svg class="lg6-svg" viewBox="0 0 600 300" id="lgs"><rect width="600" height="300" rx="16" fill="#1b1e36"/>
      <path d="${g.d}" class="lg6-laser" stroke-width="${g.b+10}"/><path d="${g.d}" id="lgp" class="lg6-gang" stroke-width="${g.b}"/>
      <g class="lg6-start" id="lgst"><circle cx="${g.start[0]}" cy="${g.start[1]}" r="${g.b/2-2}"/><text x="${g.start[0]}" y="${g.start[1]+5}">START</text></g>
      <g class="lg6-ziel" id="lgzi"><circle cx="${g.ziel[0]}" cy="${g.ziel[1]}" r="${g.b/2-2}"/><text x="${g.ziel[0]}" y="${g.ziel[1]+6}">🏁</text></g></svg>
      <div class="pa-info lg6-info" id="lgi">${aktiv?"Langsam zum 🏁!":"Fahr mit dem Zeiger auf <b>START</b>"}</div>`}</div>`,{leiste:"Laser-Gang",fort:[Math.min(d.g,gaenge.length),gaenge.length]});
    if(fertig){tfFertig(el,"Durch den Laser-Gang! 🔴");return}
    const svg=el.querySelector("#lgs"),p=el.querySelector("#lgp"),fx=lpFx(el),info=el.querySelector("#lgi");aktiv=false;
    const pkt=e=>{const P=svg.createSVGPoint();P.x=e.clientX;P.y=e.clientY;return P.matrixTransform(svg.getScreenCTM().inverse())};
    const nah=(q,[x,y])=>Math.hypot(q.x-x,q.y-y)<g.b/2;
    svg.addEventListener("pointermove",e=>{const q=pkt(e);
      if(!aktiv){if(nah(q,g.start)){aktiv=true;svg.classList.add("an");info.innerHTML="Langsam zum 🏁!"}return}
      if(nah(q,g.ziel)){aktiv=false;svg.classList.remove("an");lpSchrei(el,"DURCH!","","#19b48f",true);d.g++;ctx.speichern();setTimeout(()=>{zeichne();if(d.g>=gaenge.length)ctx.geschafft(punkte)},900);return}
      if(!p.isPointInStroke(q)){aktiv=false;svg.classList.remove("an");svg.classList.add("zap");setTimeout(()=>svg.classList.remove("zap"),400);fx.pop(fx.rel(svg).x,fx.rel(svg).y,"ZZZAP! ⚡","#ff4d4d");ctx.fehler();info.innerHTML="Laser berührt! Zurück auf <b>START</b>"}})};
  zeichne();
  ctx.fertig=()=>!!(d.g>=gaenge.length);ctx.pruefer=()=>{if(d.g>=gaenge.length){ctx.geschafft(punkte);return true}meldung(el,false,"Führ den Zeiger durch alle Gänge.");return false};
  ctx.loesung=()=>{d.g=gaenge.length;zeichne()};
}}}

/* ===== 14. Blitz-Quiz: Frage + Antwort-Knöpfe, optional mit Hinweisen („Was bin ich?“) ===== */
function blitzQuiz({titel,punkte=10,merke,auftrag,fragen:F_,art="Quiz"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const fragen=weniger(F_,.7,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let h=1,warte=false;const FARB=["#ffd6e3","#d8ecff","#e3f6d8","#fff1c4"];
  const fertig=()=>d.i>=fragen.length;
  const zeichne=()=>{const q=fragen[d.i];
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld aw"></div>`,{leiste:"Quiz",fort:[fragen.length,fragen.length]});tfFertig(el,"Alles gewusst! 🧠");return}
    const antw=q.antw||(q.mix??=[q.richtig,...q.falsch].sort(()=>Math.random()-.5));q.antw=antw;
    el.innerHTML=laptop(`<div class="kb-feld aw bq"><div class="aw-buehne rein">${q.hinweise?`<div class="bq-hinw">${q.hinweise.slice(0,h).map((x,i)=>`<p style="--v:${i*80}ms">💡 ${x}</p>`).join("")}</div>${h<q.hinweise.length?`<button class="btn ghost bq-mehr" id="bqm">Noch ein Hinweis</button>`:""}`:`<div class="aw-frage"><b>${q.frage}</b></div>`}
      <div class="aw-blasen">${antw.map((a,i)=>`<button class="aw-blase" style="--f:${FARB[i%4]};--v:${i*70}ms" data-r="${a===q.richtig?1:0}">${esc(a)}</button>`).join("")}</div></div></div>`,{leiste:"Quiz",fort:[d.i,fragen.length]});
    const fx=lpFx(el);el.querySelector("#bqm")?.addEventListener("click",()=>{h++;zeichne()});
    el.querySelectorAll(".aw-blase").forEach(b=>b.onclick=()=>{if(warte)return;
      if(b.dataset.r==="1"){warte=true;b.classList.add("richtig");fx.popAn(b,lpZuf(["Richtig!","Genau!","Stark!"]),"#0f7a5f",0,-30);d.i++;h=1;ctx.speichern();
        setTimeout(()=>{const bu=el.querySelector(".aw-buehne");bu.classList.remove("rein");bu.classList.add("raus");setTimeout(()=>{warte=false;zeichne();if(fertig()){lpSchrei(el,"ALLES GEWUSST!","","#19b48f");ctx.geschafft(punkte)}},220)},650)}
      else{ctx.fehler();b.classList.add("falsch");b.disabled=true}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Beantworte zuerst alle Fragen.");return false};
  ctx.loesung=()=>{d.i=fragen.length;zeichne()};
}}}
