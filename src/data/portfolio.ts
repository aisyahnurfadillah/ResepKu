export const PORTFOLIO_OWNER = {
  brandTitle: "ResepKu",
  edition: "Mobile App",
  name: "Aisyah Nur Fadillah",
  initials: "AN",
  nim: "254311001",
  email: "aisyahnurfadillah2006@gmail.com",
  creatorPhoto: "/profile/aisyah.jpg",
  githubHandle: "aisyahnurfadillah",
  githubUrl: "https://github.com/aisyahnurfadillah",
  instagramHandle: "@af.dillaaa",
  instagramUrl: "https://www.instagram.com/af.dillaaa/",
  figmaDesignUrl:
    "https://www.figma.com/design/WfKdXudGcIJPF8ZHVKjJUm/ResepKu-punya-Dilla?node-id=347-336&p=f&t=qIbuQifeyrd5OdnC-0",
  figmaProtoEmbedUrl:
    "https://embed.figma.com/design/WfKdXudGcIJPF8ZHVKjJUm/ResepKu-punya-Dilla?node-id=347-336&embed-host=share",
  headline: "ResepKu: Pendamping Masak Hemat Sesuai Alat Dapurmu.",
  tagline:
    "Perancangan UI/UX aplikasi resep masakan Nusantara dengan penyaringan alat dapur, kalkulator porsi dan biaya otomatis, serta mode memasak ramah dapur.",
};

export interface ShowcaseScreen {
  id: string;
  tag: string;
  category:
    | "onboarding"
    | "beranda"
    | "resep"
    | "tulis"
    | "komunitas"
    | "profil";
  title: string;
  meta: string;
  src: string;
  w: number;
  h: number;
}

export const ALL_31_SCREENS: ShowcaseScreen[] = [
  // Onboarding & Akun (5)
  {
    id: "01-splash",
    tag: "Onboarding",
    category: "onboarding",
    title: "01 · Splash Screen",
    meta: "Identitas ResepKu dan CTA mulai memasak",
    src: "/screens-taste/01-splash.png",
    w: 415,
    h: 900,
  },
  {
    id: "02-masuk",
    tag: "Akun",
    category: "onboarding",
    title: "02 · Masuk",
    meta: "Login email, kata sandi, serta opsi masuk cepat Google & Facebook",
    src: "/screens-taste/02-masuk.png",
    w: 415,
    h: 900,
  },
  {
    id: "03-daftar",
    tag: "Akun",
    category: "onboarding",
    title: "03 · Daftar Akun",
    meta: "Registrasi nama lengkap, email, kata sandi, dan persetujuan",
    src: "/screens-taste/03-daftar.png",
    w: 389,
    h: 900,
  },
  {
    id: "04-verifikasi",
    tag: "Akun",
    category: "onboarding",
    title: "04 · Verifikasi OTP",
    meta: "Input kode verifikasi 4 digit dikirim ke email pengguna",
    src: "/screens-taste/04-verifikasi.png",
    w: 415,
    h: 900,
  },
  {
    id: "05-verifikasi-selesai",
    tag: "Akun",
    category: "onboarding",
    title: "05 · Verifikasi Selesai",
    meta: "Konfirmasi akun aktif dan ringkasan keunggulan sebelum menuju Masuk",
    src: "/screens-taste/05-verifikasi-selesai.png",
    w: 415,
    h: 900,
  },

  // Beranda & Pencarian (9)
  {
    id: "06-beranda",
    tag: "Beranda",
    category: "beranda",
    title: "06 · Beranda & Spotlight",
    meta: "5 chip filter, kartu kaca, dan badge harga per porsi",
    src: "/screens-taste/06-beranda.png",
    w: 335,
    h: 900,
  },
  {
    id: "06a-populer",
    tag: "Beranda",
    category: "beranda",
    title: "06A · Beranda (Populer)",
    meta: "Daftar menu paling sering dimasak pembaca lengkap estimasi biaya",
    src: "/screens-taste/06a-populer.png",
    w: 413,
    h: 900,
  },
  {
    id: "06b-terbaru",
    tag: "Beranda",
    category: "beranda",
    title: "06B · Beranda (Terbaru)",
    meta: "Resep terbaru komunitas dengan waktu masak dan alat dapur",
    src: "/screens-taste/06b-terbaru.png",
    w: 413,
    h: 900,
  },
  {
    id: "06c-alat-saya",
    tag: "Beranda",
    category: "beranda",
    title: "06C · Beranda (Alat Saya)",
    meta: "Filter instan berdasarkan Rice Cooker, Kompor/Wajan, atau Oven",
    src: "/screens-taste/06c-alat-saya.png",
    w: 415,
    h: 900,
  },
  {
    id: "06d-urutkan",
    tag: "Beranda",
    category: "beranda",
    title: "06D · Beranda (Urutkan)",
    meta: "Pengurutan resep berdasarkan termurah, tercepat, atau terpopuler",
    src: "/screens-taste/06d-urutkan.png",
    w: 415,
    h: 900,
  },
  {
    id: "07-pencarian",
    tag: "Pencarian",
    category: "beranda",
    title: "07 · Pencarian Resep",
    meta: "Riwayat pencarian terakhir dan chip bahan populer di dapur",
    src: "/screens-taste/07-pencarian.png",
    w: 415,
    h: 900,
  },
  {
    id: "08-cari-hasil",
    tag: "Pencarian",
    category: "beranda",
    title: "08 · Cari Resep (Alat & Bahan)",
    meta: "Saran resep otomatis berdasarkan bahan yang diketik dan alat dapur",
    src: "/screens-taste/08-cari-hasil.png",
    w: 303,
    h: 900,
  },
  {
    id: "09-modal-filter",
    tag: "Filter",
    category: "beranda",
    title: "09 · Modal Bottom Sheet Filter",
    meta: "Filter biaya per porsi, durasi masak, alat dapur, dan porsi makan",
    src: "/screens-taste/09-modal-filter.png",
    w: 496,
    h: 843,
  },
  {
    id: "10-hasil-pencarian",
    tag: "Pencarian",
    category: "beranda",
    title: "10 · Hasil Pencarian",
    meta: "Daftar resep terfilter lengkap harga per porsi dan waktu masak",
    src: "/screens-taste/10-hasil-pencarian.png",
    w: 375,
    h: 900,
  },

  // Resep & Mode Memasak (4)
  {
    id: "11-detail-resep",
    tag: "Kalkulator",
    category: "resep",
    title: "11 · Detail Resep & Skala Porsi",
    meta: "Hitung biaya dan takaran otomatis untuk 1 sampai 50 porsi",
    src: "/screens-taste/11-detail-resep.png",
    w: 281,
    h: 900,
  },
  {
    id: "15-mode-memasak",
    tag: "Dapur",
    category: "resep",
    title: "15 · Mode Memasak (Font Besar)",
    meta: "Teks langkah ukuran besar 28px dengan pemandu suara & tips porsi",
    src: "/screens-taste/15-mode-memasak.png",
    w: 331,
    h: 900,
  },
  {
    id: "15a-mode-memasak-normal",
    tag: "Dapur",
    category: "resep",
    title: "15A · Mode Memasak (Font Normal)",
    meta: "Tampilan langkah terstruktur dengan checklist bahan per tahap",
    src: "/screens-taste/15a-mode-memasak-normal.png",
    w: 395,
    h: 900,
  },
  {
    id: "16-selesai-masak",
    tag: "Dapur",
    category: "resep",
    title: "16 · Selesai Masak",
    meta: "Layar apresiasi selesai memasak dengan akses langsung beri ulasan",
    src: "/screens-taste/16-selesai-masak.png",
    w: 377,
    h: 900,
  },

  // Tulis Resep & Statistik (4)
  {
    id: "19-tulis-resep",
    tag: "Penulis",
    category: "tulis",
    title: "19 · Tulis Resep (Bahan-Bahan)",
    meta: "Input takaran angka, satuan rumahan, bumbu khusus, dan biaya",
    src: "/screens-taste/19-tulis-resep.png",
    w: 259,
    h: 900,
  },
  {
    id: "20-tulis-langkah",
    tag: "Penulis",
    category: "tulis",
    title: "20 · Tulis Resep (Langkah)",
    meta: "Unggah banyak foto sekaligus berurutan dan susun langkah memasak",
    src: "/screens-taste/20-tulis-langkah.png",
    w: 288,
    h: 900,
  },
  {
    id: "21-tulis-suara",
    tag: "Penulis",
    category: "tulis",
    title: "21 · Tulis Resep (Mode Suara)",
    meta: "Dikte langkah dan takaran bahan lewat suara saat tangan sibuk",
    src: "/screens-taste/21-tulis-suara.png",
    w: 317,
    h: 900,
  },
  {
    id: "22-statistik",
    tag: "Statistik",
    category: "tulis",
    title: "22 · Statistik Penulis",
    meta: "Pantau jumlah dilihat, disimpan, dimasak, foto pembaca, & lencana",
    src: "/screens-taste/22-statistik.png",
    w: 300,
    h: 900,
  },

  // Koleksi & Komunitas (4)
  {
    id: "12-koleksi-saya",
    tag: "Koleksi",
    category: "komunitas",
    title: "12 · Koleksi Saya",
    meta: "Daftar resep tersimpan dengan foto grid dan badge harga porsi",
    src: "/screens-taste/12-koleksi-saya.png",
    w: 341,
    h: 900,
  },
  {
    id: "12b-resep-saya",
    tag: "Koleksi",
    category: "komunitas",
    title: "12B · Resep Saya",
    meta: "Daftar resep terbitan pribadi dan akses cepat ke statistik penulis",
    src: "/screens-taste/12b-resep-saya.png",
    w: 334,
    h: 900,
  },
  {
    id: "17-beri-ulasan",
    tag: "Komunitas",
    category: "komunitas",
    title: "17 · Beri Ulasan",
    meta: "Penilaian bintang, komentar rasa, dan unggah foto hasil masakan",
    src: "/screens-taste/17-beri-ulasan.png",
    w: 377,
    h: 900,
  },
  {
    id: "18-ulasan",
    tag: "Komunitas",
    category: "komunitas",
    title: "18 · Ulasan & Komentar",
    meta: "Ringkasan rating pembaca lengkap 3 foto masakan dari pengguna",
    src: "/screens-taste/18-ulasan.png",
    w: 304,
    h: 900,
  },

  // Profil & Pengaturan (5)
  {
    id: "14-profil",
    tag: "Akun",
    category: "profil",
    title: "14 · Profil Terpadu",
    meta: "Pusat pembaca & penulis: statistik, resep saya, riwayat, dan koleksi",
    src: "/screens-taste/14-profil.png",
    w: 263,
    h: 900,
  },
  {
    id: "23-notifikasi",
    tag: "Notifikasi",
    category: "profil",
    title: "23 · Notifikasi",
    meta: "Pemberitahuan resep dimasak pembaca, komentar baru, dan aktivitas",
    src: "/screens-taste/23-notifikasi.png",
    w: 334,
    h: 900,
  },
  {
    id: "24-riwayat-memasak",
    tag: "Riwayat",
    category: "profil",
    title: "24 · Riwayat Memasak",
    meta: "Catatan pencapaian dapur bulanan dan menu yang sudah dimasak",
    src: "/screens-taste/24-riwayat-memasak.png",
    w: 294,
    h: 900,
  },
  {
    id: "24b-edit-profil",
    tag: "Pengaturan",
    category: "profil",
    title: "24B · Edit Profil",
    meta: "Pembaruan nama, username, bio singkat, dan identitas akun",
    src: "/screens-taste/24b-edit-profil.png",
    w: 386,
    h: 900,
  },
  {
    id: "25-pengaturan-akun",
    tag: "Pengaturan",
    category: "profil",
    title: "25 · Pengaturan Akun",
    meta: "Keamanan akun, pengingat masak, preferensi bahasa, & kualitas foto",
    src: "/screens-taste/25-pengaturan-akun.png",
    w: 415,
    h: 900,
  },
];

// 8 highlight screens used by Overview / Hero
export const TASTE_CREAM_SCREENS: ShowcaseScreen[] = ALL_31_SCREENS.filter((s) =>
  [
    "06-beranda",
    "11-detail-resep",
    "15-mode-memasak",
    "08-cari-hasil",
    "19-tulis-resep",
    "18-ulasan",
    "14-profil",
    "01-splash",
  ].includes(s.id),
);

export interface UserPersonaItem {
  id: string;
  name: string;
  age: string;
  role: string;
  location: string;
  interviewDate: string;
  summary: string;
  coreNeed: string;
  painPoint: string;
  personaSrc: string;
  personaW: number;
  personaH: number;
  journeySrc: string;
  journeyW: number;
  journeyH: number;
}

export const USER_PERSONAS: UserPersonaItem[] = [
  {
    id: "mutya",
    name: "Mutya Yuwan R.",
    age: "19 tahun",
    role: "Mahasiswa Kost",
    location: "Madiun, Indonesia",
    interviewDate: "1 Oktober 2026",
    summary:
      "Mahasiswa aktif yang memasak sendiri malam hari di kost untuk menghemat uang saku dengan alat terbatas (rice cooker dan 1 wajan).",
    coreNeed:
      "Filter resep berdasarkan alat dapur, bahan seadanya di warung kost, budget hemat, dan porsi 1 orang.",
    painPoint:
      "Harus scroll lama, banyak resep memakai bahan yang tidak tersedia, dan takaran bumbu tertulis 'secukupnya'.",
    personaSrc: "/artifacts/persona-mutya.png",
    personaW: 1190,
    personaH: 1001,
    journeySrc: "/artifacts/journey-4.png",
    journeyW: 1600,
    journeyH: 897,
  },
  {
    id: "dewi",
    name: "Dewi",
    age: "45 tahun",
    role: "Penjual UMKM Kantin",
    location: "Madiun, Indonesia",
    interviewDate: "2 Oktober 2026",
    summary:
      "Pemilik kantin yang memasak 3-4 lauk setiap subuh dan mencari variasi menu dagangan yang murah dan laris.",
    coreNeed:
      "Pengatur porsi puluhan (hingga 50 porsi) dengan penyesuaian rasa stabil dan perkiraan modal per porsi.",
    painPoint:
      "Resep aplikasi umumnya untuk 4 orang; saat dikali 12 rasanya berubah asin sehingga bahan terbuang dan rugi.",
    personaSrc: "/artifacts/persona-dewi.png",
    personaW: 1190,
    personaH: 1001,
    journeySrc: "/artifacts/journey-1.png",
    journeyW: 1600,
    journeyH: 897,
  },
  {
    id: "sunarti",
    name: "Sunarti",
    age: "47 tahun",
    role: "Penulis Resep & IRT",
    location: "Madiun, Indonesia",
    interviewDate: "1 Oktober 2026",
    summary:
      "Ibu rumah tangga yang rutin memasak untuk keluarga dan aktif berbagi resep rumahan ke komunitas online.",
    coreNeed:
      "Menulis resep lewat suara saat tangan berminyak, upload foto otomatis berurutan, dan statistik pembaca.",
    painPoint:
      "Sulit memotret langkah karena tangan kotor (foto blur), urutan upload foto acak, dan belum ada apresiasi penulis.",
    personaSrc: "/artifacts/persona-sunarti.png",
    personaW: 1190,
    personaH: 1001,
    journeySrc: "/artifacts/journey-3.png",
    journeyW: 1600,
    journeyH: 897,
  },
  {
    id: "rosida",
    name: "Rosida",
    age: "52 tahun",
    role: "Ibu Rumah Tangga & Rewang",
    location: "Magetan, Indonesia",
    interviewDate: "4 Oktober 2026",
    summary:
      "Ibu rumah tangga yang sering ikut rewang memasak dalam jumlah besar untuk acara hajatan tetangga.",
    coreNeed:
      "Tulisan langkah ukuran besar, panduan suara agar tidak perlu pegang HP, dan skala bumbu otomatis untuk puluhan porsi.",
    painPoint:
      "Teks resep terlalu kecil (harus memakai kacamata), sulit mengira takaran bumbu porsi hajatan, dan bahan sering kurang.",
    personaSrc: "/artifacts/persona-rosida.png",
    personaW: 1207,
    personaH: 1001,
    journeySrc: "/artifacts/journey-2.png",
    journeyW: 1600,
    journeyH: 897,
  },
];

export const COMPETITIVE_SUMMARY = [
  {
    name: "Cookpad",
    rating: "4.4 / 5",
    strength: "Komunitas sangat besar, koleksi resep rumahan melimpah, dan fitur Cooksnap.",
    gap: "Takaran belum otomatis menyesuaikan porsi, belum ada estimasi biaya per resep, upload foto langkah masih ribet, serta fitur premium berbayar.",
  },
  {
    name: "Yummy App",
    rating: "4.4 / 5",
    strength: "Memiliki filter budget, info gizi harian, serta program Kreasiku untuk penulis.",
    gap: "Sebagian resep berbayar (Resep Gold), dominan resep chef dibanding rumahan, dan belum menyediakan skala otomatis hingga 50 porsi.",
  },
  {
    name: "Dapur Umamy",
    rating: "4.8 / 5",
    strength: "Fokus gizi & kalori (NutriExpert), gamifikasi koin, dan info waktu masak jelas.",
    gap: "Dominan promosi produk merek tertentu, belum ada pengatur jumlah porsi maupun hitungan modal, dan banyak banner campaign.",
  },
];

export const EMPATHIZE_INSIGHTS = [
  {
    title: "Keterbatasan Alat & Bahan di Kost",
    desc: "Pengguna kost umumnya hanya memiliki rice cooker dan satu wajan, serta bahan terbatas di warung sekitar sehingga butuh filter alat dan porsi 1 orang.",
  },
  {
    title: "Skala Porsi Besar & Hitungan Modal",
    desc: "Pedagang UMKM dan ibu rewang harus mengalikan resep 4 orang menjadi puluhan porsi secara manual, yang sering membuat rasa terlalu asin dan bahan terbuang.",
  },
  {
    title: "Layar Kecil & Tangan Kotor Saat Memasak",
    desc: "Membaca teks kecil atau memotret langkah sambil tangan berminyak menyulitkan pengguna, sehingga dibutuhkan font besar, panduan suara, dan dikte suara.",
  },
  {
    title: "Kemudahan Mengunggah & Apresiasi Penulis",
    desc: "Penulis resep butuh upload foto langkah yang langsung berurutan, template takaran satuan rumahan, serta statistik jumlah orang yang mencoba resepnya.",
  },
];

export const DEFINE_HMW = [
  "Bagaimana cara membantu pengguna menyaring resep berdasarkan alat dapur, bahan seadanya, serta anggaran per porsi secara cepat?",
  "Bagaimana menyediakan pengatur porsi otomatis (1 hingga 50 porsi) beserta penanda bumbu dan perkiraan modal agar rasa tetap stabil?",
  "Bagaimana membuat proses membaca langkah dan menulis resep tetap nyaman saat tangan sibuk lewat font besar, panduan suara, dan upload foto berurutan?",
];

export interface PriorityQuadrant {
  id: string;
  label: string;
  subtitle: string;
  badgeClass: string;
  items: string[];
}

export const PRIORITIZATION_QUADRANTS: PriorityQuadrant[] = [
  {
    id: "quick-wins",
    label: "Quick Wins (Kerjakan Dulu)",
    subtitle: "Dampak tinggi, usaha ringan",
    badgeClass: "bg-[#4A372C] text-white",
    items: [
      "Kolom takaran wajib diisi angka dan satuan saat menulis resep.",
      "Label di kartu resep: 'Cocok untuk 1 orang' atau 'Cocok untuk suatu acara'.",
      "Mode baca besar: huruf besar dan satu langkah per layar.",
      "Template takaran dengan pilihan satuan tanpa perlu menimbang.",
      "Foto yang diunggah banyak sekaligus langsung tersusun berurutan.",
      "Tips 'tambah bumbu bertahap, cicipi tiap tahap' untuk porsi besar.",
      "Perkiraan biaya per resep dan per porsi.",
    ],
  },
  {
    id: "major-projects",
    label: "Major Projects (Rencanakan)",
    subtitle: "Dampak tinggi, pengembangan inti",
    badgeClass: "bg-[#7C5C49] text-white",
    items: [
      "Tombol pilih jumlah porsi (1, 5, 20, 50) yang mengubah semua takaran otomatis.",
      "Pengguna bisa mengetik jumlah porsi sendiri, misalnya 35 porsi.",
      "Penanda takaran bumbu yang tidak ikut dikali penuh saat porsi banyak.",
      "Saran bahan pengganti untuk setiap bahan.",
      "Catat resep lewat suara saat memasak, otomatis menjadi tulisan langkah.",
      "Mode masak: layar tetap menyala dan suara membacakan langkah.",
      "Halaman statistik penulis: jumlah dilihat, disimpan, dan dimasak.",
    ],
  },
  {
    id: "fill-ins",
    label: "Fill-ins (Opsional)",
    subtitle: "Nilai tambah pengalaman pengguna",
    badgeClass: "bg-[#F5EFE8] text-[#4A372C] border border-[#EAE2D8]",
    items: [
      "Pilihan 'Alat yang saya punya' yang langsung menyaring resep.",
      "Hasil pencarian diurutkan berdasarkan waktu masak, biaya, dan kesesuaian bahan.",
      "Lencana atau penghargaan untuk penulis resep aktif.",
      "Resep yang disalin menampilkan nama dan tautan ke penulis asli.",
    ],
  },
  {
    id: "tunda",
    label: "Tunda (Iterasi Lanjutan)",
    subtitle: "Pengembangan tahap berikutnya",
    badgeClass: "bg-[#FAF8F4] text-[#6B6058] border border-[#EAE2D8]",
    items: [
      "Takaran bahan tampil dua versi: gram dan satuan rumahan.",
      "Draf resep tersimpan otomatis saat menulis.",
      "Kategori khusus 'Resep Hemat' dan 'Resep Anak Kost'.",
      "Pencarian langsung menyarankan resep dari bahan yang diketik.",
      "Ringkasan komentar rasa pembaca di halaman resep.",
      "Notifikasi 'Resepmu sudah dimasak 10 orang'.",
    ],
  },
];

export const DEFINE_PRIORITIES = [
  {
    title: "Filter Alat & Kategori Cepat",
    desc: "Chip filter langsung di Beranda (Semua, Populer, Terbaru, Alat Saya, Urutkan) agar hasil langsung mengerucut tanpa formulir panjang.",
  },
  {
    title: "Kalkulator Porsi & Estimasi Biaya",
    desc: "Pemilih porsi 1, 5, 20, dan 50 porsi pada Detail Resep yang langsung menyesuaikan total biaya dan takaran tiap bahan.",
  },
  {
    title: "Mode Memasak & Dikte Suara",
    desc: "Tampilan langkah fokus dengan opsi Font Besar 28px, panduan suara langkah demi langkah, serta tulis resep lewat suara.",
  },
];

export const IA_BRANCHES = [
  {
    title: "Masuk & Daftar",
    items: ["Onboarding (3 slide)", "Masuk (Email / Google)", "Daftar akun baru", "Lupa kata sandi"],
  },
  {
    title: "Beranda",
    items: ["Cari resep", "Filter alat saya (FI)", "Urutkan hasil (FI)", "Resep populer & terbaru", "Label 'Cocok untuk' (QW)"],
  },
  {
    title: "Resep",
    items: ["Pengatur porsi 1/5/20/50 (MP)", "Perkiraan biaya/porsi (QW)", "Daftar bahan + pengganti (MP)", "Tips porsi besar (QW)", "Mode masak suara (MP)", "Ulasan + foto komentar"],
  },
  {
    title: "Tulis Resep",
    items: ["Bahan: takaran + satuan (QW)", "Estimasi biaya (QW)", "Bumbu tak dikali penuh (MP)", "Foto langkah berurutan (QW)", "Catat lewat suara (MP)"],
  },
  {
    title: "Statistik Penulis",
    items: ["Dilihat, disimpan, dimasak (MP)", "Grafik batang (MP)", "Foto makanan pembaca", "Lencana penulis (FI)"],
  },
  {
    title: "Koleksi & Profil",
    items: ["Resep tersimpan & Resep saya", "Resep disalin + kredit penulis (FI)", "Edit profil, Pengaturan & Bantuan"],
  },
];

export const CRAZY8_BOARDS = [
  {
    id: "crazy8-1",
    label: "Crazy 8's · Eksplorasi 01",
    caption: "Sketsa cepat 8 variasi antarmuka pencarian bahan, filter alat dapur, dan kartu resep.",
    src: "/artifacts/crazy8-1.png",
    w: 1017,
    h: 735,
  },
  {
    id: "crazy8-2",
    label: "Crazy 8's · Eksplorasi 02",
    caption: "Eksplorasi layout detail resep, kalkulator skala porsi 1-50, dan perkiraan biaya belanja.",
    src: "/artifacts/crazy8-2.png",
    w: 1020,
    h: 733,
  },
  {
    id: "crazy8-3",
    label: "Crazy 8's · Eksplorasi 03",
    caption: "Sketsa ide mode memasak teks besar, kontrol suara, dan layar ulasan masakan.",
    src: "/artifacts/crazy8-3.png",
    w: 1043,
    h: 730,
  },
  {
    id: "crazy8-4",
    label: "Crazy 8's · Eksplorasi 04",
    caption: "Brainstorming form tulis resep cepat, mode dikte suara, dan dashboard statistik penulis.",
    src: "/artifacts/crazy8-4.png",
    w: 1021,
    h: 731,
  },
];

export const LOFI_FLOWS = [
  "1. Login / Daftar & Verifikasi OTP",
  "2. Cari Resep Lewat Search Bar & Modal Filter",
  "3. Lihat Resep Lewat Menu Koleksi",
  "4. Memasak dengan Panduan & Suara",
  "5. Beri Ulasan & Lihat Ulasan dengan Foto",
  "6. Tulis, Rekam Suara & Terbitkan Resep",
  "7. Menu Navigasi & Profil Terpadu",
];

export const IDEATE_FLOW_ARTIFACTS = [
  {
    id: "hifi-flow",
    label: "High-Fidelity Flow (31 Layar)",
    caption: "Peta alur penuh 31 layar ResepKu: Onboarding, Beranda Hub, Pencarian, Detail & Memasak, Tulis, serta Koleksi & Profil.",
    src: "/artifacts/hifi-flow.png",
    w: 1600,
    h: 1350,
  },
  {
    id: "main-user-flow",
    label: "(Main) User Flow",
    caption: "Diagram alur utama pengguna mulai dari autentikasi, eksplorasi resep, mode memasak, penulisan resep, hingga pengelolaan akun.",
    src: "/artifacts/main-user-flow.png",
    w: 1600,
    h: 1496,
  },
];

export const IDEATE_UIKIT_BOARDS = [
  {
    id: "warna",
    label: "01 · Warna",
    caption: "14 warna inti yang benar-benar digunakan di 31 layar ResepKu.",
    src: "/artifacts/uikit-warna.png",
    w: 1242,
    h: 1280,
  },
  {
    id: "typo",
    label: "02 · Tipografi, Ikon & Logo",
    caption: "Skala huruf Poppins & Inter, 24 ikon sistem, dan logo resmi ResepKu.",
    src: "/artifacts/uikit-typo.png",
    w: 1242,
    h: 1280,
  },
  {
    id: "komponen",
    label: "03 · Komponen",
    caption: "Tombol, input, OTP, filter, pengatur porsi, kartu kaca, dan Elevated FAB Dock.",
    src: "/artifacts/uikit-komponen.png",
    w: 1280,
    h: 1271,
  },
  {
    id: "form",
    label: "04 · Form & Katalog",
    caption: "Komposisi form pendaftaran, kartu katalog default/disimpan/memuat, dan hasil pencarian.",
    src: "/artifacts/uikit-form.png",
    w: 1280,
    h: 1271,
  },
];

export const TESTING_TASKS = [
  {
    task: "Daftar & Verifikasi OTP",
    goal: "Menyelesaikan alur pendaftaran lalu diarahkan kembali ke halaman Masuk sebelum masuk ke Beranda.",
    result: "Alur lolos & jelas",
  },
  {
    task: "Cari Resep Sesuai Alat Dapur",
    goal: "Menggunakan chip Alat Saya atau pencarian untuk menemukan resep yang bisa dimasak dengan Rice Cooker / Wajan.",
    result: "Akses cepat 1 ketuk",
  },
  {
    task: "Hitung Biaya 20 Porsi & Mode Masak",
    goal: "Mengubah skala porsi pada Detail Resep lalu membuka panduan langkah di Mode Memasak Font Besar.",
    result: "Terbaca jelas",
  },
  {
    task: "Cek Ulasan & Tulis Resep",
    goal: "Membuka layar Ulasan lengkap dengan foto masakan dan beralih ke tab Tulis lewat tombol (+) tengah.",
    result: "Status tab tegas",
  },
];

export const TESTING_IMPROVEMENTS = [
  {
    topic: "Alur Setelah Verifikasi",
    before: "Sebelumnya berisiko membingungkan transisi setelah verifikasi akun selesai.",
    after: "Setelah verifikasi selesai, pengguna diarahkan rapi ke halaman Masuk terlebih dahulu sebelum menuju Beranda.",
  },
  {
    topic: "Identitas Warna Footer FAB (+)",
    before: "Tombol tambah (+) terlihat gelap di semua halaman sehingga terkesan aktif terus.",
    after: "Ikon (+) dibuat abu netral (#8E847C) di halaman non-Tulis dan berubah menjadi Warm Coffee (#4A372C) saat berada di alur Tulis.",
  },
  {
    topic: "Kartu Foto & Ulasan Kaca",
    before: "Bentuk foto bulat membuat makanan terpotong sempit dan beberapa foto ulasan tertutup layer kaca putih.",
    after: "Seluruh kartu foto menggunakan kotak sudut melengkung mengikuti grid dan 3 foto ulasan pada layar 18 dipulihkan penuh.",
  },
];
