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
