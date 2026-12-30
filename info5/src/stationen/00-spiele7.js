/* ---------- Agenten-Spiele Station 2 „Was steckt im Computer?“ (ab Schuljahr 2027/28, seit 03.12.2026) ----------
   Gleicher Stil wie Station 1 neu (00-spiele6.js): 3-2-1-LOS, große Einblendungen, Combos, Weiter-Knöpfe statt Hetze.
   Klicken reicht überall – Ziehen geht zusätzlich, wo es passt. */

const lpMisch=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
/* Ein Element zu einem Ziel fliegen lassen (Kopie fliegt, Original bleibt stehen) */
function lpFlug(el,von,nach,{html,cls="pf-flug",ms=520}={},fertig){const fx=lpFx(el),a=fx.rel(von),b=fx.rel(nach),f=document.createElement("div");f.className=cls;f.innerHTML=html??von.innerHTML;
  f.style.left=a.x+"px";f.style.top=a.y+"px";fx.schirm.append(f);
  f.animate([{transform:"translate(-50%,-50%) scale(1)"},{transform:`translate(calc(-50% + ${(b.x-a.x)*.5}px),calc(-50% + ${(b.y-a.y)*.5-40}px)) scale(.9)`,offset:.5},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(.55)`,opacity:.2}],
    {duration:ms,easing:"cubic-bezier(.4,0,.4,1)"}).onfinish=()=>{f.remove();fertig&&fertig()}}
const ZAHNRAD=(c="#8a93b3")=>`<svg class="pf-rad" viewBox="0 0 40 40"><path fill="${c}" d="M17 2h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z"/><circle cx="20" cy="20" r="6" fill="#fff"/></svg>`;
const weiterKnopf=(text="Weiter ▶")=>`<button class="btn pf-weiter" id="pfw">${text}</button>`;

/* ===== 1. Fließband: Karten fahren übers Band – klick die richtige Kiste (oder zieh die Karte hinein) ===== */
/* Sortier-Fabrik (seit 05.12.2026, wie die Code-Fabrik in Info7): Wand mit Schild und Zahnrädern, Wellen-Anzeige, Info-Schirm,
   Band mit Rollen, Kisten mit Deckel. Was vom Band fällt, rutscht in den Schacht am Ende (kein „schwarzes Loch“ mehr) und kommt wieder. */
const SF_ZAHN=`<svg viewBox="0 0 40 40"><path d="M20 3l3 5 5-2 1 5 5 1-2 5 5 3-5 3 2 5-5 1-1 5-5-2-3 5-3-5-5 2-1-5-5-1 2-5-5-3 5-3-2-5 5-1 1-5 5 2z" fill="currentColor" stroke="#1f2340" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="20" r="5" fill="#fff" stroke="#1f2340" stroke-width="1.6"/></svg>`;
const sfMedaille=(emoji,farbe,cls="")=>`<span class="sf-med ${cls}" style="--mf:${farbe}"><span>${emoji}</span></span>`;
function fliessband({titel,punkte=10,merke,auftrag,toepfe,karten:K_,art="Sortieren",leiste="Sortier-Band",tempo:T0=46,welle:WN=3,schild="SORTIER-FABRIK"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),karten=weniger(K_,.7,4),d=ctx.daten.lp||(ctx.daten.lp={});d.f=d.f||0;
  if(!d.reihe||d.reihe.length!==karten.length){d.reihe=lpMisch(karten.map((k,i)=>i));d.ok=[];ctx.speichern()}
  const FARBEN=["#2f6fd6","#f2643b","#7a5af5","#19b48f"];
  let aus=false,raf=0,live=false,akt=null,x=0,letzt=0,combo=0,basis=L?Math.round(T0*.75):T0;
  const welle=()=>Math.floor(d.ok.length/WN)+1,tempo=()=>basis+(welle()-1)*(L?6:11);
  const fertig=()=>d.ok.length>=karten.length;
  const kName=k=>toepfe.find(t=>t[0]===k)||["","",""];
  el.innerHTML=laptop(`<div class="kb-feld sf"><div class="sf-wand">
      <div class="sf-schild"><span class="sf-z z1">${SF_ZAHN}</span><b>${schild}</b><span class="sf-z z2">${SF_ZAHN}</span></div>
      <div class="sf-hud"><div class="sf-welle" id="fbw">Welle <b>1</b></div><div class="sf-zahl" id="fbz">📦 <b>${d.ok.length}</b> / ${karten.length}</div></div>
      <div class="sf-schirm"><small>Zuletzt</small><div id="fbv"><em>Sortier die erste Karte!</em></div></div>
      <div class="sf-tipp">👆 <span><b>Klick die passende Kiste</b>, solange die Karte auf dem Band fährt – oder <b>zieh</b> sie hinein.</span></div></div>
    <div class="sf-band"><div class="sf-start"></div><div class="sf-bahn" id="fbb"></div><div class="sf-rollen" id="fbr"></div><div class="sf-ende" title="Hier fällt die Karte runter"><span></span></div></div>
    <div class="sf-kisten n${toepfe.length}">${toepfe.map(([k,t,ico],i)=>`<button class="sf-kiste" data-k="${k}" style="--kf:${FARBEN[i%4]}"><span class="sf-deckel"></span><span class="sf-front">${sfMedaille(ico,FARBEN[i%4])}<b>${t}</b></span><i class="sf-n">0</i></button>`).join("")}</div></div>`,{leiste});
  const B=el.querySelector("#fbb"),R=el.querySelector("#fbr"),fx=lpFx(el),z=el.querySelector("#fbz"),W=el.querySelector("#fbw"),V=el.querySelector("#fbv"),kisten=[...el.querySelectorAll(".sf-kiste")],band=el.querySelector(".sf-band");
  const zaehl=()=>kisten.forEach(k=>k.querySelector(".sf-n").textContent=d.ok.filter(i=>karten[i][2]===k.dataset.k).length);zaehl();
  const bandTempo=()=>{R.style.animationDuration=(36/tempo()).toFixed(2)+"s";el.querySelectorAll(".sf-z svg").forEach(g=>g.style.animationDuration=(300/tempo()).toFixed(2)+"s");W.innerHTML=`Welle <b>${welle()}</b>`};bandTempo();
  if(fertig()){tfFertig(el,"Alles sortiert! ✅");ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const naechste=()=>{const offen=d.reihe.filter(i=>!d.ok.includes(i));if(!offen.length)return;const i=offen[0];
    const c=document.createElement("button");c.className="sf-karte";c.innerHTML=`<span class="sf-ico">${karten[i][1]}</span><b>${karten[i][0]}</b>`;B.append(c);x=-c.offsetWidth-20;c.style.left=x+"px";akt={i,el:c};
    const zb=lpZiehbar(c,{ziele:()=>kisten,beimLoslassen:t=>{wirf(t);return"halten"}});akt.zb=zb};
  const wirf=kiste=>{if(!live||!akt)return;const {i,el:c}=akt;
    if(kiste.dataset.k!==karten[i][2]){d.f++;combo=0;ctx.speichern();kiste.classList.remove("nein");void kiste.offsetWidth;kiste.classList.add("nein");fx.nein(kiste,"Falsche Kiste!");akt.zb?.zurueck();return}
    const w0=welle();akt=null;d.ok.push(i);ctx.speichern();
    kiste.classList.remove("schluckt");void kiste.offsetWidth;kiste.classList.add("schluckt");
    lpFlug(el,c,kiste.querySelector(".sf-deckel"),{cls:"pf-flug sf-flieg",html:c.innerHTML,ms:420});c.remove();
    setTimeout(()=>{if(aus)return;const m=fx.rel(kiste);lpFunken(el,m.x,m.y-30,10);zaehl()},380);
    const t=kName(karten[i][2]);V.innerHTML=`<div class="sf-info"><span>${karten[i][1]}</span><p><b>${karten[i][0]}</b><small>→ ${t[1]}</small></p></div>`;V.classList.remove("neu");void V.offsetWidth;V.classList.add("neu");
    combo++;const m=fx.rel(kiste);
    if(combo===3||combo===5||combo===8)lpSchrei(el,`${combo}er-COMBO!`,"","#f2a20c",true);else fx.pop(m.x,m.y-70,lpZuf(["Rein damit!","Passt!","Zack!","Genau!"]),"#0f7a5f");
    z.innerHTML=`📦 <b>${d.ok.length}</b> / ${karten.length}`;
    if(fertig()){live=false;band.classList.remove("laeuft");lpSchrei(el,"BAND LEER!","Alles sortiert!","#19b48f");setTimeout(()=>{if(aus)return;tfFertig(el,"Alles sortiert! ✅");ctx.geschafft(tfStrafe(punkte,d.f))},1300);return}
    if(welle()>w0){bandTempo();band.classList.add("schnell");setTimeout(()=>band.classList.remove("schnell"),1200);
      setTimeout(()=>{if(!aus)lpSchrei(el,`WELLE ${welle()}`,"Das Band wird schneller!","#7a5af5",true)},500);setTimeout(()=>{if(!aus)naechste()},1500)}
    else setTimeout(()=>{if(!aus)naechste()},450)};
  kisten.forEach(k=>k.addEventListener("click",()=>wirf(k)));
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-(letzt||t))/1000);letzt=t;
    if(live&&akt&&!akt.el.classList.contains("zieht")){x+=tempo()*dt;akt.el.style.left=x+"px";
      /* Ende des Bandes: Karte kippt in den Schacht und kommt später wieder */
      if(x>B.clientWidth-akt.el.offsetWidth*.55){const c=akt.el,ci=akt.i;akt=null;combo=0;c.classList.add("faellt");el.querySelector(".sf-ende")?.classList.add("schluckt");
        setTimeout(()=>el.querySelector(".sf-ende")?.classList.remove("schluckt"),700);agentSag("Runtergefallen! Die Karte kommt gleich nochmal.","oops");
        d.reihe.push(d.reihe.splice(d.reihe.indexOf(ci),1)[0]);ctx.speichern();setTimeout(()=>{c.remove();if(!aus)naechste()},650)}}
    raf=requestAnimationFrame(schleife)};
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf)});
  lpLos(el,()=>{live=true;band.classList.add("laeuft");naechste();raf=requestAnimationFrame(schleife)},()=>aus);
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Sortiere zuerst alle Karten vom Band.");return false};
  ctx.loesung=()=>{d.ok=karten.map((k,i)=>i);ctx.speichern();aus=true;zaehl();tfFertig(el,"Alles sortiert! ✅")};
}}}

/* ===== 2. Geräte-Regen: Geräte fallen – klick nur die, die zur Regel passen. Wellen wie bei den Drohnen ===== */
function geraeteRegen({titel,punkte=10,merke,auftrag,dinge,wellen:W_,art="Klick"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),W=W_.map(w=>({...w,n:L?Math.ceil(w.n*.6):w.n})),d=ctx.daten.lp||(ctx.daten.lp={});d.f=d.f||0;
  let w=-1,treffer=0,bs=[],raf=0,letzt=0,live=false,aus=false,naechst=0,combo=0;const tims=[];
  el.innerHTML=laptop(`<div class="kb-feld gr"><div class="gr-feld" id="grf"></div><div class="gr-regel" id="grr"></div><div class="ar-zahl" id="grz">🎯 bereit</div></div>`,{leiste:"Geräte-Regen"});
  const F=el.querySelector("#grf"),fx=lpFx(el),z=el.querySelector("#grz"),R=el.querySelector("#grr");
  if(d.fertig){tfFertig(el,"Regen-Profi! ☔");ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const neu=()=>{const W0=W[w],passend=dinge.filter(x=>x[2]===W0.k),rest=dinge.filter(x=>x[2]!==W0.k&&(!W0.nur||W0.nur.includes(x[2])));
    const nimm=Math.random()<.5?lpZuf(passend):lpZuf(rest),b=document.createElement("button");b.className="gr-ding";b.innerHTML=`<span>${nimm[1]}</span><b>${nimm[0]}</b>`;
    const o={el:b,dg:nimm,x:20+Math.random()*(F.clientWidth-130),y:-70,v:(L?40:52)+w*10+Math.random()*12};
    b.addEventListener("pointerdown",e=>{e.preventDefault();klick(o)});F.append(b);bs.push(o)};
  const klick=o=>{if(!live||o.weg)return;const m=fx.rel(o.el),W0=W[w];
    if(o.dg[2]!==W0.k){d.f++;combo=0;ctx.speichern();fx.pop(m.x,m.y-40,W0.nein||"Passt nicht!","#c23b2e");fx.wackel(o.el);agentSag(`${o.dg[0]}: ${W0.warum?.[o.dg[2]]||"passt nicht zur Regel"}`,"oops");return}
    o.weg=true;bs=bs.filter(x=>x!==o);o.el.classList.add("platzt");setTimeout(()=>o.el.remove(),300);lpFunken(el,m.x,m.y,10);treffer++;
    combo++;if(combo===3||combo===6)lpSchrei(el,`${combo}er-COMBO!`,"","#f2a20c",true);else fx.pop(m.x,m.y-40,lpZuf(["Treffer!","Genau!","Zack!"]),"#0f7a5f");
    z.innerHTML=`🎯 <b>${treffer}</b> / ${W0.n}`;if(treffer>=W0.n)weiter()};
  const weiter=()=>{live=false;bs.forEach(o=>o.el.remove());bs=[];
    if(w===W.length-1){lpSchrei(el,"REGEN VORBEI!","Du kennst die Geräte!","#19b48f");d.fertig=true;ctx.speichern();tims.push(setTimeout(()=>{tfFertig(el,"Regen-Profi! ☔");ctx.geschafft(tfStrafe(punkte,d.f))},1500));return}
    if(w>=0)lpSchrei(el,"WELLE GESCHAFFT!","","#19b48f",true);tims.push(setTimeout(welle,w>=0?1100:0))};
  const welle=()=>{if(aus)return;w++;treffer=0;combo=0;const W0=W[w];lpSchrei(el,W0.s,W0.sub);R.innerHTML=`${W0.ico||"🎯"} ${W0.regel}`;R.classList.remove("neu");void R.offsetWidth;R.classList.add("neu");
    z.innerHTML=`🎯 <b>0</b> / ${W0.n}`;tims.push(setTimeout(()=>{live=true},1500))};
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-(letzt||t))/1000);letzt=t;const H=F.clientHeight;
    if(live&&t>naechst&&bs.length<(L?2:3)){neu();naechst=t+(L?1500:1100)}
    for(const o of bs.slice()){o.y+=o.v*dt;if(o.y>H-10){o.weg=true;bs=bs.filter(x=>x!==o);o.el.classList.add("weg");setTimeout(()=>o.el.remove(),300)}o.el.style.transform=`translate(${o.x}px,${o.y}px)`}
    raf=requestAnimationFrame(schleife)};
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf);tims.forEach(clearTimeout)});
  lpLos(el,()=>{raf=requestAnimationFrame(schleife);weiter()},()=>aus);
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Spiel zuerst alle Wellen.");return false};
  ctx.loesung=()=>{d.fertig=true;ctx.speichern()};
}}}

/* ===== 3. EVA-Maschine: Für jedes Gerät die Karten in E – V – A einsetzen. Dann läuft die Maschine ===== */
function evaMaschine({titel,punkte=15,merke,auftrag,runden:R_,art="EVA"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.7,2),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.s=d.s||0;d.f=d.f||0;let warte=false;
  const SL=[["e","Eingabe","⬇️"],["v","Verarbeitung","⚙️"],["a","Ausgabe","⬆️"]];
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld em"></div>`,{leiste:"EVA-Maschine",fort:[runden.length,runden.length]});tfFertig(el,"EVA-Meister! ⚙️");return}
    const R=runden[d.r];R.mix??=lpMisch([["e",R.e],["v",R.v],["a",R.a],...(R.extra||[]).map(x=>["x",x])]);const fertigR=d.s>=3;
    el.innerHTML=laptop(`<div class="kb-feld em"><div class="em-geraet"><span>${R.ico}</span><b>${R.geraet}</b></div>
      <div class="em-maschine${fertigR?" laeuft":""}">${SL.map(([k,t,ico],i)=>`<div class="em-slot${i===d.s?" jetzt":""}${i<d.s?" voll":""}" data-k="${k}"><small>${ico} ${t}</small><p>${i<d.s?esc(R[k]):i===d.s?"Welche Karte?":""}</p>${k==="v"?ZAHNRAD():""}</div>${i<2?'<i class="em-rohr"><u></u></i>':""}`).join("")}</div>
      ${fertigR?`<div class="em-ok">✅ Die Maschine läuft! ${weiterKnopf(d.r+1<runden.length?"Nächstes Gerät ▶":"Fertig ▶")}</div>`:`<div class="em-karten">${R.mix.map(([k,t],i)=>{const benutzt=SL.findIndex(s=>s[0]===k)<d.s&&k!=="x";return benutzt?"":`<button class="em-karte" data-k="${k}" style="--v:${i*60}ms">${esc(t)}</button>`}).join("")}</div>`}</div>`,
      {leiste:"EVA-Maschine",fort:[d.r,runden.length]});
    const fx=lpFx(el);
    if(fertigR){el.querySelector("#pfw").onclick=()=>{d.r++;d.s=0;ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"EVA-MEISTER!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};return}
    el.querySelectorAll(".em-karte").forEach(b=>b.onclick=()=>{if(warte)return;const soll=SL[d.s][0],slot=el.querySelector(".em-slot.jetzt");
      if(b.dataset.k!==soll){d.f++;ctx.speichern();fx.nein(b,b.dataset.k==="x"?"Gehört nicht dazu!":`Das ist nicht die ${SL[d.s][1]}!`);return}
      warte=true;lpFlug(el,b,slot,{html:b.innerHTML,cls:"pf-flug em-flieg"},()=>{warte=false;d.s++;ctx.speichern();zeichne();
        const s2=el.querySelectorAll(".em-slot")[d.s-1];if(s2){fx.jubel(s2,lpZuf(["Passt!","Genau!","Rein damit!"]))}
        if(d.s>=3)lpSchrei(el,"MASCHINE LÄUFT!","","#19b48f",true)});b.style.visibility="hidden"})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Bau zuerst alle Maschinen fertig.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ===== 4. Geheime Maschine: Etwas hineinwerfen, schauen was herauskommt, Regel erraten =====
   Neu 05.12.2026 (Talib: Kinder merkten nicht, dass nach der ersten Zahl noch zwei kommen): Schritt 1 und 2 stehen sichtbar da,
   drei Lampen an der Maschine zählen die Versuche („Noch 2 Zahlen!“), die Zahl fliegt in den Trichter, die Zahnräder drehen sich,
   das Ergebnis rollt aus der Rutsche auf den Notizzettel. Erst wenn alle Lampen grün sind, öffnet Schritt 2 (Raten). */
function geheimMaschine({titel,punkte=15,merke,auftrag,runden:R_,wort=false,art="Knobeln"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.7,2),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.f=d.f||0;let log=[],warte=false,geloest=false,aus=false;
  const EIN=wort?["Hund","Katze","Ball","Sonne","Pizza","Lego","Oma"]:[1,2,3,4,5,6,7,8,9,10];
  const NOETIG=wort?2:3,wortName=n=>wort?(n===1?"Wort":"Wörter"):(n===1?"Zahl":"Zahlen");
  const fertig=()=>d.r>=runden.length;
  ctx.beimVerlassen?.(()=>{aus=true});
  const lampen=()=>Array.from({length:NOETIG},(_,k)=>`<i class="${k<log.length?"an":""}"></i>`).join("");
  const zaehlerHtml=()=>{const rest=NOETIG-log.length;return rest>0?`Noch <b>${rest}</b> ${wortName(rest)}!`:`<b>Genug ausprobiert!</b> Jetzt raten.`};
  const zettel=()=>log.length?log.map(([a,b],k)=>`<p class="${k===0?"neu":""}"><span>${esc(String(a))}</span><i>→</i><b>${esc(String(b))}</b></p>`).join(""):`<em>Hier steht gleich,<br>was herauskommt.</em>`;
  const unten=R=>geloest?`<div class="em-ok">🔍 Richtig: Die Maschine <b>${esc(R.regel)}</b>! ${weiterKnopf(d.r+1<runden.length?"Nächste Maschine ▶":"Fertig ▶")}</div>`
    :log.length>=NOETIG?`<div class="gm2-schritt an"><i>2</i>Was macht die Maschine?</div><div class="gm-regeln gm2-regeln">${R.mix.map(r=>`<button class="aw-blase gm-regel" data-r="${r===R.regel?1:0}">${esc(r)}</button>`).join("")}</div>`
    :`<div class="gm2-schritt zu"><i>2</i>Danach rätst du, was die Maschine macht. <span aria-hidden="true">🔒</span></div>`;
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld gm2"></div>`,{leiste:"Geheime Maschine",fort:[runden.length,runden.length]});tfFertig(el,"Maschine durchschaut! 🔍");return}
    const R=runden[d.r];R.mix??=lpMisch([R.regel,...R.falsch]);
    el.innerHTML=laptop(`<div class="kb-feld gm2${wort?" wort":""}">
      <div class="gm2-links"><div class="gm2-schritt${log.length<NOETIG?" an":" ok"}"><i>${log.length<NOETIG?1:"✓"}</i>Wirf ${NOETIG} ${wortName(NOETIG)} hinein</div>
        <div class="gm2-steine${log.length<NOETIG?" ruf":""}">${EIN.map(v=>`<button class="gm-stein" data-v="${v}">${v}</button>`).join("")}</div></div>
      <div class="gm2-mitte"><div class="gm2-maschine">
          <div class="gm2-trichter" id="gmt"><span>REIN</span></div>
          <div class="gm2-box" id="gmb"><span class="gm2-name">Maschine ${d.r+1}</span><b class="gm2-fz">?</b>${ZAHNRAD("#ffd23f")}${ZAHNRAD("#8fb8ff")}${ZAHNRAD("#ff9fb8")}
            <div class="gm2-lampen" id="gml" title="Versuche">${lampen()}</div></div>
          <div class="gm2-rutsche" id="gmr"><span>RAUS</span></div></div>
        <div class="gm2-zaehler${log.length>=NOETIG?" voll":""}" id="gmz">${zaehlerHtml()}</div></div>
      <div class="gm2-rechts"><div class="gm2-zettel"><h4><span>rein</span><span>raus</span></h4><div id="gmzt">${zettel()}</div></div></div>
      <div class="gm2-unten" id="gmu">${unten(R)}</div></div>`,
      {leiste:"Geheime Maschine",fort:[d.r,runden.length]});
    const fx=lpFx(el),box=el.querySelector("#gmb");
    if(geloest){el.querySelector("#pfw").onclick=()=>{d.r++;log=[];geloest=false;ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"DURCHSCHAUT!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};return}
    el.querySelectorAll(".gm-stein").forEach(b=>b.onclick=()=>{if(warte)return;warte=true;const v=wort?b.dataset.v:+b.dataset.v;b.classList.add("benutzt");
      const t=el.querySelector("#gmt");
      lpFlug(el,b,t,{cls:"pf-flug gm-flieg",ms:560},()=>{if(aus)return;t.classList.add("schluckt");box.classList.add("arbeitet");
        setTimeout(()=>{if(aus)return;t.classList.remove("schluckt");box.classList.remove("arbeitet");const out=R.f(v);
          /* Ergebnis rollt aus der Rutsche und fliegt auf den Notizzettel */
          const r=el.querySelector("#gmr"),k=document.createElement("b");k.className="gm2-kugel";k.textContent=String(out);r.append(k);
          setTimeout(()=>{if(aus)return;const zt=el.querySelector("#gmzt");lpFlug(el,k,zt,{cls:"pf-flug gm-flieg aus",ms:480},()=>{if(aus)return;
            log.unshift([v,out]);log=log.slice(0,5);warte=false;const war=log.length;
            if(war===NOETIG){zeichne();lpSchrei(el,"JETZT RATEN!","Was macht die Maschine?","#7a5af5",true);agentSag("Schau auf den Zettel: Was passiert mit jeder Zahl?".replace("Zahl",wort?"Wort":"Zahl"),"gut")}
            else if(war<NOETIG){el.querySelector("#gmzt").innerHTML=zettel();el.querySelector("#gml").innerHTML=lampen();
              const z=el.querySelector("#gmz");z.innerHTML=zaehlerHtml();z.classList.remove("hops");void z.offsetWidth;z.classList.add("hops");
              const n=NOETIG-war;fx.popAn(z,`Noch ${n}!`,"#f2643b",0,-34)}
            else{el.querySelector("#gmzt").innerHTML=zettel()}});k.remove()},420)},900)})});
    el.querySelectorAll(".gm-regel").forEach(b=>b.onclick=()=>{if(b.dataset.r==="1"){geloest=true;lpSchrei(el,"DURCHSCHAUT!","","#19b48f",true);zeichne()}else{d.f++;ctx.speichern();b.classList.add("falsch");b.disabled=true;fx.nein(b,"Probier noch was aus!")}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Finde zuerst heraus, was alle Maschinen machen.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ===== Bauteile-Bilder (für Gehäuse, Zusammenbauen, Werkstatt) ===== */
const PC_TEILE={
  cpu:{name:"Prozessor (CPU)",ico:"🧠",job:"rechnet alles aus – das Gehirn",kurz:"Gehirn"},
  ram:{name:"Arbeitsspeicher (RAM)",ico:"⚡",job:"merkt sich kurz, was gerade läuft",kurz:"Kurz-Gedächtnis"},
  ssd:{name:"Festplatte (SSD)",ico:"💾",job:"speichert Dateien für immer",kurz:"Lang-Gedächtnis"},
  netz:{name:"Netzteil",ico:"🔌",job:"versorgt alles mit Strom",kurz:"Strom"},
  gpu:{name:"Grafikkarte",ico:"🎮",job:"berechnet die Bilder für den Bildschirm",kurz:"Bilder"},
  wlan:{name:"WLAN-Chip",ico:"📶",job:"verbindet mit dem Internet",kurz:"Internet"}};
const pcTeil=(k,extra="")=>`<div class="pt pt-${k}" data-t="${k}" ${extra}><span>${PC_TEILE[k].ico}</span><b>${PC_TEILE[k].name.replace(/ \(.*\)/,"")}</b></div>`;

/* ===== 5. Gehäuse öffnen: Schrauben rausdrehen, Deckel ab, Teile finden ===== */
function gehaeuse({titel,punkte=15,merke,auftrag,fragen:F_,art="Entdecken"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const fragen=weniger(F_,.8,3),d=ctx.daten.lp||(ctx.daten.lp={});d.schr=d.schr||0;d.i=d.i||0;d.f=d.f||0;
  const offen=()=>d.schr>=4,fertig=()=>d.i>=fragen.length;
  const zeichne=(neuAuf)=>{const q=fragen[d.i];
    el.innerHTML=laptop(`<div class="kb-feld gh"><div class="gh-turm${offen()?" offen":""}${neuAuf?" geradeauf":""}">
        <div class="gh-innen">${Object.keys(PC_TEILE).map(k=>pcTeil(k,`role="button" tabindex="0"`)).join("")}<i class="gh-kabel"></i></div>
        <div class="gh-deckel">${[0,1,2,3].map(i=>`<button class="gh-schraube s${i}${i<d.schr?" raus":""}" data-i="${i}"></button>`).join("")}<span class="gh-luft"></span><b class="gh-knopf">⏻</b></div></div>
      <div class="gh-seite">${!offen()?`<div class="gh-auftrag">🪛 Klick die <b>4 Schrauben</b> raus!</div>`:fertig()?"":`<div class="gh-auftrag">🔎 Finde das Teil, das<br><b>${q.job}</b></div>`}
        <div class="gh-gefunden">${fragen.slice(0,d.i).map(f=>`<p>${PC_TEILE[f.t].ico} <b>${PC_TEILE[f.t].name}</b><br><small>${PC_TEILE[f.t].job}</small></p>`).join("")}</div></div></div>`,
      {leiste:"PC-Werkstatt",fort:[d.i,fragen.length]});
    const fx=lpFx(el);
    if(fertig()){tfFertig(el,"Alle Teile gefunden! 🔧");return}
    el.querySelectorAll(".gh-schraube:not(.raus)").forEach(s=>s.onclick=()=>{s.classList.add("raus");d.schr++;ctx.speichern();fx.jubel(s,lpZuf(["Ratsch!","Raus!","Knack!"]));
      if(offen())setTimeout(()=>{lpSchrei(el,"DECKEL AB!","Schau mal rein …","#2f6fd6",true);zeichne(true)},500)});
    if(offen())el.querySelectorAll(".gh-innen .pt").forEach(p=>p.onclick=()=>{const q=fragen[d.i];if(!q)return;
      if(p.dataset.t===q.t){p.classList.add("gefunden");const m=fx.rel(p);lpFunken(el,m.x,m.y,10,"#19b48f");fx.pop(m.x,m.y-40,lpZuf(["Gefunden!","Genau!","Stark!"]),"#0f7a5f");d.i++;ctx.speichern();
        setTimeout(()=>{zeichne();if(fertig()){lpSchrei(el,"PC-PROFI!","Du kennst das Innere!","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}},700)}
      else{d.f++;ctx.speichern();fx.nein(p,`Das ist ${PC_TEILE[p.dataset.t].name.replace(/ \(.*\)/,"")==="Netzteil"?"das":"der"} ${PC_TEILE[p.dataset.t].name.replace(/ \(.*\)/,"")}`)}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,offen()?"Finde zuerst alle Teile.":"Dreh zuerst die Schrauben raus.");return false};
  ctx.loesung=()=>{d.schr=4;d.i=fragen.length;zeichne()};
}}}

/* ===== 6. PC zusammenbauen: Teile in die passenden Plätze (nach Aufgabe beschriftet), dann einschalten ===== */
function pcBauen({titel,punkte=15,merke,auftrag,art="Ziehen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),TEILE=L?["cpu","ram","ssd","netz"]:["cpu","ram","ssd","netz","gpu","wlan"],d=ctx.daten.lp||(ctx.daten.lp={});d.drin=d.drin||[];d.f=d.f||0;let gewaehlt=null;
  if(!d.mix){d.mix=lpMisch(TEILE);ctx.speichern()}
  const voll=()=>d.drin.length>=TEILE.length;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld pb"><div class="pb-regal">${voll()?"":d.mix.filter(k=>!d.drin.includes(k)).map(k=>`<button class="pb-teil" data-t="${k}">${PC_TEILE[k].ico}<b>${PC_TEILE[k].name.replace(/ \(.*\)/,"")}</b></button>`).join("")}</div>
      <div class="pb-brett${d.an?" an":""}">${TEILE.map(k=>`<div class="pb-platz pp-${k}${d.drin.includes(k)?" voll":""}" data-t="${k}">${d.drin.includes(k)?pcTeil(k):`<small>${PC_TEILE[k].job}</small>`}</div>`).join("")}
        <div class="pb-bild">${d.an?"😀 Hallo!":""}</div></div>
      ${voll()&&!d.an?`<button class="pb-power" id="pbp">⏻ Einschalten</button>`:""}</div>`,{leiste:"PC bauen",fort:[d.drin.length,TEILE.length]});
    const fx=lpFx(el),plaetze=[...el.querySelectorAll(".pb-platz:not(.voll)")];
    if(d.an){tfFertig(el,"Er läuft! 🖥️");return}
    const setze=(k,platz,teilEl)=>{if(platz.dataset.t!==k){d.f++;ctx.speichern();fx.nein(platz,"Passt hier nicht!");return false}
      d.drin.push(k);ctx.speichern();const m=fx.rel(platz);lpFunken(el,m.x,m.y,8);fx.pop(m.x,m.y-36,"Klick! Sitzt.","#0f7a5f");setTimeout(zeichne,teilEl?380:0);return true};
    el.querySelectorAll(".pb-teil").forEach(b=>{const k=b.dataset.t;const z=lpZiehbar(b,{ziele:()=>plaetze,beimLoslassen:t=>{if(!setze(k,t,b))return false;z.einsaugen(t);return true},
      beiKlick:()=>{el.querySelectorAll(".pb-teil").forEach(x=>x.classList.toggle("gewaehlt",x===b&&gewaehlt!==k));gewaehlt=gewaehlt===k?null:k;plaetze.forEach(p=>p.classList.toggle("pb-wahl",!!gewaehlt))}})});
    plaetze.forEach(p=>p.addEventListener("click",()=>{if(gewaehlt){const g=gewaehlt;gewaehlt=null;setze(g,p)}}));
    el.querySelector("#pbp")?.addEventListener("click",()=>{d.an=true;ctx.speichern();zeichne();lpSchrei(el,"ER LÄUFT!","Alle Teile arbeiten zusammen.","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))})};
  zeichne();
  ctx.fertig=()=>!!(d.an);ctx.pruefer=()=>{if(d.an){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,voll()?"Schalte den PC ein!":"Bau zuerst alle Teile ein.");return false};
  ctx.loesung=()=>{d.drin=TEILE.slice();d.an=true;zeichne()};
}}}

/* ===== 7. Blackout: Arbeitsspeicher und Festplatte live sehen, Stecker ziehen ===== */
function blackout({titel,punkte=20,merke,auftrag,missionen,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.m=d.m||0;d.f=d.f||0;const v=d.v||(d.v={an:true,ram:"",platte:"",offen:true});let frage=null;
  const fertig=()=>d.m>=missionen.length;
  const zeichne=()=>{const M=missionen[d.m]||{};
    el.innerHTML=laptop(`<div class="kb-feld bo"><div class="bo-pc${v.an?"":" aus"}"><div class="bo-schirm">${v.an?`<div class="bo-app"><small>📝 Schreiben</small>${v.offen?`<input id="boi" maxlength="14" autocomplete="off" placeholder="Wort …" value="${esc(v.ram)}">`:`<em>Neue Datei</em>`}</div>`:`<b>⚫</b>`}</div>
        <div class="bo-knoepfe">${v.an?`<button class="btn ghost" id="bosp">💾 Speichern</button><button class="btn ghost" id="boauf">📂 Datei öffnen</button>`:`<button class="btn" id="boein">⏻ Einschalten</button>`}</div></div>
      <div class="bo-speicher"><div class="bo-box ram${v.an?" an":""}" id="bor"><small>⚡ Arbeitsspeicher</small><b>${v.ram?esc(v.ram):"<em>leer</em>"}</b><i>nur mit Strom</i></div>
        <div class="bo-box ssd" id="bod"><small>💾 Festplatte</small><b>${v.platte?esc(v.platte):"<em>leer</em>"}</b><i>auch ohne Strom</i></div></div>
      <button class="bo-stecker${v.an?"":" raus"}" id="bost" ${v.an?"":"disabled"}><span>🔌</span>${v.an?"Stecker ziehen":"Kein Strom"}</button>
      ${frage?`<div class="bo-frage"><b>${frage.frage}</b><div>${frage.mix.map(a=>`<button class="aw-blase" data-r="${a===frage.richtig?1:0}">${esc(a)}</button>`).join("")}</div></div>`:""}</div>`,
      {leiste:"Blackout-Labor",fort:[Math.min(d.m,missionen.length),missionen.length]});
    if(fertig()){tfFertig(el,"Speicher-Profi! 💾");return}
    lpSetze(el,`Auftrag ${d.m+1}: ${M.auftrag}`);
    const fx=lpFx(el),i=el.querySelector("#boi");
    if(i){i.oninput=()=>{v.ram=i.value;ctx.speichern();el.querySelector("#bor b").textContent=v.ram||"";if(!v.ram)el.querySelector("#bor b").innerHTML="<em>leer</em>"};if(!frage)i.focus()}
    const tu=a=>{if(frage)return;const vor={...v};
      if(a==="sp"){if(!v.ram){fx.nein(el.querySelector("#bosp"),"Schreib zuerst ein Wort!");return}v.platte=v.ram;lpFlug(el,el.querySelector("#bor"),el.querySelector("#bod"),{html:esc(v.ram),cls:"pf-flug bo-flieg"});}
      if(a==="aus"){v.an=false;v.ram="";v.offen=false;const r=el.querySelector("#bor");const m=fx.rel(r);lpFunken(el,m.x,m.y,12,"#9aa0b4");fx.blitz()}
      if(a==="ein"){v.an=true;v.offen=true;v.ram=""}
      if(a==="auf"){if(!v.platte){fx.nein(el.querySelector("#boauf"),"Auf der Festplatte ist nichts!");return}v.offen=true;v.ram=v.platte}
      ctx.speichern();
      if(M.test(a,vor)){lpSchrei(el,"GESCHAFFT!",M.ok||"","#19b48f",true);if(M.frage){frage={...M,mix:lpMisch([M.richtig,...M.falsch])};zeichne()}else setTimeout(naechste,1300);if(!M.frage)zeichne()}
      else{const h=M.fast?.(a,vor);if(h)agentSag(h,"oops");zeichne();if(a==="aus")setTimeout(()=>{const s=el.querySelector(".bo-pc");s&&fx.wackel(s)},50)}};
    const naechste=()=>{d.m++;frage=null;ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"SPEICHER-PROFI!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};
    el.querySelector("#bosp")?.addEventListener("click",()=>tu("sp"));el.querySelector("#boauf")?.addEventListener("click",()=>tu("auf"));
    el.querySelector("#boein")?.addEventListener("click",()=>tu("ein"));el.querySelector("#bost")?.addEventListener("click",()=>tu("aus"));
    el.querySelectorAll(".bo-frage .aw-blase").forEach(b=>b.onclick=()=>{if(b.dataset.r==="1"){b.classList.add("richtig");fx.jubel(b,"Richtig!");setTimeout(naechste,700)}else{d.f++;ctx.speichern();b.classList.add("falsch");b.disabled=true}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Erledige zuerst alle Aufträge.");return false};
  ctx.loesung=()=>{d.m=missionen.length;zeichne()};
}}}

/* ===== 8. Röntgen-Blick: Mit der Lupe durchleuchten – wo steckt ein Computer-Chip drin? ===== */
function roentgen({titel,punkte=15,merke,auftrag,dinge:D_,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const dinge=D_,d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];d.f=d.f||0;const ziel=dinge.filter(x=>x[2]).length;
  const fertig=()=>d.ok.length>=ziel;
  const raster=xray=>dinge.map(([ico,name,chip],i)=>`<${xray?"div":"button"} class="rx-ding${d.ok.includes(i)?" ok":""}" data-i="${i}" style="--x:${(i%5)*20+10}%;--y:${Math.floor(i/5)*50+25}%"><span>${ico}</span>${xray&&chip?'<i class="rx-chip"></i>':""}<b>${name}</b></${xray?"div":"button"}>`).join("");
  el.innerHTML=laptop(`<div class="kb-feld rx"><div class="rx-raum" id="rxr"><div class="rx-normal">${raster(false)}</div><div class="rx-xray" id="rxx">${raster(true)}</div><div class="rx-lupe" id="rxl"></div></div>
    <div class="ar-zahl" id="rxz">🔲 <b>${d.ok.length}</b> / ${ziel}</div></div>`,{leiste:"Röntgen-Blick"});
  const R=el.querySelector("#rxr"),X=el.querySelector("#rxx"),Lu=el.querySelector("#rxl"),fx=lpFx(el),z=el.querySelector("#rxz");
  if(fertig())tfFertig(el,"Alle Chips gefunden! 🔲");
  const zeig=(x,y)=>{X.style.clipPath=`circle(70px at ${x}px ${y}px)`;Lu.style.transform=`translate(${x-70}px,${y-70}px)`;Lu.style.opacity=1};
  let erst=true;R.addEventListener("pointermove",e=>{const r=R.getBoundingClientRect();zeig(e.clientX-r.left,e.clientY-r.top);if(erst){erst=false;R.classList.add("benutzt")}});
  R.addEventListener("pointerdown",e=>{const r=R.getBoundingClientRect();zeig(e.clientX-r.left,e.clientY-r.top)});
  setTimeout(()=>{if(erst)zeig(R.clientWidth*.3,R.clientHeight*.3)},400);
  el.querySelectorAll(".rx-normal .rx-ding").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,[ico,name,chip,info]=dinge[i];if(d.ok.includes(i)||fertig())return;
    if(!chip){d.f++;ctx.speichern();fx.nein(b,"Kein Chip drin!");return}
    d.ok.push(i);ctx.speichern();b.classList.add("ok");X.querySelector(`[data-i="${i}"]`).classList.add("ok");const m=fx.rel(b);lpFunken(el,m.x,m.y,10,"#19d4a0");fx.pop(m.x,m.y-40,info||"Chip gefunden!","#0f7a5f");
    z.innerHTML=`🔲 <b>${d.ok.length}</b> / ${ziel}`;if(fertig()){lpSchrei(el,"ALLE GEFUNDEN!","Computer stecken überall!","#19b48f");setTimeout(()=>tfFertig(el,"Alle Chips gefunden! 🔲"),1200);ctx.geschafft(tfStrafe(punkte,d.f))}});
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Finde zuerst alle Dinge mit Chip.");return false};
  ctx.loesung=()=>{d.ok=dinge.map((x,i)=>x[2]?i:-1).filter(i=>i>=0);ctx.speichern();tfFertig(el,"Alle Chips gefunden! 🔲")};
}}}

/* ===== 9. Computer-Doktor: Der kranke PC zeigt sein Problem – wähl das richtige Werkzeug ===== */
function pcDoktor({titel,punkte=15,merke,auftrag,szenen:S_,art="Helfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const szenen=weniger(S_,.75,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.f=d.f||0;let geheilt=false,fb=null,falsch=[];
  const fertig=()=>d.i>=szenen.length;
  const zeichne=()=>{const S=szenen[d.i];if(fertig()){el.innerHTML=laptop(`<div class="kb-feld dk"></div>`,{leiste:"Computer-Doktor",fort:[szenen.length,szenen.length]});tfFertig(el,"Alle Patienten gesund! 🩺");return}
    S.mix??=lpMisch(S.optionen);
    el.innerHTML=laptop(`<div class="kb-feld dk"><div class="dk-patient${geheilt?" gesund":""}"><div class="dk-monitor"><span class="dk-gesicht">${geheilt?"😄":"🤒"}</span><span class="dk-symptom">${S.bild}</span></div><i class="dk-fuss"></i>${geheilt?"":'<i class="dk-thermo">🌡️</i>'}</div>
      <div class="dk-rechts"><div class="dk-sprech">${S.text}</div>${geheilt?`<div class="dk-fb ok">✅ ${fb}</div>${weiterKnopf(d.i+1<szenen.length?"Nächster Patient ▶":"Fertig ▶")}`:
      `<div class="dk-werkzeuge">${S.mix.map(([t,ok],j)=>`<button class="dk-wz${falsch.includes(j)?" falsch":""}" data-j="${j}" ${falsch.includes(j)?"disabled":""}><span>${["🔧","🩹","🔍","💡"][j%4]}</span>${esc(t)}</button>`).join("")}</div>${fb?`<div class="dk-fb nein">${fb}</div>`:""}`}</div></div>`,
      {leiste:"Computer-Doktor",fort:[d.i,szenen.length]});
    const fx=lpFx(el);
    if(geheilt){el.querySelector("#pfw").onclick=()=>{d.i++;geheilt=false;fb=null;falsch=[];ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"ALLE GESUND!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};return}
    el.querySelectorAll(".dk-wz").forEach(b=>b.onclick=()=>{const [t,ok,f]=S.mix[+b.dataset.j];fb=f;
      if(ok){geheilt=true;zeichne();const p=el.querySelector(".dk-monitor"),m=fx.rel(p);lpFunken(el,m.x,m.y,12,"#ff7aa8");lpSchrei(el,"GEHEILT!","","#19b48f",true)}
      else{d.f++;falsch.push(+b.dataset.j);ctx.speichern();zeichne();fx.wackel(el.querySelector(".dk-patient"))}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Heile zuerst alle Patienten.");return false};
  ctx.loesung=()=>{d.i=szenen.length;zeichne()};
}}}

/* ===== 10. PC-Schicht: Einschalten, warten, Programm öffnen, schreiben, speichern, schließen, herunterfahren – echt gespielt ===== */
function pcSchicht({titel,punkte=15,merke,auftrag,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const S=[["an","Schalte den PC ein."],["laden","Warte, bis der PC fertig geladen hat."],["prog","Öffne das Schreib-Programm."],["tipp","Schreib deinen Vornamen."],["sp","Speichere deine Arbeit."],["zu","Schließe das Programm."],["runter","Fahre den PC herunter."]];
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;d.f=d.f||0;let tim=0,aus=false,menue=false;if(d.s===1)d.s=0;
  const fertig=()=>d.s>=S.length,k=()=>S[d.s]?.[0];
  const fehl=(e,t)=>{d.f++;ctx.speichern();lpFx(el).nein(e,t)};
  const zeichne=()=>{const st=k(),an=d.s>=1&&!fertig();
    el.innerHTML=laptop(`<div class="kb-feld ps"><div class="ps-tisch"><div class="ps-monitor${an?" an":""}${fertig()?" schlaf":""}"><div class="ps-bild">
        ${fertig()?"<b>💤 Bis morgen!</b>":!an?"":st==="laden"?`<div class="ps-laden"><span>🪟</span><i><u></u></i><small>PC startet …</small></div>`:
        `<div class="ps-desk">${["📝 Schreiben","🎨 Malen","🌐 Internet"].map((p,i)=>`<button class="ps-app" data-p="${i}">${p.split(" ")[0]}<b>${p.split(" ")[1]}</b></button>`).join("")}</div>
         ${d.s>=3&&d.s<=5?`<div class="ps-fenster"><div class="ps-kopf">📝 Schreiben<button class="ps-x" id="psx">✕</button></div><div class="ps-doc"><input id="psi" maxlength="16" placeholder="Dein Vorname" value="${esc(d.name||"")}" autocomplete="off"><button class="ps-sp" id="pss">💾</button>${d.gesp?'<small class="ps-ok">✔ gespeichert</small>':""}</div></div>`:""}
         <div class="ps-leiste"><button class="ps-start" id="psst">⊞</button>${menue?`<div class="ps-menue"><button data-m="runter">⏻ Herunterfahren</button><button data-m="neu">🔄 Neu starten</button><button data-m="ab">🚪 Abmelden</button></div>`:""}</div>`}
        </div></div><div class="ps-turm"><button class="ps-power${an?" an":""}" id="psp">⏻</button><i class="ps-lampe${an?" an":""}"></i></div></div>
      <button class="ps-stecker" id="psk">🔌</button></div>`,{leiste:"PC-Schicht",fort:[Math.min(d.s,S.length),S.length]});
    lpSetze(el,fertig()?"Feierabend! Alles richtig gemacht.":`Schritt ${d.s+1}: ${S[d.s][1]}`);
    if(fertig()){tfFertig(el,"Profi-Schicht! 🖥️");return}
    const fx=lpFx(el),weiter=()=>{d.s++;ctx.speichern();menue=false;zeichne();if(fertig()){lpSchrei(el,"FEIERABEND!","Du kannst mit dem PC umgehen.","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};
    if(st==="laden"){clearTimeout(tim);tim=setTimeout(()=>{if(!aus&&k()==="laden"){fx.banner("Fertig geladen!");weiter()}},2600)}
    el.querySelector("#psp").onclick=e=>{if(st==="an"){weiter();return}if(st==="laden"){fehl(e.currentTarget,"Geduld! Er lädt noch.");return}fehl(e.currentTarget,"Nicht einfach ausschalten – herunterfahren!")};
    el.querySelector("#psk").onclick=e=>fehl(e.currentTarget,"Nie einfach den Stecker ziehen!");
    el.querySelector(".ps-bild").addEventListener("click",e=>{if(k()==="laden"&&!e.target.closest("button")){fx.popAn(e.currentTarget,"Warte kurz …","#2f6fd6")}});
    el.querySelectorAll(".ps-app").forEach(b=>b.onclick=()=>{if(st==="prog"){if(b.dataset.p==="0")weiter();else fehl(b,"Das ist nicht das Schreib-Programm!")}else if(d.s>3)fehl(b,"Erst das hier fertig machen!")});
    const i=el.querySelector("#psi");if(i){i.focus();i.setSelectionRange(99,99);i.oninput=()=>{d.name=i.value;d.gesp=false;ctx.speichern();if(st==="tipp"&&i.value.trim().length>=2){clearTimeout(tim);tim=setTimeout(()=>{if(k()==="tipp")weiter()},900)}}}
    const speichern=()=>{if(st==="sp"){d.gesp=true;fx.jubel(el.querySelector("#pss"),"Gespeichert!");weiter()}else if(st==="tipp")fx.popAn(el.querySelector("#pss"),"Erst schreiben!","#c23b2e")};
    el.querySelector("#pss")?.addEventListener("click",speichern);
    el.querySelector("#psx")?.addEventListener("click",e=>{if(st==="zu")weiter();else if(d.s<5)fehl(e.currentTarget,d.s===4?"Halt! Erst speichern, sonst ist alles weg!":"Noch nicht schließen!")});
    el.querySelector("#psst")?.addEventListener("click",e=>{if(st==="runter"){menue=!menue;zeichne()}else fehl(e.currentTarget,d.s>=3?"Erst das Programm fertig machen!":"Noch nicht!")});
    el.querySelectorAll(".ps-menue button").forEach(b=>b.onclick=()=>{if(b.dataset.m==="runter"){const m=el.querySelector(".ps-monitor");m.classList.add("geht-aus");setTimeout(weiter,700)}else fehl(b,"Du willst ihn ganz ausmachen!")})};
  tkHoeren(ctx,e=>{if(k()==="sp"&&strgT(e,"s")){e.preventDefault?.();d.gesp=true;lpFx(el).banner("Strg + S – gespeichert!");d.s++;ctx.speichern();zeichne()}});
  ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim)});
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Mach die Schicht zu Ende – bis der PC aus ist.");return false};
  ctx.loesung=()=>{d.s=S.length;zeichne()};
}}}

/* ===== 11. Programm-Wahl: Jemand braucht Hilfe – klick die passende App, sie öffnet sich ===== */
function programmWahl({titel,punkte=10,merke,auftrag,apps,runden:R_,art="Programme"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.75,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.f=d.f||0;let warte=false;
  const fertig=()=>d.i>=runden.length;
  const zeichne=()=>{const R=runden[d.i];
    el.innerHTML=laptop(`<div class="kb-feld pw7">${fertig()?"":`<div class="pw7-wunsch"><span>${R[2]||"🧒"}</span><p>${R[0]}</p></div>`}
      <div class="pw7-dock">${apps.map(([k,ico,n])=>`<button class="pw7-app" data-k="${k}"><span>${ico}</span><b>${n}</b></button>`).join("")}</div></div>`,{leiste:"Programme",fort:[d.i,runden.length]});
    if(fertig()){tfFertig(el,"App-Profi! 📱");return}
    const fx=lpFx(el);
    el.querySelectorAll(".pw7-app").forEach(b=>b.onclick=()=>{if(warte)return;const R=runden[d.i];
      if(b.dataset.k!==R[1]){d.f++;ctx.speichern();fx.nein(b,"Damit geht das nicht!");return}
      warte=true;const a=apps.find(x=>x[0]===R[1]),w=document.createElement("div");w.className="pw7-fenster";w.innerHTML=`<div class="pw7-kopf">${a[1]} ${a[2]}</div><div class="pw7-inhalt">${a[3]||a[1]}</div>`;
      el.querySelector(".pw7").append(w);fx.jubel(b,lpZuf(["Passt!","Genau die!","Richtig!"]));d.i++;ctx.speichern();
      setTimeout(()=>{warte=false;zeichne();if(fertig()){lpSchrei(el,"APP-PROFI!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}},1400)})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Hilf zuerst allen.");return false};
  ctx.loesung=()=>{d.i=runden.length;zeichne()};
}}}

/* ===== 12. Signal-Weg: Stationen in der richtigen Reihenfolge anklicken – ein Lichtpunkt läuft durch die Leitung ===== */
function signalWeg({titel,punkte=10,merke,auftrag,knoten,art="Reihenfolge"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;d.f=d.f||0;const N=knoten.length;
  if(!d.pos||d.pos.length!==N){d.pos=lpMisch(knoten.map((k,i)=>i));ctx.speichern()}
  const PL=[[12,22],[50,14],[88,22],[18,72],[50,80],[82,72],[50,47]];
  const fertig=()=>d.n>=N;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld sw7"><div class="sw7-brett" id="swb"><svg class="sw7-svg" id="sws"></svg>
      ${d.pos.map((ki,p)=>`<button class="sw7-k${ki<d.n?" an":""}" data-k="${ki}" style="left:${PL[p][0]}%;top:${PL[p][1]}%">${ki<d.n?`<i>${ki+1}</i>`:""}<span>${knoten[ki][0]}</span><b>${knoten[ki][1]}</b></button>`).join("")}</div></div>`,{leiste:"Signal-Weg",fort:[d.n,N]});
    linien();if(fertig()){tfFertig(el,"Signal angekommen! ⚡");return}
    const fx=lpFx(el);
    el.querySelectorAll(".sw7-k:not(.an)").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
      if(k!==d.n){d.f++;ctx.speichern();fx.nein(b,d.n===0?"Wo fängt es an?":"Kommt später!");return}
      d.n++;ctx.speichern();const m=fx.rel(b);lpFunken(el,m.x,m.y,8,"#ffd54a");zeichne();puls(d.n-2,d.n-1);
      if(fertig()){setTimeout(()=>lpSchrei(el,"SIGNAL ANGEKOMMEN!","","#19b48f"),300);ctx.geschafft(tfStrafe(punkte,d.f))}})};
  const mitte=k=>{const B=el.querySelector("#swb"),b=B.querySelector(`[data-k="${k}"]`),r=B.getBoundingClientRect(),q=b.getBoundingClientRect();return[q.left-r.left+q.width/2,q.top-r.top+q.height/2]};
  const linien=()=>{const s=el.querySelector("#sws");let h="";for(let k=1;k<d.n;k++){const [a,b]=mitte(k-1),[c,e]=mitte(k);h+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}"/>`}s.innerHTML=h};
  const puls=(a,b)=>{if(a<0)return;const s=el.querySelector("#sws"),[x1,y1]=mitte(a),[x2,y2]=mitte(b),c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("r","9");c.setAttribute("class","sw7-puls");s.append(c);
    c.animate([{transform:`translate(${x1}px,${y1}px)`},{transform:`translate(${x2}px,${y2}px)`}],{duration:450,easing:"ease-in-out",fill:"forwards"}).onfinish=()=>c.remove()};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Klick alle Stationen in der richtigen Reihenfolge an.");return false};
  ctx.loesung=()=>{d.n=N;zeichne()};
}}}

/* ===== 13. Upgrade-Werkstatt: Der PC hat ein Problem – welches Teil aus dem Regal hilft? ===== */
function upgrade({titel,punkte=15,merke,auftrag,szenen:S_,art="Werkstatt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const szenen=weniger(S_,.75,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.f=d.f||0;let gut=false;
  const REGAL=["ram","ssd","gpu","wlan","netz","maus","bild"],EXTRA={maus:{name:"Maus",ico:"🖱️"},bild:{name:"Bildschirm",ico:"🖥️"}};
  const teil=k=>PC_TEILE[k]||EXTRA[k];
  const fertig=()=>d.i>=szenen.length;
  const zeichne=()=>{const S=szenen[d.i];if(fertig()){el.innerHTML=laptop(`<div class="kb-feld up"></div>`,{leiste:"Upgrade-Werkstatt",fort:[szenen.length,szenen.length]});tfFertig(el,"Werkstatt-Meister! 🛠️");return}
    el.innerHTML=laptop(`<div class="kb-feld up"><div class="up-oben"><div class="up-pc${gut?" gut":""}" id="upc"><span class="up-bild">${gut?"🚀":S.bild}</span><div class="up-meter"><i style="width:${gut?100:22}%"></i></div></div>
        <div class="up-sprech"><b>${S.text}</b>${gut?`<p class="dk-fb ok">✅ ${S.fb}</p>${weiterKnopf(d.i+1<szenen.length?"Nächster Auftrag ▶":"Fertig ▶")}`:"<p>Welches Teil baust du ein? Klick oder zieh es auf den PC.</p>"}</div></div>
      <div class="up-regal">${REGAL.map(k=>`<button class="up-teil" data-t="${k}"><span>${teil(k).ico}</span><b>${teil(k).name.replace(/ \(.*\)/,"")}</b></button>`).join("")}</div></div>`,{leiste:"Upgrade-Werkstatt",fort:[d.i,szenen.length]});
    const fx=lpFx(el),pc=el.querySelector("#upc");
    if(gut){el.querySelector("#pfw").onclick=()=>{d.i++;gut=false;ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"WERKSTATT-MEISTER!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}};return}
    const probier=(k,b,z)=>{if(k!==S.teil){d.f++;ctx.speichern();fx.nein(b,S.nein?.[k]||"Hilft hier nicht!");agentSag(S.nein?.[k]||`${teil(k).name.replace(/ \(.*\)/,"")} hilft bei diesem Problem nicht.`,"oops");return false}
      const los=()=>{gut=true;zeichne();const m=fx.rel(el.querySelector("#upc"));lpFunken(el,m.x,m.y,14);lpSchrei(el,"PROBLEM GELÖST!","","#19b48f",true)};
      if(z){z.einsaugen(pc,los)}else lpFlug(el,b,pc,{},los);return true};
    el.querySelectorAll(".up-teil").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[pc],beimLoslassen:()=>probier(b.dataset.t,b,z),beiKlick:()=>probier(b.dataset.t,b)})})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Repariere zuerst alle PCs.");return false};
  ctx.loesung=()=>{d.i=szenen.length;zeichne()};
}}}
