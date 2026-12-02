# Riad Al Fihriya website

## Experience
- Build a polished, mobile-first French/English boutique riad website using the supplied brand brief and exact uploaded logos.
- Add the requested home, riad, rooms and room detail, experiences, gallery, Fès guide, and booking pages with distinct page titles and social metadata.
- Use a cohesive Fès-inspired design system, generated riad photography, responsive navigation, booking bar, and branded loader.
- Keep room prices inquiry-only until verified rates are provided; do not invent contact details, reviews, awards, or business claims.
- Add a booking request form that stores submissions and offers WhatsApp continuation when the real number is available.
- Build the concierge with the supplied emblem after the user chooses conversation and history behavior.

## Technical approach
- Implement with the existing TanStack Start, React, and Tailwind v4 setup; keep content in typed, bilingual project data.
- Enable Lovable Cloud for booking-request storage, validate submissions on the server, and expose an owner-visible review path.
- Use the Lovable AI Gateway SDK for the concierge, with all model calls server-side and responses streamed.
- Copy the four provided logos unchanged into `src/assets/brand/`; derive the favicon from the provided emblem.
- Add focused tests for booking-request validation and route coverage; verify the preview and key mobile layouts.

## Pending details
- Concierge conversation structure and history storage are awaiting the user's choices.
- The WhatsApp number and any confirmed room rates are awaiting the user; inquiry-only presentation is the interim choice.