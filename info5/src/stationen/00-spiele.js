/* ---------- Spiel-Bausteine (seit 02.12.2026) ----------
   Wunsch von Talib: weniger Liste und Text, mehr Spiel wie in der Maus-Mission, aber ruhig und hochwertig.
   Immer nur EIN Ding auf einmal, große Ziele, sofortige Rückmeldung, die Handlung selbst ist die Übung. */

/* Ordner als Zeichnung: Rückwand mit Reiter, vorne die Klappe, darauf ein Symbol. offen = Klappe kippt nach vorn */
const ORDNER_FARBE={b:["#ff8fab","#e8668a"],v:["#ff9966","#e5743f"],m:["#a98bff","#8566e6"],d:["#6fb1ff","#4a8fe6"],x:["#9aa6bd","#7a86a0"]};
const ORDNER_ICO={
  b:'<rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"/><circle cx="-6" cy="-3" r="3.2" fill="#e8668a"/><path d="M-12 8 L-3 0 L3 5 L7 1 L12 8Z" fill="#e8668a"/>',
  v:'<rect x="-14" y="-10" width="28" height="20" rx="4" fill="#fff"/><path d="M-4 -6 L7 0 L-4 6Z" fill="#e5743f"/>',
  m:'<circle cx="-6" cy="6" r="5" fill="#fff"/><circle cx="8" cy="3" r="5" fill="#fff"/><path d="M-1.5 6 V-10 L12.5 -13 V3" stroke="#fff" stroke-width="3.5" fill="none"/>',
  d:'<rect x="-11" y="-13" width="22" height="26" rx="3" fill="#fff"/><path d="M-6 -6 H6 M-6 -1 H6 M-6 4 H3" stroke="#4a8fe6" stroke-width="2.6" stroke-linecap="round"/>',
  x:''};
function ordnerBild(art){const [hell,dunkel]=ORDNER_FARBE[art]||ORDNER_FARBE.x;
  return`<svg viewBox="0 0 120 96" aria-hidden="true"><path d="M8 18 Q8 10 16 10 H44 L52 18 H104 Q112 18 112 26 V82 Q112 88 106 88 H14 Q8 88 8 82Z" fill="${dunkel}"/>
    <rect class="o-blatt" x="20" y="16" width="80" height="50" rx="4" fill="#fff" opacity=".9"/>
    <g class="o-klappe"><path d="M6 34 Q6 28 12 28 H108 Q114 28 114 34 L110 82 Q110 88 104 88 H16 Q10 88 10 82Z" fill="${hell}"/>
    <g transform="translate(60 58)">${ORDNER_ICO[art]||""}</g></g></svg>`}

/* Datei als echtes Symbol: weißes Blatt mit Eselsohr, unten ein farbiges Band mit der Endung */
const ENDUNG_FARBE={jpg:"#e8668a",png:"#e8668a",mp4:"#e5743f",mp3:"#8566e6",docx:"#4a8fe6",pdf:"#d9463b",txt:"#6b7280",exe:"#374151"};
function dateiBild(name,{gesicht=true}={}){const e=name.split(".").pop().toLowerCase(),f=ENDUNG_FARBE[e]||"#6b7280";
  return`<svg viewBox="0 0 64 76" aria-hidden="true"><path d="M8 4 H42 L58 20 V70 Q58 74 54 74 H10 Q6 74 6 70 V8 Q6 4 10 4Z" fill="#fff" stroke="#c9cfdd" stroke-width="1.5"/>
    <path d="M42 4 V16 Q42 20 46 20 H58" fill="#e6eaf2" stroke="#c9cfdd" stroke-width="1.5"/>
    ${gesicht?`<circle cx="24" cy="31" r="2.8" fill="#1f2340"/><circle cx="40" cy="31" r="2.8" fill="#1f2340"/><circle cx="25" cy="30" r=".9" fill="#fff"/><circle cx="41" cy="30" r=".9" fill="#fff"/>
    <circle cx="18" cy="37" r="3" fill="${f}" opacity=".28"/><circle cx="46" cy="37" r="3" fill="${f}" opacity=".28"/><path d="M27 36.5 Q32 41 37 36.5" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/>`:""}
    <rect x="6" y="47" width="52" height="17" rx="2" fill="${f}"/><text x="32" y="59.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Fredoka,system-ui,sans-serif" fill="#fff">.${e}</text></svg>`}
/* Auftragsleiste oben im Bildschirm: das Tier des Kindes + ein Satz. Gesetzt von seiteStation (window.LP_AUFTRAG). */
/* Seit 04.12.2026 (Talib: Kinder sehen nicht, welche Datei gemeint ist): Dateinamen im Auftrag erscheinen als Datei-Bild mit Namen,
   genau so, wie die Datei im Spiel aussieht. Nur außerhalb von HTML-Tags ersetzen. */
const LP_NAME_RE=/([A-Za-z0-9äöüÄÖÜß_-]+(?:\.[A-Za-z0-9äöüß_-]+)*\.(?:mp4|mp3|jpg|png|docx|pdf|exe|txt))(?![\w.])/g;
const lpDateiChips=html=>String(html||"").split(/(<[^>]*>)/).map(t=>t.startsWith("<")?t:t.replace(LP_NAME_RE,n=>`<span class="lp-chip">${dateiBild(n)}<span>${n}</span></span>`)).join("");
const lpAuftrag=()=>{const a=window.LP_AUFTRAG;return a?`<div class="lp-auftrag"><span class="lp-tier">${a.tier}</span><p>${lpDateiChips(a.text)}</p><span class="lp-reakt"></span></div>`:""};
const lpMitAuftrag=()=>window.LP_AUFTRAG?" mit-auftrag":"";
/* Deko für den Bildschirm-Hintergrund und den Schreibtisch unter dem Laptop */
const LP_HIMMEL=`<div class="os-himmel" aria-hidden="true"><div class="os-sonne"></div><div class="os-wolke w1"></div><div class="os-wolke w2"></div><i class="os-vogel v1"></i><i class="os-vogel v2"></i></div>`;
const LP_TISCH=`<div class="lp-tisch" aria-hidden="true"><svg class="lp-pflanze" viewBox="0 0 60 70"><path d="M30 40 C14 34 8 20 12 8 C22 14 28 24 30 40Z" fill="#5fbf7f"/><path d="M30 40 C42 30 52 26 56 14 C44 14 34 24 30 40Z" fill="#45a96a"/><path d="M30 42 C26 26 30 12 36 2 C40 16 36 30 30 42Z" fill="#6fd08f"/><path d="M16 42 H44 L40 68 H20Z" fill="#f2826a"/><rect x="13" y="38" width="34" height="7" rx="3" fill="#e86a52"/></svg>
  <svg class="lp-becher" viewBox="0 0 50 70"><rect x="20" y="2" width="5" height="34" rx="2" fill="#ffc531" transform="rotate(-10 22 36)"/><rect x="27" y="6" width="5" height="30" rx="2" fill="#4a8fe6" transform="rotate(8 30 36)"/><rect x="23" y="10" width="5" height="28" rx="2" fill="#f2643b"/><path d="M10 32 H40 L37 68 H13Z" fill="#8566e6"/><rect x="8" y="29" width="34" height="6" rx="3" fill="#6f52d6"/></svg></div>`;

/* Datei-Sortier-Spiel auf dem Laptop-Bildschirm, in drei Wellen (seit 02.12.2026 abends):
   Welle 1 ruhig – eine Datei liegt in der Mitte. Welle 2 – die Dateien fallen langsam von oben. Welle 3 – sie fallen schneller.
   Ziehen (oder auf den Ordner klicken). Richtig: Datei fliegt hinein, „Zack!“. Falsch: rotes Blitzen, „Nein!“ und warum.
   Erreicht eine fallende Datei die Taskleiste: „Zu spät!“, sie startet oben neu (kostet nichts). */
const OS_WELLEN=[{bis:3,tempo:0,name:"Räum auf!"},{bis:6,tempo:9,name:"Achtung, sie fallen!"},{bis:99,tempo:5.5,name:"Schneller!"}];
const OS_JUBEL=["Zack!","Rein!","Bäm!","Top!","Sauber!"];
function ordnerSpiel({titel,punkte=10,merke,text,auftrag,ordner,dateien,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;if(!d.sp||d.sp.n!==dateien.length){d.sp={n:dateien.length,reihe:mischen(dateien.map((_,i)=>i)),fertig:0};ctx.speichern()}
  const S=d.sp,zahl=k=>S.reihe.slice(0,S.fertig).filter(i=>dateien[i][1]===k).length,NAME=Object.fromEntries(ordner);
  const welle=()=>OS_WELLEN.findIndex(w=>S.fertig<w.bis);
  let raf=0,serie=0,zuletztWelle=-1;ctx.beimVerlassen(()=>cancelAnimationFrame(raf));
  const uhr=()=>{const t=new Date();return`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`};
  el.innerHTML=kopfText(text)+`<div class="lp-szene"><div class="os-buehne"><div class="os-kamera"></div><div class="os-schirm${lpMitAuftrag()}" id="oss">
      ${LP_HIMMEL}${lpAuftrag()}
      <div class="os-ordner">${ordner.map(([k,name])=>`<button class="os-o" data-k="${k}" aria-label="Ordner ${esc(name)}"><span class="os-bild">${ordnerBild(k)}</span><span class="os-on">${esc(name)}</span><span class="os-anz"></span></button>`).join("")}</div>
      <div class="os-mitte" id="osm"></div>
      <div class="os-leiste"><i class="os-start"></i><i class="os-app a1"></i><i class="os-app a2"></i><span class="os-rest" id="osr"></span><b class="os-uhr">${uhr()}</b></div>
    </div></div>${LP_TISCH}</div>${MLD}`;
  const schirm=el.querySelector("#oss"),mitte=el.querySelector("#osm"),os=[...el.querySelectorAll(".os-o")];
  const pop=(x,y,t,farbe)=>{const p=document.createElement("b");p.className="os-pop";p.textContent=t;p.style.left=x+"px";p.style.top=y+"px";if(farbe)p.style.color=farbe;schirm.append(p);setTimeout(()=>p.remove(),900)};
  const relativ=r=>{const s=schirm.getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.top-s.top+r.height/2}};
  const zaehler=()=>{os.forEach(o=>{const n=zahl(o.dataset.k),a=o.querySelector(".os-anz");a.textContent=n||"";a.classList.toggle("da",n>0)});
    const r=dateien.length-S.fertig;el.querySelector("#osr").textContent=r?`${r} ${r===1?"Datei liegt":"Dateien liegen"} noch herum`:"Alles ordentlich"};
  const banner=(t)=>{const b=document.createElement("div");b.className="os-banner";b.textContent=t;schirm.append(b);setTimeout(()=>b.remove(),1700)};
  function naechste(){
    cancelAnimationFrame(raf);zaehler();
    if(S.fertig>=dateien.length){mitte.innerHTML=`<div class="os-alles">Alles aufgeräumt!</div>`;schirm.classList.add("os-fertig");return}
    const w=welle(),W=OS_WELLEN[w],i=S.reihe[S.fertig];
    if(w!==zuletztWelle){if(zuletztWelle>=0||S.fertig>0)banner(W.name);zuletztWelle=w}
    mitte.innerHTML=`<div class="os-datei${W.tempo?"":" schwebt"}" id="osd" aria-label="Datei ${esc(dateien[i][0])}"><span class="os-dico">${dateiBild(dateien[i][0])}</span><span class="os-name">${esc(dateien[i][0])}</span></div>`;
    /* Eine Position für alles: Grundlage (Mitte oder Fallhöhe) + Ziehen + Neigung, gesetzt in einem Animationsbild pro Frame (flüssig, nur transform) */
    const f=mitte.querySelector("#osd");let fy=0,dx=0,dy=0,neig=0,ziehen=null,ueber=null,t0=performance.now(),letzt=t0,aus=false;
    const M=()=>({w:mitte.clientWidth,h:mitte.clientHeight,fw:f.offsetWidth,fh:f.offsetHeight});
    const setze=()=>{const m=M(),bx=(m.w-m.fw)/2,by=W.tempo?fy:(m.h-m.fh)/2-10;
      f.style.transform=`translate3d(${bx+dx}px,${by+dy}px,0) rotate(${neig}deg) scale(${ziehen?1.08:1})`};
    const schleife=t=>{if(aus)return;const dt=Math.min(50,t-letzt);letzt=t;
      if(W.tempo&&!ziehen){const m=M(),H=m.h-m.fh;fy=Math.min(H,fy+dt/1000/W.tempo*H);
        if(fy>=H){aus=true;f.classList.add("platt");pop(mitte.offsetLeft+mitte.clientWidth/2,mitte.clientHeight-6,"Zu spät!","#c23b2e");serie=0;
          setTimeout(()=>{if(f.isConnected)naechste()},600);return}}
      neig*=.82;setze();raf=requestAnimationFrame(schleife)};
    setze();raf=requestAnimationFrame(schleife);
    f.querySelector(".os-dico").animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:340,easing:"cubic-bezier(.2,1.5,.5,1)"});
    const ablegen=o=>{if(aus)return;const k=o.dataset.k,ziel=relativ(o.getBoundingClientRect());
      if(dateien[i][1]===k){aus=true;cancelAnimationFrame(raf);f.style.pointerEvents="none";f.classList.remove("zieht","schwebt");
        const a=f.getBoundingClientRect(),b=o.getBoundingClientRect(),start=f.style.transform,
          zx=b.left+b.width/2-(a.left+a.width/2),zy=b.top+b.height*.42-(a.top+a.height/2);
        o.classList.add("offen");
        f.animate([{transform:start,opacity:1},{transform:`${start} translate(${zx*.55}px,${zy*.55-30}px) scale(.7) rotate(-8deg)`,opacity:1,offset:.55},{transform:`${start} translate(${zx}px,${zy}px) scale(.12) rotate(-16deg)`,opacity:0}],
          {duration:420,easing:"cubic-bezier(.45,0,.55,1)",fill:"forwards"});
        setTimeout(()=>{o.classList.remove("offen","schluckt");void o.offsetWidth;o.classList.add("schluckt")},380);serie++;
        setTimeout(()=>pop(ziel.x+90,ziel.y+4,serie>=3?`${serie}× in Folge!`:agZufallOS(OS_JUBEL),serie>=3?"#d98a00":"#0f7a5f"),380);
        S.fertig++;ctx.speichern();const m=el.querySelector(".mld");m.className="mld";m.innerHTML="";
        setTimeout(()=>{naechste();if(S.fertig>=dateien.length){meldung(el,true,"Alle Dateien sind im richtigen Ordner.");ctx.geschafft(punkte)}},520)}
      else{ctx.fehler();serie=0;
        o.classList.remove("nein");void o.offsetWidth;o.classList.add("nein");
        schirm.classList.remove("blitz");void schirm.offsetWidth;schirm.classList.add("blitz");
        pop(ziel.x+80,ziel.y+4,"Nein!","#c23b2e");
        /* zurückfedern zur Grundposition */
        const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();const ende=f.style.transform;
        f.animate([{transform:ende.replace("translate3d(",`translate(${vx}px,${vy}px) translate3d(`)},{transform:ende}],{duration:380,easing:"cubic-bezier(.3,1.5,.5,1)"});
        f.animate([{marginLeft:"0"},{marginLeft:"-8px"},{marginLeft:"8px"},{marginLeft:"0"}],{duration:300,delay:330});
        const e=dateien[i][0].split(".").pop();
        meldung(el,false,`<b>.${esc(e)}</b> ist nicht „${esc(NAME[k])}“. Schau auf das Ende des Namens.`)}};
    os.forEach(o=>o.onclick=()=>ablegen(o));
    f.onpointerdown=e=>{if(aus)return;e.preventDefault();ziehen={x:e.clientX-dx,y:e.clientY-dy,lx:e.clientX};f.setPointerCapture(e.pointerId);f.classList.add("zieht");f.classList.remove("schwebt")};
    f.onpointermove=e=>{if(!ziehen)return;dx=e.clientX-ziehen.x;dy=e.clientY-ziehen.y;neig=Math.max(-12,Math.min(12,neig+(e.clientX-ziehen.lx)*.5));ziehen.lx=e.clientX;
      const t=os.find(o=>{const r=o.getBoundingClientRect();return e.clientX>r.left-12&&e.clientX<r.right+12&&e.clientY>r.top-12&&e.clientY<r.bottom+12});
      if(t!==ueber){ueber?.classList.remove("offen");ueber=t;t?.classList.add("offen")}};
    f.onpointerup=f.onpointercancel=e=>{if(!ziehen)return;ziehen=null;f.classList.remove("zieht");
      if(ueber){const o=ueber;ueber=null;ablegen(o);if(!aus)o.classList.remove("offen")}
      else{const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();const ende=f.style.transform;
        f.animate([{transform:ende.replace("translate3d(",`translate(${vx}px,${vy}px) translate3d(`)},{transform:ende}],{duration:420,easing:"cubic-bezier(.3,1.5,.5,1)"});
        if(!W.tempo)f.classList.add("schwebt")}};
  }
  naechste();
  ctx.fertig=()=>!!(S.fertig>=dateien.length);ctx.pruefer=()=>{if(S.fertig>=dateien.length){ctx.geschafft(punkte);return true}meldung(el,false,"Räum zuerst alle Dateien ein.");return false};
  ctx.loesung=()=>{S.fertig=dateien.length;naechste()};
  if(ctx.geloest)schonGeloest(el);
}}}
const agZufallOS=a=>a[Math.floor(Math.random()*a.length)];
