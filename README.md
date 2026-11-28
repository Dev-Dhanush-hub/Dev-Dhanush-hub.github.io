# dev-dhanush-hub.github.io

Personal portfolio of **Dhanush Srinivas**, M.S. Computer Science at UT Arlington.

**Live:** https://dev-dhanush-hub.github.io/

The visual direction is *an engineer's command center*: a deep-space base, motorsport telemetry details and an athletic stats layer, all sitting on a serious technical foundation.

---

## Tech stack

- Plain **HTML + CSS + JavaScript**, with no framework, no build step and no runtime dependencies
- Content lives in **one file** (`config.js`) and is rendered by `js/main.js`
- Fonts: Chakra Petch (display) and JetBrains Mono (metadata), self-hosted as WOFF2 (SIL OFL)
- Visuals are drawn with canvas/SVG/CSS (starfield, orbits, telemetry), so there are no stock images
- An image pipeline (`tools/optimize-images.py`, Pillow) produces WebP files and the `assets/media.js` manifest
- Hosted free on **GitHub Pages**

```
index.html              page shell, SEO / Open Graph / JSON-LD
config.js               ← ALL CONTENT: projects, timeline, stack, about, links
js/main.js              renderer + interactions (palette, race mode, starfield…)
css/styles.css          design system (tokens at the top)
assets/
  media.js              AUTO-GENERATED image manifest
  img/                  favicon, icons, og-image.png
  projects/ personal/ … optimised WebP images
_source/                original images (personal folders are git-ignored)
tools/optimize-images.py
404.html  robots.txt  sitemap.xml  site.webmanifest  .nojekyll
```

## Run locally

Any static server works. Opening `index.html` directly from disk also works.

```bash
python -m http.server 8000
# → http://localhost:8000
```

## Update content

Everything is in **`config.js`**:

| To change… | Edit |
|---|---|
| Headline / summary | `hero` |
| Add or reorder projects | `projects` (set `featured: true` for the wide treatment) |
| Experience, education, hackathons | `timeline` (use `type: "work"` for jobs/internships) |
| Skills | `stack` (only list tools you've actually used) |
| About text | `about` |
| Email / resume | `links` |

### Add your resume
1. Save the PDF as `assets/resume.pdf`
2. In `config.js`, set `links.resume: "assets/resume.pdf"`

Every Resume button then downloads the PDF, and a Resume row is added to Contact.
Until then, the Resume buttons point to LinkedIn.

### Add photos
1. Drop the originals into the matching folder:
   - `_source/personal/profile.jpg`, used in the hero
   - `_source/personal/graduation.jpg`, used in About
   - `_source/motorsport/…`, `_source/sports/…`, `_source/space/…`
2. Run `pip install pillow` once, then:
   ```bash
   python tools/optimize-images.py
   ```
   This fixes rotation, **strips EXIF/GPS metadata**, writes 480/960/1600px WebP files to `assets/`, and regenerates `assets/media.js`.
3. Reference images by `"folder/filename"` in `config.js`. `hero.photo: "personal/profile"` is already wired up. For the interest cards, set e.g. `photo: "motorsport/rally-01"` and add a `photoAlt`.

An image that isn't in `assets/media.js` is skipped and a drawn visual is shown instead, so the site never displays a broken image.

## Deploy (GitHub Pages)

This repo is a *user site* (`<username>.github.io`), so it is served from the root.

1. Push to `main`.
2. In the repo, open **Settings → Pages → Build and deployment** and choose **Source: Deploy from a branch** → `main` / `(root)`.
3. Wait about a minute, then visit https://dev-dhanush-hub.github.io/

`.nojekyll` is included so Pages serves the files exactly as they are.

## Easter eggs

- **Ctrl / ⌘ + K**: command palette (navigate, open links, toggle theme, race mode, Mission Control)
- **Race** button in the nav: switches the accent to telemetry yellow and adds track markings
- **Mission Control** (from the palette): live readouts for the current browser session
- **↑ ↑ ↓ ↓ ← → ← → B A**: you'll see

All motion respects `prefers-reduced-motion`.

## Credits

Structure and single-config content model adapted from
[portfolio-starter-kit](https://github.com/Christian-Y-Wu/portfolio-starter-kit) by Christian Y. Wu (MIT).
See `LICENSE`.
