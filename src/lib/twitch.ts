import "server-only";
import { TWITCH_CHANNEL } from "@/config/site";

/**
 * Statut de la chaîne Twitch, côté serveur uniquement.
 *
 * L'API Twitch demande un identifiant et un secret d'application. Le secret
 * ne doit jamais atteindre le navigateur : tout ce fichier tourne sur le
 * serveur, et le client ne parle qu'à /api/twitch, qui ne renvoie que des
 * informations publiques (titre, jeu, spectateurs, miniature).
 *
 * Variables d'environnement attendues :
 *   TWITCH_CLIENT_ID       identifiant de l'application
 *   TWITCH_CLIENT_SECRET   secret de l'application
 *
 * Sans elles, le site reste parfaitement fonctionnel : la carte affiche la
 * chaîne sans son statut en direct, au lieu de mentir sur son état.
 */

export type TwitchStatus =
  | { configured: false }
  | { configured: true; live: false; checkedAt: string }
  | {
      configured: true;
      live: true;
      checkedAt: string;
      title: string;
      game: string | null;
      viewers: number;
      startedAt: string;
      /** Miniature Twitch, dimensions déjà substituées. */
      thumbnail: string;
    };

type CachedToken = { token: string; expiresAt: number };
let cachedToken: CachedToken | null = null;

async function getAppToken(
  clientId: string,
  clientSecret: string,
): Promise<string | null> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.token;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "client_credentials",
  });

  const res = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });

  if (!res.ok) return null;

  const json: unknown = await res.json();
  if (
    typeof json !== "object" ||
    json === null ||
    typeof (json as { access_token?: unknown }).access_token !== "string"
  ) {
    return null;
  }

  const token = (json as { access_token: string }).access_token;
  const expiresIn = Number((json as { expires_in?: unknown }).expires_in);

  cachedToken = {
    token,
    expiresAt: Date.now() + (Number.isFinite(expiresIn) ? expiresIn : 3600) * 1000,
  };
  return token;
}

/** Réponse Helix : on ne lit que les champs dont on se sert, après contrôle. */
type HelixStream = {
  title?: unknown;
  game_name?: unknown;
  viewer_count?: unknown;
  started_at?: unknown;
  thumbnail_url?: unknown;
};

export async function getTwitchStatus(): Promise<TwitchStatus> {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;

  if (!clientId || !clientSecret) return { configured: false };

  const checkedAt = new Date().toISOString();

  try {
    const token = await getAppToken(clientId, clientSecret);
    if (!token) return { configured: true, live: false, checkedAt };

    const res = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${encodeURIComponent(TWITCH_CHANNEL)}`,
      {
        headers: { "client-id": clientId, authorization: `Bearer ${token}` },
        cache: "no-store",
      },
    );

    if (!res.ok) {
      // Un jeton révoqué se reconnaît à un 401 : on le jette pour forcer
      // un renouvellement au prochain appel.
      if (res.status === 401) cachedToken = null;
      return { configured: true, live: false, checkedAt };
    }

    const json: unknown = await res.json();
    const data = (json as { data?: unknown })?.data;
    if (!Array.isArray(data) || data.length === 0) {
      return { configured: true, live: false, checkedAt };
    }

    const s = data[0] as HelixStream;
    const thumb =
      typeof s.thumbnail_url === "string"
        ? s.thumbnail_url.replace("{width}", "854").replace("{height}", "480")
        : "";

    return {
      configured: true,
      live: true,
      checkedAt,
      title: typeof s.title === "string" ? s.title : "En direct",
      game: typeof s.game_name === "string" && s.game_name ? s.game_name : null,
      viewers: typeof s.viewer_count === "number" ? s.viewer_count : 0,
      startedAt: typeof s.started_at === "string" ? s.started_at : checkedAt,
      thumbnail: thumb,
    };
  } catch {
    return { configured: true, live: false, checkedAt };
  }
}
