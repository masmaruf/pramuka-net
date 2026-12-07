import { serveEvent, validEventSlug } from "../_shared/event-page.js";

// /event/kirim and /event/detail are exported pages: let the static asset server answer them.
export function onRequest(context) {
  const { slug } = context.params;
  return validEventSlug(slug) ? serveEvent(context, slug) : context.next();
}
