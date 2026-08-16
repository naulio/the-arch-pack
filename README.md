# The Arch — site officiel

Vitrine publique de la SMP Minecraft **The Arch — Saison 1** : le monde, le
questbook, le launcher et la communauté.

Ce dépôt ne contient **que le site**. Le modpack, son manifeste et le launcher
vivent dans le dépôt de distribution
[`naulio/the-arch-pack`](https://github.com/naulio/the-arch-pack), qui n'est pas
modifié par ce projet — le site s'y branche en lecture seule.

---

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # construction de production
npm start          # sert la construction
npx eslint src     # analyse statique
```

Node 20 ou plus récent.

---

## Stack, et pourquoi

| Choix | Raison |
| --- | --- |
| **Next.js 16 (App Router)** | Rendu serveur pour le référencement, génération statique par page, et surtout une route serveur pour parler à l'API Twitch sans exposer de secret au navigateur. |
| **Tailwind CSS 4** | Le système de design tient dans un seul fichier de jetons (`globals.css`). Changer la palette ne demande pas de toucher aux composants. |
| **Motion** | Une seule animation d'apparition, déclinée par un délai, et le parallaxe du hero. Respecte `prefers-reduced-motion` nativement. |
| **lucide-react** | Jeu d'icônes cohérent. Les logos de marque (Twitch, GitHub, Discord) sont posés à la main dans `components/brand/BrandIcons.tsx` : lucide ne les fournit plus, et ajouter une seconde bibliothèque pour trois glyphes n'aurait pas été raisonnable. |

Aucune image n'est chargée : le décor du hero, l'image de partage et le favicon
sont dessinés en SVG ou générés à la construction.

---

## Ce qu'il faut savoir avant de modifier

### Toutes les valeurs mouvantes sont centralisées

`src/config/site.ts` porte les liens, l'adresse du serveur et la navigation.
Aucun composant n'écrit une URL en dur.

### Le Discord n'existe pas encore

`DISCORD_INVITE` vaut `DISCORD_INVITE_PLACEHOLDER`. Tant que ce n'est pas une
URL, `isDiscordReady` est faux et **tout le site bascule** : les boutons
affichent « Discord — bientôt » et sont désactivés, les sections communauté
disent explicitement que le serveur n'est pas ouvert, et le pied de page grise
l'icône.

Le jour de l'ouverture, une seule valeur à changer :

```ts
// src/config/site.ts
export const DISCORD_INVITE =
  process.env.NEXT_PUBLIC_DISCORD_INVITE ?? "https://discord.gg/xxxxxxx";
```

ou, sans toucher au code, la variable `NEXT_PUBLIC_DISCORD_INVITE`.

### L'adresse du serveur Minecraft

`SERVER.address` vaut `null`. Tant que c'est le cas, le site écrit que
l'adresse est communiquée aux joueurs au lieu d'en inventer une. Y mettre une
chaîne l'affiche partout (pied de page, page communauté).

### Les versions ne sont pas recopiées à la main

`src/lib/pack.ts` lit `pack.json` — le manifeste que le launcher lui-même
télécharge — et en extrait la version du pack, la version de Minecraft, le
chargeur, le nombre de mods, les tailles et les empreintes SHA-256.

Résultat : publier une nouvelle version du pack met le site à jour tout seul,
au plus tard une heure après (`revalidate: 3600`). Si GitHub est injoignable au
moment du rendu, un relevé de secours prend le relais et la page le signale
d'elle-même au lieu d'afficher des valeurs fausses sans le dire.

### Le contenu éditorial est séparé du balisage

`src/content/smp.ts` et `src/content/launcher.ts` contiennent les textes.
Discipline appliquée partout : **rien n'est affirmé qui ne soit vérifiable**
dans le manifeste ou dans le launcher, et le site ne dévoile aucune révélation
de la saison — le questbook les donne dans l'ordre, ce n'est pas au site de les
griller.

---

## Variables d'environnement

Voir `.env.example`. Résumé :

| Variable | Effet si absente |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Les URL canoniques pointent sur le domaine par défaut. |
| `NEXT_PUBLIC_DISCORD_INVITE` | Le Discord reste annoncé comme « bientôt ». |
| `TWITCH_CLIENT_ID` / `TWITCH_CLIENT_SECRET` | La carte Twitch s'affiche sans statut de direct. Aucune erreur. |

`TWITCH_CLIENT_SECRET` n'est jamais préfixé `NEXT_PUBLIC_` : il est lu
uniquement dans `src/lib/twitch.ts`, marqué `server-only`. Le navigateur ne
parle qu'à `/api/twitch`, qui ne renvoie que des informations publiques.

---

## Structure

```
src/
├── app/                    pages, route API, plan du site, robots, image de partage
│   ├── page.tsx            accueil
│   ├── smp/                le monde, les factions, la progression, le questbook
│   ├── launcher/           téléchargement, transparence, installation, FAQ
│   ├── communaute/         Twitch, Discord, comment rejoindre
│   ├── a-propos/           le projet, la fabrication, ce que le site collecte
│   └── api/twitch/         statut du direct, côté serveur
├── components/
│   ├── brand/              sceau, signature, logos de services
│   ├── community/          carte Twitch, bouton Discord
│   ├── hero/               décor de l'Arche, poussière
│   ├── home/               sections de la page d'accueil
│   ├── journal/            onglets du questbook
│   ├── launcher/           chaîne d'exécution
│   ├── layout/             en-tête, pied de page, en-tête de page intérieure
│   └── ui/                 bouton, section, apparition, FAQ, champ copiable
├── config/site.ts          liens, serveur, navigation
├── content/                textes éditoriaux
└── lib/                    manifeste, Twitch, formatages, hooks navigateur
```

---

## Accessibilité et performances

- Toutes les animations disparaissent sous `prefers-reduced-motion` — la
  poussière du hero n'est même pas montée.
- La FAQ est bâtie sur `<details>` : clavier, lecteurs d'écran et recherche
  dans la page fonctionnent sans JavaScript.
- Lien d'évitement en tête de page, structure de titres respectée, contrastes
  contrôlés sur la palette parchemin.
- Le canvas du hero s'arrête quand l'onglet passe en arrière-plan et quand la
  section sort de l'écran.
- Polices servies depuis le site (`next/font`) : aucune requête vers un tiers,
  aucun saut de police au chargement.

---

## Mise en ligne

Le site est un projet Next.js standard. Seul point d'attention : la route
`/api/twitch` doit tourner côté serveur — un export purement statique la
désactiverait, et avec elle le statut du direct.

Voir **[`DEPLOIEMENT.md`](./DEPLOIEMENT.md)** pour la marche à suivre complète,
le nom de domaine, et le branchement de l'adresse du serveur Minecraft sur ce
même domaine.

---

## Licence et mentions

Projet indépendant, sans lien avec Mojang Studios ni Microsoft. Minecraft est
une marque de Mojang Studios. Le lancement du jeu s'appuie sur
[portablemc](https://github.com/mindstorm38/portablemc), projet libre
indépendant de ce serveur.
