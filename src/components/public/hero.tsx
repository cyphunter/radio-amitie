import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { content } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { HeroListenButton } from "./hero-listen-button";
import { HeroLivePanel } from "./hero-live-panel";

const stats = ["99.2 FM", "24h/24", "10+ émissions", "100% associative"];

export function Hero() {
  const [line1, line2] = content.hero.titleLines;

  return (
    <section className="relative pb-16 pt-28 sm:pt-32">
      <div className="shell">
        {/* Ours / masthead */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-line py-3">
          <span className="console text-micro uppercase tracking-[0.18em] text-faint">
            Radio associative interculturelle
          </span>
          <span className="console text-micro font-semibold uppercase tracking-[0.2em] text-mint">
            99.2 FM
          </span>
          <span className="console text-micro uppercase tracking-[0.18em] text-faint">
            Pays de Montbéliard
          </span>
        </div>

        {/* Corps : grille éditoriale 12 colonnes */}
        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Colonne titre */}
          <div className="lg:col-span-7">
            <span className="console text-micro uppercase tracking-[0.22em] text-faint">
              01 — L&apos;antenne
            </span>

            {/* H1 = LCP : rendu serveur, sur fond uni (donc le dégradé est lisible) */}
            <h1 className="mt-5 text-hero font-extrabold leading-[1.0] tracking-[-0.02em] [overflow-wrap:break-word] [text-wrap:normal]">
              <span className="block text-fg">{line1}</span>
              <span className="block pb-[0.12em]">
                <span className="text-grad onde-underline">{line2.replace(/[[\]]/g, "")}</span>
              </span>
            </h1>

            <Reveal delay={0.1}>
              <hr className="rule mt-9 max-w-xl" />
              <p className="mt-6 max-w-xl text-lead text-fg-soft">{content.hero.subtitle}</p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <HeroListenButton label={content.hero.ctaPrimary} />
                <Link
                  href="/-Programme-"
                  className="console inline-flex items-center gap-1.5 text-sm font-semibold text-mint underline decoration-mint/40 underline-offset-[6px] transition-colors hover:decoration-mint"
                >
                  {content.hero.ctaSecondary}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 console text-micro uppercase tracking-[0.14em] text-mute">
                {stats.map((s, i) => (
                  <li key={s} className="flex items-center gap-3">
                    {i > 0 ? <span aria-hidden="true" className="text-line-strong">·</span> : null}
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Colonne live */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <HeroLivePanel />
            </Reveal>
          </div>
        </div>

        {/* Photo studio contenue + légende */}
        <Reveal delay={0.1}>
          <figure className="mt-12 lg:mt-16">
            <div className="overflow-hidden rounded-md border border-line">
              <div className="relative aspect-[21/9]">
                <Image
                  src="/media/hero-studio-1600.webp"
                  alt="Le studio de Radio Amitié à Grand-Charmont"
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="console mt-3 text-micro uppercase tracking-[0.14em] text-faint">
              Studio Radio Amitié — Grand-Charmont (25)
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
