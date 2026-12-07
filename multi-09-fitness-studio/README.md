# Template 9: Fitness / Studio (multi-page)

A five-page site for gyms and studios: yoga, pilates, cycling, martial arts, dance, CrossFit-style boxes and personal training.

Pages: **Home** (hero, class cards, three steps to start, reviews, intro offer), **Classes** (weekly schedule by day plus class types), **Pricing** (intro offer, plan cards with a highlighted plan, fine print, membership FAQ), **Coaches** (photo, bio, certifications) and **Contact** (free class form with goals, studio details, first-class FAQ). A Try a Free Class bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 20 minutes)

1. Open **`config.js`** and replace every placeholder. Every line of copy, every price and every hour is sample text.
2. Colors are in the `theme` block. Defaults are Fountline's black, white and silver. Keep text and background contrast high.
3. Images: put photos in `assets/` and point config at them (for example `"assets/storefront.jpg"`), with alt text. Spots still showing `assets/placeholder.svg` say "Replace with your photo".
4. Booking: set `booking.href` to the studio's Mindbody, Wodify or PushPress link. `trial.href` can go there too, or stay on the contact form.
5. Schedule: one entry per day in `schedule`. Keep it in sync with the booking app, or delete the section's rows and point people to the app.
6. Plans: `badge` highlights a plan ("Most popular"). Each plan's `link` can go to a checkout page in the booking app.
- Update the **4 social tags** at the top of each HTML page (`og:title`, `og:description`, `og:image`). Social previews do not run JavaScript, so config cannot change them. Also set `seo.url` and `seo.ogImage` in config.
- Reviews: use real ones only, with the customer's permission. Set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `multi-09-fitness-studio`. The free class form uses **Netlify Forms**. After the first deploy, open *Forms* in Netlify and set the notification email so submissions reach the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, prices, hours, colors, images and SEO |
| `index.html` | Home page |
| `classes.html` | Weekly schedule and class types |
| `pricing.html` | Plans, intro offer and FAQ |
| `coaches.html` | Coach bios |
| `contact.html` | Free class form, location and FAQ |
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
- [ ] Schedule matches the booking app
- [ ] Prices and fine print match what members actually sign
- [ ] No health or weight-loss claims the business cannot back up
- [ ] Real reviews only, or the reviews section removed
- [ ] Titles, descriptions, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through every page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off see the sample text in the HTML. Fine for most small businesses; use a full build for anything larger.
- Forms need Netlify hosting. On other hosts, swap in another form service.
- No online payments, booking engine or cart. Link out to the tool the business already uses (Square, Toast, Vagaro, Mindbody, Shopify and so on) from config.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
