# Client Sites

Websites I built for clients. So far: three one-page personal websites for HR professionals, first built in 2024, and a CV site for an AI architect. Each site lives in its own folder, with its own design, and keeps its full commit history from the original repo.

**Live index:** https://ahmedelbedfy.github.io/client-sites/

| Site | Who it's for | Live | Code | Built |
|------|--------------|------|------|-------|
| Ahmed Amr | Recruitment Specialist and Trainer | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amr/) | [`ahmed-amr/`](ahmed-amr) | Sep to Oct 2024, rebuilt Dec 2026 |
| Mahmoud Salah Taman | HR Business Partner | [Open](https://ahmedelbedfy.github.io/client-sites/mahmoud-taman/) | [`mahmoud-taman/`](mahmoud-taman) | Sep to Oct 2024 |
| Ahmed Amer | Senior Talent Acquisition Specialist | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amer/) | [`ahmed-amer/`](ahmed-amer) | Aug to Sep 2024, rebuilt Dec 2026 |
| Hisham El-Amir | AI Architect at Dubai Police | [Open](https://ahmedelbedfy.github.io/client-sites/hisham-elamir/) | [`hisham-elamir/`](hisham-elamir) | Rebuilt Dec 2026 |

## What's in each site

- **Ahmed Amr:** rebuilt in Dec 2026 from his LinkedIn profile. About, what he does, a two-lane career chart and timeline (2017 to now), the Canadian Chamber HR Diploma, education, skills and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`ahmed-amr/NOTES.md`](ahmed-amr/NOTES.md).
- **Mahmoud Salah Taman:** about, professional experience, services, skills and certifications, and colleague testimonials, with scroll animations.
- **Ahmed Amer:** rebuilt in Dec 2026 from his LinkedIn profile. About, expertise, freelance services, a career path chart and timeline (2019 to now), education and certifications, hiring focus, recommendations and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`ahmed-amer/NOTES.md`](ahmed-amer/NOTES.md).
- **Hisham El-Amir:** one-page CV rebuilt in Dec 2026 from his LinkedIn profile. Career timeline (2016 to now), skills, publications, Leanpub books, projects, education, certifications and recommendations. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. Moved here from `frontend-portfolio/client-work/hisham-simple-cv`. See [`hisham-elamir/NOTES.md`](hisham-elamir/NOTES.md).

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
└── hisham-elamir/      # was frontend-portfolio/client-work/hisham-simple-cv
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
