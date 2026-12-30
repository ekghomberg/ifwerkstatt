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
