#!/usr/bin/env python3
"""Gera dist/patanhia.html: um único arquivo com CSS, JS, fontes e imagens embutidos.
Uso: python3 scripts/build.py"""
import base64, mimetypes, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
mimetypes.add_type('font/woff2', '.woff2'); mimetypes.add_type('image/webp', '.webp')

def datauri(rel):
    p = root / rel
    return f"data:{mimetypes.guess_type(p.name)[0]};base64,{base64.b64encode(p.read_bytes()).decode()}"

ASSET = re.compile(r'(?:\.\./)?(assets/(?:fonts|img)/[\w.\-]+)')
inline = lambda text: ASSET.sub(lambda m: datauri(m.group(1)), text)

html = (root / 'index.html').read_text(encoding='utf8')
css = (root / 'css/styles.css').read_text(encoding='utf8')
js = (root / 'js/app.js').read_text(encoding='utf8')

html = html.replace('<link rel="stylesheet" href="css/styles.css">', f'<style>{inline(css)}</style>')
html = html.replace('<script src="js/app.js"></script>', f'<script>\n{inline(js)}\n</script>')
html = inline(html)

out = root / 'dist' / 'patanhia.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf8')
print(f'{out.relative_to(root)}  {out.stat().st_size/1024:.0f} KB')
