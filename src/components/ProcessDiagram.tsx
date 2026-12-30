"use client";

import { Fragment, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { translations, type Lane, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

const lanes: Lane[] = ["user", "app", "model"];

export function ProcessDiagram({ lang }: { lang: Language }) {
  const t = translations[lang].diagram;
  const containerRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const step0 = useRef<HTMLDivElement>(null);
  const step1 = useRef<HTMLDivElement>(null);
  const step2 = useRef<HTMLDivElement>(null);
  const step3 = useRef<HTMLDivElement>(null);
  const step4 = useRef<HTMLDivElement>(null);
  const step5 = useRef<HTMLDivElement>(null);
  const stepRefs = [step0, step1, step2, step3, step4, step5];

  const inView = useInView(containerRef, { amount: 0.2 });
  const [playing, setPlaying] = useState(true);
  const active = inView && playing;

  // Alle Strecken teilen sich Dauer und Start, dadurch wandert fortlaufend ein einziger Lichtpunkt durch den Ablauf.
  const beam = {
    elbow: true,
    pathColor: "#f4f6ff",
    pathOpacity: 0.35,
    pathWidth: 3,
    gradientStartColor: active ? "#ff6b35" : "transparent",
    gradientStopColor: active ? "#ff6b35" : "transparent",
    duration: 3.6,
    delay: 0.3,
    repeat: active ? Infinity : 0,
    repeatDelay: 1.2,
    ease: "linear",
    className: "z-0",
  } as const;

  return (
    <figure className="overflow-hidden rounded-[28px] border border-line bg-background">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-5 py-4">
        <div>
          <p className="font-display text-lg font-semibold leading-6">{t.title}</p>
          <p className="mt-1 text-[13px] leading-5 text-muted">{t.caption}</p>
        </div>
        <button type="button" onClick={() => setPlaying(!playing)} className="choice hidden items-center gap-2 lg:inline-flex">
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {playing ? t.pause : t.play}
        </button>
      </figcaption>

      {/* Ab 1024px: Bahnen wie in BPMN, der Lichtpunkt läuft einmal durch den Ablauf */}
      <div className="hidden lg:block">
        <div ref={containerRef} className="relative grid grid-cols-[40px_64px_repeat(6,minmax(0,1fr))_64px] grid-rows-[repeat(3,104px)]">
          {lanes.map((lane, row) => (
            <Fragment key={lane}>
              <div
                className={cn("flex items-center justify-center border-r border-line bg-surface", row > 0 && "border-t")}
                style={{ gridColumn: 1, gridRow: row + 1 }}
              >
                <span className="rotate-180 text-[13px] text-secondary [writing-mode:vertical-rl]">{t.lanes[lane]}</span>
              </div>
              <div className={cn("border-line", row > 0 && "border-t")} style={{ gridColumn: "2 / -1", gridRow: row + 1 }} />
            </Fragment>
          ))}

          <Fragment key={String(active)}>
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={startRef} toRef={step0} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step0} toRef={step1} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step1} toRef={step2} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step2} toRef={step3} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step3} toRef={step4} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step4} toRef={step5} />
            <AnimatedBeam {...beam} containerRef={containerRef} fromRef={step5} toRef={endRef} />
          </Fragment>

          <div className="z-10 flex items-center justify-center" style={{ gridColumn: 2, gridRow: 1 }}>
            <div ref={startRef} className="bpmn-event" role="img" aria-label={t.start} />
          </div>
          {t.steps.map((step, index) => (
            <div key={step.label} className="z-10 flex items-center px-2" style={{ gridColumn: index + 3, gridRow: lanes.indexOf(step.lane) + 1 }}>
              <div ref={stepRefs[index]} className={cn("bpmn-task h-[68px] w-full font-medium", active && "animate-node")} style={{ animationDelay: `${0.4 + index * 0.51}s` }}>{step.label}</div>
            </div>
          ))}
          <div className="z-10 flex items-center justify-center" style={{ gridColumn: 9, gridRow: 1 }}>
            <div ref={endRef} className="bpmn-event bpmn-event-end" role="img" aria-label={t.end} />
          </div>
        </div>
      </div>

      {/* Darunter: derselbe Ablauf als einfache Liste */}
      <ol className="px-5 py-5 lg:hidden">
        {t.steps.map((step, index) => (
          <li key={step.label} className="relative flex gap-4 pb-5 last:pb-0">
            {index < t.steps.length - 1 && <span className="absolute bottom-0 left-[7px] top-5 w-px bg-ink/25" aria-hidden="true" />}
            <span
              className={cn("mt-0.5 size-[15px] shrink-0 rounded-full bg-surface", index === t.steps.length - 1 ? "border-[3px] border-accent" : "border-[1.5px] border-ink")}
              aria-hidden="true"
            />
            <span className="flex min-w-0 flex-1 items-baseline justify-between gap-4 text-sm leading-5">
              <span>{step.label}</span>
              <span className="shrink-0 text-[13px] text-muted">{t.lanes[step.lane]}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
