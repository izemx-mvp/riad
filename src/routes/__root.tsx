import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Emblem, LogoStacked, StarDivider } from "@/components/brand";
import { FloatingActions } from "@/components/chatbot/FloatingActions";
import { PageLoader } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteName } from "@/config/site";
import { I18nProvider, useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";

function NotFoundComponent() {
  const { t } = useI18n();
  return (
    <section className="on-dark pattern-stars-light relative flex min-h-[88svh] items-center justify-center bg-fes px-5 pb-16 pt-[calc(var(--header-h)+3rem)] text-ivory">
      <div className="max-w-xl text-center">
        <LogoStacked tone="light" className="mx-auto h-32 md:h-36" />
        <p className="eyebrow eyebrow-light mt-8">{t({ fr: "Erreur 404", en: "Error 404" })}</p>
        <h1 className="mt-4 text-5xl text-ivory md:text-6xl">
          {t({ fr: "Cette ruelle ne mène nulle part", en: "This lane leads nowhere" })}
        </h1>
        <StarDivider tone="light" className="my-8" />
        <p className="text-ivory/80">
          {t({
            fr: "Même les Fassis se perdent parfois dans la médina. La page que vous cherchez n'existe pas ou a été déplacée.",
            en: "Even locals sometimes get lost in the medina. The page you are looking for does not exist or has moved.",
          })}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-brass">
            {t(ui.common.backHome)}
          </Link>
          <Link to="/chambres" className="btn-outline text-ivory">
            {t(ui.nav.rooms)}
          </Link>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t } = useI18n();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="on-dark pattern-stars-light flex min-h-[80svh] items-center justify-center bg-fes px-5 pt-[var(--header-h)] text-ivory">
      <div className="max-w-md text-center">
        <Emblem tone="light" className="mx-auto h-16 w-auto" />
        <h1 className="mt-6 text-4xl text-ivory">
          {t({ fr: "Cette page n'a pas pu s'afficher", en: "This page didn't load" })}
        </h1>
        <p className="mt-3 text-sm text-ivory/80">
          {t({
            fr: "Un incident est survenu de notre côté. Vous pouvez réessayer ou revenir à l'accueil.",
            en: "Something went wrong on our end. You can try again or head back home.",
          })}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-brass cursor-pointer"
          >
            {t({ fr: "Réessayer", en: "Try again" })}
          </button>
          <a href="/" className="btn-outline text-ivory">
            {t(ui.common.backHome)}
          </a>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route sets its own title, description and og:image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: siteName },
      { name: "author", content: siteName },
      { name: "theme-color", content: "#1B2A4A" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        <I18nProvider>
          <MotionConfig reducedMotion="user">
            <PageLoader />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <FloatingActions />
          </MotionConfig>
        </I18nProvider>
        <Scripts />
      </body>
    </html>
  );
}

function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useReducedMotion();
  // No fade on the very first (server-rendered) paint, only on client navigations.
  const firstPaint = useRef(true);
  useEffect(() => {
    firstPaint.current = false;
  }, []);
  return (
    <motion.div
      key={pathname}
      initial={reduce || firstPaint.current ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <PageTransition>
        <Outlet />
      </PageTransition>
    </QueryClientProvider>
  );
}
