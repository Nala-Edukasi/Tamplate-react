import Logo from '../../components/Logo.jsx';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

export default function Footer({ inert }) {
  const { contact } = school;
  const name = school.name.toUpperCase();
  return (
    <footer className={s.footer} data-tone="dark" inert={inert}>
      <section id="kontak" className={s.wrap} aria-labelledby="kontak-06">
        <h2 id="kontak-06" className={s.h2}>Kontak <em>sekolah</em></h2>
        {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
        <dl className={s.contact}>
          <div className={s.cell}><dt>Alamat</dt><dd><address>{contact.address}</address></dd></div>
          <div className={s.cell}><dt>Telepon</dt><dd>{contact.phone}</dd></div>
          <div className={s.cell}><dt>WhatsApp PPDB</dt><dd>{contact.whatsapp}</dd></div>
          <div className={s.cell}><dt>Email</dt><dd>{contact.email}</dd></div>
          <div className={s.cell}><dt>Jam layanan</dt><dd>{contact.hours}</dd></div>
          <div className={s.cell}><dt>Media sosial</dt><dd>{contact.social.join(' / ')}</dd></div>
        </dl>
      </section>

      <p className={s.bigName} aria-hidden="true" data-scrub style={{ '--n': name.length }}>
        {[...name].map((ch, i) => <span key={i} style={{ '--i': i / name.length }}>{ch === ' ' ? '\u00A0' : ch}</span>)}
      </p>

      <div className={`${s.wrap} ${s.footerBar}`}>
        <a className={s.footerBrand} href="#beranda">
          <Logo size={36} />
          <span>{school.name}</span>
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
