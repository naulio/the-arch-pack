import { NextResponse } from "next/server";
import { getTwitchStatus } from "@/lib/twitch";

/**
 * Statut du direct, exposé au navigateur.
 *
 * Seul point de contact entre le client et l'API Twitch. Le secret reste
 * côté serveur ; ce qui sort d'ici est public de toute façon (titre du
 * direct, jeu, nombre de spectateurs).
 */

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await getTwitchStatus();

  return NextResponse.json(status, {
    headers: {
      // Une minute de cache partagé : assez pour absorber les rafales de
      // visites sans jamais afficher un direct terminé depuis longtemps.
      "cache-control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
