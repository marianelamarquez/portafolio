"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Plane } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Field = ({ label, value }: { label: string; value: string }) => (
  <div className="min-w-0">
    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</dt>
    <dd className="mt-1 truncate font-display text-base font-semibold sm:text-lg">{value}</dd>
  </div>
);

const Hero = () => {
  const { t } = useLanguage();
  const p = t.hero.pass;
  const reduce = useReducedMotion();

  // The plane flies from VIAJES to CÓDIGO as the page scrolls down, and back when scrolling up.
  const { scrollY } = useScroll();
  const progress = useSpring(useTransform(scrollY, [0, 480], [0, 100], { clamp: true }), {
    stiffness: 120,
    damping: 24,
  });
  const planeLeft = useTransform(progress, (v) => `${reduce ? 50 : v}%`);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-2 rounded-full border border-green/25 bg-mint/20 px-3 py-1 text-green">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-2 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-2" />
              </span>
              {t.hero.status}
            </span>
            <span className="text-muted">{t.hero.eyebrow}</span>
          </div>

          <h1 className="max-w-4xl font-display text-[2.6rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-muted/70">{t.hero.headline_1}</span>
            <br />
            {t.hero.headline_2}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.hero.intro}</p>
        </motion.div>

        {/* Boarding pass */}
        <motion.article
          initial={{ opacity: 0, y: 30, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_30px_60px_-30px_rgb(16_32_26/0.35)] ring-1 ring-line md:flex-row"
          aria-label={p.title}
        >
          {/* Main body */}
          <div className="flex-1 p-6 sm:p-8">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>{p.title}</span>
              <span>MM · 2025</span>
            </div>

            <div className="mt-5 flex items-center gap-4 sm:gap-5">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-line sm:h-24 sm:w-[4.8rem]">
                <Image
                  src="/marianela.jpg"
                  alt="Marianela Márquez"
                  fill
                  sizes="80px"
                  priority
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{p.passenger}</p>
                <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">MÁRQUEZ / MARIANELA</p>
              </div>
            </div>

            {/* Route */}
            <div className="mt-7 grid grid-cols-[auto_1fr_auto] items-end gap-4 sm:gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{p.from}</p>
                <p className="font-display text-[2.1rem] font-bold leading-none tracking-tight sm:text-5xl xl:text-7xl">{p.from_code}</p>
                <p className="mt-1 text-sm text-muted">{p.from_city}</p>
              </div>

              <div className="relative mb-8 h-6 sm:mb-9">
                <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-line" />
                <div className="absolute inset-y-0 left-0 right-6">
                  <motion.div className="absolute top-1/2 -translate-y-1/2" style={{ left: planeLeft }}>
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-green text-paper">
                      <Plane className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </motion.div>
                </div>
              </div>

              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{p.to}</p>
                <p className="font-display text-[2.1rem] font-bold leading-none tracking-tight text-green sm:text-5xl xl:text-7xl">{p.to_code}</p>
                <p className="mt-1 text-sm text-muted">{p.to_city}</p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dashed border-line pt-6 sm:grid-cols-3">
              <Field label={p.since} value="2017" />
              <Field label={p.gate} value={p.gate_value} />
              <Field label={p.seat} value={p.seat_value} />
              <Field label={p.class} value={p.class_value} />
              <Field label={p.base} value={p.base_value} />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{p.status}</dt>
                <dd className="mt-1 inline-block rounded bg-amber px-2 py-0.5 font-mono text-sm font-bold uppercase text-ink">
                  {p.status_value}
                </dd>
              </div>
            </dl>
          </div>

          {/* Perforation */}
          <div className="perforation-x h-4 bg-card md:hidden" aria-hidden />
          <div className="perforation hidden w-4 bg-card md:block" aria-hidden />

          {/* Stub */}
          <div className="flex flex-col gap-5 bg-green p-6 text-paper sm:p-8 md:w-72">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">{p.from_code} → {p.to_code}</div>

            <div className="flex flex-col gap-2">
              <a
                href="/cv/CV-Marianela-Marquez-ES.pdf"
                download
                className="group flex items-center justify-between rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2">
                  <ArrowDownToLine className="h-4 w-4" aria-hidden />
                  {t.hero.cv_button}
                </span>
                <span className="font-mono text-xs text-muted">{t.hero.cv_es}</span>
              </a>
              <a
                href="/cv/CV-Marianela-Marquez-EN.pdf"
                download
                className="group flex items-center justify-between rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2">
                  <ArrowDownToLine className="h-4 w-4" aria-hidden />
                  {t.hero.cv_button}
                </span>
                <span className="font-mono text-xs text-muted">{t.hero.cv_en}</span>
              </a>
              <a
                href="#contact"
                className="flex items-center justify-between rounded-xl border border-paper/30 px-4 py-3 text-sm font-semibold transition-colors hover:bg-paper/10"
              >
                {t.hero.contact_button}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <div className="mt-auto rounded-lg bg-paper p-3">
              <div className="barcode h-12 w-full" aria-hidden />
              <p className="mt-2 text-center font-mono text-[10px] tracking-[0.3em] text-ink">MM2017·{p.to_code}</p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Hero;
