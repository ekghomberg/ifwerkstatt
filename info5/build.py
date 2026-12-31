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
</head>
<body>
<main id="app"></main>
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
