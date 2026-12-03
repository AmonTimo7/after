"""Capturas do protótipo (desktop 1440 e celular 390) em .impeccable/review/.

Uso: python ferramentas/captura.py            (servidor em http://127.0.0.1:5190)
Rola a página inteira antes da foto para carregar as imagens preguiçosas e as entradas suaves,
e avisa rolagem horizontal e erros de console.
"""
import asyncio
import json
import sys
from pathlib import Path

from playwright.async_api import async_playwright

import os
PREFIXO = os.environ.get("PREFIXO", "")
BASE = "http://127.0.0.1:5190/" + PREFIXO
RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / ".impeccable" / "review" / (PREFIXO.strip("/") or ".")
PAGINAS = [
    ("home", "index.html"),
    ("colecao", "colecao.html?c=todas"),
    ("produto", "produto.html?p=vestido-cetim-vinho"),
    ("checkout", "checkout.html"),
    ("sobre", "sobre.html"),
    ("journal", "journal.html"),
    ("materia", "materia.html?m=como-usar-bordo-sem-medo"),
]
SACOLA = json.dumps([{"id": "vestido-cetim-vinho", "cor": "vinho", "tam": "M", "qtd": 1},
                     {"id": "blazer-oversized-areia", "cor": "areia", "tam": "P", "qtd": 1}])


async def main():
    so = set(sys.argv[1:])
    SAIDA.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for rot, w, h, mob in [("desktop", 1440, 900, False), ("mobile", 390, 844, True)]:
            ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=mob, has_touch=mob)
            await ctx.add_init_script("localStorage.setItem('vp-sacola', %r)" % SACOLA)
            for nome, url in PAGINAS:
                if so and nome not in so:
                    continue
                pg = await ctx.new_page()
                erros = []
                pg.on("console", lambda m: erros.append(m.text) if m.type == "error" else None)
                pg.on("pageerror", lambda e: erros.append(str(e)))
                await pg.goto(BASE + url, wait_until="networkidle")
                altura = await pg.evaluate("document.documentElement.scrollHeight")
                y = 0
                while y < altura:
                    await pg.evaluate("window.scrollTo(0, %d)" % y)
                    await pg.wait_for_timeout(120)
                    y += h // 2
                await pg.evaluate("window.scrollTo(0, 0)")
                await pg.wait_for_load_state("networkidle")
                await pg.wait_for_timeout(900)
                sobra = await pg.evaluate("document.documentElement.scrollWidth - innerWidth")
                await pg.screenshot(path=str(SAIDA / ("%s-%s.png" % (nome, rot))), full_page=True)
                print("%-9s %-7s rolagem-lateral=%s erros=%s" % (nome, rot, sobra, erros[:3]))
                await pg.close()
            await ctx.close()
        await b.close()


asyncio.run(main())
