import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Bouton unique du site. Trois variantes, deux tailles — au-delà, c'est
 * que la maquette est en train de partir dans tous les sens.
 *
 * Rend un <a>, un <Link> ou un <button> selon les props, sans jamais
 * changer d'apparence.
 */

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "whitespace-nowrap transition-all duration-300 ease-[var(--ease-out-quint)] " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<Variant, string> = {
  // La seule tache sombre d'une page claire : réservée à l'action principale.
  primary:
    "bg-ink text-page shadow-[var(--shadow-card)] " +
    "hover:bg-[#2a2c32] hover:shadow-[var(--shadow-lift)] active:translate-y-px",
  outline:
    "border border-line-strong bg-paper text-ink shadow-[var(--shadow-card)] " +
    "hover:border-ink/30 hover:bg-paper-2 active:translate-y-px",
  ghost: "text-mute hover:bg-ink/[0.05] hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

type Shared = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AsLink = Shared & {
  href: string;
  /** Force l'ouverture dans un nouvel onglet. Déduit pour les URL absolues. */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

type AsButton = Shared & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  // La présence de `href` distingue les deux formes ; TypeScript restreint
  // l'union à partir de ce test, il n'y a rien à caster.
  if ("href" in props) {
    const {
      href,
      external,
      variant = "primary",
      size = "md",
      className,
      children,
      ...rest
    } = props;

    const classes = cn(base, variants[variant], sizes[size], className);

    if (external || /^(https?:|mailto:)/i.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className,
    children,
    type = "button",
    ...rest
  } = props;

  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
