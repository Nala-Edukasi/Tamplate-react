import { photo } from '../lib/images.js';

/* Foto responsif dari aset lokal. alt="" untuk foto dekoratif yang sudah dijelaskan teks di sebelahnya. */
export default function Picture({ name, alt, sizes = '100vw', priority = false, loading, className, position }) {
  const p = photo(name);
  return (
    <img
      className={className}
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      // loading="eager" untuk foto yang tergeser ke samping (di luar layar) dan tidak akan terpicu lazy loading
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
