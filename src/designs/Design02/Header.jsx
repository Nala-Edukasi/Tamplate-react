import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import { school, sections } from '../../data/school.js';
import { groups } from './nav.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];

export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  const [openGroup, setOpenGroup] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!openGroup) return undefined;
    const onDown = (e) => { if (!navRef.current?.contains(e.target)) setOpenGroup(null); };
    const onKey = (e) => { if (e.key === 'Escape') setOpenGroup(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openGroup]);

  const current = (id) => (active === id ? 'true' : undefined);

  return (
    <>
      <div className={s.utility}>
        <div className={`${s.wrap} ${s.utilityInner}`}>
          <a className={s.utilityLink} href="#ppdb">PPDB {school.ppdbYear}: jadwal dan persyaratan</a>
          <p className={s.utilityContact}>
            <span>{school.contact.phone}</span>
            <span>{school.contact.email}</span>
          </p>
        </div>
      </div>

      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerBar}`}>
          <a className={s.brand} href="#beranda">
            <Logo size={44} />
            <span>
              <span className={s.brandName}>{school.name}</span>
              <span className={s.brandSub}>{school.tagline}</span>
            </span>
          </a>

          <nav ref={navRef} className={s.nav} aria-label="Menu utama">
            <ul className={s.navList}>
              {groups.map((g) => {
                const open = openGroup === g.label;
                const isActive = g.items.some((it) => it.id === active);
                return (
                  <li key={g.label} className={s.navItem}>
                    <button
                      type="button"
                      className={`${s.navBtn} ${isActive ? s.navActive : ''}`}
                      aria-expanded={open}
                      aria-controls={`grup-${g.label}`}
                      onClick={() => setOpenGroup(open ? null : g.label)}
                    >
                      {g.label}<ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <div id={`grup-${g.label}`} className={`${s.dropdown} ${open ? s.dropdownOpen : ''}`}>
                      <ul>
                        {g.items.map((it) => (
                          <li key={it.id}>
                            <a href={`#${it.id}`} aria-current={current(it.id)} onClick={() => setOpenGroup(null)}>
                              <span className={s.ddLabel}>{it.label}</span>
                              <span className={s.ddDesc}>{it.desc}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
              <li className={s.navItem}>
                <a className={`${s.navBtn} ${active === 'kontak' ? s.navActive : ''}`} href="#kontak" aria-current={current('kontak')}>Kontak</a>
              </li>
            </ul>
          </nav>

          <a className={`${s.btnPrimary} ${s.headerCta}`} href="#ppdb">Informasi PPDB</a>
          <button
            ref={menu.buttonRef}
            type="button"
            data-menu-toggle
            className={s.menuBtn}
            aria-expanded={menu.open}
            aria-controls="laci-02"
            onClick={menu.toggle}
          >
            <Menu size={20} aria-hidden="true" />Menu
          </button>
        </div>
      </header>

      <div className={`${s.backdrop} ${menu.open ? s.backdropOn : ''}`} onClick={menu.close} aria-hidden="true" />
      <nav id="laci-02" className={`${s.drawer} ${menu.open ? s.drawerOpen : ''}`} aria-label="Menu utama ponsel">
        <div className={s.drawerHead}>
          <p>Menu</p>
          <button type="button" className={s.drawerClose} onClick={menu.close} aria-label="Tutup menu">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {groups.map((g) => (
          <div key={g.label} className={s.drawerGroup}>
            <p className={s.drawerLabel}>{g.label}</p>
            <ul>
              {g.items.map((it) => (
                <li key={it.id}><a href={`#${it.id}`} onClick={menu.close} aria-current={current(it.id)}>{it.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div className={s.drawerGroup}>
          <ul><li><a href="#kontak" onClick={menu.close} aria-current={current('kontak')}>Kontak</a></li></ul>
        </div>
        <a className={`${s.btnPrimary} ${s.drawerCta}`} href="#ppdb" onClick={menu.close}>Informasi PPDB</a>
      </nav>
    </>
  );
}
