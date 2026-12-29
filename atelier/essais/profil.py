# fabrique /tmp/pfilm : un navigateur qui a déjà lu les replays d'essai (utilisé par plusieurs essais)
from playwright.sync_api import sync_playwright
import shutil,glob
shutil.rmtree('/tmp/pfilm',ignore_errors=True)
with sync_playwright() as p:
    c=p.chromium.launch_persistent_context('/tmp/pfilm',headless=True); g=c.new_page(); g.goto('http://localhost:8766/perf.html'); g.wait_for_timeout(2000); g.evaluate("()=>{document.getElementById('qui')?.remove();DBG(\"(E.moi='sikïifv',E.vue='revue',sauve(),affiche(),0)\")}"); g.wait_for_timeout(800)
    F=sorted(glob.glob('site/*.replay')); g.set_input_files('#rvi',F); g.wait_for_function(f"DBG('!RV.etat&&RV.G.size>0')",timeout=300000); print('games lues',g.evaluate("DBG('RV.G.size')")); c.close()
