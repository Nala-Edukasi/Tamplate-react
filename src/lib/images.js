// Versi web foto asli (nama dasar tetap sama, hanya ditambah lebar): src/assets/images/<Nama>-<lebar>.jpg
const files = import.meta.glob('../assets/images/*.jpg', { eager: true, import: 'default' });

const photos = {
  AnakAnakBelajar: { height: 1597, alt: 'Murid duduk di karpet kelas dan mengangkat tangan untuk menjawab pertanyaan guru' },
  AnakAnakaBelajar: { height: 1802, alt: 'Guru duduk bersama sekelompok murid di satu meja, membantu mereka mengerjakan tugas' },
  KelasKosong: { height: 1350, alt: 'Ruang kelas rapi dengan deretan meja dan kursi kayu menghadap papan tulis hijau' },
  Meeting: { height: 1350, alt: 'Peserta rapat duduk di meja dan mendengarkan pemateri yang berdiri di depan ruangan' },
  PemandanganSekolah: { height: 1602, alt: 'Halaman sekolah dengan jalan setapak bata dan rumput hijau, gedung sekolah di belakangnya' },
};

const variants = {};
for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\/([A-Za-z]+)-(\d+)\.jpg$/);
  if (match) (variants[match[1]] ??= []).push([Number(match[2]), url]);
}

export function photo(name) {
  const meta = photos[name];
  const list = variants[name];
  if (!meta || !list) throw new Error(`Foto tidak ditemukan: ${name}`);
  list.sort((a, b) => a[0] - b[0]);
  return {
    src: (list.find(([w]) => w === 1600) ?? list.at(-1))[1],
    srcSet: list.map(([w, url]) => `${url} ${w}w`).join(', '),
    width: 2400,
    height: meta.height,
    alt: meta.alt,
  };
}
