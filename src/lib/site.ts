import { siteConfig, siteName } from "@/config/site";
import { rooms } from "@/data/rooms";

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

type SeoInput = { title: string; description: string };

/** Per-route head(): FR title + description, Open Graph and Twitter tags. */
export function seo({ title, description }: SeoInput) {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: siteConfig.ogImage },
    { property: "og:site_name", content: siteName },
    { property: "og:locale", content: "fr_FR" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: siteConfig.ogImage },
  ];
}

/** schema.org Hotel structured data. */
export function hotelJsonLd(extra?: Record<string, unknown>) {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: siteName,
    description: `${siteName} — ${siteConfig.concept.fr}. Maison d'hôtes au cœur de Fès el-Bali, à deux pas de la Quaraouiyine, avec piscine, spa, hammam traditionnel et restaurant.`,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    priceRange: `${Math.min(...rooms.map((r) => r.priceMad))} – ${Math.max(...rooms.map((r) => r.priceMad))} MAD`,
    currenciesAccepted: "MAD, EUR",
    checkinTime: siteConfig.checkIn,
    checkoutTime: siteConfig.checkOut,
    numberOfRooms: rooms.length,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    amenityFeature: [
      "Piscine",
      "Spa",
      "Hammam traditionnel",
      "Restaurant",
      "Rooftop",
      "Bibliothèque",
      "Wi-Fi",
      "Climatisation",
      "Transfert aéroport",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...extra,
  };
}

/** JSON-LD <script> entry for a route's head().scripts. */
export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
