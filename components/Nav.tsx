"use client";

import { Plane } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Nav = () => {
  const { t, locale, setLocale } = useLanguage();

  const links = [
    { href: "#projects", label: t.nav.projects },
    { href: "#itinerary", label: t.nav.experience },
    { href: "#stack", label: t.nav.stack },
    { href: "#interests", label: t.nav.interests },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-green text-paper">
            <Plane className="h-4 w-4 -rotate-45" aria-hidden />
          </span>
          <span>
            Marianela <span className="text-green-2">Márquez</span>
          </span>
        </a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-green lg:text-xs"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          role="group"
          aria-label="Language"
          className="flex items-center rounded-full border border-line bg-card p-0.5 font-mono text-xs"
        >
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLocale(l)}
              aria-pressed={locale === l}
              className={`rounded-full px-3 py-1 font-semibold uppercase transition-colors ${
                locale === l ? "bg-green text-paper" : "text-muted hover:text-green"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Nav;
