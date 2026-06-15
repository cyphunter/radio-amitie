import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Newspaper } from "lucide-react";
import type { Article } from "@/data/articles";

export function ArticleCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <Link
      href={`/${article.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/30 hover:shadow-[var(--shadow-soft)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {article.image ? (
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
            priority={priority}
            className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center text-mute">
            <Newspaper className="size-12" aria-hidden="true" strokeWidth={1.3} />
          </div>
        )}
        <span className="console absolute left-3 top-3 rounded-pill border border-mint/40 bg-night/70 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-mint">
          {article.category}
        </span>
      </div>

      <div className="flex grow flex-col p-5">
        {article.dateDisplay ? (
          <time dateTime={article.date} className="console text-micro text-mute">
            {article.dateDisplay}
          </time>
        ) : null}
        <h3 className="mt-2 text-balance font-display text-lg font-bold leading-snug transition-colors group-hover:text-mint">
          {article.title}
        </h3>
        {article.excerpt ? (
          <p className="mt-2 line-clamp-3 text-sm text-fg-soft">{article.excerpt}</p>
        ) : null}
        <span className="console mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-mint">
          Lire l&apos;article
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
