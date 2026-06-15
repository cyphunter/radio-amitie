"use client";

import { useEffect } from "react";

export default function Error({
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
    <section className="flex min-h-[78vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="text-grad font-display text-[clamp(4rem,18vw,9rem)] font-extrabold leading-none">
        500
      </p>
      <h1 className="mt-4 text-h3 font-extrabold text-fg">Un grésillement sur la ligne</h1>
      <p className="mt-4 max-w-md text-fg-soft">
        Une erreur est survenue. Réessayez dans un instant.
        {error.digest ? (
          <span className="console mt-2 block text-xs text-faint">Référence : {error.digest}</span>
        ) : null}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-mint px-7 py-3.5 font-display font-semibold text-night transition-colors hover:bg-mint/90"
      >
        Réessayer
      </button>
    </section>
  );
}
