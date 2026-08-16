"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Apparition au défilement.
 *
 * Une seule animation dans tout le site, déclinée par un délai : le
 * contenu monte de quelques pixels en se révélant, une fois, quand il
 * entre dans la vue. Sous prefers-reduced-motion, le composant rend un
 * simple <div> — pas d'animation neutralisée, pas d'animation du tout.
 */

type Props = {
  children: ReactNode;
  /** En secondes. Sert à décaler les éléments d'une même rangée. */
  delay?: number;
  /** Amplitude verticale. 0 pour un fondu pur. */
  y?: number;
  className?: string;
  /** Aligne l'apparition sur l'axe horizontal, pour les colonnes latérales. */
  x?: number;
};

export function Reveal({ children, delay = 0, y = 18, x = 0, className }: Props) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-72px 0px -72px 0px" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
