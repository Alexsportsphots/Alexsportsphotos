import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT || 3000);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".vcf": "text/vcard; charset=utf-8", ".json": "application/json" };

try { await stat(resolve(root, "index.html")); }
catch { console.error("Bitte zuerst pnpm build ausfuehren."); process.exit(1); }

const redirects = {
  "/galerien": "https://galerie.alexsportsphotos.de/",
  "/insta": "https://www.instagram.com/alexsportsphotos.de/",
  "/landingpage": "/", "/landingpage.html": "/", "/index.html": "/",
  "/policy/impressum": "/impressum", "/policy/terms": "/impressum",
};

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const normalized = pathname.replace(/\/$/, "") || "/";
    if (redirects[normalized]) { res.writeHead(302, { Location: redirects[normalized] }); res.end(); return; }
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); res.end(); return; }
    const file = resolve(root, `.${pathname === "/" ? "/index.html" : pathname}`);
    if (!file.startsWith(root + sep)) { res.writeHead(403); res.end(); return; }
    for (const candidate of [file, `${file}.html`, resolve(file, "index.html")]) {
      try {
        if (!(await stat(candidate)).isFile()) continue;
        const body = await readFile(candidate);
        res.writeHead(200, { "Content-Type": types[extname(candidate)] || "application/octet-stream" });
        res.end(req.method === "HEAD" ? undefined : body);
        return;
      } catch { /* Try the next static route representation. */ }
    }
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(req.method === "HEAD" ? undefined : await readFile(resolve(root, "404.html")));
  } catch { res.writeHead(400); res.end("Bad request"); }
}).listen(port, "127.0.0.1", () => console.log(`Local: http://localhost:${port}`));
