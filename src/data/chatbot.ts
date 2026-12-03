/**
 * Scripted concierge: intents, keywords and answers.
 * Every fact comes from the site's own data (config, rooms, experiences, FAQ,
 * facilities, landmarks); only short linking sentences are written here.
 */
import { siteConfig } from "@/config/site";
import { facilities } from "@/data/content";
import { experiences, type Experience } from "@/data/experiences";
import { faq, landmarks, type FaqId } from "@/data/fes";
import { rooms } from "@/data/rooms";
import type { L } from "@/i18n/i18n";

export type IntentId =
  | "greeting"
  | "thanks"
  | "menu"
  | "rooms"
  | "spa"
  | "hammam"
  | "pool"
  | "restaurant"
  | "breakfast"
  | "experiences"
  | "access"
  | "transfer"
  | "checkin"
  | "children"
  | "parking"
  | "payment"
  | "cancellation"
  | "accessibility"
  | "wifi"
  | "pets"
  | "contact"
  | "sister"
  | "booking";

export type ChatAttachment =
  | { type: "rooms" }
  | { type: "experiences"; ids: string[] }
  | { type: "link"; to: string; hash?: string; label: L }
  | { type: "external"; href: string; label: L }
  | { type: "contact" };

export type Intent = {
  id: IntentId;
  keywords: { fr: readonly string[]; en: readonly string[] };
  answer: L;
  quickReplies: IntentId[];
  attachments?: ChatAttachment[];
};

/* ---------- helpers reading the site data ---------- */

const join = (parts: L[], sep = " "): L => ({
  fr: parts.map((p) => p.fr).join(sep),
  en: parts.map((p) => p.en).join(sep),
});

function exp(id: string): Experience {
  const e = experiences.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown experience "${id}" in chatbot data`);
  return e;
}

function faqAnswer(id: FaqId): L {
  const f = faq.find((x) => x.id === id);
  if (!f) throw new Error(`Unknown FAQ "${id}" in chatbot data`);
  return f.a;
}

function facility(key: (typeof facilities)[number]["key"]) {
  const f = facilities.find((x) => x.key === key);
  if (!f) throw new Error(`Unknown facility "${key}" in chatbot data`);
  return f;
}

const durationLine = (e: Experience): L => ({
  fr: `Durée : ${e.duration.fr}.`,
  en: `Duration: ${e.duration.en}.`,
});

const minSize = Math.min(...rooms.map((r) => r.size));
const maxSize = Math.max(...rooms.map((r) => r.size));
const nearby = landmarks.slice(0, 4);
const walkTimes: L = {
  fr: nearby.map((l) => `${l.name.fr} ${l.minutes} min`).join(" · "),
  en: nearby.map((l) => `${l.name.en} ${l.minutes} min`).join(" · "),
};
const discoveries = experiences.filter((e) => e.group === "decouvertes" && e.id !== "transfer");

/** Said whenever rooms or dates come up: the bot never confirms availability. */
export const availabilityNote: L = {
  fr: "Notre équipe vous confirmera la disponibilité pour vos dates.",
  en: "Our team will confirm availability for your dates.",
};

/* ---------- conversation copy ---------- */

export const botName: L = { fr: "Concierge du Riad", en: "Riad Concierge" };
export const botStatus: L = { fr: "Répond instantanément", en: "Replies instantly" };

export const welcome: L = {
  fr: "Bienvenue au Riad. Je peux vous renseigner sur nos chambres, le spa, le restaurant, la médina ou préparer votre demande de réservation.",
  en: "Welcome to the Riad. I can tell you about our rooms, the spa, the restaurant, the medina, or prepare your booking request.",
};

export const fallback: L = {
  fr: "Je n'ai pas bien compris, pardonnez-moi. Voici ce que je peux vous proposer — ou écrivez directement à l'équipe sur WhatsApp.",
  en: "Sorry, I didn't quite understand. Here is what I can help with — or write to the team directly on WhatsApp.",
};

export const mainMenu: IntentId[] = ["rooms", "spa", "restaurant", "booking", "access", "contact"];

export const chipLabels: Record<IntentId, L> = {
  greeting: { fr: "Bonjour", en: "Hello" },
  thanks: { fr: "Merci", en: "Thank you" },
  menu: { fr: "Menu", en: "Menu" },
  rooms: { fr: "Chambres & tarifs", en: "Rooms & rates" },
  spa: { fr: "Spa & Hammam", en: "Spa & Hammam" },
  hammam: { fr: "Hammam", en: "Hammam" },
  pool: { fr: "Piscine", en: "Pool" },
  restaurant: { fr: "Restaurant", en: "Restaurant" },
  breakfast: { fr: "Petit-déjeuner", en: "Breakfast" },
  experiences: { fr: "Expériences", en: "Experiences" },
  access: { fr: "Accès & médina", en: "Getting here & medina" },
  transfer: { fr: "Transfert aéroport", en: "Airport transfer" },
  checkin: { fr: "Arrivée & départ", en: "Check-in & check-out" },
  children: { fr: "Enfants", en: "Children" },
  parking: { fr: "Parking", en: "Parking" },
  payment: { fr: "Paiement", en: "Payment" },
  cancellation: { fr: "Annulation", en: "Cancellation" },
  accessibility: { fr: "Accessibilité", en: "Accessibility" },
  wifi: { fr: "Wi-Fi", en: "Wi-Fi" },
  pets: { fr: "Animaux", en: "Pets" },
  contact: { fr: "Parler à l'équipe", en: "Talk to the team" },
  sister: { fr: "Riad sœur", en: "Sister riad" },
  booking: { fr: "Réserver", en: "Book" },
};

/* ---------- intents (order = priority on a tie) ---------- */

export const intents: Intent[] = [
  {
    id: "booking",
    keywords: {
      fr: ["reserv", "reserver une chambre", "faire une reservation", "disponibilite", "dispo", "sejour du"],
      en: ["book", "booking", "reserve", "reservation", "availability", "available"],
    },
    answer: {
      fr: "Préparons votre demande ensemble, en quelques questions.",
      en: "Let's prepare your request together, in a few questions.",
    },
    quickReplies: [],
  },
  {
    id: "pets",
    keywords: {
      fr: ["animal", "animaux", "chien", "chat"],
      en: ["pet", "pets", "dog", "cat", "animal"],
    },
    answer: {
      fr: "Pour les animaux de compagnie, écrivez-nous avant de réserver : notre équipe vous répondra selon la chambre et vos dates.",
      en: "For pets, please write to us before booking: our team will answer depending on the room and your dates.",
    },
    quickReplies: ["contact", "menu"],
  },
  {
    id: "rooms",
    keywords: {
      fr: ["chambre", "suite", "tarif", "prix", "combien", "cout", "nuit", "personne", "famille", "adulte", "lit"],
      en: ["room", "suite", "rate", "price", "how much", "cost", "night", "people", "family", "adult", "bed"],
    },
    answer: join([
      {
        fr: `Nos ${rooms.length} chambres et suites ouvrent toutes sur le patio, de ${minSize} à ${maxSize} m². Tarifs « à partir de », par nuit, petit-déjeuner inclus.`,
        en: `All ${rooms.length} rooms and suites open onto the patio, from ${minSize} to ${maxSize} m². “From” rates, per night, breakfast included.`,
      },
      availabilityNote,
    ]),
    quickReplies: ["booking", "children", "checkin", "contact"],
    attachments: [{ type: "rooms" }],
  },
  {
    id: "spa",
    keywords: {
      fr: ["spa", "soin", "massage", "bien etre", "detente", "visage", "argan"],
      en: ["spa", "treatment", "massage", "wellness", "wellbeing", "relax", "facial"],
    },
    answer: join([exp("spa").description, durationLine(exp("spa")), exp("hammam").description]),
    quickReplies: ["hammam", "pool", "booking", "menu"],
    attachments: [{ type: "experiences", ids: ["spa", "hammam"] }],
  },
  {
    id: "hammam",
    keywords: {
      fr: ["hammam", "gommage", "savon noir", "rhassoul", "kessa"],
      en: ["hammam", "steam bath", "scrub", "black soap", "turkish bath"],
    },
    answer: join([exp("hammam").description, durationLine(exp("hammam"))]),
    quickReplies: ["spa", "booking", "menu"],
    attachments: [{ type: "experiences", ids: ["hammam"] }],
  },
  {
    id: "pool",
    keywords: {
      fr: ["piscine", "baignade", "nager", "bassin"],
      en: ["pool", "swim", "swimming"],
    },
    answer: join([facility("pool").title, facility("pool").text], " — "),
    quickReplies: ["spa", "children", "menu"],
  },
  {
    id: "breakfast",
    keywords: {
      fr: ["petit dejeuner", "petit dej", "matin"],
      en: ["breakfast", "morning meal"],
    },
    answer: faqAnswer("breakfast"),
    quickReplies: ["restaurant", "rooms", "menu"],
    attachments: [{ type: "experiences", ids: ["breakfast"] }],
  },
  {
    id: "restaurant",
    keywords: {
      fr: ["restaurant", "diner", "dejeuner", "manger", "repas", "cuisine", "table", "tajine", "pastilla"],
      en: ["restaurant", "dinner", "lunch", "eat", "meal", "food", "cuisine", "tagine"],
    },
    answer: join([exp("restaurant").description, faqAnswer("breakfast")]),
    quickReplies: ["breakfast", "booking", "menu"],
    attachments: [{ type: "experiences", ids: ["restaurant", "breakfast"] }],
  },
  {
    id: "experiences",
    keywords: {
      fr: ["experience", "activite", "visite", "guide", "atelier", "cours de cuisine", "excursion", "decouvrir", "faire"],
      en: ["experience", "activity", "tour", "guide", "cooking class", "excursion", "day trip", "things to do"],
    },
    answer: {
      fr: `Pour découvrir Fès avec ceux qui y vivent : ${discoveries.map((e) => `${e.title.fr} (${e.duration.fr})`).join(", ")}. Tout s'organise sur demande.`,
      en: `To discover Fès with those who live here: ${discoveries.map((e) => `${e.title.en} (${e.duration.en})`).join(", ")}. Everything is arranged on request.`,
    },
    quickReplies: ["spa", "access", "booking"],
    attachments: [{ type: "experiences", ids: discoveries.map((e) => e.id) }],
  },
  {
    id: "transfer",
    keywords: {
      fr: ["aeroport", "transfert", "navette", "chauffeur", "gare", "train", "taxi", "saiss"],
      en: ["airport", "transfer", "shuttle", "driver", "pickup", "pick up", "train station", "taxi"],
    },
    answer: join([faqAnswer("transfer"), durationLine(exp("transfer"))]),
    quickReplies: ["access", "booking", "contact"],
  },
  {
    id: "parking",
    keywords: {
      fr: ["parking", "garer", "stationner", "voiture"],
      en: ["parking", "park", "car"],
    },
    answer: faqAnswer("parking"),
    quickReplies: ["access", "transfer", "menu"],
  },
  {
    id: "access",
    keywords: {
      fr: ["acces", "adresse", "trouver", "comment venir", "medina", "ou etes", "situe", "plan", "itineraire", "quartier"],
      en: ["access", "address", "find you", "get there", "getting here", "medina", "where", "located", "location", "directions", "map"],
    },
    answer: join([
      { fr: `${siteConfig.address.fr}.`, en: `${siteConfig.address.en}.` },
      faqAnswer("parking"),
      { fr: `À pied : ${walkTimes.fr}.`, en: `On foot: ${walkTimes.en}.` },
    ]),
    quickReplies: ["transfer", "experiences", "contact"],
    attachments: [{ type: "link", to: "/fes", label: { fr: "Le carnet de Fès", en: "The Fès guide" } }],
  },
  {
    id: "checkin",
    keywords: {
      fr: ["arrivee", "depart", "check in", "check out", "heure", "horaire", "bagage"],
      en: ["check in", "checkin", "check out", "checkout", "arrival", "departure", "luggage"],
    },
    answer: faqAnswer("checkin"),
    quickReplies: ["transfer", "booking", "menu"],
  },
  {
    id: "children",
    keywords: {
      fr: ["enfant", "bebe", "famille", "lit bebe"],
      en: ["child", "children", "kid", "baby", "family", "cot", "crib"],
    },
    answer: faqAnswer("children"),
    quickReplies: ["rooms", "pool", "booking"],
  },
  {
    id: "payment",
    keywords: {
      fr: ["paiement", "payer", "carte", "espece", "virement", "acompte", "visa", "mastercard"],
      en: ["payment", "pay", "card", "cash", "transfer money", "deposit", "visa", "mastercard"],
    },
    answer: faqAnswer("payment"),
    quickReplies: ["cancellation", "booking", "menu"],
  },
  {
    id: "cancellation",
    keywords: {
      fr: ["annulation", "annuler", "rembours", "modifier ma reservation"],
      en: ["cancellation", "cancel", "refund", "change my booking"],
    },
    answer: faqAnswer("cancellation"),
    quickReplies: ["payment", "contact", "menu"],
  },
  {
    id: "accessibility",
    keywords: {
      fr: ["accessible", "accessibilite", "handicap", "fauteuil", "ascenseur", "mobilite", "escalier"],
      en: ["accessible", "accessibility", "disabled", "wheelchair", "lift", "elevator", "mobility", "stairs"],
    },
    answer: faqAnswer("accessibility"),
    quickReplies: ["contact", "rooms", "menu"],
  },
  {
    id: "wifi",
    keywords: {
      fr: ["wifi", "wi fi", "internet", "connexion", "climatisation", "clim", "chauffage"],
      en: ["wifi", "wi fi", "internet", "connection", "air conditioning", "heating"],
    },
    answer: join([facility("comfort").title, facility("comfort").text], " — "),
    quickReplies: ["rooms", "menu"],
  },
  {
    id: "sister",
    keywords: {
      fr: ["riad soeur", "maison soeur", "ibn khaldoun", "autre riad", "groupe"],
      en: ["sister riad", "sister house", "ibn khaldoun", "other riad", "group"],
    },
    answer: {
      fr: `${siteConfig.sisterRiad.name} : même famille, même hospitalité — une seconde adresse dans la médina, idéale pour les groupes et les longs séjours.`,
      en: `${siteConfig.sisterRiad.name}: same family, same hospitality — a second address in the medina, ideal for groups and longer stays.`,
    },
    quickReplies: ["rooms", "contact", "menu"],
    attachments: [
      { type: "external", href: siteConfig.sisterRiad.url, label: { fr: "Découvrir", en: "Discover" } },
    ],
  },
  {
    id: "contact",
    keywords: {
      fr: ["contact", "telephone", "appeler", "email", "mail", "whatsapp", "equipe", "parler", "humain", "joindre"],
      en: ["contact", "phone", "call", "email", "whatsapp", "team", "talk", "speak", "human", "reach"],
    },
    answer: {
      fr: "Notre équipe vous répond personnellement, en français, anglais ou arabe :",
      en: "Our team replies personally, in French, English or Arabic:",
    },
    quickReplies: ["booking", "menu"],
    attachments: [{ type: "contact" }],
  },
  {
    id: "thanks",
    keywords: { fr: ["merci", "parfait", "super", "genial"], en: ["thanks", "thank you", "great", "perfect"] },
    answer: { fr: "Avec plaisir. Puis-je vous aider pour autre chose ?", en: "My pleasure. Can I help with anything else?" },
    quickReplies: mainMenu,
  },
  {
    id: "greeting",
    keywords: {
      fr: ["bonjour", "salut", "bonsoir", "salam", "coucou"],
      en: ["hello", "hi", "hey", "good morning", "good evening"],
    },
    answer: { fr: "Bonjour et bienvenue ! Que puis-je faire pour vous ?", en: "Hello and welcome! How can I help?" },
    quickReplies: mainMenu,
  },
  {
    id: "menu",
    keywords: { fr: ["menu", "aide", "option", "que pouvez vous"], en: ["menu", "help", "options", "what can you"] },
    answer: { fr: "Voici ce que je peux faire pour vous :", en: "Here is what I can do for you:" },
    quickReplies: mainMenu,
  },
];

export function getIntent(id: IntentId): Intent {
  const intent = intents.find((i) => i.id === id);
  if (!intent) throw new Error(`Unknown intent "${id}"`);
  return intent;
}

/* ---------- guided booking copy ---------- */

export const bookingCopy = {
  arrival: { fr: "Quelle est votre date d'arrivée ?", en: "What is your arrival date?" },
  departure: { fr: "Et votre date de départ ?", en: "And your departure date?" },
  adults: { fr: "Combien d'adultes ?", en: "How many adults?" },
  children: { fr: "Et combien d'enfants ?", en: "And how many children?" },
  room: {
    fr: "Une chambre en particulier ? Voici celles qui conviennent à votre groupe.",
    en: "Any room in particular? Here are the ones that suit your group.",
  },
  extras: {
    fr: "Souhaitez-vous ajouter quelque chose ? (plusieurs choix possibles)",
    en: "Would you like to add anything? (several choices possible)",
  },
  summary: { fr: "Voici votre demande :", en: "Here is your request:" },
  noPreference: { fr: "Pas de préférence", en: "No preference" },
  continue: { fr: "Continuer", en: "Continue" },
  validate: { fr: "Valider", en: "Confirm" },
  none: { fr: "Aucun", en: "None" },
  cancel: { fr: "Annuler la demande", en: "Cancel the request" },
  cancelled: {
    fr: "C'est noté, j'ai annulé la demande. Que puis-je faire d'autre ?",
    en: "Noted, I've cancelled the request. What else can I do?",
  },
  sendWhatsapp: { fr: "Envoyer sur WhatsApp", en: "Send on WhatsApp" },
  openForm: { fr: "Compléter le formulaire", en: "Complete the form" },
  disclaimer: {
    fr: "Ceci est une demande, pas une confirmation : notre équipe vous confirmera la disponibilité et le tarif sous 24 h.",
    en: "This is a request, not a confirmation: our team will confirm availability and the rate within 24 hours.",
  },
  errors: {
    invalidDate: {
      fr: "Je n'ai pas reconnu cette date. Choisissez-la dans le calendrier ou écrivez-la ainsi : 12/05/2027.",
      en: "I didn't recognise that date. Pick it in the calendar or type it like this: 12/05/2027.",
    },
    pastDate: { fr: "Cette date est déjà passée.", en: "That date has already passed." },
    departureBeforeArrival: {
      fr: "Le départ doit être après l'arrivée.",
      en: "Departure must be after arrival.",
    },
    adults: { fr: "Il faut au moins un adulte.", en: "At least one adult is required." },
    choose: {
      fr: "Choisissez une option ci-dessous, ou écrivez « annuler » pour arrêter.",
      en: "Pick an option below, or type “cancel” to stop.",
    },
  },
  labels: {
    dates: { fr: "Dates", en: "Dates" },
    nights: { fr: "nuit(s)", en: "night(s)" },
    guests: { fr: "Voyageurs", en: "Guests" },
    adults: { fr: "adulte(s)", en: "adult(s)" },
    children: { fr: "enfant(s)", en: "child(ren)" },
    room: { fr: "Chambre", en: "Room" },
    extras: { fr: "Extras", en: "Extras" },
  },
} satisfies Record<string, unknown>;

export const MAX_ADULTS = 6;
export const MAX_CHILDREN = 4;

/* ---------- widget interface ---------- */

export const chatUi = {
  open: { fr: "Ouvrir le concierge", en: "Open the concierge" },
  close: { fr: "Fermer le concierge", en: "Close the concierge" },
  dialog: { fr: "Concierge du Riad — discussion", en: "Riad Concierge — chat" },
  menu: { fr: "Options de la conversation", en: "Conversation options" },
  restart: { fr: "Recommencer", en: "Start over" },
  placeholder: { fr: "Écrivez votre question…", en: "Type your question…" },
  inputLabel: { fr: "Votre message", en: "Your message" },
  send: { fr: "Envoyer", en: "Send" },
  typing: { fr: "Le concierge écrit…", en: "The concierge is typing…" },
  see: { fr: "Voir", en: "View" },
  discover: { fr: "Découvrir", en: "Discover" },
  whatsapp: { fr: "Parler à l'équipe sur WhatsApp", en: "Talk to the team on WhatsApp" },
  phone: { fr: "Téléphone", en: "Phone" },
  email: { fr: "E-mail", en: "Email" },
  you: { fr: "Vous", en: "You" },
  bot: { fr: "Concierge", en: "Concierge" },
  roomsFor: (n: number): L => ({
    fr: `Pour ${n} personne${n > 1 ? "s" : ""}, voici les chambres adaptées :`,
    en: `For ${n} ${n > 1 ? "people" : "person"}, here are the suitable rooms:`,
  }),
  noRoomFor: (n: number): L => ({
    fr: `Aucune de nos chambres n'accueille ${n} personnes ensemble. Pour un groupe, pensez à notre maison sœur, ou écrivez-nous : nous trouverons la meilleure combinaison.`,
    en: `None of our rooms sleeps ${n} people together. For a group, consider our sister house, or write to us: we will find the best combination.`,
  }),
};
