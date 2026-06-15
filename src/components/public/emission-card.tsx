import Image from "next/image";
import { accentHex } from "@/lib/accents";
import { Icon } from "@/components/ui/icon";
import type { Emission } from "@/data/programmes";

export function EmissionCard({ emission, priority = false }: { emission: Emission; priority?: boolean }) {
  const hex = accentHex[emission.accent];
  return (
    <article className="card group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/30 hover:shadow-[var(--shadow-soft)]">
      <div className="relative aspect-square overflow-hidden">
        {emission.image ? (
          <Image
            src={emission.image}
            alt={`${emission.name} — ${emission.host}`}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
            priority={priority}
            className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
          />
        ) : (
          <div
            className="grid size-full place-items-center"
            style={{ background: `radial-gradient(120% 90% at 50% 0%, ${hex}22, transparent 60%), var(--color-surface-2)` }}
          >
            <Icon name={emission.icon} className="size-16 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.4} />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface to-transparent" />
        <span
          className="console absolute left-3 top-3 rounded-pill border px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]"
          style={{ color: hex, borderColor: `${hex}59`, background: "rgb(7 11 10 / 0.6)" }}
        >
          {emission.category}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-h4 font-bold leading-tight">{emission.name}</h3>
          <Icon name={emission.icon} className="mt-1 size-5 shrink-0 text-mute" />
        </div>
        <p className="console mt-1 text-sm" style={{ color: hex }}>
          {emission.host}
        </p>
        <p className="mt-3 text-sm text-fg-soft">{emission.description}</p>
        <p className="console mt-4 text-micro text-mute">{emission.schedule}</p>
      </div>
    </article>
  );
}
