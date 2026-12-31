/* Station 4 · Tipp-Training – Zehn-Finger-System Schritt für Schritt
   Seit 03.12.2026 als Laptop-Spiele mit vielen Spielarten (00-spiele3.js), 20 Teile.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"tippen",nr:4,ico:"⌨️",titel:"Tipp-Training",kapitel:"fit",
  kurz:"Mit zehn Fingern tippen – ohne auf die Tasten zu schauen",
  /* Pause-Spiel alle 7 Teile (ohne Note): Buchstaben-UFOs abschießen */
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Drück den Buchstaben auf dem UFO – <b>Laser!</b>",
    wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch oben: E I R U",k:[..."asdfjkleiru"],n:12},
      {s:"ALLE BUCHSTABEN!",sub:"Du schaffst das!",k:[..."asdfjkleirutzwonmcv"],n:14},{s:"MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."tastatur"]}]}),
  klp:"Informatiksysteme: Eingabegeräte sicher bedienen (Tastaturschreiben, Medienkompetenzrahmen NRW 1.1 Medienausstattung)",
  schritte:[
    tastenMalen({titel:"Finger-Farben",punkte:10,auftrag:"Jeder Finger hat seine Tasten. Mal sie an!",
      merke:"Auf <b>F</b> und <b>J</b> sind kleine Hügel. So finden deine Zeigefinger die Grundstellung blind."}),
    arcadeTippen({titel:"Grundreihe links",punkte:15,skin:"ballon",dinge:[..."asdf"],ziel:35,auftrag:"Linke Hand auf <b>A S D F</b>. Lass die Ballons platzen!",
      merke:"Die linke Hand wohnt auf <b>A S D F</b>."}),
    maulwurf({titel:"Grundreihe rechts",punkte:15,buchstaben:"jklö",ziel:35,auftrag:"Rechte Hand auf <b>J K L Ö</b>. Hau den Maulwurf!",
      merke:"Die rechte Hand wohnt auf <b>J K L Ö</b>."}),
    wortSpiel({titel:"Beide Hände",punkte:15,skin:"zug",woerter:["das","all","lass","ja","als","fass","saal","alda","kalk","skala"],auftrag:"Tipp das Wort – dann fährt der Zug los!",
      merke:"Langsam und richtig ist besser als schnell und falsch. Die Geschwindigkeit kommt von allein."}),
    arcadeTippen({titel:"Nach oben: E und I",punkte:15,skin:"ballon",dinge:[..."eidk"],ziel:35,auftrag:"Mittelfinger nach oben: <b>E</b> und <b>I</b>!",
      merke:"Der Mittelfinger holt das <b>E</b> (links) und das <b>I</b> (rechts) – und geht sofort zurück."}),
    arcadeTippen({titel:"Wörter angeln",punkte:15,skin:"fisch",dinge:["die","sie","lied","ein","leise","seife","adler","esel","eile","kiesel","fliese","seide"],ziel:14,auftrag:"Tipp das Wort auf dem Fisch – schon gefangen!",
      merke:"Ganze Wörter tippst du Buchstabe für Buchstabe – die Finger springen immer zurück zur Grundreihe."}),
    arcadeTippen({titel:"R, T, U und Z",punkte:15,skin:"regen",dinge:[..."rtuz"],ziel:35,auftrag:"Zeigefinger strecken: <b>R T U Z</b>. Fang die Tropfen!",
      merke:"Die Zeigefinger haben am meisten Arbeit: links R, T, F, G … rechts U, Z, J, H …"}),
    wortSpiel({titel:"Wort-Zug",punkte:15,skin:"zug",woerter:["rufe","tag","zur","gut","tor","rad","futter","dreist","zauber","garten"],auftrag:"Koppel die Wagen an – Tuut!",
      merke:"Nach dem Strecken kommt der Finger immer wieder nach Hause auf die Grundreihe."}),
    wortSpiel({titel:"Großbuchstaben",punkte:15,skin:"namen",woerter:["Ida","Felix","Sara","Jakob","Leo","Emil","Tara","Udo","Kira"],auftrag:"Schreib die Namen groß! <b>⇧</b> mit der anderen Hand.",
      merke:"Buchstabe links (z. B. F) → ⇧ rechts drücken. Buchstabe rechts (z. B. J) → ⇧ links drücken."}),
    chatTippen({titel:"Ganze Sätze",punkte:20,freund:["Mia","👧"],start:"Hi! Was machst du gerade? 😊",
      zeilen:["Ich tippe mit zehn Fingern.","Das ist gar nicht so schwer!","Morgen zeige ich es dir.","Wir sehen uns in der Pause.","Bring deinen Ball mit!"],antworten:["Wow, echt? 😮","Cool! 💪","Ja, gerne! 👍","Okay! 👋","Mach ich! ⚽"],
      auftrag:"Mia schreibt dir. Antworte ihr!",merke:"Am Satzende steht ein Punkt, ein Ausrufezeichen oder ein Fragezeichen."}),
    nachtTippen({titel:"Blind tippen",punkte:20,zeilen:["Informatik ist toll.","Mein Tier ist schlau.","Ich kann das!","Der Hund rennt im Garten.","Morgen regnet es nicht."],auftrag:"Licht aus! Jetzt ohne Tastatur. 🔦",
      merke:"Profis schauen auf den Bildschirm, nicht auf die Tasten. Mit Übung tippst du bald schneller, als du schreibst."}),
    maulwurf({titel:"Oben: W, O und P",punkte:15,buchstaben:"wopqe",ziel:35,auftrag:"Die Maulwürfe sind oben: <b>Q W E O P</b>!",
      merke:"Ringfinger holen <b>W</b> und <b>O</b>, die kleinen Finger <b>Q</b> und <b>P</b>."}),
    arcadeTippen({titel:"Unten: N, M, C und V",punkte:15,skin:"regen",dinge:[..."nmcv"],ziel:35,auftrag:"Jetzt nach unten: <b>N M C V</b>!",
      merke:"Nach unten greifen – und sofort zurück auf die Grundreihe."}),
    arcadeTippen({titel:"Alle Buchstaben angeln",punkte:15,skin:"fisch",dinge:["wolf","post","mama","vier","nicht","zebra","blume","kuchen","winter","pinsel","quark","monat"],ziel:14,auftrag:"Fang die Fische mit allen Buchstaben!",
      merke:"Jetzt kennst du alle Buchstaben-Tasten. Übung macht dich schneller."}),
    blitzWort({titel:"Blitz-Wort",punkte:15,woerter:["Hund","Katze","Pause","Schule","Freund","Ferien","Sonne","Computer","Tastatur","Bildschirm","Sommer","Garten"],auftrag:"Merk dir das Wort – dann tipp es aus dem Kopf!",
      merke:"Wer Wörter im Kopf behält, muss nicht ständig hin- und herschauen – so tippst du schneller."}),
    chatTippen({titel:"Fußball-Sätze",punkte:15,freund:["Team-Chat","⚽"],start:"Trainer: Wer kommt heute zum Spiel? ⚽",farbe:"#4a8fe6",
      zeilen:["Der Ball ist rund.","Messi schießt ein Tor!","Wer gewinnt heute?","Ich spiele im Sturm.","Treffpunkt um drei Uhr."],antworten:["Haha, stimmt! 😂","Toooor! 🥅","Wir natürlich! 🏆","Super! 💨","Alles klar! ⏰"],
      auftrag:"Schick die Nachrichten an dein Team!",merke:"Denk bei Großbuchstaben an ⇧ mit der <b>anderen</b> Hand."}),
    wortSpiel({titel:"Zahlen tippen",punkte:15,skin:"tresor",woerter:["1234","2580","1357","4096","8642","7319","5050","2026"],auftrag:"Tipp den Code – der Tresor geht auf!",
      merke:"Die Zahlen stehen ganz oben. Streck den Finger kurz hoch und komm wieder zurück."}),
    sonderTasten({titel:"Rücktaste und Enter",punkte:15,start:"Hallo Timmm",auftrag:"Repariere die Nachricht an Tim!",
      schritte:[{loesche:2,info:"Zwei <b>m</b> zu viel! Lösch sie mit <b>⌫ Rücktaste</b>."},{tippe:"!",info:"Ein Ausrufezeichen: <b>⇧ + 1</b>"},
        {taste:"Enter",info:"Neue Zeile: <b>↵ Enter</b>"},{tippe:"Kommst du mit?",info:"Schreib die Frage."},{taste:"Enter",info:"Wieder <b>↵ Enter</b>"},
        {tippe:"Bis bald, Ela",info:"Schreib den Gruß."},{loesche:3,info:"Falscher Name! Lösch <b>Ela</b> mit <b>⌫</b>."},{tippe:"Tim!",info:"Richtig ist: <b>Tim</b>"}],
      merke:"<b>⌫ Rücktaste</b> löscht den Buchstaben links vom Strich. <b>↵ Enter</b> macht eine neue Zeile."}),
    nachtTippen({titel:"Blind tippen 2",punkte:20,zeilen:["Ich spiele gern Fußball.","Heute ist ein guter Tag!","Tippen macht Spaß.","Meine Katze schläft gern.","Wir fahren bald in die Ferien."],auftrag:"Noch mal im Dunkeln. Langsam und genau!",
      merke:"Jeden Tag ein paar Minuten üben, und in einem Monat tippst du doppelt so schnell."}),
    tempoRennen({titel:"Tempo-Rennen",punkte:10,satz:"Der schnelle Fuchs tippt ohne Fehler.",auftrag:"Schlag die Schnecke – und deine Bestzeit! 🚀",
      merke:"Tempo kommt vom Üben. Erst genau, dann schnell."}),
    /* Seit 04.12.2026 (Talib: Kinder nach 16–24 Minuten fertig): Profi-Runde hinten angehängt. Fertige Stationen behalten ihre Note (erg.max). */
    arcadeTippen({titel:"Profi: Ballon-Sturm",punkte:15,skin:"ballon",dinge:[..."asdfjklöeirtuzwonmcv"],ziel:40,auftrag:"Jetzt kommen <b>alle</b> Buchstaben. Lass 40 Ballons platzen!",
      merke:"Je öfter du übst, desto weniger musst du nachdenken."}),
    wortSpiel({titel:"Profi: Lange Wörter",punkte:15,skin:"zug",woerter:["Fußballplatz","Schokolade","Klassenzimmer","Regenschirm","Geburtstag","Taschenlampe","Wasserflasche","Turnschuhe"],auftrag:"Lange Wörter – ein langer Zug!",
      merke:"Lange Wörter tippst du in kleinen Stücken: Fuß – ball – platz."}),
    chatTippen({titel:"Profi: Klassen-Chat",punkte:15,freund:["Klasse 5","🏫"],start:"Wer hat die Hausaufgaben verstanden? 🤔",farbe:"#8566e6",
      zeilen:["Ich habe sie schon fertig.","Aufgabe zwei war knifflig.","Morgen schreiben wir einen Test.","Wir können zusammen üben!","Bis morgen in der Schule."],antworten:["Streber! 😄","Stimmt 😅","Oh nein! 😬","Gute Idee! 🙌","Tschüss! 👋"],
      auftrag:"Schreib in den Klassen-Chat!",merke:"Freundlich schreiben gehört auch zum Chatten."}),
    nachtTippen({titel:"Profi: Blind tippen",punkte:20,zeilen:["Zehn Finger sind schneller als zwei.","Ich schaue nur auf den Bildschirm.","Jede Taste hat ihren Finger.","Übung macht den Meister."],auftrag:"Letzte Nacht-Runde. Ganz ohne Tastatur!",
      merke:"Blind tippen heißt: Die Finger wissen den Weg."}),
    tempoRennen({titel:"Profi: Tempo-Rennen",punkte:10,satz:"Zehn flinke Finger tippen ohne einen Blick auf die Tasten.",auftrag:"Der lange Satz! Schlag die Schnecke! 🚀",
      merke:"Du bist jetzt ein Tipp-Profi."}),
  ],
});

/* Station 5 · Passwort-Werkstatt – starke Passwörter bauen, Satz-Trick, Passwort-Regeln
   Seit 03.12.2026 als Laptop-Spiele (00-spiele4.js), 22 Teile. Seit 09.12.2026 Profi-Teile 23–26 hinten (00-spieleJ.js: pwPlatz).
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"passwort",nr:5,ico:"🔐",titel:"Passwort-Werkstatt",kapitel:"netz",
  kurz:"Wie Hacker Passwörter knacken – und wie du dich schützt",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),   // Pause-Spiel alle 7 Teile, ohne Note
  klp:"Informatik, Mensch und Gesellschaft: Datensicherheit – sichere Passwörter erstellen und schützen (Medienkompetenzrahmen NRW 4.4)",
  schritte:[
    hackerRoboter({titel:"Der Hacker-Roboter",punkte:10,auftrag:"Kann der Roboter dein Passwort knacken?",
      merke:"Computer probieren <b>Milliarden</b> Passwörter pro Sekunde. Eine PIN knacken sie sofort – ein langes, gemischtes Passwort nicht."}),
    daumenCheck({titel:"Stark oder schwach?",punkte:10,auftrag:"Stark oder schwach? Daumen hoch oder runter!",
      karten:[["123456",false,"Steht ganz oben auf der Hacker-Liste."],["Blauer#Elefant9tanzt",true,"Lang und gemischt."],["hallo",false,"Kurz und bekannt."],["Lena2015",false,"Name + Jahr errät man leicht."],
        ["7Zwerge!kochen_Suppe",true,"Lang, mit Zahl und Zeichen."],["qwertz",false,"Das sind nur Tasten nebeneinander."],["fussball",false,"Ein Wort aus dem Wörterbuch."],["Mo&Di&Mi=3Tage!",true,"Lang und gemischt."]],
      merke:"Starke Passwörter sind <b>lang</b> (mindestens 10 Zeichen) und mischen <b>Groß, klein, Zahlen und Zeichen</b>."}),
    pwDuell({titel:"Passwort-Duell",punkte:10,auftrag:"Welches Passwort hält länger? Tipp es an!",
      paare:[["katze","Katze7!"],["Sonne7!","sonnenscheinbad"],["tiger","Tiger7Mond"],["BlauerHund","Blau#Hund7"],["hallo123","Pferd!Apfel9"]],
      merke:"<b>Länge</b> ist das Wichtigste. Ein langes Passwort schlägt oft ein kurzes mit Sonderzeichen."}),
    knackSortieren({titel:"Wie lange braucht der Hacker?",punkte:10,auftrag:"Zieh jedes Passwort in die richtige Sanduhr!",
      karten:["abc","Tiger7Mo","Tiger7Mond","Tiger7!Mond#Eis","hund12","Sonne7!","Blau#Hund7","TigerMond7!"],
      merke:"Jedes Zeichen mehr macht das Knacken <b>viel</b> schwerer – nicht nur ein bisschen."}),
    pwMixer({titel:"Passwort-Mixer",punkte:10,auftrag:"Mix ein Passwort! Alle 4 Zutaten – bis es ewig hält.",
      merke:"Die besten Zutaten: Wörter, Zahlen, Zeichen und Großbuchstaben – und viel davon!"}),
    kontoLabor({titel:"Passwort-Labor",punkte:15,auftrag:"Bau ein Passwort, das alle Regeln schafft!",
      merke:"Ein gutes Passwort: lang, gemischt und kein bekanntes Wort."}),
    satzMaschine({titel:"Der Satz-Trick",punkte:10,auftrag:"Tipp die Wörter der Reihe nach an!",
      saetze:["Mein Hund Bello frisst 3 Würste am Tag!","Wir spielen um 5 Uhr Fußball!"],
      merke:"<b>Satz-Trick:</b> Aus einem Satz, den du dir leicht merken kannst, wird ein Passwort, das niemand errät."}),
    satzTippen({titel:"Satz-Trick üben 1",punkte:10,hilfe:true,satz:"Ich esse 2 Eis am Tag!",auftrag:"Melde dich an – das Passwort steckt im Satz!",
      merke:"Achte auf Groß und klein: Für den Computer sind <b>A</b> und <b>a</b> verschiedene Zeichen."}),
    satzAutomat({titel:"Satz-Automat",punkte:15,auftrag:"Zieh den Hebel! Aus dem verrückten Satz wird dein Passwort.",
      merke:"Je verrückter der Satz, desto besser merkst du ihn dir – und desto weniger kann ihn jemand erraten."}),
    satzTippen({titel:"Satz-Trick üben 2",punkte:10,satz:"Am Sonntag spielt Lina 3 Stunden Fußball.",auftrag:"Jetzt ohne Hilfe! Erster Buchstabe, Zahlen und Zeichen bleiben.",
      merke:"Zahlen und Satzzeichen bleiben im Passwort – das macht es stärker."}),
    hackerDetektiv({titel:"Was gehört nicht ins Passwort?",punkte:10,auftrag:"Lies Lenas Profil. Welche Passwörter kann ein Hacker erraten?",
      profil:{name:"Lena",bild:"👧",infos:[["🎂","Geburtstag: 12.05.2015"],["🐶","Hund: Bello"],["⚽","Lieblingsverein: BVB"],["🏠","Wohnt in: Duisburg"]]},
      karten:[["Bello2015",true,[0,1]],["BVBlena",true,[2]],["Duisburg12",true,[3]],["lena1205",true,[0]],["Rot#Fuchs7tanzt",false],["7Zwerge!kochen",false]],
      merke:"Alles, was Freunde oder Fremde über dich wissen, kann ein Hacker auch herausfinden."}),
    handyChat({titel:"Passwort-Profi",punkte:15,auftrag:"Was antwortest du?",
      szenen:[
        {von:"Emma",ico:"👧",text:"Sag mal dein Passwort, ich will nur kurz gucken 🙏",antwort:"Okay, verstehe ich 👍",
          optionen:[["Nein, mein Passwort bleibt geheim 🤐",true,"Richtig! Passwörter sind wie Zahnbürsten – die teilt man nicht."],["Klar, du bist ja meine Freundin",false,"Freundschaften gehen auch mal kaputt. Dann hat sie dein Passwort."]]},
        {von:"Browser",ico:"🌐",farbe:"#4a8fe6",text:"Passwort für dieses Konto am <b>Schul-PC</b> speichern?",antwort:"Passwort wurde nicht gespeichert.",
          optionen:[["Nein, hier arbeiten viele",true,"Genau! Sonst kommt die nächste Person in dein Konto."],["Ja, dann muss ich nicht tippen",false,"Dann kommt jeder nach dir in dein Konto."]]},
        {von:"Konto-Service",ico:"⚠️",farbe:"#c23b2e",text:"Dein Konto wird GESPERRT!!! Schick uns SOFORT dein Passwort!",antwort:"(keine Antwort mehr)",
          optionen:[["Nicht antworten, einem Erwachsenen zeigen",true,"Super! Echte Firmen fragen nie nach deinem Passwort."],["Schnell das Passwort schicken",false,"Das ist ein Trick von Betrügern!"]]},
        {von:"Ben",ico:"👦",text:"Ich nehm für alle Apps das gleiche Passwort. Du auch?",antwort:"Hm, dann ändere ich das 🤔",
          optionen:[["Nein, für wichtige Konten verschiedene",true,"Richtig! Wird eins geknackt, sind die anderen noch sicher."],["Ja, ist doch praktisch",false,"Wird es einmal geknackt, kommt der Hacker überall rein."]]}],
      merke:"Dein Passwort kennst <b>nur du</b> (und vielleicht deine Eltern)."}),
    wimmelZimmer({titel:"Wo ist das Passwort sicher?",punkte:10,auftrag:"Finde die 3 gefährlichen Stellen im Zimmer!",
      merke:"Passwörter gehören in deinen Kopf – oder gut versteckt nach Hause. Nie offen an den PC, aufs Mäppchen oder in den Chat."}),
    schluesselBund({titel:"Ein Passwort für alles?",punkte:10,auftrag:"Ein Passwort für alles – was passiert?",
      merke:"Für wichtige Konten immer <b>verschiedene</b> Passwörter. Dann ist nicht alles offen, wenn eins geknackt wird."}),
    zweiFaktor({titel:"Doppelt gesichert",punkte:15,auftrag:"Melde dich an – mit Passwort und Handy-Code!",
      merke:"<b>Zwei-Faktor:</b> Passwort + Code vom Handy. Wer nur dein Passwort klaut, kommt trotzdem nicht rein. Den Code gibst du niemals weiter."}),
    daumenCheck({titel:"Stark oder schwach? Teil 2",punkte:10,auftrag:"Neue Passwörter. Daumen hoch oder runter?",
      karten:[["messi10",false,"Name + Zahl errät man leicht."],["Rot#Fuchs7springt_hoch",true,"Lang und gemischt."],["passwort",false,"Steht auf der Hacker-Liste."],["11111111",false,"Nur eine Zahl, immer gleich."],
        ["Mi&Tim+2Katzen!",true,"Lang, gemischt, mit Zeichen."],["roblox2015",false,"Spiel + Jahr errät man leicht."],["Ich3ss?Gern-Pizza",true,"Lang und gemischt."]]}),
    hackerDetektiv({titel:"Hacker-Detektiv 2",punkte:10,auftrag:"Jetzt Tims Profil. Welche Passwörter verraten ihn?",
      profil:{name:"Tim",bild:"👦",infos:[["🐱","Katze: Minka"],["🎂","Geburtstag: 03.09.2014"],["🎮","Lieblingsspiel: Minecraft"],["👧","Schwester: Ela"]]},
      karten:[["Minka2014",true,[0,1]],["minecraftTim",true,[2]],["Ela0309",true,[3,1]],["Grün!Zebra8hüpft",false],["Mo&Di=2Tage",false],["tim0309",true,[1]]]}),
    pwDuell({titel:"Passwort-Duell 2",punkte:10,auftrag:"Noch ein Duell! Welches hält länger?",
      paare:[["fussball","Fu$$ball"],["KäseBrot","käsebrotmitgurke"],["Lena2015","LenaTanzt2015!"],["superman1","Super!Man1st"]]}),
    satzTippen({titel:"Satz-Trick üben 3",punkte:10,satz:"Mein Bruder Ali isst 5 Pizzen pro Woche!",auftrag:"Mach aus dem Satz das Passwort und melde dich an!"}),
    handyChat({titel:"Hilfe, gehackt?",punkte:15,auftrag:"Was machst du?",
      szenen:[
        {von:"Jonas",ico:"🧒",text:"Dein Spiele-Konto schreibt mir komische Nachrichten 😳",antwort:"Gut, dann ist es wieder sicher 👍",
          optionen:[["Ich ändere sofort mein Passwort und sag es meinen Eltern",true,"Richtig. Vielleicht kennt jemand dein Passwort."],["Egal, das geht von allein weg",false,"Nein. Der Hacker macht sonst weiter."]]},
        {von:"Mia",ico:"👧",text:"Ich hab dir vorhin beim Eintippen über die Schulter geguckt 😅",antwort:"Sorry! Gute Idee 👍",
          optionen:[["Dann ändere ich mein Passwort bald",true,"Genau. Sicher ist sicher."],["Vergiss es einfach wieder!",false,"Vergessen kann man nicht auf Befehl."]]},
        {von:"Schul-PC",ico:"💻",farbe:"#4a8fe6",text:"Du bist noch angemeldet. Die Pause beginnt!",antwort:"Abgemeldet. Bis bald!",
          optionen:[["Schnell abmelden, dann gehen",true,"Super. Sonst ist die nächste Person in deinem Konto."],["Einfach gehen",false,"Dann kann jemand anderes in dein Konto."]]}],
      merke:"Wenn etwas komisch ist: Passwort ändern und einem Erwachsenen Bescheid sagen."}),
    passwortAendern({titel:"Ein Passwort ändern",punkte:10,auftrag:"Ändere dein Passwort im Spiel!",
      merke:"Passwort ändern: Einstellungen → Passwort ändern → altes eingeben → neues zweimal → Speichern."}),
    kontoLabor({titel:"Dein Meister-Passwort",punkte:15,app:["Schul-Konto","🏫","#19b48f"],tipp:"(Tipp: Satz-Trick!)",auftrag:"Erfinde mit dem Satz-Trick ein Meister-Passwort!",
      merke:"Geschafft. Du weißt jetzt mehr über Passwörter als viele Erwachsene. 🛡️"}),
    /* ---- Profi-Teile (seit 09.12.2026, Talib: Station soll wie 1–4 länger und anspruchsvoller sein) ---- */
    daumenCheck({titel:"Profi: Fallen-Check",punkte:15,auftrag:"Profi! Diese Passwörter <b>sehen</b> stark aus – oder schwach. Lass dich nicht reinlegen!",
      karten:[["P@ssw0rt",false,"Hacker kennen den Trick: @ für a, 0 für o."],["pizzaregenschirmtrompetemond",true,"Sehr lang. Länge schlägt Tricks!"],["Sommer2026!",false,"Jahreszeit + Jahr + ! – das probieren Hacker zuerst."],["Kx7!",false,"Wild gemischt, aber viel zu kurz."],
        ["Grüner?Kaktus_liest8Bücher",true,"Lang, gemischt, verrückt."],["asdfghjkl",false,"Nur Tasten nebeneinander."],["Hallo123!",false,"Ein bekanntes Wort mit 123 – steht in jeder Hacker-Liste."],["4Pinguine!tanzen_Salsa",true,"Lang und gemischt."]],
      merke:"Tricks wie <b>@ statt a</b> oder <b>! am Ende</b> kennen Hacker. Was wirklich hilft: <b>Länge</b> und ein Satz, den niemand kennt."}),
    pwPlatz({titel:"Profi: Wenig Platz",punkte:20,auftrag:"Profi! Mach das alte Passwort stark – aber du hast nur wenige Kästchen.",
      runden:[["katze",15],["Sonne7",13],["fussball",11]],
      merke:"Viel Platz: <b>lang</b> machen reicht. Wenig Platz: <b>alle vier Arten</b> mischen – GROSS, klein, Zahl und Zeichen."}),
    hackerDetektiv({titel:"Profi: Hacker-Detektiv 3",punkte:15,auftrag:"Profi! Noahs Profil. Hacker drehen Wörter auch um oder hängen Zahlen an. Finde alle erratbaren!",
      profil:{name:"Noah",bild:PDK_KIND,infos:[[PDK_IC.torte,"Geburtstag: 21.02.2014"],[PDK_IC.pfote,"Hamster: Krümel"],[PDK_IC.schild,"Spitzname: Nono"],[PDK_IC.trikot,"Trikot-Nummer: 7"],[PDK_IC.farbe,"Lieblingsfarbe: Grün"]]},
      karten:[["Krümel2102",true,[1,0]],["nono_07",true,[2,3]],["4Pinguine!tanzen",false],["lemürk",true,[1]],["Grün7Noah",true,[4,3]],["Mond?Eis_8Rad",false],["Hamster!2014",true,[1,0]]],
      merke:"Umdrehen, Zahl anhängen oder <b>@ statt a</b> hilft nicht. Hacker probieren genau das. Nimm nichts aus deinem Leben!"}),
    handyChat({titel:"Profi: Gemeine Tricks",punkte:20,auftrag:"Profi! Diese Nachrichten sind gut getarnt. Was machst du?",fertigText:"Trick-Profi!",
      szenen:[
        {von:"Lukas",ico:"L",text:"Hey, ich hab dir aus Versehen einen Code geschickt. Schickst du ihn mir zurück?",antwort:"Okay …",
          optionen:[["Nein. Den Code gebe ich nie weiter",true,"Richtig! Das ist der Zwei-Faktor-Code für DEIN Konto. Vielleicht ist Lukas' Konto gehackt."],["Klar, ist ja seiner",false,"Falle! Mit dem Code kommt der Hacker in dein Konto."]]},
        {von:"Spiele-Shop",ico:"S",farbe:"#e8a21a",text:"Gratis 5000 Münzen! Melde dich hier an: spiele-shop.gratis-muenzen.net",antwort:"(Seite nicht geöffnet)",
          optionen:[["Schnell anmelden, bevor es weg ist",false,"Falle! Die Seite klaut dein Passwort."],["Nicht anklicken – die Adresse ist falsch",true,"Genau! Die echte Seite heißt anders. Gratis-Münzen sind ein alter Trick."]]},
        {von:"Schul-Konto",ico:"!",farbe:"#4a8fe6",text:"Neue Anmeldung bei deinem Konto von einem fremden Gerät. Warst du das?",antwort:"Passwort geändert. Gut gemacht!",
          optionen:[["Nein → sofort Passwort ändern und Lehrkraft fragen",true,"Super! Jemand kennt vielleicht dein Passwort."],["Einfach wegklicken",false,"Dann bleibt der Fremde in deinem Konto."]]},
        {von:"Mia",ico:"M",text:"Mein Passwort ist kaputt. Gib mir deins, dann spiel ich kurz mit deinem Konto.",antwort:"Okay, dann frag ich jemand anderen.",
          optionen:[["Okay, aber nur heute",false,"Auch nur einmal ist zu viel. Danach kennt sie es."],["Nein. Aber ich helfe dir, deins neu zu machen",true,"Richtig und nett! Dein Passwort bleibt bei dir."]]}],
      merke:"Gute Tricks sehen echt aus. Gib <b>nie</b> Passwort oder Code weiter, prüf die <b>Adresse</b> und frag lieber einmal zu viel."}),
  ],
});

/* Station 6 · Echt oder Fake? – Phishing, Fake-Gewinne, Kettenbriefe, Falschmeldungen
   Seit 03.12.2026 als Laptop-Spiele (00-spiele5.js), 21 Teile.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
{
/* URL-Runde: falsche Stelle als Text angeben, die Position wird ausgerechnet */
const u=(url,teil,grund,logo)=>{if(!teil)return[url,null,null,grund,logo];const i=url.indexOf(teil);return[url,i,i+teil.length,grund,logo]};
station({
  id:"fake",nr:6,ico:"🎣",titel:"Echt oder Fake?",kapitel:"netz",
  kurz:"Betrüger-Tricks erkennen: falsche Mails, Gewinne und Meldungen",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),   // Pause-Spiel alle 7 Teile, ohne Note
  klp:"Informatik, Mensch und Gesellschaft: Gefahren im Netz erkennen (Phishing, Betrug), Informationen und Quellen kritisch bewerten (Medienkompetenzrahmen NRW 2.3, 4.4)",
  schritte:[
    trickStempel({titel:"Die Tricks der Betrüger",punkte:10,intro:true,auftrag:"Welcher Trick steckt dahinter? Drück den Stempel drauf!",
      runden:[["Hallo! Dein Paket wartet auf dich. Hol es <b>in den nächsten 10 Minuten</b> ab, sonst geht es zurück 📦","Paket-Service","📦",0],
        ["Achtung! Jemand war in deinem Konto. Wenn du nicht reagierst, wird es <b>für immer gelöscht</b>.","Sicherheit","⚠️",1],
        ["Herzlichen Glückwunsch 🎉 Du wurdest ausgewählt und bekommst <b>ein neues Handy – ganz umsonst</b>!","Super-Deals","🎉",2],
        ["Haha 😂 bist du das auf dem Video?? Schau mal: bit.ly/x7k","Unbekannt","❓",3],
        ["Hi, ich bin's, Mama! Mein Handy ist kaputt, das ist meine neue Nummer. Kannst du mir schnell helfen?","+49 1577 …","📱",4],
        ["Nur heute: Wer jetzt mitmacht, bekommt <b>1000 V-Bucks geschenkt</b>!","V-Bucks-Aktion","🎮",2]],
      merke:"Wer die Tricks kennt, fällt nicht drauf rein. <b>Zeitdruck, Angst und Geschenke = Alarm.</b>"}),
    fehlerJagd({titel:"Die falsche E-Mail",punkte:15,skin:"mail",auftrag:"Diese E-Mail ist Betrug. Finde die 5 verdächtigen Stellen!",
      kopf:{av:"🛒",betreff:"Letzte Warnung!!!"},
      teile:[["Von: sicherheit@amaz0n-hilfe.ru",true,"Absender: Null statt o, und .ru statt .de"],["Liebe Kundin, lieber Kunde,"],["Ihr Konto wurde GESPERRT!!!",true,"Angst machen"],["Klicken Sie SOFORT hier:",true,"Zeitdruck"],["www.amaz0n-login.ru",true,"Falsche Adresse"],["und geben Sie Ihr Passwort ein.",true,"Fragt nach dem Passwort"],["Vielen Dank, Ihr Kundenteam"]],
      merke:"Echte Firmen fragen <b>nie</b> per E-Mail nach deinem Passwort."}),
    echtFake({titel:"Echt oder Fake?",punkte:10,auftrag:"Echt oder Fake? Entscheide schnell!",
      karten:[["👩","Mama","Kommst du um 6 zum Essen?",true,"Mama kennst du."],["🎮","Unbekannt","Du hast 1000 V-Bucks gewonnen! Klick hier",false,"Gewinn ohne Mitmachen = Fake."],["🏫","IServ","Neue Aufgabe in Mathe",true,"Das Schulsystem kennst du."],
        ["💸","Unbekannt","Hallo, ich bin dein Cousin, neue Nummer. Schick mir Geld!",false,"Falscher Freund – frag nach!"],["👻","Unbekannt","Schick das an 20 Leute, sonst passiert heute Nacht was!",false,"Kettenbrief – immer erfunden."],["⚽","Trainer","Training fällt heute aus",true,"Dein Trainer, ganz normal."]],
      merke:"Bei Unbekannten, Gewinnen und Drohungen gilt: <b>nicht klicken, nicht antworten, Erwachsenen zeigen.</b>"}),
    fehlerJagd({titel:"Das Gewinnspiel",punkte:15,skin:"chat",auftrag:"Unbekannte Nummer! Finde die 5 verdächtigen Stellen.",kopf:{von:"+49 1577 8…"},
      teile:[["🎉 Glückwunsch!"],["Du hast ein Handy gewonnen!",true,"Ohne Mitmachen gewinnt man nichts"],["Du bist unser 1.000.000. Besucher.",true,"Das bekommen Millionen"],["Gib schnell Namen, Adresse und Handynummer ein.",true,"Sammelt deine Daten"],["Nur noch 5 Minuten gültig!",true,"Zeitdruck"],["Schick das an 10 Freunde!",true,"Verbreitet sich wie ein Virus"]]}),
    urlDetektiv({titel:"Gefälschte Adressen",punkte:10,auftrag:"Klick die Stelle, die nicht stimmt – oder „Alles echt“!",
      runden:[u("www.g00gle.de","00","Zwei Nullen statt o","🔍"),u("www.youtube.com",null,"Das ist die echte YouTube-Adresse.","▶️"),u("www.youtube-free-robux.xyz","-free-robux.xyz","Angehängt: free-robux und .xyz","▶️"),
        u("de.wikipedia.org",null,"Das ist die echte Wikipedia.","📚"),u("www.paypal.com.sicher-login.ru",".sicher-login.ru","Die Adresse endet auf .ru – nicht paypal.com","💳"),u("www.arnazon.de","rn","rn sieht aus wie m!","🛒")],
      merke:"Schau genau auf die Adresse. Betrüger ändern nur einen Buchstaben oder hängen etwas dran."}),
    popupAlarm({titel:"Pop-up-Alarm",punkte:15,ziel:10,auftrag:"Schließ alle Pop-ups mit ✕ – nie auf den großen Knopf!",
      merke:"Solche Fenster einfach mit <b>✕</b> schließen – nichts herunterladen, nichts anklicken."}),
    fehlerJagd({titel:"Die Viren-Warnung",punkte:15,skin:"popup",auftrag:"Plötzlich springt das auf! Finde die 4 verdächtigen Stellen.",kopf:{titel:"⚠️ SYSTEM-WARNUNG"},
      teile:[["⚠️ WARNUNG!",true,"Große Warnung soll Angst machen"],["Dein Computer hat 37 Viren!",true,"Eine Webseite kann das gar nicht sehen"],["Lade jetzt SuperCleaner.exe herunter,",true,".exe aus dem Netz kann ein Virus sein"],["sonst sind alle deine Fotos weg."],["Ruf sofort an: 0900 12345",true,"0900-Nummern kosten viel Geld"]],
      merke:"Solche Fenster einfach <b>schließen</b> (✕) – nichts herunterladen, nirgends anrufen."}),
    handyChat({titel:"Was tust du?",punkte:15,auftrag:"Was antwortest du?",
      szenen:[
        {von:"Unbekannt",ico:"👻",farbe:"#6b7390",text:"Wenn du das nicht an 15 Leute schickst, passiert dir heute Nacht etwas!",antwort:"(keine Antwort)",
          optionen:[["Ich lösche das und zeige es Mama",true,"Richtig! Kettenbriefe sind immer erfunden."],["Lieber weiterschicken …",false,"Dann machst du 15 anderen Kindern Angst."]]},
        {von:"Gewinn-Center",ico:"🎁",farbe:"#f2643b",text:"DU HAST GEWONNEN! Klick auf OK, um deinen Preis abzuholen!",antwort:"Fenster geschlossen ✓",
          optionen:[["Fenster schließen, nichts eingeben",true,"Genau! Ohne Mitmachen gibt es keinen Gewinn."],["Auf OK klicken",false,"Dahinter steckt fast immer Betrug oder ein teures Abo."]]},
        {von:"Leon",ico:"🧒",text:"Guck mal, bist du das? 😂 bit.ly/x7k2",antwort:"Hä? Ich hab dir nichts geschickt! Mein Konto wurde gehackt 😳",
          optionen:[["Ich frag Leon in der Schule, statt zu klicken",true,"Super! Vielleicht wurde sein Konto gehackt."],["Sofort klicken!",false,"Solche Links verbreiten oft Viren."]]}],
      merke:"Bei komischen Nachrichten: nicht klicken, nicht antworten, nachfragen."}),
    faktenCheck({titel:"Kann das stimmen?",punkte:15,auftrag:"Prüf die Meldung mit beiden Werkzeugen – dann entscheide!",
      runden:[{bild:"🦈",titel:"HAI IM RHEIN bei Duisburg gesehen!!! 😱 Sofort teilen!!!",quelle:"Ein Account ohne Namen, 3 Follower",andere:[],echt:false},
        {bild:"🎄",titel:"Die Weihnachtsferien in NRW beginnen am 23. Dezember.",quelle:"logo! – die Kindernachrichten im ZDF",andere:["Schulministerium NRW: Ferientermine","WDR: Bald sind Ferien"],echt:true},
        {bild:"🍫",titel:"Forscher: Schokolade macht schlauer als Lernen!",quelle:"Unbekannte Seite voller Werbung",andere:[],echt:false},
        {bild:"🌧️",titel:"Morgen regnet es in Duisburg.",quelle:"WDR-Wetter im Fernsehen",andere:["Wetter-App: Regen am Rhein"],echt:true}],
      merke:"Prüfe immer: <b>Wer</b> hat das geschrieben? Berichten auch <b>andere</b> darüber?"}),
    memoryPaare({titel:"Fake-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["🎣 Phishing","Nach Passwörtern angeln"],["📨 Kettenbrief","Soll an viele weiter"],["📰 Fake News","Eine falsche Meldung"],["🗑️ Spam","Lästige Werbung"],["📸 Screenshot","Bild vom Bildschirm"]],
      merke:"Wer die Wörter kennt, erkennt die Tricks schneller."}),
    fehlerJagd({titel:"Das Robux-Angebot",punkte:15,skin:"spiel",auftrag:"Nachricht im Spiel! Finde die 5 verdächtigen Stellen.",kopf:{von:"Roblox_Team_Official"},
      teile:[["Hey! 👋"],["Ich bin Mitarbeiter von Roblox.",true,"Echte Mitarbeiter schreiben nicht privat"],["Du bekommst 10.000 Robux gratis!",true,"Gratis-Robux gibt es nicht"],["Gib dafür nur Benutzername und Passwort ein:",true,"Fragt nach dem Passwort"],["robux-gratis-geschenk.xyz",true,"Seltsame Adresse"],["Das Angebot gilt nur heute!",true,"Zeitdruck"]],
      merke:"Gratis-Robux, Gratis-V-Bucks, Gratis-Skins: <b>Immer Betrug.</b>"}),
    kettenbrief({titel:"Der Kettenbrief",punkte:10,auftrag:"Was passiert, wenn alle weiterschicken?",
      merke:"Ein Kettenbrief erreicht nach 4 Runden schon über 50.000 Handys. <b>Du stoppst ihn</b>, wenn du ihn nicht weiterschickst."}),
    echtFake({titel:"Echt oder Fake? Teil 2",punkte:10,auftrag:"Noch mehr Nachrichten. Echt oder Fake?",
      karten:[["📦","SMS","Dein Paket kommt nicht. Klick hier: bit.ly/p4k3t",false,"Paket-SMS mit Kurz-Link = Fake."],["🏫","IServ","Morgen fällt die 3. Stunde aus",true,"Das Schulsystem."],["📱","TikTok-Support","Dein Konto wird gesperrt! Gib dein Passwort ein",false,"Fragt nach dem Passwort."],
        ["⚽","Vereins-Chat","Training fällt heute aus",true,"Dein Verein."],["🎁","Unbekannt","Du wurdest für ein neues iPhone ausgewählt!",false,"Gewinn ohne Mitmachen."],["👵","Oma","Wie geht es dir, mein Schatz? 😘",true,"Oma kennst du."]]}),
    handyChat({titel:"Was tust du? Teil 2",punkte:15,auftrag:"Was machst du?",
      szenen:[
        {von:"Anruf: Computer-Support",ico:"☎️",farbe:"#6b7390",text:"Dein PC hat Viren! Installier SOFORT dieses Programm!",antwort:"(Aufgelegt 📵)",
          optionen:[["Auflegen und den Eltern erzählen",true,"Richtig. Echte Firmen rufen nicht einfach so an."],["Das Programm installieren",false,"Dann haben Betrüger Zugriff auf euren PC."]]},
        {von:"Mama",ico:"👩",text:"Ich hab eine Nachricht bekommen: „Hallo Mama, neue Nummer, schick mir Geld.“ Warst du das?",antwort:"Gut, dass du es sagst! Ich schicke nichts. ❤️",
          optionen:[["Nein, das ist Betrug! Nichts schicken!",true,"Super. Das ist ein bekannter Trick."],["Weiß nicht, schick ruhig",false,"Dann bekommen Betrüger Mamas Geld."]]},
        {von:"YouTube-Video",ico:"▶️",farbe:"#c23b2e",text:"GRATIS-SKINS!!! Link in der Beschreibung – nur heute!",antwort:"(Video weitergeschaut ✓)",
          optionen:[["Nicht klicken",true,"Genau. Hinter solchen Links steckt oft Betrug."],["Schnell klicken!",false,"Zeitdruck ist ein Trick!"]]}]}),
    urlDetektiv({titel:"Gefälschte Adressen 2",punkte:10,auftrag:"Noch mehr Adressen. Wo ist der Trick?",
      runden:[u("www.netfIix.com","I","Großes I statt kleinem l","🎬"),u("www.amazon.de",null,"Das ist die echte Amazon-Adresse.","🛒"),u("www.roblox.com.gratis-robux.net",".gratis-robux.net","Endet auf gratis-robux.net – nicht roblox.com","🎮"),
        u("www.kika.de",null,"Das ist die echte KiKA-Seite.","📺"),u("www.instagrarn.com","rn","rn statt m","📷")]}),
    faktenCheck({titel:"Kann das stimmen? Teil 2",punkte:15,auftrag:"Noch mehr Meldungen. Prüfen, dann entscheiden!",
      runden:[{bild:"📢",titel:"Morgen ist schulfrei für alle!",quelle:"Kettenbrief im Klassenchat",andere:[],echt:false},
        {bild:"🚌",titel:"Ab Montag fahren neue Busse in Homberg.",quelle:"Webseite der Stadt Duisburg",andere:["WAZ (Zeitung): Neue Buslinien","DVG (Busfirma): Neuer Fahrplan"],echt:true},
        {bild:"🐉",titel:"Echter Drache in Moers entdeckt – Video!",quelle:"Video ohne Absender",andere:[],echt:false}]}),
    fehlerJagd({titel:"Die Paket-SMS",punkte:15,skin:"sms",auftrag:"Eine SMS! Finde die 4 verdächtigen Stellen.",kopf:{von:"+44 7700 …"},
      teile:[["Hallo!"],["Ihr Paket konnte nicht zugestellt werden.",true,"Hast du überhaupt etwas bestellt?"],["Bezahlen Sie 1,99 € Gebühr,",true,"Will Geld oder Bankdaten"],["sonst geht es heute zurück:",true,"Zeitdruck"],["bit.ly/p4k3t-dhl",true,"Versteckter Kurz-Link"]],
      merke:"Paket-SMS mit Link und Gebühr sind fast immer Betrug. Frag lieber einen Erwachsenen."}),
    meldenBlockieren({titel:"Melden und blockieren",punkte:10,auftrag:"Ein Fremder schreibt dir komisch. Was machst du?",
      merke:"Bei komischen Fremden: <b>Screenshot</b> als Beweis, <b>melden</b>, <b>blockieren</b> – und einem Erwachsenen zeigen."}),
    trickStempel({titel:"Tricks erkennen 2",punkte:10,auftrag:"Noch mehr Tricks. Welcher Stempel passt?",
      runden:[["Dein Handy ist in Gefahr!!! Lade sofort diese App, <b>sonst sind alle Fotos weg</b>.","Sicherheits-Alarm","⚠️",1],
        ["Wer hat dich heimlich fotografiert? 👀 Hier gucken …","Unbekannt","❓",3],
        ["Hallo, ich bin's, Oma! Mein Handy ist kaputt. Kannst du mir Gutscheine kaufen?","+49 152 …","📱",4],
        ["Letzte Chance! Das Angebot endet <b>in 2 Minuten</b>!","Mega-Shop","🛍️",0],
        ["Du hast einen <b>500-€-Gutschein gewonnen</b>! Einfach hier eintragen.","Gutschein-Welt","💶",2]]}),
    fehlerJagd({titel:"Das Insta-Gewinnspiel",punkte:15,skin:"insta",auftrag:"Ein Gewinnspiel auf Insta. Finde die 4 verdächtigen Stellen!",kopf:{von:"apple_gewinnspiel_2026",av:"🍎",bild:"📱✨"},
      teile:[["iPhone 17 zu verschenken! 🎉"],["Wir verlosen 100 iPhones – jeder gewinnt!",true,"Jeder gewinnt? Das gibt es nicht"],["Folge uns und schick uns deine Handynummer per DM,",true,"Will deine Daten"],["Account erst seit gestern online,",true,"Ganz neuer Account – verdächtig"],["Gewinner werden in 10 Minuten gezogen!",true,"Zeitdruck"]],
      merke:"Große Firmen verlosen nicht über neue, fremde Accounts. Echte Accounts haben einen blauen Haken und viele alte Beiträge."}),
    memoryPaare({titel:"Fake-Profi",punkte:10,auftrag:"Letztes Memory: Was tust du bei …?",
      paare:[["🎁 Gratis-Gewinn","Ignorieren"],["👻 Kettenbrief","Löschen, nicht teilen"],["🔗 Komischer Link","Nicht klicken"],["⚠️ Viren-Pop-up","Mit ✕ schließen"],["😳 Fremder schreibt","Melden & blockieren"]],
      merke:"Du bist jetzt Fake-Profi! Im Zweifel immer: <b>stopp, nicht klicken, Erwachsene fragen.</b> 🕵️"}),
  ],
});
}

/* Station 7 · Nett im Netz – Klassenchat, Cybermobbing, Privatsphäre, Recht am eigenen Bild, Hilfe holen
   Seit 08.12.2026 als Laptop-Spiele (00-spiele8.js + Bausteine aus 00-spiele4/5.js), 25 Teile, Profi-Teile ab Teil 21.
   Ab dem ersten Unterricht mit der Station (St.7 ab 18.01.2027): Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
{
const K=(wer,st="froh")=>nnKopf(wer,st,30);
station({
  id:"chat",nr:7,ico:"💬",titel:"Nett im Netz",kapitel:"netz",
  kurz:"Fair chatten, Privates schützen und wissen, wo es Hilfe gibt",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  klp:"Informatik, Mensch und Gesellschaft: Kommunikation im Netz, Cybermobbing, Privatsphäre und Recht am eigenen Bild (Medienkompetenzrahmen NRW 3.3, 4.4)",
  schritte:[
    /* ---- Teil A: Fair chatten ---- */
    chatWaechter({titel:"Der Klassenchat",punkte:15,gruppe:"Klasse 5b",tempo:5200,auftrag:"Du passt auf den Klassenchat auf. <b>Klick jede gemeine Nachricht an!</b>",
      nachrichten:[["Sara","Morgen Sport. Turnschuhe nicht vergessen!",false,"Eine nette Erinnerung."],["Max","Wer findet Tim auch peinlich?",true,"Über jemanden lästern verletzt."],
        ["Ali","Ich hab die Hausaufgabe nicht verstanden. Hilft mir wer?",false,"Fragen ist immer okay."],["Lina","Klar, ich schick dir ein Foto vom Heft.",false,"Helfen ist super."],
        ["Ben","Ali ist sowieso zu dumm dafür.",true,"Beleidigungen sind nie okay."],["Mia","Alles Gute zum Geburtstag, Jonas!",false,"Glückwünsche sind nett."],
        ["Tom","Lasst Jonas nicht mit in die Gruppe!",true,"Jemanden absichtlich ausschließen ist gemein."],["Ela","Danke für deine Hilfe, Lina!",false,"Danke sagen ist freundlich."]],
      merke:"Hinter jedem Bildschirm sitzt ein Mensch mit Gefühlen. Schreib nur, was du auch <b>ins Gesicht</b> sagen würdest."}),
    wischWahl({titel:"Okay oder nicht okay?",punkte:10,auftrag:"Ist die Nachricht okay? Wisch die Karte – oder drück einen Knopf.",
      karten:[["Kann jemand mir die Mathe-Aufgabe erklären?",true,"Fragen ist immer okay.","Ali"],["50 Sticker hintereinander – um 2 Uhr nachts",false,"Das nervt alle und weckt sie auf.","Tom"],
        ["Super Tor heute im Sport!",true,"Ein Lob freut jeden.","Lina"],["Haha, schaut mal Mias Frisur!",false,"Auslachen tut weh.","Max"],
        ["Ich bin heute krank. Kann mir jemand die Hausaufgaben schicken?",true,"Ganz normale Frage.","Ela"],["Schreibt alle: Ben ist doof!",false,"Das ist Mobbing.","Unbekannt"],
        ["Tut mir leid wegen gestern.",true,"Sich entschuldigen ist stark.","Jonas"]],
      merke:"Im Chat sieht man kein Gesicht. Darum kommt vieles <b>härter</b> an, als es gemeint ist."}),
    nachrichtReparatur({titel:"Freundlich-Filter",punkte:15,auftrag:"Diese Nachricht tut weh. Klick auf die <b>roten Wörter</b> und mach sie freundlich!",
      runden:[{an:"Ali",teile:["Ali,",["du bist so dumm","das ist nicht schlimm","du bist so peinlich","alle lachen"],". Die Aufgabe war auf Seite 24,",["du Blindfisch","nicht 42","du Opfer","merk dir das endlich"],"."]},
        {an:"Mia",teile:["Mia, dein Bild",["sieht aus wie vom Baby","hat coole Farben","ist hässlich","ist voll langweilig"],". Den Hund",["kann man gar nicht erkennen","würde ich noch größer malen","malst du immer schlecht","finde ich furchtbar"],"."]},
        {an:"Jonas",teile:["Jonas,",["wegen dir haben wir verloren","nächstes Mal schaffen wir es","du bist der schlechteste","geh einfach nach Hause"],"! ",["Halt einfach die Klappe","Kopf hoch","Du nervst","Spiel nie wieder mit"],"."]}],
      merke:"Erst etwas Gutes sagen, dann einen Tipp geben. So kommt Kritik <b>freundlich</b> an."}),
    handyChat({titel:"Wie antwortest du?",punkte:15,auftrag:"Was antwortest du? Wähl die faire Antwort.",fertigText:"Fair geblieben!",
      szenen:[
        {von:"Lina",ico:K("Lina"),text:"Hä? Bei mir steht Seite 42 für die Hausaufgabe.",antwort:"Oh stimmt, danke!",
          optionen:[["Ich glaube, es ist Seite 24 – schau nochmal!",true,"Genau – freundlich verbessern hilft allen."],["Bist du blind oder was?",false,"Das verletzt. Fehler macht jeder mal."]]},
        {von:"Ben",ico:K("Ben","boese"),text:"Wegen dir haben wir das Spiel verloren!",antwort:"Okay, sorry. Ich war auch sauer.",
          optionen:[["Ich hatte keinen guten Tag. Nächstes Mal wieder!",true,"Stark! Ruhig bleiben ist nicht leicht."],["Halt die Klappe, du bist selbst schlecht!",false,"So wird der Streit nur größer."]]},
        {von:"Ela",ico:K("Ela"),text:"Ich hab eine 5 in Mathe. Ich bin so traurig.",antwort:"Danke, das hilft mir!",
          optionen:[["Das wird wieder! Sollen wir zusammen üben?",true,"Super – du tröstest und hilfst."],["Haha, ich hab eine 2!",false,"Das macht Ela noch trauriger."]]},
        {von:"Tom",ico:K("Tom"),text:"Kommst du heute Nachmittag zum Fußball?",antwort:"Schade! Dann bis Montag.",
          optionen:[["Heute nicht, ich muss meiner Oma helfen.",true,"Ehrlich und freundlich absagen ist völlig okay."],["Nein. Mit dir doch nicht.",false,"Absagen geht auch, ohne jemanden zu verletzen."]]}],
      merke:"Bei Streit: <b>erst durchatmen</b>, dann schreiben. Was einmal geschickt ist, kann man nicht zurückholen."}),
    memoryPaare({titel:"Netz-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["Cybermobbing","jemanden im Netz fertigmachen",NN_IC.stopp],["Blockieren","die Person kann dir nicht mehr schreiben",NN_IC.block],["Melden","der App Bescheid sagen",NN_IC.flagge],
        ["Privatsphäre","was nur dich etwas angeht",NN_IC.schloss],["Screenshot","ein Bild vom Bildschirm als Beweis",NN_IC.kamera]],
      merke:"<b>Cybermobbing</b> heißt: Jemand wird im Netz immer wieder fertiggemacht. Das ist nie okay."}),
    /* ---- Teil B: Privates schützen ---- */
    fliessband({titel:"Privat oder okay?",punkte:10,schild:"PRIVAT-FABRIK",leiste:"Privat-Band",auftrag:"Was darfst du im Netz erzählen? Klick die richtige Kiste!",
      toepfe:[["ok","Okay zu teilen",NN_IC.hoch],["pr","Bleibt privat",NN_IC.schloss]],
      karten:[["Lieblingsessen",NN_IC.herz,"ok"],["Adresse",NN_IC.pin,"pr"],["Handynummer",NN_IC.telefon,"pr"],["Lieblingstier",NN_IC.herz,"ok"],["Passwort",NN_IC.schloss,"pr"],
        ["Foto vor deinem Haus",NN_IC.kamera,"pr"],["Lieblingsspiel",NN_IC.hoch,"ok"],["Wann du allein zu Hause bist",NN_IC.uhr,"pr"],["Name deiner Schule",NN_IC.schule,"pr"],["Lieblingsfarbe",NN_IC.herz,"ok"]],
      merke:"Privates bleibt privat – vor allem bei Menschen, die du nur aus dem Netz kennst."}),
    profilSchutz({titel:"Dein Profil",punkte:15,app:"PixelTalk",name:"Mia",auftrag:"Mias Profil ist offen für alle. Stell die Schalter so, dass <b>Fremde nichts sehen</b>. Dann prüfen!",
      einst:[{t:"Profil privat",ic:"schloss",sicher:true,start:false,warum:"Ein privates Profil sehen nur Freunde.",sieht:"Alle Beiträge von Mia"},
        {t:"Profilbild für alle sichtbar",ic:"kamera",sicher:false,start:true,warum:"Fremde müssen dein Gesicht nicht sehen.",sieht:"Mias Gesicht"},
        {t:"Standort teilen",ic:"pin",sicher:false,start:true,warum:"Mit dem Standort weiß jeder, wo du bist.",sieht:"Wohnt: Duisburg-Homberg"},
        {t:"Handynummer zeigen",ic:"telefon",sicher:false,start:false,warum:"Deine Nummer gehört nur Freunden.",sieht:"Handy: 0157 …"},
        {t:"Nachrichten nur von Freunden",ic:"blase",sicher:true,start:false,warum:"Sonst können dir Fremde schreiben.",sieht:"Fremde können Mia schreiben"},
        {t:"Dunkles Design",ic:"gluehbirne",sicher:null,start:false}],
      merke:"Stell dein Profil auf <b>privat</b>. Standort und Handynummer bleiben aus."}),
    fehlerJagd({titel:"Fremde im Spiele-Chat",punkte:15,skin:"spiel",auftrag:"Ein Fremder schreibt dir im Spiel. Finde die <b>4 Stopp-Stellen</b>!",kopf:{von:"Gamer_Pro_12"},
      teile:[["Hey, du spielst echt gut!"],["Wollen wir zusammen ein Level spielen?"],["Schick mir doch mal ein Foto von dir.",true,"Fremde brauchen kein Foto von dir."],
        ["Ich schenk dir 1000 Münzen für deine Handynummer.",true,"Geschenke gegen Daten sind eine Falle."],["Lass uns lieber in einer anderen App schreiben.",true,"Fremde wollen dorthin, wo niemand mitliest."],
        ["Sag deinen Eltern nichts, das ist unser Geheimnis.",true,"Alarm! Solche Geheimnisse musst du nie für dich behalten."]],
      merke:"Kommt dir etwas komisch vor? <b>Chat beenden, blockieren, Erwachsenen zeigen.</b> Du bekommst dafür keinen Ärger."}),
    fotoDetektiv({titel:"Was verrät das Foto?",punkte:15,foto:"haus",auftrag:"Du willst dein neues Fahrrad posten. Finde <b>alles, was verrät, wo du wohnst</b>!",
      merke:"Bevor du ein Foto postest: Sieht man <b>Hausnummer, Straße, Schule oder Namen</b>? Dann lieber nicht – oder wegschneiden."}),
    /* ---- Teil C: Wenn es gemein wird ---- */
    handyChat({titel:"Wenn es gemein wird",punkte:15,auftrag:"Im Klassenchat wird jemand fertiggemacht. Was tust du?",fertigText:"Stark geholfen!",
      szenen:[
        {von:"Klasse 5b",ico:K("Klasse"),farbe:"#6b7390",text:"Max: Jonas ist so ein Loser. Lacht ihn alle aus! (12 Lach-Smileys)",antwort:"Lehrerin: Danke, dass du Bescheid sagst. Ich kümmere mich.",
          optionen:[["Nicht mitmachen, Screenshot machen, Lehrkraft Bescheid sagen",true,"Richtig! Das ist Cybermobbing – und du hilfst, es zu stoppen."],["Mitlachen, sonst bin ich als Nächstes dran",false,"Wer mitlacht, macht es schlimmer – auch mit einem Smiley."],["Einfach nichts tun",false,"Wegsehen hilft nur den Gemeinen."]]},
        {von:"Jonas",ico:K("Jonas","traurig"),text:"Warum lachen alle über mich?",antwort:"Danke. Das tut gut.",
          optionen:[["Das ist gemein von denen. Ich halte zu dir!",true,"Super! Wer gemobbt wird, braucht Freunde."],["Keine Ahnung, ist mir egal.",false,"Jonas fühlt sich dann noch einsamer."]]},
        {von:"Unbekannt",ico:K("Unbekannt","boese"),farbe:"#c23b2e",text:"Du bist hässlich. Keiner mag dich.",antwort:"(Kontakt blockiert)",
          optionen:[["Nicht antworten, Screenshot, blockieren, Erwachsenen zeigen",true,"Genau so! Du bist nicht schuld."],["Genauso gemein zurückschreiben",false,"Dann wird alles nur noch schlimmer."],["Es niemandem erzählen",false,"Allein ist es viel schwerer. Hol dir Hilfe!"]]}],
      merke:"Hilfe holen ist <b>kein Petzen</b>. Wer Mobbing meldet, ist mutig."}),
    schrittFolge({titel:"Erste Hilfe bei Gemeinheiten",punkte:10,ziel:"Dein Notfall-Plan",auftrag:"Jemand schreibt dir gemeine Sachen. Was machst du <b>zuerst</b>? Klick die Schritte der Reihe nach!",
      schritte:[["Nicht zurückschimpfen","stopp"],["Screenshot machen als Beweis","kamera"],["Absender melden","flagge"],["Absender blockieren","block"],["Einer Vertrauensperson zeigen","gruppe"]],
      merke:"Erst <b>Beweis sichern</b>, dann melden und blockieren. Sonst ist der Beweis weg."}),
    meldenBlockieren({titel:"Melden und blockieren",punkte:10,auftrag:"Ein Fremder schreibt dir komisch. Mach alles richtig!",
      merke:"<b>Screenshot</b> als Beweis, <b>melden</b>, <b>blockieren</b> – und einem Erwachsenen zeigen."}),
    handyChat({titel:"Recht am eigenen Bild",punkte:15,auftrag:"Fotos von anderen. Was ist richtig?",fertigText:"Bild-Profi!",
      szenen:[
        {von:"Lina",ico:K("Lina"),text:"Hast du das lustige Foto von mir gemacht? Postest du das?",antwort:"Danke, dass du fragst! Lieber nicht.",
          optionen:[["Nur wenn du einverstanden bist!",true,"Richtig! Jeder bestimmt selbst über Fotos von sich."],["Klar, ist doch lustig!",false,"Vielleicht findet Lina es gar nicht lustig."]]},
        {von:"Ben",ico:K("Ben"),text:"Ich hab dich beim Zähneputzen gefilmt. Das stell ich online!",antwort:"Okay, okay, ich lösch es.",
          optionen:[["Nein! Lösch das sofort, sonst hole ich eine Lehrkraft.",true,"Genau. Das ist dein Recht!"],["Na gut, ist eh egal.",false,"Es ist nicht egal. Du darfst Nein sagen."]]},
        {von:"Ela",ico:K("Ela"),text:"Darf ich das Klassenfoto in meinen Status stellen?",antwort:"Gute Idee, ich frag alle!",
          optionen:[["Frag vorher alle, die drauf sind.",true,"Super – dann ist niemand sauer."],["Ja, mach einfach.",false,"Auf dem Foto sind viele Kinder. Alle müssen Ja sagen."]]}],
      merke:"<b>Recht am eigenen Bild:</b> Fotos und Videos von anderen darfst du nur mit Erlaubnis posten."}),
    chatWaechter({titel:"Klassenchat 2",punkte:15,gruppe:"Fußball-AG",tempo:4400,auftrag:"Jetzt geht es schneller – und manche Gemeinheiten sind <b>versteckt</b>. Klick sie an!",
      nachrichten:[["Trainer","Training heute 16 Uhr!",false,"Normale Info."],["Tom","Bringt Wasser mit, es wird heiß.",false,"Ein guter Tipp."],
        ["Max","Ela kann eh nicht schießen. Die nehmen wir nicht ins Team.",true,"Ausschließen ist gemein."],["Ela","Ich übe aber jeden Tag!",false,"Ela erzählt nur von sich."],
        ["Ben","Ja klar, ganz bestimmt …",true,"Versteckter Spott: Ben macht sich lustig."],["Lina","Ela, du kannst mit mir üben!",false,"Lina hilft – super!"],
        ["Max","Wer Ela heute den Ball gibt, ist raus.",true,"Andere unter Druck setzen ist Mobbing."],["Jonas","Hört auf damit. Das ist fies.",false,"Jonas hält dagegen – stark!"],
        ["Ali","Bis später, Leute!",false,"Ganz normal."]],
      merke:"Auch Spott wie „Ja klar, ganz bestimmt …“ oder ein Lach-Smiley kann <b>gemein</b> sein."}),
    wischWahl({titel:"Gute Chat-Regeln?",punkte:10,links:"schlechte Regel",rechts:"gute Regel",okJa:"Gute Regel!",okNein:"Schlechte Regel!",fehlJa:"Das ist eine gute Regel.",fehlNein:"Diese Regel schadet.",
      auftrag:"Eure Klasse macht Chat-Regeln. Gute Regel oder schlechte?",
      karten:[["Wir schreiben freundlich.",true,"Freundlich geht immer."],["Wer nervt, fliegt raus.",false,"So werden Kinder ausgeschlossen."],["Keine Fotos von anderen ohne Erlaubnis.",true,"Recht am eigenen Bild."],
        ["Nach 21 Uhr ist Chat-Pause.",true,"Alle brauchen Schlaf."],["Jeder darf alles posten.",false,"Dann wird es schnell gemein."],["Streit klären wir in echt, nicht im Chat.",true,"Im Gespräch versteht man sich besser."],
        ["Wir lachen niemanden aus.",true,"So fühlt sich jeder wohl."]],
      merke:"Gute Regeln schützen <b>alle</b> – auch dich."}),
    nachrichtReparatur({titel:"Freundlich-Filter 2",punkte:15,auftrag:"Noch mehr Nachrichten reparieren. Jetzt sind es <b>drei</b> rote Stellen!",
      runden:[{an:"Lina",teile:["Lina,",["nerv nicht","danke für die Erinnerung"," schon wieder du","was willst du"],"! Ich",["hab keinen Bock auf dich","komme gleich","komme nie","bleib lieber weg"],". ",["Tschüss, Nervensäge","Bis gleich","Lass mich","Ist mir egal"],"."]},
        {an:"Ben",teile:["Ben, ",["dein Vortrag war voll lahm","dein Vortrag war spannend","du hast nur gestottert","das war peinlich"],". ",["Keiner hat zugehört","Die Bilder waren toll","Alle haben gelacht","Mach das nie wieder"],". Beim nächsten Mal ",["lass es einfach","sprich etwas lauter","bleib zu Hause","sag gar nichts"],"."]}],
      merke:"Freundliche Worte können dasselbe sagen – nur ohne zu verletzen."}),
    fehlerJagd({titel:"Der Gruppenchat",punkte:15,skin:"chat",auftrag:"In diesem Chat läuft etwas schief. Finde die <b>4 Nachrichten, die nicht okay sind</b>.",kopf:{von:"Klasse 5b"},
      teile:[["Lina: Wer hat die Mathe-Aufgaben?"],["Ben: Ich schick sie gleich."],["Max: Lasst uns Jonas aus der Gruppe werfen.",true,"Jemanden absichtlich ausschließen ist gemein."],
        ["Ela: Hier ist ein Foto von Jonas beim Schlafen.",true,"Ohne Erlaubnis kein Foto von anderen posten."],["Tom: Schickt das an alle weiter, sonst passiert euch was!",true,"Kettenbriefe machen Angst."],
        ["Sara: Morgen Sport, Turnschuhe nicht vergessen!"],["Max: Jonas ist so ein Loser.",true,"Beleidigungen sind nie okay."]],
      merke:"Wenn du so etwas siehst: nicht mitmachen, Screenshot machen, einer Lehrkraft zeigen."}),
    blitzQuiz({titel:"Wer hilft dir?",punkte:10,auftrag:"Im Netz passiert etwas Blödes. Wer hilft dir?",
      fragen:[{frage:"Wen kannst du <b>immer</b> fragen?",richtig:"Eltern oder Lehrkraft",falsch:["Den Fremden aus dem Chat","Niemanden"]},
        {frage:"Welche Nummer hilft Kindern – kostenlos?",richtig:"116 111",falsch:["0900 12345","110 110"]},
        {frage:"Wer hilft dir in der Schule bei Streit und Mobbing?",richtig:"Die Schulsozialarbeit",falsch:["Der Hausmeister am Kiosk","Niemand"]},
        {frage:"Wo helfen dir Jugendliche online?",richtig:"juuuport.de",falsch:["gratis-robux.net","Im Spiele-Chat"]},
        {frage:"Musst du Probleme im Netz allein lösen?",richtig:"Nein, Hilfe holen ist schlau",falsch:["Ja, sonst bin ich ein Petzer","Ja, immer"]}],
      merke:"<b>Nummer gegen Kummer: 116 111</b> – kostenlos von jedem Telefon. Du musst Probleme nicht allein lösen."}),
    fotoDetektiv({titel:"Foto an der Haltestelle",punkte:15,foto:"bus",auftrag:"Lea will dieses Foto posten. Finde <b>alles, was verrät, wer sie ist und wann sie wo ist</b>!",
      merke:"Auch <b>Uhrzeit und Ort</b> verraten viel: Ein Fremder wüsste, wo Lea jeden Morgen steht."}),
    handyChat({titel:"Online-Freunde",punkte:15,auftrag:"Jemand aus dem Netz will mehr. Was machst du?",fertigText:"Sicher entschieden!",
      szenen:[
        {von:"Brawl-Freund",ico:K("Brawl"),text:"Wir zocken so oft zusammen. Treffen wir uns am Samstag im Park?",antwort:"(Du hast deinen Eltern Bescheid gesagt.)",
          optionen:[["Nein, und ich erzähle es meinen Eltern.",true,"Richtig. Online kann sich jeder als Kind ausgeben."],["Klar, er ist ja nett.",false,"Du weißt nicht, wer wirklich dahinter steckt."]]},
        {von:"Lena, 11",ico:K("Lena"),text:"Machen wir einen Video-Anruf? Aber nur, wenn du allein im Zimmer bist.",antwort:"(Anruf abgelehnt)",
          optionen:[["Ablehnen und einem Erwachsenen Bescheid sagen",true,"Genau. „Nur wenn du allein bist“ ist ein Warnzeichen."],["Mitmachen, ist doch nur ein Video",false,"Fremde sollen dich nicht allein sehen."]]},
        {von:"Unbekannt",ico:K("Unbekannt2","boese"),farbe:"#6b7390",text:"Schau dir dieses Video an. (Ein Bild, das dir Angst macht.)",antwort:"(Du hast es deiner Mutter gezeigt.)",
          optionen:[["Nicht weiterschicken und einem Erwachsenen zeigen",true,"Super. Du hast nichts falsch gemacht."],["Allen in der Klasse zeigen",false,"So verbreitest du es weiter."]]}],
      merke:"Online-Freunde sind <b>Fremde</b>, bis deine Eltern sie kennen."}),
    /* ---- Profi-Teile ---- */
    fehlerJagd({titel:"Profi: Wer schreibt da wirklich?",punkte:15,skin:"insta",auftrag:"Profi! „Lena, 11“ will deine Freundin sein. Finde die <b>5 Warnzeichen</b> im Profil.",kopf:{von:"lena_11_official",av:K("Lena"),bild:nnKopf("Lena","froh",84)},
      teile:[["Hi! Ich bin Lena, 11 Jahre."],["Profil erst seit gestern online.",true,"Ganz neue Profile sind oft Fakes."],["Ich mag Pferde und Musik."],
        ["Welche Schule gehst du? Wo wohnst du genau?",true,"Fragt nach deinem Wohnort."],["Ich schick dir eine Gutschein-Karte, wenn du mir Fotos schickst.",true,"Geschenke gegen Fotos: Das ist eine Falle."],
        ["Lösch unseren Chat danach lieber.",true,"Spuren verwischen = Alarm."],["Du bist viel reifer als die anderen in deinem Alter.",true,"Schmeicheln, um Vertrauen zu gewinnen."]],
      merke:"Erwachsene geben sich im Netz manchmal als Kinder aus. Bei <b>Geheimnissen, Geschenken und Foto-Wünschen</b>: sofort Erwachsenen zeigen."}),
    chatWaechter({titel:"Profi: Chat-Wächter",punkte:20,gruppe:"Klassenfahrt 5b",tempo:3800,auftrag:"Profi! Der Chat läuft <b>schnell</b>. Stopp alle Gemeinheiten – auch die versteckten!",
      nachrichten:[["Lehrerin","Abfahrt Montag 8 Uhr am Bus!",false,"Wichtige Info."],["Sara","Ich freu mich so!",false,"Freude teilen ist schön."],
        ["Max","Wer will neben Ali sitzen? Niemand, oder?",true,"Ali wird ausgeschlossen."],["Ali","Ich sitz auch gern allein.",false,"Ali erzählt nur, wie es ihm geht."],
        ["Ben","Ich hab ein Video von Mia beim Schnarchen. Soll ich?",true,"Ohne Erlaubnis kein Video posten."],["Lina","Ali, du kannst neben mir sitzen!",false,"Lina ist nett."],
        ["Tom","Mia schnarcht wie ein Traktor! Haha",true,"Auslachen ist gemein."],["Ela","Kann mir jemand einen Schlafsack leihen?",false,"Normale Frage."],
        ["Max","Wer Lina mag, ist auch raus!",true,"Druck auf andere: Mobbing."],["Jonas","Lasst das. Wir wollen alle Spaß haben.",false,"Jonas hält dagegen – super."],
        ["Mia","Ich freu mich auf die Nachtwanderung!",false,"Ganz normal."]],
      merke:"Mobbing ist oft leise: Ausschließen, Spott, Druck. <b>Du kannst es stoppen.</b>"}),
    profilSchutz({titel:"Profi: Sicher in der Spiele-App",punkte:15,app:"BlockWorld",name:"Ali",auftrag:"Profi! Ali spielt BlockWorld. Stell die App <b>sicher</b> ein – Vorsicht, nicht alles ist falsch!",
      einst:[{t:"Fremde dürfen Freundschafts-Anfragen schicken",ic:"gruppe",sicher:false,start:true,warum:"Freunde sollen nur Leute werden, die du kennst.",sieht:"Kann Ali als Freund hinzufügen"},
        {t:"Sprach-Chat mit allen",ic:"blase",sicher:false,start:true,warum:"Fremde sollen deine Stimme nicht hören.",sieht:"Kann mit Ali sprechen"},
        {t:"Echten Namen anzeigen",ic:"auge",sicher:false,start:false,warum:"Nimm lieber einen Spielnamen.",sieht:"Echter Name: Ali Demir"},
        {t:"Eltern-Bericht jede Woche",ic:"schild",sicher:true,start:true,warum:"Der Bericht hilft deinen Eltern, dich zu schützen."},
        {t:"Online-Status verstecken",ic:"uhr",sicher:true,start:false,warum:"Fremde müssen nicht wissen, wann du spielst.",sieht:"Ist gerade online, jeden Tag ab 15 Uhr"},
        {t:"Musik im Spiel",ic:"herz",sicher:null,start:true}],
      merke:"In Spielen gilt: <b>Spielname statt echtem Namen</b>, Chat nur mit Freunden, Fremde nicht als Freunde annehmen."}),
    schrittFolge({titel:"Profi: Erst denken, dann posten",punkte:15,ziel:"Dein Post-Check",auftrag:"Profi! Du willst ein Foto posten. Bring den <b>Post-Check</b> in die beste Reihenfolge.",
      schritte:[["Ist auf dem Foto noch jemand? Dann erst fragen.","gruppe"],["Verrät das Foto, wo ich wohne?","pin"],["Würde ich das auch Oma zeigen?","auge"],["Wer darf es sehen? Nur Freunde!","schloss"],["Jetzt posten","hoch"]],
      merke:"Was einmal im Netz ist, bleibt oft <b>für immer</b>. Darum: erst prüfen, dann posten."}),
    memoryPaare({titel:"Profi-Memory",punkte:10,auftrag:"Letztes Memory: Was tust du bei …?",
      paare:[["Gemeine Nachricht","Screenshot, melden, blockieren",NN_IC.kamera],["Foto von Freunden","Vorher fragen",NN_IC.hand],["Fremder will Fotos","Erwachsenen zeigen",NN_IC.stopp],
        ["Jemand wird ausgelacht","Dazu halten, Hilfe holen",NN_IC.herz],["Profil einrichten","Auf privat stellen",NN_IC.schloss]],
      merke:"Du bist jetzt <b>Netz-Profi</b>: freundlich schreiben, Privates schützen, Hilfe holen."}),
  ],
});
}

/* Station: Pixel-Werkstatt (KLP Inhaltsfeld „Information und Daten“):
   Daten vs. Information, binär decodieren und codieren, Farbcodes, Daten verkleinern (Lauflänge),
   Fehler finden (Prüfbit-Zaubertrick), eigenes Bild mit Code-Ansicht. Ca. 60 Minuten. */
(()=>{
const SW=["#FFFFFF","#1B1B1F"];
const PAL=["#FFFFFF","#1B1B1F","#E5383B","#2DA44E","#F5C518","#2F6FDE","#8B5A2B","#F28CB8","#F08A24","#8E5BD6"];
const NAMEN=["Weiß","Schwarz","Rot","Grün","Gelb","Blau","Braun","Rosa","Orange","Lila"];
const zahlen=z=>z.join("").split("").map(Number);

const BILDER={
  pfeil:["00011000","00111100","01111110","11111111","00011000","00011000","00011000","00011000"],
  boot:["00010000","00011000","00011100","00011110","00010000","11111111","01111110","00111100"],
  alien:["00100100","00011000","00111100","01011010","11111111","10111101","10100101","00100100"],
  herz:["00000000","01100110","11111111","11111111","01111110","00111100","00011000","00000000"],
  smiley:["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"],
  haus:["00011000","00111100","01111110","11111111","01000010","01011010","01011010","01111110"],
  apfel:["00003200","00003000","01111110","11111111","11111111","11111111","01111110","00111100"],
  sonne:["00111100","01111110","01111110","00111100","00000000","22222222","22222222","22222222"],
  tanne:["00011000","00111100","01111110","00111100","01111110","11111111","00011000","00011000"],
  pilz:["00111100","01111110","11111111","00011000","00011000","00111100"],
  herz5:["01010","11111","11111","01110","00100"],
  pfeil:["00011000","00111100","01111110","11111111","00011000","00011000","00011000","00011000"],
};
/* Farbcodes: In jedem Bild gilt ein eigener Schlüssel (1, 2, 3 …). 0 ist immer weiß. */
const SCHLUESSEL={
  apfel:[["Rot","#E5383B"],["Grün","#2DA44E"],["Braun","#8B5A2B"]],
  sonne:[["Gelb","#F5C518"],["Blau","#2F6FDE"]],
};

/* Wird beim Tippen auf „Weiter“ aufgerufen. true = richtig. Ab dem 3. Fehlversuch werden falsche Kästchen rot umrandet. */
function pruefen(ctx,raster,soll,punkte,box){
  if(raster.werte.every(x=>x===0)){box.className="msg no";box.textContent="Mal zuerst das Bild, dann tippe auf „Weiter“.";return false} // aus Versehen getippt: kein Abzug
  const stand=raster.werte.join("");
  const falsch=[];soll.forEach((x,k)=>{if(raster.werte[k]!==x)falsch.push(k)});
  if(falsch.length&&stand===ctx.daten.letzterFehler){box.className="msg no";box.textContent=`Du hast noch nichts geändert. Noch ${falsch.length===1?"1 Kästchen ist":falsch.length+" Kästchen sind"} falsch.`;return false}
  ctx.daten.versuche=(ctx.daten.versuche||0)+1;ctx.speichern();
  if(!falsch.length){raster.markiere([]);box.className="msg ok";box.textContent="Richtig! Alle Kästchen stimmen.";ctx.geschafft(punkte);return true}
  ctx.fehler();ctx.daten.letzterFehler=stand;ctx.speichern();
  box.className="msg no";
  box.textContent=falsch.length===1?"Fast! Noch 1 Kästchen ist falsch.":`Noch ${falsch.length} Kästchen sind falsch.`;
  if(ctx.daten.versuche>=3){raster.markiere(falsch);box.textContent+=" Sie sind jetzt rot umrandet."}
  box.scrollIntoView({block:"nearest",behavior:"smooth"});
  return false;
}

function abmalen(name,titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const soll=zahlen(BILDER[name]);
  el.innerHTML=`<p>Mal das Bild links genau ab. Tippe auf ein Kästchen, dann wird es schwarz. Nochmal tippen macht es wieder weiß. Du kannst auch ziehen.</p>
    <div class="paar"><div><p class="eyebrow">Vorlage</p><div id="a"></div></div><div><p class="eyebrow">Dein Bild</p><div id="b"></div></div></div>
    <div class="row noprint" style="margin-top:14px"><button class="btn ghost" id="l">Alles löschen</button><span class="muted small">Fertig? Tippe unten auf „Weiter“ – dann wird geprüft.</span></div><div id="m"></div>`;
  el.querySelector("#a").append(pixelRaster({w:8,h:8,werte:soll,palette:SW}).el);
  const r=pixelRaster({w:8,h:8,werte:ctx.daten.bild,palette:SW,malbar:true,onAenderung:v=>{ctx.daten.bild=v.slice();ctx.speichern()}});
  el.querySelector("#b").append(r.el);
  ctx.pruefer=()=>pruefen(ctx,r,soll,punkte,el.querySelector("#m"));
  ctx.loesung=()=>r.setzeAlle(soll);
  el.querySelector("#l").onclick=()=>{if(confirm("Wirklich alles löschen?"))r.setzeAlle(Array(64).fill(0))};
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

function codeBild(name,titel,punkte,farbig,merke){return{titel,punkte,merke,zeige(el,ctx){
  const roh=BILDER[name],soll=zahlen(roh);
  const key=farbig?SCHLUESSEL[name]:null;
  const pal=farbig?["#FFFFFF",...key.map(x=>x[1])]:SW;
  const ziffer=c=>farbig&&c!=="0"?`<span class="z" style="--c:${pal[+c]}">${c}</span>`:`<span>${c}</span>`;
  el.innerHTML=(farbig
    ?`<div class="regel"><b>Neue Regel:</b> Jetzt ist jede Zahl eine <b>Farbe</b>. Schau in den Schlüssel: Welche Zahl ist welche Farbe?</div>
      <p class="eyebrow" style="margin-top:12px">Schlüssel – tippe auf eine Farbe, dann auf die Kästchen</p><div class="schluessel" id="key">${key.map(([n,c],k)=>`<button data-f="${k+1}" style="--c:${c}"><b>${k+1}</b><span class="sw"></span>${n}</button>`).join("")}<button data-f="0" class="rad" style="--c:#fff"><b>0</b><span class="sw"></span>Weiß 🧽</button></div>`
    :`<p>Das ist ein Geheimcode. <b>1</b> heißt schwarz, <b>0</b> heißt weiß. Mal jede Zeile so, wie der Code es sagt. Was kommt heraus?</p>`)+
    `<div class="paar"><div><p class="eyebrow">Code</p><ol class="code">${roh.map(z=>`<li>${z.split("").map(ziffer).join("")}</li>`).join("")}</ol></div>
    <div><p class="eyebrow">Dein Bild</p><div id="b"></div></div></div>
    <div class="row noprint" style="margin-top:14px"><button class="btn ghost" id="l">Alles löschen</button><span class="muted small">Fertig? Tippe unten auf „Weiter“ – dann wird geprüft.</span></div><div id="m"></div>`;
  let wahl=1;
  if(farbig){const knoepfe=el.querySelectorAll("#key button");
    const setze=f=>{wahl=f;knoepfe.forEach(b=>b.classList.toggle("an",+b.dataset.f===f))};
    knoepfe.forEach(b=>b.onclick=()=>setze(+b.dataset.f));setze(1)}
  const r=pixelRaster({w:8,h:8,werte:ctx.daten.bild,palette:pal,malbar:true,farbe:()=>wahl,onAenderung:v=>{ctx.daten.bild=v.slice();ctx.speichern()}});
  el.querySelector("#b").append(r.el);
  const zeilen=el.querySelectorAll(".code li");
  const leuchte=z=>zeilen.forEach((li,k)=>li.classList.toggle("an",k===z));
  r.el.addEventListener("pointerover",e=>{const k=e.target.dataset?.k;if(k!=null)leuchte(Math.floor(k/8))});
  r.el.addEventListener("pointermove",e=>{const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.dataset?.k!=null&&t.parentNode===r.el)leuchte(Math.floor(t.dataset.k/8))});
  r.el.addEventListener("pointerleave",()=>leuchte(-1));
  ctx.pruefer=()=>pruefen(ctx,r,soll,punkte,el.querySelector("#m"));
  ctx.loesung=()=>r.setzeAlle(soll);
  el.querySelector("#l").onclick=()=>{if(confirm("Wirklich alles löschen?"))r.setzeAlle(Array(64).fill(0))};
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

/* ---------- Codieren: Das Kind schreibt selbst den Code zu einem Bild (0/1-Knöpfe antippen) ---------- */
function codieren(name,titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const roh=BILDER[name],soll=zahlen(roh),h=roh.length;
  const code=ctx.daten.code||(ctx.daten.code=Array(8*h).fill(0));
  el.innerHTML=`<div class="regel"><b>Jetzt andersrum!</b> Du siehst das Bild und schreibst den Code. Tippe auf eine Zahl, dann wird aus 0 eine 1. Schwarz = 1, weiß = 0.</div>
    <div class="paar" style="margin-top:12px"><div><p class="eyebrow">Bild</p><div id="a"></div></div>
    <div><p class="eyebrow">Dein Code</p><div class="tipp-code" id="c">${roh.map((_,z)=>`<div class="tz">${Array.from({length:8},(_,s)=>`<button data-i="${z*8+s}">${code[z*8+s]}</button>`).join("")}</div>`).join("")}</div></div></div>
    <div id="m"></div>`;
  el.querySelector("#a").append(pixelRaster({w:8,h,werte:soll,palette:SW}).el);
  const knoepfe=[...el.querySelectorAll("#c button")];
  const zeig=()=>knoepfe.forEach((b,k)=>{b.textContent=code[k];b.classList.toggle("eins",code[k]===1)});zeig();
  knoepfe.forEach(b=>b.onclick=()=>{const k=+b.dataset.i;code[k]=code[k]?0:1;b.classList.remove("falsch");zeig();ctx.speichern()});
  ctx.pruefer=()=>{const m=el.querySelector("#m");
    if(code.every(x=>x===0)){m.className="msg no";m.textContent="Tippe zuerst die Zahlen an, dann auf „Weiter“.";return false}
    const falsch=[];soll.forEach((x,k)=>{if(code[k]!==x)falsch.push(k)});
    if(!falsch.length){m.className="msg ok";m.textContent="Richtig! Du hast das Bild codiert – wie ein Computer.";ctx.geschafft(punkte);return true}
    const stand=code.join("");if(stand!==ctx.daten.letzterFehler){ctx.fehler();ctx.daten.letzterFehler=stand;ctx.daten.versuche=(ctx.daten.versuche||0)+1;ctx.speichern()}
    m.className="msg no";m.textContent=falsch.length===1?"Fast! Noch 1 Zahl ist falsch.":`Noch ${falsch.length} Zahlen sind falsch.`;
    if((ctx.daten.versuche||0)>=3){knoepfe.forEach((b,k)=>b.classList.toggle("falsch",falsch.includes(k)));m.textContent+=" Sie sind jetzt rot."}
    return false};
  ctx.loesung=()=>{soll.forEach((x,k)=>code[k]=x);zeig()};
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

/* ---------- Kurzschrift: lange Codes kürzer schreiben (immer: erst weiß, dann schwarz, dann weiß …) ---------- */
/* Läufe einer Zeile: [{c:"0"|"1", n}] – gleiche Farben hintereinander zusammengefasst */
const laeufe=z=>{const r=[];for(const c of z){if(r.length&&r[r.length-1].c===c)r[r.length-1].n++;else r.push({c,n:1})}return r};
const SQ_W=`<i class="sq"></i>`,SQ_S=`<i class="sq s"></i>`;
const kurzText=z=>laeufe(z).map(l=>`<span class="lauf"><b>${l.n}</b>${l.c==="1"?SQ_S:SQ_W}</span>`).join("");

function kurzLesen(name,titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const roh=BILDER[name],soll=zahlen(roh);
  el.innerHTML=`<div class="regel"><b>Kurzschrift:</b> Statt ${SQ_W.repeat(3)+SQ_S.repeat(2)+SQ_W.repeat(3)} schreibt der Computer kurz: <b>3${SQ_W} 2${SQ_S} 3${SQ_W}</b>. Das spart Platz! Lies jede Zeile und mal das Bild.</div>
    <div class="paar" style="margin-top:12px"><div><p class="eyebrow">Kurzschrift</p><ol class="kurz">${roh.map(z=>`<li>${kurzText(z)}</li>`).join("")}</ol></div>
    <div><p class="eyebrow">Dein Bild</p><div id="b"></div></div></div>
    <div class="row noprint" style="margin-top:14px"><button class="btn ghost" id="l">Alles löschen</button><span class="muted small">Fertig? Tippe unten auf „Weiter“ – dann wird geprüft.</span></div><div id="m"></div>`;
  const r=pixelRaster({w:8,h:roh.length,werte:ctx.daten.bild,palette:SW,malbar:true,onAenderung:v=>{ctx.daten.bild=v.slice();ctx.speichern()}});
  el.querySelector("#b").append(r.el);
  const zeilen=el.querySelectorAll(".kurz li"),leuchte=z=>zeilen.forEach((li,k)=>li.classList.toggle("an",k===z));
  r.el.addEventListener("pointermove",e=>{const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.dataset?.k!=null&&t.parentNode===r.el)leuchte(Math.floor(t.dataset.k/8))});
  r.el.addEventListener("pointerleave",()=>leuchte(-1));
  ctx.pruefer=()=>pruefen(ctx,r,soll,punkte,el.querySelector("#m"));
  ctx.loesung=()=>r.setzeAlle(soll);
  el.querySelector("#l").onclick=()=>{if(confirm("Wirklich alles löschen?"))r.setzeAlle(Array(soll.length).fill(0))};
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

function kurzSchreiben(name,titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const roh=BILDER[name],soll=roh.map(laeufe);
  const ein=ctx.daten.ein||(ctx.daten.ein=soll.map(l=>l.map(()=>"")));
  const lang=roh.length*8,kurz=soll.flat().length;
  el.innerHTML=`<div class="regel"><b>Jetzt du!</b> Jede Zeile ist in Kästen aufgeteilt. <b>Zähl die Kästchen in jedem Kasten</b> und schreib die Zahl darunter.</div>
    <div class="kurz-tabelle">${soll.map((l,z)=>`<div class="kzeile">${l.map((x,k)=>`<div class="gruppe"><div class="kaest">${`<i class="${x.c==="1"?"s":""}"></i>`.repeat(x.n)}</div><input inputmode="numeric" maxlength="1" placeholder="?" data-z="${z}" data-k="${k}" value="${esc(ein[z][k])}" aria-label="Anzahl"></div>`).join("")}</div>`).join("")}</div>
    <p class="muted" style="margin-top:12px">📦 Normal braucht das Bild <b>${lang} Zahlen</b>. In Kurzschrift nur <b>${kurz} Zahlen</b>!</p><div id="m"></div>`;
  const felder=[...el.querySelectorAll(".kurz-tabelle input")];
  felder.forEach((f,i)=>f.oninput=()=>{f.value=f.value.replace(/\D/g,"").slice(-1);ein[+f.dataset.z][+f.dataset.k]=f.value;f.classList.remove("falsch");ctx.speichern();
    if(f.value&&felder[i+1])felder[i+1].focus()});
  ctx.pruefer=()=>{const m=el.querySelector("#m");
    if(ein.flat().every(x=>x==="")){m.className="msg no";m.textContent="Schreib zuerst die Zahlen in die Felder, dann tippe auf „Weiter“.";return false}
    const falsch=[];soll.forEach((l,z)=>l.forEach((x,k)=>{if(+ein[z][k]!==x.n||ein[z][k]==="")falsch.push(`${z}_${k}`)}));
    if(!falsch.length){m.className="msg ok";m.textContent="Richtig! Du hast die Daten kleiner gemacht.";ctx.geschafft(punkte);return true}
    const stand=JSON.stringify(ein);if(stand!==ctx.daten.letzterFehler){ctx.fehler();ctx.daten.letzterFehler=stand;ctx.daten.versuche=(ctx.daten.versuche||0)+1;ctx.speichern()}
    m.className="msg no";m.textContent=falsch.length===1?"Fast! Noch 1 Zahl stimmt nicht.":`Noch ${falsch.length} Zahlen stimmen nicht.`;
    if((ctx.daten.versuche||0)>=2){felder.forEach(f=>f.classList.toggle("falsch",falsch.includes(`${f.dataset.z}_${f.dataset.k}`)));m.textContent+=" Sie sind jetzt rot."}
    return false};
  ctx.loesung=()=>felder.forEach(f=>{const n=soll[+f.dataset.z][+f.dataset.k].n;f.value=n;ein[+f.dataset.z][+f.dataset.k]=String(n)});
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

/* ---------- Zaubertrick (Prüfbit): In jeder Reihe und Spalte ist die Zahl der schwarzen Kästchen gerade.
   Der Zauberer dreht heimlich ein Kästchen um – das Kind findet es. So erkennt der Computer Übertragungsfehler. ---------- */
const N=6;
function neueRunde(){const g=Array(N*N).fill(0);
  for(let z=0;z<N-1;z++)for(let s=0;s<N-1;s++)g[z*N+s]=Math.random()<.45?1:0;
  for(let z=0;z<N-1;z++)g[z*N+N-1]=g.slice(z*N,z*N+N-1).reduce((a,b)=>a+b,0)%2;
  for(let s=0;s<N;s++){let n=0;for(let z=0;z<N-1;z++)n+=g[z*N+s];g[(N-1)*N+s]=n%2}
  return{g,dreh:null}}
function zauber(titel,punkte,runden,hilfe,merke){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.geschafft=d.geschafft||0;if(!d.runde)d.runde=neueRunde();ctx.speichern();
  const zeichne=()=>{const {g,dreh}=d.runde;
    const zs=z=>g.slice(z*N,z*N+N).reduce((a,b)=>a+b,0),ss=s=>{let n=0;for(let z=0;z<N;z++)n+=g[z*N+s];return n};
    el.innerHTML=`<div class="regel">🎩 <b>Der Trick:</b> In jeder Reihe und jeder Spalte sind <b>gerade viele</b> schwarze Kästchen (0, 2, 4 oder 6). Der Zauberer dreht heimlich <b>ein</b> Kästchen um. Wo ist jetzt eine Reihe <b>und</b> eine Spalte ungerade? Da ist es!</div>
      <p class="eyebrow" style="margin-top:12px">Runde ${Math.min(d.geschafft+1,runden)} von ${runden} · ${d.geschafft} geschafft</p>
      <div class="zauber${hilfe?" hilfe":""}">${Array.from({length:N},(_,z)=>Array.from({length:N},(_,s)=>`<button data-i="${z*N+s}" class="${g[z*N+s]?"s":""}" ${dreh==null?"disabled":""}></button>`).join("")+(hilfe?`<span class="zahl">${zs(z)}</span>`:"")).join("")}
        ${hilfe?Array.from({length:N},(_,s)=>`<span class="zahl">${ss(s)}</span>`).join("")+"<span></span>":""}</div>
      <div class="row" style="margin-top:14px">${d.geschafft>=runden?"":dreh==null?`<button class="btn" id="zaub">🎩 Zaubern! Ein Kästchen umdrehen</button>`:`<span class="msg" style="margin:0">Tippe auf das umgedrehte Kästchen!</span>`}</div><div id="m"></div>`;
    if(hilfe)el.querySelector(".zauber").style.gridTemplateColumns=`repeat(${N},1fr) 2.2em`;
    const z=el.querySelector("#zaub");if(z)z.onclick=()=>{const g2=d.runde.g;el.querySelector(".zauber").classList.add("wackeln");
      setTimeout(()=>{const i=Math.floor(Math.random()*N*N);g2[i]=g2[i]?0:1;d.runde.dreh=i;ctx.speichern();zeichne()},600)};
    el.querySelectorAll(".zauber button:not([disabled])").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(i===d.runde.dreh){b.classList.add("gefunden");d.geschafft++;d.runde=neueRunde();ctx.speichern();
        if(d.geschafft>=runden){ctx.geschafft(punkte);setTimeout(()=>{zeichne();const m=el.querySelector("#m");m.className="msg ok";m.textContent="🎉 Super! Du hast den Trick durchschaut. Tippe auf „Weiter“."},500)}
        else{toast("Gefunden!");setTimeout(zeichne,700)}}
      else{ctx.fehler();b.classList.add("daneben");toast("Nicht das – zähl die schwarzen Kästchen in jeder Reihe!")}});
  };
  zeichne();
  ctx.pruefer=()=>{const m=el.querySelector("#m");m.className="msg no";m.textContent=`Noch ${runden-d.geschafft} ${runden-d.geschafft===1?"Runde":"Runden"}!`;return false};
  ctx.loesung=()=>{if(d.runde.dreh!=null){const b=el.querySelector(`.zauber button[data-i="${d.runde.dreh}"]`);if(b)b.classList.add("gefunden")}else toast("Erst „Zaubern“ tippen")};
}}}

/* ---------- Pixel-Rätsel (Nonogramm): Die Zahlen am Rand sagen, wie viele schwarze Kästchen nebeneinander liegen ---------- */
const hinweise=zeile=>{const r=[];let n=0;for(const c of zeile){if(c===1)n++;else if(n){r.push(n);n=0}}if(n)r.push(n);return r.length?r:[0]};
function nonogramm(name,titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const roh=BILDER[name],h=roh.length,w=roh[0].length,soll=zahlen(roh);
  const reihe=z=>soll.slice(z*w,z*w+w),spalte=sp=>Array.from({length:h},(_,z)=>soll[z*w+sp]);
  const rh=Array.from({length:h},(_,z)=>hinweise(reihe(z))),sh=Array.from({length:w},(_,sp)=>hinweise(spalte(sp)));
  el.innerHTML=`<div class="regel">🧩 <b>Pixel-Rätsel:</b> Die Zahlen sagen dir, wie viele <b>schwarze Kästchen nebeneinander</b> liegen. „2 1“ heißt: erst 2 schwarze, dann Lücke, dann 1 schwarzes. Eine Zahl wird <b style="color:var(--good)">grün</b>, wenn die Reihe passt.</div>
    <div class="nono" style="--w:${w}"><div></div><div class="sh">${sh.map((x,sp)=>`<span data-s="${sp}">${x.join("<br>")}</span>`).join("")}</div>
      <div class="rh">${rh.map((x,z)=>`<span data-r="${z}">${x.join(" ")}</span>`).join("")}</div><div id="b"></div></div>
    <div class="row noprint" style="margin-top:14px"><button class="btn ghost" id="l">Alles löschen</button><span class="muted small">Fertig? Tippe unten auf „Weiter“.</span></div><div id="m"></div>`;
  const pruefeZeilen=v=>{
    for(let z=0;z<h;z++)el.querySelector(`[data-r="${z}"]`).classList.toggle("ok",hinweise(v.slice(z*w,z*w+w)).join()===rh[z].join());
    for(let sp=0;sp<w;sp++)el.querySelector(`[data-s="${sp}"]`).classList.toggle("ok",hinweise(Array.from({length:h},(_,z)=>v[z*w+sp])).join()===sh[sp].join())};
  const r=pixelRaster({w,h,werte:ctx.daten.bild,palette:SW,malbar:true,onAenderung:v=>{ctx.daten.bild=v.slice();ctx.speichern();pruefeZeilen(v)}});
  el.querySelector("#b").append(r.el);r.el.style.maxWidth="none";pruefeZeilen(r.werte);
  ctx.pruefer=()=>pruefen(ctx,r,soll,punkte,el.querySelector("#m"));
  ctx.loesung=()=>r.setzeAlle(soll);
  el.querySelector("#l").onclick=()=>{if(confirm("Wirklich alles löschen?"))r.setzeAlle(Array(w*h).fill(0))};
  if(ctx.geloest){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Schon gelöst. Weiter geht's!"}
}}}

/* ---------- Farbmischer: Bildschirm-Farben entstehen aus 3 Lampen (Rot, Grün, Blau). Jede Lampe: aus / halb / an.
   Für den Computer ist jede Farbe 3 Zahlen (0, 128 oder 255). ---------- */
const STUFEN=[0,128,255],STUFE_TEXT=["aus","halb","an"];
const ZIELE=[
  {n:"Rot",s:[2,0,0],tipp:"Mach nur die rote Lampe an."},
  {n:"Gelb",s:[2,2,0],tipp:"Komisch, aber wahr: <b>Rot + Grün</b> ergibt bei Licht <b>Gelb</b>!"},
  {n:"Weiß",s:[2,2,2],tipp:"Was passiert, wenn <b>alle drei</b> Lampen an sind?"},
  {n:"Lila",s:[1,0,2],tipp:"<b>Halb Rot</b> und <b>ganz Blau</b>."},
];
const rgb=st=>st.map(x=>STUFEN[x]).join(",");
function farbmischer(titel,punkte,merke){return{titel,punkte,merke,zeige(el,ctx){
  const d=ctx.daten;d.runde=d.runde||0;d.s=d.s||[0,0,0];
  const zeichne=()=>{
    if(d.runde>=ZIELE.length){el.innerHTML=`<div class="msg ok">🎨 Alle Farben gemischt! Tippe auf „Weiter“.</div>`;return}
    const ziel=ZIELE[d.runde];
    el.innerHTML=`<div class="regel">🔦 Jeder Bildschirm hat winzige <b>Lampen</b> in Rot, Grün und Blau. Tippe auf die Lampen, bis deine Farbe aussieht wie das Ziel. Jede Lampe: <b>aus → halb → an</b>.</div>
      <p class="eyebrow" style="margin-top:12px">Farbe ${d.runde+1} von ${ZIELE.length}</p><p class="tipp">💡 Tipp: ${ziel.tipp}</p>
      <div class="mischer"><div class="felder"><div><div class="feld" style="background:rgb(${rgb(ziel.s)})"></div><b>Ziel: ${ziel.n}</b></div>
        <div><div class="feld" id="du"></div><b>Deine Farbe</b></div></div>
        <div><div class="lampen">${["Rot","Grün","Blau"].map((n,k)=>`<button class="lampe l${k}" data-k="${k}"><span class="birne"></span><b>${n}</b><span class="stufe"></span></button>`).join("")}</div>
        <p class="muted" style="margin-top:10px">Für den Computer ist deine Farbe: <b id="code"></b></p></div></div><div id="m"></div>`;
    const male=()=>{el.querySelector("#du").style.background=`rgb(${rgb(d.s)})`;
      el.querySelectorAll(".lampe").forEach(b=>{const k=+b.dataset.k;b.dataset.st=d.s[k];b.querySelector(".stufe").textContent=`${STUFE_TEXT[d.s[k]]} (${STUFEN[d.s[k]]})`});
      el.querySelector("#code").textContent=d.s.map(x=>STUFEN[x]).join(", ")};male();
    el.querySelectorAll(".lampe").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;d.s[k]=(d.s[k]+1)%3;male();ctx.speichern();
      if(d.s.join()===ZIELE[d.runde].s.join()){const m=el.querySelector("#m");m.className="msg ok";m.textContent="Genau richtig! Tippe auf „Weiter“."}});
  };
  zeichne();
  ctx.pruefer=()=>{const m=el.querySelector("#m");
    if(d.runde>=ZIELE.length){ctx.geschafft(punkte);return true}
    if(d.s.join()===ZIELE[d.runde].s.join()){d.runde++;d.s=[0,0,0];ctx.speichern();
      if(d.runde>=ZIELE.length){ctx.geschafft(punkte);return true}
      toast("Perfekt gemischt! 🎨 Nächste Farbe");zeichne();return false}
    m.className="msg no";m.textContent="Noch nicht gleich – schau dir den Tipp oben an.";return false};
  ctx.loesung=()=>{if(d.runde<ZIELE.length){d.s=ZIELE[d.runde].s.slice();zeichne()}};
}}}

const MIN_PIXEL=40;
let FREI=0; // Index des Teils „Dein eigenes Bild“ (wird unten gesetzt)
/* Seit 08.12.2026 als Laptop-Spiele (00-spiele9.js), 24 Teile, Profi-Teile ab Teil 20. Die alten Bausteine oben bleiben für den Spielplatz (window.PIXEL).
   Ab dem ersten Unterricht mit der Station (St.8 ab 25.01.2027): Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"pixel",nr:8,ico:"🎨",titel:"Pixel-Werkstatt",kreativ:true,kapitel:"daten",
  klp:"Information und Daten: Information und Daten unterscheiden, Bilder codieren und decodieren (Binärcode, Farbcode, RGB), Daten komprimieren (Lauflängencodierung), Fehler erkennen (Paritätsbit)",
  kurz:"Bilder aus Kästchen – und wie der Computer sie als Zahlen speichert",
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Pause! Drück den Buchstaben auf dem UFO – <b>Laser!</b>",wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch: E I R U",k:[..."asdfjkleiru"],n:12},{s:"MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."pixel"]}]}),
  schritte:[
    pxZoom({titel:"Was ist ein Pixel?",punkte:10,auftrag:"Nimm die Lupe! Hol das Bild <b>ganz nah</b> heran.",
      merke:"Jedes Bild auf Handy und Computer besteht aus winzigen Kästchen. Ein Kästchen heißt <b>Pixel</b>."}),
    pxMalen({titel:"Abmalen: Das Alien",punkte:10,bild:"alien",modus:"abmalen",auftrag:"Mal das Alien genau ab. <b>Klick</b> oder <b>zieh</b> über die Kästchen!"}),
    pxMalen({titel:"Abmalen: Die Katze",punkte:10,bild:"katze",modus:"abmalen",auftrag:"Jetzt die Katze. Nochmal klicken macht ein Kästchen wieder weiß."}),
    pxMalen({titel:"Geheimcode 1",punkte:10,bild:"herz",modus:"code",auftrag:"Ein Geheimcode! <b>1 = schwarz</b>, <b>0 = weiß</b>. Mal Zeile für Zeile.",
      merke:"Der Computer sieht keine Bilder. Er merkt sich für jedes Pixel nur eine <b>Zahl</b>. Aus den Zahlen (Daten) wird ein Bild (Information)."}),
    pxMalen({titel:"Geheimcode 2",punkte:10,bild:"haus",modus:"code",auftrag:"Noch ein Code. Was kommt heraus?"}),
    pxCodieren({titel:"Du bist der Computer",punkte:15,bild:"boot",auftrag:"Jetzt andersrum: Schreib den <b>Code</b> für das Boot. Tipp auf 0, dann wird es 1.",
      merke:"<b>Decodieren</b>: Code → Bild. <b>Codieren</b>: Bild → Code."}),
    blitzQuiz({titel:"Pixel-Rechnen",punkte:10,auftrag:"Kurz nachdenken: Wie viele Pixel sind es?",
      fragen:[{frage:"Ein Bild ist 8 Kästchen breit und 8 Kästchen hoch. Wie viele Pixel?",richtig:"64",falsch:["16","88"]},
        {frage:"Ein Bild ist 10 breit und 10 hoch. Wie viele Pixel?",richtig:"100",falsch:["20","1010"]},
        {frage:"Im Code steht <b>1</b>. Welche Farbe hat das Pixel?",richtig:"Schwarz",falsch:["Weiß","Rot"]},
        {frage:"Wie viele Pixel hat ein Handy-Foto ungefähr?",richtig:"Millionen",falsch:["Hundert","Zehn"]}],
      merke:"Breite <b>mal</b> Höhe = Anzahl der Pixel. Ein Handy-Foto hat <b>Millionen</b> Pixel."}),
    pxMalen({titel:"Farbcode: Der Apfel",punkte:15,bild:"apfel",modus:"farbcode",auftrag:"Neue Regel: Jede Zahl ist eine <b>Farbe</b>. Wähl rechts die Farbe, dann mal!",
      merke:"Mit mehr Zahlen kann der Computer mehr <b>Farben</b> speichern."}),
    pxMalen({titel:"Farbcode: Die Erdbeere",punkte:15,bild:"erdbeere",modus:"farbcode",auftrag:"Noch ein Farbcode. Schau genau: Wo ist die <b>3</b>?"}),
    rgbLabor({titel:"Licht-Labor",punkte:15,auftrag:"Jeder Bildschirm hat winzige Lampen: <b>Rot, Grün, Blau</b>. Klick die Lampen, bis die Farbe stimmt!",
      ziele:[["Rot",[2,0,0],"Mach nur die rote Lampe an."],["Gelb",[2,2,0],"Überraschung: Bei Licht wird <b>Rot + Grün = Gelb</b>!"],["Weiß",[2,2,2],"Was passiert, wenn <b>alle drei</b> an sind?"],["Lila",[1,0,2],"<b>Halb</b> Rot und <b>ganz</b> Blau."]],
      merke:"Für den Computer ist jede Farbe <b>3 Zahlen</b>: wie hell Rot, Grün und Blau leuchten."}),
    pxMalen({titel:"Gedächtnis: Die Rakete",punkte:15,bild:"rakete",modus:"gedaechtnis",sek:7,auftrag:"Merk dir die Rakete! Gleich verschwindet sie – dann malst du sie <b>aus dem Kopf</b>.",
      merke:"Dein Gehirn speichert Bilder ganz anders als ein Computer – der merkt sich jedes einzelne Pixel."}),
    memoryPaare({titel:"Pixel-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["Pixel","ein Kästchen im Bild",NN_IC.kamera],["Codieren","Bild → Zahlen",NN_IC.schloss],["Decodieren","Zahlen → Bild",NN_IC.offen],["RGB","Rot, Grün, Blau",NN_IC.gluehbirne],["Daten","Zahlen, die der Computer speichert",NN_IC.telefon]]}),
    pxMalen({titel:"Kurzschrift lesen",punkte:15,bild:"tanne",modus:"kurz",auftrag:"Kurzschrift: <b>3 weiß, 2 schwarz, 3 weiß</b> statt 8 Zahlen. Mal das Bild!",
      merke:"Daten brauchen Platz. Mit <b>Kurzschrift</b> werden sie kleiner – so passen mehr Fotos aufs Handy."}),
    pxKurzSchreiben({titel:"Kurzschrift schreiben",punkte:15,bild:"pilz",auftrag:"Jetzt schreibst du die Kurzschrift: <b>Zähl</b> die Kästchen in jeder Zeile."}),
    pxNono({titel:"Pixel-Rätsel",punkte:15,bild:"herz5",auftrag:"Ein Pixel-Rätsel! Die Zahlen sagen, wie viele <b>schwarze Kästchen nebeneinander</b> liegen.",
      merke:"Mit Kurzschrift kann man sogar Rätsel bauen!"}),
    pxCodieren({titel:"Du bist der Computer 2",punkte:15,bild:"fisch",auftrag:"Codier den Fisch. Tipp: Die Zeile im Bild leuchtet mit."}),
    pxZauber({titel:"Zaubertrick",punkte:20,runden:3,hilfe:true,auftrag:"Ein Zaubertrick! Finde das Kästchen, das der Zauberer <b>umgedreht</b> hat.",
      merke:"Mit diesem Trick (<b>Prüfbit</b>) merkt der Computer, wenn beim Senden ein Pixel kaputtgeht."}),
    rgbLabor({titel:"Licht-Labor 2",punkte:15,auftrag:"Schwierigere Farben! Mische sie mit den drei Lampen.",
      ziele:[["Türkis",[0,2,2],"Grün und Blau."],["Orange",[2,1,0],"Viel Rot, etwas Grün."],["Pink",[2,0,1],""],["Grau",[1,1,1],"Alle drei nur halb."],["Dunkelgrün",[0,1,0],""]]}),
    pxMalen({titel:"Gedächtnis: Das Gespenst",punkte:15,bild:"geist",modus:"gedaechtnis",sek:6,auftrag:"Noch ein Gedächtnis-Bild – diesmal schneller!"}),
    /* ---- Profi-Teile ---- */
    pxNono({titel:"Profi: Pixel-Rätsel 7 × 7",punkte:20,bild:"baum7",auftrag:"Profi! Ein größeres Rätsel. Fang mit der <b>7</b> an – die Reihe ist ganz voll."}),
    pxMalen({titel:"Profi: Regenbogen-Code",punkte:20,bild:"regenbogen",modus:"farbcode",auftrag:"Profi! Fünf Farben auf einmal. Mal den Farbcode genau."}),
    pxZauber({titel:"Profi: Zaubertrick ohne Hilfe",punkte:20,runden:3,hilfe:false,auftrag:"Profi! Jetzt ohne Zahlen – <b>zähl selbst</b>, wo es ungerade ist."}),
    pxNono({titel:"Profi: Pixel-Rätsel 8 × 8",punkte:20,bild:"pfeil",auftrag:"Profi! Das größte Rätsel. Was ist es?"}),
    pxStudio({titel:"Dein eigenes Bild",punkte:20,auftrag:"Jetzt du! Mal ein eigenes Bild auf 16 × 16 Kästchen und gib ihm einen Namen.",
      merke:"Für den Computer ist <b>jede Farbe Zahlen</b>. Ein Handy-Foto hat Millionen Pixel – und Millionen Zahlen."}),
  ],
  ergebnis(d){
    const f=d[FREI]||{};
    const code=(f.bild||[]).map(String).join("").match(/.{16}/g)||[];
    return`<p class="eyebrow">Eigenes Bild</p><h2>${esc(f.titel||"ohne Namen")}</h2>
      <div class="paar"><div id="erg-bild" style="max-width:340px"></div>
      <div><p class="eyebrow">So sieht dein Bild für den Computer aus</p><pre class="bildcode">${code.join("\n")}</pre><p class="muted small">Das sind 256 Zahlen – nur für dieses kleine Bild!</p></div></div>`;
  },
  nachErgebnis(d){const f=d[FREI]||{};const box=document.getElementById("erg-bild");if(box)box.append(pixelRaster({w:16,h:16,werte:f.bild,palette:PAL}).el)}
});
FREI=STATIONEN.find(x=>x.id==="pixel").schritte.findIndex(x=>x.titel==="Dein eigenes Bild");
/* für den Spielplatz */
window.PIXEL={nonogramm,zauber,BILDER,PAL,NAMEN};
})();

/* Station 9 · Geheimsprache Binär – Zahlen und Buchstaben aus 0 und 1, Bits und Bytes
   Seit 08.12.2026 als Laptop-Spiele (00-spieleA.js), 22 Teile, Profi-Teile ab Teil 18.
   Ab dem ersten Unterricht mit der Station (St.9 ab 01.02.2027): Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"binaer",nr:9,ico:"0️⃣",titel:"Geheimsprache Binär",kapitel:"daten",
  kurz:"Wie ein Computer nur mit 0 und 1 Zahlen und Buchstaben speichert",
  klp:"Information und Daten: Zahlen und Zeichen binär codieren und decodieren, Bit und Byte als Einheiten (Binärsystem mit Punktekarten)",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  schritte:[
    bitTresor({titel:"Die Punkte-Karten",punkte:10,zahlen:[3,5,6,10],auftrag:"Dreh Karten um, bis die Punkte die <b>Geheimzahl</b> ergeben. Dann geht der Tresor auf!",
      merke:"Jede Karte hat <b>doppelt so viele</b> Punkte wie die rechts daneben: 1, 2, 4, 8, 16."}),
    bitTresor({titel:"Tresore knacken",punkte:15,zahlen:[9,12,7,15,18],auftrag:"Schau unter die Karten: <b>1</b> = Karte offen, <b>0</b> = Karte zu.",
      merke:"Karte offen = <b>1</b>, Karte zu = <b>0</b>. So schreibt der Computer Zahlen nur mit 0 und 1. Das heißt <b>Binärcode</b>."}),
    bitLesen({titel:"Binär lesen",punkte:10,skin:"karten",codes:["10110","00111","11000"],auftrag:"Andersrum! Welche Zahl zeigen die Karten? Zähl die Punkte und tipp die Zahl ein.",
      merke:"<b>10110</b> heißt: 16 + 4 + 2 = 22."}),
    fliessband({titel:"Gerade oder ungerade?",punkte:10,schild:"BINÄR-FABRIK",leiste:"Binär-Band",auftrag:"Gerade oder ungerade? Tipp: Schau auf die <b>letzte Stelle</b>!",
      toepfe:[["g","gerade",NN_IC.hoch],["u","ungerade",NN_IC.stopp]],
      karten:[["10101","","u"],["01110","","g"],["11111","","u"],["10000","","g"],["00011","","u"],["11010","","g"],["01001","","u"],["00100","","g"]],
      merke:"<b>Trick:</b> Endet eine Binärzahl auf <b>1</b>, ist sie ungerade. Nur die 1er-Karte ist ungerade."}),
    binaerHand({titel:"Die Binär-Hand",punkte:15,zahlen:[3,5,9,12,20],auftrag:"Mit einer Hand bis 31 zählen! Klick die Finger: <b>Finger hoch = 1</b>.",
      merke:"Mit 5 Fingern kannst du binär bis <b>31</b> zählen – mit zwei Händen sogar bis 1023!"}),
    bitTresor({titel:"Die großen Tresore",punkte:15,zahlen:[20,25,31],auftrag:"Größere Zahlen! Tipp: Fang mit der <b>größten Karte</b> an, die noch passt.",
      merke:"31 ist die größte Zahl mit 5 Karten: alle offen = <b>11111</b>."}),
    bitLesen({titel:"Die Lichterkette",punkte:15,skin:"lampen",codes:["11001","10011","01110","10101"],auftrag:"Die Lichterkette blinkt eine Zahl. <b>An = 1</b>, aus = 0. Welche Zahl ist das?"}),
    binaerWort({titel:"Buchstaben-Code knacken",punkte:15,wort:"HALLO",auftrag:"Auch Buchstaben sind Zahlen: <b>A = 1, B = 2 …</b> Rechne jede Zeile aus und klick den Buchstaben!",
      merke:"Erst werden Buchstaben zu Zahlen, dann Zahlen zu 0 und 1. So steht in deinem Handy jede Nachricht als Binärcode."}),
    binaerSchreiben({titel:"Selbst verschlüsseln",punkte:15,wort:"KI",auftrag:"Jetzt du: Schalte die Bits ein, bis die Zahl zum Buchstaben passt.",
      merke:"<b>K</b> = 11 = 8 + 2 + 1 = 01011 · <b>I</b> = 9 = 8 + 1 = 01001"}),
    memoryPaare({titel:"Bits und Bytes",punkte:10,auftrag:"Finde die Paare: Wie viel passt hinein?",
      paare:[["1 Bit","eine einzige 0 oder 1",NN_IC.gluehbirne],["1 Byte = 8 Bit","ein Buchstabe",NN_IC.blase],["1 Kilobyte","eine Seite Text",NN_IC.schule],["1 Megabyte","ein Handyfoto",NN_IC.kamera],["1 Gigabyte","ein ganzer Film",NN_IC.auge]],
      merke:"<b>8 Bit = 1 Byte</b>. Damit kann man einen Buchstaben speichern."}),
    schrittFolge({titel:"Klein nach groß",punkte:10,ziel:"Speicher-Treppe",auftrag:"Ordne die Speichergrößen: Klick zuerst die <b>kleinste</b>!",
      schritte:["1 Bit","1 Byte","1 Kilobyte (KB)","1 Megabyte (MB)","1 Gigabyte (GB)","1 Terabyte (TB)"],
      merke:"Jede Stufe ist etwa <b>1000-mal</b> größer als die davor (nur von Bit zu Byte ist es 8-mal)."}),
    fliessband({titel:"Wie viel Speicher?",punkte:10,schild:"SPEICHER-FABRIK",leiste:"Speicher-Band",auftrag:"Wie viel Speicher braucht das? Klick die passende Kiste!",
      toepfe:[["b","Byte",NN_IC.blase],["m","Megabyte",NN_IC.kamera],["g","Gigabyte",NN_IC.auge]],
      karten:[["ein Buchstabe",NN_IC.blase,"b"],["ein Handyfoto",NN_IC.kamera,"m"],["ein ganzer Film",NN_IC.auge,"g"],["ein Song",NN_IC.herz,"m"],["ein großes Spiel",NN_IC.hoch,"g"],["ein Zeichen wie ?",NN_IC.blase,"b"]]}),
    blitzQuiz({titel:"Binär-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Welche Zahlen kennt ein Computer im Inneren?",richtig:"Nur 0 und 1",falsch:["0 bis 9","Nur gerade Zahlen"]},
        {frage:"Welche Zahl ist <b>11111</b>?",richtig:"31",falsch:["5","11111"]},
        {frage:"Was ist die nächste Karte nach 16?",richtig:"32",falsch:["17","20"]},
        {frage:"<b>10010</b> – gerade oder ungerade?",richtig:"Gerade",falsch:["Ungerade"]},
        {frage:"Wie viele Bit hat ein Byte?",richtig:"8",falsch:["2","10"]}],
      merke:"Jede neue Karte hat <b>doppelt</b> so viele Punkte: 1, 2, 4, 8, 16, 32, 64, 128 …"}),
    binaerWort({titel:"Buchstaben-Code 2",punkte:15,wort:"TOR",auftrag:"Ein Geheimwort aus dem Fußball. Knack es!"}),
    binaerHand({titel:"Binär-Hand ohne Hilfe",punkte:15,zahlen:[7,16,25,31],hilfe:false,auftrag:"Jetzt ohne Anzeige – <b>rechne im Kopf</b>, welche Finger hoch müssen!"}),
    binaerSchreiben({titel:"Selbst verschlüsseln 2",punkte:15,wort:"JA",auftrag:"Verschlüssel das Wort JA.",merke:"<b>J</b> = 10 = 8 + 2 = 01010 · <b>A</b> = 1 = 00001"}),
    bitTresor({titel:"Tresore ohne Hilfe",punkte:15,zahlen:[11,14,22,29],hilfe:false,auftrag:"Kein Zähler mehr! Rechne im Kopf – der Tresor geht auf, wenn es stimmt."}),
    /* ---- Profi-Teile ---- */
    bitTresor({titel:"Profi: Der Byte-Tresor",punkte:20,zahlen:[40,100,200,255],stellen:8,auftrag:"Profi! <b>8 Karten = 1 Byte</b>. Damit gehen Zahlen bis 255!",
      merke:"Mit 8 Bit (1 Byte) kann der Computer 256 verschiedene Zahlen speichern: 0 bis 255."}),
    bitLesen({titel:"Profi: Byte lesen",punkte:20,skin:"code",codes:["01000001","10000000","11111111","00101010"],auftrag:"Profi! Ein ganzes Byte. Welche Zahl ist das?",
      merke:"<b>01000001</b> = 65. Das ist im Computer der Buchstabe <b>A</b>!"}),
    binaerWort({titel:"Profi: Langes Geheimwort",punkte:20,wort:"INFORMATIK",auftrag:"Profi! Zehn Buchstaben. Knack das ganze Wort!"}),
    binaerSchreiben({titel:"Profi: Verschlüsseln ohne Hilfe",punkte:20,wort:"CODE",hilfe:false,auftrag:"Profi! Verschlüssel CODE – ohne Summen-Anzeige. Die Zeile wird grün, wenn sie stimmt."}),
  ],
});

/* Station 10 · Geheimschrift – Caesar-Scheibe, Schlüssel knacken, Gartenzaun, Spiegelschrift, Gitter-Code, Verschlüsselung im Alltag
   Seit 08.12.2026 als Laptop-Spiele (00-spieleB.js), 22 Teile, Profi-Teile ab Teil 19.
   Ab dem ersten Unterricht mit der Station (St.10 ab 08.02.2027): Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"geheim",nr:10,ico:"🕵️",titel:"Geheimschrift",kapitel:"daten",
  kurz:"Nachrichten verschlüsseln und Codes knacken wie ein Spion",
  klp:"Information und Daten / Informatik, Mensch und Gesellschaft: einfache Verschlüsselungsverfahren (Caesar, Transposition) anwenden, Schlüssel, Bedeutung von Verschlüsselung im Alltag",
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Pause! Drück den Buchstaben auf dem UFO – <b>Laser!</b>",
    wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch: E I R U",k:[..."asdfjkleiru"],n:12},{s:"MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."agent"]}]}),
  schritte:[
    caesarScheibe({titel:"Die Caesar-Scheibe",punkte:10,wort:"KDOOR",schluessel:3,modus:"ent",auftrag:"Kaiser Caesar hat jeden Buchstaben um <b>3</b> verschoben. Entschlüssle das Wort mit der Scheibe!",
      merke:"<b>Caesar-Code:</b> Jeder Buchstabe wird um ein paar Stellen verschoben. Die Zahl heißt <b>Schlüssel</b>."}),
    caesarScheibe({titel:"Ein längeres Wort",punkte:10,wort:"LQIRUPDWLN",schluessel:3,modus:"ent",auftrag:"Gleicher Schlüssel, längeres Wort. Du schaffst das!"}),
    caesarScheibe({titel:"Selbst verschlüsseln",punkte:10,wort:"PIZZA",schluessel:1,modus:"ver",auftrag:"Jetzt andersrum: <b>Verschlüssle</b> PIZZA mit dem Schlüssel 1.",
      merke:"<b>Verschlüsseln</b>: normaler Text → Geheimtext. <b>Entschlüsseln</b>: Geheimtext → normaler Text. Nach Z kommt wieder A."}),
    memoryPaare({titel:"Spionage-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["Schlüssel","das Geheimnis zum Entschlüsseln",NN_IC.schloss],["Verschlüsseln","Text → Geheimtext",NN_IC.schloss],["Entschlüsseln","Geheimtext → Text",NN_IC.offen],["Caesar","verschiebt jeden Buchstaben",NN_IC.uhr],["Gartenzaun","vertauscht die Reihenfolge",NN_IC.gruppe]]}),
    caesarScheibe({titel:"Schlüssel 5",punkte:15,wort:"SCHULE",schluessel:5,modus:"ver",auftrag:"Verschlüssle SCHULE mit dem Schlüssel <b>5</b>."}),
    caesarScheibe({titel:"Den Code knacken",punkte:15,wort:"WHBZL",schluessel:7,modus:"knacken",auftrag:"Abgefangen! Der Schlüssel ist <b>unbekannt</b>. Dreh die Scheibe, bis ein echtes Wort herauskommt.",
      merke:"Es gibt nur 25 Schlüssel. Ein Computer probiert sie in einer Millisekunde durch. Caesar ist also <b>nicht sicher</b>."}),
    spiegelSchrift({titel:"Spiegelschrift",punkte:10,woerter:["AGENT","PARK","TREFFPUNKT"],auftrag:"Eine Botschaft in <b>Spiegelschrift</b>! Lies sie und tipp die Buchstaben.",
      merke:"Spiegelschrift ist ein lustiger Trick – aber <b>kein</b> echter Schutz. Jeder mit einem Spiegel kann sie lesen."}),
    gartenzaun({titel:"Der Gartenzaun",punkte:15,wort:"FREUNDE",modus:"ent",auftrag:"Die Buchstaben stehen im <b>Zickzack</b>. Klick sie an: oben, unten, oben, unten …",
      merke:"Beim Gartenzaun bleiben alle Buchstaben gleich – nur die <b>Reihenfolge</b> wird vertauscht."}),
    gartenzaun({titel:"Gartenzaun verschlüsseln",punkte:15,wort:"KATZE",modus:"ver",auftrag:"Verschlüsseln: Klick erst die ganze <b>obere</b> Reihe, dann die ganze <b>untere</b>."}),
    symbolCode({titel:"Der Gitter-Code",punkte:15,wort:"TOR",modus:"lesen",auftrag:"Ein Code aus <b>Zeichen</b>! Such jedes Zeichen im Schlüssel und tipp den Buchstaben.",
      merke:"Beim Gitter-Code wird jeder Buchstabe zu einem <b>Zeichen</b>. Achte auf Ecken und Punkte."}),
    symbolCode({titel:"Gitter-Code: Der Schatz",punkte:15,wort:"SCHATZ",modus:"lesen",auftrag:"Wo ist der Schatz? Entschlüssle das Wort!"}),
    wischWahl({titel:"Verschlüsselt oder nicht?",punkte:10,links:"offen",rechts:"verschlüsselt",okJa:"Verschlüsselt!",okNein:"Offen!",fehlJa:"Das ist verschlüsselt.",fehlNein:"Das kann jeder lesen.",art:"Alltag",
      auftrag:"Kann da jemand mitlesen? <b>Verschlüsselt</b> oder <b>offen</b>?",
      karten:[["WhatsApp-Nachricht",true,"Nur du und dein Freund können sie lesen."],["Zettel an der Pinnwand",false,"Den kann jeder lesen."],["Online-Banking",true,"Bankdaten werden immer verschlüsselt."],
        ["Webseite mit Schloss neben der Adresse",true,"Das Schloss heißt: verschlüsselt."],["Postkarte",false,"Der Postbote kann sie lesen."],["WLAN mit Passwort",true,"Das Funk-Signal ist verschlüsselt."],["Radio-Durchsage",false,"Alle hören mit."]],
      merke:"Das <b>Schloss</b> neben der Internet-Adresse heißt: Die Verbindung ist verschlüsselt."}),
    caesarScheibe({titel:"Fußball-Geheimnis",punkte:10,wort:"IXVVEDOO",schluessel:3,modus:"ent",auftrag:"Entschlüssle mit dem Schlüssel 3."}),
    caesarScheibe({titel:"Verschlüssle ROBLOX",punkte:15,wort:"ROBLOX",schluessel:2,modus:"ver",auftrag:"Verschlüssle ROBLOX mit dem Schlüssel <b>2</b>."}),
    caesarScheibe({titel:"Noch ein Code zum Knacken",punkte:15,wort:"PIVRIR",schluessel:4,modus:"knacken",auftrag:"Schlüssel unbekannt! Dreh, bis ein echtes Wort herauskommt."}),
    gartenzaun({titel:"Gartenzaun: SCHULE",punkte:15,wort:"SCHULE",modus:"ver",auftrag:"Verschlüssle SCHULE mit dem Gartenzaun."}),
    symbolCode({titel:"Gitter-Code schreiben",punkte:15,wort:"HILFE",modus:"schreiben",auftrag:"Jetzt du: Klick für jeden Buchstaben das <b>richtige Zeichen</b>!"}),
    blitzQuiz({titel:"Spionage-Quiz",punkte:10,auftrag:"Schnell gewusst, Agent?",
      fragen:[{frage:"Wie viele verschiedene Caesar-Schlüssel gibt es?",richtig:"25",falsch:["1000","3"]},
        {frage:"Wer kann eine verschlüsselte WhatsApp-Nachricht lesen?",richtig:"Nur du und dein Chat-Partner",falsch:["Alle im Internet","Nur WhatsApp"]},
        {frage:"Was ist beim Gartenzaun anders?",richtig:"Die Reihenfolge",falsch:["Die Buchstaben","Die Farbe"]},
        {frage:"Mit Schlüssel 1 wird aus A …",richtig:"B",falsch:["Z","C"]}],
      merke:"Echte Verschlüsselung benutzt riesige Schlüssel. Die kann kein Computer der Welt durchprobieren."}),
    /* ---- Profi-Teile ---- */
    caesarScheibe({titel:"Profi: Die Geheimbotschaft",punkte:20,wort:"VASBEZNGVX VFG FHCRE",schluessel:13,modus:"ent",auftrag:"Profi! Eine ganze Botschaft mit dem Schlüssel <b>13</b>."}),
    caesarScheibe({titel:"Profi: Code knacken",punkte:20,wort:"PNQNRVWRB",schluessel:9,modus:"knacken",auftrag:"Profi! Ein schwieriger Code. Dreh, bis du das Wort erkennst."}),
    symbolCode({titel:"Profi: Gitter-Botschaft",punkte:20,wort:"TREFF UM DREI",modus:"lesen",auftrag:"Profi! Eine ganze Botschaft im Gitter-Code."}),
    gartenzaun({titel:"Profi: Langer Zaun",punkte:20,wort:"GEHEIMAGENT",modus:"ver",auftrag:"Profi! Verschlüssle GEHEIMAGENT mit dem Gartenzaun."}),
  ],
});

/* Station 11 · Algorithmen im Alltag – genaue Anleitungen, Sequenz, Wiederholung, Verzweigung
   Seit 08.12.2026 als Laptop-Spiele (00-spieleC.js), 25 Teile, Profi-Teile ab Teil 21.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"algorithmus",nr:11,ico:"🧭",titel:"Algorithmen im Alltag",kapitel:"algo",
  kurz:"Genaue Anleitungen schreiben und ausführen – wie ein Computer",
  klp:"Algorithmen: Algorithmen im Alltag erkennen und beschreiben, Anweisungen präzise formulieren, Grundbausteine Sequenz, Wiederholung und Verzweigung",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  schritte:[
    schrittFolge({titel:"Das Pausenbrot",punkte:10,ziel:"Programm: Pausenbrot",auftrag:"Ein Roboter soll dein Pausenbrot machen. Er kann <b>nicht mitdenken</b>! Klick die Befehle der Reihe nach.",
      schritte:[["Brotdose öffnen","dose"],["Eine Scheibe Brot herausnehmen","brot"],["Messer nehmen","messer"],["Butter auf das Brot streichen","messer"],["Käse auf das Brot legen","kaese"],["Brot in die Dose legen","brot"],["Dose schließen","dose"]],
      merke:"Ein <b>Algorithmus</b> ist eine genaue Anleitung, die Schritt für Schritt zum Ziel führt."}),
    roboBefehle({titel:"Der verwirrte Roboter",punkte:15,auftrag:"Der Roboter versteht <b>ungenaue</b> Befehle nicht. Klick sie an und mach sie genau!",
      zeilen:["Geh zur Tür.",
        ["Mach sie irgendwie auf.","Drück die Klinke runter und zieh.","Mach sie schnell auf.","Mach sie ganz normal auf.","Irgendwie? Wie denn?"],
        ["Geh ein paar Schritte.","Geh 3 Schritte nach vorne.","Geh ein Stück.","Geh weiter.","Wie viele sind „ein paar“?"],
        "Dreh dich nach rechts.",
        ["Nimm das Ding da.","Nimm den roten Ball.","Nimm das Teil.","Nimm irgendwas.","Welches Ding?"],
        ["Warte ein bisschen.","Warte 5 Sekunden.","Warte kurz.","Warte eine Weile.","Wie lange ist „ein bisschen“?"],
        "Komm zurück zum Tisch."],
      merke:"Computer verstehen kein „irgendwie“ oder „ein paar“. Jeder Befehl muss <b>ganz genau</b> sein."}),
    roboMaler({titel:"Du bist der Roboter",punkte:15,w:6,h:6,programm:"M D M D M D M R M R M",auftrag:"Du bist der Roboter! Start <b>oben links</b>. Führe die Befehle aus und mal die Felder an.",
      merke:"Ein <b>Programm</b> ist ein Algorithmus, den ein Computer ausführen kann."}),
    memoryPaare({titel:"Roboter-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["Algorithmus","Genaue Schritt-für-Schritt-Anleitung",NN_IC.block],["Befehl","Ein einzelner Schritt",NN_IC.pin],["Programm","Algorithmus für den Computer",NN_IC.browser],["Fehler","Ein Befehl stimmt nicht",NN_IC.stopp],["Roboter","Macht genau, was da steht",NN_IC.schluessel]],
      merke:"Ein Fehler im Programm heißt <b>Bug</b> (Käfer). Ihn zu finden heißt <b>Debugging</b>."}),
    schrittFolge({titel:"Ein Video suchen",punkte:10,ziel:"Programm: Video suchen",auftrag:"Auch am Computer folgst du Algorithmen. Klick die Schritte der Reihe nach.",
      schritte:[["Browser öffnen","browser"],["Die Video-Seite aufrufen","play"],["Ins Suchfeld klicken","lupe"],["Suchwort eintippen","tastatur"],["Enter drücken","tastatur"],["Ein Video anklicken","play"]]}),
    rechenMaschine({titel:"Der Zahlen-Zauber",punkte:10,start:5,auftrag:"Auch Rechnen ist ein Algorithmus. Die Maschine braucht dich: Rechne <b>jeden Schritt</b>!",
      schritte:[["Verdopple","*2"],["Zähle 4 dazu","+4"],["Teile durch 2","/2"],["Zieh die Startzahl ab","-s"]],
      merke:"Ein guter Algorithmus klappt <b>immer</b> – egal, mit welcher Zahl du anfängst."}),
    roboMaler({titel:"Das Roboter-Gesicht",punkte:20,w:6,h:6,programm:"R D M R R R M R D D M D L M L M L M L M L U M",auftrag:"Ein längeres Programm! Start oben links. Hak erledigte Befehle ab, damit du die Stelle nicht verlierst.",
      merke:"Computer führen Programme <b>Befehl für Befehl</b> aus. Ein falscher Befehl, und das Bild stimmt nicht mehr."}),
    wennDannReaktion({titel:"Die Ampel-Regel",punkte:15,runden:12,zeit:2600,auftrag:"Wenn … dann …! Schau auf das Signal und reagiere <b>blitzschnell</b> nach der Regel.",
      regeln:[["rot","Stehen bleiben"],["gelb","Warten"],["gruen","Losgehen"]],
      merke:"<b>Wenn … dann …</b> heißt in der Informatik <b>Verzweigung</b>: Je nach Situation macht das Programm etwas anderes."}),
    memoryPaare({titel:"Wenn … dann …",punkte:10,auftrag:"Welches <b>Dann</b> gehört zu welchem <b>Wenn</b>?",
      paare:[["Wenn die Ampel rot ist,","dann bleibe ich stehen."],["Wenn der Akku fast leer ist,","dann kommt eine Warnung."],["Wenn das Passwort richtig ist,","dann öffnet sich das Konto."],["Wenn ich auf Play tippe,","dann startet das Video."],["Wenn es regnet,","dann nehme ich einen Schirm."]]}),
    flussPlan({titel:"Darf ich zocken?",punkte:15,name:"Ablaufplan: Zocken",auftrag:"Das ist ein <b>Ablaufplan</b>. Geh mit jedem Kind den Plan durch!",
      fragen:[{f:"Hausaufgaben fertig?",ja:"weiter",nein:"Erst Hausaufgaben!"},{f:"Ist es vor 19 Uhr?",ja:"weiter",nein:"Zu spät – morgen!"},{f:"Zimmer aufgeräumt?",ja:"30 Minuten zocken!",nein:"Erst aufräumen!"}],
      faelle:[{wer:"Ayla",t:"Hausaufgaben fertig. Es ist 16 Uhr. Das Zimmer ist ordentlich.",a:[true,true,true]},
        {wer:"Can",t:"Er hat die Hausaufgaben noch nicht gemacht.",a:[false]},
        {wer:"Mia",t:"Hausaufgaben fertig. Es ist schon 20 Uhr.",a:[true,false]}],
      merke:"Ein <b>Ablaufplan</b> zeigt einen Algorithmus mit Verzweigungen: Bei jeder Frage geht es mit <b>Ja</b> oder <b>Nein</b> weiter."}),
    fliessband({titel:"Die drei Bausteine",punkte:15,schild:"BAUSTEIN-FABRIK",leiste:"Baustein-Band",auftrag:"Jedes Programm hat drei Bausteine. Sortier die Karten in die richtige Kiste!",
      toepfe:[["s","Sequenz",NN_IC.kette],["w","Wiederholung",NN_IC.kreis],["v","Verzweigung",NN_IC.weiche]],
      karten:[["Erst Schuhe an, dann Jacke an","","s"],["Mach 20 Hampelmänner","","w"],["Wenn es klingelt, ist Pause","","v"],["Rühre 30-mal um","","w"],["Wenn der Teller leer ist, darfst du aufstehen","","v"],["Klingeln, warten, Tür aufmachen","","s"],["Laufe 3 Runden","","w"],["Wenn es regnet, nimm den Schirm","","v"],["Tür auf, rein, Tür zu","","s"]],
      merke:"<b>Sequenz</b> = der Reihe nach · <b>Wiederholung</b> = mehrmals dasselbe · <b>Verzweigung</b> = wenn … dann …"}),
    roboBefehle({titel:"Das Pfannkuchen-Rezept",punkte:15,kopf:"Rezept für den Back-Roboter",auftrag:"Der Back-Roboter braucht ein genaues Rezept. Finde die <b>ungenauen</b> Befehle!",
      zeilen:["Nimm 2 Eier.",
        ["Gib etwas Mehl dazu.","Gib 200 Gramm Mehl dazu.","Gib genug Mehl dazu.","Gib viel Mehl dazu.","Wie viel ist „etwas“?"],
        ["Rühre, bis es gut ist.","Rühre 2 Minuten lang.","Rühre ordentlich.","Rühre eine Zeit lang.","Was heißt „gut“?"],
        "Gib 300 ml Milch dazu.",
        ["Brate es eine Weile.","Brate jede Seite 2 Minuten.","Brate es, bis es fertig ist.","Brate es kurz.","Wie lange ist „eine Weile“?"],
        ["Mach was Leckeres drauf.","Streich 1 Löffel Apfelmus drauf.","Mach was Süßes drauf.","Mach Belag drauf.","Was genau?"]]}),
    roboMaler({titel:"Das Muster",punkte:15,w:6,h:6,programm:"M R R M R R M D D M L L M L L M D D M R R M R R M",auftrag:"Der Roboter malt ein Muster. Was fällt dir auf? Manche Befehle <b>wiederholen</b> sich!"}),
    wischWahl({titel:"Genau oder ungenau?",punkte:10,links:"ungenau",rechts:"genau",okJa:"Genau!",okNein:"Ungenau!",fehlJa:"Das ist genau genug.",fehlNein:"Das ist zu ungenau.",art:"Roboter",
      auftrag:"Versteht der Roboter den Befehl? Wisch die Karte – oder drück einen Knopf.",
      karten:[["Geh 4 Schritte nach links.",true,"Zahl und Richtung – perfekt."],["Mach das Licht irgendwann aus.",false,"Wann denn?"],["Stell den Wecker auf 7:00 Uhr.",true,"Ganz genau."],["Nimm ein paar Stifte.",false,"Wie viele?"],["Drück 2-mal auf den roten Knopf.",true,"Klare Angabe."],["Räum das Zeug weg.",false,"Welches Zeug? Wohin?"],["Füll das Glas halb mit Wasser.",true,"Halb ist eine klare Angabe."],["Mach es so wie immer.",false,"Ein Roboter weiß nicht, wie „immer“ ist."]],
      merke:"Genaue Befehle haben <b>Zahlen</b>, <b>Richtungen</b> oder <b>klare Namen</b>."}),
    rechenMaschine({titel:"Der Zahlen-Zauber 2",punkte:10,start:7,auftrag:"Neue Maschine, neue Schritte. Rechne jeden Schritt!",
      schritte:[["Zähle 3 dazu","+3"],["Verdopple","*2"],["Zieh 6 ab","-6"],["Teile durch 2","/2"],["Zieh die Startzahl ab","-s"]]}),
    flussPlan({titel:"Der Handy-Wecker",punkte:15,name:"Ablaufplan: Wecker",auftrag:"So entscheidet ein Handy, ob der Wecker klingelt. Geh jeden Fall durch!",
      fragen:[{f:"Ist der Wecker an?",ja:"weiter",nein:"Kein Klingeln"},{f:"Ist es 7:00 Uhr?",ja:"weiter",nein:"Weiter warten"},{f:"Ist heute Schule?",ja:"Klingeln!",nein:"Ausschlafen"}],
      faelle:[{wer:"Montag",t:"Der Wecker ist an. Es ist 7:00 Uhr. Heute ist Schule.",a:[true,true,true]},
        {wer:"Samstag",t:"Der Wecker ist an. Es ist 7:00 Uhr. Heute ist keine Schule.",a:[true,true,false]},
        {wer:"Dienstag",t:"Der Wecker ist an. Es ist erst 6:30 Uhr.",a:[true,false]},
        {wer:"Ferien",t:"Der Wecker ist aus.",a:[false]}]}),
    wennDannReaktion({titel:"Der Wetter-Roboter",punkte:15,runden:14,zeit:2600,auftrag:"Der Roboter packt deine Tasche. Wenn … dann …! Reagiere schnell.",
      regeln:[["sonne","Kappe"],["regen","Schirm"],["schnee","Mütze"],["gewitter","Drinnen bleiben"]]}),
    schrittFolge({titel:"Zähne putzen für Roboter",punkte:10,ziel:"Programm: Zähne putzen",auftrag:"Ein Algorithmus mit <b>Wiederholung</b> und <b>Verzweigung</b>. Klick die Schritte der Reihe nach.",
      schritte:[["Zahnpasta auf die Zahnbürste","zahnbuerste"],["Wiederhole 3 Minuten: Zähne schrubben","kreis"],["Wenn noch Schaum im Mund ist: ausspülen","weiche"],["Zahnbürste abwaschen","tropfen"],["Zahnbürste in den Becher stellen","zahnbuerste"]]}),
    roboMaler({titel:"Der Rahmen",punkte:15,w:6,h:6,programm:"R M R M R M D M D M L M L M U M",auftrag:"Neues Programm, Start oben links. Hak Befehl für Befehl ab."}),
    blitzQuiz({titel:"Algorithmus-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Was ist ein Algorithmus?",richtig:"Eine genaue Anleitung",falsch:["Ein Computerspiel","Ein Roboter"]},
        {frage:"„Wenn es regnet, nimm den Schirm“ ist …",richtig:"eine Verzweigung",falsch:["eine Wiederholung","eine Sequenz"]},
        {frage:"„Klatsche 10-mal“ ist …",richtig:"eine Wiederholung",falsch:["eine Verzweigung","ein Fehler"]},
        {frage:"Welcher Befehl ist genau?",richtig:"Geh 5 Schritte",falsch:["Geh ein Stück","Geh irgendwohin"]},
        {frage:"Ein Fehler im Programm heißt …",richtig:"Bug",falsch:["Bot","Byte"]}]}),
    /* ---- Profi-Teile ---- */
    roboMaler({titel:"Profi: Das Haus",punkte:20,w:7,h:7,programm:"R R R M D R M L L M D L M R M R M R M R M D M L L L L M D M R R M R R M D M L L M L L M D M R M R M R M R M",start:[0,0],auftrag:"Profi! Ein langes Programm auf einem größeren Feld. Start oben links."}),
    flussPlan({titel:"Profi: Ins Kino?",punkte:20,name:"Ablaufplan: Kino",auftrag:"Profi! Ein Plan mit <b>vier</b> Fragen. Geh jeden Fall genau durch.",
      fragen:[{f:"Ist der Film ab 6?",ja:"weiter",nein:"Anderer Film!"},{f:"Hast du 8 Euro?",ja:"weiter",nein:"Erst sparen!"},{f:"Erlauben es die Eltern?",ja:"weiter",nein:"Zu Hause bleiben"},{f:"Gibt es noch Plätze?",ja:"Viel Spaß im Kino!",nein:"Nächste Vorstellung"}],
      faelle:[{wer:"Elif",t:"Film ab 6. Sie hat 10 Euro. Die Eltern sagen ja. Es gibt noch Plätze.",a:[true,true,true,true]},
        {wer:"Jonas",t:"Film ab 6. Er hat 10 Euro. Die Eltern sagen ja. Alles ist ausverkauft.",a:[true,true,true,false]},
        {wer:"Lina",t:"Film ab 6. Sie hat nur 5 Euro.",a:[true,false]},
        {wer:"Emir",t:"Der Film ist erst ab 16.",a:[false]}]}),
    rechenMaschine({titel:"Profi: Die Mega-Maschine",punkte:20,start:6,auftrag:"Profi! Sechs Schritte. Rechne ganz genau!",
      schritte:[["Mal 3","*3"],["Zähle 12 dazu","+12"],["Teile durch 3","/3"],["Zieh die Startzahl ab","-s"],["Mal 10","*10"],["Zieh 15 ab","-15"]]}),
    wennDannReaktion({titel:"Profi: Der Verkehrt-Tag",punkte:20,runden:16,zeit:2300,auftrag:"Profi! Heute ist <b>Verkehrt-Tag</b>: Die Regeln sind anders als sonst. Lies genau!",
      regeln:[["gruen","Stehen bleiben"],["rot","Losgehen"],["gelb","Hüpfen"],["klingel","Hinsetzen"]],
      merke:"Ein Computer folgt <b>immer</b> den Regeln im Programm – auch wenn sie komisch sind."}),
    roboBefehle({titel:"Profi: Der Fahrrad-Roboter",punkte:20,kopf:"Anleitung: Fahrrad aufpumpen",auftrag:"Profi! Fünf Befehle sind ungenau. Findest du alle?",
      zeilen:[["Hol das Ding zum Pumpen.","Hol die Luftpumpe aus dem Keller.","Hol das Pump-Teil.","Hol, was man braucht.","Welches Ding? Wo?"],
        "Nimm die Kappe vom Ventil ab.",
        ["Steck die Pumpe irgendwie drauf.","Steck die Pumpe fest auf das Ventil.","Steck die Pumpe drauf, so gut es geht.","Steck die Pumpe schnell drauf.","Irgendwie? Wie denn?"],
        ["Pump ziemlich lange.","Pump 30-mal.","Pump eine ganze Weile.","Pump, bis du müde bist.","Wie lange ist „ziemlich lange“?"],
        ["Prüf, ob es reicht.","Drück mit dem Daumen: Der Reifen muss hart sein.","Prüf es kurz.","Schau mal drauf.","Wie prüfe ich das?"],
        "Schraub die Kappe wieder auf.",
        ["Stell das Fahrrad irgendwohin.","Stell das Fahrrad in den Fahrradständer.","Stell es weg.","Stell es woanders hin.","Wohin denn?"]]}),
  ],
});

/* Station 12 · Robo-Labyrinth – Programme aus Befehlen bauen, testen und Fehler finden (Sequenz)
   Seit 08.12.2026 als Laptop-Spiele (00-spieleD.js), 24 Teile, Profi-Teile ab Teil 21.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
const RZ_OFFEN=["#######","#S....#","#.....#","#.....#","#######"],RZ_GROSS=["#########","#S......#","#.......#","#.......#","#.......#","#########"];
station({
  id:"robo",nr:12,ico:"🤖",titel:"Robo-Labyrinth",kapitel:"algo",
  kurz:"Programmiere einen Roboter durchs Labyrinth – und finde Bugs",
  klp:"Algorithmen: Programme als Folge von Anweisungen entwerfen, ausführen und testen; Fehler finden und beheben (Debugging)",
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Pause! Drück den Buchstaben auf dem UFO – <b>Laser!</b>",
    wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch: E I R U",k:[..."asdfjkleiru"],n:12},{s:"MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."robo"]}]}),
  schritte:[
    roboLab({titel:"Level 1: Geradeaus",punkte:10,karte:["#######","#S...Z#","#######"],loesung:"R R R R",
      auftrag:"Bring den Roboter zum <b>Stern</b>! Klick die Pfeile, dann <b>Start</b>.",
      merke:"Ein <b>Programm</b> ist eine Liste von Befehlen. Der Computer führt sie der Reihe nach aus."}),
    roboLab({titel:"Level 2: Um die Ecke",punkte:10,karte:["#####","#S..#","###.#","###.#","###Z#","#####"],loesung:"R R D D D",
      auftrag:"Jetzt muss der Roboter abbiegen. Zähl die Felder genau!"}),
    roboZiel({titel:"Wo landet er?",punkte:10,auftrag:"Lies das Programm wie ein Computer. Wo steht der Roboter <b>am Ende</b>?",
      runden:[{karte:RZ_OFFEN,prog:"R R D R"},{karte:RZ_OFFEN,prog:"D D R R R U"},{karte:RZ_OFFEN,prog:"R R R R D L L D"}],
      merke:"Profis lesen Programme im Kopf, <b>bevor</b> sie auf Start drücken."}),
    roboLab({titel:"Level 3: Zickzack",punkte:10,karte:["#######","#S.####","##..###","###..##","####.Z#","#######"],loesung:"R D R D R D R",
      auftrag:"Die Treppe runter! Zeig mit dem Finger mit, wohin der Roboter fährt."}),
    roboLab({titel:"Level 4: Die Münze",punkte:10,karte:["#######","#S..M.#","#.###.#","#.###.#","#Z....#","#######"],loesung:"R R R R D D D L L L L",
      auftrag:"Der Weg nach unten ist kürzer – aber erst muss der Roboter die <b>Münze</b> holen!",
      merke:"Erst überlegen, dann programmieren: Profis planen den Weg, bevor sie den ersten Befehl schreiben."}),
    roboLab({titel:"Bug-Alarm!",punkte:15,karte:["#######","#S....#","####.##","#Z...##","#######"],vorgabe:"R R R R D D L L L",loesung:"R R R D D L L L",
      auftrag:"Hier steht schon ein Programm – mit einem <b>Fehler</b>! Drück Start, schau, wo es kracht, und repariere es.",
      merke:"Ein Fehler im Programm heißt <b>Bug</b> (englisch: Käfer). Fehler finden und reparieren heißt <b>Debugging</b>."}),
    memoryPaare({titel:"Programmier-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung!",
      paare:[["Programm","Liste von Befehlen",NN_IC.zettel],["Bug","Fehler im Programm",NN_IC.stopp],["Debugging","Fehler finden und reparieren",NN_IC.lupe],["Befehl","Ein einzelner Schritt",AL_BEF.R],["Testlauf","Programm ausprobieren",NN_IC.play]]}),
    roboLab({titel:"Level 6: Das Labyrinth",punkte:15,karte:["########","#S#....#","#.#.##.#","#...#..#","####.#Z#","########"],loesung:"D D R R U U R R R D D D",
      auftrag:"Ein echtes Labyrinth! Probier ruhig aus – du kannst so oft starten, wie du willst."}),
    roboBug({titel:"Bug-Jagd",punkte:15,karte:["#######","#S..###","###.###","###...#","#####Z#","#######"],prog:"R R D R R R D",richtig:"D",
      auftrag:"Ein Befehl ist falsch! Mach einen Testlauf, dann klick den <b>falschen Befehl</b> an."}),
    roboLab({titel:"Level 7: Zwei Münzen",punkte:15,karte:["#######","#S...M#","#.###.#","#.#Z..#","#M#####","#######"],loesung:"D D D U U U R R R R D D L L",
      auftrag:"Zwei Münzen! Manchmal muss der Roboter einen Weg auch wieder <b>zurück</b>fahren."}),
    roboZiel({titel:"Wo landet er? 2",punkte:15,auftrag:"Längere Programme! Wo steht der Roboter am Ende?",
      runden:[{karte:RZ_GROSS,prog:"R R R D D L R R R U"},{karte:RZ_GROSS,prog:"D D D R R R R U U L L"},{karte:RZ_GROSS,prog:"R D R D R D L L L"}]}),
    roboLab({titel:"Bug-Alarm 2",punkte:15,karte:["#######","#S.#Z.#","##.#.##","##...##","#######"],vorgabe:"R D D R R D D",loesung:"R D D R R U U",
      auftrag:"Wieder ein Bug! Starte das Programm und finde heraus, welche Befehle falsch sind."}),
    roboLab({titel:"Level 11: Die Schlange",punkte:15,karte:["#########","#S......#","#######.#","#.......#","#.#######","#......Z#","#########"],loesung:"R R R R R R D D L L L L L L D D R R R R R R",
      auftrag:"Ein langer Weg wie eine Schlange. Zähl die Felder genau – das Programm wird lang!"}),
    blitzQuiz({titel:"Roboter-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Was macht ein Roboter mit einem Programm?",richtig:"Er führt es Befehl für Befehl aus",falsch:["Er denkt sich etwas aus","Er überspringt Befehle"]},
        {frage:"Ein Fehler im Programm heißt …",richtig:"Bug",falsch:["Bot","Byte"]},
        {frage:"Was ist Debugging?",richtig:"Fehler finden und reparieren",falsch:["Ein Programm löschen","Schneller tippen"]},
        {frage:"Was ist besser?",richtig:"Ein kurzes, richtiges Programm",falsch:["Ein langes Programm","Ein Programm ohne Test"]}]}),
    roboLab({titel:"Level 9: Der Münz-Marathon",punkte:20,karte:["#########","#S..#..M#","#.#.#.#.#","#.#...#.#","#.#####.#","#M....#.#","#####.#Z#","#########"],loesung:"D D D D U U U U R R D D R R U U R R D D D D D",
      auftrag:"Das große Labyrinth mit zwei Münzen. Plane gut – und teste zwischendurch!"}),
    roboLab({titel:"Bug-Alarm 3",punkte:15,karte:["#######","#S..#Z#","###.#.#","###...#","#######"],vorgabe:"R R D R R U U",loesung:"R R D D R R U U",
      auftrag:"Wieder ein Bug! Starte das Programm, schau, wo es kracht, und repariere es."}),
    roboBug({titel:"Bug-Jagd 2",punkte:15,karte:["########","#S....##","####..##","#Z....##","########"],prog:"R R R R D D L L R L",richtig:"L",
      auftrag:"Der Roboter kommt nicht an. Welcher Befehl ist falsch?"}),
    roboLab({titel:"Level 10: Der kürzeste Weg",punkte:20,karte:["#######","#S....#","#.###.#","#.....#","#.###.#","#....Z#","#######"],max:8,loesung:"R R R R D D D D",
      auftrag:"Viele Wege führen zum Ziel. Aber schaffst du es mit <b>höchstens 8 Befehlen</b>?",
      merke:"Gute Programme sind nicht nur richtig, sondern auch <b>kurz</b>. Das spart Zeit und Strom."}),
    roboLab({titel:"Level 13: Drei Münzen",punkte:20,karte:["#########","#S..M...#","#.#####.#","#M#...#M#","#.#.Z.#.#","#...#...#","#########"],loesung:"D D U U R R R R R R D D D D L L U L",
      auftrag:"Drei Münzen sind verteilt. Plane den Weg, bevor du startest!"}),
    roboLab({titel:"Level 14: Der kürzeste Weg 2",punkte:20,karte:["#######","#S..#.#","#.#.#.#","#.#...#","#...#Z#","#######"],max:7,loesung:"R R D D R R D",
      auftrag:"Schaffst du es mit <b>höchstens 7 Befehlen</b>?"}),
    /* ---- Profi-Teile ---- */
    roboLab({titel:"Profi: Das Riesen-Labyrinth",punkte:20,karte:["###########","#S..#.....#","#.#.#.###.#","#.#...#M#.#","#.#####.#.#","#...M...#.#","###.#####.#","#Z........#","###########"],loesung:"D D D D R R R R R R U U D D L L L L D D L L",
      auftrag:"Profi! Ein Riesen-Labyrinth mit zwei Münzen. Plane den Weg genau."}),
    roboZiel({titel:"Profi: Programm-Leser",punkte:20,auftrag:"Profi! Sehr lange Programme – nur im Kopf lesen!",
      runden:[{karte:RZ_GROSS,prog:"R R R R R R D D D L L U L L D L"},{karte:RZ_GROSS,prog:"D R D R D R R R R U U U L"},{karte:RZ_GROSS,prog:"R R D D D R R U L L L D R"}]}),
    roboLab({titel:"Profi: Doppel-Bug",punkte:20,karte:["########","#S...#.#","###.##.#","#...#..#","#.###.##","#.....Z#","########"],vorgabe:"R R D D L R D D R R R R",loesung:"R R D D L L D D R R R R R",
      auftrag:"Profi! In diesem Programm stecken <b>zwei</b> Bugs. Findest du beide?"}),
    roboLab({titel:"Profi: Münzen auf kürzestem Weg",punkte:20,karte:["#######","#S.M..#","#.###.#","#.....#","#.#.#.#","#M..Z.#","#######"],max:11,loesung:"R R L L D D D D R R R",
      auftrag:"Profi! Hol <b>beide Münzen</b> und schaff es mit <b>höchstens 11 Befehlen</b>."}),
  ],
});

/* Station 13 · Schleifen-Profi – Wiederholungen erkennen und Programme kürzer machen
   Seit 08.12.2026 als Laptop-Spiele (00-spieleC/D/E.js), 25 Teile, Profi-Teile ab Teil 21.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"schleifen",nr:13,ico:"🔁",titel:"Schleifen-Profi",kapitel:"algo",
  kurz:"Mit Wiederholungen werden lange Programme kurz und clever",
  klp:"Algorithmen: Wiederholung (Schleife) als Grundbaustein erkennen und verwenden, Programme vereinfachen",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  schritte:[
    roboMaler({titel:"Die erste Schleife",punkte:10,w:6,h:6,programm:"M 5x(R M)",
      auftrag:"Neu: Der lila Kasten <b>5×</b> heißt: Mach die Befehle darin <b>5-mal</b>. Mal das Bild! Start oben links.",
      merke:"Eine <b>Schleife</b> wiederholt Befehle. Statt 11 Befehlen schreibst du nur 3."}),
    loopWahl({titel:"Lang oder kurz?",punkte:10,auftrag:"Ein langes Programm – und drei kurze. Welches macht <b>genau dasselbe</b>?",
      runden:[{lang:"R R R R R",opts:["5x(R)","4x(R)","6x(R)"]},{lang:"R D R D R D",opts:["3x(R D)","2x(R D)","3x(D R)"]},{lang:"M R M R M R M R",opts:["4x(M R)","4x(R M)","8x(M R)"]}],
      merke:"Erst das <b>Muster</b> finden, dann zählen, wie oft es kommt."}),
    roboLab({titel:"Der lange Gang",punkte:15,karte:["###########","#S.......Z#","###########"],max:2,schleifen:true,loesung:"8x(R)",
      auftrag:"Nur <b>2 Befehle</b> erlaubt! Klick <b>Wiederhole</b>, dann den Pfeil. Mit + und − stellst du ein, wie oft.",
      merke:"Eine Schleife zählt wie ein Befehl – plus die Befehle darin. „8× →“ sind also nur 2 Befehle."}),
    roboLab({titel:"Die Treppe",punkte:15,karte:["#######","#S#####","#..####","##..###","###..##","####.Z#","#######"],max:3,schleifen:true,loesung:"4x(D R)",
      auftrag:"Runter, rechts, runter, rechts … Erkennst du das Muster? Höchstens <b>3 Befehle</b>!"}),
    roboMaler({titel:"Die Schleifen-Treppe",punkte:15,w:6,h:6,programm:"5x(M R D) M",
      auftrag:"In der Schleife stehen <b>drei</b> Befehle – und die ganze Gruppe kommt 5-mal dran. Mal das Bild!"}),
    loopWieOft({titel:"Wie oft?",punkte:15,auftrag:"Das Zielbild ist schon da. Wie oft muss die Schleife laufen? Klick die Zahl!",
      runden:[{w:6,h:6,vor:"M",koerper:"R M",n:5},{w:6,h:6,vor:"M",koerper:"D M",n:4},{w:6,h:6,koerper:"M R D",n:5}],
      merke:"Zu wenig Wiederholungen: Das Bild ist nicht fertig. Zu viele: Der Roboter fährt zu weit."}),
    roboLab({titel:"Münzen im Gang",punkte:15,karte:["########","#SMMMM.#","######.#","######.#","######Z#","########"],max:4,schleifen:true,loesung:"5x(R) 3x(D)",
      auftrag:"<b>Zwei</b> Schleifen hintereinander! Sammle alle Münzen mit höchstens <b>4 Befehlen</b>."}),
    roboZiel({titel:"Wo landet er?",punkte:15,auftrag:"Programme mit Schleifen lesen! Wo steht der Roboter <b>am Ende</b>?",
      runden:[{karte:RZ_GROSS,prog:"3x(R) 2x(D) L"},{karte:RZ_GROSS,prog:"2x(R D) 3x(R)"},{karte:RZ_GROSS,prog:"4x(R) 3x(D) 2x(L U)"}]}),
    roboLab({titel:"Bug in der Schleife",punkte:15,karte:["##########","#S.......#","########.#","########.#","########Z#","##########"],max:4,schleifen:true,vorgabe:"5x(R) 3x(D)",loesung:"7x(R) 3x(D)",
      auftrag:"Dieses Programm hat einen Bug. Starte es, schau, wo es kracht, und reparier die <b>Zahl</b> mit + und −."}),
    memoryPaare({titel:"Schleifen im Alltag",punkte:10,auftrag:"Schleifen gibt es überall. Was wird hier wiederholt?",
      paare:[["Treppe steigen","Stufe hoch – bis man oben ist",NN_IC.hoch],["Seilspringen","springen – 20-mal",NN_IC.kreis],["Zähne putzen","schrubben – 3 Minuten lang",NN_IC.zahnbuerste],["Uhr","der Zeiger tickt – immer weiter",NN_IC.uhr],["Lied","der Refrain – mehrmals",NN_IC.play]]}),
    roboMaler({titel:"Die Linie",punkte:10,w:6,h:6,programm:"M 5x(D M)",auftrag:"Ein kurzes Programm mit Schleife. Start oben links."}),
    roboLab({titel:"Der große Zickzack",punkte:20,karte:["#########","#S..#####","###.#####","###...###","#####.###","#####...#","#######.#","#######Z#","#########"],max:5,schleifen:true,loesung:"3x(R R D D)",
      auftrag:"Finde das Muster, das sich wiederholt! Höchstens <b>5 Befehle</b>.",
      merke:"Profis suchen zuerst das <b>Muster</b>. Wer das Muster findet, braucht nur eine Schleife."}),
    loopWahl({titel:"Lang oder kurz? 2",punkte:15,auftrag:"Schwierigere Muster! Welche kurze Fassung macht <b>genau dasselbe</b>?",
      runden:[{lang:"R R D R R D R R D",opts:["3x(R R D)","3x(R D)","2x(R R D)"]},{lang:"M D M D M D M D M",opts:["4x(M D) M","5x(M D)","4x(D M)"]},{lang:"R M R M R M D D D",opts:["3x(R M) 3x(D)","3x(R M D)","3x(M R) 3x(D)"]}]}),
    roboLab({titel:"Die lange Treppe",punkte:15,karte:["########","#S######","#..#####","##..####","###..###","####..##","#####.Z#","########"],max:3,schleifen:true,loesung:"5x(D R)",
      auftrag:"Eine lange Treppe! Höchstens <b>3 Befehle</b>."}),
    roboMaler({titel:"Das Schachbrett",punkte:20,w:6,h:6,programm:"2x(M R R) M R D 2x(M L L) M L D 2x(M R R) M",
      auftrag:"Ein Programm mit drei Schleifen. Geh langsam vor und hak ab! Start oben links."}),
    wischWahl({titel:"Schleife oder nicht?",punkte:10,links:"keine Schleife",rechts:"Schleife",okJa:"Schleife!",okNein:"Keine Schleife!",fehlJa:"Da wird etwas wiederholt.",fehlNein:"Da wird nichts wiederholt.",art:"Schleifen",
      auftrag:"Wird hier etwas <b>wiederholt</b>? Wisch die Karte – oder drück einen Knopf.",
      karten:[["Klatsche 10-mal.",true,"10-mal dasselbe."],["Zieh die Jacke an.",false,"Das macht man einmal."],["Rühre den Teig, bis er glatt ist.",true,"Rühren, rühren, rühren …"],["Schalte den Computer ein.",false,"Einmal drücken reicht."],["Lauf 3 Runden um den Platz.",true,"3 Runden = 3 Wiederholungen."],["Öffne die Tür.",false,"Einmal öffnen."],["Ein Spiel-Level startet nach jedem Game Over neu.",true,"Immer wieder von vorne."]]}),
    roboLab({titel:"Doppel-Schritte",punkte:20,karte:["##########","#S..######","###...####","#####...##","#######.Z#","##########"],max:5,schleifen:true,loesung:"3x(R R D) R",
      auftrag:"Zwei nach rechts, eins nach unten … Finde das Muster. Höchstens <b>5 Befehle</b>."}),
    loopWieOft({titel:"Wie oft? 2",punkte:15,auftrag:"Schwierigere Bilder! Wie oft muss die Schleife laufen?",
      runden:[{w:7,h:5,koerper:"M R R",n:3},{w:6,h:6,vor:"M",koerper:"R D M",n:5},{w:6,h:6,koerper:"M D",n:4,nach:"R R 4x(M U)"}]}),
    roboLab({titel:"Schleifen-Meister",punkte:20,karte:["##########","#S.......#","########.#","#ZMMMMMM.#","##########"],max:6,schleifen:true,loesung:"7x(R) 2x(D) 7x(L)",
      auftrag:"Hin, runter und zurück – mit allen Münzen und höchstens <b>6 Befehlen</b>!",
      merke:"Schleifen stecken in jedem Spiel und jeder App – zum Beispiel, wenn sich eine Figur immer wieder bewegt."}),
    blitzQuiz({titel:"Schleifen-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Was macht eine Schleife?",richtig:"Sie wiederholt Befehle",falsch:["Sie löscht Befehle","Sie stoppt das Programm"]},
        {frage:"„4× →“ – wie viele Befehle sind das?",richtig:"2",falsch:["4","1"]},
        {frage:"„3× (→ ↓)“ – wie viele Schritte fährt der Roboter?",richtig:"6",falsch:["3","5"]},
        {frage:"Warum nutzen Profis Schleifen?",richtig:"Programme werden kürzer",falsch:["Es sieht bunter aus","Der Computer wird größer"]}]}),
    /* ---- Profi-Teile ---- */
    roboLab({titel:"Profi: Die Schlange",punkte:20,karte:["#########","#S......#","#######.#","#.......#","#.#######","#......Z#","#########"],max:10,schleifen:true,loesung:"6x(R) 2x(D) 6x(L) 2x(D) 6x(R)",
      auftrag:"Profi! Kennst du diese Schlange? Diesmal hast du nur <b>10 Befehle</b>."}),
    roboMaler({titel:"Profi: Der Rahmen",punkte:20,w:6,h:6,programm:"5x(M R) 5x(M D) 5x(M L) 5x(M U)",
      auftrag:"Profi! Vier Schleifen hintereinander. Was malt der Roboter?"}),
    roboZiel({titel:"Profi: Schleifen lesen",punkte:20,auftrag:"Profi! Lange Schleifen-Programme nur im Kopf lesen.",
      runden:[{karte:RZ_GROSS,prog:"3x(R R D) 4x(L)"},{karte:RZ_GROSS,prog:"6x(R) 3x(D) 2x(L L U)"},{karte:RZ_GROSS,prog:"2x(R D R) 2x(U L) 4x(R)"}]}),
    roboLab({titel:"Profi: Die Münz-Treppe",punkte:20,karte:["#########","#SM######","##.M#####","###.M####","####.M###","#####.M##","######.Z#","#########"],max:4,schleifen:true,loesung:"5x(R D) R",
      auftrag:"Profi! Alle Münzen auf der Treppe – mit höchstens <b>4 Befehlen</b>."}),
    loopWahl({titel:"Profi: Muster-Detektiv",punkte:20,auftrag:"Profi! Lange Programme – finde die passende Schleife.",
      runden:[{lang:"R R M R R M R R M R R M",opts:["4x(R R M)","3x(R R M)","4x(R M R)"]},{lang:"M R M D M R M D M R M D",opts:["3x(M R M D)","6x(M R)","3x(M D M R)"]},{lang:"D D R R D D R R L L L L",opts:["2x(D D R R) 4x(L)","2x(D R) 4x(L)","2x(D D R R) 3x(L)"]}]}),
  ],
});

/* Station 14 · Suchen & Sortieren – Binäre Suche, Vergleichen mit der Waage, Tausch-Sortieren
   Seit 08.12.2026 als Laptop-Spiele (00-spieleF.js), 23 Teile, Profi-Teile ab Teil 19.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"suchen",nr:14,ico:"🔍",titel:"Suchen & Sortieren",kapitel:"algo",
  kurz:"Clevere Strategien: blitzschnell suchen und ordnen wie ein Computer",
  klp:"Algorithmen: Strategien zum Suchen (Halbieren / binäre Suche) und Sortieren (Vergleichen und Tauschen) handelnd erproben und vergleichen",
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Pause! Drück den Buchstaben auf dem UFO – <b>Laser!</b>",
    wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch: E I R U",k:[..."asdfjkleiru"],n:12},{s:"MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."suche"]}]}),
  schritte:[
    zahlJagd({titel:"Zahlen-Detektiv",punkte:15,bis:100,max:7,auftrag:"Der Computer denkt sich eine Zahl von 1 bis 100. Klick eine Zahl – er sagt dir <b>größer</b> oder <b>kleiner</b>. Höchstens <b>7 Versuche</b>!",
      merke:"<b>Trick:</b> Rate immer genau die <b>Mitte</b>. Dann fällt bei jedem Versuch die Hälfte weg. Das heißt <b>binäre Suche</b>."}),
    blitzQuiz({titel:"Clever suchen",punkte:10,auftrag:"Wie geht es am schnellsten?",
      fragen:[{frage:"Du suchst im Wörterbuch das Wort „Pinguin“.",richtig:"In der Mitte aufschlagen",falsch:["Bei Seite 1 anfangen","Zufällig blättern"]},
        {frage:"Du suchst die rote Socke in einem wilden Haufen.",richtig:"Eine nach der anderen anschauen",falsch:["In der Mitte halbieren","Nach ABC suchen"]},
        {frage:"Wann klappt der Mitte-Trick?",richtig:"Wenn alles sortiert ist",falsch:["Immer","Nie"]}],
      merke:"Binäre Suche klappt nur bei <b>sortierten</b> Sachen. Darum sortieren Computer so gern."}),
    kartenSuche({titel:"Verdeckte Karten",punkte:15,n:7,max:3,auftrag:"Die Karten sind <b>sortiert</b>. Finde die Zahl mit höchstens <b>3-mal Umdrehen</b>!"}),
    kistenWaage({titel:"Die Balkenwaage",punkte:15,n:4,auftrag:"Vier Kisten, alle verschieden schwer. Wieg immer <b>zwei</b>, dann räum sie von <b>leicht nach schwer</b> ins Regal.",
      merke:"Computer sortieren genauso: Sie <b>vergleichen</b> immer nur zwei Dinge miteinander."}),
    blasenSort({titel:"Nachbarn tauschen",punkte:15,zahlen:[5,2,8,1,9,3],auftrag:"Sortiere von klein nach groß. Du darfst nur <b>zwei Nachbarn tauschen</b>.",
      merke:"So sortiert auch ein Computer: Er tauscht Nachbarn, die falsch herum stehen. Das heißt <b>Bubblesort</b> – die großen Zahlen steigen auf wie Blasen."}),
    schrittFolge({titel:"Nach dem ABC",punkte:10,ziel:"ABC-Liste",auftrag:"Auch Wörter kann man sortieren. Klick sie in <b>ABC-Reihenfolge</b> an – wie im Handy-Telefonbuch.",
      schritte:["Apfel","Banane","Birne","Kirsche","Kiwi","Melone"],
      merke:"Bei gleichem ersten Buchstaben entscheidet der zweite: B<b>a</b>nane vor B<b>i</b>rne."}),
    zahlJagd({titel:"Zahlen-Detektiv bis 50",punkte:10,bis:50,max:6,auftrag:"Eine Zahl von 1 bis 50. Mit dem Mitte-Trick schaffst du es in höchstens <b>6 Versuchen</b>."}),
    kartenSuche({titel:"Mehr Karten",punkte:15,n:15,max:4,auftrag:"15 sortierte Karten – und nur <b>4-mal Umdrehen</b>. Fang in der Mitte an!"}),
    kistenWaage({titel:"Fünf Kisten",punkte:15,n:5,auftrag:"Fünf Kisten! Tipp: Finde zuerst die <b>leichteste</b>."}),
    blasenSort({titel:"Noch einmal tauschen",punkte:15,zahlen:[6,4,5,1,3,2],auftrag:"Sortiere von klein nach groß. Nur Nachbarn tauschen!"}),
    wischWahl({titel:"Sucht oder sortiert der Computer?",punkte:10,links:"nein",rechts:"ja",okJa:"Richtig!",okNein:"Stimmt!",fehlJa:"Doch – da wird gesucht oder sortiert.",fehlNein:"Da wird nichts gesucht oder sortiert.",art:"Alltag",
      auftrag:"Sucht oder sortiert hier ein Computer? Wisch die Karte – oder drück einen Knopf.",
      karten:[["Suchmaschine im Internet",true,"Sie durchsucht Milliarden Seiten."],["Kontakte im Handy nach ABC",true,"Sortiert nach Namen."],["Bestenliste im Spiel",true,"Sortiert nach Punkten."],["Taschenlampe einschalten",false,"Da wird nichts gesucht."],["Online-Shop: nach Preis sortieren",true,"Billig zuerst."],["Musik-App findet ein Lied",true,"Sie sucht in der Liste."],["Ein Glas Wasser trinken",false,"Kein Computer nötig."]],
      merke:"Suchen und Sortieren gehören zu den wichtigsten Aufgaben von Computern – jeden Tag milliardenfach."}),
    schrittFolge({titel:"Fußballer nach dem ABC",punkte:10,ziel:"ABC-Liste",auftrag:"Klick die Namen in ABC-Reihenfolge an.",
      schritte:["Haaland","Kane","Messi","Musiala","Ronaldo","Wirtz"]}),
    blitzQuiz({titel:"Clever suchen 2",punkte:10,auftrag:"Wie geht es am schnellsten?",
      fragen:[{frage:"Du suchst im Handy „Yusuf“. Die Kontakte sind nach ABC sortiert.",richtig:"Gleich zum Y springen",falsch:["Bei A anfangen","Alle durchlesen"]},
        {frage:"Ein Lego-Teil in einer Kiste voller Durcheinander.",richtig:"Ein Teil nach dem anderen",falsch:["In der Mitte anfangen","Nach Farbe halbieren"]},
        {frage:"Wer ist in der Bestenliste auf Platz 1?",richtig:"Ganz oben schauen",falsch:["Alle Namen vergleichen","Ganz unten schauen"]}]}),
    kartenSuche({titel:"Durcheinander!",punkte:10,n:10,max:10,sortiert:false,runden:2,auftrag:"Jetzt liegen die Karten <b>durcheinander</b>. Finde die Zahl. Klappt der Mitte-Trick noch?",
      merke:"Unsortiert hilft kein Trick: Du musst im schlimmsten Fall <b>alle</b> Karten anschauen. Darum sortieren Computer."}),
    blasenSort({titel:"Die lange Reihe",punkte:20,zahlen:[7,3,9,1,6,2,8,4],auftrag:"Acht Zahlen! Geh von links nach rechts durch und tausche. Dann wieder von vorn."}),
    kistenWaage({titel:"Sechs Kisten",punkte:20,n:6,auftrag:"Sechs Kisten! Plane gut, welche du wiegst."}),
    zahlJagd({titel:"Zahlen-Detektiv bis 1000",punkte:20,bis:1000,max:10,auftrag:"Eine Zahl von 1 bis <b>1000</b>! Tipp die Zahl ein. Höchstens <b>10 Versuche</b> – fang mit 500 an!",
      merke:"Bei 1000 Zahlen reichen 10 Versuche, bei einer Million nur 20. So findet eine Suchmaschine blitzschnell das Richtige."}),
    schrittFolge({titel:"Die Bestenliste",punkte:10,ziel:"Bestenliste",auftrag:"Sortiere nach Punkten: Wer die <b>meisten</b> hat, kommt nach oben.",
      schritte:["Mia – 980 Punkte","Can – 875 Punkte","Lea – 790 Punkte","Emir – 650 Punkte","Tom – 410 Punkte","Ela – 95 Punkte"]}),
    /* ---- Profi-Teile ---- */
    zahlJagd({titel:"Profi: Doppel-Detektiv",punkte:20,bis:1000,max:10,runden:2,auftrag:"Profi! <b>Zwei</b> Zahlen bis 1000 – jede mit höchstens 10 Versuchen."}),
    kartenSuche({titel:"Profi: 31 Karten",punkte:20,n:31,max:5,auftrag:"Profi! 31 sortierte Karten, nur <b>5-mal Umdrehen</b>. Nur mit perfektem Halbieren!"}),
    blasenSort({titel:"Profi: Zehn Säulen",punkte:20,zahlen:[8,3,10,5,1,9,4,7,2,6],auftrag:"Profi! Zehn Säulen sortieren – nur Nachbarn tauschen."}),
    kistenWaage({titel:"Profi: Clever wiegen",punkte:20,n:4,maxVgl:6,auftrag:"Profi! Vier Kisten – aber du darfst nur <b>6-mal</b> wiegen."}),
    schrittFolge({titel:"Profi: Knifflige Wörter",punkte:20,ziel:"ABC-Liste",auftrag:"Profi! Alle fangen gleich an. Schau auf den <b>dritten, vierten, fünften</b> Buchstaben.",
      schritte:["Schaf","Schal","Schale","Schalter","Schatz","Schaukel"]}),
  ],
});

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

/* Station 16 · Wie lernt eine KI? – Entscheidungsbäume, aus Beispielen lernen, Grenzen von KI
   Seit 08.12.2026 als Laptop-Spiele (00-spieleH.js), 22 Teile, Profi-Teile ab Teil 19.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
{
const TIERBAUM={t:"Kann es fliegen?",f:"fliegt",
  ja:{t:"Hat es Federn?",f:"federn",ja:{blatt:"Vogel",ic:"vogel"},nein:{blatt:"Insekt",ic:"kaefer"}},
  nein:{t:"Lebt es im Wasser?",f:"wasser",ja:{blatt:"Fisch",ic:"fisch"},nein:{blatt:"Landtier",ic:"pfote"}}};
const OG=[["o","Obst","#ff7a59"],["g","Gemüse","#2fbf6e"]];
const OG_DATEN=[{n:"Apfel",x:8,y:7,k:"o"},{n:"Erdbeere",x:9,y:5.5,k:"o"},{n:"Banane",x:8,y:3,k:"o"},{n:"Kirsche",x:9,y:8.5,k:"o"},{n:"Melone",x:6.5,y:9.3,k:"o"},
  {n:"Karotte",x:3,y:4,k:"g"},{n:"Brokkoli",x:1,y:2,k:"g"},{n:"Kartoffel",x:1,y:.8,k:"g"},{n:"Gurke",x:2,y:8,k:"g"},{n:"Paprika",x:4,y:5.5,k:"g"}];
const OG_TESTS=[{n:"Birne",x:7.5,y:6,k:"o"},{n:"Traube",x:9.2,y:7.3,k:"o"},{n:"Mango",x:7,y:8,k:"o"},{n:"Zwiebel",x:1.5,y:3.5,k:"g"},{n:"Salat",x:1,y:6.5,k:"g"},{n:"Spinat",x:3.2,y:1.2,k:"g"}];
const SP=[["s","Spam","#ff5b4f"],["n","Echte Mail","#3f7cff"]];
const SP_DATEN=[{n:"GEWINNSPIEL!!!",x:9,y:8,k:"s"},{n:"Gratis-Handy",x:7,y:9,k:"s"},{n:"Du hast gewonnen",x:8.5,y:5.5,k:"s"},{n:"Super-Angebot",x:6,y:7,k:"s"},{n:"Klick schnell!",x:9,y:3.5,k:"s"},
  {n:"Oma: Geburtstag",x:2,y:1,k:"n"},{n:"Klassenfahrt",x:1,y:3,k:"n"},{n:"Training morgen",x:3,y:2,k:"n"},{n:"Hausaufgaben",x:1,y:1,k:"n"},{n:"Urlaubsfotos",x:3,y:5,k:"n"}];
const SP_TESTS=[{n:"Handy gratis!!!",x:8,y:8,k:"s"},{n:"Jetzt klicken",x:6.5,y:9.2,k:"s"},{n:"Mega-Rabatt",x:8,y:4.5,k:"s"},{n:"Mama: Einkauf",x:2,y:2,k:"n"},{n:"Treffen Freitag",x:2.5,y:.8,k:"n"},{n:"Schulfest",x:1.5,y:4.5,k:"n"}];
const M=(lern,optionen,neu,x={})=>({lern,optionen,neu,...x});
station({
  id:"ki",nr:16,ico:"🧠",titel:"Wie lernt eine KI?",kapitel:"ki",
  kurz:"Entscheidungsbäume bauen, eine KI trainieren – und ihr auf die Schliche kommen",
  klp:"Automaten und künstliche Intelligenz: Grundprinzip des maschinellen Lernens (aus Beispielen lernen, Trainingsdaten, Entscheidungsbaum), Chancen und Grenzen von KI",
  pause:()=>tastenInvasion({titel:"Buchstaben-Invasion",auftrag:"Pause! Drück den Buchstaben auf dem UFO – <b>Laser!</b>",
    wellen:[{s:"UFO-ALARM!",sub:"Grundreihe: A S D F J K L",k:[..."asdfjkl"],n:10},{s:"SCHNELLER!",sub:"Jetzt auch: E I R U",k:[..."asdfjkleiru"],n:12},{s:"KI-MUTTERSCHIFF!",sub:"Tipp das Wort!",boss:[..."muster"]}]}),
  schritte:[
    mlBaumLauf({titel:"Der Tier-Baum",punkte:15,baum:TIERBAUM,auftrag:"Ein <b>Entscheidungsbaum</b> sortiert mit Ja-Nein-Fragen. Beantworte die Fragen für jedes Tier.",
      dinge:[{name:"Adler",eig:{fliegt:1,federn:1}},{name:"Schmetterling",eig:{fliegt:1}},{name:"Hecht",eig:{wasser:1}},{name:"Hund",eig:{}},
        {name:"Wal",eig:{wasser:1},hinweis:"Ein Wal ist gar <b>kein Fisch</b>, sondern ein Säugetier! Die Fragen des Baums reichen nicht aus."}],
      merke:"Ein <b>Entscheidungsbaum</b> stellt Ja-Nein-Fragen, bis die Antwort feststeht. Viele KIs arbeiten so."}),
    schrittFolge({titel:"So lernt eine KI",punkte:10,ziel:"KI erkennt Katzen",auftrag:"Wie lernt ein Computer, Katzen auf Fotos zu erkennen? Klick die Schritte der Reihe nach an.",
      schritte:[["Ganz viele Fotos sammeln","kamera"],["Jedes Foto beschriften: Katze oder nicht","stift"],["Die KI sucht Muster: Ohren, Fell …","gehirn"],["Mit neuen Fotos testen","lupe"],["Bei Fehlern mit mehr Fotos nachtrainieren","weiche"]],
      merke:"Eine KI wird nicht Schritt für Schritt programmiert. Sie <b>lernt aus Beispielen</b>. Das heißt <b>maschinelles Lernen</b>."}),
    mlKarte({titel:"Trainiere die KI",punkte:20,achsen:["süß","saftig"],klassen:OG,daten:OG_DATEN,tests:OG_TESTS,modus:"beschriften",
      auftrag:"Bring der KI bei, was Obst und was Gemüse ist: <b>Beschrifte</b> jeden Punkt mit der richtigen Farbe. Dann <b>KI testen</b>!",
      merke:"Die KI schaut, welches Beispiel einem neuen Ding <b>am ähnlichsten</b> ist. Die Farbfläche zeigt, was sie überall raten würde."}),
    mlMuster({titel:"Muster-Detektiv",punkte:15,auftrag:"Die KI hat aus Bildern gelernt. Finde heraus, <b>wann sie JA sagt</b>!",
      runden:[M([["kreis rot gross",1],["quadrat rot klein",1],["dreieck rot gross",1],["kreis blau gross",0],["quadrat gelb gross",0],["dreieck gruen klein",0]],[["Es ist rot","rot"],["Es ist ein Kreis","kreis"],["Es ist groß","gross"]],["stern rot klein","kreis gelb gross","quadrat rot gross"]),
        M([["dreieck blau gross",1],["dreieck gelb klein",1],["dreieck rot klein",1],["kreis blau klein",0],["quadrat rot gross",0],["stern gelb gross",0]],[["Es ist ein Dreieck","dreieck"],["Es ist blau","blau"],["Es ist klein","klein"]],["dreieck gruen gross","kreis gruen klein","dreieck blau klein"]),
        M([["kreis gelb gross",1],["stern blau gross",1],["quadrat gruen gross",1],["kreis gelb klein",0],["stern blau klein",0],["dreieck rot klein",0]],[["Es ist groß","gross"],["Es ist gelb","gelb"],["Es ist ein Stern","stern"]],["dreieck rot gross","quadrat gelb klein","stern gruen gross"])],
      merke:"Eine KI findet <b>Muster</b>: Was haben alle JA-Beispiele gemeinsam?"}),
    mlBaumBau({titel:"Bau deinen eigenen Baum",punkte:20,auftrag:"Bau einen Baum, der die vier Tiere trennt: In jedem Blatt soll <b>genau ein</b> Tier landen.",
      fragen:[{t:"Hat es Fell?",f:"fell"},{t:"Kann es fliegen?",f:"fliegt"},{t:"Lebt es im Wasser?",f:"wasser"},{t:"Hat es 6 Beine?",f:"beine"},{t:"Ist es grün?",f:"gruen"}],
      dinge:[{name:"Frosch",eig:{wasser:1,gruen:1}},{name:"Hund",eig:{fell:1}},{name:"Pinguin",eig:{wasser:1}},{name:"Marienkäfer",eig:{fliegt:1,beine:1}}],
      merke:"Gute Fragen teilen die Dinge in <b>zwei Gruppen</b>. Eine Frage, auf die alle gleich antworten, hilft nicht."}),
    fliessband({titel:"KI oder keine KI?",punkte:10,schild:"KI-FABRIK",auftrag:"Steckt eine <b>KI</b> drin, die aus Beispielen gelernt hat – oder nur <b>feste Regeln</b>?",
      toepfe:[["ki","Mit KI",NN_IC.gehirn],["no","Feste Regeln",NN_IC.zettel]],
      karten:[["Handy erkennt dein Gesicht","","ki"],["Taschenrechner","","no"],["Übersetzer-App","","ki"],["Wecker klingelt um 7 Uhr","","no"],["Video-Vorschläge für dich","","ki"],["Ampel schaltet nach Zeit","","no"],["Sprachassistent versteht dich","","ki"]],
      merke:"KI steckt in vielen Apps. Sie <b>rät</b> mit Mustern. Ein Taschenrechner rechnet mit festen Regeln."}),
    mlZeichnen({titel:"Die Zeichen-KI",punkte:15,ziel:3,auftrag:"Die KI kennt 6 Bilder. Mal eins davon – sie rät live mit! Schaffst du <b>3 verschiedene</b>?",
      merke:"Die KI vergleicht dein Bild mit gelernten Mustern. Sie <b>versteht</b> nicht, was ein Herz ist – sie rechnet nur, wie ähnlich die Kästchen sind."}),
    mlKarte({titel:"Wer hat geschummelt?",punkte:20,achsen:["süß","saftig"],klassen:OG,daten:OG_DATEN.map(p=>p.n==="Kirsche"?{...p,l:"g"}:p.n==="Kartoffel"?{...p,l:"o"}:p),tests:OG_TESTS,modus:"fehler",
      auftrag:"Diese KI macht Fehler! <b>Teste</b> sie, finde die <b>falsch beschrifteten</b> Beispiele und klick sie an.",
      merke:"Eine KI ist nur so gut wie ihre Beispiele. <b>Falsche Trainingsdaten = falsche KI.</b>"}),
    mlBaumLauf({titel:"Der Tier-Baum 2",punkte:15,baum:TIERBAUM,auftrag:"Gleicher Baum, neue Tiere. Wo landen sie?",
      dinge:[{name:"Ente",eig:{fliegt:1,federn:1,wasser:1}},{name:"Biene",eig:{fliegt:1}},{name:"Hai",eig:{wasser:1}},
        {name:"Fledermaus",eig:{fliegt:1},hinweis:"Eine Fledermaus ist <b>kein Insekt</b>, sondern ein Säugetier! Der Baum irrt sich wieder."},{name:"Katze",eig:{}},
        {name:"Pinguin",eig:{federn:1,wasser:1},hinweis:"Ein Pinguin ist ein <b>Vogel</b>, der nicht fliegen kann. Der Baum sagt aber „Fisch“."}],
      merke:"Ein Entscheidungsbaum ist nur so schlau wie seine <b>Fragen</b>."}),
    mlMuster({titel:"Was hat die KI WIRKLICH gelernt?",punkte:15,auftrag:"Achtung, die KI hat manchmal etwas <b>anderes</b> gelernt als gedacht!",
      runden:[M([["kreis rot gross tag",1],["kreis blau klein tag",1],["quadrat gelb gross tag",1],["kreis gruen gross nacht",0],["dreieck rot klein nacht",0],["kreis gelb klein nacht",0]],[["Das Bild ist am Tag","tag"],["Es ist ein Kreis","kreis"],["Es ist groß","gross"]],["kreis rot gross nacht","stern blau gross tag","dreieck gelb klein tag"],{zweck:"Die KI sollte <b>Kreise</b> erkennen.",trick:"SIE HAT DEN HIMMEL GELERNT!"}),
        M([["quadrat rot gross",1],["dreieck blau klein",1],["stern gelb gross",1],["kreis rot gross",0],["kreis blau klein",0],["kreis gelb gross",0]],[["Es hat Ecken","ecken"],["Es ist rot","rot"],["Es ist ein Stern","stern"]],["kreis gruen gross","quadrat gruen klein","stern rot klein"]),
        M([["kreis rot gross",1],["quadrat rot gross",1],["kreis rot klein",0],["quadrat blau gross",0],["dreieck rot gross",1],["stern gelb gross",0]],[["Rot UND groß","rot+gross"],["Es ist rot","rot"],["Es ist groß","gross"]],["stern rot gross","dreieck rot klein","kreis blau gross"])],
      merke:"Eine KI lernt, was in den Beispielen <b>zufällig gleich</b> ist – auch Unwichtiges wie den Himmel. Darum braucht sie gemischte Beispiele."}),
    fliessband({titel:"Gute Trainingsdaten?",punkte:10,schild:"KI-FABRIK",auftrag:"Eine KI soll Katzen erkennen. Ist das Beispiel <b>richtig</b> oder <b>falsch</b> beschriftet?",tempo:52,
      toepfe:[["ok","Richtig",NN_IC.haken],["no","Falsch",NN_IC.kreuz]],
      karten:[["Katze – „Katze“","","ok"],["Hund – „Katze“","","no"],["Katze – „keine Katze“","","no"],["Auto – „keine Katze“","","ok"],["Tiger – „Katze“","","no"],["Katze im Schnee – „Katze“","","ok"],["Kissen – „Katze“","","no"]],
      merke:"Falsch beschriftete Beispiele bringen der KI Fehler bei."}),
    mlKarte({titel:"Der Spam-Filter",punkte:20,achsen:["Ausrufezeichen","Links"],klassen:SP,daten:SP_DATEN,tests:SP_TESTS,modus:"beschriften",
      auftrag:"Trainiere einen <b>Spam-Filter</b>: Ist die Mail Werbe-Müll (Spam) oder echt? Beschrifte alle Punkte, dann <b>KI testen</b>.",
      merke:"Dein Mail-Programm hat einen Spam-Filter. Er hat an Millionen Beispielen gelernt, wie Spam aussieht."}),
    mlBaumBau({titel:"Baum-Werkstatt 2",punkte:20,auftrag:"Neue Tiere! Bau einen Baum, bei dem jedes Tier in einem <b>eigenen</b> Blatt landet.",
      fragen:[{t:"Legt es Eier?",f:"eier"},{t:"Hat es Federn?",f:"federn"},{t:"Kann man darauf reiten?",f:"reiten"},{t:"Kann es fliegen?",f:"fliegt"},{t:"Hat es Fell?",f:"fell"}],
      dinge:[{name:"Katze",eig:{fell:1}},{name:"Pferd",eig:{fell:1,reiten:1}},{name:"Adler",eig:{federn:1,fliegt:1,eier:1}},{name:"Huhn",eig:{federn:1,eier:1}}]}),
    wischWahl({titel:"Kann KI das?",punkte:10,links:"kann sie nicht",rechts:"kann sie gut",okJa:"Kann sie!",okNein:"Kann sie nicht!",fehlJa:"Doch, das kann KI gut.",fehlNein:"Das kann KI nicht.",art:"KI",
      auftrag:"Was kann eine KI heute gut? Wisch die Karte.",
      karten:[["Gesichter auf Fotos erkennen",true,"Muster in Bildern: Das kann sie."],["Texte übersetzen",true,"Gelernt aus Millionen Texten."],["Immer die Wahrheit sagen",false,"KI kann sich irren und Dinge erfinden."],["Spam-Mails aussortieren",true,"Wie dein Spam-Filter."],["Wissen, wie du dich fühlst",false,"Sie rät nur aus Mustern."],["Für dich lernen",false,"Lernen musst du selbst."],["Sprache verstehen",true,"Sprachassistenten können das."]],
      merke:"KI ist stark bei <b>Mustern</b>. Sie kann sich aber irren und weiß nicht, was wahr ist."}),
    memoryPaare({titel:"KI-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung.",
      paare:[["Trainingsdaten","Beispiele zum Lernen"],["Muster","was oft gleich ist"],["Entscheidungsbaum","Ja-Nein-Fragen"],["Chatbot","KI zum Schreiben"],["Deepfake","gefälschtes KI-Video"]]}),
    blitzQuiz({titel:"KI mit Köpfchen",punkte:10,auftrag:"Was machst du? Schnell!",
      fragen:[{frage:"Ein Chatbot sagt: „Der Rhein fließt durch Berlin.“",richtig:"Nachprüfen",falsch:["Glauben","Weiterschicken"]},
        {frage:"Ein Video zeigt einen Star, der komische Dinge sagt.",richtig:"Könnte ein Deepfake sein",falsch:["Sofort teilen","Ist sicher echt"]},
        {frage:"Eine KI könnte deine Hausaufgabe schreiben.",richtig:"Selbst denken",falsch:["Alles abschreiben","Nur abgeben"]},
        {frage:"Die KI erkennt dich mit Sonnenbrille nicht. Warum?",richtig:"Sie hat es nie gelernt",falsch:["Sie mag keine Brillen","Sie ist müde"]}],
      merke:"KI ist ein <b>Werkzeug</b>. Sie kann sich irren – darum immer mitdenken."}),
    mlZeichnen({titel:"Zeichen-KI: schwierig",punkte:15,ziele:["Pfeil","Baum","Plus"],auftrag:"Pfeil, Baum und Plus sehen sich ähnlich. Mal so genau, dass die KI <b>alle drei</b> erkennt!",
      merke:"Ähnliche Bilder verwechselt eine KI leicht. Sie braucht <b>deutliche Unterschiede</b>."}),
    blitzQuiz({titel:"KI-Quiz",punkte:10,auftrag:"Schnell gewusst?",
      fragen:[{frage:"Woraus lernt eine KI?",richtig:"Aus Beispielen",falsch:["Aus dem Strom","Von allein"]},
        {frage:"Was passiert mit falschen Trainingsdaten?",richtig:"Die KI macht Fehler",falsch:["Nichts","Sie wird schneller"]},
        {frage:"Was ist ein Entscheidungsbaum?",richtig:"Ja-Nein-Fragen",falsch:["Ein Baum im Wald","Ein Computer"]},
        {frage:"Versteht eine KI, was sie sagt?",richtig:"Nein, sie rechnet mit Mustern",falsch:["Ja, wie ein Mensch","Nur sonntags"]}]}),
    /* ---- Profi-Teile ---- */
    mlMuster({titel:"Profi: Muster-Meister",punkte:20,auftrag:"Profi! Jetzt sind die Regeln kniffliger.",
      runden:[M([["kreis blau gross",1],["stern gelb klein",1],["quadrat blau klein",1],["stern rot gross",1],["kreis rot gross",0],["dreieck gelb gross",0],["quadrat gruen klein",0],["kreis gelb klein",0]],[["Blau ODER ein Stern","blau|stern"],["Es ist blau","blau"],["Es ist ein Stern","stern"]],["stern gruen klein","dreieck blau gross","kreis gelb gross","stern blau gross"]),
        M([["kreis gelb gross nacht",1],["stern gelb klein nacht",1],["quadrat rot gross nacht",1],["kreis gelb klein tag",0],["dreieck gelb gross tag",0],["quadrat blau klein tag",0]],[["Das Bild ist nachts","nacht"],["Es ist gelb","gelb"],["Es ist groß","gross"]],["stern gelb gross tag","dreieck blau klein nacht","kreis gelb klein nacht"],{zweck:"Die KI sollte <b>gelbe</b> Dinge finden.",trick:"SIE HAT DIE NACHT GELERNT!"}),
        M([["kreis rot klein",1],["kreis blau klein",1],["kreis gelb gross",0],["quadrat rot klein",0],["kreis gruen klein",1],["stern blau klein",0]],[["Kreis UND klein","kreis+klein"],["Es ist klein","klein"],["Es ist ein Kreis","kreis"]],["kreis gelb klein","kreis rot gross","dreieck gruen klein"])]}),
    mlBaumBau({titel:"Profi: Tiere der Nacht",punkte:20,auftrag:"Profi! Vier Tiere, die sich ähneln. Achtung: Nicht jede erste Frage führt zum Ziel!",
      fragen:[{t:"Kann es fliegen?",f:"fliegt"},{t:"Ist es nachts wach?",f:"nacht"},{t:"Hat es Fell?",f:"fell"},{t:"Hat es Federn?",f:"federn"},{t:"Ist es größer als ein Hund?",f:"gross"}],
      dinge:[{name:"Fledermaus",eig:{fell:1,fliegt:1,nacht:1}},{name:"Eule",eig:{federn:1,fliegt:1,nacht:1}},{name:"Spatz",eig:{federn:1,fliegt:1}},{name:"Maus",eig:{fell:1,nacht:1}}],
      merke:"Die <b>erste</b> Frage ist die wichtigste: Sie sollte die Gruppe möglichst in zwei gleich große Hälften teilen."}),
    mlKarte({titel:"Profi: Spam-Detektiv",punkte:20,achsen:["Ausrufezeichen","Links"],klassen:SP,tests:SP_TESTS,modus:"fehler",
      daten:SP_DATEN.map(p=>["Super-Angebot","Urlaubsfotos","Klick schnell!"].includes(p.n)?{...p,l:p.k==="s"?"n":"s"}:p),
      auftrag:"Profi! In diesem Spam-Filter sind <b>drei</b> Beispiele falsch beschriftet. Finde sie alle!"}),
    mlKarte({titel:"Profi: Mit wenig Beispielen",punkte:20,achsen:["süß","saftig"],klassen:OG,modus:"setzen",max:4,
      tests:[{n:"Pfirsich",x:7,y:7.5,k:"o"},{n:"Ananas",x:8.5,y:5,k:"o"},{n:"Feige",x:6.3,y:2,k:"o"},{n:"Kiwi",x:6,y:6,k:"o"},{n:"Lauch",x:2,y:3,k:"g"},{n:"Kürbis",x:3.7,y:2,k:"g"},{n:"Sellerie",x:1,y:7,k:"g"},{n:"Bohne",x:3.5,y:8.5,k:"g"}],
      auftrag:"Profi! Du darfst nur <b>4 Beispiele</b> setzen. Wähle Farbe, klick ins Feld – die KI soll alle 8 Test-Dinge richtig raten.",
      merke:"Gut gewählte Beispiele sind wichtiger als viele Beispiele."}),
  ],
});
}

/* Station 17 · Meine Daten-Spuren – Datenschutz, App-Berechtigungen, digitale Spuren, Abschluss-Mission
   Seit 08.12.2026 als Laptop-Spiele (00-spieleI.js), 21 Teile, Profi-Teile ab Teil 17.
   Ab dem ersten Unterricht mit der Station: Reihenfolge und Anzahl nicht mehr ändern, neue Teile hinten anhängen. */
station({
  id:"spuren",nr:17,ico:"👣",titel:"Meine Daten-Spuren",kapitel:"ich",
  kurz:"Was das Netz über dich weiß – und die große Abschluss-Mission",
  klp:"Informatik, Mensch und Gesellschaft: Datenschutz und Privatsphäre, personenbezogene Daten, digitale Spuren, App-Berechtigungen (Medienkompetenzrahmen NRW 4.3, 4.4); Wiederholung aller Inhaltsfelder",
  pause:()=>drohnenJagd({titel:"Drohnen-Jagd",auftrag:"Pause! Klick die Drohnen weg – aber <b>nicht</b> die Vögel!"}),
  schritte:[
    dtCheck({titel:"Zu viel verraten",punkte:15,art:"profil",wer:"Skaterkid",auftrag:"Dieses Kind hat ein Profil in einer Spiele-App gemacht – und <b>zu viel</b> verraten. Finde die 5 gefährlichen Angaben!",
      teile:[["Spitzname: Skaterkid"],["Echter Name: Lena Schmidt",true,"Mit dem echten Namen kann man dich finden. Nimm einen Spitznamen!"],["Hobby: Skaten"],["Schule: Gesamtschule, Klasse 5B",true,"Jetzt weiß jeder, wo du jeden Tag bist."],
        ["Adresse: Rheinstraße 12",true,"Deine Adresse ist privat!"],["Lieblingsfarbe: Grün"],["Handy: 0176 1234567",true,"Mit der Nummer können dich Fremde anrufen."],["Geburtstag: 03.05.2015",true,"Mit dem Geburtstag errät man oft Passwörter."],["Lieblingsspiel: Kart-Rennen"]],
      merke:"Je mehr du verrätst, desto leichter findet dich ein Fremder. Nimm <b>Spitznamen</b> und zeig nie Adresse, Schule oder Nummer."}),
    fliessband({titel:"Verrät das, wer du bist?",punkte:10,schild:"DATEN-FABRIK",auftrag:"<b>Persönliche Daten</b> verraten, wer du bist. Sortiere!",
      toepfe:[["p","Persönlich",NN_IC.schloss],["n","Nicht persönlich",NN_IC.offen]],
      karten:[["Dein voller Name","","p"],["Das Wetter heute","","n"],["Deine Adresse","","p"],["Deine Lieblingsfarbe","","n"],["Foto von deinem Gesicht","","p"],["Deine Handynummer","","p"],["Dein Lieblingsessen","","n"]],
      merke:"<b>Persönliche Daten</b> (Name, Adresse, Gesicht, Nummer) gehören nur dir. Gib sie nicht einfach weiter."}),
    dtRechte({titel:"Braucht die App das?",punkte:15,auftrag:"Apps fragen nach <b>Berechtigungen</b>. Erlauben oder nicht?",
      apps:[{name:"Taschenlampe",ic:"lampe",farbe:"#ffe27a",will:"kontakte",ok:false,warum:"Eine Taschenlampe braucht keine Kontakte!"},{name:"Wetter",ic:"sonne",farbe:"#bfe6ff",will:"standort",ok:true,warum:"Für das Wetter an deinem Ort ist der Standort sinnvoll."},
        {name:"Foto-Kamera",ic:"kamera",farbe:"#d9d2ff",will:"kamera",ok:true,warum:"Ohne Kamera keine Fotos."},{name:"Puzzle-Spiel",ic:"puzzle",farbe:"#c9f2df",will:"mikro",ok:false,warum:"Ein Puzzle muss dich nicht hören."},
        {name:"Navi",ic:"pin",farbe:"#ffd6cf",will:"standort",ok:true,warum:"Ein Navi muss wissen, wo du bist."},{name:"Rechner",ic:"rechner",farbe:"#e3e6f0",will:"fotos",ok:false,warum:"Ein Rechner braucht deine Fotos nicht."}],
      merke:"Frag dich immer: <b>Wozu braucht die App das?</b> Im Zweifel: „Nicht erlauben“."}),
    dtSpuren({titel:"Mein Tag im Netz",punkte:15,wer:"Ben, 11",auftrag:"Bens Tag. Wo hinterlässt er <b>digitale Spuren</b>? Tippe sie an – und schau, was das Netz über ihn lernt.",
      aktionen:[["7:00","Wecker klingelt","uhr",null],["7:30","Sucht im Netz: „Fußball Ergebnisse“","lupe","Interessiert sich für Fußball"],["8:00","Fährt mit dem Rad zur Schule","fuss",null],
        ["13:30","Postet ein Selfie vor der Schule","kamera","Geht auf diese Schule"],["15:00","Spielt mit Freunden draußen","fuss",null],["16:00","Schaut 3 Gaming-Videos","play","Mag Gaming-Videos"],
        ["17:00","Handy-Standort ist an","pin","Wohnt in der Lindenstraße"],["19:00","Liest ein Buch","zettel",null],["20:00","Gibt einem Sneaker-Video ein Like","herz","Will vielleicht Sneaker kaufen"]],
      merke:"Jede Suche, jedes Like und jeder Standort ist eine <b>digitale Spur</b>. Zusammen ergeben sie ein genaues Bild von dir."}),
    schrittFolge({titel:"Die Reise eines Fotos",punkte:10,ziel:"Was passiert?",auftrag:"Du postest ein peinliches Foto und löschst es nach einer Stunde. Was passiert in der Zwischenzeit? Der Reihe nach!",
      schritte:[["Du postest das Foto","kamera"],["Deine Freunde sehen es","gruppe"],["Jemand macht einen Screenshot","handy"],["Der Screenshot wird weitergeschickt","mail"],["Fremde sehen es – obwohl du es gelöscht hast","auge"]],
      merke:"Das Netz vergisst nicht. <b>Erst denken, dann posten.</b>"}),
    dtCheck({titel:"Der Ferien-Post",punkte:15,art:"post",wer:"Mila",auftrag:"Dieser Post verrät zu viel. Finde die 4 gefährlichen Stellen!",
      teile:[["Endlich Ferien!"],["Wir fliegen morgen für 2 Wochen weg.",true,"Jetzt weiß jeder: Die Wohnung ist 2 Wochen leer."],["Foto: ich vor unserem Haus mit Hausnummer",true,"Mit der Hausnummer kann man dich finden."],["#Ferien #Sommer"],
        ["Standort: Lindenstraße, Duisburg",true,"Der Standort verrät, wo du wohnst."],["Ich freu mich so!"],["Schreibt mir: mila.s@mail.de",true,"Die Mail-Adresse kann jeder Fremde benutzen."]],
      merke:"Urlaubsfotos lieber <b>nach</b> den Ferien posten – und ohne Adresse."}),
    blitzQuiz({titel:"Datenschutz-Profi",punkte:10,auftrag:"Was machst du? Schnell!",
      fragen:[{frage:"Eine Seite fragt: „Alle Cookies akzeptieren?“",richtig:"Nur notwendige wählen",falsch:["Alle akzeptieren","Seite neu laden"]},
        {frage:"Eine App will deinen Standort mit allen teilen.",richtig:"Ablehnen",falsch:["Zulassen","Egal"]},
        {frage:"Gewinnspiel: Name, Adresse, Geburtstag – für einen Sticker.",richtig:"Nicht mitmachen",falsch:["Schnell eintippen","Nur die Adresse"]},
        {frage:"Ein Fremder will dir folgen.",richtig:"Ablehnen",falsch:["Annehmen","Zurückfolgen"]}],
      merke:"<b>Deine Daten gehören dir.</b> Du bestimmst, wer was über dich weiß. Das heißt <b>Datenschutz</b>."}),
    wischWahl({titel:"Posten oder lieber nicht?",punkte:10,links:"lieber nicht",rechts:"okay",okJa:"Okay!",okNein:"Lieber nicht!",fehlJa:"Das ist harmlos.",fehlNein:"Das verrät zu viel.",art:"Datenschutz",
      auftrag:"Darf das ins Netz? Wisch die Karte.",
      karten:[["Foto von deinem selbst gemalten Bild",true,"Zeigt nichts Privates."],["Foto von deinem Zeugnis",false,"Noten und Name gehen niemanden etwas an."],["Foto vom Sonnenuntergang",true,"Harmlos."],["Foto von dir im Schul-Shirt mit Namen",false,"Verrät Name und Schule."],["Dein Lieblingsrezept",true,"Kein Problem."],["Foto vom Klassenfoto ohne zu fragen",false,"Alle auf dem Foto müssen einverstanden sein."],["Dein Passwort-Tipp",false,"Niemals!"]],
      merke:"Vor dem Posten fragen: <b>Wäre es okay, wenn das die ganze Schule sieht?</b>"}),
    dtRechte({titel:"Berechtigungen 2",punkte:15,auftrag:"Jetzt wird es kniffliger. Erlauben oder nicht?",
      apps:[{name:"Video-Chat",ic:"blase",farbe:"#c9f2df",will:"mikro",ok:true,warum:"Zum Reden braucht ein Video-Chat das Mikrofon."},{name:"Musik",ic:"note",farbe:"#ffd6ec",will:"standort",ok:false,warum:"Musik hören geht auch ohne Standort."},
        {name:"Fitness-App",ic:"fuss",farbe:"#d9f7ea",will:"kontakte",ok:false,warum:"Deine Schritte zählen geht ohne Kontakte."},{name:"Foto-Album",ic:"bild",farbe:"#bfe6ff",will:"fotos",ok:true,warum:"Ein Foto-Album zeigt deine Fotos."},
        {name:"Spiel „Kart-Rennen“",ic:"gamepad",farbe:"#ffe27a",will:"kamera",ok:false,warum:"Zum Rennen fahren braucht es keine Kamera."},{name:"Übersetzer",ic:"mikro",farbe:"#d9d2ff",will:"mikro",ok:true,warum:"Zum Übersetzen von Gesprochenem braucht er das Mikrofon."}]}),
    schrittFolge({titel:"Eine App sicher einrichten",punkte:10,ziel:"Sichere App",auftrag:"Du bekommst eine neue App. Klick die Schritte in einer guten Reihenfolge an.",
      schritte:[["Mit den Eltern herunterladen","handy"],["Spitznamen statt echtem Namen wählen","stift"],["Starkes Passwort ausdenken","schluessel"],["Profil auf „privat“ stellen","schloss"],["Berechtigungen prüfen","schild"]]}),
    dtSpuren({titel:"Ein Wochenende im Netz",punkte:15,wer:"Ayla, 10",auftrag:"Aylas Samstag. Finde alle <b>digitalen Spuren</b>!",
      aktionen:[["9:00","Frühstück mit der Familie","ei",null],["10:00","Bestellt mit Mama Turnschuhe online","muenze","Trägt Schuhgröße 35"],["11:00","Fragt den Sprachassistenten nach dem Wetter","mikro","Ist um 11 Uhr zu Hause"],
        ["13:00","Fährt mit dem Bus ins Schwimmbad","fuss",null],["14:00","Fitness-Uhr zählt ihre Bahnen","uhr","Schwimmt gern"],["16:00","Spielt ein Online-Spiel mit Chat","gamepad","Ist oft am Wochenende online"],
        ["18:00","Malt ein Bild","stift",null],["20:00","Hört Musik in einer App","note","Mag Pop-Musik"]]}),
    blitzQuiz({titel:"Wer darf das sehen?",punkte:10,auftrag:"Schnell entscheiden!",
      fragen:[{frage:"Neues Profil: öffentlich oder privat?",richtig:"Privat",falsch:["Öffentlich","Egal"]},
        {frage:"Du willst ein Klassenfoto posten.",richtig:"Erst alle fragen",falsch:["Einfach posten","Nur Gesichter zeigen"]},
        {frage:"Wer darf dein Passwort kennen?",richtig:"Nur du (und deine Eltern)",falsch:["Beste Freundin","Die ganze Klasse"]},
        {frage:"Ein Foto ist gelöscht. Ist es weg?",richtig:"Nicht sicher – Screenshots!",falsch:["Ja, für immer","Ja, nach einer Stunde"]}]}),
    memoryPaare({titel:"Rückblick: Informatik-Wörter",punkte:10,auftrag:"Du hast dieses Jahr viel gelernt! Finde die Paare.",
      paare:[["EVA","Eingabe, Verarbeitung, Ausgabe"],["Bit","eine 0 oder 1"],["Algorithmus","genaue Anleitung"],["Schleife","Befehle wiederholen"],["Automat","Zustände und Übergänge"],["KI","lernt aus Beispielen"]]}),
    dtCheck({titel:"Der Klassen-Chat",punkte:15,art:"chat",wer:"Jonas",auftrag:"Im Klassen-Chat sind auch Leute, die du kaum kennst. Was hätte Jonas <b>nicht</b> schreiben sollen?",
      teile:[["Wer kommt morgen mit ins Kino?"],["Mein Passwort für das Spiel ist Kater2015",true,"Ein Passwort verrät man niemandem!"],["Hat jemand die Mathe-Aufgaben?"],["Ich bin heute allein zu Hause, meine Eltern kommen erst um 22 Uhr",true,"Das sollten Fremde nicht wissen."],
        ["Das Spiel war mega!"],["Hier ist Lenas Handynummer: 0157 …",true,"Die Nummer von anderen darfst du nicht einfach weitergeben."]],
      merke:"Auch im Klassen-Chat gilt: <b>Keine Passwörter, keine fremden Daten, nichts, was dich in Gefahr bringt.</b>"}),
    dtTresor({titel:"Die Abschluss-Mission",punkte:20,auftrag:"Letzte Mission! Knack den Tresor mit allem, was du dieses Jahr gelernt hast.",
      schloesser:[{typ:"binaer",bits:"00011",antwort:"3",titel:"Schloss 1: Welche Zahl ist das? Das ist dein Caesar-Schlüssel.",hilfe:"Zähl die Werte der Einsen zusammen: 2 + 1."},
        {typ:"caesar",wort:"GLSORP",antwort:"DIPLOM",titel:"Schloss 2: Schieb jeden Buchstaben um den Schlüssel <b>zurück</b>.",hilfe:"G – 3 = D. Das Alphabet unten hilft!"},
        {typ:"frage",html:"Ein Roboter macht: <b>Wiederhole 4×</b> [ 3 Schritte vor ]. Wie viele Schritte geht er?",antwort:"12",titel:"Schloss 3: Schleifen-Rätsel",hilfe:"4 mal 3 Schritte."}],
      merke:"Wer diese Mission knackt, hat den ganzen Lernpfad geschafft – ein echtes <b>Informatik-Ass</b>!"}),
    fliessband({titel:"Rückblick: Wohin gehört das?",punkte:10,schild:"LERNPFAD",auftrag:"Gehört das zu <b>Sicher im Netz</b> oder zu <b>Daten und Codes</b>?",tempo:52,
      toepfe:[["netz","Sicher im Netz",NN_IC.schild],["daten","Daten und Codes",NN_IC.schluessel]],
      karten:[["Starkes Passwort","","netz"],["10110 = 22","","daten"],["Falsche E-Mail erkennen","","netz"],["Caesar-Code","","daten"],["Pixel-Bild","","daten"],["Berechtigungen prüfen","","netz"],["Fake-Gewinnspiel","","netz"]]}),
    /* ---- Profi-Teile ---- */
    dtCheck({titel:"Profi: Versteckte Hinweise",punkte:20,art:"post",wer:"Tim",auftrag:"Profi! Dieser Post sieht harmlos aus. Finde die <b>5 versteckten Hinweise</b>, die zu viel verraten.",
      teile:[["Bester Tag!"],["Foto: ich im Trikot „Tim 10 – FC Neudorf“",true,"Trikot mit Name und Verein: Man weiß, wo du trainierst."],["Endlich 11 Jahre alt!",true,"Alter + Datum verraten deinen Geburtstag."],
        ["Danke für die Geschenke!"],["Im Hintergrund: Straßenschild „Birkenweg“",true,"Das Straßenschild zeigt, wo du wohnst."],["Gepostet um 15:02"],["Training ist immer dienstags um 17 Uhr",true,"Jetzt weiß jeder, wann und wo du bist."],["Foto vom Schulranzen mit Namensschild",true,"Name und vielleicht Schule sind zu sehen."]]}),
    dtRechte({titel:"Profi: Berechtigungen",punkte:20,auftrag:"Profi! Schau genau hin: Wozu braucht die App das?",
      apps:[{name:"Taschenrechner",ic:"rechner",farbe:"#e3e6f0",will:"mikro",ok:false,warum:"Ein Rechner rechnet – er muss nicht zuhören."},{name:"Karten-App",ic:"pin",farbe:"#ffd6cf",will:"standort",ok:true,warum:"Eine Karte zeigt, wo du bist."},
        {name:"Taschenlampe",ic:"lampe",farbe:"#ffe27a",will:"kamera",ok:true,warum:"Überraschung: Das Licht der Kamera ist die Lampe – das darf sie."},{name:"Malen-App",ic:"stift",farbe:"#ffd6ec",will:"standort",ok:false,warum:"Zum Malen braucht man keinen Standort."},
        {name:"Scanner-App",ic:"kamera",farbe:"#d9d2ff",will:"kamera",ok:true,warum:"Zum Scannen von Blättern braucht man die Kamera."},{name:"Wecker",ic:"uhr",farbe:"#c9f2df",will:"kontakte",ok:false,warum:"Ein Wecker muss niemanden kennen."},
        {name:"Sprach-Lernen",ic:"blase",farbe:"#bfe6ff",will:"mikro",ok:true,warum:"Zum Üben der Aussprache braucht sie das Mikrofon."}]}),
    dtSpuren({titel:"Profi: Was weiß das Netz?",punkte:20,wer:"Noah, 12",auftrag:"Profi! Auch kleine Dinge hinterlassen Spuren. Finde <b>alle</b>!",
      aktionen:[["6:45","Handy entsperrt per Gesicht","handy","Wacht um 6:45 auf"],["7:15","Fährt mit dem Rad","fuss",null],["7:40","Schul-WLAN verbindet sich automatisch","weiche","Geht auf diese Schule"],
        ["10:00","Spielt in der Pause Fangen","gruppe",null],["14:00","Fragt einen Chatbot nach Hausaufgaben","blase","Hat Probleme in Mathe"],["15:30","Kauft im Laden mit Bargeld ein","muenze",null],
        ["16:00","Smartwatch misst den Puls beim Sport","herz","Macht viel Sport"],["18:00","Sucht „Geschenk für Mama“","lupe","Mama hat bald Geburtstag"],["21:00","Schaut bis spät Videos","play","Geht spät ins Bett"]]}),
    dtTresor({titel:"Profi: Der Meister-Tresor",punkte:20,belohnung:"INFORMATIK-ASS",auftrag:"Profi! Der schwerste Tresor des Jahres.",
      schloesser:[{typ:"binaer",bits:"00101",antwort:"5",titel:"Schloss 1: Welche Zahl ist das? Das ist dein Schlüssel.",hilfe:"4 + 1."},
        {typ:"caesar",wort:"UWTKN",antwort:"PROFI",titel:"Schloss 2: Schieb jeden Buchstaben um den Schlüssel zurück.",hilfe:"U – 5 = P."},
        {typ:"frage",html:"Wie viele <b>Bits</b> hat ein <b>Byte</b>?",antwort:"8",titel:"Schloss 3: Bit und Byte",hilfe:"Ein Byte sind 8 Bits."},
        {typ:"binaer",bits:"10000",antwort:"16",titel:"Schloss 4: Letzte Zahl!",hilfe:"Die vorderste 1 ist 16 wert."}]}),
    blitzQuiz({titel:"Profi: Großes Jahres-Quiz",punkte:20,auftrag:"Profi! Fragen aus dem ganzen Jahr.",
      fragen:[{frage:"Wie viel ist 1010 in Binär?",richtig:"10",falsch:["8","12"]},{frage:"Was ist ein starkes Passwort?",richtig:"Lang, mit Zahlen und Zeichen",falsch:["Dein Name","123456"]},
        {frage:"Was macht eine Schleife?",richtig:"Befehle wiederholen",falsch:["Befehle löschen","Den PC ausschalten"]},{frage:"Wie findet man eine Zahl von 1 bis 100 am schnellsten?",richtig:"Immer in der Mitte raten",falsch:["Bei 1 anfangen","Zufällig raten"]},
        {frage:"Woraus lernt eine KI?",richtig:"Aus Beispielen",falsch:["Aus dem Strom","Von allein"]},{frage:"Woran erkennt man Phishing?",richtig:"Druck und komischer Absender",falsch:["Schöne Farben","Kurzer Text"]}]}),
  ],
});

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

/* Spielplatz: Bonus-Spiele ohne Note. Öffnet sich, wenn ein Kind heute seine Station geschafft hat.
   Der Stand bleibt nur auf diesem Gerät und wird am Ende gelöscht (jedes Mal neu spielen). */
{
const P=()=>window.PIXEL;
/* ===== Neue Spiele (Nov. 2026): mit eigenem Rekord. rekord(id,wert,kleinerIstBesser) und spielRekord(id) kommen aus app.js ===== */
const zuf=n=>Math.floor(Math.random()*n);
const rekText=(id,einheit)=>{const r=spielRekord(id);return r==null?"Noch kein Rekord":`Dein Rekord: <b>${r}</b> ${einheit}`};

station({id:"schlange",nr:86,spiel:true,ico:"🐍",titel:"Schlange",kurz:"Friss Äpfel mit den Pfeiltasten",
  schritte:[{titel:"Schlange",punkte:0,zeige(el,ctx){
    const W=20,H=14,Z=24;
    el.innerHTML=`<p>Steuere die Schlange mit den <b>Pfeiltasten</b>. Friss die roten Äpfel. Fahr nicht gegen die Wand und nicht in dich selbst.</p>
      <div class="sp-kopf"><span id="pk">Äpfel: <b>0</b></span><span id="rk">${rekText("schlange","Äpfel")}</span></div>
      <canvas id="cv" width="${W*Z}" height="${H*Z}" class="sp-feld"></canvas>
      <div class="sp-pfeile" aria-label="Steuerung für Tablets"><button data-d="0,-1">▲</button><div><button data-d="-1,0">◀</button><button data-d="0,1">▼</button><button data-d="1,0">▶</button></div></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="st">Start</button><span class="muted" id="inf"></span></div>`;
    const cv=el.querySelector("#cv"),g=cv.getContext("2d"),css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    let sn=[{x:5,y:7},{x:4,y:7},{x:3,y:7}],dir={x:1,y:0},nd=dir,apfel={x:12,y:7},timer=null,pkt=0,laeuft=false;
    const male=()=>{g.clearRect(0,0,cv.width,cv.height);g.fillStyle=css("--fill")||"#F1F3F8";g.fillRect(0,0,cv.width,cv.height);
      g.fillStyle="#D24B3E";g.fillRect(apfel.x*Z+4,apfel.y*Z+4,Z-8,Z-8);
      sn.forEach((s,i)=>{g.fillStyle=i?"#2DA44E":"#17683A";g.fillRect(s.x*Z+1,s.y*Z+1,Z-2,Z-2)})};
    const neuApfel=()=>{do{apfel={x:zuf(W),y:zuf(H)}}while(sn.some(s=>s.x===apfel.x&&s.y===apfel.y))};
    const ende=()=>{laeuft=false;clearTimeout(timer);const neu=rekord("schlange",pkt);
      el.querySelector("#inf").innerHTML=`Vorbei! Du hast <b>${pkt}</b> ${pkt===1?"Apfel":"Äpfel"} gefressen.${neu?" <b>Neuer Rekord!</b>":""}`;
      el.querySelector("#rk").innerHTML=rekText("schlange","Äpfel");el.querySelector("#st").textContent="Noch mal";el.querySelector("#st").disabled=false};
    const tick=()=>{dir=nd;const k={x:sn[0].x+dir.x,y:sn[0].y+dir.y};
      if(k.x<0||k.y<0||k.x>=W||k.y>=H||sn.some(s=>s.x===k.x&&s.y===k.y))return ende();
      sn.unshift(k);if(k.x===apfel.x&&k.y===apfel.y){pkt++;el.querySelector("#pk").innerHTML=`Äpfel: <b>${pkt}</b>`;neuApfel()}else sn.pop();male()};
    const lauf=()=>{if(!laeuft)return;tick();if(laeuft)timer=setTimeout(lauf,Math.max(85,170-pkt*4))};
    const start=()=>{sn=[{x:5,y:7},{x:4,y:7},{x:3,y:7}];dir=nd={x:1,y:0};pkt=0;neuApfel();laeuft=true;
      el.querySelector("#pk").innerHTML="Äpfel: <b>0</b>";el.querySelector("#inf").textContent="";el.querySelector("#st").disabled=true;male();clearTimeout(timer);timer=setTimeout(lauf,400)};
    const lenke=(x,y)=>{if(laeuft&&!(dir.x===-x&&dir.y===-y))nd={x,y}};
    const taste=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];
      if(!m)return;if(laeuft)e.preventDefault();lenke(m[0],m[1])};
    document.addEventListener("keydown",taste);ctx.beimVerlassen(()=>{document.removeEventListener("keydown",taste);clearTimeout(timer);laeuft=false});
    el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const [x,y]=b.dataset.d.split(",").map(Number);lenke(x,y)});
    el.querySelector("#st").onclick=start;male();
  }}]});

station({id:"jagd",nr:87,spiel:true,ico:"🎯",titel:"Klick-Jagd",kurz:"Triff so viele Ziele wie möglich",
  schritte:[{titel:"Klick-Jagd",punkte:0,zeige(el,ctx){
    const ZEIT=30;
    el.innerHTML=`<p>Du hast <b>${ZEIT} Sekunden</b>. Klick so viele Ziele an, wie du schaffst. Die Ziele werden immer kleiner.</p>
      <div class="sp-kopf"><span id="pk">Treffer: <b>0</b> · Zeit: <b>${ZEIT}</b></span><span id="rk">${rekText("jagd","Treffer")}</span></div>
      <div class="sp-jagd" id="feld"><button class="btn" id="st">Start</button></div><p class="muted" id="inf" style="margin-top:10px"></p>`;
    const feld=el.querySelector("#feld");let pkt=0,rest=ZEIT,timer=null,laeuft=false;
    const kopf=()=>el.querySelector("#pk").innerHTML=`Treffer: <b>${pkt}</b> · Zeit: <b>${rest}</b>`;
    const ziel=()=>{const gr=Math.max(34,70-pkt*2),b=document.createElement("button");b.className="sp-ziel";b.setAttribute("aria-label","Ziel");
      b.style.width=b.style.height=gr+"px";b.style.left=zuf(Math.max(1,feld.clientWidth-gr))+"px";b.style.top=zuf(Math.max(1,feld.clientHeight-gr))+"px";
      b.onclick=e=>{e.stopPropagation();if(!laeuft)return;pkt++;kopf();b.remove();ziel()};feld.append(b)};
    const ende=()=>{laeuft=false;clearInterval(timer);feld.innerHTML=`<button class="btn" id="st">Noch mal</button>`;feld.querySelector("#st").onclick=start;
      const neu=rekord("jagd",pkt);el.querySelector("#inf").innerHTML=`Zeit um! <b>${pkt}</b> Treffer in ${ZEIT} Sekunden.${neu?" <b>Neuer Rekord!</b>":""}`;el.querySelector("#rk").innerHTML=rekText("jagd","Treffer")};
    function start(){pkt=0;rest=ZEIT;laeuft=true;feld.innerHTML="";el.querySelector("#inf").textContent="";kopf();ziel();
      clearInterval(timer);timer=setInterval(()=>{rest--;kopf();if(rest<=0)ende()},1000)}
    el.querySelector("#st").onclick=start;ctx.beimVerlassen(()=>{clearInterval(timer);laeuft=false});
  }}]});

station({id:"memory",nr:88,spiel:true,ico:"🃏",titel:"Memory",kurz:"Finde alle Paare mit wenigen Zügen",
  schritte:[{titel:"Memory",punkte:0,zeige(el,ctx){
    const BILDER=["🖱️","⌨️","🖥️","🖨️","💾","🔒","🤖","📶"];let karten,offen,gefunden,zuege,sperre;
    const neu=()=>{karten=mischen([...BILDER,...BILDER]);offen=[];gefunden=new Set();zuege=0;sperre=false;zeichne()};
    const zeichne=()=>{const fertig=gefunden.size===karten.length;
      el.innerHTML=`<p>Deck immer zwei Karten auf. Gleiche Bilder bleiben offen. Schaffst du alle 8 Paare mit wenigen Zügen?</p>
        <div class="sp-kopf"><span>Züge: <b>${zuege}</b></span><span>${(()=>{const r=spielRekord("memory");return r==null?"Noch kein Rekord":`Dein Rekord: <b>${r}</b> Züge`})()}</span></div>
        <div class="sp-memo">${karten.map((b,i)=>{const auf=offen.includes(i)||gefunden.has(i);return`<button class="${auf?"auf":""}${gefunden.has(i)?" ok":""}" data-i="${i}" ${auf?"disabled":""} aria-label="${auf?b:"verdeckte Karte"}">${auf?b:""}</button>`}).join("")}</div>
        ${fertig?`<div class="msg ok" style="margin-top:12px">Alle Paare gefunden in <b>${zuege}</b> Zügen.${el.dataset.neu==="1"?" <b>Neuer Rekord!</b>":""}</div>`:""}
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="nm">Neu mischen</button></div>`;
      el.querySelector("#nm").onclick=()=>{el.dataset.neu="";neu()};
      el.querySelectorAll("[data-i]").forEach(k=>k.onclick=()=>{if(sperre)return;const i=+k.dataset.i;offen.push(i);
        if(offen.length===2){zuege++;const [a,b]=offen;
          if(karten[a]===karten[b]){gefunden.add(a);gefunden.add(b);offen=[];
            if(gefunden.size===karten.length)el.dataset.neu=rekord("memory",zuege,true)?"1":"";zeichne()}
          else{sperre=true;zeichne();setTimeout(()=>{offen=[];sperre=false;if(el.isConnected)zeichne()},900)}}
        else zeichne()});
    };
    neu();
  }}]});

station({id:"lampen",nr:89,spiel:true,ico:"💡",titel:"Lampen-Blitz",kurz:"Schalte die richtigen Lampen an",
  schritte:[{titel:"Lampen-Blitz",punkte:0,zeige(el,ctx){
    const ZEIT=60,WERT=[16,8,4,2,1];let an,soll,pkt=0,rest=ZEIT,timer=null,laeuft=false,gespielt=false;
    const summe=()=>WERT.reduce((a,w,i)=>a+(an[i]?w:0),0);
    const zeichne=()=>{
      el.innerHTML=`<p>Jede Lampe hat einen Wert. Schalte die Lampen so an, dass die <b>Summe</b> genau die Zahl ergibt. Wie viele Zahlen schaffst du in ${ZEIT} Sekunden?</p>
        <div class="sp-kopf"><span>Geschafft: <b>${pkt}</b> · Zeit: <b id="zt">${rest}</b></span><span>${rekText("lampen","Zahlen")}</span></div>
        ${laeuft?`<p class="sp-zahl">Zahl: <b>${soll}</b> <span class="muted">· deine Summe: ${summe()}</span></p>
          <div class="sp-lampen">${WERT.map((w,i)=>`<button class="${an[i]?"an":""}" data-l="${i}"><span>💡</span><b>${w}</b></button>`).join("")}</div>`
          :`<div class="row"><button class="btn" id="st">${gespielt?"Noch mal":"Start"}</button><span class="muted" id="inf">${el.dataset.inf||""}</span></div>`}`;
      const st=el.querySelector("#st");if(st)st.onclick=start;
      el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const i=+b.dataset.l;an[i]=!an[i];
        if(summe()===soll){pkt++;runde()}zeichne()});
    };
    const runde=()=>{an=[false,false,false,false,false];let z;do{z=1+zuf(31)}while(z===soll);soll=z};
    const ende=()=>{laeuft=false;clearInterval(timer);const neu=rekord("lampen",pkt);
      el.dataset.inf=`Zeit um! ${pkt} ${pkt===1?"Zahl":"Zahlen"} geschafft.${neu?" Neuer Rekord!":""}`;gespielt=true;zeichne()};
    function start(){pkt=0;rest=ZEIT;laeuft=true;el.dataset.inf="";runde();zeichne();
      clearInterval(timer);timer=setInterval(()=>{rest--;const z=el.querySelector("#zt");if(z)z.textContent=rest;if(rest<=0)ende()},1000)}
    ctx.beimVerlassen(()=>{clearInterval(timer);laeuft=false});
    an=[false,false,false,false,false];soll=0;zeichne();
  }}]});

station({id:"atelier",nr:90,spiel:true,ico:"🎨",titel:"Pixel-Atelier",kurz:"Frei malen und als Bild speichern",
  schritte:[{titel:"Dein Kunstwerk",punkte:0,zeige(el,ctx){
    const d=ctx.daten,{PAL,NAMEN}=P();
    el.innerHTML=`<p>Mal, was du willst! Wenn du fertig bist, kannst du dein Bild als Datei speichern.</p><p class="muted small">Ideen: dein Lieblingstier · ein Fußball · ein Minecraft-Block · dein Name · eine Figur aus deinem Lieblingsspiel</p><div id="pal"></div><div class="frei" id="b"></div>
      <div class="row" style="margin-top:14px"><button class="btn" id="png">💾 Als Bild speichern</button><button class="btn ghost" id="l">🧽 Alles löschen</button></div>`;
    const leiste=farbLeiste(PAL,NAMEN,1,false,false);el.querySelector("#pal").append(leiste.el);
    const r=pixelRaster({w:16,h:16,werte:d.bild,palette:PAL,malbar:true,farbe:leiste.farbe,onAenderung:v=>{d.bild=v.slice();ctx.speichern()}});
    el.querySelector("#b").append(r.el);
    el.querySelector("#l").onclick=()=>{if(confirm("Ganzes Bild löschen?"))r.setzeAlle(Array(256).fill(0))};
    el.querySelector("#png").onclick=()=>{const c=document.createElement("canvas");c.width=c.height=320;const g=c.getContext("2d");
      r.werte.forEach((v,k)=>{g.fillStyle=PAL[v];g.fillRect(k%16*20,Math.floor(k/16)*20,20,20)});
      const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="mein-pixelbild.png";a.click();toast("Bild gespeichert! 🎨")};
  }}]});
station({id:"robobonus",nr:91,spiel:true,ico:"🤖",titel:"Robo-Bonus",kurz:"Knifflige Labyrinthe für Profis",
  schritte:[
    robo({titel:"Die Spirale",punkte:0,schleifen:true,max:14,karte:["#########","#S......#","#######.#","#.....#.#","#.###.#.#","#.#Z..#.#","#.#####.#","#.......#","#########"],loesung:"6x(R) 6x(D) 6x(L) 4x(U) 4x(R) 2x(D) 2x(L)",
      text:"Ab ins Zentrum der Spirale – mit höchstens 14 Befehlen!"}),
    robo({titel:"Münz-Schlange",punkte:0,schleifen:true,max:10,karte:["#########","#SM.M.M.#","#######.#","#.M.M.M.#","#.#######","#......Z#","#########"],loesung:"6x(R) 2x(D) 6x(L) 2x(D) 6x(R)",
      text:"Sammle alle Münzen. Höchstens 10 Befehle!"}),
    robo({titel:"Treppe nach oben",punkte:0,schleifen:true,max:4,karte:["########","#####.Z#","####..##","###..###","##..####","#S.#####","########"],loesung:"4x(R U) R",
      text:"Diesmal geht es nach oben. Höchstens 4 Befehle!"}),
    robo({titel:"Diagonal-Münzen",punkte:0,schleifen:true,max:4,karte:["########","#SM#####","##.M####","###.M###","####.M##","#####.Z#","########"],loesung:"4x(R D) R",
      text:"Alle Münzen auf der Diagonale – höchstens 4 Befehle!"}),
    robo({titel:"Der Irrgarten",punkte:0,schleifen:true,karte:["###########","#S..#.....#","##.##.###.#","#..#..#...#","#.##.##.###","#....#..MZ#","###########"],loesung:"R D D L D D R R R U U R U U R R R R D D L L D D R R",
      text:"Der schwerste Irrgarten. Kein Limit – aber findest du überhaupt den Weg?"}),
  ]});
station({id:"raetsel",nr:92,spiel:true,ico:"🧩",titel:"Rätsel-Ecke",kurz:"Pixel-Rätsel, Tresore und Geheimcodes",
  schritte:[
    P().nonogramm("herz5","Pixel-Rätsel",0),
    binaerTresor({titel:"Tresor ohne Hilfe",punkte:0,zahlen:[29,14,23,6],hilfe:false,text:"Knack die Tresore – ganz ohne Summen-Hilfe!"}),
    caesarRad({titel:"Spion gegen Spion",punkte:0,wort:"POBSOX",schluessel:10,modus:"knacken",antwort:"FERIEN",text:"Ein Geheimwort mit unbekanntem Schlüssel. Knack es!"}),
    P().zauber("Zaubertrick",0,3,false),
    P().nonogramm("pfeil","Pixel-Rätsel für Profis",0),
  ]});
station({id:"tipprennen",nr:93,spiel:true,ico:"🏎️",titel:"Tipp-Rennen",kurz:"Wie schnell tippst du?",
  schritte:[
    tippen({titel:"Runde 1",punkte:0,zeilen:["Der schnelle Fuchs springt.","Die Maus klickt sehr leise."],text:"Die Zeit läuft ab dem ersten Buchstaben. Wie schnell schaffst du es ohne Fehler?"}),
    tippen({titel:"Runde 2",punkte:0,zeigeTastatur:false,zeilen:["Informatik macht richtig Spaß!","Mein Roboter fährt durchs Labyrinth.","Strg und Z macht alles rückgängig."],text:"Profi-Runde ohne Hilfe-Tastatur!"}),
  ]});
station({id:"kimalen",nr:94,spiel:true,ico:"🧠",titel:"KI-Zeichnen",kurz:"Erkennt die KI alle 6 Bilder?",
  schritte:[kiZeichnen({titel:"Alle sechs!",punkte:0,ziel:6,text:"Bring die KI dazu, alle 6 Bilder zu erkennen: ❤️ Herz, 🏠 Haus, 🙂 Gesicht, ⬆️ Pfeil, 🌲 Baum und ➕ Plus."})]});
station({id:"zahlen",nr:95,spiel:true,ico:"🔢",titel:"Zahlen-Detektiv",kurz:"Finde die Geheimzahl bis 1000",
  schritte:[zahlRaten({titel:"Zahl bis 1000",punkte:0,bis:1000,max:10,text:"Schaffst du es in 10 Versuchen? Oder sogar in 9?"})]});
}

/* ---------- Agenten-Stil (Pilot seit 02.12.2026, zuerst nur Station 3) ----------
   Vorbild ist die Maus-Mission: bunte Farben, runde Schrift, das eigene Tier als Agent mit Hut,
   eine Sprechblase statt langer Hinweise, ein großes „GESCHAFFT!“ mit Konfetti nach jedem Teil.
   Bewusst NICHT übernommen: Countdown, Blitz-Timer, Bestzeiten (kein zusätzlicher Zeitdruck, kein Vergleich).
   Welche Stationen den Stil haben, steht in AGENT_STATIONEN. Alles hängt an der Klasse body.agent (src/agent.css). */
const AGENT_STATIONEN=new Set(["chat","pixel","binaer","geheim","algorithmus","robo","schleifen","suchen","automat","ki","spuren","ordner","tippen","passwort","fake","aufwaermen","maus27","computer27"]);
const agentAn=st=>!!st&&AGENT_STATIONEN.has(st.id);
const AO="#1b1f3b";
/* Info5-Tiername → gezeichnete Agenten-Figur. Tiere ohne eigene Zeichnung bekommen Kopf mit Emoji, Hut und Mantel. */
const AGENT_FIGUR={Fuchs:"fuchs",Panda:"panda","Löwe":"loewe",Tiger:"tiger",Koala:"koala",Pinguin:"pinguin",Eule:"eule",Papagei:"papagei",
  Wolf:"wolf","Bär":"baer",Igel:"igel",Zebra:"zebra","Eichhörnchen":"hoernchen","Waschbär":"waschbaer"};
const AGENT_TIERE={
 fuchs:{fur:"#f07b2d",ear:"point",in:"#ffe2c4",lid:"#f07b2d"},
 eule:{fur:"#8a6a4f",ear:"tuft",in:"#8a6a4f",lid:"#8a6a4f"},
 panda:{fur:"#ffffff",ear:"round",earc:AO,in:AO,lid:AO},
 pinguin:{fur:"#2b3350",ear:"none",lid:"#2b3350"},
 tiger:{fur:"#ff9a2e",ear:"round",earc:"#ff9a2e",in:"#ffe2c4",lid:"#ff9a2e"},
 koala:{fur:"#9aa3b5",ear:"fluff",in:"#eef0f6",lid:"#9aa3b5"},
 waschbaer:{fur:"#8e939e",ear:"point",in:"#f1f2f5",lid:AO},
 loewe:{fur:"#f6b33c",ear:"mane",mane:"#c9711c",lid:"#f6b33c"},
 baer:{fur:"#9a6a3f",ear:"round",earc:"#9a6a3f",in:"#d9a877",lid:"#9a6a3f"},
 zebra:{fur:"#ffffff",ear:"point",in:"#cfd3dc",lid:"#ffffff"},
 igel:{fur:"#ecd1a8",ear:"spikes",mane:"#7a5634",lid:"#ecd1a8"},
 hoernchen:{fur:"#c8642b",ear:"point",in:"#ffd9b8",lid:"#c8642b"},
 wolf:{fur:"#6f7d99",ear:"point",in:"#d9deea",lid:"#6f7d99"},
 papagei:{fur:"#e8463c",ear:"none",lid:"#fff"}};
function agentAuge(x,y,lid,r=12){return `<ellipse cx="${x}" cy="${y}" rx="${r+1}" ry="${r}" fill="#fff" stroke="${AO}" stroke-width="3"/><circle cx="${x+3}" cy="${y+2}" r="${r*.5}" fill="${AO}"/><circle cx="${x+5}" cy="${y}" r="2" fill="#fff"/>
 <path d="M${x-r-3} ${y-r-3}H${x+r+3}V${y-2}Q${x} ${y-6} ${x-r-3} ${y-2}Z" fill="${lid}"/><path d="M${x-r} ${y-2}Q${x} ${y-7} ${x+r} ${y-2}" stroke="${AO}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
/* Hut und Mantel sind für alle Tiere gleich */
const AGENT_MANTEL=`<ellipse cx="100" cy="226" rx="62" ry="6" fill="rgba(0,0,0,.14)"/>
 <path d="M40 228 Q42 180 100 176 Q158 180 160 228Z" fill="#d8b47a" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M100 178 L78 228 M100 178 L122 228 M74 184 L92 206 M126 184 L108 206" stroke="${AO}" stroke-width="3.5" fill="none"/>
 <path d="M88 186 L100 178 L112 186 L100 228Z" fill="#fff" stroke="${AO}" stroke-width="3"/><path d="M96 190 L104 190 L106 222 L94 222Z" fill="#ff6b5b"/>`;
const AGENT_HUT=`<g transform="rotate(-8 100 70)"><ellipse cx="100" cy="72" rx="62" ry="12" fill="#2b2d42" stroke="${AO}" stroke-width="4"/>
 <path d="M64 72 Q62 30 100 26 Q138 30 136 72Z" fill="#2b2d42" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M84 32 Q100 44 116 32" stroke="#454866" stroke-width="4" fill="none"/>
 <path d="M64 60 Q100 66 136 60 L136 70 Q100 76 64 70Z" fill="#ff6b5b"/>
 <path d="M72 40 Q74 34 80 32" stroke="#5a5e80" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
/* Seit 02.12.2026 abends: Die Figur ist das Emoji, das das Kind beim Anmelden gewählt hat (so erkennt es sein Tier sicher wieder),
   ohne Hut und ohne Umbau, genau wie bei der Anmeldung (Talibs Wunsch). Die gezeichneten Tiere oben bleiben für später, sind aber nicht im Einsatz. */
function agentFigur(tierName,cls=""){const t=tierInfo(tierName);
  return `<svg class="${cls}" viewBox="0 0 200 210" aria-hidden="true"><ellipse cx="100" cy="200" rx="58" ry="7" fill="rgba(0,0,0,.14)"/>
    <text x="100" y="186" text-anchor="middle" font-size="150" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${t.emoji}</text>
</svg>`}

/* Welches Tier ist der Agent? Kind: sein eigenes Tier. Lehrer-Vorschau: der Fuchs. */
const agentTier=()=>VS||!sitzung?"Fuchs":sitzung.tier;
const agentName=()=>{const n=agentTier();return `${artikel(n)==="die"?"Agentin":"Agent"} ${n}`};

/* Helfer: das Tier mit Sprechblase. Breite Bildschirme: links neben dem Blatt; schmale: über der Aufgabe. */
const AG_LOB=["Gut gemacht.","Richtig. Weiter so.","Genau.","Stark."];
const AG_OOPS=["Schau noch mal genau hin.","Lies den Auftrag noch einmal.","Probier es noch mal."];
const agZufall=a=>a[Math.floor(Math.random()*a.length)];
function agentEinbauen(st,start){
  document.body.classList.add("agent");aufraeumListe.push(()=>{document.body.classList.remove("agent");document.querySelector(".ag-helfer")?.remove();document.querySelectorAll(".ag-ruf").forEach(x=>x.remove())});
  const h=document.createElement("aside");h.className="ag-helfer noprint";h.setAttribute("aria-live","polite");
  h.innerHTML=`<div class="ag-blase" id="agblase"></div><div class="ag-figur" id="agfigur">${agentFigur(agentTier())}</div><div class="ag-name">${esc(agentName())}</div>`;
  const ziel=$("#app h1");if(ziel)ziel.before(h);else $("#app").prepend(h);
  agentSag(start||"Los geht's!")}
function agentSag(t,stimmung=""){const b=$("#agblase"),f=$("#agfigur");
  /* Reaktion auch in der Auftragsleiste im Laptop zeigen */
  const r=document.querySelector(".lp-auftrag .lp-reakt"),ti=document.querySelector(".lp-auftrag .lp-tier");
  if(r&&stimmung){r.textContent=t;r.className="lp-reakt "+stimmung;clearTimeout(agentSag.t);agentSag.t=setTimeout(()=>{r.className="lp-reakt"},2200)}
  if(ti&&stimmung){ti.classList.remove("hops","wackel");void ti.offsetWidth;ti.classList.add(stimmung==="gut"?"hops":"wackel")}
  if(!b)return;
  b.className="ag-blase"+(stimmung?" "+stimmung:"");b.textContent=t;
  if(f&&stimmung){f.classList.remove("hops","wackel");void f.offsetWidth;f.classList.add(stimmung==="gut"?"hops":"wackel")}}

/* Großer Zwischenruf in der Bildmitte (wie in der Maus-Mission), klickt nicht weg, geht von selbst */
let agRuf=null;
/* merke: Merksatz des Teils – erscheint im Erfolgs-Kärtchen als „Das hast du gelernt“, das Kärtchen bleibt dann länger */
function agentRuf(gross,klein="",merke=""){if(agRuf)agRuf.remove();const el=document.createElement("div");el.className="ag-ruf"+(merke?" lang":"");el.setAttribute("aria-hidden","true");
  el.innerHTML=`<b>${gross}</b>${klein?`<span>${klein}</span>`:""}${merke?`<p class="ag-gelernt"><em>Das hast du gelernt</em>${merke}</p>`:""}`;document.body.append(el);agRuf=el;
  setTimeout(()=>{if(el.classList.contains("bleibt"))return;el.remove();if(agRuf===el)agRuf=null},merke?3400:1500)}

/* Konfetti als Papierschnipsel (Canvas), respektiert „weniger Bewegung“ */
function agentKonfetti(n=120){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const c=document.createElement("canvas");c.className="ag-konfetti";c.width=innerWidth;c.height=innerHeight;document.body.append(c);
  const g=c.getContext("2d"),F=["#ff6b5b","#2f9bff","#22c493","#ffd23f","#a066ff"],r=(a,b)=>a+Math.random()*(b-a);
  let t=[];for(let k=0;k<n;k++)t.push({x:innerWidth/2+r(-90,90),y:innerHeight*.42,vx:r(-9,9),vy:r(-16,-5),s:r(6,11),c:F[k%5],a:r(0,6),l:0});
  const tick=()=>{g.clearRect(0,0,c.width,c.height);t=t.filter(p=>p.l<150&&p.y<c.height+20);
    for(const p of t){p.l++;p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=.15;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}
    if(t.length)requestAnimationFrame(tick);else c.remove()};
  requestAnimationFrame(tick)}

/* Stern fliegt von der Mitte zur Punkte-Anzeige oben, die dann kurz hüpft */
const AG_STERN=`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="#ffd23f" stroke="${AO}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
function agentStern(){const z=$(".leiste .pts");if(!z||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const f=document.createElement("div");f.className="ag-flieger";f.innerHTML=AG_STERN;document.body.append(f);
  const r=z.getBoundingClientRect(),x=innerWidth/2,y=innerHeight*.45,dx=r.left+r.width/2-x,dy=r.top+r.height/2-y;f.style.left=x+"px";f.style.top=y+"px";
  const an=f.animate([{transform:"translate(-50%,-50%) scale(2) rotate(0)"},{transform:`translate(calc(-50% + ${dx*.35}px),calc(-50% + ${dy*.35-110}px)) scale(1.5) rotate(180deg)`},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.6) rotate(360deg)`}],{duration:950,easing:"cubic-bezier(.45,0,.55,1)"});
  an.onfinish=()=>{f.remove();z.classList.remove("ag-bump");void z.offsetWidth;z.classList.add("ag-bump")}}

/* Ereignisse aus der Station */
/* ruhige Fassung: kurzer „Geschafft“-Hinweis mit Punkten, Punkte-Anzeige hüpft – kein Konfetti pro Teil */
function agentGeschafft(p,merke=""){agentRuf("Geschafft!",p>0?`+${p} Punkte`:"",merke);setTimeout(()=>{const z=$(".leiste .pts");if(z){z.classList.remove("ag-bump");void z.offsetWidth;z.classList.add("ag-bump")}},400);agentSag(agZufall(AG_LOB),"gut")}
function agentFehler(){agentSag(agZufall(AG_OOPS),"oops")}
function agentRunde(){agentSag(agZufall(AG_LOB),"gut")}

/* Symbol für die Art des Teils (gelbe Auftrags-Leiste statt kleinem blauen Punkt) */
const AG_ICO={
 ziehen:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="26" height="38" rx="13" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M17 4 V19 H4 V17 A13 13 0 0 1 17 4Z" fill="#ff6b5b" stroke="#1b1f3b" stroke-width="3"/><path d="M34 24 h10 m-4 -4 l4 4 -4 4" stroke="#1b1f3b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
 klick:'<svg viewBox="0 0 40 48"><rect x="6" y="4" width="28" height="40" rx="14" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M20 4 V20 H6 V18 A14 14 0 0 1 20 4Z" fill="#ff6b5b" stroke="#1b1f3b" stroke-width="3"/><path d="M20 4V20M6 20H34" stroke="#1b1f3b" stroke-width="3"/></svg>',
 tasten:'<svg viewBox="0 0 56 40"><rect x="3" y="5" width="50" height="30" rx="6" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M11 14h4M21 14h4M31 14h4M41 14h4M11 22h4M21 22h4M31 22h4M41 22h4M17 29h22" stroke="#1b1f3b" stroke-width="3" stroke-linecap="round"/></svg>',
 lupe:'<svg viewBox="0 0 48 48"><circle cx="20" cy="20" r="13" fill="#fff" stroke="#1b1f3b" stroke-width="4"/><path d="M30 30 L43 43" stroke="#1b1f3b" stroke-width="6" stroke-linecap="round"/></svg>',
 stift:'<svg viewBox="0 0 48 48"><path d="M8 40 L12 28 L34 6 L42 14 L20 36Z" fill="#ffd23f" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M8 40 L12 28 L20 36Z" fill="#fff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/></svg>'};
function agentArtIcon(art){const a=String(art||"").toLowerCase();
  const k=/sortier|zieh|ordnen|reihenfolge|paar/.test(a)?"ziehen":/tipp|text|feld|schreib|eingabe/.test(a)?"tasten":/fehler|such|find/.test(a)?"lupe":/probier|klick|wähl|quiz|antwort/.test(a)?"klick":"stift";
  return `<span class="ag-ico" aria-hidden="true">${AG_ICO[k]}</span>`}

/* ---------- Zufallskämpfe (seit 05.12.2026) ----------
   Nach einem geschafften Teil kann überraschend ein kurzer Kampf aufpoppen: Duell (Tag-Sprint oder Klingen-Wirbel)
   oder alle gemeinsam gegen einen Boss. Zählt nicht für die Note. Kein Text zwischen Kindern, nur Figuren und Zahlen.
   Online: Die Datenbank (kampf_puls) entscheidet, wer gegen wen kämpft; während des Kampfs schicken sich die Geräte
   nur Spielstände über Supabase Realtime (Kanal „if5k-<id>“). Vorschau/Lehrer: Gegner ist der COM.
   Ablauf: kampfStart → Ansage (… FORDERT DICH HERAUS!) → 3-2-1-LOS → Spiel → Sieg/Niederlage → zurück zur Aufgabe.
   Die Aufgabe darunter bleibt unangetastet (kein Neuzeichnen), „Weiter“ zählt während des Kampfs nicht herunter. */
const KAMPF={an:false,takt:"normal",bereitBis:0,aktiv:null,letzte:null,fehlerBis:0,vsTeile:0,vsLetzt:0};
/* Die Quellseite enthält nicht die benötigten Multiplayer-RPC-Migrationen. Bis diese separat ergänzt sind,
   laufen Zufallskämpfe und Herausfordern lokal gegen den COM statt mit fehlerhaften Serveraufrufen. */
const KAMPF_NETZ=false;
const KAMPF_ARTEN={
  sprint:{titel:"TIPP-RENNEN",ic:"⌨️",regel:"Tippe schneller als dein Gegner!",farbe:"#7a5af5",dauer:50},
  klinge:{titel:"KLINGEN-WIRBEL",ic:"⚔️",regel:"Wisch durch die Kristalle. Keine Viren!",farbe:"#19b48f",dauer:40},
  kreatur:{titel:"KREATUREN-DUELL",ic:"🐉",regel:"Wähl deinen Angriff. Feuer schlägt Pflanze!",farbe:"#ff7a5a",dauer:80},
  quiz:{titel:"QUIZ-PARTY",ic:"❓",regel:"Gleiche Frage, wer ist schneller richtig?",farbe:"#2f9bff",dauer:60},
  raetsel:{titel:"RÄTSEL-RENNEN",ic:"🧩",regel:"Was kommt als Nächstes? Wer zuerst 6 schafft!",farbe:"#7a5af5",dauer:60},
  reaktion:{titel:"BLITZ-DUELL",ic:"⚡",regel:"Erst bei JETZT! tippen. Wer schneller ist, holt die Runde!",farbe:"#ffb020",dauer:32},
  lauf:{titel:"HÜPF-LAUF",ic:"🏃",regel:"Spring über Bugs und Lücken, sammle Code-Münzen!",farbe:"#35b6d6",dauer:45},
  minischach:{titel:"MINI-SCHACH",ic:"♟",regel:"Kleines Brett, 12 Sekunden pro Zug. Figur ziehen oder antippen. Setz matt oder schlag mehr!",farbe:"#e0569b",dauer:100},
  vierer:{titel:"VIERER-BLITZ",ic:"●",regel:"Vier in einer Reihe gewinnt. Nur 5 Sekunden pro Zug!",farbe:"#ff8a3c",dauer:60},
  prompt:{titel:"PROMPT-DUELL",ic:"✦",regel:"Bau aus Bausteinen den besseren Prompt für die KI!",farbe:"#13a3a0",dauer:80},
  schach:{titel:"SCHACH",ic:"♚",regel:"Echtes Schach. Jeder hat 4 Minuten Bedenkzeit.",farbe:"#6b4fd8",dauer:560,halle:true},
  vier:{titel:"VIER GEWINNT",ic:"●",regel:"Vier in einer Reihe gewinnt. 20 Sekunden pro Zug.",farbe:"#2f9bff",dauer:400,halle:true},
  boss:{titel:"BOSS-ALARM",ic:"👾",regel:"Alle zusammen gegen einen Boss!",farbe:"#f2643b",dauer:55},
};
const kampfAktiv=()=>!!KAMPF.aktiv;
const kampfZufall=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const kampfRuhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function kampfFigur(tier){try{if(typeof figurBild==="function"){const b=figurBild(tier);if(b)return b}}catch(e){}
  return`<span class="kf-emo">${tierInfo(tier).emoji}</span>`}
const kampfName=t=>tierInfo(t).name.toUpperCase();

/* ---- Lokale Einstellungen (Vorschau) und COM-Stärke ---- */
const kampfRegelLokal=()=>lsGet("if5-kampfregel")||{an:true,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
const comStufe=()=>Math.max(0,Math.min(6,lsGet("if5-com")??0));
const comStufeSetzen=sieg=>lsSet("if5-com",Math.max(0,Math.min(6,comStufe()+(sieg?1:-1))));

/* ---- Auslöser: ein Teil ist geschafft ---- */
function kampfTeilGeschafft(){
  if(KAMPF.aktiv)return;
  if(VS||!KAMPF_NETZ){   // Vorschau bzw. lokale Info5-Fassung: Kampf gegen den COM auf diesem Gerät
    const r=kampfRegelLokal();if(!r.an)return;
    KAMPF.vsTeile++;const n=KAMPF.vsTeile-KAMPF.vsLetzt,p={selten:.15,normal:.3,viel:.5}[r.takt]||.3;
    if(n>=2&&(Math.random()<p||n>=({selten:7,normal:4,viel:2}[r.takt]||4))){KAMPF.vsLetzt=KAMPF.vsTeile;setTimeout(()=>kampfCom(),1900)}
    return}
  if(!sitzung||!db.online)return;
  /* Gesunde Mitte (Talib 09.12.2026): während der Stunde höchstens ein Zufallskampf alle 15 Minuten */
  if(kampfInStunde()&&Date.now()-(lsGet("if5-kz")||0)<15*60000)return;
  KAMPF.bereitBis=Date.now()+170000;kampfPuls();
}

/* ---- Puls zur Datenbank: alle 5 Sekunden, solange ein Kind angemeldet ist ---- */
function kampfStandDaten(){const s=meineStaende(),P=PFAD();
  return{stand:P.reduce((a,x)=>a+Object.keys(s[x.id]?.punkte||{}).length,0),stoff:P.filter(x=>s[x.id]?.fertig).map(x=>x.id)}}
function kampfZeitOk(){if(!sitzung)return false;const b=berlin();
  const s=STUNDENPLAN.find(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)-PUFFER&&b.min<hm(x.von)+x.min);
  if(!s)return true;const v=b.min-hm(s.von);return v>=10&&v<s.min-5}
let kampfPulsLaeuft=false;
async function kampfPuls(){
  if(!sitzung||!db.online||!sb||kampfPulsLaeuft||Date.now()<KAMPF.fehlerBis)return;
  kampfPulsLaeuft=true;
  try{const d=kampfStandDaten();
    const arg={p_token:sitzung.token,p_bereit:!KAMPF.aktiv&&Date.now()<KAMPF.bereitBis&&kampfZeitOk()&&!document.hidden,p_stand:d.stand,p_stoff:d.stoff,p_hinten:false};
    /* Das Gerät sagt, welche Spiele es kennt; ältere Datenbank (ohne p_arten) → alte Form */
    let {data,error}=KAMPF.alteDb?{error:1}:await sb.rpc("kampf_puls",{...arg,p_arten:Object.keys(KAMPF_ARTEN).filter(a=>!KAMPF_ARTEN[a].halle)});
    if(error){if(!KAMPF.alteDb){KAMPF.alteDb=true}({data,error}=await sb.rpc("kampf_puls",arg))}
    if(error)throw error;
    KAMPF.an=!!data?.an;KAMPF.takt=data?.takt||"normal";
    if(data?.stopp&&KAMPF.aktiv&&KAMPF.aktiv.online)KAMPF.aktiv.abbruch(lkSatz("wer")+" hat die Kämpfe gestoppt.");
    const k=data?.kampf;
    if(k&&k.id&&!KAMPF.aktiv&&k.id!==KAMPF.letzte&&k.ich!=null){KAMPF.letzte=k.id;KAMPF.bereitBis=0;lsSet("if5-kz",Date.now());kampfStart({...k,online:true,einladung:true})}
  }catch(e){KAMPF.fehlerBis=Date.now()+5*60000}   // Datenbank-Teil fehlt noch o. Ä.: 5 Minuten Ruhe
  finally{kampfPulsLaeuft=false}
}
setInterval(()=>{if(KAMPF_NETZ&&sitzung&&!VS&&!document.hidden)kampfPuls()},5000);

/* ---- Kampf gegen den COM (Vorschau, Lehrer-Test) ---- */
function kampfCom(art,ich){
  const r=kampfRegelLokal(),erlaubt=Object.keys(KAMPF_ARTEN).filter(a=>r.arten?.[a]!==false&&!KAMPF_ARTEN[a].halle);
  art=art||erlaubt[Math.floor(Math.random()*erlaubt.length)]||"sprint";
  ich=ich||agentTier();
  const andere=TIERE.map(t=>t[1]).filter(t=>t!==ich).sort(()=>Math.random()-.5);
  const wer=[{tier:ich,slot:0,bonus:0}];
  if(art==="boss")for(let k=0;k<3;k++)wer.push({tier:andere[k],slot:k+1,com:true});
  else wer.push({tier:andere[0],slot:1,com:true,bonus:0});
  kampfStart({id:"com-"+Date.now(),art,seed:Math.floor(Math.random()*2e9),ich:0,wer,in:9000,stoff:[],online:false});
}

/* ---- Der Kampf ---- */
function kampfStart(info){
  if(KAMPF.aktiv)return;
  const A=KAMPF_ARTEN[info.art];if(!A)return;
  const ich=info.wer.find(w=>w.slot===info.ich);if(!ich)return;
  const gegner=info.wer.filter(w=>w.slot!==info.ich);
  const team=info.art==="boss";
  const el=document.createElement("div");el.className="kf";el.setAttribute("role","dialog");el.setAttribute("aria-label",A.titel);
  document.body.append(el);document.body.classList.add("kf-offen");
  ["keydown","keyup","keypress"].forEach(t=>el.addEventListener(t,e=>e.stopPropagation()));   // Tasten nicht an die Aufgabe darunter
  const aktivVorher=document.activeElement;try{aktivVorher?.blur()}catch(e){}
  /* Werte aller Teilnehmer (Punkte bzw. Schaden), Zeitpunkt der letzten Meldung, COM-Ersatz für weggefallene */
  const W={},zuletzt={},com={},weg={};info.wer.forEach(w=>{W[w.slot]=0;zuletzt[w.slot]=0;if(w.com)com[w.slot]=true});
  const K={info,A,el,ich,gegner,team,W,beendet:false,online:!!info.online,timer:[],
    abbruch(t){if(K.beendet)return;K.beendet=true;K.aufraeumen();toast(t);schliessen()}};
  KAMPF.aktiv=K;
  let kanal=null,sendeTimer=null,letzterSend=-1;
  /* Endstand jedes Spielers, so wie ER ihn selbst meldet (seit 09.12.2026: vorher entschied jedes Gerät mit seinem eigenen,
     evtl. veralteten Bild vom Gegner → beide sahen „Sieg“). Beide Geräte vergleichen jetzt dieselben zwei gemeldeten Zahlen. */
  const endWert={};
  K.aufraeumen=()=>{K.timer.forEach(clearTimeout);clearInterval(sendeTimer);K.spielStopp?.();if(kanal){try{sb.removeChannel(kanal)}catch(e){}kanal=null}};
  const senden=(extra={})=>{if(!kanal)return;try{kanal.send({type:"broadcast",event:"z",payload:{s:info.ich,v:Math.round(W[info.ich]),...extra}})}catch(e){}};
  if(K.online&&sb){
    kanal=sb.channel("if5k-"+info.id,{config:{broadcast:{self:false}}});
    kanal.on("broadcast",{event:"z"},({payload:p})=>{if(!p||typeof p.s!=="number"||p.s===info.ich||!(p.s in W))return;
      if(p.n){weg[p.s]=true;K.pruefe?.();if(!team&&!K.laeuft)K.abbruch(kampfName(gegner[0].tier)+" hat gerade keine Zeit. Weiter geht's!");return}   // „Nicht jetzt“: kein COM, Duell fällt aus
      if(p.j){K.bereitVon?.(p.s);return}   // Einladung: Mitspieler hat „Spielen“ gedrückt
      if(p.r!=null){K.empfang?.(p);zuletzt[p.s]=Date.now();return}   // Runden-Spiele: Zug eines Mitspielers
      if(!com[p.s]&&!K.spiel?.eigeneWerte){W[p.s]=Math.max(W[p.s],Math.min(+p.v||0,99999));zuletzt[p.s]=Date.now()}
      if(p.f){if(!(p.s in endWert))endWert[p.s]=Math.min(+p.v||0,99999);K.gegnerFertig?.(p.s);K.endWarte?.()}});
    kanal.subscribe();
    sendeTimer=setInterval(()=>{const v=Math.round(W[info.ich]);if(v!==letzterSend){letzterSend=v;senden()}},250);
  }
  /* COM-Werte: Spiele melden ihren COM über K.comTick(slot,dt) */
  /* COM nur in der Vorschau / beim Test der Lehrkraft. Online spielen nur Kinder: Fällt eines aus, bleibt sein Stand einfach stehen. */
  const vonCom=s=>!K.online&&com[s];
  K.istCom=vonCom;

  /* 1. Ansage – vier Szenen nacheinander, nie übereinander:
     ① Herausforderung (Gegner/Boss groß, Titel Wort für Wort)  ② VS  ③ Spielkarte  ④ 3-2-1-LOS allein auf der Bühne */
  const bossNr=Math.floor(kampfZufall(info.seed)()*BOSSE.length);
  /* Zufallskampf (Talib 16.12.2026: „Nicht jetzt“ war zu schnell weg): erst eine ruhige Einladung mit „Spielen“ / „Nicht jetzt“.
     Los geht's, sobald alle „Spielen“ gedrückt haben, spätestens nach der Wartezeit (gleiche Frist auf allen Geräten). */
  const einl=!!(K.online&&info.einladung),neinOk=!lsGet("if5-nein-"+heuteTag());
  const worte=t=>t.split(" ").map((w,k)=>`<span class="kf-wort" style="--w:${.55+k*.2}s">${w}</span>`).join(" ");
  const bonusChip=w=>w.bonus?`<span class="kf-chip gut">+${w.bonus} Sek. Vorsprung</span>`:w.hinten&&team?`<span class="kf-chip gut">Treffer ×2</span>`:"";
  const funken=n=>Array.from({length:n},(_,k)=>`<i style="--x:${(Math.sin(k*2.39)*50).toFixed(1)}vw;--y:${(Math.cos(k*1.7)*40).toFixed(1)}vh;--d:${(k%7)*.09}s;--s:${.5+(k%4)*.25}"></i>`).join("");
  el.innerHTML=`<div class="kf-blitz"></div><div class="kf-strahlen"></div><div class="kf-spot"></div>
   <div class="kf-ansage ${team?"team":"duell"}${einl?" einl":""}" style="--kf-farbe:${A.farbe}">
    <div class="kf-sz kf-sz1">
      <div class="kf-band">${A.halle?"SPIELHALLE":"⚡ ZUFALLSKAMPF ⚡"}</div>
      ${team?`<canvas class="kf-bossbild"></canvas><div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${BOSSE[bossNr].name}</span> ${worte("GREIFT AN!")}</div>`
        :`<div class="kf-held"><div class="kf-welle"></div><div class="kf-welle w2"></div><div class="kf-port riesig lebt">${kampfFigur(gegner[0].tier)}</div></div>
          <div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${esc(kampfName(gegner[0].tier))}${gegner[0].com&&!K.online?` <small>COM</small>`:""}</span> ${worte("FORDERT DICH HERAUS!")}</div>`}
      <div class="kf-funken">${funken(18)}</div>
    </div>
    <div class="kf-sz kf-sz2" hidden>
      ${team?`<div class="kf-crew">EURE CREW</div><div class="kf-teamreihe">${[ich,...gegner].slice(0,8).map((w,k)=>`<div class="kf-tm${w.slot===info.ich?" ich":""}" style="--d:${.1+k*.08}s"><div class="kf-port lebt" style="--lv:${k*.37}s">${kampfFigur(w.tier)}</div><b>${w.slot===info.ich?"DU":esc(tierInfo(w.tier).name)}</b>${w.slot===info.ich?bonusChip(w):""}</div>`).join("")}${info.wer.length>8?`<div class="kf-tm mehr" style="--d:.8s"><div class="kf-port">+${info.wer.length-8}</div><b>&nbsp;</b></div>`:""}</div>
         <div class="kf-vs">VS</div><canvas class="kf-bossbild klein"></canvas>`
       :`<div class="kf-split l"></div><div class="kf-split r"></div><div class="kf-riss"></div>
         <div class="kf-seite links"><div class="kf-port gross lebt">${kampfFigur(ich.tier)}</div><div class="kf-name">DU</div>${bonusChip(ich)}</div>
         <div class="kf-vs">VS</div>
         <div class="kf-seite rechts"><div class="kf-port gross lebt" style="--lv:.6s">${kampfFigur(gegner[0].tier)}</div><div class="kf-name">${esc(tierInfo(gegner[0].tier).name)}</div>${bonusChip(gegner[0])}</div>`}
    </div>
    <div class="kf-sz kf-sz3" hidden>
      <div class="kf-karte"><div class="kf-ic">${kampfIc(team?"boss":info.art,64)}</div><div><b>${team?BOSSE[bossNr].name:A.titel}</b><span>${team?BOSSE[bossNr].regel:A.regel}</span></div><div class="kf-demo kf-demo-${info.art}"></div></div>
      <div class="kf-mini"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><span>bereit?</span>${team?"":`<div class="kf-port lebt" style="--lv:.5s">${kampfFigur(gegner[0].tier)}</div>`}</div>
    </div>
    <div class="kf-sz kf-sz4" hidden>
      <div class="kf-zahlkopf">${kampfIc(info.art,26)} ${A.titel}</div>
      <div class="kf-zahlbuehne"><div class="kf-zring"></div><div class="kf-zahl" aria-live="polite"></div></div>
    </div>
    ${einl?`<div class="kf-einl"><div class="kf-einl-k"><button class="kf-ja" type="button">Spielen</button>${neinOk?`<button class="kf-nein" type="button">Nicht jetzt</button>`:""}</div>
      <div class="kf-einl-zeit"><i></i></div><small class="kf-einl-t">${neinOk?"Spielst du mit?":"Spielst du mit? (Nicht jetzt hast du heute schon benutzt)"}</small></div>`
     :K.online&&neinOk?`<button class="kf-nein" type="button">Nicht jetzt</button>`:""}
   </div>
   <div class="kf-spiel" hidden></div><div class="kf-ende" hidden></div>`;
  const ans=el.querySelector(".kf-ansage");
  if(team){const t0=performance.now(),d=Math.min(2,devicePixelRatio||1);
    el.querySelectorAll(".kf-bossbild").forEach(c=>{const gg=c.getContext("2d");
      const malen=()=>{if(!c.isConnected||K.laeuft)return;if(c.offsetParent){const w=c.clientWidth,h=c.clientHeight;if(c.width!==w*d){c.width=w*d;c.height=h*d}
        gg.setTransform(d,0,0,d,0,0);gg.clearRect(0,0,w,h);const z=performance.now()-t0;bossMalen(gg,BOSSE[bossNr],w/2,h*.5+Math.sin(z/500)*6,Math.min(w,h)*.4,z,z%1400<180?.25:0,true)}
        requestAnimationFrame(malen)};requestAnimationFrame(malen)})}
  /* Online starten alle zur selben Zeit (info.in = ms bis zum Start); wer später dazukommt, sieht weniger Szenen */
  let vorlauf=K.online?Math.max(3300,Math.min(14000,info.in??9000)):Math.max(6500,info.in||9000);
  let vorZahl=vorlauf-3000;
  /* Szenenwechsel: alte Szene zoomt weg, kurzer Blitz, dann erst die neue */
  const szene=n=>{if(K.beendet)return;const alt=ans.querySelector(".kf-sz:not([hidden])"),neu=ans.querySelector(".kf-sz"+n);
    if(alt===neu)return;alt?.classList.add("raus");ans.dataset.s=n;
    K.timer.push(setTimeout(()=>{if(alt){alt.hidden=true;alt.classList.remove("raus")}neu.hidden=false;
      if(n<4){const b=el.querySelector(".kf-blitz");b.classList.remove("an");void b.offsetWidth;b.classList.add("an")}
      if(n===2){el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")}},230))};
  ans.dataset.s=1;el.classList.add("bebt");
  const ablauf=()=>{
  if(vorZahl>=3000){K.timer.push(setTimeout(()=>szene(2),vorZahl*.34));K.timer.push(setTimeout(()=>szene(3),vorZahl*.68))}
  else if(vorZahl>=1400)K.timer.push(setTimeout(()=>szene(3),vorZahl*.45));
  K.timer.push(setTimeout(()=>{szene(4);nein?.remove()},vorZahl-230));
  [3,2,1].forEach(n=>K.timer.push(setTimeout(()=>{if(!K.beendet)zeigeZahl(n)},vorlauf-n*1000)));
  K.timer.push(setTimeout(()=>{if(K.beendet)return;zeigeZahl("LOS!","los");
    K.timer.push(setTimeout(()=>spielStart(),550))},vorlauf))};
  const nein=el.querySelector(".kf-nein");
  if(nein)nein.onclick=async()=>{lsSet("if5-nein-"+heuteTag(),1);senden({n:1});
    try{await sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:true,p_sieg:false,p_wert:0})}catch(e){}
    K.beendet=true;K.aufraeumen();schliessen()};
  /* Countdown: 3-2-1 allein auf der Bühne, jede Zahl mit Druckwelle, dann LOS */
  const zahl=el.querySelector(".kf-zahl"),zring=el.querySelector(".kf-zring");
  const ZF={3:"#ff5a4f",2:"#ffb020",1:"#ffd23f"};
  const zeigeZahl=(t,cls="")=>{zahl.textContent=t;zahl.className="kf-zahl "+cls;ans.style.setProperty("--zf",ZF[t]||"#7ee2b8");
    void zahl.offsetWidth;zahl.classList.add("pop");zring.classList.remove("pop");void zring.offsetWidth;zring.classList.add("pop");
    el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")};
  el.addEventListener("scroll",()=>{el.scrollTop=0;el.scrollLeft=0});   // Fokus im Tipp-Feld darf nichts verschieben
  if(!einl)ablauf();
  else{
    /* Frist: Serverstart + 16 s, für alle Geräte gleich (info.in kommt vom Server) */
    const frist=Math.max(9000,Math.min(26000,(info.in??9000)+16000));
    const bereit={},box=el.querySelector(".kf-einl"),ja=el.querySelector(".kf-ja"),bar=el.querySelector(".kf-einl-zeit i"),txt=el.querySelector(".kf-einl-t");
    bar.style.animationDuration=frist+"ms";
    let gestartet=false,wdh=0;
    const andere=()=>info.wer.filter(w=>w.slot!==info.ich&&!weg[w.slot]);
    const los=()=>{if(gestartet||K.beendet)return;gestartet=true;K.timer.push(setTimeout(()=>clearInterval(wdh),3000));box.classList.add("weg");
      vorlauf=6000;vorZahl=3000;K.timer.push(setTimeout(()=>{box.remove();ablauf()},250))};
    const pruefen=()=>{if(bereit[info.ich]&&andere().every(w=>bereit[w.slot]))los()};
    K.pruefe=pruefen;
    K.bereitVon=s=>{bereit[s]=true;if(!team&&!bereit[info.ich])txt.textContent=kampfName(gegner[0].tier)+" ist bereit!";pruefen()};
    ja.onclick=()=>{if(bereit[info.ich])return;bereit[info.ich]=true;ja.disabled=true;ja.textContent="Bereit!";nein?.remove();
      if(!gestartet)txt.textContent=team?"Gleich geht's los …":"Warte auf "+kampfName(gegner[0].tier)+" …";
      senden({j:1});wdh=setInterval(()=>senden({j:1}),1000);pruefen()};
    K.timer.push(setTimeout(los,frist));
    K.timer.push(setTimeout(()=>{try{ja.focus({preventScroll:true})}catch(e){}},400));
    const altAuf=K.aufraeumen;K.aufraeumen=()=>{clearInterval(wdh);altAuf()};
  }

  /* 2. Spiel */
  function spielStart(){if(K.beendet)return;
    el.querySelector(".kf-ansage").classList.add("weg");
    const sp=el.querySelector(".kf-spiel");sp.hidden=false;sp.classList.add("art-"+info.art);if(A.halle)sp.classList.add("halle");sp.addEventListener("scroll",()=>{sp.scrollTop=0},{passive:true});
    K.startZeit=Date.now();K.laeuft=true;
    const dauer=A.dauer*1000;K.dauer=dauer;
    sp.innerHTML=`<div class="kf-hud">${team
      ?`<div class="kf-bosshp"><i></i><span></span></div>`
      :`<div class="kf-spieler ich"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><div class="kf-wert">0</div></div>
        <div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>
        <div class="kf-spieler geg"><div class="kf-wert">0</div><div class="kf-port lebt" style="--lv:.8s">${kampfFigur(gegner[0].tier)}</div></div>`}
      ${team?`<div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>`:""}</div>
      <div class="kf-feld"></div>`;
    const feld=sp.querySelector(".kf-feld"),uhrB=sp.querySelector(".kf-uhr b"),uhrR=sp.querySelector(".kf-uhr .r");
    const api={feld,seed:info.seed,info,K,dauer,sende:x=>senden(x),
      ich:info.ich,wert:v=>{W[info.ich]=v},W,istCom:vonCom,
      fertig:()=>{senden({f:1});ende()}};
    const spiel=KAMPF_SPIELE[info.art](api);K.spiel=spiel;
    K.spielStopp=spiel.stopp;if(spiel.empfang)K.empfang=spiel.empfang;
    K.gegnerFertig=s=>{if(!team)spiel.gegnerFertig?.(s)};
    K.gegnerWeg=s=>{};
    /* Takt: Uhr, HUD, COM */
    let letzt=performance.now(),raf=0;
    const hudIch=sp.querySelector(".kf-spieler.ich .kf-wert"),hudGeg=sp.querySelector(".kf-spieler.geg .kf-wert");
    /* Figuren im HUD leben: Jubel-Hüpfer bei Punkten, Wackeln bei Schaden, „+12“ fliegt hoch */
    let hudAlt=null,hudZeit=0;
    const hudReagiere=(sel,d)=>{if(!d)return;const box=sp.querySelector(sel),port=box?.querySelector(".kf-port");if(!port)return;
      port.classList.remove("jubel","autsch");void port.offsetWidth;port.classList.add(d>0?"jubel":"autsch");clearTimeout(port._t);port._t=setTimeout(()=>port.classList.remove("jubel","autsch"),600);
      if(Math.abs(d)>=2||info.art!=="sprint"){const t=document.createElement("div");t.className="kf-plus"+(d<0?" minus":"");t.textContent=(d>0?"+":"−")+Math.abs(d);
        t.style.left=(port.offsetLeft+port.offsetWidth/2)+"px";t.style.top=(port.offsetTop+port.offsetHeight+2)+"px";box.append(t);setTimeout(()=>t.remove(),1000)}};
    const tick=now=>{if(K.beendet||!K.laeuft)return;const dt=Math.min(.1,(now-letzt)/1000);letzt=now;
      const rest=Math.max(0,dauer-(Date.now()-K.startZeit));
      uhrB.textContent=Math.ceil(rest/1000);uhrR.style.strokeDashoffset=String(119.4*(1-rest/dauer));
      sp.querySelector(".kf-uhr").classList.toggle("knapp",rest<10000);
      info.wer.forEach(w=>{if(w.slot!==info.ich&&vonCom(w.slot))W[w.slot]=spiel.com(w,dt,W[w.slot])});
      if(hudIch){const a=Math.round(W[info.ich]),b=Math.round(W[gegner[0].slot]);hudIch.textContent=a;hudGeg.textContent=b;if(!hudAlt)hudAlt=[a,b];
        if(info.art!=="lauf"&&now-hudZeit>(info.art==="sprint"||info.art==="klinge"?650:140)){hudZeit=now;hudReagiere(".kf-spieler.ich",a-hudAlt[0]);hudReagiere(".kf-spieler.geg",b-hudAlt[1]);hudAlt=[a,b]}}
      spiel.tick?.(dt,rest);
      if(rest<=0||spiel.vorbei?.())return ende();
      raf=requestAnimationFrame(tick)};
    raf=requestAnimationFrame(tick);
    const altStopp=K.spielStopp;K.spielStopp=()=>{cancelAnimationFrame(raf);altStopp?.()};
  }

  /* 3. Ende: Sieg oder Niederlage */
  function ende(){if(K.beendet)return;K.beendet=true;K.laeuft=false;
    clearInterval(sendeTimer);const st=K.spielStopp;K.spielStopp=null;try{st?.()}catch(e){}
    const gs=team?null:gegner[0].slot;
    if(!K.online||team||!kanal||(gs in endWert)){senden({f:1});setTimeout(()=>K.aufraeumen(),2500);return auswerten()}
    /* Online-Duell: auf den gemeldeten Endstand des Gegners warten (er spielt evtl. noch), solange immer wieder den eigenen schicken */
    const e0=el.querySelector(".kf-ende");e0.hidden=false;el.querySelector(".kf-spiel")?.classList.add("aus");
    e0.innerHTML=`<div class="kf-erg remis"><div class="kf-erg-titel" style="font-size:clamp(22px,3.4vw,34px)">Gleich kommt das Ergebnis …</div><div class="kf-erg-zeile">${esc(tierInfo(gegner[0].tier).name)} spielt noch fertig.</div></div>`;
    senden({f:1});const wieder=setInterval(()=>senden({f:1}),700);
    const rest=Math.max(0,(K.dauer||60000)-(Date.now()-(K.startZeit||Date.now())));
    let fertig=false;const los=()=>{if(fertig)return;fertig=true;clearTimeout(t);K.endWarte=null;
      setTimeout(()=>{clearInterval(wieder);K.aufraeumen()},2500);auswerten()};
    const t=setTimeout(los,Math.min(rest,90000)+5000);K.endWarte=()=>{if(gs in endWert)los()};
  }
  function auswerten(){
    if(!team&&K.online){W[info.ich]=Math.round(W[info.ich]);if(gegner[0].slot in endWert)W[gegner[0].slot]=endWert[gegner[0].slot]}
    let sieg,knapp=false,remis=false;
    if(team)sieg=!!K.spiel?.vorbei?.();
    else{const a=W[info.ich],b=W[gegner[0].slot];sieg=a>b;remis=a===b;knapp=!A.halle&&Math.abs(a-b)<=Math.max(3,Math.max(a,b)*.12)}
    if(!K.online)comStufeSetzen(sieg);
    if(sieg)lsSet("if5-siege",(lsGet("if5-siege")||0)+1);
    const neueAbz=abzNachKampf(K,sieg&&!remis);
    if(K.online&&sitzung)sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:false,p_sieg:!!sieg,p_wert:Math.round(W[info.ich])}).then(()=>{},()=>{});
    const e=el.querySelector(".kf-ende");e.hidden=false;
    const sp=el.querySelector(".kf-spiel");sp.classList.add("aus");
    const titel=team?(sieg?"BOSS BESIEGT!":"BOSS ENTKOMMEN!"):remis?"UNENTSCHIEDEN!":sieg?"SIEG!":knapp?"KNAPP VERLOREN!":"VERLOREN!";
    const sieger=team?null:remis?null:sieg?ich:gegner[0];
    e.innerHTML=`<div class="kf-erg ${sieg?"sieg":remis?"remis":"nieder"}">
      <div class="kf-erg-titel">${titel}</div>
      ${team?`<div class="kf-teamreihe end">${info.wer.map(w=>`<div class="kf-tm${w.slot===info.ich?" ich":""}"><div class="kf-port">${kampfFigur(w.tier)}</div><b>${Math.round(W[w.slot])}</b></div>`).join("")}</div>
        <div class="kf-erg-zeile">${sieg?"Ihr habt zusammen gewonnen!":"Fast! Beim nächsten Mal schafft ihr ihn."}</div>`
      :`<div class="kf-podest">
        <div class="kf-pp ${sieger===ich?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===ich?kampfIc("krone",56):""}</div><div class="kf-port gross">${kampfFigur(ich.tier)}</div><b>DU</b><span class="kf-pz">${Math.round(W[info.ich])}</span></div>
        <div class="kf-pp ${sieger===gegner[0]?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===gegner[0]?kampfIc("krone",56):""}</div><div class="kf-port gross">${kampfFigur(gegner[0].tier)}</div><b>${esc(tierInfo(gegner[0].tier).name)}</b><span class="kf-pz">${Math.round(W[gegner[0].slot])}</span></div>
       </div>
       <div class="kf-erg-zeile">${sieg?`${lsGet("if5-siege")||1}. Sieg!`:remis?"Gleich stark!":knapp?"So knapp! Revanche kommt bestimmt.":"Nächstes Mal holst du ihn!"}</div>`}
      ${neueAbz.length?`<div class="kf-abz">${neueAbz.slice(0,2).map((b,k)=>`<div class="kf-abz-k" style="--d:${1+k*.35}s">${abzBild(b,58)}<span><small>NEUES ABZEICHEN!</small><b>${b.n}</b></span></div>`).join("")}</div>`:""}
      <button class="kf-weiter" type="button">${A.halle?"Zurück":"Weiter lernen"}</button>
      <div class="kf-hinweis">Zählt nicht für die Note.</div></div>`;
    if(sieg&&typeof agentKonfetti==="function")setTimeout(()=>agentKonfetti(160),250);
    const w=e.querySelector(".kf-weiter");w.onclick=()=>schliessen();
    let n=neueAbz.length?14:9;const wt=w.textContent;const zaehl=setInterval(()=>{n--;if(!w.isConnected)return clearInterval(zaehl);w.textContent=`${wt} (${n})`;if(n<=0){clearInterval(zaehl);schliessen()}},1000);
  }
  function schliessen(){K.aufraeumen();el.classList.add("zu");document.body.classList.remove("kf-offen");
    setTimeout(()=>{el.remove();if(KAMPF.aktiv===K)KAMPF.aktiv=null},380)}
  return K;
}

/* ============ Die Minispiele ============
   Jedes Spiel: f(api) → {stopp, com(w,dt,wert), tick?, vorbei?}. Beim Boss heißt vorbei() = besiegt. */
const KAMPF_SPIELE={};

/* --- 1) TAG-SPRINT: beide tippen dieselben Zeilen, zwei Figuren rasen über die Rennbahn --- */
const SPRINT_ZEILEN={   // Info5: Wörter und kurze Sätze rund um den Computer
  basis:["Maus","Tastatur","Bildschirm","Ordner","Datei","Passwort","Drucker","Lautsprecher","Computer","Internet","Klick","Doppelklick","Leertaste","Enter","Kamera",
    "Die Maus ist schnell.","Ich speichere die Datei.","Mein Passwort ist geheim.","Der Ordner ist voll.","Ich tippe ganz schnell.","Der Drache fliegt.","Hallo Welt!"],
};
KAMPF_SPIELE.sprint=api=>{
  const r=kampfZufall(api.seed),pool=[...SPRINT_ZEILEN.basis,...(api.info.stoff||[]).flatMap(s=>SPRINT_ZEILEN[s]||[])];
  const zeilen=[];while(zeilen.join("").length<150){const z=pool[Math.floor(r()*pool.length)];if(zeilen[zeilen.length-1]!==z)zeilen.push(z)}
  const text=zeilen,ziel=text.join("").length;
  const meins=api.info.wer.find(w=>w.slot===api.ich),geg=api.info.wer.find(w=>w.slot!==api.ich);
  const vorsprung=w=>Math.round((w.bonus||0)*2.6);
  let z=0,pos=0,wert=vorsprung(meins),fehler=0,serie=0;
  api.wert(wert);api.W[geg.slot]=vorsprung(geg);
  api.feld.classList.add("sp");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div>
      <div class="sp-ziel"></div></div>
    <div class="sp-karte"><div class="sp-nr"></div><div class="sp-code" aria-live="off"></div><div class="sp-naechste"></div>
      <div class="sp-hilfe">Einfach lostippen. Großbuchstabe = <span class="sp-taste">Shift</span> festhalten + Buchstabe</div></div>
    <input class="sp-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Hier tippen">`;
  const code=api.feld.querySelector(".sp-code"),nr=api.feld.querySelector(".sp-nr"),nae=api.feld.querySelector(".sp-naechste"),inp=api.feld.querySelector(".sp-in");
  const figIch=api.feld.querySelector(".sp-spur.ich .sp-figur"),figGeg=api.feld.querySelector(".sp-spur.geg .sp-figur");
  const malen=()=>{const t=text[z]||"";
    code.innerHTML=[...t].map((c,k)=>`<span class="${k<pos?"ok":k===pos?"jetzt":""}${c===" "?" leer":""}">${c===" "?"":esc(c)}</span>`).join("");
    nr.textContent=`Zeile ${Math.min(z+1,text.length)} von ${text.length}`;nae.innerHTML=text[z+1]?`danach: <code>${esc(text[z+1])}</code>`:"letzte Zeile!"};
  malen();
  const fokus=()=>{try{inp.focus({preventScroll:true})}catch(e){}};fokus();
  api.feld.addEventListener("pointerdown",()=>setTimeout(fokus,0));
  const zeichen=c=>{if(z>=text.length)return;const soll=text[z][pos];
    if(c===soll){pos++;wert++;serie++;api.wert(wert);
      if(pos>=text[z].length){z++;pos=0;code.classList.remove("zeile");void code.offsetWidth;code.classList.add("zeile");if(z>=text.length){malen();return api.fertig()}}
      malen()}
    else{fehler++;serie=0;code.classList.remove("wack");void code.offsetWidth;code.classList.add("wack")}};
  inp.addEventListener("input",()=>{const v=inp.value;inp.value="";for(const c of v)zeichen(c)});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key==="Tab")e.preventDefault()});
  inp.addEventListener("blur",()=>{if(!api.K.beendet)setTimeout(fokus,30)});
  /* COM: Tempo nach Stufe, mit kleinen Zögerern und Endspurt */
  const st=comStufe(),cps=1.1+st*.35;let pauseBis=0;
  return{
    stopp(){inp.blur()},
    com(w,dt,v){const t=Date.now();if(t<pauseBis)return v;if(Math.random()<dt*.6)pauseBis=t+300+Math.random()*700;
      const rest=api.dauer-(t-api.K.startZeit);return Math.min(ziel,v+cps*dt*(rest<8000?1.25:1)*(.75+Math.random()*.5))},
    tick(){const a=Math.min(1,api.W[api.ich]/ziel),b=Math.min(1,api.W[geg.slot]/ziel);
      figIch.style.transform=`translateX(calc(${a} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${b} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[geg.slot]>=ziel||api.W[api.ich]>=ziel,
  }};

/* --- 2) KLINGEN-WIRBEL: Kristalle fliegen hoch, wer mehr zerschneidet, gewinnt. Viren (rot) kosten Punkte. --- */
KAMPF_SPIELE.klinge=api=>{
  api.feld.classList.add("kl");const cv=document.createElement("canvas");cv.className="kl-cv";api.feld.append(cv);
  api.feld.insertAdjacentHTML("beforeend",`<div class="bo-banner" hidden></div><div class="kl-fieber" hidden><b>FIEBER ×2</b><i></i></div><div class="kl-tipp">${matchMedia("(pointer:coarse)").matches?"Wisch mit dem Finger":"Fahr schnell mit der Maus"} durch die Kristalle!</div>`);
  const g=cv.getContext("2d");let W=0,H=0,dpr=1;
  const groesse=()=>{const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)};
  groesse();addEventListener("resize",groesse);
  const r=kampfZufall(api.seed),FARBEN=["#7a5af5","#2f9bff","#19b48f","#ffd23f","#ff7ac8","#ff9a2e"];
  /* Wurfplan aus dem gemeinsamen Zufall: beide sehen dieselben Kristalle zur selben Zeit */
  const plan=[];let t=600;
  while(t<api.dauer){const welle=2+Math.floor(r()*(t>api.dauer*.6?3:2));
    for(let k=0;k<welle;k++){const z=r(),art=z<.13?"virus":z<.19?"gold":z<.225?"frost":"kristall";
      plan.push({t:t+k*140,x:.12+r()*.76,vx:(r()-.5)*.34,vy:-(.98+r()*.2),dreh:(r()-.5)*5,f:FARBEN[Math.floor(r()*FARBEN.length)],art,form:Math.floor(r()*3)})}
    t+=700+r()*500}
  /* Zweimal „Kristall-Regen“: viele auf einmal, für beide gleich */
  const regen=[api.dauer*.33,api.dauer*.68];
  regen.forEach(t0=>{for(let k=0;k<14;k++)plan.push({t:t0+900+k*90,x:.08+r()*.84,vx:(r()-.5)*.3,vy:-(1+r()*.18),dreh:(r()-.5)*6,f:FARBEN[Math.floor(r()*FARBEN.length)],art:r()<.12?"gold":"kristall",form:Math.floor(r()*3)})});
  plan.sort((a,b)=>a.t-b.t);
  const banEl=api.feld.querySelector(".bo-banner"),fiebEl=api.feld.querySelector(".kl-fieber");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  let fieberBis=0,frostBis=0,serie=0,flecken=[],blitze=[],rot=0,regenNr=0;
  let flug=[],stuecke=[],funken=[],texte=[],spur=[],wert=0,naechster=0,wack=0;
  const pkt=a=>(a==="gold"?5:a==="virus"?-5:1)*(a!=="virus"&&zeit<fieberBis?2:1);
  /* Klinge: Maus schnell bewegt oder gedrückt; Finger nur beim Wischen */
  let unten=false,lx=null,ly=null,lt=0;
  const zug=(x,y)=>{const now=performance.now();if(lx!==null){const d=Math.hypot(x-lx,y-ly),v=d/Math.max(1,now-lt);
      if(unten||v>.45){spur.push({x,y,l:1});schneide(lx,ly,x,y)}}
    lx=x;ly=y;lt=now};
  const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener("pointerdown",e=>{unten=true;const [x,y]=pos(e);lx=x;ly=y;lt=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener("pointermove",e=>{const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const q of evs){const [x,y]=pos(q);zug(x,y)}});
  const hoch=()=>{unten=false;if(matchMedia("(pointer:coarse)").matches){lx=null}};
  cv.addEventListener("pointerup",hoch);cv.addEventListener("pointercancel",hoch);
  let combo=0,comboT=0;
  function schneide(x1,y1,x2,y2){for(const o of flug){if(o.weg)continue;const R=o.r;
      const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((o.x-x1)*dx+(o.y-y1)*dy)/l2)),px=x1+u*dx-o.x,py=y1+u*dy-o.y;
      if(px*px+py*py<R*R){o.weg=true;const winkel=Math.atan2(dy,dx),p=pkt(o.art);wert=Math.max(0,wert+p);api.wert(wert);
        if(o.art==="virus"){wack=.6;rot=.45;serie=0;if(zeit<fieberBis){fieberBis=0;banner("FIEBER WEG!","warn")}else banner("VIRUS! −5","warn");
          for(let k=0;k<(kampfRuhig()?4:26);k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*900,vy:(Math.random()-.5)*900,l:.8,f:k%2?"#ff5a4f":"#1f2340"});texte.push({x:o.x,y:o.y,t:"−5",f:"#ff5a4f",l:1,gross:true});combo=0;continue}
        flecken.push({x:o.x,y:o.y,f:o.art==="gold"?"#ffd23f":o.f,r:R*(1.2+Math.random()*.6),l:3,a:Math.random()*7});if(flecken.length>26)flecken.shift();
        blitze.push({x:o.x,y:o.y,w:Math.atan2(dy,dx),l:.18,R});
        if(o.art==="frost"){frostBis=zeit+3200;api.feld.classList.add("frost");banner("❄ FROST! Zeitlupe","gut")}
        serie++;if(serie===10&&zeit>=fieberBis){fieberBis=zeit+7000;serie=0;banner("FIEBER! ×2","krit");wack=.3}
        [-1,1].forEach(s=>stuecke.push({x:o.x,y:o.y,vx:o.vx+Math.cos(winkel+s*Math.PI/2)*140,vy:o.vy+Math.sin(winkel+s*Math.PI/2)*140,a:o.a,va:o.va+s*4,f:o.f,r:R,s,w:winkel,art:o.art,form:o.form,l:1}));
        for(let k=0;k<(kampfRuhig()?0:8);k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,l:.5,f:o.f});
        const n=performance.now();combo=n-comboT<300?combo+1:1;comboT=n;
        /* Mehrere in einem Zug: Bonus */
        let bonus=combo>=5?3:combo===4?2:combo===3?1:0;if(bonus){wert+=bonus;api.wert(wert);if(combo>=3)banner(combo>=5?`MEGA-WIRBEL ×${combo}!`:combo===4?"VIERFACH!":"DREIFACH!",combo>=5?"krit":"gut")}
        texte.push({x:o.x,y:o.y-10,t:"+"+(pkt(o.art)+bonus),f:o.art==="gold"?"#ffd23f":zeit<fieberBis?"#ff7ac8":"#fff",l:1,gross:bonus>0||o.art==="gold"})}}}
  const zeichneKristall=(o,halb)=>{const R=o.r;g.save();g.translate(o.x,o.y);g.rotate(o.a);
    if(halb){g.rotate(o.w-o.a);g.beginPath();g.rect(-R*1.4,o.s<0?-R*1.4:0,R*2.8,R*1.4);g.clip();g.rotate(o.a-o.w)}
    if(o.art==="virus"){g.fillStyle="#ff5a4f";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      for(let k=0;k<16;k++){const a=k/16*Math.PI*2,rr=k%2?R*.72:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
      g.fillStyle="#fff";g.beginPath();g.arc(-R*.25,-R*.1,R*.18,0,7);g.arc(R*.25,-R*.1,R*.18,0,7);g.fill();g.fillStyle="#1f2340";g.beginPath();g.arc(-R*.22,-R*.06,R*.08,0,7);g.arc(R*.28,-R*.06,R*.08,0,7);g.fill();
      g.strokeStyle="#1f2340";g.lineWidth=3;g.beginPath();g.moveTo(-R*.4,-R*.38);g.lineTo(-R*.1,-R*.25);g.moveTo(R*.4,-R*.38);g.lineTo(R*.1,-R*.25);g.stroke()}
    else{const f=o.art==="gold"?"#ffd23f":o.art==="frost"?"#c8f4ff":o.f;g.fillStyle=f;g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      const ecken=o.art==="gold"?10:[6,4,8][o.form];
      for(let k=0;k<ecken;k++){const a=k/ecken*Math.PI*2-Math.PI/2,rr=o.art==="gold"?(k%2?R*.5:R):R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}
      g.closePath();g.fill();g.stroke();
      g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse(-R*.28,-R*.3,R*.22,R*.12,-.6,0,7);g.fill();
      if(o.art==="frost"){g.fillStyle="#2f9bff";g.font=`${Math.round(R*1.05)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("❄",0,R*.06)}
      else if(o.art!=="gold"){g.fillStyle="rgba(31,35,64,.85)";g.font=`700 ${Math.round(R*.62)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.textBaseline="middle";g.fillText("</>",0,R*.08)}}
    g.restore()};
  let zeit=0;
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){zeit+=dt*1000;const R=Math.max(28,Math.min(48,W*.042));
      if(regenNr<regen.length&&zeit>=regen[regenNr]){regenNr++;banner("💎 KRISTALL-REGEN!","krit")}
      const fieber=zeit<fieberBis;api.feld.classList.toggle("fieber",fieber);fiebEl.hidden=!fieber;if(fieber)fiebEl.querySelector("i").style.transform=`scaleX(${(fieberBis-zeit)/7000})`;
      if(zeit>=frostBis)api.feld.classList.remove("frost");
      const echtDt=dt;dt*=zeit<frostBis?.45:1;   // Frost: alles fliegt langsamer
      rot=Math.max(0,rot-echtDt);for(const f of flecken)f.l-=echtDt;flecken=flecken.filter(f=>f.l>0);for(const q of blitze)q.l-=echtDt;blitze=blitze.filter(q=>q.l>0);
      while(naechster<plan.length&&plan[naechster].t<=zeit){const p=plan[naechster++];
        flug.push({x:p.x*W,y:H+R,vx:p.vx*W*.5,vy:p.vy*Math.sqrt(H*2*980)*1.0,a:0,va:p.dreh,f:p.f,art:p.art,form:p.form,r:p.art==="gold"?R*.9:R})}
      const grav=980;
      for(const o of flug){o.vy+=grav*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt}
      flug=flug.filter(o=>!o.weg&&o.y<H+R*2);
      for(const s of stuecke){s.vy+=grav*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;s.l-=dt*.9}
      stuecke=stuecke.filter(s=>s.l>0&&s.y<H+80);
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92;f.l-=dt}
      funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=50*dt;q.l-=dt*1.1}texte=texte.filter(q=>q.l>0);
      for(const s of spur)s.l-=dt*5;spur=spur.filter(s=>s.l>0).slice(-14);
      wack=Math.max(0,wack-dt);
      g.save();g.clearRect(0,0,W,H);if(wack>0&&!kampfRuhig())g.translate((Math.random()-.5)*14*wack/.35,(Math.random()-.5)*14*wack/.35);
      for(const f of flecken){g.globalAlpha=Math.min(.35,f.l*.15);g.fillStyle=f.f;g.beginPath();for(let j=0;j<9;j++){const a=f.a+j/9*7,rr=f.r*(j%2?.6:1);g.lineTo(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr)}g.closePath();g.fill()}g.globalAlpha=1;
      for(const s of stuecke){g.globalAlpha=Math.max(0,s.l);zeichneKristall(s,true)}g.globalAlpha=1;
      for(const o of flug)zeichneKristall(o,false);
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.fillRect(f.x-3,f.y-3,6,6)}g.globalAlpha=1;
      if(spur.length>1){g.lineCap="round";g.lineJoin="round";
        for(let k=1;k<spur.length;k++){const a=spur[k-1],b=spur[k];g.strokeStyle=`rgba(255,255,255,${b.l})`;g.lineWidth=2+10*b.l*(k/spur.length);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
        g.strokeStyle=fieber?`hsla(${(zeit/4)%360},100%,65%,.9)`:"rgba(122,240,255,.5)";g.lineWidth=fieber?6:3;g.beginPath();spur.forEach((p,k)=>k?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke()}
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.gross?34:26}px "Lilita One",sans-serif`;g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.f;g.fillText(q.t,q.x,q.y)}
      for(const q of blitze){g.save();g.translate(q.x,q.y);g.rotate(q.w);g.globalAlpha=q.l/.18;g.fillStyle="#fff";g.shadowColor="#fff";g.shadowBlur=20;g.fillRect(-q.R*2.2,-3,q.R*4.4,6);g.restore()}
      g.globalAlpha=1;g.restore();
      if(rot>0){g.fillStyle=`rgba(255,40,40,${rot*.6})`;g.fillRect(0,0,W,H)}},
    /* COM: trifft je nach Stufe einen Teil der Kristalle, ab und zu ein Virus */
    com(w,dt,v){w._z=(w._z||0)+dt*1000;w._n=w._n||0;const st=comStufe();
      while(w._n<plan.length&&plan[w._n].t+700<=w._z){const p=plan[w._n++],rr=Math.random();
        if(p.art==="virus"){if(rr<.22-st*.025)v=Math.max(0,v-5)}else if(rr<.5+st*.075)v+=pkt(p.art)}
      return v},
  }};

/* --- 3) BOSS-ALARM: Vier Bosse, jeder mit eigenem Prinzip. Alle Kinder kämpfen gemeinsam (Schaden = Summe aller).
   Was der Boss tut, läuft auf jedem Gerät für sich; geteilt wird nur der Schaden. Wer nicht abwehrt, ist kurz betäubt. --- */
const BOSSE=[
  {name:"BUG-KÖNIG",typ:"kaefer",f:"#4a2fb0",f2:"#7a5af5",regel:"Zerquetscht den Käfer-Schwarm! Leuchtet die Krone: Volltreffer!"},
  {name:"GLITCH-GOLEM",typ:"golem",f:"#2a6f86",f2:"#35b6d6",regel:"Panzer zerschlagen, dann auf den Kern! Faust kommt: Schild tippen!"},
  {name:"SPAM-TITAN",typ:"brief",f:"#f6f5fb",f2:"#ff5a4f",regel:"Spam-Bomben abfangen, bevor sie einschlagen! Maul offen: Volltreffer!"},
  {name:"VIRUS-HYDRA",typ:"hydra",f:"#19b48f",f2:"#7ee2b8",regel:"Haut auf die Köpfe! Aber nie auf den Stachel-Kopf!"}];
const HY_PLATZ=[[-1.05,-.05],[-.6,-.6],[0,-.85],[.6,-.6],[1.05,-.05]];
const GO_PLATTEN=[[-.42,.12],[.42,.12],[0,.36],[-.4,.68],[.4,.68]];
function bossMalen(g,B,x,y,s,zeit,flinch,wut,st){const fl=flinch>0?(Math.random()-.5)*14:0,T="#1f2340";
  g.save();g.translate(x+fl,y);const sk=1-flinch*.15;g.scale(sk,2-sk);
  if(st?.ko){g.globalAlpha=Math.max(0,1-st.ko*.9)}
  g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.ellipse(0,s*1.15,s*.95,s*.13,0,0,7);g.fill();
  g.strokeStyle=T;g.lineWidth=7;g.lineCap="round";g.lineJoin="round";
  const auge=(ax,ay,r,farbe)=>{g.fillStyle="#fff";g.beginPath();g.ellipse(ax,ay,r,r*.95,0,0,7);g.fill();g.lineWidth=5;g.stroke();
    const bl=(zeit%3200)<120;if(bl){g.lineWidth=6;g.beginPath();g.moveTo(ax-r,ay);g.lineTo(ax+r,ay);g.stroke();return}
    g.fillStyle=farbe;g.beginPath();g.arc(ax+(Math.sin(zeit/700)*r*.25),ay+r*.15,r*.48,0,7);g.fill()};
  const glanz=(gx,gy,gr)=>{g.fillStyle="rgba(255,255,255,.45)";g.beginPath();g.ellipse(gx,gy,gr,gr*.55,-.6,0,7);g.fill()};
  if(B.typ==="kaefer"){
    for(let k=-1;k<=1;k+=2)for(let j=0;j<3;j++){g.beginPath();g.moveTo(k*s*.6,s*(.05+j*.3));g.lineTo(k*s*(1.05+.1*Math.sin(zeit/140+j*2)),s*(.1+j*.32));g.lineTo(k*s*1.18,s*(.35+j*.32));g.stroke()}
    g.fillStyle=wut?"#7a2a8a":B.f;g.beginPath();g.ellipse(0,s*.35,s*.8,s*.74,0,0,7);g.fill();g.stroke();
    g.beginPath();g.moveTo(0,-s*.3);g.lineTo(0,s*1.05);g.stroke();
    g.fillStyle=B.f2;[[-.38,.25,.16],[.34,.55,.2],[.3,.05,.11],[-.3,.72,.12]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*s,b*s,c*s,0,7);g.fill()});
    glanz(-s*.4,s*.05,s*.22);
    g.fillStyle=wut?"#7a2a8a":B.f;g.beginPath();g.ellipse(0,-s*.42,s*.56,s*.42,0,0,7);g.fill();g.stroke();
    if(st?.krone>0){g.fillStyle=`rgba(255,210,63,${.35+.25*Math.sin(zeit/60)})`;g.beginPath();g.arc(0,-s*.92,s*.42,0,7);g.fill()}
    g.fillStyle="#ffd23f";g.beginPath();g.moveTo(-s*.4,-s*.72);[-.3,-.15,0,.15,.3].forEach((a,k)=>g.lineTo(a*s,-s*(k%2?.82:1.1)));g.lineTo(s*.4,-s*.72);g.closePath();g.fill();g.stroke();
    g.fillStyle="#ff5a4f";g.beginPath();g.arc(0,-s*.86,s*.06,0,7);g.fill();
    [-1,1].forEach(k=>{auge(k*s*.21,-s*.45,s*.14,wut?"#ff5a4f":"#1f2340");g.lineWidth=7;g.beginPath();g.moveTo(k*s*.38,-s*(wut?.68:.63));g.lineTo(k*s*.06,-s*.57);g.stroke()});
    g.fillStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(-s*.22,-s*.24);for(let k=0;k<=6;k++)g.lineTo(-s*.22+k*s*.44/6,-s*(k%2?.15:.24));g.lineTo(s*.22,-s*.24);g.closePath();g.fill();g.stroke()}
  else if(B.typ==="golem"){
    const faust=st?.faust||0;
    [-1,1].forEach(k=>{const hoch=k===1?faust:0;g.save();g.translate(k*s*.85,s*.05);g.rotate(k*(.25-hoch*2.2));
      g.fillStyle=B.f;g.fillRect(-s*.16,0,s*.32,s*.62);g.strokeRect(-s*.16,0,s*.32,s*.62);
      g.fillStyle=hoch>.3?"#ff7a5a":"#8a94a8";g.fillRect(-s*.22,s*.58,s*.44,s*.34);g.strokeRect(-s*.22,s*.58,s*.44,s*.34);g.restore()});
    g.fillStyle=wut?"#7a3b3b":B.f;g.fillRect(-s*.72,-s*.2,s*1.44,s*1.15);g.strokeRect(-s*.72,-s*.2,s*1.44,s*1.15);
    g.fillStyle="rgba(255,255,255,.12)";for(let k=0;k<6;k++)g.fillRect(-s*.66+(k%3)*s*.46,-s*.14+Math.floor(k/3)*s*.55,s*.4,s*.06);
    /* Kern */
    const offen=st?st.kern>0:false,pk=1+Math.sin(zeit/70)*.12;
    g.fillStyle=offen?"#ffd23f":"#3b3f63";g.beginPath();g.arc(0,s*.4,s*.2*(offen?pk:1),0,7);g.fill();g.lineWidth=5;g.stroke();
    if(offen){g.fillStyle="rgba(255,210,63,.35)";g.beginPath();g.arc(0,s*.4,s*.36*pk,0,7);g.fill()}
    /* Platten */
    GO_PLATTEN.forEach(([px,py],k)=>{const hp=st?st.platten[k]:3;if(hp<=0)return;const ps=s*.3;
      g.fillStyle=["#6b7488","#8a94a8","#a7b0c2"][hp-1];g.lineWidth=5;g.fillRect(px*s-ps/2,py*s-ps/2,ps,ps);g.strokeRect(px*s-ps/2,py*s-ps/2,ps,ps);
      g.fillStyle=T;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{g.beginPath();g.arc(px*s+a*ps*.32,py*s+b*ps*.32,3,0,7);g.fill()});
      if(hp<3){g.lineWidth=3;g.beginPath();g.moveTo(px*s-ps*.3,py*s-ps*.4);g.lineTo(px*s,py*s);g.lineTo(px*s-ps*.1,py*s+ps*.4);if(hp<2){g.moveTo(px*s,py*s);g.lineTo(px*s+ps*.4,py*s-ps*.15)}g.stroke()}});
    g.lineWidth=7;g.fillStyle=wut?"#7a3b3b":B.f;g.fillRect(-s*.42,-s*.88,s*.84,s*.68);g.strokeRect(-s*.42,-s*.88,s*.84,s*.68);
    g.fillStyle=wut?"#ff5a4f":"#7af0ff";g.shadowColor=g.fillStyle;g.shadowBlur=18;[-1,1].forEach(k=>g.fillRect(k*s*.18-s*.1,-s*.66,s*.2,s*.1));g.shadowBlur=0;
    g.fillStyle=T;g.fillRect(-s*.2,-s*.42,s*.4,s*.08);
    if(flinch>0){g.fillStyle="rgba(122,240,255,.5)";for(let k=0;k<4;k++)g.fillRect((Math.random()-.5)*s*1.6,(Math.random()-.3)*s*1.4,s*(.2+Math.random()*.6),s*.05)}}
  else if(B.typ==="brief"){
    const maul=st?.maul||0;
    [-1,1].forEach(k=>{g.fillStyle="#ff9a2e";g.beginPath();g.moveTo(k*s*.45-s*.12,s*.62);g.lineTo(k*s*.45+s*.12,s*.62);g.lineTo(k*s*.45,s*(.95+.15*Math.sin(zeit/50+k)));g.closePath();g.fill()});
    g.fillStyle=wut?"#ffd6d1":B.f;g.lineWidth=7;g.beginPath();g.roundRect(-s*.9,-s*.5,s*1.8,s*1.15,s*.1);g.fill();g.stroke();
    g.strokeStyle=B.f2;g.lineWidth=6;g.setLineDash([s*.12,s*.08]);g.beginPath();g.roundRect(-s*.82,-s*.42,s*1.64,s*.99,s*.06);g.stroke();g.setLineDash([]);g.strokeStyle=T;
    g.fillStyle="#2a1440";g.lineWidth=6;g.beginPath();g.moveTo(-s*.9,-s*.5);g.lineTo(0,-s*.5+s*.55*maul);g.lineTo(s*.9,-s*.5);g.closePath();
    if(maul>.05){g.fill();g.stroke();if(st?.maulGlut){g.fillStyle=`rgba(255,90,79,${.5+.3*Math.sin(zeit/50)})`;g.beginPath();g.arc(0,-s*.3,s*.18,0,7);g.fill()}}
    g.fillStyle=wut?"#ffb4ab":"#fff";g.lineWidth=6;g.beginPath();g.moveTo(-s*.9,-s*.5);g.lineTo(0,-s*.5-s*.55*maul+s*.5*(1-maul));g.lineTo(s*.9,-s*.5);g.closePath();g.fill();g.stroke();
    g.fillStyle="#fff";for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*s*.12-s*.05,-s*.5+s*.04);g.lineTo(k*s*.12+s*.05,-s*.5+s*.04);g.lineTo(k*s*.12,-s*.5+s*.14);g.closePath();if(maul>.2){g.fill();g.lineWidth=2;g.stroke()}}
    g.font=`900 ${Math.round(s*.42)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";
    [-1,1].forEach(k=>{g.fillStyle=wut?"#d93b31":B.f2;g.lineWidth=6;g.strokeText("@",k*s*.36,s*.18);g.fillText("@",k*s*.36,s*.18)});
    g.lineWidth=7;g.beginPath();g.moveTo(-s*.2,s*.45);g.quadraticCurveTo(0,s*(wut?.36:.52),s*.2,s*.45);g.stroke()}
  else if(B.typ==="hydra"){
    const kp=st?.koepfe||HY_PLATZ.map((p,k)=>({up:k%2?0:1,art:"n"}));
    g.fillStyle=wut?"#8a3b5a":B.f;g.beginPath();g.ellipse(0,s*.72,s*.95,s*.45,0,0,7);g.fill();g.stroke();
    g.fillStyle=B.f2;[[-.5,.65,.12],[.1,.85,.1],[.55,.62,.14]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*s,b*s,c*s,0,7);g.fill()});
    HY_PLATZ.forEach(([px,py],k)=>{const h=kp[k];if(!h||h.up<=0)return;const hx=px*s,hy=py*s+(1-h.up)*s*.5,hr=s*.27*Math.min(1,.4+h.up*.6);
      g.strokeStyle=T;g.lineWidth=s*.2;g.beginPath();g.moveTo(px*s*.4,s*.55);g.quadraticCurveTo(px*s*.7,s*.1+Math.sin(zeit/300+k)*s*.06,hx,hy);g.stroke();
      g.strokeStyle=h.art==="falle"?"#b0372f":h.art==="gold"?"#e0a800":(wut?"#8a3b5a":B.f);g.lineWidth=s*.14;g.stroke();g.strokeStyle=T;g.lineWidth=5;
      if(h.art==="falle"){g.fillStyle="#ff5a4f";for(let j=0;j<8;j++){const a=j/8*Math.PI*2;g.beginPath();g.moveTo(hx+Math.cos(a)*hr*.8,hy+Math.sin(a)*hr*.8);g.lineTo(hx+Math.cos(a+.2)*hr*1.45,hy+Math.sin(a+.2)*hr*1.45);g.lineTo(hx+Math.cos(a+.4)*hr*.8,hy+Math.sin(a+.4)*hr*.8);g.fill();g.stroke()}}
      g.fillStyle=h.art==="falle"?"#d93b31":h.art==="gold"?"#ffd23f":(wut?"#8a3b5a":B.f);g.beginPath();g.arc(hx,hy,hr,0,7);g.fill();g.stroke();glanz(hx-hr*.35,hy-hr*.45,hr*.28);
      if(h.bonk>0){g.lineWidth=6;[-1,1].forEach(j=>{g.beginPath();g.moveTo(hx+j*hr*.5-hr*.15,hy-hr*.25);g.lineTo(hx+j*hr*.5+hr*.15,hy-hr*.05);g.moveTo(hx+j*hr*.5+hr*.15,hy-hr*.25);g.lineTo(hx+j*hr*.5-hr*.15,hy-hr*.05);g.stroke()})}
      else[-1,1].forEach(j=>auge(hx+j*hr*.4,hy-hr*.15,hr*.3,h.art==="falle"?"#ff5a4f":T));
      g.fillStyle="#fff";g.lineWidth=3;g.beginPath();g.moveTo(hx-hr*.4,hy+hr*.35);for(let j=0;j<=4;j++)g.lineTo(hx-hr*.4+j*hr*.2,hy+hr*(j%2?.55:.35));g.closePath();g.fill();g.stroke()})}
  g.restore()}
KAMPF_SPIELE.boss=api=>{
  const r=kampfZufall(api.seed),B=BOSSE[Math.floor(r()*BOSSE.length)],n=api.info.wer.length;
  const HP=Math.round(520*n);
  const meins=api.info.wer.find(w=>w.slot===api.ich),mal=meins?.hinten?2:1;
  api.feld.classList.add("bo",`bo-${B.typ}`);
  api.feld.innerHTML=`<canvas class="kl-cv"></canvas><div class="bo-name">${B.name}</div>
    <div class="bo-team">${api.info.wer.map(w=>`<div class="bo-tm${w.slot===api.ich?" ich":""}" data-s="${w.slot}"><div class="kf-port lebt" style="--lv:${w.slot*.4}s">${kampfFigur(w.tier)}</div><b>0</b></div>`).join("")}</div>
    <div class="bo-combo" hidden></div><div class="bo-banner" hidden></div><div class="bo-stun" hidden><b>💫 BETÄUBT!</b></div><div class="bo-rand"></div>
    <div class="kl-tipp">${B.regel}</div>`;
  const cv=api.feld.querySelector("canvas"),g=cv.getContext("2d");let W=0,H=0;
  const groesse=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  groesse();addEventListener("resize",groesse);
  const $b=s=>api.feld.querySelector(s);
  const hpBar=api.K.el.querySelector(".kf-bosshp i"),hpTxt=api.K.el.querySelector(".kf-bosshp span"),combEl=$b(".bo-combo"),banEl=$b(".bo-banner"),stunEl=$b(".bo-stun");
  const ruhig=kampfRuhig();
  let zeit=0,wert=0,flinch=0,beben=0,combo=0,comboBis=0,stunBis=0,koZeit=0,wutAn=false,rotBlitz=0;
  let funken=[],texte=[],geschosse=[],schuesse=[],kaefer=[],nGe=0;
  const st={krone:0,faust:0,kern:0,platten:[3,3,3,3,3],maul:0,maulGlut:false,koepfe:HY_PLATZ.map(()=>({up:0,ziel:0,art:"n",bis:0,bonk:0})),ko:0};
  const schaden=()=>Object.values(api.W).reduce((a,b)=>a+b,0);
  const bx=()=>W/2,by=()=>H*.44+Math.sin(zeit/600)*8,bs=()=>Math.min(W*.2,H*.32);
  const tempo=()=>wutAn?1.45:1;
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const boom=(x,y,n,farben,kraft=600)=>{if(ruhig)n=Math.min(n,4);for(let k=0;k<n;k++){const a=Math.random()*7,v=kraft*(.3+Math.random()*.7);funken.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5+Math.random()*.4,f:farben[k%farben.length],g:4+Math.random()*6})}};
  /* Treffer: Combo erhöht den Schaden bis ×2 */
  const treffer=(x,y,basis,krit=false)=>{if(koZeit)return;
    combo=zeit<comboBis?combo+1:1;comboBis=zeit+1300;const m=1+Math.min(1,Math.floor(combo/5)*.2);
    const d=Math.round(basis*m*mal*(krit?1:1));wert+=d;api.wert(wert);flinch=krit?.4:.22;if(krit){beben=.35;banner("VOLLTREFFER!","krit")}
    boom(x,y,krit?26:12,krit?["#ffd23f","#fff","#ff7a5a"]:["#ffd23f","#fff"],krit?900:600);
    texte.push({x,y,t:"−"+d,l:1,gross:krit,f:krit?"#ff7a5a":"#ffd23f"});
    if(combo>=3){combEl.hidden=false;combEl.innerHTML=`COMBO <b>×${combo}</b>${m>1?`<i>Schaden ×${m.toFixed(1)}</i>`:""}`;combEl.classList.remove("pop");void combEl.offsetWidth;combEl.classList.add("pop")}};
  const autsch=(t="AUTSCH!")=>{if(koZeit||zeit<stunBis)return;stunBis=zeit+1300;combo=0;combEl.hidden=true;beben=.5;rotBlitz=.5;stunEl.hidden=false;stunEl.querySelector("b").textContent="💫 "+t;
    clearTimeout(stunEl._t);stunEl._t=setTimeout(()=>stunEl.hidden=true,1300)};
  /* Geschosse fliegen auf den Bildschirm zu (z: 0 → 1). Antippen = zerstören, Einschlag = betäubt */
  const schiess=(vx,vy,art,dauer=2200)=>geschosse.push({x0:vx,y0:vy,x1:W*(.15+Math.random()*.7),y1:H*(.3+Math.random()*.55),z:0,v:1/(dauer/1000),art,dreh:Math.random()*6});
  const gPos=q=>{const e=q.z*q.z;return{x:q.x0+(q.x1-q.x0)*q.z,y:q.y0+(q.y1-q.y0)*q.z,r:(14+70*e)}};
  /* Mitspieler-Treffer: kleine Lichtkugel fliegt von ihrem Bild zum Boss */
  const altW={};api.info.wer.forEach(w=>altW[w.slot]=0);
  const teamTick=()=>{const cb=cv.getBoundingClientRect();
    api.feld.querySelectorAll(".bo-tm").forEach(e=>{const s=+e.dataset.s,v=Math.round(api.W[s]||0);e.querySelector("b").textContent=v;
      if(v>=altW[s]+10){const d=v-altW[s];altW[s]=v;if(s===api.ich)return;const p=e.querySelector(".kf-port"),pb=p.getBoundingClientRect();
        p.classList.remove("jubel");void p.offsetWidth;p.classList.add("jubel");
        if(schuesse.length<14)schuesse.push({x:pb.left+pb.width/2-cb.left,y:pb.top+pb.height/2-cb.top,l:0,d})}})};
  cv.addEventListener("pointerdown",e=>{if(koZeit)return;const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    if(zeit<stunBis){texte.push({x,y,t:"💫",l:.6});return}
    const s=bs();
    for(const q of [...geschosse].sort((a,c)=>c.z-a.z)){const p=gPos(q);if(!q.weg&&Math.hypot(x-p.x,y-p.y)<p.r+16){q.weg=true;treffer(p.x,p.y,q.art==="gift"?7:8);boom(p.x,p.y,10,q.art==="gift"?["#7ee2b8","#19b48f"]:["#ff5a4f","#fff"]);return}}
    if(B.typ==="kaefer"){
      if(st.krone>0&&Math.hypot(x-bx(),y-(by()-s*.9))<s*.45){st.krone=0;treffer(bx(),by()-s*.9,38,true);return}
      for(const k of kaefer)if(!k.weg&&Math.hypot(x-k.x,y-k.y)<k.r+14){k.weg=true;treffer(k.x,k.y,7);boom(k.x,k.y,8,["#7a5af5","#b9a8ff"]);return}}
    else if(B.typ==="golem"){
      if(st.faustZiel&&Math.hypot(x-st.faustZiel.x,y-st.faustZiel.y)<st.faustZiel.r){st.faustZiel=null;st.faust=0;banner("GEBLOCKT!","gut");treffer(x,y,10);return}
      if(st.kern>0&&Math.hypot(x-bx(),y-(by()+s*.4))<s*.32){treffer(bx(),by()+s*.4,9);return}
      for(let k=0;k<5;k++){const [px,py]=GO_PLATTEN[k];if(st.platten[k]>0&&Math.abs(x-(bx()+px*s))<s*.2&&Math.abs(y-(by()+py*s))<s*.2){
        st.platten[k]--;if(st.platten[k]===0){treffer(bx()+px*s,by()+py*s,12);boom(bx()+px*s,by()+py*s,16,["#8a94a8","#6b7488","#fff"],800);
          if(st.platten.every(p=>p<=0)){st.kern=5000;banner("KERN OFFEN!","krit")}}else treffer(bx()+px*s,by()+py*s,5);return}}}
    else if(B.typ==="brief"){
      if(st.maul>.5&&Math.hypot(x-bx(),y-(by()-s*.3))<s*.4){st.maul=0;st.maulGlut=false;treffer(bx(),by()-s*.3,32,true);return}}
    else if(B.typ==="hydra"){
      for(let k=0;k<5;k++){const h=st.koepfe[k];if(h.up<.5||h.bonk>0)continue;const [px,py]=HY_PLATZ[k],hx=bx()+px*s,hy=by()+py*s+(1-h.up)*s*.5;
        if(Math.hypot(x-hx,y-hy)<s*.34){if(h.art==="falle"){h.ziel=0;autsch("STACHEL!");return}
          h.bonk=.6;h.ziel=0;treffer(hx,hy,h.art==="gold"?34:12,h.art==="gold");texte.push({x:hx,y:hy-s*.4,t:"BONK!",l:.8,f:"#fff"});return}}}
    boom(x,y,4,["rgba(255,255,255,.7)"],200)});
  /* Zeitplan der Angriffe je Boss */
  let naechsterAngriff=5000,naechsterSpawn=600,naechsteKrone=4000;
  const angriff=()=>{const s=bs();
    if(B.typ==="kaefer"){banner("⚠ SCHWARM-WELLE!","warn");K2(1000,()=>{for(let k=0;k<(wutAn?11:8);k++)kaefer.push(neuerKaefer(true))})}
    else if(B.typ==="golem"){banner("⚠ FAUST!","warn");st.faust=.01;const z={x:W*(.2+Math.random()*.6),y:H*(.45+Math.random()*.35),r:Math.max(50,s*.42),bis:zeit+1700/tempo(),max:1700/tempo()};st.faustZiel=z}
    else if(B.typ==="brief"){banner("⚠ MAIL-STURM!","warn");st.maul=1;st.maulGlut=true;K2(700,()=>{for(let k=0;k<(wutAn?7:5);k++)K2(k*160,()=>schiess(bx(),by()-s*.3,"spam",2000/tempo()))});K2(2600,()=>{st.maul=0;st.maulGlut=false})}
    else if(B.typ==="hydra"){banner("⚠ GIFT-SPUCKE!","warn");K2(600,()=>{for(let k=0;k<(wutAn?5:3);k++)K2(k*260,()=>{const [px,py]=HY_PLATZ[Math.floor(Math.random()*5)];schiess(bx()+px*s,by()+py*s,"gift",2100/tempo())})})}};
  const plan=[];const K2=(ms,f)=>plan.push({t:zeit+ms,f});
  const neuerKaefer=schnell=>{const s=bs(),a=Math.random()*Math.PI;return{x:bx()+Math.cos(a)*s*.8,y:by()+s*.5,vx:(Math.random()-.5)*80,vy:(schnell?130:70+Math.random()*40)*tempo()*H/650,r:Math.max(20,s*.16),ph:Math.random()*7,f:Math.random()<.2?"#ff7a5a":"#7a5af5"}};
  const zeichneKaefer=k=>{const R=k.r;g.save();g.translate(k.x,k.y);g.rotate(Math.atan2(k.vy,k.vx)-Math.PI/2);g.strokeStyle="#1f2340";g.lineWidth=3;
    for(let j=-1;j<=1;j++)[-1,1].forEach(si=>{g.beginPath();g.moveTo(0,j*R*.5);g.lineTo(si*R*1.2,j*R*.6+Math.sin(zeit/50+k.ph+j)*R*.3);g.stroke()});
    g.fillStyle=k.f;g.lineWidth=3.5;g.beginPath();g.ellipse(0,0,R*.75,R,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(0,-R*.4);g.lineTo(0,R);g.stroke();
    g.fillStyle="#1f2340";g.beginPath();g.arc(0,R*.95,R*.42,0,7);g.fill();g.fillStyle="#fff";[-1,1].forEach(si=>{g.beginPath();g.arc(si*R*.18,R*1.05,R*.12,0,7);g.fill()});g.restore()};
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){
      const sch=schaden(),hp=Math.max(0,HP-sch);
      if(koZeit){dt*=.35}   // Zeitlupe beim K.O.
      zeit+=dt*1000;flinch=Math.max(0,flinch-dt);beben=Math.max(0,beben-dt);rotBlitz=Math.max(0,rotBlitz-dt);const s=bs();
      if(!koZeit&&hp<=0){koZeit=zeit;banner("K.O.!","ko");beben=1;}
      if(koZeit){st.ko=Math.min(1,(zeit-koZeit)/900);if(Math.random()<.5)boom(bx()+(Math.random()-.5)*s*1.6,by()+(Math.random()-.4)*s*1.4,6,["#ffd23f","#ff7a5a","#fff",B.f2],700)}
      if(!wutAn&&hp<HP*.5&&!koZeit){wutAn=true;api.feld.classList.add("wut");banner("WUT-MODUS!","wut");beben=.6}
      if(zeit>=comboBis&&combo){combo=0;combEl.hidden=true}
      for(let k=plan.length-1;k>=0;k--)if(plan[k].t<=zeit){const p=plan.splice(k,1)[0];if(!koZeit)p.f()}
      if(!koZeit&&zeit>=naechsterAngriff){angriff();naechsterAngriff=zeit+(B.typ==="golem"?6500:9000)/tempo()+Math.random()*2000}
      /* je Boss: Grund-Rhythmus */
      if(!koZeit){
        if(B.typ==="kaefer"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(650+Math.random()*500)/tempo();const m=1+Math.floor(Math.random()*2);for(let k=0;k<m;k++)kaefer.push(neuerKaefer(false))}
          if(zeit>=naechsteKrone){st.krone=1800;naechsteKrone=zeit+5500+Math.random()*2500}st.krone=Math.max(0,st.krone-dt*1000)}
        if(B.typ==="golem"){if(st.kern>0){st.kern-=dt*1000;if(st.kern<=0){st.platten=[3,3,3,3,3];banner("PANZER WIEDER DA!","warn")}}
          if(st.faustZiel){st.faust=Math.min(1,st.faust+dt*1.5);if(zeit>=st.faustZiel.bis){st.faustZiel=null;st.faust=0;beben=.6;autsch("ZERQUETSCHT!")}}}
        if(B.typ==="brief"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(1500+Math.random()*900)/tempo();st.maul=Math.max(st.maul,.6);K2(350,()=>schiess(bx(),by()-s*.3,"spam",2500/tempo()));K2(700,()=>{if(!st.maulGlut)st.maul=0})}}
        if(B.typ==="hydra"){if(zeit>=naechsterSpawn){naechsterSpawn=zeit+(520+Math.random()*420)/tempo();
            const frei=st.koepfe.map((h,k)=>h.ziel===0&&h.up<.1?k:-1).filter(k=>k>=0);
            if(frei.length){const h=st.koepfe[frei[Math.floor(Math.random()*frei.length)]],rr=Math.random();h.art=rr<.14?"falle":rr<.24?"gold":"n";h.ziel=1;h.bis=zeit+(h.art==="gold"?800:1300)/tempo();h.bonk=0}}
          for(const h of st.koepfe){if(h.ziel===1&&zeit>=h.bis)h.ziel=0;h.up+=(h.ziel-h.up)*Math.min(1,dt*14);h.bonk=Math.max(0,h.bonk-dt)}}}
      for(const k of kaefer){k.ph+=dt;k.x+=(k.vx+Math.sin(zeit/200+k.ph)*60)*dt;k.y+=k.vy*dt;if(!k.weg&&k.y>H-24){k.weg=true;if(!koZeit)autsch("GEBISSEN!")}}
      kaefer=kaefer.filter(k=>!k.weg&&k.x>-40&&k.x<W+40);
      for(const q of geschosse){q.z+=q.v*dt;q.dreh+=dt*4;if(!q.weg&&q.z>=1){q.weg=true;const p=gPos(q);boom(p.x,p.y,18,q.art==="gift"?["#7ee2b8","#19b48f"]:["#ff5a4f","#ffd23f"],700);if(!koZeit)autsch(q.art==="gift"?"VERGIFTET!":"SPAM-TREFFER!")}}
      geschosse=geschosse.filter(q=>!q.weg);
      for(const q of schuesse)q.l+=dt*2.2;schuesse=schuesse.filter(q=>{if(q.l>=1){flinch=Math.max(flinch,.12);boom(bx()+(Math.random()-.5)*s*.6,by(),6,["#7af0ff","#fff"],400);if(q.d>=25)texte.push({x:bx()+(Math.random()-.5)*s,y:by()-s*.2,t:"−"+q.d,l:.7,f:"#7af0ff",klein:true});return false}return true});
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy=f.vy*.9+300*dt;f.l-=dt}funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=60*dt;q.l-=dt*1.2}texte=texte.filter(q=>q.l>0);
      if(hpBar){hpBar.style.transform=`scaleX(${hp/HP})`;hpTxt.textContent=`${B.name}: ${Math.ceil(hp)} / ${HP}`;hpBar.parentElement.classList.toggle("wut",wutAn)}
      teamTick();
      /* Zeichnen */
      g.save();g.clearRect(0,0,W,H);
      if(beben>0&&!ruhig)g.translate((Math.random()-.5)*28*beben,(Math.random()-.5)*28*beben);
      bossMalen(g,B,bx(),by(),s*(koZeit?1+st.ko*.3:1),zeit,flinch+(koZeit?.3:0),wutAn,st);
      if(koZeit&&(zeit-koZeit)%200<100){g.globalCompositeOperation="lighter";g.globalAlpha=.4;bossMalen(g,B,bx(),by(),s*(1+st.ko*.3),zeit,0,false,st);g.globalAlpha=1;g.globalCompositeOperation="source-over"}
      if(st.faustZiel){const z=st.faustZiel,p=(z.bis-zeit)/z.max;g.save();g.translate(z.x,z.y);
        g.fillStyle=`rgba(255,90,79,${.18+.12*Math.sin(zeit/60)})`;g.beginPath();g.arc(0,0,z.r*1.7,0,7);g.fill();
        g.strokeStyle="#ff5a4f";g.lineWidth=6;g.setLineDash([14,10]);g.beginPath();g.arc(0,0,z.r*(.9+p*.9),0,7);g.stroke();g.setLineDash([]);
        g.fillStyle="#fff";g.strokeStyle="#1f2340";g.lineWidth=5;g.beginPath();g.arc(0,0,z.r*.75,0,7);g.fill();g.stroke();
        g.font=`${Math.round(z.r*.8)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("🛡️",0,2);
        g.font=`${Math.round(z.r*.36)}px "Lilita One",sans-serif`;g.fillStyle="#fff";g.lineWidth=5;g.strokeText("TIPPEN!",0,z.r*1.15);g.fillText("TIPPEN!",0,z.r*1.15);g.restore()}
      for(const k of kaefer)zeichneKaefer(k);
      for(const q of [...geschosse].sort((a,c)=>a.z-c.z)){const p=gPos(q);g.save();g.translate(p.x,p.y);g.rotate(Math.sin(q.dreh)*.3);
        g.fillStyle=q.z>.7?`rgba(255,90,79,${.25+.2*Math.sin(zeit/40)})`:"rgba(255,255,255,.12)";g.beginPath();g.arc(0,0,p.r*1.35,0,7);g.fill();
        g.strokeStyle="#1f2340";g.lineWidth=Math.max(3,p.r*.09);
        if(q.art==="gift"){g.fillStyle="#3ccf7a";g.beginPath();for(let j=0;j<10;j++){const a=j/10*7,rr=p.r*(j%2?.8:1);g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
          g.fillStyle="#1f2340";[-1,1].forEach(j=>{g.beginPath();g.arc(j*p.r*.3,-p.r*.1,p.r*.13,0,7);g.fill()})}
        else{g.fillStyle="#fff";g.beginPath();g.roundRect(-p.r,-p.r*.68,p.r*2,p.r*1.36,p.r*.15);g.fill();g.stroke();g.beginPath();g.moveTo(-p.r,-p.r*.68);g.lineTo(0,p.r*.1);g.lineTo(p.r,-p.r*.68);g.stroke();
          g.fillStyle="#ff5a4f";g.font=`900 ${Math.round(p.r*.7)}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("!",0,p.r*.32)}
        g.restore()}
      for(const q of schuesse){const x=q.x+(bx()-q.x)*q.l,y=q.y+(by()-q.y)*q.l-Math.sin(q.l*Math.PI)*60;g.fillStyle="#7af0ff";g.shadowColor="#7af0ff";g.shadowBlur=16;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.shadowBlur=0}
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*1.8);g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,f.g*f.l+1,0,7);g.fill()}g.globalAlpha=1;
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.gross?46:q.klein?22:32}px "Lilita One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=7;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.f||"#ffd23f";g.fillText(q.t,q.x,q.y)}
      g.globalAlpha=1;
      if(rotBlitz>0){g.fillStyle=`rgba(255,40,40,${rotBlitz*.5})`;g.fillRect(-50,-50,W+100,H+100)}
      g.restore()},
    vorbei:()=>koZeit>0&&zeit-koZeit>700,
    /* COM-Mitspieler (nur Lehrkraft-Test): Schaden mit Schwankung, je nach Stufe */
    com(w,dt,v){return v+dt*(9+comStufe()*1.8)*(.6+Math.random()*.8)},
  }};

/* --- 4) KREATUREN-DUELL: Runden-Kampf. Beide wählen gleichzeitig: 🔥 schlägt 🌿, 🌿 schlägt 💧, 💧 schlägt 🔥.
   🛡️ Schild blockt Elemente (nicht zweimal hintereinander), ⚡ Spezial kostet 2 Energie und trifft immer. --- */
const KR_ZUEGE=[{k:"feuer",ic:"🔥",f:"#ff7a3c",n:"Feuer"},{k:"wasser",ic:"💧",f:"#2f9bff",n:"Wasser"},{k:"pflanze",ic:"🌿",f:"#19b48f",n:"Pflanze"},{k:"schild",ic:"🛡️",f:"#9aa3b5",n:"Schild"},{k:"spezial",ic:"⚡",f:"#ffd23f",n:"Spezial"}];
const KR_SCHLAEGT={feuer:"pflanze",pflanze:"wasser",wasser:"feuer"};
function krRunde(a,b){   // Schaden [an a, an b]
  const el=x=>x in KR_SCHLAEGT;
  if(a==="spezial"&&b==="spezial")return[30,30];
  if(a==="spezial")return[el(b)?10:0,b==="schild"?15:35];
  if(b==="spezial"){const r=krRunde(b,a);return[r[1],r[0]]}
  if(a==="schild"||b==="schild")return[0,0];
  if(a===b)return[12,12];
  return KR_SCHLAEGT[a]===b?[0,25]:[25,0];
}
KAMPF_SPIELE.kreatur=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const HP={[ich]:100,[geg.slot]:100},EN={[ich]:1,[geg.slot]:1},LETZT={},ZUG={};let runde=0,phase="wahl",phaseBis=0,meinZug=null,fertig=false;
  const MAXR=8,WAHL=6000,ZEIG=3700,TREFF=1450;
  api.W[ich]=100;api.W[geg.slot]=100;
  api.feld.classList.add("kr");
  api.feld.innerHTML=`<div class="kr-arena">
      <div class="kr-seite geg"><div class="kr-info"><b>${esc(tierInfo(geg.tier).name)}</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div>
        <div class="kr-wesen"><div class="kr-blase"></div><div class="kf-port lebt" style="--lv:.7s">${kampfFigur(geg.tier)}</div><div class="kr-boden"></div></div></div>
      <div class="kr-mitte"><div class="kr-runde"></div><div class="kr-rad" title="Feuer schlägt Pflanze, Pflanze schlägt Wasser, Wasser schlägt Feuer"><span>🔥</span><i>›</i><span>🌿</span><i>›</i><span>💧</span><i>›</i><span>🔥</span></div></div>
      <div class="kr-seite ich"><div class="kr-wesen"><div class="kr-blase"></div><div class="kf-port lebt">${kampfFigur(meins.tier)}</div><div class="kr-boden"></div></div>
        <div class="kr-info"><b>DU</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div></div>
      <canvas class="kr-fx"></canvas><div class="bo-banner" hidden></div>
    </div>
    <div class="kr-wahl"><div class="kr-zeit"><i></i></div><div class="kr-knoepfe">${KR_ZUEGE.map((z,k)=>`<button class="kr-zug" data-z="${z.k}" style="--zf:${z.f}"><span>${z.ic}</span><b>${z.n}</b>${z.k==="spezial"?"<small>2 ⚡</small>":z.k==="schild"?"<small>blockt</small>":""}</button>`).join("")}</div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const seite=s=>s===ich?".kr-seite.ich":".kr-seite.geg";
  const malen=()=>{[ich,geg.slot].forEach(s=>{const e=$f(seite(s));e.querySelector(".kr-hp i").style.transform=`scaleX(${Math.max(0,HP[s])/100})`;
      e.querySelector(".kr-hp").classList.toggle("knapp",HP[s]<=30);
      e.querySelector(".kr-en").innerHTML=[0,1,2,3].map(k=>`<i class="${k<EN[s]?"an":""}">⚡</i>`).join("");});
    api.feld.querySelectorAll(".kr-zug").forEach(b=>{const z=b.dataset.z;
      b.disabled=phase!=="wahl"||meinZug!==null||(z==="spezial"&&EN[ich]<2)||(z==="schild"&&LETZT[ich]==="schild");
      b.classList.toggle("gewaehlt",meinZug===z)});
    $f(".kr-runde").textContent=`RUNDE ${Math.min(runde+1,MAXR)}`};
  const waehle=z=>{if(phase!=="wahl"||meinZug!==null)return;meinZug=z;(ZUG[runde]=ZUG[runde]||{})[ich]=z;api.sende({r:runde,m:KR_ZUEGE.findIndex(x=>x.k===z)});malen();
    $f(".kr-wahl").classList.add("warte")};
  api.feld.querySelectorAll(".kr-zug").forEach(b=>b.onclick=()=>waehle(b.dataset.z));
  /* Tasten 1–5 für Schnelle */
  const taste=e=>{const n=+e.key;if(n>=1&&n<=5){const b=api.feld.querySelectorAll(".kr-zug")[n-1];if(b&&!b.disabled)waehle(b.dataset.z)}};
  addEventListener("keydown",taste);
  const zufallElement=()=>["feuer","wasser","pflanze"][Math.floor(Math.random()*3)];
  /* COM: wählt nach Stufe klüger (kontert, was du oft nimmst) */
  const comWahl=()=>{const st=comStufe(),meine=Object.entries(ZUG).filter(([r])=>+r<runde).map(([,x])=>x[ich]).filter(x=>x in KR_SCHLAEGT);   // nur frühere Runden, nie die aktuelle
    if(EN[geg.slot]>=2&&Math.random()<.35+st*.06)return"spezial";
    if(LETZT[geg.slot]!=="schild"&&Math.random()<.12)return"schild";
    if(meine.length&&Math.random()<.08+st*.1){const oft=meine.sort((a,b)=>meine.filter(x=>x===b).length-meine.filter(x=>x===a).length)[0];return Object.keys(KR_SCHLAEGT).find(k=>KR_SCHLAEGT[k]===oft)||zufallElement()}
    return zufallElement()};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||!KR_ZUEGE[p.m])return;(ZUG[p.r]=ZUG[p.r]||{})[geg.slot]=KR_ZUEGE[p.m].k};
  /* Effekte auf eigener Leinwand: Feuerball, Welle, Blätter-Wirbel, Blitz, Schild-Blase */
  const cv=$f(".kr-fx"),g=cv.getContext("2d"),ar=$f(".kr-arena");let FW=0,FH=0;
  const fxGroesse=()=>{const b=ar.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);FW=b.width;FH=b.height;cv.width=FW*d;cv.height=FH*d;g.setTransform(d,0,0,d,0,0)};
  fxGroesse();addEventListener("resize",fxGroesse);
  const mitte=s=>{const e=$f(seite(s)+" .kr-wesen .kf-port").getBoundingClientRect(),b=ar.getBoundingClientRect();return{x:e.left+e.width/2-b.left,y:e.top+e.height/2-b.top,r:e.width/2}};
  let fx=[],teile=[],revealT=0,zug=null,beben=0;
  const banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.innerHTML=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const FARBE={feuer:["#ff7a3c","#ffd23f","#ff3b1f"],wasser:["#2f9bff","#9fd8ff","#fff"],pflanze:["#19b48f","#7ee2b8","#b8f06a"],spezial:["#ffd23f","#fff","#b9a8ff"],schild:["#9fd8ff","#fff"]};
  const spritz=(x,y,n,farben,kraft=500)=>{if(kampfRuhig())n=Math.min(n,4);for(let j=0;j<n;j++){const w=Math.random()*7,v=kraft*(.3+Math.random()*.7);teile.push({x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v,l:.5+Math.random()*.5,f:farben[j%farben.length],r:3+Math.random()*6})}};
  const krit=(s,runde)=>kampfZufall(api.seed+runde*31+s*7)()<.15;
  const zeige=()=>{const z=ZUG[runde],a=z[ich],b=z[geg.slot];phase="zeig";phaseBis=performance.now()+ZEIG;$f(".kr-wahl").classList.remove("warte");malen();
    let [sa,sb]=krRunde(a,b);const ka=sb>0&&krit(ich,runde),kb=sa>0&&krit(geg.slot,runde);if(ka)sb=Math.round(sb*1.5);if(kb)sa=Math.round(sa*1.5);
    revealT=performance.now();zug={a,b,sa,sb,ka,kb,klash:(a in KR_SCHLAEGT)&&(b in KR_SCHLAEGT),fertig:false};
    /* Sprechblasen: was wurde gewählt? */
    [[ich,a],[geg.slot,b]].forEach(([s,m])=>{const bl=$f(seite(s)+" .kr-blase"),x=KR_ZUEGE.find(q=>q.k===m);bl.innerHTML=`${x.ic} ${x.n}!`;bl.style.setProperty("--zf",x.f);bl.classList.remove("an");void bl.offsetWidth;bl.classList.add("an");
      const w=$f(seite(s)+" .kr-wesen");w.classList.remove("angriff");void w.offsetWidth;if(m!=="schild")w.classList.add("angriff")});
    $f(".kr-wahl").classList.add("zeigt");
    setTimeout(()=>{if(api.K.beendet)return;
      [[ich,sa,ka],[geg.slot,sb,kb]].forEach(([s,d,kr])=>{const e=$f(seite(s)+" .kr-wesen");
        if(d>0){HP[s]-=d;e.classList.remove("treffer");void e.offsetWidth;e.classList.add("treffer");
          e.insertAdjacentHTML("beforeend",`<div class="kr-zahl${kr?" krit":""}">−${d}</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1400)}
        else if((s===ich?b:a)!=="schild"&&(s===ich?a:b)==="schild"){e.insertAdjacentHTML("beforeend",`<div class="kr-zahl blockt">GEBLOCKT!</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1400)}});
      const txt=ka||kb?"KRITISCH!":a==="spezial"&&b==="spezial"?"DOPPEL-BLITZ!":sa===35||sb===35?"VOLLTREFFER!":sa===25||sb===25?"SEHR EFFEKTIV!":sa===12&&sb===12?"GLEICHSTAND!":(a==="schild"||b==="schild")?"GEBLOCKT!":"";
      if(txt)banner(txt,ka||kb||sa>=35||sb>=35?"krit":txt==="GEBLOCKT!"?"gut":"");
      beben=sa+sb>=25?.45:.25;
      [ich,geg.slot].forEach(s=>{const m=s===ich?a:b;if(m==="spezial")EN[s]-=2;LETZT[s]=m;EN[s]=Math.min(3,EN[s]+1);
        const w=$f(seite(s)+" .kr-wesen");w.classList.toggle("schwach",HP[s]>0&&HP[s]<=30);if(HP[s]<=0){w.classList.add("ko");setTimeout(()=>banner("K.O.!","ko"),500)}});
      api.W[ich]=Math.max(0,HP[ich]);api.W[geg.slot]=Math.max(0,HP[geg.slot]);malen()},TREFF)};
  /* Ein Bild der Effekte (t = ms seit Aufdecken) */
  const fxMalen=dt=>{g.clearRect(0,0,FW,FH);beben=Math.max(0,beben-dt);
    g.save();if(beben>0&&!kampfRuhig()){const v=beben*24;g.translate((Math.random()-.5)*v,(Math.random()-.5)*v);ar.style.transform=`translate(${(Math.random()-.5)*v*.5}px,${(Math.random()-.5)*v*.5}px)`}else ar.style.transform="";
    if(zug&&phase==="zeig"){const t=performance.now()-revealT,A=mitte(ich),Bp=mitte(geg.slot),M={x:(A.x+Bp.x)/2,y:(A.y+Bp.y)/2};
      const ziel=(s)=>s===ich?Bp:A;
      [[ich,zug.a,zug.sb],[geg.slot,zug.b,zug.sa]].forEach(([s,m,dGeg])=>{const von=s===ich?A:Bp,nach=ziel(s),C=FARBE[m];
        if(m==="schild"){if(t<TREFF+900){const p=Math.min(1,t/250),R=von.r*1.45*p+Math.sin(t/80)*4;g.save();g.globalAlpha=.85;g.strokeStyle="#9fd8ff";g.lineWidth=6;g.shadowColor="#9fd8ff";g.shadowBlur=24;
          g.beginPath();for(let j=0;j<6;j++){const w=j/6*7+t/600;g.lineTo(von.x+Math.cos(w)*R,von.y+Math.sin(w)*R)}g.closePath();g.stroke();g.globalAlpha=.18;g.fillStyle="#9fd8ff";g.fill();g.restore()}return}
        if(m==="spezial"){if(t>450&&t<TREFF){const p=(t-450)/(TREFF-450),R=10+p*30;g.save();g.fillStyle="#ffd23f";g.shadowColor="#ffd23f";g.shadowBlur=40;g.beginPath();g.arc(von.x,von.y-von.r*1.2,R,0,7);g.fill();g.restore();
            if(Math.random()<.6)spritz(von.x+(Math.random()-.5)*80,von.y-von.r*1.2+(Math.random()-.5)*80,1,C,-60)}
          if(t>=TREFF-150&&t<TREFF+350&&Math.floor(t/60)%2===0){g.save();g.strokeStyle="#fff";g.lineWidth=9;g.shadowColor="#ffd23f";g.shadowBlur=30;g.beginPath();let x=nach.x+(Math.random()-.5)*30,y=0;g.moveTo(x,y);
            while(y<nach.y){y+=FH*.08;x=nach.x+(Math.random()-.5)*70*(1-y/nach.y);g.lineTo(x,Math.min(y,nach.y))}g.stroke();g.strokeStyle="#ffd23f";g.lineWidth=4;g.stroke();g.restore();const gl=g.createRadialGradient(nach.x,nach.y,0,nach.x,nach.y,nach.r*3.5);gl.addColorStop(0,"rgba(255,246,192,.75)");gl.addColorStop(1,"rgba(255,246,192,0)");g.fillStyle=gl;g.beginPath();g.arc(nach.x,nach.y,nach.r*3.5,0,7);g.fill()}
          return}
        /* Elemente: fliegen los, stoßen ggf. in der Mitte zusammen */
        const start=450,klashT=950;if(t<start)return;
        const verliert=zug.klash&&(KR_SCHLAEGT[m]!==(s===ich?zug.b:zug.a));   // nicht gewonnen (verloren oder gleich)
        let x,y,sichtbar=true;
        if(zug.klash){if(t<klashT){const p=(t-start)/(klashT-start);x=von.x+(M.x-von.x)*p;y=von.y+(M.y-von.y)*p-Math.sin(p*Math.PI)*40}
          else if(!verliert&&t<TREFF){const p=(t-klashT)/(TREFF-klashT);x=M.x+(nach.x-M.x)*p;y=M.y+(nach.y-M.y)*p}else sichtbar=false;
          if(!zug.klashBum&&t>=klashT){zug.klashBum=true;spritz(M.x,M.y,30,[...FARBE[zug.a],...FARBE[zug.b]],700);beben=.25}}
        else{if(t<TREFF){const p=(t-start)/(TREFF-start);x=von.x+(nach.x-von.x)*p;y=von.y+(nach.y-von.y)*p-Math.sin(p*Math.PI)*70}else sichtbar=false}
        if(!sichtbar){if(!zug["bum"+s]&&dGeg>0&&t>=TREFF){zug["bum"+s]=true;spritz(nach.x,nach.y,28,C,750)}return}
        g.save();g.translate(x,y);
        if(m==="feuer"){spritz(x,y,2,C,120);const R=26+Math.sin(t/40)*3,gr=g.createRadialGradient(0,0,2,0,0,R*1.4);gr.addColorStop(0,"#fff6c0");gr.addColorStop(.4,"#ffd23f");gr.addColorStop(.75,"#ff7a3c");gr.addColorStop(1,"rgba(255,59,31,0)");
          g.fillStyle=gr;g.beginPath();g.arc(0,0,R*1.4,0,7);g.fill()}
        else if(m==="wasser"){const w=Math.atan2(nach.y-von.y,nach.x-von.x);g.rotate(w);g.strokeStyle="#2f9bff";g.lineWidth=14;g.lineCap="round";g.beginPath();g.arc(-20,0,38,-1.1,1.1);g.stroke();g.strokeStyle="#9fd8ff";g.lineWidth=6;g.beginPath();g.arc(-14,0,38,-1,1);g.stroke();
          if(Math.random()<.8)spritz(x,y,1,C,160)}
        else if(m==="pflanze"){for(let j=0;j<7;j++){const w=t/90+j/7*Math.PI*2,R=24+Math.sin(t/120+j)*6;g.save();g.translate(Math.cos(w)*R,Math.sin(w)*R);g.rotate(w*2);g.fillStyle=C[j%3];g.strokeStyle="#1f2340";g.lineWidth=2.5;
            g.beginPath();g.ellipse(0,0,12,6,0,0,7);g.fill();g.stroke();g.restore()}}
        g.restore()})}
    for(const q of teile){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy=q.vy*.92+200*dt;q.l-=dt}teile=teile.filter(q=>q.l>0);
    for(const q of teile){g.globalAlpha=Math.max(0,Math.min(1,q.l*2));g.fillStyle=q.f;g.beginPath();g.arc(q.x,q.y,q.r*q.l+1,0,7);g.fill()}g.globalAlpha=1;
    g.restore()};
  const neueRunde=()=>{runde++;meinZug=null;phase="wahl";phaseBis=performance.now()+WAHL;malen();$f(".kr-wahl").classList.remove("zeigt");
    api.feld.querySelectorAll(".kr-wesen").forEach(w=>w.classList.remove("angriff"));
    api.feld.classList.remove("neu");void api.feld.offsetWidth;api.feld.classList.add("neu")};
  phaseBis=performance.now()+WAHL;malen();
  let warteSeit=0;
  return{eigeneWerte:true,empfang,
    stopp(){removeEventListener("keydown",taste);removeEventListener("resize",fxGroesse)},
    com(w,dt,v){const z=ZUG[runde]=ZUG[runde]||{};if(phase==="wahl"&&!z[w.slot]&&performance.now()>phaseBis-WAHL+900+Math.random()*2500)z[w.slot]=comWahl();return api.W[w.slot]},
    tick(dt){const now=performance.now(),z=ZUG[runde]=ZUG[runde]||{};fxMalen(dt||.016);
      const bar=$f(".kr-zeit i");$f(".kr-wahl").classList.toggle("eilig",phase==="wahl"&&phaseBis-now<2000);
      $f(".kr-seite.geg").classList.toggle("bereit",phase==="wahl"&&!!z[geg.slot]);
      if(phase==="wahl"){bar.style.transform=`scaleX(${Math.max(0,(phaseBis-now)/WAHL)})`;
        if(now>=phaseBis&&meinZug===null)waehle(EN[ich]>=2&&Math.random()<.3?"spezial":zufallElement());   // nicht gewählt: Zufall
        if(z[ich]&&z[geg.slot]){warteSeit=0;zeige()}
        else if(z[ich]&&now>phaseBis+4000){z[geg.slot]=z[geg.slot]||"schild";}   // Gegner meldet sich nicht
      }else if(phase==="zeig"&&now>=phaseBis){if(HP[ich]<=0||HP[geg.slot]<=0||runde+1>=MAXR){fertig=true}else neueRunde()}},
    vorbei:()=>fertig,
  }};

/* --- 5) QUIZ-PARTY: beide bekommen dieselbe Frage zur selben Zeit. Richtig = Punkte, schneller = mehr Punkte. --- */
/*@@QUIZ@@*/const QUIZ_FRAGEN=[
  ["Womit klickst du auf dem Bildschirm?",["Maus","Drucker","Lautsprecher","Kamera"]],
  ["Welche Taste macht ein Leerzeichen?",["Leertaste","Enter","Shift","Esc"]],
  ["Womit schreibst du einen Großbuchstaben?",["Shift + Buchstabe","Enter + Buchstabe","Leertaste","Doppelklick"]],
  ["Wie öffnest du einen Ordner?",["Doppelklick","Rechtsklick","Leertaste","Bildschirm aus"]],
  ["Wo legst du Dateien ordentlich ab?",["in Ordnern","im Drucker","im Kabel","in der Maus"]],
  ["Welches Passwort ist am sichersten?",["Dr4che!Flug9","123456","passwort","hallo"]],
  ["Wem verrätst du dein Passwort?",["niemandem","dem besten Freund","allen im Chat","dem Fremden"]],
  ["Was ist ein Ausgabegerät?",["Bildschirm","Maus","Tastatur","Mikrofon"]],
  ["Was ist ein Eingabegerät?",["Tastatur","Lautsprecher","Drucker","Bildschirm"]],
  ["Welche Taste löscht nach links?",["Rücktaste ⌫","Entf","Enter","Tab"]],
  ["Was bedeutet „speichern“?",["sichern für später","löschen","drucken","ausschalten"]],
  ["Was gehört NICHT zum Computer?",["Fahrradklingel","Tastatur","Maus","Bildschirm"]],
  ["Wie viele Beine hat eine Spinne?",["8","6","10","4"]],
  ["Ein Fremder will online dein Foto. Was tust du?",["Erwachsenen fragen","sofort schicken","Adresse schicken","Passwort schicken"]],
  ["Was ist das Internet?",["ein weltweites Netz","ein Spiel","eine Maus","ein Drucker"]],
  ["Welche Finger liegen auf F und J?",["die Zeigefinger","die Daumen","die kleinen Finger","die Ringfinger"]],
  ["Welche Taste beendet einen Absatz?",["Enter","Shift","Strg","Alt"]],
  ["Was macht ein Rechtsklick meist?",["öffnet ein Menü","löscht alles","schaltet aus","druckt"]],
  ["Wie heißt der Pfeil auf dem Bildschirm?",["Mauszeiger","Mausfalle","Klickstab","Zeigestock"]],
  ["Woran erkennst du eine Fake-Nachricht oft?",["Druck und Eile","nette Grüße","richtiger Name","kein Link"]],
  ["Was ist ein Virus am Computer?",["ein schädliches Programm","ein Kabel","ein Bildschirm","ein Spiel"]],
  ["Welches Tier ist am schnellsten?",["Gepard","Schnecke","Elefant","Kuh"]],
  ["Wie viele Tage hat eine Woche?",["7","5","10","6"]],
  ["Was ist größer?",["1 Gigabyte","1 Megabyte","1 Kilobyte","1 Byte"]],
];/*@@QUIZENDE@@*/
KAMPF_SPIELE.quiz=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const N=6,FRAGE=7000,ZEIG=2200,FARBEN=["#ff5a4f","#2f9bff","#19b48f","#ffb020"],FORMEN=["▲","●","■","◆"];
  const pool=[...QUIZ_FRAGEN];const fragen=[];
  while(fragen.length<N&&pool.length){const q=pool.splice(Math.floor(r()*pool.length),1)[0];const o=q[1].map((t,k)=>({t,ok:k===0}));
    for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}fragen.push({f:q[0],o})}
  const ANT={};let nr=-1,phase="",phaseBis=0,fertig=false,t0=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("qz");
  api.feld.innerHTML=`<div class="qz-kopf"><span class="qz-nr"></span><div class="qz-zeit"><i></i></div></div>
    <div class="qz-frage"></div><div class="qz-antw"></div>
    <div class="qz-wer"><div class="qz-p ich"><div class="kf-port">${kampfFigur(meins.tier)}</div><span>?</span></div><div class="qz-p geg"><div class="kf-port">${kampfFigur(geg.tier)}</div><span>?</span></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const punkte=ms=>Math.round(100+100*Math.max(0,1-ms/FRAGE));
  const zeigFrage=()=>{nr++;phase="frage";t0=performance.now();phaseBis=t0+FRAGE;const q=fragen[nr];
    $f(".qz-nr").textContent=`FRAGE ${nr+1} / ${fragen.length}`;
    const fr=$f(".qz-frage");fr.textContent=q.f;fr.classList.remove("rein");void fr.offsetWidth;fr.classList.add("rein");
    $f(".qz-antw").innerHTML=q.o.map((o,k)=>`<button class="qz-a" style="--qf:${FARBEN[k]};--d:${k*.07}s" data-k="${k}"><i>${FORMEN[k]}</i><span>${esc(o.t)}</span></button>`).join("");
    api.feld.querySelectorAll(".qz-p>span").forEach(x=>{x.textContent="?";x.className=""});
    api.feld.querySelectorAll(".qz-a").forEach(b=>b.onclick=()=>antworte(+b.dataset.k))};
  const antworte=k=>{if(phase!=="frage")return;const a=ANT[nr]=ANT[nr]||{};if(a[ich]!=null)return;
    const ms=performance.now()-t0;a[ich]={k,ms};api.sende({r:nr,m:k,t:Math.round(ms)});
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;b.classList.toggle("mein",+b.dataset.k===k)});
    $f(".qz-p.ich>span").textContent="✓";$f(".qz-p.ich>span").className="drin"};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number")return;const a=ANT[p.r]=ANT[p.r]||{};if(a[geg.slot]==null){a[geg.slot]={k:p.m,ms:Math.max(0,+p.t||FRAGE)};
    if(p.r===nr){$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}};
  const aufloesen=()=>{phase="zeig";phaseBis=performance.now()+ZEIG;const q=fragen[nr],a=ANT[nr]=ANT[nr]||{};
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;const ok=q.o[+b.dataset.k].ok;b.classList.add(ok?"richtig":"falsch")});
    [[ich,".qz-p.ich"],[geg.slot,".qz-p.geg"]].forEach(([s,sel])=>{const x=a[s],sp=$f(sel+">span");
      if(x&&q.o[x.k].ok){const p=punkte(x.ms);api.W[s]+=p;sp.textContent="+"+p;sp.className="gut"}else{sp.textContent=x?"✗":"–";sp.className="schlecht"}
      if(x){const b=api.feld.querySelector(`.qz-a[data-k="${x.k}"]`);b?.insertAdjacentHTML("beforeend",`<b class="qz-mini">${kampfFigur(s===ich?meins.tier:geg.tier)}</b>`)}})};
  zeigFrage();
  return{eigeneWerte:true,empfang,
    stopp(){},
    com(w,dt,v){const a=ANT[nr]=ANT[nr]||{};if(phase==="frage"&&a[w.slot]==null){a._comT=a._comT||1500+Math.random()*(5200-comStufe()*500);
        if(performance.now()-t0>a._comT){const q=fragen[nr],ok=Math.random()<.5+comStufe()*.07,k=ok?q.o.findIndex(o=>o.ok):[0,1,2,3].filter(i=>!q.o[i].ok)[Math.floor(Math.random()*3)];
          a[w.slot]={k,ms:performance.now()-t0};$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}
      return api.W[w.slot]},
    tick(){const now=performance.now();
      if(phase==="frage"){$f(".qz-zeit i").style.transform=`scaleX(${Math.max(0,(phaseBis-now)/FRAGE)})`;
        const a=ANT[nr]||{};if(now>=phaseBis||(a[ich]&&a[geg.slot]))aufloesen()}
      else if(phase==="zeig"&&now>=phaseBis){if(nr+1>=fragen.length)fertig=true;else zeigFrage()}},
    vorbei:()=>fertig,
  }};

/* --- 6) RÄTSEL-RENNEN: Muster und Zahlenreihen. Wer zuerst 6 Rätsel löst, gewinnt. Falsch = 2 Sekunden Pause. --- */
function raetselBauen(r){const pick=a=>a[Math.floor(r()*a.length)],SYM=["🔴","🔵","🟡","🟢","🟣","🟠"],FORM=["⭐","🌙","☀️","⚡","💎","🍀"];
  const typ=Math.floor(r()*4);let reihe,loes,falsch;
  if(typ===0){const a=pick(SYM),b=pick(SYM.filter(x=>x!==a)),c=pick(SYM.filter(x=>x!==a&&x!==b)),m=r()<.5?[a,b]:[a,b,c];reihe=Array.from({length:6},(_,i)=>m[i%m.length]);loes=m[6%m.length];falsch=SYM.filter(x=>x!==loes)}
  else if(typ===1){const s=2+Math.floor(r()*8),d=pick([2,3,4,5,10]);reihe=[0,1,2,3].map(i=>s+i*d);loes=s+4*d;falsch=[loes+1,loes-d+1,loes+d,loes-1,loes+2].filter(x=>x!==loes)}
  else if(typ===2){const s=1+Math.floor(r()*3),f=pick([2,3]);reihe=[0,1,2,3].map(i=>s*f**i);loes=s*f**4;falsch=[loes+s,loes-f,reihe[3]*2+1,loes+f].filter(x=>x!==loes)}
  else{const a=pick(FORM),b=pick(FORM.filter(x=>x!==a));reihe=[a,b,b,a,b,b];loes=a;falsch=FORM.filter(x=>x!==a)}
  const opt=[loes,...[...new Set(falsch)].sort(()=>r()-.5).slice(0,3)];for(let i=opt.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opt[i],opt[j]]=[opt[j],opt[i]]}
  return{reihe,loes,opt}}
KAMPF_SPIELE.raetsel=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const ZIEL=6,R=Array.from({length:ZIEL+2},()=>raetselBauen(r));let n=0,sperreBis=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("sp","rr");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div><div class="sp-ziel"></div></div>
    <div class="rr-karte"><div class="rr-reihe"></div><div class="rr-opt"></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const malen=()=>{const q=R[n];if(!q)return;
    $f(".rr-reihe").innerHTML=q.reihe.map((x,i)=>`<span style="--d:${i*.05}s">${x}</span>`).join("")+`<span class="rr-frage">?</span>`;
    $f(".rr-opt").innerHTML=q.opt.map(x=>`<button class="rr-o">${x}</button>`).join("");
    api.feld.querySelectorAll(".rr-o").forEach(b=>b.onclick=()=>{if(performance.now()<sperreBis)return;
      if(String(q.opt[[...b.parentNode.children].indexOf(b)])===String(q.loes)){b.classList.add("richtig");n++;api.wert(n*10);
        const k=$f(".rr-karte");k.classList.remove("weiter");void k.offsetWidth;k.classList.add("weiter");setTimeout(malen,250)}
      else{b.classList.add("falsch");sperreBis=performance.now()+2000;const k=$f(".rr-karte");k.classList.add("gesperrt");setTimeout(()=>k.classList.remove("gesperrt"),2000)}})};
  malen();
  const figIch=$f(".sp-spur.ich .sp-figur"),figGeg=$f(".sp-spur.geg .sp-figur");
  return{
    stopp(){},
    com(w,dt,v){w._t=(w._t||0)+dt;const proR=9-comStufe()*.8;if(w._t>proR*(.7+Math.random()*.6)){w._t=0;return Math.min(ZIEL*10,v+10)}return v},
    tick(){figIch.style.transform=`translateX(calc(${Math.min(1,api.W[ich]/(ZIEL*10))} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${Math.min(1,api.W[geg.slot]/(ZIEL*10))} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[ich]>=ZIEL*10||api.W[geg.slot]>=ZIEL*10,
  }};

/* --- 7) BLITZ-DUELL: Showdown. Auf „JETZT!“ tippen – wer schneller ist, holt die Runde. Zu früh = Runde weg. 5 Runden. --- */
KAMPF_SPIELE.reaktion=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const RUNDEN=5,LANG=5600,r=kampfZufall(api.seed);
  /* Gemeinsamer Plan: wann kommt das Signal, gibt es vorher eine Finte? */
  const plan=Array.from({length:RUNDEN},()=>({sig:1700+r()*2600,finte:r()<.45?.35+r()*.4:0,farbe:["#ffd23f","#7ee2b8","#ff7ac8","#2f9bff"][Math.floor(r()*4)]}));
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  api.feld.classList.add("rx");
  api.feld.innerHTML=`<div class="rx-buehne">
      <div class="rx-fig ich"><div class="kf-port lebt">${kampfFigur(meins.tier)}</div><b>DU</b><span class="rx-zeit"></span></div>
      <div class="rx-mitte"><div class="rx-runde"></div><div class="rx-sig">BEREIT …</div><div class="rx-punkte"></div></div>
      <div class="rx-fig geg"><div class="kf-port lebt" style="--lv:.5s">${kampfFigur(geg.tier)}</div><b>${esc(tierInfo(geg.tier).name)}</b><span class="rx-zeit"></span></div>
    </div><div class="rx-hilfe">Erst bei <b>JETZT!</b> tippen oder Leertaste drücken. Nicht bei der Finte!</div>`;
  const $f=q=>api.feld.querySelector(q),sig=$f(".rx-sig");
  const t0=performance.now();let runde=-1,zustand="warte",sigZeit=0,meins_=null,erg={},fertig=false,auswert=false;
  const punkte=()=>{$f(".rx-punkte").innerHTML=Array.from({length:RUNDEN},(_,k)=>{const e=erg[k];return`<i class="${!e?"":e.s===ich?"ich":e.s===geg.slot?"geg":"leer"}"></i>`}).join("")};
  const setzeSig=(t,kl)=>{sig.textContent=t;sig.className="rx-sig "+kl;void sig.offsetWidth;sig.classList.add("pop")};
  const drueck=()=>{if(fertig||runde<0||meins_!==null)return;const now=performance.now();
    if(zustand==="jetzt"){meins_=Math.round(now-sigZeit);if(!api.istCom(ich))api.K.blitz=api.K.blitz?Math.min(api.K.blitz,meins_):meins_}else if(zustand==="warte"||zustand==="finte"){meins_=-1}else return;
    (erg["m"+runde]=erg["m"+runde]||{})[ich]=meins_;api.sende({r:runde,m:meins_});
    $f(".rx-fig.ich .rx-zeit").textContent=meins_<0?"ZU FRÜH!":`${(meins_/1000).toFixed(3).replace(".",",")} s`;$f(".rx-fig.ich").classList.add(meins_<0?"foul":"drueckt")};
  api.feld.addEventListener("pointerdown",drueck);
  const taste=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();drueck()}};addEventListener("keydown",taste);
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number")return;(erg["m"+p.r]=erg["m"+p.r]||{})[geg.slot]=p.m;
    if(p.r===runde){$f(".rx-fig.geg .rx-zeit").textContent=p.m<0?"ZU FRÜH!":"✓";if(p.m<0)$f(".rx-fig.geg").classList.add("foul")}};
  const comZeit=()=>{const st=comStufe(),pl=plan[runde];if(pl.finte&&Math.random()<.14-st*.015)return-1;return Math.round(250+(6-st)*45+Math.random()*120)};
  const auswerten=()=>{const m=erg["m"+runde]||{},a=m[ich]??9999,b=m[geg.slot]??9999;
    const ok=x=>x>=0&&x<9999;let s=null;
    if(ok(a)&&(!ok(b)||a<b))s=ich;else if(ok(b)&&(!ok(a)||b<a))s=geg.slot;
    erg[runde]={s};if(s!=null){W[s]++;const f=$f(s===ich?".rx-fig.ich":".rx-fig.geg");f.classList.add("sieg");setzeSig(s===ich?"DU!":kampfName(geg.tier)+"!",s===ich?"gewinn":"verlust")}
    else setzeSig("KEINER!","leer");
    $f(".rx-fig.geg .rx-zeit").textContent=b<0?"ZU FRÜH!":b>=9999?"—":`${(b/1000).toFixed(3).replace(".",",")} s`;
    punkte()};
  punkte();
  return{eigeneWerte:true,empfang,
    stopp(){removeEventListener("keydown",taste)},
    com(w,dt,v){if(runde>=0&&zustand!=="pause"){const m=erg["m"+runde]=erg["m"+runde]||{};if(m[w.slot]==null){if(!m._c)m._c=comZeit();
        if(m._c<0&&(zustand==="finte"))m[w.slot]=-1;else if(m._c>0&&zustand==="jetzt"&&performance.now()-sigZeit>=m._c)m[w.slot]=m._c}}return W[w.slot]},
    tick(){const t=performance.now()-t0,nr=Math.floor(t/LANG);if(fertig)return;
      if(nr>=RUNDEN){fertig=true;return}
      if(nr!==runde){runde=nr;meins_=null;auswert=false;zustand="warte";setzeSig("BEREIT …","warte");$f(".rx-runde").textContent=`RUNDE ${runde+1} / ${RUNDEN}`;
        api.feld.querySelectorAll(".rx-fig").forEach(f=>{f.classList.remove("foul","drueckt","sieg");f.querySelector(".rx-zeit").textContent=""});api.feld.classList.remove("blitz")}
      const tr=t-runde*LANG,pl=plan[runde];
      if(zustand==="warte"&&pl.finte&&tr>=pl.sig*pl.finte&&tr<pl.sig*pl.finte+500){zustand="finte";setzeSig(["JE…","JETZ…","J-JA?","WAR…"][runde%4],"finte")}
      else if(zustand==="finte"&&tr>=pl.sig*pl.finte+500){zustand="warte";setzeSig("…","warte")}
      if((zustand==="warte"||zustand==="finte")&&tr>=pl.sig){zustand="jetzt";sigZeit=performance.now();setzeSig("JETZT!","jetzt");sig.style.setProperty("--rf",pl.farbe);api.feld.classList.add("blitz")}
      if(!auswert&&zustand==="jetzt"&&(tr>=pl.sig+1500||(erg["m"+runde]&&erg["m"+runde][ich]!=null&&erg["m"+runde][geg.slot]!=null))){auswert=true;zustand="pause";auswerten()}
      if(!auswert&&zustand!=="jetzt"&&erg["m"+runde]&&erg["m"+runde][ich]===-1&&erg["m"+runde][geg.slot]===-1){auswert=true;zustand="pause";auswerten()}},
    vorbei:()=>fertig,
  }};

/* --- 8) HÜPF-LAUF: Läufer mit Sprüngen (Doppelsprung). Strecke für beide gleich, der Gegner läuft als Geist mit. --- */
KAMPF_SPIELE.lauf=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const r=kampfZufall(api.seed);
  api.feld.classList.add("lf");
  api.feld.innerHTML=`<canvas class="kl-cv"></canvas><div class="lf-fig geist"><span class="lf-lbl">vorne</span><div class="kf-port">${kampfFigur(geg.tier)}</div></div><div class="lf-fig ich"><div class="kf-port">${kampfFigur(meins.tier)}</div></div><div class="bo-banner" hidden></div><div class="kl-tipp">${matchMedia("(pointer:coarse)").matches?"Tippen":"Leertaste oder Klick"} = springen, zweimal = Doppelsprung!</div>`;
  const cv=api.feld.querySelector("canvas"),g=cv.getContext("2d");let W=0,H=0;
  const groesse=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  groesse();addEventListener("resize",groesse);
  const banEl=api.feld.querySelector(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1300)};
  /* Strecke in Welt-Einheiten (1 = Bodenhöhe-Abstand). Hindernisse: bug (springen), hoch (Doppelsprung), luecke; Münzen </> in der Luft */
  const strecke=[];let x=14;
  while(x<900){const z=r(),art=z<.5?"bug":z<.72?"hoch":z<.86?"luecke":"block";strecke.push({x,art,b:art==="luecke"?2.2+r()*1.2:art==="hoch"?1:1.1});
    if(r()<.7){const n=3+Math.floor(r()*3),h=1.6+r()*2.4;for(let k=0;k<n;k++)strecke.push({x:x+(k-n/2)*1.1+.5,art:"muenze",h:h+Math.sin(k/(n-1||1)*Math.PI)*1.1})}
    x+=7+r()*7-Math.min(3,x/250)}
  const ICH={y:0,vy:0,sprung:0,stolper:0,dist:0,muenzen:0,tempo:8};
  let zeit=0,funken=[],texte=[],genommen=new Set(),getroffen=new Set(),kam=0;
  const elIch=api.feld.querySelector(".lf-fig.ich"),elG=api.feld.querySelector(".lf-fig.geist");
  const setz=(el,x,y,R,dreh=0)=>{el.style.setProperty("--g",R*2+"px");el.style.transform=`translate(${x-R}px,${y-R}px) rotate(${dreh}rad)`};
  const springe=()=>{if(ICH.stolper>0)return;if(ICH.y<=0.001){ICH.vy=13;ICH.sprung=1;boom(px(),boden(),6,["#fff"])}else if(ICH.sprung===1){ICH.vy=11.5;ICH.sprung=2;boom(px(),boden()-ICH.y*E(),8,["#7af0ff","#fff"])}};
  api.feld.addEventListener("pointerdown",springe);
  const taste=e=>{if(e.key===" "||e.key==="ArrowUp"||e.key==="w"){e.preventDefault();springe()}};addEventListener("keydown",taste);
  const E=()=>Math.min(H/9,W/16);                 // Pixel pro Welt-Einheit
  const boden=()=>H*.78,px=()=>W*.24;
  const boom=(x,y,n,f,k=300)=>{if(kampfRuhig())n=Math.min(n,3);for(let j=0;j<n;j++){const w=Math.random()*7,v=k*(.3+Math.random()*.7);funken.push({x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v-100,l:.5+Math.random()*.4,f:f[j%f.length],r:3+Math.random()*4})}};
  const wert=()=>Math.round(ICH.dist+ICH.muenzen*3);
  return{eigeneWerte:false,
    stopp(){removeEventListener("resize",groesse);removeEventListener("keydown",taste)},
    tick(dt){zeit+=dt*1000;const e=E(),B=boden();
      ICH.tempo=Math.min(15,8+zeit/1000*.16)*(ICH.stolper>0?.35:1);ICH.stolper=Math.max(0,ICH.stolper-dt);
      ICH.dist+=ICH.tempo*dt;ICH.vy-=34*dt;ICH.y+=ICH.vy*dt;
      /* Boden / Lücken */
      const unterLuecke=strecke.some(o=>o.art==="luecke"&&ICH.dist>o.x+.3&&ICH.dist<o.x+o.b-.3);
      if(ICH.y<=0&&!unterLuecke){ICH.y=0;ICH.vy=0;ICH.sprung=0}
      if(ICH.y<-1.2){ICH.y=3;ICH.vy=0;ICH.stolper=1.1;banner("PLUMPS!","warn");ICH.sprung=1}
      for(let k=0;k<strecke.length;k++){const o=strecke[k];if(o.x<ICH.dist-3)continue;if(o.x>ICH.dist+2)break;
        if(o.art==="muenze"){if(!genommen.has(k)&&Math.abs(o.x-ICH.dist)<.7&&Math.abs(o.h-(ICH.y+.6))<.9){genommen.add(k);ICH.muenzen++;boom(px(),B-(ICH.y+.6)*e,6,["#ffd23f","#fff"]);texte.push({x:px(),y:B-(ICH.y+1.4)*e,t:"+3",l:.8})}}
        else if(o.art!=="luecke"&&!getroffen.has(k)){const hoeh=o.art==="hoch"?2.6:o.art==="block"?1.2:.9;if(Math.abs(o.x-ICH.dist)<.65&&ICH.y<hoeh){getroffen.add(k);ICH.stolper=.9;
          boom(px(),B-ICH.y*e-e*.5,14,["#ff5a4f","#ffd23f","#fff"],420);banner(o.art==="bug"?"BUG! AUA!":"BUMM!","warn")}}}
      api.wert(wert());
      if(Math.floor(ICH.dist/100)>kam){kam=Math.floor(ICH.dist/100);banner(`${kam*100} m!`,"gut")}
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=600*dt;f.l-=dt}funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=50*dt;q.l-=dt}texte=texte.filter(q=>q.l>0);
      /* Zeichnen: Himmel, Parallax-Stadt aus Code-Blöcken, Boden */
      g.clearRect(0,0,W,H);
      const off=ICH.dist*e;
      [[.15,"rgba(255,255,255,.06)",.35,2.6],[.35,"rgba(31,35,64,.35)",.55,1.6]].forEach(([fak,f,hh,brt])=>{g.fillStyle=f;for(let k=-1;k<14;k++){const bx=((k*W/8-off*fak)%(W*1.75)+W*1.75)%(W*1.75)-W*.25,h=H*hh*(.4+((k*37)%10)/14);g.fillRect(bx,B-h,W/8*brt/2,h)}});
      const Bx=w=>px()+(w-ICH.dist)*e;
      g.fillStyle="#2b1d6e";g.fillRect(0,B,W,H-B);g.fillStyle="#7a5af5";g.fillRect(0,B,W,8);
      g.fillStyle="rgba(255,255,255,.12)";for(let k=0;k<30;k++){const sx=((k*e*2-off)%(W+e*2)+W+e*2)%(W+e*2)-e;g.fillRect(sx,B+22,e*.9,6)}
      for(let k=0;k<strecke.length;k++){const o=strecke[k],sx=Bx(o.x);if(sx<-e*4)continue;if(sx>W+e*4)break;
        if(o.art==="luecke"){g.fillStyle="#140c3a";g.fillRect(sx,B,o.b*e,H-B);g.fillStyle="#ff5a4f";g.fillRect(sx,B,o.b*e,4)}
        else if(o.art==="muenze"){if(genommen.has(k))continue;const y=B-o.h*e,ss=Math.abs(Math.cos(zeit/200+k));g.save();g.translate(sx,y);g.scale(.3+.7*ss,1);g.fillStyle="#ffd23f";g.strokeStyle="#1f2340";g.lineWidth=3;g.beginPath();g.arc(0,0,e*.36,0,7);g.fill();g.stroke();
          g.fillStyle="#1f2340";g.font=`700 ${Math.round(e*.32)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.textBaseline="middle";g.fillText("</>",0,1);g.restore()}
        else if(o.art==="bug"){const y=B-e*.45;g.save();g.translate(sx,y);g.fillStyle=getroffen.has(k)?"#8a8fa8":"#ff5a4f";g.strokeStyle="#1f2340";g.lineWidth=3;
          for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(j*e*.2,0);g.lineTo(j*e*.35,e*.45+Math.sin(zeit/60+j)*3);g.stroke()}
          g.beginPath();g.ellipse(0,0,e*.45,e*.38,0,0,7);g.fill();g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(-e*.18,-e*.08,e*.12,0,7);g.fill();g.fillStyle="#1f2340";g.beginPath();g.arc(-e*.2,-e*.06,e*.06,0,7);g.fill();g.restore()}
        else{const hh=o.art==="hoch"?2.5:1.1;g.fillStyle=o.art==="hoch"?"#35b6d6":"#ffb020";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();g.roundRect(sx-e*.45,B-hh*e,e*.9,hh*e,6);g.fill();g.stroke();
          g.fillStyle="rgba(31,35,64,.7)";g.font=`700 ${Math.round(e*.3)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.fillText(o.art==="hoch"?"{ }":"[ ]",sx,B-hh*e/2+e*.1)}}
      /* Geist des Gegners: Abstand aus Punkten */
      const gd=(api.W[geg.slot]||0)-wert(),gx=Math.max(e*.6,Math.min(W-e*.6,px()+gd*e*.5)),gy=B-e*.6-Math.abs(Math.sin(zeit/180))*e*.25;
      setz(elG,gx,gy,e*.55);elG.querySelector(".lf-lbl").textContent=gd>0?"vorne":"hinten";
      /* ich */
      const iy=B-ICH.y*e-e*.6,lauf=ICH.y<=0?Math.sin(zeit/60)*.12:0;
      g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(px(),B+4,e*.5*(1/(1+ICH.y*.3)),e*.12,0,0,7);g.fill();
      g.strokeStyle="#1f2340";g.lineWidth=5;g.lineCap="round";if(ICH.y<=0)[-1,1].forEach(j=>{g.beginPath();g.moveTo(px()+j*e*.15,iy+e*.45);g.lineTo(px()+j*e*.15+Math.sin(zeit/60*(j))*e*.2,B);g.stroke()});
      elIch.classList.toggle("blink",ICH.stolper>0&&Math.floor(zeit/90)%2===1);
      setz(elIch,px(),iy,e*.62,ICH.sprung===2?zeit/90:lauf);
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}g.globalAlpha=1;
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font='28px "Lilita One",sans-serif';g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle="#ffd23f";g.fillText(q.t,q.x,q.y)}g.globalAlpha=1;
      g.fillStyle="#fff";g.font=`${Math.round(e*.5)}px "Lilita One",sans-serif`;g.textAlign="left";g.lineWidth=6;g.strokeStyle="#1f2340";const tx=`${Math.round(ICH.dist)} m   </> ×${ICH.muenzen}`;g.strokeText(tx,16,e*.8);g.fillText(tx,16,e*.8)},
    /* COM (nur Lehrkraft-Test) */
    com(w,dt,v){const st=comStufe();w._d=(w._d||0)+Math.min(15,8+(w._z=(w._z||0)+dt)*.16)*dt*(.72+st*.05)*(Math.random()<.004?0:1);w._m=(w._m||0)+(Math.random()<dt*(.4+st*.08)?1:0);return Math.round(w._d+w._m*3)},
  }};

/* ============ 07.12.2026: Mini-Schach, Vierer-Blitz, Prompt-Duell, Spielhalle (Schach, Vier gewinnt), Abzeichen ============ */

/* ---- Eigene Symbole statt Emojis ---- */
const KS=(inhalt,px=40)=>`<svg class="kic" viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true"><g stroke="#1f2340" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${inhalt}</g></svg>`;
const KAMPF_IC={
  sprint:'<rect x="4" y="13" width="40" height="24" rx="5" fill="#fff"/><path d="M10 20h4M17 20h4M24 20h4M31 20h7M10 27h4M17 27h14M34 27h4"/><path d="M14 32h20" stroke="#7a5af5"/>',
  klinge:'<path d="M24 4l10 13-10 13-10-13z" fill="#7ee2b8"/><path d="M24 4v26M14 17h20" stroke-width="1.4"/><path d="M5 41L42 29" stroke="#fff" stroke-width="5"/><path d="M5 41L42 29" stroke-width="1.6"/>',
  kreatur:'<path d="M24 5c9 8 15 14 15 23a15 15 0 0 1-30 0c0-6 4-10 6-12 0 5 3 7 5 7-2-6 0-12 4-18z" fill="#ff7a3c"/><path d="M24 26c4 3 7 6 7 10a7 7 0 0 1-14 0c0-4 3-7 7-10z" fill="#ffd23f"/>',
  quiz:'<path d="M8 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-9 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#fff"/><path d="M19.5 16.5a4.5 4.5 0 1 1 6.5 4c-1.6.9-2 1.7-2 3.3" fill="none" stroke-width="3"/><circle cx="24" cy="28.5" r="1.4" fill="#1f2340"/>',
  raetsel:'<path d="M7 7h12a5 5 0 1 1 10 0h12v12a5 5 0 1 0 0 10v12H29a5 5 0 1 0-10 0H7V29a5 5 0 1 1 0-10z" fill="#b9a8ff"/>',
  reaktion:'<path d="M28 3L9 27h13l-4 18 21-26H26z" fill="#ffd23f"/>',
  lauf:'<path d="M5 41h38" stroke-width="3"/><path d="M9 36c7-18 23-18 30 0" fill="none" stroke-dasharray="3 5"/><circle cx="24" cy="15" r="7" fill="#7af0ff"/><path d="M21 14l2 2 4-4" fill="none" stroke-width="2"/>',
  boss:'<path d="M9 22a15 15 0 0 1 30 0v9l-4 5-5-3-6 5-6-5-5 3-4-5z" fill="#8a5bd6"/><path d="M13 12L8 4l9 5M35 12l5-8-9 5" fill="#ffc531"/><circle cx="18" cy="22" r="4.5" fill="#fff"/><circle cx="30" cy="22" r="4.5" fill="#fff"/><circle cx="18" cy="23" r="1.8" fill="#1f2340"/><circle cx="30" cy="23" r="1.8" fill="#1f2340"/>',
  minischach:'<rect x="5" y="5" width="38" height="38" rx="6" fill="#f3eaff"/><path d="M5 18h38M5 30h38M18 5v38M30 5v38" stroke-width="1.4" stroke="#b8a6f0"/><path d="M18 5h12v13H18zM5 18h13v12H5zM30 18h13v12H30zM18 30h12v13H18z" fill="#b8a6f0" stroke="none"/><rect x="5" y="5" width="38" height="38" rx="6" fill="none"/><circle cx="24" cy="17" r="5" fill="#fff"/><path d="M17 36c0-6 3-10 7-11 4 1 7 5 7 11z" fill="#fff"/>',
  vierer:'<rect x="4" y="8" width="40" height="32" rx="6" fill="#2f9bff"/><circle cx="12" cy="31" r="4" fill="#ffd23f"/><circle cx="20" cy="31" r="4" fill="#ffd23f"/><circle cx="28" cy="31" r="4" fill="#ffd23f"/><circle cx="36" cy="31" r="4" fill="#ffd23f"/><circle cx="20" cy="18" r="4" fill="#ff5a4f"/><circle cx="28" cy="18" r="4" fill="#ff5a4f"/><circle cx="36" cy="18" r="4" fill="#fff" stroke-width="1.6"/><circle cx="12" cy="18" r="4" fill="#fff" stroke-width="1.6"/>',
  prompt:'<path d="M6 8h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-8 7v-7H6a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#fff"/><rect x="8" y="14" width="9" height="5" rx="2" fill="#ffd23f" stroke-width="1.6"/><rect x="19" y="14" width="13" height="5" rx="2" fill="#7ee2b8" stroke-width="1.6"/><rect x="8" y="21" width="15" height="5" rx="2" fill="#b9a8ff" stroke-width="1.6"/><path d="M39 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd23f"/>',
  schach:'<path d="M21.5 3h5v5h5v5h-5v4h-5v-4h-5V8h5z" fill="#ffd23f"/><path d="M12 38l-3-14c4-5 10-7 15-7s11 2 15 7l-3 14z" fill="#fff"/><rect x="9" y="38" width="30" height="6" rx="2" fill="#fff"/>',
  vier:'<rect x="4" y="5" width="40" height="38" rx="6" fill="#2f9bff"/><g stroke-width="1.6"><circle cx="12" cy="13" r="3.6" fill="#fff"/><circle cx="20" cy="13" r="3.6" fill="#fff"/><circle cx="28" cy="13" r="3.6" fill="#fff"/><circle cx="36" cy="13" r="3.6" fill="#ff5a4f"/><circle cx="12" cy="21" r="3.6" fill="#fff"/><circle cx="20" cy="21" r="3.6" fill="#fff"/><circle cx="28" cy="21" r="3.6" fill="#ff5a4f"/><circle cx="36" cy="21" r="3.6" fill="#ffd23f"/><circle cx="12" cy="29" r="3.6" fill="#fff"/><circle cx="20" cy="29" r="3.6" fill="#ff5a4f"/><circle cx="28" cy="29" r="3.6" fill="#ffd23f"/><circle cx="36" cy="29" r="3.6" fill="#ffd23f"/><circle cx="12" cy="37" r="3.6" fill="#ff5a4f"/><circle cx="20" cy="37" r="3.6" fill="#ffd23f"/><circle cx="28" cy="37" r="3.6" fill="#ff5a4f"/><circle cx="36" cy="37" r="3.6" fill="#ffd23f"/></g>',
  zufall:'<rect x="7" y="7" width="34" height="34" rx="8" fill="#fff"/><circle cx="16" cy="16" r="3" fill="#1f2340"/><circle cx="32" cy="16" r="3" fill="#1f2340"/><circle cx="24" cy="24" r="3" fill="#1f2340"/><circle cx="16" cy="32" r="3" fill="#1f2340"/><circle cx="32" cy="32" r="3" fill="#1f2340"/>',
  abz:'<path d="M15 3h7l2 9-6 3zM33 3h-7l-2 9 6 3z" fill="#ff5a4f"/><circle cx="24" cy="29" r="15" fill="#ffd23f"/><circle cx="24" cy="29" r="10" fill="#ffe680" stroke-width="1.6"/><path d="M24 22l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#fff" stroke-width="1.6"/>',
  halle:'<path d="M6 20L24 6l18 14v22H6z" fill="#b9a8ff"/><rect x="17" y="27" width="14" height="15" rx="2" fill="#fff"/><circle cx="24" cy="18" r="4" fill="#ffd23f"/>',
  krone:'<path d="M6 36L3 13l11 9 10-15 10 15 11-9-3 23z" fill="#ffd23f"/><rect x="6" y="36" width="36" height="6" rx="2" fill="#ffb020"/><circle cx="24" cy="26" r="3.5" fill="#ff5a4f" stroke-width="1.8"/>',
};
const kampfIc=(a,px=40)=>KS(KAMPF_IC[a]||KAMPF_IC.boss,px);
const kampfKurz=()=>Object.keys(KAMPF_ARTEN).filter(a=>a!=="boss"&&!KAMPF_ARTEN[a].halle);
const kampfHalle=()=>Object.keys(KAMPF_ARTEN).filter(a=>KAMPF_ARTEN[a].halle);
const kampfNm=t=>t.charAt(0)+t.slice(1).toLowerCase().replace(/([- ])(.)/g,(m,z,c)=>z+c.toUpperCase());
/* Läuft gerade eine Stunde dieser Klasse? Die Spielhalle (lange Spiele) öffnet erst danach. */
function kampfInStunde(){if(VS||!sitzung||typeof STUNDENPLAN==="undefined")return false;const b=berlin();
  return STUNDENPLAN.some(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)&&b.min<hm(x.von)+x.min)}

/* ---- Gemeinsamer Zug-Takt für Brettspiele ----
   Züge laufen über den Kampf-Kanal: {r: Zugnummer, m: Zugcode}. Wer am Zug ist, schickt den Zug und wiederholt ihn,
   bis der Gegner weiterzieht (falls eine Nachricht verloren geht). Läuft die Zugzeit ab, ziehen BEIDE Geräte denselben
   Zufallszug (aus dem Seed) – so bleibt das Brett überall gleich, auch wenn jemand nicht reagiert. */
function brettTakt(api,o){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich);
  const T={n:0,seit:performance.now(),post:{},letzt:null,wdh:0,zu:false};
  T.amZug=()=>o.amZug(T.n);
  T.meinZug=()=>!T.zu&&T.amZug()===ich;
  T.ausfuehren=(code,vonMir)=>{if(T.zu)return;const n=T.n,wer=T.amZug();
    if(vonMir){T.letzt={r:n,m:code};T.wdh=performance.now();api.sende({r:n,m:code})}
    T.n++;T.seit=performance.now();o.anwenden(code,wer,n)};
  T.empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||typeof p.r!=="number")return;if(p.r<T.n)return;T.post[p.r]=p.m};
  T.tick=()=>{if(T.zu)return;const now=performance.now(),wer=T.amZug(),zeit=o.zugZeit(wer);
    if(wer!==ich&&T.post[T.n]!=null){const m=T.post[T.n];delete T.post[T.n];if(o.erlaubt(m))T.ausfuehren(m,false)}
    if(T.zu)return;
    if(T.letzt&&now-T.wdh>900&&T.amZug()!==ich){T.wdh=now;api.sende(T.letzt)}
    if(zeit!=null){const ueber=now-T.seit-zeit;
      if(wer===ich&&ueber>=0)T.ausfuehren(o.notZug(T.n),true);
      else if(wer!==ich&&ueber>=12000)T.ausfuehren(o.notZug(T.n),false)}};   // 09.12.: 3,5 s war im Schul-WLAN zu knapp → Bretter liefen auseinander
  T.com=(w)=>{if(T.zu||T.amZug()!==w.slot||!api.istCom(w.slot))return;
    if(!T.comBis)T.comBis=performance.now()+(o.comDenk?.()??(900+Math.random()*1600));
    if(performance.now()>=T.comBis){T.comBis=0;T.ausfuehren(o.comZug(),false)}};
  return T}
const brettRest=(ms)=>{const s=Math.max(0,Math.ceil(ms/1000));return s>=60?`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`:String(s)};

/* ---- Schach-Regeln (5×5 Mini oder 8×8) ----
   Figuren: B Bauer, S Springer, L Läufer, T Turm, D Dame, K König. Farben w/s. Feld = y*N+x, y=0 ist die weiße Grundreihe. Zug = von*100+nach. */
const SCH_WERT={B:1,S:3,L:3,T:5,D:9,K:0};
function schachNeu(gross){const N=gross?8:5,b=Array(N*N).fill(null),reihe=gross?"TSLDKLST":"TSKLT";
  for(let x=0;x<N;x++){b[x]="w"+reihe[x];b[N+x]="wB";b[(N-2)*N+x]="sB";b[(N-1)*N+x]="s"+reihe[x]}
  return{N,b,am:"w",ro:gross?{wK:1,wD:1,sK:1,sD:1}:{},ep:-1,gross}}
function schachPseudo(st,f,nurAngriff){const{N,b}=st,z=[],g=f==="w"?"s":"w",dir=f==="w"?1:-1,auf=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
  for(let i=0;i<N*N;i++){const p=b[i];if(!p||p[0]!==f)continue;const x=i%N,y=(i-x)/N,t=p[1],add=(nx,ny)=>z.push(i*100+ny*N+nx),frei=(nx,ny)=>auf(nx,ny)&&(nurAngriff||!b[ny*N+nx]||b[ny*N+nx][0]===g);
    if(t==="B"){const ny=y+dir;
      if(!nurAngriff&&auf(x,ny)&&!b[ny*N+x]){add(x,ny);const st0=f==="w"?1:N-2;if(st.gross&&y===st0&&!b[(y+2*dir)*N+x])add(x,y+2*dir)}
      for(const dx of[-1,1]){const nx=x+dx;if(!auf(nx,ny))continue;const q=ny*N+nx;if(nurAngriff||(b[q]&&b[q][0]===g)||q===st.ep)add(nx,ny)}}
    else if(t==="S"){for(const[dx,dy]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])if(frei(x+dx,y+dy))add(x+dx,y+dy)}
    else if(t==="K"){for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if((dx||dy)&&frei(x+dx,y+dy))add(x+dx,y+dy);
      if(!nurAngriff&&st.gross&&x===4&&y===(f==="w"?0:7)){const r=y*N;
        if(st.ro[f+"K"]&&!b[r+5]&&!b[r+6]&&b[r+7]===f+"T")add(6,y);
        if(st.ro[f+"D"]&&!b[r+3]&&!b[r+2]&&!b[r+1]&&b[r]===f+"T")add(2,y)}}
    else{const R=t==="T"?[[1,0],[-1,0],[0,1],[0,-1]]:t==="L"?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
      for(const[dx,dy]of R){let nx=x+dx,ny=y+dy;while(auf(nx,ny)){const q=ny*N+nx;if(b[q]){if(nurAngriff||b[q][0]===g)add(nx,ny);break}add(nx,ny);nx+=dx;ny+=dy}}}}
  return z}
const schachAngriff=(st,feld,von)=>feld>=0&&schachPseudo(st,von,true).some(z=>z%100===feld);
function schachZiehe(st,code){const{N}=st,b=st.b.slice(),von=Math.floor(code/100),nach=code%100,p=b[von],f=p[0];let weg=b[nach]||null;
  const x=nach%N,y=(nach-x)/N,vx=von%N;
  if(p[1]==="B"&&nach===st.ep&&!weg){const q=nach-(f==="w"?N:-N);weg=b[q];b[q]=null}
  b[nach]=p;b[von]=null;let umw=false;
  if(p[1]==="B"&&(y===N-1||y===0)){b[nach]=f+"D";umw=true}
  let roch=0;if(p[1]==="K"&&Math.abs(x-vx)===2){const r=y*N;roch=x===6?1:2;if(x===6){b[r+5]=b[r+7];b[r+7]=null}else{b[r+3]=b[r];b[r]=null}}
  const ro={...st.ro};if(p[1]==="K"){ro[f+"K"]=0;ro[f+"D"]=0}
  if(st.gross)[[0,"wD"],[7,"wK"],[56,"sD"],[63,"sK"]].forEach(([q,k])=>{if(von===q||nach===q)ro[k]=0});
  const ep=p[1]==="B"&&Math.abs(nach-von)===2*N?(von+nach)/2:-1;
  return{...st,b,am:f==="w"?"s":"w",ro,ep,weg,umw,roch}}
const schachImSchach=(st,f)=>schachAngriff(st,st.b.indexOf(f+"K"),f==="w"?"s":"w");
function schachLegal(st){const f=st.am,g=f==="w"?"s":"w";
  return schachPseudo(st,f).filter(z=>{const von=Math.floor(z/100),nach=z%100;
    if(st.b[von][1]==="K"&&Math.abs(nach%st.N-von%st.N)===2&&(schachAngriff(st,von,g)||schachAngriff(st,(von+nach)/2,g)))return false;
    return!schachImSchach(schachZiehe(st,z),f)})}
function schachComZug(st,stufe){const L=schachLegal(st);if(!L.length)return null;
  let best=null,bw=-1e9;for(const z of L){const n=schachZiehe(st,z);let w=(n.weg?SCH_WERT[n.weg[1]]*10:0)+(n.umw?60:0)+Math.random()*(26-stufe*3);
    if(!schachLegal(n).length&&schachImSchach(n,n.am))w+=1000;
    /* schützt die eigene Figur? grob: ist das Zielfeld danach angegriffen, Wert abziehen */
    if(stufe>1&&schachAngriff(n,z%100,n.am))w-=SCH_WERT[n.b[z%100][1]]*7;
    if(w>bw){bw=w;best=z}}
  return best}
/* Figuren selbst gezeichnet (Schwarz = dunkles Lila) */
function schachFigur(p){const w=p[0]==="w",f=w?"#fff":"#4a3a9e",s="#1f2340",a=w?"#1f2340":"#fff";
  const P={B:`<circle cx="20" cy="12" r="5.5"/><path d="M13 31c0-6 3-10 7-12 4 2 7 6 7 12z"/>`,
    T:`<path d="M11 7h4v3h3V7h4v3h3V7h4v8l-3 3v13H14V18l-3-3z"/>`,
    L:`<circle cx="20" cy="5.5" r="2.4"/><path d="M20 8c6.5 4 8.5 11 4.5 15.5h-9C11.5 19 13.5 12 20 8z"/><path d="M14.5 31c1-4 2-6 3-7.5h5c1 1.5 2 3.5 3 7.5z"/><path d="M22 13l-3.5 4.5" stroke="${a}"/>`,
    S:`<path d="M13 31c0-5 2-8 5-10-3 1-6 1-8.5-1C9 14 13 8 18 6.5L19 3l3.5 4C28 9 30 15 30 20v11z"/><circle cx="17" cy="12.5" r="1.6" fill="${a}" stroke="none"/><path d="M24 10c2 3 3 6 2.5 10" stroke="${a}" fill="none"/>`,
    D:`<path d="M10 31L7 14l7 8 2.5-12L20 21l3.5-11L26 22l7-8-3 17z"/><circle cx="7" cy="12.5" r="2.2"/><circle cx="16.5" cy="8.5" r="2.2"/><circle cx="23.5" cy="8.5" r="2.2"/><circle cx="33" cy="12.5" r="2.2"/>`,
    K:`<path d="M18 2.5h4v4h4v4h-4v3.5h-4V10.5h-4v-4h4z"/><path d="M11 31L8.5 20c3-4.5 8-6 11.5-6s8.5 1.5 11.5 6L29 31z"/><path d="M14 25h12" stroke="${a}"/>`};
  return`<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="${f}" stroke="${s}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${P[p[1]]}<rect x="9" y="31" width="22" height="5.5" rx="2"/></g></svg>`}
const SCH_NAME={B:"Bauer",S:"Springer",L:"Läufer",T:"Turm",D:"Dame",K:"König"};

/* Schach-Spiel für beide Größen. Mini: 8 s pro Zug, 100 s, Matt oder mehr Punkte gewinnt. Groß: 4 Minuten Bedenkzeit pro Person. */
function schachSpiel(api,gross){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const farbe=s=>s===0?"w":"s",meineF=farbe(ich),N=gross?8:5,ZUG=12000;
  let st=schachNeu(gross),wahl=-1,ziele=[],letzt=null,fertig=false,uhr={0:240000,1:240000},geschl={0:[],1:[]},ergebnis=null;
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  api.feld.classList.add("bs",gross?"bs-gross":"bs-mini");
  const seite=(w,wer)=>`<div class="bs-seite ${wer}"><div class="bs-kopf"><div class="kf-port lebt"${wer==="geg"?' style="--lv:.6s"':""}>${kampfFigur(w.tier)}</div>
      <div><b>${wer==="ich"?"DU":esc(tierInfo(w.tier).name)}</b><span class="bs-farbe ${farbe(w.slot)}">${farbe(w.slot)==="w"?"Weiß":"Lila"}</span></div></div>
      ${gross?`<div class="bs-uhr"></div>`:""}<div class="bs-weg"></div></div>`;
  api.feld.innerHTML=`<div class="bs-tisch">${seite(geg,"geg")}<div class="bs-mitte"><div class="bs-brett${meineF==="s"?" dreh":""}" style="--n:${N}"></div>
      <div class="bs-status"><span class="bs-txt"></span><div class="bs-zeit"><i></i></div></div></div>${seite(meins,"ich")}</div>
    ${gross?`<button class="bs-auf" type="button">Aufgeben</button>`:""}<div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),brett=$f(".bs-brett"),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  /* Felder in Anzeige-Reihenfolge: eigene Seite unten */
  const reihen=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++){const y=meineF==="w"?N-1-r:r,x=meineF==="w"?c:N-1-c;reihen.push(y*N+x)}
  brett.innerHTML=reihen.map(i=>{const x=i%N,y=(i-x)/N;return`<button class="bs-f ${(x+y)%2?"h":"d"}" data-i="${i}" type="button"></button>`}).join("");
  const feldEl=i=>brett.querySelector(`[data-i="${i}"]`);
  const pos=i=>{const k=reihen.indexOf(i);return{c:k%N,r:Math.floor(k/N)}};
  const malen=(anim)=>{const inCheck=schachImSchach(st,st.am),kg=st.b.indexOf(st.am+"K");
    brett.querySelectorAll(".bs-f").forEach(e=>{const i=+e.dataset.i,p=st.b[i];
      e.classList.toggle("wahl",i===wahl);e.classList.toggle("ziel",ziele.includes(i));e.classList.toggle("schlag",ziele.includes(i)&&!!p);
      e.classList.toggle("letzt",!!letzt&&(i===letzt.von||i===letzt.nach));e.classList.toggle("schach",inCheck&&i===kg);
      e.classList.toggle("meins",!!p&&p[0]===meineF&&T.meinZug());
      const html=p?`<span class="bs-fig ${p[0]}">${schachFigur(p)}</span>`:"";if(e._p!==p){e.innerHTML=html;e._p=p}});
    if(anim){const von=pos(anim.von),nach=pos(anim.nach),e=feldEl(anim.nach).querySelector(".bs-fig");
      if(e){e.style.setProperty("--dx",von.c-nach.c);e.style.setProperty("--dy",von.r-nach.r);e.classList.add("zieht")}
      if(anim.weg){const k=document.createElement("i");k.className="bs-knall";feldEl(anim.nach).append(k);setTimeout(()=>k.remove(),700)}}
    [[ich,".bs-seite.ich"],[geg.slot,".bs-seite.geg"]].forEach(([s,sel])=>{const box=$f(sel);
      box.querySelector(".bs-weg").innerHTML=geschl[s].map(p=>`<span class="bs-mini-fig">${schachFigur(p)}</span>`).join("");
      box.classList.toggle("dran",!fertig&&T.amZug()===s);if(gross)box.querySelector(".bs-uhr").textContent=brettRest(uhr[s])})};
  const status=()=>{if(fertig)return;const dran=T.amZug(),t=$f(".bs-txt");
    t.textContent=dran===ich?(schachImSchach(st,st.am)?"Schach! Rette deinen König!":"Du bist dran! Zieh eine Figur."):`${tierInfo(geg.tier).name} überlegt …`;
    $f(".bs-status").classList.toggle("dran",dran===ich)};
  const schluss=(sieger,grund)=>{if(fertig)return;fertig=true;T.zu=true;ergebnis={sieger,grund};
    if(sieger==null){const m=Math.max(W[ich],W[geg.slot]);W[ich]=W[geg.slot]=m}
    else{const v=sieger===ich?geg.slot:ich;W[sieger]=Math.max(W[sieger],W[v]+1)}
    banner(grund,sieger===ich?"gut":sieger==null?"":"krit");$f(".bs-txt").textContent=grund;
    if(sieger!=null){const kg=st.b.indexOf(farbe(sieger===ich?geg.slot:ich)+"K");feldEl(kg)?.classList.add("matt")}
    setTimeout(()=>{T.ende=true},1900)};
  const T=brettTakt(api,{
    amZug:n=>n%2,                                  // Weiß = Platz 0 beginnt
    zugZeit:wer=>gross?uhr[wer]:ZUG,
    erlaubt:m=>schachLegal(st).includes(m),
    notZug:n=>{const L=schachLegal(st);return L[Math.floor(kampfZufall(api.seed+n*131)()*L.length)]},
    comZug:()=>schachComZug(st,comStufe()),
    comDenk:()=>gross?1500+Math.random()*3500:900+Math.random()*2200,
    anwenden:(code,wer,n)=>{const vorher=st;if(gross)uhr[wer]=Math.max(0,uhr[wer]-(performance.now()-zugStart));zugStart=performance.now();
      st=schachZiehe(st,code);wahl=-1;ziele=[];letzt={von:Math.floor(code/100),nach:code%100};
      if(st.weg){geschl[wer].push(st.weg);W[wer]+=SCH_WERT[st.weg[1]]}
      malen({...letzt,weg:st.weg});
      if(st.umw)banner("NEUE DAME!","gut");else if(st.roch)banner("ROCHADE!","");
      const L=schachLegal(st);
      if(!L.length){if(schachImSchach(st,st.am))schluss(wer,wer===ich?"SCHACHMATT! Du gewinnst!":"SCHACHMATT!");else schluss(null,"PATT! Unentschieden.")}
      else if(schachImSchach(st,st.am))banner("SCHACH!","warn");
      else if(st.weg&&SCH_WERT[st.weg[1]]>=3)banner(`${SCH_NAME[st.weg[1]].toUpperCase()} GESCHLAGEN!`,wer===ich?"gut":"warn");
      /* nur noch Könige: Remis */
      if(!fertig&&st.b.filter(Boolean).length===2)schluss(null,"Nur noch die Könige: Unentschieden.");
      status()}});
  let zugStart=performance.now();
  /* Ziehen mit Maus oder Finger (09.12.2026: Kinder wollten die Figuren ziehen, Antippen allein hat bei manchen „nicht funktioniert“).
     Antippen + Zielfeld antippen geht weiter. touch-action:none, damit das iPad beim Ziehen nicht scrollt. */
  let zug=null;
  const unter=(e,von)=>{for(const f of brett.children){if(+f.dataset.i===von)continue;const r=f.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom)return f}return null};   // nach Lage, nicht elementFromPoint (die gezogene Figur liegt darüber)
  const warteHinweis=()=>{if(fertig)return;const sx=$f(".bs-status");sx.classList.remove("wackel");void sx.offsetWidth;sx.classList.add("wackel")};
  brett.addEventListener("pointerdown",e=>{const f=e.target.closest(".bs-f");if(!f)return;if(!T.meinZug())return warteHinweis();const i=+f.dataset.i,p=st.b[i];
    if(!p||p[0]!==meineF)return;
    wahl=i;ziele=schachLegal(st).filter(z=>Math.floor(z/100)===i).map(z=>z%100);malen();
    if(!ziele.length){f.classList.remove("nein");void f.offsetWidth;f.classList.add("nein");return}
    const fig=f.querySelector(".bs-fig");fig?.classList.remove("zieht");zug={i,x:e.clientX,y:e.clientY,fig,weit:false,id:e.pointerId};try{brett.setPointerCapture(e.pointerId)}catch(_){}
    zug.ohneKlick=true});
  brett.addEventListener("pointermove",e=>{if(!zug||e.pointerId!==zug.id)return;const dx=e.clientX-zug.x,dy=e.clientY-zug.y;
    if(!zug.weit&&Math.hypot(dx,dy)<8)return;zug.weit=true;if(zug.fig){zug.fig.classList.add("haengt");zug.fig.style.transform=`translate(${dx}px,${dy}px) scale(1.15)`}
    brett.querySelectorAll(".bs-f.ueber").forEach(x=>x.classList.remove("ueber"));const u=unter(e,zug.i);if(u&&ziele.includes(+u.dataset.i))u.classList.add("ueber")});
  const loslassen=e=>{if(!zug||e.pointerId!==zug.id)return;const z=zug;zug=null;brett.querySelectorAll(".bs-f.ueber").forEach(x=>x.classList.remove("ueber"));
    if(z.fig){z.fig.classList.remove("haengt");z.fig.style.transform=""}
    if(!z.weit)return;   // nur angetippt: Auswahl bleibt, das Zielfeld wird danach angetippt
    brett._kein=Date.now();
    const u=e.type==="pointerup"?unter(e,z.i):null;if(!u||!T.meinZug())return malen();const i=+u.dataset.i;
    if(ziele.includes(i)&&schachLegal(st).includes(z.i*100+i)){T.ausfuehren(z.i*100+i,true);return}
    malen()};
  brett.addEventListener("pointerup",loslassen);brett.addEventListener("pointercancel",loslassen);
  brett.addEventListener("click",e=>{if(Date.now()-(brett._kein||0)<350)return;const f=e.target.closest(".bs-f");if(!f||!T.meinZug())return;const i=+f.dataset.i,p=st.b[i];
    if(p&&p[0]===meineF&&wahl===i&&ziele.length)return;   // gerade per pointerdown gewählt
    if(ziele.includes(i)){const code=wahl*100+i;if(schachLegal(st).includes(code))T.ausfuehren(code,true);return}
    if(p&&p[0]===meineF){wahl=i;ziele=schachLegal(st).filter(z=>Math.floor(z/100)===i).map(z=>z%100);if(!ziele.length){f.classList.remove("nein");void f.offsetWidth;f.classList.add("nein")}}
    else{wahl=-1;ziele=[]}
    malen()});
  if(gross)$f(".bs-auf").onclick=()=>{if(fertig)return;api.sende({r:T.n,m:-1});schluss(geg.slot,"Aufgegeben.")};
  const empfang=p=>{if(p.s===geg.slot&&p.m===-1){schluss(ich,`${tierInfo(geg.tier).name} gibt auf. Du gewinnst!`);return}T.empfang(p)};
  malen();status();
  return{eigeneWerte:true,empfang,
    stopp(){},
    com(w){T.com(w);return W[w.slot]},
    tick(){if(fertig)return;T.tick();if(fertig)return;
      const now=performance.now(),dran=T.amZug();
      if(gross){const rest=uhr[dran]-(now-zugStart);$f(`.bs-seite.${dran===ich?"ich":"geg"} .bs-uhr`).textContent=brettRest(rest);
        $f(`.bs-seite.${dran===ich?"ich":"geg"} .bs-uhr`).classList.toggle("knapp",rest<30000);
        if(rest<=(dran===ich?0:-4000)){uhr[dran]=0;schluss(dran===ich?geg.slot:ich,dran===ich?"Deine Zeit ist um!":"Zeit um! Du gewinnst!")}
        $f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,Math.min(1,rest/240000))})`}
      else{const rest=ZUG-(now-T.seit);$f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,rest/ZUG)})`;$f(".bs-status").classList.toggle("eilig",rest<2500&&dran===ich)}
      if(api.K&&!gross&&api.K.startZeit&&Date.now()-api.K.startZeit>api.dauer-400&&!fertig){
        const a=W[ich],b=W[geg.slot];schluss(a===b?null:a>b?ich:geg.slot,a===b?"Zeit um: Gleichstand!":a>b?"Zeit um: Du hast mehr geschlagen!":"Zeit um: Mehr geschlagen hat "+tierInfo(geg.tier).name+".")}},
    vorbei:()=>!!T.ende,
  }}
KAMPF_SPIELE.minischach=api=>schachSpiel(api,false);
KAMPF_SPIELE.schach=api=>schachSpiel(api,true);

/* ---- Vier in einer Reihe: kurz (6×5, 5 s pro Zug, mehrere Runden) oder lang (7×6, 20 s pro Zug, eine Partie) ---- */
function vierSpiel(api,lang){
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const S=lang?7:6,Z=lang?6:5,ZUG=lang?20000:5000;
  let g,runde=0,startN=0,beginner=0,pause=0,fertig=false,gewinnLinie=null,zuege=0;
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  const neu=()=>{g=Array.from({length:S},()=>[]);gewinnLinie=null;zuege=0};neu();
  api.feld.classList.add("vg",lang?"vg-lang":"vg-kurz");
  const kopf=(w,wer)=>`<div class="vg-seite ${wer}"><div class="kf-port lebt"${wer==="geg"?' style="--lv:.6s"':""}>${kampfFigur(w.tier)}</div><b>${wer==="ich"?"DU":esc(tierInfo(w.tier).name)}</b><i class="vg-stein s${w.slot}"></i></div>`;
  api.feld.innerHTML=`<div class="vg-tisch">${kopf(meins,"ich")}<div class="vg-mitte"><div class="vg-runde"></div>
      <div class="vg-brett" style="--s:${S};--z:${Z}"><div class="vg-vorschau"></div>${Array.from({length:S},(_,x)=>`<button class="vg-spalte" data-x="${x}" type="button" aria-label="Spalte ${x+1}">${Array.from({length:Z},(_,y)=>`<span class="vg-loch" data-y="${Z-1-y}"></span>`).join("")}</button>`).join("")}</div>
      <div class="bs-status vg-status"><span class="bs-txt"></span><div class="bs-zeit"><i></i></div></div></div>${kopf(geg,"geg")}</div><div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1500)};
  const frei=()=>[...Array(S).keys()].filter(x=>g[x].length<Z);
  const sieg=(x,y,s)=>{for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const L=[[x,y]];
      for(const k of[1,-1]){let a=x+dx*k,b=y+dy*k;while(a>=0&&a<S&&g[a][b]===s){L.push([a,b]);a+=dx*k;b+=dy*k}}
      if(L.length>=4)return L}return null};
  const zelle=(x,y)=>$f(`.vg-spalte[data-x="${x}"] .vg-loch[data-y="${y}"]`);
  const malen=()=>{api.feld.querySelectorAll(".vg-spalte").forEach(sp=>{const x=+sp.dataset.x;sp.disabled=!T.meinZug()||pause>0||g[x].length>=Z});
    $f(".vg-runde").textContent=lang?"":`RUNDE ${runde+1}  ·  ${W[ich]} : ${W[geg.slot]}`;
    $f(".vg-seite.ich").classList.toggle("dran",!pause&&!fertig&&T.amZug()===ich);$f(".vg-seite.geg").classList.toggle("dran",!pause&&!fertig&&T.amZug()===geg.slot);
    const t=$f(".bs-txt");if(!pause&&!fertig)t.textContent=T.amZug()===ich?"Du bist dran! Tipp auf eine Spalte.":`${tierInfo(geg.tier).name} ist dran …`;
    $f(".vg-status").classList.toggle("dran",!pause&&T.amZug()===ich)};
  const T=brettTakt(api,{
    amZug:n=>(beginner+(n-startN))%2===0?0:1,
    zugZeit:()=>pause>0?null:ZUG,
    erlaubt:m=>m>=0&&m<S&&g[m].length<Z,
    notZug:n=>{const F=frei();const r=kampfZufall(api.seed+n*53)();const mitte=F.sort((a,b)=>Math.abs(a-(S-1)/2)-Math.abs(b-(S-1)/2));return mitte[Math.floor(r*r*mitte.length)]},
    comZug:()=>{const F=frei(),s=T.amZug(),o=1-s,st=comStufe();
      for(const x of F){g[x].push(s);const w=sieg(x,g[x].length-1,s);g[x].pop();if(w)return x}
      if(Math.random()<.5+st*.08)for(const x of F){g[x].push(o);const w=sieg(x,g[x].length-1,o);g[x].pop();if(w)return x}
      const m=F.slice().sort((a,b)=>Math.abs(a-(S-1)/2)-Math.abs(b-(S-1)/2)+(Math.random()-.5)*3);return m[0]},
    comDenk:()=>lang?1200+Math.random()*2500:500+Math.random()*1500,
    anwenden:(x,wer)=>{const y=g[x].length;g[x].push(wer);zuege++;
      const c=zelle(x,y);c.innerHTML=`<i class="vg-stein s${wer}" style="--f:${Z-y}"></i>`;
      const L=sieg(x,y,wer);
      if(L){gewinnLinie=L;L.forEach(([a,b])=>zelle(a,b).classList.add("sieg"));W[wer]+=1;
        banner(wer===ich?"VIER IN REIHE!":`${kampfName(geg.tier)} HAT VIER!`,wer===ich?"gut":"warn");rundeEnde()}
      else if(!frei().length){banner("UNENTSCHIEDEN!","");rundeEnde()}
      malen()}});
  const rundeEnde=()=>{if(lang){fertig=true;T.zu=true;$f(".bs-txt").textContent=gewinnLinie?"Partie vorbei!":"Brett voll: Unentschieden!";setTimeout(()=>{T.ende=true},1900);return}
    pause=performance.now()+1900};
  const naechste=()=>{pause=0;runde++;beginner=runde%2;startN=T.n;neu();
    api.feld.querySelectorAll(".vg-loch").forEach(l=>{l.innerHTML="";l.classList.remove("sieg")});
    const b=$f(".vg-brett");b.classList.remove("neu");void b.offsetWidth;b.classList.add("neu");T.seit=performance.now();malen()};
  /* Vorschau-Stein über der Spalte */
  const vs=$f(".vg-vorschau");
  api.feld.querySelectorAll(".vg-spalte").forEach(sp=>{sp.onpointerenter=()=>{vs.style.setProperty("--x",sp.dataset.x);vs.classList.toggle("an",T.meinZug()&&!pause)};
    sp.onclick=()=>{if(!T.meinZug()||pause)return;const x=+sp.dataset.x;if(g[x].length<Z){vs.classList.remove("an");T.ausfuehren(x,true)}}});
  $f(".vg-brett").onpointerleave=()=>vs.classList.remove("an");
  vs.innerHTML=`<i class="vg-stein s${ich}"></i>`;
  malen();
  return{eigeneWerte:true,empfang:p=>T.empfang(p),
    stopp(){},
    com(w){if(!pause)T.com(w);return W[w.slot]},
    tick(){if(fertig)return;const now=performance.now();
      if(pause){if(now>=pause)naechste();return}
      T.tick();const rest=ZUG-(now-T.seit);$f(".bs-zeit i").style.transform=`scaleX(${Math.max(0,rest/ZUG)})`;
      $f(".vg-status").classList.toggle("eilig",rest<(lang?5000:2000)&&T.amZug()===ich)},
    vorbei:()=>!!T.ende,
  }}
KAMPF_SPIELE.vierer=api=>vierSpiel(api,false);
KAMPF_SPIELE.vier=api=>vierSpiel(api,true);

/* ---- PROMPT-DUELL: beide bekommen denselben Auftrag und bauen einen Prompt aus Bausteinen (kein freies Tippen).
   Jeder Baustein hat einen Wert (2 gut, 1 geht so, 0 schwach) und einen Grund. Die KI ist simuliert: Je besser der Prompt,
   desto besser die vorbereitete Antwort. 3 Runden. */
const PROMPT_TEILE=["Rolle","Auftrag","Details","Form","Für wen"];
/*@@PROMPT@@*/const PROMPT_AUFGABEN=[
  {ziel:"Die KI soll dir drei Fakten über den Mars nennen.",o:[
    [["Du bist Weltraum-Profi.",2,"passende Rolle"],["Du bist Koch.",0,"Rolle passt nicht"],["Du bist schlau.",1,"zu allgemein"]],
    [["Nenne 3 Fakten über den Mars.",2,"klarer Auftrag"],["Erzähl was über Planeten.",1,"zu ungenau"],["Mach irgendwas.",0,"kein Auftrag"]],
    [["Mit Zahlen und Vergleichen.",2,"genaue Details"],["Irgendwie spannend.",1,"wenig genau"],["Egal wie.",0,"keine Details"]],
    [["Als Liste mit 3 Punkten.",2,"klare Form"],["Als langer Text.",1,"Form unpraktisch"],["Als Rätsel ohne Lösung.",0,"Form passt nicht"]],
    [["Für Kinder in meiner Klasse.",2,"passt zur Zielgruppe"],["Für Profis an der Uni.",0,"zu schwer"],["Für irgendwen.",1,"keine Zielgruppe"]]],
   a:["1. Der Mars ist etwa halb so groß wie die Erde.\n2. Ein Tag dort dauert 24 Stunden und 37 Minuten.\n3. Sein höchster Berg ist fast dreimal so hoch wie der Mount Everest.","Der Mars ist ein Planet. Er ist rot und weit weg. Es gibt dort Berge und Staub. Viele finden ihn spannend.","Planeten sind toll! Es gibt viele davon. Hier ist ein Rätsel: Was ist rot? Rate mal!"]},
  {ziel:"Die KI soll dir einen Tipp für ein sicheres Passwort geben.",o:[
    [["Du bist IT-Sicherheits-Profi.",2,"passende Rolle"],["Du bist ein Pirat.",0,"Rolle passt nicht"],["Du bist ein Mensch.",1,"zu allgemein"]],
    [["Erkläre, wie ein sicheres Passwort aussieht.",2,"klarer Auftrag"],["Sag was zu Computern.",1,"zu ungenau"],["Rede einfach.",0,"kein Auftrag"]],
    [["Mit einem Beispiel, das man nicht benutzt.",2,"hilfreiches Detail"],["Mit vielen Fachwörtern.",0,"macht es schwer"],["Kurz und knapp.",1,"geht so"]],
    [["In 3 kurzen Schritten.",2,"klare Form"],["Als Witz.",0,"Form passt nicht"],["In einem Absatz.",1,"geht so"]],
    [["Für Kinder, die neu am PC sind.",2,"passt zur Zielgruppe"],["Für Hacker.",0,"falsche Zielgruppe"],["Für alle.",1,"zu allgemein"]]],
   a:["1. Nimm mindestens 12 Zeichen.\n2. Mische Groß- und Kleinbuchstaben, Zahlen und Zeichen.\n3. Bau einen Satz um, z. B. „Mein Drache fliegt um 7!“ → MDfu7! (nur als Beispiel, nicht benutzen).","Passwörter sollten sicher sein. Benutze am besten keine einfachen Wörter. Das ist wichtig.","Computer sind Maschinen. Manche sind schnell. Warum ging der Computer zum Arzt? Er hatte einen Virus!"]},
  {ziel:"Die KI soll dir eine Idee für eine kurze Geschichte über einen Roboter geben.",o:[
    [["Du bist Kinderbuch-Autorin.",2,"passende Rolle"],["Du bist Steuerberater.",0,"Rolle passt nicht"],["Du bist kreativ.",1,"zu allgemein"]],
    [["Schreib einen Anfang für eine Roboter-Geschichte.",2,"klarer Auftrag"],["Schreib was.",0,"kein Auftrag"],["Erzähl von Technik.",1,"zu ungenau"]],
    [["Der Roboter verliert seinen Akku im Wald.",2,"genaue Idee"],["Mit Robotern.",1,"wenig genau"],["Ganz egal.",0,"keine Details"]],
    [["In 4 Sätzen.",2,"klare Länge"],["So lang wie möglich.",0,"viel zu lang"],["Ein paar Sätze.",1,"ungenau"]],
    [["Für Kinder ab 10 Jahren.",2,"passt zur Zielgruppe"],["Für Babys.",0,"falsche Zielgruppe"],["Für Leser.",1,"zu allgemein"]]],
   a:["Robo-7 piepte leise: Sein Akku war im Moos verschwunden. Die Bäume wurden dunkel, und seine Lampe flackerte. Da raschelte etwas im Laub. Zwei leuchtende Augen sahen ihn an …","Es war einmal ein Roboter. Er war ein Roboter und machte Roboter-Sachen. Dann war die Geschichte zu Ende.","Technik ist überall. Es gibt Handys, Computer und Maschinen. Ende."]},
  {ziel:"Die KI soll dir erklären, wie man ein gesundes Pausenbrot macht.",o:[
    [["Du bist Ernährungs-Profi.",2,"passende Rolle"],["Du bist Rennfahrer.",0,"Rolle passt nicht"],["Du bist nett.",1,"zu allgemein"]],
    [["Erkläre ein gesundes Pausenbrot.",2,"klarer Auftrag"],["Sag was über Essen.",1,"zu ungenau"],["Mach was Lustiges.",0,"kein Auftrag"]],
    [["Mit Vollkorn, Gemüse und Käse.",2,"genaue Details"],["Mit leckeren Sachen.",1,"wenig genau"],["Mit viel Zucker.",0,"passt nicht zum Ziel"]],
    [["Als Schritt-für-Schritt-Anleitung.",2,"klare Form"],["Als Gedicht.",0,"Form passt nicht"],["Als Text.",1,"geht so"]],
    [["Für Kinder, die es selbst machen.",2,"passt zur Zielgruppe"],["Für ein Restaurant.",0,"falsche Zielgruppe"],["Für jemanden.",1,"zu allgemein"]]],
   a:["1. Nimm eine Scheibe Vollkornbrot.\n2. Streiche etwas Frischkäse darauf.\n3. Leg Gurke, Tomate und eine Scheibe Käse darauf.\n4. Zuklappen, fertig!","Ein Pausenbrot ist ein Brot für die Pause. Man kann verschiedene Sachen drauflegen, zum Beispiel was Leckeres.","Essen ist wichtig. Hier ist ein Gedicht: Brot, Brot, Brot, ich hab keine Not."]},
  {ziel:"Die KI soll dir sagen, was ein Bug in einem Programm ist.",o:[
    [["Du bist Informatik-Lehrer.",2,"passende Rolle"],["Du bist Gärtner.",0,"Rolle passt nicht"],["Du bist ein Profi.",1,"zu allgemein"]],
    [["Erkläre, was ein Bug ist.",2,"klarer Auftrag"],["Erzähl was über Käfer.",0,"falsches Thema"],["Sag was über Programme.",1,"zu ungenau"]],
    [["Mit einem Beispiel aus einem Spiel.",2,"hilfreiches Detail"],["Mit allen Fachwörtern.",0,"macht es schwer"],["Kurz.",1,"geht so"]],
    [["In 2 bis 3 Sätzen.",2,"klare Länge"],["Als Liedtext.",0,"Form passt nicht"],["Beliebig lang.",1,"ungenau"]],
    [["Für Kinder in meiner Klasse.",2,"passt zur Zielgruppe"],["Für Programmier-Profis.",0,"zu schwer"],["Für irgendwen.",1,"keine Zielgruppe"]]],
   a:["Ein Bug ist ein Fehler im Programm. Zum Beispiel, wenn deine Spielfigur plötzlich durch eine Wand läuft. Programmierer suchen solche Fehler und reparieren sie.","Ein Bug ist etwas in Programmen. Programme haben manchmal Bugs. Das ist nicht so gut.","Käfer haben sechs Beine. Manche sind grün, manche glänzen. Sie leben im Garten."]},
  {ziel:"Die KI soll dir drei Ideen für ein Klassenfest geben.",o:[
    [["Du bist Party-Planer.",2,"passende Rolle"],["Du bist Zahnarzt.",0,"Rolle passt nicht"],["Du bist lustig.",1,"zu allgemein"]],
    [["Gib mir 3 Ideen für ein Klassenfest.",2,"klarer Auftrag"],["Sag was über Feiern.",1,"zu ungenau"],["Schreib irgendwas.",0,"kein Auftrag"]],
    [["Drinnen, mit wenig Geld, für 25 Kinder.",2,"genaue Details"],["Soll cool sein.",1,"wenig genau"],["Mit Feuerwerk im Klassenraum.",0,"passt nicht"]],
    [["Als Liste mit je einem Satz.",2,"klare Form"],["Als Roman.",0,"viel zu lang"],["Als Text.",1,"geht so"]],
    [["Für eine Schulklasse.",2,"passt zur Zielgruppe"],["Für eine Hochzeit.",0,"falsche Zielgruppe"],["Für Leute.",1,"zu allgemein"]]],
   a:["1. Spiele-Turnier mit Teams und selbst gebastelten Medaillen.\n2. Picknick im Klassenraum: Jeder bringt eine Kleinigkeit mit.\n3. Quiz-Show über die Klasse mit Punkte-Tafel.","Man kann eine Party machen. Mit Musik vielleicht und Essen. Das macht Spaß.","Feste gibt es schon lange. Es war einmal ein König, der feierte jeden Tag …"]},
];/*@@PROMPTENDE@@*/
KAMPF_SPIELE.prompt=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const r=kampfZufall(api.seed),RUNDEN=3,BAU=19000,ZEIG=7000;
  const pool=[...PROMPT_AUFGABEN.keys()],auf=[];while(auf.length<RUNDEN&&pool.length)auf.push(pool.splice(Math.floor(r()*pool.length),1)[0]);
  /* gleiche, gemischte Reihenfolge der Bausteine für beide */
  const ordnung=auf.map(()=>PROMPT_TEILE.map(()=>{const o=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}));
  const W=api.W;W[ich]=0;W[geg.slot]=0;
  let runde=-1,phase="bau",phaseBis=0,wahl=[],fertigMein=false,wahlen={},voll=false,fertig=false;
  api.feld.classList.add("pd");
  api.feld.innerHTML=`<div class="pd-wrap"><div class="pd-kopf"><span class="pd-runde"></span><div class="pd-auftrag"></div><div class="pd-gegner"><div class="kf-port lebt" style="--lv:.4s">${kampfFigur(geg.tier)}</div><span></span></div></div>
    <div class="pd-bau"></div><div class="pd-zeig" hidden></div>
    <div class="pd-fuss"><div class="pd-satz"></div><button class="pd-los" type="button" disabled>Prompt abschicken</button></div>
    <div class="bs-zeit pd-zeit"><i></i></div></div><div class="bo-banner" hidden></div>`;
  const $f=q=>api.feld.querySelector(q),banEl=$f(".bo-banner");
  const banner=(t,kl="")=>{banEl.textContent=t;banEl.className="bo-banner "+kl;banEl.hidden=false;void banEl.offsetWidth;banEl.classList.add("an");clearTimeout(banEl._t);banEl._t=setTimeout(()=>banEl.hidden=true,1400)};
  const A=()=>PROMPT_AUFGABEN[auf[runde]];
  const code=w=>w.reduce((s,x,k)=>s+(x==null?3:x)*4**k,0);
  const ausCode=c=>PROMPT_TEILE.map((_,k)=>{const x=Math.floor(c/4**k)%4;return x===3?null:x});
  const punkte=w=>w.reduce((s,x,k)=>s+(x==null?0:A().o[k][x][1]),0);
  const satz=w=>w.map((x,k)=>x==null?"":A().o[k][x][0]).filter(Boolean).join(" ");
  const bauMalen=()=>{const a=A();
    $f(".pd-bau").innerHTML=PROMPT_TEILE.map((t,k)=>`<div class="pd-zeile"><b>${t}</b><div class="pd-opts">${ordnung[runde][k].map(i=>`<button class="pd-o${wahl[k]===i?" an":""}" data-k="${k}" data-i="${i}" type="button" ${fertigMein?"disabled":""}>${esc(a.o[k][i][0])}</button>`).join("")}</div></div>`).join("");
    $f(".pd-satz").innerHTML=wahl.some(x=>x!=null)?`<span class="pd-sprech">${kampfIc("prompt",26)}</span>${esc(satz(wahl))}`:`<span class="pd-leer">Wähl aus jeder Zeile einen Baustein.</span>`;
    $f(".pd-los").disabled=fertigMein||wahl.filter(x=>x!=null).length<PROMPT_TEILE.length;
    $f(".pd-los").textContent=fertigMein?"Abgeschickt! Warte …":"Prompt abschicken"};
  api.feld.addEventListener("click",e=>{const b=e.target.closest(".pd-o");if(!b||phase!=="bau"||fertigMein)return;wahl[+b.dataset.k]=+b.dataset.i;bauMalen()});
  const abschicken=()=>{if(fertigMein)return;fertigMein=true;(wahlen[runde]=wahlen[runde]||{})[ich]=code(wahl);api.sende({r:runde,m:code(wahl)});bauMalen()};
  $f(".pd-los").onclick=abschicken;
  const neueRunde=()=>{runde++;phase="bau";phaseBis=performance.now()+BAU;wahl=PROMPT_TEILE.map(()=>null);fertigMein=false;
    $f(".pd-runde").textContent=`RUNDE ${runde+1} / ${RUNDEN}`;$f(".pd-auftrag").textContent=A().ziel;
    $f(".pd-bau").hidden=false;$f(".pd-zeig").hidden=true;$f(".pd-fuss").hidden=false;$f(".pd-gegner span").textContent="baut …";$f(".pd-gegner").classList.remove("fertig");
    const k=$f(".pd-kopf");k.classList.remove("neu");void k.offsetWidth;k.classList.add("neu");bauMalen()};
  const spalte=(w,wer,tier)=>{const p=punkte(w);return`<div class="pd-sp ${wer}"><div class="pd-sp-kopf"><span class="kf-port">${kampfFigur(tier)}</span><b>${wer==="ich"?"DEIN PROMPT":esc(tierInfo(tier).name.toUpperCase())}</b><span class="pd-summe">${p}<small>/10</small></span></div>
      <ul>${w.map((x,k)=>{const o=x==null?null:A().o[k][x];return`<li class="w${o?o[1]:0}" style="--d:${.15+k*.12}s"><span>${o?esc(o[0]):"(nichts gewählt)"}</span><em>${o?`+${o[1]} ${esc(o[2])}`:"+0"}</em></li>`}).join("")}</ul></div>`};
  const zeigen=()=>{phase="zeig";phaseBis=performance.now()+ZEIG;if(!fertigMein)abschicken();
    const m=wahlen[runde]||{},meine=wahl,seine=m[geg.slot]!=null?ausCode(m[geg.slot]):PROMPT_TEILE.map(()=>null);
    const pa=punkte(meine),pb=punkte(seine);W[ich]+=pa;W[geg.slot]+=pb;if(pa===10)voll=true;
    const q=pa>=9?0:pa>=6?1:2;
    $f(".pd-bau").hidden=true;$f(".pd-fuss").hidden=true;const z=$f(".pd-zeig");z.hidden=false;
    z.innerHTML=`<div class="pd-vergleich">${spalte(meine,"ich",meins.tier)}${spalte(seine,"geg",geg.tier)}</div>
      <div class="pd-ki q${q}"><div class="pd-ki-kopf"><span class="pd-bot">${kampfIc("prompt",30)}</span><b>So antwortet die KI auf deinen Prompt</b><span class="pd-note">${["Super genau!","Geht so …","Hilft dir nicht."][q]}</span></div><p>${esc(A().a[q]).replace(/\n/g,"<br>")}</p></div>`;
    banner(pa>pb?"DEIN PROMPT GEWINNT!":pa<pb?`${kampfName(geg.tier)} PROMPTET BESSER!`:"GLEICH GUT!",pa>pb?"gut":pa<pb?"warn":"")};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||typeof p.r!=="number")return;(wahlen[p.r]=wahlen[p.r]||{})[geg.slot]=p.m;
    if(p.r===runde){$f(".pd-gegner span").textContent="fertig!";$f(".pd-gegner").classList.add("fertig")}};
  neueRunde();
  return{eigeneWerte:true,empfang,stopp(){},
    get voll(){return voll},
    com(w){const m=wahlen[runde]=wahlen[runde]||{};if(phase==="bau"&&m[w.slot]==null&&performance.now()>phaseBis-BAU+5000+Math.random()*9000){const st=comStufe();
        m[w.slot]=code(PROMPT_TEILE.map((_,k)=>{const o=A().o[k],gut=o.findIndex(x=>x[1]===2),mit=o.findIndex(x=>x[1]===1),z=Math.random();return z<.45+st*.08?gut:z<.85?mit:o.findIndex(x=>x[1]===0)}));
        $f(".pd-gegner span").textContent="fertig!";$f(".pd-gegner").classList.add("fertig")}return W[w.slot]},
    tick(){if(fertig)return;const now=performance.now(),m=wahlen[runde]||{};
      if(phase==="bau"){$f(".pd-zeit i").style.transform=`scaleX(${Math.max(0,(phaseBis-now)/BAU)})`;$f(".pd-zeit").classList.toggle("eilig",phaseBis-now<4000);
        if(now>=phaseBis||(fertigMein&&m[geg.slot]!=null&&now>=phaseBis-BAU+3000))zeigen()}
      else if(now>=phaseBis){if(runde+1>=RUNDEN){fertig=true}else neueRunde()}},
    vorbei:()=>fertig,
  }};

/* ---------- Abzeichen ----------
   Zählt Siege und Besonderheiten. Gespeichert pro Kind im Gerät und – wenn die Datenbank-Ergänzung da ist – in kampf_kind.abzeichen. */
const KAMPF_ABZ=[
  {id:"erster",n:"Erster Sieg",t:"Gewinne einen Kampf.",f:"#ffd23f",ic:"krone",ok:s=>s.siege>=1},
  {id:"dabei",n:"Immer dabei",t:"Spiele 10 Kämpfe.",f:"#7ee2b8",ic:"zufall",ok:s=>s.kaempfe>=10},
  {id:"fuenf",n:"Sieges-Sammler",t:"Gewinne 5 Kämpfe.",f:"#ffb020",ic:"krone",ok:s=>s.siege>=5},
  {id:"champ",n:"Champion",t:"Gewinne 15 Kämpfe.",f:"#ff5a4f",ic:"krone",ok:s=>s.siege>=15},
  {id:"boss",n:"Boss-Jäger",t:"Besiege zusammen einen Boss.",f:"#8a5bd6",ic:"boss",ok:s=>s.boss>=1},
  {id:"boss5",n:"Boss-Legende",t:"Besiege 5 Bosse.",f:"#4a2fb0",ic:"boss",ok:s=>s.boss>=5},
  {id:"blitz",n:"Blitzreflex",t:"Reagiere im Blitz-Duell schneller als 0,25 Sekunden.",f:"#ffd23f",ic:"reaktion",ok:s=>s.blitz>0&&s.blitz<250},
  {id:"tipp",n:"Tipp-Rakete",t:"Gewinne ein Tipp-Duell.",f:"#7a5af5",ic:"sprint",ok:s=>(s.a?.sprint||0)>=1},
  {id:"stratege",n:"Stratege",t:"Gewinne Mini-Schach.",f:"#e0569b",ic:"minischach",ok:s=>(s.a?.minischach||0)>=1},
  {id:"vierer",n:"Vierer-Profi",t:"Gewinne ein Vier-in-Reihe-Spiel.",f:"#2f9bff",ic:"vierer",ok:s=>(s.a?.vierer||0)+(s.a?.vier||0)>=1},
  {id:"prompt",n:"Prompt-Profi",t:"Bau im Prompt-Duell einen perfekten Prompt (10 von 10).",f:"#13a3a0",ic:"prompt",ok:s=>s.prompt>=1},
  {id:"meister",n:"Großmeister",t:"Gewinne eine Partie Schach in der Spielhalle.",f:"#6b4fd8",ic:"schach",ok:s=>(s.a?.schach||0)>=1},
  {id:"allround",n:"Allrounder",t:"Gewinne in 5 verschiedenen Spielen.",f:"#19b48f",ic:"raetsel",ok:s=>Object.values(s.a||{}).filter(x=>x>0).length>=5},
];
const abzSchluessel=()=>"if5-abz-"+(sitzung?sitzung.klasse+"-"+sitzung.tier:"vorschau");
const abzStand=()=>({kaempfe:0,siege:0,boss:0,blitz:0,prompt:0,a:{},...(lsGet(abzSchluessel())||{})});
const abzOffen=s=>KAMPF_ABZ.filter(b=>b.ok(s)).map(b=>b.id);
const abzBild=(b,px=64,zu)=>`<span class="abz-bild${zu?" zu":""}" style="--af:${b.f};--ap:${px}px">${kampfIc(b.ic,Math.round(px*.62))}</span>`;
/* Server-Abgleich: nimmt jeweils den besseren Wert (falls die Datenbank-Ergänzung noch fehlt, bleibt es lokal) */
async function abzSync(s){if(!KAMPF_NETZ||!sitzung||!db.online||!sb||VS||KAMPF.abzFehlt)return s;
  try{const {data,error}=await sb.rpc("kampf_abzeichen",{p_token:sitzung.token,p_daten:s});if(error){KAMPF.abzFehlt=true;return s}
    if(data&&typeof data==="object"){const m=abzMisch(s,data);lsSet(abzSchluessel(),m);return m}}catch(e){}return s}
function abzMisch(a,b){const m={...a};for(const k of["kaempfe","siege","boss","prompt"])m[k]=Math.max(+a[k]||0,+b[k]||0);
  m.blitz=[+a.blitz||0,+b.blitz||0].filter(x=>x>0).sort((x,y)=>x-y)[0]||0;m.a={...(a.a||{})};for(const[k,v]of Object.entries(b.a||{}))m.a[k]=Math.max(+m.a[k]||0,+v||0);return m}
/* nach jedem Kampf: zählen, neue Abzeichen zurückgeben */
function abzNachKampf(K,sieg){const s=abzStand(),vorher=new Set(abzOffen(s)),art=K.info.art;
  s.kaempfe++;if(sieg){if(art==="boss")s.boss++;else{s.siege++;s.a[art]=(s.a[art]||0)+1}}
  if(K.blitz>0)s.blitz=s.blitz>0?Math.min(s.blitz,K.blitz):K.blitz;
  if(K.spiel?.voll)s.prompt++;
  lsSet(abzSchluessel(),s);abzSync(s);
  return KAMPF_ABZ.filter(b=>b.ok(s)&&!vorher.has(b.id))}
function abzAlbum(){const s=abzStand(),offen=new Set(abzOffen(s));
  const d=document.createElement("div");d.className="kpz-dlg abz-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-label","Abzeichen");
  d.innerHTML=`<div class="kpz-box abz-box"><button class="kpz-x" type="button" aria-label="Schließen">✕</button>
    <h2 class="kpz-h2">${kampfIc("abz",34)}Deine Abzeichen <small>${offen.size} von ${KAMPF_ABZ.length}</small></h2>
    <div class="abz-raster">${KAMPF_ABZ.map((b,k)=>`<div class="abz-k${offen.has(b.id)?" hat":""}" style="--d:${k*.03}s">${abzBild(b,56,!offen.has(b.id))}<b>${b.n}</b><small>${b.t}</small></div>`).join("")}</div>
    <p class="kpz-hin">${s.kaempfe} ${s.kaempfe===1?"Kampf":"Kämpfe"} · ${s.siege} ${s.siege===1?"Sieg":"Siege"} · ${s.boss} ${s.boss===1?"Boss":"Bosse"} besiegt. Zählt nicht für die Note.</p></div>`;
  document.body.append(d);const zu=()=>d.remove();d.querySelector(".kpz-x").onclick=zu;d.onclick=e=>{if(e.target===d)zu()};
  abzSync(abzStand()).then(n=>{if(d.isConnected&&abzOffen(n).length!==offen.size){zu();abzAlbum()}})}

/* ---------- Spielplatz: Mitschüler gezielt herausfordern ----------
   Nur wer seinen Spielplatz offen hat (Station geschafft), erscheint in der Liste. Nur Figuren, keine Namen. */
const PLATZ={an:null,liste:[],frageId:null,warteBis:0,fehlt:false,laeuft:false,timer:0,offen:false,dlg:null};
/* Herausfordern während der Stunde (nach geschaffter Station)? Info5: ja, mit Pause zwischen zwei Herausforderungen (Talib 16.12.2026).
   WP7: erst nach der Stunde (Talib 09.12.2026: 59 Herausforderungen in 30 Minuten). */
const PLATZ_IN_STUNDE=true,PLATZ_PAUSE=5*60000;
const platzGesperrt=()=>kampfInStunde()&&!PLATZ_IN_STUNDE;
const platzPauseRest=()=>kampfInStunde()?Math.max(0,PLATZ_PAUSE-(Date.now()-(lsGet("if5-fz")||0))):0;
const kampfDuelle=()=>Object.keys(KAMPF_ARTEN).filter(a=>a!=="boss");
const KPZ_SCHWERTER=(px=40)=>`<svg viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true"><g stroke="#1f2340" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M41 7l-1.6 6.4L19.5 33.3l-4.8-4.8L34.6 8.6z" fill="#eef2fb"/><path d="M37.5 10.5L17 31" stroke="#b9c4dc" stroke-width="1.4"/><path d="M7 7l6.4 1.6 19.9 19.9-4.8 4.8L8.6 13.4z" fill="#eef2fb"/><path d="M10.5 10.5L31 31" stroke="#b9c4dc" stroke-width="1.4"/><path d="M11.5 26.5l10 10" stroke-width="5.5"/><path d="M11.5 26.5l10 10" stroke="#ffc531" stroke-width="2.6"/><path d="M36.5 26.5l-10 10" stroke-width="5.5"/><path d="M36.5 26.5l-10 10" stroke="#ffc531" stroke-width="2.6"/><path d="M15.5 34.5l-6 6M32.5 34.5l6 6" stroke-width="5"/><path d="M15.5 34.5l-6 6M32.5 34.5l6 6" stroke="#9a5b34" stroke-width="2.4"/><circle cx="8" cy="42" r="2.8" fill="#ffc531"/><circle cx="40" cy="42" r="2.8" fill="#ffc531"/></g></svg>`;
function kampfPlatzKarte(offen,mini){
  if(mini)return`<span class="kpz kpz-mini" id="kpz"><button class="kpz-knopf" id="kpz-auf" type="button" ${offen||VS?"":"disabled"}><span class="kpz-ic">${KPZ_SCHWERTER(20)}</span>Herausfordern<small id="kpz-info" hidden></small><span id="kpz-figs" hidden></span></button></span>`;
  return`<section class="sn-karte kpz" id="kpz"><button class="kpz-knopf" id="kpz-auf" type="button" ${offen||VS?"":"disabled"}><span class="kpz-ic">${KPZ_SCHWERTER(34)}</span>
    <span class="kpz-txt"><b>Herausfordern</b><small id="kpz-info">${VS?"Vorschau: gegen den COM":offen?"Wer ist gerade da?":"Erst nach deiner Station"}</small></span><span class="kpz-figs" id="kpz-figs"></span></button></section>`}
function kampfPlatzAktiv(offen){
  const k=$("#kpz");if(!k)return;PLATZ.offen=!!offen;
  $("#kpz-auf").onclick=()=>KAMPF_NETZ?kampfPlatzDialog():kampfCom();
  clearInterval(PLATZ.timer);
  if(VS||!KAMPF_NETZ)return;
  const lauf=()=>{if(!$("#kpz")){clearInterval(PLATZ.timer);kampfPlatzPuls(false);return}if(!document.hidden)kampfPlatzPuls(PLATZ.offen)};
  PLATZ.timer=setInterval(lauf,2500);lauf();
}
async function kampfPlatzPuls(da){
  if(!KAMPF_NETZ||!sitzung||!db.online||!sb||PLATZ.laeuft||PLATZ.fehlt)return;PLATZ.laeuft=true;
  try{const {data,error}=await sb.rpc("kampf_platz",{p_token:sitzung.token,p_da:!!da&&!KAMPF.aktiv,p_arten:kampfDuelle().slice(0,12)});
    if(error){PLATZ.fehlt=true;const k=$("#kpz");if(k)k.hidden=true;return}
    PLATZ.an=!!data?.an;PLATZ.liste=data?.liste||[];
    const info=$("#kpz-info"),figs=$("#kpz-figs"),knopf=$("#kpz-auf");
    if(info){knopf.disabled=!PLATZ.an||!PLATZ.offen||platzGesperrt();
      info.textContent=!PLATZ.an?"Gerade aus":!PLATZ.offen?"Erst nach deiner Station":platzGesperrt()?"Nach der Stunde":PLATZ.liste.length?`${PLATZ.liste.length} ${PLATZ.liste.length===1?"ist":"sind"} da`:"Noch keiner da";
      figs.innerHTML=PLATZ.an&&PLATZ.offen?PLATZ.liste.slice(0,4).map(x=>`<span class="kf-port">${kampfFigur(x.tier)}</span>`).join(""):""}
    if(PLATZ.dlg&&!PLATZ.warteBis)kampfPlatzListe();
    const k=data?.kampf;
    if(k&&k.id&&!KAMPF.aktiv&&k.id!==KAMPF.letzte&&k.ich!=null){KAMPF.letzte=k.id;kampfPlatzZu();kampfFrageZu();kampfStart({...k,online:true});return}
    const m=data?.meine;
    if(PLATZ.warteBis&&m&&m.status==="nein"){PLATZ.warteBis=0;kampfPlatzWarte(`${tierInfo(m.tier).name} hat gerade keine Lust. Fordere jemand anderen heraus!`)}
    const f=data?.frage;
    if(f&&f.id!==PLATZ.frageId&&!KAMPF.aktiv)kampfFrage(f);
  }catch(e){}finally{PLATZ.laeuft=false}
}
function kampfPlatzZu(){PLATZ.dlg?.remove();PLATZ.dlg=null;PLATZ.warteBis=0}
function kampfPlatzDialog(){
  /* Info5: Herausfordern auch in der Stunde, sobald die Station geschafft ist (Talib 16.12.2026) */
  if(platzGesperrt()){toast("Herausfordern geht nach der Stunde wieder. Jetzt zählt deine Station!");return}
  kampfPlatzZu();const halleZu=kampfInStunde(),chip=(a,aus)=>`<button class="kpz-chip" data-art="${a}" type="button" ${aus?"disabled":""}>${kampfIc(a,22)}${kampfNm(KAMPF_ARTEN[a].titel)}</button>`;
  const d=document.createElement("div");d.className="kpz-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-label","Herausfordern");
  d.innerHTML=`<div class="kpz-box"><button class="kpz-x" type="button" aria-label="Schließen">✕</button>
    <h2 class="kpz-h2">${KPZ_SCHWERTER(34)}Wen forderst du heraus?</h2><button class="kpz-abz" type="button">${kampfIc("abz",26)}Abzeichen</button>
    <div class="kpz-gruppe"><span class="kpz-gk">Kurze Duelle</span><div class="kpz-spiele"><button class="kpz-chip an" data-art="" type="button">${kampfIc("zufall",22)}Zufall</button>${kampfKurz().map(a=>chip(a)).join("")}</div></div>
    <div class="kpz-gruppe halle${halleZu?" zu":""}"><span class="kpz-gk">${kampfIc("halle",22)}Spielhalle <small>${halleZu?"öffnet nach der Stunde":"längere Klassiker"}</small></span><div class="kpz-spiele">${kampfHalle().map(a=>chip(a,halleZu)).join("")}</div></div>
    <div class="kpz-liste"></div><p class="kpz-hin">Nur wer seine Station geschafft hat, ist hier. Zählt nicht für die Note.</p></div>`;
  document.body.append(d);PLATZ.dlg=d;PLATZ.art="";
  d.querySelector(".kpz-x").onclick=kampfPlatzZu;d.onclick=e=>{if(e.target===d)kampfPlatzZu()};d.querySelector(".kpz-abz").onclick=()=>abzAlbum();
  d.querySelectorAll(".kpz-chip").forEach(c=>c.onclick=()=>{PLATZ.art=c.dataset.art;d.querySelectorAll(".kpz-chip").forEach(x=>x.classList.toggle("an",x===c))});
  kampfPlatzListe();
}
function kampfPlatzListe(){const d=PLATZ.dlg;if(!d)return;const l=d.querySelector(".kpz-liste");
  const liste=VS?TIERE.map(t=>t[1]).filter(t=>t!==agentTier()).slice(0,5).map((t,k)=>({h:"com"+k,tier:t})):PLATZ.liste;
  const sig=liste.map(x=>x.h).join();if(l.dataset.sig===sig)return;l.dataset.sig=sig;
  l.innerHTML=liste.length?liste.map((x,k)=>`<button class="kpz-wer" data-h="${esc(x.h)}" data-tier="${esc(x.tier)}" type="button" style="--d:${k*.05}s"><span class="kf-port lebt" style="--lv:${k*.3}s">${kampfFigur(x.tier)}</span><b>${esc(tierInfo(x.tier).name)}</b><i>Herausfordern</i></button>`).join("")
    :`<div class="kpz-leer">Gerade ist sonst niemand auf dem Spielplatz.<br>Schau gleich nochmal!</div>`;
  l.querySelectorAll(".kpz-wer").forEach(b=>b.onclick=async()=>{
    if(VS){kampfPlatzZu();kampfCom(PLATZ.art||undefined,agentTier());return}
    const rest=platzPauseRest();if(rest>0)return toast(`Kurze Pause: In ${Math.ceil(rest/60000)} ${Math.ceil(rest/60000)===1?"Minute":"Minuten"} kannst du wieder herausfordern.`);
    b.disabled=true;
    try{const {data,error}=await sb.rpc("kampf_fordern",{p_token:sitzung.token,p_h:b.dataset.h,p_art:PLATZ.art||kampfKurz()[Math.floor(Math.random()*kampfKurz().length)]});
      if(error||!data?.ok){b.disabled=false;return toast(data?.grund==="besetzt"?"Wird gerade schon herausgefordert. Versuch's gleich nochmal.":data?.grund==="warte"?"Warte kurz auf die Antwort.":data?.grund==="aus"?"Herausfordern ist gerade aus.":"Das hat nicht geklappt. Versuch's nochmal.")}
      lsSet("if5-fz",Date.now());PLATZ.warteBis=Date.now()+16000;kampfPlatzWarte(null,b.dataset.tier,data.art)}catch(e){b.disabled=false}});
}
function kampfPlatzWarte(text,tier,art){const d=PLATZ.dlg;if(!d)return;const box=d.querySelector(".kpz-box");
  if(text){box.innerHTML=`<button class="kpz-x" type="button">✕</button><h2>Schade!</h2><p class="kpz-msg">${esc(text)}</p><button class="kpz-ok" type="button">Okay</button>`;
    box.querySelector(".kpz-x").onclick=box.querySelector(".kpz-ok").onclick=kampfPlatzZu;return}
  box.innerHTML=`<h2>Warte auf ${esc(tierInfo(tier).name)} …</h2><div class="kpz-warte"><span class="kf-port lebt">${kampfFigur(tier)}</span><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"/></svg></div>
    <p class="kpz-msg">${kampfIc(art,28)} ${esc(KAMPF_ARTEN[art]?.titel||"")}</p><button class="kpz-ok ghost" type="button">Abbrechen</button>`;
  box.querySelector(".kpz-ok").onclick=kampfPlatzZu;
  const t=setInterval(()=>{if(!PLATZ.warteBis||!box.isConnected)return clearInterval(t);if(Date.now()>PLATZ.warteBis){clearInterval(t);PLATZ.warteBis=0;kampfPlatzWarte(`${tierInfo(tier).name} hat nicht geantwortet.`)}},500)}
/* Eingehende Herausforderung */
let kampfFrageEl=null;
function kampfFrageZu(){kampfFrageEl?.remove();kampfFrageEl=null}
function kampfFrage(f){PLATZ.frageId=f.id;kampfFrageZu();kampfPlatzZu();
  const A=KAMPF_ARTEN[f.art]||{ic:"⚔️",titel:"DUELL"};
  const e=document.createElement("div");e.className="kpz-frage";e.setAttribute("role","alertdialog");
  e.innerHTML=`<div class="kpz-fbox"><div class="kpz-held"><div class="kf-welle"></div><span class="kf-port lebt">${kampfFigur(f.tier)}</span></div>
    <div class="kpz-ftitel"><span>${esc(kampfName(f.tier))}</span> FORDERT DICH HERAUS!</div>
    <div class="kpz-fspiel">${kampfIc(f.art,28)} ${esc(A.titel)}${A.halle?" <small>(länger)</small>":""}</div>
    <div class="kpz-fknoepfe"><button class="kpz-ja" type="button">Annehmen</button><button class="kpz-nein" type="button">Nein danke</button></div>
    <div class="kpz-fzeit"><i></i></div></div>`;
  document.body.append(e);kampfFrageEl=e;
  const antw=async ja=>{kampfFrageZu();try{const {data}=await sb.rpc("kampf_antwort",{p_token:sitzung.token,p_id:f.id,p_ja:ja});
      const k=data?.kampf;if(ja&&k&&k.id&&!KAMPF.aktiv){KAMPF.letzte=k.id;kampfStart({...k,online:true})}else if(ja&&!k)toast("Zu spät – die Herausforderung ist abgelaufen.")}catch(_){}};
  e.querySelector(".kpz-ja").onclick=()=>antw(true);e.querySelector(".kpz-nein").onclick=()=>antw(false);
  setTimeout(()=>{if(kampfFrageEl===e)antw(false)},13000);
}

/* ---------- Lehrer-Ansicht: Karte „Zufallskämpfe“ ---------- */
let kampfLRegel=null,kampfLFehlt=false;
const KAMPF_TAKT={selten:"Selten (≈1 pro Stunde)",normal:"Normal (≈2–3 pro Stunde)",viel:"Viel (≈5 pro Stunde)"};
function kampfLehrerBox(kl){
  const r=kampfLRegel&&kampfLRegel.klasse===kl?kampfLRegel:db.online&&KAMPF_NETZ?{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}:{klasse:kl,...kampfRegelLokal()};
  const nm=t=>t.charAt(0)+t.slice(1).toLowerCase().replace(/-(.)/g,(m,c)=>"-"+c.toUpperCase());
  const art=(a,x)=>`<label class="kfl-art" style="--f:${x.farbe||"#f2643b"}"><input type="checkbox" data-art="${a}" ${r.arten?.[a]!==false?"checked":""}><i></i>${nm(x.titel)}</label>`;
  /* 07.12.2026 neu gestaltet: Schalter oben, Spielarten als Farb-Chips, Aktionen mit Symbolen, Test gegen den COM klein unten */
  return`<details class="block kfl kfl2" id="kfl" open><summary><h2 style="display:inline">Zufallskämpfe</h2> <span class="chip ${r.an?"good":""}">${r.an?"an":"aus"}</span></summary>
    ${!KAMPF_NETZ?`<div class="msg no" style="margin-top:10px">Zufallskämpfe und Herausfordern laufen auf diesem Gerät gegen den COM. Live-Duelle zwischen Geräten sind nicht aktiv.</div>`:kampfLFehlt?`<div class="msg no" style="margin-top:10px">Die Datenbank-Ergänzung fehlt noch. Bis dahin gibt es Kämpfe nur in der Vorschau (gegen den COM).</div>`:""}
    <p class="kfl-intro">Nach einem geschafften Teil kann ein kurzer Kampf aufpoppen (30–80 Sekunden): Duell oder alle gegen einen Boss. Ohne Note, kein Chat. Nie in den ersten 10 und letzten 5 Minuten.</p>
    <div class="kfl-schalt${r.an?" an":""}"><button class="kfl-an" id="kfl-an" role="switch" aria-checked="${!!r.an}"><i></i><span><b>${r.an?"Kämpfe sind an":"Kämpfe sind aus"}</b><small>${r.an?"Tippen zum Ausschalten":"Tippen zum Einschalten"}</small></span></button>
      <label class="kfl-takt"><small>Wie oft?</small><select id="kfl-takt" aria-label="Wie oft">${Object.entries(KAMPF_TAKT).map(([k,t])=>`<option value="${k}" ${r.takt===k?"selected":""}>${t}</option>`).join("")}</select></label></div>
    <h3 class="kfl-h">Spielarten</h3>
    <div class="kfl-arten">${Object.entries(KAMPF_ARTEN).filter(([,x])=>!x.halle).map(([a,x])=>art(a,x)).join("")}</div>
    <h3 class="kfl-h">Spielhalle <small>(nur Herausfordern, erst nach der Stunde)</small></h3>
    <div class="kfl-arten">${Object.entries(KAMPF_ARTEN).filter(([,x])=>x.halle).map(([a,x])=>art(a,x)).join("")}</div>
    <label class="kfl-art kfl-platz" style="--f:#6b34c4"><input type="checkbox" data-art="platz" ${r.arten?.platz!==false?"checked":""}><i></i>Herausfordern auf dem Spielplatz<small>nach geschaffter Station</small></label>
      <h3 class="kfl-h">Jetzt sofort</h3>
    <div class="kfl-jetzt"><button class="kfl-akt boss" id="kfl-boss" ${KAMPF_NETZ?"":"disabled"}><span>${KFL_IC.boss}</span><b>Boss für alle</b><small>alle Angemeldeten kämpfen zusammen</small></button>
      <button class="kfl-akt stopp" id="kfl-stopp" ${KAMPF_NETZ?"":"disabled"}><span>${KFL_IC.stopp}</span><b>Alle Kämpfe stoppen</b><small>laufende Kämpfe enden sofort</small></button></div>
    <div class="kfl-test-box"><span>Selbst ausprobieren gegen den COM:</span>${Object.entries(KAMPF_ARTEN).map(([a,x])=>`<button class="kfl-test" data-test="${a}" style="--f:${x.farbe||"#f2643b"}">${nm(x.titel)}</button>`).join("")}</div>
    <div id="kfl-live" class="kfl-live"></div></details>`}
const KFL_IC={boss:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M6 14a10 10 0 0 1 20 0v6l-3 3-3-2-4 3-4-3-3 2-3-3z" fill="#8a5bd6" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M8 8L5 3l6 3M24 8l3-5-6 3" fill="#ffc531" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="2.6" fill="#fff"/><circle cx="20" cy="14" r="2.6" fill="#fff"/><circle cx="12.5" cy="14.5" r="1.2" fill="#1f2340"/><circle cx="19.5" cy="14.5" r="1.2" fill="#1f2340"/></svg>',
  stopp:'<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M11 3h10l8 8v10l-8 8H11l-8-8V11z" fill="#e5482c" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="14" width="12" height="4" rx="1.5" fill="#fff"/></svg>'};
async function kampfLehrerLaden(kl){if(!db.online||!sb||!KAMPF_NETZ){
  const neu={klasse:kl,...kampfRegelLokal()},anders=JSON.stringify(neu)!==JSON.stringify(kampfLRegel)||kampfLFehlt;
  kampfLRegel=neu;kampfLFehlt=false;if(anders){const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}return}
  try{const {data,error}=await sb.from("kampf_regel").select("*").eq("klasse",kl).maybeSingle();if(error)throw error;
    const neu=data||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
    const anders=JSON.stringify(neu)!==JSON.stringify(kampfLRegel)||kampfLFehlt;kampfLRegel=neu;kampfLFehlt=false;
    if(anders){const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}
    const heute=new Date();heute.setHours(0,0,0,0);
    const {data:kf}=await sb.from("kaempfe").select("art,erstellt,start,teilnehmer,ergebnis").eq("klasse",kl).gte("erstellt",heute.toISOString()).order("erstellt",{ascending:false}).limit(60);
    const live=$("#kfl-live");if(live&&kf){const jetzt=Date.now(),lauf=kf.filter(k=>jetzt-new Date(k.start)<70000);
      live.innerHTML=`<b>Heute ${kf.length} ${kf.length===1?"Kampf":"Kämpfe"}</b>${lauf.length?" · Gerade: "+lauf.map(k=>`${esc((KAMPF_ARTEN[k.art]?.titel)||"")}: ${(k.teilnehmer||[]).map(t=>esc(tierInfo(t.tier).name)).join(k.art==="boss"?", ":" gegen ")}`).join(" · "):""}`}
  }catch(e){if(!kampfLFehlt){kampfLFehlt=true;const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}}}
async function kampfRegelSpeichern(kl,aend){
  if(!db.online||!KAMPF_NETZ){lsSet("if5-kampfregel",{...kampfRegelLokal(),...aend});const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}return}
  const r={...(kampfLRegel||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}),...aend,klasse:kl};
  try{const {error}=await sb.from("kampf_regel").upsert({klasse:kl,an:r.an,takt:r.takt,arten:r.arten,geaendert:new Date().toISOString()});if(error)throw error;
    kampfLRegel=null;await kampfLehrerLaden(kl);toast(aend.an===true?"Kämpfe sind an.":aend.an===false?"Kämpfe sind aus.":"Gespeichert.")}
  catch(e){toast("Hat nicht geklappt: "+(e.message||e))}}
let kampfLTimer=null;
function kampfLehrerAktiv(kl,nurKnoepfe){const b=$("#kfl");if(!b)return;
  b.ontoggle=()=>lsSet("if5-kfl-offen",b.open);
  const r=()=>kampfLRegel||(db.online?{an:false,takt:"normal",arten:{}}:kampfRegelLokal());
  $("#kfl-an").onclick=()=>kampfRegelSpeichern(kl,{an:!r().an});
  $("#kfl-takt").onchange=e=>kampfRegelSpeichern(kl,{takt:e.target.value});
  b.querySelectorAll("[data-art]").forEach(c=>c.onchange=()=>{const a={...(r().arten||{})};a[c.dataset.art]=c.checked;
    if(!Object.keys(KAMPF_ARTEN).some(k=>a[k]!==false)){c.checked=true;return toast("Mindestens eine Kampfart muss an bleiben.")}
    kampfRegelSpeichern(kl,{arten:a})});
  $("#kfl-boss").onclick=async()=>{try{const {error}=await sb.rpc("kampf_boss_alle",{p_klasse:kl});if(error)throw error;toast("Boss kommt! Alle angemeldeten Kinder steigen in 15 Sekunden ein.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  $("#kfl-stopp").onclick=async()=>{try{const {error}=await sb.rpc("kampf_stopp",{p_klasse:kl});if(error)throw error;toast("Alle Kämpfe gestoppt.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  b.querySelectorAll("[data-test]").forEach(x=>x.onclick=()=>kampfCom(x.dataset.test,"Fuchs"));
  if(!nurKnoepfe){kampfLehrerLaden(kl);clearInterval(kampfLTimer);kampfLTimer=setInterval(()=>{if($("#kfl")&&!document.hidden)kampfLehrerLaden(kl);else if(!$("#kfl"))clearInterval(kampfLTimer)},10000)}
}

