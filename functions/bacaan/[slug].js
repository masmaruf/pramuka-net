import { serveArticle } from "../_shared/article-page.js";
import { validPublicSlug } from "../_shared/published.js";

export function onRequest(context) {
  const { slug } = context.params;
  return validPublicSlug(slug) ? serveArticle(context, slug, "bacaan") : context.next();
}
