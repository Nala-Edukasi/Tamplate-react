# Tujuh konsep desain website sekolah (React)

Tujuh alternatif desain landing page sekolah dengan isi, logo, dan foto yang sama. Yang berbeda adalah susunan halaman, tipografi, warna, bentuk navigasi, dan interaksinya. Halaman utama (`/`) adalah halaman pratinjau untuk membandingkan ketujuhnya.

| No | Nama | Rute | Ciri utama |
|----|------|------|------------|
| 01 | Modern Editorial | `/desain/modern-editorial` | Gaya majalah, judul serif raksasa, tombol "Indeks" membuka daftar isi layar penuh |
| 02 | Contemporary Academic | `/desain/contemporary-academic` | Biru tua dan putih, bilah info, menu dropdown berkelompok, tabel identitas, tab program |
| 03 | Creative & Dynamic | `/desain/creative-dynamic` | Potongan diagonal, blok kuning-biru, header yang bersembunyi saat menggulir, menu dari bawah layar |
| 04 | Warm & Human-Centered | `/desain/warm-human` | Krem dan tanah liat, logo di tengah, foto membulat, linimasa "Sehari di sekolah" |
| 05 | Bold Institutional | `/desain/bold-institutional` | Huruf kapital lebar, blok kobalt, foto kampus selebar layar, menu ponsel layar penuh |
| 06 | Cinematic Luxury | `/desain/cinematic-luxury` | Gelap dan gading, garis rambut, serif tipis, layar pembuka 0–100, animasi yang mengikuti guliran |
| 07 | Soft Glass | `/desain/soft-glass` | Terang dan ringan, panel kaca buram di atas foto, aurora hijau-biru dan kartu yang menyala (komponen React Bits) |

## Menjalankan

Butuh Node.js 20.19 ke atas atau 22.12 ke atas (syarat Vite 8).

```bash
npm install
npm run dev       # server pengembangan, buka alamat yang tampil (biasanya http://localhost:5173)
npm run build     # hasil siap unggah di folder dist/
npm run preview   # mencoba hasil build secara lokal
```

## Mengganti data sekolah

Semua isi halaman ada di satu file: **`src/data/school.js`**. Ketujuh desain membaca file yang sama, jadi cukup diisi sekali.

Nama sekolah ("Sekolah Budi Pekerti") dan nomor telepon/WhatsApp ("123456789") saat ini adalah **data contoh fiktif**, ditandai komentar `DATA CONTOH` di file tersebut dan catatan "Data contoh" di footer. Ganti dengan data resmi, lalu ubah `note` agar catatan fiktif hilang.

Isian yang belum diketahui ditulis dalam [kurung siku], misalnya `[Nama Sekolah]`, `[Peringkat]`, `[Jumlah]`. Akreditasi, jumlah murid dan guru, prestasi, alamat, nomor telepon, dan informasi PPDB sengaja tidak dikarang. Ganti semuanya dengan data resmi sekolah sebelum situs dipublikasikan.

Beberapa catatan saat mengisi:

- **Statistik** (`stats`): isi juga `stats.source` dengan sumber dan tanggal data, misalnya Dapodik.
- **Prestasi** (`achievements`): cantumkan hanya prestasi yang tercatat resmi.
- **Kontak**: setelah nomor dan email terisi, ubah teksnya menjadi tautan `tel:` dan `mailto:`. Letaknya ditandai komentar di `Footer.jsx` tiap desain.
- **Tombol "Hubungi Sekolah" di bagian PPDB** mengarah ke bagian kontak. Bila sudah ada formulir daring, arahkan tombol itu ke formulir (ditandai komentar di `Admission.jsx`).
- **Judul hero** desain 01, 03, dan 04 adalah draf kalimat positioning. Sesuaikan dengan pendekatan sekolah yang sebenarnya.

## Struktur folder

```
src/
  data/school.js          isi halaman (satu sumber untuk keenam desain)
  data/designs.js         nama, deskripsi, dan palet tiap desain untuk halaman pratinjau
  pages/Preview.jsx       halaman pratinjau dan tabel perbandingan
  pages/DesignPage.jsx    memuat desain sesuai rute (dipisah per desain, lazy load)
  designs/DesignNN/       satu folder per desain: index.jsx, Header, Hero, bagian-bagian, Footer, styles.module.css
  components/             Logo, Picture (gambar responsif), SkipLink, PreviewBar
  hooks/                  useReveal (animasi muncul), useMenu, useScrollSpy, useScrollState, useAnchorScroll, useDocumentMeta
  lib/images.js           daftar foto, ukuran, dan teks alternatif
  styles/global.css       reset, fokus keyboard, animasi muncul, bilah pratinjau
  assets/                 logo, foto turunan, font, gambar pratinjau
```

Tiap desain memakai CSS Modules sendiri, jadi gayanya tidak saling bocor. Dependensi hanya React, React Router, dan Lucide React (ikon). Desain 07 memakai tiga komponen React Bits yang disalin ke dalam proyek, bukan dipasang lewat npm (lihat di bawah).

## Gerak di Desain 06

Desain 06 terinspirasi gaya situs properti mewah (gelap, garis rambut, huruf tipis berjarak lebar, efek saat digulir). Kodenya ditulis sendiri tanpa pustaka animasi. Isi, foto, dan logo yang dipakai tetap milik sekolah.

- `designs/Design06/useScrub.js` memberi setiap elemen `[data-scrub]` nilai `--p` (0 sampai 1) mengikuti guliran. CSS yang mengubah nilai itu menjadi gerak. Bagian yang "ditempel" memakai `position: sticky` di dalam wadah yang tinggi (`data-scrub="pin"`).
- Efeknya: layar pembuka berhitung 0–100, panel hero bergeser dan foto melebar, kalimat buram menjadi tajam kata per kata, huruf raksasa merenggang, foto visi membesar memenuhi layar, galeri fasilitas bergerak ke samping, dan warna latar seluruh halaman berganti antarbagian.
- Bila sistem pengguna mengaktifkan *reduce motion*, layar pembuka dan semua efek guliran dimatikan. Setiap bagian tampil diam dengan latarnya sendiri.
- Di layar pendek (ponsel mendatar, tinggi di bawah 560 px), bagian yang ditempel kembali mengalir biasa agar isinya tidak terpotong.

## Komponen React Bits di Desain 07

Desain 07 memakai tiga komponen gratis dari [React Bits](https://reactbits.dev) versi JS + CSS, disalin apa adanya ke `src/designs/Design07/bits/` bersama `LICENSE.md`-nya. Ketiganya tidak butuh dependensi tambahan.

- **SoftAurora** (WebGL2): latar aurora di hero. Warnanya diambil dari foto halaman sekolah. Bila WebGL2 tidak tersedia, gradasi CSS di belakangnya tetap tampil. Saat *reduce motion* aktif, aurora berhenti di satu bingkai. Tombol "Jeda animasi" menghentikannya kapan saja.
- **SpotlightCard**: empat kartu keunggulan. Permukaan bawaannya diganti kaca lewat variabel CSS `--spotlight-card-*`.
- **ShinyText**: kilau sekali lewat di nama sekolah saat hero pertama terlihat.

Efek kaca lainnya cukup memakai `backdrop-filter` CSS. Komponen GlassSurface dari React Bits tidak dipakai karena ukurannya sekitar 230 KB.

Lisensi React Bits adalah MIT + Commons Clause: boleh dipakai di dalam website atau produk, termasuk yang komersial, tetapi komponennya tidak boleh dijual atau didistribusikan ulang sebagai komponen atau paket template tersendiri. Bila template ini akan dijual sebagai paket template, ganti dulu ketiga komponen itu dengan kode sendiri.

## Foto, logo, dan font

- **Logo**: `src/assets/nala-symbol-small.png` (logo sementara Nala Edukasi), dipakai apa adanya di header dan footer. Di atas latar gelap, logo diletakkan di kotak atau lingkaran terang agar tetap terbaca.
- **Foto**: berasal dari lima foto asli di folder induk (`AnakAnakBelajar.jpg`, `AnakAnakaBelajar.jpg`, `KelasKosong.jpg`, `Meeting.jpg`, `PemandanganSekolah.jpg`). Yang dipakai situs adalah salinan yang diperkecil ke lebar 640, 1024, 1600, dan 2400 px (`src/assets/images/<Nama>-<lebar>.jpg`). File aslinya tidak diubah. Untuk mengganti foto, buat ulang salinan dengan nama dasar yang sama, atau tambahkan entri baru di `src/lib/images.js`.
- **Font**: Instrument Serif, Instrument Sans, Source Serif 4, IBM Plex Sans, Bricolage Grotesque, Fraunces, Figtree, Archivo, Cormorant Garamond, Manrope, dan Plus Jakarta Sans. Semuanya disimpan sendiri di `src/assets/fonts/` (lisensi SIL Open Font License, lihat `OFL.txt`), jadi tidak bergantung pada layanan font luar.

## Aksesibilitas dan responsif

- Diuji di lebar 320, 390, 820, 1024, dan 1440 px. Hasilnya tanpa geser ke samping, satu `h1` per halaman, urutan judul yang runtut, semua foto punya teks alternatif, dan target sentuh minimal 44 px di ponsel.
- Menu ponsel: halaman di belakang dikunci (`inert`), Esc menutup menu dan mengembalikan fokus ke tombolnya, dan menu tertutup sendiri saat layar melebar.
- Setiap halaman punya tautan "Lewati ke konten" untuk pengguna keyboard.
- Semua animasi dimatikan bila sistem pengguna mengaktifkan *reduce motion*.

## Deploy

Situs ini memakai `BrowserRouter`, jadi server harus mengarahkan semua rute ke `index.html` (SPA fallback):

- **Netlify**: buat file `public/_redirects` berisi `/*  /index.html  200`.
- **Vercel**: biasanya otomatis untuk proyek Vite. Bila tidak, tambahkan rewrite ke `/index.html`.
- **GitHub Pages**: atur `base: '/<nama-repo>/'` di `vite.config.js` dan `basename` di `BrowserRouter`, lalu salin `dist/index.html` menjadi `dist/404.html` setelah build.
