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

export function publicContentHtml(content, editorial) {
  if (editorial && /^\s*<[a-z][\w-]*(?:\s|>)/i.test(content)) return sanitizeHtml(content, allowedRichText);

  const blocks = [];
  let list = [];
  function finishList() {
    if (!list.length) return;
    blocks.push(`<ul>${list.join("")}</ul>`);
    list = [];
  }
  for (const block of content.trim().split(/\n[^\S\n]*\n+/)) {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length && lines.every((line) => line.startsWith("• "))) {
      for (const line of lines) list.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else if (lines.length) {
      finishList();
      blocks.push(`<p>${lines.map(escapeHtml).join("<br>")}</p>`);
    }
  }
  finishList();
  return blocks.join("\n");
}
