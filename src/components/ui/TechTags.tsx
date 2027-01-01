import TechIcon from "../TechIcon";

interface TechTagsProps {
  tags?: string[];
  className?: string;
  /** Nombre accesible de la lista. */
  label?: string;
}

/**
 * TechTags Component
 * ─────────────────────────────────────────────────────────────
 * Lista de tecnologías de una tarjeta de proyecto.
 *
 * Sin estados hover a propósito: los tags no son interactivos, y el
 * hover que tenían prometía un click que no existe.
 */
const TechTags = ({ tags, className = "", label = "Tecnologías" }: TechTagsProps) => {
  if (!tags?.length) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted"
        >
          <TechIcon name={tag} className="h-3.5 w-3.5" withBg={false} decorative />
          <span>{tag}</span>
        </li>
      ))}
    </ul>
  );
};

export default TechTags;
