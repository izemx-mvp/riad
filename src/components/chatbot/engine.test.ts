import { describe, expect, it } from "vitest";

import { applyBooking, bookingSearch, bookingText, initialState, respond, roomsFor, type BookingState } from "./engine";

const TODAY = "2027-03-01";
const label = { fr: "x", en: "x" };

describe("respond — free text", () => {
  it("answers rooms with the party size when people are mentioned", () => {
    const r = respond(initialState(), { type: "text", text: "une chambre pour 4 personnes" }, TODAY);
    expect(r.bot).toEqual([{ kind: "intent", intent: "rooms", party: 4 }]);
  });

  it("falls back when nothing matches", () => {
    const r = respond(initialState(), { type: "text", text: "zzzz qqqq" }, TODAY);
    expect(r.bot).toEqual([{ kind: "fallback" }]);
  });

  it("starts the booking flow at the arrival date", () => {
    const r = respond(initialState(), { type: "text", text: "je veux réserver" }, TODAY);
    expect(r.booking?.step).toBe("arrival");
    expect(r.bot.at(-1)).toMatchObject({ kind: "booking", step: "arrival" });
  });

  it("cancels the booking flow on request", () => {
    const start = respond(initialState(), { type: "text", text: "book" }, TODAY);
    const r = respond({ messages: [], booking: start.booking }, { type: "text", text: "cancel" }, TODAY);
    expect(r.booking).toBeNull();
    expect(r.bot).toEqual([{ kind: "cancelled" }]);
  });

  it("answers a question during booking, then asks the step again", () => {
    const booking: BookingState = { step: "adults", draft: { extras: [], arrival: "2027-05-01", departure: "2027-05-04" } };
    const r = respond({ messages: [], booking }, { type: "text", text: "is breakfast included?" }, TODAY);
    expect(r.bot[0]).toEqual({ kind: "intent", intent: "breakfast" });
    expect(r.bot[1]).toMatchObject({ kind: "booking", step: "adults" });
    expect(r.booking).toBe(booking);
  });
});

describe("applyBooking — validation", () => {
  const at = (step: BookingState["step"], draft: Partial<BookingState["draft"]> = {}): BookingState => ({
    step,
    draft: { extras: [], ...draft },
  });

  it("rejects a past arrival date", () => {
    const r = applyBooking(at("arrival"), "2026-12-31", TODAY);
    expect(r.bot[0]).toMatchObject({ error: "pastDate" });
  });

  it("rejects a departure on or before arrival", () => {
    const r = applyBooking(at("departure", { arrival: "2027-05-10" }), "10/05/2027", TODAY);
    expect(r.bot[0]).toMatchObject({ error: "departureBeforeArrival" });
  });

  it("requires at least one adult", () => {
    expect(applyBooking(at("adults"), 0, TODAY).bot[0]).toMatchObject({ error: "adults" });
    expect(applyBooking(at("adults"), "deux", TODAY).booking?.step).toBe("children");
  });

  it("ends with a summary after the extras", () => {
    const r = applyBooking(at("extras", { arrival: "2027-05-01", departure: "2027-05-04", adults: 2, children: 1 }), ["spa", "tour"], TODAY);
    expect(r.booking).toBeNull();
    expect(r.bot[0]).toMatchObject({ kind: "summary", draft: { extras: ["spa", "tour"] } });
  });
});

describe("hand-off", () => {
  const draft = { arrival: "2027-05-01", departure: "2027-05-04", adults: 2, children: 1, room: "mariam", extras: ["spa", "tour"] as const };

  it("builds /reserver search params", () => {
    expect(bookingSearch({ ...draft, extras: [...draft.extras] })).toEqual({
      arrival: "2027-05-01",
      departure: "2027-05-04",
      adults: 2,
      children: 1,
      room: "mariam",
      extras: "spa,tour",
    });
  });

  it("writes a WhatsApp message that asks for confirmation, never promises it", () => {
    const text = bookingText({ ...draft, extras: [...draft.extras] }, "fr", "Riad");
    expect(text).toContain("3 nuit(s)");
    expect(text).toContain("Suite Mariam");
    expect(text).toContain("confirmer la disponibilité");
  });

  it("filters rooms by capacity", () => {
    expect(roomsFor(4).every((r) => r.capacity >= 4)).toBe(true);
    expect(roomsFor(undefined).length).toBeGreaterThan(roomsFor(4).length);
  });
});

describe("intent chips", () => {
  it("returns to the booking step after a chip question", () => {
    const booking: BookingState = { step: "room", draft: { extras: [] } };
    const r = respond({ messages: [], booking }, { type: "intent", id: "pool", label }, TODAY);
    expect(r.bot.map((b) => b.kind)).toEqual(["intent", "booking"]);
  });
});
