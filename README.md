# Behind The Screen

A responsive, multi-page static website for **Behind The Screen**, a film-production support service focused on connecting productions with people, places and practical services in Ethiopia.

## Website files

The site is kept in `behindthescreen/`:

- `index.html` — homepage
- `services.html` — service overview
- `pre-production.html`, `production.html`, `post-production.html`
- `equipment.html`, `locations.html`, `consulting.html`
- `work.html`, `about.html`, `blogs.html`, `contact.html`
- `style.css` and `main.js` — shared styling and interactions

The repository-root `index.html` forwards visitors to the website homepage so that a standard GitHub Pages deployment can open the site.

## Preview locally

Open `behindthescreen/index.html` in a browser. The site uses Google Fonts and selected Unsplash-hosted editorial photography, so those assets require an internet connection.

## Publish with GitHub Pages

In the repository settings, open **Pages** and select **Deploy from a branch**, choose `main` and the `/(root)` folder, then save. The root redirect sends visitors to `behindthescreen/index.html`.

## Before launch

1. Submit a test enquiry on the Contact page and confirm the existing Formspree endpoint is active and sends the message to the intended inbox.
2. Replace editorial imagery with approved production stills when available.
3. Add real project entries to the Work page only after the project details and image permissions are approved.
4. Publish actual articles before promoting the Field Notes page.

The contact form retains the Formspree endpoint already present in the starter website. Its delivery has not been independently verified.
