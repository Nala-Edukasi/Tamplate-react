/* Menu dikelompokkan agar informasi mudah ditemukan. */
export const groups = [
  {
    label: 'Profil',
    items: [
      { id: 'profil', label: 'Tentang sekolah', desc: 'Identitas dan sejarah singkat' },
      { id: 'visi-misi', label: 'Visi dan misi', desc: 'Arah, filosofi, dan nilai sekolah' },
      { id: 'keunggulan', label: 'Keunggulan', desc: 'Program unggulan dan cara belajar' },
    ],
  },
  {
    label: 'Akademik',
    items: [
      { id: 'program', label: 'Program pendidikan', desc: 'Kurikulum dan kegiatan belajar' },
      { id: 'fasilitas', label: 'Fasilitas', desc: 'Ruang dan sarana belajar' },
      { id: 'prestasi', label: 'Prestasi', desc: 'Prestasi yang tercatat resmi' },
    ],
  },
  {
    label: 'Informasi',
    items: [
      { id: 'kegiatan', label: 'Kegiatan siswa', desc: 'Suasana belajar sehari-hari' },
      { id: 'berita', label: 'Berita dan pengumuman', desc: 'Kabar terbaru dari sekolah' },
    ],
  },
];
