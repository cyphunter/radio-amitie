"use client";

import { Play, Pause, Loader2, Volume2, VolumeX } from "lucide-react";
import { usePlayer } from "./player-provider";
import { Visualizer } from "./visualizer";
import { OnAirBadge } from "@/components/ui/on-air-badge";
import { cn } from "@/lib/utils";

export function RadioPlayer() {
  const {
    status,
    isActive,
    hasStream,
    stationName,
    nowPlaying,
    cover,
    volume,
    muted,
    toggle,
    setVolume,
    toggleMute,
  } = usePlayer();

  const buffering = status === "buffering";
  const error = status === "error";

  const trackLabel = !hasStream
    ? "Antenne bientôt en ligne"
    : error
      ? "Flux indisponible — réessayez plus tard"
      : buffering
        ? "Connexion au direct…"
        : nowPlaying;

  const liveStatus = !hasStream
    ? "Antenne bientôt en ligne"
    : error
      ? "Le flux est indisponible"
      : buffering
        ? "Connexion au direct en cours"
        : isActive
          ? "En direct, lecture en cours"
          : "Lecture en pause";

  const vol = muted ? 0 : volume;
  const fill = `linear-gradient(90deg, var(--color-mint) ${vol * 100}%, var(--color-surface-2) ${vol * 100}%)`;

  return (
    <div
      className="glass-player fixed inset-x-0 bottom-0 z-50"
      style={{ height: "var(--player-h)", paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label="Lecteur radio en direct"
    >
      <div className="shell-wide flex h-full items-center gap-3 sm:gap-4">
        {/* Play / Pause */}
        <button
          type="button"
          onClick={toggle}
          aria-disabled={!hasStream}
          aria-pressed={isActive}
          aria-label={
            !hasStream
              ? "Antenne bientôt en ligne"
              : isActive
                ? "Mettre le direct en pause"
                : "Écouter le direct"
          }
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-full border transition-colors duration-200",
            isActive ? "border-mint bg-mint text-night" : "border-mint/70 text-mint hover:bg-mint/10",
            !hasStream && "cursor-not-allowed border-line text-faint hover:bg-transparent",
          )}
        >
          {buffering ? (
            <Loader2 className="size-5 animate-spin" />
          ) : isActive ? (
            <Pause className="size-5" />
          ) : (
            <Play className="size-5 translate-x-0.5" />
          )}
        </button>

        {/* Pochette du titre en cours (si dispo) */}
        {cover && hasStream && !error ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt=""
            width={44}
            height={44}
            className="hidden size-11 shrink-0 rounded-sm border border-line object-cover sm:block"
            aria-hidden="true"
          />
        ) : null}

        {/* Identité + now-playing */}
        <div className="min-w-0 flex-1 sm:flex-none sm:w-72">
          <div className="flex items-center gap-2">
            <OnAirBadge
              live={isActive}
              pulse={isActive}
              label={!hasStream ? "Bientôt" : isActive ? "En direct" : "99.2 FM"}
            />
            <span className="console hidden text-micro text-faint md:inline">{stationName}</span>
          </div>
          <p className="console mt-0.5 truncate text-sm text-fg-soft">{trackLabel}</p>
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {liveStatus}
        </span>

        {/* Visualizer */}
        <Visualizer active={isActive} className="hidden h-9 w-44 shrink-0 opacity-90 lg:block" />

        {/* Volume (desktop) */}
        <div className="ml-auto hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? "Réactiver le son" : "Couper le son"}
            className="grid size-11 place-items-center rounded-full text-mute transition-colors hover:text-mint"
          >
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={vol}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
            className="fader w-28"
            style={{ background: fill }}
          />
        </div>

        {/* Mute (mobile) */}
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? "Réactiver le son" : "Couper le son"}
          className="ml-auto grid size-9 place-items-center rounded-full text-mute transition-colors hover:text-mint sm:hidden"
        >
          {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
        </button>
      </div>
    </div>
  );
}
