// Existing subject scores remain untouched. Proposals only, never automatic release.
export function grade(p){return p>=90?1:p>=80?2:p>=65?3:p>=50?4:p>=25?5:6}
const clamp=v=>Math.max(0,Math.min(100,v));
export function proposal(level,s,m,b,c){if(!m)return null;let knowledge=null,process=null,done=false,possible=0,actual=0,why='',time=null;
const x=m['l'+level];if(!x)return null;
if(level===1){done=Array.isArray(s.level1_completed)&&s.level1_completed.every(Boolean);possible=done?100:Number(x.possible||0);actual=s.level1_points??0;if(possible>0)knowledge=clamp(100*actual/possible);if(x.attempts>0&&x.errors!=null)process=clamp(100*(1-Math.min(x.attempts,x.errors)/x.attempts));why='Fachpunkte enthalten bereits Abzüge für unterstützte Lösungen. Versuche werden als eigener Prozessindikator gewertet.';}
if(level===2){done=s.morse_task===24;possible=done?100:Number(x.possible||0);actual=s.morse_points??0;if(possible>0)knowledge=clamp(100*actual/possible);if(x.actions>0)process=clamp(100*(1-(x.extra_errors||0)/x.actions));why='Fachpunkte berücksichtigen die Erstantwort. Zusätzlich zählen nur sicher nachweisbare weitere Fehlversuche (konservative Untergrenze), nicht jeder erste Fehler erneut.';}
if(level===3||level===4){const r=level===3?b:c;done=x.exam===10;const task=r?.task??0;if(x.errors!=null&&task+x.errors>0)process=100*task/(task+x.errors);if(x.exam>0){actual=x.exam_points??0;possible=2*x.exam;knowledge=clamp(100*actual/possible);why='Fachleistung aus Wissenscheck; Prozess aus Übungsaufgaben und Fehlversuchen.';}else{knowledge=process;process=null;why='Vorläufig nur auf Grundlage der Übungsversuche; Wissenscheck noch nicht bewertet.';}}
if(knowledge==null)return null;
const base=(80*knowledge+(process==null?0:15*process))/(80+(process==null?0:15));
if(level!==1&&done&&x.full_time===true&&x.seconds>=60)time=x.seconds<=3600?100:Math.max(0,100-(x.seconds-3600)/18);
const pts=Math.round(clamp(time==null?base:Math.max(base,base*.95+time*.05)));
return{level,points:pts,grade:grade(pts),knowledge:Math.round(knowledge),process:process==null?null:Math.round(process),time:time==null?null:Math.round(time),done,actual,possible,why};}
