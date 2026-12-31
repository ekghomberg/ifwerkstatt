/* ---------- Laptop-Spiele (seit 02.12.2026) ----------
   Alles spielt auf demselben gezeichneten Laptop wie ordnerSpiel: echte Fenster, echte Ordner, Rechtsklick, Doppelklick, Ziehen.
   Regeln: kaum Text (den Auftrag sagt das Tier über das Feld `auftrag`), eine Handlung auf einmal, sofort sichtbare Folge,
   kleine Belohnungs-Effekte („Zack!“, „Raus!“), Fehler = kurzes rotes Blitzen + Grund in einem Satz. */

const LP_UHR=()=>{const t=new Date();return`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`};
const LP_ART={"Bilder":"b","Videos":"v","Musik":"m","Dokumente":"d"};
const lpOrdnerArt=pfad=>LP_ART[pfad[0]]||"x";
const lpZuf=a=>a[Math.floor(Math.random()*a.length)];
/* Laptop-Rahmen: innen = Inhalt des Bildschirms */
const lpDots=(i,n)=>`<span class="lp-dots" aria-label="${Math.min(i+1,n)} von ${n}">${Array.from({length:n},(_,k)=>`<i class="${k<i?"ok":k===i?"jetzt":""}"></i>`).join("")}</span>`;
function laptop(innen,{leiste="",cls="",fort=null}={}){return`<div class="lp-szene"><div class="os-buehne ${cls}"><div class="os-kamera"></div><div class="os-schirm lp${lpMitAuftrag()}" id="oss">
  ${LP_HIMMEL}${lpAuftrag()}${innen}
  <div class="os-leiste"><i class="os-start"></i><i class="os-app a1"></i><i class="os-app a2"></i><span class="os-rest" id="osr">${leiste}</span>${fort?lpDots(fort[0],fort[1]):""}<b class="os-uhr">${LP_UHR()}</b></div></div></div>${LP_TISCH}</div>${MLD}`}
/* Runden-Auftrag in die Leiste oben schreiben (ersetzt die zweite Zeile im Bildschirm) */
const lpSetze=(el,html)=>{const p=el.querySelector(".lp-auftrag p");if(p&&html){p.innerHTML=lpDateiChips(html);return true}return false};
/* Effekte auf dem Bildschirm */
function lpFx(el){const s=el.querySelector("#oss");
  const rel=e=>{const a=s.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:r.left-a.left+r.width/2,y:r.top-a.top+r.height/2}};
  const fx={schirm:s,rel,
    pop(x,y,t,farbe){const p=document.createElement("b");p.className="os-pop";p.textContent=t;p.style.top=y+"px";if(farbe)p.style.color=farbe;s.append(p);
      const h=p.offsetWidth/2+8;p.style.left=Math.max(h,Math.min(s.clientWidth-h,x))+"px";setTimeout(()=>p.remove(),900)},   // nicht über den Rand (04.12.2026)
    popAn(e,t,farbe,dx=0,dy=-34){const p=rel(e);fx.pop(p.x+dx,p.y+dy,t,farbe)},
    jubel(e,t){fx.popAn(e,t||lpZuf(["Zack!","Top!","Sauber!","Bäm!","Genau!"]),"#0f7a5f")},
    nein(e,t="Nein!"){fx.popAn(e,t,"#c23b2e");fx.blitz();if(e)fx.wackel(e)},
    banner(t){const b=document.createElement("div");b.className="os-banner";b.textContent=t;s.append(b);setTimeout(()=>b.remove(),1700)},
    blitz(){s.classList.remove("blitz");void s.offsetWidth;s.classList.add("blitz")},
    wackel(e){e.classList.remove("nein");void e.offsetWidth;e.classList.add("nein")},
    hopp(e){e.classList.remove("hopp");void e.offsetWidth;e.classList.add("hopp")},
    leiste(t){const r=el.querySelector("#osr");if(r)r.textContent=t},
    sag(ok,html){meldung(el,ok,html)},
    still(){const m=el.querySelector(".mld");if(m){m.className="mld";m.innerHTML=""}}};
  return fx}
/* Symbole */
/* Dateinamen nur an sinnvollen Stellen umbrechen: nach „-“ und vor der Endung */
const lpName=n=>esc(n).replace(/-/g,"-<wbr>").replace(/\.(?=[^.]*$)/,"<wbr>.");
const lpDatei=(name,attr="",zusatz="")=>`<button class="lp-icon datei" ${attr}><span class="lp-i">${dateiBild(name)}${zusatz}</span><span class="lp-n">${lpName(name)}</span></button>`;
const lpOrdner=(name,art,attr="")=>`<button class="lp-icon ordner" ${attr}><span class="lp-i">${ordnerBild(art)}</span><span class="lp-n">${esc(name)}</span></button>`;
const LP_PC='<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="5" width="18" height="11" rx="1.5" fill="#4a8fe6"/><path d="M8 20h8M12 16v4" stroke="#4a5068" stroke-width="2"/></svg>';
const LP_STICK='<svg viewBox="0 0 64 64"><rect x="18" y="22" width="28" height="36" rx="6" fill="#2f6fd6"/><rect x="24" y="6" width="16" height="18" rx="2" fill="#c9cfdd"/><rect x="28" y="11" width="3" height="5" fill="#8a91a8"/><rect x="33" y="11" width="3" height="5" fill="#8a91a8"/><rect x="24" y="34" width="16" height="6" rx="3" fill="#fff" opacity=".7"/></svg>';
const LP_KORB=(voll)=>`<svg viewBox="0 0 64 64"><path d="M14 18 H50 L46 58 Q45.5 61 42 61 H22 Q18.5 61 18 58Z" fill="#dfe4ee" stroke="#9aa3b5" stroke-width="2"/><path d="M24 26 V52 M32 26 V52 M40 26 V52" stroke="#b9c0d0" stroke-width="2.5" stroke-linecap="round"/>${voll?'<path d="M20 18 Q24 8 32 12 Q40 6 46 18Z" fill="#f2c94c" stroke="#d9a400" stroke-width="1.5"/>':""}<rect x="10" y="13" width="44" height="6" rx="3" fill="#b9c0d0"/><rect x="26" y="8" width="12" height="5" rx="2" fill="#b9c0d0"/></svg>`;
/* Fenster */
const lpFenster=(titel,ico,inhalt,{pfad="",cls="",fuss="",id="",farbe=""}={})=>`<div class="lw ${cls}"${id?` id="${id}"`:""}${farbe?` style="--wf:${farbe}"`:""}><div class="lw-kopf"><span class="lw-ico">${ico}</span><b>${esc(titel)}</b><i class="lw-kn"><u></u><u></u><u class="x"></u></i></div>${pfad}<div class="lw-inhalt">${inhalt}</div>${fuss}</div>`;
const lpPfad=(teile,{klick=false,zurueck=false}={})=>`<div class="lw-pfad">${zurueck?`<button class="lw-zur" id="lwzur" ${teile.length?"":"disabled"} aria-label="Zurück">‹</button>`:""}<span class="lw-crumbs"><span class="lw-c pc"${klick?' data-c="0"':""}>${LP_PC} Dieser PC</span>${teile.map((t,k)=>`<i>›</i><span class="lw-c"${klick?` data-c="${k+1}"`:""}>${ordnerBild(LP_ART[teile[0]]||"x").replace('<svg','<svg width="18" height="15"')} ${esc(t)}</span>`).join("")}</span></div>`;

/* Ziehen mit Feder, Neigung und Ziel-Erkennung. beimLoslassen(ziel) gibt true zurück, wenn das Element verschwindet. */
function lpZiehbar(f,{ziele,beimLoslassen,beiKlick}){
  /* Seit 04.12.2026 (Talib: Ziehen „nicht eindeutig genug“): Beim Anfassen leuchten alle Ziele gestrichelt auf.
     Als Treffer zählt auch, wenn nur die Datei (nicht die Maus) über dem Ziel ist. Lässt man daneben los, kommt ein Hinweis. */
  let z=null,ueber=null,dx=0,dy=0,neig=0,raf=0,an=[];
  const setze=()=>{f.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${neig}deg) scale(${z?1.08:1})`};
  const tick=()=>{neig*=.82;setze();if(z||Math.abs(neig)>.2)raf=requestAnimationFrame(tick)};
  const drin=(o,e)=>{const r=o.getBoundingClientRect();return e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-24&&e.clientY<r.bottom+24};
  const deckung=o=>{const a=f.getBoundingClientRect(),r=o.getBoundingClientRect(),w=Math.min(a.right,r.right)-Math.max(a.left,r.left),h=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);
    return w>0&&h>0?w*h/Math.max(1,a.width*a.height):0};
  const treffer=e=>{const zs=ziele().filter(o=>o!==f&&!o.contains(f));const d=zs.find(o=>drin(o,e));if(d)return d;
    let best=null,b=.3;zs.forEach(o=>{const q=deckung(o);if(q>b){b=q;best=o}});return best};
  const leuchtAus=()=>{an.forEach(o=>o.classList.remove("lp-ziel","offen"));an=[];f.closest(".os-schirm")?.classList.remove("lp-zieht")};
  f.style.touchAction="none";
  f.addEventListener("pointerdown",e=>{if(f.dataset.aus||e.button>0)return;e.preventDefault();z={x:e.clientX-dx,y:e.clientY-dy,lx:e.clientX,sx:e.clientX,sy:e.clientY};
    f.setPointerCapture(e.pointerId);f.classList.add("zieht");f.closest(".lw")?.classList.add("lw-frei");cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)});
  f.addEventListener("pointermove",e=>{if(!z)return;dx=e.clientX-z.x;dy=e.clientY-z.y;neig=Math.max(-12,Math.min(12,neig+(e.clientX-z.lx)*.5));z.lx=e.clientX;
    if(!an.length&&Math.hypot(e.clientX-z.sx,e.clientY-z.sy)>6){an=ziele().filter(o=>o!==f&&!o.contains(f));an.forEach(o=>o.classList.add("lp-ziel"));f.closest(".os-schirm")?.classList.add("lp-zieht")}
    const t=treffer(e);if(t!==ueber){ueber?.classList.remove("offen");ueber=t;t?.classList.add("offen")}});
  const zurueck=()=>{const vx=dx,vy=dy;dx=0;dy=0;neig=0;setze();f.animate([{transform:`translate3d(${vx}px,${vy}px,0)`},{transform:"translate3d(0,0,0)"}],{duration:420,easing:"cubic-bezier(.3,1.5,.5,1)"})};
  const daneben=()=>{const s=f.closest(".os-schirm");if(!s)return;const a=s.getBoundingClientRect(),r=f.getBoundingClientRect();
    const p=document.createElement("b");p.className="os-pop lp-daneben";p.textContent="Zieh bis auf das Ziel!";p.style.left=(r.left-a.left+r.width/2)+"px";p.style.top=(r.top-a.top-20)+"px";s.append(p);setTimeout(()=>p.remove(),1600)};
  const los=e=>{if(!z)return;const weit=Math.hypot(e.clientX-z.sx,e.clientY-z.sy);z=null;f.classList.remove("zieht");setTimeout(()=>f.closest(".lw")?.classList.remove("lw-frei"),450);const t=ueber||(weit>=6?treffer(e):null);ueber=null;leuchtAus();
    if(weit<6&&beiKlick){zurueck();beiKlick(e);return}
    if(!t&&weit>=40)daneben();
    const r=t?beimLoslassen(t):false;if(r!==true&&r!=="halten")zurueck()};
  f.addEventListener("pointerup",los);f.addEventListener("pointercancel",los);
  return{zurueck,einsaugen(t,cb){f.dataset.aus=1;const a=f.getBoundingClientRect(),b=t.getBoundingClientRect(),st=f.style.transform||"";
    const zx=b.left+b.width/2-(a.left+a.width/2),zy=b.top+b.height/2-(a.top+a.height/2);
    f.animate([{transform:st,opacity:1},{transform:`${st} translate(${zx*.55}px,${zy*.55-26}px) scale(.7) rotate(-8deg)`,opacity:1,offset:.55},{transform:`${st} translate(${zx}px,${zy}px) scale(.12) rotate(-16deg)`,opacity:0}],
      {duration:420,easing:"cubic-bezier(.45,0,.55,1)",fill:"forwards"}).onfinish=()=>cb&&cb()}}}

/* Rechtsklick-Menü (auch langes Drücken auf dem iPad) */
function lpRechtsklick(e,fn){let t=0;
  e.addEventListener("contextmenu",ev=>{ev.preventDefault();ev.stopPropagation();fn(ev.clientX,ev.clientY)});
  e.addEventListener("pointerdown",ev=>{if(ev.pointerType==="mouse")return;t=setTimeout(()=>fn(ev.clientX,ev.clientY),550)});
  ["pointerup","pointercancel","pointermove"].forEach(n=>e.addEventListener(n,()=>clearTimeout(t)))}
function lpMenue(fx,x,y,punkte,wahl){fx.schirm.querySelectorAll(".lp-menue").forEach(m=>m.remove());
  const m=document.createElement("div");m.className="lp-menue";const a=fx.schirm.getBoundingClientRect();
  m.innerHTML=punkte.map(p=>p==="-"?"<hr>":`<button data-p="${p.id}"><span>${p.ico||""}</span>${p.t}${p.sub?"<em>›</em>":""}</button>`).join("");
  fx.schirm.append(m);m.style.left=Math.min(x-a.left,a.width-m.offsetWidth-8)+"px";m.style.top=Math.min(y-a.top,a.height-m.offsetHeight-40)+"px";
  m.querySelectorAll("[data-p]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();const p=punkte.find(q=>q.id===b.dataset.p);
    if(p.sub){const r=b.getBoundingClientRect();lpMenue(fx,r.right-4,r.top,p.sub,wahl);return}m.remove();wahl(p.id)});
  setTimeout(()=>document.addEventListener("pointerdown",function weg(ev){if(!m.contains(ev.target)&&!ev.target.closest(".lp-menue")){fx.schirm.querySelectorAll(".lp-menue").forEach(x=>x.remove());document.removeEventListener("pointerdown",weg)}}),0);
  return m}
const LP_MI={offen:"📂",kopie:"📄",ausschn:"✂️",umben:"✏️",loesch:"🗑️",neu:"➕",ordner:"📁",text:"📝",einf:"📋"};

/* Inhalt eines geöffneten Programms (für Endungs-Doktor) */
const LP_PROG={".mp4":["Video-Player","video"],".jpg":["Fotos","foto"],".mp3":["Musik-Player","musik"],".docx":["Word","text"]};
function lpProgInhalt(art){
  if(art==="video")return`<div class="pg-video"><div class="pg-play">▶</div><div class="pg-bar"><i></i></div></div>`;
  if(art==="foto")return`<div class="pg-foto"><svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#bfe3ff"/><circle cx="92" cy="18" r="9" fill="#ffd54a"/><path d="M0 70 L35 30 L60 55 L80 38 L120 70Z" fill="#5fb38a"/><path d="M50 62 q6-14 12 0" fill="#fff"/></svg></div>`;
  if(art==="musik")return`<div class="pg-musik">${"<i></i>".repeat(9)}</div>`;
  return`<div class="pg-text"><b>Aufstellung Samstag</b>${"<i></i>".repeat(5)}</div>`}

/* ===== 1. Endungs-Doktor: kaputte Datei, die richtige Endung draufziehen ===== */
function endungDoktor({titel,punkte=15,merke,auftrag,dateien,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ed=d.ed||0;const ENDS=Object.keys(LP_PROG);
  const zeichne=()=>{
    const fertig=d.ed>=dateien.length,D=dateien[d.ed]||{};
    el.innerHTML=laptop(`<div class="ed-feld">${fertig?`<div class="os-alles">Alle Dateien gehen wieder auf!</div>`
      :`<div class="ed-bett"><div class="ed-patient" id="edp"><span class="lp-i"><svg viewBox="0 0 64 76"><path d="M8 4 H42 L58 20 V70 Q58 74 54 74 H10 Q6 74 6 70 V8 Q6 4 10 4Z" fill="#eef0f5" stroke="#b9c0d0" stroke-width="1.5"/><path d="M42 4 V16 Q42 20 46 20 H58" fill="#e1e5ee" stroke="#b9c0d0" stroke-width="1.5"/>
          <path d="M20 29 l6 4 M26 29 l-6 4 M38 29 l6 4 M44 29 l-6 4" stroke="#6b7280" stroke-width="2.2" stroke-linecap="round"/><path d="M26 42 Q32 37 38 42" fill="none" stroke="#6b7280" stroke-width="2.2" stroke-linecap="round"/>
          <g transform="rotate(-24 46 54)"><rect x="34" y="50" width="26" height="9" rx="3" fill="#ffd9b0" stroke="#e8b27e"/><circle cx="44" cy="54.5" r=".9" fill="#e8b27e"/><circle cx="50" cy="54.5" r=".9" fill="#e8b27e"/></g>
          <text x="20" y="64" font-size="11" font-weight="700" fill="#9aa3b5" font-family="Fredoka,sans-serif">.???</text></svg></span>
        <span class="lp-n">${esc(D.name)}<b class="ed-loch">.???</b></span></div><div class="ed-decke"></div></div>
        <div class="ed-tablett"><span class="ed-t">💊 Medizin</span>${ENDS.map(e=>`<span class="ed-end" data-e="${e}" style="--f:${ENDUNG_FARBE[e.slice(1)]}"><i></i><b>${e}</b></span>`).join("")}</div>`}</div>
      <div class="ed-prog" id="edprog"></div>`,{leiste:fertig?"Alle wieder gesund":"Datei-Krankenhaus",fort:[d.ed,dateien.length]});
    if(fertig)return;
    const fx=lpFx(el),pat=el.querySelector("#edp"),prog=el.querySelector("#edprog");
    const versuch=(e,chip)=>{const [pname,part]=LP_PROG[e],ok=e===D.echt;
      prog.innerHTML=lpFenster(pname,"",ok?lpProgInhalt(part):`<div class="pg-fehler"><b>⚠</b><p>${pname} kann diese Datei nicht öffnen.</p></div>`,{cls:"auf"+(ok?"":" kaputt")});
      if(ok){chip.dataset.aus=1;chip.classList.add("weg");pat.querySelector(".lp-i").innerHTML=dateiBild("x"+e);pat.querySelector(".ed-loch").textContent=e;pat.classList.add("heil");fx.jubel(pat,"Geheilt!");
        for(let h=0;h<6;h++)setTimeout(()=>{const p=fx.rel(pat);fx.pop(p.x+(Math.random()-.5)*120,p.y-20-Math.random()*40,"❤","#ff6b8a")},h*90);
        d.ed++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ed>=dateien.length){fx.still();ctx.geschafft(punkte)}},1700)}
      else{fx.nein(pat,"Geht nicht!");setTimeout(()=>{prog.innerHTML=""},1300)}};
    el.querySelectorAll(".ed-end").forEach(c=>{const z=lpZiehbar(c,{ziele:()=>[pat],beimLoslassen:()=>{versuch(c.dataset.e,c);return c.dataset.e===D.echt},beiKlick:()=>versuch(c.dataset.e,c)})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ed>=dateien.length);ctx.pruefer=()=>{if(d.ed>=dateien.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh eine Endung auf die kaputte Datei.");return false};
  ctx.loesung=()=>{d.ed=dateien.length;zeichne()};
}}}

/* ===== 2. Endungs-Memory: Endung und Inhalt finden ===== */
function endungMemory({titel,punkte=10,merke,auftrag,paare,art="Memory"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  if(!d.mk||d.mk.length!==paare.length*2){d.mk=mischen(paare.flatMap((_,i)=>[i*2,i*2+1]));d.ok=[];ctx.speichern()}
  d.ok=d.ok||[];let offen=[],sperre=false;
  const karte=k=>{const [e,was,ico]=paare[k>>1];return k%2===0?`<b class="mm-end" style="--f:${ENDUNG_FARBE[e.replace(/^\./,"").split(" ")[0]]||"#6b7280"}">${esc(e)}</b>`:`<span class="mm-was"><i>${ico}</i>${esc(was)}</span>`};
  el.innerHTML=laptop(`<div class="mm-feld">${d.mk.map(k=>`<button class="mm-k${d.ok.includes(k>>1)?" auf fertig":""}" data-k="${k}"><span class="mm-in"><span class="mm-r" style="--mf:${["#ff8fab","#ffb347","#6fb1ff","#19b48f","#a98bff","#ff7a6b"][d.mk.indexOf(k)%6]}"></span><span class="mm-v">${karte(k)}</span></span></button>`).join("")}</div>`,{leiste:"Memory",fort:[d.ok.length,paare.length]});
  const fx=lpFx(el);
  el.querySelectorAll(".mm-k").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(sperre||b.classList.contains("auf"))return;
    b.classList.add("auf");offen.push(b);if(offen.length<2)return;
    const [a,c]=offen.map(x=>+x.dataset.k);
    if(a>>1===c>>1){d.ok.push(a>>1);ctx.speichern();offen.forEach(x=>{x.classList.add("fertig");fx.hopp(x)});fx.jubel(offen[1],"Paar!");offen=[];const dots=el.querySelector(".lp-dots");if(dots)dots.outerHTML=lpDots(d.ok.length,paare.length);
      if(d.ok.length>=paare.length)setTimeout(()=>ctx.geschafft(punkte),500)}
    else{sperre=true;offen.forEach(x=>fx.wackel(x));setTimeout(()=>{offen.forEach(x=>x.classList.remove("auf"));offen=[];sperre=false},900)}});
  ctx.fertig=()=>!!(d.ok.length>=paare.length);ctx.pruefer=()=>{if(d.ok.length>=paare.length){ctx.geschafft(punkte);return true}meldung(el,false,"Finde zuerst alle Paare.");return false};
  ctx.loesung=()=>{d.ok=paare.map((_,i)=>i);ctx.speichern();el.querySelectorAll(".mm-k").forEach(b=>b.classList.add("auf","fertig"))};
}}}

/* ===== 3. Eindringling: Ordner-Fenster, eine Datei gehört nicht hinein → rauswerfen ===== */
function eindringling({titel,punkte=10,merke,auftrag,runden,art="Finden"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ei=d.ei||0;
  const zeichne=()=>{
    const fertig=d.ei>=runden.length,R=runden[d.ei]||{};
    if(!fertig&&(!d.eo||d.eo.length!==R.dateien.length))d.eo=mischen(R.dateien.map((_,i)=>i));
    el.innerHTML=laptop(`<div class="ei-feld">${fertig?`<div class="os-alles">Alle Ordner sind sauber!</div>`
      :lpFenster(R.ordner.join(" › "),ordnerBild(LP_ART[R.ordner[0]]).replace("<svg",'<svg width="20" height="16"'),`<div class="lw-grid">${d.eo.map(i=>lpDatei(R.dateien[i],`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross",farbe:ORDNER_FARBE[LP_ART[R.ordner[0]]][0]})}</div>`,
      {leiste:fertig?"Alles ordentlich":"Finde den Eindringling",fort:[d.ei,runden.length]});
    if(fertig)return;
    const fx=lpFx(el);
    el.querySelectorAll(".lp-icon").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(i===0){b.dataset.aus=1;fx.jubel(b,"Raus!");b.animate([{transform:"none",opacity:1},{transform:"translate(260px,-160px) rotate(220deg) scale(.4)",opacity:0}],{duration:600,easing:"cubic-bezier(.4,0,.9,.6)",fill:"forwards"});
        d.ei++;d.eo=null;ctx.speichern();setTimeout(()=>{zeichne();if(d.ei>=runden.length)ctx.geschafft(punkte)},800)}
      else{ctx.fehler();fx.nein(b,"Passt doch!");fx.sag(false,`<b>${esc(R.dateien[i])}</b> gehört in diesen Ordner. Welche Endung passt <b>nicht</b>?`)}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ei>=runden.length);ctx.pruefer=()=>{if(d.ei>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Klick die Datei an, die nicht in den Ordner gehört.");return false};
  ctx.loesung=()=>{d.ei=runden.length;zeichne()};
}}}

/* ===== 4. Ordner-Reise: echtes Explorer-Fenster. Doppelklick öffnet, oben wächst der Pfad mit.
   modus "speichern": Datei im Zielordner speichern. modus "finden": Zieldatei doppelklicken. modus "raetsel": Hinweis-Dateien lesen, Codewort ins Schloss. ===== */
function ordnerReise({titel,punkte=10,merke,auftrag,baum,modus="speichern",ziel=[],datei="",hilfe=false,code="",art="Ordner"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  if(!Array.isArray(d.rp))d.rp=[];if(d.fertig==null)d.fertig=false;
  const knoten=p=>p.reduce((o,n)=>o&&o[n],baum);
  let auswahl=null,klickHinweis=0;
  const zeichne=(rein)=>{
    const hier=knoten(d.rp)||{},namen=Object.keys(hier).sort((a,b)=>(typeof hier[a]==="string")-(typeof hier[b]==="string")||a.localeCompare(b,"de",{numeric:true}));
    const naechster=hilfe&&!d.fertig&&ziel.slice(0,d.rp.length).every((n,k)=>n===d.rp[k])?ziel[d.rp.length]:null;
    const inhalt=namen.length?`<div class="lw-grid">${namen.map(n=>typeof hier[n]==="string"||hier[n]===null?lpDatei(n,`data-f="${esc(n)}"`):lpOrdner(n,lpOrdnerArt(d.rp.length?d.rp:[n]),`data-n="${esc(n)}"${n===naechster?' data-tipp="1"':""}`)).join("")}</div>`:`<p class="lw-leer">Dieser Ordner ist leer.</p>`;
    const fuss=modus==="speichern"?`<div class="lw-fuss"><span class="lw-mitnahme">${dateiBild(datei).replace("<svg",'<svg width="24"')} ${esc(datei)}</span><button class="btn" id="speich" ${d.fertig?"disabled":""}>Hier speichern</button></div>`
      :modus==="finden"?`<div class="lw-fuss lw-dk"><span class="lw-maus" aria-hidden="true">🖱️</span><span><b>Doppelklick</b> = Ordner oder Datei öffnen</span></div>`
      :modus==="raetsel"?`<div class="lw-fuss"><span class="lw-schloss">🔒 Codewort</span><input type="text" id="cw" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(d.v||"")}" placeholder="…"><button class="btn" id="cwok">Öffnen</button></div>`:"";
    el.innerHTML=laptop(`<div class="rs-feld">${lpFenster(d.rp.length?d.rp[d.rp.length-1]:"Dieser PC",LP_PC,inhalt,{pfad:lpPfad(d.rp,{zurueck:true}),cls:"auf gross"+(rein?" rein":""),fuss,farbe:d.rp.length?ORDNER_FARBE[lpOrdnerArt(d.rp)][0]:"#6fb1ff"})}<div class="ed-prog" id="txt"></div></div>`,
      {leiste:modus==="speichern"?`Speichere: ${datei}`:modus==="finden"?`Suche: ${datei}`:"Folge den Hinweisen"});
    const fx=lpFx(el);
    el.querySelector("#lwzur").onclick=()=>{if(!d.rp.length)return;d.rp.pop();ctx.speichern();zeichne(true)};
    el.querySelectorAll("[data-n]").forEach(b=>{
      b.ondblclick=()=>{d.rp.push(b.dataset.n);ctx.speichern();zeichne(true)};
      /* Seit 04.12.2026 (Talib: Doppelklick nicht klar): zweiter einzelner Klick auf das schon markierte Symbol öffnet auch; erster Klick zeigt sofort „Doppelklick!“ */
      b.onclick=e=>{const schon=b.classList.contains("an");el.querySelectorAll(".lp-icon.an").forEach(x=>x.classList.remove("an"));b.classList.add("an");
        if(e.pointerType!=="mouse"&&e.detail===1&&matchMedia("(pointer:coarse)").matches){d.rp.push(b.dataset.n);ctx.speichern();zeichne(true);return}
        if(schon&&e.detail===1){d.rp.push(b.dataset.n);ctx.speichern();zeichne(true);return}
        if(e.detail===1&&klickHinweis++<3)fx.popAn(b,"Doppelklick!","#2f6fd6")}});
    el.querySelectorAll("[data-f]").forEach(b=>{const n=b.dataset.f;
      const oeffne=()=>{if(modus==="finden"){if(d.rp.join("/")===ziel.join("/")&&n===datei){if(!d.fertig){d.fertig=true;ctx.speichern();fx.jubel(b,"Gefunden!");ctx.geschafft(punkte)}}else{ctx.fehler();fx.nein(b,"Falsche Datei")}}
        else if(modus==="raetsel"&&typeof hier[n]==="string"){el.querySelector("#txt").innerHTML=lpFenster(n,"📝",`<p class="pg-notiz">${hier[n]}</p>`,{cls:"auf"})}};
      b.ondblclick=oeffne;b.onclick=e=>{const schon=b.classList.contains("an");el.querySelectorAll(".lp-icon.an").forEach(x=>x.classList.remove("an"));b.classList.add("an");
        if(matchMedia("(pointer:coarse)").matches||(schon&&e.detail===1))return oeffne();
        if(e.detail===1&&modus!=="speichern")fx.popAn(b,"Doppelklick zum Öffnen!","#2f6fd6")}});
    const sp=el.querySelector("#speich");if(sp)sp.onclick=()=>{if(d.fertig)return;
      if(d.rp.join("/")===ziel.join("/")){d.fertig=true;ctx.speichern();sp.disabled=true;
        const grid=el.querySelector(".lw-grid")||el.querySelector(".lw-inhalt");grid.insertAdjacentHTML(grid.classList.contains("lw-grid")?"beforeend":"afterbegin",lpDatei(datei,'data-neu="1"'));
        const neu=el.querySelector("[data-neu]");neu.classList.add("plopp");fx.jubel(neu,"Gespeichert!");setTimeout(()=>ctx.geschafft(punkte),500)}
      else{ctx.fehler();fx.nein(sp,"Falscher Ordner");fx.sag(false,d.rp.length?`Hier nicht. Der Weg ist: <b>${ziel.join(" › ")}</b>`:"Öffne zuerst einen Ordner mit Doppelklick.")}};
    const cw=el.querySelector("#cw");if(cw){cw.oninput=()=>{d.v=cw.value;ctx.speichern()};
      const pruef=()=>{const v=(d.v||"").trim().toUpperCase();if(!v)return;if(v===code){if(!d.fertig){d.fertig=true;ctx.speichern();fx.banner("Schrank offen! 🏆");ctx.geschafft(punkte)}}else if(d.falsch!==v){d.falsch=v;ctx.fehler();fx.nein(cw,"Falsch")}else fx.nein(cw,"Falsch")};
      el.querySelector("#cwok").onclick=pruef;cw.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();pruef()}}}
  };
  zeichne();
  ctx.fertig=()=>!!(d.fertig);ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(punkte);return true}
    meldung(el,false,modus==="speichern"?"Öffne den richtigen Ordner und tippe auf „Hier speichern“.":modus==="finden"?"Öffne die Ordner bis zur Datei. Dann Doppelklick auf die Datei.":"Folge den Hinweisen. Das Codewort steht in der letzten Datei.");return false};
  ctx.loesung=()=>{d.rp=modus==="raetsel"?[]:ziel.slice();if(modus==="raetsel")d.v=code;zeichne()};
}}}

/* ===== 5. Pfad-Detektiv: auf den Ordner im Pfad tippen, in dem die Datei direkt liegt ===== */
function pfadDetektiv({titel,punkte=10,merke,auftrag,pfad,datei,baum,art="Pfad"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Seit 02.12.2026 (23 Uhr, Talib: „undeutlich“): Der Pfad steht groß als Kette aus Ordnern, am Ende die Datei.
     Man tippt den Ordner an, in dem sie liegt. Er öffnet sich darunter: Liegt sie dort, fliegt sie hinein. Sonst sieht man: hier nicht. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.pz=d.pz??null;
  const farbe=k=>ORDNER_FARBE[lpOrdnerArt(pfad)]?.[0]||"#6fb1ff";
  const zeichne=()=>{const k=d.pz,ok=k===pfad.length;
    const inhalt=k==null?`<p class="pk-leer">👆 Tippe oben auf einen Ordner.</p>`:(()=>{const o=pfad.slice(0,k).reduce((a,n)=>a&&a[n],baum)||{},n=Object.keys(o).filter(x=>x!==datei);
        return`<div class="lw-grid">${n.map(x=>typeof o[x]==="string"?lpDatei(x):lpOrdner(x,lpOrdnerArt(pfad))).join("")}${ok?lpDatei(datei,'id="pkneu"'):""}</div>${ok?"":`<p class="pk-nicht">Hier ist <b>${esc(datei)}</b> nicht.</p>`}`})();
    el.innerHTML=laptop(`<div class="pk-feld">
      <div class="pk-kette">${[["💻","Dieser PC"],...pfad.map(n=>["📁",n])].map(([ico,n],i)=>`<button class="pk-glied${d.pz===i?" an":""}${ok&&i===pfad.length?" richtig":""}" data-c="${i}">${i?ordnerBild(lpOrdnerArt(pfad)):LP_PC.replace(/width="18" height="18"/,'width="40" height="40"')}<span>${esc(n)}</span></button><i class="pk-pfeil">›</i>`).join("")}
        <span class="pk-datei${ok?" weg":""}" id="pkd">${dateiBild(datei)}<span>${esc(datei)}</span></span></div>
      ${lpFenster(k==null?"…":k===0?"Dieser PC":pfad[k-1],k==null?"📂":k===0?LP_PC:ordnerBild(lpOrdnerArt(pfad)).replace("<svg",'<svg width="20" height="16"'),inhalt,{cls:"auf gross pk-fenster",farbe:k?farbe():"#6fb1ff"})}</div>`,{leiste:"Pfad lesen"});
    const fx=lpFx(el);
    el.querySelectorAll(".pk-glied").forEach(c=>c.onclick=()=>{if(d.pz===pfad.length)return;const i=+c.dataset.c;d.pz=i;ctx.speichern();
      if(i===pfad.length){const quelle=el.querySelector("#pkd").getBoundingClientRect();zeichne();
        const neu=el.querySelector("#pkneu"),ziel=neu.getBoundingClientRect();
        neu.animate([{transform:`translate(${quelle.left-ziel.left}px,${quelle.top-ziel.top}px) scale(1.2)`},{transform:"none"}],{duration:600,easing:"cubic-bezier(.3,1.2,.5,1)"});
        fx.jubel(el.querySelector(".pk-glied.richtig"),"Da liegt sie!");setTimeout(()=>ctx.geschafft(punkte),700)}
      else{zeichne();ctx.fehler();fx.nein(el.querySelectorAll(".pk-glied")[i],"Hier nicht!")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.pz===pfad.length);ctx.pruefer=()=>{if(d.pz===pfad.length){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe oben den Ordner an, in dem die Datei liegt.");return false};
  ctx.loesung=()=>{d.pz=pfad.length;zeichne()};
}}}

/* ===== 6. Ordner-Tiefe: Ordner öffnen sich wie Schachteln ineinander, dann die Zahl antippen ===== */
function ordnerTiefe({titel,punkte=10,merke,auftrag,pfad,datei,antwort,art="Zählen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  
  const schachtel=k=>k>=pfad.length?`<div class="tf-datei">${dateiBild(datei).replace("<svg",'<svg width="40"')}<span>${esc(datei)}</span></div>`
    :`<div class="tf-box" style="--f:${["#ff8fab","#ffb347","#a98bff","#6fb1ff","#19b48f"][k%5]}"><span class="tf-name">${ordnerBild(["b","v","m","d","x"][k%5]).replace("<svg",'<svg width="22" height="18"')} ${esc(pfad[k])}</span>${schachtel(k+1)}</div>`;
  el.innerHTML=laptop(`<div class="tf-feld"><div class="tf-pc">${LP_PC} Dieser PC${schachtel(0)}</div>
    <div class="tf-rechts"><div class="tf-frage"><b>Wie viele Ordner</b> musst du öffnen?</div><div class="tf-zahlen">${[2,3,4,5,6].map(z=>`<button class="tf-z" data-z="${z}">${z}</button>`).join("")}</div></div></div>`,{leiste:"Zähl die Ordner"});
  const fx=lpFx(el);
  el.querySelectorAll(".tf-box").forEach((b,k)=>b.style.animationDelay=(k*.35)+"s");
  if(d.ok)el.querySelector(`[data-z="${antwort}"]`).classList.add("richtig");
  el.querySelectorAll(".tf-z").forEach(b=>b.onclick=()=>{if(d.ok)return;
    if(+b.dataset.z===antwort){d.ok=true;ctx.speichern();b.classList.add("richtig");fx.jubel(b,"Genau!");
      el.querySelectorAll(".tf-name").forEach((n,k)=>setTimeout(()=>{n.dataset.n=k+1;n.classList.add("gezaehlt")},k*250));setTimeout(()=>ctx.geschafft(punkte),pfad.length*250+300)}
    else{ctx.fehler();fx.nein(b);fx.sag(false,"Zähl nur die farbigen Ordner. „Dieser PC“ und die Datei zählen nicht.")}});
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe auf die richtige Zahl.");return false};
  ctx.loesung=()=>{el.querySelector(`[data-z="${antwort}"]`).click()};
}}}

/* ===== 7. Such-Blitz: EIN Suchfeld. Was nicht passt, fliegt weg. Antwort per Antippen (Datei oder Zahl) ===== */
function suchBlitz({titel,punkte=15,merke,auftrag,dateien,fragen,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.sb=d.sb||0;d.q=d.q||"";
  const zeichne=()=>{
    const fertig=d.sb>=fragen.length,F=fragen[d.sb]||{};
    el.innerHTML=laptop(`<div class="sb-feld">${fertig?`<div class="os-alles">Such-Profi!</div>`:`
      <div class="sb-frage">${F.frage}</div>
      ${lpFenster("Alle Dateien","🔍",`<div class="lw-grid klein" id="sbg">${dateien.map((n,i)=>lpDatei(n,`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross",pfad:`<div class="lw-pfad"><span class="sb-suche">🔍 <input type="text" id="sbq" placeholder="Suchen …" autocomplete="off" spellcheck="false" value="${esc(d.q)}"></span><span class="sb-zahl" id="sbz"></span></div>`})}
      ${F.zahl?`<div class="tf-zahlen sb-z">${F.optionen.map(z=>`<button class="tf-z" data-z="${z}">${z}</button>`).join("")}</div>`:""}`}</div>`,{leiste:fertig?"Fertig":"Suchen",fort:[d.sb,fragen.length]});
    if(fertig)return;
    if(lpSetze(el,F.frage))el.querySelector(".sb-frage")?.remove();
    const fx=lpFx(el),q=el.querySelector("#sbq"),icons=[...el.querySelectorAll("#sbg .lp-icon")];
    const filter=()=>{const s=d.q.trim().toLowerCase();let n=0;icons.forEach(b=>{const t=dateien[+b.dataset.i].toLowerCase().includes(s)||!s;b.classList.toggle("weg",!t);if(t)n++;if(t&&s)b.classList.add("treffer");else b.classList.remove("treffer")});
      el.querySelector("#sbz").textContent=s?`${n} ${n===1?"Treffer":"Treffer"}`:""};
    q.oninput=()=>{d.q=q.value;ctx.speichern();filter()};filter();setTimeout(()=>q.focus(),50);
    const weiter=(b)=>{fx.jubel(b,"Richtig!");d.sb++;d.q="";ctx.speichern();setTimeout(()=>{zeichne();if(d.sb>=fragen.length)ctx.geschafft(punkte)},700)};
    icons.forEach(b=>b.onclick=()=>{if(F.zahl)return;const n=dateien[+b.dataset.i];
      if(F.antwort.includes(n))weiter(b);else{ctx.fehler();fx.nein(b);fx.sag(false,F.tipp||"Das ist nicht die gesuchte Datei.")}});
    el.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{if(String(b.dataset.z)===String(F.antwort[0]))weiter(b);else{ctx.fehler();fx.nein(b);fx.sag(false,F.tipp||"Zähl die Treffer noch einmal.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sb>=fragen.length);ctx.pruefer=()=>{if(d.sb>=fragen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Benutze das Suchfeld und beantworte die Frage.");return false};
  ctx.loesung=()=>{d.sb=fragen.length;zeichne()};
}}}

/* ===== 8. Sortier-Detektiv: Explorer-Liste, Spaltenkopf anklicken sortiert (mit Animation), dann die Datei oben antippen ===== */
function sortDetektiv({titel,punkte=15,merke,auftrag,dateien,fragen,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.sd=d.sd||0;let sort=null,ab=true,fehlR=0;const maxG=Math.max(...dateien.map(x=>x[4]));
  const zeichne=()=>{
    const fertig=d.sd>=fragen.length,F=fragen[d.sd]||{};
    const rf=[...dateien];if(sort==="n")rf.sort((a,b)=>a[0].localeCompare(b[0]));if(sort==="d")rf.sort((a,b)=>b[2]-a[2]);if(sort==="g")rf.sort((a,b)=>b[4]-a[4]);if(sort&&!ab)rf.reverse();
    const kopf=(k,t,ico)=>`<button class="sd-h${sort===k?" an":""}${fehlR>=2&&F.spalte===k?" tipp":""}" data-s="${k}">${ico} ${t}${sort===k?(ab?" ▼":" ▲"):""}</button>`;
    el.innerHTML=laptop(`<div class="sb-feld">${fertig?`<div class="os-alles">Detektiv-Arbeit erledigt!</div>`:`
      <div class="sb-frage">${F.frage}</div>
      ${lpFenster("Dateien vom Trainer","📁",`<div class="sd-tab"><div class="sd-kopf">${kopf("n","Name","🔤")}${kopf("d","Geändert am","📅")}${kopf("g","Größe","⚖️")}</div>
        ${rf.map(x=>`<button class="sd-z" data-n="${esc(x[0])}"><span class="sd-n">${dateiBild(x[0]).replace("<svg",'<svg width="20"')} ${esc(x[0])}</span><span class="sd-d">${x[1]}</span><span class="sd-g"><i style="width:${Math.max(4,Math.round(Math.log10(x[4]+1)/Math.log10(maxG+1)*100))}%"></i>${x[3]}</span></button>`).join("")}</div>`,{cls:"auf gross"})}`}</div>`,
      {leiste:fertig?"Fertig":"Detektiv",fort:[d.sd,fragen.length]});
    if(fertig)return;
    const fx=lpFx(el);
    if(lpSetze(el,F.frage))el.querySelector(".sb-frage")?.remove();
    el.querySelectorAll(".sd-h").forEach(h=>h.onclick=()=>{const k=h.dataset.s;
      const vorher=new Map([...el.querySelectorAll(".sd-z")].map(z=>[z.dataset.n,z.getBoundingClientRect().top]));
      if(sort===k)ab=!ab;else{sort=k;ab=true}zeichne();
      el.querySelectorAll(".sd-z").forEach(z=>{const v=vorher.get(z.dataset.n),n=z.getBoundingClientRect().top;if(v!=null&&v!==n)z.animate([{transform:`translateY(${v-n}px)`},{transform:"none"}],{duration:450,easing:"cubic-bezier(.3,1.2,.5,1)"})})});
    el.querySelectorAll(".sd-z").forEach(z=>z.onclick=()=>{if(z.dataset.n===F.antwort){fx.jubel(z,"Erwischt!");d.sd++;fehlR=0;ctx.speichern();setTimeout(()=>{sort=null;zeichne();if(d.sd>=fragen.length)ctx.geschafft(punkte)},700)}
      else{ctx.fehler();fehlR++;fx.nein(z);fx.sag(false,fehlR>=2?`Tipp oben auf <b>${{n:"Name",d:"Geändert am",g:"Größe"}[F.spalte]}</b>. Dann steht die Antwort ganz oben.`:"Nicht raten: Sortier zuerst die Liste.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sd>=fragen.length);ctx.pruefer=()=>{if(d.sd>=fragen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Sortier die Liste und tippe auf die gesuchte Datei.");return false};
  ctx.loesung=()=>{d.sd=fragen.length;zeichne()};
}}}

/* ===== 9. Namen-Check: Karten-Stapel, 👍 guter Name / 👎 schlechter Name (Knopf oder Wischen) ===== */
function namenCheck({titel,punkte=10,merke,auftrag,karten,art="Entscheiden"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Karte oben in der Mitte, darunter zwei Kisten: links „Schlechter Name“, rechts „Guter Name“. Ziehen oder auf die Kiste tippen. */
  const d=ctx.daten.lp||(ctx.daten.lp={});if(!d.nr||d.nr.length!==karten.length){d.nr=mischen(karten.map((_,i)=>i));d.nk=0;ctx.speichern()}
  const kiste=g=>{const drin=d.nr.slice(0,d.nk).filter(i=>karten[i][1]===g);
    return`<button class="nc-kiste ${g?"gut":"schlecht"}" data-g="${g?1:0}" aria-label="${g?"Guter Name":"Schlechter Name"}">
      <span class="nc-hier">${drin.map((i,k)=>`<i style="--r:${(k%3-1)*9}deg;--x:${(k%4)*18-27}px">${dateiBild(karten[i][0],{gesicht:false})}</i>`).join("")}</span>
      <span class="nc-front"><b>${g?"👍 Guter Name":"👎 Schlechter Name"}</b>${drin.length?`<em>${drin.length}</em>`:""}</span></button>`};
  const zeichne=()=>{const fertig=d.nk>=karten.length,i=d.nr[d.nk];
    el.innerHTML=laptop(`<div class="nc-feld"><div class="nc-mitte">${fertig?`<div class="os-alles">Namen-Profi!</div>`:`<div class="nc-karte" id="nck"><span class="nc-bild">${dateiBild(karten[i][0])}</span><b>${lpName(karten[i][0])}</b></div>`}</div>
      <div class="nc-kisten">${kiste(false)}${kiste(true)}</div></div>`,{leiste:fertig?"Fertig":"Verrät der Name, was drin ist?",fort:[d.nk,karten.length]});
    if(fertig)return;
    const fx=lpFx(el),k=el.querySelector("#nck"),abl=[...el.querySelectorAll(".nc-kiste")];let z=null;
    const urteil=(gut,box)=>{if(k.dataset.aus)return false;
      if(gut===karten[i][1]){d.nk++;ctx.speichern();fx.jubel(box,gut?"Guter Name!":"Stimmt!");z.einsaugen(box.querySelector(".nc-hier"),()=>{zeichne();if(d.nk>=karten.length)ctx.geschafft(punkte)});return true}
      ctx.fehler();fx.nein(box,gut?"Unklar!":"Der ist gut!");fx.wackel(k);fx.sag(false,gut?"Bei diesem Namen weiß man nicht, was in der Datei ist.":"Dieser Name verrät, was drin ist. Das ist gut!");return false};
    z=lpZiehbar(k,{ziele:()=>abl,beimLoslassen:t=>urteil(t.dataset.g==="1",t)});
    abl.forEach(b=>b.onclick=()=>urteil(b.dataset.g==="1",b));
  };
  zeichne();
  ctx.fertig=()=>!!(d.nk>=karten.length);ctx.pruefer=()=>{if(d.nk>=karten.length){ctx.geschafft(punkte);return true}meldung(el,false,"Sortiere jede Datei: guter oder schlechter Name?");return false};
  ctx.loesung=()=>{d.nk=karten.length;zeichne()};
}}}

/* ===== 10. Umbenennen wie echt: Rechtsklick → Umbenennen → tippen → Enter ===== */
function umbenennen({titel,punkte=15,merke,auftrag,runden,art="Umbenennen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.ub=d.ub||0;
  const zeichne=()=>{const fertig=d.ub>=runden.length,R=runden[d.ub]||{};
    const prog={jpg:["Fotos","#e8668a"],mp4:["Video-Player","#e5743f"],docx:["Word","#4a8fe6"]}[R.start&&R.start.split(".").pop()]||["Vorschau","#6fb1ff"];
    el.innerHTML=laptop(`<div class="ub-feld">${fertig?`<div class="os-alles">Alles gut benannt!</div>`:`
      <div class="ub-oben">${lpFenster(prog[0]+" – Vorschau","👁️",`<div class="ub-bild">${R.bild||"📋"}</div><p class="ub-unter">${esc(R.was||"")}</p>`,{cls:"auf ub-fenster",farbe:prog[1]})}
        <div class="ub-pfeil">→</div>
        <div class="ub-platz">${lpDatei(d.neu||R.start,'id="ubd"')}</div></div>
      <ol class="ub-schritte"><li class="${d.us>=1?"ok":""}"><b>1</b>Rechtsklick auf die Datei</li><li class="${d.us>=2?"ok":""}"><b>2</b>„Umbenennen“ wählen</li><li class="${d.us>=3?"ok":""}"><b>3</b>Namen tippen + Enter</li></ol>`}</div>`,
      {leiste:fertig?"Fertig":"Umbenennen",fort:runden.length>1?[d.ub,runden.length]:null});
    if(fertig)return;
    const fx=lpFx(el),f=el.querySelector("#ubd"),schritt=n=>{d.us=n;el.querySelectorAll(".ub-schritte li").forEach((s,k)=>s.classList.toggle("ok",k<n))};
    f.onclick=()=>{f.classList.add("an")};
    f.ondblclick=()=>fx.popAn(f,"Rechtsklick!","#2f6fd6");
    lpRechtsklick(f,(x,y)=>{schritt(1);f.classList.add("an");lpMenue(fx,x,y,[{id:"offen",t:"Öffnen",ico:LP_MI.offen},{id:"kopie",t:"Kopieren",ico:LP_MI.kopie},{id:"umben",t:"Umbenennen",ico:LP_MI.umben},"-",{id:"loesch",t:"Löschen",ico:LP_MI.loesch}],
      id=>{if(id!=="umben"){fx.nein(f,"Nicht das");return}schritt(2);
        const lab=f.querySelector(".lp-n"),alt=R.start,punkt=alt.lastIndexOf(".");
        lab.innerHTML=`<input class="ub-in" value="${esc(alt)}" spellcheck="false" autocomplete="off">`;const inp=lab.querySelector("input");inp.focus();inp.setSelectionRange(0,R.endung?alt.length:Math.max(0,punkt));
        inp.onpointerdown=e=>e.stopPropagation();
        inp.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();const v=inp.value.trim(),k=v.toLowerCase();schritt(3);
          const fehler=R.pruef(k,v);
          if(!fehler){lab.textContent=v;d.neu=null;d.us=0;fx.jubel(f,"Umbenannt!");d.ub++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ub>=runden.length)ctx.geschafft(punkte)},900)}
          else{ctx.fehler();fx.nein(inp,"Noch nicht");fx.sag(false,fehler)}}})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.ub>=runden.length);ctx.pruefer=()=>{if(d.ub>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Rechtsklick auf die Datei → „Umbenennen“ → Namen tippen → Enter.");return false};
  ctx.loesung=()=>{d.ub=runden.length;zeichne()};
}}}

/* ===== 11. Neuer Ordner wie echt: Rechtsklick auf freie Stelle → Neu → Ordner → Namen tippen → Enter ===== */
function neuerOrdner({titel,punkte=10,merke,auftrag,name,art="Anlegen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="no-feld" id="nof">${lpOrdner("Bilder","b")}${lpOrdner("Videos","v")}${lpOrdner("Dokumente","d")}${d.ok?lpOrdner(name,"x",'data-neu="1"'):""}<span id="noplatz"></span></div>
      <div class="ub-schritte unten"><span>🖱️ Rechtsklick auf eine freie Stelle</span><span>➕ Neu › Ordner</span><span>⌨️ ${esc(name)} + Enter</span></div>`,{leiste:d.ok?"Ordner angelegt":`Lege den Ordner „${name}“ an`});
    if(d.ok)return;
    const fx=lpFx(el),feld=el.querySelector("#nof"),sch=el.querySelectorAll(".ub-schritte span");
    lpRechtsklick(feld,(x,y)=>{sch[0].classList.add("ok");lpMenue(fx,x,y,[{id:"ansicht",t:"Ansicht"},{id:"aktual",t:"Aktualisieren"},"-",{id:"neu",t:"Neu",ico:LP_MI.neu,sub:[{id:"ordner",t:"Ordner",ico:LP_MI.ordner},{id:"text",t:"Textdokument",ico:LP_MI.text}]}],
      id=>{if(id!=="ordner"){fx.nein(null,"Nicht das");fx.sag(false,"Fahr auf „Neu“ und wähle dann „Ordner“.");return}sch[1].classList.add("ok");
        const p=el.querySelector("#noplatz");p.outerHTML=`<span class="lp-icon ordner plopp" id="nneu"><span class="lp-i">${ordnerBild("x")}</span><span class="lp-n"><input class="ub-in" value="Neuer Ordner" spellcheck="false"></span></span>`;
        const inp=el.querySelector("#nneu input");inp.focus();inp.select();
        inp.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();sch[2].classList.add("ok");
          if(inp.value.trim().toLowerCase()===name.toLowerCase()){d.ok=true;ctx.speichern();el.querySelector("#nneu .lp-n").textContent=name;fx.jubel(el.querySelector("#nneu"),"Neuer Ordner!");setTimeout(()=>ctx.geschafft(punkte),600)}
          else{ctx.fehler();fx.nein(inp,"Name?");fx.sag(false,`Der Ordner soll <b>${esc(name)}</b> heißen.`)}}})});
    feld.querySelectorAll(".lp-icon").forEach(b=>b.addEventListener("contextmenu",e=>{e.preventDefault();e.stopPropagation();fx.nein(b,"Freie Stelle!")}));
  };
  zeichne();
  ctx.fertig=()=>!!(d.ok);ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}meldung(el,false,"Rechtsklick auf eine freie Stelle → Neu → Ordner.");return false};
  ctx.loesung=()=>{d.ok=true;zeichne()};
}}}

/* ===== 12. Stick-Mission: Laptop-Desktop, USB-Stick-Fenster, Papierkorb. Ziehen auf den Stick fragt: Kopieren oder Verschieben? ===== */
function stickMission({titel,punkte=20,merke,auftrag,start,missionen,art="Ausprobieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Desktop links, USB-Stick-Fenster rechts, Papierkorb unten. Zieht man eine Datei auf den Stick (oder zurück), bleibt sie dort liegen
     und daneben erscheinen zwei große Knöpfe: Kopieren / Verschieben. Dann fliegt sie hinein. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.sm=d.sm||0;if(!d.o)d.o=JSON.parse(JSON.stringify(start));d.o.korb=d.o.korb||[];
  const zeichne=()=>{const fertig=d.sm>=missionen.length,M=missionen[d.sm]||{};
    el.innerHTML=laptop(`<div class="sm-feld">
      <div class="sm-auftrag">${fertig?"Alle Aufträge erledigt!":M.auftrag}</div>
      <div class="sm-desk" id="smd"><span class="sm-t">💻 Laptop</span><div class="sm-dat">${d.o.laptop.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="laptop"`)).join("")}</div></div>
      ${lpFenster("USB-Stick (E:)",LP_STICK.replace("<svg",'<svg width="18" height="18"'),`<div class="sm-dat">${d.o.stick.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="stick"`)).join("")||'<p class="lw-leer sm-hier">⬇ Zieh eine Datei hierher</p>'}</div>`,{cls:"sm-stick",id:"smst",farbe:"#4a8fe6"})}
      <button class="sm-korb" id="smk"><span>${LP_KORB(d.o.korb.length)}</span><b>Papierkorb</b></button>
      ${d.korbAuf?lpFenster("Papierkorb","🗑️",`<div class="sm-dat">${d.o.korb.map(n=>lpDatei(n,`data-n="${esc(n)}" data-von="korb"`)).join("")||'<p class="lw-leer">leer</p>'}</div>`,{cls:"auf sm-korbf",id:"smkf",farbe:"#8a93ad"}):""}
    </div>`,{leiste:fertig?"Fertig":"Zieh die Dateien",fort:[d.sm,missionen.length]});
    if(fertig)return;
    if(lpSetze(el,M.auftrag))el.querySelector(".sm-auftrag")?.remove();
    const fx=lpFx(el),desk=el.querySelector("#smd"),stick=el.querySelector("#smst"),korb=el.querySelector("#smk");
    const oeffneKorb=()=>{d.korbAuf=!d.korbAuf;ctx.speichern();zeichne()};
    korb.ondblclick=oeffneKorb;korb.onclick=()=>{if(matchMedia("(pointer:coarse)").matches)oeffneKorb();else if(!d.korbAuf)fx.popAn(korb,"Doppelklick!","#2f6fd6")};
    const pruefe=()=>{if(M.test((o,n)=>d.o[o].includes(n))){fx.banner("Auftrag erledigt!");d.sm++;d.korbAuf=false;ctx.speichern();setTimeout(()=>{zeichne();if(d.sm>=missionen.length)ctx.geschafft(punkte)},1100)}};
    const raus=(von,n)=>{d.o[von]=d.o[von].filter(x=>x!==n)},rein=(o,n)=>{if(!d.o[o].includes(n))d.o[o].push(n)};
    const ziel=t=>t===stick?"stick":t===korb?"korb":"laptop";
    /* Seit 04.12.2026: Was zu tun ist, leuchtet (Datei mit Ring, Ziel orange). zeig:{datei,von,ziel} in der Mission */
    const Z=M.zeig;if(Z){const korbZu=Z.von==="korb"&&!d.korbAuf;
      const dz=korbZu?null:el.querySelector(`.sm-feld .lp-icon.datei[data-von="${Z.von||"laptop"}"][data-n="${Z.datei}"]`);if(dz)dz.dataset.tipp="1";
      const zz=korbZu?korb:{stick,korb,laptop:desk}[Z.ziel];zz?.classList.add("sm-tipp")}
    const wahlWeg=()=>fx.schirm.querySelectorAll(".sm-wahl").forEach(w=>w.remove());
    el.querySelectorAll(".sm-feld .lp-icon.datei").forEach(f=>{const von=f.dataset.von,n=f.dataset.n;
      const z=lpZiehbar(f,{ziele:()=>[desk,stick,korb].filter(x=>x),beimLoslassen:t=>{const zz=ziel(t);if(zz===von)return false;
        if(zz==="korb"){raus(von,n);rein("korb",n);ctx.speichern();fx.popAn(korb,"Gelöscht","#6b7280");z.einsaugen(korb,()=>{zeichne();pruefe()});return true}
        if(von==="korb"){raus("korb",n);rein(zz,n);ctx.speichern();fx.jubel(t,"Zurückgeholt!");z.einsaugen(t,()=>{zeichne();pruefe()});return true}
        /* Laptop ↔ Stick: Datei bleibt liegen, Wahl erscheint daneben */
        wahlWeg();const w=document.createElement("div");w.className="sm-wahl";const r=fx.rel(f);
        w.innerHTML=`<button data-w="k"><span>📄📄</span>Kopieren<em>Datei bleibt auch hier</em></button><button data-w="v"><span>📄➡️</span>Verschieben<em>Datei zieht um</em></button><button class="sm-x" data-w="x" aria-label="Abbrechen">✕</button>`;
        fx.schirm.append(w);w.style.left=Math.max(8,Math.min(r.x-150,fx.schirm.clientWidth-318))+"px";w.style.top=Math.max(8,Math.min(r.y+40,fx.schirm.clientHeight-150))+"px";
        w.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{wahlWeg();const a=b.dataset.w;if(a==="x"){f.classList.remove("haelt");z.zurueck();return}
          if(a==="v")raus(von,n);rein(zz,n);ctx.speichern();fx.jubel(t,a==="k"?"Kopiert!":"Verschoben!");
          if(a==="k"){const c=f.cloneNode(true);c.style.cssText="";c.removeAttribute("data-aus");f.after(c);c.classList.add("plopp")}
          z.einsaugen(t.querySelector(".sm-dat")||t,()=>{zeichne();pruefe()})});
        f.classList.add("haelt");return "halten"}})});
  };
  zeichne();
  ctx.fertig=()=>!!(d.sm>=missionen.length);ctx.pruefer=()=>{if(d.sm>=missionen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Erledige zuerst den Auftrag oben.");return false};
  ctx.loesung=()=>{d.sm=missionen.length;zeichne()};
}}}

/* ===== 13. Papierkorb-Rettung: Papierkorb ist offen. Was der Trainer braucht, rausziehen (oder antippen) ===== */
function korbRettung({titel,punkte=10,merke,auftrag,karten,art="Retten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  /* Seit 02.12.2026 (22:45, Talib: „unklar“): Links ein Zettel vom Trainer mit den 4 Dateien, die er braucht (Haken beim Retten),
     darunter das Ablagefeld „Laptop“. Retten: ins Feld ziehen ODER Rechtsklick → Wiederherstellen. Müll wird abgewiesen. */
  const d=ctx.daten.lp||(ctx.daten.lp={});d.kr=d.kr||[];const n=karten.filter(k=>k[1]).length;
  const zeichne=()=>{const fertig=d.kr.length>=n;
    el.innerHTML=laptop(`<div class="kr-feld">
      <div class="kr-links">
        <div class="kr-zettel"><b>📝 Das brauche ich noch!</b><ul>${karten.filter(k=>k[1]).map(k=>{const i=karten.indexOf(k);return`<li class="${d.kr.includes(i)?"ok":""}"><i>${d.kr.includes(i)?"✓":""}</i>${lpName(k[0])}</li>`}).join("")}</ul><span>– Trainer</span></div>
        <div class="kr-ziel" id="krd"><span class="kr-zt">💻 Laptop</span><div class="sm-dat">${d.kr.map(i=>lpDatei(karten[i][0])).join("")}</div>${fertig?"":`<em class="kr-pfeil">⬅ Hierher ziehen</em>`}</div>
      </div>
      ${lpFenster("Papierkorb","🗑️",`<div class="lw-grid">${karten.map((k,i)=>d.kr.includes(i)?"":lpDatei(k[0],`data-i="${i}"`)).join("")}</div>`,{cls:"auf gross kr-korb",farbe:"#8a93ad"})}</div>`,
      {leiste:fertig?"Alles Wichtige gerettet":"Papierkorb",fort:[d.kr.length,n]});
    if(fertig)return;
    const fx=lpFx(el),desk=el.querySelector("#krd");
    const retten=(b,z)=>{const i=+b.dataset.i;
      if(karten[i][1]){d.kr.push(i);ctx.speichern();const fertigJetzt=d.kr.length>=n;
        const go=()=>{zeichne();fx.jubel(el.querySelector("#krd"),"Gerettet!");if(fertigJetzt)ctx.geschafft(punkte)};if(z)z.einsaugen(desk,go);else go();return true}
      ctx.fehler();fx.nein(b,"Steht nicht auf dem Zettel!");fx.sag(false,(karten[i][2]?karten[i][2]+" ":"")+"Rette nur, was auf dem Zettel steht.");return false};
    el.querySelectorAll("[data-i]").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[desk],beimLoslassen:()=>retten(b,z),beiKlick:()=>fx.popAn(b,"Ziehen oder Rechtsklick","#2f6fd6")});
      lpRechtsklick(b,(x,y)=>lpMenue(fx,x,y,[{id:"wieder",t:"Wiederherstellen",ico:"♻️"},{id:"loesch",t:"Endgültig löschen",ico:LP_MI.loesch}],id=>{if(id==="wieder")retten(b,z);else{fx.nein(b,"Lieber nicht!")}}))});
  };
  zeichne();
  ctx.fertig=()=>!!(d.kr.length>=n);ctx.pruefer=()=>{if(d.kr.length>=n){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh die Dateien vom Zettel aus dem Papierkorb auf den Laptop.");return false};
  ctx.loesung=()=>{d.kr=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);zeichne()};
}}}

/* ===== 14. Anruf: Videoanruf vom Trainer, drei große Bild-Antworten ===== */
function anruf({titel,punkte=15,merke,auftrag,szenen,art="Helfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});   // eigener Bereich, alte Stände dieses Teils stören nicht
  d.an=d.an||0;
  const zeichne=()=>{const fertig=d.an>=szenen.length,S=szenen[d.an]||{};
    if(!fertig&&(!d.ao||d.ao.length!==S.optionen.length))d.ao=mischen(S.optionen.map((_,i)=>i));
    el.innerHTML=laptop(`<div class="an-feld">${fertig?`<div class="os-alles">Der Trainer sagt: Danke! ⚽</div>`:`
      <div class="an-anruf"><div class="an-bild">⚽<i></i></div><div class="an-text"><span>Trainer · Anruf ${d.an+1}/${szenen.length}</span><p>${S.text}</p></div></div>
      <div class="an-wahl">${d.ao.map(i=>`<button class="an-o" data-i="${i}"><span>${S.optionen[i][0]}</span>${S.optionen[i][1]}</button>`).join("")}</div>`}</div>`,{leiste:fertig?"Aufgelegt":"Was rätst du dem Trainer?"});
    if(fertig)return;
    const fx=lpFx(el);
    el.querySelectorAll(".an-o").forEach(b=>b.onclick=()=>{const o=S.optionen[+b.dataset.i];
      if(o[2]){b.classList.add("richtig");fx.jubel(b,"Super Tipp!");d.an++;d.ao=null;ctx.speichern();setTimeout(()=>{zeichne();if(d.an>=szenen.length)ctx.geschafft(punkte)},900)}
      else{ctx.fehler();fx.nein(b);fx.sag(false,o[3]||"Das hilft dem Trainer nicht.")}});
  };
  zeichne();
  ctx.fertig=()=>!!(d.an>=szenen.length);ctx.pruefer=()=>{if(d.an>=szenen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Wähle den besten Tipp für den Trainer.");return false};
  ctx.loesung=()=>{d.an=szenen.length;zeichne()};
}}}

/* ===== 15. Rettungs-Einsatz (ersetzt seit 02.12.2026 den Anruf mit drei Antworten – Talib: „blöd“):
   Der Trainer schreibt eine Nachricht, das Kind LÖST das Problem selbst auf dem Laptop.
   typ "suche": unten in die Suche tippen, Treffer anklicken. typ "korb": Papierkorb öffnen, Datei herausziehen. typ "stick": Datei auf den USB-Stick ziehen. ===== */
const LP_DESK=["mannschaftsfoto-2026.jpg","training-plan-november.docx","kabinen-playlist.mp3","turnier-mai.pdf","freistoss-tor.mp4","elfmeter-finale.mp4","aufstellung-pokal.docx","sammelkarte-nr7.jpg"];
function einsatz({titel,punkte=15,merke,auftrag,szenen,art="Einsatz"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ez=d.ez||0;
  const zeichne=()=>{const fertig=d.ez>=szenen.length,S=szenen[d.ez]||{};
    const desk=fertig?[]:LP_DESK.filter(n=>n!==S.datei||S.typ==="stick").slice(0,6);
    el.innerHTML=laptop(`<div class="ez-feld">${fertig?`<div class="os-alles">Der Trainer sagt: Danke! ⚽</div>`:`
      <div class="ez-desk" id="ezd">${desk.map(n=>lpDatei(n,`data-n="${esc(n)}"`)).join("")}</div>
      ${S.typ==="korb"?`<button class="sm-korb ez-korb" id="ezk"><span>${LP_KORB(true)}</span><b>Papierkorb</b></button>`:""}
      ${S.typ==="stick"?`<button class="ez-stick" id="ezs"><span>${LP_STICK}</span><b>USB-Stick (E:)</b></button>`:""}
      <div class="ez-handy"><div class="ez-kopf"><span>⚽</span><b>Trainer</b><i>jetzt</i></div><p>${S.nachricht}</p>${window.LP_AUFTRAG?"":`<div class="ez-tun"><b>Deine Aufgabe:</b> ${S.tun}</div>`}</div>
      ${S.typ==="suche"?`<div class="ez-pfeil such">Hier tippen ⬇</div>`:S.typ==="korb"?`<div class="ez-pfeil korb">Doppelklick ➘</div>`:`<div class="ez-pfeil stick">Hierher ziehen ➘</div>`}
      <div class="ez-fenster" id="ezf"></div>`}</div>`,{leiste:fertig?"Fertig":S.typ==="suche"?`<span class="ez-such">🔍 <input id="ezq" placeholder="Suchen …" autocomplete="off" spellcheck="false"></span>`:"Rettungs-Einsatz",fort:[d.ez,szenen.length]});
    if(fertig)return;
    lpSetze(el,S.tun);
    const fx=lpFx(el),fen=el.querySelector("#ezf");
    const geschafft=(e,t)=>{fx.jubel(e,t);d.ez++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ez>=szenen.length)ctx.geschafft(punkte)},1100)};
    el.querySelectorAll("#ezd .lp-icon").forEach(b=>b.ondblclick=()=>{if(S.typ==="suche")fx.popAn(b,"Such unten!","#2f6fd6")});
    if(S.typ==="suche"){const q=el.querySelector("#ezq");setTimeout(()=>q.focus(),60);
      const alle=[...LP_DESK,S.datei,"aufstellung-alt.docx","notizen.txt"];
      q.oninput=()=>{el.querySelector(".ez-pfeil")?.remove();const w=q.value.trim().toLowerCase();if(!w){fen.innerHTML="";return}
        const t=alle.filter((n,i,a)=>a.indexOf(n)===i&&n.toLowerCase().includes(w)).slice(0,5);
        fen.innerHTML=`<div class="ez-treffer">${t.length?t.map(n=>`<button class="ez-t" data-n="${esc(n)}">${dateiBild(n,{gesicht:false}).replace("<svg",'<svg width="20"')} ${esc(n)}</button>`).join(""):'<p class="lw-leer" style="margin:8px">Nichts gefunden</p>'}</div>`;
        fen.querySelectorAll(".ez-t").forEach(b=>b.onclick=()=>{if(b.dataset.n===S.datei){fen.innerHTML=lpFenster(S.datei,"📝",lpProgInhalt("text"),{cls:"auf ez-auf"});geschafft(fen,"Gefunden!")}
          else{ctx.fehler();fx.nein(b,"Die nicht");fx.sag(false,`Der Trainer sucht <b>${esc(S.datei)}</b>.`)}})}}
    if(S.typ==="korb"){const k=el.querySelector("#ezk"),deskEl=el.querySelector("#ezd");
      const auf=()=>{if(fen.innerHTML)return;el.querySelector(".ez-pfeil")?.remove();fx.sag(null,"Zieh das richtige Foto aus dem Papierkorb nach links auf den Laptop.");fen.innerHTML=lpFenster("Papierkorb","🗑️",`<div class="lw-grid">${[S.datei,...S.andere].sort().map(n=>lpDatei(n,`data-n="${esc(n)}"`)).join("")}</div>`,{cls:"auf ez-korbf"});
        fen.querySelectorAll(".lp-icon").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[deskEl],beimLoslassen:()=>{if(b.dataset.n===S.datei){z.einsaugen(deskEl,()=>{deskEl.insertAdjacentHTML("beforeend",lpDatei(S.datei,'data-neu="1"'));geschafft(deskEl.lastElementChild,"Gerettet!")});return true}
            ctx.fehler();fx.nein(b,"Nicht die");fx.sag(false,`Der Trainer braucht <b>${esc(S.datei)}</b>.`);return false},
          beiKlick:()=>fx.popAn(b,"Zieh sie raus!","#2f6fd6")})})};
      k.ondblclick=auf;k.onclick=()=>{fx.hopp(k);if(matchMedia("(pointer:coarse)").matches)auf();else fx.popAn(k,"Doppelklick!","#2f6fd6")}}
    if(S.typ==="stick"){const st=el.querySelector("#ezs");st.classList.add("sm-tipp");
      el.querySelectorAll("#ezd .lp-icon").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>[st],beimLoslassen:()=>{
          if(b.dataset.n===S.datei){const kopie=b.cloneNode(true);kopie.style.cssText="";b.after(kopie);kopie.classList.add("plopp");z.einsaugen(st,()=>{b.remove();fx.hopp(st);geschafft(st,"Kopiert!")});return true}
          ctx.fehler();fx.nein(b,"Falsche Datei");fx.sag(false,`Gesucht ist <b>${esc(S.datei)}</b>.`);return false}})})}
  };
  zeichne();
  ctx.fertig=()=>!!(d.ez>=szenen.length);ctx.pruefer=()=>{if(d.ez>=szenen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Hilf dem Trainer: Lies seine Nachricht.");return false};
  ctx.loesung=()=>{d.ez=szenen.length;zeichne()};
}}}
