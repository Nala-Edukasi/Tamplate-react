import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

export default function Highlights() {
  const [lead, ...rest] = school.news;
  return (
    <>
      <section id="prestasi" className={s.section} aria-labelledby="prestasi-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>06</span>Prestasi</p>
          <h2 id="prestasi-01" className={`${s.h2} ${s.headSpan}`}>Prestasi murid dan sekolah</h2>
          <p className={`${s.body} ${s.headNote}`}>{school.achievementsNote}</p>
        </div>
        <ol className={`${s.wrap} ${s.records}`}>
          {school.achievements.map((a, i) => (
            <li key={i} data-reveal>
              <span className={s.recordYear}>{a.year}</span>
              <h3 className={s.recordTitle}>{a.title}</h3>
              <p className={s.recordMeta}>{a.level} · {a.by}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="kegiatan" className={s.section} aria-labelledby="kegiatan-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>07</span>Kegiatan</p>
          <h2 id="kegiatan-01" className={`${s.h2} ${s.headSpan}`}>Sehari-hari di sekolah</h2>
          <p className={`${s.body} ${s.headNote}`}>Suasana belajar di kelas, kerja kelompok, dan koordinasi guru bersama orang tua.</p>
        </div>
        <ul className={`${s.wrap} ${s.essay}`}>
          {school.activities.map((a) => (
            <li key={a.title} className={s.essayItem}>
              <figure className={s.essayImage} data-reveal="wipe">
                <Picture name={a.image} sizes="(min-width: 1024px) 50vw, 100vw" />
              </figure>
              <h3 className={s.essayTitle}>{a.title}</h3>
              <p className={s.body}>{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="berita" className={s.section} aria-labelledby="berita-01">
        <div className={`${s.wrap} ${s.grid}`}>
          <p className={s.kicker}><span>08</span>Berita</p>
          <h2 id="berita-01" className={`${s.h2} ${s.headSpan}`}>Berita dan pengumuman</h2>
        </div>
        {/* Bila halaman detail berita sudah ada, bungkus judul berita dengan tautan ke halaman itu. */}
        <div className={`${s.wrap} ${s.paper}`}>
          <article className={s.paperLead} data-reveal>
            <p className={s.date}>{lead.date}</p>
            <h3 className={s.paperLeadTitle}>{lead.title}</h3>
            <p className={s.standfirstSmall}>{lead.summary}</p>
          </article>
          <div className={s.paperSecondary}>
            {rest.map((n, i) => (
              <article key={i} data-reveal style={{ '--i': i + 1 }}>
                <p className={s.date}>{n.date}</p>
                <h3 className={s.paperTitle}>{n.title}</h3>
                <p className={s.body}>{n.summary}</p>
              </article>
            ))}
          </div>
          <aside className={s.notices} aria-labelledby="pengumuman-01">
            <h3 id="pengumuman-01" className={s.label}>Pengumuman</h3>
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
