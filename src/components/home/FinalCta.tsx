import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Chevrons } from "@/components/brand/Chevrons";
import { DiscordCta } from "@/components/community/DiscordCta";
import { DOWNLOAD_URL } from "@/lib/pack";

/**
 * Dernier écran avant le pied de page. Il rejoue la lueur du hero, en
 * plus bas et plus large : la page se referme sur ce qu'elle a ouvert.
 */
export function FinalCta() {
  return (
    <section className="grain relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(115% 105% at 50% 132%, #ffffff 0%, #f9f9f7 26%, #eeeeeb 60%, #f7f7f5 100%)",
        }}
      />
      <div
        aria-hidden
        className="animate-light-breathe absolute inset-x-0 bottom-0 -z-10 h-56"
        style={{
          background:
            "radial-gradient(58% 100% at 50% 100%, rgba(255,255,255,0.95) 0%, transparent 74%)",
        }}
      />

      <div className="container-page py-24 text-center sm:py-32">
        <Reveal>
          <Chevrons className="mx-auto h-5 w-auto text-arch/70" graded draw />
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="display mx-auto mt-8 max-w-3xl text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]">
            Personne ne vous attendait. C&apos;est déjà quelque chose.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
            Téléchargez le launcher, laissez-le installer le pack, et allez voir
            à quoi ressemble Aldemar au premier matin.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={DOWNLOAD_URL} external size="lg">
              <Download className="size-4" aria-hidden />
              Télécharger le launcher
            </Button>
            <DiscordCta size="lg" />
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mt-6 font-mono text-[0.6875rem] tracking-[0.14em] text-faint uppercase">
            Windows 10/11 · compte Minecraft Java requis
          </p>
        </Reveal>
      </div>
    </section>
  );
}
