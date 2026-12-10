import { serveAuthor } from "../_shared/author-page.js";

export function onRequest(context) {
  return serveAuthor(context, context.params.username);
}
