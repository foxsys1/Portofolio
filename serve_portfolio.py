#!/usr/bin/env python3
import http.server
import socketserver
import os

PORT = 8088
DIRECTORY = /home/jackson/ai-server/hermes-workspace/portfolio/out

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        self.send_header(Cache-Control, public, max-age=31536000, immutable)
        super().end_headers()

if __name__ == __main__:
    os.chdir(DIRECTORY)
    with socketserver.TCPServer((, PORT), Handler) as httpd:
        print(fServing portfolio on port {PORT} from {DIRECTORY})
        httpd.serve_forever()
