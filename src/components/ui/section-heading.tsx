import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/** Met en dégradé la portion du titre entre [crochets]. */
export function renderHighlighted(text: string) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span key={i} className="text-grad">
        {part.slice(1, -1)}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

/**
 * Titre de section + kicker numéroté. Le mot mis en valeur s'écrit entre
 * [crochets] dans `title` (rendu en dégradé « onde »).
 */
export function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
  align = "left",
  className,
  id,
}: {
  index?: string;
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      <Reveal>
        <span
          className={cn(
            "console inline-flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.2em] text-faint",
            align === "center" && "justify-center",
          )}
        >
          {index ? <span className="text-mint">{index} —</span> : null}
          <span>{kicker}</span>
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 id={id} className="mt-4 text-balance text-h2 font-extrabold leading-[1.05]">
          {renderHighlighted(title)}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-5 text-fg-soft",
              align === "center" ? "mx-auto max-w-2xl" : "max-w-[60ch]",
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
