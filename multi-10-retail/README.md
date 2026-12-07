# Template 10: Retail (multi-page)

A four-page site for independent shops: boutiques, gift and home stores, bookstores, garden centers and bike shops. Gets people in the door, and can link out to an online store.

Pages: **Home** (announcement bar, hero, shop-by-category tiles, featured products, perks, reviews, hours and directions), **Shop** (category jump list, products by category with price, tag and optional Buy Online button, special order note), **About** (story, brands and makers, photos) and **Visit and Contact** (hours, directions, question / special order form, store policies FAQ). A Get Directions bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 20 minutes)

1. Open **`config.js`** and replace every placeholder. Every line of copy, every price and every hour is sample text.
2. Colors are in the `theme` block. Defaults are Fountline's black, white and silver. Keep text and background contrast high.
3. Images: put photos in `assets/` and point config at them (for example `"assets/storefront.jpg"`), with alt text. Spots still showing `assets/placeholder.svg` say "Replace with your photo".
4. Products: this is a showcase, not a cart. Add a `link` and `cta` ("Buy online") to send a product to Shopify, Square or Etsy. Keep the list short and update it when stock changes.
5. Categories: keep each `slug` and `anchor` matching (`anchor` is `shop.html#` + slug). Category tiles on Home link to them.
6. If the shop has an online store, set `shopCta.href` and `shopPage.onlineCta.href` to it.
- Update the **4 social tags** at the top of each HTML page (`og:title`, `og:description`, `og:image`). Social previews do not run JavaScript, so config cannot change them. Also set `seo.url` and `seo.ogImage` in config.
- Reviews: use real ones only, with the customer's permission. Set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `multi-10-retail`. The contact form uses **Netlify Forms**. After the first deploy, open *Forms* in Netlify and set the notification email so submissions reach the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, prices, hours, colors, images and SEO |
| `index.html` | Home page |
| `shop.html` | Products by category |
| `about.html` | Story, makers and photos |
| `contact.html` | Hours, directions, contact form and policies |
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
- [ ] Product photos are the shop's own (or the maker's, with permission)
- [ ] Prices current, or removed if they change often
- [ ] Return and shipping policies match what the register receipt says
- [ ] Real reviews only, or the reviews section removed
- [ ] Titles, descriptions, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through every page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off see the sample text in the HTML. Fine for most small businesses; use a full build for anything larger.
- Forms need Netlify hosting. On other hosts, swap in another form service.
- No online payments, booking engine or cart. Link out to the tool the business already uses (Square, Toast, Vagaro, Mindbody, Shopify and so on) from config.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
