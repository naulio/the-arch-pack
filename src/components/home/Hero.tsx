"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Download, Compass } from "lucide-react";
import { ArchScene } from "@/components/hero/ArchScene";
import { Button } from "@/components/ui/Button";
import { SERVER } from "@/config/site";
import { useViewportHeight } from "@/lib/browser";

/**
 * Hero de la page d'accueil.
 *
 * On arrive sur une page pleine, Arche fermée. Au défilement, les deux
 * battants s'écartent et découvrent le texte qui se tenait derrière : la
 * page raconte la prémisse au lieu de l'écrire.
 *
 * Mécanique : une section haute de deux écrans, dont le premier est collé.
 * Tant qu'il est collé, le défilement pilote l'ouverture ; ensuite la page
 * reprend son cours normal. L'ouverture est terminée bien avant la fin du
 * collage — on ne retient jamais le visiteur.
 *
 * Sous prefers-reduced-motion, il n'y a ni collage ni ouverture : l'Arche
 * est ouverte et le texte est là, tout de suite.
 */

const stats = [
  { value: "340", label: "mods" },
  { value: "2 806", label: "quêtes" },
  { value: "97", label: "chapitres" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  /*
   * La progression est calculée à la main plutôt que par une mesure
   * d'élément : le hero est le premier bloc de la page, et la distance de
   * collage vaut exactement une hauteur d'écran (section de 200svh, étage
   * collé de 100svh). `scrollY / hauteur d'écran` est donc exact, et ne
   * dépend d'aucune mesure de mise en page susceptible de dériver.
   */
  const { scrollY } = useScroll();
  const viewport = useViewportHeight();
  const scrollYProgress = useTransform(scrollY, [0, viewport], [0, 1], {
    clamp: true,
  });

  // Le bloc « porte fermée » s'efface dès les premiers pixels.
  const sealOut = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // Le texte se découvre du centre vers les bords, au rythme des battants.
  const inset = useTransform(scrollYProgress, [0.05, 0.45], [50, 0], {
    clamp: true,
  });
  const clipPath = useTransform(inset, (v) => `inset(-25% ${v}% -25% ${v}%)`);
  const textIn = useTransform(scrollYProgress, [0.12, 0.42], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.12, 0.5], [22, 0]);

  // Tant que la porte est fermée, le contenu ne doit pas capter les clics.
  const pointer = useTransform(scrollYProgress, (v) =>
    v > 0.3 ? "auto" : "none",
  );

  return (
    <section
      ref={ref}
      className={reduced ? "relative" : "relative h-[200svh]"}
    >
      <div className="grain sticky top-0 flex h-svh items-center overflow-hidden">
        <ArchScene progress={scrollYProgress} className="absolute inset-0" />

        {/* Porte fermée : le sceau, et l'invitation à défiler. */}
        {!reduced && (
          <motion.div
            style={{ opacity: sealOut }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center"
          >
            <p className="eyebrow text-ink-soft">The Arch — Saison 1</p>

            <p className="display max-w-lg text-[1.75rem] text-ink sm:text-[2.125rem]">
              Elle s&apos;est refermée derrière vous.
            </p>

            <span className="mt-6 flex flex-col items-center gap-2 font-mono text-[0.625rem] tracking-[0.18em] text-mute uppercase">
              Faites défiler
              <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
            </span>
          </motion.div>
        )}

        {/* Ce qui se tenait derrière la porte. */}
        <motion.div
          style={
            reduced
              ? undefined
              : { opacity: textIn, y: textY, clipPath, pointerEvents: pointer }
          }
          className="relative z-10 w-full"
        >
          <div className="container-page flex flex-col items-center py-24 text-center">
            <p className="eyebrow flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>Saison 1</span>
              <span className="text-faint" aria-hidden>
                ·
              </span>
              <span>Minecraft {SERVER.minecraftVersion}</span>
              <span className="text-faint" aria-hidden>
                ·
              </span>
              <span>{SERVER.loader}</span>
            </p>

            <h1 className="display text-ink-gradient mt-6 max-w-4xl text-[2.5rem] leading-[1.03] sm:text-[3.5rem] lg:text-[4.5rem]">
              Vous vous réveillez au pied d&apos;une Arche éteinte.
            </h1>

            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
              Le monde s&apos;appelle Aldemar, il est vaste et il est plein de
              ruines. Au sol, il y a un corps — il tient un carnet, et ce carnet
              devient le vôtre.
            </p>

            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button href="/launcher" size="lg">
                <Download className="size-4" aria-hidden />
                Télécharger le launcher
              </Button>
              <Button href="/smp" size="lg" variant="outline">
                <Compass className="size-4" aria-hidden />
                Découvrir la SMP
              </Button>
            </div>

            <dl className="mt-12 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-4 border-t border-line pt-6">
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="display text-2xl text-ink">{s.value}</dd>
                  <span className="font-mono text-[0.6875rem] tracking-[0.15em] text-faint uppercase">
                    {s.label}
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
