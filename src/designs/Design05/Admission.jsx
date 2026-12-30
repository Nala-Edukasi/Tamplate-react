import { ArrowRight } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={`${s.section} ${s.cobalt}`} aria-labelledby="ppdb-05">
      <div className={s.wrap}>
        <h2 id="ppdb-05" className={s.ppdbTitle}>PPDB {school.ppdbYear}</h2>
        <dl className={s.ppdbFacts}>
          <div><dt>Kelas tujuan</dt><dd>{ppdb.target}</dd></div>
          <div><dt>Kuota</dt><dd>{ppdb.quota} murid</dd></div>
          <div><dt>WhatsApp panitia</dt><dd>{school.contact.whatsapp}</dd></div>
        </dl>
        <ol className={s.steps}>
          {ppdb.steps.map((st, i) => (
            <li key={i} data-reveal style={{ '--i': i }}>
              <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
        <div className={s.ppdbPanel}>
          <div>
            <h3 className={s.label}>Persyaratan</h3>
            <ul className={s.reqList}>{ppdb.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div>
            <h3 className={s.label}>Jadwal</h3>
            <dl className={s.schedule}>
              {ppdb.schedule.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
          </div>
        </div>
        {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
        <a className={`${s.btnWhite} ${s.ppdbCta}`} href="#kontak">Hubungi Sekolah <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
