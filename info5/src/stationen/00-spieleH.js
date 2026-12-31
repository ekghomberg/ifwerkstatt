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
