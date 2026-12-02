// /baca?artikel=<slug> -> 301 ke permalink kanonis /bacaan/<slug>.
// Aturan _redirects Pages tidak bisa membedakan query string (semua
// /baca?artikel=... jatuh ke satu aturan), jadi redirect dilakukan di sini
// lewat D1. Tanpa ?artikel= atau bila slug tak dikenal, teruskan ke halaman
// statis /baca seperti biasa. Kegagalan apa pun tidak boleh merusak /baca.
export async function onRequest(context) {
  const { request, env } = context;
  try {
    const url = new URL(request.url);
    const slug = url.searchParams.get("artikel");
    if (slug && env.DB) {
      const row = await env.DB.prepare(
        "SELECT permalink_slug FROM contributions WHERE slug = ? AND deleted_at IS NULL",
      )
        .bind(slug)
        .first();
      if (row && row.permalink_slug) {
        return Response.redirect(`${url.origin}/bacaan/${row.permalink_slug}`, 301);
      }
    }
  } catch (error) {
    console.error("baca redirect failure", error && error.name);
  }
  return context.next();
}
