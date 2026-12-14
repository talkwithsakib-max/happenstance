// Scroll reveal: elements marked data-sr fade and rise into place the first time they enter the
// viewport. Siblings can stagger with style="--reveal-i: n". The page is fully visible without JS,
// and nothing moves when the visitor prefers reduced motion (see global.css).
export function initReveal() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-sr]')];
  if (!els.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-revealed');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}
