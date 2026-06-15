import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { bureau } from "@/data/bureau";
import { animateurs } from "@/data/animateurs";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/public/page-header";
import { SectionHeading, renderHighlighted } from "@/components/ui/section-heading";
import { BureauCard, AnimateurCard } from "@/components/public/person-card";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "La radio",
  description:
    "Radio Amitié, radio associative et interculturelle du Pays de Montbéliard : découvrez le bureau de l'association et l'équipe d'animatrices et animateurs bénévoles.",
  path: "/-La-radio-",
});

export default function LaRadioPage() {
  return (
    <>
      <PageHeader
        eyebrow="L'association"
        title="La [radio]"
        plainTitle="La radio"
        path="/-La-radio-"
        subtitle="Une radio associative, libre et interculturelle, portée par des bénévoles passionnés au service du Pays de Montbéliard."
      />

      {/* Manifeste */}
      <section className="section pt-0">
        <div className="shell">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="halo" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <Reveal>
                <p className="text-grad font-display text-h3 font-extrabold leading-tight">
                  La fréquence de toutes les cultures.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="space-y-4 text-fg-soft">
                  <p>
                    Radio Amitié est une radio associative locale et interculturelle, disponible
                    sur la fréquence 99.2 FM, 24h/24. Nous sommes une équipe passionnée par la
                    musique, la culture et les sujets de société.
                  </p>
                  <p>
                    Du Portugal à la Kabylie, de la Turquie au rap local, de la matinale à l&apos;info
                    de proximité : ici, chaque culture trouve sa place et chaque voix compte.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Le bureau */}
      <section className="section pt-0">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="Aux commandes de la radio"
            title="Le [bureau]"
            subtitle="Radio Amitié, une radio associative loi 1901, avec son bureau de bénévoles."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {bureau.map((m, i) => (
              <Reveal key={m.id} delay={Math.min(i * 0.06, 0.3)}>
                <BureauCard membre={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Les animateurs */}
      <section className="section relative overflow-hidden pt-0">
        <div className="halo" />
        <div className="shell relative">
          <SectionHeading
            index="02"
            kicker="L'équipe"
            title="Animatrices & [animateurs] bénévoles"
            subtitle="Toujours plus d'animateurs et d'animatrices pour vous offrir toujours plus de programmes."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {animateurs.map((a, i) => (
              <Reveal key={a.id} delay={Math.min(i * 0.05, 0.3)}>
                <AnimateurCard animateur={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA rejoindre */}
      <section className="section pt-0">
        <div className="shell">
          <div className="card relative overflow-hidden px-6 py-14 text-center sm:px-12">
            <div className="halo" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-balance text-h3 font-extrabold">
                {renderHighlighted("Envie de rejoindre l'[aventure] ?")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-soft">
                Une idée d&apos;émission, un projet à partager, l&apos;envie de devenir bénévole ?
                Radio Amitié vous ouvre son micro.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild variant="primary" size="lg" className="sheen">
                  <Link href="/-Contact-">Nous contacter</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a href={`tel:${siteConfig.contact.phone}`}>
                    <Phone className="size-5" />
                    {siteConfig.contact.phoneDisplay}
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
