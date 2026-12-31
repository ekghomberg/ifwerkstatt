/* ---------- Spiele für Station 11 „Algorithmen im Alltag“ (seit 08.12.2026) ----------
   Laptop-Stil wie Station 1–10. Spielarten: roboMaler (Programm ausführen und malen, auch mit Wiederholung „3x(R M)“),
   roboBefehle (ungenaue Befehle finden und genau machen), flussPlan (Ablaufplan mit Ja/Nein durchlaufen),
   rechenMaschine (Rechen-Algorithmus Schritt für Schritt), wennDannReaktion (Wenn-dann-Regeln blitzschnell anwenden).
   Gezeichnete Symbole werden an NN_IC angehängt (für schrittFolge, fliessband). */

const AL_P=NN_P;
Object.assign(NN_IC,{
  brot:`<svg viewBox="0 0 24 24">${AL_P("M4 10c0-4 4-6 8-6s8 2 8 6c0 1-1 2-2 2v8H6v-8c-1 0-2-1-2-2z","#f3c27a")}</svg>`,
  dose:`<svg viewBox="0 0 24 24">${AL_P("M3 10h18v9H3z","#4fc3a1")}${AL_P("M3 10l2-4h14l2 4","#8ee3c8")}</svg>`,
  messer:`<svg viewBox="0 0 24 24">${AL_P("M4 20l9-9","none","currentColor",3)}${AL_P("M13 11l6-7c1 2 0 5-3 8z","#dfe5ee")}</svg>`,
  kaese:`<svg viewBox="0 0 24 24">${AL_P("M3 17l17-9v9z","#ffd54a")}<circle cx="14" cy="14" r="1.6" fill="currentColor"/><circle cx="9" cy="15.5" r="1" fill="currentColor"/></svg>`,
  browser:`<svg viewBox="0 0 24 24">${AL_P("M3 5h18v14H3z","#fff")}${AL_P("M3 9h18","none")}<circle cx="6" cy="7" r=".9" fill="#ff6b5e"/><circle cx="9" cy="7" r=".9" fill="#ffd54a"/></svg>`,
  lupe:`<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" fill="#bfe6ff" stroke="currentColor" stroke-width="2.4"/>${AL_P("M15 15l5 5","none","currentColor",3)}</svg>`,
  tastatur:`<svg viewBox="0 0 24 24">${AL_P("M2 7h20v11H2z","#fff")}${AL_P("M5 10h1M9 10h1M13 10h1M17 10h1M7 14h10")}</svg>`,
  play:`<svg viewBox="0 0 24 24">${AL_P("M3 5h18v14H3z","#ff6b5e")}${AL_P("M10 9l5 3-5 3z","#fff")}</svg>`,
  zahnbuerste:`<svg viewBox="0 0 24 24">${AL_P("M3 20L15 8","none","currentColor",3)}${AL_P("M14 9l3-3 4 4-3 3z","#8ee3c8")}${AL_P("M16 4l1-1M19 7l1-1M21 9l1-1","none")}</svg>`,
  tropfen:`<svg viewBox="0 0 24 24">${AL_P("M12 3c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z","#6fc3ff")}</svg>`,
  kreis:`<svg viewBox="0 0 24 24">${AL_P("M20 12a8 8 0 1 1-3-6.3","none","currentColor",2.8)}${AL_P("M17 2v4h-4","none","currentColor",2.8)}</svg>`,
  weiche:`<svg viewBox="0 0 24 24">${AL_P("M4 12h6l4-6h6M10 12l4 6h6","none","currentColor",2.6)}${AL_P("M18 4l2 2-2 2M18 16l2 2-2 2","none","currentColor",2.4)}</svg>`,
  kette:`<svg viewBox="0 0 24 24">${AL_P("M3 12h16","none","currentColor",2.6)}${AL_P("M16 8l4 4-4 4","none","currentColor",2.6)}<circle cx="5" cy="12" r="2" fill="#ffd54a" stroke="currentColor" stroke-width="2"/><circle cx="11" cy="12" r="2" fill="#ffd54a" stroke="currentColor" stroke-width="2"/></svg>`,
  tablet:`<svg viewBox="0 0 24 24">${AL_P("M5 3h14v18H5z","#bfe6ff")}<circle cx="12" cy="18" r="1" fill="currentColor"/></svg>`,
  gamepad:`<svg viewBox="0 0 24 24">${AL_P("M6 8h12a4 4 0 0 1 4 4l-1 5a2 2 0 0 1-3.5 1L15 15H9l-2.5 3A2 2 0 0 1 3 17l-1-5a4 4 0 0 1 4-4z","#b9a6ff")}${AL_P("M7 11v3M5.5 12.5h3","none")}<circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/></svg>`,
  schluessel:`<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4" fill="#ffd54a" stroke="currentColor" stroke-width="2.4"/>${AL_P("M12 12h9M18 12v3M21 12v2","none","currentColor",2.4)}</svg>`,
  pfanne:`<svg viewBox="0 0 24 24">${AL_P("M3 12h13a0 0 0 0 1 0 0 6 4 0 0 1-13 0z","#6b7090")}${AL_P("M16 12h6","none","currentColor",3)}</svg>`,
  ei:`<svg viewBox="0 0 24 24">${AL_P("M12 3c4 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2-10 6-10z","#fff7e6")}</svg>`,
  spuelen:`<svg viewBox="0 0 24 24">${AL_P("M5 9h14l-2 11H7z","#bfe6ff")}${AL_P("M9 4c0 1.5 1 2 1 3M14 3c0 1.5 1 2 1 3","none")}</svg>`,
  login:`<svg viewBox="0 0 24 24">${AL_P("M14 4h5v16h-5","none")}${AL_P("M3 12h11M10 8l4 4-4 4","none","currentColor",2.6)}</svg>`,
  zettel:`<svg viewBox="0 0 24 24">${AL_P("M5 3h11l3 3v15H5z","#fffbe6")}${AL_P("M8 9h8M8 13h8M8 17h5")}</svg>`,
  warten:`<svg viewBox="0 0 24 24">${AL_P("M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9","#fff3c4")}</svg>`,
});

/* gezeichneter Roboter (froh | denkt | jubelt) */
function alRobo(stimmung="froh",gr=110){const aug=stimmung==="denkt"?`<path d="M38 50h10M72 50h10" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/>`
  :stimmung==="jubelt"?`<path d="M37 53q6-8 12 0M71 53q6-8 12 0" fill="none" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/>`
  :`<circle cx="43" cy="50" r="7" fill="#1f2340"/><circle cx="77" cy="50" r="7" fill="#1f2340"/><circle cx="45" cy="47" r="2.4" fill="#fff"/><circle cx="79" cy="47" r="2.4" fill="#fff"/>`;
  const mund=stimmung==="denkt"?`<path d="M50 72q5-4 10 0t10 0" fill="none" stroke="#1f2340" stroke-width="4" stroke-linecap="round"/>`
  :`<path d="M48 68q12 ${stimmung==="jubelt"?14:9} 24 0" fill="${stimmung==="jubelt"?"#ff6b5e":"none"}" stroke="#1f2340" stroke-width="4" stroke-linecap="round"/>`;
  return`<svg class="al-robo ${stimmung}" viewBox="0 0 120 150" width="${gr}" height="${gr*1.25}">
    <line x1="60" y1="6" x2="60" y2="22" stroke="#1f2340" stroke-width="4"/><circle cx="60" cy="8" r="6" fill="#ff6b5e" stroke="#1f2340" stroke-width="3" class="al-antenne"/>
    <rect x="18" y="22" width="84" height="66" rx="20" fill="#9fd8ff" stroke="#1f2340" stroke-width="4"/>
    <rect x="8" y="44" width="10" height="20" rx="4" fill="#7a5af5" stroke="#1f2340" stroke-width="3"/><rect x="102" y="44" width="10" height="20" rx="4" fill="#7a5af5" stroke="#1f2340" stroke-width="3"/>
    ${aug}${mund}
    <rect x="30" y="94" width="60" height="44" rx="12" fill="#ffd54a" stroke="#1f2340" stroke-width="4"/><circle cx="60" cy="112" r="7" fill="#19b48f" stroke="#1f2340" stroke-width="3"/>
    <path d="M30 104l-14 ${stimmung==="jubelt"?-22:12}M90 104l14 ${stimmung==="jubelt"?-22:12}" stroke="#1f2340" stroke-width="6" stroke-linecap="round"/></svg>`}

/* Befehls-Symbole für Roboter-Programme */
const AL_BEF={R:`<svg viewBox="0 0 24 24">${AL_P("M4 12h14M13 6l6 6-6 6","none","currentColor",3.2)}</svg>`,L:`<svg viewBox="0 0 24 24">${AL_P("M20 12H6M11 6l-6 6 6 6","none","currentColor",3.2)}</svg>`,
  U:`<svg viewBox="0 0 24 24">${AL_P("M12 20V6M6 11l6-6 6 6","none","currentColor",3.2)}</svg>`,D:`<svg viewBox="0 0 24 24">${AL_P("M12 4v14M6 13l6 6 6-6","none","currentColor",3.2)}</svg>`,
  M:`<svg viewBox="0 0 24 24">${AL_P("M14 3l7 7-8 8-7-7z","#ff6b5e")}${AL_P("M6 11l-3 7 3 3 7-3","#ffd54a")}</svg>`};
const alChip=(b,k)=>`<button class="al-chip b${b}" data-k="${k}">${AL_BEF[b]}</button>`;

/* ===== 1. roboMaler: Programm lesen, Felder anmalen, Roboter prüft ===== */
function roboMaler({titel,punkte=15,merke,auftrag,w=6,h=6,programm,start=[0,0],art="Roboter"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const bef=malFlach(programm),soll=Array(w*h).fill(0),weg=[];let x=start[0],y=start[1];weg.push([x,y]);
  bef.forEach(b=>{if(b==="R")x++;if(b==="L")x--;if(b==="U")y--;if(b==="D")y++;if(b==="M")soll[y*w+x]=1;weg.push([x,y,b])});
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.bild||d.bild.length!==w*h)d.bild=Array(w*h).fill(0);d.hak=d.hak||[];
  let aus=false,sperr=false,sicher=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>!!d.ok;
  let k=0;const chips=malTeile(programm).map(t=>typeof t==="string"?alChip(t,k++):`<span class="al-loop"><b>${t.w}×</b>${t.k.map(b=>alChip(b,k++)).join("")}</span>`).join("");
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld al-rm"><div class="al-prog"><div class="al-prog-k">${nnIc("kreis")}<b>Programm</b><small>Tipp: Klick erledigte Befehle ab!</small></div><div class="al-chips${bef.length>30?" viele":""}">${chips}</div>
        <div class="al-legende"><span>${AL_BEF.R}<small>gehen</small></span><span>${AL_BEF.M}<small>Feld anmalen</small></span></div>
        ${fertig()?"":`<div class="al-knoepfe"><button class="btn ghost" id="alw">Alles löschen</button><button class="btn" id="alp">Fertig – prüfen</button></div>`}</div>
      <div class="al-netz-w"><div class="al-netz" style="--w:${w};--h:${h}">${d.bild.map((v,i)=>`<button class="al-z${v?" an":""}${i===start[1]*w+start[0]?" start":""}" data-i="${i}"></button>`).join("")}<div class="al-figur" id="alf">${alRobo("froh",40)}</div></div></div></div>`,{leiste:"Roboter-Maler"});
    const F=el.querySelector("#alf"),N=el.querySelector(".al-netz");
    const setz=(px,py)=>{F.style.left=`calc(${px} * 100% / ${w})`;F.style.top=`calc(${py} * 100% / ${h})`};setz(start[0],start[1]);
    el.querySelectorAll(".al-chip").forEach(c=>{if(d.hak.includes(+c.dataset.k))c.classList.add("hak");c.onclick=()=>{const i=+c.dataset.k;c.classList.toggle("hak");d.hak=c.classList.contains("hak")?[...d.hak,i]:d.hak.filter(z=>z!==i);ctx.speichern()}});
    if(fertig()){N.querySelectorAll(".al-z").forEach((z,i)=>z.classList.toggle("an",!!soll[i]));setz(...weg[weg.length-1]);tfFertig(el,"Programm genau ausgeführt!");return}
    const fx=lpFx(el);
    N.querySelectorAll(".al-z").forEach(z=>z.onclick=()=>{if(sperr)return;const i=+z.dataset.i;d.bild[i]=d.bild[i]?0:1;z.classList.toggle("an",!!d.bild[i]);N.querySelectorAll(".fehlt,.zuviel").forEach(q=>q.classList.remove("fehlt","zuviel"));ctx.speichern()});
    const W=el.querySelector("#alw");W.onclick=()=>{if(!sicher){sicher=true;W.textContent="Wirklich?";setTimeout(()=>{sicher=false;if(W.isConnected)W.textContent="Alles löschen"},2500);return}
      d.bild=Array(w*h).fill(0);d.hak=[];ctx.speichern();zeichne()};
    el.querySelector("#alp").onclick=()=>pruef(true)};
  const pruef=(anim)=>{if(sperr||fertig())return fertig();const fs=soll.map((v,i)=>d.bild[i]!==v?i:-1).filter(i=>i>=0);
    if(d.bild.every(v=>!v)){meldung(el,false,"Mal zuerst die Felder an, die der Roboter malt.");return false}
    if(fs.length){ctx.fehler();fs.forEach(i=>el.querySelector(`.al-z[data-i="${i}"]`).classList.add(soll[i]?"fehlt":"zuviel"));
      lpFx(el).nein(el.querySelector("#alp"),`${fs.length} ${fs.length===1?"Feld stimmt":"Felder stimmen"} nicht`);
      agentSag("Rot = zu viel angemalt, gestrichelt = fehlt. Geh das Programm nochmal mit dem Finger durch!","oops");return false}
    if(!anim){d.ok=true;ctx.speichern();zeichne();ctx.geschafft(punkte);return true}
    /* Wow: Roboter fährt das Programm ab */
    sperr=true;const F=el.querySelector("#alf"),N=el.querySelector(".al-netz"),ms=Math.max(110,Math.min(260,5200/weg.length));
    N.querySelectorAll(".al-z").forEach(z=>z.classList.add("probe"));let s=1;F.classList.add("faehrt");
    const schritt=()=>{if(aus)return;if(s>=weg.length){F.classList.remove("faehrt");lpSchrei(el,"PERFEKT!","Der Roboter malt genau dein Bild.","#19b48f");
        setTimeout(()=>{if(aus)return;d.ok=true;ctx.speichern();sperr=false;zeichne();ctx.geschafft(punkte)},1100);return}
      const [px,py,b]=weg[s];F.style.left=`calc(${px} * 100% / ${w})`;F.style.top=`calc(${py} * 100% / ${h})`;
      if(b==="M"){const z=N.querySelector(`.al-z[data-i="${py*w+px}"]`);z.classList.add("gemalt");}
      s++;setTimeout(schritt,ms)};setTimeout(schritt,250);return true};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>pruef(false);
  ctx.loesung=()=>{d.bild=soll.slice();d.ok=true;ctx.speichern();zeichne()};
}}}

/* ===== 2. roboBefehle: Ungenaue Befehle finden und genau machen ===== */
function roboBefehle({titel,punkte=15,merke,auftrag,kopf="Anleitung für den Roboter",zeilen:Z,art="Roboter"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];d.mix=d.mix||{};let offen=-1,sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const vage=Z.map((z,i)=>Array.isArray(z)?i:-1).filter(i=>i>=0),fertig=()=>vage.every(i=>d.ok.includes(i));
  vage.forEach(i=>{if(!d.mix[i]){d.mix[i]=lpMisch([1,2,3]);}});
  const text=i=>Array.isArray(Z[i])?(d.ok.includes(i)?Z[i][1]:Z[i][0]):Z[i];
  const zeichne=(stimmung="froh",sag="")=>{
    el.innerHTML=laptop(`<div class="kb-feld al-rb"><div class="al-rb-l">${sag?`<div class="al-blase">${sag}</div>`:`<div class="al-blase">${fertig()?"Jetzt verstehe ich alles!":"Ich mache <b>genau</b>, was da steht. Was ist mir zu ungenau?"}</div>`}${alRobo(stimmung,offen>=0?80:120)}
        ${offen>=0?`<div class="al-wahl"><small>Was ist genau genug?</small>${d.mix[offen].map(k=>`<button class="al-opt" data-k="${k}">${Z[offen][k]}</button>`).join("")}</div>`:`<div class="al-zaehler"><b>${d.ok.length}</b> von ${vage.length} ungenauen Befehlen repariert</div>`}</div>
      <div class="al-zettel"><div class="al-zettel-k">${nnIc("zettel")}<b>${esc(kopf)}</b></div><ol>${Z.map((z,i)=>`<li class="${d.ok.includes(i)?"genau":""}${offen===i?" offen":""}" data-i="${i}"><i>${i+1}</i><span>${text(i)}</span>${d.ok.includes(i)?`<em>genau</em>`:""}</li>`).join("")}</ol></div></div>`,{leiste:"Roboter-Anleitung",fort:[d.ok.length,vage.length]});
    if(fertig()){tfFertig(el,"Alles genau!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".al-zettel li[data-i]").forEach(li=>li.onclick=()=>{if(sperr)return;const i=+li.dataset.i;if(d.ok.includes(i))return;
      if(Array.isArray(Z[i])){offen=i;zeichne("denkt",`Hä? ${Z[i][4]||"Das ist mir zu ungenau!"}`)}
      else{ctx.fehler();fx.nein(li,"Der ist schon genau");agentSag("Diesen Befehl versteht der Roboter. Such Wörter wie „etwas“, „irgendwie“, „ein bisschen“.","oops")}});
    el.querySelectorAll(".al-opt").forEach(b=>b.onclick=e=>{e.stopPropagation();if(sperr)return;const k=+b.dataset.k,i=offen;
      if(k===1){sperr=true;d.ok.push(i);offen=-1;ctx.speichern();b.classList.add("ok");
        setTimeout(()=>{if(aus)return;sperr=false;zeichne("jubelt","Verstanden! Das kann ich machen.");if(fertig()){lpSchrei(el,"ALLES GENAU!","Der Roboter legt los!","#19b48f");ctx.geschafft(punkte)}},500)}
      else{ctx.fehler();fx.nein(b,"Immer noch ungenau");agentSag("Genau heißt: mit Zahl oder ganz klarer Angabe.","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Repariere alle ungenauen Befehle.");return false};
  ctx.loesung=()=>{d.ok=vage.slice();offen=-1;ctx.speichern();zeichne("jubelt")};
}}}

/* ===== 3. flussPlan: Ablaufplan mit Ja/Nein-Fragen. fragen:[{f,ja,nein}] – ja/nein ist "weiter" oder ein Ende-Text.
   faelle:[{wer,t,a:[true,false,…]}] – a = Antworten auf die Fragen, die der Fall durchläuft. ===== */
function flussPlan({titel,punkte=15,merke,auftrag,name="Ablaufplan",fragen:Q,faelle:F_,art="Ablaufplan"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const faelle=weniger(F_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.c=d.c||0;d.s=d.s||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.c>=faelle.length;
  const endeVon=(q,ja)=>{const z=ja?Q[q].ja:Q[q].nein;return z==="weiter"?null:z};
  const zeichne=(endeAn=null)=>{const fall=faelle[Math.min(d.c,faelle.length-1)];
    const zeile=(q,i)=>{const ja=Q[i].ja,nein=Q[i].nein,letzt=i===Q.length-1;
      const seitL=ja!=="weiter"?"Ja":"Nein",seitT=ja!=="weiter"?ja:nein,untenL=letzt?(ja!=="weiter"?"Nein":"Ja"):(ja==="weiter"?"Ja":"Nein"),untenT=letzt?(ja!=="weiter"?nein:ja):null;
      const jetzt=!fertig()&&endeAn==null&&i===d.s;
      return`<div class="al-fz${jetzt?" jetzt":""}${i<d.s?" durch":""}"><div class="al-raute"><span>${q.f}</span></div>
        <div class="al-seite"><span class="al-pfeil r"><em>${seitL}</em></span><div class="al-ende${endeAn===`${i}s`?" an":""}">${seitT}</div></div>
        ${jetzt?`<div class="al-jn"><button class="btn al-ja" data-a="1">Ja</button><button class="btn al-nein" data-a="0">Nein</button></div>`:""}</div>
        ${letzt?`<div class="al-fz-u"><span class="al-pfeil d"><em>${untenL}</em></span><div class="al-ende${endeAn===`${i}u`?" an":""}">${untenT}</div></div>`:`<div class="al-fz-u"><span class="al-pfeil d"><em>${untenL}</em></span></div>`}`};
    el.innerHTML=laptop(`<div class="kb-feld al-fp"><div class="al-plan" style="--n:${Q.length}"><div class="al-start">Start</div>${Q.map(zeile).join("")}</div>
      <div class="al-fall">${fertig()?"":`<small>Fall ${d.c+1} von ${faelle.length}</small>${nnKopf(fall.wer,"froh",64)}<b>${esc(fall.wer)}</b><p>${fall.t}</p><div class="al-fall-tipp">Geh den Plan von oben durch: Klick bei jeder Frage <b>Ja</b> oder <b>Nein</b>.</div>`}</div></div>`,{leiste:name,fort:[d.c,faelle.length]});
    if(fertig()){tfFertig(el,"Ablaufplan gemeistert!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".al-jn button").forEach(b=>b.onclick=()=>{if(sperr||endeAn!=null)return;const a=b.dataset.a==="1",soll=fall.a[d.s];
      if(a!==soll){ctx.fehler();fx.nein(b,"Lies den Fall nochmal");agentSag(`Schau genau in den Fall: ${Q[d.s].f}`,"oops");return}
      const e=endeVon(d.s,a);
      if(e==null){d.s++;ctx.speichern();zeichne();return}
      sperr=true;const letzt=d.s===Q.length-1,seite=letzt?(Q[d.s].ja!=="weiter"?a:!a):true;
      zeichne(`${d.s}${seite?"s":"u"}`);const ende=el.querySelector(".al-ende.an");const m=fx.rel(ende);lpFunken(el,m.x,m.y,10);fx.pop(m.x,m.y-40,"Richtig!","#0f7a5f");
      setTimeout(()=>{if(aus)return;d.c++;d.s=0;sperr=false;ctx.speichern();
        if(fertig()){zeichne();lpSchrei(el,"PLAN-PROFI!","Alle Fälle gelöst","#19b48f");ctx.geschafft(punkte)}else zeichne()},1500)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Geh alle Fälle durch den Plan.");return false};
  ctx.loesung=()=>{d.c=faelle.length;ctx.speichern();zeichne()};
}}}

/* ===== 4. rechenMaschine: Rechen-Algorithmus Schritt für Schritt. schritte:[[Text,"*2"|"+4"|"-3"|"/2"|"-s"]] ===== */
function rechenMaschine({titel,punkte=10,merke,auftrag,start,schritte:S,zauber=true,art="Algorithmus"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const op=(v,o,s)=>{const n=o.slice(1)==="s"?s:+o.slice(1);return o[0]==="+"?v+n:o[0]==="-"?v-n:o[0]==="*"?v*n:v/n};
  const lauf=s=>{const r=[s];S.forEach(([t,o])=>r.push(op(r[r.length-1],o,s)));return r};
  const R=lauf(start),d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;let aus=false,los=null;ctx.beimVerlassen(()=>{aus=true;los&&los()});
  const fertig=()=>!!d.ok,immer=zauber&&[3,8,11].every(z=>lauf(z).at(-1)===R.at(-1));
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld al-rm2"><div class="al-band">
        <div class="al-st start"><small>Start</small><b class="al-kugel">${start}</b></div>
        ${S.map(([t],i)=>`<div class="al-st${i<d.n?" fertig":i===d.n&&!fertig()?" jetzt":""}"><span class="al-zahnrad">${AL_ZAHN}</span><small>${i+1}. ${t}</small><b class="al-kugel">${i<d.n?R[i+1]:"?"}</b></div>`).join("")}</div>
      ${fertig()||d.n>=S.length?`<div class="al-zauber" id="alz"></div>`:`<div class="al-ein"><div class="al-frage">${S[d.n][0]}: <b>${R[d.n]}</b> → <span class="al-anz" id="ala">?</span></div>${bnPad()}</div>`}</div>`,{leiste:"Rechen-Maschine",fort:[d.n,S.length]});
    if(fertig()){tfFertig(el,`Ergebnis: ${R.at(-1)}`);return}if(d.n>=S.length)return;
    const fx=lpFx(el);
    los=bnPadBinden(el,"#ala",(v,leer)=>{if(v===R[d.n+1]){d.n++;ctx.speichern();
        if(d.n>=S.length){los();los=null;zeichne();el.querySelectorAll(".al-st").forEach(s=>s.classList.remove("jetzt"));ende()}
        else{los();los=null;zeichne();const k=el.querySelectorAll(".al-st")[d.n].querySelector(".al-kugel");const m=fx.rel(k);lpFunken(el,m.x,m.y,6)}}
      else{ctx.fehler();leer();fx.nein(el.querySelector(".al-frage"),"Nochmal rechnen");agentSag(`Rechne in Ruhe: ${R[d.n]} – ${S[d.n][0]}.`,"oops")}},4)};
  const ende=()=>{const Z=el.querySelector(".kb-feld");
    if(!immer){d.ok=true;ctx.speichern();lpSchrei(el,"RICHTIG!",`Ergebnis: ${R.at(-1)}`,"#19b48f");ctx.geschafft(punkte);setTimeout(()=>{if(!aus)zeichne()},1200);return}
    /* Wow: Die Maschine probiert andere Startzahlen – es kommt immer dasselbe heraus */
    const probe=[7,12,25].filter(z=>z!==start).slice(0,2);let k=0;
    const p=()=>{if(aus)return;if(k>=probe.length){d.ok=true;ctx.speichern();lpSchrei(el,`IMMER ${R.at(-1)}!`,"Egal welche Startzahl – ein guter Algorithmus klappt immer.","#7a5af5");ctx.geschafft(punkte);setTimeout(()=>{if(!aus)zeichne()},1800);return}
      const r=lauf(probe[k]);const st=el.querySelectorAll(".al-st");st.forEach(s=>s.classList.remove("fertig"));st[0].querySelector(".al-kugel").textContent=r[0];st.forEach((s,i)=>{if(i)s.querySelector(".al-kugel").textContent="?"});
      lpSchrei(el,`Probe mit ${r[0]}`,"",["#f2643b","#2f6fd6"][k],true);
      r.slice(1).forEach((v,i)=>setTimeout(()=>{if(aus)return;st[i+1].classList.add("fertig");st[i+1].querySelector(".al-kugel").textContent=v},700+i*380));
      k++;setTimeout(p,1100+r.length*380+600)};
    setTimeout(p,500)};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Rechne alle Schritte der Maschine.");return false};
  ctx.loesung=()=>{d.n=S.length;d.ok=true;ctx.speichern();los&&los();los=null;zeichne()};
}}}
const AL_ZAHN=`<svg viewBox="0 0 40 40"><path d="M17 2h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" fill="#b9a6ff" stroke="#1f2340" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="20" r="6" fill="#fff" stroke="#1f2340" stroke-width="2.4"/></svg>`;

/* ===== 5. wennDannReaktion: Signal erscheint – nach der Regel blitzschnell reagieren ===== */
const WD_SIG={
  rot:`<svg viewBox="0 0 60 130"><rect x="6" y="4" width="48" height="122" rx="14" fill="#2b2f4a" stroke="#1f2340" stroke-width="4"/><circle cx="30" cy="30" r="15" fill="#ff4b3e"/><circle cx="30" cy="65" r="15" fill="#5a4a2a"/><circle cx="30" cy="100" r="15" fill="#20483a"/></svg>`,
  gelb:`<svg viewBox="0 0 60 130"><rect x="6" y="4" width="48" height="122" rx="14" fill="#2b2f4a" stroke="#1f2340" stroke-width="4"/><circle cx="30" cy="30" r="15" fill="#5a2a2a"/><circle cx="30" cy="65" r="15" fill="#ffc21a"/><circle cx="30" cy="100" r="15" fill="#20483a"/></svg>`,
  gruen:`<svg viewBox="0 0 60 130"><rect x="6" y="4" width="48" height="122" rx="14" fill="#2b2f4a" stroke="#1f2340" stroke-width="4"/><circle cx="30" cy="30" r="15" fill="#5a2a2a"/><circle cx="30" cy="65" r="15" fill="#5a4a2a"/><circle cx="30" cy="100" r="15" fill="#2fd27a"/></svg>`,
  sonne:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#ffd54a" stroke="#1f2340" stroke-width="4"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${50+32*Math.cos(a*Math.PI/180)}" y1="${50+32*Math.sin(a*Math.PI/180)}" x2="${50+44*Math.cos(a*Math.PI/180)}" y2="${50+44*Math.sin(a*Math.PI/180)}" stroke="#f2a20c" stroke-width="6" stroke-linecap="round"/>`).join("")}</svg>`,
  regen:`<svg viewBox="0 0 100 100"><path d="M24 56a16 16 0 0 1 4-31 22 22 0 0 1 42 4 14 14 0 0 1 4 27z" fill="#cfd8ea" stroke="#1f2340" stroke-width="4"/>${[30,48,66].map(x=>`<path d="M${x} 68l-5 14" stroke="#2f6fd6" stroke-width="6" stroke-linecap="round"/>`).join("")}</svg>`,
  schnee:`<svg viewBox="0 0 100 100"><path d="M24 56a16 16 0 0 1 4-31 22 22 0 0 1 42 4 14 14 0 0 1 4 27z" fill="#eef3fb" stroke="#1f2340" stroke-width="4"/>${[[30,74],[50,84],[70,74]].map(([x,y])=>`<g stroke="#6fc3ff" stroke-width="4" stroke-linecap="round"><line x1="${x-7}" y1="${y}" x2="${x+7}" y2="${y}"/><line x1="${x}" y1="${y-7}" x2="${x}" y2="${y+7}"/></g>`).join("")}</svg>`,
  gewitter:`<svg viewBox="0 0 100 100"><path d="M24 56a16 16 0 0 1 4-31 22 22 0 0 1 42 4 14 14 0 0 1 4 27z" fill="#8a91ad" stroke="#1f2340" stroke-width="4"/><path d="M52 58l-12 18h12l-6 18 18-24H52l6-12z" fill="#ffd54a" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/></svg>`,
  klingel:`<svg viewBox="0 0 100 100"><path d="M30 66V46a20 20 0 0 1 40 0v20l8 8H22z" fill="#ffd54a" stroke="#1f2340" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="82" r="7" fill="#f2a20c" stroke="#1f2340" stroke-width="3"/><path d="M14 40q-4 12 2 24M86 40q4 12-2 24" fill="none" stroke="#f2643b" stroke-width="5" stroke-linecap="round"/></svg>`,
  akku:`<svg viewBox="0 0 100 100"><rect x="18" y="32" width="58" height="36" rx="7" fill="#fff" stroke="#1f2340" stroke-width="4"/><rect x="78" y="42" width="7" height="16" rx="2" fill="#1f2340"/><rect x="24" y="38" width="10" height="24" rx="3" fill="#ff4b3e"/></svg>`,
  stern:`<svg viewBox="0 0 100 100"><path d="M50 10l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#ffd54a" stroke="#1f2340" stroke-width="4" stroke-linejoin="round"/></svg>`,
};
const WD_SIGNAME={rot:"Ampel rot",gelb:"Ampel gelb",gruen:"Ampel grün",sonne:"Sonne",regen:"Regen",schnee:"Schnee",gewitter:"Gewitter",klingel:"Es klingelt",akku:"Akku fast leer",stern:"Level geschafft"};
function wennDannReaktion({titel,punkte=15,merke,auftrag,regeln:RG,runden:N0=12,zeit:Z0=2600,art="Wenn-dann"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),N=L?Math.ceil(N0*.7):N0,Z=L?Z0*1.4:Z0,d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;d.f=d.f||0;
  const akt=[...new Set(RG.map(r=>r[1]))];let aus=false,tim=0,live=false,soll=null,t0=0,raf=0,letztSig=null,combo=0;
  ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim);cancelAnimationFrame(raf);document.removeEventListener("keydown",tast)});
  const fertig=()=>d.n>=N;
  el.innerHTML=laptop(`<div class="kb-feld al-wd"><div class="al-regeln"><b class="al-regeln-k">${nnIc("weiche")}Die Regeln</b>${RG.map(([s,a])=>`<div class="al-regel"><em>WENN</em><span class="al-mini">${WD_SIG[s]}</span><small>${WD_SIGNAME[s]}</small><em>DANN</em><b>${a}</b></div>`).join("")}</div>
    <div class="al-buehne"><div class="al-zahl"><b id="wdn">${d.n}</b> / ${N}</div><div class="al-sig" id="wds"></div><div class="al-zeit"><i id="wdz"></i></div>
      <div class="al-akt">${akt.map((a,i)=>`<button class="al-ab" data-a="${esc(a)}"><kbd>${i+1}</kbd>${a}</button>`).join("")}</div></div></div>`,{leiste:"Wenn-dann-Reaktion",fort:[d.n,N]});
  const fx=lpFx(el),S=el.querySelector("#wds"),ZB=el.querySelector("#wdz"),knoepfe=[...el.querySelectorAll(".al-ab")];
  if(fertig()){tfFertig(el,"Regeln im Griff!");ctx.fertig=()=>true;ctx.pruefer=()=>{ctx.geschafft(tfStreng(punkte,d.f));return true};ctx.loesung=()=>{};return}
  const zeitJetzt=()=>Math.max(Z*.6,Z*Math.pow(.95,d.n));
  const neu=()=>{if(aus)return;if(fertig()){live=false;S.innerHTML="";lpSchrei(el,"REGEL-PROFI!",`${N-Math.min(N,d.f)} von ${N} ohne Fehler`,"#19b48f");setTimeout(()=>{if(aus)return;tfFertig(el,"Regeln im Griff!");ctx.geschafft(tfStreng(punkte,d.f))},1300);return}
    let r;do{r=RG[Math.floor(Math.random()*RG.length)]}while(RG.length>1&&r[0]===letztSig&&Math.random()<.7);letztSig=r[0];soll=r[1];
    S.innerHTML=`<div class="al-sig-in">${WD_SIG[r[0]]}<small>${WD_SIGNAME[r[0]]}</small></div>`;live=true;t0=performance.now();const zt=zeitJetzt();
    const lauf=()=>{if(aus||!live)return;const p=(performance.now()-t0)/zt;ZB.style.width=Math.max(0,100-p*100)+"%";ZB.classList.toggle("knapp",p>.66);
      if(p>=1){live=false;d.f++;d.n++;combo=0;ctx.speichern();zahl();fx.nein(S,"Zu langsam!");agentSag("Schneller! Schau auf die Regel links.","oops");tim=setTimeout(neu,900);return}raf=requestAnimationFrame(lauf)};raf=requestAnimationFrame(lauf)};
  const zahl=()=>{el.querySelector("#wdn").textContent=d.n;const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.n,N)};
  const wahl=a=>{if(!live)return;live=false;cancelAnimationFrame(raf);const b=knoepfe.find(k=>k.dataset.a===a);
    if(a===soll){d.n++;combo++;ctx.speichern();zahl();b.classList.remove("ok");void b.offsetWidth;b.classList.add("ok");const m=fx.rel(b);lpFunken(el,m.x,m.y-20,8);
      if(combo===5||combo===10)lpSchrei(el,`${combo}er-SERIE!`,"","#f2a20c",true);else fx.pop(m.x,m.y-50,lpZuf(["Richtig!","Genau!","Zack!"]),"#0f7a5f")}
    else{d.f++;d.n++;combo=0;ctx.speichern();zahl();fx.nein(b,`Regel: ${soll}`);agentSag("Lies die Regel: WENN … DANN …","oops")}
    tim=setTimeout(neu,700)};
  knoepfe.forEach(b=>b.onclick=()=>wahl(b.dataset.a));
  const tast=e=>{const i=+e.key-1;if(i>=0&&i<akt.length){e.preventDefault();wahl(akt[i])}};document.addEventListener("keydown",tast);
  lpLos(el,neu,()=>aus);
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStreng(punkte,d.f));return true}meldung(el,false,"Spiel alle Runden.");return false};
  ctx.loesung=()=>{d.n=N;d.f=0;live=false;ctx.speichern();S.innerHTML="";tfFertig(el,"Regeln im Griff!")};
}}}
