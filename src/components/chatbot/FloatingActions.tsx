/**
 * Bottom-right floating stack: WhatsApp above, concierge launcher below (12px gap).
 * The chat panel itself is code-split and only loaded after the first interaction
 * or ~3s of idle time, so it never weighs on the first page load.
 * On mobile the stack lifts itself above any visible booking bar ([data-fab-avoid]).
 */
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import { emblemLight } from "@/components/brand";
import { WhatsAppButton } from "@/components/layout/Chrome";
import { chatUi } from "@/data/chatbot";
import { useI18n } from "@/i18n/i18n";
import { cn } from "@/lib/utils";

const ChatPanel = lazy(() => import("./ChatPanel"));

const STACK_BOTTOM = 20; // matches bottom-5
const STACK_HEIGHT = 56 + 12 + 56;

/** Pixels to lift the stack so it never covers a booking bar on small screens. */
function useAvoidBookingBars(): number {
  const [lift, setLift] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (window.innerWidth >= 768) {
        setLift(0);
        return;
      }
      const zoneTop = vh - STACK_BOTTOM - STACK_HEIGHT - 12;
      let need = 0;
      document.querySelectorAll<HTMLElement>("[data-fab-avoid]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height === 0 || r.bottom <= zoneTop || r.top >= vh) return;
        if (
          typeof el.checkVisibility === "function" &&
          !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        ) {
          return;
        }
        need = Math.max(need, vh - r.top + 12 - STACK_BOTTOM);
      });
      setLift(Math.min(Math.max(0, need), vh * 0.6));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const interval = window.setInterval(schedule, 1000); // catches route changes and animations
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearInterval(interval);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return lift;
}

export function FloatingActions() {
  const { t } = useI18n();
  const [load, setLoad] = useState(false);
  const [open, setOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const lift = useAvoidBookingBars();

  // Load the panel code after the first interaction, or after ~3s of idle time.
  useEffect(() => {
    if (load) return;
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    let idle = 0;
    const go = () => setLoad(true);
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 2000 });
      else go();
    }, 3000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, go));
      window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [load]);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  return (
    <>
      <div
        className={cn(
          "fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 transition-transform duration-300 md:bottom-7 md:right-7",
          open && "max-md:pointer-events-none max-md:opacity-0",
        )}
        style={lift ? { transform: `translateY(-${lift}px)` } : undefined}
      >
        <div
          className={cn(
            "transition-opacity duration-300",
            open && "pointer-events-none opacity-0",
          )}
          aria-hidden={open || undefined}
        >
          <WhatsAppButton floating={false} />
        </div>
        <button
          ref={launcherRef}
          type="button"
          onClick={() => {
            setLoad(true);
            setOpen((o) => !o);
          }}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="riad-concierge"
          aria-label={t(open ? chatUi.close : chatUi.open)}
          title={t(open ? chatUi.close : chatUi.open)}
          className="chat-pulse-once group relative inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-fes shadow-[0_12px_30px_-10px_oklch(0.235_0.055_264/0.6)] ring-2 ring-brass ring-offset-2 ring-offset-transparent transition-transform duration-300 hover:-translate-y-0.5"
        >
          {open ? (
            <X className="h-5 w-5 text-brass-light" aria-hidden />
          ) : (
            <img
              src={emblemLight}
              alt=""
              width={537}
              height={600}
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-110"
            />
          )}
        </button>
      </div>

      {load && (
        <Suspense fallback={null}>
          <ChatPanel open={open} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
