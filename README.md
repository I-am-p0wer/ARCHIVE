# CTF_ARCHIVE

A bilingual (Japanese / English) cyberpunk-themed CTF archive.

## Preview locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a GitHub repository named `ctf-archive` (or any name you prefer).
2. Upload all files and folders in this project to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

If the repository is named `username.github.io`, the site is published at the root domain. Otherwise, it is usually published under `https://username.github.io/repository-name/`.

## Add a writeup
1. Duplicate `writeups/sample.html` and rename it, e.g. `my-challenge.html`.
2. Edit the title, category, challenge details, analysis, solution, and flag.
3. In `index.html`, duplicate an `.archive-card` block and update its `data-category`, title, description, and link.
4. Commit the changes.

Supported category filters currently included: `WEB`, `REV`, `CRYPTO`, `OSINT`, `MISC`.
Add more filter buttons and matching `data-category` values if needed.

## Customize
- Colors, layout, and responsive behavior: `assets/style.css`
- Japanese / English text: `assets/script.js`
- Main page content: `index.html`

This is a no-build static site. No Node.js, Hugo, or local terminal is required.
