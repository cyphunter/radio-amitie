import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { articles, articleCategories } from "@/data/articles";
import { PageHeader } from "@/components/public/page-header";
import { BlogList } from "@/components/public/blog-list";

export const metadata: Metadata = buildMetadata({
  title: "Actualités",
  description:
    "Toute l'actualité de Radio Amitié 99.2 FM : événements, rencontres, conférences, émissions et coulisses de la radio associative du Pays de Montbéliard.",
  path: "/-Blog-",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Le fil de l'antenne"
        title="Les [actualités]"
        plainTitle="Actualités"
        path="/-Blog-"
        subtitle="Événements, rencontres, conférences et coulisses : suivez toute la vie de Radio Amitié."
      />
      <section className="section pt-0">
        <div className="shell">
          <BlogList articles={articles} categories={articleCategories} />
        </div>
      </section>
    </>
  );
}
