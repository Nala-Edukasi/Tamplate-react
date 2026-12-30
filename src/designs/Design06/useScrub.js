import { useEffect } from 'react';

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/* Mesin gerak Desain 06, tanpa pustaka.
   1. Setiap [data-scrub] diberi --p (0 sampai 1) mengikuti guliran; CSS yang menerjemahkannya menjadi gerak.
      data-scrub="pin": wadah tinggi berisi panggung sticky, --p = seberapa jauh panggung sudah dilewati.
      data-scrub (tanpa nilai): 0 saat elemen masuk dari bawah layar, 1 saat keluar di atas.
   2. Bagian [data-tone] yang berada di tengah layar menentukan warna latar seluruh halaman (root data-tone). */
export default function useScrub(ref, motion) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const tones = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) root.dataset.tone = e.target.dataset.tone; });
    }, { rootMargin: '-50% 0px -50% 0px' });
    root.querySelectorAll('[data-tone]').forEach((el) => tones.observe(el));

    if (!motion) return () => tones.disconnect();

    const els = [...root.querySelectorAll('[data-scrub]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // baca semua posisi dulu, baru tulis, agar tata letak tidak dihitung ulang berkali-kali
      const values = els.map((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return null;
        if (el.dataset.scrub === 'pin') {
          const run = r.height - vh;
          return run > 0 ? clamp(-r.top / run) : Number(r.top <= 0);
        }
        return clamp((vh - r.top) / (vh + r.height));
      });
      values.forEach((v, i) => { if (v !== null) els[i].style.setProperty('--p', v.toFixed(4)); });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      tones.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, motion]);
}
