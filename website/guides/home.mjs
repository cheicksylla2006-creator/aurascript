const bannerLabels = {
  fr: ['Mettre l’animation en pause', 'Relancer l’animation'],
  en: ['Pause animation', 'Play animation']
};

export function homeBanner(locale) {
  const [pause, play] = bannerLabels[locale];
  return `<div class="aura-banner"><canvas class="aura-banner-art" aria-hidden="true"></canvas>
<button class="aura-banner-toggle" type="button" aria-label="${pause}" title="${pause}" data-pause="${pause}" data-play="${play}" hidden><span aria-hidden="true"></span></button></div>`;
}

export function moveHomeDemos(page, locale) {
  if (page.includes('class="aura-banner"')) return page;
  const demoStart = page.indexOf('<section class="aura-demo');
  const atelierStart = page.indexOf('<section class="atelier"', demoStart);
  const shelfStart = page.indexOf('<section class="wrap guide-shelf"');
  const heroEnd = page.lastIndexOf('</section>', atelierStart);
  if (demoStart < 0 || atelierStart < 0 || shelfStart <= atelierStart || heroEnd <= demoStart) {
    throw new Error('Unexpected homepage section order');
  }
  const demos = page.slice(demoStart, heroEnd).trimEnd()
    .replace('class="aura-demo demo-cinematic"', 'class="wrap aura-demo demo-cinematic"');
  return page.slice(0, demoStart) + homeBanner(locale) + '\n' + page.slice(heroEnd, shelfStart) + demos + '\n' + page.slice(shelfStart);
}

const offers = {
  fr: `<section id="offres" class="wrap plans" aria-labelledby="plans-title"><div class="section-intro"><p class="eyebrow">Gratuit et Pro</p><h2 id="plans-title">Une version gratuite.<br>Pro en option.</h2><p>Pro reste une option. L’import de fichiers compatibles ne dépend pas de l’abonnement.</p></div>
<div class="plans-grid"><article><p class="plan-label">Aura Script Gratuit</p><p class="price">0 USD <small>pour toujours</small></p><p>Édition de base et import de fichiers compatibles, sans limite de durée.</p><a class="button secondary" href="https://app.aura-script.com/">Commencer gratuitement</a></article><article class="pro"><p class="plan-label">Aura Script Pro</p><p class="price">4 USD <small>/ mois</small></p><p>Ou 10 USD tous les trois mois, ou 30 USD par an.</p><a class="button primary" href="/tarifs">Comparer les offres</a></article></div>
<p class="fine plan-note plan-notes-merged">Pro se renouvelle automatiquement jusqu’à résiliation. Prix en dollars US. Les taxes applicables sont calculées au paiement selon votre pays.</p></section>`,
  en: `<section id="offres" class="wrap plans" aria-labelledby="plans-title"><div class="section-intro"><p class="eyebrow">Free &amp; Pro</p><h2 id="plans-title">A free edition.<br>Pro is optional.</h2><p>Pro is optional. You don't need a subscription to import supported files.</p></div>
<div class="plans-grid"><article><p class="plan-label">Aura Script Free</p><p class="price">0 USD <small>forever</small></p><p>Core editing and imports of supported files, with no time limit.</p><a class="button secondary" href="https://app.aura-script.com/">Get started for free</a></article><article class="pro"><p class="plan-label">Aura Script Pro</p><p class="price">4 USD <small>/ month</small></p><p>Or 10 USD every three months, or 30 USD per year.</p><a class="button primary" href="/en/pricing">Compare plans</a></article></div>
<p class="fine plan-note plan-notes-merged">Pro renews automatically until canceled. Prices are in US dollars. Any applicable taxes are shown at checkout, based on your country.</p></section>`,
};

export function homeOffers(locale) {
  return offers[locale];
}
