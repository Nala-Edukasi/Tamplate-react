import { useRef } from 'react';
import SkipLink from '../../components/SkipLink.jsx';
import useReveal from '../../hooks/useReveal.js';
import useMenu from '../../hooks/useMenu.js';
import useDocumentMeta from '../../hooks/useDocumentMeta.js';
import { pageDescription, pageTitle } from '../../data/school.js';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import About from './About.jsx';
import Academics from './Academics.jsx';
import Highlights from './Highlights.jsx';
import Admission from './Admission.jsx';
import Footer from './Footer.jsx';
import s from './styles.module.css';

/* Desain 07 · Soft Glass: pagi yang terang, panel kaca buram di atas foto sekolah dan cahaya aurora.
   Komponen React Bits (SoftAurora, SpotlightCard, ShinyText) ada di ./bits beserta lisensinya. */
export default function Design07() {
  const root = useRef(null);
  const menu = useMenu('(min-width: 1100px)');
  useReveal(root);
  useDocumentMeta(pageTitle('07 Soft Glass'), pageDescription);

  return (
    <div ref={root} className={s.root}>
      <div className={s.field} aria-hidden="true" />
      <SkipLink />
      <Header menu={menu} />
      <main id="konten" inert={menu.open}>
        <Hero />
        <About />
        <Academics />
        <Highlights />
        <Admission />
      </main>
      <Footer inert={menu.open} />
    </div>
  );
}
