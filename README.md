# Monika Mangla — Portfolio Website

A simple, responsive static portfolio built with plain HTML, CSS, and JavaScript (no build step or frameworks required).

## Files

- `index.html` — Page content, metadata, and external-safe resume details
- `styles.css` — Responsive editorial styling (light default, optional dark theme, print styles)
- `script.js` — Theme toggle, mobile menu, project filters, expandable sections, and copy-email button
- `assets/Monika_Mangla_Resume.pdf` — Downloadable external-safe resume
- `assets/favicon.svg` — Browser tab icon (`MM`)

## Publish to GitHub Pages

1. Review `index.html` and `assets/Monika_Mangla_Resume.pdf` once more before making them public (note: your phone number is omitted from the web page, and remains inside the PDF).
2. Open your `mangla9050/My-Portfolio-Website` repository on GitHub from your personal account.
3. Upload the contents of this folder (`index.html`, `styles.css`, `script.js`, and the `assets/` folder) to the root of your default branch (replacing old files), then commit.
4. Under **Settings → Pages**, confirm **Source** is set to **Deploy from a branch** (`main` or `master`, `/ (root)`).
5. Wait 1–2 minutes and refresh `https://mangla9050.github.io/My-Portfolio-Website/`.

## Quick Customizations

- **Update your resume PDF:** Replace `assets/Monika_Mangla_Resume.pdf` keeping the same filename.
- **Update the PSPA link:** Edit the `View on GitHub Pages` link inside the featured `PSPA Engine v3.0` card in `index.html`.
- **Add a headshot:** Drop a square photo at `assets/photo.jpg` and place an `<img src="assets/photo.jpg" alt="Monika Mangla">` inside `.hero`.
