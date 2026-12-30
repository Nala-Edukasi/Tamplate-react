import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const WIDE = '(min-width: 1100px)';

/* Kartu kecil di pojok kiri bawah (layar lebar saja): muncul saat menggulir ke atas setelah hero,
   tidak muncul lagi setelah bagian PPDB terlihat. */
export default function PpdbCard() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  const [wide, setWide] = useState(() => matchMedia(WIDE).matches);

  useEffect(() => {
    const mq = matchMedia(WIDE);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (closed || !wide) return undefined;
    let frame = 0;
    let last = window.scrollY;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const ppdb = document.getElementById('ppdb');
      const reached = ppdb && ppdb.getBoundingClientRect().top < window.innerHeight;
      // hanya muncul saat menggulir ke atas, agar tidak menutupi teks yang sedang dibaca
      const up = y < last;
      if (y !== last) setShow(up && y > window.innerHeight * 1.6 && !reached);
      last = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [closed, wide]);

  if (closed || !wide) return null;
  return (
    <aside className={`${s.card} ${show ? s.cardOn : ''}`} aria-label="Pintasan PPDB" inert={!show}>
      <figure className={s.cardImage}><Picture name="AnakAnakaBelajar" alt="" sizes="120px" /></figure>
      <a className={s.cardLink} href="#ppdb">
        <span className={s.cardTitle}>PPDB</span>
        <span className={s.cardYear}>{school.ppdbYear}</span>
        <span className={s.cardArrow} aria-hidden="true"><ArrowRight size={16} /></span>
      </a>
      <button type="button" className={s.cardClose} aria-label="Tutup pintasan PPDB" onClick={() => setClosed(true)}>
        <X size={14} aria-hidden="true" />
      </button>
    </aside>
  );
}
