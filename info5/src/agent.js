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
