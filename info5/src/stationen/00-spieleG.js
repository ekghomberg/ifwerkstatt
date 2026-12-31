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
