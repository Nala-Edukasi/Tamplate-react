import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import { ScrubText, SpreadWord } from './Type.jsx';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

export default function About() {
  const { principal } = school;
  return (
    <>
      <section id="profil" className={s.section} data-tone="ivory" aria-labelledby="profil-06">
        <div className={s.wrap}>
          <SpreadWord word="Profil" />
          <h2 id="profil-06" className={`${s.kicker} ${s.center}`}>Profil sekolah</h2>
          <ScrubText text={school.intro} className={s.statement} />

          <div className={s.cells}>
            <div className={s.cell}>
              <h3 className={s.label}>Sejarah singkat</h3>
              <p className={s.body} data-reveal>{school.history}</p>
            </div>
            <div className={s.cell}>
              <h3 className={s.label}>Identitas sekolah</h3>
              <dl className={s.facts}>
                {school.identity.map((f, i) => (
                  <div key={f.label} data-reveal="line" style={{ '--i': i }}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
            <figure className={`${s.cell} ${s.parallax}`} data-scrub>
              <Picture name="KelasKosong" sizes="(min-width: 1024px) 30vw, 100vw" position="50% 55%" />
            </figure>
          </div>

          <figure className={s.quote}>
            <blockquote><p>“{principal.message}”</p></blockquote>
            <figcaption><span>{principal.name}</span>{principal.role}</figcaption>
          </figure>
        </div>
      </section>

      <section id="visi-misi" data-tone="dark" aria-labelledby="visi-06">
        <div className={s.expand} data-scrub="pin">
          <div className={s.expandStage}>
            <div className={s.expandFrame}>
              <Picture name="AnakAnakBelajar" alt="" sizes="100vw" position="50% 40%" />
            </div>
            <div className={s.expandText}>
              <h2 id="visi-06" className={s.kicker}>Visi &amp; misi</h2>
              <p className={s.visi}>{school.vision}</p>
            </div>
          </div>
        </div>

        <div className={`${s.wrap} ${s.sectionTail}`}>
          <h3 className={s.label}>Misi</h3>
          <ol className={s.misi}>
            {school.missions.map((m, i) => (
              <li key={i} className={s.cell} data-reveal style={{ '--i': i }}>
                <span className={s.num} aria-hidden="true">{pad(i)}</span>
                <p>{m}</p>
              </li>
            ))}
          </ol>

          <div className={s.philoRow}>
            <div>
              <h3 className={s.label}>Filosofi pendidikan</h3>
              <ScrubText text={school.philosophy} className={s.philo} />
            </div>
            <div>
              <h3 className={s.label}>Nilai sekolah</h3>
              <ul className={s.values}>
                {school.values.map((v, i) => (
                  <li key={i} data-reveal="line" style={{ '--i': i }}>
                    <h4 className={s.valueName}>{v.name}</h4>
                    <p className={s.body}>{v.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
