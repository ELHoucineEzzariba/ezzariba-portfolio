import { translations, type Language } from "@/data/site";

export function Skills({ lang }: { lang: Language }) {
  const t = translations[lang].skills;

  return (
    <section id="skills" className="border-t border-line">
      <div className="page section">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-text">{t.subtitle}</p>
        <dl className="mt-10">
          {t.groups.map((group) => (
            <div key={group.label} className="grid gap-x-8 gap-y-1 border-t border-line py-4 last:border-b md:grid-cols-[224px_1fr]">
              <dt className="text-sm leading-7 text-muted">{group.label}</dt>
              <dd className="text-lg leading-7">{group.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
