import { ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const strip = ['Tahun berdiri', 'Status', 'Akreditasi', 'NPSN'];

export default function Hero() {
  const facts = school.identity.filter((f) => strip.includes(f.label));
  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-05">
      <figure className={s.heroImage}>
        <Picture name="PemandanganSekolah" priority sizes="100vw" position="50% 58%" />
      </figure>
      <div className={s.wrap}>
        <p className={s.heroLabel}>{school.tagline}</p>
        <h1 id="judul-05" className={s.heroTitle}>{school.name}</h1>
        <div className={s.heroBlock}>
          <p>
            Profil resmi, program pendidikan, fasilitas, dan prosedur penerimaan murid baru tahun ajaran{' '}
            {school.ppdbYear}, dalam satu halaman.
          </p>
          <div className={s.btnRow}>
            <a className={s.btnWhite} href="#ppdb">Informasi PPDB <ArrowRight size={18} aria-hidden="true" /></a>
            <a className={s.btnLine} href="#profil">Jelajahi Sekolah</a>
          </div>
        </div>
      </div>
      <dl className={s.strip}>
        {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
    </section>
  );
}
