const CONFIG = {
  SITE_NAME: "ZyanHUB",
  SUPABASE_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",
  PASS_SALT: "zyanhub_x9Kq2LmP7vRt4WsE8nYb",

  NOKOS_KEY: "znk_464f45f79ba5d7e0ee59ad0ef49745b67e0d1320a27a079d",
  NOKOS_SERVERS: {
    app: "/zk/app", s1: "/zk/s1", s2: "/zk/s2", s3: "/zk/s3",
    s4: "/zk/s4", s5: "/zk/s5", s6: "/zk/s6", s7: "/zk/s7"
  },

  // PAYMENT GATEWAY
  PAYMENT_BASE: "https://www.fandirr.store/api/payment",
  PAYMENT_PROXY: "/pay",
  PAYMENT_KEY: "163eb1d40912e77fee32c70935aacb137055dc91b6bfc77ba43f1636014cf5b8",
  
  // ⚠️ PENTING: Sesuaikan path di bawah ini dengan dokumentasi fandirr.store
  // Jika error 404 berlanjut, cek dashboard fandirr.store Anda, mungkin path-nya "/qris" atau "/transaction"
  PAYMENT_CREATE_PATH: "/create",
  PAYMENT_STATUS_PATH: "/status",

  TG_BOT_TOKEN: "9156022514:AAEP9TXLIQ-8YHAvcigeKzaUJYgGrFkI4uY",
  TG_ADMIN_CHAT_ID: "7538115151",

  QRIS_IMAGE: "qr_ID1025390964274_06.12.26_1796492800_1796492800557.jpeg",
  DEPOSIT_MIN: 2000,
  DEPOSIT_PRESETS: [2000, 5000, 10000, 20000, 50000, 100000],
  
  MARKUP_PERCENT: 0, // Akan ditimpa oleh pengaturan dari database Supabase

  PREMIUM_PRODUCTS: [
    { id: "netflix-1m", name: "Netflix 1 Bulan Sharing", price: 35000, desc: "Akses 1 bulan, 1 profil, HD" },
    { id: "canva-1y",   name: "Canva Pro 1 Tahun",        price: 45000, desc: "Akses 1 tahun, semua fitur Pro" }
  ]
};