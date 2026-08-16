"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { NAV, SITE } from "@/config/site";
import { useScrolled } from "@/lib/browser";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * En-tête du site.
 *
 * Transparent tant qu'on est en haut du hero, puis il se pose : fond
 * flouté et filet bas. Sur mobile, le menu prend tout l'écran — un menu
 * déroulant de 200 px sur un téléphone, c'est une liste illisible.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  // La navigation ferme le menu : sans ça, un lien interne laisse le panneau
  // ouvert par-dessus la nouvelle page. L'ajustement se fait pendant le rendu
  // plutôt que dans un effet — le panneau n'est jamais peint une fois de trop.
  const [routeAtOpen, setRouteAtOpen] = useState(pathname);
  if (routeAtOpen !== pathname) {
    setRouteAtOpen(pathname);
    setOpen(false);
  }

  // Panneau ouvert : on bloque le défilement du document derrière.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-page"
      >
        Aller au contenu
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-all duration-500 ease-[var(--ease-out-quint)]",
          scrolled || open
            ? "border-b border-line bg-page/85 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="container-page flex h-full items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300",
                      isActive(item.href)
                        ? "text-ink"
                        : "text-mute hover:text-ink-soft",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <motion.span
                        layoutId={reduced ? undefined : "nav-active"}
                        className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-arch"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/launcher" size="md" className="max-sm:hidden">
              <Download className="size-4" aria-hidden />
              Télécharger
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid size-10 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-page/98 pt-[var(--header-h)] backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Navigation mobile"
              className="container-page flex h-full flex-col overflow-y-auto pt-8 pb-10"
            >
              <ul className="flex flex-col">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: reduced ? 0 : 0.05 + i * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      className="flex flex-col gap-1 py-5 transition-colors active:text-arch"
                    >
                      <span
                        className={cn(
                          "display text-3xl",
                          isActive(item.href) ? "text-arch" : "text-ink",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="text-sm text-mute">{item.hint}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <Button href="/launcher" size="lg" className="w-full">
                  <Download className="size-4" aria-hidden />
                  Télécharger le launcher
                </Button>
                <p className="mt-4 text-center font-mono text-[0.6875rem] tracking-wider text-faint">
                  {SITE.fullName.toUpperCase()}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
