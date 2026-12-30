import { useEffect } from 'react';

/* Hanya elemen [data-reveal] yang masih di bawah layar yang disembunyikan dulu (.is-pending),
   jadi isi tidak pernah hilang bila observer tidak berjalan. */
export default function useReveal(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.boundingClientRect.top >= window.innerHeight) {
          e.target.classList.add('is-pending');
          return;
        }
        e.target.classList.remove('is-pending');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}
