import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import s from './styles.module.css';

/* Tab yang bisa dipakai dengan papan ketik: panah kiri/kanan, Home, dan End. */
export default function ProgramTabs({ programs }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef([]);
  const last = programs.length - 1;

  const onKeyDown = (e, i) => {
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={s.tabs}>
      <div role="tablist" aria-label="Jenis program" className={s.tablist}>
        {programs.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={current === i}
            aria-controls={`panel-${p.id}`}
            tabIndex={current === i ? 0 : -1}
            className={s.tab}
            onClick={() => setCurrent(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className={s.tabNum}>{String(i + 1).padStart(2, '0')}</span>{p.title}
          </button>
        ))}
      </div>
      {programs.map((p, i) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`panel-${p.id}`}
          aria-labelledby={`tab-${p.id}`}
          hidden={current !== i}
          tabIndex={0}
          className={s.tabPanel}
        >
          <div>
            <h3 className={s.panelTitle}>{p.title}</h3>
            <p className={s.body}>{p.summary}</p>
          </div>
          <ul className={s.panelList}>
            {p.items.map((it) => <li key={it}><Check size={18} aria-hidden="true" />{it}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
