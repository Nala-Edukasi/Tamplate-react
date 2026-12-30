import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function About() {
  const { principal } = school;
  return (
    <>
      <section id="profil" className={`${s.section} ${s.sand}`} aria-labelledby="profil-04">
        <div className={`${s.wrap} ${s.profilGrid}`}>
          <figure className={s.profilImage} data-reveal>
            <Picture name="PemandanganSekolah" sizes="(min-width: 1024px) 38vw, 100vw" position="40% 60%" />
          </figure>
          <div className={s.profilText}>
            <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Profil sekolah</p>
            <h2 id="profil-04" className={s.h2}>Tentang {school.name}</h2>
            <p className={s.lead}>{school.intro}</p>
            <p className={s.body}>{school.history}</p>
            <dl className={s.facts}>
              {school.identity.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
            <figure className={s.letter} data-reveal>
              <blockquote><p>{principal.message}</p></blockquote>
              <figcaption><strong>{principal.name}</strong><span>{principal.role}</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="visi-misi" className={s.section} aria-labelledby="visi-04">
        <div className={`${s.wrap} ${s.visiWrap}`}>
          <h2 id="visi-04" className={s.kicker}><span className={s.dot} aria-hidden="true" />Visi dan misi</h2>
          <p className={s.visiText}>{school.vision}</p>
          <ol className={s.misi}>
            {school.missions.map((m, i) => (
              <li key={i} data-reveal style={{ '--i': i }}><span className={s.misiNum} aria-hidden="true">{i + 1}</span><p>{m}</p></li>
            ))}
          </ol>
          <div className={s.philosophy}>
            <h3 className={s.h3}>Filosofi pendidikan</h3>
            <p className={s.body}>{school.philosophy}</p>
          </div>
          <ul className={s.values}>
            {school.values.map((v, i) => (
              <li key={i}><h3 className={s.valueName}>{v.name}</h3><p>{v.text}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
