import asyncio,os
from playwright.async_api import async_playwright
KD='k=>document.dispatchEvent(new KeyboardEvent("keydown",{key:k,bubbles:true}))'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1366,'height':768})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html#v/s/tippen');await pg.wait_for_timeout(800)
        async def geh(i):
            await pg.click(f'.steps i[data-sp="{i}"]');await pg.wait_for_timeout(600);await pg.evaluate("document.querySelector('#loesung')?.remove()")
        async def taste(k):
            if k in ('Backspace','Enter') or k.isascii(): await pg.keyboard.press(k) if len(k)>1 else await pg.keyboard.type(k)
            else: await pg.evaluate(KD,k)
        ok={}
        async def gel(i): ok[i]=await pg.evaluate("window._ctx.geloest")
        # 0 malen
        await geh(0)
        R=[3,4,2,5,1,6,0,7,8]
        fm=await pg.evaluate("FINGER")
        rows="qwertzuiopüasdfghjklöäyxcvbnm,.-ß"
        for f in R:
            ks=[" "] if f==8 else [c for c in "qwertzuiopüasdfghjklöäyxcvbnm,.-" if fm.get(c)==f]
            for c in ks:
                await pg.click(f'.malen .tk[data-c="{c}"]');await pg.wait_for_timeout(60)
            await pg.wait_for_timeout(900)
        await gel(0)
        # arcade/maulwurf
        for i in [1,2,4,5,6,11,12,13]:
            await geh(i)
            for k in range(600):
                if await pg.evaluate("window._ctx.geloest"):break
                if i in (2,11):
                    cs=await pg.eval_on_selector_all('.mw-loch.oben','e=>e.map(x=>x.dataset.c)')
                    if cs: await taste(cs[0])
                else:
                    lk=await pg.evaluate("(()=>{const l=document.querySelector('.ar-ding.lock');if(!l)return null;return [...l.querySelectorAll('.ar-t span')].find(s=>!s.classList.contains('ok'))?.textContent})()")
                    if lk: await taste(lk)
                    else:
                        cs=await pg.eval_on_selector_all('.ar-ding:not(.weg):not(.fort):not(.platsch) .ar-t','e=>e.map(x=>x.textContent)')
                        if cs: await taste(cs[0][0])
                await pg.wait_for_timeout(120)
            await gel(i)
        W={3:["das","all","lass","ja","als","fass","saal","alda","kalk","skala"],7:["rufe","tag","zur","gut","tor","rad","futter","dreist","zauber","garten"],8:["Ida","Felix","Sara","Jakob","Leo","Emil","Tara","Udo","Kira"],16:["1234","2580","1357","4096","8642","7319","5050","2026"],
           9:["Ich tippe mit zehn Fingern.","Das ist gar nicht so schwer!","Morgen zeige ich es dir.","Wir sehen uns in der Pause.","Bring deinen Ball mit!"],15:["Der Ball ist rund.","Messi schießt ein Tor!","Wer gewinnt heute?","Ich spiele im Sturm.","Treffpunkt um drei Uhr."],
           10:["Informatik ist toll.","Mein Tier ist schlau.","Ich kann das!","Der Hund rennt im Garten.","Morgen regnet es nicht."],18:["Ich spiele gern Fußball.","Heute ist ein guter Tag!","Tippen macht Spaß.","Meine Katze schläft gern.","Wir fahren bald in die Ferien."]}
        for i,ws in W.items():
            await geh(i)
            for w in ws:
                for ch in w: await taste(ch);await pg.wait_for_timeout(20)
                await pg.wait_for_timeout(1700)
            await gel(i)
        await geh(14)
        for w in ["Hund","Katze","Pause","Schule","Freund","Ferien","Sonne","Computer","Tastatur","Bildschirm","Sommer","Garten"]:
            await pg.wait_for_timeout(2000)
            for ch in w: await taste(ch);await pg.wait_for_timeout(20)
            await pg.wait_for_timeout(1100)
        await gel(14)
        await geh(17)
        for k in ["Backspace","Backspace","!","Enter",*"Kommst du mit?","Enter",*"Bis bald, Ela","Backspace","Backspace","Backspace",*"Tim!"]:
            await taste(k);await pg.wait_for_timeout(40)
        await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/w17.png');await gel(17)
        await geh(19)
        for ch in "Der schnelle Fuchs tippt ohne Fehler.": await taste(ch);await pg.wait_for_timeout(90)
        await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/w19.png');await gel(19)
        print(sorted(ok.items()),errs)
        await b.close()
asyncio.run(main())
