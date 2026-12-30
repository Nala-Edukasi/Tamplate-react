import { useState } from 'react';
import Logo from '../../components/Logo.jsx';
import Picture from '../../components/Picture.jsx';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import useScrollState from '../../hooks/useScrollState.js';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

const ids = ['beranda', ...sections.map((x) => x.id)];
const pad = (i) => String(i + 1).padStart(2, '0');
// foto pratinjau di menu layar penuh, satu per bagian
const photoFor = {
  profil: 'PemandanganSekolah', 'visi-misi': 'AnakAnakBelajar', keunggulan: 'AnakAnakaBelajar', program: 'KelasKosong',
  fasilitas: 'KelasKosong', prestasi: 'Meeting', kegiatan: 'AnakAnakBelajar', berita: 'Meeting', ppdb: 'AnakAnakaBelajar', kontak: 'PemandanganSekolah',
};
const photos = [...new Set(Object.values(photoFor))];

/* Header tipis di atas hero: tombol Menu kiri, nama sekolah di tengah, PPDB kanan.
   Menu membuka layar penuh berisi daftar serif besar; foto di kanan berganti mengikuti tautan yang disorot. */
export default function Header({ menu }) {
  const active = useScrollSpy(ids);
  // header tetap transparen selama hero ditempel, baru berlatar setelah foto memenuhi layar
  const { scrolled } = useScrollState(Math.round(window.innerHeight * .85));
  const [hovered, setHovered] = useState('profil');
  // foto menu baru dimuat setelah menu pertama kali dibuka
  const [seen, setSeen] = useState(false);
  if (menu.open && !seen) setSeen(true);
  const current = (id) => (active === id ? 'true' : undefined);

  return (
    <header className={`${s.header} ${scrolled ? s.headerSolid : ''} ${menu.open ? s.headerOpen : ''}`}>
      <div className={s.headerBar}>
        <div className={s.headerSide}>
          <button
            ref={menu.buttonRef}
            type="button"
            data-menu-toggle
            className={s.menuBtn}
            aria-expanded={menu.open}
            aria-controls="menu-06"
            onClick={menu.toggle}
          >
            <span className={s.menuLines} aria-hidden="true"><i /><i /></span>
            <span>{menu.open ? 'Tutup' : 'Menu'}</span>
          </button>
          <a className={s.headerLink} href="#program">Program</a>
        </div>
        <a className={s.brand} href="#beranda">
          <Logo size={34} className={s.brandLogo} />
          <span className={s.brandName}>{school.name}</span>
        </a>
        <div className={`${s.headerSide} ${s.headerEnd}`}>
          <a className={s.headerLink} href="#kontak">Kontak</a>
          <a className={s.headerCta} href="#ppdb">PPDB {school.ppdbYear}</a>
        </div>
      </div>

      <nav id="menu-06" className={`${s.overlay} ${menu.open ? s.overlayOpen : ''}`} aria-label="Menu utama">
        <div className={`${s.wrap} ${s.overlayGrid}`}>
          <ol className={s.overlayList}>
            {sections.map((x, i) => (
              <li key={x.id} style={{ '--i': i }}>
                <a
                  href={`#${x.id}`}
                  onClick={menu.close}
                  onMouseEnter={() => setHovered(x.id)}
                  onFocus={() => setHovered(x.id)}
                  aria-current={current(x.id)}
                >
                  <span className={s.overlayNum} aria-hidden="true">{pad(i)}</span>
                  <span className={s.overlayText}>{x.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className={s.overlayPhotos} aria-hidden="true">
            {seen && photos.map((name) => (
              <Picture
                key={name}
                name={name}
                alt=""
                sizes="33vw"
                className={photoFor[hovered] === name ? s.overlayPhotoOn : undefined}
              />
            ))}
          </div>
          <div className={s.overlayFoot}>
            <p><span>Telepon</span>{school.contact.phone}</p>
            <p><span>Email</span>{school.contact.email}</p>
            <p><span>Alamat</span>{school.contact.address}</p>
          </div>
        </div>
      </nav>
    </header>
  );
}
