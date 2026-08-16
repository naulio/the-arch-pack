import { Lock, PenLine } from "lucide-react";
import { JOURNAL_TABS, type JournalTab } from "@/content/smp";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Les dix onglets du Journal de l'Arpenteur, avec leurs volumes réels.
 *
 * L'onglet des Cahiers est volontairement scellé : c'est celui qui porte
 * le lore, et le site n'a pas à raconter la saison à la place du jeu.
 */

// Les classes Tailwind doivent être écrites en entier pour être compilées :
// pas de construction de nom de classe à la volée.
const ACCENT: Record<JournalTab["accent"], { text: string; bar: string }> = {
  arch: { text: "text-arch", bar: "bg-arch/60" },
  gild: { text: "text-gild", bar: "bg-gild/60" },
  oxide: { text: "text-oxide", bar: "bg-oxide/60" },
  mute: { text: "text-mute", bar: "bg-mute/40" },
};

export function JournalTabs({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
        className,
      )}
    >
      {JOURNAL_TABS.map((tab, i) => {
        const accent = ACCENT[tab.accent];
        const closed = tab.status !== undefined;

        return (
          <Reveal key={tab.name} delay={Math.min(i * 0.04, 0.3)} y={14}>
            <li
              className={cn(
                "panel group flex h-full flex-col overflow-hidden p-5 transition-colors duration-500",
                !closed && "hover:border-line-strong",
              )}
            >
              {/* Filet d'accent en haut de carte, révélé au survol. */}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-x-100",
                  accent.bar,
                )}
              />

              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden
                  className={cn("text-lg leading-none", accent.text)}
                >
                  {tab.glyph}
                </span>

                {tab.status === "sealed" && (
                  <span
                    className="flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.14em] text-faint uppercase"
                    title="Cet onglet se découvre en jeu."
                  >
                    <Lock className="size-3" aria-hidden />
                    Scellé
                  </span>
                )}
                {tab.status === "pending" && (
                  <span
                    className="flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.14em] text-faint uppercase"
                    title="Onglet déclaré, écriture en cours."
                  >
                    <PenLine className="size-3" aria-hidden />
                    En cours
                  </span>
                )}
              </div>

              <h3 className="display mt-3 text-xl text-ink">{tab.name}</h3>

              <p className="mt-2 mb-5 text-[0.8125rem] leading-relaxed text-mute">
                {tab.blurb}
              </p>

              <p className="mt-auto flex items-baseline gap-1.5 border-t border-line pt-3 font-mono text-[0.6875rem] tracking-wide text-faint">
                {closed ? (
                  <span>— à découvrir</span>
                ) : (
                  <>
                    <span className={cn("text-sm", accent.text)}>
                      {tab.quests.toLocaleString("fr-FR")}
                    </span>
                    <span>quêtes</span>
                    <span aria-hidden>·</span>
                    <span>{tab.chapters} chapitres</span>
                  </>
                )}
              </p>
            </li>
          </Reveal>
        );
      })}
    </ul>
  );
}
