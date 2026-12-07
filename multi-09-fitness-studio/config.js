// Edit this file to customize the whole site (all pages). Save it, refresh, done.
// All text below is PLACEHOLDER. Replace every line, price and class time before launch.
// Works for gyms, yoga, pilates, cycling, martial arts, dance and personal training studios.
window.SITE_CONFIG = {
  business: {
    name: "Sample Fitness",
    tagline: "Group training in Greenville",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Monday - Friday", time: "5:30 AM - 8:00 PM" },
      { days: "Saturday", time: "7:00 AM - 12:00 PM" },
      { days: "Sunday", time: "Closed" }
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
    heroImageAlt: "Placeholder: describe the photo, e.g. a morning class mid-workout"
  },

  seo: {
    title: "Sample Fitness | Gym and Fitness Classes in Greenville, SC",
    description: "Sample Fitness offers group fitness classes and coaching in Greenville, SC. Try your first class free.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "ExerciseGym", // or "SportsActivityLocation", "HealthClub"
    pages: {
      classes: { title: "Classes and Schedule | Sample Fitness | Greenville, SC", description: "Class types and the weekly schedule at Sample Fitness in Greenville, SC." },
      pricing: { title: "Pricing | Sample Fitness | Greenville, SC", description: "Memberships, class packs and the intro offer at Sample Fitness in Greenville, SC." },
      coaches: { title: "Coaches | Sample Fitness | Greenville, SC", description: "Meet the coaches at Sample Fitness in Greenville, SC." },
      contact: { title: "Try a Free Class | Sample Fitness | Greenville, SC", description: "Claim a free class at Sample Fitness in Greenville, SC." }
    }
  },

  // The main button on every page. Point it at the free class form or your booking app.
  trial: { label: "Try a free class", href: "contact.html" },
  // Your booking app (Mindbody, Wodify, Glofox, PushPress...). "" hides the button on the schedule.
  booking: { label: "Book a class", href: "https://example.com/book" },

  // The intro offer shown on Home and Pricing.
  intro: {
    heading: "New here?",
    offer: "Placeholder: First class free",
    text: "Placeholder: no experience needed. Every workout scales to you."
  },

  // ---- Home page ----
  home: {
    headline: "Stronger every week.",
    subheadline: "Placeholder: one or two sentences about the training and the community.",
    secondaryCta: { label: "See the schedule", href: "classes.html" },
    classesHeading: "Find your class",
    classesIntro: "Placeholder: one line about your classes.",
    startHeading: "How to start",
    start: [
      { title: "Claim your free class", text: "Placeholder: fill out the short form." },
      { title: "Meet a coach", text: "Placeholder: we show you around and talk goals." },
      { title: "Pick a plan", text: "Placeholder: choose what fits your week." }
    ]
  },

  // ---- Class types (Home cards use name/summary; Classes page uses description) ----
  classes: [
    { name: "Strength", length: "45 min", level: "All levels", summary: "Placeholder: one line.", description: "Placeholder: what happens in class and who it is for.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo" },
    { name: "Conditioning", length: "45 min", level: "All levels", summary: "Placeholder: one line.", description: "Placeholder: what happens in class and who it is for.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo" },
    { name: "Mobility", length: "30 min", level: "Beginner friendly", summary: "Placeholder: one line.", description: "Placeholder: what happens in class and who it is for.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo" }
  ],

  classesPage: {
    heading: "Classes and schedule",
    intro: "Placeholder: one line about what to expect.",
    scheduleHeading: "Weekly schedule",
    scheduleNote: "Placeholder: Schedule can change on holidays. Check the app for the latest.",
    typesHeading: "Class types"
  },
  schedule: [
    { day: "Monday", classes: [ { time: "6:00 AM", name: "Strength", coach: "Coach name" }, { time: "12:00 PM", name: "Conditioning", coach: "Coach name" }, { time: "5:30 PM", name: "Strength", coach: "Coach name" } ] },
    { day: "Tuesday", classes: [ { time: "6:00 AM", name: "Conditioning", coach: "Coach name" }, { time: "5:30 PM", name: "Mobility", coach: "Coach name" } ] },
    { day: "Wednesday", classes: [ { time: "6:00 AM", name: "Strength", coach: "Coach name" }, { time: "5:30 PM", name: "Conditioning", coach: "Coach name" } ] },
    { day: "Thursday", classes: [ { time: "6:00 AM", name: "Conditioning", coach: "Coach name" }, { time: "5:30 PM", name: "Strength", coach: "Coach name" } ] },
    { day: "Friday", classes: [ { time: "6:00 AM", name: "Strength", coach: "Coach name" }, { time: "12:00 PM", name: "Mobility", coach: "Coach name" } ] },
    { day: "Saturday", classes: [ { time: "8:00 AM", name: "Placeholder: community workout", coach: "Coach name" } ] }
  ],

  // ---- Pricing page ----
  pricingPage: {
    heading: "Pricing",
    intro: "Placeholder: simple plans, no surprises.",
    fineprint: "Placeholder: cancellation terms, sign-up fees, contract length.",
    faqHeading: "Membership questions"
  },
  plans: [
    { badge: "", name: "Drop-in", price: "$0", per: "per class", description: "Placeholder: for visitors.", features: ["Placeholder", "Placeholder"], cta: "Buy a drop-in", link: "https://example.com/buy" },
    { badge: "Most popular", name: "Unlimited", price: "$0", per: "per month", description: "Placeholder: for regulars.", features: ["Placeholder", "Placeholder", "Placeholder"], cta: "Start membership", link: "https://example.com/buy" },
    { badge: "", name: "10-class pack", price: "$0", per: "", description: "Placeholder: for flexible schedules.", features: ["Placeholder", "Placeholder"], cta: "Buy a pack", link: "https://example.com/buy" }
  ],
  pricingFaq: [
    { q: "Is there a contract?", a: "Placeholder answer." },
    { q: "Can I freeze my membership?", a: "Placeholder answer." },
    { q: "Do you offer student, military or family rates?", a: "Placeholder answer." }
  ],

  // ---- Coaches page ----
  coachesPage: { heading: "Coaches", intro: "Placeholder: one line about your coaching team." },
  coaches: [
    { name: "Coach name", role: "Owner / Head Coach", bio: "Placeholder: background and coaching style.", certs: ["Placeholder cert"], photo: "assets/placeholder.svg", photoAlt: "Placeholder: coach name" },
    { name: "Coach name", role: "Coach", bio: "Placeholder: background and coaching style.", certs: ["Placeholder cert"], photo: "assets/placeholder.svg", photoAlt: "Placeholder: coach name" },
    { name: "Coach name", role: "Coach", bio: "Placeholder: background and coaching style.", certs: [], photo: "assets/placeholder.svg", photoAlt: "Placeholder: coach name" }
  ],

  reviewsHeading: "What members say",
  // Replace with REAL reviews (with permission). No before/after claims you cannot back up. [] hides the section.
  reviews: [
    { quote: "Sample review. Replace with a real member quote.", name: "Member name", town: "" },
    { quote: "Sample review. Replace with a real member quote.", name: "Member name", town: "" },
    { quote: "Sample review. Replace with a real member quote.", name: "Member name", town: "" }
  ],

  // ---- Contact page ----
  visit: { heading: "The studio", parking: "Placeholder: where to park." },
  contact: {
    heading: "Try a free class",
    intro: "Placeholder: send this and a coach will reach out to set up your first visit.",
    goals: ["Get stronger", "Lose weight", "Feel better day to day", "Train for something", "Not sure yet"],
    faqHeading: "First class questions"
  },
  contactFaq: [
    { q: "What should I bring?", a: "Placeholder answer." },
    { q: "I'm out of shape. Is that OK?", a: "Placeholder answer." },
    { q: "How early should I arrive?", a: "Placeholder answer." }
  ]
};
