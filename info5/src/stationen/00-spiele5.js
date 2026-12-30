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
