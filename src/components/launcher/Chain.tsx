import { LAUNCHER_CHAIN } from "@/content/launcher";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * La chaîne d'exécution du launcher, dans son ordre réel.
 *
 * Deux dispositions pour la même donnée : une colonne reliée par un filet
 * (page d'accueil, où elle longe un texte) et une grille (page launcher,
 * où elle occupe toute la largeur).
 */

type Props = {
  layout?: "column" | "grid";
  className?: string;
};

export function Chain({ layout = "column", className }: Props) {
  if (layout === "grid") {
    return (
      <ol className={cn("grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3", className)}>
        {LAUNCHER_CHAIN.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.06} className="bg-page">
            <li className="group h-full p-6 transition-colors duration-500 hover:bg-paper/50 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full border border-line bg-paper text-arch/80">
                  <step.icon className="size-3.5" />
                </span>
                <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-faint">
                  ÉTAPE {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="display mt-4 text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-mute">
                {step.body}
              </p>
            </li>
          </Reveal>
        ))}

        {/* La grille tient sur six cases ; la dernière porte la conclusion. */}
        <Reveal delay={0.36} className="bg-page">
          <li className="flex h-full flex-col justify-center p-6 sm:p-7">
            <p className="display text-lg text-arch">Et c&apos;est tout.</p>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-mute">
              Aucune autre étape, aucun compte à créer, aucune barre
              d&apos;outils à refuser. Le launcher fait ces cinq choses et
              s&apos;efface derrière le jeu.
            </p>
          </li>
        </Reveal>
      </ol>
    );
  }

  return (
    <ol className={cn("relative", className)}>
      <span
        aria-hidden
        className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-arch/30 via-line to-transparent"
      />

      {LAUNCHER_CHAIN.map((step, i) => (
        <Reveal key={step.title} delay={0.06 * i}>
          <li className="relative flex gap-5 pb-9 last:pb-0">
            <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-line bg-paper text-arch/80">
              <step.icon className="size-3.5" />
            </span>

            <div className="pt-0.5">
              <h3 className="flex items-baseline gap-2.5 text-[0.9375rem] font-medium text-ink">
                <span className="font-mono text-[0.6875rem] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-mute">
                {step.body}
              </p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
