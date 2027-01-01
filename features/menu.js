// Closes the Features menu on Escape, on a click outside it, and after picking something on the same page.
const mega = document.querySelector('.mega');
if (mega) {
  addEventListener('click', (e) => { if (mega.open && (!mega.contains(e.target) || e.target.closest('.mp a'))) mega.open = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && mega.open) { mega.open = false; mega.querySelector('summary').focus(); } });
  mega.addEventListener('focusout', (e) => { if (e.relatedTarget && !mega.contains(e.relatedTarget)) mega.open = false; });
}
