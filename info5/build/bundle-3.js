/* =====================================================================
   „Spielwelt“ – alle Seiten außerhalb der Stationen in einem Look (06.12.2026)
   Diese Datei ist in Informatik 5 und Informatik 7 IDENTISCH. Was sich unterscheidet, steht in APP (app.js).
   Seiten: Eingang der Kinder (Klasse, „keine Stunde“, Tier/Figur wählen), Ergebnis einer Station,
   Lehrer-Anmeldung und Lehreransicht (Reiter Heute · Noten · Stationen · Klasse · Spiele), Kind-Fenster, Noten-Fenster.
   Aussehen: src/welt.css (body.welt).
   ===================================================================== */
const WELT_KF={fit:"#2f9bd6",netz:"#f2643b",daten:"#8a5bd6",algo:"#19b48f",ki:"#e0a21b",ich:"#e0508a",web:"#2f9bd6",projekt:"#f2643b",wdh:"#8a5bd6"};
const kFarbe=(st,i)=>WELT_KF[st.kapitel]||["#2f9bd6","#f2643b","#8a5bd6","#19b48f","#e0a21b","#e0508a"][i%6];
function welt(an=true,art=""){document.body.classList.toggle("welt",an);document.body.classList.toggle("w-lehrer",an&&art==="lehrer")}
const wBild=(n,px=48)=>`<span class="w-bild">${APP.bild(n,px)}</span>`;
const wMaskott=px=>{const b=typeof figurBild==="function"&&APP.maskottTier&&figurBild(APP.maskottTier,px);return b?`<span class="w-bild">${b}</span>`:wEmo(APP.maskottchen,px)};
const wEmo=(e,px)=>`<span class="w-bild w-emo" style="font-size:${px}px">${e}</span>`;
const wKopf=(rechts="",rolle="")=>`<header class="w-top noprint"><div class="w-brand">${LOGO}<span>${APP.name}</span>${rolle?`<em>${rolle}</em>`:""}</div><div class="w-rechts">${rechts}</div></header>`;
const istNacht=()=>{const m=berlin().min;return m<7*60||m>=17*60};
const noteKl=n=>"n"+(parseInt(n)||6);
function wDialog(kl=""){document.querySelectorAll("dialog.w-dlg").forEach(d=>{try{d.close()}catch(e){}d.remove()});
  const d=document.createElement("dialog");d.className="w-dlg "+kl;document.body.append(d);
  d.addEventListener("close",()=>d.remove());d.addEventListener("click",e=>{if(e.target===d)d.close()});return d}
const dialogeZu=()=>document.querySelectorAll("dialog.w-dlg").forEach(d=>{try{d.close()}catch(e){}d.remove()});

/* Vorschau-Leiste für Lehrkräfte (06.12.2026): eine Leiste mit gezeichneten Symbolen statt drei gleicher Pillen */
const W_IC={
  stift:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M13.5 7l3 3" stroke="currentColor" stroke-width="2.1"/></svg>',
  liste:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  ordner:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>',
  karte:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="9" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14.5 10h3.5M14.5 13.5h3.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  runter:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  speichern:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 4h11l3 3v13H5z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M8 4v5h7V4M8 20v-6h8v6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>',
  zurueck:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pfad:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M6 27c0-6 9-4 9-10s-8-5-8-10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="0.1 5.2"/><circle cx="6" cy="27" r="3" fill="#fff"/><path d="M19 4v13" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/><path d="M19 4.5h9l-2.6 3.3 2.6 3.3h-9z" fill="#ffc531" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/><circle cx="19" cy="18" r="2.4" fill="#fff" stroke="#1f2340" stroke-width="1.6"/></svg>',
  spiel:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M9 10h14a6 6 0 0 1 6 6v3.5a4 4 0 0 1-7 2.6L20 20h-8l-2 2.1a4 4 0 0 1-7-2.6V16a6 6 0 0 1 6-6z" fill="#fff" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M10 13.5v5M7.5 16h5" stroke="#1f2340" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="14.6" r="1.7" fill="#f2643b"/><circle cx="24" cy="17.6" r="1.7" fill="#2f6fd6"/></svg>',
  x:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  blatt:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-13 15z" fill="currentColor" opacity=".25"/><path d="M5 19C5 10 10 5 20 4c0 10-5 15-13 15zM5 19l8-8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bericht:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M15 3v4h4M9 12h7M9 16h5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  tuer:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M13 4H6v16h7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M11 12h9M17 8.5l3.5 3.5-3.5 3.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  stern:'<svg class="w-ic-stern" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="#ffc531" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  medaille:'<svg class="w-medaille" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path d="M9 2h5l3 8h-5zM23 2h-5l-3 8h5z" fill="#2f6fd6" stroke="#1f2340" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="20" r="9.5" fill="#ffc531" stroke="#1f2340" stroke-width="2"/><circle cx="16" cy="20" r="5.8" fill="none" stroke="#d9971a" stroke-width="1.6"/><path d="M16 16.2l1.2 2.4 2.6.3-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.3z" fill="#fff"/></svg>',
  auge:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/></svg>',
  neu:'<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5 3.8v4.7h4.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pult:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M7 12l3-3 2.5 2.5L17 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 16v4M8 20.2h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'};
function vsLeiste(reset){return`<nav class="w-vleiste" aria-label="Vorschau"><span class="w-vl-tag">${W_IC.auge}<span>Vorschau<small>für Lehrkräfte</small></span></span>${reset?`<button class="w-vl-k" id="vreset" type="button">${W_IC.neu}Zurücksetzen</button>`:""}<a class="w-vl-k haupt" href="#lehrer">${W_IC.pult}Lehrer-Ansicht</a></nav>`}
/* Namensliste aus Datei laden (Klasse-Reiter und Hinweis „Namen fehlen“) */
async function namenDateiLaden(e){const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.art!==APP.pre+"-namen")throw 0;
  namen={...namen,...(j.namen||{})};namenMerken();if(j.listen){listen={...listen,...j.listen};namenMerken()}toast(`Namensliste geladen: ${Object.keys(j.namen||{}).length} Namen`);lehrerZeigen()}catch(err){toast("Das ist keine Namensliste für "+APP.name)}}
/* Pillen oben rechts auf Kinderseiten (Ergebnis) */
const kindPillen=()=>VS?vsLeiste()
  :sitzung?`<span class="w-pill"><span class="w-mini">${APP.bild(sitzung.tier,24)}</span><b>${esc(tierInfo(sitzung.tier).name)}</b> · ${esc(sitzung.klasse)}</span><button class="w-pill" id="raus">Abmelden</button>`:"";

/* Datenbank nicht erreichbar */
function weltFehler(){welt();$("#app").innerHTML=wKopf()+`<main class="w-eingang"><section class="w-buehne"><div class="w-figur">${wEmo("🔌",72)}</div>
  <div><p class="w-eyebrow">Keine Verbindung</p><h1>Die Seite hat gerade keine Verbindung.</h1><p class="w-unter">Lade die Seite neu. Wenn das nicht hilft, sag ${esc(lk("wem"))} Bescheid.</p>
  <div style="margin-top:14px"><button class="w-btn gross" id="wneu">Neu laden <span class="w-pf">›</span></button></div></div></section></main>`;
  $("#wneu").onclick=()=>location.reload()}

/* ---------- Eingang der Kinder ---------- */
function wegVorschau(){const P=PFAD();if(!P.length)return"";const sp=P.length<=9?P.length:Math.ceil(P.length/2);
  return`<section class="w-karte"><div class="w-k-kopf"><h2>Was dich erwartet</h2><span>${P.length} Stationen · eine nach der anderen</span></div>
    <ol class="w-weg" style="--sp:${sp}">${P.map((st,i)=>`<li class="${i%sp===0?"erst":""}" style="--kf:${kFarbe(st,i)}"><i>${pix(st.id,22)}<em>${APP.nr(st,i)}</em></i><small>${esc(st.titel)}</small></li>`).join("")}</ol></section>`}
const vorschauFuss=()=>db.online?"":`<p class="w-hinweis" style="text-align:center">Vorschau: Alles wird nur in diesem Browser gespeichert.</p>`;

async function seiteKlasse(direkt=true){
  lkKlasse=null;
  let offen=[];try{offen=await db.offeneKlassen()}catch(e){}
  if(direkt&&offen.length===1)return seiteTier(offen[0]);
  dialogeZu();welt();document.body.dataset.seite="kompakt";
  const zu=!offen.length,nacht=zu&&istNacht();
  const karten=[...KLASSEN].sort((a,b)=>(offen.includes(b)-offen.includes(a))).map(k=>{const auf=offen.includes(k),n=auf?null:naechsteKurz(k);
    return`<button class="w-klasse" data-k="${esc(k)}">${auf?`<span class="w-auf">jetzt offen</span>`:""}<b>${esc(k)}</b>
      ${auf?`<small>Hier anmelden</small><strong>Los geht's ›</strong>`:n?`<small>nächste Stunde</small><strong>${esc(n.wann)} · ${esc(n.von)} Uhr</strong>`:`<small>kein Unterricht eingetragen</small>`}</button>`}).join("");
  $("#app").innerHTML=wKopf(`<span class="w-pill">${grussText()} · ${esc(datumHeute())}</span>`)+`<main class="w-eingang">
    <section class="w-buehne${nacht?" nacht":""}">${nacht?`<span class="w-sterne"></span>`:""}
      <div class="w-figur"><span class="w-blase">${zu?(nacht?"Zzz … bis bald!":"Bis gleich!"):"Hallo!"}</span>${wMaskott(78)}</div>
      <div><p class="w-eyebrow">${zu?(KLASSEN.length===1?`Kurs ${esc(KLASSEN[0])} · gerade zu`:"Gerade ist zu"):"Anmelden"}</p><h1>${zu?"Gerade ist keine Informatik-Stunde":`In welche ${APP.klasse} gehst du?`}</h1>
        <p class="w-unter">${zu?`Anmelden kannst du dich ${PUFFER} Minuten vor deiner Stunde. Hier siehst du, wann es weitergeht.`:`Tippe auf deine ${APP.klasse}.`}</p></div></section>
    ${zu&&KLASSEN.length===1?kursBand(KLASSEN[0]):`<div class="w-klassen">${karten}</div>`}
    ${wegVorschau()}${vorschauFuss()}</main>`;
  document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>seiteTier(b.dataset.k));
}

/* Ein fester Kurs (Info7: WP-Kurs bleibt bis Klasse 10): statt einer einsamen Klassen-Kachel ein Kurs-Band */
function kursBand(kl){const n=naechsteKurz(kl),P=PFAD(),r=regelVon(kl),heute=isoTag(new Date());
  let i=P.findIndex((st,j)=>r.modus==="woche"&&inWoche(r,j));
  if(i<0)i=P.findIndex((st,j)=>{const v=wocheVon(r,j).von;return v&&v>=heute});
  const st=i>=0?P[i]:null;
  const zeiten=STUNDENPLAN.filter(x=>x.klasse===kl).sort((a,b)=>a.tag-b.tag||hm(a.von)-hm(b.von)).map(x=>`${TAGKURZ[x.tag]} ${x.von}`).join(" · ");
  return`<div class="w-kurs">
    <section class="w-klasse w-kurs-n"><small>Nächste Stunde</small><b>${n?esc(n.wann):"–"}</b><strong>${n?esc(n.von)+" Uhr":"noch nicht eingetragen"}</strong>${zeiten?`<small class="w-kurs-z">Jede Woche: ${esc(zeiten)}</small>`:""}</section>
    ${st?`<section class="w-karte w-kurs-st" style="--kf:${kFarbe(st,i)}"><small>Dann ist dran</small><div class="w-kurs-st-z"><i>${pix(st.id,30)}</i><span><b>${APP.nr(st,i)}. ${esc(st.titel)}</b><em>${esc(st.kurz||"")}</em></span></div></section>`:""}
  </div>`}

async function seiteTier(klasse){
  lkKlasse=klasse;
  dialogeZu();welt();document.body.dataset.seite="kind";
  $("#app").innerHTML=wKopf(`<span class="w-pill">${APP.klasse} <b>${esc(klasse)}</b></span>${KLASSEN.length>1?`<button class="w-pill" id="zur">Andere ${APP.klasse}</button>`:""}`)+
    `<main class="w-eingang" id="liste"><section class="w-karte"><p class="muted">Einen Moment …</p></section></main>`;
  if($("#zur"))$("#zur").onclick=()=>seiteKlasse(false);
  let r,fehl;try{r=await db.tiere(klasse)}catch(e){fehl=true}
  if(lkKlasse!==klasse||!$("#liste"))return;   // inzwischen woanders
  if(fehl){
    $("#liste").innerHTML=`<section class="w-karte"><div class="w-meldung no">Keine Verbindung. Versuch es gleich noch mal.</div><div class="w-leiste"><button class="w-btn" id="neu">Noch mal</button></div></section>`;
    $("#neu").onclick=()=>seiteTier(klasse);return}
  if(!r.offen){document.body.dataset.seite="kompakt";
    const n=naechsteKurz(klasse),nacht=istNacht();
    const gr=[...new Set(STUNDENPLAN.filter(x=>x.klasse===klasse).map(x=>x.gruppe||0))].sort();
    const zeilen=gr.map(g=>{const z=STUNDENPLAN.filter(x=>x.klasse===klasse&&(x.gruppe||0)===g).sort((a,b)=>a.tag-b.tag||hm(a.von)-hm(b.von));
      return`<div class="w-zeit"><b>${g?"Gruppe "+g:"Unterricht"}</b><span>${z.map(x=>`${TAGNAME[x.tag]} ${x.von}`).join(" und ")}</span></div>`}).join("");
    $("#liste").innerHTML=`<section class="w-buehne${nacht?" nacht":""}" style="grid-template-columns:auto minmax(0,1fr) minmax(0,auto)">${nacht?`<span class="w-sterne"></span>`:""}
        <div class="w-figur"><span class="w-blase">${nacht?"Zzz …":"Gleich!"}</span>${wMaskott(78)}</div>
        <div><p class="w-eyebrow">${APP.klasse} ${esc(klasse)} · gerade zu</p><h1>${n?`Weiter geht es ${esc(n.wann)} um ${esc(n.von)} Uhr`:"Gerade ist keine Stunde"}</h1>
          <p class="w-unter">Anmelden kannst du dich ${PUFFER} Minuten vor deiner Informatik-Stunde.</p>
          <div style="margin-top:14px"><button class="w-btn" id="neu">Noch mal schauen</button></div></div>
        ${zeilen?`<div class="w-zeiten">${zeilen}</div>`:""}</section>${wegVorschau()}${vorschauFuss()}`;
    $("#neu").onclick=()=>seiteTier(klasse);return}
  /* Auf diesem PC war zuletzt dieses Tier angemeldet: groß vorschlagen (die meisten sitzen am selben Platz) */
  const zl=lsGet(APP.pre+"-zuletzt"),zt=zl&&zl.klasse===klasse&&r.liste.find(x=>x.tier===zl.tier&&!x.besetzt&&!x.fremd);
  /* Seit 07.12.2026 Gruppensperre: Figuren der anderen Halbgruppe erscheinen in dieser Stunde gar nicht (Server meldet „fremd“) */
  const liste=r.liste.filter(x=>!x.fremd).sort((a,b)=>a.tier.localeCompare(b.tier,"de"));
  $("#liste").innerHTML=`<section class="w-buehne w-tierkopf flach">
      <div class="w-figur">${wMaskott(58)}</div>
      <div><p class="w-eyebrow">${APP.klasse} ${esc(klasse)} · ${grussText()}</p><h1>${APP.welches}</h1><p class="w-unter">Tippe auf ${APP.deins}.</p></div>
      ${zt?`<div class="w-vorschlag">${wBild(zt.tier,52)}<div><p>Letztes Mal an diesem Platz</p><strong>Bist du ${artikel(zt.tier)} ${esc(tierInfo(zt.tier).name)}?</strong></div><button class="w-btn" id="dasbinich">Ja!</button></div>`:""}</section>
    <section class="w-karte">${liste.length?`<div class="w-tiere">${liste.map(x=>{const t=tierInfo(x.tier);
      return`<button class="w-tier" data-t="${esc(x.tier)}" ${x.besetzt?"disabled":""}>${x.besetzt?`<span class="w-besetzt">besetzt</span>`:""}${wBild(x.tier,60)}<span>${esc(t.name)}</span></button>`}).join("")}</div>`
      :`<p class="muted">In dieser ${APP.klasse} gibt es noch keine ${APP.tiere}. Frag ${esc(lk("wen"))}.</p>`}</section>
    <div id="m" class="w-meldung no"></div>
    <div class="w-fuss"><span>${APP.deinsG} ist grau? Dann sag sofort ${esc(lk("wem"))} Bescheid.</span><span>Du findest ${APP.deins} nicht oder weißt es nicht mehr? Frag ${esc(lk("wen"))}.</span></div>`;
  const listeEl=$("#liste");
  const rein=async(tier,knoepfe)=>{knoepfe.forEach(x=>x.disabled=true);listeEl.dataset.busy="1";
    let r;try{r=await db.anmelden(klasse,tier)}catch(e){r={fehler:"netz"}}
    anmeldeErgebnis(klasse,tier,r,()=>{delete listeEl.dataset.busy;knoepfe.forEach(x=>x.disabled=false)})};
  /* Seit 07.12.2026: Die Auswahl fragt alle 5 Sekunden selbst nach, welche Tiere frei sind.
     Ein graues Tier wird von allein wieder bunt, sobald es frei ist – ohne Neuladen. */
  clearInterval(window._tierPoll);
  window._tierPoll=setInterval(async()=>{
    if(!document.body.contains(listeEl)||sitzung){clearInterval(window._tierPoll);return}
    if(document.hidden||listeEl.dataset.busy)return;
    let r2;try{r2=await db.tiere(klasse)}catch(e){return}
    if(!document.body.contains(listeEl)||listeEl.dataset.busy||!r2||!r2.offen)return;
    (r2.liste||[]).forEach(x=>{const b=[...listeEl.querySelectorAll(".w-tier[data-t]")].find(e=>e.dataset.t===x.tier);if(!b)return;
      if(x.fremd){b.hidden=true;b.disabled=true;return}
      const bes=!!x.besetzt;if(b.disabled===bes)return;b.disabled=bes;const s=b.querySelector(".w-besetzt");
      if(bes&&!s)b.insertAdjacentHTML("afterbegin",`<span class="w-besetzt">besetzt</span>`);if(!bes&&s)s.remove()})},5000);
  if(zt)$("#dasbinich").onclick=()=>rein(zt.tier,[...document.querySelectorAll("#app button")]);
  /* Fremdes Tier? Einmal nachfragen – Kinder tippen gern auf das Tier, das ihnen gefällt */
  document.querySelectorAll(".w-tier[data-t]").forEach(b=>b.onclick=()=>{if(b.disabled)return;
    if(zt&&b.dataset.t===zt.tier)return rein(zt.tier,[...document.querySelectorAll("#app button")]);
    const t=tierInfo(b.dataset.t),dlg=wDialog("w-dlg-mitte");
    dlg.innerHTML=`${wBild(t.name,110)}<h2>Bist du ${artikel(t.name)} ${esc(t.name)}?</h2>
      <p class="muted">Tippe nur auf „Ja“, wenn das <b>${APP.deins}</b> ist. Sonst sammelst du Punkte für jemand anderen.</p>
      <div id="dm" class="w-meldung no" style="margin-top:12px"></div>
      <div class="w-knoepfe gleich"><button class="w-btn zwei" id="nein">Nein, zurück</button><button class="w-btn" id="ja">Ja, das bin ich</button></div>`;
    dlg.showModal();dlg.querySelector("#ja").focus();
    dlg.querySelector("#nein").onclick=()=>dlg.close();
    dlg.querySelector("#ja").onclick=()=>rein(b.dataset.t,[...dlg.querySelectorAll("button")])});
}

function anmeldeErgebnis(klasse,tier,r,nochmal){
  const t=tierInfo(tier);
  if(r.token){dialogeZu();sitzung={klasse,tier,token:r.token};ssSet(APP.pre+"-sitzung",sitzung);lsSet(APP.pre+"-zuletzt",{klasse,tier});staende=r.staende||{};
    /* Liegt auf diesem PC noch ein nicht gesendeter Stand von diesem Tier? Dann jetzt nachreichen. */
    const un=(lsGet(APP.pre+"-ungesendet")||[]).find(x=>x.klasse===klasse&&x.tier===tier);
    if(un){Object.entries(un.staende).forEach(([id,p])=>{if(weiterAls(p,staende[id])){staende[id]=p;pushWarte.add(id)}});
      lsSet(APP.pre+"-ungesendet",(lsGet(APP.pre+"-ungesendet")||[]).filter(x=>x!==un&&!(x.klasse===klasse&&x.tier===tier)));setTimeout(hochladen,500)}
    staendeLokal();toast(`Hallo ${t.name}!`);ssSet(APP.pre+"-lz-erinnern",1);location.hash="";render();planLaden();return}
  const T={besetzt:`Diese${APP.tier==="Figur"?" Figur":"s Tier"} ist schon an einem anderen Platz angemeldet. Sag ${lk("wem")} Bescheid.`,zu:`Die ${APP.klasse} ist gerade geschlossen.`,
    unbekannt:`Diese${APP.tier==="Figur"?" Figur":"s Tier"} gibt es nicht mehr.`,fremd:`Diese${APP.tier==="Figur"?" Figur":"s Tier"} gehört zur anderen Gruppe. Nimm ${APP.deins.replace("dein ","dein eigenes ")}! Du weißt es nicht? Frag ${lk("wen")}.`,vergeben:"Das hat sich gerade jemand anderes genommen.",voll:`Die ${APP.klasse} ist voll. Sag ${lk("wem")} Bescheid.`,netz:"Keine Verbindung. Versuch es noch mal."};
  const m=document.querySelector("dialog[open] #dm")||$("#m");if(m){m.textContent=T[r.fehler]||"Das hat nicht geklappt.";m.scrollIntoView?.({block:"center",behavior:"smooth"})}
  if(r.fehler==="netz")nochmal();else if(r.fehler==="vergeben"||r.fehler==="besetzt"||r.fehler==="unbekannt"||r.fehler==="fremd")setTimeout(()=>seiteTier(klasse),r.fehler==="fremd"?4500:2800);else nochmal();
}

/* ---------- Ergebnis einer Station ---------- */
function seiteErgebnis(st,prog){
  aufraeumen();welt();
  const bw=bewertung(st,prog),z=bw.z,offen=VS?[]:verbesserbar(st,prog);
  const teile=offen.length===1?"den einen Teil":`die ${offen.length} Teile`;
  const name=VS?"Lehrkraft":tierInfo(sitzung.tier).name;
  const titel=z==="+"?`Mission erfüllt, ${name}!`:z==="o"?`Gut gemacht, ${name}!`:`Station beendet, ${name}.`;
  const fz=Object.values(prog.fehler||{}).reduce((a,b)=>a+b,0);
  const meld=[prog.gestoppt&&!bw.lehrer?`<div class="w-meldung">Die Zeit war um. Deine Note zählt, was du bis dahin geschafft hast.</div>`:"",
    bw.lehrer?`<div class="w-meldung">Diese Note hat ${esc(lk("wer"))} festgelegt.</div>`:"",
    bw.stern?`<div class="w-meldung gelb">⭐ ${esc(lkSatz("wer"))} hat gesehen, wie viel Mühe du dir gegeben hast. Darum ist deine Note eine Stufe besser.</div>`:""].filter(Boolean).join("");
  const spiel=!VS&&z==="+"&&spielZeit();
  $("#app").innerHTML=wKopf(kindPillen())+`<main class="w-eingang w-mitte">
    <div class="w-erg">
      <section class="w-buehne"><div class="w-figur"><span class="w-blase">${z==="+"?"Juhu!":z==="o"?"Gut!":"Dranbleiben!"}</span>${VS?wEmo("🧑‍🏫",84):wBild(sitzung.tier,96)}</div>
        <div><p class="w-eyebrow">Ergebnis · ${esc(st.titel)}</p><h1>${esc(titel)}</h1><p class="w-unter">${ZEICHEN_TEXT[z]||""}</p></div>
        <div class="w-stempel ${z==="+"?"plus":z==="o"?"mitte":"minus"}" aria-label="Note ${bw.note}"><span>Note heute</span><b>${z}</b><small>Note ${bw.note}</small></div></section>
      <section class="w-karte"><div class="w-zahlen">
        <div class="w-zahl"><small>Punkte</small><b>${summe(prog)} <i>von ${wertMax(st,prog)} · ${bw.pz} %</i></b></div>
        <div class="w-zahl"><small>Fehlversuche</small><b>${fz}</b></div>
        <div class="w-zahl"><small>Gearbeitet</small><b>${zeit(prog.aktiv)}</b></div>
        <div class="w-zahl"><small>Fertig am</small><b style="font-size:1.15rem;line-height:1.5">${new Date(prog.fertig).toLocaleString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</b></div></div>
        ${meld?`<div style="display:grid;gap:8px;margin-top:10px">${meld}</div>`:""}
        <div class="w-zeig"><span aria-hidden="true">🙋</span><div>Zeig dieses Ergebnis ${esc(lk("wem"))}.${st.kreativ?` Die Note für Kreativität gibt ${esc(lk("wer"))}.`:""}</div></div></section>
    </div>
    ${st.ergebnis?`<section class="w-karte">${st.ergebnis(prog.daten)}</section>`:""}
    <div class="w-leiste noprint">${offen.length?`<p class="w-hinweis">Du kannst deine Note verbessern: Du machst nur ${teile} noch einmal, bei denen du Punkte verloren hast. Deine Punkte können dabei nur mehr werden.</p>`:""}
      <button class="w-btn zwei" id="zur">${VS?"Zur Übersicht":"Zu deinem Weg"}</button>
      ${VS?`<button class="w-btn zwei" id="vnochmal">Station noch mal</button>`:""}
      ${offen.length?`<button class="w-btn${spiel?" zwei":""}" id="besser">Note verbessern</button>`:""}
      ${spiel?`<button class="w-btn" id="spielen">Zum Spielplatz</button>`:""}</div></main>`;
  kopfAktiv();
  if(z==="+"&&typeof agentKonfetti==="function")try{agentKonfetti(70)}catch(e){}
  if(st.nachErgebnis)st.nachErgebnis(prog.daten);
  $("#zur").onclick=()=>location.hash=home();
  if($("#besser"))$("#besser").onclick=()=>{
    if(!prog.erst)prog.erst={p:summe(prog),pz:bw.pz};   // erstes Ergebnis merken – die Lehrkraft sieht „vorher → jetzt“
    prog.daten=prog.daten||{};offen.forEach(k=>{prog.daten[k]={}});
    prog.verb={offen,punkte:{},fehler:{},schritt:offen[0]};prog.versuch=(prog.versuch||1)+1;
    laufend={st,prog};speichern(true);welt(false);seiteStation(st);scrollTo(0,0)};
  if($("#spielen"))$("#spielen").onclick=()=>{location.hash=home();setTimeout(()=>document.querySelector(".sn-spiele,.spielplatz")?.scrollIntoView({behavior:"smooth"}),100)};
  if($("#vnochmal"))$("#vnochmal").onclick=()=>{delete vStaende[st.id];laufend=null;welt(false);seiteStation(st)};
}

/* =====================================================================
   Lehreransicht
   ===================================================================== */
let lTab=lsGet(APP.pre+"-ltab")||"heute";
const L_TABS=[["heute","Heute"],["noten","Noten"],["stationen","Stationen"],["klasse","Klasse & Namen"],["spiele","Spiele & Belohnungen"]];

async function seiteLehrer(){
  laufend=null;clearInterval(lTimer);
  if(!(await db.lSitzung()))return lehrerLogin();
  welt(true,"lehrer");document.body.dataset.seite="lehrer";
  $("#app").innerHTML=`<div class="w-lkopf">${wKopf("","Lehrkraft")}</div><section class="w-karte"><p class="muted">Lade …</p></section><div id="lb"></div>`;
  try{lProfil=await db.lProfil()}catch(e){lProfil=null}
  if(lProfil?.start)return ersteAnmeldung();   // Startpasswort: erst ein eigenes festlegen, vorher werden keine Namen gesichert
  if(!lProfil)return lehrerLogin();
  // Das gemeinsame Portal bleibt bis zur erfolgreichen Profilprüfung geschlossen.
  window.dispatchEvent(new Event("if5-teacher-authenticated"));
  if(lProfil){lsSet("if5-lprofil",{anrede:lProfil.anrede,name:lProfil.name});await namenBesitzer(lProfil.id)}
  if(db.online&&!lPlanGesendet&&lProfil?.chef){try{await db.lPlanUebertragen();lPlanGesendet=true}catch(e){toast("Stundenplan konnte nicht übertragen werden")}}
  await namenHolen();
  await lehrerLaden();
  lTimer=setInterval(()=>{if(location.hash==="#lehrer"&&!document.hidden&&!document.activeElement?.matches("input,textarea,select")&&!document.querySelector("dialog[open]"))lehrerLaden()},20000);
}

function lehrerLogin(){
  welt();document.body.dataset.seite="login";
  $("#app").innerHTML=`<main class="w-login"><section class="w-karte">
    <div class="w-brand" style="margin-bottom:6px">${LOGO}<span>${APP.name}</span><em>Lehrkraft</em></div>
    <h1 style="font-size:1.9rem;margin-top:8px">Willkommen zurück</h1><p class="muted">Melde dich mit deinem Lehrer-Konto an.</p>
    <form id="f"><label for="e">E-Mail</label><input type="text" id="e" autocomplete="username" inputmode="email">
      <label for="p">Passwort</label><input type="password" id="p" autocomplete="current-password">
      <button class="w-btn gross">Anmelden</button><div id="m" class="w-meldung no" style="margin-top:12px"></div></form>
    <details class="w-mehr" style="margin-top:14px"><summary>Passwort vergessen?</summary><p class="w-hinweis" style="margin-top:8px">Wer dir den Zugang gegeben hat, kann dir ein neues Startpasswort geben. Damit meldest du dich an und legst dir wieder ein eigenes fest. Klassen und Noten bleiben erhalten.</p></details></section>
    <p class="w-hinweis" style="text-align:center;margin-top:14px"><a class="w-link" href="${APP.schueler()}">Zur Schüler-Seite</a> · Version ${VERSION}</p></main>`;
  $("#f").onsubmit=async e=>{e.preventDefault();try{await db.lAnmelden($("#e").value.trim(),$("#p").value);seiteLehrer()}catch(err){$("#m").textContent=/fetch|network/i.test(err.message||"")?"Keine Verbindung. Prüf das Internet.":"Anmeldung fehlgeschlagen. Prüf E-Mail und Passwort."}};
}

/* Note festlegen */
function noteDialog(kid,st,p,name){
  const auto=bewertung(st,{...p,lnote:null}),dlg=wDialog();
  dlg.innerHTML=`<button class="w-x" aria-label="Schließen">✕</button><h2>Note festlegen</h2>
    <p class="muted">${esc(name)} · ${esc(st.titel)}</p>
    <div class="w-meldung" style="margin:12px 0">Note der App: <b>${auto.note}</b> (${auto.pz} %)${p.fertig?"":" · Station noch nicht fertig"}</div>
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">${NOTEN.map(([,n])=>`<button class="w-note ${noteKl(n)}${p.lnote===n?" lehrer":""}" style="height:44px;font-size:1.05rem" data-n="${n}">${n}</button>`).join("")}</div>
    <p class="w-hinweis" style="margin-top:12px">Deine Note ersetzt die Note der App. Das Kind kann sie nicht mehr verändern.${p.fertig?"":" Die Station gilt damit als abgeschlossen."}</p>
    <div class="w-knoepfe">${p.lnote?`<button class="w-btn zwei" data-n="">Wieder Note der App</button>`:""}<button class="w-btn leise" id="nzu">Abbrechen</button></div>`;
  dlg.querySelector(".w-x").onclick=dlg.querySelector("#nzu").onclick=()=>dlg.close();
  dlg.querySelectorAll("[data-n]").forEach(b=>b.onclick=async()=>{const n=b.dataset.n;
    try{await db.lProg(kid,st.id,pr=>{
        if(!n){delete pr.lnote;return}
        pr.lnote=n;delete pr.verb;pr.punkte=pr.punkte||{};
        const pu=Object.values(pr.punkte).reduce((a,x)=>a+x,0),z=zeichenVonIndex(NOTEN.findIndex(([,x])=>x===n));
        if(!pr.fertig){pr.fertig=Date.now();pr.erg={p:pu,max:maxPunkte(st),z,f:Object.values(pr.fehler||{}).reduce((a,x)=>a+x,0)}}
        else pr.erg={...pr.erg,z}});
      dlg.close();toast(n?`Note ${n} festgelegt`:"Es gilt wieder die Note der App");await lehrerLaden()}
    catch(e){toast("Das hat nicht geklappt")}});
  dlg.showModal()}

/* Kind-Fenster: alles zu einem Kind an einer Stelle (ersetzt die alte Zahlen-Abfrage „1 = … 2 = …“) */
function kindDialog(id){
  const d=lDaten,k=d?.kinder.find(x=>x.id===id);if(!k)return;
  const t=tierInfo(k.tier),s=d.staende[k.id]||{},name=namen[k.id]||"",gv=gruppeVon(k),P=PFAD(),gr=gruppenDerKlasse(k.klasse);
  const mitStand=P.filter(st=>s[st.id]),dlg=wDialog("breit");
  dlg.classList.add("kd");
  const bewertet=P.filter(st=>s[st.id]).length,spalten=Math.min(P.length,9);
  dlg.innerHTML=`<button class="w-x" aria-label="Schließen">${W_IC.x}</button>
    <header class="kd-kopf">${wBild(k.tier,64)}
      <div class="kd-wer"><h2>${esc(name||t.name)}</h2><p>${esc(t.name)} · ${APP.klasse} ${esc(k.klasse)}</p>
        <div class="kd-marken">${gv.g?`<span class="kd-gr g${gv.g}">Gruppe ${gv.g}${gv.erkannt?" · erkannt":""}</span>`:""}
          <span class="kd-da${k.besetzt?" an":""}"><i></i>${k.besetzt?"gerade angemeldet":"nicht angemeldet"}</span>${s.profil?.leicht?`<span class="kd-leicht">${W_IC.blatt}Leichter Modus</span>`:""}</div></div></header>
    <section class="kd-teil"><h3 class="kd-h">Stationen<span>${bewertet} von ${P.length} begonnen · Note antippen zum Ändern</span></h3>
      <div class="kd-noten" style="--sp:${spalten}">${P.map((st,i)=>{const p=s[st.id];if(!p)return`<span class="kd-st leer" title="${esc(st.titel)}: noch nicht begonnen"><small>${APP.nr(st,i)}</small><b>–</b></span>`;
        const b=bewertung(st,p);return`<button class="kd-st w-note ${noteKl(b.note)}${b.lehrer?" lehrer":""}${unfertig(p)&&!p.lnote?" vorl":""}" data-ln="${k.id}|${APP.id(st,p)}" title="${APP.nr(st,i)}. ${esc(st.titel)}: ${b.pz} %${unfertig(p)?" (nicht fertig)":""}"><small>${APP.nr(st,i)}</small><b>${b.note}</b>${b.stern?`<em>${W_IC.stern}</em>`:""}</button>`}).join("")}</div>
      <p class="kd-legende"><span><i class="vorl"></i>gestrichelt: noch nicht fertig</span><span><i class="lehrer"></i>Rahmen: von dir festgelegt</span></p></section>
    <section class="kd-raster">
      <div class="kd-karte"><label for="kname"><b>Name</b><small>Sieht nur dein Lehrer-Konto.</small></label>
        <div class="kd-reihe"><input class="w-feld" id="kname" value="${esc(name)}" placeholder="Name eingeben" autocomplete="off"><button class="w-btn zwei klein" id="knameok">Speichern</button></div></div>
      ${gr.length?`<div class="kd-karte"><label for="kgr"><b>Halbgruppe</b><small>${gv.erkannt?"Automatisch erkannt. Auswählen, um sie festzulegen.":"In welcher Stunde arbeitet das Kind?"}</small></label>
        <select id="kgr"><option value="">keine</option>${gr.map(g=>`<option value="${g}" ${gv.g===g&&!gv.erkannt?"selected":""}>${esc(gruppenText(k.klasse,g))}</option>`).join("")}</select></div>`:""}
      <div class="kd-karte kd-zeile"><span class="kd-ic gruen">${W_IC.blatt}</span><div><b>Leichter Modus</b><small>Weniger Runden, mehr Zeit und Hilfe. Das Kind merkt nichts.</small></div>
        <button class="w-schalter" role="switch" aria-checked="${!!s.profil?.leicht}" id="kleicht"><i></i>${s.profil?.leicht?"an":"aus"}</button></div>
      <div class="kd-karte kd-zeile"><span class="kd-ic blau">${W_IC.bericht}</span><div><b>Lernbericht</b><small>Alle Stationen, zum Drucken oder als PDF.</small></div>
        <button class="w-btn zwei klein" id="kbericht">Öffnen</button></div>
      ${k.besetzt?`<div class="kd-karte kd-zeile"><span class="kd-ic">${W_IC.tuer}</span><div><b>Abmelden</b><small>Wenn es sich an einem anderen Platz anmelden muss.</small></div><button class="w-btn zwei klein" id="kfrei">Abmelden</button></div>`:""}
    </section>
    <section class="kd-gefahr"><div class="kd-g-reihe">
      <div class="kd-g-teil"><b>Stand einer Station löschen</b>${mitStand.length?`<div class="kd-reihe"><select id="kst">${mitStand.map(st=>`<option value="${st.id}">${APP.nr(st,P.indexOf(st))}. ${esc(st.titel)}</option>`).join("")}</select><button class="w-btn zwei klein" id="kstweg">Löschen</button></div>`:`<span class="w-tag grau">noch kein Stand</span>`}</div>
      <div class="kd-g-teil"><b>${APP.tier} ganz löschen</b><button class="w-btn rot klein" id="kweg">${APP.tier} löschen</button></div></div>
      <small>Gelöschte Stände und ${APP.tiere} lassen sich nicht zurückholen.</small>
    </section>`;
  const zu=()=>dlg.close();dlg.querySelector(".w-x").onclick=zu;
  dlg.querySelectorAll("[data-ln]").forEach(b=>b.onclick=()=>{const [,stid]=b.dataset.ln.split("|"),st=STATIONEN.find(x=>x.id===stid);if(st)noteDialog(k.id,st,s[stid]||{},name||`${t.emoji} ${t.name}`)});
  dlg.querySelector("#kleicht").onclick=()=>{const an=!s.profil?.leicht;zu();lAktion(async()=>{await db.lProg(k.id,"profil",p=>{p.leicht=an});toast(an?"Leichter Modus an. Gilt ab der nächsten Anmeldung des Kindes.":"Leichter Modus aus.")})};
  if(dlg.querySelector("#kgr"))dlg.querySelector("#kgr").onchange=e=>{zu();lAktion(()=>db.lKindGruppe(k.id,parseInt(e.target.value)||null))};
  if(dlg.querySelector("#kfrei"))dlg.querySelector("#kfrei").onclick=()=>{zu();lAktion(()=>db.lAbmeldenKind(k.id))};
  dlg.querySelector("#kbericht").onclick=()=>lernbericht([k]);
  const nameOk=()=>{const neu=dlg.querySelector("#kname").value.trim().replace(/\s+/g," ");if(neu===name)return zu();
    if(neu&&d.kinder.some(x=>x.id!==k.id&&namen[x.id]===neu))return toast("Diesen Namen gibt es schon.");
    const L=(listen[k.klasse]||[]).filter(x=>x!==name);if(neu){namen[k.id]=neu;L.push(neu)}else delete namen[k.id];listen[k.klasse]=L;
    namenMerken();zu();toast(neu?`Gespeichert: ${neu}`:"Name entfernt.");lehrerZeigen()};
  dlg.querySelector("#knameok").onclick=nameOk;dlg.querySelector("#kname").onkeydown=e=>{if(e.key==="Enter")nameOk()};
  if(dlg.querySelector("#kstweg"))dlg.querySelector("#kstweg").onclick=()=>{const st=STATIONEN.find(x=>x.id===$("#kst").value);
    if(st&&confirm(`Stand „${st.titel}“ von ${name||t.name} löschen?`)){zu();lAktion(()=>db.lStandLoeschen(k.id,st.id))}};
  dlg.querySelector("#kweg").onclick=()=>{if(confirm(`${name||t.name} (${t.name}) mit allen Punkten löschen?`)){zu();if(name)listen[k.klasse]=(listen[k.klasse]||[]).filter(x=>x!==name);delete namen[k.id];namenMerken();lAktion(()=>db.lKindLoeschen(k.id))}};
  dlg.showModal()}

/* Vorschau für Lehrkräfte (#v): klare Übersicht aller Stationen statt Kinder-Startseite (Talib 06.12.: „man hatte direkt den Überblick“) */
function vorschauStart(reset){
  welt();document.body.dataset.seite="";
  const P=PFAD(),G=STATIONEN.filter(s=>s.spiel),jetzt=P.findIndex((st,i)=>regelVon(null).modus==="woche"&&inWoche(regelVon(null),i));
  let kap="",teile=0;
  const gruppen=[];P.forEach((st,i)=>{if(st.kapitel!==kap){kap=st.kapitel;gruppen.push({kap,liste:[]})}gruppen[gruppen.length-1].liste.push([st,i]);teile+=st.schritte.length});
  const karte=(st,i)=>`<button class="w-stk${i===jetzt?" jetzt":""}" data-id="${st.id}" style="--kf:${kFarbe(st,i)}">
      <span class="w-stk-kopf"><span class="w-nr">${APP.nr(st,i)}</span>${pix(st.id,30)}${i===jetzt?`<span class="w-tag">diese Woche</span>`:""}</span>
      <b>${esc(st.titel)}</b><small>${esc(st.kurz||"")}</small><span class="w-stk-fuss">${st.schritte.length} Teile</span></button>`;
  $("#app").innerHTML=wKopf(vsLeiste(true),"Vorschau")+`
    <main class="w-vorschau">
      <section class="w-karte w-v-intro"><div><h1>Alle Stationen</h1><p class="muted">${P.length} Stationen, zusammen ${teile} Teile. Tippe eine Station an, um sie so zu sehen wie die Kinder. In der Vorschau ist alles offen, nichts wird gespeichert.</p></div>
        <div class="w-v-zahlen"><span><b>${P.length}</b>Stationen</span>${G.length?`<span><b>${G.length}</b>Spiele</span>`:""}${jetzt>=0?`<span class="jetzt"><b>${APP.nr(P[jetzt],jetzt)}</b>diese Woche</span>`:""}</div></section>
      <section class="w-v-kap"><h2>Lernpfad<span>${gruppen.map(g=>`<i class="w-v-leg" style="--kf:${kFarbe(g.liste[0][0],g.liste[0][1])}">${esc(KAPITEL_NAME[g.kap]||g.kap||"")}</i>`).join("")}</span></h2>
        <div class="w-stk-raster">${P.map((st,i)=>karte(st,i)).join("")}</div></section>
      <section class="w-v-kap"><h2>Spielplatz<span>ohne Note</span></h2>
        <div class="w-v-spiele">${typeof kampfPlatzKarte==="function"?kampfPlatzKarte(true):""}${G.map(x=>`<button class="w-v-spiel" data-id="${x.id}">${pix(x.id,24)}<b>${esc(x.titel)}</b></button>`).join("")}</div></section>
      <p class="w-hinweis" style="text-align:center;margin-top:18px">Version ${VERSION}</p>
    </main>`;
  document.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>location.hash=basis()+"s/"+b.dataset.id);
  if(typeof kampfPlatzAktiv==="function")kampfPlatzAktiv(true);
  $("#vreset").onclick=()=>{reset();toast("Vorschau zurückgesetzt")};
}

/* Klassenliste: Namen zuteilen, Kind hinzufügen, Liste einfügen */
async function namenZuteilen(kl,kinder,dazu){
  const liste=[...new Set([...(listen[kl]||[]),...kinder.map(k=>namen[k.id]).filter(Boolean),...dazu])];
  listen[kl]=liste;namenMerken();
  const neu=liste.filter(n=>!kinder.some(k=>namen[k.id]===n)),frei=TIERE.map(t=>t[1]).filter(t=>!kinder.some(k=>k.tier===t));
  const ohne=kinder.filter(k=>!namen[k.id]);  /* erst Kinder ohne Namen übernehmen, dann neue anlegen */
  if(neu.length-ohne.length>frei.length){toast(`Zu viele Kinder: Es sind nur noch ${frei.length} ${APP.tiere} frei.`);return false}
  try{for(const n of neu){let id;const k=ohne.shift();
      if(k)id=k.id;else{const t=frei.splice(Math.floor(Math.random()*frei.length),1)[0];id=await db.lKindAnlegen(kl,t)}
      namen[id]=n}
    namenMerken();toast(neu.length?`${neu.length} ${neu.length===1?"Kind hat":"Kinder haben"} ${APP.einTier} bekommen.`:"Liste gespeichert.");await lehrerLaden();return true}
  catch(e){namenMerken();toast("Hat nicht geklappt: "+(e.message||e));await lehrerLaden();return false}}
function kindNeuDialog(kl,kinder){
  const frei=TIERE.map(t=>t[1]).filter(t=>!kinder.some(k=>k.tier===t)),dlg=wDialog(),gr=gruppenDerKlasse(kl);let ng=gr[0]||null;
  let wahl=frei[Math.floor(Math.random()*frei.length)];
  dlg.innerHTML=`<button class="w-x" aria-label="Schließen">✕</button><h2>Kind hinzufügen</h2>
    ${frei.length?`<label class="w-label">Name<input class="w-feld" id="nname" placeholder="Vorname oder Vor- und Nachname" autocomplete="off"></label>
    <p class="w-label" style="margin-top:12px">${APP.deinsG.replace(/^Dein/,"Sein")} <small class="muted">(zufällig gewählt, zum Wechseln antippen)</small></p>
    ${gr.length?`<div class="ei-seg" id="ngr" style="margin:12px 0 0">${gr.map((g,i)=>`<button type="button" data-g="${g}" class="${i===0?"an":""}">${esc(gruppenText(kl,g,true))}</button>`).join("")}</div>`:""}
    <div class="w-tierwahl">${frei.map(t=>`<button class="w-tw${t===wahl?" an":""}" data-t="${esc(t)}" title="${esc(t)}">${wBild(t,34)}<small>${esc(t)}</small></button>`).join("")}</div>
    <div class="w-leiste"><span class="w-hinweis" id="nhin"></span><button class="w-btn" id="nok">Hinzufügen</button></div>`
    :`<p>Alle ${APP.tiere} sind vergeben.</p>`}`;
  dlg.querySelector(".w-x").onclick=()=>dlg.close();
  dlg.querySelectorAll(".w-tw").forEach(b=>b.onclick=()=>{wahl=b.dataset.t;dlg.querySelectorAll(".w-tw").forEach(x=>x.classList.toggle("an",x===b))});
  dlg.querySelectorAll("#ngr button").forEach(b=>b.onclick=()=>{ng=+b.dataset.g;dlg.querySelectorAll("#ngr button").forEach(x=>x.classList.toggle("an",x===b))});
  const ok=dlg.querySelector("#nok");
  if(ok){const go=async()=>{const n=dlg.querySelector("#nname").value.trim().replace(/\s+/g," ");
      if(!n){dlg.querySelector("#nhin").textContent="Bitte einen Namen eingeben.";return dlg.querySelector("#nname").focus()}
      if(kinder.some(k=>namen[k.id]===n)){dlg.querySelector("#nhin").textContent="Diesen Namen gibt es schon.";return}
      ok.disabled=true;try{const id=(await db.lKinderAnlegen(kl,[{tier:wahl,gruppe:ng}]))[wahl];namen[id]=n;listen[kl]=[...new Set([...(listen[kl]||[]),n])];namenMerken();
        dlg.close();toast(`${n} ist jetzt ${tierInfo(wahl).emoji} ${wahl}.`);await lehrerLaden()}
      catch(e){ok.disabled=false;dlg.querySelector("#nhin").textContent="Hat nicht geklappt: "+(e.message||e)}};
    ok.onclick=go;dlg.querySelector("#nname").onkeydown=e=>{if(e.key==="Enter")go()}}
  dlg.showModal();dlg.querySelector("#nname")?.focus()}
/* Seit 07.12.2026: Figuren, mit denen in der Stunde der ANDEREN Halbgruppe gearbeitet wurde (zwei Kinder teilen sich eine Figur?).
   Grundlage: Beginn und Ende jeder Station. Die Lehrkraft kann einen Fund mit „Passt“ ausblenden (bleibt in diesem Browser). */
function fremdeStunden(kl,kinder){const d=lDaten,ok=new Set(lsGet(APP.pre+"-fremd-ok")||[]),plan=STUNDENPLAN.filter(s=>s.klasse===kl&&s.gruppe),z=[];
  if(!plan.length)return z;
  kinder.forEach(k=>{if(!k.gruppe)return;const s=d.staende[k.id]||{},tage=new Map();
    Object.entries(s).forEach(([id,p])=>{const st=STATIONEN.find(x=>x.id===id);if(!st||st.spiel||!p)return;
      [p.start,p.fertig].forEach(ms=>{if(!ms)return;const t=new Date(ms),m=t.getHours()*60+t.getMinutes();
        const x=plan.find(s=>s.tag===t.getDay()&&s.gruppe!==k.gruppe&&m>=hm(s.von)-PUFFER&&m<hm(s.von)+s.min+30);if(!x)return;
        const tag=t.toLocaleDateString("sv"),key=k.id+"|"+tag;if(ok.has(key))return;
        const e=tages(tage,key,()=>({k,key,tag:t,g:x.gruppe,st:new Set()}));e.st.add(st.titel)})});
    tage.forEach(e=>z.push(e))});
  return z.sort((a,b)=>b.tag-a.tag)}
const tages=(m,key,neu)=>{if(!m.has(key))m.set(key,neu());return m.get(key)};

/* Was heute in der Klasse passiert (für Reiter „Heute“ und die Zahlen oben) */
function heuteZeilen(kl,kinder){const d=lDaten,heute=new Date().toDateString(),z=[];
  kinder.forEach(k=>{const t=tierInfo(k.tier),s=d.staende[k.id]||{};
    PFAD().forEach(st=>{const p=s[st.id];if(!p)return;
      const tag=new Date(p.fertig||p.start||0).toDateString();if(tag!==heute)return;
      const bw=bewertung(st,p),pz=bw.pz,f=p.fehler||{},fGes=Object.values(f).reduce((a,b)=>a+b,0),fHier=f[p.schritt||0]||0,min=Math.round((p.aktiv||0)/60000);
      const sk=Object.keys(p.skip||{}).length,n=st.schritte.length,fertig=!unfertig(p);
      const hinweis=[!p.fertig&&fHier>=3?"hängt an diesem Teil":fertig&&min<15?"sehr schnell fertig":fGes>=12?"viele Fehlversuche":"",sk?`${sk} übersprungen`:""].filter(Boolean).join(" · ");
      z.push({k,name:namen[k.id]||t.name,z:bw.z,note:bw.note,stern:bw.stern,lehrer:bw.lehrer,kid:k.id,sid:APP.id(st,p),erst:p.erst&&p.erst.pz!==pz?p.erst.pz:null,st:st.titel,pz,fertig,
        vorl:!!bw.vorl,teil:Math.min(p.schritt||0,n),n,min,fGes,hinweis,da:k.besetzt})})});
  return z.sort((a,b)=>(b.hinweis?1:0)-(a.hinweis?1:0)||a.name.localeCompare(b.name,"de"))}

/* Stationen öffnen/schließen (Reiter „Stationen“) */
function wStationen(kl){const z=stationenStand(kl),r=regelDerKlasse(kl),P=PFAD();
  return`<section class="w-karte"><div class="w-k-kopf"><h2>Stationen · ${esc(kl)}</h2><span>${z.some(x=>x.hand)?"von dir angepasst":r.modus==="woche"?"öffnen automatisch, eine pro Woche":r.modus==="tag"?"nach jeder Stunde weiter":"alle offen"}</span></div>
    <p class="w-hinweis" style="margin:0 0 12px">${r.modus==="tag"?"Die Kinder machen die Stationen der Reihe nach, pro Stunde beginnt höchstens eine neue. Nichts wird zugemacht, was nicht fertig ist. Mit den Schaltern kannst du einzelne Stationen selbst öffnen oder schließen.":`Jede Woche öffnet automatisch die nächste Station. Ist eine Gruppe schneller, öffne ihr die nächste Station früher: Wer die Station der Woche fertig hat, darf dann weitermachen. Nächste Woche geht es für alle im normalen Takt weiter.`} Startwoche ändern: oben bei „Unterricht“ auf „ändern“.</p>
    <ol class="w-stliste">${z.map(x=>`<li class="w-st${x.hand?" hand":""}${x.auto?" jetzt":""}" style="--kf:${kFarbe(x.st,x.i)}"><span class="w-nr">${APP.nr(x.st,x.i)}</span>${pix(x.st.id,26)}
      <span><b>${esc(x.st.titel)}</b><small>${esc(x.info)}${x.eigen?` · <button class="w-link" style="font-size:.84rem" data-auto="${x.st.id}">wieder wie geplant</button>`:""}</small></span>
      <span class="w-st-sch">${x.teile.map(t=>`<button class="w-schalter" role="switch" aria-checked="${t.offen}" data-st="${x.st.id}" data-g="${t.g}" aria-label="${esc(x.st.titel)}${t.g?" Gruppe "+t.g:""} ${t.offen?"schließen":"öffnen"}"><i></i>${t.g?"Gruppe "+t.g:t.offen?"offen":"zu"}</button>`).join("")}</span></li>`).join("")}</ol></section>`}
function wStationenAktiv(kl){
  const speichern=async(neu,text)=>{document.querySelectorAll(".w-stliste button").forEach(b=>b.disabled=true);
    try{await db.lStationen(kl,neu);toast(text)}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}await lehrerLaden()};
  document.querySelectorAll(".w-stliste [data-st]").forEach(b=>b.onclick=()=>{const x=stationenStand(kl).find(y=>y.st.id===b.dataset.st),g=+b.dataset.g,t=x.teile.find(y=>y.g===g),neu={...regelDerKlasse(kl).stationen};
    const key=g?x.st.id+"@"+g:x.st.id,ziel=!t.offen,klasseV=g?neu[x.st.id]:undefined;
    const planV=klasseV===undefined?x.auto:(klasseV===false?false:klasseV==="frueh"?(x.spaeter||x.auto):true);
    if(ziel===planV)delete neu[key];else neu[key]=ziel?(x.spaeter?"frueh":true):false;
    speichern(neu,`Station ${APP.nr(x.st,x.i)}${g?" · Gruppe "+g:""}: ${ziel?"offen":"zu"}`)});
  document.querySelectorAll(".w-stliste [data-auto]").forEach(b=>b.onclick=()=>{const neu={...regelDerKlasse(kl).stationen},id=b.dataset.auto;
    Object.keys(neu).forEach(key=>{if(key===id||key.startsWith(id+"@"))delete neu[key]});speichern(neu,"Wieder wie geplant")})}

/* Statistik je Teil: Welche Aufgabe ist zu schwer oder unklar? */
function statistikBlock(kl){const P=PFAD();if(!lDaten?.kinder?.length)return"";
  if(!statStation||!P.some(s=>s.id===statStation)){const z=stationenStand(kl),akt=z.find(x=>x.auto)||z.filter(x=>!x.spaeter).pop();statStation=akt?.st?.id||P[0].id}
  const r=statistikDaten(kl,statStation);if(!r)return"";
  const zeilen=r.teile.map(t=>{const pz=t.geloest?Math.round(t.pSum/t.geloest*100):null,fd=t.da?t.fSum/t.da:0;
    const schwer=t.da>=3&&(fd>=2||(pz!=null&&pz<60)||t.skip>=Math.max(2,t.da/4));
    return`<tr class="${schwer?"auff":""}"><td class="c">${t.i+1}</td><td>${esc(t.titel)}</td><td class="c">${t.da}</td><td class="c">${t.geloest}</td>
      <td class="c">${pz==null?"–":pz+" %"}</td><td class="c">${t.da?fd.toFixed(1).replace(".",","):"–"}</td><td class="c">${t.skip||""}</td><td>${schwer?`<span class="w-tag">schwer oder unklar?</span>`:""}</td></tr>`}).join("");
  return`<section class="w-karte" id="statbox"><div class="w-k-kopf"><h2>Welche Teile sind schwer?</h2>
      <div class="w-rechts"><select id="statst">${P.map((s,i)=>`<option value="${s.id}" ${s.id===statStation?"selected":""}>${APP.nr(s,i)}. ${esc(s.titel)}</option>`).join("")}</select>
      <label class="w-schalter" style="cursor:pointer"><input type="checkbox" id="statalle" ${statAlle?"checked":""}> alle Klassen</label><span class="w-zusatz">${r.mit} Kinder mit Stand</span></div></div>
    ${r.mit?`<div class="w-tab-wrap"><table class="w-tab"><thead><tr><th class="c">Teil</th><th>Aufgabe</th><th class="c" title="Kinder, die bis hierhin gekommen sind">erreicht</th><th class="c">gelöst</th><th class="c" title="Durchschnitt der Punkte bei denen, die gelöst haben">Ø Punkte</th><th class="c">Ø Fehler</th><th class="c">übersprungen</th><th></th></tr></thead><tbody>${zeilen}</tbody></table></div>
      <p class="w-hinweis" style="margin-top:8px">Markiert, wenn mindestens 3 Kinder dort waren und im Schnitt 2 oder mehr Fehlversuche hatten, unter 60 % der Punkte bekamen oder viele übersprungen haben.</p>`
      :`<p class="muted">In dieser Station hat noch niemand gearbeitet.</p>`}</section>`}
function statistikAktiv(kl){if(!$("#statbox"))return;
  $("#statst").onchange=e=>{statStation=e.target.value;lehrerZeigen()};$("#statalle").onchange=e=>{statAlle=e.target.checked;lehrerZeigen()}}

/* „Früher öffnen“ (Wert "frueh") wirkt nur, bis die Woche der Station da ist. Danach ist es dasselbe wie der Plan:
   solche Einträge räumt die App beim Laden selbst weg (einmal schreiben), damit nichts mehr als „von dir angepasst“ erscheint. */
let lAufgeraeumt={};
function fruehAufraeumen(kl){const r=regelDerKlasse(kl);if(r.modus!=="woche"||lAufgeraeumt[kl])return;
  const ab=stAb(r.start),heute=isoTag(new Date()),P=PFAD(),neu={...r.stationen};let weg=0;
  Object.entries(r.stationen).forEach(([key,v])=>{if(v!=="frueh")return;const i=P.findIndex(st=>st.id===key.split("@")[0]);
    if(i<0||(ab[i]&&ab[i]<=heute)){delete neu[key];weg++}});
  if(!weg)return;lAufgeraeumt[kl]=true;
  db.lStationen(kl,neu).then(()=>{if(lDaten?.regeln?.[kl])lDaten.regeln[kl].stationen=neu;toast(`Stationen ${kl}: ${weg} früher geöffnete ${weg===1?"Station läuft":"Stationen laufen"} jetzt nach Plan weiter – nichts mehr nötig.`);lehrerZeigen()}).catch(()=>{lAufgeraeumt[kl]=false})}
function lehrerZeigen(){
  welt(true,"lehrer");
  const kopfRechts=`<button class="w-pill" id="lhilfe">Hilfe</button><a class="w-pill" href="#v">Stationen ansehen</a><button class="w-pill" id="lkonto">Konto</button>${db.online?`<button class="w-pill" id="lraus">Abmelden</button>`:""}`;
  const d=lDaten,kl=lKlasse;
  const klassenwahl=`<nav class="w-klassenwahl" aria-label="Klassen">${KLASSEN.map(k=>{const fgk=d.freigaben[k]||{};const auf=offenAus(k,fgk);
    return`<button class="w-kl${k===kl?" an":""}" data-kl="${esc(k)}">${auf?`<i class="w-punkt" title="gerade offen"></i>`:""}${esc(k)} <small>${d.kinder.filter(x=>x.klasse===k).length}</small></button>`}).join("")}
    <button class="w-kl neu" id="kneu">+ ${APP.klasse}</button></nav>`;
  const kopfHtml=`<div class="w-lkopf"><header class="w-top noprint"><div class="w-brand">${LOGO}<span>${APP.name}</span><em>Lehrkraft</em></div>${KLASSEN.length?klassenwahl:""}<div class="w-rechts">${kopfRechts}</div></header></div>`;
  const binde=()=>{$("#lhilfe").onclick=()=>hilfeFenster();$("#lkonto").onclick=()=>kontoFenster();
    if($("#lraus"))$("#lraus").onclick=async()=>{await db.lAbmelden();seiteLehrer()};
    document.querySelectorAll("[data-kl]").forEach(b=>b.onclick=()=>{lKlasse=b.dataset.kl;lsSet(APP.pre+"-lklasse",lKlasse);lehrerZeigen()});
    if($("#kneu"))$("#kneu").onclick=()=>klasseDialog(null)};
  if(!kl){$("#app").innerHTML=kopfHtml+willkommenHtml();binde();$("#kneu2").onclick=()=>klasseDialog(null);return}
  const kinder=d.kinder.filter(k=>k.klasse===kl);
  const fg=d.freigaben[kl]||{},nun=Date.now();
  const offen=offenAus(kl,fg),hand=(fg.zu_bis||0)>nun?"zu":(fg.offen_bis||0)>nun?"offen":null;
  const naechste=naechsteStunde(kl),uhrzeit=ms=>new Date(ms).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
  const info=hand==="offen"?`Von Hand geöffnet bis ${uhrzeit(fg.offen_bis)} Uhr.`:hand==="zu"?`Von Hand geschlossen bis ${uhrzeit(fg.zu_bis)} Uhr.`
    :offen?"Nach Stundenplan offen.":`Nach Stundenplan zu.${naechste?" Nächste Stunde: "+naechste+".":""}`;
  fruehAufraeumen(kl);
  const wocheJetzt=stationenStand(kl).filter(x=>x.auto&&regelDerKlasse(kl).modus==="woche").map(x=>`${APP.nr(x.st,x.i)}. ${x.st.titel}`).join(", ");
  const hz=heuteZeilen(kl,kinder),da=kinder.filter(k=>k.besetzt).length,hilfe=hz.filter(x=>x.hinweis).length,fertigH=hz.filter(x=>x.fertig);
  const kreisNoten=hz.filter(x=>x.fertig||!offen).map(x=>x.note);
  window._noten=hz.map(x=>`${x.name}\t${x.st}\t${x.z} (${x.note}${x.stern?" ⭐":""})${x.fertig?"":" vorläufig"}`).join("\n");
  if(!L_TABS.some(([t])=>t===lTab))lTab="heute";
  const status=`<section class="w-status${offen?" offen":""}">
    <div><h1><i class="w-lampe"></i>${esc(kl)} ist ${offen?"offen":"zu"}</h1><p>${esc(info)}</p>
      <p style="margin-top:2px">${wocheJetzt?`Jetzt dran: <b>${esc(wocheJetzt)}</b> · `:""}Unterricht: ${esc(unterrichtText(kl))} <button class="w-link" id="kaendern">ändern</button></p></div>
    <div class="w-status-knoepfe">${hand?`<button class="w-btn zwei" id="plan">Wieder nach Stundenplan</button>`:""}<button class="w-btn${offen?" zwei":" mint"}" id="frei">${offen?"Jetzt schließen":`Jetzt öffnen (${FREIGABE_MIN} Min.)`}</button></div>
    <div class="w-kpis">
      <button class="w-kpi" data-tab="noten"><b>${da}<small style="font:600 .9rem var(--sans)"> / ${kinder.length}</small></b><span>gerade <br>angemeldet</span></button>
      <button class="w-kpi" data-tab="heute"><b>${fertigH.length}</b><span>heute <br>fertig</span></button>
      <button class="w-kpi${hilfe?" warn":""}" data-tab="heute"><b>${hilfe}</b><span>${hilfe===1?"Kind braucht":"Kinder brauchen"} <br>vielleicht Hilfe</span></button>
      <div class="w-kpi">${kreisNoten.length?notenKreis(kreisNoten):`<b>–</b><span>Noten <br>von heute</span>`}</div>
    </div></section>`;
  const ohneNamen=kinder.length&&!kinder.some(k=>namen[k.id]);
  const namenFehlen=ohneNamen?`<section class="w-namen-fehlen noprint"><span class="w-nf-ic">${W_IC.liste}</span><div><b>Die Namen fehlen noch</b><small>${namenStand==="weg"?"Nach einem neuen Passwort sind sie nur an dem Gerät lesbar, das du sonst benutzt. Melde dich dort einmal an, dann sind sie überall wieder da. Oder trage sie von deiner Spickliste ein.":`Lade einmal deine Namensliste${APP.pre==="if7"?" (Datei <code>WP7-Namensliste.json</code>)":""}. Danach stehen die Namen hier statt „${esc(tierInfo(kinder[0].tier).name)} – wer?“. Sie bleiben nur in deinem Lehrer-Konto.`}</small></div>
    <label class="w-btn"><input type="file" id="laden2" accept=".json" hidden>${W_IC.ordner}Namensliste laden</label></section>`:"";
  const fremd=fremdeStunden(kl,kinder);
  const fremdHtml=fremd.length?`<section class="w-namen-fehlen w-fremd noprint"><span class="w-nf-ic">${W_IC.liste}</span><div><b>Richtiges Kind an ${fremd.length===1?"dieser Figur":"diesen Figuren"}?</b>
      <small>Hier wurde in der Stunde der anderen Gruppe gearbeitet. Vielleicht hat sich ein Kind die falsche Figur genommen. Seit heute geht das nicht mehr: In jeder Stunde sind nur die Figuren der Gruppe wählbar. Stimmt die Gruppe eines Kindes nicht, änderst du sie im Kind-Fenster.</small>
      <ul class="w-fremd-liste">${fremd.slice(0,8).map(e=>`<li>${wBild(e.k.tier,26)}<div class="w-fl-t"><b>${esc(namen[e.k.id]||tierInfo(e.k.tier).name)}</b> (${namen[e.k.id]?esc(tierInfo(e.k.tier).name)+", ":""}Gruppe ${e.k.gruppe}) · ${e.tag.toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"})} in der Stunde von Gruppe ${e.g} · ${esc([...e.st].join(", "))}</div><button class="w-btn zwei klein" data-fremdok="${esc(e.key)}">Passt</button></li>`).join("")}</ul>
      ${fremd.length>8?`<small>… und ${fremd.length-8} weitere</small>`:""}</div></section>`:"";
  const reiter=`<nav class="w-reiter noprint" role="tablist">${L_TABS.map(([t,n])=>`<button role="tab" class="${t===lTab?"an":""}" aria-selected="${t===lTab}" data-tab="${t}">${n}${t==="heute"&&hilfe?`<em>${hilfe}</em>`:""}</button>`).join("")}</nav>`;
  const nk=(x)=>`<button class="w-note ${noteKl(x.note)}${x.lehrer?" lehrer":""}${x.vorl&&!x.lehrer?" vorl":""}" data-ln="${x.kid}|${x.sid}" title="${x.lehrer?"Von dir festgelegt. ":x.vorl?"Nicht fertig: Note nach demselben Maßstab wie alle. Das Kind sieht sie nicht. ":""}Klicken: Note selbst festlegen">${x.note}${x.lehrer?" ✎":""}</button>`;
  let inhalt="";
  if(lTab==="heute"){
    inhalt=startklarHtml(kl,kinder)+(!hz.length?startklarOffen(kl,kinder)?"":`<section class="w-karte w-leer"><span class="w-gross">🌤️</span><div><h2>Noch ist es ruhig</h2><p class="muted">Heute hat in ${esc(kl)} noch niemand gearbeitet. Sobald Kinder anfangen, siehst du hier, wer wo ist und wer Hilfe braucht. Die Seite aktualisiert sich alle 20 Sekunden.</p></div></section>`
    :`<section class="w-karte"><div class="w-k-kopf"><h2>Heute in ${esc(kl)}</h2><div class="w-rechts"><span class="w-zusatz">aktualisiert sich alle 20 Sekunden · Kinder mit Hinweis oben</span><button class="w-btn zwei klein" id="kopie">Noten kopieren</button></div></div>
      <div class="w-tab-wrap"><table class="w-tab w-heute"><thead><tr><th>Kind</th><th>Station</th><th>Stand</th><th class="c">Min.</th><th class="c">Fehler</th><th>Hinweis</th><th class="c" title="Mühe-Stern: hebt die Note um eine Stufe">Mühe</th><th class="c" title="Erreichte Punkte in Prozent. „81 → 93“ heißt: nach dem Verbessern">%</th><th class="c">Note</th></tr></thead><tbody>
      ${hz.map(x=>`<tr class="${x.hinweis?"auff":""}"><td data-k="wer"><button class="w-wer" data-kind="${x.kid}">${wBild(x.k.tier,28)}<span>${esc(x.name)}</span>${x.da?`<i class="w-punkt" style="width:8px;height:8px;border-radius:50%;background:var(--mint)" title="angemeldet"></i>`:""}</button></td>
        <td data-k="st">${esc(x.st)}</td>
        <td data-k="stand"><span class="w-balken${x.fertig?" fertig":""}"><i><u style="width:${x.fertig?100:Math.round(x.teil/x.n*100)}%"></u></i><small>${x.fertig?"fertig ✓":`Teil ${x.teil+1} von ${x.n}`}</small></span></td>
        <td class="c" data-k="min">${x.min}</td><td class="c" data-k="f">${x.fGes}</td>
        <td data-k="hin">${x.hinweis?`<span class="w-tag">${esc(x.hinweis)}</span>`:""}</td>
        <td class="c" data-k="stern"><button class="w-stern${x.stern?" an":""}" data-stern="${x.kid}|${x.sid}" title="${x.stern?"Mühe-Stern wieder wegnehmen":"Mühe-Stern geben: Note eine Stufe besser"}">⭐</button></td>
        <td class="c w-pz" data-k="pz">${x.erst!=null?`${x.erst} → `:""}${x.pz} %</td><td class="c" data-k="note">${nk(x)}</td></tr>`).join("")}</tbody></table></div>
      <details class="w-mehr" style="margin-top:12px"><summary>So entstehen die Noten</summary><p class="w-hinweis" style="margin:8px 0 0 30px">Alle Noten nach einem Maßstab: Punkte im Verhältnis zur ganzen Station. Nicht fertig: höchstens 2−. Wer mindestens 30 Minuten gearbeitet hat, bekommt nicht schlechter als 4 – fertig oder nicht. Nicht fertige Noten siehst nur du (gestrichelt, „vorläufig“). 5 Minuten vor Schluss pausiert die App alle angefangenen Stationen – ohne Note. ⭐ Mühe-Stern: Note eine Stufe besser. Klick auf eine Note: selbst festlegen (✎).</p></details></section>`);
  }
  else if(lTab==="noten"){
    const P=PFAD(),z=stationenStand(kl),jetzt=new Set(z.filter(x=>x.auto).map(x=>x.st.id));
    const zeile=k=>{const s=d.staende[k.id]||{},gv=gruppeVon(k),t=tierInfo(k.tier);
      const zellen=P.map(st=>{const p=s[st.id];if(!p)return`<td class="leer">·</td>`;const pz=prozent(st,p),b=bewertung(st,p),id=APP.id(st,p);
        if(!unfertig(p)||p.lnote)return`<td class="zelle"><button class="w-note ${noteKl(b.note)}${b.lehrer?" lehrer":""}" data-ln="${k.id}|${id}" title="${esc(st.titel)}: ${pz} %${b.lehrer?" · von dir festgelegt":""} · Klicken: Note selbst festlegen">${b.note}${b.stern?"⭐":""}</button><small>${pz} %${p.gestoppt?" · Zeit um":""}</small></td>`;
        if(offen)return`<td class="zelle"><button class="nchip offen" data-ln="${k.id}|${id}" title="Noch nicht fertig (Teil ${(p.schritt||0)+1}). Klicken: Note selbst festlegen">${pz} %</button><small>läuft</small></td>`;
        return`<td class="zelle"><button class="w-note vorl ${noteKl(b.note)}" data-ln="${k.id}|${id}" title="Nicht fertig: Note nach demselben Maßstab wie alle (höchstens 2−; mit mind. 30 Min. Arbeit nicht schlechter als 4). Das Kind sieht sie nicht.">${b.note}${b.stern?"⭐":""}</button><small>${inWoche(regelDerKlasse(k.klasse),P.indexOf(st))?"vorläufig":"nicht fertig"}</small></td>`}).join("");
      const lk=(s.lernzeit||{}).karten||{},ab=Object.keys(lk).filter(n=>lk[n].am).sort();
      return`<tr><td class="sticky"><div class="w-wer"><button class="w-wer" data-kind="${k.id}" title="${esc(t.name)}: Einstellungen">${wBild(k.tier,28)}</button>
          <input type="text" class="vn" data-id="${k.id}" value="${esc(namen[k.id]||"")}" placeholder="${esc(t.name)} – wer?" list="dl-${esc(kl)}" aria-label="Vorname zu ${esc(t.name)}"></div></td>
        <td>${k.besetzt?`<span class="w-tag gruen" title="angemeldet">da</span>`:""}</td>${zellen}
        ${lzAn(kl)?`<td>${ab.length?ab.map(n=>`<span class="w-lz" title="abgegeben am ${new Date(lk[n].am).toLocaleDateString("de-DE")}">${n}</span>`).join(""):`<span class="muted">–</span>`}</td>`:""}
        <td style="white-space:nowrap"><button class="w-mini-btn${s.profil?.leicht?" an":""}" data-leicht="${k.id}" title="${s.profil?.leicht?"Leichter Modus ist AN. Klicken zum Ausschalten.":"Leichter Modus einschalten – das Kind merkt davon nichts"}">${W_IC.blatt}</button> <button class="w-mini-btn" data-kind="${k.id}" aria-label="Mehr zu ${esc(t.name)}">⋯</button></td></tr>`};
    const spalten=P.length+3+(lzAn(kl)?1:0);
    const gruppen=[1,2,0].map(g=>{const ks=kinder.filter(k=>gruppeVon(k).g===g).sort((a,b)=>(namen[a.id]||"~"+a.tier).localeCompare(namen[b.id]||"~"+b.tier,"de"));if(!ks.length)return"";
      return`<tbody>${gruppenDerKlasse(kl).length?`<tr class="w-gr"><th colspan="${spalten}">${g?esc(gruppenText(kl,g)):"Ohne Gruppe"} <span class="muted">· ${ks.length} Kinder</span></th></tr>`:""}${ks.map(zeile).join("")}</tbody>`}).join("");
    inhalt=`<section class="w-karte"><div class="w-k-kopf"><h2>Noten & Stand · ${esc(kl)}</h2><span>Klick auf eine Note: selbst festlegen · ⋯ oder ${APP.tier}: alles zum Kind</span></div>
      ${kinder.length?`<div class="w-tab-wrap"><table class="w-tab w-matrix"><thead><tr><th class="sticky">Kind <span style="text-transform:none;letter-spacing:0;font-weight:600">(Vorname nur bei dir)</span></th><th></th>
        ${P.map((st,i)=>`<th class="stn${jetzt.has(st.id)?" jetzt":""}" title="${esc(st.titel)}"><span>${APP.nr(st,i)}</span></th>`).join("")}${lzAn(kl)?`<th title="Abgegebene Lernzeit-Karten">Lernzeit</th>`:""}<th></th></tr></thead>${gruppen}</table></div>
        <datalist id="dl-${esc(kl)}">${(listen[kl]||[]).filter(n=>!kinder.some(k=>namen[k.id]===n)).map(n=>`<option value="${esc(n)}">`).join("")}</datalist>
        ${(listen[kl]||[]).length?`<p class="w-hinweis" style="margin-top:10px">${kinder.filter(k=>namen[k.id]).length} von ${listen[kl].length} Kindern zugeordnet.${(()=>{const fehlt=listen[kl].filter(n=>!kinder.some(k=>namen[k.id]===n));return fehlt.length&&fehlt.length<=8?" Noch ohne "+APP.tier+": "+fehlt.map(esc).join(", "):""})()}</p>`:""}`
      :`<div class="w-leer" style="padding:8px 0"><span class="w-gross">📝</span><div><h2>Noch keine Kinder in ${esc(kl)}</h2><p class="muted">Trag im Reiter „Klasse & Namen“ die Klassenliste ein, dann bekommt jedes Kind ${APP.einTier}.</p><div style="margin-top:10px"><button class="w-btn" data-tab="klasse">Zur Klassenliste</button></div></div></div>`}</section>`;
  }
  else if(lTab==="stationen"){
    inhalt=`${wStationen(kl)}${statistikBlock(kl)}
      <section class="w-karte plan"><details class="w-mehr"><summary>Lernpfad & Lehrplan – alle ${PFAD().length} Stationen mit Bezug zum Kernlehrplan NRW</summary>
        <ol>${PFAD().map(st=>`<li><b>${esc(st.titel)}</b> <span class="w-tag grau">${KAPITEL_NAME[st.kapitel]||""}</span><br><span class="w-hinweis">${esc(st.kurz)}</span>${st.klp?`<br><span class="w-hinweis">KLP: ${esc(st.klp)}</span>`:""}</li>`).join("")}</ol>
        <p class="w-hinweis">Jede Station ist eine Stunde (60 Min.). Was in der Woche nicht fertig wird, bleibt zu und wird nach dem Geschafften benotet (gleicher Maßstab für alle); fällt die Stunde aus, gibt es für diese Station keine Note. Der Spielplatz (ohne Note) öffnet nur mit einem + in der Station von heute.</p></details></section>`;
  }
  else if(lTab==="klasse"){
    const sich=!db.online?"<b>Vorschau-Modus:</b> Alles liegt nur in diesem Browser."
      :db.hatSchluessel()?"Jede fertige Station wird zusätzlich in ein Protokoll geschrieben, das sich nicht löschen lässt. Die Datenbank sichert sich stündlich selbst (60 Tage zurück). Eine Kopie aller Noten liegt in diesem Browser. Die Namen sehen nur du und dieses Konto: Sie werden mit deinem Passwort verschlüsselt gesichert und sind nach der Anmeldung auf jedem Gerät da. Kinder sehen nur "+APP.tiere+"."+(namenStand==="fehler"?" <b>Die Sicherung hat gerade nicht geklappt.</b>":"")
      :"<b>Melde dich einmal ab und wieder an</b>, dann werden die Namen verschlüsselt bei deinem Konto gesichert. Bis dahin liegen sie nur in diesem Browser.";
    const wartet=(listen[kl]||[]).filter(n=>!kinder.some(k=>namen[k.id]===n));
    const sortName=k=>namen[k.id]||"\uffff"+tierInfo(k.tier).name;
    const kidsS=[...kinder].sort((a,b)=>sortName(a).localeCompare(sortName(b),"de"));
    inhalt=`<div class="w-zwei"><section class="w-karte"><div class="w-k-kopf"><h2>${APP.klasse} ${esc(kl)}</h2><span>${kinder.length} ${kinder.length===1?"Kind":"Kinder"}</span></div>
        ${kinder.length?`<div class="w-kwerk"><input class="w-feld w-suche" id="ksuche" type="search" placeholder="Kind suchen" autocomplete="off"><button class="w-btn klein" id="kplus">＋ Kind</button><button class="w-btn zwei klein" id="klisteauf">Mehrere eintragen</button></div>`:""}
        ${wartet.length?`<div class="w-meldung gelb w-wartet"><span><b>${wartet.length} ${wartet.length===1?"Name wartet":"Namen warten"} noch auf ${APP.einTier}:</b> ${wartet.slice(0,6).map(esc).join(", ")}${wartet.length>6?" …":""}</span><button class="w-btn klein" id="zuteilen">Jetzt zuteilen</button></div>`:""}
        ${kinder.length?`<div class="w-kinder" id="kgrid">${(hatGr=>kidsS.map(k=>{const t=tierInfo(k.tier),n=namen[k.id],gv=gruppeVon(k);
            return`<button class="w-kind${n?"":" ohne"}" data-kind="${k.id}" data-such="${esc(((n||"")+" "+t.name).toLowerCase())}"><span class="w-kbild">${wBild(k.tier,40)}${k.besetzt?`<i class="w-da" title="gerade angemeldet"></i>`:""}</span><span class="w-ktext"><b>${n?esc(n):"ohne Namen"}</b><small>${esc(t.name)}</small></span>${gv.g?`<em class="w-grp g${gv.g}" title="Gruppe ${gv.g}"><small>Gruppe</small>${gv.g}</em>`:hatGr?`<em class="w-grp g0" title="noch keine Gruppe"><small>Gruppe</small>–</em>`:""}</button>`}).join(""))(kidsS.some(k=>gruppeVon(k).g))}</div>
          <p class="w-hinweis" style="margin-top:10px">Tippe auf ein Kind: Namen ändern, Gruppe, leichter Modus oder löschen. Die Namen sieht nur dein Lehrer-Konto, die Kinder sehen nur ${APP.tiere}.</p>`
        :`<div class="w-leer" style="padding:18px 0"><div><h2>Noch keine Kinder in ${esc(kl)}</h2><p class="muted">Tipp die Namen ein oder zieh eine Excel-Liste hinein. Jedes Kind bekommt automatisch ${APP.einTier}.</p>
            <div style="margin-top:12px"><button class="w-btn" id="klisteauf">Kinder eintragen</button></div></div></div>`}
      </section>
      <div class="w-spalte">
        <section class="w-karte"><div class="w-k-kopf"><h2>Unterricht</h2><button class="w-btn zwei klein" id="kaendern2">ändern</button></div><p>${esc(unterrichtText(kl))}</p>
          <p class="w-hinweis" style="margin-top:6px">Anmelden geht ${PUFFER} Minuten vor Beginn, ${STOPP_MIN} Minuten vor Ende stoppt die Station automatisch. Ferien rechnet die App selbst heraus.</p></section>
        <section class="w-karte"><h2 style="margin-bottom:10px">Drucken</h2><div class="w-aktionen">
          <button class="w-aktion" id="druck" ${kinder.length?"":"disabled"}><span>${W_IC.karte}</span><span>Kärtchen als PDF<small>${APP.tiere} für ${esc(kl)} zum Ausschneiden</small></span></button>
          <button class="w-aktion" id="spick" ${kinder.length?"":"disabled"}><span>${W_IC.liste}</span><span>Spickliste<small>welches Kind welches ${APP.tier} hat</small></span></button>
          <button class="w-aktion" id="berichte" ${kinder.length?"":"disabled"}><span>${W_IC.bericht}</span><span>Lernberichte<small>eine Seite pro Kind</small></span></button></div></section>
        <section class="w-karte"><h2 style="margin-bottom:10px">Sichern</h2><div class="w-aktionen">
          <button class="w-aktion haupt" id="notfall"><span>${W_IC.runter}</span><span>Notfall-Datei<small>alle Noten als Tabelle (Excel)</small></span></button>
          <button class="w-aktion" id="sichern"><span>${W_IC.speichern}</span><span>Namensliste sichern<small>als Datei</small></span></button>
          <label class="w-aktion" style="cursor:pointer"><span>${W_IC.ordner}</span><span>Namensliste laden<small>aus einer Datei</small></span><input type="file" id="laden" accept=".json" hidden></label></div>
          <p class="w-hinweis" style="margin-top:10px">${sich}</p></section>
      </div></div>`;
  }
  else if(lTab==="spiele"){
    lsSet(APP.pre+"-kfl-offen",true);
    const mitSt=[],leicht=[],lehrerN=[];
    kinder.forEach(k=>{const s=d.staende[k.id]||{};if(s.profil?.leicht)leicht.push(k);
      PFAD().forEach(st=>{const p=s[st.id];if(!p)return;if(p.stern)mitSt.push([k,st]);if(p.lnote)lehrerN.push([k,st])})});
    const wer=k=>`<button class="w-tag blau" style="border:0;cursor:pointer" data-kind="${k.id}">${esc(namen[k.id]||tierInfo(k.tier).name)}</button>`;
    const mit=kinder.filter(k=>d.staende[k.id]?.spielplatz?.spiele),SP=SPIELE();
    const zahl=(ic,kl_,n,t,txt,leute)=>`<div class="w-bel"><span class="w-bel-ic ${kl_}">${ic}</span><div><b><em>${n}</em> ${t}</b><small>${txt}</small>${leute&&leute.length?`<div class="w-bel-leute">${leute.map(wer).join("")}</div>`:""}</div></div>`;
    /* Spielplatz-Statistik lesbar: pro Spiel ein Balken (wie oft gespielt, wie viele Kinder), darunter wer am meisten spielt */
    const proSpiel=SP.map(x=>{let n=0,kids=0;mit.forEach(k=>{const g=d.staende[k.id].spielplatz.spiele[x.id];if(g){n+=g.n||0;kids++}});return{x,n,kids}}).sort((a,b)=>b.n-a.n);
    const maxN=Math.max(1,...proSpiel.map(o=>o.n));
    const proKind=mit.map(k=>{const sp=d.staende[k.id].spielplatz.spiele;let ms=0,n=0,lieb=null;Object.entries(sp).forEach(([id,g])=>{ms+=g.ms||0;n+=g.n||0;if(!lieb||(g.n||0)>(sp[lieb].n||0))lieb=id});return{k,min:Math.round(ms/60000),n,lieb:SP.find(x=>x.id===lieb)}}).sort((a,b)=>b.min-a.min||b.n-a.n);
    inhalt=`<div class="w-zwei">${typeof kampfLehrerBox==="function"?`<section class="w-karte"><div class="w-k-kopf"><h2 class="w-kopf-ic"><span class="w-kic kampf">${KPZ_SCHWERTER?KPZ_SCHWERTER(24):""}</span>Zufallskämpfe</h2><span class="w-zusatz">ohne Note, nur Abzeichen</span></div>${kampfLehrerBox(kl)}</section>`:""}
      <div class="w-spalte"><section class="w-karte"><div class="w-k-kopf"><h2>Belohnungen & Hilfen in ${esc(kl)}</h2></div>
        <div class="w-bel-raster">
          ${zahl(W_IC.stern,"stern",mitSt.length,mitSt.length===1?"Mühe-Stern":"Mühe-Sterne","Hebt die Note einer Station um eine Stufe. Vergeben im Reiter „Heute“.",[...new Set(mitSt.map(([k])=>k))])}
          ${zahl(W_IC.blatt,"leicht",leicht.length,"im leichten Modus","Weniger Runden, mehr Zeit, mehr Hilfe. Schalten im Kind-Fenster.",leicht)}
          ${zahl(W_IC.stift,"note",lehrerN.length,lehrerN.length===1?"eigene Note":"eigene Noten","Von dir festgelegt, ersetzt die Note der App. Note antippen zum Ändern.",null)}
          ${zahl(W_IC.spiel,"spiel",mit.length,mit.length===1?"Kind war auf dem Spielplatz":"Kinder waren auf dem Spielplatz","Öffnet erst, wenn die Station von heute mit + geschafft ist. Ohne Note.",null)}
        </div></section>
        ${mit.length&&SP.length?`<section class="w-karte"><div class="w-k-kopf"><h2>Spielplatz-Statistik</h2><span class="w-zusatz">nur zur Info</span></div>
          <div class="w-sp-balken">${proSpiel.filter(o=>o.n).map(o=>`<div class="w-spb"><span class="w-spb-name">${pix(o.x.id,18)}${esc(o.x.titel)}</span><span class="w-spb-bar"><i style="width:${Math.round(o.n/maxN*100)}%"></i></span><span class="w-spb-zahl"><b>${o.n}×</b> · ${o.kids} ${o.kids===1?"Kind":"Kinder"}</span></div>`).join("")}</div>
          <h3 class="w-sp-h">Wer spielt am meisten?</h3>
          <div class="w-sp-kinder">${proKind.slice(0,8).map(o=>`<button class="w-sp-kind" data-kind="${o.k.id}">${wBild(o.k.tier,28)}<span><b>${esc(namen[o.k.id]||tierInfo(o.k.tier).name)}</b><small>${o.n}× gespielt${o.lieb?` · am liebsten ${esc(o.lieb.titel)}`:""}</small></span><em>${o.min} Min.</em></button>`).join("")}</div></section>`:""}
      </div></div>`;
  }
  const y=scrollY;
  $("#app").innerHTML=kopfHtml+status+namenFehlen+fremdHtml+reiter+`<div class="w-seite" id="lb">${inhalt}</div><p class="w-hinweis" style="text-align:right;margin-top:14px">${db.online?"":"Vorschau-Modus: Alles liegt nur in diesem Browser. · "}Version ${VERSION}</p>`;
  if($("#laden2"))$("#laden2").onchange=namenDateiLaden;
  scrollTo(0,y);
  binde();
  /* Reiter */
  document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{lTab=b.dataset.tab;lsSet(APP.pre+"-ltab",lTab);lehrerZeigen();const r=$(".w-reiter");if(r&&r.getBoundingClientRect().top<0)r.scrollIntoView({block:"start"})});
  $("#frei").onclick=()=>lAktion(()=>db.lFreigabe(kl,offen?{zu_bis:Date.now()+FREIGABE_MIN*60000}:{offen_bis:Date.now()+FREIGABE_MIN*60000}));
  if($("#plan"))$("#plan").onclick=()=>lAktion(()=>db.lFreigabe(kl,{}));
  $("#kaendern").onclick=()=>klasseDialog(kl);if($("#kaendern2"))$("#kaendern2").onclick=()=>klasseDialog(kl);
  document.querySelectorAll("[data-kind]").forEach(b=>b.onclick=()=>kindDialog(b.dataset.kind));
  document.querySelectorAll("[data-ln]").forEach(b=>b.onclick=()=>{const [id,stid]=b.dataset.ln.split("|"),st=STATIONEN.find(x=>x.id===stid),k=kinder.find(x=>x.id===id);
    if(!st||!k)return;const t=tierInfo(k.tier);noteDialog(id,st,(d.staende[id]||{})[stid]||{},namen[id]||`${t.emoji} ${t.name}`)});
  document.querySelectorAll("[data-stern]").forEach(b=>b.onclick=async()=>{const [id,stid]=b.dataset.stern.split("|"),an=!b.classList.contains("an");
    b.disabled=true;try{await db.lStern(id,stid,an);toast(an?"⭐ Mühe-Stern vergeben":"Mühe-Stern entfernt");await lehrerLaden()}catch(e){b.disabled=false;toast("Das hat nicht geklappt")}});
  document.querySelectorAll("[data-fremdok]").forEach(b=>b.onclick=()=>{lsSet(APP.pre+"-fremd-ok",[...(lsGet(APP.pre+"-fremd-ok")||[]),b.dataset.fremdok]);lehrerZeigen()});
  document.querySelectorAll("[data-leicht]").forEach(b=>b.onclick=()=>{const id=b.dataset.leicht,an=!(d.staende[id]?.profil?.leicht);
    lAktion(async()=>{await db.lProg(id,"profil",p=>{p.leicht=an});toast(an?"Leichter Modus an. Gilt ab der nächsten Anmeldung des Kindes.":"Leichter Modus aus.")})});
  document.querySelectorAll(".vn").forEach(i=>{i.oninput=()=>{const v=i.value.trim();if(v)namen[i.dataset.id]=v;else delete namen[i.dataset.id];namenMerken()};i.onchange=()=>lehrerZeigen()});
  if($("#kopie"))$("#kopie").onclick=async()=>{try{await navigator.clipboard.writeText(window._noten);toast("Noten kopiert. Du kannst sie in eine Tabelle einfügen.")}catch(e){toast("Kopieren hat nicht geklappt")}};
  if(lTab==="stationen"){wStationenAktiv(kl);statistikAktiv(kl)}
  if(lTab==="spiele"&&typeof kampfLehrerAktiv==="function"){$("#kfl")?.setAttribute("open","");kampfLehrerAktiv(kl)}
  if(lTab==="klasse"){
    if($("#druck"))$("#druck").onclick=()=>kaertchenPdf(kl,kinder);
    if($("#spick"))$("#spick").onclick=()=>spicklistePdf(kl,kinder);
    if($("#berichte"))$("#berichte").onclick=()=>lernbericht(kinder);
    $("#notfall").onclick=()=>notfallLaden(false);
    if($("#zuteilen"))$("#zuteilen").onclick=()=>namenZuteilen(kl,kinder,[]);
    document.querySelectorAll("[data-kind]").forEach(b=>b.onclick=()=>kindDialog(b.dataset.kind));
    document.querySelectorAll("#kplus").forEach(b=>b.onclick=()=>kindNeuDialog(kl,kinder));
    document.querySelectorAll("#klisteauf").forEach(b=>b.onclick=()=>kinderFenster(kl));
    if($("#ksuche"))$("#ksuche").oninput=e=>{const q=e.target.value.trim().toLowerCase();
      document.querySelectorAll("#kgrid .w-kind").forEach(b=>b.hidden=!!q&&!b.dataset.such.includes(q))};
    $("#sichern").onclick=()=>{const b=new Blob([JSON.stringify({art:APP.pre+"-namen",gesichert:new Date().toISOString(),namen,listen},null,1)],{type:"application/json"});
      const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`${APP.name.replace(" ","")}-Namensliste-${new Date().toLocaleDateString("sv")}.json`;a.click();URL.revokeObjectURL(a.href)};
    $("#laden").onchange=namenDateiLaden;
  }
}

/* =====================================================================
   Einstieg für Lehrkräfte (29.12.2026): alles, was eine zweite Lehrkraft braucht, um ohne Rückfragen loszulegen.
   Konto mit Startpasswort (keine Mail) · Klasse einrichten (Stundenplan antippen) · Kinder eintragen (tippen, einfügen, Excel) ·
   Startklar-Karte · Spickliste · Hilfe · Konto und Kolleg:innen. Aussehen: src/einstieg.css (Präfix ei-).
   ===================================================================== */
let lProfil=null;

/* Stunden im Raster der Schule (60 Minuten). Andere Zeiten gehen über „andere Uhrzeit“. */
const RASTER=[["1","08:00"],["2","09:05"],["3","10:20"],["4","11:25"],["6","13:40"],["7","14:45"]];
/* Informatik-Stunden laut Raumplan (Jan. 2027), nur als Vorschlag beim Anlegen: [Tag, Beginn] */
const RAUMPLAN={"5A":[[1,"13:40"],[2,"10:20"]],"5C":[[2,"09:05"],[5,"11:25"]]};
const EI_IC={
  haken:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  tabelle:'<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M9 5h21l9 9v29H9z" fill="#fff" stroke="#1f2340" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 5v9h9" fill="#d6f3e4" stroke="#1f2340" stroke-width="2.6" stroke-linejoin="round"/><path d="M15 21h18v15H15zM15 26h18M15 31h18M22 21v15" fill="none" stroke="#19b48f" stroke-width="2.4"/></svg>',
  suche:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'};
const seg=(id,opt,an)=>`<div class="ei-seg" id="${id}" role="group">${opt.map(([v,t])=>`<button type="button" data-v="${esc(v)}" class="${String(v)===String(an)?"an":""}" aria-pressed="${String(v)===String(an)}">${esc(t)}</button>`).join("")}</div>`;
const segAktiv=(dlg,id,fn)=>dlg.querySelectorAll("#"+id+" button").forEach(b=>b.onclick=()=>fn(b.dataset.v));
const eiSchritte=n=>`<ol class="ei-schritte" aria-label="Schritt ${n} von 3">${["Klasse","Kinder","Fertig"].map((t,i)=>`<li class="${i+1<n?"ok":i+1===n?"an":""}"><i>${i+1<n?EI_IC.haken:i+1}</i>${t}</li>`).join("")}</ol>`;
/* Fenster schließen nur über Knöpfe – ein Klick daneben darf keine Eingaben kosten */
function eiFenster(){const d=wDialog("ei");d.addEventListener("click",e=>{if(e.target===d)e.stopImmediatePropagation()},true);return d}
const adresseKinder=()=>location.host+APP_WURZEL.replace(/\/$/,"");

/* ---------- Erster Besuch ohne Klasse ---------- */
function willkommenHtml(){const n=lProfil?.name?`, ${esc((lProfil.anrede+" "+lProfil.name).trim())}`:"";
  return`<section class="w-buehne ei-will"><div class="w-figur"><span class="w-blase">Schön, dass du da bist!</span>${wMaskott(96)}</div>
    <div><p class="w-eyebrow">In etwa 5 Minuten startklar</p><h1>Willkommen${n}!</h1>
      <p class="w-unter">Die Stationen sind fertig. Die App erklärt den Kindern alles, bewertet und zeigt dir, wer Hilfe braucht. Du richtest nur deine Klasse ein.</p>
      <div style="margin-top:16px"><button class="w-btn gross" id="kneu2">Klasse einrichten <span class="w-pf">›</span></button></div></div></section>
    <ol class="ei-dann">${[["Klasse","Im Stundenplan antippen, wann ihr Informatik habt."],["Kinder","Namen eintippen oder Excel-Liste hineinziehen. Jedes Kind bekommt ein Tier."],["Fertig","Kärtchen drucken und in der ersten Stunde austeilen."]]
      .map(([a,b],i)=>`<li class="w-karte"><i>${i+1}</i><div><b>${a}</b><p class="muted">${b}</p></div></li>`).join("")}</ol>
    <p class="w-hinweis" style="text-align:center;margin-top:16px">Erst mal schauen? Oben unter „Stationen ansehen“ kannst du alles ausprobieren, ohne etwas zu verändern.</p>`}

/* ---------- Schritt 1: Klasse anlegen oder ändern ---------- */
/* Erste Woche, in der (ab jetzt) noch eine Stunde liegt und die als Schulwoche zählt */
const wochenAuswahl=()=>schulWochen(montagVon(isoTag(new Date())),10);
function ersteWoche(stunden){const b=berlin(),w=wochenAuswahl();if(!stunden.length)return w[0];
  return w.find(m=>stunden.some(s=>{const d=new Date(m+"T12:00:00");d.setDate(d.getDate()+s.tag-1);const t=isoTag(d);
    return!FERIEN.some(([v,z])=>t>=v&&t<=z)&&(t>b.datum||(t===b.datum&&hm(s.von)>b.min))}))||w[0]}
function klasseDialog(kl){
  const neu=!kl,dlg=eiFenster(),kinder=neu?[]:(lDaten?.kinder||[]).filter(k=>k.klasse===kl);
  const benutzt=kinder.some(k=>Object.keys(lDaten.staende[k.id]||{}).length);
  const r0=neu?null:regelDerKlasse(kl);
  const z={name:kl||"",frei:false,stunden:neu?[]:STUNDENPLAN.filter(x=>x.klasse===kl).map(x=>({...x,gruppe:x.gruppe||0})),geteilt:true,
    modus:r0?.modus||"woche",start:r0?.start||null,lz:neu?false:lzAn(kl),min:60,andere:false,raum:false,fehler:""};
  if(!neu)z.geteilt=z.stunden.some(x=>x.gruppe);
  if(z.stunden.length)z.min=z.stunden[0].min;
  let vergeben={};db.plan().then(p=>{(p?.klassen||[]).forEach(k=>vergeben[k.klasse.toUpperCase()]=k.lk||{});if(neu&&dlg.open)zeigen()}).catch(()=>{});
  const NAMEN=["5A","5B","5C","5D","5E"];
  const norm=n=>String(n).trim().replace(/\s+/g,"").toUpperCase().replace(/^0+(?=\d)/,"");
  const start=()=>z.start||ersteWoche(z.stunden);
  const andereKl=(t,von,min)=>STUNDENPLAN.find(o=>o.klasse!==kl&&o.tag===t&&hm(o.von)<hm(von)+min&&hm(von)<hm(o.von)+o.min);
  const zelle=(t,von)=>{const s=z.stunden.find(x=>x.tag===t&&x.von===von),o=!s&&andereKl(t,von,z.min);
    return o?`<td><span class="ei-z belegt">${esc(o.klasse)}</span></td>`
      :`<td><button type="button" class="ei-z${s?" an g"+(z.geteilt?s.gruppe:0):""}" data-z="${t}|${von}" aria-pressed="${!!s}" aria-label="${TAGNAME[t]} ${von}${s?", gewählt":""}">${s?(z.geteilt?`Gruppe ${s.gruppe}`:"Info"):EI_IC.plus}</button></td>`};
  const tippen=(t,von)=>{const i=z.stunden.findIndex(x=>x.tag===t&&x.von===von);z.fehler="";
    if(i<0){const g=!z.geteilt?0:z.stunden.some(x=>x.gruppe===1)&&!z.stunden.some(x=>x.gruppe===2)?2:1;z.stunden.push({tag:t,von,min:z.min,gruppe:g,ab:g})}
    else if(!z.geteilt)z.stunden.splice(i,1);
    else{const s=z.stunden[i];if(s.ab===undefined)s.ab=s.gruppe;if(s.gruppe!==s.ab)z.stunden.splice(i,1);else s.gruppe=3-s.gruppe}
    z.raum=false};
  function vorschlag(){const p=RAUMPLAN[z.name];if(!neu||!p||(z.stunden.length&&!z.raum))return;
    z.stunden=p.map(([tag,von],i)=>({tag,von,min:60,gruppe:z.geteilt?i%2+1:0}));z.raum=true}
  function zeigen(){
    const reihen=[...RASTER];z.stunden.forEach(s=>{if(!reihen.some(x=>x[1]===s.von))reihen.push(["",s.von])});reihen.sort((a,b)=>hm(a[1])-hm(b[1]));
    const wochen=[...new Set([...(z.start?[z.start]:[]),...wochenAuswahl()])].sort(),st=start(),ende=stAb(st).slice(-1)[0];
    const y=dlg.querySelector(".ei-inhalt")?.scrollTop||0;
    dlg.innerHTML=`<header class="ei-kopf"><div><h2>${neu?"Klasse einrichten":`${esc(kl)} ändern`}</h2>${neu?"":`<p class="w-hinweis">Kinder, Stände und Noten bleiben, wie sie sind.</p>`}</div>${neu?eiSchritte(1):""}<button class="w-x" id="eizu" aria-label="Schließen">${W_IC.x}</button></header>
    <div class="ei-inhalt ei-zwei"><div class="ei-sp">
      ${neu||!benutzt?`<section><h3>Welche Klasse?</h3><div class="ei-chips">${NAMEN.map(n=>{const v=vergeben[n]&&n!==kl;
        return`<button type="button" class="ei-chip${z.name===n&&!z.frei?" an":""}" data-n="${n}" ${v?"disabled":""}><b>${n}</b>${v?`<small>${esc(vergeben[n].name||"vergeben")}</small>`:""}</button>`}).join("")}
        <button type="button" class="ei-chip${z.frei||(z.name&&!NAMEN.includes(z.name))?" an":""}" id="eifrei"><b>andere</b></button></div>
        ${z.frei||(z.name&&!NAMEN.includes(z.name))?`<input class="w-feld" id="einame" maxlength="12" placeholder="zum Beispiel 6A" autocomplete="off" value="${esc(z.name)}" aria-label="Name der Klasse">`:""}</section>`:""}
      <section><h3>Arbeitet ihr in zwei Hälften?</h3>${seg("eiteil",[[1,"Ja, Gruppe 1 und 2"],[0,"Nein, alle zusammen"]],z.geteilt?1:0)}</section>
      <section><h3>Wie geht es von Station zu Station?</h3>${seg("eimod",[["woche","Jede Woche eine"],["tag","Nach jeder Stunde"]],z.modus==="woche"?"woche":"tag")}
        <p class="w-hinweis">${z.modus==="woche"?"Passt, wenn jedes Kind jede Woche Informatik hat.":"Passt, wenn ihr nur alle zwei Wochen oder unregelmäßig Informatik habt."}</p></section>
      ${z.modus==="woche"?`<section><div class="ei-zeile"><h3>Station 1 ab Montag</h3><select id="eistart" aria-label="Startwoche">${wochen.map(w=>`<option value="${w}" ${w===st?"selected":""}>${datumDE(w)}</option>`).join("")}</select></div>
        <p class="w-hinweis">${!neu&&st!==r0.start?"<b>Achtung:</b> Das verschiebt alle Stationen dieser Klasse. ":""}${ende?`Station ${PFAD().length} ist dann ab ${datumDE(ende)} dran, Ferien sind eingerechnet.`:""}</p></section>`:""}
      <section class="ei-zeile"><div><h3>Lernzeit-Karten</h3><p class="w-hinweis">Übungsblätter auf Papier, Lösung kommt in die App. Ohne Blätter: aus.</p></div><button type="button" class="w-schalter" role="switch" aria-checked="${z.lz}" id="eilz"><i></i>${z.lz?"an":"aus"}</button></section>
    </div><div class="ei-sp">
      <section><h3>Wann habt ihr Informatik?</h3><p class="w-hinweis" id="eihin">${z.raum?`Aus dem Raumplan übernommen. Falsch? Einfach umtippen.`:z.geteilt?"Antippen: Gruppe 1, noch mal: Gruppe 2, noch mal: leer.":"Tippe eure Stunden an. Noch mal tippen macht das Feld leer."}</p>
        <table class="ei-plan"><thead><tr><th></th>${[1,2,3,4,5].map(t=>`<th>${TAGKURZ[t]}</th>`).join("")}</tr></thead><tbody>
        ${reihen.map(([nr,von])=>`<tr><th><b>${nr?nr+". Std.":""}</b><small>${von}</small></th>${[1,2,3,4,5].map(t=>zelle(t,von)).join("")}</tr>`).join("")}</tbody></table>
        ${z.andere?`<div class="ei-andere"><select id="aot" aria-label="Tag">${[1,2,3,4,5].map(t=>`<option value="${t}">${TAGNAME[t]}</option>`).join("")}</select><input type="time" id="aov" value="12:50" step="300" aria-label="Beginn"><button type="button" class="w-btn zwei klein" id="aook">Eintragen</button></div>`
          :`<div class="ei-unten"><button type="button" class="w-link" id="eiandere">andere Uhrzeit</button><label>Dauer <select id="eimin">${[...new Set([45,60,90,z.min])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${m===z.min?"selected":""}>${m} Min.</option>`).join("")}</select></label></div>`}</section>
      ${!neu&&!benutzt?`<section class="ei-zeile ei-weg"><p class="w-hinweis">Vertan? Noch hat hier kein Kind gearbeitet.</p><button type="button" class="w-btn leise klein" id="eiweg">Klasse löschen</button></section>`:""}
    </div></div>
    <footer class="ei-fuss"><div id="eim" class="w-meldung no" role="alert">${esc(z.fehler)}</div><button type="button" class="w-btn leise" id="eiab">Abbrechen</button><button type="button" class="w-btn" id="eiok">${neu?"Weiter zu den Kindern":"Speichern"}</button></footer>`;
    dlg.querySelector(".ei-inhalt").scrollTop=y;
    const q=s=>dlg.querySelector(s),auf=(s,f)=>{const e=q(s);if(e)e.onclick=f};
    auf("#eizu",()=>dlg.close());auf("#eiab",()=>dlg.close());
    dlg.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{z.name=b.dataset.n;z.frei=false;z.fehler="";vorschlag();zeigen()});
    auf("#eifrei",()=>{z.frei=true;if(NAMEN.includes(z.name))z.name="";if(z.raum){z.stunden=[];z.raum=false}zeigen();q("#einame").focus()});
    if(q("#einame"))q("#einame").oninput=e=>{z.name=norm(e.target.value);z.fehler="";q("#eim").textContent=""};
    segAktiv(dlg,"eiteil",v=>{z.geteilt=v==="1";z.stunden.forEach((s,i)=>{s.gruppe=z.geteilt?i%2+1:0;delete s.ab});zeigen()});
    segAktiv(dlg,"eimod",v=>{z.modus=v;zeigen()});
    if(q("#eistart"))q("#eistart").onchange=e=>{z.start=e.target.value;zeigen()};
    auf("#eilz",()=>{z.lz=!z.lz;zeigen()});
    dlg.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const [t,v]=b.dataset.z.split("|");tippen(+t,v);zeigen();q(`[data-z="${b.dataset.z}"]`)?.focus()});
    auf("#eiandere",()=>{z.andere=true;zeigen()});
    if(q("#eimin"))q("#eimin").onchange=e=>{z.min=+e.target.value;z.stunden.forEach(s=>s.min=z.min);zeigen()};
    auf("#aook",()=>{const t=+q("#aot").value,v=q("#aov").value;if(!/^\d\d:\d\d$/.test(v))return q("#aov").focus();
      if(!z.stunden.some(x=>x.tag===t&&x.von===v))tippen(t,v);z.andere=false;zeigen()});
    auf("#eiweg",async()=>{if(!confirm(`Klasse ${kl}${kinder.length?` mit ${kinder.length} Kindern`:""} löschen?`))return;
      try{if(!(await db.lKlasseLoeschen(kl))){z.fehler="In dieser Klasse wurde schon gearbeitet. Sie lässt sich nicht mehr löschen.";return zeigen()}
        kinder.forEach(k=>delete namen[k.id]);delete listen[kl];namenMerken();lsDel("if5-entwurf-"+kl);dlg.close();toast(`Klasse ${kl} gelöscht.`);await lehrerLaden()}
      catch(e){z.fehler="Hat nicht geklappt: "+(e.message||e);zeigen()}});
    auf("#eiok",speichern)}
  async function speichern(){
    const f=t=>{z.fehler=t;zeigen()},name=norm(z.name),knopf=dlg.querySelector("#eiok");
    if(!name)return f("Wähle zuerst deine Klasse.");
    if(!/^[0-9A-ZÄÖÜ][0-9A-ZÄÖÜ-]{0,11}$/.test(name))return f("Der Name darf nur Buchstaben, Zahlen und Bindestriche haben, zum Beispiel 5A.");
    if(!IF5_KLASSE(name))return f("Kurse mit „WP“ gehören zu Informatik 7. Nimm einen anderen Namen.");
    if(neu&&vergeben[name]||KLASSEN.includes(name)&&name!==kl)return f(`Die Klasse ${name} gibt es schon${vergeben[name]?.name?` bei ${vergeben[name].anrede==="Herr"?"Herrn":vergeben[name].anrede} ${vergeben[name].name}`:""}.`);
    if(!z.stunden.length)return f("Tippe im Stundenplan an, wann ihr Informatik habt.");
    if(z.geteilt&&[1,2].some(g=>!z.stunden.some(s=>s.gruppe===g)))return f(`Gruppe ${z.stunden.some(s=>s.gruppe===1)?2:1} hat noch keine Stunde.`);
    for(const a of z.stunden){if(hm(a.von)<420||hm(a.von)+a.min>1080)return f("Der Unterricht muss zwischen 07:00 und 18:00 Uhr liegen.");
      if(z.stunden.some(b=>b!==a&&b.tag===a.tag&&hm(a.von)<hm(b.von)+b.min&&hm(b.von)<hm(a.von)+a.min))return f(`Am ${TAGNAME[a.tag]} überschneiden sich zwei Stunden.`);
      const b=andereKl(a.tag,a.von,a.min);if(b)return f(`${TAGNAME[a.tag]} ${a.von} überschneidet sich mit deiner Klasse ${b.klasse}.`)}
    knopf.disabled=true;knopf.textContent="Einen Moment …";
    const modus=z.modus==="woche"?"woche":z.modus==="frei"?"frei":"tag",st=modus==="woche"?start():null,stunden=z.stunden.map(({ab,...x})=>x);
    try{
      let k=kl;
      if(!neu&&name!==kl){const a=await db.lKlasseUmbenennen(kl,name);if(a!=="ok")return f(a==="vergeben"?`Die Klasse ${name} gibt es schon.`:"In dieser Klasse wurde schon gearbeitet. Der Name lässt sich nicht mehr ändern.");
        if(listen[kl]){listen[name]=listen[kl];delete listen[kl];namenMerken()}k=name}
      const a=await db.lKlasseSpeichern(neu?name:k,{modus,start:st,stunden},neu);
      if(a?.fehler==="vergeben")return f(`Die Klasse ${name} gibt es schon bei einer anderen Lehrkraft.`);
      if(neu){if(!z.lz)await db.lStationen(name,{_lernzeit:false})}
      else{if(modus!==r0.modus||st!==r0.start)await db.lKlasseRegel(k,modus,st);
        if(z.lz!==lzAn(kl)){const s={...r0.stationen};if(z.lz)delete s._lernzeit;else s._lernzeit=false;await db.lStationen(k,s)}}
      lKlasse=name;lsSet("if5-lklasse",name);dlg.close();if(neu){lTab="heute";lsSet("if5-ltab",lTab)}
      await lehrerLaden();if(neu)kinderFenster(name,true);else toast(`${name} gespeichert.`)}
    catch(e){f("Hat nicht geklappt. Prüf die Verbindung und versuch es noch mal. ("+(e.message||e)+")")}}
  zeigen();dlg.showModal();dlg.querySelector(".ei-chip:not(:disabled)")?.focus()}

/* ---------- Namen aus Text, CSV oder Excel lesen ----------
   Ergebnis: {kinder:[{v:Vorname oder ganzer Name, n:Nachname, g:Gruppe|0}], spalten:true, wenn Vor- und Nachname getrennt vorlagen} */
function kinderAusText(text,kl=""){
  let zeilen=String(text||"").replace(/^\uFEFF/,"").replace(/\u00a0/g," ").split(/\r\n|\r|\n/).filter(z=>z.trim());
  if(!zeilen.length)return{kinder:[],spalten:false};
  const sauber=s=>String(s??"").trim().replace(/^"(.*)"$/s,"$1").replace(/""/g,'"').replace(/\s+/g," ").trim();
  const ohneNr=s=>s.replace(/^\(?\d{1,3}\s*[.):]?\s+(?=\p{L})/u,"").replace(/^\d{1,3}[.)](?=\p{L})/u,"").replace(/^[-–•*·]\s*/,"");
  const trennt=t=>zeilen.filter(z=>z.includes(t)).length>=Math.max(1,zeilen.length*.6);
  const teile=(z,t)=>{const a=[];let w="",in_=false;for(const c of z){if(c==='"')in_=!in_;if(c===t&&!in_){a.push(w);w=""}else w+=c}a.push(w);return a.map(sauber)};
  let t=trennt("\t")?"\t":trennt(";")?";":null;
  if(!t&&trennt(",")){
    if(zeilen.length<=2&&zeilen.every(z=>z.split(",").length>=3)&&!/name/i.test(zeilen[0]))   // „Azra, Oday, Hamza“ in einer Zeile
      return{kinder:zeilen.flatMap(z=>z.split(",")).map(x=>({v:ohneNr(sauber(x)),n:"",g:0})).filter(x=>x.v),spalten:false};
    if(zeilen.every(z=>z.split(",").length<=2)&&zeilen.some(z=>/,\s/.test(z))&&!/vorname/i.test(zeilen[0]))   // „Yilmaz, Azra“
      return{kinder:zeilen.map(z=>{const [a,b]=z.split(",").map(sauber);return b?{v:b,n:ohneNr(a),g:0}:{v:ohneNr(a),n:"",g:0}}).filter(x=>x.v),spalten:true};
    t=","}
  if(!t){if(/^\s*(vor-?\s?und\s?nachname|(vor|nach|ruf|familien)?name|namen|sch(ü|ue)ler.*|klasse.*|kinder)\s*:?\s*$/i.test(zeilen[0]))zeilen=zeilen.slice(1);
    let l=zeilen.map(z=>({v:ohneNr(sauber(z)),n:"",g:0})).filter(x=>/\p{L}/u.test(x.v));
    /* „Azra Yilmaz“ in einer Spalte: letztes Wort ist der Nachname, wenn (fast) alle Zeilen so aussehen */
    const zwei=l.length>2&&l.filter(x=>x.v.includes(" ")).length>=l.length*.8;
    if(zwei)l=l.map(x=>{const m=x.v.match(/^(.+?)\s+((?:(?:von|van|de|el|al|di|da)\s+)*\S+)$/i);return m?{...x,v:m[1],n:m[2]}:x});
    return{kinder:l,spalten:zwei}}
  let tab=zeilen.map(z=>teile(z,t));const br=Math.max(...tab.map(r=>r.length));
  /* Kopfzeile suchen (Excel-Listen haben oft erst eine Überschrift) */
  const kopfI=tab.slice(0,8).findIndex(r=>r.some(c=>/^(vor|nach|ruf|familien|zu)?-?name(n)?$/i.test(c)||/^(vor|ruf)name/i.test(c)));
  const kopf=kopfI>=0?tab[kopfI].map(c=>c.toLowerCase()):null;if(kopf)tab=tab.slice(kopfI+1);
  const finde=re=>kopf?kopf.findIndex(c=>re.test(c)):-1;
  let iv=finde(/^rufname/),iN=finde(/^(nach|familien|zu)-?name/);if(iv<0)iv=finde(/^vorname/);
  const iG=finde(/gruppe/),iK=finde(/^klasse/);
  if(iv<0&&iN<0&&kopf){iv=finde(/name/)}
  else if(iv<0&&iN>=0){const i=kopf.findIndex((c,j)=>j!==iN&&/^name/.test(c));if(i>=0)iv=i}
  else if(iv>=0&&iN<0){const i=kopf.findIndex((c,j)=>j!==iv&&/^name/.test(c));if(i>=0)iN=i}
  if(iv<0&&iN<0){   // ohne Kopfzeile: Spalten, die wie Namen aussehen
    const wieName=c=>/^\p{L}[\p{L}'’ .-]+$/u.test(c)&&!/^(m|w|d|männlich|weiblich|divers|ja|nein)$/i.test(c);
    const gut=[...Array(br).keys()].filter(i=>{const w=tab.map(r=>r[i]||"").filter(Boolean);return w.length>=tab.length*.6&&w.filter(wieName).length>=w.length*.8&&new Set(w).size>Math.min(2,w.length-1)});
    if(!gut.length)return{kinder:[],spalten:false};
    if(gut.length===1)iv=gut[0];
    else{const [a,b]=gut,sort=i=>{const w=tab.map(r=>(r[i]||"").toLowerCase());return w.length>3&&w.every((x,j)=>!j||w[j-1].localeCompare(x,"de")<=0)};
      /* Listen sind meist nach Nachnamen sortiert */
      if(sort(a)&&!sort(b)){iN=a;iv=b}else{iv=a;iN=b}}}
  if(iv<0){iv=iN;iN=-1}
  if(iK>=0&&kl){const n=x=>String(x||"").toUpperCase().replace(/\s/g,"").replace(/^0+/,"");const nur=tab.filter(r=>n(r[iK])===n(kl));if(nur.length)tab=nur}
  const kinder=tab.map(r=>{const v=ohneNr(r[iv]||""),n=iN>=0?r[iN]||"":"",g=iG>=0?+((r[iG]||"").match(/([12])\D*$/)||[])[1]||0:0;
    if(iN<0&&/,\s/.test(v)){const [a,b]=v.split(/,\s*/);return{v:b,n:a,g}}return v?{v,n,g}:{v:n,n:"",g}}).filter(x=>/\p{L}/u.test(x.v||""));
  return{kinder,spalten:kinder.some(x=>x.n)}}
/* Excel (.xlsx) ohne Zusatz-Bibliothek: eine xlsx ist ein ZIP mit XML darin. Liefert das erste Blatt mit Inhalt als Text mit Tabulatoren. */
async function xlsxText(buf){
  const d=new DataView(buf),u8=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error("keine Excel-Datei");
  let p=d.getUint32(e+16,true);const dat={};
  for(let i=d.getUint16(e+10,true);i>0;i--){const nl=d.getUint16(p+28,true);dat[new TextDecoder().decode(u8.subarray(p+46,p+46+nl))]={art:d.getUint16(p+10,true),gr:d.getUint32(p+20,true),ab:d.getUint32(p+42,true)};
    p+=46+nl+d.getUint16(p+30,true)+d.getUint16(p+32,true)}
  const lies=async n=>{const x=dat[n];if(!x)return null;const s=x.ab+30+d.getUint16(x.ab+26,true)+d.getUint16(x.ab+28,true),roh=u8.subarray(s,s+x.gr);
    const t=x.art===0?new TextDecoder().decode(roh):await new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    return new DOMParser().parseFromString(t,"application/xml")};
  const tx=el=>[...el.getElementsByTagNameNS("*","t")].filter(t=>t.parentNode.localName!=="rPh").map(t=>t.textContent).join("");
  const ss=await lies("xl/sharedStrings.xml"),worte=ss?[...ss.getElementsByTagNameNS("*","si")].map(tx):[];
  const blaetter=Object.keys(dat).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a,b)=>parseInt(a.match(/\d+/)[0])-parseInt(b.match(/\d+/)[0]));
  for(const b of blaetter){const x=await lies(b);
    const z=[...x.getElementsByTagNameNS("*","row")].map(r=>{const a=[];[...r.getElementsByTagNameNS("*","c")].forEach((c,j)=>{
      const ref=(c.getAttribute("r")||"").match(/^[A-Z]+/)?.[0],i=ref?[...ref].reduce((n,ch)=>n*26+ch.charCodeAt(0)-64,0)-1:j,v=c.getElementsByTagNameNS("*","v")[0]?.textContent||"";
      a[i]=(c.getAttribute("t")==="s"?worte[+v]||"":c.getAttribute("t")==="inlineStr"?tx(c):v).replace(/[\t\r\n]+/g," ")});return Array.from(a,y=>y||"")}).filter(a=>a.some(y=>y.trim()));
    if(z.length){const br=Math.max(...z.map(a=>a.length));return z.map(a=>a.concat(Array(br-a.length).fill("")).join("\t")).join("\n")+(br===1?"":"")}}
  return""}
async function dateiText(f){const buf=await f.arrayBuffer(),u=new Uint8Array(buf);
  if(u[0]===0x50&&u[1]===0x4b){if(!/\.xls[xm]$/i.test(f.name))throw new Error("format");return xlsxText(buf)}
  if(u[0]===0xd0&&u[1]===0xcf||u[0]===0x25&&u[1]===0x50)throw new Error("format");   // altes .xls/.doc bzw. PDF
  if(u[0]===0xff&&u[1]===0xfe)return new TextDecoder("utf-16le").decode(buf);
  try{return new TextDecoder("utf-8",{fatal:true}).decode(buf)}catch(e){return new TextDecoder("windows-1252").decode(buf)}}

/* ---------- Schritt 2: Kinder eintragen ----------
   Oben ein Feld (Name + Enter), daneben Datei/Einfügen. Jedes Kind erscheint sofort als Karte mit Tier und Gruppe.
   Bis „Speichern“ liegt alles als Entwurf in diesem Browser (geht beim Schließen nicht verloren). */
function kinderFenster(kl,einrichten){
  const dlg=eiFenster(),schon=lDaten.kinder.filter(k=>k.klasse===kl),gr=gruppenDerKlasse(kl),KEY="if5-entwurf-"+kl;
  const zuKlein=schon.filter(k=>!namen[k.id]);
  let liste=(lsGet(KEY)||[]).filter(x=>x&&x.v&&!schon.some(k=>k.tier===x.tier)),aktG=gr[0]||0,kurz=true,wahl=null,letzte=null,meldung="",frisch=new Set();
  liste.forEach(x=>{if(!gr.includes(x.g))x.g=0});
  const frei=()=>TIERE.map(t=>t[1]).filter(t=>!schon.some(k=>k.tier===t)&&!liste.some(x=>x.tier===t));
  const merken=()=>liste.length?lsSet(KEY,liste):lsDel(KEY);
  const belegt=()=>schon.map(k=>namen[k.id]).filter(Boolean);
  /* Anzeigename: Vorname, bei gleichen Vornamen mit Anfangsbuchstaben, zur Not mit Nummer */
  function namenBauen(){const da=new Set(belegt());
    const vor=x=>x.n&&!kurz?`${x.v} ${x.n}`:x.v;
    liste.forEach(x=>{let a=vor(x);const doppelt=n=>da.has(n)||liste.some(y=>y!==x&&vor(y)===n);
      if(doppelt(a)&&x.n&&kurz){for(let l=1;l<=x.n.length;l++){a=`${x.v} ${x.n.slice(0,l)}${l<x.n.length?".":""}`;const l2=l;
        if(!da.has(a)&&!liste.some(y=>y!==x&&y.v===x.v&&y.n.slice(0,l2)===x.n.slice(0,l2)))break}}
      let b=a,i=2;while(da.has(b))b=`${a} ${i++}`;x.name=b;da.add(b)})}
  function dazu(neue,g){letzte=liste.map(x=>({...x}));const t=mischen(frei());let zuviel=0,doppelt=0;
    const ganz=x=>(x.v+" "+(x.n||"")).trim().toLowerCase();frisch=new Set();
    neue.forEach(k=>{if(neue.length>1&&(belegt().some(n=>n.toLowerCase()===ganz(k))||liste.some(x=>ganz(x)===ganz(k)&&k.n))){doppelt++;return}
      if(!t.length){zuviel++;return}
      const tier=t.pop();frisch.add(tier);liste.push({v:k.v.slice(0,40),n:(k.n||"").slice(0,40),g:gr.includes(k.g)?k.g:g,tier})});
    meldung=[neue.length>1?`${neue.length-zuviel-doppelt} Namen übernommen.`:"",doppelt?`${doppelt} waren schon da.`:"",zuviel?`Für ${zuviel} ${zuviel===1?"Kind":"Kinder"} ist kein Tier mehr frei (höchstens ${TIERE.length} pro Klasse).`:""].filter(Boolean).join(" ");
    namenBauen();merken();zeigen()}
  function einlesen(text){const r=kinderAusText(text,kl);
    if(!r.kinder.length){meldung="Darin habe ich keine Namen gefunden. Kopiere die Spalte mit den Namen und füge sie hier ein.";return zeigen()}
    if(r.kinder.length>60){meldung=`Das sind ${r.kinder.length} Zeilen, also wohl mehr als eine Klasse. Kopiere nur die Namen deiner Klasse.`;return zeigen()}
    dazu(r.kinder,0)}
  async function datei(f){if(!f)return;try{einlesen(await dateiText(f))}
    catch(e){meldung="Diese Datei kann ich nicht lesen (es gehen .xlsx und .csv). Öffne sie, kopiere die Namen und füge sie hier ein.";zeigen()}}
  function zeigen(){
    const f=frei(),ohneG=gr.length?liste.filter(x=>!x.g).length:0,mitN=liste.some(x=>x.n),y=dlg.querySelector(".ei-inhalt")?.scrollTop||0;
    const tippWert=dlg.querySelector("#kn")?.value||"";
    const karte=(x,i)=>`<li class="ei-kind${frisch.has(x.tier)?" neu":""}"><button type="button" class="ei-tier" data-tier="${i}" title="${esc(x.tier)} – anderes Tier wählen">${wBild(x.tier,44)}</button>
      <input class="ei-kn" data-i="${i}" value="${esc(x.name)}" aria-label="Name, Tier ${esc(x.tier)}" maxlength="60" autocomplete="off" spellcheck="false"><small>${esc(x.tier)}</small>
      ${gr.length?`<button type="button" class="ei-g g${x.g||0}" data-gi="${i}" title="Gruppe wechseln">${x.g?"Gruppe "+x.g:"Gruppe ?"}</button>`:""}
      <button type="button" class="ei-x" data-x="${i}" aria-label="${esc(x.name)} entfernen">${W_IC.x}</button></li>`;
    dlg.innerHTML=`<header class="ei-kopf"><div><h2>${einrichten?`Wer ist in der ${esc(kl)}?`:`Kinder für ${esc(kl)} eintragen`}</h2><p class="w-hinweis">${schon.length?`${schon.length} Kinder sind schon da. `:""}Die Namen siehst nur du. Kinder sehen nur ihr Tier.</p></div>${einrichten?eiSchritte(2):""}<button class="w-x" id="eizu" aria-label="Schließen">${W_IC.x}</button></header>
    <div class="ei-inhalt">
      <div class="ei-ein"><section class="ei-tipp"><h3>Eintippen</h3>${gr.length?seg("eiag",gr.map(g=>[g,gruppenText(kl,g,true)]),aktG):""}
          <form id="kf"><input class="w-feld" id="kn" placeholder="Vorname, dann Enter" autocomplete="off" autocapitalize="words" enterkeyhint="done" spellcheck="false" aria-label="Vorname" ${f.length?"":"disabled"}><button class="w-btn" aria-label="Hinzufügen" ${f.length?"":"disabled"}>${EI_IC.plus}</button></form></section>
        <label class="ei-ab" id="eiab_"><input type="file" id="kdat" accept=".xlsx,.xlsm,.csv,.txt" hidden>${EI_IC.tabelle}<span><b>Liste hineinziehen oder auswählen</b><small>Excel oder CSV. Oder Namen kopieren und hier mit Strg+V einfügen.</small></span></label></div>
      ${meldung?`<div class="w-meldung ei-meld" role="status"><span>${esc(meldung)}</span>${letzte?`<button type="button" class="w-link" id="eiund">Rückgängig</button>`:""}</div>`:""}
      ${liste.length?`<div class="ei-werk">${mitN?`<button type="button" class="w-btn leise klein" id="eitausch">Vor- und Nachname tauschen</button><button type="button" class="w-btn leise klein" id="eikurz">${kurz?"Nachnamen zeigen":"Nur Vornamen zeigen"}</button>`:""}
          ${ohneG?`<span class="ei-halb"><b>${ohneG} ohne Gruppe</b><button type="button" class="w-btn zwei klein" id="eihalb">Alphabetisch halbieren</button></span>`:""}
          <span class="w-hinweis">${gr.length?"Auf „Gruppe“ tippen wechselt die Gruppe. ":""}Auf ein Tier tippen tauscht es.</span></div>
        <ul class="ei-kinder">${liste.map(karte).join("")}</ul>`
        :`<div class="ei-leer">${["Fuchs","Eule","Panda","Löwe","Otter"].map(t=>wBild(t,46)).join("")}<p>Jedes Kind bekommt automatisch ein eigenes Tier.</p></div>`}
    </div>
    ${wahl!=null&&liste[wahl]?`<div class="ei-wahl" role="dialog" aria-label="Tier wählen"><div><h3>Neues Tier für ${esc(liste[wahl].name)}</h3><div class="w-tierwahl">${f.sort((a,b)=>a.localeCompare(b,"de")).map(t=>`<button type="button" class="w-tw" data-w="${esc(t)}">${wBild(t,38)}<small>${esc(t)}</small></button>`).join("")||"<p>Alle Tiere sind vergeben.</p>"}</div><button type="button" class="w-btn leise klein" id="eiwzu">Behalten</button></div></div>`:""}
    <footer class="ei-fuss"><p class="ei-summe"><b>${liste.length}</b> ${liste.length===1?"Kind":"Kinder"}${gr.length&&liste.length?gr.map(g=>` · Gruppe ${g}: <b>${liste.filter(x=>x.g===g).length}</b>`).join(""):""}</p>
      <button type="button" class="w-btn leise" id="eispaet">Später weiter</button><button type="button" class="w-btn" id="eiok" ${liste.length?"":"disabled"}>${liste.length?`${liste.length} ${liste.length===1?"Kind":"Kinder"} speichern`:"Speichern"}</button></footer>`;
    dlg.querySelector(".ei-inhalt").scrollTop=y;
    const q=s=>dlg.querySelector(s),auf=(s,fn)=>{const e=q(s);if(e)e.onclick=fn};
    q("#kn").value=tippWert;
    auf("#eizu",()=>dlg.close());auf("#eispaet",()=>{dlg.close();if(liste.length)toast("Dein Entwurf bleibt in diesem Browser gespeichert.")});
    segAktiv(dlg,"eiag",v=>{aktG=+v;zeigen();q("#kn").focus()});
    q("#kf").onsubmit=e=>{e.preventDefault();const v=q("#kn").value.trim().replace(/\s+/g," ");if(!v)return q("#kn").focus();q("#kn").value="";
      if(v.split(",").length>=3)einlesen(v);else{letzte=null;dazu([{v,n:"",g:aktG}],aktG)}
      q("#kn").focus();const i=q(".ei-inhalt");i.scrollTop=i.scrollHeight};
    q("#kdat").onchange=e=>datei(e.target.files[0]);
    auf("#eiund",()=>{liste=letzte;letzte=null;meldung="";namenBauen();merken();zeigen()});
    auf("#eitausch",()=>{liste.forEach(x=>{if(x.n)[x.v,x.n]=[x.n,x.v]});namenBauen();merken();zeigen()});
    auf("#eikurz",()=>{kurz=!kurz;namenBauen();merken();zeigen()});
    auf("#eihalb",()=>{const o=liste.filter(x=>!x.g).sort((a,b)=>(a.n||a.v).localeCompare(b.n||b.v,"de"));
      const n1=liste.filter(x=>x.g===1).length,n2=liste.filter(x=>x.g===2).length,s=Math.max(0,Math.min(o.length,Math.ceil((liste.length)/2)-n1));void n2;
      o.forEach((x,i)=>x.g=i<s?1:2);merken();zeigen()});
    dlg.querySelectorAll("[data-gi]").forEach(b=>b.onclick=()=>{const x=liste[+b.dataset.gi];x.g=x.g===1?2:1;frisch.clear();merken();zeigen()});
    dlg.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{letzte=liste.map(x=>({...x}));const w=liste.splice(+b.dataset.x,1)[0];meldung=`${w.name} entfernt.`;frisch.clear();namenBauen();merken();zeigen()});
    dlg.querySelectorAll("[data-tier]").forEach(b=>b.onclick=()=>{wahl=+b.dataset.tier;frisch.clear();zeigen()});
    dlg.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{liste[wahl].tier=b.dataset.w;wahl=null;merken();zeigen()});auf("#eiwzu",()=>{wahl=null;zeigen()});
    dlg.querySelectorAll(".ei-kn").forEach(i=>i.onchange=()=>{const x=liste[+i.dataset.i],v=i.value.trim().replace(/\s+/g," ");if(v){x.v=v;x.n=""}frisch.clear();namenBauen();merken();i.value=x.name});
    auf("#eiok",speichern)}
  async function speichern(){const k=dlg.querySelector("#eiok");
    const o=gr.length?liste.filter(x=>!x.g).length:0;
    if(o&&!confirm(`${o} ${o===1?"Kind hat":"Kinder haben"} noch keine Gruppe. Trotzdem speichern? Du kannst die Gruppe später bei jedem Kind einstellen.`))return;
    k.disabled=true;k.textContent="Einen Moment …";
    try{const ids=await db.lKinderAnlegen(kl,liste.map(x=>({tier:x.tier,gruppe:x.g||null})));
      liste.forEach(x=>{namen[ids[x.tier]]=x.name});listen[kl]=[...new Set([...(listen[kl]||[]),...liste.map(x=>x.name)])];
      const n=liste.length;liste=[];lsDel(KEY);lsSet("if5-namen",namen);lsSet("if5-listen",listen);
      try{if(await db.lGeheimSpeichern({namen,listen}))namenStand="gesichert"}catch(e){namenMerken()}
      dlg.close();await lehrerLaden();if(einrichten||!schon.length)fertigFenster(kl);else toast(`${n} ${n===1?"Kind":"Kinder"} eingetragen. Druck für sie noch Kärtchen.`)}
    catch(e){meldung=/duplicate|unique/i.test(e.message||"")?"Ein Tier wurde inzwischen woanders vergeben. Schließ dieses Fenster und öffne es neu, dein Entwurf bleibt erhalten.":"Hat nicht geklappt. Prüf die Verbindung und versuch es noch mal, dein Entwurf bleibt erhalten.";letzte=null;
      try{lDaten=await db.lAlles();Object.values(lDaten.staende||{}).forEach(standAlias)}catch(_){}zeigen()}}
  /* Einfügen und Hineinziehen gelten im ganzen Fenster */
  dlg.addEventListener("paste",e=>{const f=e.clipboardData?.files?.[0],t=e.clipboardData?.getData("text")||"";
    if(!t.trim()&&f){e.preventDefault();return datei(f)}
    if(/[\n\t;]/.test(t.trim())||!e.target.matches("input")){e.preventDefault();einlesen(t)}});
  dlg.addEventListener("dragover",e=>{e.preventDefault();dlg.classList.add("zieh")});
  dlg.addEventListener("dragleave",e=>{if(!dlg.contains(e.relatedTarget))dlg.classList.remove("zieh")});
  dlg.addEventListener("drop",e=>{e.preventDefault();dlg.classList.remove("zieh");const f=e.dataTransfer.files[0];if(f)datei(f);else einlesen(e.dataTransfer.getData("text"))});
  void zuKlein;namenBauen();zeigen();dlg.showModal();dlg.querySelector("#kn").focus()}

/* ---------- Schritt 3: Fertig ---------- */
function fertigFenster(kl){
  const dlg=eiFenster(),kinder=lDaten.kinder.filter(k=>k.klasse===kl),n=naechsteKurz(kl);
  dlg.innerHTML=`<header class="ei-kopf"><div><h2>Die ${esc(kl)} ist startklar!</h2><p class="w-hinweis">${kinder.length} Kinder, jedes mit eigenem Tier.${n?` Nächste Stunde: ${esc(n.wann)} um ${esc(n.von)} Uhr.`:""}</p></div>${eiSchritte(3)}<button class="w-x" id="eizu" aria-label="Schließen">${W_IC.x}</button></header>
    <div class="ei-inhalt ei-zwei"><div class="ei-sp"><section><h3>Vor der Stunde drucken</h3><div class="w-aktionen">
        <button class="w-aktion haupt" id="fk"><span>${W_IC.karte}</span><span>Kärtchen als PDF<small>eins pro Kind, zum Ausschneiden</small></span></button>
        <button class="w-aktion" id="fs"><span>${W_IC.liste}</span><span>Spickliste für dich<small>welches Kind welches Tier hat</small></span></button></div></section>
      <section><h3>Adresse für die Kinder</h3><div class="ei-adr"><code>${esc(adresseKinder())}</code><button class="w-btn zwei klein" id="fa">Kopieren</button></div><p class="w-hinweis">An den Schul-PCs liegt sie als Lesezeichen „Informatik 5“. Fehlt es, tippt man diese Adresse ein.</p></section></div>
    <div class="ei-sp"><section><h3>So läuft jede Stunde</h3><ol class="ei-ablauf">
        <li><b>Kärtchen austeilen.</b> Darauf steht, welches Tier das Kind ist.</li>
        <li><b>Seite öffnen, Tier antippen.</b> Das geht ab ${PUFFER} Minuten vor der Stunde, ganz ohne Passwort.</li>
        <li><b>Die Kinder arbeiten allein.</b> Unter „Heute“ siehst du, wer wo ist und wer Hilfe braucht.</li>
        <li><b>${STOPP_MIN} Minuten vor Schluss stoppt die App.</b> Alles ist gespeichert, die Noten stehen bei dir.</li></ol>
      <p class="w-hinweis">Etwas unklar? Oben auf „Hilfe“ stehen Antworten auf alles, was in der Stunde passieren kann.</p></section></div></div>
    <footer class="ei-fuss"><button class="w-btn" id="eiok">Zur Klasse ${esc(kl)}</button></footer>`;
  const q=s=>dlg.querySelector(s);q("#eizu").onclick=q("#eiok").onclick=()=>{dlg.close();lehrerZeigen()};
  q("#fk").onclick=()=>kaertchenPdf(kl,kinder);q("#fs").onclick=()=>spicklistePdf(kl,kinder);
  q("#fa").onclick=async()=>{try{await navigator.clipboard.writeText("https://"+adresseKinder()+"/");toast("Adresse kopiert.")}catch(e){toast("Kopieren hat nicht geklappt.")}};
  dlg.showModal()}

/* Startklar-Karte im Reiter „Heute“: bleibt, bis in der Klasse zum ersten Mal gearbeitet wurde */
function startklarPunkte(kl,kinder){const gr=gruppenDerKlasse(kl),ohneN=kinder.filter(k=>!namen[k.id]).length,ohneG=gr.length?kinder.filter(k=>!k.gruppe).length:0,druck=lsGet("if5-kaertchen-"+kl)||0;
  return[[kinder.length>0,kinder.length?`${kinder.length} Kinder eingetragen`:"Kinder eintragen","sk-kinder","Eintragen"],
    ...(kinder.length?[[!ohneN&&!ohneG,ohneN?`${ohneN} Kinder ohne Namen`:ohneG?`${ohneG} Kinder ohne Gruppe`:gr.length?"Alle Kinder haben Namen und Gruppe":"Alle Kinder haben Namen","sk-klasse","Ansehen"],
      [druck>=kinder.length,druck&&druck<kinder.length?"Kärtchen für neue Kinder drucken":"Kärtchen gedruckt","sk-druck","Drucken"],
      [(lsGet("if5-spick-"+kl)||0)>=kinder.length,"Spickliste für dich gedruckt","sk-spick","Drucken"]]:[])]}
const startklarOffen=(kl,kinder)=>!kinder.some(k=>Object.keys(lDaten.staende[k.id]||{}).length);
function startklarHtml(kl,kinder){if(!startklarOffen(kl,kinder))return"";
  const p=startklarPunkte(kl,kinder),n=naechsteKurz(kl),offen=p.filter(x=>!x[0]).length;
  setTimeout(()=>{const kids=()=>lDaten.kinder.filter(k=>k.klasse===kl),a=(i,f)=>{const e=document.getElementById(i);if(e)e.onclick=f};
    a("sk-kinder",()=>kinderFenster(kl,true));a("sk-klasse",()=>{lTab="klasse";lehrerZeigen()});a("sk-druck",async()=>{await kaertchenPdf(kl,kids());lehrerZeigen()});a("sk-spick",async()=>{await spicklistePdf(kl,kids());lehrerZeigen()});a("sk-hilfe",()=>hilfeFenster("stunde"))},0);
  return`<section class="w-karte ei-start"><div class="w-k-kopf"><h2>${offen?"Vor der ersten Stunde":"Alles bereit für die erste Stunde"}</h2><span>${n?`${esc(n.wann)} um ${esc(n.von)} Uhr`:""}</span></div>
    <ul>${p.map(([ok,t,id,k])=>`<li class="${ok?"ok":""}"><i>${ok?EI_IC.haken:""}</i><b>${esc(t)}</b>${ok?"":`<button class="w-btn klein" id="${id}">${k}</button>`}</li>`).join("")}</ul>
    <p class="w-hinweis"><button class="w-link" id="sk-hilfe">So läuft eine Stunde ab</button> · Ausprobieren kannst du alles unter „Stationen ansehen“, dort wird nichts gespeichert.</p></section>`}

/* Spickliste: Name → Tier → Gruppe, eine Seite, schwarz-weiß lesbar */
async function spicklistePdf(kl,kinder){
  try{await jsPdfLaden()}catch(e){return toast("Hat nicht geklappt: "+e.message)}
  const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),gr=[1,2,0].map(g=>({g,ks:kinder.filter(k=>gruppeVon(k).g===g).sort((a,b)=>(namen[a.id]||"~").localeCompare(namen[b.id]||"~","de"))})).filter(x=>x.ks.length);
  doc.setFont("helvetica","bold");doc.setFontSize(18);doc.text(`Informatik ${kl} · Wer ist welches Tier?`,15,20);
  doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(90);doc.text(`Nur für die Lehrkraft. Stand ${new Date().toLocaleDateString("de-DE")}. ${unterrichtText(kl).replace(/–/g,"-")}`,15,26);doc.setTextColor(0);
  gr.forEach(({g,ks},s)=>{const x=15+(s%2)*92,H=Math.min(8,238/ks.length);let y=38;if(s===2){doc.addPage();y=20}
    doc.setFont("helvetica","bold");doc.setFontSize(12);doc.text(g?gruppenText(kl,g):gruppenDerKlasse(kl).length?"Ohne Gruppe":`${ks.length} Kinder`,x,y);y+=3;
    ks.forEach((k,i)=>{const z=y+H*(i+1);doc.setDrawColor(200);doc.setLineWidth(.2);doc.line(x,z,x+86,z);doc.setFontSize(11);
      let n=namen[k.id]||"(ohne Namen)";while(n.length>3&&doc.getTextWidth(n)>47)n=n.slice(0,-1);pdfText(doc,n,x+1,z-H*.3,11);doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text(tierInfo(k.tier).name,x+51,z-H*.3)})});
  doc.save(`Informatik5-Spickliste-${kl}.pdf`);lsSet("if5-spick-"+kl,kinder.length);toast("Spickliste ist heruntergeladen.")}

/* ---------- Hilfe: Antworten auf alles, was im Alltag passiert ---------- */
const HILFE=()=>[
  ["In der Stunde",[
    ["stunde","Wie läuft eine Stunde ab?",`Kärtchen austeilen, Seite öffnen lassen, die Kinder tippen auf ihr Tier. Ab ${PUFFER} Minuten vor Beginn ist die Klasse von selbst offen. Die Kinder sehen sofort ihre Station und arbeiten allein. Du schaust unter „Heute“, wer hängt. ${STOPP_MIN} Minuten vor Schluss stoppt die App und speichert alles. Kärtchen wieder einsammeln, fertig.`],
    ["tier","Ein Kind weiß sein Tier nicht mehr.","Schau in deine Spickliste (Klasse & Namen → Drucken) oder tippe dort den Namen in „Kind suchen“. Das Tier steht direkt daneben."],
    ["grau","Das Tier ist grau, das Kind kommt nicht rein.","Dann ist es noch an einem anderen PC angemeldet. Nach spätestens 90 Sekunden ist es von allein wieder frei. Schneller: Klasse & Namen → Kind antippen → „Abmelden“."],
    ["falsch","Ein Kind sitzt im falschen Tier.","Abmelden lassen und das eigene Tier nehmen. Hat es dort schon etwas gemacht: Klasse & Namen → das falsche Tier antippen → „Stand einer Station löschen“."],
    ["fehlt","Das Tier eines Kindes wird gar nicht angezeigt.","In jeder Stunde erscheinen nur die Tiere der Gruppe, die gerade dran ist. Steht das Kind in der falschen Gruppe: Klasse & Namen → Kind antippen → „Halbgruppe“ ändern."],
    ["schnell","Ein Kind ist schon fertig.","Es kann seine Note verbessern oder auf den Spielplatz. Soll es weitermachen, öffne im Reiter „Stationen“ die nächste Station früher, auch nur für eine Gruppe."],
    ["haengt","Ein Kind kommt nicht weiter.","Unter „Heute“ steht dann „hängt an diesem Teil“. Hilf kurz, oder schalte im Kind-Fenster den leichten Modus ein: weniger Runden, mehr Zeit. Das Kind merkt davon nichts. Wie eine Aufgabe gelöst wird, zeigt dir „Stationen ansehen“ mit dem Knopf „Lösung zeigen“."],
    ["netz","Das Internet fällt aus oder ein PC stürzt ab.","Die Kinder arbeiten bei Netzausfall einfach weiter, der Stand wird nachgesendet. Nach einem Absturz meldet sich das Kind neu an und macht dort weiter, wo es war."]]],
  ["Termine",[
    ["verlegt","Die Stunde ist verlegt oder ich mache Vertretung.",`Oben auf „Jetzt öffnen“ tippen. Dann ist die Klasse ${FREIGABE_MIN} Minuten offen, egal was im Stundenplan steht.`],
    ["aus","Eine Stunde fällt aus.","Du musst nichts tun. Die Kinder bekommen für diese Station keine Note. Willst du sie nachholen, öffne sie im Reiter „Stationen“ wieder."],
    ["plan","Der Stundenplan ändert sich.","Oben neben „Unterricht“ auf „ändern“ tippen und die neuen Stunden antippen. Alle Stände und Noten bleiben."],
    ["start","Wir fangen später an oder wollen eine Woche aussetzen.","Oben auf „ändern“ und die Startwoche anpassen. Das verschiebt alle Stationen der Klasse. Ferien rechnet die App selbst heraus."]]],
  ["Noten",[
    ["note","Wie entstehen die Noten?","Aus den Punkten der Station. Fehlversuche kosten Punkte. Nicht fertige Stationen geben höchstens 2−, wer mindestens 30 Minuten gearbeitet hat, bekommt nicht schlechter als 4. + entspricht 1 bis 2+, o entspricht 2 bis 3−, − ist schlechter."],
    ["aendern","Ich möchte eine andere Note geben.","Note antippen und selbst festlegen. Deine Note ersetzt die der App. Der Stern unter „Heute“ hebt eine Note um eine Stufe, wenn sich ein Kind besonders bemüht hat."],
    ["buch","Wie bekomme ich die Noten in mein Notenbuch?","Unter „Heute“ auf „Noten kopieren“, oder unter Klasse & Namen → „Notfall-Datei“ alle Noten als Excel-Tabelle laden."]]],
  ["Kinder und Klasse",[
    ["neu","Ein neues Kind kommt in die Klasse.","Klasse & Namen → „＋ Kind“: Name eingeben, Gruppe wählen, fertig. Danach „Kärtchen als PDF“ drucken."],
    ["weg","Ein Kind verlässt die Klasse.","Klasse & Namen → Kind antippen → „Tier löschen“. Das löscht auch seine Punkte. Speichere vorher die Notfall-Datei, wenn du die Noten noch brauchst."],
    ["karte","Ein Kärtchen ist verloren.","Klasse & Namen → „Kärtchen als PDF“ und nur die eine Seite drucken. Oder einfach das Tier auf einen Zettel schreiben."],
    ["namen","Wer sieht die Namen der Kinder?","Nur du. Sie werden mit deinem Passwort verschlüsselt gespeichert. Auch die Leitung und andere Lehrkräfte sehen sie nicht, genauso wenig deine Klassen und Noten."]]],
  ["Zugang",[
    ["passwort","Ich habe mein Passwort vergessen.","Wer dir den Zugang gegeben hat, gibt dir ein neues Startpasswort. Klassen, Stände und Noten bleiben. Melde dich damit zuerst an dem Gerät an, das du sonst benutzt: Dort sind die Namen noch da und werden neu gesichert. Hast du kein solches Gerät, trägst du die Namen von deiner Spickliste wieder ein."],
    ["pwneu","Ich möchte mein Passwort ändern.","Oben auf „Konto“, dann „Passwort ändern“. Die Namen werden dabei automatisch neu gesichert."],
    ["geraete","Kann ich mehrere Geräte benutzen?","Ja, PC, iPad und Handy. Einfach überall mit demselben Konto anmelden."],
    ["spiele","Was sind Zufallskämpfe?","Kurze Mini-Duelle zwischen Kindern, ohne Note. In neuen Klassen sind sie aus. Einschalten kannst du sie im Reiter „Spiele & Belohnungen“."]]]];
function hilfeFenster(auf_){
  const dlg=wDialog("ei ei-hilfe"),H=HILFE();
  dlg.innerHTML=`<header class="ei-kopf"><div><h2>Hilfe</h2></div><label class="ei-such">${EI_IC.suche}<input class="w-feld" id="hs" type="search" placeholder="Was ist los? Zum Beispiel: grau, Passwort, Vertretung" autocomplete="off" aria-label="Hilfe durchsuchen"></label><button class="w-x" id="eizu" aria-label="Schließen">${W_IC.x}</button></header>
    <div class="ei-inhalt">${H.map(([t,l])=>`<section class="ei-hg"><h3>${t}</h3>${l.map(([id,f,a])=>`<details ${id===auf_?"open":""} data-h="${esc((f+" "+a).toLowerCase())}"><summary>${esc(f)}</summary><p>${esc(a)}</p></details>`).join("")}</section>`).join("")}
      <p class="ei-nix" hidden>Dazu steht hier nichts. Probier ein anderes Wort.</p></div>`;
  const q=s=>dlg.querySelector(s);q("#eizu").onclick=()=>dlg.close();
  q("#hs").oninput=e=>{const w=e.target.value.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
    dlg.querySelectorAll("details").forEach(d=>{const ok=w.every(x=>d.dataset.h.includes(x));d.hidden=!ok;if(ok)n++});
    const da=[...dlg.querySelectorAll("details:not([hidden])")];dlg.querySelectorAll("details").forEach(d=>d.open=!!w.length&&da.length<=2&&!d.hidden);
    dlg.querySelectorAll(".ei-hg").forEach(g=>g.hidden=!g.querySelector("details:not([hidden])"));q(".ei-nix").hidden=n>0};
  dlg.showModal();if(!auf_)q("#hs").focus()}

/* ---------- Konto und Kolleg:innen ---------- */
const PW_FEHLER=e=>/same|different/i.test((e?.code||"")+(e?.message||""))?"Nimm ein anderes Passwort als bisher.":/weak|short|character/i.test((e?.code||"")+(e?.message||""))?"Dieses Passwort ist zu leicht zu erraten. Nimm ein längeres.":"Das hat nicht geklappt. Prüf die Verbindung und versuch es noch mal.";
const pwFeld=(id,t)=>`<label for="${id}">${t} <small>mindestens 10 Zeichen</small></label><div class="ei-pw"><input id="${id}" type="password" autocomplete="new-password" maxlength="72"><button type="button" data-auge="${id}" aria-label="Passwort zeigen">${W_IC.auge}</button></div>`;
const augen=wo=>wo.querySelectorAll("[data-auge]").forEach(b=>b.onclick=()=>{const e=wo.querySelector("#"+b.dataset.auge);e.type=e.type==="password"?"text":"password"});
async function kontoFenster(){
  const dlg=wDialog("ei ei-konto"),p={anrede:"",name:"",email:"",...(lProfil||{})};let k=null,neu=null,pwAuf=false;
  const adresse=location.host+APP_WURZEL+"lehrer/";
  const text=()=>`Adresse: ${location.origin}${APP_WURZEL}lehrer/\nE-Mail: ${neu.email}\nStartpasswort: ${neu.passwort}`;
  function zeigen(){
    dlg.innerHTML=`<header class="ei-kopf"><div><h2>Konto</h2><p class="w-hinweis">${esc(p.email||"")}</p></div><button class="w-x" id="eizu" aria-label="Schließen">${W_IC.x}</button></header>
    <div class="ei-inhalt"><section><h3>So nennen dich die Kinder</h3><p class="w-hinweis">Steht auf den Seiten deiner Klassen, zum Beispiel „Frag ${esc(p.name?(p.anrede==="Herr"?"Herrn":p.anrede)+" "+p.name:"deine Lehrkraft")}.“</p>
        <div class="ei-reihe">${seg("koa",[["Frau","Frau"],["Herr","Herr"]],p.anrede)}<input class="w-feld" id="kon" value="${esc(p.name)}" placeholder="Nachname" maxlength="40" aria-label="Nachname"><button class="w-btn klein" id="kook">Speichern</button></div></section>
      <section>${pwAuf?`<h3>Passwort ändern</h3><form id="kopw">${pwFeld("kop","Neues Passwort")}<div class="ei-reihe"><button class="w-btn klein">Passwort speichern</button><span id="kom" class="ei-rot" role="alert"></span></div></form>`:`<button class="w-btn leise klein" id="kopa">Passwort ändern</button>`}</section>
      ${p.chef?`<section><h3>Kolleg:innen</h3><p class="w-hinweis">Jede Lehrkraft hat eigene Klassen. Niemand sieht die Klassen, Kinder oder Noten der anderen.</p>
        ${k===null?`<p class="muted">Lade …</p>`:`<ul class="ei-leute">${k.map(l=>`<li><div><b>${esc((l.anrede+" "+l.name).trim()||l.email)}</b><small>${l.klassen.length?esc(l.klassen.join(", ")):"noch keine Klasse"}${l.chef?" · du":l.start?" · hat das Startpasswort noch nicht ersetzt":l.zuletzt?` · zuletzt da am ${new Date(l.zuletzt).toLocaleDateString("de-DE")}`:""}</small></div>${l.chef?"":`<span class="ei-kn2"><button class="w-btn leise klein" data-pw="${esc(l.id)}" data-wer="${esc((l.anrede+" "+l.name).trim()||l.email)}">Neues Startpasswort</button>${l.klassen.length?"":`<button class="w-btn leise klein" data-weg="${esc(l.id)}" data-wer="${esc(l.email)}">Löschen</button>`}</span>`}</li>`).join("")}</ul>
        ${neu?`<div class="ei-link"><b>Zugang zum Weitergeben</b><dl><dt>Adresse</dt><dd>${esc(adresse)}</dd><dt>E-Mail</dt><dd>${esc(neu.email)}</dd><dt>Startpasswort</dt><dd class="pw">${esc(neu.passwort)}</dd></dl><button class="w-btn klein" id="kolk">Alles kopieren</button><small>Das Startpasswort ist nur jetzt zu sehen. Beim ersten Anmelden legt die Person ein eigenes fest.</small></div>`
          :`<form class="ei-reihe" id="koe"><input class="w-feld" id="koem" type="email" maxlength="100" placeholder="E-Mail der Kollegin oder des Kollegen" autocomplete="off" aria-label="E-Mail"><button class="w-btn klein">Konto anlegen</button></form><p class="w-hinweis">Es wird keine E-Mail verschickt. Du bekommst ein Startpasswort und gibst es selbst weiter.</p>`}`}</section>`:""}</div>`;
    const q=s=>dlg.querySelector(s);q("#eizu").onclick=()=>dlg.close();augen(dlg);
    segAktiv(dlg,"koa",v=>{p.anrede=v;p.name=q("#kon").value.trim();zeigen()});
    q("#kook").onclick=async()=>{const n=q("#kon").value.trim();if(n&&!p.anrede)return toast("Wähle Frau oder Herr.");
      try{await db.lProfilSpeichern(p.anrede,n);p.name=n;if(lProfil)Object.assign(lProfil,{anrede:p.anrede,name:n});lsSet("if5-lprofil",{anrede:p.anrede,name:n});toast("Gespeichert.");zeigen()}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
    if(q("#kopa"))q("#kopa").onclick=()=>{pwAuf=true;zeigen();q("#kop").focus()};
    if(q("#kopw"))q("#kopw").onsubmit=async e=>{e.preventDefault();const v=q("#kop").value;if(v.length<10)return q("#kom").textContent="Mindestens 10 Zeichen.";
      try{await db.lPasswort(v)}catch(x){return q("#kom").textContent=PW_FEHLER(x)}
      namenMerken();pwAuf=false;toast("Neues Passwort gespeichert.");zeigen()};
    const los=async(o,f)=>{const b=f.querySelector?.("button")||f;b.disabled=true;let r;try{r=await db.lKonto(o)}catch(e){r={fehler:"server"}}
      if(!r?.ok){b.disabled=false;return toast({vergeben:"Mit dieser E-Mail gibt es schon ein Konto.",email:"Prüf die E-Mail-Adresse.",aktiv:"Dieses Konto hat schon eine Klasse."}[r?.fehler]||"Hat nicht geklappt. Versuch es noch mal.")}
      neu=r.passwort?r:null;try{k=await db.lKollegen()}catch(e){}zeigen();q(".ei-link")?.scrollIntoView({block:"nearest"})};
    if(q("#koe"))q("#koe").onsubmit=e=>{e.preventDefault();const m=q("#koem").value.trim();if(!m)return q("#koem").focus();los({aktion:"neu",email:m},e.target)};
    if(q("#kolk"))q("#kolk").onclick=async()=>{try{await navigator.clipboard.writeText(text());toast("Kopiert.")}catch(e){toast("Kopieren hat nicht geklappt. Schreib es ab.")}};
    dlg.querySelectorAll("[data-pw]").forEach(b=>b.onclick=()=>{if(confirm(`Neues Startpasswort für ${b.dataset.wer}? Das bisherige Passwort gilt dann nicht mehr. Klassen und Noten bleiben.`))los({aktion:"passwort",id:b.dataset.pw},b)});
    dlg.querySelectorAll("[data-weg]").forEach(b=>b.onclick=()=>{if(confirm(`Das leere Konto ${b.dataset.wer} löschen?`))los({aktion:"loeschen",id:b.dataset.weg},b)})}
  zeigen();dlg.showModal();
  if(p.chef){try{k=await db.lKollegen()}catch(e){k=[];toast("Kolleg:innen konnten nicht geladen werden.")}if(dlg.isConnected)zeigen()}}

/* ---------- Erste Anmeldung mit Startpasswort: eigenes Passwort, beim ersten Mal auch der Name ---------- */
function ersteAnmeldung(){
  welt();document.body.dataset.seite="login";
  const p=lProfil,neu=!p.name,teil=((p.email||"").split("@")[0].match(/^[a-z]{1,12}[._]([a-zäöüß-]{2,})$/i)||[])[1]||"",vorschlag=teil?teil[0].toUpperCase()+teil.slice(1):"";let anrede="";
  $("#app").innerHTML=`<main class="w-login ei-einl"><section class="w-karte"><div class="w-brand" style="margin-bottom:6px">${LOGO}<span>${APP.name}</span><em>Lehrkraft</em></div>
    <h1>${neu?"Schön, dass du da bist!":"Neues Passwort"}</h1><p class="muted">${neu?"Zwei Angaben noch, dann richtest du deine Klasse ein.":"Leg wieder ein eigenes Passwort fest. Klassen und Noten sind alle noch da."}</p>
    <form id="ef"><input type="text" autocomplete="username" value="${esc(p.email)}" hidden>${neu?`<label for="en">So nennen dich die Kinder</label><div class="ei-reihe">${seg("ean",[["Frau","Frau"],["Herr","Herr"]],"")}<input id="en" value="${esc(vorschlag)}" placeholder="Nachname" maxlength="40" autocomplete="family-name"></div>`:""}
      ${pwFeld("ep","Dein eigenes Passwort")}
      <button class="w-btn gross" id="eo">${neu?"Los geht’s":"Passwort speichern"}</button><div id="m" class="w-meldung no" role="alert" style="margin-top:12px"></div></form></section>
    <p class="w-hinweis" style="text-align:center;margin-top:14px"><button class="w-link" id="ea">Abmelden</button></p></main>`;
  augen(document);$("#ea").onclick=async()=>{await db.lAbmelden();seiteLehrer()};
  document.querySelectorAll("#ean button").forEach(b=>b.onclick=()=>{anrede=b.dataset.v;document.querySelectorAll("#ean button").forEach(x=>{x.classList.toggle("an",x===b);x.setAttribute("aria-pressed",x===b)})});
  $("#ef").onsubmit=async ev=>{ev.preventDefault();const m=t=>{$("#m").textContent=t},pw=$("#ep").value,name=neu?$("#en").value.trim():"";m("");
    if(neu&&!anrede)return m("Wähle Frau oder Herr.");if(neu&&!name)return m("Trag deinen Nachnamen ein.");
    if(pw.length<10)return m("Das Passwort braucht mindestens 10 Zeichen.");
    const b=$("#eo"),alt=b.textContent;b.disabled=true;b.textContent="Einen Moment …";
    try{if(neu)await db.lProfilSpeichern(anrede,name);await db.lPasswort(pw);seiteLehrer()}
    catch(e){m(PW_FEHLER(e));b.disabled=false;b.textContent=alt}}}

