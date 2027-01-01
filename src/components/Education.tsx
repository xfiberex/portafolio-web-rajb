import { motion } from "framer-motion/async";
import { ExternalLink, GraduationCap } from "lucide-react";
import { certificates } from "../data/certificates";
import { education } from "../data/education";
import { fadeUpVariant, sectionViewport, staggerContainer } from "../lib/animations";
import { safeExternalUrl } from "../lib/assets";
import Section from "./ui/Section";
import SectionHeader from "./ui/SectionHeader";

/** Cada emisor una sola vez: con todos de Udemy, repetirlo por fila era ruido. */
const emisores = [...new Set(certificates.map((c) => c.issuer))].join(", ");

/**
 * Education Component
 * ─────────────────────────────────────────────────────────────
 * La titulación y, debajo, los cursos en una lista compacta. Los cursos
 * tenían sección propia y pesaban más que el grado, justo antes de Contacto.
 * Conservan `id="certificates"` para que los enlaces antiguos sigan valiendo.
 */
const Education = () => (
  <Section id="education">
    <SectionHeader title="Educación" />

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-6"
    >
      {education.map((item) => (
        <motion.article
          key={`${item.degree}-${item.institution}-${item.period}`}
          variants={fadeUpVariant}
          className="group rounded-card border border-border bg-surface p-6 shadow-lg transition-[box-shadow,border-color] duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
        >
          <div className="flex items-start gap-4">
            <div
              className="hidden h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary-soft text-primary transition-colors duration-300 group-hover:border-primary/40 sm:flex"
              aria-hidden="true"
            >
              <GraduationCap size={24} />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {item.institution} — {item.location}
              </p>
              <span className="mt-3 inline-block rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
                {item.period}
              </span>
            </div>
          </div>
        </motion.article>
      ))}

      <motion.div id="certificates" variants={fadeUpVariant} className="scroll-mt-header-total pt-4">
        <h3 className="text-lg font-semibold text-foreground">
          Cursos <span className="text-sm font-normal text-subtle">{emisores}</span>
        </h3>
        <ul className="mt-2 -ml-3 flex flex-wrap gap-x-2">
          {certificates.map(({ name, link }) => {
            const url = safeExternalUrl(link);
            return (
              <li key={name}>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted hover:bg-surface-hover hover:text-primary"
                  >
                    <span>
                      <span className="sr-only">Certificado de </span>
                      {name}
                    </span>
                    <ExternalLink size={14} className="text-subtle" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center px-3 text-sm text-muted">{name}</span>
                )}
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  </Section>
);

export default Education;
