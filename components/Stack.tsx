"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Stack = () => {
  const { t } = useLanguage();

  return (
    <section id="stack" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-2">{t.stack.kicker}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">{t.stack.title}</h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.stack.groups.map((g, i) => (
            <motion.div
              key={g.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative rounded-2xl rounded-tl-[2.5rem] bg-card p-6 pt-7 ring-1 ring-line"
            >
              {/* Luggage tag hole */}
              <span className="absolute top-5 left-5 h-3 w-3 rounded-full bg-paper ring-1 ring-line" aria-hidden />
              <div className="flex items-baseline justify-between pl-6">
                <h3 className="font-display text-lg font-bold">{g.name}</h3>
                <span className="font-mono text-[10px] text-muted">0{i + 1}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-mint/35 via-card to-white p-6 ring-2 ring-green/40"
          >
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-green" aria-hidden />
              <h3 className="font-display text-lg font-bold">{t.stack.languages_title}</h3>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {t.stack.languages.map((l) => (
                <li key={l} className="border-t border-green/20 pt-3 font-medium">
                  {l}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Stack;
