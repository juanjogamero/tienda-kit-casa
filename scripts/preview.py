"""Genera preview/ : versión autocontenida de out/ (CSS en línea, sin runtime de Next)
para verla como artefacto o abrirla con doble clic. La web real se despliega desde out/."""
import re, pathlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
out, dst = root / "out", root / "preview"
shutil.rmtree(dst, ignore_errors=True); dst.mkdir()
pages = {"index.html": "index.html", "aviso-legal/index.html": "aviso-legal.html",
         "privacidad/index.html": "privacidad.html", "condiciones/index.html": "condiciones.html",
         "gracias/index.html": "gracias.html"}
# En la vista previa no hay servidor de pagos: el botón explica qué pasaría y enlaza a la página de gracias.
DEMO = """<div id="demo-pago" style="position:fixed;inset:0;z-index:99;background:rgba(17,24,39,.6);display:none;place-items:center;padding:16px">
<div style="background:#fff;border-radius:16px;max-width:420px;padding:24px;font:16px/1.5 Inter,system-ui,sans-serif;color:#111827">
<p style="font-weight:800;font-size:20px;margin:0">Vista previa</p>
<p style="margin:12px 0 0">En la web real, aquí se abre la pasarela segura de Stripe para el pack <b id="demo-pack"></b>, con tarjeta, PayPal, Apple Pay o Google Pay.</p>
<p style="margin:16px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a href="gracias.html" style="background:#ea580c;color:#fff;padding:10px 16px;border-radius:10px;font-weight:700;text-decoration:none">Ver página de gracias</a>
<button type="button" id="demo-cerrar" style="padding:10px 16px;border-radius:10px;border:1px solid #e5e7eb;background:#fff;font:inherit;cursor:pointer">Cerrar</button></p></div></div>
<script>{const f=document.getElementById('form-compra'),d=document.getElementById('demo-pago');
if(f&&d){f.addEventListener('submit',e=>{e.preventDefault();const c=f.querySelector('input[name=pack]:checked');
document.getElementById('demo-pack').textContent=c?c.closest('label').querySelector('.font-bold').textContent:'';d.style.display='grid'});
document.getElementById('demo-cerrar').addEventListener('click',()=>{d.style.display='none'})}}</script>"""
font = next((out / "_next/static/media").glob("*.woff2"))
shutil.copy(font, dst / "inter.woff2")
for extra in ["icon.svg", "logo.svg"]:
    shutil.copy(out / extra, dst / extra)
if (out / "productos").exists():
    shutil.copytree(out / "productos", dst / "productos", ignore=shutil.ignore_patterns(".*"))
SEARCH = ('<meta name="claude:search" content="Landing de venta móvil de un kit de bricolaje con 9 puntas PH2 '
          'magnéticas y 50 tacos de expansión para reparar bisagras. Galería de imágenes, selector de packs con precio, '
          'botón de compra fijo, detalles visuales del producto y preguntas frecuentes. Estilo de ficha de producto de tienda online.">')
for src, name in pages.items():
    html = (out / src).read_text()
    def inline(m):
        css = (out / m.group(1).lstrip("/")).read_text()
        css = re.sub(r"url\([^)]+\.woff2\)", "url(inter.woff2)", css)
        return f"<style>{css}</style>"
    html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)"[^>]*/?>', inline, html)
    html = re.sub(r'<link rel="(?:preload|modulepreload|expect)"[^>]*/?>', "", html)
    html = re.sub(r'<script src="[^"]*"[^>]*></script>', "", html)
    html = re.sub(r'<script id="_R_">.*?</script>', "", html, flags=re.S)
    html = re.sub(r'<script>(?:(?!</script>).)*(?:__next_f|\$RC|requestAnimationFrame\(function)(?:(?!</script>).)*</script>', "", html, flags=re.S)
    for s, n in pages.items():
        if s != "index.html":
            html = html.replace(f'href="/{s[:-len("index.html")]}"', f'href="{n}"')
    html = html.replace('href="/"', 'href="index.html"')
    html = html.replace("</title>", "</title>" + SEARCH, 1)
    if name == "index.html":
        html = html.replace("</body>", DEMO + "</body>", 1)
    html = html.replace('src="/productos/', 'src="productos/')
    html = re.sub(r'href="/icon\.svg[^"]*"', 'href="icon.svg"', html)
    (dst / name).write_text(html)
    print(name, len(html)//1024, "KB", "scripts:", len(re.findall("<script", html)))
