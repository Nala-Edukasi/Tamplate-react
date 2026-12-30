import { ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Hero() {
  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-04">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroText}>
          <p className={s.kicker}><span className={s.dot} aria-hidden="true" />{school.name} · {school.tagline}</p>
          <h1 id="judul-04" className={s.heroTitle}>
            Mengenal setiap anak, lalu <em>menemaninya</em> belajar.
          </h1>
          <p className={s.heroLead}>
            Di {school.name}, guru dan orang tua berjalan bersama. Kenali cara kami belajar, suasana sehari-hari di
            sekolah, dan langkah mendaftar tahun ajaran {school.ppdbYear}.
          </p>
          <div className={s.btnRow}>
            <a className={s.btnClay} href="#profil">Jelajahi Sekolah <ArrowRight size={18} aria-hidden="true" /></a>
            <a className={s.btnSoft} href="#ppdb">Informasi PPDB</a>
          </div>
        </div>
        <div className={s.heroArt}>
          <figure className={s.heroMain}>
            <Picture name="AnakAnakaBelajar" priority sizes="(min-width: 1024px) 46vw, 100vw" position="50% 40%" />
          </figure>
          <figure className={s.heroInset}>
            <Picture name="AnakAnakBelajar" sizes="(min-width: 1024px) 18vw, 40vw" position="65% 50%" />
          </figure>
          <p className={s.heroNote}>
            <strong>{school.motto}</strong>
            <span>Motto sekolah</span>
          </p>
        </div>
      </div>
    </section>
  );
}
