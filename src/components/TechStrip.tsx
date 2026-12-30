import { Marquee } from "@/components/ui/marquee";

const tech = ["TypeScript", "React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Firebase", "BPMN 2.0", "Camunda 8", "Google Gemini"];
const business = ["Buchführung", "Vertrieb", "Reporting", "Budgetierung", "Anforderungen", "Prozesse"];

function Row({ items }: { items: string[] }) {
  return items.map((item) => (
    <span key={item} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-bold tracking-[-0.02em] md:text-4xl">
      {item}
      <span className="size-3 rounded-full border-[3px] border-current" />
    </span>
  ));
}

/** Zwei gegenläufige Bänder: Technik und Betriebswirtschaft kreuzen sich. */
export function TechStrip() {
  return (
    <div className="relative z-10 -my-16 h-48 overflow-x-clip md:-my-24 md:h-64" aria-hidden="true">
      <div className="absolute -inset-x-8 top-[70%] -translate-y-1/2 rotate-1 bg-[#2447d8] py-2 text-white md:py-3">
        <Marquee reverse className="[--duration:36s] [--gap:2rem]"><Row items={business} /></Marquee>
      </div>
      <div className="absolute -inset-x-8 top-[36%] -translate-y-1/2 -rotate-2 bg-pop py-2 text-[#0a102e] md:py-3">
        <Marquee className="[--duration:44s] [--gap:2rem]"><Row items={tech} /></Marquee>
      </div>
    </div>
  );
}
