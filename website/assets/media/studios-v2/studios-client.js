const gallery = document.querySelector('.aura-shots');
if (gallery) {
  const pictures = [...gallery.querySelectorAll('.shots-images img')];
  const tabs = [...gallery.querySelectorAll('[data-shots-index]')];
  let current = 0;
  gallery.querySelector('.shots-controls').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    current = button.dataset.shotsIndex === undefined
      ? (current + Number(button.dataset.shotsStep) + pictures.length) % pictures.length
      : Number(button.dataset.shotsIndex);
    pictures.forEach((picture, index) => { picture.hidden = index !== current; });
    tabs.forEach((tab, index) => tab.setAttribute('aria-pressed', String(index === current)));
  });
}
const players = [...document.querySelectorAll('.studio-card video')];
players.forEach(player => player.addEventListener('play', () => {
  players.filter(other => other !== player).forEach(other => other.pause());
}));
