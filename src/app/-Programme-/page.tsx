import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { emissions } from "@/data/programmes";
import { PageHeader } from "@/components/public/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { WeeklyGrid } from "@/components/public/weekly-grid";
import { EmissionsGrid } from "@/components/public/emissions-grid";
import { Reveal } from "@/components/motion/reveal";
import { HeroListenButton } from "@/components/public/hero-listen-button";

export const metadata: Metadata = buildMetadata({
  title: "Programmes",
  description:
    "La grille des programmes de Radio Amitié 99.2 FM : La Matinale, le Journal Local, La Braise, Sivalsi, Assirem, Tempo Para Tudo, Soul Kitchen et nos reportages.",
  path: "/-Programme-",
});

export default function ProgrammePage() {
  const special = emissions.filter((e) => e.special);
  const scheduled = emissions.filter((e) => !e.special);

  return (
    <>
      <PageHeader
        eyebrow="L'antenne"
        title="Les [programmes]"
        plainTitle="Programmes"
        path="/-Programme-"
        subtitle="Du lever au coucher, une grille riche et métissée : magazines, info locale, musiques du monde et chroniques. Voici nos rendez-vous de la semaine."
      />

      {/* Grille hebdomadaire */}
      <section className="section pt-0">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="La semaine en direct"
            title="La [grille] hebdomadaire"
            subtitle="Les horaires des rendez-vous réguliers. Et en dehors : musique et rediffusions, 24h/24."
          />
          <WeeklyGrid />
        </div>
      </section>

      {/* Toutes les émissions */}
      <section className="section relative overflow-hidden pt-0">
        <div className="halo" />
        <div className="shell relative">
          <SectionHeading
            index="02"
            kicker="Le catalogue"
            title="Toutes les [émissions]"
            subtitle="Chaque émission a sa couleur et sa culture. Plongez dans notre antenne."
          />
          <EmissionsGrid items={scheduled} />

          {special.length > 0 ? (
            <div className="mt-12">
              <Reveal>
                <h3 className="console mb-6 text-micro uppercase tracking-[0.18em] text-mute">
                  Programmation spéciale & reportages
                </h3>
              </Reveal>
              <EmissionsGrid items={special} />
            </div>
          ) : null}
        </div>
      </section>

      {/* CTA écouter */}
      <section className="section pt-0">
        <div className="shell">
          <div className="card-edge relative overflow-hidden rounded-xl px-6 py-12 text-center sm:px-12">
            <div className="halo" />
            <div className="relative z-10">
              <p className="kicker justify-center">En ce moment sur le 99.2 FM</p>
              <h2 className="mt-4 text-balance text-h3 font-extrabold">
                Lancez le direct, où que vous soyez.
              </h2>
              <div className="mt-8 flex justify-center">
                <HeroListenButton label="Écouter le direct" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
