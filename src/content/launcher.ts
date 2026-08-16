/**
 * Contenu de la page launcher.
 *
 * Chaque affirmation ci-dessous est vérifiable dans le launcher lui-même
 * (`play.bat`, `play.ps1`) ou dans le manifeste public `pack.json`. Ce qui
 * relève de la recommandation est présenté comme tel, jamais comme une
 * garantie.
 */

import type { ComponentType } from "react";
import {
  FileText,
  Boxes,
  KeyRound,
  RefreshCw,
  Play,
  Fingerprint,
  FolderCog,
  EyeOff,
} from "lucide-react";
import { GithubIcon } from "@/components/brand/BrandIcons";

/** lucide et les logos de marque partagent la même signature d'appel. */
type Glyph = ComponentType<{ className?: string }>;

/* ------------------------------------------------------------------ *
 *  Ce que fait le launcher, dans l'ordre
 * ------------------------------------------------------------------ */

export type LauncherStep = {
  icon: Glyph;
  title: string;
  body: string;
};

export const LAUNCHER_CHAIN: LauncherStep[] = [
  {
    icon: FileText,
    title: "Il lit le manifeste",
    body:
      "Le launcher télécharge pack.json, le fichier qui décrit la version du pack, ses archives et leurs empreintes. C'est ce document qui décide de tout le reste — et il est public.",
  },
  {
    icon: Boxes,
    title: "Il prépare le moteur",
    body:
      "Le lancement de Minecraft est confié à portablemc, un lanceur en ligne de commande open source. Son archive est vérifiée par empreinte SHA-256 avant d'être dépliée.",
  },
  {
    icon: KeyRound,
    title: "Il vous connecte à Microsoft",
    body:
      "La connexion passe par la procédure officielle : un code s'affiche, vous le saisissez sur microsoft.com/link. Le launcher ne voit jamais votre mot de passe et n'en stocke aucun.",
  },
  {
    icon: RefreshCw,
    title: "Il met le pack à jour",
    body:
      "Les archives sont comparées au manifeste. Si rien n'a changé, rien n'est téléchargé. Sinon, seuls les fichiers dont l'empreinte diffère sont réécrits — pas les 340 mods à chaque fois.",
  },
  {
    icon: Play,
    title: "Il installe et lance",
    body:
      "Minecraft, NeoForge et, si besoin, Java sont installés dans le dossier du launcher. Puis le jeu démarre. Les lancements suivants sautent directement à cette étape.",
  },
];

/* ------------------------------------------------------------------ *
 *  Transparence
 *
 *  Aucune promesse invérifiable. Chaque point renvoie à quelque chose
 *  que le visiteur peut aller regarder lui-même.
 * ------------------------------------------------------------------ */

export type TrustPoint = {
  icon: Glyph;
  title: string;
  body: string;
};

export const TRUST_POINTS: TrustPoint[] = [
  {
    icon: FileText,
    title: "Un seul fichier, et il est lisible",
    body:
      "Vous ne téléchargez que play.bat : environ 2,5 Ko de texte. Ouvrez-le dans le Bloc-notes avant de l'exécuter, tout y est en clair, commentaires compris. Il ne fait qu'une chose : récupérer le launcher et le lancer.",
  },
  {
    icon: GithubIcon,
    title: "Tout vient du même endroit public",
    body:
      "Le launcher, le moteur, les mods et les configurations sont publiés sur une seule release GitHub, consultable sans compte. Aucun fichier ne vient d'un hébergeur anonyme ou d'un raccourcisseur de liens.",
  },
  {
    icon: Fingerprint,
    title: "Chaque fichier est vérifié avant d'être écrit",
    body:
      "Les archives et le moteur sont contrôlés par empreinte SHA-256, et chaque fichier extrait par empreinte SHA-1. Une archive qui ne correspond pas au manifeste est rejetée au lieu d'être installée.",
  },
  {
    icon: KeyRound,
    title: "La connexion est celle de Microsoft",
    body:
      "Pas de formulaire maison, pas de mot de passe saisi dans le launcher. Vous validez sur une page Microsoft, et c'est le jeton officiel qui est utilisé ensuite.",
  },
  {
    icon: FolderCog,
    title: "Rien n'est installé dans le système",
    body:
      "Tous les chemins sont relatifs au dossier du launcher : Minecraft, NeoForge, Java et le pack y restent. Pas d'entrée de registre, pas de service, pas de dossier caché ailleurs. Supprimer le dossier suffit à tout désinstaller.",
  },
  {
    icon: EyeOff,
    title: "Aucune donnée collectée",
    body:
      "Le launcher ne transmet rien : pas de statistiques, pas d'identifiant machine, pas de télémétrie. Il télécharge des fichiers depuis GitHub et parle à Microsoft pour vous connecter. C'est tout.",
  },
];

/**
 * Le point qu'on ne peut pas présenter comme un avantage — et qu'il serait
 * malhonnête de taire. C'est la première question que se pose quelqu'un qui
 * lance un .bat téléchargé.
 */
export const SMARTSCREEN_NOTE = {
  title: "Windows va afficher un avertissement. C'est normal, voici pourquoi.",
  body:
    "Le launcher n'est pas signé par un certificat d'éditeur — ces certificats coûtent plusieurs centaines d'euros par an, et ce serveur est un projet d'amateur. Windows SmartScreen affiche donc « Windows a protégé votre ordinateur » au premier lancement. Ce message ne veut pas dire qu'un problème a été détecté : il veut dire que le fichier n'a pas de signature reconnue.",
  action:
    "Si vous préférez ne pas passer outre, c'est un choix légitime. Le contenu du fichier est lisible en clair et les empreintes des archives sont publiées ci-dessous : vous pouvez tout contrôler avant de décider.",
} as const;

/* ------------------------------------------------------------------ *
 *  Configuration
 *
 *  Ce qui relève du fait est affirmé, ce qui relève du conseil est
 *  explicitement un conseil.
 * ------------------------------------------------------------------ */

export type Requirement = {
  label: string;
  value: string;
  note?: string;
};

export const REQUIREMENTS: Requirement[] = [
  {
    label: "Système",
    value: "Windows 10 ou 11",
    note: "Le launcher est un script PowerShell avec une interface Windows. macOS et Linux ne sont pas pris en charge pour l'instant.",
  },
  {
    label: "Compte",
    value: "Minecraft Java Edition",
    note: "Un compte Microsoft possédant Java Edition. Les comptes non officiels ne sont pas gérés.",
  },
  {
    label: "Mémoire",
    value: "16 Go recommandés",
    note: "Le launcher réserve par défaut la moitié de votre mémoire, bornée entre 4 et 10 Go. Réglable à tout moment depuis sa fenêtre.",
  },
  {
    label: "Espace disque",
    value: "≈ 5 Go",
    note: "Ordre de grandeur : le pack, Minecraft, NeoForge et Java réunis, avant vos mondes et vos captures.",
  },
  {
    label: "Réseau",
    value: "≈ 1,2 Go au premier lancement",
    note: "Les lancements suivants ne téléchargent que ce qui a changé — souvent rien du tout.",
  },
];

/* ------------------------------------------------------------------ *
 *  Installation
 * ------------------------------------------------------------------ */

export const INSTALL_STEPS: { title: string; body: string }[] = [
  {
    title: "Créez un dossier dédié",
    body:
      "Par exemple « The Arch » dans vos documents. Le launcher installe tout à côté de lui : un dossier vide évite de mélanger le pack avec autre chose.",
  },
  {
    title: "Placez-y play.bat, puis double-cliquez",
    body:
      "C'est le seul fichier à télécharger. Il récupère le launcher, prépare le moteur et ouvre la fenêtre d'installation.",
  },
  {
    title: "Passez l'avertissement Windows",
    body:
      "Au premier lancement : « Informations complémentaires », puis « Exécuter quand même ». Voir l'explication plus haut si vous voulez d'abord vérifier le fichier.",
  },
  {
    title: "Connectez votre compte Microsoft",
    body:
      "Le launcher affiche un code et copie l'adresse à ouvrir. Vous validez sur la page Microsoft, la fenêtre reprend la main toute seule.",
  },
  {
    title: "Laissez tourner le premier téléchargement",
    body:
      "Environ 1,2 Go, plus Minecraft et Java. C'est la seule fois. Ensuite, le lancement prend quelques secondes.",
  },
];

/* ------------------------------------------------------------------ *
 *  Options avancées, telles qu'elles existent dans le launcher
 * ------------------------------------------------------------------ */

export const LAUNCHER_FLAGS: { flag: string; effect: string }[] = [
  { flag: "-Repair", effect: "Revalide et réinstalle tous les fichiers du pack." },
  { flag: "-Offline", effect: "Lance le jeu sans vérifier les mises à jour." },
  { flag: "-UpdateOnly", effect: "Met le pack à jour puis s'arrête, sans lancer le jeu." },
  { flag: "-NoUi", effect: "Tout en console, sans interface — pour diagnostiquer." },
];

/* ------------------------------------------------------------------ *
 *  Questions fréquentes
 * ------------------------------------------------------------------ */

export type FaqItem = { q: string; a: string };

export const LAUNCHER_FAQ: FaqItem[] = [
  {
    q: "Pourquoi un launcher maison plutôt qu'un lanceur connu ?",
    a: "Parce que le pack n'est pas publié sur une plateforme : il est assemblé pour ce serveur. Le launcher garantit que tout le monde tourne exactement sur la même version, met à jour sans réinstallation et n'oblige personne à recopier un dossier de mods à la main. C'est aussi ce qui permet de corriger un mod cassé en une soirée sans que personne ait à faire quoi que ce soit.",
  },
  {
    q: "Est-ce que ça touche à mon installation de Minecraft ?",
    a: "Non. Le launcher installe sa propre copie de Minecraft dans son dossier, avec son propre profil et ses propres réglages. Votre lanceur officiel, vos mondes et vos autres modpacks ne sont ni lus ni modifiés.",
  },
  {
    q: "Faut-il posséder Minecraft ?",
    a: "Oui — Minecraft: Java Edition, avec un compte Microsoft. Le launcher passe par la connexion officielle et ne propose aucune alternative.",
  },
  {
    q: "Comment se font les mises à jour ?",
    a: "Toutes seules, à chaque lancement. Le launcher relit le manifeste, compare les empreintes et ne retélécharge que ce qui a bougé. Vos réglages personnels — mémoire allouée, emplacement du jeu — vivent dans un fichier séparé qui n'est jamais écrasé par une mise à jour.",
  },
  {
    q: "Mon antivirus bloque le lancement.",
    a: "Cela arrive avec les scripts non signés qui téléchargent des fichiers, c'est un comportement que les antivirus surveillent légitimement. Autorisez le dossier du launcher dans les exclusions de votre antivirus. Si vous préférez ne pas le faire, ne forcez pas : mieux vaut ne pas jouer que désactiver sa protection.",
  },
  {
    q: "Puis-je vérifier les fichiers moi-même ?",
    a: "Oui, et c'est encouragé. Les empreintes SHA-256 publiées sur cette page viennent du manifeste public. Dans PowerShell, la commande Get-FileHash -Algorithm SHA256 sur une archive téléchargée doit rendre exactement la même valeur.",
  },
  {
    q: "Où sont mes mondes et mes captures d'écran ?",
    a: "Dans le sous-dossier du jeu, à côté du launcher. Vous pouvez déplacer l'ensemble ailleurs depuis la fenêtre du launcher : il retient l'emplacement et n'a aucun chemin en dur.",
  },
  {
    q: "Et sur macOS ou Linux ?",
    a: "Pas pour l'instant. Le launcher s'appuie sur PowerShell et sur l'interface graphique de Windows. Le pack, lui, n'a rien de spécifique à Windows — c'est l'outil d'installation qui manque, pas le contenu.",
  },
];
