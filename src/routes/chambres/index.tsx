import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

import { amenityIcons } from "@/components/amenity-icons";
import {AppLink, ChapterHeading } from "@/components/book";
import { toRoman } from "@/lib/roman";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { RoomCard } from "@/components/RoomCard";
import { FinalCta, PageHero } from "@/components/sections";
import { siteName } from "@/config/site";
import { formatMad, sharedAmenities, rooms, type RoomCategory } from "@/data/rooms";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chambres/")({
  head: () => ({
    meta: seo({
      title: "Chambres & Suites — 7 chambres au cœur de la médina de Fès",
      description: `Trois suites et quatre chambres au ${siteName}, de 18 à 40 m², petit-déjeuner inclus. À partir de 850 MAD / nuit, à deux pas de la Quaraouiyine.`,
    }),
  }),
  component: RoomsPage,
});

type TypeFilter = "all" | RoomCategory;

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn("pill cursor-pointer", !active && "text-fes hover:border-fes")}
    >
      {children}
    </button>
  );
}

function RoomsPage() {
  const { t, lang } = useI18n();
  const suites = rooms.filter((r) => r.category === "suite").length;
  const minSize = Math.min(...rooms.map((r) => r.size));
  const maxSize = Math.max(...rooms.map((r) => r.size));
  const minPrice = Math.min(...rooms.map((r) => r.priceMad));
  const minEur = Math.min(...rooms.map((r) => r.priceEur));
  const [type, setType] = useState<TypeFilter>("all");
  const [capacity, setCapacity] = useState(0);

  const filtered = rooms.filter(
    (r) => (type === "all" || r.category === type) && r.capacity >= capacity,
  );

  const typeOptions: { key: TypeFilter; label: string }[] = [
    { key: "all", label: t({ fr: "Toutes", en: "All" }) },
    { key: "suite", label: "Suites" },
    { key: "chambre", label: t({ fr: "Chambres", en: "Rooms" }) },
  ];
  const capacityOptions = [
    { value: 0, label: t({ fr: "Toutes capacités", en: "Any size" }) },
    { value: 2, label: t({ fr: "2 personnes", en: "2 guests" }) },
    { value: 3, label: t({ fr: "3 personnes et +", en: "3+ guests" }) },
    { value: 4, label: t({ fr: "Famille (4)", en: "Family (4)" }) },
  ];

  return (
    <>
      <PageHero
        image="room-fatima-1"
        alt={t({
          fr: "La Suite Fatima et son salon privé",
          en: "The Fatima Suite and its private salon",
        })}
        eyebrow={t(ui.nav.rooms)}
        title={
          <>
            {t({ fr: "Sept chambres ", en: "Seven rooms " })}
            <em>{t({ fr: "autour d'un patio", en: "around a patio" })}</em>
          </>
        }
        intro={t({
          fr: "Trois suites, quatre chambres, chacune nommée et décorée selon un savoir-faire fassi. Petit-déjeuner inclus.",
          en: "Three suites and four rooms, each named and decorated after a Fassi craft. Breakfast included.",
        })}
        meta={[
          { label: "Suites", value: suites },
          { label: t({ fr: "Chambres", en: "Rooms" }), value: rooms.length - suites },
          { label: t({ fr: "Surfaces", en: "Sizes" }), value: `${minSize}–${maxSize} m²` },
          {
            label: t(ui.common.from),
            value: lang === "fr" ? formatMad(minPrice) : `€${minEur}`,
          },
        ]}
      />

      <section className="bg-dawn pb-24 md:pb-36">
        <div className="sticky top-[var(--header-h)] z-30 border-b border-brass/25 bg-ivory/90 backdrop-blur">
          <div className="container-riad flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label={t({ fr: "Type de chambre", en: "Room type" })}
              className="flex flex-wrap gap-2"
            >
              {typeOptions.map((o) => (
                <Chip key={o.key} active={type === o.key} onClick={() => setType(o.key)}>
                  {o.label}
                </Chip>
              ))}
            </div>
            <div
              role="group"
              aria-label={t({ fr: "Capacité", en: "Capacity" })}
              className="flex flex-wrap gap-2"
            >
              {capacityOptions.map((o) => (
                <Chip
                  key={o.value}
                  active={capacity === o.value}
                  onClick={() => setCapacity(o.value)}
                >
                  {o.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>
        <div className="container-riad">
          <ChapterHeading
            n={1}
            className="mt-16"
            label={t({ fr: "Les chambres", en: "The rooms" })}
            title={
              <>
                {t({ fr: "Trouver ", en: "Find " })}
                <em>{t({ fr: "sa chambre", en: "your room" })}</em>
              </>
            }
            note={t({
              fr: "Chaque chambre porte un nom et raconte une part de Fès.",
              en: "Each room has a name and tells a part of Fès.",
            })}
          />
          <p className="mt-12 flex items-baseline gap-3 text-sm text-muted-foreground" aria-live="polite">
            <span className="font-display text-5xl leading-none text-fes">
              {String(filtered.length).padStart(2, "0")}
            </span>
            {filtered.length > 1
              ? t({ fr: "chambres correspondent", en: "rooms match" })
              : t({ fr: "chambre correspond", en: "room matches" })}
          </p>

          <motion.ul layout className="mt-12 grid gap-x-8 gap-y-20 pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((room) => (
                <motion.li
                  layout
                  key={room.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45 }}
                >
                  <RoomCard room={room} headingLevel="h2" />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {filtered.length === 0 && (
            <p className="py-16 text-center text-muted-foreground">
              {t({
                fr: "Aucune chambre ne correspond à ces critères.",
                en: "No room matches these filters.",
              })}
            </p>
          )}
        </div>
      </section>

      <section className="paper border-t border-brass/20 py-24 md:py-32">
        <div className="container-riad">
          <ChapterHeading
            n={2}
            label={t({ fr: "Le registre", en: "The register" })}
            title={
              <>
                {t({ fr: "Comparer ", en: "Compare " })}
                <em>{t({ fr: "les sept chambres", en: "the seven rooms" })}</em>
              </>
            }
            note={t({
              fr: "Tarifs « à partir de », par nuit, petit-déjeuner inclus.",
              en: "“From” rates, per night, breakfast included.",
            })}
          />
          <Reveal className="no-scrollbar mt-14 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                {t({ fr: "Comparatif des chambres", en: "Room comparison" })}
              </caption>
              <thead>
                <tr className="border-y-2 border-fes text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brass-ink">
                  <th scope="col" className="py-4 pr-4">
                    N°
                  </th>
                  <th scope="col" className="py-4 pr-4">
                    {t({ fr: "Chambre", en: "Room" })}
                  </th>
                  <th scope="col" className="py-4 pr-4">
                    {t({ fr: "Surface", en: "Size" })}
                  </th>
                  <th scope="col" className="py-4 pr-4">
                    {t({ fr: "Capacité", en: "Sleeps" })}
                  </th>
                  <th scope="col" className="py-4 pr-4">
                    {t({ fr: "Literie", en: "Beds" })}
                  </th>
                  <th scope="col" className="py-4 text-right">
                    {t(ui.common.from)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r, i) => (
                  <tr
                    key={r.slug}
                    className="group border-b border-brass/30 transition-colors hover:bg-sand/60"
                  >
                    <td className="py-5 pr-4 font-display text-lg italic text-brass-ink">
                      {toRoman(i + 1)}
                    </td>
                    <th scope="row" className="py-5 pr-4 font-normal">
                      <AppLink
                        href={`/chambres/${r.slug}`}
                        className="font-display text-2xl text-fes group-hover:italic"
                      >
                        {t(r.name)}
                      </AppLink>
                      <span className="block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                        {r.category === "suite" ? "Suite" : t({ fr: "Chambre", en: "Room" })}
                      </span>
                    </th>
                    <td className="py-5 pr-4 text-fes">{r.size} m²</td>
                    <td className="py-5 pr-4 text-fes">{t(r.occupancy)}</td>
                    <td className="py-5 pr-4 text-fes">{t(r.bed)}</td>
                    <td className="py-5 text-right font-display text-xl text-fes">
                      {lang === "fr" ? formatMad(r.priceMad) : `€${r.priceEur}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-night grain relative isolate overflow-hidden py-24 text-ivory md:py-32">
        <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
        <div className="container-riad grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ChapterHeading
            tone="light"
            n={3}
            compact
            label={t({ fr: "Dans toutes les chambres", en: "In every room" })}
            title={
              <>
                {t({ fr: "Le confort, ", en: "Comfort, " })}
                <em>{t({ fr: "discrètement", en: "discreetly" })}</em>
              </>
            }
            intro={t({
              fr: "Derrière le zellige et le cèdre, tout le confort d'aujourd'hui. Et chaque matin, le petit-déjeuner servi dans le patio.",
              en: "Behind the zellige and cedar, every modern comfort. And each morning, breakfast served in the patio.",
            })}
          />
          <Stagger as="ul" className="grid grid-cols-2 gap-px border border-ivory/15 bg-ivory/15 sm:grid-cols-4">
            {sharedAmenities.map((a) => {
              const Icon = amenityIcons[a.key];
              return (
                <StaggerItem
                  as="li"
                  key={a.key}
                  className="flex flex-col gap-4 bg-fes-deep p-5 text-sm text-ivory/90 transition-colors hover:bg-fes-soft md:p-6"
                >
                  <Icon className="h-6 w-6 text-brass-light" strokeWidth={1.3} aria-hidden />
                  {t(a.label)}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
        <Reveal className="container-riad mt-14">
          <p className="inline-flex items-center gap-3 rounded-full border border-brass/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
            <span className="h-1.5 w-1.5 rotate-45 bg-brass-light" aria-hidden />
            {t(ui.common.breakfastIncluded)}
          </p>
        </Reveal>
      </section>

      <FinalCta />
    </>
  );
}
