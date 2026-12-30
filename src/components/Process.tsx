"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Reveal, SectionTitle } from "@/components/Reveal";
import { translations, type Language } from "@/data/site";

export function Process({ lang }: { lang: Language }) {
  const t = translations[lang].process;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="page section">
      <SectionTitle>{t.title}</SectionTitle>
      <div ref={ref} className="relative mt-14">
        <div className="absolute inset-x-0 top-7 hidden h-1 rounded-full bg-raised lg:block" aria-hidden="true" />
        <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-7 hidden h-1 origin-left rounded-full bg-pop lg:block" aria-hidden="true" />
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.12}>
                <h3 className="bpmn-task h-[60px] w-fit px-6 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-5 max-w-[260px] text-base leading-6 text-secondary">{step.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
