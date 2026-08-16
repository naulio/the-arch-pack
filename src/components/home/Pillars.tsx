import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/content/smp";

/**
 * Quatre raisons de rester. Pas dix : quatre qu'on peut réellement
 * défendre, chacune adossée à une décision de conception du serveur.
 */
export function Pillars() {
  return (
    <Section id="pourquoi" className="border-t border-line bg-sand/40">
      <SectionHeading
        eyebrow="Ce qui change"
        title="Ce n'est pas un serveur avec des mods dessus."
        lead="Le pack a été assemblé pour raconter quelque chose. Chaque mod devait d'abord avoir une raison d'exister dans le monde avant d'avoir une place dans la progression."
      />

      <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {PILLARS.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.07} className="bg-page">
            <li className="group relative h-full p-7 transition-colors duration-500 hover:bg-paper/50 sm:p-9">
              <pillar.icon
                className="size-5 text-arch/80 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5"
                aria-hidden
              />

              <h3 className="display mt-5 text-[1.375rem] text-ink">
                {pillar.title}
              </h3>

              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                {pillar.body}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
