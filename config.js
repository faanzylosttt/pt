// config.js — Konfigurasi & API Key
// ⚠️  File ini dibaca publik oleh browser. JANGAN pernah taruh secret/service_role key di sini.
const CONFIG = {
  SITE_NAME: "ZyanHUB",
  PAYMENT_BASE: "https://www.fandirr.store/api/payment",
  PAYMENT_KEY: "163eb1d40912e77fee32c70935aacb137055dc91b6bfc77ba43f1636014cf5b8",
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
  // ==== Supabase (pakai PUBLISHABLE key, BUKAN secret) ====
  SUPABASE_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",

  PASS_SALT: "zyanhub_salt_ganti_dengan_acak_panjang",
  TG_BOT_TOKEN: "9156022514:AAEP9TXLIQ-8YHAvcigeKzaUJYgGrFkI4uY",
  TG_ADMIN_CHAT_ID: "7538115151"
};