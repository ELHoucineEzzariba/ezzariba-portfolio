"use client";

import { motion } from "motion/react";
import { Reveal, SectionTitle } from "@/components/Reveal";
import { translations, type Language } from "@/data/site";

export function Skills({ lang }: { lang: Language }) {
  const t = translations[lang].skills;

  return (
    <section id="skills" className="on-dark bg-background">
      <div className="page section">
        <SectionTitle>{t.title}</SectionTitle>
        <Reveal><p className="section-text">{t.subtitle}</p></Reveal>
        <dl className="mt-14">
          {t.groups.map((group) => (
            <div key={group.label} className="group grid gap-4 border-t border-line py-6 last:border-b md:grid-cols-[320px_1fr] md:items-center">
              <dt className="font-display text-2xl font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent md:text-3xl">{group.label}</dt>
              <motion.dd initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={{ show: { transition: { staggerChildren: 0.06 } } }} className="flex flex-wrap gap-2">
                {group.value.split(", ").map((item) => (
                  <motion.span
                    key={item}
                    variants={{ hidden: { opacity: 0, scale: 0.6, y: 12 }, show: { opacity: 1, scale: 1, y: 0 } }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="rounded-xl bg-surface px-4 py-2 text-base transition-colors duration-200 hover:bg-accent hover:text-on-accent"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
