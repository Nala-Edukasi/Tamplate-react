import { school } from '../../data/school.js';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

export default function About() {
  const year = school.identity.find((f) => f.label === 'Tahun berdiri')?.value;
  const rest = school.identity.filter((f) => ['Kurikulum', 'Alamat'].includes(f.label));
  return (
    <>
      <section id="profil" className={s.section} aria-labelledby="profil-05">
        <div className={`${s.wrap} ${s.profilGrid}`}>
          <div className={s.sinceBlock} data-reveal>
            <span>Berdiri sejak</span>
            <strong>{year}</strong>
          </div>
          <div>
            <h2 id="profil-05" className={s.h2}>Profil sekolah</h2>
            <p className={s.lead}>{school.intro}</p>
            <p className={s.body}>{school.history}</p>
            <dl className={s.profilFacts}>
              {rest.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section id="visi-misi" className={`${s.section} ${s.ink}`} aria-labelledby="visi-05">
        <div className={s.wrap}>
          <h2 id="visi-05" className={s.label}>Visi</h2>
          <p className={s.visiText}>{school.vision}</p>
          <h3 className={`${s.label} ${s.misiLabel}`}>Misi</h3>
          <ol className={s.misi}>
            {school.missions.map((m, i) => (
              <li key={i} data-reveal style={{ '--i': i }}><span className={s.misiNum} aria-hidden="true">{pad(i)}</span><p>{m}</p></li>
            ))}
          </ol>
          <div className={s.valuesRow}>
            <div>
              <h3 className={s.label}>Filosofi pendidikan</h3>
              <p className={s.philosophy}>{school.philosophy}</p>
            </div>
            <ul className={s.values}>
              {school.values.map((v, i) => <li key={i}><h3 className={s.valueName}>{v.name}</h3><p>{v.text}</p></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
