import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { content } from "@/data/content";
import { animateurs } from "@/data/animateurs";
import { emissions } from "@/data/programmes";
import { articles } from "@/data/articles";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading, renderHighlighted } from "@/components/ui/section-heading";
import { Hero } from "@/components/public/hero";
import { EmissionsGrid } from "@/components/public/emissions-grid";
import { AnimateurCard } from "@/components/public/person-card";
import { ArticleCard } from "@/components/public/article-card";
import { SocialTiles } from "@/components/public/social";

export default function HomePage() {
  const featuredEmissions = emissions.filter((e) => e.image).slice(0, 6);
  const latestArticles = articles.slice(0, 3);
  const teamPreview = animateurs.slice(0, 6);

  return (
    <>
      <Hero />

      {/* ── La radio (présentation) ──────────────────────────────────── */}
      <section id="presentation" className="section relative scroll-mt-24 overflow-hidden">
        <div className="halo" />
        <div className="shell relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="console inline-flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.2em] text-faint">
                <span className="text-mint">01 —</span>
                {content.about.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-balance text-h2 font-extrabold leading-[1.05]">
                {content.about.title}
              </h2>
            </Reveal>
            {content.about.body.map((p, i) => (
              <Reveal key={i} delay={0.12 + i * 0.06}>
                <p className="mt-5 text-fg-soft">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.28}>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {content.about.stats.map((stat) => (
                  <div key={stat.label} className="card p-4 text-center">
                    <div className="font-display text-2xl font-extrabold text-mint">{stat.value}</div>
                    <div className="console mt-1 text-micro text-mute">{stat.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { src: "/media/emissions/la-matinale.webp", label: "La Matinale" },
                  { src: "/media/emissions/sivalsi.webp", label: "Sivalsi" },
                  { src: "/media/emissions/tempo-para-tudo.webp", label: "Tempo Para Tudo" },
                  { src: "/media/emissions/la-braise.webp", label: "La Braise" },
                ].map((c, i) => (
                  <div
                    key={c.src}
                    className={`overflow-hidden rounded-md border border-line transition-transform duration-300 hover:-translate-y-1 ${
                      i % 2 === 1 ? "sm:translate-y-8" : ""
                    }`}
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={c.src}
                        alt={`Émission ${c.label} sur Radio Amitié`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="aurora -right-8 -top-10 -z-10 size-48"
                style={{ background: "radial-gradient(circle, rgba(133,249,115,0.4), transparent 70%)" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Notre ADN (valeurs) ──────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            index="02"
            kicker={content.valeurs.eyebrow}
            title="Ce qui fait [Radio Amitié]"
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.valeurs.items.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i * 0.07, 0.3)}>
                <div className="card h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint/30">
                  <span className="grid size-12 place-items-center rounded-xl bg-surface-2 text-mint">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-fg-soft">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Émissions ────────────────────────────────────────────────── */}
      <section id="emissions" className="section relative scroll-mt-24 overflow-hidden">
        <div className="halo" />
        <div className="shell relative">
          <SectionHeading
            index="03"
            kicker={content.emissions.eyebrow}
            title="Nos [émissions]"
            subtitle={content.emissions.subtitle}
          />
          <EmissionsGrid items={featuredEmissions} />
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button asChild variant="ghost" size="lg">
                <Link href="/-Programme-">
                  Voir toute la grille
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── L'équipe ─────────────────────────────────────────────────── */}
      <section id="equipe" className="section scroll-mt-24">
        <div className="shell">
          <SectionHeading
            index="04"
            kicker={content.animateurs.eyebrow}
            title="Les [voix] de l'amitié"
            subtitle={content.animateurs.subtitle}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamPreview.map((a, i) => (
              <Reveal key={a.id} delay={Math.min(i * 0.06, 0.3)}>
                <AnimateurCard animateur={a} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button asChild variant="ghost" size="lg">
                <Link href="/-La-radio-">
                  Découvrir toute l&apos;équipe
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Actualités ───────────────────────────────────────────────── */}
      <section id="actus" className="section relative scroll-mt-24 overflow-hidden">
        <div className="halo" />
        <div className="shell relative">
          <SectionHeading
            index="05"
            kicker={content.actus.eyebrow}
            title="Toute l'[actualité]"
            subtitle={content.actus.subtitle}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {latestArticles.map((a, i) => (
              <Reveal key={a.slug} delay={Math.min(i * 0.08, 0.3)}>
                <ArticleCard article={a} priority={i === 0} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button asChild variant="ghost" size="lg">
                <Link href="/-Blog-">
                  Toutes les actualités
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Réseaux sociaux ──────────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            index="06"
            kicker="Restons connectés"
            title="Suivez [Radio Amitié]"
            subtitle="Actus, émissions et coulisses : retrouvez-nous sur vos réseaux préférés."
          />
          <SocialTiles />
        </div>
      </section>

      {/* ── Rejoindre / Contact ──────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <div className="card relative overflow-hidden px-6 py-14 sm:px-12 sm:py-16">
            <div className="halo" />
            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <span className="kicker">
                  <span className="text-faint">07</span>
                  {content.rejoindre.eyebrow}
                </span>
                <h2 className="mt-4 text-balance text-h3 font-extrabold">
                  {renderHighlighted("Une envie d'[antenne] ?")}
                </h2>
                <p className="mt-4 max-w-xl text-fg-soft">{content.rejoindre.text}</p>
              </div>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col">
                <Button asChild variant="primary" size="lg" className="sheen">
                  <Link href="/-Contact-">{content.rejoindre.ctaPrimary}</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a href={`tel:${siteConfig.contact.phone}`}>
                    <Phone className="size-5" />
                    {content.rejoindre.ctaSecondary}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
