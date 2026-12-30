import Logo from '../../components/Logo.jsx';
import { school } from '../../data/school.js';
import { groups } from './nav.js';
import s from './styles.module.css';

export default function Footer({ inert }) {
  const { contact } = school;
  return (
    <footer inert={inert}>
      <section id="kontak" className={`${s.section} ${s.tinted}`} aria-labelledby="kontak-02">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Kontak</p>
              <h2 id="kontak-02" className={s.h2}>Kontak sekolah</h2>
            </div>
            <p className={s.body}>Pertanyaan umum dilayani tata usaha. Pertanyaan pendaftaran dijawab panitia PPDB.</p>
          </div>
          {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
          <div className={s.contactGrid}>
            <div><h3 className={s.contactLabel}>Alamat</h3><address>{contact.address}</address></div>
            <div>
              <h3 className={s.contactLabel}>Telepon</h3><p>{contact.phone}</p>
              <h3 className={s.contactLabel}>WhatsApp PPDB</h3><p>{contact.whatsapp}</p>
            </div>
            <div>
              <h3 className={s.contactLabel}>Email</h3><p>{contact.email}</p>
              <h3 className={s.contactLabel}>Jam layanan</h3><p>{contact.hours}</p>
            </div>
            <div>
              <h3 className={s.contactLabel}>Media sosial</h3>
              <ul>{contact.social.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <div className={s.footer}>
        <div className={`${s.wrap} ${s.footerGrid}`}>
          <div className={s.footerBrand}>
            <span className={s.logoTile}><Logo size={44} /></span>
            <p className={s.footerName}>{school.name}</p>
            <p>{school.tagline}</p>
            <p>{contact.address}</p>
          </div>
          {groups.map((g) => (
            <nav key={g.label} className={s.footerCol} aria-label={g.label}>
              <h3>{g.label}</h3>
              <ul>{g.items.map((it) => <li key={it.id}><a href={`#${it.id}`}>{it.label}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className={`${s.wrap} ${s.footerLegal}`}>
          <p>© {new Date().getFullYear()} {school.name}. Seluruh data sekolah pada halaman ini masih berupa isian.</p>
          <p>{school.note}</p>
        </div>
      </div>
    </footer>
  );
}
