import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Facebook, MessageCircle, Mail } from "lucide-react";
import type { NewsArticle, BreadcrumbList, WithContext } from "schema-dts";
import { articles } from "@/data/articles";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleCard } from "@/components/public/article-card";
import { Reveal } from "@/components/motion/reveal";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt || siteConfig.description,
    path: `/${slug}`,
    imageUrl: article.image ?? undefined,
  });
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const url = canonicalUrl(`/${slug}`);
  const related = articles
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 3);
  const fallbackRelated = related.length
    ? related
    : articles.filter((a) => a.slug !== slug).slice(0, 3);

  const newsSchema: WithContext<NewsArticle> = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.date || undefined,
    dateModified: article.date || undefined,
    image: article.image ? `${siteConfig.url}${article.image}` : `${siteConfig.url}/media/og.jpg`,
    articleSection: article.category,
    author: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/media/logo.png` },
    },
    mainEntityOfPage: url,
  };
  const breadcrumb: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Actualités", item: canonicalUrl("/-Blog-") },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  const shares = [
    { label: "Partager sur Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, Icon: Facebook },
    { label: "Partager sur WhatsApp", href: `https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + " " + url)}`, Icon: MessageCircle },
    { label: "Partager par e-mail", href: `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}`, Icon: Mail },
  ];

  return (
    <>
      <JsonLd schema={newsSchema} />
      <JsonLd schema={breadcrumb} />

      <article className="relative overflow-hidden pb-4 pt-32">
        <div className="halo" />
        <div className="shell relative max-w-3xl">
          <nav aria-label="Fil d'Ariane" className="console mb-6 text-micro text-mute">
            <Link href="/-Blog-" className="inline-flex items-center gap-1.5 transition-colors hover:text-mint">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Retour aux actualités
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="console rounded-pill border border-mint/40 bg-mint/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-mint">
              {article.category}
            </span>
            {article.dateDisplay ? (
              <time dateTime={article.date} className="console text-micro text-mute">
                {article.dateDisplay}
              </time>
            ) : null}
          </div>

          <h1 className="mt-4 text-balance text-h1 font-extrabold leading-[1.06]">{article.title}</h1>
        </div>

        {article.image ? (
          <div className="shell relative mt-10 max-w-4xl">
            <div className="card-edge overflow-hidden rounded-xl">
              <div className="relative aspect-[16/9]">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        ) : null}

        <div className="shell relative mt-10 max-w-3xl">
          <div className="prose-article">
            {article.paragraphs.map((p, i) => (
              <p key={i}>
                {p.split("\n").map((line, j) => (
                  <Fragment key={j}>
                    {j > 0 ? <br /> : null}
                    {line}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>

          {/* Partage */}
          <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
            <span className="console text-micro uppercase tracking-widest text-mute">Partager</span>
            <ul className="flex items-center gap-2">
              {shares.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-line text-mute transition-all hover:border-mint/60 hover:text-mint"
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* À lire aussi */}
      {fallbackRelated.length > 0 ? (
        <section className="section">
          <div className="shell">
            <h2 className="text-h3 font-extrabold">À lire aussi</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackRelated.map((a, i) => (
                <Reveal key={a.slug} delay={Math.min(i * 0.07, 0.2)}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
