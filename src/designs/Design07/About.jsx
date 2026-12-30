import Logo from '../../components/Logo.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function About() {
  const { principal } = school;
  return (
    <>
      <section id="profil" className={s.section} aria-labelledby="profil-07">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 id="profil-07" className={s.h2}>Profil sekolah</h2>
            <p className={s.lead}>{school.intro}</p>
            <p className={s.body}>{school.history}</p>
          </div>
          <dl className={`${s.glass} ${s.identity}`} data-reveal>
            {school.identity.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
        <div className={s.wrap}>
          <figure className={`${s.glass} ${s.quote}`} data-reveal>
            <blockquote><p>{principal.message}</p></blockquote>
            <figcaption>
              <span className={s.quoteMark}><Logo size={28} /></span>
              <span><strong>{principal.name}</strong>{principal.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="visi-misi" className={s.section} aria-labelledby="visi-07">
        <div className={s.wrap}>
          <h2 id="visi-07" className={s.h2}>Visi dan misi</h2>
          <p className={s.vision}>{school.vision}</p>
          <div className={s.missionGrid}>
            <ol className={s.missions}>
              {school.missions.map((m, i) => (
                <li key={i}><span className={s.num} aria-hidden="true">{i + 1}</span><p>{m}</p></li>
              ))}
            </ol>
            <div className={`${s.glass} ${s.values}`} data-reveal>
              <h3 className={s.h3}>Filosofi pendidikan</h3>
              <p className={s.body}>{school.philosophy}</p>
              <h3 className={`${s.h3} ${s.valuesTitle}`}>Nilai yang kami jaga</h3>
              <ul>
                {school.values.map((v, i) => (
                  <li key={i}><strong>{v.name}</strong><span>{v.text}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
