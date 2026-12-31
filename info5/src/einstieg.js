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
