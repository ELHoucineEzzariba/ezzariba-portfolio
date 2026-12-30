"use client";

import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProcessDiagram } from "@/components/ProcessDiagram";
import { SITE, translations, type Language } from "@/data/site";

export function Hero({ lang }: { lang: Language }) {
  const t = translations[lang].hero;

  return (
    <section className="page pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
        <BlurFade direction="up" blur="4px">
          <h1 className="max-w-[720px] text-balance text-[40px] font-medium leading-[1.06] tracking-[-0.025em] lg:text-[64px]">{t.title}</h1>
          <p className="mt-6 max-w-[576px] text-lg leading-7 text-secondary">{t.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              {t.ctaPrimary}
              <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
              {t.ctaSecondary}
            </a>
          </div>
        </BlurFade>
        <BlurFade direction="up" blur="4px" delay={0.06}>
          <Image
            src="/profile.png"
            alt={t.portraitAlt}
            width={443}
            height={563}
            priority
            className="aspect-[4/5] w-40 rounded-2xl bg-raised object-cover object-top md:w-60 lg:w-64"
          />
        </BlurFade>
      </div>
      <BlurFade direction="up" blur="4px" delay={0.12} className="mt-12 md:mt-16">
        <ProcessDiagram lang={lang} />
      </BlurFade>
    </section>
  );
}
