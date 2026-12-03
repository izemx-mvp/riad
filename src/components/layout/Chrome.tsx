import { emblemLight } from "@/components/brand";
import { STAR_INNER, STAR_OUTER } from "@/components/brand";
import { whatsappDefaultMessage } from "@/config/site";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 6.99c-.01 5.45-4.44 9.88-9.9 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41" />
    </svg>
  );
}

/** `floating` = fixed bottom-right on its own; false when placed inside the floating stack. */
export function WhatsAppButton({ floating = true }: { floating?: boolean }) {
  const { t } = useI18n();
  return (
    <a
      href={whatsappUrl(t(whatsappDefaultMessage))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(ui.common.whatsapp)}
      title={t(ui.common.whatsapp)}
      className={cn(
        "group inline-flex h-14 w-14 items-center justify-center rounded-full border border-brass/50 bg-fes text-ivory shadow-[0_12px_30px_-10px_oklch(0.235_0.055_264/0.6)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-fes-soft",
        floating && "fixed bottom-5 right-5 z-40 md:bottom-7 md:right-7",
      )}
    >
      <WhatsAppGlyph className="h-6 w-6 text-brass-light transition-colors group-hover:text-ivory" />
    </a>
  );
}

/** Pure-CSS star loader: emblem inside a drawn zellige star, gone within 1.2s. */
export function PageLoader() {
  return (
    <div
      aria-hidden
      className="page-loader pattern-stars-light pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-fes"
    >
      <div className="relative h-40 w-40">
        <svg
          viewBox="0 0 100 100"
          className="star-spin absolute inset-0 h-full w-full text-brass"
          fill="none"
          stroke="currentColor"
        >
          <polygon className="star-path" points={STAR_OUTER} strokeWidth="0.6" />
          <polygon className="star-path" points={STAR_INNER} strokeWidth="0.4" opacity="0.6" />
        </svg>
        <img
          src={emblemLight}
          alt=""
          width={537}
          height={600}
          className="absolute left-1/2 top-1/2 h-16 w-auto -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  );
}
