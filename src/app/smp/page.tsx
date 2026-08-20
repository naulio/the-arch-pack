import type { Metadata } from "next";
import Link from "next/link";
import { Download, ArrowRight, Lock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JournalTabs } from "@/components/journal/JournalTabs";
import { Chevrons } from "@/components/brand/Chevrons";
import {
  TIMELINE,
  FACTIONS,
  ACTS,
  JOURNAL_TOTALS,
  PREMISE,
} from "@/content/smp";
import { getPackInfo, DOWNLOAD_URL } from "@/lib/pack";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "La SMP",
  description:
    "Aldemar, deux siècles après l'Extinction. Le monde, les factions, la progression en six actes et le questbook de 2 806 quêtes qui tient lieu de journal de bord.",
  alternates: { canonical: "/smp" },
  openGraph: {
    title: "La SMP — The Arch",
    description:
      "Aldemar, deux siècles après l'Extinction. Le monde, les factions et la progression de la Saison 1.",
    url: "/smp",
  },
};

const FACTION_ACCENT: Record<
  (typeof FACTIONS)[number]["accent"],
  { text: string; border: string }
> = {
  arch: { text: "text-arch", border: "group-hover:border-arch/35" },
  gild: { text: "text-gild", border: "group-hover:border-gild/35" },
  oxide: { text: "text-oxide", border: "group-hover:border-oxide/35" },
  mute: { text: "text-mute", border: "group-hover:border-line-strong" },
};

export default async function SmpPage() {
  const pack = await getPackInfo();

  return (
    <>
      <PageHero
        eyebrow="Saison 1 · Aldemar"
        title="Un monde qui a déjà eu son âge d'or, et qui l'a perdu."
        lead="Aldemar était unifiée par un réseau d'Arches — des centaines de portes de pierre reliant les régions. Il y a deux siècles, tout s'est éteint en une nuit. Personne ne sait pourquoi. Vous arrivez maintenant."
      />

      {/* --------------------------------------------------------------- */}
      <Section id="chronologie">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Ce qui s'est passé avant"
              title="L'Extinction."
              lead="Ce que tout le monde sait à Aldemar. Le reste — le pourquoi, le comment, et ce qu'il en reste — se découvre en jeu."
            />
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute top-3 bottom-3 left-0 w-px bg-gradient-to-b from-transparent via-line to-arch/40"
            />

            {TIMELINE.map((entry, i) => {
              const last = i === TIMELINE.length - 1;
              return (
                <Reveal key={entry.year} delay={i * 0.07}>
                  <li className="relative flex gap-6 pb-9 pl-6 last:pb-0">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-2 left-0 size-1.5 -translate-x-1/2 rounded-full",
                        last ? "bg-arch" : "bg-faint",
                      )}
                    />
                    <span
                      className={cn(
                        "w-28 shrink-0 pt-0.5 font-mono text-[0.75rem] tracking-wide",
                        last ? "text-arch" : "text-faint",
                      )}
                    >
                      {entry.year}
                    </span>
                    <p
                      className={cn(
                        "text-[0.9375rem] leading-relaxed",
                        last ? "text-ink" : "text-ink-soft",
                      )}
                    >
                      {entry.label}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="questions" className="border-t border-line bg-sand/40">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Chevrons className="mx-auto h-4 w-auto text-arch/60" graded draw />
          <p className="eyebrow mt-6">Le fil de la saison</p>
        </Reveal>

        <ol className="mx-auto mt-12 max-w-3xl">
          {PREMISE.questions.map((question, i) => (
            <Reveal key={question} delay={0.08 + i * 0.1}>
              <li className="flex items-baseline gap-6 border-t border-line py-8 last:border-b">
                <span className="font-mono text-xs tracking-[0.16em] text-faint">
                  {["I", "II", "III"][i]}
                </span>
                <p
                  className={cn(
                    "display text-[1.5rem] sm:text-[1.875rem]",
                    i === 2 ? "text-arch" : "text-ink",
                  )}
                >
                  {question}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="factions" className="border-t border-line">
        <SectionHeading
          eyebrow="Qui vit là"
          title="Cinq groupes, et aucun ne vous doit quoi que ce soit."
          lead="Vous n'avez pas à choisir un camp. Ils structurent le monde, donnent du travail, vendent, refusent de parler — et le pack s'appuie sur eux pour justifier ce qu'il installe."
        />

        <ul className="mt-14 grid gap-4 lg:grid-cols-2">
          {FACTIONS.map((faction, i) => {
            const accent = FACTION_ACCENT[faction.accent];
            return (
              <Reveal key={faction.name} delay={i * 0.06}>
                <li
                  className={cn(
                    "panel group h-full p-7 transition-colors duration-500 sm:p-8",
                    accent.border,
                  )}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-paper-2",
                        accent.text,
                      )}
                    >
                      <faction.icon className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[0.625rem] tracking-[0.16em] text-faint uppercase">
                        {faction.role}
                      </p>
                      <h3 className="display mt-1.5 text-xl text-ink sm:text-2xl">
                        {faction.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-mute">
                    {faction.body}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="progression" className="border-t border-line bg-sand/40">
        <SectionHeading
          eyebrow="La progression"
          title="Six actes, du feu de camp à l'industrie lourde."
          lead="Chaque acte ouvre une famille de mécaniques et se termine sur une révélation. Les deux derniers ne sont pas détaillés ici : les raconter à l'avance reviendrait à les gâcher."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {ACTS.map((act, i) => (
            <Reveal key={act.numeral} delay={i * 0.05} className="bg-page">
              <li
                className={cn(
                  "flex h-full flex-col p-6 transition-colors duration-500",
                  act.veiled ? "opacity-55" : "hover:bg-paper/50",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="display text-3xl text-arch/40">
                    {act.numeral}
                  </span>
                  {act.veiled ? (
                    <Lock className="size-3.5 text-faint" aria-hidden />
                  ) : (
                    <act.icon className="size-4 text-mute" aria-hidden />
                  )}
                </div>

                <h3 className="display mt-4 text-lg text-ink">{act.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-mute">
                  {act.line}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="journal" className="border-t border-line">
        <SectionHeading
          eyebrow="Le Journal de l'Arpenteur"
          title="Le livre de quêtes est un objet du monde."
          lead="Ce n'est pas une interface : c'est le carnet d'une arpenteuse morte au pied de l'Arche. Il vous parle à la deuxième personne, il annote, il doute, et il se trompe parfois. Les chapitres portent des noms de cahiers."
        />

        <Reveal delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-8 sm:grid-cols-4">
            <Metric value={JOURNAL_TOTALS.quests} label="quêtes écrites" />
            <Metric value={JOURNAL_TOTALS.chapters} label="chapitres" />
            <Metric value={JOURNAL_TOTALS.tasks} label="objectifs" />
            <Metric value={JOURNAL_TOTALS.rewards} label="récompenses" />
          </dl>
        </Reveal>

        <JournalTabs className="mt-12" />
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="pack" className="border-t border-line bg-sand/40">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Le modpack"
              title="340 mods, assemblés pour une seule saison."
              lead="Le pack n'est pas une compilation de mods populaires. Il a été audité mod par mod : ceux qui n'avaient pas de place dans le monde ou dans la progression ne sont pas là."
            />

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={DOWNLOAD_URL} external size="lg">
                  <Download className="size-4" aria-hidden />
                  Télécharger le launcher
                </Button>
                <Button href="/launcher" variant="outline" size="lg">
                  Comment ça s&apos;installe
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <dl className="panel divide-y divide-line">
              <PackRow label="Minecraft" value={pack.mcVersion} />
              <PackRow label="Chargeur de mods" value={pack.loader} />
              <PackRow label="Version du pack" value={`v${pack.packVersion}`} />
              <PackRow label="Mods installés" value={String(pack.modCount)} />
              <PackRow
                label="Fichiers de configuration"
                value={String(pack.configCount)}
              />
              <PackRow label="Plateforme" value="Windows 10 / 11" />
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-12 text-[0.9375rem] text-mute">
            Le détail de l&apos;installation, les empreintes des fichiers et les
            questions fréquentes sont{" "}
            <Link
              href="/launcher"
              className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-arch hover:decoration-arch/50"
            >
              sur la page du launcher
            </Link>
            .
          </p>
        </Reveal>
      </Section>
    </>
  );
}

function Metric({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="display text-[2rem] text-ink sm:text-[2.5rem]">
        {value.toLocaleString("fr-FR")}
      </dd>
      <p className="mt-1 font-mono text-[0.625rem] tracking-[0.14em] text-faint uppercase">
        {label}
      </p>
    </div>
  );
}

function PackRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-6 py-4">
      <dt className="text-[0.875rem] text-mute">{label}</dt>
      <dd className="font-mono text-[0.8125rem] text-ink">{value}</dd>
    </div>
  );
}
