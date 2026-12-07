// Edit this file to customize the whole site. Save it, refresh the page, done.
// All text below is PLACEHOLDER. Replace every line before launch.
// Works for churches and for other nonprofits: rename headings like "Ministries" to "Programs".
window.SITE_CONFIG = {
  business: {
    name: "Sample Community Church",
    tagline: "A church for the whole family in Greenville",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    legal: "", // e.g. "Sample Org is a 501(c)(3) nonprofit. EIN 00-0000000"
    hours: []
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
    heroImageAlt: "Placeholder: describe the photo, e.g. families arriving on a Sunday morning"
  },

  seo: {
    title: "Sample Community Church | Greenville, SC",
    description: "Sample Community Church in Greenville, SC. Gathering times, what to expect, ministries, events and ways to give.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "Church" // or "NGO", "Organization"
  },

  announcement: "Placeholder: Special service times this week. Delete this line to hide the bar.",

  hero: {
    headline: "You belong here.",
    subheadline: "Placeholder: one or two welcoming sentences about who you are and who is invited.",
    primaryCta: { label: "Plan your visit", href: "#times" },
    secondaryCta: { label: "Who we are", href: "#about" }
  },
  actionBar: { label: "Plan a visit", href: "#times" },

  times: {
    heading: "Join us",
    list: [
      { day: "Sundays", time: "9:00 AM", name: "Placeholder: traditional service" },
      { day: "Sundays", time: "11:00 AM", name: "Placeholder: contemporary service" },
      { day: "Wednesdays", time: "6:30 PM", name: "Placeholder: midweek gathering" }
    ],
    livestreamUrl: "https://example.com/live", // "" hides the link
    expectHeading: "What to expect",
    expect: [
      { q: "What should I wear?", a: "Placeholder: your answer." },
      { q: "What about my kids?", a: "Placeholder: check-in, ages, safety." },
      { q: "How long is the service?", a: "Placeholder: your answer." },
      { q: "Where do I park?", a: "Placeholder: your answer." }
    ]
  },

  about: {
    heading: "Who we are",
    mission: "Placeholder: your mission in one sentence.",
    paragraphs: [
      "Placeholder: your story and the community you serve.",
      "Placeholder: what a newcomer should know."
    ],
    image: "",
    imageAlt: "",
    valuesHeading: "What we believe",
    values: ["Placeholder value", "Placeholder value", "Placeholder value"]
  },

  programsHeading: "Ministries",
  programs: [
    { title: "Kids", when: "Placeholder: Sundays during both services", text: "Placeholder description." },
    { title: "Students", when: "Placeholder: Wednesdays 6:30 PM", text: "Placeholder description." },
    { title: "Small groups", when: "Placeholder: throughout the week", text: "Placeholder description." },
    { title: "Outreach", when: "Placeholder: monthly", text: "Placeholder description." },
    { title: "Worship team", when: "Placeholder: rehearsals Thursdays", text: "Placeholder description." },
    { title: "Care", when: "Placeholder: anytime", text: "Placeholder description." }
  ],

  leadersHeading: "Our team",
  // Set leaders: [] to hide the section.
  leaders: [
    { name: "Leader name", role: "Lead Pastor", photo: "assets/placeholder.svg", photoAlt: "Placeholder: leader name" },
    { name: "Leader name", role: "Placeholder role", photo: "assets/placeholder.svg", photoAlt: "Placeholder: leader name" },
    { name: "Leader name", role: "Placeholder role", photo: "assets/placeholder.svg", photoAlt: "Placeholder: leader name" },
    { name: "Leader name", role: "Placeholder role", photo: "assets/placeholder.svg", photoAlt: "Placeholder: leader name" }
  ],

  eventsHeading: "Upcoming events",
  // Remove events once they pass. Set events: [] to hide the section.
  events: [
    { date: "Jan 00", title: "Placeholder event", time: "6:00 PM", location: "Fellowship hall", text: "Placeholder description.", link: "" },
    { date: "Jan 00", title: "Placeholder event", time: "10:00 AM", location: "Placeholder location", text: "Placeholder description.", link: "https://example.com/signup" }
  ],

  give: {
    heading: "Give",
    text: "Placeholder: one or two sentences about where gifts go.",
    // Your giving platform (Tithe.ly, Pushpay, Planning Center, Givebutter...).
    cta: { label: "Give online", href: "https://example.com/give" },
    note: "Placeholder: you can also give in person or by mail."
  },

  contact: {
    heading: "Get in touch",
    intro: "Placeholder: questions, prayer requests or ways to serve. We read every message.",
    topics: ["I'm new and have a question", "Prayer request", "I want to serve or volunteer", "Weddings and events"]
  }
};
