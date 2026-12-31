/* Station 15 · Automaten überall – Zustände, Eingaben, Übergänge
   Seit 08.12.2026 als Laptop-Spiele (00-spieleG.js), 23 Teile, Profi-Teile ab Teil 19.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
{
const zurueckAuf=ziel=>log=>log.some(e=>e.von!==ziel&&e.von!=="neu"&&e.nach===ziel&&e.kn!=="reset");
const GETR={name:"Getränkeautomat",zustaende:{warten:["Wartet auf Geld","uhr","Bitte 1 € einwerfen"],bezahlt:["Geld ist drin","muenze","Wähle dein Getränk"],ausgabe:["Gibt aus","flasche","Bitte Getränk entnehmen"]},
  knoepfe:[["geld","1 € einwerfen"],["wasser","Wasser"],["saft","Saft"],["nehmen","Getränk nehmen"],["zurueck","Geld zurück"]],
  ueber:{"warten|geld":"bezahlt","bezahlt|wasser":"ausgabe","bezahlt|saft":"ausgabe","bezahlt|zurueck":"warten","ausgabe|nehmen":"warten"}};
const FUSS={name:"Fußgänger-Ampel",zustaende:{autos:["Autos fahren","auto","Fußgänger: Rot – warten"],signal:["Signal kommt","warten","Signal kommt …"],fuss:["Fußgänger gehen","fuss","Fußgänger: Grün – gehen"]},
  knoepfe:[["knopf","Knopf drücken"],["zeit","Zeit vergeht"]],ueber:{"autos|knopf":"signal","signal|zeit":"fuss","fuss|zeit":"autos"}};
const SCHLOSS={name:"Zahlenschloss",zustaende:{zu:["Zu","schloss","Code: _ _ _"],eins:["1. Ziffer richtig","schloss","Code: 4 _ _"],zwei:["2. Ziffer richtig","schloss","Code: 4 2 _"],offen:["Offen","offen","OFFEN!"]},
  knoepfe:[["k4","4"],["k2","2"],["k7","7"],["k1","1"]],ueber:{"zu|k4":"eins","eins|k2":"zwei","zwei|k7":"offen","eins|*":"zu","zwei|*":"zu"}};
const HANDY={name:"Handy",zustaende:{aus:["Bildschirm aus","aus",""],gesperrt:["Gesperrt","schloss","12:30 · Finger auflegen"],offen:["Entsperrt","handy","Startbildschirm mit Apps"]},
  knoepfe:[["seite","Seitentaste"],["finger","Fingerabdruck"],["warten","30 s warten"]],
  ueber:{"aus|seite":"gesperrt","gesperrt|finger":"offen","gesperrt|seite":"aus","offen|seite":"aus","offen|warten":"aus"}};
const LIFT={name:"Aufzug",zustaende:{uo:["Unten, Tür offen","aufzug","EG · Tür offen"],uz:["Unten, Tür zu","aufzug","EG · Tür zu"],oz:["Oben, Tür zu","aufzug","1. Stock · Tür zu"],oo:["Oben, Tür offen","aufzug","1. Stock · Tür offen"]},
  knoepfe:[["zu","Tür schließen"],["auf","Tür öffnen"],["hoch","1. Stock"],["runter","Erdgeschoss"]],
  ueber:{"uo|zu":"uz","uz|auf":"uo","uz|hoch":"oz","oz|auf":"oo","oo|zu":"oz","oz|runter":"uz"}};
const KONSOLE={name:"Spielkonsole",zustaende:{aus:["Aus","aus",""],menue:["Menü","konsole","Wähle ein Spiel"],spiel:["Spiel läuft","gamepad","Level 1 …"],pause:["Pause","pause","Pause – weiter?"]},
  knoepfe:[["power","Power-Knopf"],["start","Start"],["pause","Pause-Taste"],["menue","Zurück zum Menü"]],
  ueber:{"aus|power":"menue","menue|start":"spiel","spiel|pause":"pause","pause|pause":"spiel","pause|menue":"menue","menue|power":"aus"}};
const KAUGUMMI={name:"Kaugummi-Automat",zustaende:{leer:["0 Cent","kaugummi","Kaugummi kostet 1 €"],halb:["50 Cent drin","muenze","Noch 50 Cent"],voll:["1 € drin","muenze","Dreh die Kurbel!"],raus:["Kaugummi kommt","kaugummi","Klappe öffnen"]},
  knoepfe:[["c50","50 Cent"],["e1","1 €"],["kurbel","Kurbel drehen"],["klappe","Klappe öffnen"]],
  ueber:{"leer|c50":"halb","leer|e1":"voll","halb|c50":"voll","voll|kurbel":"raus","raus|klappe":"leer"}};
const GEHEIM={name:"Geheimschloss",zustaende:{zu:["Zu","schloss","Code: _ _ _"],eins:["Eins richtig","schloss","Code: * _ _"],zwei:["Zwei richtig","schloss","Code: * * _"],offen:["Offen","offen","OFFEN!"]},
  knoepfe:[["k1","1"],["k2","2"],["k3","3"],["k4","4"]],ueber:{"zu|k3":"eins","eins|k1":"zwei","zwei|k4":"offen","zu|*":"zu","eins|*":"zu","zwei|*":"zu"}};
station({
  id:"automat",nr:15,ico:"🥤",titel:"Automaten überall",kapitel:"ki",
  kurz:"Getränkeautomat, Ampel, Zahlenschloss: Wie Automaten denken",
  klp:"Automaten und künstliche Intelligenz: Automaten im Alltag untersuchen, Zustände und Zustandsübergänge beschreiben (Zustandsdiagramm)",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  schritte:[
    automatLab({titel:"Der Getränkeautomat",punkte:15,...GETR,start:"warten",auftrag:"Probier den Automaten aus! Rechts siehst du, in welchem <b>Zustand</b> er gerade ist.",
      ziele:[["Kauf ein Getränk und nimm es heraus",gab("ausgabe","nehmen","warten")],["Drück auf Saft, <b>ohne</b> Geld. Was passiert?",gab("warten","saft","warten")],["Wirf Geld ein und hol es zurück",gab("bezahlt","zurueck","warten")]],
      merke:"Ein <b>Automat</b> ist immer in einem <b>Zustand</b>. Eine Eingabe (z. B. ein Knopf) bringt ihn in den nächsten Zustand."}),
    fliessband({titel:"Zustand oder Eingabe?",punkte:10,schild:"AUTOMATEN-FABRIK",leiste:"Sortier-Band",auftrag:"Ist das ein <b>Zustand</b> (wie es gerade ist) oder eine <b>Eingabe</b> (was man tut)?",
      toepfe:[["z","Zustand",NN_IC.pause],["e","Eingabe",NN_IC.hand]],
      karten:[["Wartet auf Geld","","z"],["Geld einwerfen","","e"],["Gibt ein Getränk aus","","z"],["Knopf für Saft drücken","","e"],["Ampel ist rot","","z"],["Fußgänger-Knopf drücken","","e"]],
      merke:"<b>Zustand</b> = wie es gerade ist. <b>Eingabe</b> = was passiert, damit sich der Zustand ändert."}),
    ampelPhasen({titel:"Die Ampel",punkte:15,auftrag:"Eine Ampel ist ein Automat! Schalte für jede Phase die richtigen Lampen ein. Dann <b>Abspielen</b>.",
      namen:["Stopp!","Gleich geht's los","Fahren!","Gleich ist Stopp"],phasen:[[1,0,0],[1,1,0],[0,0,1],[0,1,0]],
      merke:"Eine Ampel hat <b>4 Zustände</b>, die immer im Kreis laufen."}),
    automatLab({titel:"Die Fußgänger-Ampel",punkte:15,...FUSS,start:"autos",auftrag:"An dieser Ampel gibt es einen Knopf für Fußgänger. Finde heraus, wie sie funktioniert!",
      ziele:[["Lass nur die Zeit vergehen, ohne zu drücken. Wird es grün?",gab("autos","zeit","autos")],["Bring die Fußgänger-Ampel auf Grün",gab("signal","zeit","fuss")],["Lass die Ampel wieder auf Autos umschalten",gab("fuss","zeit","autos")]]}),
    automatRaten({titel:"Was passiert dann?",punkte:15,...GETR,auftrag:"Lies das Diagramm! Wo landet der Automat nach den Eingaben?",
      fragen:[["warten",["geld"]],["warten",["geld","saft"]],["bezahlt",["zurueck","wasser"]]],
      merke:"Im <b>Zustandsdiagramm</b> folgst du einfach den Pfeilen: Jeder Pfeil zeigt, welcher Knopf wohin führt."}),
    automatLab({titel:"Das Zahlenschloss",punkte:15,...SCHLOSS,start:"zu",auftrag:"Dieses Schloss geht nur mit dem richtigen Code auf. Das Diagramm verrät, wie!",
      ziele:[["Öffne das Schloss",gab(null,null,"offen")],["Tipp absichtlich eine falsche Ziffer. Wohin springt der Automat?",zurueckAuf("zu")]],
      merke:"Der Automat merkt sich <b>nur seinen Zustand</b>. Bei einer falschen Ziffer fängt er wieder von vorn an."}),
    wischWahl({titel:"Automat oder nicht?",punkte:10,links:"kein Automat",rechts:"Automat",okJa:"Automat!",okNein:"Kein Automat!",fehlJa:"Doch – er hat Zustände.",fehlNein:"Das hat keine Zustände.",art:"Automat",
      auftrag:"Hat das Ding <b>Zustände</b>, die sich durch Eingaben ändern? Wisch die Karte.",
      karten:[["Fahrkartenautomat",true,"Ziel wählen, bezahlen, drucken …"],["Waschmaschine",true,"Waschen, spülen, schleudern."],["Bleistift",false,"Keine Zustände."],["Aufzug",true,"Oben, unten, Tür auf, Tür zu."],["Taschenlampe",true,"Zwei Zustände: an und aus."],["Buch",false,"Ein Buch ändert sich nicht."],["Kaugummiautomat",true,"Geld rein, Kurbel, Kaugummi raus."]],
      merke:"Sogar eine Taschenlampe ist ein Automat – mit nur zwei Zuständen: an und aus."}),
    automatLab({titel:"Das Handy",punkte:15,...HANDY,start:"aus",auftrag:"Auch dein Handy ist ein Automat. Probier es aus und erledige die Aufträge.",
      ziele:[["Entsperre das Handy",gab("gesperrt","finger","offen")],["Was passiert, wenn du 30 Sekunden nichts tust?",gab("offen","warten","aus")],["Leg den Finger auf, wenn der Bildschirm aus ist",gab("aus","finger","aus")]]}),
    schrittFolge({titel:"Die Waschmaschine",punkte:10,ziel:"Zustände der Reihe nach",auftrag:"Eine Waschmaschine geht von Zustand zu Zustand. Klick sie der Reihe nach an.",
      schritte:[["Bereit: Programm wählen","waschen"],["Wasser einlassen","tropfen"],["Waschen","kreis"],["Spülen","tropfen"],["Schleudern","kreis"],["Fertig: Tür entriegelt","offen"]]}),
    automatRaten({titel:"Handy-Rätsel",punkte:15,...HANDY,auftrag:"Wo landet das Handy? Folge den Pfeilen!",
      fragen:[["aus",["seite","finger"]],["offen",["seite","seite"]],["offen",["warten","seite","finger"]]]}),
    automatLab({titel:"Der Aufzug",punkte:15,...LIFT,start:"uo",auftrag:"Auch ein Aufzug ist ein Automat. Probier ihn aus!",
      ziele:[["Fahr in den 1. Stock und öffne die Tür",gab("oz","auf","oo")],["Drück „1. Stock“, während unten die Tür offen ist. Fährt er?",gab("uo","hoch","uo")],["Fahr wieder ins Erdgeschoss",gab("oz","runter","uz")]],
      merke:"Der Aufzug fährt nur im Zustand <b>Tür zu</b>. So schützt der Automat die Menschen."}),
    fliessband({titel:"Zustand oder Eingabe? 2",punkte:10,schild:"AUTOMATEN-FABRIK",leiste:"Sortier-Band",auftrag:"Zustand oder Eingabe? Schneller!",tempo:56,
      toepfe:[["z","Zustand",NN_IC.pause],["e","Eingabe",NN_IC.hand]],
      karten:[["Aufzug steht im 3. Stock","","z"],["Knopf 5 drücken","","e"],["Handy ist gesperrt","","z"],["Finger auflegen","","e"],["Waschmaschine schleudert","","z"],["Tür öffnen","","e"],["Konsole zeigt das Menü","","z"],["Start drücken","","e"]]}),
    memoryPaare({titel:"Welche Zustände?",punkte:10,auftrag:"Welche Zustände hat der Automat? Finde die Paare!",
      paare:[["Taschenlampe","an, aus"],["Fußgänger-Ampel","rot, grün"],["Auto-Ampel","rot, rot-gelb, grün, gelb"],["Getränkeautomat","wartet, bezahlt, gibt aus"],["Aufzug","oben, unten, Tür auf, Tür zu"]]}),
    diagrammLuecken({titel:"Diagramm-Lücken",punkte:15,...GETR,luecken:["warten|geld","ausgabe|nehmen","bezahlt|zurueck"],auftrag:"Im Diagramm fehlen Beschriftungen. Welcher Knopf gehört an welchen Pfeil?"}),
    schrittFolge({titel:"Der Fahrkartenautomat",punkte:10,ziel:"Fahrkarte kaufen",auftrag:"Klick die Schritte am Fahrkartenautomaten der Reihe nach an.",
      schritte:[["Ziel auswählen","pin"],["Fahrkarte auswählen","ticket"],["Preis wird angezeigt","browser"],["Geld einwerfen","muenze"],["Fahrkarte und Wechselgeld nehmen","hand"]]}),
    automatLab({titel:"Die Spielkonsole",punkte:15,...KONSOLE,start:"aus",auftrag:"Eine Spielkonsole ist auch ein Automat. Erledige alle Aufträge!",
      ziele:[["Starte ein Spiel",gab("menue","start","spiel")],["Mach eine Pause und spiel dann weiter",gab("pause","pause","spiel")],["Geh aus der Pause zurück ins Menü",gab("pause","menue","menue")],["Schalte die Konsole aus",gab("menue","power","aus")]]}),
    automatRaten({titel:"Aufzug-Rätsel",punkte:15,...LIFT,auftrag:"Wo ist der Aufzug am Ende? Achtung: Manche Knöpfe bewirken nichts!",
      fragen:[["uo",["zu","hoch"]],["uo",["hoch","zu","auf"]],["oo",["runter","zu","runter","auf"]]]}),
    blitzQuiz({titel:"Automaten-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Was ist ein Zustand?",richtig:"Wie es gerade ist",falsch:["Ein Knopf","Ein Kabel"]},
        {frage:"Was zeigt ein Pfeil im Zustandsdiagramm?",richtig:"Welche Eingabe wohin führt",falsch:["Die Farbe","Den Preis"]},
        {frage:"Wie viele Zustände hat eine Taschenlampe?",richtig:"2",falsch:["1","4"]},
        {frage:"Warum fährt der Aufzug nicht mit offener Tür?",richtig:"Der Zustand erlaubt es nicht",falsch:["Er ist kaputt","Er ist zu langsam"]}]}),
    /* ---- Profi-Teile ---- */
    automatLab({titel:"Profi: Das Geheimschloss",punkte:20,...GEHEIM,start:"zu",diagramm:false,auftrag:"Profi! Das Diagramm ist <b>geheim</b>. Finde den 3-stelligen Code durch Ausprobieren und Nachdenken!",
      ziele:[["Finde die erste richtige Ziffer",gab("zu",null,"eins")],["Öffne das Schloss",gab(null,null,"offen")]]}),
    diagrammLuecken({titel:"Profi: Handy-Diagramm",punkte:20,...HANDY,luecken:["aus|seite","gesperrt|finger","offen|warten","gesperrt|seite"],auftrag:"Profi! Vier Lücken im Handy-Diagramm. Achtung, manche Pfeile haben zwei Beschriftungen!"}),
    automatLab({titel:"Profi: Der Kaugummi-Automat",punkte:20,...KAUGUMMI,start:"leer",auftrag:"Profi! Ein Kaugummi kostet 1 €. Probier alle Wege aus!",
      ziele:[["Kauf einen Kaugummi mit einer 1-€-Münze",gab("leer","e1","voll")],["Kauf einen Kaugummi mit zwei 50-Cent-Münzen",gab("halb","c50","voll")],["Dreh die Kurbel, bevor genug Geld drin ist",log=>log.some(e=>e.kn==="kurbel"&&(e.von==="leer"||e.von==="halb"))],["Hol den Kaugummi aus der Klappe",gab("raus","klappe","leer")]]}),
    automatRaten({titel:"Profi: Konsolen-Rätsel",punkte:20,...KONSOLE,auftrag:"Profi! Lange Ketten von Eingaben – wo landet die Konsole?",
      fragen:[["aus",["power","start","pause","menue"]],["spiel",["pause","pause","pause","start"]],["menue",["pause","start","power","pause","menue"]]]}),
    diagrammLuecken({titel:"Profi: Kaugummi-Diagramm",punkte:20,...KAUGUMMI,luecken:["leer|c50","halb|c50","voll|kurbel","raus|klappe"],auftrag:"Profi! Beschrifte das Diagramm des Kaugummi-Automaten."}),
  ],
});
}
