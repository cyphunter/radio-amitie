"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Inclinaison 3D légère au survol (suit le curseur). transform + transition CSS,
 * zéro lib. Desktop (pointeur fin) uniquement, neutralisée en reduced-motion.
 */
export function TiltCard({
  children,
  className,
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 2 * max;
    const ry = (px - 0.5) * 2 * max;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        "transition-transform duration-300 ease-[var(--ease-out-expo)] [transform-style:preserve-3d] [will-change:transform] motion-reduce:!transform-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
