/*
  DATA SEKOLAH (dipakai ketujuh desain)
  Setiap teks di dalam [kurung siku] adalah isian yang belum ada datanya.
  Ganti di file ini saja, lalu hapus kurung sikunya: ketujuh desain ikut berubah.
  Jangan isi angka, akreditasi, prestasi, atau jadwal yang belum ada sumbernya.
*/
const name = 'Sekolah Budi Pekerti'; // DATA CONTOH (fiktif), ganti dengan nama resmi
const level = '[jenjang]';
const city = '[Kota]';

export const school = {
  name,
  level,
  city,
  tagline: `Sekolah ${level} di ${city}`,
  motto: '[Moto sekolah]',
  // Tampil di footer ketujuh desain. Hapus bagian "Data contoh" setelah nama dan nomor asli terisi.
  note: 'Data contoh: nama sekolah dan nomor telepon fiktif. Logo sementara: Nala Edukasi.',
  ppdbYear: '[Tahun ajaran]',
  intro: `${name} adalah sekolah ${level} di [kecamatan], ${city}. [Satu kalimat tentang murid yang dilayani dan tujuan sekolah.]`,
  history: '[Sejarah singkat: tahun berdiri, pendiri, dan perubahan penting sejak itu, dalam dua sampai tiga kalimat.]',
  principal: {
    name: '[Nama kepala sekolah]',
    role: 'Kepala sekolah',
    message: '[Pesan singkat kepala sekolah untuk orang tua dan calon murid, dua sampai tiga kalimat.]',
  },
  identity: [
    { label: 'Tahun berdiri', value: '[Tahun]' },
    { label: 'Status', value: '[Negeri/Swasta]' },
    { label: 'Akreditasi', value: '[Peringkat]' },
    { label: 'NPSN', value: '[8 digit]' },
    { label: 'Kurikulum', value: '[Nama kurikulum]' },
    { label: 'Alamat', value: '[Alamat lengkap sekolah]' },
  ],
  stats: {
    items: [
      { value: '[Jumlah]', label: 'Murid aktif' },
      { value: '[Jumlah]', label: 'Guru dan tenaga kependidikan' },
      { value: '[Jumlah]', label: 'Rombongan belajar' },
      { value: '[Jumlah]', label: 'Kegiatan ekstrakurikuler' },
    ],
    source: 'Sumber: [nama sumber data, mis. Dapodik] per [tanggal]',
  },
  vision: '[Visi sekolah dalam satu kalimat: murid seperti apa yang ingin dihasilkan sekolah.]',
  missions: [
    '[Misi pertama: langkah nyata menuju visi]',
    '[Misi kedua]',
    '[Misi ketiga]',
    '[Misi keempat]',
  ],
  philosophy: '[Cara sekolah memandang belajar dan peran guru, dalam dua sampai tiga kalimat.]',
  values: [
    { name: '[Nilai pertama]', text: '[Wujud nilai ini dalam kegiatan sehari-hari]' },
    { name: '[Nilai kedua]', text: '[Wujud nilai ini dalam kegiatan sehari-hari]' },
    { name: '[Nilai ketiga]', text: '[Wujud nilai ini dalam kegiatan sehari-hari]' },
  ],
  featured: {
    label: 'Program unggulan',
    title: '[Nama program unggulan]',
    text: '[Apa yang dikerjakan murid di program ini dan hasil yang bisa dilihat orang tua.]',
    facts: [
      { label: 'Untuk', value: '[Kelas]' },
      { label: 'Jadwal', value: '[Hari dan jam]' },
      { label: 'Pembimbing', value: '[Guru atau mitra]' },
    ],
  },
  strengths: [
    { title: 'Metode pembelajaran', text: '[Cara guru mengajar di kelas, mis. proyek, diskusi, atau praktik langsung.]' },
    { title: 'Pendidikan karakter', text: '[Kebiasaan harian yang dibangun di sekolah dan cara guru mendampinginya.]' },
    { title: 'Pengembangan bakat', text: '[Klub, ekstrakurikuler, atau pembinaan lomba yang tersedia untuk murid.]' },
    { title: 'Kerja sama dengan orang tua', text: '[Cara sekolah melibatkan orang tua, mis. laporan belajar atau pertemuan rutin.]' },
  ],
  curriculum: {
    name: '[Nama kurikulum]',
    note: '[Penyesuaian kurikulum di sekolah ini, bila ada.]',
    classes: '[Kelas yang dibuka, mis. kelas 1 sampai 6]',
  },
  programs: [
    {
      id: 'intrakurikuler',
      title: 'Intrakurikuler',
      summary: 'Mata pelajaran yang diajarkan di kelas.',
      items: ['[Mata pelajaran inti]', '[Muatan lokal]', '[Mata pelajaran pilihan, bila ada]'],
    },
    {
      id: 'kokurikuler',
      title: 'Kokurikuler',
      summary: 'Proyek dan kegiatan yang memperdalam pelajaran.',
      items: ['[Proyek atau tema semester ini]', '[Kunjungan belajar]', '[Program literasi atau numerasi]'],
    },
    {
      id: 'ekstrakurikuler',
      title: 'Ekstrakurikuler',
      summary: 'Kegiatan minat dan bakat di luar jam pelajaran.',
      items: ['[Ekstrakurikuler wajib]', '[Pilihan bidang olahraga]', '[Pilihan bidang seni]'],
    },
    {
      id: 'waktu-belajar',
      title: 'Waktu belajar',
      summary: 'Hari dan jam sekolah.',
      items: ['[Hari belajar, mis. Senin sampai Jumat]', '[Jam masuk dan pulang]', '[Jadwal kegiatan sore, bila ada]'],
    },
  ],
  facilities: [
    { name: 'Ruang kelas', text: '[Jumlah ruang kelas dan perlengkapan di dalamnya]' },
    { name: '[Perpustakaan]', text: '[Jumlah koleksi dan jam buka]' },
    { name: '[Laboratorium]', text: '[Jenis laboratorium dan peralatan utamanya]' },
    { name: '[Lapangan olahraga]', text: '[Jenis lapangan dan kegiatan yang memakainya]' },
  ],
  achievements: [
    { year: '[Tahun]', title: '[Nama lomba atau penghargaan, dan peringkatnya]', level: '[Tingkat]', by: '[Peraih]' },
    { year: '[Tahun]', title: '[Nama lomba atau penghargaan, dan peringkatnya]', level: '[Tingkat]', by: '[Peraih]' },
    { year: '[Tahun]', title: '[Nama lomba atau penghargaan, dan peringkatnya]', level: '[Tingkat]', by: '[Peraih]' },
  ],
  achievementsNote: 'Hanya prestasi yang tercatat resmi, diurutkan dari yang terbaru.',
  activities: [
    { title: 'Diskusi di kelas', text: '[Kegiatan belajar di kelas: mata pelajaran dan cara guru mengajak murid aktif.]', image: 'AnakAnakBelajar', time: '[Pagi, jam]' },
    { title: 'Kerja kelompok', text: '[Kegiatan kelompok yang rutin, mis. proyek, praktikum, atau karya seni.]', image: 'AnakAnakaBelajar', time: '[Siang, jam]' },
    { title: 'Rapat dan koordinasi', text: '[Rapat guru, pertemuan orang tua, atau kegiatan OSIS yang rutin diadakan.]', image: 'Meeting', time: '[Sore, jam]' },
  ],
  news: [
    { date: '[Tanggal]', title: '[Judul berita terbaru]', summary: '[Ringkasan berita: apa yang terjadi, kapan, dan siapa yang terlibat.]' },
    { date: '[Tanggal]', title: '[Judul berita]', summary: '[Ringkasan berita dalam satu sampai dua kalimat.]' },
    { date: '[Tanggal]', title: '[Judul berita]', summary: '[Ringkasan berita dalam satu sampai dua kalimat.]' },
  ],
  announcements: [
    { date: '[Tanggal]', text: '[Isi pengumuman singkat]' },
    { date: '[Tanggal]', text: '[Isi pengumuman singkat]' },
    { date: '[Tanggal]', text: '[Isi pengumuman singkat]' },
  ],
  ppdb: {
    target: '[Kelas tujuan, mis. kelas 1, 7, atau 10]',
    quota: '[Jumlah]',
    steps: [
      { title: 'Isi formulir pendaftaran', text: '[Tempat formulir diisi: daring atau di sekolah.]' },
      { title: 'Serahkan berkas', text: 'Bawa dokumen yang tercantum di daftar persyaratan.' },
      { title: '[Tes, observasi, atau wawancara]', text: '[Bentuk seleksi dan siapa yang mengikutinya.]' },
      { title: 'Pengumuman dan daftar ulang', text: '[Cara hasil diumumkan dan batas waktu daftar ulang.]' },
    ],
    requirements: [
      '[Dokumen pertama, mis. fotokopi akta kelahiran]',
      '[Dokumen kedua, mis. kartu keluarga]',
      '[Dokumen ketiga]',
      '[Syarat usia atau nilai, bila ada]',
    ],
    schedule: [
      { label: 'Pendaftaran', value: '[Tanggal mulai sampai selesai]' },
      { label: 'Seleksi', value: '[Tanggal]' },
      { label: 'Pengumuman', value: '[Tanggal]' },
      { label: 'Daftar ulang', value: '[Tanggal]' },
    ],
  },
  contact: {
    address: '[Nama jalan, kelurahan, kecamatan, kota/kabupaten, provinsi]',
    phone: '123456789', // DATA CONTOH (fiktif)
    whatsapp: '123456789', // DATA CONTOH (fiktif)
    email: '[Alamat email sekolah]',
    hours: '[Hari dan jam layanan tata usaha]',
    social: ['[Instagram]', '[YouTube]', '[Facebook]'],
  },
};

/* Bagian halaman, dipakai menu dan penanda menu aktif di setiap desain. */
export const sections = [
  { id: 'profil', label: 'Profil' },
  { id: 'visi-misi', label: 'Visi & Misi' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'program', label: 'Program' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'berita', label: 'Berita' },
  { id: 'ppdb', label: 'PPDB' },
  { id: 'kontak', label: 'Kontak' },
];

export const pageTitle = (designName) => `${name}: ${school.tagline} · Desain ${designName}`;
export const pageDescription = `Profil, program pendidikan, fasilitas, prestasi, kegiatan, dan informasi PPDB ${name}, ${city}.`;
