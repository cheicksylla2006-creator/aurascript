const artworks = document.querySelectorAll('.guide-art');
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.55) continue;
      entry.target.classList.add('is-visible');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.55 });
  artworks.forEach(artwork => reveal.observe(artwork));
}

const shelf = document.querySelector('.guide-shelf');
if (shelf) {
  const track = shelf.querySelector('.guide-grid');
  const buttons = [...shelf.querySelectorAll('.guide-controls button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const updateButtons = () => {
    const end = track.scrollWidth - track.clientWidth;
    buttons[0].setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    buttons[1].setAttribute('aria-disabled', String(track.scrollLeft >= end - 2));
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const [first, second] = track.children;
    track.scrollBy({
      left: (second.offsetLeft - first.offsetLeft) * Number(button.dataset.guideStep),
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  }));
  shelf.querySelector('.guide-controls').hidden = false;
  track.addEventListener('scroll', updateButtons, { passive: true });
  new ResizeObserver(updateButtons).observe(track);
  updateButtons();
}
