// Edit this file to customize the whole site (all pages). Save it, refresh, done.
// All text below is PLACEHOLDER. Replace every line before launch.
// Works for accountants, attorneys, financial planners, consultants, insurance agents and similar firms.
window.SITE_CONFIG = {
  business: {
    name: "Sample & Associates",
    tagline: "Accounting and advisory in Greenville, SC",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St, Suite 100", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Monday - Friday", time: "9:00 AM - 5:00 PM" },
      { days: "Saturday - Sunday", time: "Closed" }
    ],
    // Required for some professions (law, financial advice). "" hides it.
    disclaimer: "Placeholder: e.g. The information on this site is not legal or financial advice."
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
    heroImageAlt: "Placeholder: describe the photo, e.g. the team in the office"
  },

  seo: {
    title: "Sample & Associates | Greenville, SC",
    description: "Sample & Associates provides professional services to individuals and businesses in Greenville, SC. Book a consultation.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "AccountingService", // or "LegalService", "FinancialService", "InsuranceAgency", "ProfessionalService"
    pages: {
      services: { title: "Services | Sample & Associates | Greenville, SC", description: "Services from Sample & Associates in Greenville, SC, with what is included and common questions." },
      team: { title: "Our Team | Sample & Associates | Greenville, SC", description: "Meet the team at Sample & Associates in Greenville, SC." },
      contact: { title: "Book a Consultation | Sample & Associates | Greenville, SC", description: "Book a consultation with Sample & Associates in Greenville, SC." }
    }
  },

  // The main button on every page. Point it at a scheduler (Calendly, Google booking page) or the contact page.
  consult: { label: "Book a consultation", href: "contact.html" },

  // Licenses, designations and memberships shown under the hero. Real ones only. [] hides the row.
  credentials: ["Placeholder: CPA", "Placeholder: Member, state society", "Placeholder: designation"],

  // ---- Home page ----
  home: {
    headline: "Clear advice. Steady guidance.",
    subheadline: "Placeholder: one or two sentences about who you serve and the problem you solve.",
    secondaryCta: { label: "Our services", href: "services.html" },
    servicesHeading: "How we help",
    servicesIntro: "Placeholder: one line about your services.",
    approachHeading: "Our approach",
    approach: [
      { title: "Listen", text: "Placeholder: a first meeting to understand your situation." },
      { title: "Plan", text: "Placeholder: a clear recommendation and a written fee." },
      { title: "Stay with you", text: "Placeholder: ongoing support and check-ins." }
    ],
    whoHeading: "Who we work with",
    clients: ["Placeholder: small businesses", "Families", "Nonprofits", "Contractors", "Medical practices"]
  },

  // ---- Services. "slug" is the #anchor on the Services page; keep "link" in sync. ----
  services: [
    {
      title: "Service area one",
      slug: "service-one",
      link: "services.html#service-one",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a paragraph on what this service is and why it matters.",
      includes: ["Placeholder", "Placeholder", "Placeholder"],
      forHeading: "Who it is for",
      forText: "Placeholder: the kind of client this fits.",
      feeNote: "Placeholder: Flat fee from $0 / Hourly / Free first consultation"
    },
    {
      title: "Service area two",
      slug: "service-two",
      link: "services.html#service-two",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a paragraph on what this service is and why it matters.",
      includes: ["Placeholder", "Placeholder", "Placeholder"],
      forHeading: "Who it is for",
      forText: "Placeholder: the kind of client this fits.",
      feeNote: ""
    },
    {
      title: "Service area three",
      slug: "service-three",
      link: "services.html#service-three",
      summary: "Placeholder: one-line summary.",
      description: "Placeholder: a paragraph on what this service is and why it matters.",
      includes: ["Placeholder", "Placeholder"],
      forHeading: "Who it is for",
      forText: "Placeholder: the kind of client this fits.",
      feeNote: ""
    }
  ],

  servicesPage: { heading: "Services", intro: "Placeholder: one or two sentences introducing your services." },

  faqHeading: "Frequently asked questions",
  faq: [
    { q: "What does a first consultation cost?", a: "Placeholder answer." },
    { q: "What should I bring?", a: "Placeholder answer." },
    { q: "Do you work with clients remotely?", a: "Placeholder answer." }
  ],

  // ---- Team page ----
  teamPage: { heading: "Our team", intro: "Placeholder: one line about the people behind the firm." },
  team: [
    {
      name: "Team member",
      role: "Founder",
      bio: "Placeholder: background, focus and what clients value about working with them.",
      credentials: ["Placeholder: license or designation", "Placeholder: education"],
      photo: "assets/placeholder.svg",
      photoAlt: "Placeholder: name",
      email: "mailto:hello@example.com",
      linkedin: ""
    },
    {
      name: "Team member",
      role: "Placeholder role",
      bio: "Placeholder: background, focus and what clients value about working with them.",
      credentials: ["Placeholder: license or designation"],
      photo: "assets/placeholder.svg",
      photoAlt: "Placeholder: name",
      email: "",
      linkedin: ""
    }
  ],

  reviewsHeading: "What clients say",
  // REAL reviews only, with permission, and only if your profession's rules allow testimonials. [] hides the section.
  reviews: [
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "" },
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "" }
  ],

  ctaBand: {
    heading: "Let's talk about your situation",
    text: "Placeholder: the first conversation is short and there is no pressure.",
    primary: { label: "Book a consultation", href: "contact.html" },
    secondary: { label: "Call (864) 555-0100", href: "tel:+18645550100" }
  },

  // ---- Contact page ----
  visit: { heading: "Office", note: "Placeholder: Meetings by appointment. Virtual meetings available." },
  contact: {
    heading: "Book a consultation",
    intro: "Placeholder: tell us a little about what you need and we will reply within one business day.",
    disclaimer: "Placeholder: Please do not send confidential information through this form. Sending it does not create a client relationship."
  }
};
