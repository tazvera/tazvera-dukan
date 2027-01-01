"""Runs the pages on this computer only: http://127.0.0.1:8800"""
import http.server
import os

os.chdir(os.path.dirname(os.path.abspath(__file__)))


class Pages(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, *args):
        pass


http.server.ThreadingHTTPServer(("127.0.0.1", 8800), Pages).serve_forever()
