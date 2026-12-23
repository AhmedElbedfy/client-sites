# Baher Sallam site: notes

One-page personal site for Baher Sallam (IT system administrator, Giza). Built in December 2026 from his LinkedIn profile. Plain HTML, CSS and JavaScript, no build step, no analytics.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `assets/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `assets/theme.js` | Applies the saved theme before first paint (loaded in `<head>`) |
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, career chart placement, footer year |
| `favicon.svg` | Dark terminal tab icon (`>` prompt and a "B"), also used on the repo index card |

## Content sources

Only facts from his LinkedIn profile (read 23 Dec 2026): headline, location, About, experience, education, the 8 licenses and certifications, skills and the one recommendation he received. Nothing invented.

- **About:** the opening line and the "My mission?" paragraph are quoted as written. His list of technologies became the Toolkit cards. "(optional, depending on your focus)" after Docker was left out, and "nearly one year of experience" was not used because it is out of date.
- **Experience:** LinkedIn has no role descriptions, only dates and linked skills. Each role shows the skills LinkedIn links to it.
- **Skills:** his 52 skills, grouped. Duplicates were merged ("windwos server", and إدارة الأنظمة = System administration). RHCE and RHCSA are on his skills list but not under certifications, so the page leaves them out to avoid reading as certified.
- **Recommendation:** the one he received, from Ahmed Khaled (8 Apr 2024), quoted as written.
- **Contact:** LinkedIn only. His email and phone are visible only to his LinkedIn connections, so they are not on this public page. Add them only if he asks.
- **Not used:** his profile photo and the featured resume PDF (Sep 2024).

## How to change things

- **New job:** add an `<li class="job">` at the top of `.timeline` in `#experience` and move `job--current` to it. In the career chart, add a `.chart-row` with a `<span class="seg ...">` whose `data-start` / `data-end` are `YYYY-MM` (or `now`), and change the old role's `data-end="now"` to its end month.
- **New certificate:** add an `<article class="cred-card">` to `.cred-grid` and update the count in the hero stats.
- **Contact details or photo:** add them to `#contact` / the hero. Keep the CSP in mind (images must be local files).
- **Colors:** edit the variables at the top of `assets/style.css` (the light block and both dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags.
- The theme choice is saved in `localStorage` under `baher-theme`.
