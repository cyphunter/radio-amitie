"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  /** Décalage d'entrée en secondes. */
  delay?: number;
  /** Translation verticale d'entrée (px). */
  y?: number;
  className?: string;
};

/**
 * Reveal au scroll en CSS pur (IntersectionObserver + transition), sans lib motion.
 * FOUC-safe : visible par défaut (SSR / sans JS). Au mount, les éléments au-dessus
 * de la ligne de flottaison restent visibles ; ceux en dessous sont masqués puis
 * révélés à l'entrée dans le viewport. Neutralisé en reduced-motion (CSS).
 */
export function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (reduced || inView) {
      el.setAttribute("data-reveal", "in");
      return;
    }
    el.setAttribute("data-reveal", "out");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-reveal", "in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn("reveal", className)}
      style={
        {
          "--ry": `${y}px`,
          transitionDelay: delay ? `${delay}s` : undefined,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
