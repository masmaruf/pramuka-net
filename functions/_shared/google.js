// Google Sign-In (OAuth 2.0 Authorization Code flow, scope openid email profile).
// Kredensial dibaca dari env Pages: GOOGLE_CLIENT_ID dan GOOGLE_CLIENT_SECRET.
// Tanpa keduanya, alur Google nonaktif dan endpoint menjawab 503 yang jelas;
// alur email + kata sandi tetap jalan penuh.

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_USERINFO_URL = 'https://openidconnect.googleapis.com/v1/userinfo';

export function googleConfig(env) {
  const clientId = typeof env.GOOGLE_CLIENT_ID === 'string' ? env.GOOGLE_CLIENT_ID.trim() : '';
  const clientSecret = typeof env.GOOGLE_CLIENT_SECRET === 'string' ? env.GOOGLE_CLIENT_SECRET.trim() : '';
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

export function googleRedirectUri(request) {
  return new URL('/api/auth/google/callback', request.url).toString();
}

export function googleAuthUrl(request, clientId, state) {
  const url = new URL(GOOGLE_AUTH_URL);
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', googleRedirectUri(request));
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');
  return url.toString();
}

export function stateCookieName(request) {
  return new URL(request.url).protocol === 'https:' ? '__Host-pramuka_oauth_state' : 'pramuka_oauth_state';
}

export function makeStateCookie(request, value, maxAgeSeconds) {
  const name = stateCookieName(request);
  const secure = name.startsWith('__Host-') ? '; Secure' : '';
  return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secure}`;
}

export function readStateCookie(request) {
  const prefix = `${stateCookieName(request)}=`;
  return request.headers.get('Cookie')?.split(/;\s*/).find((entry) => entry.startsWith(prefix))?.slice(prefix.length) ?? null;
}

export async function exchangeGoogleCode(request, config, code) {
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: googleRedirectUri(request),
      grant_type: 'authorization_code',
    }),
  });
  if (!response.ok) return null;
  const data = await response.json().catch(() => null);
  return typeof data?.access_token === 'string' ? data.access_token : null;
}

export async function fetchGoogleProfile(accessToken) {
  const response = await fetch(GOOGLE_USERINFO_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) return null;
  const profile = await response.json().catch(() => null);
  if (!profile || typeof profile.sub !== 'string' || !profile.sub) return null;
  // Hanya terima email yang sudah diverifikasi Google.
  if (typeof profile.email === 'string' && profile.email && profile.email_verified !== true) return null;
  return {
    sub: profile.sub,
    email: typeof profile.email === 'string' && profile.email ? profile.email : null,
    name: typeof profile.name === 'string' && profile.name.trim() ? profile.name.trim() : null,
  };
}

// Halaman galat sederhana untuk alur OAuth (GET): tanpa JSON, supaya
// pengguna yang mengeklik tombol Google atau diarahkan kembali dari Google
// melihat pesan yang jelas. Dipakai juga saat Google belum dikonfigurasi
// (status 503) — bukan JSON mentah.
export function oauthErrorPage(message, status = 400) {
  const safe = message.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return new Response(
    `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<title>Masuk dengan Google gagal — Pramuka.net</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem;line-height:1.6">` +
    `<h1>Masuk dengan Google gagal</h1><p>${safe}</p>` +
    `<p><a href="/login">Kembali ke halaman masuk</a> atau coba daftar/masuk dengan email dan kata sandi.</p>` +
    `</body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' } },
  );
}
