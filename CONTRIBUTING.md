# Contributing to Creativie by Sagarithm

Thanks for contributing or remixing a creative web page!

## Guidelines for Each Page

1. **Self-contained folder**: Place your project in its own lowercase kebab-case folder (e.g. `starry-note/`, `birthday-card/`). You can start from `_template/`.
2. **Relative paths only**: Always use relative URLs (`assets/og-image.png`, not `/assets/og-image.png`) so the page works both locally via `file://` and under `/Creativie/<project>/` on GitHub Pages.
3. **Zero build step**: Use plain HTML/CSS/JS so anyone can fork and deploy immediately without installing dependencies.
4. **Open Graph & SEO**: Include `<title>`, `<meta name="description">`, `keywords`, `og:image`, and a `1200×630` `assets/og-image.png`.
5. **Local `file://` compatibility**: Avoid `fetch()` or `canvas.getImageData()` on unbundled local files that trigger CORS/tainted-canvas errors when opened via `file://`.
6. **Add your entry**: Link your new folder in the root `index.html` and the table in `README.md`.
