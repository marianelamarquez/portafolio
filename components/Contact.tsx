"use client";

import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marianela-marquez-623ba52a7/" },
  { label: "GitHub", href: "https://github.com/marianelamarquez" },
  { label: "WhatsApp", href: "https://wa.me/584248914101" },
];

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-green py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">● {t.contact.kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
          {t.contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-paper/75">{t.contact.text}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="mailto:marianelaandreina@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-5 w-5" aria-hidden />
            {t.contact.email}
          </a>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/30 px-6 py-3.5 font-semibold transition-colors hover:bg-paper hover:text-green"
            >
              {l.label === "WhatsApp" && <MessageCircle className="h-5 w-5" aria-hidden />}
              {l.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </div>

        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-paper/15 pt-6 font-mono text-xs text-paper/55 sm:flex-row">
          <span>© {new Date().getFullYear()} Marianela Márquez · Lechería, Venezuela</span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
