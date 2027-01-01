// Closes the Features menu on Escape, on a click outside it, and after picking something on the same page.
const mega = document.querySelector('.mega');
if (mega) {
  addEventListener('click', (e) => { if (mega.open && (!mega.contains(e.target) || e.target.closest('.mp a'))) mega.open = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && mega.open) { mega.open = false; mega.querySelector('summary').focus(); } });
  mega.addEventListener('focusout', (e) => { if (e.relatedTarget && !mega.contains(e.relatedTarget)) mega.open = false; });
}
// Short clips on the list of features play once when they come into view, and again when pointed at.
const clips = document.querySelectorAll('[data-once]');
if (clips.length && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const seen = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { e.target.play().catch(() => {}); seen.unobserve(e.target); } }, { threshold: 0.5 });
  for (const v of clips) { seen.observe(v); v.addEventListener('pointerenter', () => v.play().catch(() => {})); }
}
