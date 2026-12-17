import pathlib
from playwright.sync_api import sync_playwright
OUT = pathlib.Path("/home/claude/taller-en-casa/public/productos"); OUT.mkdir(parents=True, exist_ok=True)
BASE = """<!doctype html><html><head><meta charset=utf-8><style>
@font-face{font-family:Inter;src:url(inter.woff2) format('woff2');font-weight:100 900}
*{box-sizing:border-box}body{margin:0;width:1000px;height:1000px;font-family:Inter,sans-serif;overflow:hidden}
.f{position:relative;width:1000px;height:1000px;display:flex;flex-direction:column;padding:56px}
h1{margin:0;font-size:68px;line-height:1.02;font-weight:900;letter-spacing:-1.5px}
.sub{margin-top:14px;font-size:34px;font-weight:600}
.tag{display:inline-block;background:#ea580c;color:#fff;font-weight:800;font-size:26px;padding:8px 18px;border-radius:10px;margin-bottom:22px;align-self:flex-start}
.chips{display:flex;flex-wrap:wrap;gap:12px}.chip{font-size:26px;font-weight:700;padding:10px 18px;border-radius:12px}
.il{position:absolute;right:20px;bottom:14px;font-size:15px;opacity:.55}
img{display:block}
</style></head><body>%s</body></html>"""
photos = {
"01-kit-casa-completo": """<div class=f style="background:#fff;color:#111827">
<span class=tag>KIT CASA · 2 EN 1</span>
<h1>9 puntas PH2<br>+ 50 tacos de expansión</h1>
<div style="flex:1;display:flex;align-items:center;gap:24px;margin:10px 0">
<img src="c-bits.png" style="width:590px"><img src="c-anchors.png" style="width:300px"></div>
<div style="background:#111827;color:#fff;margin:0 -56px -56px;padding:30px 56px;font-size:38px;font-weight:800">Arregla bisagras y atornilla <span style="color:#facc15">sin resbalar</span></div>
<span class=il style="color:#fff;bottom:8px">Imagen ilustrativa</span></div>""",
"02-puntas-ph2-magneticas": """<div class=f style="background:#f3f4f6;color:#111827">
<h1>9 puntas PH2<br>magnéticas</h1><div class=sub style="color:#4b5563">De 25 a 150 mm · para taladro y atornillador</div>
<div style="flex:1;display:flex;align-items:center;justify-content:center"><img src="c-bits.png" style="width:860px"></div>
<div class=chips><span class=chip style="background:#111827;color:#fff">Imán fuerte</span><span class=chip style="background:#facc15">Dientes antideslizantes</span><span class=chip style="background:#fff;border:2px solid #d1d5db">Encaje hexagonal 1/4″</span></div>
<span class=il>Imagen ilustrativa</span></div>""",
"03-punta-antideslizante": """<div class=f style="background:#0f172a;color:#fff">
<h1>La punta no<br>se sale del tornillo</h1><div class=sub style="color:#cbd5e1">Cruz PH2 con dientes que muerden la cabeza</div>
<div style="flex:1;display:flex;align-items:center;justify-content:center"><img src="c-tipzoom.png" style="width:900px"></div>
<div class=chips><span class=chip style="background:#facc15;color:#111827">Sin redondear tornillos</span><span class=chip style="background:#ea580c">Atornilla con una mano</span></div>
<span class=il style="color:#fff">Imagen ilustrativa</span></div>""",
"04-tacos-de-expansion-6x14": """<div class=f style="background:#facc15;color:#111827">
<h1>50 tacos de<br>expansión 6×14 mm</h1><div class=sub>Con su tornillo a juego</div>
<div style="flex:1;display:flex;align-items:center;justify-content:center"><img src="c-anchors.png" style="width:760px"></div>
<div class=chips><span class=chip style="background:#111827;color:#fff">Para bisagras de armarios</span><span class=chip style="background:#fff">Madera y aglomerado</span></div>
<span class=il>Imagen ilustrativa</span></div>""",
"05-el-taco-se-abre-al-apretar": """<div class=f style="background:#fff;color:#111827">
<h1>Al apretar, el taco<br>se abre por dentro</h1><div class=sub style="color:#4b5563">Y el tornillo vuelve a agarrar</div>
<div style="flex:1;display:flex;align-items:center;justify-content:center"><img src="c-expand.png" style="height:560px"></div>
<div style="display:flex;justify-content:space-around;font-size:32px;font-weight:800"><span style="background:#fee2e2;color:#b91c1c;padding:8px 22px;border-radius:12px">Antes</span><span style="background:#d1fae5;color:#047857;padding:8px 22px;border-radius:12px">Después</span></div>
<span class=il>Imagen ilustrativa</span></div>""",
"06-medidas-del-kit": """<div class=f style="background:#fff;color:#111827">
<h1>Medidas</h1><div class=sub style="color:#4b5563">Todo lo que lleva el Kit Casa</div>
<div style="flex:1;display:flex;align-items:center;gap:40px">
<img src="c-single.png" style="height:520px">
<div style="flex:1;display:grid;gap:18px;font-size:30px">
<div style="border-bottom:3px solid #e5e7eb;padding-bottom:14px"><b style="font-size:44px;color:#ea580c">6 × 14 mm</b><br>Taco de expansión (50 uds.)</div>
<div style="border-bottom:3px solid #e5e7eb;padding-bottom:14px"><b style="font-size:44px;color:#ea580c">4 × 16 mm</b><br>Tornillo a juego (50 uds.)</div>
<div style="border-bottom:3px solid #e5e7eb;padding-bottom:14px"><b style="font-size:44px;color:#ea580c">25–150 mm</b><br>9 puntas PH2 imantadas</div>
<div><b style="font-size:44px;color:#ea580c">Broca 6 mm</b><br>Para abrir el agujero (no incluida)</div>
</div></div><span class=il>Imagen ilustrativa · medidas a confirmar con el proveedor</span></div>""",
}
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1000,"height":1000})
    for name, body in photos.items():
        f = pathlib.Path(f"/home/claude/render/_{name}.html"); f.write_text(BASE % body)
        pg.goto(f"http://localhost:4300/_{name}.html"); pg.wait_for_load_state("networkidle")
        pg.evaluate("document.fonts.ready")
        pg.screenshot(path=str(OUT / f"{name}.jpg"), type="jpeg", quality=82)
        print(name, (OUT / f"{name}.jpg").stat().st_size // 1024, "KB")
    b.close()
