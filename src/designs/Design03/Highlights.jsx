import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

/* Galeri geser dengan tombol sebelumnya/berikutnya; tombol nonaktif di ujung galeri. */
function Gallery() {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const t = track.current;
    const update = () => setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 8 });
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { t.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const go = (dir) => {
    const t = track.current;
    const step = t.querySelector('li').offsetWidth + 24;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollBy({ left: dir * step, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className={s.galleryControls}>
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Kegiatan sebelumnya"><ArrowLeft size={22} aria-hidden="true" /></button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Kegiatan berikutnya"><ArrowRight size={22} aria-hidden="true" /></button>
      </div>
      <ul ref={track} className={s.track} tabIndex={0} aria-label="Galeri kegiatan siswa">
        {school.activities.map((a, i) => (
          <li key={a.title} className={s.slide}>
            <figure><Picture name={a.image} sizes="(min-width: 1024px) 560px, 82vw" /></figure>
            <p className={s.slideNum} aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(school.activities.length).padStart(2, '0')}</p>
            <h3 className={s.slideTitle}>{a.title}</h3>
            <p>{a.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Highlights() {
  const [lead, ...rest] = school.news;
  return (
    <>
      <section id="prestasi" className={`${s.section} ${s.blue} ${s.slant}`} aria-labelledby="prestasi-03">
        <div className={s.wrap}>
          <div className={s.programHead}>
            <h2 id="prestasi-03" className={s.display}>Prestasi</h2>
            <p>{school.achievementsNote}</p>
          </div>
          <ol className={s.records}>
            {school.achievements.map((a, i) => (
              <li key={i} data-reveal>
                <span className={s.recordYear}>{a.year}</span>
                <h3 className={s.recordTitle}>{a.title}</h3>
                <p>{a.level} · {a.by}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="kegiatan" className={`${s.section} ${s.ink}`} aria-labelledby="kegiatan-03">
        <div className={s.wrap}>
          <div className={s.galleryHead}>
            <h2 id="kegiatan-03" className={s.display}>Kegiatan siswa</h2>
            <p className={s.sectionLead}>Geser untuk melihat suasana belajar, kerja kelompok, dan koordinasi di sekolah.</p>
          </div>
          <Gallery />
        </div>
      </section>

      <section id="berita" className={s.section} aria-labelledby="berita-03">
        <div className={s.wrap}>
          <h2 id="berita-03" className={s.display}>Berita &amp; pengumuman</h2>
          {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
          <div className={s.newsGrid}>
            <article className={s.newsLead} data-reveal>
              <p className={s.date}>{lead.date}</p>
              <h3 className={s.newsLeadTitle}><span>{lead.title}</span></h3>
              <p className={s.big}>{lead.summary}</p>
            </article>
            <div className={s.newsSide}>
              {rest.map((n, i) => (
                <article key={i} data-reveal style={{ '--i': i + 1 }}>
                  <p className={s.date}>{n.date}</p>
                  <h3 className={s.newsTitle}>{n.title}</h3>
                  <p>{n.summary}</p>
                </article>
              ))}
            </div>
          </div>
          <aside className={s.noticeStrip} aria-labelledby="pengumuman-03">
            <h3 id="pengumuman-03" className={s.smallHead}>Pengumuman</h3>
            <ul>
              {school.announcements.map((a, i) => (
                <li key={i}><span className={s.date}>{a.date}</span>{a.text}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
