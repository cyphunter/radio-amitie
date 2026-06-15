import type { RadioStation, WithContext } from "schema-dts";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "./json-ld";

/**
 * Données structurées de la station (RadioStation) — affichées dans le <head>
 * sur toutes les pages via le layout. Aide Google à comprendre l'entité radio.
 */
export function RadioStationJsonLd() {
  const c = siteConfig.contact;
  const sameAs = [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.soundcloud,
  ].filter(Boolean) as string[];

  const schema: WithContext<RadioStation> = {
    "@context": "https://schema.org",
    "@type": "RadioStation",
    name: `${siteConfig.name} ${siteConfig.frequency}`,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/media/logo.png`,
    image: `${siteConfig.url}/media/og.jpg`,
    slogan: siteConfig.baseline,
    description: siteConfig.description,
    telephone: c.phone,
    email: c.email,
    sameAs,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address,
      postalCode: c.postalCode,
      addressLocality: c.city,
      addressRegion: c.region,
      addressCountry: c.country,
    },
    areaServed: "Pays de Montbéliard, Belfort, Héricourt",
    foundingLocation: c.city,
    knowsLanguage: ["fr", "tr", "pt", "kab"],
  };

  return <JsonLd schema={schema} />;
}
