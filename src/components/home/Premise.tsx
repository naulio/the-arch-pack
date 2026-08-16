import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PREMISE } from "@/content/smp";

/**
 * Le cœur du site : ce que le joueur trouve en arrivant, et les trois
 * questions qui portent la saison. Elles sont posées en jeu dans cet
 * ordre — on les reprend telles quelles, sans y répondre.
 */
export function Premise() {
  return (
    <Section id="le-carnet" className="border-t border-line">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-5">Le Journal de l&apos;Arpenteur</p>

            <h2 className="display text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem]">
              Le carnet appartenait à quelqu&apos;un d&apos;autre.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                Elle était arpenteuse. Elle est partie cartographier les Arches
                mortes, elle a tenu ses notes pendant des années, et elle est
                morte au pied de celle-ci. Vous ramassez son carnet parce
                qu&apos;il est là et que vous n&apos;avez rien d&apos;autre.
              </p>
              <p>
                Ce carnet, c&apos;est le livre de quêtes. Il ne vous explique
                pas les mods : il vous parle à la deuxième personne, en marge,
                comme des notes qu&apos;on relit. Il se trompe parfois. Vous
                vous en apercevrez.
              </p>
              <p className="text-mute">
                2 806 entrées, 97 chapitres, dix onglets. Aucune n&apos;est
                générée automatiquement.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:pt-4">
          <Reveal delay={0.12} x={0}>
            <p className="eyebrow mb-8">Ce que la saison demande</p>
          </Reveal>

          <ol className="space-y-0">
            {PREMISE.questions.map((question, i) => {
              const last = i === PREMISE.questions.length - 1;
              return (
                <Reveal key={question} delay={0.18 + i * 0.1}>
                  <li className="group flex gap-6 border-t border-line py-7 last:border-b">
                    <span
                      aria-hidden
                      className="mt-1 font-mono text-xs tracking-[0.16em] text-faint"
                    >
                      {["I", "II", "III"][i]}
                    </span>
                    <p
                      className={
                        last
                          ? "display text-[1.375rem] text-arch sm:text-[1.625rem]"
                          : "display text-[1.375rem] text-ink sm:text-[1.625rem]"
                      }
                    >
                      {question}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>

          <Reveal delay={0.5}>
            <p className="mt-7 text-sm leading-relaxed text-mute">
              Le jeu répond aux deux premières, chacune à son heure. La
              troisième se pose en fin de saison, et c&apos;est vous qui
              tranchez.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
