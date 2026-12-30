import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import SoftAurora from './bits/SoftAurora.jsx';
import ShinyText from './bits/ShinyText.jsx';
import s from './styles.module.css';

const REDUCE = '(prefers-reduced-motion: reduce)';

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia(REDUCE).matches);
  useEffect(() => {
    const mq = matchMedia(REDUCE);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = reduced || paused;

  return (
    <section id="beranda" className={s.hero} aria-labelledby="judul-07">
      {/* Latar CSS di .heroArt tetap terlihat bila WebGL2 tidak tersedia. speed 0 = satu bingkai diam. */}
      <div className={s.heroArt} aria-hidden="true">
        <SoftAurora
          lightMode
          color1="#7CC79F"
          color2="#86BEE6"
          speed={still ? 0 : 0.35}
          scale={1.4}
          spectrum={0.2}
          bandHeight={0.6}
          bandSpread={1.2}
          brightness={1.6}
          opacity={1}
          intro={false}
          enableMouseInteraction={false}
          clickPulse={false}
        />
      </div>

      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroText}>
          <h1 id="judul-07" className={s.heroTitle}>
            <ShinyText
              text={school.name}
              className={s.heroName}
              color="#10231B"
              shineColor="#5FBF8E"
              trigger="view"
              speed={2.2}
              delay={0.5}
              shineWidth={36}
            />
            <span className={s.heroSub}>{school.tagline}</span>
          </h1>
          <p className={s.heroLead}>{school.intro}</p>
          <div className={s.btnRow}>
            <a className={s.btnPrimary} href="#ppdb">Lihat informasi PPDB <ArrowRight size={18} aria-hidden="true" /></a>
            <a className={s.btnGlass} href="#profil">Kenali sekolah</a>
          </div>
        </div>

        <div className={s.heroMedia}>
          <figure className={s.heroPhoto}>
            <Picture name="PemandanganSekolah" priority sizes="(min-width: 900px) 44vw, 100vw" position="50% 60%" />
          </figure>
          <div className={`${s.glass} ${s.heroCard}`}>
            <p className={s.label}>Motto sekolah</p>
            <p className={s.heroMotto}>{school.motto}</p>
            <dl className={s.heroFacts}>
              <div><dt>Jenjang</dt><dd>{school.level}</dd></div>
              <div><dt>Kota</dt><dd>{school.city}</dd></div>
              <div><dt>PPDB</dt><dd>{school.ppdbYear}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      {!reduced && (
        <button type="button" className={s.pause} onClick={() => setPaused((p) => !p)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {paused ? 'Putar animasi' : 'Jeda animasi'}
        </button>
      )}
    </section>
  );
}
