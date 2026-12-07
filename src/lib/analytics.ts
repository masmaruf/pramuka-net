// Google Analytics 4, hanya berjalan setelah pengunjung mengizinkan. Tidak ada
// skrip pihak ketiga yang dimuat sebelum itu (HTML ekspor tidak memuat gtag).
export const GA_MEASUREMENT_ID = "G-R3T3QKR3VR";
export const CONSENT_KEY = "pramuka-analytics-consent";
export const SETTINGS_EVENT = "pramuka:analytics-settings";

export type AnalyticsConsent = "granted" | "denied";

// Halaman akun dan formulir kiriman tidak diukur, meskipun pengunjung mengizinkan.
const excludedPaths = ["/login", "/register", "/profil", "/admin", "/kirim-artikel", "/event/kirim"];

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function isExcludedPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return excludedPaths.some((excluded) => path === excluded || path.startsWith(`${excluded}/`));
}

export function readConsent(): AnalyticsConsent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: AnalyticsConsent): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Penyimpanan diblokir: pilihan berlaku sampai halaman ditutup.
  }
}

let enabled = false;
let loaded = false;

export function enableAnalytics(): void {
  const win = window as AnalyticsWindow;
  enabled = true;
  if (loaded) return;
  loaded = true;

  // GA memeriksa flag ini pada setiap pengiriman, jadi perpindahan halaman di sisi klien
  // ke /login dan sejenisnya tidak terkirim dan penarikan izin langsung berlaku.
  Object.defineProperty(win, `ga-disable-${GA_MEASUREMENT_ID}`, {
    configurable: true,
    get: () => !enabled || isExcludedPath(win.location.pathname),
  });

  win.dataLayer = win.dataLayer ?? [];
  // gtag.js hanya memproses objek `arguments`, bukan array.
  win.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  win.gtag("js", new Date());
  win.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function disableAnalytics(): void {
  enabled = false;
  const names = ["_ga", `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, "")}`];
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
