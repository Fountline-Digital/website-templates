// Edit this file to customize the whole site (all pages). Save it, refresh, done.
// All text below is PLACEHOLDER. Replace every line, price and hour before launch.
window.SITE_CONFIG = {
  business: {
    name: "Sample Kitchen",
    tagline: "Dinner, drinks and Sunday brunch downtown",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Tuesday - Thursday", time: "5:00 PM - 9:00 PM" },
      { days: "Friday - Saturday", time: "5:00 PM - 10:00 PM" },
      { days: "Sunday brunch", time: "10:00 AM - 2:00 PM" },
      { days: "Monday", time: "Closed" }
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
    heroImageAlt: "Placeholder: describe the photo, e.g. the dining room at night"
  },

  seo: {
    title: "Sample Kitchen | Restaurant in Greenville, SC",
    description: "Sample Kitchen is a restaurant in downtown Greenville, SC. See the menu, reserve a table and plan private events.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "Restaurant",
    extra: { servesCuisine: "Southern", priceRange: "$$$", acceptsReservations: "True" },
    pages: {
      menu: { title: "Menu | Sample Kitchen | Greenville, SC", description: "The menu at Sample Kitchen in Greenville, SC." },
      about: { title: "Our Story | Sample Kitchen | Greenville, SC", description: "The story and people behind Sample Kitchen in Greenville, SC." },
      events: { title: "Private Events and Catering | Sample Kitchen | Greenville, SC", description: "Private dining, parties and catering from Sample Kitchen in Greenville, SC." },
      visit: { title: "Hours, Location and Reservations | Sample Kitchen | Greenville, SC", description: "Hours, directions, parking and reservations for Sample Kitchen in Greenville, SC." }
    }
  },

  // Your reservation link (OpenTable, Resy, Tock, SevenRooms) or "tel:" to take them by phone.
  reserve: { label: "Reserve a table", href: "https://example.com/reserve" },

  announcement: "Placeholder: Now booking holiday parties. Delete this line to hide the bar.",

  // ---- Home page ----
  home: {
    headline: "Seasonal food. Southern hospitality.",
    subheadline: "Placeholder: one or two sentences about the food and the feel of the place.",
    secondaryCta: { label: "See the menu", href: "menu.html" },
    hoursLine: "Placeholder: Dinner Tuesday - Saturday, brunch Sunday",
    featuredHeading: "From the menu",
    featuredIntro: "Placeholder: a few dishes people come back for.",
    featured: [
      { name: "Placeholder dish", description: "Placeholder description.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the dish" },
      { name: "Placeholder dish", description: "Placeholder description.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the dish" },
      { name: "Placeholder dish", description: "Placeholder description.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the dish" }
    ],
    highlights: [
      { title: "Private dining", text: "Placeholder: rooms and catering for groups.", link: "events.html" },
      { title: "Happy hour", text: "Placeholder: days, times and specials.", link: "" },
      { title: "Gift cards", text: "Placeholder: available at the host stand or online.", link: "https://example.com/gift-cards" }
    ]
  },

  // ---- Menu page. Add or remove whole menus (Dinner, Brunch, Drinks...). Keep slug and anchor matching. ----
  menuPage: {
    heading: "Menu",
    intro: "Placeholder: the menu changes with the season.",
    allergenNote: "Placeholder: Please tell your server about any allergies. Consuming raw or undercooked foods may increase your risk of foodborne illness.",
    orderCta: { label: "Order takeout", href: "https://example.com/order" },
    pdfCta: { label: "Download PDF menu", href: "menu.pdf" }
  },
  menus: [
    {
      name: "Dinner", slug: "dinner", anchor: "#dinner", note: "Placeholder: Tuesday - Saturday from 5 PM",
      sections: [
        { name: "Starters", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "Vegetarian" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" }
        ] },
        { name: "Mains", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "Popular" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "Gluten free" }
        ] },
        { name: "Sides", items: [
          { name: "Placeholder", price: "$0", description: "", tag: "" },
          { name: "Placeholder", price: "$0", description: "", tag: "" }
        ] },
        { name: "Dessert", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" }
        ] }
      ]
    },
    {
      name: "Brunch", slug: "brunch", anchor: "#brunch", note: "Placeholder: Sundays 10 AM - 2 PM",
      sections: [
        { name: "Brunch", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" }
        ] }
      ]
    },
    {
      name: "Drinks", slug: "drinks", anchor: "#drinks", note: "",
      sections: [
        { name: "Cocktails", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" },
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" }
        ] },
        { name: "Beer and wine", items: [
          { name: "Placeholder", price: "$0", description: "Placeholder description.", tag: "" }
        ] }
      ]
    }
  ],

  // ---- About page ----
  about: {
    heading: "Our story",
    intro: "Placeholder: one line about the restaurant.",
    paragraphs: [
      "Placeholder: how the restaurant started and what it stands for.",
      "Placeholder: where ingredients come from, local farms you work with (real ones only)."
    ],
    image: "assets/placeholder.svg",
    imageAlt: "Placeholder: describe the photo"
  },
  peopleHeading: "In the kitchen",
  people: [
    { name: "Chef name", role: "Executive Chef", bio: "Placeholder: one or two lines.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: chef name" },
    { name: "Name", role: "Placeholder role", bio: "Placeholder: one or two lines.", photo: "assets/placeholder.svg", photoAlt: "Placeholder: name" }
  ],
  galleryHeading: "Photos",
  gallery: [
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" }
  ],

  // ---- Private events page ----
  eventsPage: {
    heading: "Private events and catering",
    intro: "Placeholder: one or two sentences about hosting with you.",
    options: [
      { title: "Private dining room", capacity: "Placeholder: seats up to 00", text: "Placeholder description.", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the room" },
      { title: "Full buyout", capacity: "Placeholder: up to 00 guests", text: "Placeholder description.", image: "", imageAlt: "" },
      { title: "Catering", capacity: "Placeholder: groups of 00+", text: "Placeholder description.", image: "", imageAlt: "" }
    ],
    formHeading: "Plan your event",
    formIntro: "Placeholder: send the details and our events team will follow up within two business days."
  },
  upcomingHeading: "Coming up",
  // Remove events once they pass. [] hides the section.
  upcoming: [
    { date: "Jan 00", title: "Placeholder: wine dinner", time: "6:30 PM", text: "Placeholder description.", link: "" }
  ],

  // ---- Visit page ----
  visit: {
    pageHeading: "Visit",
    intro: "Placeholder: one line welcoming guests.",
    reserveHeading: "Reservations",
    reserveText: "Placeholder: book online, or call for parties larger than 8.",
    heading: "Hours and location",
    parking: "Placeholder: where to park.",
    faqHeading: "Good to know"
  },
  visitFaq: [
    { q: "Do you take walk-ins?", a: "Placeholder answer." },
    { q: "Is there a dress code?", a: "Placeholder answer." },
    { q: "Can you handle allergies?", a: "Placeholder answer." },
    { q: "Do you have a kids menu?", a: "Placeholder answer." }
  ],

  reviewsHeading: "What guests say",
  // Replace with REAL reviews (with permission). [] hides the section.
  reviews: [
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" },
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" },
    { quote: "Sample review. Replace with a real guest quote.", name: "Guest name", town: "" }
  ]
};
