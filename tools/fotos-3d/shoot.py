import sys, base64
from playwright.sync_api import sync_playwright
scenes = sys.argv[1:] or ["bits","tip","anchors","expand","kit"]
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    for s in scenes:
        pg = b.new_page(viewport={"width":1600,"height":1600})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
        pg.goto(f"http://localhost:4300/render.html?scene={s}&size=1600")
        pg.wait_for_function("window.done===true", timeout=120000)
        data = pg.evaluate("document.querySelector('canvas').toDataURL('image/png')")
        open(f"r-{s}.png","wb").write(base64.b64decode(data.split(",")[1]))
        print(s, "ok", errs[:2])
        pg.close()
    b.close()
