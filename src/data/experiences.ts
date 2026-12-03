import type { L } from "@/i18n/i18n";
import type { ImageKey } from "@/lib/images";

export type ExtraKey = "transfer" | "dinner" | "spa" | "hammam" | "tour";

export type ExperienceGroup = "bien-etre" | "table" | "decouvertes";

/** Lets two offers share one photo with different framing. */
export type ImageCrop = { position: string; zoom: number };

export type Experience = {
  id: string;
  group: ExperienceGroup;
  image: ImageKey;
  crop?: ImageCrop;
  title: L;
  kicker: L;
  description: L;
  /** short list of what is offered (treatments, services…) */
  highlights?: L[];
  duration: L;
  /** extra preselected on /reserver when the guest clicks "Demander" */
  extra?: ExtraKey;
  included?: boolean;
};

export const experienceGroups: { key: ExperienceGroup; title: L; intro: L }[] = [
  {
    key: "bien-etre",
    title: { fr: "Bien-être", en: "Wellbeing" },
    intro: {
      fr: "Un spa et un hammam traditionnel, deux rituels distincts pour se ressourcer après la médina.",
      en: "A spa and a traditional hammam, two distinct rituals to unwind after the medina.",
    },
  },
  {
    key: "table",
    title: { fr: "Table", en: "Table" },
    intro: {
      fr: "La cuisine marocaine et fassie, du petit-déjeuner au dîner en terrasse.",
      en: "Moroccan and Fassi cuisine, from breakfast to dinner on the terrace.",
    },
  },
  {
    key: "decouvertes",
    title: { fr: "Découvertes", en: "Discoveries" },
    intro: {
      fr: "La médina racontée par ceux qui y ont grandi, et les plus belles escapades autour de Fès.",
      en: "The medina told by those who grew up in it, and the finest escapes around Fès.",
    },
  },
];

export const extras: { key: ExtraKey; label: L }[] = [
  { key: "transfer", label: { fr: "Transfert aéroport", en: "Airport transfer" } },
  { key: "dinner", label: { fr: "Dîner au restaurant", en: "Dinner at the restaurant" } },
  { key: "spa", label: { fr: "Spa & soins bien-être", en: "Spa & wellness treatments" } },
  { key: "hammam", label: { fr: "Hammam traditionnel", en: "Traditional hammam" } },
  { key: "tour", label: { fr: "Visite guidée de la médina", en: "Guided medina tour" } },
];

export const experiences: Experience[] = [
  /* ---------- Bien-être ---------- */
  {
    id: "spa",
    group: "bien-etre",
    image: "home-exp-hammam",
    crop: { position: "28% 88%", zoom: 1.7 },
    title: { fr: "Spa & soins bien-être", en: "Spa & wellness treatments" },
    kicker: { fr: "Spa", en: "Spa" },
    description: {
      fr: "Dans le calme du spa, nos praticiennes proposent massages et soins du visage aux huiles et produits naturels du Maroc, en solo ou à deux.",
      en: "In the calm of the spa, our therapists offer massages and facials with Morocco's natural oils and products, alone or for two.",
    },
    highlights: [
      { fr: "Massage à l'huile d'argan", en: "Argan oil massage" },
      { fr: "Massage relaxant", en: "Relaxing massage" },
      { fr: "Massage deep tissue", en: "Deep tissue massage" },
      { fr: "Soins du visage", en: "Facials" },
      { fr: "Rituels en couple", en: "Couple rituals" },
    ],
    duration: { fr: "30 min à 2 h", en: "30 minutes to 2 hours" },
    extra: "spa",
  },
  {
    id: "hammam",
    group: "bien-etre",
    image: "home-exp-hammam",
    crop: { position: "50% 18%", zoom: 1.2 },
    title: { fr: "Hammam traditionnel", en: "Traditional hammam" },
    kicker: { fr: "Rituel", en: "Ritual" },
    description: {
      fr: "Sous la coupole de tadelakt percée d'étoiles, le rituel fassi commence par la chaleur et le savon noir, se poursuit par le gommage au kessa et s'achève par un enveloppement au rhassoul.",
      en: "Beneath the star-pierced tadelakt dome, the Fassi ritual begins with heat and black soap, continues with a kessa scrub and ends with a rhassoul wrap.",
    },
    highlights: [
      { fr: "Gommage au savon noir", en: "Black-soap gommage" },
      { fr: "Enveloppement au rhassoul", en: "Rhassoul wrap" },
      { fr: "Rituels hammam complets", en: "Full hammam rituals" },
    ],
    duration: { fr: "45 min à 1 h 30", en: "45 minutes to 1.5 hours" },
    extra: "hammam",
  },

  /* ---------- Table ---------- */
  {
    id: "restaurant",
    group: "table",
    image: "home-exp-table",
    title: { fr: "Le Restaurant", en: "The Restaurant" },
    kicker: { fr: "Cuisine marocaine & fassie", en: "Moroccan & Fassi cuisine" },
    description: {
      fr: "La cuisine de Fès est réputée la plus raffinée du Maroc. Pastilla, tajines confits, salades cuites et pâtisseries au miel, servis au patio ou en terrasse. Le déjeuner et le dîner sont ouverts aux hôtes extérieurs, sur réservation.",
      en: "Fès cuisine is said to be the most refined in Morocco. Pastilla, slow-cooked tagines, cooked salads and honey pastries, served in the patio or on the terrace. Lunch and dinner are open to outside guests, by reservation.",
    },
    highlights: [
      { fr: "Déjeuner & dîner sur réservation", en: "Lunch & dinner by reservation" },
      { fr: "Ouvert aux hôtes extérieurs", en: "Open to outside guests" },
      { fr: "Repas en terrasse", en: "Terrace dining" },
    ],
    duration: { fr: "Déjeuner et dîner", en: "Lunch and dinner" },
    extra: "dinner",
  },
  {
    id: "breakfast",
    group: "table",
    image: "exp-breakfast",
    title: { fr: "Le petit-déjeuner", en: "Breakfast" },
    kicker: { fr: "Inclus", en: "Included" },
    description: {
      fr: "Chaque matin, msemen et baghrir tout juste sortis de la poêle, miel de thym, amlou, fruits de saison, jus d'orange pressé et thé à la menthe. Le petit-déjeuner est inclus pour tous nos hôtes.",
      en: "Every morning, msemen and baghrir fresh from the pan, thyme honey, amlou, seasonal fruit, fresh orange juice and mint tea. Breakfast is included for all our guests.",
    },
    duration: { fr: "Chaque matin, 8 h – 10 h 30", en: "Every morning, 8:00 – 10:30" },
    included: true,
  },

  /* ---------- Découvertes ---------- */
  {
    id: "medina",
    group: "decouvertes",
    image: "home-exp-medina",
    title: { fr: "Visite guidée de la médina", en: "Guided medina tour" },
    kicker: { fr: "Découverte", en: "Discovery" },
    description: {
      fr: "Avec un guide officiel qui a grandi dans Fès el-Bali : la Quaraouiyine, les médersas, les souks des dinandiers et des teinturiers, les fondouks oubliés et les tanneries vues des terrasses.",
      en: "With an official guide who grew up in Fès el-Bali: Al Quaraouiyine, the madrasas, the coppersmiths' and dyers' souks, forgotten fondouks and the tanneries seen from the terraces.",
    },
    duration: { fr: "Demi-journée ou journée", en: "Half day or full day" },
    extra: "tour",
  },
  {
    id: "cooking",
    group: "decouvertes",
    image: "home-exp-cooking",
    title: { fr: "Atelier cuisine", en: "Cooking class" },
    kicker: { fr: "Savoir-faire", en: "Know-how" },
    description: {
      fr: "Marché au souk avec notre cuisinière, puis préparation d'un tajine, de salades marocaines et d'un thé à la menthe dans la cuisine du riad. Le repas se partage ensuite au patio.",
      en: "A market visit in the souk with our cook, then preparing a tagine, Moroccan salads and mint tea in the riad's kitchen. The meal is then shared in the patio.",
    },
    duration: { fr: "4 h environ", en: "About 4 hours" },
  },
  {
    id: "transfer",
    group: "decouvertes",
    image: "exp-transfer",
    title: { fr: "Transferts aéroport Fès-Saïss", en: "Fès-Saïss airport transfers" },
    kicker: { fr: "Arrivée sereine", en: "A smooth arrival" },
    description: {
      fr: "Un chauffeur vous attend à l'aéroport de Fès-Saïss ou à la gare, puis un membre de l'équipe vous accueille à la porte de la médina la plus proche et vous accompagne jusqu'au riad avec vos bagages.",
      en: "A driver meets you at Fès-Saïss airport or the train station, then a member of our team welcomes you at the nearest medina gate and walks you to the riad with your luggage.",
    },
    duration: { fr: "25 min environ", en: "About 25 minutes" },
    extra: "transfer",
  },
  {
    id: "excursions",
    group: "decouvertes",
    image: "exp-excursions",
    title: { fr: "Excursions", en: "Day trips" },
    kicker: { fr: "Au-delà de Fès", en: "Beyond Fès" },
    description: {
      fr: "Meknès l'impériale, les ruines romaines de Volubilis, les cèdres d'Ifrane et du Moyen Atlas, ou la ville bleue de Chefchaouen : des journées avec chauffeur, organisées selon votre rythme.",
      en: "Imperial Meknès, the Roman ruins of Volubilis, the cedars of Ifrane and the Middle Atlas, or the blue town of Chefchaouen: chauffeured days out, arranged at your own pace.",
    },
    duration: { fr: "Journée", en: "Full day" },
  },
];
