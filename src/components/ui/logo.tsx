import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Wordmark Radio Amitié recréé en HTML/CSS (net à toute taille, dégradé exact
 * du logo : « Amitié » en menthe→citron). Le petit « mark » à gauche est un
 * égaliseur en dégradé — clin d'œil au direct.
 */
export function Logo({
  className,
  size = "md",
  href = "/",
  showTagline = false,
}: {
  className?: string;
  size?: "md" | "lg";
  href?: string | null;
  showTagline?: boolean;
}) {
  const big = size === "lg";
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded-[3px] bg-[image:var(--grad-brand)]",
          big ? "size-11" : "size-9",
        )}
      >
        <span className="flex items-end gap-[2px]" style={{ height: big ? 18 : 15 }}>
          <span className="w-[3px] rounded-full bg-night/85" style={{ height: "55%" }} />
          <span className="w-[3px] rounded-full bg-night/85" style={{ height: "100%" }} />
          <span className="w-[3px] rounded-full bg-night/85" style={{ height: "70%" }} />
          <span className="w-[3px] rounded-full bg-night/85" style={{ height: "40%" }} />
        </span>
      </span>

      <span className="font-display leading-[0.95]">
        <span className={cn("flex items-baseline gap-1.5", big ? "text-3xl" : "text-xl")}>
          <span className="font-bold tracking-tight text-fg">Radio</span>
          <span className="text-grad font-extrabold tracking-tight">Amitié</span>
        </span>
        <span
          className={cn(
            "console block font-semibold uppercase tracking-[0.28em] text-mint",
            big ? "text-xs" : "text-[0.6rem]",
          )}
        >
          99.2 FM
          {showTagline ? (
            <span className="ml-2 hidden font-normal normal-case tracking-normal text-faint sm:inline">
              · La fréquence de toutes les cultures
            </span>
          ) : null}
        </span>
      </span>
    </>
  );

  const classes = cn("group inline-flex items-center gap-2.5", className);

  if (href === null) {
    return (
      <span className={classes} role="img" aria-label="Radio Amitié 99.2 FM">
        {inner}
      </span>
    );
  }
  return (
    <Link href={href} className={classes} aria-label="Radio Amitié 99.2 FM, retour à l'accueil">
      {inner}
    </Link>
  );
}
