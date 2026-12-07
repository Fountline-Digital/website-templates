// Edit this file to customize the whole site (all pages). Save it, refresh, done.
// All text below is PLACEHOLDER. Replace every line before launch.
window.SITE_CONFIG = {
  business: {
    name: "Sample Company",
    tagline: "Serving Greenville and the Upstate",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Monday - Friday", time: "8:00 AM - 5:00 PM" },
      { days: "Saturday", time: "By appointment" },
      { days: "Sunday", time: "Closed" }
    ],
    serviceArea: ["Greenville", "Spartanburg", "Greer", "Simpsonville", "Mauldin"]
  },

  // Colors. Defaults are Fountline's black, white and silver.
  theme: {
    background: "#000000",
    surface: "#111111",
    text: "#ffffff",
    muted: "#b8b8b8",
    accent: "#C0C0C0",
    accentText: "#000000"
  },

  // Images live in /assets. Leave blank ("") to hide. Always write alt text.
  assets: {
    logo: "",
    logoAlt: "",
    heroImage: "assets/placeholder.svg",
    heroImageAlt: "Placeholder: describe the photo"
  },

  // Each page has its own title and description for Google.
  seo: {
    title: "Sample Company | Greenville, SC",
    description: "Sample Company serves homes and businesses in Greenville, SC and the Upstate. See our services and get in touch.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "LocalBusiness",
    pages: {
      services: { title: "Services | Sample Company | Greenville, SC", description: "Services from Sample Company in Greenville, SC: what is included and common questions." },
      about: { title: "About | Sample Company | Greenville, SC", description: "Meet Sample Company, a local business in Greenville, SC." },
      contact: { title: "Contact | Sample Company | Greenville, SC", description: "Contact Sample Company in Greenville, SC. Call, email or send a request." }
    }
  },

  // ---- Home page ----
  home: {
    headline: "Local service you can count on.",
    subheadline: "Placeholder: one or two sentences about who you help and what makes you different.",
    primaryCta: { label: "Get in touch", href: "contact.html" },
    secondaryCta: { label: "Our services", href: "services.html" },
    servicesHeading: "What we do",
    servicesIntro: "Placeholder: a short line about your services.",
    whyHeading: "Why people choose us",
    why: [
      { title: "Placeholder", text: "Placeholder: a real reason, e.g. same-week appointments." },
      { title: "Placeholder", text: "Placeholder: a real reason." },
      { title: "Placeholder", text: "Placeholder: a real reason." },
      { title: "Placeholder", text: "Placeholder: a real reason." }
    ]
  },

  // ---- Services (home page cards use title + summary; the Services page shows everything) ----
  services: [
    {
      title: "Service one",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a full paragraph about this service and who it is for.",
      includes: ["Placeholder: what is included", "Placeholder: what is included", "Placeholder: what is included"],
      priceNote: "Placeholder: Starting at $0",
      image: "assets/placeholder.svg",
      imageAlt: "Placeholder: describe the photo"
    },
    {
      title: "Service two",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a full paragraph about this service and who it is for.",
      includes: ["Placeholder: what is included", "Placeholder: what is included"],
      priceNote: "",
      image: "assets/placeholder.svg",
      imageAlt: "Placeholder: describe the photo"
    },
    {
      title: "Service three",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a full paragraph about this service and who it is for.",
      includes: ["Placeholder: what is included", "Placeholder: what is included"],
      priceNote: "",
      image: "",
      imageAlt: ""
    }
  ],

  faqHeading: "Common questions",
  faq: [
    { q: "Placeholder question?", a: "Placeholder answer." },
    { q: "Placeholder question?", a: "Placeholder answer." },
    { q: "Placeholder question?", a: "Placeholder answer." }
  ],

  servicesPage: {
    heading: "Services",
    intro: "Placeholder: one or two sentences introducing what you offer."
  },

  // ---- About page ----
  about: {
    heading: "About us",
    intro: "Placeholder: one line about who you are.",
    paragraphs: [
      "Placeholder: your story. How you started and why.",
      "Placeholder: what customers can expect working with you."
    ],
    image: "assets/placeholder.svg",
    imageAlt: "Placeholder: describe the photo",
    valuesHeading: "What we stand for",
    values: [
      { title: "Placeholder", text: "Placeholder value." },
      { title: "Placeholder", text: "Placeholder value." },
      { title: "Placeholder", text: "Placeholder value." }
    ]
  },

  teamHeading: "Meet the team",
  // Set team: [] to hide the section.
  team: [
    { name: "Team member", role: "Owner", bio: "Placeholder: one or two lines.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: name" },
    { name: "Team member", role: "Placeholder role", bio: "Placeholder: one or two lines.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: name" }
  ],

  reviewsHeading: "What customers say",
  // Replace with REAL reviews (with permission). Set reviews: [] to hide the section.
  reviews: [
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "Town, SC" },
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "Town, SC" },
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "Town, SC" }
  ],

  // The call-to-action band at the bottom of most pages.
  ctaBand: {
    heading: "Ready to get started?",
    text: "Placeholder: call or send a request and we will get back to you within one business day.",
    primary: { label: "Contact us", href: "contact.html" },
    secondary: { label: "Call (864) 555-0100", href: "tel:+18645550100" }
  },

  // ---- Contact page ----
  visit: { heading: "Find us" },
  contact: {
    heading: "Contact us",
    intro: "Placeholder: tell us what you need and we will get back to you."
  }
};
