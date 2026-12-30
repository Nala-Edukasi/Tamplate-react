import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const desktopLinks = sections.filter((x) => ['profil', 'keunggulan', 'program', 'fasilitas', 'prestasi', 'berita', 'kontak'].includes(x.id));
const pad = (i) => String(i + 1).padStart(2, '0');

/* Bilah hitam penuh. Tautan aktif menjadi blok biru; menu ponsel menutup seluruh layar. */
export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const current = (id) => (active === id ? 'true' : undefined);

  return (
    <header className={`${s.header} ${menu.open ? s.headerOpen : ''}`}>
      <div className={s.headerBar}>
        <a className={s.brand} href="#beranda">
          <span className={s.logoTile}><Logo size={40} /></span>
          <span className={s.brandName}>{school.name}</span>
        </a>
        <nav className={s.nav} aria-label="Menu utama">
          <ul>
            {desktopLinks.map((x) => (
              <li key={x.id}><a className={s.navLink} href={`#${x.id}`} aria-current={current(x.id)}>{x.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className={s.headerCta} href="#ppdb">PPDB {school.ppdbYear}</a>
        <button
          ref={menu.buttonRef}
          type="button"
          data-menu-toggle
          className={s.menuBtn}
          aria-expanded={menu.open}
          aria-controls="layar-05"
          onClick={menu.toggle}
        >
          <span className={s.menuLines} aria-hidden="true"><i /><i /></span>
          {menu.open ? 'Tutup' : 'Menu'}
        </button>
      </div>

      <nav id="layar-05" className={`${s.overlay} ${menu.open ? s.overlayOpen : ''}`} aria-label="Menu utama ponsel">
        <ol className={s.overlayList}>
          {sections.map((x, i) => (
            <li key={x.id} style={{ '--i': i }}>
              <a href={`#${x.id}`} onClick={menu.close} aria-current={current(x.id)}>
                <span className={s.overlayNum} aria-hidden="true">{pad(i)}</span>{x.label}
              </a>
            </li>
          ))}
        </ol>
        <div className={s.overlayFoot}>
          <p>{school.contact.phone}</p>
          <p>{school.contact.email}</p>
        </div>
      </nav>
    </header>
  );
}
