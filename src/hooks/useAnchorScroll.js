import { useEffect } from 'react';

/* Tautan #bagian menggulir halus saat diklik; fokus lewat Tab tetap melompat langsung. */
export default function useAnchorScroll() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(history.state, '', `#${id}`);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
