import { createFileRoute, Link } from "@tanstack/react-router";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import heroVideo from "@/assets/videos/hero-video-riad.mp4?url";
import {
  ChapterHeading,
  HoverIndex,
  Marginalia,
  OpenBook,
  OrnamentBand,
  Panels,
  RoomIndex,
} from "@/components/book";
import { BookingBar } from "@/components/BookingBar";
import { RotatingBadge, ZelligeStar } from "@/components/brand";
import { FesMap } from "@/components/FesMap";
import { Img } from "@/components/Img";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { FinalCta, ParallaxBand, SisterRiadBanner } from "@/components/sections";
import { siteConfig, siteName } from "@/config/site";
import { testimonials } from "@/data/content";
import { experiences } from "@/data/experiences";
import { rooms } from "@/data/rooms";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { img } from "@/lib/images";
import { hotelJsonLd, jsonLd, seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...seo({
        title: `${siteName} — Maison d'hôtes à Fès el-Bali, à deux pas de la Quaraouiyine`,
        description:
          "Riad de sept chambres et suites au cœur de la médina de Fès, à 3 minutes de la Quaraouiyine. Piscine, spa, hammam, restaurant, bibliothèque, rooftop. Petit-déjeuner inclus, à partir de 1 200 MAD / nuit.",
      }),
    ],
    scripts: [jsonLd(hotelJsonLd())],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Threshold />
      <Contents />
      <Patio />
      <Rooms />
      <Rituals />
      <Library />
      <Rooftop />
      <Medina />
      <Guestbook />
      <SisterRiadBanner />
      <FinalCta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Threshold: the video seen through a horseshoe-arch door that opens  */
/* to full screen as the visitor scrolls in.                           */
/* ------------------------------------------------------------------ */

function useHeroVideo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not always write `muted` into the HTML, and browsers only autoplay muted video.
    video.muted = true;
    if (reduce) {
      video.pause();
      setPlaying(false);
      return;
    }
    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [reduce]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return { ref, playing, toggle };
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

function Threshold() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const video = useHeroVideo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const opened = useMotionValue(1);
  const p: MotionValue<number> = reduce ? opened : scrollYProgress;

  const startW = mobile ? "78vw" : "34vw";
  const startR = mobile ? "39vw" : "17vw";
  const width = useTransform(p, [0, 0.7], [startW, "100vw"]);
  const height = useTransform(p, [0, 0.7], ["60svh", "100svh"]);
  const radius = useTransform(p, [0, 0.6], [startR, "0vw"]);
  const frameOpacity = useTransform(p, [0, 0.35], [1, 0]);
  const titleOpacity = useTransform(p, [0, 0.3], [1, 0]);
  const titleY = useTransform(p, [0, 0.3], ["0%", "-30%"]);
  const contentOpacity = useTransform(p, [0.55, 0.85], [0, 1]);
  const contentY = useTransform(p, [0.55, 0.85], [40, 0]);
  const veil = useTransform(p, [0, 0.7], [0.15, 1]);

  const heroAlt = t({
    fr: `Le patio du ${siteName} à Fès : orangers, fontaine et piscine de zellige sous les arcs sculptés`,
    en: `The patio of ${siteName} in Fès: orange trees, fountain and zellige pool beneath carved arches`,
  });

  return (
    <section
      ref={ref}
      aria-label={t({ fr: "Le seuil", en: "The threshold" })}
      className={cn("on-dark relative bg-night text-ivory", reduce ? "h-[100svh]" : "h-[230svh]")}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pattern-stars-light absolute inset-0" aria-hidden />

        {/* Opening title, behind the door */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute inset-x-0 top-[calc(var(--header-h)+1.5rem)] z-0 text-center md:top-[calc(var(--header-h)+1rem)]"
        >
          <p className="eyebrow eyebrow-light flex items-center justify-center gap-3">
            <ZelligeStar className="h-4 w-4" inner={false} />
            {t({ fr: "Fès el-Bali · depuis 859", en: "Fès el-Bali · since 859" })}
          </p>
          <h1 className="mt-4 font-display text-[3.2rem] leading-[0.9] tracking-[-0.03em] text-ivory sm:text-7xl md:text-[clamp(4rem,7.6vw,8.5rem)]">
            {t({ fr: "La maison", en: "The house" })}{" "}
            <span className="block italic text-brass-light md:inline">
              {t({ fr: "du savoir", en: "of knowledge" })}
            </span>
          </h1>
        </motion.div>

        {/* The door */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
          <motion.div
            style={{
              width,
              height,
              borderTopLeftRadius: radius,
              borderTopRightRadius: radius,
            }}
            className="relative overflow-hidden bg-fes"
          >
            <video
              ref={video.ref}
              className="absolute inset-0 h-full w-full object-cover"
              src={heroVideo}
              poster={img("home-hero")}
              muted
              loop
              playsInline
              preload="auto"
              aria-label={heroAlt}
            />
            <motion.div
              style={{ opacity: veil }}
              className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.55)_0%,oklch(0.235_0.055_264/0.05)_35%,oklch(0.235_0.055_264/0.2)_55%,oklch(0.235_0.055_264/0.92)_100%)]"
            />
          </motion.div>
          {/* Brass door frame that fades as the door opens */}
          <motion.div
            aria-hidden
            style={{
              width,
              height,
              borderTopLeftRadius: radius,
              borderTopRightRadius: radius,
              opacity: frameOpacity,
            }}
            className="pointer-events-none absolute bottom-0 border border-b-0 border-brass-light/70 [box-shadow:0_0_0_10px_oklch(0.235_0.055_264),0_0_0_11px_oklch(0.78_0.08_82/0.45)]"
          />
        </div>

        <motion.p
          style={{ opacity: titleOpacity }}
          className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-ivory/80"
        >
          {t({ fr: "Entrez", en: "Step in" })} ↓
        </motion.p>

        {/* Inside: welcome text and booking bar */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 z-20 flex flex-col justify-end"
        >
          <div className="container-riad pb-8 md:pb-12">
            <p className="eyebrow eyebrow-light kicker">
              {t({ fr: "Bienvenue au riad", en: "Welcome to the riad" })}
            </p>
            <p className="mt-5 max-w-5xl font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] text-ivory md:text-[clamp(3.5rem,7vw,7rem)]">
              {t({ fr: "et de", en: "and of" })}{" "}
              <em className="font-normal text-brass-light">
                {t({ fr: "l'hospitalité", en: "hospitality" })}
              </em>
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-xl border-l border-brass/60 pl-5 text-ivory/85 md:text-lg">
                {t({
                  fr: "Sept chambres et suites au cœur de la médina, à trois minutes à pied de la Quaraouiyine, la plus ancienne université du monde.",
                  en: "Seven rooms and suites in the heart of the medina, a three-minute walk from Al Quaraouiyine, the oldest university in the world.",
                })}
              </p>
              <p className="glass-light inline-flex w-fit items-center gap-3 rounded-full border border-ivory/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
                <span className="h-1.5 w-1.5 rotate-45 bg-brass-light" aria-hidden />
                {t(ui.priceFrom)}
              </p>
            </div>
            <div className="mt-8">
              <BookingBar tone="dark" />
            </div>
          </div>
        </motion.div>

        {/* Badge + video control */}
        <div className="absolute right-5 top-[calc(var(--header-h)+1.25rem)] z-30 flex flex-col items-center gap-4 md:right-8 lg:right-14">
          <motion.div style={{ opacity: contentOpacity }} className="hidden md:block">
            <RotatingBadge
              className="w-32 lg:w-36"
              text={t({
                fr: "Fès el-Bali · Ville du savoir · Depuis 859 · ",
                en: "Fès el-Bali · City of knowledge · Since 859 · ",
              })}
            />
          </motion.div>
          <button
            type="button"
            onClick={video.toggle}
            aria-label={
              video.playing
                ? t({ fr: "Mettre la vidéo en pause", en: "Pause the video" })
                : t({ fr: "Lire la vidéo", en: "Play the video" })
            }
            className="glass-dark inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
          >
            {video.playing ? (
              <Pause className="h-4 w-4" aria-hidden />
            ) : (
              <Play className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contents                                                           */
/* ------------------------------------------------------------------ */

function Contents() {
  const { t } = useI18n();
  return (
    <section className="paper py-24 md:py-36">
      <div className="container-riad grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <p className="eyebrow kicker">{t({ fr: "Sommaire", en: "Contents" })}</p>
          <h2 className="mt-6 text-[2.6rem] leading-[1] text-fes md:text-6xl">
            {t({ fr: "Le livre ", en: "The book " })}
            <em className="font-normal text-brass-ink">
              {t({ fr: "de la maison", en: "of the house" })}
            </em>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            {t({
              fr: "Une maison de lettrés se lit comme un livre : on y entre par la porte, on s'attarde au patio, on monte jusqu'aux toits. Sept chapitres, à parcourir dans l'ordre ou au hasard.",
              en: "A scholar's house reads like a book: you come in through the door, linger in the patio, climb to the rooftops. Seven chapters, to read in order or at random.",
            })}
          </p>
          <ZelligeStar className="mt-10 h-14 w-14 text-brass/60" />
        </Reveal>
        <HoverIndex
          items={[
            {
              id: "patio",
              href: "/",
              hash: "patio",
              kicker: t({ fr: "Le cœur de la maison", en: "The heart of the house" }),
              title: t({ fr: "Le patio", en: "The patio" }),
              meta: t({ fr: "Orangers & zellige", en: "Orange trees & zellige" }),
              image: "home-intro-arch",
            },
            {
              id: "rooms",
              href: "/",
              hash: "chambres",
              kicker: t({ fr: "Sept histoires", en: "Seven stories" }),
              title: t({ fr: "Les chambres", en: "The rooms" }),
              meta: "18 – 40 m²",
              image: "room-fatima-1",
            },
            {
              id: "rituals",
              href: "/",
              hash: "rituels",
              kicker: t({ fr: "Hammam, spa & table", en: "Hammam, spa & table" }),
              title: t({ fr: "Les rituels", en: "The rituals" }),
              meta: t({ fr: "Bien-être & cuisine fassie", en: "Wellbeing & Fassi cuisine" }),
              image: "home-exp-hammam",
            },
            {
              id: "library",
              href: "/",
              hash: "bibliotheque",
              kicker: t({ fr: "Hommage à Ibn Khaldoun", en: "A tribute to Ibn Khaldoun" }),
              title: t({ fr: "La bibliothèque", en: "The library" }),
              meta: "FR · EN · ع · ES",
              image: "home-library",
            },
            {
              id: "rooftop",
              href: "/",
              hash: "rooftop",
              kicker: t({ fr: "Au-dessus des toits", en: "Above the rooftops" }),
              title: t({ fr: "Le rooftop", en: "The rooftop" }),
              meta: t({ fr: "Coucher de soleil", en: "Sunset" }),
              image: "home-rooftop-sunset",
            },
            {
              id: "medina",
              href: "/",
              hash: "medina",
              kicker: t({ fr: "Fès el-Bali à pied", en: "Fès el-Bali on foot" }),
              title: t({ fr: "La médina", en: "The medina" }),
              meta: t({ fr: "3 – 18 min à pied", en: "3 – 18 min walk" }),
              image: "fes-alley",
            },
            {
              id: "guestbook",
              href: "/",
              hash: "livre-d-or",
              kicker: t({ fr: "Ils nous ont écrit", en: "They wrote to us" }),
              title: t({ fr: "Le livre d'or", en: "The guestbook" }),
              image: "home-booking-cta",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* I. The patio                                                       */
/* ------------------------------------------------------------------ */

function Patio() {
  const { t } = useI18n();
  return (
    <section id="patio" className="relative scroll-mt-20 overflow-hidden bg-dawn py-24 md:py-36">
      <div className="container-riad">
        <ChapterHeading
          n={1}
          label={t({ fr: "Le patio", en: "The patio" })}
          title={
            <>
              {t({ fr: "Une demeure de lettrés, ", en: "A scholar's house, " })}
              <em>
                {t({
                  fr: "au pied de la plus ancienne université du monde",
                  en: "at the foot of the oldest university in the world",
                })}
              </em>
            </>
          }
          note={t({
            fr: "« On vient ici pour lire, flâner, écouter la ville. »",
            en: "“Guests come here to read, to wander, to listen to the city.”",
          })}
        />

        <div className="mt-16 grid items-start gap-14 lg:mt-24 lg:grid-cols-[9rem_1fr_1fr] lg:gap-10">
          <Marginalia
            className="order-3 grid-cols-3 lg:order-none lg:grid-cols-1"
            items={[
              { label: t({ fr: "Chambres & suites", en: "Rooms & suites" }), value: "7" },
              { label: "Quaraouiyine", value: "3 min" },
              { label: t({ fr: "Fondée en", en: "Founded" }), value: "859" },
            ]}
          />
          <Reveal className="max-w-xl text-[1.05rem] leading-relaxed text-fes/85">
            <p className="dropcap">
              {t({
                fr: "Au cœur de Fès el-Bali, là où les ruelles convergent vers la Quaraouiyine fondée en 859, une maison traditionnelle a été patiemment restaurée par les artisans de la médina.",
                en: "In the heart of Fès el-Bali, where the lanes converge on Al Quaraouiyine, founded in 859, a traditional house has been patiently restored by the medina's craftspeople.",
              })}
            </p>
            <p className="mt-5">
              {t({
                fr: "Zellige, cèdre sculpté, tadelakt et plâtre ciselé entourent un patio planté d'orangers. Ici, on vient pour lire, pour flâner, pour écouter la ville — et pour être reçu comme on reçoit à Fès.",
                en: "Zellige, carved cedar, tadelakt and chiselled plaster surround a patio planted with orange trees. Guests come here to read, to wander, to listen to the city — and to be welcomed the way Fès welcomes.",
              })}
            </p>
            <Link to="/le-riad" className="group mt-10 inline-flex items-center gap-4 text-fes">
              <span className="btn-round text-fes transition-colors group-hover:bg-fes group-hover:text-ivory">
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em]">
                {t({ fr: "L'histoire de la maison", en: "The story of the house" })}
              </span>
            </Link>
          </Reveal>
          <div className="relative mx-auto w-full max-w-md pb-14 pl-10">
            <div className="frame-offset">
              <ArchReveal className="aspect-[3/4]">
                <Img
                  src="home-intro-arch"
                  alt={t({
                    fr: "Un arc sculpté ouvrant sur le patio du riad",
                    en: "A carved arch opening onto the riad's patio",
                  })}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                />
              </ArchReveal>
            </div>
            <Reveal
              delay={0.3}
              className="absolute bottom-0 left-0 w-[42%] border-[6px] border-ivory shadow-[0_30px_60px_-30px_oklch(0.235_0.055_264/0.6)]"
            >
              <div className="aspect-square overflow-hidden">
                <Img
                  src="riad-craft-zellige"
                  alt={t({ fr: "Détail de zellige fassi", en: "Detail of Fassi zellige" })}
                  sizes="12rem"
                />
              </div>
            </Reveal>
            <p className="mt-6 text-right font-display text-sm italic text-brass-ink">
              {t({ fr: "Planche I — l'arc du patio", en: "Plate I — the patio arch" })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* II. Rooms                                                          */
/* ------------------------------------------------------------------ */

function Rooms() {
  const { t } = useI18n();
  return (
    <section
      id="chambres"
      className="on-dark relative isolate scroll-mt-20 overflow-hidden bg-night py-24 text-ivory md:py-36"
    >
      <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
      <OrnamentBand tone="light" className="absolute inset-x-0 top-0" />
      <div className="container-riad">
        <ChapterHeading
          tone="light"
          n={2}
          label={t({ fr: "Les chambres", en: "The rooms" })}
          title={
            <>
              {t({ fr: "Sept chambres, ", en: "Seven rooms, " })}
              <em>{t({ fr: "sept histoires", en: "seven stories" })}</em>
            </>
          }
          intro={t({
            fr: "Chacune porte un nom et un savoir-faire. Toutes ouvrent sur le calme du patio. Petit-déjeuner inclus.",
            en: "Each one carries a name and a craft. All open onto the calm of the patio. Breakfast included.",
          })}
          note={t({
            fr: "Survolez un nom pour entrer dans la chambre.",
            en: "Hover over a name to step into the room.",
          })}
        />
        <div className="mt-16 md:mt-20">
          <RoomIndex rooms={rooms} tone="light" />
        </div>
        <Reveal className="mt-14 flex flex-wrap gap-3">
          <Link to="/chambres" className="btn-brass">
            {t({ fr: "Toutes les chambres", en: "All rooms" })}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link to="/reserver" className="btn-outline text-ivory">
            {t(ui.nav.book)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* III. Rituals: hammam, spa, table                                   */
/* ------------------------------------------------------------------ */

function Rituals() {
  const { t } = useI18n();
  const picks = ["hammam", "spa", "restaurant", "breakfast", "medina"]
    .map((id) => experiences.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  return (
    <section id="rituels" className="paper scroll-mt-20 py-24 md:py-36">
      <div className="container-riad">
        <ChapterHeading
          n={3}
          label={t({ fr: "Les rituels", en: "The rituals" })}
          title={
            <>
              {t({ fr: "Se ressourcer, ", en: "Unwind, " })}
              <em>{t({ fr: "goûter, découvrir", en: "taste, discover" })}</em>
            </>
          }
          note={t({
            fr: "Un spa, un hammam, une table fassie — et la médina racontée par ceux qui y ont grandi.",
            en: "A spa, a hammam, a Fassi table — and the medina told by those who grew up in it.",
          })}
        />
        <Panels
          className="mt-16"
          items={picks.map((exp) => ({
            id: `rituel-${exp.id}`,
            kicker: t(exp.kicker),
            title: t(exp.title),
            text: t(exp.description),
            image: exp.image,
            crop: exp.crop,
            meta: t(exp.duration),
            cta: {
              label: t({ fr: "Découvrir", en: "Discover" }),
              href: "/experiences",
              hash: exp.id,
            },
          }))}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* IV. Library: an open book                                          */
/* ------------------------------------------------------------------ */

function Library() {
  const { t } = useI18n();
  return (
    <section id="bibliotheque" className="relative scroll-mt-20 bg-sand py-24 md:py-36">
      <div className="container-riad">
        <ChapterHeading
          n={4}
          align="center"
          label={t({ fr: "La bibliothèque", en: "The library" })}
          title={
            <>
              {t({ fr: "Lire Fès, ", en: "Reading Fès " })}
              <em>
                {t({
                  fr: "à l'ombre de la Quaraouiyine",
                  en: "in the shadow of Al Quaraouiyine",
                })}
              </em>
            </>
          }
        />
        <OpenBook
          className="mt-16"
          folio={[859, 1377]}
          left={
            <figure>
              <div className="aspect-[4/3] overflow-hidden border border-brass/40 p-2">
                <div className="h-full w-full overflow-hidden">
                  <Img
                    src="home-library"
                    alt={t({
                      fr: "La bibliothèque du riad : rayonnages de livres anciens, fauteuil bleu et thé à la menthe",
                      en: "The riad library: shelves of old books, a blue armchair and mint tea",
                    })}
                    sizes="(min-width: 768px) 40vw, 90vw"
                  />
                </div>
              </div>
              <figcaption className="mt-4 font-display text-sm italic text-brass-ink">
                {t({
                  fr: "Planche IV — la bibliothèque du riad",
                  en: "Plate IV — the riad's library",
                })}
              </figcaption>
              <ul className="mt-8 flex flex-wrap gap-2">
                {["Français", "English", "العربية", "Español"].map((l) => (
                  <li key={l} className="pill text-fes">
                    {l}
                  </li>
                ))}
              </ul>
            </figure>
          }
          right={
            <div>
              <p className="dropcap text-[1.02rem] leading-relaxed text-fes/85">
                {t({
                  fr: "Le grand historien a enseigné et étudié à Fès au XIVe siècle. Notre bibliothèque lui rend hommage : récits de voyageurs, histoire de la médina, poésie andalouse et beaux livres sur l'artisanat, en français, anglais, arabe et espagnol.",
                  en: "The great historian studied and taught in Fès in the 14th century. Our library pays tribute to him: travellers' tales, the history of the medina, Andalusian poetry and books on craftsmanship, in French, English, Arabic and Spanish.",
                })}
              </p>
              <figure className="mt-10 border-y border-brass/40 py-8 text-center">
                <ZelligeStar className="mx-auto h-8 w-8 text-brass" />
                <blockquote className="mt-5 font-display text-2xl italic leading-snug text-fes md:text-[1.9rem]">
                  {t({
                    fr: "« Voyager en quête du savoir et rencontrer les maîtres ajoute à la perfection de l'apprentissage. »",
                    en: "“Travelling in quest of knowledge and meeting the great teachers adds perfection to learning.”",
                  })}
                </blockquote>
                <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brass-ink">
                  Ibn Khaldoun · <cite className="not-italic">Al-Muqaddima</cite>
                </figcaption>
              </figure>
            </div>
          }
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* V. Rooftop                                                         */
/* ------------------------------------------------------------------ */

function Rooftop() {
  const { t } = useI18n();
  const moments = [
    { time: t({ fr: "Fin d'après-midi", en: "Late afternoon" }), text: t({ fr: "Thé à la menthe", en: "Mint tea" }) },
    { time: t({ fr: "Coucher du soleil", en: "Sunset" }), text: t({ fr: "Appel à la prière", en: "Call to prayer" }) },
    { time: t({ fr: "À la nuit", en: "Nightfall" }), text: t({ fr: "La médina s'allume", en: "The medina lights up" }) },
  ];
  return (
    <ParallaxBand
      image="home-rooftop-sunset"
      overlay="bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.35)_0%,oklch(0.235_0.055_264/0.45)_35%,oklch(0.235_0.055_264/0.95)_75%)] md:bg-[linear-gradient(180deg,oklch(0.235_0.055_264/0.35)_0%,oklch(0.235_0.055_264/0.15)_40%,oklch(0.235_0.055_264/0.9)_100%)]"
      alt={t({
        fr: "Le rooftop du riad au coucher du soleil sur la médina de Fès",
        en: "The riad rooftop at sunset over the Fès medina",
      })}
    >
      <div id="rooftop" className="container-riad flex min-h-[100svh] scroll-mt-20 flex-col justify-end py-20 md:py-28">
        <ChapterHeading
          tone="light"
          n={5}
          label={t({ fr: "Le rooftop", en: "The rooftop" })}
          title={
            <>
              {t({ fr: "Quand le soleil se couche ", en: "When the sun sets " })}
              <em>{t({ fr: "sur mille minarets", en: "over a thousand minarets" })}</em>
            </>
          }
          intro={t({
            fr: "Le soir, la terrasse s'embrase. Thé à la menthe, appel à la prière qui monte de toute la ville, et la médina qui s'allume ruelle après ruelle.",
            en: "In the evening, the terrace glows. Mint tea, the call to prayer rising from the whole city, and the medina lighting up lane by lane.",
          })}
        />
        <Stagger as="ol" className="relative mt-14 grid gap-8 border-t border-ivory/25 pt-8 md:grid-cols-3">
          {moments.map((m) => (
            <StaggerItem as="li" key={m.time} className="relative">
              <span
                className="absolute -top-[2.3rem] left-0 h-3 w-3 rotate-45 border border-brass-light bg-fes-deep"
                aria-hidden
              />
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-brass-light">
                {m.time}
              </p>
              <p className="mt-1 font-display text-3xl text-ivory">{m.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </ParallaxBand>
  );
}

/* ------------------------------------------------------------------ */
/* VI. The medina                                                     */
/* ------------------------------------------------------------------ */

function Medina() {
  const { t } = useI18n();
  return (
    <section id="medina" className="paper scroll-mt-20 py-24 md:py-36">
      <div className="container-riad">
        <ChapterHeading
          n={6}
          label={t({ fr: "La médina", en: "The medina" })}
          title={
            <>
              {t({ fr: "Tout Fès el-Bali ", en: "All of Fès el-Bali " })}
              <em>{t({ fr: "à quelques minutes", en: "within minutes" })}</em>
            </>
          }
          intro={t({
            fr: `${siteConfig.address.fr.split(" — ")[0]}. Les plus beaux monuments de la ville sont à moins de vingt minutes à pied.`,
            en: `${siteConfig.address.en.split(" — ")[0]}. The city's finest monuments are less than twenty minutes away on foot.`,
          })}
          note={
            <Link
              to="/fes"
              className="inline-flex items-center gap-2 not-italic text-fes hover:text-brass-ink"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em]">
                {t({ fr: "Le carnet de Fès", en: "The Fès notebook" })}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />
        <Reveal className="mt-16">
          <FesMap compact />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VII. Guestbook                                                     */
/* ------------------------------------------------------------------ */

function Guestbook() {
  const { t } = useI18n();
  const tilt = [
    "md:-rotate-[1.2deg]",
    "md:rotate-[1deg] md:translate-y-10",
    "md:rotate-[0.8deg]",
    "md:-rotate-[1deg] md:translate-y-10",
  ];
  return (
    <section id="livre-d-or" className="relative scroll-mt-20 overflow-hidden bg-dawn py-24 md:py-36">
      <div className="container-riad">
        <ChapterHeading
          n={7}
          align="center"
          label={t({ fr: "Le livre d'or", en: "The guestbook" })}
          title={
            <>
              {t({ fr: "Ce que l'on ", en: "What our guests " })}
              <em>{t({ fr: "nous raconte", en: "tell us" })}</em>
            </>
          }
        />
        <Stagger className="mx-auto mt-16 grid max-w-5xl gap-8 pb-10 md:grid-cols-2 md:gap-10">
          {testimonials.map((item, i) => (
            <StaggerItem
              key={item.name}
              className={cn(
                "relative bg-ivory-soft p-8 shadow-[0_30px_60px_-40px_oklch(0.235_0.055_264/0.6)] ring-1 ring-brass/30 md:p-10",
                tilt[i % tilt.length],
              )}
            >
              <span
                aria-hidden
                className="absolute -top-3 left-8 h-6 w-20 rotate-[-3deg] bg-brass/25"
              />
              <figure>
                <blockquote className="font-display text-[1.45rem] italic leading-snug text-fes md:text-[1.65rem]">
                  « {t(item.quote)} »
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-brass/30 pt-4">
                  <span className="font-display text-xl text-fes">{item.name}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-ink">
                    {t(item.country)}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
