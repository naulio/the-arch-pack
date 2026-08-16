import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * En-tête des pages intérieures.
 *
 * Le hero cinématique est réservé à l'accueil : ailleurs, une lueur basse
 * suffit à rappeler l'Arche sans refaire la scène à chaque page.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Actions ou informations complémentaires, sous le chapeau. */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "grain relative isolate overflow-hidden border-b border-line",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(96% 140% at 50% -28%, #fffdf6 0%, #f7f2e5 34%, #f0e9d9 70%, #f6f2e8 100%)",
        }}
      />
      <div
        aria-hidden
        className="animate-slow-drift absolute -inset-x-1/4 -top-1/2 -z-10 h-full opacity-60"
        style={{
          background:
            "radial-gradient(40% 50% at 50% 100%, rgba(151,118,47,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="container-page pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="display mt-5 max-w-3xl text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem]">
            {title}
          </h1>
        </Reveal>

        {lead && (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
              {lead}
            </p>
          </Reveal>
        )}

        {children && <Reveal delay={0.18}>{children}</Reveal>}
      </div>
    </header>
  );
}
