import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import { SpreadWord } from './Type.jsx';
import s from './styles.module.css';

export default function Highlights() {
  return (
    <>
      <section id="prestasi" className={s.section} data-tone="ivory" aria-labelledby="prestasi-06">
        <div className={s.wrap}>
          <SpreadWord word="Prestasi" />
          <div className={s.headRow}>
            <h2 id="prestasi-06" className={s.h2}>Prestasi <em>tercatat</em></h2>
            <p className={s.body}>{school.achievementsNote}</p>
          </div>
          <ol className={s.awards}>
            {school.achievements.map((a, i) => (
              <li key={i} className={s.award} data-reveal="line" style={{ '--i': i }}>
                <span className={s.awardYear}>{a.year}</span>
                <h3 className={s.awardTitle}>{a.title}</h3>
                <dl className={s.awardMeta}>
                  <div><dt>Tingkat</dt><dd>{a.level}</dd></div>
                  <div><dt>Peraih</dt><dd>{a.by}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="kegiatan" className={s.section} data-tone="sand" aria-labelledby="kegiatan-06">
        <div className={s.wrap}>
          <div className={s.headRow}>
            <h2 id="kegiatan-06" className={s.h2}>Kegiatan <em>siswa</em></h2>
            <p className={s.body}>Sepotong hari di sekolah, dari kelas pagi sampai rapat sore.</p>
          </div>
          <ul className={s.activities}>
            {school.activities.map((a, i) => (
              <li key={a.title} className={s.cell}>
                <figure className={s.parallax} data-scrub>
                  <Picture name={a.image} sizes="(min-width: 1024px) 30vw, 100vw" />
                </figure>
                <p className={s.label}>{a.time}</p>
                <h3 className={s.activityTitle}>{a.title}</h3>
                <p className={s.body}>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="berita" className={s.section} data-tone="ivory" aria-labelledby="berita-06">
        <div className={s.wrap}>
          <h2 id="berita-06" className={s.h2}>Berita &amp; <em>pengumuman</em></h2>
          {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
          <div className={s.news}>
            {school.news.map((n, i) => (
              <article key={i} className={s.cell} data-reveal="line" style={{ '--i': i }}>
                <p className={s.label}>{n.date}</p>
                <h3 className={s.newsTitle}>{n.title}</h3>
                <p className={s.body}>{n.summary}</p>
              </article>
            ))}
          </div>
          <div className={s.notices}>
            <h3 className={s.label}>Pengumuman</h3>
            <ul>
              {school.announcements.map((a, i) => (
                <li key={i} data-reveal="line" style={{ '--i': i }}><span>{a.date}</span><p>{a.text}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
