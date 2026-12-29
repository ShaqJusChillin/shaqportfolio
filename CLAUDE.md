# Portfolio site

Static site on GitHub Pages. Plain HTML, CSS and JavaScript with no build step or dependencies. Keep it that way.

Live at https://shaqjuschillin.github.io/shaqportfolio/ from the `ShaqJusChillin/shaqportfolio` repository. The repository was renamed from `Shaq`, so the old address https://shaqjuschillin.github.io/Shaq/ is out of date. Use the new one everywhere.

## Files
- `index.html` home, `about.html`, `projects.html`, `contact.html`
- `Shaq_Portfolio.html` redirects to the home page. It was the original home page, so keep it for old links.
- `resume.pdf` is linked from every page. Replace the file, never rename it.
- `images/line-*.webp` are white-on-transparent versions of the AutoCAD drawings for the home page.

## Rules
- The header and footer are copied into each page. Change all four together.
- Use the CSS variables in `style.css`. Add no new colours or fonts without asking.
- Host every image in `images/`. Do not link to images on other sites.
- Resize images to 1600px or less and save as WebP. Give each one `width`, `height` and `alt`.
- Project photos go in a `.photos` block inside the project. Remove location data first. Only use photos of other people if they agreed.
- Videos are short, silent MP4 files under 1 MB with a WebP poster image.
- Never publish lab reports or student IDs.
- Write in first person, plain Canadian English, no em dashes.
- Never invent project details, dates or results. Ask Shaquain.
- Do not add a phone number or home address.

## Before committing
- Check each page at 375px and 1440px wide.
- Check that every link and image loads.
- Show the diff and wait for approval. Pushing to `main` publishes the site.
