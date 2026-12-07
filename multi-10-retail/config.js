// Edit this file to customize the whole site (all pages). Save it, refresh, done.
// All text below is PLACEHOLDER. Replace every line, product and price before launch.
// Works for boutiques, gift shops, bookstores, garden centers, bike shops and other local stores.
window.SITE_CONFIG = {
  business: {
    name: "Sample Goods",
    tagline: "Independent gift and home shop",
    phone: "(864) 555-0100",
    phoneHref: "tel:+18645550100",
    email: "hello@example.com",
    address: { street: "123 Main St", city: "Greenville", state: "SC", zip: "29601" },
    hours: [
      { days: "Monday - Saturday", time: "10:00 AM - 6:00 PM" },
      { days: "Sunday", time: "12:00 PM - 5:00 PM" }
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
    heroImageAlt: "Placeholder: describe the photo, e.g. the storefront window"
  },

  seo: {
    title: "Sample Goods | Gift and Home Shop in Greenville, SC",
    description: "Sample Goods is an independent shop in Greenville, SC. Browse what's in store, see hours and get directions.",
    url: "https://example.com/",
    ogImage: "https://example.com/og-image.jpg",
    businessType: "Store", // or "ClothingStore", "BookStore", "HomeGoodsStore", "GardenStore", "BikeStore"
    pages: {
      shop: { title: "Shop | Sample Goods | Greenville, SC", description: "Browse products in store at Sample Goods in Greenville, SC." },
      about: { title: "Our Story | Sample Goods | Greenville, SC", description: "The story behind Sample Goods, an independent shop in Greenville, SC." },
      contact: { title: "Visit and Contact | Sample Goods | Greenville, SC", description: "Hours, directions, store policies and contact for Sample Goods in Greenville, SC." }
    }
  },

  // The Shop button in the header and hero. Use "shop.html", or your Shopify / Square store link.
  shopCta: { label: "Shop now", href: "shop.html" },

  announcement: "Placeholder: Free gift wrap all December. Delete this line to hide the bar.",

  // ---- Home page ----
  home: {
    headline: "Things worth keeping.",
    subheadline: "Placeholder: one or two sentences about what you carry and why people love shopping with you.",
    secondaryCta: { label: "Hours and directions", href: "contact.html" },
    hoursLine: "Placeholder: Open 7 days a week downtown",
    categoriesHeading: "Shop by category",
    featuredHeading: "New and noteworthy",
    featuredIntro: "Placeholder: a few things that just came in.",
    perks: [
      { title: "Placeholder: free gift wrap", text: "Placeholder: a real perk." },
      { title: "Placeholder: local pickup", text: "Placeholder: a real perk." },
      { title: "Placeholder: special orders", text: "Placeholder: a real perk." }
    ]
  },

  // Product fields: name, price, description, tag ("New", "Local", "Sale"), image, imageAlt,
  // and optional cta + link (e.g. "Buy online" to your Shopify product page). Leave link "" to hide the button.
  featured: [
    { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "New", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "Buy online", link: "https://example.com/product" },
    { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "Local", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" },
    { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" },
    { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" }
  ],

  // ---- Shop page. Each category has its own section; keep slug and anchor matching. ----
  shopPage: {
    heading: "Shop",
    intro: "Placeholder: a sample of what's in store. Stock changes often, so call to check.",
    noticeHeading: "Don't see it?",
    noticeText: "Placeholder: we can special order most items. Ask us.",
    onlineCta: { label: "Shop our online store", href: "https://example.com/store" }
  },
  categories: [
    {
      name: "Home", slug: "home-goods", anchor: "shop.html#home-goods", description: "Placeholder: one line.",
      image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo",
      products: [
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" },
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" },
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" }
      ]
    },
    {
      name: "Gifts", slug: "gifts", anchor: "shop.html#gifts", description: "Placeholder: one line.",
      image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo",
      products: [
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" },
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" }
      ]
    },
    {
      name: "Local makers", slug: "local", anchor: "shop.html#local", description: "Placeholder: one line.",
      image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo",
      products: [
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "Local", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" }
      ]
    },
    {
      name: "Sale", slug: "sale", anchor: "shop.html#sale", description: "Placeholder: one line.",
      image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the photo",
      products: [
        { name: "Placeholder product", price: "$0", description: "Placeholder description.", tag: "Sale", image: "assets/placeholder.svg", imageAlt: "Placeholder: describe the product", cta: "", link: "" }
      ]
    }
  ],

  // ---- About page ----
  about: {
    heading: "Our story",
    intro: "Placeholder: one line about the shop.",
    paragraphs: [
      "Placeholder: how the shop started and what you look for in what you carry.",
      "Placeholder: your role in the neighborhood."
    ],
    image: "assets/placeholder.svg",
    imageAlt: "Placeholder: describe the photo",
    makersHeading: "Brands and makers we carry",
    makers: ["Placeholder brand", "Placeholder brand", "Placeholder maker", "Placeholder maker"]
  },
  galleryHeading: "Inside the shop",
  gallery: [
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" },
    { src: "assets/placeholder.svg", alt: "Placeholder: describe the photo", caption: "" }
  ],

  reviewsHeading: "What customers say",
  // Replace with REAL reviews (with permission). [] hides the section.
  reviews: [
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "" },
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "" },
    { quote: "Sample review. Replace with a real customer quote.", name: "Customer name", town: "" }
  ],

  // ---- Visit and contact page ----
  visit: { heading: "Visit the shop", parking: "Placeholder: where to park." },
  contact: {
    heading: "Visit and contact",
    intro: "Placeholder: one welcoming line.",
    formHeading: "Ask us anything",
    formIntro: "Placeholder: check stock, request a special order or ask about gift cards.",
    topics: ["Is this in stock?", "Special order", "Gift cards", "Selling my products in your shop"],
    policiesHeading: "Store policies"
  },
  policies: [
    { q: "What is your return policy?", a: "Placeholder answer." },
    { q: "Do you ship?", a: "Placeholder answer." },
    { q: "Do you offer gift cards?", a: "Placeholder answer." },
    { q: "Can I place a special order?", a: "Placeholder answer." }
  ]
};
