import { accentHex } from "@/lib/accents";
import { Monogram } from "@/components/ui/monogram";
import type { Animateur } from "@/data/animateurs";
import type { BureauMembre } from "@/data/bureau";

export function AnimateurCard({ animateur }: { animateur: Animateur }) {
  const hex = accentHex[animateur.accent];
  return (
    <article className="card flex h-full items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mint/30">
      <Monogram name={animateur.name} accent={animateur.accent} className="size-14 shrink-0 text-lg" />
      <div className="min-w-0">
        <h3 className="truncate font-display text-lg font-bold leading-tight">{animateur.name}</h3>
        <p className="console truncate text-sm" style={{ color: hex }}>
          {animateur.show}
        </p>
        <span
          className="mt-2 inline-block rounded-pill border px-2.5 py-0.5 text-[0.66rem] font-medium text-mute"
          style={{ borderColor: `${hex}40` }}
        >
          {animateur.tag}
        </span>
      </div>
    </article>
  );
}

export function BureauCard({ membre }: { membre: BureauMembre }) {
  const hex = accentHex[membre.accent];
  return (
    <article className="card flex h-full flex-col items-center gap-3 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-mint/30">
      <Monogram name={membre.name} accent={membre.accent} className="size-16 text-xl" />
      <div>
        <h3 className="font-display text-base font-bold leading-tight">{membre.name}</h3>
        <p className="console mt-1 text-sm" style={{ color: hex }}>
          {membre.role}
        </p>
      </div>
    </article>
  );
}
