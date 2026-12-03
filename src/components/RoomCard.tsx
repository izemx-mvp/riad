import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BedDouble, Maximize2, Users } from "lucide-react";

import { toRoman } from "@/components/book";
import { Img } from "@/components/Img";
import { ArchReveal } from "@/components/motion";
import type { Room } from "@/data/rooms";
import { formatMad, rooms } from "@/data/rooms";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { roomImage } from "@/lib/images";
import { cn } from "@/lib/utils";

export function RoomPrice({
  room,
  className,
  tone = "dark",
}: {
  room: Room;
  className?: string;
  tone?: "dark" | "light";
}) {
  const { t, lang } = useI18n();
  const light = tone === "light";
  return (
    <p className={cn("text-sm", className)}>
      <span className={light ? "text-ivory/65" : "text-muted-foreground"}>
        {t(ui.common.from)}{" "}
      </span>
      <span
        className={cn("font-display text-2xl font-semibold", light ? "text-ivory" : "text-fes")}
      >
        {lang === "fr" ? formatMad(room.priceMad) : `€${room.priceEur}`}
      </span>
      <span className={light ? "text-ivory/65" : "text-muted-foreground"}>
        {" "}
        {t(ui.common.perNight)}
      </span>
    </p>
  );
}

export function RoomCard({
  room,
  headingLevel = "h3",
  tone = "dark",
}: {
  room: Room;
  headingLevel?: "h2" | "h3";
  /** "light" = ivory text, for navy backgrounds */
  tone?: "dark" | "light";
}) {
  const { t } = useI18n();
  const H = headingLevel;
  const light = tone === "light";
  const index = toRoman(rooms.findIndex((r) => r.slug === room.slug) + 1);

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative">
        <ArchReveal className="aspect-[4/5] bg-sand">
          <Img
            src={roomImage(room.slug, 1)}
            alt={t(room.name)}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,oklch(0.235_0.055_264/0.75)_100%)]" />
        </ArchReveal>

        <span
          aria-hidden
          className="pointer-events-none absolute -left-1 -top-5 font-display text-7xl leading-none text-stroke md:text-8xl"
        >
          {index}
        </span>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ivory">
            {room.category === "suite" ? "Suite" : t({ fr: "Chambre", en: "Room" })}
            <span className="h-1 w-1 rotate-45 bg-brass-light" />
            {room.size} m²
          </span>
          <span
            aria-hidden
            className="inline-flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-brass text-fes-deep opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <H className={cn("text-[2rem] leading-tight", light ? "text-ivory" : "text-fes")}>
          <Link
            to="/chambres/$slug"
            params={{ slug: room.slug }}
            className="after:absolute after:inset-0 focus-visible:outline-none group-focus-within:underline"
          >
            {t(room.name)}
          </Link>
        </H>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed",
            light ? "text-ivory/70" : "text-muted-foreground",
          )}
        >
          {t(room.tagline)}
        </p>
        <ul
          className={cn(
            "mb-5 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium",
            light ? "text-ivory/80" : "text-fes/80",
          )}
        >
          <li className="flex items-center gap-1.5">
            <Maximize2
              className={cn("h-3.5 w-3.5", light ? "text-brass-light" : "text-brass-ink")}
              aria-hidden
            />
            {room.size} m²
          </li>
          <li className="flex items-center gap-1.5">
            <Users
              className={cn("h-3.5 w-3.5", light ? "text-brass-light" : "text-brass-ink")}
              aria-hidden
            />
            {t(room.occupancy)}
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble
              className={cn("h-3.5 w-3.5", light ? "text-brass-light" : "text-brass-ink")}
              aria-hidden
            />
            {t(room.bed)}
          </li>
        </ul>
        <div
          className={cn(
            "mt-auto flex items-end justify-between gap-4 border-t pt-4",
            light ? "border-ivory/15" : "border-brass/25",
          )}
        >
          <RoomPrice room={room} tone={tone} />
          <span
            className={cn(
              "text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors",
              light
                ? "text-brass-light group-hover:text-ivory"
                : "text-brass-ink group-hover:text-fes",
            )}
            aria-hidden
          >
            {t(ui.common.seeRoom)} →
          </span>
        </div>
      </div>
    </article>
  );
}
