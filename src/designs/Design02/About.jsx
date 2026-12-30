import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function About() {
  return (
    <>
      <section id="profil" className={s.section} aria-labelledby="profil-02">
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.splitMain}>
            <p className={s.eyebrow}>Profil</p>
            <h2 id="profil-02" className={s.h2}>Tentang sekolah</h2>
            <p className={s.lead}>{school.intro}</p>
            <h3 className={s.h3}>Sejarah singkat</h3>
            <p className={s.body}>{school.history}</p>
          </div>
          <table className={s.identity} data-reveal>
            <caption>Identitas sekolah</caption>
            <tbody>
              {school.identity.map((f) => (
                <tr key={f.label}><th scope="row">{f.label}</th><td>{f.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="visi-misi" className={`${s.section} ${s.tinted}`} aria-labelledby="visi-02">
        <div className={s.wrap}>
          <p className={s.eyebrow}>Arah sekolah</p>
          <h2 id="visi-02" className={s.h2}>Visi dan misi</h2>
          <div className={s.visiGrid}>
            <div className={s.visiBox} data-reveal>
              <h3 className={s.boxLabel}>Visi</h3>
              <p className={s.visiText}>{school.vision}</p>
            </div>
            <div className={s.misi}>
              <h3 className={s.h3}>Misi</h3>
              <ol className={s.misiList}>
                {school.missions.map((m, i) => (
                  <li key={i}><span className={s.misiNum} aria-hidden="true">{i + 1}</span>{m}</li>
                ))}
              </ol>
            </div>
          </div>
          <div className={s.philosophy}>
            <h3 className={s.h3}>Filosofi pendidikan</h3>
            <p className={s.body}>{school.philosophy}</p>
          </div>
          <h3 className={`${s.h3} ${s.valuesTitle}`}>Nilai sekolah</h3>
          <dl className={s.values}>
            {school.values.map((v, i) => (
              <div key={i} data-reveal style={{ '--i': i }}><dt>{v.name}</dt><dd>{v.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
