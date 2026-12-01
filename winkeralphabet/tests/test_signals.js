// Pure-functional smoke test without a browser or external dependencies.
const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
let code=fs.readFileSync(require('node:path').join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf('function setup(){'));
code=code.replace('const config=window.IW_CONFIG||{};','const config={};');
code += '\n globalThis.TEST={RAW,DIRS,expected,key,pointsOf,VARIANTS,WORDS,signalSvg,blank,normalizedState};';
const ctx={console,globalThis:{},document:{querySelector(){}}};vm.createContext(ctx);vm.runInContext(code,ctx);
const {RAW,expected,key,pointsOf,VARIANTS,WORDS,blank,signalSvg}=ctx.globalThis.TEST;
assert.equal(Object.keys(RAW).length,26);
assert.equal(new Set(Object.values(RAW).map(x=>key(...x))).size,26,'Each letter must have unique pose');
assert.equal(expected('A'),'S+SW');assert.equal(expected('R'),'E+W');assert.equal(expected('U'),'NE+NW');
for(const [l,p] of Object.entries(RAW)){assert.equal(p.length,2);assert.notEqual(p[0],p[1]);assert.ok(signalSvg(...p).includes('<svg'));}
for(const v of VARIANTS){assert.equal(v.signals.length,4);assert.equal(v.words.length,3);}
assert.equal(WORDS.join(','),'HALLO,CODE,SCHULE');
const s=blank();assert.equal(pointsOf(s,0),0);s.m2={q1:'b',q2:'nein',q3:'regel'};
for(const l of VARIANTS[0].signals)s.m3.submitted[l]=expected(l);
for(const w of WORDS)s.m4.submitted[w]=[...w].map(expected);
VARIANTS[0].words.forEach((w,i)=>s.m6.answers['w'+(i+1)]=w);
assert.equal(pointsOf(s,0),100);s.m3.assisted.A=true;assert.equal(pointsOf(s,0),95);
s.m4.assisted.HALLO=true;assert.equal(pointsOf(s,0),85);
s.m6.assisted.w3=true;assert.equal(pointsOf(s,0),70);
console.log('OK: 26 unique flag poses, all variants, 100-point grading, assisted scoring.');