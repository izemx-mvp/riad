import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import { useMemo, useState } from "react";

import { toRoman } from "@/components/book";
import { Img } from "@/components/Img";
import { Lightbox } from "@/components/Lightbox";
import { FinalCta, PageHero } from "@/components/sections";
import { siteName } from "@/config/site";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/content";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: seo({
      title: "Galerie — Le riad, les chambres et Fès en images",
      description: `Patio et piscine, chambres, rooftop, spa et hammam, restaurant et médina de Fès : la galerie photo du ${siteName}, maison d'hôtes à Fès el-Bali.`,
    }),
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      gallery
        .filter((g) => filter === "all" || g.category === filter)
        .map((g) => ({
          key: g.key,
          alt: t(g.alt),
          category: t(galleryCategories.find((c) => c.key === g.category)?.label ?? { fr: "", en: "" }),
        })),
    [filter, t],
  );

  const chips: { key: GalleryCategory | "all"; label: string }[] = [
    { key: "all", label: t({ fr: "Tout", en: "All" }) },
    ...galleryCategories.map((c) => ({ key: c.key, label: t(c.label) })),
  ];

  return (
    <>
      <PageHero
        image="home-rooftop-sunset"
        alt={t({
          fr: "Le rooftop au coucher du soleil sur la médina",
          en: "The rooftop at sunset over the medina",
        })}
        eyebrow={t(ui.nav.gallery)}
        title={
          <>
            {t({ fr: "La maison ", en: "The house " })}
            <em>{t({ fr: "en images", en: "in pictures" })}</em>
          </>
        }
        intro={t({
          fr: "Le patio et sa piscine, les chambres, le spa et le hammam, la table, et Fès tout autour.",
          en: "The patio and its pool, the rooms, the spa and hammam, the table, and Fès all around.",
        })}
        size="sm"
        meta={[
          { label: t({ fr: "Photos", en: "Photos" }), value: gallery.length },
          { label: t({ fr: "Univers", en: "Themes" }), value: galleryCategories.length },
        ]}
      />

      <section className="bg-dawn pb-20 md:pb-28">
        <div className="sticky top-[var(--header-h)] z-30 border-b border-brass/25 bg-ivory/90 backdrop-blur">
          <div className="container-riad flex items-center justify-between gap-6 py-3">
          <div
            role="group"
            aria-label={t({ fr: "Filtrer par catégorie", en: "Filter by category" })}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
          >
            {chips.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={filter === c.key}
                onClick={() => setFilter(c.key)}
                className={cn(
                  "pill shrink-0 cursor-pointer",
                  filter !== c.key && "text-fes hover:border-fes",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
          <p
            className="hidden shrink-0 items-baseline gap-2 text-sm text-muted-foreground md:flex"
            aria-live="polite"
          >
            <span className="font-display text-3xl leading-none text-fes">{items.length}</span>
            {t({ fr: "photos", en: "photos" })}
          </p>
          </div>
        </div>
        <div className="container-riad">
          <ul className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <motion.li
                  key={item.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mb-3 break-inside-avoid md:mb-4"
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${t({ fr: "Agrandir", en: "Enlarge" })} : ${item.alt}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden bg-sand"
                  >
                    <Img
                      src={item.key}
                      alt={item.alt}
                      sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 48vw"
                      className="h-auto transition-transform duration-[1.1s] group-hover:scale-105"
                    />
                    <span
                      className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,oklch(0.235_0.055_264/0.85)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden
                    />
                    <span
                      aria-hidden
                      className="absolute inset-x-3 bottom-3 flex translate-y-2 items-end justify-between gap-3 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      <span>
                        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-brass-light">
                          {t({ fr: "Planche", en: "Plate" })} {toRoman(i + 1)} · {item.category}
                        </span>
                        <span className="line-clamp-2 font-display text-lg leading-tight text-ivory">
                          {item.alt}
                        </span>
                      </span>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory/90 text-fes">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      <Lightbox
        items={items}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setIndex(null)}
      />
      <FinalCta />
    </>
  );
}
