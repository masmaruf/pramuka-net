import { body, endpoint, fail } from '../../_shared/http.js';
import { beginGoogleFlow, cancelGoogleFlow, finishGoogleFlow, googleStatus } from '../../_shared/google.js';

export const onRequest = endpoint(async ({ request, env, params }) => {
  const [route, ...rest] = Array.isArray(params.route) ? params.route : [params.route];
  if (!route || rest.length) fail(404, 'Rute Google tidak ditemukan');
  switch (route) {
    case 'status':
      if (request.method === 'GET') return googleStatus(env, request);
      break;
    case 'start':
      if (request.method === 'POST') {
        const { intent } = await body(request, 1024);
        if (intent !== 'login' && intent !== 'register') fail(400, 'Tujuan masuk dengan Google tidak valid');
        return beginGoogleFlow(env, request, intent);
      }
      break;
    case 'cancel':
      if (request.method === 'POST') return cancelGoogleFlow(env, request);
      break;
    case 'callback':
      if (request.method === 'GET') return finishGoogleFlow(env, request);
      break;
    default:
      fail(404, 'Rute Google tidak ditemukan');
  }
  fail(405, 'Metode tidak diizinkan');
});
