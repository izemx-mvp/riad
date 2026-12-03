import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

/** Lightweight Embla slider with brass arrow controls. */
export function Slider({
  children,
  label,
  className,
  slideClassName,
  controlsTone = "dark",
}: {
  children: ReactNode[];
  label: string;
  className?: string;
  slideClassName?: string;
  controlsTone?: "dark" | "light";
}) {
  const { t } = useI18n();
  const [ref, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", loop: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    if (!api) return;
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, [api]);

  useEffect(() => {
    if (!api) return;
    update();
    api.on("select", update);
    api.on("reInit", update);
    api.on("scroll", update);
    return () => {
      api.off("scroll", update);
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, update]);

  const btn = cn(
    "inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-default disabled:opacity-35",
    controlsTone === "light"
      ? "border-ivory/30 text-ivory hover:enabled:border-brass-light hover:enabled:text-brass-light"
      : "border-brass/50 text-fes hover:enabled:bg-fes hover:enabled:text-ivory",
  );

  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="overflow-hidden" ref={ref}>
        <div className="-ml-6 flex touch-pan-y">
          {children.map((child, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${children.length}`}
              className={cn("min-w-0 shrink-0 grow-0 pl-6", slideClassName)}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex items-center gap-6">
        <div
          aria-hidden
          className={cn(
            "relative h-px flex-1",
            controlsTone === "light" ? "bg-ivory/15" : "bg-brass/25",
          )}
        >
          <span
            className={cn(
              "absolute inset-y-0 left-0 transition-[width] duration-300",
              controlsTone === "light" ? "bg-brass-light" : "bg-fes",
            )}
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-3">
        <button
          type="button"
          className={btn}
          onClick={() => api?.scrollPrev()}
          disabled={!canPrev}
          aria-label={t(ui.common.previous)}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => api?.scrollNext()}
          disabled={!canNext}
          aria-label={t(ui.common.next)}
        >
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
        </div>
      </div>
    </div>
  );
}
