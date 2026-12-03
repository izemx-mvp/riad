import type { L } from "@/i18n/i18n";
import type { ImageKey } from "@/lib/images";

export type Landmark = {
  id: string;
  name: L;
  minutes: number;
  description: L;
  image?: ImageKey;
  /** position on the illustrated map, in % of the map frame */
  map: { x: number; y: number };
};

export const landmarks: Landmark[] = [
  {
    id: "quaraouiyine",
    name: { fr: "Al Quaraouiyine", en: "Al Quaraouiyine" },
    minutes: 3,
    description: {
      fr: "Fondée en 859, la plus ancienne université du monde encore en activité. Sa bibliothèque, restaurée, conserve des manuscrits millénaires.",
      en: "Founded in 859, the oldest university in the world still in operation. Its restored library holds manuscripts over a thousand years old.",
    },
    image: "riad-quaraouiyine",
    map: { x: 40, y: 40 },
  },
  {
    id: "seffarine",
    name: { fr: "Place Seffarine", en: "Seffarine Square" },
    minutes: 4,
    description: {
      fr: "La place des dinandiers, où l'on martèle le cuivre depuis des siècles à l'ombre d'un figuier.",
      en: "The coppersmiths' square, where copper has been hammered for centuries in the shade of a fig tree.",
    },
    image: "fes-seffarine",
    map: { x: 62, y: 56 },
  },
  {
    id: "attarine",
    name: { fr: "Médersa Attarine", en: "Attarine Madrasa" },
    minutes: 4,
    description: {
      fr: "Joyau mérinide du XIVe siècle : zellige, stuc ciselé et cèdre sculpté dans une cour d'une finesse rare.",
      en: "A 14th-century Merinid jewel: zellige, carved stucco and sculpted cedar around a courtyard of rare delicacy.",
    },
    image: "fes-attarine",
    map: { x: 34, y: 26 },
  },
  {
    id: "rcif",
    name: { fr: "Bab R'cif (parking / taxi)", en: "Bab R'cif (parking / taxi)" },
    minutes: 7,
    description: {
      fr: "La porte la plus proche accessible en voiture. Nous y accueillons nos hôtes et portons les bagages jusqu'au riad.",
      en: "The nearest gate reachable by car. We meet our guests there and carry the luggage to the riad.",
    },
    map: { x: 76, y: 74 },
  },
  {
    id: "tanneries",
    name: { fr: "Tanneries Chouara", en: "Chouara Tanneries" },
    minutes: 8,
    description: {
      fr: "Les cuves de couleurs vues des terrasses des maroquiniers : le spectacle le plus célèbre de Fès.",
      en: "The dye vats seen from the leather shops' terraces: the most famous sight in Fès.",
    },
    image: "fes-tanneries",
    map: { x: 72, y: 24 },
  },
  {
    id: "nejjarine",
    name: { fr: "Musée Nejjarine", en: "Nejjarine Museum" },
    minutes: 8,
    description: {
      fr: "Un ancien fondouk de caravaniers devenu musée des arts et métiers du bois, avec une terrasse sur la médina.",
      en: "A former caravanserai turned museum of woodcraft, with a terrace overlooking the medina.",
    },
    image: "fes-nejjarine",
    map: { x: 22, y: 50 },
  },
  {
    id: "bouinania",
    name: { fr: "Médersa Bou Inania", en: "Bou Inania Madrasa" },
    minutes: 15,
    description: {
      fr: "La plus monumentale des médersas de Fès, avec sa clepsydre et son minaret visible de toute la ville.",
      en: "The most monumental madrasa in Fès, with its water clock and a minaret visible across the city.",
    },
    map: { x: 14, y: 30 },
  },
  {
    id: "boujloud",
    name: { fr: "Bab Boujloud", en: "Bab Boujloud" },
    minutes: 18,
    description: {
      fr: "La Porte Bleue, entrée emblématique de la médina, tournée vers les jardins de Jnan Sbil.",
      en: "The Blue Gate, the medina's iconic entrance, facing the Jnan Sbil gardens.",
    },
    image: "fes-boujloud",
    map: { x: 8, y: 14 },
  },
];

export type FaqId =
  | "checkin"
  | "transfer"
  | "parking"
  | "children"
  | "breakfast"
  | "payment"
  | "cancellation"
  | "accessibility";

export const faq: { id: FaqId; q: L; a: L }[] = [
  {
    id: "checkin",
    q: {
      fr: "À quelle heure se font l'arrivée et le départ ?",
      en: "What are the check-in and check-out times?",
    },
    a: {
      fr: "Les chambres sont disponibles à partir de 14 h et doivent être libérées avant 12 h. Nous gardons volontiers vos bagages avant et après, et proposons selon disponibilité une arrivée anticipée ou un départ tardif.",
      en: "Rooms are available from 2 pm and should be vacated by 12 noon. We are happy to store your luggage before and after, and offer early check-in or late check-out when available.",
    },
  },
  {
    id: "transfer",
    q: {
      fr: "Proposez-vous un transfert depuis l'aéroport ?",
      en: "Do you offer an airport transfer?",
    },
    a: {
      fr: "Oui. Un chauffeur vous attend à l'aéroport de Fès-Saïss ou à la gare, puis un membre de l'équipe vous accompagne à pied de la porte Bab R'cif jusqu'au riad. Indiquez-le simplement dans votre demande de réservation.",
      en: "Yes. A driver meets you at Fès-Saïss airport or the train station, then a member of our team walks you from Bab R'cif gate to the riad. Simply mention it in your booking request.",
    },
  },
  {
    id: "parking",
    q: { fr: "Où puis-je me garer ?", en: "Where can I park?" },
    a: {
      fr: "La médina est piétonne. Un parking gardé se trouve à Bab R'cif, à 7 minutes à pied. Prévenez-nous de votre heure d'arrivée : nous venons vous chercher et portons vos bagages.",
      en: "The medina is car-free. A guarded car park is located at Bab R'cif, a 7-minute walk away. Let us know your arrival time: we will meet you and carry your luggage.",
    },
  },
  {
    id: "children",
    q: { fr: "Les enfants sont-ils les bienvenus ?", en: "Are children welcome?" },
    a: {
      fr: "Bien sûr. La Suite Fatima accueille deux enfants, la Suite Mariam un enfant. Le patio abrite une piscine : nous demandons aux parents de garder un œil sur les plus petits.",
      en: "Of course. The Fatima Suite sleeps two children and the Mariam Suite one. The patio has a swimming pool, so we ask parents to keep an eye on little ones.",
    },
  },
  {
    id: "breakfast",
    q: { fr: "Le petit-déjeuner est-il inclus ?", en: "Is breakfast included?" },
    a: {
      fr: "Oui, le petit-déjeuner fassi est inclus pour tous nos hôtes. Il est servi au patio ou sur le rooftop. Notre restaurant propose aussi le déjeuner et le dîner, sur réservation.",
      en: "Yes, a Fassi breakfast is included for all guests. It is served in the patio or on the rooftop. Our restaurant also serves lunch and dinner, by reservation.",
    },
  },
  {
    id: "payment",
    q: {
      fr: "Quels moyens de paiement acceptez-vous ?",
      en: "Which payment methods do you accept?",
    },
    a: {
      fr: "Espèces (dirhams ou euros), cartes bancaires Visa et Mastercard, ainsi que le virement bancaire pour l'acompte. Les modalités vous sont précisées avec la confirmation.",
      en: "Cash (dirhams or euros), Visa and Mastercard, and bank transfer for the deposit. Details are given with your confirmation.",
    },
  },
  {
    id: "cancellation",
    q: { fr: "Quelles sont les conditions d'annulation ?", en: "What is the cancellation policy?" },
    a: {
      fr: "Les conditions dépendent de la saison et de la durée du séjour ; elles vous sont communiquées par écrit avec la confirmation de votre réservation, avant tout paiement.",
      en: "Terms depend on the season and length of stay; they are sent to you in writing with your booking confirmation, before any payment.",
    },
  },
  {
    id: "accessibility",
    q: { fr: "La médina est-elle accessible ?", en: "Is the medina accessible?" },
    a: {
      fr: "Les ruelles de Fès el-Bali sont étroites, pavées et parfois en pente, et le riad compte plusieurs niveaux sans ascenseur. Contactez-nous avant de réserver : nous vous conseillerons la chambre la plus adaptée.",
      en: "The lanes of Fès el-Bali are narrow, cobbled and sometimes steep, and the riad has several levels without a lift. Contact us before booking and we will suggest the most suitable room.",
    },
  },
];

export const timeline: { year: L; title: L; text: L }[] = [
  {
    year: { fr: "859", en: "859" },
    title: { fr: "Al Quaraouiyine", en: "Al Quaraouiyine" },
    text: {
      fr: "Sur la rive gauche de l'oued Fès, une mosquée devient lieu d'enseignement : la Quaraouiyine, aujourd'hui la plus ancienne université du monde en activité.",
      en: "On the left bank of the Fès river, a mosque becomes a place of learning: Al Quaraouiyine, today the oldest university in the world still in operation.",
    },
  },
  {
    year: { fr: "XIIIe – XIVe s.", en: "13th – 14th c." },
    title: { fr: "Fès mérinide", en: "Merinid Fès" },
    text: {
      fr: "Capitale des Mérinides, Fès se couvre de médersas, de fontaines et de fondouks. Savants et voyageurs, d'Ibn Khaldoun à Léon l'Africain, y font étape.",
      en: "As the Merinid capital, Fès fills with madrasas, fountains and fondouks. Scholars and travellers, from Ibn Khaldoun to Leo Africanus, stop here.",
    },
  },
  {
    year: { fr: "Restauration", en: "Restoration" },
    title: { fr: "La maison retrouvée", en: "The house reborn" },
    text: {
      fr: "Maâlems zelligeurs, menuisiers et plâtriers de la médina redonnent vie à une demeure fassie traditionnelle bâtie autour de son patio, avec les techniques et les matériaux d'autrefois.",
      en: "Master zellige cutters, woodworkers and plasterers from the medina bring a traditional Fassi house built around its patio back to life, using the techniques and materials of the past.",
    },
  },
  {
    year: { fr: "2027", en: "2027" },
    title: { fr: "Ouverture", en: "Opening" },
    text: {
      fr: "La maison ouvre ses portes en maison d'hôtes : sept chambres et suites, une piscine, un spa, un hammam traditionnel, un restaurant, une bibliothèque et un rooftop sur la médina.",
      en: "The house opens as a guesthouse: seven rooms and suites, a pool, a spa, a traditional hammam, a restaurant, a library and a rooftop over the medina.",
    },
  },
];
