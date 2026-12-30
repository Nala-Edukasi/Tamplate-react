import { ArrowRight } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={`${s.section} ${s.ppdb}`} aria-labelledby="ppdb-01">
      <div className={`${s.wrap} ${s.grid}`}>
        <p className={s.kicker}><span>09</span>Pendaftaran</p>
        <div className={s.headSpan}>
          <h2 id="ppdb-01" className={s.h2}>Penerimaan murid baru {school.ppdbYear}</h2>
          <p className={s.ppdbLead}>Pendaftaran untuk {ppdb.target}. Kuota tahun ini: {ppdb.quota} murid.</p>
        </div>
      </div>
      <ol className={`${s.wrap} ${s.steps}`}>
        {ppdb.steps.map((st, i) => (
          <li key={i} data-reveal style={{ '--i': i }}>
            <span className={s.stepNum} aria-hidden="true">{i + 1}.</span>
            <h3 className={s.stepTitle}>{st.title}</h3>
            <p>{st.text}</p>
          </li>
        ))}
      </ol>
      <div className={`${s.wrap} ${s.grid} ${s.ppdbGrid}`}>
        <div className={s.ppdbReq}>
          <h3 className={s.label}>Persyaratan</h3>
          <ul className={s.ruled}>{ppdb.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <div className={s.ppdbSchedule}>
          <h3 className={s.label}>Jadwal</h3>
          <dl className={s.ruled}>
            {ppdb.schedule.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className={`${s.wrap} ${s.ppdbCta}`}>
        {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
        <a className={s.btnInverse} href="#kontak">Hubungi Sekolah <ArrowRight size={18} aria-hidden="true" /></a>
        <p>Pertanyaan pendaftaran dijawab panitia PPDB melalui {school.contact.whatsapp}.</p>
      </div>
    </section>
  );
}
