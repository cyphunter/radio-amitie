import { accentHex, type Accent } from "@/lib/accents";
import { cn } from "@/lib/utils";

/** Avatar « initiales » teinté par l'accent — quand aucune photo n'est disponible. */
export function Monogram({
  name,
  accent = "mint",
  className,
}: {
  name: string;
  accent?: Accent;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const hex = accentHex[accent];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-full font-display font-bold leading-none",
        className,
      )}
      style={{
        color: hex,
        background: `radial-gradient(circle at 30% 22%, ${hex}2e, transparent 72%), var(--color-surface-2)`,
        boxShadow: `inset 0 0 0 1px ${hex}40`,
      }}
    >
      {initials}
    </span>
  );
}
