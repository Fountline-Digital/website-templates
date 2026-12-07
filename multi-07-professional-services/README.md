# Template 7: Professional Services (multi-page)

A four-page site for accountants, attorneys, financial planners, insurance agents and consultants. Calm, credible and built around booking a consultation.

Pages: **Home** (hero, credentials row, service cards, three-step approach, who we work with, reviews), **Services** (a jump list plus a full section per service: what is included, who it is for, fee note, then FAQ), **Our Team** (bios with credentials and contact links) and **Contact** (consultation request form with a confidentiality note, office details). A Book a Consultation bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 20 minutes)

1. Open **`config.js`** and replace every placeholder. Every line of copy, every price and every hour is sample text.
2. Colors are in the `theme` block. Defaults are Fountline's black, white and silver. Keep text and background contrast high.
3. Images: put photos in `assets/` and point config at them (for example `"assets/storefront.jpg"`), with alt text. Spots still showing `assets/placeholder.svg` say "Replace with your photo".
4. Consultation button: `consult.href` can point to Calendly or another scheduler instead of the contact page.
5. Services: keep each `slug` and `link` matching (`link` is `services.html#` + slug).
6. Compliance: set `business.disclaimer` and `contact.disclaimer` to the wording your profession requires. Check your licensing board's rules on testimonials before adding reviews.
- Update the **4 social tags** at the top of each HTML page (`og:title`, `og:description`, `og:image`). Social previews do not run JavaScript, so config cannot change them. Also set `seo.url` and `seo.ogImage` in config.
- Reviews: use real ones only, with the customer's permission. Set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `multi-07-professional-services`. The consultation form uses **Netlify Forms**. After the first deploy, open *Forms* in Netlify and set the notification email so submissions reach the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, prices, hours, colors, images and SEO |
| `index.html` | Home page |
| `services.html` | Services page with FAQ |
| `team.html` | Team bios |
| `contact.html` | Consultation form and office details |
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
- [ ] Licenses and designations are current and spelled exactly
- [ ] Disclaimers reviewed by the owner (and their attorney or compliance contact if required)
- [ ] Every page title and description updated
- [ ] Real reviews only, or the reviews section removed
- [ ] Titles, descriptions, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through every page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off see the sample text in the HTML. Fine for most small businesses; use a full build for anything larger.
- Forms need Netlify hosting. On other hosts, swap in another form service.
- No online payments, booking engine or cart. Link out to the tool the business already uses (Square, Toast, Vagaro, Mindbody, Shopify and so on) from config.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
