# Ahmed Amer site: notes

One-page personal site for Ahmed Amer Abdelazim (talent acquisition, OD and training). Rebuilt in December 2026 from his LinkedIn profile. Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `assets/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `assets/theme.js` | Applies the saved theme before first paint (loaded in `<head>`) |
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, career bar sizing, footer year |
| `assets/analytics.js` | Google Analytics config (same property as the 2024 site) |
| `favicon.svg`, `images/favicon.ico`, `images/apple-touch-icon.png` | "HR." tab icon |
| `images/ahmed-amer.jpg`, `images/HR Ahmed Amer Logo.png` | Photo and logo. Keep the logo file name: the repo index page links it |

## Content sources

Only facts from his LinkedIn profile (read 21 Dec 2026): headline, About, experience, education, certifications, languages and skills. Recommendations are quoted word for word, with an ellipsis where a long one is cut. Nothing invented.

The CV button links to his LinkedIn profile, where the CV is featured. If a PDF is supplied, add it as `files/ahmed-amer-cv.pdf` and point the button at it.

## How to change things

- **New certification:** add an `<li>` to `.cert-list`, newest first.
- **New job:** add an `<li>` at the top of the timeline in `#experience`, and a `<span class="seg ...">` at the end of `.career-bar` with `data-start` / `data-end` as `YYYY-MM` (or `now`). Move `data-end="now"` off the old role.
- **Colors:** edit the variables at the top of `style.css` (both the light block and the two dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- If Google Analytics is removed, also drop the Google hosts from the CSP.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
