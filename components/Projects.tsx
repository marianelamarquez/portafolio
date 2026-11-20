"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CreditCard, Search, Smartphone, Ticket, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type LinkKind = "appstore" | "playstore" | "web" | "github";

interface Project {
  key: "sdk" | "whitelabel" | "app" | "medical";
  code: string;
  stack: string[];
  image?: string;
  imagePos?: string;
  links: { kind: LinkKind; url: string }[];
}

const PROJECTS: Project[] = [
  {
    key: "sdk",
    code: "MM-01",
    stack: ["React Native", "TypeScript", "Android AAR", "iOS", "KIU", "Sabre"],
    links: [],
  },
  {
    key: "app",
    code: "MM-02",
    stack: ["React Native", "Expo", "TypeScript", "Firebase Analytics"],
    image: "/app1.png",
    imagePos: "50% 72%",
    links: [
      { kind: "appstore", url: "https://apps.apple.com/us/app/el-good-trip/id6759070036" },
      { kind: "playstore", url: "https://play.google.com/store/apps/details?id=com.elgoodtrip.app" },
    ],
  },
  {
    key: "whitelabel",
    code: "MM-03",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Stripe", "Google Tag Manager"],
    image: "/web1.png",
    imagePos: "50% 55%",
    links: [{ kind: "web", url: "https://elgoodtrip.com" }],
  },
  {
    key: "medical",
    code: "MM-04",
    stack: ["Python", "Django", "Bootstrap", "SQLite"],
    image: "/cemar.png",
    links: [{ kind: "github", url: "https://github.com/marianelamarquez" }],
  },
];

const SdkVisual = ({ note, labels }: { note: string; labels: string[] }) => {
  const steps = [Search, Users, CreditCard, Ticket].map((icon, i) => ({ icon, label: labels[i] }));
  return (
    <div className="relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden bg-green p-6 text-paper sm:p-8">
      <div className="bg-grid absolute inset-0 opacity-30 invert" aria-hidden />
      <ol className="relative my-auto grid grid-cols-2 gap-3 py-4 sm:gap-4">
        {steps.map(({ icon: Icon, label }, i) => (
          <li key={label} className="flex flex-col rounded-2xl border border-paper/20 bg-paper/5 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <Icon className="h-6 w-6 text-amber" aria-hidden />
              <span className="font-mono text-[11px] text-paper/50">0{i + 1}</span>
            </div>
            <p className="mt-6 font-display text-lg font-semibold sm:text-xl">{label}</p>
          </li>
        ))}
      </ol>
      <div className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
        <Smartphone className="h-4 w-4" aria-hidden />
        {note}
      </div>
    </div>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-2">{t.projects.kicker}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {t.projects.title}
        </h2>

        <div className="mt-14 flex flex-col gap-10">
          {PROJECTS.map((p, idx) => {
            const c = t.projects.items[p.key];
            const flip = idx % 2 === 1;
            return (
              <motion.article
                key={p.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="grid overflow-hidden rounded-3xl bg-card ring-1 ring-line lg:grid-cols-2"
              >
                <div className={`relative ${flip ? "lg:order-2" : ""}`}>
                  {p.image ? (
                    <div className="relative aspect-[4/3] h-full w-full bg-paper-2">
                      <Image
                        src={p.image}
                        alt={c.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                        style={{ objectPosition: p.imagePos ?? "50% 50%" }}
                      />
                    </div>
                  ) : (
                    <SdkVisual note={t.projects.confidential} labels={t.projects.sdk_steps} />
                  )}
                </div>

                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    <span>{p.code}</span>
                    <span>
                      {t.projects.role}: <span className="text-ink">{c.role}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h3>
                  <p className="mt-1 text-sm font-medium text-green-2">{c.client}</p>
                  <p className="mt-4 leading-relaxed text-muted">{c.description}</p>

                  <div className="mt-6 border-t border-dashed border-line pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{t.projects.impact}</p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {c.metrics.map((m) => (
                        <li key={m} className="flex items-start gap-3 font-medium">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber ring-2 ring-amber/30" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md bg-paper-2 px-2 py-1 font-mono text-[11px] text-ink/80">
                        {s}
                      </li>
                    ))}
                  </ul>

                  {p.links.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-7">
                      {p.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-green hover:bg-green hover:text-paper"
                        >
                          {t.projects.links[l.kind]}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
