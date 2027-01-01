import type { ReactNode } from "react";
import { motion } from "framer-motion/async";
import { fadeUpVariant, sectionViewport, staggerContainer } from "../../lib/animations";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Control a la derecha del título; en móvil, debajo. */
  action?: ReactNode;
}

/**
 * SectionHeader Component
 * ─────────────────────────────────────────────────────────────
 * Encabezado h2 + subtítulo con tamaños y espaciado únicos para
 * todas las secciones. Antes cada sección declaraba los suyos y
 * habían divergido (text-3xl vs text-3xl sm:text-4xl, subtítulos
 * en text-base / text-lg / sin tamaño).
 */
const SectionHeader = ({ title, subtitle, action }: SectionHeaderProps) => (
  <motion.div
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={sectionViewport}
    className="mb-10 flex flex-wrap items-end justify-between gap-5 sm:mb-12"
  >
    <div>
      <motion.h2 variants={fadeUpVariant} className="text-4xl font-bold text-foreground">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUpVariant} className="mt-3 max-w-2xl text-lg text-balance text-muted">
          {subtitle}
        </motion.p>
      )}
    </div>
    {action && <motion.div variants={fadeUpVariant}>{action}</motion.div>}
  </motion.div>
);

export default SectionHeader;
