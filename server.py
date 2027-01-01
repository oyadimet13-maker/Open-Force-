# Run: python server.py then open http://localhost:8000
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).parent))
print("Ember Drop running on http://localhost:8000")
ThreadingHTTPServer(("127.0.0.1", 8000), handler).serve_forever()