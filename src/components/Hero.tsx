import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion/async";
import { Github, Linkedin } from "./ui/iconos-marca";
import { TypeAnimation } from "react-type-animation";
import { fadeUpVariant, staggerContainer } from "../lib/animations";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import Section from "./ui/Section";

/** 44x44 exactos: el mínimo táctil de WCAG 2.2 (2.5.8) sin texto al lado.
    Con borde, para que se lean como controles y no como decoración, y para
    que casen con el alto de los demás botones de la fila. */
const socialIconClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-strong text-muted hover:border-primary/50 hover:bg-surface-hover hover:text-foreground";

/** La primera es la que ve todo el mundo: la animación empieza por ella y, con
    movimiento reducido, es la única que se muestra. */
const ROLES = [
  "Dos años en operaciones de TI bancarias",
  "Desarrollador Web Full-Stack",
  ".NET y PERN de principio a fin",
] as const;

/** react-type-animation intercala la pausa en ms detrás de cada frase. */
const TYPE_SEQUENCE = ROLES.flatMap((role) => [role, 2000]);

const typedTextClass = "font-medium text-primary";

const Hero = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <Section id="home" divider={false}>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUpVariant} className="text-lg font-medium text-muted">
          Hola, soy
        </motion.p>

        {/*
          El <h1> NO anima, y es deliberado: es el elemento LCP de la página.
          El LCP se registra cuando **termina** su animación de entrada, no
          cuando empieza, así que cualquier variante aquí se suma entera al
          LCP. Medido (T2-23): con `fadeUpVariant` eran 748 ms; así, 112 ms.
          No es solo rendimiento: el nombre es el contenido principal y no
          tiene por qué hacerse esperar. El resto del Hero sigue entrando
          en cascada a su alrededor.
        */}
        <h1 className="mt-2 text-6xl font-bold text-foreground">Ricky Angel Jiménez Bueno</h1>

        <div className="mt-6 max-w-3xl text-lg text-muted sm:text-xl">
          {/*
            min-h reserva el alto de la frase más larga. Sin esto, el texto
            que se escribe y se borra empuja todo lo de abajo en cada ciclo
            (CLS sobre el pliegue).

            En `lh` y no en `em` (T3-10): antes era 3.6em / 2.4em, una
            estimación que reservaba 65px donde la frase más larga ocupa 56
            en móvil, y 48px donde ocupa 28 desde `sm` (medido de 320 a 1440:
            desde 640px las tres frases caben en una línea). `lh` es la altura
            de línea real, así que 2lh / 1lh reserva exactamente lo que se usa.
          */}
          <div className="flex min-h-[2lh] items-start sm:min-h-lh" data-testid="hero-rol">
            {/*
              Con movimiento reducido no basta con acelerar la animación: hay
              que no montarla. react-type-animation escribe con setTimeout y
              repeat={Infinity}, así que ninguna regla CSS la detiene (T1-02).
            */}
            {prefersReducedMotion ? (
              <span className={typedTextClass}>{ROLES[0]}</span>
            ) : (
              <TypeAnimation
                sequence={TYPE_SEQUENCE}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className={typedTextClass}
              />
            )}
          </div>

          <p className="mt-2 leading-relaxed">
            Construyo aplicaciones web con ASP.NET Core y con PostgreSQL, Express, React y Node.js.
          </p>
        </div>

        {/*
          Una sola fila para TODAS las acciones del Hero. Todos los controles
          miden 44px de alto, así que la línea queda alineada sin ajustes.
          Antes eran tres filas (CTAs, CV y sociales; el CV ya no se publica), que era justo lo que
          hacía que ocho acciones parecieran ocho decisiones (T2-16).
        */}
        <motion.div variants={fadeUpVariant} className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary-strong px-6 text-sm font-medium text-primary-foreground hover:bg-primary-strong-hover"
          >
            Ver proyectos
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-lg border border-border-strong px-6 text-sm font-medium text-foreground hover:border-primary/50 hover:bg-surface-hover"
          >
            Contactar
          </a>

          {/*
            Iconos sin texto: bajan el peso de dos acciones terciarias. El
            nombre accesible lo da `aria-label`; `title` lo muestra al pasar
            el ratón, porque un icono a secas no se identifica.
          */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/xfiberex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={socialIconClass}
            >
              <Github size={20} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/ricky-angel-jimenez-bueno-52659928a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={socialIconClass}
            >
              <Linkedin size={20} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default Hero;
