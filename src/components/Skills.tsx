import { useState } from "react";
import { motion } from "framer-motion/async";
import { skills, tecnologias } from "../data/skills";
import { fadeUpVariant, sectionViewport, staggerContainer } from "../lib/animations";
import Section from "./ui/Section";
import SectionHeader from "./ui/SectionHeader";
import TechIcon from "./TechIcon";

/**
 * Una vuelta de la cinta. Se pinta dos veces seguidas para que el bucle no
 * tenga costura; la copia se oculta a los lectores de pantalla y desaparece
 * con movimiento reducido, donde la original pasa a partir en varias líneas.
 *
 * El hueco final (`pr-12`) es igual al `gap-12`: así cada vuelta mide
 * exactamente la mitad de la cinta y el `-50%` de la animación cae justo.
 */
const Vuelta = ({ copia = false }: { copia?: boolean }) => (
  <ul
    aria-label={copia ? undefined : "Tecnologías"}
    aria-hidden={copia || undefined}
    className={`flex shrink-0 items-center gap-12 pr-12 ${
      copia
        ? "motion-reduce:hidden"
        : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-5 motion-reduce:pr-0"
    }`}
  >
    {tecnologias.map((nombre) => (
      <li key={nombre} className="flex items-center gap-3 text-xl font-semibold whitespace-nowrap text-foreground">
        <TechIcon name={nombre} className="h-7 w-7 shrink-0" decorative />
        {nombre}
      </li>
    ))}
  </ul>
);

/**
 * Skills Component
 * ─────────────────────────────────────────────────────────────
 * Las tecnologías pasan en una cinta y el resto va fijo debajo, en cuatro
 * listas. Cada una aparece una sola vez (lo comprueba `skills.test.ts`).
 *
 * El botón de pausa no es opcional: es movimiento automático de más de 5 s
 * y WCAG 2.2.2 exige poder pararlo. Con `prefers-reduced-motion` la cinta no
 * se mueve, así que el botón sobra y se oculta. Lo decide el CSS y no un
 * hook, para que el HTML prerenderizado valga para todo el mundo.
 */
const Skills = () => {
  const [pausada, setPausada] = useState(false);

  return (
    <Section id="skills">
      <SectionHeader
        title="Competencias"
        subtitle="Lo que uso para construir, y cómo lo construyo"
        action={
          <button
            type="button"
            onClick={() => setPausada((p) => !p)}
            aria-label={pausada ? "Reanudar la cinta de tecnologías" : "Pausar la cinta de tecnologías"}
            className="min-h-11 rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-foreground hover:bg-surface-hover motion-reduce:hidden"
          >
            {pausada ? "Reanudar" : "Pausar"}
          </button>
        }
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-10"
      >
        <motion.div variants={fadeUpVariant} className="overflow-hidden border-y border-border py-7">
          <div
            data-testid="cinta"
            className="flex w-max animate-cinta motion-reduce:w-auto motion-reduce:animate-none"
            style={{ animationPlayState: pausada ? "paused" : "running" }}
          >
            <Vuelta />
            <Vuelta copia />
          </div>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ category, items }) => (
            <motion.div key={category} variants={fadeUpVariant}>
              <h3 className="mb-2.5 text-lg font-semibold text-foreground">{category}</h3>
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted" aria-label={category}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};

export default Skills;
