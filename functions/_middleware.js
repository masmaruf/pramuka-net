// public/_headers tidak berlaku untuk respons Pages Functions, jadi header
// yang sama dipasang di sini. Jaga keduanya tetap selaras.
export async function onRequest(context) {
  const response = await context.next();
  const secured = new Response(response.body, response);
  secured.headers.set("Strict-Transport-Security", "max-age=31536000");
  secured.headers.set("X-Frame-Options", "DENY");
  return secured;
}
