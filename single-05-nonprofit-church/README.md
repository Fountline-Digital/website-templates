# Template 5: Nonprofit / Church (single page)

A one-page site for churches, ministries and small nonprofits. Built for the first-time visitor: when to come, what to expect and how to connect.

Sections: hero, announcement bar, gathering times with directions and a livestream link, what-to-expect FAQ, mission and beliefs, ministries or programs, leadership team, upcoming events, giving, and a contact form with a "keep this private" option for prayer requests. A Plan a Visit bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 20 minutes)

1. Open **`config.js`** and replace every placeholder. Every line of copy, every price and every hour is sample text.
2. Colors are in the `theme` block. Defaults are Fountline's black, white and silver. Keep text and background contrast high.
3. Images: put photos in `assets/` and point config at them (for example `"assets/storefront.jpg"`), with alt text. Spots still showing `assets/placeholder.svg` say "Replace with your photo".
4. For a nonprofit that is not a church: change `seo.businessType` to `"NGO"`, rename the headings (Ministries to Programs, Join us to Volunteer) and set `business.legal` to the 501(c)(3) line.
5. Giving: set `give.cta.href` to the giving platform link. Never put bank or card details on the site.
6. Events: remove each one after it happens, or set `events: []`.
- Update the **4 social tags** at the top of each HTML page (`og:title`, `og:description`, `og:image`). Social previews do not run JavaScript, so config cannot change them. Also set `seo.url` and `seo.ogImage` in config.
- Reviews: use real ones only, with the customer's permission. Set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `single-05-nonprofit-church`. The contact form uses **Netlify Forms**. Prayer requests arrive by email, so set the notification address to someone trusted. After the first deploy, open *Forms* in Netlify and set the notification email so submissions reach the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, prices, hours, colors, images and SEO |
| `index.html` | The page and the contact form |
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
- [ ] Gathering times match Google Business Profile
- [ ] Giving link goes to the organization's real giving page
- [ ] Leadership photos used with permission; no photos of children without parent consent
- [ ] Past events removed
- [ ] Real reviews only, or the reviews section removed
- [ ] Titles, descriptions, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through every page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off see the sample text in the HTML. Fine for most small businesses; use a full build for anything larger.
- Forms need Netlify hosting. On other hosts, swap in another form service.
- No online payments, booking engine or cart. Link out to the tool the business already uses (Square, Toast, Vagaro, Mindbody, Shopify and so on) from config.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
