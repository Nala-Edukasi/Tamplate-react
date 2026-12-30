import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Highlights() {
  return (
    <>
      <section id="prestasi" className={`${s.section} ${s.ink}`} aria-labelledby="prestasi-05">
        <div className={s.wrap}>
          <div className={s.headRow}>
            <h2 id="prestasi-05" className={s.h2}>Prestasi</h2>
            <p className={s.headNote}>{school.achievementsNote}</p>
          </div>
          <table className={s.board}>
            <caption className="sr-only">Daftar prestasi</caption>
            <thead>
              <tr><th scope="col">Tahun</th><th scope="col">Prestasi</th><th scope="col">Tingkat</th><th scope="col">Peraih</th></tr>
            </thead>
            <tbody>
              {school.achievements.map((a, i) => (
                <tr key={i}>
                  <td data-label="Tahun">{a.year}</td>
                  <td data-label="Prestasi">{a.title}</td>
                  <td data-label="Tingkat">{a.level}</td>
                  <td data-label="Peraih">{a.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="kegiatan" className={s.section} aria-labelledby="kegiatan-05">
        <div className={s.wrap}>
          <h2 id="kegiatan-05" className={s.h2}>Kegiatan siswa</h2>
          <ul className={s.activityGrid}>
            {school.activities.map((a, i) => (
              <li key={a.title} data-reveal style={{ '--i': i }}>
                <figure className={s.activityImage}>
                  <Picture name={a.image} sizes="(min-width: 1024px) 400px, 100vw" />
                </figure>
                <h3 className={s.activityTitle}>{a.title}</h3>
                <p className={s.body}>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="berita" className={`${s.section} ${s.steel}`} aria-labelledby="berita-05">
        <div className={s.wrap}>
          <h2 id="berita-05" className={s.h2}>Berita &amp; pengumuman</h2>
          {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
          <div className={s.newsGrid}>
            <div className={s.newsCols}>
              {school.news.map((n, i) => (
                <article key={i} data-reveal style={{ '--i': i }}>
                  <p className={s.date}>{n.date}</p>
                  <h3 className={s.newsTitle}>{n.title}</h3>
                  <p className={s.body}>{n.summary}</p>
                </article>
              ))}
            </div>
            <aside className={s.notice} aria-labelledby="pengumuman-05">
              <h3 id="pengumuman-05" className={s.label}>Pengumuman</h3>
              <ul>
                {school.announcements.map((a, i) => <li key={i}><span className={s.date}>{a.date}</span>{a.text}</li>)}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
