/** Formatages partagés, en conventions françaises. */

/** 1139306000 → « 1,06 Go ». Base 1024, arrondi lisible. */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";

  const units = ["o", "ko", "Mo", "Go"];
  const exponent = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024)),
  );
  const value = bytes / 1024 ** exponent;

  return `${value.toLocaleString("fr-FR", {
    maximumFractionDigits: value < 10 && exponent > 1 ? 2 : 0,
  })} ${units[exponent]}`;
}

/** ISO → « 15 août 2026 ». Rend null si la date est inexploitable. */
export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Coupe une empreinte pour l'affichage : « bdcec880…ce97465c ». */
export function shortHash(hash: string, edge = 8): string {
  if (hash.length <= edge * 2 + 1) return hash;
  return `${hash.slice(0, edge)}…${hash.slice(-edge)}`;
}
