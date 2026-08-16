import type { MetadataRoute } from "next";
import { SITE, NAV } from "@/config/site";

/**
 * Plan du site.
 *
 * Construit à partir de la navigation : ajouter une page à NAV suffit à
 * l'y faire apparaître, il n'y a pas de seconde liste à tenir à jour.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...NAV.map((item) => ({
      url: `${SITE.url}${item.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      // La page du launcher est la destination utile du site : elle passe
      // devant les autres pages secondaires.
      priority: item.href === "/launcher" ? 0.9 : 0.7,
    })),
  ];
}
