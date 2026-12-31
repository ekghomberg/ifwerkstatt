# EKGHo: versionierter Mehrdatei-Build der autorisierten Info5-Reihe.
# Die logische Reihenfolge bleibt exakt die des Upstream-Builders.
import hashlib, glob, json, os, re
from pathlib import Path
base=Path('src/base.css').read_text(); stc=''.join(Path('src/'+p).read_text() for p in ['stationen.css','agent.css','weit.css','kampf.css','start.css','welt.css','neu7.css','einstieg.css'])
js=Path('src/app.js').read_text().replace('/*@@DATEN@@*/',Path('src/daten.js').read_text())
marker='/* ---------- Start ---------- */'; teile=js.split(marker)
assert len(teile)==2
module_paths=sorted(glob.glob('src/stationen/*.js'))+['src/agent.js','src/kampf.js','src/welt.js','src/einstieg.js']
modules=[Path(p).read_text()+'\n' for p in module_paths]
stat=''.join(modules)
VER=hashlib.sha1((base+stc+js+stat).encode()).hexdigest()[:10]
FACE='''@font-face{font-family:"Hyperlegible";font-style:normal;font-weight:200 800;font-display:swap;src:url("fonts/ahl-latin.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Hyperlegible";font-style:normal;font-weight:200 800;font-display:swap;src:url("fonts/ahl-latin-ext.woff2") format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Lilita One";font-style:normal;font-weight:400;font-display:swap;src:url("fonts/lilita-latin.woff2") format("woff2")}
@font-face{font-family:"Fredoka";font-style:normal;font-weight:500;font-display:swap;src:url("fonts/fredoka-latin-500.woff2") format("woff2")}
@font-face{font-family:"Fredoka";font-style:normal;font-weight:600;font-display:swap;src:url("fonts/fredoka-latin-600.woff2") format("woff2")}
@font-face{font-family:"Fredoka";font-style:normal;font-weight:700;font-display:swap;src:url("fonts/fredoka-latin-700.woff2") format("woff2")}
@font-face{font-family:"Hyperlegible Mono";font-style:normal;font-weight:200 800;font-display:swap;src:url("fonts/ahm-latin.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
'''

out=Path('build');out.mkdir(exist_ok=True)
for old in out.glob('bundle-*.js'):old.unlink()
(out/'styles.css').write_text(FACE.replace('url("fonts/','url("../fonts/')+base+stc)
# Split only at source-file boundaries; scripts share the original classic-script global scope.
chunks=[teile[0].replace('__VERSION__',VER)]
for m in modules:
    if len((chunks[-1]+m).encode('utf-8'))>430000:chunks.append(m)
    else:chunks[-1]+=m
chunks.append(marker+teile[1].replace('__VERSION__',VER))
bundles=[]
for i,chunk in enumerate(chunks):
    f=f'bundle-{i}.js';(out/f).write_text(chunk);bundles.append('build/'+f)
def page(pref='',teacher=False):
    title='Informatik 5 · Lehrkraft' if teacher else 'Informatik 5'
    manifest='manifest-lehrer.webmanifest' if teacher else 'manifest.webmanifest'
    tags='\n'.join(f'<script src="{pref}{x}?v={VER}"></script>' for x in bundles)
    portal_head='''<style>
.portal-header{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px clamp(14px,3vw,30px);background:#163b52;color:#fff;box-shadow:0 2px 12px rgba(17,45,62,.16)}
.portal-brand{display:flex;align-items:center;gap:11px;min-width:170px}.portal-mark{display:grid;place-items:center;width:39px;height:39px;border-radius:12px;background:#d9ecf4;color:#163b52;font:750 15px system-ui,sans-serif;letter-spacing:-.04em}.portal-brand strong{display:block;font:700 17px/1.1 system-ui,sans-serif}.portal-brand small{display:block;margin-top:3px;color:#d4e4eb;font:500 11px/1.2 system-ui,sans-serif;letter-spacing:.04em}
.portal-controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap;justify-content:flex-end}.portal-tab,.portal-logout{min-height:40px;padding:9px 14px;border:1px solid rgba(255,255,255,.32);border-radius:11px;background:transparent;color:#fff;font:650 14px system-ui,sans-serif;cursor:pointer}.portal-tab[aria-selected="true"]{background:#fff;color:#163b52;border-color:#fff}.portal-logout{margin-left:5px;border-color:#f1d8d1;color:#fff1ed}.portal-tab:focus-visible,.portal-logout:focus-visible{outline:3px solid #ffd873;outline-offset:2px}
.portal-controls[hidden],.portal-first[hidden],#app[hidden]{display:none!important}
#app{min-height:calc(100vh - 60px)}.portal-first{padding:0;background:#f4f7f8}.portal-first iframe{display:block;width:100%;height:calc(100vh - 60px);height:calc(100dvh - 60px);min-height:620px;border:0;background:#f4f7f8}
@media(max-width:620px){.portal-header{align-items:flex-start;flex-direction:column;gap:9px;padding:10px 12px}.portal-controls{width:100%;justify-content:stretch}.portal-tab{flex:1;padding:8px 9px;font-size:13px}.portal-logout{margin-left:0}.portal-first iframe{min-height:calc(100svh - 105px)}}
</style>'''
    portal_body='''<header class="portal-header" aria-label="Lehrkräfteportal">
<div class="portal-brand"><span class="portal-mark" aria-hidden="true">EK</span><div><strong>Lehrkräfteportal</strong><small>INFORMATIK · KLASSE 5</small></div></div>
<nav class="portal-controls" id="portalControls" role="tablist" aria-label="Reihe auswählen" hidden>
<button type="button" class="portal-tab" id="portalInfo5" role="tab" aria-controls="app" aria-selected="true">Info 5</button>
<button type="button" class="portal-tab" id="portalErste" role="tab" aria-controls="firstSeriesPanel" aria-selected="false">Meine erste Reihe</button>
<button type="button" class="portal-logout" id="portalLogout">Abmelden</button>
</nav>
</header>'''
    portal_first='''<section class="portal-first" id="firstSeriesPanel" hidden aria-label="Lehrkräfteansicht Meine erste Reihe"><iframe id="firstSeriesFrame" title="Lehrkräfteansicht Meine erste Reihe" loading="lazy"></iframe></section>'''
    portal_script='''<script>
(()=>{
  const controls=document.getElementById("portalControls"),app=document.getElementById("app"),panel=document.getElementById("firstSeriesPanel"),frame=document.getElementById("firstSeriesFrame"),info5=document.getElementById("portalInfo5"),erste=document.getElementById("portalErste");
  if(!controls)return;
  let reloading=false;
  function show(which){const old=which==="erste";app.hidden=old;panel.hidden=!old;info5.setAttribute("aria-selected",String(!old));erste.setAttribute("aria-selected",String(old));if(old&&!frame.dataset.loaded){frame.src="../../?reihe=erste";frame.dataset.loaded="1"}const hash=old?"#erste":"#info5";if(location.hash!==hash)history.replaceState(null,"",location.pathname+location.search+hash)}
  function authenticated(){controls.hidden=false;if(location.hash==="#erste")show("erste");else show("info5")}
  function loggedOut(){if(reloading)return;reloading=true;controls.hidden=true;frame.src="about:blank";panel.hidden=true;app.hidden=false;setTimeout(()=>location.reload(),0)}
  info5.addEventListener("click",()=>show("info5"));erste.addEventListener("click",()=>show("erste"));
  document.getElementById("portalLogout").addEventListener("click",async()=>{try{await db.lAbmelden()}catch(e){alert("Abmelden war gerade nicht möglich. Bitte versuche es noch einmal.");return}loggedOut()});
  window.addEventListener("if5-teacher-authenticated",authenticated);window.addEventListener("if5-teacher-logged-out",loggedOut);
  window.addEventListener("storage",e=>{if(e.key==="sb-dvlvqtegkiqcrrryvptf-auth-token"&&!e.newValue)loggedOut()});
  window.addEventListener("hashchange",()=>{if(!controls.hidden)show(location.hash==="#erste"?"erste":"info5")});
})();
</script>'''
    if not teacher: portal_head=portal_body=portal_first=portal_script=''
    return f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="theme-color" content="#1F44C8">
<link rel="manifest" href="{pref}{manifest}">
<link rel="icon" href="{pref}favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="{pref}icon.svg">
<link rel="apple-touch-icon" href="{pref}apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{title}">
<link rel="stylesheet" href="{pref}build/styles.css?v={VER}">
{portal_head}
</head>
<body>
{portal_body}
<main id="app"></main>
{portal_first}
{portal_script}
<script src="{pref}vendor/supabase.js"></script>
{tags}
</body>
</html>
'''
Path('index.html').write_text(page())
Path('version.txt').write_text(VER+'\n')
Path('lehrer').mkdir(exist_ok=True)
Path('lehrer/index.html').write_text(page('../',True))
Path('404.html').write_text('<!doctype html><meta charset="utf-8"><title>Informatik 5</title><p>Seite nicht gefunden. <a href="/ifwerkstatt/info5/">Zu Informatik 5</a></p>\n')
# Cache module assets in the app's own cache. Never touch other Werkstatt caches.
sw=Path('sw.js'); content=sw.read_text()
core=["./","index.html","lehrer/","manifest-lehrer.webmanifest","manifest.webmanifest","icon.svg","favicon.ico","fonts/ahl-latin.woff2","fonts/ahl-latin-ext.woff2","fonts/ahm-latin.woff2","fonts/lilita-latin.woff2","fonts/fredoka-latin-500.woff2","fonts/fredoka-latin-600.woff2","fonts/fredoka-latin-700.woff2","vendor/supabase.js",f"build/styles.css?v={VER}"]+[f"{x}?v={VER}" for x in bundles]
content,n=re.subn(r'const CACHE="[^"]+";',f'const CACHE="ekghomberg-ifwerkstatt-info5-{VER}";',content);assert n==1
content,n=re.subn(r'const CORE=\[[^\n]*\];','const CORE='+json.dumps(core,separators=(',',':'))+';',content);assert n==1
sw.write_text(content)
print(VER, 'Bundles:',len(bundles))
