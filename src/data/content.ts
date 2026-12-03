import type { L } from "@/i18n/i18n";
import type { ImageKey } from "@/lib/images";

export const testimonials: { quote: L; name: string; country: L }[] = [
  {
    quote: {
      fr: "On pousse une porte dans une ruelle et l'on entre dans un autre siècle. Le patio, le silence, le thé servi sans qu'on le demande : nous n'avions jamais dormi aussi près de l'histoire.",
      en: "You push open a door in a narrow lane and step into another century. The patio, the silence, the tea served before you ask: we had never slept so close to history.",
    },
    name: "Claire & Antoine",
    country: { fr: "France", en: "France" },
  },
  {
    quote: {
      fr: "L'équipe nous a attendus à Bab R'cif avec une lanterne et a porté nos valises dans le dédale. Le lendemain, la visite de la médina avec leur guide a été le moment fort du voyage.",
      en: "The team waited for us at Bab R'cif with a lantern and carried our bags through the maze. The next day, the medina tour with their guide was the highlight of our trip.",
    },
    name: "James",
    country: { fr: "Royaume-Uni", en: "United Kingdom" },
  },
  {
    quote: {
      fr: "La bibliothèque est un rêve : des livres sur Fès dans toutes les langues, un fauteuil, un thé. Et le hammam en fin de journée, après les souks, puis une baignade dans la piscine du patio : indispensable.",
      en: "The library is a dream: books on Fès in every language, an armchair, a pot of tea. And the hammam at the end of the day, after the souks, then a swim in the patio pool: essential.",
    },
    name: "Lucía",
    country: { fr: "Espagne", en: "Spain" },
  },
  {
    quote: {
      fr: "Le dîner sur le rooftop, avec l'appel à la prière qui monte de toute la ville, restera gravé. La cuisine fassie de la maison est d'une finesse incroyable.",
      en: "Dinner on the rooftop, with the call to prayer rising from the whole city, will stay with us. The house's Fassi cooking is incredibly refined.",
    },
    name: "Yuki & Kenji",
    country: { fr: "Japon", en: "Japan" },
  },
];

export const crafts: { id: string; image: ImageKey; title: L; text: L }[] = [
  {
    id: "zellige",
    image: "riad-craft-zellige",
    title: { fr: "Zellige", en: "Zellige" },
    text: {
      fr: "Tesselles d'argile émaillée taillées une à une au marteau, puis assemblées à l'envers en étoiles et rosaces. Fès en est le berceau.",
      en: "Glazed clay tesserae cut one by one with a hammer, then assembled face down into stars and rosettes. Fès is its birthplace.",
    },
  },
  {
    id: "cedar",
    image: "riad-craft-cedar",
    title: { fr: "Cèdre sculpté", en: "Carved cedar" },
    text: {
      fr: "Le bois du Moyen Atlas, sculpté et peint pour les plafonds, les portes et les moucharabiehs. Il parfume la maison toute l'année.",
      en: "Wood from the Middle Atlas, carved and painted for ceilings, doors and mashrabiya screens. It scents the house all year round.",
    },
  },
  {
    id: "tadelakt",
    image: "riad-craft-tadelakt",
    title: { fr: "Tadelakt", en: "Tadelakt" },
    text: {
      fr: "Enduit de chaux poli au galet et nourri au savon noir. Doux au toucher et imperméable, il habille le hammam et les salles de bain.",
      en: "Lime plaster polished with a stone and sealed with black soap. Soft to the touch and waterproof, it lines the hammam and bathrooms.",
    },
  },
  {
    id: "gebs",
    image: "riad-craft-gebs",
    title: { fr: "Gebs", en: "Gebs" },
    text: {
      fr: "Le plâtre ciselé à main levée en arabesques, muqarnas et calligraphies, qui fait vibrer la lumière sur les arcs du patio.",
      en: "Plaster carved freehand into arabesques, muqarnas and calligraphy, making the light dance across the patio arches.",
    },
  },
];

export const values: { title: L; text: L }[] = [
  {
    title: { fr: "Le savoir", en: "Knowledge" },
    text: {
      fr: "Une bibliothèque ouverte à tous, des lectures sur Fès et ses savants, et des guides qui racontent la ville plutôt que de la réciter.",
      en: "A library open to all, reading on Fès and its scholars, and guides who tell the story of the city rather than recite it.",
    },
  },
  {
    title: { fr: "L'hospitalité", en: "Hospitality" },
    text: {
      fr: "Accueillir comme une famille fassie reçoit : le thé à l'arrivée, l'attention discrète, le temps pris pour chacun.",
      en: "Welcoming guests the way a Fassi family does: tea on arrival, discreet attention, time taken for everyone.",
    },
  },
  {
    title: { fr: "La transmission", en: "Heritage" },
    text: {
      fr: "Travailler avec les artisans, les producteurs et les guides de la médina, pour que la maison fasse vivre le quartier qui l'entoure.",
      en: "Working with the medina's craftspeople, producers and guides, so that the house supports the neighbourhood around it.",
    },
  },
];

export type FacilityKey =
  "pool" | "spa" | "hammam" | "restaurant" | "rooftop" | "library" | "comfort" | "transfer";

export const facilities: { key: FacilityKey; title: L; text: L }[] = [
  {
    key: "pool",
    title: { fr: "Piscine", en: "Swimming pool" },
    text: {
      fr: "Une vraie piscine au cœur du patio, entre les orangers.",
      en: "A real swimming pool in the heart of the patio, among the orange trees.",
    },
  },
  {
    key: "spa",
    title: { fr: "Spa", en: "Spa" },
    text: {
      fr: "Massages à l'argan, soins du visage, rituels en couple.",
      en: "Argan massages, facials, couple rituals.",
    },
  },
  {
    key: "hammam",
    title: { fr: "Hammam traditionnel", en: "Traditional hammam" },
    text: {
      fr: "Savon noir, gommage au kessa, rhassoul.",
      en: "Black soap, kessa scrub, rhassoul.",
    },
  },
  {
    key: "restaurant",
    title: { fr: "Restaurant", en: "Restaurant" },
    text: {
      fr: "Cuisine marocaine et fassie, ouvert aux hôtes extérieurs sur réservation.",
      en: "Moroccan and Fassi cuisine, open to outside guests by reservation.",
    },
  },
  {
    key: "rooftop",
    title: { fr: "Rooftop", en: "Rooftop" },
    text: {
      fr: "Repas en terrasse, vue sur les toits et les minarets.",
      en: "Terrace dining, views over rooftops and minarets.",
    },
  },
  {
    key: "library",
    title: { fr: "Bibliothèque", en: "Library" },
    text: {
      fr: "Livres sur Fès, le Maroc et ses savants.",
      en: "Books on Fès, Morocco and its scholars.",
    },
  },
  {
    key: "comfort",
    title: { fr: "Wi-Fi & climatisation", en: "Wi-Fi & air conditioning" },
    text: {
      fr: "Dans toute la maison, chauffage l'hiver.",
      en: "Throughout the house, heating in winter.",
    },
  },
  {
    key: "transfer",
    title: { fr: "Transfert aéroport", en: "Airport transfer" },
    text: { fr: "Fès-Saïss, sur demande.", en: "Fès-Saïss, on request." },
  },
];

export type GalleryCategory = "patio" | "chambres" | "rooftop" | "hammam" | "table" | "fes";

export const galleryCategories: { key: GalleryCategory; label: L }[] = [
  { key: "patio", label: { fr: "Patio", en: "Patio" } },
  { key: "chambres", label: { fr: "Chambres", en: "Rooms" } },
  { key: "rooftop", label: { fr: "Rooftop", en: "Rooftop" } },
  { key: "hammam", label: { fr: "Spa & Hammam", en: "Spa & Hammam" } },
  { key: "table", label: { fr: "Table", en: "Table" } },
  { key: "fes", label: { fr: "Fès", en: "Fès" } },
];

const roomAlt = (name: string, n: number): L => ({
  fr: `${name}, vue ${n}`,
  en: `${name}, view ${n}`,
});

export const gallery: { key: ImageKey; category: GalleryCategory; alt: L }[] = [
  {
    key: "home-hero",
    category: "patio",
    alt: {
      fr: "Le patio du riad, ses orangers et sa fontaine",
      en: "The riad's patio with orange trees and fountain",
    },
  },
  {
    key: "riad-hero",
    category: "patio",
    alt: {
      fr: "Le patio et sa piscine de zellige vus depuis la galerie",
      en: "The patio and its zellige pool seen from the gallery",
    },
  },
  {
    key: "home-intro-arch",
    category: "patio",
    alt: { fr: "Un arc sculpté ouvrant sur le patio", en: "A carved arch opening onto the patio" },
  },
  {
    key: "home-library",
    category: "patio",
    alt: {
      fr: "La bibliothèque du riad et son fauteuil bleu",
      en: "The riad library and its blue armchair",
    },
  },
  {
    key: "riad-restoration",
    category: "patio",
    alt: { fr: "Détail de la restauration de la maison", en: "Detail of the house's restoration" },
  },
  {
    key: "riad-craft-zellige",
    category: "patio",
    alt: { fr: "Zellige fassi taillé à la main", en: "Hand-cut Fassi zellige" },
  },
  {
    key: "riad-craft-cedar",
    category: "patio",
    alt: { fr: "Plafond en cèdre sculpté et peint", en: "Carved and painted cedar ceiling" },
  },
  {
    key: "riad-craft-tadelakt",
    category: "patio",
    alt: { fr: "Mur en tadelakt poli", en: "Polished tadelakt wall" },
  },
  {
    key: "riad-craft-gebs",
    category: "patio",
    alt: { fr: "Plâtre ciselé (gebs) sur un arc", en: "Carved plaster (gebs) on an arch" },
  },
  {
    key: "home-booking-cta",
    category: "patio",
    alt: {
      fr: "La porte du riad ouverte sur la ruelle, le soir",
      en: "The riad's door open onto the lane at night",
    },
  },
  {
    key: "home-rooftop-sunset",
    category: "rooftop",
    alt: {
      fr: "Le rooftop au coucher du soleil sur la médina",
      en: "The rooftop at sunset over the medina",
    },
  },
  {
    key: "home-exp-hammam",
    category: "hammam",
    alt: {
      fr: "Le hammam traditionnel et sa coupole de tadelakt",
      en: "The traditional hammam and its tadelakt dome",
    },
  },
  {
    key: "home-exp-table",
    category: "table",
    alt: {
      fr: "Le restaurant : une table dressée pour un dîner fassi en terrasse",
      en: "The restaurant: a table set for a Fassi dinner on the terrace",
    },
  },
  {
    key: "exp-breakfast",
    category: "table",
    alt: { fr: "Le petit-déjeuner marocain du riad", en: "The riad's Moroccan breakfast" },
  },
  {
    key: "home-exp-cooking",
    category: "table",
    alt: { fr: "Atelier cuisine dans la cuisine du riad", en: "Cooking class in the riad kitchen" },
  },
  ...(["fatima", "mariam", "andalous", "nour", "arz", "zellige", "yaqout"] as const).flatMap(
    (slug) => {
      const names: Record<string, string> = {
        fatima: "Suite Fatima",
        mariam: "Suite Mariam",
        andalous: "Suite Al Andalous",
        nour: "Chambre Nour",
        arz: "Chambre Arz",
        zellige: "Chambre Zellige",
        yaqout: "Chambre Yaqout",
      };
      return ([1, 2, 3] as const).map((n) => ({
        key: `room-${slug}-${n}` as ImageKey,
        category: "chambres" as const,
        alt: roomAlt(names[slug] ?? slug, n),
      }));
    },
  ),
  {
    key: "riad-quaraouiyine",
    category: "fes",
    alt: {
      fr: "La mosquée-université Al Quaraouiyine",
      en: "Al Quaraouiyine mosque and university",
    },
  },
  {
    key: "home-exp-medina",
    category: "fes",
    alt: { fr: "Une ruelle de la médina de Fès", en: "A lane in the Fès medina" },
  },
  {
    key: "fes-hero",
    category: "fes",
    alt: { fr: "Vue panoramique sur Fès el-Bali", en: "Panoramic view over Fès el-Bali" },
  },
  {
    key: "fes-tanneries",
    category: "fes",
    alt: { fr: "Les tanneries Chouara", en: "The Chouara tanneries" },
  },
  {
    key: "fes-seffarine",
    category: "fes",
    alt: { fr: "La place Seffarine des dinandiers", en: "Seffarine coppersmiths' square" },
  },
  {
    key: "fes-attarine",
    category: "fes",
    alt: { fr: "La cour de la médersa Attarine", en: "The courtyard of the Attarine madrasa" },
  },
  {
    key: "fes-boujloud",
    category: "fes",
    alt: { fr: "Bab Boujloud, la Porte Bleue", en: "Bab Boujloud, the Blue Gate" },
  },
  {
    key: "fes-nejjarine",
    category: "fes",
    alt: { fr: "La fontaine Nejjarine", en: "The Nejjarine fountain" },
  },
  {
    key: "fes-alley",
    category: "fes",
    alt: { fr: "Une ruelle ombragée de Fès el-Bali", en: "A shaded lane in Fès el-Bali" },
  },
  {
    key: "exp-transfer",
    category: "fes",
    alt: {
      fr: "Arrivée à Fès en voiture avec chauffeur",
      en: "Arriving in Fès with a private driver",
    },
  },
  {
    key: "exp-excursions",
    category: "fes",
    alt: { fr: "Excursion autour de Fès", en: "A day trip around Fès" },
  },
];
