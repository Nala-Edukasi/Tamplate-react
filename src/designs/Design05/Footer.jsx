import Logo from '../../components/Logo.jsx';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

export default function Footer({ inert }) {
  const { contact } = school;
  return (
    <footer className={`${s.ink} ${s.footer}`} inert={inert}>
      <section id="kontak" className={s.wrap} aria-labelledby="kontak-05">
        <h2 id="kontak-05" className={s.h2}>Kontak</h2>
        {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
        <dl className={s.contactGrid}>
          <div className={s.contactMain}><dt>Alamat</dt><dd><address>{contact.address}</address></dd></div>
          <div><dt>Telepon</dt><dd>{contact.phone}</dd></div>
          <div><dt>WhatsApp PPDB</dt><dd>{contact.whatsapp}</dd></div>
          <div><dt>Email</dt><dd>{contact.email}</dd></div>
          <div><dt>Jam layanan</dt><dd>{contact.hours}</dd></div>
          <div><dt>Media sosial</dt><dd>{contact.social.join(' / ')}</dd></div>
        </dl>
      </section>
      <div className={`${s.wrap} ${s.footerBar}`}>
        <a className={s.brand} href="#beranda">
          <span className={s.logoTile}><Logo size={40} /></span>
          <span className={s.brandName}>{school.name}</span>
        </a>
        <nav aria-label="Navigasi tambahan">
          <ul className={s.footerLinks}>
            {sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className={`${s.wrap} ${s.legal}`}>
        <p>© {new Date().getFullYear()} {school.name}</p>
        <p>{school.note}</p>
      </div>
    </footer>
  );
}
