/* ---------- Fake-Spiele auf dem Laptop (Station 6, seit 03.12.2026) ----------
   Spielarten: trickStempel, fehlerJagd (Mail, WhatsApp, Pop-up, Spiel-Chat, SMS, Insta), echtFake, urlDetektiv, popupAlarm,
   faktenCheck, memoryPaare, kettenbrief, meldenBlockieren. Gleiche Regeln wie die anderen Laptop-Spiele. */

/* ===== 1. Trick-Stempel: Nachricht lesen, den passenden Trick-Stempel draufdrücken ===== */
const FK_TRICKS=[["⏰","Hetzen","#ffb347","„Schnell, schnell!“","Du sollst nicht nachdenken."],["😱","Angst machen","#ff6b5e","„Sonst passiert was!“","Wer Angst hat, macht Fehler."],["🎁","Geschenk versprechen","#19b48f","„Gratis für dich!“","Niemand verschenkt einfach so etwas."],
  ["🙈","Neugierig machen","#7a5af5","„Guck mal, was das ist …“","Du sollst klicken, ohne zu überlegen."],["🎭","Falscher Freund","#4a8fe6","„Ich bin's doch!“","Fremde tun so, als würdest du sie kennen."]];
function trickStempel({titel,punkte=10,merke,auftrag,runden:RUNDEN_,intro=false,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(RUNDEN_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let warte=false;
  const fertig=()=>d.r>=runden.length;
  const knopf=([i,t,f,bsp],k)=>`<button class="ts6-s" data-k="${k}" style="--f:${f}"><span>${i}</span><b>${t}</b><small>${bsp}</small></button>`;
  const zeichne=()=>{
    if(intro&&!d.gelesen){el.innerHTML=laptop(`<div class="kb-feld ts6"><div class="ts6-intro"><b>Betrüger haben 5 Tricks:</b>
        <div class="ts6-liste">${FK_TRICKS.map(([i,t,f,bsp,warum])=>`<div class="ts6-erkl" style="--f:${f}"><span>${i}</span><div><b>${t}</b><small class="ts6-zitat">${bsp}</small></div></div>`).join("")}</div>
        <button class="btn" id="tslos">Verstanden – los geht's!</button></div></div>`,{leiste:"Trick-Stempel"});
      el.querySelector("#tslos").onclick=()=>{d.gelesen=true;ctx.speichern();zeichne()};return}
    const [text,von,ico]=runden[d.r]||[];
    el.innerHTML=laptop(`<div class="kb-feld ts6">${fertig()?"":`<div class="ts6-handy"><div class="ts6-kopf"><span>${ico||"❓"}</span><b>${esc(von||"Unbekannt")}</b></div><div class="ts6-msg" id="tsm">${text}</div></div>
      <div class="ts6-stempel">${FK_TRICKS.map(knopf).join("")}</div>`}</div>`,{leiste:"Trick-Stempel",fort:[d.r,runden.length]});
    if(fertig()){tfFertig(el,"Alle Tricks entlarvt! 🕵️");return}
    const fx=lpFx(el);
    el.querySelectorAll(".ts6-s").forEach(b=>b.onclick=()=>{if(warte)return;const k=+b.dataset.k;
      if(k===runden[d.r][3]){warte=true;const m=el.querySelector("#tsm"),[i,t,f,,warum]=FK_TRICKS[k];m.insertAdjacentHTML("beforeend",`<div class="ts6-druck" style="--f:${f}">${i} ${t}</div>`);
        const st=el.querySelector(".ts6-stempel");st.innerHTML=`<p class="hc-warum">💡 ${warum}</p><button class="btn hc-weiter">${d.r+1<runden.length?"Nächste Nachricht ›":"Fertig ›"}</button>`;
        st.querySelector(".hc-weiter").onclick=()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)}}
      else{ctx.fehler();fx.nein(b,"Anderer Trick!")}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Drück auf jede Nachricht den passenden Stempel.");return false};
  ctx.loesung=()=>{d.gelesen=true;d.r=runden.length;zeichne()};
}}}

/* ===== 2. Fehler-Jagd: verdächtige Stellen in einer echten Oberfläche anklicken ===== */
function fehlerJagd({titel,punkte=15,merke,auftrag,skin="mail",kopf={},teile,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.an=d.an||[];
  const ziel=teile.filter(t=>t[1]).length;
  const span=([t],i)=>`<span class="fj-st${d.an.includes(i)?" gefunden":""}" data-i="${i}">${t}</span>`;
  const text=teile.map(span).join(" ");
  const ansicht={
    mail:()=>lpFenster("Posteingang","📧",`<div class="fj-mailkopf"><span class="fj-av">${kopf.av||"🛒"}</span><div>${kopf.von?span([kopf.von],-1).replace('data-i="-1"',""):""}<b>${kopf.betreff||""}</b></div></div><div class="fj-text">${text}</div>`,{cls:"auf fj-fenster",farbe:"#4a8fe6"}),
    chat:()=>lpFenster(kopf.von||"+49 1577 …","💬",`<div class="fj-chatbox"><p class="ch-b du">${text}</p></div>`,{cls:"auf fj-fenster",farbe:"#19b48f"}),
    sms:()=>`<div class="fj-handy"><div class="fj-hkopf">${kopf.von||"Unbekannt"}</div><p class="fj-sms">${text}</p></div>`,
    spiel:()=>`<div class="fj-spiel"><div class="fj-skopf">🎮 Spiel-Chat · ${kopf.von||"Spieler123"}</div><div class="fj-stext">${text}</div></div>`,
    popup:()=>`<div class="fj-browser">${lpFenster("Browser","🌐",`<div class="fj-seite">🐶 Lustige Hunde-Videos …</div><div class="fj-pop"><div class="fj-popkopf">${kopf.titel||"Systemmeldung"}<i>✕</i></div><div class="fj-poptext">${text}</div></div>`,{cls:"auf fj-fenster",farbe:"#6b7390"})}</div>`,
    insta:()=>`<div class="fj-post"><div class="fj-pkopf"><span>${kopf.av||"🎁"}</span><b>${kopf.von||"gewinn_spiel_official"}</b></div><div class="fj-pbild">${kopf.bild||"📱"}</div><div class="fj-ptext">${text}</div></div>`}[skin];
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld fj fjs-${skin}"><div class="fj-links">${ansicht()}</div>
      <div class="fj-liste"><div class="fj-lkopf">🔍 Verdächtig: <b id="fjz">${d.an.length}/${ziel}</b></div><ul>${d.an.map(i=>`<li>${teile[i][2]||""}</li>`).join("")}</ul></div></div>`,{leiste:"Fehler-Jagd"});
    if(d.an.length>=ziel)tfFertig(el,"Alles entlarvt! 🚩");
    const fx=lpFx(el);
    el.querySelectorAll(".fj-st[data-i]").forEach(s=>s.onclick=()=>{const i=+s.dataset.i;if(d.an.includes(i)||d.an.length>=ziel)return;
      if(teile[i][1]){d.an.push(i);ctx.speichern();s.classList.add("gefunden");fx.popAn(s,"🚩","#c23b2e",0,-16);
        el.querySelector("#fjz").textContent=`${d.an.length}/${ziel}`;const ul=el.querySelector(".fj-liste ul");ul.insertAdjacentHTML("beforeend",`<li class="neu">${teile[i][2]||""}</li>`);
        if(d.an.length>=ziel){setTimeout(()=>tfFertig(el,"Alles entlarvt! 🚩"),700);ctx.geschafft(punkte)}}
      else{ctx.fehler();fx.nein(s,"Das ist normal");if(leicht()){const n=teile.findIndex((t,k)=>t[1]&&!d.an.includes(k)),h=el.querySelector(`.fj-st[data-i="${n}"]`);h?.classList.add("hinweis")}}})};
  zeichne();
  ctx.fertig=()=>!!(d.an.length>=ziel);ctx.pruefer=()=>{if(d.an.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,`Finde alle ${ziel} verdächtigen Stellen.`);return false};
  ctx.loesung=()=>{d.an=teile.map((t,i)=>t[1]?i:-1).filter(i=>i>=0);zeichne()};
}}}

/* ===== 3. Echt oder Fake: Benachrichtigung wischen oder Knopf drücken (Wisch-Stapel aus 00-spiele4.js) ===== */
const echtFake=({titel,punkte=10,merke,auftrag,karten,art="Fake"})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste:"Echt oder Fake",fertigText:"Alle geprüft! 🔍",kls:"ef-noti",stapelCls:"ef",
  links:["🚩","Fake"],rechts:["✅","echt"],html:([ico,von,text])=>`<div class="ef-kopf"><span>${ico}</span><b>${esc(von)}</b><small>jetzt</small></div><p>${text}</p>`,
  istRechts:k=>k[3],grund:k=>k[4],okText:w=>w?"Echt ✓":"Fake erkannt! 🚩",fehlText:k=>k[3]?"Das ist echt – den Absender kennst du.":"Vorsicht, das ist Fake!"});

/* ===== 4. URL-Detektiv: in der Adresszeile die falsche Stelle anklicken – oder „Alles echt“ ===== */
function urlDetektiv({titel,punkte=10,merke,auftrag,runden:RUNDEN_,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(RUNDEN_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let warte=false;
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{const [url,von,bis,grund,logo]=runden[d.r]||[];
    el.innerHTML=laptop(`<div class="kb-feld ud">${fertig()?"":lpFenster("Browser","🌐",`<div class="ud-leiste"><span class="ud-schloss">🔒</span><div class="ud-url">${[...url].map((c,i)=>`<button class="ud-z" data-i="${i}">${esc(c)}</button>`).join("")}</div></div>
        <div class="ud-seite"><span>${logo||"🌐"}</span><small>Seite wird geladen …</small></div>`,{cls:"auf ud-fenster",farbe:"#6b7390"})}
      ${fertig()?"":`<button class="btn ud-echt" id="ude">✅ Alles echt</button><div class="ud-grund" id="udg"></div>`}</div>`,{leiste:"URL-Detektiv",fort:[d.r,runden.length]});
    if(fertig()){tfFertig(el,"Adress-Profi! 🔎");return}
    const fx=lpFx(el),weiter=()=>{d.r++;ctx.speichern();setTimeout(()=>{warte=false;zeichne();if(fertig())ctx.geschafft(punkte)},1800)};
    el.querySelectorAll(".ud-z").forEach(b=>b.onclick=()=>{if(warte)return;const i=+b.dataset.i;
      if(von!=null&&i>=von&&i<bis){warte=true;el.querySelectorAll(".ud-z").forEach((z,k)=>{if(k>=von&&k<bis)z.classList.add("falsch")});el.querySelector("#udg").innerHTML="🚩 "+grund;fx.jubel(b,"Erwischt!");weiter()}
      else{ctx.fehler();fx.nein(b,von==null?"Hier ist alles okay":"Schau woanders!")}});
    el.querySelector("#ude").onclick=()=>{if(warte)return;if(von==null){warte=true;el.querySelector(".ud-url").classList.add("echt");el.querySelector("#udg").innerHTML="✅ "+grund;fx.jubel(el.querySelector(".ud-url"),"Echt!");weiter()}
      else{ctx.fehler();fx.nein(el.querySelector("#ude"),"Da stimmt was nicht!")}}};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Prüf zuerst alle Adressen.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ===== 5. Pop-up-Alarm: Fenster mit ✕ schließen – nie auf den großen Knopf! ===== */
const FK_POPS=[["⚠️ VIRUS GEFUNDEN!","Dein PC hat 37 Viren!","Jetzt reinigen"],["🎁 GEWONNEN!","Du bist der 1.000.000. Besucher!","Gewinn abholen"],["📱 iPhone gratis","Nur heute für dich!","Jetzt sichern"],["💎 10.000 Robux","Klick schnell!","Robux holen"],["🔊 Treiber fehlt","Video kann nicht starten.","Herunterladen"],["❤️ Jemand mag dich","Wer? Finde es heraus!","Anschauen"]];
function popupAlarm({titel,punkte=15,merke,auftrag,ziel:ZIEL_=10,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const ziel=leicht()?Math.ceil(ZIEL_*.6):ZIEL_;
  const d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;let aus=false,tim=0,nr=0;
  el.innerHTML=laptop(`<div class="kb-feld pp"><div class="pp-feld" id="ppf"><div class="pp-seite">${lpFenster("Hausaufgaben-Hilfe","🌐",`<div class="pp-inhalt">📚 Mathe: 7 × 8 = ?<br>🧮 Tipp: Zähl in Achter-Schritten …</div>`,{cls:"auf pp-hinten",farbe:"#6b7390"})}</div>
    <div class="ar-zahl" id="ppz">✕ <b>${Math.min(d.n,ziel)}</b> / ${ziel}</div></div></div>`,{leiste:"Pop-up-Alarm"});
  const F=el.querySelector("#ppf"),fx=lpFx(el);
  const zahl=()=>{const z=el.querySelector("#ppz b");z.textContent=Math.min(d.n,ziel);fx.hopp(z.parentNode)};
  const neu=()=>{if(aus||F.querySelectorAll(".pp-pop").length>=3)return;const [t,txt,k]=FK_POPS[nr++%FK_POPS.length],p=document.createElement("div");p.className="pp-pop";
    const B=F.clientWidth,H=F.clientHeight;p.style.left=(10+Math.random()*(B-250))+"px";p.style.top=(10+Math.random()*(H-150))+"px";
    p.innerHTML=`<div class="pp-kopf"><b>${t}</b><button class="pp-x" aria-label="Schließen">✕</button></div><p>${txt}</p><button class="pp-falle">${k}</button>`;F.append(p);
    p.querySelector(".pp-x").onclick=()=>{if(aus)return;p.classList.add("zu");fx.popAn(p.querySelector(".pp-x"),lpZuf(["Zu!","Weg!","Tschüss!"]),"#0f7a5f",0,-10);setTimeout(()=>p.remove(),250);
      d.n++;ctx.speichern();zahl();if(d.n>=ziel){ende();ctx.geschafft(punkte)}};
    p.querySelector(".pp-falle").onclick=()=>{if(aus)return;ctx.fehler();fx.nein(p,"Falle!");agentSag("Nie auf den großen Knopf – nur auf ✕!","oops")}};
  const takt=()=>{if(aus)return;neu();tim=setTimeout(takt,Math.max(700,1500-d.n*70))};
  const ende=()=>{aus=true;clearTimeout(tim);F.querySelectorAll(".pp-pop").forEach(p=>p.remove());tfFertig(el,"Alles zu! 🧹")};
  ctx.beimVerlassen(()=>{aus=true;clearTimeout(tim)});
  if(d.n>=ziel)ende();else tim=setTimeout(takt,500);
  ctx.fertig=()=>!!(d.n>=ziel);ctx.pruefer=()=>{if(d.n>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,"Schließ die Pop-ups mit ✕.");return false};
  ctx.loesung=()=>{d.n=ziel;ende()};
}}}

/* ===== 6. Fakten-Check: Schritt für Schritt – erst „Wer schreibt?“, dann „Berichten andere?“, dann urteilen ===== */
function faktenCheck({titel,punkte=15,merke,auftrag,runden:RUNDEN_,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(RUNDEN_,.67);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let warte=false;
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{const r=runden[d.r]||{};
    el.innerHTML=laptop(`<div class="kb-feld fc">${fertig()?"":`<div class="fc-karte" id="fck"><small>Meldung im Internet</small><div class="fc-bild">${r.bild}</div><b>${r.titel}</b></div>
      <div class="fc-rechts"><div class="fc-schritt" id="fcs1"><span class="fc-nr">1</span><div class="fc-box"><button class="fc-tool puls" id="fct1">🔍 Wer hat das geschrieben?</button></div></div>
        <div class="fc-schritt zu" id="fcs2"><span class="fc-nr">2</span><div class="fc-box"><button class="fc-tool" id="fct2" disabled>🌐 Schreiben andere auch darüber?</button></div></div>
        <div class="fc-schritt zu" id="fcs3"><span class="fc-nr">3</span><div class="fc-box fc-urteil"><button class="fc-u fake" data-w="0" disabled>🚩 Fake</button><button class="fc-u echt" data-w="1" disabled>✅ Kann ich glauben</button></div></div></div>`}</div>`,
      {leiste:"Fakten-Check",fort:[d.r,runden.length]});
    if(fertig()){tfFertig(el,"Fakten-Profi! 📰");return}
    const fx=lpFx(el),frei=n=>{const x=el.querySelector("#fcs"+n);x.classList.remove("zu");x.querySelectorAll("button").forEach(b=>{b.disabled=false;b.classList.add("puls")})};
    el.querySelector("#fct1").onclick=e=>{const b=e.currentTarget;b.disabled=true;b.classList.remove("puls");
      b.insertAdjacentHTML("afterend",`<div class="fc-erg ${r.echt?"gut":"schlecht"}"><b>${r.quelle}</b><small>${r.echt?"✅ Bekannt – dort arbeiten echte Reporter.":"❓ Unbekannt – kein Name, keine Zeitung."}</small></div>`);frei(2)};
    el.querySelector("#fct2").onclick=e=>{const b=e.currentTarget;b.disabled=true;b.classList.remove("puls");
      b.insertAdjacentHTML("afterend",r.andere.length?`<div class="fc-erg gut"><b>Ja! ${r.andere.length===1?"Noch jemand berichtet":r.andere.length+" andere berichten"} auch:</b><small>${r.andere.map(a=>"📰 "+a).join("<br>")}</small></div>`:`<div class="fc-erg schlecht"><b>Nein – niemand sonst berichtet das.</b><small>Bei echten Neuigkeiten schreiben viele darüber.</small></div>`);frei(3)};
    el.querySelectorAll(".fc-u").forEach(b=>b.onclick=()=>{if(warte)return;const w=+b.dataset.w;
      if((w===1)===r.echt){warte=true;el.querySelector("#fck").insertAdjacentHTML("beforeend",`<div class="fc-stempel ${r.echt?"echt":"fake"}">${r.echt?"✅ STIMMT":"🚩 FAKE"}</div>`);
        el.querySelector("#fcs3 .fc-box").innerHTML=`<button class="btn hc-weiter">${d.r+1<runden.length?"Nächste Meldung ›":"Fertig ›"}</button>`;
        el.querySelector(".hc-weiter").onclick=()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)}}
      else{ctx.fehler();fx.nein(b,"Schau, was die Werkzeuge sagen!")}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Prüf jede Meldung Schritt für Schritt.");return false};
  ctx.loesung=()=>{d.r=runden.length;zeichne()};
}}}

/* ===== 7. Memory: Wort und Bedeutung finden (Karten drehen ohne 3D, damit nichts durchscheint) ===== */
function memoryPaare({titel,punkte=10,merke,auftrag,paare:PAARE_,art="Memory"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const paare=weniger(PAARE_,.8,3);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  if(!d.mix||d.mix.length!==paare.length*2){const k=paare.flatMap((p,i)=>[[i,0],[i,1]]);for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}d.mix=k;d.ok=[];ctx.speichern()}
  const FARB=["#ff9fb8","#ffbf7a","#8fe0a8","#8fb8ff","#c3a6ff","#ffe07a"];let offen=[],sperr=false;
  const vorne=(p,s)=>{const t=paare[p][s];if(!s&&paare[p][2])return`<div class="mm6-v wort"><span class="mm6-svg">${paare[p][2]}</span><b>${esc(t)}</b></div>`;if(s)return`<div class="mm6-v txt"><small>Bedeutung</small><b>${esc(t)}</b></div>`;const m=t.match(/^(\S+)\s(.+)$/u);return`<div class="mm6-v wort"><span>${m?m[1]:""}</span><b>${esc(m?m[2]:t)}</b></div>`};
  el.innerHTML=laptop(`<div class="kb-feld mm6"><div class="mm6-gitter" style="--n:${Math.ceil(d.mix.length/2)}">${d.mix.map(([p,s],k)=>`<button class="mm6-k${d.ok.includes(p)?" auf weg":""}" data-k="${k}" style="--f:${FARB[p%FARB.length]}">${vorne(p,s)}<div class="mm6-r"><span>?</span></div></button>`).join("")}</div></div>`,{leiste:"Memory",fort:[d.ok.length,paare.length]});
  const fx=lpFx(el),karte=k=>el.querySelector(`.mm6-k[data-k="${k}"]`);
  const dreh=(b,auf)=>{b.classList.remove("dreh");void b.offsetWidth;b.classList.add("dreh");setTimeout(()=>b.classList.toggle("auf",auf),140)};
  if(d.ok.length>=paare.length)tfFertig(el,"Alle Paare! 🧠");
  el.querySelectorAll(".mm6-k").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,[p]=d.mix[k];if(sperr||d.ok.includes(p)||offen.includes(k))return;dreh(b,true);offen.push(k);
    if(offen.length===2){const [a,c]=offen.map(x=>d.mix[x]);sperr=true;
      if(a[0]===c[0]){setTimeout(()=>{d.ok.push(a[0]);ctx.speichern();offen.forEach(x=>karte(x).classList.add("weg"));fx.jubel(b,"Paar!");offen=[];sperr=false;
        const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,paare.length);if(d.ok.length>=paare.length){setTimeout(()=>tfFertig(el,"Alle Paare! 🧠"),600);ctx.geschafft(punkte)}},450)}
      else setTimeout(()=>{offen.forEach(x=>{const e=karte(x);fx.wackel(e);setTimeout(()=>dreh(e,false),250)});offen=[];setTimeout(()=>sperr=false,450)},1300)}});
  ctx.fertig=()=>!!(d.ok.length>=paare.length);ctx.pruefer=()=>{if(d.ok.length>=paare.length){ctx.geschafft(punkte);return true}meldung(el,false,"Finde alle Paare.");return false};
  ctx.loesung=()=>{d.ok=paare.map((p,i)=>i);ctx.speichern()};
}}}

/* ===== 8. Kettenbrief: Was passiert, wenn alle weiterschicken? Dann stoppen. ===== */
function kettenbrief({titel,punkte=10,merke,auftrag,art="Fake"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.st=d.st||0;
  const ZAHL=[1,15,225,3375,50625];
  const zeichne=()=>{const s=d.st;
    const handys=s===0?"":`<div class="kb6-netz">${Array.from({length:Math.min(ZAHL[Math.min(s,4)],225)},(_,i)=>`<i style="animation-delay:${(i%40)*12}ms"></i>`).join("")}</div>`;
    el.innerHTML=laptop(`<div class="kb-feld kb6"><div class="kb6-links"><div class="ts6-handy klein"><div class="ts6-kopf"><span>👻</span><b>Unbekannt</b></div><div class="ts6-msg">Schick das an <b>15 Leute</b>, sonst passiert dir heute Nacht etwas Schlimmes!!! 👻👻</div></div>
        ${s<5?`<button class="btn" id="kbw">${s===0?"Was, wenn alle weiterschicken?":s<4?"Nächste Runde ➜":"Und jetzt?"}</button>`:""}</div>
      <div class="kb6-rechts">${s===0?`<div class="kb6-frage">🤔</div>`:s<5?`<div class="kb6-zahl"><b>${ZAHL[Math.min(s,4)].toLocaleString("de-DE")}</b> Handys mit Angst 😱</div>${handys}`
        :s===5?`<div class="kb6-wahl"><b>Was machst du?</b><button class="kb6-a" data-w="0">📤 An 15 weiterleiten</button><button class="kb6-a" data-w="1">🗑️ Löschen &amp; Erwachsenen zeigen</button></div>`
        :`<div class="kb6-wahl"><div class="kb6-stopp">✂️ Kette gestoppt!</div><small>Kettenbriefe sind immer erfunden. Es passiert nichts.</small></div>`}</div></div>`,{leiste:"Kettenbrief",fort:[Math.min(s,5),5]});
    const fx=lpFx(el);const b=el.querySelector("#kbw");if(b)b.onclick=()=>{d.st++;ctx.speichern();zeichne();if(d.st===4)fx.banner("Halb Duisburg hat Angst! 😱")};
    el.querySelectorAll(".kb6-a").forEach(a=>a.onclick=()=>{if(a.dataset.w==="1"){d.st=6;ctx.speichern();zeichne();lpFx(el).banner("Kette gestoppt! ✂️");ctx.geschafft(punkte)}
      else{ctx.fehler();fx.nein(a,"Dann geht es weiter!")}})};
  zeichne();
  ctx.fertig=()=>!!(d.st>=6);ctx.pruefer=()=>{if(d.st>=6){ctx.geschafft(punkte);return true}meldung(el,false,"Schau dir an, was passiert – und stopp die Kette.");return false};
  ctx.loesung=()=>{d.st=6;zeichne()};
}}}

/* ===== 9. Melden & Blockieren: Beweis-Screenshot, Melden, Grund, Blockieren ===== */
function meldenBlockieren({titel,punkte=10,merke,auftrag,art="Chat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;
  const HIN=["Mach zuerst einen <b>Screenshot</b> 📸 als Beweis","Öffne das Menü <b>⋮</b>","Wähle <b>Melden</b>","Warum meldest du?","Jetzt noch <b>blockieren</b>","Geschafft!"];
  const zeichne=()=>{const s=d.s;
    const menue=s===2?`<div class="mb-menue"><button data-m="x">🔇 Stummschalten</button><button data-m="melden">🚩 Melden</button><button data-m="x">🗑️ Chat löschen</button></div>`
      :s===3?`<div class="mb-menue"><b>Grund:</b><button data-m="x">Ich mag die Person nicht</button><button data-m="grund">Betrug / Spam</button><button data-m="x">Aus Versehen</button></div>`
      :s===4?`<div class="mb-menue"><b>Kontakt blockieren?</b><button data-m="block">⛔ Ja, blockieren</button><button data-m="x">Nein</button></div>`:"";
    el.innerHTML=laptop(`<div class="kb-feld mb"><div class="pa-info">${HIN[s]}</div>
      ${lpFenster("+49 1577 2…","💬",`<div class="ch-verlauf"><p class="ch-b du">Hey 😊 ich bin ein Talentscout! Schick mir Fotos von dir und deine Adresse, dann wirst du berühmt!!</p>${s>=5?'<p class="mb-info">⛔ Du hast diesen Kontakt blockiert und gemeldet.</p>':""}</div>${menue}`,{cls:"auf mb-fenster",farbe:"#19b48f"})
        .replace('<i class="lw-kn">',`<button class="mb-knopf${s===0?" puls":""}" id="mbs" title="Screenshot">📸</button><button class="mb-knopf${s===1?" puls":""}" id="mbm" title="Menü">⋮</button><i class="lw-kn">`)}
      ${d.foto?`<div class="mb-foto">📸 Beweis gespeichert</div>`:""}</div>`,{leiste:"Melden",fort:[Math.min(s,5),5]});
    const fx=lpFx(el),falsch=(e,t)=>{ctx.fehler();fx.nein(e,t)};
    el.querySelector("#mbs").onclick=e=>{if(s===0){d.foto=true;d.s=1;ctx.speichern();fx.schirm.classList.add("blitzweiss");setTimeout(()=>{fx.schirm.classList.remove("blitzweiss");zeichne()},300)}else if(s>0&&!d.foto)falsch(e.currentTarget,"Schon erledigt")};
    el.querySelector("#mbm").onclick=e=>{if(s===1){d.s=2;ctx.speichern();zeichne()}else if(s===0)falsch(e.currentTarget,"Erst 📸!")};
    el.querySelectorAll(".mb-menue button").forEach(b=>b.onclick=()=>{const m=b.dataset.m;
      if(s===2&&m==="melden"||s===3&&m==="grund"){d.s++;ctx.speichern();zeichne()}
      else if(s===4&&m==="block"){d.s=5;ctx.speichern();zeichne();lpFx(el).banner("Blockiert! ⛔");ctx.geschafft(punkte)}
      else falsch(b,"Nicht das!")});
    if(s>=5)tfFertig(el,"Gemeldet & blockiert! ⛔")};
  zeichne();
  ctx.fertig=()=>!!(d.s>=5);ctx.pruefer=()=>{if(d.s>=5){ctx.geschafft(punkte);return true}meldung(el,false,"Mach alle Schritte: Screenshot, Melden, Blockieren.");return false};
  ctx.loesung=()=>{d.s=5;d.foto=true;zeichne()};
}}}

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

/* ---------- Spiele für Station 12 „Robo-Labyrinth“ und 13 „Schleifen-Profi“ (seit 08.12.2026) ----------
   Laptop-Stil. roboLab (Programm bauen und starten, mit Bug-Vorgabe, Befehls-Grenze und Schleifen),
   roboZiel (Programm lesen: Wo landet der Roboter?), roboBug (den einen falschen Befehl finden und ersetzen).
   Karte: # Wand, . Weg, S Start, Z Ziel, M Münze. Programm-Text wie bei robo(): "R R D 3x(R D) U".
   Nutzt RB/roboParse/roboFlach/roboZahl aus 00-spezial.js und AL_BEF/alRobo aus 00-spieleC.js. */

const RL_STERN=`<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd54a" stroke="#1f2340" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
const RL_MUENZE=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="#ffc21a" stroke="#1f2340" stroke-width="2.6"/><circle cx="20" cy="20" r="8" fill="none" stroke="#f29a0c" stroke-width="2.4"/><path d="M15 14l4-3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const RL_KNALL=`<svg viewBox="0 0 40 40"><path d="M20 2l4 10 10-5-5 10 10 4-10 4 5 10-10-5-4 10-4-10-10 5 5-10-10-4 10-4-5-10 10 5z" fill="#ff6b5e" stroke="#1f2340" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const RL_PLAY=`<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`;

function rlKarte(karte){const H=karte.length,W=karte[0].length,f=karte.map(r=>[...r]);let sx=0,sy=0;const muenzen=[];
  f.forEach((r,y)=>r.forEach((c,x)=>{if(c==="S"){sx=x;sy=y}if(c==="M")muenzen.push(y*W+x)}));return{H,W,f,sx,sy,muenzen}}
/* Programm simulieren: liefert Schritte mit Befehls-Index (für die Hervorhebung) */
function rlSim(K,prog){const {W,H,f,sx,sy,muenzen}=K;let x=sx,y=sy;const sp=[],ge=new Set();
  const flach=[];prog.forEach((t,i)=>{if(t.w){for(let r=0;r<t.w;r++)t.k.forEach((b,j)=>flach.push({c:b.c,i,j,r}))}else flach.push({c:t.c,i})});
  for(let s=0;s<flach.length;s++){const [,dx,dy]=RB[flach[s].c];const nx=x+dx,ny=y+dy;
    if(ny<0||ny>=H||nx<0||nx>=W||f[ny][nx]==="#")return{ok:false,crash:[nx,ny],x,y,sp,ge,flach,schritt:s};
    x=nx;y=ny;sp.push(y*W+x);if(f[y][x]==="M")ge.add(y*W+x);
    if(f[y][x]==="Z"&&ge.size===muenzen.length)return{ok:true,x,y,sp,ge,flach,schritt:s}}
  return{ok:false,ende:true,x,y,sp,ge,flach}}
function rlBrett(K,{gesammelt=new Set(),spur=[],id="rlb"}={}){const {W,H,f}=K;
  return`<div class="rl-brett" id="${id}" style="--w:${W};--h:${H}">${f.map((r,y)=>r.map((c,x)=>{const k=y*W+x;
    return`<span class="rl-z${c==="#"?" wand":""}${spur.includes(k)?" spur":""}" data-k="${k}">${c==="Z"?`<i class="rl-stern">${RL_STERN}</i>`:c==="M"&&!gesammelt.has(k)?`<i class="rl-muenze">${RL_MUENZE}</i>`:c==="S"?`<i class="rl-start"></i>`:""}</span>`}).join("")).join("")}
    <div class="rl-robo">${alRobo("froh",40)}</div></div>`}
const rlSetz=(el,K,x,y)=>{const r=el.querySelector(".rl-robo");if(!r)return;r.style.left=`calc(${x} * 100% / ${K.W})`;r.style.top=`calc(${y} * 100% / ${K.H})`};

/* ===== 1. roboLab: Programm bauen und starten ===== */
function roboLab({titel,punkte=10,merke,auftrag,karte,max,schleifen,vorgabe,loesung,art="Robo-Labyrinth"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const K=rlKarte(karte),d=ctx.daten.lp||(ctx.daten.lp={});if(!d.prog){d.prog=roboParse(vorgabe);ctx.speichern()}d.f=d.f||0;
  let offen=d.offen??null,laeuft=0,aus=false;ctx.beimVerlassen(()=>{aus=true;clearTimeout(laeuft);document.removeEventListener("keydown",tast)});
  const fertig=()=>!!d.ok;
  const chips=()=>d.prog.map((t,i)=>t.w?`<span class="rl-loop${offen===i?" offen":""}" data-loop="${i}"><span class="rl-lk"><button data-wm="${i}" aria-label="weniger">−</button><b>${t.w}×</b><button data-wp="${i}" aria-label="mehr">+</button></span>
      ${t.k.map((x,j)=>`<button class="al-chip b${x.c}" data-li="${i}" data-lj="${j}">${AL_BEF[x.c]}</button>`).join("")}${offen===i?`<button class="rl-zu" data-zu="${i}">fertig</button>`:t.k.length?"":`<em>leer</em>`}<button class="rl-weg" data-wl="${i}" aria-label="Schleife löschen">${NN_IC.stopp}</button></span>`
    :`<button class="al-chip b${t.c}" data-i="${i}">${AL_BEF[t.c]}</button>`).join("");
  const zeichne=(sp=[])=>{const n=roboZahl(d.prog),zuviel=max&&n>max;
    el.innerHTML=laptop(`<div class="kb-feld rl">${rlBrett(K,{spur:sp})}
      <div class="rl-seite"><div class="rl-kopf">${vorgabe?`<span class="rl-bug">BUG-ALARM</span>`:""}<b>Dein Programm</b><span class="rl-n${zuviel?" zuviel":""}">${n}${max?` / ${max}`:""} Befehle</span></div>
        <div class="rl-prog">${chips()||`<span class="rl-leer">Klick unten auf die Pfeile!</span>`}</div>
        ${fertig()?"":`<div class="rl-steuer"><div class="rl-pad">${["U","L","R","D"].map(k=>`<button class="rl-p p${k}" data-add="${k}" aria-label="${k}">${AL_BEF[k]}</button>`).join("")}</div>
          <div class="rl-knoepfe">${schleifen?`<button class="btn ghost rl-wdh" id="rlw" ${offen!=null?"disabled":""}>${NN_IC.kreis}Wiederhole</button>`:""}
            <button class="btn rl-los" id="rls">${RL_PLAY}Start</button><button class="btn ghost" id="rlx">Alles löschen</button></div></div>
          <small class="rl-tipp">${offen!=null?"Die Pfeile kommen jetzt <b>in die Schleife</b>. Stell mit + und − ein, wie oft.":"Klick einen Befehl im Programm an, um ihn zu löschen."}${K.muenzen.length?" Sammle alle Münzen!":""}</small>`}</div></div>`,{leiste:"Robo-Labyrinth"});
    rlSetz(el,K,K.sx,K.sy);
    if(fertig()){const r=rlSim(K,d.prog);rlSetz(el,K,r.x,r.y);tfFertig(el,"Ziel erreicht!");return}
    const neu=()=>{d.offen=offen;ctx.speichern();zeichne()};
    el.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>add(b.dataset.add));
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{d.prog.splice(+b.dataset.i,1);if(offen!=null&&offen>=d.prog.length)offen=null;neu()});
    el.querySelectorAll("[data-li]").forEach(b=>b.onclick=e=>{e.stopPropagation();d.prog[+b.dataset.li].k.splice(+b.dataset.lj,1);neu()});
    el.querySelectorAll("[data-wm]").forEach(b=>b.onclick=e=>{e.stopPropagation();const t=d.prog[+b.dataset.wm];t.w=Math.max(2,t.w-1);neu()});
    el.querySelectorAll("[data-wp]").forEach(b=>b.onclick=e=>{e.stopPropagation();const t=d.prog[+b.dataset.wp];t.w=Math.min(9,t.w+1);neu()});
    el.querySelectorAll("[data-wl]").forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.wl;d.prog.splice(i,1);offen=null;neu()});
    el.querySelectorAll("[data-zu]").forEach(b=>b.onclick=e=>{e.stopPropagation();offen=null;neu()});
    el.querySelectorAll("[data-loop]").forEach(b=>b.onclick=()=>{offen=+b.dataset.loop;neu()});
    el.querySelector("#rlw")?.addEventListener("click",()=>{d.prog.push({w:2,k:[]});offen=d.prog.length-1;neu()});
    el.querySelector("#rlx").onclick=()=>{d.prog=[];offen=null;neu()};
    el.querySelector("#rls").onclick=start};
  const add=c=>{if(laeuft||fertig())return;if(offen!=null&&d.prog[offen])d.prog[offen].k.push({c});else d.prog.push({c});d.offen=offen;ctx.speichern();zeichne();
    const p=el.querySelector(".rl-prog");p.scrollTop=p.scrollHeight};
  const tast=e=>{const m={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R"}[e.key];if(m&&el.isConnected&&!laeuft){e.preventDefault();add(m)}else if(e.key==="Enter"&&!laeuft&&el.isConnected&&!fertig()){e.preventDefault();start()}};
  document.addEventListener("keydown",tast);
  const start=()=>{if(laeuft||fertig())return;const fx=lpFx(el);
    if(!d.prog.length)return meldung(el,false,"Dein Programm ist noch leer. Klick auf die Pfeile!");
    if(d.prog.some(t=>t.w&&!t.k.length))return meldung(el,false,"In deiner Schleife steht noch nichts drin.");
    offen=null;d.offen=null;zeichne();const r=rlSim(K,d.prog),bis=r.ok||r.ende?r.sp.length:r.schritt;let s=0;const ms=Math.max(150,Math.min(320,6000/Math.max(1,r.flach.length)));
    el.querySelectorAll(".rl-steuer button").forEach(b=>b.disabled=true);el.querySelector(".kb-feld").classList.add("laeuft");
    const markier=st=>{el.querySelectorAll(".rl-prog .jetzt").forEach(c=>c.classList.remove("jetzt"));if(!st)return;
      const c=st.j!=null?el.querySelector(`[data-li="${st.i}"][data-lj="${st.j}"]`):el.querySelector(`.rl-prog [data-i="${st.i}"]`);c?.classList.add("jetzt");
      if(st.r!=null){const L=el.querySelector(`[data-loop="${st.i}"] .rl-lk b`);if(L)L.textContent=`${st.r+1}/${d.prog[st.i].w}`}};
    const schritt=()=>{if(aus)return;
      if(s<bis){const k=r.sp[s];markier(r.flach[s]);rlSetz(el,K,k%K.W,Math.floor(k/K.W));el.querySelector(`.rl-z[data-k="${k}"]`)?.classList.add("spur");
        if(r.ge.has(k)){const m=el.querySelector(`.rl-z[data-k="${k}"] .rl-muenze`);if(m){m.classList.add("weg");const p=fx.rel(m);lpFunken(el,p.x,p.y,8)}}
        s++;laeuft=setTimeout(schritt,ms);return}
      laeuft=0;el.querySelector(".kb-feld").classList.remove("laeuft");
      if(!r.ok&&!r.ende){markier(r.flach[r.schritt]);const ro=el.querySelector(".rl-robo");ro.classList.add("crash");ro.insertAdjacentHTML("beforeend",`<i class="rl-knall">${RL_KNALL}</i>`);
        d.f++;if(d.f%2===0)ctx.fehler();ctx.speichern();agentSag("Bumm! Gegen die Wand. Der rote Befehl ist schuld – reparier ihn!","oops");
        lpSchrei(el,"BUMM!","Gegen die Wand gefahren","#f2643b",true);setTimeout(()=>{if(!aus)reset()},1700);return}
      markier(null);
      if(!r.ok){d.f++;if(d.f%2===0)ctx.fehler();ctx.speichern();
        const mz=K.muenzen.length&&r.ge.size<K.muenzen.length&&K.f[r.y][r.x]==="Z";lpSchrei(el,mz?"MÜNZEN FEHLEN!":"NICHT ANGEKOMMEN",mz?"Erst alle Münzen holen":"Das Programm ist zu kurz","#f2a20c",true);setTimeout(()=>{if(!aus)reset()},1600);return}
      if(max&&roboZahl(d.prog)>max){lpSchrei(el,"ZU LANG!",`${roboZahl(d.prog)} Befehle – erlaubt sind ${max}`,"#f2a20c",true);agentSag(`Ziel erreicht, aber zu viele Befehle. Schaffst du es mit ${max}?${schleifen?" Tipp: Nimm Wiederhole!":""}`,"oops");setTimeout(()=>{if(!aus)reset()},1800);return}
      el.querySelector(".rl-robo").innerHTML=alRobo("jubelt",40);const st=el.querySelector(".rl-stern");const p=fx.rel(st);lpFunken(el,p.x,p.y,14,"#ffd54a");
      d.ok=true;ctx.speichern();lpSchrei(el,"ZIEL!",vorgabe?"Bug repariert!":"Super programmiert!","#19b48f");ctx.geschafft(punkte);setTimeout(()=>{if(!aus)zeichne()},1300)};
    laeuft=setTimeout(schritt,250)};
  const reset=()=>{zeichne()};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Bring den Roboter mit Start zum Stern.");return false};
  ctx.loesung=()=>{clearTimeout(laeuft);laeuft=0;d.prog=roboParse(loesung);offen=null;d.offen=null;const r=rlSim(K,d.prog);d.ok=r.ok&&(!max||roboZahl(d.prog)<=max);if(!d.ok)console.warn("ROBO-LOESUNG FALSCH",titel);ctx.speichern();zeichne()};
}}}

/* Programm als Chips nur zum Lesen */
const rlLesen=(prog,mark=-1)=>prog.map((t,i)=>t.w?`<span class="rl-loop"><span class="rl-lk"><b>${t.w}×</b></span>${t.k.map(x=>`<span class="al-chip b${x.c}">${AL_BEF[x.c]}</span>`).join("")}</span>`
  :`<button class="al-chip b${t.c}${mark===i?" bug":""}" data-i="${i}">${AL_BEF[t.c]}</button>`).join("");

/* ===== 2. roboZiel: Wo landet der Roboter? Klick das Feld ===== */
function roboZiel({titel,punkte=10,merke,auftrag,runden:R_,art="Programm lesen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{const ru=runden[Math.min(d.r,runden.length-1)],K=rlKarte(ru.karte),prog=roboParse(ru.prog);
    el.innerHTML=laptop(`<div class="kb-feld rl rl-lesen">${rlBrett(K)}<div class="rl-seite"><div class="rl-kopf"><b>Wo landet der Roboter?</b><span class="rl-n">Runde ${Math.min(d.r+1,runden.length)} von ${runden.length}</span></div>
      <div class="rl-prog lesen">${rlLesen(prog)}</div><small class="rl-tipp">Lies das Programm im Kopf – und klick dann auf das Feld, wo der Roboter <b>am Ende</b> steht.</small></div></div>`,{leiste:"Programm lesen",fort:[d.r,runden.length]});
    rlSetz(el,K,K.sx,K.sy);
    if(fertig()){tfFertig(el,"Programme gelesen!");return}
    const r=rlSim(K,prog),ziel=r.sp.length?r.sp[r.sp.length-1]:K.sy*K.W+K.sx,fx=lpFx(el);
    el.querySelectorAll(".rl-z:not(.wand)").forEach(z=>z.onclick=()=>{if(sperr)return;const k=+z.dataset.k;
      if(k!==ziel){ctx.fehler();z.classList.remove("nein");void z.offsetWidth;z.classList.add("nein");fx.nein(z,"Nicht hier");agentSag("Geh das Programm Befehl für Befehl mit dem Finger durch.","oops");return}
      sperr=true;z.classList.add("tipp");let s=0;const ch=[...el.querySelectorAll(".rl-prog .al-chip")];
      const lauf=()=>{if(aus)return;if(s<r.sp.length){const q=r.sp[s];rlSetz(el,K,q%K.W,Math.floor(q/K.W));el.querySelector(`.rl-z[data-k="${q}"]`).classList.add("spur");s++;setTimeout(lauf,200);return}
        const p=fx.rel(z);lpFunken(el,p.x,p.y,10);lpSchrei(el,"GENAU!","",'#19b48f',true);
        setTimeout(()=>{if(aus)return;d.r++;ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1100)};setTimeout(lauf,200)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Klick auf das Feld, wo der Roboter landet.");return false};
  ctx.loesung=()=>{d.r=runden.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. roboBug: Ein Befehl ist falsch – finden und ersetzen ===== */
function roboBug({titel,punkte=15,merke,auftrag,karte,prog,richtig,art="Debugging"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const K=rlKarte(karte),P=roboParse(prog),d=ctx.daten.lp||(ctx.daten.lp={});let aus=false,sperr=false,wahl=-1;ctx.beimVerlassen(()=>{aus=true});
  const bugI=P.findIndex((t,i)=>!t.w&&t.c!==richtig&&rlSim(K,P.map((x,j)=>j===i?{c:richtig}:x)).ok);
  const fertig=()=>!!d.ok;
  const zeichne=()=>{const Q=fertig()?P.map((x,j)=>j===bugI?{c:richtig}:x):P;
    el.innerHTML=laptop(`<div class="kb-feld rl rl-bugj">${rlBrett(K)}<div class="rl-seite"><div class="rl-kopf"><span class="rl-bug">BUG-JAGD</span><b>Ein Befehl ist falsch!</b></div>
      <div class="rl-prog lesen">${rlLesen(Q,fertig()?-1:wahl)}</div>
      ${fertig()?"":`<div class="rl-knoepfe"><button class="btn ghost" id="rbt">${RL_PLAY}Testlauf</button></div>
      ${wahl>=0?`<div class="rl-ersatz"><small>Welcher Befehl muss hier hin?</small>${["U","L","R","D"].map(k=>`<button class="al-chip b${k}" data-neu="${k}">${AL_BEF[k]}</button>`).join("")}</div>`:`<small class="rl-tipp">Mach einen <b>Testlauf</b> und schau, wo es schiefgeht. Dann klick den <b>falschen</b> Befehl an.</small>`}`}</div></div>`,{leiste:"Bug-Jagd"});
    rlSetz(el,K,K.sx,K.sy);
    if(fertig()){const r=rlSim(K,Q);rlSetz(el,K,r.x,r.y);tfFertig(el,"Bug gefunden!");return}
    const fx=lpFx(el);
    el.querySelector("#rbt").onclick=()=>{if(sperr)return;sperr=true;const r=rlSim(K,P),bis=r.ende?r.sp.length:r.schritt;let s=0;
      const lauf=()=>{if(aus)return;if(s<bis){const q=r.sp[s];rlSetz(el,K,q%K.W,Math.floor(q/K.W));el.querySelector(`.rl-z[data-k="${q}"]`).classList.add("spur");s++;setTimeout(lauf,230);return}
        if(!r.ende){const ro=el.querySelector(".rl-robo");ro.classList.add("crash");ro.insertAdjacentHTML("beforeend",`<i class="rl-knall">${RL_KNALL}</i>`)}
        else meldung(el,false,"Der Roboter kommt nicht beim Stern an.");setTimeout(()=>{if(aus)return;sperr=false;zeichne()},1500)};setTimeout(lauf,200)};
    el.querySelectorAll(".rl-prog [data-i]").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;
      if(i!==bugI){ctx.fehler();fx.nein(b,"Der stimmt");agentSag("Dieser Befehl ist richtig. Wo genau fährt der Roboter falsch?","oops");return}wahl=i;zeichne()});
    el.querySelectorAll("[data-neu]").forEach(b=>b.onclick=()=>{if(sperr)return;
      if(b.dataset.neu!==richtig){ctx.fehler();fx.nein(b,"Probier einen anderen");return}
      sperr=true;d.ok=true;ctx.speichern();zeichne();const r=rlSim(K,P.map((x,j)=>j===bugI?{c:richtig}:x));
      lpSchrei(el,"BUG WEG!","Der Roboter fährt zum Ziel","#19b48f");ctx.geschafft(punkte)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Finde den falschen Befehl.");return false};
  ctx.loesung=()=>{d.ok=true;ctx.speichern();zeichne()};
  if(bugI<0)console.warn("ROBO-BUG ohne eindeutige Lösung",titel);
}}}

/* ---------- Spiele für Station 13 „Schleifen-Profi“ (seit 08.12.2026) ----------
   loopWahl (welche Schleife ist gleich dem langen Programm?), loopWieOft (wie oft muss die Schleife laufen, damit das Bild passt?).
   Programm-Text wie bei malRoboter: "M 5x(R M)" (R L U D gehen, M malen). Nutzt AL_BEF, alRobo (00-spieleC.js), malTeile/malFlach. */

const alLesen=t=>malTeile(t).map(x=>typeof x==="string"?`<span class="al-chip b${x}">${AL_BEF[x]}</span>`
  :`<span class="rl-loop"><span class="rl-lk"><b>${x.w}×</b></span>${x.k.map(b=>`<span class="al-chip b${b}">${AL_BEF[b]}</span>`).join("")}</span>`).join("");
const alZahl=t=>malTeile(t).reduce((a,x)=>a+(typeof x==="string"?1:1+x.k.length),0);

/* ===== 1. loopWahl: Welche kurze Fassung macht genau dasselbe? runden:[{lang,opts:[…]}] ===== */
function loopWahl({titel,punkte=10,merke,auftrag,runden:R_,art="Schleifen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.mix=d.mix||{};let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{const ru=runden[Math.min(d.r,runden.length-1)],soll=malFlach(ru.lang).join(" ");
    if(!d.mix[d.r]){d.mix[d.r]=lpMisch(ru.opts.map((o,i)=>i));ctx.speichern()}
    el.innerHTML=laptop(`<div class="kb-feld lwahl">${fertig()?"":`<div class="lw-lang"><div class="lw-k"><b>Langes Programm</b><span>${alZahl(ru.lang)} Befehle</span></div><div class="lw-chips">${alLesen(ru.lang)}</div></div>
      <div class="lw-pfeil">${AL_BEF.D}<span>Welche Schleife macht <b>genau dasselbe</b>?</span></div>
      <div class="lw-opts">${d.mix[d.r].map(i=>`<button class="lw-opt" data-i="${i}"><div class="lw-chips">${alLesen(ru.opts[i])}</div><small>${alZahl(ru.opts[i])} Befehle</small></button>`).join("")}</div>`}</div>`,{leiste:"Schleifen-Wahl",fort:[d.r,runden.length]});
    if(fertig()){tfFertig(el,"Schleifen erkannt!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".lw-opt").forEach(b=>b.onclick=()=>{if(sperr)return;const o=ru.opts[+b.dataset.i];
      if(malFlach(o).join(" ")!==soll){ctx.fehler();b.classList.add("falsch");fx.nein(b,"Zähl nochmal!");agentSag("Zähl, wie oft sich das Muster wiederholt – und was in der Schleife steht.","oops");return}
      sperr=true;b.classList.add("ok");const m=fx.rel(b);lpFunken(el,m.x,m.y,10);fx.pop(m.x,m.y-40,`${alZahl(ru.lang)-alZahl(o)} Befehle gespart!`,"#0f7a5f");
      setTimeout(()=>{if(aus)return;d.r++;ctx.speichern();sperr=false;zeichne();if(fertig()){lpSchrei(el,"SCHLEIFEN-BLICK!","Alle Muster erkannt","#19b48f");ctx.geschafft(punkte)}},1300)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Wähle immer die passende Schleife.");return false};
  ctx.loesung=()=>{d.r=runden.length;ctx.speichern();zeichne()};
}}}

/* ===== 2. loopWieOft: Zielbild ist da – wie oft muss die Schleife laufen? runden:[{w,h,vor,koerper,n,nach}] ===== */
function loopWieOft({titel,punkte=15,merke,auftrag,runden:R_,art="Schleifen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(R_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.r>=runden.length;
  const lauf=(ru,n)=>{const {w,h}=ru;const bef=malFlach(`${ru.vor||""} ${n}x(${ru.koerper}) ${ru.nach||""}`);let x=0,y=0;const weg=[[0,0]],bild=new Set();let raus=false;
    for(const b of bef){if(b==="R")x++;if(b==="L")x--;if(b==="U")y--;if(b==="D")y++;if(x<0||y<0||x>=w||y>=h){raus=true;break}if(b==="M")bild.add(y*w+x);weg.push([x,y,b])}return{weg,bild,raus}};
  const zeichne=()=>{const ru=runden[Math.min(d.r,runden.length-1)],{w,h}=ru,ziel=lauf(ru,ru.n).bild;
    el.innerHTML=laptop(`<div class="kb-feld al-rm lo">${fertig()?"":`<div class="al-prog"><div class="al-prog-k">${nnIc("kreis")}<b>Programm</b><small>Runde ${d.r+1} von ${runden.length}</small></div>
        <div class="al-chips">${ru.vor?alLesen(ru.vor):""}<span class="rl-loop lo-loop"><span class="rl-lk"><b class="lo-n">?×</b></span>${malFlach(ru.koerper).map(b=>`<span class="al-chip b${b}">${AL_BEF[b]}</span>`).join("")}</span>${ru.nach?alLesen(ru.nach):""}</div>
        <p class="lo-frage">Wie oft muss die Schleife laufen, damit genau das <b>Zielbild</b> entsteht?</p>
        <div class="lo-zahlen">${[2,3,4,5,6,7,8,9].map(z=>`<button class="lo-z" data-z="${z}">${z}</button>`).join("")}</div></div>
      <div class="al-netz-w"><div class="al-netz" style="--w:${w};--h:${h}">${Array.from({length:w*h},(_,i)=>`<span class="al-z${ziel.has(i)?" lo-ziel":""}${i===0?" start":""}" data-i="${i}"></span>`).join("")}<div class="al-figur" id="alf">${alRobo("froh",40)}</div></div>
        <small class="lo-leg"><i></i>Zielbild</small></div>`}</div>`,{leiste:"Wie oft?",fort:[d.r,runden.length]});
    if(fertig()){tfFertig(el,"Schleifen-Zähler!");return}
    const F=el.querySelector("#alf"),fx=lpFx(el),setz=(px,py)=>{F.style.left=`calc(${px} * 100% / ${w})`;F.style.top=`calc(${py} * 100% / ${h})`};setz(0,0);
    el.querySelectorAll(".lo-z").forEach(b=>b.onclick=()=>{if(sperr)return;sperr=true;const n=+b.dataset.z,r=lauf(ru,n);el.querySelector(".lo-n").textContent=n+"×";
      el.querySelectorAll(".lo-z").forEach(q=>q.disabled=true);b.classList.add("gewaehlt");let s=1;const ms=Math.max(90,Math.min(200,3600/r.weg.length));
      const schritt=()=>{if(aus)return;if(s<r.weg.length){const [px,py,c]=r.weg[s];setz(px,py);if(c==="M")el.querySelector(`.al-z[data-i="${py*w+px}"]`).classList.add("gemalt");s++;setTimeout(schritt,ms);return}
        const gleich=!r.raus&&r.bild.size===ziel.size&&[...ziel].every(i=>r.bild.has(i));
        if(gleich){lpSchrei(el,"PASST GENAU!",`${n}-mal wiederholen`,"#19b48f",true);setTimeout(()=>{if(aus)return;d.r++;ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1400)}
        else{ctx.fehler();lpSchrei(el,r.raus?"RAUSGEFAHREN!":n<ru.n?"ZU WENIG!":"ZU VIEL!",r.raus?"Der Roboter fällt vom Feld":"Vergleich mit dem Zielbild","#f2643b",true);
          agentSag("Zähl, wie oft sich das Muster im Zielbild wiederholt.","oops");setTimeout(()=>{if(aus)return;sperr=false;zeichne()},1700)}};setTimeout(schritt,200)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Finde für jede Runde die richtige Zahl.");return false};
  ctx.loesung=()=>{d.r=runden.length;ctx.speichern();zeichne()};
}}}

/* ---------- Spiele für Station 14 „Suchen & Sortieren“ (seit 08.12.2026) ----------
   zahlJagd (binäre Suche: bis 100 als Zahlenfeld, darüber mit Zahlen-Tasten und Bereichs-Balken),
   kartenSuche (verdeckte Karten, sortiert oder nicht), kistenWaage (Balkenwaage: vergleichen und ordnen),
   blasenSort (Nachbarn tauschen, Säulen). */

const SU_KISTE=(f,b)=>`<svg viewBox="0 0 60 56"><path d="M6 16h48v34H6z" fill="${f}" stroke="#1f2340" stroke-width="3.5" stroke-linejoin="round"/><path d="M6 16l8-10h32l8 10" fill="#fff" fill-opacity=".35" stroke="#1f2340" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 16v34M38 16v34" stroke="#1f2340" stroke-opacity=".25" stroke-width="3"/><text x="30" y="42" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" stroke="#1f2340" stroke-width="1" font-family="sans-serif">${b}</text></svg>`;
const SU_FARBEN=["#ff6b5e","#2f6fd6","#19b48f","#f2a20c","#7a5af5","#e85aa6"];

/* ===== 1. zahlJagd: Geheimzahl finden. bis ≤ 100: Zahlenfeld. Sonst Tasten + Balken ===== */
function zahlJagd({titel,punkte=15,merke,auftrag,bis=100,max=7,runden:RN=1,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||0;d.f=d.f||0;let sperr=false,aus=false,los=null;ctx.beimVerlassen(()=>{aus=true;los&&los()});
  const neu=()=>{d.z=1+Math.floor(Math.random()*bis);d.v=[];d.lo=1;d.hi=bis;ctx.speichern()};if(!d.z)neu();
  const fertig=()=>d.ok>=RN,feld=bis<=100;
  const mitte=()=>Math.floor((d.lo+d.hi)/2);
  const zeichne=()=>{
    const kopf=`<div class="su-kopf"><span class="su-v">Versuch <b>${d.v.length}</b> von ${max}</span><span class="su-ber">Noch möglich: <b>${d.lo}</b> bis <b>${d.hi}</b></span>${RN>1?`<span class="su-v">Runde ${Math.min(d.ok+1,RN)} von ${RN}</span>`:""}</div>`;
    const inhalt=feld?`<div class="su-feld" style="--sp:10">${Array.from({length:bis},(_,i)=>{const z=i+1,g=d.v.includes(z);return`<button class="su-t${z<d.lo||z>d.hi?" weg":""}${g?" geraten":""}${d.f&&!g&&z===mitte()&&z>=d.lo&&z<=d.hi?" mitte":""}" data-z="${z}">${z}</button>`}).join("")}</div>`
      :`<div class="su-balken"><div class="su-bahn"><i style="left:${(d.lo-1)/bis*100}%;width:${(d.hi-d.lo+1)/bis*100}%"></i>${d.v.map(v=>`<b style="left:${(v-.5)/bis*100}%"></b>`).join("")}</div><div class="su-skala"><span>1</span><span>${bis/2}</span><span>${bis}</span></div></div>
        <div class="su-ein"><div class="su-letzt">${d.v.length?d.v.map(v=>`<span class="${v<d.z?"klein":v>d.z?"gross":"ok"}">${v}${v<d.z?" ↑":v>d.z?" ↓":""}</span>`).join(""):"<em>Noch kein Versuch</em>"}</div><div class="su-tipp-z"><span class="al-anz" id="sua">?</span>${bnPad()}</div></div>`;
    el.innerHTML=laptop(`<div class="kb-feld su">${fertig()?"":kopf+inhalt}</div>`,{leiste:"Zahlen-Detektiv",fort:RN>1?[d.ok,RN]:null});
    if(fertig()){tfFertig(el,"Zahl gefunden!");return}
    if(feld)el.querySelectorAll(".su-t:not(.weg):not(.geraten)").forEach(b=>b.onclick=()=>rate(+b.dataset.z,b));
    else{los&&los();los=bnPadBinden(el,"#sua",(v,leer)=>{leer();if(v<1||v>bis){meldung(el,false,`Nur Zahlen von 1 bis ${bis}!`);return}rate(v,el.querySelector(".su-tipp-z"))},4)}};
  const rate=(z,b)=>{if(sperr||fertig())return;const fx=lpFx(el);d.v.push(z);
    if(z===d.z){sperr=true;ctx.speichern();const n=d.v.length;
      if(n<=max){d.ok++;ctx.speichern();zeichne();const t=el.querySelector(`.su-t[data-z="${z}"]`);if(t){t.classList.add("treffer");const m=fx.rel(t);lpFunken(el,m.x,m.y,14)}
        lpSchrei(el,"GEFUNDEN!",`Die Zahl war ${z} – in ${n} ${n===1?"Versuch":"Versuchen"}`,"#19b48f");
        setTimeout(()=>{if(aus)return;sperr=false;if(fertig()){zeichne();ctx.geschafft(tfStrafe(punkte,d.f*3))}else{neu();zeichne()}},1700)}
      else{d.f++;ctx.fehler();lpSchrei(el,"ZU VIELE VERSUCHE",`Gefunden, aber erst nach ${n}. Neue Zahl!`,"#f2a20c",true);agentSag("Trick: Rate immer genau die Mitte der übrigen Zahlen!","oops");
        setTimeout(()=>{if(aus)return;sperr=false;neu();zeichne()},2200)}
      return}
    if(z<d.z)d.lo=Math.max(d.lo,z+1);else d.hi=Math.min(d.hi,z-1);ctx.speichern();
    const txt=z<d.z?"Größer!":"Kleiner!";zeichne();const t=el.querySelector(`.su-t[data-z="${z}"]`)||el.querySelector(".su-letzt span:last-child")||b;const m=fx.rel(t);fx.pop(m.x,m.y-34,txt,z<d.z?"#2f6fd6":"#e5483b");
    if(d.v.length>=max){d.f++;ctx.fehler();sperr=true;lpSchrei(el,"KEINE VERSUCHE MEHR",`Die Zahl war ${d.z}. Neue Runde!`,"#f2a20c",true);agentSag("Rate immer die Mitte – dann fällt jedes Mal die Hälfte weg.","oops");
      setTimeout(()=>{if(aus)return;sperr=false;neu();zeichne()},2300)}};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Finde die Geheimzahl.");return false};
  ctx.loesung=()=>{d.ok=RN;ctx.speichern();los&&los();los=null;zeichne()};
}}}

/* ===== 2. kartenSuche: Zahl unter verdeckten Karten finden (sortiert: halbieren!) ===== */
function kartenSuche({titel,punkte=15,merke,auftrag,n=15,max=4,sortiert=true,runden:RN=2,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||0;d.f=d.f||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const neu=()=>{const s=new Set();while(s.size<n)s.add(2+Math.floor(Math.random()*97));let a=[...s].sort((x,y)=>x-y);if(!sortiert)a=lpMisch(a);d.k=a;d.z=a[Math.floor(Math.random()*n)];d.auf=[];ctx.speichern()};if(!d.k)neu();
  const fertig=()=>d.ok>=RN;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld ks">${fertig()?"":`<div class="su-kopf"><span class="ks-ziel">Finde die <b>${d.z}</b></span><span class="su-v">Aufgedeckt: <b class="ks-n">${d.auf.length}</b>${sortiert?` von höchstens ${max}`:""}</span><span class="su-v">${sortiert?"Karten sind <b>sortiert</b>: klein → groß":"Karten liegen <b>durcheinander</b>"}</span></div>
      <div class="ks-reihe" style="--n:${n>16?Math.ceil(n/2):n}">${d.k.map((z,i)=>`<button class="ks-k${d.auf.includes(i)?" auf":""}${d.auf.includes(i)&&z===d.z?" treffer":""}" data-i="${i}"><span class="ks-r"><i>${i+1}</i></span><span class="ks-v">${z}</span></button>`).join("")}</div>
      ${sortiert?`<small class="rl-tipp">Tipp: Dreh zuerst die <b>mittlere</b> Karte um. Ist die Zahl kleiner, liegt deine Zahl rechts davon.</small>`:""}`}</div>`,{leiste:"Karten-Suche",fort:[d.ok,RN]});
    if(fertig()){tfFertig(el,"Karten-Detektiv!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".ks-k:not(.auf)").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;d.auf.push(i);ctx.speichern();b.classList.add("auf");el.querySelector(".ks-n").textContent=d.auf.length;
      if(d.k[i]===d.z){sperr=true;b.classList.add("treffer");const m=fx.rel(b);lpFunken(el,m.x,m.y,12);
        lpSchrei(el,"GEFUNDEN!",sortiert?`Mit ${d.auf.length}-mal Umdrehen`:`Du musstest ${d.auf.length} Karten umdrehen`,"#19b48f",true);
        setTimeout(()=>{if(aus)return;d.ok++;sperr=false;if(fertig()){ctx.speichern();zeichne();ctx.geschafft(tfStrafe(punkte,d.f*3))}else{neu();zeichne()}},1700);return}
      if(sortiert){const m=fx.rel(b);fx.pop(m.x,m.y-50,d.k[i]<d.z?"Weiter rechts!":"Weiter links!",d.k[i]<d.z?"#2f6fd6":"#e5483b");
        if(d.auf.length>=max){sperr=true;d.f++;ctx.fehler();lpSchrei(el,"ZU OFT GEDREHT","Neue Karten!","#f2a20c",true);agentSag("Immer die Mitte der übrigen Karten umdrehen!","oops");
          el.querySelectorAll(".ks-k").forEach(k=>k.classList.add("auf"));setTimeout(()=>{if(aus)return;sperr=false;neu();zeichne()},2400)}}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Finde die Zahl unter den Karten.");return false};
  ctx.loesung=()=>{d.ok=RN;ctx.speichern();zeichne()};
}}}

/* ===== 3. kistenWaage: Kisten paarweise wiegen und von leicht nach schwer einräumen ===== */
function kistenWaage({titel,punkte=15,merke,auftrag,n=4,maxVgl=0,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const B="ABCDEF".slice(0,n),d=ctx.daten.lp||(ctx.daten.lp={});let sperr=false,aus=false,auf=[];ctx.beimVerlassen(()=>{aus=true});
  const neu=()=>{d.g=lpMisch([...Array(n)].map((_,i)=>i+1));d.vgl=0;d.reg=[];d.modus="w";ctx.speichern()};if(!d.g)neu();
  const fertig=()=>!!d.ok;
  const zeichne=(kipp=0,links=-1,rechts=-1)=>{
    el.innerHTML=laptop(`<div class="kb-feld kw">${fertig()?"":`<div class="su-kopf"><span class="su-v">Gewogen: <b>${d.vgl}</b>${maxVgl?` von höchstens ${maxVgl}`:""}</span>
        <div class="kw-modus"><button class="${d.modus==="w"?"an":""}" data-m="w">Wiegen</button><button class="${d.modus==="r"?"an":""}" data-m="r">Ins Regal</button></div></div>
      <div class="kw-mitte"><div class="kw-kisten">${[...B].map((b,i)=>`<button class="kw-k${auf.includes(i)?" gewaehlt":""}${d.reg.includes(i)?" weg":""}" data-i="${i}">${SU_KISTE(SU_FARBEN[i],b)}</button>`).join("")}</div>
        <div class="kw-waage${kipp<0?" lschwer":kipp>0?" rschwer":""}" style="--kipp:${kipp}deg"><svg viewBox="0 0 300 150" class="kw-svg"><path d="M150 40v92M110 140h80" stroke="#1f2340" stroke-width="7" stroke-linecap="round"/><path d="M130 140l20-22 20 22z" fill="#7a5af5" stroke="#1f2340" stroke-width="3"/>
          <g class="kw-balken"><path d="M40 40h220" stroke="#1f2340" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="40" r="9" fill="#ffd54a" stroke="#1f2340" stroke-width="3"/>
            <g class="kw-schale l"><path d="M40 40v26M40 40l-22 30M40 40l22 30" stroke="#1f2340" stroke-width="2.5"/><path d="M10 70h60l-8 10H18z" fill="#c9cfdd" stroke="#1f2340" stroke-width="3"/></g>
            <g class="kw-schale r"><path d="M260 40l-22 30M260 40l22 30" stroke="#1f2340" stroke-width="2.5"/><path d="M230 70h60l-8 10h-44z" fill="#c9cfdd" stroke="#1f2340" stroke-width="3"/></g></g></svg>
          <div class="kw-auf l">${links>=0?SU_KISTE(SU_FARBEN[links],B[links]):""}</div><div class="kw-auf r">${rechts>=0?SU_KISTE(SU_FARBEN[rechts],B[rechts]):""}</div></div>
        <div class="kw-log">${(d.log||[]).slice(-4).map(t=>`<span>${t}</span>`).join("")||"<em>Klick zwei Kisten an, um sie zu wiegen.</em>"}</div></div>
      <div class="kw-regal"><small>leicht</small>${[...B].map((_,k)=>`<span class="kw-platz${d.reg[k]!=null?" voll":""}" data-k="${k}">${d.reg[k]!=null?SU_KISTE(SU_FARBEN[d.reg[k]],B[d.reg[k]]):k+1}</span>`).join("")}<small>schwer</small></div>`}</div>`,{leiste:"Balkenwaage"});
    if(fertig()){tfFertig(el,"Richtig sortiert!");return}
    const fx=lpFx(el);
    el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{if(sperr)return;d.modus=b.dataset.m;auf=[];ctx.speichern();zeichne()});
    el.querySelectorAll(".kw-platz.voll").forEach(p=>p.onclick=()=>{if(sperr)return;d.reg.splice(+p.dataset.k);ctx.speichern();zeichne()});
    el.querySelectorAll(".kw-k:not(.weg)").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;
      if(d.modus==="r"){d.reg.push(i);ctx.speichern();zeichne();if(d.reg.length===n)pruef();return}
      if(auf.includes(i)){auf=auf.filter(x=>x!==i);zeichne();return}auf.push(i);if(auf.length<2){zeichne();return}
      const [a,c]=auf;auf=[];d.vgl++;sperr=true;zeichne(0,a,c);
      setTimeout(()=>{if(aus)return;const k=d.g[a]>d.g[c]?-12:12;const wg=el.querySelector(".kw-waage");wg.style.setProperty("--kipp",k+"deg");wg.classList.add(k<0?"lschwer":"rschwer");
        const t=`${B[d.g[a]>d.g[c]?a:c]} ist schwerer als ${B[d.g[a]>d.g[c]?c:a]}`;d.log=[...(d.log||[]),t];ctx.speichern();
        setTimeout(()=>{if(aus)return;sperr=false;
          if(maxVgl&&d.vgl>maxVgl){d.f=(d.f||0)+1;ctx.fehler();lpSchrei(el,"ZU OFT GEWOGEN",`Höchstens ${maxVgl}-mal! Neue Kisten.`,"#f2a20c",true);d.log=[];neu();setTimeout(()=>{if(!aus)zeichne()},1500);return}
          zeichne(k,a,c);const lg=el.querySelector(".kw-log span:last-child");lg&&lg.classList.add("neu")},900)},350)})};
  const pruef=()=>{const ok=d.reg.every((i,k)=>d.g[i]===k+1);const fx=lpFx(el);
    if(ok){d.ok=true;ctx.speichern();lpSchrei(el,"PERFEKT SORTIERT!",`Mit ${d.vgl}-mal Wiegen`,"#19b48f");ctx.geschafft(punkte);setTimeout(()=>{if(!aus)zeichne()},1400);return}
    ctx.fehler();const erst=d.reg.findIndex((i,k)=>d.g[i]!==k+1);fx.nein(el.querySelector(`.kw-platz[data-k="${erst}"]`),"Stimmt nicht");agentSag("Ab dieser Stelle stimmt die Reihenfolge nicht. Wieg nochmal nach!","oops");
    d.reg=d.reg.slice(0,erst);d.modus="w";ctx.speichern();setTimeout(()=>{if(!aus)zeichne()},900)};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Räum alle Kisten von leicht nach schwer ins Regal.");return false};
  ctx.loesung=()=>{d.ok=true;ctx.speichern();zeichne()};
}}}

/* ===== 4. blasenSort: Säulen sortieren, nur Nachbarn tauschen ===== */
function blasenSort({titel,punkte=15,merke,auftrag,zahlen,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.a)d.a=zahlen.slice();d.t=d.t||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const mx=Math.max(...zahlen),sortiert=()=>d.a.every((v,i)=>i===0||d.a[i-1]<=v),fertig=()=>!!d.ok;
  const FB=["#ff6b5e","#f2a20c","#ffd54a","#8bd17c","#19b48f","#4fc3d9","#2f6fd6","#7a5af5","#b06ae0","#e85aa6"];
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld bs">${fertig()?"":`<div class="su-kopf"><span class="su-v">Getauscht: <b>${d.t}</b></span><span class="su-ber">Regel: Ist die <b>linke</b> Zahl größer? Dann tauschen!</span></div>`}
      <div class="bs-reihe" style="--n:${d.a.length}">${d.a.map((v,i)=>`<div class="bs-s" data-i="${i}"><div class="bs-saeule" style="height:${18+v/mx*82}%;--f:${FB[(v-1)%FB.length]}"><b>${v}</b></div>${i<d.a.length-1&&!fertig()?`<button class="bs-tausch" data-i="${i}" aria-label="tauschen"><svg viewBox="0 0 24 24"><path d="M5 9h13l-3-3M19 15H6l3 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:""}</div>`).join("")}</div></div>`,{leiste:"Tausch-Sortieren"});
    if(fertig()){tfFertig(el,"Sortiert!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".bs-tausch").forEach(b=>b.onclick=()=>{if(sperr)return;const i=+b.dataset.i;
      if(d.a[i]<=d.a[i+1]){ctx.fehler();fx.nein(b,"Stehen schon richtig");agentSag("Nur tauschen, wenn die linke Zahl größer ist!","oops");return}
      sperr=true;const s=el.querySelectorAll(".bs-s");const dx=s[i+1].offsetLeft-s[i].offsetLeft;s[i].querySelector(".bs-saeule").style.transform=`translateX(${dx}px)`;s[i+1].querySelector(".bs-saeule").style.transform=`translateX(${-dx}px)`;
      setTimeout(()=>{if(aus)return;[d.a[i],d.a[i+1]]=[d.a[i+1],d.a[i]];d.t++;ctx.speichern();sperr=false;zeichne();
        if(sortiert()){d.ok=true;ctx.speichern();zeichne();el.querySelectorAll(".bs-saeule").forEach((q,k)=>{q.style.animationDelay=k*70+"ms";q.classList.add("welle")});
          lpSchrei(el,"SORTIERT!",`Mit ${d.t}-mal Tauschen`,"#19b48f");ctx.geschafft(punkte)}},330)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Sortier die Säulen von klein nach groß.");return false};
  ctx.loesung=()=>{d.a=zahlen.slice().sort((x,y)=>x-y);d.ok=true;ctx.speichern();zeichne()};
}}}

/* ---------- Spiele für Station 15 „Automaten überall“ (seit 08.12.2026) ----------
   automatLab (Gerät ausprobieren + lebendes Zustandsdiagramm + Aufträge), automatRaten (Diagramm lesen: Wo landet der Automat?),
   diagrammLuecken (fehlende Pfeil-Beschriftungen ergänzen), ampelPhasen (Ampel-Lampen pro Phase schalten und abspielen).
   zustaende:{id:[Name, Symbol-Schlüssel (NN_IC), Anzeige-Text]}, knoepfe:[[id,Text]], ueber:{"zustand|knopf":"neu"} ("*" = jeder andere Knopf). */

Object.assign(NN_IC,{
  muenze:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="#ffc21a" stroke="currentColor" stroke-width="2.2"/><path d="M10 9h3.5a1.8 1.8 0 0 1 0 3.6H10M10 12.6h4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  flasche:`<svg viewBox="0 0 24 24">${AL_P("M10 2h4v4l2 3v12H8V9l2-3z","#6fc3ff")}${AL_P("M8 13h8","none")}</svg>`,
  auto:`<svg viewBox="0 0 24 24">${AL_P("M3 15l2-6h14l2 6v4H3z","#ff6b5e")}<circle cx="7.5" cy="19" r="2" fill="#1f2340"/><circle cx="16.5" cy="19" r="2" fill="#1f2340"/>${AL_P("M7 9l1.5 4h7L17 9","none")}</svg>`,
  fuss:`<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="2.3" fill="#19b48f" stroke="currentColor" stroke-width="1.8"/>${AL_P("M12 8l-3 6M12 8l3 5 3 1M11 13l-2 8M12 14l3 7","none","currentColor",2.4)}</svg>`,
  aufzug:`<svg viewBox="0 0 24 24">${AL_P("M5 3h14v18H5z","#bfe6ff")}${AL_P("M12 3v18","none")}${AL_P("M8 8l1.5-2L11 8M13 16l1.5 2 1.5-2","none")}</svg>`,
  handy:`<svg viewBox="0 0 24 24">${AL_P("M7 2h10v20H7z","#2b2f4a")}${AL_P("M9 5h6v12H9z","#9fd8ff")}</svg>`,
  waschen:`<svg viewBox="0 0 24 24">${AL_P("M4 3h16v18H4z","#fff")}<circle cx="12" cy="13" r="5" fill="#6fc3ff" stroke="currentColor" stroke-width="2"/>${AL_P("M7 6h3","none")}</svg>`,
  ticket:`<svg viewBox="0 0 24 24">${AL_P("M3 7h18v4a2 2 0 0 0 0 4v2H3v-2a2 2 0 0 0 0-4z","#ffd54a")}${AL_P("M9 7v10","none","currentColor",1.6)}</svg>`,
  konsole:`<svg viewBox="0 0 24 24">${AL_P("M3 6h18v12H3z","#2b2f4a")}${AL_P("M5 8h14v8H5z","#7a5af5")}</svg>`,
  pause:`<svg viewBox="0 0 24 24">${AL_P("M8 5v14M16 5v14","none","currentColor",3.4)}</svg>`,
  aus:`<svg viewBox="0 0 24 24">${AL_P("M12 3v8","none","currentColor",2.8)}${AL_P("M6.5 7a8 8 0 1 0 11 0","none","currentColor",2.8)}</svg>`,
  kaugummi:`<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="7" fill="#e3f4ff" stroke="currentColor" stroke-width="2"/><circle cx="9.5" cy="8" r="1.6" fill="#ff6b5e"/><circle cx="13" cy="11" r="1.6" fill="#ffd54a"/><circle cx="14" cy="7" r="1.6" fill="#19b48f"/>${AL_P("M8 16h8v6H8z","#ff6b5e")}</svg>`,
});

const AU_HAK=`<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const AU_POS={2:[[90,125],[290,125]],3:[[190,48],[320,205],[60,205]],4:[[78,52],[302,52],[302,205],[78,205]]};
const auKurz=t=>{const w=t.split(" ");if(t.length<=11)return[t];let a="",b="";w.forEach(x=>{if((a+" "+x).trim().length<=11&&!b)a=(a+" "+x).trim();else b=(b+" "+x).trim()});return[a,b]};
/* Zustandsdiagramm als SVG. opt: jetzt, kante "von|nach", luecken Set von "von|knopf", fertig Set, klick (Zustände anklickbar) */
function auDiagramm(Z,U,K,{jetzt=null,kante=null,luecken=null,gefuellt=new Set(),klick=false}={}){
  const ids=Object.keys(Z),P=AU_POS[ids.length]||AU_POS[4],pos=Object.fromEntries(ids.map((id,i)=>[id,P[i]])),R=38;
  const kn=Object.fromEntries(K.map(([id,t])=>[id,t]));
  const paar={};Object.entries(U).forEach(([k,nach])=>{const [von,knopf]=k.split("|");if(von===nach)return;const key=von+"|"+nach;(paar[key]=paar[key]||[]).push({knopf,k})});
  const kanten=Object.entries(paar).map(([key,l])=>{const [a,b]=key.split("|"),[x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
    const bog=paar[b+"|"+a]?26:(Math.abs(dx)>1&&Math.abs(dy)>1?14:0),cx=(x1+x2)/2+nx*bog,cy=(y1+y2)/2+ny*bog;
    const s=(px,py,qx,qy,r)=>{const vx=qx-px,vy=qy-py,m=Math.hypot(vx,vy);return[px+vx/m*r,py+vy/m*r]};
    const [sx,sy]=s(x1,y1,cx,cy,R+2),[ex,ey]=s(x2,y2,cx,cy,R+7),t=paar[b+"|"+a]?.3:.5,mx=(1-t)*(1-t)*sx+2*t*(1-t)*cx+t*t*ex,my=(1-t)*(1-t)*sy+2*t*(1-t)*cy+t*t*ey;
    const text=l.map(({knopf,k})=>luecken&&luecken.has(k)&&!gefuellt.has(k)?"?":knopf==="*"?"sonst":kn[knopf]).join(" / ");
    const zeilen=text.length>16&&l.length>1?text.split(" / "):[text];const offen=l.some(({k})=>luecken&&luecken.has(k)&&!gefuellt.has(k));
    return`<g class="au-k${kante===key?" an":""}"><path d="M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}" marker-end="url(#au-pf)"/>
      <g class="au-lab${offen?" luecke":""}" ${offen?`data-k="${l.find(({k})=>luecken.has(k)&&!gefuellt.has(k)).k}"`:""} transform="translate(${mx} ${my})">${zeilen.map((z,i)=>{const y=(i-(zeilen.length-1)/2)*20;return`<rect x="${-(z.length*3.3+8)}" y="${y-10}" width="${z.length*6.6+16}" height="20" rx="8"/><text y="${y+4}" text-anchor="middle">${z}</text>`}).join("")}</g></g>`}).join("");
  const knoten=ids.map(id=>{const [x,y]=pos[id],z=auKurz(Z[id][0]);return`<g class="au-n${jetzt===id?" jetzt":""}${klick?" klick":""}" data-z="${id}" transform="translate(${x} ${y})"><circle r="${R}"/>
    <g class="au-nic">${(NN_IC[Z[id][1]]||"").replace("<svg",`<svg x="-11" y="${z.length>1?-32:-27}" width="22" height="22"`)}</g>${z.map((t,i)=>`<text y="${(z.length>1?6:9)+i*13}" text-anchor="middle">${esc(t)}</text>`).join("")}</g>`}).join("");
  return`<svg class="au-dia" viewBox="0 0 380 255"><defs><marker id="au-pf" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f2340"/></marker></defs>${kanten}${knoten}</svg>`}
const auSchritt=(U,z,kn)=>U[z+"|"+kn]||U[z+"|*"]||z;

/* ===== 1. automatLab ===== */
function automatLab({titel,punkte=15,merke,auftrag,name="Automat",zustaende:Z,start,knoepfe:K,ueber:U,ziele,diagramm=true,art="Automat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.z=d.z||start;d.log=d.log||[];let aus=false;ctx.beimVerlassen(()=>{aus=true});
  const erf=()=>ziele.map(([,f])=>d.alle||f(d.log)),fertig=()=>!!d.alle;
  const zeichne=(kante=null,blitz=false)=>{const e=erf();
    el.innerHTML=laptop(`<div class="kb-feld au">
      <div class="au-l"><div class="au-geraet"><div class="au-kopf"><b>${esc(name)}</b><span class="au-led"></span></div>
          <div class="au-schirm${blitz?" blitz":""}"><span class="au-gross">${NN_IC[Z[d.z][1]]||""}</span><div><small>Zustand</small><b>${esc(Z[d.z][0])}</b>${Z[d.z][2]?`<em>${Z[d.z][2]}</em>`:""}</div></div>
          <div class="au-tasten">${K.map(([id,t])=>`<button class="au-t" data-kn="${id}">${t}</button>`).join("")}<button class="au-t neu" id="aur">Neu starten</button></div></div>
        <div class="au-ziele"><b>Deine Aufträge</b>${ziele.map(([t],i)=>`<p class="${e[i]?"ok":""}"><i>${e[i]?AU_HAK:""}</i><span>${t}</span></p>`).join("")}</div></div>
      ${diagramm?`<div class="au-r"><small class="au-dt">Zustandsdiagramm – so arbeitet der Automat</small>${auDiagramm(Z,U,K,{jetzt:d.z,kante})}</div>`:`<div class="au-r au-geheim"><b>?</b><span>Das Diagramm ist geheim. Finde selbst heraus, wie der Automat arbeitet!</span></div>`}</div>`,{leiste:name,fort:[e.filter(Boolean).length,ziele.length]});
    el.querySelectorAll("[data-kn]").forEach(b=>b.onclick=()=>{if(fertig())return;const kn=b.dataset.kn,von=d.z,neu=auSchritt(U,von,kn);d.log.push({von,kn,nach:neu});d.z=neu;ctx.speichern();
      const vorher=erf();zeichne(von!==neu?von+"|"+neu:null,true);const fx=lpFx(el);
      if(von===neu){fx.nein(el.querySelector(`[data-kn="${kn}"]`),"Nichts passiert")}
      const neuOk=erf().filter(Boolean).length;
      if(ziele.every(([,f])=>f(d.log))){d.alle=true;ctx.speichern();lpSchrei(el,"ALLE AUFTRÄGE!","Du verstehst den Automaten","#19b48f");ctx.geschafft(punkte);setTimeout(()=>{if(!aus)zeichne()},1300)}
      else if(neuOk>vorher.filter(Boolean).length){}});
    el.querySelector("#aur").onclick=()=>{d.z=start;d.log.push({von:"neu",kn:"reset",nach:start});ctx.speichern();zeichne()};
    if(fertig())tfFertig(el,"Automat verstanden!")};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}const off=ziele.filter(([,f])=>!f(d.log)).length;meldung(el,false,`Noch ${off} ${off===1?"Auftrag":"Aufträge"} offen.`);return false};
  ctx.loesung=()=>{d.alle=true;ctx.speichern();zeichne()};
}}}

/* ===== 2. automatRaten: Start + Eingaben – wo landet der Automat? fragen:[[start,[knöpfe…]]] ===== */
function automatRaten({titel,punkte=15,merke,auftrag,name="Automat",zustaende:Z,knoepfe:K,ueber:U,fragen:F_,art="Automat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const F=weniger(F_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const kn=Object.fromEntries(K),fertig=()=>d.r>=F.length;
  const zeichne=(jetzt=null,kante=null)=>{const [s,ein]=F[Math.min(d.r,F.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld au ar">${fertig()?"":`<div class="au-l"><div class="ar-frage"><small>Frage ${d.r+1} von ${F.length}</small>
        <p>Der Automat ist im Zustand <b>${esc(Z[s][0])}</b>.</p><p>Dann passiert:</p><ol>${ein.map(k=>`<li>${kn[k]}</li>`).join("")}</ol><p class="ar-w">Wo ist er jetzt? <b>Klick den Zustand im Diagramm!</b></p></div></div>
      <div class="au-r">${auDiagramm(Z,U,K,{jetzt:jetzt||s,kante,klick:true})}</div>`}</div>`,{leiste:name,fort:[d.r,F.length]});
    if(fertig()){tfFertig(el,"Diagramm-Profi!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".au-n.klick").forEach(n=>n.addEventListener("click",()=>{if(sperr)return;let z=s;const weg=[];ein.forEach(k=>{const v=z;z=auSchritt(U,z,k);weg.push([v,z])});
      if(n.dataset.z!==z){ctx.fehler();n.classList.add("nein");setTimeout(()=>n.classList.remove("nein"),500);agentSag("Folge den Pfeilen Schritt für Schritt – mit dem Finger!","oops");return}
      sperr=true;let i=0;const lauf=()=>{if(aus)return;if(i<weg.length){const [v,w]=weg[i];zeichne(w,v!==w?v+"|"+w:null);i++;setTimeout(lauf,650);return}
        const m=fx.rel(el.querySelector(`.au-n[data-z="${z}"]`));lpFunken(el,m.x,m.y,12);lpSchrei(el,"RICHTIG!","","#19b48f",true);
        setTimeout(()=>{if(aus)return;d.r++;ctx.speichern();sperr=false;zeichne();if(fertig())ctx.geschafft(punkte)},1100)};lauf()}))};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Klick den richtigen Zustand im Diagramm.");return false};
  ctx.loesung=()=>{d.r=F.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. diagrammLuecken: Fehlende Beschriftungen ergänzen. luecken:["zustand|knopf",…] ===== */
function diagrammLuecken({titel,punkte=15,merke,auftrag,name="Automat",zustaende:Z,knoepfe:K,ueber:U,luecken:L,art="Automat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.g=d.g||[];let offen=null,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const LS=new Set(L),fertig=()=>L.every(k=>d.g.includes(k));
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld au dl"><div class="au-l"><div class="ar-frage"><small>${d.g.length} von ${L.length} Pfeilen beschriftet</small><p>Klick auf ein <b>?</b> im Diagramm und wähle, welcher Knopf dort hingehört.</p>
        ${offen?`<div class="dl-wahl">${K.map(([id,t])=>`<button class="au-t" data-kn="${id}">${t}</button>`).join("")}</div>`:""}</div></div>
      <div class="au-r">${auDiagramm(Z,U,K,{luecken:LS,gefuellt:new Set(d.g)})}</div></div>`,{leiste:name,fort:[d.g.length,L.length]});
    if(offen)el.querySelector(`.au-lab[data-k="${offen}"]`)?.classList.add("gewaehlt");
    if(fertig()){tfFertig(el,"Diagramm komplett!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".au-lab.luecke").forEach(g=>g.addEventListener("click",()=>{offen=g.dataset.k;zeichne()}));
    el.querySelectorAll(".dl-wahl [data-kn]").forEach(b=>b.onclick=()=>{const [z]=offen.split("|"),soll=offen.split("|")[1];
      if(b.dataset.kn!==soll&&U[z+"|"+b.dataset.kn]!==U[offen]){ctx.fehler();fx.nein(b,"Passt nicht");agentSag("Welcher Knopf bringt den Automaten von diesem Zustand in den nächsten?","oops");return}
      d.g.push(offen);offen=null;ctx.speichern();zeichne();if(fertig()){lpSchrei(el,"DIAGRAMM FERTIG!","","#19b48f");ctx.geschafft(punkte)}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Beschrifte alle Pfeile mit ?.");return false};
  ctx.loesung=()=>{d.g=L.slice();offen=null;ctx.speichern();zeichne()};
}}}

/* ===== 4. ampelPhasen: Lampen pro Phase schalten, prüfen, abspielen ===== */
function ampelPhasen({titel,punkte=15,merke,auftrag,namen,phasen,art="Automat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.a)d.a=phasen.map(p=>p.map(()=>0));let spiel=0,aus=false,falsch=new Set();ctx.beimVerlassen(()=>{aus=true;clearInterval(spiel)});
  const FB=["#ff3b30","#ffcc00","#34c759"],fertig=()=>!!d.ok;
  const ampel=(p,i,gross=false)=>`<svg viewBox="0 0 70 170" class="ap-svg${gross?" gross":""}"><rect x="8" y="4" width="54" height="162" rx="16" fill="#2b2f4a" stroke="#1f2340" stroke-width="4"/>${p.map((v,j)=>`<circle class="ap-l${v?" an":""}" ${i!=null?`data-p="${i}" data-l="${j}"`:""} cx="35" cy="${34+j*51}" r="20" fill="${v?FB[j]:"#4a4f6a"}" style="--g:${FB[j]}"/>`).join("")}</svg>`;
  const zeichne=(gross=null)=>{
    el.innerHTML=laptop(`<div class="kb-feld ap"><div class="ap-reihe">${d.a.map((p,i)=>`<div class="ap-box${falsch.has(i)?" falsch":""}${fertig()?" ok":""}"><small>${i+1}. ${namen[i]}</small>${ampel(p,fertig()?null:i)}</div>`).join("")}
      <div class="ap-buehne"><small>Abspielen</small>${ampel(gross||[0,0,0],null,true)}</div></div>
      ${fertig()?"":`<div class="al-knoepfe"><button class="btn ghost" id="ampSp">Abspielen</button><button class="btn" id="ampPr">Fertig – prüfen</button></div>`}</div>`,{leiste:"Ampel-Steuerung"});
    if(fertig()){tfFertig(el,"Ampel läuft!")}
    el.querySelectorAll(".ap-l[data-p]").forEach(c=>c.addEventListener("click",()=>{const i=+c.dataset.p,j=+c.dataset.l;d.a[i][j]=d.a[i][j]?0:1;falsch.delete(i);ctx.speichern();zeichne()}));
    el.querySelector("#ampSp")?.addEventListener("click",abspiel);el.querySelector("#ampPr")?.addEventListener("click",()=>pruef(true))};
  const abspiel=()=>{clearInterval(spiel);let k=0;const B=()=>el.querySelector(".ap-buehne svg");const z=()=>{if(aus)return;const p=d.a[k%d.a.length];B().outerHTML=ampel(p,null,true);el.querySelectorAll(".ap-box").forEach((b,i)=>b.classList.toggle("spielt",i===k%d.a.length));k++;if(k>d.a.length*2){clearInterval(spiel);el.querySelectorAll(".ap-box").forEach(b=>b.classList.remove("spielt"))}};z();spiel=setInterval(z,850)};
  const pruef=(anim)=>{const fs=phasen.map((p,i)=>p.join()===d.a[i].join()?-1:i).filter(i=>i>=0);
    if(d.a.every(p=>!p.some(Boolean))){meldung(el,false,"Schalte zuerst die Lampen ein.");return false}
    if(fs.length){ctx.fehler();falsch=new Set(fs);zeichne();agentSag(`${fs.length===1?"Eine Phase stimmt":fs.length+" Phasen stimmen"} noch nicht. Denk an eine echte Ampel!`,"oops");return false}
    d.ok=true;ctx.speichern();zeichne();if(anim){abspiel();lpSchrei(el,"AMPEL LÄUFT!","","#19b48f")}ctx.geschafft(punkte);return true};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>fertig()?(ctx.geschafft(punkte),true):pruef(false);
  ctx.loesung=()=>{d.a=phasen.map(p=>p.slice());ctx.speichern();pruef(false)};
}}}

/* ---------- Spiele für Station 16 „Wie lernt eine KI?“ (seit 08.12.2026) ----------
   mlBaumLauf (Ding durch einen Entscheidungsbaum schicken), mlBaumBau (eigenen Baum aus Fragen bauen),
   mlKarte (KI-Karte: Beispiele beschriften / falsche Beschriftung finden / eigene Beispiele setzen, die Karte färbt sich live),
   mlZeichnen (8×8 malen, KI rät live), mlMuster (Was hat die KI aus den Beispielen gelernt?). Klassen-Präfix ml-. */

Object.assign(NN_IC,{
  vogel:`<svg viewBox="0 0 24 24">${NN_P("M3 13c3-1 5-4 8-4 3 0 5 2 6 4l4-1-3 3c-1 3-4 5-8 5-4 0-6-3-7-7z","#6fc3ff")}${NN_P("M9 13c1 2 3 3 5 2","none")}<circle cx="16" cy="11" r="1" fill="#1f2340"/></svg>`,
  kaefer:`<svg viewBox="0 0 24 24">${NN_P("M12 6a6 7 0 1 1 0 14a6 7 0 1 1 0-14z","#ff5b4f")}${NN_P("M12 6v14M9 3l2 3M15 3l-2 3","none")}<circle cx="9" cy="11" r="1.3" fill="#1f2340"/><circle cx="15" cy="15" r="1.3" fill="#1f2340"/><circle cx="9" cy="16" r="1" fill="#1f2340"/></svg>`,
  fisch:`<svg viewBox="0 0 24 24">${NN_P("M3 12c3-5 9-6 14-2l4-3v10l-4-3c-5 4-11 3-14-2z","#3fb7ff")}<circle cx="8" cy="11" r="1.2" fill="#1f2340"/></svg>`,
  pfote:`<svg viewBox="0 0 24 24">${NN_P("M12 12c3 0 5 3 5 5s-2 3-5 3-5-1-5-3 2-5 5-5z","#c98a4b")}<ellipse cx="6.5" cy="10" rx="1.8" ry="2.4" fill="#c98a4b" stroke="currentColor" stroke-width="1.6"/><ellipse cx="17.5" cy="10" rx="1.8" ry="2.4" fill="#c98a4b" stroke="currentColor" stroke-width="1.6"/><ellipse cx="9.5" cy="5.5" rx="1.8" ry="2.4" fill="#c98a4b" stroke="currentColor" stroke-width="1.6"/><ellipse cx="14.5" cy="5.5" rx="1.8" ry="2.4" fill="#c98a4b" stroke="currentColor" stroke-width="1.6"/></svg>`,
  gehirn:`<svg viewBox="0 0 24 24">${NN_P("M12 4c-2-2-6-1-6 2-3 0-4 4-2 6-2 2 0 6 3 6 1 2 4 2 5 0 1 2 4 2 5 0 3 0 5-4 3-6 2-2 1-6-2-6 0-3-4-4-6-2z","#ff9ad5")}${NN_P("M12 4v16M8 9c1 1 3 1 4 0M12 14c1 1 3 1 4 0","none")}</svg>`,
  mail:`<svg viewBox="0 0 24 24">${NN_P("M3 6h18v12H3z","#fff")}${NN_P("M3 6l9 7 9-7","none")}</svg>`,
  haken:`<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  kreuz:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  stift:`<svg viewBox="0 0 24 24">${NN_P("M4 20l1-5L16 4l4 4L9 19z","#ffc21a")}${NN_P("M14 6l4 4","none")}</svg>`,
});

/* ===== 1. mlBaumLauf: baum {t,f,ja,nein} | {blatt,ic}; dinge [{name,eig:{f:1},hinweis}] ===== */
const ML_BP={"":[260,34],j:[130,118],n:[390,118],jj:[65,190],jn:[195,190],nj:[325,190],nn:[455,190]};
function mlKnoten(baum,p){let k=baum;for(const c of p)k=c==="j"?k.ja:k.nein;return k}
function mlBaumSvg(baum,{pfad="",aktiv=true,slots=null,inhalt=null,leer=""}={}){
  const kanten=[],knoten=[];
  const geh=(k,p)=>{const [x,y]=ML_BP[p];
    if(p.length<2){["j","n"].forEach(c=>{const [x2,y2]=ML_BP[p+c],an=pfad.startsWith(p+c);kanten.push(`<g class="ml-kante${an?" an":""}"><path d="M${x} ${y+18}L${x2} ${y2-(p.length?30:18)}"/><text x="${(x+x2)/2+(c==="j"?-14:14)}" y="${(y+y2)/2}" text-anchor="middle">${c==="j"?"Ja":"Nein"}</text></g>`)})}
    const hier=pfad===p&&aktiv;
    if(p.length===2){const b=k||{},liste=inhalt?inhalt[p]||[]:null;
      knoten.push(`<g class="ml-blatt${hier?" jetzt":""}${liste?(liste.length===1?" gut":liste.length>1?" voll":" leer"):""}" data-p="${p}" transform="translate(${x} ${y})"><circle r="28"/>${b.ic?`<g class="ml-bic">${NN_IC[b.ic].replace("<svg",'<svg x="-15" y="-15" width="30" height="30"')}</g><text y="45" text-anchor="middle" class="ml-bt">${esc(b.blatt)}</text>`:""}
        ${liste?`${liste.length===1?`<g class="ml-bok">${NN_IC.haken.replace("<svg",'<svg x="-13" y="-13" width="26" height="26"')}</g>`:liste.length>1?`<text y="8" text-anchor="middle" class="ml-bz">${liste.length}</text>`:""}<text y="45" text-anchor="middle" class="ml-bt2">${liste.length?liste.map(esc).join(", "):"leer"}</text>`:""}</g>`);return}
    const t=slots?(slots[p]?.t||"?"):k.t;
    knoten.push(`<g class="ml-frage${hier?" jetzt":""}${slots?" slot":""}${slots&&!slots[p]?" offen":""}${slots&&slots.wahl===p?" gewaehlt":""}" data-p="${p}" transform="translate(${x} ${y})"><rect x="-102" y="-18" width="204" height="36" rx="12"/><text y="5" text-anchor="middle">${esc(t)}</text></g>`);
    if(!slots||p.length<1){geh(k&&k.ja,p+"j");geh(k&&k.nein,p+"n")}else{geh(null,p+"j");geh(null,p+"n")}};
  geh(baum,"");
  return`<svg class="ml-baum" viewBox="0 0 520 250">${kanten.join("")}${knoten.join("")}</svg>`}

function mlBaumLauf({titel,punkte=15,merke,auftrag,baum,dinge:D_,art="KI"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const D=weniger(D_,.7),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.p=d.p||"";let aus=false,sperr=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.i>=D.length;
  const zeichne=(info=null)=>{const x=D[Math.min(d.i,D.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld ml ml-lauf"><div class="ml-l">${fertig()?"":`<div class="ml-karte"><small>Ding ${d.i+1} von ${D.length}</small><b>${esc(x.name)}</b>
        ${info?`<div class="ml-info ${info.ok?"ok":"irrt"}">${info.t}</div><button class="au-t ml-weiter" id="mlw">Nächstes Ding</button>`
          :`<p>${esc(mlKnoten(baum,d.p).t)}</p><div class="ml-jn"><button class="au-t ja" data-a="j">Ja</button><button class="au-t nein" data-a="n">Nein</button></div>`}</div>`}</div>
      <div class="ml-r">${mlBaumSvg(baum,{pfad:d.p,aktiv:!fertig()})}</div></div>`,{leiste:"Entscheidungsbaum",fort:[d.i,D.length]});
    if(fertig()){tfFertig(el,"Alle sortiert!");return}
    const fx=lpFx(el);
    el.querySelector("#mlw")?.addEventListener("click",()=>{d.i++;d.p="";ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)});
    el.querySelectorAll(".ml-jn [data-a]").forEach(b=>b.onclick=()=>{if(sperr)return;const k=mlKnoten(baum,d.p),soll=x.eig[k.f]?"j":"n";
      if(b.dataset.a!==soll){ctx.fehler();fx.nein(b,"Überleg nochmal");agentSag(`${x.name}: ${k.t} Denk an das echte Tier!`,"oops");return}
      d.p+=soll;ctx.speichern();
      if(d.p.length===2){sperr=true;const bl=mlKnoten(baum,d.p);zeichne();const m=fx.rel(el.querySelector(`.ml-blatt[data-p="${d.p}"]`));
        setTimeout(()=>{if(aus)return;sperr=false;
          if(x.hinweis){lpSchrei(el,"DER BAUM IRRT SICH!","","#f2643b",true);zeichne({ok:false,t:x.hinweis})}
          else{lpFunken(el,m.x,m.y,12);zeichne({ok:true,t:`Der Baum sagt: <b>${esc(bl.blatt)}</b>. Stimmt!`})}},500)}
      else zeichne()})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Schick alle Dinge durch den Baum.");return false};
  ctx.loesung=()=>{d.i=D.length;ctx.speichern();zeichne()};
}}}

/* ===== 2. mlBaumBau: fragen [{t,f}], dinge [{name,eig}] – 3 Fragen-Felder so wählen, dass jedes Blatt genau ein Ding hat ===== */
function mlBaumBau({titel,punkte=20,merke,auftrag,fragen:F,dinge:D,art="KI"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||{};let wahl="",aus=false;ctx.beimVerlassen(()=>{aus=true});
  const verteil=()=>{const o={jj:[],jn:[],nj:[],nn:[]};if(d.s[""]==null||d.s.j==null||d.s.n==null)return null;
    D.forEach(x=>{const a=x.eig[F[d.s[""]].f]?"j":"n",b=x.eig[F[d.s[a]].f]?"j":"n";o[a+b].push(x.name)});return o};
  const fertig=()=>{const v=verteil();return!!v&&Object.values(v).every(l=>l.length===1)};
  const zeichne=()=>{const v=verteil(),slots={wahl};["","j","n"].forEach(p=>{if(d.s[p]!=null)slots[p]=F[d.s[p]]});
    el.innerHTML=laptop(`<div class="kb-feld ml ml-bau"><div class="ml-l"><div class="ml-karte"><small>Diese Tiere soll dein Baum trennen</small>
        <div class="ml-tiere">${D.map(x=>`<span>${esc(x.name)}</span>`).join("")}</div>
        <p class="ml-tipp">Wähle eine Frage für das <b>leuchtende Feld</b>. Zum Ändern: Feld im Baum anklicken.</p>
        <div class="ml-fragen">${F.map((f,i)=>`<button class="au-t" data-f="${i}">${esc(f.t)}</button>`).join("")}</div></div></div>
      <div class="ml-r">${mlBaumSvg(null,{slots,inhalt:v||{},pfad:"-"})}</div></div>`,{leiste:"Baum-Werkstatt",fort:[Object.keys(d.s).length,3]});
    el.querySelector(`.ml-frage[data-p="${wahl}"]`)?.classList.add("gewaehlt");
    if(fertig()){tfFertig(el,"Jedes Tier hat sein Blatt!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".ml-frage.slot").forEach(g=>g.addEventListener("click",()=>{wahl=g.dataset.p;zeichne()}));
    el.querySelectorAll(".ml-fragen [data-f]").forEach(b=>b.onclick=()=>{d.s[wahl]=+b.dataset.f;ctx.speichern();
      const naechst=["","j","n"].find(p=>d.s[p]==null);wahl=naechst??wahl;zeichne();
      const v2=verteil();if(!v2)return;
      if(fertig()){lpSchrei(el,"PERFEKTER BAUM!","","#19b48f");ctx.geschafft(punkte);return}
      const voll=Object.keys(v2).find(p=>v2[p].length>1);if(voll){ctx.fehler();fx.nein(el.querySelector(`.ml-blatt[data-p="${voll}"]`),"Gemischt!");agentSag("In einem Blatt sind noch zwei Tiere. Tausch eine Frage aus!","oops")}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"In jedem Blatt soll genau ein Tier landen.");return false};
  ctx.loesung=()=>{const L=mlBauLoesung(F,D);if(L){d.s=L;ctx.speichern();zeichne()}};
}}}
function mlBauLoesung(F,D){for(let a=0;a<F.length;a++)for(let b=0;b<F.length;b++)for(let c=0;c<F.length;c++){const o={};let ok=true;
  for(const x of D){const p=x.eig[F[a].f]?"j":"n",q=x.eig[F[p==="j"?b:c].f]?"j":"n";if(o[p+q]){ok=false;break}o[p+q]=1}if(ok)return{"":a,j:b,n:c}}return null}

/* ===== 3. mlKarte: KI-Karte mit „nächstes Beispiel“-Regel. modus: beschriften | fehler | setzen
   klassen [[id,name,farbe]], daten [{n,x,y,k,l}] (x,y 0–10; l = falsche Beschriftung im Modus fehler), tests [{n,x,y,k}], max (setzen) ===== */
function mlKarte({titel,punkte=20,merke,auftrag,achsen:[AX,AY],klassen:KL,daten:DA=[],tests:T,modus="beschriften",max=4,art="KI"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});let aus=false,lauf=false,stift=KL[0][0],ergebnis=null;ctx.beimVerlassen(()=>{aus=true});
  if(!d.l){d.l=DA.map(p=>modus==="fehler"?(p.l||p.k):null);d.neu=[];ctx.speichern()}
  const farbe=Object.fromEntries(KL.map(([id,,f])=>[id,f])),name=Object.fromEntries(KL.map(([id,n])=>[id,n]));
  const S=28,px=v=>14+v*S,py=v=>294-v*S;
  const alle=()=>[...DA.map((p,i)=>({x:p.x,y:p.y,k:d.l[i]})),...d.neu].filter(p=>p.k);
  const rate=(x,y)=>{let b=null,bd=1e9;alle().forEach(p=>{const q=(p.x-x)**2+(p.y-y)**2;if(q<bd){bd=q;b=p.k}});return b};
  const karte=()=>{const A=alle();if(!A.length)return"";let s="";for(let i=0;i<20;i++)for(let j=0;j<20;j++){const x=(i+.5)/2,y=(j+.5)/2,k=rate(x,y);
    s+=`<rect x="${px(x)-7}" y="${py(y)-7}" width="14.2" height="14.2" fill="${farbe[k]}"/>`}return`<g class="ml-flaeche">${s}</g>`};
  const fertig=()=>!!d.ok;
  const zeichne=()=>{const offen=modus==="beschriften"?d.l.filter(x=>!x).length:0;
    const punkteSvg=DA.map((p,i)=>`<g class="ml-pt${d.l[i]?"":" frei"}${modus==="setzen"?"":" klick"}" data-i="${i}" transform="translate(${px(p.x)} ${py(p.y)})"><circle r="9" fill="${d.l[i]?farbe[d.l[i]]:"#fff"}"/><text x="${p.x>7?-13:13}" y="4" text-anchor="${p.x>7?"end":"start"}">${esc(p.n)}</text></g>`).join("")
      +d.neu.map(p=>`<g class="ml-pt neu" transform="translate(${px(p.x)} ${py(p.y)})"><circle r="9" fill="${farbe[p.k]}"/></g>`).join("");
    const testSvg=ergebnis?ergebnis.map(({t,r},i)=>`<g class="ml-test ${r===t.k?"gut":"schlecht"}" style="animation-delay:${i*.18}s" transform="translate(${px(t.x)} ${py(t.y)})"><rect x="-10" y="-10" width="20" height="20" rx="5" fill="${farbe[r]||"#ccc"}"/>
        <g class="ml-tz">${(r===t.k?NN_IC.haken:NN_IC.kreuz).replace("<svg",'<svg x="-8" y="-8" width="16" height="16"')}</g><text x="${t.x>7?-14:14}" y="4" text-anchor="${t.x>7?"end":"start"}">${esc(t.n)}</text></g>`).join(""):
      modus==="setzen"?T.map(t=>`<g class="ml-test leer" transform="translate(${px(t.x)} ${py(t.y)})"><rect x="-9" y="-9" width="18" height="18" rx="5"/><text x="${t.x>7?-13:13}" y="4" text-anchor="${t.x>7?"end":"start"}">${esc(t.n)}</text></g>`).join(""):"";
    const richtig=ergebnis?ergebnis.filter(({t,r})=>t.k===r).length:0;
    el.innerHTML=laptop(`<div class="kb-feld ml ml-kt"><div class="ml-l"><div class="ml-karte">
        ${modus==="beschriften"?`<small>${offen?`Noch ${offen} Beispiele beschriften`:"Alle Beispiele beschriftet"}</small><p>Wähle die Farbe und klick die Punkte an:</p>`
          :modus==="fehler"?`<small>Fehler-Suche</small><p>Jemand hat Beispiele <b>falsch beschriftet</b>. Klick einen Punkt an, um seine Farbe zu tauschen.</p>`
          :`<small>Noch ${max-d.neu.length} von ${max} Beispielen</small><p>Klick ins Feld und setze eigene Beispiele. Die Kästchen sind die Test-Dinge.</p>`}
        <div class="ml-stifte">${KL.map(([id,n,f])=>`<button class="au-t ml-stift${stift===id?" an":""}" data-k="${id}" style="--f:${f}"><i></i>${esc(n)}</button>`).join("")}</div>
        ${modus==="setzen"?`<button class="au-t neu" id="mlx">Beispiele löschen</button>`:""}
        ${ergebnis?`<div class="ml-ergebnis ${richtig===T.length?"ok":""}"><b>${richtig} von ${T.length}</b> Tests richtig</div>`:""}
        <button class="au-t ml-go" id="mlt" ${offen?"disabled":""}>KI testen</button></div></div>
      <div class="ml-r ml-feld"><svg class="ml-svg${modus==="setzen"?" setzen":""}" viewBox="0 0 310 310"><rect class="ml-bg" x="14" y="14" width="280" height="280" rx="6"/>${karte()}
        <text class="ml-ax" x="154" y="308" text-anchor="middle">${esc(AX)} →</text><text class="ml-ax" transform="translate(9 154) rotate(-90)" text-anchor="middle">${esc(AY)} →</text>${punkteSvg}${testSvg}</svg></div></div>`,{leiste:"KI-Labor",fort:[richtig,T.length]});
    const fx=lpFx(el);
    el.querySelectorAll(".ml-stift").forEach(b=>b.onclick=()=>{stift=b.dataset.k;zeichne()});
    el.querySelectorAll(".ml-pt.klick").forEach(g=>g.addEventListener("click",()=>{if(lauf||fertig())return;const i=+g.dataset.i,p=DA[i];
      if(modus==="beschriften"){if(stift!==p.k){ctx.fehler();fx.nein(g,`Kein ${name[stift]}!`);return}d.l[i]=stift}
      else{const ks=KL.map(k=>k[0]);d.l[i]=ks[(ks.indexOf(d.l[i])+1)%ks.length]}
      ergebnis=null;ctx.speichern();zeichne()}));
    if(modus==="setzen"){const svg=el.querySelector(".ml-svg");svg.addEventListener("click",e=>{if(lauf||fertig()||e.target.closest(".ml-pt"))return;if(d.neu.length>=max){fx.nein(el.querySelector("#mlx"),"Alle verbraucht");return}
        const r=svg.getBoundingClientRect(),sx=(e.clientX-r.left)/r.width*310,sy=(e.clientY-r.top)/r.height*310,x=(sx-14)/S,y=(294-sy)/S;if(x<0||x>10||y<0||y>10)return;
        d.neu.push({x:Math.round(x*10)/10,y:Math.round(y*10)/10,k:stift});ergebnis=null;ctx.speichern();zeichne()});
      el.querySelector("#mlx").onclick=()=>{d.neu=[];ergebnis=null;ctx.speichern();zeichne()}}
    el.querySelector("#mlt").onclick=()=>{if(lauf)return;if(!alle().length){fx.nein(el.querySelector("#mlt"),"Erst Beispiele!");return}
      ergebnis=T.map(t=>({t,r:rate(t.x,t.y)}));lauf=true;zeichne();const ok=ergebnis.every(({t,r})=>t.k===r);
      setTimeout(()=>{if(aus)return;lauf=false;
        if(ok){d.ok=true;ctx.speichern();lpSchrei(el,"KI BESTEHT DEN TEST!","","#19b48f");ctx.geschafft(punkte)}
        else{ctx.fehler();lpSchrei(el,"NOCH FEHLER","Schau dir die roten Kreuze an","#f2643b",true)}},T.length*180+500)};
    if(fertig())tfFertig(el,"KI trainiert!")};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Die KI muss alle Tests bestehen. Drück „KI testen“.");return false};
  ctx.loesung=()=>{d.l=DA.map(p=>p.k);d.neu=modus==="setzen"?T.map(t=>({x:t.x,y:t.y,k:t.k})):[];d.ok=true;ergebnis=null;ctx.speichern();zeichne()};
}}}

/* ===== 4. mlZeichnen: 8×8 malen, die KI rät live. ziele: Namen, die erkannt werden müssen (sonst ziel = Anzahl beliebiger) ===== */
const ML_MUSTER={
  Herz:["00000000","01100110","11111111","11111111","01111110","00111100","00011000","00000000"],
  Haus:["00011000","00111100","01111110","11111111","01000010","01011010","01011010","01111110"],
  Gesicht:["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"],
  Pfeil:["00011000","00111100","01111110","11111111","00011000","00011000","00011000","00011000"],
  Baum:["00011000","00111100","01111110","00111100","01111110","11111111","00011000","00011000"],
  Plus:["00011000","00011000","00011000","11111111","11111111","00011000","00011000","00011000"]};
function mlRaten(w){return Object.entries(ML_MUSTER).map(([n,m])=>{let best=0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let s=0,v=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const sx=x-dx,sy=y-dy,a=sx>=0&&sx<8&&sy>=0&&sy<8?+m[sy][sx]:0,b=w[y*8+x]?1:0;if(a&&b)s++;if(a||b)v++}if(v)best=Math.max(best,s/v)}
  return[n,best]}).sort((a,b)=>b[1]-a[1])}
const mlMini=n=>`<svg class="ml-mini" viewBox="0 0 8 8">${ML_MUSTER[n].map((r,y)=>[...r].map((c,x)=>c==="1"?`<rect x="${x}" y="${y}" width="1" height="1"/>`:"").join("")).join("")}</svg>`;
function mlZeichnen({titel,punkte=15,merke,auftrag,ziel=3,ziele=null,art="KI"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.e=d.e||[];d.bild=d.bild||Array(64).fill(0);let aus=false;ctx.beimVerlassen(()=>{aus=true});
  const Z=ziele||Object.keys(ML_MUSTER),n=ziele?ziele.length:ziel,fertig=()=>(ziele?ziele.every(z=>d.e.includes(z)):d.e.length>=ziel);
  el.innerHTML=laptop(`<div class="kb-feld ml ml-zei"><div class="ml-mal"><small>Mal hier</small><div id="mlz"></div><button class="au-t neu" id="mll">Löschen</button></div>
    <div class="ml-denk"><small>Die KI denkt …</small><div id="mld"></div></div>
    <div class="ml-ziele"><small>${ziele?"Diese Bilder soll die KI erkennen":`${n} verschiedene schaffen`}</small><div id="mle"></div></div></div>`,{leiste:"Zeichen-KI",fort:[Math.min(d.e.length,n),n]});
  const fx=lpFx(el);
  const denke=v=>{const t=mlRaten(v),leer=!v.some(Boolean);
    el.querySelector("#mld").innerHTML=leer?`<p class="ml-leer">Mal etwas! Die KI kennt nur diese 6 Bilder.</p>`:t.slice(0,3).map(([nm,p],i)=>`<div class="ml-balken${i===0&&p>=.6?" sicher":""}">${mlMini(nm)}<span>${nm}</span><div><i style="width:${Math.round(p*100)}%"></i></div><b>${Math.round(p*100)} %</b></div>`).join("");
    if(!leer&&t[0][1]>=.6&&!d.e.includes(t[0][0])&&Z.includes(t[0][0])){d.e.push(t[0][0]);ctx.speichern();lpSchrei(el,`ERKANNT: ${t[0][0].toUpperCase()}!`,"","#19b48f",true);
      const f=el.querySelector(`.ml-zk[data-n="${t[0][0]}"]`);setTimeout(()=>{if(aus)return;liste();if(fertig())ctx.geschafft(punkte)},200);if(f){const m=fx.rel(f);lpFunken(el,m.x,m.y,10)}}};
  const liste=()=>{el.querySelector("#mle").innerHTML=Z.map(nm=>`<div class="ml-zk${d.e.includes(nm)?" ok":""}" data-n="${nm}">${mlMini(nm)}<span>${nm}</span>${d.e.includes(nm)?`<i>${NN_IC.haken}</i>`:""}</div>`).join("");if(fertig())tfFertig(el,"Die KI hat alles erkannt!")};
  const r=pixelRaster({w:8,h:8,werte:d.bild,palette:["#FFFFFF","#2b2f4a"],malbar:true,onAenderung:v=>{d.bild=v.slice();ctx.speichern();denke(v)}});
  el.querySelector("#mlz").append(r.el);liste();denke(r.werte);
  el.querySelector("#mll").onclick=()=>r.setzeAlle(Array(64).fill(0));
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mal so, dass die KI sicher ist (über 60 %).");return false};
  ctx.loesung=()=>{d.e=Z.slice(0,Math.max(n,ziele?Z.length:n));ctx.speichern();liste();r.setzeAlle(ML_MUSTER[Z[0]].join("").split("").map(Number))};
}}}

/* ===== 5. mlMuster: Was hat die KI gelernt? runden [{zweck,lern:[[obj,ja]],optionen:[[text,regel]] (erste richtig),neu:[obj]}]
   obj = "form farbe groesse hg" z. B. "kreis rot gross tag". regel: Schlüssel aus ML_REGEL ===== */
const ML_REGEL={rot:o=>o.c==="rot",blau:o=>o.c==="blau",gelb:o=>o.c==="gelb",gruen:o=>o.c==="gruen",kreis:o=>o.f==="kreis",quadrat:o=>o.f==="quadrat",dreieck:o=>o.f==="dreieck",stern:o=>o.f==="stern",
  gross:o=>o.g==="gross",klein:o=>o.g==="klein",tag:o=>o.hg==="tag",nacht:o=>o.hg==="nacht",ecken:o=>o.f!=="kreis","rot+gross":o=>o.c==="rot"&&o.g==="gross","blau|stern":o=>o.c==="blau"||o.f==="stern",
  "kreis+klein":o=>o.f==="kreis"&&o.g==="klein","nicht-gelb":o=>o.c!=="gelb"};
const ML_FB={rot:"#ff5b4f",blau:"#3f7cff",gelb:"#ffc21a",gruen:"#19b48f"};
const mlObj=s=>{const [f,c,g,hg]=s.split(" ");return{f,c,g,hg:hg||"tag"}};
function mlForm(o){const s=o.g==="gross"?1:.58,F=ML_FB[o.c],st='stroke="#1f2340" stroke-width="3" stroke-linejoin="round"';
  const form={kreis:`<circle r="16" fill="${F}" ${st}/>`,quadrat:`<rect x="-15" y="-15" width="30" height="30" rx="3" fill="${F}" ${st}/>`,dreieck:`<path d="M0-18L17 13H-17z" fill="${F}" ${st}/>`,
    stern:`<path d="M0-18l5 11 12 1-9 8 3 12L0 28-11 34l3-12-9-8 12-1z" transform="scale(.8) translate(0 -6)" fill="${F}" ${st}/>`}[o.f];
  const hg=o.hg==="nacht"?`<rect width="60" height="60" fill="#2b2f5a"/><path d="M48 8a6 6 0 1 0 5 9a5 5 0 1 1-5-9z" fill="#ffe27a"/><circle cx="10" cy="12" r="1" fill="#fff"/><circle cx="18" cy="6" r=".8" fill="#fff"/>`
    :`<rect width="60" height="60" fill="#cfeaff"/><circle cx="50" cy="10" r="6" fill="#ffd54a"/><path d="M0 52q15-6 30 0t30 0V60H0z" fill="#8fdc9a"/>`;
  return`<svg class="ml-bild" viewBox="0 0 60 60">${hg}<g transform="translate(30 32) scale(${s})">${form}</g></svg>`}
function mlMuster({titel,punkte=15,merke,auftrag,runden:R_,art="KI"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=weniger(R_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.ph=d.ph||0;d.n=d.n||0;let aus=false,sperr=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.r>=R.length;
  const zeichne=()=>{const rd=R[Math.min(d.r,R.length-1)],regel=ML_REGEL[rd.optionen[0][1]],ops=d.ops||(d.ops=lpMisch(rd.optionen.map((_,i)=>i)));
    el.innerHTML=laptop(`<div class="kb-feld ml ml-mu">${fertig()?"":`<div class="ml-lern"><small>Damit hat die KI gelernt</small><div class="ml-galerie">${rd.lern.map(([s,ja])=>`<div class="ml-bk ${ja?"ja":"nein"}">${mlForm(mlObj(s))}<b>${ja?"JA":"NEIN"}</b></div>`).join("")}</div></div>
      <div class="ml-l"><div class="ml-karte"><small>Runde ${d.r+1} von ${R.length}</small>${rd.zweck?`<p class="ml-zweck">${rd.zweck}</p>`:""}
        ${d.ph===0?`<p><b>Wann sagt die KI JA?</b></p><div class="ml-ops">${ops.map(i=>`<button class="au-t" data-o="${i}">${rd.optionen[i][0]}</button>`).join("")}</div>`
          :`<p><b>Was sagt die KI zu diesem neuen Bild?</b> <small>(${d.n+1} von ${rd.neu.length})</small></p><div class="ml-neu">${mlForm(mlObj(rd.neu[d.n]))}</div><div class="ml-jn"><button class="au-t ja" data-a="1">JA</button><button class="au-t nein" data-a="0">NEIN</button></div>`}</div></div>`}</div>`,{leiste:"Muster-Detektiv",fort:[d.r,R.length]});
    if(fertig()){tfFertig(el,"Muster-Profi!");return}
    const fx=lpFx(el);
    el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(sperr)return;if(+b.dataset.o!==0){ctx.fehler();fx.nein(b,"Passt nicht");agentSag("Schau dir alle JA-Bilder an: Was haben sie gemeinsam – und die NEIN-Bilder nicht?","oops");return}
      sperr=true;fx.jubel(b,"Genau!");if(rd.trick)lpSchrei(el,rd.trick,"","#f2643b",true);setTimeout(()=>{if(aus)return;sperr=false;d.ph=1;d.n=0;ctx.speichern();zeichne()},rd.trick?1500:600)});
    el.querySelectorAll(".ml-jn [data-a]").forEach(b=>b.onclick=()=>{if(sperr)return;const soll=regel(mlObj(rd.neu[d.n]))?"1":"0";
      if(b.dataset.a!==soll){ctx.fehler();fx.nein(b,"Die KI denkt anders");return}
      fx.jubel(b);d.n++;if(d.n>=rd.neu.length){sperr=true;const m=fx.rel(el.querySelector(".ml-neu"));lpFunken(el,m.x,m.y,12);
        setTimeout(()=>{if(aus)return;sperr=false;d.r++;d.ph=0;d.n=0;d.ops=null;ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)},700)}else{ctx.speichern();zeichne()}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Finde heraus, was die KI gelernt hat.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}

/* ---------- Spiele für Station 17 „Meine Daten-Spuren“ (seit 08.12.2026) ----------
   dtCheck (Profil/Post/Chat auf dem Handy: gefährliche Angaben finden und schützen), dtRechte (App fragt nach Berechtigung: erlauben oder nicht),
   dtSpuren (Tagesablauf: Wo entstehen digitale Spuren? Das Daten-Profil wächst live), dtTresor (Abschluss-Tresor mit mehreren Schlössern). Präfix dt-. */

Object.assign(NN_IC,{
  lampe:`<svg viewBox="0 0 24 24">${NN_P("M8 3h8l-1 7H9z","#ffd54a")}${NN_P("M9 10h6v11H9z","#7a8099")}${NN_P("M12 13v3","none")}</svg>`,
  rechner:`<svg viewBox="0 0 24 24">${NN_P("M5 2h14v20H5z","#cfd5e6")}${NN_P("M8 5h8v4H8z","#9fe3c9")}<circle cx="9" cy="13" r="1.2" fill="#1f2340"/><circle cx="15" cy="13" r="1.2" fill="#1f2340"/><circle cx="9" cy="17.5" r="1.2" fill="#1f2340"/><circle cx="15" cy="17.5" r="1.2" fill="#1f2340"/></svg>`,
  note:`<svg viewBox="0 0 24 24">${NN_P("M9 18V5l11-2v13","none")}<circle cx="6.5" cy="18" r="2.8" fill="#ff7ab8" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="16" r="2.8" fill="#ff7ab8" stroke="currentColor" stroke-width="2"/></svg>`,
  mikro:`<svg viewBox="0 0 24 24">${NN_P("M9 3h6v11H9z","#ff9a6b")}${NN_P("M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8","none")}</svg>`,
  bild:`<svg viewBox="0 0 24 24">${NN_P("M3 5h18v14H3z","#bfe6ff")}${NN_P("M3 17l6-6 5 5 3-3 4 4","#7fd39a")}<circle cx="16.5" cy="9" r="2" fill="#ffd54a"/></svg>`,
  spur:`<svg viewBox="0 0 24 24"><ellipse cx="8" cy="13" rx="3.2" ry="5" fill="#7a5af5"/><ellipse cx="8" cy="20.5" rx="2.2" ry="1.8" fill="#7a5af5"/><ellipse cx="16" cy="6" rx="3.2" ry="5" fill="#7a5af5"/><ellipse cx="16" cy="13.5" rx="2.2" ry="1.8" fill="#7a5af5"/></svg>`,
  puzzle:`<svg viewBox="0 0 24 24">${NN_P("M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z","#8fdc9a")}</svg>`,
});
const DT_RECHT={kontakte:["deine Kontakte","gruppe"],standort:["deinen Standort","pin"],kamera:["deine Kamera","kamera"],mikro:["dein Mikrofon","mikro"],fotos:["deine Fotos","bild"]};

/* ===== 1. dtCheck: art profil|post|chat, wer (Name im Kopf), teile [[text, gefahr?, warum]] ===== */
function dtCheck({titel,punkte=15,merke,auftrag,art:A="profil",wer="Skaterkid",kopf="",teile:T,art2="Datenschutz"}){return{titel,punkte,merke,auftrag,art:art2,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.g=d.g||[];let info=null,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const N=T.filter(t=>t[1]).length,fertig=()=>d.g.length>=N;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld dt dt-ck"><div class="dt-l"><div class="dt-karte"><small>${d.g.length} von ${N} gefunden</small>
        <p>Tippe auf alles, was <b>nicht</b> ins Netz gehört.</p><div class="dt-schilde">${T.filter(t=>t[1]).map((_,i)=>`<i class="${i<d.g.length?"an":""}">${NN_IC.schild}</i>`).join("")}</div>
        ${info?`<div class="dt-info ${info.ok?"ok":"no"}">${info.t}</div>`:""}</div></div>
      <div class="dt-handy dt-a-${A}"><div class="dt-notch"></div><div class="dt-kopf">${nnKopf(wer,"froh",34)}<div><b>${esc(wer)}</b><small>${kopf||{profil:"Mein Profil",post:"Neuer Post",chat:"Klassen-Chat"}[A]}</small></div></div>
        ${A==="post"?`<div class="dt-foto">${NN_IC.bild}</div>`:""}
        <div class="dt-zeilen${T.length>7?" zwei":""}">${T.map(([t],i)=>`<button class="dt-z${d.g.includes(i)?" weg":""}" data-i="${i}"><span>${t}</span>${d.g.includes(i)?`<i>${NN_IC.schild}</i>`:""}</button>`).join("")}</div></div></div>`,{leiste:{profil:"Profil-Check",post:"Post-Check",chat:"Chat-Check"}[A],fort:[d.g.length,N]});
    if(fertig()){tfFertig(el,"Alles geschützt!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".dt-z:not(.weg)").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,[,gef,warum]=T[i];
      if(!gef){ctx.fehler();fx.nein(b,"Das ist okay");info={ok:false,t:"Das darf man ruhig zeigen. Such weiter!"};zeichne();return}
      d.g.push(i);ctx.speichern();info={ok:true,t:warum||"Gut erkannt!"};const m=fx.rel(b);zeichne();lpFunken(el,m.x,m.y,10,"#7a5af5");
      if(fertig()){lpSchrei(el,"PROFIL GESCHÜTZT!","","#19b48f");ctx.geschafft(punkte)}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,`Es fehlen noch ${N-d.g.length} gefährliche Angaben.`);return false};
  ctx.loesung=()=>{d.g=T.map((t,i)=>t[1]?i:-1).filter(i=>i>=0);ctx.speichern();zeichne()};
}}}

/* ===== 2. dtRechte: apps [{name,ic,farbe,will,ok:true|false,warum}] ===== */
function dtRechte({titel,punkte=15,merke,auftrag,apps:A_,art="Datenschutz"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const A=weniger(A_,.67),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;d.log=d.log||[];let sperr=false,aus=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.i>=A.length;
  const zeichne=(fb=null)=>{const a=A[Math.min(d.i,A.length-1)],[was,ic]=DT_RECHT[a.will];
    el.innerHTML=laptop(`<div class="kb-feld dt dt-re"><div class="dt-l"><div class="dt-karte"><small>App ${Math.min(d.i+1,A.length)} von ${A.length}</small>
        <p>Braucht die App das wirklich? Entscheide wie ein <b>Datenschutz-Profi</b>.</p>
        <div class="dt-log">${A.map((x,i)=>`<span class="${i<d.i?"ok":i===d.i?"jetzt":""}"><i style="--f:${x.farbe}">${NN_IC[x.ic]}</i>${esc(x.name)}</span>`).join("")}</div>
        ${fb?`<div class="dt-info ${fb.ok?"ok":"no"}">${fb.t}</div>`:""}</div></div>
      <div class="dt-handy dt-app">${fertig()?"":`<div class="dt-notch"></div><div class="dt-appic" style="--f:${a.farbe}">${NN_IC[a.ic]}</div><b class="dt-appn">${esc(a.name)}</b>
        <div class="dt-dialog"><i>${NN_IC[ic]}</i><p>„${esc(a.name)}“ möchte auf <b>${was}</b> zugreifen.</p>
          <div class="dt-knoepfe"><button data-a="0">Nicht erlauben</button><button data-a="1">Erlauben</button></div></div>`}</div></div>`,{leiste:"App-Berechtigungen",fort:[d.i,A.length]});
    if(fertig()){tfFertig(el,"Handy sicher eingestellt!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".dt-knoepfe [data-a]").forEach(b=>b.onclick=()=>{if(sperr)return;const ja=b.dataset.a==="1";
      if(ja!==a.ok){ctx.fehler();fx.nein(b,ja?"Lieber nicht!":"Die braucht das!");zeichne({ok:false,t:a.warum});return}
      sperr=true;fx.jubel(b);const m=fx.rel(b);lpFunken(el,m.x,m.y,8);setTimeout(()=>{if(aus)return;sperr=false;d.i++;ctx.speichern();zeichne({ok:true,t:a.warum});if(fertig()){lpSchrei(el,"DATENSCHUTZ-PROFI!","","#19b48f");ctx.geschafft(punkte)}},450)})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Entscheide bei jeder App.");return false};
  ctx.loesung=()=>{d.i=A.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. dtSpuren: aktionen [[zeit, text, ic, spur|null]] – spur = was das Netz daraus lernt ===== */
function dtSpuren({titel,punkte=15,merke,auftrag,wer="Du",aktionen:K,art="Datenschutz"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.g=d.g||[];let aus=false;ctx.beimVerlassen(()=>{aus=true});
  const N=K.filter(k=>k[3]).length,fertig=()=>d.g.length>=N;
  const zeichne=(neu=-1)=>{
    el.innerHTML=laptop(`<div class="kb-feld dt dt-sp"><div class="dt-tag">${K.map(([z,t,ic,s],i)=>`<button class="dt-ak${d.g.includes(i)?" spur":""}" data-i="${i}"><small>${esc(z)}</small><i>${NN_IC[ic]||""}</i><span>${esc(t)}</span>${d.g.includes(i)?`<em>${NN_IC.spur}</em>`:""}</button>`).join("")}</div>
      <div class="dt-profil"><div class="dt-pk">${NN_IC.gehirn}<div><small>Das weiß das Netz jetzt</small><b>Daten-Profil: ${esc(wer)}</b></div></div>
        <ul>${d.g.map(i=>`<li class="${i===neu?"neu":""}">${esc(K[i][3])}</li>`).join("")||`<li class="leer">Noch nichts … Tippe auf alles, was eine <b>digitale Spur</b> hinterlässt.</li>`}</ul>
        <div class="dt-zaehl">${NN_IC.spur}<b>${d.g.length} / ${N}</b> Spuren</div></div></div>`,{leiste:"Spuren-Detektor",fort:[d.g.length,N]});
    if(fertig()){tfFertig(el,"Alle Spuren gefunden!");return}
    const fx=lpFx(el);
    el.querySelectorAll(".dt-ak:not(.spur)").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(!K[i][3]){ctx.fehler();fx.nein(b,"Keine Spur im Netz");return}
      d.g.push(i);ctx.speichern();const z=el.querySelector(".dt-profil");lpFlug(el,b,z,{html:`<span class="dt-flug">${NN_IC.spur}</span>`,cls:"pf-flug"},()=>{});zeichne(i);
      if(fertig()){lpSchrei(el,"SO VIEL WEISS DAS NETZ!","","#7a5af5");ctx.geschafft(punkte)}})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,`Noch ${N-d.g.length} Spuren versteckt.`);return false};
  ctx.loesung=()=>{d.g=K.map((k,i)=>k[3]?i:-1).filter(i=>i>=0);ctx.speichern();zeichne()};
}}}

/* ===== 4. dtTresor: schloesser [{typ:"binaer",bits}|{typ:"caesar",wort,key?}|{typ:"frage",html}, antwort, titel] ===== */
function dtTresor({titel,punkte=20,merke,auftrag,schloesser:S,belohnung="DIPLOM",art="Mission"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.n=d.n||0;let aus=false,sperr=false;ctx.beimVerlassen(()=>{aus=true});
  const fertig=()=>d.n>=S.length,AB="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const raetsel=s=>s.typ==="binaer"?`<div class="dt-bits">${[...s.bits].map((b,i)=>`<div class="${b==="1"?"an":""}"><small>${2**(s.bits.length-1-i)}</small><b>${b}</b></div>`).join("")}</div>`
    :s.typ==="caesar"?`<div class="dt-wort">${[...s.wort].map(c=>`<b>${c}</b>`).join("")}</div><div class="dt-ab"><div>${[...AB].map(c=>`<i>${c}</i>`).join("")}</div></div>`:`<div class="dt-frage">${s.html}</div>`;
  const zeichne=()=>{const s=S[Math.min(d.n,S.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld dt dt-tr"><div class="dt-tuer${fertig()?" offen":""}"><div class="dt-rad"></div><div class="dt-lichter">${S.map((_,i)=>`<i class="${i<d.n?"an":""}"></i>`).join("")}</div>${fertig()?`<b class="dt-preis">${belohnung}</b>`:""}</div>
      ${fertig()?"":`<div class="dt-l"><div class="dt-karte"><small>Schloss ${d.n+1} von ${S.length}</small><p>${s.titel}</p>${raetsel(s)}
        <div class="dt-ein"><input id="dtin" autocomplete="off" spellcheck="false" placeholder="Antwort"><button class="au-t ml-go" id="dtok">Öffnen</button></div></div></div>`}</div>`,{leiste:"Abschluss-Tresor",fort:[d.n,S.length]});
    if(fertig()){tfFertig(el,"Tresor geknackt!");return}
    const fx=lpFx(el),inp=el.querySelector("#dtin");
    const pruef=()=>{if(sperr)return;const v=inp.value.trim().toUpperCase().replace(/\s+/g,"");if(!v)return;
      if(v!==String(s.antwort).toUpperCase()){ctx.fehler();fx.nein(inp,"Falsch!");inp.select();if(s.hilfe)agentSag(s.hilfe,"oops");return}
      sperr=true;d.n++;ctx.speichern();const m=fx.rel(el.querySelector(".dt-lichter"));lpFunken(el,m.x,m.y,14);
      setTimeout(()=>{if(aus)return;sperr=false;zeichne();if(fertig()){const t=fx.rel(el.querySelector(".dt-tuer"));lpFunken(el,t.x,t.y,24);lpSchrei(el,"TRESOR OFFEN!",belohnung,"#19b48f");ctx.geschafft(punkte)}else{lpSchrei(el,"KLICK!","Schloss offen","#19b48f",true);el.querySelector("#dtin")?.focus()}},300)};
    el.querySelector("#dtok").onclick=pruef;inp.addEventListener("keydown",e=>{if(e.key==="Enter")pruef()})};
  zeichne();
  ctx.fertig=()=>fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Öffne alle Schlösser.");return false};
  ctx.loesung=()=>{d.n=S.length;ctx.speichern();zeichne()};
}}}

/* ---------- Passwort-Profi-Spiel (Station 5, seit 09.12.2026) ----------
   pwPlatz „Wenig Platz“: Ein schwaches Passwort soll über 1000 Jahre halten – aber es gibt nur N Kästchen.
   Runde für Runde wird der Platz kleiner (15 → 13 → 11). Mit 11 Kästchen schafft man es nur mit allen vier Zeichen-Arten.
   So merken Kinder selbst: Länge ODER Mischung – und wenn der Platz knapp ist, braucht es beides.
   Eingetippte Passwörter werden nie gespeichert (nur die Rundenzahl). */
const PDK_SCHLOSS='<svg viewBox="0 0 24 24" width="18" height="18"><rect x="4" y="10" width="16" height="11" rx="2.5" fill="#f2c94c" stroke="#1f2340" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#1f2340" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.7" fill="#1f2340"/></svg>';
const PDK_UHR='<svg viewBox="0 0 48 48" width="44" height="44"><path d="M12 5h24M12 43h24" stroke="#1f2340" stroke-width="3" stroke-linecap="round"/><path d="M14 5c0 10 9 13 9 19S14 33 14 43h20c0-10-9-13-9-19s9-9 9-19z" fill="#bfe6ff" stroke="#1f2340" stroke-width="2.2" stroke-linejoin="round"/><path class="pdk-sand" d="M18 39c2-4 4-6 6-7 2 1 4 3 6 7z" fill="#f2c94c"/></svg>';
const PDK_JAHRE=3.15e10;   // „über 1000 Jahre“ wie in knackzeit()
function pwPlatz({titel,punkte=20,merke,auftrag,runden:RUNDEN_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(RUNDEN_,.67,2);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let tippGezeigt=false;
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld pdk"></div>`,{leiste:"Wenig Platz",fort:[runden.length,runden.length]});tfFertig(el,"Platz-Profi!");return}
    const [start,max]=runden[d.r];tippGezeigt=false;
    el.innerHTML=laptop(`<div class="kb-feld kl pdk">${lpFenster("Tresor-Werkstatt",PDK_SCHLOSS,`
        <div class="pdk-alt"><span>Altes Passwort</span><b>${esc(start)}</b><small>${knackzeit(start)[1]}</small></div>
        <label class="pw-lab">Mach es stark – nur <b>${max}</b> Kästchen!</label>${pwInput("pdki","Ändere das Passwort …").replace("<input ",`<input maxlength="${max}" `)}
        <div id="pdkk">${pwKaestchen("",max)}</div><div class="kl-balken"><i id="pdkb"></i></div>
        <button class="btn" id="pdkok" disabled>Tresor verschließen</button>`,{cls:"auf kl-fenster pdk-fenster",farbe:"#e8a21a"})}
      <div class="kl-seite"><div class="pdk-uhr">${PDK_UHR}<div><small>Hacker braucht</small><b id="pdkz">–</b></div></div>
        <ul class="kl-regeln"><li data-r="0"><i></i>Hält über 1000 Jahre</li><li data-r="1"><i></i>Kein bekanntes Passwort</li><li data-r="2" class="pdk-platz"><i></i><span id="pdkp">0 von ${max} Kästchen</span></li></ul>
        <div class="pdk-runde">Tresor ${d.r+1} von ${runden.length}</div></div></div>`,{leiste:"Wenig Platz",fort:[d.r,runden.length]});
    const inp=el.querySelector("#pdki"),btn=el.querySelector("#pdkok"),fx=lpFx(el);let vorher=[];
    inp.value=start;
    const pruef=()=>{const p=inp.value,[sek,t]=knackzeit(p),ok=[sek>=PDK_JAHRE,!!p&&!OFT.includes(p.toLowerCase()),p.length<=max&&!!p];
      el.querySelector("#pdkk").innerHTML=pwKaestchen(p,max);
      el.querySelectorAll(".kl-regeln li").forEach((li,i)=>{li.classList.toggle("ok",ok[i]);if(ok[i]&&!vorher[i])fx.hopp(li)});vorher=ok;
      el.querySelector("#pdkp").textContent=`${p.length} von ${max} Kästchen`;
      const b=el.querySelector("#pdkb"),anteil=p?Math.min(1,Math.max(.06,Math.log10(Math.max(sek,1))/Math.log10(PDK_JAHRE))):0;
      b.style.width=anteil*100+"%";b.style.background=ok[0]?"#19b48f":anteil>.6?"#f5c518":"#ff6b5e";
      el.querySelector("#pdkz").textContent=p?t:"–";el.querySelector(".pdk-uhr").classList.toggle("sicher",ok[0]&&ok[1]);
      const alle=ok.every(Boolean);btn.disabled=!alle;
      if(!alle&&p.length>=max&&!tippGezeigt){tippGezeigt=true;fx.wackel(el.querySelector("#pdkk"));agentSag("Kein Platz mehr? Misch GROSS, klein, Zahl und Zeichen!","oops")}
      return alle};
    inp.oninput=pruef;pruef();inp.focus();inp.setSelectionRange(start.length,start.length);
    inp.onkeydown=e=>{if(e.key==="Enter"&&!btn.disabled)btn.click()};
    btn.onclick=()=>{if(!pruef())return;inp.disabled=true;btn.disabled=true;
      el.querySelectorAll("#pdkk i").forEach((k,i)=>{k.style.animationDelay=i*45+"ms";k.classList.add("pdk-zu")});
      fx.banner(d.r+1<runden.length?"Tresor zu!":"Alle Tresore sicher!");fx.jubel(el.querySelector(".pdk-uhr"),"Über 1000 Jahre!");
      d.r++;ctx.speichern();
      if(fertig()){ctx.geschafft(punkte);setTimeout(()=>{if(fertig())zeichne()},1900)}
      else setTimeout(()=>{if(!fertig())zeichne()},1900)};
  };
  zeichne();
  ctx.fertig=()=>!!fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mach jeden Tresor stark – mit wenig Platz.");return false};
  ctx.loesung=()=>{const inp=el.querySelector("#pdki");if(!inp||fertig())return;const max=runden[d.r][1];inp.value="Mo7!Eis#Bahn".slice(0,max-1)+"Q";inp.oninput()};
}}}
/* Kleine gezeichnete Symbole für das Profil im Hacker-Detektiv 3 (statt Emojis) */
const PDK_SV=b=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1f2340" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
const PDK_IC={
  torte:PDK_SV('<rect x="4" y="12" width="16" height="8" rx="2" fill="#ff9fb8"/><path d="M4 15.5c2.7 1.6 5.3 1.6 8 0s5.3-1.6 8 0" stroke="#fff" stroke-width="1.5"/><path d="M12 12V8" /><path d="M12 4.5c1 1 1 2-0 2.6-1-.6-1-1.6 0-2.6z" fill="#f2c94c"/>'),
  pfote:PDK_SV('<ellipse cx="12" cy="15.5" rx="4.5" ry="3.8" fill="#e8b07a"/><circle cx="6.5" cy="10" r="1.9" fill="#e8b07a"/><circle cx="10" cy="7" r="1.9" fill="#e8b07a"/><circle cx="14" cy="7" r="1.9" fill="#e8b07a"/><circle cx="17.5" cy="10" r="1.9" fill="#e8b07a"/>'),
  schild:PDK_SV('<path d="M3 8.5 9 4h12v11H9l-6-4.5z" fill="#bfe6ff"/><circle cx="7" cy="9.5" r="1.2" fill="#1f2340"/><path d="M12 8h6M12 11h4"/>'),
  trikot:PDK_SV('<path d="M8 4 4 6.5 2.5 11l3 1V20h13v-8l3-1L20 6.5 16 4c-.6 1.6-2.2 2.5-4 2.5S8.6 5.6 8 4z" fill="#8fb8ff"/><path d="M11 11.5h2v6" stroke="#fff" stroke-width="2"/>'),
  farbe:PDK_SV('<path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z" fill="#19b48f"/>')};
const PDK_KIND='<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="21" r="12" fill="#f6c9a0" stroke="#1f2340" stroke-width="2"/><path d="M8.5 18c1-7 6-10 11.5-10s10.5 3 11.5 10c-3-3-7-4-11.5-4S11.5 15 8.5 18z" fill="#6b4a2f" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><circle cx="15.5" cy="22" r="1.6" fill="#1f2340"/><circle cx="24.5" cy="22" r="1.6" fill="#1f2340"/><path d="M16 27c2.5 2 5.5 2 8 0" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/></svg>';

/* Station 1 · Maus & Tasten – Agenten-Spiele (00-spiele6.js). Seit 05.12.2026 DIE Station 1 (ersetzt die alte Fassung 01-maus.js).
   Alte Stände (id „maus“) bleiben gültig und werden nach der alten Fassung bewertet, siehe standAlias() in app.js. Vorschau: #v/s/maus27 */
station({
  id:"maus27",nr:1,ersetzt:"maus",ico:"🖱️",titel:"Maus- & Tasten-Profi",kapitel:"fit",
  kurz:"Klicken, ziehen, tippen und die ersten Profi-Tricks",
  klp:"Informatiksysteme: Eingabegeräte sachgerecht bedienen; grundlegende Tastenkürzel (Medienkompetenzrahmen NRW 1.1)",
  schritte:[
    drohnenJagd({titel:"Drohnen-Jagd",punkte:10,auftrag:"Klick die Drohnen weg!",
      merke:"<b>Klick</b> = einmal die linke Maustaste drücken. So wählst du etwas aus."}),
    tresorDoppel({titel:"Tresor-Knacker",punkte:10,auftrag:"Tresore gehen nur mit <b>Doppelklick</b> auf!",
      merke:"<b>Doppelklick</b> = zweimal ganz schnell klicken. So öffnest du Ordner und Programme."}),
    virenJagd({titel:"Viren-Jagd",punkte:10,auftrag:"<b>Rechtsklick</b> auf den Käfer – dann „Virus entfernen“!",
      merke:"Der <b>Rechtsklick</b> öffnet ein Menü mit mehr Möglichkeiten. Auf dem Tablet: <b>lange drücken</b>."}),
    scannerHalten({titel:"Agenten-Scanner",punkte:10,auftrag:"Maustaste auf dem Scanner <b>gedrückt halten</b>!",
      merke:"<b>Gedrückt halten</b> brauchst du zum Ziehen – und auf dem Tablet für das Extra-Menü."}),
    kofferPacken({titel:"Koffer packen",punkte:10,auftrag:"<b>Zieh</b> alles in den Koffer. Stinke-Socken in den Müll!",
      merke:"<b>Ziehen</b>: Taste gedrückt halten, schieben, über dem Ziel loslassen. So verschiebst du Dateien."}),
    scrollSuche({titel:"Die geheime Karte",punkte:10,auftrag:"Dreh am <b>Mausrad</b> und finde die 3 Code-Teile!",
      merke:"Mit dem <b>Mausrad</b> (oder Wischen) bewegst du lange Seiten hoch und runter."}),
    memoryPaare({titel:"Was macht die Maus?",punkte:10,auftrag:"Finde die Paare: Maus-Aktion und was sie macht!",
      paare:[["🖱️ Klick","etwas auswählen"],["🔓 Doppelklick","Ordner öffnen"],["🐞 Rechtsklick","Menü mit mehr"],["📦 Ziehen","etwas verschieben"],["🛞 Mausrad","Seite hoch und runter"]]}),
    memoryPaare({titel:"Was machen die Finger?",punkte:10,auftrag:"Und auf dem Tablet? Finde die Paare!",
      paare:[["👆 Tippen","auswählen oder öffnen"],["👆 Doppeltippen","hineinzoomen"],["☝️ Lange drücken","Menü mit mehr"],["👉 Wischen","blättern"],["🤏 Zwei Finger","größer und kleiner"]],
      merke:"Tablet und Computer können fast das Gleiche – nur mit Fingern statt Maus."}),
    tastenInvasion({titel:"Tasten-Invasion",punkte:15,auftrag:"Drück die Taste, die auf dem UFO steht!",
      merke:"<b>Enter</b> bestätigt, die <b>Leertaste</b> macht Abstand, die <b>Rücktaste ⌫</b> löscht, <b>Pfeile</b> bewegen den Strich."}),
    tastenFunk({titel:"Wichtige Tasten ausprobieren",punkte:15,auftrag:"Funkspruch! Drück die Tasten, die da stehen.",
      missionen:[{text:"Schreib ein großes <b>H</b>.",tasten:["⇧","H"],wie:"⇧ gedrückt halten, dann H drücken.",test:e=>e.key==="H"},
        {text:"Lösche das H wieder.",tasten:["⌫"],wie:"Die Rücktaste ist oben rechts.",test:e=>e.key==="Backspace"},
        {text:"Mach ein Leerzeichen.",tasten:["Leertaste"],wie:"Die lange Taste ganz unten.",test:e=>e.key===" "},
        {text:"Geh in eine neue Zeile.",tasten:["↵ Enter"],wie:"Die große Taste rechts.",test:e=>e.key==="Enter"},
        {text:"Schreib ein Fragezeichen.",tasten:["⇧","ß"],wie:"⇧ halten und ß drücken (oben, neben der 0).",test:e=>e.key==="?"},
        {text:"Schreib ein Ausrufezeichen.",tasten:["⇧","1"],wie:"⇧ halten und die 1 drücken.",test:e=>e.key==="!"},
        {text:"Schreib das <b>@</b> für E-Mail-Adressen.",tasten:["AltGr","Q"],wie:"AltGr (rechts neben der Leertaste) halten und Q drücken.",test:e=>e.key==="@"}],
      merke:"Mit <b>⇧</b> bekommst du Großbuchstaben und die Zeichen oben auf den Tasten."}),
    maulwurf({titel:"Die Grundstellung",punkte:15,buchstaben:"fjdk",ziel:16,auftrag:"Zeigefinger auf <b>F</b> und <b>J</b>. Hau den Maulwurf!",
      merke:"Auf <b>F</b> und <b>J</b> sind kleine Hügel. Dort wohnen deine Zeigefinger."}),
    wortSpiel({titel:"Erste Wörter",punkte:15,skin:"zug",woerter:["das","da","ja","lass","als"],auftrag:"Tipp das Wort – dann fährt der Zug los!",
      merke:"Nach jedem Buchstaben gehen die Finger zurück auf die Grundreihe."}),
    kuerzelLabor({titel:"Klonen mit Strg",punkte:15,start:"Informatik macht Spaß!",auftrag:"Kopiere den Satz – nur mit der Tastatur!",
      schritte:[{k:"a",text:"Alles <b>markieren</b>:",tasten:["Strg","A"],wie:"Strg ganz unten links gedrückt halten, dann A."},{k:"c",text:"<b>Kopieren</b>:",tasten:["Strg","C"],wie:"Strg halten, dann C."},
        {k:"Ende",text:"Ans <b>Ende</b> springen:",tasten:["→"],wie:"Pfeiltaste nach rechts."},{k:"v",text:"<b>Einfügen</b>:",tasten:["Strg","V"],wie:"Strg halten, dann V."},
        {k:"v",text:"Noch mal <b>einfügen</b>:",tasten:["Strg","V"]},{k:"z",text:"Zu viel! <b>Rückgängig</b>:",tasten:["Strg","Z"],wie:"Z wie zurück."}],
      merke:"<b>Strg + C</b> kopiert in die Zwischenablage. <b>Strg + V</b> holt es wieder raus. <b>Strg + Z</b> macht rückgängig."}),
    memoryPaare({titel:"Tastenkürzel",punkte:10,auftrag:"Finde die Paare: Kürzel und was es macht!",
      paare:[["⌨️ Strg + C","kopieren (C wie Copy)"],["⌨️ Strg + V","einfügen"],["⌨️ Strg + Z","rückgängig (Z wie zurück)"],["⌨️ Strg + X","ausschneiden"],["⌨️ Strg + S","speichern"]]}),
    kopierMission({titel:"Kopieren wie ein Profi",punkte:10,auftrag:"Hol den Satz aus dem Lexikon in dein Referat!",
      merke:"Markieren → <b>Strg + C</b> → ins Ziel klicken → <b>Strg + V</b>. So kopierst du in jedem Programm."}),
    chatTippen({titel:"Tipp-Test",punkte:15,freund:["Mia","👧"],start:"Na, was hast du heute gelernt? 😊",zeilen:["Ich bin ein Profi.","Strg und C kopiert!"],antworten:["Cool! 😎","Wow, das wusste ich nicht! 🤩"],
      auftrag:"Mia fragt. Antworte ihr!"}),
    tastenFunk({titel:"Welche Taste hilft?",punkte:15,anzeige:false,auftrag:"Notfall! Drück die Taste, die hilft.",
      missionen:[{text:"🔠 Plötzlich schreibst du ALLES GROSS!",tasten:["?"],wie:"Die Feststelltaste ⇪ (links, über ⇧) einmal drücken.",test:e=>e.key==="CapsLock"},
        {text:"😱 Du hast aus Versehen etwas gelöscht. Hol es zurück!",tasten:["Strg","?"],wie:"Strg + Z – Z wie zurück.",test:e=>strgT(e,"z")},
        {text:"📝 Du willst ins nächste Feld vom Formular springen.",tasten:["?"],wie:"Die Tab-Taste ⇥ links.",test:e=>e.key==="Tab"},
        {text:"💾 Dein Steckbrief ist fertig. Speichern!",tasten:["Strg","?"],wie:"Strg + S – S wie speichern.",test:e=>strgT(e,"s")},
        {text:"🔤 Im Wort steht ein Buchstabe zu viel: „Hundd“.",tasten:["?"],wie:"Die Rücktaste ⌫ oben rechts.",test:e=>e.key==="Backspace"},
        {text:"🖨️ Die Seite soll gedruckt werden.",tasten:["Strg","?"],wie:"Strg + P – P wie Print.",test:e=>strgT(e,"p")}],
      merke:"Erst überlegen, dann drücken. Für fast jedes Problem gibt es eine Taste."}),
    textReparatur({titel:"Satz reparieren",punkte:15,auftrag:"Repariere den Satz! Rote Stellen sind falsch.",
      runden:[["ich spiele gern fußball","Ich spiele gern Fußball."],["kommt mia heute mit","Kommt Mia heute mit?"],["Der Hundd bellt lautt.","Der Hund bellt laut."]],
      merke:"Mit den <b>Pfeiltasten</b> bewegst du den Strich. <b>⌫</b> löscht links davon, <b>Entf</b> rechts davon."}),
    chatTippen({titel:"Tipp-Profi",punkte:15,freund:["Team-Chat","⚽"],farbe:"#4a8fe6",start:"Trainer: Wer ist morgen dabei? ⚽",
      zeilen:["Ali hat 2 Hunde.","Wo ist mein Ball?","Lena spielt Roblox!"],antworten:["Süß! 🐶🐶","Im Kofferraum! 😂","Ich auch! 🎮"],auftrag:"Schreib in den Team-Chat!"}),
    kuerzelLabor({titel:"Text umbauen",punkte:15,start:"Ich mag Pizza.",auftrag:"Bau den Text um – nur mit der Tastatur!",
      schritte:[{k:"Home",text:"Ganz an den <b>Anfang</b>:",tasten:["Pos1"],wie:"Pos1 liegt über den Pfeiltasten."},{k:"a",text:"Alles <b>markieren</b>:",tasten:["Strg","A"]},
        {k:"x",text:"<b>Ausschneiden</b>:",tasten:["Strg","X"],wie:"Strg halten, dann X. Der Text verschwindet in die Zwischenablage."},{k:"v",text:"Wieder <b>einfügen</b>:",tasten:["Strg","V"]},
        {k:"Enter",text:"<b>Neue Zeile</b>:",tasten:["↵ Enter"]},{k:"v",text:"Noch mal <b>einfügen</b>:",tasten:["Strg","V"]},{k:"s",text:"<b>Speichern</b> wie ein Profi:",tasten:["Strg","S"]}],
      merke:"<b>Strg + X</b> schneidet aus: Der Text ist weg, aber in der Zwischenablage – bereit zum Einfügen."}),
    agentenParcours({titel:"Maus-Meisterprüfung",punkte:10,auftrag:"Alles gemischt! Schau, was auf dem Ziel steht.",
      aufgaben:["klick","doppel","rechts","ziehen","halten","doppel","klick","rechts","ziehen","doppel"],merke:"Du kannst alle Maus-Tricks. Agenten-Niveau! 🕶️"}),
    laserGang({titel:"Der Laser-Gang",punkte:15,auftrag:"Führ den Zeiger durch den Gang – nicht die Laser berühren!",
      gaenge:[{d:"M70 220 C220 220 200 80 320 80 S440 220 530 220",b:56,start:[70,220],ziel:[530,220]},{d:"M70 60 H300 V240 H530",b:44,start:[70,60],ziel:[530,240]},
        {d:"M70 240 V70 H220 V230 H380 V70 H530",b:34,start:[70,240],ziel:[530,70]}],merke:"Ruhige Hand, langsam bewegen – so klickst du auch kleine Knöpfe genau."}),
    tastenFunk({titel:"Der Tresor",punkte:15,anzeige:false,auftrag:"Der Tresor spricht in Rätseln. Drück die richtige Taste!",
      missionen:[{text:"Halte mich fest und drück T. Dann wird das T groß.",tasten:["?","T"],wie:"Ich habe einen Pfeil nach oben: ⇧",test:e=>e.key==="T"},
        {text:"Ich bin die längste Taste.",tasten:["?"],wie:"Ganz unten in der Mitte.",test:e=>e.key===" "},
        {text:"Ich lösche, was links vom Strich steht.",tasten:["?"],wie:"Oben rechts, mit Pfeil nach links.",test:e=>e.key==="Backspace"},
        {text:"Ich stehe in jeder E-Mail-Adresse.",tasten:["?"],wie:"AltGr halten und Q drücken.",test:e=>e.key==="@"},
        {text:"Mit Strg mache ich alles rückgängig.",tasten:["Strg","?"],wie:"Denk an „zurück“.",test:e=>strgT(e,"z")},
        {text:"Ich bestätige. Mit mir geht der Tresor auf.",tasten:["?"],wie:"Die große Taste rechts.",test:e=>e.key==="Enter"}]}),
    nachtTippen({titel:"Die geheime Nachricht",punkte:15,zeilen:["Treffen um 4 am Tor.","Bring den Ball mit!","Das Codewort ist Tor7."],auftrag:"Geheime Nachricht! Tipp sie im Dunkeln ab. 🔦"}),
    blitzQuiz({titel:"Was bin ich?",punkte:10,auftrag:"Lies die Hinweise. Was bin ich?",
      fragen:[{hinweise:["Ich habe zwei Tasten und ein Rad.","Du schiebst mich über den Tisch.","Mit mir bewegst du den Zeiger."],richtig:"Maus",falsch:["Tastatur","Bildschirm"]},
        {hinweise:["Ich bin die längste Taste.","Ich mache keinen Buchstaben.","Ich mache Abstand zwischen Wörtern."],richtig:"Leertaste",falsch:["Enter","Rücktaste"]},
        {hinweise:["Du drückst zweimal ganz schnell.","So öffnest du einen Ordner."],richtig:"Doppelklick",falsch:["Rechtsklick","Ziehen"]},
        {hinweise:["Ich bestehe aus zwei Tasten.","Ich hole zurück, was du gelöscht hast.","Die zweite Taste ist ein Z."],richtig:"Strg + Z",falsch:["Strg + C","Strg + S"]}]}),
    blitzQuiz({titel:"Merk-Check",punkte:15,auftrag:"Letzte Prüfung! Tipp die richtige Antwort.",
      fragen:[{frage:"Was wählt etwas aus?",richtig:"Klick",falsch:["Doppelklick","Mausrad"]},{frage:"Was öffnet einen Ordner?",richtig:"Doppelklick",falsch:["Rechtsklick","Klick"]},
        {frage:"Was öffnet ein Menü mit mehr?",richtig:"Rechtsklick",falsch:["Doppelklick","Leertaste"]},{frage:"Welche Taste macht Großbuchstaben?",richtig:"⇧ Umschalt",falsch:["Strg","Tab"]},
        {frage:"Strg + C heißt …",richtig:"kopieren",falsch:["einfügen","drucken"]},{frage:"Strg + V heißt …",richtig:"einfügen",falsch:["kopieren","löschen"]},
        {frage:"Strg + Z macht etwas …",richtig:"rückgängig",falsch:["größer","speichern"]}],
      merke:"Geschafft! Du bist jetzt offiziell Maus- und Tasten-Profi. 🕶️"}),
  ],
});

/* ARCHIV seit 05.12.2026: alte Fassung von Station 1. Nicht mehr im Lernpfad; bleibt nur, damit alte Stände und Noten weiter richtig bewertet werden. */
/* Station 1 · Maus & Tastatur – der Einstieg: sicher klicken, ziehen, tippen, kopieren */
station({
  id:"maus",nr:1,archiv:true,ico:"🖱️",titel:"Maus- & Tasten-Profi",kapitel:"fit",
  kurz:"Klicken, ziehen, tippen und die ersten Profi-Tricks",
  klp:"Informatiksysteme: Eingabegeräte sachgerecht bedienen; grundlegende Tastenkürzel (Medienkompetenzrahmen NRW 1.1)",
  schritte:[
    geraet(
      mausParcours({titel:"Klick und Doppelklick",punkte:10,aufgaben:["klick","klick","doppel","klick","doppel","doppel"],
        merke:"<b>Klick</b> (einmal links) = etwas auswählen. <b>Doppelklick</b> (zweimal ganz schnell) = etwas öffnen."}),
      touchParcours({titel:"Tippen und Doppeltippen",punkte:10,aufgaben:["tipp","tipp","doppel","tipp","doppel","doppel"],
        merke:"<b>Tippen</b> = etwas auswählen oder öffnen. <b>Doppeltippen</b> (zweimal ganz schnell) = zum Beispiel in ein Foto hineinzoomen."})),
    geraet(
      mausParcours({titel:"Der Rechtsklick",punkte:10,aufgaben:["rechts","klick","rechts","doppel","rechts"],
        merke:"Der <b>Rechtsklick</b> öffnet ein Menü mit mehr Möglichkeiten – zum Beispiel „Kopieren“ oder „Umbenennen“."}),
      touchParcours({titel:"Lange drücken",punkte:10,aufgaben:["lang","tipp","lang","doppel","lang"],
        merke:"<b>Lange drücken</b> öffnet ein Menü mit mehr Möglichkeiten – wie der Rechtsklick am Computer."})),
    geraet(
      mausParcours({titel:"Ziehen und Ablegen",punkte:10,aufgaben:["ziehen","ziehen","ziehen"],
        merke:"<b>Ziehen</b>: Taste gedrückt halten, schieben, über dem Ziel loslassen. So verschiebst du Dateien und Fenster."}),
      touchParcours({titel:"Ziehen, Wischen, Zoomen",punkte:10,aufgaben:["ziehen","wischen","zoom","ziehen","wischen","zoom"],
        merke:"<b>Wischen</b> = blättern. Zwei Finger <b>auseinanderziehen</b> = vergrößern, <b>zusammenschieben</b> = verkleinern."})),
    geraet(
      paare({titel:"Was macht die Maus?",punkte:10,text:"Welche Maus-Aktion macht was? Verbinde.",
        paare:[["🖱️ Klick","etwas auswählen"],["🖱️🖱️ Doppelklick","Ordner oder Programm öffnen"],["🖱️ Rechtsklick","Menü mit mehr Möglichkeiten"],["✊ Ziehen","etwas verschieben"],["🛞 Mausrad drehen","die Seite hoch und runter scrollen"]]}),
      paare({titel:"Was machen die Finger?",punkte:10,text:"Welche Bewegung macht was? Verbinde.",
        paare:[["👆 Tippen","etwas auswählen oder öffnen"],["👆👆 Doppeltippen","schnell hineinzoomen"],["☝️ Lange drücken","Menü mit mehr Möglichkeiten"],["✊ Ziehen","etwas verschieben"],["👉 Wischen","blättern oder scrollen"],["🤏 Zwei Finger auseinander","vergrößern"]]})),
    paare({titel:"Wichtige Tasten",punkte:10,text:"Diese Tasten brauchst du ständig. Was machen sie?",
      merke:"Suche die Tasten jetzt auf deiner echten Tastatur.",
      paare:[["⇧ Umschalt (Shift)","Großbuchstaben"],["⌫ Rücktaste","löscht das Zeichen links"],["↵ Enter","neue Zeile oder bestätigen"],["␣ Leertaste","Abstand zwischen Wörtern"],["⇥ Tab","springt ins nächste Feld"],["⇪ Feststelltaste","ALLES GROSS (aus Versehen an? Noch mal drücken!)"]]}),
    tastenMissionen({titel:"Wichtige Tasten ausprobieren",punkte:15,text:"Jetzt probierst du die Tasten selbst aus. Du bekommst immer <b>eine</b> Aufgabe. Wenn du die richtige Taste drückst, kommt die nächste.",
      start:"",missionen:[
        {text:"Schreib ein großes H.",wie:"Halte die Umschalt-Taste gedrückt (links unten, mit dem Pfeil nach oben). Drück dann zusätzlich H.",tasten:["Umschalt ⇧","H"],test:e=>e.key==="H"},
        {text:"Lösche das H wieder.",wie:"Drück die Rücktaste. Sie ist oben rechts und hat einen Pfeil nach links.",tasten:["Rücktaste ⌫"],test:e=>e.key==="Backspace"},
        {text:"Mach ein Leerzeichen.",wie:"Drück die lange Taste ganz unten. Das ist die Leertaste.",tasten:["Leertaste"],test:e=>e.key===" "},
        {text:"Geh in eine neue Zeile.",wie:"Drück die Enter-Taste. Das ist die große Taste rechts.",tasten:["Enter ↵"],test:e=>e.key==="Enter"},
        {text:"Schreib ein Fragezeichen.",wie:"Halte Umschalt gedrückt und drück die Taste ß (oben, rechts neben der 0).",tasten:["Umschalt ⇧","ß"],test:e=>e.key==="?"},
        {text:"Schreib ein Ausrufezeichen.",wie:"Halte Umschalt gedrückt und drück die 1.",tasten:["Umschalt ⇧","1"],test:e=>e.key==="!"},
        {text:"Schreib das Zeichen @. Man braucht es für E-Mail-Adressen.",wie:"Halte die Taste AltGr gedrückt (rechts neben der Leertaste) und drück Q.",tasten:["AltGr","Q"],test:e=>e.key==="@"},
      ]}),
    tippen({titel:"Die Grundstellung",punkte:15,zeilen:["fff jjj","fj fj fj","ddd kkk","dk dk dk"],
      text:"Leg die Zeigefinger auf <b>F</b> und <b>J</b> – dort sind kleine Hügel zum Fühlen. Dann tippe die Zeilen ab. Die bunte Taste zeigt dir, was als Nächstes kommt.",
      merke:"Jeder Finger hat seine eigenen Tasten (die Farben). Nach jedem Tippen kehren die Finger zurück zu <b>asdf</b> und <b>jklö</b>."}),
    tippen({titel:"Erste Wörter",punkte:15,zeilen:["sss lll","aaa ööö","das","da lag ja das","lass das"],
      text:"Bleib mit den Fingern auf der Grundreihe. Nicht auf die Tastatur schauen – schau auf die bunte Taste hier auf dem Bildschirm!"}),
    tastenMissionen({titel:"Kopieren und einfügen",punkte:15,text:"Im Übungsfeld steht schon ein Satz. Klick einmal hinein. Dann kopierst du den Satz mit der Tastatur.",
      start:"Informatik macht Spaß!",missionen:[
        {text:"Markiere den ganzen Satz.",wie:"Halte die Taste Strg gedrückt (ganz unten links) und drück A. Der Satz wird farbig.",tasten:["Strg","A"],test:strg("a")},
        {text:"Kopiere den Satz.",wie:"Halte Strg gedrückt und drück C. Du siehst nichts, aber der Computer merkt sich den Satz.",tasten:["Strg","C"],test:strg("c")},
        {text:"Geh ans Ende vom Satz.",wie:"Drück einmal die Pfeiltaste nach rechts.",tasten:["→"],test:e=>["End","ArrowDown","ArrowRight"].includes(e.key)},
        {text:"Füge den Satz ein.",wie:"Halte Strg gedrückt und drück V. Jetzt steht der Satz zweimal da.",tasten:["Strg","V"],test:strg("v"),verzoegert:true},
        {text:"Füge den Satz noch einmal ein.",wie:"Wieder Strg und V.",tasten:["Strg","V"],test:strg("v"),verzoegert:true},
        {text:"Das war einmal zu viel. Mach es rückgängig.",wie:"Halte Strg gedrückt und drück Z. Der letzte Satz verschwindet wieder.",tasten:["Strg","Z"],test:strg("z"),verzoegert:true},
      ],merke:"<b>Strg + C</b> kopiert. <b>Strg + V</b> fügt ein. <b>Strg + Z</b> macht rückgängig. Das klappt in fast jedem Programm."}),
    paare({titel:"Tastenkürzel",punkte:10,text:"Profis sparen Zeit mit Tastenkürzeln. Der Buchstabe hilft dir beim Merken. Lies ihn genau. Was machen die Kürzel?",
      paare:[["Strg + C <small class=\"esel\">C wie Copy (englisch: kopieren)</small>","kopieren"],["Strg + V <small class=\"esel\">V liegt direkt neben C</small>","einfügen"],["Strg + Z <small class=\"esel\">Z wie zurück</small>","rückgängig machen"],["Strg + A <small class=\"esel\">A wie alles</small>","alles markieren"],["Strg + S <small class=\"esel\">S wie speichern</small>","speichern"],["Strg + P <small class=\"esel\">P wie Print (englisch: drucken)</small>","drucken"]]}),
    reihenfolge({titel:"Text kopieren – Schritt für Schritt",punkte:10,text:"Du willst einen Satz aus einer Webseite in dein Dokument kopieren. In welcher Reihenfolge?",
      schritte:["Text mit der Maus markieren","Strg + C drücken","Zum Dokument wechseln","Dort hinklicken, wo der Text hin soll","Strg + V drücken"]}),
    tippen({titel:"Tipp-Test",punkte:15,zeilen:["Ich bin ein Profi.","Strg und C kopiert!"],
      text:"Zum Schluss: zwei Sätze mit Großbuchstaben und Satzzeichen. Für Großbuchstaben drückst du ⇧ mit dem kleinen Finger der <b>anderen</b> Hand.",
      merke:"Stark. Jetzt kommt der Profi-Teil."}),
    /* ---- Profi-Teil (Nov. 2026 ergänzt, damit die Station eine Stunde füllt; neue Teile immer hinten anhängen) ---- */
    entscheidung({titel:"Welche Taste hilft?",punkte:15,text:"Lies die Situation genau. Welche Taste oder welches Kürzel hilft dir?",
      szenen:[
        {bild:"🔠",text:"Plötzlich schreibst du ALLES GROSS, obwohl du das nicht willst.",optionen:[["Die Feststelltaste ⇪ einmal drücken",true,"Richtig. Die Feststelltaste war aus Versehen an."],["Die Leertaste drücken",false,"Die Leertaste macht nur einen Abstand."],["Den Computer neu starten",false,"Viel zu viel. Eine Taste reicht."]]},
        {bild:"😱",text:"Du hast aus Versehen einen ganzen Satz gelöscht. Du willst ihn zurück.",optionen:[["Strg + Z",true,"Genau. Z wie zurück."],["Strg + S",false,"Das speichert nur. Der Satz bleibt weg."],["Enter",false,"Enter macht eine neue Zeile."]]},
        {bild:"📝",text:"Du füllst ein Formular aus und willst ins nächste Feld springen.",optionen:[["Die Tab-Taste ⇥",true,"Richtig. Tab springt ins nächste Feld."],["Die Rücktaste ⌫",false,"Die Rücktaste löscht ein Zeichen."],["Strg + P",false,"Das druckt die Seite."]]},
        {bild:"💾",text:"Dein Steckbrief ist fertig. Du willst nicht, dass er verloren geht.",optionen:[["Strg + S",true,"Genau. S wie speichern."],["Strg + A",false,"Das markiert nur alles."],["Strg + V",false,"Das fügt etwas ein."]]},
        {bild:"🔤",text:"Am Ende von deinem Wort steht ein falscher Buchstabe: „Hundd“.",optionen:[["Einmal die Rücktaste ⌫",true,"Richtig. Die Rücktaste löscht das Zeichen links vom Strich."],["Strg + Z",false,"Das macht vielleicht mehr rückgängig, als du willst."],["Die Feststelltaste",false,"Die macht nur alles groß."]]},
        {bild:"🖨️",text:"Dein Lehrer sagt: „Druck deine Seite aus.“",optionen:[["Strg + P",true,"Genau. P wie Print, das heißt drucken."],["Strg + C",false,"Das kopiert nur."],["Strg + Z",false,"Das macht rückgängig."]]},
      ],merke:"Erst überlegen, dann drücken. Für fast jedes Problem gibt es eine Taste."}),
    eingabe({titel:"Satz reparieren 1",punkte:10,egal:"nichts",
      text:"In diesem Satz fehlen <b>2 Dinge</b>: der Großbuchstabe am Anfang und der Punkt am Ende. Schreib den Satz richtig ins Feld.",
      html:vorlage("ich spiele gern fußball","Dieser Satz ist falsch geschrieben"),antwort:["Ich spiele gern fußball.","Ich spiele gern Fußball.","Ich spiele gern fussball.","Ich spiele gern Fussball."],platz:"Der richtige Satz"}),
    eingabe({titel:"Satz reparieren 2",punkte:10,egal:"nichts",
      text:"Hier fehlen <b>3 Dinge</b>: der Großbuchstabe am Anfang, der Großbuchstabe beim Namen und das Fragezeichen am Ende. Schreib den Satz richtig ins Feld.",
      html:vorlage("kommt mia heute mit","Dieser Satz ist falsch geschrieben"),antwort:["Kommt Mia heute mit?"],platz:"Der richtige Satz"}),
    tippen({titel:"Tipp-Profi",punkte:15,zeilen:["Ali hat 2 Hunde.","Wo ist mein Ball?","Lena spielt Roblox!","Mein Passwort bleibt geheim."],
      text:"Vier Sätze mit Großbuchstaben, Zahlen und Satzzeichen. Lass dir Zeit. Jeder Fehler kostet Punkte."}),
    tastenMissionen({titel:"Text umbauen",punkte:15,text:"Im Übungsfeld steht ein Satz. Klick hinein. Dann baust du ihn nur mit der Tastatur um.",
      start:"Ich mag Pizza.",missionen:[
        {text:"Geh ganz an den Anfang vom Satz.",wie:"Drück die Taste Pos1. Sie liegt über den Pfeiltasten, neben Einfg. Der Strich springt ganz nach vorn.",tasten:["Pos1"],test:e=>e.key==="Home"},
        {text:"Markiere den ganzen Satz.",wie:"Strg gedrückt halten und A drücken.",tasten:["Strg","A"],test:strg("a")},
        {text:"Schneide den Satz aus.",wie:"Strg gedrückt halten und X drücken. Der Satz verschwindet, aber der Computer merkt ihn sich.",tasten:["Strg","X"],test:strg("x"),verzoegert:true},
        {text:"Füge den Satz wieder ein.",wie:"Strg und V.",tasten:["Strg","V"],test:strg("v"),verzoegert:true},
        {text:"Mach eine neue Zeile.",wie:"Drück Enter.",tasten:["Enter ↵"],test:e=>e.key==="Enter"},
        {text:"Füge den Satz noch einmal ein.",wie:"Strg und V. Jetzt steht er zweimal da.",tasten:["Strg","V"],test:strg("v"),verzoegert:true},
        {text:"Speichere wie ein Profi.",wie:"Strg gedrückt halten und S drücken. (Hier passiert nichts, aber in Word oder Pages wäre es jetzt gespeichert.)",tasten:["Strg","S"],test:strg("s")},
      ],merke:"<b>Strg + X</b> schneidet aus: Der Text ist weg und kann woanders wieder eingefügt werden."}),
    geraet(
      mausParcours({titel:"Maus-Meisterprüfung",punkte:10,text:"Alles gemischt. Lies jede Aufgabe genau.",
        aufgaben:["doppel","ziehen","rechts","klick","ziehen","doppel","rechts","doppel","klick","ziehen"]}),
      touchParcours({titel:"Finger-Meisterprüfung",punkte:10,text:"Alles gemischt. Lies jede Aufgabe genau.",
        aufgaben:["doppel","ziehen","lang","tipp","wischen","zoom","lang","doppel","ziehen","wischen"]})),
    paare({titel:"Alles gelernt?",punkte:15,text:"Zum Schluss alles gemischt. Was gehört zusammen?",
      paare:[["⇪ Feststelltaste","ALLES GROSS"],["⇥ Tab","ins nächste Feld springen"],["Rechtsklick","Menü mit mehr Möglichkeiten"],["Strg + X","ausschneiden"],["Doppelklick","Ordner öffnen"],["Strg + Z","rückgängig machen"]],
      merke:"Stark. Jetzt kommt das Finale: der Tresor-Raum."}),
    /* ---- Finale (Nov. 2026 angehängt: mehr Umfang für schnelle Kinder; fertige Kinder behalten ihre Note, weil ihr Maximum gespeichert ist) ---- */
    mausGang({titel:"Der Laser-Gang",punkte:15,
      text:"Vor dem Tresor-Raum liegt ein Gang mit Lasern. Führ den Zeiger vom Start zum Ziel. Berühr nicht den <b>Rand</b>.",
      gaenge:[{d:"M70 220 C220 220 200 80 320 80 S440 220 530 220",b:56,start:[70,220],ziel:[530,220]},
        {d:"M70 60 H300 V240 H530",b:44,start:[70,60],ziel:[530,240]},
        {d:"M70 240 V70 H220 V230 H380 V70 H530",b:34,start:[70,240],ziel:[530,70]}]}),
    tastenMissionen({titel:"Der Tresor",punkte:15,art:"Rätsel",text:"Der Tresor öffnet sich nur mit den richtigen Tasten. Klick ins Feld. Lies jedes Rätsel und drück die passende Taste.",
      start:"",missionen:[
        {text:"Halte mich fest und drück T. Dann wird das T groß.",wie:"Ich habe einen Pfeil nach oben.",tasten:[],test:e=>e.key==="T"},
        {text:"Ich bin die längste Taste.",wie:"Ich liege ganz unten in der Mitte.",tasten:[],test:e=>e.key===" "},
        {text:"Ich lösche, was links vom Strich steht.",wie:"Ich liege oben rechts und habe einen Pfeil nach links.",tasten:[],test:e=>e.key==="Backspace"},
        {text:"Ich stehe in jeder E-Mail-Adresse.",wie:"AltGr halten und Q drücken.",tasten:[],test:e=>e.key==="@"},
        {text:"Zusammen mit Strg mache ich alles rückgängig.",wie:"Ich bin ein Buchstabe. Denk an „zurück“.",tasten:[],test:strg("z"),verzoegert:true},
        {text:"Ich bestätige. Mit mir geht der Tresor auf.",wie:"Ich bin die große Taste rechts.",tasten:[],test:e=>e.key==="Enter"},
      ]}),
    tippen({titel:"Die geheime Nachricht",punkte:15,zeilen:["Treffen um 4 am Tor.","Bring den Ball mit!","Das Codewort ist Tor7."],
      text:"Im Tresor liegt ein Zettel. Tippe die Nachricht genau ab."}),
    raetsel({titel:"Was bin ich?",punkte:10,text:"Lies den Hinweis. Was ist gemeint? Tippe das Wort an oder schreib es. Du darfst dir mehr Hinweise holen.",
      runden:[
        {hinweise:["Ich habe zwei Tasten und ein Rad.","Du schiebst mich über den Tisch.","Mit mir bewegst du den Zeiger."],antwort:["Maus","Computermaus"]},
        {hinweise:["Ich bin die längste Taste.","Ich mache keinen Buchstaben.","Ich mache den Abstand zwischen zwei Wörtern."],antwort:["Leertaste","Leerzeichen"]},
        {hinweise:["Du drückst zweimal ganz schnell.","So öffnest du einen Ordner.","Mein Name beginnt mit „Doppel“."],antwort:["Doppelklick"]},
        {hinweise:["Ich bestehe aus zwei Tasten.","Ich hole zurück, was du gerade gelöscht hast.","Die zweite Taste ist ein Z."],antwort:["Strg + Z","Steuerung Z","Strg und Z"]},
      ],wahl:["Rechtsklick","Strg + C"]}),
    eingabe({titel:"Satz reparieren 3",punkte:10,egal:"nichts",
      text:"Hier fehlen <b>4 Dinge</b>: drei Großbuchstaben und das Fragezeichen. Schreib den Satz richtig ins Feld.",
      html:vorlage("hast du roblox auf dem handy","Dieser Satz ist falsch geschrieben"),antwort:["Hast du Roblox auf dem Handy?"],platz:"Der richtige Satz"}),
    luecken({titel:"Merk-Check",punkte:15,
      saetze:["Ein {Klick} wählt etwas aus.","Ein {Doppelklick} öffnet einen Ordner.","Der {Rechtsklick} öffnet ein Menü.","Die {Umschalt}-Taste macht Großbuchstaben.","Strg + C heißt {kopieren}.","Strg + V heißt {einfügen}.","Strg + Z macht etwas {rückgängig}."],
      extra:["drucken","löschen"],
      merke:"Geschafft. Diese sieben Sätze sind das Wichtigste aus der Station."}),
  ],
});

/* Station 2 · Was steckt im Computer? – Agenten-Spiele (00-spiele7.js). Seit 05.12.2026 DIE Station 2 (ersetzt 02-computer.js).
   Alte Stände (id „computer“) bleiben gültig, siehe standAlias() in app.js. Vorschau: #v/s/computer27 */
station({
  id:"computer27",nr:2,ersetzt:"computer",ico:"🖥️",titel:"Was steckt im Computer?",kapitel:"fit",
  kurz:"Eingabe, Verarbeitung, Ausgabe – und was im Gehäuse arbeitet",
  klp:"Informatiksysteme: Aufbau und Funktionsweise (EVA-Prinzip), Hardware und Software unterscheiden, Speicher",
  schritte:[
    fliessband({titel:"Rein oder raus?",punkte:10,auftrag:"Klick die richtige Kiste, bevor die Karte runterfällt!",
      toepfe:[["e","Eingabe – rein","⬇️"],["a","Ausgabe – raus","⬆️"]],
      karten:[["Tastatur","⌨️","e"],["Maus","🖱️","e"],["Mikrofon","🎤","e"],["Webcam","📷","e"],["Bildschirm","🖥️","a"],["Drucker","🖨️","a"],["Lautsprecher","🔊","a"],["Kopfhörer","🎧","a"]],
      merke:"<b>Eingabegeräte</b> bringen Daten IN den Computer. <b>Ausgabegeräte</b> bringen Daten RAUS zu dir."}),
    geraeteRegen({titel:"Geräte-Regen",punkte:10,auftrag:"Klick nur die Geräte, die zur Regel passen!",
      dinge:[["Tastatur","⌨️","e"],["Maus","🖱️","e"],["Mikrofon","🎤","e"],["Webcam","📷","e"],["Scanner","📠","e"],["Bildschirm","🖥️","a"],["Drucker","🖨️","a"],["Lautsprecher","🔊","a"],["Kopfhörer","🎧","a"],["Beamer","📽️","a"]],
      wellen:[{s:"NUR EINGABE!",sub:"Was bringt Daten REIN?",regel:"Klick nur <b>Eingabe</b> ⬇️",ico:"⬇️",k:"e",n:6,warum:{a:"das ist ein Ausgabegerät"}},
        {s:"NUR AUSGABE!",sub:"Was bringt Daten RAUS?",regel:"Klick nur <b>Ausgabe</b> ⬆️",ico:"⬆️",k:"a",n:6,warum:{e:"das ist ein Eingabegerät"}},
        {s:"SCHNELL-RUNDE!",sub:"Wieder nur Eingabe!",regel:"Klick nur <b>Eingabe</b> ⬇️",ico:"⚡",k:"e",n:8,warum:{a:"das ist ein Ausgabegerät"}}],
      merke:"Eingabe: Tastatur, Maus, Mikrofon, Webcam, Scanner. Ausgabe: Bildschirm, Drucker, Lautsprecher, Kopfhörer, Beamer."}),
    evaMaschine({titel:"Das EVA-Prinzip",punkte:15,auftrag:"Setz die Karten in die Maschine: erst <b>E</b>, dann <b>V</b>, dann <b>A</b>!",
      runden:[{geraet:"Taschenrechner",ico:"🧮",e:"Du tippst 3 + 4",v:"Er rechnet",a:"Auf dem Display steht 7",extra:["Der Rechner ist grau"]},
        {geraet:"Handy-Kamera",ico:"📱",e:"Du drückst auf den Auslöser",v:"Das Handy macht das Foto heller",a:"Das Foto erscheint auf dem Bildschirm",extra:["Das Handy hat eine Hülle"]},
        {geraet:"Sprach-Assistent",ico:"🔈",e:"Du fragst: Wie wird das Wetter?",v:"Er sucht die Antwort",a:"Er sagt: Morgen scheint die Sonne",extra:["Er steht im Regal"]}],
      merke:"<b>EVA</b>: Eingabe → Verarbeitung → Ausgabe. So arbeitet jeder Computer – vom Taschenrechner bis zur Spielkonsole."}),
    evaMaschine({titel:"EVA im Alltag",punkte:15,auftrag:"Noch mehr Maschinen! Erst <b>E</b>, dann <b>V</b>, dann <b>A</b>.",
      runden:[{geraet:"Getränke-Automat",ico:"🥤",e:"Du drückst die Taste für Wasser",v:"Der Automat prüft, ob das Geld reicht",a:"Die Flasche fällt ins Fach",extra:["Du trinkst die Flasche aus","Der Automat ist blau"]},
        {geraet:"Ampel mit Knopf",ico:"🚦",e:"Du drückst den Knopf",v:"Die Ampel zählt die Wartezeit",a:"Das grüne Licht geht an",extra:["Ein Auto hupt"]},
        {geraet:"Handy mit Fingerabdruck",ico:"👆",e:"Du legst den Finger auf den Sensor",v:"Das Handy vergleicht den Fingerabdruck",a:"Der Startbildschirm erscheint",extra:["Der Akku ist halb voll"]}]}),
    signalWeg({titel:"EVA beim Musikhören",punkte:10,auftrag:"Du willst ein Lied hören. Klick die Stationen der Reihe nach an!",
      knoten:[["👆","Du tippst auf ▶️"],["📡","Das Handy lädt das Lied"],["⚙️","Das Handy macht Töne daraus"],["🎧","Du hörst das Lied"]]}),
    geheimMaschine({titel:"Die geheime Maschine",punkte:15,auftrag:"Wirf Zahlen hinein. Was macht die Maschine damit?",
      runden:[{f:x=>x+3,regel:"rechnet plus 3",falsch:["rechnet mal 3","rechnet plus 2"]},{f:x=>x*2,regel:"rechnet mal 2",falsch:["rechnet plus 2","rechnet plus 4"]},{f:x=>x*2+1,regel:"rechnet mal 2 und dann plus 1",falsch:["rechnet plus 3","rechnet mal 3"]}],
      merke:"Die <b>Verarbeitung</b> sieht man nicht. Man sieht nur, was hineingeht und was herauskommt."}),
    geheimMaschine({titel:"Die Wort-Maschine",punkte:15,wort:true,auftrag:"Wirf Wörter hinein. Was macht die Maschine?",
      runden:[{f:w=>w.length,regel:"zählt die Buchstaben",falsch:["zählt die Wörter","macht alles groß"]},{f:w=>w.toUpperCase(),regel:"macht alle Buchstaben groß",falsch:["zählt die Buchstaben","dreht das Wort um"]},{f:w=>[...w].reverse().join(""),regel:"dreht das Wort um",falsch:["mischt die Buchstaben","löscht den ersten Buchstaben"]}]}),
    gehaeuse({titel:"Ein Blick ins Gehäuse",punkte:15,auftrag:"Schrauben raus, Deckel ab – und finde die Teile!",
      fragen:[{t:"cpu",job:"alles ausrechnet – das Gehirn"},{t:"ram",job:"sich kurz merkt, was gerade läuft"},{t:"ssd",job:"Dateien für immer speichert"},{t:"netz",job:"alles mit Strom versorgt"},{t:"gpu",job:"die Bilder für den Bildschirm berechnet"},{t:"wlan",job:"mit dem Internet verbindet"}],
      merke:"Der <b>Prozessor</b> ist das Gehirn: Er schafft Milliarden Rechenschritte pro Sekunde."}),
    memoryPaare({titel:"Teile-Memory",punkte:10,auftrag:"Finde die Paare: Teil und seine Aufgabe!",
      paare:[["🧠 Prozessor","rechnet alles aus"],["⚡ Arbeitsspeicher","merkt sich kurz etwas"],["💾 Festplatte","speichert für immer"],["🔌 Netzteil","liefert Strom"],["🎮 Grafikkarte","macht die Bilder"]]}),
    pcBauen({titel:"Bau den PC zusammen",punkte:15,auftrag:"Steck jedes Teil auf seinen Platz. Dann einschalten!",
      merke:"Im Computer arbeiten viele Teile zusammen – wie ein Team. Fehlt eins, läuft er nicht."}),
    fliessband({titel:"Anfassen oder nicht?",punkte:10,auftrag:"<b>Hardware</b> kann man anfassen, <b>Software</b> sind Programme. Sortier das Band!",
      toepfe:[["h","Hardware – zum Anfassen","🔧"],["s","Software – Programme","💿"]],
      karten:[["Maus","🖱️","h"],["Firefox","🌐","s"],["Minecraft","🎮","s"],["Prozessor","🧠","h"],["Windows","🪟","s"],["Drucker","🖨️","h"],["Word","📝","s"],["USB-Stick","🔌","h"]],
      merke:"Ohne Software ist Hardware nur ein teurer Kasten. Ohne Hardware läuft keine Software. Beide brauchen sich."}),
    blackout({titel:"Blackout!",punkte:20,auftrag:"Was passiert mit deinem Wort, wenn der Strom weg ist?",
      missionen:[
        {auftrag:"Schreib ein Wort. Zieh dann den Stecker – <b>ohne</b> zu speichern.",test:(a,v)=>a==="aus"&&!!v.ram&&v.platte!==v.ram,
          fast:(a,v)=>a==="sp"?"Du hast gespeichert. Ändere das Wort und zieh den Stecker ohne Speichern.":a==="aus"?"Schalte wieder ein und schreib zuerst ein Wort.":"",
          ok:"Der Strom ist weg.",frage:"Wo ist dein Wort jetzt?",richtig:"Weg. Es war nur im Arbeitsspeicher.",falsch:["Auf der Festplatte","Im Bildschirm versteckt"]},
        {auftrag:"Schalte ein. Schreib ein Wort, <b>speichere</b> es und zieh dann den Stecker.",test:(a,v)=>a==="aus"&&!!v.ram&&v.platte===v.ram,
          fast:(a,v)=>a==="aus"?"Das Wort war nicht gespeichert. Schalte ein und versuch es nochmal.":"",ok:"Auf der Festplatte steht noch dein Wort!"},
        {auftrag:"Schalte ein und <b>öffne</b> deine Datei.",test:(a,v)=>a==="auf",ok:"Dein Wort ist wieder da.",
          frage:"Warum ist das Wort noch da?",richtig:"Die Festplatte behält alles, auch ohne Strom.",falsch:["Der Arbeitsspeicher hat es behalten","Der Bildschirm hat es sich gemerkt"]}],
      merke:"Der <b>Arbeitsspeicher</b> vergisst alles, wenn der Strom weg ist. Die <b>Festplatte</b> behält alles."}),
    fliessband({titel:"Was bleibt nach dem Ausschalten?",punkte:10,auftrag:"Strom aus! Was ist <b>weg</b>, was ist noch <b>da</b>?",
      toepfe:[["weg","Weg! (nur im Arbeitsspeicher)","💨"],["da","Noch da (auf der Festplatte)","💾"]],
      karten:[["Ein Text, den du nicht gespeichert hast","📝","weg"],["Ein gespeichertes Foto","🖼️","da"],["Dein Spiel-Level, ohne zu speichern","🎮","weg"],["Ein heruntergeladenes Lied","🎵","da"],["Deine gespeicherte Hausaufgabe","📄","da"],["Eine Zahl im Taschenrechner","🧮","weg"]],
      merke:"<b>Wer nicht speichert, verliert.</b> Drück zwischendurch <b>Strg + S</b>."}),
    roentgen({titel:"Röntgen-Blick",punkte:15,auftrag:"Fahr mit der Röntgen-Lupe herum. Klick alles, wo ein <b>Chip</b> drin ist!",
      dinge:[["📱","Handy",true],["🪑","Stuhl",false],["⌚","Smartwatch",true],["✏️","Bleistift",false],["🚗","Auto",true,"Sogar viele Chips!"],["📚","Buch",false],["🎮","Konsole",true],["🧺","Wäschekorb",false],["🏧","Geldautomat",true],["📺","Smart-TV",true]],
      merke:"Computer stecken fast überall – oft ganz klein und versteckt. Man nennt sie dann <b>eingebettete Systeme</b>."}),
    fliessband({titel:"Rein und raus zugleich",punkte:10,auftrag:"Jetzt gibt es drei Kisten! Manche Geräte können <b>beides</b>.",
      toepfe:[["e","Nur rein","⬇️"],["a","Nur raus","⬆️"],["b","Beides!","↕️"]],
      karten:[["Touchscreen","👆","b"],["Headset mit Mikro","🎧","b"],["Controller, der vibriert","🎮","b"],["Maus","🖱️","e"],["Tastatur","⌨️","e"],["Drucker","🖨️","a"],["Lautsprecher","🔊","a"]],
      merke:"Geräte wie der <b>Touchscreen</b> sind Eingabe- und Ausgabegerät in einem."}),
    pcDoktor({titel:"Computer-Doktor",punkte:15,auftrag:"Der PC ist krank! Welches Werkzeug hilft?",
      szenen:[
        {bild:"🖱️",text:"Die Maus bewegt den Zeiger nicht mehr.",optionen:[["Schauen, ob das Kabel richtig steckt",true,"Genau! Oft ist nur ein Stecker locker."],["Die Maus kräftig schütteln",false,"Davon wird sie nicht wieder heil."],["Den PC vom Nachbarn nehmen",false,"Dann kann der Nachbar nicht mehr arbeiten."]]},
        {bild:"⏳",text:"Ein Programm hängt. Nichts geht mehr.",optionen:[["Kurz warten, dann schließen und neu öffnen",true,"Richtig. Geduld hilft – und Neustarten auch."],["Ganz oft klicken",false,"Das macht es noch langsamer!"],["Den Stecker ziehen",false,"Dann ist alles weg, was nicht gespeichert war."]]},
        {bild:"🖨️",text:"Der Drucker druckt nicht.",optionen:[["Schauen, ob er an ist und Papier drin ist",true,"Super! Erst das Einfache prüfen."],["20-mal auf „Drucken“ klicken",false,"Dann kommen später vielleicht 20 Blätter raus!"],["Den Drucker anschreien",false,"Drucker haben leider keine Ohren. 😄"]]},
        {bild:"🔇",text:"Aus dem Kopfhörer kommt kein Ton.",optionen:[["Das Lautstärke-Symbol 🔊 prüfen",true,"Genau. Oft ist der Ton nur stumm."],["Die Kopfhörer auseinanderbauen",false,"Dann sind sie wirklich kaputt."],["Lauter singen",false,"Netter Versuch. 😄"]]}],
      merke:"Computer-Profis gehen der Reihe nach vor: <b>Kabel? Strom? Einstellungen?</b> Erst dann Hilfe holen."}),
    pcSchicht({titel:"Deine Schicht am PC",punkte:15,auftrag:"Mach alles der Reihe nach!",
      merke:"Nie einfach den Stecker ziehen – immer <b>herunterfahren</b>. Und vorher <b>speichern</b>!"}),
    programmWahl({titel:"Welches Programm?",punkte:10,auftrag:"Wer will was? Klick die passende App!",
      apps:[["word","📝","Word","<p class='pw7-text'>Liebe Oma, …</p>"],["web","🌐","Firefox","<p class='pw7-text'>🔎 www.kika.de</p>"],["rechner","🧮","Rechner","<p class='pw7-gross'>12 × 7 = 84</p>"],["scratch","🐱","Scratch","<p class='pw7-gross'>🐱 ➡️ 🏁</p>"],["explorer","📁","Explorer","<p class='pw7-text'>📁 Bilder 📁 Schule</p>"],["paint","🎨","Paint","<p class='pw7-gross'>🖌️🌈</p>"]],
      runden:[["Ich will einen Brief schreiben.","word","👧"],["Ich will im Internet etwas nachschauen.","web","👦"],["Ich will schnell 12 mal 7 ausrechnen.","rechner","🧒"],["Ich will ein Spiel programmieren.","scratch","👦"],["Wo ist meine Datei? Ich will sie finden.","explorer","👧"],["Ich will ein Bild malen.","paint","🧒"]],
      merke:"Für jede Aufgabe gibt es die passende <b>Software</b>."}),
    fliessband({titel:"EVA beim Zocken",punkte:15,auftrag:"Auch die Spielkonsole arbeitet mit EVA. Drei Kisten!",leiste:"EVA-Band",
      toepfe:[["e","Eingabe","⬇️"],["v","Verarbeitung","⚙️"],["a","Ausgabe","⬆️"]],
      karten:[["Du drückst A auf dem Controller","🎮","e"],["Du sprichst ins Headset","🎧","e"],["Die Konsole berechnet den Sprung","⚙️","v"],["Die Konsole prüft, ob du gewonnen hast","⚙️","v"],["Die Figur springt auf dem Fernseher","📺","a"],["Der Controller vibriert","📳","a"]]}),
    upgrade({titel:"Upgrade-Werkstatt",punkte:15,auftrag:"Welches Teil macht den PC wieder fit?",
      szenen:[
        {bild:"🐌",text:"Mit vielen offenen Programmen wird der PC ganz langsam.",teil:"ram",fb:"Mehr Arbeitsspeicher! Dort liegt alles, was gerade läuft.",nein:{bild:"Der Bildschirm zeigt nur an – schneller wird nichts.",maus:"Die Maus ist nur ein Eingabegerät."}},
        {bild:"📸",text:"Auf dem Laptop ist kein Platz mehr für Fotos.",teil:"ssd",fb:"Eine größere Festplatte! Dort werden Dateien gespeichert.",nein:{netz:"Das Netzteil liefert nur Strom."}},
        {bild:"🎮",text:"Das Spiel ruckelt – die Bilder kommen zu langsam.",teil:"gpu",fb:"Eine bessere Grafikkarte! Sie berechnet die Bilder."},
        {bild:"📶",text:"Der PC findet kein Internet.",teil:"wlan",fb:"Den WLAN-Chip! Er verbindet mit dem Internet."}],
      merke:"Jedes Teil hat seine Aufgabe: <b>RAM</b> für Tempo, <b>Festplatte</b> für Platz, <b>Grafikkarte</b> für Bilder."}),
    signalWeg({titel:"Der Weg eines Klicks",punkte:10,auftrag:"Du klickst im Spiel auf „Springen“. Welchen Weg nimmt der Klick?",
      knoten:[["🖱️","Du drückst die Maustaste"],["〰️","Das Signal läuft durchs Kabel"],["🧠","Der Prozessor rechnet den Sprung"],["🎮","Die Grafikkarte macht das Bild"],["🖥️","Die Figur springt auf dem Bildschirm"]]}),
    blitzQuiz({titel:"Was bin ich?",punkte:15,auftrag:"Lies die Hinweise. Was bin ich?",
      fragen:[{hinweise:["Ich rechne Milliarden Schritte in einer Sekunde.","Man nennt mich das Gehirn.","Meine Abkürzung ist CPU."],richtig:"Prozessor",falsch:["Bildschirm","Netzteil"]},
        {hinweise:["Ohne mich siehst du nichts.","Ich bin ein Ausgabegerät.","Auf mir erscheinen Bilder und Text."],richtig:"Bildschirm",falsch:["Tastatur","Festplatte"]},
        {hinweise:["Ich behalte alles, auch ohne Strom.","Auf mir liegen deine Fotos.","Mein Name beginnt mit „Fest“."],richtig:"Festplatte",falsch:["Arbeitsspeicher","Drucker"]},
        {hinweise:["Ich habe über hundert Tasten.","Ich bin ein Eingabegerät.","Mit mir schreibst du Buchstaben."],richtig:"Tastatur",falsch:["Maus","Lautsprecher"]}],
      merke:"<b>CPU</b> heißt Central Processing Unit. Auf Deutsch: <b>Prozessor</b>."}),
    blitzQuiz({titel:"Merk-Check",punkte:15,auftrag:"Letzte Prüfung! Tipp die richtige Antwort.",
      fragen:[{frage:"Nach welchem Prinzip arbeitet jeder Computer?",richtig:"EVA",falsch:["ABC","USB"]},{frage:"Die Tastatur ist ein …",richtig:"Eingabegerät",falsch:["Ausgabegerät","Programm"]},
        {frage:"Der Bildschirm ist ein …",richtig:"Ausgabegerät",falsch:["Eingabegerät","Speicher"]},{frage:"Wer rechnet alles aus?",richtig:"Prozessor",falsch:["Netzteil","Maus"]},
        {frage:"Teile zum Anfassen heißen …",richtig:"Hardware",falsch:["Software","Internet"]},{frage:"Programme und Apps heißen …",richtig:"Software",falsch:["Hardware","Drucker"]},
        {frage:"Was behält alles, auch ohne Strom?",richtig:"Festplatte",falsch:["Arbeitsspeicher","Bildschirm"]}],
      merke:"Geschafft. Das ist das Wichtigste aus der Station."}),
  ],
});

/* ARCHIV seit 05.12.2026: alte Fassung von Station 2. Nicht mehr im Lernpfad; bleibt nur, damit alte Stände und Noten weiter richtig bewertet werden. */
/* Station 2 · Was steckt im Computer? – EVA-Prinzip, Hardware/Software, Speicher */
station({
  id:"computer",nr:2,archiv:true,ico:"🖥️",titel:"Was steckt im Computer?",kapitel:"fit",
  kurz:"Eingabe, Verarbeitung, Ausgabe – und was im Gehäuse arbeitet",
  klp:"Informatiksysteme: Aufbau und Funktionsweise (EVA-Prinzip), Hardware und Software unterscheiden, Speicher",
  schritte:[
    sortieren({titel:"Rein oder raus?",punkte:10,
      text:"Manche Geräte bringen Daten <b>in</b> den Computer, andere bringen Daten <b>heraus</b> zu dir. Sortiere!",
      toepfe:[["e","Eingabe – rein in den Computer","⬇️"],["a","Ausgabe – raus aus dem Computer","⬆️"]],
      karten:[["Tastatur","⌨️","e"],["Maus","🖱️","e"],["Mikrofon","🎤","e"],["Webcam","📷","e"],["Bildschirm","🖥️","a"],["Drucker","🖨️","a"],["Lautsprecher","🔊","a"],["Kopfhörer","🎧","a"]],
      merke:"<b>Eingabegeräte</b> bringen Daten IN den Computer. <b>Ausgabegeräte</b> bringen Daten RAUS zu dir."}),
    sortieren({titel:"Das EVA-Prinzip",punkte:15,
      text:"Jeder Computer arbeitet in drei Schritten: <b>E</b>ingabe → <b>V</b>erarbeitung → <b>A</b>usgabe. Sortiere die Karten von drei Geräten.",
      toepfe:[["e","Eingabe","⬇️"],["v","Verarbeitung","⚙️"],["a","Ausgabe","⬆️"]],
      karten:[["Du tippst 3 + 4 in den Taschenrechner","🧮","e"],["Der Taschenrechner rechnet","🧮","v"],["Auf dem Display steht 7","🧮","a"],
        ["Du drückst auf den Auslöser","📱","e"],["Das Handy macht das Foto heller","📱","v"],["Das Foto erscheint auf dem Bildschirm","📱","a"],
        ["Du fragst: Wie wird das Wetter?","🔈","e"],["Der Sprachassistent sucht die Antwort","🔈","v"],["Er sagt: Morgen scheint die Sonne","🔈","a"]],
      merke:"<b>EVA</b>: Eingabe → Verarbeitung → Ausgabe. So arbeitet jeder Computer – vom Taschenrechner bis zur Spielkonsole."}),
    reihenfolge({titel:"EVA beim Musikhören",punkte:10,text:"Du willst ein Lied auf dem Handy hören. Bring die Schritte in die richtige Reihenfolge.",
      schritte:["Du tippst auf ▶️ (Eingabe)","Das Handy lädt das Lied aus dem Internet","Das Handy macht aus den Daten Töne (Verarbeitung)","Du hörst das Lied im Kopfhörer (Ausgabe)"]}),
    evaKette({titel:"EVA-Kette bauen",punkte:15,
      text:"Bau für jedes Gerät die Kette aus <b>Eingabe</b>, Verarbeitung und Ausgabe.",
      runden:[
        {geraet:"Der Getränkeautomat in der Pausenhalle",kette:["Du drückst die Taste für Wasser","Der Automat prüft, ob das Geld reicht","Die Flasche fällt ins Fach"],extra:["Du trinkst die Flasche aus","Der Automat ist blau"]},
        {geraet:"Die Ampel mit Knopf",kette:["Du drückst den Knopf","Die Ampel zählt die Wartezeit","Das grüne Licht geht an"],extra:["Du gehst über die Straße","Ein Auto hupt"]},
        {geraet:"Das Handy mit Fingerabdruck",kette:["Du legst den Finger auf den Sensor","Das Handy vergleicht den Fingerabdruck","Der Startbildschirm erscheint"],extra:["Du steckst das Handy ein","Der Akku ist halb voll"]},
      ]}),
    maschine({titel:"Die geheime Maschine",punkte:15,
      text:"Diese Maschine arbeitet nach dem EVA-Prinzip: Du gibst eine Zahl ein, sie <b>verarbeitet</b> die Zahl und gibt ein Ergebnis aus. Finde heraus, was sie rechnet!",
      runden:[{f:x=>x+3,regel:"plus 3",falsch:["mal 3","plus 2"]},{f:x=>x*2,regel:"mal 2",falsch:["plus 2","plus 4"]},{f:x=>x*2+1,regel:"mal 2 und dann plus 1",falsch:["plus 3","mal 3"]}],
      merke:"Die <b>Verarbeitung</b> sieht man nicht. Man sieht nur, was hineingeht und was herauskommt."}),
    maschine({titel:"Die Wort-Maschine",punkte:15,wort:true,
      text:"Diese Maschine verarbeitet Wörter. Gib ein Wort ein und schau, was herauskommt. Finde heraus, was sie macht.",
      runden:[{f:w=>w.length,regel:"zählt die Buchstaben",falsch:["zählt die Wörter","macht alles groß"]},{f:w=>w.toUpperCase(),regel:"macht alle Buchstaben groß",falsch:["zählt die Buchstaben","dreht das Wort um"]},{f:w=>[...w].reverse().join(""),regel:"dreht das Wort um",falsch:["mischt die Buchstaben","löscht den ersten Buchstaben"]}]}),
    paare({titel:"Ein Blick ins Gehäuse",punkte:15,text:"Im Computer arbeiten viele Teile zusammen – wie ein Team. Wer macht was?",
      paare:[["🧠 Prozessor (CPU)","rechnet alles aus – das Gehirn"],["⚡ Arbeitsspeicher (RAM)","merkt sich kurz, was gerade läuft"],["💾 Festplatte (SSD)","speichert Dateien für immer"],["🔌 Netzteil","versorgt alles mit Strom"],["🎮 Grafikkarte","berechnet die Bilder für den Bildschirm"],["📶 WLAN-Chip","verbindet mit dem Internet"]],
      merke:"Der <b>Prozessor</b> ist das Gehirn: Er schafft Milliarden Rechenschritte pro Sekunde."}),
    sortieren({titel:"Anfassen oder nicht?",punkte:10,
      text:"<b>Hardware</b> sind die Teile, die man anfassen kann. <b>Software</b> sind Programme und Apps. Sortiere!",
      toepfe:[["h","Hardware – zum Anfassen","🔧"],["s","Software – Programme","💿"]],
      karten:[["Maus","🖱️","h"],["Firefox (Browser)","🌐","s"],["Minecraft","🎮","s"],["Prozessor","🧠","h"],["Windows","🪟","s"],["Drucker","🖨️","h"],["Word","📝","s"],["USB-Stick","🔌","h"]],
      merke:"Ohne Software ist Hardware nur ein teurer Kasten. Ohne Hardware läuft keine Software. Beide brauchen sich."}),
    stromProbe({titel:"Der Stecker-Test",punkte:20,
      text:"Was passiert mit deinem Wort, wenn der Strom weg ist? Probier es aus.",
      missionen:[
        {auftrag:"Schreib ein Wort. Zieh dann den Stecker, <b>ohne</b> zu speichern.",test:(a,v)=>a==="aus"&&v.ram&&v.platte!==v.ram,
          fast:(a,v)=>a==="sp"?"Du hast gespeichert. Schreib ein anderes Wort und zieh den Stecker ohne Speichern.":a==="aus"?"Schalte wieder ein und schreib zuerst ein Wort.":"",
          ok:"Der Strom ist weg.",frage:"Wo ist dein Wort jetzt?",richtig:"Weg. Es war nur im Arbeitsspeicher.",falsch:["Auf der Festplatte","Im Bildschirm versteckt"]},
        {auftrag:"Schalte wieder ein. Schreib ein Wort und speichere es. Zieh dann den Stecker.",test:(a,v)=>a==="aus"&&v.ram&&v.platte===v.ram,
          fast:(a,v)=>a==="aus"?"Das Wort war nicht gespeichert. Schalte ein und versuch es noch einmal.":"",ok:"Der Strom ist weg, aber auf der Festplatte steht dein Wort."},
        {auftrag:"Schalte wieder ein und öffne deine Datei.",test:(a,v)=>a==="auf"&&!!v.platte,ok:"Dein Wort ist wieder da.",
          frage:"Warum ist das Wort noch da?",richtig:"Die Festplatte behält alles, auch ohne Strom.",falsch:["Der Arbeitsspeicher hat es behalten","Der Bildschirm hat es sich gemerkt"]},
      ],
      merke:"Der <b>Arbeitsspeicher</b> vergisst alles, wenn der Strom weg ist."}),
    sortieren({titel:"Was bleibt nach dem Ausschalten?",punkte:10,
      text:"Der <b>Arbeitsspeicher</b> vergisst alles, wenn der Strom weg ist. Die <b>Festplatte</b> behält alles. Was ist nach dem Ausschalten noch da?",
      toepfe:[["weg","Weg! (war nur im Arbeitsspeicher)","💨"],["da","Noch da (auf der Festplatte)","💾"]],
      karten:[["Ein Text, den du nicht gespeichert hast","📝","weg"],["Ein gespeichertes Foto","🖼️","da"],["Das Spiel-Level, das du gerade spielst, ohne zu speichern","🎮","weg"],["Ein heruntergeladenes Lied","🎵","da"],["Deine gespeicherte Hausaufgabe","📄","da"],["Eine Zahl im Taschenrechner-Programm","🧮","weg"]],
      merke:"<b>Wer nicht speichert, verliert.</b> Drück zwischendurch <b>Strg + S</b>."}),
    auswaehlen({titel:"Computer überall",punkte:15,
      text:"Ein Computer hat Eingabe, Verarbeitung und Ausgabe. Welche Dinge haben einen Computer eingebaut? Tippe alle an.",
      karten:[["📱 Handy",true],["⌚ Smartwatch",true],["🚗 modernes Auto",true,"hat sogar viele kleine Computer"],["🎮 Spielkonsole",true],["🏧 Geldautomat",true],["📺 Smart-TV",true],["🪑 Stuhl",false],["✏️ Bleistift",false],["🧺 Wäschekorb",false],["📚 Buch",false]],
      merke:"Computer stecken fast überall – oft ganz klein und versteckt. Man nennt sie dann <b>eingebettete Systeme</b>."}),
    auswaehlen({titel:"Rein und raus zugleich",punkte:10,text:"Manche Geräte können <b>beides</b>: Daten hineinbringen und herausgeben. Welche? Tippe sie an.",
      karten:[["👆 Touchscreen",true,"spürt den Finger und zeigt Bilder"],["🎧 Headset mit Mikrofon",true],["🎮 Controller, der vibriert",true],["🥽 VR-Brille mit Bewegungs-Sensor",true],["🖱️ Maus",false],["🖨️ Drucker",false],["⌨️ Tastatur",false],["🔊 Lautsprecher",false]],
      merke:"Geräte wie der <b>Touchscreen</b> sind Eingabe- und Ausgabegerät in einem."}),
    entscheidung({titel:"Computer-Doktor",punkte:15,text:"Am PC klappt etwas nicht. Was machst du als Computer-Profi?",
      szenen:[
        {bild:"🖱️",text:"Deine Maus bewegt den Zeiger nicht mehr.",optionen:[["Nachschauen, ob das Kabel richtig steckt",true,"Genau! Oft ist nur ein Stecker locker."],["Die Maus kräftig schütteln",false,"Davon wird sie nicht wieder heil."],["Einfach den PC vom Nachbarn benutzen",false,"Dann kann der Nachbar nicht mehr arbeiten."]]},
        {bild:"⏳",text:"Ein Programm reagiert nicht mehr. Alles hängt.",optionen:[["Kurz warten, dann das Programm schließen und neu öffnen",true,"Richtig. Geduld hilft – und Neustarten auch."],["Ganz oft hintereinander klicken",false,"Das macht es noch langsamer!"],["Den Stecker ziehen",false,"Dann ist alles weg, was nicht gespeichert war."]]},
        {bild:"🖨️",text:"Der Drucker druckt nicht.",optionen:[["Schauen, ob er an ist und Papier drin ist",true,"Super! Erst das Einfache prüfen."],["20-mal auf „Drucken“ klicken",false,"Dann kommen später vielleicht 20 Blätter raus!"],["Den Drucker anschreien",false,"Drucker haben leider keine Ohren. 😄"]]},
        {bild:"🔇",text:"Aus dem Kopfhörer kommt kein Ton.",optionen:[["Unten rechts das Lautstärke-Symbol 🔊 prüfen",true,"Genau. Oft ist der Ton nur leise oder stumm."],["Die Kopfhörer auseinanderbauen",false,"Dann sind sie wirklich kaputt."],["Lauter singen",false,"Netter Versuch. 😄"]]},
      ],merke:"Computer-Profis gehen der Reihe nach vor: <b>Kabel? Strom? Einstellungen?</b> Erst dann Hilfe holen."}),
    reihenfolge({titel:"Richtig starten und beenden",punkte:10,text:"So gehst du mit dem Schul-PC um. Bring die Schritte in die richtige Reihenfolge.",
      schritte:["PC einschalten","Warten, bis Windows fertig geladen ist","Programm öffnen und arbeiten","Arbeit speichern","Programm schließen","PC herunterfahren"],
      merke:"Nie einfach den Stecker ziehen – immer <b>herunterfahren</b>. Sonst können Daten kaputtgehen."}),
    paare({titel:"Welches Programm nimmst du?",punkte:10,text:"Für jede Aufgabe gibt es die passende Software. Verbinde.",
      paare:[["📝 Word","einen Text schreiben"],["🌐 Firefox","im Internet surfen"],["🧮 Taschenrechner","schnell etwas ausrechnen"],["🐱 Scratch","ein Spiel programmieren"],["📁 Explorer","Dateien und Ordner finden"],["🎨 Paint","ein Bild malen"]]}),
    sortieren({titel:"EVA beim Zocken",punkte:15,text:"Auch eine Spielkonsole arbeitet nach dem EVA-Prinzip. Sortiere!",
      toepfe:[["e","Eingabe","⬇️"],["v","Verarbeitung","⚙️"],["a","Ausgabe","⬆️"]],
      karten:[["Du drückst A auf dem Controller","🎮","e"],["Du sprichst ins Headset","🎧","e"],["Die Konsole berechnet, wie hoch die Figur springt","⚙️","v"],["Die Konsole prüft, ob du das Level geschafft hast","⚙️","v"],["Die Figur springt auf dem Fernseher","📺","a"],["Der Controller vibriert","📳","a"]]}),
    entscheidung({titel:"Welches Teil hilft?",punkte:15,text:"Ein Computer hat ein Problem. Welches Teil müsste man verbessern?",
      szenen:[
        {bild:"🐌",text:"Wenn viele Programme gleichzeitig offen sind, wird der PC ganz langsam.",optionen:[["Mehr Arbeitsspeicher (RAM)",true,"Richtig. Im Arbeitsspeicher liegt alles, was gerade läuft."],["Ein größerer Bildschirm",false,"Der Bildschirm zeigt nur an. Schneller wird nichts."],["Eine neue Maus",false,"Die Maus ist nur ein Eingabegerät."]]},
        {bild:"📸",text:"Auf dem Laptop ist kein Platz mehr für neue Fotos.",optionen:[["Eine größere Festplatte",true,"Genau. Auf der Festplatte werden Dateien dauerhaft gespeichert."],["Ein stärkeres Netzteil",false,"Das Netzteil liefert nur Strom."],["Mehr Lautsprecher",false,"Die machen nur Töne."]]},
        {bild:"🎮",text:"Ein Spiel ruckelt, weil die Bilder zu langsam berechnet werden.",optionen:[["Eine bessere Grafikkarte",true,"Richtig. Die Grafikkarte berechnet die Bilder."],["Eine neue Tastatur",false,"Die Tastatur hat damit nichts zu tun."],["Ein USB-Stick",false,"Der speichert nur Dateien."]]},
        {bild:"📶",text:"Der Computer findet kein WLAN.",optionen:[["Den WLAN-Chip prüfen",true,"Genau. Er verbindet den PC mit dem Internet."],["Den Drucker ausschalten",false,"Der Drucker ist nicht schuld."],["Die Festplatte leeren",false,"Das hilft beim Internet nicht."]]},
      ]}),
    reihenfolge({titel:"Der Weg eines Klicks",punkte:10,text:"Du klickst im Spiel auf „Springen“. Welchen Weg nimmt dein Klick durch den Computer?",
      schritte:["Du drückst die Maustaste","Das Signal läuft durch das Kabel","Der Prozessor rechnet den Sprung aus","Die Grafikkarte berechnet das neue Bild","Der Bildschirm zeigt die Figur in der Luft"]}),
    raetsel({titel:"Was bin ich?",punkte:15,text:"Vier Teile vom Computer stellen sich vor. Wer ist gemeint? Tippe das Wort an oder schreib es. Du darfst dir mehr Hinweise holen.",
      runden:[
        {hinweise:["Ich rechne Milliarden Schritte in einer Sekunde.","Man nennt mich das Gehirn des Computers.","Meine Abkürzung hat drei Buchstaben und beginnt mit C."],antwort:["Prozessor","CPU"]},
        {hinweise:["Ohne mich siehst du nichts.","Ich bin ein Ausgabegerät.","Auf mir erscheinen Bilder und Text."],antwort:["Bildschirm","Monitor","Display"]},
        {hinweise:["Ich behalte alles, auch ohne Strom.","Auf mir liegen deine Fotos und Spiele.","Mein Name beginnt mit „Fest“."],antwort:["Festplatte","SSD"]},
        {hinweise:["Ich habe über hundert Tasten.","Ich bin ein Eingabegerät.","Mit mir schreibst du Buchstaben."],antwort:["Tastatur"]},
      ],wahl:["Drucker","Lautsprecher","Maus"]}),
    eingabe({titel:"Das Gehirn des Computers",punkte:10,text:"Wie heißt das Teil, das im Computer alles ausrechnet? Schreib die Abkürzung mit <b>3 Buchstaben</b>.",
      antwort:["CPU"],platz:"Abkürzung",merke:"<b>CPU</b> heißt Central Processing Unit. Auf Deutsch: <b>Prozessor</b>."}),
    luecken({titel:"Merk-Check",punkte:15,
      saetze:["Jeder Computer arbeitet nach dem {EVA}-Prinzip.","Die Tastatur ist ein {Eingabegerät}.","Der Bildschirm ist ein {Ausgabegerät}.","Der {Prozessor} rechnet alles aus.","Teile zum Anfassen heißen {Hardware}.","Programme und Apps heißen {Software}.","Die {Festplatte} behält alles, auch ohne Strom."],
      extra:["Drucker","Internet"],
      merke:"Geschafft. Diese sieben Sätze sind das Wichtigste aus der Station."}),
  ],
});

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

