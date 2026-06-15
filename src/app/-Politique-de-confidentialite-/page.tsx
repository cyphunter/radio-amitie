import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/public/page-header";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Radio Amitié 99.2 FM : données collectées via le formulaire de contact, finalités, durée de conservation et vos droits RGPD.",
  path: "/-Politique-de-confidentialite-",
});

export default function ConfidentialitePage() {
  const { contact, legalName } = siteConfig;
  return (
    <>
      <PageHeader
        eyebrow="Vos données"
        title="Politique de [confidentialité]"
        plainTitle="Politique de confidentialité"
        path="/-Politique-de-confidentialite-"
      />
      <section className="section pt-0">
        <div className="shell max-w-3xl">
          <div className="prose-legal">
            <p>
              {legalName} attache une grande importance à la protection de votre vie privée. Cette
              politique explique quelles données nous collectons, pourquoi, et comment exercer vos
              droits.
            </p>

            <h2>Responsable du traitement</h2>
            <p>
              {legalName}, {contact.address}, {contact.postalCode} {contact.city}.
              <br />
              Téléphone : <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a> — E-mail :{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </p>

            <h2>Données collectées</h2>
            <p>
              Lorsque vous nous écrivez via le formulaire de contact, nous recueillons les
              informations que vous nous transmettez : prénom, nom, adresse e-mail, numéro de
              téléphone (facultatif) et le contenu de votre message.
            </p>

            <h2>Finalité et base légale</h2>
            <p>
              Vos informations ne sont utilisées que pour vous recontacter, répondre à votre
              demande ou planifier un rendez-vous. Le traitement repose sur votre consentement,
              recueilli au moment de l&apos;envoi du formulaire.
            </p>

            <h2>Destinataires</h2>
            <p>
              Vos données sont destinées exclusivement à l&apos;équipe de {legalName}. L&apos;acheminement
              technique des e-mails est assuré par notre prestataire d&apos;envoi (Resend). Aucune
              donnée n&apos;est vendue ni cédée à des tiers à des fins commerciales.
            </p>

            <h2>Durée de conservation</h2>
            <p>
              Vos données sont conservées pendant une durée maximale de deux ans, sauf si un
              partenariat ou un échange en cours justifie une conservation plus longue. En dehors
              de ce cadre, aucune donnée statistique n&apos;est collectée sur ce site.
            </p>

            <h2>Cookies et mesure d&apos;audience</h2>
            <p>
              Ce site est statique et n&apos;utilise aucun cookie de traçage ni de publicité. Le
              lecteur radio peut enregistrer votre préférence de volume dans le stockage local de
              votre navigateur (localStorage) ; il ne s&apos;agit pas d&apos;un cookie et cette
              information ne quitte jamais votre appareil.
            </p>

            <h2>Hébergement</h2>
            <p>
              Le site est hébergé par OVH SAS (Roubaix, France), au sein de l&apos;Union européenne.
            </p>

            <h2>Vos droits</h2>
            <p>
              Conformément au Règlement général sur la protection des données (RGPD) et à la loi
              Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification,
              d&apos;effacement, d&apos;opposition, de limitation et de portabilité de vos données.
            </p>
            <p>
              Pour exercer ces droits, contactez-nous par e-mail à{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> ou par courrier à l&apos;adresse
              de l&apos;association. Vous pouvez également introduire une réclamation auprès de la CNIL
              (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
