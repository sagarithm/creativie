# Contributing to Creativie

Thank you for your interest in contributing to **Creativie**! Contributions of all kinds are welcome — from submitting new creative or event-based web pages to fixing bugs, improving accessibility, and refining documentation.

---

## Ways to Contribute

- **Add a New Page**: Build a self-contained creative experiment, interactive card, or event page using `_template/`.
- **Fix Bugs**: Resolve layout, browser compatibility, mobile responsiveness, or canvas rendering issues.
- **Improve Existing Pages**: Enhance animations, keyboard navigation, performance, or documentation.
- **Report Issues**: Open a [Bug Report](.github/ISSUE_TEMPLATE/bug-report.md) or [New Page Idea](.github/ISSUE_TEMPLATE/new-page-idea.md).

---

## Development Workflow

1. **Fork & Clone** the repository:
   ```bash
   git clone https://github.com/<your-username>/creativie.git
   cd creativie
   ```
2. **Create a Branch**:
   ```bash
   git checkout -b feat/your-page-name
   # or: git checkout -b fix/short-description
   ```
3. **Test Locally**:
   - Open the HTML file directly via `file://` to verify offline/local compatibility.
   - Serve the repo root over HTTP to verify GitHub Pages routing:
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000/`.
4. **Commit & Push**:
   ```bash
   git add .
   git commit -m "feat: add <page-name> interactive page"
   git push -u origin feat/your-page-name
   ```
5. **Open a Pull Request** against `main` with a clear summary and screenshots for UI changes.

---

## Page Standards

When adding a new project folder:

- **Folder Naming**: Use lowercase `kebab-case` (e.g. `starry-note/`, `birthday-card/`).
- **Relative Paths**: Always use relative paths (`assets/og-image.png`, not `/assets/og-image.png`) so the page works both locally and under `/creativie/<page>/` on GitHub Pages.
- **Zero Build Step**: Use plain HTML, CSS, and JavaScript without bundlers or external build tools.
- **Local `file://` Compatibility**: Avoid `fetch()` or `canvas.getImageData()` on unbundled local files that trigger CORS or tainted-canvas errors when opened via `file://`.
- **Metadata & Preview**: Include `<title>`, `<meta name="description">`, Open Graph tags, and a `1200×630` `assets/og-image.png`.
- **Showcase Registration**: Add your page card to the root `index.html` and the table in `README.md`.

---

## Pull Request Checklist

- [ ] Works cleanly in both `file://` and local HTTP server (`http://localhost:8000/`)
- [ ] Tested on desktop and mobile viewports with zero console errors
- [ ] Uses relative asset paths only
- [ ] Includes `README.md` and `assets/og-image.png` (for new pages)
- [ ] No personal or sensitive data committed unintentionally
