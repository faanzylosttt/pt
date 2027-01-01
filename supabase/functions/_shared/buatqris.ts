import { env } from "./util.ts";

const BASE = "https://api.buatqris.site";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

/**
 * Satu-satunya pintu ke BuatQris.
 * Hanya action yang dikirim; tidak ada field yang dikarang di luar
 * dokumen resmi. Field tambahan (mis. withdraw) bisa lewat env JSON.
 */
export async function bq(params: Record<string, string>) {
  const body = new URLSearchParams({
    account_id: env("BUATQRIS_ACCOUNT_ID"),
    secret_token: env("BUATQRIS_SECRET"),
    ...params,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": UA,
        "X-App-Name": "Zyanox Studio",
        "X-App-Version": "1.0.0",
      },
      body: body.toString(),
      signal: controller.signal,
    });
    const text = await res.text();
    let data: any = null;
    try { data = JSON.parse(text); } catch { /* bukan JSON */ }
    return { status: res.status, data, text: text.slice(0, 2000) };
  } finally {
    clearTimeout(timer);
  }
}

export function extraParams(): Record<string, string> {
  try {
    const raw = env("BUATQRIS_WITHDRAW_EXTRA");
    if (!raw) return {};
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object") return {};
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, String(v)]));
  } catch {
    return {};
  }
}