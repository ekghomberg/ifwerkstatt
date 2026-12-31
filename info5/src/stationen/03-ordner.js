/* Station 3 · Ordnung im Computer – Dateien, Endungen, Ordner, Pfade, Suche
   Rahmen: Der Trainer der U11 vom FC Ruhrwiese hat einen neuen Laptop. Alles liegt durcheinander. Das Kind räumt für ihn auf.
   (Nov. 2026 neu gebaut. Ab jetzt neue Teile nur noch hinten anhängen, sobald Kinder an der Station arbeiten.) */
{
const VEREIN={"Bilder":{"Verein":{"Sammelkarten":{"Saison 2026":{},"Saison 2025":{}},"Mannschaftsfoto":{}},"Privat":{}},
  "Dokumente":{"Verein":{"Aufstellungen":{},"Training":{},"Turniere":{}},"Privat":{}},
  "Musik":{"Kabine":{}},"Videos":{"Verein":{"Tore":{},"Training":{}},"Privat":{}}};

/* Nachricht vom Trainer: ruhige Sprechblase, keine Farbe nötig */
const ORD=sym("ordner",22);
const vomTrainer=t=>nachricht("Nachricht vom Trainer","ball",t);

/* ---------- Endungs-Probe: Endung ändern, „Öffnen“ drücken, sehen was passiert ----------
   Das Kind entdeckt selbst: Die Endung entscheidet, welches Programm die Datei öffnet. Der Inhalt bleibt gleich.
   Falsches Öffnen ist Ausprobieren und kostet nichts. Nur eine falsche Antwort auf die Frage kostet Punkte. */
const ENDUNG={".mp4":[dico("a.mp4",40),"Video-Player"],".jpg":[dico("a.jpg",40),"Fotos"],".mp3":[dico("a.mp3",40),"Musik-Player"],".docx":[dico("a.docx",40),"Word"]};
const INHALT={".mp4":"Das Video läuft: der Fallrückzieher.",".docx":"Die Aufstellung für Samstag ist offen.",".mp3":"Das Lied läuft: der Torjubel aus der Kabine."};
function endungProbe({titel,punkte=15,merke,text,runden,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;
  const zeichne=()=>{
    if(d.r>=runden.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${runden.length} Dateien gehen wieder auf. Tippe auf „Weiter“.</div>`;return}
    const R=runden[d.r];if(!d.e)d.e=R.start;d.probiert=d.probiert||[];
    const [ico,prog]=ENDUNG[d.e];
    const frage=d.offen&&R.frage;if(frage&&(!d.opt||d.opt.length!==R.falsch.length+1))d.opt=mischen([R.richtig,...R.falsch]);
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Datei ${d.r+1} von ${runden.length}</p>
      <p class="frage">${R.auftrag}</p>
      <div class="probe"><div class="probe-datei"><span class="pd-ico">${ico}</span><span class="pd-name">${esc(R.name)}<b>${d.e}</b></span><span class="muted small">öffnet mit: ${prog}</span></div>
        <div class="probe-endungen" role="group" aria-label="Endung wählen">${Object.keys(ENDUNG).map(x=>`<button class="karte${x===d.e?" an":""}" data-e="${x}">${x}</button>`).join("")}</div>
        <button class="btn" id="oeffnen" ${d.offen?"disabled":""}>Öffnen</button></div>
      <div id="fenster">${d.zuletzt?fenster(d.zuletzt):""}</div>
      ${frage?`<p class="frage" style="margin-top:18px">${R.frage}</p><div class="antworten">${d.opt.map((o,i)=>`<button class="antwort" data-o="${i}">${o}</button>`).join("")}</div>`:""}${MLD}`;
    el.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{if(d.offen)return;d.e=b.dataset.e;d.zuletzt=null;ctx.speichern();zeichne()});
    el.querySelector("#oeffnen").onclick=()=>{if(!d.probiert.includes(d.e))d.probiert.push(d.e);
      const ok=d.e===R.echt;d.zuletzt={ok,e:d.e,echt:R.echt};
      if(ok){d.offen=true;if(!R.frage)return weiterRunde(`Richtig: Mit <b>${R.echt}</b> geht die Datei auf.`)}
      ctx.speichern();zeichne()};
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
      if(d.opt[+b.dataset.o]===R.richtig)weiterRunde("Genau. Hier kommt die nächste Datei.");
      else{ctx.fehler();b.classList.add("falsch");b.disabled=true;meldung(el,false,"Schau noch mal: Was war bei jedem Öffnen anders, was blieb gleich?")}});
  };
  const fenster=z=>{const [ico,prog]=ENDUNG[z.e];
    const k=dico("a"+z.e,20);return z.ok?`<div class="fenster ok erfolg"><div class="f-kopf">${k} ${prog}</div><div class="f-ok"><span class="ok-haken" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><p><b>Geklappt!</b> ${INHALT[z.echt]}</p></div><span class="funken" aria-hidden="true">${"<i></i>".repeat(10)}</span></div>`
      :`<div class="fenster nein"><div class="f-kopf">${k} ${prog}</div><p><b>Fehler:</b> ${prog} kann diese Datei nicht öffnen.</p></div>`};
  const weiterRunde=t=>{d.r++;d.e=null;d.offen=false;d.zuletzt=null;d.opt=null;d.probiert=[];ctx.speichern();zeichne();
    if(d.r>=runden.length)ctx.geschafft(punkte);else meldung(el,true,t)};
  zeichne();
  ctx.fertig=()=>!!(d.r>=runden.length);ctx.pruefer=()=>{if(d.r>=runden.length){ctx.geschafft(punkte);return true}
    meldung(el,false,d.offen?"Beantworte zuerst die Frage.":"Bring zuerst die Datei zum Laufen: Endung wählen, dann „Öffnen“.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ---------- Datei-Suche: Suchfeld über alle Dateien des Trainers, Fragen beantworten ---------- */
const DATEIEN=["fallrueckzieher.mp4","freistoss-tor.mp4","elfmeter-finale.mp4","training-dribbeln.mp4","mannschaftsfoto-2026.jpg","torwart-nr1.jpg","sammelkarte-nr7.jpg","sammelkarte-nr10.jpg",
  "aufstellung-samstag.docx","aufstellung-pokal.docx","training-plan-november.docx","training-uebungen.pdf","turnier-mai.pdf","elternbrief-trikots.pdf","torjubel.mp3","kabinen-playlist.mp3","Neues Dokument (3).docx","bild.jpg"];
function dateiSuche({titel,punkte=15,merke,text,fragen,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.s=d.s||"";
  const zeichne=(fokus)=>{
    if(d.r>=fragen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${fragen.length} Fragen gelöst. Tippe auf „Weiter“.</div>`;return}
    const F=fragen[d.r],q=d.s.trim().toLowerCase(),treffer=q?DATEIEN.filter(x=>x.toLowerCase().includes(q)):DATEIEN;
    /* Aufgeräumt (26.11.2026): Frage oben, darunter zwei nummerierte Schritte nebeneinander – ① Suchen, ② Antworten.
       Die Dateiliste erscheint erst, wenn das Kind etwas tippt (vorher nur die Anzahl), und scrollt in sich. */
    el.innerHTML=kopfText(text)+`<div class="such-frage"><span class="eyebrow">Frage ${d.r+1} von ${fragen.length}</span><p class="frage">${F.frage}</p></div>
      <div class="such-schritte">
        <div class="such-schritt"><p class="schritt-kopf"><span class="schritt-nr">1</span> Suchen</p>
          <div class="explorer"><div class="ex-leiste">${sym("lupe",24)}<input type="text" id="such" placeholder="Wort eintippen" autocomplete="off" spellcheck="false" value="${esc(d.s)}" aria-label="Dateien durchsuchen"></div>
            ${q?`<p class="treffer-zahl">${treffer.length} Treffer</p><ul class="treffer kompakt${F.waehlen?" waehlbar":""}">${treffer.map(x=>F.waehlen?`<li><button class="tr-wahl" data-n="${esc(x)}">${dico(x,18)} ${x}</button></li>`:`<li>${dico(x,18)} ${x}</li>`).join("")||`<li class="muted">Nichts gefunden. Probier ein kürzeres Wort.</li>`}</ul>`
              :`<p class="muted small such-leer">${DATEIEN.length} Dateien im Ordner. Tippe oben ein Wort, dann siehst du die Treffer.</p>`}</div></div>
        <div class="such-schritt antw-kasten"><p class="schritt-kopf"><span class="schritt-nr">2</span> Antworten${F.zahl?` <span class="muted">– nur die Zahl</span>`:""}</p>
          <input type="text" id="antw" ${F.zahl?'inputmode="numeric" pattern="[0-9]*" maxlength="3"':""} placeholder="${F.zahl?"Zahl":F.waehlen?"Datei antippen oder tippen":F.platz||"Deine Antwort"}" autocomplete="off" spellcheck="false" value="${esc(d.a||"")}" aria-label="Deine Antwort">
          ${MLD}</div>
      </div>`;
    const s=el.querySelector("#such"),a=el.querySelector("#antw");
    s.oninput=()=>{d.s=s.value;ctx.speichern();zeichne("such")};
    a.oninput=()=>{d.a=a.value;ctx.speichern()};
    /* Fragen nach einem Dateinamen: Treffer antippen = Name ins Antwortfeld (kein Abtippen nötig) */
    el.querySelectorAll(".tr-wahl").forEach(b=>b.onclick=()=>{d.a=a.value=b.dataset.n;ctx.speichern();el.querySelectorAll(".tr-wahl").forEach(x=>x.classList.toggle("an",x===b))});
    a.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
    if(fokus==="such"){s.focus();s.setSelectionRange(s.value.length,s.value.length)}
  };
  zeichne();
  const norm=v=>String(v||"").trim().toLowerCase().replace(/\s+/g," ");
  ctx.fertig=()=>!!(d.r>=fragen.length);ctx.pruefer=()=>{if(d.r>=fragen.length){ctx.geschafft(punkte);return true}
    const F=fragen[d.r],v=norm(d.a);
    if(!v){meldung(el,false,"Schreib zuerst deine Antwort bei 2 ins Feld.");return false}
    /* Häufiger Verwechsler: Suchwort ins Antwortfeld getippt (oder Buchstaben bei einer Zahl-Frage) – Hinweis, kein Punktabzug */
    const such=norm(d.s).replace(/^\./,""),vv=v.replace(/^\./,"");
    if(!F.antwort.map(norm).includes(v)&&((such&&vv===such)||(F.zahl&&!/^\d+$/.test(v)))){
      meldung(el,null,F.zahl?"Bei 1 suchst du, bei 2 antwortest du. Zähl die Treffer und schreib hier nur die Zahl.":"Das ist dein Suchwort. Bei 2 kommt die Antwort auf die Frage hin.");
      const a=el.querySelector("#antw");a.classList.add("hinweis");a.select();return false}
    if(F.antwort.map(norm).includes(v)){d.r++;d.a="";d.s="";ctx.speichern();
      if(d.r>=fragen.length){zeichne();ctx.geschafft(punkte);return true}
      zeichne();meldung(el,true,"Richtig. Hier kommt die nächste Frage.");return false}
    if(d.falsch!==v){ctx.fehler();d.falsch=v;ctx.speichern()}
    meldung(el,false,F.tipp||"Schau genau in die Trefferliste.");return false};
  ctx.loesung=()=>{d.r=fragen.length;zeichne()};
}}}

/* ---------- Datei-Detektiv: Liste nach Name, Datum oder Größe sortieren, dann die gesuchte Datei antippen ---------- */
function dateiListe({titel,punkte=15,merke,text,dateien,fragen,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.sp=d.sp||0;d.ab=!!d.ab;
  const SP=["Name","Geändert am","Größe"],wert=[x=>x[0],x=>x[2],x=>x[4]];
  const zeichne=()=>{
    if(d.r>=fragen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${fragen.length} Dateien gefunden. Tippe auf „Weiter“.</div>`;return}
    const F=fragen[d.r],liste=dateien.slice().sort((a,b)=>{const x=wert[d.sp](a),y=wert[d.sp](b);return(x<y?-1:x>y?1:0)*(d.ab?-1:1)});
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Frage ${d.r+1} von ${fragen.length}</p><p class="frage">${F.frage}</p>
      <div class="explorer"><table class="liste dliste"><thead><tr>${SP.map((n,k)=>`<th><button class="sortk${d.sp===k?" an":""}" data-sk="${k}">${n} ${d.sp===k?(d.ab?"▼":"▲"):""}</button></th>`).join("")}</tr></thead>
        <tbody>${liste.map(x=>`<tr><td><button class="dzeile" data-n="${esc(x[0])}">${dico(x[0],20)} ${esc(x[0])}</button></td><td>${x[1]}</td><td class="r">${x[3]}</td></tr>`).join("")}</tbody></table></div>${MLD}`;
    el.querySelectorAll("[data-sk]").forEach(b=>b.onclick=()=>{const k=+b.dataset.sk;if(d.sp===k)d.ab=!d.ab;else{d.sp=k;d.ab=false}ctx.speichern();zeichne()});
    el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{
      if(b.dataset.n===F.antwort){d.r++;ctx.speichern();zeichne();if(d.r>=fragen.length)ctx.geschafft(punkte);else meldung(el,true,"Richtig. Hier kommt die nächste Frage.")}
      else{ctx.fehler();b.classList.add("falsch");meldung(el,false,F.tipp||"Das ist sie nicht. Tippe oben auf eine Spalte. Dann sortiert der Computer für dich.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.r>=fragen.length);ctx.pruefer=()=>{if(d.r>=fragen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe in der Liste auf die gesuchte Datei.");return false};
  ctx.loesung=()=>{d.r=fragen.length;zeichne()};
}}}

/* ---------- Namen geben: Das Kind erfindet selbst einen guten Dateinamen. Geprüft wird: Stichwort drin? Endung richtig? ---------- */
function namenGeben({titel,punkte=15,merke,text,runden,art="Selbst schreiben"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;
  const pruef=(R,v)=>{v=v.trim().toLowerCase();return[[v.includes(R.wort),`Das Wort „${R.wort}“ kommt vor.`],[v.endsWith(R.endung)&&v.length>R.endung.length,"Die Endung passt zur Datei."]]};
  const zeichne=()=>{
    if(d.r>=runden.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${runden.length} Dateien haben einen guten Namen. Tippe auf „Weiter“.</div>`;return}
    const R=runden[d.r];
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Datei ${d.r+1} von ${runden.length}</p>
      <div class="szene"><span class="sz-bild">${R.bild}</span><div class="sz-text">${R.was}</div></div>
      <p class="frage">${R.auftrag.replace(`„${R.wort}“`,`<span class="nn-wort">${R.wort}</span>`).replace(R.endung,`<span class="nn-endung">${R.endung}</span>`)}</p>
      <div class="eing"><input type="text" id="nn" placeholder="Dateiname" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="50" value="${esc(d.v||"")}"></div>
      <div class="nn-check" aria-live="polite"><span class="nn-c" id="nnw"><i></i>Wort <b>${R.wort}</b></span>${R.auftrag.includes(R.endung)?`<span class="nn-c" id="nne"><i></i>Endung <b>${R.endung}</b></span>`:`<span class="nn-c frei" id="nne">Endung: selbst überlegen</span>`}</div>
      <ul class="regeln" id="rg"></ul>${MLD}`;
    const inp=el.querySelector("#nn"),rg=el.querySelector("#rg");
    const zeig=()=>{rg.innerHTML=d.geprueft?pruef(R,inp.value).map(([ok,t])=>`<li class="${ok?"ok":"no"}">${ok?"✓":"✗"} ${ok?t:t.replace("kommt vor","fehlt noch").replace("passt zur Datei","fehlt oder passt nicht")}</li>`).join(""):""};
    /* Live-Häkchen: färben sich grün, sobald Wort bzw. Endung stimmen (kostet nichts, hilft beim Schreiben) */
    const live=()=>{const [w,e]=pruef(R,inp.value);el.querySelector("#nnw").classList.toggle("an",w[0]);if(R.auftrag.includes(R.endung))el.querySelector("#nne").classList.toggle("an",e[0])};
    inp.oninput=()=>{d.v=inp.value;ctx.speichern();live()};live();
    inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
    zeig();
  };
  zeichne();
  ctx.fertig=()=>!!(d.r>=runden.length);ctx.pruefer=()=>{if(d.r>=runden.length){ctx.geschafft(punkte);return true}
    const R=runden[d.r],v=(d.v||"").trim();
    if(!v){meldung(el,false,"Schreib zuerst einen Namen ins Feld.");return false}
    const erg=pruef(R,v);
    if(erg.every(x=>x[0])){d.r++;d.v="";d.geprueft=false;ctx.speichern();
      if(d.r>=runden.length){zeichne();ctx.geschafft(punkte);return true}
      zeichne();meldung(el,true,`Guter Name: <b>${esc(v)}</b>. Hier kommt die nächste Datei.`);return false}
    if(d.falsch!==v.toLowerCase()){ctx.fehler();d.falsch=v.toLowerCase()}
    d.geprueft=true;ctx.speichern();zeichne();meldung(el,false,"Noch nicht ganz. Schau auf die Liste unter dem Feld.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ---------- Kopier-Probe: Dateien zwischen Laptop, USB-Stick und Papierkorb bewegen. Ausprobieren kostet nichts. ---------- */
function kopierProbe({titel,punkte=20,merke,text,start,missionen,art="Ausprobieren"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;if(!d.o)d.o=JSON.parse(JSON.stringify(start));d.o.korb=d.o.korb||[];
  const ORT={laptop:[sym("laptop",22),"Laptop"],stick:[sym("stick",22),"USB-Stick"],korb:[sym("korb",22),"Papierkorb"]};
  let wahl=null;   // {ort, n}
  const hat=(ort,n)=>ort==="korb"?d.o.korb.some(x=>x.n===n):d.o[ort].includes(n);
  const zeichne=()=>{
    if(d.r>=missionen.length){el.innerHTML=kopfText(text)+`<div class="msg ok">Alle ${missionen.length} Aufträge erledigt. Tippe auf „Weiter“.</div>`;return}
    const M=missionen[d.r],frage=d.erledigt&&M.frage;
    if(frage&&!d.opt)d.opt=mischen([M.richtig,...M.falsch]);
    const anderer=wahl&&wahl.ort!=="korb"?(wahl.ort==="laptop"?"stick":"laptop"):null;
    const kasten=ort=>{const liste=ort==="korb"?d.o.korb.map(x=>x.n):d.o[ort];
      return`<div class="kp-ort"><div class="kp-kopf">${ORT[ort][0]} ${ORT[ort][1]}</div>${liste.map(n=>`<button class="karte${wahl&&wahl.ort===ort&&wahl.n===n?" an":""}" data-ort="${ort}" data-n="${esc(n)}" ${d.erledigt?"disabled":""}>${dico(n,20)}<span>${esc(n)}</span></button>`).join("")||`<p class="muted small" style="margin:0">leer</p>`}</div>`};
    el.innerHTML=kopfText(text)+`<p class="eyebrow" style="margin-top:12px">Auftrag ${d.r+1} von ${missionen.length}</p><p class="frage">${M.auftrag}</p>
      <div class="kp">${kasten("laptop")}${kasten("stick")}${kasten("korb")}</div>
      ${d.erledigt?"":`<div class="kp-knoepfe"><span class="muted small">${wahl?`Ausgewählt: <b>${esc(wahl.n)}</b>`:"Tippe zuerst eine Datei an."}</span>
        ${wahl&&wahl.ort==="korb"?`<button class="btn" data-a="zurueck">Wiederherstellen</button>`
          :`<button class="btn" data-a="kopie" ${wahl?"":"disabled"}>Kopieren${anderer?` auf ${ORT[anderer][1]}`:""}</button><button class="btn" data-a="schieb" ${wahl?"":"disabled"}>Verschieben${anderer?` auf ${ORT[anderer][1]}`:""}</button><button class="btn ghost" data-a="weg" ${wahl?"":"disabled"}>Löschen</button>`}</div>`}
      ${frage?`<p class="frage" style="margin-top:18px">${M.frage}</p><div class="antworten">${d.opt.map((o,i)=>`<button class="antwort" data-o="${i}">${o}</button>`).join("")}</div>`:""}${MLD}`;
    el.querySelectorAll("[data-ort]").forEach(b=>b.onclick=()=>{const w={ort:b.dataset.ort,n:b.dataset.n};wahl=wahl&&wahl.ort===w.ort&&wahl.n===w.n?null:w;zeichne()});
    el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{if(!wahl)return;const {ort,n}=wahl,a=b.dataset.a,ziel=ort==="laptop"?"stick":"laptop";
      if(a==="zurueck"){const x=d.o.korb.find(y=>y.n===n);d.o.korb=d.o.korb.filter(y=>y!==x);if(!d.o[x.von].includes(n))d.o[x.von].push(n)}
      else if(a==="weg"){d.o[ort]=d.o[ort].filter(y=>y!==n);d.o.korb.push({n,von:ort})}
      else{if(!d.o[ziel].includes(n))d.o[ziel].push(n);if(a==="schieb")d.o[ort]=d.o[ort].filter(y=>y!==n)}
      wahl=null;
      if(M.test(hat)){if(M.frage){d.erledigt=true;ctx.speichern();zeichne();meldung(el,true,"Auftrag erledigt. Beantworte noch die Frage.")}else naechste("Auftrag erledigt.")}
      else{ctx.speichern();zeichne()}});
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
      if(d.opt[+b.dataset.o]===M.richtig)naechste("Richtig.");
      else{ctx.fehler();b.classList.add("falsch");b.disabled=true;meldung(el,false,"Zähl oben nach: In welchen Kästen liegt die Datei?")}});
  };
  const naechste=t=>{d.r++;d.erledigt=false;d.opt=null;ctx.speichern();zeichne();
    if(d.r>=missionen.length)ctx.geschafft(punkte);else meldung(el,true,t+" Hier kommt der nächste Auftrag.")};
  zeichne();
  ctx.fertig=()=>!!(d.r>=missionen.length);ctx.pruefer=()=>{if(d.r>=missionen.length){ctx.geschafft(punkte);return true}
    meldung(el,false,d.erledigt?"Beantworte zuerst die Frage.":"Erledige zuerst den Auftrag. Tippe eine Datei an und wähle dann, was mit ihr passieren soll.");return false};
  ctx.loesung=()=>{d.r=missionen.length;zeichne()};
}}}

/* ---------- Spurensuche: durch Ordner gehen, Textdateien öffnen, Hinweisen folgen, Codewort finden ---------- */
function spurenSuche({titel,punkte=20,merke,text,baum,code,art="Rätsel"}){return{titel,punkte,merke,art,zeige(el,ctx){
  const d=ctx.daten;d.pfad=d.pfad||[];
  const ordner=p=>p.reduce((o,n)=>o[n],baum);
  const zeichne=()=>{
    if(ctx.geloest){el.innerHTML=kopfText(text)+`<div class="msg ok">Das Codewort stimmt. Der Pokal ist wieder da. Tippe auf „Weiter“.</div>`;return}
    const hier=ordner(d.pfad),namen=Object.keys(hier),auf=d.auf&&typeof hier[d.auf]==="string"?d.auf:null;
    el.innerHTML=kopfText(text)+`<div class="tafel"><div class="explorer"><div class="ex-leiste"><button class="btn ghost klein-btn" id="hoch" ${d.pfad.length?"":"disabled"}>Eine Ebene zurück</button>
      <div class="ex-pfad">Vereins-Laptop ${d.pfad.map(n=>`<span>›</span> ${n}`).join(" ")}</div></div>
      <div class="ex-inhalt">${namen.map(n=>typeof hier[n]==="string"?`<button class="ex-ordner datei${auf===n?" an":""}" data-f="${esc(n)}"><span>${dico(n,44)}</span>${n}</button>`:`<button class="ex-ordner" data-n="${esc(n)}"><span>${sym("ordner",44)}</span>${n}</button>`).join("")||`<p class="muted" style="grid-column:1/-1">Dieser Ordner ist leer.</p>`}</div></div>
      ${auf?`<div class="fenster"><div class="f-kopf">${dico(auf,20)} ${esc(auf)}</div><p>${hier[auf]}</p></div>`:""}
      <div class="eing" style="margin-top:14px"><input type="text" id="cw" placeholder="Codewort" autocomplete="off" spellcheck="false" maxlength="20" value="${esc(d.v||"")}"></div></div>${MLD}`;
    el.querySelector("#hoch").onclick=()=>{d.pfad.pop();d.auf=null;ctx.speichern();zeichne()};
    el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{d.pfad.push(b.dataset.n);d.auf=null;ctx.speichern();zeichne()});
    el.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{d.auf=b.dataset.f;ctx.speichern();zeichne()});
    const inp=el.querySelector("#cw");inp.oninput=()=>{d.v=inp.value;ctx.speichern()};
    inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("weiter")?.click()}};
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;const v=(d.v||"").trim().toUpperCase();
    if(!v){meldung(el,false,"Folge den Hinweisen. Das Codewort steht in der letzten Datei.");return false}
    if(v===code){ctx.geschafft(punkte);zeichne();return true}
    if(d.falsch!==v){ctx.fehler();d.falsch=v;ctx.speichern()}
    meldung(el,false,"Das ist nicht das Codewort. Lies den letzten Hinweis noch einmal genau.");return false};
  ctx.loesung=()=>{d.v=code;zeichne()};
}}}

/* Ordner des Trainers mit Dateien (für die Laptop-Spiele) */
const VEREIN2={"Bilder":{"Verein":{"Sammelkarten":{"Saison 2026":{"sammelkarte-nr7.jpg":""},"Saison 2025":{"sammelkarte-nr3.jpg":""}},"Mannschaftsfoto":{"mannschaftsfoto-2026.jpg":""}},"Privat":{}},
  "Dokumente":{"Verein":{"Aufstellungen":{"aufstellung-samstag.docx":""},"Training":{"training-plan-november.docx":""},"Turniere":{"turnier-mai.pdf":""}},"Privat":{}},
  "Musik":{"Kabine":{"kabinen-playlist.mp3":""}},"Videos":{"Verein":{"Tore":{"elfmeter-finale.mp4":""},"Training":{"dribbeln.mp4":""}},"Privat":{}}};
const POKAL={"lies-mich.txt":"Der Pokal ist weg. Wer ihn sucht, beginnt dort, wo die Tore liegen.",
  "Videos":{"Tore":{"hinweis-1.txt":"Gut gefunden. Jetzt zu den Bildern. Schau in die älteste Saison.","freistoss-tor.mp4":"Das Video läuft. Schönes Tor, aber kein Hinweis."},"Training":{}},
  "Bilder":{"Saison 2026":{"notiz.txt":"Falsche Spur. Hier ist nichts."},"Saison 2025":{},"Saison 2024":{"hinweis-2.txt":"Fast da. Geh zu Dokumente, dann Turniere, dann Pokal."}},
  "Dokumente":{"Aufstellungen":{},"Turniere":{"Liga":{"tabelle.txt":"Platz 3. Aber kein Pokal."},"Pokal":{"geheim.txt":"Der Pokal steht im Schrank vom Platzwart. Das Codewort heißt FLANKE."}}}};

station({
  id:"ordner",nr:3,ico:"📁",titel:"Ordnung im Computer",kapitel:"fit",
  kurz:"Dateien, Ordner und Pfade – damit du alles wiederfindest",
  klp:"Informatiksysteme: Dateien und Ordner verwalten (anlegen, benennen, kopieren, verschieben, löschen), Dateitypen an der Endung erkennen, Pfade lesen (hierarchische Ordnerstruktur), Dateien suchen und sortieren",
  /* Seit 02.12.2026 abends: alle Teile als Spiele auf dem Laptop (00-spiele.js, 00-spiele2.js). Reihenfolge und Punkte wie vorher,
     damit laufende Stände der Kinder passen. Den Auftrag sagt das Tier; der Merksatz kommt nach dem Lösen. */
  schritte:[
    ordnerSpiel({titel:"Chaos auf dem Laptop",punkte:10,
      auftrag:"Zieh jede Datei in den richtigen Ordner!",
      ordner:[["b","Bilder"],["v","Videos"],["m","Musik"],["d","Dokumente"]],
      dateien:["mannschaftsfoto.jpg","sammelkarte-nr7.png","fallrueckzieher.mp4","elfmeter-finale.mp4","torjubel.mp3","kabinen-playlist.mp3","aufstellung-samstag.docx","turnier-mai.pdf"].map((n,i)=>[n,"bbvvmmdd"[i]]),
      merke:"Das Ende nach dem Punkt heißt <b>Dateiendung</b>."}),
    endungDoktor({titel:"Der Datei-Doktor",punkte:15,
      auftrag:"Zieh die richtige Medizin auf die Datei!",
      dateien:[{name:"fallrueckzieher",echt:".mp4"},{name:"aufstellung-samstag",echt:".docx"},{name:"torjubel",echt:".mp3"},{name:"mannschaftsfoto",echt:".jpg"}],
      merke:"Die Endung sagt dem Computer, welches <b>Programm</b> die Datei öffnet."}),
    endungMemory({titel:"Endungs-Memory",punkte:10,
      auftrag:"Finde die Paare!",
      paare:[[".jpg","Foto","🖼️"],[".mp4","Video","🎬"],[".mp3","Lied","🎵"],[".docx","Word-Text","📝"],[".pdf","Blatt zum Drucken","📄"],[".exe","Programm","⚙️"]],
      merke:"Eine <b>.exe</b> startet ein Programm. Öffne nie eine .exe von Fremden."}),
    eindringling({titel:"Wer gehört nicht hierher?",punkte:10,
      auftrag:"Welche Datei passt nicht? Klick sie raus!",
      runden:[{ordner:["Videos","Tore"],dateien:["torjubel.mp3","freistoss-tor.mp4","elfmeter-finale.mp4","fallrueckzieher.mp4"]},
        {ordner:["Bilder","Sammelkarten"],dateien:["aufstellung-pokal.docx","sammelkarte-nr7.jpg","sammelkarte-nr10.png","sammelkarte-nr3.jpg"]},
        {ordner:["Musik","Kabine"],dateien:["mannschaftsfoto.jpg","kabinen-playlist.mp3","torjubel.mp3","vereinslied.mp3"]},
        {ordner:["Dokumente","Turniere"],dateien:["turnier-video.mp4","turnier-mai.pdf","turnier-juni.docx","spielplan.pdf"]}],
      merke:"In einen Ordner gehören Dateien, die <b>zusammenpassen</b>."}),
    ordnerReise({titel:"Das Torvideo",punkte:10,baum:VEREIN2,ziel:["Videos","Verein","Tore"],datei:"freistoss-tor.mp4",hilfe:true,
      auftrag:"Speichere freistoss-tor.mp4 in: <b>Videos › Verein › Tore</b>",
      merke:"Ein <b>Ordner</b> kann Dateien und weitere Ordner enthalten – wie Schubladen im Schrank."}),
    ordnerReise({titel:"Die Aufstellung",punkte:10,baum:VEREIN2,ziel:["Dokumente","Verein","Aufstellungen"],datei:"aufstellung-pokal.docx",
      auftrag:"Wohin gehört aufstellung-pokal.docx? Speichere sie dort!",
      merke:"Oben im Fenster siehst du immer, <b>wo</b> du gerade bist."}),
    ordnerReise({titel:"Die Sammelkarten",punkte:15,baum:VEREIN2,ziel:["Bilder","Verein","Sammelkarten","Saison 2026"],datei:"sammelkarte-nr10.jpg",
      auftrag:"Speichere sammelkarte-nr10.jpg in <b>Saison 2026</b>!",
      merke:"Mit <b>‹</b> gehst du einen Ordner zurück."}),
    pfadDetektiv({titel:"Einen Pfad lesen",punkte:10,baum:VEREIN2,pfad:["Videos","Verein","Training"],datei:"dribbeln.mp4",
      auftrag:"In welchem Ordner liegt <b>dribbeln.mp4</b>?",
      merke:"Der Weg zu einer Datei heißt <b>Pfad</b>. Die Datei liegt im <b>letzten</b> Ordner."}),
    ordnerReise({titel:"Die Karte Nummer 7",punkte:10,baum:VEREIN2,modus:"finden",ziel:["Bilder","Verein","Sammelkarten","Saison 2026"],datei:"sammelkarte-nr7.jpg",
      auftrag:"Finde sammelkarte-nr7.jpg und öffne sie!",
      merke:"Du bist den Pfad <b>Bilder › Verein › Sammelkarten › Saison 2026</b> gegangen."}),
    ordnerTiefe({titel:"Wie tief liegt die Datei?",punkte:10,pfad:["Bilder","Verein","Sammelkarten","Saison 2026"],datei:"sammelkarte-nr7.jpg",antwort:4,
      auftrag:"Wie viele Ordner bis sammelkarte-nr7.jpg?",
      merke:"Jeder Ordner im Pfad ist eine <b>Ebene</b> tiefer."}),
    suchBlitz({titel:"Such-Blitz",punkte:15,dateien:DATEIEN,
      auftrag:"Benutze die Suche!",
      fragen:[{frage:"Wie viele Videos gibt es? Such nach <b>.mp4</b>.",zahl:true,optionen:[2,3,4,5,6],antwort:["4"],tipp:"Tippe .mp4 ins Suchfeld und zähl, was übrig bleibt."},
        {frage:"Such nach <b>turnier</b>. Tippe die Datei vom Turnier im <b>Mai</b> an.",antwort:["turnier-mai.pdf"],tipp:"Such nach turnier. Im Namen steht der Monat."},
        {frage:"Wie viele Dateien haben <b>training</b> im Namen?",zahl:true,optionen:[1,2,3,4,5],antwort:["3"],tipp:"Such nach training und zähl alle Treffer."},
        {frage:"Such nach <b>.jpg</b>. Welches Foto hat einen <b>schlechten Namen</b>?",antwort:["bild.jpg"],tipp:"Bei welchem Namen weißt du nicht, was auf dem Foto ist?"}],
      merke:"Die <b>Suche</b> schaut in alle Ordner. Ein Wort aus dem Namen reicht."}),
    sortDetektiv({titel:"Der Datei-Detektiv",punkte:15,
      auftrag:"Tipp oben auf eine Spalte!",
      dateien:[["aufstellung-samstag.docx","12.11.2026",20261112,"24 KB",24],["elfmeter-finale.mp4","03.06.2026",20260603,"310 MB",310000],["mannschaftsfoto-2026.jpg","20.08.2026",20260820,"4 MB",4000],
        ["torjubel.mp3","15.09.2025",20250915,"6 MB",6000],["turnier-mai.pdf","02.05.2026",20260502,"180 KB",180],["notiz.txt","28.10.2026",20261028,"1 KB",1],["training-dribbeln.mp4","09.10.2026",20261009,"95 MB",95000]],
      fragen:[{frage:"Welche Datei ist am <b>größten</b>?",antwort:"elfmeter-finale.mp4",spalte:"g"},{frage:"Welche Datei wurde <b>zuletzt</b> geändert?",antwort:"aufstellung-samstag.docx",spalte:"d"},
        {frage:"Welche Datei ist am <b>kleinsten</b>?",antwort:"notiz.txt",spalte:"g"},{frage:"Welche Datei ist die <b>älteste</b>?",antwort:"torjubel.mp3",spalte:"d"}],
      merke:"Videos brauchen am meisten <b>Speicherplatz</b>."}),
    namenCheck({titel:"Gute Namen, schlechte Namen",punkte:10,
      auftrag:"Guter oder schlechter Name?",
      karten:[["aufstellung-pokal-2026.docx",true],["Neues Dokument (3).docx",false],["asdfgh.docx",false],["torwart-training-november.pdf",true],["bild.jpg",false],["mannschaftsfoto-2026.jpg",true],["dings.mp4",false],["elfmeter-finale.mp4",true]],
      merke:"Ein guter Name verrät, was <b>drin</b> ist."}),
    umbenennen({titel:"Du gibst den Namen",punkte:15,
      auftrag:"Gib der Datei einen guten Namen!",
      runden:[{start:"IMG_2041.jpg",bild:"🧤",was:"Foto vom Torwart",endung:true,pruef:k=>!k.includes("torwart")?"Im Namen soll <b>torwart</b> vorkommen.":!k.endsWith(".jpg")?"Ein Foto endet auf <b>.jpg</b>.":/\s/.test(k)?"Bitte ohne Leerzeichen, zum Beispiel <b>torwart-training.jpg</b>.":null},
        {start:"VID_0007.mp4",bild:"⚽",was:"Video vom Elfmeter",endung:true,pruef:k=>!k.includes("elfmeter")?"Im Namen soll <b>elfmeter</b> vorkommen.":!k.endsWith(".mp4")?"Ein Video endet auf <b>.mp4</b>.":/\s/.test(k)?"Bitte ohne Leerzeichen.":null},
        {start:"Neues Dokument (2).docx",bild:"🎉",was:"Einladung zum Sommerfest",endung:true,pruef:k=>!k.includes("sommerfest")?"Im Namen soll <b>sommerfest</b> vorkommen.":!k.endsWith(".docx")?"Ein Word-Text endet auf <b>.docx</b>.":/\s/.test(k)?"Bitte ohne Leerzeichen.":null}],
      merke:"Schreib Namen klein und mit <b>-</b> statt Leerzeichen."}),
    umbenennen({titel:"Profi-Trick: Umbenennen",punkte:10,
      auftrag:"Benenne die Aufstellung um!",
      runden:[{start:"Neues Dokument (3).docx",bild:"⚽📋",was:"Aufstellung für Samstag",pruef:k=>!k.includes("aufstellung")?"Im Namen soll <b>aufstellung</b> vorkommen.":!k.endsWith(".docx")?"Die Endung <b>.docx</b> muss bleiben.":/\s/.test(k)?"Bitte ohne Leerzeichen.":null}],
      merke:"Profi-Trick: Datei anklicken und <b>F2</b> drücken."}),
    stickMission({titel:"Ab auf den Stick",punkte:20,
      auftrag:"Zieh die Dateien!",
      start:{laptop:["freistoss-tor.mp4","aufstellung-pokal.docx","foto-alt.jpg"],stick:[]},
      missionen:[
        {auftrag:"freistoss-tor.mp4 auf den Stick – <b>und</b> auf dem Laptop lassen!",test:h=>h("laptop","freistoss-tor.mp4")&&h("stick","freistoss-tor.mp4"),zeig:{datei:"freistoss-tor.mp4",ziel:"stick"}},
        {auftrag:"aufstellung-pokal.docx <b>nur noch</b> auf den Stick!",test:h=>h("stick","aufstellung-pokal.docx")&&!h("laptop","aufstellung-pokal.docx"),zeig:{datei:"aufstellung-pokal.docx",ziel:"stick"}},
        {auftrag:"Wirf foto-alt.jpg in den Papierkorb!",test:h=>!h("laptop","foto-alt.jpg")&&h("korb","foto-alt.jpg"),zeig:{datei:"foto-alt.jpg",ziel:"korb"}},
        {auftrag:"Doch behalten! <b>Doppelklick</b> auf den Papierkorb, dann hol foto-alt.jpg zurück.",test:h=>h("laptop","foto-alt.jpg"),zeig:{datei:"foto-alt.jpg",von:"korb",ziel:"laptop"}}],
      merke:"<b>Kopieren</b> macht eine zweite Datei. <b>Verschieben</b> nicht."}),
    korbRettung({titel:"Der volle Papierkorb",punkte:10,
      auftrag:"Hol die Dateien vom Zettel zurück!",
      karten:[["aufstellung-samstag.docx",true],["mannschaftsfoto-2026.jpg",true],["turnier-mai.pdf",true],["elfmeter-finale.mp4",true],
        ["foto-verwackelt.jpg",false,"Verwackelt – das braucht keiner."],["leer.docx",false,"Die Datei ist leer."],["test-test.txt",false,"Nur ein Test."],["aufstellung-samstag-kopie.docx",false,"Eine Kopie – das Original rettest du schon."]],
      merke:"Erst wenn der Papierkorb <b>geleert</b> wird, sind die Dateien wirklich weg."}),
    einsatz({titel:"Hilfe, die Datei ist weg!",punkte:15,
      auftrag:"Hilf dem Trainer!",
      szenen:[{typ:"suche",nachricht:"Hilfe! Ich finde meine <b>Aufstellung</b> nicht mehr! 😱",tun:"Tippe unten: <b>aufstellung</b>",datei:"aufstellung-samstag.docx"},
        {typ:"korb",nachricht:"Oh nein! Ich habe das <b>Mannschaftsfoto</b> gelöscht! 😭",tun:"Öffne den Papierkorb. Hol mannschaftsfoto-2026.jpg raus!",datei:"mannschaftsfoto-2026.jpg",andere:["foto-verwackelt.jpg","test.txt","alte-liste.docx"]},
        {typ:"stick",nachricht:"Ich brauche das <b>Torvideo</b> im Vereinsheim! 🏟️",tun:"Zieh freistoss-tor.mp4 auf den Stick!",datei:"freistoss-tor.mp4"}],
      merke:"Erst <b>suchen</b>, dann im <b>Papierkorb</b> schauen. Mitnehmen mit dem <b>USB-Stick</b>."}),
    neuerOrdner({titel:"Einen neuen Ordner anlegen",punkte:10,name:"Sommerturnier",
      auftrag:"Leg den Ordner <b>Sommerturnier</b> an!",
      merke:"Neuer Ordner: <b>Rechtsklick › Neu › Ordner</b>."}),
    ordnerReise({titel:"Der verschwundene Pokal",punkte:20,baum:POKAL,modus:"raetsel",code:"FLANKE",
      auftrag:"Folge den Hinweisen zum Codewort!",
      merke:"Du kannst dich jetzt in <b>Ordnern</b> zurechtfinden wie ein Detektiv."}),
    Object.assign(luecken({titel:"Merk-Check",punkte:15,
      saetze:["Das Ende nach dem Punkt heißt {Dateiendung}.","Ein {Ordner} enthält Dateien.","Der Weg zu einer Datei heißt {Pfad}.","Gelöschte Dateien liegen im {Papierkorb}.","Mit der {Suche} findest du Dateien schnell."],
      extra:["Drucker","Maus"],
      merke:"Das ist das Wichtigste aus der Station."}),{auftrag:"Letzte Runde! Welches Wort passt in den Satz?"}),
  ],
});
}
