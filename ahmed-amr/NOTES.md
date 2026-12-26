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
| `favicon.svg`, `images/favicon.ico`, `images/apple-touch-icon.png`, `images/icon-192.png`, `images/icon-512.png` | Blue "A." tab icon, also used on the repo index card, plus home-screen copies for iPhone, Android and the manifest |
| `images/share.png` | 1200×630 link-preview card (LinkedIn, WhatsApp, X) in the site's colours and wording |
| `site.webmanifest` | Name, colours and icons for "Add to home screen" |
| `sitemap.xml` | One-URL sitemap to submit in Google Search Console |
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

## Search, link previews and print (24 Dec 2026)

Brought up to the same standard as the Hisham and Baher sites (23 Dec 2026).

- **Head tags:** canonical URL, `robots`, light/dark `theme-color`, Open Graph and X card tags pointing at `images/share.png` (absolute URLs, because link-preview bots need them).
- **Structured data:** a `ProfilePage` with the `Person` inside, built only from facts on the page. Check it with Google's Rich Results Test after a change.
- **If something on the page changes** (job, title, description): update the `<title>`, `description`, `og:`/`twitter:` text, the JSON-LD (`jobTitle`, `worksFor`, `description`, `dateModified`), `sitemap.xml` `lastmod`, and redraw `images/share.png`.
- **Redrawing the PNGs:** they were drawn with a Pillow script that copies `favicon.svg` shape by shape (Inter font for the card text). Any tool works; keep 1200×630 for the share card and 192/512 px for the icons. `apple-touch-icon.png` was already there and was left as it was.
- **robots.txt:** GitHub Pages reads it only at the root of `ahmedelbedfy.github.io`, which is not this repo, so there is none here. Submit `sitemap.xml` in Search Console instead.
- **Print:** `@media print` at the end of `assets/style.css` gives a black-on-white CV without the header and buttons, and prints the contact link addresses.

## Accessibility (24 Dec 2026)

- The light-theme blue for text, buttons and the start of the hero gradient is `#1a69aa` (was `#1e72b8` / `#2483cb`), so white hero text, button labels and the small chip notes pass WCAG AA (4.5:1). The tab icon keeps `#2483cb`. The contact kicker is 90% white for the same reason.
- The brand link's accessible name is now its visible text (no separate `aria-label`).

## Gotchas

- The CSP is `default-src 'none'` with each kind of file allowed one by one (`manifest-src 'self'` is there for the manifest), and no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors`, HSTS and cache lifetimes need a host that sends headers.
- If Google Analytics is removed, also drop the Google hosts from the CSP.
- The theme choice is saved in `localStorage` under `amr-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
- Athar visitor stats (Dec 2026): one account script tag right after the GoatCounter one. The CSP allows `https://athar.ahmed-khaled-hussain.workers.dev` in `script-src` (`a.js`) and `connect-src` (the count).
