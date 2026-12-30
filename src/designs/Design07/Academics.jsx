import { BookOpen, HeartHandshake, Palette, Users } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import SpotlightCard from './bits/SpotlightCard.jsx';
import s from './styles.module.css';

const icons = [BookOpen, HeartHandshake, Palette, Users];
// Permukaan kaca untuk SpotlightCard: menimpa warna padat bawaan tema terang.
const glassCard = {
  '--spotlight-card-surface': 'rgb(255 255 255 / .5)',
  '--spotlight-card-border': 'rgb(255 255 255 / .8)',
  '--spotlight-card-shadow': '0 18px 40px -24px rgb(16 35 27 / .35)',
};

export default function Academics() {
  const { featured, curriculum, stats } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} aria-labelledby="unggul-07">
        <div className={s.wrap}>
          <h2 id="unggul-07" className={s.h2}>Keunggulan sekolah</h2>
          <ul className={s.strengths}>
            {school.strengths.map((x, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={x.title}>
                  <SpotlightCard
                    className={s.strength}
                    theme="light"
                    spotlightColor="#2F9E6E"
                    intensity={0.5}
                    spotlightSize={280}
                    style={glassCard}
                  >
                    <Icon className={s.strengthIcon} size={26} aria-hidden="true" />
                    <h3 className={s.h3}>{x.title}</h3>
                    <p className={s.body}>{x.text}</p>
                  </SpotlightCard>
                </li>
              );
            })}
          </ul>

          <div className={s.featuredRow}>
            <article className={`${s.glass} ${s.featured}`} aria-labelledby="unggulan-07" data-reveal>
              <p className={s.label}>{featured.label}</p>
              <h3 id="unggulan-07" className={s.featuredTitle}>{featured.title}</h3>
              <p className={s.body}>{featured.text}</p>
              <dl className={s.featuredFacts}>
                {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            </article>
            <div className={s.stats}>
              <dl>
                {stats.items.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}
              </dl>
              <p className={s.source}>{stats.source}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className={s.section} aria-labelledby="program-07">
        <div className={`${s.wrap} ${s.programLayout}`}>
          <div className={s.programIntro}>
            <h2 id="program-07" className={s.h2}>Program pendidikan</h2>
            <dl className={s.curriculum}>
              <div><dt>Kurikulum</dt><dd>{curriculum.name}</dd></div>
              <div><dt>Kelas</dt><dd>{curriculum.classes}</dd></div>
            </dl>
            <p className={s.body}>{curriculum.note}</p>
          </div>
          <div className={`${s.glass} ${s.programs}`} data-reveal>
            {school.programs.map((p) => (
              <div key={p.id} className={s.programRow}>
                <h3 className={s.h3}>{p.title}</h3>
                <p className={s.body}>{p.summary}</p>
                <ul className={s.chips}>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="fasilitas" className={s.section} aria-labelledby="fasilitas-07">
        <div className={s.wrap}>
          <h2 id="fasilitas-07" className={s.h2}>Fasilitas</h2>
          <div className={s.facilityStage}>
            <Picture name="KelasKosong" className={s.facilityPhoto} sizes="(min-width: 1240px) 1200px, 100vw" position="50% 55%" />
            <dl className={`${s.glass} ${s.facilityPanel}`}>
              {school.facilities.map((f, i) => <div key={i}><dt>{f.name}</dt><dd>{f.text}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
