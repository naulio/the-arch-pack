import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

/**
 * Image de partage, générée à la construction du site.
 *
 * Même parti pris que le hero : parchemin, deux montants de pierre, le
 * jour qui passe entre les deux. Aucun fichier image à maintenir, et le
 * rendu reste net sur toutes les plateformes.
 */

export const alt = `${SITE.name} — SMP Minecraft ${SITE.season}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f6f2e8",
          backgroundImage:
            "radial-gradient(85% 72% at 50% 122%, #fffdf5 0%, #f5efe1 34%, #ebe3d1 72%)",
          color: "#241c12",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Les deux montants, très schématiques. */}
        <div
          style={{
            position: "absolute",
            left: 226,
            bottom: 0,
            width: 70,
            height: 452,
            background: "linear-gradient(to top, #bdb094, #ddd3bd)",
            transform: "skewX(1.4deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 226,
            bottom: 0,
            width: 70,
            height: 452,
            background: "linear-gradient(to top, #bdb094, #ddd3bd)",
            transform: "skewX(-1.4deg)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="52" height="48" viewBox="0 0 26 24" fill="none">
            <g
              stroke="#2e5b55"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6.5 8.2 12 3 17.5" opacity="0.4" />
              <path d="M9.9 6.5 15.1 12 9.9 17.5" opacity="0.7" />
              <path d="M16.8 6.5 22 12 16.8 17.5" />
            </g>
          </svg>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 10,
              fontWeight: 600,
              color: "#6d5e48",
            }}
          >
            THE ARCH
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.06,
              fontWeight: 600,
              letterSpacing: -1.5,
              maxWidth: 900,
            }}
          >
            Vous vous réveillez au pied d&apos;une Arche éteinte.
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 27,
              color: "#6d5e48",
              maxWidth: 860,
            }}
          >
            SMP Minecraft semi-RP · 1.21.1 · 340 mods · 2 806 quêtes écrites à
            la main
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 21,
            color: "#9a8b74",
            letterSpacing: 2,
          }}
        >
          <span>SAISON 1</span>
          <span>{SITE.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
