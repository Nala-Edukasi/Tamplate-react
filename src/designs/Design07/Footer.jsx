import { AtSign, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import { school, sections } from '../../data/school.js';
import s from './styles.module.css';

export default function Footer({ inert }) {
  const { contact } = school;
  const rows = [
    [MapPin, 'Alamat', <address key="a">{contact.address}</address>],
    [Phone, 'Telepon', contact.phone],
    [MessageCircle, 'WhatsApp PPDB', contact.whatsapp],
    [Mail, 'Email', contact.email],
    [Clock, 'Jam layanan', contact.hours],
    [AtSign, 'Media sosial', contact.social.join(' · ')],
  ];
  return (
    <footer className={s.footer} inert={inert}>
      <section id="kontak" className={s.wrap} aria-labelledby="kontak-07">
        <div className={`${s.glass} ${s.contact}`}>
          <div>
            <h2 id="kontak-07" className={s.h2}>Kontak sekolah</h2>
            <p className={s.body}>Kunjungan sekolah dan pertanyaan PPDB bisa diatur lewat telepon atau WhatsApp.</p>
          </div>
          {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
          <dl className={s.contactList}>
            {rows.map(([Icon, label, value]) => (
              <div key={label}>
                <dt><Icon size={18} aria-hidden="true" />{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className={`${s.wrap} ${s.footerBar}`}>
        <a className={s.brand} href="#beranda">
          <Logo size={36} />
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
