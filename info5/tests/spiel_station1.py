import asyncio
from playwright.async_api import async_playwright
async def klick_alle(pg,sel,ms,art="click",fertig=".os-alles"):
    t=0
    while t<ms:
        if await pg.query_selector(fertig): return True
        for e in await pg.query_selector_all(sel):
            try:
                bb=await e.bounding_box()
                if not bb: continue
                x,y=bb['x']+bb['width']/2,bb['y']+bb['height']/2
                if art=="click": await pg.mouse.click(x,y)
                elif art=="dbl": await pg.mouse.dblclick(x,y)
            except Exception: pass
            break
        await pg.wait_for_timeout(250);t+=250
    return False
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':1366,'height':768},)
        pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html#v/s/maus27');await pg.wait_for_timeout(800)
        await pg.evaluate("document.querySelector('#loesung')?.remove()")
        await pg.wait_for_timeout(3500)
        assert await klick_alle(pg,".dj-d:not(.platzt):not(.weg):not(.schild):not([data-t=freund]):not([data-t=vogel])",60000),"drohnen"
        await pg.wait_for_timeout(1500)
        await pg.click('.steps i[data-sp="1"]');await pg.wait_for_timeout(600)
        assert await klick_alle(pg,".td-t:not(.auf)",40000,"dbl"),"tresor"
        await pg.wait_for_timeout(1500)
        await pg.click('.steps i[data-sp="8"]');await pg.wait_for_timeout(3600)
        t=0
        while t<60000 and not await pg.query_selector(".os-alles"):
            k=await pg.evaluate("""(()=>{const u=[...document.querySelectorAll('.ti-ufo:not(.platzt) .tk-kappe')].find(x=>!x.closest('.ok')&&(x.closest('.jetzt')||!x.closest('.ti-code')));if(!u)return null;const n=u.textContent.trim();
              const M={'Rücktaste':'Backspace','Leertaste':' ','Enter':'Enter','Tab':'Tab','Esc':'Escape'};for(const k in M)if(n.includes(k))return M[k];
              if(n.includes('←'))return'ArrowLeft';if(n.includes('→'))return'ArrowRight';if(n.includes('↑'))return'ArrowUp';if(n.includes('↓'))return'ArrowDown';return n})()""")
            if k: await pg.keyboard.press({' ':'Space'}.get(k,k))
            await pg.wait_for_timeout(450);t+=450
        assert await pg.query_selector(".os-alles"),"invasion"
        await pg.wait_for_timeout(1500)
        assert not errs,errs;print("Station 1 neu OK");await c.close();await b.close()
asyncio.run(main())
