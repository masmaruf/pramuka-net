"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api-client";

interface GoogleStatus {
  /** GOOGLE_CLIENT_ID dan GOOGLE_CLIENT_SECRET terpasang di server. */
  available: boolean;
  /** Akun yang sedang masuk sudah menautkan Google. Selalu false bila belum masuk. */
  linked: boolean;
}

export function useGoogleAccount() {
  const [status, setStatus] = useState<GoogleStatus | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api<GoogleStatus>("/api/auth/google/status", { signal: controller.signal }).then(
      (result) => {
        if (!controller.signal.aborted) setStatus(result);
      },
      () => {
        // Status tidak terbaca: sembunyikan alur Google, login sandi tetap tersedia.
        if (!controller.signal.aborted) setStatus({ available: false, linked: false });
      },
    );
    return () => controller.abort();
  }, [revision]);

  const unlink = useCallback(async () => {
    await api<{ ok: true }>("/api/auth/google/unlink", { method: "POST" });
    setRevision((value) => value + 1);
  }, []);

  return {
    isLoading: status === null,
    available: status?.available ?? false,
    linked: status?.linked ?? false,
    unlink,
  };
}
