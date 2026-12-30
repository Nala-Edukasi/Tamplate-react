import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Highlights() {
  return (
    <>
      <section id="prestasi" className={`${s.section} ${s.sand}`} aria-labelledby="prestasi-04">
        <div className={`${s.wrap} ${s.narrow}`}>
          <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Prestasi</p>
          <h2 id="prestasi-04" className={s.h2}>Prestasi murid dan sekolah</h2>
          <p className={s.body}>{school.achievementsNote}</p>
          <ul className={s.achievements}>
            {school.achievements.map((a, i) => (
              <li key={i} data-reveal>
                <span className={s.yearPill}>{a.year}</span>
                <div><h3 className={s.h3}>{a.title}</h3><p className={s.muted}>{a.level} · {a.by}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="berita" className={s.section} aria-labelledby="berita-04">
        <div className={s.wrap}>
          <div className={s.newsHead}>
            <div>
              <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Berita dan pengumuman</p>
              <h2 id="berita-04" className={s.h2}>Kabar dari sekolah</h2>
            </div>
          </div>
          {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
          <ul className={s.newsCards}>
            {school.news.map((n, i) => (
              <li key={i} className={s.newsCard} data-reveal style={{ '--i': i }}>
                <p className={s.newsDate}>{n.date}</p>
                <h3 className={s.h3}>{n.title}</h3>
                <p className={s.body}>{n.summary}</p>
              </li>
            ))}
          </ul>
          <aside className={s.notices} aria-labelledby="pengumuman-04">
            <h3 id="pengumuman-04" className={s.h3}>Pengumuman</h3>
            <ul>
              {school.announcements.map((a, i) => (
                <li key={i}><span className={s.newsDate}>{a.date}</span><span>{a.text}</span></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
