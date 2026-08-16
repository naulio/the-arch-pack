import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { TwitchIcon, GithubIcon } from "@/components/brand/BrandIcons";
import { LINKS, CREATOR, SITE } from "@/config/site";
import { getPackInfo } from "@/lib/pack";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Qui fabrique The Arch, comment le modpack et son questbook sont assemblés, et ce que ce site collecte — c'est-à-dire rien.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "À propos — The Arch",
    description: "Comment le pack, le questbook et le launcher sont fabriqués.",
    url: "/a-propos",
  },
};

/**
 * Les trois chantiers du projet. Décrits par ce qu'ils produisent, sans
 * entrer dans le contenu narratif : la saison se découvre en jeu.
 */
const WORKSHOPS = [
  {
    title: "Le modpack",
    body: "340 mods sur Minecraft 1.21.1 et NeoForge, audités un par un. Chaque mod devait avoir une justification dans le monde avant d'entrer dans le pack ; ceux qui n'en avaient pas ont été retirés, même populaires. Les compatibilités et les versions figées sont documentées, parce qu'une mauvaise mise à jour peut empêcher un monde de se charger.",
    facts: ["340 mods", "773 fichiers de configuration", "NeoForge 21.1.248"],
  },
  {
    title: "Le questbook",
    body: "Les 2 806 quêtes ne sont pas écrites à la main dans le format du jeu : elles sont décrites en Python, puis compilées. Un validateur vérifie les identifiants, les dépendances et les cycles ; un second contrôle le dessin du graphe. Et un objet ne peut être exigé par une quête que s'il apparaît dans le relevé des registres extrait du jeu — une texture ou une recette ne prouvent pas qu'il existe.",
    facts: ["2 806 quêtes", "97 chapitres", "0 croisement de liens"],
  },
  {
    title: "Le launcher",
    body: "Un amorceur de 2,5 Ko et un script d'installation, écrits pour que personne n'ait à comprendre ce qu'est un dossier mods. Il lit un manifeste, vérifie les empreintes, ne retélécharge que ce qui a changé, et laisse les réglages du joueur en dehors des mises à jour.",
    facts: ["Windows 10 / 11", "Mises à jour différentielles", "SHA-256 et SHA-1"],
  },
];

export default async function AProposPage() {
  const pack = await getPackInfo();

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Un serveur fait par une personne, en public."
        lead="The Arch n'est pas un réseau, pas une entreprise et pas un projet financé. C'est une SMP, son modpack, son questbook et son launcher — construits pièce par pièce et montrés en direct pendant qu'ils se construisent."
      />

      {/* --------------------------------------------------------------- */}
      <Section id="qui">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Qui"
              title={`${CREATOR.pseudo}, et personne d'autre pour l'instant.`}
              lead={CREATOR.role + ". Le développement passe en direct sur Twitch : les décisions de conception, les corrections et les impasses y sont visibles au moment où elles arrivent."}
            />

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={LINKS.twitch} external variant="outline">
                  <TwitchIcon className="size-4" />
                  La chaîne
                </Button>
                <Button href={LINKS.github} external variant="outline">
                  <GithubIcon className="size-4" />
                  La distribution du pack
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <blockquote className="panel p-8 sm:p-10">
              <p className="display text-[1.375rem] leading-snug text-ink-soft sm:text-[1.5rem]">
                « Bienvenue aventurier », « ce mod vous permet de… », les
                prophéties, l&apos;élu : tout cela est explicitement interdit
                dans le guide d&apos;écriture du serveur.
              </p>
              <footer className="mt-6 border-t border-line pt-5 text-[0.8125rem] text-mute">
                Le questbook est censé se lire en trois secondes par entrée. Une
                bonne description de quête tient en trois lignes, enseigne
                quelque chose, et ne retarde personne.
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="fabrication" className="border-t border-line bg-sand/40">
        <SectionHeading
          eyebrow="La fabrication"
          title="Trois chantiers, une seule saison."
          lead="Le pack, le carnet et l'outil d'installation avancent ensemble. Ce qui suit décrit comment ils sont faits — pas ce qu'ils racontent."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {WORKSHOPS.map((shop, i) => (
            <Reveal key={shop.title} delay={i * 0.07}>
              <article className="panel flex h-full flex-col p-7 sm:p-8">
                <h3 className="display text-xl text-ink sm:text-2xl">
                  {shop.title}
                </h3>
                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-mute">
                  {shop.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {shop.facts.map((fact) => (
                    <li
                      key={fact}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.625rem] tracking-wide text-faint"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="site" className="border-t border-line">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Ce site"
              title="Rien n'est mesuré ici."
              lead="Pas de traceur, pas de régie publicitaire, pas de cookie de mesure d'audience — donc pas de bandeau à cliquer non plus."
            />

            <Reveal delay={0.14}>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-mute">
                Les seules requêtes vers l&apos;extérieur sont celles que vous
                voyez : le lecteur Twitch quand la chaîne est en direct, et les
                fichiers du pack quand vous cliquez sur un lien de
                téléchargement. Les versions et les empreintes affichées sur le
                site sont relues dans le manifeste public du pack, pas recopiées
                à la main.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <dl className="panel divide-y divide-line">
              <Row label="Version du pack affichée" value={`v${pack.packVersion}`} />
              <Row
                label="Source de cette valeur"
                value={pack.live ? "manifeste public" : "relevé de secours"}
              />
              <Row label="Traceurs" value="aucun" />
              <Row label="Cookies" value="aucun" />
              <Row label="Compte requis" value="aucun" />
            </dl>
          </Reveal>
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="mentions" className="border-t border-line bg-sand/40" tight>
        <Reveal>
          <h2 className="display text-2xl text-ink">Mentions</h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-6 max-w-3xl space-y-4 text-[0.875rem] leading-relaxed text-mute">
            <p>
              {SITE.name} est un projet indépendant, sans lien avec Mojang
              Studios ni Microsoft. Minecraft est une marque de Mojang Studios.
              Les mods installés appartiennent à leurs auteurs respectifs et
              sont distribués selon leurs propres licences.
            </p>
            <p>
              Le lancement du jeu s&apos;appuie sur portablemc, un projet libre
              indépendant de ce serveur.{" "}
              <a
                href="https://github.com/mindstorm38/portablemc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-arch"
              >
                Voir le projet
                <ExternalLink className="size-3" aria-hidden />
              </a>
            </p>
            <p>
              Un compte Minecraft: Java Edition valide est nécessaire pour
              jouer. Le serveur ne fournit ni ne contourne aucune licence de jeu.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-6 py-4">
      <dt className="text-[0.875rem] text-mute">{label}</dt>
      <dd className="font-mono text-[0.8125rem] text-ink">{value}</dd>
    </div>
  );
}
