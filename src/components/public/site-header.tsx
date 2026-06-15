"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Play, Pause } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "@/components/ui/logo";
import { usePlayer } from "@/components/player/player-provider";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { toggle, isActive, hasStream } = usePlayer();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const listenLabel = !hasStream ? "Bientôt" : isActive ? "En direct" : "Écouter";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        // Pas de backdrop-blur sur le header fixe (retour Kevin) : fond opaque sur scroll.
        scrolled ? "border-b border-line bg-night/95 py-2.5" : "py-4",
      )}
    >
      <div className="shell-wide flex items-center justify-between gap-4">
        <Logo className={cn(!scrolled && "drop-shadow-[0_2px_12px_rgba(4,8,7,0.8)]")} />

        <nav
          aria-label="Navigation principale"
          className={cn("hidden lg:block", !scrolled && "[text-shadow:0_1px_14px_rgba(4,8,7,0.95)]")}
        >
          <ul className="flex items-center gap-7 text-sm font-medium">
            {siteConfig.navigation.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex py-1 transition-colors",
                      active ? "text-mint" : "text-fg-soft hover:text-mint",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-300 ease-[var(--ease-out-expo)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                      style={{ background: "var(--grad-brand)" }}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isActive}
            aria-disabled={!hasStream}
            aria-label={
              !hasStream
                ? "Antenne bientôt en ligne"
                : isActive
                  ? "Mettre le direct en pause"
                  : "Écouter le direct"
            }
            className={cn(
              "hidden items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors sm:inline-flex",
              isActive ? "bg-onair text-white" : "bg-mint text-night hover:bg-mint/90",
            )}
          >
            {isActive ? (
              <span className="equalizer is-live h-3.5">
                <span /><span /><span /><span /><span />
              </span>
            ) : (
              <Play className="size-4 translate-x-px" />
            )}
            {listenLabel}
          </button>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Ouvrir le menu"
                className="grid size-11 place-items-center rounded-md border border-line text-fg transition-colors hover:border-mint/60 hover:text-mint lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-night/70 motion-safe:animate-[overlay-in_0.2s_ease]" />
              <Dialog.Content className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col border-l border-line bg-surface p-6 motion-safe:animate-[panel-in_0.28s_var(--ease-out-expo)]">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="kicker">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Fermer le menu"
                      className="grid size-11 place-items-center rounded-md text-mute hover:text-mint"
                    >
                      <X className="size-5" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">
                  Navigation principale de Radio Amitié
                </Dialog.Description>

                <nav aria-label="Navigation mobile" className="mt-8">
                  <ul className="flex flex-col gap-1">
                    {siteConfig.navigation.map((item) => {
                      const active = isLinkActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "block rounded-md px-3 py-3 text-lg font-medium transition-colors",
                              active
                                ? "bg-surface-2 text-mint"
                                : "text-fg-soft hover:bg-surface-2 hover:text-mint",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    toggle();
                  }}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-mint px-5 py-3 font-semibold text-night hover:bg-mint/90"
                >
                  {isActive ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
                  {!hasStream
                    ? "Antenne bientôt en ligne"
                    : isActive
                      ? "En direct — pause"
                      : "Écouter le direct"}
                </button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
