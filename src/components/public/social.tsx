import { Facebook, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function SoundcloudIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M1.4 13.1c-.1 0-.2.1-.2.2l-.2 1.7.2 1.6c0 .1.1.2.2.2s.2-.1.2-.2l.2-1.6-.2-1.7c0-.1-.1-.2-.2-.2zm1.4-.9c-.1 0-.2.1-.2.2l-.3 2.6.3 2.5c0 .1.1.2.2.2s.2-.1.2-.2l.3-2.5-.3-2.6c0-.1-.1-.2-.2-.2zm1.5-.6c-.1 0-.2.1-.2.2l-.3 3.2.3 3c0 .1.1.2.2.2.2 0 .2-.1.2-.2l.3-3-.3-3.2c0-.1-.1-.2-.2-.2zm1.6-.3c-.1 0-.3.1-.3.3l-.2 3.4.2 3c0 .1.1.3.3.3.1 0 .2-.1.3-.3l.3-3-.3-3.4c-.1-.2-.2-.3-.3-.3zm1.6-.1c-.2 0-.3.1-.3.3l-.2 3.5.2 3c0 .2.1.3.3.3s.3-.1.3-.3l.2-3-.2-3.5c0-.2-.1-.3-.3-.3zm1.7 0c-.2 0-.3.1-.3.3l-.2 3.5.2 3c0 .2.1.3.3.3s.3-.1.3-.3l.2-3-.2-3.5c0-.2-.2-.3-.3-.3zm1.7-1.5c-.2 0-.4.2-.4.4l-.2 5 .2 2.9c0 .2.2.4.4.4s.4-.2.4-.4l.2-2.9-.2-5c0-.2-.2-.4-.4-.4zm1.8-1.6c-.2 0-.4.2-.4.4l-.2 6.6.2 2.8c0 .2.2.4.4.4s.4-.2.4-.4l.2-2.8-.2-6.6c0-.3-.2-.4-.4-.4zm1.7-.2c-.3 0-.5.2-.5.4l-.1 6.8.1 2.7c0 .2.2.4.5.4.2 0 .4-.2.4-.4l.2-2.7-.2-6.8c0-.3-.2-.4-.4-.4zm6.3 4.7c-.4 0-.7.1-1 .2-.2-2.5-2.3-4.5-4.8-4.5-.6 0-1.2.1-1.8.4-.2.1-.3.2-.3.4v9c0 .2.2.4.4.4h7.5c1.5 0 2.7-1.2 2.7-2.7s-1.2-2.6-2.7-2.6z" />
    </svg>
  );
}

type SocialDef = { key: string; label: string; href: string; Icon: React.ComponentType<{ className?: string }> };

function getSocials(): SocialDef[] {
  const s = siteConfig.social;
  const list: SocialDef[] = [];
  if (s.facebook) list.push({ key: "facebook", label: "Facebook", href: s.facebook, Icon: ({ className }) => <Facebook className={className} aria-hidden="true" /> });
  if (s.instagram) list.push({ key: "instagram", label: "Instagram", href: s.instagram, Icon: ({ className }) => <Instagram className={className} aria-hidden="true" /> });
  if (s.soundcloud) list.push({ key: "soundcloud", label: "SoundCloud", href: s.soundcloud, Icon: SoundcloudIcon });
  return list;
}

/** Ligne d'icônes réseaux (footer / contact). */
export function SocialLinks({ className }: { className?: string }) {
  const socials = getSocials();
  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socials.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (ouvre un nouvel onglet)`}
            className="grid size-10 place-items-center rounded-full border border-line text-mute transition-all hover:border-mint/60 hover:text-mint hover:shadow-[var(--shadow-glow-mint)]"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Tuiles réseaux plus grandes (section accueil). */
export function SocialTiles() {
  const socials = getSocials();
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-3">
      {socials.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (ouvre un nouvel onglet)`}
          className="card sheen group flex items-center gap-4 p-5 transition-all hover:-translate-y-1 hover:border-mint/40"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-2 text-mint transition-colors group-hover:bg-mint group-hover:text-night">
            <Icon className="size-6" />
          </span>
          <span>
            <span className="block font-display font-bold text-fg">{label}</span>
            <span className="console text-micro text-mute">@radioamitie99.2fm</span>
          </span>
        </a>
      ))}
    </div>
  );
}
