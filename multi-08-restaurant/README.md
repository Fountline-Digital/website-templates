# Template 8: Restaurant (multi-page)

A five-page site for sit-down restaurants, bars and breweries that need room for multiple menus, private events and reservations.

Pages: **Home** (hero, announcement bar, featured dishes, highlights, reviews, hours), **Menu** (any number of menus such as Dinner, Brunch and Drinks, each with sections, prices and dietary tags, plus allergen note and order / PDF buttons), **About** (story, kitchen team, photos), **Private Events** (rooms and catering options, upcoming events, event inquiry form) and **Visit** (reservations, hours, directions, FAQ). A Reserve bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 20 minutes)

1. Open **`config.js`** and replace every placeholder. Every line of copy, every price and every hour is sample text.
2. Colors are in the `theme` block. Defaults are Fountline's black, white and silver. Keep text and background contrast high.
3. Images: put photos in `assets/` and point config at them (for example `"assets/storefront.jpg"`), with alt text. Spots still showing `assets/placeholder.svg` say "Replace with your photo".
4. Reservations: set `reserve.href` to the OpenTable, Resy or Tock link. Every Reserve button uses it.
5. Menus: each entry in `menus` is one menu. Keep `slug` and `anchor` matching (`anchor` is `#` + slug).
6. Events: remove upcoming events after they happen, or set `upcoming: []`.
- Update the **4 social tags** at the top of each HTML page (`og:title`, `og:description`, `og:image`). Social previews do not run JavaScript, so config cannot change them. Also set `seo.url` and `seo.ogImage` in config.
- Reviews: use real ones only, with the customer's permission. Set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `multi-08-restaurant`. The event inquiry form uses **Netlify Forms**. After the first deploy, open *Forms* in Netlify and set the notification email so submissions reach the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, prices, hours, colors, images and SEO |
| `index.html` | Home page |
| `menu.html` | All menus |
| `about.html` | Story, team and photos |
| `events.html` | Private events and inquiry form |
| `visit.html` | Reservations, hours, directions and FAQ |
| `thank-you.html` | Shown after a form is sent (not indexed by Google) |
| `styles.css` | Layout and styling |
| `main.js` | Reads `config.js` and fills the pages. No need to edit |
| `assets/` | Your photos and logo. `placeholder.svg` is the stand-in image |

## Launch checklist

- [ ] No "Placeholder", "Sample" or `example.com` text left (search the folder)
- [ ] No `assets/placeholder.svg` left in `config.js`
- [ ] Phone link dials the right number on a real phone
- [ ] Submit a test entry on every form and confirm the email arrives
- [ ] Alt text on every photo
- [ ] Every menu price checked against the current printed menu
- [ ] Allergen / raw food notice matches what the health department requires
- [ ] Reserve button opens the real booking page
- [ ] Hours match Google Business Profile exactly
- [ ] Real reviews only, or the reviews section removed
- [ ] Titles, descriptions, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through every page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off see the sample text in the HTML. Fine for most small businesses; use a full build for anything larger.
- Forms need Netlify hosting. On other hosts, swap in another form service.
- No online payments, booking engine or cart. Link out to the tool the business already uses (Square, Toast, Vagaro, Mindbody, Shopify and so on) from config.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
