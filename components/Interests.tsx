"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Compass,
  HeartPulse,
  PenTool,
  PlaneTakeoff,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS: Record<string, LucideIcon> = {
  data: ChartNoAxesCombined,
  ai: BrainCircuit,
  design: PenTool,
  product: Compass,
  social: HeartPulse,
};

const Interests = () => {
  const { t } = useLanguage();

  return (
    <section id="interests" className="border-t border-line bg-paper-2/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-2">{t.interests.kicker}</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t.interests.title}
            </h2>
            <p className="mt-4 max-w-2xl text-muted">{t.interests.subtitle}</p>
          </div>

          {/* Standby stamp */}
          <div
            className="hidden shrink-0 -rotate-3 rounded-xl border-2 border-dashed border-green/40 px-5 py-3 text-center font-mono uppercase text-green-2 sm:block"
            aria-hidden
          >
            <span className="block text-[9px] tracking-[0.24em] text-muted">Standby</span>
            <span className="block font-display text-2xl font-bold tracking-tight">NEXT</span>
            <span className="block text-[9px] tracking-[0.24em] text-muted">2026</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.interests.items.map((item, i) => {
            const Icon = ICONS[item.key] ?? Compass;
            const featured = item.key === "data";

            return (
              <motion.article
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`group relative flex h-full flex-col rounded-2xl rounded-tl-[2.5rem] p-6 pt-7 ring-1 transition-transform duration-300 hover:-translate-y-1 ${
                  featured
                    ? "bg-gradient-to-br from-mint/30 via-card to-card ring-green/35 sm:col-span-2"
                    : "bg-card ring-line"
                }`}
              >
                {/* Luggage tag hole */}
                <span className="absolute top-5 left-5 h-3 w-3 rounded-full bg-paper ring-1 ring-line" aria-hidden />

                <div className="flex items-center justify-between gap-4 pl-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-green-2">
                    {item.code} · {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="shrink-0 rounded-full border border-line bg-paper/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {t.interests.badge}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3 pl-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint/25 text-green ring-1 ring-green/15">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight">{item.title}</h3>
                </div>

                <p className="mt-3 pl-6 text-[15px] leading-relaxed text-muted">{item.description}</p>

                <ul className="mt-auto flex flex-wrap gap-2 pt-5 pl-6">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-paper/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-green px-6 py-5 text-paper sm:flex-row sm:items-center">
          <p className="flex items-start gap-3 text-sm leading-relaxed text-paper/85">
            <PlaneTakeoff className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden />
            {t.interests.note}
          </p>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            {t.interests.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Interests;
