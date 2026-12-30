import Image from "next/image";
import { Download, FileText } from "lucide-react";
import { SITE, translations, type Language } from "@/data/site";

export function Resume({ lang }: { lang: Language }) {
  const t = translations[lang].resume;

  return (
    <section id="resume" className="border-t border-line">
      <div className="page section grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-20">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-text">{t.subtitle}</p>
          <ol className="mt-8">
            {t.stations.map((station) => (
              <li key={station.title} className="grid gap-x-6 border-t border-line py-4 last:border-b sm:grid-cols-[176px_1fr]">
                <p className="text-sm leading-6 text-muted tabular-nums">{station.period}</p>
                <div>
                  <h3 className="text-base font-medium leading-6">{station.title}</h3>
                  <p className="text-[15px] leading-6 text-secondary">{station.place}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
              {t.pdf}
            </a>
            <a href={SITE.cvWordUrl} download className="btn btn-secondary">
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              {t.word}
            </a>
          </div>
        </div>
        <Image
          src={SITE.cvPreviewUrl}
          alt={t.previewAlt}
          width={1000}
          height={1414}
          className="hidden h-auto w-full self-center rounded-lg border border-line bg-surface shadow-[0_8px_24px_rgb(0_0_0/0.06)] lg:block"
        />
      </div>
    </section>
  );
}
