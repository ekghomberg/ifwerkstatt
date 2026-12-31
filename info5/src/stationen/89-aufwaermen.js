/* Aufwärmen (seit 03.12.2026): 90-Sekunden-Spiel zu Stundenbeginn mit Fragen aus den Stationen, die das Kind schon kennt.
   Antwort-Blasen schweben, richtige antippen → Plopp, Combo, Zeit-Bonus. Keine Note, nur ein eigener Rekord.
   Fragen: [Frage, richtig, falsch, falsch]. Neue Stationen einfach mit ihrer id ergänzen. */
{
const AW_FRAGEN={
  maus:[["Was öffnet ein Programm?","Doppelklick","Rechtsklick","Mausrad"],["Was öffnet das Kontextmenü?","Rechtsklick","Doppelklick","Leertaste"],["Kopieren geht mit …","Strg + C","Strg + V","Strg + Z"],["Einfügen geht mit …","Strg + V","Strg + C","Strg + P"],
    ["Rückgängig machen geht mit …","Strg + Z","Strg + X","Strg + S"],["Welche Taste macht Großbuchstaben?","⇧ Umschalt","Strg","Alt"],["Womit scrollst du eine Seite?","Mausrad","Rechtsklick","Esc"],["Welche Taste schließt oft ein Fenster oder Menü?","Esc","Enter","Tab"]],
  computer:[["Was ist das „Gehirn“ des Computers?","Prozessor (CPU)","Bildschirm","Maus"],["Was ist ein Eingabegerät?","Tastatur","Lautsprecher","Drucker"],["Was ist ein Ausgabegerät?","Bildschirm","Maus","Mikrofon"],["Wo bleiben Dateien gespeichert, wenn der PC aus ist?","Festplatte / SSD","Arbeitsspeicher (RAM)","Prozessor"],
    ["Womit schreibst du einen Brief am PC?","Textprogramm","Taschenrechner","Paint"],["Was ist der Arbeitsspeicher?","RAM","SSD","USB"],["Was ist ein Mikrofon?","Eingabegerät","Ausgabegerät","Speicher"],["Was ist der Drucker?","Ausgabegerät","Eingabegerät","Prozessor"]],
  ordner:[["Welche Endung hat ein Foto?",".jpg",".mp3",".docx"],["Welche Endung hat ein Lied?",".mp3",".jpg",".mp4"],["Welche Endung hat ein Video?",".mp4",".docx",".mp3"],["Welche Endung hat ein Textdokument?",".docx",".jpg",".mp4"],
    ["Wo landen gelöschte Dateien zuerst?","Papierkorb","Downloads","USB-Stick"],["Kopieren heißt …","Datei ist danach an 2 Orten","Datei ist weg","Datei wird umbenannt"],["Verschieben heißt …","Datei ist nur am neuen Ort","Datei ist doppelt","Datei wird gelöscht"],["Ein guter Dateiname ist …","Referat-Wale.docx","asdf.docx","Neu (3).docx"]],
  tippen:[["Wo liegen die Zeigefinger?","F und J","A und Ö","G und H"],["Welcher Finger drückt die Leertaste?","Daumen","Zeigefinger","kleiner Finger"],["Großes F: Welche ⇧ drückst du?","⇧ rechts","⇧ links","gar keine"],["Was löscht den Buchstaben links?","⌫ Rücktaste","Enter","Esc"],
    ["Was macht eine neue Zeile?","↵ Enter","Leertaste","Tab"],["Woran findest du F und J blind?","Kleine Hügel","Farbe","Größe"],["Was ist beim Tippen wichtiger?","Erst genau, dann schnell","Erst schnell","Nur hingucken"],["Welcher Finger holt das E?","Mittelfinger links","Zeigefinger rechts","Daumen"]],
  passwort:[["Welches Passwort ist am stärksten?","Mein!Hund7tanzt","hallo123","Lena2015"],["Wem verrätst du dein Passwort?","Niemandem (nur Eltern)","Der besten Freundin","Dem Klassenchat"],["Was macht ein Passwort stark?","Lang und gemischt","Kurz und einfach","Dein Name"],["Satz-Trick: „Ich esse 2 Eis!“ wird zu …","Ie2E!","IcheEis","ich2"],
    ["Darf der Schul-PC dein Passwort speichern?","Nein","Ja","Nur freitags"],["Ein Passwort für alle Apps ist …","gefährlich","praktisch und sicher","Pflicht"],["Was ist Zwei-Faktor?","Passwort + Code vom Handy","Zwei Passwörter aufschreiben","Zweimal tippen"],["Was gehört NICHT ins Passwort?","Dein Geburtstag","Sonderzeichen","Zahlen"]],
  fake:[["„Nur noch 5 Minuten gültig!“ ist …","Zeitdruck","echt","Neugier"],["Was machst du mit einem Kettenbrief?","Löschen","An 15 schicken","Ausdrucken"],["Ein Pop-up „37 Viren!“ schließt du mit …","✕","dem großen Knopf","Anrufen"],["Phishing heißt …","Nach Passwörtern angeln","Fische fangen","Spam löschen"],
    ["www.g00gle.de ist …","Fake","echt","eine Schule"],["Ein Fremder schreibt komisch. Du …","meldest und blockierst","schickst Fotos","antwortest sofort"],["Gratis-Robux sind …","immer Betrug","echt","ein Geschenk"],["Wie prüfst du eine Meldung?","Wer schreibt? Berichten andere?","Sofort teilen","Gar nicht"]]};
const AW_SEK=90;
function awPool(){const s=meineStaende(),P=PFAD();let bis=P.findIndex(st=>!s[st.id]);if(bis<0)bis=P.length;
  const ids=VS?Object.keys(AW_FRAGEN):P.slice(0,Math.max(1,bis+1)).map(st=>st.id.replace(/27$/,"")).filter(id=>AW_FRAGEN[id]);
  return(ids.length?ids:["maus"]).flatMap(id=>AW_FRAGEN[id].map(f=>({f,id})))}
station({id:"aufwaermen",nr:85,spiel:true,warm:true,ico:"🔥",titel:"Aufwärmen",kurz:"90 Sekunden Blitz-Fragen aus deinen Stationen",
  schritte:[{titel:"Aufwärmen",punkte:0,auftrag:"Tipp die richtige Antwort – so schnell du kannst!",zeige(el,ctx){
    let pool=[],zeit=AW_SEK,pkt=0,combo=0,tim=0,aus=true,aktuell=null,letzte=[];
    const neuRunde=()=>{pool=awPool();zeit=AW_SEK;pkt=0;combo=0;letzte=[]};
    const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld aw"><div class="aw-oben"><span class="aw-zeit" id="awz">⏱ ${zeit}</span><span class="aw-combo" id="awc"></span><span class="aw-pkt" id="awp">⭐ ${pkt}</span></div>
      <div class="aw-buehne" id="awbu"></div></div>`,{leiste:"Aufwärmen"})};
    const start=()=>{neuRunde();zeichne();aus=false;frage();tim=setInterval(()=>{zeit--;const z=el.querySelector("#awz");if(z){z.textContent="⏱ "+zeit;z.classList.toggle("knapp",zeit<=10)}if(zeit<=0)ende()},1000)};
    const FARB=["#ffd6e3","#d8ecff","#e3f6d8"];
    const frage=()=>{const frei=pool.filter(q=>!letzte.includes(q));aktuell=lpZuf(frei.length?frei:pool);letzte=[aktuell,...letzte].slice(0,Math.min(8,pool.length-1));
      const [f,r,...x]=aktuell.f,ant=[r,...x].sort(()=>Math.random()-.5),buehne=el.querySelector("#awbu");
      buehne.innerHTML=`<div class="aw-frage"><b>${esc(f)}</b></div><div class="aw-blasen">${ant.map((a,i)=>`<button class="aw-blase" style="--f:${FARB[i]};--v:${i*70}ms" data-r="${a===r?1:0}">${esc(a)}</button>`).join("")}</div>`;
      buehne.classList.remove("raus");buehne.classList.add("rein");
      const fx=lpFx(el);let gesperrt=false;
      buehne.querySelectorAll(".aw-blase").forEach(b=>b.onclick=()=>{if(aus||gesperrt)return;
        if(b.dataset.r==="1"){gesperrt=true;combo++;const plus=10*Math.min(combo,5);pkt+=plus;b.classList.add("richtig");fx.popAn(b,`+${plus}`,"#0f7a5f",0,-30);
          if(combo>=3&&combo%3===0){zeit+=3;fx.banner(`🔥 ${combo} richtig! +3 Sek.`)}
          el.querySelector("#awp").textContent="⭐ "+pkt;const c=el.querySelector("#awc");c.textContent=combo>1?`🔥 ${combo} in Folge`:"";
          setTimeout(()=>{if(aus)return;buehne.classList.remove("rein");buehne.classList.add("raus");setTimeout(()=>{if(!aus)frage()},220)},420)}
        else{combo=0;el.querySelector("#awc").textContent="";b.classList.add("falsch");b.disabled=true;zeit=Math.max(0,zeit-3);fx.popAn(b,"−3 Sek.","#c23b2e",0,-30)}})};
    const ende=()=>{if(aus)return;aus=true;clearInterval(tim);const neu=rekord("aufwaermen",pkt);
      el.querySelector(".kb-feld").innerHTML=`<div class="aw-ende"><div class="aw-gross">⭐ ${pkt}</div><p>${neu?"Neuer Rekord! 🏆":spielRekord("aufwaermen")!=null?`Dein Rekord: ${spielRekord("aufwaermen")}`:""}</p>
        <div class="row"><button class="btn" id="awneu">Noch mal</button><button class="btn ghost" id="awweg">Zur Station</button></div></div>`;
      el.querySelector("#awneu").onclick=start;el.querySelector("#awweg").onclick=()=>{location.hash=home()}};
    ctx.beimVerlassen(()=>{aus=true;clearInterval(tim)});
    el.innerHTML=laptop(`<div class="kb-feld aw"><div class="aw-ende"><div class="aw-gross">🔥</div><p><b>90 Sekunden.</b> Fragen aus deinen Stationen.<br>Richtig = Punkte, 3 richtig hintereinander = +3 Sekunden.</p><button class="btn" id="awlos">Los geht's!</button></div></div>`,{leiste:"Aufwärmen"});
    el.querySelector("#awlos").onclick=start;
    ctx.pruefer=()=>true;
  }}]});
}
