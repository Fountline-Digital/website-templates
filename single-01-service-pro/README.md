# Template 1: Service Pro (single page)

A one-page site for local service businesses: plumbers, HVAC, lawn care, cleaners, handymen. Sections: hero, services, about, reviews, service area and hours, estimate form. A tap-to-call bar sticks to the bottom on phones.

No build step and no dependencies.

## Set it up (about 15 minutes)

1. Open **`config.js`** and replace every placeholder: name, phone, address, services, copy, towns and hours.
2. Colors are in the `theme` block. Defaults are black, white and silver. Keep the contrast high.
3. Optional images: add files to an `assets/` folder, then set `assets.logo` and `assets.heroImage` with alt text.
4. Update the **4 social tags** at the top of `index.html` (`<title>` is handled by config, but `og:title`, `og:description`, `og:image` need a hand edit, since Facebook and iMessage previews do not run JavaScript). Also set `seo.url` and `seo.ogImage` in config.
5. Replace the sample reviews with real ones, with the customer's permission. If there are none yet, set `reviews: []` and the section hides itself.

## Deploy on Netlify

Drag the folder onto Netlify, or connect the repo and set the publish directory to `single-01-service-pro`. The form uses **Netlify Forms**: after the first deploy, open *Forms* in Netlify and set the notification email so requests go to the owner.

## What is in the folder

| File | Purpose |
|------|---------|
| `config.js` | **The file you edit.** All content, colors, images and SEO |
| `index.html` | Page structure and the contact form |
| `thank-you.html` | Shown after the form is sent |
| `styles.css` | Layout and styling |
| `main.js` | Reads `config.js` and fills the page |

## Launch checklist

- [ ] No "Placeholder", "Sample" or `example.com` text left (search the folder)
- [ ] Phone link dials the right number on a real phone
- [ ] Submit a test form entry and confirm the email arrives
- [ ] Alt text on every image added
- [ ] Real reviews only, or the reviews section removed
- [ ] Title, description, `og:` tags and `seo.url` updated
- [ ] Add `sitemap.xml` and `robots.txt` with the live URL
- [ ] Check at phone width and tab through the page with the keyboard

## Known limits

- Page content is filled in by JavaScript. Google renders it, but visitors with JavaScript off will see the sample text from `index.html`. Fine for most local businesses; use a full build for anything larger.
- Form needs Netlify hosting. On other hosts, swap in another form service.
- Montserrat loads from Google Fonts. To self-host it, add the font files and replace the `<link>`.
