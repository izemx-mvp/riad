import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Emblem, Logo } from "@/components/brand";
import { siteConfig } from "@/config/site";
import { useI18n, type Lang } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

export const navItems = [
  { to: "/le-riad", label: ui.nav.riad },
  { to: "/chambres", label: ui.nav.rooms },
  { to: "/experiences", label: ui.nav.experiences },
  { to: "/galerie", label: ui.nav.gallery },
  { to: "/fes", label: ui.nav.fes },
  { to: "/reserver", hash: "contact", label: ui.nav.contact },
] as const;

export function LangSwitch({ tone }: { tone: "light" | "dark" }) {
  const { lang, setLang, t } = useI18n();
  const opts: Lang[] = ["fr", "en"];
  return (
    <div
      role="group"
      aria-label={t(ui.nav.language)}
      className="flex items-center gap-1 text-xs font-semibold tracking-[0.15em]"
    >
      {opts.map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden className={tone === "light" ? "text-ivory/40" : "text-fes/30"}>
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            lang={code}
            className={cn(
              "min-h-8 min-w-8 cursor-pointer px-1 uppercase transition-colors",
              lang === code
                ? tone === "light"
                  ? "text-brass-light"
                  : "text-brass-ink"
                : tone === "light"
                  ? "text-ivory/75 hover:text-ivory"
                  : "text-fes/65 hover:text-fes",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;
  const tone = solid ? "dark" : "light";

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] bg-brass px-4 py-2 text-sm font-semibold text-fes-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t(ui.nav.skip)}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-[background-color,box-shadow,border-color] duration-500",
          solid
            ? "glass-ivory border-b border-brass/25 shadow-[0_8px_30px_-20px_oklch(0.289_0.062_263.9/0.5)]"
            : "border-b border-transparent",
        )}
      >
        <div className="container-riad flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            to="/"
            aria-label={t(ui.nav.home)}
            className={cn("shrink-0 transition-opacity", open && "invisible opacity-0")}
          >
            <Logo tone={tone} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.to + ("hash" in item ? item.hash : "")}>
                  <Link
                    to={item.to}
                    {...("hash" in item ? { hash: item.hash } : {})}
                    activeOptions={{ exact: item.to === "/reserver", includeHash: false }}
                    activeProps={"hash" in item ? {} : { "aria-current": "page" as const }}
                    className={cn(
                      "link-underline py-1 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                      solid ? "text-fes hover:text-brass-ink" : "text-ivory hover:text-brass-light",
                    )}
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:block">
              <LangSwitch tone={tone} />
            </div>
            <Link to="/reserver" className="btn-brass hidden !min-h-10 !px-5 !py-2 md:inline-flex">
              {t(ui.nav.book)}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t(ui.nav.closeMenu) : t(ui.nav.openMenu)}
              className={cn(
                "relative inline-flex h-11 w-11 cursor-pointer items-center justify-center xl:hidden",
                open ? "text-ivory" : solid ? "text-fes" : "text-ivory",
              )}
            >
              {open ? (
                <X className="h-6 w-6" strokeWidth={1.4} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.4} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={t(ui.nav.menu)}
            className="pattern-stars-light fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-fes text-ivory xl:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-riad flex min-h-full flex-1 flex-col pb-10">
              <div className="flex h-[var(--header-h)] items-center">
                <Emblem tone="light" className="h-12 w-auto" alt="" />
              </div>
              <nav aria-label={t(ui.nav.menu)} className="mt-6 flex-1">
                <ul className="space-y-1">
                  {[{ to: "/", label: { fr: "Accueil", en: "Home" } } as const, ...navItems].map(
                    (item, i) => (
                      <motion.li
                        key={item.to + ("hash" in item ? item.hash : "")}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                      >
                        <Link
                          to={item.to}
                          {...("hash" in item ? { hash: item.hash } : {})}
                          onClick={() => setOpen(false)}
                          className="block py-2 font-display text-[2rem] leading-tight text-ivory transition-colors hover:text-brass-light sm:text-4xl"
                        >
                          {t(item.label)}
                        </Link>
                      </motion.li>
                    ),
                  )}
                </ul>
              </nav>
              <div className="mt-10 space-y-6 border-t border-ivory/15 pt-6">
                <div className="flex items-center justify-between">
                  <LangSwitch tone="light" />
                  <Link to="/reserver" onClick={() => setOpen(false)} className="btn-brass">
                    {t(ui.nav.book)}
                  </Link>
                </div>
                <div className="text-sm text-ivory/80">
                  <a
                    href={`tel:${siteConfig.phoneE164}`}
                    className="block py-1 hover:text-brass-light"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="block py-1 hover:text-brass-light"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
