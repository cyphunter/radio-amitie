"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Effet « magnétique » : l'élément se décale vers le curseur au survol
 * (transform + transition CSS, zéro lib). Desktop (pointeur fin) uniquement,
 * neutralisé en reduced-motion.
 */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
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
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        "transition-transform duration-200 ease-[var(--ease-out-expo)] [will-change:transform] motion-reduce:!transform-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
