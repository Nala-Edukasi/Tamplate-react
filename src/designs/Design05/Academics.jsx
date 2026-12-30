import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

export default function Academics() {
  const { featured, curriculum } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} aria-labelledby="unggul-05">
        <div className={s.wrap}>
          <h2 id="unggul-05" className={s.h2}>Keunggulan</h2>
          <ul className={s.columns}>
            {school.strengths.map((x, i) => (
              <li key={x.title}>
                <span className={s.colNum} aria-hidden="true">{pad(i)}</span>
                <h3 className={s.colTitle}>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.featuredBand}>
          <div className={`${s.wrap} ${s.featuredGrid}`}>
            <figure className={s.featuredImage} data-reveal="wipe">
              <Picture name="AnakAnakaBelajar" sizes="(min-width: 1024px) 50vw, 100vw" position="50% 45%" />
            </figure>
            <div className={s.featuredText}>
              <p className={s.label}>{featured.label}</p>
              <h3 className={s.featuredTitle}>{featured.title}</h3>
              <p className={s.body}>{featured.text}</p>
              <dl className={s.featuredFacts}>
                {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className={`${s.section} ${s.steel}`} aria-labelledby="program-05">
        <div className={s.wrap}>
          <div className={s.headRow}>
            <h2 id="program-05" className={s.h2}>Program pendidikan</h2>
            <dl className={s.curriculum}>
              <div><dt>Kurikulum</dt><dd>{curriculum.name}</dd></div>
              <div><dt>Catatan</dt><dd>{curriculum.note}</dd></div>
              <div><dt>Kelas</dt><dd>{curriculum.classes}</dd></div>
            </dl>
          </div>
          <ol className={s.programRows}>
            {school.programs.map((p, i) => (
              <li key={p.id} data-reveal>
                <span className={s.rowNum} aria-hidden="true">{pad(i)}</span>
                <div>
                  <h3 className={s.rowTitle}>{p.title}</h3>
                  <p className={s.body}>{p.summary}</p>
                </div>
                <ul className={s.rowItems}>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="fasilitas" className={s.section} aria-labelledby="fasilitas-05">
        <div className={s.wrap}>
          <h2 id="fasilitas-05" className={s.h2}>Fasilitas</h2>
          <div className={s.facilityGrid}>
            <figure className={s.facilityImage} data-reveal="wipe">
              <Picture name="KelasKosong" sizes="(min-width: 1024px) 50vw, 100vw" position="50% 55%" />
            </figure>
            {school.facilities.map((f, i) => (
              <div key={i} className={`${s.cell} ${s[`cell${i}`]}`}>
                <span className={s.cellNum} aria-hidden="true">{pad(i)}</span>
                <h3 className={s.cellTitle}>{f.name}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
