import Link from "next/link";
import { Chevrons } from "./Chevrons";
import { SITE } from "@/config/site";

/**
 * Signature du projet : le sceau, le nom, la saison.
 * Le nom est en capitales très espacées — c'est le traitement du titre
 * dans le launcher, on le reprend pour que les deux se répondent.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — accueil`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-paper/70 transition-colors duration-300 group-hover:border-arch/40">
        <Chevrons className="h-3.5 w-auto text-arch transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5" />
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-[0.9375rem] font-semibold tracking-[0.22em] text-ink">
          THE ARCH
        </span>
        <span className="mt-1 font-mono text-[0.5625rem] tracking-[0.2em] text-faint">
          SAISON 1
        </span>
      </span>
    </Link>
  );
}
