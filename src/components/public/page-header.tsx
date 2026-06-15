import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { renderHighlighted } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, WithContext } from "schema-dts";

/**
 * En-tête de page intérieure : fil d'Ariane (+ JSON-LD BreadcrumbList),
 * kicker, titre (mot en dégradé entre [crochets]) et sous-titre.
 */
export function PageHeader({
  eyebrow,
  title,
  plainTitle,
  subtitle,
  path,
}: {
  eyebrow: string;
  /** Le mot entre [crochets] est mis en dégradé. */
  title: string;
  /** Titre sans crochets pour le fil d'Ariane / JSON-LD. */
  plainTitle: string;
  subtitle?: string;
  path: string;
}) {
  const breadcrumb: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: plainTitle, item: canonicalUrl(path) },
    ],
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pb-16">
      <div className="halo" />
      <div
        aria-hidden="true"
        className="aurora left-[20%] top-0 size-[28vw] max-w-[420px]"
        style={{ background: "radial-gradient(circle, rgba(59,229,170,0.28), transparent 70%)" }}
      />
      <JsonLd schema={breadcrumb} />
      <div className="shell relative">
        <nav aria-label="Fil d'Ariane" className="console mb-6 flex items-center gap-1.5 text-micro text-mute">
          <Link href="/" className="transition-colors hover:text-mint">
            Accueil
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-fg-soft">{plainTitle}</span>
        </nav>
        <span className="kicker">{eyebrow}</span>
        <h1 className="mt-4 max-w-4xl text-balance text-h1 font-extrabold leading-[1.04]">
          {renderHighlighted(title)}
        </h1>
        {subtitle ? <p className="mt-5 max-w-2xl text-lead text-fg-soft">{subtitle}</p> : null}
      </div>
    </section>
  );
}
