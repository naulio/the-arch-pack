# Mise en ligne

Deux choses différentes vivent sous le même nom de domaine :

| Quoi | Où ça tourne | Ce que tape le visiteur |
| --- | --- | --- |
| Le site | Un hébergeur web | `thearch.fr` dans un navigateur |
| Le serveur Minecraft | Une machine à vous (VPS ou hébergeur de jeu) | `play.thearch.fr` dans le jeu |

Un hébergeur de site ne peut pas héberger un serveur Minecraft : il ne sert que
du HTTP, et Minecraft parle du TCP brut sur son propre port. En revanche **un
seul nom de domaine suffit pour les deux** — c'est l'objet de la section 3.

---

## 1. Héberger le site

### Recommandé : Vercel

C'est l'hébergeur de Next.js, et le site utilise une route serveur
(`/api/twitch`) qui doit vraiment s'exécuter : Vercel la gère sans configuration.
L'offre Hobby est gratuite et suffit largement pour un projet de ce type.

1. Pousser ce dépôt sur GitHub.
2. [vercel.com](https://vercel.com) → **Add New… → Project** → importer le dépôt.
   Le framework est détecté tout seul, il n'y a rien à régler.
3. **Settings → Environment Variables**, ajouter ce dont vous disposez :

   | Nom | Valeur | Environnements |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://thearch.fr` | Production |
   | `TWITCH_CLIENT_ID` | l'identifiant de votre application Twitch | tous |
   | `TWITCH_CLIENT_SECRET` | le secret de cette application | tous |
   | `NEXT_PUBLIC_DISCORD_INVITE` | l'invitation, **le jour où elle existe** | tous |

4. **Deploy.** Chaque `git push` redéploie ensuite tout seul.

> Le site fonctionne sans aucune de ces variables. Sans les identifiants
> Twitch, la carte du direct s'affiche mais n'annonce pas de statut ; sans
> l'invitation Discord, les boutons restent sur « bientôt ».

### Alternatives

- **Netlify** — même principe, adaptateur Next.js officiel.
- **Cloudflare Pages / Workers** — possible, mais demande l'adaptateur
  `@opennextjs/cloudflare`. À réserver si vous êtes déjà chez Cloudflare.
- **Un VPS avec `npm run build && npm start` derrière un reverse proxy** — le
  plus de contrôle, le plus d'entretien. Utile seulement si vous hébergez déjà
  le serveur Minecraft sur cette machine et voulez tout regrouper.

Un export statique (`output: "export"`) n'est **pas** adapté : il désactiverait
`/api/twitch`, et donc le statut du direct.

---

## 2. Le nom de domaine

À prendre chez n'importe quel registrar — OVH, Porkbun, Gandi, Cloudflare
Registrar. Comptez une dizaine d'euros par an pour un `.fr` ou un `.com`.

Une fois le domaine acheté :

1. Sur Vercel : **Settings → Domains → Add**, saisir `thearch.fr`.
2. Vercel affiche alors les enregistrements DNS exacts à créer (un `A` pour le
   domaine nu, un `CNAME` pour `www`). Recopier **les valeurs affichées à ce
   moment-là** chez le registrar — ne pas se fier à des valeurs trouvées dans un
   tutoriel, elles changent.
3. Le certificat HTTPS est émis automatiquement dans la foulée.
4. Mettre `NEXT_PUBLIC_SITE_URL=https://thearch.fr` et redéployer, pour que les
   URL canoniques et les images de partage pointent au bon endroit.

---

## 3. Brancher le serveur Minecraft sur le même domaine

C'est ce qui permet aux joueurs de taper **`play.thearch.fr`** au lieu d'une
adresse IP — et, surtout, de changer d'hébergeur de jeu plus tard sans que
personne n'ait à modifier quoi que ce soit.

### Cas simple : le serveur écoute sur le port 25565

Un seul enregistrement DNS, chez le registrar :

| Type | Nom | Valeur | TTL |
| --- | --- | --- | --- |
| `A` | `play` | l'IPv4 de votre serveur Minecraft | 300 |

Les joueurs ajoutent `play.thearch.fr`. C'est tout.

### Cas fréquent : le serveur écoute sur un autre port

Beaucoup d'hébergeurs de jeu attribuent un port arbitraire. Un enregistrement
`SRV` évite de faire taper `adresse:port` à tout le monde :

| Type | Nom | Priorité | Poids | Port | Cible |
| --- | --- | --- | --- | --- | --- |
| `SRV` | `_minecraft._tcp.play` | 0 | 5 | votre port | `mc.thearch.fr` |

Avec, à côté, l'enregistrement qui résout la cible :

| Type | Nom | Valeur |
| --- | --- | --- |
| `A` | `mc` | l'IPv4 de votre serveur |

Le joueur tape toujours `play.thearch.fr` : le client Minecraft lit le `SRV` et
trouve le port tout seul.

### Deux pièges à connaître

- **Chez Cloudflare, le nuage doit être gris.** Le proxy Cloudflare ne relaie
  que du HTTP(S). Un enregistrement `play` en nuage orange rend le serveur
  injoignable depuis le jeu. Cliquez sur le nuage pour le passer en
  « DNS only ».
- **`SRV` et `CNAME` ne se mélangent pas.** La cible d'un `SRV` doit être un nom
  qui résout vers une adresse (`A`/`AAAA`), pas un alias.

### Une fois l'adresse en place

Deux fichiers à mettre à jour, l'un ici, l'autre côté launcher :

```ts
// src/config/site.ts — le site cesse d'écrire « communiquée aux joueurs »
export const SERVER = {
  address: "play.thearch.fr",
  ...
};
```

```jsonc
// launcher.json, à côté de play.ps1 dans le dépôt de distribution
{
  "joinServer": "play.thearch.fr"
}
```

Le second est facultatif mais confortable : le launcher passe alors
`--join-server` au moteur, et le jeu se connecte directement au serveur au
lancement, sans passer par la liste des serveurs.

---

## 4. Où héberger le serveur Minecraft lui-même

Ce n'est pas l'objet de ce dépôt, mais l'ordre de grandeur est utile pour
choisir : le pack embarque 340 mods sur NeoForge 1.21.1. Côté serveur, comptez
**8 à 12 Go de mémoire** et un processeur avec de bonnes performances
monocœur — Minecraft reste largement mono-thread sur la logique du monde.

- **VPS** (Hetzner, OVH, Contabo…) : le moins cher au gigaoctet, mais c'est vous
  qui administrez la machine, les sauvegardes et les redémarrages.
- **Hébergeur spécialisé Minecraft** : plus cher, panneau de gestion, sauvegardes
  et redémarrages inclus. Vérifiez qu'ils acceptent un modpack NeoForge de cette
  taille et qu'ils vous donnent une adresse IP fixe — sans IP fixe,
  l'enregistrement `A` de la section 3 ne tient pas.

---

## 5. Après la mise en ligne

- [ ] `https://thearch.fr/sitemap.xml` répond et liste les cinq pages.
- [ ] `https://thearch.fr/robots.txt` pointe sur ce plan du site.
- [ ] Partager le lien dans un salon Discord ou sur X pour vérifier l'aperçu
      (titre, description, image).
- [ ] Déclarer le site dans la Search Console de Google et y soumettre le plan.
- [ ] Vérifier la page `/launcher` : la pastille doit afficher « Lu dans le
      manifeste ». Si elle affiche « Relevé de secours », l'hébergeur n'a pas pu
      joindre GitHub au moment de la construction.
- [ ] Passer la chaîne en direct une fois pour confirmer que la carte Twitch
      bascule bien en « En direct ».
