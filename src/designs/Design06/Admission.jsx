import { ArrowRight } from 'lucide-react';
import { school } from '../../data/school.js';
import { SpreadWord } from './Type.jsx';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={s.section} data-tone="dark" aria-labelledby="ppdb-06">
      <div className={s.wrap}>
        <SpreadWord word="PPDB" />
        <div className={s.headRow}>
          <h2 id="ppdb-06" className={s.h2}>Penerimaan murid baru <em>{school.ppdbYear}</em></h2>
          <dl className={s.facts}>
            <div><dt>Kelas tujuan</dt><dd>{ppdb.target}</dd></div>
            <div><dt>Kuota</dt><dd>{ppdb.quota} murid</dd></div>
            <div><dt>WhatsApp panitia</dt><dd>{school.contact.whatsapp}</dd></div>
          </dl>
        </div>

        <ol className={s.steps}>
          {ppdb.steps.map((st, i) => (
            <li key={i} className={s.cell} data-reveal style={{ '--i': i }}>
              <span className={s.stepNum} aria-hidden="true">{pad(i)}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p className={s.body}>{st.text}</p>
            </li>
          ))}
        </ol>

        <div className={s.ppdbPanel}>
          <div>
            <h3 className={s.label}>Persyaratan</h3>
            <ul className={s.reqList}>
              {ppdb.requirements.map((r, i) => <li key={r} data-reveal="line" style={{ '--i': i }}>{r}</li>)}
            </ul>
          </div>
          <div>
            <h3 className={s.label}>Jadwal</h3>
            <dl className={s.facts}>
              {ppdb.schedule.map((r, i) => (
                <div key={r.label} data-reveal="line" style={{ '--i': i }}><dt>{r.label}</dt><dd>{r.value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
        <div className={`${s.btnRow} ${s.ppdbCta}`}>
          <a className={s.btnSolid} href="#kontak">Hubungi panitia <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
