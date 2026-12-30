import { Menu, X } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const shortlist = ['profil', 'program', 'fasilitas', 'kegiatan', 'kontak'].map((id) => sections.find((x) => x.id === id));

/* Bilah kaca yang melayang di atas halaman. Di bawah 1100px tautan pindah ke lembar kaca yang turun dari bilah. */
export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const current = (id) => (active === id ? 'true' : undefined);

  return (
    <header className={s.header}>
      <div className={`${s.scrim} ${menu.open ? s.scrimOn : ''}`} onClick={menu.close} aria-hidden="true" />
      <div className={s.headerWrap}>
        <div className={s.bar}>
          <a className={s.brand} href="#beranda">
            <Logo size={36} />
            <span className={s.brandText}>
              <span className={s.brandName}>{school.name}</span>
              <span className={s.brandSub}>{school.tagline}</span>
            </span>
          </a>
          <nav className={s.nav} aria-label="Menu utama">
            <ul>
              {shortlist.map((x) => (
                <li key={x.id}><a href={`#${x.id}`} aria-current={current(x.id)}>{x.label}</a></li>
              ))}
            </ul>
          </nav>
          <a className={`${s.btnPrimary} ${s.headerCta}`} href="#ppdb">Informasi PPDB</a>
          <button
            ref={menu.buttonRef}
            type="button"
            data-menu-toggle
            className={s.menuBtn}
            aria-expanded={menu.open}
            aria-controls="menu-07"
            onClick={menu.toggle}
          >
            {menu.open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            {menu.open ? 'Tutup' : 'Menu'}
          </button>
        </div>

        <nav id="menu-07" className={`${s.sheet} ${menu.open ? s.sheetOpen : ''}`} aria-label="Menu utama ponsel">
          <ul className={s.sheetList}>
            {sections.map((x) => (
              <li key={x.id}>
                <a href={`#${x.id}`} onClick={menu.close} aria-current={current(x.id)}>{x.label}</a>
              </li>
            ))}
          </ul>
          <a className={`${s.btnPrimary} ${s.sheetCta}`} href="#ppdb" onClick={menu.close}>Informasi PPDB</a>
        </nav>
      </div>
    </header>
  );
}
