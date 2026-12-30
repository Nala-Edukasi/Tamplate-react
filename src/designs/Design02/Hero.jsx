import { ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const quick = [
  { href: '#ppdb-jadwal', label: 'Jadwal PPDB' },
  { href: '#ppdb-syarat', label: 'Persyaratan pendaftaran' },
  { href: '#berita', label: 'Berita dan pengumuman' },
  { href: '#kontak', label: 'Kontak tata usaha' },
];

export default function Hero() {
  const status = school.identity.find((x) => x.label === 'Status').value;
  const accreditation = school.identity.find((x) => x.label === 'Akreditasi').value;
  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-02">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>{school.tagline} · {status} · Akreditasi {accreditation}</p>
          <h1 id="judul-02" className={s.heroTitle}>{school.name}</h1>
          <p className={s.heroLead}>
            Informasi resmi tentang profil sekolah, program pendidikan, fasilitas, dan penerimaan murid baru
            tahun ajaran {school.ppdbYear}.
          </p>
          <div className={s.btnRow}>
            <a className={s.btnPrimary} href="#ppdb">Informasi PPDB <ArrowRight size={18} aria-hidden="true" /></a>
            <a className={s.btnSecondary} href="#program">Kenali Program Kami</a>
          </div>
        </div>
        <figure className={s.heroImage}>
          <Picture name="PemandanganSekolah" priority sizes="(min-width: 1024px) 50vw, 100vw" position="50% 55%" />
        </figure>
      </div>

      <div className={s.wrap}>
        <div className={s.statsBox}>
          <dl className={s.stats}>
            {school.stats.items.map((it) => (
              <div key={it.label}><dt>{it.label}</dt><dd>{it.value}</dd></div>
            ))}
          </dl>
          <p className={s.statsSource}>{school.stats.source}</p>
        </div>
        <nav className={s.quick} aria-label="Akses cepat">
          <p className={s.quickLabel}>Akses cepat</p>
          <ul>
            {quick.map((q) => (
              <li key={q.href}><a href={q.href}>{q.label}<ArrowRight size={16} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
