/**
 * Contenu éditorial de la SMP.
 *
 * Tout ce qui est écrit ici vient du dossier de conception du serveur :
 * bible narrative, architecture du questbook, relevés du modpack. Rien
 * n'est extrapolé. Ce qui n'est pas encore décidé est marqué comme tel
 * plutôt qu'inventé.
 *
 * Discipline d'écriture : le site présente la situation de départ et les
 * questions de la saison. Il ne révèle aucune réponse — c'est le jeu qui
 * les donne, dans l'ordre.
 */

import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Cog,
  Sparkles,
  Wheat,
  Flame,
  BookOpen,
  Users,
  Hammer,
  Landmark,
  Map as MapIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ *
 *  Le monde
 * ------------------------------------------------------------------ */

export const PREMISE = {
  /** Accroche du hero. Trois phrases, pas une de plus. */
  hook: [
    "Vous n'êtes pas nés ici.",
    "Vous vous réveillez au pied d'une Arche éteinte. Elle s'est refermée derrière vous.",
    "Au sol, un corps. Il tient un carnet.",
  ],
  world: "Aldemar",
  /** Les trois questions qui structurent la saison. Elles ne sont pas secrètes. */
  questions: [
    "Qu'est-ce qui alimentait les Arches ?",
    "Qu'est-ce qui a éteint le Réseau ?",
    "Peut-on le rallumer — et faut-il le faire ?",
  ],
} as const;

export const TIMELINE: { year: string; label: string; muted?: boolean }[] = [
  { year: "−800", label: "La première Arche est bâtie. Le Réseau commence." },
  { year: "−800 → −200", label: "Âge du Réseau. Aldemar est une seule et même région." },
  { year: "−200", label: "L'Extinction. Toutes les Arches s'éteignent en une nuit." },
  { year: "−40", label: "Une arpenteuse part cartographier les Arches mortes. Elle tient un carnet." },
  { year: "An 0", label: "Vous arrivez.", muted: false },
];

/* ------------------------------------------------------------------ *
 *  Ce qui distingue la SMP
 * ------------------------------------------------------------------ */

export type Pillar = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const PILLARS: Pillar[] = [
  {
    icon: BookOpen,
    title: "Un carnet, pas une liste de tâches",
    body:
      "2 806 quêtes réparties en 97 chapitres et dix onglets. Les descriptions sont des annotations de l'arpenteuse dont vous avez trouvé le carnet — deux lignes en marge qui situent, pas un pavé qui explique le mod.",
  },
  {
    icon: MapIcon,
    title: "Un monde, pas une liste de mods",
    body:
      "Chaque mod du pack a une justification dans le monde avant d'avoir une place dans la progression. Les bornes de téléportation sont des vestiges du Réseau ; la machinerie est de l'ingénierie retrouvée ; les créatures ont un nom local.",
  },
  {
    icon: Users,
    title: "Semi-RP, jamais obligatoire",
    body:
      "Vous pouvez jouer la SMP comme une aventure survie classique et ne jamais dire un mot en jeu. Le décor tient debout tout seul ; ceux qui veulent entrer dedans y trouvent de quoi faire.",
  },
  {
    icon: Hammer,
    title: "Une progression qui tient sur la durée",
    body:
      "Six actes, du feu de camp à l'industrie lourde. Les chapitres se déverrouillent dans l'ordre, sans jamais vous laisser avec une seule quête ouverte : il y en a toujours au moins trois devant vous.",
  },
];

/* ------------------------------------------------------------------ *
 *  Factions
 *
 *  Présentation publique : ce qu'un habitant d'Aldemar en dirait. Les
 *  arcs narratifs et les révélations restent hors du site.
 * ------------------------------------------------------------------ */

export type Faction = {
  icon: LucideIcon;
  name: string;
  role: string;
  body: string;
  accent: "gild" | "arch" | "oxide" | "mute";
};

export const FACTIONS: Faction[] = [
  {
    icon: Landmark,
    name: "La Guilde des Arpenteurs",
    role: "L'administration",
    body:
      "Ce qu'il reste de ceux qui ont bâti le Réseau : une administration têtue qui continue d'émettre des contrats pour des routes qui n'existent plus. Elle paie en Spurs, tient des registres, et forme les nouveaux venus. C'est votre point d'entrée.",
    accent: "gild",
  },
  {
    icon: Cog,
    name: "L'Ordre du Rouage",
    role: "L'ingénierie",
    body:
      "Des mécaniciens qui démontent les ruines pour comprendre comment elles marchaient. Ils ont réinventé la rotation, le convoyage, la fonte. Ils refusent la magie par principe, et le disent fort.",
    accent: "mute",
  },
  {
    icon: Sparkles,
    name: "Le Conservatoire du Tissage",
    role: "La magie",
    body:
      "Ce qui reste des mages. Ils étudient les écoles — feu, glace, foudre, sang, nature — et gardent des archives que personne ne consulte plus. Ils savent des choses sur l'Extinction. Ils n'en disent pas la moitié.",
    accent: "arch",
  },
  {
    icon: Wheat,
    name: "Les Semeurs",
    role: "La vie civile",
    body:
      "Fermiers, brasseurs, boulangers, vignerons. Ils ne cherchent pas à comprendre le passé : ils veulent que le village tienne l'hiver. Ce sont eux qui rendent Aldemar habitable, et eux qui vous nourriront.",
    accent: "gild",
  },
  {
    icon: Flame,
    name: "Les Cendrés",
    role: "Ce qui garde les ruines",
    body:
      "Ils ne parlent pas. On les trouve dans les ruines, et ils y restent. Certains portent encore un insigne de Guilde sous la suie. Personne à Brégance n'aime en parler très longtemps.",
    accent: "oxide",
  },
];

/* ------------------------------------------------------------------ *
 *  Le Journal de l'Arpenteur — structure réelle du questbook
 *
 *  Chiffres relevés sur l'export du questbook du 11 août 2026 :
 *  2 806 quêtes, 97 chapitres, 10 onglets, 0 croisement de liens.
 *  Les onglets tardifs sont volontairement présentés fermés : le site
 *  ne divulgue pas la fin de saison.
 * ------------------------------------------------------------------ */

export type JournalTab = {
  glyph: string;
  name: string;
  chapters: number;
  quests: number;
  blurb: string;
  accent: "arch" | "gild" | "oxide" | "mute";
  /**
   * « sealed » : l'onglet existe mais le site n'en dit rien — il se
   * découvre en jeu. « pending » : l'onglet est déclaré et pas encore
   * écrit, on le dit plutôt que d'afficher un zéro.
   */
  status?: "sealed" | "pending";
};

export const JOURNAL_TABS: JournalTab[] = [
  {
    glyph: "⌂",
    name: "Prologue",
    chapters: 1,
    quests: 16,
    blurb: "Le Seuil. Ouvrir les yeux, ramasser le carnet, tenir la première nuit.",
    accent: "mute",
  },
  {
    glyph: "✤",
    name: "Survie",
    chapters: 2,
    quests: 45,
    blurb: "Le froid, la soif, la faim. Aldemar ne vous laisse pas improviser longtemps.",
    accent: "arch",
  },
  {
    glyph: "✿",
    name: "Vie",
    chapters: 18,
    quests: 505,
    blurb: "La terre, la table, l'auberge. Cuisiner, brasser, planter, tenir une maison.",
    accent: "gild",
  },
  {
    glyph: "⚙",
    name: "Technique",
    chapters: 19,
    quests: 546,
    blurb: "Rotation, convoyage, traitement, industrie lourde. Trois écoles qui se détestent poliment.",
    accent: "mute",
  },
  {
    glyph: "⌂",
    name: "Bâtir",
    chapters: 11,
    quests: 266,
    blurb: "Charpente, mobilier, éclairage, décor. De quoi faire d'un abri un endroit où revenir.",
    accent: "gild",
  },
  {
    glyph: "✦",
    name: "Magie",
    chapters: 14,
    quests: 445,
    blurb: "Les écoles du Conservatoire, les grimoires, les reliques et les parures.",
    accent: "arch",
  },
  {
    glyph: "⚔",
    name: "Voies",
    chapters: 19,
    quests: 582,
    blurb: "Dix spécialisations. Vous en choisissez une, et elle vous suit toute la saison.",
    accent: "oxide",
  },
  {
    glyph: "⛰",
    name: "Exploration",
    chapters: 11,
    quests: 366,
    blurb: "Six climats, des centaines de structures, un bestiaire. L'onglet le plus vaste du carnet.",
    accent: "arch",
  },
  {
    glyph: "✎",
    name: "Cahiers",
    chapters: 2,
    quests: 35,
    blurb: "Les pages de lore. Elles s'ouvrent quand vous avez de quoi les comprendre.",
    accent: "mute",
    status: "sealed",
  },
  {
    glyph: "☰",
    name: "Le Sac",
    chapters: 0,
    quests: 0,
    blurb: "Les touches, les raccourcis, les outils de confort. Aucun blocage, disponible dès le départ.",
    accent: "mute",
    status: "pending",
  },
];

/** Totaux du questbook, relevés sur l'export — pas recalculés à la volée. */
export const JOURNAL_TOTALS = {
  quests: 2806,
  chapters: 97,
  tabs: 10,
  tasks: 3615,
  rewards: 4348,
} as const;

/* ------------------------------------------------------------------ *
 *  Les six actes
 * ------------------------------------------------------------------ */

export type Act = {
  numeral: string;
  title: string;
  line: string;
  icon: LucideIcon;
  /** Les actes tardifs ne sont pas détaillés sur le site. */
  veiled?: boolean;
};

export const ACTS: Act[] = [
  {
    numeral: "P",
    title: "Le Seuil",
    line: "Là où l'Arche s'est refermée. Une nuit à tenir, un carnet à ouvrir.",
    icon: Compass,
  },
  {
    numeral: "I",
    title: "Échouage",
    line: "Feu, pierre, faim, froid. Apprendre qu'il y avait quelqu'un ici avant vous.",
    icon: Flame,
  },
  {
    numeral: "II",
    title: "S'établir",
    line: "Un contrat de Guilde, une Voie à choisir, un village à faire tenir.",
    icon: Wheat,
  },
  {
    numeral: "III",
    title: "Le Rouage",
    line: "La machinerie des anciens, redécouverte pièce par pièce. Il manque quelque chose.",
    icon: Cog,
  },
  {
    numeral: "IV",
    title: "Le Tissage",
    line: "Ce que le Conservatoire étudie depuis deux siècles commence à se voir.",
    icon: Sparkles,
  },
  {
    numeral: "V",
    title: "—",
    line: "Cet acte ne se raconte pas ici.",
    icon: BookOpen,
    veiled: true,
  },
  {
    numeral: "VI",
    title: "—",
    line: "Il se termine sur une décision. Elle vous appartient.",
    icon: BookOpen,
    veiled: true,
  },
];
