"""Copia o cabeçalho e o rodapé de parciais/ para todas as páginas e carimba ?v= nos CSS/JS.

Uso:  python ferramentas/monta.py
As páginas continuam sendo HTML puro: o script só sincroniza os trechos entre
<!-- @nome --> e <!-- /@nome -->, para não editar o mesmo menu em sete arquivos.
"""
import io
import re
import time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
VERSAO = time.strftime("%Y%m%d%H%M")


def ler(p):
    return io.open(p, encoding="utf-8").read()


def main():
    parciais = {p.stem: ler(p).strip() for p in (RAIZ / "parciais").glob("*.html")}
    for pagina in sorted(RAIZ.glob("*.html")):
        s = ler(pagina)
        original = s
        for nome, conteudo in parciais.items():
            padrao = re.compile(r"(<!-- @%s -->)(.*?)(<!-- /@%s -->)" % (nome, nome), re.S)
            s = padrao.sub(lambda m: m.group(1) + "\n" + conteudo + "\n" + m.group(3), s)
        s = re.sub(r'((?:css|js)/[\w-]+\.(?:css|js))(\?v=\d+)?"', r'\1?v=%s"' % VERSAO, s)
        if s != original:
            io.open(pagina, "w", encoding="utf-8", newline="\n").write(s)
            print("montada:", pagina.name)


if __name__ == "__main__":
    main()
