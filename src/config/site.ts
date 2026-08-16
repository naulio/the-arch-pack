/**
 * Configuration globale du site.
 *
 * Tout ce qui est susceptible de bouger vit ici et nulle part ailleurs :
 * liens externes, adresse du serveur, chaîne de téléchargement, réseaux.
 * Aucun composant ne doit écrire une URL en dur.
 */

/* ------------------------------------------------------------------ *
 *  Identité
 * ------------------------------------------------------------------ */

export const SITE = {
  name: "The Arch",
  season: "Saison 1",
  fullName: "The Arch — Saison 1",
  /** Phrase d'une ligne, reprise en meta description par défaut. */
  description:
    "SMP Minecraft semi-RP sur modpack maison : 1.21.1, 340 mods, un questbook de 2 806 quêtes écrit à la main. Vous vous réveillez au pied d'une Arche éteinte.",
  /** Utilisé pour les URL canoniques, les métadonnées et l'embed Twitch. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thearch.fr",
  locale: "fr_FR",
  lang: "fr",
} as const;

/* ------------------------------------------------------------------ *
 *  Discord — pas encore ouvert
 *
 *  Le serveur n'existe pas au moment de la mise en ligne. On garde donc
 *  un marqueur explicite plutôt qu'un faux lien : `isDiscordReady` bascule
 *  automatiquement toute l'interface (boutons, cartes, pied de page) dès
 *  que la valeur ci-dessous devient une vraie invitation.
 *
 *  Pour activer : remplacer la constante par l'URL d'invitation, ou
 *  définir NEXT_PUBLIC_DISCORD_INVITE dans l'environnement. Rien d'autre
 *  à modifier dans le reste du code.
 * ------------------------------------------------------------------ */

export const DISCORD_INVITE =
  process.env.NEXT_PUBLIC_DISCORD_INVITE ?? "DISCORD_INVITE_PLACEHOLDER";

export const isDiscordReady = /^https?:\/\//i.test(DISCORD_INVITE);

/* ------------------------------------------------------------------ *
 *  Liens externes
 * ------------------------------------------------------------------ */

export const TWITCH_CHANNEL = "nauliio";

export const LINKS = {
  twitch: `https://twitch.tv/${TWITCH_CHANNEL}`,
  discord: DISCORD_INVITE,
  /** Dépôt de distribution du modpack : manifeste, archives, launcher. */
  github: "https://github.com/naulio/the-arch-pack",
  releases: "https://github.com/naulio/the-arch-pack/releases",
  release: "https://github.com/naulio/the-arch-pack/releases/tag/v1.0.0",
} as const;

/* ------------------------------------------------------------------ *
 *  Serveur
 *
 *  L'adresse n'est pas publique pour l'instant : le launcher ne fixe
 *  aucun serveur de connexion (`joinServer` vaut null dans sa
 *  configuration par défaut). Laisser `null` tant que ce n'est pas le
 *  cas — l'interface affiche alors une mention honnête au lieu d'une
 *  fausse adresse.
 * ------------------------------------------------------------------ */

export const SERVER = {
  address: null as string | null,
  minecraftVersion: "1.21.1",
  loader: "NeoForge 21.1.248",
} as const;

/* ------------------------------------------------------------------ *
 *  Navigation
 * ------------------------------------------------------------------ */

export type NavItem = {
  href: string;
  label: string;
  /** Phrase courte affichée dans le menu mobile. */
  hint: string;
};

export const NAV: NavItem[] = [
  { href: "/smp", label: "La SMP", hint: "Le monde, le Journal, les factions" },
  { href: "/launcher", label: "Le launcher", hint: "Installer et jouer" },
  { href: "/communaute", label: "Communauté", hint: "Twitch, Discord, événements" },
  { href: "/a-propos", label: "À propos", hint: "Qui fait ça, et comment" },
];

/* ------------------------------------------------------------------ *
 *  Créateur
 * ------------------------------------------------------------------ */

export const CREATOR = {
  pseudo: "naulio",
  twitchLogin: TWITCH_CHANNEL,
  /** Ce qu'on peut affirmer sans inventer : la chaîne et le dépôt. */
  role: "Créateur du serveur, du modpack et du launcher",
} as const;
