import { useEffect, useRef, useState } from 'react';
import Logo from '../../components/Logo.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const COUNT_MS = 1400;
const EXIT_MS = 1100;

/* Layar pembuka: hitungan 0–100 di antara garis rambut, lalu tiga panel terangkat bergantian.
   Murni hiasan (aria-hidden, tidak menangkap klik) dan tidak dipakai bila pengguna memilih gerak dikurangi. */
export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState('count');
  const numRef = useRef(null);
  const doneRef = useRef(onDone);

  useEffect(() => {
    let frame = 0;
    let exitTimer = 0;
    let safety = 0;
    let finished = false;
    const start = performance.now();
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      clearTimeout(safety);
      if (numRef.current) numRef.current.textContent = '100';
      setPhase('exit');
      doneRef.current();
      exitTimer = setTimeout(() => setPhase('gone'), EXIT_MS);
    };
    const tick = (now) => {
      const k = Math.min(1, (now - start) / COUNT_MS);
      if (numRef.current) numRef.current.textContent = String(Math.round((1 - (1 - k) ** 3) * 100)).padStart(3, '0');
      if (k < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    // tab yang dibuka di latar belakang tidak menjalankan requestAnimationFrame
    safety = setTimeout(finish, COUNT_MS + 1500);
    return () => { cancelAnimationFrame(frame); clearTimeout(safety); clearTimeout(exitTimer); };
  }, []);

  if (phase === 'gone') return null;
  return (
    <div className={`${s.loader} ${phase === 'exit' ? s.loaderExit : ''}`} aria-hidden="true">
      <span className={s.loaderPanel} />
      <span className={s.loaderPanel} />
      <span className={s.loaderPanel} />
      <div className={s.loaderContent}>
        <span className={s.loaderLabel}>Memuat</span>
        <span className={s.loaderBrand}><Logo size={36} />{school.name}</span>
        <span className={s.loaderNum} ref={numRef}>000</span>
      </div>
    </div>
  );
}
