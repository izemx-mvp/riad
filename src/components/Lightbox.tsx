import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect } from "react";

import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { img, imgSize, type ImageKey } from "@/lib/images";

export type LightboxItem = { key: ImageKey; alt: string };

/** Accessible lightbox: focus trap, Escape to close, ← / → to navigate. */
export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const open = index !== null;
  const current = index !== null ? items[index] : undefined;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null || items.length === 0) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-fes-deep/95 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-[91] flex flex-col items-center justify-center p-4 focus:outline-none md:p-12"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">{current?.alt ?? ""}</Dialog.Title>
          <div className="relative flex h-full w-full items-center justify-center">
            <AnimatePresence mode="wait">
              {current && (
                <motion.img
                  key={current.key}
                  src={img(current.key)}
                  alt={current.alt}
                  {...imgSize(current.key)}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[78vh] w-auto max-w-full object-contain shadow-2xl md:max-h-[82vh]"
                />
              )}
            </AnimatePresence>
          </div>
          <div className="mt-4 flex w-full max-w-3xl items-center justify-between gap-4 text-ivory">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t(ui.common.previous)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/25 hover:border-brass-light hover:text-brass-light"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <p className="line-clamp-2 text-center text-sm text-ivory/80" aria-live="polite">
              <span className="mr-2 text-brass-light tabular-nums">
                {(index ?? 0) + 1} / {items.length}
              </span>
              {current?.alt}
            </p>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t(ui.common.next)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/25 hover:border-brass-light hover:text-brass-light"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <Dialog.Close
            aria-label={t(ui.common.close)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ivory hover:text-brass-light"
          >
            <X className="h-6 w-6" aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
