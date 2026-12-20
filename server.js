// Zero-dependency static server (Node.js 22.18+). Prefer `node main.ts`,
// which also generates the dossier; this file is a minimal fallback.
// Or just open index.html directly in a browser.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const port = process.env.PORT || 8080;
const file = join(dirname(fileURLToPath(import.meta.url)), "index.html");

createServer((req, res) => {
  if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    createReadStream(file).pipe(res);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
}).listen(port, () => console.log(`Paper Skies at http://localhost:${port}`));
