import Logo from '../../components/Logo.jsx';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

export default function Footer({ inert }) {
  const { contact } = school;
  return (
    <footer className={s.footer} inert={inert}>
      <section id="kontak" className={`${s.wrap} ${s.grid} ${s.kontak}`} aria-labelledby="kontak-01">
        <p className={s.kicker}><span>10</span>Kontak</p>
        <div className={s.headSpan}>
          <h2 id="kontak-01" className={s.h2}>Kontak dan lokasi</h2>
          <address className={s.address}>{contact.address}</address>
          {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
          <dl className={s.kontakList}>
            <div><dt>Telepon</dt><dd>{contact.phone}</dd></div>
            <div><dt>WhatsApp PPDB</dt><dd>{contact.whatsapp}</dd></div>
            <div><dt>Email</dt><dd>{contact.email}</dd></div>
            <div><dt>Jam layanan</dt><dd>{contact.hours}</dd></div>
            <div><dt>Media sosial</dt><dd>{contact.social.join(' · ')}</dd></div>
          </dl>
        </div>
      </section>

      <div className={`${s.wrap} ${s.footerMain}`}>
        <div className={s.footerBrand}>
          <Logo size={48} />
          <div>
            <p className={s.brandName}>{school.name}</p>
            <p className={s.footerMotto}>{school.motto}</p>
          </div>
        </div>
        <nav className={s.footerNav} aria-label="Navigasi tambahan">
          <ul>
            {sections.map((x) => <li key={x.id}><a className={s.textLink} href={`#${x.id}`}>{x.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <p className={`${s.wrap} ${s.footerName}`} aria-hidden="true">{school.name}</p>
      <div className={`${s.wrap} ${s.legal}`}>
        <p>© {new Date().getFullYear()} {school.name}</p>
        <p>{school.note}</p>
      </div>
    </footer>
  );
}
