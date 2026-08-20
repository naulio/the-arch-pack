"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { DustCanvas } from "./DustCanvas";

/**
 * Le décor du hero : deux montants de pierre, et l'ouverture entre eux.
 *
 * Au chargement, l'Arche est FERMÉE — les deux montants se touchent. Elle
 * s'ouvre au défilement, et c'est ce qui découvre le texte du hero. C'est
 * la situation de départ du jeu jouée à l'écran : « elle s'est refermée
 * derrière vous ».
 *
 * Traité comme une gravure sur parchemin — aplats de pierre, arêtes à
 * l'encre, hachures fines — et non comme une image de jeu. Dessiné en SVG :
 * aucune image à charger, net sur tous les écrans.
 *
 * La progression vient du hero, qui possède le défilement. Motion la lit
 * sans repasser par React : la page ne recalcule rien pendant l'ouverture.
 */

/**
 * Les contours. La face externe est irrégulière — deux siècles
 * d'intempéries — mais la face interne est parfaitement droite : c'est une
 * porte, ses battants doivent joindre.
 */
const LEFT_PILLAR =
  "M520 900 534 700 524 560 540 420 532 300 548 170 558 -60 672 -60 672 900Z";
const RIGHT_PILLAR =
  "M1080 900 1070 704 1078 556 1060 424 1070 296 1052 172 1042 -60 928 -60 928 900Z";

/** Demi-écart entre les faces internes : de quoi fermer exactement. */
const HALF_GAP = 128;

type Props = {
  /** 0 = arrivée sur la page, 1 = hero entièrement défilé. */
  progress: MotionValue<number>;
  className?: string;
};

export function ArchScene({ progress, className }: Props) {
  const reduced = useReducedMotion();

  // L'ouverture se joue sur la première moitié du défilement du hero :
  // au-delà, la scène est ouverte et se contente de suivre la page.
  const openness = useTransform(progress, [0, 0.45], [0, 1], { clamp: true });

  const leftX = useTransform(openness, [0, 1], [HALF_GAP, 0]);
  const rightX = useTransform(openness, [0, 1], [-HALF_GAP, 0]);
  const gateIn = useTransform(openness, [0.1, 1], [0, 1]);

  const farY = useTransform(progress, [0, 1], ["0%", "10%"]);
  const groundY = useTransform(progress, [0, 1], ["0%", "26%"]);

  return (
    <div aria-hidden className={className}>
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
      <motion.div
        className="absolute inset-0"
        style={{ y: reduced ? undefined : farY }}
      >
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

      {/* L'Arche. */}
      <div className="absolute inset-0">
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
            <radialGradient id="gate" cx="50%" cy="86%" r="58%">
              <stop offset="0%" stopColor="#fffdf4" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#fdf8ea" stopOpacity="0.34" />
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
            {/* Le seuil : rien tant que l'Arche est fermée. */}
            <motion.ellipse
              cx="800"
              cy="908"
              rx="196"
              ry="360"
              fill="url(#gate)"
              className="animate-light-breathe"
              style={{ opacity: reduced ? 0.8 : gateIn }}
            />

            <g mask="url(#footMask)">
              {/* Battant gauche */}
              <motion.g style={{ x: reduced ? 0 : leftX }}>
                <path d={LEFT_PILLAR} fill="url(#stone)" />
                <path d={LEFT_PILLAR} fill="url(#hatch)" />
                <path
                  d={LEFT_PILLAR}
                  fill="none"
                  stroke="#5d4d3a"
                  strokeOpacity="0.6"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Arête interne, lavée par le jour qui passe. */}
                <path
                  d="M672 -60 672 900"
                  stroke="#fffdf4"
                  strokeOpacity="0.7"
                  strokeWidth="2.5"
                />
                {/* Le triple chevron, gravé. Presque invisible — c'est
                    exactement ce qu'il est censé être au premier acte. */}
                <g
                  stroke="#8a3a26"
                  strokeOpacity="0.42"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  <path d="M566 236 582 252 566 268" />
                  <path d="M588 236 604 252 588 268" />
                  <path d="M610 236 626 252 610 268" />
                </g>
                <g
                  stroke="#6b5a44"
                  strokeOpacity="0.35"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                >
                  <path d="M556 420 566 498 552 552" />
                  <path d="M600 620 612 690 600 742" />
                </g>
              </motion.g>

              {/* Battant droit */}
              <motion.g style={{ x: reduced ? 0 : rightX }}>
                <path d={RIGHT_PILLAR} fill="url(#stone)" />
                <path d={RIGHT_PILLAR} fill="url(#hatch)" />
                <path
                  d={RIGHT_PILLAR}
                  fill="none"
                  stroke="#5d4d3a"
                  strokeOpacity="0.6"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M928 -60 928 900"
                  stroke="#fffdf4"
                  strokeOpacity="0.7"
                  strokeWidth="2.5"
                />
                <g
                  stroke="#6b5a44"
                  strokeOpacity="0.35"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                >
                  <path d="M1000 260 990 340 1004 396" />
                  <path d="M1042 600 1030 668 1044 726" />
                </g>
              </motion.g>
            </g>
          </g>
        </svg>
      </div>

      {/* Poussière dans le jour — devant la pierre, derrière le texte. */}
      <DustCanvas className="absolute inset-0 h-full w-full" />

      {/* Sol : brume claire qui coupe le bas de la scène. */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[38%]"
        style={{
          y: reduced ? undefined : groundY,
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
    </div>
  );
}
