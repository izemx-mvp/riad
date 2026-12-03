import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  BookOpen,
  Car,
  Flame,
  Flower2,
  Sunset,
  UtensilsCrossed,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { ZelligeStar } from "@/components/brand";
import { Img } from "@/components/Img";
import {ChapterHeading,
  Marginalia,
  OpenBook,
  OrnamentBand,
  Panels } from "@/components/book";
import { toRoman } from "@/lib/roman";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { FinalCta, Marquee, PageHero } from "@/components/sections";
import { siteName } from "@/config/site";
import { crafts, facilities, values, type FacilityKey } from "@/data/content";
import { timeline } from "@/data/fes";
import { useI18n } from "@/i18n/i18n";
import { seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/le-riad")({
  head: () => ({
    meta: seo({
      title: "Le Riad — Une maison restaurée au cœur de Fès el-Bali",
      description: `L'histoire du ${siteName} et de la médina de Fès : de la Quaraouiyine fondée en 859 à la restauration de la maison par les artisans fassis. Zellige, cèdre, tadelakt, gebs.`,
    }),
  }),
  component: RiadPage,
});

const facilityIcons: Record<FacilityKey, LucideIcon> = {
  pool: Waves,
  spa: Flower2,
  hammam: Flame,
  restaurant: UtensilsCrossed,
  rooftop: Sunset,
  library: BookOpen,
  comfort: Wifi,
  transfer: Car,
};

function RiadPage() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        image="riad-hero"
        alt={t({
          fr: "Le patio du riad et sa piscine de zellige, vus depuis la galerie en cèdre sculpté",
          en: "The riad's patio and zellige pool, seen from the carved cedar gallery",
        })}
        eyebrow={t({ fr: "Le Riad · la maison racontée", en: "The Riad · the house, told" })}
        title={
          <>
            {t({ fr: "La maison du savoir ", en: "The house of knowledge " })}
            <em>{t({ fr: "et de l'hospitalité", en: "and hospitality" })}</em>
          </>
        }
        intro={t({
          fr: "Une demeure fassie restaurée, à quelques ruelles des portes de la Quaraouiyine.",
          en: "A restored Fassi house, a few lanes from the gates of Al Quaraouiyine.",
        })}
        meta={[
          { label: t({ fr: "Quartier", en: "Quarter" }), value: "Fès el-Bali" },
          { label: t({ fr: "Chambres & suites", en: "Rooms & suites" }), value: "7" },
          { label: "Quaraouiyine", value: t({ fr: "3 min à pied", en: "3 min walk" }) },
          { label: t({ fr: "Ouverture", en: "Opening" }), value: "2027" },
        ]}
      />

      {/* I. The story — an open book */}
      <section className="paper py-24 md:py-36">
        <div className="container-riad">
          <ChapterHeading
            n={1}
            label={t({ fr: "Notre histoire", en: "Our story" })}
            title={
              <>
                {t({ fr: "Une maison, une médina, ", en: "One house, one medina, " })}
                <em>{t({ fr: "douze siècles de savoir", en: "twelve centuries of learning" })}</em>
              </>
            }
            note={t({
              fr: "La plus vaste médina piétonne du monde.",
              en: "The largest car-free medina in the world.",
            })}
          />
          <OpenBook
            className="mt-16"
            folio={[1, 2]}
            left={
              <div className="text-[1.04rem] leading-relaxed text-fes/85">
                <p className="dropcap">
                  {t({
                    fr: "Fès el-Bali est la plus vaste médina piétonne du monde et l'une des plus anciennes villes savantes de l'islam. Au IXe siècle, la Quaraouiyine y devient un lieu d'enseignement ; des siècles durant, étudiants, juristes, astronomes et poètes y affluent de tout le monde méditerranéen.",
                    en: "Fès el-Bali is the largest car-free medina in the world and one of the oldest centres of learning in the Islamic world. In the 9th century, Al Quaraouiyine became a place of teaching; for centuries, students, jurists, astronomers and poets flocked here from all over the Mediterranean.",
                  })}
                </p>
                <p className="mt-5">
                  {t({
                    fr: `C'est dans ce quartier, entre la mosquée-université, la place des dinandiers et les médersas mérinides, que se trouve notre maison. Restaurée avec patience, elle ouvre ses portes en 2027 sous le nom de ${siteName} : un lieu pour dormir, lire et découvrir la ville au rythme de ses habitants.`,
                    en: `It is in this quarter, between the mosque-university, the coppersmiths' square and the Merinid madrasas, that our house stands. Patiently restored, it opens in 2027 as ${siteName}: a place to sleep, read and discover the city at the pace of its people.`,
                  })}
                </p>
                <Marginalia
                  className="mt-10 grid-cols-3"
                  items={[
                    { label: "Quaraouiyine", value: "859" },
                    { label: "UNESCO", value: "1981" },
                    { label: t({ fr: "Ouverture", en: "Opening" }), value: "2027" },
                  ]}
                />
              </div>
            }
            right={
              <figure>
                <ArchReveal className="mx-auto aspect-[4/5] max-w-sm">
                  <Img
                    src="riad-quaraouiyine"
                    alt={t({
                      fr: "La mosquée-université Al Quaraouiyine à Fès",
                      en: "Al Quaraouiyine mosque and university in Fès",
                    })}
                    sizes="(min-width: 768px) 24rem, 90vw"
                  />
                </ArchReveal>
                <figcaption className="mt-5 text-center font-display text-sm italic text-brass-ink">
                  {t({
                    fr: "Planche I — la Quaraouiyine, à trois minutes de la maison",
                    en: "Plate I — Al Quaraouiyine, three minutes from the house",
                  })}
                </figcaption>
              </figure>
            }
          />
        </div>
      </section>

      {/* II. Chronicle — a central spine */}
      <section className="on-dark relative isolate overflow-hidden bg-night py-24 text-ivory md:py-36">
        <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
        <OrnamentBand tone="light" className="absolute inset-x-0 top-0" />
        <div className="container-riad">
          <ChapterHeading
            tone="light"
            n={2}
            label={t({ fr: "Chronique", en: "Chronicle" })}
            title={
              <>
                {t({ fr: "De la Quaraouiyine ", en: "From Al Quaraouiyine " })}
                <em>{t({ fr: "à notre porte", en: "to our door" })}</em>
              </>
            }
          />
          <ol className="relative mx-auto mt-20 max-w-5xl">
            <span
              aria-hidden
              className="absolute bottom-0 left-4 top-0 w-px bg-brass/40 md:left-1/2"
            />
            {timeline.map((item, i) => {
              const right = i % 2 === 1;
              return (
                <li key={item.year.fr} className="relative pb-16 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
                  <ZelligeStar
                    className="absolute left-[0.4rem] top-3 h-5 w-5 bg-fes-deep text-brass-light md:left-1/2 md:-translate-x-1/2"
                    inner={false}
                  />
                  <Reveal className={cn(right ? "md:col-start-2" : "md:text-right")}>
                    <p className="font-display text-5xl italic text-brass-light md:text-6xl">
                      {t(item.year)}
                    </p>
                    <h3 className="mt-3 text-3xl text-ivory">{t(item.title)}</h3>
                    <p
                      className={cn(
                        "mt-3 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base",
                        !right && "md:ml-auto",
                      )}
                    >
                      {t(item.text)}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* III. Crafts — expanding panels */}
      <section className="bg-dawn py-24 md:py-36">
        <div className="container-riad">
          <ChapterHeading
            n={3}
            label={t({ fr: "Savoir-faire", en: "Craftsmanship" })}
            title={
              <>
                {t({ fr: "Quatre métiers, ", en: "Four crafts, " })}
                <em>{t({ fr: "une maison", en: "one house" })}</em>
              </>
            }
            note={t({
              fr: "Transmis de maître à apprenti depuis des siècles.",
              en: "Passed from master to apprentice for centuries.",
            })}
          />
          <Panels
            className="mt-16"
            items={crafts.map((craft) => ({
              id: `craft-${craft.id}`,
              kicker: t({ fr: "Métier d'art", en: "Fine craft" }),
              title: t(craft.title),
              text: t(craft.text),
              image: craft.image,
            }))}
          />
        </div>
      </section>

      <Marquee
        tone="brass"
        items={crafts
          .map((c) => t(c.title))
          .concat([t({ fr: "Chaux", en: "Lime" }), t({ fr: "Terre cuite", en: "Terracotta" })])}
      />

      {/* IV. Restoration */}
      <section className="relative overflow-hidden bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[28rem] lg:min-h-[48rem]">
            <Img
              src="riad-restoration"
              alt={t({
                fr: "Détail de la restauration de la maison",
                en: "Detail of the house's restoration",
              })}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0"
            />
            <p className="glass-dark absolute bottom-6 left-6 rounded-full px-4 py-2 font-display text-sm italic text-ivory">
              {t({ fr: "Planche II — le chantier", en: "Plate II — the restoration" })}
            </p>
          </div>
          <div className="flex items-center px-5 py-20 md:px-16 lg:py-28">
            <div className="max-w-xl">
              <ChapterHeading
                n={4}
                align="center"
                className="!mx-0 !text-left [&_p]:!justify-start"
                label={t({ fr: "La restauration", en: "The restoration" })}
                title={
                  <>
                    {t({ fr: "Réparer ", en: "Repair " })}
                    <em>{t({ fr: "plutôt que remplacer", en: "rather than replace" })}</em>
                  </>
                }
              />
              <Reveal className="mt-8 space-y-4 leading-relaxed text-fes/85">
                <p className="dropcap">
                  {t({
                    fr: "Chaque élément d'origine a été conservé quand c'était possible : les colonnes, les portes cloutées, les plafonds de cèdre, les fragments de zellige retrouvés sous les enduits.",
                    en: "Every original element was kept wherever possible: the columns, the studded doors, the cedar ceilings, the fragments of zellige found beneath the plaster.",
                  })}
                </p>
                <p>
                  {t({
                    fr: "Les maâlems de la médina ont travaillé avec la chaux, le bois et la terre cuite, comme leurs aînés. Le confort d'aujourd'hui — climatisation, douches à l'italienne, Wi-Fi — s'est glissé discrètement derrière les murs.",
                    en: "The medina's master craftsmen worked with lime, wood and terracotta, as their elders did. Today's comforts — air conditioning, rain showers, Wi-Fi — have been slipped discreetly behind the walls.",
                  })}
                </p>
              </Reveal>
              <Reveal className="mt-10 grid grid-cols-2 gap-px border border-brass/40 bg-brass/40 text-sm">
                {[
                  {
                    k: t({ fr: "Conservé", en: "Kept" }),
                    v: t({ fr: "Colonnes, portes, plafonds", en: "Columns, doors, ceilings" }),
                  },
                  {
                    k: t({ fr: "Ajouté", en: "Added" }),
                    v: t({ fr: "Climatisation, Wi-Fi", en: "Air con, Wi-Fi" }),
                  },
                ].map((x) => (
                  <div key={x.k} className="bg-sand p-5">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brass-ink">
                      {x.k}
                    </p>
                    <p className="mt-1 font-display text-xl text-fes">{x.v}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* V. Values — three maxims */}
      <section className="paper py-24 md:py-36">
        <div className="container-riad">
          <ChapterHeading
            n={5}
            align="center"
            label={t({ fr: "Nos valeurs", en: "Our values" })}
            title={
              <>
                {t({ fr: "Ce qui ", en: "What " })}
                <em>{t({ fr: "nous guide", en: "guides us" })}</em>
              </>
            }
          />
          <Stagger className="mt-16 grid border-y border-brass/40 md:grid-cols-3 md:divide-x md:divide-brass/40">
            {values.map((v, i) => (
              <StaggerItem key={v.title.fr} className="group px-2 py-12 text-center md:px-10">
                <p className="font-display text-6xl italic text-brass-ink transition-transform duration-500 group-hover:-translate-y-1">
                  {toRoman(i + 1)}
                </p>
                <ZelligeStar className="mx-auto mt-6 h-5 w-5 text-brass" inner={false} />
                <h3 className="mt-6 text-3xl text-fes md:text-4xl">{t(v.title)}</h3>
                <p className="mx-auto mt-4 max-w-xs font-display text-xl italic leading-snug text-fes/70">
                  {t(v.text)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* VI. Facilities — the inventory */}
      <section className="bg-dawn border-t border-brass/20 py-24 md:py-36">
        <div className="container-riad">
          <ChapterHeading
            n={6}
            label={t({ fr: "Inventaire", en: "Inventory" })}
            title={
              <>
                {t({ fr: "Tout ce qu'il faut, ", en: "Everything you need, " })}
                <em>{t({ fr: "rien de trop", en: "nothing more" })}</em>
              </>
            }
            note={
              <Link
                to="/chambres"
                className="inline-flex items-center gap-2 not-italic text-fes hover:text-brass-ink"
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                  {t({ fr: "Découvrir les chambres", en: "Discover the rooms" })}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <Stagger as="ul" className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {facilities.map((f, i) => {
              const Icon = facilityIcons[f.key];
              return (
                <StaggerItem
                  as="li"
                  key={f.key}
                  className="group relative border border-brass/30 bg-ivory p-5 transition-all duration-500 hover:-translate-y-1 hover:border-fes hover:bg-fes md:p-7"
                >
                  <span className="absolute right-5 top-4 font-display text-sm italic text-brass-ink group-hover:text-brass-light">
                    {toRoman(i + 1)}
                  </span>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sand text-brass-ink transition-colors group-hover:bg-brass group-hover:text-fes-deep">
                    <Icon className="h-6 w-6" strokeWidth={1.3} aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-fes transition-colors group-hover:text-ivory">
                    {t(f.title)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground transition-colors group-hover:text-ivory/75">
                    {t(f.text)}
                  </p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
