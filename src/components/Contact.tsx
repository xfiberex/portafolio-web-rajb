import { useEffect, useState } from "react";
import { motion } from "framer-motion/async";
import { Check, Copy, Send } from "lucide-react";
import { fadeUpVariant, sectionViewport } from "../lib/animations";
import Section from "./ui/Section";
import SectionHeader from "./ui/SectionHeader";
import { buildEmail, buildEmailOfuscado, EMAIL_PARTS } from "../lib/contact";
import useHidratado from "../hooks/useHidratado";

/**
 * El correo se ensambla en tiempo de ejecución a partir de sus tres partes:
 * así el literal `usuario@dominio.tld` no existe en el HTML servido ni en
 * el bundle, y los rastreadores que leen el HTML plano no lo encuentran. En
 * el <noscript> aparece a propósito en forma `[at]`/`[dot]`.
 *
 * Antes esto vivía en un componente `ObfuscatedEmail` con un estado
 * `isRevealed` y una rama de render por defecto que **nunca se ejecutaban**:
 * sus dos únicos usos pasaban render prop, y uno de ellos ya pintaba el
 * correo en claro en el primer render (T3-13).
 *
 * Con el prerender (T4-04) el primer render ocurre en Node y **se escribe en
 * `dist/index.html`**: pintar `{email}` ahí deshacía toda la ofuscación.
 * Hasta hidratar se muestra la forma `[at]`/`[dot]`; `scripts/prerender.mjs`
 * falla el build si el literal llega al HTML.
 *
 * «Enviar email» es un enlace de verdad, con su `href` puesto al hidratar. Y
 * como un `mailto:` no hace nada si no hay programa de correo configurado,
 * al lado se puede copiar la dirección, que además es texto seleccionable.
 */
const Contact = () => {
  const hidratado = useHidratado();
  const email = buildEmail(EMAIL_PARTS);
  const [copia, setCopia] = useState<"inicial" | "copiado" | "error">("inicial");

  useEffect(() => {
    if (copia !== "copiado") return;
    const id = setTimeout(() => setCopia("inicial"), 2500);
    return () => clearTimeout(id);
  }, [copia]);

  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopia("copiado");
    } catch {
      setCopia("error");
    }
  };

  return (
    <Section id="contact">
      {/* Usa SectionHeader como el resto de secciones: antes duplicaba su
        markup a mano, que es justo lo que el componente existe para evitar
        (T3-18). Hereda el `text-center` del contenedor. */}
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeader
          title="Contacto"
          subtitle="Busco un puesto de desarrollador full-stack, en .NET o en PERN. Estoy en Santo Domingo, disponible en remoto, híbrido o presencial."
        />

        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={sectionViewport}>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={hidratado ? `mailto:${email}` : undefined}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary-strong px-6 text-sm font-medium text-primary-foreground hover:bg-primary-strong-hover"
            >
              <Send size={18} aria-hidden="true" />
              Enviar email
            </a>

            <button
              type="button"
              onClick={copiarCorreo}
              className="inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-lg border border-border-strong px-6 text-sm font-medium text-foreground hover:border-primary/50 hover:bg-surface-hover"
            >
              {copia === "copiado" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {copia === "copiado" ? "Correo copiado" : "Copiar correo"}
            </button>
          </div>

          <p className="mt-4 text-sm text-muted select-all">{hidratado ? email : buildEmailOfuscado(EMAIL_PARTS)}</p>

          <p role="status" className={copia === "error" ? "mt-2 text-sm text-muted" : "sr-only"}>
            {copia === "copiado" && "Dirección de correo copiada."}
            {copia === "error" && "No se pudo copiar. Selecciona la dirección de arriba y cópiala a mano."}
          </p>
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
