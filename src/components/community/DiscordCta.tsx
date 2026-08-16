import { Clock } from "lucide-react";
import { DiscordIcon } from "@/components/brand/BrandIcons";
import { Button } from "@/components/ui/Button";
import { DISCORD_INVITE, isDiscordReady } from "@/config/site";

/**
 * Bouton Discord.
 *
 * Tant que le serveur n'est pas ouvert, le bouton est présent mais
 * désactivé et le dit clairement. On ne pointe jamais vers une invitation
 * qui n'existe pas, et on ne fait jamais croire le contraire.
 *
 * Le jour où DISCORD_INVITE devient une vraie URL, ce composant bascule
 * seul — aucun autre fichier à toucher.
 */

type Props = {
  size?: "md" | "lg";
  variant?: "primary" | "outline";
  className?: string;
  /** Texte du bouton une fois le serveur ouvert. */
  label?: string;
};

export function DiscordCta({
  size = "md",
  variant = "outline",
  className,
  label = "Rejoindre le Discord",
}: Props) {
  if (!isDiscordReady) {
    return (
      <Button
        size={size}
        variant={variant}
        className={className}
        disabled
        aria-disabled
        title="Le serveur Discord n'est pas encore ouvert."
      >
        <Clock className="size-4" aria-hidden />
        Discord — bientôt
      </Button>
    );
  }

  return (
    <Button href={DISCORD_INVITE} external size={size} variant={variant} className={className}>
      <DiscordIcon className="size-4" />
      {label}
    </Button>
  );
}
