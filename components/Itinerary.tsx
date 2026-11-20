"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const Itinerary = () => {
  const { t } = useLanguage();

  return (
    <section id="itinerary" className="border-y border-line bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-2">{t.itinerary.kicker}</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{t.itinerary.title}</h2>
          <p className="mt-4 max-w-sm text-muted">{t.itinerary.subtitle}</p>
        </div>

        <ol className="relative">
          {/* Route line */}
          <div className="absolute top-3 bottom-3 left-[27px] border-l-2 border-dashed border-line sm:left-[35px]" aria-hidden />

          {t.itinerary.legs.map((leg, i) => (
            <motion.li
              key={leg.code}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative grid grid-cols-[56px_1fr] gap-4 pb-10 last:pb-0 sm:grid-cols-[72px_1fr] sm:gap-6"
            >
              <div
                className={`relative z-10 grid h-14 w-14 place-items-center rounded-full font-mono text-xs font-bold tracking-wider sm:h-[72px] sm:w-[72px] sm:text-sm ${
                  i === 0 ? "bg-green text-paper" : "bg-card text-ink ring-1 ring-line"
                }`}
              >
                {leg.code}
              </div>

              <div className="rounded-2xl bg-card p-5 ring-1 ring-line sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{leg.date}</p>
                  {i === 0 && (
                    <span className="rounded bg-amber px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                      {t.itinerary.now}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">{leg.role}</h3>
                <p className="text-sm font-medium text-green-2">{leg.company}</p>
                <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-muted">
                  {leg.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-[0.6em] h-px w-3 shrink-0 bg-ink/40" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Itinerary;
