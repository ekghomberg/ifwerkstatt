/* ===== Klassen-Quiz: gemeinsame Teile für Tafel und Kinder-Seite (08.12.2026) =====
   Datenbank: dieselbe Supabase wie Info5/Info7, aber eigene Tabellen quiz_* (siehe supabase/2026-12-08-quiz.sql).
   Gespeichert werden nur frei gewählte Spitznamen; Räume löschen sich nach einem Tag. */
const QZ_DB={url:"https://dvlvqtegkiqcrrryvptf.supabase.co",key:"sb_publishable_qlfHN92uscV60EW0-yCQBA_V9FZPvZm"};
async function qzRpc(fn,args){
  if(!QZ_DB.url || !QZ_DB.key) throw new Error("Online-Quiz nicht erreichbar.");
  const r=await fetch(`${QZ_DB.url}/rest/v1/rpc/info5_${fn}`,{method:"POST",cache:"no-store",
    headers:{"Content-Type":"application/json",apikey:QZ_DB.key,Authorization:"Bearer "+QZ_DB.key},body:JSON.stringify(args)});
  if(!r.ok)throw new Error(fn+" "+r.status);
  return r.json();
}
const $q=s=>document.querySelector(s);
const qEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Antwort-Felder: eigene Formen und Farben der Spielwelt */
const QZ_FORM=[
  {n:"Stern",c:"#e5532a",svg:'<path d="M20 3l4.9 10.4 11.4 1.4-8.4 7.8 2.2 11.3L20 28.3 9.9 33.9l2.2-11.3-8.4-7.8 11.4-1.4z"/>'},
  {n:"Tropfen",c:"#2f6fd6",svg:'<path d="M20 3C20 3 8 17.5 8 25.5a12 12 0 0 0 24 0C32 17.5 20 3 20 3z"/>'},
  {n:"Mond",c:"#7b4fd0",svg:'<path d="M25 4A16.5 16.5 0 1 0 36.5 28 13 13 0 0 1 25 4z"/>'},
  {n:"Blatt",c:"#11896a",svg:'<path d="M6 35C5 16 16 5 35 5c1 19-10 30-29 30z"/><path d="M8 33 24 17" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>'}
];
const qForm=(k,px=40,farbig=false)=>`<svg class="q-form" viewBox="0 0 40 40" width="${px}" height="${px}" aria-hidden="true" style="color:${farbig?"#fff":QZ_FORM[k].c}" fill="${farbig?QZ_FORM[k].c:"#fff"}" stroke="${farbig?"#1f2340":"none"}" stroke-width="${farbig?2:0}">${QZ_FORM[k].svg}</svg>`;

/* Figuren aus Info5 (00-figuren.js) */
const QZ_FIGUREN=["Fuchs","Panda","Löwe","Tiger","Pinguin","Eule","Hai","Delfin","Adler","Wolf","Drache","Dino","Krake","Otter","Zebra","Igel"];
const qFigur=(n,px=48)=>(typeof figurBild==="function"&&figurBild(n,px))||figurBild("Fuchs",px);

/* Gezeichnete Symbole (keine Emojis) */
const QZ_IC={
  ton:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  stumm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  voll:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  haken:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 10 18 20 6.5"/></svg>',
  kreuz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  blitz:'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M13.5 2 5 13.5h6L9.5 22 19 9.5h-6z" fill="#ffc531" stroke="#1f2340" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  person:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>',
  pfeil:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
  zurueck:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H6M11 6l-6 6 6 6"/></svg>',
  stift:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/></svg>',
  krone:'<svg viewBox="0 0 60 40"><path d="M4 36 8 10 20 22 30 4 40 22 52 10 56 36z" fill="#ffc531" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="27" r="4" fill="#e5532a" stroke="#1f2340" stroke-width="2"/></svg>',
  uhr:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  muell:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};

/* Spitznamen: kurze Sperrliste, den Rest sieht die Lehrkraft und kann Namen entfernen */
const QZ_SPERRE=["arsch","fick","fuck","hure","hurensohn","nazi","hitler","wichser","spast","behindert","schlampe","penis","vagina","sex","nutte","bitch","opfer","schwuchtel","fotze","kacke","scheiß","scheiss","missgeburt","porno","idiot","dumm","hs"];
function qzNameOk(n){const s=n.toLowerCase().normalize("NFKD").replace(/[^a-zäöüß0-9]/g,"");
  return !QZ_SPERRE.some(w=>w.length<3?s===w:s.includes(w))}

/* ===== Ton: eigene kleine Musik (Web Audio), nur auf der Tafel ===== */
const Ton={ac:null,mg:null,an:localStorage.getItem("quiz-ton")!=="aus",art:null,iv:null,next:0,step:0,
  init(){if(this.ac)return;try{this.ac=new (window.AudioContext||window.webkitAudioContext)();this.mg=this.ac.createGain();this.mg.gain.value=.55;this.mg.connect(this.ac.destination)}catch(e){}},
  wecken(){this.init();if(this.ac&&this.ac.state==="suspended")this.ac.resume()},
  setzen(an){this.an=an;localStorage.setItem("quiz-ton",an?"an":"aus");if(this.mg)this.mg.gain.value=an?.55:0},
  t(f,when,d=.18,type="triangle",v=.08,f2){if(!this.ac)return;const o=this.ac.createOscillator(),g=this.ac.createGain();
    o.type=type;o.frequency.setValueAtTime(f,when);if(f2)o.frequency.exponentialRampToValueAtTime(f2,when+d);
    g.gain.setValueAtTime(0.0001,when);g.gain.exponentialRampToValueAtTime(v,when+.012);g.gain.exponentialRampToValueAtTime(.0001,when+d);
    o.connect(g).connect(this.mg);o.start(when);o.stop(when+d+.05)},
  rausch(when,d=.06,v=.05,hp=6000){if(!this.ac)return;const n=Math.floor(this.ac.sampleRate*d),b=this.ac.createBuffer(1,n,this.ac.sampleRate),x=b.getChannelData(0);
    for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=this.ac.createBufferSource(),f=this.ac.createBiquadFilter(),g=this.ac.createGain();
    f.type="highpass";f.frequency.value=hp;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(this.mg);s.start(when)},
  kick(when,v=.35){this.t(120,when,.22,"sine",v,40)},
  jetzt(){return this.ac?this.ac.currentTime:0},
  musik(art){this.art=art;clearInterval(this.iv);this.iv=null},
  /* Effekte */
  plopp(){this.wecken();const w=this.jetzt();this.t(660,w,.09,"sine",.12,990);this.t(990,w+.07,.12,"sine",.08)},
  tick(hoch){this.wecken();this.t(hoch?1320:880,this.jetzt(),.06,"square",.05)},
  swoosh(){this.wecken();this.t(220,this.jetzt(),.35,"sawtooth",.035,1400);this.rausch(this.jetzt(),.3,.03,2500)},
  gong(){this.wecken();const w=this.jetzt();[196,247,294,392].forEach((f,i)=>this.t(f,w,1.3,"sine",.09-i*.015))},
  richtig(){this.wecken();const w=this.jetzt();[523,659,784,1047].forEach((f,i)=>this.t(f,w+i*.08,.35,"triangle",.1))},
  wirbel(d=2){this.wecken();const w=this.jetzt();for(let i=0;i<d*22;i++)this.rausch(w+i/22,.05,.02+.05*i/(d*22),1800)},
  fanfare(){this.wecken();const w=this.jetzt();[[523,0],[659,.14],[784,.28],[1047,.42],[784,.62],[1047,.76]].forEach(([f,t])=>{this.t(f,w+t,.5,"triangle",.12);this.t(f/2,w+t,.5,"square",.025)});this.kick(w,.4);this.kick(w+.42,.4)}
};
