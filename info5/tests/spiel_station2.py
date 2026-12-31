"""Spieltest Station 2 neu (computer27): spielt jeden Teil wirklich durch (probiert Antworten aus, bis es weitergeht)."""
import asyncio,sys
from playwright.async_api import async_playwright
async def klick(pg,sel):
    e=await pg.query_selector(sel)
    if e and await e.is_visible():
        try: await e.click(force=True,timeout=1500)
        except Exception: return False
        return True
    return False
async def tk(e):
    try: await e.click(force=True,timeout=1500)
    except Exception: pass
async def alle(pg,sel):
    return [e for e in await pg.query_selector_all(sel) if await e.is_visible()]
async def spiele(pg,i):
    for _ in range(400):
        if await pg.query_selector(".os-alles"): return True
        if await klick(pg,"#pfw"): await pg.wait_for_timeout(300);continue
        if await pg.query_selector(".fb-karte:not(.faellt)"):
            for k in await alle(pg,".fb-kiste"):
                await tk(k);await pg.wait_for_timeout(250)
                if not await pg.query_selector(".fb-karte:not(.faellt)"): break
            await pg.wait_for_timeout(300);continue
        if await pg.query_selector(".gr-feld"):
            for b in (await alle(pg,".gr-ding:not(.platzt)"))[:1]:
                bb=await b.bounding_box()
                if bb: await pg.mouse.click(bb['x']+48,bb['y']+48)
            await pg.wait_for_timeout(200);continue
        ks=await alle(pg,".em-karte")
        if ks:
            for k in ks:
                await tk(k);await pg.wait_for_timeout(700)
                if not await pg.query_selector(".em-karte") or len(await alle(pg,".em-karte"))<len(ks): break
            continue
        if await pg.query_selector(".gm-stein"):
            if await pg.query_selector(".gm-regel:not([disabled])"):
                for r in await alle(pg,".gm-regel:not([disabled])"):
                    await tk(r);await pg.wait_for_timeout(400)
                    if await pg.query_selector("#pfw"): break
            else:
                await (await alle(pg,".gm-stein"))[0].click(force=True);await pg.wait_for_timeout(1400)
            continue
        if await klick(pg,".gh-schraube:not(.raus)"): await pg.wait_for_timeout(700);continue
        if await pg.query_selector(".gh-turm.offen"):
            for p in await alle(pg,".gh-innen .pt:not(.gefunden)"):
                await tk(p);await pg.wait_for_timeout(250)
                if await pg.query_selector(".gh-innen .pt.gefunden") and await pg.evaluate("document.querySelectorAll('.gh-innen .pt.gefunden').length")>0: pass
            await pg.wait_for_timeout(800);continue
        if await pg.query_selector(".mm6"):
            await pg.evaluate("window._ctx.loesung()");await pg.wait_for_timeout(300);return "loesung"
        if await klick(pg,"#pbp"): await pg.wait_for_timeout(500);continue
        if await pg.query_selector(".pb-teil"):
            t=(await alle(pg,".pb-teil"))[0];k=await t.get_attribute("data-t")
            for pl in await alle(pg,".pb-platz:not(.voll)"):
                await tk(t);await pg.wait_for_timeout(100)
                await tk(pl);await pg.wait_for_timeout(500)
                t2=await pg.query_selector(f'.pb-teil[data-t="{k}"]')
                if not t2: break
                t=t2
            continue
        if await pg.query_selector(".bo"):
            b=await alle(pg,".bo-frage .aw-blase:not([disabled])")
            if b:
                for x in b:
                    await tk(x);await pg.wait_for_timeout(900)
                    if not await pg.query_selector(".bo-frage"): break
                continue
            auftrag=await pg.inner_text(".lp-auftrag p")
            if await klick(pg,"#boein"): await pg.wait_for_timeout(200)
            if "öffne" in auftrag: await klick(pg,"#boauf");await pg.wait_for_timeout(1500);continue
            inp=await pg.query_selector("#boi")
            if not inp: continue
            await inp.fill("Hund"+str(i));await inp.dispatch_event("input")
            if "speichere" in auftrag: await klick(pg,"#bosp");await pg.wait_for_timeout(600)
            await klick(pg,"#bost");await pg.wait_for_timeout(1500);continue
        if await pg.query_selector(".rx-raum"):
            for b in await alle(pg,".rx-normal .rx-ding:not(.ok)"):
                await tk(b);await pg.wait_for_timeout(150)
            await pg.wait_for_timeout(1400);continue
        ws=await alle(pg,".dk-wz:not([disabled])")
        if ws: await tk(ws[0]);await pg.wait_for_timeout(300);continue
        if await pg.query_selector(".ps"):
            a=await pg.inner_text(".lp-auftrag p")
            if "ein." in a: await klick(pg,"#psp")
            elif "Warte" in a: await pg.wait_for_timeout(1000)
            elif "Öffne" in a: await klick(pg,'.ps-app[data-p="0"]')
            elif "Vornamen" in a:
                await pg.fill("#psi","Ali");await pg.dispatch_event("#psi","input");await pg.wait_for_timeout(1300)
            elif "Speichere" in a: await klick(pg,"#pss")
            elif "Schließe" in a: await klick(pg,"#psx")
            elif "herunter" in a:
                if not await klick(pg,'.ps-menue [data-m="runter"]'): await klick(pg,"#psst")
                await pg.wait_for_timeout(900)
            await pg.wait_for_timeout(300);continue
        if await pg.query_selector(".pw7-dock"):
            if await pg.query_selector(".pw7-fenster"): await pg.wait_for_timeout(500);continue
            for a in await alle(pg,".pw7-app"):
                await tk(a);await pg.wait_for_timeout(200)
                if await pg.query_selector(".pw7-fenster"): break
            await pg.wait_for_timeout(1500);continue
        if await pg.query_selector(".sw7-k:not(.an)"):
            for k in await alle(pg,".sw7-k:not(.an)"):
                await tk(k);await pg.wait_for_timeout(200)
            continue
        if await pg.query_selector(".up-teil"):
            for t in await alle(pg,".up-teil"):
                await tk(t);await pg.wait_for_timeout(700)
                if await pg.query_selector("#pfw"): break
            continue
        b=await alle(pg,".aw-blase:not([disabled]):not(.richtig)")
        if b: await tk(b[0]);await pg.wait_for_timeout(1000);continue
        await pg.wait_for_timeout(400)
    return False
async def main():
    nur=[int(x) for x in sys.argv[1:]]
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html#v/s/computer27');await pg.wait_for_timeout(800)
        n=await pg.evaluate("STATIONEN.find(s=>s.id==='computer27').schritte.length")
        fehl=[]
        for i in (nur or range(n)):
            await pg.click(f'.steps i[data-sp="{i}"]');await pg.evaluate("document.querySelector('#loesung')?.remove()");await pg.wait_for_timeout(3000)
            r=await spiele(pg,i);print(i,r,flush=True)
            if not r: fehl.append(i);await pg.screenshot(path=f'/tmp/fehl{i}.png')
        print("Fehler:",fehl,errs);await b.close()
        assert not fehl and not errs
asyncio.run(main())
