"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Article } from "@/data/articles";
import { ArticleCard } from "./article-card";

export function BlogList({
  articles,
  categories,
}: {
  articles: Article[];
  categories: string[];
}) {
  const [cat, setCat] = useState<string>("Tout");
  const tabs = ["Tout", ...categories];
  const filtered = cat === "Tout" ? articles : articles.filter((a) => a.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filtrer par catégorie">
        {tabs.map((c) => {
          const active = c === cat;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={active}
              className={cn(
                "console rounded-pill border px-4 py-2 text-sm font-medium transition-all",
                active
                  ? "border-mint bg-mint text-night"
                  : "border-line text-fg-soft hover:border-mint/50 hover:text-mint",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a, i) => (
          <ArticleCard key={a.slug} article={a} priority={i < 3} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-mute">Aucun article dans cette catégorie pour le moment.</p>
      ) : null}
    </div>
  );
}
