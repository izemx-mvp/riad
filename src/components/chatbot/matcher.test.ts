import { describe, expect, it } from "vitest";

import { intents } from "@/data/chatbot";

import {
  editDistance,
  extractPartySize,
  matchIntent,
  normalize,
  parseDate,
  stem,
} from "./matcher";

const match = (text: string) => matchIntent(text, intents)?.id ?? null;

describe("normalize", () => {
  it("lowercases, strips accents and punctuation", () => {
    expect(normalize("Où êtes-VOUS ? Médina, Fès !")).toBe("ou etes vous medina fes");
    expect(normalize("L’aéroport")).toBe("l aeroport");
  });

  it("stems plurals and verb endings consistently", () => {
    expect(stem("chambres")).toBe(stem("chambre"));
    expect(stem("guidee")).toBe(stem("guide"));
    expect(stem("booked")).toBe("book");
  });

  it("counts a transposition as one edit", () => {
    expect(editDistance("hamamm", "hammam")).toBe(1);
  });
});

describe("matchIntent — French", () => {
  it.each([
    ["Quels sont vos tarifs ?", "rooms"],
    ["Une chambre pour 4 personnes", "rooms"],
    ["Avez-vous un spa ?", "spa"],
    ["Le petit-déjeuner est-il inclus ?", "breakfast"],
    ["petit dejeuner", "breakfast"],
    ["Je voudrais réserver", "booking"],
    ["Où se garer ?", "parking"],
    ["Comment venir au riad dans la MÉDINA", "access"],
    ["Navette depuis l'aéroport", "transfer"],
    ["Heure d'arrivée ?", "checkin"],
    ["Visite guidée de la médina", "experiences"],
    ["Est-ce que le wifi marche ?", "wifi"],
    ["Peut-on venir avec un chien ?", "pets"],
    ["Quelles sont les conditions d'annulation", "cancellation"],
    ["Je veux parler à quelqu'un de l'équipe", "contact"],
    ["Bonjour", "greeting"],
  ])("%s → %s", (text, expected) => {
    expect(match(text)).toBe(expected);
  });
});

describe("matchIntent — English", () => {
  it.each([
    ["How much is a room?", "rooms"],
    ["Do you have a hammam", "hammam"],
    ["airport pickup", "transfer"],
    ["Where can I park my car?", "parking"],
    ["What are the check-in times", "checkin"],
    ["Is breakfast included?", "breakfast"],
    ["Can I pay by card?", "payment"],
    ["Is there a pool", "pool"],
    ["I want to book", "booking"],
    ["Are kids welcome?", "children"],
    ["Tell me about the sister riad", "sister"],
    ["thank you!", "thanks"],
  ])("%s → %s", (text, expected) => {
    expect(match(text)).toBe(expected);
  });
});

describe("matchIntent — typos and accents", () => {
  it.each([
    ["hamam", "hammam"],
    ["resturant", "restaurant"],
    ["cancelation policy", "cancellation"],
    ["reservaton", "booking"],
    ["aeroport", "transfer"],
    ["piscne", "pool"],
    ["CHAMBRES", "rooms"],
  ])("%s → %s", (text, expected) => {
    expect(match(text)).toBe(expected);
  });
});

describe("matchIntent — no match", () => {
  it.each(["", "   ", "xyz blabla", "qwerty 12345", "?!"])("%j → null", (text) => {
    expect(match(text)).toBeNull();
  });
});

describe("extractPartySize", () => {
  it.each([
    ["chambre pour 4 personnes", 4],
    ["2 adults and 1 child", 3],
    ["deux adultes", 2],
    ["nous sommes trois personnes", 3],
    ["a family room", 3],
    ["une chambre", undefined],
    ["room 12", undefined],
  ])("%s → %s", (text, expected) => {
    expect(extractPartySize(text)).toBe(expected);
  });
});

describe("parseDate", () => {
  it.each([
    ["2027-05-12", "2027-05-12"],
    ["12/05/2027", "2027-05-12"],
    ["1.6.27", "2027-06-01"],
    ["31/02/2027", undefined],
    ["demain", undefined],
  ])("%s → %s", (text, expected) => {
    expect(parseDate(text)).toBe(expected);
  });
});
