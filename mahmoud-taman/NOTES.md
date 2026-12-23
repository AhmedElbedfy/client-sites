# Mahmoud Salah Taman site: notes

One-page personal site for Mahmoud Salah Taman (talent management, performance and KPI design, HR business partnering). Rebuilt in December 2026 from his LinkedIn profile. Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `assets/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `assets/theme.js` | Applies the saved theme before first paint (loaded in `<head>`) |
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, career chart layout, "Show all duties" buttons, footer year |
| `assets/analytics.js` | Google Analytics config (same property as the 2024 site) |
| `favicon.svg`, `images/favicon.ico`, `images/apple-touch-icon.png` | Navy and gold "MT" tab icon |
| `images/mahmoud-taman.jpg`, `images/mahmoud-taman-480.jpg` | Photo (full size for link previews, 480 px for the page) |
| `images/taman.png` | Taman Careers logo. Keep the file name: the repo index page links it |

## Content sources

Only facts from his LinkedIn profile (read 22 Dec 2026): headline, About, services, experience, education, licenses and certifications, skills, languages and volunteering. Duties are shortened in plain words. He has no received recommendations on LinkedIn, so the page has no testimonials. Nothing invented.

Kept from the 2024 page without a LinkedIn match: the Facebook link, the Taman Careers WhatsApp group and the Google Analytics property.

## How to change things

- **New job:** add an `<li class="tl-item">` at the top of `.timeline` (move `current` to it), and a `.chart-row` at the top of `.career-chart` with `data-start` / `data-end` as `YYYY-MM` (or `now`). Change the old role's `now` to its end month. If the chart needs more years, raise `data-to` on `.career-chart` and add a `.tick`.
- **New certification:** add an `<li>` to `.cert-list`, newest first.
- **Colors:** edit the variables at the top of `style.css` (the light block and the two dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- If Google Analytics is removed, also drop the Google hosts from the CSP.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
