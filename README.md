# Creativie

An open-source collection of handcrafted, interactive, and event-based web pages built with vanilla HTML, CSS, and JavaScript — zero build step, fork-ready, and deployable on GitHub Pages.

- **Live Showcase:** [https://sagarithm.github.io/creativie/](https://sagarithm.github.io/creativie/)
- **Repository:** [https://github.com/sagarithm/creativie](https://github.com/sagarithm/creativie)

---

## Pages

| Project | Category | Live Demo | Source |
| :--- | :--- | :--- | :--- |
| **HERASCII** | Generative Code-Rain Portrait | [Live Demo](https://sagarithm.github.io/creativie/herascii/) | [herascii/](herascii/) |
| **Wedding Invite** | Interactive Event Invitation | [Live Demo](https://sagarithm.github.io/creativie/weddinginvite/) | [weddinginvite/](weddinginvite/) |

---

## Features

- **Zero Build Step**: Pure HTML5, CSS3, and vanilla JavaScript.
- **Works Offline & Online**: Runs both directly from disk (`file://`) and on GitHub Pages (`https://`).
- **Self-Contained & Fork-Ready**: Each project lives in its own folder with relative asset paths so anyone can remix or deploy it independently.

---

## Quick Start (Fork & Deploy)

1. **Fork** [sagarithm/creativie](https://github.com/sagarithm/creativie).
2. In your fork, go to **Settings → Pages** and set **Source** to `Deploy from a branch` → `main` / `/ (root)`.
3. Customize any project folder (for example, swap the images in `herascii/assets/`) and push.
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

Contributions are welcome — whether you want to submit a new creative/event web page, fix a bug, improve mobile responsiveness, or enhance documentation. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

---

## License

Released under the [MIT License](LICENSE).
