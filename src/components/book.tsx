/**
 * "Book of the house" components: the site reads like an illuminated
 * manuscript about the riad — chapters, margin notes, an index, spreads.
 */
import { Link, type LinkProps } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";

import { ZelligeStar } from "@/components/brand";
import { Img } from "@/components/Img";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { RoomPrice } from "@/components/RoomCard";
import { rooms as allRooms, type Room } from "@/data/rooms";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import type { ImageKey } from "@/lib/images";
import { roomImage } from "@/lib/images";
import { cn } from "@/lib/utils";

type Tone = "dark" | "light";

export function toRoman(n: number): string {
  const map: [number, string][] = [
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}

/** Internal link from a plain path (keeps client-side routing). */
export function AppLink({
  href,
  hash,
  className,
  children,
  ...rest
}: {
  href: string;
  hash?: string;
  className?: string;
  children: ReactNode;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  "aria-label"?: string;
}) {
  return (
    <Link to={href as LinkProps["to"]} hash={hash} className={className} {...rest}>
      {children}
    </Link>
  );
}

/** "Chapitre IV — Le hammam" opener with a giant outlined numeral in the margin. */
export function ChapterHeading({
  n,
  compact = false,
  label,
  title,
  intro,
  note,
  tone = "dark",
  align = "left",
  as: H = "h2",
  className,
}: {
  /** Chapter number; omit for an unnumbered heading. */
  n?: number;
  /** Narrow columns: no margin numeral, no side note. */
  compact?: boolean;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  note?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const { t } = useI18n();
  const light = tone === "light";
  const numeral = n ? toRoman(n) : "";
  const wide = align === "left" && !compact && Boolean(n);
  return (
    <Reveal
      as="header"
      className={cn(
        "relative grid gap-6",
        wide && "lg:grid-cols-[9rem_1fr_16rem] lg:gap-10",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {wide && (
        <span
          aria-hidden
          className={cn(
            "hidden font-display text-[8.5rem] leading-[0.78] lg:block",
            light ? "text-stroke-ivory" : "text-stroke",
          )}
        >
          {numeral}
        </span>
      )}
      <div>
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            align === "center" && "justify-center",
            light && "eyebrow-light",
          )}
        >
          {n && (
            <>
              <span>
                {t({ fr: "Chapitre", en: "Chapter" })} {numeral}
              </span>
              <ZelligeStar className="h-3.5 w-3.5" inner={false} />
            </>
          )}
          <span>{label}</span>
        </p>
        <H
          className={cn(
            "mt-5 text-balance text-[2.5rem] leading-[1] tracking-[-0.015em] sm:text-5xl md:text-[4rem]",
            light ? "text-ivory" : "text-fes",
            "[&_em]:font-normal [&_em]:italic",
            light ? "[&_em]:text-brass-light" : "[&_em]:text-brass-ink",
          )}
        >
          {title}
        </H>
        {intro && (
          <div
            className={cn(
              "mt-6 max-w-2xl text-base leading-relaxed md:text-[1.08rem]",
              align === "center" && "mx-auto",
              light ? "text-ivory/80" : "text-muted-foreground",
            )}
          >
            {intro}
          </div>
        )}
      </div>
      {wide && note && (
        <aside
          className={cn(
            "self-end border-l pl-5 font-display text-lg italic leading-snug",
            light ? "border-brass/50 text-ivory/75" : "border-brass/60 text-fes/75",
          )}
        >
          {note}
        </aside>
      )}
    </Reveal>
  );
}

/** Margin notes: small facts set like annotations in a manuscript margin. */
export function Marginalia({
  items,
  tone = "dark",
  className,
}: {
  items: { label: string; value: ReactNode }[];
  tone?: Tone;
  className?: string;
}) {
  const light = tone === "light";
  return (
    <Stagger as="dl" className={cn("grid gap-6", className)}>
      {items.map((it) => (
        <StaggerItem
          key={it.label}
          className={cn("border-t pt-4", light ? "border-ivory/20" : "border-brass/40")}
        >
          <dt
            className={cn(
              "text-[0.62rem] font-bold uppercase tracking-[0.22em]",
              light ? "text-brass-light" : "text-brass-ink",
            )}
          >
            {it.label}
          </dt>
          <dd
            className={cn(
              "mt-1 font-display text-3xl leading-tight",
              light ? "text-ivory" : "text-fes",
            )}
          >
            {it.value}
          </dd>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** A repeating band of eight-pointed stars, like the border of an illuminated page. */
export function OrnamentBand({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  const id = useId().replace(/:/g, "");
  const stroke = tone === "light" ? "oklch(0.78 0.08 82 / 0.55)" : "oklch(0.58 0.09 78 / 0.6)";
  return (
    <svg aria-hidden className={cn("block h-7 w-full", className)} preserveAspectRatio="none">
      <defs>
        <pattern id={`ob-${id}`} width="56" height="28" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={stroke} strokeWidth="1">
            <path d="M28 4 L32 10 L39 10 L35 15 L37 22 L28 18 L19 22 L21 15 L17 10 L24 10 Z" />
            <circle cx="28" cy="14" r="2.5" />
            <path d="M0 14 H12 M44 14 H56" />
            <path d="M0 2 H56 M0 26 H56" strokeOpacity="0.6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#ob-${id})`} />
    </svg>
  );
}

export type IndexItem = {
  id: string;
  href: string;
  hash?: string;
  title: string;
  meta?: string;
  kicker?: string;
  image: ImageKey;
  crop?: { position: string; zoom: number } | undefined;
};

/**
 * Table-of-contents list. On desktop a small arch-framed photo follows the
 * cursor over the hovered row; on touch screens each row shows a thumbnail.
 */
export function HoverIndex({
  items,
  tone = "dark",
  start = 1,
  className,
}: {
  items: IndexItem[];
  tone?: Tone;
  start?: number;
  className?: string;
}) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const light = tone === "light";
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  return (
    <div
      className={cn("relative", className)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ol className={cn("border-t", light ? "border-ivory/20" : "border-brass/40")}>
        {items.map((item, i) => (
          <li
            key={item.id}
            className={cn("border-b", light ? "border-ivory/20" : "border-brass/40")}
          >
            <AppLink
              href={item.href}
              hash={item.hash}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[5rem_1fr_auto_auto] md:gap-8 md:py-7"
            >
              <span
                className={cn(
                  "font-display text-xl italic md:text-2xl",
                  light ? "text-brass-light" : "text-brass-ink",
                )}
              >
                {toRoman(i + start)}
              </span>
              <span className="min-w-0">
                {item.kicker && (
                  <span
                    className={cn(
                      "block text-[0.62rem] font-bold uppercase tracking-[0.22em]",
                      light ? "text-ivory/55" : "text-muted-foreground",
                    )}
                  >
                    {item.kicker}
                  </span>
                )}
                <span
                  className={cn(
                    "block font-display text-[1.9rem] leading-tight transition-all duration-500 md:text-5xl md:group-hover:translate-x-3",
                    light ? "text-ivory" : "text-fes",
                    "group-hover:italic",
                    light ? "group-hover:text-brass-light" : "group-hover:text-brass-ink",
                  )}
                >
                  {item.title}
                </span>
              </span>
              {item.meta && (
                <span
                  className={cn(
                    "hidden text-right text-xs font-semibold uppercase tracking-[0.18em] md:block",
                    light ? "text-ivory/60" : "text-muted-foreground",
                  )}
                >
                  {item.meta}
                </span>
              )}
              <span className="relative h-14 w-11 overflow-hidden arch-top md:hidden">
                <Img src={item.image} crop={item.crop} alt="" sizes="3rem" />
              </span>
              <span
                aria-hidden
                className={cn(
                  "hidden h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 md:inline-flex",
                  light
                    ? "border-ivory/30 text-ivory group-hover:border-brass group-hover:bg-brass group-hover:text-fes-deep"
                    : "border-brass/50 text-fes group-hover:border-fes group-hover:bg-fes group-hover:text-ivory",
                  "group-hover:rotate-45",
                )}
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <span className="sr-only">{item.meta}</span>
            </AppLink>
          </li>
        ))}
      </ol>

      {!reduce && (
        <motion.div
          aria-hidden
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={items[active]!.id}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -translate-x-1/2 -translate-y-[60%] translate-x-[30%]"
              >
                <div className="h-64 w-48 overflow-hidden border-[5px] border-ivory shadow-[0_30px_60px_-25px_oklch(0.235_0.055_264/0.7)] arch-top">
                  <Img
                    src={items[active]!.image}
                    crop={items[active]!.crop}
                    alt=""
                    sizes="12rem"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
      <p className="sr-only">{t({ fr: "Sommaire", en: "Contents" })}</p>
    </div>
  );
}

export type Panel = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  image: ImageKey;
  crop?: { position: string; zoom: number } | undefined;
  meta?: string;
  cta?: { label: string; href: string; hash?: string; search?: Record<string, string> };
};

/**
 * Horizontal accordion: the open panel widens to show its photo and text,
 * the others shrink to tall slivers with a vertical title. Stacks on mobile.
 */
export function Panels({
  items,
  className,
  height = "lg:h-[40rem]",
}: {
  items: Panel[];
  className?: string;
  height?: string;
}) {
  const [active, setActive] = useState(0);
  // Open the panel named in the URL hash (e.g. /experiences#hammam).
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      const i = items.findIndex((p) => p.id === id);
      if (i >= 0) setActive(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);
  return (
    <Stagger className={cn("flex flex-col gap-3 lg:flex-row", height, className)}>
      {items.map((p, i) => {
        const open = i === active;
        return (
          <StaggerItem
            key={p.id}
            as="article"
            id={p.id}
            className={cn(
              "group relative flex flex-col justify-end scroll-mt-[calc(var(--header-h)+5rem)] overflow-hidden bg-fes text-ivory transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-0 lg:flex-1",
              open ? "lg:flex-[4.5]" : "lg:cursor-pointer",
            )}
            onMouseEnter={() => setActive(i)}
            onFocusCapture={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <Img
              src={p.image}
              crop={p.crop}
              alt={p.title}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn(
                "absolute inset-0 transition-transform duration-[1.6s]",
                open ? "scale-100" : "scale-110",
              )}
            />
            <div
              className={cn(
                "absolute inset-0 transition-colors duration-700",
                "bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.2)_0%,oklch(0.235_0.055_264/0.55)_35%,oklch(0.235_0.055_264/0.95)_70%)]",
                open
                  ? "lg:bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.15)_30%,oklch(0.235_0.055_264/0.92)_100%)]"
                  : "lg:bg-fes-deep/70 lg:bg-none",
              )}
            />
            <span className="absolute left-5 top-5 font-display text-2xl italic text-brass-light">
              {toRoman(i + 1)}
            </span>

            {/* Collapsed sliver (desktop) */}
            <div
              aria-hidden
              className={cn(
                "absolute inset-x-0 bottom-8 hidden justify-center transition-opacity duration-500 lg:flex",
                open ? "opacity-0" : "opacity-100",
              )}
            >
              <span className="font-display text-3xl text-ivory [writing-mode:vertical-rl] rotate-180">
                {p.title}
              </span>
            </div>

            {/* Open content */}
            <div
              className={cn(
                "relative px-6 pb-7 pt-56 transition-all duration-700 md:px-10 md:pb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-10",
                open ? "lg:translate-y-0 lg:opacity-100" : "lg:pointer-events-none lg:translate-y-6 lg:opacity-0",
              )}
            >
              <p className="eyebrow eyebrow-light">{p.kicker}</p>
              <h3 className="mt-3 text-4xl text-ivory md:text-5xl">{p.title}</h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/85 md:text-base">
                {p.text}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                {p.meta && (
                  <span className="glass-light rounded-full border border-ivory/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
                    {p.meta}
                  </span>
                )}
                {p.cta && (
                  <Link
                    to={p.cta.href as LinkProps["to"]}
                    hash={p.cta.hash}
                    search={p.cta.search as never}
                    className="btn-brass"
                  >
                    {p.cta.label}
                  </Link>
                )}
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

/**
 * Index of rooms: a list on the left, and a large arch-framed photo on the right
 * that changes with the hovered or focused room.
 */
export function RoomIndex({ rooms, tone = "dark" }: { rooms: Room[]; tone?: Tone }) {
  const { t } = useI18n();
  const light = tone === "light";
  const [active, setActive] = useState(0);
  const room = rooms[active]!;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <ol className={cn("border-t", light ? "border-ivory/20" : "border-brass/40")}>
        {rooms.map((r, i) => {
          const on = i === active;
          return (
            <li key={r.slug} className={cn("border-b", light ? "border-ivory/20" : "border-brass/40")}>
              <AppLink
                href={`/chambres/${r.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[3.5rem_1fr_auto] md:py-6"
              >
                <span
                  className={cn(
                    "font-display text-lg italic",
                    light ? "text-brass-light" : "text-brass-ink",
                  )}
                >
                  {toRoman(allRooms.findIndex((x) => x.slug === r.slug) + 1)}
                </span>
                <span>
                  <span
                    className={cn(
                      "block font-display text-[1.8rem] leading-tight transition-all duration-500 md:text-[2.4rem]",
                      on && "italic",
                      light
                        ? on
                          ? "text-brass-light"
                          : "text-ivory"
                        : on
                          ? "text-brass-ink"
                          : "text-fes",
                    )}
                  >
                    {t(r.name)}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.2em]",
                      light ? "text-ivory/55" : "text-muted-foreground",
                    )}
                  >
                    {r.category === "suite" ? "Suite" : t({ fr: "Chambre", en: "Room" })} ·{" "}
                    {r.size} m² · {t(r.occupancy)}
                  </span>
                </span>
                <span className="hidden sm:block">
                  <RoomPrice room={r} tone={tone} className="text-right [&>span:first-child]:hidden" />
                </span>
              </AppLink>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <div className="frame-offset">
            <div className="relative aspect-[4/5] overflow-hidden bg-fes arch-top">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={room.slug}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Img src={roomImage(room.slug, 1)} alt={t(room.name)} sizes="36rem" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,oklch(0.235_0.055_264/0.85)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display text-xl italic text-ivory/90">{t(room.tagline)}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
                  {t(room.bed)} · {t(ui.common.breakfastIncluded)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Two facing pages with a centre fold. Each page gets a folio number.
 * Stacks into one column on small screens.
 */
export function OpenBook({
  left,
  right,
  folio = [12, 13],
  className,
}: {
  left: ReactNode;
  right: ReactNode;
  folio?: [number, number];
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "relative grid bg-ivory-soft shadow-[0_50px_100px_-50px_oklch(0.235_0.055_264/0.55),0_0_0_1px_oklch(0.681_0.101_81.6/0.35)] md:grid-cols-2",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-24 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,oklch(0.235_0.055_264/0.10)_45%,oklch(0.235_0.055_264/0.18)_50%,oklch(0.235_0.055_264/0.10)_55%,transparent)] md:block"
      />
      <div className="relative p-7 pb-14 md:p-12 md:pb-16">
        {left}
        <span className="absolute bottom-5 left-7 font-display text-sm italic text-brass-ink md:left-12">
          — {folio[0]} —
        </span>
      </div>
      <div className="relative border-t border-brass/25 p-7 pb-14 md:border-t-0 md:p-12 md:pb-16">
        {right}
        <span className="absolute bottom-5 right-7 font-display text-sm italic text-brass-ink md:right-12">
          — {folio[1]} —
        </span>
      </div>
    </Reveal>
  );
}
