import { translations, type Language } from "@/data/site";

export function Process({ lang }: { lang: Language }) {
  const t = translations[lang].process;

  return (
    <section className="page pb-16 md:pb-24">
      <h2 className="text-2xl font-medium leading-8 tracking-[-0.01em]">{t.title}</h2>
      <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step) => (
          <li key={step.title}>
            <h3 className="bpmn-task h-12 w-fit px-4 text-[15px] font-medium">{step.title}</h3>
            <p className="mt-3 text-[15px] leading-6 text-secondary">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
