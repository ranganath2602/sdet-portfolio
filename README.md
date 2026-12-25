# Ranganath L — SDET / QA Portfolio

A single-page portfolio site (dark developer / terminal theme). Pure **HTML + CSS + vanilla JS** —
no framework, no build step.

```
sdet-portfolio/
├── index.html      # all content & structure
├── styles.css      # theme, layout, responsive rules
├── script.js       # terminal typing animation, nav, scroll reveals
├── netlify.toml     # Netlify config (publish dir + headers)
└── README.md
```

## Preview locally

Just open `index.html` in a browser, or serve it:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy to Netlify

**Option A — connect a Git repo (recommended, gives auto-deploys):**

1. Push this folder to its own GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/ranganath2602/sdet-portfolio.git
   git push -u origin main
   ```
2. On [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** →
   pick the repo. Build command: *(leave blank)*. Publish directory: `.`
3. Every push to `main` redeploys automatically.

**Option B — drag & drop (fastest, no Git):**

Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `sdet-portfolio` folder in.

**Option C — Netlify CLI:**

```bash
npm i -g netlify-cli
netlify deploy --prod
```

## Custom domain

In Netlify: **Site settings → Domain management** to add a custom domain, or rename the free
`*.netlify.app` subdomain.

## Editing content

All text lives in `index.html`. To update the downloadable resume, replace `Ranganath_L_SDET.pdf` in this
folder (linked in the navbar and `.hero__cta`):

```html
<a href="Ranganath_L_SDET.pdf" class="btn btn--ghost" download="Ranganath_L_SDET.pdf">Resume ↓</a>
```

## Notes

- The **Trello Boards (Cypress)** project links to `github.com/ranganath2602/...`. That repo currently
  lives under a different account — transfer/mirror it there so the link resolves.
- Colors are CSS variables at the top of `styles.css` (`--cyan`, `--green`, etc.) — change them in one
  place to re-theme.