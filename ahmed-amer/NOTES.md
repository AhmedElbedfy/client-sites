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
| `images/Ahmed Amer.jpg`, `images/HR Ahmed Amer Logo.png` | Photo and logo. Keep the file names: the repo index page links the logo |

## Content sources

Only facts from his LinkedIn profile (captured 21 Dec 2026). Nothing invented.

Still pending, marked in the page with `class="placeholder-note"` / `data-placeholder` and an HTML comment:

- `education`: LinkedIn's header shows the Arab Academy for Science, Technology and Maritime Transport, while Highlights show Helwan University (2017 to 2020). Needs confirming.
- `certifications`
- `cv`: add the PDF as `files/ahmed-amer-cv.pdf` and turn the button into a link
- `recommendations`: quote real LinkedIn recommendations exactly, with name and title

Find them all with `grep -n data-placeholder index.html`.

## How to change things

- **New job:** add an `<li>` at the top of the timeline in `#experience`, and a `<span class="seg ...">` at the end of `.career-bar` with `data-start` / `data-end` as `YYYY-MM` (or `now`). Move `data-end="now"` off the old role.
- **Colors:** edit the variables at the top of `style.css` (both the light block and the two dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- If Google Analytics is removed, also drop the Google hosts from the CSP.
