import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Premise } from "@/components/home/Premise";
import { Pillars } from "@/components/home/Pillars";
import { LauncherTeaser } from "@/components/home/LauncherTeaser";
import { CommunityTeaser } from "@/components/home/CommunityTeaser";
import { FinalCta } from "@/components/home/FinalCta";
import { JournalTabs } from "@/components/journal/JournalTabs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { getPackInfo } from "@/lib/pack";

export default async function HomePage() {
  const pack = await getPackInfo();

  return (
    <>
      <Hero />
      <Premise />
      <Pillars />

      <Section id="journal" className="border-t border-line">
        <SectionHeading
          eyebrow="Le contenu"
          title="Dix onglets, et un qui reste fermé."
          lead="Le carnet est rangé comme un vrai carnet : par sujet, pas par mod. Voici ce qu'il contient aujourd'hui — les volumes sont relevés sur le questbook, pas arrondis pour faire joli."
        />

        <JournalTabs className="mt-14" />

        <Reveal delay={0.1}>
          <Link
            href="/smp"
            className="group mt-10 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-arch"
          >
            Voir le monde, les factions et la progression
            <ArrowRight
              className="size-4 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
      </Section>

      <LauncherTeaser pack={pack} />
      <CommunityTeaser />
      <FinalCta />
    </>
  );
}
