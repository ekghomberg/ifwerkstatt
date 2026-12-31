import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html#v/s/passwort');await pg.wait_for_timeout(800)
        async def geh(i):
            await pg.click(f'.steps i[data-sp="{i}"]');await pg.wait_for_timeout(600);await pg.evaluate("document.querySelector('#loesung')?.remove()")
        ok={}
        async def gel(i): ok[i]=await pg.evaluate("window._ctx.geloest")
        async def ziehe(a,bb):
            A=await a.bounding_box();B=await bb.bounding_box()
            await pg.mouse.move(A['x']+A['width']/2,A['y']+A['height']/2);await pg.mouse.down()
            for s in range(1,13):await pg.mouse.move(A['x']+A['width']/2+(B['x']+B['width']/2-A['x']-A['width']/2)*s/12,A['y']+A['height']/2+(B['y']+B['height']/2-A['y']-A['height']/2)*s/12)
            await pg.mouse.up()
        await geh(0)
        for z in "2580": await pg.click(f'.hr-tasten button[data-z="{z}"]')
        await pg.wait_for_timeout(4000);await pg.fill('#hri','abcdefghijkl');await pg.click('#hrlos');await pg.wait_for_timeout(3500)
        await pg.screenshot(path='/tmp/x0.png')
        await pg.fill('#hri','Mein!Hund7tanzt#Eis');await pg.click('#hrlos');await pg.wait_for_timeout(3500);await gel(0)
        for i,K in [(1,[0,1,0,0,1,0,0,1]),(15,[0,1,0,0,1,0,1])]:
            await geh(i)
            for w in K: await pg.keyboard.press('ArrowRight' if w else 'ArrowLeft');await pg.wait_for_timeout(800)
            await gel(i)
        await geh(3)
        st=await pg.evaluate("Object.fromEntries(['abc','Tiger7Mo','Tiger7Mond','Tiger7!Mond#Eis','hund12','Sonne7!','Blau#Hund7','TigerMond7!'].map(k=>[k,pwStufe(knackzeit(k)[0])]))")
        print(st)
        for k,s in st.items():
            await ziehe(pg.locator(f'.ks-pw[data-k="{k}"]'),pg.locator(f'.ks-zone[data-s="{s}"]'));await pg.wait_for_timeout(700)
        await gel(3)
        for i in (5,21):
            await geh(i);await pg.fill('#kli','Mein!Hund7Bello');await pg.click('#klok');await pg.wait_for_timeout(500);await gel(i)
        await geh(6)
        for s in range(2):
            n=await pg.locator('.sm5-w').count()
            for j in range(n): await pg.click(f'.sm5-w[data-i="{j}"]');await pg.wait_for_timeout(120)
            await pg.wait_for_timeout(2300)
        await gel(6)
        for i,pw in [(7,"Ie2EaT!"),(9,"ASsL3SF."),(18,"MBAi5PpW!")]:
            await geh(i);await pg.fill('#sti',pw+"x");await pg.click('#stok');await pg.wait_for_timeout(300);await pg.fill('#sti',pw);await pg.click('#stok');await pg.wait_for_timeout(500);await gel(i)
        await geh(10)
        for j in [4,0,1,2,3]: await pg.click(f'.hd-k[data-i="{j}"]');await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(800);await pg.screenshot(path='/tmp/x7.png');await gel(10)
        for i,n in [(11,4),(19,3)]:
            await geh(i)
            for s in range(n):
                if s==0: await pg.click('.hc-a[data-i="1"]');await pg.wait_for_timeout(400)
                await pg.click('.hc-a[data-i="0"]');await pg.wait_for_timeout(1900)
                await pg.click('.hc-weiter',force=True);await pg.wait_for_timeout(300)
            await gel(i)
        await geh(12)
        for d in ["kopf","zettel","handy","etui"]: await pg.click(f'.wz-d[data-id="{d}"]');await pg.wait_for_timeout(400)
        await gel(12)
        await geh(13);await pg.click('#sbh');await pg.wait_for_timeout(5300)
        for a in ["spiel","mail","chat","schule"]:
            await ziehe(pg.locator('.sb5-k').first,pg.locator(f'.sb5-app[data-id="{a}"]'));await pg.wait_for_timeout(700)
        await pg.screenshot(path='/tmp/x10.png');await gel(13)
        await geh(20);await pg.click('#paz',force=True);await pg.wait_for_timeout(300);await pg.click('.pa-m >> nth=0');await pg.click('.pa-m[data-id="pw"]');await pg.wait_for_timeout(300)
        await pg.fill('#pa1','Blau#Hund7');await pg.fill('#pa2','Rot!Fuchs7tanzt');await pg.fill('#pa3','Rot!Fuchs7tanzt');await pg.click('#paok');await pg.wait_for_timeout(500);await gel(20)
        # Duell 2,17
        for i in (2,17):
            await geh(i)
            n=await pg.evaluate("_ctx&&1")
            for r in range(5):
                if await pg.evaluate("window._ctx.geloest"):break
                ks=await pg.eval_on_selector_all('.du-karte b','e=>e.map(x=>x.textContent)')
                if not ks:break
                st=await pg.evaluate("k=>k.map(x=>knackzeit(x)[0])",ks)
                await pg.click(f'.du-karte[data-i="{0 if st[0]>=st[1] else 1}"]');await pg.wait_for_timeout(4600)
            await gel(i)
        await geh(4)
        for z in ["wort","zahl","zeichen","gross","wort","wort","zahl","zeichen"]:
            if await pg.evaluate("window._ctx.geloest"):break
            await pg.click(f'.mx-z[data-id="{z}"]');await pg.wait_for_timeout(800)
        await gel(4)
        await geh(8);await pg.click('#sah',force=True);await pg.wait_for_timeout(6500)
        satz=await pg.evaluate("document.querySelector('.sa-zettel b').textContent")
        await pg.fill('#sai',await pg.evaluate("s=>pwAusSatz(s)",satz));await pg.click('#saok');await pg.wait_for_timeout(400);await gel(8)
        await geh(14);await pg.fill('#zfp','Mond7!Eis#Bahn');await pg.click('#zfok');await pg.wait_for_timeout(500)
        code=await pg.evaluate("document.querySelector('.zf-push span').textContent.replace(' ','')")
        await pg.fill('#zfc',code);await pg.click('#zfok');await pg.wait_for_timeout(2300);await pg.click('#zfja');await pg.wait_for_timeout(300);await pg.click('#zfnein');await pg.wait_for_timeout(400);await gel(14)
        await geh(16)
        for j in [0,1,2,5]: await pg.click(f'.hd-k[data-i="{j}"]');await pg.wait_for_timeout(300)
        await gel(16)
        # Profi-Teile 23–26 (seit 09.12.2026)
        await geh(22)
        for w in [0,1,0,0,1,0,0,1]: await pg.keyboard.press('ArrowRight' if w else 'ArrowLeft');await pg.wait_for_timeout(800)
        await gel(22)
        await geh(23)
        for pw,shot in [("katzekatzekatze",0),("Sonne7Sonne7",0),("fussball",1)]:
            await pg.fill('#pdki',pw);await pg.wait_for_timeout(200)
            if shot: await pg.screenshot(path='/tmp/x_platz_falsch.png')
            if pw=="fussball":
                assert await pg.evaluate("document.querySelector('#pdkok').disabled")
                await pg.fill('#pdki','Fu7!ball#Xy');await pg.wait_for_timeout(200)
                assert await pg.evaluate("document.querySelector('#pdki').value.length")==11
            await pg.click('#pdkok');await pg.wait_for_timeout(2200)
        await gel(23)
        await geh(24)
        for j in [0,1,3,4,6]: await pg.click(f'.hd-k[data-i="{j}"]');await pg.wait_for_timeout(300)
        await gel(24)
        await geh(25)
        for s_,r in enumerate([0,1,0,1]):
            await pg.click(f'.hc-a[data-i="{1-r}"]');await pg.wait_for_timeout(300)
            await pg.click(f'.hc-a[data-i="{r}"]');await pg.wait_for_timeout(1900)
            await pg.click('.hc-weiter',force=True);await pg.wait_for_timeout(300)
        await gel(25)
        print(sorted(ok.items()),len(ok),errs);await b.close()
asyncio.run(main())
