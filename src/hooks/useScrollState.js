import { useEffect, useState } from 'react';

/* scrolled: halaman sudah digulir; hidden: sedang menggulir ke bawah jauh dari atas (untuk header yang bersembunyi). */
export default function useScrollState(offset = 8) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // dihitung di luar updater: React bisa menjalankan updater belakangan, setelah `last` berubah
      if (y > last) hidden = y > 320;
      else if (y < last) hidden = false;
      last = y;
      const scrolled = y > offset;
      setState((s) => (hidden === s.hidden && scrolled === s.scrolled ? s : { scrolled, hidden }));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [offset]);
  return state;
}
