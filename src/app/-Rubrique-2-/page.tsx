import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { podcastCategories } from "@/data/podcasts";
import { siteConfig } from "@/lib/site-config";
import { accentHex } from "@/lib/accents";
import { PageHeader } from "@/components/public/page-header";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Podcasts",
  description:
    "Bientôt en réécoute sur Radio Amitié : émissions, musiques, reportages et conférences en podcast. En attendant, retrouvez nos sons sur SoundCloud.",
  path: "/-Rubrique-2-",
});

export default function PodcastsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Réécoute à la demande"
        title="Les [podcasts]"
        plainTitle="Podcasts"
        path="/-Rubrique-2-"
        subtitle="Quand vous voulez, où vous voulez. Nos podcasts arrivent : émissions, musiques, reportages et conférences en réécoute."
      />

      <section className="section pt-0">
        <div className="shell">
          <div className="grid gap-5 sm:grid-cols-2">
            {podcastCategories.map((cat, i) => {
              const hex = accentHex[cat.accent];
              return (
                <Reveal key={cat.id} delay={Math.min(i * 0.07, 0.3)}>
                  <article className="card group flex h-full items-start gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint/30 sm:p-7">
                    <span
                      className="grid size-14 shrink-0 place-items-center rounded-xl"
                      style={{ color: hex, background: `${hex}1a` }}
                    >
                      <Icon name={cat.icon} className="size-7" />
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="font-display text-h4 font-bold">{cat.title}</h2>
                        <span className="console inline-flex items-center gap-1 rounded-pill border border-line px-2 py-0.5 text-[0.62rem] uppercase tracking-widest text-mute">
                          <Clock className="size-3" aria-hidden="true" />
                          Bientôt
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-fg-soft">{cat.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* SoundCloud */}
          {siteConfig.social.soundcloud ? (
            <Reveal delay={0.1}>
              <div className="card-edge mt-10 flex flex-col items-center gap-6 rounded-xl px-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
                <div>
                  <h2 className="text-balance text-h4 font-extrabold">
                    En attendant, c&apos;est sur SoundCloud.
                  </h2>
                  <p className="mt-2 max-w-xl text-fg-soft">
                    Retrouvez dès maintenant une sélection de nos sons et émissions sur notre
                    chaîne SoundCloud officielle.
                  </p>
                </div>
                <Button asChild variant="primary" size="lg" className="sheen shrink-0">
                  <a href={siteConfig.social.soundcloud} target="_blank" rel="noopener noreferrer">
                    Écouter sur SoundCloud
                  </a>
                </Button>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
