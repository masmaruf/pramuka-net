#!/usr/bin/env node
/**
 * Impor artikel Bacaan redaksi dari src/lib/bacaan-awal.ts ke D1 `contributions`,
 * supaya bisa dikelola lewat CMS admin (/admin) seperti artikel komunitas.
 * Gunakan --uu-articles untuk membatasi operasi pada tiga artikel UU Pramuka.
 * Gunakan --only=permalink-a,permalink-b untuk membatasi operasi pada artikel tertentu
 * (berdasarkan permalinkSlug); skrip gagal bila ada permalink yang tidak ditemukan.
 *
 * Cara pakai:
 *   1. Terapkan dulu migrasinya:  npm run db:local        (lokal)
 *                                 npx wrangler d1 migrations apply DB --remote   (produksi, setelah disetujui)
 *   2. Hasilkan + jalankan impor: node scripts/import-bacaan-redaksi.mjs --execute --local
 *                                 node scripts/import-bacaan-redaksi.mjs --execute --remote
 *   Tiga artikel UU saja: node scripts/import-bacaan-redaksi.mjs --uu-articles
 *   Tanpa --execute, skrip hanya menulis scripts/import-bacaan-redaksi.sql
 *   (ditinjau dulu, lalu dijalankan manual dengan wrangler d1 execute).
 *
 * Thumbnail kartu 640 px (scripts/data/bacaan-thumbs, dibuat oleh scripts/generate-bacaan-thumbs.ps1)
 * ikut diisi ke kolom thumb_data. Untuk baris yang sudah ada di D1 (impor tidak menimpa),
 * jalankan hanya pengisian thumbnail:  node scripts/import-bacaan-redaksi.mjs --thumbs-only --execute --local
 * UPDATE-nya hanya cocok bila thumb_data masih kosong dan cover_data belum diubah moderator.
 * --list-covers mencetak daftar berkas sampul (JSON) lalu keluar.
 *
 * Idempotent: tiap baris memakai `INSERT ... WHERE NOT EXISTS` dengan
 * kunci permalink_slug (artikel) / id 'redaksi' (akun). Menjalankan ulang
 * tidak membuat duplikat dan TIDAK menimpa edit admin yang sudah ada.
 * UUID dibuat deterministik dari permalinkSlug, jadi impor lokal dan
 * produksi menghasilkan id/slug yang sama.
 *
 * Yang diimpor per artikel: slug internal (identitas aktivitas seperti
 * semula), permalink_slug (URL kanonis /bacaan/<permalinkSlug> tetap
 * sama), kategori c1-c8, kind, sampul JPG sebagai cover_data, dan
 * editor_pick. Penulis: akun sistem 'redaksi' (role contributor, tidak
 * pernah login kata sandi; kredensial acak deterministik).
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sqlPath = join(root, "scripts", "import-bacaan-redaksi.sql");
const accountCreatedAt = "2026-12-01T00:00:00.000Z";
const thumbDir = join(root, "scripts", "data", "bacaan-thumbs");

// Sama persis dengan src/lib/data.ts (urutan menentukan categories[N]).
const categories = [
  { id: "c1", name: "Sejarah & Budaya", slug: "sejarah-budaya" },
  { id: "c2", name: "Pengetahuan Dasar", slug: "pengetahuan-dasar" },
  { id: "c3", name: "Kemping & Petualangan", slug: "kemping-petualangan" },
  { id: "c4", name: "Lingkungan Hidup", slug: "lingkungan-hidup" },
  { id: "c5", name: "Teknologi Pramuka", slug: "teknologi-pramuka" },
  { id: "c6", name: "Pertolongan Pertama", slug: "pertolongan-pertama" },
  { id: "c7", name: "Umum", slug: "umum" },
  { id: "c8", name: "Internasional", slug: "internasional" },
];

const articleKinds = new Set(["materi", "berita", "artikel", "bacaan-ringan"]);

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function articleWordCount(content) {
  const text = content
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|apos|#39);/gi, " ")
    .replace(/&#(?:\d+|x[\da-f]+);/gi, " ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function uuidFrom(seed) {
  const hash = createHash("sha256").update(seed).digest();
  hash[6] = (hash[6] & 0x0f) | 0x50; // version 5
  hash[8] = (hash[8] & 0x3f) | 0x80; // variant RFC 4122
  const hex = hash.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function hexFrom(seed) {
  return createHash("sha256").update(seed).digest("hex");
}

// Muat modul src/lib beserta import relatifnya; import tipe dibuang TypeScript.
function loadLib(path) {
  const source = readFileSync(join(root, "src/lib", `${path}.ts`), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, loadLib);
  return exports;
}

function loadBacaanAwal() {
  const articles = loadLib("./bacaan-awal").getBacaanAwal(categories);
  if (!Array.isArray(articles) || articles.length === 0) {
    throw new Error("bacaan-awal.ts tidak menghasilkan artikel.");
  }
  return articles.filter((article) => article.author.username === "redaksi" && article.thumbnailUrl?.startsWith("/images/bacaan/"));
}

function buildStatements(articles, thumbsOnly = false) {
  const statements = [];
  if (!thumbsOnly) statements.push(
    `-- Akun sistem redaksi (penulis 9 artikel). Tidak pernah login kata sandi.\n` +
      `INSERT INTO users (id, username, name, role, golongan, gudep, bio, password_salt, password_hash, recovery_code_hash, created_at, google_sub, email, status)\n` +
      `SELECT 'redaksi', 'redaksi', 'Redaksi Pramuka.net', 'contributor', NULL, NULL, NULL, ` +
      `${sqlString(hexFrom("redaksi-bacaan:password-salt"))}, ` +
      `${sqlString(hexFrom("redaksi-bacaan:password-hash"))}, ` +
      `${sqlString(hexFrom("redaksi-bacaan:recovery-code-hash"))}, ` +
      `${sqlString(accountCreatedAt)}, NULL, NULL, 'aktif'\n` +
      `WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = 'redaksi');`,
  );
  for (const article of articles) {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(article.createdAt) || !datePattern.test(article.publishedAt)) {
      throw new Error(`Tanggal artikel tidak valid: ${article.permalinkSlug}`);
    }
    const articleCreatedAt = `${article.createdAt}T00:00:00.000Z`;
    const articlePublishedAt = `${article.publishedAt}T00:00:00.000Z`;
    // Validasi yang sama dengan articleInput di functions/api/articles/[[route]].js.
    if (typeof article.title !== "string" || article.title.length < 1 || article.title.length > 120) {
      throw new Error(`Judul tidak valid: ${article.permalinkSlug}`);
    }
    if (typeof article.excerpt !== "string" || article.excerpt.length < 1 || article.excerpt.length > 320) {
      throw new Error(`Ringkasan tidak valid: ${article.permalinkSlug}`);
    }
    if (typeof article.content !== "string" || article.content.length < 1 || article.content.length > 20000) {
      throw new Error(`Isi tidak valid: ${article.permalinkSlug}`);
    }
    if (!articleKinds.has(article.kind)) throw new Error(`Kind tidak valid: ${article.permalinkSlug}`);
    if (!Array.isArray(article.tags) || article.tags.length > 5) {
      throw new Error(`Tag tidak valid: ${article.permalinkSlug}`);
    }
    const wordCount = articleWordCount(article.content);
    if (wordCount < 50) throw new Error(`Artikel kurang dari 50 kata: ${article.permalinkSlug}`);
    const coverPath = join(root, "public", article.thumbnailUrl.replace(/^\//, ""));
    const coverBytes = readFileSync(coverPath);
    if (coverBytes.length > 512 * 1024) {
      throw new Error(`Sampul lebih dari 512 KB: ${article.permalinkSlug}`);
    }
    const coverData = `data:image/jpeg;base64,${coverBytes.toString("base64")}`;
    const id = `kontribusi-${uuidFrom(`redaksi-bacaan:${article.permalinkSlug}`)}`;
    const tags = JSON.stringify(article.tags.map((tag) => tag.name.toLowerCase()));
    // D1 menolak satu pernyataan di atas 100 KB. Sampul 3D bisa lebih besar, jadi sisipkan
    // potongan pertama lalu tambahkan sisanya dengan UPDATE yang hanya cocok bila panjang
    // cover_data persis sama dengan potongan sebelumnya (aman dijalankan ulang).
    const buildInsert = (cover) =>
      `INSERT INTO contributions (id, slug, permalink_slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, deleted_at)\n` +
      `SELECT ${sqlString(id)}, ${sqlString(article.slug)}, ${sqlString(article.permalinkSlug)}, 'redaksi', ` +
      `${sqlString(article.title)}, ${sqlString(article.category.id)}, ${sqlString(article.excerpt)}, ` +
      `${sqlString(article.content)}, ${wordCount}, ${sqlString(cover)}, ${sqlString(tags)}, ` +
      `${sqlString(article.kind)}, 'diterima', ${article.isEditorPick ? 1 : 0}, 1, ` +
      `${sqlString(articleCreatedAt)}, ${sqlString(articlePublishedAt)}, NULL\n` +
      `WHERE NOT EXISTS (SELECT 1 FROM contributions WHERE permalink_slug = ${sqlString(article.permalinkSlug)});`;
    const emptyBytes = Buffer.byteLength(buildInsert(""), "utf8");
    const firstLength = Math.max(0, 90000 - emptyBytes);
    const statement = buildInsert(coverData.slice(0, firstLength));
    const statementBytes = Buffer.byteLength(statement, "utf8");
    if (statementBytes > 95000) {
      throw new Error(`Pernyataan SQL terlalu besar (${statementBytes} byte; batas aman 95 KB, D1 menolak di atas 100 KB): ${article.permalinkSlug}`);
    }
    if (!thumbsOnly) statements.push(statement);
    for (let offset = firstLength; !thumbsOnly && offset < coverData.length; offset += 80000) {
      const chunk = coverData.slice(offset, offset + 80000);
      statements.push(
        `UPDATE contributions SET cover_data = cover_data || ${sqlString(chunk)}\n` +
        `WHERE permalink_slug = ${sqlString(article.permalinkSlug)} AND length(cover_data) = ${offset};`,
      );
    }
    const thumbPath = join(thumbDir, basename(article.thumbnailUrl));
    if (existsSync(thumbPath)) {
      const thumbBytes = readFileSync(thumbPath);
      if (thumbBytes.length > 60 * 1024) throw new Error(`Thumbnail lebih dari 60 KB: ${article.permalinkSlug}`);
      const thumbData = `data:image/jpeg;base64,${thumbBytes.toString("base64")}`;
      // Hanya bila sampul masih persis sama dengan yang diimpor; sampul yang diganti moderator
      // sudah mengosongkan thumb_data dan tidak boleh diberi thumbnail lama.
      statements.push(
        `UPDATE contributions SET thumb_data = ${sqlString(thumbData)}\n` +
        `WHERE permalink_slug = ${sqlString(article.permalinkSlug)} AND thumb_data IS NULL AND length(cover_data) = ${coverData.length};`,
      );
    } else if (thumbsOnly) {
      throw new Error(`Thumbnail belum ada: ${basename(article.thumbnailUrl)} (jalankan scripts/generate-bacaan-thumbs.ps1)`);
    }
  }
  return statements;
}

const args = new Set(process.argv.slice(2));
const execute = args.has("--execute");
const remote = args.has("--remote");

const uuArticleSlugs = new Set([
  "uu-gerakan-pramuka-ringkasan",
  "uu-pendidikan-kepramukaan-kode-metode-jenjang",
  "uu-kelembagaan-gerakan-pramuka-peran-pemerintah",
]);
const allArticles = loadBacaanAwal();
const onlyArg = process.argv.slice(2).find((arg) => arg.startsWith("--only="));
const onlySlugs = onlyArg ? onlyArg.slice("--only=".length).split(",").map((slug) => slug.trim()).filter(Boolean) : [];
const articles = onlySlugs.length
  ? allArticles.filter((article) => onlySlugs.includes(article.permalinkSlug))
  : args.has("--uu-articles")
    ? allArticles.filter((article) => uuArticleSlugs.has(article.permalinkSlug))
    : allArticles;
if (onlySlugs.length && articles.length !== new Set(onlySlugs).size) {
  const found = new Set(articles.map((article) => article.permalinkSlug));
  throw new Error(`Impor --only tidak menemukan: ${onlySlugs.filter((slug) => !found.has(slug)).join(", ")}`);
}
if (!onlySlugs.length && args.has("--uu-articles") && new Set(articles.map((article) => article.permalinkSlug)).size !== uuArticleSlugs.size) {
  throw new Error("Impor --uu-articles harus menemukan tepat tiga artikel UU yang diminta.");
}
if (args.has("--list-covers")) {
  console.log(JSON.stringify([...new Set(articles.map((article) => basename(article.thumbnailUrl)))]));
  process.exit(0);
}
const statements = buildStatements(articles, args.has("--thumbs-only"));
const sql =
  `-- Impor ${articles.length} artikel Bacaan redaksi dari src/lib/bacaan-awal.ts ke contributions.\n` +
  `-- Dibangkitkan oleh scripts/import-bacaan-redaksi.mjs — jangan edit manual.\n` +
  `-- Idempotent: jalankan ulang tidak membuat duplikat dan tidak menimpa edit admin.\n\n` +
  `${statements.join("\n\n")}\n`;
writeFileSync(sqlPath, sql);

console.log(`${articles.length} artikel Bacaan redaksi -> ${sqlPath}`);
for (const article of articles) {
  const words = articleWordCount(article.content);
  console.log(`  ${article.permalinkSlug} | ${article.category.id} | ${article.kind} | ${words} kata`);
}

if (execute) {
  const target = remote ? "remote (produksi)" : "lokal";
  console.log(`Menjalankan impor ke D1 ${target} ...`);
  const result = spawnSync(
    "npx",
    ["--yes", "wrangler@4.103.0", "d1", "execute", "DB", ...(remote ? ["--remote"] : ["--local"]), "--file", sqlPath],
    { stdio: "inherit", cwd: root },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
  console.log("Impor selesai.");
}
