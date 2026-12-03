// Web versions of the official logos in src/assets/brand (transparent background,
// a navy/brass variant for light backgrounds and an ivory/brass variant for dark ones).
import emblem from "@/assets/brand/web/emblem.png";
import emblemLight from "@/assets/brand/web/emblem-light.png";
import logoHorizontal from "@/assets/brand/web/logo-horizontal.png";
import logoHorizontalLight from "@/assets/brand/web/logo-horizontal-light.png";
import logoStacked from "@/assets/brand/web/logo-stacked.png";
import logoStackedLight from "@/assets/brand/web/logo-stacked-light.png";
import { siteName } from "@/config/site";
import { cn } from "@/lib/utils";

export { emblem, emblemLight };

type Tone = "dark" | "light";

/** Emblem alone (arch + star + book): loader, mobile menu, small marks. */
export function Emblem({
  tone = "dark",
  className,
  alt,
}: {
  tone?: Tone;
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={tone === "light" ? emblemLight : emblem}
      alt={alt ?? ""}
      width={537}
      height={600}
      className={cn("h-auto w-auto select-none", className)}
      draggable={false}
    />
  );
}

/** Horizontal logo (emblem + RIAD + FÈS · MÉDINA + رياض): header. */
export function Logo({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <img
      src={tone === "light" ? logoHorizontalLight : logoHorizontal}
      alt={siteName}
      width={611}
      height={260}
      className={cn("h-14 w-auto select-none md:h-16", className)}
      draggable={false}
    />
  );
}

/** Stacked logo: footer and other places with vertical room. */
export function LogoStacked({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <img
      src={tone === "light" ? logoStackedLight : logoStacked}
      alt={siteName}
      width={460}
      height={560}
      className={cn("h-auto w-auto select-none", className)}
      draggable={false}
    />
  );
}

function starPoints(cx: number, cy: number, R: number) {
  const r = (R * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8);
  const pts: string[] = [];
  for (let k = 0; k < 16; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 8;
    const rr = k % 2 ? r : R;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

export const STAR_OUTER = starPoints(50, 50, 46);
export const STAR_INNER = starPoints(50, 50, 24);

/** Fine-line 8-pointed zellige star. */
export function ZelligeStar({
  className,
  inner = true,
  strokeWidth = 1,
}: {
  className?: string;
  inner?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} fill="none" stroke="currentColor">
      <polygon points={STAR_OUTER} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      {inner && (
        <polygon points={STAR_INNER} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

/** Circular text badge that turns slowly around a zellige star. */
export function RotatingBadge({
  text,
  className,
  tone = "light",
}: {
  text: string;
  className?: string;
  tone?: Tone;
}) {
  const id = `badge-${text.length}-${text.charCodeAt(0)}`;
  const color = tone === "light" ? "text-ivory" : "text-fes";
  return (
    <div
      className={cn(
        "relative aspect-square rounded-full",
        tone === "light" && "glass-dark",
        color,
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text
          className="fill-current uppercase"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          <textPath href={`#${id}`} startOffset="0" textLength={488} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <ZelligeStar
        className={cn(
          "absolute inset-[30%]",
          tone === "light" ? "text-brass-light" : "text-brass-ink",
        )}
      />
    </div>
  );
}

/** Thin brass hairline with a star in the middle. */
export function StarDivider({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)} aria-hidden>
      <span className="hairline w-16 md:w-24" />
      <ZelligeStar
        className={cn("h-5 w-5", tone === "light" ? "text-brass-light" : "text-brass")}
        inner={false}
      />
      <span className="hairline w-16 md:w-24" />
    </div>
  );
}
