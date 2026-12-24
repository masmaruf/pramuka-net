// public/_headers tidak berlaku untuk respons Pages Functions, jadi header
// yang sama dipasang di sini. Jaga keduanya tetap selaras.
// Referrer-Policy dan X-Content-Type-Options dikirim Pages secara bawaan untuk aset
// statis; respons Functions tidak mendapatkannya, jadi keduanya dipasang di sini.
const basePolicy = "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'";

// Respons yang sudah membawa CSP sendiri (gambar sampul, poster, dan produk afiliasi:
// "default-src 'none'; sandbox") tidak boleh ditimpa oleh kebijakan dasar yang lebih
// longgar. Direktif dasar yang belum ada ditambahkan di belakangnya.
function withBasePolicy(routePolicy) {
  if (!routePolicy) return basePolicy;
  const present = new Set(routePolicy.split(";").map((directive) => directive.trim().split(/\s+/)[0].toLowerCase()).filter(Boolean));
  const missing = basePolicy.split("; ").filter((directive) => !present.has(directive.split(" ")[0]));
  return [routePolicy, ...missing].join("; ");
}

export async function onRequest(context) {
  const response = await context.next();
  const secured = new Response(response.body, response);
  secured.headers.set("Strict-Transport-Security", "max-age=31536000");
  secured.headers.set("X-Frame-Options", "DENY");
  secured.headers.set("Content-Security-Policy", withBasePolicy(response.headers.get("Content-Security-Policy")));
  secured.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  secured.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  secured.headers.set("X-Content-Type-Options", "nosniff");
  return secured;
}
