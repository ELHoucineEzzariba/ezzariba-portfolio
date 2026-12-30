import { translations, type Language } from "@/data/site";

export function About({ lang }: { lang: Language }) {
  const t = translations[lang].about;

  return (
    <section id="about" className="border-t border-line">
      <div className="page section grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-text">{t.text}</p>
        </div>
        <dl className="self-end">
          {t.facts.map((fact) => (
            <div key={fact.label} className="grid gap-x-6 border-t border-line py-4 last:border-b sm:grid-cols-[128px_1fr]">
              <dt className="text-sm leading-6 text-muted">{fact.label}</dt>
              <dd className="text-[15px] leading-6">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
