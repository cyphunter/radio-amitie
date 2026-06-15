import { emissions as allEmissions, type Emission } from "@/data/programmes";
import { Reveal } from "@/components/motion/reveal";
import { EmissionCard } from "./emission-card";

export function EmissionsGrid({ items, limit }: { items?: Emission[]; limit?: number }) {
  const list = (items ?? allEmissions).slice(0, limit ?? undefined);
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((e, i) => (
        <Reveal key={e.id} delay={Math.min(i * 0.06, 0.3)}>
          <EmissionCard emission={e} priority={i < 3} />
        </Reveal>
      ))}
    </div>
  );
}
