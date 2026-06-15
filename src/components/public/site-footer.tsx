import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "@/components/ui/logo";
import { SocialLinks } from "./social";

const year = 2026;

export function SiteFooter() {
  const c = siteConfig.contact;
  return (
    <footer className="relative overflow-hidden border-t border-line bg-abyss">
      <div className="halo opacity-60" />

      {/* Wordmark décoratif géant */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 right-0 select-none overflow-hidden">
        <span className="wordmark-outline block whitespace-nowrap text-center text-[24vw] leading-none opacity-[0.06]">
          AMITIÉ
        </span>
      </div>

      <div className="shell relative z-10 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marque */}
          <div>
            <Logo href="/" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
              {siteConfig.tagline}. Sur le 99.2 FM et en ligne, 24h/24, depuis le Pays de Montbéliard.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          {/* Navigation */}
          <nav aria-label="Plan du site">
            <h2 className="kicker mb-5">Navigation</h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-fg-soft transition-colors hover:text-mint">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="kicker mb-5">Contact</h2>
            <ul className="flex flex-col gap-3 text-sm text-fg-soft">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                <span>
                  {c.address}
                  <br />
                  {c.postalCode} {c.city}
                </span>
              </li>
              <li>
                <a href={`tel:${c.phone}`} className="flex items-center gap-3 transition-colors hover:text-mint">
                  <Phone className="size-4 shrink-0 text-mint" aria-hidden="true" />
                  <span className="console">{c.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${c.email}`} className="flex items-center gap-3 transition-colors hover:text-mint">
                  <Mail className="size-4 shrink-0 text-mint" aria-hidden="true" />
                  <span>{c.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre légale */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName} — {siteConfig.legal.status}.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {siteConfig.footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-mint">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://solid-solution.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-mint"
              >
                Réalisation par Solid Solution
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
