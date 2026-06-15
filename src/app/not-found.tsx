import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "Page introuvable",
  description: "Cette page n'existe pas ou a été déplacée.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="text-grad font-display text-[clamp(4rem,18vw,9rem)] font-extrabold leading-none">
        404
      </p>
      <h1 className="mt-4 text-h3 font-extrabold text-fg">Hors antenne</h1>
      <p className="mt-4 max-w-md text-fg-soft">
        La page que vous cherchez n&apos;existe pas ou a changé de fréquence.
      </p>
      <Button asChild variant="primary" size="lg" className="mt-8 sheen font-display">
        <Link href="/">Retour à l&apos;accueil</Link>
      </Button>
    </section>
  );
}
