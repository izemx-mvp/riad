import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { todayIso } from "@/components/BookingBar";
import { StarDivider, ZelligeStar } from "@/components/brand";
import { Reveal } from "@/components/motion";
import { ChapterHeading } from "@/components/book";
import { PageHero } from "@/components/sections";
import { siteConfig, siteName } from "@/config/site";
import { extras, type ExtraKey } from "@/data/experiences";
import { rooms } from "@/data/rooms";
import { useI18n, type L } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { seo, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ---------- search params (prefill) ---------- */

type ReserveSearch = {
  arrival?: string;
  departure?: string;
  adults?: number;
  children?: number;
  room?: string;
  extra?: ExtraKey;
  /** several extras, comma-separated in the URL (used by the chat concierge) */
  extras?: ExtraKey[];
  message?: string;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const extraKeys = extras.map((e) => e.key) as string[];

function validateSearch(search: Record<string, unknown>): ReserveSearch {
  const out: ReserveSearch = {};
  const str = (v: unknown) =>
    typeof v === "string" ? v : typeof v === "number" ? String(v) : undefined;
  const num = (v: unknown, min: number, max: number) => {
    const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN;
    return Number.isInteger(n) && n >= min && n <= max ? n : undefined;
  };
  const arrival = str(search["arrival"]);
  if (arrival && DATE_RE.test(arrival)) out.arrival = arrival;
  const departure = str(search["departure"]);
  if (departure && DATE_RE.test(departure)) out.departure = departure;
  const adults = num(search["adults"], 1, 6);
  if (adults !== undefined) out.adults = adults;
  const children = num(search["children"], 0, 4);
  if (children !== undefined) out.children = children;
  const room = str(search["room"]);
  if (room && rooms.some((r) => r.slug === room)) out.room = room;
  const extra = str(search["extra"]);
  if (extra && extraKeys.includes(extra)) out.extra = extra as ExtraKey;
  const extrasList = str(search["extras"]);
  if (extrasList) {
    const keys = extrasList.split(",").filter((k) => extraKeys.includes(k)) as ExtraKey[];
    if (keys.length > 0) out.extras = Array.from(new Set(keys));
  }
  const message = str(search["message"]);
  if (message) out.message = message.slice(0, 500);
  return out;
}

export const Route = createFileRoute("/reserver")({
  validateSearch,
  head: () => ({
    meta: seo({
      title: "Réserver — Demande de réservation",
      description: `Envoyez votre demande de réservation au ${siteName}, maison d'hôtes à Fès el-Bali. Confirmation personnelle par notre équipe sous 24 h. Téléphone et WhatsApp : ${siteConfig.phoneDisplay}.`,
    }),
  }),
  component: ReservePage,
});

/* ---------- form schema ---------- */

const schema = z
  .object({
    arrival: z.string().regex(DATE_RE, "required"),
    departure: z.string().regex(DATE_RE, "required"),
    adults: z.string(),
    children: z.string(),
    room: z.string(),
    extras: z.array(z.string()),
    name: z.string().trim().min(2, "name"),
    email: z.string().trim().email("email"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9 ().-]{6,20}$/, "phone"),
    country: z.string().trim().min(2, "required"),
    message: z.string().max(1500, "long"),
  })
  .refine((d) => d.departure > d.arrival, { path: ["departure"], message: "dates" });

type FormValues = z.infer<typeof schema>;

const errorText: Record<string, L> = {
  required: { fr: "Ce champ est requis.", en: "This field is required." },
  name: { fr: "Merci d'indiquer votre nom.", en: "Please enter your name." },
  email: { fr: "Adresse e-mail invalide.", en: "Invalid email address." },
  phone: { fr: "Numéro de téléphone invalide.", en: "Invalid phone number." },
  dates: { fr: "Le départ doit suivre l'arrivée.", en: "Departure must be after arrival." },
  long: { fr: "Message trop long.", en: "Message is too long." },
};

function nights(a: string, b: string) {
  const d = (Date.parse(b) - Date.parse(a)) / 86_400_000;
  return Number.isFinite(d) && d > 0 ? Math.round(d) : 0;
}

/* ---------- page ---------- */

function ReservePage() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        image="home-booking-cta"
        alt={t({
          fr: "La porte du riad ouverte sur la ruelle, le soir",
          en: "The riad's door open onto the lane at night",
        })}
        eyebrow={t(ui.nav.book)}
        title={
          <>
            {t({ fr: "Demande de ", en: "Booking " })}
            <em>{t({ fr: "réservation", en: "request" })}</em>
          </>
        }
        intro={t({
          fr: "Confirmation par notre équipe sous 24 h. Aucun paiement n'est demandé à cette étape.",
          en: "Confirmed by our team within 24 hours. No payment is requested at this stage.",
        })}
        size="sm"
        meta={[
          { label: t({ fr: "Réponse", en: "Reply" }), value: t({ fr: "sous 24 h", en: "within 24 h" }) },
          { label: t({ fr: "Paiement", en: "Payment" }), value: t({ fr: "aucun à cette étape", en: "none at this stage" }) },
          { label: t({ fr: "Arrivée", en: "Check-in" }), value: t({ fr: "dès 14 h", en: "from 2 pm" }) },
          { label: t({ fr: "Départ", en: "Check-out" }), value: t({ fr: "avant 12 h", en: "by 12 pm" }) },
        ]}
      />

      <section className="bg-dawn py-16 md:py-24">
        <div className="container-riad grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <BookingForm />
          <aside>
            <div className="space-y-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <ContactBlock />
            </div>
          </aside>
        </div>
      </section>

      <FindUs />
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
  optional,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: ReactNode;
  className?: string;
  optional?: boolean;
}) {
  const { t } = useI18n();
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-fes"
      >
        {label}
        {optional ? (
          <span className="ml-1 font-medium normal-case tracking-normal text-muted-foreground">
            ({t({ fr: "facultatif", en: "optional" })})
          </span>
        ) : (
          <span className="ml-0.5 text-brass-ink" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function StepTitle({
  n,
  id,
  children,
  className,
  as: H = "h2",
}: {
  n: string;
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "h2" | "p";
}) {
  return (
    <H id={id} className={cn("flex items-baseline gap-4 font-display text-3xl text-fes md:text-4xl", className)}>
      <span className="inline-flex h-10 w-10 shrink-0 translate-y-[-0.15em] items-center justify-center self-center rounded-full bg-fes font-sans text-xs font-bold tracking-[0.1em] text-brass-light">
        {n}
      </span>
      <span>{children}</span>
    </H>
  );
}

function BookingForm() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const [sent, setSent] = useState<FormValues | null>(null);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  useEffect(() => setMinDate(todayIso()), []);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      arrival: search.arrival ?? "",
      departure: search.departure ?? "",
      adults: String(search.adults ?? 2),
      children: String(search.children ?? 0),
      room: search.room ?? "none",
      extras: Array.from(new Set([...(search.extras ?? []), ...(search.extra ? [search.extra] : [])])),
      name: "",
      email: "",
      phone: "",
      country: "",
      message: search.message ?? "",
    },
  });

  // Keep prefill in sync when the guest arrives from another CTA while on this page.
  useEffect(() => {
    reset((prev) => ({
      ...prev,
      ...(search.arrival ? { arrival: search.arrival } : {}),
      ...(search.departure ? { departure: search.departure } : {}),
      ...(search.adults ? { adults: String(search.adults) } : {}),
      ...(search.children !== undefined ? { children: String(search.children) } : {}),
      ...(search.room ? { room: search.room } : {}),
      ...(search.extra || search.extras
        ? {
            extras: Array.from(
              new Set([
                ...(prev.extras ?? []),
                ...(search.extras ?? []),
                ...(search.extra ? [search.extra] : []),
              ]),
            ),
          }
        : {}),
      ...(search.message ? { message: search.message } : {}),
    }));
  }, [search, reset]);

  const arrival = watch("arrival");
  const departure = watch("departure");
  const n = nights(arrival, departure);

  const err = (key: keyof FormValues) => {
    const m = errors[key]?.message;
    return m ? t(errorText[m] ?? errorText["required"]!) : undefined;
  };
  const aria = (key: keyof FormValues) => ({
    "aria-invalid": errors[key] ? ("true" as const) : ("false" as const),
    ...(errors[key] ? { "aria-describedby": `f-${key}-error` } : {}),
  });

  const onSubmit = async (values: FormValues) => {
    // Static site: nothing is sent anywhere. We show a confirmation and offer WhatsApp.
    await new Promise((r) => setTimeout(r, 450));
    setSent(values);
    window.scrollTo({
      top: document.getElementById("booking-form")?.offsetTop ?? 0,
      behavior: "smooth",
    });
  };

  const summary = (v: FormValues) => {
    const room = rooms.find((r) => r.slug === v.room);
    const extraLabels = v.extras
      .map((k) => extras.find((e) => e.key === k))
      .filter(Boolean)
      .map((e) => t(e!.label));
    const L = lang === "fr";
    return [
      L
        ? `Bonjour, je souhaite réserver au ${siteName}.`
        : `Hello, I would like to book a stay at ${siteName}.`,
      "",
      `${L ? "Arrivée" : "Arrival"} : ${v.arrival}`,
      `${L ? "Départ" : "Departure"} : ${v.departure} (${nights(v.arrival, v.departure)} ${L ? "nuit(s)" : "night(s)"})`,
      `${L ? "Adultes" : "Adults"} : ${v.adults} · ${L ? "Enfants" : "Children"} : ${v.children}`,
      `${L ? "Chambre" : "Room"} : ${room ? t(room.name) : L ? "Pas de préférence" : "No preference"}`,
      ...(extraLabels.length ? [`Extras : ${extraLabels.join(", ")}`] : []),
      "",
      `${L ? "Nom" : "Name"} : ${v.name}`,
      `E-mail : ${v.email}`,
      `${L ? "Téléphone / WhatsApp" : "Phone / WhatsApp"} : ${v.phone}`,
      `${L ? "Pays" : "Country"} : ${v.country}`,
      ...(v.message.trim() ? ["", `Message : ${v.message.trim()}`] : []),
    ].join("\n");
  };

  return (
    <div id="booking-form" className="scroll-mt-28">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            role="status"
            className="pattern-stars-dark border border-brass/40 bg-ivory-soft p-8 text-center md:p-14"
          >
            <ZelligeStar className="mx-auto h-16 w-16 text-brass" />
            <p className="eyebrow mt-6">
              {t({ fr: "Demande enregistrée", en: "Request received" })}
            </p>
            <h2 className="mt-3 text-4xl text-fes md:text-5xl">
              {t({
                fr: `Merci, ${sent.name.split(" ")[0]}`,
                en: `Thank you, ${sent.name.split(" ")[0]}`,
              })}
            </h2>
            <StarDivider className="my-6" />
            <p className="mx-auto max-w-md leading-relaxed text-muted-foreground">
              {t({
                fr: "Pour recevoir une réponse au plus vite, envoyez-nous le récapitulatif de votre demande sur WhatsApp. Notre équipe vous confirme la disponibilité et le tarif sous 24 h.",
                en: "For the fastest reply, send us the summary of your request on WhatsApp. Our team will confirm availability and rates within 24 hours.",
              })}
            </p>
            <pre className="mx-auto mt-8 max-w-md whitespace-pre-wrap border-y border-brass/30 py-5 text-left font-sans text-sm leading-relaxed text-fes">
              {summary(sent)}
            </pre>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl(summary(sent))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brass"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {t(ui.common.continueWhatsapp)}
              </a>
              <button
                type="button"
                onClick={() => setSent(null)}
                className="btn-outline cursor-pointer text-fes"
              >
                {t({ fr: "Modifier ma demande", en: "Edit my request" })}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            className="border border-brass/30 bg-ivory-soft p-6 shadow-[0_40px_80px_-60px_oklch(0.235_0.055_264/0.6)] md:p-10"
            initial={false}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-labelledby="form-title"
          >
            <ol className="mb-8 hidden grid-cols-3 gap-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-fes sm:grid">
              {[
                t({ fr: "Séjour", en: "Stay" }),
                "Extras",
                t({ fr: "Coordonnées", en: "Details" }),
              ].map((label, i) => (
                <li key={label} className="border-t-2 border-brass pt-3">
                  <span className="text-brass-ink">0{i + 1}</span> · {label}
                </li>
              ))}
            </ol>
            <div className="flex items-start gap-4 border-l-2 border-brass bg-sand/60 p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass-ink" aria-hidden />
              <p className="text-sm text-fes">
                <strong className="font-semibold">
                  {t({ fr: "Demande de réservation", en: "Booking request" })}
                </strong>
                {" — "}
                {t({
                  fr: "confirmation par notre équipe sous 24 h.",
                  en: "confirmed by our team within 24 hours.",
                })}
              </p>
            </div>

            <StepTitle n="01" id="form-title" className="mt-10">
              {t({ fr: "Votre séjour", en: "Your stay" })}
            </StepTitle>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field id="f-arrival" label={t(ui.booking.arrival)} error={err("arrival")}>
                <input
                  id="f-arrival"
                  type="date"
                  min={minDate}
                  className="field"
                  {...aria("arrival")}
                  {...register("arrival")}
                />
              </Field>
              <Field id="f-departure" label={t(ui.booking.departure)} error={err("departure")}>
                <input
                  id="f-departure"
                  type="date"
                  min={arrival || minDate}
                  className="field"
                  {...aria("departure")}
                  {...register("departure")}
                />
              </Field>
              <Field id="f-adults" label={t(ui.common.adults)}>
                <select id="f-adults" className="field cursor-pointer" {...register("adults")}>
                  {[1, 2, 3, 4, 5, 6].map((v) => (
                    <option key={v} value={String(v)}>
                      {v}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="f-children" label={t(ui.common.children)}>
                <select id="f-children" className="field cursor-pointer" {...register("children")}>
                  {[0, 1, 2, 3, 4].map((v) => (
                    <option key={v} value={String(v)}>
                      {v}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="f-room" label={t({ fr: "Chambre", en: "Room" })} className="sm:col-span-2">
                <select id="f-room" className="field cursor-pointer" {...register("room")}>
                  <option value="none">
                    {t({ fr: "Pas de préférence", en: "No preference" })}
                  </option>
                  {rooms.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {t(r.name)} — {r.size} m² · {t(r.occupancy)} ·{" "}
                      {t(ui.common.from).toLowerCase()}{" "}
                      {lang === "fr" ? `${r.priceMad} MAD` : `€${r.priceEur}`}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            {n > 0 && (
              <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
                {n} {n > 1 ? t({ fr: "nuits", en: "nights" }) : t({ fr: "nuit", en: "night" })}
              </p>
            )}

            <fieldset className="mt-12 border-t border-brass/25 pt-10">
              <legend className="sr-only">Extras</legend>
              <StepTitle n="02" as="p" className="mb-6">
                Extras{" "}
                <span className="ml-1 font-medium normal-case tracking-normal text-muted-foreground">
                  ({t({ fr: "facultatif", en: "optional" })})
                </span>
              </StepTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {extras.map((e) => (
                  <label
                    key={e.key}
                    className="flex min-h-12 cursor-pointer items-center gap-3 border border-input bg-ivory-soft px-4 py-3 text-sm text-fes transition-colors has-[:checked]:border-brass has-[:checked]:bg-brass/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brass"
                  >
                    <input
                      type="checkbox"
                      value={e.key}
                      className="h-4 w-4 accent-[var(--fes)]"
                      {...register("extras")}
                    />
                    {t(e.label)}
                  </label>
                ))}
              </div>
            </fieldset>

            <StepTitle n="03" className="mt-12 border-t border-brass/25 pt-10">
              {t({ fr: "Vos coordonnées", en: "Your details" })}
            </StepTitle>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field
                id="f-name"
                label={t({ fr: "Nom complet", en: "Full name" })}
                error={err("name")}
              >
                <input
                  id="f-name"
                  type="text"
                  autoComplete="name"
                  className="field"
                  {...aria("name")}
                  {...register("name")}
                />
              </Field>
              <Field id="f-email" label="E-mail" error={err("email")}>
                <input
                  id="f-email"
                  type="email"
                  autoComplete="email"
                  className="field"
                  {...aria("email")}
                  {...register("email")}
                />
              </Field>
              <Field
                id="f-phone"
                label={t({ fr: "Téléphone / WhatsApp", en: "Phone / WhatsApp" })}
                error={err("phone")}
              >
                <input
                  id="f-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+33 6 12 34 56 78"
                  className="field placeholder:text-muted-foreground/60"
                  {...aria("phone")}
                  {...register("phone")}
                />
              </Field>
              <Field id="f-country" label={t({ fr: "Pays", en: "Country" })} error={err("country")}>
                <input
                  id="f-country"
                  type="text"
                  autoComplete="country-name"
                  className="field"
                  {...aria("country")}
                  {...register("country")}
                />
              </Field>
              <Field
                id="f-message"
                label="Message"
                optional
                error={err("message")}
                className="sm:col-span-2"
              >
                <textarea
                  id="f-message"
                  rows={5}
                  className="field resize-y"
                  placeholder={t({
                    fr: "Heure d'arrivée, occasion particulière, régime alimentaire…",
                    en: "Arrival time, special occasion, dietary needs…",
                  })}
                  {...aria("message")}
                  {...register("message")}
                />
              </Field>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-brass/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                {t({
                  fr: "Vos informations servent uniquement à répondre à votre demande.",
                  en: "Your details are used only to answer your request.",
                })}{" "}
                <Link to="/confidentialite" className="underline underline-offset-2 hover:text-fes">
                  {t(ui.footer.privacy)}
                </Link>
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-brass shrink-0 cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                {isSubmitting
                  ? t({ fr: "Envoi…", en: "Sending…" })
                  : t({ fr: "Envoyer ma demande", en: "Send my request" })}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactBlock() {
  const { t, lang } = useI18n();
  const items = [
    {
      icon: Phone,
      label: t({ fr: "Téléphone", en: "Phone" }),
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneE164}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: siteConfig.phoneDisplay,
      href: whatsappUrl(
        lang === "fr"
          ? `Bonjour, je souhaite des informations sur le ${siteName}`
          : `Hello, I would like some information about ${siteName}`,
      ),
      external: true,
    },
    { icon: Mail, label: "E-mail", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ];
  return (
    <div
      id="contact"
      className="on-dark bg-night relative isolate scroll-mt-28 overflow-hidden p-8 text-ivory md:p-10"
    >
      <div className="pattern-stars-light absolute inset-0 -z-10" aria-hidden />
      <p className="eyebrow eyebrow-light">{t(ui.nav.contact)}</p>
      <ZelligeStar className="absolute -right-14 -top-14 -z-10 h-48 w-48 text-brass/20" />
      <h2 className="mt-3 text-3xl text-ivory md:text-4xl">
        {t({ fr: "Parlons de ", en: "Let's talk about " })}
        <em className="font-normal text-brass-light">
          {t({ fr: "votre séjour", en: "your stay" })}
        </em>
      </h2>
      <ul className="mt-8 space-y-5">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-start gap-4"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-brass-light transition-colors group-hover:border-brass group-hover:bg-brass group-hover:text-fes-deep">
                <it.icon className="h-4 w-4" aria-hidden />
              </span>
              <span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brass-light">
                  {it.label}
                </span>
                <span className="mt-0.5 block break-all text-ivory group-hover:underline">
                  {it.value}
                </span>
              </span>
            </a>
          </li>
        ))}
        <li className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-brass-light">
            <MapPin className="h-4 w-4" aria-hidden />
          </span>
          <span>
            <span className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brass-light">
              {t({ fr: "Adresse", en: "Address" })}
            </span>
            <span className="mt-0.5 block text-ivory/90">{siteConfig.address[lang]}</span>
          </span>
        </li>
      </ul>
      <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-ivory/15 pt-6 text-sm">
        <div>
          <dt className="text-ivory/70">{t({ fr: "Arrivée", en: "Check-in" })}</dt>
          <dd className="font-display text-2xl text-ivory">
            {t({ fr: "dès 14 h", en: "from 2 pm" })}
          </dd>
        </div>
        <div>
          <dt className="text-ivory/70">{t({ fr: "Départ", en: "Check-out" })}</dt>
          <dd className="font-display text-2xl text-ivory">
            {t({ fr: "avant 12 h", en: "by 12 pm" })}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function FindUs() {
  const { t } = useI18n();
  const steps: L[] = [
    {
      fr: "En voiture ou en taxi, demandez la porte Bab R'cif. Le parking gardé se trouve sur la place.",
      en: "By car or taxi, ask for Bab R'cif gate. The guarded car park is on the square.",
    },
    {
      fr: "Prévenez-nous de votre heure d'arrivée : un membre de l'équipe vous attend à la porte et porte vos bagages.",
      en: "Let us know your arrival time: a member of our team waits for you at the gate and carries your luggage.",
    },
    {
      fr: "Sept minutes de marche à travers la médina, et la porte du riad s'ouvre, à deux pas de la Quaraouiyine.",
      en: "A seven-minute walk through the medina, and the riad's door opens, steps from Al Quaraouiyine.",
    },
  ];
  return (
    <section className="border-t border-brass/20 bg-sand py-20 md:py-28">
      <div className="container-riad grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <ChapterHeading
            label={t({ fr: "Nous trouver", en: "Finding us" })}
            title={
              <>
                {t({ fr: "Au cœur de ", en: "In the heart of " })}
                <em>Fès el-Bali</em>
              </>
            }
          />
          <Reveal>
            <ol className="relative mt-10 space-y-8">
              <span aria-hidden className="absolute bottom-4 left-5 top-4 w-px bg-brass/40" />
              {steps.map((s, i) => (
                <li key={i} className="relative flex gap-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fes font-display text-lg text-brass-light ring-4 ring-sand">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 leading-relaxed text-fes">{t(s)}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-muted-foreground">
              {t({
                fr: "Aéroport Fès-Saïss : 25 minutes en voiture. Gare de Fès : 15 minutes.",
                en: "Fès-Saïss airport: 25 minutes by car. Fès train station: 15 minutes.",
              })}{" "}
              <Link
                to="/experiences"
                hash="transfer"
                className={cn("underline underline-offset-2 hover:text-fes")}
              >
                {t({ fr: "Transferts sur demande", en: "Transfers on request" })}
              </Link>
            </p>
          </Reveal>
        </div>
        <Reveal className="frame-offset relative min-h-[22rem] border border-brass/40 bg-ivory lg:min-h-[30rem]">
          <iframe
            title={t({
              fr: "Carte de Fès el-Bali, autour de la Quaraouiyine",
              en: "Map of Fès el-Bali around Al Quaraouiyine",
            })}
            src="https://maps.google.com/maps?q=Al%20Quaraouiyine%2C%20F%C3%A8s%2C%20Maroc&z=16&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]"
          />
        </Reveal>
      </div>
    </section>
  );
}
