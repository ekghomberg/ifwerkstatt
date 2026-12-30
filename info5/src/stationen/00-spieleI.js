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
