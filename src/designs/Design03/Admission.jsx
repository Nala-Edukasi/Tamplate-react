import { ArrowRight } from 'lucide-react';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Admission() {
  const { ppdb } = school;
  return (
    <section id="ppdb" className={`${s.section} ${s.yellow} ${s.slant}`} aria-labelledby="ppdb-03">
      <div className={s.wrap}>
        <div className={s.programHead}>
          <h2 id="ppdb-03" className={s.displayXL}>PPDB {school.ppdbYear}</h2>
          <p className={s.big}>Pendaftaran untuk {ppdb.target}. Kuota tahun ini: {ppdb.quota} murid.</p>
        </div>
        <ol className={s.zigzag}>
          {ppdb.steps.map((st, i) => (
            <li key={i} data-reveal>
              <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
        <div className={s.ppdbBoxes}>
          <div className={s.box}>
            <h3 className={s.smallHead}>Persyaratan</h3>
            <ul className={s.dashList}>{ppdb.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className={s.box}>
            <h3 className={s.smallHead}>Jadwal</h3>
            <dl className={s.schedule}>
              {ppdb.schedule.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
          </div>
        </div>
        {/* Bila formulir daring sudah ada, arahkan tombol ini ke formulir tersebut. */}
        <a className={s.btnInk} href="#kontak">Hubungi Sekolah <ArrowRight size={20} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
