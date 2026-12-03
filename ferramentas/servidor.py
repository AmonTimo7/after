"""Servidor local sem cache para o protótipo. Uso: python ferramentas/servidor.py [porta]"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


class SemCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 5190
    print("AFTER em http://localhost:%d" % porta)
    ThreadingHTTPServer(("127.0.0.1", porta), partial(SemCache, directory=str(RAIZ))).serve_forever()
