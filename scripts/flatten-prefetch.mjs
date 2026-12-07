// Next menamai file prefetch RSC "__next.a.b.txt". Pada build di Windows ia
// membuat subfolder "__next.a/b.txt" sehingga URL-nya 404. Ratakan kembali;
// di Linux dan macOS tidak ada yang perlu dipindahkan.
import { readdir, rename, rm } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const entries = await readdir(out, { recursive: true, withFileTypes: true });
const emptied = new Set();

for (const entry of entries) {
  if (!entry.isFile()) continue;
  const parts = relative(out, join(entry.parentPath, entry.name)).split(sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  const parent = join(out, ...parts.slice(0, start));
  await rename(join(out, ...parts), join(parent, parts.slice(start).join(".")));
  emptied.add(join(parent, parts[start]));
}

for (const folder of emptied) await rm(folder, { recursive: true });
