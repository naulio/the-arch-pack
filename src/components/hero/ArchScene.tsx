"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { DustCanvas } from "./DustCanvas";

/**
 * Le décor du hero : deux montants de pierre, et rien entre eux.
 *
 * Traité comme une gravure sur parchemin — aplats de pierre, arêtes à
 * l'encre, hachures fines — et non comme une image de jeu. C'est ce qui
 * relie le site au livre de lore sans tomber dans la texture de bois.
 *
 * Dessiné en SVG : aucune image à charger, net sur tous les écrans, et le
 * poids reste celui du balisage.
 *
 * Le parallaxe est piloté par la position de défilement du hero, pas par
 * un écouteur de scroll : Motion lit la valeur sur le thread de
 * composition, la page ne recalcule rien.
 */

/** Le contour d'un montant, réutilisé pour l'aplat, la hachure et l'arête. */
const LEFT_PILLAR =
  "M520 900 534 700 524 560 540 420 532 300 548 170 558 -60 646 -60 636 170 644 300 652 470 646 640 664 780 672 900Z";
const RIGHT_PILLAR =
  "M1080 900 1070 704 1078 556 1060 424 1070 296 1052 172 1042 -60 956 -60 962 172 954 302 946 472 952 642 934 782 926 900Z";

export function ArchScene({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Trois plans, trois vitesses. Le fond bouge peu, le sol beaucoup.
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const groundY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const glow = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Sous prefers-reduced-motion, on ne passe simplement pas la valeur
  // animée : les plans restent à leur position de départ.
  const p = <T,>(v: MotionValue<T>): MotionValue<T> | undefined =>
    reduced ? undefined : v;

  return (
    <div ref={ref} aria-hidden className={className}>
      {/* Le parchemin, éclairé par le bas entre les montants. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(115% 76% at 50% 94%, #fffdf6 0%, #f8f3e7 30%, #efe8d8 58%, #e7dfcb 100%)",
        }}
      />

      {/* Voile atmosphérique très lent — de la profondeur sans mouvement visible. */}
      <div
        className="animate-slow-drift absolute -inset-[10%] opacity-70"
        style={{
          background:
            "radial-gradient(42% 36% at 20% 66%, rgba(151,118,47,0.07) 0%, transparent 70%)," +
            "radial-gradient(36% 30% at 80% 72%, rgba(46,91,85,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Arches lointaines : le Réseau s'étendait au-delà de l'horizon. */}
      <motion.div className="absolute inset-0" style={{ y: p(farY) }}>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full opacity-[0.20]"
        >
          <g fill="#9a8b74">
            <path d="M232 900 236 686 244 640 268 636 272 690 268 900Z" />
            <path d="M330 900 326 690 322 640 346 636 354 686 358 900Z" />
            <path d="M1268 900 1272 712 1278 672 1298 668 1302 716 1298 900Z" />
            <path d="M1352 900 1348 716 1344 668 1364 672 1370 712 1374 900Z" />
          </g>
        </svg>
      </motion.div>

      {/* Les deux montants. */}
      <motion.div className="absolute inset-0" style={{ y: p(archY) }}>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            {/* La pierre s'assombrit vers le pied : le jour vient du haut. */}
            <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cdc0a4" />
              <stop offset="52%" stopColor="#b9ab8b" />
              <stop offset="100%" stopColor="#9e9070" />
            </linearGradient>

            {/* Hachures de graveur, orientées comme un burin. */}
            <pattern
              id="hatch"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(38)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="7"
                stroke="#6b5a44"
                strokeWidth="0.9"
                strokeOpacity="0.3"
              />
            </pattern>

            {/* Le jour qui passe dans l'ouverture. */}
            <radialGradient id="gate" cx="50%" cy="88%" r="58%">
              <stop offset="0%" stopColor="#fffdf4" stopOpacity="0.92" />
              <stop offset="38%" stopColor="#fdf8ea" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#fdf8ea" stopOpacity="0" />
            </radialGradient>

            {/* Le pied des montants se dissout dans la brume au sol. */}
            <linearGradient id="footFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="72%" stopColor="#fff" stopOpacity="1" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0.12" />
            </linearGradient>
            <mask id="footMask">
              <rect x="0" y="0" width="1600" height="900" fill="url(#footFade)" />
            </mask>
          </defs>

          {/* Horizon : ce qui pose les montants au sol. Hors du groupe
              resserré, sinon il se rétrécirait avec eux. */}
          <path
            d="M-200 812 C 340 800, 640 806, 800 802 C 1010 798, 1290 806, 1800 796"
            fill="none"
            stroke="#9a8b74"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />

          <g className="arch-pillars">
          {/* Le seuil : la lumière tient dans l'écart entre les montants. */}
          <motion.ellipse
            cx="800"
            cy="908"
            rx="196"
            ry="360"
            fill="url(#gate)"
            className="animate-light-breathe"
            style={{ opacity: reduced ? 0.75 : glow }}
          />

          <g mask="url(#footMask)">
            {[LEFT_PILLAR, RIGHT_PILLAR].map((d) => (
              <g key={d}>
                <path d={d} fill="url(#stone)" />
                <path d={d} fill="url(#hatch)" />
                <path
                  d={d}
                  fill="none"
                  stroke="#5d4d3a"
                  strokeOpacity="0.6"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Arêtes internes lavées par le jour qui passe entre les deux. */}
            <path
              d="M646 -60 636 170 644 300 652 470 646 640 664 780 672 900"
              fill="none"
              stroke="#fffdf4"
              strokeOpacity="0.75"
              strokeWidth="2.5"
            />
            <path
              d="M956 -60 962 172 954 302 946 472 952 642 934 782 926 900"
              fill="none"
              stroke="#fffdf4"
              strokeOpacity="0.75"
              strokeWidth="2.5"
            />

            {/* Le triple chevron, gravé. Presque invisible — c'est exactement
                ce qu'il est censé être au premier acte. */}
            <g
              stroke="#8a3a26"
              strokeOpacity="0.42"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <path d="M566 392 582 408 566 424" />
              <path d="M588 392 604 408 588 424" />
              <path d="M610 392 626 408 610 424" />
            </g>

            {/* Éclats et fissures : la pierre a deux siècles d'abandon. */}
            <g
              stroke="#6b5a44"
              strokeOpacity="0.35"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M556 240 566 318 552 372" />
              <path d="M600 620 612 690 600 742" />
              <path d="M1000 260 990 340 1004 396" />
              <path d="M1042 600 1030 668 1044 726" />
            </g>
          </g>
          </g>
        </svg>
      </motion.div>

      {/* Poussière dans le jour — devant la pierre, derrière le texte. */}
      <DustCanvas className="absolute inset-0 h-full w-full" />

      {/* Sol : brume claire qui coupe le bas de la scène. */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[38%]"
        style={{
          y: p(groundY),
          background:
            "linear-gradient(to top, #f6f2e8 20%, rgba(246,242,232,0.86) 54%, transparent 100%)",
        }}
      />

      {/* Vignette chaude : ramène l'œil au centre sans salir les bords. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(78% 62% at 50% 46%, transparent 34%, rgba(190,175,146,0.20) 76%, rgba(176,160,128,0.32) 100%)",
        }}
      />

      {/* Raccord avec la section suivante. */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-page" />
    </div>
  );
}
