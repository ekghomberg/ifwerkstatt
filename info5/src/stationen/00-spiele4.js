/* ---------- Passwort-Spiele auf dem Laptop (Station 5, seit 03.12.2026) ----------
   Gleiche Regeln wie die anderen Laptop-Spiele: Auftrag oben, wenig Text, sofort sichtbare Folge, Merksatz erst nach dem Lösen.
   Spielarten: hackerRoboter, daumenCheck, knackSortieren, kontoLabor, satzMaschine, satzTippen, hackerDetektiv,
   handyChat, wimmelZimmer, schluesselBund, passwortAendern. Eingetippte Passwörter werden nie gespeichert. */
/* Passwort als bunte Kästchen: klein = blau, GROSS = lila, Zahl = gelb, Zeichen = rosa. So sehen Kinder „gemischt“ und „lang“, ohne Text zu lesen. */
const pwArt=c=>/[a-zäöüß]/.test(c)?"k":/[A-ZÄÖÜ]/.test(c)?"g":/\d/.test(c)?"z":"s";
const pwKaestchen=(pw,min=0)=>{const n=Math.max(min,pw.length);return`<div class="pw-kae">${Array.from({length:n},(_,i)=>i<pw.length?`<i class="${pwArt(pw[i])}"></i>`:"<i></i>").join("")}</div>`};
const pwStufe=sek=>sek<1?0:sek<86400?1:sek<3.15e10?2:3;   // sofort · Stunden · Jahre · über 1000 Jahre
const PW_STUFEN=[["⚡","Sofort"],["⏰","Stunden"],["📅","Jahre"],["🦕","Ewig – über 1000 Jahre"]];
const PW_ROBO=["😎","🙂","🤔","😰","😵"];   // Laune des Hacker-Roboters: je stärker das Passwort, desto verzweifelter
const pwRobo=(sek,leer)=>leer?"🤖":PW_ROBO[sek<1?0:sek<86400?1:sek<3.15e7?2:sek<3.15e10?3:4];
const pwInput=(id,ph="Passwort")=>`<input id="${id}" class="pw-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}">`;

/* ===== 1. Hacker-Roboter: erst PIN (sofort geknackt), dann langes Passwort (Roboter gibt auf) ===== */
function hackerRoboter({titel,punkte=10,merke,auftrag,art="Hacker"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;let lauf=0;
  const zeichne=()=>{
    const links=d.ph===0?`<div class="hr-handy"><div class="hr-schloss">🔒</div><div class="hr-pin" id="hrp">${"<i></i>".repeat(4)}</div>
        <div class="hr-tasten">${[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(z=>z===""?"<span></span>":`<button data-z="${z}">${z}</button>`).join("")}</div></div>`
      :d.ph===1?`${lpFenster("Anmelden","🔑",`${pwInput("hri","Passwort ausdenken")}<div id="hrk">${pwKaestchen("",12)}</div><button class="btn hr-los" id="hrlos" disabled>🤖 Hacker los!</button>`,{cls:"auf hr-fenster",farbe:"#7a5af5"})}`
      :`<div class="os-alles">Der Roboter gibt auf! 😵</div>`;
    el.innerHTML=laptop(`<div class="kb-feld hr">${links}
      <div class="hr-robo"><div class="hr-blase" id="hrb">${d.ph===0?"Tipp eine PIN. Ich knacke sie! 😎":d.ph===1?"Füll alle 12 Kästchen! 😏":"Zu lang für mich … 💤"}</div><div class="hr-figur" id="hrf">${d.ph===2?"😵":"🤖"}</div><div class="hr-zahl" id="hrz"></div></div></div>`,{leiste:"Hacker-Roboter",fort:[d.ph,2]});
    const fx=lpFx(el),b=el.querySelector("#hrb"),f=el.querySelector("#hrf"),z=el.querySelector("#hrz");
    if(d.ph===0){let pin="";const zeige=()=>el.querySelectorAll("#hrp i").forEach((x,i)=>x.classList.toggle("voll",i<pin.length));
      el.querySelectorAll(".hr-tasten button").forEach(t=>t.onclick=()=>{if(lauf)return;const v=t.dataset.z;if(v==="⌫")pin=pin.slice(0,-1);else if(pin.length<4)pin+=v;zeige();
        if(pin.length===4){const ziel=+pin;let i=0;b.textContent="Ich probiere alles durch …";f.classList.add("rechnet");
          lauf=setInterval(()=>{i=Math.min(ziel,i+Math.max(37,Math.ceil(ziel/40)));z.textContent=String(i).padStart(4,"0");
            if(i>=ziel){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");f.textContent="🤖";z.classList.add("rot");el.querySelector(".hr-schloss").textContent="🔓";el.querySelector(".hr-handy").classList.add("offen");
              b.innerHTML="Geknackt! In <b>0,001 Sekunden</b>.";fx.banner("Geknackt! 🔓");d.ph=1;ctx.speichern();setTimeout(()=>{if(d.ph===1)zeichne()},2600)}},28)}})}
    else if(d.ph===1){const inp=el.querySelector("#hri"),btn=el.querySelector("#hrlos");inp.focus();
      inp.oninput=()=>{const v=inp.value;el.querySelector("#hrk").innerHTML=pwKaestchen(v,12);const war=btn.disabled;btn.disabled=v.length<12;if(war&&!btn.disabled)fx.hopp(btn)};inp.oninput();
      inp.onkeydown=e=>{if(e.key==="Enter"&&!btn.disabled)btn.click()};
      btn.onclick=()=>{const pw=inp.value,[sek,t]=knackzeit(pw);inp.disabled=true;btn.disabled=true;f.classList.add("rechnet");b.textContent="Ich probiere alles durch …";
        const zeichen="abcdefghijkABCDEFGH0123456789!#?&";let n=0;
        lauf=setInterval(()=>{z.textContent=Array.from({length:Math.min(pw.length,10)},()=>zeichen[Math.floor(Math.random()*zeichen.length)]).join("");
          if(++n>55){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");
            if(sek<3.15e7){f.textContent="🤖";b.innerHTML=`Geknackt in <b>${t}</b>! Mach es bunter: GROSS, Zahl, Zeichen!`;inp.disabled=false;inp.value="";inp.oninput();inp.focus();z.textContent="";agentSag("Bunte Kästchen = stark!","oops")}
            else{f.textContent="😵";f.classList.add("aufgabe");z.textContent="💤";b.innerHTML=`Das dauert <b>${t}</b>! Ich gebe auf …`;fx.banner("Sicher! 🛡️");d.ph=2;ctx.speichern();ctx.geschafft(punkte)}}},45)}}};
  ctx.beimVerlassen(()=>clearInterval(lauf));
  zeichne();
  ctx.fertig=()=>!!(d.ph>=2);ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,"Lass zuerst den Hacker-Roboter arbeiten.");return false};
  ctx.loesung=()=>{d.ph=2;zeichne()};
}}}

/* ===== 2. Wisch-Stapel (für Daumen-Check und Echt-oder-Fake): Karte ziehen ODER Knopf klicken ODER Pfeiltasten.
   Die nächste Karte liegt schon darunter und rückt weich nach vorne. ===== */
function wischSpiel(o){const {titel,punkte=10,merke,auftrag,art}=o;return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const karten=weniger(o.karten),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let warte=false;
  const fertig=()=>d.i>=karten.length;
  const karte=(i,cls)=>i<karten.length?`<div class="dc-karte ${o.kls||""} ${cls}" data-i="${i}">${o.html(karten[i])}<div class="dc-grund"></div></div>`:"";
  el.innerHTML=laptop(`<div class="kb-feld dc"><div class="dc-reihe">
    <button class="dc-knopf schwach atmet" data-w="0"><span>${o.links[0]}</span>${o.links[1]}</button>
    <div class="dc-stapel ${o.stapelCls||""}">${karte(d.i+1,"hinten")}${karte(d.i,"vorn")}</div>
    <button class="dc-knopf stark atmet" data-w="1"><span>${o.rechts[0]}</span>${o.rechts[1]}</button></div>
    <div class="dc-tipp">👆 Karte zur Seite ziehen – oder Knopf drücken</div></div>`,{leiste:o.leiste,fort:[Math.min(d.i,karten.length),karten.length]});
  if(fertig()){tfFertig(el,o.fertigText);return}
  const fx=lpFx(el),stapel=el.querySelector(".dc-stapel"),kn=[...el.querySelectorAll(".dc-knopf")];
  const vorn=()=>stapel.querySelector(".dc-karte.vorn");
  const wahl=w=>{if(warte||fertig())return;const k=karten[d.i],c=vorn(),ok=(w===1)===o.istRechts(k);c.querySelector(".dc-grund").innerHTML=o.grund(k)||"";
    el.querySelector(".dc-tipp")?.classList.add("weg");
    if(ok){warte=true;c.style.transition="transform .5s cubic-bezier(.45,0,.55,1),opacity .5s";c.style.transform=`translateX(${w?170:-170}%) rotate(${w?22:-22}deg)`;c.style.opacity="0";
      fx.popAn(kn[w],o.okText(w),w?"#0f7a5f":"#c23b2e",0,-50);fx.hopp(kn[w]);d.i++;ctx.speichern();
      const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.i,karten.length);
      const h=stapel.querySelector(".dc-karte.hinten");if(h){h.classList.remove("hinten");h.classList.add("vorn")}
      setTimeout(()=>{c.remove();if(d.i+1<karten.length)stapel.insertAdjacentHTML("afterbegin",karte(d.i+1,"hinten neu"));
        warte=false;binde();if(fertig()){tfFertig(el,o.fertigText);ctx.geschafft(punkte)}},480)}
    else{ctx.fehler();c.style.transition="transform .35s cubic-bezier(.2,1.4,.5,1)";c.style.transform="";setTimeout(()=>fx.wackel(c),300);
      kn[w].classList.add("nein");setTimeout(()=>kn[w].classList.remove("nein"),500);agentSag(o.fehlText(k),"oops")}};
  const binde=()=>{const c=vorn();if(!c)return;let x0=null,dx=0;
    c.onpointerdown=e=>{if(warte)return;x0=e.clientX;dx=0;c.setPointerCapture(e.pointerId);c.style.transition="none";c.classList.add("zieht")};
    c.onpointermove=e=>{if(x0==null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/16}deg)`;kn[0].classList.toggle("hell",dx<-50);kn[1].classList.toggle("hell",dx>50)};
    c.onpointerup=c.onpointercancel=()=>{if(x0==null)return;x0=null;c.classList.remove("zieht");kn.forEach(b=>b.classList.remove("hell"));
      if(Math.abs(dx)>80)wahl(dx>0?1:0);else{c.style.transition="transform .35s cubic-bezier(.2,1.4,.5,1)";c.style.transform=""}}};
  binde();kn.forEach(b=>b.onclick=()=>wahl(+b.dataset.w));
  const t=e=>{if(e.key==="ArrowLeft")wahl(0);if(e.key==="ArrowRight")wahl(1)};document.addEventListener("keydown",t);ctx.beimVerlassen(()=>document.removeEventListener("keydown",t));
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Sortier zuerst alle Karten.");return false};
  ctx.loesung=()=>{d.i=karten.length;ctx.speichern()};
}}}
const daumenCheck=({titel,punkte=10,merke,auftrag,karten,art="Passwort"})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste:"Daumen-Check",fertigText:"Alle geprüft! 🔍",
  links:["👎","schwach"],rechts:["👍","stark"],html:k=>`<small>Passwort</small><b>${esc(k[0])}</b>`,istRechts:k=>k[1],grund:k=>k[2],
  okText:w=>w?"Stark! 💪":"Erkannt! 🔓",fehlText:k=>k[1]?"Das ist stark – schau, wie lang!":"Das knackt der Hacker sofort!"});

/* ===== 3. Knack-Zeit: Passwörter in die richtige Sanduhr ziehen (oder antippen, dann Sanduhr antippen) ===== */
/* Weiches Umsortieren: Positionen merken, ändern, dann von alt nach neu gleiten (FLIP) */
function lpFlip(els,aendern){const vor=new Map(els.map(e=>[e,e.getBoundingClientRect()]));aendern();
  els.forEach(e=>{if(!e.isConnected)return;const a=vor.get(e),b=e.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
    if(dx||dy)e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:380,easing:"cubic-bezier(.2,.9,.3,1)"})})}
function knackSortieren({titel,punkte=10,merke,auftrag,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const st=pw=>pwStufe(knackzeit(pw)[0]),FARBE=["#ff6b5e","#ffb347","#4a8fe6","#19b48f"];
  const chip=k=>`<i class="ks-in"><b>${esc(k)}</b><small>${knackzeit(k)[1]}</small></i>`;
  el.innerHTML=laptop(`<div class="kb-feld ks"><div class="ks-stapel">${karten.filter(k=>!d.ok.includes(k)).map(k=>`<button class="ks-pw" data-k="${esc(k)}"><span>🔑</span>${esc(k)}</button>`).join("")}</div>
    <div class="ks-zonen">${PW_STUFEN.map(([i,t],s)=>`<div class="ks-zone" data-s="${s}" style="--z:${FARBE[s]}"><div class="ks-kopf"><b>${i}</b><span>${t}</span></div><div class="ks-drin">${d.ok.filter(k=>st(k)===s).map(chip).join("")}</div></div>`).join("")}</div></div>`,
    {leiste:"Knack-Zeit",fort:[d.ok.length,karten.length]});
  const fx=lpFx(el),zonen=[...el.querySelectorAll(".ks-zone")],stapel=el.querySelector(".ks-stapel");let gewaehlt=null;
  const fertig=()=>{if(d.ok.length>=karten.length){tfFertig(el,"Richtig sortiert! ⏳");return true}return false};
  if(fertig())return;
  const rein=(b,t)=>{const k=b.dataset.k;
    if(+t.dataset.s!==st(k)){ctx.fehler();fx.nein(t,+t.dataset.s<st(k)?"Länger!":"Schneller!");return false}
    d.ok.push(k);ctx.speichern();const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,karten.length);
    const ziel=t.querySelector(".ks-drin");ziel.insertAdjacentHTML("beforeend",chip(k));const neu=ziel.lastElementChild;neu.style.visibility="hidden";
    const a=b.getBoundingClientRect(),z=neu.getBoundingClientRect(),S=fx.schirm.getBoundingClientRect();
    const flug=document.createElement("div");flug.className="ks-flug";flug.textContent=k;flug.style.cssText=`left:${a.left-S.left}px;top:${a.top-S.top}px;width:${a.width}px;height:${a.height}px`;fx.schirm.append(flug);
    const rest=[...stapel.querySelectorAll(".ks-pw")].filter(x=>x!==b);lpFlip(rest,()=>b.remove());
    flug.animate([{transform:"none"},{transform:`translate(${z.left-a.left}px,${z.top-a.top}px) scale(${z.width/a.width},${z.height/a.height})`}],{duration:420,easing:"cubic-bezier(.3,.9,.3,1)",fill:"forwards"}).onfinish=()=>{flug.remove();neu.style.visibility="";neu.classList.add("plopp")};
    fx.jubel(t.querySelector(".ks-kopf"),knackzeit(k)[1]);fx.hopp(t);
    if(d.ok.length>=karten.length){setTimeout(fertig,700);ctx.geschafft(punkte)}
    return"halten"};
  el.querySelectorAll(".ks-pw").forEach(b=>lpZiehbar(b,{ziele:()=>zonen,beimLoslassen:t=>rein(b,t),
    beiKlick:()=>{el.querySelectorAll(".ks-pw.gewaehlt").forEach(x=>x.classList.remove("gewaehlt"));gewaehlt=b;b.classList.add("gewaehlt");zonen.forEach(z=>z.classList.add("waehlbar"))}}));
  zonen.forEach(z=>z.addEventListener("click",()=>{if(!gewaehlt)return;const b=gewaehlt;gewaehlt=null;b.classList.remove("gewaehlt");zonen.forEach(x=>x.classList.remove("waehlbar"));rein(b,z)}));
  ctx.fertig=()=>!!(d.ok.length>=karten.length);ctx.pruefer=()=>{if(d.ok.length>=karten.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh jedes Passwort in eine Sanduhr.");return false};
  ctx.loesung=()=>{d.ok=[...karten];ctx.speichern()};
}}}

/* ===== 4. Konto-Labor: Konto anlegen, Regeln haken sich ab, Hacker-Gesicht reagiert ===== */
function kontoLabor({titel,punkte=15,merke,auftrag,app=["PixelPlay","🎮","#7a5af5"],tipp="",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});
  el.innerHTML=laptop(`<div class="kb-feld kl">${lpFenster("Neues Konto – "+app[0],app[1],`
      <label class="pw-lab">Passwort${tipp?` <em>${tipp}</em>`:""}</label>${pwInput("kli","Passwort ausdenken")}
      <div id="klk">${pwKaestchen("",10)}</div><div class="kl-balken"><i id="klb"></i></div>
      <button class="btn" id="klok" disabled>Konto erstellen</button>`,{cls:"auf kl-fenster",farbe:app[2]})}
    <div class="kl-seite"><div class="kl-robo"><span class="kl-figur">🤖<i id="klr"></i></span><small id="klz">Hacker wartet …</small></div>
      <ul class="kl-regeln">${PW_REGELN.map(([r],i)=>`<li data-i="${i}" class="${["","g","k","z","s",""][i]}"><i></i>${r}</li>`).join("")}</ul></div></div>`,{leiste:app[0]});
  const inp=el.querySelector("#kli"),btn=el.querySelector("#klok"),fx=lpFx(el);let vorher=[];
  const pruef=()=>{const p=inp.value,ok=PW_REGELN.map(([,f])=>f(p)),n=ok.filter(Boolean).length,[sek,t]=knackzeit(p);el.querySelector("#klk").innerHTML=pwKaestchen(d.ok?"":p,10);
    el.querySelectorAll(".kl-regeln li").forEach((li,i)=>{li.classList.toggle("ok",ok[i]&&!!p);if(ok[i]&&p&&!vorher[i])fx.hopp(li)});vorher=ok.map(x=>x&&!!p);
    const b=el.querySelector("#klb");b.style.width=(p?Math.max(8,n/6*100):0)+"%";b.style.background=n>=6?"#19b48f":n>=4?"#f5c518":"#ff6b5e";
    el.querySelector("#klr").textContent=p?pwRobo(sek,false):"";el.querySelector("#klz").innerHTML=p?`Knacken dauert: <b>${t}</b>`:"Hacker wartet …";
    btn.disabled=n<6;return n>=6};
  inp.oninput=pruef;pruef();
  if(d.ok){inp.value="●●●●●●●●●●●●";inp.disabled=true;btn.disabled=true;btn.textContent="Konto erstellt ✓"}
  btn.onclick=()=>{if(!pruef())return;d.ok=true;ctx.speichern();inp.disabled=true;btn.textContent="Konto erstellt ✓";btn.disabled=true;fx.banner("Konto sicher! 🛡️");ctx.geschafft(punkte)};
  ctx.pruefer=()=>{if(d.ok||pruef()){d.ok=true;ctx.speichern();ctx.geschafft(punkte);return true}meldung(el,false,"Dein Passwort schafft noch nicht alle Regeln.");return false};
  ctx.loesung=()=>{inp.value="Mein!Hund7Bello";pruef()};
}}}

/* ===== 5. Satz-Trick-Maschine: Wörter antippen → erster Buchstabe fliegt ins Passwort ===== */
const pwStuecke=s=>s.match(/[\p{L}]+|\d+|[^\s\p{L}\d]/gu);
const pwAusSatz=s=>pwStuecke(s).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?w:w[0]).join("");
function satzMaschine({titel,punkte=10,merke,auftrag,saetze:SAETZE_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const saetze=weniger(SAETZE_,.5,1);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;d.p=d.p||0;
  const fertig=()=>d.s>=saetze.length;
  const zeichne=()=>{const st=fertig()?[]:pwStuecke(saetze[d.s]),pw=fertig()?"":pwAusSatz(saetze[d.s]);
    el.innerHTML=laptop(`<div class="kb-feld sm5">${fertig()?"":`<div class="sm5-satz">${st.map((w,i)=>`<button class="sm5-w${i<d.p?" weg":""}" data-i="${i}">${/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`}</button>`).join("")}</div>
      <div class="sm5-pfeil">⬇</div>
      <div class="sm5-pw"><span class="sm5-lab">🔑 Passwort</span>${[...pw].map((c,i)=>`<i class="${i<d.p?"ok":""}">${i<d.p?esc(c):""}</i>`).join("")}</div>`}</div>`,{leiste:"Satz-Trick-Maschine",fort:[d.s,saetze.length]});
    if(fertig()){tfFertig(el,"Satz-Trick kann ich! 🧠");return}
    const fx=lpFx(el);
    el.querySelectorAll(".sm5-w").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i<d.p)return;
      if(i!==d.p){fx.nein(b,"Der Reihe nach!");return}
      const fl=document.createElement("b");fl.className="sm5-flug";fl.textContent=pw[i];const a=fx.rel(b.querySelector("b")),slot=el.querySelectorAll(".sm5-pw i")[i],z=fx.rel(slot);
      fl.style.left=a.x+"px";fl.style.top=a.y+"px";fx.schirm.append(fl);requestAnimationFrame(()=>{fl.style.transform=`translate(${z.x-a.x}px,${z.y-a.y}px) scale(1.2)`});
      b.classList.add("weg");d.p++;ctx.speichern();
      setTimeout(()=>{fl.remove();slot.textContent=pw[i];slot.classList.add("ok");
        if(d.p>=pw.length){fx.banner(pw);setTimeout(()=>{d.s++;d.p=0;ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)},1500)}},420)})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe die Wörter der Reihe nach an.");return false};
  ctx.loesung=()=>{d.s=saetze.length;zeichne()};
}}}

/* ===== 6. Satz-Trick tippen: Satz auf dem Zettel → im Anmelde-Fenster als Passwort eintippen ===== */
function satzTippen({titel,punkte=10,merke,auftrag,satz,hilfe:HILFE_=false,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const hilfe=HILFE_||leicht();
  const d=ctx.daten.lp||(ctx.daten.lp={}),pw=pwAusSatz(satz);
  const zettel=hilfe?pwStuecke(satz).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`).join(" ").replace(/ (<b>[^\p{L}\d]<\/b>)/gu,"$1"):esc(satz);
  el.innerHTML=laptop(`<div class="kb-feld st5"><div class="st5-zettel">${zettel}</div>
    ${lpFenster("Anmelden","🔑",`<label class="pw-lab">Passwort aus dem Satz</label>${pwInput("sti","Passwort")}
      <div class="st5-slots">${[...pw].map(()=>"<i></i>").join("")}</div><button class="btn" id="stok">Anmelden</button>`,{cls:"auf st5-fenster",farbe:"#2f6fd6"})}</div>`,{leiste:"Anmelden"});
  const inp=el.querySelector("#sti"),fx=lpFx(el),slots=[...el.querySelectorAll(".st5-slots i")];
  const pruef=()=>{const v=inp.value;slots.forEach((s,i)=>{s.className=i<v.length?(v[i]===pw[i]?"ok":"no"):""});return v===pw};
  inp.oninput=pruef;
  const fertig=()=>{inp.value=pw;pruef();inp.disabled=true;el.querySelector("#stok").textContent="Angemeldet ✓";el.querySelector(".st5-fenster").classList.add("drin")};
  if(d.ok)fertig();else inp.focus();
  const los=()=>{if(d.ok)return;if(pruef()){d.ok=true;ctx.speichern();fertig();fx.banner("Willkommen! 🔓");ctx.geschafft(punkte);return}
    ctx.fehler();fx.wackel(el.querySelector(".st5-fenster"));const i=[...inp.value].findIndex((c,k)=>c!==pw[k]);
    agentSag(i>=0?`Das ${i+1}. Zeichen stimmt nicht.`:inp.value.length<pw.length?"Da fehlt noch was!":"Zu lang!","oops")};
  el.querySelector("#stok").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter")los()};
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}los();return d.ok};
  ctx.loesung=()=>{inp.value=pw;pruef()};
}}}

/* ===== 7. Hacker-Detektiv: Profil lesen, erratbare Passwörter finden ===== */
function hackerDetektiv({titel,punkte=10,merke,auftrag,profil,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const ziel=karten.filter(k=>k[1]).length;
  el.innerHTML=laptop(`<div class="kb-feld hd">${lpFenster(profil.name+" · Profil","👤",`<div class="hd-kopf"><span class="hd-bild">${profil.bild}</span><b>${esc(profil.name)}</b></div>
      <ul class="hd-info">${profil.infos.map(([i,t],n)=>`<li data-n="${n}"><span>${i}</span>${esc(t)}</li>`).join("")}</ul>`,{cls:"auf hd-profil",farbe:"#e86fa0"})}
    <div class="hd-rechts"><div class="hd-titel">🕵️ Welche kann ein Hacker erraten? <b id="hdz">${d.ok.length}/${ziel}</b></div>
      <div class="hd-karten">${karten.map(([pw,err,info],i)=>`<button class="hd-k${d.ok.includes(i)?" erwischt":""}" data-i="${i}">${esc(pw)}</button>`).join("")}</div></div></div>`,{leiste:"Hacker-Detektiv"});
  const fx=lpFx(el);
  if(d.ok.length>=ziel)tfFertig(el,"Alle durchschaut! 🕵️");
  el.querySelectorAll(".hd-k").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,[pw,err,info]=karten[i];if(d.ok.includes(i)||d.ok.length>=ziel)return;
    if(err){d.ok.push(i);ctx.speichern();b.classList.add("erwischt");fx.popAn(b,"Erratbar!","#c23b2e",0,-30);
      (info||[]).forEach(n=>{const li=el.querySelector(`.hd-info li[data-n="${n}"]`);li?.classList.remove("glueht");void li?.offsetWidth;li?.classList.add("glueht")});
      el.querySelector("#hdz").textContent=`${d.ok.length}/${ziel}`;
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle durchschaut! 🕵️"),600);ctx.geschafft(punkte)}}
    else{ctx.fehler();b.classList.add("sicher");fx.popAn(b,"Sicher! ✓","#0f7a5f",0,-30);agentSag("Das steht nirgends im Profil.","oops")}});
  ctx.fertig=()=>!!(d.ok.length>=ziel);ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,"Finde alle Passwörter, die man aus dem Profil erraten kann.");return false};
  ctx.loesung=()=>{d.ok=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);ctx.speichern()};
}}}

/* ===== 8. Handy-Chat: Nachricht kommt, Antwort-Blase antippen ===== */
function handyChat({titel,punkte=15,merke,auftrag,szenen:SZENEN_,art="Chat",fertigText="Passwort-Profi! 🛡️"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const szenen=weniger(SZENEN_,.67);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;let warte=false;
  const fertig=()=>d.s>=szenen.length;
  const zeichne=()=>{const s=szenen[d.s]||{};
    el.innerHTML=laptop(`<div class="kb-feld hc">${fertig()?"":lpFenster(s.von,`<span class="ch-av">${s.ico}</span>`,`<div class="ch-verlauf" id="hcv"><p class="ch-b du neu">${s.text}</p></div>`,{cls:"auf hc-fenster",farbe:s.farbe||"#19b48f"})}
      ${fertig()?"":`<div class="hc-wahl">${s.optionen.map(([t],i)=>`<button class="hc-a" data-i="${i}">${t}</button>`).join("")}</div>`}</div>`,{leiste:"Nachrichten",fort:[d.s,szenen.length]});
    if(fertig()){tfFertig(el,fertigText);return}
    const fx=lpFx(el);
    el.querySelectorAll(".hc-a").forEach(b=>b.onclick=()=>{if(warte)return;const [t,ok,reakt]=s.optionen[+b.dataset.i];
      if(ok){warte=true;const v=el.querySelector("#hcv");v.insertAdjacentHTML("beforeend",`<p class="ch-b ich neu">${t}</p>`);el.querySelector(".hc-wahl").classList.add("weg");
        setTimeout(()=>v.insertAdjacentHTML("beforeend",`<p class="ch-b du tippt"><i></i><i></i><i></i></p>`),400);
        setTimeout(()=>{v.querySelector(".tippt")?.remove();v.insertAdjacentHTML("beforeend",`<p class="ch-b du neu">${s.antwort||"👍"}</p>`);agentSag("Richtig! 👍","gut");
          const w=el.querySelector(".hc-wahl");w.innerHTML=`<p class="hc-warum">💡 ${reakt}</p><button class="btn hc-weiter">${d.s+1<szenen.length?"Nächste Nachricht ›":"Fertig ›"}</button>`;w.classList.remove("weg");
          w.querySelector(".hc-weiter").onclick=()=>{d.s++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)}},1500)}
      else{ctx.fehler();b.classList.add("falsch");fx.wackel(b);agentSag(reakt,"oops")}})};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Beantworte zuerst alle Nachrichten.");return false};
  ctx.loesung=()=>{d.s=szenen.length;zeichne()};
}}}

/* ===== 9. Wimmelbild: Kinderzimmer – gefährliche Passwort-Verstecke finden ===== */
function wimmelZimmer({titel,punkte=10,merke,auftrag,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const DINGE=[
    {id:"zettel",x:30,y:20,gefahr:true,html:`<div class="wz-monitor"><div class="wz-bild"></div><span class="wz-zettel">PW:<br>Bello12</span></div>`,info:"Zettel am Bildschirm – jeder sieht ihn!"},
    {id:"handy",x:64,y:52,gefahr:true,html:`<div class="wz-handy"><span>Klassenchat</span><p>mein pw ist tiger7 😜</p></div>`,info:"Im Klassenchat lesen es alle!"},
    {id:"etui",x:12,y:66,gefahr:true,html:`<div class="wz-etui">✏️<span>pw: Bello12</span></div>`,info:"Auf dem Mäppchen – das sieht die ganze Klasse!"},
    {id:"heft",x:84,y:70,gefahr:false,html:`<div class="wz-schublade"><span>📒</span></div>`,info:"Passwort-Heft gut versteckt zu Hause – okay."},
    {id:"kopf",x:86,y:14,gefahr:false,html:`<div class="wz-kopf">🧠<span>Im Kopf</span></div>`,info:"Im Kopf ist es am sichersten!"},
    {id:"poster",x:8,y:12,gefahr:false,html:`<div class="wz-poster">⚽<b>BVB</b></div>`,info:"Nur ein Poster – kein Passwort."}];
  const ziel=DINGE.filter(x=>x.gefahr).length;
  el.innerHTML=laptop(`<div class="kb-feld wz"><div class="wz-raum"><div class="wz-wand"></div><div class="wz-boden"></div><div class="wz-tisch"></div><span class="wz-pflanze">🪴</span>
    ${DINGE.map(x=>`<button class="wz-d${d.ok.includes(x.id)?" gefunden":""}" data-id="${x.id}" style="left:${x.x}%;top:${x.y}%">${x.html}</button>`).join("")}
    <div class="ar-zahl" id="wzz">🔍 <b>${d.ok.length}</b> / ${ziel}</div></div></div>`,{leiste:"Zimmer-Check"});
  const fx=lpFx(el);if(d.ok.length>=ziel)tfFertig(el,"Alle Verstecke gefunden! 🔍");
  el.querySelectorAll(".wz-d").forEach(b=>b.onclick=()=>{const x=DINGE.find(q=>q.id===b.dataset.id);
    if(x.gefahr){if(d.ok.includes(x.id)||d.ok.length>=ziel)return;d.ok.push(x.id);ctx.speichern();b.classList.add("gefunden");fx.popAn(b,"Gefunden! ❌","#c23b2e",0,-20);agentSag(x.info,"gut");
      const z=el.querySelector("#wzz b");z.textContent=d.ok.length;fx.hopp(z.parentNode);
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle Verstecke gefunden! 🔍"),700);ctx.geschafft(punkte)}}
    else{b.classList.add("okay");fx.popAn(b,"Okay ✓","#0f7a5f",0,-20);agentSag(x.info,"gut")}});
  ctx.fertig=()=>!!(d.ok.length>=ziel);ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,`Finde alle ${ziel} gefährlichen Stellen.`);return false};
  ctx.loesung=()=>{d.ok=DINGE.filter(x=>x.gefahr).map(x=>x.id);ctx.speichern()};
}}}

/* ===== 10. Schlüsselbund: ein Passwort für alles → Hacker kommt überall rein. Dann jedem Konto eigenen Schlüssel geben. ===== */
function schluesselBund({titel,punkte=10,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;d.zu=d.zu||{};
  const APPS=[["spiel","🎮","Spiel"],["mail","📧","E-Mail"],["chat","💬","Chat"],["schule","🏫","Schul-Konto"]];
  const KEYS=[["a","#ff9fb8","Rot#Fuchs7"],["b","#8fe0a8","Mo&Di=2Tage"],["c","#ffe07a","Blau!Eis9x"],["e","#c3a6ff","7Zwerge_tanzen"]];
  const schl=(f,t)=>`<svg viewBox="0 0 60 30" class="sb-svg"><circle cx="13" cy="15" r="10" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><circle cx="13" cy="15" r="3.5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M23 13 H56 V18 H50 V23 H45 V18 H23Z" fill="${f}" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/></svg>${t?`<small>${esc(t)}</small>`:""}`;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld sb5"><div class="sb5-apps">${APPS.map(([id,i,t])=>{const k=d.ph===0?["x","#ffb347","Fussball10"]:KEYS.find(k=>k[0]===d.zu[id]);
        return`<div class="sb5-app${d.ph===1&&!k?" leer":""}" data-id="${id}"><span class="sb5-ico">${i}</span><b>${t}</b><div class="sb5-schloss">${k?schl(k[1],k[2]):"🔒 ?"}</div></div>`}).join("")}</div>
      ${d.ph===0?`<button class="btn sb5-hack" id="sbh">🤖 Hacker-Roboter knackt das Spiel …</button>`:d.ph===1?`<div class="sb5-bund">${KEYS.filter(k=>!Object.values(d.zu).includes(k[0])).map(k=>`<button class="sb5-k" data-k="${k[0]}">${schl(k[1],k[2])}</button>`).join("")}</div>`:""}</div>`,
      {leiste:"Schlüsselbund",fort:[d.ph,2]});
    const fx=lpFx(el);
    if(d.ph===0)el.querySelector("#sbh").onclick=e=>{e.target.disabled=true;const apps=[...el.querySelectorAll(".sb5-app")];
      apps.forEach((a,i)=>setTimeout(()=>{a.classList.add("gehackt");a.querySelector(".sb5-schloss").insertAdjacentHTML("beforeend","<em>🔓</em>");fx.popAn(a,i===0?"Geknackt!":"Auch offen!","#c23b2e",0,-30)},i*550));
      setTimeout(()=>{fx.banner("Überall drin! 😱");agentSag("Ein Passwort für alles = ein Schlüssel für alle Türen!","oops")},apps.length*550+200);
      setTimeout(()=>{d.ph=1;ctx.speichern();zeichne()},apps.length*550+2600)};
    if(d.ph===1){const apps=[...el.querySelectorAll(".sb5-app")];
      el.querySelectorAll(".sb5-k").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>apps.filter(a=>!d.zu[a.dataset.id]),beimLoslassen:t=>{
        z.einsaugen(t,()=>{d.zu[t.dataset.id]=b.dataset.k;ctx.speichern();
          if(Object.keys(d.zu).length>=APPS.length){d.ph=2;ctx.speichern();zeichne();fx.banner("Jedes Konto eigenes Passwort! 🛡️");ctx.geschafft(punkte)}else zeichne()});return true}})})}
    if(d.ph===2)tfFertig(el,"Jedes Konto eigener Schlüssel! 🔑")};
  zeichne();
  ctx.fertig=()=>!!(d.ph>=2);ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,d.ph===0?"Lass zuerst den Hacker los.":"Gib jedem Konto einen eigenen Schlüssel.");return false};
  ctx.loesung=()=>{d.ph=2;APPS.forEach(([id],i)=>d.zu[id]=KEYS[i][0]);zeichne()};
}}}

/* ===== 11. Passwort ändern: echtes Einstellungs-Fenster durchklicken ===== */
function passwortAendern({titel,punkte=10,merke,auftrag,alt="Blau#Hund7",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;
  const HINWEIS=["Öffne die <b>Einstellungen</b> ⚙️","Wähle <b>Passwort ändern</b>","Altes Passwort, dann zweimal ein neues starkes","Geschafft!"];
  const zeichne=()=>{const s=d.s;let inhalt;
    if(s===0)inhalt=`<div class="pa-start"><span class="pa-ico">🎮</span><b>Hallo pixel_kid!</b><small>Level 12 · 340 Münzen</small></div>`;
    else if(s===1)inhalt=`<div class="pa-menue">${[["👤","Profil"],["🔔","Benachrichtigungen"],["🔑","Passwort ändern","pw"],["🎨","Aussehen"],["❓","Hilfe"]].map(([i,t,id])=>`<button class="pa-m" data-id="${id||""}"><span>${i}</span>${t}<em>›</em></button>`).join("")}</div>`;
    else if(s===2)inhalt=`<div class="pa-form"><label class="pw-lab">Altes Passwort</label>${pwInput("pa1","steht auf dem Zettel")}<label class="pw-lab">Neues Passwort</label>${pwInput("pa2","stark: 10+ Zeichen, gemischt")}<label class="pw-lab">Neues Passwort wiederholen</label>${pwInput("pa3","noch einmal")}<button class="btn" id="paok">Speichern</button></div>`;
    else inhalt=`<div class="pa-start"><span class="pa-ico">✅</span><b>Passwort geändert!</b><small>Ab jetzt gilt das neue.</small></div>`;
    el.innerHTML=laptop(`<div class="kb-feld pa"><div class="pa-info">${HINWEIS[Math.min(s,3)]}</div><div class="pa-reihe">${s===2?`<div class="st5-zettel pa-zettel">Altes Passwort:<br><b>${esc(alt)}</b></div>`:""}
      ${lpFenster("PixelPlay","🎮",inhalt,{cls:"auf pa-fenster",farbe:"#7a5af5"}).replace('<i class="lw-kn">',`<button class="pa-zahn${s===0?" puls":""}" id="paz" title="Einstellungen">⚙️</button><i class="lw-kn">`)}</div></div>`,{leiste:"Einstellungen",fort:[Math.min(s,3),3]});
    const fx=lpFx(el);
    el.querySelector("#paz").onclick=()=>{if(d.s===0){d.s=1;ctx.speichern();zeichne()}};
    if(s===0)el.querySelector(".pa-start").onclick=()=>{fx.nein(el.querySelector(".pa-start"),"Oben: ⚙️");};
    if(s===1)el.querySelectorAll(".pa-m").forEach(b=>b.onclick=()=>{if(b.dataset.id==="pw"){d.s=2;ctx.speichern();zeichne()}else{ctx.fehler();fx.nein(b,"Nicht hier!")}});
    if(s===2){const [a,b,c]=["#pa1","#pa2","#pa3"].map(q=>el.querySelector(q));a.focus();
      el.querySelector("#paok").onclick=()=>{const fehl=(e,t)=>{ctx.fehler();fx.nein(e,t);e.focus()};
        if(a.value!==alt)return fehl(a,"Altes Passwort falsch!");
        if(PW_REGELN.filter(([,f])=>f(b.value)).length<6)return fehl(b,"Noch nicht stark!");
        if(b.value===alt)return fehl(b,"Das ist das alte!");
        if(c.value!==b.value)return fehl(c,"Nicht gleich!");
        d.s=3;ctx.speichern();zeichne();fx.banner("Gespeichert! 🔐");ctx.geschafft(punkte)}}
    if(s>=3)tfFertig(el,"Passwort geändert! 🔐")};
  zeichne();
  ctx.fertig=()=>!!(d.s>=3);ctx.pruefer=()=>{if(d.s>=3){ctx.geschafft(punkte);return true}meldung(el,false,"Ändere zuerst das Passwort.");return false};
  ctx.loesung=()=>{d.s=3;zeichne()};
}}}

/* ===== 12. Passwort-Duell: Welches hält länger? Dann greift der Roboter beide an ===== */
function pwDuell({titel,punkte=10,merke,auftrag,paare:PAARE_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const paare=weniger(PAARE_);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let warte=false;
  const fertig=()=>d.r>=paare.length,paar=r=>r%2?[...paare[r]]:[...paare[r]].reverse();
  const zeichne=()=>{const p=fertig()?[]:paar(d.r);
    el.innerHTML=laptop(`<div class="kb-feld du">${fertig()?"":`<div class="du-arena">${p.map((pw,i)=>`<button class="du-karte" data-i="${i}"><span class="du-schild">🛡️</span><b>${esc(pw)}</b><div class="du-hp"><i></i></div><small class="du-zeit"></small></button>`).join('<div class="du-vs">VS</div>')}</div>
      <div class="du-robo"><span>🤖</span><small>Ich greife beide an!</small></div>`}</div>`,{leiste:"Passwort-Duell",fort:[d.r,paare.length]});
    if(fertig()){tfFertig(el,"Duell-Profi! 🏆");return}
    el.querySelectorAll(".du-karte").forEach(b=>b.onclick=()=>wahl(+b.dataset.i))};
  const wahl=i=>{if(warte)return;warte=true;const p=paar(d.r),z=p.map(x=>knackzeit(x)),stark=z[0][0]>=z[1][0]?0:1,karten=[...el.querySelectorAll(".du-karte")],fx=lpFx(el);
    karten[i].classList.add("gewaehlt");el.querySelector(".du-robo").classList.add("greift");
    karten.forEach((k,j)=>{const hp=k.querySelector(".du-hp i");hp.style.transitionDuration=(j===stark?2.2:.7)+"s";requestAnimationFrame(()=>hp.style.width=j===stark?"62%":"0%")});
    setTimeout(()=>{const s=karten[1-stark];s.classList.add("geknackt");s.querySelector(".du-schild").textContent="💥";s.querySelector(".du-zeit").textContent="Geknackt: "+z[1-stark][1];fx.popAn(s,"Geknackt!","#c23b2e",0,-40)},800);
    setTimeout(()=>{const s=karten[stark];s.classList.add("haelt");s.querySelector(".du-zeit").textContent="Hält: "+z[stark][1];el.querySelector(".du-robo small").textContent="Das schaffe ich nicht! 😵";
      if(i===stark){fx.jubel(s,"Richtig getippt!");agentSag("Genau! Länger und gemischter gewinnt.","gut")}else{ctx.fehler();agentSag("Das andere war stärker – schau auf die Länge!","oops")}},2300);
    setTimeout(()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)},4300)};
  zeichne();
  ctx.fertig=()=>!!(fertig());ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe immer das stärkere Passwort an.");return false};
  ctx.loesung=()=>{d.r=paare.length;zeichne()};
}}}

/* ===== 13. Passwort-Mixer: Zutaten in den Mixer – Wort, Zahl, Zeichen, GROSS – bis das Passwort „ewig“ hält ===== */
function pwMixer({titel,punkte=10,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.pw=d.pw||"";d.arten=d.arten||[];
  const WOERTER=["pinguin","banane","rakete","mond","pizza","drache","wolke","tiger"],ZEICHEN="!#?&%*+";
  const Z=[["wort","🍓","Wort","#ff9fb8"],["zahl","🫐","Zahl","#8fb8ff"],["zeichen","🍋","Zeichen","#ffe07a"],["gross","🥝","GROSS","#8fe0a8"]];
  el.innerHTML=laptop(`<div class="kb-feld mx"><div class="mx-zutaten">${Z.map(([id,i,t,f])=>`<button class="mx-z" data-id="${id}" style="--f:${f}"><span>${i}</span>${t}</button>`).join("")}</div>
    <div class="mx-mitte"><div class="mx-glas" id="mxg"><div class="mx-saft" id="mxs"></div><div class="mx-deckel"></div><div class="mx-etikett" id="mxe"></div></div><button class="mx-neu" id="mxn">↺ ausleeren</button></div>
    <div class="mx-anzeige"><div class="mx-stufen">${PW_STUFEN.map(([i,t],s)=>`<div class="mx-st" data-s="${s}"><b>${i}</b>${t}</div>`).join("")}</div><div class="mx-haken" id="mxh"></div></div></div>`,{leiste:"Passwort-Mixer"});
  const fx=lpFx(el),g=el.querySelector("#mxg");
  const zeige=()=>{const [sek,t]=knackzeit(d.pw),s=d.pw?pwStufe(sek):-1;
    el.querySelector("#mxe").innerHTML=d.pw?`<b>${esc(d.pw)}</b><small>${t}</small>`:"<small>leer</small>";
    el.querySelector("#mxs").style.height=Math.min(90,d.pw.length*5)+"%";
    el.querySelector("#mxs").style.background=`linear-gradient(${d.arten.map(a=>Z.find(z=>z[0]===a)[3]).concat(["#ffd6e3","#ffd6e3"]).slice(0,Math.max(2,d.arten.length)).join(",")})`;
    el.querySelectorAll(".mx-st").forEach(x=>x.classList.toggle("an",+x.dataset.s===s));
    el.querySelector("#mxh").innerHTML=Z.map(([id,i,t])=>`<span class="${d.arten.includes(id)?"ok":""}">${i} ${t}</span>`).join("");
    return s===3&&d.arten.length===4};
  const add=id=>{if(d.fertig)return;let p=d.pw;
    if(id==="wort")p+=lpZuf(WOERTER);else if(id==="zahl")p+=Math.floor(Math.random()*10);else if(id==="zeichen")p+=ZEICHEN[Math.floor(Math.random()*ZEICHEN.length)];
    else{const idx=[...p].map((c,i)=>/[a-zäöü]/.test(c)?i:-1).filter(i=>i>=0);if(!idx.length){fx.nein(g,"Erst ein Wort!");return}const i=lpZuf(idx);p=p.slice(0,i)+p[i].toUpperCase()+p.slice(i+1)}
    if(p.length>28){fx.nein(g,"Glas voll!");return}
    d.pw=p;if(!d.arten.includes(id))d.arten.push(id);ctx.speichern();
    const b=el.querySelector(`.mx-z[data-id="${id}"] span`),a=fx.rel(b),z=fx.rel(g),fl=document.createElement("b");fl.className="mx-flug";fl.textContent=b.textContent;fl.style.left=a.x+"px";fl.style.top=a.y+"px";fx.schirm.append(fl);
    fl.animate([{transform:"translate(-50%,-50%)"},{transform:`translate(calc(-50% + ${(z.x-a.x)/2}px),calc(-50% + ${z.y-a.y-90}px)) rotate(180deg)`,offset:.5},{transform:`translate(calc(-50% + ${z.x-a.x}px),calc(-50% + ${z.y-a.y-20}px)) scale(.4) rotate(360deg)`,opacity:.2}],{duration:600,easing:"ease-in"}).onfinish=()=>{fl.remove();g.classList.remove("mixt");void g.offsetWidth;g.classList.add("mixt");
      if(zeige()){d.fertig=true;ctx.speichern();fx.banner("Ewig sicher! 🥤");ctx.geschafft(punkte)}}};
  el.querySelectorAll(".mx-z").forEach(b=>b.onclick=()=>add(b.dataset.id));
  el.querySelector("#mxn").onclick=()=>{if(d.fertig)return;d.pw="";d.arten=[];ctx.speichern();zeige()};
  zeige();if(d.fertig)tfFertig(el,"Ewig sicher! 🥤");
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(punkte);return true}meldung(el,false,"Mix alle 4 Zutaten, bis das Passwort „ewig“ hält.");return false};
  ctx.loesung=()=>{d.pw="Pinguin7!rakeTe";d.arten=Z.map(z=>z[0]);d.fertig=true;zeige()};
}}}

/* ===== 14. Satz-Automat: Hebel ziehen → Walzen drehen → Ticket mit verrücktem Satz kommt raus → Passwort daraus eintippen ===== */
function satzAutomat({titel,punkte=15,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});
  const W=[["Wer?","#ff9fb8",["Der lila Pinguin","Oma Erna","Mein Hamster","Ein Roboter","Kapitän Keks"]],["Was tut er?","#ffbf7a",["isst","malt","zählt","versteckt","jongliert"]],
    ["Wie viele?","#ffe07a",["3","7","12","5","9"]],["Was?","#8fe0a8",["Pizzen","Bananen","Sterne","Socken","Kekse"]],["Wo?","#8fb8ff",["im Bus!","auf dem Mond!","unterm Bett!","im Zoo!","beim Zahnarzt!"]]];
  const H=44,RUNDEN=4;let dreht=false;
  const maschine=()=>`<div class="sa-masch${d.satz?" klein":""}"><div class="sa-schild"><div class="sa-lichter">${"<i></i>".repeat(16)}</div><b>SATZ-O-MAT</b></div>
    <div class="sa-walzen">${W.map(([t,f,w],i)=>`<div class="sa-w" style="--f:${f}"><small>${t}</small><div class="sa-fen"><i class="sa-linie"></i><div class="sa-band" id="sab${i}">${Array.from({length:RUNDEN},()=>w).flat().map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div>`).join("")}</div>
    <div class="sa-schlitz"><div class="sa-ticket" id="sat"></div></div>
    <button class="sa-hebel" id="sah" aria-label="Hebel ziehen"><i></i><b></b></button>${d.satz?"":`<div class="sa-zieh">Zieh mich! ⬇</div>`}</div>`;
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld sa${d.satz?" fertig":""}">${maschine()}<div class="sa-rechts" id="sar"></div></div>`,{leiste:"Satz-O-Mat"});
    if(d.wahl)stelle(d.wahl,true);if(d.satz)login();el.querySelector("#sah").onclick=ziehen};
  const stelle=(wahl,sofort)=>W.forEach(([,,w],i)=>{const b=el.querySelector("#sab"+i);const ziel=((RUNDEN-1)*w.length+wahl[i]-1)*H;
    b.style.transition=sofort?"none":`transform ${1.2+i*.4}s cubic-bezier(.15,.85,.25,1.06)`;b.style.transform=`translateY(${-ziel}px)`;
    if(!sofort){b.parentNode.classList.add("dreht");setTimeout(()=>{b.parentNode.classList.remove("dreht");b.parentNode.classList.add("stopp");lpFx(el).hopp(b.closest(".sa-w"))},(1.2+i*.4)*1000-150)}});
  const login=()=>{const pw=pwAusSatz(d.satz),r=el.querySelector("#sar");
    r.innerHTML=`<div class="sa-zettel"><small>Dein Satz</small><b>${esc(d.satz)}</b></div>${lpFenster("Anmelden","🔑",`${pwInput("sai","Passwort")}<div class="st5-slots">${[...pw].map(()=>"<i></i>").join("")}</div><button class="btn" id="saok">Anmelden</button>`,{cls:"auf sa-fenster",farbe:"#2f6fd6"})}`;
    const inp=el.querySelector("#sai"),slots=[...el.querySelectorAll(".st5-slots i")],fx=lpFx(el);
    const pr=()=>{const v=inp.value;slots.forEach((s,i)=>{s.className=i<v.length?(v[i]===pw[i]?"ok":"no"):""});return v===pw};inp.oninput=pr;
    if(d.ok){inp.value=pw;pr();inp.disabled=true;el.querySelector("#saok").textContent="Angemeldet ✓";return}
    setTimeout(()=>inp.focus(),300);
    const los=()=>{if(pr()){d.ok=true;ctx.speichern();inp.disabled=true;el.querySelector("#saok").textContent="Angemeldet ✓";fx.banner("Jackpot! 🎰");ctx.geschafft(punkte)}
      else{ctx.fehler();fx.wackel(el.querySelector(".sa-fenster"));const i=[...inp.value].findIndex((c,k)=>c!==pw[k]);agentSag(i>=0?`Das ${i+1}. Zeichen stimmt nicht.`:"Da fehlt noch was!","oops")}};
    el.querySelector("#saok").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter")los()}};
  const ziehen=()=>{if(dreht||d.satz)return;dreht=true;const m=el.querySelector(".sa-masch"),fx=lpFx(el);
    el.querySelector("#sah").classList.add("zieht");el.querySelector(".sa-zieh")?.remove();m.classList.add("laeuft");
    W.forEach((_,i)=>{const b=el.querySelector("#sab"+i);b.style.transition="none";b.style.transform="translateY(0)"});void el.offsetWidth;
    const wahl=W.map(([,,w])=>Math.floor(Math.random()*w.length));setTimeout(()=>stelle(wahl),200);
    const dauer=200+(1.2+(W.length-1)*.4)*1000;
    setTimeout(()=>{m.classList.remove("laeuft");m.classList.add("jackpot");fx.banner("JACKPOT! 🎉");
      for(let k=0;k<10;k++)setTimeout(()=>{const r=fx.rel(m);fx.pop(r.x+(Math.random()-.5)*360,r.y+(Math.random()-.5)*120,lpZuf(["🪙","⭐","✨"]),"#f2a20c")},k*60);
      const satz=W.map(([,,w],i)=>w[wahl[i]]).join(" "),t=el.querySelector("#sat");t.textContent=satz;t.classList.add("raus");
      setTimeout(()=>{d.wahl=wahl;d.satz=satz;ctx.speichern();dreht=false;
        const fe=el.querySelector(".kb-feld");fe.classList.add("wechsel");setTimeout(zeichne,350)},1900)},dauer+100)};
  zeichne();
  ctx.pruefer=()=>{if(!d.ok&&d.satz&&el.querySelector("#sai")?.value===pwAusSatz(d.satz)){el.querySelector("#saok").click()}if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,d.satz?"Tippe das Passwort aus dem Satz.":"Zieh zuerst den Hebel!");return false};
  ctx.loesung=()=>{if(!d.satz){d.wahl=[0,0,0,0,0];d.satz=W.map(([,,w])=>w[0]).join(" ")}zeichne();el.querySelector("#sai").value=pwAusSatz(d.satz)};
}}}

/* ===== 15. Zwei-Faktor-Tür: Passwort + Code vom Handy. Der Hacker hat nur das Passwort – und kommt nicht rein. ===== */
function zweiFaktor({titel,punkte=15,merke,auftrag,pw="Mond7!Eis#Bahn",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;if(!d.code)d.code=String(100000+Math.floor(Math.random()*900000));
  const HIN=["Melde dich mit deinem Passwort an.","Dein Handy hat einen Code bekommen. Tipp ihn ein!","Oh nein! Der Roboter hat dein Passwort geklaut …","Geschafft!"];
  const zeichne=()=>{const s=d.s;
    const handy=`<div class="zf-handy${s===1||s===2?" summt":""}"><div class="zf-zeit">${LP_UHR()}</div>${s===1?`<div class="zf-push"><b>🔐 SchulCloud</b>Dein Code: <span>${d.code.slice(0,3)} ${d.code.slice(3)}</span></div>`
      :s===2?`<div class="zf-push warn"><b>🔐 SchulCloud</b>Jemand will sich anmelden! Code an ihn weitergeben?<div class="zf-wahl"><button id="zfja">Ja, Code zeigen</button><button id="zfnein">Nein!</button></div></div>`:s>=3?`<div class="zf-push ok"><b>🛡️ Geschützt</b>Anmeldung blockiert.</div>`:""}</div>`;
    const links=s===0?lpFenster("SchulCloud","☁️",`<label class="pw-lab">Benutzer</label><div class="pw-fest">pixel_kid</div><label class="pw-lab">Passwort</label>${pwInput("zfp")}<button class="btn" id="zfok">Weiter</button>`,{cls:"auf zf-fenster",farbe:"#2f6fd6"})
      :s===1?lpFenster("SchulCloud","☁️",`<div class="zf-schritt">✓ Passwort richtig</div><label class="pw-lab">Code vom Handy (6 Ziffern)</label>${pwInput("zfc","______")}<button class="btn" id="zfok">Anmelden</button>`,{cls:"auf zf-fenster",farbe:"#2f6fd6"})
      :`<div class="zf-dieb"><span class="zf-robo">🤖</span><div class="zf-blase">${s===2?`Ich hab das Passwort: <b>${esc(pw)}</b><br>Aber … welcher Code?? 🤔`:"Mist! Ohne Code komme ich nicht rein! 😵"}</div>${s>=3?'<div class="zf-stopp">🛑 Zugang verweigert</div>':""}</div>`;
    el.innerHTML=laptop(`<div class="kb-feld zf"><div class="pa-info">${HIN[s]}</div><div class="zf-reihe">${s===0?`<div class="st5-zettel zf-zettel">Mein Passwort:<br><b>${esc(pw)}</b></div>`:""}${links}${handy}</div></div>`,{leiste:"Zwei-Faktor",fort:[Math.min(s,3),3]});
    const fx=lpFx(el);
    if(s===0){const i=el.querySelector("#zfp");i.focus();const los=()=>{if(i.value===pw){d.s=1;ctx.speichern();zeichne();lpFx(el).banner("📳 Brrr!")}else{ctx.fehler();fx.nein(i,"Falsch!")}};el.querySelector("#zfok").onclick=los;i.onkeydown=e=>{if(e.key==="Enter")los()}}
    if(s===1){const i=el.querySelector("#zfc");i.focus();const los=()=>{if(i.value.replace(/\s/g,"")===d.code){fx.banner("Angemeldet! ✅");d.s=2;ctx.speichern();setTimeout(zeichne,1800)}else{ctx.fehler();fx.nein(i,"Code falsch!")}};el.querySelector("#zfok").onclick=los;i.onkeydown=e=>{if(e.key==="Enter")los()}}
    if(s===2){el.querySelector("#zfja").onclick=()=>{ctx.fehler();fx.nein(el.querySelector(".zf-push"),"Niemals!");agentSag("Den Code gibst du nie weiter – er ist dein zweiter Schlüssel!","oops")};
      el.querySelector("#zfnein").onclick=()=>{d.s=3;ctx.speichern();zeichne();lpFx(el).banner("Hacker ausgesperrt! 🛡️");ctx.geschafft(punkte)}}
    if(s>=3)fx.hopp(el.querySelector(".zf-stopp"))};
  zeichne();
  ctx.fertig=()=>!!(d.s>=3);ctx.pruefer=()=>{if(d.s>=3){ctx.geschafft(punkte);return true}meldung(el,false,"Mach zuerst alle Schritte an der Tür.");return false};
  ctx.loesung=()=>{d.s=3;zeichne()};
}}}
