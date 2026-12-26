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
| `assets/main.js` | Theme toggle, mobile menu, scroll reveal, count-up key figures, footer year |
| `favicon.svg` | Violet server rack tab icon with pink LEDs, also used on the repo index card |
| `img/share.png` | 1200×630 link-preview card (LinkedIn, WhatsApp, X) in the hero's colours and wording |
| `img/apple-touch-icon.png`, `img/icon-192.png`, `img/icon-512.png` | Home-screen icons, drawn from `favicon.svg` |
| `site.webmanifest` | Name, colours and icons for "Add to home screen" |
| `sitemap.xml` | One-URL sitemap to submit in Google Search Console |

## Content sources

Only facts from his LinkedIn profile (read 23 Dec 2026): headline, location, About, experience, education, the 8 licenses and certifications, skills and the one recommendation he received. Nothing invented.

- **About:** the opening line and the "My mission?" paragraph are quoted as written. His list of technologies became the Toolkit cards. "(optional, depending on your focus)" after Docker was left out, and "nearly one year of experience" was not used because it is out of date.
- **Experience:** LinkedIn has no role descriptions, only dates and linked skills. Each role shows the skills LinkedIn links to it.
- **Skills:** his 52 skills, grouped. Duplicates were merged ("windwos server", and إدارة الأنظمة = System administration). RHCE and RHCSA are on his skills list but not under certifications, so the page leaves them out to avoid reading as certified.
- **Recommendation:** the one he received, from Ahmed Khaled (8 Apr 2024), quoted as written.
- **Contact:** LinkedIn only. His email and phone are visible only to his LinkedIn connections, so they are not on this public page. Add them only if he asks.
- **Not used:** his profile photo and the featured resume PDF (Sep 2024).

## Search, link previews and print (23 Dec 2026)

- **Head tags:** canonical URL, `robots`, light/dark `theme-color`, Open Graph and X card tags pointing at `img/share.png`.
- **Structured data:** a `ProfilePage` with a `Person` (job, employer, university, city, LinkedIn, skills), built only from facts on the page. It's a JSON data block, not run as script, so the CSP doesn't need to allow it.
- **Print:** `@media print` at the end of `style.css` gives a black-on-white CV without the header, rack or animation, and prints the LinkedIn address after the button.
- **Redrawing the PNGs:** the share card was an HTML copy of the hero rendered at 1200×630 in headless Chrome, then reduced to 128 colours with Pillow. The icons are `favicon.svg` rendered at 180, 192 and 512 px on the violet background. Redraw `share.png` when his job title or headline changes.

## Animation (23 Dec 2026)

All motion is CSS (`transform` and `opacity` only) plus one small count-up in `main.js`. Nothing is loaded from outside.

- **Hero:** the text slides up line by line, with no fade, so it paints at once and the Largest Contentful Paint score stays the same. Keep it that way: fading the hero text in from `opacity: 0` delayed LCP from 1.1 s to 1.5 s in testing.
- **Rack:** the frame rises in, each unit slides into its slot one after another, each LED blinks on its own rhythm (the Microsoft 365 one blinks "busy"), and the SQL Server vents scroll.
- **Key figures:** 3, 8 and 52 count up from 0 the first time they show. The real numbers stay in the HTML (`data-count`), so search engines and visitors without JavaScript see them.
- **Sections:** each section fades up as it scrolls into view, then its rows (toolkit, certificates, skill groups) follow one after another. Career step bars grow up from the floor.
- **Hover:** buttons lift onto the same hard shadow the rack uses, the BS mark tilts, certificate rows tint.
- **Reduced motion:** with the device set to reduce motion, none of this runs (the CSS sits inside `prefers-reduced-motion: no-preference`, and `main.js` skips the reveal and count-up), and the page is simply shown.
- **Without JavaScript:** nothing is hidden. Only `main.js` adds the `js-reveal` class that hides sections before they reveal.

## How to change things

- **New job:** add an `<li class="step step-4 step-now">` at the end of `.steps` in `#experience`, remove `step-now` from the old one, and give `.step-4 .step-bar` a taller height and a colour in `assets/style.css` (desktop) plus a wider width (phone rules).
- **New certificate:** add a `<tr>` to `.cert-table` and update the count in the key figures (both the text and `data-count`).
- **Contact details or photo:** add them to `#contact` / the hero. Keep the CSP in mind (images must be local files).
- **New job or headline:** also update the description, Open Graph/X tags, the JSON-LD `jobTitle`/`worksFor`, `sitemap.xml` `lastmod`, and redraw `img/share.png`.
- **Colors:** edit the variables at the top of `assets/style.css` (the light block and both dark blocks), and `theme-color` in `index.html` and `site.webmanifest`.

## Gotchas

- The CSP is `default-src 'none'` with each kind of file allowed one by one, and no `'unsafe-inline'`. Don't add inline `<script>`, `style=""` attributes or `onclick`. Put code in `assets/`.
- GitHub Pages can't send HTTP headers, so the CSP and referrer policy are meta tags. HSTS, frame-ancestors/X-Frame-Options and cache lifetimes need a host that sends headers (Cloudflare Pages or Netlify `_headers`).
- `robots.txt` only works at the root of `ahmedelbedfy.github.io`, which isn't this repo.
- The theme choice is saved in `localStorage` under `baher-theme`.

## Visitor stats

- GoatCounter visitor stats (Dec 2026): one script tag at the end of `index.html`, counted in ahmedelbedfy.goatcounter.com. The CSP allows only `https://gc.zgo.at` (script) and `https://ahmedelbedfy.goatcounter.com` (connect, img) for it. To remove, delete the tag and those CSP entries.
- Athar visitor stats (Dec 2026): one account script tag right after the GoatCounter one. The CSP allows `https://athar.ahmed-khaled-hussain.workers.dev` in `script-src` (`a.js`) and `connect-src` (the count).
