// Edit this file to customize the whole site. Save it, refresh the page, done.
// All text below is PLACEHOLDER. Replace every line before launch. Do not invent numbers or projects.
window.SITE_CONFIG = {
  business: {
    name: "Sample Builders",
    tagline: "Remodeling and construction in the Upstate",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    license: "SC Residential Builder License # (add yours) · Fully insured",
    hours: [
      { days: "Monday - Friday", time: "8:00 AM - 5:00 PM" },
      { days: "Saturday - Sunday", time: "By appointment" }
    ],
    serviceArea: ["Greenville", "Spartanburg", "Greer", "Simpsonville", "Easley", "Anderson"]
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
    heroImageAlt: "Placeholder: describe the photo, e.g. finished kitchen remodel with white cabinets"
  },

  seo: {
    title: "Sample Builders | Remodeling and Construction in Greenville, SC",
    description: "Sample Builders handles kitchens, baths, additions and outdoor living in the Upstate. See finished projects and request an estimate.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "GeneralContractor" // or "HomeAndConstructionBusiness", "RoofingContractor", "Electrician"
  },

  hero: {
    headline: "Built right. Built to last.",
    subheadline: "Placeholder: one or two sentences about the work you do and the kind of client you do it for.",
    primaryCta: { label: "Request an estimate", href: "#contact" },
    secondaryCta: { label: "See our work", href: "#projects" }
  },

  // Only real, provable numbers. Set stats: [] to hide the row.
  stats: [
    { value: "00", label: "Years in business" },
    { value: "000", label: "Projects completed" },
    { value: "0", label: "Placeholder stat" },
    { value: "0", label: "Placeholder stat" }
  ],

  servicesHeading: "What we build",
  services: [
    { title: "Kitchens", text: "Placeholder: layout changes, cabinets, counters and lighting." },
    { title: "Bathrooms", text: "Placeholder: tile, showers, vanities and accessibility upgrades." },
    { title: "Additions", text: "Placeholder: bedrooms, sunrooms and garages." },
    { title: "Decks and porches", text: "Placeholder: outdoor living built for the Carolina weather." },
    { title: "Basements", text: "Placeholder: finished space you will actually use." },
    { title: "Repairs", text: "Placeholder: framing, drywall and the jobs others will not take." }
  ],

  projectsHeading: "Recent projects",
  projectsNote: "Placeholder: a few jobs we are proud of. Ask us for references.",
  // Your own completed work only, with the owner's permission to show it.
  projects: [
    {
      type: "Kitchen remodel",
      title: "Placeholder project name",
      location: "Town, SC",
      summary: "Placeholder: what the client wanted, what you did, and how it turned out.",
      highlights: ["Placeholder detail", "Placeholder detail", "Placeholder detail"],
      image: "assets/placeholder.svg",
      imageAlt: "Placeholder: describe the finished project"
    },
    {
      type: "Deck and porch",
      title: "Placeholder project name",
      location: "Town, SC",
      summary: "Placeholder: what the client wanted, what you did, and how it turned out.",
      highlights: ["Placeholder detail", "Placeholder detail"],
      image: "assets/placeholder.svg",
      imageAlt: "Placeholder: describe the finished project"
    },
    {
      type: "Bathroom remodel",
      title: "Placeholder project name",
      location: "Town, SC",
      summary: "Placeholder: what the client wanted, what you did, and how it turned out.",
      highlights: ["Placeholder detail", "Placeholder detail"],
      image: "assets/placeholder.svg",
      imageAlt: "Placeholder: describe the finished project"
    }
  ],

  processHeading: "How it works",
  process: [
    { title: "Free consultation", text: "Placeholder: we walk the site and listen." },
    { title: "Written estimate", text: "Placeholder: clear scope, price and schedule." },
    { title: "Build", text: "Placeholder: one point of contact and regular updates." },
    { title: "Walkthrough", text: "Placeholder: we finish the punch list and stand behind the work." }
  ],

  about: {
    heading: "About us",
    paragraphs: [
      "Placeholder: who you are, how you got started and the standard you hold your crew to.",
      "Placeholder: what clients can expect working with you."
    ],
    trustHeading: "Why homeowners hire us",
    trust: ["Placeholder: licensed and insured", "Placeholder: written estimates", "Placeholder: warranty details", "Placeholder: clean job sites"]
  },

  reviewsHeading: "What clients say",
  // Replace with REAL reviews (with permission). Set reviews: [] to hide the section.
  reviews: [
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "Town, SC" },
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "Town, SC" },
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "Town, SC" }
  ],

  areaHeading: "Where we work",

  contact: {
    heading: "Request an estimate",
    intro: "Placeholder: tell us about the project. We usually reply within one business day.",
    budgets: ["Not sure yet", "Under $10k", "$10k - $25k", "$25k - $50k", "$50k - $100k", "$100k+"],
    timelines: ["As soon as possible", "1 - 3 months", "3 - 6 months", "Just planning"]
  }
};
