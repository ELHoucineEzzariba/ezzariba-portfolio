import { FileText, Mail } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/Reveal";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { ShimmerLink } from "@/components/ui/shimmer-link";
import { SITE, translations, type Language } from "@/data/site";

export function Contact({ lang }: { lang: Language }) {
  const t = translations[lang].contact;

  return (
    <section id="contact" className="on-dark relative overflow-hidden bg-background">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_top,#000,transparent_80%)]" aria-hidden="true">
        <FlickeringGrid className="size-full" color="#ff6b35" squareSize={5} gridGap={9} maxOpacity={0.3} flickerChance={0.18} />
      </div>
      <div className="page section relative">
        <SectionTitle className="max-w-[1000px] md:text-[72px]">{t.title}</SectionTitle>
        <Reveal>
          <p className="section-text">{t.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ShimmerLink href={`mailto:${SITE.email}`} background="#ff6b35" shimmerSize="0.12em" borderRadius="12px" className="min-h-14 gap-3 text-base font-semibold text-[#0a102e] sm:text-lg">
              <Mail size={20} aria-hidden="true" />
              {SITE.email}
            </ShimmerLink>
            <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary min-h-14 text-base">
              <FileText size={18} strokeWidth={1.5} aria-hidden="true" />
              {t.cv}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
