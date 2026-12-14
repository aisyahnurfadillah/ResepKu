export interface TasteColorSwatch {
  token: string;
  hex: string;
  role: string;
  darkText?: boolean;
}

export interface TasteColorGroup {
  name: string;
  subtitle: string;
  swatches: TasteColorSwatch[];
}

export const TASTE_CREAM_COLOR_GROUPS: TasteColorGroup[] = [
  {
    name: "Primary",
    subtitle: "Warna merek, tombol aksi, dan teks utama",
    swatches: [
      { token: "Warm Coffee · Utama", hex: "#4A372C", role: "CTA, chip aktif, FAB Tulis" },
      { token: "Dark Espresso", hex: "#2A211C", role: "Heading & judul resep" },
      { token: "Warm Brown", hex: "#7C5C49", role: "Teks sapaan & tautan" },
      { token: "Caramel Gold", hex: "#DFB084", role: "Aksen daun logo", darkText: true },
    ],
  },
  {
    name: "Surface & Neutral",
    subtitle: "Kanvas putih, kaca transparan, border, dan teks isi",
    swatches: [
      { token: "Kanvas & Glass", hex: "#FFFFFF", role: "Kanvas & kartu blur 62-76%", darkText: true },
      { token: "Tint Cream", hex: "#F5EFE8", role: "Pill kategori & latar lembut", darkText: true },
      { token: "Border Glass", hex: "#EAE2D8", role: "Garis pembatas kartu", darkText: true },
      { token: "FAB & Ikon Off", hex: "#8E847C", role: "Tombol (+) non-Tulis" },
      { token: "Body Medium", hex: "#6B6058", role: "Durasi, porsi & metadata" },
      { token: "Body Dark", hex: "#57524C", role: "Komentar & langkah masak" },
    ],
  },
  {
    name: "Ambient Pastel Orbs",
    subtitle: "3 orb latar blur 105 px di balik efek kaca",
    swatches: [
      { token: "Orb Peach", hex: "#F1C4AE", role: "Orb kanan atas 48%", darkText: true },
      { token: "Orb Sage", hex: "#D2E2AC", role: "Orb kiri tengah 44%", darkText: true },
      { token: "Orb Apricot", hex: "#F3D0A4", role: "Orb bawah 48%", darkText: true },
    ],
  },
  {
    name: "Accent Khusus",
    subtitle: "Penanda harga terbatas dan umpan balik error",
    swatches: [
      { token: "Taste Berry", hex: "#B83B32", role: "Badge Rp8rb Hero & validasi" },
    ],
  },
];

export const RESEPKU_TYPO_SPECIMENS = [
  {
    role: "Heading H1 - H3",
    spec: "Poppins SemiBold / Bold · 16 - 24 px",
    sample: "Masakan Lezat Siap di Dapurmu",
  },
  {
    role: "Button Label",
    spec: "Poppins SemiBold · 14 px",
    sample: "Mulai Memasak · Simpan Resep",
  },
  {
    role: "Body & Caption",
    spec: "Inter Regular / Medium · 11 - 14 px",
    sample: "Takaran porsi dan estimasi belanja dihitung otomatis.",
  },
];
