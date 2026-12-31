/* ---------- Spiele für Station 9 „Geheimsprache Binär“ (seit 08.12.2026) ----------
   Laptop-Stil wie Station 1–8. Spielarten: bitTresor (Punkte-Karten + Tresortür), bitLesen (Karten/Lampen/Code → Zahl per Tasten-Feld),
   binaerHand (mit den Fingern binär zählen), binaerWort (Bits → Buchstaben), binaerSchreiben (Buchstaben → Bits). */

const BN_ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const bnWerte=n=>Array.from({length:n},(_,i)=>2**(n-1-i));
const bnBits=(z,n)=>z.toString(2).padStart(n,"0");
/* Punkte auf einer Karte (bis 16 als Raster, darüber nur die Zahl) */
function bnPunkte(w){if(w>16)return`<span class="bn-viel">${w}<small>Punkte</small></span>`;const sp=w<=1?1:w<=4?2:w<=8?4:4;
  return`<span class="bn-pk" style="--sp:${sp}">${Array.from({length:w},()=>"<i></i>").join("")}</span>`}
const BN_TUER=`<svg class="bn-tuer" viewBox="0 0 120 120"><rect x="6" y="6" width="108" height="108" rx="14" fill="#8a93b3" stroke="#1f2340" stroke-width="4"/>
  <g class="bn-tuerblatt"><rect x="14" y="14" width="92" height="92" rx="10" fill="#c9cfdd" stroke="#1f2340" stroke-width="3"/>
  <g class="bn-rad"><circle cx="60" cy="60" r="24" fill="#fff" stroke="#1f2340" stroke-width="3"/><path d="M60 36v48M36 60h48M43 43l34 34M77 43L43 77" stroke="#1f2340" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="7" fill="#ffd54a" stroke="#1f2340" stroke-width="3"/></g>
  <rect x="96" y="44" width="6" height="32" rx="3" fill="#1f2340"/></g></svg>`;
const BN_GOLD=`<svg class="bn-gold" viewBox="0 0 80 50"><path d="M8 44 L18 26 H46 L56 44Z" fill="#ffd54a" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/><path d="M26 26 L34 10 H58 L66 26Z" fill="#ffc531" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/><path d="M44 44 L54 26 H70 L76 44Z" fill="#ffe680" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/></svg>`;

/* ===== 1. Tresor: Punkte-Karten umdrehen, bis die Summe die Geheimzahl ergibt ===== */
function bitTresor({titel,punkte=15,merke,auftrag,zahlen:Z_,hilfe=true,stellen=5,art="Binär"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const Z=weniger(Z_,.7,2),W=bnWerte(stellen),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;if(!d.k||d.k.length!==stellen)d.k=W.map(()=>0);let sperr=false;
  const fertig=()=>d.i>=Z.length,summe=()=>W.reduce((a,w,i)=>a+(d.k[i]?w:0),0);
  const zeichne=()=>{const s=summe(),ziel=Z[Math.min(d.i,Z.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld bn bn-t${stellen>5?" acht":""}"><div class="bn-kopf"><div class="bn-tresor${fertig()?" auf":""}">${BN_TUER}${BN_GOLD}</div>
        <div class="bn-ziel"><small>Geheimzahl</small><b>${fertig()?"✓":ziel}</b><span>Tresor ${Math.min(d.i+1,Z.length)} von ${Z.length}</span></div>
        ${hilfe?`<div class="bn-summe${s>ziel?" zuviel":s===ziel?" genau":""}"><small>Punkte zusammen</small><b>${s}</b>${s>ziel?"<span>zu viel!</span>":""}</div>`:`<div class="bn-summe kopf"><small>Rechne im Kopf!</small><b>?</b></div>`}</div>
      <div class="bn-karten">${W.map((w,i)=>`<button class="bn-k${d.k[i]?" auf":""}" data-i="${i}"><span class="bn-wert">${w}</span><span class="bn-vorn">${bnPunkte(w)}</span><span class="bn-hinten"></span></button>`).join("")}</div>
      <div class="bn-bits">${W.map((w,i)=>`<span class="${d.k[i]?"eins":""}">${d.k[i]?1:0}</span>`).join("")}</div></div>`,{leiste:"Binär-Tresor",fort:[d.i,Z.length]});
    if(fertig()){tfFertig(el,"Alle Tresore offen!");return}
    el.querySelectorAll(".bn-k").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;d.k[i]=d.k[i]?0:1;ctx.speichern();zeichne();
      if(summe()===Z[d.i]){sperr=true;el.querySelector(".bn-tresor").classList.add("auf");lpSchrei(el,"TRESOR OFFEN!",`${Z[d.i]} = ${d.k.join("")}`,"#19b48f");
        setTimeout(()=>{d.i++;d.k=W.map(()=>0);ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1700)}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,`Öffne zuerst alle Tresore. Noch ${Z.length-d.i}.`);return false};
  ctx.loesung=()=>{d.i=Z.length;ctx.speichern();zeichne()};
}}}

/* Tasten-Feld für Zahlen (kein Tippen auf dem iPad nötig) */
const bnPad=()=>`<div class="bn-pad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"OK"].map(t=>`<button data-t="${t}" class="${t==="OK"?"ok":t==="⌫"?"weg":""}">${t}</button>`).join("")}</div>`;
function bnPadBinden(el,anzeige,beiOk,max=3){let wert="";const A=el.querySelector(anzeige);const zeig=()=>{A.textContent=wert||"?";A.classList.toggle("leer",!wert)};zeig();
  el.querySelectorAll(".bn-pad button").forEach(b=>b.onclick=()=>{const t=b.dataset.t;if(t==="⌫")wert=wert.slice(0,-1);else if(t==="OK"){if(wert)beiOk(+wert,()=>{wert="";zeig()});return}else if(wert.length<max)wert+=t;zeig()});
  const tast=e=>{if(/^[0-9]$/.test(e.key)&&wert.length<max){wert+=e.key;zeig()}else if(e.key==="Backspace"){wert=wert.slice(0,-1);zeig()}else if(e.key==="Enter"&&wert)beiOk(+wert,()=>{wert="";zeig()})};
  document.addEventListener("keydown",tast);return()=>document.removeEventListener("keydown",tast)}

/* ===== 2. Binär lesen: Bits sind gegeben (als Karten, Lampen oder nur Code) – welche Zahl ist das? ===== */
function bitLesen({titel,punkte=10,merke,auftrag,codes:C_,skin="karten",art="Binär"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const C=weniger(C_,.7,2),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let los=null;ctx.beimVerlassen(()=>los&&los());
  const fertig=()=>d.i>=C.length;
  const zeichne=()=>{los&&los();const c=C[Math.min(d.i,C.length-1)],W=bnWerte(c.length);
    const ansicht=skin==="karten"?`<div class="bn-karten klein">${[...c].map((b,i)=>`<span class="bn-k${b==="1"?" auf":""}"><span class="bn-wert">${W[i]}</span><span class="bn-vorn">${bnPunkte(W[i])}</span><span class="bn-hinten"></span></span>`).join("")}</div>`
      :skin==="lampen"?`<div class="bn-kette">${[...c].map((b,i)=>`<span class="bn-lampe${b==="1"?" an":""}"><i></i><small>${W[i]}</small></span>`).join("")}</div>`
      :`<table class="bn-tab"><tr>${W.map(w=>`<th>${w}</th>`).join("")}</tr><tr>${[...c].map(b=>`<td class="${b==="1"?"eins":""}">${b}</td>`).join("")}</tr></table>`;
    el.innerHTML=laptop(`<div class="kb-feld bn bn-l"><div class="bn-l-l">${fertig()?"":`<div class="bn-code">${c}</div>${ansicht}`}</div>
      <div class="bn-l-r">${fertig()?"":`<div class="bn-anz"><small>Welche Zahl?</small><b id="bna">?</b></div>${bnPad()}`}</div></div>`,{leiste:"Binär lesen",fort:[d.i,C.length]});
    if(fertig()){tfFertig(el,"Alles gelesen!");return}
    const fx=lpFx(el);
    los=bnPadBinden(el,"#bna",(z,leeren)=>{if(z===parseInt(c,2)){const pl=[...c].map((b,i)=>b==="1"?W[i]:0).filter(Boolean);lpSchrei(el,"RICHTIG!",`${pl.join(" + ")} = ${z}`,"#19b48f");d.i++;ctx.speichern();
        setTimeout(()=>{zeichne();if(fertig())ctx.geschafft(punkte)},1500)}
      else{ctx.fehler();fx.nein(el.querySelector(".bn-anz"),"Nochmal rechnen");leeren();agentSag("Zähl nur die Werte über den Einsen zusammen.","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Lies alle Binärzahlen.");return false};
  ctx.loesung=()=>{d.i=C.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. Binär-Hand: Finger hoch = 1. Daumen 1, Zeigefinger 2, Mittelfinger 4, Ringfinger 8, kleiner Finger 16 ===== */
const BN_FINGER=[["Daumen",1],["Zeigefinger",2],["Mittelfinger",4],["Ringfinger",8],["kleiner Finger",16]];
function bnHandSvg(hoch){const F=[[34,118,15,34,-38],[62,58,15,62,-4],[90,50,15,66,0],[118,58,15,60,4],[144,78,14,46,12]];
  return`<svg class="bn-hand" viewBox="0 0 180 230">${F.map(([x,y,r,l,rot],i)=>{const h=hoch[i],ll=h?l:l*.38,yy=h?y:y+l*.62;
    return`<g class="bn-f${h?" hoch":""}" data-f="${i}" transform="rotate(${rot} ${x} ${y+l})"><rect x="${x-r}" y="${yy}" width="${2*r}" height="${ll+r+6}" rx="${r}" fill="#f1c7a5" stroke="#1f2340" stroke-width="3.5"/>
      ${h?`<rect x="${x-r*.55}" y="${yy+5}" width="${r*1.1}" height="${r*.9}" rx="${r*.4}" fill="#fff" opacity=".7"/>`:""}<text x="${x}" y="${h?yy-8:yy-8}" text-anchor="middle" class="bn-fw">${BN_FINGER[i][1]}</text></g>`}).join("")}
    <path pointer-events="none" d="M26 150 Q24 120 40 116 L150 116 Q162 120 160 150 L156 196 Q150 222 120 224 L66 224 Q34 222 30 196Z" fill="#f1c7a5" stroke="#1f2340" stroke-width="3.5"/>
    <path pointer-events="none" d="M60 170 Q90 182 124 170" fill="none" stroke="#d99f7a" stroke-width="3" stroke-linecap="round"/></svg>`}
function binaerHand({titel,punkte=15,merke,auftrag,zahlen:Z_,hilfe=true,art="Binär"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const Z=weniger(Z_,.7,2),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.h=d.h||[0,0,0,0,0];let sperr=false;
  const fertig=()=>d.i>=Z.length,summe=()=>d.h.reduce((a,x,i)=>a+(x?BN_FINGER[i][1]:0),0);
  const zeichne=()=>{const s=summe(),ziel=Z[Math.min(d.i,Z.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld bn bn-h"><div class="bn-hwrap">${bnHandSvg(d.h)}</div>
      <div class="bn-h-r"><div class="bn-ziel"><small>Zeig mit der Hand</small><b>${fertig()?"✓":ziel}</b><span>Zahl ${Math.min(d.i+1,Z.length)} von ${Z.length}</span></div>
        ${hilfe?`<div class="bn-summe${s>ziel?" zuviel":s===ziel?" genau":""}"><small>Deine Hand zeigt</small><b>${s}</b></div>`:""}
        <div class="bn-bits klein">${[4,3,2,1,0].map(i=>`<span class="${d.h[i]?"eins":""}"><small>${BN_FINGER[i][1]}</small>${d.h[i]?1:0}</span>`).join("")}</div>
        <p class="bn-hinweis">Klick auf einen Finger: <b>hoch = 1</b>, unten = 0.</p></div></div>`,{leiste:"Binär-Hand",fort:[d.i,Z.length]});
    if(fertig()){tfFertig(el,"Binär-Hand-Profi!");return}
    el.querySelectorAll(".bn-f").forEach(g=>g.addEventListener("click",()=>{if(sperr)return;const i=+g.dataset.f;d.h[i]=d.h[i]?0:1;ctx.speichern();zeichne();
      if(summe()===Z[d.i]){sperr=true;lpSchrei(el,"HIGH FIVE!",`${Z[d.i]} mit einer Hand`,"#19b48f");setTimeout(()=>{d.i++;d.h=[0,0,0,0,0];ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1500)}}))};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Zeig alle Zahlen mit der Hand.");return false};
  ctx.loesung=()=>{d.i=Z.length;ctx.speichern();zeichne()};
}}}

/* ABC-Leiste: Buchstabe und Zahl */
const bnAbc=(klick=false)=>`<div class="bn-abc">${[...BN_ABC].map((c,i)=>`<${klick?"button":"span"} class="bn-b" data-c="${c}"><b>${c}</b><small>${i+1}</small></${klick?"button":"span"}>`).join("")}</div>`;

/* ===== 4. Binär-Wort: Jede Zeile ist ein Buchstabe (A = 1, B = 2 …). Rechnen, dann den Buchstaben antippen. ===== */
function binaerWort({titel,punkte=15,merke,auftrag,wort,art="Binär"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const Wd=wort.toUpperCase(),codes=[...Wd].map(c=>bnBits(BN_ABC.indexOf(c)+1,5)),W=bnWerte(5),d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;
  const fertig=()=>d.n>=Wd.length;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld bn bn-w"><div class="bn-w-o"><table class="bn-tab gross"><tr><th></th>${W.map(w=>`<th>${w}</th>`).join("")}<th>Zahl</th><th>Buchstabe</th></tr>
        ${codes.map((c,k)=>`<tr class="${k<d.n?"fertig":k===d.n?"jetzt":""}"><td class="bn-nr">${k+1}.</td>${[...c].map(b=>`<td class="${b==="1"?"eins":""}">${b}</td>`).join("")}<td class="bn-z">${k<d.n?parseInt(c,2):""}</td><td class="bn-bu">${k<d.n?Wd[k]:k===d.n?"?":""}</td></tr>`).join("")}</table>
        <div class="bn-wort">${[...Wd].map((c,k)=>`<span class="${k<d.n?"da":""}">${k<d.n?c:""}</span>`).join("")}</div></div>
      ${fertig()?"":bnAbc(true)}</div>`,{leiste:"Geheimwort",fort:[d.n,Wd.length]});
    if(fertig()){tfFertig(el,`Geknackt: ${Wd}!`);return}
    const fx=lpFx(el);
    el.querySelectorAll(".bn-b").forEach(b=>b.onclick=()=>{if(b.dataset.c===Wd[d.n]){d.n++;ctx.speichern();zeichne();fx.jubel(el.querySelector(".bn-wort"),lpZuf(["Geknackt!","Richtig!","Ja!"]));
        if(fertig()){lpSchrei(el,"GEKNACKT!",`Das Wort heißt ${Wd}`,"#19b48f");ctx.geschafft(punkte)}}
      else{ctx.fehler();fx.nein(b,"Nachrechnen!");agentSag("Rechne die Zeile aus: Welche Zahl? Dann such sie im ABC.","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Knack alle Buchstaben.");return false};
  ctx.loesung=()=>{d.n=Wd.length;ctx.speichern();zeichne()};
}}}

/* ===== 5. Binär schreiben: Für jeden Buchstaben die 5 Bits einschalten ===== */
function binaerSchreiben({titel,punkte=15,merke,auftrag,wort,hilfe=true,art="Binär"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const Wd=wort.toUpperCase(),W=bnWerte(5),soll=[...Wd].map(c=>bnBits(BN_ABC.indexOf(c)+1,5)),d=ctx.daten.lp||(ctx.daten.lp={});
  if(!d.b||d.b.length!==Wd.length)d.b=soll.map(()=>"00000");d.ok=d.ok||[];let sperr=false;
  const fertig=()=>d.ok.length>=Wd.length;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld bn bn-s"><div class="bn-s-o">${[...Wd].map((c,k)=>{const n=BN_ABC.indexOf(c)+1,s=[...d.b[k]].reduce((a,b,i)=>a+(b==="1"?W[i]:0),0),ok=d.ok.includes(k);
        return`<div class="bn-zeile${ok?" ok":""}"><div class="bn-bu2"><b>${c}</b><small>= ${n}</small></div><div class="bn-sw">${[...d.b[k]].map((b,i)=>`<button class="bn-bit${b==="1"?" eins":""}" data-k="${k}" data-i="${i}" ${ok?"disabled":""}><small>${W[i]}</small>${b}</button>`).join("")}</div>
          <div class="bn-sum${!hilfe?" kopf":s>n?" zuviel":s===n?" genau":""}">${ok?"✓":hilfe?s:"?"}</div></div>`}).join("")}</div>
      <div class="bn-s-r">${bnAbc(false)}</div></div>`,{leiste:"Verschlüsseln",fort:[d.ok.length,Wd.length]});
    if(fertig()){tfFertig(el,`${Wd} ist verschlüsselt!`);return}
    el.querySelectorAll(".bn-bit:not([disabled])").forEach(b=>b.onclick=()=>{if(sperr)return;const k=+b.dataset.k,i=+b.dataset.i,a=[...d.b[k]];a[i]=a[i]==="1"?"0":"1";d.b[k]=a.join("");ctx.speichern();
      if(d.b[k]===soll[k]&&!d.ok.includes(k)){d.ok.push(k);ctx.speichern();zeichne();lpFx(el).jubel(el.querySelectorAll(".bn-zeile")[k],`${Wd[k]} = ${soll[k]}`);
        if(fertig()){sperr=true;lpSchrei(el,"VERSCHLÜSSELT!",soll.join(" "),"#19b48f");setTimeout(()=>{sperr=false;zeichne()},1400);ctx.geschafft(punkte)}}
      else zeichne()})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Schalte für jeden Buchstaben die richtigen Bits ein.");return false};
  ctx.loesung=()=>{d.b=soll.slice();d.ok=soll.map((s,i)=>i);ctx.speichern();zeichne()};
}}}
