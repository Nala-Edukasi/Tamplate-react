import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import useScrollState from '../../hooks/useScrollState.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const byId = Object.fromEntries(sections.map((x) => [x.id, x]));
const left = ['profil', 'kegiatan', 'program'].map((id) => byId[id]);
const right = ['fasilitas', 'berita', 'kontak'].map((id) => byId[id]);

/* Logo di tengah, menu terbelah kiri dan kanan. Di layar kecil menu turun dari bawah header. */
export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const { scrolled } = useScrollState();
  const link = (x) => (
    <li key={x.id}>
      <a className={s.navLink} href={`#${x.id}`} aria-current={active === x.id ? 'true' : undefined}>{x.label}</a>
    </li>
  );

  return (
    <header className={`${s.header} ${scrolled || menu.open ? s.headerSolid : ''}`}>
      <div className={`${s.wrap} ${s.headerBar}`}>
        <nav className={s.navLeft} aria-label="Menu utama bagian pertama"><ul>{left.map(link)}</ul></nav>
        <a className={s.brand} href="#beranda">
          <Logo size={42} />
          <span className={s.brandText}>
            <span className={s.brandName}>{school.name}</span>
            <span className={s.brandSub}>{school.tagline}</span>
          </span>
        </a>
        <div className={s.navRight}>
          <nav aria-label="Menu utama bagian kedua"><ul>{right.map(link)}</ul></nav>
          <a className={`${s.btnClay} ${s.headerCta}`} href="#ppdb">Informasi PPDB</a>
        </div>
        <button
          ref={menu.buttonRef}
          type="button"
          data-menu-toggle
          className={s.menuBtn}
          aria-expanded={menu.open}
          aria-controls="panel-04"
          onClick={menu.toggle}
        >
          {menu.open ? 'Tutup' : 'Menu'}
          <span className={s.menuDots} aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>

      <div className={`${s.panelBackdrop} ${menu.open ? s.panelBackdropOn : ''}`} onClick={menu.close} aria-hidden="true" />
      <nav id="panel-04" className={`${s.panel} ${menu.open ? s.panelOpen : ''}`} aria-label="Menu utama ponsel">
        <div className={s.wrap}>
          <ul className={s.panelList}>
            {sections.map((x) => (
              <li key={x.id}>
                <a href={`#${x.id}`} onClick={menu.close} aria-current={active === x.id ? 'true' : undefined}>{x.label}</a>
              </li>
            ))}
          </ul>
          <a className={`${s.btnClay} ${s.panelCta}`} href="#ppdb" onClick={menu.close}>Informasi PPDB</a>
        </div>
      </nav>
    </header>
  );
}
