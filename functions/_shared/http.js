class HttpError extends Error {
  constructor(status, message, extra) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

export function fail(status, message, extra) {
  throw new HttpError(status, message, extra);
}

export function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { ...headers, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}

export function endpoint(handler) {
  return async (context) => {
    const { request, env } = context;
    try {
      if (!["GET", "HEAD"].includes(request.method) && request.headers.get("Origin") !== new URL(request.url).origin) {
        fail(403, "Asal permintaan tidak diizinkan.");
      }
      if (!env.DB) fail(503, "Penyimpanan akun belum tersedia.");
      return await handler(context);
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message, ...(error.extra ?? {}) }, error.status);
      console.error("Pages API failure", request.method, new URL(request.url).pathname, error?.name);
      return json({ error: "Layanan sedang bermasalah. Silakan coba lagi." }, 500);
    }
  };
}

export async function body(request, maxBytes = 8192) {
  if (request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
    fail(415, "Permintaan harus dalam format JSON.");
  }
  if (Number(request.headers.get("Content-Length")) > maxBytes) fail(413, "Permintaan terlalu besar.");
  if (!request.body) fail(400, "Isi permintaan diperlukan.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        fail(413, "Permintaan terlalu besar.");
      }
      text += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(text + decoder.decode());
    if (!data || Array.isArray(data) || typeof data !== "object") fail(400, "Objek JSON diperlukan.");
    return data;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    fail(400, "Isi permintaan tidak valid.");
  } finally {
    reader.releaseLock();
  }
}

export function requiredString(value, min, max, label) {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.length < min || text.length > max) fail(400, `${label} harus berisi ${min}–${max} karakter.`);
  return text;
}
