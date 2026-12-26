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
| `favicon.svg`, `images/favicon.ico`, `images/apple-touch-icon.png`, `images/icon-192.png`, `images/icon-512.png` | Navy and gold "MT" tab icon, plus home-screen copies for iPhone, Android and the manifest |
| `images/share.png` | 1200×630 link-preview card (LinkedIn, WhatsApp, X) in the site's colours and wording |
| `site.webmanifest` | Name, colours and icons for "Add to home screen" |
| `sitemap.xml` | One-URL sitemap to submit in Google Search Console |
| `images/mahmoud-taman.jpg`, `images/mahmoud-taman-480.jpg` | Photo (full size for link previews, 480 px for the page) |
| `images/taman.png` | Taman Careers logo. Keep the file name: the repo index page links it |

## Content sources

Only facts from his LinkedIn profile (read 22 Dec 2026): headline, About, services, experience, education, licenses and certifications, skills, languages and volunteering. Duties are shortened in plain words. He has no received recommendations on LinkedIn, so the page has no testimonials. Nothing invented.

Kept from the 2024 page without a LinkedIn match: the Facebook link, the Taman Careers WhatsApp group and the Google Analytics property.

## How to change things

- **New job:** add an `<li class="tl-item">` at the top of `.timeline` (move `current` to it), and a `.chart-row` at the top of `.career-chart` with `data-start` / `data-end` as `YYYY-MM` (or `now`). Change the old role's `now` to its end month. If the chart needs more years, raise `data-to` on `.career-chart` and add a `.tick`.
- **New certification:** add an `<li>` to `.cert-list`, newest first.
- **Colors:** edit the variables at the top of `style.css` (the light block and the two dark blocks).

## Search, link previews and print (24 Dec 2026)

Brought up to the same standard as the Hisham and Baher sites (23 Dec 2026).

- **Head tags:** canonical URL, `robots`, light/dark `theme-color`, Open Graph and X card tags pointing at `images/share.png` (absolute URLs, because link-preview bots need them).
- **Structured data:** a `ProfilePage` with the `Person` inside, built only from facts on the page. Check it with Google's Rich Results Test after a change.
- **If something on the page changes** (job, title, description): update the `<title>`, `description`, `og:`/`twitter:` text, the JSON-LD (`jobTitle`, `worksFor`, `description`, `dateModified`), `sitemap.xml` `lastmod`, and redraw `images/share.png`.
- **Redrawing the PNGs:** they were drawn with a Pillow script that copies `favicon.svg` shape by shape (Inter font for the card text). Any tool works; keep 1200×630 for the share card and 192/512 px for the icons. `apple-touch-icon.png` was already there and was left as it was.
- **robots.txt:** GitHub Pages reads it only at the root of `ahmedelbedfy.github.io`, which is not this repo, so there is none here. Submit `sitemap.xml` in Search Console instead.
- **Print:** `@media print` at the end of `assets/style.css` gives a black-on-white CV without the header and buttons, and prints the contact link addresses.

## Accessibility (24 Dec 2026)

- Small gold text (kickers, company names, tags, stats) uses `--gold-text`, a darker gold (`#7f6119`) in the light theme so it passes WCAG AA (4.5:1). `--gold` stays for lines, borders and dots. Links use the same darker gold.
- The brand link's accessible name is now its visible text (no separate `aria-label`).
- The hero portrait loads with `fetchpriority="high"`, since it is the largest thing on first paint. When printing, the "Show all duties" lists are opened.

## Gotchas

- The CSP is `default-src 'none'` with each kind of file allowed one by one (`manifest-src 'self'` is there for the manifest), and no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. `frame-ancestors`, HSTS and cache lifetimes need a host that sends headers.
- If Google Analytics is removed, also drop the Google hosts from the CSP.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
- Athar visitor stats (Dec 2026): one account script tag right after the GoatCounter one. The CSP allows `https://athar.ahmed-khaled-hussain.workers.dev` in `script-src` (`a.js`) and `connect-src` (the count).
