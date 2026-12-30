import { ArrowRight, Check } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={`${s.section} ${s.olive}`} aria-labelledby="ppdb-04">
      <div className={s.wrap}>
        <div className={s.ppdbHead}>
          <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Penerimaan murid baru</p>
          <h2 id="ppdb-04" className={s.h2}>PPDB {school.ppdbYear}</h2>
          <p className={s.lead}>Untuk {ppdb.target}, dengan kuota {ppdb.quota} murid. Kami senang menjawab pertanyaan sebelum Anda mendaftar.</p>
        </div>
        <ol className={s.steps}>
          {ppdb.steps.map((st, i) => (
            <li key={i} data-reveal style={{ '--i': i }}>
              <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
        <div className={s.ppdbPanels}>
          <div className={s.ppdbPanel}>
            <h3 className={s.h3}>Persyaratan</h3>
            <ul className={s.checks}>
              {ppdb.requirements.map((r) => <li key={r}><Check size={18} aria-hidden="true" />{r}</li>)}
            </ul>
          </div>
          <div className={s.ppdbPanel}>
            <h3 className={s.h3}>Jadwal</h3>
            <dl className={s.schedule}>
              {ppdb.schedule.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
          </div>
        </div>
        <div className={s.ppdbCta}>
          {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
          <a className={s.btnCream} href="#kontak">Hubungi Sekolah <ArrowRight size={18} aria-hidden="true" /></a>
          <p>WhatsApp panitia: {school.contact.whatsapp}</p>
        </div>
      </div>
    </section>
  );
}
