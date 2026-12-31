/* ---------- Spiele für Station 10 „Geheimschrift“ (seit 08.12.2026) ----------
   Laptop-Stil wie Station 1–9. Spielarten: caesarScheibe (drehbare Scheibe: ent | ver | knacken), gartenzaun (Zickzack lesen/schreiben),
   spiegelSchrift, symbolCode (Gitter-Code mit gezeichneten Zeichen: lesen | schreiben). Buchstaben werden per Knopf-Leiste eingegeben (iPad ohne Tastatur). */

const GS_ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZ",GS_STEP=360/26;
const gsSchieb=(t,k)=>t.replace(/[A-Z]/g,c=>GS_ABC[(GS_ABC.indexOf(c)+k+260)%26]);
/* Antwort-Felder: Quelle oben (klein), Lösung unten; Leerzeichen bleiben Lücken */
function gsFelder(quelle,loesung,n,{quelleCls=""}={}){return`<div class="gs-felder">${[...quelle].map((c,i)=>c===" "?`<span class="gs-luecke"></span>`
  :`<span class="gs-paar${i<n?" fertig":i===n?" jetzt":""}"><i class="${quelleCls}">${c}</i><b>${i<n?loesung[i]:""}</b></span>`).join("")}</div>`}
const gsTasten=(sym=null,ord=GS_ABC)=>`<div class="gs-tasten">${[...ord].map(c=>`<button class="gs-t" data-c="${c}">${sym?sym(c):c}</button>`).join("")}</div>`;
const gsNaechste=(t,n)=>{while(n<t.length&&t[n]===" ")n++;return n};
/* Tastatur am PC geht auch */
function gsTastatur(ctx,fn){const h=e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const c=e.key.toUpperCase();if(/^[A-Z]$/.test(c)){e.preventDefault();fn(c)}};document.addEventListener("keydown",h);ctx.beimVerlassen(()=>document.removeEventListener("keydown",h))}

/* ===== 1. Caesar-Scheibe ===== */
function gsScheibe(k){const R1=112,R2=78,C=130;
  return`<svg class="gs-rad" viewBox="0 0 260 260" style="--k:${k}"><circle cx="${C}" cy="${C}" r="128" fill="#fff" stroke="#1f2340" stroke-width="4"/>
    <circle cx="${C}" cy="${C}" r="94" fill="#ffd54a" stroke="#1f2340" stroke-width="3"/>
    ${[...GS_ABC].map((c,i)=>{const a=(i*GS_STEP-90)*Math.PI/180;return`<g class="gs-a" data-i="${i}"><circle cx="${C+R1*Math.cos(a)}" cy="${C+R1*Math.sin(a)}" r="12" class="gs-hl"/><text x="${C+R1*Math.cos(a)}" y="${C+R1*Math.sin(a)+6}" text-anchor="middle">${c}</text></g>`}).join("")}
    <g class="gs-innen">${[...GS_ABC].map((c,j)=>{const a=(j*GS_STEP-90)*Math.PI/180,x=C+R2*Math.cos(a),y=C+R2*Math.sin(a);return`<g class="gs-b" data-j="${j}"><circle cx="${x}" cy="${y}" r="11.5" class="gs-hl"/><text x="${x}" y="${y+6}" text-anchor="middle" style="transform-origin:${x}px ${y-0}px">${c}</text></g>`}).join("")}</g>
    <circle cx="${C}" cy="${C}" r="56" fill="#7a5af5" stroke="#1f2340" stroke-width="3"/><text x="${C}" y="${C-6}" text-anchor="middle" class="gs-sl">Schlüssel</text><text x="${C}" y="${C+24}" text-anchor="middle" class="gs-kz">${k}</text>
    </svg>`}
function caesarScheibe({titel,punkte=10,merke,auftrag,wort,schluessel,modus="ent",art="Geheimschrift"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const W=wort.toUpperCase(),loes=modus==="ver"?gsSchieb(W,schluessel):gsSchieb(W,-schluessel),d=ctx.daten.lp||(ctx.daten.lp={});
  if(d.k==null)d.k=modus==="knacken"?0:schluessel;d.n=gsNaechste(W,d.n||0);let markA=-1;
  const fertig=()=>modus==="knacken"?!!d.ok:d.n>=W.length;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld gs"><div class="gs-l">${gsScheibe(d.k)}${modus==="knacken"&&!fertig()?`<div class="gs-dreh"><button class="btn ghost" id="gsm">◀</button><b>drehen</b><button class="btn ghost" id="gsp">▶</button></div>`:""}</div>
      <div class="gs-r"><div class="gs-schild">${modus==="ver"?"Normaler Text → Geheimtext":"Geheimtext → normaler Text"}</div>
        ${modus==="knacken"?`<div class="gs-knack"><div><small>Abgefangen</small><b>${W}</b></div><div><small>Mit Schlüssel ${d.k}</small><b class="gs-vor${fertig()?" ok":""}">${gsSchieb(W,-d.k)}</b></div></div>
          ${fertig()?"":`<button class="btn" id="gsok">Das ist ein echtes Wort!</button>`}`
        :`${gsFelder(W,loes,d.n,{quelleCls:modus==="ver"?"normal":"geheim"})}${fertig()?"":gsTasten()}
          <p class="gs-tipp">${modus==="ver"?`Such den Buchstaben <b>außen</b> und lies den Buchstaben <b>innen</b>.`:`Such den Geheim-Buchstaben <b>innen</b> und lies <b>außen</b>.`} Klick auf die Scheibe zum Markieren.</p>`}</div></div>`,
      {leiste:"Caesar-Scheibe",fort:modus==="knacken"?null:[[...W.slice(0,d.n)].filter(c=>c!==" ").length,W.replace(/ /g,"").length]});
    if(fertig()){tfFertig(el,modus==="knacken"?"Code geknackt!":"Geschafft, Agent!");return}
    const fx=lpFx(el),svg=el.querySelector(".gs-rad");
    const mark=i=>{svg.querySelectorAll(".an").forEach(x=>x.classList.remove("an"));if(i<0)return;svg.querySelector(`.gs-a[data-i="${i}"]`).classList.add("an");svg.querySelector(`.gs-b[data-j="${(i+d.k)%26}"]`).classList.add("an")};
    svg.querySelectorAll(".gs-a").forEach(g=>g.addEventListener("click",()=>{const i=+g.dataset.i;markA=markA===i?-1:i;mark(markA)}));
    svg.querySelectorAll(".gs-b").forEach(g=>g.addEventListener("click",()=>{const i=(+g.dataset.j-d.k+26)%26;markA=markA===i?-1:i;mark(markA)}));
    if(markA>=0)mark(markA);
    const dreh=s=>{d.k=(d.k+s+26)%26;ctx.speichern();svg.style.setProperty("--k",d.k);svg.querySelector(".gs-kz").textContent=d.k;mark(markA);
      el.querySelector(".gs-vor").textContent=gsSchieb(W,-d.k);el.querySelector(".gs-knack small:last-of-type")&&(el.querySelectorAll(".gs-knack small")[1].textContent=`Mit Schlüssel ${d.k}`)};
    el.querySelector("#gsm")?.addEventListener("click",()=>dreh(-1));el.querySelector("#gsp")?.addEventListener("click",()=>dreh(1));
    el.querySelector("#gsok")?.addEventListener("click",e=>{if(d.k===schluessel){d.ok=true;ctx.speichern();zeichne();lpSchrei(el,"GEKNACKT!",`Schlüssel ${schluessel}: ${loes}`,"#19b48f");ctx.geschafft(punkte)}
      else{ctx.fehler();fx.nein(e.currentTarget,"Kein echtes Wort");agentSag("Dreh weiter, bis ein Wort herauskommt, das du kennst.","oops")}});
    const tipp=c=>{if(fertig()||modus==="knacken")return;const b=el.querySelector(`.gs-t[data-c="${c}"]`);
      if(c===loes[d.n]){d.n=gsNaechste(W,d.n+1);ctx.speichern();zeichne();if(fertig()){lpSchrei(el,modus==="ver"?"VERSCHLÜSSELT!":"ENTSCHLÜSSELT!",loes,"#19b48f");ctx.geschafft(punkte)}}
      else{ctx.fehler();if(b)fx.nein(b,"Nochmal schauen");agentSag(`Welcher Buchstabe gehört zu ${W[d.n]}? Klick ihn auf der Scheibe an.`,"oops")}};
    el.querySelectorAll(".gs-t").forEach(b=>b.onclick=()=>tipp(b.dataset.c));
    tipp.an=true;caesarScheibe._tipp=tipp};
  zeichne();if(modus!=="knacken")gsTastatur(ctx,c=>caesarScheibe._tipp&&caesarScheibe._tipp(c));
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,modus==="knacken"?"Dreh die Scheibe, bis ein echtes Wort herauskommt.":"Schreib alle Buchstaben.");return false};
  ctx.loesung=()=>{d.n=W.length;d.ok=true;d.k=schluessel;ctx.speichern();zeichne()};
}}}

/* ===== 2. Gartenzaun: Buchstaben im Zickzack. ent = im Zickzack anklicken, ver = erst oben, dann unten ===== */
function gartenzaun({titel,punkte=15,merke,auftrag,wort,modus="ent",art="Geheimschrift"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const W=wort.toUpperCase(),reihe=[...W].map((c,i)=>i),ziel=modus==="ent"?reihe:[...reihe.filter(i=>i%2===0),...reihe.filter(i=>i%2===1)];
  const loes=ziel.map(i=>W[i]).join(""),d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;let sperr=false;
  const fertig=()=>d.n>=W.length,weg=new Set(ziel.slice(0,d.n));
  const zeichne=()=>{const weg=new Set(ziel.slice(0,d.n));
    el.innerHTML=laptop(`<div class="kb-feld gz"><div class="gz-zaun" style="--n:${W.length}">${[0,1].map(r=>`<div class="gz-reihe">${[...W].map((c,i)=>i%2===r?`<button class="gz-b${weg.has(i)?" weg":""}" data-i="${i}"><span>${c}</span></button>`:`<span class="gz-leer"></span>`).join("")}</div>`).join("")}<svg class="gz-linie" viewBox="0 0 ${W.length*10} 20" preserveAspectRatio="none"><polyline points="${[...W].map((c,i)=>`${i*10+5},${i%2?16:4}`).join(" ")}" fill="none" stroke="#c9cfdd" stroke-width="1.4" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/></svg></div>
      <div class="gz-ergebnis"><small>${modus==="ent"?"Lösungswort":"Geheimtext"}</small><div class="gz-slots">${[...loes].map((c,k)=>`<span class="${k<d.n?"da":k===d.n?"jetzt":""}">${k<d.n?c:""}</span>`).join("")}</div></div></div>`,{leiste:"Gartenzaun",fort:[d.n,W.length]});
    if(fertig()){tfFertig(el,modus==="ent"?`Gelesen: ${loes}`:`Geheimtext: ${loes}`);return}
    const fx=lpFx(el);
    el.querySelectorAll(".gz-b:not(.weg)").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;
      if(i===ziel[d.n]){sperr=true;const slot=el.querySelectorAll(".gz-slots span")[d.n];lpFlug(el,b,slot,{html:`<b>${W[i]}</b>`,cls:"pf-flug gz-flug",ms:380},()=>{d.n++;ctx.speichern();sperr=false;zeichne();
          if(fertig()){lpSchrei(el,"GESCHAFFT!",loes,"#19b48f");ctx.geschafft(punkte)}});b.classList.add("weg")}
      else{ctx.fehler();fx.nein(b,modus==="ent"?"Zickzack!":"Erst oben!");agentSag(modus==="ent"?"Immer abwechselnd: oben, unten, oben …":"Erst die ganze obere Reihe, dann die untere.","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Klick alle Buchstaben in der richtigen Reihenfolge.");return false};
  ctx.loesung=()=>{d.n=W.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. Spiegelschrift: Wort steht gespiegelt da – lesen und eingeben ===== */
function spiegelSchrift({titel,punkte=10,merke,auftrag,woerter:W_,art="Geheimschrift"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const WS=W_.map(w=>w.toUpperCase()),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.n=d.n||0;
  const fertig=()=>d.r>=WS.length;
  const zeichne=()=>{const W=WS[Math.min(d.r,WS.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld gs gsp">${fertig()?"":`<div class="gsp-spiegel"><div class="gsp-glas"><b class="gsp-wort${W.length>7?" lang":""}">${W}</b></div><small>Spiegel-Botschaft ${d.r+1} von ${WS.length}</small></div>
      <div class="gs-r">${gsFelder(W,W,d.n,{quelleCls:"leer"})}${gsTasten()}</div>`}</div>`,{leiste:"Spiegelschrift",fort:[d.r,WS.length]});
    if(fertig()){tfFertig(el,"Spiegel-Profi!");return}
    const fx=lpFx(el);
    const tipp=c=>{if(fertig())return;const b=el.querySelector(`.gs-t[data-c="${c}"]`);
      if(c===W[d.n]){d.n=gsNaechste(W,d.n+1);ctx.speichern();if(d.n>=W.length){d.r++;d.n=0;ctx.speichern();lpSchrei(el,"GELESEN!",W,"#19b48f",true);setTimeout(()=>{zeichne();if(fertig())ctx.geschafft(punkte)},1000)}else zeichne()}
      else{ctx.fehler();if(b)fx.nein(b,"Genau hinschauen");agentSag("Lies von rechts nach links!","oops")}};
    el.querySelectorAll(".gs-t").forEach(b=>b.onclick=()=>tipp(b.dataset.c));spiegelSchrift._tipp=tipp};
  zeichne();gsTastatur(ctx,c=>spiegelSchrift._tipp&&spiegelSchrift._tipp(c));
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Lies alle Spiegel-Botschaften.");return false};
  ctx.loesung=()=>{d.r=WS.length;ctx.speichern();zeichne()};
}}}

/* ===== 4. Gitter-Code (Symbol-Schrift): Jeder Buchstabe ist ein gezeichnetes Zeichen aus einem Gitter ===== */
function gsSymbol(c,gr=34){const i=GS_ABC.indexOf(c);if(i<0)return"";const L=(a,b,x,y)=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`;let s="",punkt=false;
  if(i<18){const k=i%9,r=Math.floor(k/3),sp=k%3;punkt=i>=9;
    if(r>0)s+=L(4,4,28,4);if(r<2)s+=L(4,28,28,28);if(sp>0)s+=L(4,4,4,28);if(sp<2)s+=L(28,4,28,28)}
  else{const k=(i-18)%4;punkt=i>=22;s+=[L(4,4,16,18)+L(16,18,28,4),L(4,4,18,16)+L(18,16,4,28),L(28,4,14,16)+L(14,16,28,28),L(4,28,16,14)+L(16,14,28,28)][k]}
  const pk=i<18?[16,16]:[[16,8],[9,16],[23,16],[16,24]][(i-18)%4];
  return`<svg class="gs-sym" viewBox="0 0 32 32" width="${gr}" height="${gr}"><g stroke="#1f2340" stroke-width="3.2" stroke-linecap="round" fill="none">${s}</g>${punkt?`<circle cx="${pk[0]}" cy="${pk[1]}" r="3" fill="#e5483b"/>`:""}</svg>`}
function symbolCode({titel,punkte=15,merke,auftrag,wort,modus="lesen",art="Geheimschrift"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const W=wort.toUpperCase(),d=ctx.daten.lp||(ctx.daten.lp={});d.n=gsNaechste(W,d.n||0);
  if(modus!=="lesen"&&!d.ord){d.ord=[...GS_ABC].sort(()=>Math.random()-.5).join("")}
  const fertig=()=>d.n>=W.length;
  const schluessel=`<div class="gsy-key">${[...GS_ABC].map(c=>`<span>${gsSymbol(c,26)}<b>${c}</b></span>`).join("")}</div>`;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld gs gsy"><div class="gsy-o"><div class="gs-felder gsy-f">${[...W].map((c,i)=>c===" "?`<span class="gs-luecke"></span>`:`<span class="gs-paar${i<d.n?" fertig":i===d.n?" jetzt":""}">${modus==="lesen"?`<i class="sym">${gsSymbol(c,38)}</i><b>${i<d.n?c:""}</b>`:`<i>${c}</i><b class="sym">${i<d.n?gsSymbol(c,30):""}</b>`}</span>`).join("")}</div></div>
      ${modus==="lesen"?`<div class="gsy-u">${schluessel}${fertig()?"":gsTasten()}</div>`:`<div class="gsy-u">${schluessel}${fertig()?"":`<div class="gsy-wahl">${gsTasten(c=>gsSymbol(c,30),d.ord)}</div>`}</div>`}</div>`,{leiste:"Gitter-Code",fort:[[...W.slice(0,d.n)].filter(c=>c!==" ").length,W.replace(/ /g,"").length]});
    if(fertig()){tfFertig(el,modus==="lesen"?`Gelesen: ${W}`:"Verschlüsselt!");return}
    const fx=lpFx(el);
    const tipp=c=>{if(fertig())return;const b=el.querySelector(`.gs-t[data-c="${c}"]`);
      if(c===W[d.n]){d.n=gsNaechste(W,d.n+1);ctx.speichern();zeichne();if(fertig()){lpSchrei(el,modus==="lesen"?"ENTSCHLÜSSELT!":"VERSCHLÜSSELT!",W,"#19b48f");ctx.geschafft(punkte)}}
      else{ctx.fehler();if(b)fx.nein(b,"Anderes Zeichen");agentSag(modus==="lesen"?"Vergleich das Zeichen genau mit dem Schlüssel – auch den Punkt!":"Achte auf die Ecken und den roten Punkt.","oops")}};
    el.querySelectorAll(".gs-t").forEach(b=>b.onclick=()=>tipp(b.dataset.c));symbolCode._tipp=tipp};
  zeichne();if(modus==="lesen")gsTastatur(ctx,c=>symbolCode._tipp&&symbolCode._tipp(c));
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mach alle Zeichen fertig.");return false};
  ctx.loesung=()=>{d.n=W.length;ctx.speichern();zeichne()};
}}}
