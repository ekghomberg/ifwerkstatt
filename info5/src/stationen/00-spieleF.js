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
