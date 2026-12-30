"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Check, Code2, ExternalLink } from "lucide-react";
import { AccessView } from "@/components/AccessView";
import { BorderBeam } from "@/components/ui/border-beam";
import { Safari } from "@/components/ui/safari";
import { featuredProjects, type Project } from "@/data/projects";
import { translations, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

/** Eigene Fläche je Projekt, damit man sie beim Scrollen auseinanderhält. */
const looks: Record<string, string> = {
  clubos: "on-dark bg-[#2447d8] [--accent:#ffffff] [--accent-hover:#e4e9f8] [--secondary:#e2e8ff] [--muted:#d3dcff] [--surface:#3459ec]",
  novalearn: "on-light bg-pop [--accent:#0a102e] [--accent-hover:#1f2a63] [--secondary:#24120a] [--muted:#3d1d0f] [--line:rgb(13_20_51/0.25)] [--surface:#ffd8c8]",
  tactiq: "on-dark bg-[#0b3d2b] [--accent:#31e981] [--accent-hover:#6cf2a6] [--on-accent:#06251a] [--secondary:#c5e3d6] [--muted:#a6cdbc] [--surface:#125a40]",
  novaflow: "on-dark bg-[#0a102e] [--accent:#8ea6ff] [--accent-hover:#b0c1ff]",
};

type CardProps = { project: Project; index: number; progress: MotionValue<number>; lang: Language };

function ProjectCard({ project, index, progress, lang }: CardProps) {
  const t = translations[lang].work;
  const reduced = useReducedMotion();
  const total = featuredProjects.length;
  const scale = useTransform(progress, [index / total, 1], [1, reduced ? 1 : 1 - (total - 1 - index) * 0.035]);

  return (
    <div className="lg:[@media(min-height:740px)]:sticky" style={{ top: 88 + index * 14 }}>
      <motion.article
        style={{ scale }}
        className={cn("relative grid origin-top gap-10 overflow-hidden rounded-[28px] p-6 sm:p-10 lg:min-h-[600px] lg:grid-cols-[400px_1fr] lg:items-center lg:gap-12", looks[project.id])}
      >
        <div>
          <p className="text-sm font-medium text-muted">{project.kind?.[lang]}, {project.status[lang]}</p>
          <h3 className="mt-2 font-display text-5xl font-bold tracking-[-0.04em] md:text-6xl">{project.title}</h3>
          <p className="mt-4 text-lg leading-7">{project.description[lang]}</p>
          <dl className="mt-6 space-y-4 text-[15px] leading-6">
            {([[t.challenge, project.challenge], [t.solution, project.solution], [t.contribution, project.role]] as const).map(([label, text]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="text-secondary">{text?.[lang]}</dd>
              </div>
            ))}
          </dl>
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><ExternalLink size={16} aria-hidden="true" />{t.liveDemo}</a>}
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary"><Code2 size={16} aria-hidden="true" />{t.sourceCode}</a>}
            </div>
          )}
        </div>

        <div className="min-w-0">
          {project.image ? (
            <motion.div
              initial={{ y: 60, rotate: 3 }}
              whileInView={{ y: 0, rotate: 0 }}
              whileHover={{ scale: 1.03, rotate: -1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
              className="relative rounded-xl shadow-[0_24px_60px_rgb(0_0_0/0.35)]"
            >
              <Safari imageSrc={project.image} url={project.liveUrl ? new URL(project.liveUrl).host : undefined} role="img" aria-label={`${t.screenshotOf} ${project.title}`} />
            </motion.div>
          ) : (
            <div className="on-light relative rounded-xl shadow-[0_24px_60px_rgb(0_0_0/0.3)]">
              <AccessView lang={lang} />
              <BorderBeam size={200} duration={9} borderWidth={3} colorFrom="#ff6b35" colorTo="#ffb499" />
            </div>
          )}
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={t.evidence}>
            {project.evidence?.map((item) => (
              <li key={item.de} className="flex items-center gap-2"><Check size={16} className="shrink-0" aria-hidden="true" />{item[lang]}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">{t.stack} {project.stack.join(", ")}</p>
        </div>
      </motion.article>
    </div>
  );
}

/** Karten legen sich beim Scrollen übereinander. */
export function ProjectStack({ lang }: { lang: Language }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="mt-14 space-y-6 lg:space-y-10">
      {featuredProjects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} progress={scrollYProgress} lang={lang} />
      ))}
    </div>
  );
}
