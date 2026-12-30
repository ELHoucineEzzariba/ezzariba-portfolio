import { Reveal, SectionTitle } from "@/components/Reveal";
import { StationGlobe } from "@/components/StationGlobe";
import { NumberTicker } from "@/components/ui/number-ticker";
import { translations, type Language } from "@/data/site";

export function About({ lang }: { lang: Language }) {
  const t = translations[lang].about;

  return (
    <section id="about">
      <div className="page section !pt-40 md:!pt-52">
        <SectionTitle>{t.title}</SectionTitle>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_520px] lg:gap-16">
          <div className="flex flex-col justify-between gap-12">
            <Reveal><p className="max-w-[560px] text-xl leading-8 text-secondary">{t.text}</p></Reveal>
            <dl className="grid grid-cols-3 gap-4 sm:gap-6">
              {t.stats.map((stat, index) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm leading-5 text-secondary sm:text-base">{stat.label}</dt>
                  <dd><NumberTicker value={stat.value} delay={index * 0.15} className="font-display text-6xl font-bold normal-nums tracking-[-0.04em] text-accent md:text-8xl" /></dd>
                </div>
              ))}
            </dl>
            <Reveal>
              <dl>
                {t.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[128px_1fr]">
                    <dt className="text-sm leading-6 text-muted">{fact.label}</dt>
                    <dd className="text-base leading-6">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal className="on-dark self-start rounded-[28px] bg-background p-5 sm:p-8">
            <StationGlobe lang={lang} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
