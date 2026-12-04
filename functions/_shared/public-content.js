import sanitizeHtml from "sanitize-html";

const htmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

const allowedRichText = {
  allowedTags: ["p", "h2", "h3", "h4", "strong", "em", "b", "i", "ul", "ol", "li", "a", "figure", "img", "figcaption", "blockquote", "aside", "div", "table", "caption", "thead", "tbody", "tr", "th", "td", "details", "summary", "br", "hr", "dl", "dt", "dd", "code", "pre"],
  allowedAttributes: {
    h2: ["id"], h3: ["id"], h4: ["id"], a: ["href", "rel"], img: ["src", "alt", "width", "height", "loading", "decoding"],
    aside: ["class", "aria-label"], div: ["class", "role", "aria-label", "aria-labelledby", "tabindex"],
    caption: ["id"], th: ["scope", "colspan", "rowspan"], td: ["colspan", "rowspan"], ol: ["start"],
  },
  allowedClasses: { aside: ["article-note"], div: ["article-table"] },
  allowProtocolRelative: false,
  allowedSchemes: ["http", "https"],
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer ugc" }),
    img(tagName, attribs) {
      // Only repo-hosted editorial assets or the same site's moderated covers.
      if (!/^\/(?:images\/|api\/articles\/)/.test(attribs.src ?? "") || /[\\\s]/.test(attribs.src ?? "")) delete attribs.src;
      return { tagName, attribs };
    },
  },
  exclusiveFilter: (frame) => frame.tag === "img" && !frame.attribs.src,
};

// Judul bagian pada artikel teks biasa: blok satu baris dianggap judul
// bila pendek, tanpa tanda akhir kalimat, bukan daftar/tautan/tahun.
// Blok pertama dikecualikan: ia biasanya gema judul atau kalimat pembuka.
// Aturan yang sama (duplikat) ada di src/lib/plain-headings.ts untuk
// pembaca Next.js — ubah keduanya bila aturan berubah. Tervalidasi ke
// 41 artikel teks biasa di D1 (4 Des 2026): 237 judul, 0 false positive.
function isPlainHeading(text) {
  if (text.length < 3 || text.length > 70) return false;
  if (/^(•\s|[-*]\s|>\s|https?:\/\/|Baca juga|Sumber:)/.test(text)) return false;
  if (/[.?!…:;,]$/.test(text)) return false;
  if (/\d{4}/.test(text)) return false;
  return true;
}

function plainHeadingId(text, used) {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "bagian";
  let id = base;
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

export function publicContentHtml(content, editorial) {
  if (editorial && /^\s*<[a-z][\w-]*(?:\s|>)/i.test(content)) return sanitizeHtml(content, allowedRichText);

  const blocks = [];
  let list = [];
  function finishList() {
    if (!list.length) return;
    blocks.push(`<ul>${list.join("")}</ul>`);
    list = [];
  }
  const usedIds = new Set();
  let firstBlock = true;
  for (const block of content.trim().split(/\n[^\S\n]*\n+/)) {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length) continue;
    const isFirst = firstBlock;
    firstBlock = false;
    if (lines.length && lines.every((line) => line.startsWith("• "))) {
      for (const line of lines) list.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else if (lines.length === 1 && !isFirst && isPlainHeading(lines[0])) {
      finishList();
      blocks.push(`<h2 id="${plainHeadingId(lines[0], usedIds)}">${escapeHtml(lines[0])}</h2>`);
    } else if (lines.length) {
      finishList();
      blocks.push(`<p>${lines.map(escapeHtml).join("<br>")}</p>`);
    }
  }
  finishList();
  return blocks.join("\n");
}
