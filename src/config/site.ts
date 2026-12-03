/**
 * Single source of truth for the brand and contact details.
 * Change the name here and it updates the header, footer, titles, meta, JSON-LD,
 * WhatsApp messages and alt texts.
 */
export const siteConfig = {
  siteName: "Riad",
  /** Public URL used for the sitemap and structured data. Update it when the domain is live. */
  siteUrl: "https://riad-fes.lovable.app",
  concept: {
    fr: "La maison du savoir et de l'hospitalité",
    en: "The house of knowledge and hospitality",
  },
  phoneDisplay: "+212 624 201 020",
  phoneE164: "+212624201020",
  whatsappNumber: "212624201020",
  email: "ibnkhaldounriad@gmail.com",
  address: {
    fr: "Fès el-Bali, à deux pas de la Quaraouiyine — Fès 30110, Maroc",
    en: "Fès el-Bali, steps from Al Quaraouiyine — Fès 30110, Morocco",
    street: "Fès el-Bali",
    locality: "Fès",
    postalCode: "30110",
    country: "MA",
  },
  geo: { latitude: 34.0646, longitude: -4.9737 },
  checkIn: "14:00",
  checkOut: "12:00",
  sisterRiad: {
    name: "Riad Ibn Khaldoun",
    url: "https://www.riad-ibnkhaldoun.com",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  priceFrom: { mad: 1200, eur: 110 },
  ogImage: "/og-image.jpg",
} as const;

export const { siteName } = siteConfig;

export const whatsappDefaultMessage = {
  fr: `Bonjour, je souhaite des informations sur le ${siteName}`,
  en: `Hello, I would like some information about ${siteName}`,
};
