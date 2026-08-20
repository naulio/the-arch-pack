"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Le triple chevron.
 *
 * C'est le motif du monde : il est gravé sur les ruines, il sert de sceau
 * à la Guilde, et il est frappé sur la monnaie. Il tient lieu de logo au
 * projet, ce qui évite d'inventer une marque qui n'existe pas.
 *
 * Avec `draw`, le sceau se trace au trait quand il entre dans la vue —
 * comme une gravure qu'on creuse. C'est la deuxième animation signature du
 * site, après l'ouverture de l'Arche ; elle est réservée aux endroits où
 * le sceau est présenté seul et en grand.
 */

const STROKES = [
  { d: "M3 6.5 8.2 12 3 17.5", faded: 0.4 },
  { d: "M9.9 6.5 15.1 12 9.9 17.5", faded: 0.7 },
  { d: "M16.8 6.5 22 12 16.8 17.5", faded: 1 },
];

type Props = {
  className?: string;
  /** Rend les premiers chevrons plus pâles que le dernier — utile en grand. */
  graded?: boolean;
  /** Trace le sceau à l'entrée dans la vue, une seule fois. */
  draw?: boolean;
  title?: string;
};

export function Chevrons({ className, graded = false, draw = false, title }: Props) {
  const reduced = useReducedMotion();
  const animate = draw && !reduced;

  return (
    <svg
      viewBox="0 0 26 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {STROKES.map((stroke, i) =>
        animate ? (
          <motion.path
            key={stroke.d}
            d={stroke.d}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{
              pathLength: 1,
              opacity: graded ? stroke.faded : 1,
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: 0.12 + i * 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ) : (
          <path
            key={stroke.d}
            d={stroke.d}
            opacity={graded ? stroke.faded : 1}
          />
        ),
      )}
    </svg>
  );
}
