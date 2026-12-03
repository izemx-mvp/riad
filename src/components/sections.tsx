import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Fragment, useRef, type ReactNode } from "react";

import { RotatingBadge, ZelligeStar } from "@/components/brand";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/motion";
import { siteConfig, whatsappDefaultMessage } from "@/config/site";
import { useI18n, type L } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import type { ImageKey } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Eyebrow + Cormorant heading + optional intro paragraph.
 * `index` adds an editorial section number ("01") before the eyebrow.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  index,
  align = "left",
  tone = "dark",
  size = "md",
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  index?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <Reveal
      as="header"
      className={cn(
        align === "center" && "mx-auto text-center",
        size === "lg" ? "max-w-4xl" : "max-w-2xl",
        className,
      )}
    >
      {(eyebrow || index) && (
        <p
          className={cn(
            "eyebrow flex items-center gap-4",
            align === "center" && "justify-center",
            light && "eyebrow-light",
          )}
        >
          {index && (
            <span className="font-display text-base tracking-normal normal-case">{index}</span>
          )}
          <span aria-hidden className="h-px w-10 bg-current opacity-60" />
          {eyebrow}
        </p>
      )}
      <H
        className={cn(
          "mt-5 text-balance",
          size === "lg"
            ? "display-lg"
            : "text-[2.4rem] leading-[1.02] tracking-[-0.015em] sm:text-5xl md:text-[3.6rem]",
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
            "mt-6 text-base leading-relaxed md:text-[1.08rem]",
            align === "center" && "mx-auto max-w-2xl",
            light ? "text-ivory/80" : "text-muted-foreground",
          )}
        >
          {intro}
        </div>
      )}
    </Reveal>
  );
}

export type HeroMeta = { label: string; value: ReactNode };

/**
 * Full-bleed editorial hero: oversized title bottom-left, intro on the right,
 * a glass rail of key facts and a slowly turning badge.
 */
export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  intro,
  children,
  meta,
  badge,
  size = "md",
}: {
  image?: ImageKey;
  alt?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  meta?: HeroMeta[];
  badge?: string;
  size?: "sm" | "md" | "lg";
}) {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, ease: EASE, delay },
        };
  const badgeText =
    badge ??
    t({
      fr: "Fès el-Bali · Maison d'hôtes · Depuis 859 · ",
      en: "Fès el-Bali · Guesthouse · Since 859 · ",
    });

  return (
    <section
      className={cn(
        "on-dark grain relative isolate flex flex-col justify-end overflow-hidden text-ivory",
        image ? "bg-fes" : "bg-night",
        size === "lg" && "min-h-[100svh]",
        size === "md" && "min-h-[82svh] md:min-h-[88vh]",
        size === "sm" && "min-h-[58svh] md:min-h-[62vh]",
      )}
    >
      {image ? (
        <div className="absolute inset-0 -z-10">
          <Img src={image} alt={alt ?? ""} priority sizes="100vw" className="ken-burns" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.6)_0%,oklch(0.235_0.055_264/0.1)_35%,oklch(0.235_0.055_264/0.92)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.235_0.055_264/0.55)_0%,transparent_60%)]" />
        </div>
      ) : (
        <>
          <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
          <span
            aria-hidden
            className="text-stroke-ivory pointer-events-none absolute -right-4 top-[calc(var(--header-h)+1rem)] -z-10 select-none font-display text-[22vw] leading-none"
          >
            ✦
          </span>
        </>
      )}

      {size !== "sm" && (
        <motion.div
          {...rise(0.6)}
          className="absolute right-8 top-[calc(var(--header-h)+2.5rem)] hidden w-32 md:block lg:right-14 lg:w-36"
        >
          <RotatingBadge text={badgeText} />
        </motion.div>
      )}

      <div className="container-riad w-full pb-10 pt-[calc(var(--header-h)+4rem)] md:pb-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <motion.p {...rise(0.25)} className="eyebrow eyebrow-light flex items-center gap-3">
              <ZelligeStar className="h-4 w-4" inner={false} />
              {eyebrow}
            </motion.p>
            <motion.h1
              {...rise(0.35)}
              className={cn(
                "mt-6 max-w-5xl text-balance text-ivory [&_em]:font-normal [&_em]:italic [&_em]:text-brass-light",
                size === "sm"
                  ? "text-[2.8rem] leading-[0.98] tracking-[-0.02em] sm:text-6xl md:text-7xl"
                  : "display-xl",
              )}
            >
              {title}
            </motion.h1>
            {children && <motion.div {...rise(0.5)}>{children}</motion.div>}
          </div>
          {intro && (
            <motion.div
              {...rise(0.55)}
              className="border-l border-brass/50 pl-6 text-base leading-relaxed text-ivory/85 md:text-[1.05rem]"
            >
              {intro}
            </motion.div>
          )}
        </div>

        {meta && meta.length > 0 && (
          <motion.dl
            {...rise(0.7)}
            className="glass-light mt-10 grid grid-cols-2 divide-ivory/15 border border-ivory/15 md:mt-14 md:flex md:divide-x"
          >
            {meta.map((m, i) => (
              <div
                key={m.label}
                className={cn(
                  "flex-1 px-5 py-4 md:px-7 md:py-5",
                  i % 2 === 1 && "border-l border-ivory/15 md:border-l-0",
                  i >= 2 && "border-t border-ivory/15 md:border-t-0",
                )}
              >
                <dt className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-brass-light">
                  {m.label}
                </dt>
                <dd className="mt-1 font-display text-xl text-ivory md:text-2xl">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>

      {size === "lg" && (
        <div
          aria-hidden
          className="absolute bottom-6 left-1/2 hidden h-14 w-px -translate-x-1/2 overflow-hidden bg-ivory/15 md:block"
        >
          <span className="scroll-cue block h-full w-full bg-brass-light" />
        </div>
      )}
    </section>
  );
}

/** Parallax background band (rooftop, CTA). */
export function ParallaxBand({
  image,
  alt,
  children,
  className,
  overlay = "bg-[oklch(0.235_0.055_264/0.55)]",
}: {
  image: ImageKey;
  alt: string;
  children: ReactNode;
  className?: string;
  overlay?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);
  return (
    <section
      ref={ref}
      className={cn("on-dark grain relative isolate overflow-hidden bg-fes text-ivory", className)}
    >
      <motion.div style={{ y }} className="absolute inset-[-14%_0] -z-10">
        <Img src={image} alt={alt} sizes="100vw" />
      </motion.div>
      <div className={cn("absolute inset-0 -z-10", overlay)} aria-hidden />
      {children}
    </section>
  );
}

/** Endless band of words separated by zellige stars. */
export function Marquee({
  items,
  tone = "dark",
  className,
}: {
  items: string[];
  tone?: "dark" | "light" | "brass";
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="whitespace-nowrap px-8 font-display text-3xl italic md:px-12 md:text-5xl">
            {word}
          </span>
          <ZelligeStar
            className={cn(
              "h-5 w-5 shrink-0 md:h-7 md:w-7",
              tone === "brass" ? "text-fes" : "text-brass",
            )}
            inner={false}
          />
        </Fragment>
      ))}
    </div>
  );
  return (
    <div
      className={cn(
        "relative overflow-hidden py-7 md:py-9",
        tone === "dark" && "bg-fes-deep text-ivory",
        tone === "light" && "border-y border-brass/25 bg-ivory text-fes",
        tone === "brass" && "bg-brass text-fes-deep",
        className,
      )}
    >
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function SisterRiadBanner() {
  const { t } = useI18n();
  return (
    <section className="bg-ivory py-14 md:py-20">
      <div className="container-riad">
        <Reveal className="bg-night grain group relative isolate grid overflow-hidden text-ivory md:grid-cols-[1fr_auto]">
          <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
          <ZelligeStar className="absolute -right-24 -top-24 -z-10 h-80 w-80 text-brass/25 transition-transform duration-[2s] group-hover:rotate-45" />
          <div className="flex items-start gap-6 p-8 md:p-12">
            <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brass/50 sm:inline-flex">
              <ZelligeStar className="h-8 w-8 text-brass-light" />
            </span>
            <div>
              <p className="eyebrow eyebrow-light">
                {t({ fr: "Notre maison sœur", en: "Our sister house" })}
              </p>
              <h2 className="mt-3 text-4xl text-ivory md:text-5xl">
                {siteConfig.sisterRiad.name}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
                {t({
                  fr: "Même famille, même hospitalité : une seconde adresse dans la médina, pour les groupes, les longs séjours ou simplement le plaisir de changer de patio.",
                  en: "Same family, same hospitality: a second address in the medina, for groups, longer stays or simply the pleasure of a different patio.",
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center border-t border-ivory/10 p-8 md:border-l md:border-t-0 md:p-12">
            <a
              href={siteConfig.sisterRiad.url}
              target="_blank"
              rel="noopener"
              className="btn-brass shrink-0"
            >
              {t({ fr: "Découvrir", en: "Discover" })}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Closing call to action: parallax photo seen through a horseshoe-arch window. */
export function FinalCta({ title, text }: { title?: L; text?: L }) {
  const { t } = useI18n();
  return (
    <ParallaxBand
      image="home-booking-cta"
      overlay="bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.55),oklch(0.235_0.055_264/0.8))]"
      alt={t({
        fr: "La porte du riad ouverte sur la ruelle, le soir",
        en: "The riad's door open onto the lane at night",
      })}
    >
      <div className="container-riad grid min-h-[80svh] items-center gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow eyebrow-light kicker">{t(ui.nav.book)}</p>
          <h2 className="display-lg mt-6 max-w-3xl text-balance text-ivory">
            {t(title ?? { fr: "La porte est ouverte. Entrez.", en: "The door is open. Come in." })}
          </h2>
          <p className="mt-6 max-w-xl text-ivory/85 md:text-lg">
            {t(
              text ?? {
                fr: "Écrivez-nous vos dates : nous vous répondons personnellement sous 24 h.",
                en: "Send us your dates: we reply personally within 24 hours.",
              },
            )}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/reserver" className="btn-brass">
              {t(ui.nav.book)}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to="/chambres" className="btn-outline text-ivory">
              {t(ui.nav.rooms)}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-sm">
          <div className="arch-outline glass-dark border border-brass/45 px-8 pb-10 pt-20 text-center md:px-10">
            <ZelligeStar className="mx-auto h-12 w-12 text-brass-light" />
            <p className="mt-6 font-display text-2xl italic text-ivory">« {t(ui.concept)} »</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              {t(ui.priceFrom)}
            </p>
            <p className="mt-1 text-sm text-ivory/70">{t(ui.common.breakfastIncluded)}</p>
            <div className="mt-8 space-y-2 border-t border-ivory/15 pt-6 text-sm">
              <a
                href={whatsappUrl(t(whatsappDefaultMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-1 text-ivory/90 hover:text-brass-light"
              >
                <MessageCircle className="h-4 w-4 text-brass-light" aria-hidden />
                WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="flex items-center justify-center gap-2 py-1 text-ivory/90 hover:text-brass-light"
              >
                <Phone className="h-4 w-4 text-brass-light" aria-hidden />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </ParallaxBand>
  );
}
