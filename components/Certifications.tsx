"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface Certificate {
  title: string;
  issuer: "Platzi" | "Código Facilito";
  pdf: string;
}

const CERTS: Certificate[] = [
  { title: "Frontend Developer", issuer: "Platzi", pdf: "/certifications/diploma-frontend-developer.pdf" },
  { title: "TypeScript", issuer: "Código Facilito", pdf: "/certifications/Curso Profesional de typescript.pdf" },
  { title: "JavaScript Pro", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso profesional de JavaScript.pdf" },
  { title: "JavaScript", issuer: "Platzi", pdf: "/certifications/diploma-basico-javascript.pdf" },
  { title: "Frontend Tools", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso de Herramientas y conceptos Frontend.pdf" },
  { title: "Vue 3", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso Profesional de Vue 3.pdf" },
  { title: "CSS", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso de CSS.pdf" },
  { title: "Python Pro", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso de Python Profesional.pdf" },
  { title: "Azure Databases", issuer: "Código Facilito", pdf: "/certifications/Certificado - Bootcamp de Bases de Datos en la nube con Azure.pdf" },
  { title: "Power BI", issuer: "Código Facilito", pdf: "/certifications/Curso de Power BI.pdf" },
  { title: "GitHub", issuer: "Código Facilito", pdf: "/certifications/Certificado - Curso a fondo de GitHub.pdf" },
  { title: "Assertive Comm.", issuer: "Platzi", pdf: "/certifications/diploma-comunicacion-asertiva-2021.pdf" },
];

const STYLES = [
  "text-green border-green rotate-[-4deg] rounded-full",
  "text-[#2f5d8a] border-[#2f5d8a] rotate-[3deg] rounded-xl",
  "text-[#9a3b2e] border-[#9a3b2e] rotate-[-2deg] rounded-md",
  "text-ink border-ink rotate-[5deg] rounded-full",
];

const Certifications = () => {
  const { t } = useLanguage();

  return (
    <section className="border-t border-line bg-paper-2/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-green-2">{t.certs.kicker}</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{t.certs.title}</h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {CERTS.map((c, i) => (
            <motion.li
              key={c.pdf}
              initial={{ opacity: 0, scale: 1.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (i % 6) * 0.06, ease: "easeOut" }}
              className="flex justify-center"
            >
              <a
                href={encodeURI(c.pdf)}
                target="_blank"
                rel="noopener noreferrer"
                title={`${t.certs.view}: ${c.title} · ${c.issuer}`}
                className={`group flex aspect-square w-full max-w-[9.5rem] flex-col items-center justify-center border-[2.5px] border-double p-3 text-center opacity-85 mix-blend-multiply transition-all hover:rotate-0 hover:opacity-100 ${STYLES[i % STYLES.length]}`}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-75">{c.issuer}</span>
                <span className="mt-1 font-display text-sm leading-tight font-bold uppercase">{c.title}</span>
                <span className="mt-1 font-mono text-[9px] tracking-[0.2em] opacity-60 group-hover:opacity-100">
                  ✓ {t.certs.view}
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
