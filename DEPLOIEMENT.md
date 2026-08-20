# Mettre le site en ligne, pas à pas

Ce guide part de zéro et va jusqu'à `thearch.fr` qui affiche le site, et
`play.thearch.fr` que les joueurs tapent dans Minecraft.

Compter **30 à 45 minutes**, dont une bonne partie à attendre la propagation DNS.

---

## Ce qu'on met en place

Deux choses vivent sous le même nom de domaine, sur deux machines différentes :

| Quoi | Où ça tourne | Ce qu'on tape |
| --- | --- | --- |
| Le site | Un hébergeur web (Vercel) | `thearch.fr` dans un navigateur |
| Le serveur Minecraft | Ta machine / ton hébergeur de jeu | `play.thearch.fr` dans le jeu |

**Le point important :** un hébergeur de site ne peut pas héberger un serveur
Minecraft. Il ne sert que du HTTP ; Minecraft parle du TCP brut sur son propre
port. Mais **un seul domaine suffit pour les deux** — c'est l'objet de l'étape 4,
et elle marche quel que soit l'endroit où tu héberges le site.

---

## Étape 1 — Acheter le domaine chez OVH

1. Aller sur **[ovhcloud.com/fr/domains](https://www.ovhcloud.com/fr/domains/)**.
2. Taper `thearch` dans la barre de recherche, choisir l'extension.
   Un `.fr` tourne autour de 7 €/an, un `.com` autour de 12 €/an.
3. Ajouter au panier. **Décocher tout le reste** : OVH propose systématiquement
   un hébergement web, des adresses e-mail et un certificat SSL — on n'a besoin
   d'aucun des trois, Vercel fournit l'hébergement et le certificat.
4. Choisir **« DNS OVH »** (l'option par défaut) quand la configuration DNS est
   demandée. C'est ce qui permet de modifier la zone à l'étape suivante.
5. Créer le compte OVH si besoin, payer.

> **Attention à la propriété du domaine.** OVH demande une identité de
> titulaire : mets la tienne, pas celle d'un tiers. C'est ce qui détermine à
> qui appartient le domaine.

Le domaine est utilisable en quelques minutes, parfois jusqu'à 24 h pour un
`.fr` si une vérification manuelle se déclenche.

---

## Étape 2 — Publier le site sur Vercel

Vercel est l'hébergeur de Next.js. L'offre Hobby est gratuite, et la route
serveur qui interroge Twitch y fonctionne sans réglage.

1. **[vercel.com](https://vercel.com)** → *Sign Up* → **Continue with GitHub**.
2. *Add New…* → **Project**.
3. Choisir le dépôt qui contient le site.
   Si le code est encore sur la branche `claude/smp-minecraft-website-rdto1s`
   du dépôt `the-arch-pack`, sélectionner cette branche dans
   *Settings → Git → Production Branch*.
4. Ne toucher à aucun réglage de build : Next.js est détecté tout seul.
5. **Deploy.**

Deux minutes plus tard, le site est en ligne sur une adresse en
`…vercel.app`. Elle marche déjà, tu peux la partager tout de suite.

### Les variables d'environnement

*Settings → Environment Variables*. Aucune n'est obligatoire — le site
fonctionne intégralement sans.

| Nom | Valeur | À quoi ça sert |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://thearch.fr` | URL canoniques et image de partage correctes |
| `TWITCH_CLIENT_ID` | l'identifiant de ton application Twitch | affiche « en direct » quand tu streames |
| `TWITCH_CLIENT_SECRET` | le secret de cette application | idem |
| `NEXT_PUBLIC_DISCORD_INVITE` | l'invitation, **le jour où elle existe** | active les boutons Discord |

Pour les deux valeurs Twitch : **[dev.twitch.tv/console/apps](https://dev.twitch.tv/console/apps)**
→ *Register Your Application* → catégorie « Application Integration », URL de
redirection : l'adresse de ton site. Copier l'identifiant client, puis
*New Secret* pour le secret.

Après avoir ajouté ou modifié une variable : *Deployments* → le dernier →
**Redeploy**. Les variables ne sont lues qu'à la construction.

---

## Étape 3 — Brancher le domaine sur le site

1. Sur Vercel : *Settings* → **Domains** → *Add* → saisir `thearch.fr`.
2. Vercel affiche alors **les enregistrements DNS exacts à créer**. En général
   un `A` pour le domaine nu et un `CNAME` pour `www`, mais **recopie les
   valeurs que Vercel t'affiche à cet instant** — pas des valeurs trouvées dans
   un tutoriel, elles changent.
3. Sur OVH : *Espace client* → **Noms de domaine** → ton domaine → onglet
   **Zone DNS** → *Ajouter une entrée*.
4. Créer les enregistrements dictés par Vercel.
   Si une entrée existe déjà pour le même nom (OVH en pose quelques-unes par
   défaut, dont une redirection vers une page de parking), la **modifier**
   plutôt qu'en ajouter une seconde — deux `A` sur le même nom donnent un
   comportement aléatoire.
5. Attendre. Vercel repasse le domaine en « Valid » tout seul, en général en
   quelques minutes, parfois jusqu'à quelques heures.
6. Le certificat HTTPS est émis automatiquement dans la foulée.

Enfin, mettre `NEXT_PUBLIC_SITE_URL=https://thearch.fr` et redéployer.

---

## Étape 4 — Utiliser le domaine pour rejoindre le serveur Minecraft

C'est ce qui permet à tes joueurs de taper **`play.thearch.fr`** au lieu d'une
adresse IP — et surtout de changer d'hébergeur de jeu plus tard sans que
personne ait à modifier quoi que ce soit.

**Cette étape ne dépend pas de l'endroit où le site est hébergé.** Elle ne
concerne que la zone DNS du domaine, chez OVH.

### Il te faut d'abord

- L'**adresse IPv4 fixe** de ta machine Minecraft. Chez un hébergeur de jeu,
  elle est dans le panneau. Sur un VPS, c'est l'IP publique.
- Le **port** sur lequel le serveur écoute (`25565` par défaut).

> Sans IP fixe, rien de tout ça ne tient : une IP qui change casse
> l'enregistrement à chaque redémarrage. Vérifie ce point avant de payer un
> hébergeur de jeu.

### Cas A — le serveur écoute sur le port 25565

Un seul enregistrement. Dans *Zone DNS* → *Ajouter une entrée* → **A** :

| Champ | Valeur |
| --- | --- |
| Sous-domaine | `play` |
| Cible | l'IPv4 de ton serveur, par exemple `51.83.12.34` |
| TTL | 300 |

Les joueurs ajoutent `play.thearch.fr`. C'est tout.

### Cas B — le serveur écoute sur un autre port

Beaucoup d'hébergeurs attribuent un port arbitraire (`25612`, `30044`…). Un
enregistrement `SRV` évite de faire taper `adresse:port` à tout le monde.

D'abord un `A` qui résout vers la machine :

| Champ | Valeur |
| --- | --- |
| Sous-domaine | `mc` |
| Cible | l'IPv4 de ton serveur |

Puis, *Ajouter une entrée* → **SRV** :

| Champ OVH | Valeur |
| --- | --- |
| Sous-domaine | `play` |
| Service | `_minecraft` |
| Protocole | `_tcp` |
| Priorité | `0` |
| Poids | `5` |
| Port | ton port, par exemple `25612` |
| Cible | `mc.thearch.fr.` (avec le point final) |

Le joueur tape toujours `play.thearch.fr` : le client Minecraft lit le `SRV` et
trouve le port tout seul.

### Trois pièges qui coûtent une soirée

- **Le point final.** Dans une zone DNS, une cible sans point final se voit
  compléter par le domaine : `mc.thearch.fr` devient
  `mc.thearch.fr.thearch.fr`. OVH l'ajoute souvent tout seul, mais vérifie.
- **`SRV` ne cible pas un `CNAME`.** La cible d'un `SRV` doit être un nom qui
  résout vers une adresse (`A`/`AAAA`), jamais un alias.
- **Si tu passes un jour par Cloudflare**, le nuage doit être **gris** sur
  `play` et `mc`. Le proxy orange ne relaie que du HTTP : en orange, le serveur
  devient injoignable depuis le jeu.

### Vérifier que ça marche

Depuis n'importe quelle machine, avant même de lancer Minecraft :

```bash
# Cas A
nslookup play.thearch.fr

# Cas B
nslookup -type=SRV _minecraft._tcp.play.thearch.fr
```

La réponse doit contenir ton IP (cas A) ou ton port et `mc.thearch.fr` (cas B).
Si elle est vide, l'enregistrement n'est pas encore propagé — attendre, le TTL
de 300 signifie cinq minutes.

### Une fois l'adresse en place

Deux fichiers à mettre à jour :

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

## Si tu héberges le site ailleurs que sur Vercel

L'étape 4 ne change pas d'un caractère — elle vit dans la zone DNS, pas chez
l'hébergeur du site. Seule l'étape 3 change :

- **Netlify** — même principe, adaptateur Next.js officiel, valeurs DNS
  fournies au moment d'ajouter le domaine.
- **Cloudflare Pages** — demande l'adaptateur `@opennextjs/cloudflare`. Si tu
  passes par là, relis le piège du nuage orange plus haut.
- **Un VPS** (`npm run build && npm start` derrière nginx) — un `A` sur `@` et
  `www` vers l'IP du VPS, et le certificat à gérer toi-même avec Certbot.

Un export purement statique (`output: "export"`) n'est **pas** adapté : il
désactiverait `/api/twitch`, et donc le statut du direct.

---

## Où héberger le serveur Minecraft

Ce n'est pas l'objet de ce dépôt, mais l'ordre de grandeur aide à choisir : le
pack embarque 340 mods sur NeoForge 1.21.1. Côté serveur, compter **8 à 12 Go
de mémoire** et un processeur avec de bonnes performances monocœur — Minecraft
reste largement mono-thread sur la logique du monde.

- **VPS** (Hetzner, OVH, Contabo…) : le moins cher au gigaoctet, mais c'est toi
  qui administres la machine, les sauvegardes et les redémarrages.
- **Hébergeur spécialisé Minecraft** : plus cher, panneau de gestion,
  sauvegardes et redémarrages inclus. Vérifier qu'ils acceptent un modpack
  NeoForge de cette taille **et qu'ils fournissent une IP fixe**.

---

## Après la mise en ligne

- [ ] `https://thearch.fr` répond, cadenas HTTPS présent.
- [ ] `https://thearch.fr/sitemap.xml` liste les cinq pages.
- [ ] Coller le lien dans un salon Discord pour vérifier l'aperçu (titre,
      description, image).
- [ ] Page `/launcher` : la pastille affiche « Lu dans le manifeste ». Si elle
      affiche « Relevé de secours », l'hébergeur n'a pas pu joindre GitHub au
      moment de la construction.
- [ ] Passer en direct une fois pour confirmer que la carte Twitch bascule.
- [ ] Se connecter à `play.thearch.fr` depuis le jeu.
- [ ] Déclarer le site dans la Search Console de Google et y soumettre le plan.
