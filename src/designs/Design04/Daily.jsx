import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

/* Kegiatan siswa sebagai satu hari di sekolah: pagi, siang, sore. Jam diisi sekolah. */
export default function Daily() {
  return (
    <section id="kegiatan" className={s.section} aria-labelledby="kegiatan-04">
      <div className={`${s.wrap} ${s.dailyGrid}`}>
        <div className={s.dailyHead}>
          <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Kegiatan siswa</p>
          <h2 id="kegiatan-04" className={s.h2}>Sehari di {school.name}</h2>
          <p className={s.body}>Gambaran satu hari belajar, dari diskusi pagi sampai koordinasi guru di sore hari.</p>
        </div>
        <ol className={s.timeline}>
          {school.activities.map((a) => (
            <li key={a.title} data-reveal>
              <p className={s.timePill}>{a.time}</p>
              <div className={s.timeCard}>
                <figure><Picture name={a.image} sizes="(min-width: 1024px) 300px, 100vw" /></figure>
                <div>
                  <h3 className={s.h3}>{a.title}</h3>
                  <p className={s.body}>{a.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
