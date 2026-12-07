# Aura Script website

The [official website](https://www.aura-script.com/) is served by the Cloudflare Worker named `aura-script`. [`worker.js`](worker.js) is the self-contained source of the public vitrine. It includes the rendered pages, local styles and scripts, and the demo media. The Web editor is hosted separately at [app.aura-script.com](https://app.aura-script.com/).

## Public pages

| French | English |
| --- | --- |
| [Accueil](https://www.aura-script.com/) | [Home](https://www.aura-script.com/en/) |
| [Fonctionnalités](https://www.aura-script.com/produit) | [Features](https://www.aura-script.com/en/features) |
| [Aurora](https://www.aura-script.com/aurora) | [Aurora](https://www.aura-script.com/en/aurora) |
| [Documentation](https://www.aura-script.com/documentation) | [Documentation](https://www.aura-script.com/en/docs) |
| [Tarifs](https://www.aura-script.com/tarifs) | [Pricing](https://www.aura-script.com/en/pricing) |
| [Téléchargements](https://www.aura-script.com/telechargements) | [Downloads](https://www.aura-script.com/en/downloads) |
| [À propos](https://www.aura-script.com/a-propos) | [About](https://www.aura-script.com/en/about) |
| [Contact](https://www.aura-script.com/contact) | [Contact](https://www.aura-script.com/en/contact) |

The [sitemap](https://www.aura-script.com/sitemap.xml) lists all canonical pages, including the French privacy policy, terms, security page, release notes and Claude connector guide. The apex domain redirects permanently to `www.aura-script.com`.

Edit the bilingual guides and their assets in [guides/](guides/). Run `node website/guides/build.mjs` from the repository root to refresh the embedded pages, assets and sitemap in the Worker.

## Demonstrations

Watch the [French carousel](https://www.aura-script.com/#demonstrations) or the [English carousel](https://www.aura-script.com/en/#demonstrations). The recordings show Code, Excel and PowerPoint workflows in the V4 desktop preview. The Word export demonstration uses the Web editor.

The video carousel supports touch scrolling, buttons, keyboard navigation and reduced motion. The three desktop previews render inline with no native media controls. The selected video starts muted when visible and pauses when it leaves view. Videos load on demand and respect the reduced-motion setting. Word, Excel and PowerPoint sample exports are available on the same page.
