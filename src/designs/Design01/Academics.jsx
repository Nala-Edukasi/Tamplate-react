import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Academics() {
  const { featured } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} aria-labelledby="unggul-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>03</span>Keunggulan</p>
          <h2 id="unggul-01" className={`${s.h2} ${s.headSpan}`}>Ciri belajar di {school.name}</h2>
        </div>
        <div className={`${s.wrap} ${s.grid} ${s.feature}`}>
          <figure className={s.featureImage} data-reveal="wipe">
            <Picture name="AnakAnakaBelajar" sizes="(min-width: 1024px) 56vw, 100vw" position="50% 45%" />
          </figure>
          <div className={s.featureText} data-reveal>
            <p className={s.label}>{featured.label}</p>
            <h3 className={s.featureTitle}>{featured.title}</h3>
            <p className={s.body}>{featured.text}</p>
            <dl className={s.featureFacts}>
              {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </div>
        </div>
        <ol className={`${s.wrap} ${s.strengths}`}>
          {school.strengths.map((x, i) => (
            <li key={x.title} data-reveal>
              <span className={s.strengthNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={s.strengthTitle}>{x.title}</h3>
              <p className={s.body}>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="program" className={s.section} aria-labelledby="program-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <div className={s.programIntro}>
            <p className={s.kickerInline}><span>04</span>Program</p>
            <h2 id="program-01" className={s.h2}>Program pendidikan</h2>
            <div className={s.curriculum}>
              <p className={s.label}>Kurikulum</p>
              <p className={s.curriculumName}>{school.curriculum.name}</p>
              <p className={s.body}>{school.curriculum.note}</p>
              <p className={s.body}>{school.curriculum.classes}</p>
            </div>
          </div>
          <dl className={s.programList}>
            {school.programs.map((p) => (
              <div key={p.id} className={s.programRow} data-reveal>
                <dt>
                  <span className={s.programTitle}>{p.title}</span>
                  <span className={s.programSummary}>{p.summary}</span>
                </dt>
                <dd>
                  <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="fasilitas" className={s.section} aria-labelledby="fasilitas-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>05</span>Fasilitas</p>
          <h2 id="fasilitas-01" className={`${s.h2} ${s.headSpan}`}>Ruang belajar dan fasilitas</h2>
        </div>
        <div className={s.wrap}>
          <figure className={s.wideImage} data-reveal="wipe">
            <Picture name="KelasKosong" sizes="(min-width: 1440px) 1360px, 100vw" position="50% 62%" />
          </figure>
          <ul className={s.facilities}>
            {school.facilities.map((f, i) => (
              <li key={i} data-reveal style={{ '--i': i }}>
                <h3 className={s.facilityName}>{f.name}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
