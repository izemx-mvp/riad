import type { ReactNode } from "react";

import { PageHero } from "@/components/sections";

export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} size="sm" />
      <section className="bg-dawn py-16 md:py-24">
        <div className="container-riad">
          <div className="mx-auto max-w-3xl space-y-10 border border-brass/30 bg-ivory-soft p-7 shadow-[0_40px_80px_-60px_oklch(0.235_0.055_264/0.6)] md:p-14 [&_section+section]:border-t [&_section+section]:border-brass/20 [&_section+section]:pt-10 text-base leading-relaxed text-fes/90 [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:text-fes [&_a]:underline [&_a]:underline-offset-2 [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
