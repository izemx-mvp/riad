import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Footprints, Shirt, Sun } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ZelligeStar } from "@/components/brand";
import { FesMap } from "@/components/FesMap";
import { Img } from "@/components/Img";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { FinalCta, PageHero } from "@/components/sections";
import { ChapterHeading, toRoman } from "@/components/book";
import { siteName } from "@/config/site";
import { faq, landmarks } from "@/data/fes";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { jsonLd, seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/fes")({
  head: () => ({
    meta: [
      ...seo({
        title: "Fès — La médina, ses monuments et nos conseils pratiques",
        description: `Quaraouiyine, médersas, tanneries, place Seffarine : les incontournables de Fès el-Bali à pied depuis le ${siteName}, conseils pratiques et questions fréquentes.`,
      }),
    ],
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q.fr,
          acceptedAnswer: { "@type": "Answer", text: f.a.fr },
        })),
      }),
    ],
  }),
  component: FesPage,
});

function FesPage() {
  const { t } = useI18n();
  const withImages = landmarks.filter((l) => l.image);

  const tips = [
    {
      icon: Footprints,
      title: { fr: "Nous venons vous chercher", en: "We come to meet you" },
      text: {
        fr: "Les voitures n'entrent pas dans la médina. Donnez-nous votre heure d'arrivée : un membre de l'équipe vous attend à la porte la plus proche, Bab R'cif, et porte vos bagages jusqu'au riad.",
        en: "Cars cannot enter the medina. Share your arrival time: a member of our team waits for you at the nearest gate, Bab R'cif, and carries your luggage to the riad.",
      },
    },
    {
      icon: Sun,
      title: { fr: "Les meilleures saisons", en: "Best seasons" },
      text: {
        fr: "Le printemps (mars à mai) et l'automne (septembre à novembre) offrent des journées douces. L'été est chaud mais les soirées sur le rooftop sont magiques ; l'hiver est frais et lumineux.",
        en: "Spring (March to May) and autumn (September to November) bring mild days. Summer is hot but evenings on the rooftop are magical; winter is cool and bright.",
      },
    },
    {
      icon: Shirt,
      title: { fr: "Comment s'habiller", en: "What to wear" },
      text: {
        fr: "Fès est une ville traditionnelle : épaules et genoux couverts sont appréciés dans la médina. Prévoyez des chaussures confortables pour les ruelles pavées et une petite laine pour les soirées.",
        en: "Fès is a traditional city: covered shoulders and knees are appreciated in the medina. Bring comfortable shoes for the cobbled lanes and a light sweater for the evenings.",
      },
    },
  ];

  return (
    <>
      <PageHero
        image="fes-hero"
        alt={t({
          fr: "Vue panoramique sur les toits de Fès el-Bali",
          en: "Panoramic view over the rooftops of Fès el-Bali",
        })}
        eyebrow={t({ fr: "Fès el-Bali", en: "Fès el-Bali" })}
        title={
          <>
            {t({ fr: "Fès, ", en: "Fès, " })}
            <em>{t({ fr: "la ville du savoir", en: "the city of knowledge" })}</em>
          </>
        }
        intro={t({
          fr: "Douze siècles d'histoire dans un labyrinthe de 9 000 ruelles. Notre maison en occupe le cœur.",
          en: "Twelve centuries of history in a labyrinth of 9,000 lanes. Our house sits at its heart.",
        })}
        meta={[
          { label: t({ fr: "Fondation", en: "Founded" }), value: t({ fr: "VIIIe siècle", en: "8th century" }) },
          { label: "UNESCO", value: "1981" },
          { label: t({ fr: "Ruelles", en: "Lanes" }), value: t({ fr: "9 000", en: "9,000" }) },
          { label: t({ fr: "Sites à pied", en: "Sights on foot" }), value: landmarks.length },
        ]}
      />

      {/* Why Fès */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <span
          aria-hidden
          className="text-stroke-fes pointer-events-none absolute -right-8 top-6 select-none font-display text-[14rem] leading-none md:text-[22rem]"
        >
          Fès
        </span>
        <div className="container-riad grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div>
            <ChapterHeading
              n={1} compact
              label={t({ fr: "Pourquoi Fès", en: "Why Fès" })}
              title={
                <>
                  {t({ fr: "La plus authentique ", en: "The most authentic " })}
                  <em>{t({ fr: "des villes impériales", en: "of the imperial cities" })}</em>
                </>
              }
              intro={
                <>
                  <p>
                    {t({
                      fr: "Fondée à la fin du VIIIe siècle, Fès est la plus ancienne des villes impériales du Maroc. Sa médina, Fès el-Bali, est inscrite au patrimoine mondial de l'UNESCO depuis 1981.",
                      en: "Founded at the end of the 8th century, Fès is the oldest of Morocco's imperial cities. Its medina, Fès el-Bali, has been a UNESCO World Heritage Site since 1981.",
                    })}
                  </p>
                  <p className="mt-4">
                    {t({
                      fr: "Ici, les ânes portent encore les marchandises, les artisans travaillent dans leurs échoppes comme il y a des siècles, et chaque porte peut cacher un palais. La ville se découvre à pied, lentement, et se raconte mieux avec ceux qui y vivent.",
                      en: "Here, donkeys still carry the goods, craftsmen work in their stalls as they did centuries ago, and every door may hide a palace. The city is best discovered on foot, slowly, and is best told by those who live in it.",
                    })}
                  </p>
                </>
              }
            />
            <Stagger className="mt-10 grid grid-cols-3 gap-3">
              {[
                { v: "1981", l: t({ fr: "Patrimoine UNESCO", en: "UNESCO heritage" }) },
                { v: t({ fr: "9 000", en: "9,000" }), l: t({ fr: "ruelles", en: "lanes" }) },
                { v: "0", l: t({ fr: "voiture dans la médina", en: "cars in the medina" }) },
              ].map((f) => (
                <StaggerItem
                  key={f.l}
                  className="border-t-2 border-brass bg-ivory-soft px-4 py-5 shadow-[0_20px_40px_-32px_oklch(0.235_0.055_264/0.6)]"
                >
                  <p className="font-display text-3xl text-fes md:text-4xl">{f.v}</p>
                  <p className="mt-1 text-[0.7rem] leading-snug text-muted-foreground md:text-xs">
                    {f.l}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="relative mx-auto w-full max-w-lg pb-16 pr-10 sm:pr-16">
            <div className="frame-offset">
              <ArchReveal className="aspect-[3/4]">
                <Img
                  src="fes-alley"
                  alt={t({
                    fr: "Une ruelle ombragée de Fès el-Bali",
                    en: "A shaded lane in Fès el-Bali",
                  })}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                />
              </ArchReveal>
            </div>
            <Reveal
              delay={0.3}
              className="absolute bottom-0 right-0 w-[44%] border-[6px] border-ivory shadow-[0_30px_60px_-30px_oklch(0.235_0.055_264/0.6)]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <Img
                  src="fes-seffarine"
                  alt={t({ fr: "La place Seffarine", en: "Seffarine Square" })}
                  sizes="14rem"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pattern-stars-dark border-y border-brass/20 bg-ivory-soft py-24 md:py-28">
        <div className="container-riad">
          <ChapterHeading
            n={2}
            label={t({ fr: "À pied depuis le riad", en: "On foot from the riad" })}
            title={
              <>
                {t({ fr: "La médina ", en: "The medina " })}
                <em>{t({ fr: "autour de nous", en: "around us" })}</em>
              </>
            }
            className="mb-14"
          />
          <Reveal>
            <FesMap />
          </Reveal>
        </div>
      </section>

      {/* Landmarks */}
      <section className="bg-dawn py-24 md:py-36">
        <div className="container-riad">
          <ChapterHeading
            n={3}
            label={t({ fr: "Les incontournables", en: "Must-sees" })}
            title={
              <>
                {t({ fr: "Monuments ", en: "Monuments " })}
                <em>{t({ fr: "et quartiers", en: "and quarters" })}</em>
              </>
            }
          />
          <Stagger className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {withImages.map((l, i) => (
              <StaggerItem
                as="article"
                key={l.id}
                className={cn("group", i % 3 === 1 && "lg:translate-y-14")}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand arch-top">
                  <Img
                    src={l.image!}
                    alt={t(l.name)}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="transition-transform duration-[1.4s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,oklch(0.235_0.055_264/0.7)_100%)]" />
                  <span className="glass-dark absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ivory">
                    <Footprints className="h-3.5 w-3.5 text-brass-light" aria-hidden />
                    {l.minutes} {t(ui.common.walk)}
                  </span>
                  <span
                    aria-hidden
                    className="absolute right-4 top-[22%] font-display text-5xl text-stroke-ivory"
                  >
                    {toRoman(i + 1)}
                  </span>
                </div>
                <h3 className="mt-6 text-3xl text-fes">{t(l.name)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(l.description)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Practical tips */}
      <section className="on-dark bg-night grain relative isolate overflow-hidden py-24 text-ivory md:py-36">
        <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
        <div className="container-riad">
          <ChapterHeading
            tone="light"
            n={4}
            label={t({ fr: "Conseils pratiques", en: "Practical tips" })}
            title={
              <>
                {t({ fr: "Bien préparer ", en: "Preparing " })}
                <em>{t({ fr: "son séjour", en: "your stay" })}</em>
              </>
            }
          />
          <Stagger className="mt-16 grid gap-5 md:grid-cols-3">
            {tips.map((tip, i) => (
              <StaggerItem
                key={tip.title.fr}
                className="group relative border border-ivory/15 bg-fes/50 p-8 transition-colors duration-500 hover:border-brass/60 md:p-10"
              >
                <span
                  aria-hidden
                  className="absolute right-6 top-4 font-display text-6xl text-stroke-ivory"
                >
                  {toRoman(i + 1)}
                </span>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-brass/50 transition-colors group-hover:bg-brass">
                  <tip.icon
                    className="h-6 w-6 text-brass-light transition-colors group-hover:text-fes-deep"
                    strokeWidth={1.3}
                    aria-hidden
                  />
                </span>
                <h3 className="mt-8 text-3xl text-ivory">{t(tip.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80 md:text-base">
                  {t(tip.text)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="container-riad grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <ChapterHeading
              n={5} compact
              label={t({ fr: "Questions fréquentes", en: "FAQ" })}
              title={
                <>
                  {t({ fr: "Tout ce que l'on ", en: "Everything " })}
                  <em>{t({ fr: "nous demande", en: "you ask us" })}</em>
                </>
              }
              intro={t({
                fr: "Une autre question ? Écrivez-nous, nous répondons personnellement.",
                en: "Another question? Write to us, we reply personally.",
              })}
            />
            <Reveal className="mt-8">
              <Link to="/reserver" hash="contact" className="btn-fes">
                {t(ui.nav.contact)}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <Accordion type="single" collapsible className="border-t border-brass/30">
              {faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-b border-brass/30">
                  <AccordionTrigger className="gap-5 py-6 text-left font-display text-xl font-medium text-fes hover:no-underline md:text-2xl [&>svg]:text-brass-ink [&[data-state=open]]:text-brass-ink">
                    <span className="flex items-baseline gap-5">
                      <span className="w-8 shrink-0 font-sans text-xs font-bold tracking-[0.18em] text-brass-ink">
                        {toRoman(i + 1)}
                      </span>
                      {t(item.q)}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-[3.25rem] pr-8 text-base leading-relaxed text-muted-foreground">
                    {t(item.a)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
