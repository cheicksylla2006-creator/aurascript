const gallery = document.querySelector('.aura-shots');
if (gallery) {
  const viewport = gallery.querySelector('.shots-images');
  const pictures = [...viewport.querySelectorAll('img')];
  const tabs = [...gallery.querySelectorAll('[data-shots-index]')];
  const status = gallery.querySelector('[data-shots-status]');
  let current = 0;
  let touchStart;

  function select(index) {
    current = (index + pictures.length) % pictures.length;
    pictures.forEach((picture, i) => { picture.hidden = i !== current; });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
    status.textContent = tabs[current].textContent + ' (' + (current + 1) + '/' + pictures.length + ')';
  }

  gallery.querySelector('.shots-controls').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    select(button.hasAttribute('data-shots-index')
      ? Number(button.dataset.shotsIndex) : current + Number(button.dataset.shotsStep));
  });

  gallery.addEventListener('keydown', event => {
    if (!event.target.closest('.shots-controls, .shots-images')) return;
    const positions = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: pictures.length - 1 };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    select(positions[event.key]);
    if (event.target.matches('[data-shots-index]')) tabs[current].focus();
  });

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    touchStart = { x: event.clientX, y: event.clientY };
  });
  viewport.addEventListener('pointercancel', () => { touchStart = undefined; });
  viewport.addEventListener('pointerup', event => {
    if (!touchStart || !event.isPrimary) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) select(current + (dx < 0 ? 1 : -1));
  });
}

const players = [...document.querySelectorAll('.studio-demos video')];
players.forEach(player => player.addEventListener('play', () => {
  for (const other of players) {
    if (other !== player && !other.paused) other.pause();
  }
}));
const wordDemo = document.querySelector('.studio-word');
wordDemo?.addEventListener('toggle', () => {
  if (!wordDemo.open) wordDemo.querySelector('video').pause();
});

const studioSection = document.querySelector('.studio-demos');
if (studioSection) {
  const rail = studioSection.querySelector('#studio-rail');
  const controls = studioSection.querySelector('.studio-controls');
  const cards = [...rail.querySelectorAll('.studio-card')];
  const videos = cards.map(card => card.querySelector('video'));
  const [previous, next] = controls.querySelectorAll('[data-studio-step]');
  const status = controls.querySelector('[data-studio-status]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visibleVideos = new Set();
  const wordPlayer = wordDemo?.querySelector('video');
  let autoplayCandidate = null;
  let selected = -1;
  let requested = null;
  let timer;

  function syncPlayback() {
    const active = videos[selected];
    const visible = visibleVideos.has(active) && !document.hidden;
    const candidate = visible && !reducedMotion.matches && wordPlayer?.paused !== false
      ? active : null;

    if (active && !visible) active.pause();
    if (autoplayCandidate === candidate) return;
    autoplayCandidate = candidate;
    if (candidate?.paused) {
      candidate.muted = true;
      candidate.play().catch(() => {
        // The native controls allow playback when the browser blocks autoplay.
      });
    }
  }

  const visibility = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.5) visibleVideos.add(target);
      else visibleVideos.delete(target);
    }
    syncPlayback();
  }, { threshold: 0.5 });

  function select(index, announce) {
    if (selected === index) return;
    selected = index;
    previous.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === cards.length - 1));
    if (announce) {
      const title = cards[index].querySelector('h3').textContent;
      status.textContent = title + ' (' + (index + 1) + '/' + cards.length + ')';
    }
    videos.forEach((video, i) => {
      if (i !== index) video.pause();
    });
    syncPlayback();
  }

  function offsetTo(card) {
    const viewport = rail.getBoundingClientRect();
    const bounds = card.getBoundingClientRect();
    return bounds.left + (bounds.width - viewport.width) / 2 - viewport.left;
  }

  function settle() {
    clearTimeout(timer);
    const distances = cards.map(card => Math.abs(offsetTo(card)));
    const nearest = distances.indexOf(Math.min(...distances));
    requested = null;
    select(nearest, true);
  }

  function go(index) {
    const target = Math.max(0, Math.min(cards.length - 1, index));
    const distance = offsetTo(cards[target]);
    if (Math.abs(distance) < 1) {
      settle();
      return;
    }
    requested = target;
    rail.scrollBy({ left: distance, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    go((requested ?? selected) + Number(button.dataset.studioStep));
  });

  studioSection.addEventListener('keydown', event => {
    if (event.target !== rail && !event.target.closest('.studio-controls')) return;
    const current = requested ?? selected;
    const indexes = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: cards.length - 1 };
    if (!Object.hasOwn(indexes, event.key)) return;
    event.preventDefault();
    const index = Math.max(0, Math.min(cards.length - 1, indexes[event.key]));
    go(index);
  });

  rail.addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = setTimeout(settle, 140);
  }, { passive: true });
  rail.addEventListener('scrollend', settle);
  cards.forEach((card, index) => card.addEventListener('focusin', () => {
    if (index !== selected && index !== requested && Math.abs(offsetTo(card)) > 2) go(index);
  }));

  studioSection.classList.add('studio-carousel');
  rail.tabIndex = 0;
  select(0, false);
  controls.hidden = false;
  videos.forEach(video => visibility.observe(video));
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) autoplayCandidate?.pause();
    syncPlayback();
  });
}
