import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Chain } from "@/components/launcher/Chain";
import { DOWNLOAD_URL } from "@/lib/pack";
import type { PackInfo } from "@/lib/pack";
import { formatBytes } from "@/lib/format";

/**
 * Aperçu du launcher sur la page d'accueil.
 *
 * Le détail — empreintes, configuration, dépannage — est sur /launcher.
 * Ici, on répond à deux questions seulement : à quoi ça sert, et
 * qu'est-ce que ça fait exactement de ma machine.
 */
export function LauncherTeaser({ pack }: { pack: PackInfo }) {
  return (
    <Section id="launcher" className="border-t border-line">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow mb-5">Le launcher</p>

            <h2 className="display text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem]">
              Un fichier. Le pack s&apos;installe et se met à jour tout seul.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
              Le pack n&apos;est publié sur aucune plateforme : il est assemblé
              pour ce serveur. Le launcher existe pour que tout le monde tourne
              sur exactement la même version, sans recopier un dossier de mods
              à la main et sans réinstaller à chaque correctif.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={DOWNLOAD_URL} external size="lg">
                <Download className="size-4" aria-hidden />
                Télécharger pour Windows
              </Button>
              <Button href="/launcher" variant="outline" size="lg">
                Comment ça marche
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <Fact label="Version du pack" value={`v${pack.packVersion}`} />
              <Fact label="Minecraft" value={pack.mcVersion} />
              <Fact label="Mods" value={String(pack.modCount)} />
              <Fact
                label="Premier téléchargement"
                value={formatBytes(pack.totalBytes)}
              />
            </dl>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-6 flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-mute">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-arch/70" aria-hidden />
              <span>
                Empreintes vérifiées avant chaque écriture, connexion par le
                service officiel Microsoft, rien d&apos;installé hors du dossier.
                Le détail est&nbsp;
                <a
                  href="/launcher#verification"
                  className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-arch hover:decoration-arch/50"
                >
                  vérifiable point par point
                </a>
                .
              </span>
            </p>
          </Reveal>
        </div>

        {/* La chaîne d'exécution, dans l'ordre réel du launcher. */}
        <Chain layout="column" />
      </div>
    </Section>
  );
}

/**
 * Étiquette au-dessus, valeur en dessous — mais l'ordre du balisage reste
 * dt puis dd. L'inversion est faite en CSS : les valeurs s'alignent ainsi
 * sur une seule ligne de base, même quand une étiquette passe sur deux
 * lignes.
 */
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col-reverse gap-1.5">
      <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-faint uppercase">
        {label}
      </dt>
      <dd className="numeric text-lg">{value}</dd>
    </div>
  );
}
