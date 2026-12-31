/* ---------- Spiele für Station 8 „Pixel-Werkstatt“ (seit 08.12.2026) ----------
   Laptop-Stil wie Station 1–7. Malen über pixelRaster (app.js). Spielarten:
   pxZoom (Lupe bis zum Pixel), pxMalen (abmalen | code | farbcode | kurz | gedaechtnis), pxCodieren, pxKurzSchreiben,
   pxNono (Pixel-Rätsel), pxZauber (Prüfbit-Trick), rgbLabor (Lichtfarben mischen), pxStudio (eigenes Bild). */

const PX_SW=["#FFFFFF","#1B1B1F"];
const PX_FARBE={Weiß:"#FFFFFF",Schwarz:"#1B1B1F",Rot:"#E5383B",Grün:"#2DA44E",Gelb:"#F5C518",Blau:"#2F6FDE",Braun:"#8B5A2B",Rosa:"#F28CB8",Orange:"#F08A24",Lila:"#8E5BD6"};
const PX_BILD={
  alien:["00100100","00011000","00111100","01011010","11111111","10111101","10100101","00100100"],
  katze:["10000001","11000011","11111111","10111101","11111111","11100111","01111110","00111100"],
  herz:["00000000","01100110","11111111","11111111","01111110","00111100","00011000","00000000"],
  haus:["00011000","00111100","01111110","11111111","01000010","01011010","01011010","01111110"],
  boot:["00010000","00011000","00011100","00011110","00010000","11111111","01111110","00111100"],
  fisch:["00000000","00111001","01111111","11011111","11111111","01111111","00111001","00000000"],
  rakete:["00011000","00111100","00111100","00100100","00111100","01111110","11011011","10000001"],
  krone:["00000000","10011001","11011011","11111111","11111111","01111110","01111110","00000000"],
  geist:["00111100","01111110","11011011","11011011","11111111","11111111","11111111","10100101"],
  tanne:["00011000","00111100","01111110","00111100","01111110","11111111","00011000","00011000"],
  pilz:["00111100","01111110","11111111","00011000","00011000","00111100"],
  pokal:["11111111","11111111","01111110","00111100","00011000","00011000","00111100","01111110"],
  herz5:["01010","11111","11111","01110","00100"],
  baum7:["0001000","0011100","0111110","0011100","0111110","1111111","0001000"],
  pfeil:["00011000","00111100","01111110","11111111","00011000","00011000","00011000","00011000"],
  apfel:["00003200","00003000","01111110","11111111","11111111","11111111","01111110","00111100"],
  sonne:["00111100","01111110","01111110","00111100","00000000","22222222","22222222","22222222"],
  erdbeere:["00022000","00222200","01111110","11311311","11111111","01131110","00111100","00011000"],
  pilzrot:["00111100","01131310","11111111","13111131","00022000","00022000","00222200","00000000"],
  regenbogen:["00111100","01222210","12333321","23444432","34500543","45000054","50000005","00000000"],
};
const PX_NAME={alien:"ein Alien",katze:"eine Katze",herz:"ein Herz",haus:"ein Haus",boot:"ein Segelboot",fisch:"ein Fisch",rakete:"eine Rakete",krone:"eine Krone",geist:"ein Gespenst",
  tanne:"ein Tannenbaum",pilz:"ein Pilz",pokal:"ein Pokal",herz5:"ein Herz",baum7:"ein Baum",pfeil:"ein Pfeil",apfel:"ein Apfel",sonne:"eine Sonne am Meer",erdbeere:"eine Erdbeere",pilzrot:"ein Fliegenpilz",regenbogen:"ein Regenbogen"};
const PX_KEY={apfel:["Rot","Grün","Braun"],sonne:["Gelb","Blau"],erdbeere:["Rot","Grün","Gelb"],pilzrot:["Rot","Braun","Gelb"],regenbogen:["Rot","Orange","Gelb","Grün","Blau"]};
const pxZahlen=roh=>roh.join("").split("").map(Number);
const pxPal=name=>PX_KEY[name]?["#FFFFFF",...PX_KEY[name].map(n=>PX_FARBE[n])]:PX_SW;
const pxLaeufe=z=>{const r=[];for(const c of z){if(r.length&&r[r.length-1].c===c)r[r.length-1].n++;else r.push({c,n:1})}return r};
const pxQ=(c,pal)=>`<i class="pxq" style="--c:${pal[+c]}"></i>`;

/* ===== 1. Lupe: Ein Bild immer näher heranholen, bis man die Kästchen sieht ===== */
const PX_EIS={pal:["#bfe6ff","#ff8fab","#e5a15a","#a0622d","#ffffff","#e5383b"],roh:[
  "0000000550000000","0000000550000000","0000011111100000","0000111111110000","0001114111111000","0001111111411000","0011141111111100","0011111111111100",
  "0022222222222200","0002232322322000","0000223222320000","0000022232200000","0000002322000000","0000000220000000","0000000220000000","0000000000000000"]};
function pxZoom({titel,punkte=10,merke,auftrag,art="Pixel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.z=d.z||0;const ZOOM=[1,1.8,3.2,5];
  const werte=PX_EIS.roh.join("").split("").map(Number);
  const zeichne=()=>{const z=d.z,fertig=z>=4;
    el.innerHTML=laptop(`<div class="kb-feld pxz"><div class="pxz-fenster"><div class="pxz-bild${z>=3?" gitter":""}" style="transform:scale(${ZOOM[Math.min(z,3)]})">${werte.map(x=>`<i style="background:${PX_EIS.pal[x]}"></i>`).join("")}</div>
        <div class="pxz-lupe">${z<3?`<span>${["Ein Eis!","Näher …","Noch näher …"][z]}</span>`:"<span>Kästchen!</span>"}</div></div>
      <div class="pxz-r">${z<3?`<p class="pxz-t">Hol das Bild <b>näher heran</b>. Was siehst du?</p><button class="btn pxz-knopf" id="pzz">${NN_IC.auge} Näher ran (${z+1}/3)</button>`
        :fertig?`<div class="pxz-merk"><b>Pixel</b><span>Jedes Bild besteht aus winzigen Kästchen. Ein Kästchen heißt <b>Pixel</b>.</span><small>Dieses Eis hat 16 × 16 = <b>256 Pixel</b>.</small></div>`
        :`<p class="pxz-t"><b>Woraus</b> besteht das Bild?</p><div class="pxz-wahl">${[["Aus Kästchen",1],["Aus Linien",0],["Aus Kreisen",0]].map(([t,r])=>`<button class="pxz-a" data-r="${r}">${t}</button>`).join("")}</div>`}</div></div>`,{leiste:"Lupe",fort:[Math.min(z,4),4]});
    if(fertig){tfFertig(el,"Pixel entdeckt!");return}
    const fx=lpFx(el);
    el.querySelector("#pzz")?.addEventListener("click",()=>{d.z++;ctx.speichern();zeichne();if(d.z===3)lpSchrei(el,"WOW!","Kästchen überall!","#7a5af5")});
    el.querySelectorAll(".pxz-a").forEach(b=>b.onclick=()=>{if(b.dataset.r==="1"){d.z=4;ctx.speichern();zeichne();ctx.geschafft(punkte)}else{ctx.fehler();fx.nein(b,"Schau genau hin!")}})};
  zeichne();
  ctx.fertig=()=>d.z>=4;ctx.pruefer=()=>{if(d.z>=4){ctx.geschafft(punkte);return true}meldung(el,false,"Hol das Bild näher heran und beantworte die Frage.");return false};
  ctx.loesung=()=>{d.z=4;ctx.speichern();zeichne()};
}}}

/* ===== 2. Malen nach Vorlage, Code, Farbcode, Kurzschrift oder aus dem Gedächtnis ===== */
function pxMalen({titel,punkte=10,merke,auftrag,bild,modus="abmalen",sek=6,art="Pixel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const roh=PX_BILD[bild],h=roh.length,w=roh[0].length,soll=pxZahlen(roh),pal=pxPal(bild),farbig=pal.length>2;
  const d=ctx.daten.lp||(ctx.daten.lp={});d.v=d.v||0;d.blick=d.blick||0;let wahl=d.wahl||1,offen=modus==="gedaechtnis"&&!d.gesehen,tim=0;
  const fertig=()=>!!d.ok;ctx.beimVerlassen(()=>clearTimeout(tim));
  const links=()=>{
    if(modus==="abmalen")return`<div class="pxl-titel">Vorlage</div><div class="pxl-feld" id="pxa"></div>`;
    if(modus==="gedaechtnis")return`<div class="pxl-titel">${offen?`Merk dir das Bild!`:"Aus dem Kopf"}</div><div class="pxl-feld" id="pxa">${offen?"":`<button class="pxl-blick" id="pxb">${NN_IC.auge}<span>Nochmal ansehen</span><small>kostet 1 Punkt</small></button>`}</div>${offen?`<div class="pxl-uhr"><i style="animation-duration:${leicht()?sek*1.5:sek}s"></i></div>`:""}`;
    if(modus==="kurz")return`<div class="pxl-titel">Kurzschrift</div><ol class="pxl-code kurz">${roh.map(z=>`<li>${pxLaeufe(z).map(l=>`<span class="pxl-lauf"><b>${l.n}</b>${pxQ(l.c,pal)}</span>`).join("")}</li>`).join("")}</ol>`;
    return`<div class="pxl-titel">${farbig?"Farbcode":"Geheimcode"}</div><ol class="pxl-code">${roh.map(z=>`<li>${z.split("").map(c=>`<span${farbig&&c!=="0"?` style="--c:${pal[+c]}" class="f"`:""}>${c}</span>`).join("")}</li>`).join("")}</ol>`};
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld pxl"><div class="pxl-l">${links()}</div>
      <div class="pxl-m"><div class="pxl-titel">Dein Bild</div><div class="pxl-feld" id="pxm"></div></div>
      <div class="pxl-r">${farbig?`<div class="pxl-pal">${pal.slice(1).map((c,k)=>`<button class="pxl-f${wahl===k+1?" an":""}" data-f="${k+1}" style="--c:${c}"><b>${k+1}</b><span>${PX_KEY[bild][k]}</span></button>`).join("")}</div>`
          :`<div class="pxl-regel">${pxQ(1,PX_SW)}<span>${modus==="code"?"<b>1</b> = schwarz":"schwarz"}</span>${pxQ(0,PX_SW)}<span>${modus==="code"?"<b>0</b> = weiß":"weiß"}</span></div>`}
        ${fertig()?"":`<button class="btn" id="pxp">Fertig – prüfen</button><button class="btn ghost pxl-weg" id="pxx">Alles löschen</button>`}</div></div>`,{leiste:{abmalen:"Abmalen",code:"Geheimcode",farbcode:"Farbcode",kurz:"Kurzschrift",gedaechtnis:"Gedächtnis"}[modus]});
    if(modus==="abmalen"||offen)el.querySelector("#pxa").append(pixelRaster({w,h,werte:soll,palette:pal}).el);
    const r=pixelRaster({w,h,werte:d.bild,palette:pal,malbar:!fertig(),farbe:()=>wahl,onAenderung:v=>{d.bild=v.slice();ctx.speichern()}});
    el.querySelector("#pxm").append(r.el);
    if(fertig()){tfFertig(el,`Das ist ${PX_NAME[bild]}!`);return}
    const fx=lpFx(el);
    /* Zeile im Code leuchtet mit */
    const zeilen=el.querySelectorAll(".pxl-code li");
    if(zeilen.length){const leuchte=z=>zeilen.forEach((li,k)=>li.classList.toggle("an",k===z));
      r.el.addEventListener("pointermove",e=>{const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.parentNode===r.el)leuchte(Math.floor(t.dataset.k/w))});
      r.el.addEventListener("pointerleave",()=>leuchte(-1))}
    el.querySelectorAll(".pxl-f").forEach(b=>b.onclick=()=>{wahl=d.wahl=+b.dataset.f;el.querySelectorAll(".pxl-f").forEach(x=>x.classList.toggle("an",x===b))});
    el.querySelector("#pxx").onclick=()=>{r.setzeAlle(Array(w*h).fill(0))};
    el.querySelector("#pxb")?.addEventListener("click",()=>{d.blick++;offen=true;ctx.speichern();zeichne()});
    if(offen){r.el.classList.add("zu");tim=setTimeout(()=>{offen=false;d.gesehen=true;ctx.speichern();zeichne()},(leicht()?sek*1.5:sek)*1000)}
    el.querySelector("#pxp").onclick=()=>{const v=r.werte;
      if(v.every(x=>x===0)){fx.nein(el.querySelector("#pxp"),"Erst malen!");return}
      const falsch=soll.map((x,k)=>v[k]!==x?k:-1).filter(k=>k>=0);
      if(!falsch.length){d.ok=true;ctx.speichern();r.markiere([]);lpSchrei(el,"RICHTIG!",`Das ist ${PX_NAME[bild]}!`,"#19b48f");
        setTimeout(()=>zeichne(),1200);ctx.geschafft(Math.max(Math.ceil(punkte/2),punkte-d.blick));return}
      const stand=v.join("");if(stand!==d.letzter){d.letzter=stand;d.v++;ctx.speichern();ctx.fehler()}
      fx.nein(el.querySelector("#pxp"),falsch.length===1?"Noch 1 falsch":`Noch ${falsch.length} falsch`);
      if(d.v>=2){r.markiere(falsch);agentSag("Die falschen Kästchen sind jetzt rot umrandet.","oops")}}};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mal das Bild fertig und drück „Fertig – prüfen“.");return false};
  ctx.loesung=()=>{d.bild=soll.slice();d.ok=true;d.gesehen=true;ctx.speichern();zeichne()};
}}}

/* ===== 3. Codieren: Bild sehen, selbst den 0/1-Code schreiben ===== */
function pxCodieren({titel,punkte=15,merke,auftrag,bild,art="Codieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const roh=PX_BILD[bild],h=roh.length,w=roh[0].length,soll=pxZahlen(roh);
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.c||d.c.length!==w*h)d.c=Array(w*h).fill(0);d.v=d.v||0;
  const fertig=()=>!!d.ok;let rot=[];
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld pxl pxc"><div class="pxl-l"><div class="pxl-titel">Bild</div><div class="pxl-feld" id="pxa"></div></div>
      <div class="pxc-m"><div class="pxl-titel">Dein Code <small>(tippen: 0 ↔ 1)</small></div><div class="pxc-code" style="--w:${w}">${d.c.map((x,k)=>`<button class="pxc-b${x?" eins":""}${rot.includes(k)?" rot":""}" data-k="${k}">${x}</button>`).join("")}</div></div>
      <div class="pxl-r"><div class="pxl-regel">${pxQ(1,PX_SW)}<span><b>1</b> = schwarz</span>${pxQ(0,PX_SW)}<span><b>0</b> = weiß</span></div>${fertig()?"":`<button class="btn" id="pxp">Fertig – prüfen</button>`}</div></div>`,{leiste:"Codieren"});
    el.querySelector("#pxa").append(pixelRaster({w,h,werte:soll,palette:PX_SW}).el);
    if(fertig()){tfFertig(el,"Codiert wie ein Computer!");return}
    const fx=lpFx(el),zeilen=[...el.querySelectorAll("#pxa .px i")];
    el.querySelectorAll(".pxc-b").forEach(b=>{b.onclick=()=>{const k=+b.dataset.k;d.c[k]=d.c[k]?0:1;rot=rot.filter(x=>x!==k);ctx.speichern();b.textContent=d.c[k];b.classList.toggle("eins",!!d.c[k]);b.classList.remove("rot")};
      b.onpointerenter=()=>{const z=Math.floor(b.dataset.k/w);zeilen.forEach((c,k)=>c.classList.toggle("hell",Math.floor(k/w)===z))}});
    el.querySelector(".pxc-code").onpointerleave=()=>zeilen.forEach(c=>c.classList.remove("hell"));
    el.querySelector("#pxp").onclick=()=>{if(d.c.every(x=>!x)){fx.nein(el.querySelector("#pxp"),"Erst tippen!");return}
      const falsch=soll.map((x,k)=>d.c[k]!==x?k:-1).filter(k=>k>=0);
      if(!falsch.length){d.ok=true;ctx.speichern();lpSchrei(el,"CODIERT!","Du bist der Computer.","#19b48f");setTimeout(zeichne,1200);ctx.geschafft(punkte);return}
      const stand=d.c.join("");if(stand!==d.letzter){d.letzter=stand;d.v++;ctx.speichern();ctx.fehler()}
      fx.nein(el.querySelector("#pxp"),falsch.length===1?"Noch 1 Zahl falsch":`Noch ${falsch.length} Zahlen falsch`);if(d.v>=2){rot=falsch;zeichne()}}};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Schreib den Code fertig und drück „Fertig – prüfen“.");return false};
  ctx.loesung=()=>{d.c=soll.slice();d.ok=true;ctx.speichern();zeichne()};
}}}

/* ===== 4. Kurzschrift schreiben: Für jede Zeile zählen, wie viele gleiche Kästchen hintereinander kommen ===== */
function pxKurzSchreiben({titel,punkte=15,merke,auftrag,bild,art="Kurzschrift"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const roh=PX_BILD[bild],h=roh.length,w=roh[0].length,soll=roh.map(pxLaeufe);
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.n)d.n=soll.map(z=>z.map(()=>0));d.v=d.v||0;let rot=[];
  const fertig=()=>!!d.ok;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld pxl pxk"><div class="pxl-l"><div class="pxl-titel">Bild</div><div class="pxl-feld" id="pxa"></div></div>
      <div class="pxk-m"><div class="pxl-titel">Deine Kurzschrift <small>(tippen = +1)</small></div><ol class="pxl-code kurz">${soll.map((z,i)=>`<li>${z.map((l,k)=>`<button class="pxk-b${rot.includes(i+"_"+k)?" rot":""}" data-i="${i}" data-k="${k}"><b>${d.n[i][k]||"?"}</b>${pxQ(l.c,PX_SW)}</button>`).join("")}</li>`).join("")}</ol></div>
      <div class="pxl-r"><div class="pxl-tipp">Beispiel: <b>3</b>${pxQ(0,PX_SW)} <b>2</b>${pxQ(1,PX_SW)} <b>3</b>${pxQ(0,PX_SW)}<br>heißt 3 weiß, 2 schwarz, 3 weiß.</div>${fertig()?"":`<button class="btn" id="pxp">Fertig – prüfen</button>`}</div></div>`,{leiste:"Kurzschrift"});
    el.querySelector("#pxa").append(pixelRaster({w,h,werte:pxZahlen(roh),palette:PX_SW}).el);
    if(fertig()){tfFertig(el,"Daten verkleinert!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".pxk-b").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=+b.dataset.k;d.n[i][k]=d.n[i][k]>=w?1:d.n[i][k]+1;rot=rot.filter(x=>x!==i+"_"+k);ctx.speichern();b.querySelector("b").textContent=d.n[i][k];b.classList.remove("rot");fx.hopp(b)});
    el.querySelector("#pxp").onclick=()=>{const falsch=[];soll.forEach((z,i)=>z.forEach((l,k)=>{if(d.n[i][k]!==l.n)falsch.push(i+"_"+k)}));
      if(!falsch.length){d.ok=true;ctx.speichern();lpSchrei(el,"KURZ & KNAPP!",`${w*h} Kästchen in ${soll.flat().length} Zahlen`,"#19b48f");setTimeout(zeichne,1300);ctx.geschafft(punkte);return}
      const stand=JSON.stringify(d.n);if(stand!==d.letzter){d.letzter=stand;d.v++;ctx.speichern();ctx.fehler()}
      fx.nein(el.querySelector("#pxp"),`Noch ${falsch.length} falsch`);if(d.v>=2){rot=falsch;zeichne()}}};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Zähl jede Zeile und drück „Fertig – prüfen“.");return false};
  ctx.loesung=()=>{d.n=soll.map(z=>z.map(l=>l.n));d.ok=true;ctx.speichern();zeichne()};
}}}

/* ===== 5. Pixel-Rätsel (Nonogramm) im Laptop ===== */
const pxHinw=z=>{const r=[];let n=0;for(const c of z){if(c===1)n++;else if(n){r.push(n);n=0}}if(n)r.push(n);return r.length?r:[0]};
function pxNono({titel,punkte=15,merke,auftrag,bild,art="Rätsel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const roh=PX_BILD[bild],h=roh.length,w=roh[0].length,soll=pxZahlen(roh);
  const rh=Array.from({length:h},(_,z)=>pxHinw(soll.slice(z*w,z*w+w))),sh=Array.from({length:w},(_,s)=>pxHinw(Array.from({length:h},(_,z)=>soll[z*w+s])));
  const d=ctx.daten.lp||(ctx.daten.lp={});d.v=d.v||0;const fertig=()=>!!d.ok;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld pxn"><div class="pxn-raster" style="--w:${w};--h:${h}"><span></span>
        <div class="pxn-sh">${sh.map((x,s)=>`<span data-s="${s}">${x.join("<br>")}</span>`).join("")}</div>
        <div class="pxn-rh">${rh.map((x,z)=>`<span data-r="${z}">${x.join(" ")}</span>`).join("")}</div><div class="pxn-feld" id="pxm"></div></div>
      <div class="pxl-r"><div class="pxl-tipp"><b>2 1</b> heißt: erst <b>2</b> schwarze nebeneinander, dann Lücke, dann <b>1</b> schwarzes.<br>Passt eine Reihe, wird die Zahl <b class="gr">grün</b>.</div>${fertig()?"":`<button class="btn" id="pxp">Fertig – prüfen</button><button class="btn ghost pxl-weg" id="pxx">Alles löschen</button>`}</div></div>`,{leiste:"Pixel-Rätsel"});
    const pr=v=>{for(let z=0;z<h;z++)el.querySelector(`[data-r="${z}"]`).classList.toggle("ok",pxHinw(v.slice(z*w,z*w+w)).join()===rh[z].join());
      for(let s=0;s<w;s++)el.querySelector(`[data-s="${s}"]`).classList.toggle("ok",pxHinw(Array.from({length:h},(_,z)=>v[z*w+s])).join()===sh[s].join())};
    const r=pixelRaster({w,h,werte:d.bild,palette:PX_SW,malbar:!fertig(),onAenderung:v=>{d.bild=v.slice();ctx.speichern();pr(v)}});
    el.querySelector("#pxm").append(r.el);pr(r.werte);
    if(fertig()){tfFertig(el,`Gelöst: ${PX_NAME[bild]}!`);return}
    const fx=lpFx(el);el.querySelector("#pxx").onclick=()=>r.setzeAlle(Array(w*h).fill(0));
    el.querySelector("#pxp").onclick=()=>{const v=r.werte;if(v.every(x=>!x)){fx.nein(el.querySelector("#pxp"),"Erst malen!");return}
      const falsch=soll.map((x,k)=>v[k]!==x?k:-1).filter(k=>k>=0);
      if(!falsch.length){d.ok=true;ctx.speichern();lpSchrei(el,"GELÖST!",`Es ist ${PX_NAME[bild]}!`,"#19b48f");setTimeout(zeichne,1300);ctx.geschafft(punkte);return}
      const stand=v.join("");if(stand!==d.letzter){d.letzter=stand;d.v++;ctx.speichern();ctx.fehler()}
      fx.nein(el.querySelector("#pxp"),`Noch ${falsch.length} falsch`);if(d.v>=3)r.markiere(falsch)}};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Löse das Rätsel und drück „Fertig – prüfen“.");return false};
  ctx.loesung=()=>{d.bild=soll.slice();d.ok=true;ctx.speichern();zeichne()};
}}}

/* ===== 6. Zaubertrick (Prüfbit): Jede Reihe und Spalte hat gerade viele schwarze Kästchen. Ein Kästchen wird umgedreht – finde es! ===== */
const PXZ_N=6;
function pxzRunde(){const N=PXZ_N,g=Array(N*N).fill(0);
  for(let z=0;z<N-1;z++)for(let s=0;s<N-1;s++)g[z*N+s]=Math.random()<.45?1:0;
  for(let z=0;z<N-1;z++)g[z*N+N-1]=g.slice(z*N,z*N+N-1).reduce((a,b)=>a+b,0)%2;
  for(let s=0;s<N;s++){let n=0;for(let z=0;z<N-1;z++)n+=g[z*N+s];g[(N-1)*N+s]=n%2}
  return{g,dreh:null}}
function pxZauber({titel,punkte=20,merke,auftrag,runden=3,hilfe=true,art="Zaubertrick"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const N=PXZ_N,d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;if(!d.r)d.r=pxzRunde();ctx.speichern();let sperr=false;
  const fertig=()=>d.n>=runden;
  const zeichne=()=>{const {g,dreh}=d.r,zs=z=>g.slice(z*N,z*N+N).reduce((a,b)=>a+b,0),ss=s=>{let n=0;for(let z=0;z<N;z++)n+=g[z*N+s];return n};
    const zahl=(n,cls)=>`<span class="pxzz ${cls}">${n}</span>`;
    el.innerHTML=laptop(`<div class="kb-feld pxzb"><div class="pxzb-l"><div class="pxzb-hut">${pxzHut}</div><div class="pxzb-regel"><b>Der Trick:</b> In jeder Reihe und Spalte sind <b>gerade</b> viele schwarze Kästchen (0, 2, 4, 6).
        ${dreh==null?"Drück auf <b>Zaubern</b>. Der Zauberer dreht heimlich ein Kästchen um.":"Wo ist eine Reihe <b>und</b> eine Spalte <b>ungerade</b>? Da ist es!"}</div>
        ${fertig()?"":dreh==null?`<button class="btn" id="pzb">Zaubern!</button>`:""}<div class="pxzb-runde">Runde ${Math.min(d.n+1,runden)} von ${runden}</div></div>
      <div class="pxzb-gitter${hilfe?" hilfe":""}" style="--n:${N}">${Array.from({length:N},(_,z)=>Array.from({length:N},(_,s)=>`<button data-i="${z*N+s}" class="${g[z*N+s]?"s":""}" ${dreh==null||fertig()?"disabled":""}></button>`).join("")+(hilfe?zahl(zs(z),"r"):"")).join("")}
        ${hilfe?Array.from({length:N},(_,s)=>zahl(ss(s),"s")).join("")+"<span></span>":""}</div></div>`,{leiste:"Zaubertrick",fort:[d.n,runden]});
    if(fertig()){tfFertig(el,"Trick durchschaut!");return}
    const fx=lpFx(el),gi=el.querySelector(".pxzb-gitter");
    el.querySelector("#pzb")?.addEventListener("click",()=>{if(sperr)return;sperr=true;gi.classList.add("wackeln");
      setTimeout(()=>{const i=Math.floor(Math.random()*N*N);d.r.g[i]=d.r.g[i]?0:1;d.r.dreh=i;ctx.speichern();sperr=false;zeichne();lpSchrei(el,"SIMSALABIM!","Ein Kästchen ist anders!","#7a5af5",true)},700)});
    gi.querySelectorAll("button:not([disabled])").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;
      if(i===d.r.dreh){sperr=true;b.classList.add("gefunden");const m=fx.rel(b);lpFunken(el,m.x,m.y,12,"#ffd54a");fx.jubel(b,"Erwischt!");d.n++;d.r=pxzRunde();ctx.speichern();
        setTimeout(()=>{sperr=false;zeichne();if(fertig()){lpSchrei(el,"MEISTER-ZAUBERER!","","#19b48f");ctx.geschafft(punkte)}},900)}
      else{ctx.fehler();b.classList.add("daneben");fx.nein(b,"Nicht das");agentSag("Zähl die schwarzen Kästchen: Welche Reihe ist ungerade?","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,`Noch ${runden-d.n} ${runden-d.n===1?"Runde":"Runden"}!`);return false};
  ctx.loesung=()=>{d.n=runden;ctx.speichern();zeichne()};
}}}
const pxzHut=`<svg viewBox="0 0 80 70"><ellipse cx="40" cy="60" rx="36" ry="8" fill="#1f2340"/><path d="M20 58 L26 14 Q40 6 54 14 L60 58Z" fill="#2f2f4f"/><rect x="23" y="44" width="34" height="8" fill="#e5483b"/>
  <path d="M62 10 l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ffd54a"/><path d="M10 24 l2 4 4 .6-3 2.6.8 4-3.8-2-3.6 2 .7-4-3-2.6 4-.6z" fill="#ffd54a"/></svg>`;

/* ===== 7. Licht-Labor: Rot, Grün und Blau mischen (aus / halb / an), bis die Zielfarbe stimmt ===== */
function rgbLabor({titel,punkte=15,merke,auftrag,ziele,art="Farben"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const Z=ziele,ST=[0,128,255],TX=["aus","halb","an"],d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.s=d.s||[0,0,0];let sperr=false;
  const fertig=()=>d.r>=Z.length,farbe=s=>`rgb(${s.map(x=>ST[x]).join(",")})`;
  const zeichne=()=>{const z=Z[d.r]||Z[Z.length-1];
    el.innerHTML=laptop(`<div class="kb-feld rgb"><div class="rgb-buehne">${["#ff0000","#00ff00","#0000ff"].map((c,k)=>`<i class="rgb-licht l${k}" style="background:radial-gradient(circle,rgba(${k===0?ST[d.s[0]]:0},${k===1?ST[d.s[1]]:0},${k===2?ST[d.s[2]]:0},1) 58%,transparent 71%)"></i>`).join("")}</div>
      <div class="rgb-r"><div class="rgb-vgl"><div><i style="background:${farbe(z[1])}"></i><b>Ziel: ${z[0]}</b></div><div><i style="background:${farbe(d.s)}" id="rgbdu"></i><b>Deine Farbe</b></div></div>
        <div class="rgb-lampen">${["Rot","Grün","Blau"].map((n,k)=>`<button class="rgb-l l${k}" data-k="${k}" data-st="${d.s[k]}"><span class="rgb-birne"></span><b>${n}</b><small>${TX[d.s[k]]}</small></button>`).join("")}</div>
        <p class="rgb-code">Der Computer speichert: <b>${d.s.map(x=>ST[x]).join(" · ")}</b></p>${z[2]&&!fertig()?`<p class="rgb-tipp">${NN_IC.gluehbirne}<span>${z[2]}</span></p>`:""}</div></div>`,{leiste:"Licht-Labor",fort:[d.r,Z.length]});
    if(fertig()){tfFertig(el,"Alle Farben gemischt!");return}
    el.querySelectorAll(".rgb-l").forEach(b=>b.onclick=()=>{if(sperr)return;const k=+b.dataset.k;d.s[k]=(d.s[k]+1)%3;ctx.speichern();zeichne();
      if(d.s.join()===Z[d.r][1].join()){sperr=true;lpSchrei(el,"PERFEKT!",Z[d.r][0],farbe(Z[d.r][1])==="rgb(255,255,255)"?"#7a5af5":farbe(Z[d.r][1]),true);
        setTimeout(()=>{d.r++;d.s=[0,0,0];ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1300)}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Misch alle Zielfarben mit den drei Lampen.");return false};
  ctx.loesung=()=>{d.r=Z.length;ctx.speichern();zeichne()};
}}}

/* ===== 8. Pixel-Studio: eigenes Bild 16×16 mit Namen (Daten wie früher in ctx.daten.bild/titel, für das Ergebnis) ===== */
function pxStudio({titel,punkte=20,merke,auftrag,min=40,art="Kreativ"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const PAL=Object.values(PX_FARBE),NAM=Object.keys(PX_FARBE),d=ctx.daten;let wahl=d.wahl||1;
  el.innerHTML=laptop(`<div class="kb-feld pxs"><div class="pxs-pal">${PAL.map((c,k)=>`<button class="pxl-f${k===wahl?" an":""}" data-f="${k}" style="--c:${c}" title="${NAM[k]}"><span>${NAM[k]}</span></button>`).join("")}</div>
    <div class="pxs-m"><div class="pxl-feld" id="pxm"></div></div>
    <div class="pxs-r"><label class="pxs-lab" for="pxt">Name deines Bildes</label><input id="pxt" class="pxs-in" maxlength="40" placeholder="z. B. Mein Haustier" autocomplete="off">
      <div class="pxs-zahl" id="pxz"></div><div class="pxs-code" id="pxc"></div><button class="btn ghost pxl-weg" id="pxx">Alles löschen</button></div></div>`,{leiste:"Pixel-Studio"});
  const t=el.querySelector("#pxt");t.value=d.titel||"";t.oninput=()=>{d.titel=t.value;ctx.speichern()};
  const zaehle=v=>{const n=v.filter(x=>x>0).length;el.querySelector("#pxz").innerHTML=n<min?`<b>${n}</b> von mindestens ${min} Kästchen bemalt`:`<b>${n}</b> Kästchen bemalt`;
    el.querySelector("#pxc").textContent=`Für den Computer: ${v.slice(0,16).join("")}… (256 Zahlen)`};
  const r=pixelRaster({w:16,h:16,werte:d.bild,palette:PAL,malbar:true,farbe:()=>wahl,onAenderung:v=>{d.bild=v.slice();ctx.speichern();zaehle(v)}});
  el.querySelector("#pxm").append(r.el);zaehle(r.werte);
  el.querySelectorAll(".pxl-f").forEach(b=>b.onclick=()=>{wahl=d.wahl=+b.dataset.f;el.querySelectorAll(".pxl-f").forEach(x=>x.classList.toggle("an",x===b))});
  el.querySelector("#pxx").onclick=()=>{if(confirm("Ganzes Bild löschen?"))r.setzeAlle(Array(256).fill(0))};
  ctx.pruefer=()=>{const n=r.werte.filter(x=>x>0).length;
    if(n<min){meldung(el,false,`Mal noch etwas mehr: mindestens ${min} Kästchen.`);return false}
    if(!t.value.trim()){meldung(el,false,"Gib deinem Bild noch einen Namen.");t.focus();return false}
    ctx.geschafft(punkte);return true};
  ctx.loesung=()=>{const v=Array(256).fill(0);for(let k=0;k<256;k++)if((k%16+Math.floor(k/16))%3===0)v[k]=2+k%7;r.setzeAlle(v);t.value=d.titel=d.titel||"Muster";ctx.speichern()};
}}}
