import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Chevrons } from "@/components/brand/Chevrons";
import { NAV } from "@/config/site";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[80svh] items-center overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(100% 95% at 50% 114%, #ffffff 0%, #f8f8f6 30%, #f7f7f5 70%)",
        }}
      />

      <div className="container-page py-24 text-center">
        <Chevrons className="mx-auto h-5 w-auto text-arch/50" graded />

        <p className="eyebrow mt-8">Erreur 404</p>

        <h1 className="display mx-auto mt-5 max-w-2xl text-[2.25rem] sm:text-[3rem]">
          Cette page n&apos;existe pas. La carte était fausse.
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft">
          L&apos;adresse demandée ne mène nulle part. Ça arrive aussi dans le
          carnet : elle s&apos;est trompée sur certaines choses.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Revenir à l&apos;accueil
          </Button>
          <Button href="/launcher" size="lg" variant="outline">
            Télécharger le launcher
          </Button>
        </div>

        <nav aria-label="Pages du site" className="mt-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-mute transition-colors hover:text-arch"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
