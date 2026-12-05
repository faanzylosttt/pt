/* ============================================================
   ZyanHUB — config.js
   Semua konfigurasi dan key ada di sini.
   Ganti nilai bertanda ISI_... sesuai milik Anda.
   ============================================================ */

const CONFIG = {
  SITE_NAME: "ZyanHUB",

  /* --- Supabase (akses hanya lewat RPC /rest/v1/rpc) --- */
  SUPABASE_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",

  /* --- Hash password user (jangan diganti setelah ada user) --- */
  PASS_SALT: "zyanhub_x9Kq2LmP7vRt4WsE8nYb",

  /* --- Provider Nokos (isi key sendiri) --- */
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

  /* --- Payment gateway (untuk referensi manual, tidak dipakai langsung) --- */
  PAYMENT_BASE: "https://www.fandirr.store/api/payment",
  PAYMENT_KEY: "163eb1d40912e77fee32c70935aacb137055dc91b6bfc77ba43f1636014cf5b8",

  /* --- Telegram bot admin --- */
  TG_BOT_TOKEN: "9156022514:AAEP9TXLIQ-8YHAvcigeKzaUJYgGrFkI4uY",
  TG_ADMIN_CHAT_ID: "7538115151",

  /* --- Deposit manual QRIS --- */
  QRIS_IMAGE: "qris.png",
  DEPOSIT_MIN: 2000,
  DEPOSIT_PRESETS: [2000, 5000, 10000, 20000, 50000, 100000],

  /* --- Markup harga Nokos (persen). 0 = tanpa markup --- */
  MARKUP_PERCENT: 0,

  /* --- Katalog Aplikasi Premium (mudah diedit) --- */
  PREMIUM_PRODUCTS: [
    { id: "netflix-1m", name: "Netflix 1 Bulan Sharing", price: 35000, desc: "Akses 1 bulan, 1 profil, kualitas HD" },
    { id: "canva-1y",  name: "Canva Pro 1 Tahun",        price: 45000, desc: "Akses 1 tahun, semua fitur Pro" }
  ]
};