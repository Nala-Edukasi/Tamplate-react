import { ArrowDown, ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

/* Hero yang ditempel selama satu layar guliran: panel gelap berisi nama sekolah bergeser keluar,
   foto kampus melebar memenuhi layar, lalu moto sekolah muncul di atas foto. */
export default function Hero() {
  const words = school.name.toUpperCase().split(' ');
  let n = 0;
  return (
    <section id="beranda" className={s.hero} data-scrub="pin" aria-labelledby="judul-06">
      <div className={s.heroStage}>
        <div className={s.heroPhoto}>
          <Picture name="PemandanganSekolah" priority sizes="100vw" position="50% 60%" />
        </div>
        <p className={s.heroMotto}>{school.motto}</p>

        <div className={s.heroPanel}>
          <div className={s.heroCopy}>
            <p className={`${s.kicker} ${s.heroIn}`}>{school.tagline}</p>
            <h1 id="judul-06" className={s.heroTitle}>
              <span className="sr-only">{school.name}</span>
              <span aria-hidden="true">
                {words.map((w, wi) => (
                  <span key={wi} className={s.heroWord}>
                    {[...w].map((ch, ci) => <span key={ci} className={s.heroLetter} style={{ '--li': n++ }}>{ch}</span>)}
                  </span>
                ))}
              </span>
            </h1>
            <p className={`${s.heroLead} ${s.heroIn}`}>
              Profil, program pendidikan, fasilitas, dan penerimaan murid baru tahun ajaran {school.ppdbYear}.
            </p>
            <div className={`${s.btnRow} ${s.heroIn}`}>
              <a className={s.btnSolid} href="#ppdb">Informasi PPDB <ArrowRight size={16} aria-hidden="true" /></a>
              <a className={s.btnLine} href="#kontak">Hubungi sekolah</a>
            </div>
          </div>
          <figure className={s.heroInset}>
            <Picture name="KelasKosong" alt="" sizes="220px" position="50% 55%" />
          </figure>
        </div>

        <a className={s.scrollDown} href="#profil">
          <span className={s.scrollRing} aria-hidden="true"><ArrowDown size={18} /></span>
          <span className={s.scrollText}>Gulir untuk menjelajah</span>
        </a>
      </div>
    </section>
  );
}
