"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, Compass } from "lucide-react";
import { ArchScene } from "@/components/hero/ArchScene";
import { Button } from "@/components/ui/Button";
import { SERVER } from "@/config/site";

/**
 * Hero de la page d'accueil.
 *
 * Le décor est dessiné (aucune image, aucune vidéo) : il se charge avec la
 * page, ne bloque rien, et reste net sur tous les écrans. L'entrée du texte
 * est une seule animation déclinée par un délai — trois lignes qui montent,
 * puis les actions. Sous prefers-reduced-motion, tout est déjà en place.
 */

const stats = [
  { value: "340", label: "mods" },
  { value: "2 806", label: "quêtes" },
  { value: "97", label: "chapitres" },
];

export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 sm:pb-20 lg:min-h-[104svh] lg:pb-28">
      <ArchScene className="absolute inset-0 -z-10" />

      <div className="container-page relative">
        <div className="max-w-3xl">
          <motion.p {...rise(0.05)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Saison 1</span>
            <span className="text-faint" aria-hidden>
              ·
            </span>
            <span>Minecraft {SERVER.minecraftVersion}</span>
            <span className="text-faint" aria-hidden>
              ·
            </span>
            <span>{SERVER.loader}</span>
          </motion.p>

          <motion.h1
            {...rise(0.14)}
            className="display text-ink-gradient mt-6 text-[2.75rem] leading-[1.02] sm:text-[3.75rem] lg:text-[4.75rem]"
          >
            Vous vous réveillez au pied d&apos;une Arche éteinte.
          </motion.h1>

          <motion.p
            {...rise(0.24)}
            className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg"
          >
            Elle s&apos;est refermée derrière vous. Le monde s&apos;appelle
            Aldemar, il est vaste et il est plein de ruines. Au sol, il y a un
            corps — il tient un carnet, et ce carnet devient le vôtre.
          </motion.p>

          <motion.div
            {...rise(0.34)}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button href="/launcher" size="lg">
              <Download className="size-4" aria-hidden />
              Télécharger le launcher
            </Button>
            <Button href="/smp" size="lg" variant="outline">
              <Compass className="size-4" aria-hidden />
              Découvrir la SMP
            </Button>
          </motion.div>

          <motion.dl
            {...rise(0.44)}
            className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-4 border-t border-line pt-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className="display text-2xl text-ink">{s.value}</dd>
                <span className="font-mono text-[0.6875rem] tracking-[0.15em] text-faint uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Indice de défilement — décoratif, il ne remplace aucun lien. */}
      <motion.div
        {...rise(0.7)}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center lg:flex"
      >
        <ArrowDown className="size-4 animate-bounce text-faint" />
      </motion.div>
    </section>
  );
}
