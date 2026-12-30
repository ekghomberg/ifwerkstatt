/* ===== Tier-Porträts für Informatik 5 (Talib 06.12.: „bei WP7 sind die Figuren richtig gelungen – bei den 5ern auch, ohne die Tiere zu wechseln“) =====
   Gleicher Stil wie Info7: rundes Abzeichen, Brustbild, flache Farben, dunkle Kontur (#1f2340), für Klasse 5 etwas freundlicher.
   figurBild(name) liefert das SVG; ohne Porträt fällt alles auf das Emoji aus TIERE zurück. Jedes Kind behält sein Tier. */
const TB_K='stroke="#1f2340" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const TB_D="#1f2340";
/* freundliche Augen mit Glanzpunkt */
const tbAugen=(x,y,a,{r=2.8,f=TB_D,weiss=false,brau=false}={})=>{const e=cx=>`${weiss?`<circle cx="${cx}" cy="${y}" r="${r+2}" fill="#fff" ${TB_K} stroke-width="1.5"/>`:""}<circle cx="${cx}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${cx+r*.35}" cy="${y-r*.4}" r="${r*.38}" fill="#fff"/>`;
  return e(x)+e(x+a)+(brau?`<path d="M${x-4} ${y-5.5}l7 1.5M${x+a+4} ${y-5.5}l-7 1.5" ${TB_K} stroke-width="2.2"/>`:"")};
const tbWangen=(y=40,a=24,x=20)=>`<circle cx="${x}" cy="${y}" r="3" fill="#ff7a8a" opacity=".45"/><circle cx="${x+a}" cy="${y}" r="3" fill="#ff7a8a" opacity=".45"/>`;
const tbSchultern=(f,extra="")=>`<path d="M6 66c2-12 12-17 26-17s24 5 26 17z" fill="${f}" ${TB_K}/>${extra}`;
const tbKopf=(f,rx=16,ry=14,cy=33)=>`<ellipse cx="32" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${TB_K}/>`;
const tbSchnauze=(f,cy=40,rx=8,ry=6)=>`<ellipse cx="32" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${TB_K} stroke-width="1.6"/>`;
const tbNase=(y=37,f=TB_D,b=3.4)=>`<path d="M${32-b} ${y}h${b*2}q0 3-${b} 3.6q-${b}-.6-${b}-3.6z" fill="${f}" ${TB_K} stroke-width="1.2"/>`;
const tbMund=(y=41)=>`<path d="M28.5 ${y}q1.75 2 3.5 0q1.75 2 3.5 0" fill="none" ${TB_K} stroke-width="1.5"/>`;
const tbOhrSpitz=(f,i)=>`<path d="M18 26L14 9l13 9z" fill="${f}" ${TB_K}/><path d="M46 26l4-17-13 9z" fill="${f}" ${TB_K}/>${i?`<path d="M18.5 21l-2-8 6.5 4.5z" fill="${i}"/><path d="M45.5 21l2-8-6.5 4.5z" fill="${i}"/>`:""}`;
const tbOhrRund=(f,i,r=6,y=21,x=19)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${TB_K}/><circle cx="${64-x}" cy="${y}" r="${r}" fill="${f}" ${TB_K}/>${i?`<circle cx="${x}" cy="${y}" r="${r*.5}" fill="${i}"/><circle cx="${64-x}" cy="${y}" r="${r*.5}" fill="${i}"/>`:""}`;
const tbOhrLang=(f,i,w=-28)=>`<g transform="rotate(${w} 21 20)"><ellipse cx="21" cy="14" rx="4.5" ry="10" fill="${f}" ${TB_K}/>${i?`<ellipse cx="21" cy="15" rx="2.2" ry="6.5" fill="${i}"/>`:""}</g><g transform="rotate(${-w} 43 20)"><ellipse cx="43" cy="14" rx="4.5" ry="10" fill="${f}" ${TB_K}/>${i?`<ellipse cx="43" cy="15" rx="2.2" ry="6.5" fill="${i}"/>`:""}</g>`;
const tbSaeuger=({fell,hell,ohr,nase=TB_D,schulter,davor="",danach="",augen={},sn=[8,6],wangen=true,mund=true})=>
  davor+ohr+tbSchultern(schulter||fell)+tbKopf(fell)+danach+(hell?tbSchnauze(hell,40,sn[0],sn[1]):"")+tbNase(37,nase)+(mund?tbMund(41):"")+tbAugen(25,30,14,augen)+(wangen?tbWangen(37,28,18):"");
const FIGUREN={
  Fuchs:{bg:"#19b48f",svg:tbSaeuger({fell:"#f2843b",schulter:"#e06a26",ohr:tbOhrSpitz("#f2843b","#1f2340"),
    danach:`<path d="M16 34c4 0 10 2 16 10 6-8 12-10 16-10-1 7-7 13-16 13s-15-6-16-13z" fill="#fff8ee" ${TB_K} stroke-width="1.6"/>`,sn:[0,0]}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"")},
  Panda:{bg:"#8a5bd6",svg:tbOhrRund(TB_D,"",6.5)+tbSchultern("#2b2f4a",`<path d="M22 49c3 4 7 6 10 6s7-2 10-6" fill="#fff" ${TB_K} stroke-width="1.6"/>`)+tbKopf("#fff")
    +`<ellipse cx="24.5" cy="31" rx="4.8" ry="6" transform="rotate(25 24.5 31)" fill="${TB_D}"/><ellipse cx="39.5" cy="31" rx="4.8" ry="6" transform="rotate(-25 39.5 31)" fill="${TB_D}"/>`
    +`<circle cx="25" cy="30.5" r="2.2" fill="#fff"/><circle cx="39" cy="30.5" r="2.2" fill="#fff"/><circle cx="25.5" cy="30.5" r="1.2" fill="${TB_D}"/><circle cx="38.5" cy="30.5" r="1.2" fill="${TB_D}"/>`
    +tbNase(37)+tbMund(41)+tbWangen(38,28,18)},
  Löwe:{bg:"#2f6fd6",svg:`<path d="M32 7l5 5 7-2 2 7 7 2-2 7 5 6-5 6 2 7-7 2-2 7-7-2-5 5-5-5-7 2-2-7-7-2 2-7-5-6 5-6-2-7 7-2 2-7 7 2z" fill="#d9662b" ${TB_K}/>`
    +tbSaeuger({fell:"#ffc25a",hell:"#fff1c4",schulter:"#d9662b",ohr:tbOhrRund("#ffc25a","#e09a3a",4.5,20,21),sn:[8.5,6]})},
  Tiger:{bg:"#19b48f",svg:tbSaeuger({fell:"#f28a2e",hell:"#fff",schulter:"#e0761e",ohr:tbOhrRund("#f28a2e","#fff",5,21,20),
    danach:`<path d="M32 19v6M27 20l1.5 4M37 20l-1.5 4M16.5 30h5M16.5 35h4M47.5 30h-5M47.5 35h-4" ${TB_K} stroke-width="2.2"/>`})},
  Koala:{bg:"#ffc531",svg:`<circle cx="16" cy="23" r="9" fill="#9a98b0" ${TB_K}/><circle cx="48" cy="23" r="9" fill="#9a98b0" ${TB_K}/><circle cx="16" cy="23" r="5" fill="#f1eef8"/><circle cx="48" cy="23" r="5" fill="#f1eef8"/>`
    +tbSchultern("#8a88a0")+tbKopf("#b3b1c6")+`<ellipse cx="32" cy="37" rx="4.6" ry="6" fill="#3a3550" ${TB_K} stroke-width="1.6"/><ellipse cx="31" cy="34.5" rx="1.4" ry="1" fill="#fff" opacity=".6"/>`
    +tbAugen(24,30,16)+tbWangen(40,24,20)},
  Pinguin:{bg:"#2f9bd6",svg:tbSchultern("#262a45",`<path d="M22 66c0-8 4-14 10-14s10 6 10 14z" fill="#fff" ${TB_K} stroke-width="1.6"/>`)
    +`<ellipse cx="32" cy="32" rx="17" ry="16" fill="#262a45" ${TB_K}/><path d="M32 25c-4-5-12-4-12 4 0 8 5 14 12 16 7-2 12-8 12-16 0-8-8-9-12-4z" fill="#fff"/>`
    +tbAugen(26,31,12)+`<path d="M28 36h8l-4 5z" fill="#ffa62b" ${TB_K} stroke-width="1.5"/>`+tbWangen(39,22,21)},
  Eule:{bg:"#8a5bd6",svg:`<path d="M15 22l2-12 8 8M49 22l-2-12-8 8" fill="#a0612d" ${TB_K}/>`+tbSchultern("#8a4f22",`<path d="M24 56l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3" fill="none" stroke="#f3d7a8" stroke-width="1.6"/>`)
    +tbKopf("#b8733a",17,15)+`<circle cx="25" cy="31" r="7" fill="#f3d7a8" ${TB_K} stroke-width="1.6"/><circle cx="39" cy="31" r="7" fill="#f3d7a8" ${TB_K} stroke-width="1.6"/>`
    +`<circle cx="25" cy="31" r="4.2" fill="#ffc531"/><circle cx="39" cy="31" r="4.2" fill="#ffc531"/>`+tbAugen(25,31,14,{r:2.4})+`<path d="M29.5 37h5l-2.5 5z" fill="#ffa62b" ${TB_K} stroke-width="1.4"/>`},
  Hai:{bg:"#ffc531",svg:`<path d="M30 3l10 14H24z" fill="#5f86c4" ${TB_K}/>`+tbSchultern("#4a6fb0")+`<ellipse cx="32" cy="33" rx="19" ry="16" fill="#6f95d0" ${TB_K}/>`
    +`<path d="M15 38c4 7 10 10 17 10s13-3 17-10c-5 2-11 3-17 3s-12-1-17-3z" fill="#fff" ${TB_K} stroke-width="1.6"/><path d="M21 41l2 2.5 2-2.2 2 2.4 2-2.3 2 2.4 2-2.3 2 2.4 2-2.3 2 2.4 2-2.4" fill="none" stroke="${TB_D}" stroke-width="1.3"/>`
    +tbAugen(23,30,18)+`<path d="M18 22l3 1.5M46 22l-3 1.5" ${TB_K} stroke-width="1.6"/>`},
  Delfin:{bg:"#8a5bd6",svg:`<path d="M30 6c6 2 10 7 10 12H26z" fill="#5fb7e8" ${TB_K}/>`+tbSchultern("#4aa3d8")+`<ellipse cx="32" cy="31" rx="17" ry="15" fill="#6cc3ef" ${TB_K}/>`
    +`<ellipse cx="32" cy="41" rx="10" ry="6" fill="#dff3fc" ${TB_K} stroke-width="1.6"/><path d="M25 41q7 4 14 0" fill="none" ${TB_K} stroke-width="1.6"/>`
    +tbAugen(24,30,16)+`<circle cx="32" cy="20" r="1.4" fill="${TB_D}"/>`+tbWangen(36,28,18)},
  Papagei:{bg:"#19b48f",svg:`<path d="M27 19c-2-8 0-13 4-15 0 5 2 8 4 9 1-5 4-8 8-8-2 4-2 9-4 14z" fill="#ffc531" ${TB_K}/>`+tbSchultern("#2f6fd6",`<path d="M14 66l6-12 6 12M50 66l-6-12-6 12" fill="#19b48f" ${TB_K} stroke-width="1.6"/>`)
    +tbKopf("#e8412c",16,15)+`<ellipse cx="25" cy="30" rx="6" ry="5" fill="#fff" ${TB_K} stroke-width="1.4"/><ellipse cx="39" cy="30" rx="6" ry="5" fill="#fff" ${TB_K} stroke-width="1.4"/>`
    +tbAugen(25,30,14,{r:2.3})+`<path d="M27 35c0-3 2.5-4 5-4s5 1 5 4c0 5-3 9-5 10 0-3-1.5-4-3-4.5-1.3-.5-2-2.5-2-5.5z" fill="#3a3550" ${TB_K} stroke-width="1.5"/><path d="M28 34.5c1-1.8 2.5-2.3 4-2.3s3 .5 4 2.3" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>`},
  Adler:{bg:"#2f9bd6",svg:tbSchultern("#7a4a24",`<path d="M10 66l8-12 4 6 4-8 6 8 6-8 4 8 4-6 8 12z" fill="#8f5a2c" ${TB_K} stroke-width="1.6"/>`)
    +`<path d="M15 33c0-11 8-18 17-18s17 7 17 18c0 4-1 8-4 11l-2 6H21l-2-6c-3-3-4-7-4-11z" fill="#fff" ${TB_K}/>`
    +`<path d="M26 34c0-3 3-5 6-5s9 2 9 6c0 5-4 9-7 11 1-3 0-5-2-6-3-1-6-3-6-6z" fill="#ffc531" ${TB_K} stroke-width="1.6"/>`
    +tbAugen(23,28,16,{r:2.5,brau:true})},
  Wolf:{bg:"#8a5bd6",svg:tbSaeuger({fell:"#8e93b0",schulter:"#767b98",ohr:tbOhrSpitz("#8e93b0","#f1eef8"),
    danach:`<path d="M18 33c4 1 9 4 14 10 5-6 10-9 14-10-1 8-6 14-14 14s-13-6-14-14z" fill="#e8e9f2" ${TB_K} stroke-width="1.6"/><path d="M32 19v8" stroke="#6a6f8c" stroke-width="3" stroke-linecap="round"/>`,sn:[0,0]}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"")},
  Bär:{bg:"#19b48f",svg:tbSaeuger({fell:"#a0663a",hell:"#e8c49a",schulter:"#8a5530",ohr:tbOhrRund("#a0663a","#e8c49a",6.5,20,19),sn:[8.5,6.5]})},
  Igel:{bg:"#ffc531",svg:`<path d="M8 40l3-8-5-5 7-3-2-8 8 1 1-8 7 4 5-6 5 6 7-4 1 8 8-1-2 8 7 3-5 5 3 8z" fill="#6b4a2e" ${TB_K}/>`
    +tbSchultern("#5a3d24")+`<ellipse cx="32" cy="37" rx="13" ry="11" fill="#f0d2a8" ${TB_K}/>`+`<circle cx="32" cy="40" r="2.8" fill="${TB_D}"/><circle cx="31.2" cy="39.2" r=".8" fill="#fff"/>`
    +tbAugen(26,34,12,{r:2.3})+tbWangen(41,20,22)},
  Otter:{bg:"#2f9bd6",svg:tbSaeuger({fell:"#8a5a34",hell:"#f2dcc0",schulter:"#74482a",ohr:tbOhrRund("#8a5a34","#5e3a20",3.6,23,18),sn:[11,7.5],
    danach:``}).replace(/(<path d="M28\.5 41)/,`<path d="M18 40h7M18 43l7-1M46 40h-7M46 43l-7-1" stroke="${TB_D}" stroke-width="1.1" stroke-linecap="round"/>$1`)},
  Leopard:{bg:"#8a5bd6",svg:tbSaeuger({fell:"#f6c453",hell:"#fff7df",schulter:"#e8b23e",ohr:tbOhrRund("#f6c453","#c98a2a",5,21,20),
    danach:`<g fill="none" stroke="#7a4a1c" stroke-width="1.8" stroke-linecap="round"><path d="M24 22a2 2 0 1 0 3 1M37 21a2 2 0 1 1-2 2M19 32a1.8 1.8 0 1 0 2.5 1M45 32a1.8 1.8 0 1 1-2.5 1M30 19.5h.1M34 25h.1"/></g>`})},
  Hirsch:{bg:"#19b48f",svg:`<path d="M22 20c-3-6-6-8-10-9M17 15c-1-3 0-6 1-8M14 12c-3-1-5 0-7 2M42 20c3-6 6-8 10-9M47 15c1-3 0-6-1-8M50 12c3-1 5 0 7 2" fill="none" stroke="#8a5a34" stroke-width="3.2" stroke-linecap="round"/>`
    +tbSaeuger({fell:"#c07a45",hell:"#f2dcc0",schulter:"#a8653a",ohr:tbOhrLang("#c07a45","#f2c7a8",-62),
    danach:`<circle cx="23" cy="20" r="1.2" fill="#fff"/><circle cx="41" cy="21" r="1.2" fill="#fff"/>`})},
  Gecko:{bg:"#ffc531",svg:tbSchultern("#2e9e5b",`<circle cx="22" cy="58" r="2" fill="#a6e07a"/><circle cx="42" cy="60" r="2" fill="#a6e07a"/>`)
    +`<ellipse cx="32" cy="36" rx="18" ry="13" fill="#46c26f" ${TB_K}/><circle cx="22" cy="25" r="7.5" fill="#46c26f" ${TB_K}/><circle cx="42" cy="25" r="7.5" fill="#46c26f" ${TB_K}/>`
    +tbAugen(22,25,20,{r:4.2,weiss:true})+`<path d="M20 39q12 8 24 0" fill="none" ${TB_K} stroke-width="1.8"/><circle cx="29" cy="33" r="1" fill="${TB_D}"/><circle cx="35" cy="33" r="1" fill="${TB_D}"/>`
    +`<circle cx="18" cy="35" r="1.6" fill="#a6e07a"/><circle cx="46" cy="36" r="1.6" fill="#a6e07a"/>`+tbWangen(40,30,17)},
  Krokodil:{bg:"#8a5bd6",svg:tbSchultern("#3c8a4a",`<path d="M22 50l3 4 3-4 3 4 3-4 3 4 3-4 3 4" fill="none" stroke="#a6e07a" stroke-width="1.8"/>`)
    +`<circle cx="23" cy="20" r="6.5" fill="#4fae5e" ${TB_K}/><circle cx="41" cy="20" r="6.5" fill="#4fae5e" ${TB_K}/>`
    +`<path d="M14 28c0-6 8-9 18-9s18 3 18 9v12c0 5-8 8-18 8s-18-3-18-8z" fill="#4fae5e" ${TB_K}/>`+tbAugen(23,20,18,{r:3.2,weiss:true})
    +`<path d="M15 38q17 6 34 0" fill="none" ${TB_K} stroke-width="1.8"/><path d="M20 39.5l1.5 3 1.5-2.6M42 39.5l1.5 2.6 1.5-3M30 41l2 3 2-3" fill="#fff" ${TB_K} stroke-width="1.2"/>`
    +`<circle cx="28" cy="28" r="1.2" fill="${TB_D}"/><circle cx="36" cy="28" r="1.2" fill="${TB_D}"/>`},
  Känguru:{bg:"#2f9bd6",svg:tbSaeuger({fell:"#d08a4e",hell:"#f6dcbc",schulter:"#b87440",ohr:tbOhrLang("#d08a4e","#f2b8a0",-18),sn:[9,7]})},
  Dino:{bg:"#f2643b",svg:`<path d="M20 22l2-8 5 6 5-9 5 9 5-6 2 8z" fill="#ffc531" ${TB_K}/>`+tbSchultern("#2aa58a",`<path d="M24 54c2 3 5 4 8 4s6-1 8-4" fill="none" stroke="#bff0d8" stroke-width="2"/>`)
    +`<ellipse cx="32" cy="34" rx="18" ry="15" fill="#34c09c" ${TB_K}/><path d="M17 38q15 9 30 0" fill="none" ${TB_K} stroke-width="1.8"/><path d="M24 40.5l1.5 2.6 1.5-2.2M37 40.5l1.5 2.2 1.5-2.6" fill="#fff" ${TB_K} stroke-width="1.2"/>`
    +tbAugen(24,29,16,{r:3})+`<circle cx="29" cy="35" r="1" fill="${TB_D}"/><circle cx="35" cy="35" r="1" fill="${TB_D}"/>`+tbWangen(36,32,16)},
  Drache:{bg:"#ffc531",svg:`<path d="M20 22l-6-13 11 7M44 22l6-13-11 7" fill="#fff1c4" ${TB_K}/>`+tbSchultern("#7a3fc0",`<path d="M8 58l8-8 4 6M56 58l-8-8-4 6" fill="#b48cf0" ${TB_K} stroke-width="1.6"/>`)
    +`<path d="M15 32c0-11 8-17 17-17s17 6 17 17c0 6-2 9-4 11l-2 6H21l-2-6c-2-2-4-5-4-11z" fill="#9a5ce0" ${TB_K}/>`
    +`<path d="M22 40c2 5 6 8 10 8s8-3 10-8z" fill="#d9c2ff" ${TB_K} stroke-width="1.6"/><circle cx="28.5" cy="43" r="1.1" fill="${TB_D}"/><circle cx="35.5" cy="43" r="1.1" fill="${TB_D}"/>`
    +tbAugen(24.5,30,15,{r:2.8,brau:true})+`<path d="M29 18l3-4 3 4" fill="#ffc531" ${TB_K} stroke-width="1.4"/>`},
  Zebra:{bg:"#f2643b",svg:`<path d="M24 16c2-6 5-9 8-10 3 1 6 4 8 10" fill="${TB_D}" ${TB_K}/>`+tbOhrLang("#fff","#f2b8c4",-35)+tbSchultern("#fff",`<path d="M12 60l8-6M18 64l6-8M52 60l-8-6M46 64l-6-8" stroke="${TB_D}" stroke-width="2.6" stroke-linecap="round"/>`)
    +`<path d="M18 30c0-9 6-15 14-15s14 6 14 15v8c0 6-6 10-14 10s-14-4-14-10z" fill="#fff" ${TB_K}/>`
    +`<path d="M19 26l6 1M18.5 31l5 .5M45 26l-6 1M45.5 31l-5 .5M28 17l1.5 5M36 17l-1.5 5" stroke="${TB_D}" stroke-width="2.4" stroke-linecap="round"/>`
    +`<ellipse cx="32" cy="41" rx="10" ry="6.5" fill="#4a4e70" ${TB_K} stroke-width="1.6"/><circle cx="28" cy="40" r="1.3" fill="#fff"/><circle cx="36" cy="40" r="1.3" fill="#fff"/>`+tbAugen(25,31,14)},
  Eichhörnchen:{bg:"#2f9bd6",svg:`<path d="M48 64c10-4 14-14 12-24-2-9-10-13-16-10 6 2 8 8 6 14-2 7-8 10-10 20z" fill="#e2702e" ${TB_K}/>`
    +tbSaeuger({fell:"#ee8a3c",hell:"#fff1dc",schulter:"#d8692a",ohr:`<path d="M17 25l-1-14 4-3 1 4 6 9zM47 25l1-14-4-3-1 4-6 9z" fill="#ee8a3c" ${TB_K}/>`,sn:[8,6]})},
  Fledermaus:{bg:"#ffc531",svg:`<path d="M2 60c4-10 10-14 18-14-2 4-1 8 2 10-6-1-10 1-12 6-2-3-5-4-8-2zM62 60c-4-10-10-14-18-14 2 4 1 8-2 10 6-1 10 1 12 6 2-3 5-4 8-2z" fill="#4a3a7a" ${TB_K}/>`
    +`<path d="M18 28L12 5l15 13zM46 28l6-23-15 13z" fill="#5c4a90" ${TB_K}/><path d="M18 22l-3-11 7 6zM46 22l3-11-7 6z" fill="#c9a6ff"/>`
    +tbSchultern("#4a3a7a")+tbKopf("#6a57a3",15,13,34)+tbAugen(25,32,14,{r:3})+`<path d="M29 38q3 2.5 6 0" fill="none" ${TB_K} stroke-width="1.5"/><path d="M29.5 38.5l1 2.5 1-2M34.5 38.5l-1 2.5-1-2" fill="#fff" stroke="${TB_D}" stroke-width=".8"/>`+tbWangen(37,26,19)},
  Schwan:{bg:"#2f6fd6",svg:tbSchultern("#f6f5fb",`<path d="M16 66c2-6 6-10 10-11M48 66c-2-6-6-10-10-11" fill="none" stroke="#c9c6dc" stroke-width="1.6"/>`)
    +`<path d="M25 50c0-6 2-9 2-14" fill="none" stroke="#1f2340" stroke-width="13" stroke-linecap="round"/><path d="M25 50c0-6 2-9 2-14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`
    +`<ellipse cx="31" cy="28" rx="12" ry="11" fill="#fff" ${TB_K}/><path d="M38 26c4-1 9 0 11 3-3 2-8 3-11 2z" fill="#ff8a2b" ${TB_K} stroke-width="1.6"/><path d="M36 24c2 0 3 2 3 4s-1 3-3 3z" fill="${TB_D}"/>`
    +`<circle cx="31" cy="25" r="2.4" fill="${TB_D}"/><circle cx="31.8" cy="24.2" r=".8" fill="#fff"/><circle cx="27" cy="31" r="2.5" fill="#ff7a8a" opacity=".4"/>`},
  Krake:{bg:"#19b48f",svg:`<g fill="#e35a9a" ${TB_K}><path d="M12 64c0-10 4-16 8-18 1 6-3 10-2 18z"/><path d="M22 66c-1-10 2-16 6-18 1 6-2 11 0 18z"/><path d="M42 66c1-10-2-16-6-18-1 6 2 11 0 18z"/><path d="M52 64c0-10-4-16-8-18-1 6 3 10 2 18z"/></g>`
    +`<g fill="#ffc2dd"><circle cx="17" cy="58" r="1.3"/><circle cx="25" cy="60" r="1.3"/><circle cx="39" cy="60" r="1.3"/><circle cx="47" cy="58" r="1.3"/></g>`
    +`<path d="M13 34c0-14 9-24 19-24s19 10 19 24c0 9-8 15-19 15s-19-6-19-15z" fill="#f06aa8" ${TB_K}/><circle cx="24" cy="20" r="2.2" fill="#ffc2dd"/><circle cx="40" cy="17" r="1.6" fill="#ffc2dd"/>`
    +tbAugen(24,33,16,{r:3.6,weiss:true})+`<path d="M28 41q4 3 8 0" fill="none" ${TB_K} stroke-width="1.6"/>`+tbWangen(39,30,17)},
  Skorpion:{bg:"#8a5bd6",svg:`<path d="M44 48c8-4 10-14 6-22-3-6-9-8-14-6" fill="none" stroke="#1f2340" stroke-width="8" stroke-linecap="round"/><path d="M44 48c8-4 10-14 6-22-3-6-9-8-14-6" fill="none" stroke="#e8973a" stroke-width="5" stroke-linecap="round"/>`
    +`<path d="M36 20l-6-4 1 7z" fill="#c23b2e" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M6 30c0-6 4-9 8-9l2 4-4 2 5 2c0 4-3 7-7 7-3 0-4-3-4-6zM58 30c0-6-4-9-8-9l-2 4 4 2-5 2c0 4 3 7 7 7 3 0 4-3 4-6z" fill="#f0a64a" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M14 36l6 6M50 36l-6 6" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M14 36l6 6M50 36l-6 6" stroke="#f0a64a" stroke-width="2.6" stroke-linecap="round"/>`
    +tbSchultern("#d07f28")+`<ellipse cx="32" cy="40" rx="13" ry="11" fill="#f0a64a" ${TB_K}/>`+tbAugen(26,38,12,{r:2.6})+`<path d="M29 44q3 2 6 0" fill="none" ${TB_K} stroke-width="1.5"/>`},
  Pferd:{bg:"#ffc531",svg:tbOhrSpitz("#9a5a2e","#d99a6a")+tbSchultern("#84492a")+`<path d="M22 14c4-4 10-5 14-2-2 2-3 4-3 7" fill="${TB_D}" ${TB_K}/>`
    +`<path d="M20 28c0-9 5-14 12-14s12 5 12 14v10c0 7-5 11-12 11s-12-4-12-11z" fill="#a8643a" ${TB_K}/><path d="M24 14c-1 6 1 10 4 12" fill="none" stroke="#3a2a40" stroke-width="3" stroke-linecap="round"/>`
    +`<ellipse cx="32" cy="42" rx="10" ry="7" fill="#e6b58a" ${TB_K} stroke-width="1.6"/><ellipse cx="28.5" cy="42" rx="1.4" ry="2" fill="${TB_D}"/><ellipse cx="35.5" cy="42" rx="1.4" ry="2" fill="${TB_D}"/>`
    +`<path d="M32 18l-2.5 4h5z" fill="#fff"/>`+tbAugen(25,28,14)},
  Dachs:{bg:"#19b48f",svg:tbOhrRund("#7a7a90","#4a4e70",4,23,18)+tbSchultern("#6a6a80")+tbKopf("#f6f5fb",16,14,33)
    +`<path d="M22 20c2 6 3 14 4 22-3 0-6-3-7-8-1-6 0-11 3-14zM42 20c-2 6-3 14-4 22 3 0 6-3 7-8 1-6 0-11-3-14z" fill="#2b2f4a"/>`
    +`<path d="M17 26c-1 4 0 9 2 12M47 26c1 4 0 9-2 12" fill="none" stroke="#8e8ea6" stroke-width="3" stroke-linecap="round"/>`
    +`<circle cx="25" cy="31" r="2.6" fill="#fff"/><circle cx="39" cy="31" r="2.6" fill="#fff"/><circle cx="25.4" cy="31" r="1.4" fill="${TB_D}"/><circle cx="38.6" cy="31" r="1.4" fill="${TB_D}"/>`
    +tbNase(38)+tbMund(42)},
  Waschbär:{bg:"#f2643b",svg:tbSaeuger({fell:"#9a98b0",schulter:"#7f7d96",ohr:tbOhrSpitz("#9a98b0","#f1eef8"),
    danach:`<path d="M15 31c3-5 9-6 13-3l4 2 4-2c4-3 10-2 13 3-3 5-8 6-12 4l-5-2-5 2c-4 2-9 1-12-4z" fill="#2b2f4a"/><path d="M24 36c2 5 5 8 8 8s6-3 8-8c-3 1-5 2-8 2s-5-1-8-2z" fill="#f6f5fb" ${TB_K} stroke-width="1.4"/><path d="M28 19c2 2 6 2 8 0" fill="none" stroke="#f6f5fb" stroke-width="2.4" stroke-linecap="round"/>`,
    augen:{r:2.4,f:"#fff"},sn:[0,0],wangen:false}).replace(/<ellipse cx="32" cy="40" rx="0"[^>]*>/,"").replace(/<circle cx="(\d+\.?\d*)" cy="30" r="2.4" fill="#fff"\/><circle cx="[\d.]+" cy="[\d.]+" r="[\d.]+" fill="#fff"\/>/g,`<circle cx="$1" cy="30" r="2.4" fill="#fff"/><circle cx="$1" cy="30" r="1.3" fill="${TB_D}"/>`)},
  Hummer:{bg:"#2f9bd6",svg:`<path d="M27 20C22 12 14 8 6 8M37 20c5-8 13-12 21-12" fill="none" stroke="#c23b2e" stroke-width="1.8" stroke-linecap="round"/>`
    +`<path d="M4 34c0-8 5-12 10-12l1 5-5 1 6 3c0 5-4 8-8 8-3 0-4-2-4-5zM60 34c0-8-5-12-10-12l-1 5 5 1-6 3c0 5 4 8 8 8 3 0 4-2 4-5z" fill="#e8412c" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M14 40l6 4M50 40l-6 4" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M14 40l6 4M50 40l-6 4" stroke="#e8412c" stroke-width="2.6" stroke-linecap="round"/>`
    +tbSchultern("#c9321f",`<path d="M20 56h24M18 61h28" stroke="#9a2416" stroke-width="1.6"/>`)+`<path d="M21 34c0-9 5-14 11-14s11 5 11 14c0 7-5 12-11 12s-11-5-11-12z" fill="#f05a3c" ${TB_K}/>`
    +`<path d="M27 23v-5M37 23v-5" ${TB_K}/>`+tbAugen(27,17,10,{r:2.6,weiss:true})+`<path d="M28 38q4 3 8 0" fill="none" ${TB_K} stroke-width="1.6"/>`+tbWangen(35,20,22)},
  Krabbe:{bg:"#8a5bd6",svg:`<path d="M6 26c-2-7 2-12 7-12l1 5-4 1 6 2c1 5-2 9-6 9-2 0-3-2-4-5zM58 26c2-7-2-12-7-12l-1 5 4 1-6 2c-1 5 2 9 6 9 2 0 3-2 4-5z" fill="#ff7a3c" ${TB_K} stroke-width="1.6"/>`
    +`<path d="M13 31l5 6M51 31l-5 6" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/><path d="M13 31l5 6M51 31l-5 6" stroke="#ff7a3c" stroke-width="2.6" stroke-linecap="round"/>`
    +`<g stroke="#1f2340" stroke-width="2" stroke-linecap="round"><path d="M12 50l-6 5M13 55l-5 6M52 50l6 5M51 55l5 6"/></g>`
    +`<path d="M27 30v-8M37 30v-8" ${TB_K}/><ellipse cx="32" cy="44" rx="20" ry="14" fill="#ff8a4a" ${TB_K}/>`+tbAugen(27,21,10,{r:3,weiss:true})
    +`<path d="M26 46q6 5 12 0" fill="none" ${TB_K} stroke-width="1.8"/>`+tbWangen(44,24,20)}
};
const figurBild=(name,px=48)=>{const f=FIGUREN[name];if(!f)return null;
  return`<svg class="fig-svg" viewBox="0 0 64 64" width="${px}" height="${px}" aria-hidden="true"><defs><clipPath id="tbc"><circle cx="32" cy="32" r="30"/></clipPath></defs>
    <circle cx="32" cy="32" r="30" fill="${f.bg}"/><circle cx="32" cy="26" r="22" fill="#fff" opacity=".14"/><g clip-path="url(#tbc)">${f.svg}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#1f2340" stroke-width="2.5"/></svg>`};
