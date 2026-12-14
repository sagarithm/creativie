# Creativie

An open-source archive of handcrafted web pages across all styles — interactive code art, event invites, micro-experiences, landing concepts, and creative experiments. Every project lives in its own self-contained folder with zero build steps: open it locally, remix it, or host it straight on GitHub Pages.

- **Live Showcase:** [https://sagarithm.github.io/creativie/](https://sagarithm.github.io/creativie/)
- **Repository:** [https://github.com/sagarithm/creativie](https://github.com/sagarithm/creativie)

---

## Pages

| Project | Category | Description | Live Demo | Source |
| :--- | :--- | :--- | :--- | :--- |
| **HERASCII** | Generative Art | Portraits compiled character-by-character from live JavaScript with 5× code zoom and red matrix mode. | [Live Demo](https://sagarithm.github.io/creativie/herascii/) | [herascii/](herascii/) |
| **Wedding Invite** | Event & Celebration | Royal digital wedding invitation with animated palace gate reveal, score, ceremony timeline, and venue guide. | [Live Demo](https://sagarithm.github.io/creativie/weddinginvite/) | [weddinginvite/](weddinginvite/) |

---

## Features

- **Zero Build Step**: Pure HTML5, CSS3, and vanilla JavaScript — no bundlers or frameworks required.
- **Works Offline & Online**: Runs directly from disk (`file://`) as well as on GitHub Pages (`https://`).
- **Self-Contained & Fork-Ready**: Every project uses relative paths inside its own folder so anyone can remix or deploy it independently.

---

## Quick Start (Fork & Deploy)

1. **Fork** [sagarithm/creativie](https://github.com/sagarithm/creativie).
2. In your fork, go to **Settings → Pages** and set **Source** to `Deploy from a branch` → `main` / `/ (root)`.
3. Customize any project folder (or add a new one from `_template/`) and push.
4. Your site will be live at `https://<your-username>.github.io/creativie/`.

---

## Repository Structure

```text
creativie/
├── .nojekyll                      # Disables Jekyll so all static folders are served directly
├── .gitignore
├── index.html                     # Showcase landing page
├── README.md
├── LICENSE                        # MIT License
├── CONTRIBUTING.md                # Contribution & PR workflow
├── SECURITY.md                    # Security & asset privacy policy
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── new-page-idea.md
│       └── bug-report.md
├── herascii/                      # Generative code-rain portrait
│   ├── index.html
│   ├── README.md
│   └── assets/
├── weddinginvite/                 # Royal Indian wedding invitation
│   ├── index.html
│   ├── README.md
│   ├── css/
│   ├── js/
│   └── media/
└── _template/                     # Starter boilerplate for new pages
    ├── index.html
    └── README.md
```

---

## Contributing

Contributions of all kinds are welcome — from new interactive web pages, landing concepts, and event templates to bug fixes, accessibility polish, and documentation improvements. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

---

## License

Released under the [MIT License](LICENSE).
