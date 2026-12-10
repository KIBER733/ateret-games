import { gsap } from 'gsap';

// Magnetic: при наведенні мишею елемент тягнеться за курсором (strength — частка зсуву від центру), після — повертається.
// Використовує x/y, тож не конфліктує з xPercent/yPercent/scale інших анімацій. Повертає функцію очищення.
export const magnetic = (el: HTMLElement, strength = 0.2) => {
  const toX = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
  const toY = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    // Центр без поточного зсуву — щоб рух не «гасив» сам себе
    const cx = r.left + r.width / 2 - Number(gsap.getProperty(el, 'x'));
    const cy = r.top + r.height / 2 - Number(gsap.getProperty(el, 'y'));
    toX((e.clientX - cx) * strength);
    toY((e.clientY - cy) * strength);
  };
  const leave = () => { toX(0); toY(0); };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    leave();
  };
};
