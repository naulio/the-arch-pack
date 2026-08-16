import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import type { FaqItem } from "@/content/launcher";

/**
 * Questions fréquentes.
 *
 * Bâti sur <details>/<summary> : le clavier, les lecteurs d'écran et la
 * recherche dans la page fonctionnent sans une ligne de JavaScript, et le
 * contenu reste lisible même si les scripts ne se chargent pas.
 */
export function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <Reveal key={item.q} delay={Math.min(i * 0.04, 0.24)}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-start gap-5 py-6 transition-colors hover:text-arch [&::-webkit-details-marker]:hidden">
              <span className="flex-1 text-[1.0625rem] leading-snug font-medium text-ink transition-colors group-hover:text-arch">
                {item.q}
              </span>
              <Plus
                className="mt-0.5 size-4 shrink-0 text-faint transition-transform duration-300 ease-[var(--ease-out-quint)] group-open:rotate-45 group-hover:text-arch"
                aria-hidden
              />
            </summary>

            <p className="max-w-3xl pb-7 text-[0.9375rem] leading-relaxed text-mute">
              {item.a}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
