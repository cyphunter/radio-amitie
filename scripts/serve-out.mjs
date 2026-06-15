// Mini serveur statique pour vérifier out/ localement (clean-URLs façon Apache).
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const ROOT = "out";
const PORT = 4321;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json",
  ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2",
};

http
  .createServer(async (req, res) => {
    const p = decodeURIComponent(req.url.split("?")[0]);
    const candidates = [];
    if (p === "/" || p.endsWith("/")) candidates.push(join(ROOT, p, "index.html"));
    candidates.push(join(ROOT, p));
    candidates.push(join(ROOT, p + ".html"));
    candidates.push(join(ROOT, p, "index.html"));
    for (const f of candidates) {
      try {
        const s = await stat(f);
        if (s.isFile()) {
          const buf = await readFile(f);
          res.writeHead(200, { "Content-Type": TYPES[extname(f)] || "application/octet-stream" });
          res.end(buf);
          return;
        }
      } catch {}
    }
    try {
      const buf = await readFile(join(ROOT, "404.html"));
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(buf);
    } catch {
      res.writeHead(404);
      res.end("404");
    }
  })
  .listen(PORT, () => console.log(`serving out/ on http://localhost:${PORT}`));
