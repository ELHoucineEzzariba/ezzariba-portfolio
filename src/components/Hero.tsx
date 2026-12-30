"use client";

import { ArrowDown, FileText } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { ShimmerLink } from "@/components/ui/shimmer-link";
import { WordRotate } from "@/components/ui/word-rotate";
import { ProcessDiagram } from "@/components/ProcessDiagram";
import { TiltPortrait } from "@/components/TiltPortrait";
import { SITE, translations, type Language } from "@/data/site";

export function Hero({ lang }: { lang: Language }) {
  const t = translations[lang].hero;

  return (
    <section className="on-dark relative overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 h-[760px] [mask-image:linear-gradient(to_bottom,#000_30%,transparent)]" aria-hidden="true">
        <FlickeringGrid className="size-full" color="#5b7cff" squareSize={5} gridGap={9} maxOpacity={0.32} flickerChance={0.18} />
      </div>
      <div className="page relative pb-24 pt-28 md:pb-40 md:pt-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-20">
          <BlurFade direction="up" offset={24} duration={0.7}>
            <h1 className="font-display text-[44px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[64px] lg:text-[80px]">
              <span className="sr-only">{t.title}</span>
              <span aria-hidden="true">
                {t.titleLead}
                <WordRotate key={lang} words={t.rotating} duration={2400} className="text-pop" />
              </span>
            </h1>
            <p className="mt-6 max-w-[576px] text-lg leading-7 text-secondary md:text-xl md:leading-8">{t.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ShimmerLink href="#work" background="#ff6b35" shimmerColor="#ffffff" shimmerSize="0.12em" borderRadius="12px" className="min-h-12 gap-2 text-base font-semibold text-[#0a102e]">
                {t.ctaPrimary}
                <ArrowDown size={18} aria-hidden="true" />
              </ShimmerLink>
              <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary min-h-12 text-base">
                <FileText size={18} strokeWidth={1.5} aria-hidden="true" />
                {t.ctaSecondary}
              </a>
            </div>
          </BlurFade>
          <BlurFade direction="up" offset={24} duration={0.7} delay={0.15}>
            <TiltPortrait alt={t.portraitAlt} />
          </BlurFade>
        </div>
        <BlurFade inView direction="up" offset={40} duration={0.7} className="mt-16 md:mt-20">
          <ProcessDiagram lang={lang} />
        </BlurFade>
      </div>
    </section>
  );
}
