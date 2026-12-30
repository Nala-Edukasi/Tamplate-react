import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Highlights() {
  return (
    <>
      <section id="prestasi" className={s.section} aria-labelledby="prestasi-07">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 id="prestasi-07" className={s.h2}>Prestasi</h2>
            <p className={s.body}>{school.achievementsNote}</p>
          </div>
          <ol className={s.awards}>
            {school.achievements.map((a, i) => (
              <li key={i}>
                <span className={s.year}>{a.year}</span>
                <div>
                  <h3 className={s.h3}>{a.title}</h3>
                  <p className={s.body}>{a.level} · {a.by}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="kegiatan" className={s.section} aria-labelledby="kegiatan-07">
        <div className={s.wrap}>
          <h2 id="kegiatan-07" className={s.h2}>Kegiatan sekolah</h2>
          <ul className={s.activities}>
            {school.activities.map((a, i) => (
              <li key={a.title} className={s.activity} data-reveal style={{ '--i': i }}>
                <Picture name={a.image} sizes="(min-width: 900px) 33vw, 100vw" />
                <div className={`${s.glass} ${s.glassOnPhoto} ${s.activityText}`}>
                  <p className={s.label}>{a.time}</p>
                  <h3 className={s.h3}>{a.title}</h3>
                  <p className={s.body}>{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="berita" className={s.section} aria-labelledby="berita-07">
        <div className={`${s.wrap} ${s.newsLayout}`}>
          <div>
            <h2 id="berita-07" className={s.h2}>Berita sekolah</h2>
            <ul className={s.news}>
              {school.news.map((n, i) => (
                <li key={i}>
                  <article>
                    <p className={s.label}>{n.date}</p>
                    <h3 className={s.h3}>{n.title}</h3>
                    <p className={s.body}>{n.summary}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
          <aside className={`${s.glass} ${s.notice}`} aria-labelledby="pengumuman-07">
            <h3 id="pengumuman-07" className={s.h3}>Pengumuman</h3>
            <ul>
              {school.announcements.map((a, i) => (
                <li key={i}><span className={s.label}>{a.date}</span><p>{a.text}</p></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
