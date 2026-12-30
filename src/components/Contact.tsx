import { FileText, Mail } from "lucide-react";
import { SITE, translations, type Language } from "@/data/site";

export function Contact({ lang }: { lang: Language }) {
  const t = translations[lang].contact;

  return (
    <section id="contact" className="border-t border-line">
      <div className="page section">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-text">{t.subtitle}</p>
        <p className="mt-8 break-words text-xl font-medium sm:text-2xl">
          <a href={`mailto:${SITE.email}`} className="text-link">{SITE.email}</a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${SITE.email}`} className="btn btn-primary">
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
            {t.email}
          </a>
          <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
            {t.cv}
          </a>
        </div>
      </div>
    </section>
  );
}
