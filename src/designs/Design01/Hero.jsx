import { ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Hero() {
  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-01">
      <div className={s.wrap}>
        <ul className={s.heroMeta}>
          <li><strong>{school.name}</strong></li>
          <li>{school.tagline}</li>
          <li>Penerimaan murid baru {school.ppdbYear}</li>
        </ul>
        <h1 id="judul-01" className={s.heroTitle}>Belajar dimulai dari <em>rasa ingin tahu.</em></h1>
        <div className={s.heroGrid}>
          <div className={s.heroAside}>
            <p className={s.heroLead}>
              {school.name} adalah sekolah {school.level} di {school.city}. Kenali cara guru mengajar, program
              pendidikan, dan fasilitas sekolah, lalu lihat alur pendaftaran murid baru.
            </p>
            <div className={s.heroCtas}>
              <a className={s.btnPrimary} href="#ppdb">Informasi PPDB <ArrowRight size={18} aria-hidden="true" /></a>
              <a className={s.textLink} href="#profil">Jelajahi Sekolah</a>
            </div>
          </div>
          <figure className={s.heroImage}>
            <Picture name="AnakAnakBelajar" priority sizes="(min-width: 1024px) 64vw, 100vw" />
          </figure>
        </div>
      </div>
    </section>
  );
}
