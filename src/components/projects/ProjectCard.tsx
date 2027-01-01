import type { SyntheticEvent } from "react";
import { motion } from "framer-motion/async";
import { Maximize2 } from "lucide-react";
import type { Project } from "../../types";
import { cardLift, fadeUpVariant } from "../../lib/animations";
import { placeholderImage, toAssetUrl } from "../../lib/assets";
import ProjectLinks from "./ProjectLinks";
import TechTags from "../ui/TechTags";

interface ProjectCardProps {
  project: Project;
  /** `featured` = imagen arriba, para la grilla. `row` = imagen a la izquierda, para la lista. */
  layout?: "featured" | "row";
  onPreview: (src: string, alt: string) => void;
}

/** Un solo reintento hacia el placeholder para no entrar en bucle de onError. */
const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
  const img = event.currentTarget;
  if (img.src.endsWith("placeholder.svg")) return;
  img.src = placeholderImage;
};

/**
 * La captura es el botón que la amplía. El foco va hacia dentro (`-4px`)
 * porque la tarjeta recorta lo que sobresale y el anillo no se veía.
 */
const previewButtonClass = "group/captura block w-full cursor-zoom-in focus-visible:-outline-offset-4!";

/** Siempre visible, no solo al pasar el ratón: en táctil no hay hover. */
const ZoomBadge = () => (
  <span
    className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-background/85 text-foreground transition-colors group-hover/captura:text-primary group-focus-visible/captura:border-transparent group-focus-visible/captura:bg-primary-strong group-focus-visible/captura:text-primary-foreground"
    aria-hidden="true"
  >
    <Maximize2 size={16} />
  </span>
);

const cardClass =
  "group relative rounded-card border border-border bg-surface shadow-lg transition-[box-shadow,border-color] duration-300 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10";

const FeatureList = ({ features }: { features: string[] }) => (
  <ul className="mt-5 space-y-2.5">
    {features.map((feature) => (
      <li key={feature} className="flex items-start gap-2.5 text-sm text-subtle">
        <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <span className="leading-relaxed">{feature}</span>
      </li>
    ))}
  </ul>
);

/**
 * h4 porque cada grupo de proyectos ya aporta su propio h3.
 *
 * `alinear` reserva dos líneas de título en la grilla de destacados a partir
 * de `lg` (T3-09): con las tres tarjetas en una fila, un título que parte en
 * dos bajaba su subtítulo 28px respecto a los vecinos. Solo desde `lg` porque
 * en `sm` la grilla es de dos columnas y la tarjeta que parte queda sola en
 * su fila: reservar ahí solo añadiría un hueco a las otras dos.
 */
const Heading = ({ project, alinear = false }: { project: Project; alinear?: boolean }) => (
  <>
    <h4
      className={`text-xl font-bold text-foreground transition-colors group-hover:text-primary ${alinear ? "lg:min-h-[2lh]" : ""}`}
    >
      {project.title}
    </h4>
    {project.subtitle && (
      <p className="mt-1.5 text-xs font-semibold tracking-wide text-balance text-primary uppercase">
        {project.subtitle}
      </p>
    )}
  </>
);

/**
 * ProjectCard Component
 * ─────────────────────────────────────────────────────────────
 * Reemplaza las dos tarjetas que Projects.tsx tenía copiadas.
 *
 * `transition-[box-shadow,border-color]` en vez de `transition-all`:
 * el desplazamiento vertical lo maneja Framer Motion con transform,
 * que es lo único que el compositor puede animar sin recalcular layout.
 */
const ProjectCard = ({ project, layout = "featured", onPreview }: ProjectCardProps) => {
  const imageSrc = toAssetUrl(project.image);
  const preview = () => onPreview(imageSrc, project.title);

  if (layout === "row") {
    return (
      <motion.article variants={fadeUpVariant} className={`${cardClass} p-6`}>
        {/* Rejilla y no dos columnas flex: en móvil los botones van al final, y
            desde `sm` bajo la foto, sin repetirlos en el HTML. */}
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:gap-y-3">
          {project.image && (
            <div className="hidden overflow-hidden rounded-xl border border-border bg-surface-hover sm:block">
              <button
                type="button"
                onClick={preview}
                aria-label={`Ver imagen ampliada de ${project.title}`}
                className={`${previewButtonClass} relative aspect-video`}
              >
                <img
                  src={imageSrc}
                  alt={`Captura de ${project.title}`}
                  loading="lazy"
                  decoding="async"
                  onError={handleImageError}
                  className="h-full w-full object-cover"
                />
                <ZoomBadge />
              </button>
            </div>
          )}

          <div className="min-w-0 sm:col-start-2 sm:row-span-2 sm:row-start-1">
            <Heading project={project} />
            <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{project.description}</p>
            <FeatureList features={project.features} />
            <TechTags tags={project.tags} className="mt-5" />
          </div>

          <div className="sm:col-start-1 sm:row-start-2">
            <ProjectLinks project={project} variante="columna" onPreview={preview} />
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={fadeUpVariant}
      whileHover={cardLift}
      className={`${cardClass} flex flex-col overflow-hidden`}
    >
      {project.image && (
        <button
          type="button"
          onClick={preview}
          aria-label={`Ver imagen ampliada de ${project.title}`}
          className={`${previewButtonClass} relative aspect-video overflow-hidden`}
        >
          <img
            src={imageSrc}
            alt={`Captura de ${project.title}`}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"
            aria-hidden="true"
          />
          <ZoomBadge />
        </button>
      )}

      <div className="flex flex-1 flex-col p-6">
        <Heading project={project} alinear />
        <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">{project.description}</p>
        <FeatureList features={project.features} />
        <TechTags tags={project.tags} className="mt-5" />
      </div>

      <ProjectLinks project={project} variante="captura" />
    </motion.article>
  );
};

export default ProjectCard;
