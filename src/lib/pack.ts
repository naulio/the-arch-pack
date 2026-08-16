import "server-only";

/**
 * Lecture du manifeste public du modpack.
 *
 * `pack.json` est le fichier que le launcher télécharge à chaque démarrage
 * pour savoir quoi installer. Le site lit exactement le même fichier : les
 * versions, les tailles et les empreintes affichées ne sont donc jamais
 * recopiées à la main, elles viennent de la source que le joueur peut
 * vérifier lui-même.
 */

/** Racine de la distribution. Les URL de release sont volontairement figées. */
export const RELEASE_BASE =
  "https://github.com/naulio/the-arch-pack/releases/download/v1.0.0";

/** Le seul fichier que le joueur télécharge. Il amorce tout le reste. */
export const DOWNLOAD_URL = `${RELEASE_BASE}/play.bat`;
export const MANIFEST_URL = `${RELEASE_BASE}/pack.json`;
export const ENGINE_SOURCE_URL = "https://github.com/mindstorm38/portablemc";

type ManifestArchive = {
  url: string;
  size: number;
  sha256: string;
  purge?: string;
  files?: { path: string; size: number; sha1: string }[];
};

type RawManifest = {
  packName: string;
  packVersion: string;
  builtAt: string;
  mcVersion: string;
  loader: string;
  engine: { url: string; size: number; sha256: string; exe: string };
  archives: Record<"mods" | "overrides", ManifestArchive>;
};

export type PackArchive = {
  key: "mods" | "overrides";
  label: string;
  /** Ce que l'archive contient, en clair. */
  contains: string;
  size: number;
  sha256: string;
  fileCount: number;
};

export type PackInfo = {
  packName: string;
  packVersion: string;
  builtAt: string | null;
  mcVersion: string;
  /** « neoforge::21.1.248 » devient « NeoForge 21.1.248 ». */
  loader: string;
  modCount: number;
  configCount: number;
  totalBytes: number;
  archives: PackArchive[];
  engine: { size: number; sha256: string; exe: string };
  /** Faux si le manifeste n'a pas pu être lu et qu'on sert la copie de secours. */
  live: boolean;
};

/**
 * Copie de secours.
 *
 * Relevée sur le manifeste du 15 août 2026 (pack 1.7.0). Elle ne sert que
 * si GitHub est injoignable au moment du rendu : la page reste complète et
 * signale elle-même qu'elle affiche un relevé daté.
 */
const FALLBACK: RawManifest = {
  packName: "The Arch S1",
  packVersion: "1.7.0",
  builtAt: "2026-08-15T23:44:48",
  mcVersion: "1.21.1",
  loader: "neoforge::21.1.248",
  engine: {
    url: `${RELEASE_BASE}/portablemc.zip`,
    size: 3227982,
    sha256: "ab8b39c3b37087ca1367066aa714821c95bdfc8f89429553e22f9fccec98035e",
    exe: "portablemc.exe",
  },
  archives: {
    mods: {
      url: `${RELEASE_BASE}/mods.zip`,
      size: 1139306000,
      sha256: "bdcec880c50228e9a2a4b519837414fd42a55665a20b4bae1beacc43ce97465c",
      files: new Array(340).fill(null).map(() => ({ path: "", size: 0, sha1: "" })),
    },
    overrides: {
      url: `${RELEASE_BASE}/overrides.zip`,
      size: 40225745,
      sha256: "75531985a38e952560c629839779da6b5b6d78cf66197dc8d79f4ae33bb95444",
      files: new Array(773).fill(null).map(() => ({ path: "", size: 0, sha1: "" })),
    },
  },
};

/** « neoforge::21.1.248 » → « NeoForge 21.1.248 ». */
function formatLoader(raw: string): string {
  const [name, version] = raw.split("::");
  const pretty =
    name?.toLowerCase() === "neoforge"
      ? "NeoForge"
      : name
        ? name[0].toUpperCase() + name.slice(1)
        : "";
  return [pretty, version].filter(Boolean).join(" ");
}

/**
 * Le manifeste est du JSON public sans schéma garanti : on ne fait
 * confiance à aucun champ sans l'avoir vérifié.
 */
function isRawManifest(value: unknown): value is RawManifest {
  if (typeof value !== "object" || value === null) return false;
  const m = value as Partial<RawManifest>;
  return (
    typeof m.packVersion === "string" &&
    typeof m.mcVersion === "string" &&
    typeof m.loader === "string" &&
    typeof m.engine?.sha256 === "string" &&
    typeof m.archives?.mods?.sha256 === "string" &&
    typeof m.archives?.overrides?.sha256 === "string"
  );
}

function shape(raw: RawManifest, live: boolean): PackInfo {
  const mods = raw.archives.mods;
  const overrides = raw.archives.overrides;
  const built = Number.isNaN(Date.parse(raw.builtAt)) ? null : raw.builtAt;

  return {
    packName: raw.packName,
    packVersion: raw.packVersion,
    builtAt: built,
    mcVersion: raw.mcVersion,
    loader: formatLoader(raw.loader),
    modCount: mods.files?.length ?? 0,
    configCount: overrides.files?.length ?? 0,
    totalBytes: mods.size + overrides.size + raw.engine.size,
    engine: {
      size: raw.engine.size,
      sha256: raw.engine.sha256,
      exe: raw.engine.exe,
    },
    archives: [
      {
        key: "mods",
        label: "mods.zip",
        contains: "Les mods du pack, un fichier .jar par mod.",
        size: mods.size,
        sha256: mods.sha256,
        fileCount: mods.files?.length ?? 0,
      },
      {
        key: "overrides",
        label: "overrides.zip",
        contains: "Configurations, packs de ressources et shaders.",
        size: overrides.size,
        sha256: overrides.sha256,
        fileCount: overrides.files?.length ?? 0,
      },
    ],
    live,
  };
}

/**
 * Lit le manifeste distant. Le résultat est mis en cache une heure : la page
 * reste statique et rapide, tout en suivant les mises à jour du pack sans
 * qu'on ait à redéployer le site.
 */
export async function getPackInfo(): Promise<PackInfo> {
  try {
    const res = await fetch(MANIFEST_URL, {
      next: { revalidate: 3600 },
      headers: { accept: "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json: unknown = await res.json();
    if (!isRawManifest(json)) throw new Error("Manifeste au format inattendu");

    return shape(json, true);
  } catch {
    return shape(FALLBACK, false);
  }
}
