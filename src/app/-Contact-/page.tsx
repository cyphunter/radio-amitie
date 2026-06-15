import type { Metadata } from "next";
import { MapPin, Phone, Mail, Radio } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/public/page-header";
import { ContactForm } from "@/components/public/contact-form";
import { SocialLinks } from "@/components/public/social";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez Radio Amitié 99.2 FM à Grand-Charmont : propositions de projets, participation aux émissions, partenariats ou simple bonjour. Écrivez-nous !",
  path: "/-Contact-",
});

export default function ContactPage() {
  const c = siteConfig.contact;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${c.address}, ${c.postalCode} ${c.city}`,
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="Écrivez-nous"
        title="Prendre [contact]"
        plainTitle="Contact"
        path="/-Contact-"
        subtitle="Une proposition de projet, l'envie d'intervenir dans nos émissions, ou simplement prendre contact ? Nous sommes à votre écoute."
      />

      <section className="section pt-0">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
            <ContactForm />

            <aside className="flex flex-col gap-5">
              <div className="card p-6">
                <h2 className="kicker mb-5">Nos coordonnées</h2>
                <ul className="flex flex-col gap-5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-mint">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-fg-soft">
                      <span className="block font-semibold text-fg">Adresse</span>
                      {c.address}
                      <br />
                      {c.postalCode} {c.city}
                      <br />
                      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-mint underline underline-offset-2">
                        Voir sur la carte
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-mint">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-fg-soft">
                      <span className="block font-semibold text-fg">Téléphone</span>
                      <a href={`tel:${c.phone}`} className="console transition-colors hover:text-mint">
                        {c.phoneDisplay}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-mint">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-fg-soft">
                      <span className="block font-semibold text-fg">E-mail</span>
                      <a href={`mailto:${c.email}`} className="transition-colors hover:text-mint">
                        {c.email}
                      </a>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="card-edge flex items-center gap-4 rounded-xl p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint/10 text-mint">
                  <Radio className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-bold">À l&apos;antenne 24h/24</p>
                  <p className="console text-micro text-mute">99.2 FM · Pays de Montbéliard</p>
                </div>
              </div>

              <div className="card p-6">
                <h2 className="kicker mb-4">Suivez-nous</h2>
                <SocialLinks />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
