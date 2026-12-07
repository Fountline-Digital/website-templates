// Edit this file to customize the whole site. Save it, refresh the page, done.
// All text below is PLACEHOLDER. Replace every line before launch.
window.SITE_CONFIG = {
  business: {
    name: "Sample Plumbing Co.",
    tagline: "Greenville, SC and the Upstate",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    license: "SC License # (add yours)",
    hours: [
      { days: "Monday - Friday", time: "8:00 AM - 5:00 PM" },
      { days: "Saturday", time: "9:00 AM - 1:00 PM" },
      { days: "Sunday", time: "Closed" }
    ],
    serviceArea: ["Greenville", "Greer", "Simpsonville", "Mauldin", "Taylors", "Travelers Rest"]
  },

  // Colors. Defaults are Fountline's black, white and silver.
  // Keep text/background contrast high, and make accentText readable on accent.
  theme: {
    background: "#000000",
    surface: "#111111",
    text: "#ffffff",
    muted: "#b8b8b8",
    accent: "#C0C0C0",
    accentText: "#000000"
  },

  // Optional images. Put files in an /assets folder and use paths like "assets/logo.png".
  // Leave blank ("") to hide. Always write alt text for photos.
  assets: {
    logo: "",
    logoAlt: "",
    heroImage: "",
    heroImageAlt: ""
  },

  seo: {
    title: "Sample Plumbing Co. | Plumber in Greenville, SC",
    description: "Sample Plumbing Co. is a local plumber serving Greenville, SC and the Upstate. Call for repairs, installs and honest estimates.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "Plumber"
  },

  hero: {
    headline: "Plumbing done right, the first time.",
    subheadline: "Placeholder: one or two plain sentences about who you help and what makes you different.",
    primaryCta: { label: "Get a free estimate", href: "#contact" },
    secondaryCta: { label: "See our services", href: "#services" }
  },

  servicesHeading: "What we do",
  services: [
    { title: "Repairs", text: "Placeholder: leaks, clogs, running toilets and the small jobs that turn into big ones." },
    { title: "Installs", text: "Placeholder: water heaters, fixtures, disposals and new lines." },
    { title: "Inspections", text: "Placeholder: a look at what you have before it becomes a problem." },
    { title: "Remodel work", text: "Placeholder: kitchen and bath plumbing done to code." }
  ],

  about: {
    heading: "About us",
    paragraphs: [
      "Placeholder: who you are, how long you have worked in the Upstate, and why customers call you back.",
      "Placeholder: licensing, insurance and anything else that builds trust."
    ]
  },

  reviewsHeading: "What neighbors say",
  // Replace with REAL customer reviews (with permission). Delete this block if you have none yet.
  reviews: [
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "Town, SC" },
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "Town, SC" }
  ],

  areaHeading: "Where we work",

  contact: {
    heading: "Get a free estimate",
    intro: "Tell us what is going on and we will get back to you. For urgent problems, call."
  }
};
