# Ahmed Amr site: notes

One-page personal site for Ahmed Amr (recruitment specialist and recruitment trainer, Cairo). Rebuilt in December 2026 from his LinkedIn profile. It replaces the 2024 Teleperformance recruiting page. Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
|------|--------------|
| `index.html` | All content and the Content-Security-Policy meta tag |
| `assets/style.css` | Styles, light/dark/auto theme variables, responsive rules |
| `assets/theme.js` | Applies the saved theme before first paint (loaded in `<head>`) |
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, career chart placement, footer year |
| `assets/analytics.js` | Google Analytics config (same property as the 2024 site) |
| `favicon.svg`, `images/favicon.ico`, `images/apple-touch-icon.png` | Blue "A." tab icon, also used on the repo index card |
| `images/A.png` | His A.AMR logo, shown in the hero and used as the share image |

## Content sources

Only facts from his LinkedIn profile (read 22 Dec 2026): About (quoted as written), experience, education, the Human Resources Diploma and its modules, skills and contact info. Nothing invented. His profile has no recommendations, so the page has none.

- His LinkedIn headline still says "Recruitment Specialist @ Teleperformance", but his experience shows TP ending in Nov 2025 and freelance work since then. The page follows the experience section.
- The 2024 page's email had a typo (`gmaiI.com` with a capital I). It is now `aamr7080@gmail.com`, as on LinkedIn.
- LinkedIn also lists `ahmedamr.site` as his website. It is not linked from the page.

## Removed from the 2024 page

- "Why join Teleperformance", the Customer Service Representative job listing and its Google Form: he no longer works at TP.
- The two team testimonials (Zaid Ashraf, Mohamed Alaa): not on his LinkedIn.
- The Google Drive share image and the old Netlify address in the meta tags.

## How to change things

- **New job:** add an `<li class="job">` at the top of `.timeline` in `#experience` and move `job--current` to it. In the career chart, add a `<span class="seg ...">` with `data-start` / `data-end` as `YYYY-MM` (or `now`), and move `data-end="now"` off the old role.
- **New certificate:** add an `<article class="cred-card">` to `.cred-grid`.
- **Colors:** edit the variables at the top of `assets/style.css` (the light block and both dark blocks).

## Gotchas

- The CSP has no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors` and HSTS can't be set this way.
- If Google Analytics is removed, also drop the Google hosts from the CSP.
- The theme choice is saved in `localStorage` under `amr-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
