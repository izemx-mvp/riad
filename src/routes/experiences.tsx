import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";

import { ZelligeStar } from "@/components/brand";
import { Img } from "@/components/Img";
import { ChapterHeading, OrnamentBand, Panels, toRoman } from "@/components/book";
import { FinalCta, PageHero } from "@/components/sections";
import { siteName } from "@/config/site";
import { experienceGroups, experiences } from "@/data/experiences";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: seo({
      title: "Spa & Expériences — Spa, hammam, restaurant et découvertes",
      description: `Spa et soins bien-être, hammam traditionnel, restaurant de cuisine marocaine et fassie, visite guidée de la médina, atelier cuisine, transferts aéroport Fès-Saïss et excursions à Meknès, Volubilis, Ifrane et Chefchaouen depuis le ${siteName}.`,
    }),
  }),
  component: ExperiencesPage,
});

function ExperiencesPage() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        image="home-exp-medina"
        alt={t({ fr: "Une ruelle de la médina de Fès", en: "A lane in the Fès medina" })}
        eyebrow={t(ui.nav.experiences)}
        title={
          <>
            {t({ fr: "Bien-être, table ", en: "Wellbeing, table " })}
            <em>{t({ fr: "& découvertes", en: "& discoveries" })}</em>
          </>
        }
        intro={t({
          fr: "Un spa, un hammam traditionnel, un restaurant de cuisine fassie et la médina à découvrir avec ceux qui y vivent.",
          en: "A spa, a traditional hammam, a Fassi restaurant and the medina to discover with those who live in it.",
        })}
        meta={experienceGroups.map((g, gi) => ({
          label: `${t({ fr: "Chapitre", en: "Chapter" })} ${toRoman(gi + 1)}`,
          value: t(g.title),
        }))}
      />

      <nav
        aria-label={t(ui.nav.experiences)}
        className="sticky top-[var(--header-h)] z-30 border-b border-brass/25 bg-ivory/90 backdrop-blur"
      >
        <ul className="container-riad no-scrollbar flex gap-2 overflow-x-auto py-3">
          {experienceGroups.map((g, gi) => (
            <li key={g.key} className="shrink-0">
              <a
                href={`#${g.key}`}
                className="pill text-fes hover:border-fes hover:bg-fes hover:text-ivory"
              >
                <span className="font-display text-sm italic tracking-normal text-brass-ink">
                  {toRoman(gi + 1)}
                </span>
                {t(g.title)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {experienceGroups.map((group, gi) => {
        const items = experiences.filter((e) => e.group === group.key);
        const dark = gi === 1;
        return (
          <section
            key={group.key}
            id={group.key}
            aria-labelledby={`${group.key}-title`}
            className={cn(
              "relative isolate scroll-mt-[calc(var(--header-h)+3.5rem)] overflow-hidden py-24 md:py-32",
              dark ? "on-dark bg-night text-ivory" : gi === 2 ? "bg-dawn" : "paper",
            )}
          >
            {dark && (
              <>
                <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
                <OrnamentBand tone="light" className="absolute inset-x-0 top-0" />
              </>
            )}
            <div className="container-riad">
              <div id={`${group.key}-title`}>
                <ChapterHeading
                  n={gi + 1}
                  tone={dark ? "light" : "dark"}
                  label={t(
                    [
                      { fr: "Le corps", en: "The body" },
                      { fr: "La table", en: "The table" },
                      { fr: "La ville", en: "The city" },
                    ][gi] ?? group.title,
                  )}
                  title={t(group.title)}
                  intro={t(group.intro)}
                  note={`${items.length} ${t(
                    items.length > 1
                      ? { fr: "expériences", en: "experiences" }
                      : { fr: "expérience", en: "experience" },
                  )}`}
                />
              </div>
              <Panels
                className="mt-14"
                height={items.length > 2 ? "lg:h-[42rem]" : "lg:h-[36rem]"}
                items={items.map((exp) => ({
                  id: exp.id,
                  kicker: t(exp.kicker),
                  title: t(exp.title),
                  text: t(exp.description),
                  image: exp.image,
                  crop: exp.crop,
                  meta: `${t(exp.duration)} · ${
                    exp.included
                      ? t(ui.common.included)
                      : exp.group === "table"
                        ? t({ fr: "Sur réservation", en: "By reservation" })
                        : t(ui.common.onRequest)
                  }`,
                  cta: exp.included
                    ? undefined
                    : {
                        label: t(ui.common.request),
                        href: "/reserver",
                        search: exp.extra
                          ? ({ extra: exp.extra } as Record<string, string>)
                          : {
                              message: `${t({ fr: "Intéressé(e) par", en: "Interested in" })} : ${t(exp.title)}`,
                            },
                      },
                }))}
              />
              {items.some((e) => e.highlights) && (
                <ul className="mt-10 flex flex-wrap gap-2">
                  {items.flatMap((e) => e.highlights ?? []).map((h) => (
                    <li
                      key={h.fr}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs",
                        dark ? "border-ivory/20 text-ivory/85" : "border-brass/40 text-fes",
                      )}
                    >
                      {t(h)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}

      <FinalCta
        title={{ fr: "Composez votre séjour", en: "Shape your stay" }}
        text={{
          fr: `Dites-nous ce qui vous fait envie : l'équipe du ${siteName} organise tout avant votre arrivée.`,
          en: `Tell us what you would love to do: the ${siteName} team arranges everything before you arrive.`,
        }}
      />
    </>
  );
}
