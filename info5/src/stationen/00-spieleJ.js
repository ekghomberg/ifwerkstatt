/* ---------- Passwort-Profi-Spiel (Station 5, seit 09.12.2026) ----------
   pwPlatz „Wenig Platz“: Ein schwaches Passwort soll über 1000 Jahre halten – aber es gibt nur N Kästchen.
   Runde für Runde wird der Platz kleiner (15 → 13 → 11). Mit 11 Kästchen schafft man es nur mit allen vier Zeichen-Arten.
   So merken Kinder selbst: Länge ODER Mischung – und wenn der Platz knapp ist, braucht es beides.
   Eingetippte Passwörter werden nie gespeichert (nur die Rundenzahl). */
const PDK_SCHLOSS='<svg viewBox="0 0 24 24" width="18" height="18"><rect x="4" y="10" width="16" height="11" rx="2.5" fill="#f2c94c" stroke="#1f2340" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#1f2340" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.7" fill="#1f2340"/></svg>';
const PDK_UHR='<svg viewBox="0 0 48 48" width="44" height="44"><path d="M12 5h24M12 43h24" stroke="#1f2340" stroke-width="3" stroke-linecap="round"/><path d="M14 5c0 10 9 13 9 19S14 33 14 43h20c0-10-9-13-9-19s9-9 9-19z" fill="#bfe6ff" stroke="#1f2340" stroke-width="2.2" stroke-linejoin="round"/><path class="pdk-sand" d="M18 39c2-4 4-6 6-7 2 1 4 3 6 7z" fill="#f2c94c"/></svg>';
const PDK_JAHRE=3.15e10;   // „über 1000 Jahre“ wie in knackzeit()
function pwPlatz({titel,punkte=20,merke,auftrag,runden:RUNDEN_,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=weniger(RUNDEN_,.67,2);
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;let tippGezeigt=false;
  const fertig=()=>d.r>=runden.length;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld pdk"></div>`,{leiste:"Wenig Platz",fort:[runden.length,runden.length]});tfFertig(el,"Platz-Profi!");return}
    const [start,max]=runden[d.r];tippGezeigt=false;
    el.innerHTML=laptop(`<div class="kb-feld kl pdk">${lpFenster("Tresor-Werkstatt",PDK_SCHLOSS,`
        <div class="pdk-alt"><span>Altes Passwort</span><b>${esc(start)}</b><small>${knackzeit(start)[1]}</small></div>
        <label class="pw-lab">Mach es stark – nur <b>${max}</b> Kästchen!</label>${pwInput("pdki","Ändere das Passwort …").replace("<input ",`<input maxlength="${max}" `)}
        <div id="pdkk">${pwKaestchen("",max)}</div><div class="kl-balken"><i id="pdkb"></i></div>
        <button class="btn" id="pdkok" disabled>Tresor verschließen</button>`,{cls:"auf kl-fenster pdk-fenster",farbe:"#e8a21a"})}
      <div class="kl-seite"><div class="pdk-uhr">${PDK_UHR}<div><small>Hacker braucht</small><b id="pdkz">–</b></div></div>
        <ul class="kl-regeln"><li data-r="0"><i></i>Hält über 1000 Jahre</li><li data-r="1"><i></i>Kein bekanntes Passwort</li><li data-r="2" class="pdk-platz"><i></i><span id="pdkp">0 von ${max} Kästchen</span></li></ul>
        <div class="pdk-runde">Tresor ${d.r+1} von ${runden.length}</div></div></div>`,{leiste:"Wenig Platz",fort:[d.r,runden.length]});
    const inp=el.querySelector("#pdki"),btn=el.querySelector("#pdkok"),fx=lpFx(el);let vorher=[];
    inp.value=start;
    const pruef=()=>{const p=inp.value,[sek,t]=knackzeit(p),ok=[sek>=PDK_JAHRE,!!p&&!OFT.includes(p.toLowerCase()),p.length<=max&&!!p];
      el.querySelector("#pdkk").innerHTML=pwKaestchen(p,max);
      el.querySelectorAll(".kl-regeln li").forEach((li,i)=>{li.classList.toggle("ok",ok[i]);if(ok[i]&&!vorher[i])fx.hopp(li)});vorher=ok;
      el.querySelector("#pdkp").textContent=`${p.length} von ${max} Kästchen`;
      const b=el.querySelector("#pdkb"),anteil=p?Math.min(1,Math.max(.06,Math.log10(Math.max(sek,1))/Math.log10(PDK_JAHRE))):0;
      b.style.width=anteil*100+"%";b.style.background=ok[0]?"#19b48f":anteil>.6?"#f5c518":"#ff6b5e";
      el.querySelector("#pdkz").textContent=p?t:"–";el.querySelector(".pdk-uhr").classList.toggle("sicher",ok[0]&&ok[1]);
      const alle=ok.every(Boolean);btn.disabled=!alle;
      if(!alle&&p.length>=max&&!tippGezeigt){tippGezeigt=true;fx.wackel(el.querySelector("#pdkk"));agentSag("Kein Platz mehr? Misch GROSS, klein, Zahl und Zeichen!","oops")}
      return alle};
    inp.oninput=pruef;pruef();inp.focus();inp.setSelectionRange(start.length,start.length);
    inp.onkeydown=e=>{if(e.key==="Enter"&&!btn.disabled)btn.click()};
    btn.onclick=()=>{if(!pruef())return;inp.disabled=true;btn.disabled=true;
      el.querySelectorAll("#pdkk i").forEach((k,i)=>{k.style.animationDelay=i*45+"ms";k.classList.add("pdk-zu")});
      fx.banner(d.r+1<runden.length?"Tresor zu!":"Alle Tresore sicher!");fx.jubel(el.querySelector(".pdk-uhr"),"Über 1000 Jahre!");
      d.r++;ctx.speichern();
      if(fertig()){ctx.geschafft(punkte);setTimeout(()=>{if(fertig())zeichne()},1900)}
      else setTimeout(()=>{if(!fertig())zeichne()},1900)};
  };
  zeichne();
  ctx.fertig=()=>!!fertig();ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Mach jeden Tresor stark – mit wenig Platz.");return false};
  ctx.loesung=()=>{const inp=el.querySelector("#pdki");if(!inp||fertig())return;const max=runden[d.r][1];inp.value="Mo7!Eis#Bahn".slice(0,max-1)+"Q";inp.oninput()};
}}}
/* Kleine gezeichnete Symbole für das Profil im Hacker-Detektiv 3 (statt Emojis) */
const PDK_SV=b=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1f2340" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
const PDK_IC={
  torte:PDK_SV('<rect x="4" y="12" width="16" height="8" rx="2" fill="#ff9fb8"/><path d="M4 15.5c2.7 1.6 5.3 1.6 8 0s5.3-1.6 8 0" stroke="#fff" stroke-width="1.5"/><path d="M12 12V8" /><path d="M12 4.5c1 1 1 2-0 2.6-1-.6-1-1.6 0-2.6z" fill="#f2c94c"/>'),
  pfote:PDK_SV('<ellipse cx="12" cy="15.5" rx="4.5" ry="3.8" fill="#e8b07a"/><circle cx="6.5" cy="10" r="1.9" fill="#e8b07a"/><circle cx="10" cy="7" r="1.9" fill="#e8b07a"/><circle cx="14" cy="7" r="1.9" fill="#e8b07a"/><circle cx="17.5" cy="10" r="1.9" fill="#e8b07a"/>'),
  schild:PDK_SV('<path d="M3 8.5 9 4h12v11H9l-6-4.5z" fill="#bfe6ff"/><circle cx="7" cy="9.5" r="1.2" fill="#1f2340"/><path d="M12 8h6M12 11h4"/>'),
  trikot:PDK_SV('<path d="M8 4 4 6.5 2.5 11l3 1V20h13v-8l3-1L20 6.5 16 4c-.6 1.6-2.2 2.5-4 2.5S8.6 5.6 8 4z" fill="#8fb8ff"/><path d="M11 11.5h2v6" stroke="#fff" stroke-width="2"/>'),
  farbe:PDK_SV('<path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z" fill="#19b48f"/>')};
const PDK_KIND='<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="21" r="12" fill="#f6c9a0" stroke="#1f2340" stroke-width="2"/><path d="M8.5 18c1-7 6-10 11.5-10s10.5 3 11.5 10c-3-3-7-4-11.5-4S11.5 15 8.5 18z" fill="#6b4a2f" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><circle cx="15.5" cy="22" r="1.6" fill="#1f2340"/><circle cx="24.5" cy="22" r="1.6" fill="#1f2340"/><path d="M16 27c2.5 2 5.5 2 8 0" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/></svg>';
