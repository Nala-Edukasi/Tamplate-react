import { useRef, useState } from 'react';
import SkipLink from '../../components/SkipLink.jsx';
import useReveal from '../../hooks/useReveal.js';
import useMenu from '../../hooks/useMenu.js';
import useDocumentMeta from '../../hooks/useDocumentMeta.js';
import { pageDescription, pageTitle } from '../../data/school.js';
import useScrub from './useScrub.js';
import Preloader from './Preloader.jsx';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import About from './About.jsx';
import Academics from './Academics.jsx';
import Highlights from './Highlights.jsx';
import Admission from './Admission.jsx';
import Footer from './Footer.jsx';
import PpdbCard from './PpdbCard.jsx';
import s from './styles.module.css';

/* Desain 06 · Cinematic Luxury: latar gelap dan gading, garis rambut, serif tipis, gerak yang mengikuti guliran.
   data-motion hanya dipasang bila pengguna tidak meminta gerak dikurangi; tanpa itu semua bagian tampil diam dan utuh. */
export default function Design06() {
  const root = useRef(null);
  const [motion] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(!motion);
  const menu = useMenu();
  useReveal(root);
  useScrub(root, motion);
  useDocumentMeta(pageTitle('06 Cinematic Luxury'), pageDescription);

  return (
    <div
      ref={root}
      className={s.root}
      data-tone="dark"
      data-motion={motion ? 'on' : undefined}
      data-ready={ready ? 'true' : undefined}
    >
      {motion && <Preloader onDone={() => setReady(true)} />}
      <SkipLink />
      <div className={s.lines} aria-hidden="true" />
      <Header menu={menu} />
      <main id="konten" inert={menu.open}>
        <Hero />
        <About />
        <Academics />
        <Highlights />
        <Admission />
        <PpdbCard />
      </main>
      <Footer inert={menu.open} />
    </div>
  );
}
