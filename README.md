# website-templates

Ten dependency-free website templates (5 single-page, 5 multi-page) in plain HTML/CSS/JS. Content, colors and assets are editable from one config file per template, with a README. Intended to be sold as quick, low-cost options on fountlinedigital.com.

## Status

| # | Folder | Type | Built for | Status |
|---|--------|------|-----------|--------|
| 1 | `single-01-service-pro` | Single-page | Local service trades (plumbing, HVAC, lawn, cleaning) | Ready for review |
| 2-5 | _planned_ | Single-page | Restaurant/cafe, salon/barber, contractor portfolio, nonprofit/church | Not started |
| 6-10 | _planned_ | Multi-page | Small business, professional services, restaurant, fitness/studio, retail | Not started |

## How every template works

- Each folder is self-contained. Zip it, or drag it onto Netlify, and it deploys. No build step, no `npm install`.
- Edit **`config.js`** for business name, phone, services, colors, copy and images. Nothing else needs touching for a standard setup.
- `index.html` holds the structure, `styles.css` the layout, `main.js` reads `config.js` and fills the page in.
- Contact forms use Netlify Forms, so they work on Netlify hosting with no backend and no secrets.
- Brand defaults are Fountline's: black, white and silver (#C0C0C0), Montserrat.

## Conventions for new templates

- Mobile first, one H1, labeled form fields, visible keyboard focus, alt text from config.
- Placeholder content must be obviously placeholder. No fake reviews that look real, and no made-up facts.
- Each folder ships with `README.md` covering setup, what to edit, and the launch checklist.
