import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { cn } from "@/lib/utils";

/** Blendet Inhalt einmal ein, sobald er ins Bild scrollt. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <BlurFade inView direction="up" offset={28} duration={0.6} delay={delay} className={className}>
      {children}
    </BlurFade>
  );
}

/** Abschnittstitel, der Wort für Wort erscheint. */
export function SectionTitle({ children, className }: { children: string; className?: string }) {
  return (
    <TextAnimate key={children} as="h2" by="word" animation="blurInUp" duration={0.5} once className={cn("section-title whitespace-normal", className)}>
      {children}
    </TextAnimate>
  );
}
