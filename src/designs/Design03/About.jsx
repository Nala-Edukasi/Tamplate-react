import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

export default function About() {
  return (
    <>
      <section id="profil" className={`${s.section} ${s.blue} ${s.slant}`} aria-labelledby="profil-03">
        <div className={s.wrap}>
          <h2 id="profil-03" className={s.display}>Tentang {school.name}</h2>
          <div className={s.profilCols}>
            <p className={s.big}>{school.intro}</p>
            <p className={s.profilHistory}>{school.history}</p>
          </div>
        </div>
        <figure className={s.band} data-reveal="wipe">
          <Picture name="PemandanganSekolah" sizes="100vw" position="50% 62%" />
        </figure>
        <div className={s.wrap}>
          <dl className={s.factStrip}>
            {school.identity.slice(0, 4).map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="visi-misi" className={s.section} aria-labelledby="visi-03">
        <div className={s.wrap}>
          <h2 id="visi-03" className={s.tagHead}>Visi &amp; misi</h2>
          <p className={s.visiText}>{school.vision}</p>
          <ol className={s.misi}>
            {school.missions.map((m, i) => (
              <li key={i} data-reveal style={{ '--i': i }}>
                <span className={s.misiNum} aria-hidden="true">{pad(i)}</span>
                <p>{m}</p>
              </li>
            ))}
          </ol>
          <div className={s.valuesRow}>
            <div className={s.philosophy}>
              <h3 className={s.smallHead}>Filosofi pendidikan</h3>
              <p>{school.philosophy}</p>
            </div>
            {school.values.map((v, i) => (
              <div key={i} className={s.value}>
                <h3 className={s.valueName}>{v.name}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
