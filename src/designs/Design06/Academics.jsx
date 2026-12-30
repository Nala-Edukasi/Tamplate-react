import { useState } from 'react';
import { Plus } from 'lucide-react';
import Picture from '../../components/Picture.jsx';
import { school } from '../../data/school.js';
import { SpreadWord } from './Type.jsx';
import s from './styles.module.css';

const pad = (i) => String(i + 1).padStart(2, '0');
const programPhoto = ['KelasKosong', 'AnakAnakaBelajar', 'AnakAnakBelajar', 'PemandanganSekolah'];
const facilityPhoto = ['KelasKosong', 'AnakAnakaBelajar', 'AnakAnakBelajar', 'PemandanganSekolah'];

function ProgramCard({ program, index }) {
  const [open, setOpen] = useState(false);
  const panelId = `rincian-${program.id}`;
  return (
    <li className={s.programCard} data-reveal style={{ '--i': index }}>
      <figure className={s.programImage}>
        <Picture name={programPhoto[index % programPhoto.length]} alt="" sizes="(min-width: 1200px) 25vw, (min-width: 700px) 50vw, 100vw" />
        <span className={s.programNum} aria-hidden="true">{pad(index)}</span>
      </figure>
      <div className={s.programHead}>
        <h3 className={s.programTitle}>{program.title}</h3>
        <button
          type="button"
          className={s.plus}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Rincian ${program.title}`}
          onClick={() => setOpen((o) => !o)}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
      <p className={s.body}>{program.summary}</p>
      <div id={panelId} className={`${s.programMore} ${open ? s.programMoreOpen : ''}`} inert={!open}>
        <ul>{program.items.map((it) => <li key={it}>{it}</li>)}</ul>
      </div>
    </li>
  );
}

export default function Academics() {
  const { featured, curriculum, stats } = school;
  return (
    <>
      <section id="keunggulan" className={s.section} data-tone="stone" aria-labelledby="unggul-06">
        <div className={s.wrap}>
          <SpreadWord word="Unggul" />
          <h2 id="unggul-06" className={`${s.kicker} ${s.center}`}>Keunggulan sekolah</h2>
          <ol className={s.rows}>
            {school.strengths.map((x, i) => (
              <li key={x.title} className={s.row} data-reveal="line" style={{ '--i': i }}>
                <span className={s.num} aria-hidden="true">{pad(i)}</span>
                <h3 className={s.rowTitle}>{x.title}</h3>
                <p className={s.body}>{x.text}</p>
              </li>
            ))}
          </ol>

          <div className={s.featured}>
            <figure className={`${s.featuredImage} ${s.parallax}`} data-scrub>
              <Picture name="AnakAnakaBelajar" sizes="(min-width: 1024px) 60vw, 100vw" position="50% 45%" />
            </figure>
            <div className={s.featuredText}>
              <p className={s.label}>{featured.label}</p>
              <h3 className={s.featuredTitle}>{featured.title}</h3>
              <p className={s.body}>{featured.text}</p>
              <dl className={s.facts}>
                {featured.facts.map((f, i) => (
                  <div key={f.label} data-reveal="line" style={{ '--i': i }}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
          </div>

          <dl className={s.stats}>
            {stats.items.map((x, i) => (
              <div key={x.label} className={s.cell} data-reveal style={{ '--i': i }}>
                <dt>{x.label}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
          </dl>
          <p className={s.source}>{stats.source}</p>
        </div>
      </section>

      <section id="program" className={s.section} data-tone="ivory" aria-labelledby="program-06">
        <div className={s.wrap}>
          <div className={s.headRow}>
            <h2 id="program-06" className={s.h2}>Program <em>pendidikan</em></h2>
            <dl className={s.facts}>
              <div><dt>Kurikulum</dt><dd>{curriculum.name}</dd></div>
              <div><dt>Catatan</dt><dd>{curriculum.note}</dd></div>
              <div><dt>Kelas</dt><dd>{curriculum.classes}</dd></div>
            </dl>
          </div>
          <ul className={s.programGrid}>
            {school.programs.map((p, i) => <ProgramCard key={p.id} program={p} index={i} />)}
          </ul>
        </div>
      </section>

      <section id="fasilitas" className={s.hscroll} data-tone="dark" data-scrub="pin" aria-labelledby="fasilitas-06">
        <div className={s.hStage}>
          <ul className={s.hTrack}>
            <li className={s.hIntro}>
              <h2 id="fasilitas-06" className={s.h2}>Fasilitas <em>sekolah</em></h2>
              <p className={s.body}>
                Ruang dan sarana yang dipakai murid setiap hari, dari kelas sampai lapangan.
              </p>
              <p className={s.hHint} aria-hidden="true">Gulir ke bawah, galeri bergerak ke samping</p>
            </li>
            {school.facilities.map((f, i) => (
              <li key={i} className={s.hPanel}>
                <figure className={s.hImage}>
                  <Picture name={facilityPhoto[i % facilityPhoto.length]} alt="" sizes="(min-width: 1024px) 40vw, 80vw" loading="eager" />
                </figure>
                <div className={s.hCaption}>
                  <span className={s.num} aria-hidden="true">{pad(i)}</span>
                  <div>
                    <h3 className={s.hTitle}>{f.name}</h3>
                    <p className={s.body}>{f.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className={s.hBar} aria-hidden="true"><span /></div>
        </div>
      </section>
    </>
  );
}
