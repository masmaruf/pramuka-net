import { timingSafeEqual } from 'node:crypto';
import { fail, json } from './http.js';
import { getSession, issueSession, requireSession } from './session.js';
import {
  exchangeGoogleCode,
  fetchGoogleProfile,
  googleAuthUrl,
  googleConfig,
  makeStateCookie,
  oauthErrorPage,
  readStateCookie,
} from './google.js';

// Alur Google di bawah /api/auth/google:
//   GET  /api/auth/google                 mulai masuk ke akun yang sudah tertaut
//   GET  /api/auth/google?mode=link       mulai menautkan Google ke akun yang sedang masuk
//   GET  /api/auth/google/callback        tujuan kembali dari Google (mode dibaca dari cookie state)
//   GET  /api/auth/google/status          { available, linked }
//   POST /api/auth/google/unlink          lepas tautan akun yang sedang masuk
// Hanya `sub` Google yang disimpan (users.google_sub). Pendaftaran akun tidak lewat sini.

const encoder = new TextEncoder();
const notConfigured = 'Masuk dengan Google belum dikonfigurasi. Silakan masuk dengan username dan kata sandi.';
const linkErrorPage = { title: 'Menautkan Google gagal', backHref: '/profil', backLabel: 'Kembali ke Profil' };

function hex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function clientIp(request) {
  return request.headers.get('CF-Connecting-IP') || 'unknown';
}

async function status(db, request, env) {
  const session = await getSession(request, env);
  const row = session ? await db.prepare('SELECT google_sub IS NOT NULL AS linked FROM users WHERE id = ?').bind(session.id).first() : null;
  return json({ available: googleConfig(env) !== null, linked: Boolean(row?.linked) });
}

async function unlink(db, request, env) {
  const session = await requireSession(request, env);
  await db.prepare('UPDATE users SET google_sub = NULL WHERE id = ?').bind(session.id).run();
  return json({ ok: true });
}

async function start(db, request, env, incrementLimit) {
  const config = googleConfig(env);
  if (!config) return oauthErrorPage(notConfigured, 503);
  // mode=link menautkan Google ke akun yang sedang masuk; tanpa itu, alur hanya masuk ke akun yang sudah tertaut.
  const mode = new URL(request.url).searchParams.get('mode') === 'link' ? 'link' : 'login';
  if (mode === 'link' && !(await getSession(request, env))) {
    return oauthErrorPage('Masuk dulu dengan username dan kata sandi, lalu tautkan akun Google dari halaman Profil.', 401, linkErrorPage);
  }
  await incrementLimit(db, 'google', 'ip', clientIp(request));
  const state = hex(crypto.getRandomValues(new Uint8Array(16)));
  return new Response(null, {
    status: 302,
    headers: {
      Location: googleAuthUrl(request, config.clientId, state),
      // Cookie menyimpan state dan mode; pemeriksaan state di callback mengikat keduanya ke browser ini.
      'Set-Cookie': makeStateCookie(request, `${state}.${mode}`, 600),
      'Cache-Control': 'private, no-store',
    },
  });
}

async function callback(db, request, env, incrementLimit) {
  const config = googleConfig(env);
  if (!config) return oauthErrorPage(notConfigured, 503);
  await incrementLimit(db, 'google', 'ip', clientIp(request));
  const url = new URL(request.url);
  const code = url.searchParams.get('code') ?? '';
  const state = url.searchParams.get('state') ?? '';
  const [expectedState = '', cookieMode = ''] = (readStateCookie(request) ?? '').split('.');
  const mode = cookieMode === 'link' ? 'link' : 'login';
  const clearState = makeStateCookie(request, '', 0);
  const failPage = (message) => {
    const page = oauthErrorPage(message, 400, mode === 'link' ? linkErrorPage : undefined);
    page.headers.set('Set-Cookie', clearState);
    return page;
  };
  if (!code || !state || !expectedState || state.length !== expectedState.length
    || !timingSafeEqual(encoder.encode(state), encoder.encode(expectedState))) {
    return failPage('Tautan masuk tidak valid atau sudah kedaluwarsa. Silakan coba lagi dari halaman masuk.');
  }
  const accessToken = await exchangeGoogleCode(request, config, code);
  if (!accessToken) return failPage('Google menolak penukaran kode masuk. Silakan coba lagi.');
  const profile = await fetchGoogleProfile(accessToken);
  if (!profile) return failPage('Profil Google tidak dapat dibaca. Silakan coba lagi.');

  if (mode === 'link') {
    const session = await getSession(request, env);
    if (!session) return failPage('Sesi berakhir. Masuk lagi dengan username dan kata sandi, lalu ulangi penautan.');
    const owner = await db.prepare('SELECT id FROM users WHERE google_sub = ?').bind(profile.sub).first();
    if (owner && owner.id !== session.id) return failPage('Akun Google ini sudah tertaut ke akun Pramuka.net lain.');
    if (!owner) {
      let changes = 0;
      try {
        changes = (await db.prepare('UPDATE users SET google_sub = ? WHERE id = ? AND google_sub IS NULL')
          .bind(profile.sub, session.id).run()).meta.changes;
      } catch {
        // Indeks unik google_sub: akun Google yang sama baru saja ditautkan oleh akun lain.
        return failPage('Akun Google ini sudah tertaut ke akun Pramuka.net lain.');
      }
      if (!changes) return failPage('Akunmu sudah tertaut dengan akun Google lain. Lepas tautan lebih dulu di halaman Profil.');
    }
    const headers = new Headers({ Location: '/profil?google=tertaut', 'Cache-Control': 'private, no-store' });
    headers.append('Set-Cookie', clearState);
    return new Response(null, { status: 302, headers });
  }

  const existing = await db.prepare('SELECT id, status, password_hash FROM users WHERE google_sub = ?')
    .bind(profile.sub).first();
  // Masuk hanya ke akun yang sudah ditautkan; pendaftaran tetap lewat formulir (konfirmasi usia 18+).
  if (!existing) return failPage('Akun Google ini belum tertaut. Masuk dengan username dan kata sandi, lalu tautkan Google dari halaman Profil.');
  if (existing.status === 'nonaktif') return failPage('Akun ini dinonaktifkan. Hubungi admin untuk mengaktifkan kembali.');
  const cookie = await issueSession(db, existing.id, request, existing.password_hash);
  if (!cookie) return failPage('Sesi tidak dapat dibuat. Silakan coba lagi.');
  // Set-Cookie tidak boleh digabung dalam satu header: kirim dua header terpisah.
  const headers = new Headers({ Location: '/profil', 'Cache-Control': 'private, no-store' });
  headers.append('Set-Cookie', cookie);
  headers.append('Set-Cookie', clearState);
  return new Response(null, { status: 302, headers });
}

/** `rest` adalah sisa segmen setelah /api/auth/google. `incrementLimit` datang dari rute auth (pembatas laju bersama). */
export async function googleRoute({ request, env, db, rest, incrementLimit }) {
  const [action, ...extra] = rest;
  if (extra.length || (action !== undefined && !['callback', 'status', 'unlink'].includes(action))) fail(404, 'Rute akun tidak ditemukan');
  if (action === 'unlink') {
    if (request.method !== 'POST') fail(405, 'Metode tidak diizinkan');
    return unlink(db, request, env);
  }
  if (request.method !== 'GET') fail(405, 'Metode tidak diizinkan');
  if (action === 'status') return status(db, request, env);
  return action === 'callback' ? callback(db, request, env, incrementLimit) : start(db, request, env, incrementLimit);
}
