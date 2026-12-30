import { ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Hero() {
  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-03">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroText}>
          <p className={s.heroTag}><mark>{school.name}</mark>{school.tagline}</p>
          <h1 id="judul-03" className={s.heroTitle}>
            <span className={s.w1} style={{ '--d': 0 }}>Ruang untuk</span>{' '}
            <span className={s.w2} style={{ '--d': 1 }}>mencoba,</span>{' '}
            <span className={s.w3} style={{ '--d': 2 }}>salah,</span>{' '}
            <span className={s.w4} style={{ '--d': 3 }}>dan mencoba lagi.</span>
          </h1>
          <p className={s.heroLead}>
            {school.name} adalah sekolah {school.level} di {school.city}. Lihat program, fasilitas, dan kegiatan
            murid, lalu temukan cara mendaftar.
          </p>
          <div className={s.btnRow}>
            <a className={s.btnPop} href="#program">Kenali Program Kami <ArrowRight size={18} aria-hidden="true" /></a>
            <a className={s.btnLine} href="#ppdb">Informasi PPDB</a>
          </div>
        </div>
        <div className={s.heroVisual}>
          <figure className={s.heroMain}>
            <Picture name="AnakAnakBelajar" priority sizes="(min-width: 1024px) 42vw, 100vw" position="70% 50%" />
          </figure>
          <figure className={s.heroSmall}>
            <Picture name="AnakAnakaBelajar" sizes="(min-width: 1024px) 20vw, 45vw" position="55% 45%" />
          </figure>
        </div>
      </div>
    </section>
  );
}
