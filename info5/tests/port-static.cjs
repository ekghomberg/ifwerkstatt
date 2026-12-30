const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.dirname(__dirname);const files=fs.readdirSync(path.join(root,'build')).filter(x=>/^bundle-\d+\.js$/.test(x)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
const local=new Map(),session=new Map();
const storage=m=>({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),clear:()=>m.clear()});
const location={hostname:'localhost',pathname:'/ifwerkstatt/info5/',hash:'#v',search:'',origin:'http://localhost:8765',replace:()=>{}};
const document={addEventListener:()=>{},querySelector:()=>null,querySelectorAll:()=>[],body:{dataset:{}},documentElement:{style:{setProperty:()=>{}}}};
const context={console,location,document,navigator:{},localStorage:storage(local),sessionStorage:storage(session),history:{replaceState:()=>{}},setTimeout:()=>0,clearTimeout:()=>{},setInterval:()=>0,clearInterval:()=>{},addEventListener:()=>{},crypto:require('node:crypto').webcrypto,Math,Date,JSON,TextEncoder,TextDecoder,URL,URLSearchParams,atob,btoa,matchMedia:()=>({matches:false,addEventListener:()=>{}}),innerWidth:1366,innerHeight:768,requestAnimationFrame:()=>0,cancelAnimationFrame:()=>{}};
context.window=context;context.self=context;vm.createContext(context);
// The final startup chunk starts DOM rendering and timers; definitions before it are tested as actual classic scripts.
for(const f of files.slice(0,-1)){vm.runInContext(fs.readFileSync(path.join(root,'build',f),'utf8'),context,{filename:f})}
const result=vm.runInContext(`(()=>{const active=STATIONEN.filter(s=>stationAktiv(s)&&!s.spiel&&Number.isFinite(s.nr)&&s.nr>=1&&s.nr<=17);
const sample={id:'test',schritte:[{punkte:10},{punkte:10}]};return {active:active.map(s=>({id:s.id,nr:s.nr,teile:s.schritte.length,punkte:maxPunkte(s)})),all:STATIONEN.length,online:CLOUD,full:bewertung(sample,{fertig:true,punkte:{0:10,1:10}}),empty:bewertung(sample,{punkte:{}}),manual:bewertung(sample,{fertig:true,punkte:{0:10,1:10},lnote:'3'}),partial:bewertung(sample,{punkte:{0:10}}),mild:mild(60),root:APP_WURZEL}})()`,context);
assert.equal(result.online,false,'Test build must never reach source DB');
assert.equal(new Set(result.active.map(s=>s.nr)).size,17,'All 17 numbered stations required');
assert.ok(result.active.every(s=>s.teile>0&&s.punkte>0));
assert.equal(result.full.note,'1+');
assert.equal(result.empty.note,'–');
assert.equal(result.manual.note,'3');
assert.equal(result.partial.vorl,true);
assert.equal(result.mild,73);
assert.equal(result.root,'/ifwerkstatt/info5/');
console.log(JSON.stringify({activeStations:result.active.length,numberedStations:new Set(result.active.map(s=>s.nr)).size,registeredModules:result.all,activeParts:result.active.reduce((a,s)=>a+s.teile,0),online:result.online,grading:'full / empty / manual / partial / leniency OK',nestedRoute:result.root},null,2));
