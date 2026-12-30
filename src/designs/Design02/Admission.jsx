import { ArrowRight, Check } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={s.section} aria-labelledby="ppdb-02">
      <div className={s.wrap}>
        <p className={s.eyebrow}>Pendaftaran</p>
        <h2 id="ppdb-02" className={s.h2}>Penerimaan Peserta Didik Baru {school.ppdbYear}</h2>
        <div className={s.ppdbGrid}>
          <aside className={s.ppdbSummary} aria-label="Ringkasan PPDB">
            <dl>
              <div><dt>Tahun ajaran</dt><dd>{school.ppdbYear}</dd></div>
              <div><dt>Kelas tujuan</dt><dd>{ppdb.target}</dd></div>
              <div><dt>Kuota</dt><dd>{ppdb.quota} murid</dd></div>
            </dl>
            {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
            <a className={s.btnLight} href="#kontak">Hubungi Sekolah <ArrowRight size={18} aria-hidden="true" /></a>
            <p className={s.ppdbNote}>WhatsApp panitia: {school.contact.whatsapp}</p>
          </aside>
          <div className={s.ppdbMain}>
            <h3 className={s.h3}>Alur pendaftaran</h3>
            <ol className={s.steps}>
              {ppdb.steps.map((st, i) => (
                <li key={i} data-reveal style={{ '--i': i }}>
                  <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h4 className={s.stepTitle}>{st.title}</h4>
                    <p className={s.body}>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 id="ppdb-syarat" className={s.h3}>Persyaratan</h3>
            <ul className={s.checklist}>
              {ppdb.requirements.map((r) => <li key={r}><Check size={18} aria-hidden="true" />{r}</li>)}
            </ul>
            <h3 id="ppdb-jadwal" className={s.h3}>Jadwal</h3>
            <table className={s.scheduleTable}>
              <caption className="sr-only">Jadwal PPDB</caption>
              <tbody>
                {ppdb.schedule.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
