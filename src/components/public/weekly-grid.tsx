import { emissions, DAYS } from "@/data/programmes";
import { accentHex } from "@/lib/accents";
import { Reveal } from "@/components/motion/reveal";

/** Grille hebdomadaire « par jour » — lisible et responsive (pas de tableau rigide). */
export function WeeklyGrid() {
  const byDay = DAYS.map((label, idx) => ({
    label,
    items: emissions
      .flatMap((e) => e.slots.filter((s) => s.day === idx).map((s) => ({ e, s })))
      .sort((a, b) => a.s.start.localeCompare(b.s.start)),
  }));

  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {byDay.map((day, i) => (
        <Reveal key={day.label} delay={Math.min(i * 0.05, 0.3)}>
          <div className="card flex h-full flex-col p-5">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-mint" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold">{day.label}</h3>
            </div>
            {day.items.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {day.items.map(({ e, s }) => {
                  const hex = accentHex[e.accent];
                  return (
                    <li key={e.id + s.start} className="flex gap-3">
                      <span
                        className="console mt-0.5 shrink-0 rounded-md px-2 py-1 text-[0.7rem] font-semibold"
                        style={{ color: hex, background: `${hex}1a` }}
                      >
                        {s.start.replace(":", "h")}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-tight text-fg">{e.name}</span>
                        <span className="console block text-micro text-mute">{e.host}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="my-auto text-sm text-mute">
                Place à la musique et aux rediffusions, 24h/24 sur le 99.2 FM.
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
