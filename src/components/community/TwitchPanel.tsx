"use client";

import { useEffect, useState } from "react";
import { Users, RadioTower } from "lucide-react";
import { TwitchIcon } from "@/components/brand/BrandIcons";
import type { TwitchStatus } from "@/lib/twitch";
import { Button } from "@/components/ui/Button";
import { LINKS, TWITCH_CHANNEL, CREATOR } from "@/config/site";
import { cn } from "@/lib/cn";
import { useHostname } from "@/lib/browser";

/**
 * Carte « en direct ».
 *
 * Le statut vient de /api/twitch, qui parle à Twitch côté serveur : aucune
 * clé ne circule ici. Trois états, tous assumés :
 *
 *   — en direct        : lecteur intégré ou aperçu, titre, jeu, spectateurs
 *   — hors ligne       : on le dit, et on renvoie vers la chaîne
 *   — non configuré    : on ne prétend rien sur le direct, on présente la chaîne
 *
 * Le troisième cas est le plus important : sans identifiants d'API, le site
 * ne doit pas afficher « hors ligne » — il n'en sait rien.
 */

type Props = {
  /** « full » ajoute le lecteur Twitch intégré quand la chaîne est en direct. */
  variant?: "compact" | "full";
  className?: string;
};

export function TwitchPanel({ variant = "compact", className }: Props) {
  const [status, setStatus] = useState<TwitchStatus | null>(null);

  // Le lecteur Twitch exige le domaine qui l'intègre. On le lit sur la page :
  // le site fonctionne ainsi en local comme en production sans configuration
  // supplémentaire.
  const parent = useHostname();

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch("/api/twitch", { signal: controller.signal });
        if (!res.ok) return;
        setStatus((await res.json()) as TwitchStatus);
      } catch {
        // Réseau coupé ou route absente : la carte garde son état neutre.
      }
    };

    void load();

    // Un direct commence rarement à la seconde où l'on regarde la page.
    // Deux minutes suffisent largement et ne matraquent pas la route.
    const timer = window.setInterval(() => void load(), 120_000);

    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);

  const live = status?.configured === true && status.live === true;

  return (
    <div className={cn("panel overflow-hidden", className)}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-line bg-paper-2 text-[#a970ff]">
            <TwitchIcon className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">{CREATOR.pseudo}</p>
            <p className="font-mono text-[0.6875rem] tracking-wide text-faint">
              twitch.tv/{TWITCH_CHANNEL}
            </p>
          </div>
        </div>

        <StatusBadge status={status} />
      </div>

      {live && status.configured && status.live ? (
        <div>
          {variant === "full" && parent ? (
            <div className="relative aspect-video w-full bg-black">
              <iframe
                title={`Direct de ${CREATOR.pseudo} sur Twitch`}
                src={`https://player.twitch.tv/?channel=${TWITCH_CHANNEL}&parent=${parent}&muted=true&autoplay=false`}
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 size-full border-0"
              />
            </div>
          ) : (
            status.thumbnail && (
              <a
                href={LINKS.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video w-full overflow-hidden bg-black"
              >
                {/* Miniature servie par le CDN Twitch : son URL change à
                    chaque direct, l'optimiser côté site n'apporterait rien. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={status.thumbnail}
                  alt={`Aperçu du direct : ${status.title}`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-page/80 via-transparent to-transparent" />
              </a>
            )
          )}

          <div className="px-5 py-5 sm:px-6">
            <p className="line-clamp-2 text-[0.9375rem] leading-snug font-medium text-ink">
              {status.title}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mute">
              {status.game && <span>{status.game}</span>}
              <span className="flex items-center gap-1.5">
                <Users className="size-3.5" aria-hidden />
                {status.viewers.toLocaleString("fr-FR")} en train de regarder
              </span>
            </p>

            <Button href={LINKS.twitch} external className="mt-5 w-full sm:w-auto">
              <TwitchIcon className="size-4" />
              Regarder le direct
            </Button>
          </div>
        </div>
      ) : (
        <div className="px-5 py-6 sm:px-6">
          <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
            Les sessions de jeu, les chantiers du serveur et les soirées
            d&apos;événement passent en direct sur la chaîne. C&apos;est
            l&apos;endroit le plus simple pour voir à quoi ressemble vraiment la
            SMP avant d&apos;y entrer.
          </p>

          <Button
            href={LINKS.twitch}
            external
            variant="outline"
            className="mt-5 w-full sm:w-auto"
          >
            <TwitchIcon className="size-4" />
            Voir la chaîne
          </Button>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: TwitchStatus | null }) {
  // Tant qu'on ne sait pas, on n'affiche rien plutôt qu'un état par défaut
  // qui serait faux la moitié du temps.
  if (!status || !status.configured) return null;

  if (status.live) {
    return (
      <span className="flex items-center gap-2 rounded-full border border-oxide/40 bg-oxide/10 px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.16em] text-oxide uppercase">
        <span className="animate-pulse-dot size-1.5 rounded-full bg-oxide" aria-hidden />
        En direct
      </span>
    );
  }

  return (
    <span className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.16em] text-faint uppercase">
      <RadioTower className="size-3" aria-hidden />
      Hors ligne
    </span>
  );
}
