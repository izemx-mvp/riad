import type { L } from "@/i18n/i18n";

export type RoomCategory = "suite" | "chambre";
export type AmenityKey =
  "ac" | "wifi" | "safe" | "shower" | "toiletries" | "minibar" | "hairdryer" | "bathrobes";

export type Room = {
  slug: string;
  name: L;
  category: RoomCategory;
  size: number;
  adults: number;
  children: number;
  /** max people sleeping in the room, used by the capacity filter */
  capacity: number;
  occupancy: L;
  bed: L;
  features: L[];
  priceMad: number;
  priceEur: number;
  tagline: L;
  description: L;
};

export const sharedAmenities: { key: AmenityKey; label: L }[] = [
  { key: "ac", label: { fr: "Climatisation", en: "Air conditioning" } },
  { key: "wifi", label: { fr: "Wi-Fi", en: "Wi-Fi" } },
  { key: "safe", label: { fr: "Coffre-fort", en: "In-room safe" } },
  { key: "shower", label: { fr: "Douche à l'italienne", en: "Rain shower" } },
  { key: "toiletries", label: { fr: "Produits d'accueil bio", en: "Organic toiletries" } },
  { key: "minibar", label: { fr: "Minibar", en: "Minibar" } },
  { key: "hairdryer", label: { fr: "Sèche-cheveux", en: "Hairdryer" } },
  { key: "bathrobes", label: { fr: "Peignoirs", en: "Bathrobes" } },
];

export const rooms: Room[] = [
  {
    slug: "fatima",
    name: { fr: "Suite Fatima", en: "Fatima Suite" },
    category: "suite",
    size: 40,
    adults: 2,
    children: 2,
    capacity: 4,
    occupancy: { fr: "2 adultes + 2 enfants", en: "2 adults + 2 children" },
    bed: { fr: "Lit king size + canapé-lit", en: "King bed + sofa bed" },
    features: [
      { fr: "Salon privé", en: "Private salon" },
      { fr: "Vue sur le patio", en: "Patio view" },
    ],
    priceMad: 2200,
    priceEur: 200,
    tagline: {
      fr: "La grande suite familiale, ouverte sur le patio.",
      en: "The grand family suite, opening onto the patio.",
    },
    description: {
      fr: "La plus vaste de nos suites occupe tout un côté de la galerie. Son salon privé, meublé de banquettes basses et de cèdre sculpté, se prolonge par une chambre aux moucharabiehs qui filtrent la lumière du patio. Pensée pour les familles, elle accueille deux adultes et deux enfants sans rien sacrifier au calme.",
      en: "The largest of our suites spans a whole side of the gallery. Its private salon, furnished with low banquettes and carved cedar, leads to a bedroom where mashrabiya screens filter the light of the patio. Designed for families, it welcomes two adults and two children without giving up any of its calm.",
    },
  },
  {
    slug: "mariam",
    name: { fr: "Suite Mariam", en: "Mariam Suite" },
    category: "suite",
    size: 35,
    adults: 2,
    children: 1,
    capacity: 3,
    occupancy: { fr: "2 adultes + 1 enfant", en: "2 adults + 1 child" },
    bed: { fr: "Lit king size", en: "King bed" },
    features: [{ fr: "Cheminée", en: "Fireplace" }],
    priceMad: 1800,
    priceEur: 165,
    tagline: {
      fr: "Une suite intime autour de sa cheminée.",
      en: "An intimate suite gathered around its fireplace.",
    },
    description: {
      fr: "Murs en tadelakt couleur miel, plafond peint à la main et cheminée en plâtre ciselé : la Suite Mariam est faite pour les soirées d'hiver fassies, quand le feu crépite et que la médina s'endort. Un lit d'appoint peut y accueillir un enfant.",
      en: "Honey-toned tadelakt walls, a hand-painted ceiling and a fireplace framed in carved plaster: the Mariam Suite is made for winter evenings in Fès, when the fire crackles and the medina falls asleep. An extra bed can welcome a child.",
    },
  },
  {
    slug: "andalous",
    name: { fr: "Suite Al Andalous", en: "Al Andalous Suite" },
    category: "suite",
    size: 32,
    adults: 3,
    children: 0,
    capacity: 3,
    occupancy: { fr: "3 adultes", en: "3 adults" },
    bed: { fr: "Lit king size + lit simple en alcôve", en: "King bed + single bed in an alcove" },
    features: [{ fr: "Alcôve andalouse", en: "Andalusian alcove" }],
    priceMad: 1600,
    priceEur: 145,
    tagline: {
      fr: "L'héritage andalou de Fès, en trois couchages.",
      en: "The Andalusian heritage of Fès, sleeping three.",
    },
    description: {
      fr: "Hommage aux familles andalouses qui ont façonné le quartier de la rive droite, cette suite associe arcs polylobés, zellige vert et blanc et une alcôve abritant un lit simple. Idéale pour trois amis ou un parent accompagné d'un grand enfant.",
      en: "A tribute to the Andalusian families who shaped the city's right bank, this suite pairs lobed arches, green-and-white zellige and an alcove sheltering a single bed. Ideal for three friends, or a parent travelling with an older child.",
    },
  },
  {
    slug: "nour",
    name: { fr: "Chambre Nour", en: "Nour Room" },
    category: "chambre",
    size: 24,
    adults: 2,
    children: 0,
    capacity: 2,
    occupancy: { fr: "2 adultes", en: "2 adults" },
    bed: { fr: "Lit queen size", en: "Queen bed" },
    features: [{ fr: "Terrasse privée", en: "Private terrace" }],
    priceMad: 1200,
    priceEur: 110,
    tagline: {
      fr: "La lumière, et une terrasse à soi.",
      en: "Light, and a terrace of your own.",
    },
    description: {
      fr: "Nour signifie « lumière ». Installée au dernier étage, la chambre ouvre sur une terrasse privée tournée vers les toits de la médina et les minarets. Le matin, on y prend le thé à la menthe avant que la ville ne s'éveille.",
      en: "Nour means “light”. Set on the top floor, the room opens onto a private terrace facing the rooftops and minarets of the medina. In the morning, mint tea is served there before the city wakes up.",
    },
  },
  {
    slug: "arz",
    name: { fr: "Chambre Arz", en: "Arz Room" },
    category: "chambre",
    size: 22,
    adults: 2,
    children: 0,
    capacity: 2,
    occupancy: { fr: "2 adultes", en: "2 adults" },
    bed: { fr: "Lits jumeaux ou lit double", en: "Twin or double beds" },
    features: [{ fr: "Plafond en cèdre sculpté", en: "Carved cedar ceiling" }],
    priceMad: 1100,
    priceEur: 100,
    tagline: {
      fr: "Sous un plafond de cèdre du Moyen Atlas.",
      en: "Beneath a Middle Atlas cedar ceiling.",
    },
    description: {
      fr: "Arz, « le cèdre », tient son nom de son plafond sculpté et peint, restauré pièce par pièce par les menuisiers du quartier Nejjarine. Les lits peuvent être séparés ou réunis selon vos envies, et le bois parfume doucement la pièce.",
      en: "Arz, “the cedar”, takes its name from its carved and painted ceiling, restored piece by piece by the woodworkers of the Nejjarine quarter. The beds can be set apart or together, and the wood gently scents the room.",
    },
  },
  {
    slug: "zellige",
    name: { fr: "Chambre Zellige", en: "Zellige Room" },
    category: "chambre",
    size: 20,
    adults: 2,
    children: 0,
    capacity: 2,
    occupancy: { fr: "2 adultes", en: "2 adults" },
    bed: { fr: "Lit queen size", en: "Queen bed" },
    features: [{ fr: "Mur de zellige fassi", en: "Fassi zellige wall" }],
    priceMad: 1000,
    priceEur: 90,
    tagline: {
      fr: "Un mur entier de zellige taillé à la main.",
      en: "A whole wall of hand-cut zellige.",
    },
    description: {
      fr: "Derrière la tête de lit, des milliers de tesselles émaillées dessinent une étoile à huit branches, le motif signature de la maison. Une chambre graphique et apaisante, à quelques marches du patio.",
      en: "Behind the headboard, thousands of glazed tesserae form an eight-pointed star, the signature motif of the house. A graphic yet soothing room, a few steps from the patio.",
    },
  },
  {
    slug: "yaqout",
    name: { fr: "Chambre Yaqout", en: "Yaqout Room" },
    category: "chambre",
    size: 18,
    adults: 2,
    children: 0,
    capacity: 2,
    occupancy: { fr: "1 à 2 adultes", en: "1–2 adults" },
    bed: { fr: "Lit queen size", en: "Queen bed" },
    features: [{ fr: "Tons rubis", en: "Ruby tones" }],
    priceMad: 850,
    priceEur: 78,
    tagline: {
      fr: "Un écrin aux tons rubis, pour une ou deux personnes.",
      en: "A ruby-toned jewel box for one or two.",
    },
    description: {
      fr: "Yaqout, « le rubis », habille ses murs de velours grenat et de cuivre martelé. Compacte et chaleureuse, c'est la chambre des voyageurs solitaires et des couples qui passent leurs journées à arpenter la médina.",
      en: "Yaqout, “the ruby”, dresses its walls in garnet velvet and hammered copper. Compact and warm, it is the room for solo travellers and couples who spend their days exploring the medina.",
    },
  },
];

export function getRoom(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}

/** Non-breaking space, so prices never wrap. */
export const NBSP = String.fromCharCode(160);

export function formatMad(value: number) {
  // Manual grouping keeps server and client output identical (no ICU differences).
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) + NBSP + "MAD";
}
