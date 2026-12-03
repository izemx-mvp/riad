import { Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Users } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";

import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

export function todayIso(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/**
 * Reusable booking bar → /reserver with query params prefilled.
 * Collapses to a single "Réserver" button on mobile.
 */
export function BookingBar({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const id = useId();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => setMinDate(todayIso()), []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/reserver",
      search: {
        ...(arrival ? { arrival } : {}),
        ...(departure ? { departure } : {}),
        adults,
        children,
      },
    });
  };

  const dark = tone === "dark";
  const fieldCls = cn(
    "min-h-11 w-full bg-transparent text-[0.95rem] font-medium focus:outline-none",
    dark ? "text-ivory [color-scheme:dark]" : "text-fes",
  );
  const labelCls = cn(
    "flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.2em]",
    dark ? "text-brass-light" : "text-brass-ink",
  );
  const cellCls = cn(
    "flex flex-col justify-center px-5 py-3 focus-within:bg-brass/10",
    dark ? "border-ivory/15" : "border-brass/25",
  );

  return (
    <div className={className} data-fab-avoid>
      <Link to="/reserver" className="btn-brass w-full md:hidden">
        {t(ui.nav.book)}
      </Link>
      <form
        onSubmit={onSubmit}
        aria-label={t(ui.booking.label)}
        className={cn(
          "hidden md:grid md:grid-cols-[1fr_1fr_0.7fr_0.7fr_auto] md:divide-x",
          dark
            ? "divide-ivory/15 border border-ivory/20 bg-fes-deep/70 backdrop-blur"
            : "divide-brass/25 border border-brass/30 bg-ivory-soft",
          "shadow-[0_24px_60px_-30px_oklch(0.235_0.055_264/0.55)]",
        )}
      >
        <div className={cellCls}>
          <label htmlFor={`${id}-arrival`} className={labelCls}>
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {t(ui.booking.arrival)}
          </label>
          <input
            id={`${id}-arrival`}
            type="date"
            value={arrival}
            min={minDate}
            onChange={(e) => {
              setArrival(e.target.value);
              if (departure && e.target.value >= departure) setDeparture("");
            }}
            className={fieldCls}
          />
        </div>
        <div className={cellCls}>
          <label htmlFor={`${id}-departure`} className={labelCls}>
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {t(ui.booking.departure)}
          </label>
          <input
            id={`${id}-departure`}
            type="date"
            value={departure}
            min={arrival || minDate}
            onChange={(e) => setDeparture(e.target.value)}
            className={fieldCls}
          />
        </div>
        <div className={cellCls}>
          <label htmlFor={`${id}-adults`} className={labelCls}>
            <Users className="h-3.5 w-3.5" aria-hidden />
            {t(ui.common.adults)}
          </label>
          <select
            id={`${id}-adults`}
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className={cn(fieldCls, "cursor-pointer")}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n} className="text-fes">
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className={cellCls}>
          <label htmlFor={`${id}-children`} className={labelCls}>
            <Users className="h-3.5 w-3.5" aria-hidden />
            {t(ui.common.children)}
          </label>
          <select
            id={`${id}-children`}
            value={children}
            onChange={(e) => setChildren(Number(e.target.value))}
            className={cn(fieldCls, "cursor-pointer")}
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n} className="text-fes">
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-stretch p-2">
          <button type="submit" className="btn-brass w-full cursor-pointer !px-7">
            {t(ui.booking.check)}
          </button>
        </div>
      </form>
    </div>
  );
}
