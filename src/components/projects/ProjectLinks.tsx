import { ExternalLink, Maximize2 } from "lucide-react";
import { Github } from "../ui/iconos-marca";
import type { Project } from "../../types";
import { safeExternalUrl } from "../../lib/assets";

interface ProjectLinksProps {
  project: Project;
  /** `captura` = flotando sobre la imagen. `columna` = botones bajo la foto. */
  variante: "captura" | "columna";
  /** Solo en `columna`: «Ver captura» en móvil, donde la foto no se enseña. */
  onPreview?: () => void;
}

/**
 * `captura`: 36 px de alto, como el botón de ampliar que tiene al lado. El
 * `before` estira el área táctil hasta 44 sin agrandar lo que se ve.
 */
const enlaceCaptura =
  "relative inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-foreground before:absolute before:inset-x-0 before:-inset-y-1 hover:text-primary focus-visible:-outline-offset-2!";
const enlaceColumna =
  "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-border-strong px-3 text-sm font-medium whitespace-nowrap text-foreground hover:border-primary/50 hover:bg-surface-hover";

/**
 * ProjectLinks Component
 * ─────────────────────────────────────────────────────────────
 * Enlaces al código (y a la demo) de un proyecto. Van junto a la imagen y no
 * en una fila al pie: abajo dejaban un hueco distinto en cada tarjeta.
 *
 * Con dos repositorios, «Código» rotula el grupo y cada enlace dice cuál es:
 * «Frontend» a secas parecía la aplicación en vivo. El nombre accesible lo
 * lleva completo («Código frontend de Stockly») para que no haya enlaces
 * iguales en la lista de un lector de pantalla.
 */
const ProjectLinks = ({ project, variante, onPreview }: ProjectLinksProps) => {
  const enlace = variante === "captura" ? enlaceCaptura : enlaceColumna;
  const repos = [
    { url: safeExternalUrl(project.github), parte: "" },
    { url: safeExternalUrl(project.frontend), parte: "Frontend" },
    { url: safeExternalUrl(project.backend), parte: "Backend" },
  ].filter((r) => r.url);
  const demo = safeExternalUrl(project.demo);
  const agrupados = repos.some((r) => r.parte);

  const contenido = (
    <>
      {agrupados && (
        <span
          className={`inline-flex items-center gap-1.5 font-medium text-muted ${variante === "captura" ? "pl-2 text-xs" : "text-sm"}`}
          aria-hidden="true"
        >
          <Github size={16} />
          Código
        </span>
      )}
      {repos.map(({ url, parte }) => (
        <a key={parte} href={url} target="_blank" rel="noopener noreferrer" className={enlace}>
          {!parte && <Github size={16} aria-hidden="true" />}
          <span>
            {parte ? <span className="sr-only">Código </span> : "Código"}
            {parte}
            <span className="sr-only"> de {project.title}</span>
          </span>
        </a>
      ))}
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" className={enlace}>
          <ExternalLink size={16} aria-hidden="true" />
          <span>
            Demo<span className="sr-only"> de {project.title}</span>
          </span>
        </a>
      )}
    </>
  );

  if (variante === "captura") {
    return (
      <div className="absolute top-3 left-3 z-10 flex h-9 items-center rounded-lg border border-border-strong bg-background/85">
        {contenido}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {contenido}
      {project.image && onPreview && (
        <button type="button" onClick={onPreview} className={`${enlace} sm:hidden`}>
          <Maximize2 size={16} aria-hidden="true" />
          <span>
            Ver captura<span className="sr-only"> de {project.title}</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default ProjectLinks;
