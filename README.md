# Client Sites

Websites I built for clients. So far: three one-page personal websites for HR professionals, built in 2024. Each site lives in its own folder, with its own design, and keeps its full commit history from the original repo.

**Live index:** https://ahmedelbedfy.github.io/client-sites/

| Site | Who it's for | Live | Code | Built |
|------|--------------|------|------|-------|
| Ahmed Amr | Human Resources Recruiter | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amr/) | [`ahmed-amr/`](ahmed-amr) | Sep to Oct 2024 |
| Mahmoud Salah Taman | HR Business Partner | [Open](https://ahmedelbedfy.github.io/client-sites/mahmoud-taman/) | [`mahmoud-taman/`](mahmoud-taman) | Sep to Oct 2024 |
| Ahmed Amer | Senior Talent Acquisition Specialist | [Open](https://ahmedelbedfy.github.io/client-sites/ahmed-amer/) | [`ahmed-amer/`](ahmed-amer) | Aug to Sep 2024, rebuilt Dec 2026 |

## What's in each site

- **Ahmed Amr:** about, why join the team, current job openings, team testimonials and contact. Built as a recruiting page with an animated scroll-down cue.
- **Mahmoud Salah Taman:** about, professional experience, services, skills and certifications, and colleague testimonials, with scroll animations.
- **Ahmed Amer:** rebuilt in Dec 2026 from his LinkedIn profile. About, expertise, freelance services, a career path chart and timeline (2019 to now), education and certifications, hiring focus, recommendations and contact. Light, dark and auto themes, no frameworks, strict Content-Security-Policy. See [`ahmed-amer/NOTES.md`](ahmed-amer/NOTES.md).

## Tech

Plain HTML, CSS and a little JavaScript. No build step and no dependencies, so each folder can be opened straight in a browser or served by any static host.

## Structure

```
client-sites/
├── index.html          # Index page linking to the three sites
├── favicon.svg
├── ahmed-amr/          # was the amr-v1 repo
├── mahmoud-taman/      # was the Taman-v1 repo
└── ahmed-amer/         # was the HR-landing-page-v2 repo
```

## Run locally

Open any folder's `index.html` in a browser, or serve the whole repo:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## History

These sites started as three separate repos (`amr-v1`, `Taman-v1`, `HR-landing-page-v2`). They were brought together here with `git subtree`, so every original commit is still in this repo's log.

---

Built by [Ahmed Khaled](https://ahmedelbedfy.github.io/me/).
