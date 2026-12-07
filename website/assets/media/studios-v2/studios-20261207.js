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
