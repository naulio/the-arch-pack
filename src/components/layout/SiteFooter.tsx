import Link from "next/link";
import { GithubIcon, TwitchIcon, DiscordIcon } from "@/components/brand/BrandIcons";
import { Chevrons } from "@/components/brand/Chevrons";
import { LINKS, NAV, SITE, SERVER, isDiscordReady, CREATOR } from "@/config/site";
import { getPackInfo } from "@/lib/pack";

/**
 * Pied de page.
 *
 * Reprend la version réelle du pack, lue dans le manifeste : la valeur
 * affichée en bas de chaque page est celle que le launcher installera.
 */
export async function SiteFooter() {
  const pack = await getPackInfo();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-line bg-sand">
      {/* Filet lumineux : le seul rappel de l'Arche en bas de page. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(151,118,47,0.45) 50%, transparent)",
        }}
      />

      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <div className="flex items-center gap-3">
              <Chevrons className="h-4 w-auto text-arch" graded />
              <span className="text-sm font-semibold tracking-[0.22em] text-ink">
                THE ARCH
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
              SMP Minecraft semi-RP sur modpack maison. Vous vous réveillez au
              pied d&apos;une Arche éteinte, et personne ne vous attendait.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <IconLink href={LINKS.twitch} label="Chaîne Twitch">
                <TwitchIcon className="size-4" />
              </IconLink>
              <IconLink href={LINKS.github} label="Dépôt de distribution sur GitHub">
                <GithubIcon className="size-4" />
              </IconLink>
              {isDiscordReady ? (
                <IconLink href={LINKS.discord} label="Serveur Discord">
                  <DiscordIcon className="size-4" />
                </IconLink>
              ) : (
                <span
                  title="Le serveur Discord n'est pas encore ouvert."
                  className="grid size-9 cursor-not-allowed place-items-center rounded-lg border border-line text-faint"
                >
                  <DiscordIcon className="size-4" />
                  <span className="sr-only">Discord — pas encore ouvert</span>
                </span>
              )}
            </div>
          </div>

          <FooterColumn title="Le site">
            {NAV.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Jouer">
            <FooterLink href="/launcher">Télécharger le launcher</FooterLink>
            <FooterLink href="/launcher#installation">Installation</FooterLink>
            <FooterLink href="/launcher#verification">Vérifier les fichiers</FooterLink>
            <FooterLink href="/launcher#faq">Questions fréquentes</FooterLink>
          </FooterColumn>

          <FooterColumn title="Le pack">
            <FooterItem label="Minecraft" value={pack.mcVersion} />
            <FooterItem label="Chargeur" value={pack.loader} />
            <FooterItem label="Pack" value={`v${pack.packVersion}`} />
            <FooterItem label="Mods" value={String(pack.modCount)} />
            <FooterItem
              label="Serveur"
              value={SERVER.address ?? "communiquée aux joueurs"}
            />
          </FooterColumn>
        </div>

        <div className="rule-fade my-10" />

        <div className="flex flex-col gap-4 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name} — projet indépendant de {CREATOR.pseudo}.
          </p>
          <p className="max-w-xl sm:text-right">
            Projet non officiel, sans lien avec Mojang Studios ni Microsoft.
            Minecraft est une marque de Mojang Studios.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="eyebrow mb-4">{title}</h3>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-mute transition-colors duration-200 hover:text-arch"
      >
        {children}
      </Link>
    </li>
  );
}

function FooterItem({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-baseline justify-between gap-3 text-sm">
      <span className="text-faint">{label}</span>
      <span className="font-mono text-xs text-ink-soft">{value}</span>
    </li>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center rounded-lg border border-line text-mute transition-all duration-300 hover:border-arch/40 hover:text-arch"
    >
      {children}
    </a>
  );
}
