import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import useScrollState from '../../hooks/useScrollState.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const pad = (i) => String(i + 1).padStart(2, '0');

export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const { scrolled } = useScrollState();
  const index = sections.findIndex((x) => x.id === active);

  return (
    <header className={`${s.header} ${scrolled ? s.headerScrolled : ''}`}>
      <div className={s.headerBar}>
        <a className={s.brand} href="#beranda">
          <Logo size={40} />
          <span className={s.brandName}>{school.name}</span>
        </a>
        {/* Penanda menu aktif: nama bagian yang sedang dibaca, seperti kepala halaman majalah */}
        <p className={s.running}>
          {index >= 0 ? <><span>{pad(index)}</span>{sections[index].label}</> : school.tagline}
        </p>
        <a className={`${s.headerCta} ${s.textLink}`} href="#ppdb">Informasi PPDB</a>
        <button
          ref={menu.buttonRef}
          type="button"
          data-menu-toggle
          className={s.indexBtn}
          aria-expanded={menu.open}
          aria-controls="indeks-01"
          onClick={menu.toggle}
        >
          <span className={s.indexBtnIcon} aria-hidden="true" />
          {menu.open ? 'Tutup' : 'Indeks'}
        </button>
      </div>

      <nav id="indeks-01" className={`${s.index} ${menu.open ? s.indexOpen : ''}`} aria-label="Indeks halaman">
        <div className={s.indexInner}>
          <ol className={s.indexList}>
            {sections.map((x, i) => (
              <li key={x.id} style={{ '--i': i }}>
                <a href={`#${x.id}`} onClick={menu.close} aria-current={active === x.id ? 'true' : undefined}>
                  <span className={s.indexNum}>{pad(i)}</span>{x.label}
                </a>
              </li>
            ))}
          </ol>
          <div className={s.indexAside}>
            <p className={s.indexName}>{school.name}</p>
            <p>{school.tagline}</p>
            <p>{school.contact.phone}<br />{school.contact.email}</p>
            <a className={s.btnPrimary} href="#ppdb" onClick={menu.close}>Informasi PPDB</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
