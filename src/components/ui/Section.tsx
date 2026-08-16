import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

/**
 * Rythme vertical des pages. Toutes les sections passent par ici, ce qui
 * garantit les mêmes marges et la même largeur de colonne partout.
 */

export function Section({
  children,
  className,
  id,
  tight = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Rapproche la section de la précédente, pour deux blocs solidaires. */
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        tight ? "py-14 sm:py-16" : "py-20 sm:py-28 lg:py-32",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="eyebrow mb-4 flex items-center gap-2.5">
          {align === "center" && <span className="h-px w-6 bg-line-strong" />}
          {eyebrow}
          <span className="h-px flex-1 bg-line-strong" />
        </p>
      )}

      <h2 className="display text-[2rem] sm:text-[2.5rem] lg:text-[3rem]">{title}</h2>

      {lead && (
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">{lead}</p>
      )}
    </Reveal>
  );
}
