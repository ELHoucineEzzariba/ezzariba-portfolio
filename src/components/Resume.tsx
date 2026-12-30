"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { Download, FileText } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/Reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { SITE, translations, type Language } from "@/data/site";

export function Resume({ lang }: { lang: Language }) {
  const t = translations[lang].resume;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="resume" className="bg-raised">
      <div className="page section">
        <SectionTitle>{t.title}</SectionTitle>
        <Reveal><p className="section-text">{t.subtitle}</p></Reveal>
        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_420px] lg:gap-20">
          <ol ref={ref} className="relative space-y-10 pl-10">
            <li className="absolute bottom-2 left-[7px] top-2 w-1 rounded-full bg-ink/10" aria-hidden="true" />
            <li className="absolute bottom-2 left-[7px] top-2 w-1" aria-hidden="true">
              <motion.div style={{ scaleY: progress }} className="size-full origin-top rounded-full bg-pop" />
            </li>
            {t.stations.map((station) => (
              <li key={station.title} className="relative">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                  className="absolute -left-10 top-1 size-[18px] rounded-full border-4 border-pop bg-surface"
                  aria-hidden="true"
                />
                <Reveal>
                  <p className="text-sm leading-6 text-muted tabular-nums">{station.period}</p>
                  <h3 className="font-display text-2xl font-semibold leading-8 tracking-[-0.01em]">{station.title}</h3>
                  <p className="text-base leading-6 text-secondary">{station.place}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.a
              href={SITE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.pdf}
              initial={{ rotate: 6, y: 40 }}
              whileInView={{ rotate: 2, y: 0 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 100, damping: 14 }}
              className="relative hidden overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_rgb(13_20_51/0.2)] lg:block"
            >
              <Image src={SITE.cvPreviewUrl} alt={t.previewAlt} width={1000} height={1414} className="aspect-[1/1.15] w-full object-cover object-top" />
              <BorderBeam size={180} duration={8} borderWidth={3} colorFrom="#ff6b35" colorTo="#2447d8" />
            </motion.a>
            <div className="flex flex-wrap gap-3 lg:mt-10">
              <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><FileText size={16} aria-hidden="true" />{t.pdf}</a>
              <a href={SITE.cvWordUrl} download className="btn btn-secondary"><Download size={16} aria-hidden="true" />{t.word}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
