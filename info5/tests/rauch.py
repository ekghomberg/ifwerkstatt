"""Rauchtest: jede Station, jeder Teil wird geöffnet, mit „Lösung zeigen“ gelöst und geprüft.
Schlägt fehl bei JavaScript-Fehlern. Die Laptop-Stationen werden zusätzlich in tests/spiel_*.py komplett durchgespielt.
Aufruf: python3 tests/rauch.py [station-id ...]   (Server muss auf :8765 laufen, siehe tests/alle.sh)"""
import asyncio,sys
from playwright.async_api import async_playwright
URL="http://localhost:8765/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL+"index.html#v");await pg.wait_for_timeout(600)
        ids=sys.argv[1:] or await pg.evaluate("STATIONEN.map(s=>s.id)")
        fehler=[]
        for sid in ids:
            n=await pg.evaluate(f"STATIONEN.find(s=>s.id==='{sid}').schritte.length")
            await pg.goto(URL+f"index.html#v/s/{sid}");await pg.wait_for_timeout(500)
            for i in range(n):
                e0=len(errs)
                await pg.click(f'.steps i[data-sp="{i}"]');await pg.wait_for_timeout(350)
                ok=await pg.evaluate("""(()=>{const c=window._ctx;if(!c)return 'kein ctx';if(!c.loesung)return 'ohne';try{c.loesung()}catch(e){return 'Fehler in loesung: '+e.message}return 'ok'})()""")
                await pg.wait_for_timeout(500)
                if ok=='ok': ok=await pg.evaluate("""(()=>{const c=window._ctx;try{if(!c.geloest&&c.pruefer)c.pruefer()}catch(e){return 'Fehler in pruefer: '+e.message}return 'ok'})()""")
                await pg.wait_for_timeout(600)
                if ok=='ohne': ok='ok'   # „nicht gelöst“ nach loesung() ist bei Aufgaben mit mehreren Runden normal – geprüft werden nur Abstürze
                if ok!='ok' or len(errs)>e0: fehler.append(f"{sid} Teil {i+1}: {ok} {errs[e0:]}")
            print(f"{sid}: {n} Teile geprüft",flush=True)
        await pg.goto(URL+"lehrer/");await pg.goto(URL+"index.html#lehrer");await pg.wait_for_timeout(800)
        if errs: fehler.append("JS-Fehler: "+"; ".join(errs[:5]))
        await b.close()
        print("\n".join(fehler) if fehler else "ALLES OK")
        sys.exit(1 if fehler else 0)
asyncio.run(main())
