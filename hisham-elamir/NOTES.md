# Hisham El-Amir site: notes

One-page CV site for Hisham El-Amir (AI Architect at Dubai Police, data scientist, author). Rebuilt in December 2026 from his LinkedIn profile, then moved here from `frontend-portfolio/client-work/hisham-simple-cv` (that path now redirects here). Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `css/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `javascript/index.js` | Applies the saved theme before first paint and runs the theme button (loaded in `<head>`) |
| `img/favicon.svg` | Indigo and teal "neural nodes" tab icon, also used on the repo index card |
| `img/apple-touch-icon.png`, `img/icon-192.png`, `img/icon-512.png` | PNG copies of the tab icon for iPhone and Android home screens and the manifest |
| `img/share.png` | 1200×630 link-preview card (LinkedIn, WhatsApp, X), drawn in the hero's colors |
| `site.webmanifest` | Name, colors and icons for "Add to home screen" |
| `sitemap.xml` | One-URL sitemap to submit in Google Search Console |

## Content sources

- His LinkedIn profile (read 21 Dec 2026): headline, About (quoted as written), experience, education, certifications, skills, publications, projects and the two recommendations (quoted word for word). His LinkedIn lists no languages, honors or volunteering.
- His Leanpub author page for the 13 published books.
- arXiv and Springer for the two publication links. ChartsLab has no link.
- The GitHub and X (Twitter) links come from the 2022 page and were not confirmed on LinkedIn. The tech blog link matches his LinkedIn.

Nothing invented.

## How to change things

- **New job:** add an `<li class="job">` at the top of `.timeline` in `#experience`, and move `job--current` to it.
- **New certificate:** add an `<li>` at the top of `.certs`.
- **New book:** add an `<li>` to `.books` and update the "Books on Leanpub" number in `.stats`.
- **Colors:** edit the variables at the top of `css/style.css` (the light block and both dark blocks).

## SEO and link previews (Dec 2026)

- **Head tags:** canonical URL, robots, author, theme colors, Open Graph and X (Twitter) card tags. The share image URLs are absolute because link-preview bots need full URLs.
- **Structured data:** a `ProfilePage` + `Person` JSON-LD block in `<head>`, built only from facts on the page. X (Twitter) is left out of `sameAs` because that link wasn't confirmed on LinkedIn. Check it with Google's Rich Results Test after a change.
- **If something on the page changes** (job, title, description): update the `<title>`, `description`, `og:`/`twitter:` text, the JSON-LD (`jobTitle`, `worksFor`, `dateModified`) and `sitemap.xml` `lastmod` together, and redraw `img/share.png`.
- **Redrawing the PNGs:** they were drawn with a Pillow script that copies `favicon.svg` and the hero (Inter font). Any tool works; keep 1200×630 for the share card and 180/192/512 px for the icons.
- **robots.txt:** GitHub Pages reads it only at the root of `ahmedelbedfy.github.io`, which is not this repo, so there is none here. Submit `sitemap.xml` in Search Console instead.

## Accessibility

- Small teal text (eyebrow, "assessed", card dates) uses `--accent-2-text`, a darker teal in the light theme so it passes WCAG AA (4.5:1). `--accent-2` stays for dots, lines and gradients.
- A print style turns the page into a plain black-on-white CV with link addresses shown.

## Gotchas

- The CSP has no `'unsafe-inline'` and `default-src 'none'`; `manifest-src 'self'` is there for the manifest. Don't add inline `<script>`, `style=""` attributes, `onclick`, web fonts or analytics without updating the CSP.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- The theme choice is saved in `localStorage` under `hisham-cv-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
- Athar visitor stats (Dec 2026): one account script tag right after the GoatCounter one. The CSP allows `https://athar.ahmed-khaled-hussain.workers.dev` in `script-src` (`a.js`) and `connect-src` (the count).
