import { serveArticle } from "./_shared/article-page.js";

export function onRequest(context) {
  return serveArticle(context, new URL(context.request.url).searchParams.get("artikel"));
}
