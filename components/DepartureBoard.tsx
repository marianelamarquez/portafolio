"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+$.%";

const SplitFlap = ({ text, start, delay = 0 }: { text: string; start: boolean; delay?: number }) => {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!start || reduce) return;
    let frame = 0;
    const total = 14 + text.length * 2;
    let id: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      id = setInterval(() => {
        frame++;
        setShown(
          text
            .split("")
            .map((ch, i) => {
              if (ch === " " || frame >= 10 + i * 2) return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("")
        );
        if (frame >= total) {
          setShown(text);
          clearInterval(id);
        }
      }, 45);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (id) clearInterval(id);
    };
  }, [text, start, delay, reduce]);

  return (
    <span className="inline-flex flex-nowrap gap-[2px]" aria-label={text}>
      {(start && !reduce ? shown : text).split("").map((ch, i) => (
        <span key={i} className="flap" aria-hidden>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
};

const statusColor = (i: number) => (i === 0 ? "text-mint" : i % 2 === 0 ? "text-amber" : "text-sky");

const DepartureBoard = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="bg-board py-20 text-paper sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">● {t.board.title}</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t.board.subtitle}
            </h2>
          </div>
          <p className="font-mono text-xs text-paper/50">BACK 9 · EL GOOD TRIP · 2025—2026</p>
        </div>

        <div ref={ref} className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-board-2">
          <div className="hidden grid-cols-[minmax(0,18rem)_1fr_8rem] gap-6 border-b border-white/10 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45 md:grid">
            <span>{t.board.col_value}</span>
            <span>{t.board.col_label}</span>
            <span className="text-right">{t.board.col_status}</span>
          </div>
          <ul>
            {t.board.rows.map((row, i) => (
              <li
                key={i}
                className="grid grid-cols-1 gap-3 border-b border-white/5 px-5 py-5 last:border-0 md:grid-cols-[minmax(0,18rem)_1fr_8rem] md:items-center md:gap-6 md:px-6"
              >
                <span className="font-mono text-lg font-bold sm:text-xl">
                  <SplitFlap text={row.value} start={inView} delay={i * 140} />
                </span>
                <span className="text-paper/80">{row.label}</span>
                <span className={`font-mono text-xs font-bold tracking-[0.18em] md:text-right ${statusColor(i)}`}>
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DepartureBoard;
