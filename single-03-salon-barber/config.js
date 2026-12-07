// Edit this file to customize the whole site. Save it, refresh the page, done.
// All text below is PLACEHOLDER. Replace every line, price and hour before launch.
window.SITE_CONFIG = {
  business: {
    name: "Sample Salon",
    tagline: "Hair, color and grooming in Greenville",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Tuesday - Friday", time: "9:00 AM - 7:00 PM" },
      { days: "Saturday", time: "8:00 AM - 3:00 PM" },
      { days: "Sunday - Monday", time: "Closed" }
    ]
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
    heroImageAlt: "Placeholder: describe the photo, e.g. stylist finishing a client's cut"
  },

  seo: {
    title: "Sample Salon | Hair Salon and Barber in Greenville, SC",
    description: "Sample Salon offers cuts, color and grooming in Greenville, SC. See services and prices, meet the team and book online.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "HairSalon", // or "BarberShop", "BeautySalon", "NailSalon", "DaySpa"
    extra: { priceRange: "$$" }
  },

  // Your booking tool (Vagaro, Booksy, Square, Fresha, GlossGenius...). Used by every "Book" button.
  booking: {
    cta: { label: "Book online", href: "https://example.com/book" },
    walkIns: "Placeholder: Walk-ins welcome when a chair is open."
  },

  hero: {
    headline: "Look sharp. Feel like yourself.",
    subheadline: "Placeholder: one or two sentences about your style and who you love working with.",
    secondaryCta: { label: "See prices", href: "#services" }
  },

  servicesHeading: "Services and prices",
  servicesNote: "Placeholder: Prices are starting points. Final price depends on length and time.",
  serviceGroups: [
    {
      name: "Cuts",
      items: [
        { name: "Haircut", price: "$0+", time: "45 min" },
        { name: "Kids cut (12 and under)", price: "$0+", time: "30 min" },
        { name: "Beard trim", price: "$0", time: "15 min" }
      ]
    },
    {
      name: "Color",
      items: [
        { name: "Single process", price: "$0+", time: "90 min" },
        { name: "Highlights", price: "$0+", time: "2 hr" },
        { name: "Toner / gloss", price: "$0", time: "30 min" }
      ]
    },
    {
      name: "Styling",
      items: [
        { name: "Blowout", price: "$0", time: "45 min" },
        { name: "Event styling", price: "$0+", time: "60 min" }
      ]
    },
    {
      name: "Treatments",
      items: [
        { name: "Deep conditioning", price: "$0", time: "20 min" },
        { name: "Scalp treatment", price: "$0", time: "30 min" }
      ]
    }
  ],

  teamHeading: "Meet the team",
  // bookingUrl is optional: a direct link to that person's calendar. Set team: [] to hide the section.
  team: [
    { name: "Stylist name", role: "Owner / Stylist", bio: "Placeholder: specialties and years behind the chair.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: stylist name", bookingUrl: "" },
    { name: "Stylist name", role: "Stylist", bio: "Placeholder: specialties and years behind the chair.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: stylist name", bookingUrl: "" },
    { name: "Barber name", role: "Barber", bio: "Placeholder: specialties and years behind the chair.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: barber name", bookingUrl: "" }
  ],

  galleryHeading: "Recent work",
  // Your own work only. Set gallery: [] to hide.
  gallery: [
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the cut or color", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the cut or color", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the cut or color", caption: "" }
  ],
  social: { instagram: "https://instagram.com/example" },

  reviewsHeading: "What clients say",
  // Replace with REAL reviews (with permission). Set reviews: [] to hide the section.
  reviews: [
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "" },
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "" },
    { quote: "Sample review. Replace with a real client quote.", name: "Client name", town: "" }
  ],

  policiesHeading: "Good to know",
  policies: [
    { q: "What is your cancellation policy?", a: "Placeholder: e.g. please give 24 hours notice so we can offer the time to someone else." },
    { q: "Do you take walk-ins?", a: "Placeholder: your answer." },
    { q: "How early should I arrive?", a: "Placeholder: your answer." },
    { q: "What payment do you accept?", a: "Placeholder: your answer." }
  ],

  visit: {
    heading: "Visit us",
    parking: "Placeholder: where to park."
  },

  contact: {
    heading: "Questions?",
    intro: "Placeholder: to book, use the Book button. For anything else, send us a note.",
    topics: ["Wedding or event styling", "Gift cards", "Product question", "Join the team"]
  }
};
