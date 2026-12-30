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
      <section id="kontak" className={`${s.wrap} ${s.contactGrid}`} aria-labelledby="kontak-04">
        <div>
          <p className={s.kicker}><span className={s.dot} aria-hidden="true" />Kontak</p>
          <h2 id="kontak-04" className={s.h2}>Mampir atau sapa kami</h2>
          <p className={s.contactLead}>Kunjungan sekolah bisa diatur lebih dulu lewat telepon atau WhatsApp.</p>
        </div>
        {/* Setelah data ada: nomor menjadi <a href="tel:...">, email menjadi <a href="mailto:...">. */}
        <dl className={s.contactList}>
          {rows.map(([Icon, label, value]) => (
            <div key={label}>
              <dt><Icon size={20} aria-hidden="true" />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className={`${s.wrap} ${s.footerBar}`}>
        <a className={s.brand} href="#beranda">
          <span className={s.logoTile}><Logo size={36} /></span>
          <span className={s.footerName}>{school.name}</span>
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
