const players = [...document.querySelectorAll('.aura-demo video')];
players.forEach(player => player.addEventListener('play', () => {
  for (const other of players) {
    if (other !== player && !other.paused) other.pause();
  }
}));
const wordDemo = document.querySelector('.studio-word');
wordDemo?.addEventListener('toggle', () => {
  if (!wordDemo.open) wordDemo.querySelector('video').pause();
});

const studioSection = document.querySelector('.aura-demo');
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
        candidate.dispatchEvent(new Event('demoplayblocked'));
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

  function go(index, reveal = false) {
    const target = Math.max(0, Math.min(cards.length - 1, index));
    if (reveal) {
      const bounds = videos[target].getBoundingClientRect();
      const visibleHeight = Math.min(innerHeight, bounds.bottom) - Math.max(0, bounds.top);
      if (visibleHeight < bounds.height / 2) {
        window.scrollBy({ top: bounds.top - Math.max(0, (innerHeight - bounds.height) / 2), behavior: 'instant' });
      }
    }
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
    go((requested ?? selected) + Number(button.dataset.studioStep), true);
  });

  studioSection.addEventListener('keydown', event => {
    if (event.target !== rail && !event.target.closest('.studio-controls')) return;
    const current = requested ?? selected;
    const indexes = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: cards.length - 1 };
    if (!Object.hasOwn(indexes, event.key)) return;
    event.preventDefault();
    const index = Math.max(0, Math.min(cards.length - 1, indexes[event.key]));
    go(index, true);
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

for (const button of document.querySelectorAll('.demo-touch')) {
  const video = document.getElementById(button.getAttribute('aria-controls'));
  const label = button.querySelector('span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const showAction = () => {
    const playing = !video.paused && !video.ended;
    const action = playing ? button.dataset.pause : video.ended ? button.dataset.replay : button.dataset.open;
    label.textContent = action;
    button.setAttribute('aria-label', action + ' · ' + button.dataset.title);
    button.toggleAttribute('data-offer', !playing && (
      video.ended || reduced.matches || button.hasAttribute('data-blocked') || button.hasAttribute('data-user-paused')
    ));
  };
  const offerPlayback = () => {
    button.setAttribute('data-blocked', '');
    showAction();
  };
  button.addEventListener('click', () => {
    if (!video.paused && !video.ended) {
      button.setAttribute('data-user-paused', '');
      video.pause();
      showAction();
      return;
    }
    button.removeAttribute('data-user-paused');
    button.removeAttribute('data-blocked');
    video.muted = true;
    if (video.ended) video.currentTime = 0;
    video.play().catch(offerPlayback);
  });
  video.addEventListener('demoplayblocked', offerPlayback);
  video.addEventListener('playing', () => {
    button.removeAttribute('data-blocked');
    showAction();
  });
  ['pause', 'ended'].forEach(event => video.addEventListener(event, showAction));
  reduced.addEventListener('change', showAction);
  showAction();
}
