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
