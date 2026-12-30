import { lazy, Suspense, useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import PreviewBar from '../components/PreviewBar.jsx';
import { designs } from '../data/designs.js';

const pages = Object.fromEntries(designs.map((d) => [d.slug, lazy(d.load)]));

/* Bila halaman dibuka dengan #bagian, gulir ke sana setelah desain selesai dimuat. */
function ScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash]);
  return null;
}

export default function DesignPage() {
  const { slug } = useParams();
  const index = designs.findIndex((d) => d.slug === slug);
  if (index < 0) return <Navigate to="/" replace />;
  const Design = pages[slug];
  const count = designs.length;
  return (
    <>
      <PreviewBar
        design={designs[index]}
        prev={designs[(index + count - 1) % count]}
        next={designs[(index + 1) % count]}
      />
      <Suspense fallback={<div className="design-loading" role="status">Memuat desain…</div>}>
        <Design key={slug} />
        <ScrollToHash />
      </Suspense>
    </>
  );
}
