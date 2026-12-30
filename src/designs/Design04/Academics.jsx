import { BookOpen, HeartHandshake, Palette, Users } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const icons = [BookOpen, HeartHandshake, Palette, Users];

export default function Academics() {
  const { featured, curriculum } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} aria-labelledby="unggul-04">
        <div className={`${s.wrap} ${s.unggulGrid}`}>
          <div>
            <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Keunggulan</p>
            <h2 id="unggul-04" className={s.h2}>Yang kami jaga setiap hari</h2>
            <ul className={s.strengths}>
              {school.strengths.map((x, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li key={x.title} data-reveal>
                    <span className={s.iconBubble} aria-hidden="true"><Icon size={22} /></span>
                    <div><h3 className={s.h3}>{x.title}</h3><p className={s.body}>{x.text}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <aside className={s.featured} aria-labelledby="unggulan-04" data-reveal>
            <p className={s.featuredLabel}>{featured.label}</p>
            <h3 id="unggulan-04" className={s.featuredTitle}>{featured.title}</h3>
            <p>{featured.text}</p>
            <dl className={s.featuredFacts}>
              {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </aside>
        </div>
      </section>

      <section id="program" className={`${s.section} ${s.sand}`} aria-labelledby="program-04">
        <div className={`${s.wrap} ${s.programGrid}`}>
          <div className={s.programIntro}>
            <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Program pendidikan</p>
            <h2 id="program-04" className={s.h2}>Cara anak belajar di sini</h2>
            <div className={s.curriculum}>
              <p className={s.curriculumName}>Kurikulum {curriculum.name}</p>
              <p className={s.body}>{curriculum.note}</p>
              <p className={s.body}>{curriculum.classes}</p>
            </div>
          </div>
          <ul className={s.programs}>
            {school.programs.map((p) => (
              <li key={p.id} data-reveal>
                <h3 className={s.h3}>{p.title}</h3>
                <p className={s.body}>{p.summary}</p>
                <ul className={s.chips}>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="fasilitas" className={s.section} aria-labelledby="fasilitas-04">
        <div className={`${s.wrap} ${s.facilityGrid}`}>
          <figure className={s.facilityImage} data-reveal>
            <Picture name="KelasKosong" sizes="(min-width: 1024px) 50vw, 100vw" position="50% 55%" />
          </figure>
          <div>
            <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Fasilitas</p>
            <h2 id="fasilitas-04" className={s.h2}>Ruang yang membuat anak betah</h2>
            <dl className={s.facilityList}>
              {school.facilities.map((f, i) => <div key={i}><dt>{f.name}</dt><dd>{f.text}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
