import { readFileSync, writeFileSync } from 'node:fs';
import { translations } from './content.mjs';
import { homeOffers, moveHomeDemos } from './home.mjs';

const origin = 'https://www.aura-script.com';
const stylesheet = '/assets/aura-guides-v1.css';
const guidesScript = '/assets/aura-guides-v1.js';
const bannerStyle = '/assets/aura-banner-v1.css';
const bannerScript = '/assets/aura-banner-v1.js';
const demoScript = '/media/demo-projects/demo-v3.js';
const sourceDemoScript = '/media/demo-projects/demo-v2.js';
const styleTag = '<link rel="stylesheet" href="' + stylesheet + '">';
const scriptTag = path => '<script defer src="' + path + '"></script>';
const url = path => origin + path;
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const asset = (type, content) => [type, Buffer.from(content).toString('base64')];
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

function illustration(index, copy) {
  if (index === 1) {
    const description = copy.months.map((month, i) => month + ' ' + [1240, 1780, 2130][i] + ' EUR').join(', ');
    return '<div class="guide-art guide-chart"><figure role="img" aria-label="' + escape(copy.example + ', ' + description) +
      '"><figcaption>' + escape(copy.example) + '</figcaption><div class="guide-bars" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="guide-months" aria-hidden="true">' + copy.months.map(month => '<span>' + escape(month) + '</span>').join('') + '</div></figure></div>';
  }
  return '<div class="guide-art guide-' + ['paper', '', 'orbit', 'stack'][index] + '" aria-hidden="true"><i></i><i></i><i></i></div>';
}

function cards(copy, rail = false) {
  return '<ul class="guide-grid"' + (rail ? ' id="guide-track"' : '') + '>' + copy.articles.map((guide, index) =>
    '<li><a class="guide-card" href="' + copy.docs + '/' + guide.slug + '">' + illustration(index, copy) +
    '<div class="guide-card-copy"><span class="guide-card-heading">' + escape(guide.title) +
    '<span aria-hidden="true">→</span></span><p>' + escape(guide.description) + '</p></div></a></li>').join('') + '</ul>';
}

function shelf(copy) {
  return '<section class="wrap guide-shelf" aria-labelledby="guide-shelf-heading"><div class="guide-heading"><div>' +
    '<h2 id="guide-shelf-heading">' + escape(copy.intro) + '</h2><p>' + escape(copy.summary) + '</p></div>' +
    '<a class="text-link" href="' + copy.docs + '">' + escape(copy.browse) + ' →</a></div>' + cards(copy, true) +
    '<div class="guide-controls" hidden><button type="button" aria-controls="guide-track" data-guide-step="-1" aria-label="' +
    escape(copy.previous) + '">‹</button><button type="button" aria-controls="guide-track" data-guide-step="1" aria-label="' +
    escape(copy.next) + '">›</button></div></section>';
}

function addDocumentation(page, copy) {
  const link = '<a href="' + copy.docs + '">' + copy.label + '</a>';
  return page.replace(/(<a href="(?:\/#faq|\/en\/#faq)">FAQ<\/a>)/g, (item, _anchor, offset) =>
    page.slice(0, offset).lastIndexOf('</header>') < page.slice(0, offset).lastIndexOf('<header class="mast"') &&
    !page.slice(Math.max(0, offset - link.length), offset).endsWith(link) ? link + item : item)
    .replace(/(<strong>(?:Produit|Product)<\/strong>)(?!<a href="(?:\/documentation|\/en\/docs)")/, '$1' + link);
}

function adaptHome(page, copy, locale) {
  if (page.includes('guide-shelf-heading')) {
    page = page.replace(/<section class="wrap guide-shelf".*?<\/section>/s, shelf(copy))
      .replace(/<section id="offres" class="wrap (?:guide-price|plans)".*?<\/section>/s, homeOffers(locale));
  } else {
    const section = /<section id="offres" class="wrap plans".*?<\/section>/s;
    if (!section.test(page)) throw new Error('Missing homepage offers');
    page = page.replace(section, shelf(copy) + '\n' + homeOffers(locale));
  }
  if (page.includes(sourceDemoScript)) {
    const videoCard = /<video controls muted playsinline([^>]+)aria-labelledby="(demo-[a-z]+)">([\s\S]*?)<\/video>/g;
    let count = 0;
    page = page.replace(videoCard, (all, attrs, titleId, inner) => {
      const title = page.match(new RegExp('<h3 id="' + titleId + '">([^<]+)<\\/h3>'))?.[1];
      const source = inner.match(/<source src="([^"]+)"/)?.[1];
      if (!title || !source) throw new Error('Missing demo title or source');
      count += 1;
      const videoId = titleId + '-video';
      return '<video id="' + videoId + '" muted playsinline webkit-playsinline disablepictureinpicture disableremoteplayback' +
        attrs + 'aria-labelledby="' + titleId + '">' + inner + '</video><button type="button" class="demo-touch" aria-controls="' +
        videoId + '" aria-label="' + escape(copy.open + ' · ' + title) + '" data-title="' + escape(title) +
        '" data-open="' + escape(copy.open) + '" data-pause="' + escape(copy.pause) + '" data-replay="' + escape(copy.replay) +
        '"><span>' + escape(copy.open) + '</span></button><noscript><a href="' + source + '">' + escape(copy.open) + '</a></noscript>';
    });
    if (count !== 3) throw new Error('Expected three homepage demo videos');
    page = page.replace(sourceDemoScript, demoScript).replace('class="aura-demo"', 'class="aura-demo demo-cinematic"');
  }
  if (copy.home === '/') {
    page = page.replace('dans Aura Script V4 pour ordinateur.', 'dans l’aperçu d’Aura Script V4 pour ordinateur.');
  }
  if (!page.includes(styleTag)) page = page.replace('</head>', styleTag + scriptTag(guidesScript) + '</head>');
  if (!page.includes(bannerScript)) {
    page = page.replace('</head>', '<link rel="stylesheet" href="' + bannerStyle + '">' + scriptTag(bannerScript) + '</head>');
  }
  return moveHomeDemos(page, locale);
}

function links(items) {
  if (!items?.length) return '';
  return '<ul>' + items.map(([label, path]) => '<li><a href="' + path + '">' + escape(label) + '</a></li>').join('') + '</ul>';
}

function docContent(copy, guide) {
  if (!guide) return '<section class="wrap guide-doc-hero"><h1>' + escape(copy.intro) + '</h1><p class="lede">' +
    escape(copy.summary) + '</p></section><section class="wrap guide-index" aria-label="' + escape(copy.topics) + '">' + cards(copy) + '</section>';

  const sidebar = copy.articles.map(article => '<li><a href="' + copy.docs + '/' + article.slug + '"' +
    (article === guide ? ' aria-current="page"' : '') + '>' + escape(article.title) + '</a></li>').join('');
  const toc = guide.sections.map(([heading], i) => '<li><a href="#etape-' + (i + 1) + '">' + escape(heading) + '</a></li>').join('');
  const sections = guide.sections.map(([heading, description, related], i) =>
    '<section id="etape-' + (i + 1) + '"><h2>' + escape(heading) + '</h2><p>' + escape(description) + '</p>' +
    links(related) + '</section>').join('');
  return '<section class="wrap guide-doc-hero"><a class="guide-breadcrumb" href="' + copy.docs + '">← ' + escape(copy.browse) +
    '</a><h1>' + escape(guide.title) + '</h1><p class="lede">' + escape(guide.description) + '</p></section>' +
    '<div class="wrap guide-doc-layout"><nav class="guide-sidebar" aria-label="' + escape(copy.topics) + '"><strong>' +
    escape(copy.topics) + '</strong><ul>' + sidebar + '</ul></nav><article class="guide-article">' +
    '<nav class="guide-toc" aria-label="' + escape(copy.onPage) + '"><strong>' + escape(copy.onPage) +
    '</strong><ul>' + toc + '</ul></nav>' + sections + '</article></div>';
}

function alternates(fr, en) {
  return [['fr', fr], ['en', en], ['x-default', fr]];
}

function docPage(template, language, copy, guide, fr, en) {
  const canonical = language === 'fr' ? fr : en;
  const title = (guide?.title ?? copy.label) + ' — Aura Script';
  const description = guide?.description ?? copy.summary;
  const meta = '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) +
    '"><meta property="og:title" content="' + escape(title) + '"><meta property="og:description" content="' +
    escape(description) + '"><meta property="og:url" content="' + url(canonical) +
    '"><link rel="canonical" href="' + url(canonical) + '">' + alternates(fr, en).map(([lang, path]) =>
    '<link rel="alternate" hreflang="' + lang + '" href="' + url(path) + '">').join('');
  const templateHead = template.slice(template.indexOf('<head>') + 6, template.indexOf('</head>'));
  const icons = templateHead.match(/<link[^>]+rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g).join('');
  const baseStyle = templateHead.match(/<link[^>]+href="\/assets\/vitrine-[^"]+\.css"[^>]*>/)?.[0];
  const siteScripts = templateHead.match(/<script[^>]+src="\/assets\/(?:aura-theme|vitrine)-[^"]+\.js"[^>]*><\/script>/g);
  if (!baseStyle || !siteScripts?.length) throw new Error('Missing site template assets');
  const bodyStart = template.slice(template.indexOf('<body'), template.indexOf('<main'));
  const footer = template.slice(template.indexOf('<footer class="foot"'));
  if (!bodyStart || !footer.startsWith('<footer')) throw new Error('Missing site header or footer');
  const otherPath = language === 'fr' ? en : fr;
  const localized = markup => markup.replace(/class="locale-link" href="[^"]+"/g, 'class="locale-link" href="' + otherPath + '"');
  const markedHeader = localized(bodyStart).replaceAll('href="' + copy.docs + '">' + copy.label, 'href="' + copy.docs + '" aria-current="' +
    (guide ? 'true' : 'page') + '">' + copy.label);
  return '<!doctype html><html lang="' + language + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + meta +
    icons + baseStyle + styleTag + siteScripts.join('') + scriptTag(guidesScript) + '</head>' + markedHeader +
    '<main id="contenu" tabindex="-1">' + docContent(copy, guide) + '</main>' + localized(footer);
}

const location = new URL('../worker.js', import.meta.url);
const input = read('../worker.js');
const marker = 'const AURA_REDESIGN=';
const start = input.indexOf(marker) + marker.length;
const end = input.indexOf('\n', start);
const site = JSON.parse(input.slice(start, end).trimEnd().replace(/;$/, ''));
for (const [path, page] of Object.entries(site.pages)) {
  if (path.startsWith('/documentation') || path.startsWith('/en/docs')) continue;
  const locale = path.startsWith('/en/') ? 'en' : 'fr';
  const copy = translations[locale];
  const updated = addDocumentation(page, copy);
  site.pages[path] = path === copy.home ? adaptHome(updated, copy, locale) : updated;
}
const pairs = [[translations.fr.docs, translations.en.docs], ...translations.fr.articles.map((guide, i) =>
  [translations.fr.docs + '/' + guide.slug, translations.en.docs + '/' + translations.en.articles[i].slug])];
pairs.forEach(([fr, en], i) => {
  site.pages[fr] = docPage(site.pages['/tarifs'], 'fr', translations.fr, translations.fr.articles[i - 1], fr, en);
  site.pages[en] = docPage(site.pages['/en/pricing'], 'en', translations.en, translations.en.articles[i - 1], fr, en);
  for (const canonical of [fr, en]) {
    if (site.sitemap.includes('<loc>' + url(canonical) + '</loc>')) continue;
    const node = '<url><loc>' + url(canonical) + '</loc>' + alternates(fr, en).map(([lang, path]) =>
      '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + url(path) + '"/>').join('') + '</url>';
    site.sitemap = site.sitemap.replace('</urlset>', node + '</urlset>');
  }
});
const previousDemo = Buffer.from(site.assets[sourceDemoScript][1], 'base64').toString('utf8');
const autoplay = previousDemo.replace('// The native controls allow playback when the browser blocks autoplay.', "candidate.dispatchEvent(new Event('demoplayblocked'));");
site.assets[demoScript] = asset('application/javascript; charset=utf-8', autoplay + '\n' + read('./cinematic.js'));
site.assets[stylesheet] = asset('text/css; charset=utf-8', read('./guides.css'));
site.assets[guidesScript] = asset('application/javascript; charset=utf-8', read('./guides.js'));
site.assets[bannerStyle] = asset('text/css; charset=utf-8', read('./banner.css'));
site.assets[bannerScript] = asset('application/javascript; charset=utf-8', read('./banner.js'));
writeFileSync(location, input.slice(0, start) + JSON.stringify(site) + ';' + input.slice(end));
