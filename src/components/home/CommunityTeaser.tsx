import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { TwitchPanel } from "@/components/community/TwitchPanel";
import { DiscordCta } from "@/components/community/DiscordCta";
import { isDiscordReady } from "@/config/site";

/**
 * Le pont entre le serveur et les gens : la chaîne d'un côté, le salon
 * de l'autre. Le Discord n'existe pas encore — c'est écrit, pas masqué.
 */
export function CommunityTeaser() {
  return (
    <Section id="communaute" className="border-t border-line bg-sand/40">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-5">La communauté</p>
            <h2 className="display text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem]">
              Le serveur se joue à plusieurs, et se regarde en direct.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
              La SMP se construit en public : les chantiers, les échecs de
              redstone, les soirées d&apos;événement passent sur la chaîne. Et
              comme le pack évolue, c&apos;est aussi là que se discutent les
              ajouts, les retraits et ce qui casse.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <DiscordCta size="lg" />
              <Button href="/communaute" variant="ghost" size="lg">
                Tout voir
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </Reveal>

          {!isDiscordReady && (
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md border-l-2 border-gild/40 pl-4 text-[0.8125rem] leading-relaxed text-mute">
                Le serveur Discord n&apos;est pas encore ouvert. Le lien
                d&apos;invitation sera publié ici et sur la chaîne dès
                qu&apos;il le sera — d&apos;ici là, rien ne sert de chercher un
                lien ailleurs&nbsp;: il n&apos;y en a pas.
              </p>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1}>
          <TwitchPanel />
        </Reveal>
      </div>
    </Section>
  );
}
