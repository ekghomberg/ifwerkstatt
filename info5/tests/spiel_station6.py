import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html#v/s/fake');await pg.wait_for_timeout(800)
        async def geh(i):
            await pg.click(f'.steps i[data-sp="{i}"]');await pg.wait_for_timeout(600);await pg.evaluate("document.querySelector('#loesung')?.remove()")
        ok={}
        async def gel(i): ok[i]=await pg.evaluate("window._ctx.geloest")
        T=await pg.evaluate("STATIONEN.find(s=>s.id==='fake')?STATIONEN.find(s=>s.id==='fake').schritte.length:0")
        for i in [0,18]:
            await geh(i)
            if await pg.locator('#tslos').count(): await pg.click('#tslos');await pg.wait_for_timeout(300)
            for r in range(8):
                if await pg.evaluate("window._ctx.geloest"):break
                for k in range(5):
                    if await pg.locator('.ts6-druck').count():break
                    await pg.click(f'.ts6-s[data-k="{k}"]',force=True);await pg.wait_for_timeout(150)
                await pg.click('.hc-weiter',force=True);await pg.wait_for_timeout(300)
            await gel(i)
        for i in [1,3,6,10,16,19]:
            await geh(i)
            n=await pg.locator('.fj-st[data-i]').count()
            for j in range(n):
                if await pg.evaluate("window._ctx.geloest"):break
                await pg.click(f'.fj-st[data-i="{j}"]');await pg.wait_for_timeout(150)
            await gel(i)
        for i in [2,12]:
            await geh(i)
            for r in range(7):
                if await pg.evaluate("window._ctx.geloest"):break
                i0=await pg.evaluate("window._ctx.daten.lp.i")
                await pg.keyboard.press('ArrowLeft');await pg.wait_for_timeout(700)
                if await pg.evaluate("window._ctx.daten.lp.i")==i0: await pg.keyboard.press('ArrowRight')
                await pg.wait_for_timeout(700)
            await gel(i)
        for i in [4,14]:
            await geh(i)
            for r in range(7):
                if await pg.evaluate("window._ctx.geloest"):break
                await pg.click('#ude');await pg.wait_for_timeout(200)
                if await pg.locator('.ud-url.echt').count()==0:
                    n=await pg.locator('.ud-z').count()
                    for j in range(n):
                        await pg.click(f'.ud-z[data-i="{j}"]');await pg.wait_for_timeout(60)
                        if await pg.locator('.ud-z.falsch').count():break
                await pg.wait_for_timeout(2000)
            await gel(i)
        await geh(5)
        for r in range(60):
            if await pg.evaluate("window._ctx.geloest"):break
            x=pg.locator('.pp-pop:not(.zu) .pp-x')
            if await x.count(): await x.first.click(force=True)
            await pg.wait_for_timeout(250)
        await gel(5)
        for i,n in [(7,3),(13,3)]:
            await geh(i)
            for s in range(n): await pg.click('.hc-a[data-i="0"]',force=True);await pg.wait_for_timeout(1900);await pg.click('.hc-weiter',force=True);await pg.wait_for_timeout(300)
            await gel(i)
        for i in [8,15]:
            await geh(i)
            for r in range(5):
                if await pg.evaluate("window._ctx.geloest"):break
                await pg.click('#fct1',force=True);await pg.click('#fct2',force=True)
                bad=await pg.locator('.fc-erg.schlecht').count()
                await pg.click('.fc-u.fake' if bad else '.fc-u.echt',force=True);await pg.wait_for_timeout(300);await pg.click('.hc-weiter',force=True);await pg.wait_for_timeout(300)
            await gel(i)
        for i in [9,20]:
            await geh(i)
            mix=await pg.evaluate("window._ctx.daten.lp.mix")
            for p_ in range(5):
                ks=[k for k,(a,s) in enumerate(mix) if a==p_]
                for k in ks: await pg.click(f'.mm6-k[data-k="{k}"]');await pg.wait_for_timeout(150)
                await pg.wait_for_timeout(700)
            await gel(i)
        await geh(11)
        for k in range(5): await pg.click('#kbw');await pg.wait_for_timeout(250)
        await pg.click('.kb6-a[data-w="0"]');await pg.click('.kb6-a[data-w="1"]');await pg.wait_for_timeout(300);await gel(11)
        await geh(17);await pg.click('#mbm');await pg.click('#mbs');await pg.wait_for_timeout(500);await pg.click('#mbm');await pg.wait_for_timeout(200)
        await pg.click('.mb-menue button[data-m="melden"]');await pg.click('.mb-menue button[data-m="grund"]');await pg.click('.mb-menue button[data-m="block"]');await pg.wait_for_timeout(300);await gel(17)
        print(T,sorted(ok.items()),len(ok),errs);await b.close()
asyncio.run(main())
