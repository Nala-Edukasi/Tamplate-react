import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Highlights() {
  const [first, ...others] = school.activities;
  return (
    <>
      <section id="prestasi" className={s.section} aria-labelledby="prestasi-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Capaian</p>
              <h2 id="prestasi-02" className={s.h2}>Prestasi</h2>
            </div>
            <p className={s.body}>{school.achievementsNote}</p>
          </div>
          <table className={s.table}>
            <caption className="sr-only">Daftar prestasi murid dan sekolah</caption>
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

      <section id="kegiatan" className={`${s.section} ${s.tinted}`} aria-labelledby="kegiatan-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Kehidupan sekolah</p>
              <h2 id="kegiatan-02" className={s.h2}>Kegiatan siswa</h2>
            </div>
            <p className={s.body}>Kegiatan belajar dan koordinasi yang rutin berlangsung di sekolah.</p>
          </div>
          <div className={s.activityGrid}>
            <article className={s.activityMain} data-reveal>
              <figure><Picture name={first.image} sizes="(min-width: 1024px) 56vw, 100vw" position="65% 50%" /></figure>
              <h3 className={s.activityTitle}>{first.title}</h3>
              <p className={s.body}>{first.text}</p>
            </article>
            <div className={s.activitySide}>
              {others.map((a, i) => (
                <article key={a.title} className={s.activityRow} data-reveal style={{ '--i': i + 1 }}>
                  <figure><Picture name={a.image} sizes="(min-width: 1024px) 18vw, 40vw" /></figure>
                  <div>
                    <h3 className={s.activityTitle}>{a.title}</h3>
                    <p className={s.body}>{a.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="berita" className={s.section} aria-labelledby="berita-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Informasi</p>
              <h2 id="berita-02" className={s.h2}>Berita dan pengumuman</h2>
            </div>
          </div>
          {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
          <div className={s.newsGrid}>
            <div className={s.newsList}>
              {school.news.map((n, i) => (
                <article key={i} className={s.newsItem} data-reveal>
                  <p className={s.newsDate}>{n.date}</p>
                  <div>
                    <h3 className={i === 0 ? s.newsTitleLead : s.newsTitle}>{n.title}</h3>
                    <p className={s.body}>{n.summary}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className={s.notice} aria-labelledby="pengumuman-02">
              <h3 id="pengumuman-02" className={s.noticeHead}>Pengumuman resmi</h3>
              <ul>
                {school.announcements.map((a, i) => (
                  <li key={i}><span className={s.newsDate}>{a.date}</span>{a.text}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
