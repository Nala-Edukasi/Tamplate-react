import { useEffect, useRef, useState } from 'react';

/* Menu ponsel: kunci gulir halaman, tutup dengan Esc (fokus kembali ke tombol), dan tutup sendiri saat layar melebar. */
export default function useMenu(closeAtQuery) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const html = document.documentElement;
    const mq = closeAtQuery ? matchMedia(closeAtQuery) : null;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onWide = () => { if (mq.matches) setOpen(false); };
    html.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    mq?.addEventListener('change', onWide);
    return () => {
      html.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      mq?.removeEventListener('change', onWide);
    };
  }, [open, closeAtQuery]);

  return { open, buttonRef, toggle: () => setOpen((o) => !o), close: () => setOpen(false) };
}
