import { useState } from 'react';
import { Plus } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');

/* Akordeon: satu keunggulan terbuka pada satu waktu. */
function Strengths() {
  const [open, setOpen] = useState(0);
  return (
    <ol className={s.accordion}>
      {school.strengths.map((x, i) => {
        const isOpen = open === i;
        return (
          <li key={x.title} className={`${s.accItem} ${isOpen ? s.accOpen : ''}`}>
            <h3 className={s.accHeading}>
              <button
                type="button"
                id={`unggul-btn-${i}`}
                className={s.accBtn}
                aria-expanded={isOpen}
                aria-controls={`unggul-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className={s.accNum}>{pad(i)}</span>
                <span className={s.accTitle}>{x.title}</span>
                <Plus className={s.accIcon} size={28} aria-hidden="true" />
              </button>
            </h3>
            <div id={`unggul-panel-${i}`} role="region" aria-labelledby={`unggul-btn-${i}`} className={s.accPanel}>
              <div><p>{x.text}</p></div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Academics() {
  const { featured, curriculum } = school;
  return (
    <>
      <section id="keunggulan" className={`${s.section} ${s.ink} ${s.slant}`} aria-labelledby="unggul-03">
        <div className={`${s.wrap} ${s.unggulGrid}`}>
          <div>
            <h2 id="unggul-03" className={s.display}>Keunggulan</h2>
            <p className={s.sectionLead}>Empat hal yang menjadi dasar cara belajar di {school.name}.</p>
            <Strengths />
          </div>
          <aside className={s.featuredCard} aria-labelledby="unggulan-03" data-reveal>
            <p className={s.smallHead}>{featured.label}</p>
            <h3 id="unggulan-03" className={s.featuredTitle}>{featured.title}</h3>
            <p>{featured.text}</p>
            <dl className={s.featuredFacts}>
              {featured.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </aside>
        </div>
      </section>

      <section id="program" className={s.section} aria-labelledby="program-03">
        <div className={s.wrap}>
          <div className={s.programHead}>
            <h2 id="program-03" className={s.display}>Program pendidikan</h2>
            <p>
              Kurikulum <strong>{curriculum.name}</strong>. {curriculum.note} {curriculum.classes}
            </p>
          </div>
          <ul className={s.bento}>
            {school.programs.map((p, i) => (
              <li key={p.id} className={`${s.tile} ${s[`tile${i}`]}`} data-reveal style={{ '--i': i }}>
                <span className={s.tileNum} aria-hidden="true">{pad(i)}</span>
                <h3 className={s.tileTitle}>{p.title}</h3>
                <p>{p.summary}</p>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="fasilitas" className={`${s.section} ${s.ruled}`} aria-labelledby="fasilitas-03">
        <div className={`${s.wrap} ${s.facilitySplit}`}>
          <div className={s.facilitySticky}>
            <figure className={s.facilityImage}>
              <Picture name="KelasKosong" sizes="(min-width: 1024px) 45vw, 100vw" position="50% 60%" />
            </figure>
          </div>
          <div>
            <h2 id="fasilitas-03" className={s.display}>Fasilitas</h2>
            <ol className={s.facilityList}>
              {school.facilities.map((f, i) => (
                <li key={i} data-reveal>
                  <span className={s.facNum} aria-hidden="true">{pad(i)}</span>
                  <div>
                    <h3 className={s.facName}>{f.name}</h3>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
