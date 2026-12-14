# ResepKu

Prototipe UI/UX aplikasi resep hemat dengan **takaran yang menyesuaikan jumlah porsi** dan **perkiraan biaya per porsi**.

Proyek mata kuliah **Perancangan UI/UX**, Program Studi Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Madiun. Dosen pengampu: Rahmania Kumalasari, S.Kom., M.Kom.

**Demo:** [Resepku.vercel.app]  ·  **Prototipe interaktif:** [https://www.figma.com/design/WfKdXudGcIJPF8ZHVKjJUm/ResepKu-punya-Dilla?node-id=347-336&p=f&t=qIbuQifeyrd5OdnC-0]  ·

## Masalah yang diselesaikan

Resep di aplikasi umumnya ditulis untuk porsi tetap dan sering memakai takaran "secukupnya". Akibatnya masakan gagal, rasa berubah saat takaran dikali banyak, bahan terbuang, dan bagi pelaku usaha kecil, modal rugi.

> Pengguna dan penulis resep membutuhkan takaran yang jelas dan bisa disesuaikan dengan jumlah porsi.

Masalah ini muncul pada keempat narasumber: anak kost, penjual UMKM, penulis resep, dan ibu rumah tangga.

## Fitur utama

| Fitur | Keterangan |
|---|---|
| Pengatur porsi | Pilih 1, 5, 20, 50 porsi atau ketik sendiri; takaran dan biaya ikut berubah |
| Perkiraan biaya | Biaya per resep dan per porsi |
| Takaran jelas | Kolom takaran wajib berisi angka dan satuan (tanpa "secukupnya") |
| Label "Cocok untuk" | Penanda resep untuk 1 orang atau acara |
| Mode Masak | Satu langkah per layar, teks besar, suara membacakan langkah, layar tetap menyala |
| Catat resep lewat suara | Bicara saat memasak, otomatis jadi tulisan; foto langkah tersusun berurutan |
| Statistik penulis | Jumlah resep dilihat, disimpan, dan dimasak |

## Proses Design Thinking

| Tahap | Hasil |
|---|---|
| Empathize | Wawancara 4 narasumber, User Persona, User Journey Map, Observation (SPOK) |
| Define | Affinity Diagram, Main Problem, problem statement, 6 How Might We |
| Ideate | 24 ide, matriks Impact vs Effort |
| Prototype | User flow, Information Architecture, wireflow, UI Kit, desain high-fidelity, prototipe interaktif |
| Test | [Isi: hasil pengujian atau rencana pengujian, mis. System Usability Scale] |

## Design system

- **Font:** Poppins (judul, tombol) dan Inter (teks isi)
- **Primary:** `#C2410C` (oranye tua)  ·  **Secondary:** `#15803D` (hijau)  ·  **Accent:** `#F59E0B` (amber)  ·  **Error:** `#B91C1C`
- **Neutral:** `#FAFAF9` sampai `#1C1917`
- Ikon outline garis 2 px, grid 24 px; tombol utama radius 12 px, tinggi 48 px

## Struktur repo

```
resepku-prototype/
├── README.md
├── index.html            # halaman utama / prototipe   [sesuaikan]
├── assets/               # gambar, ikon, logo           [sesuaikan]
├── docs/                 # wireflow, UI Kit, laporan    [sesuaikan]
└── LICENSE
```

## Menjalankan secara lokal

```bash
git clone https://github.com/[USERNAME]/resepku-prototype.git
cd resepku-prototype
# Buka index.html di browser, atau jalankan server statis:
npx serve .
```

## Deploy

- **GitHub Pages:** Settings → Pages → Branch `main` → folder `/ (root)` → Save.
- **Vercel / Netlify:** Import repo → framework "Other" (static) → Deploy.

## Tim

Kelompok 6: Abdul Aziz Mushthofa, Aisyah Nur Fadillah, Bangkit Cahya Linuwih, Indah Ayu Astuti, Silfina Nur Fadilah.
Prototipe individu oleh **[NAMA KAMU]**.

## Catatan

Proyek ini adalah tugas perkuliahan dan bukan produk komersial. Semua gambar makanan berupa placeholder; konten resep dan harga bersifat contoh.