/**
 * Conversation engine: pure state transitions, no React.
 * Messages store references (intent ids, booking steps), not text, so the whole
 * conversation re-renders in the other language when the site language changes.
 */
import { MAX_ADULTS, MAX_CHILDREN, bookingCopy, intents, type IntentId } from "@/data/chatbot";
import { extras, type ExtraKey } from "@/data/experiences";
import { rooms } from "@/data/rooms";
import type { L } from "@/i18n/i18n";

import { extractPartySize, matchIntent, normalize, parseDate } from "./matcher";

export type BookingStep = "arrival" | "departure" | "adults" | "children" | "room" | "extras";
export type BookingError = keyof typeof bookingCopy.errors;

export type Draft = {
  arrival?: string;
  departure?: string;
  adults?: number;
  children?: number;
  /** room slug, or null for "no preference" */
  room?: string | null;
  extras: ExtraKey[];
};

export type BookingState = { step: BookingStep; draft: Draft };

export type BotContent =
  | { kind: "welcome" }
  | { kind: "intent"; intent: IntentId; party?: number }
  | { kind: "fallback" }
  | { kind: "booking"; step: BookingStep; draft: Draft; error?: BookingError }
  | { kind: "summary"; draft: Draft }
  | { kind: "cancelled" };

export type ChatMessage =
  | { id: string; from: "user"; label: L }
  | { id: string; from: "bot"; content: BotContent };

export type ChatState = { messages: ChatMessage[]; booking: BookingState | null };

export type ChatEvent =
  | { type: "text"; text: string }
  | { type: "intent"; id: IntentId; label: L }
  | { type: "booking"; value: string | number | null | ExtraKey[]; label: L }
  | { type: "cancelBooking"; label: L };

export type Transition = {
  user?: ChatMessage;
  bot: BotContent[];
  booking: BookingState | null;
};

let counter = 0;
export const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export const initialState = (): ChatState => ({
  messages: [{ id: newId(), from: "bot", content: { kind: "welcome" } }],
  booking: null,
});

const same = (text: string): L => ({ fr: text, en: text });

const STEPS: BookingStep[] = ["arrival", "departure", "adults", "children", "room", "extras"];
const nextStep = (s: BookingStep) => STEPS[STEPS.indexOf(s) + 1];

const CANCEL_WORDS = ["annuler", "annule", "stop", "cancel", "quit", "arreter", "abandonner"];
const NONE_WORDS = ["aucun", "aucune", "non", "rien", "none", "no", "nothing", "pas de preference", "no preference", "peu importe", "any"];
const NUMBER_WORDS: Record<string, number> = {
  zero: 0, aucun: 0, none: 0, un: 1, une: 1, one: 1, deux: 2, two: 2, trois: 3, three: 3,
  quatre: 4, four: 4, cinq: 5, five: 5, six: 6,
};

function parseCount(text: string): number | undefined {
  const n = normalize(text);
  const digits = /\b(\d{1,2})\b/.exec(n);
  if (digits) return Number(digits[1]);
  for (const w of n.split(" ")) if (w in NUMBER_WORDS) return NUMBER_WORDS[w];
  return undefined;
}

export function formatDate(iso: string, lang: "fr" | "en"): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d!)).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const dateLabel = (iso: string): L => ({ fr: formatDate(iso, "fr"), en: formatDate(iso, "en") });

export function nightsBetween(a?: string, b?: string): number {
  if (!a || !b) return 0;
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

/** Rooms that can sleep this many people (all rooms when unknown). */
export function roomsFor(people?: number) {
  return people ? rooms.filter((r) => r.capacity >= people) : rooms;
}

/** Apply one answer to the current booking step. */
export function applyBooking(
  state: BookingState,
  value: string | number | null | ExtraKey[],
  today: string,
): { booking: BookingState | null; bot: BotContent[] } {
  const { step } = state;
  const draft: Draft = { ...state.draft, extras: [...state.draft.extras] };
  const ask = (s: BookingStep, error?: BookingError): BotContent => ({
    kind: "booking",
    step: s,
    draft,
    ...(error ? { error } : {}),
  });
  const fail = (error: BookingError) => ({ booking: state, bot: [ask(step, error)] });

  switch (step) {
    case "arrival":
    case "departure": {
      const iso = typeof value === "string" ? parseDate(value) : undefined;
      if (!iso) return fail("invalidDate");
      if (iso < today) return fail("pastDate");
      if (step === "departure" && draft.arrival && iso <= draft.arrival) {
        return fail("departureBeforeArrival");
      }
      draft[step] = iso;
      // Changing the arrival after the departure would leave the dates reversed.
      if (step === "arrival" && draft.departure && draft.departure <= iso) delete draft.departure;
      break;
    }
    case "adults": {
      const n = typeof value === "number" ? value : typeof value === "string" ? parseCount(value) : undefined;
      if (n === undefined || n < 1 || n > MAX_ADULTS) return fail("adults");
      draft.adults = n;
      break;
    }
    case "children": {
      const n = typeof value === "number" ? value : typeof value === "string" ? parseCount(value) : undefined;
      if (n === undefined || n < 0 || n > MAX_CHILDREN) return fail("choose");
      draft.children = n;
      break;
    }
    case "room": {
      if (value === null) draft.room = null;
      else if (typeof value === "string") {
        const n = normalize(value);
        const found = rooms.find(
          (r) => r.slug === value || n.includes(normalize(r.name.fr)) || n.includes(normalize(r.name.en)) || n.split(" ").includes(r.slug),
        );
        draft.room = found ? found.slug : null;
      }
      break;
    }
    case "extras": {
      if (Array.isArray(value)) draft.extras = value;
      else if (typeof value === "string") {
        const n = normalize(value);
        draft.extras = extras
          .filter((e) => n.includes(normalize(e.label.fr)) || n.includes(normalize(e.label.en)) || n.includes(e.key))
          .map((e) => e.key);
      }
      return { booking: null, bot: [{ kind: "summary", draft }] };
    }
  }

  const next = nextStep(step)!;
  return { booking: { step: next, draft }, bot: [ask(next)] };
}

/** One conversation turn. `today` is the visitor's local date (YYYY-MM-DD). */
export function respond(state: ChatState, event: ChatEvent, today: string): Transition {
  const booking = state.booking;

  if (event.type === "cancelBooking") {
    return { user: { id: newId(), from: "user", label: event.label }, bot: [{ kind: "cancelled" }], booking: null };
  }

  if (event.type === "intent") {
    const user: ChatMessage = { id: newId(), from: "user", label: event.label };
    if (event.id === "booking") return startBooking(user);
    const bot: BotContent[] = [{ kind: "intent", intent: event.id }];
    // Answer the question, then return to the booking step in progress.
    if (booking) bot.push({ kind: "booking", step: booking.step, draft: booking.draft });
    return { user, bot, booking };
  }

  if (event.type === "booking") {
    const user: ChatMessage = { id: newId(), from: "user", label: event.label };
    if (!booking) return { user, bot: [{ kind: "fallback" }], booking: null };
    const result = applyBooking(booking, event.value, today);
    return { user, ...result };
  }

  // Free text
  const text = event.text.trim();
  const user: ChatMessage = { id: newId(), from: "user", label: same(text) };
  const n = normalize(text);

  if (booking) {
    if (CANCEL_WORDS.some((w) => n.split(" ").includes(w))) {
      return { user, bot: [{ kind: "cancelled" }], booking: null };
    }
    const { step } = booking;
    const stepValue =
      step === "arrival" || step === "departure"
        ? parseDate(text)
        : step === "adults" || step === "children"
          ? parseCount(text)
          : step === "room"
            ? NONE_WORDS.some((w) => n === w || n.includes(w))
              ? null
              : rooms.some((r) => n.includes(normalize(r.name.fr)) || n.includes(normalize(r.name.en)) || n.split(" ").includes(r.slug))
                ? text
                : undefined
            : NONE_WORDS.some((w) => n === w)
              ? []
              : text;
    if (stepValue !== undefined) {
      return { user, ...applyBooking(booking, stepValue, today) };
    }
    // Not an answer to the step: maybe a question. Answer it, then ask again.
    const m = matchIntent(text, intents);
    if (m && m.id !== "booking") {
      return {
        user,
        bot: [{ kind: "intent", intent: m.id }, { kind: "booking", step, draft: booking.draft }],
        booking,
      };
    }
    return {
      user,
      bot: [
        {
          kind: "booking",
          step,
          draft: booking.draft,
          error:
            step === "arrival" || step === "departure"
              ? "invalidDate"
              : step === "adults"
                ? "adults"
                : "choose",
        },
      ],
      booking,
    };
  }

  const party = extractPartySize(text);
  const m = matchIntent(text, intents);
  if (m?.id === "booking") return startBooking(user, party);
  if (m) return { user, bot: [{ kind: "intent", intent: m.id, ...(m.id === "rooms" && party ? { party } : {}) }], booking: null };
  if (party) return { user, bot: [{ kind: "intent", intent: "rooms", party }], booking: null };
  return { user, bot: [{ kind: "fallback" }], booking: null };
}

function startBooking(user: ChatMessage, party?: number): Transition {
  const draft: Draft = { extras: [], ...(party ? { adults: Math.min(party, MAX_ADULTS) } : {}) };
  return {
    user,
    bot: [{ kind: "intent", intent: "booking" }, { kind: "booking", step: "arrival", draft }],
    booking: { step: "arrival", draft },
  };
}

/* ---------- hand-off: WhatsApp text and /reserver query ---------- */

export function bookingSearch(draft: Draft) {
  return {
    ...(draft.arrival ? { arrival: draft.arrival } : {}),
    ...(draft.departure ? { departure: draft.departure } : {}),
    ...(draft.adults ? { adults: draft.adults } : {}),
    ...(draft.children !== undefined ? { children: draft.children } : {}),
    ...(draft.room ? { room: draft.room } : {}),
    ...(draft.extras.length ? { extras: draft.extras.join(",") } : {}),
  };
}

export function bookingText(draft: Draft, lang: "fr" | "en", siteName: string): string {
  const t = (l: L) => l[lang];
  const c = bookingCopy.labels;
  const room = draft.room ? rooms.find((r) => r.slug === draft.room) : undefined;
  const lines = [
    lang === "fr"
      ? `Bonjour, je souhaite faire une demande de réservation au ${siteName} :`
      : `Hello, I would like to make a booking request at ${siteName}:`,
    `• ${t(c.dates)} : ${draft.arrival ? formatDate(draft.arrival, lang) : "—"} → ${draft.departure ? formatDate(draft.departure, lang) : "—"} (${nightsBetween(draft.arrival, draft.departure)} ${t(c.nights)})`,
    `• ${t(c.guests)} : ${draft.adults ?? 0} ${t(c.adults)}, ${draft.children ?? 0} ${t(c.children)}`,
    `• ${t(c.room)} : ${room ? t(room.name) : t(bookingCopy.noPreference)}`,
    `• ${t(c.extras)} : ${
      draft.extras.length
        ? draft.extras.map((k) => t(extras.find((e) => e.key === k)!.label)).join(", ")
        : t(bookingCopy.none)
    }`,
    lang === "fr"
      ? "Merci de me confirmer la disponibilité et le tarif."
      : "Could you please confirm availability and the rate?",
  ];
  return lines.join("\n");
}
