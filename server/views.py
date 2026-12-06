#!/usr/bin/env python3
"""
Tiny page-view counter for sysdesign. Standard library only.

  POST /api/views/hit   body: {"path": "/hld/caching/"}  -> {"path": ..., "views": n}
  GET  /api/views?path=/hld/caching/                      -> {"path": ..., "views": n}
  GET  /api/views?prefix=/hld/                            -> {"prefix": ..., "views": total}

Stores only path -> count. No IPs, cookies or user data.
De-duplication (one count per browser session per page) happens client-side.
"""
import json
import os
import re
import sqlite3
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

DB_PATH = os.environ.get("VIEWS_DB", "views.db")
HOST = os.environ.get("VIEWS_HOST", "127.0.0.1")
PORT = int(os.environ.get("VIEWS_PORT", "8787"))
MAX_PATHS = 5000  # stop junk paths from growing the table without bound
PATH_RE = re.compile(r"^/[a-z0-9\-/]{0,200}$")

lock = threading.Lock()
db = sqlite3.connect(DB_PATH, check_same_thread=False)
db.execute("PRAGMA journal_mode=WAL")
db.execute("CREATE TABLE IF NOT EXISTS views (path TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0)")
db.commit()


def normalise(p: str | None) -> str | None:
    if not p:
        return None
    p = p.split("?")[0].split("#")[0].lower()
    if not p.endswith("/"):
        p += "/"
    return p if PATH_RE.match(p) else None


def get_count(path: str) -> int:
    row = db.execute("SELECT n FROM views WHERE path = ?", (path,)).fetchone()
    return row[0] if row else 0


def hit(path: str) -> int | None:
    with lock:
        exists = db.execute("SELECT 1 FROM views WHERE path = ?", (path,)).fetchone()
        if not exists:
            (count,) = db.execute("SELECT COUNT(*) FROM views").fetchone()
            if count >= MAX_PATHS:
                return None
        db.execute(
            "INSERT INTO views (path, n) VALUES (?, 1) ON CONFLICT(path) DO UPDATE SET n = n + 1",
            (path,),
        )
        db.commit()
        return get_count(path)


def prefix_total(prefix: str) -> int:
    like = prefix.replace("%", "").replace("_", r"\_") + "%"
    (total,) = db.execute("SELECT COALESCE(SUM(n), 0) FROM views WHERE path LIKE ? ESCAPE '\\'", (like,)).fetchone()
    return total


class Handler(BaseHTTPRequestHandler):
    server_version = "views/1"

    def _send(self, code: int, body: dict) -> None:
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        url = urlparse(self.path)
        if url.path.rstrip("/") != "/api/views":
            return self._send(404, {"error": "not found"})
        q = parse_qs(url.query)
        if "prefix" in q:
            prefix = normalise(q["prefix"][0])
            if not prefix:
                return self._send(400, {"error": "bad prefix"})
            return self._send(200, {"prefix": prefix, "views": prefix_total(prefix)})
        path = normalise(q.get("path", [None])[0])
        if not path:
            return self._send(400, {"error": "bad path"})
        return self._send(200, {"path": path, "views": get_count(path)})

    def do_POST(self) -> None:
        if urlparse(self.path).path.rstrip("/") != "/api/views/hit":
            return self._send(404, {"error": "not found"})
        try:
            length = min(int(self.headers.get("Content-Length", "0")), 1024)
            body = json.loads(self.rfile.read(length) or b"{}")
        except (ValueError, json.JSONDecodeError):
            return self._send(400, {"error": "bad json"})
        path = normalise(body.get("path") if isinstance(body, dict) else None)
        if not path:
            return self._send(400, {"error": "bad path"})
        n = hit(path)
        if n is None:
            return self._send(429, {"error": "too many paths"})
        return self._send(200, {"path": path, "views": n})

    def log_message(self, *args) -> None:  # keep journald quiet
        pass


if __name__ == "__main__":
    print(f"views listening on {HOST}:{PORT}, db={DB_PATH}", flush=True)
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
