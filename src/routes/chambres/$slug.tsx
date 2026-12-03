import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Droplets,
  Expand,
  Maximize2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { amenityIcons } from "@/components/amenity-icons";
import { ZelligeStar } from "@/components/brand";
import { RoomIndex } from "@/components/book";
import { Img } from "@/components/Img";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { RoomPrice } from "@/components/RoomCard";
import { ChapterHeading } from "@/components/book";
import { PageHero } from "@/components/sections";
import { siteConfig, siteName } from "@/config/site";
import {
  formatMad,
  getRoom,
  rooms,
  sharedAmenities,
  type Room,
} from "@/data/rooms";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { roomImage } from "@/lib/images";
import { hotelJsonLd, jsonLd, seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chambres/$slug")({
  loader: ({ params }) => {
    const room = getRoom(params.slug);
    if (!room) throw notFound();
    return { slug: room.slug };
  },
  head: ({ loaderData }) => {
    const room = loaderData ? getRoom(loaderData.slug) : undefined;
    if (!room) return { meta: [{ title: `Page introuvable | ${siteName}` }] };
    return {
      meta: [
        ...seo({
          title: `${room.name.fr} — ${room.size} m², ${room.occupancy.fr}`,
          description: `${room.name.fr} au ${siteName}, Fès el-Bali : ${room.size} m², ${room.bed.fr.toLowerCase()}, ${room.features.map((f) => f.fr.toLowerCase()).join(", ")}. À partir de ${formatMad(room.priceMad)} / nuit, petit-déjeuner inclus.`,
        }),
      ],
      scripts: [
        jsonLd(
          hotelJsonLd({
            containsPlace: {
              "@type": "HotelRoom",
              name: room.name.fr,
              description: room.description.fr,
              floorSize: { "@type": "QuantitativeValue", value: room.size, unitCode: "MTK" },
              occupancy: { "@type": "QuantitativeValue", maxValue: room.capacity },
              bed: room.bed.fr,
              url: `${siteConfig.siteUrl}/chambres/${room.slug}`,
            },
            makesOffer: {
              "@type": "Offer",
              name: room.name.fr,
              priceCurrency: "MAD",
              price: room.priceMad,
              description: "Prix par nuit à partir de, petit-déjeuner inclus",
            },
          }),
        ),
      ],
    };
  },
  component: RoomPage,
});

function RoomPage() {
  const { slug } = Route.useLoaderData();
  const room = getRoom(slug)!;
  const { t, lang } = useI18n();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const photos: LightboxItem[] = ([1, 2, 3] as const).map((n) => ({
    key: roomImage(room.slug, n),
    alt: `${t(room.name)} — ${t({ fr: "photo", en: "photo" })} ${n}`,
  }));
  const others = rooms.filter((r) => r.slug !== room.slug);
  const pos = rooms.findIndex((r) => r.slug === room.slug);
  const prev = rooms[(pos - 1 + rooms.length) % rooms.length]!;
  const next = rooms[(pos + 1) % rooms.length]!;

  return (
    <>
      <PageHero
        image={roomImage(room.slug, 1)}
        alt={`${t(room.name)}, ${t(room.bed).toLowerCase()}`}
        eyebrow={room.category === "suite" ? "Suite" : t({ fr: "Chambre", en: "Room" })}
        title={t(room.name)}
        intro={t(room.tagline)}
        size="md"
        meta={[
          { label: t({ fr: "Surface", en: "Size" }), value: `${room.size} m²` },
          { label: t({ fr: "Capacité", en: "Sleeps" }), value: t(room.occupancy) },
          { label: t({ fr: "Literie", en: "Beds" }), value: t(room.bed) },
          {
            label: t(ui.common.from),
            value: `${lang === "fr" ? formatMad(room.priceMad) : `€${room.priceEur}`} ${t(ui.common.perNight)}`,
          },
        ]}
      >
        <nav
          aria-label={t({ fr: "Fil d'Ariane", en: "Breadcrumb" })}
          className="mt-8 text-xs uppercase tracking-[0.18em] text-ivory/75"
        >
          <Link to="/" className="hover:text-ivory">
            {siteName}
          </Link>
          <span className="mx-2 text-brass-light" aria-hidden>
            /
          </span>
          <Link to="/chambres" className="hover:text-ivory">
            {t(ui.nav.rooms)}
          </Link>
          <span className="mx-2 text-brass-light" aria-hidden>
            /
          </span>
          <span aria-current="page" className="text-ivory">
            {t(room.name)}
          </span>
        </nav>
      </PageHero>

      <section className="bg-dawn py-16 md:py-28">
        <div className="container-riad grid gap-14 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div>
            {/* Gallery */}
            <Reveal>
              <h2 className="sr-only">{t({ fr: "Photos", en: "Photos" })}</h2>
              <div className="grid grid-cols-2 gap-3 md:h-[34rem] md:grid-cols-3 md:grid-rows-2 md:gap-4">
                {photos.map((photo, i) => (
                  <button
                    key={photo.key}
                    type="button"
                    onClick={() => setLightbox(i)}
                    aria-label={`${t({ fr: "Agrandir", en: "Enlarge" })} : ${photo.alt}`}
                    className={cn(
                      "group relative cursor-zoom-in overflow-hidden bg-sand",
                      i === 0
                        ? "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto"
                        : "aspect-[4/5] md:aspect-auto",
                    )}
                  >
                    <Img
                      src={photo.key}
                      alt={photo.alt}
                      sizes={
                        i === 0
                          ? "(min-width: 1024px) 60vw, 100vw"
                          : "(min-width: 1024px) 30vw, 50vw"
                      }
                      className="transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-fes opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden />
                    </span>
                    {i === 0 && (
                      <span className="glass-dark absolute left-3 top-3 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ivory">
                        1 / {photos.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Details */}
            <Reveal className="mt-14">
              <p className="eyebrow kicker">{t({ fr: "La chambre", en: "The room" })}</p>
              <h2 className="mt-5 text-4xl leading-[1.05] text-fes md:text-[3.4rem]">
                {t(room.tagline)}
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {room.features.map((f) => (
                  <li key={f.fr} className="pill text-fes">
                    <ZelligeStar className="h-3.5 w-3.5 text-brass-ink" inner={false} />
                    {t(f)}
                  </li>
                ))}
              </ul>
              <p className="dropcap mt-8 text-base leading-relaxed text-fes/80 md:text-lg">
                {t(room.description)}
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-px border border-brass/30 bg-brass/30 md:grid-cols-4 [&>div]:bg-ivory-soft [&>div]:p-5">
                <Detail
                  icon={Maximize2}
                  label={t({ fr: "Surface", en: "Size" })}
                  value={`${room.size} m²`}
                />
                <Detail
                  icon={Users}
                  label={t({ fr: "Capacité", en: "Sleeps" })}
                  value={t(room.occupancy)}
                />
                <Detail
                  icon={BedDouble}
                  label={t({ fr: "Literie", en: "Beds" })}
                  value={t(room.bed)}
                />
                <Detail
                  icon={Droplets}
                  label={t({ fr: "Signature", en: "Signature" })}
                  value={room.features.map((f) => t(f)).join(" · ")}
                />
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="text-3xl text-fes md:text-4xl">
                {t({ fr: "Équipements", en: "Amenities" })}
              </h2>
              <Stagger as="ul" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {sharedAmenities.map((a) => {
                  const Icon = amenityIcons[a.key];
                  return (
                    <StaggerItem
                      as="li"
                      key={a.key}
                      className="flex flex-col items-start gap-3 border border-brass/25 bg-ivory-soft p-4 text-sm text-fes"
                    >
                      <Icon className="h-5 w-5 text-brass-ink" strokeWidth={1.3} aria-hidden />
                      {t(a.label)}
                    </StaggerItem>
                  );
                })}
                <StaggerItem
                  as="li"
                  className="flex flex-col items-start gap-3 border border-fes bg-fes p-4 text-sm text-ivory"
                >
                  <Check className="h-5 w-5 text-brass-light" strokeWidth={1.3} aria-hidden />
                  {t(ui.common.breakfastIncluded)}
                </StaggerItem>
              </Stagger>
            </Reveal>

            <nav
              aria-label={t({ fr: "Autres chambres", en: "Other rooms" })}
              className="mt-14 grid grid-cols-2 border-y border-brass/30"
            >
              <Link
                to="/chambres/$slug"
                params={{ slug: prev.slug }}
                className="group flex items-center gap-4 py-6 pr-4"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-brass-ink transition-transform group-hover:-translate-x-1" aria-hidden />
                <span>
                  <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brass-ink">
                    {t(ui.common.previous)}
                  </span>
                  <span className="font-display text-xl text-fes md:text-2xl">{t(prev.name)}</span>
                </span>
              </Link>
              <Link
                to="/chambres/$slug"
                params={{ slug: next.slug }}
                className="group flex items-center justify-end gap-4 border-l border-brass/30 py-6 pl-4 text-right"
              >
                <span>
                  <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brass-ink">
                    {t(ui.common.next)}
                  </span>
                  <span className="font-display text-xl text-fes md:text-2xl">{t(next.name)}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brass-ink transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </nav>
          </div>

          {/* Sticky booking card */}
          <aside className="lg:relative">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <BookingCard room={room} />
            </div>
          </aside>
        </div>
      </section>

      <section className="on-dark bg-night grain relative isolate overflow-hidden py-24 text-ivory md:py-32">
        <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
        <div className="container-riad">
          <ChapterHeading
            tone="light"
            label={t({ fr: "Continuer la visite", en: "Keep exploring" })}
            title={
              <>
                {t({ fr: "Autres ", en: "Other " })}
                <em>{t({ fr: "chambres", en: "rooms" })}</em>
              </>
            }
          />
          <div className="mt-16">
            <RoomIndex rooms={others} tone="light" />
          </div>
        </div>
      </section>

      <Lightbox
        items={photos}
        index={lightbox}
        onIndexChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}

function Detail({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brass-ink">
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </dt>
      <dd className="mt-2 font-display text-xl leading-tight text-fes">{value}</dd>
    </div>
  );
}

function BookingCard({ room }: { room: Room }) {
  const { t } = useI18n();
  return (
    <div className="on-dark bg-night grain relative isolate overflow-hidden p-7 text-ivory shadow-[0_40px_80px_-40px_oklch(0.235_0.055_264/0.7)] md:p-8">
      <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
      <ZelligeStar className="absolute -right-12 -top-12 -z-10 h-44 w-44 text-brass/20" />
      <p className="eyebrow eyebrow-light">{t(room.name)}</p>
      <RoomPrice room={room} tone="light" className="mt-4 [&_span:nth-child(2)]:text-4xl" />
      <p className="mt-2 text-xs text-ivory/65">
        {formatMad(room.priceMad)} · {room.priceEur} € —{" "}
        {t(ui.common.breakfastIncluded).toLowerCase()}
      </p>
      <ul className="mt-7 space-y-3 border-t border-ivory/15 pt-6 text-sm text-ivory/90">
        {[
          t(room.occupancy),
          t({ fr: "Arrivée 14 h · départ 12 h", en: "Check-in 2 pm · check-out 12 pm" }),
          t({ fr: "Accueil à la porte de la médina", en: "Met at the medina gate" }),
        ].map((line) => (
          <li key={line} className="flex items-center gap-3">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brass/50">
              <Check className="h-3 w-3 text-brass-light" aria-hidden />
            </span>
            {line}
          </li>
        ))}
      </ul>
      <Link to="/reserver" search={{ room: room.slug }} className="btn-brass mt-8 w-full">
        {t({ fr: "Demander cette chambre", en: "Request this room" })}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
      <p className="mt-4 text-center text-xs text-ivory/65">
        {t({ fr: "Réponse personnelle sous 24 h", en: "Personal reply within 24 hours" })}
      </p>
    </div>
  );
}
