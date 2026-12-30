import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import useScrollState from '../../hooks/useScrollState.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const desktopLinks = sections.filter((x) => !['visi-misi', 'keunggulan', 'ppdb'].includes(x.id));

/* Header bersembunyi saat menggulir ke bawah dan kembali saat menggulir ke atas. Menu ponsel muncul dari bawah layar. */
export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const { hidden, scrolled } = useScrollState();
  const hide = hidden && !menu.open;
  const current = (id) => (active === id ? 'true' : undefined);

  return (
    <>
      <header className={`${s.header} ${hide ? s.headerHidden : ''} ${scrolled ? s.headerScrolled : ''}`}>
        <div className={`${s.wrap} ${s.headerBar}`}>
          <a className={s.brand} href="#beranda">
            <Logo size={40} />
            <span className={s.brandName}>{school.name}</span>
          </a>
          <nav className={s.nav} aria-label="Menu utama">
            <ul>
              {desktopLinks.map((x) => (
                <li key={x.id}><a className={s.navLink} href={`#${x.id}`} aria-current={current(x.id)}>{x.label}</a></li>
              ))}
            </ul>
          </nav>
          <a className={`${s.btnPop} ${s.headerCta}`} href="#ppdb">Informasi PPDB</a>
          <button
            ref={menu.buttonRef}
            type="button"
            data-menu-toggle
            className={s.menuBtn}
            aria-expanded={menu.open}
            aria-controls="sheet-03"
            onClick={menu.toggle}
          >
            <span className={s.menuIcon} aria-hidden="true" />{menu.open ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </header>

      <div className={`${s.sheetBackdrop} ${menu.open ? s.sheetBackdropOn : ''}`} onClick={menu.close} aria-hidden="true" />
      <nav id="sheet-03" className={`${s.sheet} ${menu.open ? s.sheetOpen : ''}`} aria-label="Menu utama ponsel">
        <span className={s.sheetHandle} aria-hidden="true" />
        <ul className={s.sheetList}>
          {sections.map((x, i) => (
            <li key={x.id} style={{ '--i': i }}>
              <a href={`#${x.id}`} onClick={menu.close} aria-current={current(x.id)}>{x.label}</a>
            </li>
          ))}
        </ul>
        <div className={s.sheetFoot}>
          <a className={s.btnPop} href="#ppdb" onClick={menu.close}>Informasi PPDB</a>
          <button type="button" className={s.btnLineLight} onClick={menu.close}>Tutup menu</button>
        </div>
      </nav>
    </>
  );
}
