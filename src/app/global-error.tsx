"use client";

import { useEffect } from "react";
import "./globals.css";

/**
 * Capture les erreurs du root layout (que error.tsx ne couvre pas).
 * Doit rendre ses propres <html>/<body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="fr">
      <body style={{ background: "#070b0a", color: "#f1faf5" }}>
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p
            className="font-display text-[clamp(4rem,18vw,9rem)] font-extrabold leading-none"
            style={{ color: "#3be5aa" }}
          >
            500
          </p>
          <h1 className="mt-4 text-2xl font-bold">Un grésillement sur la ligne</h1>
          <p className="mt-4 max-w-md" style={{ color: "#cfe2d8" }}>
            Une erreur critique est survenue. Réessayez dans un instant.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 rounded-full px-7 py-3.5 font-semibold"
            style={{ background: "#3be5aa", color: "#070b0a" }}
          >
            Réessayer
          </button>
        </main>
      </body>
    </html>
  );
}
