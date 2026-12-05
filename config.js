// config.js — Konfigurasi & API Key
// ⚠️ File ini dibaca publik. JANGAN taruh secret/service role key di sini.
const CONFIG = {
  SITE_NAME: "ZyanHUB",

  // Supabase (publishable key — aman di frontend)
  SUPABASE_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",
  PASS_SALT: "zyanhub_salt_ganti_dengan_acak_panjang",

  // Nokos API
  NOKOS_KEY: "znk_464f45f79ba5d7e0ee59ad0ef49745b67e0d1320a27a079d",
  NOKOS_SERVERS: {
    app: "https://zakzznokos.com/api/app",
    s1: "https://zakzznokos.com/api/s1",
    s2: "https://zakzznokos.com/api/s2",
    s3: "https://zakzznokos.com/api/s3",
    s4: "https://zakzznokos.com/api/s4",
    s5: "https://zakzznokos.com/api/s5",
    s6: "https://zakzznokos.com/api/s6",
    s7: "https://zakzznokos.com/api/s7"
  },

  // ⚠️ URL Cloudflare Worker (deploy dulu, lihat langkah 3)
  PAYMENT_PROXY_BASE: "https://zyanhub-pay.andrian000062.workers.dev/",

  // Telegram admin
  TG_BOT_TOKEN: "9156022514:AAEP9TXLIQ-8YHAvcigeKzaUJYgGrFkI4uY",
  TG_ADMIN_CHAT_ID: "7538115151"
};