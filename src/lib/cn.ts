/**
 * Concaténation de classes.
 *
 * Volontairement minimale : le site n'a pas besoin de résoudre les
 * conflits Tailwind, les composants ne se surchargent jamais entre eux.
 * Une dépendance de moins.
 */
export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
