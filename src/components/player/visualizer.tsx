"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

/**
 * Égaliseur / VU-mètre du lecteur. Rendu canvas procédural (zéro lib, ne route
 * PAS l'audio — un flux sans CORS couperait le son via Web Audio). Veille =
 * scintillement doux (toujours vivant) ; direct = pleine énergie + caps de crête
 * + lueur. Ramp d'énergie lissée pour une transition fondue au play/pause. rAF
 * coupé hors-viewport et onglet caché. Motif statique en reduced-motion.
 */

/** Rectangle à coins arrondis via arcTo (compat Safari 15.4 — pas de ctx.roundRect). */
function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function Visualizer({
  active,
  bars = 22,
  className,
}: {
  active: boolean;
  bars?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const activeRef = useRef(active);
  const ensureRunningRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const heights = new Array<number>(bars).fill(0.12);
    const peaks = new Array<number>(bars).fill(0.12);
    const phases = Array.from({ length: bars }, (_, i) => i * 0.7);

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const gradientFor = (h: number) => {
      const g = ctx.createLinearGradient(0, h, 0, 0);
      g.addColorStop(0, "#1abc9c");
      g.addColorStop(0.5, "#3be5aa");
      g.addColorStop(1, "#85f973");
      return g;
    };

    const paint = (target: (i: number) => number, ease: number, energy: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const gap = 2;
      const bw = (w - gap * (bars - 1)) / bars;
      const grad = gradientFor(h);
      const glow = energy * 7;
      for (let i = 0; i < bars; i++) {
        heights[i] += (target(i) - heights[i]) * ease;
        if (heights[i] >= peaks[i]) peaks[i] = heights[i];
        else peaks[i] += (heights[i] - peaks[i]) * 0.04;

        const bh = Math.max(2, heights[i] * h);
        const x = i * (bw + gap);
        const r = Math.min(bw / 2, 3);

        ctx.fillStyle = grad;
        if (glow > 0) {
          ctx.shadowColor = "rgba(59,229,170,0.8)";
          ctx.shadowBlur = glow;
        }
        rr(ctx, x, h - bh, bw, bh, r);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Cap de crête (visible surtout en direct).
        if (energy > 0.05) {
          const py = h - Math.max(peaks[i] * h, bh);
          ctx.fillStyle = `rgba(241,250,245,${0.25 + energy * 0.55})`;
          ctx.fillRect(x, Math.max(0, py - 1.5), bw, 1.5);
        }
      }
    };

    // ── reduced-motion : motif statique, aucune boucle ──
    if (reduced) {
      const pattern = [0.3, 0.6, 0.4, 0.8, 0.5, 0.7, 0.45, 0.9, 0.55, 0.65];
      const still = () => {
        resize();
        paint((i) => pattern[i % pattern.length], 1, 0);
      };
      still();
      window.addEventListener("resize", still);
      return () => window.removeEventListener("resize", still);
    }

    let raf = 0;
    let running = false;
    let inView = true;
    let visible = true;
    let energy = 0;

    const tick = (t: number) => {
      energy += ((activeRef.current ? 1 : 0) - energy) * 0.05;
      const amp = 0.12 + energy * 0.66;
      const base = 0.1 + energy * 0.06;
      const speed = 1.1 + energy * 1.6;
      const ease = 0.12 + energy * 0.2;
      paint(
        (i) => {
          const s1 = Math.sin(t * 0.0018 * speed + phases[i]) * 0.5 + 0.5;
          const s2 = Math.sin(t * 0.0049 * speed + phases[i] * 1.7) * 0.5 + 0.5;
          return base + amp * (s1 * 0.6 + s2 * 0.4);
        },
        ease,
        energy,
      );
      raf = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (running || !inView || !visible) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    ensureRunningRef.current = ensureRunning;

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) ensureRunning();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible) ensureRunning();
      else stop();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);

    ensureRunning();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
      ensureRunningRef.current = null;
    };
  }, [bars, reduced]);

  // Met à jour le ref hors-rendu + relance la boucle quand la lecture (re)démarre.
  useEffect(() => {
    activeRef.current = active;
    if (active) ensureRunningRef.current?.();
  }, [active]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
