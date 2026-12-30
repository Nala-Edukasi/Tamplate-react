import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function About() {
  return (
    <>
      <section id="profil" className={s.section} aria-labelledby="profil-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>01</span>Profil</p>
          <div className={s.profilBody}>
            <h2 id="profil-01" className={s.h2}>Tentang {school.name}</h2>
            <p className={s.standfirst}>{school.intro}</p>
            <p className={s.body}>{school.history}</p>
          </div>
          <dl className={s.profilFacts}>
            {school.identity.slice(0, 4).map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
        <div className={`${s.wrap} ${s.grid} ${s.profilRow}`}>
          <figure className={s.profilImage} data-reveal="wipe">
            <Picture name="PemandanganSekolah" sizes="(min-width: 1024px) 40vw, 100vw" position="35% 60%" />
          </figure>
          <blockquote className={s.pullquote} data-reveal>
            <p>“{school.motto}”</p>
            <footer>Moto sekolah</footer>
          </blockquote>
        </div>
      </section>

      <section id="visi-misi" className={s.section} aria-labelledby="visi-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <h2 id="visi-01" className={s.kicker}><span>02</span>Visi dan misi</h2>
          <div className={s.visi}>
            <p className={s.label}>Visi</p>
            <p className={s.visiText} data-reveal>{school.vision}</p>
          </div>
        </div>
        <div className={`${s.wrap} ${s.grid} ${s.misiRow}`}>
          <div className={s.misi}>
            <h3 className={s.label}>Misi</h3>
            <ol className={s.misiList}>
              {school.missions.map((m, i) => (
                <li key={i} data-reveal style={{ '--i': i }}>
                  <span className={s.roman} aria-hidden="true">{roman[i]}</span>
                  <p>{m}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={s.side}>
            <h3 className={s.label}>Filosofi pendidikan</h3>
            <p>{school.philosophy}</p>
            <h3 className={s.label}>Nilai sekolah</h3>
            <dl className={s.values}>
              {school.values.map((v, i) => (
                <div key={i}><dt>{v.name}</dt><dd>{v.text}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
