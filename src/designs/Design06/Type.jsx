import s from './styles.module.css';

/* Kata raksasa berjarak lebar: hurufnya mulai berkumpul di tengah, lalu merenggang selebar layar saat digulir.
   Hanya hiasan; judul bagian yang sebenarnya tetap berupa h2 biasa. */
export function SpreadWord({ word }) {
  const letters = [...word.toUpperCase()];
  const mid = (letters.length - 1) / 2;
  return (
    <p className={s.spread} aria-hidden="true" data-scrub style={{ '--n': letters.length }}>
      {letters.map((ch, i) => <span key={i} style={{ '--d': i - mid }}>{ch}</span>)}
    </p>
  );
}

/* Kalimat yang kata per katanya berubah dari buram menjadi tajam mengikuti guliran. */
export function ScrubText({ text, as: Tag = 'p', className }) {
  const words = text.split(' ');
  return (
    <Tag className={`${s.scrubText} ${className ?? ''}`} data-scrub>
      {words.map((w, i) => (
        <span key={i} style={{ '--i': (i / words.length).toFixed(3) }}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </Tag>
  );
}
