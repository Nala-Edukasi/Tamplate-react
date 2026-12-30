import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PreviewBar({ design, prev, next }) {
  return (
    <div className="preview-bar" role="region" aria-label="Navigasi pratinjau desain">
      <Link to="/"><ArrowLeft size={16} aria-hidden="true" /><span>Semua desain</span></Link>
      <span className="preview-bar__name">Desain {design.number} · {design.name}</span>
      <nav className="preview-bar__nav" aria-label="Desain lain">
        <Link to={`/desain/${prev.slug}`} aria-label={`Sebelumnya: ${prev.name}`}>
          <ChevronLeft size={16} aria-hidden="true" /><span className="preview-bar__text">{prev.number} {prev.name}</span>
        </Link>
        <Link to={`/desain/${next.slug}`} aria-label={`Berikutnya: ${next.name}`}>
          <span className="preview-bar__text">{next.number} {next.name}</span><ChevronRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
