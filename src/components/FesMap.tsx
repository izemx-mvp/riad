import { useState } from "react";

import { STAR_OUTER } from "@/components/brand";
import { siteName } from "@/config/site";
import { landmarks } from "@/data/fes";
import { useI18n } from "@/i18n/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

const RIAD = { x: 50, y: 46 };
const W = 400;
const H = 300;

/** Stylized, illustrated map of Fès el-Bali (not a GPS map) with walking times. */
export function FesMap({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const [active, setActive] = useState<string | null>(null);
  const sorted = [...landmarks].sort((a, b) => a.minutes - b.minutes);

  const px = (x: number) => (x / 100) * W;
  const py = (y: number) => (y / 100) * H;

  return (
    <div
      className={cn(
        "grid gap-8",
        compact ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1.5fr_1fr]",
        "items-center",
      )}
    >
      <figure className="relative border border-brass/40 bg-ivory-soft p-2 shadow-[0_30px_60px_-40px_oklch(0.235_0.055_264/0.6)]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={t({
            fr: `Plan illustré de Fès el-Bali : le ${siteName} au centre et les principaux sites à pied`,
            en: `Illustrated map of Fès el-Bali: the ${siteName} at the centre and the main sights on foot`,
          })}
          className="block h-auto w-full"
        >
          <defs>
            <pattern id="map-stars" width="40" height="40" patternUnits="userSpaceOnUse">
              <polygon
                points={STAR_OUTER}
                transform="translate(8 8) scale(0.24)"
                fill="none"
                stroke="var(--fes)"
                strokeOpacity="0.06"
                strokeWidth="3"
              />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="var(--sand)" opacity="0.55" />
          <rect width={W} height={H} fill="url(#map-stars)" />
          {/* Medina walls */}
          <path
            d="M18 40 L120 18 L230 22 L330 40 L384 98 L378 210 L330 270 L200 286 L84 268 L26 196 L12 110 Z"
            fill="var(--ivory)"
            stroke="var(--brass)"
            strokeWidth="1.4"
            strokeDasharray="1 0"
            opacity="0.95"
          />
          <path
            d="M18 40 L120 18 L230 22 L330 40 L384 98 L378 210 L330 270 L200 286 L84 268 L26 196 L12 110 Z"
            fill="none"
            stroke="var(--brass)"
            strokeWidth="0.6"
            transform="translate(200 150) scale(0.97) translate(-200 -150)"
            opacity="0.6"
          />
          {/* Oued Fès */}
          <path
            d="M250 0 C 236 60, 280 90, 262 140 S 230 220, 268 300"
            fill="none"
            stroke="var(--zellige)"
            strokeOpacity="0.35"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* lanes (decorative) */}
          <g stroke="var(--fes)" strokeOpacity="0.08" strokeWidth="1" fill="none">
            <path d="M40 60 Q 120 90 200 138 T 360 120" />
            <path d="M60 230 Q 140 170 200 138 T 320 250" />
            <path d="M120 30 Q 160 90 200 138 T 240 280" />
          </g>
          {/* walking paths */}
          {landmarks.map((l) => (
            <line
              key={`p-${l.id}`}
              x1={px(RIAD.x)}
              y1={py(RIAD.y)}
              x2={px(l.map.x)}
              y2={py(l.map.y)}
              stroke={active === l.id ? "var(--brass-ink)" : "var(--fes)"}
              strokeOpacity={active === l.id ? 0.9 : 0.3}
              strokeWidth={active === l.id ? 1.6 : 1}
              strokeDasharray="2 4"
              strokeLinecap="round"
            />
          ))}
          {/* markers */}
          {sorted.map((l, i) => (
            <g
              key={l.id}
              transform={`translate(${px(l.map.x)} ${py(l.map.y)})`}
              onMouseEnter={() => setActive(l.id)}
              onMouseLeave={() => setActive(null)}
            >
              <circle
                r={active === l.id ? 11 : 9}
                fill={active === l.id ? "var(--brass)" : "var(--fes)"}
                className="transition-all"
              />
              <text
                textAnchor="middle"
                dy="3.6"
                fontSize="10"
                fontWeight="700"
                fill={active === l.id ? "var(--fes-deep)" : "var(--ivory)"}
                fontFamily="Manrope, sans-serif"
              >
                {i + 1}
              </text>
            </g>
          ))}
          {/* the riad */}
          <g transform={`translate(${px(RIAD.x) - 16} ${py(RIAD.y) - 16}) scale(0.32)`}>
            <polygon points={STAR_OUTER} fill="var(--fes)" stroke="var(--brass)" strokeWidth="4" />
          </g>
          <text
            x={px(RIAD.x)}
            y={py(RIAD.y) + 30}
            textAnchor="middle"
            fontFamily="Cormorant Garamond, serif"
            fontSize="15"
            fontWeight="600"
            letterSpacing="3"
            fill="var(--fes)"
          >
            {siteName.toUpperCase()}
          </text>
          {/* compass */}
          <g transform="translate(360 262)" fill="none" stroke="var(--brass)" strokeWidth="1">
            <circle r="13" />
            <path d="M0 -10 L3 0 L0 10 L-3 0 Z" fill="var(--brass)" />
            <text
              y="-17"
              textAnchor="middle"
              fontSize="8"
              fill="var(--brass-ink)"
              stroke="none"
              fontFamily="Manrope, sans-serif"
              fontWeight="700"
            >
              N
            </text>
          </g>
        </svg>
        <figcaption className="px-2 pb-1 pt-3 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          {t({
            fr: "Plan illustré — distances à pied depuis le riad",
            en: "Illustrated map — walking distances from the riad",
          })}
        </figcaption>
      </figure>

      <ol className="divide-y divide-brass/25 border-y border-brass/25">
        {sorted.map((l, i) => (
          <li
            key={l.id}
            onMouseEnter={() => setActive(l.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(l.id)}
            onBlur={() => setActive(null)}
            tabIndex={0}
            className={cn(
              "flex items-center gap-4 py-3 transition-colors focus-visible:outline-offset-0",
              active === l.id && "bg-sand/60",
            )}
          >
            <span
              className={cn(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                active === l.id ? "bg-brass text-fes-deep" : "bg-fes text-ivory",
              )}
              aria-hidden
            >
              {i + 1}
            </span>
            <span className="flex-1 font-display text-lg leading-tight text-fes">{t(l.name)}</span>
            <span className="whitespace-nowrap text-sm text-muted-foreground">
              <span className="font-semibold text-fes">{l.minutes}</span> {t(ui.common.walk)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
