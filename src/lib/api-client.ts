export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(path: string, { method = "GET", data, signal }: {
  method?: string;
  data?: unknown;
  signal?: AbortSignal;
} = {}): Promise<T> {
  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    cache: "no-store",
    headers: data === undefined ? undefined : { "Content-Type": "application/json" },
    body: data === undefined ? undefined : JSON.stringify(data),
    signal,
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result === null) {
    throw new ApiError(response.status, result?.error ?? "Layanan tidak tersedia. Silakan coba lagi.", result);
  }
  return result as T;
}
