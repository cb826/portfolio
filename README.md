# COS 106 Student Portfolio — Timi Obitunwase

A multi-page student portfolio and academic management website built with plain HTML5, CSS3, and vanilla JavaScript. No frameworks, no build step — open `index.html` and it works.

---

## How to preview locally

### Option A — Just open the file (simplest)
Double-click `index.html` or drag it into any modern browser (Chrome, Firefox, Edge, Safari).
Everything uses relative paths, so all pages and assets will load correctly.

> **Note on video:** The demo video on the About page loads from MDN's public CDN. You need an internet connection to play it; the poster image (`assets/poster.svg`) shows offline.

### Option B — Local dev server (recommended to avoid any CORS quirks)
If you have Node.js installed:
```bash
npx serve .
```
Then open `http://localhost:3000` in your browser.

Or with Python:
```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

---

## What you need to customise

Work through each item below. The file and approximate line number are noted for each.

### 1. Your name
| File | What to change |
|------|---------------|
| `index.html` line 8 | `<title>` tag — replace "Timi Obitunwase" |
| `index.html` line 37 | Brand / logo text in `<header>` |
| `index.html` line 71 | `<h1>` hero name — first name and surname |
| `index.html` line 72 | Hero subtitle / title line |
| `about.html` line 8 | `<title>` tag |
| `about.html` line 37 | Brand in `<header>` |
| `projects.html`, `planner.html`, `contact.html` | Same header brand on each page |
| Every `<footer>` | The `<span>` next to the copyright year |

### 2. Your photo
Replace `assets/avatar.svg` with your own image (JPG or PNG recommended).
Update the `src` attribute and `alt` text in `index.html` around line 64.
The image is displayed at `300×300px` in a circle — a square photo crops cleanly.

### 3. Bio and professional summary
| File | Line | What to change |
|------|------|----------------|
| `index.html` | ~75 | Hero bio paragraph |
| `index.html` | ~120 | "Who I Am" section paragraphs |
| `about.html` | ~72 | Career aspirations card text |

### 4. Education timeline (`about.html` ~60)
Each `.timeline-item` has a `.timeline-year`, `.timeline-title`, and a description paragraph.
Replace the three items with your own schools, years, and achievements.

### 5. Academic results table (`about.html` ~160)
The `<tbody>` rows contain: course code, course title, units, score, grade.
Replace all eight rows with your real courses and results.

### 6. Technical skills (`about.html` ~110)
Each `.skill-item` has a `--target-width` CSS variable that controls the bar fill width.
Change the percentage values (e.g. `style="--target-width: 90%;"`) and the skill names to match your own.

### 7. Projects (`projects.html` ~55 and `index.html` ~145)
Replace the three `<article class="project-card">` blocks with your own projects.
For each card update: title, description, tag list, thumbnail image, and the href values for "Live Demo" and "Source Code".

Also update `assets/proj1.svg`, `assets/proj2.svg`, `assets/proj3.svg` — or swap them for real screenshots (PNG/JPG).

### 8. Contact details (`contact.html` ~100 and all footers)
| Location | What to change |
|----------|---------------|
| `contact.html` contact info card | Email, location, university name |
| `contact.html` social links | href values for GitHub, LinkedIn |
| All footers (every page) | Email href in the Email social link |

### 9. Stat strip (`index.html` ~85)
Update the five stat values (Level, Projects, Semesters, Focus Area, GPA) to match your own.

### 10. Favicon
Replace `assets/favicon.svg` with your own icon. It shows in the browser tab.

---

## Hosting

### Option A — Vercel (recommended, easiest)

1. Push to GitHub:
```bash
cd path/to/Portfolio
git init
git add .
git commit -m "Initial commit — COS 106 portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **"Add New → Project"**.
3. Import your repository.
4. Leave all settings as defaults (framework: **Other**, output directory: blank).
5. Click **Deploy**. Vercel gives you a live URL instantly.

### Option B — GitHub Pages

1. Push to GitHub as above (same commands).
2. On GitHub, go to your repo → **Settings → Pages**.
3. Under "Source", choose **Deploy from a branch** → `main` → `/ (root)`.
4. Click **Save**. Your site will be live at `https://YOUR_USERNAME.github.io/portfolio/` within a minute.

---

## File structure
```
Portfolio/
├── index.html          Homepage
├── about.html          About Me (timeline, skills, table, video)
├── projects.html       Projects grid
├── planner.html        Interactive task planner
├── contact.html        Contact form with validation
├── css/
│   └── style.css       Single external stylesheet (all pages)
├── js/
│   ├── main.js         Nav toggle, scroll reveal, footer year
│   ├── planner.js      Task manager (localStorage)
│   └── contact.js      Form validation
└── assets/
    ├── avatar.svg      Student portrait placeholder
    ├── proj1.svg       Project 1 thumbnail
    ├── proj2.svg       Project 2 thumbnail
    ├── proj3.svg       Project 3 thumbnail
    ├── poster.svg      Video poster image
    └── favicon.svg     Browser tab icon
```
