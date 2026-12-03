/**
 * The concierge panel (code-split; see FloatingActions). Scripted, 100% in the
 * browser: no network calls. Conversation persists in sessionStorage.
 */
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { emblem } from "@/components/brand";
import { Img } from "@/components/Img";
import { siteConfig, siteName, whatsappDefaultMessage } from "@/config/site";
import {
  MAX_ADULTS,
  MAX_CHILDREN,
  availabilityNote,
  botName,
  botStatus,
  bookingCopy,
  chatUi,
  chipLabels,
  fallback,
  getIntent,
  mainMenu,
  welcome,
  type ChatAttachment,
  type IntentId,
} from "@/data/chatbot";
import { experiences, extras, type ExtraKey } from "@/data/experiences";
import { formatMad, rooms } from "@/data/rooms";
import { useI18n, type L } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { roomImage } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import {
  bookingSearch,
  bookingText,
  dateLabel,
  initialState,
  newId,
  nightsBetween,
  respond,
  roomsFor,
  type BookingStep,
  type BotContent,
  type ChatEvent,
  type ChatState,
  type Draft,
} from "./engine";

const STORAGE_KEY = "riad-concierge-v1";

function loadState(): ChatState | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ChatState;
    return Array.isArray(parsed.messages) && parsed.messages.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function saveState(state: ChatState) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or disabled: the conversation simply won't persist */
  }
}

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

/* ------------------------------------------------------------------ */

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [state, setState] = useState<ChatState>(() => loadState() ?? initialState());
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const timers = useRef<number[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  useEffect(() => saveState(state), [state]);
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50);
    else setMenuOpen(false);
  }, [open]);

  // Keep the latest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [state.messages.length, typing, open, reduce]);

  // Lock page scroll behind the full-screen sheet on mobile.
  useEffect(() => {
    if (!open || !isMobile()) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const send = useCallback(
    (event: ChatEvent) => {
      if (typing) return;
      const tr = respond(state, event, todayIso());
      setState((s) => ({
        messages: tr.user ? [...s.messages, tr.user] : s.messages,
        booking: tr.booking,
      }));
      if (tr.bot.length === 0) return;
      setTyping(true);
      let delay = 0;
      tr.bot.forEach((content, i) => {
        delay += 600 + Math.round(Math.random() * 300);
        const id = window.setTimeout(() => {
          setState((s) => ({ ...s, messages: [...s.messages, { id: newId(), from: "bot", content }] }));
          if (i === tr.bot.length - 1) setTyping(false);
        }, delay);
        timers.current.push(id);
      });
    },
    [state, typing],
  );

  const restart = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setTyping(false);
    setMenuOpen(false);
    setState(initialState());
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || typing) return;
    setText("");
    send({ type: "text", text: value });
  };

  // Esc closes; Tab stays inside the dialog.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (menuOpen) setMenuOpen(false);
      else onClose();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const onNavigate = () => {
    if (isMobile()) onClose();
  };

  const lastBotIndex = state.messages.reduce((acc, m, i) => (m.from === "bot" ? i : acc), -1);
  const interactive = (i: number) => i === lastBotIndex && i === state.messages.length - 1 && !typing;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="panel"
          ref={panelRef}
          id="riad-concierge"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onKeyDown={onKeyDown}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "bottom right" }}
          className="fixed inset-0 z-[65] flex h-[100dvh] flex-col overflow-hidden bg-ivory font-sans text-fes shadow-[0_40px_90px_-30px_oklch(0.235_0.055_264/0.65)] md:inset-auto md:bottom-[calc(1.75rem+3.5rem+0.75rem)] md:right-7 md:h-[560px] md:max-h-[calc(100dvh-8rem)] md:w-[380px] md:rounded-[6px] md:border md:border-brass/40"
        >
          {/* Header */}
          <header className="relative z-10 flex items-center gap-3 border-b border-brass/30 bg-ivory/80 px-4 py-3 backdrop-blur-md">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand ring-1 ring-brass/50">
              <img src={emblem} alt="" width={537} height={600} className="h-7 w-auto" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="truncate font-display text-[1.35rem] leading-tight text-fes">
                {t(botName)}
              </h2>
              <p className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-zellige" aria-hidden />
                {t(botStatus)}
              </p>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((m) => !m)}
                aria-label={t(chatUi.menu)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fes transition-colors hover:bg-sand"
              >
                <MoreHorizontal className="h-5 w-5" aria-hidden />
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-11 w-48 border border-brass/40 bg-ivory-soft p-1 shadow-xl"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={restart}
                    className="flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-left text-sm text-fes hover:bg-sand"
                  >
                    <RotateCcw className="h-4 w-4 text-brass-ink" aria-hidden />
                    {t(chatUi.restart)}
                  </button>
                  <a
                    role="menuitem"
                    href={whatsappUrl(t(whatsappDefaultMessage))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-fes hover:bg-sand"
                  >
                    <MessageCircle className="h-4 w-4 text-brass-ink" aria-hidden />
                    WhatsApp
                  </a>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t(chatUi.close)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fes transition-colors hover:bg-sand"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </header>

          {/* Messages */}
          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="pattern-stars-dark flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5"
          >
            {state.messages.map((m, i) =>
              m.from === "user" ? (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <p className="max-w-[85%] whitespace-pre-line rounded-[14px] rounded-tr-[4px] bg-fes px-4 py-2.5 text-sm leading-relaxed text-ivory">
                    <span className="sr-only">{t(chatUi.you)} : </span>
                    {t(m.label)}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start gap-2"
                >
                  <BotMessage
                    content={m.content}
                    interactive={interactive(i)}
                    booking={state.booking}
                    send={send}
                    onNavigate={onNavigate}
                  />
                </motion.div>
              ),
            )}
            {typing && (
              <div className="flex items-center gap-1.5" role="status" aria-label={t(chatUi.typing)}>
                <span className="inline-flex items-center gap-1 rounded-[14px] rounded-tl-[4px] bg-sand px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="chat-dot h-1.5 w-1.5 rounded-full bg-brass-ink"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </span>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-brass/30 bg-ivory-soft px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <label htmlFor="riad-concierge-input" className="sr-only">
              {t(chatUi.inputLabel)}
            </label>
            <input
              id="riad-concierge-input"
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t(chatUi.placeholder)}
              maxLength={300}
              autoComplete="off"
              className="min-h-11 flex-1 rounded-full border border-brass/40 bg-ivory px-4 text-[16px] text-fes placeholder:text-muted-foreground focus:border-brass focus:outline-none md:text-sm"
            />
            <button
              type="submit"
              disabled={!text.trim() || typing}
              aria-label={t(chatUi.send)}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-fes text-brass-light transition-colors hover:bg-fes-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Bot messages                                                       */
/* ------------------------------------------------------------------ */

type BotProps = {
  content: BotContent;
  interactive: boolean;
  booking: ChatState["booking"];
  send: (e: ChatEvent) => void;
  onNavigate: () => void;
};

function Bubble({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="max-w-[92%] whitespace-pre-line rounded-[14px] rounded-tl-[4px] bg-sand px-4 py-3 text-sm leading-relaxed text-fes">
      <span className="sr-only">{t(chatUi.bot)} : </span>
      {children}
    </div>
  );
}

function Chips({ ids, send }: { ids: IntentId[]; send: (e: ChatEvent) => void }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap gap-2">
      {ids.map((id) => (
        <Chip key={id} onClick={() => send({ type: "intent", id, label: chipLabels[id] })}>
          {t(chipLabels[id])}
        </Chip>
      ))}
    </div>
  );
}

function Chip({
  children,
  onClick,
  pressed,
}: {
  children: ReactNode;
  onClick: () => void;
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
        pressed
          ? "border-fes bg-fes text-ivory"
          : "border-brass/55 bg-ivory-soft text-fes hover:border-fes hover:bg-fes hover:text-ivory",
      )}
    >
      {pressed && <Check className="h-3 w-3" aria-hidden />}
      {children}
    </button>
  );
}

function WhatsAppLink({ text, label }: { text?: string; label?: L }) {
  const { t } = useI18n();
  return (
    <a
      href={whatsappUrl(text ?? t(whatsappDefaultMessage))}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-fes px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-ivory hover:bg-fes-soft"
    >
      <MessageCircle className="h-4 w-4 text-brass-light" aria-hidden />
      {t(label ?? chatUi.whatsapp)}
    </a>
  );
}

function BotMessage({ content, interactive, booking, send, onNavigate }: BotProps) {
  const { t } = useI18n();

  switch (content.kind) {
    case "welcome":
      return (
        <>
          <Bubble>{t(welcome)}</Bubble>
          {interactive && <Chips ids={mainMenu} send={send} />}
        </>
      );

    case "fallback":
      return (
        <>
          <Bubble>{t(fallback)}</Bubble>
          {interactive && (
            <>
              <Chips ids={mainMenu.filter((id) => id !== "contact")} send={send} />
              <WhatsAppLink />
            </>
          )}
        </>
      );

    case "cancelled":
      return (
        <>
          <Bubble>{t(bookingCopy.cancelled)}</Bubble>
          {interactive && <Chips ids={mainMenu} send={send} />}
        </>
      );

    case "intent": {
      const intent = getIntent(content.intent);
      const quick = booking ? [] : intent.quickReplies;
      return (
        <>
          <Bubble>{t(intent.answer)}</Bubble>
          {intent.attachments?.map((a, i) => (
            <Attachment key={i} attachment={a} party={content.party} send={send} onNavigate={onNavigate} interactive={interactive} />
          ))}
          {interactive && quick.length > 0 && <Chips ids={quick} send={send} />}
        </>
      );
    }

    case "booking":
      return (
        <BookingStepMessage
          step={content.step}
          draft={content.draft}
          error={content.error}
          interactive={interactive}
          send={send}
        />
      );

    case "summary":
      return <Summary draft={content.draft} interactive={interactive} send={send} onNavigate={onNavigate} />;
  }
}

/* ---------- attachments ---------- */

function Attachment({
  attachment,
  party,
  send,
  onNavigate,
  interactive,
}: {
  attachment: ChatAttachment;
  party?: number;
  send: (e: ChatEvent) => void;
  onNavigate: () => void;
  interactive: boolean;
}) {
  const { t, lang } = useI18n();

  switch (attachment.type) {
    case "rooms": {
      const list = roomsFor(party);
      if (party && list.length === 0) {
        return (
          <>
            <Bubble>{t(chatUi.noRoomFor(party))}</Bubble>
            {interactive && <Chips ids={["sister", "contact"]} send={send} />}
          </>
        );
      }
      return (
        <>
          {party ? <Bubble>{t(chatUi.roomsFor(party))}</Bubble> : null}
          <ul className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] snap-x gap-3 overflow-x-auto px-4 pb-1">
            {list.map((r) => (
              <li key={r.slug} className="w-[13.5rem] shrink-0 snap-start overflow-hidden border border-brass/35 bg-ivory-soft">
                <div className="aspect-[4/3] overflow-hidden">
                  <Img src={roomImage(r.slug, 1)} alt={t(r.name)} sizes="216px" />
                </div>
                <div className="p-3">
                  <p className="font-display text-xl leading-tight text-fes">{t(r.name)}</p>
                  <p className="mt-0.5 text-[0.7rem] text-muted-foreground">{t(r.occupancy)}</p>
                  <p className="mt-2 text-xs text-fes">
                    {t(ui.common.from)}{" "}
                    <strong className="font-display text-base">
                      {lang === "fr" ? formatMad(r.priceMad) : `€${r.priceEur}`}
                    </strong>{" "}
                    {t(ui.common.perNight)}
                  </p>
                  <Link
                    to="/chambres/$slug"
                    params={{ slug: r.slug }}
                    onClick={onNavigate}
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brass-ink hover:text-fes"
                  >
                    {t(chatUi.see)}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </>
      );
    }

    case "experiences": {
      const list = attachment.ids
        .map((id) => experiences.find((e) => e.id === id))
        .filter((e): e is NonNullable<typeof e> => Boolean(e));
      return (
        <ul className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] snap-x gap-3 overflow-x-auto px-4 pb-1">
          {list.map((e) => (
            <li key={e.id} className="w-[13.5rem] shrink-0 snap-start overflow-hidden border border-brass/35 bg-ivory-soft">
              <div className="aspect-[4/3] overflow-hidden">
                <Img src={e.image} crop={e.crop} alt={t(e.title)} sizes="216px" />
              </div>
              <div className="p-3">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-brass-ink">{t(e.kicker)}</p>
                <p className="mt-1 font-display text-xl leading-tight text-fes">{t(e.title)}</p>
                <p className="mt-1 text-[0.7rem] text-muted-foreground">{t(e.duration)}</p>
                <Link
                  to="/experiences"
                  hash={e.id}
                  onClick={onNavigate}
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brass-ink hover:text-fes"
                >
                  {t(chatUi.discover)}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      );
    }

    case "link":
      return (
        <Link
          to={attachment.to as "/fes"}
          hash={attachment.hash}
          onClick={onNavigate}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-fes px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-fes hover:bg-fes hover:text-ivory"
        >
          {t(attachment.label)}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      );

    case "external":
      return (
        <a
          href={attachment.href}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-fes px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-fes hover:bg-fes hover:text-ivory"
        >
          {t(attachment.label)}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      );

    case "contact":
      return (
        <div className="w-full max-w-[92%] space-y-2 border border-brass/35 bg-ivory-soft p-3 text-sm">
          <a href={`tel:${siteConfig.phoneE164}`} className="flex items-center gap-3 py-1 text-fes hover:text-brass-ink">
            <Phone className="h-4 w-4 text-brass-ink" aria-hidden />
            <span>
              <span className="sr-only">{t(chatUi.phone)} : </span>
              {siteConfig.phoneDisplay}
            </span>
          </a>
          <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 break-all py-1 text-fes hover:text-brass-ink">
            <Mail className="h-4 w-4 shrink-0 text-brass-ink" aria-hidden />
            <span>
              <span className="sr-only">{t(chatUi.email)} : </span>
              {siteConfig.email}
            </span>
          </a>
          <div className="pt-1">
            <WhatsAppLink />
          </div>
        </div>
      );
  }
}

/* ---------- guided booking ---------- */

function BookingStepMessage({
  step,
  draft,
  error,
  interactive,
  send,
}: {
  step: BookingStep;
  draft: Draft;
  error?: keyof typeof bookingCopy.errors;
  interactive: boolean;
  send: (e: ChatEvent) => void;
}) {
  const { t } = useI18n();
  const people = (draft.adults ?? 0) + (draft.children ?? 0);
  const cancel = interactive && (
    <button
      type="button"
      onClick={() => send({ type: "cancelBooking", label: bookingCopy.cancel })}
      className="cursor-pointer text-[0.7rem] text-muted-foreground underline underline-offset-2 hover:text-fes"
    >
      {t(bookingCopy.cancel)}
    </button>
  );

  return (
    <>
      <Bubble>
        {error && <span className="mb-1 block font-semibold text-destructive">{t(bookingCopy.errors[error])}</span>}
        {t(bookingCopy[step])}
        {step === "room" && <span className="mt-1 block text-xs text-fes/70">{t(availabilityNote)}</span>}
      </Bubble>
      {interactive && (
        <div className="w-full max-w-[92%] space-y-3">
          {(step === "arrival" || step === "departure") && (
            <DateField
              min={step === "departure" && draft.arrival ? addDays(draft.arrival, 1) : todayIso()}
              initial={step === "departure" && draft.arrival ? addDays(draft.arrival, 3) : ""}
              onSubmit={(iso) => send({ type: "booking", value: iso, label: dateLabel(iso) })}
            />
          )}
          {step === "adults" && (
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: MAX_ADULTS }, (_, i) => i + 1).map((n) => (
                <Chip key={n} onClick={() => send({ type: "booking", value: n, label: { fr: `${n} adulte${n > 1 ? "s" : ""}`, en: `${n} adult${n > 1 ? "s" : ""}` } })}>
                  {n}
                </Chip>
              ))}
            </div>
          )}
          {step === "children" && (
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: MAX_CHILDREN + 1 }, (_, i) => i).map((n) => (
                <Chip key={n} onClick={() => send({ type: "booking", value: n, label: { fr: `${n} enfant${n > 1 ? "s" : ""}`, en: `${n} ${n === 1 ? "child" : "children"}` } })}>
                  {n}
                </Chip>
              ))}
            </div>
          )}
          {step === "room" && (
            <div className="flex flex-wrap gap-2">
              {roomsFor(people || undefined).map((r) => (
                <Chip key={r.slug} onClick={() => send({ type: "booking", value: r.slug, label: r.name })}>
                  {t(r.name)}
                </Chip>
              ))}
              <Chip onClick={() => send({ type: "booking", value: null, label: bookingCopy.noPreference })}>
                {t(bookingCopy.noPreference)}
              </Chip>
            </div>
          )}
          {step === "extras" && <ExtrasPicker initial={draft.extras} send={send} />}
          {cancel}
        </div>
      )}
    </>
  );
}

function DateField({ min, initial, onSubmit }: { min: string; initial: string; onSubmit: (iso: string) => void }) {
  const { t } = useI18n();
  const [value, setValue] = useState(initial);
  const id = useId();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (value) onSubmit(value);
      }}
      className="flex items-center gap-2"
    >
      <label htmlFor={id} className="sr-only">
        {t(bookingCopy.labels.dates)}
      </label>
      <span className="relative flex-1">
        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brass-ink" aria-hidden />
        <input
          id={id}
          type="date"
          min={min}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="min-h-11 w-full rounded-full border border-brass/50 bg-ivory-soft pl-9 pr-3 text-[16px] text-fes focus:border-brass focus:outline-none md:text-sm"
        />
      </span>
      <button
        type="submit"
        disabled={!value}
        className="min-h-11 cursor-pointer rounded-full bg-fes px-4 text-xs font-bold uppercase tracking-[0.12em] text-ivory hover:bg-fes-soft disabled:opacity-40"
      >
        {t(bookingCopy.validate)}
      </button>
    </form>
  );
}

function ExtrasPicker({ initial, send }: { initial: ExtraKey[]; send: (e: ChatEvent) => void }) {
  const { t } = useI18n();
  const [picked, setPicked] = useState<ExtraKey[]>(initial);
  const toggle = (k: ExtraKey) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const label: L = picked.length
    ? {
        fr: picked.map((k) => extras.find((e) => e.key === k)!.label.fr).join(", "),
        en: picked.map((k) => extras.find((e) => e.key === k)!.label.en).join(", "),
      }
    : bookingCopy.none;
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {extras.map((e) => (
          <Chip key={e.key} pressed={picked.includes(e.key)} onClick={() => toggle(e.key)}>
            {t(e.label)}
          </Chip>
        ))}
      </div>
      <button
        type="button"
        onClick={() => send({ type: "booking", value: picked, label })}
        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-fes px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-ivory hover:bg-fes-soft"
      >
        {picked.length ? t(bookingCopy.continue) : t(bookingCopy.none)}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </button>
    </>
  );
}

function Summary({
  draft,
  interactive,
  send,
  onNavigate,
}: {
  draft: Draft;
  interactive: boolean;
  send: (e: ChatEvent) => void;
  onNavigate: () => void;
}) {
  const { t, lang } = useI18n();
  const c = bookingCopy.labels;
  const room = draft.room ? rooms.find((r) => r.slug === draft.room) : undefined;
  const nights = nightsBetween(draft.arrival, draft.departure);
  const rows: [L, string][] = [
    [
      c.dates,
      `${draft.arrival ? t(dateLabel(draft.arrival)) : "—"} → ${draft.departure ? t(dateLabel(draft.departure)) : "—"} · ${nights} ${t(c.nights)}`,
    ],
    [c.guests, `${draft.adults ?? 0} ${t(c.adults)} · ${draft.children ?? 0} ${t(c.children)}`],
    [c.room, room ? t(room.name) : t(bookingCopy.noPreference)],
    [
      c.extras,
      draft.extras.length
        ? draft.extras.map((k) => t(extras.find((e) => e.key === k)!.label)).join(", ")
        : t(bookingCopy.none),
    ],
  ];
  return (
    <>
      <Bubble>{t(bookingCopy.summary)}</Bubble>
      <div className="w-full max-w-[92%] border border-brass/45 bg-ivory-soft">
        <dl className="divide-y divide-brass/25 px-4 text-sm">
          {rows.map(([k, v]) => (
            <div key={k.en} className="py-2.5">
              <dt className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-brass-ink">{t(k)}</dt>
              <dd className="mt-0.5 text-fes">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-brass/25 bg-sand/60 px-4 py-3 text-xs leading-relaxed text-fes/80">
          {t(bookingCopy.disclaimer)}
        </p>
        <div className="flex flex-col gap-2 p-3">
          <WhatsAppLink text={bookingText(draft, lang, siteName)} label={bookingCopy.sendWhatsapp} />
          <Link
            to="/reserver"
            search={bookingSearch(draft) as never}
            onClick={onNavigate}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-fes px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-fes hover:bg-fes hover:text-ivory"
          >
            {t(bookingCopy.openForm)}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
      {interactive && <Chips ids={["contact", "menu"]} send={send} />}
    </>
  );
}
