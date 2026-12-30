"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { ProjectStack } from "@/components/ProjectStack";
import { Reveal, SectionTitle } from "@/components/Reveal";
import { MagicCard } from "@/components/ui/magic-card";
import { otherProjects } from "@/data/projects";
import { SITE, translations, type Language } from "@/data/site";

type Filter = "all" | "ai" | "data" | "software" | "frontend";

const categoryProjects: Record<Exclude<Filter, "all">, string[]> = {
  ai: ["novavoice"],
  data: ["novavoice", "novacrm", "dexscope"],
  software: ["dexscope", "novachat", "elpolloloco"],
  frontend: ["cinenova", "novadrive", "nova-ai-builder", "speedytl"],
};

const iconLink = "inline-flex size-11 items-center justify-center rounded-xl text-secondary transition-colors hover:bg-raised hover:text-accent";

export function FeaturedProjects({ lang }: { lang: Language }) {
  const t = translations[lang].work;
  const [filter, setFilter] = useState<Filter>("all");
  const visible = otherProjects.filter((project) => filter === "all" || categoryProjects[filter].includes(project.id));

  return (
    <section id="work">
      <div className="page section !pt-0">
        <SectionTitle>{t.title}</SectionTitle>
        <Reveal><p className="section-text">{t.subtitle}</p></Reveal>
        <ProjectStack lang={lang} />

        <div id="projects" className="scroll-mt-28 mt-28 md:mt-40">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] md:text-4xl">{t.more}</h3>
            <div className="-ml-3 flex flex-wrap gap-1 md:ml-0" role="group" aria-label={t.filterLabel}>
              {(Object.keys(t.filters) as Filter[]).map((key) => (
                <button key={key} type="button" onClick={() => setFilter(key)} aria-pressed={filter === key} className="choice">{t.filters[key]}</button>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, index) => (
                <motion.li
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <MagicCard gradientSize={260} gradientFrom="#ff6b35" gradientTo="#2447d8" gradientColor="#ff6b35" gradientOpacity={0.12} className="h-full rounded-2xl [--background:#ffffff]">
                    {project.image && (
                      <div className="m-px overflow-hidden rounded-t-[15px]">
                        <Image src={project.image} alt="" width={640} height={360} className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-xl font-semibold leading-7">{project.title}</h4>
                        <div className="-mr-2 -mt-2 flex">
                          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label={`${project.title}: ${t.liveDemo}`}><ExternalLink size={18} strokeWidth={1.75} /></a>}
                          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label={`${project.title}: ${t.sourceCode}`}><Code2 size={18} strokeWidth={1.75} /></a>}
                        </div>
                      </div>
                      <p className="mt-1 text-[15px] leading-6 text-secondary">{project.description[lang]}</p>
                      <p className="mt-3 text-[13px] leading-5 text-muted">{project.status[lang]}, {project.stack.slice(0, 3).join(", ")}</p>
                    </div>
                  </MagicCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-8 inline-flex min-h-11 items-center gap-1">
            {t.allRepos}<ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
