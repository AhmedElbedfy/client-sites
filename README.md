# Client Sites

Websites I built for clients. So far: three one-page personal websites for HR professionals, first built in 2024, a CV site for an AI architect and a personal site for an IT system administrator. Each site lives in its own folder, with its own design, and keeps its full commit history from the original repo.

**Live index:** https://ahmedelbedfy.github.io/client-sites/

| Site | Who it's for | Live | Code | Built |
|------|--------------|------|------|-------|
| Ahmed Amr | Recruitment Specialist and Trainer | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amr/) | [`ahmed-amr/`](ahmed-amr) | Sep to Oct 2024, rebuilt Dec 2026 |
| Mahmoud Salah Taman | Senior Talent Management Specialist | [Open](https://ahmedelbedfy.github.io/client-sites/mahmoud-taman/) | [`mahmoud-taman/`](mahmoud-taman) | Sep to Oct 2024, rebuilt Dec 2026 |
| Ahmed Amer | Senior Talent Acquisition Specialist | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amer/) | [`ahmed-amer/`](ahmed-amer) | Aug to Sep 2024, rebuilt Dec 2026 |
| Hisham El-Amir | AI Architect at Dubai Police | [Open](https://ahmedelbedfy.github.io/client-sites/hisham-elamir/) | [`hisham-elamir/`](hisham-elamir) | Rebuilt Dec 2026 |
| Baher Sallam | IT System Administrator at Miraco | [Open](https://ahmedelbedfy.github.io/client-sites/baher-sallam/) | [`baher-sallam/`](baher-sallam) | Dec 2026 |

## What's in each site

- **Ahmed Amr:** rebuilt in Dec 2026 from his LinkedIn profile. About, what he does, a two-lane career chart and timeline (2017 to now), the Canadian Chamber HR Diploma, education, skills and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`ahmed-amr/NOTES.md`](ahmed-amr/NOTES.md).
- **Mahmoud Salah Taman:** rebuilt in Dec 2026 from his LinkedIn profile. About, expertise, services, a career chart and timeline, credentials, the Taman Careers group and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`mahmoud-taman/NOTES.md`](mahmoud-taman/NOTES.md).
- **Ahmed Amer:** rebuilt in Dec 2026 from his LinkedIn profile. About, expertise, freelance services, a career path chart and timeline (2019 to now), education and certifications, hiring focus, recommendations and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`ahmed-amer/NOTES.md`](ahmed-amer/NOTES.md).
- **Hisham El-Amir:** one-page CV rebuilt in Dec 2026 from his LinkedIn profile. Career timeline (2016 to now), skills, publications, Leanpub books, projects, education, certifications and recommendations. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. Moved here from `frontend-portfolio/client-work/hisham-simple-cv`. See [`hisham-elamir/NOTES.md`](hisham-elamir/NOTES.md).
- **Baher Sallam:** built in Dec 2026 from his LinkedIn profile. A violet hero with pink buttons and a drawn server rack, toolkit, rising career steps (2023 to now), 8 certificates, grouped skills, education and a recommendation. Light, dark and auto themes, no frameworks, GoatCounter visitor count, strict Content-Security-Policy. Production pass and light animation (Dec 23): link-preview card, structured data, home-screen icons, sitemap, print layout, a rack that slots in with blinking LEDs, count-up figures and growing career steps, all off for reduced motion. See [`baher-sallam/NOTES.md`](baher-sallam/NOTES.md).

**Production pass (Dec 23 to 24, 2026):** every site now has a 1200×630 link-preview card, `ProfilePage` structured data, home-screen icons and a web manifest, a sitemap, a print layout, AA text contrast and a `default-src 'none'` Content-Security-Policy.

## Visitor stats

Every site here, and the index page, counts visits with **GoatCounter** in the same dashboard as Ahmed's own sites (<https://ahmedelbedfy.goatcounter.com>). Each site shows under its own path, for example `/client-sites/ahmed-amr/`.

- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots that say they are bots. A bot disguised as a normal browser can still be counted.
- **Content-Security-Policy:** each site's CSP allows only `script-src https://gc.zgo.at` and `connect-src`/`img-src https://ahmedelbedfy.goatcounter.com` on top of what it had.
- **Google Analytics:** Ahmed Amr, Ahmed Amer and Mahmoud Taman still send stats to their existing Google Analytics properties as before.
- **Remove:** delete the GoatCounter script tag at the end of the page and the GoatCounter entries in its CSP.

They also count visits with **Athar**, Ahmed's own cookie-less analytics app (<https://athar.ahmed-khaled-hussain.workers.dev>, sign in to see it), so he can show each client how their site does. The account script tag sits right after the GoatCounter tag, and visits show under the same paths.

- **Privacy:** no cookies, no unique IDs and no fingerprinting. The script only reads one local setting, `athar-ignore`, which stops counting in your own browser.
- **Content-Security-Policy:** each site's CSP allows `script-src` and `connect-src https://athar.ahmed-khaled-hussain.workers.dev`. The index page has no CSP.
- **Remove:** delete the Athar script tag at the end of the page and the Athar entries in its CSP.

## AI agent checks

Each site has an `llms.txt`, a short Markdown summary of the page for AI tools, written from the page's own content. Keep it in step when a page changes.

Lighthouse's agentic browsing checks read `llms.txt` and `/.well-known/ard.json` from inside the page, so each site's CSP also allows `connect-src 'self'` (this same site). Outside hosts stay blocked. Lighthouse looks for those files at the root of `ahmedelbedfy.github.io`, not in these folders, so both checks show as not applicable rather than passed.

## Tech

Plain HTML, CSS and a little JavaScript. No build step and no dependencies, so each folder can be opened straight in a browser or served by any static host.

## Structure

```
client-sites/
├── index.html          # Index page linking to the sites
├── favicon.svg
├── ahmed-amr/          # was the amr-v1 repo
├── mahmoud-taman/      # was the Taman-v1 repo
├── ahmed-amer/         # was the HR-landing-page-v2 repo
├── hisham-elamir/      # was frontend-portfolio/client-work/hisham-simple-cv
└── baher-sallam/       # new in Dec 2026
```

## Run locally

Open any folder's `index.html` in a browser, or serve the whole repo:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## History

The first three sites started as three separate repos (`amr-v1`, `Taman-v1`, `HR-landing-page-v2`). They were brought together here with `git subtree`, so every original commit is still in this repo's log. Hisham's site was copied in from `frontend-portfolio`, where its earlier history stays.

---

Built by [Ahmed Khaled](https://ahmedelbedfy.github.io/me/).
