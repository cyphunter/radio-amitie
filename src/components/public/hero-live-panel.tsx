"use client";

import { Play, Pause, Loader2 } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import { Visualizer } from "@/components/player/visualizer";
import { OnAirBadge } from "@/components/ui/on-air-badge";
import { cn } from "@/lib/utils";

/**
 * Panneau « EN DIRECT » du hero — objet vedette type régie de diffusion.
 * Registre mono (Space Grotesk) pour la donnée. Remplace l'ancienne pastille.
 */
export function HeroLivePanel() {
  const { status, isActive, hasStream, nowPlaying, cover, stationName, toggle } = usePlayer();
  const buffering = status === "buffering";
  const error = status === "error";

  const track = !hasStream
    ? "Antenne bientôt en ligne"
    : error
      ? "Flux indisponible"
      : buffering
        ? "Connexion au direct…"
        : nowPlaying;

  const statusText = !hasStream
    ? "Bientôt à l'antenne"
    : error
      ? "Flux indisponible"
      : buffering
        ? "Connexion…"
        : isActive
          ? "Lecture en cours"
          : "En pause";

  return (
    <div className="card-edge p-5 sm:p-6">
      {/* En-tête */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <OnAirBadge
            live={hasStream}
            pulse={isActive}
            label={hasStream ? "En direct" : "Bientôt"}
          />
          {isActive ? (
            <span className="equalizer is-live h-3.5" aria-hidden="true">
              <span /><span /><span /><span /><span />
            </span>
          ) : null}
        </div>
        <span className="console text-micro uppercase tracking-[0.18em] text-faint">99.2 FM</span>
      </div>

      <hr className="rule my-4" />

      {/* Now-playing */}
      <div className="flex items-center gap-3.5">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-sm border border-line bg-surface-2">
          {cover && hasStream && !error ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt="" aria-hidden="true" className="size-full object-cover" />
          ) : (
            <span className="grid size-full place-items-center">
              <span className="equalizer h-5" aria-hidden="true">
                <span /><span /><span /><span /><span />
              </span>
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="console text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-mint">
            À l&apos;antenne maintenant
          </p>
          <p className="console mt-1 truncate text-sm text-fg">{track}</p>
          <p className="console mt-0.5 truncate text-micro text-mute">{stationName}</p>
        </div>
      </div>

      {/* VU-mètre */}
      <Visualizer active={isActive} className="mt-5 h-8 w-full opacity-90" />

      <hr className="rule my-5" />

      {/* Pied : play + statut */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-disabled={!hasStream}
          aria-pressed={isActive}
          aria-label={
            !hasStream ? "Antenne bientôt en ligne" : isActive ? "Mettre le direct en pause" : "Écouter le direct"
          }
          className={cn(
            "grid size-14 shrink-0 place-items-center rounded-full border transition-colors",
            isActive
              ? "border-mint bg-mint text-night"
              : "border-mint/70 text-mint hover:bg-mint/10",
            !hasStream && "cursor-not-allowed border-line text-faint hover:bg-transparent",
          )}
        >
          {buffering ? (
            <Loader2 className="size-6 animate-spin" />
          ) : isActive ? (
            <Pause className="size-6" />
          ) : (
            <Play className="size-6 translate-x-0.5" />
          )}
        </button>
        <div className="min-w-0">
          <p className="console text-micro uppercase tracking-[0.16em] text-faint">Statut</p>
          <p className="console truncate text-sm text-fg-soft" role="status" aria-live="polite">
            {statusText}
          </p>
        </div>
      </div>
    </div>
  );
}
