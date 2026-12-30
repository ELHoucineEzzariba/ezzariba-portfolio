"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Code2, ExternalLink } from "lucide-react";
import { AccessView } from "@/components/AccessView";
import { Safari } from "@/components/ui/safari";
import { featuredProjects, otherProjects, type Project } from "@/data/projects";
import { SITE, translations, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

type Filter = "all" | "ai" | "data" | "software" | "frontend";

const categoryProjects: Record<Exclude<Filter, "all">, string[]> = {
  ai: ["novavoice"],
  data: ["novavoice", "novacrm", "dexscope"],
  software: ["dexscope", "novachat", "elpolloloco"],
  frontend: ["cinenova", "novadrive", "nova-ai-builder", "speedytl"],
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function ProjectVisual({ project, lang, label }: { project: Project; lang: Language; label: string }) {
  if (!project.image) return <AccessView lang={lang} />;
  return (
    <Safari
      imageSrc={project.image}
      url={project.liveUrl ? new URL(project.liveUrl).host : undefined}
      role="img"
      aria-label={`${label} ${project.title}`}
    />
  );
}

export function FeaturedProjects({ lang }: { lang: Language }) {
  const t = translations[lang].work;
  const [activeId, setActiveId] = useState(featuredProjects[0].id);
  const [filter, setFilter] = useState<Filter>("all");
  const active = featuredProjects.find((project) => project.id === activeId) ?? featuredProjects[0];
  const visible = otherProjects.filter((project) => filter === "all" || categoryProjects[filter].includes(project.id));

  return (
    <section id="work" className="border-t border-line">
      <div className="page section">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-text">{t.subtitle}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[208px_1fr] lg:gap-12">
          <div className="grid grid-cols-2 gap-1 self-start sm:grid-cols-4 lg:sticky lg:top-24 lg:grid-cols-1" role="group" aria-label={t.choose}>
            {featuredProjects.map((project) => {
              const selected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  aria-pressed={selected}
                  className={cn("rounded-lg px-3 py-2 text-left transition-colors", selected ? "bg-raised text-ink" : "text-secondary hover:bg-raised/60 hover:text-ink")}
                >
                  <span className="block text-[15px] font-medium leading-6">{project.title}</span>
                  <span className="block text-[13px] leading-5 text-muted">{project.kind?.[lang]}</span>
                </button>
              );
            })}
          </div>

          <article className="min-w-0" aria-live="polite">
            <ProjectVisual key={active.id} project={active} lang={lang} label={t.screenshotOf} />

            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-[28px] font-medium leading-9 tracking-[-0.01em]">{active.title}</h3>
              <p className="text-sm text-muted">{active.status[lang]}</p>
            </div>
            <p className="mt-2 max-w-[640px] text-lg leading-7 text-secondary">{active.description[lang]}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.4fr_1fr] md:gap-8">
              {([[t.challenge, active.challenge], [t.solution, active.solution], [t.contribution, active.role]] as const).map(([label, text]) => (
                <div key={label}>
                  <h4 className="text-sm font-medium leading-5">{label}</h4>
                  <p className="mt-2 text-[15px] leading-6 text-secondary">{text?.[lang]}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label={t.evidence}>
                  {active.evidence?.map((item) => (
                    <li key={item.de} className="flex items-center gap-2 text-sm leading-5 text-secondary">
                      <Check size={16} strokeWidth={1.5} className="shrink-0 text-muted" aria-hidden="true" />
                      {item[lang]}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm leading-5 text-muted">{t.stack} {active.stack.join(", ")}</p>
              </div>
              {(active.liveUrl || active.githubUrl) && (
                <div className="flex flex-wrap gap-3">
                  {active.liveUrl && <a href={active.liveUrl} {...external} className="btn btn-primary"><ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />{t.liveDemo}</a>}
                  {active.githubUrl && <a href={active.githubUrl} {...external} className="btn btn-secondary"><Code2 size={16} strokeWidth={1.5} aria-hidden="true" />{t.sourceCode}</a>}
                </div>
              )}
            </div>
          </article>
        </div>

        <div id="projects" className="mt-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h3 className="text-2xl font-medium leading-8 tracking-[-0.01em]">{t.more}</h3>
            <div className="-ml-3 flex flex-wrap gap-1 md:ml-0" role="group" aria-label={t.filterLabel}>
              {(Object.keys(t.filters) as Filter[]).map((key) => (
                <button key={key} type="button" onClick={() => setFilter(key)} aria-pressed={filter === key} className="choice">{t.filters[key]}</button>
              ))}
            </div>
          </div>

          <ul className="mt-6">
            {visible.map((project) => (
              <li key={project.id} className="flex items-center gap-4 border-t border-line py-4 last:border-b sm:gap-6">
                {project.image && (
                  <Image src={project.image} alt="" width={128} height={80} className="hidden h-20 w-32 shrink-0 rounded-md border border-line object-cover object-top sm:block" />
                )}
                <div className="min-w-0 flex-1">
                  <h4 className="text-base font-medium leading-6">{project.title}</h4>
                  <p className="text-[15px] leading-6 text-secondary">{project.description[lang]}</p>
                  <p className="mt-1 text-[13px] leading-5 text-muted">{project.status[lang]}, {project.stack.slice(0, 3).join(", ")}</p>
                </div>
                <div className="flex shrink-0">
                  {project.liveUrl && <a href={project.liveUrl} {...external} className="inline-flex size-11 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-raised hover:text-ink" aria-label={`${project.title}: ${t.liveDemo}`}><ExternalLink size={16} strokeWidth={1.5} /></a>}
                  {project.githubUrl && <a href={project.githubUrl} {...external} className="inline-flex size-11 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-raised hover:text-ink" aria-label={`${project.title}: ${t.sourceCode}`}><Code2 size={16} strokeWidth={1.5} /></a>}
                </div>
              </li>
            ))}
          </ul>

          <a href={SITE.githubUrl} {...external} className="text-link mt-6 inline-flex min-h-11 items-center gap-1 text-[15px]">
            {t.allRepos}<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
