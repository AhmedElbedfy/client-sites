# Hisham El-Amir site: notes

One-page CV site for Hisham El-Amir (AI Architect at Dubai Police, data scientist, author). Rebuilt in December 2026 from his LinkedIn profile, then moved here from `frontend-portfolio/client-work/hisham-simple-cv` (that path now redirects here). Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `css/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `javascript/index.js` | Applies the saved theme before first paint and runs the theme button (loaded in `<head>`) |
| `img/favicon.svg` | Indigo and teal "neural nodes" tab icon, also used on the repo index card |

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

## Gotchas

- The CSP has no `'unsafe-inline'` and `default-src 'none'`. Don't add inline `<script>`, `style=""` attributes, `onclick`, web fonts or analytics without updating the CSP.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- The theme choice is saved in `localStorage` under `hisham-cv-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
