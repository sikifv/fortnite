# porte d'entrée FR/EN avec le bouton de langue, et le mot VIP qui ne se voit pas hors chef
from playwright.sync_api import sync_playwright
import re
with sync_playwright() as p:
    b=p.chromium.launch()
    for f,n in(('perf.html','fr'),('perfen.html','en')):
        for vp in((1500,900),(414,860)):
            c=b.new_context(viewport=dict(width=vp[0],height=vp[1]),locale='fr-FR' if n=='fr' else 'en-US'); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200]))
            g.goto('http://localhost:8766/'+f); g.wait_for_timeout(2500); g.evaluate("()=>{document.getElementById('qui')?.remove();DBG(\"void demande('')\")}"); g.wait_for_timeout(900)
            P=g.locator('#porte'); print(n,vp[0],repr(P.inner_text()),er); g.screenshot(path=f'/tmp/po_{n}{vp[0]}.png'); 
            print('  bouton visible',g.locator('.langp').is_visible(), 'type',g.locator('.langp').get_attribute('data-langue')); c.close()
