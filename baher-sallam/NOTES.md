# Baher Sallam site: notes

One-page personal site for Baher Sallam (IT system administrator, Giza). Built in December 2026 from his LinkedIn profile. Plain HTML, CSS and JavaScript, no build step. Visits are counted with GoatCounter (see below).

## Design

Redesigned on 23 Dec 2026 so it doesn't look like Ahmed Khaled's own site (dark navy, teal, terminal card, monospace labels) or its cobalt-and-lime redesign. Ahmed then asked for the same layout in violet (23 Dec 2026): deep violet and ink on white, with pink buttons and pink rack LEDs, and pink as the accent in dark mode. Layout: a full-width violet hero with a drawn server rack, big key figures in a ruled row, rising steps for the career, a plain certificates table, and ink square labels. No terminal, no monospace.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `assets/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `assets/theme.js` | Applies the saved theme before first paint (loaded in `<head>`) |
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, footer year |
| `favicon.svg` | Violet server rack tab icon with pink LEDs, also used on the repo index card |

## Content sources

Only facts from his LinkedIn profile (read 23 Dec 2026): headline, location, About, experience, education, the 8 licenses and certifications, skills and the one recommendation he received. Nothing invented.

- **About:** the opening line and the "My mission?" paragraph are quoted as written. His list of technologies became the Toolkit cards. "(optional, depending on your focus)" after Docker was left out, and "nearly one year of experience" was not used because it is out of date.
- **Experience:** LinkedIn has no role descriptions, only dates and linked skills. Each role shows the skills LinkedIn links to it.
- **Skills:** his 52 skills, grouped. Duplicates were merged ("windwos server", and إدارة الأنظمة = System administration). RHCE and RHCSA are on his skills list but not under certifications, so the page leaves them out to avoid reading as certified.
- **Recommendation:** the one he received, from Ahmed Khaled (8 Apr 2024), quoted as written.
- **Contact:** LinkedIn only. His email and phone are visible only to his LinkedIn connections, so they are not on this public page. Add them only if he asks.
- **Not used:** his profile photo and the featured resume PDF (Sep 2024).

## How to change things

- **New job:** add an `<li class="step step-4 step-now">` at the end of `.steps` in `#experience`, remove `step-now` from the old one, and give `.step-4 .step-bar` a taller height and a colour in `assets/style.css` (desktop) plus a wider width (phone rules).
- **New certificate:** add a `<tr>` to `.cert-table` and update the count in the key figures.
- **Contact details or photo:** add them to `#contact` / the hero. Keep the CSP in mind (images must be local files).
- **Colors:** edit the variables at the top of `assets/style.css` (the light block and both dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags.
- The theme choice is saved in `localStorage` under `baher-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
