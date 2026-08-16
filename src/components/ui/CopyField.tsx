"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Valeur technique copiable — une empreinte, une commande, une adresse.
 *
 * La valeur reste sélectionnable à la main : le bouton est un raccourci,
 * pas le seul moyen de récupérer le texte.
 */

type Props = {
  value: string;
  /** Affichage abrégé ; la copie porte toujours sur la valeur complète. */
  display?: string;
  label?: string;
  className?: string;
};

export function CopyField({ value, display, label, className }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Presse-papiers refusé (contexte non sécurisé, permission) :
      // le texte reste sélectionnable, on n'affiche pas de faux succès.
    }
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border border-line bg-page/60 px-3 py-2",
        className,
      )}
    >
      <code className="min-w-0 flex-1 truncate font-mono text-[0.6875rem] text-ink-soft">
        {display ?? value}
      </code>

      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-md p-1.5 text-faint transition-colors hover:bg-white/5 hover:text-arch"
        aria-label={
          copied ? "Copié" : `Copier${label ? ` ${label}` : " la valeur"}`
        }
      >
        {copied ? (
          <Check className="size-3.5 text-arch" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
      </button>

      {/* Retour vocal pour les lecteurs d'écran, sans déplacer la mise en page. */}
      <span aria-live="polite" className="sr-only">
        {copied ? "Copié dans le presse-papiers." : ""}
      </span>
    </div>
  );
}
