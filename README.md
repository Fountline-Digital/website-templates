# website-templates

Ten dependency-free website templates (5 single-page, 5 multi-page) in plain HTML/CSS/JS. Content, colors and assets are editable from one config file per template, with a README. Intended to be sold as quick, low-cost options on fountlinedigital.com.

## Status

| # | Folder | Type | Built for | Status |
|---|--------|------|-----------|--------|
| 1 | `single-01-service-pro` | Single-page | Local service trades (plumbing, HVAC, lawn, cleaning) | Ready for review |
| 2 | `single-02-restaurant-cafe` | Single-page | Cafes, coffee shops, bakeries, small restaurants | Ready for review |
| 3 | `single-03-salon-barber` | Single-page | Salons, barbers, nail/lash studios, small spas | Ready for review |
| 4 | `single-04-contractor-portfolio` | Single-page | Remodelers, builders, roofers, landscapers | Ready for review |
| 5 | `single-05-nonprofit-church` | Single-page | Churches, ministries, small nonprofits | Ready for review |
| 6 | `multi-06-small-business` | Multi-page (4) | General local business | Ready for review |
| 7 | `multi-07-professional-services` | Multi-page (4) | Accountants, attorneys, advisors, consultants | Ready for review |
| 8 | `multi-08-restaurant` | Multi-page (5) | Sit-down restaurants, bars, breweries | Ready for review |
| 9 | `multi-09-fitness-studio` | Multi-page (5) | Gyms, yoga/pilates, martial arts, training studios | Ready for review |
| 10 | `multi-10-retail` | Multi-page (4) | Boutiques, gift and home shops, independent stores | Ready for review |

## How every template works

- Each folder is self-contained. Zip it, or drag it onto Netlify, and it deploys. No build step, no `npm install`.
- Edit **`config.js`** for business name, phone, services, colors, copy and images. Nothing else needs touching for a standard setup.
- `index.html` holds the structure, `styles.css` the layout, `main.js` reads `config.js` and fills the page in.
- Contact forms use Netlify Forms, so they work on Netlify hosting with no backend and no secrets.
- Brand defaults are Fountline's: black, white and silver (#C0C0C0), Montserrat.
- Templates 2-10 share one `main.js` engine (identical copy in each folder). The HTML uses `data-text`, `data-list` + `<template>` and similar hooks, documented at the top of `main.js`, so new sections need no JavaScript.
- Photo spots default to `assets/placeholder.svg` ("Replace with your photo") so a demo never looks broken.

## Conventions for new templates

- Mobile first, one H1, labeled form fields, visible keyboard focus, alt text from config.
- Placeholder content must be obviously placeholder. No fake reviews that look real, and no made-up facts.
- Each folder ships with `README.md` covering setup, what to edit, and the launch checklist.

## Live demos and downloads

- **Demos:** this repo deploys as one Netlify site (see `netlify.toml`): root `index.html` is a gallery and each folder is a live demo, e.g. `https://demos.fountlinedigital.com/single-02-restaurant-cafe/`. Demos are `noindex`. Their forms are live too, so set the Netlify form notification to an address that can ignore test submissions.
- **Downloads:** buyers get zips from the GitHub release (`v1.0.0`): one `<folder>.zip` per template plus `all-templates.zip`. fountlinedigital.com/templates verifies the Stripe payment and hands out a short-lived link. When a template changes, publish a new release and update `TEMPLATES_RELEASE_TAG` on the site.
