# Nile River Incorporation — Website

Static website for **Nile River Incorporation** — fisheries, agriculture and livestock development across Ethiopia and South Sudan.

**Harvesting Nature. Growing Prosperity.**

No build step, no dependencies, no framework. Every page is plain HTML, one shared stylesheet and one shared script.

---

## 1. Open the project in Visual Studio Code

1. Download and unzip `nile-river-incorporation-website.zip`.
2. Open VS Code → **File → Open Folder…** → select the unzipped **`nile-river-incorporation`** folder (the one that contains `index.html`).
3. Install the **Live Server** extension (Ritwick Dey) from the Extensions panel (`Ctrl+Shift+X`, search "Live Server").
4. In the Explorer, right-click **`index.html`** → **Open with Live Server**.
   The site opens at `http://127.0.0.1:5500` and reloads automatically when you save a file.

### Run it without VS Code

Any static file server works:

```bash
# Python 3
python3 -m http.server 8000     # then open http://localhost:8000

# Node.js
npx serve .
```

Double-clicking `index.html` also opens it, but a local server is better for testing relative paths and the forms.

---

## 2. Push the project to GitHub

### Option A — GitHub CLI (fastest)

```bash
cd nile-river-incorporation
git init
git add .
git commit -m "Nile River Incorporation website"
git branch -M main
gh repo create nile-river-incorporation --public --source=. --push
```

### Option B — create the repo on github.com first

1. On GitHub: **New repository** → name it `nile-river-incorporation` → **do not** add a README, .gitignore or licence (they are already in this folder) → **Create repository**.
2. Then, in the project folder:

```bash
git init
git add .
git commit -m "Nile River Incorporation website"
git branch -M main
git remote add origin https://github.com/<your-account>/nile-river-incorporation.git
git push -u origin main
```

### Publish it with GitHub Pages

**Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save.**
The site goes live at `https://<your-account>.github.io/nile-river-incorporation/` within a minute or two. Pure static files — nothing to build.

> `.gitignore` already excludes `*.zip`, `.vscode/`, `node_modules/` and OS clutter, so the repository stays source-only.

---

## 3. Folder structure

```
nile-river-incorporation/
├── index.html              Home
├── about.html              About Us
├── mission.html            Our Mission & Vision
├── fisheries.html          Nile River Fisheries
├── agriculture.html        Nile River Agricultural Development
├── livestock.html          Nile River Livestock Development
├── sustainability.html     Sustainability
├── community.html          Community Impact
├── investment.html         Investment & Partnerships (+ inquiry form)
├── products.html           Our Products (+ quotation request form)
├── careers.html            Careers (+ online application with résumé upload)
├── contact.html            Contact Us (+ general, investment, quotation forms)
├── gallery.html            Photo & video gallery
├── news.html               News & company announcements
├── styles.css              Shared design system (brand palette, layout, responsive)
├── main.js                 Navigation, hero slideshow, language switcher, form validation
├── README.md               This file
├── LICENSE                 MIT (code) — brand assets remain the company's property
├── .gitignore
└── images/
    ├── logo-full.png                 Corporate logo (from the brief)
    ├── logo-full-transparent.png     Transparent lockup for letterheads / social
    ├── favicon-64.png                Favicon
    ├── apple-touch-icon.png          iOS home-screen icon
    ├── og-image.png                  Open Graph share image (1200×630)
    ├── hero-1.jpg … hero-3.jpg       Hero slideshow / section photography
    └── river-1.jpg, fish-1.jpg, fish-2.jpg, grain-1.jpg, cattle-1.jpg
```

---

## 4. Where to edit what

| I want to change… | Edit this |
|---|---|
| Page text | the relevant `.html` file — each page is self-contained |
| Colours, spacing, typography | `styles.css` — variables in `:root`, then component rules |
| Navigation links | the `<nav id="site-nav">` block in each page's header (repeated on all 14 pages) |
| Hero slideshow | the `.hero-slide` divs in `index.html`; timing is `6000` ms in `main.js` |
| Images | drop replacements into `images/` keeping the same filenames |
| Language labels | `STRINGS` in `main.js` |

### Brand palette

| Colour | Hex |
|---|---|
| Nile Blue | `#062653` |
| Emerald Green | `#176B36` |
| Harvest Gold | `#D9A526` |
| Pure White | `#FFFFFF` |

Defined once as CSS custom properties at the top of `styles.css`.

---

## 5. Forms — important

The forms (general inquiry, investment & partnership, product quotation, careers application with résumé upload) **validate in the browser only**. This is a static build with no server, so nothing is sent or stored, and each form says so on screen.

To make them live, give each `<form>` an `action` and `method` pointing at an endpoint you control (your own backend or a form service), and remove the client-only `data-validate` handler in `main.js`. Résumé uploads need a secure server-side endpoint — do not collect them client-side only.

## 6. Language options

The header has an EN / አማ / Nuer switcher. It translates the navigation labels only (stored in `STRINGS` in `main.js`). Full page translation needs approved translated content for each page — the brief requires that before publication.

---

## 7. Pre-launch checklist (from the brief)

- [ ] Confirm the registered company name: NILE RIVER INCORPORATION.
- [ ] Verify operating licences and confirmed fisheries, agriculture and livestock activities.
- [ ] Confirm office addresses, business telephone/WhatsApp, corporate email.
- [ ] Confirm available product categories and approved translations.
- [ ] Test every form, navigation tab and mobile layout; company approval of final content.

## 8. Notes on content

- Only confirmed operations, products, locations and licences are published. Office addresses, telephone and email are marked "to be confirmed" rather than invented.
- Livestock is presented as **proposed** development, per the brief.
- Product categories are labelled as proposed, per the brief.
- Photography is illustrative stock imagery; replace with company-approved photography before launch.
