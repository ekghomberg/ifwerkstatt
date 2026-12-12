// Live suggestions only. No changes to released grades or stored scores.
export function grade(p){return p>=90?1:p>=80?2:p>=65?3:p>=50?4:p>=25?5:6}
const clamp=v=>Math.max(0,Math.min(100,v));
const num=v=>v==null||v===''||!Number.isFinite(Number(v))||Number(v)<0?null:Number(v);
export function proposal(level,s,m,b,c){const x=m?.['l'+level];if(!x||level<1||level>4)return null;let knowledge=null,process=null,done=false,possible=0,actual=0,why='',time=null,attempts=null,errors=null;
if(level===1){done=Array.isArray(s.level1_completed)&&s.level1_completed.length>0&&s.level1_completed.every(Boolean);possible=done?100:Number(x.possible||0);actual=s.level1_points??0;attempts=num(x.attempts);errors=num(x.assessment_errors);why='Fachpunkte aus den Aufgaben; Arbeitsqualität aus Prüfversuchen ohne Bonusspielfehler.';}
if(level===2){done=s.morse_task===24;possible=done?100:Number(x.possible||0);actual=s.morse_points??0;attempts=num(x.actions);errors=num(x.errors);why='Fachpunkte bewerten die Erstantwort; die Fehlerquote bewertet separat den Arbeitsprozess. Prüfaktionen können auch Überspringen enthalten. Kein zusätzlicher pauschaler Fehlerabzug.';}
if(level===3||level===4){const r=level===3?b:c;done=x.exam===10;const task=num(r?.task);errors=num(x.errors);if(task!=null&&errors!=null)attempts=task+errors;if(x.exam>0){actual=x.exam_points??0;possible=2*x.exam;why='Fachleistung aus Wissenscheck; Arbeitsqualität aus Übungsversuchen. Fehler im Wissenscheck zählen nur zur Fachleistung.';}else why='Vorläufig nur Arbeitsqualität aus Übungen; Fachleistung wird erst im Wissenscheck ermittelt.';}
if(possible>0)knowledge=clamp(100*actual/possible);
if(attempts>0&&errors!=null&&errors<=attempts)process=clamp(100*(attempts-errors)/attempts);
if(knowledge==null&&process==null)return null;
const base=((knowledge==null?0:70*knowledge)+(process==null?0:30*process))/((knowledge==null?0:70)+(process==null?0:30));
const seconds=num(level===1?x.assessment_seconds:x.seconds),reliable=x.full_time===true&&seconds!=null&&seconds>=60;
if(done&&reliable&&knowledge!=null&&knowledge>=80&&process!=null&&process>=90&&attempts>=5)time=Math.max(0,Math.min(5,5*(3600-seconds)/1800));
const pts=Math.round(clamp(base+(time??0)));
const flags=[];
if(attempts>=5&&process!=null&&process>=90)flags.push({icon:'🎯',text:'Zielgerichtete Prüfversuche'});
if(time>0)flags.push({icon:'⚡',text:'Sorgfältig und zügig gearbeitet'});
if(errors>=5&&process!=null&&process<=65)flags.push({icon:'🔄',text:'Viele Fehlversuche – Arbeitsweise besprechen'});
if(reliable&&seconds<600&&attempts>=10&&process!=null&&process<=50)flags.push({icon:'⚠',text:'Kurze beobachtete Arbeitszeit bei hoher Fehlerquote – persönlich prüfen; kein Täuschungsnachweis'});
if(reliable&&seconds>=2700&&attempts>=5&&process!=null&&process>=90)flags.push({icon:'🐢',text:'Sorgfältig bei längerer Arbeitszeit – kein Zeitabzug'});
return {level,points:pts,grade:grade(pts),knowledge:knowledge==null?null:Math.round(knowledge),process:process==null?null:Math.round(process),time:time==null?null:Math.round(time*100)/100,done,actual,possible,why,attempts,errors,seconds,reliable,flags};}
