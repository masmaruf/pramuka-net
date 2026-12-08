// Server lokal untuk perender sampul 3D.
//   cd scripts/render3d && npm install
//   node scripts/render3d/serve.mjs
// Lalu buka http://localhost:4173/?scene=<nama>&save=1 di Chromium dengan WebGL.
// Halaman merender adegan three.js dan mengirim PNG ke /save; server mengubahnya
// menjadi JPEG kecil di public/images/bacaan/<nama>.jpg.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "..", "public", "images", "bacaan");
const port = Number(process.env.PORT || 4173);
const maxBytes = Number(process.env.MAX_BYTES || 190_000);
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json" };

async function toJpeg(png) {
  let quality = 86;
  let best;
  for (; quality >= 60; quality -= 4) {
    best = await sharp(png).resize(1200, 630, { fit: "cover" }).jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:2:0" }).toBuffer();
    if (best.length <= maxBytes) break;
  }
  return { buffer: best, quality };
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${port}`);
    if (req.method === "POST" && url.pathname === "/save") {
      const name = url.searchParams.get("name");
      if (!name || !/^[a-z0-9-]+$/.test(name)) throw Object.assign(new Error("nama tidak valid"), { status: 400 });
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const { buffer, quality } = await toJpeg(Buffer.concat(chunks));
      await writeFile(join(out, `${name}.jpg`), buffer);
      console.log(`${name}.jpg ${(buffer.length / 1024).toFixed(0)} KB (q${quality})`);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, bytes: buffer.length, quality }));
      return;
    }
    let file;
    if (url.pathname.startsWith("/vendor/three/")) file = join(here, "node_modules", "three", url.pathname.slice("/vendor/three/".length));
    else file = join(here, url.pathname === "/" ? "index.html" : url.pathname.slice(1));
    file = normalize(file);
    if (!file.startsWith(here)) throw Object.assign(new Error("dilarang"), { status: 403 });
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(body);
  } catch (error) {
    res.writeHead(error.status || 404, { "content-type": "text/plain" });
    res.end(String(error.message || error));
  }
}).listen(port, () => console.log(`render3d di http://localhost:${port}/`));
