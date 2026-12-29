// Copy buttons, the "Jump to" highlight and the search on the blog's front page.
for (const b of document.querySelectorAll('[data-copy]')) b.onclick = async () => { await navigator.clipboard.writeText(b.closest('.prompt').querySelector('pre').textContent); b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy text'; }, 1600); };

const jump = document.querySelector('.jump');
if (jump) {
  if (matchMedia('(max-width:1060px)').matches) jump.querySelector('details').open = false;
  const links = [...jump.querySelectorAll('a')]; const spots = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let on; const mark = () => {
    let k = 0; spots.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) k = i; });
    if (on === k) return; links[on]?.classList.remove('on'); links[on]?.removeAttribute('aria-current'); on = k; links[k].classList.add('on'); links[k].setAttribute('aria-current', 'true');
    const box = links[k].getBoundingClientRect(); const all = jump.getBoundingClientRect(); if (box.top < all.top || box.bottom > all.bottom) jump.scrollTop += box.top - all.top - all.height / 2;
  };
  addEventListener('scroll', mark, { passive: true }); mark();
}

const find = document.getElementById('find');
if (find) find.oninput = () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
  for (const li of document.querySelectorAll('#cards li')) { li.hidden = !words.every((w) => li.textContent.toLowerCase().includes(w)); n += !li.hidden; }
  document.getElementById('cards').classList.toggle('found', words.length > 0); document.getElementById('none').hidden = n > 0; document.getElementById('count').textContent = `${n} ${n === 1 ? 'guide' : 'guides'}`;
};
