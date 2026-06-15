"use client";

import { Play, Pause } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import { Button } from "@/components/ui/button";

export function HeroListenButton({ label }: { label: string }) {
  const { toggle, isActive, hasStream } = usePlayer();
  const text = !hasStream
    ? "Antenne bientôt en ligne"
    : isActive
      ? "En direct — pause"
      : label;
  return (
    <Button
      variant="primary"
      size="lg"
      onClick={toggle}
      aria-disabled={!hasStream}
      aria-pressed={isActive}
      className="sheen font-display"
    >
      {isActive ? (
        <Pause className="size-5" />
      ) : (
        <Play className="size-5 translate-x-0.5" />
      )}
      {text}
    </Button>
  );
}
