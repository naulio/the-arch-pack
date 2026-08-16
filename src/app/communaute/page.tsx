import type { Metadata } from "next";
import { Download, Radio, Wrench, CalendarClock, Bug } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { TwitchPanel } from "@/components/community/TwitchPanel";
import { DiscordCta } from "@/components/community/DiscordCta";
import { TwitchIcon, DiscordIcon } from "@/components/brand/BrandIcons";
import { LINKS, CREATOR, SERVER, isDiscordReady } from "@/config/site";
import { DOWNLOAD_URL } from "@/lib/pack";

export const metadata: Metadata = {
  title: "Communauté",
  description:
    "Le direct Twitch de naulio, le Discord de la SMP et la marche à suivre pour rejoindre le serveur The Arch.",
  alternates: { canonical: "/communaute" },
  openGraph: {
    title: "Communauté — The Arch",
    description:
      "Le direct, le salon, et comment rejoindre la SMP.",
    url: "/communaute",
  },
};

/**
 * Ce qui se passera sur le Discord. Formulé au futur tant qu'il n'existe
 * pas : ce sont des intentions, pas des salons déjà ouverts.
 */
const DISCORD_PLANS = [
  {
    icon: Radio,
    title: "Les annonces",
    body: "Mises à jour du pack, redémarrages, changements de règles. Le launcher applique, le Discord explique.",
  },
  {
    icon: Wrench,
    title: "L'entraide",
    body: "Un modpack de 340 mods, ça se coince parfois. Une question posée à trois joueurs va plus vite qu'une heure de recherche.",
  },
  {
    icon: CalendarClock,
    title: "L'organisation",
    body: "Se donner rendez-vous, monter un chantier à plusieurs, caler une soirée d'événement quand il y en aura.",
  },
  {
    icon: Bug,
    title: "Les retours",
    body: "Un mod qui plante, une quête impossible, une récompense absurde : c'est là que ça remonte, et c'est là que ça se corrige.",
  },
];

export default function CommunautePage() {
  return (
    <>
      <PageHero
        eyebrow="La communauté"
        title="Le serveur se construit en public."
        lead="Les sessions, les chantiers, les erreurs de conception et les corrections passent en direct. C'est le moyen le plus honnête de voir à quoi ressemble vraiment la SMP avant d'y entrer."
      />

      {/* --------------------------------------------------------------- */}
      <Section id="twitch">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-2.5">
                <TwitchIcon className="size-3.5 text-[#a970ff]" />
                En direct
              </p>
              <h2 className="display text-[2rem] sm:text-[2.5rem]">
                La chaîne de {CREATOR.pseudo}.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
                {CREATOR.role}. Le pack, le questbook et le launcher se
                fabriquent en direct : c&apos;est là qu&apos;on voit ce qui
                marche, ce qui casse, et ce qui a été refait trois fois.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mute">
                Le statut affiché à droite est lu en direct sur Twitch. Quand la
                chaîne est hors ligne, la carte le dit — elle ne fait pas semblant.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Button
                href={LINKS.twitch}
                external
                variant="outline"
                size="lg"
                className="mt-8"
              >
                <TwitchIcon className="size-4" />
                twitch.tv/{CREATOR.twitchLogin}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <TwitchPanel variant="full" />
          </Reveal>
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="discord" className="border-t border-line bg-sand/40">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-2.5">
                <DiscordIcon className="size-3.5 text-[#5865f2]" />
                Le salon
              </p>
              <h2 className="display text-[2rem] sm:text-[2.5rem]">
                {isDiscordReady
                  ? "Le Discord de la SMP."
                  : "Le Discord n'est pas encore ouvert."}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
                {isDiscordReady
                  ? "C'est le point de rendez-vous de la SMP : annonces, entraide, organisation des sessions et remontée des bugs."
                  : "Il ouvrira avec la saison. En attendant, il n'existe aucun serveur Discord officiel de The Arch — si vous tombez sur une invitation qui prétend le contraire, elle n'est pas de nous."}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8">
                <DiscordCta size="lg" variant={isDiscordReady ? "primary" : "outline"} />
              </div>
            </Reveal>

            {!isDiscordReady && (
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md border-l-2 border-gild/40 pl-4 text-[0.8125rem] leading-relaxed text-mute">
                  Le lien sera annoncé sur la chaîne Twitch et publié ici le jour
                  même. Cette page est prête à l&apos;accueillir : il n&apos;y a
                  qu&apos;une valeur à changer.
                </p>
              </Reveal>
            )}
          </div>

          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {DISCORD_PLANS.map((plan, i) => (
              <Reveal key={plan.title} delay={0.08 + i * 0.05} className="bg-page">
                <li className="h-full p-6">
                  <plan.icon className="size-4 text-arch/70" aria-hidden />
                  <h3 className="display mt-4 text-lg text-ink">{plan.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-mute">
                    {plan.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="rejoindre" className="border-t border-line">
        <SectionHeading
          eyebrow="Rejoindre"
          title="Trois choses à faire, dans cet ordre."
        />

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          <Reveal className="bg-page">
            <li className="h-full p-7 sm:p-8">
              <span className="numeric text-2xl text-arch/70">01</span>
              <h3 className="display mt-4 text-xl text-ink">
                Installez le launcher
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                Un fichier à télécharger, le pack s&apos;installe tout seul. Il
                faut un compte Minecraft Java et Windows 10 ou 11.
              </p>
              <Button
                href={DOWNLOAD_URL}
                external
                variant="outline"
                className="mt-6"
              >
                <Download className="size-4" aria-hidden />
                Télécharger
              </Button>
            </li>
          </Reveal>

          <Reveal delay={0.07} className="bg-page">
            <li className="h-full p-7 sm:p-8">
              <span className="numeric text-2xl text-arch/70">02</span>
              <h3 className="display mt-4 text-xl text-ink">
                Passez par la communauté
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                {SERVER.address
                  ? "L'adresse du serveur est publiée dans le salon d'accueil."
                  : "L'adresse du serveur n'est pas publique : elle est communiquée aux joueurs via le Discord, dès qu'il ouvre. D'ici là, la chaîne Twitch est le point de contact."}
              </p>
              <div className="mt-6">
                <DiscordCta variant="outline" />
              </div>
            </li>
          </Reveal>

          <Reveal delay={0.14} className="bg-page">
            <li className="h-full p-7 sm:p-8">
              <span className="numeric text-2xl text-arch/70">03</span>
              <h3 className="display mt-4 text-xl text-ink">
                Ouvrez le carnet
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                Le reste se joue en jeu. La première nuit est courte, le carnet
                est déjà là, et personne ne vous expliquera quoi faire — c&apos;est
                le principe.
              </p>
            </li>
          </Reveal>
        </ol>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-2xl text-[0.9375rem] leading-relaxed text-mute">
            Il n&apos;y a pas encore de calendrier public d&apos;événements.
            Quand il y en aura un, il sera affiché sur cette page.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
