import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { Check, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { LogoStacked, ZelligeStar } from "@/components/brand";
import { navItems } from "@/components/layout/Header";
import { siteConfig, siteName, whatsappDefaultMessage } from "@/config/site";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { whatsappUrl } from "@/lib/site";

const newsletterSchema = z.object({ email: z.string().trim().email() });
type NewsletterValues = z.infer<typeof newsletterSchema>;

function Newsletter() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  if (done) {
    return (
      <p role="status" className="flex items-start gap-2 text-sm text-ivory/85">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
        {t(ui.footer.subscribed)}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(() => setDone(true))} noValidate className="space-y-2">
      <label htmlFor="newsletter-email" className="sr-only">
        {t(ui.footer.emailPlaceholder)}
      </label>
      <div className="flex border-b border-ivory/30 focus-within:border-brass-light">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={t(ui.footer.emailPlaceholder)}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "newsletter-error" : undefined}
          className="min-h-11 w-full bg-transparent py-2 text-sm text-ivory placeholder:text-ivory/55 focus:outline-none"
          {...register("email")}
        />
        <button
          type="submit"
          className="cursor-pointer px-2 text-xs font-bold uppercase tracking-[0.18em] text-brass-light hover:text-ivory"
        >
          {t(ui.footer.subscribe)}
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-error" className="text-xs text-[oklch(0.82_0.09_40)]">
          {t(ui.footer.invalidEmail)}
        </p>
      )}
    </form>
  );
}

export function Footer() {
  const { t, lang } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-night relative isolate overflow-hidden text-ivory">
      <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
      <div className="container-riad py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
          <div className="space-y-5">
            <Link to="/" aria-label={t(ui.nav.home)} className="inline-block">
              <LogoStacked tone="light" className="h-32 md:h-36" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ivory/80">{t(ui.footer.line)}</p>
            <p className="font-display text-lg italic text-brass-light">« {t(ui.concept)} »</p>
          </div>

          <nav aria-label={t(ui.footer.explore)}>
            <h2 className="eyebrow mb-5 font-sans">{t(ui.footer.explore)}</h2>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.to + ("hash" in item ? item.hash : "")}>
                  <Link
                    to={item.to}
                    {...("hash" in item ? { hash: item.hash } : {})}
                    className="link-underline text-ivory/85 hover:text-ivory"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/reserver" className="link-underline text-brass-light hover:text-ivory">
                  {t(ui.nav.book)}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-5 font-sans">{t(ui.footer.contact)}</h2>
            <ul className="space-y-3 text-sm text-ivory/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
                <span>{siteConfig.address[lang]}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneE164}`} className="flex gap-3 hover:text-ivory">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(t(whatsappDefaultMessage))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 hover:text-ivory"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex gap-3 break-all hover:text-ivory"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
                  {siteConfig.email}
                </a>
              </li>
              <li className="pl-7 text-ivory/65">{t(ui.footer.hours)}</li>
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="eyebrow mb-3 font-sans">{t(ui.footer.newsletter)}</h2>
              <p className="mb-4 text-sm text-ivory/75">{t(ui.footer.newsletterText)}</p>
              <Newsletter />
            </div>
            <div>
              <h2 className="eyebrow mb-3 font-sans">{t(ui.footer.follow)}</h2>
              <div className="flex gap-2">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory/85 transition-colors hover:border-brass-light hover:text-brass-light"
                >
                  <Instagram className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory/85 transition-colors hover:border-brass-light hover:text-brass-light"
                >
                  <Facebook className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={whatsappUrl(t(whatsappDefaultMessage))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory/85 transition-colors hover:border-brass-light hover:text-brass-light"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-center gap-4 border-y border-ivory/15 py-5 text-sm">
          <ZelligeStar className="h-5 w-5 shrink-0 text-brass-light" inner={false} />
          <p className="text-ivory/85">
            {t(ui.footer.sister)}{" "}
            <a
              href={siteConfig.sisterRiad.url}
              target="_blank"
              rel="noopener"
              className="link-underline font-display text-lg text-brass-light hover:text-ivory"
            >
              {siteConfig.sisterRiad.name}
            </a>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-ivory/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteName}. {t(ui.footer.rights)}
          </p>
          <ul className="flex gap-5">
            <li>
              <Link to="/mentions-legales" className="link-underline hover:text-ivory">
                {t(ui.footer.legal)}
              </Link>
            </li>
            <li>
              <Link to="/confidentialite" className="link-underline hover:text-ivory">
                {t(ui.footer.privacy)}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p
        aria-hidden
        className="text-stroke-ivory pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center font-display text-[19vw] leading-none"
      >
        Fès el-Bali
      </p>
    </footer>
  );
}
