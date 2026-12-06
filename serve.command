#!/bin/zsh
# Double-click this file to serve the portfolio locally with no caching.
# Then open:  http://localhost:8012/presentation-figma/
# Keep this Terminal window open while you work. Close it (or Ctrl+C) to stop.

cd "$(dirname "$0")" || exit 1
echo "Serving $(pwd) at http://localhost:8012/  (Ctrl+C to stop)"
echo "Deck:  http://localhost:8012/presentation-figma/"

python3 - <<'PY'
import http.server, socketserver
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()
PORT = 8012
with socketserver.TCPServer(("", PORT), H) as httpd:
    httpd.serve_forever()
PY
