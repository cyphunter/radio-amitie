import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/public/page-header";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales de Radio Amitié 99.2 FM — éditeur, hébergeur et propriété intellectuelle.",
  path: "/-Mentions-legales-",
});

export default function MentionsLegalesPage() {
  const { legal, contact } = siteConfig;
  return (
    <>
      <PageHeader
        eyebrow="Informations légales"
        title="Mentions [légales]"
        plainTitle="Mentions légales"
        path="/-Mentions-legales-"
      />
      <section className="section pt-0">
        <div className="shell max-w-3xl">
          <div className="prose-legal">
            <h2>Éditeur du site</h2>
            <p>
              <strong>{siteConfig.legalName}</strong>
              <br />
              {legal.status}
              <br />
              {contact.address}, {contact.postalCode} {contact.city}, {contact.countryName}
              <br />
              Téléphone : <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
              <br />
              SIRET : {legal.siret} — Code APE : {legal.ape}
            </p>

            <h2>Directeur de la publication</h2>
            <p>{legal.publisher}, en sa qualité de représentant de l&apos;association.</p>

            <h2>Hébergeur</h2>
            <p>
              <strong>{legal.host.name}</strong>
              <br />
              {legal.host.address}
              <br />
              Téléphone : {legal.host.phone}
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble de ce site (structure, textes, logo, images, éléments graphiques et
              sonores) relève de la législation française et internationale sur le droit d&apos;auteur
              et la propriété intellectuelle. Tous les droits de reproduction sont réservés.
              Toute reproduction, représentation, modification ou diffusion, totale ou partielle,
              sans autorisation écrite préalable est interdite.
            </p>

            <h2>Données personnelles</h2>
            <p>
              Le traitement de vos données personnelles est détaillé dans notre{" "}
              <Link href="/-Politique-de-confidentialite-">politique de confidentialité</Link>.
            </p>

            <h2>Crédits</h2>
            <p>
              Conception et réalisation du site :{" "}
              <a href="https://solid-solution.fr" target="_blank" rel="noopener noreferrer">
                Solid Solution
              </a>
              . Diffusion du flux audio : RadioKing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
