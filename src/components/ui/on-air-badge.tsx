import { cn } from "@/lib/utils";

/**
 * Badge ON AIR / EN DIRECT réutilisable (player, hero, carte émission en cours).
 * L'information « live » est portée par le TEXTE (jamais par le seul mouvement).
 * `pulse` n'ajoute qu'un halo animé décoratif (coupé en reduced-motion).
 */
export function OnAirBadge({
  live = true,
  label,
  pulse = true,
  onMedia = false,
  className,
}: {
  live?: boolean;
  label?: string;
  pulse?: boolean;
  /** Posé sur une image/vidéo → fond opaque + ombrage pour rester lisible. */
  onMedia?: boolean;
  className?: string;
}) {
  const text = label ?? (live ? "En direct" : "Hors antenne");
  return (
    <span
      className={cn(
        "console inline-flex items-center gap-2 rounded-pill border px-3 py-1 text-micro font-semibold uppercase tracking-[0.18em]",
        live ? "border-onair/50 text-onair" : "border-line text-mute",
        onMedia
          ? "bg-night/75 backdrop-blur-sm [text-shadow:0_1px_8px_rgb(7_7_17/0.9)]"
          : live
            ? "bg-onair/10"
            : "",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block size-2 rounded-full",
          live ? "bg-onair" : "bg-mute",
          live && pulse && "motion-safe:animate-[onair-pulse_1.7s_ease-in-out_infinite]",
        )}
      />
      {text}
    </span>
  );
}
