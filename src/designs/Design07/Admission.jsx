import { ArrowRight } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={s.section} aria-labelledby="ppdb-07">
      <div className={s.wrap}>
        <div className={s.ppdbStage}>
          <div className={s.ppdbHead}>
            <div>
              <h2 id="ppdb-07" className={s.h2}>Penerimaan murid baru {school.ppdbYear}</h2>
              <dl className={s.ppdbFacts}>
                <div><dt>Kelas tujuan</dt><dd>{ppdb.target}</dd></div>
                <div><dt>Kuota</dt><dd>{ppdb.quota}</dd></div>
              </dl>
            </div>
            <a className={s.btnPrimary} href="#kontak">Hubungi panitia PPDB <ArrowRight size={18} aria-hidden="true" /></a>
          </div>

          <ol className={s.steps}>
            {ppdb.steps.map((x, i) => (
              <li key={i} className={s.glass} data-reveal style={{ '--i': i }}>
                <span className={s.num} aria-hidden="true">{i + 1}</span>
                <h3 className={s.h3}>{x.title}</h3>
                <p className={s.body}>{x.text}</p>
              </li>
            ))}
          </ol>

          <div className={s.ppdbGrid}>
            <div className={`${s.glass} ${s.ppdbBox}`}>
              <h3 className={s.h3}>Persyaratan</h3>
              <ul className={s.checks}>{ppdb.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className={`${s.glass} ${s.ppdbBox}`}>
              <h3 className={s.h3}>Jadwal</h3>
              <dl className={s.schedule}>
                {ppdb.schedule.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
