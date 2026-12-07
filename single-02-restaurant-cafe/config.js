// Edit this file to customize the whole site. Save it, refresh the page, done.
// All text below is PLACEHOLDER. Replace every line, price and hour before launch.
window.SITE_CONFIG = {
  business: {
    name: "Sample Cafe",
    tagline: "Coffee, breakfast and lunch in downtown Greenville",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Monday - Friday", time: "7:00 AM - 3:00 PM" },
      { days: "Saturday", time: "8:00 AM - 2:00 PM" },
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
    heroImageAlt: "Placeholder: describe the photo, e.g. latte and breakfast plate on the counter"
  },

  seo: {
    title: "Sample Cafe | Coffee, Breakfast and Lunch in Greenville, SC",
    description: "Sample Cafe serves coffee, breakfast and lunch in downtown Greenville, SC. See the menu, hours and directions.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "CafeOrCoffeeShop", // or "Restaurant", "Bakery", "BarOrPub"
    extra: { servesCuisine: "American", priceRange: "$$" }
  },

  // Optional one-line notice under the hero. "" hides it.
  announcement: "Placeholder: Now open Saturdays at 8 AM.",

  hero: {
    headline: "Good coffee. Real food. Right downtown.",
    subheadline: "Placeholder: one or two sentences about what you serve and why people come back.",
    primaryCta: { label: "See the menu", href: "#menu" },
    secondaryCta: { label: "Hours and directions", href: "#visit" },
    hoursLine: "Placeholder: Open daily for breakfast and lunch"
  },

  menu: {
    heading: "Menu",
    note: "Placeholder: prices and items change with the season. Ask about allergens.",
    // Link to online ordering (Toast, Square, DoorDash...) or a PDF menu. Remove a line to hide its button.
    orderCta: { label: "Order online", href: "https://example.com/order" },
    pdfCta: { label: "Download the full menu", href: "menu.pdf" },
    sections: [
      {
        name: "Coffee",
        note: "",
        items: [
          { name: "Drip coffee", price: "$0.00", description: "Placeholder description.", tag: "" },
          { name: "Latte", price: "$0.00", description: "Placeholder description.", tag: "Popular" },
          { name: "Cold brew", price: "$0.00", description: "Placeholder description.", tag: "" }
        ]
      },
      {
        name: "Breakfast",
        note: "Served until 11 AM",
        items: [
          { name: "Breakfast sandwich", price: "$0.00", description: "Placeholder description.", tag: "" },
          { name: "Avocado toast", price: "$0.00", description: "Placeholder description.", tag: "Vegetarian" },
          { name: "Yogurt and granola", price: "$0.00", description: "Placeholder description.", tag: "" }
        ]
      },
      {
        name: "Lunch",
        note: "",
        items: [
          { name: "Turkey club", price: "$0.00", description: "Placeholder description.", tag: "" },
          { name: "Seasonal salad", price: "$0.00", description: "Placeholder description.", tag: "" },
          { name: "Soup of the day", price: "$0.00", description: "Placeholder description.", tag: "" }
        ]
      },
      {
        name: "Bakery",
        note: "",
        items: [
          { name: "Muffin", price: "$0.00", description: "Placeholder description.", tag: "" },
          { name: "Cookie", price: "$0.00", description: "Placeholder description.", tag: "" }
        ]
      }
    ]
  },

  about: {
    heading: "Our story",
    paragraphs: [
      "Placeholder: who started the place, when, and what you care about.",
      "Placeholder: where your coffee or ingredients come from, if that matters to you."
    ],
    image: "assets/placeholder.svg",
    imageAlt: "Placeholder: describe the photo, e.g. the owners behind the counter"
  },

  galleryHeading: "From the kitchen",
  // Up to 6 photos looks best. Set gallery: [] to hide the section.
  gallery: [
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" }
  ],

  reviewsHeading: "What guests say",
  // Replace with REAL reviews (with permission). Set reviews: [] to hide the section.
  reviews: [
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" },
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" },
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" }
  ],

  visit: {
    heading: "Visit us",
    parking: "Placeholder: where to park.",
    features: ["Placeholder: Wi-Fi", "Outdoor seating", "Dog friendly", "Takeout"]
  },

  contact: {
    heading: "Catering and private events",
    intro: "Placeholder: tell us about your event and we will follow up with options and pricing.",
    eventTypes: ["Office breakfast or lunch", "Private party", "Coffee bar for an event"]
  }
};
