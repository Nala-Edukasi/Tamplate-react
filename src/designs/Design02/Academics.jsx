import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import ProgramTabs from './ProgramTabs.jsx';
import s from './styles.module.css';

export default function Academics() {
  const { featured, curriculum } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} aria-labelledby="unggul-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Keunggulan</p>
              <h2 id="unggul-02" className={s.h2}>Keunggulan sekolah</h2>
            </div>
            <p className={s.body}>Program unggulan dan cara belajar yang menjadi ciri {school.name}.</p>
          </div>
          <div className={s.unggulGrid}>
            <article className={s.featured} data-reveal>
              <figure className={s.featuredImage}>
                <Picture name="AnakAnakaBelajar" sizes="(min-width: 1024px) 40vw, 100vw" position="50% 40%" />
              </figure>
              <div className={s.featuredBody}>
                <p className={s.goldLabel}>{featured.label}</p>
                <h3 className={s.featuredTitle}>{featured.title}</h3>
                <p className={s.body}>{featured.text}</p>
                <dl className={s.featuredFacts}>
                  {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
                </dl>
              </div>
            </article>
            <ol className={s.strengths}>
              {school.strengths.map((x, i) => (
                <li key={x.title} data-reveal style={{ '--i': i }}>
                  <span className={s.goldLabel}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={s.strengthTitle}>{x.title}</h3>
                  <p className={s.body}>{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="program" className={`${s.section} ${s.tinted}`} aria-labelledby="program-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Akademik</p>
              <h2 id="program-02" className={s.h2}>Program pendidikan</h2>
            </div>
            <dl className={s.curriculum}>
              <div><dt>Kurikulum</dt><dd>{curriculum.name}</dd></div>
              <div><dt>Kelas</dt><dd>{curriculum.classes}</dd></div>
              <div><dt>Penyesuaian</dt><dd>{curriculum.note}</dd></div>
            </dl>
          </div>
          <ProgramTabs programs={school.programs} />
        </div>
      </section>

      <section id="fasilitas" className={s.section} aria-labelledby="fasilitas-02">
        <div className={`${s.wrap} ${s.facilityGrid}`}>
          <figure className={s.facilityImage} data-reveal>
            <Picture name="KelasKosong" sizes="(min-width: 1024px) 56vw, 100vw" position="50% 60%" />
          </figure>
          <div className={s.facilityText}>
            <p className={s.eyebrow}>Sarana</p>
            <h2 id="fasilitas-02" className={s.h2}>Fasilitas</h2>
            <dl className={s.facilityList}>
              {school.facilities.map((f, i) => (
                <div key={i}><dt>{f.name}</dt><dd>{f.text}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
