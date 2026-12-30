/* ---------- Spiele für Station 7 „Nett im Netz“ (seit 08.12.2026) ----------
   Gleicher Laptop-Stil wie Station 1–6. Keine Emojis: Gesichter und Symbole sind gezeichnet (NN_IC, nnKopf).
   Spielarten: chatWaechter (Live-Gruppenchat), nachrichtReparatur (Freundlich-Filter), profilSchutz (Privatsphäre-Zentrale),
   fotoDetektiv (verräterische Fotos), schrittFolge (Reihenfolge-Plan), wischWahl (Daumen-Stapel mit eigenen Knöpfen). */

/* Gezeichnete Symbole (24er-Raster) */
const NN_P=(d,f="none",s="currentColor",w=2.4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const NN_IC={
  hoch:`<svg viewBox="0 0 24 24">${NN_P("M7 11v9H4v-9z","#fff")}${NN_P("M7 11l4-8c2 0 3 1 3 3l-1 4h5c1.5 0 2.5 1.3 2.2 2.7l-1.6 6.6c-.3 1-1.1 1.7-2.1 1.7H7","#fff")}</svg>`,
  runter:`<svg viewBox="0 0 24 24" style="transform:scaleY(-1)">${NN_P("M7 11v9H4v-9z","#fff")}${NN_P("M7 11l4-8c2 0 3 1 3 3l-1 4h5c1.5 0 2.5 1.3 2.2 2.7l-1.6 6.6c-.3 1-1.1 1.7-2.1 1.7H7","#fff")}</svg>`,
  flagge:`<svg viewBox="0 0 24 24">${NN_P("M5 21V4","none","currentColor",2.6)}${NN_P("M5 4h12l-2.5 4L17 12H5","#ff6b5e")}</svg>`,
  schloss:`<svg viewBox="0 0 24 24">${NN_P("M7 11V8a5 5 0 0 1 10 0v3")}${NN_P("M5 11h14v10H5z","#ffd54a")}<circle cx="12" cy="16" r="1.6" fill="currentColor"/></svg>`,
  offen:`<svg viewBox="0 0 24 24">${NN_P("M7 11V8a5 5 0 0 1 9.6-1.9")}${NN_P("M5 11h14v10H5z","#ff9f8f")}<circle cx="12" cy="16" r="1.6" fill="currentColor"/></svg>`,
  auge:`<svg viewBox="0 0 24 24">${NN_P("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z","#fff")}<circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>`,
  pin:`<svg viewBox="0 0 24 24">${NN_P("M12 22s7-7.5 7-12.5A7 7 0 0 0 5 9.5C5 14.5 12 22 12 22z","#ff6b5e")}<circle cx="12" cy="9.5" r="2.6" fill="#fff" stroke="currentColor" stroke-width="2"/></svg>`,
  telefon:`<svg viewBox="0 0 24 24">${NN_P("M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z","#8fb8ff")}${NN_P("M10 18.5h4")}</svg>`,
  schule:`<svg viewBox="0 0 24 24">${NN_P("M3 10l9-6 9 6","#ffd54a")}${NN_P("M5 10v10h14V10","#fff")}${NN_P("M10 20v-5h4v5")}</svg>`,
  kamera:`<svg viewBox="0 0 24 24">${NN_P("M3 8h4l2-3h6l2 3h4v12H3z","#c3a6ff")}<circle cx="12" cy="13.5" r="3.6" fill="#fff" stroke="currentColor" stroke-width="2.2"/></svg>`,
  blase:`<svg viewBox="0 0 24 24">${NN_P("M4 5h16v11H10l-5 4v-4H4z","#8fe0a8")}</svg>`,
  gruppe:`<svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="3.4" fill="#ffbf7a" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="9" r="3.4" fill="#8fb8ff" stroke="currentColor" stroke-width="2"/>${NN_P("M2 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5","#ffbf7a")}${NN_P("M11 20c.5-3.5 2.8-5.5 5.5-5.5S21.5 16.5 22 20","#8fb8ff")}</svg>`,
  stopp:`<svg viewBox="0 0 24 24">${NN_P("M8 2h8l6 6v8l-6 6H8l-6-6V8z","#ff6b5e")}${NN_P("M8 12h8","none","#fff",3)}</svg>`,
  schild:`<svg viewBox="0 0 24 24">${NN_P("M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z","#19b48f")}${NN_P("M8 12l3 3 5-6","none","#fff",2.8)}</svg>`,
  herz:`<svg viewBox="0 0 24 24">${NN_P("M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z","#ff8fab")}</svg>`,
  hand:`<svg viewBox="0 0 24 24">${NN_P("M8 13V5a1.5 1.5 0 0 1 3 0v6m0-7a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 0 1 3 0v6m0-3a1.5 1.5 0 0 1 3 0v5c0 4-3 7-7 7h-1c-3 0-4.5-1.5-6-4l-2.5-4a1.5 1.5 0 0 1 2.5-1.6L8 15","#ffd9b8")}</svg>`,
  block:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff" stroke="currentColor" stroke-width="2.4"/>${NN_P("M5.6 5.6l12.8 12.8","none","#e5483b",2.8)}</svg>`,
  uhr:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff" stroke="currentColor" stroke-width="2.4"/>${NN_P("M12 7v5l3 2")}</svg>`,
  gluehbirne:`<svg viewBox="0 0 24 24">${NN_P("M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z","#ffd54a")}</svg>`,
};
const nnIc=(k,cls="")=>`<span class="nn-ic ${cls}" aria-hidden="true">${NN_IC[k]||""}</span>`;

/* Gezeichnete Köpfe: gleiche Person = gleiche Farben. stimmung: froh | neutral | traurig | boese */
const NN_HAUT=["#f8d5bd","#e9b48e","#c98c62","#8f5a3a","#f1c7a5"],NN_HAAR=["#3b2a20","#8a4b2a","#e3b04b","#1f1f2e","#c2552e","#5b3a8a"],NN_HG=["#ffd6e3","#d8ecff","#e3f6d8","#fff1c4","#eadfff","#ffe2cc"];
const nnSeed=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function nnKopf(wer,stimmung="froh",gr=40){const n=nnSeed(wer),haut=NN_HAUT[n%5],haar=NN_HAAR[(n>>3)%6],hg=NN_HG[(n>>6)%6],lang=(n>>9)%2;
  const mund={froh:"M14.5 25 Q20 30.5 25.5 25",neutral:"M15 26.5 H25",traurig:"M15 28.5 Q20 23.5 25 28.5",boese:"M15 28 Q20 25 25 28"}[stimmung]||"M14.5 25 Q20 30.5 25.5 25";
  const brauen=stimmung==="boese"?`<path d="M12.5 15 L17 17 M27.5 15 L23 17" stroke="#1f2340" stroke-width="1.8" stroke-linecap="round"/>`:stimmung==="traurig"?`<path d="M12.5 17 L17 15.5 M27.5 17 L23 15.5" stroke="#1f2340" stroke-width="1.6" stroke-linecap="round"/>`:"";
  return`<svg class="nn-kopf" viewBox="0 0 40 40" width="${gr}" height="${gr}" aria-hidden="true"><circle cx="20" cy="20" r="19.5" fill="${hg}"/>
    ${lang?`<path d="M7 22 Q6 7 20 6 Q34 7 33 22 L33 32 L28 32 L28 18 L12 18 L12 32 L7 32Z" fill="${haar}"/>`:""}
    <circle cx="20" cy="21" r="11" fill="${haut}"/><path d="M9 19 Q9 8 20 8 Q31 8 31 19 Q27 13 20 13.5 Q13 13 9 19Z" fill="${haar}"/>
    <circle cx="16" cy="20.5" r="1.6" fill="#1f2340"/><circle cx="24" cy="20.5" r="1.6" fill="#1f2340"/>${brauen}
    ${stimmung==="froh"?`<circle cx="13.5" cy="24.5" r="2" fill="#ff8fab" opacity=".45"/><circle cx="26.5" cy="24.5" r="2" fill="#ff8fab" opacity=".45"/>`:""}
    ${stimmung==="traurig"?`<path d="M25.5 23 q1 2.4 0 3.4 q-1-1 0-3.4z" fill="#6fb1ff"/>`:""}
    <path d="${mund}" fill="none" stroke="#1f2340" stroke-width="1.8" stroke-linecap="round"/></svg>`}
const nnMisch=(a,seed)=>{const b=a.slice();let s=seed||1;for(let i=b.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};

/* ===== 1. Chat-Wächter: Im Gruppenchat kommen Nachrichten live an. Gemeine anklicken (melden), nette durchlassen. =====
   nachrichten: [name, text, gemein(bool), warum]. Verpasst = eine gemeine Nachricht ist von zwei neuen überholt worden. */
function chatWaechter({titel,punkte=15,merke,auftrag,gruppe="Klasse 5b",nachrichten:N_,tempo=4800,art="Chat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const N=N_,T=leicht()?tempo*1.4:tempo,d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;d.m=d.m||[];d.v=d.v||[];d.x=d.x||[];d.f=d.f||0;
  const boese=N.map((x,i)=>x[2]?i:-1).filter(i=>i>=0),ziel=boese.length;
  const erledigt=i=>d.m.includes(i)||d.v.includes(i),fertig=()=>d.n>=N.length&&boese.every(erledigt);
  let aus=false,tim=0,live=false;ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim)});
  const zustand=i=>d.m.includes(i)?" gemeldet":d.v.includes(i)?" verpasst":d.x.includes(i)?" nett":"";
  const blase=i=>{const [wer,text]=N[i];return`<button class="nn-b${zustand(i)}" data-i="${i}">${nnKopf(wer,"froh",34)}<span class="nn-bt"><small>${esc(wer)}</small><span>${text}</span></span><span class="nn-fl">${NN_IC.flagge}</span></button>`};
  el.innerHTML=laptop(`<div class="kb-feld nn-cw"><div class="nn-handy"><div class="nn-hk">${nnIc("gruppe")}<b>${esc(gruppe)}</b><small>24 Mitglieder</small></div>
      <div class="nn-verlauf" id="cwv">${N.slice(0,d.n).map((x,i)=>blase(i)).join("")}</div></div>
    <div class="nn-cw-seite"><div class="nn-wappen">${NN_IC.schild}<b>Chat-Wächter</b></div>
      <div class="nn-zahl"><b id="cwz">${d.m.length}</b><span>von ${ziel} gemeinen Nachrichten gestoppt</span></div>
      <div class="nn-regel"><span>${NN_IC.flagge}</span><p><b>Gemein?</b> Klick drauf!<br>Nette Nachrichten lässt du durch.</p></div>
      <div class="nn-grund" id="cwg"></div></div></div>`,{leiste:"Chat-Wächter",fort:[Math.min(d.n,N.length),N.length]});
  const fx=lpFx(el),V=el.querySelector("#cwv"),G=el.querySelector("#cwg"),Z=el.querySelector("#cwz");
  const unten=()=>{V.scrollTop=V.scrollHeight};unten();
  const grund=(html,art)=>{G.className="nn-grund an "+art;G.innerHTML=html};
  const dots=()=>{const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(Math.min(d.n,N.length),N.length)};
  const ende=()=>{live=false;clearTimeout(tim);lpSchrei(el,"CHAT SAUBER!",`${d.m.length} von ${ziel} gestoppt`,"#19b48f");
    setTimeout(()=>{if(aus)return;tfFertig(el,"Chat bewacht!");ctx.geschafft(tfStreng(punkte,d.f))},1300)};
  const verpasst=i=>{if(erledigt(i))return;d.v.push(i);d.f++;ctx.speichern();const b=V.querySelector(`.nn-b[data-i="${i}"]`);b?.classList.add("verpasst");
    grund(`<b>Verpasst!</b> ${N[i][3]||"Diese Nachricht war gemein."}`,"no");agentSag("Die war gemein – verpasst!","oops")};
  const tick=()=>{if(aus||!live)return;
    if(d.n<N.length){V.insertAdjacentHTML("beforeend",blase(d.n));const b=V.lastElementChild;b.classList.add("neu");binde(b);d.n++;ctx.speichern();unten();dots();
      boese.forEach(i=>{if(i<=d.n-3)verpasst(i)});tim=setTimeout(tick,T)}
    else{boese.forEach(verpasst);if(fertig())ende()}};
  const binde=b=>b.onclick=()=>{const i=+b.dataset.i;if(erledigt(i)||d.x.includes(i)||fertig())return;
    if(N[i][2]){d.m.push(i);ctx.speichern();b.classList.add("gemeldet");Z.textContent=d.m.length;fx.popAn(b,"Gestoppt!","#c23b2e",0,-20);
      grund(`<b>Richtig gemeldet.</b> ${N[i][3]||""}`,"ok");
      if(d.n>=N.length&&fertig())ende()}
    else{d.x.push(i);d.f++;ctx.speichern();b.classList.add("nett");fx.nein(b,"Das ist nett!");grund(`<b>Das war okay.</b> ${N[i][3]||"Diese Nachricht ist freundlich."}`,"info")}};
  V.querySelectorAll(".nn-b").forEach(binde);
  if(fertig()){tfFertig(el,"Chat bewacht!")}
  else if(!ctx.geloest||d.n<N.length)lpLos(el,()=>{live=true;tick()},()=>aus);
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Bewach den Chat bis zur letzten Nachricht.");return false};
  ctx.loesung=()=>{aus=true;clearTimeout(tim);d.n=N.length;d.m=boese.slice();d.v=[];ctx.speichern();V.innerHTML=N.map((x,i)=>blase(i)).join("");unten();tfFertig(el,"Chat bewacht!")};
}}}

/* ===== 2. Freundlich-Filter: Gemeine Stellen anklicken und durch freundliche Worte ersetzen. Dann senden – das Gesicht wird froh. =====
   runden: [{an:"Ali", teile:["Text", ["gemein", "freundlich (richtig)", "falsch 1", "falsch 2"], ...]}] */
function nachrichtReparatur({titel,punkte=15,merke,auftrag,runden:R_,art="Chat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.ok=d.ok||[];let offen=-1,sperr=false;
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld nn-fr"></div>`,{leiste:"Freundlich-Filter",fort:[runden.length,runden.length]});tfFertig(el,"Alles freundlich!");return}
    const R=runden[d.r],stellen=R.teile.map((t,i)=>Array.isArray(t)?i:-1).filter(i=>i>=0),alle=stellen.every(i=>d.ok.includes(i));
    const anteil=d.ok.length/stellen.length,stimm=alle&&d.gesendet?"froh":anteil>=.5?"neutral":"traurig";
    const text=R.teile.map((t,i)=>Array.isArray(t)?(d.ok.includes(i)?`<span class="nn-gut">${t[1]}</span>`:`<button class="nn-boes${offen===i?" auf":""}" data-i="${i}">${t[0]}</button>`):t).join(" ");
    const wahl=offen>=0?`<div class="nn-wahl">${nnMisch(R.teile[offen].slice(1).map((x,k)=>[x,k]),offen*7+d.r+3).map(([x,k])=>`<button class="nn-w" data-k="${k}">${x}</button>`).join("")}</div>`:"";
    el.innerHTML=laptop(`<div class="kb-feld nn-fr"><div class="nn-fr-l"><div class="nn-entwurf"><small>${nnIc("blase")} Deine Nachricht an ${esc(R.an)}</small><p>${text}</p></div>
        ${wahl||(alle?(d.gesendet?`<button class="btn" id="frw">${d.r+1<runden.length?"Nächste Nachricht ›":"Fertig ›"}</button>`:`<button class="btn nn-senden" id="frs">Senden</button>`):`<p class="nn-hilfe">Klick auf die <b>roten Wörter</b> und mach sie freundlich.</p>`)}</div>
      <div class="nn-fr-r"><div class="nn-empf ${stimm}">${nnKopf(R.an,stimm,120)}<b>${esc(R.an)}</b></div>
        <div class="nn-meter"><small>So fühlt sich ${esc(R.an)}</small><div class="nn-mbar"><i style="width:${alle&&d.gesendet?100:Math.round(15+anteil*70)}%"></i></div></div></div></div>`,
      {leiste:"Freundlich-Filter",fort:[d.r,runden.length]});
    const fx=lpFx(el);
    el.querySelectorAll(".nn-boes").forEach(b=>b.onclick=()=>{if(sperr)return;offen=offen===+b.dataset.i?-1:+b.dataset.i;zeichne()});
    el.querySelectorAll(".nn-w").forEach(b=>b.onclick=()=>{if(sperr)return;
      if(b.dataset.k==="0"){d.ok.push(offen);offen=-1;ctx.speichern();zeichne();fx.jubel(el.querySelector(".nn-empf"),lpZuf(["Viel besser!","Schon netter!","Gut!"]))}
      else{ctx.fehler();fx.nein(b,"Immer noch gemein");agentSag("Das tut immer noch weh. Was ist freundlicher?","oops")}});
    el.querySelector("#frs")?.addEventListener("click",e=>{sperr=true;const blatt=el.querySelector(".nn-entwurf");
      lpFlug(el,blatt,el.querySelector(".nn-empf"),{html:`<div class="nn-flugbrief">${NN_IC.blase}</div>`,ms:600},()=>{d.gesendet=true;ctx.speichern();sperr=false;zeichne();
        const m=fx.rel(el.querySelector(".nn-empf"));lpFunken(el,m.x,m.y-40,12,"#ff8fab");fx.popAn(el.querySelector(".nn-empf"),"Danke!","#0f7a5f",0,-80)})});
    el.querySelector("#frw")?.addEventListener("click",()=>{d.r++;d.ok=[];d.gesendet=false;ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mach alle Nachrichten freundlich und schick sie ab.");return false};
  ctx.loesung=()=>{d.r=runden.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. Privatsphäre-Zentrale: Einstellungen einer Chat-App sicher stellen. Rechts sieht man live, was ein Fremder sieht. =====
   einst: [{t:"Profil privat", ic:"schloss", sicher:true|false|null (egal), start:bool, warum, sieht:"Was der Fremde sieht, wenn unsicher"}] */
function profilSchutz({titel,punkte=15,merke,auftrag,app="PixelTalk",name="Mia",einst:E_,art="Privat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const E=E_,d=ctx.daten.lp||(ctx.daten.lp={});if(!d.w||d.w.length!==E.length){d.w=E.map(e=>!!e.start);ctx.speichern()}d.f=d.f||0;
  const falsch=()=>E.map((e,i)=>e.sicher!==null&&d.w[i]!==e.sicher?i:-1).filter(i=>i>=0);
  let markiert=[];
  const zeichne=()=>{const offen=E.filter((e,i)=>e.sieht&&e.sicher!==null&&d.w[i]!==e.sicher);
    el.innerHTML=laptop(`<div class="kb-feld nn-ps"><div class="nn-app">${lpFenster(app+" · Einstellungen",NN_IC.schloss.replace("<svg",'<svg width="18" height="18"'),
        `<div class="nn-einst">${E.map((e,i)=>`<button class="nn-e${markiert.includes(i)?" rot":""}${d.fertig?" fest":""}" data-i="${i}">${nnIc(e.ic||"auge")}<span>${e.t}</span><i class="nn-sw${d.w[i]?" an":""}"><u></u></i></button>`).join("")}</div>`,{cls:"auf nn-psf",farbe:"#7a5af5"})}</div>
      <div class="nn-fremd"><div class="nn-fk"><span class="nn-spion">${nnKopf("Fremder","neutral",44)}</span><b>So sieht dich ein Fremder</b></div>
        <div class="nn-profil"><div class="nn-pf-kopf">${offen.some(e=>e.ic==="kamera")?nnKopf(name,"froh",46):`<span class="nn-pf-leer">${NN_IC.schloss}</span>`}<b>${esc(name)}</b></div>
          ${offen.length?offen.map(e=>`<p class="nn-leak">${nnIc(e.ic||"auge")}${e.sieht}</p>`).join(""):`<p class="nn-sicher">${nnIc("schild")}Fremde sehen nur deinen Namen.</p>`}</div>
        ${d.fertig?"":`<button class="btn" id="psp">Fertig – prüfen</button>`}</div></div>`,{leiste:"Privatsphäre",fort:[E.length-falsch().length,E.length]});
    if(d.fertig){tfFertig(el,"Profil geschützt!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".nn-e").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;d.w[i]=!d.w[i];markiert=markiert.filter(x=>x!==i);ctx.speichern();zeichne()});
    el.querySelector("#psp").onclick=e=>{const f=falsch();
      if(!f.length){d.fertig=true;ctx.speichern();zeichne();lpSchrei(el,"GESCHÜTZT!","Fremde sehen fast nichts mehr.","#19b48f");ctx.geschafft(tfStreng(punkte,d.f))}
      else{d.f++;ctx.speichern();markiert=f;zeichne();lpFx(el).nein(el.querySelector("#psp"),`Noch ${f.length} unsicher`);agentSag(E[f[0]].warum||"Schau dir die roten Schalter an.","oops")}}};
  zeichne();
  ctx.fertig=()=>!!d.fertig;ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Stell alles sicher ein und drück „Fertig – prüfen“.");return false};
  ctx.loesung=()=>{d.w=E.map((e,i)=>e.sicher===null?d.w[i]:e.sicher);d.fertig=true;ctx.speichern();zeichne()};
}}}

/* ===== 4. Foto-Detektiv: Was verrät dieses Foto? Die Hinweise anklicken, sie werden überklebt. Harmlose Dinge kosten einen Versuch. ===== */
const NN_FOTOS={
  haus:{titel:"Mein neues Fahrrad!",spots:{
    nr:["Hausnummer","Mit der Hausnummer findet man dein Haus.",true],str:["Straßenschild","Jetzt weiß jeder, in welcher Straße du wohnst.",true],
    shirt:["Schul-T-Shirt","Auf dem T-Shirt steht deine Schule.",true],kz:["Autokennzeichen","Das Kennzeichen verrät die Stadt.",true],
    post:["Briefkasten mit Namen","Da steht dein Nachname.",true],katze:["Katze","Eine Katze verrät nicht, wo du wohnst.",false],baum:["Baum","Bäume gibt es überall.",false],rad:["Fahrrad","Das Fahrrad ist okay. Es verrät nicht, wo du bist.",false]},
    svg:()=>`<svg viewBox="0 0 520 300" class="nn-foto-svg"><rect width="520" height="300" fill="#bfe6ff"/><circle cx="460" cy="44" r="24" fill="#ffd54a"/>
      <rect y="232" width="520" height="68" fill="#9dd38a"/><rect y="250" width="520" height="22" fill="#c9cfdd"/>
      <g class="nn-hs" data-h="baum"><rect x="452" y="150" width="14" height="90" fill="#8a5a3a"/><circle cx="459" cy="140" r="38" fill="#5fbf7f"/><circle cx="440" cy="160" r="22" fill="#45a96a"/></g>
      <path d="M120 120 L230 50 L340 120Z" fill="#e5743f"/><rect x="134" y="118" width="192" height="122" fill="#ffe0c2"/>
      <rect x="160" y="140" width="40" height="36" fill="#d8ecff" stroke="#8a5a3a" stroke-width="3"/><rect x="262" y="140" width="40" height="36" fill="#d8ecff" stroke="#8a5a3a" stroke-width="3"/>
      <rect x="214" y="176" width="34" height="64" fill="#8a5a3a"/><circle cx="242" cy="210" r="2.6" fill="#ffd54a"/>
      <g class="nn-hs" data-h="nr"><rect class="k" x="214" y="150" width="34" height="22" rx="3" fill="#2f6fd6"/><text x="231" y="167" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">12</text></g>
      <g class="nn-hs" data-h="str"><rect x="44" y="96" width="6" height="140" fill="#6b7390"/><rect class="k" x="8" y="80" width="104" height="26" rx="4" fill="#fff" stroke="#2f6fd6" stroke-width="3"/><text x="60" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#2f6fd6" font-family="Fredoka,sans-serif">Rosenweg</text></g>
      <g class="nn-hs" data-h="post"><rect x="138" y="196" width="6" height="44" fill="#6b7390"/><rect x="119" y="170" width="44" height="32" rx="6" fill="#ffd54a" stroke="#1f2340" stroke-width="2"/><rect class="k" x="125" y="186" width="32" height="10" rx="2" fill="#fff"/><text x="141" y="194.5" text-anchor="middle" font-size="8" font-weight="700" fill="#1f2340" font-family="Fredoka,sans-serif">BERGER</text></g>
      <g class="nn-hs" data-h="kz"><rect x="20" y="224" width="96" height="34" rx="10" fill="#4a8fe6"/><rect x="34" y="208" width="60" height="22" rx="8" fill="#8fb8ff"/><circle cx="40" cy="260" r="9" fill="#1f2340"/><circle cx="96" cy="260" r="9" fill="#1f2340"/><rect class="k" x="44" y="240" width="44" height="12" rx="2" fill="#fff" stroke="#1f2340"/><text x="66" y="249.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1f2340" font-family="Fredoka,sans-serif">DU-RB 12</text></g>
      <g class="nn-hs" data-h="rad"><circle cx="264" cy="262" r="18" fill="none" stroke="#1f2340" stroke-width="4"/><circle cx="324" cy="262" r="18" fill="none" stroke="#1f2340" stroke-width="4"/><path d="M264 262 L286 236 L310 236 L324 262 M286 236 L296 262 L310 236" fill="none" stroke="#f2643b" stroke-width="5" stroke-linejoin="round"/></g>
      <g><circle cx="384" cy="150" r="17" fill="#e9b48e"/><path d="M367 146 Q368 130 384 130 Q400 130 401 146 Q394 138 384 139 Q374 138 367 146Z" fill="#3b2a20"/><circle cx="378" cy="151" r="2" fill="#1f2340"/><circle cx="390" cy="151" r="2" fill="#1f2340"/><path d="M378 158 Q384 163 390 158" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/>
        <rect x="376" y="208" width="10" height="34" fill="#2f4a8a"/><rect x="390" y="208" width="10" height="34" fill="#2f4a8a"/></g>
      <g class="nn-hs" data-h="shirt"><path class="k" d="M362 172 Q384 164 406 172 L414 212 H354Z" fill="#19b48f"/><text x="384" y="196" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">GESAMT-</text><text x="384" y="206" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">SCHULE</text></g>
      <g class="nn-hs" data-h="katze"><ellipse cx="490" cy="240" rx="18" ry="11" fill="#6b7390"/><circle cx="474" cy="230" r="9" fill="#6b7390"/><path d="M467 224 L469 216 L474 223 M476 222 L480 216 L481 225" fill="#6b7390"/><path d="M508 238 Q522 228 516 218" stroke="#6b7390" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>`},
  bus:{titel:"Warte auf den Bus. Langweilig!",spots:{
    halt:["Haltestellen-Schild","Jetzt weiß man, wo du jeden Morgen stehst.",true],plan:["Fahrplan mit Uhrzeit","Man sieht, wann du immer hier bist.",true],
    name:["Namensschild am Rucksack","Da steht dein ganzer Name.",true],verein:["Vereins-Trikot","Dein Verein verrät, wo du trainierst.",true],
    taube:["Taube","Tauben gibt es in jeder Stadt.",false],wolke:["Wolke","Wolken verraten nichts.",false],blume:["Blumen","Blumen sind harmlos.",false]},
    svg:()=>`<svg viewBox="0 0 520 300" class="nn-foto-svg"><rect width="520" height="300" fill="#ffe2cc"/><g class="nn-hs" data-h="wolke"><ellipse cx="110" cy="50" rx="46" ry="18" fill="#fff"/><ellipse cx="140" cy="40" rx="30" ry="16" fill="#fff"/></g>
      <rect x="250" y="60" width="250" height="180" fill="#d8ecff"/><path d="M240 60 H510 L500 44 H250Z" fill="#7a5af5"/><rect x="250" y="60" width="6" height="180" fill="#6b7390"/><rect x="494" y="60" width="6" height="180" fill="#6b7390"/>
      <rect y="240" width="520" height="60" fill="#c9cfdd"/><rect y="236" width="520" height="8" fill="#9aa6bd"/>
      <g class="nn-hs" data-h="halt"><rect x="68" y="100" width="6" height="140" fill="#6b7390"/><circle class="k" cx="71" cy="92" r="26" fill="#ffd54a" stroke="#19b48f" stroke-width="5"/><text x="71" y="99" text-anchor="middle" font-size="20" font-weight="700" fill="#19b48f" font-family="Fredoka,sans-serif">H</text>
        <rect x="18" y="124" width="106" height="22" rx="4" fill="#fff" stroke="#19b48f" stroke-width="2"/><text x="71" y="139.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f2340" font-family="Fredoka,sans-serif">Marktplatz</text></g>
      <g class="nn-hs" data-h="plan"><rect class="k" x="268" y="80" width="62" height="78" rx="4" fill="#fff" stroke="#1f2340" stroke-width="2"/><text x="299" y="97" text-anchor="middle" font-size="9" font-weight="700" fill="#1f2340" font-family="Fredoka,sans-serif">Linie 923</text>
        <text x="299" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#f2643b" font-family="Fredoka,sans-serif">7:15</text><path d="M278 126 H320 M278 136 H316 M278 146 H320" stroke="#9aa6bd" stroke-width="3"/></g>
      <g class="nn-hs" data-h="blume"><path d="M450 240 V214 M470 240 V220" stroke="#45a96a" stroke-width="4"/><circle cx="450" cy="210" r="8" fill="#ff8fab"/><circle cx="470" cy="216" r="8" fill="#ffd54a"/></g>
      <g class="nn-hs" data-h="taube"><ellipse cx="170" cy="230" rx="16" ry="10" fill="#9aa6bd"/><circle cx="184" cy="220" r="7" fill="#9aa6bd"/><path d="M190 220 L196 222 L190 224Z" fill="#f2a20c"/><circle cx="186" cy="218.5" r="1.4" fill="#1f2340"/></g>
      <g><circle cx="380" cy="104" r="18" fill="#c98c62"/><path d="M362 110 Q360 84 380 84 Q400 84 398 110 L398 126 L392 126 L392 100 L368 100 L368 126 L362 126Z" fill="#1f1f2e"/><circle cx="374" cy="106" r="2" fill="#1f2340"/><circle cx="386" cy="106" r="2" fill="#1f2340"/><path d="M374 114 Q380 118 386 114" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/>
        <rect x="370" y="190" width="10" height="48" fill="#2f4a8a"/><rect x="384" y="190" width="10" height="48" fill="#2f4a8a"/></g>
      <g class="nn-hs" data-h="name"><rect x="404" y="130" width="38" height="56" rx="8" fill="#f2643b" stroke="#1f2340" stroke-width="2"/><rect class="k" x="408" y="150" width="30" height="16" rx="3" fill="#fff"/><text x="423" y="161.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1f2340" font-family="Fredoka,sans-serif">Lea Kaya</text></g>
      <g class="nn-hs" data-h="verein"><path class="k" d="M356 128 Q380 120 404 128 L410 192 H350Z" fill="#2f6fd6"/><text x="380" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">SV</text><text x="380" y="168" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">HOMBERG</text></g></svg>`}};
function fotoDetektiv({titel,punkte=15,merke,auftrag,foto="haus",art="Foto"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const F=NN_FOTOS[foto],ziel=Object.values(F.spots).filter(s=>s[2]).length,d=ctx.daten.lp||(ctx.daten.lp={});d.an=d.an||[];d.nein=d.nein||[];
  const fertig=()=>d.an.length>=ziel;
  el.innerHTML=laptop(`<div class="kb-feld nn-fd"><div class="nn-post"><div class="nn-post-k">${nnKopf(foto+"kind","froh",30)}<b>du</b><small>Entwurf · noch nicht gepostet</small></div>
      <div class="nn-foto">${F.svg()}</div><p class="nn-post-t">${esc(F.titel)}</p></div>
    <div class="nn-fd-liste"><div class="nn-fd-k">${nnIc("auge")}<span>Hinweise gefunden: <b id="fdz">${d.an.length}/${ziel}</b></span></div><ul id="fdl">${d.an.map(k=>`<li>${nnIc("pin")}<span><b>${F.spots[k][0]}</b>${F.spots[k][1]}</span></li>`).join("")}</ul>
      ${fertig()?"":`<p class="nn-fd-tipp">Klick alles im Foto an, was verrät, <b>wo du wohnst</b> oder <b>wer du bist</b>.</p>`}</div></div>`,{leiste:"Foto-Detektiv"});
  const fx=lpFx(el),svg=el.querySelector(".nn-foto-svg");
  const kleben=g=>{g.classList.add("weg");const b=(g.querySelector(".k")||g).getBBox(),ns="http://www.w3.org/2000/svg",c=document.createElementNS(ns,"g");c.setAttribute("class","nn-sticker");
    const r=Math.max(13,Math.min(28,Math.max(b.width,b.height)/2+2));c.innerHTML=`<circle cx="${b.x+b.width/2}" cy="${b.y+b.height/2}" r="${r}" fill="#ffd54a" stroke="#1f2340" stroke-width="2.5"/><path d="M${b.x+b.width/2-r*.45} ${b.y+b.height/2} l${r*.3} ${r*.3} l${r*.6} -${r*.6}" fill="none" stroke="#1f2340" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;svg.append(c)};
  d.an.forEach(k=>kleben(svg.querySelector(`.nn-hs[data-h="${k}"]`)));
  if(fertig()){tfFertig(el,"Foto sicher!");}
  svg.querySelectorAll(".nn-hs").forEach(g=>g.addEventListener("click",()=>{const k=g.dataset.h,[name,warum,ist]=F.spots[k];if(d.an.includes(k)||fertig())return;
    if(ist){d.an.push(k);ctx.speichern();kleben(g);fx.popAn(g,"Gefunden!","#0f7a5f");el.querySelector("#fdz").textContent=`${d.an.length}/${ziel}`;
      el.querySelector("#fdl").insertAdjacentHTML("beforeend",`<li class="neu">${nnIc("pin")}<span><b>${name}</b>${warum}</span></li>`);
      if(fertig()){el.querySelector(".nn-fd-tipp")?.remove();setTimeout(()=>{lpSchrei(el,"FOTO SICHER!","Jetzt verrät es nichts mehr.","#19b48f");tfFertig(el,"Foto sicher!")},500);ctx.geschafft(punkte)}}
    else{if(!d.nein.includes(k)){d.nein.push(k);ctx.fehler()}fx.nein(g,"Harmlos");agentSag(warum,"oops")}}));
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,`Finde alle ${ziel} Hinweise im Foto.`);return false};
  ctx.loesung=()=>{d.an=Object.keys(F.spots).filter(k=>F.spots[k][2]);ctx.speichern()};
}}}

/* ===== 5. Schritt-Folge: Karten in die richtige Reihenfolge klicken (fliegen in nummerierte Plätze) =====
   schritte: ["Text"] oder [["Text","icon"]] in richtiger Reihenfolge */
function schrittFolge({titel,punkte=10,merke,auftrag,schritte:S_,ziel="Dein Plan",art="Reihenfolge"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const S=S_.map(s=>Array.isArray(s)?s:[s,""]),d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;if(!d.mix||d.mix.length!==S.length){d.mix=lpMisch(S.map((s,i)=>i));ctx.speichern()}
  const fertig=()=>d.n>=S.length;let warte=false;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld nn-sf"><div class="nn-plan"><b class="nn-plan-t">${esc(ziel)}</b><ol>${S.map((s,i)=>`<li class="${i<d.n?"voll"+(i===d.n-1?" neu":""):i===d.n?"jetzt":""}"><i>${i+1}</i><span>${i<d.n?`${s[1]?nnIc(s[1]):""}${s[0]}`:""}</span></li>`).join("")}</ol></div>
      <div class="nn-karten">${d.mix.filter(i=>i>=d.n).map(i=>`<button class="nn-k" data-i="${i}">${S[i][1]?nnIc(S[i][1]):""}<span>${S[i][0]}</span></button>`).join("")}</div></div>`,{leiste:"Reihenfolge",fort:[d.n,S.length]});
    if(fertig()){tfFertig(el,"Plan steht!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".nn-k").forEach(b=>b.onclick=()=>{if(warte)return;const i=+b.dataset.i;
      if(i===d.n){warte=true;const ziel=el.querySelector(".nn-plan li.jetzt span");lpFlug(el,b,ziel,{html:b.innerHTML,cls:"pf-flug nn-kflug",ms:450},()=>{d.n++;ctx.speichern();warte=false;zeichne();
          if(fertig()){lpSchrei(el,"PLAN STEHT!","","#19b48f");ctx.geschafft(punkte)}});b.style.visibility="hidden"}
      else{ctx.fehler();fx.nein(b,"Noch nicht dran");agentSag(`Was kommt als ${d.n+1}. Schritt?`,"oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Klick die Karten der Reihe nach an.");return false};
  ctx.loesung=()=>{d.n=S.length;ctx.speichern();zeichne()};
}}}

/* ===== 6. Wisch-Wahl: Stapel mit eigenen Knöpfen (links = nein, rechts = ja). karten: [text, ja(bool), warum, wer] ===== */
const wischWahl=({titel,punkte=10,merke,auftrag,karten,links="nicht okay",rechts="okay",leiste="Daumen-Check",okJa="Passt!",okNein="Erkannt!",fehlJa="Das ist okay.",fehlNein="Das ist nicht okay.",art="Chat"})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste,fertigText:"Alles geprüft!",kls:"nn-wk",
  links:[`<i class="nn-dk rot">${NN_IC.runter}</i>`,links],rechts:[`<i class="nn-dk gruen">${NN_IC.hoch}</i>`,rechts],
  html:([text,,,wer])=>`${wer?`<div class="nn-wk-k">${nnKopf(wer,"froh",30)}<b>${esc(wer)}</b></div>`:""}<p>${text}</p>`,
  istRechts:k=>k[1],grund:k=>k[2],okText:w=>w?okJa:okNein,fehlText:k=>k[1]?fehlJa:fehlNein});
