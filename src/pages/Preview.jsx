import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { designs } from '../data/designs.js';
import useDocumentMeta from '../hooks/useDocumentMeta.js';
import s from './Preview.module.css';

const thumbs = import.meta.glob('../assets/previews/*.jpg', { eager: true, import: 'default' });
const thumbOf = (slug) => thumbs[`../assets/previews/${slug}.jpg`];

const rows = [
  ['Tipografi', 'type'],
  ['Warna', 'palette'],
  ['Navigasi', 'nav'],
  ['Hero', 'hero'],
  ['Gerak dan interaksi', 'motion'],
];

export default function Preview() {
  useDocumentMeta(
    'Tujuh konsep desain website sekolah',
    'Bandingkan tujuh arah visual website sekolah, lalu buka masing-masing desain secara terpisah.',
  );

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.wrap}>
          <p className={s.brand}><Logo size={32} />Pratinjau desain website sekolah</p>
        </div>
      </header>

      <main className={s.wrap} id="konten">
        <section className={s.intro} aria-labelledby="judul">
          <h1 id="judul">Tujuh konsep desain website sekolah</h1>
          <p>
            Ketujuh desain memakai isi, logo, dan foto yang sama. Yang berbeda adalah susunan halaman, tipografi,
            warna, bentuk navigasi, dan cara bergeraknya. Buka satu per satu, lalu bandingkan lewat tabel di bawah.
          </p>
          <p className={s.note}>
            Nama sekolah dan nomor telepon memakai data contoh fiktif; data lain masih berupa isian dalam [kurung siku]. Semuanya diganti sekali di <code>src/data/school.js</code>.
          </p>
        </section>

        <ol className={s.list}>
          {designs.map((d) => {
            const thumb = thumbOf(d.slug);
            return (
              <li key={d.slug} className={s.item}>
                <Link to={`/desain/${d.slug}`} className={s.thumb} tabIndex={-1} aria-hidden="true">
                  {thumb ? (
                    <img src={thumb} width="1440" height="900" alt="" loading="lazy" />
                  ) : (
                    <span className={s.stripes}>{d.swatches.map((c) => <span key={c} style={{ background: c }} />)}</span>
                  )}
                </Link>
                <div className={s.body}>
                  <p className={s.number}>Desain {d.number}</p>
                  <h2>{d.name}</h2>
                  <p className={s.summary}>{d.summary}</p>
                  <p className={s.meta}>{d.type}</p>
                  <ul className={s.swatches} aria-label={`Warna utama: ${d.palette}`}>
                    {d.swatches.map((c) => <li key={c} style={{ background: c }} title={c} />)}
                  </ul>
                  <Link to={`/desain/${d.slug}`} className={s.open}>
                    Buka desain {d.number}<ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>

        <section className={s.compare} aria-labelledby="banding">
          <h2 id="banding">Perbandingan karakter</h2>
          <div className={s.tableWrap} role="region" aria-labelledby="banding" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Aspek</th>
                  {designs.map((d) => <th scope="col" key={d.slug}>{d.number} {d.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {designs.map((d) => <td key={d.slug}>{d[key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>Logo sementara: Nala Edukasi. Semua foto berasal dari aset lokal proyek.</div>
      </footer>
    </div>
  );
}
