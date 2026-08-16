import type { Metadata } from "next";
import {
  Download,
  ExternalLink,
  TriangleAlert,
  Terminal,
  CircleCheck,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { CopyField } from "@/components/ui/CopyField";
import { Chain } from "@/components/launcher/Chain";
import { GithubIcon } from "@/components/brand/BrandIcons";
import {
  TRUST_POINTS,
  SMARTSCREEN_NOTE,
  REQUIREMENTS,
  INSTALL_STEPS,
  LAUNCHER_FLAGS,
  LAUNCHER_FAQ,
} from "@/content/launcher";
import {
  getPackInfo,
  DOWNLOAD_URL,
  MANIFEST_URL,
  ENGINE_SOURCE_URL,
} from "@/lib/pack";
import { LINKS } from "@/config/site";
import { formatBytes, formatDate, shortHash } from "@/lib/format";

export const metadata: Metadata = {
  title: "Télécharger le launcher",
  description:
    "Le launcher de The Arch installe le modpack, le met à jour et lance le jeu. Un seul fichier, des empreintes vérifiables, la connexion officielle Microsoft. Windows 10 et 11.",
  alternates: { canonical: "/launcher" },
  openGraph: {
    title: "Télécharger le launcher — The Arch",
    description:
      "Un seul fichier à télécharger. Le pack s'installe, se vérifie et se met à jour tout seul.",
    url: "/launcher",
  },
};

export default async function LauncherPage() {
  const pack = await getPackInfo();
  const builtAt = formatDate(pack.builtAt);

  return (
    <>
      <PageHero
        eyebrow="Le launcher · Windows"
        title={
          <>
            Un fichier à télécharger.
            <br />
            Le reste s&apos;installe tout seul.
          </>
        }
        lead="Le modpack n'est publié sur aucune plateforme : il est assemblé pour ce serveur. Le launcher s'occupe de l'installer, de le vérifier et de le tenir à jour — et il vous laisse regarder exactement ce qu'il fait."
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={DOWNLOAD_URL} external size="lg">
            <Download className="size-4" aria-hidden />
            Télécharger play.bat
          </Button>
          <Button href={LINKS.release} external variant="outline" size="lg">
            <GithubIcon className="size-4" />
            Voir la release
          </Button>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6875rem] tracking-[0.12em] text-faint uppercase">
          <span>Pack v{pack.packVersion}</span>
          <span aria-hidden>·</span>
          <span>Minecraft {pack.mcVersion}</span>
          <span aria-hidden>·</span>
          <span>{pack.loader}</span>
          <span aria-hidden>·</span>
          <span>{pack.modCount} mods</span>
          {builtAt && (
            <>
              <span aria-hidden>·</span>
              <span>compilé le {builtAt}</span>
            </>
          )}
        </p>
      </PageHero>

      {/* ---------------------------------------------------------------- */}
      <Section id="fonctionnement">
        <SectionHeading
          eyebrow="Ce qu'il fait"
          title="Cinq étapes, et rien d'autre."
          lead="Le launcher n'a pas de compte à créer, pas de boutique, pas d'options cachées. Voici l'intégralité de ce qu'il exécute, dans l'ordre."
        />
        <Chain layout="grid" className="mt-14" />
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section id="verification" className="border-t border-line bg-sand/40">
        <SectionHeading
          eyebrow="Transparence"
          title="Vous téléchargez un exécutable. Vous avez le droit de vous méfier."
          lead="Aucune page web ne peut prouver qu'un fichier est inoffensif, et on ne va pas prétendre le contraire. Ce qu'on peut faire, c'est vous donner de quoi vérifier vous-même."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.05} className="bg-page">
              <li className="h-full p-6 sm:p-7">
                <point.icon className="size-4.5 text-arch/80" />
                <h3 className="display mt-4 text-lg text-ink">{point.title}</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-mute">
                  {point.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>

        {/* L'avertissement Windows, dit avant que le joueur le rencontre. */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-gild/25 bg-gild/[0.05] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <TriangleAlert
                className="mt-0.5 size-5 shrink-0 text-gild"
                aria-hidden
              />
              <div>
                <h3 className="display text-lg text-ink sm:text-xl">
                  {SMARTSCREEN_NOTE.title}
                </h3>
                <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
                  {SMARTSCREEN_NOTE.body}
                </p>
                <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-mute">
                  {SMARTSCREEN_NOTE.action}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Les empreintes réelles, lues dans le manifeste public. */}
        <div className="mt-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="display text-2xl text-ink">
                  Empreintes des fichiers
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-mute">
                  Ces valeurs viennent du manifeste que le launcher lui-même
                  télécharge. Si une archive que vous récupérez rend la même
                  empreinte, c&apos;est le bon fichier.
                </p>
              </div>

              <span
                className={
                  pack.live
                    ? "flex items-center gap-2 rounded-full border border-arch/30 bg-arch/[0.07] px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.14em] text-arch uppercase"
                    : "flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.14em] text-faint uppercase"
                }
              >
                <CircleCheck className="size-3" aria-hidden />
                {pack.live ? "Lu dans le manifeste" : "Relevé de secours"}
              </span>
            </div>
          </Reveal>

          {!pack.live && (
            <Reveal delay={0.05}>
              <p className="mt-4 max-w-2xl text-[0.8125rem] leading-relaxed text-gild">
                Le manifeste n&apos;a pas pu être lu au moment de la génération
                de cette page : les valeurs ci-dessous sont celles du dernier
                relevé connu. La référence reste{" "}
                <a
                  href={MANIFEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  le manifeste public
                </a>
                .
              </p>
            </Reveal>
          )}

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {pack.archives.map((archive, i) => (
              <Reveal key={archive.key} delay={i * 0.06}>
                <div className="panel h-full p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <code className="font-mono text-sm text-arch">
                      {archive.label}
                    </code>
                    <span className="font-mono text-[0.6875rem] text-faint">
                      {formatBytes(archive.size)}
                    </span>
                  </div>

                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-mute">
                    {archive.contains}
                  </p>
                  <p className="mt-1 font-mono text-[0.6875rem] text-faint">
                    {archive.fileCount} fichiers vérifiés un à un
                  </p>

                  <p className="mt-5 mb-2 font-mono text-[0.5625rem] tracking-[0.16em] text-faint uppercase">
                    SHA-256
                  </p>
                  <CopyField
                    value={archive.sha256}
                    display={shortHash(archive.sha256, 12)}
                    label={`l'empreinte de ${archive.label}`}
                  />
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.18}>
              <div className="panel h-full p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <code className="font-mono text-sm text-arch">
                    portablemc.zip
                  </code>
                  <span className="font-mono text-[0.6875rem] text-faint">
                    {formatBytes(pack.engine.size)}
                  </span>
                </div>

                <p className="mt-3 text-[0.8125rem] leading-relaxed text-mute">
                  Le moteur qui installe et démarre Minecraft.{" "}
                  <a
                    href={ENGINE_SOURCE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-arch"
                  >
                    Projet open source
                  </a>
                  , indépendant de ce serveur.
                </p>

                <p className="mt-5 mb-2 font-mono text-[0.5625rem] tracking-[0.16em] text-faint uppercase">
                  SHA-256
                </p>
                <CopyField
                  value={pack.engine.sha256}
                  display={shortHash(pack.engine.sha256, 12)}
                  label="l'empreinte du moteur"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="panel mt-4 p-6">
              <p className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-ink">
                <Terminal className="size-4 text-arch/80" aria-hidden />
                Vérifier une archive vous-même
              </p>
              <p className="mt-2 max-w-3xl text-[0.875rem] leading-relaxed text-mute">
                Dans PowerShell, sur le fichier téléchargé. Le résultat doit
                correspondre, à la casse près, à l&apos;empreinte publiée
                ci-dessus.
              </p>
              <CopyField
                className="mt-4"
                value="Get-FileHash -Algorithm SHA256 .\mods.zip"
                label="la commande de vérification"
              />

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 text-[0.8125rem]">
                <a
                  href={MANIFEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-mute transition-colors hover:text-arch"
                >
                  Voir le manifeste complet
                  <ExternalLink className="size-3" aria-hidden />
                </a>
                <a
                  href={LINKS.release}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-mute transition-colors hover:text-arch"
                >
                  Voir tous les fichiers publiés
                  <ExternalLink className="size-3" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section id="configuration" className="border-t border-line">
        <SectionHeading
          eyebrow="Avant de lancer"
          title="Ce qu'il vous faut."
          lead="Un modpack de 340 mods demande une machine correcte. Voici les chiffres réels, sans arrondi optimiste."
        />

        <dl className="mt-14 divide-y divide-line border-y border-line">
          {REQUIREMENTS.map((req, i) => (
            <Reveal key={req.label} delay={i * 0.05}>
              <div className="grid gap-2 py-6 sm:grid-cols-[10rem_12rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-faint uppercase">
                  {req.label}
                </dt>
                <dd className="numeric text-lg">{req.value}</dd>
                {req.note && (
                  <dd className="text-[0.875rem] leading-relaxed text-mute">
                    {req.note}
                  </dd>
                )}
              </div>
            </Reveal>
          ))}
        </dl>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section id="installation" className="border-t border-line bg-sand/40">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Installation"
              title="Cinq minutes, une seule fois."
              lead="Le premier lancement télécharge tout. Les suivants démarrent en quelques secondes."
            />

            <Reveal delay={0.2}>
              <Button href={DOWNLOAD_URL} external size="lg" className="mt-8">
                <Download className="size-4" aria-hidden />
                Télécharger play.bat
              </Button>
            </Reveal>
          </div>

          <ol>
            {INSTALL_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="flex gap-6 border-t border-line py-7 last:border-b">
                  <span className="numeric shrink-0 text-xl text-arch/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.0625rem] font-medium text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section id="options" className="border-t border-line" tight>
        <Reveal>
          <h2 className="display text-2xl text-ink sm:text-3xl">
            Options avancées
          </h2>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-mute">
            À passer en argument du script, depuis un raccourci ou une console.
            Utiles pour dépanner sans tout réinstaller.
          </p>
        </Reveal>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {LAUNCHER_FLAGS.map((flag, i) => (
            <Reveal key={flag.flag} delay={i * 0.05} className="bg-page">
              <div className="flex h-full flex-col gap-2 p-5 sm:p-6">
                <dt>
                  <code className="font-mono text-sm text-arch">{flag.flag}</code>
                </dt>
                <dd className="text-[0.875rem] leading-relaxed text-mute">
                  {flag.effect}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section id="faq" className="border-t border-line bg-sand/40">
        <SectionHeading eyebrow="Questions fréquentes" title="Le reste." />
        <div className="mt-12">
          <Faq items={LAUNCHER_FAQ} />
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-[0.9375rem] leading-relaxed text-mute">
            Une question qui n&apos;est pas là ? Elle a sa place sur la chaîne,
            en direct, ou sur le Discord dès qu&apos;il ouvre.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
