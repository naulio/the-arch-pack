/**
 * Le triple chevron.
 *
 * C'est le motif du monde : il est gravé sur les ruines, il sert de sceau
 * à la Guilde, et il est frappé sur la monnaie. Il tient lieu de logo au
 * projet, ce qui évite d'inventer une marque qui n'existe pas.
 */

type Props = {
  className?: string;
  /** Rend le premier chevron plus pâle que le dernier — utile en grand. */
  graded?: boolean;
  title?: string;
};

export function Chevrons({ className, graded = false, title }: Props) {
  return (
    <svg
      viewBox="0 0 26 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d="M3 6.5 8.2 12 3 17.5" opacity={graded ? 0.4 : 1} />
      <path d="M9.9 6.5 15.1 12 9.9 17.5" opacity={graded ? 0.7 : 1} />
      <path d="M16.8 6.5 22 12 16.8 17.5" />
    </svg>
  );
}
